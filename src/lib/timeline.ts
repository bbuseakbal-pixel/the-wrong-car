import { Beat, Cam, CharId, CharState, FxId, SceneDef, SfxId } from "../data/types";
import { CHARACTERS } from "../data/characters";
import { FPS } from "./theme";
import { VO_DURATIONS } from "../data/voDurations";

/** Seslendirme: replik sesinin başlamadan önceki küçük boşluğu ve sonrasındaki nefes payı. */
export const VO_LEAD = 4;
const VO_TAIL = Math.round(0.45 * FPS);

/** Okuma hızı: Türkçe altyazı için rahat bir tempo. */
const PACE = 1.0;
export const SCENE_INTRO = Math.round(1.6 * FPS); // konum kartı
export const SCENE_OUTRO = Math.round(0.9 * FPS);
export const WALK_FRAMES = Math.round(1.5 * FPS);

export const beatFrames = (b: Beat): number => {
  if (b.k === "set" || b.k === "phone") return 0;
  if ("dur" in b && b.dur != null) return Math.round(b.dur * FPS * PACE);
  if (b.k === "line" || b.k === "vo") {
    const s = Math.min(9, Math.max(1.7, 1.0 + b.text.length * 0.062));
    return Math.round(s * FPS * PACE);
  }
  if (b.k === "sms") {
    const s = Math.min(6, Math.max(2.2, 1.2 + b.text.length * 0.05));
    return Math.round(s * FPS * PACE);
  }
  return Math.round(1.5 * FPS);
};

export type TimedBeat = {
  beat: Beat;
  index: number;
  start: number;
  end: number;
  /** Seslendirme dosyası (public/audio/vo/<id>.wav) ve süresi (kare). */
  vo?: { id: string; frames: number };
};

export type CharTrack = {
  /** Konum değişimlerinin zaman çizelgesi. */
  moves: { at: number; from: number; to: number }[];
  /** Diğer özellik değişimleri (anlık). */
  changes: { at: number; state: CharState }[];
};

export type SceneTimeline = {
  scene: SceneDef;
  beats: TimedBeat[];
  duration: number;
  tracks: Partial<Record<CharId, CharTrack>>;
  fx: { id: FxId; start: number; end: number }[];
  sfx: { id: SfxId; at: number }[];
  phone: { at: number; mode: "off" | "chat" | "video"; title?: string }[];
  sms: { at: number; from: "me" | "them"; text: string; thread: number }[];
};

const defaultState = (): CharState => ({
  x: 960,
  y: 0,
  facing: "right",
  hold: "none",
  visible: true,
  mood: "neutral",
  outfit: "day",
  seated: false,
  scale: 1,
});

export const buildTimeline = (scene: SceneDef): SceneTimeline => {
  const beats: TimedBeat[] = [];
  const tracks: Partial<Record<CharId, CharTrack>> = {};
  const state: Partial<Record<CharId, CharState>> = {};
  const fx: SceneTimeline["fx"] = [];
  const sfx: SceneTimeline["sfx"] = [];
  const phone: SceneTimeline["phone"] = [];
  const sms: SceneTimeline["sms"] = [];
  let thread = 0;

  (Object.keys(scene.cast) as CharId[]).forEach((id) => {
    const s = { ...defaultState(), ...scene.cast[id] };
    state[id] = s;
    tracks[id] = { moves: [], changes: [{ at: 0, state: { ...s } }] };
  });

  let t = SCENE_INTRO;
  let voN = 0;
  let pendingWalk = 0; // set beat'leri yürümeyi tetiklerse bir sonraki beat en az bu kadar sürer

  scene.beats.forEach((beat, index) => {
    if (beat.k === "set") {
      const id = beat.who;
      if (!state[id]) {
        state[id] = defaultState();
        tracks[id] = { moves: [], changes: [{ at: 0, state: { ...state[id]! } }] };
      }
      const prev = state[id]!;
      const { k, who, ...rest } = beat;
      const next: CharState = { ...prev, ...rest };
      if (rest.x != null && rest.x !== prev.x && prev.visible !== false) {
        tracks[id]!.moves.push({ at: t, from: prev.x, to: rest.x });
        pendingWalk = Math.max(pendingWalk, Math.round(WALK_FRAMES * 0.6));
      }
      // Görünmez karakter sahneye girerken: giriş noktasından yürüsün
      if (rest.visible === true && prev.visible === false && rest.x != null) {
        tracks[id]!.moves.push({ at: t, from: prev.x, to: rest.x });
        pendingWalk = Math.max(pendingWalk, Math.round(WALK_FRAMES * 0.6));
      }
      state[id] = next;
      tracks[id]!.changes.push({ at: t, state: { ...next } });
      beats.push({ beat, index, start: t, end: t });
      return;
    }
    if (beat.k === "phone") {
      phone.push({ at: t, mode: beat.mode, title: beat.title });
      if (beat.mode === "chat") thread++;
      beats.push({ beat, index, start: t, end: t });
      return;
    }
    let d = beatFrames(beat);
    let vo: TimedBeat["vo"];
    if ((beat.k === "line" || beat.k === "vo") && beat.text) {
      voN++;
      const id = `${scene.voPrefix ?? ""}S${scene.number}_${String(voN).padStart(2, "0")}`;
      const sec = VO_DURATIONS[id];
      if (sec != null) {
        const frames = Math.ceil(sec * FPS);
        vo = { id, frames };
        d = Math.max(VO_LEAD + frames + VO_TAIL, Math.round(1.1 * FPS));
      }
    }
    if (pendingWalk && beat.k === "act") d = Math.max(d, pendingWalk);
    pendingWalk = 0;
    if (beat.k === "line" && beat.mood && state[beat.who]) {
      state[beat.who] = { ...state[beat.who]!, mood: beat.mood };
      tracks[beat.who]!.changes.push({ at: t, state: { ...state[beat.who]! } });
    }
    if (beat.k === "vo" && beat.mood && state[beat.who]) {
      state[beat.who] = { ...state[beat.who]!, mood: beat.mood };
      tracks[beat.who]!.changes.push({ at: t, state: { ...state[beat.who]! } });
    }
    if (beat.k === "act" && beat.fx) fx.push({ id: beat.fx, start: t, end: t + d });
    if ((beat.k === "act" || beat.k === "line") && beat.sfx) sfx.push({ id: beat.sfx, at: t });
    if (beat.k === "sms") {
      sms.push({ at: t, from: beat.from, text: beat.text, thread });
      sfx.push({ id: beat.from === "me" ? "send" : "pop", at: t });
    }
    beats.push({ beat, index, start: t, end: t + d, vo });
    t += d;
  });

  return { scene, beats, duration: t + SCENE_OUTRO, tracks, fx, sfx, phone, sms };
};

