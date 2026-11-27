import { getApp, getPost, getPosts } from "@/lib/content";
import { iconDataUri, ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Blog post";

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  const app = post?.app ? getApp(post.app) : null;
  return ogImage({
    eyebrow: post?.tags[0] ?? "Blog",
    title: post?.title ?? "Blog",
    subtitle: post?.description,
    iconSrc: iconDataUri(app?.icon),
    badge: app ? app.name : "Blog",
  });
}
