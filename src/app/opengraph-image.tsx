import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Vinoth Praba — Frontend Systems Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0B0B0A",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#9A937F",
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          <span>Software Engineer — Frontend Systems</span>
          <span>Bangalore, India</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              color: "#F0EDE4",
              fontSize: 120,
              fontWeight: 700,
              letterSpacing: -4,
              textTransform: "uppercase",
              lineHeight: 0.95,
            }}
          >
            Vinoth Praba<span style={{ color: "#E0963C" }}>.</span>
          </div>
          <div
            style={{
              marginTop: 28,
              color: "#9A937F",
              fontSize: 30,
            }}
          >
            React · Next.js · TypeScript · Enterprise product interfaces
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#6E6859",
            fontSize: 20,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          <span>vinoth-ai.vercel.app</span>
          <span style={{ color: "#E0963C" }}>Selected work · 4 systems</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
