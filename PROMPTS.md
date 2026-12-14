# THE WRONG CAR — Bölüm 1 · Görsel Üretim Rehberi

> Bu dosya `src/film/images.ts`'ten otomatik üretilir (`npm run film:prompts`).

## Nasıl kullanılır

1. Her görseli kullandığın yapay zekâ görsel aracında **16:9 yatay** ve mümkün olan en yüksek çözünürlükte (ideal 1920×1080 veya üstü) üret.
2. Karakter içeren görsellerde ilgili **referans görseli** (`references/nina.jpg`, `harry.jpg`, `emma.jpg`, `olivia.jpg`, `car.jpg`) araca ekle; yüzlerin ve kıyafetlerin tutarlı kalması için bu çok önemli.
3. Prompt'un sonuna aşağıdaki **STİL BLOĞU**'nu ve görseldeki karakterlerin **KARAKTER TARİFİ**'ni ekle (her görselin altında hazır birleştirilmiş hali var, direkt kopyala).
4. Dosyayı tam olarak belirtilen adla kaydet ve `public/film/` klasörüne koy (ör. `public/film/s3_spill.jpg`). `.jpg`, `.png`, `.webp` olabilir.
5. (İsteğe bağlı) Görseli bir görselden-videoya aracında 5–10 sn'lik klibe çevirirsen aynı adla `public/film/clips/` içine `.mp4` olarak koy; video o çekimde fotoğraf yerine klibi kullanır.

**Görsellerde yazı, logo, altyazı olmasın.** Telefon ekranları, mesajlar ve bildirimler videoda kodla ekleniyor.

## Stil bloğu

```
Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

## Karakter tarifleri

- **nina** — NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace.
- **harry** — HARRY BLACKWOOD (reference: harry.jpg) — young man in his early twenties, tall and athletic, messy textured dark hair, blue-gray eyes, light stubble, sharp jawline, confident half-smile. Day outfit: black leather biker jacket, black crew-neck t-shirt, black jeans, black boots, silver watch.
- **emma** — EMMA (reference: emma.jpg) — young woman in her early twenties, long straight golden-blonde hair, blue eyes, big friendly smile. Day outfit: pastel pink cardigan over a white top, light-blue jeans, white sneakers, canvas tote bag.
- **olivia** — OLIVIA (reference: olivia.jpg) — young woman in her early twenties, sleek long straight dark-brown hair with a center part, green-gray eyes, poised and elegant, cool expression. Day outfit: black turtleneck, tailored black blazer, black trousers, black ankle boots, structured black handbag, small gold earrings.
- **car** — THE CAR (reference: car.jpg) — brand-new glossy black luxury mid-size SUV with slim headlights, flush door handles and large dark alloy wheels, spotless mirror-like paint.

## Sahne 1 — Yeni Bir Başlangıç (Westbridge Üniversitesi — Ana Kampüs, Sabah) · 5 görsel

### `s1_aerial.jpg` — Kampüsün havadan geniş görüntüsü, sabah
Referans: — · Videoda 1 çekimde kullanılıyor

```
Aerial drone shot of a prestigious American university campus in the early morning, old red-brick buildings with white trim and a clock tower, wide green lawns, tree-lined paths, students walking and cycling, soft golden morning light, light haze. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s1_gate.jpg` — Nina kampüs girişinden yürüyor, elinde kahve ve telefon
Referans: `references/nina.jpg` · Videoda 1 çekimde kullanılıyor

```
Medium-wide tracking shot of NINA walking through the iron gates of the university entrance, holding a takeaway coffee cup in one hand and her phone in the other, looking around with curious, slightly nervous excitement, students blurred around her, morning sunlight. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s1_nina_cu.jpg` — Nina yakın plan, heyecanlı ve gergin gülümseme
Referans: `references/nina.jpg` · Videoda 2 çekimde kullanılıyor

```
Close-up of NINA on campus, looking up at the old buildings, a small nervous but excited smile, morning sun backlighting her wavy hair, blurred campus behind. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s1_bump.jpg` — Nina bir öğrenciye çarpıyor, kitaplar düşüyor
Referans: `references/nina.jpg` · Videoda 1 çekimde kullanılıyor

```
Dynamic medium shot on a campus path: NINA accidentally bumps into a young man carrying a stack of books, the books are mid-air falling to the ground, both surprised, NINA's coffee held up to avoid spilling, motion blur on the books. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s1_book.jpg` — Nina kitabı geri veriyor, mahcup gülümseme
Referans: `references/nina.jpg` · Videoda 1 çekimde kullanılıyor

