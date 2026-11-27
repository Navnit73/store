import Link from "next/link";

/** Visible breadcrumb trail. The matching BreadcrumbList JSON-LD comes from pageGraph(). */
export function Breadcrumbs({ trail, current }: { trail: { name: string; path: string }[]; current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-gray-600">
      <ol className="flex flex-wrap items-center gap-1.5">
        {[{ name: "Home", path: "/" }, ...trail].map((c) => (
          <li key={c.path} className="flex items-center gap-1.5">
            <Link href={c.path} className="transition-colors hover:text-black">
              {c.name}
            </Link>
            <span aria-hidden className="text-gray-400">
              /
            </span>
          </li>
        ))}
        <li aria-current="page" className="font-medium text-gray-800">
          {current}
        </li>
      </ol>
    </nav>
  );
}
