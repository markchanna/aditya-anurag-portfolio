import { ImageResponse } from "next/og";
import { SITE } from "@/constants/content";

export const runtime = "edge";
export const alt = SITE.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg,#050505 0%,#0b0b0b 60%,#1a1308 100%)",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 999,
              background: "#C8A66B",
              color: "#050505",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            A
          </div>
          <div style={{ fontSize: 22, color: "rgba(255,255,255,0.7)" }}>
            {SITE.short}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.0, letterSpacing: -2 }}>
            Building Products,
          </div>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.0, letterSpacing: -2 }}>
            Investments &amp;
          </div>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.0, letterSpacing: -2 }}>
            Operations That Scale.
          </div>
          <div style={{ marginTop: 28, fontSize: 22, color: "rgba(255,255,255,0.65)" }}>
            MBA · Hult Dubai · Class of 2026
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
