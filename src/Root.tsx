import React from "react";
import { Composition, Still } from "remotion";
import { Episode, episodeLayout } from "./Episode";
import { EPISODE_01 } from "./data/episode01";
import { EPISODE_02 } from "./data/episode02";
import { SceneView, sceneDuration } from "./scenes/SceneView";
import { EndCard, END_FRAMES, Thumbnail, TitleCard, TITLE_FRAMES } from "./scenes/Cards";
import { FPS, H, W } from "./lib/theme";
import { ChannelBanner, ChannelLogo, Episode1Cover, Episode2Cover, ShortOverlay } from "./scenes/Branding";
import { Film, FilmThumbnail, filmDuration } from "./film/Film";

export const RemotionRoot: React.FC = () => (
  <>
    {/* ── Sinematik (fotogerçekçi) sürüm */}
    <Composition id="Film01" component={Film} durationInFrames={filmDuration()} fps={FPS} width={W} height={H} />
    <Still id="FilmKapak" component={FilmThumbnail} width={W} height={H} />
    {/* ── Çizgi film sürümü */}
    <Composition id="Episode01" component={Episode} durationInFrames={episodeLayout().total} fps={FPS} width={W} height={H} />
    {/* ── Bölüm 2 (yumuşak çizgi film stili) */}
    <Composition
      id="Episode02"
      component={Episode}
      defaultProps={{ scenes: EPISODE_02, subtitle: "Bölüm 2 · Kahve Borcu", next: "Fotoğrafı Kim Çekti?" }}
      durationInFrames={episodeLayout(EPISODE_02).total}
      fps={FPS}
      width={W}
      height={H}
    />
    {EPISODE_02.map((s) => (
      <Composition key={s.id} id={`B2Sahne${s.number}`} component={SceneView} defaultProps={{ scene: s }} durationInFrames={sceneDuration(s)} fps={FPS} width={W} height={H} />
    ))}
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
    {/* ── YouTube kanal görselleri */}
    <Still id="KanalLogo" component={ChannelLogo} width={800} height={800} />
    <Still id="Bolum1Kapak" component={Episode1Cover} width={W} height={H} />
    <Still id="ShortCerceve" component={ShortOverlay} width={1080} height={1920} defaultProps={{ hook: "Kahvemi yanlış", accent: "arabaya döktüm! 😱", ep: "Bölüm 1", cta: "Sahibi kampüsün en kibirli çocuğu çıktı…" }} />
    <Still id="Bolum2Kapak" component={Episode2Cover} width={W} height={H} />
    <Still id="KanalBanner" component={ChannelBanner} width={2560} height={1440} />
  </>
);
