import React, { useMemo } from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Background, Foreground } from "../backgrounds/Backgrounds";
import { Character } from "../components/Character";
import { ActionCaption, DialogueBox, LocationChip, PhoneOverlay } from "../components/Overlays";
import { PropsBack, PropsFront, ScreenFx } from "../components/SceneProps";
import { CHARACTERS } from "../data/characters";
import { CharId, SceneDef } from "../data/types";
import { FLOOR, H, W } from "../lib/theme";
import { SceneTimeline, VO_LEAD, buildTimeline, camTarget, charAt, easeInOut, fxProgress } from "../lib/timeline";

type CamV = { x: number; y: number; zoom: number };
const CAM_T = 50;

const timedIdx = (tl: SceneTimeline) => tl.beats.map((b, i) => (b.end > b.start ? i : -1)).filter((i) => i >= 0);

const camAt = (tl: SceneTimeline, order: number[], k: number, frame: number): CamV => {
  if (k < 0) {
    const first = order[0];
    return first != null ? aerialOr(tl, first, tl.beats[first].start) : { x: 960, y: 540, zoom: 1 };
  }
  const i = order[k];
  const b = tl.beats[i];
  const target = aerialOr(tl, i, frame);
  if ("fx" in b.beat && b.beat.fx === "aerial") return target;
  const prev = camAt(tl, order, k - 1, b.start);
  const e = easeInOut(Math.min(1, Math.max(0, (frame - b.start) / CAM_T)));
  return {
    x: prev.x + (target.x - prev.x) * e,
    y: prev.y + (target.y - prev.y) * e,
    zoom: prev.zoom + (target.zoom - prev.zoom) * e,
  };
};

const aerialOr = (tl: SceneTimeline, i: number, frame: number): CamV => {
  const b = tl.beats[i];
  if ("fx" in b.beat && b.beat.fx === "aerial") {
    const p = easeInOut(Math.min(1, Math.max(0, (frame - b.start) / (b.end - b.start))));
    return { x: 960, y: 320 + 220 * p, zoom: 1.7 - 0.7 * p };
  }
  return camTarget(tl, i, frame);
};

const applyCam = (c: CamV) => {
  const z = Math.max(1, c.zoom);
  const vw = W / z;
  const vh = H / z;
  const left = Math.min(W - vw, Math.max(0, c.x - vw / 2));
  const top = Math.min(H - vh, Math.max(0, c.y - vh / 2));
  return `scale(${z}) translate(${-left}px, ${-top}px)`;
};

