/**
 * What a client buys, in three parts, and how an engagement grows. Written for
 * a buyer who skims: one sentence and three short points per part. Intended
 * commercial architecture, not signed contracts — no prices, customers, counts
 * or returns; payment is always "may include" unless it is project work.
 */
export const businessModel = {
  eyebrow: "Business model",
  title: "We build it, you run on it, we keep it improving",
  lead: "Start with one project. Continue with the platform and support once it is in use.",
  payLabel: "How you pay",
  streams: [
    {
      name: "Build",
      text: "We connect your site and put a working system on it.",
      points: ["Site assessment and design", "Sensors, PLCs and data connected", "Digital twin and AI, deployed"],
      pay: "Per project, with an agreed scope",
    },
    {
      name: "Run",
      text: "Your team works with MINERVA and the applications it needs.",
      points: ["MINERVA, the platform", "ARGUS, for safety around vehicles", "FLUX, for process teams · ready to pilot"],
      pay: "May include a yearly subscription or licence",
    },
    {
      name: "Support",
      text: "We look after the system and extend it when you are ready.",
      points: ["Maintenance and technical support", "Monitoring and model updates", "Expansion to more lines and sites"],
      pay: "May include a support agreement or managed service",
    },
  ],
  lifecycle: {
    eyebrow: "Engagement lifecycle",
    title: "Start small. Expand once it is proven.",
    stages: [
      { name: "Assess", scope: "One problem", text: "We study your site and agree on the problem to solve." },
      { name: "Pilot", scope: "One use case", text: "We test one use case against criteria you agree to." },
      { name: "Deploy", scope: "One site", text: "The system goes into your daily operation." },
      { name: "Operate", scope: "In daily use", text: "Your team uses it, with our support." },
      { name: "Expand", scope: "More sites", text: "We extend it to more assets, lines or sites." },
    ],
    cta: "Discuss your first project",
  },
};