```
Medium two-shot: NINA crouching slightly as she hands a fallen book back to a friendly young man with short brown hair and a green sweater, she smiles apologetically and embarrassed, other books on the path, warm morning light. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

## Sahne 2 — Kampüsün Kralı (Üniversite Kafeteryası, Öğleden Sonra) · 5 görsel

### `s2_cafe_wide.jpg` — Kafeterya geniş plan, Nina pencere kenarında telefonla
Referans: `references/nina.jpg` · Videoda 1 çekimde kullanılıyor

```
Wide shot of a bright modern university cafeteria with big windows, students at tables, NINA sitting alone at a table near the window scrolling through her phone, afternoon sunlight. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s2_girls.jpg` — İki kız fısıldaşıyor, heyecanlı
Referans: — · Videoda 1 çekimde kullanılıyor

```
Medium shot of two young women in their twenties at a cafeteria table leaning towards each other and whispering excitedly, one with dark curly hair in a bun, one with a brown ponytail, dreamy gossiping expressions, afternoon light. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s2_harry_enters.jpg` — Harry kafeteryaya giriyor, herkes ona bakıyor
Referans: `references/harry.jpg` · Videoda 1 çekimde kullanılıyor

```
Slow-motion style medium-wide shot: HARRY walking into the cafeteria through glass doors with effortless confidence, hands in his jacket pockets, several students turning their heads to look at him, backlit by bright daylight from the doors. HARRY BLACKWOOD (reference: harry.jpg) — young man in his early twenties, tall and athletic, messy textured dark hair, blue-gray eyes, light stubble, sharp jawline, confident half-smile. Day outfit: black leather biker jacket, black crew-neck t-shirt, black jeans, black boots, silver watch. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s2_harry_friend.jpg` — Harry arkadaşıyla selamlaşıyor
Referans: `references/harry.jpg` · Videoda 1 çekimde kullanılıyor

```
Medium shot: HARRY greeting his friend JAKE (tall, athletic, dark skin, short black hair, blue hoodie) with a casual handshake and half-hug near a cafeteria table, relaxed smile. HARRY BLACKWOOD (reference: harry.jpg) — young man in his early twenties, tall and athletic, messy textured dark hair, blue-gray eyes, light stubble, sharp jawline, confident half-smile. Day outfit: black leather biker jacket, black crew-neck t-shirt, black jeans, black boots, silver watch. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s2_nina_look.jpg` — Nina telefondan başını kaldırıp Harry'ye bakıyor
Referans: `references/nina.jpg` · Videoda 2 çekimde kullanılıyor

```
Close-up of NINA at the cafeteria table glancing up from her phone, momentarily caught off guard, lips slightly parted, soft window light on her face, blurred background. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

## Sahne 3 — Yanlış Araba (Üniversite Otoparkı, Gün Batımı) · 16 görsel

### `s3_lot_wide.jpg` — Otopark geniş plan, gün batımı, öğrenciler arabalarına gidiyor
Referans: `references/car.jpg` · Videoda 1 çekimde kullanılıyor

```
Wide shot of a university parking lot at golden-hour sunset, long shadows, students walking to their cars, brick campus buildings and trees in the background, THE CAR parked in the foreground. THE CAR (reference: car.jpg) — brand-new glossy black luxury mid-size SUV with slim headlights, flush door handles and large dark alloy wheels, spotless mirror-like paint. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s3_car_hero.jpg` — Siyah SUV kahraman çekimi, gün batımı yansımaları
Referans: `references/car.jpg` · Videoda 1 çekimde kullanılıyor

```
Low-angle hero shot of THE CAR parked alone in the parking lot at sunset, golden reflections sliding across its glossy black paint, lens flare. THE CAR (reference: car.jpg) — brand-new glossy black luxury mid-size SUV with slim headlights, flush door handles and large dark alloy wheels, spotless mirror-like paint. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s3_nina_walk.jpg` — Nina elinde kahveyle otoparkta yürüyor, rahatlamış
Referans: `references/nina.jpg` · Videoda 1 çekimde kullanılıyor

