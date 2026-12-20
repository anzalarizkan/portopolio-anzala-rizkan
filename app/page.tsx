"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  ExternalLink,
  Sparkles,
  Copy,
  Check,
  Layers,
  X,
  Compass,
} from "lucide-react";
import { BrandMark } from "./components/BrandMark";
import { ParticleName } from "./components/ParticleName";
import { PROFILE, PROJECTS, SKILLS, type Project } from "../data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;
const CATEGORIES = ["Semua", "Web System", "Creative & Visual", "Academic"] as const;

export default function HomePage() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>("Semua");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const timer = window.setTimeout(() => setShowIntro(false), 2300);
    return () => window.clearTimeout(timer);
  }, []);

  const avatarSrc = PROFILE.avatar?.trim() || "/images/foto.png";
  const emblemSrc = "/images/ar-emblem.jpg";

  const filteredProjects = useMemo(() => {
    if (activeCategory === "Semua") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#050807] text-zinc-100 selection:bg-amber-300 selection:text-zinc-950">
      {/* Ambient Glow & Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-44 left-1/2 h-[460px] w-[820px] -translate-x-1/2 rounded-full bg-emerald-500/12 blur-[150px]" />
        <div className="absolute top-[34%] right-[-140px] h-[380px] w-[380px] rounded-full bg-amber-300/12 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.45) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      {/* Vignette Gotik Halus */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_42%,rgba(2,4,4,0.86)_100%)]"
      />

      {/* Scroll Progress */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-emerald-300 via-amber-300 to-amber-100"
      />

      {/* Intro Halloween Dramatis — Langsung Logo (Tanpa Bulatan) */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, filter: "brightness(2.2) contrast(1.4)" }}
            transition={{ duration: 0.55, ease: EASE }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#020303] px-6"
          >
            {/* Kilatan Petir & Flicker Horor */}
            <motion.div
              aria-hidden="true"
              animate={{
                opacity: [0, 0.72, 0, 0.12, 0.92, 0.05, 0.48, 0],
              }}
              transition={{
                duration: 2.3,
                times: [0, 0.07, 0.13, 0.25, 0.34, 0.45, 0.62, 1],
                repeat: 0,
              }}
              className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(254,243,199,0.55),rgba(127,29,29,0.22)_45%,rgba(0,0,0,0.95)_85%)]"
            />

            {/* Kabut / Asap Gotik Bergerak */}
            <motion.div
              aria-hidden="true"
              animate={{ x: ["-6%", "6%", "-4%"], opacity: [0.22, 0.42, 0.25] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(153,27,27,0.24),transparent_65%)]"
            />

            {/* Vignette Tebal Khusus Intro */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,transparent_22%,rgba(0,0,0,0.96)_100%)]"
            />

            {/* Logo Langsung Tampil (Tajam, Tanpa Lingkaran) */}
            <motion.div
              initial={{ opacity: 0, scale: 1.14, y: 8 }}
              animate={{
                opacity: [0, 1, 0.35, 1, 0.85, 1],
                scale: [1.14, 1, 1.02, 1, 1.01, 1],
                x: [0, -4, 5, -2, 2, 0],
              }}
              transition={{
                duration: 1.45,
                times: [0, 0.16, 0.28, 0.42, 0.72, 1],
                ease: EASE,
              }}
              className="relative z-10 border border-amber-300/35 bg-black/70 p-2.5 shadow-[0_0_90px_rgba(185,28,28,0.42),0_0_45px_rgba(245,158,11,0.28)]"
            >
              <img
                src={emblemSrc}
                alt="Emblem AR"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.dataset.fallbackApplied) {
                    img.style.display = "none";
                    return;
                  }
                  img.dataset.fallbackApplied = "1";
                  img.src = "/images/foto.png";
                }}
                className="h-52 w-52 object-cover contrast-125 brightness-105 md:h-64 md:w-64"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.45, ease: EASE }}
              className="relative z-10 mt-6 text-center"
            >
              <p className="text-xs uppercase tracking-[0.5em] text-amber-200/90">
                {PROFILE.brand}
              </p>
              <p className="mt-1.5 text-[11px] tracking-[0.2em] text-red-300/70">
                MIDNIGHT ARCHIVE • HALLOWEEN EDITION
              </p>
            </motion.div>

            <button
              type="button"
              onClick={() => setShowIntro(false)}
              className="relative z-10 mt-7 border border-red-400/35 bg-black/75 px-5 py-1.5 text-xs text-zinc-200 transition hover:border-amber-300 hover:text-amber-200"
            >
              Masuk sekarang →
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070b0a]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <BrandMark monogram="AR" fullName={PROFILE.name} />
          <nav className="hidden gap-8 text-sm text-zinc-400 md:flex">
            <a href="#tentang" className="transition hover:text-white">
              Tentang Saya
            </a>
            <a href="#sorotan" className="transition hover:text-white">
              Sorotan
            </a>
            <a href="#kontak" className="transition hover:text-white">
              Kontak
            </a>
          </nav>
          <a
            href="#kontak"
            className="rounded-full border border-amber-300/40 bg-amber-300/10 px-4 py-1.5 text-xs font-medium text-amber-200 transition hover:bg-amber-300 hover:text-zinc-950"
          >
            Kontak
          </a>
        </div>
      </header>

      <main className="relative z-20 mx-auto w-full max-w-6xl flex-1 px-6">
        {/* Hero Editorial + Stage Card */}
        <section className="grid items-center gap-10 py-16 md:grid-cols-12 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: EASE }}
            className="space-y-6 md:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-950/55 px-3.5 py-1 text-xs text-emerald-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <span>{PROFILE.role}</span>
            </div>

            <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl">
              Dari rasa ingin tahu jadi{" "}
              <span className="bg-gradient-to-r from-amber-200 via-amber-300 to-emerald-200 bg-clip-text text-transparent">
                identitas &amp; karya nyata.
              </span>
            </h1>

            <div className="pt-1">
              <ParticleName text={PROFILE.name} className="w-full max-w-xl" />
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg">
              {PROFILE.bio}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#tentang"
                className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-3 text-sm font-medium text-zinc-950 transition hover:bg-amber-200"
              >
                Kenali Saya
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#sorotan"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-zinc-200 transition hover:border-white/35 hover:bg-white/[0.07]"
              >
                Lihat Sorotan
              </a>
            </div>
          </motion.div>

          {/* Kartu Panggung Samping */}
          <motion.aside
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
            className="relative overflow-hidden rounded-3xl border border-amber-200/20 bg-gradient-to-b from-emerald-950/55 via-[#0b1310] to-[#080c0b] p-6 shadow-[0_28px_90px_rgba(0,0,0,0.6)] md:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2 text-xs text-amber-200">
                <Compass className="h-4 w-4" />
                <span>Edition 2026</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-[11px] text-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                Open to Work
              </span>
            </div>

            <div className="mt-5 flex flex-col items-center rounded-2xl border border-white/10 bg-black/25 p-4">
              <img
                src={emblemSrc}
                alt="Emblem AR"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.dataset.fallbackApplied) {
                    img.style.display = "none";
                    return;
                  }
                  img.dataset.fallbackApplied = "1";
                  img.src = "/images/foto.png";
                }}
                className="h-28 w-28 rounded-xl border border-amber-300/25 object-cover drop-shadow-[0_0_26px_rgba(245,158,11,0.3)]"
              />
              <div className="mt-3 flex w-full items-center gap-3.5 border-t border-white/10 pt-3.5">
                <img
                  src={avatarSrc}
                  alt={PROFILE.name}
                  className="h-14 w-14 rounded-2xl border border-amber-300/30 object-cover object-top"
                />
                <div>
                  <p className="text-sm font-semibold text-white">{PROFILE.name}</p>
                  <p className="text-xs text-zinc-400">{PROFILE.brand}</p>
                </div>
              </div>
            </div>

            <dl className="mt-5 space-y-3 text-xs">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5">
                <dt className="text-zinc-400">Fokus Utama</dt>
                <dd className="font-medium text-amber-200">Web &amp; Visual 9:16</dd>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5">
                <dt className="text-zinc-400">Arsip Kurasi</dt>
                <dd className="font-medium text-zinc-100">{PROJECTS.length} Proyek</dd>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5">
                <dt className="text-zinc-400">Lokasi</dt>
                <dd className="font-medium text-zinc-100">Aceh, Indonesia</dd>
              </div>
            </dl>
          </motion.aside>
        </section>

        {/* Bagian Foto + Cerita Diri */}
        <section id="tentang" className="border-t border-white/10 py-20">
          <div className="grid items-start gap-12 md:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, ease: EASE }}
              className="space-y-6 md:col-span-7"
            >
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.24em] text-amber-300/90">
                  Tentang Diri
                </p>
                <h2 className="text-3xl font-semibold leading-snug text-white md:text-4xl">
                  Halo, saya {PROFILE.name}. Saya menikmati proses merangkai kode, estetika, dan cerita.
                </h2>
              </div>

              <p className="text-sm leading-relaxed text-zinc-300 md:text-base">
                Ruang ini saya bangun sebagai catatan personal—bukan sekadar daftar tautan—untuk
                membagikan sudut pandang, eksplorasi antarmuka, serta karya visual yang saya
                kerjakan dengan penuh ketelitian.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                  <p className="text-xs text-zinc-400">Lokasi</p>
                  <p className="mt-1.5 flex items-center gap-2 text-sm font-medium text-zinc-100">
                    <MapPin className="h-4 w-4 text-amber-300" />
                    {PROFILE.location}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                  <p className="text-xs text-zinc-400">Pendekatan</p>
                  <p className="mt-1.5 flex items-center gap-2 text-sm font-medium text-zinc-100">
                    <Layers className="h-4 w-4 text-emerald-300" />
                    Presisi &amp; Karakter
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                  Keahlian &amp; Eksplorasi
                </p>
                <div className="flex flex-wrap gap-2">
                  {SKILLS.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-zinc-200 transition hover:border-amber-300/40"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            <div className="md:col-span-5">
              <div className="group relative overflow-hidden rounded-3xl border border-amber-200/25 bg-gradient-to-b from-emerald-950/40 to-[#090f0d] p-3 shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={avatarSrc}
                    alt={PROFILE.name}
                    loading="eager"
                    decoding="async"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (img.dataset.fallbackApplied) return;
                      img.dataset.fallbackApplied = "1";
                      img.src = "/images/foto.png";
                    }}
                    className="aspect-[4/5] w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-2 pb-1 text-xs">
                  <span className="font-medium tracking-wide text-zinc-200">
                    {PROFILE.brand}
                  </span>
                  <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-0.5 text-[11px] text-amber-200">
                    Editorial Portrait
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sorotan Personal */}
        <section id="sorotan" className="border-t border-white/10 py-20">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-amber-300/90">
                Kurasi
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-white md:text-3xl">
                Sorotan Personal
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Klik kartu untuk membuka catatan dan detail lengkap.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                      active
                        ? "bg-amber-300 text-zinc-950"
                        : "border border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE }}
                onClick={() => setSelectedProject(project)}
                className="group relative flex cursor-pointer flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-amber-300/45 hover:bg-white/[0.055]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span className="text-amber-300/90">{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-white transition group-hover:text-amber-200">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between border-t border-white/10 pt-3 text-xs text-zinc-400">
                    <span>Buka detail</span>
                    <ArrowUpRight className="h-4 w-4 text-amber-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Kontak */}
        <section id="kontak" className="border-t border-white/10 py-20">
          <div className="mx-auto max-w-2xl rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-8 text-center md:p-12">
            <p className="text-xs uppercase tracking-[0.24em] text-amber-300/90">
              Kontak
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Terhubung</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Punya cerita, diskusi, atau kolaborasi? Kirim pesan kapan saja.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-3 text-sm font-medium text-zinc-950 transition hover:bg-amber-200"
              >
                <Mail className="h-4 w-4" />
                {PROFILE.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-3 text-sm text-zinc-200 transition hover:bg-white/10"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-300" />
                    Tersalin
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Salin Email
                  </>
                )}
              </button>

              {PROFILE.instagram && (
                <a
                  href={PROFILE.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  Instagram
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}

              {(PROFILE as { tiktok?: string }).tiktok && (
                <a
                  href={(PROFILE as { tiktok?: string }).tiktok}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  TikTok
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-20 border-t border-white/10 py-8 text-center text-xs text-zinc-500">
        © 2026 {PROFILE.name} • {PROFILE.brand}
      </footer>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-white/15 bg-[#0e1412] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between text-xs text-amber-300">
                <span>
                  {selectedProject.category} • {selectedProject.year}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Tutup modal"
                  className="rounded-lg p-1 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <h3 className="mt-3 text-xl font-semibold text-white">
                {selectedProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {selectedProject.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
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
                className="mt-6 w-full rounded-xl bg-amber-300 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-amber-200"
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
