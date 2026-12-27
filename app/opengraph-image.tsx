import { ImageResponse } from "next/og";

export const alt = "Mende — Interactive Periodic Table of Elements";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const MOTIF_TILES = [
  { number: "1", symbol: "H", name: "Hydrogen", accent: "#22c55e" },
  { number: "6", symbol: "C", name: "Carbon", accent: "#22c55e" },
  { number: "8", symbol: "O", name: "Oxygen", accent: "#22c55e" },
  { number: "26", symbol: "Fe", name: "Iron", accent: "#3b82f6" },
  { number: "79", symbol: "Au", name: "Gold", accent: "#3b82f6" },
  { number: "101", symbol: "Md", name: "Mendelevium", accent: "#a855f7" },
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0a0a0a",
          color: "#ededed",
          fontFamily: "sans-serif",
          padding: "48px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #262626",
            backgroundColor: "#111111",
            borderRadius: "20px",
            padding: "56px 72px",
            gap: "36px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "18px",
              }}
            >
              <svg width="46" height="46" viewBox="0 0 18 18" fill="none">
                <rect
                  x="2"
                  y="2"
                  width="14"
                  height="14"
                  rx="3.5"
                  stroke="#ededed"
                  strokeWidth="1.5"
                />
                <path
                  d="M5.6 12.2V5.8L9 9.7L12.4 5.8V12.2"
                  stroke="#ededed"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                style={{
                  fontSize: "56px",
                  fontWeight: 600,
                  letterSpacing: "-0.03em",
                }}
              >
                Mende
              </span>
            </div>
            <span
              style={{
                fontSize: "22px",
                color: "#a3a3a3",
                letterSpacing: "-0.01em",
              }}
            >
              Interactive periodic table of 118 chemical elements
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            {MOTIF_TILES.map((tile) => (
              <div
                key={tile.symbol}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  width: "92px",
                  height: "100px",
                  padding: "10px 12px",
                  borderRadius: "10px",
                  border: "1px solid #262626",
                  borderTop: `2px solid ${tile.accent}`,
                  backgroundColor: "#161616",
                }}
              >
                <span
                  style={{
                    fontSize: "13px",
                    color: "#737373",
                    fontFamily: "monospace",
                  }}
                >
                  {tile.number}
                </span>
                <span
                  style={{
                    fontSize: "30px",
                    fontWeight: 600,
                    color: "#ededed",
                    lineHeight: 1,
                  }}
                >
                  {tile.symbol}
                </span>
                <span
                  style={{
                    fontSize: "11px",
                    color: "#a3a3a3",
                  }}
                >
                  {tile.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
