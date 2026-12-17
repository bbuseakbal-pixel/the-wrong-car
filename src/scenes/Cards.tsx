import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame } from "remotion";
import { Car } from "../components/Car";
import { CoffeeCup } from "../components/Props";
import { Character } from "../components/Character";
import { body, display, FPS, hand } from "../lib/theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const TITLE_FRAMES = 7 * FPS;
export const END_FRAMES = 9 * FPS;

const Bg: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #ffb38a 0%, #f06a7c 45%, #4b2e6e 100%)" }}>
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 24 }).map((_, i) => {
        const x = (i * 97 + frame * (0.4 + (i % 5) * 0.15)) % 2000 - 40;
        const y = (i * 151) % 1080;
        return <circle key={i} cx={x} cy={y} r={2 + (i % 4)} fill="#fff" opacity={0.25 + (i % 3) * 0.15} />;
      })}
    </svg>
  </AbsoluteFill>
);

export const TitleCard: React.FC<{ subtitle?: string }> = ({ subtitle = "Bölüm 1 · İlk Hata" }) => {
  const f = useCurrentFrame();
  const carX = interpolate(f, [0, 90], [-700, 960], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 3) });
  const t1 = spring({ frame: f - 70, fps: FPS, config: { damping: 12 } });
  const t2 = spring({ frame: f - 110, fps: FPS, config: { damping: 14 } });
  const cupTilt = interpolate(f, [150, 185], [0, -95], clamp);
  const out = interpolate(f, [TITLE_FRAMES - 20, TITLE_FRAMES], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Bg frame={f} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <rect y={900} width={1920} height={180} fill="#2b1d40" opacity={0.6} />
        <g transform={`translate(${carX},905) scale(0.9)`}>
          <Car wheelRot={carX * 0.8} lights={1} />
          <g transform="translate(-250,-236)">
            <CoffeeCup scale={1.3} tilt={cupTilt} />
          </g>
          {f > 170 && <ellipse cx={-300} cy={-233} rx={Math.min(110, (f - 170) * 3)} ry={8} fill="#6f4e37" />}
        </g>
      </svg>
      <div style={{ position: "absolute", top: 170, width: "100%", textAlign: "center", transform: `scale(${t1})` }}>
        <div style={{ fontFamily: display, fontWeight: 700, fontSize: 190, color: "#fff8ee", letterSpacing: 6, textShadow: "0 10px 0 #2b1d40, 0 20px 40px rgba(0,0,0,0.35)" }}>
          THE WRONG CAR
        </div>
      </div>
      <div style={{ position: "absolute", top: 410, width: "100%", textAlign: "center", opacity: t2, transform: `translateY(${(1 - t2) * 30}px)` }}>
        <span style={{ fontFamily: body, fontWeight: 800, fontSize: 52, color: "#2b1d40", background: "#ffc857", padding: "10px 40px", borderRadius: 999 }}>
          {subtitle}
        </span>
      </div>
      <AbsoluteFill style={{ background: "#000", opacity: out }} />
    </AbsoluteFill>
  );
};

export const EndCard: React.FC<{ next?: string }> = ({ next = "Kahve Randevusu?" }) => {
  const f = useCurrentFrame();
  const a = spring({ frame: f - 10, fps: FPS, config: { damping: 14 } });
  const b = spring({ frame: f - 100, fps: FPS, config: { damping: 12 } });
  const c = spring({ frame: f - 190, fps: FPS, config: { damping: 10 } });
  const out = interpolate(f, [END_FRAMES - 25, END_FRAMES], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Bg frame={f} />
      <div style={{ position: "absolute", top: 160, width: "100%", textAlign: "center", opacity: a, transform: `scale(${0.8 + 0.2 * a})` }}>
        <div style={{ fontFamily: hand, fontWeight: 700, fontSize: 150, color: "#fff8ee", textShadow: "0 8px 0 #2b1d40" }}>Devam edecek...</div>
      </div>
      <div style={{ position: "absolute", top: 420, width: "100%", textAlign: "center", opacity: b, transform: `translateY(${(1 - b) * 40}px)` }}>
        <div style={{ fontFamily: body, fontWeight: 800, fontSize: 40, color: "#2b1d40", opacity: 0.85 }}>SONRAKİ BÖLÜM</div>
        <div style={{ fontFamily: display, fontWeight: 700, fontSize: 96, color: "#fff8ee", textShadow: "0 6px 0 #2b1d40" }}>{next}</div>
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <g transform="translate(330,1080) scale(0.85)">
          <Character id="nina" frame={f} mood="smug" moodSince={-999} outfit="day" hold="coffee" facing="right" walking={false} seated={false} talking={0} gesture={false} />
        </g>
        <g transform="translate(1600,1080) scale(0.85)">
          <Character id="harry" frame={f} mood="smug" moodSince={-999} outfit="day" hold="none" facing="left" walking={false} seated={false} talking={0} gesture={false} />
        </g>
      </svg>
      <div style={{ position: "absolute", top: 720, width: "100%", display: "flex", justifyContent: "center", transform: `scale(${c})` }}>
        <div style={{ fontFamily: display, fontWeight: 700, fontSize: 54, color: "#fff", background: "#ff0033", padding: "18px 56px", borderRadius: 20, boxShadow: "0 10px 0 #a10020" }}>
          ABONE OL  🔔
        </div>
      </div>
      <AbsoluteFill style={{ background: "#000", opacity: out }} />
    </AbsoluteFill>
  );
};

export const Thumbnail: React.FC = () => (
  <AbsoluteFill>
    <Bg frame={0} />
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(1250,1000) scale(1.25)">
        <Car lights={1} />
        <ellipse cx={-260} cy={-233} rx={110} ry={9} fill="#6f4e37" />
        <g transform="translate(-230,-236)"><CoffeeCup scale={1.3} tilt={-95} /></g>
      </g>
      <g transform="translate(520,1250) scale(1.45)">
        <Character id="nina" frame={0} mood="shocked" moodSince={-999} outfit="day" hold="none" facing="right" walking={false} seated={false} talking={0} gesture={false} />
      </g>
      <g transform="translate(1680,1180) scale(1.2)">
        <Character id="harry" frame={0} mood="smug" moodSince={-999} outfit="day" hold="none" facing="left" walking={false} seated={false} talking={0} gesture={false} />
      </g>
    </svg>
    <div style={{ position: "absolute", top: 50, left: 70, fontFamily: display, fontWeight: 700, fontSize: 150, color: "#fff8ee", lineHeight: 0.95, textShadow: "0 10px 0 #2b1d40" }}>
      YANLIŞ<br />ARABA!
    </div>
    <div style={{ position: "absolute", top: 380, left: 80, fontFamily: body, fontWeight: 800, fontSize: 48, color: "#2b1d40", background: "#ffc857", padding: "8px 30px", borderRadius: 999 }}>
      Bölüm 1
    </div>
  </AbsoluteFill>
);
