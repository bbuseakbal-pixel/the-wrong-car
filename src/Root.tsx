import React from "react";
import { Composition, Still } from "remotion";
import { Episode, episodeLayout } from "./Episode";
import { EPISODE_01 } from "./data/episode01";
import { SceneView, sceneDuration } from "./scenes/SceneView";
import { EndCard, END_FRAMES, Thumbnail, TitleCard, TITLE_FRAMES } from "./scenes/Cards";
import { FPS, H, W } from "./lib/theme";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Episode01" component={Episode} durationInFrames={episodeLayout().total} fps={FPS} width={W} height={H} />
    <Composition id="Title" component={TitleCard} durationInFrames={TITLE_FRAMES} fps={FPS} width={W} height={H} />
    {EPISODE_01.map((s) => (
      <Composition
        key={s.id}
        id={`Sahne${s.number}`}
        component={SceneView}
        defaultProps={{ scene: s }}
        durationInFrames={sceneDuration(s)}
        fps={FPS}
        width={W}
        height={H}
      />
    ))}
    <Composition id="End" component={EndCard} durationInFrames={END_FRAMES} fps={FPS} width={W} height={H} />
    <Still id="Thumbnail" component={Thumbnail} width={W} height={H} />
  </>
);
