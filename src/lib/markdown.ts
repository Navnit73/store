import "server-only";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import { brand } from "@/config/brand";

export type Heading = { id: string; text: string; depth: 2 | 3 };
export type Rendered = { html: string; headings: Heading[]; readingMinutes: number };

const CACHE = process.env.NODE_ENV === "production";
const siteOrigin = new URL(brand.url).origin;

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  // Raw HTML in Markdown is dropped: content stays Markdown, and nothing in a file can inject a script.
  .use(remarkRehype)
  .use(rehypeSlug)
  .use(rehypeStringify);

const cache = new Map<string, Rendered>();

function isInternalUrl(href: string) {
  try {
    return new URL(href).origin === siteOrigin;
  } catch {
    return false;
  }
}

/** Markdown to HTML, plus the h2/h3 outline for a table of contents and a reading-time estimate. */
export async function renderMarkdown(markdown: string): Promise<Rendered> {
  if (CACHE) {
    const hit = cache.get(markdown);
    if (hit) return hit;
  }

  const html = String(await processor.process(markdown));
  const headings: Heading[] = [];
  for (const match of html.matchAll(/<h([23]) id="([^"]+)">([\s\S]*?)<\/h\1>/g)) {
    headings.push({ depth: Number(match[1]) as 2 | 3, id: match[2], text: stripTags(match[3]) });
  }
  // External links open in a new tab and pass no referrer or ranking signal to sites we don't vouch for.
  const withLinks = html.replace(/<a href="(https?:\/\/[^"]+)"([^>]*)>/g, (tag, href: string, rest: string) =>
    isInternalUrl(href) ? tag : `<a href="${href}"${rest} target="_blank" rel="noopener noreferrer">`,
  );
  const words = markdown.split(/\s+/).filter(Boolean).length;
  const rendered = { html: withLinks, headings, readingMinutes: Math.max(1, Math.round(words / 220)) };
  if (CACHE) cache.set(markdown, rendered);
  return rendered;
}

function stripTags(html: string) {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;|&#x22;|&#34;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .trim();
}
