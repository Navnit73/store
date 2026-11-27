import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { DEFAULT_COUNTRY, type PriceTable } from "./pricing";

/**
 * Every page body on the site is a Markdown file under /content, with YAML front matter for structured fields:
 *
 *   content/apps/<slug>.md          one per app, served at /apps/<slug>
 *   content/docs/<app>/<doc>.md     documentation for an app, at /apps/<app>/docs/<doc>
 *   content/blog/<slug>.md          blog posts, at /blog/<slug>
 *   content/pages/<slug>.md         about, privacy, terms and other plain pages, at /<slug>
 *   content/faq.md                  the site-wide FAQ, at /faq
 *
 * Adding an app is adding a file. Files with `draft: true` are skipped in production builds.
 */
const ROOT = path.join(process.cwd(), "content");
const SHOW_DRAFTS = process.env.NODE_ENV !== "production";
/** Parsed content is cached in production only, so `npm run dev` picks up edits to Markdown files right away. */
const CACHE = process.env.NODE_ENV === "production";

export type Faq = { q: string; a: string };

export type AppFeature = { title: string; body: string; icon?: string };

export type Screenshot = { src: string; alt: string; width?: number; height?: number };

export type AppEntry = {
  slug: string;
  name: string;
  tagline: string;
  /** Meta description and card text. */
  description: string;
  category: string;
  /** Path or URL of the app icon. Without one, a monogram tile is drawn. */
  icon: string | null;
  /** Optional custom 1200×630 social share image (under /public or absolute URL). Falls back to dynamic opengraph-image. */
  ogImage: string | null;
  version: string | null;
  /** e.g. "macOS 14 Sonoma or later". */
  requirements: string | null;
  architectures: string[];
  size: string | null;
  released: string;
  updated: string;
  featured: boolean;
  order: number;
  draft: boolean;
  status: "available" | "coming-soon";
  pricing: {
    type: "one-time" | "free";
    /** Empty for free apps. Always has DEFAULT_COUNTRY otherwise. */
    prices: PriceTable;
    /** Short line under the price, e.g. "One-time payment · Mac and Windows". */
    note: string | null;
    perks: string[];
  };
  /** Dodo product ID (pdt_...) used in live mode. */
  productId: string | null;
  /** Dodo product ID used in test mode. Dodo gives a product a different ID in each mode. */
  testProductId: string | null;
  /** Direct download for free apps. Paid apps get their download link by email after checkout. */
  downloadUrl: string | null;
  /** The app's own website, if it has one. Used as a secondary link. */
  website: string | null;
  highlights: string[];
  features: AppFeature[];
  screenshots: Screenshot[];
  faqs: Faq[];
  seo: { title: string | null; description: string | null; keywords: string[] };
  body: string;
};

export type PostEntry = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated: string;
  author: string;
  tags: string[];
  /** Slug of the app the post is about, so the app page can list it. */
  app: string | null;
  cover: string | null;
  draft: boolean;
  /** Optional search overrides; the visible title and description are used when unset. */
  seo: { title: string | null; description: string | null; keywords: string[] };
  body: string;
};

export type DocEntry = {
  app: string;
  slug: string;
  title: string;
  description: string;
  section: string;
  order: number;
  updated: string | null;
  body: string;
};

export type PageEntry = { slug: string; title: string; description: string; updated: string | null; body: string };

export type FaqGroup = { title: string; items: Faq[] };

// ---------------------------------------------------------------------------------------------------------------

function read(file: string) {
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return { data: data as Record<string, unknown>, body: content.trim() };
}

function mdFiles(dir: string) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .sort((a, b) => a.localeCompare(b))
    .map((f) => ({ slug: f.replace(/\.md$/, ""), file: path.join(dir, f) }));
}

const str = (v: unknown, fallback = ""): string => (typeof v === "string" ? v : v == null ? fallback : String(v));
const optStr = (v: unknown): string | null => (v == null || v === "" ? null : str(v));
/** YAML turns 2026-11-27 into a Date. Pages want the plain ISO date back. */
const date = (v: unknown, fallback = ""): string =>
  v instanceof Date ? v.toISOString().slice(0, 10) : optStr(v) ?? fallback;
const list = <T>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

function invalid(file: string, problem: string): never {
  throw new Error(`${path.relative(process.cwd(), file)}: ${problem}`);
}

// Apps -----------------------------------------------------------------------------------------------------------

function parseApp(slug: string, file: string): AppEntry {
  const { data, body } = read(file);
  if (!data.name) invalid(file, "`name` is required");
  if (!data.tagline) invalid(file, "`tagline` is required");

  const pricing = (data.pricing ?? {}) as Record<string, unknown>;
  const type = pricing.type === "free" ? "free" : "one-time";
  const prices = (pricing.prices ?? {}) as PriceTable;
  if (type === "one-time" && !prices[DEFAULT_COUNTRY]) invalid(file, `pricing.prices.${DEFAULT_COUNTRY} is required`);

  const checkout = (data.checkout ?? {}) as Record<string, unknown>;
  const seo = (data.seo ?? {}) as Record<string, unknown>;
  const released = date(data.released, "2026-01-01");

  return {
    slug,
    name: str(data.name),
    tagline: str(data.tagline),
    description: str(data.description, str(data.tagline)),
    category: str(data.category, "Utilities"),
    icon: optStr(data.icon),
    ogImage: optStr(data.ogImage),
    version: optStr(data.version),
    requirements: optStr(data.requirements),
    architectures: list<string>(data.architectures),
    size: optStr(data.size),
    released,
    updated: date(data.updated, released),
    featured: data.featured === true,
    order: typeof data.order === "number" ? data.order : 100,
    draft: data.draft === true,
    status: data.status === "coming-soon" ? "coming-soon" : "available",
    pricing: { type, prices, note: optStr(pricing.note), perks: list<string>(pricing.perks) },
    productId: optStr(checkout.productId),
    testProductId: optStr(checkout.testProductId),
    downloadUrl: optStr(checkout.downloadUrl),
    website: optStr(data.website),
    highlights: list<string>(data.highlights),
    features: list<AppFeature>(data.features),
    screenshots: list<Screenshot>(data.screenshots),
    faqs: list<Faq>(data.faqs),
    seo: { title: optStr(seo.title), description: optStr(seo.description), keywords: list<string>(seo.keywords) },
    body,
  };
}

