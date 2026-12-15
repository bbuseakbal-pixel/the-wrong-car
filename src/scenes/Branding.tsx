/** YouTube kanal görselleri: profil logosu (800x800) ve kanal banner'ı (2560x1440). */
import React from "react";
import { AbsoluteFill } from "remotion";
import { Character } from "../components/Character";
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
