import type { NextRequest } from "next/server";
import { countryFromHeaders, resolveCountry } from "@/lib/pricing";

/**
 * The visitor's country for pricing. Pages stay static and cacheable; the browser asks here once and every <Price />
 * picks that country's price from its app's table. Cloudflare's CF-IPCountry first, the browser's time zone as fallback.
 */
export function GET(request: NextRequest) {
  const timeZone = request.nextUrl.searchParams.get("tz");
  const country = resolveCountry(countryFromHeaders(request.headers), timeZone);
  return Response.json({ country }, { headers: { "Cache-Control": "private, no-store" } });
}
