import { getApp, getApps } from "@/lib/content";
import { iconDataUri, ogImage, ogSize } from "@/lib/og";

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
    iconSrc: iconDataUri(app?.icon),
    badge: "macOS",
  });
}
