/**
 * SİNEMATİK SÜRÜM — ÇEKİM LİSTESİ (tek doğruluk kaynağı)
 * Her çekim bir görseli (images.ts) belirli bir kamera hareketiyle gösterir.
 * Aynı görsel farklı çekimlerde farklı kadrajla tekrar kullanılabilir.
 * Replik süreleri: seslendirme varsa kayıttan (voTimingData.ts), yoksa metin uzunluğundan.
 */
import type { SfxId } from "../data/types";

export type Speaker = "nina" | "harry" | "emma" | "olivia" | "mom" | "jake" | "student" | "girl1" | "girl2";

export type Line = { who: Speaker; text: string; vo?: boolean; tone?: string };

/** Kamera: zoom başlangıç/bitiş + odak noktası (0..1) başlangıç/bitiş */
export type Move = "in" | "out" | "left" | "right" | "up" | "down" | "still" | "slowin" | "punch";

export type ShotFx =
  | "flash" // beyaz patlama
  | "shake" // kamera sarsıntısı
  | "slowmo" // ağır çekim hissi (renk + vinyet + yavaş zoom)
  | "beep" // far yanıp sönme parlaması
  | "ring" // telefon çalıyor bildirimi
  | "missed" // cevapsız aramalar bildirimi
  | "sparkle" // yumuşak ışık parlaması
  | "dreamy"; // romantik bloom

export type Shot = {
  id: string;
  scene: number;
  img: string;
  move?: Move;
  focus?: [number, number]; // odak noktası (x,y 0..1)
  lines?: Line[];
  min?: number; // en az süre (sn)
  fx?: ShotFx[];
  sfx?: SfxId[]; // çekim başında çalar
  phone?: { mode: "chat" | "video" | "off"; title?: string };
  sms?: { from: "me" | "them"; text: string }[];
  note?: string; // ekranda sahne notu (italik)
  trans?: "cut" | "fade" | "whip" | "flash";
  /** Klip varsa klibin kendi sesinin seviyesi (0 = sessiz). Verilmezse 0.5. Klip sesi varken sfx çalmaz. */
  clipAudio?: number;
};

export type SceneMeta = { n: number; title: string; location: string; time: string; music: "campus" | "party" | "night"; grade: string };

export const SCENES: SceneMeta[] = [
  { n: 1, title: "Yeni Bir Başlangıç", location: "Westbridge Üniversitesi — Ana Kampüs", time: "Sabah", music: "campus", grade: "saturate(1.05) contrast(1.04) brightness(1.02)" },
  { n: 2, title: "Kampüsün Kralı", location: "Üniversite Kafeteryası", time: "Öğleden Sonra", music: "campus", grade: "saturate(1.02) contrast(1.05)" },
  { n: 3, title: "Yanlış Araba", location: "Üniversite Otoparkı", time: "Gün Batımı", music: "campus", grade: "saturate(1.12) contrast(1.06) sepia(0.08)" },
  { n: 4, title: "İlk Arkadaş", location: "Kampüs Kafesi", time: "Ertesi Sabah", music: "campus", grade: "saturate(1.05) contrast(1.03) brightness(1.03)" },
  { n: 5, title: "Beklenmedik Karşılaşma", location: "Üniversite Koridoru", time: "Öğleye Doğru", music: "campus", grade: "saturate(0.98) contrast(1.05)" },
  { n: 6, title: "Davet", location: "Nina'nın Yurt Odası", time: "Akşam", music: "night", grade: "saturate(1.05) contrast(1.04) sepia(0.06)" },
  { n: 7, title: "Parti", location: "Öğrenci Evi Partisi", time: "Gece", music: "party", grade: "saturate(1.15) contrast(1.08)" },
  { n: 8, title: "Mesaj", location: "Parti Evinin Dışı", time: "Gece", music: "night", grade: "saturate(0.95) contrast(1.1) brightness(0.97)" },
];

const L = (who: Speaker, text: string, tone?: string): Line => ({ who, text, tone });
const N = (text: string, tone?: string) => L("nina", text, tone);
const H = (text: string, tone?: string) => L("harry", text, tone);
const E = (text: string, tone?: string) => L("emma", text, tone);
const O = (text: string, tone?: string) => L("olivia", text, tone);
const V = (text: string, tone = "iç ses, yakın, samimi"): Line => ({ who: "nina", text, vo: true, tone });

