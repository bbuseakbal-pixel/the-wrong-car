/**
 * Çekim listesinden Flow (Veo) klip listesi türetir.
 * Flow her klipte en fazla ~8 sn ürettiği için uzun diyalog çekimleri parçalara bölünür.
 * Klip dosyası: public/film/clips/<clipId>.mp4  (ör. S3_05.mp4, S3_12b.mp4)
 */
import { Line, SHOTS, Shot } from "./shots";

export const CLIP_MAX_SPEECH = 6.6; // bir klipte konuşmaya ayrılan en fazla süre (sn)
const CPS = 14; // Türkçe konuşma hızı (karakter/sn)
export const speechSec = (l: Line) => l.text.length / CPS + 0.45;

export type Clip = Shot & { clipId: string; part: number; parts: number };

const chunk = (lines: Line[]): Line[][] => {
  const out: Line[][] = [];
  let cur: Line[] = [];
  let t = 0;
  for (const l of lines) {
    const d = speechSec(l);
    if (cur.length && t + d > CLIP_MAX_SPEECH) {
      out.push(cur);
      cur = [];
      t = 0;
    }
    cur.push(l);
    t += d;
  }
  if (cur.length) out.push(cur);
  return out.length ? out : [[]];
};

export const CLIPS: Clip[] = SHOTS.flatMap((s) => {
  const parts = chunk(s.lines ?? []);
  return parts.map((lines, i) => {
    const first = i === 0;
    const clip: Clip = {
      ...s,
      lines,
      clipId: parts.length > 1 ? `${s.id}${"abcdefgh"[i]}` : s.id,
      part: i,
      parts: parts.length,
      sms: first ? s.sms : undefined,
      phone: first ? s.phone : undefined,
      sfx: first ? s.sfx : undefined,
      note: first ? s.note : undefined,
      trans: first ? s.trans : "cut",
      fx: first ? s.fx : s.fx?.filter((f) => !["ring", "missed", "flash", "shake", "beep"].includes(f)),
    };
    return clip;
  });
});

/** Ton etiketlerinin Veo için İngilizce karşılıkları */
export const TONE_EN: Record<string, string> = {
  "iç ses, yakın, samimi": "soft intimate inner-voice tone",
  "panik, mahcup": "panicked and embarrassed",
  "sakin, nazik": "calm and kind",
  "kendiyle dalga geçer": "self-mocking, wry",
  "kendine moral verir": "encouraging herself, gentle",
  "heyecanlı fısıltı": "excited whisper",
  hayran: "dreamy, starstruck",
  alaycı: "teasing, sarcastic",
  neşeli: "cheerful",
  "rahat, havalı": "relaxed and cool",
  "nefesi kesilmiş": "breathless, impressed",
  "kendine kızar": "scolding herself",
  rahatlamış: "relieved",
  "telefonu arıyor": "distracted, searching her bag",
  telaşlı: "flustered, hurried",
  irkilmiş: "startled",
  "kafası karışık": "confused",
  "panik, komik": "comically panicked",
  "sakin, derin, sinirli-eğlenmiş": "calm, deep voice, irritated but amused",
  yakalanmış: "caught red-handed, awkward",
  "kaş kaldırır": "raising an eyebrow, dry",
  "toparlamaya çalışır": "trying to save the situation",
  "zoraki gülümseme": "with a forced smile",
  "kuru espri": "dry humor",
  savunmada: "defensive",
  kesin: "firm",
  sinirli: "annoyed",
  samimi: "sincere",
  kuru: "deadpan",
  "göz devirir": "rolling her eyes",
  patlar: "exasperated outburst",
  "merakla, yumuşak": "curious and soft",
  gülümser: "smiling",
  "kuru, kazanmış": "deadpan, victorious",
  "kısa bir kahkahadan sonra": "after a short laugh",
  isteksizce: "reluctantly",
  "hızlı, iğneleyici": "fast and sharp-tongued",
  "son darbe, keyifli": "delivering the last word, amused",
  "kendi kendine": "muttering to herself",
  yorgun: "tired",
  enerjik: "energetic",
  gülerek: "laughing",
  "çok heyecanlı": "very excited",
  sinsi: "mischievous",
  "bomba gibi": "dropping a bombshell",
  "şaşkın, hafif öksürük": "surprised, with a light cough",
  çığlık: "squealing with excitement",
  gülmekten: "laughing",
  "hayranlıkla sayar": "listing admiringly",
  kahkaha: "laughing out loud",
  "seslenir, keyifli": "calling out playfully",
  fısıltı: "whispering",
  güler: "laughing softly",
  kahkahayla: "laughing out loud",
  "gözünü Nina'dan ayırmadan": "without taking his eyes off Nina",
  masum: "innocently",
  "yumuşak gülümseme": "with a soft smile",
  "tatlı ama sahiplenici": "sweet but possessive",
  "soğuk nezaket": "coolly polite",
  "aynı cümle, bu kez iğneli": "teasing, sharp",
  "gülümsemesi solar": "her smile fading",
  şokta: "shocked",
  "kendinden emin, hafif gülümseme": "confident, slight smile",
  sevecen: "warm and loving",
  duygusal: "emotional, tender",
  yumuşak: "soft",
  "kararlı... gibi": "trying to sound determined",
  "kendine yenilir, gülümser": "giving in, smiling",
  "müziğin üstüne bağırarak": "raising her voice over the music",
  inanmaz: "unconvinced, playful",
  "şaşkın, hoşnut": "surprised and pleased",
  zafer: "triumphant",
  "güler, yumuşak": "laughing softly",
  sertleşir: "firmer, impatient",
  "iç çeker": "with a sigh",
  gülümseyerek: "smiling",
  "kendine sert": "stern with herself",
  inanamaz: "in disbelief",
  "şaşkın fısıltı": "astonished whisper",
  "yavaş, gülümseyerek": "slowly, smiling",
};
