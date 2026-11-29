# AGENTS.md — Pedoman Pengembangan Personal Portfolio Website

Dokumen ini adalah pedoman permanen yang wajib diikuti dalam setiap tahap pengembangan, modifikasi, review, dan deployment proyek Personal Portfolio Website.

---

## 1. Tujuan dan Gambaran Umum Proyek

Website ini adalah Personal Portfolio profesional milik seorang lulusan S1 Ilmu Komputer dengan pengalaman di bidang:
- Software Development
- Web Application Development (Frontend & Backend)
- Database Management
- Machine Learning & Data Processing
- Pengembangan Sistem Monitoring Berbasis IoT

**Target Audiens:**
- HRD dan recruiter
- Perusahaan teknologi informasi & software development
- Hiring manager
- Calon klien atau rekan kolaborasi profesional

**Prioritas Utama:**
Kredibilitas teknis, keakuratan pengalaman nyata, performa tinggi, aksesibilitas, kemudahan penggunaan, dan tampilan profesional.

**Sifat Sistem:**
Portofolio statis yang interaktif di sisi antarmuka. Pada tahap ini tidak menggunakan database, autentikasi, atau backend API khusus. Seluruh konten dikelola melalui file TypeScript/JSON terstruktur di `src/data/`.

---

## 2. Tech Stack Wajib

- **Framework:** Next.js (App Router)
- **UI Library:** React
- **Bahasa:** TypeScript (`strict: true`)
- **Styling:** Tailwind CSS (utility-first)
- **Komponen UI Pendukung:** shadcn/ui (konfigurasi di `components.json`)
- **Ikon:** Lucide React (`lucide-react`)
- **Animasi & Interaksi:** Motion (`motion`) — wajib menghormati `prefers-reduced-motion`
- **Tipografi:** Font modern via `next/font/google` (mis. Geist / Inter, mengikuti referensi desain final)
- **Runtime & Package Manager:** Node.js LTS & `npm` (pertahankan `package-lock.json`)
- **Version Control & Deployment:** Git, GitHub, dan Vercel

Dilarang mengganti teknologi utama atau menambahkan dependency baru tanpa kebutuhan teknis yang jelas dan persetujuan pemilik proyek.

---

## 3. Arsitektur dan Struktur Folder

```text
src/
├── app/                # Next.js App Router (routes, layout, metadata, globals.css)
├── components/
│   ├── ui/             # Komponen dasar shadcn/ui yang disesuaikan dengan design system
│   ├── layout/         # Komponen kerangka halaman (Navbar, Footer, Container, dll.)
│   ├── sections/       # Bagian halaman utama (Hero, About, Skills, Projects, Education, Contact)
│   └── motion/         # Wrapper animasi reusable berbasis Motion (aman untuk SSR & reduced-motion)
├── data/               # Data konten terstruktur (profile, skills, projects, education, navigation)
├── hooks/              # Custom React hooks (hanya jika benar-benar diperlukan)
├── lib/                # Utilitas murni (contoh: `cn()` di `utils.ts`, helper formatting/SEO)
└── types/              # Definisi interface & type TypeScript terpusat
```

**Prinsip Arsitektur:**
1. Gunakan **React Server Components (RSC)** secara default.
2. Gunakan `"use client"` hanya pada komponen leaf yang membutuhkan state, event browser, atau animasi interaktif.
3. Pisahkan **data konten (`src/data/`)** dari **komponen tampilan (`src/components/`)** — jangan melakukan hardcoding konten panjang di dalam JSX.
4. Hindari overengineering; pertahankan struktur modular yang sederhana dan mudah dipahami.

---

## 4. Standar Coding dan Naming Convention

- **Type Safety:**
  - Wajib `strict: true`.
  - Dilarang menggunakan `any` tanpa alasan teknis yang sangat jelas dan terdokumentasi.
  - Gunakan `interface` / `type` terstruktur di `src/types/`.
