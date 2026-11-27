import { absoluteUrl, brand } from "@/config/brand";
import { getPosts } from "@/lib/content";

export const dynamic = "force-static";

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

/** RSS 2.0 feed of every published post. */
export function GET() {
  const items = getPosts()
    .map((p) => {
      const url = escape(absoluteUrl(`/blog/${p.slug}`));
      const categories = p.tags.map((t) => `\n      <category>${escape(t)}</category>`).join("");
      return `    <item>
      <title>${escape(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escape(p.description)}</description>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>${categories}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(brand.name)} Blog</title>
    <link>${escape(absoluteUrl("/blog"))}</link>
    <description>${escape(brand.description)}</description>
    <language>en</language>
    <atom:link href="${escape(absoluteUrl("/blog/rss.xml"))}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
