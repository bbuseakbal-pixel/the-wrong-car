import json
C={l.split()[0]:l.split()[1] for l in open('/home/user/the-wrong-car/ep4/chars/jobs.txt')}
CAR='11608197-cc32-4678-b5b9-d9e7c756f635'
STY="3D animated feature film still, stylized Pixar-like 3D animation, characters exactly matching the character design references (same faces, hair, outfits), expressive faces, cinematic lighting, shallow depth of field, 16:9 frame, no text, no captions. "
NIGHT="cozy college dorm room at midnight, dark, fairy lights, lit by a laptop screen and a small desk lamp"
CARIN="interior of a black luxury SUV parked on a quiet campus street, daytime, soft window light"
CAFE="warm campus cafe with wooden tables, big windows, plants"
ST="abandoned 1920s brick train station overgrown with ivy, broken glass roof, rusty rails and an old rusty train wagon, orange sunset light"
ROOF="half-ruined rooftop of an old brick train station overlooking a city skyline at orange sunset"
OPP="old brick building across the street from the train station, sunset"
GAL="bright modern campus art gallery with white walls covered in large framed photographs of an old train station and architectural restoration drawings, evening crowd of students"
OUT="outside the campus gallery entrance at dusk, string lights, students chatting"
PARK="campus parking lot with trees, bright morning sunlight"
S=[
# --- S1 dorm midnight
("s1a","nina",f"{NIGHT}. NINA in pajamas hunched at her desk in front of a laptop whose screen shows a grid of mysterious long-lens photos (a black car in rain, a rooftop, a train station). Determined face lit blue.","slow push-in toward Nina at the laptop, screen light flickers on her face"),
("s1b","nina emma",f"{NIGHT}. EMMA in pastel pajamas shuffles up behind Nina half asleep, rubbing her eyes, messy blonde hair; NINA turns toward her.",None),
("s1c","nina",f"{NIGHT}. Close-up: NINA pointing at the laptop screen excitedly, analytical, eyes bright.",None),
("s1d","",f"Extreme close-up of a laptop screen showing a zoomed-in rainy photo of a black car window; in the reflection on the wet glass, a tiny hand holding an umbrella with a small silver camera-shaped pendant necklace dangling from the wrist. Stylized 3D animation.","slow zoom into the reflection on the car window, rain drops slide down"),
("s1e","emma",f"{NIGHT}. Close-up: EMMA leaning toward the screen, whispering, eyes wide, hand over mouth.",None),
("s1f","nina",f"{NIGHT}. Close-up: NINA with a small determined smile, laptop glow on her face, narrowed eyes.",None),
# --- S2 car
("s2a","nina harry",f"{CARIN}. HARRY in the driver's seat, phone on speaker mounted on the dashboard; NINA in the passenger seat holding two coffee cups with lids. Tense mood.","subtle handheld camera, Harry stares at the phone on the dashboard, Nina glances at him"),
("s2b","",f"{CARIN}. Close-up of a smartphone on the dashboard mount, screen showing an incoming call labeled with a small father icon, speakerphone on. Stylized 3D animation, no readable text.",None),
("s2c","harry",f"{CARIN}. Close-up: HARRY gripping the steering wheel, shocked and angry, jaw clenched.",None),
("s2d","dad",f"Luxurious dark office with tall windows at dusk. MR. BLACKWOOD standing at the window holding a phone to his ear, cold but troubled expression.",None),
("s2e","harry",f"{CARIN}. HARRY leaning his forehead on the steering wheel after the call, sad and stunned.","Harry slowly leans his forehead onto the steering wheel and sighs"),
("s2f","nina",f"{CARIN}. NINA handing Harry a coffee cup, warm encouraging smile.",None),
("s2g","nina harry",f"{CARIN}. HARRY and NINA smiling at each other over coffee cups, a warm moment.",None),
# --- S3 cafe
("s3a","nina harry emma jake olivia",f"{CAFE}. Wide shot: NINA, HARRY, EMMA, JAKE and OLIVIA crowded around one table covered with printed photos, a map, and Jake's ice cream cone. Team planning.","slow dolly around the table, friends lean in over the photos"),
("s3b","olivia",f"{CAFE}. Close-up: OLIVIA tapping her chin thoughtfully, looking at a photo.",None),
("s3c","jake",f"{CAFE}. JAKE holding an ice cream cone, raising his hand eagerly, goofy grin.",None),
("s3d","emma",f"{CAFE}. EMMA rolling her eyes at Jake, annoyed but fond.",None),
("s3e","nina",f"{CAFE}. Close-up: NINA's eyes widening in realization, leaning forward.",None),
("s3f","harry",f"{CAFE}. HARRY frowning curiously, arms crossed, looking at Nina.",None),
("s3g","nina harry emma jake olivia",f"{CAFE}. All five friends exchange shocked looks across the table, frozen.",None),
("s3h","nina",f"{CAFE}. NINA confidently explaining a plan, pointing at a map on the table.",None),
("s3i","jake emma",f"{CAFE}. JAKE excitedly pulling a camouflage bandana on his head; EMMA beside him facepalming, smirking.",None),
# --- S4 station trap
("s4a","nina harry",f"{ROOF}. NINA and HARRY sitting close on the rooftop edge, posing romantically but awkwardly, sunset behind them.","slow push-in, warm sunset light, Nina and Harry shift awkwardly closer"),
("s4b","emma jake",f"{ST}. EMMA and JAKE hiding behind an old rusty train wagon, peeking out; JAKE holding an ice cream cone.",None),
("s4c","olivia",f"{OPP}. OLIVIA standing at a building corner holding up her phone, spying, focused.",None),
("s4d","nina harry",f"{ROOF}. Close-up: HARRY whispering to NINA; NINA blushing and flustered.",None),
("s4e","nina",f"{ROOF}. NINA looking at her vibrating phone, tense, sunset light.",None),
("s4f","",f"{OPP}. A half-open second floor window; inside, a hooded figure in a dark gray hoodie aims a camera with a huge telephoto lens. Face hidden in shadow. Mysterious.","slow push-in on the hooded figure in the window, the lens glints"),
("s4g","jake emma",f"{ST}. JAKE leaping out from behind the train wagon shouting, his ice cream flying out of his hand, slipping on it; EMMA reaching to catch him.","Jake jumps out, slips on his dropped ice cream and falls backward into Emma's arms"),
("s4h","jake emma",f"{ST}. Comedic shot: JAKE lying in EMMA's arms like a fainted hero, ice cream on the ground, Emma surprised.",None),
("s4i","",f"Dim old brick staircase. A hooded figure in a gray hoodie running down the stairs; a small silver camera-shaped pendant necklace snaps from their neck and flies through the air. Dynamic motion.","the hooded figure runs down the stairs, the silver necklace snaps and falls"),
("s4j","",f"Close-up: a small silver camera-shaped pendant necklace with a broken chain lying on dusty old stone steps, a ray of sunset light on it.",None),
("s4k","olivia chloe",f"{ST}, station exit. The hooded figure in a gray hoodie stops; OLIVIA blocks the way in front, arms crossed. The figure's face still hidden.",None),
("s4l","chloe",f"{ST}. CHLOE slowly pulling down the hood of her gray hoodie, revealing her round glasses and straight bangs, trembling, calm sad face.","she slowly pulls down her hood, revealing her face and glasses"),
# --- S5 platform confession
("s5a","nina harry emma olivia chloe",f"{ST}, platform. CHLOE in a gray hoodie clutching a camera to her chest, surrounded by NINA, HARRY, OLIVIA and EMMA. Emotional standoff.",None),
("s5b","harry",f"{ST}. Close-up: HARRY stunned, disbelieving.",None),
("s5c","chloe",f"{ST}. Close-up: CHLOE with a bittersweet sad smile, eyes glistening behind her round glasses, hoodie down.",None),
("s5d","olivia",f"{ST}. OLIVIA angry, pointing at Chloe.",None),
("s5e","chloe",f"{ST}. CHLOE looking down ashamed, hugging her camera, tears forming.",None),
("s5f","harry",f"{ST}. HARRY speaking gently but firmly, regretful, hand on chest.",None),
("s5g","chloe",f"{ST}. Close-up: CHLOE crying, removing a small memory card from her camera with shaking fingers.","she pulls the memory card out of the camera, crying"),
("s5h","nina chloe",f"{ST}. CHLOE handing the tiny memory card to NINA; NINA receives it with kind eyes.",None),
("s5i","nina",f"{ST}. Close-up: NINA speaking warmly and kindly, sunset backlight.",None),
("s5j","jake emma",f"{ST}. JAKE still lying in EMMA's arms on the ground, looking up at her with hopeful puppy eyes; EMMA blushing.",None),
# --- S6 gallery
("s6a","chloe",f"{GAL}. Wide shot of the exhibition; in a corner CHLOE in her mustard cardigan stands shyly but proudly in front of a small wall of her own photographs.","slow dolly through the gallery crowd past the large photos"),
("s6b","nina harry",f"{GAL}. NINA and HARRY standing side by side in front of their exhibition wall of station photos and restoration drawings, nervous and proud.",None),
("s6c","dad",f"{GAL}. MR. BLACKWOOD in a charcoal suit appears in the doorway; the crowd falls quiet and turns.","Mr. Blackwood walks in, the crowd turns and goes silent"),
("s6d","dad",f"{GAL}. MR. BLACKWOOD studying a large architectural restoration drawing of the old train station with a rooftop terrace, softening face.",None),
("s6e","dad",f"{GAL}. MR. BLACKWOOD looking at a large framed photograph of a young man sitting on a rooftop at sunset, moved.",None),
("s6f","nina",f"{GAL}. NINA blushing, flustered, tucking hair behind her ear.",None),
("s6g","harry dad",f"{GAL}. HARRY hugging his father; MR. BLACKWOOD stiff at first, then placing his hand on his son's back, eyes closed.","Harry hugs his father, the father stands stiff, then slowly puts his hand on his son's back"),
("s6h","nina dad",f"{GAL}. MR. BLACKWOOD almost smiling at NINA, offering a polite nod; NINA laughing softly.",None),
# --- S7 video call
("s7a","nina",f"{OUT}. NINA holding up her phone on a video call, smiling; in the background friends share ice cream and coffee.",None),
("s7b","mom",f"Cozy family kitchen, video call frame style. NINA'S MOM excitedly holding the phone too close to her face, thrilled, hands on cheeks.",None),
("s7c","nina harry",f"{OUT}. HARRY leaning in next to NINA, waving politely at her phone screen; Nina embarrassed and happy.",None),
("s7d","emma jake olivia chloe",f"{OUT}. In the background: EMMA and JAKE sharing one ice cream; OLIVIA and CHLOE chatting with coffee cups, friendly.",None),
# --- S8 rooftop
("s8a","nina harry",f"{ROOF}. Wide shot: NINA and HARRY sitting together on the rooftop edge, two phones lying face down beside them, city glowing orange.","slow push-in, sunset glows, wind moves Nina's hair"),
("s8b","harry",f"{ROOF}. Close-up: HARRY looking at Nina tenderly, warm sunset light.",None),
("s8c","nina",f"{ROOF}. Close-up: NINA laughing softly, looking at Harry, golden light.",None),
("s8d","nina harry",f"{ROOF}. NINA and HARRY leaning toward each other, about to kiss, silhouetted against the sunset.","they lean in slowly and kiss"),
("s8e","nina harry",f"{ROOF}. Very wide aerial shot pulling back: the old station rooftop with two small figures kissing, the whole city skyline and orange sky.","camera pulls back slowly into the sky revealing the city"),
# --- S9 parking lot
("s9a","nina harry",f"{PARK}. NINA walking toward a black SUV carrying two coffee cups; HARRY leaning against the car waiting, smiling.",None),
("s9b","nina",f"{PARK}. NINA tripping on a small stone, one coffee cup flying into the air, comic shock.","Nina trips, a coffee cup flies through the air"),
("s9c","",f"{PARK}. Close-up: coffee splashing across the shiny hood of a black SUV.",None),
("s9d","nina harry",f"{PARK}. NINA and HARRY staring at the coffee on the hood, then bursting into laughter together beside the black SUV.","they look at the hood, then at each other, and burst out laughing"),
("s9e","nina harry",f"{PARK}. HARRY opening the passenger door of the black SUV for NINA, gentleman smile.",None),
("s9f","",f"{PARK}. The black SUV driving away down a tree-lined road in bright sunlight, a small coffee stain shining on the hood.","the black SUV drives away into the sunlight"),
]
json.dump([dict(id=a,chars=b.split(),prompt=c,motion=d) for a,b,c,d in S],open('/home/user/the-wrong-car/ep4/shots.json','w'),indent=1)
reqs=[]
for i,(a,b,c,d) in enumerate(S):
    m=[{"value":C[x],"role":"image_references"} for x in b.split()]
    if a.startswith(('s2','s9')) and a not in ('s2d',): m.append({"value":CAR,"role":"image_references"})
    if a in('s4f','s4i','s4j'): m=[{"value":C['chloe'],"role":"image_references"}] if a!='s4j' else []
    reqs.append({"index":i,"params":{"model":"auto","use_case":"film_story","aspect_ratio":"16:9","prompt":STY+c,"medias":m}})
for k in range(0,len(reqs),12):
    json.dump(reqs[k:k+12],open(f'/home/user/the-wrong-car/ep4/shots/req{k//12}.json','w'),ensure_ascii=False)
print(len(S), sum(1 for s in S if s[3]))