let appsCache: AppEntry[] | undefined;

/** Every published app, featured first, then by `order`, then by name. */
export function getApps(): AppEntry[] {
  if (!CACHE) appsCache = undefined;
  appsCache ??= mdFiles(path.join(ROOT, "apps"))
    .map(({ slug, file }) => parseApp(slug, file))
    .filter((a) => SHOW_DRAFTS || !a.draft)
    .sort((a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order || a.name.localeCompare(b.name));
  return appsCache;
}

export function getApp(slug: string) {
  return getApps().find((a) => a.slug === slug) ?? null;
}

/** Categories in the order their first app appears, so featured apps' categories come first. */
export function getCategories() {
  return [...new Set(getApps().map((a) => a.category))];
}

/** The Dodo product ID for an app in the current Dodo mode (DODO_PAYMENTS_ENVIRONMENT). */
export function productIdFor(app: AppEntry) {
  return (process.env.DODO_PAYMENTS_ENVIRONMENT === "live_mode" ? app.productId : app.testProductId) ?? null;
}

/** The app that sells a given Dodo product, for matching webhooks back to apps. */
export function appForProduct(productId: string) {
  return getApps().find((a) => productIdFor(a) === productId) ?? null;
}

// Blog -----------------------------------------------------------------------------------------------------------

let postsCache: PostEntry[] | undefined;

export function getPosts(): PostEntry[] {
  if (!CACHE) postsCache = undefined;
  postsCache ??= mdFiles(path.join(ROOT, "blog"))
    .map(({ slug, file }) => {
      const { data, body } = read(file);
      if (!data.title) invalid(file, "`title` is required");
      const published = date(data.date);
      if (!published) invalid(file, "`date` is required");
      const seo = (data.seo ?? {}) as Record<string, unknown>;
      return {
        slug,
        title: str(data.title),
        description: str(data.description),
        date: published,
        updated: date(data.updated, published),
        author: str(data.author, "The Macnestt team"),
        tags: list<string>(data.tags),
        app: optStr(data.app),
        cover: optStr(data.cover),
        draft: data.draft === true,
        seo: { title: optStr(seo.title), description: optStr(seo.description), keywords: list<string>(seo.keywords) },
        body,
      } satisfies PostEntry;
    })
    .filter((p) => SHOW_DRAFTS || !p.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
  return postsCache;
}

export function getPost(slug: string) {
  return getPosts().find((p) => p.slug === slug) ?? null;
}

// Docs -----------------------------------------------------------------------------------------------------------

let docsCache: DocEntry[] | undefined;

export function getAllDocs(): DocEntry[] {
  const apps = new Set(getApps().map((a) => a.slug));
  if (!CACHE) docsCache = undefined;
  docsCache ??= fs.existsSync(path.join(ROOT, "docs"))
    ? fs
        .readdirSync(path.join(ROOT, "docs"))
        .filter((app) => apps.has(app))
        .flatMap((app) =>
          mdFiles(path.join(ROOT, "docs", app)).map(({ slug, file }) => {
            const { data, body } = read(file);
            if (!data.title) invalid(file, "`title` is required");
            return {
              app,
              slug,
              title: str(data.title),
              description: str(data.description),
              section: str(data.section, "Guides"),
              order: typeof data.order === "number" ? data.order : 100,
              updated: data.updated ? date(data.updated) : null,
              body,
            } satisfies DocEntry;
          }),
        )
        .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))
    : [];
  return docsCache;
}

export function getDocs(app: string) {
  return getAllDocs().filter((d) => d.app === app);
}

export function getDoc(app: string, slug: string) {
  return getDocs(app).find((d) => d.slug === slug) ?? null;
}

/** Docs grouped by `section`, sections in the order their first doc appears. */
export function docSections(app: string) {
  const sections = new Map<string, DocEntry[]>();
  for (const doc of getDocs(app)) sections.set(doc.section, [...(sections.get(doc.section) ?? []), doc]);
  return [...sections].map(([title, docs]) => ({ title, docs }));
}

// Pages and FAQ --------------------------------------------------------------------------------------------------

let pagesCache: PageEntry[] | undefined;

export function getPages(): PageEntry[] {
  if (!CACHE) pagesCache = undefined;
  pagesCache ??= mdFiles(path.join(ROOT, "pages")).map(({ slug, file }) => {
    const { data, body } = read(file);
    return {
      slug,
      title: str(data.title, slug),
      description: str(data.description),
      updated: data.updated ? date(data.updated) : null,
      body,
    };
  });
  return pagesCache;
}

export function getPage(slug: string) {
  return getPages().find((p) => p.slug === slug) ?? null;
}

let faqCache: { intro: string; groups: FaqGroup[] } | undefined;

export function getSiteFaq(): { intro: string; groups: FaqGroup[] } {
  if (!CACHE) faqCache = undefined;
  if (faqCache) return faqCache;
  const file = path.join(ROOT, "faq.md");
  if (!fs.existsSync(file)) return (faqCache = { intro: "", groups: [] });
  const { data, body } = read(file);
  return (faqCache = { intro: body, groups: list<FaqGroup>(data.groups) });
}
