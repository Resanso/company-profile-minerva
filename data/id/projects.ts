/**
 * Industrial projects in Bahasa Indonesia. Structural fields (slug, stage,
 * capabilities, image src) come from data/en/projects.ts; only text is
 * overridden here. `stage` ("Pilot" | "PoC") stays as the status label.
 *
 * IntegrateX UC-2 PoC implemented 26 Nov 2026 at GSIH, Biomedical Campus BSD.
 */
import type { Content } from "@/data/content";
import type { Project } from "@/data/en/projects";
import {
  projects as enProjects,
  capabilities as enCapabilities,
  hackathonRecognition as enHackathonRecognition,
} from "@/data/en/projects";
import { localize } from "@/data/id/localize";

export const capabilities: Content["capabilities"] = localize(enCapabilities, (c) => c.id, {
  "data-integration": { label: "Integrasi data industri" },
  "digital-twin": { label: "Digital twin" },
  "realtime-monitoring": { label: "Pemantauan real-time" },
  "ai-analytics": { label: "AI & analitik" },
  "asset-tracking": { label: "Pelacakan aset & positioning" },
  "computer-vision": { label: "Computer vision" },
  "geofencing-alerts": { label: "Geofencing & peringatan keselamatan" },
  "private-5g": { label: "Integrasi Private 5G" },
  "edge-processing": { label: "Edge processing" },
});

type ProjectText = Pick<
  Project,
  | "program"
  | "title"
  | "shortTitle"
  | "sector"
  | "site"
  | "status"
  | "summary"
  | "highlights"
  | "facts"
  | "challenges"
  | "objectives"
  | "objectivesLabel"
  | "pipeline"
  | "fit"
  | "techStack"
  | "partners"
  | "scopeNote"
> & {
  imageAlt?: string;
  /** Alt texts for `gallery`, in the same order as the English source. */
  galleryAlts?: string[];
};

const integrateXScopeNote =
  "Infrastruktur jaringan dan penerapan Private 5G disediakan dan dikelola dalam kerangka kolaborasi proyek. Ruang lingkup Future Tech mencakup teknologi dan enablement platform MINERVA.";

