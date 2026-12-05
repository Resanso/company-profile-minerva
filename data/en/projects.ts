/**
 * Industrial projects — the PoCs and pilots that prove MINERVA outside the
 * lab. Each one renders as a case study at /projects/[slug] and feeds the
 * capability matrix on /projects and the "Proven in the field" band on home.
 *
 * Source: "Future Tech MINERVA Project IntegrateX Impactto Komdigi Ericsson"
 * proposal (pp. 13–18 for
 * Use Case 02). Budget figures are intentionally left out.
 *
 * Status wording must match the real stage — Prototype / PoC / Pilot /
 * Implementation / Deployment / Operational. At GMF AeroAsia only Use Case 02
 * (forklift safety) went ahead: Future Tech was main contractor for Use Case 2, and the PoC was implemented on one forklift and demonstrated on 26 Nov 2026 at the Garuda Spark Innovation Hub, Biomedical Campus BSD —
 * Use Case 01 (engine & APU stand tracking) did not.
 *
 * Results: only the final KPI logbook figures (handover §3.3) may be shown;
 * Adrian is to confirm them against the logbook before publishing.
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

/** A numbered marker on a real photo or screenshot (see components/AnnotatedImage). */
export interface Annotation {
  /** Dot position, % of image width / height. Must point at something visible. */
  x: number;
  y: number;
  /** Label plate position (top-left corner), % of image width / height. */
  px: number;
  py: number;
  label: string;
  text: string;
}

export interface AnnotatedImage {
  src: string;
  alt: string;
  /** Intrinsic size, for layout without shift. */
  width: number;
  height: number;
  annotations: Annotation[];
}

export interface Party {
  name: string;
  role: string;
  logo?: string;
}

export interface KpiRow {
  id: string;
  measured: string;
  result: string;
  /** Marks a result that passed with a note (footnote). */
  note?: boolean;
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
  /** Short chip text for the stage, e.g. "Field-proven". */
  stageLabel: string;
  /** Human status line, e.g. "Pilot implementation" or "Delivered and passed on site · 26 Nov 2026". */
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
  /** Parties and their roles in the project. */
  parties?: Party[];
  /** Dated milestones; `highlight` marks the decisive one. */
  timeline?: { date: string; label: string; highlight?: boolean }[];
  /** Outcome against the agreed KPI logbook. */
  results?: { verdict: string; summary: string; rows: KpiRow[]; footnote: string };
  built?: string[];
  handedOver?: string[];
  /** Short silent field clip shown beside the project record. */
  video?: { src: string; webm?: string; poster: string };
  /** Project film (English text burned in, music only), shown after the proof points. `subtitlesId` translates the on-screen text for /id. */
  film?: { src: string; poster: string; subtitlesId: string };
  /** How it works, shown on a real photo. */
  howItWorks?: AnnotatedImage;
}

const integrateXScopeNote =
  "Network infrastructure and the Private 5G deployment are provided and managed within the project collaboration. Future Tech's scope covers the technology and MINERVA platform enablement.";

