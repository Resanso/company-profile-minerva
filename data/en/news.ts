/**
 * News & milestones. Replaces the old forward-looking roadmap: only things
 * that have happened or are happening, each linked to its evidence. No
 * targets, client counts or expansion plans here.
 */

export interface NewsItem {
  date: string;
  category: string;
  title: string;
  description: string;
  href: string;
  image?: { src: string; alt: string };
}

export const news: NewsItem[] = [
  {
    date: "October 2026",
    category: "Project IntegrateX",
    title: "Forklift safety PoC on Private 5G at GMF AeroAsia",
    description:
      "MINERVA forklift safety monitoring — AI cameras, geofencing and real-time alerts — implemented on one forklift over Ericsson Private 5G, under the Komdigi × Garuda Spark IntegrateX program.",
    href: "/projects/integratex-forklift-safety",
  },
  {
    date: "26 August 2026",
    category: "Garuda Spark Innovation Hub",
    title: "MINERVA featured at Ericsson’s 5G Innovation Center",
    description:
      "At the launch of Komdigi’s Garuda Spark Innovation Hub in BSD City, MINERVA was presented as a featured solution of Ericsson’s 5G Innovation Center — covered by Telset, Republika, Selular.ID and others.",
    href: "/news#media",
  },
  {
    date: "14 November 2025",
    category: "Recognition",
    title: "MINERVA wins Hackathon 2025 — Ericsson & Qualcomm",
    description:
      "First place among 50 teams at the hackathon organised by Ericsson and Qualcomm with Kemenperin and Komdigi.",
    href: "/portofolio",
    image: { src: "/hackathon-winner.JPG", alt: "The Future Tech team after winning Hackathon 2025" },
  },
  {
    date: "2025",
    category: "Industrial validation",
    title: "Pilot in a live aluminium processing plant",
    description:
      "MINERVA monitoring 10 production assets, with 90 days of operational data processed through the platform.",
    href: "/projects/aluminium-processing-plant",
    image: { src: "/pilot/Pilot2.jpeg", alt: "MINERVA pilot at the aluminium processing plant" },
  },
];