export const easeInOut = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);

/** Karakterin belirli karedeki durumu + yürüyüş bilgisi. */
export const charAt = (track: CharTrack, frame: number) => {
  let st = track.changes[0].state;
  for (const c of track.changes) if (c.at <= frame) st = c.state;
  let x = st.x;
  let walking = false;
  let walkDir = 0;
  // en son başlayan hareketi bul
  let last: CharTrack["moves"][number] | null = null;
  for (const m of track.moves) if (m.at <= frame) last = m;
  if (last) {
    const dist = Math.abs(last.to - last.from);
    const dur = Math.max(30, Math.min(WALK_FRAMES * 1.6, (dist / 520) * FPS));
    const p = Math.min(1, (frame - last.at) / dur);
    x = last.from + (last.to - last.from) * easeInOut(p);
    walking = p < 1;
    walkDir = Math.sign(last.to - last.from);
  } else if (track.changes.length) {
    x = track.changes[0].state.x;
    // henüz hiç hareket başlamadıysa ilk durumdaki x
    for (const c of track.changes) if (c.at <= frame) x = c.state.x;
  }
  // Görünürlük: yürüyerek giriyorsa, hareket başlar başlamaz görünür olsun
  const visible = st.visible;
  return { ...st, x, walking, walkDir };
};

export const activeBeat = (tl: SceneTimeline, frame: number): TimedBeat | null => {
  let found: TimedBeat | null = null;
  for (const b of tl.beats) {
    if (b.end > b.start && frame >= b.start && frame < b.end) found = b;
  }
  return found;
};

export const fxProgress = (tl: SceneTimeline, id: FxId, frame: number) => {
  const f = tl.fx.find((e) => e.id === id);
  if (!f) return { started: false, p: 0, local: 0, start: Infinity };
  const local = frame - f.start;
  return {
    started: local >= 0,
    p: Math.max(0, Math.min(1, local / Math.max(1, f.end - f.start))),
    local,
    start: f.start,
  };
};

/** Kamera hedefini hesapla. */
export const camTarget = (
  tl: SceneTimeline,
  beatIdx: number,
  frame: number,
): { x: number; y: number; zoom: number } => {
  const wide = { x: 960, y: 540, zoom: 1 };
  const b = tl.beats[beatIdx];
  if (!b) return wide;
  const beat = b.beat;
  const cam: Cam | undefined = "cam" in beat ? beat.cam : undefined;
  if (cam === "wide") return wide;
  if (cam && typeof cam === "object") return { x: cam.x, y: cam.y ?? 560, zoom: cam.zoom };

  if (beat.k === "line" || beat.k === "vo") {
    const me = tl.tracks[beat.who];
    if (!me) return wide; // ekranda olmayan konuşmacı (telefon)
    const meSt = charAt(me, b.start);
    if (!meSt.visible) return wide;
    if (beat.k === "vo") return { x: meSt.x, y: 540, zoom: 1.35 };
    // önceki farklı konuşmacı ile iki kişilik çekim
    for (let i = beatIdx - 1; i >= 0; i--) {
      const pb = tl.beats[i].beat;
      if ((pb.k === "line") && pb.who !== beat.who) {
        const other = tl.tracks[pb.who];
        if (!other) break;
        const oSt = charAt(other, b.start);
        if (!oSt.visible || Math.abs(oSt.x - meSt.x) > 1000) break;
        return { x: (oSt.x + meSt.x) / 2, y: 560, zoom: 1.18 };
      }
    }
    return { x: meSt.x, y: 560, zoom: 1.3 };
  }
  // act / sms: önceki kamera korunur
  for (let i = beatIdx - 1; i >= 0; i--) {
    const pb = tl.beats[i];
    if (pb.end > pb.start) return camTarget(tl, i, frame);
  }
  return wide;
};

export const speakerColor = (id: CharId) => CHARACTERS[id].color;
