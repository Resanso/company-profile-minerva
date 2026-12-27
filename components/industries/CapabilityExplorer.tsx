"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useInView } from "motion/react";
import { CapabilityFigure } from "@/components/industries/CapabilityFigure";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";
import type { CapabilityVisual, IndustryApproach } from "@/data/en/industries";
import { cn } from "@/lib/utils";

/** The problem holds the stage first, then the capability answers it (ms). */
const PROBLEM = 2400;
const ANSWER = 6600;

/** Plays one figure: problem, then answer. Remount (key) to replay. */
function Stage({ visual, running, labels, className }: { visual: CapabilityVisual; running: boolean; labels: [string, string]; className?: string }) {
  const reduced = useReducedMotion();
  const [answered, setAnswered] = useState(false);
  const on = reduced || answered;

  useEffect(() => {
    if (!running || answered) return;
    const timer = setTimeout(() => setAnswered(true), PROBLEM);
    return () => clearTimeout(timer);
  }, [running, answered]);

  return (
    <div aria-hidden data-running={running} className={cn("signal-stage bg-deep p-5 lg:p-8", className)}>
      <p className="type-eyebrow flex flex-wrap gap-x-6 gap-y-2">
        {labels.map((text, i) => {
          const active = on === (i === 1);
          return (
            <span
              key={text}
              className={cn(
                "flex items-center gap-2 transition-colors duration-500",
                active ? (i ? "text-accent-on-deep" : "text-on-deep") : "text-on-deep-muted/50",
              )}
            >
              <span className={cn("h-1.5 w-1.5 border border-current", active && "bg-current")} />
              {text}
            </span>
          );
        })}
      </p>
      <CapabilityFigure visual={visual} on={on} className="mt-4 lg:mt-6" />
    </div>
  );
}

/**
 * "From operational problem to platform capability": the problems as a list,
 * the open one played out beside it (inside the item below lg). Moves on by
 * itself while on screen until the visitor picks one; never under reduced
 * motion.
 */
export function CapabilityExplorer({
  approach,
  visuals,
  labels,
}: {
  approach: IndustryApproach[];
  visuals: CapabilityVisual[];
  labels: { problem: string };
}) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(0);
  const [picked, setPicked] = useState(false);
  const auto = inView && !picked && !reduced;

  useEffect(() => {
    if (!auto) return;
    const timer = setTimeout(() => setOpen((o) => (o + 1) % approach.length), PROBLEM + ANSWER);
    return () => clearTimeout(timer);
  }, [auto, open, approach.length]);

  const stage = (i: number, className: string) => (
    <Stage key={i} visual={visuals[i]} running={inView} labels={[labels.problem, approach[i].capability]} className={className} />
  );

  return (
    <div ref={ref} className="mt-14 grid grid-cols-1 gap-x-14 md:mt-20 lg:grid-cols-[5fr_7fr] lg:items-start xl:gap-x-20">
      <ol className="border-b border-line-strong">
        {approach.map((row, i) => {
          const active = i === open;
          return (
            <li key={row.capability} className="relative border-t border-line-strong">
              {/* Time left on this one. */}
              {active && auto && (
                <span
                  aria-hidden
                  className="step-progress absolute -top-px left-0 h-px w-full origin-left bg-accent"
                  style={{ animationDuration: `${PROBLEM + ANSWER}ms` }}
                />
              )}
              <h3>
                <button
                  type="button"
                  aria-expanded={active}
                  aria-controls={`${id}-${i}`}
                  onClick={() => {
                    setPicked(true);
                    setOpen(i);
                  }}
                  className={cn(
                    "type-item flex w-full items-baseline py-5 text-left transition-colors duration-300",
                    active ? "text-ink-strong" : "text-ink-muted hover:text-ink-strong",
                  )}
                >
                  <span aria-hidden className={cn("type-eyebrow w-10 shrink-0", active ? "text-accent" : "text-ink-subtle")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {row.problem}
                </button>
              </h3>
              <div
                id={`${id}-${i}`}
                inert={!active}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-500 ease-out",
                  active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="overflow-hidden">
                  <div className="pb-7 lg:pl-10">
                    <p className="type-eyebrow text-accent">{row.capability}</p>
                    <p className="mt-3 max-w-md leading-relaxed text-ink">{row.how}</p>
                    {active && stage(i, "mt-6 lg:hidden")}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      {stage(open, "hidden lg:block")}
    </div>
  );
}
