import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

// Prerendered at build time; required for `output: export` (GitHub Pages).
export const dynamic = "force-static";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${SITE.name} — ${SITE.tagline}`;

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
          backgroundColor: "#faf6ef",
          padding: "80px 90px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: 10,
            backgroundColor: "#ae5b21",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 30,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#857a6e",
          }}
        >
          Android · EPUB &amp; PDF Reader
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 108,
            fontWeight: 700,
            color: "#231e19",
            letterSpacing: -3,
          }}
        >
          {SITE.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 18,
            fontSize: 52,
            color: "#8e4617",
          }}
        >
          {SITE.tagline}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 40,
            maxWidth: 880,
            fontSize: 32,
            lineHeight: 1.45,
            color: "#5a5048",
          }}
        >
          {SITE.description}
        </div>
      </div>
    ),
    size,
  );
}
