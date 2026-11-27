import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CountryProvider } from "@/components/price";
import { brand } from "@/config/brand";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
// Only code blocks in docs use it, so don't hold up first paint for it.
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], preload: false });

const title = `${brand.name}: One-Time Purchase Mac Apps, No Subscription`;

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: { default: title, template: `%s | ${brand.titleSuffix}` },
  description: brand.description,
  applicationName: brand.name,
  alternates: { canonical: "/", types: { "application/rss+xml": [{ url: "/blog/rss.xml", title: `${brand.name} blog` }] } },
  openGraph: {
    type: "website",
    url: "/",
    siteName: brand.name,
    title,
    description: brand.description,
    locale: brand.locale,
    images: [{ url: brand.ogImage, width: 1200, height: 630, alt: brand.name }],
  },
  twitter: { card: "summary_large_image", title, description: brand.description, images: [brand.ogImage] },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior lets Next turn off the CSS smooth scroll while changing pages, so a new page opens at the
    // top and Back returns to where you were. In-page anchor links (#faq etc.) still scroll smoothly.
    <html lang="en" data-scroll-behavior="smooth" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-[60] rounded-lg bg-black px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <CountryProvider>{children}</CountryProvider>
      </body>
    </html>
  );
}
