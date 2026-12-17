/** Bölüm 2 mekânları: kütüphane, amfi, yağmurlu gece (kütüphane önü). Yumuşak çizgi film stili. */
import React from "react";
import { rand } from "../lib/rand";
import { LampPost, Stars } from "./common";

type P = { frame: number };
const BOOK_COLORS = ["#e07a7a", "#f2b880", "#8fc1a9", "#7fa7d9", "#b79ad6", "#f3d27a", "#d98fb0", "#6fb3b8"];

const Shelf: React.FC<{ x: number; y: number; w: number; rows: number; seed: number }> = ({ x, y, w, rows, seed }) => (
  <g>
    <rect x={x - 14} y={y - 14} width={w + 28} height={rows * 120 + 28} rx={14} fill="#a8734f" stroke="#6e4a35" strokeWidth={4} />
    {Array.from({ length: rows }).map((_, r) => {
      const books: React.ReactNode[] = [];
      let bx = x + 6;
      let i = 0;
      while (bx < x + w - 30) {
        const bw = 18 + rand(seed + r * 31 + i) * 22;
        const bh = 70 + rand(seed + r * 17 + i * 3) * 34;
        const tilt = rand(seed + i * 7 + r) > 0.92 ? -10 : 0;
        books.push(
          <rect
            key={i}
            x={bx}
            y={y + r * 120 + 104 - bh}
            width={bw}
            height={bh}
            rx={4}
            fill={BOOK_COLORS[Math.floor(rand(seed + r * 13 + i * 5) * BOOK_COLORS.length)]}
            stroke="#6e4a35"
            strokeWidth={2}
            transform={tilt ? `rotate(${tilt} ${bx + bw / 2} ${y + r * 120 + 104})` : undefined}
          />,
        );
        bx += bw + 3;
        i++;
      }
      return (
        <g key={r}>
          <rect x={x} y={y + r * 120} width={w} height={104} rx={6} fill="#8a5b3f" />
          {books}
          <rect x={x - 6} y={y + r * 120 + 102} width={w + 12} height={14} rx={5} fill="#c28b62" />
        </g>
      );
    })}
  </g>
);

export const Library: React.FC<P> = ({ frame }) => (
  <g>
    <rect width={1920} height={1080} fill="#f3e3c9" />
    {/* kemerli pencere, akşamüstü ışığı */}
    <defs>
      <linearGradient id="libSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffb38a" />
        <stop offset="1" stopColor="#ffe2b0" />
      </linearGradient>
    </defs>
    <path d="M 780 620 L 780 260 Q 780 120 960 120 Q 1140 120 1140 260 L 1140 620 Z" fill="#fff7ea" stroke="#6e4a35" strokeWidth={6} />
    <path d="M 800 600 L 800 264 Q 800 142 960 142 Q 1120 142 1120 264 L 1120 600 Z" fill="url(#libSky)" />
    <path d="M 960 142 L 960 600 M 800 380 L 1120 380" stroke="#fff7ea" strokeWidth={10} />
    <path d="M 760 620 L 1180 1080 L 740 1080 Z" fill="#ffe7b8" opacity={0.25} />
    {/* raflar */}
    <Shelf x={60} y={170} w={600} rows={5} seed={3} />
    <Shelf x={1260} y={170} w={600} rows={5} seed={9} />
    {/* sarkıt lambalar */}
    {[420, 1500].map((x, i) => (
      <g key={x}>
        <line x1={x} y1={0} x2={x} y2={110} stroke="#6e4a35" strokeWidth={4} />
        <path d={`M ${x - 46} 150 Q ${x} 96 ${x + 46} 150 Z`} fill="#8fc1a9" stroke="#6e4a35" strokeWidth={4} />
        <ellipse cx={x} cy={170} rx={120} ry={60} fill="#fff1c7" opacity={0.25 + 0.05 * Math.sin(frame / 40 + i)} />
      </g>
    ))}
    {/* uçuşan toz zerreleri */}
    {Array.from({ length: 16 }).map((_, i) => (
      <circle key={i} cx={820 + rand(i) * 300 + Math.sin(frame / 60 + i) * 20} cy={200 + ((rand(i + 4) * 600 + frame * 0.3) % 600)} r={2.5} fill="#fff" opacity={0.5} />
    ))}
    {/* zemin */}
    <rect y={840} width={1920} height={240} fill="#c99a72" />
    {Array.from({ length: 12 }).map((_, i) => (
      <rect key={i} x={i * 170} y={840} width={4} height={240} fill="#b5855f" />
    ))}
    <ellipse cx={960} cy={980} rx={640} ry={60} fill="#b4637a" opacity={0.35} />
  </g>
);

