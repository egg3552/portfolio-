import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Matthew Alden | Full-Stack Web Developer";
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
          alignItems: "flex-start",
          padding: "80px",
          background:
            "linear-gradient(135deg, #020617 0%, #0f172a 50%, #1e293b 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "8px 18px",
            borderRadius: 999,
            background: "rgba(59, 130, 246, 0.15)",
            border: "1px solid rgba(59, 130, 246, 0.4)",
            color: "#60a5fa",
            fontSize: 24,
            marginBottom: 32,
          }}
        >
          Portfolio
        </div>
        <div
          style={{
            fontSize: 88,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <span>Matthew Alden</span>
          <span
            style={{
              background:
                "linear-gradient(90deg, #60a5fa 0%, #c084fc 50%, #f472b6 100%)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Full-Stack Web Developer
          </span>
        </div>
        <div
          style={{
            marginTop: 32,
            fontSize: 32,
            color: "#cbd5e1",
            maxWidth: 900,
          }}
        >
          Building modern, responsive websites with React, Next.js, Python and Django.
        </div>
      </div>
    ),
    { ...size }
  );
}
