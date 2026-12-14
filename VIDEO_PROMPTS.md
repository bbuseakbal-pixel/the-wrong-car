# THE WRONG CAR — Bölüm 1 · Flow Video Prompt'ları (Ingredients to Video)

> Bu dosya otomatik üretilir (`npm run film:video-prompts`). Kaynak: `src/film/shots.ts` + `src/film/images.ts`.

Toplam **136 klip** (her biri en fazla 8 sn). Konuşmalar klibin içinde, **Türkçe** olarak Flow tarafından seslendirilir.

## Flow'da her klip için

1. **Ingredients to Video** modunu seç, 16:9, 8 sn, 1080p.
2. Klibin altındaki **Ingredients** satırındaki referans görselleri ekle (en fazla 3).
3. Kod kutusundaki prompt'u **aynen** yapıştır, üret.
4. Beğendiğin sonucu klip adıyla indir (ör. `S3_05.mp4`) ve `public/film/clips/` klasörüne yükle.

Sırayla gitmen gerekmez; eksik klipler videoda yer tutucuyla gösterilir. Altyazı, müzik, telefon ekranları, başlıklar ve geçişler montajda eklenir; **klipte yazı olmamalı**.

## Flow uyarı verip üretmezse

Sırayla dene:
1. **Tekrar üret.** Filtre bazen rastgele takılır; aynı prompt ikinci denemede geçebilir.
2. **Diyalog satırını sil**, sadece görüntüyü üret. O replik montajda altyazıyla gösterilir.
3. **Ingredient'ı değiştir.** Gerçek fotoğrafa çok benzeyen yüzler "tanınmış kişi" filtresine takılabilir. Flow'da karakterin yeni bir referansını üret: *"same person, full body, plain light-gray studio background"*.
4. **Style satırını sil** ve prompt'u kısalt.
5. Olmazsa **klip adını ve uyarı metnini bana yaz**, o prompt'u yeniden yazarım.

Prompt'larda yaş, marka adı, alkol, şiddet çağrışımlı kelime **yok**; bunları eklememeye dikkat et (ör. "19 years old", "girl", "teen", "Range Rover", "beer").


## Sahne 1 — Yeni Bir Başlangıç (Westbridge Üniversitesi — Ana Kampüs, Sabah) · 6 klip

### `S1_01.mp4` — Kampüsün havadan geniş görüntüsü, sabah
Ingredients: — (referanssız)

```
Shot: Aerial drone shot of a prestigious American university campus in the early morning, old red-brick buildings with white trim and a clock tower, wide green lawns, tree-lined paths, students walking and cycling, soft golden morning light, light haze.
Camera: very slow, subtle push-in.
No dialogue.
Audio: morning campus ambience, birds, distant chatter, footsteps. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S1_02.mp4` — Nina kampüs girişinden yürüyor, elinde kahve ve telefon
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Medium-wide tracking shot of NINA walking through the iron gates of the university entrance, holding a takeaway coffee cup in one hand and her phone in the other, looking around with curious, slightly nervous excitement, students blurred around her, morning sunlight.
Characters: NINA is the person in the nina reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
Voice-over, NINA's inner thoughts (her lips do not move), in Turkish, soft intimate inner-voice tone: "Yeni şehir. Yeni okul. Yeni insanlar. Yeni bir başlangıç..."
Audio: morning campus ambience, birds, distant chatter, footsteps. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S1_03.mp4` — Nina yakın plan, heyecanlı ve gergin gülümseme
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA on campus, looking up at the old buildings, a small nervous but excited smile, morning sun backlighting her wavy hair, blurred campus behind.
Characters: NINA is the person in the nina reference image.
Camera: very slow, subtle push-in.
Dialogue (Turkish, natural lip-sync):
Voice-over, NINA's inner thoughts (her lips do not move), in Turkish, soft intimate inner-voice tone: "Filmlerde baştan başlamak hep çok kolay görünür. Yeni arkadaşlar, unutulmaz anılar... belki biraz da romantizm."
Audio: morning campus ambience, birds, distant chatter, footsteps. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S1_04.mp4` — Nina bir öğrenciye çarpıyor, kitaplar düşüyor
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Dynamic medium shot on a campus path: NINA accidentally bumps into a young man carrying a stack of books, the books are mid-air falling to the ground, both surprised, NINA's coffee held up to avoid spilling, motion blur on the books.
Characters: NINA is the person in the nina reference image.
Camera: quick comedic snap zoom-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, panicked and embarrassed: "Ay! Çok özür dilerim!"
Audio: morning campus ambience, birds, distant chatter, footsteps. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S1_05.mp4` — Nina kitabı geri veriyor, mahcup gülümseme
Ingredients: `references/nina.jpg` · Replik: 2

```
Shot: Medium two-shot: NINA crouching slightly as she hands a fallen book back to a friendly young man with short brown hair and a green sweater, she smiles apologetically and embarrassed, other books on the path, warm morning light.
Characters: NINA is the person in the nina reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
the young man in the green sweater says in Turkish, calm and kind: "Sorun değil."
NINA says in Turkish, self-mocking, wry: "İlk gün. Daha şimdiden insanlara çarpıyorum. Harika bir başlangıç."
Audio: morning campus ambience, birds, distant chatter, footsteps. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S1_06.mp4` — Nina yakın plan, heyecanlı ve gergin gülümseme
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA on campus, looking up at the old buildings, a small nervous but excited smile, morning sun backlighting her wavy hair, blurred campus behind.
Characters: NINA is the person in the nina reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
Voice-over, NINA's inner thoughts (her lips do not move), in Turkish, encouraging herself, gentle: "Tamam Nina. Nefes al. Sadece bir üniversite. Bunu yapabilirsin."
Audio: morning campus ambience, birds, distant chatter, footsteps. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```


## Sahne 2 — Kampüsün Kralı (Üniversite Kafeteryası, Öğleden Sonra) · 8 klip

### `S2_01.mp4` — Kafeterya geniş plan, Nina pencere kenarında telefonla
Ingredients: `references/nina.jpg`

```
Shot: Wide shot of a bright modern university cafeteria with big windows, students at tables, NINA sitting alone at a table near the window scrolling through her phone, afternoon sunlight.
Characters: NINA is the person in the nina reference image.
Camera: slow lateral dolly to the right.
No dialogue.
Audio: busy cafeteria ambience, chatter, cutlery. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S2_02a.mp4` (parça 1/2) — İki kız fısıldaşıyor, heyecanlı
Ingredients: — (referanssız) · Replik: 2

```
Shot: Medium shot of two young women in their twenties at a cafeteria table leaning towards each other and whispering excitedly, one with dark curly hair in a bun, one with a brown ponytail, dreamy gossiping expressions, afternoon light.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
the young woman with the curly bun says in Turkish, excited whisper: "Harry bugün kampüste mi?"
the young woman with the ponytail says in Turkish, natural: "Tabii ki. Arabasını az önce dışarıda gördüm."
Audio: busy cafeteria ambience, chatter, cutlery. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S2_02b.mp4` (parça 2/2) — İki kız fısıldaşıyor, heyecanlı
Ingredients: — (referanssız) · Replik: 1