export const LibraryFront: React.FC<P> = () => (
  <g>
    {/* uzun çalışma masası */}
    <rect x={300} y={846} width={1320} height={28} rx={10} fill="#b07a52" stroke="#6e4a35" strokeWidth={4} />
    <rect x={320} y={874} width={1280} height={18} fill="#8a5b3f" />
    {[420, 1500].map((x) => (
      <rect key={x} x={x} y={890} width={26} height={130} rx={6} fill="#6e4a35" />
    ))}
    {/* masa üstü: kitap yığını + lamba */}
    {[0, 1, 2].map((i) => (
      <rect key={i} x={520 + i * 6} y={820 - i * 20} width={120 - i * 10} height={20} rx={5} fill={BOOK_COLORS[i + 2]} stroke="#6e4a35" strokeWidth={2} />
    ))}
    <g transform="translate(1380,846)">
      <ellipse cx={0} cy={-100} rx={90} ry={60} fill="#fff1c7" opacity={0.3} />
      <rect x={-4} y={-90} width={8} height={90} fill="#3e5d58" />
      <path d="M -36 -84 Q 0 -134 36 -84 Z" fill="#8fc1a9" stroke="#3e5d58" strokeWidth={3} />
      <ellipse cx={0} cy={-2} rx={30} ry={6} fill="#3e5d58" />
    </g>
  </g>
);

export const Lecture: React.FC<P> = () => (
  <g>
    <rect width={1920} height={1080} fill="#e4e9f5" />
    {/* tahta */}
    <rect x={520} y={90} width={880} height={300} rx={18} fill="#4e7d6c" stroke="#7a5a45" strokeWidth={14} />
    <text x={960} y={190} textAnchor="middle" fontFamily="Caveat, cursive" fontWeight={700} fontSize={84} fill="#fffdf2">Dönem Projesi</text>
    <text x={960} y={290} textAnchor="middle" fontFamily="Caveat, cursive" fontWeight={700} fontSize={56} fill="#fffdf2" opacity={0.85}>"Şehrin Unutulmuş Yerleri"</text>
    <path d="M 640 330 Q 760 310 860 330" stroke="#ffe08a" strokeWidth={5} fill="none" />
    {/* pencereler */}
    {[120, 1560].map((x) => (
      <g key={x}>
        <rect x={x} y={110} width={240} height={280} rx={16} fill="#bfe3f5" stroke="#ffffff" strokeWidth={10} />
        <path d={`M ${x + 120} 110 L ${x + 120} 390 M ${x} 250 L ${x + 240} 250`} stroke="#ffffff" strokeWidth={8} />
      </g>
    ))}
    {/* basamaklı sıralar ve öğrenciler */}
    {[0, 1, 2].map((row) => {
      const y = 470 + row * 120;
      const s = 0.55 + row * 0.12;
      return (
        <g key={row}>
          {Array.from({ length: 9 }).map((_, i) => {
            if (rand(row * 20 + i) > 0.72) return null;
            const x = 140 + i * 205 + (row % 2) * 90;
            const c = BOOK_COLORS[(i + row * 3) % BOOK_COLORS.length];
            return (
              <g key={i} transform={`translate(${x},${y}) scale(${s})`}>
                <rect x={-34} y={-60} width={68} height={80} rx={30} fill={c} opacity={0.85} />
                <circle cx={0} cy={-90} r={34} fill={rand(i + row) > 0.5 ? "#f1c7a1" : "#c08a63"} />
                <path d="M -34 -100 Q 0 -140 34 -100 Q 30 -126 0 -128 Q -30 -126 -34 -100 Z" fill={["#5e3620", "#221d1f", "#ecc97a", "#a0522d"][(i + row) % 4]} />
              </g>
            );
          })}
          <rect x={0} y={y + 10} width={1920} height={30} fill="#c9a27e" stroke="#8a6a50" strokeWidth={3} />
          <rect x={0} y={y + 40} width={1920} height={70} fill="#b48e6b" opacity={0.6} />
        </g>
      );
    })}
    <rect y={820} width={1920} height={260} fill="#a7c4d9" />
    {/* kapı (sağ) */}
    <rect x={1760} y={430} width={150} height={410} rx={10} fill="#c9946a" stroke="#7a5a45" strokeWidth={6} />
    <circle cx={1780} cy={650} r={9} fill="#ffd166" />
  </g>
);

