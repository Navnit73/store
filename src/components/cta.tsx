import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

/** The black closing card from the reference design. */
export function Cta({ title, body, action }: { title: ReactNode; body: ReactNode; action?: ReactNode }) {
  return (
    <section className="px-5 pb-14 sm:px-8 sm:pb-20 lg:px-10">
      <div className="reveal relative mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-black px-6 py-16 text-center sm:rounded-[32px] sm:py-24 [--dot:oklch(100%_0_0/0.07)]">
        <div className="bg-dots absolute inset-0 [mask-image:radial-gradient(70%_70%_at_50%_0%,black,transparent)]" />
        <div className="bg-glow absolute inset-0" />
        <div className="relative">
          <h2 className="text-[clamp(2rem,7vw,3.5rem)] leading-[1.05] font-bold tracking-tight text-balance text-white">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-gray-400 sm:text-lg">{body}</p>
          <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
            {action ?? (
              <Link
                href="/apps"
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-lime-600 px-6 py-3.5 font-medium text-white ring-1 ring-lime-700/30 transition-colors ring-inset hover:bg-lime-700 active:bg-lime-700 sm:py-3"
              >
                Browse all apps
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
