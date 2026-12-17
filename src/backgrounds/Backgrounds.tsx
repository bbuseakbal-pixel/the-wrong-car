import React from "react";
import { BgId } from "../data/types";
import { Library, LibraryFront, Lecture, LectureFront, Rain, RainyNight } from "./Episode2Backgrounds";
import { rand } from "../lib/rand";
import { Cloud, LampPost, Stars, Tree, Walkers, WindowGrid } from "./common";

type P = { frame: number };

/* ─────────────────────────── KAMPÜS (sabah) */
const Campus: React.FC<P> = ({ frame }) => (
  <g>
    <defs>
      <linearGradient id="skyM" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7cc6f2" />
        <stop offset="0.7" stopColor="#cfeaf7" />
        <stop offset="1" stopColor="#fff1d6" />
      </linearGradient>
      <linearGradient id="lawn" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8cc56b" />
        <stop offset="1" stopColor="#5e9e4a" />
      </linearGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#skyM)" />
    <circle cx={1620} cy={170} r={70} fill="#fff6c9" opacity={0.9} />
    <circle cx={1620} cy={170} r={110} fill="#fff6c9" opacity={0.25} />
    <Cloud x={((200 + frame * 0.25) % 2300) - 200} y={150} s={1.1} />
    <Cloud x={((900 + frame * 0.18) % 2300) - 200} y={240} s={0.8} o={0.8} />
    <Cloud x={((1500 + frame * 0.3) % 2300) - 200} y={110} s={0.9} />
    {/* uzak ağaçlar */}
    {Array.from({ length: 16 }).map((_, i) => (
      <circle key={i} cx={i * 130 + 20} cy={640 + (i % 3) * 8} r={70 + (i % 4) * 12} fill="#6fa86a" opacity={0.6} />
    ))}
    {/* yan binalar */}
    <rect x={60} y={380} width={420} height={330} fill="#b0583f" />
    <path d="M 40 390 L 270 300 L 500 390 Z" fill="#7b3a2c" />
    <WindowGrid x={100} y={430} cols={5} rows={3} w={44} h={70} gap={34} c="#bfe3f5" />
    <rect x={1440} y={400} width={420} height={310} fill="#b0583f" />
    <path d="M 1420 410 L 1650 320 L 1880 410 Z" fill="#7b3a2c" />
    <WindowGrid x={1480} y={450} cols={5} rows={3} w={44} h={66} gap={34} c="#bfe3f5" />
    {/* ana bina + saat kulesi */}
    <rect x={560} y={330} width={800} height={390} fill="#bd6248" />
    <rect x={560} y={330} width={800} height={24} fill="#f4ead8" />
    <rect x={860} y={120} width={200} height={240} fill="#bd6248" />
    <path d="M 840 130 L 960 20 L 1080 130 Z" fill="#6f3528" />
    <circle cx={960} cy={210} r={58} fill="#f8f1e3" stroke="#6f3528" strokeWidth={8} />
    <line x1={960} y1={210} x2={960} y2={172} stroke="#2b2b2b" strokeWidth={6} strokeLinecap="round" />
    <line x1={960} y1={210} x2={990} y2={218} stroke="#2b2b2b" strokeWidth={5} strokeLinecap="round" />
    <WindowGrid x={600} y={390} cols={9} rows={3} w={46} h={78} gap={40} c="#bfe3f5" />
    <rect x={880} y={560} width={160} height={160} rx={80} fill="#5b2e22" />
    <rect x={892} y={572} width={136} height={148} rx={68} fill="#3b2019" />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={840 - i * 20} y={700 + i * 8} width={240 + i * 40} height={10} fill="#e9dcc6" />
    ))}
    <text x={960} y={315} textAnchor="middle" fontSize={26} fontFamily="Georgia, serif" fill="#f4ead8" letterSpacing={6}>
      WESTBRIDGE UNIVERSITY
    </text>
    {/* çim + yol */}
    <rect x={0} y={720} width={1920} height={360} fill="url(#lawn)" />
    <path d="M 760 720 L 1160 720 L 1560 1080 L 360 1080 Z" fill="#e9d8b8" />
    <path d="M 0 900 L 1920 880 L 1920 1080 L 0 1080 Z" fill="#e9d8b8" />
    <path d="M 0 900 L 1920 880" stroke="#d6c29f" strokeWidth={4} />
    <Walkers frame={frame} y={800} n={7} s={0.34} seed={3} />
    <Tree x={140} y={860} s={1.1} />
    <Tree x={1780} y={860} s={1.2} />
    <LampPost x={420} y={890} s={0.8} />
    <LampPost x={1500} y={885} s={0.8} />
    {/* bisikletler */}
    {[1580, 1650].map((bx) => (
      <g key={bx} transform={`translate(${bx},860)`} stroke="#2b2d42" strokeWidth={5} fill="none">
        <circle cx={0} cy={0} r={22} />
        <circle cx={66} cy={0} r={22} />
        <path d="M 0 0 L 24 -34 L 54 -34 L 66 0 M 24 -34 L 34 0 L 0 0 M 54 -34 L 50 -48" />
      </g>
    ))}
  </g>
);

