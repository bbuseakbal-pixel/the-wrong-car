import React from "react";

/**
 * Siyah lüks, alçak-sportif SUV (yan görünüş, burnu solda).
 * (0,0) = iki tekerleğin ortası, zemin. Kaput üst yüzeyi y ≈ -236 (x:-330..-140).
 */
export const HOOD = { x1: -330, x2: -140, y: -236 };

export const Car: React.FC<{ wheelRot?: number; lights?: number; shine?: number }> = ({ wheelRot = 0, lights = 0, shine = 0 }) => (
  <g>
    <ellipse cx={0} cy={6} rx={390} ry={22} fill="#000" opacity={0.3} />
    <defs>
      <linearGradient id="carBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4a4b5e" />
        <stop offset="0.35" stopColor="#2a2a38" />
        <stop offset="1" stopColor="#1c1c27" />
      </linearGradient>
      <linearGradient id="carGlass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#1c2433" />
        <stop offset="1" stopColor="#0e131c" />
      </linearGradient>
    </defs>
    {/* gövde */}
    <path
      d="M -372 -70 L -374 -168 Q -372 -214 -336 -228 L -150 -242 Q -110 -246 -86 -262 L -10 -318 Q 12 -330 50 -331 L 250 -328 Q 300 -324 330 -296 L 372 -250 Q 384 -236 384 -210 L 382 -76 Q 380 -52 356 -52 L -350 -52 Q -372 -52 -372 -70 Z"
      fill="url(#carBody)"
      stroke="#2a1d2a"
      strokeWidth={6}
      strokeLinejoin="round"
    />
    {/* bel çizgisi yansıması */}
    <path d="M -366 -168 Q -150 -178 376 -190" stroke="#ffffff" strokeWidth={3} opacity={0.14 + shine * 0.3} fill="none" />
    <path d="M -336 -222 L -150 -236" stroke="#ffffff" strokeWidth={5} opacity={0.16 + shine * 0.3} strokeLinecap="round" />
    {/* camlar (yüzen tavan + krom çerçeve) */}
    <path d="M -92 -252 L -6 -312 Q 12 -320 40 -320 L 246 -318 Q 290 -314 316 -290 L 344 -252 Z" fill="none" stroke="#9ea3ad" strokeWidth={5} />
    <path d="M -86 -254 L -4 -310 Q 12 -317 38 -317 L 110 -316 L 110 -254 Z" fill="url(#carGlass)" />
    <path d="M 126 -316 L 244 -315 Q 286 -311 310 -288 L 336 -254 L 126 -254 Z" fill="url(#carGlass)" />
    <rect x={110} y={-318} width={16} height={66} fill="#0b0b0e" />
    <path d="M -60 -258 L 0 -302 L 26 -302 L -34 -258 Z" fill="#ffffff" opacity={0.1} />
    <path d="M 160 -258 L 190 -306 L 206 -306 L 176 -258 Z" fill="#ffffff" opacity={0.08} />
    {/* ayna */}
    <path d="M -96 -254 L -70 -258 L -66 -236 L -92 -232 Z" fill="#141519" />
    {/* kapılar + gömme kollar */}
    <path d="M 118 -250 L 116 -66 M -100 -246 L -110 -66" stroke="#050507" strokeWidth={3} fill="none" />
    <rect x={20} y={-208} width={56} height={6} rx={3} fill="#3a3c45" />
    <rect x={232} y={-208} width={56} height={6} rx={3} fill="#3a3c45" />
    {/* alt krom + marşpiyel */}
    <path d="M -230 -82 L 230 -82" stroke="#8d929c" strokeWidth={4} opacity={0.8} />
    {/* ince farlar */}
    <path d="M -374 -190 L -300 -200 L -304 -186 L -372 -178 Z" fill={lights > 0 ? "#fffbe6" : "#c7cad2"} />
    {lights > 0 && <ellipse cx={-400} cy={-186} rx={70 * lights} ry={26 * lights} fill="#fff6b0" opacity={0.35 * lights} />}
    {/* ızgara */}
    <path d="M -374 -160 L -340 -164 L -340 -110 L -373 -108 Z" fill="#1d1e24" stroke="#5a5d66" strokeWidth={2} />
    {/* stop lambası */}
    <path d="M 360 -262 L 384 -250 L 384 -222 L 360 -226 Z" fill={lights > 0 ? "#ff3b3b" : "#7a1a1a"} />
    {lights > 0 && <ellipse cx={388} cy={-240} rx={30 * lights} ry={22 * lights} fill="#ff3b3b" opacity={0.35 * lights} />}
    {/* tekerlekler: büyük çok kollu jantlar */}
    {[-236, 236].map((wx) => (
      <g key={wx} transform={`translate(${wx},-58)`}>
        <path d="M -100 12 A 100 100 0 0 1 100 12" fill="#050507" />
        <circle r={74} fill="#22222c" stroke="#2a1d2a" strokeWidth={6} />
        <circle r={56} fill="#2e3038" />
        <g transform={`rotate(${wheelRot})`}>
          {Array.from({ length: 10 }).map((_, i) => (
            <path key={i} d="M -3 -12 L -7 -54 L 7 -54 L 3 -12 Z" fill="#9aa0ad" transform={`rotate(${i * 36})`} />
          ))}
        </g>
        <circle r={54} fill="none" stroke="#6f7480" strokeWidth={3} />
        <circle r={13} fill="#1d1e24" stroke="#9aa0ad" strokeWidth={2} />
      </g>
    ))}
  </g>
);
