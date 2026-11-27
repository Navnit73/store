"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { Screenshot } from "@/lib/content";

/** Width of the edge fade at full strength. */
const FADE = "clamp(1.5rem, 5vw, 4rem)";
/** How long after the last scroll event the strip counts as stopped. */
const IDLE_MS = 180;

/**
 * Horizontal, snap-scrolling screenshot strip. While the user scrolls, each edge with more content beyond it fades,
 * so images dissolve as they slide away. Once scrolling stops the fade eases back out and the screenshots sit crisp.
 * The fade strengths are CSS variables eased by a requestAnimationFrame loop and written straight to the element, so
 * scrolling never re-renders React.
 */
export function ScreenshotCarousel({ screenshots }: { screenshots: Screenshot[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Current and target strength for each side. A small easing loop moves current toward target every frame:
    // fast while the fade comes in, slower while it clears, so it settles rather than snaps.
    const now = { l: 0, r: 0 };
    const goal = { l: 0, r: 0 };
    let frame = 0;
    let idle: ReturnType<typeof setTimeout> | undefined;

    const paint = () => {
      el.style.setProperty("--fade-l", now.l.toFixed(3));
      el.style.setProperty("--fade-r", now.r.toFixed(3));
    };
    const tick = () => {
      frame = 0;
      let moving = false;
      for (const side of ["l", "r"] as const) {
        const diff = goal[side] - now[side];
        if (Math.abs(diff) < 0.01) now[side] = goal[side];
        else {
          now[side] += diff * (diff > 0 ? 0.35 : 0.09);
          moving = true;
        }
      }
      paint();
      if (moving) frame = requestAnimationFrame(tick);
    };
    const aim = (l: number, r: number) => {
      goal.l = l;
      goal.r = r;
      if (reduceMotion) {
        now.l = l;
        now.r = r;
        paint();
      } else frame ||= requestAnimationFrame(tick);
    };
    const settle = () => {
      clearTimeout(idle);
      aim(0, 0);
    };
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      // Full strength once there's ~60px more to scroll that way, so the fade thins out as you reach an end.
      aim(Math.min(1, el.scrollLeft / 60), max <= 1 ? 0 : Math.min(1, (max - el.scrollLeft) / 60));
      // scrollend fires when supported; the timer covers browsers without it and trackpad momentum gaps.
      clearTimeout(idle);
      idle = setTimeout(settle, IDLE_MS);
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("scrollend", settle);
    return () => {
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("scrollend", settle);
      cancelAnimationFrame(frame);
      clearTimeout(idle);
    };
  }, []);

  // Each side fades over FADE scaled by its strength; at 0 (at rest) the edge is fully opaque.
  const mask = `linear-gradient(to right, transparent 0, #000 calc(${FADE} * var(--fade-l)), #000 calc(100% - ${FADE} * var(--fade-r)), transparent 100%)`;

  return (
    <div
      ref={ref}
      tabIndex={0}
      aria-label="Screenshots, scroll sideways for more"
      className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:thin] [--fade-l:0] [--fade-r:0] focus-visible:outline-offset-4"
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      {screenshots.map((s, i) => (
        <figure key={s.src} className="w-[85%] shrink-0 snap-center sm:w-[70%] lg:w-[60%]">
          {/* The radius is a share of the image's own width/height, so it matches screenshots that come with
              rounded corners (device mockups) at every size, and rounds square ones to the same curve. */}
          <Image
            src={s.src}
            alt={s.alt}
            width={s.width ?? 1385}
            height={s.height ?? 940}
            priority={i === 0}
            sizes="(min-width: 1024px) 700px, 85vw"
            className="h-auto w-full rounded-[3.4%/6%] ring-1 ring-black/5"
          />
          <figcaption className="mt-2 text-center text-sm text-gray-500">{s.alt}</figcaption>
        </figure>
      ))}
    </div>
  );
}
