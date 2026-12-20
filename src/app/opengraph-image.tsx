import { ImageResponse } from "next/og";

export const alt = "SahiDaam — Independent Buying & Repair Advisor";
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
          justifyContent: "center",
          padding: "72px 84px",
          background: "#F7F1DF",
          color: "#11392F",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, fontWeight: 800, color: "#1d5e4d" }}>
          SAHIDAAM · INDEPENDENT CONSUMER ADVISORY
        </div>
        <div style={{ display: "flex", marginTop: 36, maxWidth: 980, fontSize: 70, lineHeight: 1.08, fontWeight: 800 }}>
          Make the right decision before you spend.
        </div>
        <div style={{ display: "flex", marginTop: 34, maxWidth: 920, fontSize: 30, lineHeight: 1.35, color: "#3e524b" }}>
          Compare products · Check quotations · Evaluate repair vs replacement
        </div>
        <div style={{ display: "flex", marginTop: 48, width: 180, height: 8, borderRadius: 8, background: "#F3C755" }} />
      </div>
    ),
    size
  );
}
