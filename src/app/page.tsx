import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CreditCard, LockKeyhole, RefreshCw, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";
import { AppCard } from "@/components/app-card";
import { AppIcon } from "@/components/app-icon";
import { Cta } from "@/components/cta";
import { FaqList } from "@/components/faq-list";
import { AppleIcon } from "@/components/icons";
import { PageShell } from "@/components/page-shell";
import { PostCard } from "@/components/post-card";
import { Price } from "@/components/price";
import { Section } from "@/components/section";
import { SubscribeForm } from "@/components/subscribe-form";
import { absoluteUrl, brand } from "@/config/brand";
import { getApps, getPosts, getSiteFaq } from "@/lib/content";
import { faqNode, organizationNode, pageMetadata, websiteNode } from "@/lib/seo";

const HOME_FAQS = 6;

/**
 * Home page SEO follows a compact-keyword approach: target the buyer-intent phrases people search once they know they
 * want a Mac utility but haven't picked one ("one-time purchase Mac apps", "CleanMyMac alternative no subscription",
 * "change folder color Mac app"), not broad informational ones. App pages own their own product keywords.
 */
const HOME_TITLE = `${brand.name}: One-Time Purchase Mac Apps, No Subscription`;
const HOME_DESCRIPTION =
  "Native Mac apps you pay for once: MyMacStorage for disk cleanup, FolderStudio for custom folder icons, and Batchcraft for bulk file renaming. No subscription.";

export const metadata: Metadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  keywords: [
    "one-time purchase mac apps",
    "mac apps no subscription",
    "cleanmymac alternative no subscription",
    "mac storage cleaner one-time purchase",
    "disk space analyzer mac",
    "change folder color mac app",
    "custom folder icons mac",
    "bulk file renamer mac",
    "batch rename files mac",
  ],
});

