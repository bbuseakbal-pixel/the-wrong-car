/** YouTube kanal görselleri: profil logosu (800x800) ve kanal banner'ı (2560x1440). */
import React from "react";
import { AbsoluteFill } from "remotion";
import { Character } from "../components/Character";
import { Car, HOOD } from "../components/Car";
import { Rain, RainyNight } from "../backgrounds/Episode2Backgrounds";
import { CoffeeCup } from "../components/Props";
import { body, display, hand } from "../lib/theme";

export const CHANNEL_NAME = "Kahve & Kaos";
const ink = "#2b1d40";
const cream = "#fff8ee";
const gold = "#ffc857";
const pink = "#ff5d73";

const Heart: React.FC<{ x: number; y: number; s: number; fill: string; rot?: number; op?: number }> = ({ x, y, s, fill, rot = 0, op = 1 }) => (
  <path
    transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}
    d="M 0 6 C -2 2 -10 -2 -10 -8 C -10 -13 -5 -15 0 -10 C 5 -15 10 -13 10 -8 C 10 -2 2 2 0 6 Z"
    fill={fill}
    opacity={op}
  />
);

const Sparkles: React.FC<{ w: number; h: number; n: number; seed?: number }> = ({ w, h, n, seed = 1 }) => (
  <>
    {Array.from({ length: n }).map((_, i) => {
      const x = ((i * 97 * seed + 31) % w);
      const y = ((i * 151 + seed * 17) % h);
      return <circle key={i} cx={x} cy={y} r={2 + (i % 4)} fill="#fff" opacity={0.2 + (i % 3) * 0.12} />;
    })}
  </>
);

/** Logo işareti: buharı kalp olan kahve bardağı. Merkez (0,0) bardağın ortası. */
const Mark: React.FC<{ s: number }> = ({ s }) => (
  <g transform={`scale(${s})`}>
    {/* buhar */}
    <path d="M -5 -44 C -14 -52 3 -58 -5 -66" stroke={cream} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.9} />
    <path d="M 9 -45 C 0 -53 17 -59 9 -67" stroke={cream} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.9} />
    <Heart x={3} y={-79} s={1.15} fill={pink} />
    {/* sıçrayan damlalar — "kaos" */}
    <circle cx={30} cy={-30} r={3.2} fill="#a47551" />
    <circle cx={36} cy={-20} r={2.2} fill="#a47551" />
    <circle cx={-31} cy={-24} r={2.4} fill="#a47551" />
    <g transform="translate(0,25)">
      <CoffeeCup scale={1} tilt={8} />
    </g>
  </g>
);

export const ChannelLogo: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 38%, #ffb38a 0%, #f06a7c 48%, #4b2e6e 100%)" }}>
    <svg width={800} height={800} style={{ position: "absolute", inset: 0 }}>
      <Sparkles w={800} h={800} n={22} seed={3} />
      <circle cx={400} cy={330} r={210} fill={cream} opacity={0.14} />
      <g transform="translate(400,365)">
        <Mark s={3.3} />
      </g>
    </svg>
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 520,
        textAlign: "center",
        fontFamily: display,
        fontWeight: 700,
        fontSize: 96,
        lineHeight: 1,
        color: cream,
        textShadow: `0 7px 0 ${ink}`,
        letterSpacing: 1,
      }}
    >
      Kahve<span style={{ color: gold }}> & </span>Kaos
    </div>
  </AbsoluteFill>
);

