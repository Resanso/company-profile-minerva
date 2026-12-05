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
  capabilityMaturity as enCapabilityMaturity,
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
  | "stageLabel"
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
  | "built"
  | "handedOver"
> & {
  imageAlt?: string;
  /** Alt texts for `gallery`, in the same order as the English source. */
  galleryAlts?: string[];
  /** Party roles, in the same order as the English source. */
  partyRoles?: string[];
  /** Timeline labels and dates, in order. */
  timeline?: { date: string; label: string }[];
  results?: { summary: string; measured: string[]; footnote: string };
  howItWorks?: { alt: string; notes: string[] };
};

const integrateXScopeNote =
  "Infrastruktur jaringan dan penerapan Private 5G disediakan dan dikelola dalam kerangka kolaborasi proyek. Ruang lingkup Future Tech mencakup teknologi dan enablement platform MINERVA.";

const text: Record<string, ProjectText> = {
  "integratex-forklift-safety": {
    program: "IntegrateX Use Case 2 · Main contractor",
    title: "Keselamatan forklift dengan ARGUS, diserahkan dan lulus",
    shortTitle: "Keselamatan forklift · ARGUS",
    sector: "Penerbangan & MRO",
    site: "Garuda Spark Innovation Hub, Biomedical Campus BSD · use case untuk GMF AeroAsia",
    stageLabel: "Terbukti di lapangan",
    status: "Diserahkan dan lulus uji di lokasi · 26 Nov 2026",
    summary:
      "Forklift berbagi ruang dengan teknisi, dan risiko biasanya baru terlihat kalau kebetulan ada yang mengawasi. Sebagai main contractor IntegrateX Use Case 2, Future Tech merancang, membangun dan menguji ARGUS bersama operator sungguhan di Garuda Spark Innovation Hub, Biomedical Campus BSD, di atas Ericsson Private 5G. Kamera memantau pengemudi dan zona, kabin membunyikan alarm, dan setiap kejadian tercatat di alert centre MINERVA. Dinilai dengan logbook KPI yang disepakati sebelum uji coba pertama, semua kelompok KPI lulus.",
    highlights: [
      { label: "Kelompok KPI lulus (satu dengan catatan)", value: "8/8" },
      { label: "Forklift, dengan operator sungguhan", value: "1" },
      { label: "Kamera: kabin dan depan", value: "2" },
    ],
    facts: [
      { label: "Tahap", value: "Diserahkan dan lulus uji di lokasi · 26 Nov 2026" },
      { label: "Peran Future Tech", value: "Main contractor, IntegrateX Use Case 2" },
      { label: "Pemilik use case", value: "GMF AeroAsia" },
      { label: "Lokasi uji", value: "Garuda Spark Innovation Hub, Biomedical Campus BSD" },
      { label: "Jaringan", value: "Ericsson Private 5G" },
      { label: "Ruang lingkup", value: "1 forklift" },
    ],
    imageAlt: "ARGUS edge kit, speaker kabin dan kamera terpasang di forklift uji",
    galleryAlts: [
      "Operator di kabin, dengan kamera kabin dan speaker terlihat",
      "Menguji deteksi kamera kabin dengan tangan",
      "Operator memeriksa peringatan di ponsel",
      "Edge unit dan antena di pelindung atas forklift",
      "Kamera depan terpasang di tiang forklift",
      "Forklift uji dan operator pada Demo Day",
      "Layar Demo Day IntegrateX untuk GMF AeroAsia",
      "Future Tech melakukan presentasi pada Demo Day",
    ],
    challenges: [
      {
        title: "Kendaraan bergerak di antara manusia",
        description: "Forklift berbagi area dengan teknisi, dan situasi berisiko hanya terlihat jika kebetulan ada yang mengawasi.",
      },
      {
        title: "Kondisi pengemudi tidak terpantau",
        description: "Kantuk, distraksi dan penggunaan ponsel di kabin tidak dipantau, sehingga tidak ada peringatan dini.",
      },
      {
        title: "Pengawasan yang terpecah",
        description: "Pemantauan bergantung pada observasi manual, dan kejadian keselamatan tidak tercatat dalam bentuk yang bisa ditinjau.",
      },
    ],
    objectivesLabel: "Tujuan PoC",
    objectives: [
      { title: "Memantau pengemudi", description: "Mendeteksi kantuk, distraksi dan penggunaan ponsel dari kamera kabin." },
      { title: "Memantau zona", description: "Memberi peringatan saat forklift memasuki zona terlarang atau zona eksklusi." },
      { title: "Peringatan di kabin dan pusat", description: "Membunyikan alarm di forklift dan menampilkannya di alert centre MINERVA." },
      { title: "Mencatat setiap kejadian", description: "Mengonfirmasi, menangani dan merekam setiap peringatan, dengan rekaman yang dapat diambil kembali." },
    ],
    pipeline: [
      { step: "01", label: "Tangkap", description: "Kamera kabin memantau pengemudi; kamera depan memantau bahaya." },
      { step: "02", label: "Deteksi", description: "Unit edge AI di forklift menjalankan deteksi langsung di perangkat." },
      { step: "03", label: "Posisi", description: "Positioning di perangkat dan logika zona terlarang memeriksa lokasi forklift." },
      { step: "04", label: "Alarm", description: "Speaker kabin membunyikan alarm secara lokal, tanpa perlu jaringan." },
      { step: "05", label: "Hubungkan", description: "Kejadian dikirim melalui Ericsson Private 5G ke MINERVA." },
      { step: "06", label: "Bertindak", description: "Operator mengonfirmasi, menangani dan mencatat setiap peringatan di alert centre." },
    ],
    techStack: [
      "ARGUS edge kit",
      "Kamera kabin & depan",
      "Edge AI dengan alarm kabin lokal",
      "Positioning di perangkat & logika zona",
      "Ericsson Private 5G",
      "Alert centre MINERVA",
    ],
    partners: ["GMF AeroAsia", "Impactto", "Ericsson", "Garuda Spark Innovation Hub"],
    scopeNote: integrateXScopeNote,
    partyRoles: [
      "Pemilik use case",
      "Mitra program IntegrateX dan pihak pengontrak",
      "Jaringan Private 5G untuk transport data",
      "Lokasi uji, Biomedical Campus BSD",
    ],
    timeline: [
      { date: "9 Nov", label: "Perjanjian ditandatangani" },
      { date: "19 Nov", label: "Uji Private 5G" },
      { date: "23–25 Nov", label: "Pengujian internal" },
      { date: "26 Nov", label: "Demo Day · diserahkan, semua kelompok KPI lulus" },
      { date: "30 Nov", label: "Dokumentasi v1.0" },
    ],
    results: {
      summary: "Kesimpulan logbook KPI akhir, IntegrateX UC-2, Garuda Spark Innovation Hub BSD, November 2026.",
      measured: [
        "Kesiapan jaringan",
        "Konektivitas data posisi",
        "Pelacakan pergerakan",
        "Deteksi kondisi pengemudi",
        "Peringatan diterima di kabin dan dashboard",
        "Waktu pengiriman peringatan",
        "Peringatan zona terlarang dan zona eksklusi",
        "Rekaman kejadian dapat diambil kembali",
      ],
      footnote: "* K3 lulus dengan catatan. Angka sesuai yang tercatat di logbook akhir.",
    },
    built: [
      "Kamera kabin untuk kondisi pengemudi, kamera depan untuk bahaya",
      "Unit edge AI dengan alarm dan speaker kabin lokal",
      "Positioning di perangkat dan logika zona terlarang",
      "Tautan data melalui Ericsson Private 5G",
      "Alert centre MINERVA: konfirmasi, tangani dan catat setiap kejadian",
    ],
    handedOver: ["Desain solusi dan teknis", "Skenario dan hasil pengujian", "Manual pengguna", "Dokumentasi teknis"],
    howItWorks: {
      alt: "Pelindung atas forklift uji dengan edge unit, speaker kabin dan kamera",
      notes: [
        "Speaker kabin: alarm lokal, tanpa perlu jaringan",
        "Menjalankan deteksi AI di perangkat dan terhubung ke private 5G",
        "Kamera kabin di tiang, menghadap pengemudi",
      ],
    },
  },
};

