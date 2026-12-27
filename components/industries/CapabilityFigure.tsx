"use client";

import { motion } from "motion/react";
import { Block, iso, line, poly, type Pt } from "@/components/iso/block";
import type { CapabilityVisual } from "@/data/en/industries";
import { cn } from "@/lib/utils";

/**
 * One animated figure per MINERVA capability. Each tells the same two-beat
 * story: `on` false = the operational problem (grey, dashed, disconnected),
 * `on` true = the capability at work (cyan; red only for what it flags).
 * Schematic: no figure carries a value, a unit or a label.
 */

const W = 640;
const H = 440;
const RED = "#ef5350";
const INOUT = [0.65, 0, 0.35, 1] as const;

/** Fades in with the capability. */
function Show({ on, delay = 0, children }: { on: boolean; delay?: number; children: React.ReactNode }) {
  return (
    <motion.g initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: on ? 0.5 : 0.2, delay: on ? delay : 0 }}>
      {children}
    </motion.g>
  );
}

/** A line that draws itself in with the capability. */
function Draw({ on, d, delay = 0, duration = 0.8, ...rest }: { on: boolean; d: string; delay?: number; duration?: number; strokeWidth?: number; stroke?: string }) {
  return (
    <motion.path
      d={d}
      initial={false}
      animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
      transition={{ duration: on ? duration : 0.3, ease: INOUT, delay: on ? delay : 0, opacity: { duration: 0.15, delay: on ? delay : 0 } }}
      {...rest}
    />
  );
}

/** Moves a group from its place in the problem to its place in the answer. */
function Move({ on, from, to = [0, 0], delay = 0, children }: { on: boolean; from: Pt; to?: Pt; delay?: number; children: React.ReactNode }) {
  const [x, y] = on ? to : from;
  return (
    <motion.g initial={false} animate={{ x, y }} transition={{ duration: 1, ease: INOUT, delay: on ? delay : 0 }}>
      {children}
    </motion.g>
  );
}

const dash = (on: boolean) => (on ? undefined : "4 3");

/* ── Digital twin: machines apart → one line with material moving ─────── */

function Twin({ on }: { on: boolean }) {
  const units: { from: Pt; at: [number, number, number]; size: [number, number, number] }[] = [
    { from: [-64, -40], at: [-4.6, -2.4, 0], size: [1.8, 1.6, 1.9] },
    { from: [30, -62], at: [-1.2, -2.4, 0], size: [2.2, 1.6, 1.3] },
    { from: [78, -34], at: [2.6, -2.4, 0], size: [1.7, 1.6, 2.3] },
  ];
  const belt: [Pt, Pt] = [iso(-5, 0.6, 0.35), iso(5, 0.6, 0.35)];
  return (
    <g transform="translate(320 222) scale(1.22)" strokeDasharray={dash(on)}>
      <Move on={on} from={[-26, 44]}>
        <path d={poly(iso(-5.4, -3), iso(5.4, -3), iso(5.4, 2.2), iso(-5.4, 2.2))} className="fill-deep-soft" strokeOpacity={0.6} />
        <path d={[-3.6, -1.8, 0, 1.8, 3.6].map((n) => line(iso(n, -3), iso(n, 2.2))).join("")} strokeOpacity={0.25} />
      </Move>
      {units.map((u, i) => (
        <Move key={i} on={on} from={u.from} delay={0.15 + i * 0.12}>
          <Block at={u.at} size={u.size} />
          <Show on={on} delay={1.1 + i * 0.15}>
            <circle cx={iso(u.at[0] + u.size[0] / 2, -1.6, u.size[2])[0]} cy={iso(u.at[0] + u.size[0] / 2, -1.6, u.size[2])[1] - 14} r={5} className="fill-current" />
          </Show>
        </Move>
      ))}
      <Move on={on} from={[22, 64]} delay={0.4}>
        <Block at={[-5, 0, 0]} size={[10, 1.2, 0.35]} />
      </Move>
      <Show on={on} delay={1.4}>
        {[0, 1, 2, 3].map((i) => (
          <motion.g
            key={i}
            animate={{ x: [belt[0][0], belt[1][0]], y: [belt[0][1], belt[1][1]], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 6, ease: "linear", repeat: Infinity, delay: -i * 1.5, opacity: { duration: 6, times: [0, 0.08, 0.92, 1], repeat: Infinity, delay: -i * 1.5 } }}
          >
            <Block at={[-0.3, -0.3, 0]} size={[0.6, 0.6, 0.6]} />
          </motion.g>
        ))}
      </Show>
    </g>
  );
}

