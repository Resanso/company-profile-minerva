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
    date: "26 November 2026",
    category: "Project IntegrateX",
    title: "PoC keselamatan forklift diserahkan dan lulus uji di Ericsson Private 5G",
    description:
      "Demo Day di Garuda Spark Innovation Hub, Biomedical Campus BSD. ARGUS, sistem kamera AI dan geofencing kami, berjalan pada satu forklift melalui Ericsson Private 5G untuk IntegrateX Use Case 2 milik GMF AeroAsia, dengan Future Tech sebagai main contractor. Semua kelompok KPI dalam logbook akhir lulus; dokumentasi v1.0 diserahkan pada 30 November.",
    imageAlt: "Layar Demo Day IntegrateX di Garuda Spark Innovation Hub",
  },
  "/about#profile": {
    date: "21 September 2026",
    category: "Perusahaan",
    title: "PT Teknologi Industri Futuristik resmi terdaftar",
    description:
      "Tim di balik MINERVA berbadan hukum sebagai PT Teknologi Industri Futuristik (NIB 2109260026016), berkantor pusat di Kota Tangerang, Banten. Kontrak pertamanya, sebagai main contractor IntegrateX Use Case 2, menyusul pada 9 November.",
    imageAlt: "Future Tech mempresentasikan karyanya",
  },
  "/news#media": {
    date: "26 Agustus 2026",
    category: "Garuda Spark Innovation Hub",
    title: "MINERVA ditampilkan di 5G Innovation Center Ericsson",
    description:
      "Pada peresmian Garuda Spark Innovation Hub Komdigi di BSD City, MINERVA dipresentasikan sebagai salah satu solusi unggulan 5G Innovation Center Ericsson — diliput oleh Telset, Republika, Selular.ID, dan lainnya.",
    imageAlt: "Live 3D twin MINERVA dengan data demo",
  },
  "/portofolio": {
    date: "14 November 2025",
    category: "Pengakuan",
    title: "MINERVA juara Hackathon 2025 — Ericsson & Qualcomm",
    description:
      "Peringkat #1 dari 50+ tim dalam hackathon yang diselenggarakan oleh Ericsson dan Qualcomm bersama Kemenperin dan Komdigi. Saat itu tim masih bernama “Future of Tech”.",
    imageAlt: "Tim Future Tech setelah menjuarai Hackathon 2025",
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
