import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, BookOpen, Check, Cpu, HardDrive, Monitor, Tag } from "lucide-react";
import { AppCard } from "@/components/app-card";
import { AppIcon } from "@/components/app-icon";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { BuyButton } from "@/components/buy-button";
import { Cta } from "@/components/cta";
import { FaqList } from "@/components/faq-list";
import { LucideIcon } from "@/components/lucide";
import { Markdown } from "@/components/markdown";
import { PageShell } from "@/components/page-shell";
import { PostCard } from "@/components/post-card";
import { Price } from "@/components/price";
import { PricingCard } from "@/components/pricing-card";
import { ScreenshotCarousel } from "@/components/screenshot-carousel";
import { Section } from "@/components/section";
import { SubscribeForm } from "@/components/subscribe-form";
import { brand } from "@/config/brand";
import { getApp, getApps, getDocs, getPosts } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { faqNode, pageGraph, pageMetadata, softwareNode } from "@/lib/seo";

export const dynamicParams = false;

/** Spec strip columns by item count, so there's never an empty cell. Odd counts stay one row on tablets up. */
const SPEC_COLS: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-3",
  4: "grid-cols-2 md:grid-cols-4",
};

function cardGrid(count: number, maxCols: 2 | 3 = 3) {
  if (count === 1) return "mx-auto max-w-lg";
  if (count === 2 || maxCols === 2) return "mx-auto grid max-w-4xl gap-4 sm:grid-cols-2";
  return "grid gap-4 sm:grid-cols-2 lg:grid-cols-3";
}

export function generateStaticParams() {
  return getApps().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/apps/[slug]">): Promise<Metadata> {
  const app = getApp((await params).slug);
  if (!app) return {};
  return pageMetadata({
    title: app.seo.title ?? `${app.name}: ${app.tagline}`,
    description: app.seo.description ?? app.description,
    path: `/apps/${app.slug}`,
    keywords: app.seo.keywords,
    image: app.ogImage ?? null,
  });
}

