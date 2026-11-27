import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HelpCard } from "@/components/help-card";
import { Markdown, TableOfContents } from "@/components/markdown";
import { PageShell } from "@/components/page-shell";
import { PageBody, PageHero } from "@/components/page-hero";
import { formatDate } from "@/components/post-card";
import { getPage, getPages } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { pageGraph, pageMetadata } from "@/lib/seo";

/** Plain Markdown pages from content/pages: about, contact, privacy, terms, refund policy and any you add. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getPages().map((p) => ({ page: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[page]">): Promise<Metadata> {
  const page = getPage((await params).page);
  return page ? pageMetadata({ title: page.title, description: page.description, path: `/${page.slug}` }) : {};
}

const LEGAL = ["privacy", "terms", "refund-policy"];

export default async function MarkdownPage({ params }: PageProps<"/[page]">) {
  const page = getPage((await params).page);
  if (!page) notFound();
  const rendered = await renderMarkdown(page.body);
  const type = page.slug === "about" ? "AboutPage" : page.slug === "contact" ? "ContactPage" : "WebPage";
  const legal = LEGAL.includes(page.slug);

  return (
    <PageShell graph={pageGraph({ path: `/${page.slug}`, name: page.title, description: page.description, type })}>
      <PageHero
        current={page.title}
        eyebrow={legal ? "Legal" : "Company"}
        title={page.title}
        intro={
          <>
            {page.description}
            {page.updated && (
              <span className="mt-3 block text-sm text-gray-600">
                Last updated <time dateTime={page.updated}>{formatDate(page.updated)}</time>
              </span>
            )}
          </>
        }
      />
      <PageBody className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <article className="max-w-3xl min-w-0">
          <Markdown rendered={rendered} />
        </article>
        <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
          {legal && rendered.headings.length >= 2 && (
            <div className="rounded-3xl bg-gray-100 p-6">
              <TableOfContents rendered={rendered} />
            </div>
          )}
          <HelpCard exclude={page.slug === "contact" ? "/contact" : undefined} />
        </aside>
      </PageBody>
    </PageShell>
  );
}
