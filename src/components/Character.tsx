import React from "react";
import { Img, staticFile } from "remotion";
import { CHARACTERS, CharacterDesign, HairStyle } from "../data/characters";
import { CharId, Hold, Mood, Outfit } from "../data/types";
import { Books, CoffeeCup, Phone, RedCup } from "./Props";

type Props = {
  id: CharId;
  frame: number; // global sahne karesi (göz kırpma vb. için)
  mood: Mood;
  moodSince: number;
  outfit: Outfit;
  hold: Hold;
  facing: "left" | "right";
  walking: boolean;
  seated: boolean;
  talking: number; // 0..1 ağız açıklığı
  gesture: boolean;
};

/* Yumuşak çizgi film stili */
const OUTLINE = "#4a2f45";
const OW = 4.5; // kontur kalınlığı
const HEAD = 1.24; // büyük, sevimli kafa
const headT = `translate(0,-470) scale(${HEAD}) translate(0,470)`;

const FEMALE: CharId[] = ["nina", "emma", "olivia", "mom", "girl1", "girl2"];

/* ───────────────────── yardımcılar */
const blinkAmount = (frame: number, seed: number) => {
  const period = 200 + (seed % 7) * 23;
  const t = (frame + seed * 37) % period;
  if (t < 5) return 1 - t / 5;
  if (t < 10) return (t - 5) / 5;
  return 1;
};

/* ───────────────────── saç */
const HairBack: React.FC<{ style: HairStyle; c: string; shade: string; sway: number }> = ({ style, c, shade, sway }) => {
  switch (style) {
    case "longWavy":
      return (
        <path
          d={`M -88 -600 C -110 -520 -100 -470 -112 ${-420} C ${-124 + sway} -380 ${-96 + sway} -350 ${-108 + sway} -318
             Q ${-60 + sway} -300 ${-30 + sway} -330 Q ${0 + sway} -305 ${40 + sway} -330 Q ${80 + sway} -300 ${110 + sway} -322
             C ${98 + sway} -356 ${126 + sway} -386 112 -424 C 100 -470 112 -520 88 -600 Z`}
          fill={shade}
          stroke={OUTLINE} strokeWidth={OW} strokeLinejoin="round"
        />
      );
    case "sleek":
      return (
        <path
          d={`M -84 -600 Q -100 -470 -96 -430 Q ${-100 + sway} -350 ${-86 + sway} -346 Q 0 -336 ${86 + sway} -346 Q ${100 + sway} -350 96 -430 Q 100 -470 84 -600 Z`}
          fill={shade}
          stroke={OUTLINE} strokeWidth={OW} strokeLinejoin="round"
        />
      );
    case "bob":
      return <path d="M -92 -600 Q -104 -500 -90 -470 Q 0 -450 90 -470 Q 104 -500 92 -600 Z" fill={shade} stroke={OUTLINE} strokeWidth={OW} strokeLinejoin="round" />;
    case "ponytail":
      return (
        <g>
          <path
            d={`M -40 -610 Q ${-130 + sway} -560 ${-120 + sway * 1.5} -440 Q ${-100 + sway * 1.5} -420 ${-88 + sway} -470 Q -80 -560 -30 -600 Z`}
            fill={shade}
            stroke={OUTLINE} strokeWidth={OW} strokeLinejoin="round"
          />
          <circle cx={-62} cy={-606} r={12} fill="#ff6fa3" stroke={OUTLINE} strokeWidth={3} />
        </g>
      );
    case "messy":
    case "short":
    case "bun":
    default:
      return null;
  }
};

const HairFront: React.FC<{ style: HairStyle; c: string; shade: string }> = (props) => (
  <g>
    <HairFrontShape {...props} />
    <path d="M -46 -628 Q -10 -648 30 -636" stroke="#ffffff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.28} />
  </g>
);

