import type { MetadataRoute } from "next";
import { absoluteUrl, brand } from "@/config/brand";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/checkout/"] }],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: brand.url,
  };
}
