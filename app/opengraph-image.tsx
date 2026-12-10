import { ImageResponse } from "next/og";
import { OG_BG } from "@/lib/og-bg";

export const alt = "Veterinaria Alltopets · Breña, Lima";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const src = OG_BG;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0f2a27" }}>
        <img src={src} alt="" width={1200} height={630} style={{ position: "absolute", inset: 0, width: 1200, height: 630, objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "linear-gradient(90deg, rgba(15,42,39,0.95) 0%, rgba(15,42,39,0.75) 50%, rgba(15,42,39,0.1) 100%)" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, color: "white", width: 800 }}>
          <div style={{ display: "flex", fontSize: 34, color: "#f0a04b" }}>Breña, Lima</div>
          <div style={{ display: "flex", fontSize: 88, fontWeight: 800, marginTop: 16, lineHeight: 1.05 }}>Veterinaria Alltopets</div>
          <div style={{ display: "flex", fontSize: 36, marginTop: 24, color: "rgba(255,255,255,0.9)" }}>Cuidado veterinario con cariño</div>
          <div style={{ display: "flex", fontSize: 32, marginTop: 36, color: "#f0a04b" }}>4.6 de 5 · 211 reseñas en Google</div>
        </div>
      </div>
    ),
    size,
  );
}
