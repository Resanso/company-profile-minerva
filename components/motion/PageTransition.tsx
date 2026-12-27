"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { FutureTechMark } from "@/components/brand/FutureTechMark";

const COVER = 420;
const REVEAL = 560;
const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";
/** Uncover anyway if the new page has not arrived by then. */
const GIVE_UP = 6000;

const at = (x: number) => `translateX(${x}%) skewX(-6deg)`;

/** The internal page a click leads to, or null when the browser should handle it. */
function targetOf(e: MouseEvent): string | null {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  const a = (e.target as Element | null)?.closest?.("a");
  if (!a?.href || (a.target && a.target !== "_self") || a.hasAttribute("download")) return null;
  const url = new URL(a.href);
  if (url.origin !== location.origin || url.pathname === location.pathname || /\.\w+$/.test(url.pathname)) return null;
  // Switching language keeps the visitor on the same page (and remounts the root layout): no wipe.
  if (url.pathname.split("/")[1] !== location.pathname.split("/")[1]) return null;
  return url.pathname + url.search + url.hash;
}

/**
 * Wipe between pages: a slanted charcoal panel with teal edges crosses from the left, the page
 * changes while it covers the screen, and it leaves to the right. Catches
 * clicks on any internal link, so links need no wiring. Skipped for
 * reduced motion, back/forward, in-page anchors and the language toggle.
 * While covered, <html data-wipe> pauses the new page's opening animations
 * (globals.css) so they play as it is revealed.
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const reveal = useRef<(() => void) | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    let busy = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const finish = () => {
      clearTimeout(timer);
      reveal.current = null;
      busy = false;
      root.current?.style.setProperty("visibility", "hidden");
      html.style.scrollBehavior = "";
      delete html.dataset.wipe;
    };

    const onClick = (e: MouseEvent) => {
      const href = targetOf(e);
      if (!href || !root.current || !panel.current || !logo.current) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault(); // next/link then leaves the navigation to us
      if (busy) return;
      busy = true;

      const [p, l] = [panel.current, logo.current];
      router.prefetch(href);
      root.current.style.visibility = "visible";
      html.style.scrollBehavior = "auto"; // jump to the top unseen, don't glide

      l.animate({ opacity: [0, 1] }, { duration: 200, delay: COVER - 180, fill: "both" });
      const cover = p.animate({ transform: [at(-130), at(0)] }, { duration: COVER, easing: EASE, fill: "both" });
      cover.onfinish = () => {
        html.dataset.wipe = "";
        reveal.current = () => {
          reveal.current = null;
          clearTimeout(timer);
          l.animate({ opacity: [1, 0] }, { duration: 160, fill: "both" });
          const leave = p.animate({ transform: [at(0), at(130)] }, { duration: REVEAL, delay: 60, easing: EASE, fill: "both" });
          leave.onfinish = finish;
          // Let the headline start rising while the panel is still passing.
          timer = setTimeout(() => delete html.dataset.wipe, REVEAL * 0.45);
        };
        timer = setTimeout(() => reveal.current?.(), GIVE_UP);
        router.push(href);
      };
    };

    // Capture on window: runs before React's own handlers.
    window.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("click", onClick, true);
      finish();
    };
  }, [router]);

  // The new page is in place: uncover it.
  useEffect(() => {
    reveal.current?.();
  }, [pathname]);

  return (
    <div ref={root} aria-hidden className="invisible fixed inset-0 z-[90] overflow-hidden">
      <div ref={panel} className="absolute inset-y-0 -left-[20vw] w-[140vw] border-x-2 border-accent-on-deep bg-deep" style={{ transform: at(-130) }} />
      <div ref={logo} className="absolute inset-0 grid place-items-center opacity-0">
        <FutureTechMark onDark className="h-10 md:h-12" />
      </div>
    </div>
  );
}
