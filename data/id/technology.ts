/**
 * Technology section copy (pages 04–05) in Bahasa Indonesia.
 * Deliberately non-quantitative, like the English source.
 */
import type { Content } from "@/data/content";
import {
  flowStages as enFlowStages,
  foundationLayers as enFoundationLayers,
  technologyTopics as enTechnologyTopics,
} from "@/data/en/technology";
import { localize } from "@/data/id/localize";

export const flowStages: Content["flowStages"] = localize(enFlowStages, (s) => s.id, {
  physical: {
    label: "Dunia Industri Fisik",
    headline: "Operasional dimulai di lantai pabrik, bukan di cloud.",
    description:
      "Mesin, peralatan, proses, dan orang-orang yang mengoperasikannya. Di sinilah nilai diciptakan dan di sinilah setiap batasan nyata adanya — termal, mekanis, prosedural, dan manusiawi.",
    elements: ["Mesin", "Peralatan", "Proses", "Operator & engineer"],
  },
  connectivity: {
    label: "Konektivitas & Akuisisi Data",
    headline: "Sinyal diakuisisi dari aset yang sudah ada.",
    description:
      "Lapisan kontrol dan instrumentasi yang ada dibaca di tempatnya, tanpa mengganti perangkat yang sudah terpasang. Konektivitas dipilih per lokasi — jaringan industri kabel, seluler privat, atau kombinasi keduanya.",
    elements: ["PLC & SCADA", "Sensor", "IoT gateway", "Kamera industri", "5G / jaringan privat"],
  },
  data: {
    label: "Data Industri",
    headline: "Sinyal mentah menjadi data operasional yang terstruktur dan terkontekstualisasi.",
    description:
      "Tag dipetakan ke aset, aset ke proses, proses ke konteks produksi. Tanpa kontekstualisasi ini, time series hanyalah deretan angka — bukan sesuatu yang dapat dianalisis oleh engineer maupun model.",
    elements: ["Time series", "Hierarki aset", "Konteks proses", "Riwayat event & alarm"],
  },
  twin: {
    label: "Digital Twin",
    headline: "Representasi digital yang hidup dari operasional fisik.",
    description:
      "Digital twin menyimpan kondisi terkini aset dan proses serta menjaganya tetap tersinkronisasi dengan pabrik. Inilah acuan bersama yang dibaca oleh analitik, simulasi, dan operator.",
    elements: ["Model aset & proses", "Sinkronisasi kondisi secara langsung", "Simulasi skenario", "Representasi spasial"],
  },
  intelligence: {
    label: "Kecerdasan Industri",
    headline: "Analitik dan AI diterapkan pada model yang memahami pabrik.",
    description:
      "Machine learning, deteksi anomali, dan analitik dijalankan pada data yang telah dikontekstualisasi, bukan pada tag yang terisolasi — itulah yang membuat setiap output dapat dikaitkan dengan aset tertentu dan kondisi proses tertentu.",
    elements: ["Machine learning", "Deteksi anomali", "Analitik prediktif", "Optimasi"],
  },
  prediction: {
    label: "Prediksi & Optimasi",
    headline: "Output dinyatakan sebagai kondisi, bukan dashboard.",
    description:
      "Apa yang kemungkinan akan terjadi, pada aset mana, dalam rentang waktu berapa lama — dan respons mana yang lebih tepat di antara pilihan yang tersedia, mengingat batasan produksi saat ini.",
    elements: ["Prakiraan kondisi", "Prediksi penyimpangan", "Rekomendasi berperingkat", "Opsi yang memperhitungkan batasan"],
  },
  action: {
    label: "Tindakan",
    headline: "Keputusan kembali ke operator, dan siklus pun tertutup.",
    description:
      "Intervensi dilakukan di dunia fisik. Hasilnya diamati oleh lapisan akuisisi yang sama yang memulai rantai ini, dan menjadi bukti yang menjadi dasar prediksi berikutnya.",
    elements: ["Intervensi operator", "Tindakan pemeliharaan", "Penyesuaian setpoint", "Umpan balik ke model"],
  },
});

