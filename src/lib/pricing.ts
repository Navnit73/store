/**
 * Localised prices. Each app lists its fixed per-country prices in its Markdown front matter; they must mirror the
 * prices set on the product in Dodo Payments, so what the page shows is what checkout charges. A country without its
 * own price pays the app's default (US) price.
 */
export type LocalPrice = {
  /** ISO 4217 currency code, for structured data. */
  currency: string;
  /** Amount in the major unit, for structured data. */
  amount: number;
  /** Ready to display, e.g. "₹599". */
  text: string;
};

/** Country code -> price. Must contain DEFAULT_COUNTRY. */
export type PriceTable = Record<string, LocalPrice>;

export const DEFAULT_COUNTRY = "US";

/** IANA time zones that point to a commonly priced country. Only used when the CDN sends no country. */
const TIME_ZONE_COUNTRY: Record<string, string> = {
  "Asia/Kolkata": "IN",
  "Asia/Calcutta": "IN",
  "Europe/London": "GB",
  "Europe/Belfast": "GB",
  "Europe/Berlin": "DE",
  "Europe/Busingen": "DE",
  "Europe/Paris": "FR",
  "Europe/Luxembourg": "LU",
  "Europe/Zurich": "CH",
  "Africa/Mbabane": "SZ",
  "America/Toronto": "CA",
  "America/Vancouver": "CA",
};

/** Cloudflare sends XX for an unknown country and T1 for Tor. Neither says where the visitor is. */
export function cleanCountry(value: string | null | undefined) {
  const code = value?.trim().toUpperCase();
  return code && /^[A-Z]{2}$/.test(code) && code !== "XX" && code !== "T1" ? code : null;
}

function countryFromTimeZone(timeZone: string | null | undefined) {
  if (!timeZone) return null;
  if (timeZone.startsWith("Australia/")) return "AU";
  return TIME_ZONE_COUNTRY[timeZone] ?? null;
}

/** The network country wins because it is what Dodo sees too; the time zone only steps in when there is none. */
export function resolveCountry(headerCountry: string | null | undefined, timeZone?: string | null) {
  return cleanCountry(headerCountry) ?? countryFromTimeZone(timeZone) ?? DEFAULT_COUNTRY;
}

/** The country from the CDN's request headers, or null. Cloudflare first, Vercel as a fallback. */
export function countryFromHeaders(headers: Headers) {
  return cleanCountry(headers.get("cf-ipcountry") ?? headers.get("x-vercel-ip-country"));
}

/** The app's price for a country, or its default price when that country has none of its own. */
export function priceFor(prices: PriceTable, country: string): LocalPrice {
  return prices[country] ?? prices[DEFAULT_COUNTRY];
}

/** True when the app has its own fixed price for the country, so it is safe to hand to checkout as billing country. */
export function hasOwnPrice(prices: PriceTable, country: string | null): country is string {
  return country !== null && country in prices;
}
