"use client";

import { motion } from "motion/react";
import type { Content } from "@/data/content";
import { EASE_OUT } from "@/components/motion";
import {
  Box,
  Cone,
  ISO_COLORS,
  IsoStage,
  Packet,
  Person,
  Pin,
  Screen,
  Signal,
  Tag,
  Wire,
  Zone,
  useIso,
  type IsoState,
} from "@/components/iso/primitives";

/**
 * Isometric scenes. Each takes the current chapter (`step`) and maps it to a
 * state per element: elements appear when their chapter arrives, are
 * highlighted while it is current, stay on afterwards, and alert where the
 * story calls for it. Chapter counts must match the data they illustrate
 * (the 7-stage chain on home, each project's pipeline).
 */

type IsoText = Content["ui"]["iso"];

/** State for an element that appears at `from`, is highlighted at `hl`, alerts at `alert`. */
function st(step: number, from: number, hl: number[] = [], alert: number[] = []): IsoState {
  if (step < from) return "hidden";
  if (alert.includes(step)) return "alert";
  if (hl.includes(step)) return "hl";
  return "on";
}

/* ── Shared plant: aluminium casthouse floor ─────────────────────────── */

type PlantStates = {
  plant: IsoState;
  plc: IsoState;
  sensors: IsoState;
  edge: IsoState;
  twin: IsoState;
  twinAlert?: boolean;
};

const FURNACE = { x: 2, y: 2, w: 4, d: 4, h: 3 };
const CASTING = { x: 7, y: 3, w: 8, d: 1.6, h: 1.1 };
const HOMOG = { x: 10, y: 8, w: 4, d: 3, h: 2.4 };
const PLC = { x: 2, y: 10, w: 1.6, d: 1, h: 3.2 };
const EDGE = { x: 6, y: 12, w: 2, d: 1.5, h: 1.2 };
const SENSORS: [number, number, number][] = [
  [4.6, 2.4, 3],
  [9.5, 3.4, 1.1],
  [11.5, 8.6, 2.4],
];
const TWIN_Z = 6.5;

function Plant({ s }: { s: PlantStates }) {
  const sensorBox = (pt: [number, number, number], i: number) => (
    <Box key={i} x={pt[0]} y={pt[1]} z={pt[2]} w={0.6} d={0.6} h={0.5} state={s.sensors} />
  );
  return (
    <>
      <Zone x={0} y={0} w={20} d={18} state="on" />
      <Box {...FURNACE} state={s.plant} />
      <Box x={3.3} y={3.3} z={3} w={1.4} d={1.4} h={2} state={s.plant} />
      <Box {...CASTING} state={s.plant} />
      {[8.2, 10.4, 12.6].map((x) => (
        <Box key={x} x={x} y={3.4} z={1.1} w={1.2} d={0.8} h={0.35} state={s.plant} />
      ))}
      <Box {...HOMOG} state={s.plant} />
      <Box {...PLC} state={s.plc} />
      <Box {...EDGE} state={s.edge} />
      {SENSORS.map(sensorBox)}
      {/* Digital twin: a wireframe of the plant floating above it. */}
      <Wire {...FURNACE} z={TWIN_Z} state={s.twinAlert ? "alert" : s.twin} />
      <Wire {...CASTING} z={TWIN_Z} state={s.twin} />
      <Wire {...HOMOG} z={TWIN_Z} state={s.twin} />
    </>
  );
}

const top = (b: { x: number; y: number; w: number; d: number; h: number }, z = 0): [number, number, number] => [
  b.x + b.w / 2,
  b.y + b.d / 2,
  z + b.h,
];

/* ── Home hero: the 7-stage industrial intelligence chain ───────────── */

