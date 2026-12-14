// Seslendirme hattı (sinematik sürüm):
//   assets/vo_raw/<çekim>_<n>.(mp3|wav|m4a) → kırpılmış, seviyesi eşitlenmiş public/audio/vo/<çekim>_<n>.wav
//   + gerçek süreler → src/film/voTimingData.ts (video replik zamanlarını buna göre ayarlar)
// Gereken: ffmpeg + ffprobe. Çalıştır: npm run film:vo
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { SHOTS } from "../src/film/shots";

const RAW = "assets/vo_raw";
const OUT = "public/audio/vo";
fs.mkdirSync(OUT, { recursive: true });

const TRIM =
  "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.04,areverse," +
  "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse";
// Diyalog: temiz, hafif sıkıştırma. İç ses: daha yakın + çok hafif oda yankısı.
const DIALOG = `${TRIM},highpass=f=75,acompressor=threshold=-20dB:ratio=3:attack=8:release=180,loudnorm=I=-16:TP=-1.5:LRA=7`;
const INNER = `${TRIM},highpass=f=90,acompressor=threshold=-22dB:ratio=3.5,aecho=0.8:0.5:28|46:0.18|0.1,loudnorm=I=-17:TP=-1.5:LRA=6`;
// Telefon (anne görüntülü arama): bant daraltılmış.
const PHONE = `${TRIM},highpass=f=300,lowpass=f=3400,acompressor=threshold=-20dB:ratio=5,loudnorm=I=-17:TP=-1.5:LRA=5`;

const find = (key: string) => [".mp3", ".wav", ".m4a", ".ogg"].map((e) => path.join(RAW, key + e)).find((p) => fs.existsSync(p));
const dur = (f: string) => Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString().trim());

const durs: Record<string, number> = {};
let done = 0;
let missing = 0;
for (const s of SHOTS) {
  (s.lines ?? []).forEach((l, i) => {
    const key = `${s.id}_${i + 1}`;
    const src = find(key);
    if (!src) return void missing++;
    const dst = path.join(OUT, `${key}.wav`);
    const chain = l.vo ? INNER : l.who === "mom" ? PHONE : DIALOG;
    execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-i", src, "-af", `${chain},aresample=48000`, "-ac", "1", dst]);
    durs[key] = Math.round(dur(dst) * 100) / 100;
    done++;
  });
}
fs.writeFileSync(
  "src/film/voTimingData.ts",
  `// OTOMATİK ÜRETİLİR — scripts/film-vo.ts. Elle düzenleme.\n// Anahtar: "<çekimId>_<replikNo>" → gerçek kayıt süresi (sn)\nexport const VO_DURS: Record<string, number> = ${JSON.stringify(durs, null, 2)};\n`,
);
console.log(`✓ ${done} replik işlendi, ${missing} replik kaydı yok (altyazıyla sessiz gösterilecek).`);