export const projects: Project[] = [
  {
    slug: "integratex-forklift-safety",
    program: "IntegrateX Use Case 2 · Main contractor",
    title: "Forklift safety with ARGUS, delivered and passed",
    shortTitle: "Forklift safety · ARGUS",
    sector: "Aviation & MRO",
    site: "Garuda Spark Innovation Hub, Biomedical Campus BSD · use case for GMF AeroAsia",
    stage: "PoC",
    stageLabel: "Field-proven",
    status: "Delivered and passed on site · 26 Nov 2026",
    summary:
      "Forklifts share space with technicians, and risk is usually seen only if someone happens to be watching. As main contractor for IntegrateX Use Case 2, Future Tech designed, built and tested ARGUS with a real operator at Garuda Spark Innovation Hub, Biomedical Campus BSD, on Ericsson Private 5G. Cameras watch the driver and the zones, the cabin sounds the alarm, and every event is logged in the MINERVA alert centre. Judged against a KPI logbook agreed before the first trial, every KPI group passed.",
    highlights: [
      { label: "KPI groups passed (one with a note)", value: "8/8" },
      { label: "Forklift, with a real operator", value: "1" },
      { label: "Cameras: cabin and forward", value: "2" },
    ],
    facts: [
      { label: "Stage", value: "Delivered and passed on site · 26 Nov 2026" },
      { label: "Future Tech role", value: "Main contractor, IntegrateX Use Case 2" },
      { label: "Use-case owner", value: "GMF AeroAsia" },
      { label: "Test site", value: "Garuda Spark Innovation Hub, Biomedical Campus BSD" },
      { label: "Network", value: "Ericsson Private 5G" },
      { label: "Scope", value: "1 forklift" },
    ],
    capabilities: ["computer-vision", "geofencing-alerts", "asset-tracking", "private-5g", "edge-processing", "realtime-monitoring"],
    image: { src: "/demoday/kit-roof.jpg", alt: "The ARGUS edge kit, cabin speakers and camera mounted on the test forklift" },
    gallery: [
      { src: "/demoday/operator-cameras.jpg", alt: "Operator in the cab, with the cabin camera and speakers in view" },
      { src: "/demoday/hand-test.jpg", alt: "Testing the cabin camera's detection by hand" },
      { src: "/demoday/alert-phone.jpg", alt: "Operator checking an alert on a phone" },
      { src: "/demoday/edge-unit.jpg", alt: "The edge unit and antennas on the forklift's overhead guard" },
      { src: "/demoday/cabin-camera.jpg", alt: "The forward camera clamped to the forklift mast" },
      { src: "/demoday/forklift-presenter.jpg", alt: "The test forklift and operator on Demo Day" },
      { src: "/demoday/demo-day-screens.jpg", alt: "IntegrateX Demo Day screens for GMF AeroAsia" },
      { src: "/demoday/presentation.jpg", alt: "Future Tech presenting at Demo Day" },
    ],
    challenges: [
      {
        title: "Mobile equipment among people",
        description: "Forklifts share space with technicians, and risky situations are seen only if someone happens to be watching.",
      },
      {
        title: "Driver condition goes unseen",
        description: "Drowsiness, distraction and phone use in the cab are not monitored, so there is no early warning.",
      },
      {
        title: "Fragmented supervision",
        description: "Monitoring relies on manual observation, and safety events are not recorded in a form anyone can review.",
      },
    ],
    objectivesLabel: "What the PoC set out to do",
    objectives: [
      { title: "Watch the driver", description: "Detect drowsiness, distraction and phone use from a cabin camera." },
      { title: "Watch the zones", description: "Alert when the forklift enters a restricted or exclusion zone." },
      { title: "Alert in the cab and the centre", description: "Sound the alarm on the forklift and raise it in the MINERVA alert centre." },
      { title: "Log every event", description: "Acknowledge, handle and record each alert, with retrievable recordings." },
    ],
    pipeline: [
      { step: "01", label: "Sense", description: "The cabin camera watches the driver; the forward camera watches for hazards." },
      { step: "02", label: "Detect", description: "The edge AI unit on the forklift runs detection on board." },
      { step: "03", label: "Position", description: "On-board positioning and restricted-zone logic check where the forklift is." },
      { step: "04", label: "Alarm", description: "Cabin speakers sound the alarm locally, with no network needed." },
      { step: "05", label: "Connect", description: "Events travel over Ericsson Private 5G to MINERVA." },
      { step: "06", label: "Act", description: "Operators acknowledge, handle and log each alert in the alert centre." },
    ],
    techStack: [
      "ARGUS edge kit",
      "Cabin & forward cameras",
      "Edge AI with local cabin alarm",
      "On-board positioning & zone logic",
      "Ericsson Private 5G",
      "MINERVA alert centre",
    ],
    partners: ["GMF AeroAsia", "Impactto", "Ericsson", "Garuda Spark Innovation Hub"],
    scopeNote: integrateXScopeNote,
    video: { src: "/video/argus-kit.mp4", webm: "/video/argus-kit.webm", poster: "/video/argus-kit.jpg" },
    film: {
      src: "/video/integratex-film.mp4",
      poster: "/video/integratex-film.jpg",
      subtitlesId: "/video/integratex-film.id.vtt",
    },
    parties: [
      { name: "GMF AeroAsia", role: "Use-case owner", logo: "/partners/gmf.png" },
      { name: "Impactto", role: "IntegrateX programme partner and contracting party", logo: "/partners/impactto.png" },
      { name: "Ericsson", role: "Private 5G network used for data transport", logo: "/partners/ericsson.svg" },
      { name: "Garuda Spark Innovation Hub", role: "Test site, Biomedical Campus BSD", logo: "/partners/garudaspark.svg" },
    ],
    timeline: [
      { date: "9 Nov", label: "Agreement signed" },
      { date: "19 Nov", label: "Private 5G test" },
      { date: "23–25 Nov", label: "Internal testing" },
      { date: "26 Nov", label: "Demo Day · delivered, every KPI group passed", highlight: true },
      { date: "30 Nov", label: "Documentation v1.0" },
    ],
    results: {
      verdict: "PASS",
      summary: "Conclusion of the final KPI logbook, IntegrateX UC-2, Garuda Spark Innovation Hub BSD, November 2026.",
      rows: [
        { id: "N-01", measured: "Network readiness", result: "6 / 6" },
        { id: "K1", measured: "Position data connectivity", result: "3 / 3" },
        { id: "K2", measured: "Movement tracking", result: "2 / 2" },
        { id: "K3", measured: "Driver condition detection", result: "6 / 7", note: true },
        { id: "K4", measured: "Alerts received in cabin and dashboard", result: "2 / 2" },
        { id: "K5", measured: "Alert delivery time", result: "2 / 2" },
        { id: "K6", measured: "Restricted and exclusion zone alerts", result: "3 / 3" },
        { id: "K7", measured: "Event recordings retrievable", result: "3 / 3" },
      ],
      footnote: "* K3 passed with a note. Figures as recorded in the final logbook.",
    },
    built: [
      "Cabin camera for driver condition, forward camera for hazards",
      "Edge AI unit with local cabin alarm and speakers",
      "On-board positioning and restricted-zone logic",
      "Data link over Ericsson Private 5G",
      "MINERVA alert centre: acknowledge, handle and log each event",
    ],
    handedOver: ["Solution and technical design", "Test scenarios and results", "User manual", "Technical documentation"],
    howItWorks: {
      src: "/demoday/kit-roof.jpg",
      alt: "The test forklift's overhead guard with the edge unit, cabin speakers and camera",
      width: 2000,
      height: 1125,
      annotations: [
        { x: 13, y: 61, px: 2, py: 80, label: "01 · Alarm", text: "Cabin speakers: the local alarm, no network needed" },
        { x: 47, y: 27, px: 2, py: 4, label: "02 · Edge unit", text: "Runs AI detection on board and links to private 5G" },
        { x: 57, y: 69, px: 62, py: 82, label: "03 · Camera", text: "Cabin camera on the mast, facing the driver" },
      ],
    },
  },
];