/** Banner: YouTube güvenli alanı (tüm cihazlar) ortadaki 1546x423 → x 507..2053, y 508..931. */
export const ChannelBanner: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #4b2e6e 0%, #8a4f86 30%, #f06a7c 55%, #ffb38a 75%, #ffd7a8 100%)" }}>
    <svg width={2560} height={1440} style={{ position: "absolute", inset: 0 }}>
      <Sparkles w={2560} h={700} n={60} seed={5} />
      {/* güneş */}
      <circle cx={1280} cy={1060} r={330} fill="#ffe2b0" opacity={0.55} />
      {/* kampüs silueti */}
      <g fill="#7b4a7e" opacity={0.75}>
        <rect x={0} y={900} width={2560} height={540} />
        <rect x={140} y={760} width={360} height={200} />
        <rect x={560} y={820} width={260} height={140} />
        <polygon points="1150,830 1280,720 1410,830" />
        <rect x={1150} y={830} width={260} height={130} />
        <rect x={1720} y={790} width={330} height={170} />
        <rect x={2120} y={740} width={300} height={220} />
      </g>
      <g fill="#5a3466">
        {Array.from({ length: 16 }).map((_, i) => (
          <circle key={i} cx={i * 170 + 40} cy={960} r={95 + (i % 3) * 18} />
        ))}
        <rect x={0} y={960} width={2560} height={480} />
      </g>
      {/* yüzen kalpler ve fincanlar */}
      <Heart x={640} y={600} s={2.2} fill={pink} rot={-14} op={0.85} />
      <Heart x={1930} y={570} s={1.8} fill={gold} rot={12} op={0.85} />
      <Heart x={2380} y={430} s={2.6} fill={pink} rot={8} op={0.6} />
      <Heart x={180} y={420} s={2.4} fill={gold} rot={-8} op={0.6} />
      {/* karakterler (masaüstünde görünür; mobilde kırpılır) */}
      <g transform="translate(330,1190) scale(0.95)">
        <Character id="nina" frame={0} mood="happy" moodSince={-999} outfit="day" hold="coffee" facing="right" walking={false} seated={false} talking={0} gesture={false} />
      </g>
      <g transform="translate(2240,1190) scale(0.92)">
        <Character id="harry" frame={0} mood="smug" moodSince={-999} outfit="day" hold="none" facing="left" walking={false} seated={false} talking={0} gesture={false} />
      </g>
    </svg>
    {/* güvenli alan içindeki yazılar */}
    <div style={{ position: "absolute", left: 507, width: 1546, top: 520, textAlign: "center" }}>
      <div style={{ fontFamily: display, fontWeight: 700, fontSize: 190, lineHeight: 1, color: cream, textShadow: `0 12px 0 ${ink}` }}>
        Kahve<span style={{ color: gold }}> & </span>Kaos
      </div>
      <div style={{ fontFamily: hand, fontWeight: 700, fontSize: 70, color: cream, marginTop: 14, textShadow: `0 4px 0 ${ink}` }}>
        Kampüs, aşk ve küçük felaketler
      </div>
      <div
        style={{
          display: "inline-block",
          marginTop: 18,
          fontFamily: body,
          fontWeight: 800,
          fontSize: 40,
          color: ink,
          background: gold,
          padding: "8px 34px",
          borderRadius: 999,
        }}
      >
        Yeni bölümler her hafta
      </div>
    </div>
  </AbsoluteFill>
);

