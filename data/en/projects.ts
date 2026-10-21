/**
 * Industrial projects — the PoCs and pilots that prove MINERVA outside the
 * lab. Each one renders as a case study at /projects/[slug] and feeds the
 * capability matrix on /projects and the "Proven in the field" band on home.
 *
 * Source: "Future Tech MINERVA Project IntegrateX Impactto Komdigi Ericsson"
 * proposal (pp. 3, 5–8 for the aluminium plant and Use Case 01; pp. 13–18 for
 * Use Case 02). Budget figures are intentionally left out.
 *
 * Status wording must match the real stage — Prototype / PoC / Pilot /
 * Implementation / Deployment / Operational. At GMF AeroAsia only Use Case 02
 * (forklift safety) went ahead, implemented on one forklift in Oct 2026 —
 * Use Case 01 (engine & APU stand tracking) did not. Describe objectives,
 * not results, until the PoC report exists.
 */

export type CapabilityId =
  | "data-integration"
  | "digital-twin"
  | "realtime-monitoring"
  | "ai-analytics"
  | "asset-tracking"
  | "computer-vision"
  | "geofencing-alerts"
  | "private-5g"
  | "edge-processing";

export const capabilities: { id: CapabilityId; label: string }[] = [
  { id: "data-integration", label: "Industrial data integration" },
  { id: "digital-twin", label: "Digital twin" },
  { id: "realtime-monitoring", label: "Real-time monitoring" },
  { id: "ai-analytics", label: "AI & analytics" },
  { id: "asset-tracking", label: "Asset tracking & positioning" },
  { id: "computer-vision", label: "Computer vision" },
  { id: "geofencing-alerts", label: "Geofencing & safety alerts" },
  { id: "private-5g", label: "Private 5G integration" },
  { id: "edge-processing", label: "Edge processing" },
];

export interface ProjectFact {
  label: string;
  value: string;
}

export interface TitledText {
  title: string;
  description: string;
}

export interface PipelineStep {
  step: string;
  label: string;
  description: string;
}

export interface FitRow {
  requirement: string;
  capability: string;
  how: string;
}

export interface Project {
  slug: string;
  /** Program or context line shown above the title. */
  program: string;
  title: string;
  /** Short name for menus and cards. */
  shortTitle: string;
  sector: string;
  site: string;
  stage: "Pilot" | "PoC";
  /** Human status line, e.g. "Pilot implementation" or "PoC implemented · Oct 2026". */
  status: string;
  summary: string;
  /** Headline proof points. Only figures that come from the source document. */
  highlights: ProjectFact[];
  facts: ProjectFact[];
  capabilities: CapabilityId[];
  image?: { src: string; alt: string };
  gallery?: { src: string; alt: string }[];
  challenges: TitledText[];
  objectives: TitledText[];
  objectivesLabel: string;
  pipeline: PipelineStep[];
  fit?: FitRow[];
  techStack: string[];
  partners: string[];
  scopeNote?: string;
}

const integrateXScopeNote =
  "Network infrastructure and the Private 5G deployment are provided and managed within the project collaboration. Future Tech's scope covers the technology and MINERVA platform enablement.";

