/**
 * Relationship labels follow the brief's list (page 11). A logo or a name
 * must never imply a relationship that does not actually exist — pick the
 * label that matches the real arrangement.
 */
export type Relationship =
  | "Technology partner"
  | "Program partner"
  | "Pilot"
  | "PoC"
  | "Customer"
  | "Competition"
  | "Recognition"
  | "Investor";

export interface Partner {
  name: string;
  logo: string;
  relationship: Relationship;
  /** Relationship context shown on hover / screen readers. */
  role: string;
  /** Tailwind height class — wordmarks and stacked marks need different heights to look balanced. */
  heightClass: string;
}

export const partners: Partner[] = [
  {
    name: "Ericsson",
    logo: "/partners/ericsson.png",
    relationship: "Technology partner",
    role: "Private 5G connectivity & positioning partner — Project IntegrateX",
    heightClass: "h-12 md:h-14",
  },
  {
    name: "Impactto",
    logo: "/partners/impactto.png",
    relationship: "Program partner",
    role: "Program partner — Project IntegrateX",
    heightClass: "h-6 md:h-8",
  },
];

export interface EcosystemEntry {
  name: string;
  relationship: Relationship;
  detail: string;
  href?: string;
}

export interface EcosystemGroup {
  title: string;
  entries: EcosystemEntry[];
}

/** Technology Ecosystem & Recognition (page 11). */
export const ecosystem: EcosystemGroup[] = [
  {
    title: "Technology ecosystem",
    entries: partners.map((partner) => ({
      name: partner.name,
      relationship: partner.relationship,
      detail: partner.role,
    })),
  },
  {
    title: "Recognition",
    entries: [
      {
        name: "Hackathon 2025 — Ericsson & Qualcomm",
        relationship: "Competition",
        detail: "Winner with MINERVA · 14 November 2025, Jakarta",
        href: "/portofolio",
      },
      {
        name: "Ericsson 5G Innovation Center — Garuda Spark Innovation Hub",
        relationship: "Recognition",
        detail: "MINERVA presented as a featured solution at the hub’s launch · 26 August 2026, BSD City",
        href: "/news#media",
      },
    ],
  },
  {
    title: "Industrial validation",
    entries: [
      {
        name: "Aluminium processing plant",
        relationship: "Pilot",
        detail: "10 assets monitored · 90 days of operational data processed",
        href: "/projects/aluminium-processing-plant",
      },
      {
        name: "GMF AeroAsia — Project IntegrateX",
        relationship: "PoC",
        detail: "Forklift safety monitoring on Ericsson Private 5G · implemented on one forklift, Oct 2026",
        href: "/projects/integratex-forklift-safety",
      },
    ],
  },
];
