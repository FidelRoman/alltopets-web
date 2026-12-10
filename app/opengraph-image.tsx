import { ImageResponse } from "next/og";

export const alt = "Veterinaria Alltopets · Breña, Lima";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(135deg,#0d9488,#115e59)", color: "white" }}>
        <div style={{ display: "flex", fontSize: 40, color: "#ffb26b" }}>Breña, Lima</div>
        <div style={{ display: "flex", fontSize: 96, fontWeight: 800, marginTop: 20 }}>Veterinaria Alltopets</div>
        <div style={{ display: "flex", fontSize: 40, marginTop: 24 }}>Cuidamos a tu mascota como de la familia</div>
        <div style={{ display: "flex", fontSize: 36, marginTop: 40, color: "#fde68a" }}>4.6 de 5 · 211 reseñas en Google</div>
      </div>
    ),
    size,
  );
}
