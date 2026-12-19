export interface Project {
  id: string;
  title: string;
  category: "Web System" | "Creative & Visual" | "Academic";
  year: string;
  description: string;
  tags: string[];
  link?: string;
}

export const PROFILE = {
  brand: "ANZALA.RIZKAN",
  name: "Anzala Rizkan",
  role: "Web Developer & Creative Designer",
  location: "Bener Meriah, Aceh, Indonesia",
  bio: "Membangun aplikasi web yang rapi dan fungsional berbasis PHP, CodeIgniter, MySQL, serta antarmuka modern — sekaligus mengurasi visual produk dan konten kreatif vertikal (9:16).",
  email: "halo@rizkan.dev",
  github: "https://github.com/username",
  instagram: "https://instagram.com/mueza.shop",
};

export const SKILLS = [
  "PHP & CodeIgniter 3",
  "MySQL & Relational DB",
  "Next.js & Tailwind CSS",
  "Bootstrap 5 & UI Design",
  "Single Moving Average (Forecasting)",
  "Branding & Visual Showcase (9:16)",
];

export const PROJECTS: Project[] = [
  {
    id: "kopi-gayo",
    title: "Sistem Informasi Panen & Prediksi Kopi Gayo",
    category: "Web System",
    year: "2026",
    description:
      "Aplikasi web pendataan hasil panen kopi Arabika di Kecamatan Pintu Rime Gayo menggunakan metode Waterfall, konversi kaleng/bambu otomatis, dan prediksi panen berbasis Single Moving Average (n=3).",
    tags: ["CodeIgniter 3", "MySQL", "Bootstrap 5", "SMA Forecasting"],
  },
  {
    id: "sim-surat",
    title: "SIM-SURAT Informatika",
    category: "Web System",
    year: "2026",
    description:
      "Sistem pengajuan dan pengelolaan surat keterangan aktif mahasiswa Program Studi Informatika dengan validasi QR, manajemen hak akses admin, dan ekspor laporan.",
    tags: ["PHP", "MySQL", "QR Validation", "Role-Based Access"],
  },
  {
    id: "mueza-shop",
    title: "mueza.shop — Branding & Visual Showcase",
    category: "Creative & Visual",
    year: "2026",
    description:
      "Konsep identitas visual minimalis, katalog flat-lay, dan storyboard video vertikal 9:16 untuk promosi busana dan produk retail online.",
    tags: ["Branding", "9:16 Showcase", "Art Direction"],
  },
  {
    id: "karya-ilmiah",
    title: "Riset Perubahan Sosial Budaya (Urbanisasi)",
    category: "Academic",
    year: "2026",
    description:
      "Karya ilmiah kelulusan mengenai perubahan sosial budaya masyarakat Desa Negeri Antara akibat arus urbanisasi, disusun sistematis dari Bab 1 hingga Bab 5.",
    tags: ["Research", "Academic Writing", "Sociology"],
  },
];