```
Medium tracking shot of NINA walking across the parking lot at sunset with her coffee, relieved tired smile after a long first day, golden backlight in her hair. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s3_cup_hood.jpg` — Kahve bardağı kaputun üstünde, Nina çantasını karıştırıyor
Referans: `references/nina.jpg`, `references/car.jpg` · Videoda 1 çekimde kullanılıyor

```
Close-up insert: a takeaway coffee cup placed on the glossy black hood of THE CAR, in the background NINA frantically digging through her bag for her ringing phone, sunset reflections on the hood. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. THE CAR (reference: car.jpg) — brand-new glossy black luxury mid-size SUV with slim headlights, flush door handles and large dark alloy wheels, spotless mirror-like paint. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s3_lights.jpg` — SUV farları yanıp sönüyor, kilit açılıyor
Referans: `references/car.jpg` · Videoda 1 çekimde kullanılıyor

```
Front three-quarter shot of THE CAR as its headlights and indicators flash brightly while unlocking, dusk light, slight lens flare from the headlights. THE CAR (reference: car.jpg) — brand-new glossy black luxury mid-size SUV with slim headlights, flush door handles and large dark alloy wheels, spotless mirror-like paint. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s3_nina_startle.jpg` — Nina irkiliyor, şaşkın yakın plan
Referans: `references/nina.jpg` · Videoda 1 çekimde kullanılıyor

```
Close-up of NINA startled, jumping slightly, wide eyes, holding her phone, the flashing lights of the car reflected on her face, sunset. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s3_spill.jpg` — Makro: kahve parlak siyah kaputa dökülüyor (ağır çekim)
Referans: `references/car.jpg` · Videoda 1 çekimde kullanılıyor

```
Extreme close-up slow-motion macro shot: a takeaway coffee cup tipping over on the glossy black hood of THE CAR, brown coffee splashing and spreading across the mirror-like paint, droplets frozen in mid-air, golden sunset reflections. THE CAR (reference: car.jpg) — brand-new glossy black luxury mid-size SUV with slim headlights, flush door handles and large dark alloy wheels, spotless mirror-like paint. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s3_panic.jpg` — Nina panikle kahveyi peçeteyle silmeye çalışıyor
Referans: `references/nina.jpg`, `references/car.jpg` · Videoda 1 çekimde kullanılıyor

```
Medium shot of NINA panicking, trying to wipe spilled coffee off the black hood of THE CAR with a handful of paper napkins, mouth open mid-'no!', comedic desperation, sunset. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. THE CAR (reference: car.jpg) — brand-new glossy black luxury mid-size SUV with slim headlights, flush door handles and large dark alloy wheels, spotless mirror-like paint. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s3_harry_walk.jpg` — Harry arkadan yaklaşıyor, eller cebinde (alt açı)
Referans: `references/harry.jpg` · Videoda 1 çekimde kullanılıyor

```
Low-angle medium shot of HARRY walking towards camera across the parking lot at sunset, hands in his pockets, one eyebrow raised, unimpressed but amused, golden backlight. HARRY BLACKWOOD (reference: harry.jpg) — young man in his early twenties, tall and athletic, messy textured dark hair, blue-gray eyes, light stubble, sharp jawline, confident half-smile. Day outfit: black leather biker jacket, black crew-neck t-shirt, black jeans, black boots, silver watch. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s3_nina_turn.jpg` — Nina yavaşça dönüyor, suçlu yakalanmış ifade
Referans: `references/nina.jpg` · Videoda 1 çekimde kullanılıyor

```
Close-up of NINA slowly turning around over her shoulder, caught red-handed, guilty awkward grimace, coffee-stained napkins in her hand, sunset light. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s3_harry_cu.jpg` — Harry yakın plan, alaycı gülümseme, kaşı kalkık
Referans: `references/harry.jpg` · Videoda 9 çekimde kullanılıyor

```
Close-up of HARRY in the parking lot at sunset, raised eyebrow and teasing half-smile, warm golden light on one side of his face, shallow depth of field. HARRY BLACKWOOD (reference: harry.jpg) — young man in his early twenties, tall and athletic, messy textured dark hair, blue-gray eyes, light stubble, sharp jawline, confident half-smile. Day outfit: black leather biker jacket, black crew-neck t-shirt, black jeans, black boots, silver watch. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s3_nina_cu.jpg` — Nina yakın plan, sinirli ve inatçı
Referans: `references/nina.jpg` · Videoda 9 çekimde kullanılıyor

