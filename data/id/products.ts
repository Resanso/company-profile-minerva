import type { Content } from "@/data/content";
import { products as enProducts, minervaArchitecture as enArchitecture } from "@/data/en/products";
import { localize } from "@/data/id/localize";

export const products: Content["products"] = localize(enProducts, (p) => p.id, {
  1: {
    title: "Dashboard Digital Twin Interaktif",
    oneLiner:
      "Replika visual real-time dari lantai pabrik Anda untuk kesadaran operasional yang menyeluruh.",
    keyFeatures: [
      "Sinkronisasi langsung dengan sensor IoT dan peralatan produksi",
      "Visualisasi 3D interaktif atas mesin, alur kerja, dan aliran material",
      "Pemantauan terpadu di berbagai lini produksi dan fasilitas",
      "Simulasi skenario untuk menguji perubahan proses sebelum diterapkan",
    ],
    useCases: [
      "Pemantauan lantai pabrik dan deteksi anomali secara real-time",
      "Pengawasan operasional jarak jauh untuk manufaktur multi-lokasi",
      "Pelatihan operator baru dengan replika lingkungan digital",
      "Perbaikan proses secara kolaboratif melalui analisis what-if interaktif",
    ],
  },
  2: {
    title: "Optimasi & Simulasi Energi Berbasis AI",
    oneLiner:
      "AI agent otonom yang terus-menerus mengoptimalkan konsumsi energi di seluruh proses industri.",
    keyFeatures: [
      "Penyeimbangan beban cerdas di seluruh mesin dan jadwal produksi",
      "Agent optimasi otonom yang beradaptasi dengan perubahan kondisi",
      "Prakiraan kebutuhan energi secara prediktif untuk perencanaan sumber daya yang proaktif",
      "Engine simulasi multi-skenario untuk mengevaluasi strategi efisiensi",
    ],
    useCases: [
      "Mengurangi pemborosan energi pada operasi manufaktur dengan konsumsi tinggi",
      "Mengoptimalkan penjadwalan mesin untuk meminimalkan biaya beban puncak",
      "Mengidentifikasi bottleneck proses yang boros energi",
      "Mendukung target keberlanjutan melalui pengelolaan sumber daya yang cerdas",
    ],
  },
  3: {
    title: "Analisis Prediktif & Preskriptif",
    oneLiner:
      "Prakiraan berbasis AI yang memprediksi kegagalan dan merekomendasikan tindakan korektif yang optimal.",
    keyFeatures: [
      "Sistem peringatan dini untuk degradasi peralatan dan potensi kegagalan",
      "Prediksi penyimpangan kualitas untuk menjaga standar output yang konsisten",
      "Rekomendasi preskriptif dengan alternatif tindakan yang diurutkan berdasarkan prioritas",
      "Pembelajaran berkelanjutan dari pola historis dan umpan balik operasional",
    ],
    useCases: [
      "Mencegah downtime tak terencana melalui predictive maintenance",
      "Menjaga konsistensi kualitas produk di setiap batch produksi",
      "Mengoptimalkan jadwal pemeliharaan berdasarkan kondisi aktual peralatan",
      "Mengurangi limbah akibat cacat produk melalui intervensi proses sejak dini",
    ],
  },
  4: {
    title: "Tanya AI Agent untuk Insight Cepat",
    oneLiner:
      "Asisten AI berbahasa alami yang dilatih dengan data pabrik Anda untuk kecerdasan operasional seketika.",
    keyFeatures: [
      "Antarmuka percakapan untuk menelusuri data sensor dan metrik produksi",
      "Analisis tren dan penjelasan anomali secara otomatis",
      "Insight kontekstual dari pola operasional historis",
      "Sintesis pengetahuan dari berbagai sumber data dan sistem",
    ],
    useCases: [
      "Troubleshooting cepat saat terjadi masalah produksi",
      "Mempercepat serah terima shift dengan ringkasan yang dihasilkan AI",
      "Membekali operator dengan akses instan ke pengetahuan teknis",
      "Mengurangi waktu yang dihabiskan untuk menavigasi antarmuka dashboard yang kompleks",
    ],
  },
});

const pillarText: Record<string, { title: string; description: string; output: string }> = {
  "Digital Twin": {
    title: "Digital Twin",
    description: "Model langsung dari aset dan proses, tersinkronisasi dengan pabrik.",
    output: "Kecerdasan Aset",
  },
  "Industrial AI": {
    title: "AI Industri",
    description: "Prediksi, deteksi anomali, dan optimasi pada data yang telah dikontekstualisasi.",
    output: "Kecerdasan Prediktif",
  },
  "AI Agent": {
    title: "AI Agent",
    description: "Akses ke data dan insight pabrik dengan bahasa alami.",
    output: "Kecerdasan Keputusan",
  },
};

const sourceText: Record<string, string> = {
  PLC: "PLC",
  Sensors: "Sensor",
  IoT: "IoT",
  Cameras: "Kamera",
  "5G": "5G",
};

export const minervaArchitecture: Content["minervaArchitecture"] = {
  pillars: enArchitecture.pillars.map((pillar) => {
    const t = pillarText[pillar.title];
    if (!t) throw new Error(`[data/id] Missing Indonesian translation for pillar "${pillar.title}"`);
    return { ...pillar, ...t };
  }),
  dataLayer: {
    title: "Lapisan Data Industri",
    description: "Time series, hierarki aset, dan konteks proses dalam satu model.",
  },
  sources: enArchitecture.sources.map((source) => sourceText[source] ?? source),
};
