/**
 * Press coverage, verified article by article (Oct 2026). Titles are the
 * outlets' original headlines, so this list is shared by both locales.
 * Media refer to the team as "Future of Tech" (its name at the hackathon).
 * Only list an article after opening it and confirming the mention.
 */

export interface PressItem {
  outlet: string;
  title: string;
  /** ISO date. */
  date: string;
  url: string;
  /** Names MINERVA explicitly (not just the team). */
  minerva?: boolean;
}

export const officialRelease = {
  outlet: "Ericsson",
  title:
    "Ericsson, Qualcomm, Ministry of Industry and Ministry of Communication and Digital announced winners of Hackathon 2025",
  date: "2025-11-17",
  url: "https://www.ericsson.com/en/press-releases/2/2025/11/ericsson-qualcomm-ministry-of-industry-and-ministry-of-communication-and-digital-announced-winners-of-hackathon-2025",
};

/** Hackathon 2025 ("Indonesia's NextGen Digital Sprint with 5G and AI") — 1st place. */
export const hackathonCoverage: PressItem[] = [
  {
    outlet: "kumparanTECH",
    title: "Future of Tech Juara Hackathon 2025 Ericsson & Qualcomm, Raih Hadiah Rp 90 Juta",
    date: "2025-11-14",
    url: "https://kumparan.com/kumparantech/future-of-tech-juara-hackathon-2025-ericsson-and-qualcomm-raih-hadiah-rp-90-juta-26F61okxRNS",
    minerva: true,
  },
  {
    outlet: "detikINET",
    title: "Ericsson Gelar Hackathon 2025, Tiga Inovasi 5G & AI Keren Terpilih",
    date: "2025-11-14",
    url: "https://inet.detik.com/cyberlife/d-8211166/ericsson-gelar-hackathon-2025-tiga-inovasi-5g-ai-keren-terpilih",
    minerva: true,
  },
  {
    outlet: "Medcom.id",
    title: "Inilah Daftar Pemenang Ericsson Hackathon 2025",
    date: "2025-11-14",
    url: "https://www.medcom.id/teknologi/news-teknologi/0kpqG2EK-inilah-daftar-pemenang-ericsson-hackathon-2025",
    minerva: true,
  },
  {
    outlet: "Selular.ID",
    title: "Future of Tech Juara Hackathon 2025 Ericsson-Qualcomm",
    date: "2025-11-14",
    url: "https://selular.id/2025/11/future-of-tech-juara-hackathon-2025-ericsson-qualcomm/",
  },
  {
    outlet: "Investortrust",
    title: "Ericsson Bersama Qualcomm, Kemenperin, dan Kemenkomdigi Mengumumkan Pemenang Hackathon 2025",
    date: "2025-11-14",
    url: "https://investortrust.id/business/85560/ericsson-bersama-qualcomm-kemenperin-dan-kemenkomdigi-mengumumkan-pemenang-hackathon-2025",
  },
  {
    outlet: "Merdeka.com",
    title: "Ericsson dan Qualcomm Umumkan Pemenang Hackathon 2025 AI 5G, Solusi Digital Inovatif Siap Hadir",
    date: "2025-11-14",
    url: "https://www.merdeka.com/peristiwa/read/8050477/ericsson-dan-qualcomm-umumkan-pemenang-hackathon-2025-ai-5g-solusi-digital-inovatif-siap-hadir",
  },
  {
    outlet: "TeknoGAV",
    title: "Future of Tech Juara Pertama Hackathon 2025 yang Digelar Ericsson",
    date: "2025-11-16",
    url: "https://www.teknogav.com/2025/11/future-of-tech-juara-pertama-hackathon.html",
  },
  {
    outlet: "Teknobuzz",
    title: "Ericsson Umumkan Pemenang Hackathon 2025",
    date: "2025-11-16",
    url: "https://teknobuzz.id/2025/11/16/ericsson-umumkan-pemenang-hackathon-2025/",
  },
  {
    outlet: "benang.id",
    title: "Bersama Qualcomm, Kemenperin, Komdigi, Ericsson Umumkan Pemenang Hackathon 2025",
    date: "2025-11-16",
    url: "https://benang.id/bersama-qualcomm-kemenperin-komdigi-ericsson-umumkan-pemenang-hackathon-2025/",
    minerva: true,
  },
  {
    outlet: "The News Indonesia",
    title: "3 Inovasi AI+5G Paling Canggih dari Ericsson Hackathon 2025",
    date: "2025-11-16",
    url: "https://thenews.id/3-inovasi-ai5g-paling-canggih-dari-ericsson-hackathon-2025/",
    minerva: true,
  },
  {
    outlet: "Mobitekno",
    title:
      "Raih Juara 1 Ajang Hackathon 2025, Inovasi 5G dan AI 'Digital Twin' dari Grup 'Future of Tech' Jawab Tantangan Industri",
    date: "2025-11-17",
    url: "https://mobitekno.com/read/2025/17/11/future-of-tech-juara-hackathon-2025/",
    minerva: true,
  },
  {
    outlet: "Jagat Review",
    title: "Direct Release: Ericsson, Qualcomm, Kemenperin, dan Komdigi Mengumumkan Pemenang Hackathon 2025",
    date: "2025-11-17",
    url: "https://www.jagatreview.com/2025/11/direct-release-ericsson-qualcommkemenperin-dan-komdigi-mengumumkan-pemenang-hackathon-2025/",
  },
];