- **Naming Convention:**
  - Komponen React & file komponen: `PascalCase` (mis. `ProjectCard.tsx`, `HeroSection.tsx`) atau mengikuti konvensi shadcn (`button.tsx`) khusus di `src/components/ui/`.
  - Utilities, data, hooks, types: `camelCase` atau `kebab-case` yang konsisten (`portfolio.ts`, `useMediaQuery.ts`, `utils.ts`).
  - Route Next.js: konvensi App Router (`page.tsx`, `layout.tsx`, `not-found.tsx`, `[slug]/page.tsx`).
- **Kualitas Kode:**
  - Clean Code, single responsibility, nesting dangkal, early return.
  - Tidak ada duplikasi logika; ekstrak komponen atau helper reusable bila dipakai berulang.
  - Gunakan Semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) dan heading hierarchy yang benar (`h1` tunggal per halaman).
  - Gunakan `next/image` untuk gambar dan `next/link` untuk navigasi internal.
  - Pastikan kontras warna, focus state, `aria-label`, dan dukungan keyboard navigation terpenuhi.

---

## 5. Aturan Penggunaan Komponen & Desain

- **Desain System:** Seluruh token warna, tipografi, spacing, dan radius didefinisikan secara terpusat di `src/app/globals.css` dan diikuti secara konsisten di seluruh halaman.
- **shadcn/ui:** Pilih komponen sesuai kebutuhan saja; sesuaikan styling agar menyatu dengan identitas desain proyek.
- **Lucide React:** Gunakan ukuran dan stroke weight ikon yang konsisten di seluruh antarmuka.
- **Motion:**
  - Animasi harus halus, ringan, dan tidak mengganggu keterbacaan maupun performa.
  - Wajib mendukung `prefers-reduced-motion` (misalnya melalui `<MotionConfig reducedMotion="user">` atau `useReducedMotion()`).
  - Pisahkan client wrapper animasi agar halaman utama tetap dapat dirender sebagai Server Component.

---

## 6. Ketentuan Pengembangan dan Batasan Perubahan Kode

1. **Perencanaan & Inspeksi:** Analisis kebutuhan dan periksa struktur kode yang ada sebelum membuat atau mengubah file.
2. **Integritas Data:** Dilarang keras mengarang pencapaian, kontribusi, metrik, pengalaman kerja, informasi pribadi, atau hasil proyek yang belum dikonfirmasi pemilik proyek.
3. **Kestabilan:** Jangan memodifikasi komponen atau konfigurasi yang sudah berjalan baik tanpa alasan yang jelas. Jangan melakukan refactoring besar tanpa menjelaskan dampaknya terlebih dahulu.
4. **Minimalisme Dependency & Dokumentasi:**
   - Jangan menambah backend, database, atau autentikasi kecuali diminta.
   - Jangan membuat file dokumentasi tambahan di luar `AGENTS.md` dan `README.md`.
5. **Tanya Jika Tidak Jelas:** Jika ada kebutuhan konten, desain, atau teknis yang ambigu, konfirmasi terlebih dahulu kepada pemilik proyek.

---

## 7. Aturan Testing, Verifikasi, dan Deployment

Setiap selesai mengimplementasikan fitur atau melakukan perubahan signifikan, wajib menjalankan verifikasi berikut sebelum menyatakan tugas selesai:

1. **Type Checking:** `npx tsc --noEmit` — harus lulus tanpa error.
2. **Linting:** `npm run lint` — harus lulus tanpa error.
3. **Production Build:** `npm run build` — harus berhasil tanpa error build/SSR/metadata.
4. **Verifikasi Fungsional & UI:**
   - Uji tampilan responsif (mobile, tablet, desktop).
   - Pastikan seluruh rute, anchor link, tautan eksternal, dan halaman detail proyek (`/projects/[slug]`) berfungsi normal.
   - Verifikasi metadata SEO, `robots`/`sitemap` (jika diterapkan), dan performa dasar.
5. **Version Control & Deployment:**
   - Buat commit Git terstruktur dengan pesan deskriptif pada setiap milestone penting.
   - Pastikan deployment Vercel berjalan bersih pada environment production.
