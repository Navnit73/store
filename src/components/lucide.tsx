import { icons, Sparkles, type LucideProps } from "lucide-react";

/**
 * A Lucide icon picked by name from Markdown front matter, e.g. `icon: ShieldCheck` or `icon: shield-check`.
 * Server component only: the full icon map stays out of the client bundle.
 */
export function LucideIcon({ name, ...props }: { name?: string } & LucideProps) {
  const key = name
    ?.split(/[-_\s]+/)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("") as keyof typeof icons | undefined;
  const Icon = (key && icons[key]) || Sparkles;
  return <Icon aria-hidden {...props} />;
}