/* ─────────────────────────── KAFETERYA */
const Cafeteria: React.FC<P> = ({ frame }) => (
  <g>
    <rect width={1920} height={1080} fill="#f6e7cf" />
    <rect y={0} width={1920} height={60} fill="#e7d3b3" />
    {/* büyük pencereler */}
    {[80, 560, 1040, 1520].map((x, i) => (
      <g key={x}>
        <rect x={x} y={120} width={340} height={440} rx={10} fill="#ffffff" />
        <rect x={x + 14} y={134} width={312} height={412} rx={6} fill="#a8dcf5" />
        <circle cx={x + 90 + i * 20} cy={480} r={90} fill="#7fb77e" />
        <circle cx={x + 240} cy={500} r={70} fill="#6aa56a" />
        <Cloud x={x + 120 + ((frame * 0.2 + i * 60) % 200)} y={220} s={0.5} />
        <rect x={x + 166} y={134} width={8} height={412} fill="#ffffff" />
        <rect x={x + 14} y={330} width={312} height={8} fill="#ffffff" />
      </g>
    ))}
    {/* sarkan lambalar */}
    {[320, 800, 1280, 1760].map((x) => (
      <g key={x}>
        <line x1={x} y1={0} x2={x} y2={90} stroke="#3d3d3d" strokeWidth={3} />
        <path d={`M ${x - 40} 120 L ${x - 22} 88 L ${x + 22} 88 L ${x + 40} 120 Z`} fill="#2f4858" />
        <ellipse cx={x} cy={122} rx={30} ry={8} fill="#ffe8a3" />
      </g>
    ))}
    {/* lambri + zemin */}
    <rect y={600} width={1920} height={140} fill="#c98f5a" />
    <rect y={600} width={1920} height={12} fill="#a87443" />
    <rect y={740} width={1920} height={340} fill="#e2cfae" />
    {Array.from({ length: 12 }).map((_, i) => (
      <line key={i} x1={i * 180} y1={740} x2={i * 180 - 120} y2={1080} stroke="#d4bf9b" strokeWidth={3} />
    ))}
    <line x1={0} y1={860} x2={1920} y2={860} stroke="#d4bf9b" strokeWidth={3} />
    {/* arka masalar */}
    {[150, 680, 1450].map((x) => (
      <g key={x}>
        <rect x={x} y={690} width={160} height={14} rx={5} fill="#8a5a3b" />
        <rect x={x + 74} y={704} width={12} height={60} fill="#5c3b26" />
      </g>
    ))}
    {/* menü panosu */}
    <rect x={1640} y={40} width={220} height={60} rx={8} fill="#2f4858" />
    <text x={1750} y={80} textAnchor="middle" fontSize={26} fontFamily="sans-serif" fontWeight={800} fill="#ffe8a3">KAFETERYA</text>
  </g>
);