export const LectureFront: React.FC<P> = () => (
  <g>
    <rect x={-20} y={850} width={1960} height={34} rx={10} fill="#d8b48f" stroke="#8a6a50" strokeWidth={4} />
    <rect x={-20} y={884} width={1960} height={200} fill="#c59f7a" />
    {Array.from({ length: 10 }).map((_, i) => (
      <rect key={i} x={i * 200 + 40} y={900} width={120} height={8} rx={4} fill="#b08a66" />
    ))}
    {/* defter + kalem */}
    <rect x={620} y={834} width={90} height={18} rx={4} fill="#fff8ee" stroke="#8a6a50" strokeWidth={2} />
    <rect x={880} y={836} width={70} height={14} rx={4} fill="#ffd6e0" stroke="#8a6a50" strokeWidth={2} />
  </g>
);

export const RainyNight: React.FC<P> = ({ frame }) => (
  <g>
    <defs>
      <linearGradient id="rainSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#252447" />
        <stop offset="1" stopColor="#4b4f7d" />
      </linearGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#rainSky)" />
    <Stars frame={frame} n={20} h={200} />
    {/* bulutlar */}
    {[200, 700, 1300, 1750].map((x, i) => (
      <g key={x} transform={`translate(${x + Math.sin(frame / 200 + i) * 20},${90 + (i % 2) * 40})`} fill="#3a3a63">
        <ellipse cx={0} cy={0} rx={190} ry={60} />
        <circle cx={-70} cy={-24} r={60} />
        <circle cx={40} cy={-50} r={74} />
      </g>
    ))}
    {/* kütüphane binası */}
    <rect x={180} y={300} width={980} height={520} rx={18} fill="#6a5c8c" stroke="#3a2f55" strokeWidth={6} />
    <path d="M 150 310 L 670 170 L 1190 310 Z" fill="#574a77" stroke="#3a2f55" strokeWidth={6} strokeLinejoin="round" />
    <text x={670} y={280} textAnchor="middle" fontFamily="'Playfair Display', serif" fontWeight={700} fontSize={44} fill="#ffe7b0" opacity={0.9}>KÜTÜPHANE</text>
    {[260, 440, 620, 800, 980].map((x, i) => (
      <g key={x}>
        <rect x={x} y={360} width={110} height={170} rx={55} fill="#ffd98a" opacity={0.7 + 0.2 * Math.sin(frame / 60 + i)} />
        <rect x={x} y={590} width={110} height={150} rx={20} fill="#ffd98a" opacity={0.55} />
      </g>
    ))}
    <rect x={590} y={640} width={160} height={180} rx={14} fill="#3a2f55" />
    <rect x={604} y={654} width={132} height={166} rx={10} fill="#ffcf7a" opacity={0.85} />
    {/* uzak ağaçlar */}
    {[1300, 1520, 1760].map((x, i) => (
      <g key={x} transform={`translate(${x},820)`}>
        <rect x={-10} y={-120} width={20} height={120} fill="#3a2f45" />
        <circle cx={0} cy={-180} r={90 - i * 6} fill="#2f3a5a" />
        <circle cx={-46} cy={-150} r={60} fill="#34416a" />
      </g>
    ))}
    {/* ıslak zemin + yansımalar */}
    <rect y={820} width={1920} height={260} fill="#3b3d5e" />
    {[300, 700, 1100].map((x, i) => (
      <rect key={x} x={x} y={840} width={70} height={200} fill="#ffd98a" opacity={0.1 + 0.04 * Math.sin(frame / 15 + i)} />
    ))}
    {[[260, 980, 160], [900, 1030, 220], [1500, 960, 180]].map(([x, y, w], i) => (
      <ellipse key={i} cx={x} cy={y} rx={w} ry={16} fill="#6f78a8" opacity={0.45} />
    ))}
    <LampPost x={140} y={830} s={1.1} on />
    <LampPost x={1240} y={830} s={1.1} on />
  </g>
);

/** Yağmur: karakterlerin önünde çizilir. */
export const Rain: React.FC<P> = ({ frame }) => (
  <g>
    {Array.from({ length: 140 }).map((_, i) => {
      const x0 = rand(i + 3) * 2100 - 100;
      const sp = 26 + rand(i + 11) * 12;
      const y = ((rand(i + 7) * 1200 + frame * sp) % 1200) - 100;
      const x = x0 - (y * 0.18);
      return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 42} stroke="#cfe0ff" strokeWidth={2.2} strokeLinecap="round" opacity={0.45} />;
    })}
    {Array.from({ length: 18 }).map((_, i) => {
      const t = ((frame + i * 9) % 30) / 30;
      const x = rand(i + 40) * 1920;
      const y = 860 + rand(i + 60) * 200;
      return <ellipse key={`s${i}`} cx={x} cy={y} rx={4 + t * 16} ry={1 + t * 4} fill="none" stroke="#cfe0ff" strokeWidth={2} opacity={(1 - t) * 0.6} />;
    })}
    <rect width={1920} height={1080} fill="#1a1a3a" opacity={0.12} />
  </g>
);
