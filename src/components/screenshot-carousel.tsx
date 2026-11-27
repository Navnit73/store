"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Screenshot } from "@/lib/content";

/** Width of the edge fade at full strength. */
const FADE = "clamp(1.5rem, 5vw, 4rem)";
/** How long after the last scroll event the strip counts as stopped. */
const IDLE_MS = 180;

/**
 * Horizontal, snap-scrolling screenshot strip with keyboard and button navigation. While scrolling, each edge with
 * more content beyond it fades via RAF-eased CSS variables; once scrolling stops the fade eases back out.
 */
export function ScreenshotCarousel({ screenshots }: { screenshots: Screenshot[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
    const updateActive = () => {
      const slides = Array.from(el.children) as HTMLElement[];
      if (!slides.length) return;
      const center = el.scrollLeft + el.clientWidth / 2;
      let closest = 0;
      let minDistance = Infinity;
      for (let i = 0; i < slides.length; i++) {
        const slideCenter = slides[i].offsetLeft + slides[i].offsetWidth / 2;
        const distance = Math.abs(slideCenter - center);
        if (distance < minDistance) {
          minDistance = distance;
          closest = i;
        }
      }
      setActive((prev) => (prev === closest ? prev : closest));
    };
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      aim(Math.min(1, el.scrollLeft / 60), max <= 1 ? 0 : Math.min(1, (max - el.scrollLeft) / 60));
      updateActive();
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

  const scrollToSlide = (index: number) => {
    const el = ref.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(screenshots.length - 1, index));
    const slide = el.children[clamped] as HTMLElement | undefined;
    if (!slide) return;
    const left = slide.offsetLeft - (el.clientWidth - slide.offsetWidth) / 2;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: Math.max(0, left), behavior: reduceMotion ? "auto" : "smooth" });
    setActive(clamped);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollToSlide(active + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToSlide(active - 1);
    }
  };

  // Each side fades over FADE scaled by its strength; at 0 (at rest) the edge is fully opaque.
  const mask = `linear-gradient(to right, transparent 0, #000 calc(${FADE} * var(--fade-l)), #000 calc(100% - ${FADE} * var(--fade-r)), transparent 100%)`;
  const multiple = screenshots.length > 1;

  return (
    <div>
      <div
        ref={ref}
        tabIndex={0}
        onKeyDown={multiple ? onKeyDown : undefined}
        aria-label={multiple ? "Screenshots, use arrow keys or scroll sideways for more" : "App screenshot"}
        className={`flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:thin] [--fade-l:0] [--fade-r:0] focus-visible:outline-offset-4 ${
          !multiple ? "justify-center" : ""
        }`}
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
              preload={i === 0}
              sizes="(min-width: 1024px) 700px, 85vw"
              className="h-auto w-full rounded-[3.4%/6%] ring-1 ring-black/5"
            />
            <figcaption className="mt-2.5 text-center text-sm text-gray-600">{s.alt}</figcaption>
          </figure>
        ))}
      </div>

      {multiple && (
        <div className="mt-3 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => scrollToSlide(active - 1)}
            disabled={active === 0}
            aria-label="Previous screenshot"
            className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-white text-gray-700 ring-1 ring-gray-200 transition-colors hover:bg-lime-600 hover:text-white hover:ring-lime-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-gray-700 disabled:hover:ring-gray-200"
          >
            <ChevronLeft className="size-4" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Choose a screenshot">
            {screenshots.map((s, i) => (
              <button
                key={s.src}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Show screenshot ${i + 1} of ${screenshots.length}: ${s.alt}`}
                onClick={() => scrollToSlide(i)}
                className={`h-2 cursor-pointer rounded-full transition-all ${
                  i === active ? "w-6 bg-lime-600" : "w-2 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToSlide(active + 1)}
            disabled={active === screenshots.length - 1}
            aria-label="Next screenshot"
            className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-white text-gray-700 ring-1 ring-gray-200 transition-colors hover:bg-lime-600 hover:text-white hover:ring-lime-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-gray-700 disabled:hover:ring-gray-200"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
}
