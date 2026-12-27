/**
 * How an engagement grows and what a client pays for. Written for a buyer who
 * skims: five stages, three parts, one sentence each. Intended commercial
 * architecture, not signed contracts — no prices, customers, counts or
 * returns; payment is always "may include" unless it is project work.
 */
export const businessModel = {
  eyebrow: "How we work",
  title: "Start small. Expand once it is proven.",
  lead: "We begin with one site and one problem. You decide whether to go further once the pilot meets the criteria you agreed to.",
  stages: [
    { name: "Assess", scope: "One problem", text: "We study your site and agree on the problem to solve." },
    { name: "Pilot", scope: "One use case", text: "We test one use case against criteria you agree to." },
    { name: "Deploy", scope: "One site", text: "The system goes into your daily operation." },
    { name: "Operate", scope: "In daily use", text: "Your team uses it, with our support." },
    { name: "Expand", scope: "More sites", text: "We extend it to more assets, lines or sites." },
  ],
  payLabel: "What you pay for",
  parts: [
    { name: "Build", text: "We connect your site and put a working system on it.", pay: "Per project, with an agreed scope" },
    { name: "Run", text: "Your team works with MINERVA and the applications it needs.", pay: "May include a yearly subscription or licence" },
    { name: "Support", text: "We maintain the system and keep its models up to date.", pay: "May include a support agreement or managed service" },
  ],
  cta: "Discuss your first project",
};