```
Close-up of NINA arguing back, annoyed and stubborn expression, chin raised, sunset light, blurred black car behind her. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s3_two_shot.jpg` — İkisi arabanın yanında karşı karşıya, kahveli kaput arada
Referans: `references/nina.jpg`, `references/harry.jpg`, `references/car.jpg` · Videoda 3 çekimde kullanılıyor

```
Medium-wide two-shot of NINA and HARRY facing each other next to the coffee-covered hood of THE CAR in the parking lot at sunset, playful tension, he is amused, she is defensive. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. HARRY BLACKWOOD (reference: harry.jpg) — young man in his early twenties, tall and athletic, messy textured dark hair, blue-gray eyes, light stubble, sharp jawline, confident half-smile. Day outfit: black leather biker jacket, black crew-neck t-shirt, black jeans, black boots, silver watch. THE CAR (reference: car.jpg) — brand-new glossy black luxury mid-size SUV with slim headlights, flush door handles and large dark alloy wheels, spotless mirror-like paint. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s3_harry_door.jpg` — Harry sürücü kapısını açmış, omzunun üstünden bakıyor
Referans: `references/harry.jpg`, `references/car.jpg` · Videoda 1 çekimde kullanılıyor

```
Medium shot of HARRY standing at the open driver's door of THE CAR, looking back over his shoulder with a smug smile, dusk sky. HARRY BLACKWOOD (reference: harry.jpg) — young man in his early twenties, tall and athletic, messy textured dark hair, blue-gray eyes, light stubble, sharp jawline, confident half-smile. Day outfit: black leather biker jacket, black crew-neck t-shirt, black jeans, black boots, silver watch. THE CAR (reference: car.jpg) — brand-new glossy black luxury mid-size SUV with slim headlights, flush door handles and large dark alloy wheels, spotless mirror-like paint. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s3_drive_away.jpg` — SUV uzaklaşıyor, stop lambaları, Nina arkasından bakıyor
Referans: `references/nina.jpg`, `references/car.jpg` · Videoda 1 çekimde kullanılıyor

```
Wide shot from behind NINA: THE CAR driving away across the parking lot, red tail lights glowing in the dusk, NINA standing alone watching, arms crossed. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. THE CAR (reference: car.jpg) — brand-new glossy black luxury mid-size SUV with slim headlights, flush door handles and large dark alloy wheels, spotless mirror-like paint. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s3_missed_calls.jpg` — Nina telefona bakıyor, cevapsız aramalar
Referans: `references/nina.jpg` · Videoda 1 çekimde kullanılıyor

```
Close-up of NINA looking down at her glowing phone screen at dusk, exasperated sigh, phone light on her face. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

## Sahne 4 — İlk Arkadaş (Kampüs Kafesi, Ertesi Sabah) · 5 görsel

### `s4_cafe_ext.jpg` — Kafe dış mekân, Nina dışarıdaki masada uygulamayla boğuşuyor
Referans: `references/nina.jpg` · Videoda 1 çekimde kullanılıyor

```
Medium-wide shot of a cozy campus coffee shop exterior with outdoor tables and a striped awning in the morning, NINA sitting alone at a small table frowning at the university app on her phone, coffee in front of her. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s4_emma_arrive.jpg` — Emma gülümseyerek masaya yaklaşıyor
Referans: `references/emma.jpg` · Videoda 1 çekimde kullanılıyor

```
Medium shot of EMMA approaching an outdoor café table holding a coffee, big warm friendly smile, morning sunlight in her blonde hair. EMMA (reference: emma.jpg) — young woman in her early twenties, long straight golden-blonde hair, blue eyes, big friendly smile. Day outfit: pastel pink cardigan over a white top, light-blue jeans, white sneakers, canvas tote bag. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s4_two_shot.jpg` — Nina ve Emma masada sohbet ediyor
Referans: `references/nina.jpg`, `references/emma.jpg` · Videoda 5 çekimde kullanılıyor

```
Medium two-shot of NINA and EMMA sitting together at a small outdoor café table, chatting and laughing, coffees on the table, bright morning light, new-friendship warmth. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. EMMA (reference: emma.jpg) — young woman in her early twenties, long straight golden-blonde hair, blue eyes, big friendly smile. Day outfit: pastel pink cardigan over a white top, light-blue jeans, white sneakers, canvas tote bag. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s4_emma_cu.jpg` — Emma yakın plan, merakla soruyor / gülüyor
Referans: `references/emma.jpg` · Videoda 5 çekimde kullanılıyor

```
Close-up of EMMA at the café table, leaning in with a mischievous curious grin, about to ask a juicy question, morning light. EMMA (reference: emma.jpg) — young woman in her early twenties, long straight golden-blonde hair, blue eyes, big friendly smile. Day outfit: pastel pink cardigan over a white top, light-blue jeans, white sneakers, canvas tote bag. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s4_nina_choke.jpg` — Nina kahvesi boğazında kalıyor
Referans: `references/nina.jpg` · Videoda 1 çekimde kullanılıyor

```
Close-up of NINA nearly spitting out her coffee in surprise, coughing lightly, eyes wide, hand to her mouth, comedic shock, morning café background. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

