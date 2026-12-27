/** Model bisnis dalam Bahasa Indonesia. Struktur komersial yang dituju, bukan kontrak yang sudah ada. */
import type { Content } from "@/data/content";

export const businessModel: Content["businessModel"] = {
  eyebrow: "Model bisnis",
  title: "Kami bangun, Anda gunakan, kami terus kembangkan",
  lead: "Mulai dari satu proyek. Lanjutkan dengan platform dan dukungan setelah sistemnya dipakai.",
  payLabel: "Cara pembayaran",
  streams: [
    {
      name: "Bangun",
      text: "Kami menghubungkan lokasi Anda dan memasang sistem yang bekerja di sana.",
      points: ["Asesmen lokasi dan desain", "Sensor, PLC, dan data terhubung", "Digital twin dan AI, siap dipakai"],
      pay: "Per proyek, dengan ruang lingkup yang disepakati",
    },
    {
      name: "Gunakan",
      text: "Tim Anda bekerja dengan MINERVA dan aplikasi yang dibutuhkan.",
      points: ["MINERVA, platformnya", "ARGUS, untuk keselamatan di sekitar kendaraan", "FLUX, untuk tim proses · siap diuji coba"],
      pay: "Dapat mencakup langganan tahunan atau lisensi",
    },
    {
      name: "Dukungan",
      text: "Kami merawat sistemnya dan memperluasnya saat Anda siap.",
      points: ["Pemeliharaan dan dukungan teknis", "Pemantauan dan pembaruan model", "Perluasan ke lini dan lokasi lain"],
      pay: "Dapat mencakup perjanjian dukungan atau layanan terkelola",
    },
  ],
  lifecycle: {
    eyebrow: "Siklus kerja sama",
    title: "Mulai dari yang kecil. Perluas setelah terbukti.",
    stages: [
      { name: "Asesmen", scope: "Satu masalah", text: "Kami mempelajari lokasi Anda dan menyepakati masalah yang akan diselesaikan." },
      { name: "Pilot", scope: "Satu use case", text: "Kami menguji satu use case dengan kriteria yang Anda setujui." },
      { name: "Deployment", scope: "Satu lokasi", text: "Sistem masuk ke operasi harian Anda." },
      { name: "Operasi", scope: "Dipakai harian", text: "Tim Anda memakainya, dengan dukungan kami." },
      { name: "Ekspansi", scope: "Lebih banyak lokasi", text: "Kami memperluasnya ke aset, lini, atau lokasi lain." },
    ],
    cta: "Diskusikan proyek pertama Anda",
  },
};