export type Maturity = "proven" | "prototype" | "development";

/**
 * Capability maturity (handover §3.6). Labels come from ui.maturity:
 * Proven in a project / Working prototype / In development.
 */
export const capabilityMaturity: { layer: string; items: { name: string; maturity: Maturity }[] }[] = [
  {
    layer: "Sense",
    items: [
      { name: "Computer vision & edge AI", maturity: "proven" },
      { name: "Positioning & geofencing", maturity: "proven" },
    ],
  },
  {
    layer: "Connect",
    items: [
      { name: "Private 5G & industrial networks", maturity: "proven" },
      { name: "Equipment & process data integration", maturity: "development" },
    ],
  },
  {
    layer: "Model",
    items: [
      { name: "Digital twin", maturity: "prototype" },
      { name: "Process data model", maturity: "development" },
    ],
  },
  {
    layer: "Decide",
    items: [
      { name: "Real-time alerts & operator dashboard", maturity: "proven" },
      { name: "Predictive & prescriptive analytics", maturity: "prototype" },
      { name: "Energy optimisation", maturity: "prototype" },
      { name: "AI assistant for plant data", maturity: "prototype" },
    ],
  },
  {
    layer: "Integrate",
    items: [{ name: "Systems engineering, testing, documentation, handover", maturity: "proven" }],
  },
];

/** Recognition shown alongside the projects — a competition, not a deployment. */
export const hackathonRecognition = {
  title: "Winner, Hackathon 2025 — Ericsson & Qualcomm",
  description:
    "MINERVA took first place among 50+ teams at the hackathon organised by Ericsson and Qualcomm with Kemenperin and Komdigi.",
  date: "14 November 2025, Jakarta",
  image: { src: "/hackathon-winner.JPG", alt: "The Future Tech team after winning Hackathon 2025" },
  href: "/portofolio",
};
