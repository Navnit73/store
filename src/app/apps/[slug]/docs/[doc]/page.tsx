import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DocsLayout } from "@/components/docs-layout";
import { Markdown, TableOfContents } from "@/components/markdown";
import { PageShell } from "@/components/page-shell";
import { formatDate } from "@/components/post-card";
import { brand } from "@/config/brand";
import { docSections, getAllDocs, getApp, getDoc } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { articleNode, pageGraph, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllDocs().map((d) => ({ slug: d.app, doc: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/apps/[slug]/docs/[doc]">): Promise<Metadata> {
  const { slug, doc: docSlug } = await params;
  const app = getApp(slug);
  const doc = getDoc(slug, docSlug);
  if (!app || !doc) return {};
  return pageMetadata({
    title: `${doc.title} · ${app.name} Docs`,
    description: doc.description,
    path: `/apps/${slug}/docs/${docSlug}`,
    type: "article",
    image: app.ogImage ?? undefined,
    publishedTime: app.released,
    modifiedTime: doc.updated ?? app.updated,
  });
}

export default async function DocPage({ params }: PageProps<"/apps/[slug]/docs/[doc]">) {
  const { slug, doc: docSlug } = await params;
  const app = getApp(slug);
  const doc = getDoc(slug, docSlug);
  if (!app || !doc) notFound();

  const rendered = await renderMarkdown(doc.body);
  // Prev/next follow the sidebar order, which is the order sections and docs appear.
  const ordered = docSections(slug).flatMap((s) => s.docs);
  const index = ordered.findIndex((d) => d.slug === doc.slug);
  const prev = ordered[index - 1];
  const next = ordered[index + 1];

  const path = `/apps/${slug}/docs/${docSlug}`;
  const trail = [
    { name: "Apps", path: "/apps" },
    { name: app.name, path: `/apps/${slug}` },
    { name: "Docs", path: `/apps/${slug}/docs` },
  ];
  const updated = doc.updated ?? app.updated;
  const graph = [
    ...pageGraph({ path, name: doc.title, description: doc.description, trail }),
    { ...articleNode({ path, headline: doc.title, description: doc.description, published: app.released, updated, author: brand.name, image: app.ogImage ?? brand.ogImage }), "@type": "TechArticle" },
  ];

  return (
    <PageShell graph={graph}>
      <DocsLayout app={app} sections={docSections(slug)} current={doc.slug}>
        <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_200px]">
          <article className="min-w-0">
            <Breadcrumbs trail={trail} current={doc.title} />
            <p className="mt-6 text-sm font-semibold text-lime-700">{doc.section}</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-balance sm:text-4xl">{doc.title}</h1>
            {doc.description && <p className="mt-3 text-lg leading-relaxed text-pretty text-gray-500">{doc.description}</p>}
            <div className="mt-8 border-t border-gray-200 pt-8">
              <Markdown rendered={rendered} />
            </div>
            <p className="mt-10 text-sm text-gray-500">
              Last updated <time dateTime={updated}>{formatDate(updated)}</time> &middot; Need help? Email{" "}
              <a href={`mailto:${brand.supportEmail}`} className="font-medium text-lime-700 underline-offset-4 hover:underline">
                {brand.supportEmail}
              </a>
            </p>
            <nav aria-label="More docs" className="mt-8 grid gap-3 border-t border-gray-200 pt-8 sm:grid-cols-2">
              {prev ? (
                <Link href={`/apps/${slug}/docs/${prev.slug}`} className="group rounded-2xl p-4 ring-1 ring-gray-200 transition-colors hover:ring-lime-600">
                  <span className="flex items-center gap-1.5 text-sm text-gray-500">
                    <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" /> Previous
                  </span>
                  <span className="mt-1 block font-semibold transition-colors group-hover:text-lime-700">{prev.title}</span>
                </Link>
              ) : (
                <span className="hidden sm:block" />
              )}
              {next && (
                <Link href={`/apps/${slug}/docs/${next.slug}`} className="group rounded-2xl p-4 text-right ring-1 ring-gray-200 transition-colors hover:ring-lime-600">
                  <span className="flex items-center justify-end gap-1.5 text-sm text-gray-500">
                    Next <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                  <span className="mt-1 block font-semibold transition-colors group-hover:text-lime-700">{next.title}</span>
                </Link>
              )}
            </nav>
          </article>
          <aside className="hidden xl:sticky xl:top-28 xl:block xl:self-start">
            <TableOfContents rendered={rendered} />
          </aside>
        </div>
      </DocsLayout>
    </PageShell>
  );
}
