import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/brand";
import { getAllDocs, getApps, getPages, getPosts } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const apps = getApps();
  const posts = getPosts();
  const docs = getAllDocs();
  const latest = [...apps.map((a) => a.updated), ...posts.map((p) => p.updated)].sort().at(-1);
  const entry = (path: string, lastModified?: string | null, priority = 0.6) => ({
    url: absoluteUrl(path),
    ...(lastModified && { lastModified }),
    priority,
  });

  return [
    entry("/", latest, 1),
    entry("/apps", latest, 0.9),
    ...apps.map((a) => entry(`/apps/${a.slug}`, a.updated, 0.9)),
    entry("/docs", null, 0.6),
    ...apps.filter((a) => docs.some((d) => d.app === a.slug)).map((a) => entry(`/apps/${a.slug}/docs`, a.updated, 0.6)),
    ...docs.map((d) => entry(`/apps/${d.app}/docs/${d.slug}`, d.updated, 0.5)),
    entry("/blog", posts[0]?.updated, 0.7),
    ...posts.map((p) => entry(`/blog/${p.slug}`, p.updated, 0.7)),
    entry("/faq", null, 0.5),
    ...getPages().map((p) => entry(`/${p.slug}`, p.updated, 0.3)),
  ];
}