/** Bölüm 1 YouTube kapağı (1920x1080). Sağ alt köşe (süre etiketi) boş bırakıldı. */
export const Episode1Cover: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #ffb38a 0%, #f06a7c 45%, #4b2e6e 100%)" }}>
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <Sparkles w={1920} h={1080} n={26} seed={2} />
      {/* ışık patlaması */}
      {Array.from({ length: 14 }).map((_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return (
          <path
            key={i}
            d={`M 980 640 L ${980 + Math.cos(a) * 1400} ${640 + Math.sin(a) * 1400} L ${980 + Math.cos(a + 0.12) * 1400} ${640 + Math.sin(a + 0.12) * 1400} Z`}
            fill="#fff"
            opacity={0.07}
          />
        );
      })}
      <g transform="translate(1060,1130) scale(1.25)">
        <Car lights={1} />
        <ellipse cx={-250} cy={-233} rx={120} ry={10} fill="#6f4e37" />
        <g transform="translate(-230,-236)"><CoffeeCup scale={1.4} tilt={-95} /></g>
        {/* sıçrayan kahve */}
        {[[-300, -270, 9], [-330, -300, 6], [-200, -285, 7], [-170, -310, 5], [-360, -260, 5]].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill="#8a5a3c" />
        ))}
      </g>
      <g transform="translate(430,1560) scale(2.05)">
        <Character id="nina" frame={0} mood="shocked" moodSince={-999} outfit="day" hold="none" facing="right" walking={false} seated={false} talking={0.9} gesture={false} />
      </g>
      <g transform="translate(1640,1520) scale(1.95)">
        <Character id="harry" frame={0} mood="smug" moodSince={-999} outfit="day" hold="none" facing="left" walking={false} seated={false} talking={0} gesture={false} />
      </g>
    </svg>
    {/* Başlık */}
    <div style={{ position: "absolute", top: 40, left: 0, right: 0, textAlign: "center", fontFamily: display, fontWeight: 700, fontSize: 190, lineHeight: 0.9, color: cream, textShadow: `0 14px 0 ${ink}`, transform: "rotate(-3deg)" }}>
      YANLIŞ<br /><span style={{ color: gold }}>ARABA!</span>
    </div>
    {/* Harry'nin konuşma balonu */}
    <div style={{ position: "absolute", top: 560, left: 1270, fontFamily: display, fontWeight: 700, fontSize: 64, color: ink, background: cream, padding: "14px 34px", borderRadius: 40, boxShadow: `0 8px 0 ${ink}`, transform: "rotate(4deg)" }}>
      Kahve Kız?! ☕
    </div>
    {/* Bölüm etiketi */}
    <div style={{ position: "absolute", top: 40, left: 40, fontFamily: body, fontWeight: 800, fontSize: 46, color: ink, background: gold, padding: "8px 30px", borderRadius: 999, boxShadow: `0 6px 0 ${ink}` }}>
      Bölüm 1
    </div>
  </AbsoluteFill>
);

