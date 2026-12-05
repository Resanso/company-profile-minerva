"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const TEAL = "#0ed5c4";
const LINE = "rgba(255,255,255,0.28)";

/**
 * Small line drawings that keep the closing "Explore" band alive: each tile
 * gets its own quiet loop (about: a block drawn as a twin; why: a sensor
 * trace; team: people linked by a passing signal; contact: a signal sent
 * out). They run only while on screen and hold still under reduced motion.
 */
export function ExploreGlyph({ kind }: { kind: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { amount: 0.6 });
  const reduced = useReducedMotion();
  const on = inView && !reduced;
  const loop = (duration: number, delay = 0) =>
    on ? { duration, delay, repeat: Infinity, ease: "easeInOut" as const } : { duration: 0 };

  return (
    <svg ref={ref} viewBox="0 0 120 64" className="h-16 w-[7.5rem]" aria-hidden fill="none" strokeLinecap="round">
      {kind === 0 && (
        <>
          {/* A block, and its twin drawing itself above it. */}
          <path d="M40 46 l20 -10 l20 10 l-20 10 z M40 46 v-12 l20 -10 l20 10 v12 M60 36 v20" stroke={LINE} />
          <motion.path
            d="M40 22 l20 -10 l20 10 l-20 10 z M40 22 v12 M80 22 v12 M60 32 v4"
            stroke={TEAL}
            strokeDasharray="3 3"
            initial={{ pathLength: 1, opacity: 1 }}
            animate={on ? { pathLength: [0, 1, 1, 0], opacity: [0, 1, 1, 0] } : { pathLength: 1, opacity: 1 }}
            transition={loop(4.5)}
          />
        </>
      )}
      {kind === 1 && (
        <>
          {/* A sensor trace scrolling past a threshold line. */}
          <line x1={0} x2={120} y1={20} y2={20} stroke={LINE} strokeDasharray="2 3" />
          <motion.polyline
            points={Array.from({ length: 31 }, (_, i) => `${i * 8},${(38 + Math.sin(i * 0.9) * 8 + (i % 7 === 3 ? -14 : 0)).toFixed(1)}`).join(" ")}
            stroke={TEAL}
            strokeWidth={1.4}
            initial={{ x: 0 }}
            animate={on ? { x: [0, -56] } : { x: 0 }}
            transition={on ? { duration: 3.2, repeat: Infinity, ease: "linear" } : { duration: 0 }}
          />
        </>
      )}
      {kind === 2 && (
        <>
          {/* Three people, a signal passing between them. */}
          {[24, 60, 96].map((x) => (
            <g key={x} stroke={LINE}>
              <circle cx={x} cy={24} r={6} />
              <path d={`M${x - 11} 48 c0 -10 22 -10 22 0`} />
            </g>
          ))}
          <path d="M30 24 H54 M66 24 H90" stroke={LINE} strokeDasharray="2 3" />
          <motion.circle
            r={2.5}
            cy={24}
            fill={TEAL}
            initial={{ cx: 30 }}
            animate={on ? { cx: [30, 54, 66, 90, 66, 54, 30] } : { cx: 60 }}
            transition={loop(4)}
          />
        </>
      )}
      {kind === 3 && (
        <>
          {/* A signal sent out — rings from a point, toward the arrow. */}
          <circle cx={30} cy={32} r={3} fill={TEAL} />
          {[0, 0.8, 1.6].map((d) => (
            <motion.circle
              key={d}
              cx={30}
              cy={32}
              stroke={TEAL}
              initial={{ r: 3, opacity: 0 }}
              animate={on ? { r: [3, 26], opacity: [0.8, 0] } : { r: 14, opacity: 0.3 }}
              transition={on ? { duration: 2.4, delay: d, repeat: Infinity, ease: "easeOut" } : { duration: 0 }}
            />
          ))}
          <motion.path
            d="M64 32 H104 M96 24 l8 8 l-8 8"
            stroke={LINE}
            strokeWidth={1.2}
            animate={on ? { x: [0, 6, 0] } : { x: 0 }}
            transition={loop(2.4)}
          />
        </>
      )}
    </svg>
  );
}
