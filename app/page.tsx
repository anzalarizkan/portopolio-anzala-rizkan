"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Mail,
  MapPin,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { PROFILE, PROJECTS, SKILLS, type Project } from "../data/portfolio";

const CATEGORIES = ["Semua", "Web System", "Creative & Visual", "Academic"] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<string>("Semua");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    activeCategory === "Semua"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0a0a0c]/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="text-sm font-semibold tracking-widest text-white">
            {PROFILE.brand}
          </a>
          <nav className="hidden gap-8 text-sm text-zinc-400 md:flex">
            <a href="#tentang" className="hover:text-white transition">Tentang</a>
            <a href="#proyek" className="hover:text-white transition">Proyek</a>
            <a href="#kontak" className="hover:text-white transition">Kontak</a>
          </nav>
          <a
            href="#kontak"
            className="rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-1.5 text-xs font-medium text-amber-300 transition hover:bg-amber-400 hover:text-black"
          >
            Hubungi Saya
          </a>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6">
        <section className="py-24 md:py-36">
          <motion.div initial="hidden" animate="visible" className="max-w-3xl space-y-6">
            <motion.div
              variants={fadeUp}
              custom={0}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-zinc-300"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span>Tersedia untuk kolaborasi & proyek web</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              custom={1}
              className="text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl"
            >
              Halo, saya{" "}
              <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-orange-300 bg-clip-text text-transparent">
                {PROFILE.name}
              </span>
              .
            </motion.h1>

            <motion.p
              variants={fadeUp}
              custom={2}
              className="max-w-2xl text-base leading-relaxed text-zinc-400 md:text-lg"
            >
              {PROFILE.bio}
            </motion.p>

            <motion.div variants={fadeUp} custom={3} className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#proyek"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-amber-300"
              >
                Lihat Proyek
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#tentang"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-zinc-200 transition hover:border-white/40 hover:bg-white/5"
              >
                Tentang & Keahlian
              </a>
            </motion.div>
          </motion.div>
        </section>

        <section id="tentang" className="border-t border-white/10 py-20">
          <div className="grid gap-12 md:grid-cols-12">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="md:col-span-5"
            >
              <h2 className="text-2xl font-semibold text-white md:text-3xl">Tentang & Fokus</h2>
              <p className="mt-4 flex items-center gap-2 text-sm text-zinc-400">
                <MapPin className="h-4 w-4 text-amber-400" />
                {PROFILE.location}
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              custom={1}
              className="space-y-6 md:col-span-7"
            >
              <p className="leading-relaxed text-zinc-300">
                Saya menggabungkan pengembangan sistem informasi yang terstruktur dengan kepekaan
                visual. Mulai dari perancangan database relasional hingga tampilan antarmuka yang
                bersih dan materi visual produk yang siap dipublikasikan.
              </p>
              <div className="flex flex-wrap gap-2.5">
                {SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-zinc-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section id="proyek" className="border-t border-white/10 py-20">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-2xl font-semibold text-white md:text-3xl">Proyek Pilihan</h2>
              <p className="mt-2 text-sm text-zinc-400">
                Kumpulan sistem web, branding visual, dan riset yang pernah dikerjakan.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    activeCategory === cat
                      ? "bg-amber-400 text-black"
                      : "border border-white/10 text-zinc-400 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-amber-400/40 hover:bg-white/[0.06]"
                >
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 text-amber-300/90">
                      <Code2 className="h-3.5 w-3.5" />
                      {project.category}
                    </span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white group-hover:text-amber-200 transition">
                    {project.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-white/5 px-2.5 py-1 text-[11px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        <section id="kontak" className="border-t border-white/10 py-24 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mx-auto max-w-xl space-y-6"
          >
            <h2 className="text-3xl font-semibold text-white md:text-4xl">Mari Berkolaborasi</h2>
            <p className="text-sm leading-relaxed text-zinc-400 md:text-base">
              Punya ide aplikasi web, kebutuhan sistem database, atau proyek visual kreatif? Kirim
              pesan kapan saja.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-medium text-black transition hover:bg-amber-300"
              >
                <Mail className="h-4 w-4" />
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Instagram
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-zinc-500">
        © 2026 {PROFILE.name}. Dibangun dengan Next.js &amp; Framer Motion.
      </footer>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#121216] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between text-xs text-amber-300">
                <span>{selectedProject.category}</span>
                <span className="text-zinc-400">{selectedProject.year}</span>
              </div>
              <h3 className="mt-3 text-xl font-semibold text-white">{selectedProject.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {selectedProject.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="mt-6 w-full rounded-xl bg-white py-2.5 text-sm font-medium text-black transition hover:bg-amber-300"
              >
                Tutup
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
