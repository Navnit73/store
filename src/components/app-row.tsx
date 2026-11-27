import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { brand } from "@/config/brand";
import type { AppEntry } from "@/lib/content";
import { AppIcon } from "./app-icon";
import { BuyButton } from "./buy-button";
import { Price } from "./price";

/** A full-width listing row: identity on the left, highlights in the middle, price and actions on the right. */
export function AppRow({ app }: { app: AppEntry }) {
  const href = `/apps/${app.slug}`;
  const soon = app.status === "coming-soon";
  const free = app.pricing.type === "free";

  return (
    <article className="group grid gap-8 rounded-3xl bg-white p-6 ring-1 ring-gray-200 transition-colors hover:ring-gray-300 sm:p-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-x-10 lg:gap-y-6 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_17rem]">
      <div className="flex flex-col lg:col-start-1 lg:row-start-1">
        <div className="flex items-center gap-4">
          <Link href={href} className="shrink-0 rounded-[14px]">
            <AppIcon name={app.name} icon={app.icon} />
          </Link>
          <div className="min-w-0">
            <h3 className="text-2xl font-bold tracking-tight">
              <Link href={href} className="transition-colors hover:text-lime-700">
                {app.name}
              </Link>
            </h3>
            <p className="mt-0.5 text-sm font-medium text-lime-700">{app.category}</p>
          </div>
        </div>
        <p className="mt-5 text-lg leading-snug font-semibold tracking-tight text-balance">{app.tagline}</p>
        <p className="mt-2 leading-relaxed text-pretty text-gray-600">{app.description}</p>
        {(app.requirements || app.version) && (
          <p className="mt-auto pt-5 text-sm text-gray-500">
            {[app.version && `Version ${app.version}`, app.requirements].filter(Boolean).join(" · ")}
          </p>
        )}
      </div>

      {app.highlights.length > 0 && (
        <ul className="flex flex-col gap-3 border-t border-gray-200 pt-6 lg:col-start-1 lg:row-start-2 xl:col-start-2 xl:row-start-1 xl:border-t-0 xl:border-l xl:pt-0 xl:pl-10">
          {app.highlights.slice(0, 4).map((h) => (
            <li key={h} className="flex gap-3 text-[0.95rem] leading-relaxed text-gray-700">
              <span className="mt-1 flex size-4.5 shrink-0 items-center justify-center rounded-full bg-lime-600 text-white">
                <Check className="size-2.5" strokeWidth={3.5} />
              </span>
              {h}
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-col justify-between gap-5 rounded-2xl bg-gray-100 p-5 sm:p-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start xl:col-start-3 xl:row-span-1 xl:self-stretch">
        <div>
          <p className="text-3xl font-bold tracking-tight tabular-nums">
            {soon ? "Soon" : <Price prices={app.pricing.prices} />}
          </p>
          <p className="mt-1 text-sm text-gray-600">
            {soon ? "Join the list on the app page" : free ? "Free download" : `Pay once · ${brand.refundDays}-day refund`}
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <BuyButton app={app} className="w-full" />
          <Link
            href={href}
            className="group/link inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-white hover:text-black"
          >
            Learn more
            <ArrowRight className="size-3.5 transition-transform group-hover/link:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
