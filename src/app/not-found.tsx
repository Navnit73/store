import Link from "next/link";
import { AppCard } from "@/components/app-card";
import { PageShell } from "@/components/page-shell";
import { getApps } from "@/lib/content";

export default function NotFound() {
  return (
    <PageShell>
      <div className="px-5 pt-32 pb-16 sm:px-8 lg:px-10 sm:pt-40 sm:pb-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-[0.14em] text-lime-700 uppercase">404</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">This page wandered off.</h1>
          <p className="mt-4 text-lg text-gray-500">The link may be old, or the page has moved. Try one of these instead.</p>
          <div className="mt-8 flex justify-center gap-3">
            <Link href="/" className="rounded-xl bg-lime-600 px-6 py-3 font-medium text-white hover:bg-lime-700">
              Go home
            </Link>
            <Link href="/apps" className="rounded-xl px-6 py-3 font-medium ring-1 ring-gray-200 hover:bg-gray-50">
              Browse apps
            </Link>
          </div>
        </div>
        <div className="mx-auto mt-16 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {getApps()
            .slice(0, 3)
            .map((a) => (
              <AppCard key={a.slug} app={a} />
            ))}
        </div>
      </div>
    </PageShell>
  );
}
