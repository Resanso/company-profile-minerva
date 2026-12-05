"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import type { Content } from "@/data/content";
import { EASE_OUT, LiveDot, useAutoStep } from "@/components/motion";
import { cn } from "@/lib/utils";

/**
 * Illustrative motion panels for the two MINERVA applications. They draw the
 * product's behaviour, not its data: no values, generalised unit names, and
 * the MINERVA red/green only inside the product frame. Each loops through
 * four chapters while on screen and holds the last one under reduced motion.
 */

const STEP_MS = 3400;
const NAVY = "#0f1720";
const LINE = "#334155";
const MUTED = "#64748b";
const TEXT = "#cbd5e1";
const TEAL = "#0ed5c4";
const RED = "#e5534b";
const GREEN = "#58b368";

type Ui = Content["ui"]["minerva"];

/** Product frame: header with label and live dot, body, chapter strip. */
function LoopFrame({
  label,
  steps,
  step,
  running,
  onPick,
  children,
  right,
}: {
  label: string;
  steps: readonly string[];
  step: number;
  running: boolean;
  onPick: (i: number) => void;
  children: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex h-full flex-col bg-minerva-navy text-[#cbd5e1]">
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-2.5">
        <span className="font-mono text-[0.6875rem] uppercase tracking-wider text-white/60">{label}</span>
        {right ?? (
          <span className="flex items-center gap-2 font-mono text-[0.6875rem] text-teal">
            <LiveDot /> LIVE
          </span>
        )}
      </div>
      <div className="relative min-h-0 flex-1">{children}</div>
      <div className="border-t border-white/10 px-4 pb-3 pt-2.5">
        <div className="flex gap-1">
          {steps.map((s, i) => (
            <button
              key={s}
              type="button"
              aria-label={s}
              onClick={() => onPick(i)}
              className="relative h-3 flex-1"
            >
              <span className="absolute inset-x-0 top-1 h-0.5 overflow-hidden bg-white/15">
                <motion.span
                  key={i === step ? `run-${step}` : "idle"}
                  className="block h-full origin-left bg-teal"
                  initial={{ scaleX: i < step ? 1 : 0 }}
                  animate={{ scaleX: i <= step ? 1 : 0 }}
                  transition={i === step && running ? { duration: STEP_MS / 1000, ease: "linear" } : { duration: 0 }}
                />
              </span>
            </button>
          ))}
        </div>
        <div className="mt-1.5 h-6 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={step}
              className="flex h-6 items-center gap-3 truncate text-xs text-white"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
            >
              <span className="shrink-0 font-mono text-[0.6875rem] tabular-nums text-teal">
                {String(step + 1).padStart(2, "0")}/{String(steps.length).padStart(2, "0")}
              </span>
              <span className="truncate">{steps[step]}</span>
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function useLoop(count: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const [step, setStep] = useAutoStep(count, STEP_MS, inView);
  return { ref, step: reduced ? count - 1 : step, setStep, running: inView && !reduced };
}

/* ── ARGUS ─────────────────────────────────────────────────────────────── */

/**
 * ARGUS, after IntegrateX UC-2: a forklift on a hangar floor plan, the cabin
 * camera watching the driver, and the alert centre. Chapters: watch → phone
 * use (cabin alarm) → restricted-zone entry → both events handled and logged.
 */
export function ArgusLoop({ t, className }: { t: Ui["argusDemo"]; className?: string }) {
  const { ref, step, setStep, running } = useLoop(t.steps.length);
  const phone = step === 1;
  const inZone = step === 2;
  const alarm = phone || inZone;
  const events = [
    step >= 1 && { id: "phone", label: t.phone, done: step >= 3 || step === 2 },
    step >= 2 && { id: "zone", label: t.zoneEntry, done: step >= 3 },
  ].filter(Boolean) as { id: string; label: string; done: boolean }[];

  // Forklift path on the plan (viewBox 0 0 260 200): aisle → zone.
  const pos = inZone ? { x: 176, y: 58 } : step === 3 ? { x: 120, y: 120 } : step === 1 ? { x: 96, y: 138 } : { x: 54, y: 150 };

  return (
    <div ref={ref} className={cn("aspect-[16/10]", className)}>
      <LoopFrame label={t.label} steps={t.steps} step={step} running={running} onPick={setStep}>
        <div className="grid h-full grid-cols-[1.6fr_1fr]">
          {/* Floor plan */}
          <svg viewBox="0 0 260 200" className="h-full w-full" aria-hidden>
            <defs>
              <pattern id="argus-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M20 0H0V20" fill="none" stroke={LINE} strokeOpacity={0.35} strokeWidth={0.5} />
              </pattern>
            </defs>
            <rect width="260" height="200" fill="url(#argus-grid)" />
            {/* racks */}
            {[30, 62].map((y) => (
              <rect key={y} x={20} y={y} width={110} height={16} fill="none" stroke={LINE} strokeWidth={1} />
            ))}
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1={20 + i * 22} y1={30} x2={20 + i * 22} y2={46} stroke={LINE} strokeWidth={0.6} />
            ))}
            {/* restricted zone */}
            <motion.rect
              x={150}
              y={22}
              width={92}
              height={70}
              fill={RED}
              stroke={inZone ? RED : MUTED}
              strokeWidth={1}
              strokeDasharray="5 3"
              initial={false}
              animate={{ fillOpacity: inZone ? [0.08, 0.22, 0.08] : 0.04, strokeDashoffset: inZone ? [0, -16] : 0 }}
              transition={{
                fillOpacity: { duration: 1, repeat: inZone ? Infinity : 0 },
                strokeDashoffset: { duration: 0.8, repeat: inZone ? Infinity : 0, ease: "linear" },
              }}
            />
            <text x={156} y={34} fontSize={8} fill={inZone ? RED : MUTED} fontFamily="ui-monospace, monospace">
              {t.zone.toUpperCase()}
            </text>
            {/* travelled path */}
            <path d="M54 150 L96 138 L120 120 L176 58" fill="none" stroke={TEAL} strokeOpacity={0.25} strokeDasharray="2 3" />

            {/* forklift */}
            <motion.g initial={false} animate={{ x: pos.x, y: pos.y }} transition={{ duration: 1.4, ease: EASE_OUT }}>
              {alarm &&
                [0, 0.5].map((d) => (
                  <motion.circle
                    key={d}
                    r={10}
                    fill="none"
                    stroke={RED}
                    initial={{ scale: 1, opacity: 0.8 }}
                    animate={{ scale: 3, opacity: 0 }}
                    transition={{ duration: 1.2, delay: d, repeat: Infinity, ease: "easeOut" }}
                  />
                ))}
              <rect x={-9} y={-6} width={14} height={12} fill={NAVY} stroke={alarm ? RED : TEXT} strokeWidth={1.2} />
              <path d="M5 -4 H13 M5 4 H13" stroke={alarm ? RED : TEXT} strokeWidth={1.2} />
              <circle cx={-3} cy={0} r={1.6} fill={alarm ? RED : TEAL} />
            </motion.g>
          </svg>

          {/* Right rail: cabin camera + alert centre */}
          <div className="flex min-h-0 flex-col border-l border-white/10">
            <div className="relative border-b border-white/10 p-2.5">
              <p className="font-mono text-[0.625rem] uppercase tracking-wider text-white/50">{t.cabin}</p>
              <svg viewBox="0 0 120 70" className="mt-1.5 h-14 w-full" aria-hidden>
                <rect width="120" height="70" fill="#0b1118" />
                {/* driver */}
                <circle cx={60} cy={30} r={11} fill="none" stroke={TEXT} strokeWidth={1} />
                <path d="M36 70 C38 50 82 50 84 70" fill="none" stroke={TEXT} strokeWidth={1} />
                {/* phone */}
                <motion.rect
                  x={73}
                  y={28}
                  width={6}
                  height={11}
                  rx={1}
                  fill="none"
                  stroke={RED}
                  initial={false}
                  animate={{ opacity: phone ? 1 : 0, y: phone ? 0 : 10 }}
                  transition={{ duration: 0.4 }}
                />
                {/* detection corners */}
                <motion.g
                  initial={false}
                  animate={{ stroke: phone ? RED : TEAL }}
                  fill="none"
                  strokeWidth={1.4}
                >
                  <path d="M44 14 h6 M44 14 v6 M82 14 h-6 M82 14 v6 M44 48 h6 M44 48 v-6 M82 48 h-6 M82 48 v-6" />
                </motion.g>
              </svg>
              <p className={cn("mt-1 font-mono text-[0.625rem]", phone ? "text-[#e5534b]" : "text-[#58b368]")}>
                {phone ? t.phone : t.attentive}
              </p>
            </div>
            <div className="min-h-0 flex-1 p-2.5">
              <p className="font-mono text-[0.625rem] uppercase tracking-wider text-white/50">{t.alerts}</p>
              <ul className="mt-1.5 space-y-1">
                <AnimatePresence initial={false}>
                  {events.map((e) => (
                    <motion.li
                      key={e.id}
                      layout
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE_OUT }}
                      className="flex items-center justify-between gap-2 border border-white/10 px-2 py-1 text-[0.6875rem]"
                    >
                      <span className="flex min-w-0 items-center gap-1.5">
                        <span className="h-1.5 w-1.5 shrink-0" style={{ background: e.done ? GREEN : RED }} />
                        <span className="truncate">{e.label}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[0.625rem]" style={{ color: e.done ? GREEN : RED }}>
                        {e.done ? t.handled : t.fresh}
                      </span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>
          </div>
        </div>
      </LoopFrame>
    </div>
  );
}

/* ── FLUX ──────────────────────────────────────────────────────────────── */

const UNITS = ["A", "B", "C", "D", "E"];
const FLAGGED = 2;

/** Typewriter for the AI answer; whole text at once under reduced motion. */
function useTyped(text: string, active: boolean) {
  const reduced = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active || reduced) return;
    const id = setInterval(() => setN((v) => (v >= text.length ? v : v + 2)), 28);
    return () => {
      clearInterval(id);
      setN(0);
    };
  }, [active, reduced, text]);
  return reduced ? text : text.slice(0, n);
}

