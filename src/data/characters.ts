import { CharId } from "./types";

export type HairStyle = "longWavy" | "messy" | "ponytail" | "sleek" | "bob" | "short" | "bun";

export type CharacterDesign = {
  name: string; // Ekranda görünen isim
  color: string; // İsim etiketi rengi
  skin: string;
  hair: string;
  hairShade: string;
  hairStyle: HairStyle;
  eyes: string;
  height: number; // 1 = 640px
  build: "slim" | "athletic" | "regular";
  day: { top: string; topDetail?: string; jacket?: string; bottom: string; shoes: string; skirt?: boolean; turtleneck?: boolean };
  party: { top: string; topDetail?: string; jacket?: string; bottom: string; shoes: string; dress?: boolean; skirt?: boolean };
  /**
   * İsteğe bağlı: kendi karakter görselini kullanmak için
   * public/characters/ klasörüne şeffaf arka planlı PNG koy ve
   * buraya dosya adını yaz (ör. "nina.png"). Boş bırakılırsa vektör karakter çizilir.
   */
  image?: string;
};

export const CHARACTERS: Record<CharId, CharacterDesign> = {
  nina: {
    name: "Nina",
    color: "#ff7a59",
    skin: "#f6d2b8",
    hair: "#7b4a2d",
    hairShade: "#5e3620",
    hairStyle: "longWavy",
    eyes: "#7a8b3c", // ela
    height: 0.95,
    build: "slim",
    day: { top: "#fbfbf8", jacket: "#2f2b3d", bottom: "#86acd6", shoes: "#ffffff" },
    party: { top: "#15131c", topDetail: "#2b2836", bottom: "#15131c", shoes: "#15131c", dress: true },
  },
  harry: {
    name: "Harry",
    color: "#4f7cff",
    skin: "#efc9ad",
    hair: "#221d1f",
    hairShade: "#0f0c0d",
    hairStyle: "messy",
    eyes: "#6f8aa3", // gri-mavi
    height: 1.08,
    build: "athletic",
    day: { top: "#1e1d2a", jacket: "#363449", bottom: "#2e3142", shoes: "#1d1b26" },
    party: { top: "#141218", bottom: "#262c3a", shoes: "#111111" },
  },
  emma: {
    name: "Emma",
    color: "#ffc94d",
    skin: "#f9dcc7",
    hair: "#ecc97a",
    hairShade: "#cfa75a",
    hairStyle: "sleek",
    eyes: "#4d8fcc",
    height: 0.93,
    build: "slim",
    day: { top: "#fbfbf8", jacket: "#f3a9c6", bottom: "#8fb3d9", shoes: "#ffffff" },
    party: { top: "#ffd166", topDetail: "#f2b84b", bottom: "#1d1b26", shoes: "#ffd166", skirt: true },
  },
  olivia: {
    name: "Olivia",
    color: "#c77dff",
    skin: "#f7d9c9",
    hair: "#3b2a22",
    hairShade: "#261a15",
    hairStyle: "sleek",
    eyes: "#6f8f7c",
    height: 0.98,
    build: "slim",
    day: { top: "#101013", jacket: "#232228", bottom: "#141417", shoes: "#0c0c0e", turtleneck: true },
    party: { top: "#6d1f3a", topDetail: "#561830", bottom: "#6d1f3a", shoes: "#1a1a1d", dress: true },
  },
  mom: {
    name: "Annem",
    color: "#7fc8a9",
    skin: "#f3cfb3",
    hair: "#6b4630",
    hairShade: "#51331f",
    hairStyle: "bob",
    eyes: "#7a8b3c",
    height: 0.95,
    build: "regular",
    day: { top: "#7fc8a9", topDetail: "#63ad8e", bottom: "#4b4f5c", shoes: "#333" },
    party: { top: "#7fc8a9", bottom: "#4b4f5c", shoes: "#333" },
  },
  friend: {
    name: "Jake",
    color: "#3ddc97",
    skin: "#c98f6b",
    hair: "#1b1413",
    hairShade: "#0d0909",
    hairStyle: "short",
    eyes: "#3b2a20",
    height: 1.05,
    build: "athletic",
    day: { top: "#1f6feb", topDetail: "#ffffff", bottom: "#3a3f4b", shoes: "#ffffff" },
    party: { top: "#2a9d8f", bottom: "#2f3440", shoes: "#ffffff" },
  },
  student: {
    name: "Öğrenci",
    color: "#9aa5b1",
    skin: "#e8b997",
    hair: "#a0522d",
    hairShade: "#7a3d20",
    hairStyle: "short",
    eyes: "#3b5f80",
    height: 1.0,
    build: "regular",
    day: { top: "#88b04b", topDetail: "#6d8f39", bottom: "#c2b280", shoes: "#5a4632" },
    party: { top: "#88b04b", bottom: "#c2b280", shoes: "#5a4632" },
  },
  girl1: {
    name: "Kız 1",
    color: "#f4978e",
    skin: "#8d5a3b",
    hair: "#1c1310",
    hairShade: "#0c0807",
    hairStyle: "bun",
    eyes: "#3b2a20",
    height: 0.92,
    build: "slim",
    day: { top: "#f4978e", topDetail: "#e07a70", bottom: "#2e4057", shoes: "#ffffff" },
    party: { top: "#f4978e", bottom: "#2e4057", shoes: "#ffffff" },
  },
  girl2: {
    name: "Kız 2",
    color: "#90e0ef",
    skin: "#f1c7a1",
    hair: "#2d1b12",
    hairShade: "#1a0f09",
    hairStyle: "ponytail",
    eyes: "#3b2a20",
    height: 0.9,
    build: "slim",
    day: { top: "#90e0ef", topDetail: "#6cc6d9", bottom: "#ffffff", shoes: "#90e0ef", skirt: true },
    party: { top: "#90e0ef", bottom: "#ffffff", shoes: "#90e0ef" },
  },
};
