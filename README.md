# The Wrong Car — Bölüm 1: İlk Hata

Bu repoda iki sürüm var:

1. **Sinematik (fotogerçekçi) sürüm**: `Film01`: yapay zekâ ile üretilen fotogerçekçi görseller + kamera hareketleri, renk düzenlemesi, film greni, sinema bantları, altyazı, seslendirme. *(Ana sürüm.)*
2. **Çizgi film sürümü**: `Episode01`: tamamen kodla çizilen vektör animasyon.

## 🎬 Sinematik sürüm: iş akışı

| Adım | Ne yapılır | Komut / dosya |
|---|---|---|
| 1 | Görselleri üret: her biri için hazır prompt var | **`PROMPTS.md`** (55 görsel) |
| 2 | Görselleri `public/film/<ad>.jpg` olarak koy | ör. `public/film/s3_spill.jpg` |
| 3 | *(İsteğe bağlı)* görselden-videoya klipleri koy | `public/film/clips/<ad>.mp4` |
| 4 | Seslendirmeyi kaydet, `assets/vo_raw/` içine koy | **`SESLENDIRME.md`** (dosya adları burada) |
| 5 | Seslendirmeyi işle (kırp, eşitle, zamanla) | `npm run film:vo` |
| 6 | Eksikleri kontrol et | `npm run film:check` |
| 7 | Önizle / render al | `npm run film:studio` · `npm run film:render` · `npm run film:kapak` |

- Eksik görseller videoda açıklamalı **yer tutucu** ile gösterilir; kısmi hazırlıkla da render alınabilir.
- Kaydı olmayan replikler **altyazıyla** sessiz gösterilir; kayıt gelince süreler otomatik ayarlanır.
- Çekim listesi: `src/film/shots.ts` · Görsel kataloğu ve prompt'lar: `src/film/images.ts` · Karakter referansları: `references/`
- Senaryo/çekim değişirse: `npm run film:prompts` ve `npm run film:vo-sheet` rehberleri yeniden üretir.

---

## Çizgi film sürümü

Türkçe YouTube kanalı için **tamamen kodla** üretilen animasyonlu gençlik dizisi.
[Remotion](https://www.remotion.dev) (React + TypeScript) ile **1920×1080, 60 fps MP4** olarak render alınır.

- Karakterler, mekânlar, araba, telefon ekranı: hepsi SVG/React ile çiziliyor.
- Ses efektleri ve fon müzikleri `scripts/gen-audio.mjs` ile kodla üretiliyor (telifsiz).
- Fontlar projeye gömülü (Fredoka, Nunito, Caveat), render için internet gerekmez.
- Toplam süre: ~12 dk (açılış + 8 sahne + kapanış).

## Hazır video

- [`video/The-Wrong-Car-Bolum-01.mp4`](video/The-Wrong-Car-Bolum-01.mp4): 1920×1080, 60 fps, 11:54 (repoya sığması için sıkıştırılmış, 77 MB)
- [`video/thumbnail.png`](video/thumbnail.png): YouTube küçük resmi

En yüksek kalite (≈200 MB) için `npm run render` ile kendin üretebilirsin.

## Kurulum

```bash
npm install
node scripts/gen-audio.mjs   # sesleri üret (public/audio)
npm run studio               # tarayıcıda önizleme / düzenleme
```

## Render

```bash
npm run render                                   # tüm bölüm → out/the-wrong-car-ep01.mp4
npx remotion render Sahne3 out/sahne3.mp4        # tek sahne
npm run thumbnail                                # YouTube küçük resmi → out/thumbnail.png
```

Kompozisyonlar: `Episode01`, `Title`, `Sahne1` … `Sahne8`, `End`, `Thumbnail`.

## Proje yapısı

```
src/
  data/episode01.ts      ← SENARYO: tüm sahneler, replikler, hareketler (buradan düzenle)
  data/characters.ts     ← karakter görünümleri (renk, saç, kıyafet, boy)
  data/types.ts
  lib/timeline.ts        ← zamanlama motoru, kamera mantığı
  components/Character   ← vektör karakter (ifadeler, göz kırpma, konuşma, yürüme)
  components/Overlays    ← diyalog kutusu, telefon ekranı, konum kartı
  components/SceneProps  ← sahneye özel efektler (kahve dökülmesi, bip, araba gidişi…)
  backgrounds/           ← 8 mekân (kampüs, kafeterya, otopark, kafe, koridor, yurt, parti, sokak)
  scenes/SceneView.tsx   ← sahne sahnesi + kamera
  scenes/Cards.tsx       ← açılış, kapanış, küçük resim
scripts/gen-audio.mjs    ← ses efektleri + müzik üretici
```

## Senaryoyu düzenleme

`src/data/episode01.ts` içinde her sahne bir `beats` listesidir:

| Tür | Ne yapar | Örnek |
|---|---|---|
| `line` | Diyalog: konuşanın ağzı oynar, kamera ona döner | `{ k: "line", who: "harry", text: "Adın ne?", mood: "curious" }` |
| `vo` | İç ses (el yazısı stilinde) | `{ k: "vo", who: "nina", text: "..." }` |
| `act` | Bekleme/aksiyon, `fx` ile efekt, `caption` ile not | `{ k: "act", dur: 1.5, fx: "spill", sfx: "splash" }` |
| `set` | Karakter durumu: konum (yürür), yön, eşya, ifade | `{ k: "set", who: "nina", x: 700, hold: "coffee" }` |
| `phone` / `sms` | Telefon ekranı ve mesajlar | `{ k: "sms", from: "them", text: "..." }` |

İfadeler (`mood`): `neutral, happy, smug, angry, annoyed, shocked, sad, embarrassed, curious, dreamy`
Kamera (`cam`): `"wide"` ya da `{ x, y, zoom }`. Verilmezse konuşanlara otomatik odaklanır.
Süreler metin uzunluğundan otomatik hesaplanır; `dur` (saniye) ile elle verilebilir.

## Kendi karakter görsellerini kullanma

1. Şeffaf arka planlı, **tam boy** PNG'yi `public/characters/` içine koy (ör. `nina.png`).
2. `src/data/characters.ts` içinde ilgili karaktere `image: "nina.png"` ekle.

Görsel verilen karakter vektör çizim yerine o görselle gösterilir (konuşurken/yürürken hafif animasyonlu).

## Flow ile direkt video (Ingredients to Video)

`VIDEO_PROMPTS.md` — 136 klibin her biri için Flow'a yapıştırılacak hazır prompt (Türkçe konuşmalı, filtre dostu).
Üretilen klibi prompt başlığındaki adla (`S3_05.mp4` gibi) `public/film/clips/` klasörüne yükle;
`npm run film:manifest` sonrası film motoru klibi kendi sesiyle oynatır, altyazıyı klibe yayar.
Prompt'ları yeniden üretmek için: `npm run film:video-prompts`.
