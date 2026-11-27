import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { AppEntry } from "@/lib/content";
import { AppIcon } from "./app-icon";
import { Price } from "./price";

export function AppCard({ app }: { app: AppEntry }) {
  return (
    <Link
      href={`/apps/${app.slug}`}
      className="group relative flex h-full flex-col rounded-3xl bg-gray-100 p-6 ring-1 ring-transparent transition-colors ring-inset hover:bg-white hover:ring-gray-200 sm:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <AppIcon name={app.name} icon={app.icon} />
        <span className="flex size-9 items-center justify-center rounded-full bg-white ring-1 ring-gray-200 transition-colors group-hover:bg-lime-600 group-hover:ring-lime-600">
          <ArrowUpRight className="size-4 text-gray-600 transition-colors group-hover:text-white" />
        </span>
      </div>
      <h3 className="mt-5 text-xl font-bold tracking-tight transition-colors group-hover:text-lime-700">{app.name}</h3>
      <p className="mt-1 text-sm font-medium text-lime-700">{app.category}</p>
      <p className="mt-3 flex-1 leading-relaxed text-pretty text-gray-600">{app.tagline}</p>
      <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-4 text-sm">
        <span className="font-semibold text-black">
          {app.status === "coming-soon" ? "Coming soon" : <Price prices={app.pricing.prices} />}
        </span>
        <span className="text-gray-600">
          {app.pricing.type === "free" ? "Free download" : app.status === "coming-soon" ? "Join the list" : "Pay once"}
        </span>
      </div>
    </Link>
  );
}
