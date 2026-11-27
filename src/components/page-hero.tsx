import type { ReactNode } from "react";
import { Breadcrumbs } from "./breadcrumbs";

/**
 * The grey dotted hero card used at the top of every listing and content page, so they all share one rhythm:
 * breadcrumb, eyebrow, H1, intro, and an optional aside on the right (or below on phones).
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  trail = [],
  current,
  aside,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  trail?: { name: string; path: string }[];
  /** Breadcrumb label for this page. */
  current: string;
  aside?: ReactNode;
  /** Extra row under the intro, e.g. category chips. */
  children?: ReactNode;
}) {
  return (
    <section className="relative px-5 pt-24 sm:px-8 sm:pt-28 lg:px-10">
      <div className="absolute inset-x-2 top-2 bottom-0 -z-10 mx-auto max-w-[calc(72rem+5rem)] overflow-hidden rounded-3xl bg-gray-100 sm:inset-x-3 sm:top-3 sm:rounded-[32px] lg:inset-x-4">
        <div className="bg-dots absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <div className="bg-glow absolute inset-0" />
      </div>
      <div className="mx-auto max-w-6xl pt-2 pb-12 sm:pt-6 sm:pb-16">
        <Breadcrumbs trail={trail} current={current} />
        <div className={`mt-8 grid gap-8 ${aside ? "lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16" : ""}`}>
          <div className="max-w-2xl">
            {eyebrow && (
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-lime-700 uppercase sm:text-sm">
                <span aria-hidden className="h-px w-5 bg-lime-600" />
                {eyebrow}
              </p>
            )}
            <h1 className="mt-4 text-[clamp(2.3rem,8vw,4rem)] leading-[1.02] font-bold tracking-[-0.035em] text-balance">{title}</h1>
            {intro && <div className="mt-5 text-base leading-relaxed text-pretty text-gray-600 sm:text-lg">{intro}</div>}
          </div>
          {aside}
        </div>
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}

/** Standard body area under a PageHero. */
export function PageBody({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className="px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
      <div className={`mx-auto max-w-6xl ${className}`}>{children}</div>
    </div>
  );
}
