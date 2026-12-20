export interface Project {
  id: string;
  title: string;
  category: "Web System" | "Creative & Visual" | "Academic";
  year: string;
  description: string;
  tags: string[];
  link?: string;
  image?: string;
  aspect?: "landscape" | "portrait" | "vertical";
}

export interface TechPillar {
  title: string;
  code: string;
  summary: string;
}

export interface AiMotivationCard {
  id: string;
  tag: string;
  headline: string;
  body: string;
}

export interface AiToolSpotlight {
  id: "chatgpt" | "gemini" | "claude";
  name: string;
  maker: string;
  role: string;
  accent: string;
  motivation: string;
}

export interface Profile {
  brand: string;
  greeting: string;
  name: string;
  role: string;
  university: string;
  origin: string;
  avatar: string;
  motto: string;
  bio: string;
  highlights: string[];
  email: string;
  github: string;
  instagram: string;
  tiktok: string;
}

export const PROFILE: Profile = {
  brand: "ANZALA.RIZKAN",
  greeting: "Halo, saya Anzala Rizkan.",
  name: "Anzala Rizkan",
  role: "Mahasiswa Informatika • Web Developer & Creative Designer",
  university: "Universitas Almuslim",
  origin: "Bener Meriah, Aceh",
  avatar: "/images/foto.png",
  motto:
    "Kode yang kuat bukan sekadar berjalan di server, melainkan bertahan di tengah perubahan dan memberi dampak nyata.",
  bio: "Mahasiswa Informatika Universitas Almuslim, berasal dari Bener Meriah, Aceh. Fokus merancang arsitektur web modern, antarmuka presisi, serta visual editorial yang memadukan logika sistem dan karakter estetik.",
  highlights: [
    "Rekayasa web penuh alur menggunakan Next.js, React, TypeScript, PHP, dan MySQL",
    "Perancangan antarmuka kinetik, identitas visual, serta komposisi 9:16 yang konsisten",
    "Dokumentasi riset, analisis data, dan penulisan teknis yang terstruktur",
  ],
  email: "anzalarizkan40@gmail.com",
  github: "https://github.com/anzalarizkan",
  instagram: "https://www.instagram.com/anzalarizkan?gwpx=MTUzZnI1djFxcWR6Zw==",
  tiktok: "https://www.tiktok.com/@anzalarizkan",
};

export const AI_SPOTLIGHT: AiToolSpotlight[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    maker: "OpenAI",
    role: "Brainstorming, Debugging & Struktur Ide",
    accent: "text-emerald-300 border-emerald-400/35 bg-emerald-950/40",
    motivation:
      "Anggap ChatGPT sebagai partner diskusi 24 jam: pakai untuk mengurai alur logika, menguji skenario edge-case, lalu tetap verifikasi hasilnya sendiri.",
  },
  {
    id: "gemini",
    name: "Gemini",
    maker: "Google",
    role: "Riset Multimodal, Sintesis & Eksekusi Cepat",
    accent: "text-amber-200 border-amber-300/35 bg-amber-950/35",
    motivation:
      "Di era informasi yang padat, Gemini membantu merangkum konteks lintas format—agar waktu belajarmu habis untuk membangun, bukan tenggelam mencari arah.",
  },
  {
    id: "claude",
    name: "Claude",
    maker: "Anthropic",
    role: "Refaktor Kode Rapi, Dokumentasi & Nuansa Tulis",
    accent: "text-orange-200 border-orange-300/35 bg-orange-950/35",
    motivation:
      "Gunakan Claude untuk mempertajam keterbacaan kode dan tulisan teknis; yang ketinggalan zaman bukan manusia, melainkan cara kerja yang menolak beradaptasi.",
  },
];

export const SKILLS = [
  "Next.js & React",
  "TypeScript & Tailwind CSS",
  "PHP & MySQL",
  "AI-Assisted Engineering",
  "UI/UX & Motion",
  "Brand Identity",
  "Visual & Editorial Showcase",
];

export const TECH_PILLARS: TechPillar[] = [
  {
    code: "01 / WEB",
    title: "Arsitektur Web & Sistem Data",
    summary:
      "Menyusun komponen modular, validasi alur, serta integrasi basis data relasional yang cepat dan mudah dirawat.",
  },
  {
    code: "02 / AI",
    title: "AI Workflow & Otomatisasi Cerdas",
    summary:
      "Memanfaatkan model generatif, asistensi kode, dan evaluasi iteratif untuk mempercepat prototipe tanpa mengorbankan kualitas.",
  },
  {
    code: "03 / UI",
    title: "Desain Interaktif & Motion Presisi",
    summary:
      "Menghadirkan hierarki visual yang jelas, mikro-interaksi responsif, dan pengalaman baca yang nyaman di berbagai layar.",
  },
  {
    code: "04 / VISUAL",
    title: "Komposisi Editorial & 9:16",
    summary:
      "Menyatukan fotografi, tipografi, dan pencahayaan gelap-hangat menjadi narasi digital yang berkarakter.",
  },
];

export const AI_MOTIVATION: AiMotivationCard[] = [
  {
    id: "ai-multiplier",
    tag: "AKSELERASI",
    headline: "AI tidak menggantikan nalar, ia melipatgandakan arah.",
    body: "Saat kecerdasan buatan menulis draf lebih cepat, nilai utama developer ada pada ketajaman bertanya, arsitektur sistem, dan empati pada pengguna.",
  },
  {
    id: "ai-craft",
    tag: "KUALITAS",
    headline: "Model makin canggih, standar rasa makin menentukan.",
    body: "Teknologi generatif membuka pintu ke jutaan kemungkinan—tetapi kurasi, keamanan data, dan kejelasan antarmuka tetap lahir dari tanggung jawab manusia.",
  },
  {
    id: "ai-future",
    tag: "MASA DEPAN",
    headline: "Bangun fondasi yang adaptif sebelum tren berikutnya tiba.",
    body: "Mahasiswa Informatika hari ini bukan sekadar pengguna alat, melainkan perancang jembatan antara riset, etika digital, dan produk yang relevan.",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "web-architecture",
    title: "Antarmuka & Arsitektur Web",
    category: "Web System",
    year: "2026",
    description:
      "Pengembangan antarmuka responsif, alur data terstruktur, dan komponen modular dengan fokus pada performa serta keterbacaan.",
    tags: ["Next.js", "TypeScript", "UI System"],
    aspect: "landscape",
  },
  {
    id: "visual-editorial",
    title: "Eksplorasi Visual & Kampanye 9:16",
    category: "Creative & Visual",
    year: "2026",
    description:
      "Kurasi identitas visual, tata letak editorial, dan konten vertikal 9:16 yang konsisten untuk kebutuhan presentasi digital.",
    tags: ["Art Direction", "Visual Design", "9:16"],
    aspect: "vertical",
  },
  {
    id: "urbanisasi-riset",
    title: "Riset Perubahan Sosial Budaya",
    category: "Academic",
    year: "2026",
    description:
      "Catatan riset dan dokumentasi sistematis mengenai dinamika sosial budaya akibat arus urbanisasi.",
    tags: ["Research", "Documentation"],
    aspect: "portrait",
  },
];
