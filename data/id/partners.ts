import type { Content } from "@/data/content";
import { partners as enPartners, ecosystem as enEcosystem } from "@/data/en/partners";
import { localize } from "@/data/id/localize";

// `relationship` values are a typed union and stay in English (rendered as-is).
export const partners: Content["partners"] = localize(enPartners, (p) => p.name, {
  Ericsson: {
    role: "Mitra konektivitas & positioning Private 5G — Project IntegrateX",
  },
  Impactto: {
    role: "Mitra program — Project IntegrateX",
  },
});

const groupTitles: Record<string, string> = {
  "Technology ecosystem": "Ekosistem teknologi",
  Recognition: "Pengakuan",
  "Industrial validation": "Validasi industri",
};

const entryText: Record<string, { name: string; detail: string }> = {
  "Hackathon 2025 — Ericsson & Qualcomm": {
    name: "Hackathon 2025 — Ericsson & Qualcomm",
    detail: "Juara bersama MINERVA · 14 November 2025, Jakarta",
  },
  "Ericsson 5G Innovation Center — Garuda Spark Innovation Hub": {
    name: "Ericsson 5G Innovation Center — Garuda Spark Innovation Hub",
    detail: "MINERVA dipresentasikan sebagai solusi unggulan saat peresmian hub · 26 Agustus 2026, BSD City",
  },
  "Aluminium processing plant": {
    name: "Pabrik pengolahan aluminium",
    detail: "10 aset dipantau · 90 hari data operasional diproses",
  },
  "GMF AeroAsia — Project IntegrateX": {
    name: "GMF AeroAsia — Project IntegrateX",
    detail: "Pemantauan keselamatan forklift di atas Ericsson Private 5G · diimplementasikan pada satu forklift, Okt 2026",
  },
};

/** Technology Ecosystem & Recognition (page 11). */
export const ecosystem: Content["ecosystem"] = enEcosystem.map((group) => {
  const title = groupTitles[group.title];
  if (!title) throw new Error(`[data/id] Missing Indonesian translation for ecosystem group "${group.title}"`);
  return {
    title,
    entries:
      group.title === "Technology ecosystem"
        ? partners.map((partner) => ({
            name: partner.name,
            relationship: partner.relationship,
            detail: partner.role,
          }))
        : group.entries.map((entry) => {
            const text = entryText[entry.name];
            if (!text) throw new Error(`[data/id] Missing Indonesian translation for ecosystem entry "${entry.name}"`);
            return { ...entry, ...text };
          }),
  };
});
