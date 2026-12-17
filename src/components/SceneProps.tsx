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
  if (tl.scene.car) {
    const car = tl.scene.car;
    const drive = fxProgress(tl, "carDriveAway", frame);
    const dx = drive.started ? easeIn(drive.p) * 1700 : 0;
    return (
      <g transform={`translate(${car.x + dx},${FLOOR - 10})`}>
        <Car wheelRot={dx * 0.9} lights={1} shine={0.4} />
        {car.stain && (
          <g opacity={0.8}>
            <ellipse cx={HOOD.x1 + 40} cy={HOOD.y + 3} rx={70} ry={6} fill="#6f4e37" opacity={0.55} />
            <path d={`M ${HOOD.x1 - 10} ${HOOD.y + 12} q 4 24 -2 40`} stroke="#6f4e37" strokeWidth={6} strokeLinecap="round" opacity={0.5} fill="none" />
          </g>
        )}
      </g>
    );
  }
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
  const watch = fxProgress(tl, "watcher", frame);
  if (watch.started) {
    const a = Math.min(1, watch.local / 30);
    const flash = watch.local > 50 && watch.local < 62 ? 1 - (watch.local - 50) / 12 : 0;
    return (
      <g transform="translate(1720,830) scale(0.62)" opacity={a}>
        <circle cx={40} cy={-330} r={120 * flash} fill="#ffffff" opacity={flash * 0.8} />
        <path d="M -110 -420 Q 0 -520 110 -420 Z" fill="#14121f" />
        <line x1={0} y1={-420} x2={0} y2={-260} stroke="#14121f" strokeWidth={8} />
        <rect x={-40} y={-300} width={80} height={220} rx={34} fill="#14121f" />
        <circle cx={0} cy={-340} r={34} fill="#14121f" />
        <rect x={-34} y={-90} width={24} height={90} fill="#14121f" />
        <rect x={10} y={-90} width={24} height={90} fill="#14121f" />
        <rect x={26} y={-352} width={30} height={46} rx={6} fill="#2a2840" stroke="#5a5880" strokeWidth={3} />
      </g>
    );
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
  const card = (key: string, local: number, len: number, node: React.ReactNode) => {
    const a = interpolate(local, [0, 12, len - 14, len], [0, 1, 1, 0], clamp);
    const s = interpolate(local, [0, 12], [0.85, 1], clamp);
    return (
      <div key={key} style={{ position: "absolute", inset: 0, opacity: a, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ transform: `scale(${s})` }}>{node}</div>
      </div>
    );
  };
  const contact = fxProgress(tl, "contact", frame);
  if (contact.started && contact.p < 1) {
    out.push(
      card("contact", contact.local, contact.start === Infinity ? 0 : tl.fx.find((f) => f.id === "contact")!.end - contact.start, (
        <div style={{ width: 620, background: "#fff", borderRadius: 40, padding: "26px 34px", border: "8px solid #4a2f45", boxShadow: "0 14px 0 #4a2f45", fontFamily: display }}>
          <div style={{ fontSize: 30, color: "#9a8aa6", fontWeight: 600 }}>Son Aramalar</div>
          <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 16 }}>
            <div style={{ width: 90, height: 90, borderRadius: 45, background: "#4f7cff", color: "#fff", fontSize: 52, display: "flex", alignItems: "center", justifyContent: "center" }}>🚗</div>
            <div>
              <div style={{ fontSize: 50, fontWeight: 700, color: "#1f1a2e" }}>Araba Çocuk 🚗</div>
              <div style={{ fontSize: 28, color: "#3aa76d", fontWeight: 600 }}>↗ Giden arama · Cumartesi 23:41</div>
            </div>
          </div>
        </div>
      )),
    );
  }
  const sketch = fxProgress(tl, "sketchbook", frame);
  if (sketch.started && sketch.p < 1) {
    const len = tl.fx.find((f) => f.id === "sketchbook")!.end - sketch.start;
    out.push(
      card("sketch", sketch.local, len, (
        <div style={{ width: 980, height: 560, background: "#fbf6ea", borderRadius: 24, border: "8px solid #4a2f45", boxShadow: "0 14px 0 #4a2f45", position: "relative", overflow: "hidden" }}>
          <svg width={964} height={544} style={{ position: "absolute", inset: 0 }}>
            <line x1={482} y1={0} x2={482} y2={544} stroke="#d8ccb4" strokeWidth={4} />
            {Array.from({ length: 12 }).map((_, i) => (
              <line key={i} x1={0} y1={40 + i * 44} x2={964} y2={40 + i * 44} stroke="#e8dfcc" strokeWidth={2} />
            ))}
            <g stroke="#3b3550" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round">
              {/* eski saat kulesi */}
              <path d="M 120 470 L 120 200 L 170 150 L 220 200 L 220 470" />
              <circle cx={170} cy={250} r={30} />
              <path d="M 170 250 L 170 230 M 170 250 L 186 258" />
              <path d="M 140 330 L 200 330 M 140 400 L 200 400" />
              {/* kemerli köprü */}
              <path d="M 260 470 Q 330 360 400 470 M 240 380 L 430 380" />
              {/* tramvay deposu */}
              <path d="M 540 470 L 540 270 Q 680 170 820 270 L 820 470 Z" />
              <path d="M 600 470 L 600 360 Q 680 300 760 360 L 760 470" />
              {Array.from({ length: 5 }).map((_, i) => (
                <path key={i} d={`M ${580 + i * 50} 300 l 0 40`} />
              ))}
            </g>
            <text x={540} y={520} fontFamily="Caveat, cursive" fontWeight={700} fontSize={34} fill="#3b3550">eski tramvay deposu — H.B.</text>
          </svg>
        </div>
      )),
    );
  }
  const photo = fxProgress(tl, "photo", frame);
  if (photo.started) {
    const a = interpolate(photo.local, [0, 14], [0, 1], clamp);
    out.push(
      <div key="photo" style={{ position: "absolute", left: 330, top: 210, opacity: a, transform: `rotate(-5deg) scale(${0.8 + 0.2 * a})` }}>
        <div style={{ width: 560, background: "#fff", padding: "22px 22px 70px", borderRadius: 10, boxShadow: "0 20px 40px rgba(0,0,0,0.45)" }}>
          <svg width={516} height={360}>
            <rect width={516} height={360} fill="#2c2d52" />
            {Array.from({ length: 40 }).map((_, i) => (
              <line key={i} x1={(i * 53) % 540} y1={(i * 37) % 360} x2={((i * 53) % 540) - 6} y2={((i * 37) % 360) + 26} stroke="#cfe0ff" strokeWidth={2} opacity={0.5} />
            ))}
            <rect y={270} width={516} height={90} fill="#3b3d5e" />
            <path d="M 150 270 L 150 205 Q 152 186 172 182 L 270 176 Q 300 168 320 150 L 360 130 L 470 132 Q 500 140 506 170 L 506 270 Z" fill="#1c1c27" />
            <circle cx={210} cy={272} r={28} fill="#0f0f16" />
            <circle cx={440} cy={272} r={28} fill="#0f0f16" />
            <g transform="translate(330,270)">
              <rect x={-14} y={-90} width={28} height={60} rx={12} fill="#2f2b3d" />
              <circle cx={0} cy={-104} r={16} fill="#f6d2b8" />
              <path d="M -18 -104 Q 0 -130 18 -104 L 20 -70 L -20 -70 Z" fill="#7b4a2d" />
              <rect x={-12} y={-32} width={10} height={32} fill="#86acd6" />
              <rect x={2} y={-32} width={10} height={32} fill="#86acd6" />
            </g>
            <text x={20} y={340} fontFamily="monospace" fontSize={18} fill="#ffd98a" opacity={0.8}>21:47</text>
          </svg>
          <div style={{ fontFamily: "Caveat, cursive", fontWeight: 700, fontSize: 40, color: "#c0303f", textAlign: "center", marginTop: 8 }}>Seni gördüm.</div>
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
