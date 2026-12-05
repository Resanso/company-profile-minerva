"use client";

import { createContext, useContext } from "react";
import { motion } from "motion/react";
import { EASE_OUT } from "@/components/motion";

/**
 * Isometric line-art primitives, after the scene engine on hire.ada4career.com.
 *
 * World units: x runs down-right, y down-left, z up. Every body takes a
 * `state` — the same element moves through hidden → on → hl (highlighted in
 * the signal colour) → alert as a scene's chapters advance, so the drawing
 * itself tells the story. Colours are hex (not CSS vars) so motion can
 * interpolate them.
 */

export type IsoState = "hidden" | "dim" | "on" | "hl" | "alert";
type Pt = [number, number, number];

const DARK = {
  top: "#1a2535",
  left: "#121b28",
  right: "#0d141e",
  line: "#3a4860",
  lineSoft: "#2a3547",
  signal: "#2dd4bf",
  signalFill: "#123a3c",
  alert: "#ef5350",
  alertFill: "#3a1a1f",
  text: "#e2e8f0",
  muted: "#94a3b8",
  dot: "#24324a",
  zone: "#101824",
  zoneHl: "#0f2a2c",
  zoneAlert: "#2a1418",
  plate: "#0b111a",
};

/** Light "engineering drawing" palette: navy line on white, signal blue, red only for alerts. */
const LIGHT: typeof DARK = {
  top: "#ffffff",
  left: "#e9eff6",
  right: "#d3deea",
  line: "#07182c",
  lineSoft: "#b4c2d3",
  signal: "#0873bf",
  signalFill: "#dcebf8",
  alert: "#d32f2f",
  alertFill: "#fbe3e3",
  text: "#07182c",
  muted: "#5b6b7f",
  dot: "#d6dee8",
  zone: "#f5f8fb",
  zoneHl: "#e7f1fb",
  zoneAlert: "#fdeeee",
  plate: "#ffffff",
};

export type IsoPalette = typeof DARK;
export const ISO_COLORS = DARK;
export const ISO_PALETTES = { dark: DARK, light: LIGHT };

const PaletteContext = createContext<IsoPalette>(DARK);
/** Wrap a scene to switch its palette (SceneLoop does this). */
export const IsoPaletteProvider = PaletteContext.Provider;
export function usePalette() {
  return useContext(PaletteContext);
}

type Projection = { s: number; ox: number; oy: number };
const IsoContext = createContext<Projection>({ s: 13, ox: 320, oy: 70 });

export function useIso() {
  const { s, ox, oy } = useContext(IsoContext);
  const p = (x: number, y: number, z = 0): [number, number] => [
    ox + (x - y) * s * 0.866,
    oy + (x + y) * s * 0.5 - z * s,
  ];
  const pts = (list: Pt[]) =>
    list
      .map(([x, y, z]) => p(x, y, z))
      .map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`)
      .join(" ");
  /** Screen-space offset of a world-space move, for animating whole groups. */
  const delta = (dx: number, dy: number) => ({ x: (dx - dy) * s * 0.866, y: (dx + dy) * s * 0.5 });
  return { p, pts, delta, s };
}

const T = { duration: 0.6, ease: EASE_OUT };

function visible(state: IsoState) {
  return state === "hidden" ? 0 : state === "dim" ? 0.3 : 1;
}

function strokeFor(state: IsoState, C: IsoPalette) {
  return state === "hl" ? C.signal : state === "alert" ? C.alert : C.line;
}

function topFor(state: IsoState, C: IsoPalette) {
  return state === "hl" ? C.signalFill : state === "alert" ? C.alertFill : C.top;
}

/** Wrapper that fades a body in or out and drops it into place. */
export function Body({ state, children }: { state: IsoState; children: React.ReactNode }) {
  return (
    <motion.g
      initial={false}
      animate={{ opacity: visible(state), y: state === "hidden" ? -10 : 0 }}
      transition={T}
      style={{ pointerEvents: "none" }}
    >
      {children}
    </motion.g>
  );
}

/** Root stage: sets the projection and draws the dotted floor backdrop. */
export function IsoStage({
  s = 13,
  ox = 320,
  oy = 70,
  label,
  className,
  children,
}: Partial<Projection> & { label: string; className?: string; children: React.ReactNode }) {
  const C = usePalette();
  // Stable id (no useId): identical patterns may share it, and it can never drift between server and client.
  const id = C === LIGHT ? "light" : "dark";
  return (
    <IsoContext.Provider value={{ s, ox, oy }}>
      <svg viewBox="0 0 640 360" role="img" aria-label={label} className={className}>
        <defs>
          <pattern id={`iso-dots-${id}`} width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.8" fill={C.dot} />
          </pattern>
        </defs>
        <rect width="640" height="360" fill={`url(#iso-dots-${id})`} />
        <g strokeLinejoin="round" strokeLinecap="round">
          {children}
        </g>
      </svg>
    </IsoContext.Provider>
  );
}

