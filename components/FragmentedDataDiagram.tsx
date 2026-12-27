"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Block, iso, line, poly, type Pt } from "@/components/iso/block";
import { EASE_OUT } from "@/components/motion";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

/** How long each state holds: scattered, then connected (ms). */
const HOLD = [4200, 6000];

/* ── Signals: every source speaks its own format ─────────────────────── */

const H = 26; // strip height
/** One period of each source's trace (machines, sensors, PLC, cameras, systems), centred on y = 0. */
const TRACES: { period: number; d: (x: number) => string }[] = [
  { period: 40, d: (x) => `M${x} 0q10 -22 20 0t20 0` },
  { period: 48, d: (x) => `M${x} 6l8 -3l5 5l5 -20l6 23l6 -9l9 3l9 1` },
  { period: 44, d: (x) => `M${x} 9v-18h14v18h12v-18h6v18h12` },
  { period: 34, d: (x) => `M${x} -9h26v18h-26zM${x + 9} -4l8 4l-8 4z` },
  { period: 52, d: (x) => `M${x} -8h30M${x + 36} -8h8M${x} 0h14M${x + 20} 0h24M${x} 8h36` },
];

function Signal({ kind, width, clip }: { kind: number; width: number; clip: string }) {
  const { period, d } = TRACES[kind % TRACES.length];
  const n = Math.ceil(width / period) + 2;
  return (
    <g clipPath={`url(#${clip})`}>
      <path
        d={Array.from({ length: n }, (_, i) => d((i - 1) * period)).join("")}
        fill="none"
        strokeWidth={1.4}
        className="signal-run stroke-current"
        style={{ "--period": `${period}px`, animationDuration: `${period / 18}s` } as React.CSSProperties}
      />
    </g>
  );
}

/* ── The plant, in five isometric pieces ─────────────────────────────── */

/** Drawn back to front; `off` is where the piece drifts while the data is fragmented. */
const PIECES: { off: Pt; art: React.ReactNode }[] = [
  {
    // Industrial systems: the floor everything stands on.
    off: [-24, 66],
    art: (
      <>
        <Block at={[-4, -4, -0.3]} size={[8, 8, 0.3]} />
        <path
          d={[-2, 0, 2].map((n) => line(iso(n, -4), iso(n, 4)) + line(iso(-4, n), iso(4, n))).join("")}
          strokeOpacity={0.35}
        />
      </>
    ),
  },
  {
    // Camera on its post, with its field of view.
    off: [0, -56],
    art: (
      <>
        <path d={poly(iso(-3.2, -3.2, 3.9), iso(1.4, -2.6, 0), iso(-2.4, 0.8, 0))} className="fill-accent-on-deep" fillOpacity={0.1} strokeOpacity={0.5} />
        <path d={line(iso(-3.2, -3.2), iso(-3.2, -3.2, 3.7))} strokeWidth={2.5} />
        <Block at={[-3.5, -3.5, 3.7]} size={[1, 0.6, 0.5]} />
      </>
    ),
  },
  {
    // PLC cabinet.
    off: [92, -44],
    art: (
      <>
        <Block at={[2, -3.2, 0]} size={[1.3, 1.3, 2.7]} />
        <path d={[2.2, 1.8, 1.4].map((z) => line(iso(2.3, -1.9, z), iso(3, -1.9, z))).join("")} />
      </>
    ),
  },
  {
    // Machines: two units on one line.
    off: [-104, -30],
    art: (
      <>
        <Block at={[-2.6, -0.6, 0]} size={[2.4, 2.6, 1.7]} />
        <Block at={[-0.2, 0, 0]} size={[2.8, 1.6, 0.9]} />
        <path d={line(iso(-2.1, 2, 1.2), iso(-0.7, 2, 1.2)) + line(iso(-2.1, 2, 0.9), iso(-0.7, 2, 0.9))} />
      </>
    ),
  },
  {
    // Sensors: on the machines.
    off: [96, 46],
    art: [iso(-1.4, 0.7, 1.75), iso(0.8, 0.8, 0.95), iso(2, 0.8, 0.95)].map(([x, y]) => (
      <g key={x}>
        <path d={`M${x} ${y}v-17`} />
        <circle cx={x} cy={y - 21} r={4.5} className="fill-current" />
        <circle cx={x} cy={y - 21} r={9} fill="none" strokeOpacity={0.5} />
      </g>
    )),
  },
];

/* ── Layouts ─────────────────────────────────────────────────────────── */

type Layout = {
  view: Pt;
  lane: (i: number) => number;
  /** x of the label, x and width of the signal strip, y offset of the label. */
  label: [number, number];
  strip: [number, number];
  /** Where each lane stops while fragmented, and the x of the shared trunk. */
  stops: number[];
  trunk: number;
  twin: Pt;
  scale: number;
  /** End of the trunk: the corner of the floor it plugs into. */
  entry: Pt;
  font: number;
};

const corner = (l: Pick<Layout, "twin" | "scale">, p: Pt): Pt => [l.twin[0] + p[0] * l.scale, l.twin[1] + p[1] * l.scale];

const wide = { twin: [925, 288] as Pt, scale: 1.12 };
const WIDE: Layout = {
  ...wide,
  view: [1200, 520],
  lane: (i) => 78 + i * 92,
  label: [0, -26],
  strip: [0, 270],
  stops: [420, 520, 380, 480, 440],
  trunk: 600,
  entry: corner(wide, iso(-4, 4)),
  font: 17,
};

const tall = { twin: [165, 448] as Pt, scale: 0.72 };
const TALL: Layout = {
  ...tall,
  view: [342, 580],
  lane: (i) => 20 + i * 50,
  label: [0, 5],
  strip: [142, 104],
  stops: [288, 306, 276, 298, 284],
  trunk: 326,
  entry: corner(tall, iso(4, -4)),
  font: 14,
};

