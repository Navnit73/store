import Link from "next/link";
import { brand } from "@/config/brand";
import { getApps, getPages } from "@/lib/content";
import { Logo } from "./icons";

const FOOTER_APPS = 6;
const LEGAL = ["privacy", "terms", "refund-policy"];

export function SiteFooter() {
  const apps = getApps().slice(0, FOOTER_APPS);
  const pages = getPages();
  const legal = pages.filter((p) => LEGAL.includes(p.slug));
  const company = pages.filter((p) => !LEGAL.includes(p.slug));

  const columns = [
    {
      title: "Apps",
      links: [...apps.map((a) => ({ href: `/apps/${a.slug}`, label: a.name })), { href: "/apps", label: "All apps" }],
    },
    {
      title: "Resources",
      links: [
        { href: "/docs", label: "Documentation" },
        { href: "/blog", label: "Blog" },
        { href: "/faq", label: "FAQ" },
      ],
    },
    { title: "Company", links: company.map((p) => ({ href: `/${p.slug}`, label: p.title })) },
    { title: "Legal", links: legal.map((p) => ({ href: `/${p.slug}`, label: p.title })) },
  ].filter((c) => c.links.length);

  return (
    <footer className="border-t border-gray-200 px-5 pt-12 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-8 lg:px-10 sm:pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:grid-cols-[1.6fr_repeat(4,minmax(0,1fr))]">
          <div className="col-span-2 sm:col-span-4 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5 font-semibold">
              <Logo />
              {brand.name}
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-pretty text-gray-500">
              {brand.tagline} Pay once, keep them, every update included.
            </p>
          </div>
          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <p className="text-sm font-semibold text-black">{title}</p>
              <ul className="mt-4 space-y-3 text-sm">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className="text-gray-600 transition-colors hover:text-black">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-gray-200 pt-6 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {brand.founded} {brand.name}. All rights reserved.
          </p>
          <a href={`mailto:${brand.supportEmail}`} className="transition-colors hover:text-black">
            {brand.supportEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}
