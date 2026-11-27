import type { Metadata } from "next";
import { absoluteUrl, brand } from "@/config/brand";
import type { AppEntry, Faq } from "./content";
import { DEFAULT_COUNTRY } from "./pricing";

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
  const fullTitle = title.includes(brand.titleSuffix) ? title : `${title} | ${brand.titleSuffix}`;
  // Pages with an opengraph-image route of their own leave `image` unset so the generated one is used.
  const images = image === undefined ? [{ url: brand.ogImage, width: 1200, height: 630, alt: brand.name }] : image ? [image] : undefined;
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
      ...(type === "article" && { publishedTime, modifiedTime }),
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

export const organizationNode = {
  "@type": "Organization",
  "@id": `${brand.url}/#organization`,
  name: brand.name,
  url: brand.url,
  logo: { "@type": "ImageObject", url: `${brand.url}/apple-icon`, width: 180, height: 180 },
  email: brand.supportEmail,
  ...(brand.sameAs.length && { sameAs: brand.sameAs }),
  contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: brand.supportEmail },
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

/** SoftwareApplication for an app page, with its default-currency Offer. */
export function softwareNode(app: AppEntry) {
  const url = absoluteUrl(`/apps/${app.slug}`);
  const price = app.pricing.prices[DEFAULT_COUNTRY];
  return {
    "@type": "SoftwareApplication",
    "@id": `${url}#software`,
    name: app.name,
    url,
    description: app.description,
    applicationCategory: "UtilitiesApplication",
    applicationSubCategory: app.category,
    operatingSystem: app.requirements ?? "macOS",
    ...(app.version && { softwareVersion: app.version }),
    ...(app.size && { fileSize: app.size }),
    datePublished: isoDateTime(app.released),
    dateModified: isoDateTime(app.updated),
    image: absoluteUrl(`/apps/${app.slug}/opengraph-image`),
    ...(app.screenshots.length && { screenshot: app.screenshots.map((s) => (s.src.startsWith("http") ? s.src : absoluteUrl(s.src))) }),
    publisher: { "@id": `${brand.url}/#organization` },
    mainEntityOfPage: { "@id": `${url}#webpage` },
    ...(app.status === "available" && {
      offers: {
        "@type": "Offer",
        price: app.pricing.type === "free" ? "0" : String(price.amount),
        priceCurrency: app.pricing.type === "free" ? "USD" : price.currency,
        availability: "https://schema.org/InStock",
        url,
      },
    }),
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
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline,
    description,
    image: image ?? absoluteUrl(`${path}/opengraph-image`),
    datePublished: isoDateTime(published),
    dateModified: isoDateTime(updated),
    author: { "@type": "Organization", name: author, url: brand.url },
    publisher: { "@id": `${brand.url}/#organization` },
    mainEntityOfPage: { "@id": `${url}#webpage` },
    inLanguage: "en",
  };
}
