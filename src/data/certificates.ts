import type { CertificateItem, LocalizedText } from "@/types/portfolio";

export const CERTIFICATES_SECTION_META: {
  eyebrow: LocalizedText;
  titlePrefix: LocalizedText;
  titleHighlight: LocalizedText;
  subtitle: LocalizedText;
} = {
  eyebrow: {
    en: "Training & Credentials",
    id: "Pelatihan & Kredensial",
  },
  titlePrefix: {
    en: "Training",
    id: "Sertifikat",
  },
  titleHighlight: {
    en: "Certificates",
    id: "Pelatihan",
  },
  subtitle: {
    en: "Completed training programs and certifications across web development, data science, AI, and software foundations.",
    id: "Program pelatihan dan sertifikasi yang telah diselesaikan di bidang pengembangan web, data science, AI, dan dasar pemrograman.",
  },
};

export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: "dta-fullstack-2026",
    title: {
      en: "Full-Stack Development",
      id: "Full-Stack Development",
    },
    issuer: "Digital Talent Academy · KOMDIGI",
    program: "Digital Talent Scholarship 2026",
    certificateNumber: "21212129840-311/DTA/BLSDM.Komdigi/2026",
    issuedDate: {
      en: "29 November 2026",
      id: "29 November 2026",
    },
    trainingHours: {
      en: "149 Hours",
      id: "149 JP",
    },
    category: "web",
    categoryLabel: {
      en: "Web Development",
      id: "Pengembangan Web",
    },
    imageSrc: "/images/certificates/dta-fullstack-front.jpg",
    imageAlt: {
      en: "Full-Stack Development Certificate from Digital Talent Academy KOMDIGI",
      id: "Sertifikat Pelatihan Full-Stack Development Digital Talent Academy KOMDIGI",
    },
    syllabusImageSrc: "/images/certificates/dta-fullstack-syllabus.jpg",
    syllabusImageAlt: {
      en: "Full-Stack Development Training Syllabus and Hours",
      id: "Daftar Materi dan Jam Pelatihan Full-Stack Development",
    },
    topics: {
      en: [
        "Software Architecture & Design Patterns",
        "Monorepo (PNPM & Turbo)",
        "Vercel & Serverless Deployment",
        "CI/CD Pipelines",
        "User Acceptance Testing (UAT)",
      ],
      id: [
        "Pola Arsitektur & Desain Perangkat Lunak",
        "Monorepo (PNPM & Turbo)",
        "Deployment Vercel Serverless",
        "Pipeline CI/CD",
        "User Acceptance Testing (UAT)",
      ],
    },
  },
  {
    id: "dta-frontend-backend-2026",
    title: {
      en: "Front-End & Back-End Development",
      id: "Front-End & Back-End Development",
    },
    issuer: "Digital Talent Academy · KOMDIGI",
    program: "Digital Talent Scholarship 2026",
    certificateNumber: "21212096840-583/DTA/BLSDM.Komdigi/2026",
    issuedDate: {
      en: "27 November 2026",
      id: "27 November 2026",
    },
    trainingHours: {
      en: "289 Hours",
      id: "289 JP",
    },
    category: "web",
    categoryLabel: {
      en: "Web Development",
      id: "Pengembangan Web",
    },
    imageSrc: "/images/certificates/dta-febd-front.jpg",
    imageAlt: {
      en: "Front-End & Back-End Development Certificate from Digital Talent Academy KOMDIGI",
      id: "Sertifikat Pelatihan Front-End & Back-End Development Digital Talent Academy KOMDIGI",
    },
    syllabusImageSrc: "/images/certificates/dta-febd-syllabus.jpg",
    syllabusImageAlt: {
      en: "Front-End & Back-End Development Training Syllabus and Hours",
      id: "Daftar Materi dan Jam Pelatihan Front-End & Back-End Development",
    },
    topics: {
      en: [
        "Advanced JavaScript & OOP",
        "MongoDB & Mongoose",
        "Express.js Backend",
        "Authentication & OWASP",
        "React & Tailwind CSS",
        "Testing & GitHub Workflow",
      ],
      id: [
        "JavaScript Lanjutan & OOP",
        "MongoDB & Mongoose",
        "Backend Express.js",
        "Autentikasi & OWASP",
        "React & Tailwind CSS",
        "Testing & GitHub Workflow",
      ],
    },
  },
  {
    id: "dta-pm-google-2026",
    title: {
      en: "Fundamental Project Management (DEX – Google)",
      id: "Fundamental Project Management (DEX – Google)",
    },
    issuer: "Digital Talent Academy · KOMDIGI · Google",
    program: "Digital Talent Scholarship 2026",
    certificateNumber: "21212820840-414/DTA/BLSDM.Komdigi/2026",
    issuedDate: {
      en: "27 November 2026",
      id: "27 November 2026",
    },
    trainingHours: {
      en: "10 Hours",
      id: "10 JP",
    },
    category: "competency",
    categoryLabel: {
      en: "Management & Foundations",
      id: "Manajemen & Dasar",
    },
    imageSrc: "/images/certificates/dta-pm-google-front.jpg",
    imageAlt: {
      en: "Fundamental Project Management Certificate from Digital Talent Academy KOMDIGI and Google",
      id: "Sertifikat Fundamental Project Management Digital Talent Academy KOMDIGI dan Google",
    },
    syllabusImageSrc: "/images/certificates/dta-pm-google-syllabus.jpg",
    syllabusImageAlt: {
      en: "Fundamental Project Management Training Syllabus and Hours",
      id: "Daftar Materi dan Jam Pelatihan Fundamental Project Management",
    },
    topics: {
      en: ["Fundamental Project Management"],
      id: ["Fundamental Project Management"],
    },
  },
  {
    id: "dta-associate-data-scientist-2026",
    title: {
      en: "Associate Data Scientist + Python",
      id: "Associate Data Scientist + Python",
    },
    issuer: "Digital Talent Academy · KOMDIGI",
    program: "Digital Talent Scholarship 2026",
    certificateNumber: "21211993840-12661/DTA/BLSDM.Komdigi/2026",
    issuedDate: {
      en: "26 November 2026",
      id: "26 November 2026",
    },
    trainingHours: {
      en: "31 Hours",
      id: "31 JP",
    },
    category: "data-ml",
    categoryLabel: {
      en: "Data & AI",
      id: "Data & AI",
    },
    imageSrc: "/images/certificates/dta-assoc-ds-front.jpg",
    imageAlt: {
      en: "Associate Data Scientist + Python Certificate from Digital Talent Academy KOMDIGI",
      id: "Sertifikat Pelatihan Associate Data Scientist + Python Digital Talent Academy KOMDIGI",
    },
    syllabusImageSrc: "/images/certificates/dta-assoc-ds-syllabus.jpg",
    syllabusImageAlt: {
      en: "Associate Data Scientist + Python Training Syllabus and Hours",
      id: "Daftar Materi dan Jam Pelatihan Associate Data Scientist + Python",
    },
    topics: {
      en: [
        "Python & Math Practice",
        "Pandas & NumPy",
        "Scikit-Learn",
        "Data Scraping",
        "Data Exploration & Cleansing",
        "Data Annotation",
      ],
      id: [
        "Python & Math Practice",
        "Pandas & NumPy",
        "Scikit-Learn",
        "Data Scraping",
        "Eksplorasi & Pembersihan Data",
        "Anotasi Data",
      ],
    },
  },
  {
    id: "dta-programming-fundamental-2026",
    title: {
      en: "Programming Fundamental",
      id: "Programming Fundamental",
    },
    issuer: "Digital Talent Academy · KOMDIGI",
    program: "Digital Talent Scholarship 2026",
    certificateNumber: "21212094840-1227/DTA/BLSDM.Komdigi/2026",
    issuedDate: {
      en: "24 November 2026",
      id: "24 November 2026",
    },
    trainingHours: {
      en: "102 Hours",
      id: "102 JP",
    },
    category: "web",
    categoryLabel: {
      en: "Web Development",
      id: "Pengembangan Web",
    },
    imageSrc: "/images/certificates/dta-prog-fundamental-front.jpg",
    imageAlt: {
      en: "Programming Fundamental Certificate from Digital Talent Academy KOMDIGI",
      id: "Sertifikat Pelatihan Programming Fundamental Digital Talent Academy KOMDIGI",
    },
    syllabusImageSrc: "/images/certificates/dta-prog-fundamental-syllabus.jpg",
    syllabusImageAlt: {
      en: "Programming Fundamental Training Syllabus and Hours",
      id: "Daftar Materi dan Jam Pelatihan Programming Fundamental",
    },
    topics: {
      en: [
        "Full-Stack & Programming Basics",
        "HTML Fundamentals",
        "CSS Fundamentals",
        "JavaScript Fundamentals",
        "DOM Manipulation & Interactivity",
      ],
      id: [
        "Dasar Pemrograman & Full-Stack",
        "HTML Fundamentals",
        "CSS Fundamentals",
        "JavaScript Fundamentals",
        "Manipulasi DOM & Interaktivitas",
      ],
    },
  },
  {
    id: "dta-intro-data-science-2026",
    title: {
      en: "Introduction to Data Science and Its Applications",
      id: "Pengenalan Data Science dan Pemanfaatannya di Berbagai Sektor",
    },
    issuer: "Pusat Pengembangan Literasi Digital · KOMDIGI",
    program: "Micro Skill · Digital Talent Scholarship 2026",
    certificateNumber: "2299818850-48665/MS/BLSDM.Komdigi/2026",
    issuedDate: {
      en: "24 November 2026",
      id: "24 November 2026",
    },
    trainingHours: {
      en: "1 Hour",
      id: "1 JP",
    },
    category: "data-ml",
    categoryLabel: {
      en: "Data & AI",
      id: "Data & AI",
    },
    imageSrc: "/images/certificates/dta-intro-ds-front.jpg",
    imageAlt: {
      en: "Introduction to Data Science Micro Skill Certificate from KOMDIGI",
      id: "Sertifikat Micro Skill Pengenalan Data Science KOMDIGI",
    },
    syllabusImageSrc: "/images/certificates/dta-intro-ds-syllabus.jpg",
    syllabusImageAlt: {
      en: "Introduction to Data Science Training Syllabus and Hours",
      id: "Daftar Materi dan Jam Pelatihan Pengenalan Data Science",
    },
    topics: {
      en: [
        "Data Science Concepts",
        "Data Scientist Roles & Core Skills",
        "Industry Applications",
        "Data Science vs Data Analysis",
      ],
      id: [
        "Konsep Data Science",
        "Tugas & Skill Dasar Data Scientist",
        "Pemanfaatan di Berbagai Sektor",
        "Perbedaan Data Science & Data Analysis",
      ],
    },
  },
  {
    id: "dta-intermediate-awd-2026",
    title: {
      en: "Intermediate Assistant Web Developer",
      id: "Intermediate Assistant Web Developer",
    },
    issuer: "Digital Talent Academy · KOMDIGI",
    program: "Digital Talent Scholarship 2026",
    certificateNumber: "21211989840-3182/DTA/BLSDM.Komdigi/2026",
    issuedDate: {
      en: "23 November 2026",
      id: "23 November 2026",
    },
    trainingHours: {
      en: "12.5 Hours",
      id: "12.5 JP",
    },
    category: "web",
    categoryLabel: {
      en: "Web Development",
      id: "Pengembangan Web",
    },
    imageSrc: "/images/certificates/dta-intermediate-awd-front.jpg",
    imageAlt: {
      en: "Intermediate Assistant Web Developer Certificate from Digital Talent Academy KOMDIGI",
      id: "Sertifikat Pelatihan Intermediate Assistant Web Developer Digital Talent Academy KOMDIGI",
    },
    syllabusImageSrc: "/images/certificates/dta-intermediate-awd-syllabus.jpg",
    syllabusImageAlt: {
      en: "Intermediate Assistant Web Developer Training Syllabus and Hours",
      id: "Daftar Materi dan Jam Pelatihan Intermediate Assistant Web Developer",
    },
    topics: {
      en: [
        "Code Guidelines & Best Practices",
        "Structured Programming",
        "Pre-existing Libraries & Components",
      ],
      id: [
        "Guidelines & Best Practice Kode",
        "Pemrograman Terstruktur",
        "Penggunaan Library & Komponen",
      ],
    },
  },
  {
    id: "dta-fundamental-awd-2026",
    title: {
      en: "Fundamental of Assistant Web Developer",
      id: "Fundamental of Assistant Web Developer",
    },
    issuer: "Digital Talent Academy · KOMDIGI",
    program: "Digital Talent Scholarship 2026",
    certificateNumber: "21211988840-11686/DTA/BLSDM.Komdigi/2026",
    issuedDate: {
      en: "22 November 2026",
      id: "22 November 2026",
    },
    trainingHours: {
      en: "11.5 Hours",
      id: "11.5 JP",
    },
    category: "web",
    categoryLabel: {
      en: "Web Development",
      id: "Pengembangan Web",
    },
    imageSrc: "/images/certificates/dta-fundamental-awd-front.jpg",
    imageAlt: {
      en: "Fundamental of Assistant Web Developer Certificate from Digital Talent Academy KOMDIGI",
      id: "Sertifikat Pelatihan Fundamental of Assistant Web Developer Digital Talent Academy KOMDIGI",
    },
    syllabusImageSrc: "/images/certificates/dta-fundamental-awd-syllabus.jpg",
    syllabusImageAlt: {
      en: "Fundamental of Assistant Web Developer Training Syllabus and Hours",
      id: "Daftar Materi dan Jam Pelatihan Fundamental of Assistant Web Developer",
    },
    topics: {
      en: [
        "User Interface Implementation",
        "Text, Graphics & Multimedia Execution",
        "Structured Functions & File Organization",
      ],
      id: [
        "Implementasi User Interface",
        "Eksekusi Teks, Grafik & Multimedia",
        "Pengorganisasian Fungsi & File Kode",
      ],
    },
  },
  {
    id: "hacktiv8-maju-bareng-ai-2026",
    title: {
      en: "AI for Work & Career Readiness with Google AI Products",
      id: "AI for Work & Career Readiness with Google AI Products",
    },
    issuer: "Hacktiv8 Indonesia · Maju Bareng AI",
    program: "Maju Bareng AI (AVPN, Google.org & ADB)",
    certificateNumber: "12839/H8/CSR/MBA2/X/2026",
    issuedDate: {
      en: "27 October 2026",
      id: "27 Oktober 2026",
    },
    trainingHours: {
      en: "10 Hours",
      id: "10 Jam",
    },
    category: "data-ml",
    categoryLabel: {
      en: "Data & AI",
      id: "Data & AI",
    },
    imageSrc: "/images/certificates/hacktiv8-maju-bareng-ai.jpg",
    imageAlt: {
      en: "Certificate of Accomplishment for AI for Work and Career Readiness with Google AI Products by Hacktiv8",
      id: "Sertifikat Penyelesaian AI for Work and Career Readiness with Google AI Products oleh Hacktiv8",
    },
    topics: {
      en: [
        "Google AI Products",
        "AI for Work & Career Readiness",
        "Final Project Completion",
      ],
      id: [
        "Produk Google AI",
        "Penerapan AI untuk Dunia Kerja",
        "Penyelesaian Proyek Akhir",
      ],
    },
  },
  {
    id: "sololearn-intro-html-2024",
    title: {
      en: "Introduction to HTML",
      id: "Introduction to HTML",
    },
    issuer: "Sololearn",
    program: "Course Certificate",
    certificateNumber: "CC-J5SHRH1O",
    issuedDate: {
      en: "19 March 2024",
      id: "19 Maret 2024",
    },
    category: "web",
    categoryLabel: {
      en: "Web Development",
      id: "Pengembangan Web",
    },
    imageSrc: "/images/certificates/sololearn-html.jpg",
    imageAlt: {
      en: "Sololearn Introduction to HTML Course Certificate",
      id: "Sertifikat Kursus Introduction to HTML dari Sololearn",
    },
    topics: {
      en: ["HTML Fundamentals", "Theoretical & Practical Markup"],
      id: ["Dasar HTML", "Pemahaman Teori & Praktik Markup"],
    },
  },
  {
    id: "oracle-java-foundations-2023",
    title: {
      en: "Java Foundations",
      id: "Java Foundations",
    },
    issuer: "Oracle Academy",
    program: "Award of Course Completion",
    issuedDate: {
      en: "15 December 2023",
      id: "15 Desember 2023",
    },
    category: "competency",
    categoryLabel: {
      en: "Management & Foundations",
      id: "Manajemen & Dasar",
    },
    imageSrc: "/images/certificates/oracle-java-foundations.jpg",
    imageAlt: {
      en: "Oracle Academy Award of Course Completion for Java Foundations",
      id: "Sertifikat Penyelesaian Java Foundations dari Oracle Academy",
    },
    topics: {
      en: ["Java Programming Foundations", "Core Coursework Completion"],
      id: ["Dasar Pemrograman Java", "Penyelesaian Materi Kursus"],
    },
  },
];
