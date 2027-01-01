import { ImageResponse } from "next/og";
import { ogFontExtraBold } from "./og-fonts";

// Shared-link preview image (1200x630). Next builds it once as a static PNG
// and adds the og:image and twitter:image tags automatically.

export const alt = "Scanleaf — Scanned PDFs to clean Markdown";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const accent = "#0f766e";
const ink = "#14171c";
const muted = "#56606b";

function Bar({ width }: { width: number }) {
  return (
    <div
      style={{
        width,
        height: 8,
        borderRadius: 5,
        backgroundColor: "#ffffff",
      }}
    />
  );
}

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "76px 84px",
          backgroundColor: "#ffffff",
          backgroundImage: "linear-gradient(135deg, #ffffff 40%, #e7f3f1 100%)",
          fontFamily: "Geist",
          fontWeight: 800,
          color: ink,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <div
              style={{
                width: 78,
                height: 78,
                borderRadius: 21,
                backgroundColor: accent,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "flex-start",
                paddingLeft: 22,
                gap: 7,
              }}
            >
              <Bar width={34} />
              <Bar width={25} />
              <Bar width={16} />
            </div>
            <div
              style={{
                fontSize: 50,
                letterSpacing: -1.5,
                color: ink,
              }}
            >
              Scanleaf
            </div>
          </div>
          <div
            style={{
              display: "flex",
              padding: "12px 26px",
              borderRadius: 999,
              border: "2px solid #c9e3df",
              backgroundColor: "#ffffff",
              color: "#0b5a54",
              fontSize: 26,
            }}
          >
            Founding offer: $6 for 500 pages
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 92,
              letterSpacing: -3.2,
              lineHeight: 1.04,
            }}
          >
            <div style={{ display: "flex" }}>Scanned PDFs →</div>
            <div style={{ display: "flex", color: accent }}>clean Markdown</div>
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 30,
              color: muted,
              lineHeight: 1.4,
            }}
          >
            Books and scanned PDFs in 50+ languages, for Obsidian and AI.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              width: 64,
              height: 8,
              borderRadius: 4,
              backgroundColor: accent,
            }}
          />
          <div style={{ fontSize: 24, color: muted }}>
            Reserve before launch. No payment today.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Geist",
          data: Buffer.from(ogFontExtraBold, "base64"),
          weight: 800,
          style: "normal",
        },
      ],
    }
  );
}
