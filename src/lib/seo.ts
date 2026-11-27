import type { Metadata } from "next";
import { absoluteUrl, brand } from "@/config/brand";
import type { AppEntry, Faq } from "./content";
import { DEFAULT_COUNTRY, type LocalPrice } from "./pricing";

/** Google shows roughly 60 characters of a title; past that the brand suffix only gets cut off. */
const MAX_TITLE = 60;

const toAbsoluteImage = (url: string) => (url.startsWith("http") ? url : absoluteUrl(url));

function imageMimeType(url: string) {
  const clean = url.split(/[?#]/)[0].toLowerCase();
  if (clean.endsWith(".jpg") || clean.endsWith(".jpeg")) return "image/jpeg";
  if (clean.endsWith(".png")) return "image/png";
  if (clean.endsWith(".webp")) return "image/webp";
  return undefined;
}

/** Metadata for any page: title, description, canonical and social tags in one place. */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  image,
  keywords,
  noindex,
  publishedTime,
  modifiedTime,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: string | null;
  keywords?: string[];
  noindex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const suffixed = `${title} | ${brand.titleSuffix}`;
  // Keep the brand suffix only when it fits, so long keyword titles aren't truncated in results.
  const fullTitle = title.includes(brand.titleSuffix) || suffixed.length > MAX_TITLE ? title : suffixed;
  // Pages with an opengraph-image route of their own pass `image: null` so the generated one is used.
  const imageUrl = image === undefined ? brand.ogImage : image;
  const mimeType = imageUrl ? imageMimeType(imageUrl) : undefined;
  const images = imageUrl
    ? [{ url: imageUrl, width: 1200, height: 630, ...(mimeType && { type: mimeType }), alt: fullTitle }]
    : undefined;
  return {
    title: { absolute: fullTitle },
    description,
    ...(keywords?.length && { keywords }),
    alternates: { canonical: path },
    ...(noindex && { robots: { index: false, follow: false } }),
    openGraph: {
      type,
      url: path,
      siteName: brand.name,
      title: fullTitle,
      description,
      locale: brand.locale,
      ...(images && { images }),
      ...(type === "article" && publishedTime && { publishedTime }),
      ...(type === "article" && modifiedTime && { modifiedTime }),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, ...(images && { images }) },
  };
}

/** Plain YYYY-MM-DD date as a full ISO 8601 datetime with a time zone, as schema.org dates expect. */
export const isoDateTime = (date: string) => `${date}T00:00:00+00:00`;

export const websiteNode = {
  "@type": "WebSite",
  "@id": `${brand.url}/#website`,
  url: brand.url,
  name: brand.name,
  description: brand.description,
  inLanguage: "en",
  publisher: { "@id": `${brand.url}/#organization` },
};

/** The refund promise from /refund-policy, as structured data. Digital downloads, so nothing is posted back. */
const refundPolicyNode = {
  "@type": "MerchantReturnPolicy",
  "@id": `${brand.url}/#refund-policy`,
  url: absoluteUrl("/refund-policy"),
  applicableCountry: brand.markets,
  returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
  merchantReturnDays: brand.refundDays,
  refundType: "https://schema.org/FullRefund",
  returnFees: "https://schema.org/FreeReturn",
};

export const organizationNode = {
  "@type": "Organization",
  "@id": `${brand.url}/#organization`,
  name: brand.name,
  url: brand.url,
  logo: { "@type": "ImageObject", url: `${brand.url}/apple-icon`, width: 180, height: 180 },
  email: brand.supportEmail,
  ...(brand.sameAs.length && { sameAs: brand.sameAs }),
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: brand.supportEmail,
    availableLanguage: "en",
    areaServed: brand.markets,
  },
  // Organization-level policy, so Google can apply it to every app's offer.
  hasMerchantReturnPolicy: refundPolicyNode,
};


/** WebPage plus a BreadcrumbList, linked to the site-wide nodes. `trail` excludes Home and the page itself. */
export function pageGraph({
  path,
  name,
  description,
  type = "WebPage",
  trail = [],
}: {
  path: string;
  name: string;
  description: string;
  type?: string;
  trail?: { name: string; path: string }[];
}) {
  const url = absoluteUrl(path);
  const crumbs = [{ name: "Home", path: "/" }, ...trail, { name, path }];
  return [
    websiteNode,
    organizationNode,
    {
      "@type": type,
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      isPartOf: { "@id": `${brand.url}/#website` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absoluteUrl(c.path) })),
    },
  ];
}

