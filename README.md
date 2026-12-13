# The Wrong Car — Bölüm 1: İlk Hata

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
