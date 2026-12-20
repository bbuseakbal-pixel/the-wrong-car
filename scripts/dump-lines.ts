// Bölüm replik zaman çizelgesi (saniye): Shorts kesimleri için.
import { episodeLayout } from "../src/Episode";
import { EPISODE_02 } from "../src/data/episode02";
import { buildTimeline } from "../src/lib/timeline";
import { FPS } from "../src/lib/theme";
const L = episodeLayout(process.argv[2] === "2" ? EPISODE_02 : undefined);
for (const s of L.scenes) {
  const tl = buildTimeline(s.scene);
  console.log(`## ${s.scene.id} ${s.scene.title ?? ""} @${(s.from / FPS).toFixed(1)}-${((s.from + s.dur) / FPS).toFixed(1)}`);
  for (const b of tl.beats) {
    const bb: any = b.beat;
    if (bb.text) console.log(((s.from + b.start) / FPS).toFixed(1), ((s.from + b.end) / FPS).toFixed(1), bb.who ?? bb.k, "|", bb.text);
  }
}
