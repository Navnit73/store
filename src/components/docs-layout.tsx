import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ChevronDown } from "lucide-react";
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
    <div className="px-5 pt-24 pb-16 sm:px-8 sm:pt-28 sm:pb-24 lg:px-10">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[230px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <Link
            href="/docs"
            className="group mb-3 inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 transition-colors hover:text-black"
          >
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
            All documentation
          </Link>
          <Link
            href={`/apps/${app.slug}`}
            className="group flex items-center gap-3 rounded-2xl bg-gray-100 p-3 ring-1 ring-transparent transition-colors ring-inset hover:bg-white hover:ring-gray-200"
          >
            <AppIcon name={app.name} icon={app.icon} size="sm" />
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold transition-colors group-hover:text-lime-700">{app.name}</span>
              <span className="block text-xs text-gray-600">View app</span>
            </span>
          </Link>
          {/* Phones: a collapsible list so the article starts near the top. */}
          <details className="faq-item group mt-4 rounded-2xl ring-1 ring-gray-200 lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
              {app.name} docs menu
              <ChevronDown className="size-4 text-gray-500 transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <div className="border-t border-gray-200 px-2 pt-2 pb-3">
              <DocNav app={app} sections={sections} current={current} />
            </div>
          </details>
          <div className="mt-5 hidden lg:block">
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
    <nav aria-label={`${app.name} documentation`} className="space-y-5 text-sm">
      <div>
        <Link
          href={`/apps/${app.slug}/docs`}
          aria-current={!current ? "page" : undefined}
          className="block rounded-lg px-3 py-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-black aria-[current=page]:bg-lime-600 aria-[current=page]:font-medium aria-[current=page]:text-white"
        >
          Overview
        </Link>
      </div>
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