/* ─────────────────────────── OTOPARK (gün batımı) */
const Parking: React.FC<P> = ({ frame }) => (
  <g>
    <defs>
      <linearGradient id="skyS" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5b4b8a" />
        <stop offset="0.45" stopColor="#f08a6c" />
        <stop offset="0.75" stopColor="#ffc98b" />
        <stop offset="1" stopColor="#ffe2b0" />
      </linearGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#skyS)" />
    <circle cx={1460} cy={560} r={120} fill="#ffe7a8" />
    <circle cx={1460} cy={560} r={180} fill="#ffe7a8" opacity={0.25} />
    <Cloud x={300 + frame * 0.1} y={200} s={1.2} o={0.35} />
    <Cloud x={1200 - frame * 0.08} y={140} s={0.9} o={0.3} />
    {/* kampüs silueti */}
    <path d="M 0 620 L 0 520 L 180 520 L 180 470 L 420 470 L 420 540 L 640 540 L 640 420 L 700 360 L 760 420 L 760 540 L 1000 540 L 1000 500 L 1300 500 L 1300 560 L 1920 560 L 1920 620 Z" fill="#6b4a6e" opacity={0.85} />
    {Array.from({ length: 14 }).map((_, i) => (
      <circle key={i} cx={i * 150} cy={640} r={70 + (i % 3) * 15} fill="#4f3a5c" />
    ))}
    {/* asfalt */}
    <rect y={660} width={1920} height={420} fill="#4a4e5a" />
    <rect y={660} width={1920} height={10} fill="#6b6f7c" />
    {Array.from({ length: 9 }).map((_, i) => (
      <path key={i} d={`M ${i * 260 - 40} 700 L ${i * 260 - 80} 760`} stroke="#f2f2f2" strokeWidth={6} opacity={0.7} />
    ))}
    {[200, 760, 1500].map((x) => (
      <rect key={x} x={x} y={1040} width={160} height={10} fill="#f2f2f2" opacity={0.5} />
    ))}
    {/* uzaktaki park etmiş arabalar */}
    {[
      [120, "#d94f4f"],
      [420, "#f2c14e"],
      [1560, "#4f8fd9"],
      [1820, "#ffffff"],
    ].map(([x, c]) => (
      <g key={x as number} transform={`translate(${x},730) scale(0.55)`}>
        <path d="M -150 0 L -140 -60 L -80 -110 L 80 -110 L 130 -60 L 150 -55 L 150 0 Z" fill={c as string} />
        <path d="M -70 -100 L 60 -100 L 100 -62 L -120 -62 Z" fill="#2b3245" opacity={0.8} />
        <circle cx={-90} cy={0} r={30} fill="#1d1d1d" />
        <circle cx={90} cy={0} r={30} fill="#1d1d1d" />
      </g>
    ))}
    <LampPost x={80} y={900} s={1.1} on glow="#ffcf8a" />
    <LampPost x={1820} y={900} s={1.1} on glow="#ffcf8a" />
    <Walkers frame={frame} y={720} n={4} s={0.28} seed={11} />
  </g>
);

