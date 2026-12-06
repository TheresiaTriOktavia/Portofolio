import type { ContactData, ProfileData, SocialLink } from "@/types/portfolio";

const PRIMARY_EMAIL = "theresiaoktavia2004@gmail.com";

const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/TheresiaTriOktavia",
    platform: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/theresiaoktavia/",
    platform: "linkedin",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/6289521532981",
    platform: "whatsapp",
  },
];

export const PROFILE_DATA: ProfileData = {
  name: "Theresia Tri Oktavia",
  monogram: "T",
  logoSrc: "/images/logo.png",
  eyebrow: {
    en: "Hello There!",
    id: "Halo!",
  },
  headlinePrefix: {
    en: "I'm",
    id: "Saya",
  },
  headlineRole: {
    en: "Web Developer",
    id: "Pengembang Web",
  },
  headlineSuffix: {
    en: "Computer Science Graduate",
    id: "Lulusan Ilmu Komputer",
  },
  summary: {
    en: "Computer Science graduate with experience in web development and software engineering. I enjoy exploring different areas of technology, adapting to new challenges, and building practical solutions across various projects.",
    id: "Lulusan Ilmu Komputer dengan pengalaman di bidang pengembangan web dan rekayasa perangkat lunak. Saya senang mengeksplorasi berbagai bidang teknologi, beradaptasi dengan tantangan baru, dan membangun solusi praktis di berbagai proyek.",
  },
  aboutHeading: {
    en: "Turning Ideas Into Practical Software Solutions",
    id: "Mengubah Ide Menjadi Solusi Perangkat Lunak Praktis",
  },
  aboutParagraphs: {
    en: [
      "I'm Theresia Tri Oktavia, a Computer Science graduate passionate about software development and technology. I enjoy building practical solutions through different areas of software engineering.",
      "I have experience developing web applications, database systems, machine learning projects, and IoT-based solutions. Some of my projects include an IoT monitoring dashboard, a teacher management system, and a web-based document similarity detection system.",
      "During university, I was involved in teaching activities as a teaching assistant and organizational activities through HIMAKOM. I also gained industry experience through an internship at PT Pelabuhan Indonesia (Persero) Regional 2 Panjang, contributing to the frontend development of the LiTrack monitoring system.",
      "Currently, I work as an ICT teacher at SD Xaverius Way Halim while continuing to explore software development and improve my technical skills.",
    ],
    id: [
      "Saya Theresia Tri Oktavia, lulusan S1 Ilmu Komputer yang memiliki minat besar pada pengembangan perangkat lunak dan teknologi. Saya senang membangun solusi praktis melalui berbagai bidang software engineering.",
      "Saya berpengalaman dalam mengembangkan aplikasi web, sistem basis data, proyek machine learning, serta solusi berbasis IoT. Beberapa proyek yang telah saya kerjakan meliputi dashboard monitoring IoT, sistem manajemen pembelajaran guru, dan sistem deteksi kemiripan dokumen berbasis web.",
      "Selama kuliah, saya aktif dalam kegiatan mengajar sebagai asisten dosen serta kegiatan organisasi melalui HIMAKOM. Saya juga memperoleh pengalaman industri melalui magang di PT Pelabuhan Indonesia (Persero) Regional 2 Panjang dengan berkontribusi pada pengembangan frontend sistem monitoring LiTrack.",
      "Saat ini, saya bekerja sebagai guru TIK di SD Xaverius Way Halim sembari terus mendalami pengembangan perangkat lunak dan meningkatkan kemampuan teknis saya.",
    ],
  },
  aboutHighlights: [
    {
      id: "web",
      icon: "web",
      title: {
        en: "Web Application Development",
        id: "Pengembangan Aplikasi Web",
      },
      description: {
        en: "Frontend & backend implementation with React, Next.js, and Laravel.",
        id: "Implementasi frontend & backend menggunakan React, Next.js, dan Laravel.",
      },
    },
    {
      id: "database",
      icon: "database",
      title: {
        en: "Database Management",
        id: "Manajemen Basis Data",
      },
      description: {
        en: "Structured relational schema design and querying with MySQL.",
        id: "Perancangan skema relasional terstruktur dan pengelolaan query MySQL.",
      },
    },
    {
      id: "ml",
      icon: "ml",
      title: {
        en: "Machine Learning & Data",
        id: "Machine Learning & Pengolahan Data",
      },
      description: {
        en: "Text preprocessing, TF-IDF, FastText, K-Means, and similarity analysis.",
        id: "Pra-pemrosesan teks, TF-IDF, FastText, K-Means, dan analisis kemiripan.",
      },
    },
    {
      id: "iot",
      icon: "iot",
      title: {
        en: "IoT Monitoring Systems",
        id: "Sistem Monitoring Berbasis IoT",
      },
      description: {
        en: "Real-time sensor monitoring, spatial maps, and pump control dashboards.",
        id: "Pemantauan data sensor, peta lokasi, dan kontrol pompa berbasis web.",
      },
    },
  ],
  location: {
    en: "Based in Indonesia",
    id: "Berdomisili di Indonesia",
  },
  availability: {
    en: "Open to Junior Web Developer & Junior Software Developer Opportunities",
    id: "Terbuka untuk Peluang Junior Web Developer & Junior Software Developer",
  },
  primaryCtaLabel: {
    en: "View My Portfolio",
    id: "Lihat Portofolio",
  },
  secondaryCtaLabel: {
    en: "Hire Me",
    id: "Rekrut Saya",
  },
  stampLabel: {
    en: "OPEN TO WORK • HIRE ME •",
    id: "SIAP BERKARYA • REKRUT •",
  },
  floatingRoles: [
    {
      en: "Web Development",
      id: "Pengembangan Web",
    },
    {
      en: "Software Engineering",
      id: "Rekayasa Perangkat Lunak",
    },
  ],
  marqueeItems: {
    en: [
      "Web Development",
      "Frontend Development",
      "Backend Development",
      "Database Management",
      "Software Engineering",
    ],
    id: [
      "Pengembangan Web",
      "Pengembangan Frontend",
      "Pengembangan Backend",
      "Manajemen Basis Data",
      "Rekayasa Perangkat Lunak",
    ],
  },
  // Place your portrait image in `public/images/profile.jpg` (or `.png` / `.webp`)
  // and set `photoSrc: "/images/profile.jpg"` when ready.
  photoSrc: "/images/profile.png",
  photoAlt: {
    en: "Portrait of Theresia Tri Oktavia",
    id: "Foto profil Theresia Tri Oktavia",
  },
  aboutPhotoSrc: "/images/aboutme.png",
  aboutPhotoAlt: {
    en: "Graduation portrait of Theresia Tri Oktavia",
    id: "Foto kelulusan Theresia Tri Oktavia",
  },
  cvUrl: "/files/CV-Theresia-Tri-Oktavia.pdf",
  cvFileName: "CV THERESIA TRI OKTAVIA.pdf",
  email: PRIMARY_EMAIL,
  socials: SOCIAL_LINKS,
};

export const CONTACT_DATA: ContactData = {
  heading: {
    en: "Let's Connect",
    id: "Mari Terhubung",
  },
  description: {
    en: "Interested in discussing job opportunities, collaborating on projects, or sharing ideas about web and software development? Feel free to reach out. I'd be happy to connect!",
    id: "Tertarik berdiskusi mengenai peluang kerja, berkolaborasi dalam proyek, atau bertukar ide seputar pengembangan web dan perangkat lunak? Jangan ragu untuk menghubungi saya. Saya akan dengan senang hati terhubung!",
  },
  ctaLabel: {
    en: "Get in Touch",
    id: "Kirim Pesan",
  },
  email: PRIMARY_EMAIL,
  socials: SOCIAL_LINKS,
};
