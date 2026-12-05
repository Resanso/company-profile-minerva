"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useAutoStep } from "@/components/motion";
import { cn } from "@/lib/utils";

/** Real screens per application, in the order of its `steps` captions. */
const SCREENS = {
  argus: [
    { src: "/minerva/argus-map.webp", pos: "object-left-top" },
    { src: "/minerva/argus-zone.webp", pos: "object-center" },
    { src: "/minerva/argus-alerts.webp", pos: "object-left-top" },
    { src: "/minerva/argus-alert-detail.webp", pos: "object-left-top" },
    { src: "/minerva/argus-recording.webp", pos: "object-center" },
    { src: "/minerva/argus-cabin.webp", pos: "object-center" },
  ],
  flux: [
    { src: "/minerva/flux-twin.webp", pos: "object-center" },
    { src: "/minerva/flux-sim.webp", pos: "object-center" },
    { src: "/minerva/flux-pm2.webp", pos: "object-top" },
    { src: "/minerva/flux-ai.webp", pos: "object-top" },
  ],
} as const;

const STEP_MS = 4200;

/**
 * An application's real screens, cross-fading one by one while the panel is
 * on screen, with a slow settle on the active image, a progress strip
 * (click to jump) and the caption for each screen. ARGUS shows the live
 * system from IntegrateX UC-2; FLUX shows its anonymised screens.
 * Under reduced motion it stays on the chosen screen.
 */
export function AppScreens({
  app,
  label,
  status,
  steps,
}: {
  app: keyof typeof SCREENS;
  label: string;
  status: string;
  steps: readonly string[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const screens = SCREENS[app];
  const count = Math.min(screens.length, steps.length);
  const [step, setStep] = useAutoStep(count, STEP_MS, inView);

  return (
    <div ref={ref} className="flex flex-col overflow-hidden bg-minerva-navy text-[#cbd5e1]">
      <div className="flex h-9 shrink-0 items-center gap-2.5 border-b border-white/10 px-3">
        <span className="font-minerva text-[0.8125rem] tracking-wider text-white">{label}</span>
        <span className="truncate font-mono text-[0.625rem] uppercase tracking-wider text-teal">{status}</span>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden bg-black">
        {screens.slice(0, count).map((s, i) => (
          <motion.img
            key={s.src}
            src={s.src}
            alt={steps[i]}
            aria-hidden={i !== step}
            loading={i === 0 ? "eager" : "lazy"}
            className={cn("absolute inset-0 h-full w-full object-cover", s.pos)}
            initial={false}
            animate={{
              opacity: i === step ? 1 : 0,
              scale: i === step && !reduced ? 1 : 1.04,
            }}
            transition={{
              opacity: { duration: 0.7, ease: "easeOut" },
              scale: { duration: i === step ? STEP_MS / 1000 + 0.7 : 0.7, ease: "linear" },
            }}
          />
        ))}
      </div>

      <div className="h-[52px] shrink-0 border-t border-white/10 px-3">
        <div className="flex gap-1">
          {steps.slice(0, count).map((s, i) => (
            <button
              key={s}
              type="button"
              aria-label={s}
              aria-current={i === step ? "step" : undefined}
              onClick={() => setStep(i)}
              className="relative h-6 flex-1"
            >
              <span className="absolute inset-x-0 top-2.5 h-0.5 overflow-hidden bg-white/15">
                <motion.span
                  key={i === step ? `on-${step}` : "off"}
                  className="block h-full origin-left bg-teal"
                  initial={{ scaleX: i < step ? 1 : 0 }}
                  animate={{ scaleX: i <= step ? 1 : 0 }}
                  transition={{ duration: i === step && !reduced ? STEP_MS / 1000 : 0, ease: "linear" }}
                />
              </span>
            </button>
          ))}
        </div>
        <div className="-mt-1 grid">
          {steps.slice(0, count).map((s, i) => (
            <motion.p
              key={s}
              aria-hidden={i !== step}
              className="col-start-1 row-start-1 flex items-center gap-2.5 text-xs text-white"
              initial={false}
              animate={{ opacity: i === step ? 1 : 0 }}
              transition={{ duration: 0.3, delay: i === step ? 0.1 : 0 }}
            >
              <span className="shrink-0 font-mono text-[0.6875rem] tabular-nums text-teal">
                {String(i + 1).padStart(2, "0")}/{String(count).padStart(2, "0")}
              </span>
              <span className="truncate">{s}</span>
            </motion.p>
          ))}
        </div>
      </div>
    </div>
  );
}
