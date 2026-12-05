/**
 * Company-profile copy (pages 02, 03, 08, 09, 10, 12) in Bahasa Indonesia.
 * Company sections describe Future Tech, not MINERVA — keep that separation.
 */
import type { Content } from "@/data/content";
import {
  applications as enApplications,
  whyFutureTech as enWhyFutureTech,
} from "@/data/en/profile";
import { localize } from "@/data/id/localize";

export const whoWeAre: Content["whoWeAre"] = {
  description:
    "Future Tech adalah perusahaan deep-tech yang mengembangkan sistem kecerdasan industri untuk menjembatani aset industri fisik dengan data, digital twin, dan AI.",
  pillars: [
    {
      title: "Kecerdasan Industri",
      description:
        "Mengubah data operasional yang terfragmentasi menjadi gambaran yang utuh dan dapat ditindaklanjuti tentang apa yang sebenarnya terjadi di pabrik.",
    },
    {
      title: "Digital Twin",
      description:
        "Representasi digital yang hidup dari aset dan proses fisik, yang selalu tersinkronisasi dengan lantai pabrik.",
    },
    {
      title: "AI Industri",
      description:
        "Machine learning dan analitik yang diterapkan pada data operasional yang telah dikontekstualisasi — prediksi dan optimasi, bukan sekadar dashboard.",
    },
  ],
};

export const industrialChallenge: Content["industrialChallenge"] = {
  sources: ["Mesin", "Sensor", "PLC", "Kamera", "Sistem Industri"],
  consequences: [
    "Visibilitas terbatas",
    "Pemeliharaan reaktif",
    "Inefisiensi operasional",
    "Keputusan yang lambat",
  ],
  transition:
    "Future Tech menghubungkan sistem industri yang terfragmentasi menjadi representasi cerdas dari operasional industri.",
};

export const implementationStages: Content["implementationStages"] = [
  { label: "Peralatan Industri" },
  { label: "PLC / Sensor / Mesin" },
  { label: "Jaringan Industri" },
  { label: "Akuisisi Data" },
  { label: "MINERVA" },
  { label: "Digital Twin + AI + Analitik" },
  { label: "Operator / Engineer" },
  { label: "Keputusan / Tindakan" },
];

export const applications: Content["applications"] = localize(enApplications, (a) => a.index, {
  "01": {
    title: "Kecerdasan Aset",
    problem: "Degradasi peralatan baru diketahui setelah menyebabkan penghentian operasi, bukan sebelumnya.",
    technology: ["Predictive Maintenance", "Pemantauan Kesehatan Aset", "Deteksi Anomali"],
    outcome:
      "Pemeliharaan direncanakan berdasarkan kondisi aktual setiap aset, dengan peringatan dini sebelum terjadi kegagalan.",
  },
  "02": {
    title: "Kecerdasan Operasional",
    problem:
      "Status produksi tersebar di berbagai mesin, log, dan laporan shift, sehingga tidak ada yang dapat melihat keseluruhan proses sekaligus.",
    technology: ["Digital Twin", "Pemantauan Produksi", "Optimasi Proses"],
    outcome:
      "Satu tampilan langsung atas operasional, dan perubahan proses diuji di digital twin sebelum diterapkan di lantai pabrik.",
  },
  "03": {
    title: "Kecerdasan Energi",
    problem:
      "Energi diukur di tingkat pabrik, sehingga pemborosan tidak dapat ditelusuri ke lini, aset, atau jadwal tertentu.",
    technology: ["Pemantauan Energi", "Optimasi Konsumsi", "Analitik Efisiensi"],
    outcome:
      "Konsumsi dikaitkan dengan aset dan proses yang menggerakkannya, sehingga upaya efisiensi dapat dilakukan secara tepat sasaran.",
  },
  "04": {
    title: "Kecerdasan Tenaga Kerja",
    problem:
      "Pengetahuan operasional dan kesadaran keselamatan bergantung pada siapa yang sedang bertugas dan apa yang dapat mereka lihat.",
    technology: ["AI Agent", "Asistensi Operator", "Computer Vision"],
    outcome:
      "Operator dapat menelusuri data pabrik secara langsung dan menerima peringatan atas kondisi tidak aman saat itu juga.",
  },
});

export const whyFutureTech: Content["whyFutureTech"] = localize(enWhyFutureTech, (w) => w.index, {
  "01": {
    title: "Menyesuaikan kondisi lokasi Anda",
    description: "Deteksi berjalan di edge dan alarm tetap bunyi tanpa jaringan. Platform di-hosting di cloud, dengan opsi on-premise yang divalidasi dalam pilot.",
  },
  "02": {
    title: "Bekerja dengan yang sudah Anda punya",
    description: "Kami membaca dari peralatan, kamera dan sistem kendali yang sudah ada. Read-only secara default: tidak ada yang ditulis balik.",
  },
  "03": {
    title: "Satu tim, dari sensor hingga keputusan",
    description: "Engineer yang sama merancang, membangun, menguji dan mendokumentasikan setiap lapisan, seperti di IntegrateX.",
  },
  "04": {
    title: "Bukti sebelum skala",
    description: "Mulai dengan PoC terukur yang dinilai dengan KPI yang Anda sepakati di awal. Perluas hanya setelah lulus.",
  },
});

export const whyFutureTechPositioning: Content["whyFutureTechPositioning"] =
  "Tanggung jawab seorang main contractor, dengan kecepatan tim engineering yang fokus: kontrak ditandatangani 9 November, diserahkan dan lulus 26 November.";