export const projects: Project[] = [
  {
    slug: "aluminium-processing-plant",
    program: "Industrial validation",
    title: "MINERVA in a live aluminium processing plant",
    shortTitle: "Aluminium processing plant",
    sector: "Mining & Smelting",
    site: "Aluminium processing plant, Indonesia",
    stage: "Pilot",
    status: "Pilot implementation",
    summary:
      "MINERVA running on the plant floor of an aluminium processing plant — connected to production equipment, building a real-time digital twin of the process and applying AI and analytics to operational data.",
    highlights: [
      { label: "Assets monitored", value: "10" },
      { label: "Days of operational data processed", value: "90" },
      { label: "Plant environment, not a lab", value: "Live" },
    ],
    facts: [
      { label: "Stage", value: "Pilot implementation" },
      { label: "Sector", value: "Aluminium processing" },
      { label: "Scope", value: "10 production assets" },
      { label: "Data", value: "90 days of operational data processed" },
    ],
    capabilities: [
      "data-integration",
      "digital-twin",
      "realtime-monitoring",
      "ai-analytics",
      "edge-processing",
    ],
    image: {
      src: "/pilot/Pilot.jpeg",
      alt: "Engineer working on control equipment at the aluminium processing plant during the MINERVA pilot",
    },
    gallery: [
      { src: "/pilot/Pilot.jpeg", alt: "Control cabinet work during the MINERVA pilot" },
      { src: "/pilot/Pilot2.jpeg", alt: "MINERVA pilot — plant floor detail" },
    ],
    challenges: [
      {
        title: "Fragmented equipment data",
        description:
          "Machine and process signals sit in separate controllers and panels, so there is no single live picture of the production line.",
      },
      {
        title: "Energy-intensive, continuous process",
        description:
          "Aluminium processing runs hot and continuously; deviations in equipment or process conditions are costly and need to be seen early.",
      },
      {
        title: "Reactive operations",
        description:
          "Without contextualised history, maintenance and process decisions are made after problems surface rather than before.",
      },
    ],
    objectivesLabel: "What the pilot covers",
    objectives: [
      {
        title: "Connect the installed base",
        description:
          "Acquire signals from existing PLCs, sensors and panels without replacing the plant's control layer.",
      },
      {
        title: "Live digital twin",
        description:
          "Represent the monitored assets and process in a real-time digital twin of the production area.",
      },
      {
        title: "AI & analytics on real data",
        description:
          "Run analytics over contextualised operational data from the plant — 90 days of it processed to date.",
      },
    ],
    pipeline: [
      { step: "01", label: "Acquire", description: "Signals read from PLCs, sensors and control panels on 10 production assets." },
      { step: "02", label: "Contextualise", description: "Tags mapped to assets and process stages to form the industrial data model." },
      { step: "03", label: "Twin", description: "Asset and process state kept live in the MINERVA digital twin." },
      { step: "04", label: "Analyse", description: "AI and analytics applied to the accumulated operational history." },
      { step: "05", label: "Decide", description: "Engineers and operators act on the twin and its analysis." },
    ],
    techStack: [
      "PLC & sensor integration",
      "Edge data acquisition",
      "MINERVA Industrial Data Layer",
      "MINERVA Digital Twin",
      "AI / analytics",
    ],
    partners: [],
  },
  {
    slug: "integratex-forklift-safety",
    program: "Project IntegrateX · Ericsson Private 5G",
    title: "5G-enabled forklift safety monitoring with AI camera & geofencing",
    shortTitle: "Forklift safety & geofencing",
    sector: "Aviation & MRO",
    site: "GMF AeroAsia, aviation MRO facility",
    stage: "PoC",
    status: "PoC implemented · Oct 2026",
    summary:
      "Forklifts and the people around them, monitored in real time: position and restricted zones over Private 5G, driver condition and surrounding hazards through edge AI on two cameras, and alerts the moment a risk is detected.",
    highlights: [
      { label: "Forklift equipped", value: "1" },
      { label: "AI camera streams", value: "2" },
      { label: "Month PoC", value: "~1" },
    ],
    facts: [
      { label: "Stage", value: "PoC implemented · Oct 2026" },
      { label: "Site", value: "GMF AeroAsia, aviation MRO" },
      { label: "Scope", value: "1 forklift" },
      { label: "Connectivity", value: "Ericsson Private 5G" },
      { label: "Program", value: "Komdigi × Garuda Spark IntegrateX, for Impactto" },
    ],
    capabilities: [
      "computer-vision",
      "geofencing-alerts",
      "asset-tracking",
      "private-5g",
      "edge-processing",
      "realtime-monitoring",
    ],
    challenges: [
      {
        title: "Limited forklift visibility",
        description:
          "Forklift location and movement are not continuously visible across operational areas, making it hard to monitor position within designated zones.",
      },
      {
        title: "Limited real-time safety monitoring",
        description:
          "Operator condition and surrounding hazards are not continuously monitored, limiting early detection of drowsiness, distraction, pedestrians and obstacles.",
      },
      {
        title: "Reactive, fragmented supervision",
        description:
          "Monitoring relies on manual observation while operational and safety information stays fragmented, limiting proactive intervention.",
      },
    ],
    objectivesLabel: "PoC objective",
    objectives: [
      { title: "Real-time forklift tracking", description: "Location, movement and restricted operating zones through a 5G-connected tracking device." },
      { title: "AI-based safety monitoring", description: "Detect drowsiness, distraction and risky behaviour, plus pedestrians and obstacles." },
      { title: "Real-time safety alerts", description: "Automated alerts to the driver and command center when risk conditions are detected." },
      { title: "Safety & impact data baseline", description: "Structured event data to compare against historical incidents." },
    ],
    pipeline: [
      { step: "01", label: "Capture", description: "A 5G tracker and two cameras (cabin and forward-facing) capture location, driver condition and surroundings." },
      { step: "02", label: "Connect", description: "Data from the moving forklift is transmitted over Private 5G." },
      { step: "03", label: "Position", description: "Network-based positioning derives location and proximity to restricted zones." },
      { step: "04", label: "Process", description: "Edge AI analyses camera feeds for drowsiness, distraction, pedestrians and obstacles." },
      { step: "05", label: "Visualise", description: "MINERVA consolidates position, status and safety events into a command center view." },
      { step: "06", label: "Act", description: "Alerts reach the driver and command center when risk conditions are detected." },
    ],
    techStack: [
      "Ericsson Private 5G",
      "5G tracking device",
      "Cabin & forward-facing AI cameras",
      "Edge AI / computer vision",
      "Geofencing & event logic",
      "MINERVA command center dashboard",
    ],
    partners: ["Ericsson", "Impactto", "GMF AeroAsia"],
    scopeNote: integrateXScopeNote,
  },
];

/** Recognition shown alongside the projects — a competition, not a deployment. */
export const hackathonRecognition = {
  title: "Winner, Hackathon 2025 — Ericsson & Qualcomm",
  description:
    "MINERVA took first place among 50 teams at the hackathon organised by Ericsson and Qualcomm with Kemenperin and Komdigi.",
  date: "14 November 2025, Jakarta",
  image: { src: "/hackathon-winner.JPG", alt: "The Future Tech team after winning Hackathon 2025" },
  href: "/portofolio",
};