export function HeroScene({ step, t, label }: { step: number; t: IsoText; label: string }) {
  const tower: [number, number, number] = [17.25, 2.25, 6.8];
  return (
    <IsoStage s={11} ox={330} oy={95} label={label} className="h-full w-full">
      <Plant
        s={{
          plant: st(step, 0, [0]),
          plc: st(step, 1, [1]),
          sensors: st(step, 1, [1, 2]),
          edge: st(step, 2, [2]),
          twin: st(step, 3, [3, 4]),
          twinAlert: step === 5,
        }}
      />
      <Box x={17} y={2} w={0.5} d={0.5} h={6.5} state={st(step, 1, [1])} />
      <Signal x={tower[0]} y={tower[1]} z={tower[2]} state={st(step, 1, [1, 2])} />
      <Screen x={11} y={15} w={5} h={3.2} state={st(step, 4, [4], [5])} content={step === 5 ? "alert" : "chart"} />
      <Person x={9} y={16.5} state={st(step, 0, [6])} />

      {step === 1 && SENSORS.map((sp, i) => <Packet key={i} from={sp} to={tower} delay={i * 0.4} />)}
      {step === 2 && (
        <>
          <Packet from={tower} to={top(EDGE)} />
          {[FURNACE, CASTING, HOMOG].map((b, i) => (
            <Tag key={i} from={top(b)} to={top(EDGE)} />
          ))}
        </>
      )}
      {(step === 3 || step === 4) &&
        [FURNACE, CASTING, HOMOG].map((b, i) => <Packet key={i} from={top(b)} to={[b.x + b.w / 2, b.y + b.d / 2, TWIN_Z]} delay={i * 0.3} />)}
      {step === 4 && <Packet from={top(HOMOG, TWIN_Z)} to={[13.5, 15.3, 2]} />}
      {step === 6 && (
        <>
          <Packet from={[13.5, 15.3, 2]} to={[9.25, 16.75, 1.8]} />
          <Packet from={[9.25, 16.75, 1.8]} to={top(FURNACE)} delay={0.8} />
        </>
      )}

      <Pin x={tower[0]} y={tower[1]} z={tower[2]} text={t.connectivity} side="left" state={step === 1 ? "on" : "hidden"} />
      <Pin {...xyz(top(EDGE))} text={t.edge} state={step === 2 ? "on" : "hidden"} />
      <Pin {...xyz(top(CASTING, TWIN_Z))} text={t.twin} state={step === 3 ? "on" : "hidden"} />
      <Pin x={13.5} y={15.3} z={3.2} text="MINERVA" state={step === 4 ? "on" : "hidden"} />
      <Pin {...xyz(top(FURNACE, TWIN_Z))} text={t.anomaly} side="left" state={step === 5 ? "alert" : "hidden"} />
      <Pin x={9.25} y={16.75} z={2} text={t.operator} side="left" state={step === 6 ? "on" : "hidden"} />
    </IsoStage>
  );
}

const xyz = ([x, y, z]: [number, number, number]) => ({ x, y, z });

/* ── Project: aluminium processing plant (5-step pipeline) ──────────── */

function AluminiumScene({ step, t, label }: { step: number; t: IsoText; label: string }) {
  return (
    <IsoStage s={11} ox={330} oy={95} label={label} className="h-full w-full">
      <Plant
        s={{
          plant: st(step, 0, []),
          plc: st(step, 0, [0]),
          sensors: st(step, 0, [0]),
          edge: st(step, 0, [0, 1]),
          twin: st(step, 2, [2, 3]),
        }}
      />
      <Screen x={11} y={15} w={5} h={3.2} state={st(step, 3, [3, 4])} />
      <Person x={9} y={16.5} state={st(step, 0, [4])} />

      {step === 0 && (
        <>
          {SENSORS.map((sp, i) => (
            <Packet key={i} from={sp} to={top(PLC)} delay={i * 0.4} />
          ))}
          <Packet from={top(PLC)} to={top(EDGE)} delay={0.6} />
        </>
      )}
      {step === 1 && [FURNACE, CASTING, HOMOG].map((b, i) => <Tag key={i} from={top(b)} to={top(EDGE)} />)}
      {step === 2 &&
        [FURNACE, CASTING, HOMOG].map((b, i) => <Packet key={i} from={top(b)} to={[b.x + b.w / 2, b.y + b.d / 2, TWIN_Z]} delay={i * 0.3} />)}
      {step === 3 && <Packet from={top(HOMOG, TWIN_Z)} to={[13.5, 15.3, 2]} />}
      {step === 4 && <Packet from={[13.5, 15.3, 2]} to={[9.25, 16.75, 1.8]} />}

      <Pin {...xyz(top(PLC))} text={t.sensors} side="left" state={step === 0 ? "on" : "hidden"} />
      <Pin {...xyz(top(FURNACE))} text={t.furnace} side="left" state={step === 1 ? "on" : "hidden"} />
      <Pin {...xyz(top(CASTING))} text={t.casting} state={step === 1 ? "on" : "hidden"} />
      <Pin {...xyz(top(CASTING, TWIN_Z))} text={t.twin} state={step === 2 ? "on" : "hidden"} />
      <Pin x={13.5} y={15.3} z={3.2} text="MINERVA" state={step === 3 ? "on" : "hidden"} />
      <Pin x={9.25} y={16.75} z={2} text={t.operator} side="left" state={step === 4 ? "on" : "hidden"} />
    </IsoStage>
  );
}

