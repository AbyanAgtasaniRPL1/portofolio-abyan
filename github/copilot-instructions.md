# Project Rules & Anti-AI Design Guardrails

Selalu rujuk dokumentasi di folder `docs/` (`prd.md`, `design.md`, `techstack.md`, `anti-ai-guardrails.md`) sebelum menulis atau mengubah kode.

## Aturan Desain Mutlak (Anti-Generik):
1. **Sudut Tajam (`rounded-none`):** Dilarang menggunakan `rounded-md`, `rounded-lg`, `rounded-xl`, atau `rounded-2xl` pada bingkai foto, kartu proyek, badge skill, maupun tombol. Semua elemen harus bersudut tajam seperti potongan kertas cetak.
2. **Palet Warna Ketat:** Gunakan latar kertas `#F3F2EE`, tinta hitam `#111111`, teks sekunder `#4A4A4A`, dan aksen merah `#FF2A2A` (khusus untuk garis bingkai seleksi foto, titik sudut anchor, dan aksen kecil). Dilarang menggunakan glassmorphism (`backdrop-blur`) atau gradien warna-warni.
3. **Bahasa & Copywriting:** Gunakan Bahasa Indonesia yang lugas dan profesional untuk perkenalan dan deskripsi proyek, dipadukan dengan judul section editorial Bahasa Inggris (`PORTFOLIO`, `HELLO`, `EDUCATION`, `SKILLS`, `EXPERIENCE`, `SELECTED WORKS`). Hindari kalimat klise buatan AI.
4. **Animasi & Stack:** Gunakan React + TypeScript + Tailwind CSS v4 + `framer-motion` + `lucide-react`. Pastikan animasi halus dan mendukung *drag/swipe* pada bagian proyek.