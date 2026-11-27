import { Check, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { brand } from "@/config/brand";
import type { AppEntry } from "@/lib/content";
import { BuyButton } from "./buy-button";
import { Price } from "./price";

/** The reference site's split pricing card: black price panel on the left, perks and Buy on the right. */
export function PricingCard({ app }: { app: AppEntry }) {
  const free = app.pricing.type === "free";
  const perks = app.pricing.perks.length
    ? app.pricing.perks
    : free
      ? ["Every feature included", "No account needed", "Free updates"]
      : ["Every feature, no limits", "Every future update included", "No account, no subscription"];
  const assurances = free
    ? [{ icon: LockKeyhole, text: "Runs on your Mac" }]
    : [
        { icon: ShieldCheck, text: `${brand.refundDays}-day refund` },
        { icon: Mail, text: "Licence key by email" },
        { icon: LockKeyhole, text: "Secure checkout" },
      ];

  return (
    <div className="edge-lime mx-auto max-w-3xl rounded-[28px] p-px">
      <div className="grid overflow-hidden rounded-[27px] bg-white md:grid-cols-[1fr_1.1fr]">
        <div className="relative flex flex-col items-center justify-center overflow-hidden bg-black px-6 py-10 text-center text-white sm:py-12 [--dot:oklch(100%_0_0/0.08)]">
          <div className="bg-dots absolute inset-0" />
          <div className="bg-glow absolute inset-0" />
          <span className="relative rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-white uppercase ring-1 ring-white/15">
            {free ? "Free" : "Lifetime licence"}
          </span>
          <p className="relative mt-5 text-[clamp(3.25rem,14vw,5rem)] leading-none font-bold tracking-tight tabular-nums">
            {app.status === "coming-soon" ? "Soon" : <Price prices={app.pricing.prices} />}
          </p>
          <p className="relative mt-3 text-gray-400">{app.pricing.note ?? (free ? "No payment needed" : "One-time payment")}</p>
        </div>

        <div className="flex flex-col justify-center px-6 py-7 sm:px-9 sm:py-9">
          <p className="text-sm font-semibold text-gray-500">Everything included</p>
          <ul className="mt-4 flex flex-col gap-3.5">
            {perks.map((perk) => (
              <li key={perk} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-lime-600 text-white">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {perk}
              </li>
            ))}
          </ul>
          <BuyButton app={app} className="mt-7" />
          <ul className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs text-gray-500 sm:text-sm">
            {assurances.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-1.5">
                <Icon className="size-3.5 text-lime-700" strokeWidth={2} />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
