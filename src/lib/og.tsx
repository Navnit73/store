import { ImageResponse } from "next/og";
import { brand } from "@/config/brand";

export const ogSize = { width: 1200, height: 630 };

const LIME = "#5ea500";

/** A 1200×630 social card in the site's style: black card, dot grid, lime glow, big white title. */
export function ogImage({
  eyebrow,
  title,
  subtitle,
  monogram,
  iconSrc,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  monogram?: string;
  /** Data URI of the app icon. Shown instead of the monogram. */
  iconSrc?: string | null;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#000",
          backgroundImage: `radial-gradient(60% 55% at 50% 0%, rgba(94,165,0,0.28), transparent 70%), radial-gradient(rgba(255,255,255,0.09) 1.5px, transparent 1.5px)`,
          backgroundSize: "100% 100%, 26px 26px",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 700 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 28, height: 14, borderBottomLeftRadius: 14, borderBottomRightRadius: 14, background: LIME, marginTop: 10 }} />
          </div>
          {brand.name}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
          {iconSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={iconSrc} width={160} height={160} alt="" style={{ borderRadius: 36, border: "2px solid #333" }} />
          ) : monogram && (
            <div
              style={{
                width: 160,
                height: 160,
                borderRadius: 40,
                background: "#171717",
                border: "2px solid #262626",
                color: LIME,
                fontSize: 96,
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {monogram}
            </div>
          )}
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ fontSize: 26, fontWeight: 700, color: LIME, textTransform: "uppercase", letterSpacing: 3 }}>{eyebrow}</div>
            <div style={{ fontSize: title.length > 40 ? 58 : 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, marginTop: 12 }}>{title}</div>
            {subtitle && <div style={{ fontSize: 30, color: "#a1a1a1", marginTop: 20, lineHeight: 1.3 }}>{subtitle}</div>}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#737373" }}>
          <span>{brand.domain}</span>
          <span style={{ color: "#a3a3a3" }}>Native Mac apps · Pay once</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