/**
 * FLUX on demo data: five generalised units on one process line with health
 * rings, a simulation compared with current practice (shape only, no
 * values), one unit flagged, and Ask MINERVA AI answering in plain language.
 */
export function FluxLoop({ t, className }: { t: Ui["fluxDemo"]; className?: string }) {
  const { ref, step, setStep, running } = useLoop(t.steps.length);
  const modes = t.modes.split("|");
  const mode = step === 1 ? 1 : 0;
  const flagged = step >= 2;
  const asking = step === 3;
  const answer = useTyped(t.answer, asking);

  return (
    <div ref={ref} className={cn("aspect-[16/10]", className)}>
      <LoopFrame
        label={t.label}
        steps={t.steps}
        step={step}
        running={running}
        onPick={setStep}
        right={
          <span className="flex gap-0.5 font-mono text-[0.625rem]">
            {modes.map((m, i) => (
              <span key={m} className={cn("relative px-2 py-0.5", i === mode ? "text-deep" : "text-white/50")}>
                {i === mode && (
                  <motion.span layoutId={`flux-mode-${t.label}`} className="absolute inset-0 bg-teal" transition={{ duration: 0.35, ease: EASE_OUT }} />
                )}
                <span className="relative">{m}</span>
              </span>
            ))}
          </span>
        }
      >
        <div className="flex h-full flex-col">
          {/* Process line */}
          <svg viewBox="0 0 400 120" className="w-full" aria-hidden>
            {/* pipe */}
            <line x1={30} y1={58} x2={370} y2={58} stroke={LINE} strokeWidth={2} />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <motion.rect
                key={i}
                y={56}
                width={6}
                height={4}
                fill={TEAL}
                initial={{ x: 30, opacity: 0 }}
                animate={running ? { x: [30, 364], opacity: [0, 1, 1, 0] } : { x: 30 + i * 60, opacity: 0.8 }}
                transition={running ? { duration: 6, delay: i, repeat: Infinity, ease: "linear" } : { duration: 0 }}
              />
            ))}
            {UNITS.map((u, i) => {
              const cx = 50 + i * 75;
              const bad = flagged && i === FLAGGED;
              const health = bad ? 0.38 : [0.92, 0.84, 0.88, 0.95, 0.8][i];
              const r = 17;
              const circ = 2 * Math.PI * r;
              return (
                <g key={u}>
                  <rect x={cx - 24} y={36} width={48} height={44} fill={NAVY} stroke={bad ? RED : LINE} strokeWidth={1} />
                  <circle cx={cx} cy={58} r={r} fill="none" stroke={LINE} strokeWidth={3} />
                  <motion.circle
                    cx={cx}
                    cy={58}
                    r={r}
                    fill="none"
                    strokeWidth={3}
                    strokeLinecap="butt"
                    transform={`rotate(-90 ${cx} 58)`}
                    strokeDasharray={circ}
                    initial={false}
                    animate={{ strokeDashoffset: circ * (1 - health), stroke: bad ? RED : GREEN }}
                    transition={{ duration: 0.9, ease: EASE_OUT }}
                  />
                  {bad && (
                    <motion.circle
                      cx={cx}
                      cy={58}
                      r={r}
                      fill="none"
                      stroke={RED}
                      initial={{ scale: 1, opacity: 0.7 }}
                      animate={{ scale: 1.9, opacity: 0 }}
                      transition={{ duration: 1.3, repeat: Infinity, ease: "easeOut" }}
                      style={{ transformOrigin: `${cx}px 58px` }}
                    />
                  )}
                  <text x={cx} y={62} textAnchor="middle" fontSize={11} fill="white" fontFamily="var(--font-orbitron), sans-serif">
                    {u}
                  </text>
                  <text x={cx} y={98} textAnchor="middle" fontSize={8} fill={bad ? RED : MUTED} fontFamily="ui-monospace, monospace">
                    {bad ? t.fault : t.running}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Lower panel: trend, simulation, or the AI exchange */}
          <div className="relative min-h-0 flex-1 border-t border-white/10">
            <AnimatePresence mode="wait" initial={false}>
              {asking ? (
                <motion.div
                  key="ask"
                  className="flex h-full flex-col justify-center gap-2 px-4 py-2 text-[0.75rem]"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="self-end border border-white/15 px-2.5 py-1.5 text-white">{t.question}</p>
                  <p className="max-w-[90%] border-l-2 border-teal bg-white/5 px-2.5 py-1.5 leading-snug text-[#cbd5e1]">
                    <span className="mr-1.5 font-mono text-[0.625rem] text-teal">MINERVA AI</span>
                    {answer}
                    {answer.length < t.answer.length && <span className="ml-0.5 inline-block h-3 w-1.5 animate-pulse bg-teal align-middle" />}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key={step === 1 ? "sim" : "trend"}
                  className="h-full px-4 py-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Trend sim={step === 1} flagged={flagged} t={t} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </LoopFrame>
    </div>
  );
}

/** Shape-only trend: no axes or values, by design. */
function Trend({ sim, flagged, t }: { sim: boolean; flagged: boolean; t: Ui["fluxDemo"] }) {
  const pts = (fn: (i: number) => number) =>
    Array.from({ length: 25 }, (_, i) => `${(i / 24) * 380 + 10},${fn(i).toFixed(1)}`).join(" ");
  const actual = pts((i) => 34 + Math.sin(i * 0.7) * 6 + (flagged ? Math.max(0, i - 14) * 1.6 : 0));
  const proposed = pts((i) => 28 + Math.sin(i * 0.7 + 0.5) * 3);
  return (
    <div className="flex h-full flex-col">
      <div className="flex gap-4 font-mono text-[0.625rem]">
        <span className="flex items-center gap-1.5 text-white/60">
          <span className="h-0.5 w-3" style={{ background: flagged ? RED : TEXT }} />
          {sim ? t.current : `${t.unit} ${flagged ? UNITS[FLAGGED] : UNITS[0]}`}
        </span>
        {sim && (
          <span className="flex items-center gap-1.5 text-teal">
            <span className="h-0 w-3 border-t border-dashed border-teal" />
            {t.simulated}
          </span>
        )}
      </div>
      <svg viewBox="0 0 400 60" preserveAspectRatio="none" className="mt-1 min-h-0 w-full flex-1" aria-hidden>
        {[15, 30, 45].map((y) => (
          <line key={y} x1={10} x2={390} y1={y} y2={y} stroke={LINE} strokeOpacity={0.4} strokeWidth={0.5} vectorEffect="non-scaling-stroke" />
        ))}
        <motion.polyline
          points={actual}
          fill="none"
          stroke={flagged ? RED : TEXT}
          strokeWidth={1.4}
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: EASE_OUT }}
        />
        {sim && (
          <motion.polyline
            points={proposed}
            fill="none"
            stroke={TEAL}
            strokeWidth={1.4}
            strokeDasharray="4 3"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, delay: 0.5, ease: EASE_OUT }}
          />
        )}
      </svg>
    </div>
  );
}