/* ── Condition: failure at the end of the trace → flagged on the way ──── */

const wave = (x: number) => {
  const k = Math.max(0, (x - 220) / 340);
  return 300 - k * k * 190 + Math.sin(x / 7) * (5 + k * 16) + Math.sin(x / 3.1) * 4;
};
const trace = (a: number, b: number) => `M${Array.from({ length: Math.floor((b - a) / 4) + 1 }, (_, i) => `${a + i * 4} ${wave(a + i * 4).toFixed(1)}`).join("L")}`;
const FLAG = 372;

function Condition({ on }: { on: boolean }) {
  return (
    <>
      <path d="M60 60V360H590" strokeOpacity={0.4} />
      <path d={[120, 180, 240, 300].map((y) => `M60 ${y}H590`).join("")} strokeOpacity={0.12} />
      <path d={trace(64, FLAG)} strokeWidth={2} />
      <motion.path d={trace(FLAG, 560)} strokeWidth={2} initial={false} animate={{ opacity: on ? 0.3 : 1 }} strokeDasharray={on ? "3 4" : undefined} />
      {/* The failure, found when it happens. */}
      <motion.g initial={false} animate={{ opacity: on ? 0.35 : 1 }} stroke={RED} strokeWidth={2.5}>
        <path d={`M552 ${wave(560) - 8}l16 16m0 -16l-16 16`} />
        <circle cx={560} cy={wave(560)} r={18} strokeWidth={1.2} />
      </motion.g>
      {/* The threshold, the flag and the time in between. */}
      <Draw on={on} d="M60 268H590" delay={0.1} />
      <Show on={on} delay={0.8}>
        <rect x={FLAG} y={60} width={560 - FLAG} height={300} className="fill-current" fillOpacity={0.08} stroke="none" />
      </Show>
      <Draw on={on} d={`M${FLAG} 360V60`} delay={0.6} duration={0.6} strokeWidth={2} />
      <Show on={on} delay={0.9}>
        <rect x={FLAG - 7} y={wave(FLAG) - 7} width={14} height={14} className="fill-current" />
        <path d={`M${FLAG} 60h26v18h-26z`} className="fill-current" />
        <path d={`M${FLAG + 12} 390H548M${FLAG + 20} 384l-8 6l8 6M540 384l8 6l-8 6`} />
      </Show>
    </>
  );
}

/* ── Process: drift found at the end → caught at the first deviation ──── */

const DOTS = Array.from({ length: 17 }, (_, i) => {
  const base = 210 + Math.sin(i * 2.3) * 20;
  const drift = i > 8 ? (i - 8) * 17 : 0;
  return { x: 80 + i * 29, bad: base - drift, good: i > 10 ? base + 4 : base - drift };
});