export function faqNode(path: string, faqs: Faq[]) {
  const url = absoluteUrl(path);
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    isPartOf: { "@id": `${url}#webpage` },
    mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}

/**
 * One Offer per price the app actually charges, each limited to the target markets that pay it. Markets without a
 * price of their own (e.g. Canada, most of the EU) pay the default USD price, so they join the default offer.
 */
function offersFor(app: AppEntry, url: string) {
  const common = {
    availability: "https://schema.org/InStock",
    url,
    seller: { "@id": `${brand.url}/#organization` },
    hasMerchantReturnPolicy: { "@id": `${brand.url}/#refund-policy` },
  };
  if (app.pricing.type === "free") return [{ "@type": "Offer", price: "0", priceCurrency: "USD", ...common }];

  const groups = new Map<string, { price: LocalPrice; countries: string[] }>();
  const add = (country: string, price: LocalPrice) => {
    const key = `${price.currency}:${price.amount}`;
    const g = groups.get(key) ?? { price, countries: [] };
    g.countries.push(country);
    groups.set(key, g);
  };
  const prices = app.pricing.prices;
  for (const [country, price] of Object.entries(prices)) add(country, price);
  for (const country of brand.markets) if (!(country in prices)) add(country, prices[DEFAULT_COUNTRY]);

  // Default (US) offer first: it's the one search engines show when they pick a single price.
  const defaultKey = `${prices[DEFAULT_COUNTRY].currency}:${prices[DEFAULT_COUNTRY].amount}`;
  return [...groups.entries()]
    .sort(([a], [b]) => Number(b === defaultKey) - Number(a === defaultKey))
    .map(([, { price, countries }]) => ({
      "@type": "Offer",
      price: price.amount.toFixed(2),
      priceCurrency: price.currency,
      eligibleRegion: countries.map((c) => ({ "@type": "Country", name: c })),
      ...common,
    }));
}

/** SoftwareApplication for an app page, with an Offer per currency it's sold in. */
export function softwareNode(app: AppEntry) {
  const url = absoluteUrl(`/apps/${app.slug}`);
  return {
    "@type": "SoftwareApplication",
    "@id": `${url}#software`,
    name: app.name,
    url,
    description: app.description,
    applicationCategory: "UtilitiesApplication",
    applicationSubCategory: app.category,
    operatingSystem: "macOS",
    ...(app.requirements && { softwareRequirements: app.requirements }),
    ...(app.architectures.length && { processorRequirements: app.architectures.join(" or ") }),
    ...(app.highlights.length && { featureList: app.highlights }),
    inLanguage: "en",
    ...(app.version && { softwareVersion: app.version }),
    ...(app.size && { fileSize: app.size }),
    datePublished: isoDateTime(app.released),
    dateModified: isoDateTime(app.updated),
    image: app.ogImage ? toAbsoluteImage(app.ogImage) : absoluteUrl(`/apps/${app.slug}/opengraph-image`),
    ...(app.screenshots.length && { screenshot: app.screenshots.map((s) => (s.src.startsWith("http") ? s.src : absoluteUrl(s.src))) }),
    author: { "@id": `${brand.url}/#organization` },
    publisher: { "@id": `${brand.url}/#organization` },
    mainEntityOfPage: { "@id": `${url}#webpage` },
    ...(app.status === "available" && { offers: offersFor(app, url) }),
  };
}

export function articleNode({
  path,
  headline,
  description,
  published,
  updated,
  author,
  image,
}: {
  path: string;
  headline: string;
  description: string;
  published: string;
  updated: string;
  author: string;
  image?: string | null;
}) {
  const url = absoluteUrl(path);
  const resolvedImage = image ? toAbsoluteImage(image) : absoluteUrl(`${path}/opengraph-image`);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline,
    description,
    image: resolvedImage,
    datePublished: isoDateTime(published),
    dateModified: isoDateTime(updated),
    author: { "@type": "Organization", name: author, url: brand.url },
    publisher: { "@id": `${brand.url}/#organization` },
    mainEntityOfPage: { "@id": `${url}#webpage` },
    inLanguage: "en",
  };
}