```
Shot: Medium shot of two young women in their twenties at a cafeteria table leaning towards each other and whispering excitedly, one with dark curly hair in a bun, one with a brown ponytail, dreamy gossiping expressions, afternoon light.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
the young woman with the curly bun says in Turkish, dreamy, starstruck: "Aman Tanrım. Yemin ederim, o çocuk gerçek değil."
Audio: busy cafeteria ambience, chatter, cutlery. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S2_03.mp4` — Nina telefondan başını kaldırıp Harry'ye bakıyor
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA at the cafeteria table glancing up from her phone, momentarily caught off guard, lips slightly parted, soft window light on her face, blurred background.
Characters: NINA is the person in the nina reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
Voice-over, NINA's inner thoughts (her lips do not move), in Turkish, teasing, sarcastic: "Bu üniversitede öğrendiğim ilk şey: Görünüşe göre kahveden daha önemli bir şey var. Ve adı... Harry."
Audio: busy cafeteria ambience, chatter, cutlery. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S2_04.mp4` — Harry kafeteryaya giriyor, herkes ona bakıyor
Ingredients: `references/harry.jpg`

```
Shot: Slow-motion style medium-wide shot: HARRY walking into the cafeteria through glass doors with effortless confidence, hands in his jacket pockets, several students turning their heads to look at him, backlit by bright daylight from the doors.
Characters: HARRY is the person in the harry reference image.
Camera: very slow, subtle push-in.
No dialogue.
Audio: busy cafeteria ambience, chatter, cutlery. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S2_05.mp4` — Harry arkadaşıyla selamlaşıyor
Ingredients: `references/harry.jpg` · Replik: 2

```
Shot: Medium shot: HARRY greeting his friend JAKE (tall, athletic, dark skin, short black hair, blue hoodie) with a casual handshake and half-hug near a cafeteria table, relaxed smile.
Characters: HARRY is the person in the harry reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
JAKE (tall young man in a blue hoodie) says in Turkish, cheerful: "Yo, Harry!"
HARRY says in Turkish, relaxed and cool: "N'aber?"
Audio: busy cafeteria ambience, chatter, cutlery. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S2_06a.mp4` (parça 1/2) — Nina telefondan başını kaldırıp Harry'ye bakıyor
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA at the cafeteria table glancing up from her phone, momentarily caught off guard, lips slightly parted, soft window light on her face, blurred background.
Characters: NINA is the person in the nina reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
Voice-over, NINA's inner thoughts (her lips do not move), in Turkish, breathless, impressed: "Tamam... vay."
Audio: busy cafeteria ambience, chatter, cutlery. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S2_06b.mp4` (parça 2/2) — Nina telefondan başını kaldırıp Harry'ye bakıyor
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA at the cafeteria table glancing up from her phone, momentarily caught off guard, lips slightly parted, soft window light on her face, blurred background.
Characters: NINA is the person in the nina reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
Voice-over, NINA's inner thoughts (her lips do not move), in Turkish, scolding herself: "Hayır. Kesinlikle olmaz. İlk günümde dikkatimin dağılmasına izin vermeyeceğim."
Audio: busy cafeteria ambience, chatter, cutlery. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```


## Sahne 3 — Yanlış Araba (Üniversite Otoparkı, Gün Batımı) · 37 klip

### `S3_01.mp4` — Otopark geniş plan, gün batımı, öğrenciler arabalarına gidiyor
Ingredients: `references/car.jpg`

```
Shot: Wide shot of a university parking lot at golden-hour sunset, long shadows, students walking to their cars, brick campus buildings and trees in the background, THE CAR parked in the foreground.
Characters: THE CAR is the black SUV in the car reference image.
Camera: very slow, subtle push-in.
No dialogue.
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_02.mp4` — Nina elinde kahveyle otoparkta yürüyor, rahatlamış
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Medium tracking shot of NINA walking across the parking lot at sunset with her coffee, relieved tired smile after a long first day, golden backlight in her hair.
Characters: NINA is the person in the nina reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
Voice-over, NINA's inner thoughts (her lips do not move), in Turkish, relieved: "Ve nihayet... ilk gün bitti. Hayatta kaldım. Kendimi pek rezil etmedim. Buna başarı derim."
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_03.mp4` — Siyah SUV kahraman çekimi, gün batımı yansımaları
Ingredients: `references/car.jpg`

```
Shot: Low-angle hero shot of THE CAR parked alone in the parking lot at sunset, golden reflections sliding across its glossy black paint, lens flare.
Characters: THE CAR is the black SUV in the car reference image.
Camera: slow lateral dolly to the right.
No dialogue.
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_04.mp4` — Kahve bardağı kaputun üstünde, Nina çantasını karıştırıyor
Ingredients: `references/nina.jpg` + `references/car.jpg` · Replik: 2

```
Shot: Close-up insert: a takeaway coffee cup placed on the glossy black hood of THE CAR, in the background NINA frantically digging through her bag for her ringing phone, sunset reflections on the hood.
Characters: NINA is the person in the nina reference image. THE CAR is the black SUV in the car reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, distracted, searching her bag: "Ah, nihayet..."
NINA says in Turkish, flustered, hurried: "Anne, açıyorum!"
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_05.mp4` — SUV farları yanıp sönüyor, kilit açılıyor
Ingredients: `references/car.jpg`

```
Shot: Front three-quarter shot of THE CAR as its headlights and indicators flash brightly while unlocking, dusk light, slight lens flare from the headlights.
Characters: THE CAR is the black SUV in the car reference image.
Camera: quick comedic snap zoom-in.
No dialogue.
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_06.mp4` — Nina irkiliyor, şaşkın yakın plan
Ingredients: `references/nina.jpg` · Replik: 2

```
Shot: Close-up of NINA startled, jumping slightly, wide eyes, holding her phone, the flashing lights of the car reflected on her face, sunset.
Characters: NINA is the person in the nina reference image.
Camera: quick comedic snap zoom-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, startled: "Ne?!"
NINA says in Turkish, confused: "Dur... bu benim arabam değil mi?"
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_07.mp4` — Makro: kahve parlak siyah kaputa dökülüyor (ağır çekim)
Ingredients: `references/car.jpg`

```
Shot: Extreme close-up slow-motion macro shot: a takeaway coffee cup tipping over on the glossy black hood of THE CAR, brown coffee splashing and spreading across the mirror-like paint, droplets frozen in mid-air, golden sunset reflections.
Characters: THE CAR is the black SUV in the car reference image.
Camera: very slow, subtle push-in.
No dialogue.
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_08.mp4` — Nina panikle kahveyi peçeteyle silmeye çalışıyor
Ingredients: `references/nina.jpg` + `references/car.jpg` · Replik: 1

```
Shot: Medium shot of NINA panicking, trying to wipe spilled coffee off the black hood of THE CAR with a handful of paper napkins, mouth open mid-'no!', comedic desperation, sunset.
Characters: NINA is the person in the nina reference image. THE CAR is the black SUV in the car reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, comically panicked: "HAYIR! HAYIR, HAYIR, HAYIR!"
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_09.mp4` — Harry arkadan yaklaşıyor, eller cebinde (alt açı)
Ingredients: `references/harry.jpg` · Replik: 1

```
Shot: Low-angle medium shot of HARRY walking towards camera across the parking lot at sunset, hands in his pockets, one eyebrow raised, unimpressed but amused, golden backlight.
Characters: HARRY is the person in the harry reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, calm, deep voice, irritated but amused: "Lütfen bana arabamın üstündekinin kahve olmadığını söyle."
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_10.mp4` — Nina yavaşça dönüyor, suçlu yakalanmış ifade
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA slowly turning around over her shoulder, caught red-handed, guilty awkward grimace, coffee-stained napkins in her hand, sunset light.
Characters: NINA is the person in the nina reference image.
Camera: very slow, subtle push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, caught red-handed, awkward: "Şey..."
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_11.mp4` — Harry yakın plan, alaycı gülümseme, kaşı kalkık
Ingredients: `references/harry.jpg` · Replik: 1

```
Shot: Close-up of HARRY in the parking lot at sunset, raised eyebrow and teasing half-smile, warm golden light on one side of his face, shallow depth of field.
Characters: HARRY is the person in the harry reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, raising an eyebrow, dry: "Şey?"
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_12.mp4` — Nina yakın plan, sinirli ve inatçı
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA arguing back, annoyed and stubborn expression, chin raised, sunset light, blurred black car behind her.
Characters: NINA is the person in the nina reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, trying to save the situation: "Sanırım ufak bir yanlış anlaşılma oldu."
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_13.mp4` — Harry yakın plan, alaycı gülümseme, kaşı kalkık
Ingredients: `references/harry.jpg` · Replik: 1