/* ─────────────────────────── KAMPÜS KAFESİ (dış mekân, sabah) */
const CoffeeShop: React.FC<P> = ({ frame }) => (
  <g>
    <rect width={1920} height={1080} fill="#bde3f2" />
    <Cloud x={((frame * 0.2) % 2300) - 100} y={90} s={0.8} />
    {/* tuğla cephe */}
    <rect x={0} y={160} width={1920} height={620} fill="#c46a4a" />
    {Array.from({ length: 22 }).map((_, r) =>
      Array.from({ length: 30 }).map((_, c) => (
        <rect key={`${r}-${c}`} x={c * 66 + (r % 2) * 33} y={160 + r * 28} width={62} height={24} fill="#b85f41" opacity={0.6} />
      )),
    )}
    {/* tabela */}
    <rect x={620} y={190} width={680} height={110} rx={16} fill="#2e2a3b" />
    <text x={960} y={265} textAnchor="middle" fontSize={64} fontWeight={800} fontFamily="Georgia, serif" fill="#ffe1a8" letterSpacing={4}>
      BEAN THERE
    </text>
    {/* tente */}
    {Array.from({ length: 16 }).map((_, i) => (
      <path key={i} d={`M ${i * 120} 320 L ${i * 120 + 120} 320 L ${i * 120 + 120} 400 Q ${i * 120 + 60} 430 ${i * 120} 400 Z`} fill={i % 2 ? "#ffffff" : "#2a9d8f"} />
    ))}
    {/* vitrin */}
    {[120, 760, 1400].map((x) => (
      <g key={x}>
        <rect x={x} y={440} width={420} height={300} rx={8} fill="#3b2f2a" />
        <rect x={x + 12} y={452} width={396} height={276} rx={4} fill="#ffd99a" />
        <rect x={x + 12} y={640} width={396} height={88} fill="#e8b26a" />
        {[0, 1, 2].map((k) => (
          <g key={k}>
            <ellipse cx={x + 80 + k * 130} cy={500} rx={28} ry={10} fill="#fff4dc" opacity={0.9} />
            <line x1={x + 80 + k * 130} y1={452} x2={x + 80 + k * 130} y2={490} stroke="#3b2f2a" strokeWidth={2} />
          </g>
        ))}
        <rect x={x + 205} y={452} width={10} height={276} fill="#3b2f2a" />
      </g>
    ))}
    {/* kaldırım */}
    <rect y={780} width={1920} height={300} fill="#d9d2c5" />
    {Array.from({ length: 13 }).map((_, i) => (
      <line key={i} x1={i * 160} y1={780} x2={i * 160 - 60} y2={1080} stroke="#c7bfae" strokeWidth={3} />
    ))}
    {/* saksılar */}
    {[60, 1860].map((x) => (
      <g key={x}>
        <rect x={x - 40} y={700} width={80} height={90} rx={8} fill="#7a4f3a" />
        <circle cx={x} cy={680} r={56} fill="#5aa469" />
        <circle cx={x - 26} cy={660} r={30} fill="#6fbf7d" />
      </g>
    ))}
    <Walkers frame={frame} y={790} n={3} s={0.3} seed={21} />
  </g>
);

/* ─────────────────────────── KORİDOR */
const Hallway: React.FC<P> = () => (
  <g>
    <rect width={1920} height={1080} fill="#e8eef5" />
    <rect y={0} width={1920} height={90} fill="#d5dde8" />
    {[200, 700, 1200, 1700].map((x) => (
      <g key={x}>
        <rect x={x - 120} y={20} width={240} height={30} rx={6} fill="#ffffff" />
        <rect x={x - 110} y={46} width={220} height={8} fill="#fff6d6" opacity={0.9} />
      </g>
    ))}
    {/* dolaplar */}
    {Array.from({ length: 26 }).map((_, i) => {
      const x = i * 74;
      if (x > 560 && x < 820) return null; // kapı boşluğu
      if (x > 1340 && x < 1560) return null; // pano boşluğu
      return (
        <g key={i}>
          <rect x={x} y={360} width={70} height={420} fill={i % 5 === 2 ? "#3f7cc4" : "#4f8fd9"} />
          {[0, 1, 2, 3].map((k) => (
            <rect key={k} x={x + 18} y={390 + k * 10} width={34} height={4} rx={2} fill="#2f5f99" />
          ))}
          <rect x={x + 52} y={560} width={8} height={30} rx={3} fill="#cfd8e3" />
        </g>
      );
    })}
    {/* kapı */}
    <rect x={590} y={300} width={210} height={480} fill="#a8774f" />
    <rect x={620} y={330} width={150} height={150} fill="#cfe8f7" />
    <circle cx={770} cy={560} r={10} fill="#e3c26b" />
    <rect x={590} y={260} width={210} height={36} rx={6} fill="#2f4858" />
    <text x={695} y={286} textAnchor="middle" fontSize={22} fontFamily="sans-serif" fontWeight={800} fill="#ffffff">B-204</text>
    {/* duyuru panosu */}
    <rect x={1350} y={330} width={200} height={260} rx={6} fill="#c99a6b" />
    {[["#ff9ec4", 1370, 350], ["#ffe066", 1460, 360], ["#90e0ef", 1380, 460], ["#b8f2b0", 1460, 470]].map(([c, x, y]) => (
      <rect key={`${x}${y}`} x={x as number} y={y as number} width={70} height={90} fill={c as string} transform={`rotate(${((x as number) % 7) - 3},${x},${y})`} />
    ))}
    <text x={1450} y={630} textAnchor="middle" fontSize={20} fontFamily="sans-serif" fontWeight={800} fill="#2f4858">BASKETBOL — CUMA!</text>
    {/* zemin */}
    <rect y={780} width={1920} height={300} fill="#c9d3df" />
    <rect y={780} width={1920} height={14} fill="#9fb0c4" />
    {Array.from({ length: 12 }).map((_, i) => (
      <rect key={i} x={i * 170 + 40} y={830} width={90} height={250} fill="#ffffff" opacity={0.12} />
    ))}
  </g>
);

