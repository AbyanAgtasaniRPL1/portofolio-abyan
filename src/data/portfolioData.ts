import type {
  ExperienceItem,
  PortfolioProfile,
  ProjectItem,
  SkillItem,
} from "../types/portfolio";

export const profile: PortfolioProfile = {
  name: "Muhammad Abyan Agtasani",
  email: "abyanagtaa@gmail.com",
  cvUrl:
    "https://drive.google.com/file/d/1sDBaYYRmJ4acEKsJUSrqQOg-wcRFIDi7/view?usp=sharing",
  githubUrl: "https://github.com/AbyanAgtasaniRPL1",
  linkedInUrl: "https://www.linkedin.com/in/abyanagtaa",
  whatsappUrl: "https://wa.me/628112888915",
  introduction:
    "Saya mengembangkan aplikasi web full-stack dan sistem informasi dengan perhatian pada alur yang jelas, kebutuhan pengguna, dan antarmuka responsif. Terbiasa bekerja dari perancangan hingga implementasi menggunakan teknologi web modern.",
  education: [
    {
      degree: "S1 Teknik Informatika",
      institution: "Universitas Stikubank (UNISBANK)",
    },
    {
      degree: "Rekayasa Perangkat Lunak (RPL)",
      institution: "SMK Raden Umar Said",
    },
  ],
};

export const skills: SkillItem[] = [
  { name: "HTML5", shortName: "HTML", group: "FRONTEND" },
  { name: "CSS3", shortName: "CSS", group: "FRONTEND" },
  { name: "JavaScript", shortName: "JS", group: "FRONTEND" },
  { name: "React", shortName: "RE", group: "FRONTEND" },
  { name: "TypeScript", shortName: "TS", group: "FRONTEND" },
  { name: "Tailwind CSS", shortName: "TW", group: "FRONTEND" },
  { name: "PHP", shortName: "PHP", group: "BACKEND" },
  { name: "MySQL", shortName: "SQL", group: "BACKEND" },
  { name: "Supabase", shortName: "SB", group: "BACKEND" },
  { name: "WordPress", shortName: "WP", group: "CMS" },
];

export const experience: ExperienceItem[] = [
  {
    role: "Co-Founder & Web Developer",
    organization: "BCD Tech",
    description:
      "Mengembangkan website dan desain digital, serta menyusun paket layanan untuk kebutuhan bisnis.",
    kind: "work",
  },
  {
    role: "Web Developer Intern",
    organization: "Beauty Studio",
    description:
      "Membangun landing page responsif dan FAQ chatbot berbasis aturan untuk membantu menjawab pertanyaan pelanggan.",
    kind: "work",
  },
  {
    role: "Cisco Networking Academy",
    organization: "Sertifikasi jaringan komputer",
    description: "Dasar jaringan dan pemahaman infrastruktur komputer.",
    kind: "certification",
  },
  {
    role: "TOEFL",
    organization: "Sertifikasi kemampuan bahasa Inggris",
    description: "Uji kemampuan bahasa Inggris.",
    kind: "certification",
  },
];

export const projects: ProjectItem[] = [
  {
    id: "catering-kian-cinta",
    title: "Sistem Rekomendasi & Pemesanan Menu Diet",
    category: "HEALTH TECH / WEB APP",
    description:
      "Aplikasi pemesanan katering diet sehat dengan rekomendasi menu menggunakan algoritma inferensi Forward Chaining.",
    techStack: ["React 19", "TypeScript", "Tailwind CSS", "Supabase"],
    image: "/projects/kian-cinta.svg",
    githubUrl: "https://github.com/AbyanAgtasaniRPL1",
    liveUrl: "",
  },
  {
    id: "bcd-tech",
    title: "BCD Tech — Web Development & Design Agency",
    category: "AGENCY / LANDING PAGE",
    description:
      "Landing page agensi pembuatan website dan desain dengan informasi layanan serta paket yang tersusun jelas.",
    techStack: ["HTML5", "Tailwind CSS", "JavaScript"],
    image: "/projects/bcd-tech.svg",
    githubUrl: "https://github.com/AbyanAgtasaniRPL1",
    liveUrl: "",
  },
  {
    id: "bens-garage",
    title: "Bens Garage — Automotive & Custom Lighting",
    category: "AUTOMOTIVE / PROFILE",
    description:
      "Website profil satu halaman untuk bengkel modifikasi dan layanan kelistrikan motor.",
    techStack: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
    image: "/projects/bens-garage.svg",
    githubUrl: "https://github.com/AbyanAgtasaniRPL1",
    liveUrl: "",
  },
  {
    id: "beauty-studio",
    title: "Beauty Studio Company Profile & FAQ Chatbot",
    category: "BEAUTY / CHATBOT",
    description:
      "Website profil studio kecantikan responsif dengan chatbot FAQ berbasis aturan untuk pertanyaan umum.",
    techStack: ["HTML5", "CSS3", "JavaScript"],
    image: "/projects/beauty-studio.svg",
    githubUrl: "https://github.com/AbyanAgtasaniRPL1",
    liveUrl: "",
  },
];
