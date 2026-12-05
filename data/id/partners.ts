import type { Content } from "@/data/content";
import { partners as enPartners, ecosystem as enEcosystem, type Partner } from "@/data/en/partners";

/** Indonesian relationship labels, keyed by the English label. */
const labels: Record<string, string> = {
  "Hackathon organiser · Private 5G in the PoC": "Penyelenggara hackathon · Private 5G di PoC",
  "Hackathon organiser": "Penyelenggara hackathon",
  "Showcase · PoC test site": "Showcase · Lokasi uji PoC",
  "Programme, Use Case 2": "Program, Use Case 2",
  "Contracting party": "Pihak pengontrak",
  "Use-case owner": "Pemilik use case",
  "Organiser, Ericsson Hackathon 2025": "Penyelenggara, Ericsson Hackathon 2025",
  "Showcase at the 5G Innovation Center, Aug 2026; PoC test site":
    "Showcase di 5G Innovation Center, Agu 2026; lokasi uji PoC",
  "Programme for Use Case 2": "Program untuk Use Case 2",
  "Use-case owner, IntegrateX UC-2": "Pemilik use case, IntegrateX UC-2",
  "Private 5G network in the PoC": "Jaringan Private 5G dalam PoC",
};

const names: Record<string, string> = { "IntegrateX programme": "Program IntegrateX" };

function tr(p: Partner): Partner {
  const label = labels[p.label];
  if (!label) throw new Error(`[data/id] Missing Indonesian translation for partner label "${p.label}"`);
  return { ...p, name: names[p.name] ?? p.name, label };
}

const groups: Record<string, string> = {
  "Ericsson Hackathon 2025": "#1 dari 50+ tim, dengan versi pertama MINERVA · 14 November 2025, Jakarta",
  "Garuda Spark Innovation Hub":
    "MINERVA ditampilkan di 5G Innovation Center Ericsson saat peresmian hub · 26 Agustus 2026, BSD City",
  "IntegrateX Use Case 2": "PoC keselamatan forklift diimplementasikan 26 November 2026, Biomedical Campus BSD",
};

export const partners: Content["partners"] = enPartners.map(tr);

export const ecosystem: Content["ecosystem"] = enEcosystem.map((g) => {
  const detail = groups[g.title];
  if (!detail) throw new Error(`[data/id] Missing Indonesian translation for ecosystem group "${g.title}"`);
  return { ...g, detail, partners: g.partners.map(tr) };
});
