/**
 * How Future Tech earns: three revenue streams and the lifecycle they follow.
 * Intended commercial architecture, not signed contracts — no prices,
 * customers, counts or returns. Structures are always "may include".
 */
export const businessModel = {
  eyebrow: "Business model / Commercial architecture",
  title: "From engineering projects to enduring industrial intelligence",
  lead: "Future Tech combines industrial engineering, scalable software platforms and lifecycle services to deliver value throughout the operational technology lifecycle.",
  labels: {
    receive: "What you receive",
    structure: "Commercial structure",
    role: "Role in the model",
    products: "Products",
    streams: "Revenue streams along the way",
  },
  streams: [
    {
      name: "Engineering & integration",
      revenue: "Project-based revenue",
      title: "Engineering the foundation",
      text: "We design and integrate the technical infrastructure required to turn complex industrial environments into connected, intelligent systems.",
      receive: [
        "Site assessment and solution architecture",
        "Sensor, equipment, PLC and historian integration",
        "Connectivity and edge infrastructure",
        "Digital twin and industrial AI engineering",
        "Commissioning and deployment",
      ],
      structure: "Project-based engagements, with scope set by your operational requirements.",
      role: "Opens the door: it connects the site and puts a working system on it.",
      products: [] as { name: string; note: string }[],
    },
    {
      name: "Platform & application licensing",
      revenue: "Recurring software revenue",
      title: "Intelligence as a platform",
      text: "Our technology layer connects operational data, industrial assets and intelligent applications, providing a scalable foundation for site-level and enterprise-wide intelligence.",
      receive: [
        "Access to the MINERVA platform",
        "The applications your use case needs",
        "One data foundation, shared across applications",
      ],
      structure:
        "Commercial structures may include annual subscriptions and site, application or enterprise licences, depending on deployment scope and infrastructure.",
      role: "Creates continuity: the software stays in use after the project ends.",
      products: [
        { name: "MINERVA", note: "The industrial intelligence platform" },
        { name: "ARGUS", note: "Safety and visibility · Field-proven" },
        { name: "FLUX", note: "Process intelligence · Prototype, ready to pilot" },
      ],
    },
    {
      name: "Lifecycle & operational services",
      revenue: "Recurring + expansion revenue",
      title: "Intelligence that evolves with your operation",
      text: "We support the evolution of deployed systems, helping industrial organisations maintain, optimise and expand their operational intelligence capabilities.",
      receive: [
        "Maintenance, updates and technical support",
        "System monitoring and optimisation",
        "Model and application updates",
        "Expansion to more assets, lines and sites",
      ],
      structure:
        "Commercial structures may include maintenance and support agreements, managed services and expansion projects, agreed per deployment.",
      role: "Extends the value: each deployment becomes the base for the next one.",
      products: [],
    },
  ],
  lifecycle: {
    eyebrow: "Engagement lifecycle",
    title: "From the first use case to enterprise-scale intelligence",
    lead: "Every engagement starts with a defined operational problem. Solutions are validated before broader deployment, allowing customers to scale based on demonstrated value.",
    stages: [
      { name: "Assess", text: "Understand the operating environment, existing infrastructure, assets and the problem to solve." },
      { name: "Pilot", text: "Prove one use case within an agreed scope, measured against agreed success criteria." },
      { name: "Deploy", text: "Integrate the required systems and introduce the solution into daily operation." },
      { name: "Operate", text: "Provide platform access and the technical or operational services that apply." },
      { name: "Expand", text: "Extend to additional assets, processes, production lines or sites." },
    ],
  },
  closing: {
    title: "Built for the first deployment. Designed for every deployment after.",
    text: "Start with one operational challenge. Prove its value. Expand intelligence across your industrial environment.",
    cta: "Discuss an industrial engagement",
  },
};
