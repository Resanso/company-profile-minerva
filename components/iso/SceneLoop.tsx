"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";
import type { Content } from "@/data/content";
import { HeroScene, industryScenes, projectScenes } from "@/components/iso/scenes";
import { ISO_PALETTES, IsoPaletteProvider } from "@/components/iso/primitives";
import { EASE_OUT } from "@/components/motion";
import { cn } from "@/lib/utils";

/**
 * Plays a scene's chapters on a loop while it is on screen — used where a
 * scene is an illustration (cards, industry heroes) rather than a guided
 * walkthrough. Server components pick the scene by id; the component
 * itself can't cross the server/client boundary.
 *
 * `theme="light"` draws the scene as an engineering drawing (navy line on
 * white, signal blue, red only for the alert). `captions` adds a strip under
 * the drawing that names the current chapter, with one segment per chapter
 * filling in time with the loop.
 */
export function SceneLoop({
  kind,
  id,
  steps,
  iso,
  interval = 3200,
  theme = "dark",
  captions,
  className,
  sceneClassName,
}: {
  /** "chain" is the 7-stage industrial intelligence chain (no id needed). */
  kind: "project" | "industry" | "chain";
  id: string;
  steps: number;
  iso: Content["ui"]["iso"];
  interval?: number;
  theme?: "dark" | "light";
  captions?: readonly string[];
  className?: string;
  /** Sizing for the drawing itself when captions are shown. */
  sceneClassName?: string;
}) {
  const [step, setStep] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const Scene = kind === "chain" ? HeroScene : (kind === "project" ? projectScenes : industryScenes)[id];
  const running = inView && !reduced;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setStep((s) => (s + 1) % steps), interval);
    return () => clearTimeout(timer);
  }, [running, step, steps, interval]);

  if (!Scene) return null;
  const shown = reduced ? steps - 1 : step;
  const light = theme === "light";

  const drawing = (
    <IsoPaletteProvider value={ISO_PALETTES[theme]}>
      <Scene step={shown} t={iso} label={iso.sceneLabel} />
    </IsoPaletteProvider>
  );

  if (!captions) {
    return (
      <div ref={ref} className={className}>
        {drawing}
      </div>
    );
  }

  return (
    <div ref={ref} className={cn("flex flex-col", className)}>
      <div className={cn("min-h-0 flex-1", sceneClassName)}>{drawing}</div>
      <div className={cn("border-t px-4 pb-3 pt-2.5", light ? "border-line" : "border-white/10")}>
        <div className="flex gap-1" aria-hidden>
          {Array.from({ length: steps }, (_, i) => (
            <span key={i} className={cn("h-0.5 flex-1 overflow-hidden", light ? "bg-line" : "bg-white/15")}>
              <motion.span
                key={i === shown ? `run-${step}` : "idle"}
                className={cn("block h-full origin-left", light ? "bg-signal" : "bg-teal")}
                initial={{ scaleX: i < shown ? 1 : 0 }}
                animate={{ scaleX: i < shown || reduced ? 1 : i === shown && running ? 1 : 0 }}
                transition={i === shown && running ? { duration: interval / 1000, ease: "linear" } : { duration: 0 }}
              />
            </span>
          ))}
        </div>
        <div className="mt-2 h-6 overflow-hidden" aria-live="off">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={shown}
              className={cn("flex h-6 items-center gap-3 truncate text-xs", light ? "text-ink-strong" : "text-on-deep")}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
            >
              <span className={cn("shrink-0 font-mono text-[0.6875rem] tabular-nums", light ? "text-signal" : "text-teal")}>
                {String(shown + 1).padStart(2, "0")}/{String(steps).padStart(2, "0")}
              </span>
              <span className="truncate">{captions[shown]}</span>
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
