import { FPS } from "../lib/fps";
import { Line, SCENES } from "./shots";
import { CLIPS, Clip } from "./clips";
import { VO_DURS } from "./voTimingData";
import { CLIP_DURS, CLIP_FILES } from "./manifest";

/** Klip dosyası: önce klip adı (S3_05), yoksa görsel adı (s3_spill). */
export const clipFor = (c: Clip) => (CLIP_FILES[c.clipId] ? c.clipId : CLIP_FILES[c.img] ? c.img : undefined);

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
  shot: Clip;
  index: number;
  clip?: string; // public/film/clips dosya anahtarı
  speaks: boolean; // replikler klibin kendi sesinde (Flow konuşturdu)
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

  CLIPS.forEach((shot, index) => {
    const lines: TimedLine[] = [];
    const clip = clipFor(shot);
    const clipSec = clip ? CLIP_DURS[clip] ?? 0 : 0;
    const src = shot.lines ?? [];
    // Konuşan klip: klip adıyla (S3_05) yüklendiyse replikler klibin sesinde
    const speaks = !!clip && clip === shot.clipId && src.length > 0 && clipSec > 0;
    let cursor = LEAD;
    if (speaks) {
      // altyazıları klip süresine metin uzunluğuyla orantılı dağıt
      const avail = Math.max(1, clipSec - LEAD - 0.4 - GAP * (src.length - 1));
      const tot = src.reduce((a, l) => a + l.text.length + 8, 0);
      src.forEach((l, i) => {
        const d = (avail * (l.text.length + 8)) / tot;
        lines.push({ ...l, key: `${shot.clipId}_${i + 1}`, start: f(cursor), dur: f(d) });
        cursor += d + GAP;
      });
    } else {
      src.forEach((l, i) => {
        const key = `${shot.clipId}_${i + 1}`;
        const d = VO_DURS[key] ?? estimateLine(l);
        lines.push({ ...l, key, start: f(cursor), dur: f(d) });
        cursor += d + GAP;
      });
    }
    let need = lines.length && !speaks ? cursor - GAP + TAIL : 0;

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
    const dur = f(Math.max(shot.min ?? 2.2, need, clipSec ? clipSec - 0.05 : 0));
    out.push({ shot, index, clip, speaks, from: t, dur, lines, sceneStart: shot.scene !== prevScene });
    prevScene = shot.scene;
    t += dur;
  });

  const sceneRanges = SCENES.map((s) => {
    const sh = out.filter((x) => x.shot.scene === s.n);
    return { n: s.n, from: sh[0].from, to: sh[sh.length - 1].from + sh[sh.length - 1].dur };
  });
  return { shots: out, sms, phone, total: t + endFrames, titleFrames, endFrames, sceneRanges };
};
