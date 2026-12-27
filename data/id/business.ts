/** Model bisnis dalam Bahasa Indonesia. Struktur komersial yang dituju, bukan kontrak yang sudah ada. */
import type { Content } from "@/data/content";

export const businessModel: Content["businessModel"] = {
  eyebrow: "Model bisnis / Arsitektur komersial",
  title: "Dari proyek rekayasa menjadi kecerdasan industri jangka panjang",
  lead: "Future Tech memadukan rekayasa industri, platform perangkat lunak yang dapat diskalakan, dan layanan berkelanjutan untuk memberi nilai di sepanjang siklus hidup teknologi operasional.",
  labels: {
    receive: "Yang Anda terima",
    structure: "Struktur komersial",
    role: "Peran dalam model",
    products: "Produk",
    streams: "Sumber pendapatan di sepanjang siklus",
  },
  streams: [
    {
      name: "Rekayasa & integrasi",
      revenue: "Pendapatan berbasis proyek",
      title: "Membangun fondasinya",
      text: "Kami merancang dan mengintegrasikan infrastruktur teknis yang mengubah lingkungan industri yang kompleks menjadi sistem yang terhubung dan cerdas.",
      receive: [
        "Asesmen lokasi dan arsitektur solusi",
        "Integrasi sensor, peralatan, PLC, dan historian",
        "Konektivitas dan infrastruktur edge",
        "Rekayasa digital twin dan AI industri",
        "Commissioning dan deployment",
      ],
      structure: "Pekerjaan berbasis proyek, dengan ruang lingkup yang mengikuti kebutuhan operasional Anda.",
      role: "Pembuka jalan: menghubungkan lokasi dan menghadirkan sistem yang bekerja di sana.",
      products: [],
    },
    {
      name: "Lisensi platform & aplikasi",
      revenue: "Pendapatan perangkat lunak berulang",
      title: "Kecerdasan sebagai platform",
      text: "Lapisan teknologi kami menghubungkan data operasional, aset industri, dan aplikasi cerdas sebagai fondasi yang dapat tumbuh dari satu lokasi hingga seluruh perusahaan.",
      receive: [
        "Akses ke platform MINERVA",
        "Aplikasi yang sesuai dengan use case Anda",
        "Satu fondasi data untuk semua aplikasi",
      ],
      structure:
        "Struktur komersial dapat mencakup langganan tahunan serta lisensi per lokasi, per aplikasi, atau tingkat perusahaan, tergantung cakupan deployment dan infrastruktur.",
      role: "Menjaga kesinambungan: perangkat lunak tetap digunakan setelah proyek selesai.",
      products: [
        { name: "MINERVA", note: "Platform kecerdasan industri" },
        { name: "ARGUS", note: "Keselamatan dan visibilitas · Terbukti di lapangan" },
        { name: "FLUX", note: "Kecerdasan proses · Prototipe, siap diuji coba" },
      ],
    },
    {
      name: "Layanan siklus hidup & operasional",
      revenue: "Pendapatan berulang + ekspansi",
      title: "Kecerdasan yang tumbuh bersama operasi Anda",
      text: "Kami mendampingi perkembangan sistem yang sudah berjalan, membantu organisasi industri memelihara, mengoptimalkan, dan memperluas kemampuan kecerdasan operasionalnya.",
      receive: [
        "Pemeliharaan, pembaruan, dan dukungan teknis",
        "Pemantauan dan optimasi sistem",
        "Pembaruan model dan aplikasi",
        "Perluasan ke aset, lini, dan lokasi lain",
      ],
      structure:
        "Struktur komersial dapat mencakup perjanjian pemeliharaan dan dukungan, layanan terkelola, serta proyek perluasan, disepakati per deployment.",
      role: "Memperpanjang nilai: setiap deployment menjadi dasar bagi deployment berikutnya.",
      products: [],
    },
  ],
  lifecycle: {
    eyebrow: "Siklus kerja sama",
    title: "Dari use case pertama hingga kecerdasan skala perusahaan",
    lead: "Setiap kerja sama berawal dari masalah operasional yang jelas. Solusi divalidasi sebelum diterapkan lebih luas, sehingga Anda memperluas berdasarkan nilai yang sudah terbukti.",
    stages: [
      { name: "Asesmen", text: "Memahami lingkungan operasi, infrastruktur yang ada, aset, dan masalah yang perlu diselesaikan." },
      { name: "Pilot", text: "Membuktikan satu use case dalam ruang lingkup yang disepakati, diukur dengan kriteria keberhasilan bersama." },
      { name: "Deployment", text: "Mengintegrasikan sistem yang diperlukan dan menerapkan solusi dalam operasi harian." },
      { name: "Operasi", text: "Menyediakan akses platform serta layanan teknis atau operasional yang relevan." },
      { name: "Ekspansi", text: "Memperluas ke aset, proses, lini produksi, atau lokasi lain." },
    ],
  },
  closing: {
    title: "Dibangun untuk deployment pertama. Dirancang untuk setiap deployment berikutnya.",
    text: "Mulai dari satu tantangan operasional. Buktikan nilainya. Perluas kecerdasan ke seluruh lingkungan industri Anda.",
    cta: "Diskusikan kerja sama industri",
  },
};