```
Shot: Close-up of HARRY in the parking lot at sunset, raised eyebrow and teasing half-smile, warm golden light on one side of his face, shallow depth of field.
Characters: HARRY is the person in the harry reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, teasing, sarcastic: ""Yanlış anlaşılma" kısmını gerçekten merak ediyorum."
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_14.mp4` — Nina yakın plan, sinirli ve inatçı
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA arguing back, annoyed and stubborn expression, chin raised, sunset light, blurred black car behind her.
Characters: NINA is the person in the nina reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, with a forced smile: "Her şeyden önce... merhaba."
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_15a.mp4` (parça 1/2) — İkisi arabanın yanında karşı karşıya, kahveli kaput arada
Ingredients: `references/nina.jpg` + `references/harry.jpg` + `references/car.jpg` · Replik: 1

```
Shot: Medium-wide two-shot of NINA and HARRY facing each other next to the coffee-covered hood of THE CAR in the parking lot at sunset, playful tension, he is amused, she is defensive.
Characters: NINA is the person in the nina reference image. HARRY is the person in the harry reference image. THE CAR is the black SUV in the car reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, dry humor: "Merhaba. Şimdi, arabama neden kahve banyosu yaptırdığını açıklar mısın?"
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_15b.mp4` (parça 2/2) — İkisi arabanın yanında karşı karşıya, kahveli kaput arada
Ingredients: `references/nina.jpg` + `references/harry.jpg` + `references/car.jpg` · Replik: 1

```
Shot: Medium-wide two-shot of NINA and HARRY facing each other next to the coffee-covered hood of THE CAR in the parking lot at sunset, playful tension, he is amused, she is defensive.
Characters: NINA is the person in the nina reference image. HARRY is the person in the harry reference image. THE CAR is the black SUV in the car reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, defensive: "Benimki sandım!"
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_16.mp4` — Harry yakın plan, alaycı gülümseme, kaşı kalkık
Ingredients: `references/harry.jpg` · Replik: 3

```
Shot: Close-up of HARRY in the parking lot at sunset, raised eyebrow and teasing half-smile, warm golden light on one side of his face, shallow depth of field.
Characters: HARRY is the person in the harry reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, natural: "Gerçekten mi?"
NINA speaks off-screen in Turkish, firm: "Evet!"
HARRY says in Turkish, teasing, sarcastic: "Senin de siyah bir SUV'un mu var?"
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_17.mp4` — Nina yakın plan, sinirli ve inatçı
Ingredients: `references/nina.jpg` · Replik: 3

```
Shot: Close-up of NINA arguing back, annoyed and stubborn expression, chin raised, sunset light, blurred black car behind her.
Characters: NINA is the person in the nina reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, natural: "Yani, hayır, ama—"
HARRY speaks off-screen in Turkish, natural: "Ama?"
NINA says in Turkish, annoyed: "İşimi hiç kolaylaştırmıyorsun."
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_18a.mp4` (parça 1/2) — İkisi arabanın yanında karşı karşıya, kahveli kaput arada
Ingredients: `references/nina.jpg` + `references/harry.jpg` + `references/car.jpg` · Replik: 1

```
Shot: Medium-wide two-shot of NINA and HARRY facing each other next to the coffee-covered hood of THE CAR in the parking lot at sunset, playful tension, he is amused, she is defensive.
Characters: NINA is the person in the nina reference image. HARRY is the person in the harry reference image. THE CAR is the black SUV in the car reference image.
Camera: slow lateral dolly to the left.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, natural: "İlginç. Yani senin işini kolaylaştırmam mı gerekiyor?"
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_18b.mp4` (parça 2/2) — İkisi arabanın yanında karşı karşıya, kahveli kaput arada
Ingredients: `references/nina.jpg` + `references/harry.jpg` + `references/car.jpg` · Replik: 1

```
Shot: Medium-wide two-shot of NINA and HARRY facing each other next to the coffee-covered hood of THE CAR in the parking lot at sunset, playful tension, he is amused, she is defensive.
Characters: NINA is the person in the nina reference image. HARRY is the person in the harry reference image. THE CAR is the black SUV in the car reference image.
Camera: slow lateral dolly to the left.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, sincere: "Bak, özür dilerim. Kazaydı."
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_19.mp4` — Harry yakın plan, alaycı gülümseme, kaşı kalkık
Ingredients: `references/harry.jpg` · Replik: 1

```
Shot: Close-up of HARRY in the parking lot at sunset, raised eyebrow and teasing half-smile, warm golden light on one side of his face, shallow depth of field.
Characters: HARRY is the person in the harry reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, deadpan: "Umarım kahveyi beğenmişsindir. Pahalıya benziyor."
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_20.mp4` — Nina yakın plan, sinirli ve inatçı
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA arguing back, annoyed and stubborn expression, chin raised, sunset light, blurred black car behind her.
Characters: NINA is the person in the nina reference image.
Camera: quick comedic snap zoom-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, rolling her eyes: "Tanrım, ne kadar dramatiksin."
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_21.mp4` — Harry yakın plan, alaycı gülümseme, kaşı kalkık
Ingredients: `references/harry.jpg` · Replik: 1

```
Shot: Close-up of HARRY in the parking lot at sunset, raised eyebrow and teasing half-smile, warm golden light on one side of his face, shallow depth of field.
Characters: HARRY is the person in the harry reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, natural: "Sen de başkalarının arabasına kahve bırakmakta oldukça rahatsın."
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_22.mp4` — Nina yakın plan, sinirli ve inatçı
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA arguing back, annoyed and stubborn expression, chin raised, sunset light, blurred black car behind her.
Characters: NINA is the person in the nina reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, exasperated outburst: "Özür diledim dedim ya!"
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_23.mp4` — Harry yakın plan, alaycı gülümseme, kaşı kalkık
Ingredients: `references/harry.jpg` · Replik: 1

```
Shot: Close-up of HARRY in the parking lot at sunset, raised eyebrow and teasing half-smile, warm golden light on one side of his face, shallow depth of field.
Characters: HARRY is the person in the harry reference image.
Camera: very slow, subtle push-in.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, curious and soft: "Adın ne?"
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_24.mp4` — İkisi arabanın yanında karşı karşıya, kahveli kaput arada
Ingredients: `references/nina.jpg` + `references/harry.jpg` + `references/car.jpg` · Replik: 3

```
Shot: Medium-wide two-shot of NINA and HARRY facing each other next to the coffee-covered hood of THE CAR in the parking lot at sunset, playful tension, he is amused, she is defensive.
Characters: NINA is the person in the nina reference image. HARRY is the person in the harry reference image. THE CAR is the black SUV in the car reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, natural: "Neden?"
HARRY says in Turkish, natural: "Arabama bunu yapan kişinin adını bilmek isterim."
NINA says in Turkish, natural: "İnanılmazsın."
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_25.mp4` — Harry yakın plan, alaycı gülümseme, kaşı kalkık
Ingredients: `references/harry.jpg` · Replik: 3

```
Shot: Close-up of HARRY in the parking lot at sunset, raised eyebrow and teasing half-smile, warm golden light on one side of his face, shallow depth of field.
Characters: HARRY is the person in the harry reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, natural: "Harry."
NINA speaks off-screen in Turkish, natural: "Ne?"
HARRY says in Turkish, smiling: "Adım. Harry."
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_26.mp4` — Nina yakın plan, sinirli ve inatçı
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA arguing back, annoyed and stubborn expression, chin raised, sunset light, blurred black car behind her.
Characters: NINA is the person in the nina reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, deadpan, victorious: "Sormadım."
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_27.mp4` — Harry yakın plan, alaycı gülümseme, kaşı kalkık
Ingredients: `references/harry.jpg` · Replik: 1

```
Shot: Close-up of HARRY in the parking lot at sunset, raised eyebrow and teasing half-smile, warm golden light on one side of his face, shallow depth of field.
Characters: HARRY is the person in the harry reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, after a short laugh: "Peki senin adın?"
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_28.mp4` — Nina yakın plan, sinirli ve inatçı
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA arguing back, annoyed and stubborn expression, chin raised, sunset light, blurred black car behind her.
Characters: NINA is the person in the nina reference image.
Camera: very slow, subtle push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, reluctantly: "Nina."
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_29.mp4` — Harry yakın plan, alaycı gülümseme, kaşı kalkık
Ingredients: `references/harry.jpg` · Replik: 1

```
Shot: Close-up of HARRY in the parking lot at sunset, raised eyebrow and teasing half-smile, warm golden light on one side of his face, shallow depth of field.
Characters: HARRY is the person in the harry reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, natural: "Pekâlâ Nina... bir dahaki sefere süslemeye başlamadan önce arabanın senin olduğundan emin ol."
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_30.mp4` — Nina yakın plan, sinirli ve inatçı
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA arguing back, annoyed and stubborn expression, chin raised, sunset light, blurred black car behind her.
Characters: NINA is the person in the nina reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, fast and sharp-tongued: "Bir dahaki sefere de kahvemi senin saçma derecede pahalı arabana bırakmamaya dikkat ederim. Mutlu musun?"
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_31a.mp4` (parça 1/2) — Harry sürücü kapısını açmış, omzunun üstünden bakıyor
Ingredients: `references/harry.jpg` + `references/car.jpg` · Replik: 3

```
Shot: Medium shot of HARRY standing at the open driver's door of THE CAR, looking back over his shoulder with a smug smile, dusk sky.
Characters: HARRY is the person in the harry reference image. THE CAR is the black SUV in the car reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, natural: "İyi geceler, Nina."
NINA speaks off-screen in Turkish, natural: "İyi geceler, Bay Araba Sahibi."
HARRY says in Turkish, natural: "Ha, bu arada..."
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_31b.mp4` (parça 2/2) — Harry sürücü kapısını açmış, omzunun üstünden bakıyor
Ingredients: `references/harry.jpg` + `references/car.jpg` · Replik: 1

```
Shot: Medium shot of HARRY standing at the open driver's door of THE CAR, looking back over his shoulder with a smug smile, dusk sky.
Characters: HARRY is the person in the harry reference image. THE CAR is the black SUV in the car reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, delivering the last word, amused: "Kahvemi şekersiz içerim. Umarım benimkini de öyle yapmışsındır."
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_32.mp4` — SUV uzaklaşıyor, stop lambaları, Nina arkasından bakıyor
Ingredients: `references/nina.jpg` + `references/car.jpg`

```
Shot: Wide shot from behind NINA: THE CAR driving away across the parking lot, red tail lights glowing in the dusk, NINA standing alone watching, arms crossed.
Characters: NINA is the person in the nina reference image. THE CAR is the black SUV in the car reference image.
Camera: slow pull-back revealing the scene.
No dialogue.
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_33.mp4` — Nina yakın plan, sinirli ve inatçı
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA arguing back, annoyed and stubborn expression, chin raised, sunset light, blurred black car behind her.
Characters: NINA is the person in the nina reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, muttering to herself: "İnanılmaz. Resmen bu şehirdeki en sinir bozucu çocukla tanıştım."
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S3_34.mp4` — Nina telefona bakıyor, cevapsız aramalar
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA looking down at her glowing phone screen at dusk, exasperated sigh, phone light on her face.
Characters: NINA is the person in the nina reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, tired: "Ve şimdi annemi aramam lazım. Mükemmel."
Audio: quiet parking lot at sunset, distant cars, light breeze. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```


