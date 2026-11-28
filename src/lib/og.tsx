import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { brand } from "@/config/brand";

export const ogSize = { width: 1200, height: 630 };

const LIME = "#65b300";

/** Local icons under /public are inlined as data URIs; remote ones pass through as URLs. */
export function iconDataUri(icon: string | null | undefined) {
  if (!icon) return null;
  if (/^https?:/.test(icon)) return icon;
  const file = path.join(process.cwd(), "public", icon);
  if (!fs.existsSync(file)) return null;
  const type = icon.endsWith(".svg")
    ? "image/svg+xml"
    : icon.endsWith(".png")
      ? "image/png"
      : icon.endsWith(".webp")
        ? "image/webp"
        : "image/jpeg";
  return `data:${type};base64,${fs.readFileSync(file).toString("base64")}`;
}

/** A 1200×630 social card in the site's style: obsidian card, lime glow, exact Macnestt mark, crisp title. */
export function ogImage({
  eyebrow,
  title,
  subtitle,
  monogram,
  iconSrc,
  badge,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  monogram?: string;
  /** Data URI of the app icon. Shown instead of the monogram. */
  iconSrc?: string | null;
  /** Optional pill shown at the top-right (e.g. "Blog" or app name). */
  badge?: string;
}) {
  const titleSize = title.length > 56 ? 50 : title.length > 38 ? 58 : 70;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 68px",
          background: "#080808",
          backgroundImage: `radial-gradient(65% 60% at 50% 0%, rgba(101,179,0,0.28), transparent 72%)`,
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 700, letterSpacing: -0.5 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                background: "#141414",
                border: "1.5px solid #2b2b2b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg viewBox="0 0 32 32" width="38" height="38">
                <rect x="8" y="7.5" width="7" height="7" rx="1.8" fill="#ffffff" />
                <rect x="17" y="7.5" width="7" height="7" rx="1.8" fill="#737373" />
                <path d="M6.5 17.5a9.5 9.5 0 0 0 19 0" fill="none" stroke="#65b300" strokeWidth="3.4" strokeLinecap="round" />
              </svg>
            </div>
            <span>{brand.name}</span>
          </div>
          {badge && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "10px 20px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "#d4d4d4",
                fontSize: 20,
              }}
            >
              {badge}
            </div>
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 44 }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 22,
                fontWeight: 700,
                color: LIME,
                textTransform: "uppercase",
                letterSpacing: 3,
              }}
            >
              <div style={{ width: 10, height: 10, borderRadius: 999, background: LIME }} />
              <span>{eyebrow}</span>
            </div>
            <div style={{ fontSize: titleSize, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1.5, marginTop: 18, color: "#ffffff" }}>
              {title}
            </div>
            {subtitle && (
              <div style={{ fontSize: 26, color: "#a3a3a3", marginTop: 20, lineHeight: 1.4 }}>
                {subtitle.length > 140 ? `${subtitle.slice(0, 138).replace(/\s+\S*$/, "").trimEnd()}…` : subtitle}
              </div>
            )}
          </div>

          {iconSrc ? (
            <div
              style={{
                width: 184,
                height: 184,
                borderRadius: 42,
                background: "#141414",
                border: "2px solid #2b2b2b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={iconSrc} width={152} height={152} alt="" style={{ borderRadius: 34 }} />
            </div>
          ) : (
            monogram && (
              <div
                style={{
                  width: 176,
                  height: 176,
                  borderRadius: 40,
                  background: "#141414",
                  border: "2px solid #2b2b2b",
                  color: LIME,
                  fontSize: 92,
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {monogram}
              </div>
            )
          )}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 24,
            fontSize: 22,
            color: "#737373",
          }}
        >
          <span>{brand.domain}</span>
          <span style={{ color: "#a3a3a3" }}>Native Mac apps · Pay once, no subscription</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
