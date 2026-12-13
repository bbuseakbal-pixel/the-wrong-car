import React from "react";
import { palette } from "../lib/theme";

/** Karton kahve bardağı. (0,0) = bardağın alt ortası */
export const CoffeeCup: React.FC<{ scale?: number; tilt?: number; lidOff?: boolean }> = ({ scale = 1, tilt = 0, lidOff }) => (
  <g transform={`scale(${scale}) rotate(${tilt})`}>
    <path d="M -17 0 L -21 -50 L 21 -50 L 17 0 Z" fill="#fffdf8" stroke="#d9cbb5" strokeWidth={1.5} />
    <path d="M -19.5 -16 L -20.6 -36 L 20.6 -36 L 19.5 -16 Z" fill={palette.coffeeLight} />
    <circle cx={0} cy={-26} r={5} fill="#fff8ee" opacity={0.85} />
    {!lidOff && (
      <>
        <rect x={-24} y={-58} width={48} height={9} rx={4} fill="#3b2a20" />
        <rect x={-15} y={-63} width={30} height={6} rx={3} fill="#3b2a20" />
      </>
    )}
  </g>
);

export const Phone: React.FC<{ scale?: number; lit?: boolean; buzz?: number }> = ({ scale = 1, lit = true, buzz = 0 }) => (
  <g transform={`scale(${scale}) translate(${buzz},0)`}>
    <rect x={-15} y={-56} width={30} height={56} rx={6} fill="#1b1b24" />
    <rect x={-12} y={-52} width={24} height={46} rx={3} fill={lit ? "#9ad8ff" : "#2c2c38"} />
    {lit && <rect x={-9} y={-47} width={14} height={4} rx={2} fill="#ffffff" opacity={0.8} />}
    {lit && <rect x={-9} y={-40} width={18} height={4} rx={2} fill="#ffffff" opacity={0.6} />}
  </g>
);

export const Books: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <rect x={-36} y={-16} width={72} height={16} rx={2} fill="#c0392b" />
    <rect x={-32} y={-30} width={66} height={14} rx={2} fill="#2980b9" />
    <rect x={-34} y={-44} width={64} height={14} rx={2} fill="#f39c12" />
    <rect x={-30} y={-13} width={64} height={3} fill="#fff" opacity={0.6} />
    <rect x={-28} y={-27} width={58} height={3} fill="#fff" opacity={0.6} />
    <rect x={-30} y={-41} width={58} height={3} fill="#fff" opacity={0.6} />
  </g>
);

export const RedCup: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <path d="M -16 0 L -21 -50 L 21 -50 L 16 0 Z" fill="#e63946" />
    <rect x={-21} y={-50} width={42} height={7} fill="#ffffff" />
    <path d="M -18 -30 L 18 -30" stroke="#b02a35" strokeWidth={2} />
  </g>
);
