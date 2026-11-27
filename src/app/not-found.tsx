import Link from "next/link";
import { AppCard } from "@/components/app-card";
import { PageShell } from "@/components/page-shell";
import { getApps } from "@/lib/content";

export default function NotFound() {
  const apps = getApps().slice(0, 3);
  return (
    <PageShell>
      <div className="px-5 pt-32 pb-16 sm:px-8 sm:pt-40 sm:pb-24 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-[0.14em] text-lime-700 uppercase">404</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-balance sm:text-5xl">This page wandered off.</h1>
          <p className="mt-4 text-lg text-pretty text-gray-500">The link may be old, or the page has moved. Try one of these instead.</p>
          <div className="mx-auto mt-8 flex max-w-xs flex-col justify-center gap-3 sm:max-w-none sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-xl bg-lime-600 px-6 py-3.5 font-medium text-white ring-1 ring-lime-700/30 transition-colors ring-inset hover:bg-lime-700 active:bg-lime-700 sm:py-3"
            >
              Go home
            </Link>
            <Link
              href="/apps"
              className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3.5 font-medium text-black ring-1 ring-gray-200 transition-colors ring-inset hover:bg-gray-50 sm:py-3"
            >
              Browse apps
            </Link>
          </div>
        </div>
        {apps.length > 0 && (
          <div
            className={`mx-auto mt-16 ${
              apps.length === 1
                ? "max-w-lg"
                : apps.length === 2
                  ? "grid max-w-4xl gap-4 sm:grid-cols-2"
                  : "grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {apps.map((a) => (
              <AppCard key={a.slug} app={a} />
            ))}
          </div>
        )}
      </div>
    </PageShell>
  );
}