/** Garuda Spark Innovation Hub launch, BSD City (26 Aug 2026) — MINERVA featured at Ericsson's 5GIC. */
export const gsihCoverage: PressItem[] = [
  {
    outlet: "Telset",
    title: "KOMDIGI Resmikan Garuda Spark Innovation Hub, Ericsson Hadirkan 5GIC",
    date: "2026-08-28",
    url: "https://telset.id/news/telko/komdigi-resmikan-garuda-spark-innovation-hub-ericsson-hadirkan-5gic",
    minerva: true,
  },
  {
    outlet: "Republika",
    title: "Komdigi Resmikan GSIH, Ericsson Kembangkan Pusat Inovasi 5G di BSD",
    date: "2026-08-28",
    url: "https://ekonomi.republika.co.id/berita/tkgtof416/komdigi-resmikan-gsih-ericsson-kembangkan-pusat-inovasi-5g-di-bsd",
    minerva: true,
  },
  {
    outlet: "Selular.ID",
    title: "Komdigi dan Ericsson Perkuat Inovasi 5G di BSD melalui Garuda Spark",
    date: "2026-08-28",
    url: "https://selular.id/2026/08/komdigi-dan-ericsson-perkuat-inovasi-5g-di-bsd-melalui-garuda-spark/",
    minerva: true,
  },
  {
    outlet: "youngster.id",
    title: "5GIC Dorong Talenta Bawa Ide dari Prototipe ke Industri",
    date: "2026-08-28",
    url: "https://youngster.id/headline/technology/5gic-dorong-talenta-bawa-ide-dari-prototipe-ke-industri/",
    minerva: true,
  },
  {
    outlet: "Zona TI",
    title: "Komdigi Resmikan GSIH dan Ericsson Hadirkan 5GIC untuk Dorong Solusi Digital",
    date: "2026-08-28",
    url: "https://www.zonati.id/2026/08/28/komdigi-resmikan-gsih-dan-ericsson-hadirkan-5gic-untuk-dorong-solusi-digital/",
    minerva: true,
  },
  {
    outlet: "IndoTelko",
    title: "Komdigi dan Ericsson buka pusat inovasi 5G",
    date: "2026-08-30",
    url: "https://www.indotelko.com/read/1787929605/komdigi-dan-ericsson-buka-pusat-inovasi-5g",
    minerva: true,
  },
  {
    outlet: "review1st",
    title: "KOMDIGI Resmikan Garuda Spark Innovation Hub BSD City",
    date: "2026-08-30",
    url: "https://review1st.com/news/komdigi-resmikan-garuda-spark-innovation-hub-bsd-city/",
    minerva: true,
  },
  {
    outlet: "mmINDUSTRI",
    title: "KOMDIGI Resmikan GSIH Ericsson Tingkatkan Inovasi 5G",
    date: "2026-08-31",
    url: "https://www.mmindustri.co.id/komdigi-resmikan-gsih-ericsson-tingkatkan-inovasi-5g/",
    minerva: true,
  },
  {
    outlet: "Laptophia",
    title: "KOMDIGI Resmikan Garuda Spark Innovation Hub di BSD City, Ericsson Unjuk Gigi Lewat Pusat Inovasi 5G",
    date: "2026-09-01",
    url: "https://www.laptophia.com/2026/09/komdigi-resmikan-garuda-spark.html",
    minerva: true,
  },
  {
    outlet: "Bisnis.com",
    title: "Ericsson dan Komdigi Perkuat Ekosistem Digital melalui 5G Innovation Center",
    date: "2026-08-26",
    url: "https://foto.bisnis.com/view/20260826/1999531/ericsson-dan-komdigi-perkuat-ekosistem-digital-melalui-5g-innovation-center",
  },
];

/** Distinct outlets across all coverage, for the "As covered by" strip. */
export const pressOutlets = Array.from(
  new Set([...hackathonCoverage, ...gsihCoverage].map((p) => p.outlet)),
);