let counter: Record<number, number> = {};
const S = (scene: number, img: string, move: Move, lines: Line[] = [], o: Partial<Shot> = {}): Shot => {
  counter[scene] = (counter[scene] ?? 0) + 1;
  const id = `S${scene}_${String(counter[scene]).padStart(2, "0")}`;
  return { id, scene, img, move, lines, ...o };
};

export const SHOTS: Shot[] = [
  // ───────────── SAHNE 1
  S(1, "s1_aerial", "slowin", [], { min: 5, trans: "fade", clipAudio: 0.25 }),
  S(1, "s1_gate", "in", [V("Yeni şehir. Yeni okul. Yeni insanlar. Yeni bir başlangıç...")], { min: 4 }),
  S(1, "s1_nina_cu", "slowin", [V("Filmlerde baştan başlamak hep çok kolay görünür. Yeni arkadaşlar, unutulmaz anılar... belki biraz da romantizm.")], { fx: ["sparkle"] }),
  S(1, "s1_bump", "punch", [N("Ay! Çok özür dilerim!", "panik, mahcup")], { fx: ["shake"], sfx: ["thud"], trans: "whip" }),
  S(1, "s1_book", "in", [L("student", "Sorun değil.", "sakin, nazik"), N("İlk gün. Daha şimdiden insanlara çarpıyorum. Harika bir başlangıç.", "kendiyle dalga geçer")]),
  S(1, "s1_nina_cu", "in", [V("Tamam Nina. Nefes al. Sadece bir üniversite. Bunu yapabilirsin.", "kendine moral verir")], { focus: [0.5, 0.4], min: 4 }),

  // ───────────── SAHNE 2
  S(2, "s2_cafe_wide", "right", [], { min: 3, trans: "fade" }),
  S(2, "s2_girls", "in", [L("girl1", "Harry bugün kampüste mi?", "heyecanlı fısıltı"), L("girl2", "Tabii ki. Arabasını az önce dışarıda gördüm."), L("girl1", "Aman Tanrım. Yemin ederim, o çocuk gerçek değil.", "hayran")]),
  S(2, "s2_nina_look", "still", [V("Bu üniversitede öğrendiğim ilk şey: Görünüşe göre kahveden daha önemli bir şey var. Ve adı... Harry.", "alaycı")]),
  S(2, "s2_harry_enters", "slowin", [], { min: 3.5, sfx: ["whoosh"], note: "Harry Blackwood", fx: ["dreamy"], clipAudio: 0.6 }),
  S(2, "s2_harry_friend", "in", [L("jake", "Yo, Harry!", "neşeli"), H("N'aber?", "rahat, havalı")]),
  S(2, "s2_nina_look", "in", [V("Tamam... vay.", "nefesi kesilmiş"), V("Hayır. Kesinlikle olmaz. İlk günümde dikkatimin dağılmasına izin vermeyeceğim.", "kendine kızar")], { focus: [0.5, 0.42] }),

  // ───────────── SAHNE 3
  S(3, "s3_lot_wide", "slowin", [], { min: 3, trans: "fade" }),
  S(3, "s3_nina_walk", "in", [V("Ve nihayet... ilk gün bitti. Hayatta kaldım. Kendimi pek rezil etmedim. Buna başarı derim.", "rahatlamış")]),
  S(3, "s3_car_hero", "right", [], { min: 3, note: "Yepyeni, simsiyah bir SUV" }),
  S(3, "s3_cup_hood", "in", [N("Ah, nihayet...", "telefonu arıyor"), N("Anne, açıyorum!", "telaşlı")], { fx: ["ring"], sfx: ["ring"] }),
  S(3, "s3_lights", "punch", [], { min: 1.8, fx: ["beep", "flash"], sfx: ["beep"], trans: "flash" }),
  S(3, "s3_nina_startle", "punch", [N("Ne?!", "irkilmiş"), N("Dur... bu benim arabam değil mi?", "kafası karışık")], { fx: ["shake"] }),
  S(3, "s3_spill", "slowin", [], { min: 4.5, fx: ["slowmo"], sfx: ["splash"], clipAudio: 0.9 }),
  S(3, "s3_panic", "in", [N("HAYIR! HAYIR, HAYIR, HAYIR!", "panik, komik")], { sfx: ["gasp"] }),
  S(3, "s3_harry_walk", "in", [H("Lütfen bana arabamın üstündekinin kahve olmadığını söyle.", "sakin, derin, sinirli-eğlenmiş")]),
  S(3, "s3_nina_turn", "slowin", [N("Şey...", "yakalanmış")], { min: 2.5 }),
  S(3, "s3_harry_cu", "still", [H("Şey?", "kaş kaldırır")]),
  S(3, "s3_nina_cu", "still", [N("Sanırım ufak bir yanlış anlaşılma oldu.", "toparlamaya çalışır")]),
  S(3, "s3_harry_cu", "in", [H("\"Yanlış anlaşılma\" kısmını gerçekten merak ediyorum.", "alaycı")]),
  S(3, "s3_nina_cu", "in", [N("Her şeyden önce... merhaba.", "zoraki gülümseme")]),
  S(3, "s3_two_shot", "still", [H("Merhaba. Şimdi, arabama neden kahve banyosu yaptırdığını açıklar mısın?", "kuru espri"), N("Benimki sandım!", "savunmada")]),
  S(3, "s3_harry_cu", "in", [H("Gerçekten mi?"), N("Evet!", "kesin"), H("Senin de siyah bir SUV'un mu var?", "alaycı")], { focus: [0.5, 0.42] }),
  S(3, "s3_nina_cu", "in", [N("Yani, hayır, ama—"), H("Ama?"), N("İşimi hiç kolaylaştırmıyorsun.", "sinirli")]),
  S(3, "s3_two_shot", "left", [H("İlginç. Yani senin işini kolaylaştırmam mı gerekiyor?"), N("Bak, özür dilerim. Kazaydı.", "samimi")]),
  S(3, "s3_harry_cu", "still", [H("Umarım kahveyi beğenmişsindir. Pahalıya benziyor.", "kuru")]),
  S(3, "s3_nina_cu", "punch", [N("Tanrım, ne kadar dramatiksin.", "göz devirir")]),
  S(3, "s3_harry_cu", "in", [H("Sen de başkalarının arabasına kahve bırakmakta oldukça rahatsın.")]),
  S(3, "s3_nina_cu", "in", [N("Özür diledim dedim ya!", "patlar")]),
  S(3, "s3_harry_cu", "slowin", [H("Adın ne?", "merakla, yumuşak")], { focus: [0.5, 0.4], min: 2.2 }),
  S(3, "s3_two_shot", "in", [N("Neden?"), H("Arabama bunu yapan kişinin adını bilmek isterim."), N("İnanılmazsın.")]),
  S(3, "s3_harry_cu", "still", [H("Harry."), N("Ne?"), H("Adım. Harry.", "gülümser")]),
  S(3, "s3_nina_cu", "still", [N("Sormadım.", "kuru, kazanmış")]),
  S(3, "s3_harry_cu", "in", [H("Peki senin adın?", "kısa bir kahkahadan sonra")]),
  S(3, "s3_nina_cu", "slowin", [N("Nina.", "isteksizce")], { min: 2 }),
  S(3, "s3_harry_cu", "in", [H("Pekâlâ Nina... bir dahaki sefere süslemeye başlamadan önce arabanın senin olduğundan emin ol.")]),
  S(3, "s3_nina_cu", "in", [N("Bir dahaki sefere de kahvemi senin saçma derecede pahalı arabana bırakmamaya dikkat ederim. Mutlu musun?", "hızlı, iğneleyici")]),
  S(3, "s3_harry_door", "in", [H("İyi geceler, Nina."), N("İyi geceler, Bay Araba Sahibi."), H("Ha, bu arada..."), H("Kahvemi şekersiz içerim. Umarım benimkini de öyle yapmışsındır.", "son darbe, keyifli")]),
  S(3, "s3_drive_away", "out", [], { min: 3.2, sfx: ["engine"] }),
  S(3, "s3_nina_cu", "still", [N("İnanılmaz. Resmen bu şehirdeki en sinir bozucu çocukla tanıştım.", "kendi kendine")]),
  S(3, "s3_missed_calls", "in", [N("Ve şimdi annemi aramam lazım. Mükemmel.", "yorgun")], { fx: ["missed"], min: 3 }),

  // ───────────── SAHNE 4
  S(4, "s4_cafe_ext", "in", [], { min: 3.5, trans: "fade", note: "*üniversite uygulamasıyla savaş*" }),
  S(4, "s4_emma_arrive", "in", [E("Selam! Burası dolu mu?", "enerjik"), N("Hayır, buyur otur.")]),
  S(4, "s4_two_shot", "still", [E("Yenisin, değil mi?"), N("Bu kadar belli mi?"), E("Biraz. Sende o \"nerede olduğum hakkında en ufak fikrim yok\" bakışı var.", "gülerek"), N("Harika. Tam da bırakmak istediğim izlenim.")]),
  S(4, "s4_emma_cu", "in", [E("Bu arada ben Emma."), N("Nina. Tanıştığımıza memnun oldum.")]),
  S(4, "s4_two_shot", "in", [E("Ne okuyorsun?"), N("İşletme."), E("Olamaz! Ben de! Belki aynı derslere bile gireriz.", "çok heyecanlı"), N("Bu gerçekten harika olurdu. Bana nereye gitmem gerektiğini söyleyecek birine çok ihtiyacım var.")]),
  S(4, "s4_emma_cu", "slowin", [E("Merak etme. Sana etrafı gösteririm. Ama önce bir sorum var.", "sinsi"), N("Endişelenmeli miyim?"), E("Dün Harry Blackwood'un arabasının üstüne kahve döken kız sen misin?", "bomba gibi")]),
  S(4, "s4_nina_choke", "punch", [N("Pardon?", "şaşkın, hafif öksürük")], { fx: ["shake"], sfx: ["gasp"] }),
  S(4, "s4_emma_cu", "punch", [E("Aman Tanrım. SENDİN!", "çığlık")]),
  S(4, "s4_two_shot", "still", [N("Dur. Sen bunu nereden biliyorsun?"), E("Kızım, bütün kampüs biliyor."), N("Şaka yapıyorsun."), E("Keşke. O araba Harry'nin bebeği gibi bir şey."), N("Harika. Bir de arabasına takıntılı bir drama kraliçesi.")]),
  S(4, "s4_emma_cu", "in", [E("Harry'nin kim olduğunu gerçekten bilmiyorsun, değil mi?", "gülmekten")]),
  S(4, "s4_two_shot", "left", [N("Hayır. Ve açıkçası bilmek istediğimi de sanmıyorum."), E("Bol şans. Buralarda ondan kaçmak neredeyse imkânsız."), N("Neden?")]),
  S(4, "s4_emma_cu", "slowin", [E("O bu üniversitenin kralı. Basketbol yıldızı. Partilerin efsanesi. Herkes onu tanır.", "hayranlıkla sayar")]),
  S(4, "s4_two_shot", "in", [N("Ve görünüşe göre çok korumacı bir araba sahibi."), E("Seninle çok eğleneceğiz, Nina.", "kahkaha")]),

  // ───────────── SAHNE 5
  S(5, "s5_hall_walk", "in", [E("Ha, bir de Olivia var."), N("Olivia kim?"), E("Hep Harry'nin etrafında dolaşan kız. Çoğu kişi sevgili olduklarını düşünüyor."), N("Muhteşem. Bir de kız arkadaşı var.", "alaycı"), E("Aslında kimse emin değil. Harry ilişkileri hakkında pek konuşmaz.")], { trans: "fade" }),
  S(5, "s5_harry_group", "in", [H("Hey, Kahve Kız!", "seslenir, keyifli")], { focus: [0.5, 0.4] }),
  S(5, "s5_nina_cu", "slowin", [N("Ah, hayır. Lütfen, hayır.", "fısıltı"), E("Ne dedi?"), N("Hiçbir şey.")], { note: "*gözlerini bir saniye kapatır*" }),
  S(5, "s5_harry_cu", "in", [H("Umarım buraya başka bir arabaya kahve dökmeye gelmemişsindir.")]),
  S(5, "s5_nina_cu", "still", [N("Merak etme. Bugün başka arabalar buldum.")]),
  S(5, "s5_harry_cu", "still", [H("Demek beni hatırlıyorsun.", "güler")]),
  S(5, "s5_two_shot", "in", [N("Maalesef. Travmatik bir deneyimdi."), H("Abartıyorsun."), N("Sen de dramatikleşiyorsun. Belki egonu biraz indirsen, gerçekten anlaşabilirdik.")]),
  S(5, "s5_friend_laugh", "punch", [L("jake", "Harry, sanırım seninle böyle konuşan ilk kız o.", "kahkahayla")]),
  S(5, "s5_harry_cu", "slowin", [H("Evet. Fark ettim.", "gözünü Nina'dan ayırmadan")], { fx: ["dreamy"] }),
  S(5, "s5_two_shot", "still", [H("Bu arada, arabam hayatta kaldı."), N("Rica ederim. Onu kurtarabildiğime sevindim."), H("Sana teşekkür mü etmeliyim?"), N("En azından bana bir kahve ısmarlayabilirsin.")]),
  S(5, "s5_harry_cu", "in", [H("İlginç. Arabama zarar veriyorsun, sonra da sana kahve ısmarlamamı mı istiyorsun?")]),
  S(5, "s5_nina_cu", "in", [N("Sadece adalet istiyorum.", "masum")]),
  S(5, "s5_harry_cu", "slowin", [H("Belki bir gün.", "yumuşak gülümseme")], { focus: [0.5, 0.4], min: 2.4 }),
  S(5, "s5_olivia_arrive", "in", [O("Harry, her yerde seni arıyordum.", "tatlı ama sahiplenici")], { note: "*Nina'yı tepeden tırnağa süzer*" }),
  S(5, "s5_olivia_cu", "still", [O("Selam. Sen kimsin?", "soğuk nezaket"), N("Nina."), O("Yeni misin?"), N("Bu kadar belli mi?", "aynı cümle, bu kez iğneli")]),
  S(5, "s5_olivia_cu", "in", [O("Harry, geç kalacağız."), H("Bir dakikaya geliyorum."), O("Peki. Beklerim.", "gülümsemesi solar")], { focus: [0.5, 0.42] }),
  S(5, "s5_harry_cu", "still", [H("Görüşürüz, Nina.")]),
  S(5, "s5_nina_cu", "still", [N("Umarım görüşmeyiz.")]),
  S(5, "s5_emma_shock", "in", [E("Aman. Tanrım.", "şokta"), N("Ne?"), E("Sen gerçekten Harry Blackwood'la BÖYLE mi konuşuyorsun?"), N("Nasıl konuşmam gerekiyor? Önünde eğilmeli miyim?"), E("Hayır, ama... buradaki kızların çoğu ona resmen tapıyor.")]),
  S(5, "s5_nina_cu", "slowin", [N("Eh, ben çoğu kız değilim.", "kendinden emin, hafif gülümseme")], { fx: ["sparkle"], min: 3 }),

  // ───────────── SAHNE 6
  S(6, "s6_dorm_call", "in", [], { min: 2.5, trans: "fade" }),
  S(6, "s6_dorm_call", "slowin", [L("mom", "Eee, üniversite nasıl? Arkadaş edindin mi?", "sevecen"), N("Evet. Emma diye bir kızla tanıştım. Çok tatlı.")], { phone: { mode: "video", title: "Annem" } }),
  S(6, "s6_mom", "slowin", [L("mom", "Yemekler nasıl? Odan iyi mi?"), N("Anne, iyiyim. Gerçekten.")]),
  S(6, "s6_mom", "in", [L("mom", "Biliyorum tatlım. Yeni bir şehirde tek başına olmak kolay değil.", "duygusal")], { focus: [0.5, 0.4] }),
  S(6, "s6_dorm_call", "in", [N("Biliyorum. Ama alışacağım.", "yumuşak")], { phone: { mode: "off" } }),
  S(6, "s6_nina_phone_cu", "slowin", [], {
    phone: { mode: "chat", title: "Emma" },
    sms: [
      { from: "them", text: "Bu gece parti var. Geliyorsun." },
      { from: "me", text: "Hayır." },
      { from: "them", text: "Bu bir soru değildi." },
      { from: "me", text: "Daha ilk haftam. Dinlenmek istiyorum." },
      { from: "them", text: "Harry de geliyor 👀" },
    ],
  }),
  S(6, "s6_nina_phone_cu", "punch", [], {
    focus: [0.5, 0.42],
    sms: [
      { from: "me", text: "Bana ne bundan?" },
      { from: "them", text: "Çünkü ona hâlâ bir kahve borçlusun. Git intikamını al." },
      { from: "me", text: "Gerçekten berbatsın." },
      { from: "them", text: "Saat 20.00. Hazırlan." },
    ],
  }),
  S(6, "s6_nina_phone_cu", "in", [N("Gitmiyorum.", "kararlı... gibi")], { phone: { mode: "off" }, min: 2.5 }),
  S(6, "s6_wardrobe", "slowin", [N("Belki... sadece bir saatliğine.", "kendine yenilir, gülümser")], { min: 4, note: "*bir an geçer*", fx: ["sparkle"] }),

  // ───────────── SAHNE 7
  S(7, "s7_party_wide", "slowin", [], { min: 3.5, trans: "fade" }),
  S(7, "s7_nina_enter", "in", [E("Gördün mü? Eğleneceğiz demiştim!", "müziğin üstüne bağırarak"), N("Bir saat. O kadar."), E("Tabii. Sen nasıl istersen.", "inanmaz")]),
  S(7, "s7_nina_cu", "slowin", [], { min: 2.5, note: "*Emma kalabalıkta kaybolur*" }),
  S(7, "s7_harry_cu", "in", [H("Senin burada ne işin var?", "şaşkın, hoşnut")]),
  S(7, "s7_nina_cu", "still", [N("Aynı şeyi ben de sana sorabilirim.")]),
  S(7, "s7_two_shot", "in", [H("Burayı bilirim."), N("Eh, ben de davet edildim."), H("Emma tarafından mı?"), N("Görünüşe göre koca bir bağlantı ağı var."), H("Emma iyi biridir."), N("Nihayet, anlaştığımız bir konu.")]),
  S(7, "s7_harry_cu", "still", [H("Bir şey içmek ister misin?"), N("Hayır, teşekkürler.")]),
  S(7, "s7_harry_cu", "in", [H("Her şeyi hep reddeder misin?")], { focus: [0.5, 0.42] }),
  S(7, "s7_nina_cu", "in", [N("Sadece tanımadığım çocuklardan gelince.")]),
  S(7, "s7_harry_cu", "still", [H("Tanıştığımızı sanıyordum.")]),
  S(7, "s7_nina_cu", "punch", [N("Ben arabanla tanıştım. Seninle değil.", "zafer")]),
  S(7, "s7_two_shot", "slowin", [H("Sence bir gün normal bir sohbet edebilecek miyiz?", "güler, yumuşak"), N("Belki normal bir soru sorarsan.")], { fx: ["dreamy"] }),
  S(7, "s7_olivia_arm", "in", [O("Harry! Seni arıyordum."), O("Gel benimle dans et."), H("Bir dakika."), O("Harry, konuşmamız lazım.", "sertleşir"), H("Tamam. Geliyorum.", "iç çeker")]),
  S(7, "s7_harry_cu", "still", [H("İyi geceler, Kahve Kız.", "gülümseyerek")]),
  S(7, "s7_nina_cu", "still", [N("İyi geceler, Araba Çocuk.")]),
  S(7, "s7_nina_watch", "slowin", [V("Hayır Nina. Aklından bile geçirme. O tam da uzak durman gereken türden bir çocuk.", "kendine sert")], { min: 4 }),

  // ───────────── SAHNE 8
  S(8, "s8_street", "slowin", [], { min: 4, trans: "fade" }),
  S(8, "s8_phone_hand", "in", [], { phone: { mode: "chat", title: "Bilinmeyen Numara" }, sms: [{ from: "them", text: "Arabama yaptığın şey için hâlâ bir özür bekliyorum." }] }),
  S(8, "s8_nina_smile", "still", [N("Şaka yapıyor olmalısın.", "inanamaz")]),
  S(8, "s8_phone_hand", "slowin", [], {
    sms: [
      { from: "them", text: "Bu arada, yarın. Saat 9. Bana bir kahve borçlusun." },
      { from: "me", text: "Sanırım yanlış numaraya yazdın." },
      { from: "them", text: "Hiç sanmıyorum. İyi geceler, Nina." },
    ],
  }),
  S(8, "s8_nina_smile", "punch", [N("Numaramı nereden buldu?", "şaşkın fısıltı")]),
  S(8, "s8_phone_hand", "in", [], { phone: { mode: "chat", title: "Harry" }, sms: [{ from: "them", text: "Yarın görüşürüz, Kahve Kız. ☕" }], min: 3.5 }),
  S(8, "s8_final", "slowin", [V("Sanırım bu şehirdeki ilk hatamı çoktan yapmıştım.", "yavaş, gülümseyerek")], { phone: { mode: "off" }, fx: ["dreamy", "sparkle"], min: 5 }),
];
