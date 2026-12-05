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
    date: "26 November 2026",
    category: "Project IntegrateX",
    title: "Forklift safety PoC delivered and passed on Ericsson Private 5G",
    description:
      "Demo Day at Garuda Spark Innovation Hub, Biomedical Campus BSD. ARGUS, our AI camera and geofencing system, ran on one forklift over Ericsson Private 5G for GMF AeroAsia's IntegrateX Use Case 2, with Future Tech as main contractor. Every KPI group in the final logbook passed; documentation v1.0 was handed over on 30 November.",
    href: "/projects/integratex-forklift-safety",
    image: { src: "/demoday/demo-day-screens.jpg", alt: "IntegrateX Demo Day screens at Garuda Spark Innovation Hub" },
  },
  {
    date: "21 September 2026",
    category: "Company",
    title: "PT Teknologi Industri Futuristik registered",
    description:
      "The team behind MINERVA incorporates as PT Teknologi Industri Futuristik (NIB 2109260026016), headquartered in Kota Tangerang, Banten. Its first contract, as main contractor for IntegrateX Use Case 2, follows on 9 November.",
    href: "/about#profile",
    image: { src: "/demoday/presentation.jpg", alt: "Future Tech presenting its work" },
  },
  {
    date: "26 August 2026",
    category: "Garuda Spark Innovation Hub",
    title: "MINERVA featured at Ericsson’s 5G Innovation Center",
    description:
      "At the launch of Komdigi’s Garuda Spark Innovation Hub in BSD City, MINERVA was presented as a featured solution of Ericsson’s 5G Innovation Center — covered by Telset, Republika, Selular.ID and others.",
    href: "/news#media",
    image: { src: "/minerva/flux-twin.webp", alt: "MINERVA's live 3D twin on demo data" },
  },
  {
    date: "14 November 2025",
    category: "Recognition",
    title: "MINERVA wins Hackathon 2025 — Ericsson & Qualcomm",
    description:
      "#1 of 50+ teams at the hackathon organised by Ericsson and Qualcomm with Kemenperin and Komdigi. The team was then called “Future of Tech”.",
    href: "/portofolio",
    image: { src: "/hackathon-winner.JPG", alt: "The Future Tech team after winning Hackathon 2025" },
  },
];