export const SceneView: React.FC<{ scene: SceneDef }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const tl = useMemo(() => buildTimeline(scene), [scene]);
  const order = useMemo(() => timedIdx(tl), [tl]);

  // aktif beat
  let k = -1;
  for (let j = 0; j < order.length; j++) if (tl.beats[order[j]].start <= frame) k = j;
  const cur = k >= 0 ? tl.beats[order[k]] : null;
  const curActive = cur && frame < cur.end ? cur : null;
  const cam = camAt(tl, order, k, frame);

  // Sarsıntı efektleri
  const bump = fxProgress(tl, "bump", frame);
  const beep = fxProgress(tl, "carBeep", frame);
  let shake = 0;
  if (bump.started && bump.local < 20) shake = Math.sin(bump.local * 2.4) * (20 - bump.local) * 0.8;
  if (beep.started && beep.local < 14) shake = Math.sin(beep.local * 3) * (14 - beep.local) * 0.6;

  const wipe = fxProgress(tl, "wipe", frame);
  const wiping = wipe.started && wipe.p < 1;

  // Karakterler
  const chars = (Object.keys(tl.tracks) as CharId[]).map((id) => {
    const tr = tl.tracks[id]!;
    const st = charAt(tr, frame);
    let moodSince = 0;
    for (let i = 1; i < tr.changes.length; i++) {
      if (tr.changes[i].at <= frame && tr.changes[i].state.mood !== tr.changes[i - 1].state.mood) moodSince = tr.changes[i].at;
    }
    let talking = 0;
    let gesture = false;
    if (curActive && curActive.beat.k === "line" && curActive.beat.who === id) {
      const local = frame - curActive.start - (curActive.vo ? VO_LEAD : 0);
      const talkDur = curActive.vo ? curActive.vo.frames - 4 : curActive.beat.text.length * 1.4 + 6;
      if (local >= 0 && local < talkDur) talking = Math.max(0, Math.sin(local * 0.55)) * 0.85 + 0.1;
      gesture = curActive.beat.text.length > 28 && curActive.index % 2 === 0;
    }
    if (id === "nina" && wiping) gesture = true;
    let jump = 0;
    if (id === "nina" && beep.started && beep.local < 24) jump = -Math.sin((beep.local / 24) * Math.PI) * 50;
    // yürürken yön: hareket yönüne bak
    const facing = st.walking && st.walkDir !== 0 ? (st.walkDir > 0 ? "right" : "left") : st.facing;
    return { id, st: { ...st, facing }, moodSince, talking, gesture, jump };
  });

  // Telefon durumu
  let phone: { mode: "off" | "chat" | "video"; title?: string; at: number } = { mode: "off", at: 0 };
  let phoneOffAt: number | null = null;
  let lastOn: typeof phone | null = null;
  for (const p of tl.phone) {
    if (p.at > frame) break;
    if (p.mode !== "off") {
      phone = { mode: p.mode, title: p.title, at: lastOn && lastOn.mode === p.mode ? lastOn.at : p.at };
      lastOn = phone;
      phoneOffAt = null;
    } else {
      phoneOffAt = p.at;
    }
  }
  const threadMsgs = (() => {
    const msgs = tl.sms.filter((m) => m.at <= frame);
    if (!msgs.length) return [];
    const th = msgs[msgs.length - 1].thread;
    return tl.sms.filter((m) => m.thread === th && m.at <= frame);
  })();
  const phoneShown = lastOn && (phoneOffAt == null || frame < phoneOffAt + 20);
  const mom = chars.find((c) => c.id === "mom");

  const fade = interpolate(frame, [0, 20, tl.duration - 20, tl.duration], [1, 0, 0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translate(${shake}px, ${shake * 0.4}px)` }}>
        <AbsoluteFill style={{ transform: applyCam(cam), transformOrigin: "0 0" }}>
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <Background id={scene.bg} frame={frame} />
            <PropsBack tl={tl} frame={frame} />
            {chars
              .filter((c) => c.st.visible && c.id !== "mom")
              .map((c) => (
                <g key={c.id} transform={`translate(${c.st.x + (c.id === "nina" && wiping ? Math.sin(frame * 0.8) * 6 : 0)},${FLOOR + c.jump})`}>
                  <Character
                    id={c.id}
                    frame={frame}
                    mood={c.st.mood}
                    moodSince={c.moodSince}
                    outfit={c.st.outfit}
                    hold={c.st.hold}
                    facing={c.st.facing}
                    walking={c.st.walking}
                    seated={c.st.seated}
                    talking={c.talking}
                    gesture={c.gesture}
                  />
                </g>
              ))}
            <Foreground id={scene.bg} frame={frame} />
            <PropsFront tl={tl} frame={frame} />
          </svg>
        </AbsoluteFill>
      </AbsoluteFill>

      {/* Yumuşak çizgi film ışığı: sıcak parıltı + hafif kenar karartma */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background: "radial-gradient(ellipse at 50% 35%, rgba(255,236,214,0.16) 0%, rgba(255,236,214,0) 55%, rgba(70,30,70,0.22) 100%)",
          mixBlendMode: "soft-light",
        }}
      />
      <AbsoluteFill style={{ pointerEvents: "none", background: "rgba(255,214,225,0.06)" }} />

      <ScreenFx tl={tl} frame={frame} />

      {phoneShown && lastOn && lastOn.mode !== "off" && (
        <PhoneOverlay
          frame={frame}
          since={lastOn.at}
          until={phoneOffAt}
          mode={lastOn.mode}
          title={lastOn.title ?? ""}
          msgs={threadMsgs}
          momTalking={mom?.talking ?? 0}
          momMood={mom?.st.mood ?? "happy"}
        />
      )}

      {curActive && curActive.beat.k === "act" && curActive.beat.caption && curActive.beat.fx !== "carBeep" && (
        <ActionCaption text={curActive.beat.caption} local={frame - curActive.start} dur={curActive.end - curActive.start} />
      )}
      {curActive && (curActive.beat.k === "line" || curActive.beat.k === "vo") && (
        <DialogueBox
          who={curActive.beat.who}
          text={curActive.beat.text}
          vo={curActive.beat.k === "vo"}
          local={frame - curActive.start}
          dur={curActive.end - curActive.start}
          shiftLeft={!!phoneShown}
        />
      )}

      <LocationChip n={scene.number} title={scene.title} location={scene.location} time={scene.time} frame={frame} />

      {/* Seslendirme */}
      {tl.beats.map((b) =>
        b.vo ? (
          <Sequence key={`vo-${b.vo.id}`} from={b.start + VO_LEAD} durationInFrames={b.vo.frames + 6} layout="none">
            <Audio src={staticFile(`audio/vo/${b.vo.id}.wav`)} volume={1} />
          </Sequence>
        ) : null,
      )}

      {/* Ses efektleri */}
      {tl.sfx.map((s, i) => (
        <Sequence key={i} from={s.at} durationInFrames={240} layout="none">
          <Audio src={staticFile(`audio/sfx-${s.id}.wav`)} volume={0.7} />
        </Sequence>
      ))}

      <AbsoluteFill style={{ background: "#000", opacity: fade, pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};

export const sceneDuration = (scene: SceneDef) => buildTimeline(scene).duration;
export { CHARACTERS };
