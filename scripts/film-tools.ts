// Sinematik sürüm araçları:
//   npx tsx scripts/film-tools.ts prompts   → PROMPTS.md (görsel üretim rehberi)
//   npx tsx scripts/film-tools.ts vo        → SESLENDIRME.md (kayıt rehberi)
//   npx tsx scripts/film-tools.ts check     → doğrulama + eksik dosya listesi
import fs from "node:fs";
import { CHARACTER_BIBLE, IMAGES, STYLE } from "../src/film/images";
import { SCENES, SHOTS } from "../src/film/shots";
import { buildFilm } from "../src/film/timing";
import { FPS } from "../src/lib/fps";

const cmd = process.argv[2];
const mmss = (f: number) => {
  const s = Math.round(f / FPS);
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};

if (cmd === "prompts") {
  const out: string[] = [];
  out.push("# THE WRONG CAR — Bölüm 1 · Görsel Üretim Rehberi\n");
  out.push("> Bu dosya `src/film/images.ts`'ten otomatik üretilir (`npm run film:prompts`).\n");
  out.push("## Nasıl kullanılır\n");
  out.push("1. Her görseli kullandığın yapay zekâ görsel aracında **16:9 yatay** ve mümkün olan en yüksek çözünürlükte (ideal 1920×1080 veya üstü) üret.");
  out.push("2. Karakter içeren görsellerde ilgili **referans görseli** (`references/nina.jpg`, `harry.jpg`, `emma.jpg`, `olivia.jpg`, `car.jpg`) araca ekle; yüzlerin ve kıyafetlerin tutarlı kalması için bu çok önemli.");
  out.push("3. Prompt'un sonuna aşağıdaki **STİL BLOĞU**'nu ve görseldeki karakterlerin **KARAKTER TARİFİ**'ni ekle (her görselin altında hazır birleştirilmiş hali var, direkt kopyala).");
  out.push("4. Dosyayı tam olarak belirtilen adla kaydet ve `public/film/` klasörüne koy (ör. `public/film/s3_spill.jpg`). `.jpg`, `.png`, `.webp` olabilir.");
  out.push("5. (İsteğe bağlı) Görseli bir görselden-videoya aracında 5–10 sn'lik klibe çevirirsen aynı adla `public/film/clips/` içine `.mp4` olarak koy; video o çekimde fotoğraf yerine klibi kullanır.\n");
  out.push("**Görsellerde yazı, logo, altyazı olmasın.** Telefon ekranları, mesajlar ve bildirimler videoda kodla ekleniyor.\n");
  out.push("## Stil bloğu\n");
  out.push("```\n" + STYLE + "\n```\n");
  out.push("## Karakter tarifleri\n");
  for (const [k, v] of Object.entries(CHARACTER_BIBLE)) out.push(`- **${k}** — ${v}`);
  out.push("");
  for (const sc of SCENES) {
    const imgs = IMAGES.filter((i) => i.scene === sc.n);
    out.push(`## Sahne ${sc.n} — ${sc.title} (${sc.location}, ${sc.time}) · ${imgs.length} görsel\n`);
    for (const im of imgs) {
      const uses = SHOTS.filter((s) => s.img === im.id).length;
      out.push(`### \`${im.id}.jpg\` — ${im.tr}`);
      out.push(`Referans: ${im.chars.length ? im.chars.map((c) => `\`references/${c}.jpg\``).join(", ") : "—"} · Videoda ${uses} çekimde kullanılıyor\n`);
      const full = [im.prompt, ...im.chars.map((c) => CHARACTER_BIBLE[c]), STYLE].join(" ");
      out.push("```\n" + full + "\n```\n");
    }
  }
  fs.writeFileSync("PROMPTS.md", out.join("\n"));
  console.log(`PROMPTS.md yazıldı (${IMAGES.length} görsel).`);
}

if (cmd === "vo") {
  const tl = buildFilm();
  const out: string[] = [];
  const NAMES: Record<string, string> = { nina: "NINA", harry: "HARRY", emma: "EMMA", olivia: "OLIVIA", mom: "ANNE", jake: "JAKE", student: "ÖĞRENCİ", girl1: "KIZ 1", girl2: "KIZ 2" };
  const count: Record<string, number> = {};
  for (const s of SHOTS) for (const l of s.lines ?? []) count[l.who] = (count[l.who] ?? 0) + 1;
  out.push("# THE WRONG CAR — Bölüm 1 · Seslendirme Kayıt Rehberi\n");
  out.push("> Bu dosya `src/film/shots.ts`'ten otomatik üretilir (`npm run film:vo-sheet`).\n");
  out.push("Her replik **ayrı bir dosya** olarak kaydedilir ve `assets/vo_raw/` klasörüne konur. Dosya adı tablodaki gibidir (ör. `S3_05_1.mp3`).");
  out.push("Baştaki/sondaki sessizlik otomatik kırpılır, ses seviyesi eşitlenir; `npm run film:vo` çalıştırınca video replik sürelerini kayda göre ayarlar.");
  out.push("Kaydedilmeyen replikler altyazıyla sessiz gösterilir, yani kısmi kayıtla da render alınabilir.\n");
  out.push("**İç ses** replikleri (Nina'nın düşünceleri) daha yakın, fısıltıya yakın ve samimi okunmalı.\n");
  out.push("## Konuşanlar\n");
  for (const [k, v] of Object.entries(count)) out.push(`- **${NAMES[k]}** — ${v} replik`);
  out.push("");
  let sc = 0;
  for (const s of tl.shots) {
    if (!s.lines.length) continue;
    if (s.shot.scene !== sc) {
      sc = s.shot.scene;
      const m = SCENES.find((x) => x.n === sc)!;
      out.push(`\n## Sahne ${sc} — ${m.title}\n`);
      out.push("| Dosya | Konuşan | Replik | Ton | Videoda |");
      out.push("|---|---|---|---|---:|");
    }
    s.lines.forEach((l) => {
      out.push(`| \`${l.key}.mp3\` | **${NAMES[l.who]}**${l.vo ? " (iç ses)" : ""} | ${l.text.replace(/\|/g, "/")} | ${l.tone ?? ""} | ${mmss(s.from + l.start)} |`);
    });
  }
  fs.writeFileSync("SESLENDIRME.md", out.join("\n") + "\n");
  console.log("SESLENDIRME.md yazıldı.");
}