const text: Record<string, ProjectText> = {
  "integratex-forklift-safety": {
    program: "Project IntegrateX · Ericsson Private 5G",
    title: "Pemantauan keselamatan forklift berbasis 5G dengan kamera AI & geofencing",
    shortTitle: "Keselamatan forklift & geofencing",
    sector: "Penerbangan & MRO",
    site: "Garuda Spark Innovation Hub, Biomedical Campus BSD · use case untuk GMF AeroAsia",
    status: "PoC terimplementasi · 26 Nov 2026",
    summary:
      "Forklift dan orang-orang di sekitarnya dipantau secara real-time: posisi dan zona terlarang melalui Private 5G, kondisi pengemudi dan bahaya di sekitar melalui edge AI pada dua kamera, serta peringatan begitu risiko terdeteksi.",
    highlights: [
      { label: "Forklift terpasang", value: "1" },
      { label: "Stream kamera AI", value: "2" },
      { label: "Demo day PoC", value: "26 Nov" },
    ],
    facts: [
      { label: "Tahap", value: "PoC terimplementasi · 26 Nov 2026" },
      { label: "Lokasi PoC", value: "Garuda Spark Innovation Hub, Biomedical Campus BSD" },
      { label: "Pemilik use case", value: "GMF AeroAsia, MRO penerbangan" },
      { label: "Peran Future Tech", value: "Main contractor, IntegrateX Use Case 2" },
      { label: "Ruang lingkup", value: "1 forklift" },
      { label: "Konektivitas", value: "Ericsson Private 5G" },
      { label: "Program", value: "IntegrateX Komdigi × Garuda Spark, untuk Impactto" },
    ],
    challenges: [
      {
        title: "Visibilitas forklift yang terbatas",
        description:
          "Lokasi dan pergerakan forklift tidak terlihat secara berkelanjutan di seluruh area operasional, sehingga sulit memantau posisinya di dalam zona yang telah ditentukan.",
      },
      {
        title: "Pemantauan keselamatan real-time yang terbatas",
        description:
          "Kondisi operator dan bahaya di sekitarnya tidak dipantau secara berkelanjutan, sehingga deteksi dini atas kantuk, distraksi, pejalan kaki, dan hambatan menjadi terbatas.",
      },
      {
        title: "Pengawasan yang reaktif dan terfragmentasi",
        description:
          "Pemantauan bergantung pada observasi manual, sementara informasi operasional dan keselamatan tetap terfragmentasi, sehingga membatasi intervensi proaktif.",
      },
    ],
    objectivesLabel: "Tujuan PoC",
    objectives: [
      { title: "Pelacakan forklift real-time", description: "Lokasi, pergerakan, dan zona operasi terlarang melalui perangkat pelacak yang terhubung 5G." },
      { title: "Pemantauan keselamatan berbasis AI", description: "Mendeteksi kantuk, distraksi, dan perilaku berisiko, serta pejalan kaki dan hambatan." },
      { title: "Peringatan keselamatan real-time", description: "Peringatan otomatis kepada pengemudi dan command center ketika kondisi berisiko terdeteksi." },
      { title: "Baseline data keselamatan & dampak", description: "Data event yang terstruktur untuk dibandingkan dengan insiden historis." },
    ],
    pipeline: [
      { step: "01", label: "Tangkap", description: "Edge kit di forklift dan dua kamera (kabin dan menghadap ke depan) menangkap lokasi, kondisi pengemudi, dan lingkungan sekitar." },
      { step: "02", label: "Hubungkan", description: "Data dari forklift yang bergerak ditransmisikan melalui Private 5G." },
      { step: "03", label: "Tentukan posisi", description: "Positioning di perangkat menentukan lokasi dan kedekatan dengan zona terlarang." },
      { step: "04", label: "Proses", description: "Edge AI menganalisis rekaman kamera untuk mendeteksi kantuk, distraksi, pejalan kaki, dan hambatan." },
      { step: "05", label: "Visualisasikan", description: "MINERVA menggabungkan posisi, status, dan event keselamatan ke dalam tampilan command center." },
      { step: "06", label: "Bertindak", description: "Peringatan dikirim ke pengemudi dan command center ketika kondisi berisiko terdeteksi." },
    ],
    techStack: [
      "Ericsson Private 5G",
      "MINERVA Safety Edge kit",
      "Kamera AI kabin & menghadap ke depan",
      "Edge AI / computer vision",
      "Geofencing & logika event",
      "Dashboard command center MINERVA",
    ],
    partners: ["Ericsson", "Impactto", "GMF AeroAsia"],
    scopeNote: integrateXScopeNote,
  },
};

export const projects: Content["projects"] = enProjects.map((project) => {
  const t = text[project.slug];
  if (!t) throw new Error(`[data/id] Missing Indonesian translation for project "${project.slug}"`);
  const { imageAlt, galleryAlts, ...fields } = t;
  return {
    ...project,
    ...fields,
    image: project.image && { ...project.image, alt: imageAlt ?? project.image.alt },
    gallery: project.gallery?.map((g, i) => ({ ...g, alt: galleryAlts?.[i] ?? g.alt })),
  };
});

/** Recognition shown alongside the projects — a competition, not a deployment. */
export const hackathonRecognition: Content["hackathonRecognition"] = {
  ...enHackathonRecognition,
  title: "Juara, Hackathon 2025 — Ericsson & Qualcomm",
  description:
    "MINERVA meraih juara pertama dari 50+ tim dalam hackathon yang diselenggarakan oleh Ericsson dan Qualcomm bersama Kemenperin dan Komdigi.",
  date: "14 November 2025, Jakarta",
  image: { ...enHackathonRecognition.image, alt: "Tim Future Tech setelah menjuarai Hackathon 2025" },
};
