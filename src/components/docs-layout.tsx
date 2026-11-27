import Link from "next/link";
import type { ReactNode } from "react";
import { AppIcon } from "./app-icon";
import type { AppEntry, DocEntry } from "@/lib/content";

/** Two-column docs frame: the app's doc sections on the left, the page on the right. */
export function DocsLayout({
  app,
  sections,
  current,
  children,
}: {
  app: AppEntry;
  sections: { title: string; docs: DocEntry[] }[];
  current?: string;
  children: ReactNode;
}) {
  return (
    <div className="px-5 pt-24 pb-16 sm:px-8 lg:px-10 sm:pt-28 sm:pb-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[230px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <Link href={`/apps/${app.slug}`} className="flex items-center gap-3 rounded-2xl bg-gray-100 p-3 transition-colors hover:bg-gray-50">
            <AppIcon name={app.name} icon={app.icon} size="sm" />
            <span>
              <span className="block text-sm font-semibold">{app.name}</span>
              <span className="block text-xs text-gray-500">Documentation</span>
            </span>
          </Link>
          {/* Phones: a collapsible list so the article starts near the top. */}
          <details className="group mt-4 lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium ring-1 ring-gray-200 [&::-webkit-details-marker]:hidden">
              All {app.name} docs
              <span className="text-gray-400 transition-transform group-open:rotate-180">&#9662;</span>
            </summary>
            <DocNav app={app} sections={sections} current={current} />
          </details>
          <div className="hidden lg:block">
            <DocNav app={app} sections={sections} current={current} />
          </div>
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}

function DocNav({ app, sections, current }: { app: AppEntry; sections: { title: string; docs: DocEntry[] }[]; current?: string }) {
  return (
    <nav aria-label={`${app.name} documentation`} className="mt-4 space-y-6 text-sm">
      {sections.map((section) => (
        <div key={section.title}>
          <p className="px-3 text-xs font-semibold tracking-wide text-gray-500 uppercase">{section.title}</p>
          <ul className="mt-2 space-y-0.5">
            {section.docs.map((d) => (
              <li key={d.slug}>
                <Link
                  href={`/apps/${app.slug}/docs/${d.slug}`}
                  aria-current={d.slug === current ? "page" : undefined}
                  className="block rounded-lg px-3 py-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-black aria-[current=page]:bg-lime-600 aria-[current=page]:font-medium aria-[current=page]:text-white"
                >
                  {d.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