/* ── Project: IntegrateX forklift safety (6-step pipeline) ─────────── */

/** Forklift body, drawn at the origin of its own group so the group can drive. */
function Forklift({ x, y, state, sensors }: { x: number; y: number; state: IsoState; sensors: IsoState }) {
  return (
    <>
      <Box x={x} y={y} w={2.2} d={1.4} h={0.9} state={state} />
      <Box x={x + 0.2} y={y + 0.1} z={0.9} w={1.2} d={1.2} h={1.4} state={state} />
      <Box x={x + 2.2} y={y + 0.1} w={0.25} d={1.2} h={2.6} state={state} />
      <Box x={x + 2.45} y={y + 0.25} z={0.1} w={1.4} d={0.2} h={0.1} state={state} />
      <Box x={x + 2.45} y={y + 0.95} z={0.1} w={1.4} d={0.2} h={0.1} state={state} />
      {/* 5G tracker on the guard, cabin + forward cameras */}
      <Box x={x + 0.6} y={y + 0.5} z={2.3} w={0.4} d={0.4} h={0.25} state={sensors} />
      <Box x={x + 1.4} y={y + 0.5} z={1.9} w={0.25} d={0.4} h={0.25} state={sensors} />
      <Box x={x + 2.2} y={y + 0.5} z={2.6} w={0.3} d={0.4} h={0.2} state={sensors} />
    </>
  );
}

function ForkliftScene({ step, t, label }: { step: number; t: IsoText; label: string }) {
  // The body reads the projection (to drive the forklift), so it must sit
  // inside the stage's context.
  return (
    <IsoStage s={12} ox={300} oy={80} label={label} className="h-full w-full">
      <ForkliftSceneBody step={step} t={t} />
    </IsoStage>
  );
}

function ForkliftSceneBody({ step, t }: { step: number; t: IsoText }) {
  const { delta } = useIso();
  // From "Position" on, the forklift drives toward the restricted zone.
  const moved = step >= 2;
  const fx = 3;
  const fy = 9;
  const offset = moved ? { dx: 5, dy: -2 } : { dx: 0, dy: 0 };
  const now = { x: fx + offset.dx, y: fy + offset.dy };
  const cell: [number, number, number] = [17.25, 11.25, 5.8];
  const edge: [number, number, number] = [15.9, 14.2, 1.1];
  const screen: [number, number, number] = [7.5, 14.3, 2];
  const tracker: [number, number, number] = [now.x + 0.8, now.y + 0.7, 2.55];

  const forkliftState = st(step, 0, [0, 2], [5]);
  return (
    <>
      <Zone x={0} y={0} w={20} d={16} state="on" />
      {/* racking along the back wall */}
      <Box x={1} y={1} w={7} d={1.4} h={4} state="on" />
      <Box x={1} y={1} z={1.3} w={7} d={1.4} h={0.12} state="on" />
      <Box x={1} y={1} z={2.6} w={7} d={1.4} h={0.12} state="on" />
      <Zone x={11} y={2} w={6} d={5} dashed state={st(step, 0, [2], [5])} />
      <Person x={13.5} y={8.2} state={st(step, 3, [3], [5])} />
      <Box x={17} y={11} w={0.5} d={0.5} h={5.5} state={st(step, 1, [1])} />
      <Signal x={cell[0]} y={cell[1]} z={cell[2]} state={st(step, 1, [1, 2])} />
      <Box x={15} y={13.5} w={1.8} d={1.4} h={1.1} state={st(step, 3, [3])} />
      <Screen x={5} y={14} w={5} h={3} state={st(step, 4, [4], [5])} content="map" />

      <motion.g
        initial={false}
        animate={moved ? delta(offset.dx, offset.dy) : { x: 0, y: 0 }}
        transition={{ duration: 1.6, ease: EASE_OUT }}
      >
        <Cone
          from={[fx + 3.9, fy + 0.7, 0]}
          to1={[fx + 8.5, fy - 1.6, 0]}
          to2={[fx + 8.5, fy + 3, 0]}
          state={st(step, 0, [3], [5])}
        />
        <Forklift x={fx} y={fy} state={forkliftState} sensors={st(step, 0, [0, 1], [5])} />
      </motion.g>

      {step === 1 && <Packet from={tracker} to={cell} />}
      {step === 2 && <Packet from={tracker} to={cell} delay={1.6} />}
      {step === 3 && <Packet from={cell} to={edge} />}
      {step === 4 && <Packet from={edge} to={screen} />}
      {step === 5 && (
        <>
          <Packet from={screen} to={tracker} color={ISO_COLORS.alert} />
          <Packet from={edge} to={tracker} color={ISO_COLORS.alert} delay={0.5} />
        </>
      )}

      <Pin x={tracker[0]} y={tracker[1]} z={tracker[2]} text={t.cameras} side="left" state={step === 0 ? "on" : "hidden"} />
      <Pin x={cell[0]} y={cell[1]} z={cell[2]} text={t.privateFiveG} side="left" state={step === 1 ? "on" : "hidden"} />
      <Pin x={14} y={2} z={0} text={t.restrictedZone} state={step === 2 ? "on" : "hidden"} />
      <Pin x={13.75} y={8.45} z={2} text={t.pedestrian} state={step === 3 ? "on" : "hidden"} />
      <Pin x={7.5} y={14.3} z={3} text={t.commandCenter} side="left" state={step === 4 ? "on" : "hidden"} />
      <Pin x={tracker[0]} y={tracker[1]} z={tracker[2]} text={t.alert} side="left" state={step === 5 ? "alert" : "hidden"} />
    </>
  );
}