export const projects: Content["projects"] = enProjects.map((project) => {
  const t = text[project.slug];
  if (!t) throw new Error(`[data/id] Missing Indonesian translation for project "${project.slug}"`);
  const { imageAlt, galleryAlts, partyRoles, timeline, results, howItWorks, ...fields } = t;
  return {
    ...project,
    ...fields,
    image: project.image && { ...project.image, alt: imageAlt ?? project.image.alt },
    gallery: project.gallery?.map((g, i) => ({ ...g, alt: galleryAlts?.[i] ?? g.alt })),
    parties: project.parties?.map((p, i) => ({ ...p, role: partyRoles?.[i] ?? p.role })),
    timeline: project.timeline?.map((m, i) => ({ ...m, ...timeline?.[i] })),
    results: project.results && {
      ...project.results,
      summary: results?.summary ?? project.results.summary,
      footnote: results?.footnote ?? project.results.footnote,
      rows: project.results.rows.map((r, i) => ({ ...r, measured: results?.measured[i] ?? r.measured })),
    },
    howItWorks: project.howItWorks && {
      ...project.howItWorks,
      alt: howItWorks?.alt ?? project.howItWorks.alt,
      annotations: project.howItWorks.annotations.map((a, i) => ({ ...a, text: howItWorks?.notes[i] ?? a.text })),
    },
  };
});

/** Recognition shown alongside the projects — a competition, not a deployment. */
export const hackathonRecognition: Content["hackathonRecognition"] = {
  ...enHackathonRecognition,
  title: "Juara, Hackathon 2025 — Ericsson & Qualcomm",
  description:
    "MINERVA meraih peringkat #1 dari 50+ tim dalam hackathon yang diselenggarakan oleh Ericsson dan Qualcomm bersama Kemenperin dan Komdigi.",
  date: "14 November 2025, Jakarta",
  image: { ...enHackathonRecognition.image, alt: "Tim Future Tech setelah menjuarai Hackathon 2025" },
};

const maturityNames: Record<string, string> = {
  "Computer vision & edge AI": "Computer vision & edge AI",
  "Positioning & geofencing": "Positioning & geofencing",
  "Private 5G & industrial networks": "Private 5G & jaringan industri",
  "Equipment & process data integration": "Integrasi data peralatan & proses",
  "Digital twin": "Digital twin",
  "Process data model": "Model data proses",
  "Real-time alerts & operator dashboard": "Peringatan real-time & dashboard operator",
  "Predictive & prescriptive analytics": "Analitik prediktif & preskriptif",
  "Energy optimisation": "Optimasi energi",
  "AI assistant for plant data": "Asisten AI untuk data pabrik",
  "Systems engineering, testing, documentation, handover": "Rekayasa sistem, pengujian, dokumentasi, serah terima",
};

/** Layer names (Sense, Connect…) stay in English, as in the company profile. */
export const capabilityMaturity: Content["capabilityMaturity"] = enCapabilityMaturity.map((g) => ({
  ...g,
  items: g.items.map((item) => {
    const name = maturityNames[item.name];
    if (!name) throw new Error(`[data/id] Missing Indonesian translation for capability "${item.name}"`);
    return { ...item, name };
  }),
}));
