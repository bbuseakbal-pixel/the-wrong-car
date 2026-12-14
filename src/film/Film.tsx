import React, { useMemo } from "react";
import { AbsoluteFill, Audio, Img, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame } from "remotion";
import { body, FPS, H, hand, serif, W } from "../lib/theme";
import { FilmPhone, Notice } from "./FilmPhone";
import { IMAGES } from "./images";
import { CLIP_FILES, IMAGE_FILES, VO_FILES } from "./manifest";
import { Line, Move, SCENES, Speaker } from "./shots";
import { buildFilm, TimedShot } from "./timing";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (x: number) => 1 - Math.pow(1 - x, 2.2);

export const SPEAKER: Record<Speaker, { name: string; color: string }> = {
  nina: { name: "Nina", color: "#ffb4a2" },
  harry: { name: "Harry", color: "#9db4ff" },
  emma: { name: "Emma", color: "#ffe08a" },
  olivia: { name: "Olivia", color: "#d0b3ff" },
  mom: { name: "Annem", color: "#a7e3c4" },
  jake: { name: "Jake", color: "#8ff0c4" },
  student: { name: "Öğrenci", color: "#d6d6d6" },
  girl1: { name: "Kız", color: "#ffc6d9" },
  girl2: { name: "Kız", color: "#c6ecff" },
};

/* ─────────────── Kamera hareketi */
const camera = (move: Move | undefined, l: number, dur: number) => {
  const p = Math.min(1, Math.max(0, l / dur));
  switch (move) {
    case "in":
      return { s: 1.02 + 0.1 * ease(p), x: 0, y: 0 };
    case "slowin":
      return { s: 1.0 + 0.055 * p, x: 0, y: 0 };
    case "out":
      return { s: 1.14 - 0.12 * ease(p), x: 0, y: 0 };
    case "left":
      return { s: 1.1, x: 3.5 - 7 * p, y: 0 };
    case "right":
      return { s: 1.1, x: -3.5 + 7 * p, y: 0 };
    case "up":
      return { s: 1.1, x: 0, y: 3 - 6 * p };
    case "down":
      return { s: 1.1, x: 0, y: -3 + 6 * p };
    case "punch": {
      const k = spring({ frame: l, fps: FPS, config: { damping: 20, stiffness: 260 } });
      return { s: 1.0 + 0.12 * k + 0.02 * p, x: 0, y: 0 };
    }
    default:
      return { s: 1.03 + 0.01 * p, x: Math.sin(l / 90) * 0.3, y: 0 };
  }
};

/* ─────────────── Görsel / klip / yer tutucu */
const Plate: React.FC<{ ts: TimedShot; l: number; grade: string }> = ({ ts, l, grade }) => {
  const { shot } = ts;
  const cam = camera(shot.move, l, ts.dur);
  const fo = shot.focus ?? [0.5, 0.45];
  let shake = { x: 0, y: 0 };
  if (shot.fx?.includes("shake") && l < 24) shake = { x: Math.sin(l * 2.1) * (24 - l) * 0.9, y: Math.cos(l * 2.7) * (24 - l) * 0.5 };
  const beep = shot.fx?.includes("beep") ? (l % 22 < 8 && l < 70 ? 1.45 : 1) : 1;
  const slow = shot.fx?.includes("slowmo");
  const style: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transformOrigin: `${fo[0] * 100}% ${fo[1] * 100}%`,
    transform: `translate(${cam.x + shake.x / 19.2}%, ${cam.y + shake.y / 10.8}%) scale(${cam.s})`,
    filter: `${grade} brightness(${beep})${slow ? " saturate(1.15) contrast(1.08)" : ""}`,
  };
  const img = IMAGE_FILES[shot.img];
  const clip = ts.clip ? CLIP_FILES[ts.clip] : undefined;
  const dreamy = shot.fx?.includes("dreamy");
  if (clip) {
    const vol = ts.speaks ? 1 : shot.clipAudio ?? 0.5;
    const clipStyle: React.CSSProperties = { ...style, transformOrigin: "50% 50%", transform: `translate(${shake.x / 19.2}%, ${shake.y / 10.8}%) scale(1.001)` };
    return <OffthreadVideo src={staticFile(clip)} muted={vol === 0} volume={vol} style={clipStyle} />;
  }
  if (img) {
    return (
      <>
        <Img src={staticFile(img)} style={style} />
        {dreamy && <Img src={staticFile(img)} style={{ ...style, filter: `${grade} blur(14px) brightness(1.25)`, mixBlendMode: "screen", opacity: 0.35 }} />}
      </>
    );
  }
  // Yer tutucu
  const spec = IMAGES.find((i) => i.id === shot.img);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at ${fo[0] * 100}% ${fo[1] * 100}%, #3a3346 0%, #15131a 70%)`, transform: `scale(${cam.s})`, alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", color: "#fff", maxWidth: 1300 }}>
        <div style={{ fontFamily: body, fontWeight: 800, fontSize: 26, letterSpacing: 6, opacity: 0.5 }}>GÖRSEL BEKLENİYOR · public/film/{shot.img}.jpg</div>
        <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 64, marginTop: 16 }}>{spec?.tr ?? shot.img}</div>
        <div style={{ fontFamily: body, fontWeight: 700, fontSize: 26, marginTop: 14, opacity: 0.45 }}>KLİP: public/film/clips/{shot.clipId}.mp4 · {shot.move ?? "still"}</div>
      </div>
    </AbsoluteFill>
  );
};