function Process({ on }: { on: boolean }) {
  const first = DOTS[10];
  return (
    <>
      <path d="M60 40V340H590" strokeOpacity={0.4} />
      <Show on={on} delay={0.1}>
        <rect x={60} y={172} width={530} height={76} className="fill-current" fillOpacity={0.09} stroke="none" />
      </Show>
      <path d="M60 172H590M60 248H590" strokeDasharray="5 5" strokeOpacity={0.6} />
      {DOTS.map((d, i) => (
        <motion.circle
          key={i}
          cx={d.x}
          r={5}
          initial={false}
          animate={{ cy: on ? d.good : d.bad, fillOpacity: on || i < 9 ? 1 : 0.35 }}
          transition={{ duration: 0.7, ease: INOUT, delay: on ? 0.9 + i * 0.03 : 0 }}
          fill={on && i === 10 ? RED : "currentColor"}
          stroke="none"
        />
      ))}
      {/* Problem: only the inspection at the end sees it. */}
      <motion.g initial={false} animate={{ opacity: on ? 0 : 1 }} stroke={RED} strokeWidth={2}>
        <path d="M566 40V340" strokeDasharray="4 4" />
        <path d="M558 52l16 16m0 -16l-16 16" />
      </motion.g>
      {/* Answer: the first point outside the band is tied to its parameter. */}
      <Show on={on} delay={0.4}>
        <circle cx={first.x} cy={first.good} r={14} stroke={RED} strokeWidth={2} />
      </Show>
      <Draw on={on} d={`M${first.x} ${first.good + 14}V376`} delay={0.6} duration={0.5} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${190 + i * 90} 390)`}>
          <path d="M0 0H70" strokeOpacity={0.5} />
          <motion.rect
            y={-9}
            width={8}
            height={18}
            initial={false}
            animate={{ x: i === 2 && on ? 14 : 48 - i * 9 }}
            transition={{ duration: 0.8, ease: INOUT, delay: on ? 1 : 0 }}
            className={i === 2 && on ? "fill-current" : "fill-deep"}
          />
        </g>
      ))}
    </>
  );
}

/* ── Agent: a wall of dashboards → a question and its answer ──────────── */

const BARS = [18, 34, 26, 42, 30];
function Tile({ kind }: { kind: number }) {
  return (
    <>
      <rect width={112} height={84} className="fill-deep-soft" />
      <path d="M10 14h36" strokeOpacity={0.6} />
      {kind % 3 === 0 && <path d={BARS.map((h, i) => `M${18 + i * 18} 74v-${h}`).join("")} strokeWidth={7} strokeOpacity={0.7} />}
      {kind % 3 === 1 && <path d="M10 66l20 -14l18 8l22 -24l30 10" />}
      {kind % 3 === 2 && <path d="M10 32h92M10 46h70M10 60h84M10 74h50" strokeOpacity={0.5} />}
    </>
  );
}

function Agent({ on }: { on: boolean }) {
  return (
    <>
      <motion.g initial={false} animate={{ opacity: on ? 0.22 : 1 }} transition={{ duration: 0.6 }}>
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={`translate(${70 + (i % 4) * 128} ${64 + Math.floor(i / 4) * 104})`}>
            <Tile kind={i + Math.floor(i / 4)} />
          </g>
        ))}
      </motion.g>
      <Show on={on} delay={0.3}>
        <path d="M250 74H560V138H540L526 154V138H250Z" className="fill-[#26303a]" />
        <Draw on={on} d="M274 98H520" delay={0.5} duration={0.7} strokeWidth={3} />
        <Draw on={on} d="M274 116H430" delay={1} duration={0.4} strokeWidth={3} />
      </Show>
      <Show on={on} delay={1.7}>
        <path d="M80 184H440V382H114L100 398V382H80Z" className="fill-deep" strokeWidth={1.6} />
        <Draw on={on} d="M104 210H410" delay={1.9} duration={0.5} strokeWidth={3} />
        <Draw on={on} d="M104 230H350" delay={2.2} duration={0.4} strokeWidth={3} />
        <path d="M104 358H416" strokeOpacity={0.4} />
        <Draw on={on} d="M104 340L160 322L206 332L262 288L318 300L416 262" delay={2.5} duration={0.9} strokeWidth={2} />
      </Show>
    </>
  );
}

/* ── Compare: trying it on the line → trying it on the twin ───────────── */

function Line({ dashed, busy }: { dashed?: boolean; busy?: boolean }) {
  return (
    <g strokeDasharray={dashed ? "4 3" : undefined}>
      <path d="M0 66H520" />
      {[20, 150, 280, 410].map((x, i) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <rect width={90} height={56} className="fill-deep-soft" />
          <path d="M14 38H76" strokeOpacity={0.6} />
          <motion.rect
            y={30}
            width={8}
            height={16}
            className="fill-current"
            initial={false}
            animate={{ x: busy ? [24, 60, 34, 52, 24] : 40 }}
            transition={busy ? { duration: 3.4, repeat: Infinity, delay: i * 0.3, ease: "easeInOut" } : { duration: 0.4 }}
          />
          <path d="M14 14H40" strokeOpacity={0.4} />
        </g>
      ))}
    </g>
  );
}

function Compare({ on }: { on: boolean }) {
  return (
    <>
      <Move on={on} from={[60, 190]} to={[60, 320]}>
        <g className={cn("transition-colors duration-500", on ? "text-on-deep-muted" : "text-[#ef5350]")} stroke="currentColor">
          <Line busy={!on} />
        </g>
      </Move>
      <Move on={on} from={[60, 190]} to={[60, 190]}>
        <motion.g initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: 0.5 }}>
          <Line dashed busy={on} />
        </motion.g>
      </Move>
      <Draw on={on} d="M60 150V40" delay={0.7} duration={0.3} />
      <Draw on={on} d="M60 150H580" delay={0.7} duration={0.5} />
      {["M60 130C200 120 320 124 580 104", "M60 130C200 136 300 90 580 88", "M60 130C180 110 340 70 580 52"].map((d, i) => (
        <Draw key={d} on={on} d={d} delay={1.1 + i * 0.35} duration={1} strokeWidth={i === 2 ? 3 : 1.4} />
      ))}
      <Show on={on} delay={2.9}>
        <rect x={573} y={45} width={14} height={14} className="fill-current" />
      </Show>
    </>
  );
}

/* ── Vision: a camera that only records → one that recognises ─────────── */

const bracket = (x: number, y: number, w: number, h: number, c = 16) =>
  `M${x} ${y + c}V${y}H${x + c}M${x + w - c} ${y}H${x + w}V${y + c}M${x + w} ${y + h - c}V${y + h}H${x + w - c}M${x + c} ${y + h}H${x}V${y + h - c}`;

function Vision({ on }: { on: boolean }) {
  return (
    <>
      <rect x={50} y={40} width={540} height={350} className="fill-deep-soft" strokeOpacity={0.5} />
      <path d="M50 300H590M50 390L210 300M590 390L430 300M320 390V300" strokeOpacity={0.25} />
      <circle cx={72} cy={62} r={5} className="fill-current" />
      {/* Vehicle: mast, forks, cabin, body. */}
      <g transform="translate(110 178)" className="fill-deep" strokeWidth={1.6}>
        <path d="M34 86V22H104L122 86" />
        <path d="M14 86H146V140H14Z" />
        <path d="M156 10V150M166 10V150M166 146H214" />
        <circle cx={44} cy={146} r={20} />
        <circle cx={126} cy={146} r={20} />
      </g>
      {/* Person walking towards it. */}
      <motion.g
        animate={{ x: [60, 0, 60] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="fill-deep"
        strokeWidth={1.6}
      >
        <circle cx={440} cy={206} r={14} />
        <path d="M422 228H458V282H450V344H430V282H422Z" />
        <Show on={on} delay={0.6}>
          <path d={bracket(406, 180, 68, 176)} stroke={RED} strokeWidth={3} fill="none" />
        </Show>
        <Show on={on} delay={1}>
          <path d="M406 166h50v-22h-50z" fill={RED} stroke="none" />
          <path d="M414 155h34" stroke="#fff" strokeWidth={3} />
        </Show>
      </motion.g>
      <Show on={on} delay={0.3}>
        <path d={bracket(100, 176, 234, 180)} strokeWidth={3} />
      </Show>
      <Draw on={on} d="M340 268H400" delay={1.1} duration={0.4} strokeWidth={2} stroke={RED} />
      <Show on={on} delay={1.3}>
        <motion.path
          d="M534 60l20 34h-40zM534 72v10M534 87v2"
          stroke={RED}
          strokeWidth={2.5}
          animate={{ opacity: [1, 0.35, 1] }}
          transition={{ duration: 1.4, repeat: Infinity }}
        />
      </Show>
      {!on && <path d="M60 210H580" strokeOpacity={0.25} strokeDasharray="2 6" />}
    </>
  );
}

/* ── Tracking: where is it? → positions, trails and a guarded zone ───── */

const ROUTES: { pts: Pt[]; s: number }[] = [
  { pts: [[90, 330], [90, 210], [300, 210], [300, 330], [90, 330]], s: 14 },
  { pts: [[560, 90], [350, 90], [350, 360], [560, 360], [560, 90]], s: 18 },
];

function Tracking({ on }: { on: boolean }) {
  const inside: Pt[] = [[90, 90], [240, 90], [470, 90], [470, 225], [240, 225], [240, 90], [90, 90]];
  return (
    <>
      <rect x={50} y={40} width={540} height={360} className="fill-deep-soft" strokeOpacity={0.4} />
      {[[120, 120, 90, 60], [120, 240, 150, 60], [380, 250, 150, 80]].map(([x, y, w, h]) => (
        <rect key={`${x}${y}`} x={x} y={y} width={w} height={h} className="fill-deep" strokeOpacity={0.3} />
      ))}
      <path d="M50 210H590M330 40V400" strokeOpacity={0.12} strokeWidth={26} />
      {/* The restricted zone: only the vehicle inside it turns it red. */}
      <Show on={on} delay={0.4}>
        <rect x={410} y={120} width={120} height={120} strokeDasharray="7 5" strokeWidth={2} className="zone-watch" />
      </Show>
      {/* Problem: last seen somewhere here. */}
      <motion.g initial={false} animate={{ opacity: on ? 0 : 1 }} strokeDasharray="4 4">
        {([[150, 210], [330, 150], [470, 170], [340, 340]] as Pt[]).map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            animate={{ r: [16, 34, 16], strokeOpacity: [0.9, 0.3, 0.9] }}
            initial={{ r: 16 }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
          />
        ))}
      </motion.g>
      <Show on={on} delay={0.2}>
        {[...ROUTES, { pts: inside, s: 12 }].map(({ pts, s }, i) => {
          const len = pts.slice(1).map((p, j) => Math.hypot(p[0] - pts[j][0], p[1] - pts[j][1]));
          const sum = len.reduce((a, b) => a + b, 0);
          const times = [0, ...len.map((_, j) => len.slice(0, j + 1).reduce((a, b) => a + b, 0) / sum)];
          return (
            <g key={i}>
              <path d={`M${pts.map((p) => p.join(" ")).join("L")}`} strokeOpacity={0.45} strokeDasharray="2 6" />
              <motion.g
                animate={{ x: pts.map((p) => p[0]), y: pts.map((p) => p[1]) }}
                transition={{ duration: s, times, repeat: Infinity, ease: "linear" }}
              >
                <rect x={-14} y={-14} width={28} height={28} strokeOpacity={0.5} />
                <rect x={-7} y={-7} width={14} height={14} className="fill-current" />
              </motion.g>
            </g>
          );
        })}
      </Show>
    </>
  );
}

/* ── Command: separate systems → one screen ───────────────────────────── */

const PANES: { w: number; h: number; from: Pt; to: Pt; k: number }[] = [
  { w: 300, h: 180, from: [40, 40], to: [110, 100], k: 0 },
  { w: 108, h: 84, from: [470, 30], to: [422, 100], k: 1 },
  { w: 108, h: 84, from: [500, 180], to: [422, 196], k: 2 },
  { w: 142, h: 60, from: [60, 320], to: [110, 292], k: 3 },
  { w: 142, h: 60, from: [260, 270], to: [268, 292], k: 4 },
  { w: 108, h: 60, from: [470, 340], to: [422, 292], k: 5 },
];

function Command({ on }: { on: boolean }) {
  return (
    <>
      <Show on={on} delay={0.7}>
        <rect x={92} y={56} width={456} height={314} className="fill-deep" strokeWidth={2} />
        <path d="M92 86H548M280 370V404M360 370V404M240 404H400" />
        <rect x={106} y={66} width={10} height={10} className="fill-current" />
      </Show>
      {PANES.map((p) => (
        <Move key={p.k} on={on} from={p.from} to={p.to} delay={p.k * 0.07}>
          <rect width={p.w} height={p.h} className="fill-deep-soft" strokeDasharray={dash(on)} />
          {p.k === 0 && (
            <>
              <path d="M20 60H280M20 120H280M90 20V160M190 20V160" strokeOpacity={0.2} />
              <path d="M40 140V60H190V120H260" strokeDasharray="3 5" strokeOpacity={0.6} />
              {([[40, 90], [190, 90], [250, 120]] as Pt[]).map(([x, y], i) => (
                <rect key={x} x={x - 6} y={y - 6} width={12} height={12} fill={on && i === 1 ? RED : "currentColor"} stroke="none" />
              ))}
            </>
          )}
          {p.k === 1 && <path d="M12 66l20 -22l18 12l22 -30l24 14" />}
          {p.k === 2 && <path d="M14 20h80M14 38h56M14 56h70" strokeOpacity={0.6} />}
          {p.k === 3 && <path d={BARS.map((h, i) => `M${24 + i * 22} 52v-${h * 0.8}`).join("")} strokeWidth={9} strokeOpacity={0.6} />}
          {p.k === 4 && <path d="M14 20h100M14 40h70" strokeOpacity={0.6} />}
          {p.k === 5 && (
            <motion.path
              d="M54 14l18 32h-36zM54 26v9M54 40v1"
              stroke={on ? RED : "currentColor"}
              strokeWidth={2}
              animate={{ opacity: on ? [1, 0.4, 1] : 1 }}
              transition={on ? { duration: 1.4, repeat: Infinity, delay: 1.4 } : { duration: 0.2 }}
            />
          )}
        </Move>
      ))}
    </>
  );
}

/* ── Monitoring: sites on their own → one data layer ──────────────────── */

function Monitoring({ on }: { on: boolean }) {
  return (
    <>
      {[0, 1, 2, 3].map((i) => {
        const x = 110 + i * 140;
        return (
          <g key={i}>
            <rect x={x - 52} y={50} width={104} height={118} strokeDasharray={dash(on)} strokeOpacity={0.5} className="fill-deep-soft" />
            {i % 2 === 0 ? (
              <>
                <path d={`M${x - 22} 150L${x} 72L${x + 22} 150M${x - 30} 96H${x + 30}M${x - 16} 124H${x + 16}M${x - 11} 111L${x + 16} 124M${x + 11} 111L${x - 16} 124`} />
              </>
            ) : (
              <path d={`M${x - 32} 150V104H${x - 6}V80H${x + 10}V104H${x + 32}V150ZM${x - 20} 120H${x + 20}M${x - 20} 134H${x + 20}`} />
            )}
            {/* Its own local reading, going nowhere. */}
            <motion.g initial={false} animate={{ opacity: on ? 0 : 1 }}>
              <path d={`M${x} 168V204`} strokeDasharray="3 4" />
              <rect x={x - 5} y={204} width={10} height={10} />
            </motion.g>
            <Draw on={on} d={`M${x} 168V274`} delay={0.2 + i * 0.12} duration={0.6} />
            <path
              d={`M${x} 168V274`}
              strokeWidth={3}
              className={cn("packet-run transition-opacity duration-500", on ? "opacity-100 delay-1000" : "opacity-0")}
            />
          </g>
        );
      })}
      <g transform="translate(320 330)">
        {[0, 1].map((n) => (
          <motion.path
            key={n}
            d="M-250 0L-190 -56H250L190 0Z"
            initial={false}
            animate={{ y: on ? n * -14 : 20, opacity: on ? 1 : n ? 0 : 0.3 }}
            transition={{ duration: 0.8, ease: INOUT, delay: on ? 0.5 + n * 0.15 : 0 }}
            strokeDasharray={dash(on)}
            className="fill-deep-soft"
          />
        ))}
        <Draw on={on} d="M-170 -34l60 -8l50 4l50 -14l60 10l50 -12l80 6" delay={1.2} duration={1.2} strokeWidth={2} />
      </g>
    </>
  );
}

/* ── Energy: one meter for everything → each asset's share ────────────── */

const SHARES = [96, 34, 62, 22, 46];
function Energy({ on }: { on: boolean }) {
  const total = SHARES.reduce((a, b) => a + b, 0);
  const starts = SHARES.map((_, i) => SHARES.slice(0, i).reduce((a, b) => a + b, 0));
  return (
    <>
      <rect x={60} y={220 - total / 2} width={64} height={total} className="fill-deep-soft" strokeDasharray={dash(on)} />
      <motion.rect
        x={60}
        width={64}
        stroke="none"
        className="fill-current"
        fillOpacity={0.35}
        animate={on ? { y: 220 - total / 2, height: total } : { y: [150, 110, 170, 150], height: [200, 240, 180, 200] }}
        initial={{ y: 150, height: 200 }}
        transition={on ? { duration: 0.5 } : { duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      {!on && <path d="M160 220H560" strokeDasharray="4 6" strokeOpacity={0.4} />}
      {SHARES.map((s, i) => {
        const y0 = 220 - total / 2 + starts[i] + s / 2;
        const y1 = 34 + starts[i] + i * 28 + s / 2;
        return (
          <g key={i}>
            <motion.path
              d={`M128 ${y0}C300 ${y0} 300 ${y1} 470 ${y1}`}
              strokeWidth={s - 4}
              initial={false}
              animate={{ pathLength: on ? 1 : 0, opacity: on ? (i === 0 ? 0.5 : 0.22) : 0 }}
              transition={{ duration: on ? 1.1 : 0.3, ease: INOUT, delay: on ? 0.3 + i * 0.12 : 0 }}
            />
            <motion.g initial={false} animate={{ opacity: on ? 1 : 0.3 }} transition={{ duration: 0.4, delay: on ? 1.1 + i * 0.12 : 0 }}>
              <rect x={490} y={y1 - 17} width={70} height={34} className="fill-deep-soft" strokeDasharray={dash(on)} />
              <path d={`M502 ${y1 + 6}h${10 + s * 0.38}`} strokeWidth={5} strokeOpacity={on ? 1 : 0} />
              <path d={`M502 ${y1 - 6}h24`} strokeOpacity={0.5} />
            </motion.g>
          </g>
        );
      })}
    </>
  );
}

/* ── States: two reports a shift → every stop on the record ───────────── */

const RUNS: Pt[][] = [
  [[0, 130], [154, 300], [318, 460]],
  [[0, 60], [72, 250], [290, 460]],
  [[0, 210], [226, 380], [410, 460]],
  [[0, 90], [120, 330], [342, 460]],
];

function States({ on }: { on: boolean }) {
  return (
    <>
      {RUNS.map((runs, r) => {
        const y = 70 + r * 76;
        return (
          <g key={r} transform={`translate(110 ${y})`}>
            <path d="M-54 6h28v28h-28zM-47 26l6 -10l5 6l4 -8" />
            <path d="M0 0H460V40H0Z" strokeDasharray={dash(on)} strokeOpacity={0.4} className="fill-deep-soft" />
            {runs.map(([a, b], i) => (
              <g key={i}>
                <motion.rect
                  x={a}
                  y={6}
                  width={b - a}
                  height={28}
                  className="fill-current"
                  stroke="none"
                  style={{ originX: 0 }}
                  initial={false}
                  animate={{ scaleX: on ? 1 : 0, fillOpacity: 0.55 }}
                  transition={{ duration: on ? (b - a) / 260 : 0.2, ease: "linear", delay: on ? 0.3 + a / 260 : 0 }}
                />
                {runs[i + 1] && (
                  <motion.rect
                    x={b + 3}
                    y={0}
                    width={runs[i + 1][0] - b - 6}
                    height={40}
                    fill={RED}
                    stroke="none"
                    initial={false}
                    animate={{ opacity: on ? 1 : 0 }}
                    transition={{ duration: 0.2, delay: on ? 0.3 + b / 260 : 0 }}
                  />
                )}
              </g>
            ))}
          </g>
        );
      })}
      {/* Reports at the start and end of the shift. */}
      {[110, 570].map((x) => (
        <motion.g key={x} initial={false} animate={{ opacity: on ? 0.3 : 1 }}>
          <path d={`M${x} 46V356`} strokeWidth={2} />
          <path d={`M${x - 13} 366h26v34h-26zM${x - 6} 376h12M${x - 6} 384h12M${x - 6} 392h7`} className="fill-deep" />
        </motion.g>
      ))}
      <motion.path
        d="M0 46V356"
        strokeWidth={2}
        initial={false}
        animate={{ x: on ? [110, 570] : 110, opacity: on ? [0, 1, 1, 0] : 0 }}
        transition={on ? { duration: 460 / 260, delay: 0.3, ease: "linear" } : { duration: 0 }}
      />
    </>
  );
}

const FIGURES: Record<CapabilityVisual, React.ComponentType<{ on: boolean }>> = {
  twin: Twin,
  condition: Condition,
  process: Process,
  agent: Agent,
  compare: Compare,
  vision: Vision,
  tracking: Tracking,
  command: Command,
  monitoring: Monitoring,
  energy: Energy,
  states: States,
};

export function CapabilityFigure({ visual, on, className }: { visual: CapabilityVisual; on: boolean; className?: string }) {
  const Figure = FIGURES[visual];
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinejoin="round"
      className={cn("w-full transition-colors duration-700", on ? "text-accent-on-deep" : "text-on-deep-muted", className)}
    >
      <Figure on={on} />
    </svg>
  );
}
