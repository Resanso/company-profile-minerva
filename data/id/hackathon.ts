/**
 * Hackathon 2025 article (/portofolio) in Bahasa Indonesia. Wording reuses
 * the original Indonesian page (sourced from kumparanTECH) where it covers
 * the same text. Claimed results stay labelled as unverified.
 */
import type { Content } from "@/data/content";

export const hackathonArticle: Content["hackathonArticle"] = {
  metaTitle: "Future Tech juara Hackathon 2025 Ericsson & Qualcomm",
  metaDescription: "Tim Future Tech menjuarai Hackathon 2025 dengan inovasi MINERVA.",
  eyebrow: "Pengakuan — 14 November 2025",
  title: "Future Tech juara Hackathon 2025 Ericsson & Qualcomm",
  lead: "Tim Future Tech keluar sebagai juara pertama Hackathon 2025 berkat inovasinya, MINERVA, dan membawa pulang hadiah utama sebesar Rp 90 juta.",
  imageAlt: "Para pemenang Hackathon 2025",
  caption: "Para pemenang Hackathon 2025 powered by Ericsson dan Qualcomm di FX Sudirman, Jakarta, Jumat (14/11).",
  intro:
    "Hackathon 2025 merupakan hasil kolaborasi antara Ericsson dan Qualcomm, bekerja sama dengan Kementerian Perindustrian (Kemenperin) serta Kementerian Komunikasi dan Digital (Komdigi). Kompetisi ini dirancang untuk menjaring talenta digital yang mampu menciptakan solusi nyata bagi industri di Indonesia. Kompetisi diikuti 50+ tim dan diseleksi menjadi 30 tim sebelum babak final.",
  quote:
    "Kami membangun MINERVA, AI Power Optimization Digital Twin dengan konektivitas 5G real-time untuk manufaktur cerdas, proaktif, dan berkelanjutan.",
  quoteBy: "Perwakilan Tim Future Tech",
  problem:
    "Inovasi MINERVA hadir untuk menjawab masalah besar di sektor manufaktur Indonesia, di mana 46% konsumsi energi nasional berasal dari sektor ini, namun banyak yang masih beroperasi secara manual dan tidak efisien.",
  claimsTitle: "Hasil yang diklaim dari implementasi di Medan",
  claims: [
    ["Reject rate", "12% → 3%"],
    ["Konsumsi energi", "−11%"],
    ["Emisi karbon", "−41%"],
  ],
  claimsNote:
    "Angka di atas merupakan klaim tim sebagaimana dilaporkan pada saat kompetisi, dan belum diverifikasi secara independen.",
  othersTitle: "Pemenang lainnya",
  others: [
    {
      place: "Juara 2",
      name: "Maikroskop",
      description: "Solusi deteksi sel kanker yang mempercepat waktu diagnosis dari 10–14 hari menjadi kurang dari 1 menit.",
    },
    {
      place: "Juara 3",
      name: "Tanikan",
      description: "Sistem AIoT untuk memonitor kolam ikan bioflok guna mencegah kegagalan panen.",
    },
  ],
  supportTitle: "Dukungan industri dan pemerintah",
  support: [
    ["Daniel Ode", "President Director, Ericsson Indonesia"],
    ["Nies Purwati", "Senior Director Government Affairs, Qualcomm"],
    ["Sidik Herman", "Kepala Pusat Diklat SDM Industri, Kemenperin"],
    ["Aju Widya Sari", "Direktur AI & Ekosistem Teknologi Baru, Komdigi"],
    ["Daniel Blockert", "Duta Besar Swedia untuk Indonesia"],
  ],
  source: "Sumber:",
  back: "Kembali ke proyek",
};