## Sahne 4 — İlk Arkadaş (Kampüs Kafesi, Ertesi Sabah) · 20 klip

### `S4_01.mp4` — Kafe dış mekân, Nina dışarıdaki masada uygulamayla boğuşuyor
Ingredients: `references/nina.jpg`

```
Shot: Medium-wide shot of a cozy campus coffee shop exterior with outdoor tables and a striped awning in the morning, NINA sitting alone at a small table frowning at the university app on her phone, coffee in front of her.
Characters: NINA is the person in the nina reference image.
Camera: slow push-in.
No dialogue.
Audio: café terrace ambience, cups, light street noise. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S4_02.mp4` — Emma gülümseyerek masaya yaklaşıyor
Ingredients: `references/emma.jpg` · Replik: 2

```
Shot: Medium shot of EMMA approaching an outdoor café table holding a coffee, big warm friendly smile, morning sunlight in her blonde hair.
Characters: EMMA is the person in the emma reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
EMMA says in Turkish, energetic: "Selam! Burası dolu mu?"
NINA speaks off-screen in Turkish, natural: "Hayır, buyur otur."
Audio: café terrace ambience, cups, light street noise. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S4_03a.mp4` (parça 1/3) — Nina ve Emma masada sohbet ediyor
Ingredients: `references/nina.jpg` + `references/emma.jpg` · Replik: 2

```
Shot: Medium two-shot of NINA and EMMA sitting together at a small outdoor café table, chatting and laughing, coffees on the table, bright morning light, new-friendship warmth.
Characters: NINA is the person in the nina reference image. EMMA is the person in the emma reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
EMMA says in Turkish, natural: "Yenisin, değil mi?"
NINA says in Turkish, natural: "Bu kadar belli mi?"
Audio: café terrace ambience, cups, light street noise. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S4_03b.mp4` (parça 2/3) — Nina ve Emma masada sohbet ediyor
Ingredients: `references/nina.jpg` + `references/emma.jpg` · Replik: 1

```
Shot: Medium two-shot of NINA and EMMA sitting together at a small outdoor café table, chatting and laughing, coffees on the table, bright morning light, new-friendship warmth.
Characters: NINA is the person in the nina reference image. EMMA is the person in the emma reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
EMMA says in Turkish, laughing: "Biraz. Sende o "nerede olduğum hakkında en ufak fikrim yok" bakışı var."
Audio: café terrace ambience, cups, light street noise. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S4_03c.mp4` (parça 3/3) — Nina ve Emma masada sohbet ediyor
Ingredients: `references/nina.jpg` + `references/emma.jpg` · Replik: 1

```
Shot: Medium two-shot of NINA and EMMA sitting together at a small outdoor café table, chatting and laughing, coffees on the table, bright morning light, new-friendship warmth.
Characters: NINA is the person in the nina reference image. EMMA is the person in the emma reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, natural: "Harika. Tam da bırakmak istediğim izlenim."
Audio: café terrace ambience, cups, light street noise. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S4_04.mp4` — Emma yakın plan, merakla soruyor / gülüyor
Ingredients: `references/emma.jpg` · Replik: 2

```
Shot: Close-up of EMMA at the café table, leaning in with a mischievous curious grin, about to ask a juicy question, morning light.
Characters: EMMA is the person in the emma reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
EMMA says in Turkish, natural: "Bu arada ben Emma."
NINA speaks off-screen in Turkish, natural: "Nina. Tanıştığımıza memnun oldum."
Audio: café terrace ambience, cups, light street noise. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S4_05a.mp4` (parça 1/2) — Nina ve Emma masada sohbet ediyor
Ingredients: `references/nina.jpg` + `references/emma.jpg` · Replik: 3

```
Shot: Medium two-shot of NINA and EMMA sitting together at a small outdoor café table, chatting and laughing, coffees on the table, bright morning light, new-friendship warmth.
Characters: NINA is the person in the nina reference image. EMMA is the person in the emma reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
EMMA says in Turkish, natural: "Ne okuyorsun?"
NINA says in Turkish, natural: "İşletme."
EMMA says in Turkish, very excited: "Olamaz! Ben de! Belki aynı derslere bile gireriz."
Audio: café terrace ambience, cups, light street noise. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S4_05b.mp4` (parça 2/2) — Nina ve Emma masada sohbet ediyor
Ingredients: `references/nina.jpg` + `references/emma.jpg` · Replik: 1

```
Shot: Medium two-shot of NINA and EMMA sitting together at a small outdoor café table, chatting and laughing, coffees on the table, bright morning light, new-friendship warmth.
Characters: NINA is the person in the nina reference image. EMMA is the person in the emma reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, natural: "Bu gerçekten harika olurdu. Bana nereye gitmem gerektiğini söyleyecek birine çok ihtiyacım var."
Audio: café terrace ambience, cups, light street noise. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S4_06a.mp4` (parça 1/2) — Emma yakın plan, merakla soruyor / gülüyor
Ingredients: `references/emma.jpg` · Replik: 2

```
Shot: Close-up of EMMA at the café table, leaning in with a mischievous curious grin, about to ask a juicy question, morning light.
Characters: EMMA is the person in the emma reference image.
Camera: very slow, subtle push-in.
Dialogue (Turkish, natural lip-sync):
EMMA says in Turkish, mischievous: "Merak etme. Sana etrafı gösteririm. Ama önce bir sorum var."
NINA speaks off-screen in Turkish, natural: "Endişelenmeli miyim?"
Audio: café terrace ambience, cups, light street noise. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S4_06b.mp4` (parça 2/2) — Emma yakın plan, merakla soruyor / gülüyor
Ingredients: `references/emma.jpg` · Replik: 1

