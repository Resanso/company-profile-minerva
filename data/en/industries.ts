/**
 * Industries (brief page 10) with depth for /industries/[slug]. Six sectors,
 * graded honestly per the Dec 2026 company profile.
 *
 * Industry → operational problem → MINERVA capability, per the brief. These
 * pages describe how the platform applies — they claim no deployments,
 * customers or figures. Real proof is linked via `projectSlugs` only.
 */

export interface IndustryText {
  title: string;
  description: string;
}

export interface IndustryApproach {
  /** MINERVA capability applied. */
  capability: string;
  problem: string;
  how: string;
}

/** Animated figure per approach row (components/industries/CapabilityFigure). */
export type CapabilityVisual =
  | "twin"
  | "condition"
  | "process"
  | "agent"
  | "compare"
  | "vision"
  | "tracking"
  | "command"
  | "monitoring"
  | "energy"
  | "states";

/**
 * Honest grading (handover §3.7): "proven" = a project ran here; "prototype"
 * = a working prototype exists for it; "target" = no project yet — the page
 * must not suggest one exists.
 */
export type SectorStatus = "proven" | "prototype" | "target";

export interface Industry {
  index: string;
  slug: string;
  name: string;
  status: SectorStatus;
  /** One-line application, as in the profile's "Where we apply" table. */
  application: string;
  /** One-line operational problem (cards). */
  problem: string;
  capability: string[];
  /** Projects (data/en/projects.ts) proving the platform in this industry. */
  projectSlugs?: string[];
  summary: string;
  challenges: IndustryText[];
  approach: IndustryApproach[];
  /** One figure per approach row, same order. */
  visuals: CapabilityVisual[];
  /** Typical assets and data sources MINERVA connects to here. */
  assets: string[];
  useCases: IndustryText[];
  /** A sensible first PoC scope in this industry. */
  firstStep: string;
  /** Captions for the four chapters of the sector's iso scene: assets, sensing, twin, insight. Illustrative. */
  scene: [string, string, string, string];
}

