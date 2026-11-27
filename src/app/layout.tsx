import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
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
    images: [{ url: brand.ogImage, width: 1200, height: 630, type: "image/jpeg", alt: `${brand.name} — ${brand.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: brand.description,
    images: [{ url: brand.ogImage, width: 1200, height: 630, type: "image/jpeg", alt: `${brand.name} — ${brand.tagline}` }],
  },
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
        {/* Microsoft Clarity. Production only so local dev sessions don't pollute recordings. */}
        {process.env.NODE_ENV === "production" && (
          <Script id="ms-clarity" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","zkaea24j1x");`}
          </Script>
        )}
      </body>
    </html>
  );
}