export const foundationLayers: Content["foundationLayers"] = localize(enFoundationLayers, (l) => l.index, {
  "01": {
    title: "Konektivitas Industri",
    description:
      "Menghubungkan mesin, PLC, sensor, kamera, perangkat IoT, dan sistem industri yang sudah ada — membaca perangkat yang terpasang alih-alih menggantinya.",
  },
  "02": {
    title: "Edge Computing",
    description:
      "Memproses data industri di dekat aset fisik, sehingga aplikasi yang sensitif terhadap latensi dan terbatas bandwidth tetap dapat berjalan di lokasi.",
  },
  "03": {
    title: "Platform Data Industri",
    description:
      "Mengumpulkan, mengontekstualisasi, dan menstrukturkan data operasional menjadi model aset dan proses yang dapat digunakan bersama oleh analitik maupun engineer.",
  },
  "04": {
    title: "Digital Twin",
    description:
      "Memelihara representasi digital yang dinamis dari aset dan proses industri, tersinkronisasi dengan kondisi operasional fisik.",
  },
  "05": {
    title: "AI Industri",
    description:
      "Menerapkan machine learning, deteksi anomali, analitik prediktif, dan optimasi pada data operasional yang telah dikontekstualisasi.",
  },
  "06": {
    title: "AI Agent",
    description:
      "Menyediakan antarmuka untuk menelusuri data dan insight industri secara langsung, sehingga pengetahuan operasional dapat diakses tanpa harus menavigasi seluruh sistem.",
  },
});

export const technologyPrinciples: Content["technologyPrinciples"] = [
  {
    title: "Dibangun di atas perangkat yang sudah terpasang",
    description:
      "Dirancang untuk terhubung dengan infrastruktur industri yang sudah beroperasi, baik pada penerapan edge, on-premise, maupun cloud.",
  },
  {
    title: "Terkontekstualisasi, bukan sekadar diagregasi",
    description:
      "Data dipetakan ke aset dan proses sebelum kecerdasan diterapkan — kondisi mesin tertentu, bukan rata-rata seluruh pabrik.",
  },
  {
    title: "Siklus tertutup sejak dirancang",
    description:
      "Setiap output dimaksudkan untuk kembali menjadi keputusan operasional, dan setiap keputusan mengembalikan bukti ke model.",
  },
];

export const technologyTopics: Content["technologyTopics"] = localize(enTechnologyTopics, (t) => t.id, {
  "digital-twin": {
    label: "Digital twin",
    title: "Model hidup dari operasional fisik",
    description:
      "Aset dan proses direpresentasikan secara digital dan tetap tersinkronisasi dengan pabrik — acuan bersama yang dibaca oleh analitik, simulasi, dan operator.",
  },
  "industrial-ai": {
    label: "AI industri",
    title: "Prediksi dan optimasi pada data yang terkontekstualisasi",
    description:
      "Machine learning, deteksi anomali, dan analitik prediktif yang diterapkan pada data yang sudah dipetakan ke aset dan proses — sehingga setiap output dapat ditelusuri asalnya.",
  },
  "computer-vision": {
    label: "Computer vision",
    title: "Edge AI yang mengawasi risiko saat itu juga",
    description:
      "Rekaman kamera dianalisis di edge untuk memantau kondisi operator, pejalan kaki, dan hambatan, dengan peringatan yang dikirim secara real-time.",
  },
  connectivity: {
    label: "Konektivitas & positioning",
    title: "Membaca perangkat terpasang, ke mana pun ia bergerak",
    description:
      "PLC, sensor, dan IoT gateway pada peralatan tetap; Private 5G untuk konektivitas dan positioning berbasis jaringan bagi aset yang bergerak.",
  },
  "ai-agent": {
    label: "AI agent",
    title: "Ajukan pertanyaan kepada pabrik dengan bahasa sehari-hari",
    description:
      "Antarmuka percakapan di atas data operasional, sehingga pengetahuan dapat diakses tanpa harus menavigasi seluruh sistem.",
  },
});
