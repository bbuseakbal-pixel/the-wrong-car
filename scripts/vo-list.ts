/** Çizgi film versiyonu seslendirme listesi → JSON (PDF ve ses eşleştirme için). */
import { EPISODE_01 } from "../src/data/episode01";
import { EPISODE_02 } from "../src/data/episode02";

const EP = process.argv[2] === "2" ? EPISODE_02 : EPISODE_01;
import { CHARACTERS } from "../src/data/characters";

const MOOD: Record<string, string> = {
  neutral: "doğal", happy: "neşeli", smug: "kendinden emin, alaycı", angry: "sinirli",
  annoyed: "bıkkın, sinirli", shocked: "şaşkın", sad: "üzgün", embarrassed: "utangaç, mahcup",
  curious: "meraklı", dreamy: "dalgın, hayalperest",
};
type B = { k: string; who?: string; text?: string; mood?: string };
const out = EP.map((s) => {
  let n = 0;
  const lines = (s.beats as B[])
    .filter((b) => (b.k === "line" || b.k === "vo") && b.text)
    .map((b) => {
      n++;
      const who = b.who ?? "nina";
      return {
        file: `${s.voPrefix ?? ""}S${s.number}_${String(n).padStart(2, "0")}`,
        who,
        name: CHARACTERS[who as keyof typeof CHARACTERS].name,
        inner: b.k === "vo",
        tone: (b.k === "vo" ? "iç ses (düşünce), " : "") + (MOOD[b.mood ?? "neutral"] ?? "doğal"),
        text: b.text!,
      };
    });
  return { n: s.number, title: s.title, location: s.location, time: s.time, lines };
});
console.log(JSON.stringify(out, null, 1));
