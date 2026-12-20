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

export interface Profile {
  brand: string;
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
  brand: "ANZAL.RIZKAN",
  name: "Anzal Rizkan",
  role: "Mahasiswa Informatika • Web Developer & Creative Designer",
  university: "Universitas Almuslim (Aceh / Bireuen)",
  origin: "Aceh / Bener Meriah",
  avatar: "/images/foto.png",
  motto:
    "Kode yang kuat bukan sekadar berjalan di server, melainkan bertahan di tengah perubahan dan memberi dampak nyata.",
  bio: "Mahasiswa Informatika Universitas Almuslim (Aceh/Bireuen) yang berasal dari Aceh/Bener Meriah. Fokus merancang arsitektur web modern, antarmuka presisi, serta visual editorial yang memadukan logika sistem dan karakter estetik.",
  highlights: [
    "Pengembangan aplikasi web penuh alur (Next.js, React, TypeScript, PHP & MySQL)",
    "Perancangan antarmuka kinetik, identitas visual, dan komposisi 9:16",
    "Dokumentasi riset & analisis sosial-budaya berbasis struktur data",
  ],
  email: "anzalarizkan40@gmail.com",
  github: "https://github.com/anzalarizkan",
  instagram: "https://www.instagram.com/anzalarizkan?gwpx=MTUzZnI1djFxcWR6Zw==",
  tiktok: "https://www.tiktok.com/@anzalarizkan",
};

export const SKILLS = [
  "Next.js & React",
  "TypeScript & Tailwind CSS",
  "PHP & MySQL",
  "UI/UX & Motion",
  "Brand Identity",
  "Visual & Editorial Showcase",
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