if (cmd === "check") {
  let bad = 0;
  const ids = new Set(IMAGES.map((i) => i.id));
  for (const s of SHOTS) if (!ids.has(s.img)) { console.log(`✗ ${s.id}: katalogda olmayan görsel ${s.img}`); bad++; }
  for (const i of IMAGES) if (!SHOTS.some((s) => s.img === i.id)) console.log(`! ${i.id}: hiçbir çekimde kullanılmıyor`);
  const have = [..."public/film public/film/clips".split(" ").flatMap((d) => (fs.existsSync(d) ? fs.readdirSync(d) : [])).map((f) => f.replace(/\.[^.]+$/, ""))];
  const missing = IMAGES.filter((i) => !have.includes(i.id));
  const tl = buildFilm();
  console.log(`Çekim: ${SHOTS.length} · Görsel: ${IMAGES.length} (hazır ${IMAGES.length - missing.length}, eksik ${missing.length}) · Süre: ${mmss(tl.total)}`);
  if (missing.length) console.log("Eksik görseller:\n" + missing.map((m) => `  - public/film/${m.id}.jpg — ${m.tr}`).join("\n"));
  const lines = SHOTS.flatMap((s) => (s.lines ?? []).map((_, i) => `${s.id}_${i + 1}`));
  const vo = fs.existsSync("assets/vo_raw") ? fs.readdirSync("assets/vo_raw").map((f) => f.replace(/\.[^.]+$/, "")) : [];
  console.log(`Seslendirme: ${lines.length} replik, kayıtlı ${lines.filter((l) => vo.includes(l)).length}`);
  process.exit(bad ? 1 : 0);
}
