import type { Content } from "@/data/content";
import { argus as enArgus, flux as enFlux, dataPosture as enPosture } from "@/data/en/products";

/** Indonesian MINERVA copy. Images, maturity and annotation positions stay single-sourced in data/en. */

export const minerva: Content["minerva"] = {
  title: "MINERVA: satu gambaran live lokasi Anda, dan aplikasi yang menindaklanjutinya.",
  summary:
    "MINERVA adalah platform intelijen industri Future Tech. Platform ini menyatukan data peralatan, kamera, digital twin dan analitik dalam satu lapisan, dan menjalankan aplikasi untuk masalah operasional yang spesifik: ARGUS untuk keselamatan, terbukti di lapangan, dan FLUX untuk intelijen proses, siap dipilotkan. Tampilan di situs ini memakai data demo.",
  today: [
    { label: "Platform web dengan 3D twin, peringatan dan asisten AI", maturity: "prototype" },
    { label: "Alert centre yang dipakai di IntegrateX Use Case 2", maturity: "proven" },
    { label: "ARGUS edge kit untuk keselamatan forklift", maturity: "proven" },
    { label: "Modul prediktif, energi dan AI FLUX", maturity: "prototype" },
    { label: "Backend dan integrasi dengan sistem produksi", maturity: "development" },
  ],
};

const argusNotes = [
  "Kamera kabin memantau pengemudi: kantuk, distraksi dan penggunaan ponsel",
  "Speaker kabin membunyikan alarm langsung di forklift",
  "Operator tetap memegang kendali",
];

export const argus: Content["argus"] = {
  ...enArgus,
  tagline: "Lihat risiko di sekitar kendaraan sebelum menjadi insiden.",
  summary:
    "ARGUS memperingatkan pengemudi dan ruang kontrol begitu pengemudi lelah atau lengah, atau kendaraan masuk zona terlarang, dan mencatat setiap kejadian untuk ditinjau. Diserahkan di IntegrateX Use Case 2, dengan semua kelompok KPI lulus.",
  image: { ...enArgus.image, alt: "Operator di kabin forklift, dengan kamera kabin dan speaker ARGUS terlihat" },
  tested: [
    "Kantuk, distraksi dan penggunaan ponsel oleh pengemudi",
    "Peringatan zona terlarang dan zona eksklusi",
    "Alarm kabin plus alert centre",
    "Setiap kejadian dikonfirmasi, ditangani dan dicatat",
    "Rekaman kejadian dapat diambil kembali",
  ],
  inDevelopment: ["Indoor positioning untuk hangar dan pabrik", "Tampilan armada multi-kendaraan", "Jenis kendaraan tambahan"],
  whereItFits:
    "Forklift dan kendaraan berat di hangar, gudang, pabrik, tambang dan pelabuhan: di mana pun manusia dan mesin berbagi area kerja.",
  photo: {
    ...enArgus.photo,
    alt: "Operator di kabin forklift saat uji coba IntegrateX",
    annotations: enArgus.photo.annotations.map((a, i) => ({ ...a, text: argusNotes[i] })),
  },
};

const fluxCaps = [
  { title: "Live 3D twin", text: "Setiap unit dalam tata letak pabrik dengan status, kondisi dan pembacaan utama secara live.", alt: "Live 3D twin FLUX, data demo" },
  { title: "Simulasi", text: "Uji pengaturan di twin sebelum mengubah lini sebenarnya, dibandingkan dengan praktik saat ini.", alt: "Mode simulasi FLUX pada twin, data demo" },
  { title: "Verifikasi otonom", text: "Jalankan lini di twin dan cocokkan hasil simulasi dengan data sensor nyata." },
  { title: "Predictive maintenance", text: "Skor kondisi per unit dan komponen, dengan perkiraan jadwal servis berikutnya.", alt: "Panel predictive maintenance dan analisis preskriptif FLUX, data demo" },
  { title: "Analisis preskriptif", text: "Apa yang terjadi, mengapa, dan tindakan yang disarankan, ditulis untuk ditinjau engineer." },
  { title: "Optimasi energi", text: "Bandingkan yield, energi per batch baik dan CO₂e dengan praktik saat ini sebelum mengubah lini. Nilai disembunyikan di sini.", alt: "Laporan simulasi FLUX dengan nilai diburamkan" },
  { title: "Tanya agen AI", text: "Pertanyaan dalam bahasa sehari-hari dijawab dari data pabrik, dengan tindakan yang diurutkan dan dapat dijelaskan.", alt: "Ask MINERVA AI menjawab mesin mana yang perlu perhatian, data demo" },
];

const fluxNotes = [
  "Setiap unit menampilkan pembacaan live-nya",
  "Warna cincin menunjukkan berjalan, perawatan atau gangguan",
  "Mode monitoring, simulasi dan otonom",
  "Tanyakan kondisi pabrik dalam bahasa sehari-hari",
];

export const flux: Content["flux"] = {
  ...enFlux,
  tagline: "Satu tampilan live atas proses, dipakai bersama setiap tim.",
  summary:
    "Saat penyimpangan proses berbiaya mahal, data yang bisa menunjukkannya lebih awal biasanya tersebar di sistem yang terpisah. FLUX menyatukan proses dalam satu live digital twin yang dipakai bersama tim operasi, maintenance dan proses, dengan modul simulasi, prediktif dan AI di atasnya. FLUX adalah prototipe yang berfungsi dengan data contoh, siap untuk pilot pertama.",
  image: { ...enFlux.image, alt: "Live 3D twin FLUX dengan data demo dan nama unit yang digeneralisasi" },
  status: "Tampilan memakai data contoh dan nama unit yang digeneralisasi. FLUX adalah prototipe yang berfungsi, siap untuk proyek pilot.",
  capabilities: enFlux.capabilities.map((cap, i) => {
    const t = fluxCaps[i];
    return {
      ...cap,
      title: t.title,
      text: t.text,
      ...("image" in cap && cap.image ? { image: { ...cap.image, alt: t.alt ?? cap.image.alt } } : {}),
    };
  }) as Content["flux"]["capabilities"],
  twin: {
    ...enFlux.twin,
    alt: "Live 3D twin FLUX dengan data demo dan nama unit yang digeneralisasi",
    annotations: enFlux.twin.annotations.map((a, i) => ({ ...a, text: fluxNotes[i] })),
  },
};

export const minervaApps: Content["minervaApps"] = [argus, flux];

const posture = [
  { title: "Read-only secara default", text: "Sistem kami membaca dari peralatan dan kamera. Tidak ada yang ditulis balik ke sistem kendali." },
  { title: "Bekerja di edge", text: "Deteksi dan alarm tetap berjalan secara lokal di perangkat, dekat dengan aset." },
  { title: "Lokasi data", text: "Saat ini di-hosting di cloud; opsi on-premise dapat dikonfigurasi dan divalidasi dalam pilot." },
  { title: "Data Anda tetap milik Anda", text: "Data operasional dan hasil turunannya milik klien; Future Tech memiliki platformnya." },
  { title: "Jujur soal sertifikasi", text: "Future Tech belum memegang sertifikasi ISO 27001 maupun IEC 62443." },
];

export const dataPosture: Content["dataPosture"] = enPosture.map((_, i) => posture[i]);
