import { ArrowRight, Clock, Download } from "lucide-react";
import type { AppEntry } from "@/lib/content";
import { AppleIcon } from "./icons";
import { Price } from "./price";

const base =
  "group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-xl px-6 py-3.5 font-medium transition-colors sm:py-3";

/** Every Buy button for an app. Paid apps go through /api/checkout; free apps link straight to the download. */
export function BuyButton({ app, className = "", label }: { app: AppEntry; className?: string; label?: string }) {
  if (app.status === "coming-soon") {
    return (
      <span aria-disabled="true" className={`${base} cursor-not-allowed bg-gray-100 text-gray-600 ring-1 ring-gray-200 ring-inset ${className}`}>
        <Clock className="size-4" />
        Coming soon
      </span>
    );
  }
  if (app.pricing.type === "free") {
    if (!app.downloadUrl) {
      return (
        <span aria-disabled="true" className={`${base} cursor-not-allowed bg-gray-100 text-gray-600 ring-1 ring-gray-200 ring-inset ${className}`}>
          <Download className="size-4" />
          Download unavailable
        </span>
      );
    }
    return (
      <a
        href={app.downloadUrl}
        className={`${base} bg-lime-600 text-white ring-1 ring-lime-700/30 ring-inset hover:bg-lime-700 active:bg-lime-700 ${className}`}
      >
        <Download className="size-4" />
        {label ?? "Download free"}
      </a>
    );
  }
  return (
    // A plain link, not next/link: the route answers with a redirect to Dodo, so there is nothing to prefetch.
    <a
      href={`/api/checkout?app=${encodeURIComponent(app.slug)}`}
      rel="nofollow"
      className={`${base} bg-lime-600 text-white ring-1 ring-lime-700/30 ring-inset hover:bg-lime-700 active:bg-lime-700 ${className}`}
    >
      <AppleIcon className="size-4" />
      {label ?? (
        <>
          Buy for <Price prices={app.pricing.prices} />
        </>
      )}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
    </a>
  );
}