/* ─────────────── Altyazı */
const Subtitle: React.FC<{ line: Line; l: number; dur: number }> = ({ line, l, dur }) => {
  const a = interpolate(l, [0, 6, dur - 6, dur], [0, 1, 1, 0], clamp);
  const sp = SPEAKER[line.who];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 42, display: "flex", flexDirection: "column", alignItems: "center", opacity: a }}>
      <div style={{ fontFamily: body, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: sp.color, textTransform: "uppercase", textShadow: "0 2px 8px rgba(0,0,0,0.9)", marginBottom: 4 }}>
        {sp.name}{line.vo ? " · iç ses" : ""}
      </div>
      <div
        style={{
          maxWidth: 1500,
          textAlign: "center",
          fontFamily: line.vo ? serif : body,
          fontStyle: line.vo ? "italic" : "normal",
          fontWeight: line.vo ? 600 : 800,
          fontSize: line.vo ? 46 : 44,
          lineHeight: 1.22,
          color: "#fff",
          textShadow: "0 2px 4px rgba(0,0,0,0.95), 0 0 24px rgba(0,0,0,0.7)",
        }}
      >
        {line.text}
      </div>
    </div>
  );
};

/* ─────────────── Sahne başlığı */
const SceneTitle: React.FC<{ n: number; l: number }> = ({ n, l }) => {
  const s = SCENES.find((x) => x.n === n)!;
  const a = interpolate(l, [10, 35, 190, 225], [0, 1, 1, 0], clamp);
  return (
    <div style={{ position: "absolute", top: 172, left: 120, opacity: a, transform: `translateY(${(1 - a) * 12}px)` }}>
      <div style={{ fontFamily: body, fontWeight: 800, fontSize: 22, letterSpacing: 8, color: "rgba(255,255,255,0.75)" }}>SAHNE {n}</div>
      <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 58, color: "#fff", textShadow: "0 4px 20px rgba(0,0,0,0.6)" }}>{s.title}</div>
      <div style={{ width: 80, height: 2, background: "#e8c07d", margin: "10px 0" }} />
      <div style={{ fontFamily: body, fontWeight: 700, fontSize: 26, color: "rgba(255,255,255,0.85)", textShadow: "0 2px 8px rgba(0,0,0,0.7)" }}>
        {s.location} · {s.time}
      </div>
    </div>
  );
};

