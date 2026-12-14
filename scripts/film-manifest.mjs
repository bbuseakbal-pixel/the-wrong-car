// public/film ve public/audio/vo klasörlerini tarar → src/film/manifest.ts
// Hangi görsel/klip/seslendirme hazır, render bunu bilir (eksikler yer tutucu ile gösterilir).
import fs from "node:fs";
const list = (dir, re) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => re.test(f)) : []);
const images = {};
for (const f of list("public/film", /\.(jpe?g|png|webp)$/i)) images[f.replace(/\.[^.]+$/, "")] = `film/${f}`;
const clips = {};
for (const f of list("public/film/clips", /\.(mp4|webm|mov)$/i)) clips[f.replace(/\.[^.]+$/, "")] = `film/clips/${f}`;
const vo = {};
for (const f of list("public/audio/vo", /\.(wav|mp3)$/i)) vo[f.replace(/\.[^.]+$/, "")] = `audio/vo/${f}`;
fs.writeFileSync(
  "src/film/manifest.ts",
  `// OTOMATİK ÜRETİLİR — scripts/film-manifest.mjs (npm run film:manifest)\n` +
    `export const IMAGE_FILES: Record<string, string> = ${JSON.stringify(images, null, 2)};\n` +
    `export const CLIP_FILES: Record<string, string> = ${JSON.stringify(clips, null, 2)};\n` +
    `export const VO_FILES: Record<string, string> = ${JSON.stringify(vo, null, 2)};\n`,
);
console.log(`manifest: ${Object.keys(images).length} görsel, ${Object.keys(clips).length} klip, ${Object.keys(vo).length} seslendirme`);