/* ─────────────────────────── YURT ODASI (akşam) */
const Dorm: React.FC<P> = ({ frame }) => (
  <g>
    <rect width={1920} height={1080} fill="#d9c8ec" />
    {/* pencere */}
    <rect x={1180} y={150} width={460} height={380} rx={12} fill="#f7f1ff" />
    <defs>
      <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3d3b7a" />
        <stop offset="1" stopColor="#f2a07b" />
      </linearGradient>
    </defs>
    <rect x={1196} y={166} width={428} height={348} rx={6} fill="url(#dusk)" />
    <path d="M 1196 514 L 1196 420 L 1260 420 L 1260 380 L 1330 380 L 1330 440 L 1400 440 L 1400 360 L 1470 360 L 1470 430 L 1560 430 L 1560 400 L 1624 400 L 1624 514 Z" fill="#2b2650" />
    {Array.from({ length: 18 }).map((_, i) => (
      <rect key={i} x={1210 + rand(i) * 400} y={400 + rand(i + 9) * 100} width={8} height={10} fill="#ffd27a" opacity={0.5 + 0.5 * Math.abs(Math.sin(frame / 50 + i))} />
    ))}
    <rect x={1404} y={166} width={12} height={348} fill="#f7f1ff" />
    <path d="M 1160 140 Q 1240 330 1190 540 L 1150 540 L 1150 140 Z" fill="#ff9ec4" />
    <path d="M 1660 140 Q 1580 330 1630 540 L 1670 540 L 1670 140 Z" fill="#ff9ec4" />
    {/* peri ışıkları */}
    <path d="M 0 120 Q 480 220 960 120 Q 1440 220 1920 120" stroke="#5a4a6b" strokeWidth={3} fill="none" />
    {Array.from({ length: 26 }).map((_, i) => {
      const t = i / 25;
      const x = t * 1920;
      const y = 120 + Math.sin(t * Math.PI * 2 - Math.PI / 2) * -50 + 50;
      const on = 0.5 + 0.5 * Math.sin(frame / 20 + i * 1.7);
      return <circle key={i} cx={x} cy={y} r={9} fill={["#ffd166", "#ff9ec4", "#90e0ef"][i % 3]} opacity={0.5 + on * 0.5} />;
    })}
    {/* gardırop */}
    <rect x={90} y={260} width={330} height={560} rx={10} fill="#f3e9dc" />
    <rect x={110} y={280} width={140} height={520} rx={6} fill="#efe1cf" />
    <rect x={260} y={280} width={140} height={520} rx={6} fill="#efe1cf" />
    <circle cx={238} cy={540} r={7} fill="#c9a66b" />
    <circle cx={272} cy={540} r={7} fill="#c9a66b" />
    {/* posterler */}
    <rect x={560} y={230} width={150} height={200} fill="#ffe066" transform="rotate(-4 635 330)" />
    <text x={635} y={340} textAnchor="middle" fontSize={34} fontFamily="sans-serif" fontWeight={800} fill="#2f4858" transform="rotate(-4 635 330)">NYC</text>
    <rect x={760} y={250} width={180} height={130} fill="#90e0ef" transform="rotate(3 850 315)" />
    {/* masa + lamba */}
    <rect x={1500} y={640} width={360} height={20} rx={6} fill="#b08260" />
    <rect x={1520} y={660} width={16} height={180} fill="#8b6345" />
    <rect x={1824} y={660} width={16} height={180} fill="#8b6345" />
    <ellipse cx={1600} cy={540} rx={120} ry={90} fill="#ffe7a8" opacity={0.25} />
    <path d="M 1560 560 L 1640 560 L 1620 510 L 1580 510 Z" fill="#ff9ec4" />
    <rect x={1596} y={560} width={8} height={80} fill="#555" />
    <rect x={1700} y={600} width={90} height={40} rx={4} fill="#4f8fd9" />
    {/* zemin + halı */}
    <rect y={840} width={1920} height={240} fill="#b9946f" />
    <ellipse cx={900} cy={990} rx={520} ry={70} fill="#f5b7c5" />
    {/* yatak */}
    <rect x={480} y={760} width={760} height={110} rx={18} fill="#ffffff" />
    <rect x={480} y={820} width={760} height={60} rx={10} fill="#c7b8f5" />
    <rect x={470} y={640} width={40} height={250} rx={8} fill="#8b6345" />
    <rect x={500} y={720} width={170} height={60} rx={26} fill="#fff6e8" />
    <rect x={520} y={880} width={20} height={60} fill="#8b6345" />
    <rect x={1200} y={880} width={20} height={60} fill="#8b6345" />
  </g>
);

