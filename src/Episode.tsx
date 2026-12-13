import React from "react";
import { AbsoluteFill, Audio, interpolate, Series, Sequence, staticFile } from "remotion";
import { EPISODE_01 } from "./data/episode01";
import { SceneView, sceneDuration } from "./scenes/SceneView";
import { EndCard, END_FRAMES, TitleCard, TITLE_FRAMES } from "./scenes/Cards";

export const episodeLayout = () => {
  let t = TITLE_FRAMES;
  const scenes = EPISODE_01.map((s) => {
    const d = sceneDuration(s);
    const item = { scene: s, from: t, dur: d };
    t += d;
    return item;
  });
  return { scenes, total: t + END_FRAMES };
};

const Music: React.FC<{ id: string; dur: number }> = ({ id, dur }) => (
  <Audio
    src={staticFile(`audio/music-${id}.wav`)}
    loop
    volume={(f) => interpolate(f, [0, 45, dur - 45, dur], [0, 0.32, 0.32, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
  />
);

export const Episode: React.FC = () => {
  const { scenes, total } = episodeLayout();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Series>
        <Series.Sequence durationInFrames={TITLE_FRAMES}>
          <TitleCard />
        </Series.Sequence>
        {scenes.map(({ scene, dur }) => (
          <Series.Sequence key={scene.id} durationInFrames={dur}>
            <SceneView scene={scene} />
          </Series.Sequence>
        ))}
        <Series.Sequence durationInFrames={END_FRAMES}>
          <EndCard />
        </Series.Sequence>
      </Series>
      {/* Müzik: aynı türdeki ardışık sahneleri tek parça olarak çal */}
      {(() => {
        const blocks: { id: string; from: number; dur: number }[] = [{ id: "campus", from: 0, dur: TITLE_FRAMES }];
        for (const s of scenes) {
          const last = blocks[blocks.length - 1];
          if (last.id === s.scene.music) last.dur += s.dur;
          else blocks.push({ id: s.scene.music, from: s.from, dur: s.dur });
        }
        blocks.push({ id: "campus", from: total - END_FRAMES, dur: END_FRAMES });
        return blocks.map((b, i) => (
          <Sequence key={i} from={b.from} durationInFrames={b.dur}>
            <Music id={b.id} dur={b.dur} />
          </Sequence>
        ));
      })()}
    </AbsoluteFill>
  );
};