function Drawing({ l, sources, on, className }: { l: Layout; sources: string[]; on: boolean; className?: string }) {
  const clip = useId();
  const [ex, ey] = l.entry;
  const start = l.strip[0] + l.strip[1] + 12;
  const draw = (delay: number, duration: number) => ({
    initial: false as const,
    animate: { pathLength: on ? 1 : 0, opacity: on ? 1 : 0 },
    transition: { duration: on ? duration : 0.4, ease: EASE_OUT, delay: on ? delay : 0, opacity: { duration: 0.2, delay: on ? delay : 0 } },
  });

  return (
    <svg
      viewBox={`0 0 ${l.view[0]} ${l.view[1]}`}
      aria-hidden
      className={cn("w-full overflow-visible transition-colors duration-700", on ? "text-accent-on-deep" : "text-on-deep-muted", className)}
    >
      <defs>
        <clipPath id={clip}>
          <rect x={0} y={-H / 2} width={l.strip[1]} height={H} />
        </clipPath>
      </defs>

      {sources.map((name, i) => {
        const y = l.lane(i);
        const stop = l.stops[i % l.stops.length];
        return (
          <g key={name}>
            <text x={l.label[0]} y={y + l.label[1]} fontSize={l.font} className="fill-on-deep">
              {name}
            </text>
            <g transform={`translate(${l.strip[0]} ${y})`}>
              <Signal kind={i} width={l.strip[1]} clip={clip} />
            </g>
            {/* Its own line, which stops short … */}
            <path d={`M${start} ${y}H${stop}`} strokeOpacity={0.35} className="stroke-current" />
            <path d={`M${start} ${y}H${stop}`} strokeWidth={2} className="packet-run stroke-current" />
            <rect
              x={stop - 4}
              y={y - 4}
              width={8}
              height={8}
              strokeWidth={1.5}
              className={cn("stroke-current transition-[fill] duration-500", on ? "fill-accent-on-deep" : "fill-deep")}
            />
            {/* … until it is joined to the trunk. */}
            <motion.path d={`M${stop + 4} ${y}H${l.trunk}`} fill="none" strokeWidth={1.5} className="stroke-current" {...draw(0.1 + i * 0.08, 0.5)} />
          </g>
        );
      })}

      {/* The trunk into the model: from the lanes furthest away, to the entry. */}
      {(l === WIDE ? [l.lane(0), l.lane(sources.length - 1)] : [l.lane(0)]).map((y) => (
        <motion.path key={y} d={`M${l.trunk} ${y}V${ey}H${ex}`} fill="none" strokeWidth={1.5} className="stroke-current" {...draw(0.45, 0.9)} />
      ))}
      <path
        d={`M${l.trunk} ${l.lane(0)}V${ey}H${ex}`}
        fill="none"
        strokeWidth={3}
        className={cn("packet-run stroke-current transition-opacity", on ? "opacity-100 delay-[1300ms] duration-500" : "opacity-0 duration-200")}
      />

      <g transform={`translate(${l.twin[0]} ${l.twin[1]}) scale(${l.scale})`}>
        {PIECES.map((p, i) => (
          <motion.g
            key={i}
            initial={false}
            animate={{ x: on ? 0 : p.off[0], y: on ? 0 : p.off[1] }}
            transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1], delay: on ? 0.5 + i * 0.09 : i * 0.05 }}
            fill="none"
            strokeWidth={1.3}
            strokeLinejoin="round"
            strokeDasharray={on ? undefined : "4 3"}
            className="stroke-current"
          >
            {p.art}
          </motion.g>
        ))}
      </g>
    </svg>
  );
}

/**
 * The industrial challenge, drawn: five sources, five formats, five lines
 * that stop short, and a plant in pieces. Then the lines join and the pieces
 * close into one model. Alternates while on screen; under reduced motion the
 * connected state stays.
 */
export function FragmentedDataDiagram({
  sources,
  labels,
}: {
  sources: string[];
  labels: { sources: string; fragmented: string; connected: string };
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduced = useReducedMotion();
  const [joined, setJoined] = useState(false);
  const on = reduced || joined;

  useEffect(() => {
    if (!inView || reduced) return;
    const timer = setTimeout(() => setJoined((j) => !j), HOLD[joined ? 1 : 0]);
    return () => clearTimeout(timer);
  }, [inView, reduced, joined]);

  return (
    <div ref={ref} data-running={inView} className="signal-stage -mx-6 bg-deep px-6 pb-10 pt-6 lg:mx-0 lg:px-10 lg:pb-12 lg:pt-8">
      <div className="type-eyebrow flex flex-wrap justify-between gap-x-6 gap-y-3 border-b border-line-on-deep pb-5 text-on-deep-muted">
        <p>{labels.sources}</p>
        <p aria-hidden className="flex flex-col gap-x-5 gap-y-2 sm:flex-row">
          {[labels.fragmented, labels.connected].map((text, i) => {
            const active = on === (i === 1);
            return (
              <span key={text} className={cn("flex items-center gap-2 transition-colors duration-500", active ? (i ? "text-accent-on-deep" : "text-on-deep") : "text-on-deep-muted/50")}>
                <span className={cn("h-1.5 w-1.5 border border-current", active && "bg-current")} />
                {text}
              </span>
            );
          })}
        </p>
      </div>
      <ul className="sr-only">
        {sources.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <Drawing l={WIDE} sources={sources} on={on} className="mt-10 hidden md:block" />
      <Drawing l={TALL} sources={sources} on={on} className="mt-8 md:hidden" />
    </div>
  );
}
