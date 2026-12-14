import React from "react";
import { Img, interpolate, spring, staticFile } from "remotion";
import { body, display, FPS } from "../lib/theme";
import { IMAGE_FILES } from "./manifest";

export type PhoneMsg = { at: number; from: "me" | "them"; text: string };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const TYPING = 26;

export const FilmPhone: React.FC<{
  frame: number;
  since: number;
  until: number | null;
  mode: "chat" | "video";
  title: string;
  msgs: PhoneMsg[];
}> = ({ frame, since, until, mode, title, msgs }) => {
  const inP = spring({ frame: frame - since, fps: FPS, config: { damping: 18, stiffness: 120 } });
  const outP = until == null ? 0 : interpolate(frame, [until, until + 20], [0, 1], clamp);
  const W = 380;
  const H = 770;
  const y = (1 - inP) * 1000 + outP * 1000;
  const shown = msgs.filter((m) => frame >= m.at + (m.from === "them" ? TYPING : 0));
  const typing = msgs.find((m) => m.from === "them" && frame >= m.at && frame < m.at + TYPING);
  const momImg = IMAGE_FILES["s6_mom"];
  return (
    <div style={{ position: "absolute", right: 160, top: 158, width: W, height: H, transform: `translateY(${y}px) rotate(${(1 - inP) * 5 - 2}deg)`, filter: "drop-shadow(0 40px 60px rgba(0,0,0,0.55))" }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(145deg,#2a2a30,#0d0d10)", borderRadius: 66, border: "2px solid #45454d" }} />
      <div style={{ position: "absolute", left: 14, top: 14, right: 14, bottom: 14, borderRadius: 54, overflow: "hidden", background: mode === "video" ? "#111" : "#f2f2f7" }}>
        {mode === "video" ? (
          <div style={{ position: "absolute", inset: 0 }}>
            {momImg ? (
              <Img src={staticFile(momImg)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.05 + (frame - since) * 0.0002})` }} />
            ) : (
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#5b6b63,#2c3530)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: body, fontSize: 26, opacity: 0.7 }}>s6_mom</div>
            )}
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 160, background: "linear-gradient(rgba(0,0,0,0.55),transparent)" }} />
            <div style={{ position: "absolute", top: 60, width: "100%", textAlign: "center", fontFamily: display, fontWeight: 600, fontSize: 34, color: "#fff" }}>{title}</div>
            <div style={{ position: "absolute", top: 104, width: "100%", textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 22, color: "#fff", opacity: 0.75 }}>
              {fmt(Math.max(0, frame - since))}
            </div>
            <div style={{ position: "absolute", bottom: 46, width: "100%", display: "flex", justifyContent: "center", gap: 28 }}>
              {["rgba(255,255,255,0.25)", "#ff3b30", "rgba(255,255,255,0.25)"].map((c, i) => (
                <div key={i} style={{ width: 72, height: 72, borderRadius: 36, background: c, backdropFilter: "blur(10px)" }} />
              ))}
            </div>
          </div>
        ) : (
          <div style={{ position: "absolute", inset: 0 }}>
            <div style={{ height: 150, background: "rgba(248,248,250,0.96)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", paddingBottom: 14, borderBottom: "1px solid #ddd" }}>
              <div style={{ width: 58, height: 58, borderRadius: 29, background: title === "Bilinmeyen Numara" ? "#a1a1aa" : title === "Harry" ? "#3b5bdb" : "#f2b84b", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: display, fontWeight: 600, fontSize: 28 }}>
                {title === "Bilinmeyen Numara" ? "?" : title[0]}
              </div>
              <div style={{ marginTop: 6, fontFamily: body, fontWeight: 700, fontSize: 22, color: "#111" }}>{title}</div>
            </div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 160, bottom: 26, padding: "0 18px", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 10, overflow: "hidden" }}>
              {shown.slice(-5).map((m, i) => {
                const at = m.at + (m.from === "them" ? TYPING : 0);
                const p = spring({ frame: frame - at, fps: FPS, config: { damping: 15, stiffness: 220 } });
                return (
                  <div key={`${m.at}-${i}`} style={{ alignSelf: m.from === "me" ? "flex-end" : "flex-start", maxWidth: "80%", opacity: p, transform: `scale(${0.7 + 0.3 * p})`, transformOrigin: m.from === "me" ? "right bottom" : "left bottom" }}>
                    <div style={{ background: m.from === "me" ? "#0a84ff" : "#e5e5ea", color: m.from === "me" ? "#fff" : "#111", fontFamily: body, fontWeight: 700, fontSize: 27, lineHeight: 1.25, padding: "12px 18px", borderRadius: 24 }}>{m.text}</div>
                  </div>
                );
              })}
              {typing && (
                <div style={{ alignSelf: "flex-start", background: "#e5e5ea", borderRadius: 24, padding: "15px 20px", display: "flex", gap: 7 }}>
                  {[0, 1, 2].map((k) => (
                    <div key={k} style={{ width: 12, height: 12, borderRadius: 6, background: "#8e8e93", opacity: 0.5 + 0.5 * Math.sin(frame / 5 + k) }} />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <div style={{ position: "absolute", top: 30, left: W / 2 - 62, width: 124, height: 34, borderRadius: 17, background: "#000" }} />
    </div>
  );
};

/** iOS tarzı bildirim (gelen arama / cevapsız arama) */
export const Notice: React.FC<{ frame: number; start: number; dur: number; title: string; sub: string; color: string; ringing?: boolean }> = ({ frame, start, dur, title, sub, color, ringing }) => {
  const l = frame - start;
  if (l < 0 || l > dur) return null;
  const p = spring({ frame: l, fps: FPS, config: { damping: 16 } });
  const out = interpolate(l, [dur - 15, dur], [1, 0], clamp);
  const buzz = ringing ? Math.sin(frame * 1.7) * 3 * (Math.floor(l / 20) % 2) : 0;
  return (
    <div style={{ position: "absolute", top: 160, left: "50%", width: 760, marginLeft: -380, transform: `translate(${buzz}px, ${(1 - p) * -200}px)`, opacity: out }}>
      <div style={{ background: "rgba(30,30,34,0.82)", backdropFilter: "blur(20px)", borderRadius: 34, padding: "22px 28px", display: "flex", alignItems: "center", gap: 22, boxShadow: "0 20px 50px rgba(0,0,0,0.4)" }}>
        <div style={{ width: 70, height: 70, borderRadius: 35, background: color, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: display, fontWeight: 600, fontSize: 34, color: "#fff" }}>A</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: body, fontWeight: 800, fontSize: 32, color: "#fff" }}>{title}</div>
          <div style={{ fontFamily: body, fontWeight: 700, fontSize: 26, color: "rgba(255,255,255,0.7)" }}>{sub}</div>
        </div>
        {ringing && (
          <div style={{ display: "flex", gap: 14 }}>
            <div style={{ width: 62, height: 62, borderRadius: 31, background: "#ff3b30" }} />
            <div style={{ width: 62, height: 62, borderRadius: 31, background: "#34c759" }} />
          </div>
        )}
      </div>
    </div>
  );
};

const fmt = (f: number) => {
  const s = Math.floor(f / FPS);
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};
