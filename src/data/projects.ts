import type { ProjectItem } from "@/types/portfolio";

export const PROJECTS_DATA: ProjectItem[] = [
  {
    slug: "document-source-code-similarity",
    title: {
      en: "Document and Source Code Similarity Detection",
      id: "Deteksi Kemiripan Dokumen dan Source Code",
    },
    category: {
      en: "Machine Learning & NLP",
      id: "Machine Learning & NLP",
    },
    context: {
      en: "Undergraduate Thesis (Skripsi S1)",
      id: "Skripsi S1 Ilmu Komputer",
    },
    role: {
      en: "Researcher & Full-Stack ML Developer",
      id: "Peneliti & Pengembang Web ML",
    },
    shortDescription: {
      en: "A web-based similarity detection system for Indonesian text documents and Python source code using TF-IDF, FastText, K-Means, and Cosine Similarity.",
      id: "Sistem deteksi kemiripan dokumen teks dan source code Python berbasis web menggunakan TF-IDF, FastText, K-Means, dan Cosine Similarity.",
    },
    overview: {
      en: "Developed as an undergraduate thesis project to evaluate similarity across Indonesian text documents and Python source code files. The system integrates text preprocessing, vector representation, clustering, and similarity scoring inside a Python Flask web interface.",
      id: "Dikembangkan sebagai proyek tugas akhir (Skripsi S1) untuk mendeteksi tingkat kemiripan pada dokumen teks bahasa Indonesia maupun berkas source code Python. Sistem ini mengintegrasikan pra-pemrosesan teks, representasi vektor, klasterisasi, dan perhitungan skor kemiripan dalam antarmuka web Python Flask.",
    },
    techStack: [
      "Python",
      "Flask",
      "Scikit-learn",
      "FastText",
      "NLTK",
      "Sastrawi",
      "TF-IDF",
      "K-Means",
      "Cosine Similarity",
    ],
    features: {
      en: [
        "Preprocessing pipeline for Indonesian text documents using NLTK and Sastrawi",
        "Dual-mode similarity detection for text documents and Python source code",
        "Feature extraction and clustering with TF-IDF, FastText, and K-Means",
        "Pairwise similarity scoring using Cosine Similarity",
      ],
      id: [
        "Pipeline pra-pemrosesan dokumen teks bahasa Indonesia dengan NLTK dan Sastrawi",
        "Alur deteksi kemiripan untuk dokumen teks maupun source code Python",
        "Ekstraksi fitur dan klasterisasi menggunakan TF-IDF, FastText, dan K-Means",
        "Perhitungan skor kemiripan berpasangan menggunakan Cosine Similarity",
      ],
    },
    architecture: [
      {
        layer: {
          en: "01 · Web Interface & Request Layer (Flask)",
          id: "01 · Lapisan Antarmuka Web & Routing (Flask)",
        },
        description: {
          en: "Handles document and Python source code input through a Flask web interface, orchestrating processing pipelines and presenting similarity results.",
          id: "Menangani unggahan/input dokumen maupun source code Python melalui antarmuka web Flask, menjalankan pipeline pemrosesan, dan menyajikan hasil kemiripan.",
        },
      },
      {
        layer: {
          en: "02 · Text & Code Preprocessing Layer (NLTK, Sastrawi)",
          id: "02 · Lapisan Pra-Pemrosesan Teks & Kode (NLTK, Sastrawi)",
        },
        description: {
          en: "Normalizes raw input via tokenization, stopword filtering, and Indonesian stemming with Sastrawi before feature extraction.",
          id: "Melakukan normalisasi input melalui tokenisasi, penghapusan stopword, serta stemming bahasa Indonesia menggunakan Sastrawi sebelum ekstraksi fitur.",
        },
      },
      {
        layer: {
          en: "03 · Representation & Clustering Layer (TF-IDF, FastText, K-Means)",
          id: "03 · Lapisan Representasi & Klasterisasi (TF-IDF, FastText, K-Means)",
        },
        description: {
          en: "Transforms normalized text and code tokens into numerical feature vectors using TF-IDF and FastText embeddings, then groups related items using K-Means from Scikit-learn.",
          id: "Mengubah token teks dan kode menjadi vektor numerik menggunakan TF-IDF serta embedding FastText, lalu mengelompokkan dokumen dengan K-Means dari Scikit-learn.",
        },
      },
      {
        layer: {
          en: "04 · Similarity Scoring Layer (Cosine Similarity)",
          id: "04 · Lapisan Pengukuran Kemiripan (Cosine Similarity)",
        },
        description: {
          en: "Computes Cosine Similarity between feature vectors to quantify similarity levels across compared documents and Python source code files.",
          id: "Menghitung nilai Cosine Similarity antar vektor fitur untuk mengukur tingkat kemiripan pada dokumen teks dan berkas source code Python.",
        },
      },
    ],
    evaluation: {
      en: [
        "Unified two distinct similarity targets—Indonesian text documents and Python source code—within a single Flask web workflow.",
        "Combined lexical representation (TF-IDF) with subword semantic embeddings (FastText) and K-Means clustering prior to Cosine Similarity comparison.",
        "Demonstrated end-to-end integration of NLP preprocessing (NLTK, Sastrawi) and Scikit-learn modeling in a practical academic system.",
      ],
      id: [
        "Menyatukan dua target deteksi berbeda—dokumen teks bahasa Indonesia dan source code Python—ke dalam satu alur aplikasi web Flask.",
        "Mengombinasikan representasi leksikal (TF-IDF) dan embedding semantik (FastText) dengan klasterisasi K-Means sebelum perhitungan Cosine Similarity.",
        "Membuktikan integrasi menyeluruh antara pra-pemrosesan NLP (NLTK, Sastrawi) dan pemodelan Scikit-learn dalam sistem tugas akhir yang berjalan utuh.",
      ],
    },
    media: [
      {
        src: "/images/projects/sim-home.jpg",
        alt: {
          en: "Landing page of Sistem Deteksi Kesamaan Dokumen & Kode Akademik featuring SimTA, SimDoc, and SimCode modules",
          id: "Halaman utama Sistem Deteksi Kesamaan Dokumen & Kode Akademik dengan modul SimTA, SimDoc, dan SimCode",
        },
        caption: {
          en: "Academic document & code similarity platform landing page",
          id: "Halaman utama platform deteksi kesamaan dokumen & kode",
        },
      },
      {
        src: "/images/projects/sim-ta-upload.png",
        alt: {
          en: "SimTA thesis similarity interface supporting DOC, PDF, TXT upload and direct text input",
          id: "Antarmuka SimTA Deteksi Kemiripan Tugas Akhir dengan unggah berkas DOC, PDF, TXT dan input teks langsung",
        },
        caption: {
          en: "SimTA — Thesis document upload & text input interface",
          id: "SimTA — Antarmuka unggah tugas akhir & input teks",
        },
      },
      {
        src: "/images/projects/sim-doc-upload.png",
        alt: {
          en: "SimDoc batch assignment similarity upload supporting 5 to 150 files via drag and drop",
          id: "Antarmuka SimDoc Deteksi Kemiripan Dokumen Tugas Mahasiswa dengan unggah massal 5 hingga 150 file",
        },
        caption: {
          en: "SimDoc — Batch student assignment drag-and-drop uploader",
          id: "SimDoc — Unggah massal dokumen tugas mahasiswa",
        },
      },
      {
        src: "/images/projects/sim-processing.jpg",
        alt: {
          en: "Processing progress modal during server upload and similarity computation",
          id: "Modal progres pemrosesan saat mengunggah data dan menghitung skor kemiripan",
        },
        caption: {
          en: "Real-time document upload & analysis progress indicator",
          id: "Indikator progres unggah & pemrosesan dokumen",
        },
      },
      {
        src: "/images/projects/sim-dashboard.jpg",
        alt: {
          en: "Similarity analysis dashboard showing cluster metrics, highest and average similarity scores, and pair comparison table",
          id: "Dashboard Analisis Kemiripan yang menampilkan metrik klaster, skor kemiripan tertinggi dan rata-rata, serta tabel perbandingan pasangan",
        },
        caption: {
          en: "Similarity Analysis Dashboard & cluster pair breakdown",
          id: "Dashboard Analisis Kemiripan & rincian perbandingan klaster",
        },
      },
      {
        src: "/images/projects/sim-detail-comparison.jpg",
        alt: {
          en: "Side-by-side document comparison modal highlighting matched passages with an 82.9% similarity score",
          id: "Modal perbandingan dokumen berdampingan dengan sorotan bagian teks yang mirip dan skor 82,9%",
        },
        caption: {
          en: "Side-by-side matched text highlight comparison (82.9%)",
          id: "Perbandingan detail pasangan dokumen & sorotan teks mirip (82,9%)",
        },
      },
    ],
    featured: true,
  },
  {
    slug: "teacher-learning-administration",
    title: {
      en: "Teacher Learning Administration Management System",
      id: "Sistem Manajemen Administrasi Pembelajaran Guru",
    },
    category: {
      en: "Full-Stack Web Application",
      id: "Aplikasi Web Full-Stack",
    },
    context: {
      en: "Web Application Project · SD Xaverius Way Halim",
      id: "Proyek Aplikasi Web · SD Xaverius Way Halim",
    },
    role: {
      en: "Full-Stack Web Developer",
      id: "Full-Stack Web Developer",
    },
    shortDescription: {
      en: "A full-stack administration platform with role-based access, academic supervision workflows, internal messaging, and PDF export built with Laravel 12 and React.",
      id: "Platform administrasi pembelajaran dengan kontrol akses berbasis peran, alur supervisi, chat internal, dan ekspor PDF menggunakan Laravel 12 dan React.",
    },
    overview: {
      en: "Built to centralize teacher learning administration documents and academic supervision workflows. The application combines a React and Tailwind CSS frontend with a Laravel 12 backend and MySQL database to support role-based access, internal communication, and structured PDF reporting.",
      id: "Dibangun untuk memusatkan pengelolaan dokumen administrasi pembelajaran guru dan alur supervisi akademik. Aplikasi ini memadukan frontend React dan Tailwind CSS dengan backend Laravel 12 serta basis data MySQL untuk mendukung kontrol akses berbasis peran, komunikasi internal, dan ekspor laporan PDF.",
    },
    techStack: ["Laravel 12", "React", "MySQL", "Tailwind CSS"],
    features: {
      en: [
        "Centralized learning administration document management",
        "Role-based access control for distinct user responsibilities",
        "Structured academic supervision tracking workflow",
        "Internal chat communication between users",
        "Automated PDF export for administration and supervision reports",
      ],
      id: [
        "Pengelolaan data dan dokumen administrasi pembelajaran secara terpusat",
        "Kontrol akses berbasis peran (role-based access) sesuai tanggung jawab pengguna",
        "Alur pencatatan dan pemantauan supervisi akademik",
        "Fitur chat internal antar pengguna sistem",
        "Ekspor otomatis laporan administrasi dan supervisi ke format PDF",
      ],
    },
    architecture: [
      {
        layer: {
          en: "01 · Client Presentation Layer (React, Tailwind CSS)",
          id: "01 · Lapisan Antarmuka Klien (React, Tailwind CSS)",
        },
        description: {
          en: "Provides responsive views for managing learning administration records, tracking supervision progress, and participating in internal messaging.",
          id: "Menyediakan antarmuka responsif untuk mengelola dokumen administrasi pembelajaran, memantau status supervisi, dan berkomunikasi melalui chat internal.",
        },
      },
      {
        layer: {
          en: "02 · Application & Authorization Layer (Laravel 12)",
          id: "02 · Lapisan Aplikasi & Otorisasi (Laravel 12)",
        },
        description: {
          en: "Enforces role-based access control, processes supervision and administration workflows, manages internal chat interactions, and generates PDF exports.",
          id: "Mengatur kontrol akses berbasis peran, memproses alur administrasi dan supervisi, menangani pesan chat internal, serta menghasilkan ekspor dokumen PDF.",
        },
      },
      {
        layer: {
          en: "03 · Relational Persistence Layer (MySQL)",
          id: "03 · Lapisan Penyimpanan Relasional (MySQL)",
        },
        description: {
          en: "Stores structured relational tables for user accounts, roles, learning administration items, supervision reviews, and internal chat history.",
          id: "Menyimpan tabel relasional terstruktur untuk data pengguna, peran, berkas administrasi pembelajaran, catatan supervisi, dan riwayat chat internal.",
        },
      },
    ],
    evaluation: {
      en: [
        "Consolidated learning administration, supervision workflows, and internal communication into one unified web platform.",
        "Applied clear role-based boundaries to separate responsibilities across different user roles.",
        "Streamlined formal documentation through direct PDF export from stored records.",
      ],
      id: [
        "Menggabungkan pengelolaan administrasi pembelajaran, alur supervisi, dan komunikasi internal ke dalam satu platform web terpadu.",
        "Menerapkan pemisahan hak akses berbasis peran untuk menjaga kejelasan alur kerja setiap pengguna.",
        "Mempermudah pembuatan dokumen formal melalui fitur ekspor PDF langsung dari data sistem.",
      ],
    },
    media: [
      {
        src: "/images/projects/guru-portal-banner.jpg",
        alt: {
          en: "Portal Pendidik SD Xaverius 3 Bandar Lampung main portal view",
          id: "Tampilan utama Portal Pendidik SD Xaverius 3 Bandar Lampung",
        },
        caption: {
          en: "Portal Pendidik main navigation & modules",
          id: "Navigasi utama Portal Pendidik & modul pembelajaran",
        },
      },
      {
        src: "/images/projects/guru-dashboard.jpg",
        alt: {
          en: "Teacher dashboard showing summary cards and revision notifications",
          id: "Dashboard guru dengan ringkasan modul dan notifikasi revisi",
        },
        caption: {
          en: "Teacher dashboard summary & revision alerts",
          id: "Ringkasan dashboard guru & notifikasi revisi",
        },
      },
      {
        src: "/images/projects/guru-login.jpg",
        alt: {
          en: "Login portal of the Teacher Learning Administration system",
          id: "Halaman login Sistem Manajemen Administrasi Pembelajaran Guru",
        },
        caption: {
          en: "Role-based authentication portal",
          id: "Portal autentikasi berbasis peran",
        },
      },
      {
        src: "/images/projects/guru-daily-plan.png",
        alt: {
          en: "Daily teaching plan input form",
          id: "Formulir input Perencanaan Harian guru",
        },
        caption: {
          en: "Daily teaching plan management form",
          id: "Formulir pengelolaan Perencanaan Harian",
        },
      },
      {
        src: "/images/projects/guru-supervision-chat.png",
        alt: {
          en: "Supervision revision history and internal chat thread",
          id: "Histori komentar supervisi dan chat internal",
        },
        caption: {
          en: "Principal supervision feedback & internal chat",
          id: "Umpan balik supervisi kepala sekolah & chat internal",
        },
      },
      {
        src: "/images/projects/guru-pdf-export.jpg",
        alt: {
          en: "Exported integrated teaching activity PDF report",
          id: "Hasil ekspor PDF Laporan Kegiatan Pembelajaran Terpadu",
        },
        caption: {
          en: "Automated PDF teaching activity report export",
          id: "Ekspor laporan kegiatan pembelajaran ke format PDF",
        },
      },
    ],
    links: [
      {
        label: {
          en: "Live Website",
          id: "Kunjungi Website",
        },
        href: "https://guruxaveway.online/",
        kind: "demo",
      },
    ],
    featured: true,
  },
  {
    slug: "litrack-ipal-monitoring",
    title: {
      en: "LiTrack: IPAL Monitoring & Control System",
      id: "LiTrack: Sistem Monitoring & Kontrol IPAL",
    },
    category: {
      en: "IoT & Web Monitoring System",
      id: "Sistem Monitoring IoT & Web",
    },
    context: {
      en: "Internship Project · PT Pelabuhan Indonesia (Persero) Regional 2 Panjang",
      id: "Proyek Magang · PT Pelabuhan Indonesia (Persero) Regional 2 Panjang",
    },
    role: {
      en: "Frontend Developer Intern",
      id: "Frontend Developer Intern",
    },
    shortDescription: {
      en: "An IoT-based wastewater treatment (IPAL) monitoring and pump control dashboard featuring spatial mapping with Leaflet.js and interactive alerts.",
      id: "Sistem monitoring sensor dan kontrol pompa IPAL berbasis IoT dengan pemetaan lokasi menggunakan Leaflet.js dan notifikasi interaktif.",
    },
    overview: {
      en: "A web-based monitoring and control platform built with Laravel 12.21, PHP, and MySQL to observe IoT sensor telemetry from wastewater treatment (IPAL) installations, visualize unit locations on interactive Leaflet.js maps, and operate pump controls with clear operator feedback.",
      id: "Platform web berbasis Laravel 12.21, PHP, dan MySQL untuk memantau data sensor IoT instalasi pengolahan air limbah (IPAL), memvisualisasikan titik lokasi melalui peta interaktif Leaflet.js, serta mengelola kontrol pompa dengan umpan balik antarmuka yang jelas.",
    },
    techStack: [
      "Laravel 12.21",
      "PHP",
      "MySQL",
      "Bootstrap",
      "JavaScript",
      "Leaflet.js",
      "SweetAlert",
    ],
    features: {
      en: [
        "Interactive dashboard for monitoring IoT IPAL sensor readings",
        "Pump monitoring and operational control interface",
        "Spatial location mapping powered by Leaflet.js",
        "Interactive operator confirmation and alerts using SweetAlert",
      ],
      id: [
        "Dashboard interaktif untuk pemantauan data sensor IPAL berbasis IoT",
        "Antarmuka pemantauan dan kontrol operasional pompa",
        "Pemetaan lokasi titik IPAL interaktif menggunakan Leaflet.js",
        "Konfirmasi aksi dan notifikasi operator menggunakan SweetAlert",
      ],
    },
    architecture: [
      {
        layer: {
          en: "01 · Monitoring UI & Spatial Layer (Bootstrap, JavaScript, Leaflet.js, SweetAlert)",
          id: "01 · Lapisan UI Monitoring & Peta (Bootstrap, JavaScript, Leaflet.js, SweetAlert)",
        },
        description: {
          en: "Renders responsive sensor telemetry dashboards, spatial maps with Leaflet.js markers, pump control triggers, and confirmation dialogs via SweetAlert.",
          id: "Menampilkan dashboard data sensor responsif, peta lokasi interaktif Leaflet.js, antarmuka kendali pompa, serta dialog konfirmasi aksi melalui SweetAlert.",
        },
      },
      {
        layer: {
          en: "02 · Web Backend & Control Logic (Laravel 12.21, PHP)",
          id: "02 · Lapisan Backend Web & Logika Kontrol (Laravel 12.21, PHP)",
        },
        description: {
          en: "Processes monitoring data requests, coordinates pump control commands, and serves structured views and endpoints.",
          id: "Memproses permintaan data pemantauan sensor, meneruskan perintah kontrol pompa, serta mengelola routing dan endpoint aplikasi.",
        },
      },
      {
        layer: {
          en: "03 · Telemetry & Control Storage (MySQL)",
          id: "03 · Lapisan Penyimpanan Telemetri & Kontrol (MySQL)",
        },
        description: {
          en: "Persists sensor readings, installation metadata, and pump operational states for historical tracking and dashboard display.",
          id: "Menyimpan riwayat pembacaan sensor, metadata titik instalasi, dan status operasional pompa untuk pemantauan.",
        },
      },
    ],
    evaluation: {
      en: [
        "Delivered a clear web monitoring interface integrating sensor telemetry, spatial Leaflet.js mapping, and pump controls in one view.",
        "Improved operator clarity during control actions by pairing Bootstrap UI components with SweetAlert confirmations.",
        "Contributed directly to frontend dashboard implementation during the software development internship at PT Pelabuhan Indonesia (Persero) Regional 2 Panjang.",
      ],
      id: [
        "Menghadirkan antarmuka monitoring web yang memadukan pembacaan sensor, pemetaan lokasi Leaflet.js, dan kontrol pompa dalam satu tampilan terpadu.",
        "Meningkatkan kejelasan interaksi operator saat melakukan kontrol pompa melalui konfirmasi SweetAlert.",
        "Berkontribusi langsung pada implementasi frontend dashboard selama program magang di PT Pelabuhan Indonesia (Persero) Regional 2 Panjang.",
      ],
    },
    media: [
      {
        src: "/images/projects/litrack-map-dashboard.jpg",
        alt: {
          en: "LiTrack Leaflet.js satellite map dashboard with live Rumah IPAL sensor popup",
          id: "Dashboard peta satelit Leaflet.js LiTrack dengan popup data sensor Rumah IPAL",
        },
        caption: {
          en: "Interactive Leaflet.js map & live IPAL telemetry popup",
          id: "Peta interaktif Leaflet.js & popup telemetri IPAL",
        },
      },
      {
        src: "/images/projects/litrack-login.png",
        alt: {
          en: "LiTrack authentication login screen",
          id: "Halaman login sistem LiTrack",
        },
        caption: {
          en: "LiTrack system login interface",
          id: "Antarmuka login sistem LiTrack",
        },
      },
      {
        src: "/images/projects/litrack-devices.png",
        alt: {
          en: "Registered IoT sensors and pumps device table",
          id: "Tabel daftar perangkat sensor dan pompa IoT terdaftar",
        },
        caption: {
          en: "Registered IoT device management table",
          id: "Manajemen daftar perangkat IoT terdaftar",
        },
      },
      {
        src: "/images/projects/litrack-control.png",
        alt: {
          en: "Pump blower control management switches",
          id: "Halaman kontrol operasional pompa blower",
        },
        caption: {
          en: "Remote pump blower control panel",
          id: "Panel kontrol pompa blower jarak jauh",
        },
      },
      {
        src: "/images/projects/litrack-sweetalert.jpg",
        alt: {
          en: "SweetAlert confirmation modal when toggling device status",
          id: "Modal konfirmasi SweetAlert saat mengubah status perangkat",
        },
        caption: {
          en: "SweetAlert confirmation before status updates",
          id: "Konfirmasi SweetAlert sebelum perubahan status",
        },
      },
      {
        src: "/images/projects/litrack-sensor-reports.png",
        alt: {
          en: "Sensor data reports displaying pH, water level, voltage, and pump status",
          id: "Tampilan data laporan sensor pH, water level, tegangan, dan status pompa",
        },
        caption: {
          en: "Live sensor & pump status report view",
          id: "Tampilan laporan data sensor & status pompa",
        },
      },
    ],
    links: [
      {
        label: {
          en: "Live Website",
          id: "Kunjungi Website",
        },
        href: "https://litrack.pelindopanjang.com/",
        kind: "demo",
      },
    ],
    featured: true,
  },
];
