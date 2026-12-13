// Tüm ses efektlerini ve fon müziklerini kodla üretir (telifsiz).
// Kullanım: node scripts/gen-audio.mjs
import fs from "node:fs";
import path from "node:path";

const SR = 44100;
const OUT = path.resolve("public/audio");
fs.mkdirSync(OUT, { recursive: true });

let seed = 1;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const noise = () => rnd() * 2 - 1;

function writeWav(name, L, R = L) {
  const n = L.length;
  const buf = Buffer.alloc(44 + n * 4);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * 4, 4); buf.write("WAVE", 8);
  buf.write("fmt ", 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34);
  buf.write("data", 36); buf.writeUInt32LE(n * 4, 40);
  let peak = 0;
  for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  const g = peak > 0.95 ? 0.95 / peak : 1;
  for (let i = 0; i < n; i++) {
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i] * g)) * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i] * g)) * 32767), 46 + i * 4);
  }
  fs.writeFileSync(path.join(OUT, name), buf);
  console.log("✓", name, (n / SR).toFixed(1) + "s");
}

const arr = (sec) => new Float32Array(Math.round(sec * SR));
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);

/* ───────────── SFX */
function sfx() {
  // araba kilidi: iki kısa bip
  let a = arr(0.7);
  for (const st of [0, 0.28]) for (let i = 0; i < 0.16 * SR; i++) {
    const t = i / SR; const env = Math.min(1, t * 200) * Math.min(1, (0.16 - t) * 60);
    a[Math.round(st * SR) + i] += (Math.sign(Math.sin(2 * Math.PI * 1950 * t)) * 0.25 + Math.sin(2 * Math.PI * 1950 * t) * 0.3) * env;
  }
  writeWav("sfx-beep.wav", a);

  // telefon zili
  a = arr(2.2);
  for (let i = 0; i < a.length; i++) {
    const t = i / SR; const on = (t % 1.1) < 0.8 ? 1 : 0;
    const trem = (Math.floor(t * 20) % 2) ? 1 : 0.5;
    a[i] = on * trem * (Math.sin(2 * Math.PI * 1318 * t) + Math.sin(2 * Math.PI * 1567 * t)) * 0.22;
  }
  writeWav("sfx-ring.wav", a);

  // mesaj gelen: "pop"
  a = arr(0.35);
  for (let i = 0; i < a.length; i++) { const t = i / SR; const f = 900 + 700 * Math.exp(-t * 30); a[i] = Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 14) * 0.6; }
  writeWav("sfx-pop.wav", a);

  // mesaj giden: "whoop"
  a = arr(0.3);
  for (let i = 0; i < a.length; i++) { const t = i / SR; const f = 500 + 1400 * t / 0.3; a[i] = Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 10) * 0.45; }
  writeWav("sfx-send.wav", a);

  // whoosh
  a = arr(0.9); let lp = 0;
  for (let i = 0; i < a.length; i++) { const t = i / SR; const env = Math.sin(Math.PI * t / 0.9) ** 2; const k = 0.02 + 0.2 * env; lp += k * (noise() - lp); a[i] = lp * env * 1.6; }
  writeWav("sfx-whoosh.wav", a);

  // çarpma
  a = arr(0.5);
  for (let i = 0; i < a.length; i++) { const t = i / SR; a[i] = (Math.sin(2 * Math.PI * (90 - 40 * t) * t) * 0.8 + noise() * 0.3 * Math.exp(-t * 40)) * Math.exp(-t * 10); }
  writeWav("sfx-thud.wav", a);

  // dökülme / şıpırtı
  a = arr(1.6); lp = 0;
  for (let i = 0; i < a.length; i++) { const t = i / SR; const env = Math.min(1, t * 6) * Math.exp(-t * 2.2); lp += 0.08 * (noise() - lp); const gl = Math.sin(2 * Math.PI * (300 + 200 * Math.sin(t * 40)) * t) * 0.15; a[i] = (lp * 1.4 + gl) * env; }
  writeWav("sfx-splash.wav", a);

  // motor + uzaklaşma
  a = arr(3.2);
  for (let i = 0; i < a.length; i++) {
    const t = i / SR; const f = 48 + 40 * Math.min(1, t / 1.5);
    const env = Math.min(1, t * 4) * Math.max(0, 1 - t / 3.2);
    let s = 0; for (let h = 1; h < 7; h++) s += Math.sin(2 * Math.PI * f * h * t + h) / h;
    a[i] = s * env * 0.35 + noise() * 0.04 * env;
  }
  writeWav("sfx-engine.wav", a);

  // şaşırma "dın!" (komik vurgu)
  a = arr(0.8);
  for (let i = 0; i < a.length; i++) { const t = i / SR; a[i] = (Math.sin(2 * Math.PI * 523 * t) + Math.sin(2 * Math.PI * 659 * t) * 0.6 + Math.sin(2 * Math.PI * 784 * t) * 0.4) * Math.exp(-t * 4) * 0.3; }
  writeWav("sfx-gasp.wav", a);
}

