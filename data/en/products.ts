import type { AnnotatedImage, Maturity } from "@/data/en/projects";

/**
 * MINERVA — the platform and its two applications (Company Profile Dec 2026,
 * pages 8, 12–15).
 *
 * Honesty rules: ARGUS is proven in a project (IntegrateX UC-2). FLUX is in
 * development: every FLUX capability is shown as a working prototype on demo
 * data, and no performance figure is ever shown — energy values stay blurred.
 * Screens are the anonymised set from the handover pack (generalised unit
 * names). Never use fresh screenshots of the live app: it shows plant-specific
 * names by default.
 */

export const minerva = {
  title: "MINERVA: one operational intelligence layer for industrial sites.",
  summary:
    "MINERVA is the industrial intelligence platform developed by Future Tech. It connects assets, operational data, digital twins and analytics in one layer, and carries applications for specific industrial problems. Screens on this site use demo data.",
  /** "What works today", graded. */
  today: [
    { label: "Web platform with 3D twin, alerts and AI assistant", maturity: "prototype" },
    { label: "Alert centre used in IntegrateX Use Case 2", maturity: "proven" },
    { label: "ARGUS edge kit for forklift safety", maturity: "proven" },
    { label: "FLUX predictive, energy and AI modules", maturity: "prototype" },
    { label: "Backend and production-system integration", maturity: "development" },
  ] satisfies { label: string; maturity: Maturity }[],
};

export interface MinervaApp {
  id: "argus" | "flux";
  name: string;
  tagline: string;
  summary: string;
  /** Overall maturity of the application. */
  maturity: Maturity;
  /** Card / section image. */
  image: { src: string; alt: string };
}

export const argus = {
  id: "argus",
  name: "ARGUS",
  tagline: "Visual intelligence for safer operations.",
  summary:
    "ARGUS turns cameras and positioning into real-time safety alerts for vehicles and people. It was built and tested in IntegrateX Use Case 2.",
  maturity: "proven",
  image: { src: "/demoday/operator-cameras.jpg", alt: "Operator in the forklift cab, with the ARGUS cabin camera and speakers in view" },
  tested: [
    "Driver drowsiness, distraction and phone use",
    "Restricted and exclusion zone alerts",
    "Cabin alarm plus alert centre",
    "Every event acknowledged, handled and logged",
    "Retrievable event recordings",
  ],
  inDevelopment: ["Indoor positioning for hangars and plants", "Multi-vehicle fleet view", "Additional vehicle types"],
  whereItFits:
    "Forklifts and heavy vehicles in hangars, warehouses, smelters, mines and ports, wherever people and machines share the floor.",
  photo: {
    src: "/demoday/operator-cameras.jpg",
    alt: "Operator in the forklift cab during the IntegrateX trial",
    width: 2000,
    height: 1125,
    annotations: [
      { x: 64, y: 46, px: 62, py: 62, label: "01 · Sense", text: "Cabin camera watches the driver for drowsiness, distraction and phone use" },
      { x: 47, y: 44, px: 24, py: 66, label: "02 · Decide", text: "Cabin speakers sound the alarm on the forklift itself" },
      { x: 28, y: 22, px: 2, py: 3, label: "03 · People", text: "The operator stays in control" },
    ],
  } satisfies AnnotatedImage,
} satisfies MinervaApp & Record<string, unknown>;

export const flux = {
  id: "flux",
  name: "FLUX",
  tagline: "Process intelligence for metals operations.",
  summary:
    "In smelting and metals processing a deviation is expensive, and the data needed to see it early is spread across systems. FLUX puts the whole process into one live digital twin that process teams share.",
  maturity: "development",
  image: { src: "/minerva/flux-twin.webp", alt: "FLUX live 3D twin with demo data and generalised unit names" },
  /** Must appear near the screens. */
  status: "Screens shown with sample data and generalised unit names. FLUX is open for pilot projects.",
  capabilities: [
    {
      title: "Live 3D twin",
      text: "Every unit in the plant layout with live status, health and key readings.",
      image: { src: "/minerva/flux-twin.webp", alt: "FLUX live 3D twin, demo data" },
    },
    {
      title: "Simulation",
      text: "Test settings on the twin before changing the real line, compared with current practice.",
      image: { src: "/minerva/flux-sim.webp", alt: "FLUX simulation mode on the twin, demo data" },
    },
    {
      title: "Autonomous verification",
      text: "Run the line on the twin and check the simulated result against real sensor data.",
    },
    {
      title: "Predictive maintenance",
      text: "Health score per unit and component, with the next predicted service date.",
      image: { src: "/minerva/flux-pm2.webp", alt: "FLUX predictive maintenance and prescriptive analysis panel, demo data" },
    },
    {
      title: "Prescriptive analysis",
      text: "What happened, why, and the recommended action, written for engineers to review.",
    },
    {
      title: "Energy optimisation",
      text: "Compare yield, energy per good batch and CO₂e with current practice before changing the line. Values are hidden here.",
      image: { src: "/minerva/flux-energy-blur.webp", alt: "FLUX simulation report with values blurred" },
    },
    {
      title: "Ask AI agents",
      text: "Plain-language questions answered from plant data with ranked, explainable actions.",
      image: { src: "/minerva/flux-ai.webp", alt: "Ask MINERVA AI answering which machines need attention, demo data" },
    },
  ],
  twin: {
    src: "/minerva/flux-twin.webp",
    alt: "FLUX live 3D twin with demo data and generalised unit names",
    width: 1294,
    height: 786,
    annotations: [
      { x: 12.5, y: 37.5, px: 28, py: 6, label: "01 · Live readings", text: "Each unit shows its live readings" },
      { x: 81, y: 72, px: 62, py: 30, label: "02 · Unit status", text: "Ring colour shows running, maintenance or trouble" },
      { x: 44, y: 87, px: 2, py: 60, label: "03 · Modes", text: "Monitoring, simulation and autonomous mode" },
      { x: 55, y: 94, px: 70, py: 97, label: "04 · Ask MINERVA AI", text: "Ask about the plant in plain language" },
    ],
  } satisfies AnnotatedImage,
} satisfies MinervaApp & Record<string, unknown>;

export const minervaApps: MinervaApp[] = [argus, flux];

/** Deployment and data posture (page 12). */
export const dataPosture = [
  { title: "Read-only by default", text: "Our systems read from equipment and cameras. Nothing is written back to control systems." },
  { title: "Works at the edge", text: "Detection and alarms continue locally on the device, close to the asset." },
  { title: "Data location", text: "Cloud-hosted today; an on-premise option can be configured and validated in a pilot." },
  { title: "Your data stays yours", text: "Operational data and derived results belong to the client; Future Tech owns the platform." },
  { title: "Honest about certification", text: "Future Tech does not yet hold ISO 27001 or IEC 62443 certification." },
];