export default async function AppPage({ params }: PageProps<"/apps/[slug]">) {
  const app = getApp((await params).slug);
  if (!app) notFound();

  const path = `/apps/${app.slug}`;
  const overview = await renderMarkdown(app.body);
  const docs = getDocs(app.slug);
  const posts = getPosts().filter((p) => p.app === app.slug).slice(0, 6);
  const others = getApps().filter((a) => a.slug !== app.slug).slice(0, 3);
  const graph = [
    ...pageGraph({ path, name: app.name, description: app.description, type: "ItemPage", trail: [{ name: "Apps", path: "/apps" }] }),
    softwareNode(app),
    ...(app.faqs.length ? [faqNode(path, app.faqs)] : []),
  ];

  const specs = [
    app.version && { icon: Tag, label: "Version", value: app.version },
    app.requirements && { icon: Monitor, label: "Requires", value: app.requirements },
    app.architectures.length && { icon: Cpu, label: "Runs on", value: app.architectures.join(" and ") },
    app.size && { icon: HardDrive, label: "Size", value: app.size },
  ].filter(Boolean) as { icon: typeof Tag; label: string; value: string }[];

  return (
    <PageShell graph={graph}>
      {/* Hero */}
      <section className="relative px-5 pt-24 sm:px-8 lg:px-10 sm:pt-28">
        <div className="absolute inset-x-2 top-2 bottom-0 -z-10 mx-auto max-w-[calc(72rem+5rem)] overflow-hidden rounded-3xl bg-gray-100 sm:inset-x-3 sm:top-3 sm:rounded-[32px] lg:inset-x-4">
          <div className="bg-dots absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
          <div className="bg-glow absolute inset-0" />
        </div>
        <div className="mx-auto max-w-6xl pt-2 pb-12 sm:pt-6 sm:pb-16">
          <Breadcrumbs trail={[{ name: "Apps", path: "/apps" }]} current={app.name} />
          <div className={`mt-8 grid items-center gap-10 ${app.highlights.length > 0 ? "lg:grid-cols-[1.15fr_1fr]" : ""}`}>
            <div>
              <div className="flex items-center gap-4">
                <AppIcon name={app.name} icon={app.icon} size="lg" />
                <div>
                  <p className="text-sm font-semibold tracking-wide text-lime-700 uppercase">{app.category}</p>
                  <h1 className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl">{app.name}</h1>
                </div>
              </div>
              <p className="mt-6 text-xl leading-snug font-semibold tracking-tight text-balance text-black sm:text-2xl">{app.tagline}</p>
              <p className="mt-3 max-w-xl leading-relaxed text-pretty text-gray-600 sm:text-lg">{app.description}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <BuyButton app={app} />
                {docs.length > 0 && (
                  <Link
                    href={`${path}/docs/${docs[0].slug}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-medium ring-1 ring-gray-200 transition-colors ring-inset hover:bg-gray-50 sm:py-3"
                  >
                    <BookOpen className="size-4" />
                    Documentation
                  </Link>
                )}
              </div>
              {app.status === "available" && (
                <p className="mt-4 text-sm text-gray-600">
                  {app.pricing.type === "free" ? (
                    "Free download · no account needed"
                  ) : (
                    <>
                      <span className="font-semibold text-black">
                        <Price prices={app.pricing.prices} />
                      </span>{" "}
                      once &middot; no subscription &middot; {brand.refundDays}-day refund
                    </>
                  )}
                </p>
              )}
            </div>

            {app.highlights.length > 0 && (
              <ul className="grid gap-3 rounded-3xl bg-white/80 p-6 ring-1 ring-gray-200 backdrop-blur sm:p-7">
                {app.highlights.map((h) => (
                  <li key={h} className="flex gap-3 leading-relaxed">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-lime-600 text-white">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {specs.length > 0 && (
            <dl className={`mt-10 grid gap-px overflow-hidden rounded-2xl bg-gray-200 ring-1 ring-gray-200 ${SPEC_COLS[specs.length]}`}>
              {specs.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex flex-col gap-1 bg-white px-4 py-4 sm:px-5">
                  <dt className="flex items-center gap-1.5 text-xs text-gray-500">
                    <Icon className="size-3.5 text-lime-700" />
                    {label}
                  </dt>
                  <dd className="text-sm font-semibold text-pretty">{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      {app.screenshots.length > 0 && (
        <section aria-label="Screenshots" className="px-5 pt-12 sm:px-8 lg:px-10 sm:pt-16">
          <div className="mx-auto max-w-6xl">
            <ScreenshotCarousel screenshots={app.screenshots} />
          </div>
        </section>
      )}

      {app.features.length > 0 && (
        <Section eyebrow="Features" title={`What ${app.name} does.`}>
          <div className="grid gap-px overflow-hidden rounded-3xl bg-gray-200 ring-1 ring-gray-200 sm:grid-cols-2 lg:grid-cols-3">
            {app.features.map((f) => (
              <div key={f.title} className="bg-white p-6 sm:p-8">
                <span className="flex size-11 items-center justify-center rounded-xl bg-gray-100 text-lime-700">
                  <LucideIcon name={f.icon} className="size-5" strokeWidth={2} />
                </span>
                <h3 className="mt-5 text-lg font-bold tracking-tight">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-pretty text-gray-600">{f.body}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {app.body && (
        <section className="px-5 py-14 sm:px-8 lg:px-10 sm:py-20">
          <div className="reveal mx-auto max-w-3xl">
            <Markdown rendered={overview} />
          </div>
        </section>
      )}

      <Section
        id="pricing"
        eyebrow="Pricing"
        title={app.pricing.type === "free" ? "Free. Really." : "Pay once. Keep it."}
        subtitle={app.status === "coming-soon" ? "Leave your email and we'll tell you the day it ships." : "No subscription. Every update is included."}
      >
        {app.status === "coming-soon" ? <SubscribeForm app={app.slug} /> : <PricingCard app={app} />}
      </Section>

      {docs.length > 0 && (
        <Section eyebrow="Documentation" title={`Get the most from ${app.name}.`}>
          <div className={cardGrid(Math.min(docs.length, 6), docs.length === 4 ? 2 : 3)}>
            {docs.slice(0, 6).map((d) => (
              <Link
                key={d.slug}
                href={`${path}/docs/${d.slug}`}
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
          <div className="mt-8 text-center">
            <Link href={`${path}/docs`} className="group inline-flex items-center gap-1.5 font-medium text-lime-700 underline-offset-4 hover:underline">
              All {app.name} docs
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Section>
      )}

      {app.faqs.length > 0 && (
        <Section eyebrow="FAQ" title={`${app.name} questions, answered.`}>
          <div className="mx-auto max-w-3xl">
            <FaqList faqs={app.faqs} />
          </div>
        </Section>
      )}

      {posts.length > 0 && (
        <Section eyebrow="From the blog" title={`Reading about ${app.name}.`}>
          <div className={cardGrid(posts.length)}>
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </Section>
      )}

      {others.length > 0 && (
        <Section eyebrow="More apps" title={`More from ${brand.name}.`}>
          <div className={cardGrid(others.length)}>
            {others.map((a) => (
              <AppCard key={a.slug} app={a} />
            ))}
          </div>
        </Section>
      )}

      <Cta
        title={app.status === "coming-soon" ? `${app.name} is on its way.` : `Try ${app.name} today.`}
        body={app.tagline}
        action={app.status === "coming-soon" ? <SubscribeForm app={app.slug} dark /> : <BuyButton app={app} />}
      />
    </PageShell>
  );
}
