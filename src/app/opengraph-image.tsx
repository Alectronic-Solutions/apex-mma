import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Apex MMA — Martial Arts in Riverside, CA";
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
          justifyContent: "center",
          alignItems: "flex-start",
          background: "#09090B",
          padding: "80px",
        }}
      >
        <div
          style={{
            width: 48,
            height: 6,
            background: "#EF4444",
            marginBottom: 32,
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: 140,
            fontWeight: 900,
            letterSpacing: "-0.04em",
            color: "#FAFAFA",
            textTransform: "uppercase",
            lineHeight: 1,
          }}
        >
          Apex MMA
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 32,
            color: "#A1A1AA",
            marginTop: 24,
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          Brazilian Jiu-Jitsu · Muay Thai · Wrestling · MMA Striking
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 26,
            color: "#EF4444",
            marginTop: 40,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          Riverside, CA — Free Trial Class
        </div>
      </div>
    ),
    { ...size }
  );
}