export const industries: Industry[] = [
  {
    index: "01",
    slug: "manufacturing",
    name: "Manufacturing",
    status: "target",
    application: "Line visibility, quality deviations, energy",
    problem: "Production variance and unplanned downtime erode throughput.",
    capability: ["Production Intelligence", "Digital Twin", "Predictive Maintenance", "Process Optimization"],
    summary:
      "Discrete and process manufacturers run lines where every machine already produces data — in PLCs, historians and spreadsheets that rarely meet. MINERVA brings that data into one live model of the line, so variance and failure become visible before they cost output.",
    challenges: [
      {
        title: "Unplanned downtime",
        description: "Machine failures are discovered when the line stops, and maintenance is planned on calendars rather than condition.",
      },
      {
        title: "Hidden process variance",
        description: "Small drifts in temperature, speed or pressure show up later as scrap and rework, long after the cause has passed.",
      },
      {
        title: "Fragmented line data",
        description: "Each machine and shift keeps its own records, so no one has a single, current picture of the line.",
      },
    ],
    visuals: ["twin", "condition", "process", "agent"],
    approach: [
      {
        capability: "Digital Twin",
        problem: "No shared, live view of the line.",
        how: "A digital twin of machines and material flow, synchronised with PLC and sensor data.",
      },
      {
        capability: "Predictive Maintenance",
        problem: "Failures found after they happen.",
        how: "Condition models on vibration, temperature and current flag degradation per asset.",
      },
      {
        capability: "Process Optimization",
        problem: "Variance traced too late.",
        how: "Process parameters correlated with quality outcomes so deviations are caught as they start.",
      },
      {
        capability: "AI Agent",
        problem: "Insight locked in dashboards.",
        how: "Supervisors ask about a machine or shift in plain language and get an answer from plant data.",
      },
    ],
    assets: ["PLC & SCADA", "CNC & machining centres", "Conveyors", "Robots", "Energy meters", "Vibration & temperature sensors", "MES / historian", "Quality inspection data"],
    useCases: [
      {
        title: "Line-level digital twin",
        description: "Live status of every machine and buffer on the line, with history to replay what happened on a shift.",
      },
      {
        title: "Condition-based maintenance",
        description: "Maintenance scheduled on the measured health of each asset instead of fixed intervals.",
      },
      {
        title: "Quality deviation alerts",
        description: "Early warning when process parameters drift toward conditions associated with defects.",
      },
    ],
    firstStep: "Start with one production line: connect its PLCs and a few condition sensors, stand up the twin, and validate one predictive use case before widening scope.",
    scene: ["Machines and a conveyor on one line", "PLC and sensor readings reach the edge", "The line mirrored in the MINERVA twin", "Drift on one machine flagged before it becomes scrap"],
  },
  {
    index: "02",
    slug: "mining-metals",
    name: "Mining & metals",
    status: "prototype",
    application: "Process intelligence for smelting and refining (FLUX)",
    problem: "In smelting and metals processing a deviation is expensive, and the data to see it early is spread across systems.",
    capability: ["Digital Twin", "Predictive Maintenance", "Energy Optimization"],
    projectSlugs: [],
    summary:
      "Smelters, refineries and processing plants run hot, continuous and energy-intensive processes. MINERVA FLUX, a working prototype on demo data, puts the whole process into one live digital twin that process teams share, with predictive, energy and AI modules on top.",
    challenges: [
      {
        title: "Continuous, high-stakes equipment",
        description: "Process units run around the clock; an unplanned stop is expensive and slow to recover from.",
      },
      {
        title: "Energy intensity",
        description: "Energy is one of the largest operating costs, but it is rarely attributed to the specific units and process states that drive it.",
      },
      {
        title: "Data in separate systems",
        description: "Process values, lab results and shift notes live apart, so building one view takes hours of manual work.",
      },
    ],
    visuals: ["twin", "condition", "compare"],
    approach: [
      {
        capability: "Digital Twin",
        problem: "No shared, live view of the process.",
        how: "Every unit placed in the plant layout with its live status, health and key readings.",
      },
      {
        capability: "Predictive Maintenance",
        problem: "Failures found after they happen.",
        how: "A health score per unit and component, with the next predicted service date.",
      },
      {
        capability: "Energy Optimization",
        problem: "Settings changed on the real line to see what happens.",
        how: "Compare yield, energy per good batch and CO₂e on the twin with current practice before changing the line.",
      },
    ],
    assets: ["Process units", "PLC cabinets", "Temperature & current sensors", "Energy meters", "Lab results", "Shift logs"],
    useCases: [
      {
        title: "Process digital twin",
        description: "A live model of the process units, shared by the process team.",
      },
      {
        title: "Predictive & prescriptive maintenance",
        description: "What happened, why, and the recommended action, written for engineers to review.",
      },
      {
        title: "Energy optimisation",
        description: "Test settings on the twin and compare with current practice before changing the line.",
      },
    ],
    firstStep: "Start with a discovery: one process area, one owner, one problem, and a review of historical data before anything is built.",
    scene: ["Process units on the plant floor", "Unit readings collected at the edge", "Every unit live in the FLUX twin", "A unit's health drops and FLUX flags it"],
  },
  {
    index: "03",
    slug: "aviation-mro",
    name: "Aviation & MRO",
    status: "proven",
    application: "Forklift and vehicle safety in hangars (ARGUS)",
    problem: "Safety and asset visibility depend on what people can see on the floor.",
    capability: ["Asset Tracking", "Operational Intelligence", "AI-assisted Operations"],
    projectSlugs: ["integratex-forklift-safety"],
    summary:
      "Hangars and workshops move people, ground equipment and high-value parts through tight, safety-critical spaces. MINERVA ARGUS was proven in IntegrateX Use Case 2 for GMF AeroAsia: AI cameras, on-board positioning and restricted-zone alerts on a real forklift, over Ericsson Private 5G.",
    challenges: [
      {
        title: "Mobile equipment among people",
        description: "Forklifts and ground equipment share space with technicians, and risky situations are seen only if someone happens to be watching.",
      },
      {
        title: "Assets on the move",
        description: "Stands, tools and equipment move between hangar, workshop and apron, and their location is often recorded only on paper or in transactions.",
      },
      {
        title: "Fragmented records",
        description: "Operational, safety and maintenance information sits in separate systems, limiting proactive supervision.",
      },
    ],
    visuals: ["vision", "tracking", "command"],
    approach: [
      {
        capability: "AI-assisted Operations",
        problem: "Hazards noticed too late.",
        how: "Edge AI on cabin and forward cameras detects drowsiness, distraction, pedestrians and obstacles.",
      },
      {
        capability: "Asset Tracking",
        problem: "Position of mobile equipment unknown.",
        how: "On-board positioning and restricted-zone logic, with alerts in the cabin and in the alert centre.",
      },
      {
        capability: "Operational Intelligence",
        problem: "No single command view.",
        how: "Positions, status and safety events consolidated in a MINERVA command center with real-time alerts.",
      },
    ],
    assets: ["Forklifts & ground equipment", "Cabin & forward-facing cameras", "Private 5G network", "Edge AI compute", "Hangar & apron zones", "Maintenance records"],
    useCases: [
      {
        title: "Forklift safety monitoring",
        description: "AI cameras and geofencing raise alerts to the driver and command center when a risk condition is detected.",
      },
      {
        title: "Restricted-zone geofencing",
        description: "Zones defined in MINERVA, with alerts when equipment enters areas it should not.",
      },
      {
        title: "Mobile asset visibility",
        description: "Live location and movement history of equipment that has no fixed home on the floor.",
      },
    ],
    firstStep: "Start with one piece of mobile equipment in one operating area — as in IntegrateX Use Case 2 — and validate detection, positioning and alert delivery before scaling to a fleet.",
    scene: ["A forklift working near a restricted zone", "ARGUS edge kit on the forklift, linked over Private 5G", "Positions and events in the alert centre", "Zone entry: cabin alarm and a logged alert"],
  },
  {
    index: "04",
    slug: "energy-utilities",
    name: "Energy & utilities",
    status: "target",
    application: "Asset condition monitoring and early warning",
    problem: "Equipment failure is expensive to predict without contextualised data.",
    capability: ["Equipment Monitoring", "Energy Intelligence", "Predictive Analytics"],
    summary:
      "Generation, transmission and distribution assets are spread across sites and run for decades. MINERVA connects their monitoring data into one model, so condition and load can be read asset by asset rather than alarm by alarm.",
    challenges: [
      {
        title: "Distributed critical assets",
        description: "Transformers, switchgear and rotating equipment sit across many sites, often monitored only by local alarms.",
      },
      {
        title: "Alarm floods, little context",
        description: "Operators see many alarms but little about which asset is degrading and how urgently.",
      },
      {
        title: "Ageing infrastructure",
        description: "Long-lived equipment needs maintenance prioritised on condition to make the most of limited crews.",
      },
    ],
    visuals: ["monitoring", "condition", "energy"],
    approach: [
      {
        capability: "Equipment Monitoring",
        problem: "Assets watched site by site.",
        how: "Monitoring data from substations and plants acquired into one industrial data layer.",
      },
      {
        capability: "Predictive Analytics",
        problem: "Degradation seen too late.",
        how: "Condition models on load, temperature and electrical measurements flag assets trending toward failure.",
      },
      {
        capability: "Energy Intelligence",
        problem: "Load and losses hard to attribute.",
        how: "Consumption and load profiles analysed per asset and feeder.",
      },
    ],
    assets: ["Transformers", "Switchgear", "Turbines & generators", "Pumps & compressors", "SCADA / RTUs", "Power quality meters", "Temperature sensors"],
    useCases: [
      {
        title: "Asset condition monitoring",
        description: "A ranked view of which assets are degrading, built on contextualised measurements.",
      },
      {
        title: "Substation digital twin",
        description: "A live representation of equipment state across a substation or plant.",
      },
      {
        title: "Load & loss analytics",
        description: "Load profiles and losses analysed per asset to support operating decisions.",
      },
    ],
    firstStep: "Start with one substation or plant area: connect existing monitoring, build its twin, and validate a condition model on its most critical assets.",
    scene: ["Transformers, switchgear and a feeder", "Condition sensors linked to the edge", "Assets mirrored in the twin", "Rising load on one transformer flagged early"],
  },
  {
    index: "05",
    slug: "fmcg",
    name: "FMCG",
    status: "target",
    application: "Line stoppages, in-line quality, utilities",
    problem: "Fast production cycles leave little margin for quality drift.",
    capability: ["Production Monitoring", "Asset Intelligence", "Process Optimization", "Energy Efficiency"],
    summary:
      "Filling, packing and palletising lines run at high speed with frequent changeovers. MINERVA gives each line a live picture of its machines and stoppages, and ties process conditions to output quality and energy use.",
    challenges: [
      {
        title: "Micro-stops and changeovers",
        description: "Short stops and slow changeovers add up to lost output that is hard to see in shift reports.",
      },
      {
        title: "Quality drift at speed",
        description: "At high line speeds, a small drift in a filler or sealer produces a lot of off-spec product quickly.",
      },
      {
        title: "Utilities cost",
        description: "Compressed air, steam, cooling and power are significant costs but rarely measured per line.",
      },
    ],
    visuals: ["states", "process", "energy"],
    approach: [
      {
        capability: "Production Monitoring",
        problem: "Stoppages invisible between reports.",
        how: "Machine states captured continuously, so every stop and its cause is recorded.",
      },
      {
        capability: "Process Optimization",
        problem: "Drift caught at end-of-line inspection.",
        how: "Fill, seal and temperature parameters monitored against quality outcomes in real time.",
      },
      {
        capability: "Energy Efficiency",
        problem: "Utilities measured for the whole site.",
        how: "Utility consumption attributed to lines, machines and products.",
      },
    ],
    assets: ["Fillers & sealers", "Packing machines", "Palletisers", "Conveyors", "Checkweighers & vision inspection", "Compressors & boilers", "Utility meters"],
    useCases: [
      {
        title: "Line performance visibility",
        description: "Live machine states and a record of every stop and changeover on the line.",
      },
      {
        title: "In-line quality monitoring",
        description: "Alerts when process parameters drift toward off-spec conditions, before inspection catches it.",
      },
      {
        title: "Utility attribution",
        description: "Energy and utility use per line and product to target efficiency work.",
      },
    ],
    firstStep: "Start with one packing line: capture machine states and key process parameters, and validate stoppage and drift detection before rolling out across lines.",
    scene: ["Filling, packing and a conveyor", "Machine states captured continuously", "The line mirrored in the twin", "A filler drifting toward off-spec flagged"],
  },
  {
    index: "06",
    slug: "ports-logistics",
    name: "Ports & logistics",
    status: "target",
    application: "Vehicle and people safety, asset visibility",
    problem: "Equipment and asset visibility fragments across a large physical footprint.",
    capability: ["Asset Tracking", "Operational Visibility", "Equipment Intelligence", "AI-assisted Operations"],
    summary:
      "Terminals, yards and warehouses move containers and goods with cranes, trucks and handling equipment across large areas. MINERVA connects equipment and position data into one operational picture, with safety and condition intelligence on top.",
    challenges: [
      {
        title: "Large, moving operation",
        description: "Equipment and loads move constantly across a wide footprint, and their live position is often unknown.",
      },
      {
        title: "Safety around heavy equipment",
        description: "People and vehicles share space with cranes and reach stackers in busy yards.",
      },
      {
        title: "Equipment availability",
        description: "Crane and vehicle breakdowns ripple through the whole schedule.",
      },
    ],
    visuals: ["tracking", "condition", "vision"],
    approach: [
      {
        capability: "Asset Tracking",
        problem: "Equipment position unknown.",
        how: "Positioning over private cellular or existing networks, with geofenced operating zones.",
      },
      {
        capability: "Equipment Intelligence",
        problem: "Breakdowns found when they happen.",
        how: "Condition data from cranes and vehicles analysed for early signs of failure.",
      },
      {
        capability: "AI-assisted Operations",
        problem: "Safety relies on manual watch.",
        how: "Computer vision and zone logic raise alerts on unsafe proximity and behaviour.",
      },
    ],
    assets: ["Quay & yard cranes", "Reach stackers", "Terminal trucks", "Forklifts", "Container yard zones", "Telematics", "Private 5G / LTE"],
    useCases: [
      {
        title: "Yard equipment visibility",
        description: "Live location and status of handling equipment across the terminal or warehouse.",
      },
      {
        title: "Proximity & zone safety",
        description: "Alerts when people or vehicles come too close to operating equipment or restricted zones.",
      },
      {
        title: "Crane condition monitoring",
        description: "Early warning of degradation on critical lifting equipment.",
      },
    ],
    firstStep: "Start with one class of equipment in one area — the same pattern as the forklift PoC — and extend positioning and safety logic as it proves out.",
    scene: ["Container stacks, a crane and a yard truck", "Equipment positions over the network", "One operational picture of the yard", "A condition alert on one yard truck"],
  },
];
