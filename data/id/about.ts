import type { Content } from "@/data/content";
import { team as enTeam } from "@/data/en/about";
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
  "Adrian Badjideh": {
    role: "Co-founder & Chief Executive Officer",
    description:
      "Lebih dari 6 tahun di bidang AI engineering, sebelumnya database scientist di Siemens Healthineers. Memimpin strategi dan kemitraan industri.",
  },
  "Dhafin Rizki": {
    role: "Co-founder & Chief Operating Officer",
    description:
      "Lebih dari 3 tahun di bidang operasional industri dan penerapan digital twin. Menjalankan delivery di seluruh lokasi pilot.",
  },
  "Resan So": {
    role: "Co-founder & Chief Technology Officer",
    description:
      "Lebih dari 3 tahun membangun perangkat lunak dan sistem IoT. Bertanggung jawab atas arsitektur platform dan lapisan data industri.",
  },
});
