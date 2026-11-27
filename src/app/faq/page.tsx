import { FaqList } from "@/components/faq-list";
import { HelpCard } from "@/components/help-card";
import { PageShell } from "@/components/page-shell";
import { PageBody, PageHero } from "@/components/page-hero";
import { brand } from "@/config/brand";
import { getSiteFaq } from "@/lib/content";
import { faqNode, pageGraph, pageMetadata } from "@/lib/seo";

const path = "/faq";
const title = "Frequently Asked Questions";
const description = `Answers about buying, licences, refunds, updates and support for ${brand.name} Mac apps.`;

export const metadata = pageMetadata({ title, description, path });

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function FaqPage() {
  const { groups } = getSiteFaq();
  const items = groups.flatMap((g) => g.items);
  const count = items.length;
  const graph = [...pageGraph({ path, name: title, description }), ...(count > 0 ? [faqNode(path, items)] : [])];

  return (
    <PageShell graph={graph}>
      <PageHero
        current="FAQ"
        eyebrow={`${count} ${count === 1 ? "answer" : "answers"}`}
        title={
          <>
            Questions, <span className="text-lime-700">answered.</span>
          </>
        }
        intro={description}
      >
        {groups.length > 1 && (
          <nav aria-label="FAQ topics" className="flex flex-wrap gap-2">
            {groups.map((g) => (
              <a
                key={g.title}
                href={`#${slugify(g.title)}`}
                className="rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-700 ring-1 ring-gray-200 transition-colors hover:bg-lime-600 hover:text-white hover:ring-lime-600"
              >
                {g.title}
              </a>
            ))}
          </nav>
        )}
      </PageHero>

      <PageBody className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
        <div className="space-y-12 sm:space-y-14">
          {groups.map((g) => (
            <section key={g.title} id={slugify(g.title)} className="scroll-mt-28">
              <h2 className="mb-5 flex items-center gap-3 text-sm font-semibold tracking-[0.14em] text-gray-500 uppercase">
                {g.title}
                <span aria-hidden className="h-px flex-1 bg-gray-200" />
              </h2>
              <FaqList faqs={g.items} />
            </section>
          ))}
        </div>
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <HelpCard exclude="/faq" />
        </aside>
      </PageBody>
    </PageShell>
  );
}