```
Shot: Close-up of EMMA at the café table, leaning in with a mischievous curious grin, about to ask a juicy question, morning light.
Characters: EMMA is the person in the emma reference image.
Camera: very slow, subtle push-in.
Dialogue (Turkish, natural lip-sync):
EMMA says in Turkish, dropping a bombshell: "Dün Harry Blackwood'un arabasının üstüne kahve döken kız sen misin?"
Audio: café terrace ambience, cups, light street noise. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S4_07.mp4` — Nina kahvesi boğazında kalıyor
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA nearly spitting out her coffee in surprise, coughing lightly, eyes wide, hand to her mouth, comedic shock, morning café background.
Characters: NINA is the person in the nina reference image.
Camera: quick comedic snap zoom-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, surprised, with a light cough: "Pardon?"
Audio: café terrace ambience, cups, light street noise. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S4_08.mp4` — Emma yakın plan, merakla soruyor / gülüyor
Ingredients: `references/emma.jpg` · Replik: 1

```
Shot: Close-up of EMMA at the café table, leaning in with a mischievous curious grin, about to ask a juicy question, morning light.
Characters: EMMA is the person in the emma reference image.
Camera: quick comedic snap zoom-in.
Dialogue (Turkish, natural lip-sync):
EMMA says in Turkish, squealing with excitement: "Aman Tanrım. SENDİN!"
Audio: café terrace ambience, cups, light street noise. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S4_09a.mp4` (parça 1/3) — Nina ve Emma masada sohbet ediyor
Ingredients: `references/nina.jpg` + `references/emma.jpg` · Replik: 2

```
Shot: Medium two-shot of NINA and EMMA sitting together at a small outdoor café table, chatting and laughing, coffees on the table, bright morning light, new-friendship warmth.
Characters: NINA is the person in the nina reference image. EMMA is the person in the emma reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, natural: "Dur. Sen bunu nereden biliyorsun?"
EMMA says in Turkish, natural: "Kızım, bütün kampüs biliyor."
Audio: café terrace ambience, cups, light street noise. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S4_09b.mp4` (parça 2/3) — Nina ve Emma masada sohbet ediyor
Ingredients: `references/nina.jpg` + `references/emma.jpg` · Replik: 2

```
Shot: Medium two-shot of NINA and EMMA sitting together at a small outdoor café table, chatting and laughing, coffees on the table, bright morning light, new-friendship warmth.
Characters: NINA is the person in the nina reference image. EMMA is the person in the emma reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, natural: "Şaka yapıyorsun."
EMMA says in Turkish, natural: "Keşke. O araba Harry'nin bebeği gibi bir şey."
Audio: café terrace ambience, cups, light street noise. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S4_09c.mp4` (parça 3/3) — Nina ve Emma masada sohbet ediyor
Ingredients: `references/nina.jpg` + `references/emma.jpg` · Replik: 1

```
Shot: Medium two-shot of NINA and EMMA sitting together at a small outdoor café table, chatting and laughing, coffees on the table, bright morning light, new-friendship warmth.
Characters: NINA is the person in the nina reference image. EMMA is the person in the emma reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, natural: "Harika. Bir de arabasına takıntılı bir drama kraliçesi."
Audio: café terrace ambience, cups, light street noise. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S4_10.mp4` — Emma yakın plan, merakla soruyor / gülüyor
Ingredients: `references/emma.jpg` · Replik: 1

```
Shot: Close-up of EMMA at the café table, leaning in with a mischievous curious grin, about to ask a juicy question, morning light.
Characters: EMMA is the person in the emma reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
EMMA says in Turkish, laughing: "Harry'nin kim olduğunu gerçekten bilmiyorsun, değil mi?"
Audio: café terrace ambience, cups, light street noise. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S4_11a.mp4` (parça 1/2) — Nina ve Emma masada sohbet ediyor
Ingredients: `references/nina.jpg` + `references/emma.jpg` · Replik: 1

```
Shot: Medium two-shot of NINA and EMMA sitting together at a small outdoor café table, chatting and laughing, coffees on the table, bright morning light, new-friendship warmth.
Characters: NINA is the person in the nina reference image. EMMA is the person in the emma reference image.
Camera: slow lateral dolly to the left.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, natural: "Hayır. Ve açıkçası bilmek istediğimi de sanmıyorum."
Audio: café terrace ambience, cups, light street noise. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S4_11b.mp4` (parça 2/2) — Nina ve Emma masada sohbet ediyor
Ingredients: `references/nina.jpg` + `references/emma.jpg` · Replik: 2

```
Shot: Medium two-shot of NINA and EMMA sitting together at a small outdoor café table, chatting and laughing, coffees on the table, bright morning light, new-friendship warmth.
Characters: NINA is the person in the nina reference image. EMMA is the person in the emma reference image.
Camera: slow lateral dolly to the left.
Dialogue (Turkish, natural lip-sync):
EMMA says in Turkish, natural: "Bol şans. Buralarda ondan kaçmak neredeyse imkânsız."
NINA says in Turkish, natural: "Neden?"
Audio: café terrace ambience, cups, light street noise. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S4_12.mp4` — Emma yakın plan, merakla soruyor / gülüyor
Ingredients: `references/emma.jpg` · Replik: 1

```
Shot: Close-up of EMMA at the café table, leaning in with a mischievous curious grin, about to ask a juicy question, morning light.
Characters: EMMA is the person in the emma reference image.
Camera: very slow, subtle push-in.
Dialogue (Turkish, natural lip-sync):
EMMA says in Turkish, listing admiringly: "O bu üniversitenin kralı. Basketbol yıldızı. Partilerin efsanesi. Herkes onu tanır."
Audio: café terrace ambience, cups, light street noise. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S4_13.mp4` — Nina ve Emma masada sohbet ediyor
Ingredients: `references/nina.jpg` + `references/emma.jpg` · Replik: 2

```
Shot: Medium two-shot of NINA and EMMA sitting together at a small outdoor café table, chatting and laughing, coffees on the table, bright morning light, new-friendship warmth.
Characters: NINA is the person in the nina reference image. EMMA is the person in the emma reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, natural: "Ve görünüşe göre çok korumacı bir araba sahibi."
EMMA says in Turkish, laughing out loud: "Seninle çok eğleneceğiz, Nina."
Audio: café terrace ambience, cups, light street noise. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```


## Sahne 5 — Beklenmedik Karşılaşma (Üniversite Koridoru, Öğleye Doğru) · 27 klip

### `S5_01a.mp4` (parça 1/4) — Nina ve Emma kalabalık koridorda yürüyor
Ingredients: `references/nina.jpg` + `references/emma.jpg` · Replik: 2

```
Shot: Medium tracking shot of NINA (holding books) and EMMA walking side by side down a crowded university hallway lined with lockers, chatting, students passing, warm fluorescent and window light.
Characters: NINA is the person in the nina reference image. EMMA is the person in the emma reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
EMMA says in Turkish, natural: "Ha, bir de Olivia var."
NINA says in Turkish, natural: "Olivia kim?"
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_01b.mp4` (parça 2/4) — Nina ve Emma kalabalık koridorda yürüyor
Ingredients: `references/nina.jpg` + `references/emma.jpg` · Replik: 1

```
Shot: Medium tracking shot of NINA (holding books) and EMMA walking side by side down a crowded university hallway lined with lockers, chatting, students passing, warm fluorescent and window light.
Characters: NINA is the person in the nina reference image. EMMA is the person in the emma reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
EMMA says in Turkish, natural: "Hep Harry'nin etrafında dolaşan kız. Çoğu kişi sevgili olduklarını düşünüyor."
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_01c.mp4` (parça 3/4) — Nina ve Emma kalabalık koridorda yürüyor
Ingredients: `references/nina.jpg` + `references/emma.jpg` · Replik: 1

```
Shot: Medium tracking shot of NINA (holding books) and EMMA walking side by side down a crowded university hallway lined with lockers, chatting, students passing, warm fluorescent and window light.
Characters: NINA is the person in the nina reference image. EMMA is the person in the emma reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, teasing, sarcastic: "Muhteşem. Bir de kız arkadaşı var."
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_01d.mp4` (parça 4/4) — Nina ve Emma kalabalık koridorda yürüyor
Ingredients: `references/nina.jpg` + `references/emma.jpg` · Replik: 1

```
Shot: Medium tracking shot of NINA (holding books) and EMMA walking side by side down a crowded university hallway lined with lockers, chatting, students passing, warm fluorescent and window light.
Characters: NINA is the person in the nina reference image. EMMA is the person in the emma reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
EMMA says in Turkish, natural: "Aslında kimse emin değil. Harry ilişkileri hakkında pek konuşmaz."
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_02.mp4` — Harry iki arkadaşıyla koridorun sonunda
Ingredients: `references/harry.jpg` · Replik: 1

```
Shot: Medium-wide shot of HARRY standing at the end of the hallway with two friends (JAKE: tall, dark skin, blue hoodie; and a red-haired guy in a green sweater), HARRY spotting someone and grinning.
Characters: HARRY is the person in the harry reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, calling out playfully: "Hey, Kahve Kız!"
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_03.mp4` — Nina yakın plan, koridor, laf sokan ifade
Ingredients: `references/nina.jpg` · Replik: 3

```
Shot: Close-up of NINA in the hallway holding her books against her chest, unimpressed witty expression, one eyebrow slightly raised, lockers blurred behind.
Characters: NINA is the person in the nina reference image.
Camera: very slow, subtle push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, whispering: "Ah, hayır. Lütfen, hayır."
EMMA speaks off-screen in Turkish, natural: "Ne dedi?"
NINA says in Turkish, natural: "Hiçbir şey."
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_04.mp4` — Harry yakın plan, koridor, eğlenen bakış
Ingredients: `references/harry.jpg` · Replik: 1

```
Shot: Close-up of HARRY in the university hallway, amused teasing smile, eyes locked on someone just off-camera, lockers blurred behind.
Characters: HARRY is the person in the harry reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, natural: "Umarım buraya başka bir arabaya kahve dökmeye gelmemişsindir."
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_05.mp4` — Nina yakın plan, koridor, laf sokan ifade
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA in the hallway holding her books against her chest, unimpressed witty expression, one eyebrow slightly raised, lockers blurred behind.
Characters: NINA is the person in the nina reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, natural: "Merak etme. Bugün başka arabalar buldum."
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_06.mp4` — Harry yakın plan, koridor, eğlenen bakış
Ingredients: `references/harry.jpg` · Replik: 1

```
Shot: Close-up of HARRY in the university hallway, amused teasing smile, eyes locked on someone just off-camera, lockers blurred behind.
Characters: HARRY is the person in the harry reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, laughing softly: "Demek beni hatırlıyorsun."
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_07a.mp4` (parça 1/2) — Harry ve Nina koridorda karşı karşıya, Emma arkada
Ingredients: `references/nina.jpg` + `references/harry.jpg` + `references/emma.jpg` · Replik: 2

```
Shot: Medium two-shot in the hallway: HARRY and NINA facing each other in playful verbal sparring, EMMA slightly behind NINA trying not to laugh, lockers and students in the background.
Characters: NINA is the person in the nina reference image. HARRY is the person in the harry reference image. EMMA is the person in the emma reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, natural: "Maalesef. Travmatik bir deneyimdi."
HARRY says in Turkish, natural: "Abartıyorsun."
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_07b.mp4` (parça 2/2) — Harry ve Nina koridorda karşı karşıya, Emma arkada
Ingredients: `references/nina.jpg` + `references/harry.jpg` + `references/emma.jpg` · Replik: 1

```
Shot: Medium two-shot in the hallway: HARRY and NINA facing each other in playful verbal sparring, EMMA slightly behind NINA trying not to laugh, lockers and students in the background.
Characters: NINA is the person in the nina reference image. HARRY is the person in the harry reference image. EMMA is the person in the emma reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, natural: "Sen de dramatikleşiyorsun. Belki egonu biraz indirsen, gerçekten anlaşabilirdik."
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_08.mp4` — Jake gülüyor
Ingredients: — (referanssız) · Replik: 1

```
Shot: Medium close-up of JAKE (tall athletic young man, dark skin, short black hair, blue hoodie) laughing out loud in a university hallway, lockers behind.
Camera: quick comedic snap zoom-in.
Dialogue (Turkish, natural lip-sync):
JAKE (tall young man in a blue hoodie) says in Turkish, laughing out loud: "Harry, sanırım seninle böyle konuşan ilk kız o."
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_09.mp4` — Harry yakın plan, koridor, eğlenen bakış
Ingredients: `references/harry.jpg` · Replik: 1

