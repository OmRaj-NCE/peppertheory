import { ImageResponse } from "next/og";

export const alt = "Pepper Theory — Full-Service Brand & Technology Agency";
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
          padding: "68px",
          backgroundColor: "#17151D",
          color: "#F5F0E8",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "18px",
                height: "18px",
                borderRadius: "9999px",
                backgroundColor: "#FF7357",
              }}
            />
            <span
              style={{
                fontSize: "26px",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                textTransform: "uppercase",
              }}
            >
              Pepper Theory
            </span>
          </div>
          <span
            style={{
              fontSize: "16px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#C7F36B",
              fontWeight: 600,
            }}
          >
            Patna · Bihar · India
          </span>
        </div>

        {/* Main Tagline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "78px",
              fontWeight: 800,
              lineHeight: 0.96,
              letterSpacing: "-0.04em",
              textTransform: "uppercase",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>We make brands</span>
            <span style={{ color: "#FF7357" }}>impossible to ignore.</span>
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "rgba(245, 240, 232, 0.76)",
              maxWidth: "900px",
              lineHeight: 1.35,
            }}
          >
            Full-Service Brand &amp; Technology Agency — Websites, SEO, Video
            Production, Content &amp; Automation.
          </div>
        </div>

        {/* Bottom Accent Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(245, 240, 232, 0.16)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "rgba(245, 240, 232, 0.7)",
          }}
        >
          <span>Creativity × Technology · Built for Business Growth</span>
          <div style={{ display: "flex", gap: "10px" }}>
            <div style={{ width: "28px", height: "8px", borderRadius: "999px", background: "#FF7357" }} />
            <div style={{ width: "28px", height: "8px", borderRadius: "999px", background: "#C7F36B" }} />
            <div style={{ width: "28px", height: "8px", borderRadius: "999px", background: "#5265F5" }} />
            <div style={{ width: "28px", height: "8px", borderRadius: "999px", background: "#E9B8D0" }} />
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