/** A rectangular solid. The workhorse: machines, cabinets, racks, plinths. */
export function Box({
  x,
  y,
  z = 0,
  w,
  d,
  h,
  state = "on",
}: {
  x: number;
  y: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  state?: IsoState;
}) {
  const { pts } = useIso();
  const C = usePalette();
  const stroke = strokeFor(state, C);
  const faces = {
    left: pts([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]]),
    right: pts([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]]),
    top: pts([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]]),
  };
  return (
    <Body state={state}>
      <motion.polygon points={faces.left} initial={false} animate={{ fill: C.left, stroke }} transition={T} strokeWidth={1} />
      <motion.polygon points={faces.right} initial={false} animate={{ fill: C.right, stroke }} transition={T} strokeWidth={1} />
      <motion.polygon points={faces.top} initial={false} animate={{ fill: topFor(state, C), stroke }} transition={T} strokeWidth={1} />
    </Body>
  );
}

/** Wireframe box with no fill — used for the digital twin. */
export function Wire({
  x,
  y,
  z = 0,
  w,
  d,
  h,
  state = "on",
}: {
  x: number;
  y: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  state?: IsoState;
}) {
  const { pts } = useIso();
  const C = usePalette();
  const stroke = state === "alert" ? C.alert : C.signal;
  const top = pts([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]]);
  const left = pts([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]]);
  const right = pts([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]]);
  return (
    <Body state={state}>
      {[left, right, top].map((points, i) => (
        <motion.polygon
          key={i}
          points={points}
          fill="none"
          initial={false}
          animate={{ stroke }}
          transition={T}
          strokeWidth={1}
          strokeDasharray="3 3"
        />
      ))}
    </Body>
  );
}

/** A flat floor area — plates, aisles, and (dashed, animated) geofence zones. */
export function Zone({
  x,
  y,
  w,
  d,
  state = "on",
  dashed = false,
}: {
  x: number;
  y: number;
  w: number;
  d: number;
  state?: IsoState;
  dashed?: boolean;
}) {
  const { pts } = useIso();
  const C = usePalette();
  const active = state === "hl" || state === "alert";
  return (
    <Body state={state}>
      <motion.polygon
        points={pts([[x, y, 0], [x + w, y, 0], [x + w, y + d, 0], [x, y + d, 0]])}
        initial={false}
        animate={{
          stroke: dashed ? strokeFor(state === "on" ? "on" : state, C) : C.lineSoft,
          fill: state === "alert" ? C.zoneAlert : state === "hl" && dashed ? C.zoneHl : C.zone,
          strokeDashoffset: dashed && active ? [0, -14] : 0,
        }}
        transition={{ ...T, strokeDashoffset: { duration: 0.8, repeat: Infinity, ease: "linear" } }}
        strokeWidth={1}
        strokeDasharray={dashed ? "5 2" : undefined}
      />
    </Body>
  );
}

