/**
 * Partners and ecosystem (company profile Dec 2026, §3.8). Every logo keeps
 * its relationship label: a logo or a name must never imply more than the
 * real arrangement. Logos render in grayscale. IntegrateX has no logo, so its
 * name is set as text. Logo-use permission is still to be confirmed with each
 * organisation.
 */

export interface Partner {
  name: string;
  /** Omit to set the name as text (no logo available). */
  logo?: string;
  /** Relationship label, always shown. */
  label: string;
  /** Tailwind height class: stacked marks need more height than wordmarks. */
  heightClass: string;
}

const logos = {
  ericsson: { logo: "/partners/ericsson.svg", heightClass: "h-10" },
  qualcomm: { logo: "/partners/qualcomm.svg", heightClass: "h-5" },
  kemenperin: { logo: "/partners/kemenperin.svg", heightClass: "h-9" },
  komdigi: { logo: "/partners/komdigi.svg", heightClass: "h-10" },
  garudaspark: { logo: "/partners/garudaspark.svg", heightClass: "h-8" },
  impactto: { logo: "/partners/impactto.png", heightClass: "h-6" },
  gmf: { logo: "/partners/gmf.png", heightClass: "h-6" },
};

/** Logo strip (home). One entry per organisation. */
export const partners: Partner[] = [
  { name: "Ericsson", ...logos.ericsson, label: "Hackathon organiser · Private 5G in the PoC" },
  { name: "Qualcomm", ...logos.qualcomm, label: "Hackathon organiser" },
  { name: "Kemenperin", ...logos.kemenperin, label: "Hackathon organiser" },
  { name: "Komdigi", ...logos.komdigi, label: "Hackathon organiser" },
  { name: "Garuda Spark Innovation Hub", ...logos.garudaspark, label: "Showcase · PoC test site" },
  { name: "IntegrateX", heightClass: "h-6", label: "Programme, Use Case 2" },
  { name: "Impactto", ...logos.impactto, label: "Contracting party" },
  { name: "GMF AeroAsia", ...logos.gmf, label: "Use-case owner" },
];

export interface EcosystemGroup {
  title: string;
  detail: string;
  href?: string;
  partners: Partner[];
}

/** Ecosystem & recognition (/about), grouped by what actually happened. */
export const ecosystem: EcosystemGroup[] = [
  {
    title: "Ericsson Hackathon 2025",
    detail: "#1 of 50+ teams, with the first version of MINERVA · 14 November 2025, Jakarta",
    href: "/portofolio",
    partners: [
      { name: "Ericsson", ...logos.ericsson, label: "Organiser, Ericsson Hackathon 2025" },
      { name: "Qualcomm", ...logos.qualcomm, label: "Organiser, Ericsson Hackathon 2025" },
      { name: "Kemenperin", ...logos.kemenperin, label: "Organiser, Ericsson Hackathon 2025" },
      { name: "Komdigi", ...logos.komdigi, label: "Organiser, Ericsson Hackathon 2025" },
    ],
  },
  {
    title: "Garuda Spark Innovation Hub",
    detail: "MINERVA shown at Ericsson’s 5G Innovation Center at the hub’s launch · 26 August 2026, BSD City",
    href: "/news#media",
    partners: [
      {
        name: "Garuda Spark Innovation Hub · Ericsson",
        ...logos.garudaspark,
        label: "Showcase at the 5G Innovation Center, Aug 2026; PoC test site",
      },
    ],
  },
  {
    title: "IntegrateX Use Case 2",
    detail: "Forklift safety PoC implemented 26 November 2026, Biomedical Campus BSD",
    href: "/projects/integratex-forklift-safety",
    partners: [
      { name: "IntegrateX programme", heightClass: "h-6", label: "Programme for Use Case 2" },
      { name: "Impactto", ...logos.impactto, label: "Contracting party" },
      { name: "GMF AeroAsia", ...logos.gmf, label: "Use-case owner, IntegrateX UC-2" },
      { name: "Ericsson", ...logos.ericsson, label: "Private 5G network in the PoC" },
    ],
  },
];
