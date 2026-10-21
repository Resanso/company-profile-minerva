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

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  description: string;
}

// Ahmad Rafiansyah (Lead Designer) intentionally hidden from this list.
export const team: TeamMember[] = [
  {
    name: "Adrian Badjideh",
    role: "Co-founder & Chief Executive Officer",
    image: "/team/Adrian.jpeg",
    description:
      "6+ years in AI engineering, formerly a database scientist at Siemens Healthineers. Leads strategy and industrial partnerships.",
  },
  {
    name: "Dhafin Rizki",
    role: "Co-founder & Chief Operating Officer",
    image: "/team/Dhafin.jpeg",
    description:
      "3+ years in industrial operations and digital twin deployment. Runs delivery across pilot sites.",
  },
  {
    name: "Resan So",
    role: "Co-founder & Chief Technology Officer",
    image: "/team/Resan.jpeg",
    description:
      "3+ years building software and IoT systems. Owns the platform architecture and the industrial data layer.",
  },
];
