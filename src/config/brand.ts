/**
 * Centralised branding. Every page, component, metadata block and JSON-LD node reads from here, so renaming the
 * studio, changing the domain or the support address is a one-file change. Colours live in src/app/globals.css.
 */
export const brand = {
  name: "Macnestt",
  /** Shown after page titles: "Page | Macnestt". */
  titleSuffix: "Macnestt",
  domain: "macnestt.com",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://macnestt.com").replace(/\/$/, ""),
  tagline: "Small, focused apps for your Mac.",
  description:
    "Macnestt makes native Mac apps that do one job well. Pay once, keep them forever, and get every update included.",
  supportEmail: "support@macnestt.com",
  /** Days a buyer has to ask for a refund. */
  refundDays: 7,
  /** Year the studio started, for the footer copyright. */
  founded: 2026,
  locale: "en_US",
  /** Default social preview image. Apps and posts can set their own. */
  ogImage:
    "https://res.cloudinary.com/dipzpwbbk/image/upload/c_crop,x_0,y_0,w_2460,h_1633/c_fill,g_north,w_1200,h_630/v1793287028/overview_lfyfha.jpg",
  /** Other profiles of the studio, for Organization.sameAs. */
  sameAs: [] as string[],
  nav: [
    { href: "/apps", label: "Apps" },
    { href: "/docs", label: "Docs" },
    { href: "/blog", label: "Blog" },
    { href: "/faq", label: "FAQ" },
    { href: "/about", label: "About" },
  ],
} as const;

export const absoluteUrl = (path = "/") => `${brand.url}${path.startsWith("/") ? path : `/${path}`}`;
