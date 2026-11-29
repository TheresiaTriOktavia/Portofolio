import type { SkillCategory } from "@/types/portfolio";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "web-frontend",
    title: {
      en: "Frontend & UI Development",
      id: "Pengembangan Frontend & Antarmuka",
    },
    description: {
      en: "Building responsive, accessible interfaces with modern component architectures.",
      id: "Membangun antarmuka responsif dan aksesibel menggunakan arsitektur komponen modern.",
    },
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Bootstrap",
      "Leaflet.js",
    ],
  },
  {
    id: "backend-database",
    title: {
      en: "Backend & Database Management",
      id: "Backend & Manajemen Basis Data",
    },
    description: {
      en: "Designing structured server-side logic, role-based access, and relational databases.",
      id: "Merancang logika server terstruktur, kontrol akses berbasis peran, dan basis data relasional.",
    },
    skills: ["Laravel", "PHP", "Python", "Flask", "MySQL", "REST API"],
  },
  {
    id: "ml-data",
    title: {
      en: "Machine Learning & Data Processing",
      id: "Machine Learning & Pengolahan Data",
    },
    description: {
      en: "Implementing text preprocessing, vectorization, clustering, and similarity analysis.",
      id: "Menerapkan pra-pemrosesan teks, vektorisasi, klasterisasi, dan analisis kemiripan.",
    },
    skills: [
      "Scikit-learn",
      "FastText",
      "NLTK",
      "Sastrawi",
      "TF-IDF",
      "K-Means",
      "Cosine Similarity",
    ],
  },
  {
    id: "iot-tools",
    title: {
      en: "IoT Monitoring & Tooling",
      id: "Sistem Monitoring IoT & Perangkat Pendukung",
    },
    description: {
      en: "Integrating sensor telemetry monitoring, actuator controls, and modern developer workflows.",
      id: "Mengintegrasikan pemantauan data sensor, kontrol aktuator, serta alur kerja pengembangan modern.",
    },
    skills: [
      "IoT Sensor Monitoring",
      "Pump Control Integration",
      "PDF Export",
      "Git",
      "GitHub",
    ],
  },
];