/** Radio waves expanding from a point — 5G small cells, trackers. */
export function Signal({ x, y, z, state = "on" }: { x: number; y: number; z: number; state?: IsoState }) {
  const { p } = useIso();
  const C = usePalette();
  const [cx, cy] = p(x, y, z);
  const active = state === "on" || state === "hl";
  return (
    <Body state={state}>
      {active &&
        [0, 0.6, 1.2].map((delay) => (
          <motion.ellipse
            key={delay}
            cx={cx}
            cy={cy}
            fill="none"
            stroke={C.signal}
            strokeWidth={1}
            initial={{ rx: 2, ry: 1, opacity: 0.9 }}
            animate={{ rx: 34, ry: 17, opacity: 0 }}
            transition={{ duration: 1.8, delay, repeat: Infinity, ease: "easeOut" }}
          />
        ))}
      <circle cx={cx} cy={cy} r={2.5} fill={C.signal} />
    </Body>
  );
}

/** A data packet travelling between two world points, on a loop. */
export function Packet({
  from,
  to,
  state = "on",
  delay = 0,
  color,
}: {
  from: Pt;
  to: Pt;
  state?: IsoState;
  delay?: number;
  color?: string;
}) {
  const { p } = useIso();
  const C = usePalette();
  const [x1, y1] = p(...from);
  const [x2, y2] = p(...to);
  if (state === "hidden") return null;
  color ??= C.signal;
  return (
    <g>
      <motion.line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeOpacity={0.35}
        strokeWidth={1}
        strokeDasharray="2 4"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
      />
      <motion.rect
        width={5}
        height={5}
        x={-2.5}
        y={-2.5}
        fill={color}
        initial={{ translateX: x1, translateY: y1, opacity: 0 }}
        animate={{ translateX: [x1, x2], translateY: [y1, y2], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 1.6, delay, repeat: Infinity, ease: "easeInOut" }}
      />
    </g>
  );
}

/** A thin dashed tag line from an asset to wherever its data is modelled. */
export function Tag({ from, to, state = "on" }: { from: Pt; to: Pt; state?: IsoState }) {
  const { p } = useIso();
  const C = usePalette();
  const [x1, y1] = p(...from);
  const [x2, y2] = p(...to);
  return (
    <Body state={state}>
      <motion.path
        d={`M${x1},${y1} L${x2},${y2}`}
        fill="none"
        stroke={C.signal}
        strokeWidth={1}
        strokeDasharray="2 3"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: state === "hidden" ? 0 : 1 }}
        transition={{ duration: 0.8, ease: EASE_OUT }}
      />
    </Body>
  );
}

/** Label chip on a stalk, anchored to a world point (ADA-style pin). */
export function Pin({
  x,
  y,
  z,
  text,
  state = "on",
  side = "right",
}: {
  x: number;
  y: number;
  z: number;
  text: string;
  state?: IsoState;
  side?: "left" | "right";
}) {
  const { p } = useIso();
  const C = usePalette();
  const [ax, ay] = p(x, y, z);
  const width = text.length * 5.6 + 16;
  const lx = side === "right" ? ax + 10 : ax - 10 - width;
  const ly = ay - 34;
  const color = state === "alert" ? C.alert : C.signal;
  return (
    <Body state={state === "hidden" ? "hidden" : "on"}>
      <line x1={ax} y1={ay} x2={side === "right" ? lx : lx + width} y2={ly + 9} stroke={color} strokeWidth={1} />
      <circle cx={ax} cy={ay} r={2.5} fill={color} />
      <rect x={lx} y={ly} width={width} height={18} fill={C.plate} stroke={color} strokeWidth={1} />
      <text
        x={lx + 8}
        y={ly + 12.5}
        fill={C.text}
        fontSize={10}
        fontFamily="var(--font-inter), system-ui, sans-serif"
        letterSpacing={0.3}
      >
        {text}
      </text>
    </Body>
  );
}

/**
 * Upright panel facing the viewer (a dashboard / command-center screen).
 * `content` draws on its front face: a trend line, a map dot, an alert bar.
 */
