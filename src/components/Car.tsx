import React from "react";

/**
 * Siyah lüks SUV (yan görünüş, burnu solda). (0,0) = iki tekerleğin ortası, zemin.
 * Gövde ~ x:-360..360, kaput üst yüzeyi y ≈ -235 (x:-340..-130).
 */
export const HOOD = { x1: -330, x2: -140, y: -236 };

export const Car: React.FC<{ wheelRot?: number; lights?: number; shine?: number }> = ({ wheelRot = 0, lights = 0, shine = 0 }) => (
  <g>
    <ellipse cx={0} cy={6} rx={380} ry={22} fill="#000" opacity={0.28} />
    {/* gövde */}
    <path
      d="M -360 -60 L -362 -170 Q -358 -222 -320 -232 L -140 -246 L -90 -350 Q -80 -366 -56 -368 L 300 -368 Q 330 -366 340 -340 L 366 -240 L 370 -60 Q 370 -40 350 -40 L -340 -40 Q -360 -40 -360 -60 Z"
      fill="#15161c"
    />
    {/* parlama */}
    <path d="M -330 -226 L -150 -240 L -150 -232 L -330 -218 Z" fill="#ffffff" opacity={0.12 + shine * 0.3} />
    <path d="M -60 -360 L 300 -360 L 300 -354 L -60 -354 Z" fill="#ffffff" opacity={0.18} />
    {/* camlar */}
    <path d="M -120 -246 L -76 -340 Q -70 -350 -56 -350 L 90 -350 L 90 -246 Z" fill="#2d3a52" />
    <path d="M 106 -350 L 290 -350 Q 306 -348 312 -334 L 334 -246 L 106 -246 Z" fill="#2d3a52" />
    <path d="M -100 -250 L -60 -336 L -30 -336 L -70 -250 Z" fill="#ffffff" opacity={0.12} />
    <path d="M 140 -250 L 170 -336 L 190 -336 L 160 -250 Z" fill="#ffffff" opacity={0.1} />
    {/* kapı çizgileri */}
    <path d="M 98 -246 L 98 -70 M -126 -240 L -110 -70" stroke="#0a0a0e" strokeWidth={4} fill="none" />
    <rect x={20} y={-206} width={44} height={8} rx={4} fill="#5a5d68" />
    <rect x={230} y={-206} width={44} height={8} rx={4} fill="#5a5d68" />
    <path d="M -350 -130 L 360 -130" stroke="#2a2c36" strokeWidth={3} />
    {/* far + stop */}
    <path d="M -362 -190 L -320 -196 L -322 -170 L -360 -166 Z" fill={lights > 0 ? "#fff8d0" : "#b9bcc6"} />
    {lights > 0 && <ellipse cx={-400} cy={-180} rx={70 * lights} ry={30 * lights} fill="#fff6b0" opacity={0.35 * lights} />}
    <path d="M 352 -250 L 368 -250 L 370 -190 L 356 -190 Z" fill={lights > 0 ? "#ff3b3b" : "#8a1d1d"} />
    {lights > 0 && <ellipse cx={372} cy={-220} rx={30 * lights} ry={24 * lights} fill="#ff3b3b" opacity={0.35 * lights} />}
    {/* ızgara */}
    <rect x={-364} y={-150} width={20} height={50} rx={4} fill="#2a2c36" />
    {/* tekerlekler */}
    {[-230, 230].map((wx) => (
      <g key={wx} transform={`translate(${wx},-50)`}>
        <path d={`M -96 10 A 96 96 0 0 1 96 10`} fill="#08080b" />
        <circle r={70} fill="#18181c" />
        <circle r={44} fill="#9aa0ad" />
        <g transform={`rotate(${wheelRot})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <rect key={a} x={-5} y={-42} width={10} height={36} rx={4} fill="#5e6370" transform={`rotate(${a})`} />
          ))}
        </g>
        <circle r={12} fill="#3d404a" />
      </g>
    ))}
  </g>
);
