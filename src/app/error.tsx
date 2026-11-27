"use client";

import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { brand } from "@/config/brand";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex flex-1 flex-col items-center justify-center px-5 pt-32 pb-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-sm font-semibold tracking-[0.14em] text-lime-700 uppercase">Error</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-balance sm:text-5xl">Something went wrong.</h1>
          <p className="mt-4 text-lg text-pretty text-gray-500">
            We hit an unexpected snag loading this page. Try again, or email{" "}
            <a href={`mailto:${brand.supportEmail}`} className="font-medium text-lime-700 underline-offset-4 hover:underline">
              {brand.supportEmail}
            </a>{" "}
            if it keeps happening.
          </p>
          <div className="mx-auto mt-8 flex max-w-xs flex-col justify-center gap-3 sm:max-w-none sm:flex-row">
            <button
              type="button"
              onClick={reset}
              className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-lime-600 px-6 py-3.5 font-medium text-white ring-1 ring-lime-700/30 transition-colors ring-inset hover:bg-lime-700 active:bg-lime-700 sm:py-3"
            >
              Try again
            </button>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3.5 font-medium text-black ring-1 ring-gray-200 transition-colors ring-inset hover:bg-gray-50 sm:py-3"
            >
              Go home
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
