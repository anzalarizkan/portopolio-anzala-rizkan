"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  GraduationCap,
  ExternalLink,
  Sparkles,
  Copy,
  Check,
  Layers,
  X,
  Compass,
  Mountain,
  Terminal,
  Cpu,
} from "lucide-react";
import { BrandMark } from "./components/BrandMark";
import { ParticleName } from "./components/ParticleName";
import { IntroStorm } from "./components/IntroStorm";
import {
  PROFILE,
  PROJECTS,
  SKILLS,
  TECH_PILLARS,
  AI_MOTIVATION,
  type Project,
} from "../data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;
const CATEGORIES = ["Semua", "Web System", "Creative & Visual", "Academic"] as const;

function HoverText({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.span
      whileHover={{ x: 5, color: "#fde68a" }}
      transition={{ type: "spring", stiffness: 260, damping: 24, mass: 0.7 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.span>
  );
}

export default function HomePage() {
  const [showIntro, setShowIntro] = useState(true);
  const [lightning, setLightning] = useState(0);
  const [activeCategory, setActiveCategory] = useState<string>("Semua");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const timer = window.setTimeout(() => setShowIntro(false), 3000);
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
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#050807] text-zinc-100 selection:bg-amber-300 selection:text-zinc-950">
      {/* Latar Belakang Berlapis: Nebula, Aurora & Grid Halus */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.72, 0.45] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-48 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[165px]"
        />
        <motion.div
          animate={{ y: [0, 26, 0], opacity: [0.35, 0.6, 0.35] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[34%] -right-36 h-[440px] w-[440px] rounded-full bg-amber-300/15 blur-[150px]"
        />
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.45) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      {/* Scroll Progress */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-emerald-300 via-amber-300 to-amber-100"
      />

      {/* Intro Halloween Dramatis — Logo Bulat & Gerakan Smooth */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, filter: "brightness(1.8)" }}
            transition={{ duration: 0.85, ease: EASE }}
            style={{
              transform:
                lightning > 0.45
                  ? `translate3d(${(lightning - 0.5) * 3}px, 0, 0)`
                  : undefined,
            }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#020403] px-6"
          >
            <IntroStorm active={showIntro} onLightning={setLightning} />

            <motion.div
              aria-hidden="true"
              animate={{ x: ["-4%", "4%", "-4%"], opacity: [0.22, 0.42, 0.22] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(127,29,29,0.25),transparent_70%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,transparent_24%,rgba(0,0,0,0.96)_100%)]"
            />

            {/* Bingkai Logo Bulat Smooth */}
            <motion.div
              initial={{ opacity: 0, scale: 0.86 }}
              animate={{
                opacity: 1,
                scale: [0.86, 1.03, 1],
                y: [0, -8, 0],
              }}
              transition={{
                opacity: { duration: 0.9, ease: EASE },
                scale: { duration: 1.4, ease: EASE },
                y: { duration: 3.4, repeat: Infinity, ease: "easeInOut" },
              }}
              className="relative z-20 flex h-60 w-60 items-center justify-center rounded-full border border-amber-300/45 bg-black/70 p-2.5 shadow-[0_0_110px_rgba(245,158,11,0.26),0_0_70px_rgba(153,27,27,0.35)] md:h-72 md:w-72"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute -inset-2 rounded-full border border-dashed border-amber-300/25"
              />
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
                className="h-full w-full rounded-full object-cover contrast-115"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.75, ease: EASE }}
              className="relative z-20 mt-7 text-center"
            >
              <p className="font-mono text-xs tracking-[0.45em] text-amber-200/95">
                {PROFILE.brand}
              </p>
              <p className="mt-2 text-xs tracking-[0.22em] text-zinc-400">
                STORM PRELUDE • INFORMATIKA &amp; AI
              </p>
            </motion.div>

            <button
              type="button"
              onClick={() => setShowIntro(false)}
              className="relative z-20 mt-7 rounded-full border border-amber-300/35 bg-black/80 px-6 py-2 text-xs text-zinc-200 transition hover:border-amber-300 hover:text-amber-200"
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
            <a href="#teknologi" className="transition hover:text-white">
              Teknologi &amp; AI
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
        <section className="grid items-center gap-12 py-16 md:grid-cols-12 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, ease: EASE }}
            className="space-y-6 md:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-950/55 px-4 py-1.5 text-xs text-emerald-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <HoverText>{PROFILE.role}</HoverText>
            </div>

            <h1 className="font-serif text-5xl font-semibold leading-[1.03] tracking-tight text-white md:text-7xl">
              Dari rasa ingin tahu jadi{" "}
              <span className="bg-gradient-to-r from-amber-200 via-amber-300 to-emerald-200 bg-clip-text text-transparent">
                identitas &amp; karya nyata.
              </span>
            </h1>

            <div className="pt-1">
              <ParticleName text={PROFILE.name} className="w-full max-w-xl" />
            </div>

            <motion.blockquote
              whileHover={{ x: 6, borderColor: "rgba(251, 191, 36, 0.55)" }}
              transition={{ type: "spring", stiffness: 250, damping: 24 }}
              className="border-l-2 border-amber-300/50 bg-white/[0.025] px-5 py-3.5 text-base italic text-amber-100/95"
            >
              “{PROFILE.motto}”
            </motion.blockquote>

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
                href="#teknologi"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-zinc-200 transition hover:border-white/35 hover:bg-white/[0.07]"
              >
                Teknologi &amp; AI
              </a>
            </div>
          </motion.div>

          {/* Kartu Panggung Samping dengan Emblem Bulat */}
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="group relative overflow-hidden rounded-3xl border border-amber-200/20 bg-gradient-to-b from-emerald-950/55 via-[#0b1310] to-[#080c0b] p-6 shadow-[0_28px_90px_rgba(0,0,0,0.6)] md:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2 text-xs text-amber-200">
                <Compass className="h-4 w-4" />
                <HoverText>Edition 2026</HoverText>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-[11px] text-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                Informatika
              </span>
            </div>

            <div className="mt-5 flex flex-col items-center rounded-2xl border border-white/10 bg-black/25 p-5">
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative h-32 w-32 rounded-full border border-amber-300/40 p-1 shadow-[0_0_32px_rgba(245,158,11,0.22)]"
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
                  className="h-full w-full rounded-full object-cover"
                />
              </motion.div>

              <div className="mt-4 flex w-full items-center gap-3.5 border-t border-white/10 pt-4">
                <img
                  src={avatarSrc}
                  alt={PROFILE.name}
                  className="h-14 w-14 rounded-full border border-amber-300/35 object-cover object-top"
                />
                <div>
                  <HoverText className="text-base font-semibold text-white">
                    {PROFILE.name}
                  </HoverText>
                  <p className="text-xs text-zinc-400">{PROFILE.university}</p>
                </div>
              </div>
            </div>

            <dl className="mt-5 space-y-3 text-xs">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5">
                <dt className="text-zinc-400">Asal Daerah</dt>
                <dd className="font-medium text-amber-200">
                  <HoverText>{PROFILE.origin}</HoverText>
                </dd>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5">
                <dt className="text-zinc-400">Kampus</dt>
                <dd className="font-medium text-zinc-100">
                  <HoverText>{PROFILE.university}</HoverText>
                </dd>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5">
                <dt className="text-zinc-400">Arsip Kurasi</dt>
                <dd className="font-medium text-zinc-100">
                  <HoverText>{PROJECTS.length} Karya</HoverText>
                </dd>
              </div>
            </dl>
          </motion.aside>
        </section>

        {/* Latar Belakang & Foto */}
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
                <p className="font-mono text-xs tracking-[0.26em] text-amber-300/90">
                  LATAR BELAKANG
                </p>
                <h2 className="font-serif text-4xl font-semibold leading-tight text-white md:text-5xl">
                  <HoverText>
                    {PROFILE.name}, Mahasiswa Informatika Universitas Almuslim.
                  </HoverText>
                </h2>
              </div>

              <p className="text-base leading-relaxed text-zinc-300">
                {PROFILE.bio}
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <motion.div
                  whileHover={{ y: -3, borderColor: "rgba(251, 191, 36, 0.45)" }}
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.025] p-4"
                >
                  <p className="text-xs text-zinc-400">Pendidikan</p>
                  <p className="mt-1.5 flex items-center gap-2 text-sm font-medium text-zinc-100">
                    <GraduationCap className="h-4 w-4 shrink-0 text-amber-300" />
                    <HoverText>{PROFILE.university}</HoverText>
                  </p>
                </motion.div>
                <motion.div
                  whileHover={{ y: -3, borderColor: "rgba(52, 211, 153, 0.45)" }}
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.025] p-4"
                >
                  <p className="text-xs text-zinc-400">Asal</p>
                  <p className="mt-1.5 flex items-center gap-2 text-sm font-medium text-zinc-100">
                    <Mountain className="h-4 w-4 shrink-0 text-emerald-300" />
                    <HoverText>{PROFILE.origin}</HoverText>
                  </p>
                </motion.div>
              </div>

              <div className="space-y-2.5">
                <p className="font-mono text-xs tracking-[0.2em] text-zinc-400">
                  NILAI &amp; FOKUS UTAMA
                </p>
                <div className="space-y-2.5">
                  {PROFILE.highlights.map((item) => (
                    <motion.div
                      key={item}
                      whileHover={{ x: 6, borderColor: "rgba(251, 191, 36, 0.35)" }}
                      transition={{ type: "spring", stiffness: 280, damping: 24 }}
                      className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-zinc-200"
                    >
                      <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                      <HoverText>{item}</HoverText>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {SKILLS.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ y: -2, scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 320, damping: 22 }}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-zinc-200 transition hover:border-amber-300/40"
                  >
                    {skill}
                  </motion.span>
                ))}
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
                  <HoverText className="font-medium tracking-wide text-zinc-200">
                    {PROFILE.brand}
                  </HoverText>
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-0.5 text-[11px] text-amber-200">
                    <Layers className="h-3 w-3" />
                    Editorial Portrait
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Teknologi & Motivasi AI */}
        <section id="teknologi" className="border-t border-white/10 py-20">
          <div className="mb-10 max-w-2xl space-y-2">
            <p className="font-mono text-xs tracking-[0.26em] text-amber-300/90">
              TEKNOLOGI &amp; KECERDASAN BUATAN
            </p>
            <h2 className="font-serif text-4xl font-semibold text-white md:text-5xl">
              <HoverText>Fondasi modern di era AI yang terus melesat.</HoverText>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {TECH_PILLARS.map((pillar) => (
              <motion.div
                key={pillar.code}
                whileHover={{ y: -4, borderColor: "rgba(251, 191, 36, 0.4)" }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-6"
              >
                <p className="font-mono text-xs text-amber-300">{pillar.code}</p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
                  <HoverText>{pillar.title}</HoverText>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                  <HoverText>{pillar.summary}</HoverText>
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {AI_MOTIVATION.map((card) => (
              <motion.article
                key={card.id}
                whileHover={{ y: -5, borderColor: "rgba(52, 211, 153, 0.45)" }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                className="rounded-3xl border border-emerald-400/20 bg-gradient-to-b from-emerald-950/35 to-[#090f0d] p-6"
              >
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.2em] text-emerald-300">
                  <Cpu className="h-3.5 w-3.5" />
                  <span>{card.tag}</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug text-white">
                  <HoverText>{card.headline}</HoverText>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  <HoverText>{card.body}</HoverText>
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Sorotan Personal */}
        <section id="sorotan" className="border-t border-white/10 py-20">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.24em] text-amber-300/90">
                KURASI
              </p>
              <h2 className="mt-1 font-serif text-4xl font-semibold text-white md:text-5xl">
                <HoverText>Sorotan Personal</HoverText>
              </h2>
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
                whileHover={{ y: -6 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                onClick={() => setSelectedProject(project)}
                className="group relative flex cursor-pointer flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition duration-300 hover:border-amber-300/45 hover:bg-white/[0.055]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span className="text-amber-300/90">{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-white">
                    <HoverText>{project.title}</HoverText>
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    <HoverText>{project.description}</HoverText>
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
                    <HoverText className="text-amber-200">Buka detail</HoverText>
                    <ArrowUpRight className="h-4 w-4 text-amber-300 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Kontak */}
        <section id="kontak" className="border-t border-white/10 py-20">
          <motion.div
            whileHover={{ y: -3, borderColor: "rgba(251, 191, 36, 0.35)" }}
            transition={{ type: "spring", stiffness: 250, damping: 24 }}
            className="mx-auto max-w-2xl rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-8 text-center md:p-12"
          >
            <p className="font-mono text-xs tracking-[0.26em] text-amber-300/90">
              KONTAK
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-white md:text-5xl">
              <HoverText>Terhubung</HoverText>
            </h2>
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

              {PROFILE.tiktok && (
                <a
                  href={PROFILE.tiktok}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  TikTok
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="relative z-20 border-t border-white/10 py-8 text-center text-xs text-zinc-500">
        © 2026 {PROFILE.name} • {PROFILE.university}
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
              <h3 className="mt-3 font-serif text-3xl font-semibold text-white">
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
