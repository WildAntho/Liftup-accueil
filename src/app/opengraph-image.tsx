import { ImageResponse } from "next/og";

export const alt = "LiftUp, l'application de coaching sportif pour les coachs et les sportifs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #eff5ff 0%, #ffffff 55%, #f3e8ff 100%)",
          color: "#1f1f1f",
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 800, color: "#3b82f6", letterSpacing: -2 }}>LiftUp</div>
        <div style={{ marginTop: 36, fontSize: 76, fontWeight: 800, lineHeight: 1.05, textTransform: "uppercase", maxWidth: 1000 }}>
          L&apos;application de coaching sportif
        </div>
        <div style={{ marginTop: 28, fontSize: 34, color: "#52525b" }}>Pour les coachs et les sportifs. Avec ou sans coaching.</div>
      </div>
    ),
    size,
  );
}