const HairFrontShape: React.FC<{ style: HairStyle; c: string; shade: string }> = ({ style, c }) => {
  switch (style) {
    case "longWavy":
      return (
        <path
          d="M -86 -520 C -100 -620 -40 -665 10 -660 C 70 -656 104 -610 90 -520 C 84 -560 66 -585 40 -594
             C 20 -578 -30 -582 -62 -586 C -76 -570 -82 -546 -86 -520 Z"
          fill={c}
          stroke={OUTLINE} strokeWidth={OW} strokeLinejoin="round"
        />
      );
    case "sleek":
      return (
        <path
          d="M -84 -510 C -96 -610 -40 -660 0 -660 C 40 -660 96 -610 84 -510 C 78 -570 40 -600 2 -618 C -36 -600 -78 -570 -84 -510 Z"
          fill={c}
          stroke={OUTLINE} strokeWidth={OW} strokeLinejoin="round"
        />
      );
    case "messy":
      return (
        <path
          d="M -82 -540 C -96 -600 -70 -650 -30 -662 L -18 -690 L 4 -664 L 26 -694 L 40 -662 L 70 -676 L 66 -646
             C 96 -620 98 -580 84 -536 C 76 -566 60 -580 44 -584 L 30 -566 L 14 -588 L -6 -566 L -20 -590 L -44 -570
             C -62 -580 -76 -566 -82 -540 Z"
          fill={c}
          stroke={OUTLINE} strokeWidth={OW} strokeLinejoin="round"
        />
      );
    case "ponytail":
      return (
        <path
          d="M -82 -530 C -94 -620 -40 -660 4 -660 C 60 -658 98 -616 84 -530 C 74 -580 40 -596 10 -598 C -20 -590 -60 -580 -82 -530 Z"
          fill={c}
          stroke={OUTLINE} strokeWidth={OW} strokeLinejoin="round"
        />
      );
    case "bob":
      return (
        <path
          d="M -92 -470 C -110 -620 -40 -665 4 -662 C 66 -660 112 -610 92 -470 C 84 -520 80 -560 60 -584
             C 20 -566 -40 -566 -64 -586 C -84 -560 -86 -520 -92 -470 Z"
          fill={c}
          stroke={OUTLINE} strokeWidth={OW} strokeLinejoin="round"
        />
      );
    case "short":
      return (
        <path
          d="M -80 -540 C -90 -620 -40 -656 4 -656 C 56 -654 94 -620 82 -540 C 74 -580 50 -596 20 -598 C -20 -596 -64 -584 -80 -540 Z"
          fill={c}
          stroke={OUTLINE} strokeWidth={OW} strokeLinejoin="round"
        />
      );
    case "bun":
      return (
        <g>
          <circle cx={0} cy={-668} r={34} fill={c} stroke={OUTLINE} strokeWidth={OW} />
          <path
            d="M -82 -530 C -94 -620 -40 -656 4 -656 C 58 -654 96 -616 84 -530 C 76 -574 40 -594 4 -594 C -34 -594 -70 -574 -82 -530 Z"
            fill={c}
          stroke={OUTLINE} strokeWidth={OW} strokeLinejoin="round"
          />
        </g>
      );
  }
};

/* ───────────────────── yüz */
const Brows: React.FC<{ mood: Mood; c: string }> = ({ mood, c }) => {
  const L = { x1: -42, x2: -14 };
  const R = { x1: 14, x2: 42 };
  let ly1 = -582, ly2 = -584, ry1 = -584, ry2 = -582;
  switch (mood) {
    case "angry":
      ly1 = -590; ly2 = -574; ry1 = -574; ry2 = -590; break;
    case "annoyed":
      ly1 = -580; ly2 = -576; ry1 = -576; ry2 = -580; break;
    case "sad":
    case "embarrassed":
      ly1 = -576; ly2 = -590; ry1 = -590; ry2 = -576; break;
    case "shocked":
      ly1 = -598; ly2 = -602; ry1 = -602; ry2 = -598; break;
    case "smug":
      ly1 = -580; ly2 = -580; ry1 = -596; ry2 = -592; break;
    case "curious":
      ly1 = -582; ly2 = -584; ry1 = -596; ry2 = -594; break;
    case "happy":
    case "dreamy":
      ly1 = -586; ly2 = -590; ry1 = -590; ry2 = -586; break;
  }
  return (
    <g stroke={c} strokeWidth={6} strokeLinecap="round" fill="none">
      <path d={`M ${L.x1} ${ly1} Q ${(L.x1 + L.x2) / 2} ${Math.min(ly1, ly2) - 4} ${L.x2} ${ly2}`} />
      <path d={`M ${R.x1} ${ry1} Q ${(R.x1 + R.x2) / 2} ${Math.min(ry1, ry2) - 4} ${R.x2} ${ry2}`} />
    </g>
  );
};