```
Shot: Close-up of HARRY in the university hallway, amused teasing smile, eyes locked on someone just off-camera, lockers blurred behind.
Characters: HARRY is the person in the harry reference image.
Camera: very slow, subtle push-in.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, without taking his eyes off Nina: "Evet. Fark ettim."
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_10a.mp4` (parça 1/2) — Harry ve Nina koridorda karşı karşıya, Emma arkada
Ingredients: `references/nina.jpg` + `references/harry.jpg` + `references/emma.jpg` · Replik: 2

```
Shot: Medium two-shot in the hallway: HARRY and NINA facing each other in playful verbal sparring, EMMA slightly behind NINA trying not to laugh, lockers and students in the background.
Characters: NINA is the person in the nina reference image. HARRY is the person in the harry reference image. EMMA is the person in the emma reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, natural: "Bu arada, arabam hayatta kaldı."
NINA says in Turkish, natural: "Rica ederim. Onu kurtarabildiğime sevindim."
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_10b.mp4` (parça 2/2) — Harry ve Nina koridorda karşı karşıya, Emma arkada
Ingredients: `references/nina.jpg` + `references/harry.jpg` + `references/emma.jpg` · Replik: 2

```
Shot: Medium two-shot in the hallway: HARRY and NINA facing each other in playful verbal sparring, EMMA slightly behind NINA trying not to laugh, lockers and students in the background.
Characters: NINA is the person in the nina reference image. HARRY is the person in the harry reference image. EMMA is the person in the emma reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, natural: "Sana teşekkür mü etmeliyim?"
NINA says in Turkish, natural: "En azından bana bir kahve ısmarlayabilirsin."
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_11.mp4` — Harry yakın plan, koridor, eğlenen bakış
Ingredients: `references/harry.jpg` · Replik: 1

```
Shot: Close-up of HARRY in the university hallway, amused teasing smile, eyes locked on someone just off-camera, lockers blurred behind.
Characters: HARRY is the person in the harry reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, natural: "İlginç. Arabama zarar veriyorsun, sonra da sana kahve ısmarlamamı mı istiyorsun?"
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_12.mp4` — Nina yakın plan, koridor, laf sokan ifade
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA in the hallway holding her books against her chest, unimpressed witty expression, one eyebrow slightly raised, lockers blurred behind.
Characters: NINA is the person in the nina reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, innocently: "Sadece adalet istiyorum."
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_13.mp4` — Harry yakın plan, koridor, eğlenen bakış
Ingredients: `references/harry.jpg` · Replik: 1

```
Shot: Close-up of HARRY in the university hallway, amused teasing smile, eyes locked on someone just off-camera, lockers blurred behind.
Characters: HARRY is the person in the harry reference image.
Camera: very slow, subtle push-in.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, with a soft smile: "Belki bir gün."
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_14.mp4` — Olivia geliyor, Nina'yı tepeden tırnağa süzüyor
Ingredients: `references/olivia.jpg` · Replik: 1

```
Shot: Medium shot of OLIVIA walking up through the hallway, coolly looking someone up and down with a polite but icy smile.
Characters: OLIVIA is the person in the olivia reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
OLIVIA says in Turkish, sweet but possessive: "Harry, her yerde seni arıyordum."
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_15.mp4` — Olivia yakın plan, soğuk gülümseme
Ingredients: `references/olivia.jpg` · Replik: 4

```
Shot: Close-up of OLIVIA in the university hallway, cool polite smile that doesn't reach her eyes, perfect sleek hair, lockers blurred behind.
Characters: OLIVIA is the person in the olivia reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
OLIVIA says in Turkish, coolly polite: "Selam. Sen kimsin?"
NINA speaks off-screen in Turkish, natural: "Nina."
OLIVIA says in Turkish, natural: "Yeni misin?"
NINA speaks off-screen in Turkish, teasing, sharp: "Bu kadar belli mi?"
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_16.mp4` — Olivia yakın plan, soğuk gülümseme
Ingredients: `references/olivia.jpg` · Replik: 3

```
Shot: Close-up of OLIVIA in the university hallway, cool polite smile that doesn't reach her eyes, perfect sleek hair, lockers blurred behind.
Characters: OLIVIA is the person in the olivia reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
OLIVIA says in Turkish, natural: "Harry, geç kalacağız."
HARRY speaks off-screen in Turkish, natural: "Bir dakikaya geliyorum."
OLIVIA says in Turkish, her smile fading: "Peki. Beklerim."
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_17.mp4` — Harry yakın plan, koridor, eğlenen bakış
Ingredients: `references/harry.jpg` · Replik: 1

```
Shot: Close-up of HARRY in the university hallway, amused teasing smile, eyes locked on someone just off-camera, lockers blurred behind.
Characters: HARRY is the person in the harry reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, natural: "Görüşürüz, Nina."
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_18.mp4` — Nina yakın plan, koridor, laf sokan ifade
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA in the hallway holding her books against her chest, unimpressed witty expression, one eyebrow slightly raised, lockers blurred behind.
Characters: NINA is the person in the nina reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, natural: "Umarım görüşmeyiz."
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_19a.mp4` (parça 1/3) — Emma şokta, Nina umursamaz
Ingredients: `references/nina.jpg` + `references/emma.jpg` · Replik: 3

```
Shot: Medium two-shot of EMMA staring at NINA in shock with her mouth open, NINA shrugging casually, hallway emptying behind them.
Characters: NINA is the person in the nina reference image. EMMA is the person in the emma reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
EMMA says in Turkish, shocked: "Aman. Tanrım."
NINA says in Turkish, natural: "Ne?"
EMMA says in Turkish, natural: "Sen gerçekten Harry Blackwood'la BÖYLE mi konuşuyorsun?"
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_19b.mp4` (parça 2/3) — Emma şokta, Nina umursamaz
Ingredients: `references/nina.jpg` + `references/emma.jpg` · Replik: 1

```
Shot: Medium two-shot of EMMA staring at NINA in shock with her mouth open, NINA shrugging casually, hallway emptying behind them.
Characters: NINA is the person in the nina reference image. EMMA is the person in the emma reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, natural: "Nasıl konuşmam gerekiyor? Önünde eğilmeli miyim?"
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_19c.mp4` (parça 3/3) — Emma şokta, Nina umursamaz
Ingredients: `references/nina.jpg` + `references/emma.jpg` · Replik: 1

```
Shot: Medium two-shot of EMMA staring at NINA in shock with her mouth open, NINA shrugging casually, hallway emptying behind them.
Characters: NINA is the person in the nina reference image. EMMA is the person in the emma reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
EMMA says in Turkish, natural: "Hayır, ama... buradaki kızların çoğu ona resmen tapıyor."
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S5_20.mp4` — Nina yakın plan, koridor, laf sokan ifade
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA in the hallway holding her books against her chest, unimpressed witty expression, one eyebrow slightly raised, lockers blurred behind.
Characters: NINA is the person in the nina reference image.
Camera: very slow, subtle push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, confident, slight smile: "Eh, ben çoğu kız değilim."
Audio: school hallway ambience, lockers, footsteps, chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```


## Sahne 6 — Davet (Nina'nın Yurt Odası, Akşam) · 10 klip

### `S6_01.mp4` — Nina yatakta, görüntülü arama yapıyor
Ingredients: `references/nina.jpg`

```
Shot: Medium shot of NINA lying on her bed in a cozy dorm room in the evening, video-calling on her phone held above her face, fairy lights on the wall, warm lamp light, dusk through the window, relaxed home clothes (oversized cream sweater).
Characters: NINA is the person in the nina reference image.
Camera: slow push-in.
No dialogue.
Audio: quiet dorm room in the evening. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S6_02a.mp4` (parça 1/2) — Nina yatakta, görüntülü arama yapıyor
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Medium shot of NINA lying on her bed in a cozy dorm room in the evening, video-calling on her phone held above her face, fairy lights on the wall, warm lamp light, dusk through the window, relaxed home clothes (oversized cream sweater).
Characters: NINA is the person in the nina reference image.
Camera: very slow, subtle push-in.
Dialogue (Turkish, natural lip-sync):
the mother says in Turkish, warm and loving: "Eee, üniversite nasıl? Arkadaş edindin mi?"
Audio: quiet dorm room in the evening. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S6_02b.mp4` (parça 2/2) — Nina yatakta, görüntülü arama yapıyor
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Medium shot of NINA lying on her bed in a cozy dorm room in the evening, video-calling on her phone held above her face, fairy lights on the wall, warm lamp light, dusk through the window, relaxed home clothes (oversized cream sweater).
Characters: NINA is the person in the nina reference image.
Camera: very slow, subtle push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, natural: "Evet. Emma diye bir kızla tanıştım. Çok tatlı."
Audio: quiet dorm room in the evening. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S6_03.mp4` — Annesi telefon ekranında (görüntülü arama karesi)
Ingredients: — (referanssız) · Replik: 2

```
Shot: Front-facing smartphone video-call frame of a warm caring woman in her late forties with shoulder-length chestnut-brown bob hair and hazel eyes, sitting in a homey kitchen, gentle worried smile, natural webcam lighting.
Camera: very slow, subtle push-in.
Dialogue (Turkish, natural lip-sync):
the mother says in Turkish, natural: "Yemekler nasıl? Odan iyi mi?"
NINA speaks off-screen in Turkish, natural: "Anne, iyiyim. Gerçekten."
Audio: quiet dorm room in the evening. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S6_04.mp4` — Annesi telefon ekranında (görüntülü arama karesi)
Ingredients: — (referanssız) · Replik: 1

```
Shot: Front-facing smartphone video-call frame of a warm caring woman in her late forties with shoulder-length chestnut-brown bob hair and hazel eyes, sitting in a homey kitchen, gentle worried smile, natural webcam lighting.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
the mother says in Turkish, emotional, tender: "Biliyorum tatlım. Yeni bir şehirde tek başına olmak kolay değil."
Audio: quiet dorm room in the evening. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S6_05.mp4` — Nina yatakta, görüntülü arama yapıyor
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Medium shot of NINA lying on her bed in a cozy dorm room in the evening, video-calling on her phone held above her face, fairy lights on the wall, warm lamp light, dusk through the window, relaxed home clothes (oversized cream sweater).
Characters: NINA is the person in the nina reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, soft: "Biliyorum. Ama alışacağım."
Audio: quiet dorm room in the evening. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S6_06.mp4` — Nina telefona bakıyor, mesajları okuyor (ekran ışığı)
Ingredients: `references/nina.jpg`

