import { continueRender, delayRender } from "remotion";
import "@fontsource/fredoka/500.css";
import "@fontsource/fredoka/600.css";
import "@fontsource/fredoka/700.css";
import "@fontsource/nunito/600.css";
import "@fontsource/nunito/700.css";
import "@fontsource/nunito/800.css";
import "@fontsource/caveat/700.css";

// Fontlar yüklenene kadar render'ı beklet (Türkçe karakterler dahil).
if (typeof document !== "undefined") {
  const h = delayRender("Fontlar yükleniyor");
  const probe = ["500 20px Fredoka", "700 20px Fredoka", "800 20px Nunito", "700 20px Caveat"];
  Promise.all(probe.map((f) => document.fonts.load(f, "ŞşİıĞğÜüÖöÇç")))
    .then(() => document.fonts.ready)
    .finally(() => continueRender(h));
}

export const FPS = 60;
export const W = 1920;
export const H = 1080;
export const FLOOR = 1010;

export const display = "Fredoka, sans-serif";
export const body = "Nunito, sans-serif";
export const hand = "Caveat, cursive";

export const palette = {
  ink: "#1f1a2e",
  cream: "#fff8ee",
  coffee: "#6f4e37",
  coffeeLight: "#a47551",
  accent: "#ff5d73",
  gold: "#ffc857",
};