const Eyes: React.FC<{ mood: Mood; iris: string; blink: number; female: boolean }> = ({ mood, iris, blink, female }) => {
  const ry = mood === "shocked" ? 27 : mood === "annoyed" ? 13 : mood === "smug" ? 15 : 23;
  const rx = 19;
  const cy = -546;
  const eye = (cx: number) => {
    if (mood === "dreamy" || (mood === "happy" && blink < 0.35)) {
      // kapalı, gülen göz (^^)
      return <path key={cx} d={`M ${cx - 16} ${cy + 2} Q ${cx} ${cy - 16} ${cx + 16} ${cy + 2}`} stroke={OUTLINE} strokeWidth={6} fill="none" strokeLinecap="round" />;
    }
    const h = Math.max(2, ry * blink);
    const id = `eye${cx}${Math.round(h)}`;
    return (
      <g key={cx}>
        <ellipse cx={cx} cy={cy} rx={rx} ry={h} fill="#ffffff" stroke={OUTLINE} strokeWidth={3} />
        {blink > 0.3 && (
          <g>
            <clipPath id={id}>
              <ellipse cx={cx} cy={cy} rx={rx} ry={h} />
            </clipPath>
            <g clipPath={`url(#${id})`}>
              <circle cx={cx + 2} cy={cy + 2} r={mood === "shocked" ? 12 : 16} fill={iris} />
              <circle cx={cx + 2} cy={cy + 9} r={mood === "shocked" ? 8 : 11} fill="#ffffff" opacity={0.22} />
              <circle cx={cx + 2} cy={cy + 2} r={mood === "shocked" ? 5 : 8} fill="#1b1220" />
              <circle cx={cx - 5} cy={cy - 7} r={6} fill="#ffffff" />
              <circle cx={cx + 8} cy={cy + 8} r={2.8} fill="#ffffff" opacity={0.9} />
            </g>
          </g>
        )}
        <path d={`M ${cx - 20} ${cy - h + 3} Q ${cx} ${cy - h - 6} ${cx + 20} ${cy - h + 3}`} stroke={OUTLINE} strokeWidth={female ? 6.5 : 5} fill="none" strokeLinecap="round" />
        {female && (
          <g stroke={OUTLINE} strokeWidth={3.5} strokeLinecap="round">
            <path d={`M ${cx + 18} ${cy - h + 4} l 8 -6`} />
            <path d={`M ${cx + 13} ${cy - h} l 5 -8`} />
          </g>
        )}
      </g>
    );
  };
  return (
    <g>
      {eye(-30)}
      {eye(30)}
    </g>
  );
};

