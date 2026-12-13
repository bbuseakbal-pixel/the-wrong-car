import React from "react";
import { interpolate, spring } from "remotion";
import { CHARACTERS } from "../data/characters";
import { CharId } from "../data/types";
import { body, display, FPS, hand } from "../lib/theme";
import { Character } from "./Character";

/* ───────────── Diyalog kutusu (görsel roman tarzı) */
export const DialogueBox: React.FC<{
  who: CharId;
  text: string;
  local: number;
  dur: number;
  vo?: boolean;
  shiftLeft?: boolean;
}> = ({ who, text, local, dur, vo, shiftLeft }) => {
  const c = CHARACTERS[who];
  const inP = spring({ frame: local, fps: FPS, config: { damping: 18, stiffness: 180 } });
  const out = interpolate(local, [dur - 8, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const chars = Math.floor(interpolate(local, [4, 4 + text.length * 1.4], [0, text.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const shown = text.slice(0, chars);
  const width = shiftLeft ? 1180 : 1440;
  const left = shiftLeft ? 90 : (1920 - width) / 2;
  return (
    <div
      style={{
        position: "absolute",
        left,
        bottom: 56,
        width,
        opacity: inP * out,
        transform: `translateY(${(1 - inP) * 40}px)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -34,
          left: 36,
          background: vo ? "#2b2440" : c.color,
          color: vo ? "#ffd6e7" : "#1f1a2e",
          fontFamily: display,
          fontWeight: 700,
          fontSize: 34,
          padding: "6px 26px",
          borderRadius: 999,
          boxShadow: "0 6px 0 rgba(0,0,0,0.18)",
          zIndex: 2,
          letterSpacing: 0.5,
        }}
      >
        {vo ? `${c.name} · iç ses` : c.name}
      </div>
      <div
        style={{
          background: vo ? "rgba(32,24,52,0.88)" : "rgba(255,250,242,0.97)",
          border: `5px solid ${vo ? "#ffd6e7" : c.color}`,
          borderRadius: 34,
          padding: "40px 48px 30px",
          minHeight: 120,
          boxShadow: "0 14px 40px rgba(0,0,0,0.28)",
          fontFamily: vo ? hand : body,
          fontStyle: "normal",
          fontWeight: vo ? 700 : 800,
          fontSize: vo ? 56 : 46,
          lineHeight: 1.28,
          color: vo ? "#ffffff" : "#1f1a2e",
        }}
      >
        {shown}
        <span style={{ opacity: 0 }}>{text.slice(chars)}</span>
      </div>
    </div>
  );
};

/* ───────────── Sahne yönü / aksiyon notu */
export const ActionCaption: React.FC<{ text: string; local: number; dur: number }> = ({ text, local, dur }) => {
  const a = interpolate(local, [0, 10, dur - 10, dur], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const italic = text.startsWith("*");
  return (
    <div
      style={{
        position: "absolute",
        top: 70,
        width: "100%",
        display: "flex",
        justifyContent: "center",
        opacity: a,
        transform: `translateY(${(1 - a) * -20}px)`,
      }}
    >
      <div
        style={{
          background: italic ? "rgba(31,26,46,0.78)" : "#ffc857",
          color: italic ? "#fff" : "#1f1a2e",
          fontFamily: italic ? hand : display,
          fontWeight: 700,
          fontSize: italic ? 50 : 42,
          padding: "8px 34px",
          borderRadius: 999,
        }}
      >
        {italic ? text.replace(/\*/g, "") : text}
      </div>
    </div>
  );
};

/* ───────────── Konum kartı */
export const LocationChip: React.FC<{ n: number; title: string; location: string; time: string; frame: number }> = ({ n, title, location, time, frame }) => {
  const a = interpolate(frame, [8, 26, 200, 230], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const x = interpolate(spring({ frame: frame - 8, fps: FPS, config: { damping: 16 } }), [0, 1], [-80, 0]);
  return (
    <div style={{ position: "absolute", top: 60, left: 70, opacity: a, transform: `translateX(${x}px)` }}>
      <div style={{ fontFamily: display, fontWeight: 700, fontSize: 30, color: "#1f1a2e", background: "#ffc857", padding: "4px 20px", borderRadius: 12, display: "inline-block" }}>
        SAHNE {n} · {title.toLocaleUpperCase("tr-TR")}
      </div>
      <div style={{ marginTop: 10, fontFamily: body, fontWeight: 800, fontSize: 34, color: "#fff", background: "rgba(31,26,46,0.75)", padding: "8px 20px", borderRadius: 12 }}>
        {location} <span style={{ opacity: 0.7 }}>· {time}</span>
      </div>
    </div>
  );
};

/* ───────────── Telefon ekranı */
export type SmsMsg = { at: number; from: "me" | "them"; text: string };

export const PhoneOverlay: React.FC<{
  frame: number;
  since: number;
  until: number | null;
  mode: "chat" | "video";
  title: string;
  msgs: SmsMsg[];
  momTalking: number;
  momMood: import("../data/types").Mood;
}> = ({ frame, since, until, mode, title, msgs, momTalking, momMood }) => {
  const inP = spring({ frame: frame - since, fps: FPS, config: { damping: 16, stiffness: 140 } });
  const outP = until == null ? 0 : interpolate(frame, [until, until + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const y = (1 - inP) * 900 + outP * 900;
  const W = 440;
  const H = 860;
  const visible = msgs.filter((m) => frame >= m.at + (m.from === "them" ? 24 : 0));
  const typing = msgs.find((m) => m.from === "them" && frame >= m.at && frame < m.at + 24);
  return (
    <div style={{ position: "absolute", right: 120, top: 110, width: W, height: H, transform: `translateY(${y}px) rotate(${(1 - inP) * 6}deg)` }}>
      <div style={{ position: "absolute", inset: 0, background: "#16141d", borderRadius: 64, boxShadow: "0 30px 80px rgba(0,0,0,0.45)" }} />
      <div style={{ position: "absolute", left: 18, top: 18, right: 18, bottom: 18, borderRadius: 50, overflow: "hidden", background: mode === "video" ? "#2a2238" : "#f4f1fb" }}>
        {mode === "video" ? (
          <div style={{ position: "absolute", inset: 0 }}>
            <svg width={W - 36} height={H - 36} viewBox="-202 -760 404 824">
              <rect x={-202} y={-760} width={404} height={824} fill="#cfe7da" />
              <rect x={-202} y={-760} width={404} height={300} fill="#e6f2ea" />
              <rect x={60} y={-720} width={110} height={140} rx={8} fill="#f6d79a" />
              <g transform="translate(0,90) scale(1.25)">
                <Character id="mom" frame={frame} mood={momMood} moodSince={-999} outfit="day" hold="none" facing="right" walking={false} seated={false} talking={momTalking} gesture={false} />
              </g>
            </svg>
            <div style={{ position: "absolute", top: 40, width: "100%", textAlign: "center", fontFamily: display, fontWeight: 700, fontSize: 36, color: "#1f1a2e" }}>{title}</div>
            <div style={{ position: "absolute", top: 86, width: "100%", textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 24, color: "#1f1a2e", opacity: 0.6 }}>
              {formatTime(Math.max(0, frame - since))}
            </div>
            <div style={{ position: "absolute", bottom: 40, width: "100%", display: "flex", justifyContent: "center", gap: 30 }}>
              {["#ff3b5c", "#3a3a48", "#3a3a48"].map((c, i) => (
                <div key={i} style={{ width: 74, height: 74, borderRadius: 37, background: c }} />
              ))}
            </div>
          </div>
        ) : (
          <div style={{ position: "absolute", inset: 0 }}>
            <div style={{ height: 130, background: "#ffffff", display: "flex", alignItems: "flex-end", padding: "0 26px 18px", gap: 16, borderBottom: "2px solid #e6e1f2" }}>
              <div style={{ width: 62, height: 62, borderRadius: 31, background: title === "Bilinmeyen Numara" ? "#9aa5b1" : title === "Harry" ? "#4f7cff" : "#ffc94d", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: display, fontWeight: 700, fontSize: 32 }}>
                {title === "Bilinmeyen Numara" ? "?" : title[0]}
              </div>
              <div style={{ fontFamily: display, fontWeight: 700, fontSize: 32, color: "#1f1a2e" }}>{title}</div>
            </div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 136, bottom: 30, padding: "0 22px", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 14, overflow: "hidden" }}>
              {visible.slice(-5).map((m, i) => {
                const shownAt = m.at + (m.from === "them" ? 24 : 0);
                const p = spring({ frame: frame - shownAt, fps: FPS, config: { damping: 14, stiffness: 200 } });
                return (
                  <div key={m.at + "-" + i} style={{ alignSelf: m.from === "me" ? "flex-end" : "flex-start", maxWidth: "82%", transform: `scale(${0.6 + 0.4 * p})`, transformOrigin: m.from === "me" ? "right bottom" : "left bottom", opacity: p }}>
                    <div style={{ background: m.from === "me" ? "#ff7a59" : "#ffffff", color: m.from === "me" ? "#fff" : "#1f1a2e", fontFamily: body, fontWeight: 800, fontSize: 30, lineHeight: 1.25, padding: "14px 20px", borderRadius: 26, borderBottomRightRadius: m.from === "me" ? 6 : 26, borderBottomLeftRadius: m.from === "me" ? 26 : 6, boxShadow: "0 3px 8px rgba(0,0,0,0.08)" }}>
                      {m.text}
                    </div>
                  </div>
                );
              })}
              {typing && (
                <div style={{ alignSelf: "flex-start", background: "#fff", borderRadius: 26, padding: "16px 22px", display: "flex", gap: 8 }}>
                  {[0, 1, 2].map((k) => (
                    <div key={k} style={{ width: 14, height: 14, borderRadius: 7, background: "#9a94ad", transform: `translateY(${Math.sin(frame / 5 + k) * 4}px)` }} />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <div style={{ position: "absolute", top: 30, left: W / 2 - 60, width: 120, height: 30, borderRadius: 16, background: "#16141d" }} />
    </div>
  );
};

const formatTime = (f: number) => {
  const s = Math.floor(f / FPS);
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};
