# Design System — Editorial Zine & Paper Collage

## 1. Palet Warna
- **Paper Base (Background):** `#F3F2EE` (Putih tulang hangat menyerupai kertas cetak).
- **Ink Black (Teks & Kontras Utama):** `#111111`.
- **Accent Selection Red:** `#FF2A2A` (Garis bingkai foto profil, titik sudut *anchor*, dan indikator aktif).
- **Muted Charcoal:** `#4A4A4A` (Teks paragraf deskripsi).

## 2. Tipografi
- **Display Font:** `Archivo Black` (Uppercase, `letter-spacing: -0.04em`, `line-height: 0.92`).
- **Body Font:** `Plus Jakarta Sans` (Weight 400/500/600, ukuran `14px–15px`, `line-height: 1.65`).
- **Monospace Font:** `JetBrains Mono` (Label kategori, tahun, badge *tech stack*, ukuran `11px–12px`).
- **Signature Font:** `Caveat` (Tanda tangan personal di bawah judul Hero).

## 3. Tekstur & Detail Fisik
- **Wrinkled Paper Texture:** Lapisan overlay tekstur kertas kusut (`mix-blend-multiply`, opacity `0.18`) di seluruh halaman agar tidak terlihat rata seperti kanvas digital biasa.
- **Torn Paper SVG Divider:** Menggunakan path SVG bergerigi alami sebagai pembatas banner hitam di tengah halaman.
- **Motion & Physics (Framer Motion):**
  - *Staggered Reveal:* Elemen muncul bertahap saat masuk layar dengan kurva `[0.22, 1, 0.36, 1]`.
  - *Draggable Carousel:* Kartu proyek menggunakan `drag="x"` dengan efek pegas (*spring physics*) yang responsif saat digeser.