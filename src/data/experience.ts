import type { ExperienceItem, LocalizedText } from "@/types/portfolio";

export const EXPERIENCE_SECTION_META: {
  eyebrow: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
} = {
  eyebrow: {
    en: "Career & Campus",
    id: "Perjalanan Karier & Kampus",
  },
  title: {
    en: "Experience",
    id: "Pengalaman",
  },
  subtitle: {
    en: "My journey through professional work, academic activities, and organizational experiences.",
    id: "Perjalanan saya melalui pengalaman kerja profesional, kegiatan akademik, dan pengalaman organisasi.",
  },
};

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "ict-teacher-xaverius",
    role: {
      en: "ICT Teacher",
      id: "Guru TIK",
    },
    organization: {
      en: "SD Xaverius Way Halim",
      id: "SD Xaverius Way Halim",
    },
    period: {
      en: "July 2025 – Present",
      id: "Juli 2025 – Sekarang",
    },
    category: "professional",
    categoryLabel: {
      en: "Professional Experience",
      id: "Pengalaman Profesional",
    },
    description: {
      en: "Teaching Information and Communication Technology to elementary school students while developing learning materials and supporting digital learning activities.",
      id: "Mengajar Teknologi Informasi dan Komunikasi untuk siswa sekolah dasar sembari menyusun materi pembelajaran dan mendukung kegiatan belajar digital.",
    },
    responsibilities: {
      en: [
        "Teaching ICT to elementary school students.",
        "Preparing digital learning materials and practical exercises.",
        "Developing a Teacher Management System using React and Laravel.",
      ],
      id: [
        "Mengajar mata pelajaran TIK kepada siswa sekolah dasar.",
        "Menyiapkan materi pembelajaran digital dan latihan praktik.",
        "Mengembangkan Sistem Manajemen Pembelajaran Guru menggunakan React dan Laravel.",
      ],
    },
    relatedProjectSlug: "teacher-learning-administration",
    relatedProjectLabel: {
      en: "View Related Project",
      id: "Lihat Proyek Terkait",
    },
    photos: [
      {
        src: "/images/experience/ict-teacher-profile.jpg",
        alt: {
          en: "Informatics Teacher at SD Xaverius Way Halim",
          id: "Guru Informatika di SD Xaverius Way Halim",
        },
        caption: {
          en: "ICT / Informatics Teacher at SD Xaverius Way Halim (Grades 1–3)",
          id: "Guru TIK / Informatika di SD Xaverius Way Halim (Kelas 1–3)",
        },
      },
      {
        src: "/images/experience/ict-teacher-pgri.jpg",
        alt: {
          en: "School teachers group activity at SD Xaverius Way Halim",
          id: "Kegiatan bersama dewan guru SD Xaverius Way Halim",
        },
        caption: {
          en: "School community moment with fellow teachers at SD Xaverius Way Halim",
          id: "Kebersamaan bersama rekan guru di SD Xaverius Way Halim",
        },
      },
      {
        src: "/images/experience/ict-teacher-fieldtrip.jpg",
        alt: {
          en: "Accompanying Grade 3 school field trip activity",
          id: "Pendampingan kegiatan field trip siswa kelas 3",
        },
        caption: {
          en: "Supporting Grade 3 student field trip activity",
          id: "Mendampingi kegiatan field trip siswa kelas 3 SD Xaverius",
        },
      },
    ],
  },
  {
    id: "software-intern-pelindo",
    role: {
      en: "Software Development Intern",
      id: "Software Development Intern",
    },
    organization: {
      en: "PT Pelabuhan Indonesia (Persero) Regional 2 Panjang",
      id: "PT Pelabuhan Indonesia (Persero) Regional 2 Panjang",
    },
    period: {
      en: "June 2025 – August 2025",
      id: "Juni 2025 – Agustus 2025",
    },
    category: "professional",
    categoryLabel: {
      en: "Professional Experience",
      id: "Pengalaman Profesional",
    },
    description: {
      en: "Contributed to the frontend development of LiTrack, an IoT-based wastewater treatment monitoring system.",
      id: "Berkontribusi pada pengembangan frontend LiTrack, sistem monitoring instalasi pengolahan air limbah berbasis IoT.",
    },
    responsibilities: {
      en: [
        "Developing an interactive dashboard for monitoring sensor data.",
        "Implementing pump monitoring and control interfaces.",
        "Supporting the development of the system's monitoring interface.",
      ],
      id: [
        "Mengembangkan dashboard interaktif untuk pemantauan data sensor.",
        "Mengimplementasikan antarmuka pemantauan dan kontrol pompa.",
        "Mendukung pengembangan antarmuka monitoring sistem secara keseluruhan.",
      ],
    },
    relatedProjectSlug: "litrack-ipal-monitoring",
    relatedProjectLabel: {
      en: "View Related Project",
      id: "Lihat Proyek Terkait",
    },
    photos: [
      {
        src: "/images/experience/pelindo-intern-coding.jpg",
        alt: {
          en: "Developing LiTrack IoT monitoring system during internship",
          id: "Pengembangan sistem monitoring IoT LiTrack saat magang",
        },
        caption: {
          en: "Collaborative development session on the LiTrack IoT monitoring system",
          id: "Sesi pengembangan kolaboratif sistem monitoring IoT LiTrack",
        },
      },
      {
        src: "/images/experience/pelindo-intern-port.jpg",
        alt: {
          en: "On-site internship activity at PT Pelabuhan Indonesia Regional 2 Panjang",
          id: "Dokumentasi lapangan magang di PT Pelabuhan Indonesia Regional 2 Panjang",
        },
        caption: {
          en: "On-site field documentation at PT Pelabuhan Indonesia (Persero) Regional 2 Panjang",
          id: "Dokumentasi lapangan di PT Pelabuhan Indonesia (Persero) Regional 2 Panjang",
        },
      },
      {
        src: "/images/experience/pelindo-intern-team.jpg",
        alt: {
          en: "Internship team at Pelindo Regional 2 Panjang terminal",
          id: "Tim magang di terminal Pelindo Regional 2 Panjang",
        },
        caption: {
          en: "With the internship team on-site at Pelindo Regional 2 Panjang",
          id: "Bersama tim magang di area operasional Pelindo Regional 2 Panjang",
        },
      },
    ],
  },
  {
    id: "teaching-assistant-unila",
    role: {
      en: "Teaching Assistant",
      id: "Asisten Dosen",
    },
    organization: {
      en: "Universitas Lampung",
      id: "Universitas Lampung",
    },
    period: {
      en: "2023 – 2024",
      id: "2023 – 2024",
    },
    category: "academic",
    categoryLabel: {
      en: "Academic Experience",
      id: "Pengalaman Akademik",
    },
    description: {
      en: "Supported teaching and learning activities across three Computer Science courses.",
      id: "Mendukung kegiatan belajar mengajar pada tiga mata kuliah Ilmu Komputer.",
    },
    courses: {
      en: [
        "Logic",
        "Operating Systems",
        "Data Communication and Computer Networks",
      ],
      id: [
        "Logika",
        "Sistem Operasi",
        "Komunikasi Data dan Jaringan Komputer",
      ],
    },
    responsibilities: {
      en: [
        "Assisting students in understanding course materials.",
        "Supporting practical learning and laboratory activities.",
        "Helping students with exercises and technical problems.",
      ],
      id: [
        "Membantu mahasiswa memahami materi perkuliahan.",
        "Mendukung kegiatan pembelajaran praktik dan laboratorium.",
        "Membantu mahasiswa menyelesaikan latihan dan kendala teknis.",
      ],
    },
    photos: [
      {
        src: "/images/experience/ta-komdat-cert.jpg",
        alt: {
          en: "Certificate as Teaching Assistant for Data Communication and Computer Networks",
          id: "Sertifikat Asisten Dosen Komunikasi Data dan Jaringan Komputer",
        },
        caption: {
          en: "Certificate — Teaching Assistant for Data Communication and Computer Networks (Odd Semester 2024/2025)",
          id: "Sertifikat — Asisten Dosen Komunikasi Data dan Jaringan Komputer (Semester Ganjil 2024/2025)",
        },
      },
      {
        src: "/images/experience/ta-os-cert.jpg",
        alt: {
          en: "Certificate as Teaching Assistant for Operating Systems",
          id: "Sertifikat Asisten Dosen Sistem Operasi",
        },
        caption: {
          en: "Certificate — Teaching Assistant for Operating Systems (Even Semester 2023/2024)",
          id: "Sertifikat — Asisten Dosen Sistem Operasi (Semester Genap 2023/2024)",
        },
      },
      {
        src: "/images/experience/ta-logika-cert.jpg",
        alt: {
          en: "Certificate as Logic Course Trainer",
          id: "Sertifikat Trainer Mata Kuliah Logika",
        },
        caption: {
          en: "Certificate — Logic Course Trainer (Odd Semester 2023/2024)",
          id: "Sertifikat — Trainer Mata Kuliah Logika (Semester Ganjil 2023/2024)",
        },
      },
    ],
  },
  {
    id: "treasurer-himakom-unila",
    role: {
      en: "Treasurer – Academic Affairs Division",
      id: "Bendahara – Bidang Keilmuan",
    },
    organization: {
      en: "Himpunan Mahasiswa Jurusan Ilmu Komputer (HIMAKOM), Universitas Lampung",
      id: "Himpunan Mahasiswa Jurusan Ilmu Komputer (HIMAKOM), Universitas Lampung",
    },
    period: {
      en: "2024",
      id: "2024",
    },
    category: "organizational",
    categoryLabel: {
      en: "Organizational Experience",
      id: "Pengalaman Organisasi",
    },
    description: {
      en: "Managed financial administration and supported academic programs within the Computer Science Student Association.",
      id: "Mengelola administrasi keuangan serta mendukung pelaksanaan program kerja akademik di Himpunan Mahasiswa Jurusan Ilmu Komputer.",
    },
    responsibilities: {
      en: [
        "Managing budgets and financial records.",
        "Preparing financial reports and activity proposals.",
        "Supporting the financial needs of four organizational programs.",
      ],
      id: [
        "Mengelola anggaran dan pencatatan keuangan.",
        "Menyusun laporan keuangan dan proposal kegiatan.",
        "Mendukung kebutuhan pendanaan untuk empat program kerja organisasi.",
      ],
    },
    photos: [
      {
        src: "/images/experience/himakom-treasurer-cert.jpg",
        alt: {
          en: "Certificate as Treasurer of Academic Affairs Division, HIMAKOM Universitas Lampung (2024)",
          id: "Sertifikat Bendahara Bidang Keilmuan HIMAKOM Universitas Lampung (2024)",
        },
        caption: {
          en: "Certificate — Treasurer of Academic Affairs Division, HIMAKOM Universitas Lampung (2024)",
          id: "Sertifikat — Bendahara Bidang Keilmuan HIMAKOM Universitas Lampung (2024)",
        },
      },
    ],
  },
  {
    id: "member-himakom-unila",
    role: {
      en: "Organization Member",
      id: "Anggota Organisasi",
    },
    organization: {
      en: "Himpunan Mahasiswa Jurusan Ilmu Komputer (HIMAKOM), Universitas Lampung",
      id: "Himpunan Mahasiswa Jurusan Ilmu Komputer (HIMAKOM), Universitas Lampung",
    },
    period: {
      en: "2023",
      id: "2023",
    },
    category: "organizational",
    categoryLabel: {
      en: "Organizational Experience",
      id: "Pengalaman Organisasi",
    },
    description: {
      en: "Participated in student organization activities and collaborated with fellow members in supporting organizational programs.",
      id: "Berpartisipasi dalam kegiatan organisasi mahasiswa dan berkolaborasi dengan sesama anggota dalam mendukung program kerja organisasi.",
    },
    photos: [
      {
        src: "/images/experience/himakom-member-cert.jpg",
        alt: {
          en: "Certificate as Cadre Development Division Member, HIMAKOM Universitas Lampung (2023)",
          id: "Sertifikat Anggota Bidang Kaderisasi HIMAKOM Universitas Lampung (2023)",
        },
        caption: {
          en: "Certificate — Organization Member, HIMAKOM Universitas Lampung (2023)",
          id: "Sertifikat — Anggota Organisasi HIMAKOM Universitas Lampung (2023)",
        },
      },
    ],
  },
];
