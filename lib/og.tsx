// Open Graph card: navy, the logo on a white chip, the page's line, and a thin orange voice strand.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

export async function ogImage(eyebrow: string, line: string) {
  const logo = `data:image/svg+xml;base64,${(await readFile(join(process.cwd(), "public/brand/aznex-logo.svg"))).toString("base64")}`;
  const strand = Array.from({ length: 121 }, (_, i) => {
    const x = i * 10;
    const env = Math.sin((Math.PI * i) / 120);
    return `${i ? "L" : "M"}${x} ${(70 + Math.sin(i * 0.55) * 34 * env).toFixed(1)}`;
  }).join(" ");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "radial-gradient(120% 90% at 50% 0%, #0A2F66, #00214D 55%, #000F26)", color: "white" }}>
        <div style={{ display: "flex", alignItems: "center", background: "white", borderRadius: 999, padding: "14px 26px", width: 260 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={208} height={56} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, letterSpacing: 4, textTransform: "uppercase", color: "rgba(255,255,255,0.75)" }}>{eyebrow}</div>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, marginTop: 18, maxWidth: 980, letterSpacing: -1.5 }}>{line}</div>
        </div>
        <svg width="1056" height="140" viewBox="0 0 1200 140" style={{ marginLeft: 0 }}>
          <path d={strand} fill="none" stroke="#F96303" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>
    ),
    ogSize,
  );
}