```
Shot: Close-up of NINA sitting cross-legged on her dorm bed in the evening, reading text messages on her phone, screen light on her face, trying not to smile, fairy lights bokeh behind, oversized cream sweater.
Characters: NINA is the person in the nina reference image.
Camera: very slow, subtle push-in.
No dialogue.
Audio: quiet dorm room in the evening. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S6_07.mp4` — Nina telefona bakıyor, mesajları okuyor (ekran ışığı)
Ingredients: `references/nina.jpg`

```
Shot: Close-up of NINA sitting cross-legged on her dorm bed in the evening, reading text messages on her phone, screen light on her face, trying not to smile, fairy lights bokeh behind, oversized cream sweater.
Characters: NINA is the person in the nina reference image.
Camera: quick comedic snap zoom-in.
No dialogue.
Audio: quiet dorm room in the evening. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S6_08.mp4` — Nina telefona bakıyor, mesajları okuyor (ekran ışığı)
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA sitting cross-legged on her dorm bed in the evening, reading text messages on her phone, screen light on her face, trying not to smile, fairy lights bokeh behind, oversized cream sweater.
Characters: NINA is the person in the nina reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, trying to sound determined: "Gitmiyorum."
Audio: quiet dorm room in the evening. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S6_09.mp4` — Nina gardıroba bakıyor, kararsız
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Medium shot from behind NINA's shoulder as she slowly turns to look at her open wardrobe full of clothes in the dorm room, evening lamp light, a black dress hanging in the center.
Characters: NINA is the person in the nina reference image.
Camera: very slow, subtle push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, giving in, smiling: "Belki... sadece bir saatliğine."
Audio: quiet dorm room in the evening. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```


## Sahne 7 — Parti (Öğrenci Evi Partisi, Gece) · 21 klip

### `S7_01.mp4` — Öğrenci evi partisi geniş plan, renkli ışıklar
Ingredients: — (referanssız)

```
Shot: Wide shot of a crowded American university house party at night, warm string lights mixed with pink and blue lights, young adults dancing and laughing, light haze in the air.
Camera: very slow, subtle push-in.
No dialogue.
Audio: house party ambience, muffled music in the background, crowd chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S7_02a.mp4` (parça 1/2) — Nina siyah elbisesiyle Emma'yla birlikte giriyor
Ingredients: `references/nina.jpg` + `references/emma.jpg` · Replik: 2

```
Shot: Medium shot of NINA in a simple elegant black slip dress entering the party next to EMMA (mustard yellow top, black skirt), NINA hesitant, EMMA excited, colorful party lights behind them.
Characters: NINA is the person in the nina reference image. EMMA is the person in the emma reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
EMMA says in Turkish, raising her voice over the music: "Gördün mü? Eğleneceğiz demiştim!"
NINA says in Turkish, natural: "Bir saat. O kadar."
Audio: house party ambience, muffled music in the background, crowd chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S7_02b.mp4` (parça 2/2) — Nina siyah elbisesiyle Emma'yla birlikte giriyor
Ingredients: `references/nina.jpg` + `references/emma.jpg` · Replik: 1

```
Shot: Medium shot of NINA in a simple elegant black slip dress entering the party next to EMMA (mustard yellow top, black skirt), NINA hesitant, EMMA excited, colorful party lights behind them.
Characters: NINA is the person in the nina reference image. EMMA is the person in the emma reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
EMMA says in Turkish, unconvinced, playful: "Tabii. Sen nasıl istersen."
Audio: house party ambience, muffled music in the background, crowd chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S7_03.mp4` — Nina partide yakın plan, siyah elbise
Ingredients: `references/nina.jpg`

```
Shot: Close-up of NINA at the party in her black dress, witty half-smile, colorful party light reflections on her face and hair, bokeh background.
Characters: NINA is the person in the nina reference image.
Camera: very slow, subtle push-in.
No dialogue.
Audio: house party ambience, muffled music in the background, crowd chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S7_04.mp4` — Harry partide, siyah tişört, kırmızı bardak
Ingredients: `references/harry.jpg` · Replik: 1

```
Shot: Close-up of HARRY at the party wearing a fitted black t-shirt, holding a can of soda, surprised then amused expression, pink and blue party lights, shallow depth of field.
Characters: HARRY is the person in the harry reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, surprised and pleased: "Senin burada ne işin var?"
Audio: house party ambience, muffled music in the background, crowd chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S7_05.mp4` — Nina partide yakın plan, siyah elbise
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA at the party in her black dress, witty half-smile, colorful party light reflections on her face and hair, bokeh background.
Characters: NINA is the person in the nina reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, natural: "Aynı şeyi ben de sana sorabilirim."
Audio: house party ambience, muffled music in the background, crowd chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S7_06a.mp4` (parça 1/3) — Harry ve Nina partide konuşuyor
Ingredients: `references/nina.jpg` + `references/harry.jpg` · Replik: 3

```
Shot: Medium two-shot of HARRY (black t-shirt) and NINA (black dress) talking close together at the house party, playful tension, colorful bokeh lights and dancing crowd behind them.
Characters: NINA is the person in the nina reference image. HARRY is the person in the harry reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, natural: "Burayı bilirim."
NINA says in Turkish, natural: "Eh, ben de davet edildim."
HARRY says in Turkish, natural: "Emma tarafından mı?"
Audio: house party ambience, muffled music in the background, crowd chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S7_06b.mp4` (parça 2/3) — Harry ve Nina partide konuşuyor
Ingredients: `references/nina.jpg` + `references/harry.jpg` · Replik: 2

```
Shot: Medium two-shot of HARRY (black t-shirt) and NINA (black dress) talking close together at the house party, playful tension, colorful bokeh lights and dancing crowd behind them.
Characters: NINA is the person in the nina reference image. HARRY is the person in the harry reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, natural: "Görünüşe göre koca bir bağlantı ağı var."
HARRY says in Turkish, natural: "Emma iyi biridir."
Audio: house party ambience, muffled music in the background, crowd chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S7_06c.mp4` (parça 3/3) — Harry ve Nina partide konuşuyor
Ingredients: `references/nina.jpg` + `references/harry.jpg` · Replik: 1

```
Shot: Medium two-shot of HARRY (black t-shirt) and NINA (black dress) talking close together at the house party, playful tension, colorful bokeh lights and dancing crowd behind them.
Characters: NINA is the person in the nina reference image. HARRY is the person in the harry reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, natural: "Nihayet, anlaştığımız bir konu."
Audio: house party ambience, muffled music in the background, crowd chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S7_07.mp4` — Harry partide, siyah tişört, kırmızı bardak
Ingredients: `references/harry.jpg` · Replik: 2

```
Shot: Close-up of HARRY at the party wearing a fitted black t-shirt, holding a can of soda, surprised then amused expression, pink and blue party lights, shallow depth of field.
Characters: HARRY is the person in the harry reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, natural: "Bir şey içmek ister misin?"
NINA speaks off-screen in Turkish, natural: "Hayır, teşekkürler."
Audio: house party ambience, muffled music in the background, crowd chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S7_08.mp4` — Harry partide, siyah tişört, kırmızı bardak
Ingredients: `references/harry.jpg` · Replik: 1

```
Shot: Close-up of HARRY at the party wearing a fitted black t-shirt, holding a can of soda, surprised then amused expression, pink and blue party lights, shallow depth of field.
Characters: HARRY is the person in the harry reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, natural: "Her şeyi hep reddeder misin?"
Audio: house party ambience, muffled music in the background, crowd chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S7_09.mp4` — Nina partide yakın plan, siyah elbise
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA at the party in her black dress, witty half-smile, colorful party light reflections on her face and hair, bokeh background.
Characters: NINA is the person in the nina reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, natural: "Sadece tanımadığım çocuklardan gelince."
Audio: house party ambience, muffled music in the background, crowd chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S7_10.mp4` — Harry partide, siyah tişört, kırmızı bardak
Ingredients: `references/harry.jpg` · Replik: 1

