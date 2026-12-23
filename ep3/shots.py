import json
C={l.split()[0]:l.split()[1] for l in open('/home/user/the-wrong-car/ep3/chars/jobs.txt')}
CAR='11608197-cc32-4678-b5b9-d9e7c756f635'
STY="3D animated feature film still, stylized Pixar-like 3D animation, characters exactly matching the character design references (same faces, hair, outfits), expressive faces, cinematic lighting, shallow depth of field, 16:9 frame, no text, no captions. "
DORM="cozy college dorm room with two beds, fairy lights, posters, plants"
CAFE="warm campus cafe with wooden tables, big windows, plants"
ST="abandoned 1920s brick train station overgrown with ivy, broken glass roof, rusty rails, golden afternoon light"
ROOF="half-ruined rooftop of an old brick train station overlooking a city skyline at orange sunset"
PARK="campus parking lot with trees, morning sunlight"
CAMP="grand stone campus building entrance with steps and trimmed hedges, overcast daylight"
NIGHT="dorm room at night, dark, lit only by a phone screen and a small bedside lamp"
S=[
# id, chars, prompt, clip motion (or None)
("s1a","nina emma",f"{DORM} at dawn, pale blue light through window. Wide shot: NINA sits upright in bed with dark circles under her eyes, staring at her glowing phone; EMMA asleep in the other bed hugging a pillow. Both in pajamas.","slow push-in toward Nina, dawn light flickers softly, Emma shifts in her sleep"),
("s1b","emma",f"{DORM}, morning. Medium shot: EMMA in pastel pajamas sitting up in bed, stretching and yawning, messy blonde hair, sleepy squint.",None),
("s1c","nina",f"{DORM}, morning. Over-the-shoulder close-up: NINA's hand holding a phone whose screen shows a long-lens photo of a girl and a boy talking beside a black car at night. Nina's tired face blurred in foreground.",None),
("s1d","nina emma",f"{DORM}, morning. EMMA leaps out of bed in shock holding Nina's phone, eyes huge, mouth open; NINA sits on her bed watching grimly. Comedic energy.","Emma jumps up from the bed in shock staring at the phone, hair bouncing"),
("s1e","nina",f"{DORM}, morning light. Close-up: NINA in pajamas sitting in bed, angry frown, jaw set, holding phone, tired eyes.",None),
("s1f","emma",f"{DORM}, morning. EMMA sitting cross-legged on her bed, confidently counting a plan on her fingers, mischievous smug smile.",None),
("s1g","nina",f"{DORM}, bright morning. NINA standing by the window pulling on her navy blazer, determined expression, sunlight on her face.",None),
("s2a","olivia",f"{CAFE}, daytime. Wide shot: OLIVIA sitting alone at a window table reading a hardcover book, elegant, cool expression, a cup of tea.","slow dolly toward Olivia reading, steam rises from her tea, people pass in background"),
("s2b","nina olivia",f"{CAFE}. NINA standing over Olivia's table, slapping her phone down on the table; OLIVIA looks up from her book, smug raised eyebrow.",None),
("s2c","olivia",f"{CAFE}. Close-up: OLIVIA staring down at a phone, her smug expression melting into genuine shock, lips parted.",None),
("s2d","nina",f"{CAFE}. Medium shot: NINA standing, arms crossed, skeptical sarcastic look, one eyebrow raised.",None),
("s2e","olivia",f"{CAFE}. Close-up of OLIVIA's hand holding out her own phone; its screen shows a photo of a dark-haired girl and a dark-haired boy laughing while walking on campus. Olivia's face soft in background.",None),
("s2f","nina olivia",f"{CAFE}. NINA and OLIVIA now sitting across from each other at the table, Olivia speaking softly with a bittersweet smile, Nina listening surprised.",None),
("s2g","olivia",f"{CAFE}. OLIVIA standing up holding her book, pausing to look back over her shoulder with a serious warning look.",None),
("s2h","nina",f"{CAFE}. NINA alone at the table, chin on her hand, thoughtful and wry expression, empty chair opposite.",None),
("s3a","nina harry",f"{ST}. Wide establishing shot: HARRY holding a sketchbook and NINA with a vintage camera around her neck walking along the overgrown platform toward the station hall.","camera slowly cranes down as Harry and Nina walk along the platform, leaves drift in the golden light"),
("s3b","harry",f"{ST}. HARRY spreading his arms toward the ruined station hall, excited proud smile, sketchbook under his arm.",None),
("s3c","nina",f"{ST}. Low angle: NINA looking up at the ivy-covered iron roof in awe, camera around her neck, light rays falling on her face.",None),
("s3d","nina harry",f"{ST}. HARRY sitting on a broken bench sketching the arches in his sketchbook; in foreground NINA secretly raises her camera to photograph him.","Nina raises her camera and takes a photo, Harry looks up from his sketchbook and notices her"),
("s3e","harry",f"{ST}. Medium close-up: HARRY with sketchbook, teasing knowing smirk, one eyebrow raised.",None),
("s3f","nina",f"{ST}. Close-up: NINA lowering her camera, blushing, embarrassed awkward smile, looking away.",None),
("s3g","emma jake",f"{ST}, entrance. EMMA and JAKE walking in holding ice cream cones, JAKE waving enthusiastically and shouting, EMMA rolling her eyes.","Jake waves his ice cream excitedly while walking in, Emma shakes her head"),
("s3h","emma jake",f"{ST}. EMMA scolding JAKE with an annoyed look; JAKE licking his ice cream with a goofy proud grin.",None),
("s3i","nina emma",f"{ST}. EMMA giggling then quickly covering her mouth; NINA next to her raising an eyebrow with a sly teasing smile.",None),
("s4a","nina harry",f"{ROOF}. Wide shot from behind: NINA and HARRY sitting side by side on the edge of the broken roof, silhouetted against the huge orange sun and city.","slow push toward Nina and Harry on the roof, birds fly across the orange sunset sky"),
("s4b","harry",f"{ROOF}. Profile close-up: HARRY looking at the sunset, thoughtful and sad, warm orange rim light.",None),
("s4c","nina",f"{ROOF}. Close-up: NINA looking at Harry with gentle concern, sunset light on her face.",None),
("s4d","",f"Close-up insert of an open sketchbook page held in a young man's hands on a rooftop at sunset: a beautiful pencil sketch of a young woman with long wavy hair in a cafe holding a coffee cup. Stylized 3D animated film look.",None),
("s4e","nina harry",f"{ROOF}. Two-shot: NINA laughing surprised looking at the sketchbook, HARRY rubbing his neck embarrassed and blushing.",None),
("s4f","nina harry",f"{ROOF}. Intimate close two-shot: NINA and HARRY slowly leaning toward each other, faces close, golden backlight, romantic.","Nina and Harry slowly lean toward each other, then Nina's phone lights up and she pulls back"),
("s4g","nina",f"{ROOF}, dusk. NINA looking down at her buzzing glowing phone in her hand, romantic mood broken, worried frown.",None),
("s4h","",f"High angle view from a rooftop at dusk: across the street below an old station, a black luxury sedan with fully tinted windows is parked under a streetlight, ominous.","the black car with tinted windows slowly pulls away from the curb and drives off into the dusk"),
("s4i","nina",f"{ROOF}, dusk. Close-up: NINA frozen, scared wide eyes staring down over the edge, wind in her hair.",None),
("s5a","nina emma olivia",f"{DORM} at night, warm lamp light. NINA, EMMA and OLIVIA sitting together on a bed; EMMA side-eyeing OLIVIA suspiciously, OLIVIA unbothered.",None),
("s5b","nina",f"{DORM} at night. NINA sitting on the bed holding up her phone, determined detective expression.",None),
("s5c","olivia",f"{DORM} at night. Close-up: OLIVIA's eyes widening in realization, hand at her mouth.",None),
("s5d","emma",f"{DORM} at night. EMMA hugging a pillow, shocked gasp, huge eyes.",None),
("s5e","nina",f"{DORM} at night. NINA hugging her knees on the bed, worried and torn, lamp light.",None),
("s5f","",f"A cheerful woman about 50 with a chestnut-brown bob, mint-green sweater and glasses on her head, waving happily at the camera in a cozy kitchen, framed like a video call. Stylized 3D animation, character design reference.",None),
("s5g","nina emma olivia",f"{DORM} at night. NINA, EMMA and OLIVIA squeezed together waving at a phone held up for a video call, Emma beaming, Olivia politely smiling.",None),
("s5h","nina",f"{DORM} at night. NINA smiling softly at her phone, touched, warm lamp glow.",None),
("s6a","nina harry",f"{PARK}. HARRY leaning against his glossy black luxury SUV; NINA walking toward him holding two takeaway coffee cups.","Nina walks toward Harry holding two coffees, Harry pushes off the car and smiles"),
("s6b","harry",f"{PARK}. HARRY leaning on the black SUV, playful teasing grin, arms crossed.",None),
("s6c","nina harry",f"{PARK}. NINA nervously handing Harry a coffee while holding out her phone with the other hand.",None),
("s6d","harry",f"{PARK}. Close-up: HARRY reading a phone, his face darkening with shock and anger.",None),
("s6e","harry",f"{PARK}. HARRY angrily striking the door of the black SUV with his fist, then wincing in regret.","Harry hits the car door with his fist in anger, then shakes his hand and regrets it"),
("s6f","nina harry",f"{PARK}. NINA gently placing her hand on Harry's arm, warm brave smile; HARRY looking at her.",None),
("s6g","harry",f"{PARK}. Close-up: HARRY looking at Nina, determined and softened, small smile.",None),
("s6h","nina harry",f"{PARK}. NINA and HARRY standing by the SUV holding coffees, laughing together.",None),
("s7a","",f"{CAMP}. A black luxury sedan with tinted windows and a license plate reading 34 BLK pulls up in front of the campus steps.","the black sedan rolls up and stops in front of the steps"),
("s7b","dad",f"{CAMP}. A chauffeur in a cap opens the rear door of the black sedan and MR. BLACKWOOD steps out, buttoning his charcoal suit, cold stare.","Mr. Blackwood steps out of the car and buttons his jacket, the chauffeur holds the door"),
("s7c","nina harry dad",f"{CAMP}. MR. BLACKWOOD facing HARRY and NINA on the steps, looking down at Nina with cold polite disdain.",None),
("s7d","nina",f"{CAMP}. Medium close-up: NINA lifting her chin, confident, steady eyes.",None),
("s7e","harry",f"{CAMP}. HARRY confronting his father, angry, fists clenched.",None),
("s7f","dad",f"{CAMP}. Close-up: MR. BLACKWOOD stern and commanding, cold blue-gray eyes.",None),
("s7g","harry dad",f"{CAMP}. HARRY handing his open sketchbook to his father; MR. BLACKWOOD looks down at a pencil drawing of an old train station, his face softening for the first time.","Mr. Blackwood looks at the sketch and his stern face slowly softens"),
("s7h","harry",f"{CAMP}. Close-up: HARRY with a warm, sad smile, eyes glistening.",None),
("s7i","dad",f"{CAMP}. MR. BLACKWOOD closing the sketchbook and turning toward the black sedan, hesitating, back half turned.",None),
("s7j","emma jake olivia",f"{CAMP}. EMMA, JAKE and OLIVIA peeking out from behind a trimmed hedge, spying; JAKE popping up excitedly.","Jake pops up from behind the hedge cheering, Emma tries to pull him back down"),
("s7k","emma jake",f"{CAMP}. EMMA laughing openly and freely; JAKE grinning proudly beside her.",None),
("s8a","nina",f"{NIGHT}. NINA lying in bed smiling at her phone, which shows a sunset photo taken from a rooftop.","Nina smiles at her phone in bed, the glow on her face, she sighs happily"),
("s8b","nina",f"{NIGHT}. NINA reaching to switch off the bedside lamp, pausing as her phone vibrates on the pillow.",None),
("s8c","nina",f"{NIGHT}. Close-up: NINA sitting bolt upright in bed, pale and shocked, face lit cold blue by the phone screen.","slow push-in on Nina's shocked face lit by the phone"),
("s8d","",f"Night street outside a dorm building, view from below a lit window; across the street in the shadows, a silhouetted figure holding a camera with a long lens. Mysterious, stylized 3D animated film.",None),
]
json.dump([dict(id=a,chars=b.split(),prompt=c,motion=d) for a,b,c,d in S],open('/home/user/the-wrong-car/ep3/shots.json','w'),indent=1)
reqs=[]
for i,(a,b,c,d) in enumerate(S):
    m=[{"value":C[x],"role":"image_references"} for x in b.split()]
    if a.startswith('s6'): m.append({"value":CAR,"role":"image_references"})
    if a=='s5f': m=[{"value":C['mom'],"role":"image_references"}]
    reqs.append({"index":i,"params":{"model":"auto","use_case":"film_story","aspect_ratio":"16:9","prompt":STY+c,"medias":m}})
for k in range(0,len(reqs),12):
    json.dump(reqs[k:k+12],open(f'/home/user/the-wrong-car/ep3/shots/req{k//12}.json','w'),ensure_ascii=False)
print(len(S), sum(1 for s in S if s[3]))