## Sahne 5 — Beklenmedik Karşılaşma (Üniversite Koridoru, Öğleye Doğru) · 9 görsel

### `s5_hall_walk.jpg` — Nina ve Emma kalabalık koridorda yürüyor
Referans: `references/nina.jpg`, `references/emma.jpg` · Videoda 1 çekimde kullanılıyor

```
Medium tracking shot of NINA (holding books) and EMMA walking side by side down a crowded university hallway lined with lockers, chatting, students passing, warm fluorescent and window light. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. EMMA (reference: emma.jpg) — young woman in her early twenties, long straight golden-blonde hair, blue eyes, big friendly smile. Day outfit: pastel pink cardigan over a white top, light-blue jeans, white sneakers, canvas tote bag. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s5_harry_group.jpg` — Harry iki arkadaşıyla koridorun sonunda
Referans: `references/harry.jpg` · Videoda 1 çekimde kullanılıyor

```
Medium-wide shot of HARRY standing at the end of the hallway with two friends (JAKE: tall, dark skin, blue hoodie; and a red-haired guy in a green sweater), HARRY spotting someone and grinning. HARRY BLACKWOOD (reference: harry.jpg) — young man in his early twenties, tall and athletic, messy textured dark hair, blue-gray eyes, light stubble, sharp jawline, confident half-smile. Day outfit: black leather biker jacket, black crew-neck t-shirt, black jeans, black boots, silver watch. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s5_harry_cu.jpg` — Harry yakın plan, koridor, eğlenen bakış
Referans: `references/harry.jpg` · Videoda 6 çekimde kullanılıyor

```
Close-up of HARRY in the university hallway, amused teasing smile, eyes locked on someone just off-camera, lockers blurred behind. HARRY BLACKWOOD (reference: harry.jpg) — young man in his early twenties, tall and athletic, messy textured dark hair, blue-gray eyes, light stubble, sharp jawline, confident half-smile. Day outfit: black leather biker jacket, black crew-neck t-shirt, black jeans, black boots, silver watch. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s5_nina_cu.jpg` — Nina yakın plan, koridor, laf sokan ifade
Referans: `references/nina.jpg` · Videoda 5 çekimde kullanılıyor

```
Close-up of NINA in the hallway holding her books against her chest, unimpressed witty expression, one eyebrow slightly raised, lockers blurred behind. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s5_friend_laugh.jpg` — Jake gülüyor
Referans: — · Videoda 1 çekimde kullanılıyor

```
Medium close-up of JAKE (tall athletic young man, dark skin, short black hair, blue hoodie) laughing out loud in a university hallway, lockers behind. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s5_two_shot.jpg` — Harry ve Nina koridorda karşı karşıya, Emma arkada
Referans: `references/nina.jpg`, `references/harry.jpg`, `references/emma.jpg` · Videoda 2 çekimde kullanılıyor

```
Medium two-shot in the hallway: HARRY and NINA facing each other in playful verbal sparring, EMMA slightly behind NINA trying not to laugh, lockers and students in the background. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. HARRY BLACKWOOD (reference: harry.jpg) — young man in his early twenties, tall and athletic, messy textured dark hair, blue-gray eyes, light stubble, sharp jawline, confident half-smile. Day outfit: black leather biker jacket, black crew-neck t-shirt, black jeans, black boots, silver watch. EMMA (reference: emma.jpg) — young woman in her early twenties, long straight golden-blonde hair, blue eyes, big friendly smile. Day outfit: pastel pink cardigan over a white top, light-blue jeans, white sneakers, canvas tote bag. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s5_olivia_arrive.jpg` — Olivia geliyor, Nina'yı tepeden tırnağa süzüyor
Referans: `references/olivia.jpg` · Videoda 1 çekimde kullanılıyor