/* ─────────────────────────── PARTİ */
const Party: React.FC<P> = ({ frame }) => {
  const beat = (frame / 60) * (118 / 60); // 118 bpm
  const pulse = Math.pow(1 - (beat % 1), 3);
  return (
    <g>
      <rect width={1920} height={1080} fill="#1d1533" />
      <rect width={1920} height={1080} fill="#ff4fa3" opacity={0.05 + pulse * 0.05} />
      {/* ışık hüzmeleri */}
      {[
        [300, "#ff4fa3"],
        [960, "#4fc3ff"],
        [1620, "#b14fff"],
      ].map(([x, c], i) => {
        const a = Math.sin(frame / (70 + i * 12) + i * 2) * 30;
        return (
          <path key={i} d={`M ${x} 0 L ${(x as number) - 160} 1080 L ${(x as number) + 160} 1080 Z`} fill={c as string} opacity={0.13} transform={`rotate(${a} ${x} 0)`} />
        );
      })}
      {/* disko topu */}
      <line x1={960} y1={0} x2={960} y2={60} stroke="#888" strokeWidth={3} />
      <circle cx={960} cy={110} r={50} fill="#c9c9d6" />
      {Array.from({ length: 30 }).map((_, i) => (
        <rect key={i} x={920 + (i % 6) * 14} y={76 + Math.floor(i / 6) * 14} width={11} height={11} fill={(i + Math.floor(frame / 8)) % 4 === 0 ? "#ffffff" : "#9a9ab0"} />
      ))}
      {/* duvar ışık zinciri */}
      {Array.from({ length: 30 }).map((_, i) => (
        <circle key={i} cx={i * 66 + 20} cy={240 + Math.sin(i / 2) * 14} r={7} fill={["#ff4fa3", "#ffd166", "#4fc3ff"][i % 3]} opacity={0.5 + 0.5 * Math.sin(frame / 12 + i)} />
      ))}
      {/* pencere / sanat */}
      <rect x={1380} y={320} width={260} height={180} rx={6} fill="#2b2050" stroke="#4b3b7a" strokeWidth={8} />
      <rect x={260} y={320} width={200} height={240} fill="#ff4fa3" opacity={0.4} />
      {/* hoparlörler */}
      {[120, 1740].map((x) => (
        <g key={x}>
          <rect x={x - 70} y={560} width={140} height={260} rx={10} fill="#0f0b1d" />
          <circle cx={x} cy={630} r={34 + pulse * 4} fill="#2b2441" />
          <circle cx={x} cy={740} r={48 + pulse * 6} fill="#2b2441" />
        </g>
      ))}
      {/* kalabalık silüetleri */}
      {Array.from({ length: 14 }).map((_, i) => {
        const x = 200 + i * 125 + rand(i) * 50;
        const jump = Math.abs(Math.sin((beat + rand(i + 3)) * Math.PI)) * 18;
        const s = 0.72 + rand(i + 5) * 0.2;
        return (
          <g key={i} transform={`translate(${x},${810 - jump}) scale(${s})`} opacity={0.9}>
            <rect x={-32} y={-250} width={64} height={170} rx={28} fill="#120c24" />
            <circle cx={0} cy={-290} r={40} fill="#120c24" />
            <path d={`M -28 -230 L ${-70 + Math.sin(beat * 6 + i) * 20} ${-330}`} stroke="#120c24" strokeWidth={22} strokeLinecap="round" />
            <rect x={-28} y={-90} width={22} height={90} fill="#120c24" />
            <rect x={6} y={-90} width={22} height={90} fill="#120c24" />
          </g>
        );
      })}
      {/* masa */}
      <rect x={180} y={800} width={240} height={18} rx={6} fill="#3b2a4f" />
      <rect x={290} y={818} width={18} height={170} fill="#2a1d3a" />
      {[210, 250, 360].map((x) => (
        <g key={x} transform={`translate(${x},800)`}>
          <path d="M -12 0 L -15 -36 L 15 -36 L 12 0 Z" fill="#e63946" />
          <rect x={-15} y={-36} width={30} height={5} fill="#fff" />
        </g>
      ))}
      {/* zemin */}
      <rect y={860} width={1920} height={220} fill="#2a1f45" />
      <rect y={860} width={1920} height={220} fill="#ff4fa3" opacity={0.04 + pulse * 0.06} />
    </g>
  );
};

