import { loadFont as loadFredoka } from "@remotion/google-fonts/Fredoka";
import { loadFont as loadNunito } from "@remotion/google-fonts/Nunito";
import { loadFont as loadCaveat } from "@remotion/google-fonts/Caveat";

export const FPS = 60;
export const W = 1920;
export const H = 1080;
export const FLOOR = 1010;

export const display = loadFredoka("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin", "latin-ext"],
}).fontFamily;
export const body = loadNunito("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin", "latin-ext"],
}).fontFamily;
export const hand = loadCaveat("normal", {
  weights: ["700"],
  subsets: ["latin", "latin-ext"],
}).fontFamily;

export const palette = {
  ink: "#1f1a2e",
  cream: "#fff8ee",
  coffee: "#6f4e37",
  coffeeLight: "#a47551",
  accent: "#ff5d73",
  gold: "#ffc857",
};
