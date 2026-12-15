import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/**
 * Branded link-preview card (WhatsApp, LinkedIn, X, Slack, iMessage…).
 * Warm paper + flame orange + real project screenshots, per DESIGN.md v2.
 * Assets live in src/og-assets: Satori cannot decode WebP, so the
 * screenshots there are small JPEG copies of public/projects/*.webp.
 */
export const SOCIAL_ALT = "Jayant Systems — You run the business. We handle the digital. Websites, software and AI automation.";

const PAPER = "#F7F1EA";
const INK = "#161310";
const FLAME = "#F37021";
const FLAME_INK = "#B8430A";
const MUTED = "#6B625A";
const HAIRLINE = "#E2D7CA";

const asset = (f: string) => readFile(join(process.cwd(), "src/og-assets", f));
const dataUrl = async (f: string) => `data:image/jpeg;base64,${(await asset(f)).toString("base64")}`;

export async function renderSocialCard({ width, height }: { width: number; height: number }) {
  const [bricolage, geist, shotA, shotB, shotC] = await Promise.all([
    asset("BricolageGrotesque-Bold.ttf"),
    asset("Geist-Regular.ttf"),
    dataUrl("feminy.jpg"),
    dataUrl("msitwebsite.jpg"),
    dataUrl("teachersathi.jpg"),
  ]);

  const shot = (src: string, style: Record<string, string | number>) => (
    <div
      style={{
        position: "absolute",
        display: "flex",
        width: 400,
        height: 250,
        borderRadius: 18,
        overflow: "hidden",
        border: `1px solid ${HAIRLINE}`,
        boxShadow: "0 24px 48px rgba(22,19,16,0.22)",
        background: "#fff",
        ...style,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} width={400} height={250} style={{ objectFit: "cover", objectPosition: "top" }} alt="" />
    </div>
  );

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: PAPER, position: "relative", overflow: "hidden", fontFamily: "Geist" }}>
        {/* flame glow + band behind the screenshots */}
        <div style={{ position: "absolute", right: -160, top: -120, width: 760, height: 760, borderRadius: 9999, background: FLAME, opacity: 0.14, display: "flex" }} />
        <div style={{ position: "absolute", right: -80, bottom: 70, width: 760, height: 120, background: FLAME, transform: "rotate(-8deg)", display: "flex" }} />

        {/* screenshots, fanned */}
        {shot(shotB, { right: 24, top: 60, transform: "rotate(6deg)" })}
        {shot(shotC, { right: 70, top: 330, transform: "rotate(-4deg)" })}
        {shot(shotA, { right: 150, top: 175, transform: "rotate(-2deg)" })}

        {/* copy column */}
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", width: 620, height: "100%", padding: "56px 0 52px 72px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: INK, color: PAPER, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Bricolage", fontSize: 28, position: "relative" }}>
              J
              <div style={{ position: "absolute", left: 8, bottom: 8, width: 10, height: 10, background: FLAME, display: "flex" }} />
            </div>
            <div style={{ fontFamily: "Bricolage", fontSize: 26, color: INK, letterSpacing: "-0.01em" }}>Jayant Systems</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: "Bricolage", fontSize: 64, lineHeight: 1.0, letterSpacing: "-0.04em", color: INK }}>You run the business.</div>
            <div style={{ fontFamily: "Bricolage", fontSize: 64, lineHeight: 1.0, letterSpacing: "-0.04em", color: FLAME_INK, marginTop: 6 }}>We handle the digital.</div>
            <div style={{ fontSize: 24, lineHeight: 1.4, color: MUTED, marginTop: 22, maxWidth: 500 }}>
              Websites, custom software and AI automation for growing businesses.
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", background: INK, color: PAPER, fontSize: 22, padding: "12px 22px", borderRadius: 9999 }}>jayant-systems.online</div>
            <div style={{ display: "flex", width: 46, height: 46, borderRadius: 9999, background: FLAME, color: INK, fontSize: 24, alignItems: "center", justifyContent: "center" }}>↗</div>
          </div>
        </div>
      </div>
    ),
    {
      width,
      height,
      fonts: [
        { name: "Bricolage", data: bricolage, weight: 700, style: "normal" },
        { name: "Geist", data: geist, weight: 400, style: "normal" },
      ],
    }
  );
}
