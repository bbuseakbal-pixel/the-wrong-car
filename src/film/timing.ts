import { FPS } from "../lib/fps";
import { Line, SCENES, SHOTS, Shot } from "./shots";
import { VO_DURS } from "./voTimingData";
import { CLIP_DURS } from "./manifest";

export const TITLE_SEC = 7;
export const END_SEC = 9;
const LEAD = 0.45; // çekim başı ile ilk replik arası
const GAP = 0.35; // replikler arası
const TAIL = 0.7; // son replikten sonra
const SMS_GAP = 0.5;

export const estimateLine = (l: Line) => Math.min(9, Math.max(1.3, 0.85 + l.text.length * 0.06));
export const smsDur = (t: string) => Math.min(5, Math.max(1.9, 1.1 + t.length * 0.045));

export type TimedLine = Line & { key: string; start: number; dur: number }; // kare cinsinden, çekim içinde
export type TimedSms = { from: "me" | "them"; text: string; at: number; thread: number }; // global kare
export type TimedShot = {
  shot: Shot;
  index: number;
  from: number; // global kare
  dur: number; // kare
  lines: TimedLine[];
  sceneStart: boolean;
};

export type FilmTimeline = {
  shots: TimedShot[];
  sms: TimedSms[];
  phone: { at: number; mode: "chat" | "video" | "off"; title?: string }[];
  total: number;
  titleFrames: number;
  endFrames: number;
  sceneRanges: { n: number; from: number; to: number }[];
};

const f = (s: number) => Math.round(s * FPS);

export const buildFilm = (): FilmTimeline => {
  const titleFrames = f(TITLE_SEC);
  const endFrames = f(END_SEC);
  let t = titleFrames;
  const out: TimedShot[] = [];
  const sms: TimedSms[] = [];
  const phone: FilmTimeline["phone"] = [];
  let thread = 0;
  let prevScene = 0;

  SHOTS.forEach((shot, index) => {
    const lines: TimedLine[] = [];
    let cursor = LEAD;
    (shot.lines ?? []).forEach((l, i) => {
      const key = `${shot.id}_${i + 1}`;
      const d = VO_DURS[key] ?? estimateLine(l);
      lines.push({ ...l, key, start: f(cursor), dur: f(d) });
      cursor += d + GAP;
    });
    let need = lines.length ? cursor - GAP + TAIL : 0;

    if (shot.phone) {
      phone.push({ at: t, mode: shot.phone.mode, title: shot.phone.title });
      if (shot.phone.mode === "chat") thread++;
    }
    if (shot.sms?.length) {
      let c = 0.8;
      for (const m of shot.sms) {
        sms.push({ from: m.from, text: m.text, at: t + f(c), thread });
        c += smsDur(m.text) + SMS_GAP;
      }
      need = Math.max(need, c + 0.4);
    }
    const clipSec = CLIP_DURS[shot.img] ?? 0;
    const dur = f(Math.max(shot.min ?? 2.2, need, clipSec ? clipSec - 0.05 : 0));
    out.push({ shot, index, from: t, dur, lines, sceneStart: shot.scene !== prevScene });
    prevScene = shot.scene;
    t += dur;
  });

  const sceneRanges = SCENES.map((s) => {
    const sh = out.filter((x) => x.shot.scene === s.n);
    return { n: s.n, from: sh[0].from, to: sh[sh.length - 1].from + sh[sh.length - 1].dur };
  });
  return { shots: out, sms, phone, total: t + endFrames, titleFrames, endFrames, sceneRanges };
};
