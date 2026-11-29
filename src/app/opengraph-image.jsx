import { ImageResponse } from "next/og";
import { site, profile } from "@/data/PortfolioData";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#237373" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 980,
            background: "#C0C0C0",
            padding: 6,
            borderTop: "4px solid #DFDFDF",
            borderLeft: "4px solid #DFDFDF",
            borderRight: "4px solid #404040",
            borderBottom: "4px solid #404040",
            boxShadow: "12px 12px 0 rgba(0,0,0,.22)",
          }}
        >
          <div style={{ display: "flex", padding: "10px 18px", color: "#fff", fontSize: 32, background: "linear-gradient(90deg, #7A1240, #D9536F)" }}>
            hello_world.exe
          </div>
          <div style={{ display: "flex", flexDirection: "column", background: "#fff", padding: "56px 56px", marginTop: 6 }}>
            <div style={{ fontSize: 68, fontWeight: 700, color: "#000" }}>{profile.name}</div>
            <div style={{ fontSize: 34, color: "#0A246A", marginTop: 12 }}>{profile.focus}</div>
            <div style={{ fontSize: 30, color: "#333", marginTop: 36, fontFamily: "monospace" }}>{`> ${profile.tagline}_`}</div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
