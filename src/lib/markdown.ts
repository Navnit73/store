import "server-only";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";

export type Heading = { id: string; text: string; depth: 2 | 3 };
export type Rendered = { html: string; headings: Heading[]; readingMinutes: number };

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  // Raw HTML in Markdown is dropped: content stays Markdown, and nothing in a file can inject a script.
  .use(remarkRehype)
  .use(rehypeSlug)
  .use(rehypeStringify);

const cache = new Map<string, Rendered>();

/** Markdown to HTML, plus the h2/h3 outline for a table of contents and a reading-time estimate. */
export async function renderMarkdown(markdown: string): Promise<Rendered> {
  const hit = cache.get(markdown);
  if (hit) return hit;

  const html = String(await processor.process(markdown));
  const headings: Heading[] = [];
  for (const match of html.matchAll(/<h([23]) id="([^"]+)">([\s\S]*?)<\/h\1>/g)) {
    headings.push({ depth: Number(match[1]) as 2 | 3, id: match[2], text: stripTags(match[3]) });
  }
  // External links open in a new tab and pass no referrer or ranking signal to sites we don't vouch for.
  const withLinks = html.replace(/<a href="(https?:\/\/[^"]+)">/g, (tag, href: string) =>
    href.startsWith(process.env.NEXT_PUBLIC_SITE_URL ?? "https://macnestt.com")
      ? tag
      : `<a href="${href}" target="_blank" rel="noopener noreferrer">`,
  );
  const words = markdown.split(/\s+/).filter(Boolean).length;
  const rendered = { html: withLinks, headings, readingMinutes: Math.max(1, Math.round(words / 220)) };
  cache.set(markdown, rendered);
  return rendered;
}

function stripTags(html: string) {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .trim();
}
