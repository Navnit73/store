import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { AppIcon } from "@/components/app-icon";
import { HelpCard } from "@/components/help-card";
import { PageShell } from "@/components/page-shell";
import { PageBody, PageHero } from "@/components/page-hero";
import { brand } from "@/config/brand";
import { docSections, getApps, getAllDocs } from "@/lib/content";
import { pageGraph, pageMetadata } from "@/lib/seo";

const path = "/docs";
const title = "Documentation";
const description = `Install, set up and get the most from every ${brand.name} app. Step-by-step guides, licence help and troubleshooting.`;

export const metadata = pageMetadata({ title: "Mac App Documentation and Help Guides", description, path });

export default function DocsIndex() {
  const apps = getApps()
    .map((app) => ({ app, sections: docSections(app.slug) }))
    .filter(({ sections }) => sections.length > 0);
  const total = getAllDocs().length;

  return (
    <PageShell graph={pageGraph({ path, name: title, description, type: "CollectionPage" })}>
      <PageHero
        current={title}
        eyebrow={`${total} ${total === 1 ? "guide" : "guides"}`}
        title={
          <>
            Help for <span className="text-lime-700">every app.</span>
          </>
        }
        intro={description}
      />

      <PageBody className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
        <div className="space-y-6">
          {apps.length === 0 && <p className="text-gray-500">No documentation guides yet.</p>}
          {apps.map(({ app, sections }) => (
            <section key={app.slug} className="rounded-3xl bg-white p-6 ring-1 ring-gray-200 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Link href={`/apps/${app.slug}/docs`} className="group flex items-center gap-4">
                  <AppIcon name={app.name} icon={app.icon} />
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight transition-colors group-hover:text-lime-700">{app.name}</h2>
                    <p className="text-sm text-gray-500">{app.tagline}</p>
                  </div>
                </Link>
                <Link
                  href={`/apps/${app.slug}/docs`}
                  className="group inline-flex items-center gap-1.5 rounded-xl bg-gray-100 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-lime-600 hover:text-white"
                >
                  All {app.name} docs
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>

              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                {sections.map((section) => (
                  <div key={section.title}>
                    <h3 className="text-xs font-semibold tracking-[0.14em] text-gray-500 uppercase">{section.title}</h3>
                    <ul className="mt-3 space-y-2">
                      {section.docs.map((d) => (
                        <li key={d.slug}>
                          <Link
                            href={`/apps/${app.slug}/docs/${d.slug}`}
                            className="group flex items-start justify-between gap-3 rounded-2xl bg-gray-100 p-4 ring-1 ring-transparent transition-colors ring-inset hover:bg-white hover:ring-gray-200"
                          >
                            <span>
                              <span className="block font-semibold transition-colors group-hover:text-lime-700">{d.title}</span>
                              <span className="mt-1 block text-sm leading-relaxed text-gray-600">{d.description}</span>
                            </span>
                            <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-gray-400 transition-colors group-hover:text-lime-700" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <HelpCard exclude="/docs" />
        </aside>
      </PageBody>
    </PageShell>
  );
}