/** Scene per project slug. Step counts match each project's `pipeline`. */
export const projectScenes: Record<
  string,
  (props: { step: number; t: IsoText; label: string }) => React.ReactElement
> = {
  "aluminium-processing-plant": AluminiumScene,
  "integratex-forklift-safety": ForkliftScene,
};

/* ── Industries: one layout each, shared 4-chapter story ──────────── */

type BoxSpec = { x: number; y: number; z?: number; w: number; d: number; h: number };

type IndustryLayout = {
  /** Main assets — twinned in chapter 2. */
  assets: BoxSpec[];
  /** Static scenery (not twinned). */
  decor?: BoxSpec[];
  sensors: [number, number, number][];
  gateway: { x: number; y: number; h: number };
  screen: { x: number; y: number; w: number; h: number };
  /** Index into `assets` that raises the insight/alert in chapter 3. */
  alert: number;
  twinZ?: number;
  /** Moving parts or extra story beats, drawn on top. */
  extra?: (step: number, t: IsoText) => React.ReactNode;
};

/**
 * Chapters: 0 the physical assets · 1 sensors + connectivity · 2 MINERVA
 * digital twin and command screen · 3 an insight raised on one asset.
 */
function makeIndustryScene(L: IndustryLayout) {
  const twinZ = L.twinZ ?? 6.5;
  const gw: [number, number, number] = [L.gateway.x + 0.25, L.gateway.y + 0.25, L.gateway.h + 0.3];
  const scr: [number, number, number] = [L.screen.x + L.screen.w / 2, L.screen.y + 0.3, L.screen.h * 0.6];
  const alertBox = L.assets[L.alert];
  const alertTop: [number, number, number] = [
    alertBox.x + alertBox.w / 2,
    alertBox.y + alertBox.d / 2,
    (alertBox.z ?? 0) + alertBox.h,
  ];

  function IndustryScene({ step, t, label }: { step: number; t: IsoText; label: string }) {
    return (
      <IsoStage s={11} ox={330} oy={95} label={label} className="h-full w-full">
        <Zone x={0} y={0} w={20} d={18} state="on" />
        {L.decor?.map((b, i) => <Box key={`d${i}`} {...b} state="on" />)}
        {L.assets.map((b, i) => (
          <Box key={`a${i}`} {...b} state={i === L.alert && step === 3 ? "alert" : st(step, 0, [0])} />
        ))}
        {L.sensors.map((pt, i) => (
          <Box key={`s${i}`} x={pt[0]} y={pt[1]} z={pt[2]} w={0.6} d={0.6} h={0.5} state={st(step, 1, [1])} />
        ))}
        <Box x={L.gateway.x} y={L.gateway.y} w={0.5} d={0.5} h={L.gateway.h} state={st(step, 1, [1])} />
        <Signal x={gw[0]} y={gw[1]} z={gw[2]} state={st(step, 1, [1, 2])} />
        <Screen
          {...L.screen}
          state={st(step, 2, [2], [3])}
          content={step === 3 ? "alert" : "chart"}
        />
        {L.assets.map((b, i) => (
          <Wire
            key={`w${i}`}
            x={b.x}
            y={b.y}
            z={twinZ + (b.z ?? 0)}
            w={b.w}
            d={b.d}
            h={b.h}
            state={i === L.alert && step === 3 ? "alert" : st(step, 2, [2])}
          />
        ))}
        {L.extra?.(step, t)}

        {step === 1 && L.sensors.map((pt, i) => <Packet key={i} from={pt} to={gw} delay={i * 0.35} />)}
        {step === 2 && <Packet from={gw} to={scr} />}
        {step === 3 && <Packet from={scr} to={alertTop} color={ISO_COLORS.alert} />}

        <Pin x={gw[0]} y={gw[1]} z={gw[2]} text={t.connectivity} side="left" state={step === 1 ? "on" : "hidden"} />
        <Pin x={scr[0]} y={scr[1]} z={L.screen.h} text="MINERVA" state={step === 2 ? "on" : "hidden"} />
        <Pin {...xyz(alertTop)} text={t.anomaly} side="left" state={step === 3 ? "alert" : "hidden"} />
      </IsoStage>
    );
  }
  return IndustryScene;
}