```
Medium shot of OLIVIA walking up through the hallway, coolly looking someone up and down with a polite but icy smile. OLIVIA (reference: olivia.jpg) — young woman in her early twenties, sleek long straight dark-brown hair with a center part, green-gray eyes, poised and elegant, cool expression. Day outfit: black turtleneck, tailored black blazer, black trousers, black ankle boots, structured black handbag, small gold earrings. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s5_olivia_cu.jpg` — Olivia yakın plan, soğuk gülümseme
Referans: `references/olivia.jpg` · Videoda 2 çekimde kullanılıyor

```
Close-up of OLIVIA in the university hallway, cool polite smile that doesn't reach her eyes, perfect sleek hair, lockers blurred behind. OLIVIA (reference: olivia.jpg) — young woman in her early twenties, sleek long straight dark-brown hair with a center part, green-gray eyes, poised and elegant, cool expression. Day outfit: black turtleneck, tailored black blazer, black trousers, black ankle boots, structured black handbag, small gold earrings. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s5_emma_shock.jpg` — Emma şokta, Nina umursamaz
Referans: `references/nina.jpg`, `references/emma.jpg` · Videoda 1 çekimde kullanılıyor

```
Medium two-shot of EMMA staring at NINA in shock with her mouth open, NINA shrugging casually, hallway emptying behind them. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. EMMA (reference: emma.jpg) — young woman in her early twenties, long straight golden-blonde hair, blue eyes, big friendly smile. Day outfit: pastel pink cardigan over a white top, light-blue jeans, white sneakers, canvas tote bag. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

## Sahne 6 — Davet (Nina'nın Yurt Odası, Akşam) · 4 görsel

### `s6_dorm_call.jpg` — Nina yatakta, görüntülü arama yapıyor
Referans: `references/nina.jpg` · Videoda 3 çekimde kullanılıyor

```
Medium shot of NINA lying on her bed in a cozy dorm room in the evening, video-calling on her phone held above her face, fairy lights on the wall, warm lamp light, dusk through the window, relaxed home clothes (oversized cream sweater). NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s6_mom.jpg` — Annesi telefon ekranında (görüntülü arama karesi)
Referans: — · Videoda 2 çekimde kullanılıyor

```
Front-facing smartphone video-call frame of a warm caring woman in her late forties with shoulder-length chestnut-brown bob hair and hazel eyes, sitting in a homey kitchen, gentle worried smile, natural webcam lighting. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s6_nina_phone_cu.jpg` — Nina telefona bakıyor, mesajları okuyor (ekran ışığı)
Referans: `references/nina.jpg` · Videoda 3 çekimde kullanılıyor

```
Close-up of NINA sitting cross-legged on her dorm bed in the evening, reading text messages on her phone, screen light on her face, trying not to smile, fairy lights bokeh behind, oversized cream sweater. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s6_wardrobe.jpg` — Nina gardıroba bakıyor, kararsız
Referans: `references/nina.jpg` · Videoda 1 çekimde kullanılıyor

```
Medium shot from behind NINA's shoulder as she slowly turns to look at her open wardrobe full of clothes in the dorm room, evening lamp light, a black dress hanging in the center. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

## Sahne 7 — Parti (Öğrenci Evi Partisi, Gece) · 7 görsel

### `s7_party_wide.jpg` — Öğrenci evi partisi geniş plan, renkli ışıklar
Referans: — · Videoda 1 çekimde kullanılıyor

```
Wide shot of a crowded American university house party at night, warm string lights mixed with pink and blue lights, young adults dancing and laughing, light haze in the air. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s7_nina_enter.jpg` — Nina siyah elbisesiyle Emma'yla birlikte giriyor
Referans: `references/nina.jpg`, `references/emma.jpg` · Videoda 1 çekimde kullanılıyor

```
Medium shot of NINA in a simple elegant black slip dress entering the party next to EMMA (mustard yellow top, black skirt), NINA hesitant, EMMA excited, colorful party lights behind them. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. EMMA (reference: emma.jpg) — young woman in her early twenties, long straight golden-blonde hair, blue eyes, big friendly smile. Day outfit: pastel pink cardigan over a white top, light-blue jeans, white sneakers, canvas tote bag. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s7_harry_cu.jpg` — Harry partide, siyah tişört, kırmızı bardak
Referans: `references/harry.jpg` · Videoda 5 çekimde kullanılıyor

