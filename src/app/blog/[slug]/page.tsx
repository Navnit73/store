import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { AppCard } from "@/components/app-card";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Markdown, TableOfContents } from "@/components/markdown";
import { PageShell } from "@/components/page-shell";
import { formatDate, PostCard } from "@/components/post-card";
import { getApp, getPost, getPosts } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { articleNode, pageGraph, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return pageMetadata({
    title: post.seo.title ?? post.title,
    description: post.seo.description ?? post.description,
    path: `/blog/${post.slug}`,
    type: "article",
    image: post.cover ?? null,
    keywords: post.seo.keywords.length ? post.seo.keywords : post.tags,
    publishedTime: post.date,
    modifiedTime: post.updated,
  });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const rendered = await renderMarkdown(post.body);
  const app = post.app ? getApp(post.app) : null;
  const more = getPosts()
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.app === post.app) - Number(a.app === post.app))
    .slice(0, 3);
  const path = `/blog/${post.slug}`;
  const trail = [{ name: "Blog", path: "/blog" }];
  const graph = [
    ...pageGraph({ path, name: post.title, description: post.description, trail }),
    articleNode({ path, headline: post.title, description: post.description, published: post.date, updated: post.updated, author: post.author, image: post.cover }),
  ];

  const hasToc = rendered.headings.length >= 2;
  const hasSidebar = hasToc || Boolean(app);

  return (
    <PageShell graph={graph}>
      <div className="px-5 pt-24 pb-16 sm:px-8 sm:pt-28 sm:pb-20 lg:px-10">
        <div className={`mx-auto grid max-w-6xl gap-12 ${hasSidebar ? "lg:grid-cols-[minmax(0,1fr)_260px]" : ""}`}>
          <article className="mx-auto w-full max-w-3xl min-w-0">
            <Breadcrumbs trail={trail} current={post.title} />
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl">{post.title}</h1>
            <p className="mt-4 text-lg leading-relaxed text-pretty text-gray-500">{post.description}</p>
            <p className="mt-5 flex flex-wrap items-center gap-x-2 text-sm text-gray-500">
              <span className="font-medium text-black">{post.author}</span>
              <span aria-hidden>&middot;</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.updated !== post.date && (
                <>
                  <span aria-hidden>&middot;</span>
                  <span>
                    Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                  </span>
                </>
              )}
              <span aria-hidden>&middot;</span>
              <span>{rendered.readingMinutes} min read</span>
            </p>
            {post.tags.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <li key={t} className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                    {t}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-8 border-t border-gray-200 pt-8">
              <Markdown rendered={rendered} />
            </div>
          </article>

          {hasSidebar && (
            <aside className={`space-y-8 lg:sticky lg:top-28 lg:self-start ${!app ? "hidden lg:block" : ""}`}>
              {hasToc && (
                <div className="hidden lg:block">
                  <TableOfContents rendered={rendered} />
                </div>
              )}
              {app && (
                <div>
                  <p className="mb-3 text-sm font-semibold">The app in this post</p>
                  <AppCard app={app} />
                </div>
              )}
            </aside>
          )}
        </div>
      </div>

      {more.length > 0 && (
        <section className="border-t border-gray-200 px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Keep reading</h2>
              <Link href="/blog" className="group inline-flex items-center gap-1.5 text-sm font-medium text-lime-700 underline-offset-4 hover:underline">
                All articles
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {more.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </PageShell>
  );
}
