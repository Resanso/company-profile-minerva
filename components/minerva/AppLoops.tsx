"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import type { Content } from "@/data/content";
import { EASE_OUT } from "@/components/motion";
import { cn } from "@/lib/utils";

/**
 * Illustrative motion panels for the two MINERVA applications. They draw the
 * product's behaviour, not its data: no values, generalised unit names, and
 * MINERVA red/green only inside the product frame.
 *
 * One clock per panel drives everything: `step` plus `t` (ms into the
 * chapter), so every element is a function of (step, t) and the progress bar
 * reads the same clock. The clock pauses off screen and on hover and keeps
 * its place. Under reduced motion it never advances: each chapter shows its
 * end state and the chapter strip still switches between them.
 */

const TICK = 100;
const NAVY = "#0f1720";
const PLATE = "#0b1118";
const SLATE = "#334155";
const SLATE2 = "#64748b";
const SLATE3 = "#94a3b8";
const TEAL = "#0ed5c4";
const RED = "#e5534b";
const GREEN = "#58975b";
const GREEN_TEXT = "#7fb882";
const EASE = [0.4, 0, 0.2, 1] as const;

type Ui = Content["ui"]["minerva"];

/* ── Clock ─────────────────────────────────────────────────────────────── */

function useChapters(durations: readonly number[], offset = 0) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduced = useReducedMotion();
  const [hover, setHover] = useState(false);
  const [clock, setClock] = useState({ step: 0, t: -offset, picked: false });
  const running = inView && !reduced && !hover;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(
      () =>
        setClock((c) => {
          const t = c.t + TICK;
          return t >= durations[c.step]
            ? { ...c, step: (c.step + 1) % durations.length, t: 0 }
            : { ...c, t };
        }),
      TICK,
    );
    return () => clearInterval(id);
  }, [running, durations]);

  const step = reduced && !clock.picked ? durations.length - 1 : clock.step;
  return {
    ref,
    step,
    t: reduced ? durations[step] : Math.max(0, clock.t),
    dur: durations[step],
    reduced: !!reduced,
    pick: (i: number) => setClock({ step: i, t: 0, picked: true }),
    hoverProps: {
      onPointerEnter: (e: React.PointerEvent) =>
        e.pointerType === "mouse" && setHover(true),
      onPointerLeave: () => setHover(false),
    },
  };
}

type Clock = Omit<ReturnType<typeof useChapters>, "ref" | "hoverProps">;

/* ── Frame ─────────────────────────────────────────────────────────────── */