```
Close-up of HARRY at the party wearing a fitted black t-shirt, holding a can of soda, surprised then amused expression, pink and blue party lights, shallow depth of field. HARRY BLACKWOOD (reference: harry.jpg) — young man in his early twenties, tall and athletic, messy textured dark hair, blue-gray eyes, light stubble, sharp jawline, confident half-smile. Day outfit: black leather biker jacket, black crew-neck t-shirt, black jeans, black boots, silver watch. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s7_nina_cu.jpg` — Nina partide yakın plan, siyah elbise
Referans: `references/nina.jpg` · Videoda 5 çekimde kullanılıyor

```
Close-up of NINA at the party in her black dress, witty half-smile, colorful party light reflections on her face and hair, bokeh background. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s7_two_shot.jpg` — Harry ve Nina partide konuşuyor
Referans: `references/nina.jpg`, `references/harry.jpg` · Videoda 2 çekimde kullanılıyor

```
Medium two-shot of HARRY (black t-shirt) and NINA (black dress) talking close together at the house party, playful tension, colorful bokeh lights and dancing crowd behind them. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. HARRY BLACKWOOD (reference: harry.jpg) — young man in his early twenties, tall and athletic, messy textured dark hair, blue-gray eyes, light stubble, sharp jawline, confident half-smile. Day outfit: black leather biker jacket, black crew-neck t-shirt, black jeans, black boots, silver watch. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s7_olivia_arm.jpg` — Olivia Harry'nin koluna giriyor, Nina izliyor
Referans: `references/olivia.jpg`, `references/harry.jpg`, `references/nina.jpg` · Videoda 1 çekimde kullanılıyor

```
Medium shot at the party: OLIVIA in an elegant deep burgundy dress hooking her arm through HARRY's arm, HARRY glancing back at NINA, NINA in the foreground slightly out of focus. OLIVIA (reference: olivia.jpg) — young woman in her early twenties, sleek long straight dark-brown hair with a center part, green-gray eyes, poised and elegant, cool expression. Day outfit: black turtleneck, tailored black blazer, black trousers, black ankle boots, structured black handbag, small gold earrings. HARRY BLACKWOOD (reference: harry.jpg) — young man in his early twenties, tall and athletic, messy textured dark hair, blue-gray eyes, light stubble, sharp jawline, confident half-smile. Day outfit: black leather biker jacket, black crew-neck t-shirt, black jeans, black boots, silver watch. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s7_nina_watch.jpg` — Nina, Harry'nin uzaklaşmasını izliyor
Referans: `references/nina.jpg` · Videoda 1 çekimde kullanılıyor

```
Close-up of NINA in her black dress watching someone walk away through the crowd, conflicted expression, shaking her head slightly, colorful lights. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

## Sahne 8 — Mesaj (Parti Evinin Dışı, Gece) · 4 görsel

### `s8_street.jpg` — Nina gece sessiz sokakta yürüyor, telefona bakıyor
Referans: `references/nina.jpg` · Videoda 1 çekimde kullanılıyor

```
Wide shot of NINA in her black dress with her leather jacket over her shoulders walking alone down a quiet tree-lined university-town street at night, warm streetlights, the party house glowing in the distance behind her, looking at her phone. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s8_phone_hand.jpg` — Elinde telefon, ekran ışığı (mesaj için)
Referans: `references/nina.jpg` · Videoda 3 çekimde kullanılıyor

```
Over-the-shoulder close shot of NINA's hand holding a glowing smartphone at night on a dark street, the screen facing the camera but blank and bright, bokeh streetlights. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s8_nina_smile.jpg` — Nina hafifçe gülümsüyor
Referans: `references/nina.jpg` · Videoda 2 çekimde kullanılıyor

```
Close-up of NINA at night under a streetlight, reading her phone with a slight amused smile, glow of the screen on her face. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```

### `s8_final.jpg` — Son çekim: şaşkın ama keyifli yüz, çok yakın
Referans: `references/nina.jpg` · Videoda 1 çekimde kullanılıyor

```
Extreme close-up of NINA at night under a streetlight, surprised but secretly amused expression, eyes sparkling, phone glow on her face, dreamy bokeh, final shot of the episode. NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace. Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.
```