/* ─────────────────────────── SOKAK (gece) */
const Street: React.FC<P> = ({ frame }) => {
  const pulse = 0.5 + 0.5 * Math.sin(frame / 8);
  return (
    <g>
      <defs>
        <linearGradient id="night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d1333" />
          <stop offset="1" stopColor="#2c2a5a" />
        </linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#night)" />
      <Stars frame={frame} n={110} h={460} />
      <circle cx={1580} cy={170} r={66} fill="#fdf3c7" />
      <circle cx={1604} cy={156} r={60} fill="#151b40" />
      {/* parti evi (solda) */}
      <rect x={-20} y={330} width={520} height={470} fill="#2a2347" />
      <path d="M -40 340 L 240 180 L 520 340 Z" fill="#1c1733" />
      {[
        [40, 420],
        [220, 420],
        [40, 590],
        [340, 420],
      ].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={110} height={120} rx={6} fill={["#ff4fa3", "#b14fff", "#4fc3ff", "#ff4fa3"][i]} opacity={0.5 + pulse * 0.4} />
      ))}
      <rect x={260} y={600} width={110} height={200} rx={6} fill="#ffd27a" opacity={0.85} />
      {/* diğer evler */}
      {[700, 1120, 1500].map((x, i) => (
        <g key={x}>
          <rect x={x} y={460 - i * 20} width={340} height={340 + i * 20} fill={["#252046", "#2d2650", "#221d40"][i]} />
          <path d={`M ${x - 20} ${470 - i * 20} L ${x + 170} ${350 - i * 20} L ${x + 360} ${470 - i * 20} Z`} fill="#1a1530" />
          <rect x={x + 50} y={540} width={70} height={80} rx={4} fill="#ffd27a" opacity={i === 1 ? 0.15 : 0.7} />
          <rect x={x + 220} y={540} width={70} height={80} rx={4} fill="#ffd27a" opacity={i === 2 ? 0.7 : 0.15} />
        </g>
      ))}
      <Tree x={600} y={820} s={1.1} c="#1f3a3a" c2="#183030" />
      <Tree x={1900} y={820} s={1.2} c="#1f3a3a" c2="#183030" />
      {/* kaldırım + yol */}
      <rect y={800} width={1920} height={280} fill="#3a3854" />
      <rect y={800} width={1920} height={14} fill="#55527a" />
      <rect y={960} width={1920} height={120} fill="#25233a" />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={i * 260 + 60} y={1020} width={140} height={10} fill="#e8e4c9" opacity={0.5} />
      ))}
      <LampPost x={1020} y={960} s={1.15} on />
      <LampPost x={1760} y={960} s={1.15} on />
    </g>
  );
};

