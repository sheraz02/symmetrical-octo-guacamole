import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = site.title;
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
          justifyContent: "space-between",
          padding: 80,
          background: "#111111",
          color: "#f5f3ed",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 40, letterSpacing: 4 }}>
          <svg width="56" height="56" viewBox="0 0 28 28" style={{ marginRight: 20 }}>
            <path d="M14 2 26 8 14 14 2 8Z" fill="#f5f3ed" />
            <path d="m2 14 12 6 12-6" fill="none" stroke="#7c87ff" strokeWidth="2.6" />
            <path d="m2 20 12 6 12-6" fill="none" stroke="#f5f3ed" strokeWidth="2.6" />
          </svg>
          REXSIS
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 70, lineHeight: 1.15 }}>
          <span>Building Digital Experiences.</span>
          <span style={{ color: "#a7a69f" }}>Engineering Intelligent Solutions.</span>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#a3acff" }}>
          Web Development and AI Solutions
        </div>
      </div>
    ),
    size,
  );
}