const Note: React.FC<{ text: string; l: number; dur: number }> = ({ text, l, dur }) => {
  const a = interpolate(l, [8, 24, dur - 20, dur - 4], [0, 1, 1, 0], clamp);
  const italic = text.startsWith("*");
  return (
    <div style={{ position: "absolute", top: 168, width: "100%", textAlign: "center", opacity: a }}>
      <span style={{ fontFamily: italic ? hand : serif, fontStyle: italic ? "normal" : "italic", fontWeight: 700, fontSize: italic ? 54 : 60, color: "#fff", textShadow: "0 3px 16px rgba(0,0,0,0.8)", letterSpacing: italic ? 0 : 2 }}>
        {text.replace(/\*/g, "")}
      </span>
    </div>
  );
};

/* ─────────────── Sinematik katmanlar */
export const FilmLook: React.FC<{ frame: number; bars?: boolean }> = ({ frame, bars = true }) => {
  const ox = Math.floor(((frame * 7919) % 384));
  const oy = Math.floor(((frame * 104729) % 384));
  return (
    <>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)" }} />
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile("film-fx/grain.png")})`, backgroundPosition: `${ox}px ${oy}px`, opacity: 0.09, mixBlendMode: "overlay" }} />
      {bars && (
        <>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 104, background: "#000" }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 104, background: "#000" }} />
        </>
      )}
    </>
  );
};

/* ─────────────── Ana film */
export const Film: React.FC = () => {
  const frame = useCurrentFrame();
  const tl = useMemo(() => buildFilm(), []);
  const idx = tl.shots.findIndex((s) => frame >= s.from && frame < s.from + s.dur);
  const ts = idx >= 0 ? tl.shots[idx] : null;

  // telefon durumu
  let phoneOn: { mode: "chat" | "video"; title: string; at: number } | null = null;
  let phoneOff: number | null = null;
  for (const p of tl.phone) {
    if (p.at > frame) break;
    if (p.mode === "off") phoneOff = p.at;
    else {
      phoneOn = { mode: p.mode, title: p.title ?? "", at: phoneOn && phoneOn.mode === p.mode ? phoneOn.at : p.at };
      phoneOff = null;
    }
  }
  const visibleMsgs = tl.sms.filter((m) => m.at <= frame);
  const thread = visibleMsgs.length ? visibleMsgs[visibleMsgs.length - 1].thread : -1;
  const msgs = tl.sms.filter((m) => m.thread === thread && m.at <= frame);
  const showPhone = phoneOn && (phoneOff == null || frame < phoneOff + 22);

  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Sequence durationInFrames={tl.titleFrames}>
        <FilmTitle />
      </Sequence>

      {ts && (() => {
        const l = frame - ts.from;
        const sc = SCENES.find((s) => s.n === ts.shot.scene)!;
        const line = ts.lines.find((x) => l >= x.start && l < x.start + x.dur);
        const trans = ts.shot.trans ?? (ts.sceneStart ? "fade" : "cut");
        const fadeIn = trans === "fade" ? interpolate(l, [0, 24], [1, 0], clamp) : 0;
        const next = tl.shots[idx + 1];
        const fadeOut = !next || next.sceneStart ? interpolate(l, [ts.dur - 20, ts.dur], [0, 1], clamp) : 0;
        const whip = trans === "whip" ? interpolate(l, [0, 10], [1, 0], clamp) : 0;
        const flash = trans === "flash" || ts.shot.fx?.includes("flash") ? interpolate(l, [0, 12], [0.95, 0], clamp) : 0;
        const ringOn = ts.shot.fx?.includes("ring");
        const missedOn = ts.shot.fx?.includes("missed");
        const sparkle = ts.shot.fx?.includes("sparkle");
        const slow = ts.shot.fx?.includes("slowmo");
        return (
          <AbsoluteFill>
            <AbsoluteFill style={{ transform: `translateX(${whip * 18}%)`, filter: whip ? `blur(${whip * 18}px)` : undefined }}>
              <Plate ts={ts} l={l} grade={sc.grade} />
            </AbsoluteFill>
            {sparkle && (
              <AbsoluteFill style={{ background: `radial-gradient(circle at ${20 + (l / ts.dur) * 60}% 30%, rgba(255,214,160,0.45) 0%, rgba(255,180,120,0.15) 25%, rgba(0,0,0,0) 55%)`, mixBlendMode: "screen" }} />
            )}
            {slow && <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 35%, rgba(20,8,0,0.6) 100%)" }} />}
            <FilmLook frame={frame} />
            {ts.sceneStart && <SceneTitle n={ts.shot.scene} l={l} />}
            {ts.shot.note && <Note text={ts.shot.note} l={l} dur={ts.dur} />}
            {ringOn && <Notice frame={frame} start={ts.from + 6} dur={ts.dur - 6} title="Annem" sub="arıyor..." color="#34c759" ringing />}
            {missedOn && <Notice frame={frame} start={ts.from + 10} dur={ts.dur - 10} title="Annem" sub="7 cevapsız arama" color="#ff3b30" />}
            {line && <Subtitle line={line} l={l - line.start} dur={line.dur} />}
            {flash > 0 && <AbsoluteFill style={{ background: "#fff", opacity: flash }} />}
            {(fadeIn > 0 || fadeOut > 0) && <AbsoluteFill style={{ background: "#000", opacity: Math.max(fadeIn, fadeOut) }} />}
          </AbsoluteFill>
        );
      })()}

      {showPhone && phoneOn && <FilmPhone frame={frame} since={phoneOn.at} until={phoneOff} mode={phoneOn.mode} title={phoneOn.title} msgs={msgs} />}

      <Sequence from={tl.total - tl.endFrames} durationInFrames={tl.endFrames}>
        <FilmEnd />
      </Sequence>

      {/* ── Ses: seslendirme, efektler, müzik */}
      {tl.shots.flatMap((s) =>
        s.lines
          .filter((x) => !s.speaks && VO_FILES[x.key])
          .map((x) => (
            <Sequence key={x.key} from={s.from + x.start} durationInFrames={x.dur + 30} layout="none">
              <Audio src={staticFile(VO_FILES[x.key])} />
            </Sequence>
          )),
      )}
      {tl.shots.flatMap((s) =>
        (s.clip && (s.speaks || (s.shot.clipAudio ?? 0.5) > 0) ? [] : s.shot.sfx ?? []).map((id, i) => (
          <Sequence key={`${s.shot.clipId}-${id}-${i}`} from={s.from} durationInFrames={240} layout="none">
            <Audio src={staticFile(`audio/sfx-${id}.wav`)} volume={0.6} />
          </Sequence>
        )),
      )}
      {tl.sms.map((m, i) => (
        <Sequence key={`sms${i}`} from={m.at + (m.from === "them" ? 26 : 0)} durationInFrames={40} layout="none">
          <Audio src={staticFile(`audio/sfx-${m.from === "me" ? "send" : "pop"}.wav`)} volume={0.5} />
        </Sequence>
      ))}
      <MusicBed tl={tl} />
    </AbsoluteFill>
  );
};

const MusicBed: React.FC<{ tl: ReturnType<typeof buildFilm> }> = ({ tl }) => {
  // VO varken müziği kıs
  const voWindows = tl.shots.flatMap((s) => s.lines.filter((x) => s.speaks || VO_FILES[x.key]).map((x) => [s.from + x.start, s.from + x.start + x.dur]));
  const blocks: { id: string; from: number; to: number }[] = [{ id: "night", from: 0, to: tl.titleFrames }];
  for (const r of tl.sceneRanges) {
    const id = SCENES.find((s) => s.n === r.n)!.music;
    const last = blocks[blocks.length - 1];
    if (last.id === id) last.to = r.to;
    else blocks.push({ id, from: r.from, to: r.to });
  }
  blocks.push({ id: "campus", from: tl.total - tl.endFrames, to: tl.total });
  return (
    <>
      {blocks.map((b, i) => {
        const dur = b.to - b.from;
        return (
          <Sequence key={i} from={b.from} durationInFrames={dur} layout="none">
            <Audio
              src={staticFile(`audio/music-${b.id}.wav`)}
              loop
              volume={(f) => {
                const g = b.from + f;
                const duck = voWindows.some(([a, z]) => g >= a - 6 && g <= z + 6) ? 0.45 : 1;
                return interpolate(f, [0, 50, dur - 50, dur], [0, 0.26, 0.26, 0], clamp) * duck;
              }}
            />
          </Sequence>
        );
      })}
    </>
  );
};

/* ─────────────── Açılış / kapanış / kapak */
const BgImage: React.FC<{ id: string; frame: number; dim: number; grade?: string }> = ({ id, frame, dim, grade = "" }) => {
  const src = IMAGE_FILES[id];
  return (
    <AbsoluteFill>
      {src ? (
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.04 + frame * 0.00012})`, filter: grade }} />
      ) : (
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 60% 60%, #5a3a2a 0%, #120d10 70%)" }} />
      )}
      <AbsoluteFill style={{ background: `rgba(0,0,0,${dim})` }} />
    </AbsoluteFill>
  );
};

