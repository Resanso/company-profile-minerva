import type { Content } from "@/data/content";
import { team as enTeam, history as enHistory, values as enValues } from "@/data/en/about";
import { localize } from "@/data/id/localize";

export const visionMission: Content["visionMission"] = {
  company: "Future Tech Industries",
  closing:
    "Future Tech membangun lapisan kecerdasan yang memungkinkan industri memahami operasional fisiknya, mengantisipasi apa yang akan terjadi, dan mengambil keputusan yang lebih baik.",
  vision: {
    title: "Visi",
    content:
      "Memajukan kualitas hidup dan memperkuat ketahanan peradaban melalui pengembangan teknologi mendalam (deep technology) untuk sistem keamanan, pangan, dan sumber daya yang lebih cerdas, tangguh, dan berkelanjutan.",
  },
  // Mission titles are kept in English, as in the source document.
  mission: {
    title: "Misi",
    items: [
      {
        title: "Advancing Deep Technology",
        tags: ["AI", "Sensor", "Edge computing", "Robotika", "Sistem otonom"],
        description:
          "Mengembangkan dan menerapkan teknologi deep-tech, termasuk kecerdasan buatan, sensor, komputasi tepi (edge computing), robotika, dan sistem otonom untuk menjawab tantangan dunia nyata.",
      },
      {
        title: "Strengthening Critical Systems",
        tags: ["Keamanan", "Infrastruktur kritis", "Pangan & iklim", "Sumber daya & industri"],
        description:
          "Memperkuat ketahanan sistem strategis di bidang keamanan dan infrastruktur kritis, ketahanan pangan dan iklim, serta pengolahan sumber daya dan industri.",
      },
      {
        title: "Building Technological Sovereignty",
        tags: ["Interoperabel", "Efisien", "Skalabel"],
        description:
          "Mengembangkan solusi teknologi yang interoperabel, efisien, dan dapat dikembangkan sesuai kebutuhan, guna memperkuat kemandirian teknologi serta mengurangi ketergantungan pada ekosistem yang membatasi akses dan integrasi.",
      },
      {
        title: "Turning Research into Impact",
        tags: ["Keandalan", "Keselamatan", "Efisiensi", "Keberlanjutan"],
        description:
          "Mengubah riset dan rekayasa menjadi solusi yang dapat diterapkan dan diukur dampaknya, dengan mengutamakan keandalan, keselamatan, efisiensi, dan keberlanjutan.",
      },
    ],
  },
  corePrinciple: {
    title: "Core principle",
    content: "Build the technologies that make critical systems more intelligent, autonomous, and resilient.",
  },
};

// Job titles are kept in English, as is customary in Indonesian companies.
export const team: Content["team"] = localize(enTeam, (m) => m.name, {
  "Adrian Putra Pratama Badjideh": {
    role: "Founder & Chief Executive Officer",
    description:
      "Memimpin strategi, kemitraan industri, dan delivery proyek.",
  },
  "Dhafin Rizki": {
    role: "Head of Operational",
    description:
      "Menjalankan operasional proyek, penjadwalan, dan koordinasi dengan klien serta mitra program.",
  },
  "Resan So": {
    role: "Lead Engineer & Tech Lead",
    description:
      "Bertanggung jawab atas arsitektur platform, perangkat edge, dan lapisan data industri.",
  },
});

export const profile: Content["profile"] = {
  title: "Lahir dari riset. Terbukti di lapangan.",
  paragraphs: [
    "Future Tech Industries berakar pada riset industri. Pada 2024, sebagian anggota tim pendiri bekerja sebagai research engineer dalam digitalisasi sebuah operasi proses industri berskala besar. Pengalaman itu masih membentuk cara kami merancang untuk industri proses. Pada 2025 tim membangun MINERVA, platform intelijen industri yang meraih peringkat #1 di Ericsson Hackathon 2025. Setelah ditampilkan di 5G Innovation Center nasional, tim berbadan hukum sebagai PT Teknologi Industri Futuristik pada September 2026.",
    "Beberapa minggu kemudian, Future Tech menandatangani kontrak pertamanya sebagai main contractor dalam program inovasi IntegrateX dan menghadirkan sistem keselamatan AI yang berfungsi pada forklift sungguhan. Kini perusahaan membangun aplikasi MINERVA untuk operasi peleburan, pertambangan dan manufaktur yang datanya terpecah-pecah dan keputusannya tidak bisa menunggu.",
  ],
};

/** CONFIDENTIAL: the 2024 entry must stay exactly this generic line. */
const historyText = [
  {
    date: "2024",
    title: "Riset pendiri",
    text: "Anggota tim pendiri bekerja sebagai research engineer dalam digitalisasi sebuah operasi proses industri berskala besar di Indonesia. Klien, lokasi dan hasilnya tetap rahasia; ini bukan proyek Future Tech.",
  },
  {
    date: "14 Nov 2025",
    title: "Juara hackathon",
    text: "Tim pendiri, saat itu bernama “Future of Tech”, meraih peringkat #1 dari 50+ tim di Ericsson Hackathon 2025 dengan versi pertama MINERVA.",
  },
  {
    date: "26 Agu 2026",
    title: "Showcase publik pertama",
    text: "MINERVA ditampilkan di 5G Innovation Center Ericsson saat peresmian Garuda Spark Innovation Hub Komdigi, BSD City.",
  },
  {
    date: "21 Sep 2026",
    title: "Perusahaan terdaftar",
    text: "PT Teknologi Industri Futuristik terdaftar (NIB 2109260026016), berkantor pusat di Kota Tangerang, Banten.",
  },
  {
    date: "9 Nov 2026",
    title: "Kontrak pertama",
    text: "Ditunjuk sebagai main contractor IntegrateX Use Case 2, sistem keselamatan forklift berbasis AI di atas private 5G.",
  },
  {
    date: "26 Nov 2026",
    title: "PoC diserahkan dan lulus uji",
    text: "Demo Day di Biomedical Campus BSD. Semua kelompok KPI dalam logbook akhir lulus.",
  },
  {
    date: "30 Nov 2026",
    title: "Serah terima",
    text: "Dokumentasi desain, pengujian, pengguna dan teknis v1.0 diserahkan.",
  },
];

export const history: Content["history"] = enHistory.map((_, i) => historyText[i]);

const valuesText = [
  {
    title: "Menguasai seluruh rantai",
    text: "Satu tim bertanggung jawab atas setiap lapisan, dari sensor di aset hingga keputusan di layar. Di IntegrateX kami merancang, membangun, menguji dan mendokumentasikan setiap bagiannya sendiri.",
  },
  {
    title: "Bukti, bukan janji",
    text: "Kami hanya mengklaim apa yang sudah diuji, dan kami memberi label tingkat kematangan pada semua yang kami tampilkan. PoC kami dinilai berdasarkan logbook KPI yang disepakati sebelum uji coba pertama.",
  },
  {
    title: "Turun ke lapangan",
    text: "Kami bekerja di lokasi, berdampingan dengan operator dan engineer yang akan memakai apa yang kami bangun. Setiap pengujian IntegrateX berjalan pada forklift sungguhan dengan operator sungguhan.",
  },
];

export const values: Content["values"] = enValues.map((_, i) => valuesText[i]);
