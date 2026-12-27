"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";
import { useAutoStep } from "@/components/motion";

/** Real screens per application, in the order of its `steps` captions. */
const SCREENS = {
  argus: [
    { src: "/minerva/argus-live.webp" },
    { src: "/minerva/argus-zone.webp" },
    { src: "/minerva/argus-alerts.webp" },
    { src: "/minerva/argus-alert-detail.webp" },
    { src: "/minerva/argus-recording.webp" },
    { src: "/minerva/argus-cabin.webp" },
  ],
  flux: [
    { src: "/minerva/flux-twin.webp" },
    { src: "/minerva/flux-sim.webp" },
    { src: "/minerva/flux-pm2.webp" },
    { src: "/minerva/flux-ai.webp" },
  ],
} as const;

const STEP_MS = 4200;

/**
 * An application's real screens, cross-fading one by one while the panel is
 * on screen. Screens are shown whole, never cropped, with a progress strip
 * (click to jump) and the caption for each screen. ARGUS opens on its
 * live view with simulated data, then screens from the field test; FLUX shows its anonymised screens.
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
        <span className="truncate font-mono text-[0.6875rem] uppercase tracking-wider text-teal">{status}</span>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden bg-black">
        {screens.slice(0, count).map((s, i) => (
          <motion.img
            key={s.src}
            src={s.src}
            alt={steps[i]}
            aria-hidden={i !== step}
            loading={i === 0 ? "eager" : "lazy"}
            className="absolute inset-0 h-full w-full object-contain"
            initial={false}
            animate={{ opacity: i === step ? 1 : 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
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
              className="relative h-6 flex-1 before:absolute before:inset-x-0 before:-inset-y-2.5"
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
