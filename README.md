# Personal Portfolio Website

Website portofolio profesional berbasis Next.js (App Router) dan TypeScript untuk menampilkan profil profesional, latar belakang pendidikan S1 Ilmu Komputer, keterampilan teknis, pengalaman, dan studi kasus proyek di bidang Software Development, Web Application Development, Machine Learning, Data Processing, dan IoT Monitoring.

## Teknologi yang Digunakan

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **UI Library:** [React](https://react.dev/)
- **Bahasa:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Komponen UI:** [shadcn/ui](https://ui.shadcn.com/) (utility setup dengan `clsx`, `tailwind-merge`, `class-variance-authority`)
- **Ikon:** [Lucide React](https://lucide.dev/)
- **Animasi:** [Motion](https://motion.dev/)
- **Deployment:** [Vercel](https://vercel.com/)

## Persyaratan Instalasi

- **Node.js:** Versi LTS yang kompatibel (direkomendasikan Node.js 20+ / 22+ / 24 LTS)
- **npm:** Terpasang bersama Node.js (gunakan `package-lock.json` untuk konsistensi versi)

## Menjalankan Proyek Secara Lokal

1. **Instalasi dependensi:**

   ```bash
   npm install
   ```

2. **Jalankan development server:**

   ```bash
   npm run dev
   ```

   Buka [http://localhost:3000](http://localhost:3000) di browser.

3. **Pemeriksaan kode & build:**

   ```bash
   # Pemeriksaan tipe TypeScript
   npx tsc --noEmit

   # Pemeriksaan ESLint
   npm run lint

   # Production build
   npm run build

   # Menjalankan hasil production build secara lokal
   npm run start
   ```

## Struktur Folder

```text
├── public/                 # Aset statis (gambar, ikon, dokumen)
├── src/
│   ├── app/                # Next.js App Router (layout, halaman, globals.css)
│   ├── components/
│   │   ├── ui/             # Komponen UI dasar (shadcn/ui)
│   │   ├── layout/         # Komponen layout (Navbar, Footer, dll.)
│   │   ├── sections/       # Section halaman portofolio
│   │   └── motion/         # Wrapper animasi berbasis Motion
│   ├── data/               # Data konten portofolio terstruktur (TypeScript/JSON)
│   ├── hooks/              # Custom hooks
│   ├── lib/                # Fungsi utilitas (termasuk `cn()` di utils.ts)
│   └── types/              # Definisi tipe TypeScript
├── AGENTS.md               # Pedoman permanen pengembangan proyek
├── components.json         # Konfigurasi shadcn/ui
├── next.config.ts          # Konfigurasi Next.js
├── package.json            # Daftar dependensi dan skrip npm
└── tsconfig.json           # Konfigurasi TypeScript (strict mode)
```

## Konfigurasi Environment

Pada tahap awal, website ini bersifat statis (data konten disimpan di `src/data/`) sehingga tidak memerlukan variabel environment maupun koneksi database untuk dijalankan secara lokal maupun di production.

Jika di kemudian hari ditambahkan integrasi opsional (misalnya URL site untuk canonical metadata atau layanan kontak eksternal), definisikan di `.env.local` (file `.env*` diabaikan oleh Git sesuai `.gitignore`).

## Build dan Deployment (Vercel)

1. Pastikan seluruh pemeriksaan lulus tanpa error:
   - `npx tsc --noEmit`
   - `npm run lint`
   - `npm run build`
2. Hubungkan repository GitHub ke [Vercel](https://vercel.com/).
3. Vercel akan mendeteksi proyek Next.js secara otomatis dengan:
   - **Build Command:** `npm run build`
   - **Install Command:** `npm install`
   - **Output Directory:** `.next` (otomatis)
4. Setiap push ke branch utama dapat memicu deployment production secara otomatis.
