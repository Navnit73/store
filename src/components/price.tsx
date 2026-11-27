"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { DEFAULT_COUNTRY, priceFor, type PriceTable } from "@/lib/pricing";

const CountryContext = createContext<string>(DEFAULT_COUNTRY);

/**
 * Looks up the visitor's country once per page view and shares it with every <Price />. Pages stay static: the HTML
 * carries each app's default (USD) price, and other countries see theirs swap in as soon as /api/geo answers.
 */
export function CountryProvider({ children }: { children: ReactNode }) {
  const [country, setCountry] = useState(DEFAULT_COUNTRY);

  useEffect(() => {
    const controller = new AbortController();
    let timeZone = "";
    try {
      timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch {
      // No time zone is fine: the country header alone decides.
    }
    fetch(`/api/geo?tz=${encodeURIComponent(timeZone)}`, { signal: controller.signal, cache: "no-store" })
      .then((response) => (response.ok ? (response.json() as Promise<{ country: string }>) : null))
      .then((next) => next?.country && setCountry(next.country))
      .catch(() => {
        // Keep the default price: a failed lookup must never leave the page without one.
      });
    return () => controller.abort();
  }, []);

  return <CountryContext value={country}>{children}</CountryContext>;
}

/** An app's price for this visitor, e.g. "₹599". Free apps pass an empty table and show "Free". */
export function Price({ prices }: { prices: PriceTable }) {
  const country = useContext(CountryContext);
  if (!prices[DEFAULT_COUNTRY]) return <>Free</>;
  return <>{priceFor(prices, country).text}</>;
}
