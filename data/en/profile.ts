/**
 * Content for the company-profile pages that sit outside the Technology and
 * MINERVA sections: Who We Are (02), The Industrial Challenge (03),
 * Industrial Implementation (08), Industries & Use Cases (10), and
 * Why Future Tech (12).
 *
 * These pages describe Future Tech the company, not MINERVA the product —
 * keep MINERVA-specific claims out of here; that separation is the point.
 */

export const whoWeAre = {
  description:
    "Future Tech is a deep-tech company developing industrial intelligence systems that bridge physical industrial assets with data, digital twins, and AI.",
  pillars: [
    {
      title: "Industrial Intelligence",
      description:
        "Turning fragmented operational data into a coherent, actionable picture of what a plant is actually doing.",
    },
    {
      title: "Digital Twin",
      description:
        "A live digital representation of physical assets and processes, kept in sync with the plant floor.",
    },
    {
      title: "Industrial AI",
      description:
        "Machine learning and analytics applied to contextualised operational data — prediction and optimisation, not dashboards.",
    },
  ],
};

export const industrialChallenge = {
  sources: ["Machines", "Sensors", "PLC", "Cameras", "Industrial Systems"],
  consequences: [
    "Limited visibility",
    "Reactive maintenance",
    "Operational inefficiency",
    "Slow decisions",
  ],
  transition:
    "Future Tech connects fragmented industrial systems into an intelligent representation of industrial operations.",
};

export interface ImplementationStage {
  label: string;
}

export const implementationStages: ImplementationStage[] = [
  { label: "Industrial Equipment" },
  { label: "PLC / Sensors / Machines" },
  { label: "Industrial Network" },
  { label: "Data Acquisition" },
  { label: "MINERVA" },
  { label: "Digital Twin + AI + Analytics" },
  { label: "Operator / Engineer" },
  { label: "Decision / Action" },
];

/**
 * Industrial Intelligence Applications (page 09). Each category reads
 * Problem → Technology → Outcome, per the brief. Outcomes are stated
 * qualitatively on purpose: no figure appears here until it can be tied to
 * a named site and a deployment stage.
 */
export interface Application {
  index: string;
  title: string;
  problem: string;
  technology: string[];
  outcome: string;
}

export const applications: Application[] = [
  {
    index: "01",
    title: "Asset Intelligence",
    problem:
      "Equipment degradation is found after it causes a stoppage, not before.",
    technology: ["Predictive Maintenance", "Asset Health Monitoring", "Anomaly Detection"],
    outcome:
      "Maintenance planned on the actual condition of each asset, with early warning ahead of failure.",
  },
  {
    index: "02",
    title: "Operational Intelligence",
    problem:
      "Production state is spread across machines, logs and shift reports, so no one sees the whole process at once.",
    technology: ["Digital Twin", "Production Monitoring", "Process Optimization"],
    outcome:
      "One live view of the operation, and process changes tested in the twin before they reach the floor.",
  },
  {
    index: "03",
    title: "Energy Intelligence",
    problem:
      "Energy is metered at the plant level, so waste cannot be traced to a specific line, asset or schedule.",
    technology: ["Energy Monitoring", "Consumption Optimization", "Efficiency Analytics"],
    outcome:
      "Consumption attributed to the assets and processes that drive it, so efficiency work can be targeted.",
  },
  {
    index: "04",
    title: "Workforce Intelligence",
    problem:
      "Operational knowledge and safety awareness depend on who is on shift and what they can see.",
    technology: ["AI Agent", "Operator Assistance", "Computer Vision"],
    outcome:
      "Operators query plant data directly and receive alerts on unsafe conditions as they happen.",
  },
];

export const whyFutureTech = [
  {
    index: "01",
    title: "Fits your site's constraints",
    description: "Detection runs at the edge and keeps alarming without a network. The platform is cloud-hosted, with an on-premise option to validate in a pilot.",
  },
  {
    index: "02",
    title: "Works with what you already run",
    description: "We read from your existing equipment, cameras and control systems. Read-only by default: nothing is written back.",
  },
  {
    index: "03",
    title: "One team, sensor to decision",
    description:
      "The same engineers design, build, test and document every layer, as they did in IntegrateX.",
  },
  {
    index: "04",
    title: "Proof before scale",
    description: "Start with a scoped PoC judged against KPIs you agree up front. Extend only once it has passed.",
  },
];

export const whyFutureTechPositioning =
  "The accountability of a main contractor, with the speed of a focused engineering team: signed on 9 November, delivered and passed on 26 November.";
