# Product Requirements Document (PRD) — Portfolio Muhammad Abyan Agtasani

## 1. Tujuan & Target Audiens
- **Tujuan:** Website portfolio satu halaman (single-page) untuk melamar kerja (IT/Web Developer) sekaligus menampilkan karya nyata kepada HRD maupun calon klien.
- **Bahasa:** Bahasa Indonesia sebagai bahasa utama untuk perkenalan dan deskripsi studi kasus, dipadukan istilah teknis/judul editorial Bahasa Inggris (`PORTFOLIO`, `HELLO`, `SKILLS`, `EXPERIENCE`, `SELECTED WORKS`).

## 2. Struktur Halaman & Fitur Utama
1. **Hero Section (Editorial Cover):**
   - Metadata atas: `WEB DEVELOPER / FULL-STACK` (kiri) dan `2026` (kanan).
   - Judul raksasa `PORTFOLIO` dengan huruf `O` pertama dimodifikasi menjadi elemen visual geometris/kode monokrom, dilengkapi panah melengkung menuju tanda tangan `Abyan` dan 3 ikon bintang pemisah.
2. **Bio, Pendidikan & Keahlian (Grid 3 Kolom Asimetris):**
   - **Kolom Kiri:** Foto setengah badan Muhammad Abyan Agtasani dalam bingkai seleksi *bounding-box* merah (`#FF2A2A`) dengan titik sudut tajam.
   - **Kolom Tengah:**
     - `HELLO`: Perkenalan singkat mengenai fokus pengembangan aplikasi web full-stack, sistem informasi, dan antarmuka responsif.
     - `EDUCATION`: S1 Teknik Informatika — Universitas Stikubank (UNISBANK) & SMK Jurusan Rekayasa Perangkat Lunak (RPL).
   - **Kolom Kanan:**
     - `SKILLS`: Grid ikon *software-style* (HTML5, CSS3, JS, React, TypeScript, Tailwind, PHP, MySQL, Supabase, WordPress).
     - `EXPERIENCE`: Co-Founder & Web Developer (BCD Tech), Web Developer Intern (Beauty Studio), serta Sertifikasi Cisco & TOEFL.
3. **Torn-Paper Transition Banner:**
   - Pemisah horizontal berlatar hitam pekat (`#111111`) dengan tepi atas dan bawah berbentuk sobekan kertas kasar (SVG).
   - Menampilkan teks putih raksasa `PORTFOLIO // WEB DEVELOPER` yang bergerak halus saat di-scroll (*scroll-linked parallax/marquee*) diapit ikon bintang putih.
4. **Selected Works (Swipeable Project Carousel):**
   - Kartu proyek bergaya *editorial print / polaroid* yang bisa digeser (*drag/swipe* di mobile & desktop) serta memiliki tombol navigasi Next/Prev.
   - Setiap kartu memuat: Thumbnail proyek, Judul, Deskripsi singkat Bahasa Indonesia, Badge Tech Stack, tombol **GitHub** (`github.com/AbyanAgtasaniRPL1`), dan tombol **Live Website** (mendukung URL aktif maupun status *Coming Soon* jika belum online).
5. **Footer & Kontak Cepat:**
   - Latar hitam pekat dengan tombol salin email otomatis (*copy-to-clipboard*), tombol unduh CV (opsional), serta tautan langsung ke GitHub dan LinkedIn.