export const Background: React.FC<{ id: BgId; frame: number }> = ({ id, frame }) => {
  switch (id) {
    case "campus":
      return <Campus frame={frame} />;
    case "cafeteria":
      return <Cafeteria frame={frame} />;
    case "parking":
      return <Parking frame={frame} />;
    case "coffeeShop":
      return <CoffeeShop frame={frame} />;
    case "hallway":
      return <Hallway frame={frame} />;
    case "dorm":
      return <Dorm frame={frame} />;
    case "party":
      return <Party frame={frame} />;
    case "street":
      return <Street frame={frame} />;
    case "library":
      return <Library frame={frame} />;
    case "lecture":
      return <Lecture frame={frame} />;
    case "rainyNight":
      return <RainyNight frame={frame} />;
    case "dormNight":
      return (
        <g>
          <Dorm frame={frame} />
          <rect width={1920} height={1080} fill="#1b1740" opacity={0.42} />
          <defs>
            <linearGradient id="nightWin" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#14123a" />
              <stop offset="1" stopColor="#3b3a78" />
            </linearGradient>
          </defs>
          <rect x={1196} y={166} width={428} height={348} rx={6} fill="url(#nightWin)" />
          <circle cx={1300} cy={250} r={44} fill="#fff4c9" />
          <circle cx={1318} cy={238} r={40} fill="url(#nightWin)" />
          <path d="M 1196 514 L 1196 420 L 1260 420 L 1260 380 L 1330 380 L 1330 440 L 1400 440 L 1400 360 L 1470 360 L 1470 430 L 1560 430 L 1560 400 L 1624 400 L 1624 514 Z" fill="#141230" />
          <rect x={1404} y={166} width={12} height={348} fill="#8c86b8" />
          <ellipse cx={1600} cy={560} rx={220} ry={160} fill="#ffd98a" opacity={0.16} />
        </g>
      );
  }
};

/** Karakterlerin önünde kalan nesneler (masalar vb.) */
export const Foreground: React.FC<{ id: BgId; frame: number }> = ({ id, frame }) => {
  if (id === "library") return <LibraryFront frame={frame} />;
  if (id === "lecture") return <LectureFront frame={frame} />;
  if (id === "rainyNight") return <Rain frame={frame} />;
  if (id === "cafeteria") {
    return (
      <g>
        {[
          [300, 520],
          [880, 1240],
          [1640, 2000],
        ].map(([a, b]) => (
          <g key={a}>
            <rect x={a} y={850} width={b - a} height={26} rx={8} fill="#a0663f" />
            <rect x={a + 10} y={876} width={b - a - 20} height={20} fill="#7d4e30" />
            <rect x={(a + b) / 2 - 12} y={896} width={24} height={120} fill="#5c3b26" />
            <ellipse cx={(a + b) / 2} cy={1016} rx={70} ry={10} fill="#5c3b26" />
          </g>
        ))}
        {/* tepsi + bardak */}
        <rect x={960} y={834} width={80} height={16} rx={4} fill="#e9eef2" />
        <rect x={1110} y={808} width={24} height={42} rx={4} fill="#ffffff" />
      </g>
    );
  }
  if (id === "coffeeShop") {
    return (
      <g>
        <ellipse cx={840} cy={858} rx={170} ry={22} fill="#2e2a3b" />
        <rect x={830} y={870} width={20} height={140} fill="#2e2a3b" />
        <ellipse cx={840} cy={1012} rx={70} ry={10} fill="#2e2a3b" />
        <g transform="translate(900,850)">
          <path d="M -15 0 L -18 -44 L 18 -44 L 15 0 Z" fill="#fffdf8" />
          <rect x={-20} y={-50} width={40} height={8} rx={4} fill="#3b2a20" />
        </g>
      </g>
    );
  }
  return null;
};
