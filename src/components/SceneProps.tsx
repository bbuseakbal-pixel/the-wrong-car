import React from "react";
import { interpolate } from "remotion";
import { SceneTimeline, charAt, fxProgress } from "../lib/timeline";
import { FLOOR, display } from "../lib/theme";
import { Car, HOOD } from "./Car";
import { Books, CoffeeCup, Phone } from "./Props";
import { CHARACTERS } from "../data/characters";

const CAR_X = 1150;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeIn = (x: number) => x * x * x;

/** Elde tutulan eşyanın dünya koordinatı (Character.tsx ile uyumlu). */
const handPos = (x: number, facing: "left" | "right", h: number) => {
  const dir = facing === "left" ? -1 : 1;
  return { x: x + dir * (72 + 34) * h, y: FLOOR - 376 * h };
};

/* Karakterlerin ARKASINDA çizilenler */
export const PropsBack: React.FC<{ tl: SceneTimeline; frame: number }> = ({ tl, frame }) => {
  if (tl.scene.id !== "s3") return null;
  const drive = fxProgress(tl, "carDriveAway", frame);
  const beep = fxProgress(tl, "carBeep", frame);
  const spill = fxProgress(tl, "spill", frame);
  const cupOn = fxProgress(tl, "cupOnHood", frame);
  const dx = drive.started ? easeIn(drive.p) * 1700 : 0;
  const lights = beep.started && beep.p < 1 ? (Math.sin(beep.local / 6) > 0 ? 1 : 0.15) : drive.started ? 1 : 0;

  // Bardak
  const nina = tl.tracks.nina ? charAt(tl.tracks.nina, frame) : null;
  let cup: React.ReactNode = null;
  const hoodSpot = { x: HOOD.x1 + 70, y: HOOD.y };
  if (cupOn.started && nina) {
    const hp = handPos(nina.x, nina.facing, CHARACTERS.nina.height);
    const p = Math.min(1, cupOn.local / 45);
    const wx = interpolate(p, [0, 1], [hp.x, CAR_X + hoodSpot.x]) - CAR_X;
    const wy = interpolate(p, [0, 1], [hp.y, FLOOR + hoodSpot.y]) - FLOOR - Math.sin(p * Math.PI) * 30;
    let tilt = 0;
    let cx = wx;
    let cy = wy;
    if (spill.started) {
      const sp = Math.min(1, spill.local / 70);
      tilt = -100 * (1 - Math.pow(1 - sp, 3));
      cx = hoodSpot.x - sp * 10;
      cy = hoodSpot.y - sp * 6;
    }
    cup = (
      <g transform={`translate(${cx},${cy})`}>
        <CoffeeCup scale={1.05} tilt={tilt} />
      </g>
    );
  }

  // Kahve gölü + damlalar
  let coffee: React.ReactNode = null;
  if (spill.started) {
    const g = interpolate(spill.local, [40, 200], [0, 1], clamp);
    const drip = interpolate(spill.local, [90, 260], [0, 1], clamp);
    coffee = (
      <g>
        <ellipse cx={hoodSpot.x - 40} cy={HOOD.y + 3} rx={20 + g * 110} ry={4 + g * 7} fill="#6f4e37" opacity={0.95} />
        <ellipse cx={hoodSpot.x - 30} cy={HOOD.y + 1} rx={10 + g * 60} ry={2 + g * 3} fill="#a47551" opacity={0.7} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={HOOD.x1 - 34 + i * 14} y={HOOD.y + 10} width={8} height={drip * (90 + i * 40)} rx={4} fill="#6f4e37" opacity={0.9} />
        ))}
        {spill.local < 200 &&
          Array.from({ length: 7 }).map((_, i) => {
            const t = Math.max(0, (spill.local - 40 - i * 6) / 90);
            if (t <= 0 || t > 1) return null;
            return <circle key={i} cx={hoodSpot.x - 20 - t * (60 + i * 18)} cy={HOOD.y - 20 - Math.sin(t * Math.PI) * (50 + i * 10)} r={6 - i * 0.5} fill="#6f4e37" />;
          })}
      </g>
    );
  }

  // Egzoz dumanı
  const puffs = drive.started
    ? Array.from({ length: 6 }).map((_, i) => {
        const t = (drive.local - i * 10) / 60;
        if (t < 0 || t > 1) return null;
        return <circle key={i} cx={380 + t * -120} cy={-70 - t * 40} r={14 + t * 40} fill="#bfbfc8" opacity={(1 - t) * 0.5} />;
      })
    : null;

  return (
    <g transform={`translate(${CAR_X + dx},${FLOOR - 10})`}>
      {puffs}
      <Car wheelRot={dx * 0.9} lights={lights} shine={beep.started && beep.p < 1 ? 0.5 : 0} />
      {coffee}
      {cup}
    </g>
  );
};

