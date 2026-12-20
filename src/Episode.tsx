import React from "react";
import { AbsoluteFill, Audio, interpolate, Series, Sequence, staticFile } from "remotion";
import { EPISODE_01 } from "./data/episode01";
import { SceneDef } from "./data/types";
import { SceneView, sceneDuration } from "./scenes/SceneView";
import { buildTimeline, VO_LEAD } from "./lib/timeline";
import { EndCard, END_FRAMES, TitleCard, TITLE_FRAMES } from "./scenes/Cards";

export const episodeLayout = (eps: SceneDef[] = EPISODE_01) => {
  let t = TITLE_FRAMES;
  const scenes = eps.map((s) => {
    const d = sceneDuration(s);
    const item = { scene: s, from: t, dur: d };
    t += d;
    return item;
  });
  return { scenes, total: t + END_FRAMES };
};

/** Konuşma aralıkları (bölüm karesi). Müzik bu aralıklarda kısılır. */
const speechSpans = (scenes: ReturnType<typeof episodeLayout>["scenes"]) => {
  const out: [number, number][] = [];
  for (const s of scenes) {
    for (const b of buildTimeline(s.scene).beats) {
      if (b.vo) out.push([s.from + b.start + VO_LEAD, s.from + b.start + VO_LEAD + b.vo.frames]);
    }
  }
  return out;
};

const MUSIC_VOL = 0.3;
const DUCK_VOL = 0.11;
const DUCK_RAMP = 10;

const duckAt = (spans: [number, number][], g: number) => {
  // 0 = tam müzik, 1 = tamamen kısılmış
  let k = 0;
  for (const [a, b] of spans) {
    if (g < a - DUCK_RAMP || g > b + DUCK_RAMP * 2) continue;
    const v = g < a ? 1 - (a - g) / DUCK_RAMP : g > b ? 1 - (g - b) / (DUCK_RAMP * 2) : 1;
    if (v > k) k = v;
  }
  return k;
};

const Music: React.FC<{ id: string; dur: number; from: number; spans: [number, number][] }> = ({ id, dur, from, spans }) => (
  <Audio
    src={staticFile(`audio/music-${id}.wav`)}
    loop
    volume={(f) => {
      const env = interpolate(f, [0, 45, dur - 45, dur], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const k = duckAt(spans, from + f);
      return env * (MUSIC_VOL + (DUCK_VOL - MUSIC_VOL) * k);
    }}
  />
);

export type EpisodeProps = { scenes?: SceneDef[]; subtitle?: string; next?: string; /** false: müziksiz (Shorts için ayrı müzik eklenir) */ music?: boolean };

export const Episode: React.FC<EpisodeProps> = ({ scenes: eps = EPISODE_01, subtitle, next, music = true }) => {
  const { scenes, total } = episodeLayout(eps);
  const spans = React.useMemo(() => speechSpans(scenes), [scenes.length]);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Series>
        <Series.Sequence durationInFrames={TITLE_FRAMES}>
          <TitleCard subtitle={subtitle} />
        </Series.Sequence>
        {scenes.map(({ scene, dur }) => (
          <Series.Sequence key={scene.id} durationInFrames={dur}>
            <SceneView scene={scene} />
          </Series.Sequence>
        ))}
        <Series.Sequence durationInFrames={END_FRAMES}>
          <EndCard next={next} />
        </Series.Sequence>
      </Series>
      {/* Müzik: aynı türdeki ardışık sahneleri tek parça olarak çal */}
      {music && (() => {
        const blocks: { id: string; from: number; dur: number }[] = [{ id: "campus", from: 0, dur: TITLE_FRAMES }];
        for (const s of scenes) {
          const last = blocks[blocks.length - 1];
          if (last.id === s.scene.music) last.dur += s.dur;
          else blocks.push({ id: s.scene.music, from: s.from, dur: s.dur });
        }
        blocks.push({ id: "campus", from: total - END_FRAMES, dur: END_FRAMES });
        return blocks.map((b, i) => (
          <Sequence key={i} from={b.from} durationInFrames={b.dur}>
            <Music id={b.id} dur={b.dur} from={b.from} spans={spans} />
          </Sequence>
        ));
      })()}
    </AbsoluteFill>
  );
};