export const FilmTitle: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [40, 90], [0, 1], clamp);
  const b = interpolate(f, [100, 140], [0, 1], clamp);
  const out = interpolate(f, [TITLE_FADE_OUT, TITLE_FADE_OUT + 30], [0, 1], clamp);
  const fin = interpolate(f, [0, 30], [1, 0], clamp);
  return (
    <AbsoluteFill>
      <BgImage id="s3_car_hero" frame={f} dim={0.45} grade="saturate(1.1) contrast(1.06) sepia(0.08)" />
      <FilmLook frame={f} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
        <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 170, color: "#fff", letterSpacing: 14 * a, opacity: a, textShadow: "0 8px 40px rgba(0,0,0,0.6)" }}>THE WRONG CAR</div>
        <div style={{ width: 160 * b, height: 2, background: "#e8c07d", margin: "18px 0" }} />
        <div style={{ fontFamily: body, fontWeight: 700, fontSize: 36, letterSpacing: 10, color: "rgba(255,255,255,0.9)", opacity: b }}>BÖLÜM 1 · İLK HATA</div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(out, fin) }} />
    </AbsoluteFill>
  );
};
const TITLE_FADE_OUT = 7 * FPS - 30;

export const FilmEnd: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [20, 60], [0, 1], clamp);
  const b = interpolate(f, [110, 150], [0, 1], clamp);
  const c = spring({ frame: f - 220, fps: FPS, config: { damping: 14 } });
  const out = interpolate(f, [9 * FPS - 40, 9 * FPS], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <BgImage id="s8_final" frame={f} dim={0.6} grade="saturate(0.95) contrast(1.1)" />
      <FilmLook frame={f} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
        <div style={{ fontFamily: serif, fontStyle: "italic", fontWeight: 600, fontSize: 110, color: "#fff", opacity: a }}>Devam edecek...</div>
        <div style={{ marginTop: 40, fontFamily: body, fontWeight: 800, fontSize: 26, letterSpacing: 8, color: "#e8c07d", opacity: b }}>SONRAKİ BÖLÜM</div>
        <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 76, color: "#fff", opacity: b }}>Kahve Randevusu?</div>
        <div style={{ marginTop: 50, transform: `scale(${c})`, fontFamily: body, fontWeight: 800, fontSize: 40, color: "#fff", background: "#e50914", padding: "14px 44px", borderRadius: 12 }}>ABONE OL 🔔</div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#000", opacity: out }} />
    </AbsoluteFill>
  );
};

export const FilmThumbnail: React.FC = () => (
  <AbsoluteFill>
    <BgImage id="s3_two_shot" frame={0} dim={0.15} grade="saturate(1.15) contrast(1.08) sepia(0.06)" />
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 55%)" }} />
    <div style={{ position: "absolute", left: 90, top: 180 }}>
      <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 150, lineHeight: 0.95, color: "#fff", textShadow: "0 8px 30px rgba(0,0,0,0.6)" }}>
        Yanlış<br />Araba
      </div>
      <div style={{ marginTop: 26, display: "inline-block", fontFamily: body, fontWeight: 800, fontSize: 44, color: "#111", background: "#e8c07d", padding: "8px 28px", borderRadius: 10 }}>BÖLÜM 1</div>
    </div>
  </AbsoluteFill>
);

export const filmDuration = () => buildFilm().total;
export { H, W };