/* ───────────── Müzik */
function music({ name, bpm, bars, chords, style }) {
  const beat = 60 / bpm;
  const dur = bars * 4 * beat;
  const L = arr(dur), R = arr(dur);
  const add = (buf, start, data, gain) => { const s0 = Math.round(start * SR); for (let i = 0; i < data.length && s0 + i < buf.length; i++) buf[s0 + i] += data[i] * gain; };
  const tone = (freq, len, kind, decay) => {
    const d = new Float32Array(Math.round(len * SR));
    for (let i = 0; i < d.length; i++) {
      const t = i / SR;
      const env = Math.min(1, t * (kind === "pad" ? 3 : 300)) * (kind === "pad" ? Math.min(1, (len - t) * 3) : Math.exp(-t * decay));
      let v;
      if (kind === "pluck") v = Math.sin(2 * Math.PI * freq * t) + 0.35 * Math.sin(4 * Math.PI * freq * t) * Math.exp(-t * 8);
      else if (kind === "pad") v = (Math.sin(2 * Math.PI * freq * t) + Math.sin(2 * Math.PI * freq * 1.003 * t) + 0.3 * Math.sin(4 * Math.PI * freq * t)) / 2;
      else if (kind === "bass") v = Math.sin(2 * Math.PI * freq * t) + 0.25 * Math.sin(4 * Math.PI * freq * t);
      else v = Math.sin(2 * Math.PI * freq * t) + 0.5 * Math.sin(2 * Math.PI * freq * 2 * t) + 0.25 * Math.sin(2 * Math.PI * freq * 3 * t);
      d[i] = v * env;
    }
    return d;
  };
  const kick = () => { const d = arr(0.35); for (let i = 0; i < d.length; i++) { const t = i / SR; d[i] = Math.sin(2 * Math.PI * (50 + 110 * Math.exp(-t * 25)) * t) * Math.exp(-t * 9); } return d; };
  const hat = () => { const d = arr(0.06); let hp = 0, prev = 0; for (let i = 0; i < d.length; i++) { const n = noise(); hp = n - prev; prev = n; d[i] = hp * Math.exp(-(i / SR) * 70) * 0.5; } return d; };
  const snare = () => { const d = arr(0.25); for (let i = 0; i < d.length; i++) { const t = i / SR; d[i] = (noise() * 0.7 + Math.sin(2 * Math.PI * 190 * t) * 0.4) * Math.exp(-t * 18); } return d; };
  const K = kick(), Hh = hat(), S = snare();

  for (let bar = 0; bar < bars; bar++) {
    const ch = chords[bar % chords.length];
    const t0 = bar * 4 * beat;
    // pad
    if (style !== "party") for (const n of ch) { const d = tone(midi(n), 4 * beat, "pad"); add(L, t0, d, 0.07); add(R, t0, d, 0.07); }
    // bass
    const root = ch[0] - 12;
    if (style === "party") for (let e = 0; e < 8; e++) { if (e % 2) { const d = tone(midi(root), beat * 0.45, "bass", 6); add(L, t0 + e * beat / 2, d, 0.3); add(R, t0 + e * beat / 2, d, 0.3); } }
    else for (const b of [0, 2.5]) { const d = tone(midi(root), beat * 1.2, "bass", 2.5); add(L, t0 + b * beat, d, 0.22); add(R, t0 + b * beat, d, 0.22); }
    // arpej / melodi
    const pattern = style === "night" ? [0, 3, 6] : style === "party" ? [0, 0.75, 1.5, 2, 2.75, 3.5] : [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5];
    pattern.forEach((p, j) => {
      const n = ch[(j + bar) % ch.length] + 12 + (j % 4 === 3 ? 12 : 0);
      const d = tone(midi(n), beat * 1.5, style === "party" ? "lead" : "pluck", style === "night" ? 2 : 5);
      const pan = j % 2 ? 0.7 : 1;
      add(L, t0 + p * beat, d, (style === "party" ? 0.08 : 0.12) * pan);
      add(R, t0 + p * beat, d, (style === "party" ? 0.08 : 0.12) * (1.7 - pan));
    });
    // davul
    if (style !== "night") {
      for (let q = 0; q < 4; q++) {
        if (style === "party" || q === 0 || q === 2) { add(L, t0 + q * beat, K, style === "party" ? 0.6 : 0.35); add(R, t0 + q * beat, K, style === "party" ? 0.6 : 0.35); }
        if (q === 1 || q === 3) { add(L, t0 + q * beat, S, style === "party" ? 0.25 : 0.14); add(R, t0 + q * beat, S, style === "party" ? 0.25 : 0.14); }
        for (const h of [0, 0.5]) { add(L, t0 + (q + h) * beat, Hh, 0.12); add(R, t0 + (q + h) * beat, Hh, 0.16); }
      }
    }
  }
  writeWav(`music-${name}.wav`, L, R);
}

sfx();
// C - G - Am - F (neşeli kampüs)
music({ name: "campus", bpm: 96, bars: 8, chords: [[60, 64, 67, 71], [55, 59, 62, 66], [57, 60, 64, 67], [53, 57, 60, 64]], style: "campus" });
// Am - F - C - G (parti)
music({ name: "party", bpm: 118, bars: 8, chords: [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62]], style: "party" });
// Fmaj7 - Em7 - Dm7 - Cmaj7 (gece / duygusal)
music({ name: "night", bpm: 72, bars: 8, chords: [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]], style: "night" });
