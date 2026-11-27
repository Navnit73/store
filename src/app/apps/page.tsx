import { CreditCard, LockKeyhole, RefreshCw, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";
import { AppRow } from "@/components/app-row";
import { PageHero } from "@/components/page-hero";
import { PageShell } from "@/components/page-shell";
import { SubscribeForm } from "@/components/subscribe-form";
import { absoluteUrl, brand } from "@/config/brand";
import { getApps, getCategories } from "@/lib/content";
import { pageGraph, pageMetadata } from "@/lib/seo";

const path = "/apps";
const title = "Mac Apps";
const description = `Every ${brand.name} app for macOS: focused, native utilities you pay for once and keep forever.`;

export const metadata = pageMetadata({ title: "Mac Apps: Storage Cleaner and Folder Icon Tools", description, path });

const included: { icon: LucideIcon; text: string }[] = [
  { icon: CreditCard, text: "Pay once, no subscription" },
  { icon: RefreshCw, text: "Every future update" },
  { icon: LockKeyhole, text: "Files stay on your Mac" },
  { icon: ShieldCheck, text: `${brand.refundDays}-day refund` },
];

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function AppsPage() {
  const apps = getApps();
  const categories = getCategories();
  const graph = [
    ...pageGraph({ path, name: title, description, type: "CollectionPage" }),
    {
      "@type": "ItemList",
      "@id": `${absoluteUrl(path)}#list`,
      itemListElement: apps.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/apps/${a.slug}`), name: a.name })),
    },
  ];

  return (
    <PageShell graph={graph}>
      <PageHero
        current="Apps"
        eyebrow={`${apps.length} ${apps.length === 1 ? "app" : "apps"} for macOS`}
        title={
          <>
            Apps for a <span className="text-lime-700">calmer Mac.</span>
          </>
        }
        intro={description}
        aside={
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-gray-700 lg:grid-cols-1">
            {included.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2.5">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-white text-lime-700 ring-1 ring-gray-200">
                  <Icon className="size-3.5" strokeWidth={2.25} />
                </span>
                {text}
              </li>
            ))}
          </ul>
        }
      >
        {categories.length > 1 && (
          <nav aria-label="Categories" className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <a
                key={c}
                href={`#${slugify(c)}`}
                className="rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-700 ring-1 ring-gray-200 transition-colors hover:bg-lime-600 hover:text-white hover:ring-lime-600"
              >
                {c}
              </a>
            ))}
          </nav>
        )}
      </PageHero>

      <div className="px-5 py-12 sm:px-8 lg:px-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl space-y-14 sm:space-y-16">
          {categories.map((category) => (
            <section key={category} id={slugify(category)} aria-label={category} className="scroll-mt-28">
              {categories.length > 1 && (
                <h2 className="mb-6 flex items-center gap-3 text-sm font-semibold tracking-[0.14em] text-gray-500 uppercase">
                  {category}
                  <span aria-hidden className="h-px flex-1 bg-gray-200" />
                </h2>
              )}
              <div className="space-y-4 sm:space-y-5">
                {apps
                  .filter((a) => a.category === category)
                  .map((app) => (
                    <AppRow key={app.slug} app={app} />
                  ))}
              </div>
            </section>
          ))}

          {/* Closes the list and turns "only a few apps" into a reason to sign up. */}
          <section className="rounded-3xl border-2 border-dashed border-gray-200 px-6 py-10 text-center sm:px-10 sm:py-14">
            <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-gray-100 text-lime-700">
              <Sparkles className="size-5" strokeWidth={2} />
            </span>
            <h2 className="mt-5 text-2xl font-bold tracking-tight text-balance sm:text-3xl">More apps are on the way.</h2>
            <p className="mx-auto mt-3 mb-7 max-w-md leading-relaxed text-pretty text-gray-500">
              Get one short email when we ship something new. Nothing else.
            </p>
            <SubscribeForm />
          </section>
        </div>
      </div>
    </PageShell>
  );
}
