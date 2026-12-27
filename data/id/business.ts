/** Cara kerja dan model bisnis dalam Bahasa Indonesia. Struktur komersial yang dituju, bukan kontrak yang sudah ada. */
import type { Content } from "@/data/content";

export const businessModel: Content["businessModel"] = {
  eyebrow: "Cara kami bekerja",
  title: "Mulai dari yang kecil. Perluas setelah terbukti.",
  lead: "Kami mulai dari satu lokasi dan satu masalah. Anda memutuskan untuk melanjutkan setelah pilot memenuhi kriteria yang disepakati.",
  stages: [
    { name: "Asesmen", scope: "Satu masalah", text: "Kami mempelajari lokasi Anda dan menyepakati masalah yang akan diselesaikan." },
    { name: "Pilot", scope: "Satu use case", text: "Kami menguji satu use case dengan kriteria yang Anda setujui." },
    { name: "Deployment", scope: "Satu lokasi", text: "Sistem masuk ke operasi harian Anda." },
    { name: "Operasi", scope: "Dipakai harian", text: "Tim Anda memakainya, dengan dukungan kami." },
    { name: "Ekspansi", scope: "Lebih banyak lokasi", text: "Kami memperluasnya ke aset, lini, atau lokasi lain." },
  ],
  payLabel: "Yang Anda bayar",
  parts: [
    { name: "Bangun", text: "Kami menghubungkan lokasi Anda dan memasang sistem yang bekerja di sana.", pay: "Per proyek, dengan ruang lingkup yang disepakati" },
    { name: "Gunakan", text: "Tim Anda bekerja dengan MINERVA dan aplikasi yang dibutuhkan.", pay: "Dapat mencakup langganan tahunan atau lisensi" },
    { name: "Dukungan", text: "Kami merawat sistemnya dan menjaga modelnya tetap mutakhir.", pay: "Dapat mencakup perjanjian dukungan atau layanan terkelola" },
  ],
  cta: "Diskusikan proyek pertama Anda",
};
