import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** 180px raster of the logo, for iOS home screens and Google's Organization logo. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#000", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg viewBox="0 0 32 32" width="140" height="140">
          <rect x="8" y="7.5" width="7" height="7" rx="1.8" fill="#fff" />
          <rect x="17" y="7.5" width="7" height="7" rx="1.8" fill="#737373" />
          <path d="M6.5 17.5a9.5 9.5 0 0 0 19 0" fill="none" stroke="#5ea500" strokeWidth="3.4" strokeLinecap="round" />
        </svg>
      </div>
    ),
    size,
  );
}
