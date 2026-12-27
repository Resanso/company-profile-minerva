"use client";

import { useEffect, useRef } from "react";
import { useInView } from "motion/react";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";

/**
 * Project film player. Browsers only autoplay muted video, so the film
 * starts muted and loops while it is on screen, and pauses when scrolled
 * away; the controls stay so the visitor can unmute or scrub. Nothing
 * downloads until the player first comes into view. Under reduced motion it
 * waits on its poster for a click.
 */
export function FilmPlayer({
  src,
  poster,
  label,
  subtitles,
}: {
  src: string;
  poster: string;
  label: string;
  subtitles?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v || reduced) return;
    if (inView) v.play().catch(() => {});
    else v.pause();
  }, [inView, reduced]);

  return (
    <video
      ref={ref}
      muted
      loop
      controls
      playsInline
      preload="none"
      poster={poster}
      aria-label={label}
      className="h-full w-full"
    >
      <source src={src} type="video/mp4" />
      {subtitles && <track kind="subtitles" src={subtitles} srcLang="id" label="Bahasa Indonesia" default />}
    </video>
  );
}
