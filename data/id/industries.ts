/**
 * Industries (brief page 10) in Bahasa Indonesia, with depth for
 * /industries/[slug]. These pages claim no deployments, customers or figures —
 * real proof comes only from the linked projects. Structural fields (index,
 * slug, projectSlugs) stay in data/en/industries.ts.
 *
 * `approach[].capability` reuses the translated `capability` chip names.
 */
import type { Content } from "@/data/content";
import { industries as enIndustries } from "@/data/en/industries";
import { localize } from "@/data/id/localize";

export const industries: Content["industries"] = localize(enIndustries, (i) => i.slug, {
  manufacturing: {
    name: "Manufaktur",
    problem: "Variasi produksi dan downtime tak terencana menggerus throughput.",
    capability: ["Kecerdasan Produksi", "Digital Twin", "Predictive Maintenance", "Optimasi Proses"],
    summary:
      "Produsen manufaktur diskrit maupun proses menjalankan lini di mana setiap mesin sudah menghasilkan data — di PLC, historian, dan spreadsheet yang jarang saling terhubung. MINERVA menyatukan data tersebut ke dalam satu model langsung dari lini produksi, sehingga variasi dan kegagalan terlihat sebelum menggerus output.",
    challenges: [
      {
        title: "Downtime tak terencana",
        description:
          "Kegagalan mesin baru diketahui ketika lini berhenti, dan pemeliharaan direncanakan berdasarkan kalender, bukan kondisi aktual.",
      },
      {
        title: "Variasi proses yang tersembunyi",
        description:
          "Penyimpangan kecil pada suhu, kecepatan, atau tekanan baru muncul belakangan sebagai scrap dan pengerjaan ulang, jauh setelah penyebabnya berlalu.",
      },
      {
        title: "Data lini yang terfragmentasi",
        description:
          "Setiap mesin dan shift menyimpan catatannya sendiri, sehingga tidak ada yang memiliki satu gambaran terkini tentang lini produksi.",
      },
    ],
    approach: [
      {
        capability: "Digital Twin",
        problem: "Tidak ada tampilan langsung bersama atas lini produksi.",
        how: "Digital twin dari mesin dan aliran material, yang tersinkronisasi dengan data PLC dan sensor.",
      },
      {
        capability: "Predictive Maintenance",
        problem: "Kegagalan baru diketahui setelah terjadi.",
        how: "Model kondisi berbasis getaran, suhu, dan arus listrik menandai degradasi pada setiap aset.",
      },
      {
        capability: "Optimasi Proses",
        problem: "Variasi terlambat ditelusuri.",
        how: "Parameter proses dikorelasikan dengan hasil kualitas, sehingga penyimpangan tertangkap sejak mulai terjadi.",
      },
      {
        capability: "AI Agent",
        problem: "Insight terkunci di dalam dashboard.",
        how: "Supervisor menanyakan kondisi mesin atau shift dalam bahasa sehari-hari dan mendapatkan jawaban dari data pabrik.",
      },
    ],
    assets: [
      "PLC & SCADA",
      "Mesin CNC & machining center",
      "Konveyor",
      "Robot",
      "Meter energi",
      "Sensor getaran & suhu",
      "MES / historian",
      "Data inspeksi kualitas",
    ],
    useCases: [
      {
        title: "Digital twin tingkat lini",
        description:
          "Status langsung setiap mesin dan buffer di lini produksi, dengan riwayat untuk memutar ulang apa yang terjadi dalam satu shift.",
      },
      {
        title: "Pemeliharaan berbasis kondisi",
        description: "Pemeliharaan dijadwalkan berdasarkan kesehatan terukur setiap aset, bukan interval tetap.",
      },
      {
        title: "Peringatan penyimpangan kualitas",
        description: "Peringatan dini ketika parameter proses bergeser menuju kondisi yang berkaitan dengan cacat produk.",
      },
    ],
    firstStep:
      "Mulai dengan satu lini produksi: hubungkan PLC-nya dan beberapa sensor kondisi, bangun digital twin-nya, lalu validasi satu use case prediktif sebelum memperluas cakupan.",
  },
  "mining-smelting": {
    name: "Pertambangan & Smelter",
    problem: "Alat berat beroperasi terus-menerus dengan sedikit ruang untuk kejutan.",
    capability: ["Kecerdasan Aset", "Pemantauan Peralatan", "Optimasi Energi"],
    summary:
      "Smelter, casthouse, dan pabrik pengolahan menjalankan proses bersuhu tinggi, berkelanjutan, dan padat energi dengan peralatan berat. MINERVA mengubah sinyal peralatan dan proses menjadi digital twin langsung dengan analitik di atasnya, sehingga penyimpangan terlihat sebelum menjadi henti operasi.",
    challenges: [
      {
        title: "Peralatan berkelanjutan berisiko tinggi",
        description:
          "Tungku, lini pengecoran, dan homogenizer beroperasi sepanjang waktu; penghentian tak terencana berbiaya tinggi dan lambat dipulihkan.",
      },
      {
        title: "Intensitas energi",
        description:
          "Energi merupakan salah satu biaya operasional terbesar, tetapi jarang dikaitkan dengan peralatan dan kondisi proses spesifik yang menggerakkannya.",
      },
      {
        title: "Lokasi yang keras dan tersebar",
        description:
          "Panas, debu, dan jarak membuat inspeksi manual sulit dan akuisisi data tidak merata di seluruh lokasi.",
      },
    ],
    approach: [
      {
        capability: "Pemantauan Peralatan",
        problem: "Kesehatan peralatan hanya terlihat saat inspeksi rutin.",
        how: "Akuisisi berkelanjutan dari PLC dan sensor pada tungku, peralatan pengecoran, dan peralatan penanganan material.",
      },
      {
        capability: "Kecerdasan Aset",
        problem: "Sinyal tanpa konteks.",
        how: "Tag dipetakan ke aset dan tahapan proses, sehingga setiap pembacaan terkait dengan mesin dan kondisi tertentu.",
      },
      {
        capability: "Optimasi Energi",
        problem: "Energi hanya diukur di tingkat pabrik.",
        how: "Konsumsi dikaitkan dengan peralatan dan kondisi proses untuk menunjukkan di mana upaya efisiensi memberikan hasil.",
      },
    ],
    assets: [
      "Tungku",
      "Lini pengecoran",
      "Homogenizer",
      "Ladle & peralatan penanganan",
      "Panel PLC",
      "Sensor suhu & arus",
      "Meter energi",
      "Log proses",
    ],
    useCases: [
      {
        title: "Digital twin casthouse",
        description: "Model langsung dari tungku dan peralatan pengecoran, yang tersinkronisasi dengan lantai pabrik.",
      },
      {
        title: "Pemantauan kondisi peralatan",
        description: "Indikasi dini perilaku abnormal pada peralatan kritis yang beroperasi terus-menerus.",
      },
      {
        title: "Atribusi energi",
        description: "Penggunaan energi dirinci per peralatan dan kondisi proses untuk menargetkan peningkatan efisiensi.",
      },
    ],
    firstStep:
      "Mulai dari skala kecil: sekelompok aset produksi yang ditentukan, terhubung melalui PLC yang sudah ada, digital twin dari area tersebut, dan analitik atas riwayat operasionalnya.",
  },
  "aviation-mro": {
    name: "Penerbangan & MRO",
    problem: "Keselamatan dan visibilitas aset bergantung pada apa yang dapat dilihat orang di lantai operasional.",
    capability: ["Pelacakan Aset", "Kecerdasan Operasional", "Operasi Berbantuan AI"],
    summary:
      "Hangar dan workshop memindahkan orang, peralatan darat, dan suku cadang bernilai tinggi melalui ruang yang sempit dan kritis bagi keselamatan. PoC keselamatan forklift MINERVA di GMF AeroAsia, di atas Ericsson Private 5G, menggabungkan positioning, geofencing, dan kamera AI untuk lingkungan seperti ini.",
    challenges: [
      {
        title: "Peralatan bergerak di antara orang",
        description:
          "Forklift dan peralatan darat berbagi ruang dengan teknisi, dan situasi berisiko hanya terlihat jika kebetulan ada yang sedang mengawasi.",
      },
      {
        title: "Aset yang terus berpindah",
        description:
          "Stand, perkakas, dan peralatan berpindah antara hangar, workshop, dan apron, dan lokasinya sering kali hanya tercatat di kertas atau dalam transaksi.",
      },
      {
        title: "Catatan yang terfragmentasi",
        description:
          "Informasi operasional, keselamatan, dan pemeliharaan tersimpan di sistem yang terpisah, sehingga membatasi pengawasan yang proaktif.",
      },
    ],
    approach: [
      {
        capability: "Operasi Berbantuan AI",
        problem: "Bahaya terlambat disadari.",
        how: "Edge AI pada kamera kabin dan kamera depan mendeteksi kantuk, distraksi, pejalan kaki, dan hambatan.",
      },
      {
        capability: "Pelacakan Aset",
        problem: "Posisi peralatan bergerak tidak diketahui.",
        how: "Positioning berbasis jaringan 5G dan zona terlarang dengan geofencing, tanpa GPS atau Wi-Fi.",
      },
      {
        capability: "Kecerdasan Operasional",
        problem: "Tidak ada satu tampilan komando.",
        how: "Posisi, status, dan event keselamatan dikonsolidasikan dalam command center MINERVA dengan peringatan real-time.",
      },
    ],
    assets: [
      "Forklift & peralatan darat",
      "Kamera kabin & kamera depan",
      "Pelacak 5G",
      "Jaringan Private 5G",
      "Komputasi edge AI",
      "Zona hangar & apron",
      "Catatan pemeliharaan",
    ],
    useCases: [
      {
        title: "Pemantauan keselamatan forklift",
        description:
          "Kamera AI dan geofencing mengirimkan peringatan kepada pengemudi dan command center ketika kondisi berisiko terdeteksi.",
      },
      {
        title: "Geofencing zona terlarang",
        description: "Zona didefinisikan di MINERVA, dengan peringatan ketika peralatan memasuki area yang tidak semestinya.",
      },
      {
        title: "Visibilitas aset bergerak",
        description: "Lokasi langsung dan riwayat pergerakan peralatan yang tidak memiliki tempat tetap di lantai operasional.",
      },
    ],
    firstStep:
      "Mulai dengan satu unit peralatan bergerak di satu area operasional — seperti pada PoC GMF AeroAsia — dan validasi deteksi, positioning, serta pengiriman peringatan sebelum diperluas ke satu armada.",
  },
  "energy-utilities": {
    name: "Energi & Utilitas",
    problem: "Tanpa data yang terkontekstualisasi, memprediksi kegagalan peralatan membutuhkan biaya besar.",
    capability: ["Pemantauan Peralatan", "Kecerdasan Energi", "Analitik Prediktif"],
    summary:
      "Aset pembangkitan, transmisi, dan distribusi tersebar di berbagai lokasi dan beroperasi selama puluhan tahun. MINERVA menghubungkan data pemantauannya ke dalam satu model, sehingga kondisi dan beban dapat dibaca per aset, bukan per alarm.",
    challenges: [
      {
        title: "Aset kritis yang tersebar",
        description:
          "Transformator, switchgear, dan peralatan berputar berada di banyak lokasi, sering kali hanya dipantau oleh alarm lokal.",
      },
      {
        title: "Banjir alarm, minim konteks",
        description:
          "Operator melihat banyak alarm tetapi sedikit informasi tentang aset mana yang mengalami degradasi dan seberapa mendesak.",
      },
      {
        title: "Infrastruktur yang menua",
        description:
          "Peralatan berumur panjang memerlukan pemeliharaan yang diprioritaskan berdasarkan kondisi agar kru yang terbatas dapat dimanfaatkan secara optimal.",
      },
    ],
    approach: [
      {
        capability: "Pemantauan Peralatan",
        problem: "Aset dipantau per lokasi.",
        how: "Data pemantauan dari gardu induk dan pembangkit diakuisisi ke dalam satu lapisan data industri.",
      },
      {
        capability: "Analitik Prediktif",
        problem: "Degradasi terlambat terlihat.",
        how: "Model kondisi berbasis beban, suhu, dan pengukuran kelistrikan menandai aset yang cenderung menuju kegagalan.",
      },
      {
        capability: "Kecerdasan Energi",
        problem: "Beban dan rugi-rugi sulit diatribusikan.",
        how: "Profil konsumsi dan beban dianalisis per aset dan feeder.",
      },
    ],
    assets: [
      "Transformator",
      "Switchgear",
      "Turbin & generator",
      "Pompa & kompresor",
      "SCADA / RTU",
      "Meter kualitas daya",
      "Sensor suhu",
    ],
    useCases: [
      {
        title: "Pemantauan kondisi aset",
        description:
          "Tampilan berperingkat tentang aset mana yang mengalami degradasi, dibangun dari pengukuran yang terkontekstualisasi.",
      },
      {
        title: "Digital twin gardu induk",
        description: "Representasi langsung kondisi peralatan di seluruh gardu induk atau pembangkit.",
      },
      {
        title: "Analitik beban & rugi-rugi",
        description: "Profil beban dan rugi-rugi dianalisis per aset untuk mendukung keputusan operasional.",
      },
    ],
    firstStep:
      "Mulai dengan satu gardu induk atau area pembangkit: hubungkan pemantauan yang sudah ada, bangun digital twin-nya, dan validasi model kondisi pada aset paling kritisnya.",
  },
  fmcg: {
    name: "FMCG",
    problem: "Siklus produksi yang cepat menyisakan sedikit margin untuk penyimpangan kualitas.",
    capability: ["Pemantauan Produksi", "Kecerdasan Aset", "Optimasi Proses", "Efisiensi Energi"],
    summary:
      "Lini pengisian, pengemasan, dan paletisasi berjalan dengan kecepatan tinggi dan pergantian produk yang sering. MINERVA memberikan setiap lini gambaran langsung tentang mesin dan penghentiannya, serta mengaitkan kondisi proses dengan kualitas output dan penggunaan energi.",
    challenges: [
      {
        title: "Micro-stop dan changeover",
        description:
          "Penghentian singkat dan changeover yang lambat terakumulasi menjadi output yang hilang dan sulit terlihat di laporan shift.",
      },
      {
        title: "Penyimpangan kualitas pada kecepatan tinggi",
        description:
          "Pada kecepatan lini yang tinggi, penyimpangan kecil pada filler atau sealer dengan cepat menghasilkan banyak produk yang tidak sesuai spesifikasi.",
      },
      {
        title: "Biaya utilitas",
        description:
          "Udara bertekanan, uap, pendinginan, dan listrik merupakan biaya yang signifikan tetapi jarang diukur per lini.",
      },
    ],
    approach: [
      {
        capability: "Pemantauan Produksi",
        problem: "Penghentian tidak terlihat di antara laporan.",
        how: "Status mesin ditangkap secara berkelanjutan, sehingga setiap penghentian beserta penyebabnya tercatat.",
      },
      {
        capability: "Optimasi Proses",
        problem: "Penyimpangan baru tertangkap saat inspeksi di akhir lini.",
        how: "Parameter pengisian, penyegelan, dan suhu dipantau terhadap hasil kualitas secara real-time.",
      },
      {
        capability: "Efisiensi Energi",
        problem: "Utilitas diukur untuk seluruh lokasi.",
        how: "Konsumsi utilitas diatribusikan ke lini, mesin, dan produk.",
      },
    ],
    assets: [
      "Filler & sealer",
      "Mesin pengemasan",
      "Palletizer",
      "Konveyor",
      "Checkweigher & inspeksi visual",
      "Kompresor & boiler",
      "Meter utilitas",
    ],
    useCases: [
      {
        title: "Visibilitas kinerja lini",
        description: "Status mesin secara langsung dan catatan setiap penghentian dan changeover di lini produksi.",
      },
      {
        title: "Pemantauan kualitas in-line",
        description:
          "Peringatan ketika parameter proses bergeser menuju kondisi di luar spesifikasi, sebelum tertangkap saat inspeksi.",
      },
      {
        title: "Atribusi utilitas",
        description: "Penggunaan energi dan utilitas per lini dan produk untuk menargetkan upaya efisiensi.",
      },
    ],
    firstStep:
      "Mulai dengan satu lini pengemasan: tangkap status mesin dan parameter proses utama, lalu validasi deteksi penghentian dan penyimpangan sebelum diterapkan di seluruh lini.",
  },
  "ports-logistics": {
    name: "Pelabuhan & Logistik",
    problem: "Visibilitas peralatan dan aset terpecah di area fisik yang luas.",
    capability: ["Pelacakan Aset", "Visibilitas Operasional", "Kecerdasan Peralatan", "Operasi Berbantuan AI"],
    summary:
      "Terminal, yard, dan gudang memindahkan kontainer dan barang dengan crane, truk, dan peralatan penanganan di area yang luas. MINERVA menghubungkan data peralatan dan posisi ke dalam satu gambaran operasional, dengan kecerdasan keselamatan dan kondisi di atasnya.",
    challenges: [
      {
        title: "Operasi yang luas dan terus bergerak",
        description:
          "Peralatan dan muatan terus berpindah di area yang luas, dan posisi terkininya sering kali tidak diketahui.",
      },
      {
        title: "Keselamatan di sekitar alat berat",
        description: "Orang dan kendaraan berbagi ruang dengan crane dan reach stacker di yard yang sibuk.",
      },
      {
        title: "Ketersediaan peralatan",
        description: "Kerusakan crane dan kendaraan berdampak berantai pada seluruh jadwal.",
      },
    ],
    approach: [
      {
        capability: "Pelacakan Aset",
        problem: "Posisi peralatan tidak diketahui.",
        how: "Positioning melalui jaringan seluler privat atau jaringan yang sudah ada, dengan zona operasi berbasis geofencing.",
      },
      {
        capability: "Kecerdasan Peralatan",
        problem: "Kerusakan baru diketahui saat terjadi.",
        how: "Data kondisi dari crane dan kendaraan dianalisis untuk menemukan tanda-tanda awal kegagalan.",
      },
      {
        capability: "Operasi Berbantuan AI",
        problem: "Keselamatan bergantung pada pengawasan manual.",
        how: "Computer vision dan logika zona mengirimkan peringatan atas jarak dan perilaku yang tidak aman.",
      },
    ],
    assets: [
      "Quay crane & yard crane",
      "Reach stacker",
      "Truk terminal",
      "Forklift",
      "Zona container yard",
      "Telematics",
      "Private 5G / LTE",
    ],
    useCases: [
      {
        title: "Visibilitas peralatan yard",
        description: "Lokasi dan status langsung peralatan penanganan di seluruh terminal atau gudang.",
      },
      {
        title: "Keselamatan jarak & zona",
        description:
          "Peringatan ketika orang atau kendaraan terlalu dekat dengan peralatan yang sedang beroperasi atau zona terlarang.",
      },
      {
        title: "Pemantauan kondisi crane",
        description: "Peringatan dini atas degradasi pada peralatan angkat yang kritis.",
      },
    ],
    firstStep:
      "Mulai dengan satu jenis peralatan di satu area — pola yang sama dengan PoC forklift — lalu perluas logika positioning dan keselamatan seiring terbuktinya hasil.",
  },
});