/** Items gliding along a conveyor on a loop (parts, bottles). */
function ConveyorFlow({ y, z, from, to, size = 0.8 }: { y: number; z: number; from: number; to: number; size?: number }) {
  const { delta } = useIso();
  const travel = delta(to - from, 0);
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <motion.g
          key={i}
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={{ x: [0, travel.x], y: [0, travel.y], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 6, delay: i * 1.5, repeat: Infinity, ease: "linear" }}
        >
          <Box x={from} y={y} z={z} w={size} d={size} h={size * 0.7} state="on" />
        </motion.g>
      ))}
    </>
  );
}

const PLANT_ASSETS: BoxSpec[] = [FURNACE, CASTING, HOMOG];

/** Scene per industry slug (4 chapters each). */
export const industryScenes: Record<
  string,
  (props: { step: number; t: IsoText; label: string }) => React.ReactElement
> = {
  manufacturing: makeIndustryScene({
    assets: [
      { x: 2, y: 3, w: 3, d: 2.5, h: 2.2 },
      { x: 6.5, y: 3, w: 3, d: 2.5, h: 2.2 },
      { x: 11, y: 3, w: 3, d: 2.5, h: 2.2 },
      { x: 15, y: 7, w: 1.4, d: 1.4, h: 1.6 },
    ],
    decor: [
      { x: 2, y: 7.5, w: 12, d: 1.2, h: 0.9 },
      { x: 15.3, y: 7.3, z: 1.6, w: 0.8, d: 0.8, h: 1.8 },
    ],
    sensors: [
      [3.2, 3.9, 2.2],
      [7.7, 3.9, 2.2],
      [12.2, 3.9, 2.2],
    ],
    gateway: { x: 17.5, y: 12, h: 5 },
    screen: { x: 9, y: 14, w: 5, h: 3 },
    alert: 1,
    extra: () => <ConveyorFlow y={7.7} z={0.9} from={2.4} to={13} />,
  }),
  "mining-smelting": makeIndustryScene({
    assets: PLANT_ASSETS,
    decor: [
      { x: 3.3, y: 3.3, z: 3, w: 1.4, d: 1.4, h: 2 },
      PLC,
    ],
    sensors: SENSORS,
    gateway: { x: 17, y: 3, h: 5.5 },
    screen: { x: 11, y: 15, w: 5, h: 3.2 },
    alert: 0,
    twinZ: 6.5,
  }),
  "aviation-mro": makeIndustryScene({
    assets: [
      { x: 2, y: 3, w: 4, d: 2.4, h: 0.8 },
      { x: 2.5, y: 3.3, z: 0.8, w: 3, d: 1.8, h: 1.8 },
      { x: 9, y: 3, w: 1.6, d: 1, h: 1.3 },
    ],
    decor: [{ x: 1, y: 11, w: 1.4, d: 5, h: 3.5 }],
    sensors: [
      [3.7, 4, 2.6],
      [9.5, 3.2, 1.3],
    ],
    gateway: { x: 17, y: 12, h: 5.5 },
    screen: { x: 5, y: 14, w: 5, h: 3 },
    alert: 2,
    extra: (step, t) => (
      <>
        <Zone x={12} y={2} w={6} d={4} dashed state={step >= 1 ? (step === 3 ? "alert" : "hl") : "on"} />
        <Forklift x={9} y={8.5} state={step === 3 ? "alert" : "on"} sensors={st(step, 1, [1], [3])} />
        <Person x={14} y={7} state={step === 3 ? "alert" : "on"} />
        <Pin x={15} y={2} z={0} text={t.restrictedZone} state={step === 3 ? "alert" : "hidden"} />
      </>
    ),
  }),
  "energy-utilities": makeIndustryScene({
    assets: [
      { x: 2, y: 3, w: 3, d: 2.4, h: 2.4 },
      { x: 6.5, y: 3, w: 3, d: 2.4, h: 2.4 },
      { x: 2, y: 8, w: 8, d: 1.2, h: 2.2 },
      { x: 12, y: 8, w: 4, d: 2.5, h: 2.4 },
    ],
    decor: [
      { x: 1.6, y: 3.5, w: 0.4, d: 1.4, h: 2 },
      { x: 6.1, y: 3.5, w: 0.4, d: 1.4, h: 2 },
      { x: 15, y: 2, w: 0.5, d: 0.5, h: 6 },
    ],
    sensors: [
      [3.2, 3.9, 2.4],
      [7.7, 3.9, 2.4],
      [13.7, 8.9, 2.4],
    ],
    gateway: { x: 17.5, y: 13, h: 5 },
    screen: { x: 8, y: 14, w: 5, h: 3 },
    alert: 1,
  }),
  fmcg: makeIndustryScene({
    assets: [
      { x: 2, y: 3, w: 3, d: 2.4, h: 2.4 },
      { x: 7, y: 3, w: 3, d: 2.4, h: 2.2 },
      { x: 12, y: 3, w: 3, d: 2.4, h: 2 },
    ],
    decor: [
      { x: 1, y: 7, w: 15, d: 1.2, h: 0.9 },
      { x: 15, y: 10, w: 2, d: 2, h: 1.1 },
    ],
    sensors: [
      [3.2, 3.9, 2.4],
      [8.2, 3.9, 2.2],
      [13.2, 3.9, 2],
    ],
    gateway: { x: 17.5, y: 13, h: 5 },
    screen: { x: 6, y: 13, w: 5, h: 3 },
    alert: 0,
    extra: () => <ConveyorFlow y={7.25} z={0.9} from={1.4} to={15} size={0.6} />,
  }),
  "ports-logistics": makeIndustryScene({
    assets: [
      { x: 2, y: 2, w: 3, d: 1.3, h: 1.3 },
      { x: 2, y: 3.5, w: 3, d: 1.3, h: 1.3 },
      { x: 2, y: 2, z: 1.3, w: 3, d: 1.3, h: 1.3 },
      { x: 6, y: 2, w: 3, d: 1.3, h: 1.3 },
      { x: 6, y: 3.5, w: 3, d: 1.3, h: 1.3 },
      { x: 10, y: 10, w: 3, d: 1.2, h: 1.2 },
    ],
    decor: [
      { x: 14, y: 3, w: 0.4, d: 0.4, h: 5.5 },
      { x: 14, y: 7, w: 0.4, d: 0.4, h: 5.5 },
      { x: 17, y: 3, w: 0.4, d: 0.4, h: 5.5 },
      { x: 17, y: 7, w: 0.4, d: 0.4, h: 5.5 },
      { x: 13.6, y: 3, z: 5.5, w: 4.2, d: 4.4, h: 0.4 },
      { x: 13, y: 10, w: 1, d: 1.2, h: 1.6 },
    ],
    sensors: [
      [3.2, 2.4, 2.6],
      [7.2, 2.4, 1.3],
      [11.2, 10.3, 1.2],
    ],
    gateway: { x: 18.5, y: 13, h: 5 },
    screen: { x: 5, y: 13, w: 5, h: 3 },
    alert: 5,
  }),
};
