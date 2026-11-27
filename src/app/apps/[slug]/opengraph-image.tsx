import fs from "node:fs";
import path from "node:path";
import { getApp, getApps } from "@/lib/content";
import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "App overview";

export function generateStaticParams() {
  return getApps().map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const app = getApp((await params).slug);
  return ogImage({
    eyebrow: app ? `${app.category} · for Mac` : "Mac app",
    title: app?.name ?? "Mac app",
    subtitle: app?.tagline,
    monogram: app?.name.charAt(0).toUpperCase(),
    iconSrc: app?.icon ? iconDataUri(app.icon) : null,
  });
}

/** Local icons under /public are inlined; remote ones are passed through as URLs. */
function iconDataUri(icon: string) {
  if (/^https?:/.test(icon)) return icon;
  const file = path.join(process.cwd(), "public", icon);
  if (!fs.existsSync(file)) return null;
  const type = icon.endsWith(".svg") ? "image/svg+xml" : icon.endsWith(".png") ? "image/png" : "image/jpeg";
  return `data:${type};base64,${fs.readFileSync(file).toString("base64")}`;
}
