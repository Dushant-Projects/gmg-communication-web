import { ImageResponse } from "next/og";

export const alt = "GMG Store — smartphones and accessories in Pakistan";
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
          padding: "76px 88px",
          background: "#f8f7f3",
          color: "#171717",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, color: "#9a7130", fontSize: 26, fontWeight: 700, letterSpacing: 5 }}>
          <span style={{ width: 42, height: 4, background: "#b88a3b" }} /> GMG STORE
        </div>
        <div style={{ marginTop: 34, fontSize: 68, lineHeight: 1.08, fontWeight: 800, maxWidth: 1000 }}>
          Smartphones &amp; accessories, all in one place.
        </div>
        <div style={{ marginTop: 26, fontSize: 30, color: "#5e5a52" }}>Shop online in Pakistan</div>
        <div style={{ display: "flex", marginTop: 46, alignItems: "center", gap: 16, fontSize: 23, color: "#9a7130", fontWeight: 700 }}>
          <span style={{ borderRadius: 999, background: "#b88a3b", width: 14, height: 14 }} /> Explore trusted brands and new arrivals
        </div>
      </div>
    ),
    { ...size },
  );
}