/** Bölüm 2 kapağı: yağmurlu gece, kahve lekeli araba, gizli fotoğrafçı ve polaroid. */
export const Episode2Cover: React.FC = () => (
  <AbsoluteFill>
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <RainyNight frame={0} />
      <rect width={1920} height={1080} fill="#1b1838" opacity={0.25} />
      <g transform="translate(1300,1090) scale(1.0)">
        <Car lights={1} shine={0.5} />
        <ellipse cx={HOOD.x1 + 40} cy={HOOD.y + 3} rx={70} ry={7} fill="#8a5a3c" opacity={0.8} />
        <path d={`M ${HOOD.x1 - 10} ${HOOD.y + 12} q 4 24 -2 40`} stroke="#8a5a3c" strokeWidth={7} strokeLinecap="round" opacity={0.8} fill="none" />
      </g>
      <g transform="translate(300,1640) scale(1.72)">
        <Character id="nina" frame={0} mood="embarrassed" moodSince={-999} outfit="day" hold="none" facing="right" walking={false} seated={false} talking={0} gesture={false} />
      </g>
      <g transform="translate(740,1620) scale(1.62)">
        <Character id="harry" frame={0} mood="smug" moodSince={-999} outfit="day" hold="none" facing="left" walking={false} seated={false} talking={0} gesture={false} />
      </g>
      {/* şemsiyeli gizli fotoğrafçı */}
      <g transform="translate(1835,1000) scale(1.05)" fill="#120f24">
        <path d="M -150 -420 Q 0 -560 150 -420 Z" />
        <rect x={-4} y={-440} width={8} height={160} />
        <path d="M -55 -300 Q -70 -150 -60 0 L 60 0 Q 70 -150 55 -300 Q 0 -330 -55 -300 Z" />
        <circle cx={0} cy={-330} r={40} />
        <rect x={-75} y={-325} width={42} height={30} rx={6} />
      </g>
      <circle cx={1758} cy={664} r={70} fill="#fff" opacity={0.35} />
      <circle cx={1758} cy={664} r={26} fill="#fff" opacity={0.9} />
      <Rain frame={40} />
    </svg>
    {/* Başlık */}
    <div style={{ position: "absolute", top: 34, left: 40, right: 0, textAlign: "left", fontFamily: display, fontWeight: 700, fontSize: 170, lineHeight: 0.9, color: cream, textShadow: `0 12px 0 ${ink}`, transform: "rotate(-3deg)" }}>
      KAHVE<br /><span style={{ color: gold }}>BORCU</span>
    </div>
    {/* Polaroid */}
    <div style={{ position: "absolute", top: 60, right: 90, width: 400, padding: "22px 22px 18px", background: cream, borderRadius: 8, boxShadow: `0 14px 0 ${ink}`, transform: "rotate(7deg)" }}>
      <div style={{ height: 250, borderRadius: 4, background: "linear-gradient(180deg,#2b2a52,#4b4f7d)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 60, bottom: 40, width: 220, height: 60, borderRadius: "40px 60px 12px 12px", background: "#1c1c27" }} />
        <div style={{ position: "absolute", left: 300, bottom: 40, width: 34, height: 110, borderRadius: 18, background: "#d98fb0" }} />
        <div style={{ position: "absolute", right: 10, top: 8, fontFamily: body, fontWeight: 800, fontSize: 28, color: "#ffcf7a" }}>21:47</div>
      </div>
      <div style={{ fontFamily: hand, fontSize: 62, color: pink, textAlign: "center", marginTop: 8 }}>Seni gördüm.</div>
    </div>
    {/* Bölüm etiketi */}
    <div style={{ position: "absolute", bottom: 40, left: 40, fontFamily: body, fontWeight: 800, fontSize: 46, color: ink, background: gold, padding: "8px 30px", borderRadius: 999, boxShadow: `0 6px 0 ${ink}` }}>
      Bölüm 2
    </div>
  </AbsoluteFill>
);

/** Shorts (1080x1920) için şeffaf çerçeve: üstte kanca başlığı, ortada video penceresi, altta çağrı. */
export const SHORT_VIDEO = { x: 0, y: 560, w: 1080, h: 810 };
export type ShortOverlayProps = { hook: string; accent: string; ep: string; cta: string };
export const ShortOverlay: React.FC<ShortOverlayProps> = ({ hook, accent, ep, cta }) => {
  const v = SHORT_VIDEO;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: v.y, background: "linear-gradient(180deg, rgba(43,29,64,0.92) 0%, rgba(43,29,64,0.75) 70%, rgba(43,29,64,0) 100%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: v.y + v.h, bottom: 0, background: "linear-gradient(0deg, rgba(43,29,64,0.95) 0%, rgba(43,29,64,0.75) 70%, rgba(43,29,64,0) 100%)" }} />
      {/* kanal rozeti */}
      <div style={{ position: "absolute", top: 70, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, background: cream, borderRadius: 999, padding: "8px 30px 8px 12px", boxShadow: `0 6px 0 ${ink}` }}>
          <svg width={64} height={64} viewBox="-32 -32 64 64"><circle r={32} fill={pink} /><g transform="translate(0,4)"><Mark s={0.48} /></g></svg>
          <span style={{ fontFamily: display, fontWeight: 700, fontSize: 42, color: ink }}>The Wrong Car · {ep}</span>
        </div>
      </div>
      {/* kanca */}
      <div style={{ position: "absolute", top: 200, left: 50, right: 50, textAlign: "center", fontFamily: display, fontWeight: 700, fontSize: 84, lineHeight: 1.05, color: cream, textShadow: `0 7px 0 ${ink}` }}>
        {hook}<br /><span style={{ color: gold }}>{accent}</span>
      </div>
      {/* video çerçevesi */}
      <div style={{ position: "absolute", left: v.x - 2, top: v.y - 6, width: v.w + 4, height: v.h + 12, boxSizing: "border-box", borderTop: `6px solid ${gold}`, borderBottom: `6px solid ${gold}` }} />
      {/* çağrı */}
      <div style={{ position: "absolute", top: v.y + v.h + 120, left: 60, right: 60, textAlign: "center", fontFamily: display, fontWeight: 700, fontSize: 58, lineHeight: 1.15, color: cream, textShadow: `0 5px 0 ${ink}` }}>
        {cta}
      </div>
      <div style={{ position: "absolute", top: v.y + v.h + 300, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ fontFamily: body, fontWeight: 800, fontSize: 44, color: ink, background: gold, padding: "14px 44px", borderRadius: 999, boxShadow: `0 6px 0 ${ink}` }}>
          ▶ Tam bölüm kanalda
        </div>
      </div>
    </AbsoluteFill>
  );
};
