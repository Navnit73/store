import { Plus } from "lucide-react";
import type { Faq } from "@/lib/content";

/** Accordion of questions. Pair it with faqNode() in the page's JSON-LD. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="flex flex-col gap-2">
      {faqs.map(({ q, a }) => (
        <details
          key={q}
          className="faq-item group rounded-2xl bg-gray-100 ring-1 ring-transparent transition-colors ring-inset open:bg-white open:ring-gray-200"
        >
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 font-semibold transition-colors hover:text-lime-700 sm:px-6 sm:text-lg [&::-webkit-details-marker]:hidden">
            {q}
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-gray-200 transition-colors group-open:bg-lime-600 group-open:ring-lime-600">
              <Plus className="size-4 text-gray-600 transition-transform duration-200 group-open:rotate-45 group-open:text-white" />
            </span>
          </summary>
          <p className="px-5 pb-5 leading-relaxed text-pretty text-gray-600 sm:px-6">{a}</p>
        </details>
      ))}
    </div>
  );
}
