import type { Content } from "@/data/content";
import { news as enNews } from "@/data/en/news";

type NewsText = {
  date: string;
  category: string;
  title: string;
  description: string;
  imageAlt?: string;
};

const text: Record<string, NewsText> = {
  "/projects/integratex-forklift-safety": {
    date: "Oktober 2026",
    category: "Project IntegrateX",
    title: "PoC keselamatan forklift di atas Private 5G di GMF AeroAsia",
    description:
      "Pemantauan keselamatan forklift MINERVA — kamera AI, geofencing, dan peringatan real-time — diimplementasikan pada satu forklift melalui Ericsson Private 5G, dalam program IntegrateX Komdigi × Garuda Spark.",
  },
  "/news#media": {
    date: "26 Agustus 2026",
    category: "Garuda Spark Innovation Hub",
    title: "MINERVA ditampilkan di 5G Innovation Center Ericsson",
    description:
      "Pada peresmian Garuda Spark Innovation Hub Komdigi di BSD City, MINERVA dipresentasikan sebagai salah satu solusi unggulan 5G Innovation Center Ericsson — diliput oleh Telset, Republika, Selular.ID, dan lainnya.",
  },
  "/portofolio": {
    date: "14 November 2025",
    category: "Pengakuan",
    title: "MINERVA juara Hackathon 2025 — Ericsson & Qualcomm",
    description:
      "Juara pertama dari 50 tim dalam hackathon yang diselenggarakan oleh Ericsson dan Qualcomm bersama Kemenperin dan Komdigi.",
    imageAlt: "Tim Future Tech setelah menjuarai Hackathon 2025",
  },
  "/projects/aluminium-processing-plant": {
    date: "2025",
    category: "Validasi industri",
    title: "Pilot di pabrik pengolahan aluminium yang beroperasi",
    description:
      "MINERVA memantau 10 aset produksi, dengan 90 hari data operasional yang telah diproses melalui platform.",
    imageAlt: "Pilot MINERVA di pabrik pengolahan aluminium",
  },
};

// Keyed by href; image src stays single-sourced in data/en.
export const news: Content["news"] = enNews.map((item) => {
  const t = text[item.href];
  if (!t) throw new Error(`[data/id] Missing Indonesian translation for news item "${item.href}"`);
  const { imageAlt, ...fields } = t;
  return {
    ...item,
    ...fields,
    ...(item.image ? { image: { ...item.image, alt: imageAlt ?? item.image.alt } } : {}),
  };
});
