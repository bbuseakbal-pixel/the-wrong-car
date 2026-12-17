export type CharId =
  | "nina"
  | "harry"
  | "emma"
  | "olivia"
  | "mom"
  | "friend"
  | "student"
  | "girl1"
  | "girl2";

export type Mood =
  | "neutral"
  | "happy"
  | "smug"
  | "angry"
  | "annoyed"
  | "shocked"
  | "sad"
  | "embarrassed"
  | "curious"
  | "dreamy";

export type Hold = "none" | "coffee" | "phone" | "books" | "drink";

export type Outfit = "day" | "party";

export type BgId =
  | "campus"
  | "cafeteria"
  | "parking"
  | "coffeeShop"
  | "hallway"
  | "dorm"
  | "party"
  | "street"
  | "library"
  | "lecture"
  | "rainyNight"
  | "dormNight";

export type MusicId = "campus" | "party" | "night";

export type SfxId =
  | "beep"
  | "ring"
  | "pop"
  | "send"
  | "whoosh"
  | "thud"
  | "splash"
  | "engine"
  | "gasp";

/** Sahne kamerası: x/y = odak noktası (sahne koordinatı), zoom = yakınlaştırma. */
export type Cam = "auto" | "wide" | { x: number; y?: number; zoom: number };

/** Sahneye özel efekt tetikleyicileri (props/animasyonlar bunları dinler). */
export type FxId =
  | "aerial"
  | "bump"
  | "giveBook"
  | "cupOnHood"
  | "carBeep"
  | "spill"
  | "wipe"
  | "carDriveAway"
  | "phoneRing"
  | "missedCalls"
  | "throwPhone"
  | "sparkle"
  | "contact"
  | "sketchbook"
  | "watcher"
  | "photo";

export type CharState = {
  x: number;
  y: number;
  facing: "left" | "right";
  hold: Hold;
  visible: boolean;
  mood: Mood;
  outfit: Outfit;
  seated: boolean;
  scale: number;
};

export type SetBeat = {
  k: "set";
  who: CharId;
} & Partial<CharState>;

export type Beat =
  | { k: "line"; who: CharId; text: string; mood?: Mood; dur?: number; cam?: Cam; sfx?: SfxId }
  | { k: "vo"; who: CharId; text: string; mood?: Mood; dur?: number; cam?: Cam }
  | { k: "act"; dur: number; fx?: FxId; cam?: Cam; sfx?: SfxId; caption?: string }
  | { k: "sms"; from: "me" | "them"; text: string; dur?: number }
  | { k: "phone"; mode: "off" | "chat" | "video"; title?: string }
  | SetBeat;

export type SceneDef = {
  id: string;
  number: number;
  title: string;
  location: string;
  time: string;
  bg: BgId;
  music: MusicId;
  cast: Partial<Record<CharId, Partial<CharState>>>;
  /** Seslendirme dosya öneki (Bölüm 2: "E2_"). */
  voPrefix?: string;
  /** Sahnede Harry'nin siyah arabası (x konumu, kaputta eski kahve lekesi). */
  car?: { x: number; stain?: boolean };
  beats: Beat[];
};
