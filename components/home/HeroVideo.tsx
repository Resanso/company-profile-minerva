"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

type Cut = "none" | "landscape" | "portrait";

const REDUCED = "(prefers-reduced-motion: reduce)";
const PORTRAIT = "(max-width: 767px) and (orientation: portrait)";

/** Which cut to load. Poster only under reduced motion, data saver or a 2G link. */
function pickCut(): Cut {
  const link = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (matchMedia(REDUCED).matches || link?.saveData || /2g/.test(link?.effectiveType ?? "")) return "none";
  return matchMedia(PORTRAIT).matches ? "portrait" : "landscape";
}

function subscribe(onChange: () => void) {
  const queries = [matchMedia(REDUCED), matchMedia(PORTRAIT)];
  queries.forEach((q) => q.addEventListener("change", onChange));
  return () => queries.forEach((q) => q.removeEventListener("change", onChange));
}

/**
 * Hero film: the poster ships in the HTML (it is the LCP image) and is the
 * first frame of the loop; the video is added after hydration, only one cut
 * is ever requested, and it fades in once it is really playing. If autoplay
 * is refused or the file fails, the poster simply stays. Paused off screen
 * and by the visitor's own pause button.
 */
export function HeroVideo({ labels }: { labels: { pause: string; play: string } }) {
  const cut = useSyncExternalStore<Cut>(subscribe, pickCut, () => "none");
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState<Cut>("none");

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true; // React sets the property late; autoplay needs it now.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !stopped.current) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [cut]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <>
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-deep">
        <picture>
          <source media={PORTRAIT} srcSet="/video/hero-poster-portrait.webp" width={828} height={1471} />
          <img
            src="/video/hero-poster.webp"
            alt=""
            width={1920}
            height={1080}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[56%_center]"
          />
        </picture>
        {cut !== "none" && (
          <video
            key={cut}
            ref={ref}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            tabIndex={-1}
            onPlaying={() => {
              setPlaying(true);
              setStarted(cut);
            }}
            onPause={() => setPlaying(false)}
            className={cn(
              "absolute inset-0 h-full w-full object-cover object-[56%_center] transition-opacity duration-700",
              started === cut ? "opacity-100" : "opacity-0",
            )}
          >
            {cut === "portrait" ? (
              <source src="/video/hero-portrait.mp4" type="video/mp4" />
            ) : (
              <>
                <source src="/video/hero.webm" type="video/webm" />
                <source src="/video/hero.mp4" type="video/mp4" />
              </>
            )}
          </video>
        )}
        {/* Scrim: an even tint, then more weight where the text sits. */}
        <div className="absolute inset-0 bg-deep/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/35 to-deep/40" />
      </div>

      {started === cut && cut !== "none" && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? labels.pause : labels.play}
          className="absolute bottom-3 right-3 z-10 grid h-10 w-10 place-items-center text-white/80 transition-colors hover:text-white focus-visible:outline-white lg:right-[max(1.75rem,calc((100vw-90rem)/2+1.75rem))]"
        >
          {playing ? <Pause aria-hidden strokeWidth={1.5} className="h-4 w-4" /> : <Play aria-hidden strokeWidth={1.5} className="h-4 w-4" />}
        </button>
      )}
    </>
  );
}
