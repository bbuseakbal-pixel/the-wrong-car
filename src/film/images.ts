/**
 * SİNEMATİK SÜRÜM — GÖRSEL KATALOĞU
 * Her görsel public/film/<id>.jpg olarak konur (16:9, tercihen 1920x1080 veya üstü).
 * İstersen aynı ada sahip kısa bir video klip de koyabilirsin: public/film/clips/<id>.mp4
 * (görselden video üreten bir araçla; varsa fotoğraf yerine klip kullanılır).
 * Bu dosyadan `npm run film:prompts` ile PROMPTS.md üretilir.
 */

export type ImgChar = "nina" | "harry" | "emma" | "olivia" | "car";

export type ImageSpec = {
  id: string;
  scene: number;
  tr: string; // Türkçe kısa açıklama
  chars: ImgChar[];
  prompt: string; // İngilizce görsel prompt'u (stil bloğu otomatik eklenir)
};

export const STYLE =
  "Cinematic film still from a modern American university romantic-comedy drama, shot on 35mm anamorphic lens, shallow depth of field, soft natural film grain, subtle teal-and-warm color grade, photorealistic, highly detailed skin texture, 16:9 widescreen composition, no text, no captions, no logos, no watermark.";

export const CHARACTER_BIBLE: Record<ImgChar, string> = {
  nina:
    "NINA CARTER (reference: nina.jpg) — young woman in her early twenties, long voluminous wavy chestnut-brown hair, hazel-green eyes, natural makeup, warm soft features. Day outfit: black leather jacket over a white crew-neck t-shirt, light-wash straight jeans, white sneakers, small black crossbody bag, thin gold necklace.",
  harry:
    "HARRY BLACKWOOD (reference: harry.jpg) — young man in his early twenties, tall and athletic, messy textured dark hair, blue-gray eyes, light stubble, sharp jawline, confident half-smile. Day outfit: black leather biker jacket, black crew-neck t-shirt, black jeans, black boots, silver watch.",
  emma:
    "EMMA (reference: emma.jpg) — young woman in her early twenties, long straight golden-blonde hair, blue eyes, big friendly smile. Day outfit: pastel pink cardigan over a white top, light-blue jeans, white sneakers, canvas tote bag.",
  olivia:
    "OLIVIA (reference: olivia.jpg) — young woman in her early twenties, sleek long straight dark-brown hair with a center part, green-gray eyes, poised and elegant, cool expression. Day outfit: black turtleneck, tailored black blazer, black trousers, black ankle boots, structured black handbag, small gold earrings.",
  car: "THE CAR (reference: car.jpg) — brand-new glossy black luxury mid-size SUV with slim headlights, flush door handles and large dark alloy wheels, spotless mirror-like paint.",
};

const I = (id: string, scene: number, tr: string, chars: ImgChar[], prompt: string): ImageSpec => ({ id, scene, tr, chars, prompt });

