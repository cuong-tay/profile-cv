import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          height: "100%",
          width: "100%",
          background: "#f4efe7",
          color: "#1f2933",
          padding: "64px",
          fontFamily: "serif",
          justifyContent: "space-between",
          alignItems: "stretch",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "72%",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 28,
              letterSpacing: 6,
              textTransform: "uppercase",
            }}
          >
            Software Engineer
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ fontSize: 84, lineHeight: 1 }}>Vu Manh Cuong</div>
            <div style={{ fontSize: 34, lineHeight: 1.45, color: "#334155" }}>
              Backend systems, real-time platforms, AI-assisted moderation, and
              pragmatic cloud delivery.
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "22%",
            borderLeft: "1px solid rgba(31, 41, 51, 0.16)",
            paddingLeft: "32px",
          }}
        >
          <div style={{ display: "flex", fontSize: 24, color: "#2a5b8f" }}>
            Selected Work
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 26,
              lineHeight: 1.5,
            }}
          >
            Livestream AI
            <br />
            Crypto Trading
            <br />
            Smart Home
          </div>
          <div
            style={{
              display: "flex",
              height: 18,
              width: 18,
              borderRadius: 9999,
              background: "#c4642f",
            }}
          />
        </div>
      </div>
    ),
    size,
  );
}
