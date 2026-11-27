# Tech Stack & Deployment Configuration (Netlify Ready)

## 1. Core Libraries
- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4
- **Animations:** `framer-motion` (untuk scroll-reveal, parallax teks sobekan kertas, dan draggable project slider)
- **Icons:** `lucide-react` (untuk ikon UI navigasi, panah link eksternal, dan copy email)

## 2. Struktur File & Data Terpusat
Semua data proyek dipisahkan di `src/data/projects.ts` sehingga Anda bisa menambahkan link website live cukup dengan mengisi properti `liveUrl` tanpa mengubah kode komponen:

```typescript
export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  image: string;
  githubUrl: string;
  liveUrl?: string; // Kosongkan jika belum online, otomatis tampil badge "Belum Online / Local"
}