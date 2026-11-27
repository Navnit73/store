import type { Rendered } from "@/lib/markdown";

/** Rendered Markdown. The HTML comes from our own content files through a pipeline that drops raw HTML. */
export function Markdown({ rendered, className = "" }: { rendered: Rendered; className?: string }) {
  return <div className={`prose ${className}`} dangerouslySetInnerHTML={{ __html: rendered.html }} />;
}

/** "On this page" outline built from the h2 and h3 headings. */
export function TableOfContents({ rendered }: { rendered: Rendered }) {
  if (rendered.headings.length < 2) return null;
  return (
    <nav aria-label="On this page" className="text-sm">
      <p className="font-semibold text-black">On this page</p>
      <ul className="mt-3 space-y-2 border-l border-gray-200">
        {rendered.headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              className={`-ml-px block border-l border-transparent py-0.5 text-gray-600 transition-colors hover:border-lime-600 hover:text-black ${
                h.depth === 3 ? "pl-6" : "pl-3"
              }`}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