function LoopFrame({
  durations,
  offset,
  label,
  status,
  steps,
  right,
  children,
}: {
  durations: readonly number[];
  offset?: number;
  label: string;
  status: string;
  steps: readonly string[];
  right?: (clock: Clock) => React.ReactNode;
  children: (clock: Clock) => React.ReactNode;
}) {
  const { ref, hoverProps, ...clock } = useChapters(durations, offset);
  const { step, t, dur, pick, reduced } = clock;
  return (
    <div
      ref={ref}
      {...hoverProps}
      className="flex aspect-[4/5] flex-col overflow-hidden bg-minerva-navy text-[#cbd5e1] sm:aspect-[16/10]"
    >
      <div className="flex h-9 shrink-0 items-center justify-between gap-3 border-b border-white/10 px-3">
        <span className="flex min-w-0 items-baseline gap-2.5">
          <span className="font-minerva text-[0.8125rem] tracking-wider text-white">
            {label}
          </span>
          <span className="truncate font-mono text-[0.625rem] uppercase tracking-wider text-white/45">
            {status}
          </span>
        </span>
        {right?.(clock)}
      </div>

      <div className="relative min-h-0 flex-1 overflow-hidden" aria-hidden>
        {children(clock)}
      </div>

      <div className="h-[52px] shrink-0 border-t border-white/10 px-3">
        <div className="flex gap-1">
          {steps.map((s, i) => (
            <button
              key={s}
              type="button"
              aria-label={s}
              aria-current={i === step ? "step" : undefined}
              onClick={() => pick(i)}
              className="relative h-6 flex-1"
            >
              <span className="absolute inset-x-0 top-2.5 h-0.5 bg-white/15">
                <span
                  className="block h-full origin-left bg-teal"
                  style={{
                    transform: `scaleX(${i < step ? 1 : i === step ? Math.min(1, t / dur) : 0})`,
                    transition:
                      reduced || t === 0
                        ? "none"
                        : `transform ${TICK}ms linear`,
                  }}
                />
              </span>
            </button>
          ))}
        </div>
        {/* All captions share one cell and cross-fade, so the line is never blank. */}
        <div className="-mt-1 grid">
          {steps.map((s, i) => (
            <motion.p
              key={s}
              className="col-start-1 row-start-1 flex items-center gap-2.5 text-xs text-white"
              initial={false}
              animate={{ opacity: i === step ? 1 : 0 }}
              transition={{ duration: 0.3, delay: i === step ? 0.1 : 0 }}
            >
              <span className="shrink-0 font-mono text-[0.6875rem] tabular-nums text-teal">
                {String(i + 1).padStart(2, "0")}/
                {String(steps.length).padStart(2, "0")}
              </span>
              <span className="line-clamp-1">{s}</span>
            </motion.p>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Four corner brackets around a box: the detection mark used in both panels. */
function Brackets({
  x,
  y,
  w,
  h,
  arm = 6,
  color,
  width = 1.4,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  arm?: number;
  color: string;
  width?: number;
}) {
  const d = [
    `M${x} ${y + arm} V${y} H${x + arm}`,
    `M${x + w - arm} ${y} H${x + w} V${y + arm}`,
    `M${x + w} ${y + h - arm} V${y + h} H${x + w - arm}`,
    `M${x + arm} ${y + h} H${x} V${y + h - arm}`,
  ].join(" ");
  return <path d={d} fill="none" stroke={color} strokeWidth={width} />;
}

/* ── ARGUS ─────────────────────────────────────────────────────────────── */

const ARGUS_MS = [3200, 3800, 3800, 3600] as const;
/** Forklift waypoints on a closed loop: each chapter drives to its point. */
const ROUTE = [
  { x: 150, y: 200 },
  { x: 206, y: 172 },
  { x: 274, y: 82 },
  { x: 70, y: 214 },
];
const heading = (i: number) => {
  const a = ROUTE[(i + ROUTE.length - 1) % ROUTE.length];
  const b = ROUTE[i];
  return (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
};

/**
 * ARGUS, after IntegrateX UC-2: a forklift on a warehouse plan, the cabin
 * camera on the driver, and the alert centre. Chapters: watched → phone use
 * (cabin alarm) → restricted-zone entry → both events handled.
 */
export function ArgusLoop({ t: s }: { t: Ui["argusDemo"] }) {
  return (
    <LoopFrame
      durations={ARGUS_MS}
      label={s.label}
      status={s.status}
      steps={s.steps}
    >
      {(clock) => <ArgusScene s={s} clock={clock} />}
    </LoopFrame>
  );
}

function ArgusScene({ s, clock }: { s: Ui["argusDemo"]; clock: Clock }) {
  const { step, t, reduced } = clock;

  const phone = step === 1 && t >= 400;
  const phoneAlarm = step === 1 && t >= 900;
  const inZone = step === 2 && t >= 1000;
  const alarm = phoneAlarm || inZone;
  const phoneRow = step >= 2 || (step === 1 && t >= 1300);
  const zoneRow = step === 3 || (step === 2 && t >= 1600);
  const handled = step === 3 && t >= 600;

  const rows = [
    zoneRow && { id: "zone", label: s.zoneEntry, done: handled },
    phoneRow && { id: "phone", label: s.phone, done: step >= 2 },
    { id: "kit", label: s.kit, done: true, kit: true },
  ].filter(Boolean) as {
    id: string;
    label: string;
    done: boolean;
    kit?: boolean;
  }[];

  const pos = ROUTE[step];
  const drive = reduced
    ? { duration: 0 }
    : { duration: ARGUS_MS[step] / 1000 - 0.6, ease: EASE, delay: 0.2 };

  return (
    <div className="grid h-full grid-rows-[56%_1fr] sm:grid-cols-[1fr_38%] sm:grid-rows-1">
      {/* Floor plan */}
      <svg
        viewBox="0 0 360 280"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <pattern
            id="argus-hatch-red"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line x1="0" y1="0" x2="0" y2="6" stroke={RED} strokeWidth="1" />
          </pattern>
          <pattern
            id="argus-hatch"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="6"
              stroke="white"
              strokeOpacity="0.08"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        {/* walls, with a door gap */}
        <path d="M150 272 H8 V8 H352 V272 H210" fill="none" stroke={SLATE} />
        {/* racks: bays and pallets */}
        {[40, 84, 128].map((y, r) => (
          <g key={y}>
            <rect
              x={24}
              y={y}
              width={150}
              height={18}
              fill="none"
              stroke={SLATE}
            />
            {Array.from({ length: 9 }, (_, i) => (
              <line
                key={i}
                x1={39 + i * 15}
                x2={39 + i * 15}
                y1={y}
                y2={y + 18}
                stroke={SLATE}
                strokeWidth={0.5}
              />
            ))}
            {[0, 2, 3, 5, 7].map((b) => (
              <rect
                key={b}
                x={28 + b * 15 + (r % 2) * 15}
                y={y + 5}
                width={8}
                height={8}
                fill="#1e293b"
              />
            ))}
          </g>
        ))}
        {/* aisle and pedestrian walkway */}
        <line
          x1={24}
          x2={336}
          y1={200}
          y2={200}
          stroke={SLATE2}
          strokeWidth={0.5}
          strokeDasharray="4 4"
        />
        <rect
          x={24}
          y={238}
          width={312}
          height={18}
          fill="url(#argus-hatch)"
          stroke={SLATE}
          strokeWidth={0.5}
        />

        {/* restricted zone */}
        <motion.rect
          x={226}
          y={24}
          width={118}
          height={100}
          fill="url(#argus-hatch-red)"
          strokeDasharray="5 3"
          initial={false}
          animate={{
            fillOpacity: inZone ? 0.22 : 0.07,
            stroke: inZone ? RED : SLATE2,
            strokeDashoffset: inZone && !reduced ? [0, -16] : 0,
          }}
          transition={{
            duration: 0.4,
            strokeDashoffset: {
              duration: 0.8,
              repeat: Infinity,
              ease: "linear",
            },
          }}
        />
        <rect x={226} y={24} width={2} height={14} fill={RED} />
        <rect
          x={228}
          y={24}
          width={s.zone.length * 5.2 + 10}
          height={14}
          fill={NAVY}
        />
        <text
          x={233}
          y={34}
          fontSize={8}
          fill={inZone ? RED : SLATE3}
          fontFamily="ui-monospace, monospace"
        >
          {s.zone.toUpperCase()}
        </text>

        {/* forklift, seen from above, with its camera's sensing sector */}
        <motion.g
          initial={{ x: ROUTE[3].x, y: ROUTE[3].y }}
          animate={{ x: pos.x, y: pos.y }}
          transition={drive}
        >
          <motion.g
            initial={false}
            animate={{ rotate: heading(step) }}
            transition={{ duration: reduced ? 0 : 0.5, ease: EASE }}
          >
            <path
              d="M18 0 L52 -16 L52 16 Z"
              fill={TEAL}
              fillOpacity={0.06}
              stroke={TEAL}
              strokeOpacity={0.6}
              strokeWidth={0.6}
            />
            <rect
              x={-14}
              y={-9}
              width={28}
              height={18}
              fill={NAVY}
              stroke={alarm ? RED : SLATE3}
              strokeWidth={1.2}
            />
            <path
              d="M14 -5 H28 M14 5 H28"
              stroke={alarm ? RED : SLATE3}
              strokeWidth={1.4}
            />
            <rect
              x={-9}
              y={-5}
              width={10}
              height={10}
              fill="none"
              stroke={SLATE3}
              strokeWidth={0.8}
            />
            <circle cx={-4} cy={0} r={2} fill={TEAL} />
          </motion.g>
          {alarm && (
            <motion.g
              initial={{ opacity: 1 }}
              animate={
                reduced ? { opacity: 1 } : { opacity: [1, 1, 0.25, 0.25] }
              }
              transition={{
                duration: 1,
                repeat: Infinity,
                times: [0, 0.5, 0.5, 1],
                ease: "linear",
              }}
            >
              <Brackets x={-22} y={-22} w={44} h={44} color={RED} />
            </motion.g>
          )}
        </motion.g>
        {/* tag plate that follows the forklift during an alarm */}
        <motion.g
          initial={{ x: ROUTE[3].x, y: ROUTE[3].y, opacity: 0 }}
          animate={{ x: pos.x, y: pos.y, opacity: alarm ? 1 : 0 }}
          transition={{ ...drive, opacity: { duration: 0.25 } }}
        >
          <line
            x1={-22}
            y1={-22}
            x2={-34}
            y2={-40}
            stroke="white"
            strokeWidth={0.75}
          />
          <rect
            x={-110}
            y={-52}
            width={76}
            height={16}
            fill={NAVY}
            stroke="white"
            strokeOpacity={0.2}
            strokeWidth={0.5}
          />
          <rect x={-110} y={-52} width={2} height={16} fill={RED} />
          <text
            x={-104}
            y={-41}
            fontSize={8.5}
            fill="white"
            fontFamily="ui-monospace, monospace"
          >
            {step === 2 ? s.zoneEntry : s.phone}
          </text>
        </motion.g>
      </svg>

      {/* Right rail (below on mobile): cabin camera + alert centre */}
      <div className="grid min-h-0 grid-cols-2 border-t border-white/10 sm:grid-cols-1 sm:grid-rows-[auto_1fr] sm:border-l sm:border-t-0">
        <div className="relative min-h-0 border-r border-white/10 sm:border-b sm:border-r-0">
          <svg
            viewBox="0 0 160 90"
            preserveAspectRatio="xMidYMid slice"
            className="block h-full w-full sm:aspect-video sm:h-auto"
          >
            <rect width="160" height="90" fill={PLATE} />
            <path d="M0 0 L30 90 M160 0 L130 90" stroke={SLATE} />
            <ellipse
              cx={80}
              cy={88}
              rx={30}
              ry={8}
              fill="none"
              stroke={SLATE}
            />
            <path
              d="M52 90 C54 62 106 62 108 90"
              fill="#1e293b"
              stroke={SLATE3}
              strokeWidth={0.75}
            />
            <circle
              cx={80}
              cy={36}
              r={12}
              fill="#1e293b"
              stroke={SLATE3}
              strokeWidth={0.75}
            />
            <motion.g
              initial={false}
              animate={{ opacity: phone ? 1 : 0, y: phone ? 0 : 10 }}
              transition={{ duration: 0.4 }}
            >
              <rect
                x={92}
                y={32}
                width={7}
                height={12}
                rx={1}
                fill="none"
                stroke={RED}
                strokeWidth={1.2}
              />
              <path
                d="M90 50 Q96 46 99 44"
                fill="none"
                stroke={SLATE3}
                strokeWidth={0.75}
              />
            </motion.g>
            <Brackets
              x={56}
              y={16}
              w={50}
              h={42}
              arm={8}
              color={phoneAlarm ? RED : TEAL}
            />
            {!reduced && (
              <motion.rect
                x={0}
                width={160}
                height={1}
                fill={TEAL}
                fillOpacity={0.16}
                initial={{ y: 0 }}
                animate={{ y: [0, 90] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
              />
            )}
          </svg>
          <span className="absolute left-2 top-1.5 font-mono text-[0.5625rem] uppercase tracking-wider text-white/60">
            {s.cabin}
          </span>
          <span
            className={cn(
              "absolute bottom-1.5 left-2 border px-1.5 py-px font-mono text-[0.5625rem] transition-colors duration-300",
              phoneAlarm
                ? "border-[#e5534b] bg-[#e5534b] text-white"
                : "border-[#58975b] text-[#7fb882]",
            )}
          >
            {phoneAlarm ? s.phone : s.attentive}
          </span>
        </div>

        <div className="min-h-0 overflow-hidden p-2.5">
          <p className="font-mono text-[0.5625rem] uppercase tracking-wider text-white/50">
            {s.alerts}
          </p>
          <ul className="mt-1.5 space-y-1">
            {rows.map((r) => (
              <motion.li
                key={r.id}
                layout
                initial={
                  reduced
                    ? false
                    : {
                        opacity: 0,
                        y: -8,
                        backgroundColor: "rgba(229,83,75,0.16)",
                      }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                  backgroundColor: "rgba(229,83,75,0)",
                }}
                transition={{
                  duration: 0.35,
                  ease: EASE_OUT,
                  backgroundColor: { duration: 1.2 },
                }}
                className="grid h-7 grid-cols-[6px_1fr_auto] items-center gap-2 border border-white/10 px-2 text-[0.6875rem]"
              >
                <span
                  className="h-1.5 w-1.5"
                  style={{ background: r.kit ? TEAL : r.done ? GREEN : RED }}
                />
                <span className="truncate">{r.label}</span>
                <span
                  className="border px-1 font-mono text-[0.5625rem] transition-colors duration-300"
                  style={{
                    color: r.kit ? TEAL : r.done ? GREEN_TEXT : RED,
                    borderColor: r.kit ? "transparent" : r.done ? GREEN : RED,
                  }}
                >
                  {r.kit ? s.online : r.done ? s.handled : s.fresh}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ── FLUX ──────────────────────────────────────────────────────────────── */

const FLUX_MS = [2800, 3200, 3400, 3200, 4600] as const;
const UNITS = ["A", "B", "C", "D", "E"];
const FLAGGED = 2;
const MODE_BY_STEP = [0, 1, 2, 0, 0];

const trace = (fn: (i: number) => number) =>
  "M" +
  Array.from(
    { length: 25 },
    (_, i) => `${((i / 24) * 300).toFixed(1)} ${fn(i).toFixed(1)}`,
  ).join(" L");
const STABLE = trace((i) => 46 + Math.sin(i * 0.7) * 7);
const FALLING = trace(
  (i) => 34 + Math.sin(i * 0.9) * 4 + Math.max(0, i - 8) * 2.6,
);
const SIM = trace((i) => 40 + Math.sin(i * 0.7 + 0.4) * 4);
const MEASURED = trace(
  (i) => 41 + Math.sin(i * 0.7 + 0.4) * 4 + Math.sin(i * 2.3) * 1.2,
);

/**
 * FLUX on demo data: five generalised units on one process line, a setting
 * simulated against current practice, the simulation checked against
 * sensors, one unit's health falling, and Ask MINERVA AI answering. Shape
 * only: no axes, no values.
 */
export function FluxLoop({ t: s }: { t: Ui["fluxDemo"] }) {
  const modes = s.modes.split("|");
  return (
    // Starts half a chapter after ARGUS so the two alarms don't fire together.
    <LoopFrame
      durations={FLUX_MS}
      offset={1400}
      label={s.label}
      status={s.status}
      steps={s.steps}
      right={({ step }) => (
        <span className="hidden gap-3 font-mono text-[0.625rem] sm:flex">
          {modes.map((m, i) => (
            <span
              key={m}
              className={cn(
                "relative py-1 transition-colors",
                i === MODE_BY_STEP[step] ? "text-white" : "text-white/40",
              )}
            >
              {m}
              {i === MODE_BY_STEP[step] && (
                <motion.span
                  layoutId={`flux-mode-${s.label}`}
                  className="absolute inset-x-0 -bottom-px h-px bg-teal"
                  transition={{ duration: 0.35, ease: EASE_OUT }}
                />
              )}
            </span>
          ))}
        </span>
      )}
    >
      {(clock) => <FluxScene s={s} clock={clock} />}
    </LoopFrame>
  );
}

function FluxScene({ s, clock }: { s: Ui["fluxDemo"]; clock: Clock }) {
  const { step, t, reduced } = clock;
  const flagged = step >= 3;
  const chars = step === 4 ? Math.max(0, Math.floor((t - 600) / 16)) : 0;
  const pane =
    step === 4 ? "chat" : step === 1 || step === 2 ? "compare" : "unit";
  const verified = step === 2 && t >= 1600;
  const unit = flagged ? UNITS[FLAGGED] : UNITS[0];

  return (
    <div className="grid h-full grid-rows-[38%_1fr]">
      {/* Process line */}
      <svg
        viewBox="0 0 560 110"
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full"
      >
        {UNITS.slice(0, -1).map((u, i) => {
          const x1 = 96 + i * 108;
          return (
            <g key={u}>
              <line x1={x1} x2={x1 + 32} y1={53} y2={53} stroke={SLATE} />
              <motion.line
                x1={x1}
                x2={x1 + 32}
                y1={53}
                y2={53}
                stroke={TEAL}
                strokeWidth={1.5}
                strokeDasharray="2 10"
                animate={
                  reduced
                    ? { strokeDashoffset: 0 }
                    : { strokeDashoffset: [0, -12] }
                }
                transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
              />
            </g>
          );
        })}
        {UNITS.map((u, i) => {
          const x = 20 + i * 108;
          const bad = flagged && i === FLAGGED;
          const ghost = step === 1;
          const waking = step === 0 && t < 300 + i * 120;
          return (
            <g key={u}>
              <rect
                x={x}
                y={30}
                width={76}
                height={46}
                fill={NAVY}
                stroke={bad ? RED : SLATE}
              />
              <motion.rect
                x={x - 4}
                y={26}
                width={84}
                height={54}
                fill="none"
                stroke={TEAL}
                strokeDasharray="3 3"
                initial={false}
                animate={{ opacity: ghost ? 0.7 : 0 }}
                transition={{
                  duration: 0.4,
                  delay: ghost ? 0.3 + i * 0.06 : 0,
                }}
              />
              <text
                x={x + 10}
                y={50}
                fontSize={13}
                fill="white"
                fontFamily="var(--font-orbitron), sans-serif"
              >
                {u}
              </text>
              <motion.rect
                x={x + 62}
                y={36}
                width={6}
                height={6}
                initial={false}
                animate={{ fill: bad ? RED : GREEN }}
              />
              {[0, 1, 2, 3].map((seg) => (
                <motion.rect
                  key={seg}
                  x={x + 10 + seg * 15}
                  y={64}
                  width={12}
                  height={3}
                  initial={false}
                  animate={{
                    fill: bad ? (seg === 0 ? RED : SLATE) : GREEN,
                    opacity: waking ? 0.25 : 1,
                  }}
                  transition={{
                    duration: 0.3,
                    delay: bad ? (3 - seg) * 0.15 : 0,
                  }}
                />
              ))}
              <text
                x={x + 38}
                y={92}
                textAnchor="middle"
                fontSize={8}
                fill={bad ? RED : verified ? GREEN_TEXT : SLATE2}
                fontFamily="ui-monospace, monospace"
              >
                {bad ? s.fault : verified ? "✓" : s.running}
              </text>
              {bad && (
                <Brackets x={x - 5} y={25} w={86} h={56} arm={6} color={RED} />
              )}
            </g>
          );
        })}
      </svg>

      {/* Lower: chart (never unmounted, its lines morph) + inspector */}
      <div className="grid min-h-0 grid-rows-[45%_1fr] border-t border-white/10 sm:grid-cols-[58%_42%] sm:grid-rows-1">
        <div className="flex min-h-0 flex-col px-3 py-2">
          <div className="flex flex-wrap gap-x-3 font-mono text-[0.5625rem]">
            <span className="flex items-center gap-1.5 text-white/60">
              <span
                className="h-px w-3"
                style={{ background: flagged ? RED : SLATE3 }}
              />
              {pane === "compare"
                ? s.current
                : `${s.unit} ${unit} · ${s.health}`}
            </span>
            <motion.span
              className="flex items-center gap-1.5 text-teal"
              initial={false}
              animate={{ opacity: pane === "compare" ? 1 : 0 }}
            >
              <span className="w-3 border-t border-dashed border-teal" />
              {s.simulated}
            </motion.span>
            <motion.span
              className="flex items-center gap-1.5 text-white"
              initial={false}
              animate={{ opacity: step === 2 ? 1 : 0 }}
            >
              <span className="h-px w-3 bg-white" />
              {s.measured}
            </motion.span>
          </div>
          <svg
            viewBox="0 0 300 100"
            preserveAspectRatio="none"
            className="mt-1 min-h-0 w-full flex-1"
          >
            {[25, 50, 75].map((y) => (
              <line
                key={y}
                x1={0}
                x2={300}
                y1={y}
                y2={y}
                stroke={SLATE}
                strokeOpacity={0.5}
                strokeWidth={0.5}
                vectorEffect="non-scaling-stroke"
              />
            ))}
            <motion.path
              fill="none"
              strokeWidth={1.4}
              vectorEffect="non-scaling-stroke"
              initial={false}
              animate={{
                d: flagged ? FALLING : STABLE,
                stroke: flagged ? RED : SLATE3,
                opacity: step === 4 ? 0.6 : 1,
              }}
              transition={{ duration: 0.9, ease: EASE_OUT }}
            />
            <motion.path
              d={SIM}
              fill="none"
              stroke={TEAL}
              strokeWidth={1.4}
              strokeDasharray="5 4"
              vectorEffect="non-scaling-stroke"
              initial={false}
              animate={{
                opacity: pane === "compare" ? 1 : 0,
                pathLength: pane === "compare" ? 1 : 0,
              }}
              transition={{
                duration: 1.2,
                delay: pane === "compare" ? 0.3 : 0,
                ease: EASE_OUT,
              }}
            />
            <motion.path
              d={MEASURED}
              fill="none"
              stroke="white"
              strokeWidth={1.2}
              vectorEffect="non-scaling-stroke"
              initial={false}
              animate={{
                opacity: step === 2 ? 1 : 0,
                pathLength: step === 2 ? 1 : 0,
              }}
              transition={{
                duration: 1,
                delay: step === 2 ? 0.4 : 0,
                ease: EASE_OUT,
              }}
            />
          </svg>
        </div>

        {/* Inspector: three panes in one cell, cross-faded */}
        <div className="grid min-h-0 border-t border-white/10 px-3 py-2 text-[0.6875rem] sm:border-l sm:border-t-0">
          <motion.div
            className="col-start-1 row-start-1"
            initial={false}
            animate={{ opacity: pane === "unit" ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="flex items-center justify-between">
              <span className="font-minerva text-xs text-white">
                {s.unit} {unit}
              </span>
              <span
                className="border px-1 font-mono text-[0.5625rem]"
                style={{
                  color: flagged ? RED : GREEN_TEXT,
                  borderColor: flagged ? RED : GREEN,
                }}
              >
                {flagged ? s.fault : s.running}
              </span>
            </p>
            {[s.health, s.trend].map((k) => (
              <p
                key={k}
                className="mt-1.5 flex justify-between border-t border-white/10 pt-1.5"
              >
                <span className="text-white/50">{k}</span>
                <span style={{ color: flagged ? RED : undefined }}>
                  {flagged ? s.falling : s.stable}
                </span>
              </p>
            ))}
          </motion.div>

          <motion.div
            className="col-start-1 row-start-1"
            initial={false}
            animate={{ opacity: pane === "compare" ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="flex items-center gap-2">
              <span className="h-px w-4 bg-[#94a3b8]" />
              {s.current}
            </p>
            <p className="mt-1.5 flex items-center gap-2 text-teal">
              <span className="w-4 border-t border-dashed border-teal" />
              {s.simulated}
            </p>
            <motion.p
              className="mt-2 border-t border-white/10 pt-1.5"
              style={{ color: GREEN_TEXT }}
              initial={false}
              animate={{ opacity: verified ? 1 : 0 }}
            >
              ✓ {s.matches}
            </motion.p>
          </motion.div>

          <motion.div
            className="col-start-1 row-start-1 flex flex-col gap-1.5"
            initial={false}
            animate={{ opacity: pane === "chat" ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="self-end border border-white/20 px-2 py-1 text-white">
              {s.question}
            </p>
            <p className="border-l-2 border-teal bg-white/[0.04] px-2 py-1 leading-snug">
              <span className="mr-1.5 font-mono text-[0.5625rem] text-teal">
                MINERVA AI
              </span>
              {s.answer.slice(0, chars)}
              {step === 4 && chars < s.answer.length && !reduced && (
                <span className="ml-0.5 inline-block h-2.5 w-1 animate-pulse bg-teal align-middle" />
              )}
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
