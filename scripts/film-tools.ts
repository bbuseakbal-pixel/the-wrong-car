// Sinematik sürüm araçları:
//   npx tsx scripts/film-tools.ts prompts   → PROMPTS.md (görsel üretim rehberi)
//   npx tsx scripts/film-tools.ts vo        → SESLENDIRME.md (kayıt rehberi)
//   npx tsx scripts/film-tools.ts check     → doğrulama + eksik dosya listesi
import fs from "node:fs";
import { CHARACTER_BIBLE, IMAGES, STYLE } from "../src/film/images";
import { CLIPS, TONE_EN } from "../src/film/clips";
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

if (cmd === "video") {
  const CAM: Record<string, string> = {
    in: "slow push-in",
    slowin: "very slow, subtle push-in",
    out: "slow pull-back revealing the scene",
    left: "slow lateral dolly to the left",
    right: "slow lateral dolly to the right",
    up: "slow tilt up",
    down: "slow tilt down",
    punch: "quick comedic snap zoom-in",
    still: "static camera with subtle handheld movement",
  };
  const WHO: Record<string, string> = {
    nina: "NINA",
    harry: "HARRY",
    emma: "EMMA",
    olivia: "OLIVIA",
    mom: "the mother",
    jake: "JAKE (tall young man in a blue hoodie)",
    student: "the young man in the green sweater",
    girl1: "the young woman with the curly bun",
    girl2: "the young woman with the ponytail",
  };
  const AMB: Record<number, string> = {
    1: "morning campus ambience, birds, distant chatter, footsteps",
    2: "busy cafeteria ambience, chatter, cutlery",
    3: "quiet parking lot at sunset, distant cars, light breeze",
    4: "café terrace ambience, cups, light street noise",
    5: "school hallway ambience, lockers, footsteps, chatter",
    6: "quiet dorm room in the evening",
    7: "house party ambience, muffled music in the background, crowd chatter",
    8: "quiet night street, crickets, distant muffled party music",
  };
  const REF: Record<string, string> = { nina: "references/nina.jpg", harry: "references/harry.jpg", emma: "references/emma.jpg", olivia: "references/olivia.jpg", car: "references/car.jpg" };
  const out: string[] = [];
  out.push("# THE WRONG CAR — Bölüm 1 · Flow Video Prompt'ları (Ingredients to Video)\n");
  out.push("> Bu dosya otomatik üretilir (`npm run film:video-prompts`). Kaynak: `src/film/shots.ts` + `src/film/images.ts`.\n");
  out.push(`Toplam **${CLIPS.length} klip** (her biri en fazla 8 sn). Konuşmalar klibin içinde, **Türkçe** olarak Flow tarafından seslendirilir.\n`);
  out.push("## Flow'da her klip için\n");
  out.push("1. **Ingredients to Video** modunu seç, 16:9, 8 sn, 1080p.");
  out.push("2. Klibin altındaki **Ingredients** satırındaki referans görselleri ekle (en fazla 3).");
  out.push("3. Kod kutusundaki prompt'u **aynen** yapıştır, üret.");
  out.push("4. Beğendiğin sonucu klip adıyla indir (ör. `S3_05.mp4`) ve `public/film/clips/` klasörüne yükle.\n");
  out.push("Sırayla gitmen gerekmez; eksik klipler videoda yer tutucuyla gösterilir. Altyazı, müzik, telefon ekranları, başlıklar ve geçişler montajda eklenir; **klipte yazı olmamalı**.\n");
  out.push("## Flow uyarı verip üretmezse\n");
  out.push("Sırayla dene:");
  out.push("1. **Tekrar üret.** Filtre bazen rastgele takılır; aynı prompt ikinci denemede geçebilir.");
  out.push("2. **Diyalog satırını sil**, sadece görüntüyü üret. O replik montajda altyazıyla gösterilir.");
  out.push("3. **Ingredient'ı değiştir.** Gerçek fotoğrafa çok benzeyen yüzler \"tanınmış kişi\" filtresine takılabilir. Flow'da karakterin yeni bir referansını üret: *\"same person, full body, plain light-gray studio background\"*.");
  out.push("4. **Style satırını sil** ve prompt'u kısalt.");
  out.push("5. Olmazsa **klip adını ve uyarı metnini bana yaz**, o prompt'u yeniden yazarım.\n");
  out.push("Prompt'larda yaş, marka adı, alkol, şiddet çağrışımlı kelime **yok**; bunları eklememeye dikkat et (ör. \"19 years old\", \"girl\", \"teen\", \"Range Rover\", \"beer\").\n");
  let sc = 0;
  for (const c of CLIPS) {
    if (c.scene !== sc) {
      sc = c.scene;
      const m = SCENES.find((x) => x.n === sc)!;
      const n = CLIPS.filter((x) => x.scene === sc).length;
      out.push(`\n## Sahne ${sc} — ${m.title} (${m.location}, ${m.time}) · ${n} klip\n`);
    }
    const im = IMAGES.find((i) => i.id === c.img)!;
    const vis = new Set<string>(im.chars);
    const ing = im.chars.slice(0, 3);
    const names = ing.filter((x) => x !== "car").map((x) => `${WHO[x]} is the person in the ${x} reference image.`);
    if (ing.includes("car")) names.push("THE CAR is the black SUV in the car reference image.");
    const dlg = (c.lines ?? []).map((l) => {
      const tone = l.tone ? TONE_EN[l.tone] ?? l.tone : "natural";
      if (l.vo) return `Voice-over, NINA's inner thoughts (her lips do not move), in Turkish, ${tone}: "${l.text}"`;
      const onScreen = vis.has(l.who) || !["nina", "harry", "emma", "olivia"].includes(l.who);
      return `${WHO[l.who]} ${onScreen ? "says" : "speaks off-screen"} in Turkish, ${tone}: "${l.text}"`;
    });
    const prompt = [
      `Shot: ${im.prompt}`,
      names.length ? `Characters: ${names.join(" ")}` : "",
      `Camera: ${CAM[c.move ?? "still"]}.`,
      dlg.length ? `Dialogue (Turkish, natural lip-sync):\n${dlg.join("\n")}` : "No dialogue.",
      `Audio: ${AMB[c.scene]}. No background music.`,
      "Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.",
    ]
      .filter(Boolean)
      .join("\n");
    out.push(`### \`${c.clipId}.mp4\`${c.parts > 1 ? ` (parça ${c.part + 1}/${c.parts})` : ""} — ${im.tr}`);
    out.push(`Ingredients: ${ing.length ? ing.map((x) => `\`${REF[x]}\``).join(" + ") : "— (referanssız)"}${(c.lines ?? []).length ? ` · Replik: ${(c.lines ?? []).length}` : ""}\n`);
    out.push("```\n" + prompt + "\n```\n");
  }
  fs.writeFileSync("VIDEO_PROMPTS.md", out.join("\n"));
  console.log(`VIDEO_PROMPTS.md yazıldı (${CLIPS.length} klip).`);
}
