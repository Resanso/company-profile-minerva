export const visionMission = {
  /** Company name as stated in the vision document. */
  company: "Future Tech Industries",
  /** Closing statement from the brief's page 13. */
  closing:
    "Future Tech is building the intelligence layer that enables industries to understand their physical operations, anticipate what happens next, and make better decisions.",
  vision: {
    title: "Vision",
    content:
      "To advance quality of life and strengthen the resilience of civilisation by developing deep technology for smarter, more resilient and more sustainable security, food and resource systems.",
  },
  mission: {
    title: "Mission",
    items: [
      {
        title: "Advancing Deep Technology",
        tags: ["AI", "Sensors", "Edge computing", "Robotics", "Autonomous systems"],
        description:
          "Develop and apply deep technology — including artificial intelligence, sensors, edge computing, robotics and autonomous systems — to address real-world challenges.",
      },
      {
        title: "Strengthening Critical Systems",
        tags: ["Security", "Critical infrastructure", "Food & climate", "Resources & industry"],
        description:
          "Strengthen the resilience of strategic systems in security and critical infrastructure, food and climate resilience, and resource processing and industry.",
      },
      {
        title: "Building Technological Sovereignty",
        tags: ["Interoperable", "Efficient", "Scalable"],
        description:
          "Develop interoperable, efficient and scalable technology solutions that strengthen technological independence and reduce dependence on ecosystems that restrict access and integration.",
      },
      {
        title: "Turning Research into Impact",
        tags: ["Reliability", "Safety", "Efficiency", "Sustainability"],
        description:
          "Turn research and engineering into deployable solutions with measurable impact, prioritising reliability, safety, efficiency and sustainability.",
      },
    ],
  },
  corePrinciple: {
    title: "Core principle",
    content: "Build the technologies that make critical systems more intelligent, autonomous, and resilient.",
  },
};

/** Profile and history (Company Profile Dec 2026, page 3). */
export const profile = {
  title: "Built in research. Proven on the floor.",
  paragraphs: [
    "Future Tech Industries has its roots in industrial research. In 2024, members of the founding team worked as research engineers on the digitalisation of a large industrial process operation. That experience still shapes how we design for process industries. In 2025 the team built MINERVA, an industrial intelligence platform that took #1 at the Ericsson Hackathon 2025. After a showcase at the national 5G Innovation Center, the team incorporated as PT Teknologi Industri Futuristik in September 2026.",
    "Weeks later, Future Tech signed its first contract as main contractor in the IntegrateX innovation programme and delivered a working AI safety system on a real forklift. Today the company builds MINERVA applications for smelting, mining and manufacturing operations whose data is fragmented and whose decisions cannot wait.",
  ],
};

export interface HistoryEntry {
  date: string;
  title: string;
  text: string;
}

/**
 * Dated history. CONFIDENTIAL: the 2024 entry must stay exactly this generic
 * line — never name the client, material, site, partner or results, and never
 * link it to MINERVA's origin.
 */
export const history: HistoryEntry[] = [
  {
    date: "2024",
    title: "Founding research",
    text: "Founding team members work as research engineers on digitalising a large-scale industrial process operation in Indonesia. Client, site and results remain confidential; this was not a Future Tech project.",
  },
  {
    date: "14 Nov 2025",
    title: "Hackathon win",
    text: "The founding team, then called “Future of Tech”, takes #1 of 50+ teams at the Ericsson Hackathon 2025 with the first version of MINERVA.",
  },
  {
    date: "26 Aug 2026",
    title: "First public showcase",
    text: "MINERVA is shown at Ericsson’s 5G Innovation Center during the launch of Komdigi’s Garuda Spark Innovation Hub, BSD City.",
  },
  {
    date: "21 Sep 2026",
    title: "Company registered",
    text: "PT Teknologi Industri Futuristik is registered (NIB 2109260026016), headquartered in Kota Tangerang, Banten.",
  },
  {
    date: "9 Nov 2026",
    title: "First contract",
    text: "Signed as main contractor for IntegrateX Use Case 2, an AI forklift-safety system on private 5G.",
  },
  {
    date: "26 Nov 2026",
    title: "PoC delivered and passed",
    text: "Demo Day at Biomedical Campus BSD. Every KPI group in the final logbook passes.",
  },
  {
    date: "30 Nov 2026",
    title: "Handover",
    text: "Design, test, user and technical documentation v1.0 handed over.",
  },
];

/** Values (Company Profile Dec 2026, page 4). Typographic rows, no icons. */
export const values = [
  {
    title: "Own the whole chain",
    text: "One team answers for every layer, from the sensor on the asset to the decision on the screen. In IntegrateX we designed, built, tested and documented every part ourselves.",
  },
  {
    title: "Proof over promise",
    text: "We claim only what has been tested, and we label the maturity of everything we show. Our PoC was judged against a KPI logbook agreed before the first trial.",
  },
  {
    title: "On the floor",
    text: "We work on site, next to the operators and engineers who will use what we build. Every IntegrateX test ran on a real forklift with a real operator.",
  },
];

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  description: string;
}

// Ahmad Rafiansyah (Lead Designer) intentionally hidden from this list.
export const team: TeamMember[] = [
  {
    name: "Adrian Putra Pratama Badjideh",
    role: "Founder & Chief Executive Officer",
    image: "/team/Adrian.jpeg",
    description:
      "Leads strategy, industrial partnerships and project delivery.",
  },
  {
    name: "Dhafin Rizki",
    role: "Head of Operational",
    image: "/team/Dhafin.jpeg",
    description:
      "Runs project operations, scheduling and coordination with clients and programme partners.",
  },
  {
    name: "Resan So",
    role: "Lead Engineer & Tech Lead",
    image: "/team/Resan.jpeg",
    description:
      "Owns the platform architecture, the edge devices and the industrial data layer.",
  },
];
