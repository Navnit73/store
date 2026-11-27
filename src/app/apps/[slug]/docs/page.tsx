import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DocsLayout } from "@/components/docs-layout";
import { PageShell } from "@/components/page-shell";
import { docSections, getApp, getApps, getDocs } from "@/lib/content";
import { pageGraph, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getApps()
    .filter((a) => getDocs(a.slug).length > 0)
    .map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/apps/[slug]/docs">): Promise<Metadata> {
  const app = getApp((await params).slug);
  if (!app) return {};
  return pageMetadata({
    title: `${app.name} Documentation`,
    description: `How to install, activate and use ${app.name} on your Mac, with step-by-step guides and fixes for common problems.`,
    path: `/apps/${app.slug}/docs`,
    image: app.ogImage ?? undefined,
  });
}

export default async function AppDocsIndex({ params }: PageProps<"/apps/[slug]/docs">) {
  const app = getApp((await params).slug);
  if (!app) notFound();
  const sections = docSections(app.slug);
  const path = `/apps/${app.slug}/docs`;
  const name = `${app.name} Documentation`;
  const description = `How to install, activate and use ${app.name} on your Mac, with step-by-step guides and fixes for common problems.`;
  const trail = [
    { name: "Apps", path: "/apps" },
    { name: app.name, path: `/apps/${app.slug}` },
  ];

  return (
    <PageShell graph={pageGraph({ path, name, description, type: "CollectionPage", trail })}>
      <DocsLayout app={app} sections={sections}>
        <Breadcrumbs trail={trail} current="Docs" />
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{name}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-gray-500">
          Everything you need to install, activate and use {app.name}.
        </p>
        {sections.map((section) => (
          <section key={section.title} className="mt-10">
            <h2 className="text-xl font-bold tracking-tight">{section.title}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {section.docs.map((d) => (
                <Link
                  key={d.slug}
                  href={`${path}/${d.slug}`}
                  className="group flex items-start justify-between gap-4 rounded-2xl bg-gray-100 p-5 ring-1 ring-transparent transition-colors ring-inset hover:bg-white hover:ring-gray-200"
                >
                  <span>
                    <span className="block font-semibold transition-colors group-hover:text-lime-700">{d.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-gray-600">{d.description}</span>
                  </span>
                  <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-gray-400 transition-colors group-hover:text-lime-700" />
                </Link>
              ))}
            </div>
          </section>
        ))}
      </DocsLayout>
    </PageShell>
  );
}
