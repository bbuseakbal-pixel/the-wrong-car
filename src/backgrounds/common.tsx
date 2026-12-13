import React from "react";
import { rand } from "../lib/rand";

export const Cloud: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 0.95 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o} fill="#ffffff">
    <ellipse cx={0} cy={0} rx={90} ry={34} />
    <circle cx={-40} cy={-14} r={34} />
    <circle cx={10} cy={-30} r={44} />
    <circle cx={52} cy={-10} r={30} />
  </g>
);

export const Tree: React.FC<{ x: number; y: number; s?: number; c?: string; c2?: string }> = ({ x, y, s = 1, c = "#5aa469", c2 = "#47885a" }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-10} y={-110} width={20} height={110} fill="#7a5235" />
    <circle cx={0} cy={-150} r={70} fill={c2} />
    <circle cx={-40} cy={-130} r={50} fill={c} />
    <circle cx={36} cy={-170} r={52} fill={c} />
    <circle cx={10} cy={-120} r={46} fill={c} />
  </g>
);

export const LampPost: React.FC<{ x: number; y: number; s?: number; on?: boolean; glow?: string }> = ({ x, y, s = 1, on, glow = "#ffd27a" }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {on && <ellipse cx={0} cy={-330} rx={90} ry={90} fill={glow} opacity={0.18} />}
    {on && <path d="M -16 -320 L -110 0 L 110 0 L 16 -320 Z" fill={glow} opacity={0.08} />}
    <rect x={-5} y={-320} width={10} height={320} fill="#2d2f3a" />
    <rect x={-20} y={-340} width={40} height={24} rx={6} fill="#2d2f3a" />
    <rect x={-14} y={-334} width={28} height={14} rx={4} fill={on ? glow : "#cfd6e0"} />
  </g>
);

export const Stars: React.FC<{ frame: number; n?: number; h?: number }> = ({ frame, n = 90, h = 520 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const x = rand(i + 1) * 1920;
      const y = rand(i + 100) * h;
      const tw = 0.4 + 0.6 * Math.abs(Math.sin(frame / (30 + rand(i + 7) * 40) + i));
      return <circle key={i} cx={x} cy={y} r={0.8 + rand(i + 50) * 1.8} fill="#ffffff" opacity={tw} />;
    })}
  </g>
);

/** Arka plandaki küçük yürüyen öğrenci figürleri */
export const Walkers: React.FC<{ frame: number; y: number; n?: number; s?: number; seed?: number }> = ({ frame, y, n = 6, s = 0.32, seed = 1 }) => {
  const colors = ["#e76f51", "#2a9d8f", "#264653", "#f4a261", "#8338ec", "#3a86ff", "#ff006e"];
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const dir = rand(i + seed) > 0.5 ? 1 : -1;
        const speed = 0.6 + rand(i + seed * 3) * 0.8;
        const x0 = rand(i * 9 + seed) * 2400 - 240;
        const x = ((x0 + dir * frame * speed) % 2400 + 2400) % 2400 - 240;
        const bob = Math.abs(Math.sin(frame * 0.22 + i)) * 4;
        const c = colors[(i + seed) % colors.length];
        return (
          <g key={i} transform={`translate(${x},${y - bob}) scale(${s})`}>
            <rect x={-20} y={-160} width={40} height={90} rx={18} fill={c} />
            <circle cx={0} cy={-190} r={28} fill={rand(i + 77) > 0.5 ? "#f1c7a1" : "#8d5a3b"} />
            <rect x={-18} y={-80} width={14} height={80} rx={6} fill="#2d3142" />
            <rect x={4} y={-80} width={14} height={80} rx={6} fill="#2d3142" />
          </g>
        );
      })}
    </g>
  );
};

export const WindowGrid: React.FC<{ x: number; y: number; cols: number; rows: number; w: number; h: number; gap: number; c: string; frame?: string }> = ({ x, y, cols, rows, w, h, gap, c, frame = "#f6efe4" }) => (
  <g>
    {Array.from({ length: rows * cols }).map((_, i) => {
      const cx = x + (i % cols) * (w + gap);
      const cy = y + Math.floor(i / cols) * (h + gap);
      return (
        <g key={i}>
          <rect x={cx - 4} y={cy - 4} width={w + 8} height={h + 8} rx={w / 2 + 4} fill={frame} />
          <rect x={cx} y={cy} width={w} height={h} rx={w / 2} fill={c} />
          <rect x={cx + w / 2 - 1.5} y={cy} width={3} height={h} fill={frame} opacity={0.8} />
        </g>
      );
    })}
  </g>
);