```
Shot: Close-up of HARRY at the party wearing a fitted black t-shirt, holding a can of soda, surprised then amused expression, pink and blue party lights, shallow depth of field.
Characters: HARRY is the person in the harry reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, natural: "Tanıştığımızı sanıyordum."
Audio: house party ambience, muffled music in the background, crowd chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S7_11.mp4` — Nina partide yakın plan, siyah elbise
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA at the party in her black dress, witty half-smile, colorful party light reflections on her face and hair, bokeh background.
Characters: NINA is the person in the nina reference image.
Camera: quick comedic snap zoom-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, triumphant: "Ben arabanla tanıştım. Seninle değil."
Audio: house party ambience, muffled music in the background, crowd chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S7_12a.mp4` (parça 1/2) — Harry ve Nina partide konuşuyor
Ingredients: `references/nina.jpg` + `references/harry.jpg` · Replik: 1

```
Shot: Medium two-shot of HARRY (black t-shirt) and NINA (black dress) talking close together at the house party, playful tension, colorful bokeh lights and dancing crowd behind them.
Characters: NINA is the person in the nina reference image. HARRY is the person in the harry reference image.
Camera: very slow, subtle push-in.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, laughing softly: "Sence bir gün normal bir sohbet edebilecek miyiz?"
Audio: house party ambience, muffled music in the background, crowd chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S7_12b.mp4` (parça 2/2) — Harry ve Nina partide konuşuyor
Ingredients: `references/nina.jpg` + `references/harry.jpg` · Replik: 1

```
Shot: Medium two-shot of HARRY (black t-shirt) and NINA (black dress) talking close together at the house party, playful tension, colorful bokeh lights and dancing crowd behind them.
Characters: NINA is the person in the nina reference image. HARRY is the person in the harry reference image.
Camera: very slow, subtle push-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, natural: "Belki normal bir soru sorarsan."
Audio: house party ambience, muffled music in the background, crowd chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S7_13a.mp4` (parça 1/2) — Olivia Harry'nin koluna giriyor, Nina izliyor
Ingredients: `references/olivia.jpg` + `references/harry.jpg` + `references/nina.jpg` · Replik: 3

```
Shot: Medium shot at the party: OLIVIA in an elegant deep burgundy dress hooking her arm through HARRY's arm, HARRY glancing back at NINA, NINA in the foreground slightly out of focus.
Characters: OLIVIA is the person in the olivia reference image. HARRY is the person in the harry reference image. NINA is the person in the nina reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
OLIVIA says in Turkish, natural: "Harry! Seni arıyordum."
OLIVIA says in Turkish, natural: "Gel benimle dans et."
HARRY says in Turkish, natural: "Bir dakika."
Audio: house party ambience, muffled music in the background, crowd chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S7_13b.mp4` (parça 2/2) — Olivia Harry'nin koluna giriyor, Nina izliyor
Ingredients: `references/olivia.jpg` + `references/harry.jpg` + `references/nina.jpg` · Replik: 2

```
Shot: Medium shot at the party: OLIVIA in an elegant deep burgundy dress hooking her arm through HARRY's arm, HARRY glancing back at NINA, NINA in the foreground slightly out of focus.
Characters: OLIVIA is the person in the olivia reference image. HARRY is the person in the harry reference image. NINA is the person in the nina reference image.
Camera: slow push-in.
Dialogue (Turkish, natural lip-sync):
OLIVIA says in Turkish, firmer, impatient: "Harry, konuşmamız lazım."
HARRY says in Turkish, with a sigh: "Tamam. Geliyorum."
Audio: house party ambience, muffled music in the background, crowd chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S7_14.mp4` — Harry partide, siyah tişört, kırmızı bardak
Ingredients: `references/harry.jpg` · Replik: 1

```
Shot: Close-up of HARRY at the party wearing a fitted black t-shirt, holding a can of soda, surprised then amused expression, pink and blue party lights, shallow depth of field.
Characters: HARRY is the person in the harry reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
HARRY says in Turkish, smiling: "İyi geceler, Kahve Kız."
Audio: house party ambience, muffled music in the background, crowd chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S7_15.mp4` — Nina partide yakın plan, siyah elbise
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA at the party in her black dress, witty half-smile, colorful party light reflections on her face and hair, bokeh background.
Characters: NINA is the person in the nina reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, natural: "İyi geceler, Araba Çocuk."
Audio: house party ambience, muffled music in the background, crowd chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S7_16.mp4` — Nina, Harry'nin uzaklaşmasını izliyor
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA in her black dress watching someone walk away through the crowd, conflicted expression, shaking her head slightly, colorful lights.
Characters: NINA is the person in the nina reference image.
Camera: very slow, subtle push-in.
Dialogue (Turkish, natural lip-sync):
Voice-over, NINA's inner thoughts (her lips do not move), in Turkish, stern with herself: "Hayır Nina. Aklından bile geçirme. O tam da uzak durman gereken türden bir çocuk."
Audio: house party ambience, muffled music in the background, crowd chatter. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```


## Sahne 8 — Mesaj (Parti Evinin Dışı, Gece) · 7 klip

### `S8_01.mp4` — Nina gece sessiz sokakta yürüyor, telefona bakıyor
Ingredients: `references/nina.jpg`

```
Shot: Wide shot of NINA in her black dress with her leather jacket over her shoulders walking alone down a quiet tree-lined university-town street at night, warm streetlights, the party house glowing in the distance behind her, looking at her phone.
Characters: NINA is the person in the nina reference image.
Camera: very slow, subtle push-in.
No dialogue.
Audio: quiet night street, crickets, distant muffled party music. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S8_02.mp4` — Elinde telefon, ekran ışığı (mesaj için)
Ingredients: `references/nina.jpg`

```
Shot: Over-the-shoulder close shot of NINA's hand holding a glowing smartphone at night on a dark street, the screen facing the camera but blank and bright, bokeh streetlights.
Characters: NINA is the person in the nina reference image.
Camera: slow push-in.
No dialogue.
Audio: quiet night street, crickets, distant muffled party music. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S8_03.mp4` — Nina hafifçe gülümsüyor
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA at night under a streetlight, reading her phone with a slight amused smile, glow of the screen on her face.
Characters: NINA is the person in the nina reference image.
Camera: static camera with subtle handheld movement.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, in disbelief: "Şaka yapıyor olmalısın."
Audio: quiet night street, crickets, distant muffled party music. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S8_04.mp4` — Elinde telefon, ekran ışığı (mesaj için)
Ingredients: `references/nina.jpg`

```
Shot: Over-the-shoulder close shot of NINA's hand holding a glowing smartphone at night on a dark street, the screen facing the camera but blank and bright, bokeh streetlights.
Characters: NINA is the person in the nina reference image.
Camera: very slow, subtle push-in.
No dialogue.
Audio: quiet night street, crickets, distant muffled party music. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S8_05.mp4` — Nina hafifçe gülümsüyor
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Close-up of NINA at night under a streetlight, reading her phone with a slight amused smile, glow of the screen on her face.
Characters: NINA is the person in the nina reference image.
Camera: quick comedic snap zoom-in.
Dialogue (Turkish, natural lip-sync):
NINA says in Turkish, astonished whisper: "Numaramı nereden buldu?"
Audio: quiet night street, crickets, distant muffled party music. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S8_06.mp4` — Elinde telefon, ekran ışığı (mesaj için)
Ingredients: `references/nina.jpg`

```
Shot: Over-the-shoulder close shot of NINA's hand holding a glowing smartphone at night on a dark street, the screen facing the camera but blank and bright, bokeh streetlights.
Characters: NINA is the person in the nina reference image.
Camera: slow push-in.
No dialogue.
Audio: quiet night street, crickets, distant muffled party music. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```

### `S8_07.mp4` — Son çekim: şaşkın ama keyifli yüz, çok yakın
Ingredients: `references/nina.jpg` · Replik: 1

```
Shot: Extreme close-up of NINA at night under a streetlight, surprised but secretly amused expression, eyes sparkling, phone glow on her face, dreamy bokeh, final shot of the episode.
Characters: NINA is the person in the nina reference image.
Camera: very slow, subtle push-in.
Dialogue (Turkish, natural lip-sync):
Voice-over, NINA's inner thoughts (her lips do not move), in Turkish, slowly, smiling: "Sanırım bu şehirdeki ilk hatamı çoktan yapmıştım."
Audio: quiet night street, crickets, distant muffled party music. No background music.
Style: photorealistic cinematic film look, 35mm anamorphic lens, shallow depth of field, natural film grain, 16:9. No subtitles, no on-screen text, no logos.
```
