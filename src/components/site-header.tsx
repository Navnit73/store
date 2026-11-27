"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { brand } from "@/config/brand";
import { Logo } from "./icons";

// Ignore tiny scroll jitter (e.g. trackpad bounce) so the bar doesn't flicker.
const SCROLL_DELTA_PX = 6;

export function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hiddenPath, setHiddenPath] = useState<string | null>(null);
  const [openPath, setOpenPath] = useState<string | null>(null);

  const open = openPath === pathname;
  const scrollingDown = hiddenPath === pathname;

  // Hide when scrolling down, show again as soon as the user scrolls up.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (Math.abs(y - lastY) < SCROLL_DELTA_PX) return;
      setHiddenPath(y > lastY ? pathname : null);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Escape, clicking outside, or widening past the phone layout closes the mobile menu.
  useEffect(() => {
    if (!open) return;
    const close = () => setOpenPath(null);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) close();
    };
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => wide.matches && close();
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const solid = scrolled || open;
  const hidden = scrollingDown && scrolled && !open;
  const isDocsRoute = pathname === "/docs" || /^\/apps\/[^/]+\/docs(\/|$)/.test(pathname);
  const isActive = (href: string) => {
    if (href === "/docs") return isDocsRoute;
    if (href === "/apps") return !isDocsRoute && (pathname === "/apps" || pathname.startsWith("/apps/"));
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 px-5 pt-[max(0.75rem,env(safe-area-inset-top))] transition-transform duration-300 focus-within:translate-y-0 sm:px-8 sm:pt-[max(1.25rem,env(safe-area-inset-top))] lg:px-10 ${
        hidden ? "-translate-y-[120%]" : "translate-y-0"
      }`}
    >
      {/* Same 72rem column as every page. The pill bleeds out by its own padding, so the logo sits on the content edge. */}
      <div className="mx-auto max-w-6xl">
        <div
          className={`-mx-2 rounded-2xl border transition-[background-color,border-color,backdrop-filter] duration-300 sm:-mx-4 ${
            solid ? "border-gray-200/80 bg-white/80 backdrop-blur-xl backdrop-saturate-150" : "border-transparent"
          }`}
        >
          <div className="flex h-14 items-center justify-between gap-2 px-2 sm:h-16 sm:px-4">
            <Link href="/" className="flex min-w-0 items-center gap-2.5 font-semibold tracking-tight" onClick={() => setOpenPath(null)}>
              <Logo />
              <span className="truncate">{brand.name}</span>
            </Link>

            <nav aria-label="Main" className="flex shrink-0 items-center gap-1.5 text-sm md:gap-1">
              {brand.nav.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={isActive(href) ? "page" : undefined}
                  className="hidden rounded-lg px-3 py-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-black aria-[current=page]:font-medium aria-[current=page]:text-black md:block"
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/apps"
                className="ml-1 inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-lime-600 px-3.5 py-2 font-medium whitespace-nowrap text-white ring-1 ring-lime-700/30 transition-colors ring-inset hover:bg-lime-700 active:bg-lime-700 sm:px-4"
              >
                Get the apps
              </Link>
              <button
                type="button"
                onClick={() => setOpenPath(open ? null : pathname)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="flex size-11 cursor-pointer items-center justify-center rounded-xl text-black transition-colors hover:bg-gray-100 active:bg-gray-100 md:hidden"
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </nav>
          </div>

          {/* Phones and small tablets: grid-rows animates the menu open without measuring its height. */}
          <div
            id="mobile-menu"
            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden ${
              open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"
            }`}
            inert={!open}
          >
            <div className="overflow-hidden">
              <nav aria-label="Mobile" className="mx-3 border-t border-gray-100 pt-1 pb-3">
                {brand.nav.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setOpenPath(null)}
                    aria-current={isActive(href) ? "page" : undefined}
                    className="group flex items-center justify-between border-b border-gray-100 px-1 py-3.5 text-base font-medium text-gray-700 transition-colors last:border-0 hover:text-black active:text-lime-700 aria-[current=page]:text-lime-700"
                  >
                    {label}
                    <ArrowRight className="size-4 text-gray-400 transition-transform group-hover:translate-x-0.5 group-aria-[current=page]:text-lime-700" />
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