export function Screen({
  x,
  y,
  w,
  h,
  z = 0,
  state = "on",
  content = "chart",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  z?: number;
  state?: IsoState;
  content?: "chart" | "map" | "alert" | "none";
}) {
  const { p, pts } = useIso();
  const C = usePalette();
  const face = (u: number, v: number) => p(x + w * u, y + 0.3, z + h * v);
  const line = (fn: (u: number) => number) =>
    Array.from({ length: 12 }, (_, i) => face(0.08 + (0.84 * i) / 11, fn(i / 11)))
      .map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`)
      .join(" ");
  const active = state === "hl" || state === "alert";
  const color = state === "alert" ? C.alert : C.signal;

  return (
    <Body state={state}>
      <Box x={x} y={y} z={z} w={w} d={0.3} h={h} state={state === "alert" ? "alert" : state === "hl" ? "hl" : "on"} />
      {/* bezel rows */}
      {[0.82, 0.18].map((v) => (
        <polyline key={v} points={line(() => v)} fill="none" stroke={C.lineSoft} strokeWidth={1} />
      ))}
      {content === "chart" && (
        <motion.polyline
          points={line((u) => 0.35 + 0.25 * Math.sin(u * 6) * (0.4 + u * 0.6))}
          fill="none"
          stroke={active ? color : C.muted}
          strokeWidth={1.2}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: active ? 1 : 0.6 }}
          transition={{ duration: 1.2, ease: EASE_OUT }}
        />
      )}
      {content === "map" && (
        <>
          <polyline points={pts([[x + w * 0.2, y + 0.3, z + h * 0.3], [x + w * 0.8, y + 0.3, z + h * 0.3]])} stroke={C.lineSoft} strokeWidth={1} />
          <motion.circle
            r={2.5}
            fill={color}
            initial={false}
            animate={{ cx: [face(0.25, 0.5)[0], face(0.7, 0.5)[0]], cy: [face(0.25, 0.5)[1], face(0.7, 0.5)[1]] }}
            transition={{ duration: 2.4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          />
          <polygon
            points={[face(0.62, 0.3), face(0.9, 0.3), face(0.9, 0.7), face(0.62, 0.7)].map(([a, b]) => `${a},${b}`).join(" ")}
            fill="none"
            stroke={state === "alert" ? C.alert : C.muted}
            strokeDasharray="2 2"
            strokeWidth={1}
          />
        </>
      )}
      {content === "alert" && (
        <motion.polygon
          points={[face(0.1, 0.32), face(0.9, 0.32), face(0.9, 0.68), face(0.1, 0.68)].map(([a, b]) => `${a},${b}`).join(" ")}
          fill={C.alert}
          initial={false}
          animate={{ opacity: state === "alert" ? [0.25, 0.7, 0.25] : 0.15 }}
          transition={{ duration: 1, repeat: state === "alert" ? Infinity : 0 }}
        />
      )}
    </Body>
  );
}

/** A standing person (operator, pedestrian). */
export function Person({ x, y, state = "on" }: { x: number; y: number; state?: IsoState }) {
  const { p } = useIso();
  const C = usePalette();
  const [hx, hy] = p(x + 0.25, y + 0.25, 1.95);
  return (
    <Body state={state}>
      <Box x={x} y={y} w={0.5} h={1.5} d={0.5} state={state === "alert" ? "alert" : state === "hl" ? "hl" : "on"} />
      <motion.circle cx={hx} cy={hy} r={3.4} initial={false} animate={{ fill: topFor(state, C), stroke: strokeFor(state, C) }} transition={T} strokeWidth={1} />
    </Body>
  );
}

/** Camera field of view on the floor, sweeping out from a point. */
export function Cone({
  from,
  to1,
  to2,
  state = "on",
}: {
  from: Pt;
  to1: Pt;
  to2: Pt;
  state?: IsoState;
}) {
  const { pts } = useIso();
  const C = usePalette();
  const color = state === "alert" ? C.alert : C.signal;
  return (
    <Body state={state}>
      <motion.polygon
        points={pts([from, to1, to2])}
        initial={false}
        animate={{ fill: color, fillOpacity: state === "hl" || state === "alert" ? [0.08, 0.2, 0.08] : 0.06, stroke: color }}
        transition={{ ...T, fillOpacity: { duration: 1.6, repeat: Infinity } }}
        strokeWidth={1}
        strokeOpacity={0.5}
        strokeDasharray="3 3"
      />
    </Body>
  );
}
