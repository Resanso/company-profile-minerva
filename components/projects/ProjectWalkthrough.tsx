"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";
import type { PipelineStep } from "@/data/en/projects";
import type { Content } from "@/data/content";
import { projectScenes } from "@/components/iso/scenes";
import { MaskWords, EASE_OUT } from "@/components/motion";
import { cn } from "@/lib/utils";

const STEP_MS = 4500;

/**
 * Step-by-step walkthrough of how a project works, after the chapter demo on
 * hire.ada4career.com: a numbered step list on the left with a sliding
 * indicator and a "02 / 06" counter; on the right the project's isometric
 * scene (components/iso) plays the current step. It advances on its own while in
 * view, pauses on hover or focus, and any step can be selected directly.
 * With reduced motion it never auto-advances.
 */
export function ProjectWalkthrough({
  slug,
  steps,
  label,
  iso,
  className,
}: {
  slug: string;
  steps: PipelineStep[];
  label: string;
  iso: Content["ui"]["iso"];
  className?: string;
}) {
  const Scene = projectScenes[slug];
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px -20% 0px" });
  const reduced = useReducedMotion();
  const running = inView && !paused && !reduced;
  const step = steps[active];

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % steps.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [running, active, steps.length]);

  return (
    <div
      ref={ref}
      className={cn("grid grid-cols-1 border border-line bg-line lg:grid-cols-[minmax(0,22rem)_1fr]", className)}
      style={{ gap: 1 }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Step list */}
      <div className="flex flex-col bg-surface">
        <ol aria-label={label} className="py-6">
          {steps.map((s, i) => {
            const isActive = i === active;
            return (
              <li key={s.step} className="relative">
                {isActive && (
                  <motion.span
                    layoutId={`walk-${label}`}
                    aria-hidden
                    className="absolute inset-y-1 left-0 w-0.5 bg-accent"
                    transition={{ duration: 0.35, ease: EASE_OUT }}
                  />
                )}
                <button
                  type="button"
                  aria-current={isActive ? "step" : undefined}
                  onClick={() => setActive(i)}
                  className="flex w-full items-baseline gap-4 px-8 py-3 text-left"
                >
                  <span
                    className={cn(
                      "font-mono text-xs transition-colors",
                      isActive ? "text-accent" : "text-ink-subtle",
                    )}
                  >
                    {s.step}
                  </span>
                  <span
                    className={cn(
                      "text-lg transition-colors duration-300",
                      isActive ? "text-ink-strong" : "text-ink-subtle hover:text-ink-muted",
                    )}
                  >
                    {s.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <div className="mt-auto border-t border-line px-8 py-5">
          <p className="font-mono text-sm text-ink-subtle">
            {step.step} / {String(steps.length).padStart(2, "0")}
          </p>
          {/* Progress of the current step — resets on every change. */}
          <div className="mt-3 h-px w-full bg-line">
            <motion.div
              key={`${active}-${running}`}
              className="h-px origin-left bg-accent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: running ? 1 : 0 }}
              transition={{ duration: running ? STEP_MS / 1000 : 0, ease: "linear" }}
            />
          </div>
        </div>
      </div>

      {/* Stage: the project's isometric scene, synced to the current step. */}
      <div className="relative flex flex-col bg-deep">
        <div className="aspect-[16/9] w-full">
          {Scene ? (
            <Scene step={active} t={iso} label={iso.sceneLabel} />
          ) : null}
        </div>

        <div className="mt-auto border-t border-line-on-deep px-6 py-6 md:px-10" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
            >
              <p className="type-eyebrow text-accent-on-deep">
                {step.step} — {step.label}
              </p>
              <p className="mt-3 max-w-2xl text-lg font-light leading-snug text-on-deep">
                <MaskWords text={step.description} />
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
