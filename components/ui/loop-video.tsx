"use client";

import { useEffect, useRef } from "react";
import { useInView } from "motion/react";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

/**
 * A short, silent field clip that loops while on screen. Under reduced
 * motion it stays on its poster frame. Decorative: the caption beside it
 * carries the meaning.
 */
export function LoopVideo({
  src,
  webm,
  poster,
  className,
}: {
  src: string;
  webm?: string;
  poster: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (inView && !reduced) v.play().catch(() => {});
    else v.pause();
  }, [inView, reduced]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      aria-hidden
      className={cn("h-full w-full object-cover", className)}
    >
      {webm && <source src={webm} type="video/webm" />}
      <source src={src} type="video/mp4" />
    </video>
  );
}
