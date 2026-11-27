import Link from "next/link";
import { ArrowRight, BookOpen, CircleHelp, Mail, type LucideIcon } from "lucide-react";
import { brand } from "@/config/brand";

const LINKS: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/docs", label: "Documentation", icon: BookOpen },
  { href: "/faq", label: "FAQ", icon: CircleHelp },
  { href: "/contact", label: "Contact", icon: Mail },
];

/** Sidebar card: where to get help. `exclude` hides the link to the page it sits on. */
export function HelpCard({ exclude }: { exclude?: string }) {
  return (
    <div className="rounded-3xl bg-black p-6 text-white [--dot:oklch(100%_0_0/0.08)] relative overflow-hidden">
      <div className="bg-dots absolute inset-0" />
      <div className="bg-glow absolute inset-0" />
      <div className="relative">
        <p className="text-lg font-bold tracking-tight">Need a hand?</p>
        <p className="mt-2 text-sm leading-relaxed text-gray-400">Email reaches the people who build the apps. Most questions get an answer within a day.</p>
        <a
          href={`mailto:${brand.supportEmail}`}
          className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-lime-600 px-4 py-3 text-sm font-medium text-white ring-1 ring-lime-700/30 transition-colors ring-inset hover:bg-lime-700 active:bg-lime-700"
        >
          <Mail className="size-4" />
          {brand.supportEmail}
        </a>
        <ul className="mt-4 divide-y divide-white/10 border-t border-white/10">
          {LINKS.filter((l) => l.href !== exclude).map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link href={href} className="group flex items-center gap-3 py-3 text-sm text-gray-300 transition-colors hover:text-white">
                <Icon className="size-4 text-lime-600" />
                <span className="flex-1">{label}</span>
                <ArrowRight className="size-3.5 text-gray-500 transition-all group-hover:translate-x-0.5 group-hover:text-white" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