const Mouth: React.FC<{ mood: Mood; open: number }> = ({ mood, open }) => {
  const y = -500;
  if (open > 0.08) {
    const ry = 3 + 13 * open;
    const rx = mood === "shocked" ? 12 : 15;
    return (
      <g>
        <ellipse cx={6} cy={y + ry / 3} rx={rx} ry={ry} fill="#7a2638" />
        <ellipse cx={6} cy={y + ry * 0.9} rx={rx * 0.6} ry={ry * 0.35} fill="#e86a7a" />
        {mood === "happy" || mood === "smug" ? <rect x={-5} y={y - ry * 0.6 + ry / 3} width={22} height={4} rx={2} fill="#fff" /> : null}
      </g>
    );
  }
  const stroke = { stroke: "#7a2638", strokeWidth: 5, fill: "none", strokeLinecap: "round" as const };
  switch (mood) {
    case "happy":
      return <path d={`M -10 ${y - 4} Q 6 ${y + 14} 22 ${y - 4} Z`} fill="#7a2638" />;
    case "dreamy":
      return <path d={`M -6 ${y} Q 6 ${y + 9} 18 ${y}`} {...stroke} />;
    case "smug":
      return <path d={`M -6 ${y + 2} Q 8 ${y + 6} 22 ${y - 8}`} {...stroke} />;
    case "shocked":
      return <ellipse cx={6} cy={y + 2} rx={9} ry={12} fill="#7a2638" />;
    case "sad":
      return <path d={`M -6 ${y + 6} Q 6 ${y - 4} 18 ${y + 6}`} {...stroke} />;
    case "angry":
      return <path d={`M -8 ${y + 4} Q 6 ${y - 4} 20 ${y + 4}`} {...stroke} />;
    case "annoyed":
      return <path d={`M -6 ${y + 2} L 18 ${y}`} {...stroke} />;
    case "embarrassed":
      return <path d={`M -8 ${y + 2} q 4 -5 8 0 q 4 5 8 0 q 4 -5 8 0`} {...stroke} />;
    case "curious":
      return <ellipse cx={6} cy={y + 2} rx={6} ry={5} fill="#7a2638" />;
    default:
      return <path d={`M -6 ${y} Q 6 ${y + 6} 18 ${y}`} {...stroke} />;
  }
};

const Emote: React.FC<{ mood: Mood; age: number }> = ({ mood, age }) => {
  if (age > 90 || age < 0) return null;
  const pop = Math.min(1, age / 8) * (age > 75 ? (90 - age) / 15 : 1);
  const s = 0.6 + 0.4 * Math.min(1, age / 8) + (age < 10 ? Math.sin(age / 2) * 0.1 : 0);
  let el: React.ReactNode = null;
  switch (mood) {
    case "shocked":
      el = (
        <g>
          <path d="M -6 -40 L 6 -40 L 3 0 L -3 0 Z" fill="#ff3b3b" />
          <circle cx={0} cy={12} r={6} fill="#ff3b3b" />
        </g>
      );
      break;
    case "embarrassed":
      el = <path d="M 0 -26 Q 16 0 0 10 Q -16 0 0 -26 Z" fill="#8fd3ff" stroke="#4aa8e0" strokeWidth={2} />;
      break;
    case "angry":
    case "annoyed":
      el = (
        <g stroke="#ff3b3b" strokeWidth={6} strokeLinecap="round" fill="none">
          <path d="M -18 -6 Q -6 -6 -6 -18" />
          <path d="M 18 -6 Q 6 -6 6 -18" />
          <path d="M -18 6 Q -6 6 -6 18" />
          <path d="M 18 6 Q 6 6 6 18" />
        </g>
      );
      break;
    case "dreamy":
      el = <path d="M 0 10 C -24 -8 -14 -28 0 -16 C 14 -28 24 -8 0 10 Z" fill="#ff6f91" />;
      break;
    case "curious":
      el = (
        <text x={0} y={10} textAnchor="middle" fontSize={44} fontWeight={800} fill="#ffb703" fontFamily="sans-serif">
          ?
        </text>
      );
      break;
    default:
      return null;
  }
  return (
    <g transform={`translate(78,-668) scale(${s})`} opacity={pop}>
      {el}
    </g>
  );
};

