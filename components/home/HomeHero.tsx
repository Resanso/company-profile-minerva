"use client";

import { useRef } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Activity, Boxes, BrainCircuit, UserCheck, type LucideIcon } from "lucide-react";
import type { Content } from "@/data/content";
import { Action } from "@/components/ui/action";
import { BlurWords, EASE_OUT, LiveDot, useAutoStep } from "@/components/motion";
import { cn } from "@/lib/utils";

const STEP_MS = 3200;
const ICONS: LucideIcon[] = [Activity, Boxes, BrainCircuit, UserCheck];
const SIGNAL = "#2dd4bf";
const ALERT = "#ef5350";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: EASE_OUT, delay },
});

/**
 * Home hero (chosen direction "B"): IntegrateX footage under a deep overlay, the tagline, and a live
 * pipeline panel on the right. MINERVA's four layers light up in turn along a
 * rail carrying a data pulse; the active layer opens a small animated visual
 * of what it does — sensor traces, the twin drawing itself, an anomaly being
 * flagged, the operator closing the loop.
 */
export function HomeHero({ t }: { t: Content["ui"]["home"]["hero"] }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  const [active, setActive] = useAutoStep(t.layers.length, STEP_MS, inView);

  return (
    <section id="home" ref={ref} data-analytics-area="hero" className="relative isolate overflow-hidden bg-deep text-white">
      {/* Real footage from the IntegrateX trial, slowly pushing in. */}
      <motion.img
        aria-hidden
        src={t.image.src}
        alt=""
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: EASE_OUT }}
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-deep via-deep/85 to-deep/45" />

      <div className="mx-auto grid min-h-[44rem] w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-[1.15fr_1fr] lg:px-10">
        <div>
          <motion.p {...rise(0)} className="type-eyebrow text-accent-on-deep">
            {t.eyebrow}
          </motion.p>
          <h1 className="mt-6 font-orbitron text-[clamp(2.25rem,4.4vw,3.5rem)] font-medium leading-[1.1] text-white">
            <BlurWords text={`${t.titleStrong} ${t.titleMuted}`} />
          </h1>
          <motion.p {...rise(0.4)} className="type-lead mt-8 max-w-xl text-white/75">
            {t.lead}
          </motion.p>
          <motion.div {...rise(0.5)} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Action href={t.primary.href} variant="accent">
              {t.primary.label}
            </Action>
            <Action href={t.secondary.href} variant="onDeep">
              {t.secondary.label}
            </Action>
          </motion.div>
        </div>

        {/* ── Live pipeline panel ─────────────────────────────────── */}
        <motion.div
          {...rise(0.6)}
          className="hidden border border-white/15 bg-[#070b12]/80 backdrop-blur-md lg:block"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
            <p className="font-mono text-xs uppercase tracking-wider text-white/60">{t.panelLabel}</p>
            <span className="flex items-center gap-2 font-mono text-xs text-[#2dd4bf]">
              <LiveDot /> MINERVA
            </span>
          </div>

          <ol className="relative px-5 py-4">
            {/* Rail with a travelling data pulse */}
            <span aria-hidden className="absolute bottom-8 left-[2.15rem] top-8 w-px overflow-hidden bg-white/15">
              <motion.span
                className="absolute left-0 h-10 w-px bg-gradient-to-b from-transparent via-[#2dd4bf] to-transparent"
                animate={{ top: ["-10%", "100%"] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
              />
            </span>

            {t.layers.map((layer, i) => {
              const Icon = ICONS[i];
              const isActive = i === active;
              const done = i < active;
              return (
                <li key={layer.title} className="relative">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-current={isActive ? "step" : undefined}
                    className="flex w-full items-start gap-4 py-2.5 text-left"
                  >
                    <motion.span
                      className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center border"
                      animate={{
                        borderColor: isActive ? SIGNAL : done ? "rgba(45,212,191,0.45)" : "rgba(255,255,255,0.2)",
                        backgroundColor: isActive ? "rgba(45,212,191,0.15)" : "rgba(7,11,18,1)",
                        color: isActive || done ? SIGNAL : "rgba(255,255,255,0.5)",
                      }}
                      transition={{ duration: 0.35 }}
                    >
                      <Icon className="h-4 w-4" />
                      {isActive && (
                        <span className="absolute inset-0 animate-ping border border-[#2dd4bf] opacity-30 motion-reduce:hidden" />
                      )}
                    </motion.span>
                    <span className="min-w-0 flex-1 pt-1">
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-xs text-white/40">0{i + 1}</span>
                        <span className={cn("text-[0.9375rem] transition-colors", isActive ? "text-white" : "text-white/70")}>
                          {layer.title}
                        </span>
                      </span>
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.span
                            className="block overflow-hidden"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: EASE_OUT }}
                          >
                            <span className="mt-1.5 block text-sm leading-relaxed text-white/60">{layer.description}</span>
                            <span className="mt-3 block h-20 border border-white/10 bg-black/30">
                              <LayerVisual index={i} />
                            </span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Progress for the current layer */}
          <div className="h-0.5 bg-white/10">
            <motion.div
              key={active}
              className="h-full origin-left bg-[#2dd4bf]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: inView ? 1 : 0 }}
              transition={{ duration: STEP_MS / 1000, ease: "linear" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/** The small animated visual inside the active layer. Illustrative, no data values. */
function LayerVisual({ index }: { index: number }) {
  if (index === 0) {
    // Three sensor traces scrolling left — temperature, current, vibration.
    const wave = (amp: number, freq: number, phase: number, y: number) =>
      Array.from({ length: 41 }, (_, i) => `${i * 10},${(y + Math.sin(i * freq + phase) * amp).toFixed(1)}`).join(" ");
    return (
      <svg viewBox="0 0 200 80" preserveAspectRatio="none" className="h-full w-full">
        {[
          { amp: 6, freq: 0.5, phase: 0, y: 20, o: 1 },
          { amp: 4, freq: 0.9, phase: 1, y: 42, o: 0.7 },
          { amp: 8, freq: 0.3, phase: 2, y: 62, o: 0.5 },
        ].map((w, i) => (
          <motion.polyline
            key={i}
            points={wave(w.amp, w.freq, w.phase, w.y)}
            fill="none"
            stroke={SIGNAL}
            strokeOpacity={w.o}
            strokeWidth={1.2}
            vectorEffect="non-scaling-stroke"
            animate={{ x: [0, -200] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          />
        ))}
      </svg>
    );
  }
  if (index === 1) {
    // Wireframe twin drawing itself: three iso blocks.
    const block = (x: number, y: number, w: number, h: number) =>
      `M${x},${y} l${w},${-w / 2} l${w},${w / 2} l${-w},${w / 2} z M${x},${y} v${h} l${w},${w / 2} v${-h} M${x + w},${y + w / 2 + h} l${w},${-w / 2} v${-h}`;
    return (
      <svg viewBox="0 0 200 80" className="h-full w-full">
        {[
          [40, 34, 22, 18],
          [92, 28, 26, 24],
          [148, 38, 18, 14],
        ].map(([x, y, w, h], i) => (
          <motion.path
            key={i}
            d={block(x - w, y, w, h)}
            fill="none"
            stroke={SIGNAL}
            strokeWidth={1}
            strokeDasharray="3 2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: i * 0.3, ease: EASE_OUT }}
          />
        ))}
      </svg>
    );
  }
  if (index === 2) {
    // Bars of asset health; one turns into a flagged anomaly.
    const bars = [44, 56, 38, 62, 30, 50, 47];
    return (
      <svg viewBox="0 0 200 80" className="h-full w-full">
        {bars.map((h, i) => {
          const flagged = i === 4;
          return (
            <motion.rect
              key={i}
              x={14 + i * 26}
              width={14}
              initial={{ height: 0, y: 72 }}
              animate={{ height: h, y: 72 - h, fill: flagged ? [SIGNAL, ALERT] : SIGNAL }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: EASE_OUT, fill: { delay: 1, duration: 0.3 } }}
              fillOpacity={flagged ? 0.9 : 0.35}
            />
          );
        })}
        <motion.circle
          cx={14 + 4 * 26 + 7}
          cy={72 - 30 - 8}
          r={4}
          fill="none"
          stroke={ALERT}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: [1, 1.8], opacity: [0.9, 0] }}
          transition={{ duration: 1.2, delay: 1, repeat: Infinity }}
        />
      </svg>
    );
  }
  // Operator: the flagged item checked off — the loop closes.
  return (
    <svg viewBox="0 0 200 80" className="h-full w-full">
      <motion.circle
        cx={100}
        cy={40}
        r={20}
        fill="none"
        stroke={SIGNAL}
        strokeWidth={1.2}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, ease: EASE_OUT }}
      />
      <motion.path
        d="M90,40 l7,7 l14,-15"
        fill="none"
        stroke={SIGNAL}
        strokeWidth={2}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, delay: 0.7, ease: EASE_OUT }}
      />
      {[0, 1].map((i) => (
        <motion.circle
          key={i}
          cx={100}
          cy={40}
          r={20}
          fill="none"
          stroke={SIGNAL}
          initial={{ scale: 1, opacity: 0 }}
          animate={{ scale: [1, 2.2], opacity: [0.5, 0] }}
          transition={{ duration: 1.6, delay: 1.2 + i * 0.8, repeat: Infinity }}
          style={{ transformOrigin: "100px 40px" }}
        />
      ))}
    </svg>
  );
}