export default function Home() {
  const apps = getApps();
  const posts = getPosts().slice(0, 3);
  const faqs = getSiteFaq().groups.flatMap((g) => g.items).slice(0, HOME_FAQS);

  const graph = [
    websiteNode,
    organizationNode,
    {
      "@type": "WebPage",
      "@id": `${brand.url}/#webpage`,
      url: brand.url,
      name: HOME_TITLE,
      description: HOME_DESCRIPTION,
      isPartOf: { "@id": `${brand.url}/#website` },
      inLanguage: "en",
    },
    {
      "@type": "ItemList",
      "@id": `${brand.url}/#apps`,
      name: `${brand.name} apps`,
      itemListElement: apps.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/apps/${a.slug}`), name: a.name })),
    },
    ...(faqs.length ? [faqNode("/", faqs)] : []),
  ];

  return (
    <PageShell graph={graph}>
      <Hero apps={apps.slice(0, 4)} />
      <Promises />
      <Section
        id="apps"
        eyebrow="The apps"
        title="Pay-once Mac utilities for storage, Finder and file names."
        subtitle="Each app solves one problem on your Mac, solves it properly, and is yours after a single payment."
      >
        <div
          className={
            apps.length === 1
              ? "mx-auto max-w-lg"
              : apps.length === 2
                ? "mx-auto grid max-w-4xl gap-4 sm:grid-cols-2"
                : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          }
        >
          {apps.map((app) => (
            <AppCard key={app.slug} app={app} />
          ))}
        </div>
      </Section>
      <UseCases apps={apps} />
      <Principles />
      {posts.length > 0 && (
        <Section eyebrow="From the blog" title="Guides to free up space and organize Finder." subtitle="How-tos, fixes and release notes from the people who build the apps.">
          <div className="grid gap-4 md:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/blog" className="group inline-flex items-center gap-1.5 font-medium text-lime-700 underline-offset-4 hover:underline">
              All articles
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Section>
      )}
      {faqs.length > 0 && (
        <section id="faq" className="px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
            <div className="reveal text-center lg:sticky lg:top-28 lg:self-start lg:text-left">
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-lime-700 uppercase sm:mb-4 sm:text-sm">
                <span aria-hidden className="h-px w-5 bg-lime-600 lg:hidden" />
                FAQ
                <span aria-hidden className="h-px w-5 bg-lime-600" />
              </p>
              <h2 className="text-[clamp(1.85rem,6.4vw,3rem)] leading-[1.08] font-bold tracking-tight text-balance">
                Questions about buying our Mac apps.
              </h2>
              <p className="mx-auto mt-4 max-w-md leading-relaxed text-pretty text-gray-500 lg:mx-0">
                More in the{" "}
                <Link href="/faq" className="font-medium text-lime-700 underline-offset-4 hover:underline">
                  full FAQ
                </Link>
                , or email{" "}
                <a
                  href={`mailto:${brand.supportEmail}`}
                  className="font-medium text-black underline decoration-gray-300 underline-offset-4 hover:decoration-lime-600"
                >
                  {brand.supportEmail}
                </a>
                .
              </p>
            </div>
            <div className="reveal">
              <FaqList faqs={faqs} />
            </div>
          </div>
        </section>
      )}
      <Cta
        title="Hear about new Mac apps first."
        body="One short email when we ship something new. Nothing else."
        action={<SubscribeForm dark />}
      />
    </PageShell>
  );
}

function Hero({ apps }: { apps: ReturnType<typeof getApps> }) {
  return (
    <section className="relative px-5 pt-24 pb-6 sm:px-8 lg:px-10 sm:pt-28">
      <div className="absolute inset-x-2 top-2 bottom-0 -z-10 mx-auto max-w-[calc(72rem+5rem)] overflow-hidden rounded-3xl bg-gray-100 sm:inset-x-3 sm:top-3 sm:rounded-[32px] lg:inset-x-4">
        <div className="bg-dots absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <div className="bg-glow absolute inset-0" />
      </div>

      <div className="mx-auto max-w-3xl pt-4 pb-14 text-center sm:pt-10 sm:pb-20">
        <p className="inline-flex max-w-full items-center gap-2 rounded-full bg-white/80 py-1 pr-3.5 pl-1 text-xs font-medium text-gray-700 ring-1 ring-gray-200 backdrop-blur sm:text-sm">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-black text-white">
            <AppleIcon className="size-3" />
          </span>
          <span className="truncate">Native Mac apps &middot; Apple silicon and Intel</span>
        </p>

        <h1 className="mt-5 text-[clamp(2.3rem,10.5vw,3.4rem)] leading-[1.02] font-bold tracking-[-0.035em] text-balance text-black sm:mt-6 sm:text-6xl lg:text-[4.6rem]">
          One-time purchase Mac apps.
          <br />
          <span className="bg-linear-to-r from-lime-600 to-lime-700 bg-clip-text text-transparent">No subscription, ever.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-pretty text-gray-600 sm:text-lg">
          {brand.name} builds native Mac utilities that each do <strong className="font-semibold text-black">one job well</strong>: a
          disk cleaner that shows exactly what fills your storage, a folder icon app that makes Finder easy to scan, and a bulk
          file renamer with live preview and undo.{" "}
          <strong className="font-semibold text-black">Pay once</strong>, keep every update, and keep your files on your Mac.
        </p>

        <div className="mx-auto mt-7 flex w-full max-w-xs flex-col gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:justify-center">
          <Link
            href="/apps"
            className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-lime-600 px-6 py-3.5 font-medium text-white ring-1 ring-lime-700/30 transition-colors ring-inset hover:bg-lime-700 sm:py-3"
          >
            Browse the apps
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="/docs"
            className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-white px-6 py-3.5 font-medium text-black ring-1 ring-gray-200 transition-colors ring-inset hover:bg-gray-50 sm:py-3"
          >
            Read the docs
          </Link>
        </div>

        {apps.length > 0 && (
          <ul className="mx-auto mt-10 flex max-w-xl flex-wrap justify-center gap-3">
            {apps.map((app) => (
              <li key={app.slug}>
                <Link
                  href={`/apps/${app.slug}`}
                  className="group flex items-center gap-3 rounded-2xl bg-white/80 py-2 pr-4 pl-2 text-left ring-1 ring-gray-200 backdrop-blur transition-colors hover:bg-white hover:ring-lime-600"
                >
                  <AppIcon name={app.name} icon={app.icon} size="sm" />
                  <span>
                    <span className="block text-sm font-semibold transition-colors group-hover:text-lime-700">{app.name}</span>
                    <span className="block text-xs text-gray-600">{app.category}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function Promises() {
  const stats = [
    { value: "1×", label: "payment per app, never a subscription" },
    { value: "0", label: "accounts or sign-ups needed" },
    { value: "100%", label: "of your files stay on your Mac" },
    { value: `${brand.refundDays} days`, label: "to ask for a refund" },
  ];
  return (
    <section aria-label="At a glance" className="px-5 pt-12 sm:px-8 sm:pt-16 lg:px-10">
      <dl className="reveal mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-gray-200 ring-1 ring-gray-200 md:grid-cols-4">
        {stats.map(({ value, label }) => (
          <div key={label} className="flex flex-col gap-1 bg-white px-5 py-5 text-center sm:px-8 sm:py-7 lg:px-10">
            <dt className="order-2 text-xs leading-snug text-pretty text-gray-500 sm:text-sm">{label}</dt>
            <dd className="order-1 text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Buyer-intent questions, each answered by one app. Headings are the compact keywords; entries for missing apps are skipped. */
const useCases: { slug: string; title: string; body: string }[] = [
  {
    slug: "mymacstorage",
    title: "A CleanMyMac alternative with no subscription",
    body: "Most big Mac cleaners now sell yearly plans. MyMacStorage is a one-time purchase that clears caches, duplicates and app leftovers, and moves everything to the Trash so any cleanup can be undone.",
  },
  {
    slug: "mymacstorage",
    title: "A disk space analyzer that names System Data",
    body: "One scan maps your whole drive and names every slice of the macOS storage bar, including System Data. Your biggest files and folders rise to the top, so you know what to delete first.",
  },
  {
    slug: "folderstudio",
    title: "An app to change folder colors and icons on Mac",
    body: "macOS makes you restyle folders one at a time. FolderStudio gives you 322 ready-made icons, 250 emoji, SVG emblems and your own photos, then applies them in Finder, or to many folders at once.",
  },
];

function UseCases({ apps }: { apps: ReturnType<typeof getApps> }) {
  const items = useCases.flatMap((u) => {
    const app = apps.find((a) => a.slug === u.slug);
    return app ? [{ ...u, app }] : [];
  });
  if (!items.length) return null;
  return (
    <Section
      eyebrow="Find your app"
      title="The Mac app you were searching for."
      subtitle="Already know what you need? Here's which app does it, and what it costs."
      className="bg-gray-50"
    >
      <div className="grid gap-4 md:grid-cols-3">
        {items.map(({ title, body, app }) => (
          <article key={title} className="flex flex-col rounded-3xl bg-white p-6 ring-1 ring-gray-200 sm:p-7">
            <div className="flex items-center gap-3">
              <AppIcon name={app.name} icon={app.icon} size="sm" />
              <span className="text-sm font-semibold text-lime-700">{app.name}</span>
            </div>
            <h3 className="mt-5 text-lg leading-snug font-bold tracking-tight text-balance">{title}</h3>
            <p className="mt-2 flex-1 leading-relaxed text-pretty text-gray-600">{body}</p>
            <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-4 text-sm">
              <span className="font-semibold text-black">
                {app.status === "coming-soon" ? "Coming soon" : <Price prices={app.pricing.prices} />}
                {app.status !== "coming-soon" && app.pricing.type !== "free" && <span className="font-normal text-gray-500"> once</span>}
              </span>
              <Link
                href={`/apps/${app.slug}`}
                className="group inline-flex items-center gap-1 font-medium text-lime-700 underline-offset-4 hover:underline"
              >
                See {app.name}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

const principles: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: Sparkles, title: "Truly native", body: "Built for macOS with Apple's own frameworks. Fast to launch, light on battery, at home in your menu bar and Dock." },
  { icon: LockKeyhole, title: "Private by default", body: "Your files never leave your Mac. The only thing that talks to our servers is your licence check." },
  { icon: CreditCard, title: "Pay once, keep it forever", body: "One price per app with every future update included. No subscription, no renewal reminders." },
  { icon: RefreshCw, title: "Free updates included", body: "Updates arrive inside each app. Release notes live on the blog and in every app's docs." },
  { icon: ShieldCheck, title: `${brand.refundDays}-day refund`, body: `Changed your mind? Ask within ${brand.refundDays} days for a full refund, no questions asked.` },
  { icon: BadgeCheck, title: "Real support", body: "Email reaches the people who build the apps. Most questions get an answer within a day." },
];

function Principles() {
  return (
    <Section
      eyebrow="How we build"
      title="Mac apps without a subscription, an account or uploads."
      subtitle="Whichever app you pick, you get the same promises."
    >
      <div className="grid gap-px overflow-hidden rounded-3xl bg-gray-200 ring-1 ring-gray-200 sm:grid-cols-2 lg:grid-cols-3">
        {principles.map(({ icon: Icon, title, body }) => (
          <div key={title} className="bg-white p-6 sm:p-8">
            <span className="flex size-11 items-center justify-center rounded-xl bg-gray-100 text-lime-700">
              <Icon className="size-5" strokeWidth={2} />
            </span>
            <h3 className="mt-5 text-lg font-bold tracking-tight">{title}</h3>
            <p className="mt-2 leading-relaxed text-pretty text-gray-600">{body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