/* ───────────────────── kollar */
const Arm: React.FC<{ pts: [number, number][]; sleeve: string; skin: string; w: number }> = ({ pts, sleeve, skin, w }) => {
  const d = pts.map((p, i) => `${i ? "L" : "M"} ${p[0]} ${p[1]}`).join(" ");
  const hand = pts[pts.length - 1];
  return (
    <g>
      <path d={d} stroke={OUTLINE} strokeWidth={w + OW * 2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={d} stroke={sleeve} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx={hand[0]} cy={hand[1]} r={w * 0.58} fill={skin} stroke={OUTLINE} strokeWidth={OW} />
    </g>
  );
};

const rot = (p: [number, number], o: [number, number], deg: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  const dx = p[0] - o[0];
  const dy = p[1] - o[1];
  return [o[0] + dx * Math.cos(a) - dy * Math.sin(a), o[1] + dx * Math.sin(a) + dy * Math.cos(a)];
};

/* ───────────────────── ana bileşen */
export const Character: React.FC<Props> = (p) => {
  const d: CharacterDesign = CHARACTERS[p.id];
  const female = FEMALE.includes(p.id);
  const o = p.outfit === "party" ? d.party : d.day;
  const seed = p.id.length * 13 + p.id.charCodeAt(0);
  const f = p.frame;

  const walkPhase = p.walking ? Math.sin(f * 0.28) : 0;
  const bob = p.walking ? Math.abs(Math.sin(f * 0.28)) * -8 : Math.sin(f / 38 + seed) * 2.5;
  const breathe = 1 + Math.sin(f / 30 + seed) * 0.006;
  const shoulder = d.build === "athletic" ? 88 : d.build === "regular" ? 80 : 72;
  const hip = d.build === "athletic" ? 66 : 62;
  const seatDrop = p.seated ? 150 : 0;

  /* Görsel modu: kullanıcı PNG eklediyse */
  if (d.image) {
    const talkScale = 1 + p.talking * 0.01;
    return (
      <g transform={`scale(${(p.facing === "left" ? -1 : 1) * d.height},${d.height}) translate(0,${bob + seatDrop * 0.6})`}>
        <ellipse cx={0} cy={4} rx={110} ry={16} fill="#000" opacity={0.18} />
        <foreignObject x={-260} y={-700} width={520} height={700}>
          <div style={{ width: 520, height: 700, display: "flex", alignItems: "flex-end", justifyContent: "center", transform: `scaleY(${breathe * talkScale})`, transformOrigin: "bottom center" }}>
            <Img src={staticFile(`characters/${d.image}`)} style={{ maxHeight: 700, maxWidth: 520, objectFit: "contain" }} />
          </div>
        </foreignObject>
      </g>
    );
  }

  const legSwing = walkPhase * 20;
  const armSwing = walkPhase * 18;
  const sleeve = o.jacket ?? (("dress" in o && o.dress) ? d.skin : o.top);
  const skirt = !!(("skirt" in o && o.skirt) || ("dress" in o && o.dress));

  // Kollar
  const shL: [number, number] = [-shoulder + 8, -448];
  const shR: [number, number] = [shoulder - 8, -448];
  const backArm: [number, number][] = [shL, rot([-shoulder - 6, -345], shL, armSwing), rot([-shoulder - 4, -255], shL, armSwing)];
  let frontArm: [number, number][];
  let handItem: React.ReactNode = null;
  if (p.hold !== "none") {
    const elbow: [number, number] = [shoulder + 4, -350];
    const hand: [number, number] = p.hold === "books" ? [shoulder - 20, -360] : [shoulder + 34, -398];
    frontArm = [shR, elbow, hand];
    const item =
      p.hold === "coffee" ? <CoffeeCup scale={0.95} /> :
      p.hold === "phone" ? <Phone scale={1} /> :
      p.hold === "drink" ? <RedCup scale={0.95} /> :
      <Books scale={1} />;
    handItem = <g transform={`translate(${hand[0]},${hand[1] + (p.hold === "books" ? 26 : 22)})`}>{item}</g>;
  } else if (p.gesture) {
    const g = Math.sin(f / 9) * 10;
    frontArm = [shR, [shoulder + 26, -360], [shoulder + 70, -400 + g]];
  } else {
    frontArm = [shR, rot([shoulder + 6, -345], shR, -armSwing), rot([shoulder + 4, -255], shR, -armSwing)];
  }

  // Bacaklar
  const hipY = -270;
  const legW = d.build === "athletic" ? 36 : 32;
  const legColor = skirt ? d.skin : o.bottom;
  const legs = p.seated ? (
    <g>
      {[-22, 22].map((lx, i) => (
        <g key={lx}>
          <path d={`M ${lx} ${hipY + seatDrop} L ${lx + 110} ${hipY + seatDrop + 6} L ${lx + 112} ${-14}`} stroke={OUTLINE} strokeWidth={legW + OW * 2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d={`M ${lx} ${hipY + seatDrop} L ${lx + 110} ${hipY + seatDrop + 6} L ${lx + 112} ${-14}`} stroke={i ? legColor : shadeOf(legColor, 0.9)} strokeWidth={legW} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <ellipse cx={lx + 124} cy={-12} rx={31} ry={16} fill={o.shoes} stroke={OUTLINE} strokeWidth={OW} />
        </g>
      ))}
    </g>
  ) : (
    <g>
      {[-24, 24].map((lx, i) => {
        const a = i === 0 ? legSwing : -legSwing;
        const knee = rot([lx, -140], [lx, hipY], a);
        const foot = rot([lx, -22], [lx, hipY], a);
        return (
          <g key={lx}>
            <path d={`M ${lx} ${hipY} L ${knee[0]} ${knee[1]} L ${foot[0]} ${foot[1]}`} stroke={OUTLINE} strokeWidth={legW + OW * 2} strokeLinecap="round" fill="none" />
            <path d={`M ${lx} ${hipY} L ${knee[0]} ${knee[1]} L ${foot[0]} ${foot[1]}`} stroke={i === 0 ? shadeOf(legColor, 0.9) : legColor} strokeWidth={legW} strokeLinecap="round" fill="none" />
            <ellipse cx={foot[0] + 10} cy={foot[1] + 8} rx={31} ry={16} fill={o.shoes} stroke={OUTLINE} strokeWidth={OW} />
          </g>
        );
      })}
    </g>
  );

  const torsoPath = `M ${-shoulder + 6} -462 Q ${-shoulder - 14} -456 ${-shoulder - 4} -404 Q ${-hip - 6} -300 ${-hip} -272 Q 0 -258 ${hip} -272 Q ${hip + 6} -300 ${shoulder + 4} -404 Q ${shoulder + 14} -456 ${shoulder - 6} -462 Q 0 -478 ${-shoulder + 6} -462 Z`;
  const dress = !!("dress" in o && o.dress);

  const blink = blinkAmount(f, seed);
  const sway = p.walking ? walkPhase * 6 : Math.sin(f / 45 + seed) * 2;

  return (
    <g transform={`scale(${(p.facing === "left" ? -1 : 1) * d.height},${d.height})`}>
      {/* gölge */}
      <ellipse cx={p.seated ? 60 : 0} cy={4} rx={p.seated ? 150 : 95} ry={14} fill="#000" opacity={0.18} />
      {legs}
      <g transform={`translate(0,${bob + seatDrop}) scale(1,${breathe})`} style={{ transformOrigin: "0 -270px" }}>
        <g transform={headT}>
          <HairBack style={d.hairStyle} c={d.hair} shade={d.hairShade} sway={sway} />
        </g>
        <Arm pts={backArm} sleeve={shadeOf(sleeve)} skin={d.skin} w={26} />
        {/* gövde */}
        <path d={torsoPath} fill={o.jacket ?? o.top} stroke={OUTLINE} strokeWidth={OW} strokeLinejoin="round" />
        {o.jacket && (
          <g>
            <path d="M -26 -464 L 26 -464 L 14 -270 L -14 -270 Z" fill={o.top} stroke={OUTLINE} strokeWidth={3} strokeLinejoin="round" />
            <path d="M -26 -462 L -6 -400 L -38 -420 Z" fill={shadeOf(o.jacket)} />
            <path d="M 26 -462 L 6 -400 L 38 -420 Z" fill={shadeOf(o.jacket)} />
            <path d="M -40 -300 L -20 -300" stroke="#888" strokeWidth={3} />
          </g>
        )}
        {!o.jacket && o.topDetail && !dress && <rect x={-hip - 2} y={-292} width={(hip + 2) * 2} height={22} rx={6} fill={o.topDetail} />}
        {dress && (
          <g>
            <path d={`M ${-hip} -280 L ${-hip - 44} -150 Q 0 -136 ${hip + 44} -150 L ${hip} -280 Z`} fill={o.bottom} stroke={OUTLINE} strokeWidth={OW} strokeLinejoin="round" />
            <path d={`M ${-shoulder + 20} -455 L ${-shoulder + 26} -480 M ${shoulder - 20} -455 L ${shoulder - 26} -480`} stroke={o.top} strokeWidth={6} />
            <path d={`M ${-shoulder + 6} -455 Q 0 -420 ${shoulder - 6} -455`} fill={d.skin} />
          </g>
        )}
        {skirt && !dress && <path d={`M ${-hip} -282 L ${-hip - 30} -186 Q 0 -176 ${hip + 30} -186 L ${hip} -282 Z`} fill={o.bottom} stroke={OUTLINE} strokeWidth={OW} strokeLinejoin="round" />}
        {!skirt && <path d={`M ${-hip} -282 L ${hip} -282 L ${hip} -262 L ${-hip} -262 Z`} fill={shadeOf(o.bottom)} />}
        {/* boyun + kafa */}
        <rect x={-17} y={-482} width={34} height={34} fill={shadeOf(d.skin, 0.93)} stroke={OUTLINE} strokeWidth={3} />
        {"turtleneck" in o && o.turtleneck && <rect x={-21} y={-482} width={42} height={36} rx={10} fill={o.top} />}
        <g transform={headT}>
        <ellipse cx={-76} cy={-540} rx={11} ry={15} fill={d.skin} stroke={OUTLINE} strokeWidth={OW} />
        <path d="M 0 -638 C 56 -638 84 -596 82 -548 C 80 -494 46 -458 0 -458 C -46 -458 -80 -494 -82 -548 C -84 -596 -56 -638 0 -638 Z" fill={d.skin} stroke={OUTLINE} strokeWidth={OW} />
        <ellipse cx={-30} cy={-610} rx={30} ry={14} fill="#ffffff" opacity={0.18} />
        <g transform="translate(6,0)">
          <g opacity={p.mood === "embarrassed" ? 0.8 : (["happy", "dreamy"] as Mood[]).includes(p.mood) ? 0.6 : 0.32}>
            <ellipse cx={-46} cy={-508} rx={17} ry={10} fill="#ff8fa3" />
            <ellipse cx={52} cy={-508} rx={17} ry={10} fill="#ff8fa3" />
          </g>
          <Eyes mood={p.mood} iris={d.eyes} blink={blink} female={female} />
          <Brows mood={p.mood} c={shadeOf(d.hairShade, 0.9)} />
          <ellipse cx={4} cy={-522} rx={3.5} ry={2.5} fill={shadeOf(d.skin, 0.78)} />
          <g transform="translate(6,-500) scale(0.78) translate(-6,500)">
            <Mouth mood={p.mood} open={p.talking} />
          </g>
        </g>
        <HairFront style={d.hairStyle} c={d.hair} shade={d.hairShade} />
        </g>
        {/* ön kol + eşya */}
        <Arm pts={frontArm} sleeve={sleeve} skin={d.skin} w={26} />
        {handItem}
        <g transform={headT}>
          <Emote mood={p.mood} age={f - p.moodSince} />
        </g>
      </g>
    </g>
  );
};

/** Basit renk koyulaştırma */
export function shadeOf(hex: string, k = 0.82): string {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  const r = Math.round(((n >> 16) & 255) * k);
  const g = Math.round(((n >> 8) & 255) * k);
  const b = Math.round((n & 255) * k);
  return `rgb(${r},${g},${b})`;
}