export const IMAGES: ImageSpec[] = [
  // ── SAHNE 1 — Kampüs, sabah
  I("s1_aerial", 1, "Kampüsün havadan geniş görüntüsü, sabah", [], "Aerial drone shot of a prestigious American university campus in the early morning, old red-brick buildings with white trim and a clock tower, wide green lawns, tree-lined paths, students walking and cycling, soft golden morning light, light haze."),
  I("s1_gate", 1, "Nina kampüs girişinden yürüyor, elinde kahve ve telefon", ["nina"], "Medium-wide tracking shot of NINA walking through the iron gates of the university entrance, holding a takeaway coffee cup in one hand and her phone in the other, looking around with curious, slightly nervous excitement, students blurred around her, morning sunlight."),
  I("s1_nina_cu", 1, "Nina yakın plan, heyecanlı ve gergin gülümseme", ["nina"], "Close-up of NINA on campus, looking up at the old buildings, a small nervous but excited smile, morning sun backlighting her wavy hair, blurred campus behind."),
  I("s1_bump", 1, "Nina bir öğrenciye çarpıyor, kitaplar düşüyor", ["nina"], "Dynamic medium shot on a campus path: NINA accidentally bumps into a young man carrying a stack of books, the books are mid-air falling to the ground, both surprised, NINA's coffee held up to avoid spilling, motion blur on the books."),
  I("s1_book", 1, "Nina kitabı geri veriyor, mahcup gülümseme", ["nina"], "Medium two-shot: NINA crouching slightly as she hands a fallen book back to a friendly young man with short brown hair and a green sweater, she smiles apologetically and embarrassed, other books on the path, warm morning light."),

  // ── SAHNE 2 — Kafeterya, öğleden sonra
  I("s2_cafe_wide", 2, "Kafeterya geniş plan, Nina pencere kenarında telefonla", ["nina"], "Wide shot of a bright modern university cafeteria with big windows, students at tables, NINA sitting alone at a table near the window scrolling through her phone, afternoon sunlight."),
  I("s2_girls", 2, "İki kız fısıldaşıyor, heyecanlı", [], "Medium shot of two young women in their twenties at a cafeteria table leaning towards each other and whispering excitedly, one with dark curly hair in a bun, one with a brown ponytail, dreamy gossiping expressions, afternoon light."),
  I("s2_harry_enters", 2, "Harry kafeteryaya giriyor, herkes ona bakıyor", ["harry"], "Slow-motion style medium-wide shot: HARRY walking into the cafeteria through glass doors with effortless confidence, hands in his jacket pockets, several students turning their heads to look at him, backlit by bright daylight from the doors."),
  I("s2_harry_friend", 2, "Harry arkadaşıyla selamlaşıyor", ["harry"], "Medium shot: HARRY greeting his friend JAKE (tall, athletic, dark skin, short black hair, blue hoodie) with a casual handshake and half-hug near a cafeteria table, relaxed smile."),
  I("s2_nina_look", 2, "Nina telefondan başını kaldırıp Harry'ye bakıyor", ["nina"], "Close-up of NINA at the cafeteria table glancing up from her phone, momentarily caught off guard, lips slightly parted, soft window light on her face, blurred background."),

  // ── SAHNE 3 — Otopark, gün batımı
  I("s3_lot_wide", 3, "Otopark geniş plan, gün batımı, öğrenciler arabalarına gidiyor", ["car"], "Wide shot of a university parking lot at golden-hour sunset, long shadows, students walking to their cars, brick campus buildings and trees in the background, THE CAR parked in the foreground."),
  I("s3_car_hero", 3, "Siyah SUV kahraman çekimi, gün batımı yansımaları", ["car"], "Low-angle hero shot of THE CAR parked alone in the parking lot at sunset, golden reflections sliding across its glossy black paint, lens flare."),
  I("s3_nina_walk", 3, "Nina elinde kahveyle otoparkta yürüyor, rahatlamış", ["nina"], "Medium tracking shot of NINA walking across the parking lot at sunset with her coffee, relieved tired smile after a long first day, golden backlight in her hair."),
  I("s3_cup_hood", 3, "Kahve bardağı kaputun üstünde, Nina çantasını karıştırıyor", ["nina", "car"], "Close-up insert: a takeaway coffee cup placed on the glossy black hood of THE CAR, in the background NINA frantically digging through her bag for her ringing phone, sunset reflections on the hood."),
  I("s3_lights", 3, "SUV farları yanıp sönüyor, kilit açılıyor", ["car"], "Front three-quarter shot of THE CAR as its headlights and indicators flash brightly while unlocking, dusk light, slight lens flare from the headlights."),
  I("s3_nina_startle", 3, "Nina irkiliyor, şaşkın yakın plan", ["nina"], "Close-up of NINA startled, jumping slightly, wide eyes, holding her phone, the flashing lights of the car reflected on her face, sunset."),
  I("s3_spill", 3, "Makro: kahve parlak siyah kaputa dökülüyor (ağır çekim)", ["car"], "Extreme close-up slow-motion macro shot: a takeaway coffee cup tipping over on the glossy black hood of THE CAR, brown coffee splashing and spreading across the mirror-like paint, droplets frozen in mid-air, golden sunset reflections."),
  I("s3_panic", 3, "Nina panikle kahveyi peçeteyle silmeye çalışıyor", ["nina", "car"], "Medium shot of NINA panicking, trying to wipe spilled coffee off the black hood of THE CAR with a handful of paper napkins, mouth open mid-'no!', comedic desperation, sunset."),
  I("s3_harry_walk", 3, "Harry arkadan yaklaşıyor, eller cebinde (alt açı)", ["harry"], "Low-angle medium shot of HARRY walking towards camera across the parking lot at sunset, hands in his pockets, one eyebrow raised, unimpressed but amused, golden backlight."),
  I("s3_nina_turn", 3, "Nina yavaşça dönüyor, suçlu yakalanmış ifade", ["nina"], "Close-up of NINA slowly turning around over her shoulder, caught red-handed, guilty awkward grimace, coffee-stained napkins in her hand, sunset light."),
  I("s3_harry_cu", 3, "Harry yakın plan, alaycı gülümseme, kaşı kalkık", ["harry"], "Close-up of HARRY in the parking lot at sunset, raised eyebrow and teasing half-smile, warm golden light on one side of his face, shallow depth of field."),
  I("s3_nina_cu", 3, "Nina yakın plan, sinirli ve inatçı", ["nina"], "Close-up of NINA arguing back, annoyed and stubborn expression, chin raised, sunset light, blurred black car behind her."),
  I("s3_two_shot", 3, "İkisi arabanın yanında karşı karşıya, kahveli kaput arada", ["nina", "harry", "car"], "Medium-wide two-shot of NINA and HARRY facing each other next to the coffee-covered hood of THE CAR in the parking lot at sunset, playful tension, he is amused, she is defensive."),
  I("s3_harry_door", 3, "Harry sürücü kapısını açmış, omzunun üstünden bakıyor", ["harry", "car"], "Medium shot of HARRY standing at the open driver's door of THE CAR, looking back over his shoulder with a smug smile, dusk sky."),
  I("s3_drive_away", 3, "SUV uzaklaşıyor, stop lambaları, Nina arkasından bakıyor", ["nina", "car"], "Wide shot from behind NINA: THE CAR driving away across the parking lot, red tail lights glowing in the dusk, NINA standing alone watching, arms crossed."),
  I("s3_missed_calls", 3, "Nina telefona bakıyor, cevapsız aramalar", ["nina"], "Close-up of NINA looking down at her glowing phone screen at dusk, exasperated sigh, phone light on her face."),

  // ── SAHNE 4 — Kampüs kafesi, ertesi sabah
  I("s4_cafe_ext", 4, "Kafe dış mekân, Nina dışarıdaki masada uygulamayla boğuşuyor", ["nina"], "Medium-wide shot of a cozy campus coffee shop exterior with outdoor tables and a striped awning in the morning, NINA sitting alone at a small table frowning at the university app on her phone, coffee in front of her."),
  I("s4_emma_arrive", 4, "Emma gülümseyerek masaya yaklaşıyor", ["emma"], "Medium shot of EMMA approaching an outdoor café table holding a coffee, big warm friendly smile, morning sunlight in her blonde hair."),
  I("s4_two_shot", 4, "Nina ve Emma masada sohbet ediyor", ["nina", "emma"], "Medium two-shot of NINA and EMMA sitting together at a small outdoor café table, chatting and laughing, coffees on the table, bright morning light, new-friendship warmth."),
  I("s4_emma_cu", 4, "Emma yakın plan, merakla soruyor / gülüyor", ["emma"], "Close-up of EMMA at the café table, leaning in with a mischievous curious grin, about to ask a juicy question, morning light."),
  I("s4_nina_choke", 4, "Nina kahvesi boğazında kalıyor", ["nina"], "Close-up of NINA nearly spitting out her coffee in surprise, coughing lightly, eyes wide, hand to her mouth, comedic shock, morning café background."),

  // ── SAHNE 5 — Koridor
  I("s5_hall_walk", 5, "Nina ve Emma kalabalık koridorda yürüyor", ["nina", "emma"], "Medium tracking shot of NINA (holding books) and EMMA walking side by side down a crowded university hallway lined with lockers, chatting, students passing, warm fluorescent and window light."),
  I("s5_harry_group", 5, "Harry iki arkadaşıyla koridorun sonunda", ["harry"], "Medium-wide shot of HARRY standing at the end of the hallway with two friends (JAKE: tall, dark skin, blue hoodie; and a red-haired guy in a green sweater), HARRY spotting someone and grinning."),
  I("s5_harry_cu", 5, "Harry yakın plan, koridor, eğlenen bakış", ["harry"], "Close-up of HARRY in the university hallway, amused teasing smile, eyes locked on someone just off-camera, lockers blurred behind."),
  I("s5_nina_cu", 5, "Nina yakın plan, koridor, laf sokan ifade", ["nina"], "Close-up of NINA in the hallway holding her books against her chest, unimpressed witty expression, one eyebrow slightly raised, lockers blurred behind."),
  I("s5_friend_laugh", 5, "Jake gülüyor", [], "Medium close-up of JAKE (tall athletic young man, dark skin, short black hair, blue hoodie) laughing out loud in a university hallway, lockers behind."),
  I("s5_two_shot", 5, "Harry ve Nina koridorda karşı karşıya, Emma arkada", ["nina", "harry", "emma"], "Medium two-shot in the hallway: HARRY and NINA facing each other in playful verbal sparring, EMMA slightly behind NINA trying not to laugh, lockers and students in the background."),
  I("s5_olivia_arrive", 5, "Olivia geliyor, Nina'yı tepeden tırnağa süzüyor", ["olivia"], "Medium shot of OLIVIA walking up through the hallway, coolly looking someone up and down with a polite but icy smile."),
  I("s5_olivia_cu", 5, "Olivia yakın plan, soğuk gülümseme", ["olivia"], "Close-up of OLIVIA in the university hallway, cool polite smile that doesn't reach her eyes, perfect sleek hair, lockers blurred behind."),
  I("s5_emma_shock", 5, "Emma şokta, Nina umursamaz", ["nina", "emma"], "Medium two-shot of EMMA staring at NINA in shock with her mouth open, NINA shrugging casually, hallway emptying behind them."),

  // ── SAHNE 6 — Yurt odası, akşam
  I("s6_dorm_call", 6, "Nina yatakta, görüntülü arama yapıyor", ["nina"], "Medium shot of NINA relaxing on a cozy sofa in her dorm room in the evening, video-calling on her phone held above her face, fairy lights on the wall, warm lamp light, dusk through the window, relaxed home clothes (oversized cream sweater)."),
  I("s6_mom", 6, "Annesi telefon ekranında (görüntülü arama karesi)", [], "Front-facing smartphone video-call frame of a warm caring woman in her late forties with shoulder-length chestnut-brown bob hair and hazel eyes, sitting in a homey kitchen, gentle worried smile, natural webcam lighting."),
  I("s6_nina_phone_cu", 6, "Nina telefona bakıyor, mesajları okuyor (ekran ışığı)", ["nina"], "Close-up of NINA sitting cross-legged on a cozy sofa in her dorm room in the evening, reading text messages on her phone, screen light on her face, trying not to smile, fairy lights bokeh behind, oversized cream sweater."),
  I("s6_wardrobe", 6, "Nina gardıroba bakıyor, kararsız", ["nina"], "Medium shot from behind NINA's shoulder as she slowly turns to look at her open wardrobe full of clothes in the dorm room, evening lamp light, a black dress hanging in the center."),

  // ── SAHNE 7 — Parti
  I("s7_party_wide", 7, "Öğrenci evi partisi geniş plan, renkli ışıklar", [], "Wide shot of a crowded American university house party at night, warm string lights mixed with pink and blue lights, young adults dancing and laughing, light haze in the air."),
  I("s7_nina_enter", 7, "Nina siyah elbisesiyle Emma'yla birlikte giriyor", ["nina", "emma"], "Medium shot of NINA in a simple elegant black slip dress entering the party next to EMMA (mustard yellow top, black skirt), NINA hesitant, EMMA excited, colorful party lights behind them."),
  I("s7_harry_cu", 7, "Harry partide, siyah tişört, kırmızı bardak", ["harry"], "Close-up of HARRY at the party wearing a fitted black t-shirt, holding a can of soda, surprised then amused expression, pink and blue party lights, shallow depth of field."),
  I("s7_nina_cu", 7, "Nina partide yakın plan, siyah elbise", ["nina"], "Close-up of NINA at the party in her black dress, witty half-smile, colorful party light reflections on her face and hair, bokeh background."),
  I("s7_two_shot", 7, "Harry ve Nina partide konuşuyor", ["nina", "harry"], "Medium two-shot of HARRY (black t-shirt) and NINA (black dress) talking close together at the house party, playful tension, colorful bokeh lights and dancing crowd behind them."),
  I("s7_olivia_arm", 7, "Olivia Harry'nin koluna giriyor, Nina izliyor", ["olivia", "harry", "nina"], "Medium shot at the party: OLIVIA in an elegant deep burgundy dress hooking her arm through HARRY's arm, HARRY glancing back at NINA, NINA in the foreground slightly out of focus."),
  I("s7_nina_watch", 7, "Nina, Harry'nin uzaklaşmasını izliyor", ["nina"], "Close-up of NINA in her black dress watching someone walk away through the crowd, conflicted expression, shaking her head slightly, colorful lights."),

  // ── SAHNE 8 — Gece sokak
  I("s8_street", 8, "Nina gece sessiz sokakta yürüyor, telefona bakıyor", ["nina"], "Wide shot of NINA in her black dress with her leather jacket over her shoulders walking alone down a quiet tree-lined university-town street at night, warm streetlights, the party house glowing in the distance behind her, looking at her phone."),
  I("s8_phone_hand", 8, "Elinde telefon, ekran ışığı (mesaj için)", ["nina"], "Over-the-shoulder close shot of NINA's hand holding a glowing smartphone at night on a dark street, the screen facing the camera but blank and bright, bokeh streetlights."),
  I("s8_nina_smile", 8, "Nina hafifçe gülümsüyor", ["nina"], "Close-up of NINA at night under a streetlight, reading her phone with a slight amused smile, glow of the screen on her face."),
  I("s8_final", 8, "Son çekim: şaşkın ama keyifli yüz, çok yakın", ["nina"], "Extreme close-up of NINA at night under a streetlight, surprised but secretly amused expression, eyes sparkling, phone glow on her face, dreamy bokeh, final shot of the episode."),
];