/* Karakterlerin ÖNÜNDE çizilenler */
export const PropsFront: React.FC<{ tl: SceneTimeline; frame: number }> = ({ tl, frame }) => {
  const id = tl.scene.id;
  if (id === "s1") {
    const bump = fxProgress(tl, "bump", frame);
    const give = fxProgress(tl, "giveBook", frame);
    if (!bump.started || (give.started && give.local > 50)) return null;
    const fall = Math.min(1, bump.local / 30);
    const lift = give.started ? Math.min(1, give.local / 50) : 0;
    return (
      <g opacity={1 - lift}>
        {[
          [700, -18],
          [790, 12],
          [870, -6],
        ].map(([x, r], i) => (
          <g key={i} transform={`translate(${880 - (880 - x) * fall},${FLOOR - 380 + 370 * fall - Math.sin(fall * Math.PI) * 60 - lift * 200}) rotate(${r * fall * 3})`}>
            <Books scale={0.7} />
          </g>
        ))}
      </g>
    );
  }
  if (id === "s3") {
    const ring = fxProgress(tl, "phoneRing", frame);
    const out: React.ReactNode[] = [];
    if (ring.started && ring.local < 200) {
      const buzz = Math.sin(frame * 1.6) * 4;
      out.push(
        <g key="ring" transform="translate(560,600)">
          {[0, 1, 2].map((k) => {
            const t = ((frame + k * 15) % 45) / 45;
            return <circle key={k} r={20 + t * 60} fill="none" stroke="#ffc857" strokeWidth={5} opacity={1 - t} />;
          })}
          <Phone scale={1.4} buzz={buzz} />
          <text x={0} y={-100} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={36} fill="#fff" stroke="#1f1a2e" strokeWidth={8} paintOrder="stroke">
            Annem arıyor...
          </text>
        </g>,
      );
    }
    const beep = fxProgress(tl, "carBeep", frame);
    if (beep.started && beep.local < 100) {
      const s = interpolate(beep.local, [0, 8, 14], [0.3, 1.2, 1], clamp);
      out.push(
        <g key="beep" transform={`translate(1050,500) scale(${s}) rotate(-6)`}>
          <path d="M -200 0 L -150 -60 L -170 -110 L -90 -90 L -40 -150 L 0 -100 L 70 -140 L 80 -80 L 170 -90 L 140 -30 L 210 10 L 130 40 L 160 100 L 70 80 L 30 140 L -20 80 L -100 120 L -100 60 L -190 60 Z" fill="#ffc857" stroke="#1f1a2e" strokeWidth={8} />
          <text x={0} y={18} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={66} fill="#1f1a2e">
            BİİP! BİİP!
          </text>
        </g>,
      );
    }
    const missed = fxProgress(tl, "missedCalls", frame);
    if (missed.started && missed.local < 160) {
      const a = interpolate(missed.local, [0, 12, 140, 160], [0, 1, 1, 0], clamp);
      out.push(
        <g key="missed" opacity={a} transform={`translate(700,${300 - (1 - a) * 30})`}>
          <rect x={-250} y={-50} width={500} height={100} rx={26} fill="#ffffff" stroke="#ff3b5c" strokeWidth={5} />
          <circle cx={-195} cy={0} r={30} fill="#ff3b5c" />
          <text x={-195} y={12} textAnchor="middle" fontSize={34} fontWeight={800} fill="#fff" fontFamily={display}>7</text>
          <text x={-150} y={-6} fontFamily={display} fontWeight={700} fontSize={32} fill="#1f1a2e">Annem</text>
          <text x={-150} y={30} fontFamily={display} fontWeight={500} fontSize={26} fill="#ff3b5c">7 cevapsız arama</text>
        </g>,
      );
    }
    return <g>{out}</g>;
  }
  if (id === "s6") {
    const th = fxProgress(tl, "throwPhone", frame);
    if (!th.started) return null;
    const p = Math.min(1, th.local / 40);
    const x = interpolate(p, [0, 1], [860, 1130]);
    const y = interpolate(p, [0, 1], [640, 790]) - Math.sin(p * Math.PI) * 140;
    return (
      <g transform={`translate(${x},${y}) rotate(${p * 540})`}>
        <Phone scale={1.1} lit={false} />
      </g>
    );
  }
  return null;
};

/* Ekran uzayında efektler (kameradan bağımsız) */
export const ScreenFx: React.FC<{ tl: SceneTimeline; frame: number }> = ({ tl, frame }) => {
  const out: React.ReactNode[] = [];
  const spill = fxProgress(tl, "spill", frame);
  if (spill.started && spill.p < 1) {
    const a = interpolate(spill.p, [0, 0.08, 0.9, 1], [0, 1, 1, 0], clamp);
    out.push(
      <div key="slow" style={{ position: "absolute", inset: 0, opacity: a }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(20,10,0,0.55) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(255,190,120,0.12)", mixBlendMode: "multiply" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 110, background: "#000" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 110, background: "#000" }} />
        <div style={{ position: "absolute", top: 140, right: 110, fontFamily: display, fontWeight: 700, fontSize: 54, color: "#fff", letterSpacing: 10, opacity: 0.6 + 0.4 * Math.sin(frame / 8) }}>
          ● AĞIR ÇEKİM
        </div>
      </div>,
    );
  }
  const sp = tl.fx.filter((f) => f.id === "sparkle");
  for (const s of sp) {
    const local = frame - s.start;
    if (local < 0 || local > s.end - s.start + 30) continue;
    out.push(
      <svg key={`sp${s.start}`} width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 14 }).map((_, i) => {
          const ang = (i / 14) * Math.PI * 2;
          const r = 260 + (i % 3) * 70;
          const t = ((local + i * 7) % 60) / 60;
          const x = 960 + Math.cos(ang) * r;
          const y = 470 + Math.sin(ang) * r * 0.65;
          const sc = Math.sin(t * Math.PI) * 1.2;
          return (
            <path key={i} transform={`translate(${x},${y}) scale(${sc})`} d="M 0 -22 L 5 -5 L 22 0 L 5 5 L 0 22 L -5 5 L -22 0 L -5 -5 Z" fill={["#ffd166", "#ff9ec4", "#ffffff"][i % 3]} />
          );
        })}
      </svg>,
    );
  }
  return <>{out}</>;
};
