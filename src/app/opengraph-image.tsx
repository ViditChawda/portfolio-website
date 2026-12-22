import { ImageResponse } from "next/og";

export const alt = "Vidit Chawda — Software Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 72,
          background: "#222222",
          color: "#FFFFFF",
        }}
      >
        <div style={{ fontSize: 36, color: "#a3a3a3" }}>Software Developer</div>
        <div style={{ fontSize: 156, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
          Vidit Chawda
        </div>
      </div>
    ),
    size
  );
}
