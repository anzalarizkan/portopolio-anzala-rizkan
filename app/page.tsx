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
  Menu,
} from "lucide-react";
import { BrandMark } from "./components/BrandMark";
import { ParticleName } from "./components/ParticleName";
import { IntroStorm } from "./components/IntroStorm";
import { AiLogoMark } from "./components/AiLogos";
import {
  PROFILE,
  PROJECTS,
  SKILLS,
  TECH_PILLARS,
  AI_MOTIVATION,
  AI_SPOTLIGHT,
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
      {/* Latar Belakang Berlapis */}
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
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,transparent_24%,rgba(0,0,0,0.96)_100%)]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.86 }}
              animate={{ opacity: 1, scale: [0.86, 1.03, 1], y: [0, -8, 0] }}
              transition={{
                opacity: { duration: 0.9, ease: EASE },
                scale: { duration: 1.4, ease: EASE },
                y: { duration: 3.4, repeat: Infinity, ease: "easeInOut" },
              }}
              className="relative z-20 flex h-56 w-56 items-center justify-center rounded-full border border-amber-300/45 bg-black/70 p-2.5 shadow-[0_0_110px_rgba(245,158,11,0.26)] sm:h-64 sm:w-64 md:h-72 md:w-72"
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
                className="h-full w-full rounded-full object-cover contrast-115"
              />
            </motion.div>
            <p className="relative z-20 mt-7 text-center font-mono text-xs tracking-[0.3em] text-amber-200/95 sm:tracking-[0.45em]">
              {PROFILE.greeting}
            </p>
            <button
              type="button"
              onClick={() => setShowIntro(false)}
              className="relative z-20 mt-6 rounded-full border border-amber-300/35 bg-black/80 px-6 py-2 text-xs text-zinc-200 transition hover:border-amber-300 hover:text-amber-200"
            >
              Masuk sekarang →
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Responsif */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070b0a]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-6">
          <BrandMark monogram="AR" fullName={PROFILE.name} />
          <nav className="hidden items-center gap-6 text-sm text-zinc-400 md:flex">
            <a href="#tentang" className="transition hover:text-white">
              Tentang Saya
            </a>
            <a href="#ai-era" className="transition hover:text-white">
              AI Era
            </a>
            <a href="#sorotan" className="transition hover:text-white">
              Sorotan
            </a>
            <a href="#kontak" className="transition hover:text-white">
              Kontak
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#kontak"
              className="rounded-full border border-amber-300/40 bg-amber-300/10 px-4 py-1.5 text-xs font-medium text-amber-200 transition hover:bg-amber-300 hover:text-zinc-950"
            >
              Kontak
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Buka navigasi"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#070b0a]/95 px-5 py-3 md:hidden">
            <div className="flex flex-col gap-2 text-sm text-zinc-300">
              <a href="#tentang" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-amber-200">
                Tentang Saya
              </a>
              <a href="#ai-era" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-amber-200">
                AI Era
              </a>
              <a href="#sorotan" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-amber-200">
                Sorotan
              </a>
              <a href="#kontak" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-amber-200">
                Kontak
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="relative z-20 mx-auto w-full max-w-6xl flex-1 px-5 sm:px-6">
        {/* Hero */}
        <section className="grid grid-cols-1 items-center gap-10 py-14 md:grid-cols-12 md:gap-12 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, ease: EASE }}
            className="space-y-6 md:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-950/55 px-4 py-1.5 text-xs text-emerald-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <HoverText>{PROFILE.greeting}</HoverText>
            </div>

            <h1 className="font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-7xl">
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
              className="border-l-2 border-amber-300/50 bg-white/[0.025] px-5 py-3.5 text-sm italic text-amber-100/95 sm:text-base"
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
                href="#ai-era"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-zinc-200 transition hover:border-white/35 hover:bg-white/[0.07]"
              >
                Eksplorasi AI
              </a>
            </div>
          </motion.div>

          {/* Stage Card */}
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="rounded-3xl border border-amber-200/20 bg-gradient-to-b from-emerald-950/55 via-[#0b1310] to-[#080c0b] p-6 shadow-[0_28px_90px_rgba(0,0,0,0.6)] md:col-span-5"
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
                className="relative h-28 w-28 rounded-full border border-amber-300/40 p-1 shadow-[0_0_32px_rgba(245,158,11,0.22)] sm:h-32 sm:w-32"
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
                  className="h-14 w-14 shrink-0 rounded-full border border-amber-300/35 object-cover object-top"
                />
                <div className="min-w-0">
                  <HoverText className="text-base font-semibold text-white">
                    {PROFILE.name}
                  </HoverText>
                  <p className="truncate text-xs text-zinc-400">{PROFILE.university}</p>
                </div>
              </div>
            </div>

            <dl className="mt-5 space-y-3 text-xs">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5">
                <dt className="text-zinc-400">Asal Daerah</dt>
                <dd className="font-medium text-amber-200">
                  <HoverText>{PROFILE.origin}</HoverText>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5">
                <dt className="text-zinc-400">Kampus</dt>
                <dd className="font-medium text-zinc-100">
                  <HoverText>{PROFILE.university}</HoverText>
                </dd>
              </div>
            </dl>
          </motion.aside>
        </section>

        {/* Latar Belakang & Foto */}
        <section id="tentang" className="border-t border-white/10 py-16 md:py-20">
          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, ease: EASE }}
              className="space-y-6 md:col-span-7"
            >
              <p className="font-mono text-xs tracking-[0.26em] text-amber-300/90">
                LATAR BELAKANG
              </p>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
                <HoverText>
                  {PROFILE.greeting} Mahasiswa Informatika Universitas Almuslim.
                </HoverText>
              </h2>
              <p className="text-base leading-relaxed text-zinc-300">{PROFILE.bio}</p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <motion.div
                  whileHover={{ y: -3, borderColor: "rgba(251, 191, 36, 0.45)" }}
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
                {PROFILE.highlights.map((item) => (
                  <motion.div
                    key={item}
                    whileHover={{ x: 6, borderColor: "rgba(251, 191, 36, 0.35)" }}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-zinc-200"
                  >
                    <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                    <HoverText>{item}</HoverText>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-zinc-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>

            <div className="md:col-span-5">
              <div className="group relative overflow-hidden rounded-3xl border border-amber-200/25 bg-gradient-to-b from-emerald-950/40 to-[#090f0d] p-3 shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
                <img
                  src={avatarSrc}
                  alt={PROFILE.name}
                  className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
                />
                <div className="mt-3 flex items-center justify-between px-2 pb-1 text-xs">
                  <HoverText className="font-medium text-zinc-200">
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

        {/* AI Ecosystem: ChatGPT, Gemini & Claude */}
        <section id="ai-era" className="border-t border-white/10 py-16 md:py-20">
          <div className="mb-10 max-w-3xl space-y-2">
            <p className="font-mono text-xs tracking-[0.26em] text-amber-300/90">
              AI ECOSYSTEM &amp; MOTIVASI
            </p>
            <h2 className="font-serif text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
              <HoverText>Jangan tertinggal: kuasai arah AI, bukan sekadar ikut-ikutan.</HoverText>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {AI_SPOTLIGHT.map((ai) => (
              <motion.article
                key={ai.id}
                whileHover={{ y: -5 }}
                className={`rounded-3xl border p-6 transition ${ai.accent}`}
              >
                <div className="flex items-center gap-3">
                  <AiLogoMark id={ai.id} />
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-white">
                      {ai.name}
                    </h3>
                    <p className="font-mono text-[11px] text-zinc-400">{ai.maker}</p>
                  </div>
                </div>
                <p className="mt-4 text-xs font-medium text-amber-100/90">{ai.role}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">
                  <HoverText>{ai.motivation}</HoverText>
                </p>
              </motion.article>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {TECH_PILLARS.map((pillar) => (
              <motion.div
                key={pillar.code}
                whileHover={{ y: -3, borderColor: "rgba(251, 191, 36, 0.4)" }}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-6"
              >
                <p className="font-mono text-xs text-amber-300">{pillar.code}</p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
                  <HoverText>{pillar.title}</HoverText>
                </h3>
                <p className="mt-2 text-sm text-zinc-300">
                  <HoverText>{pillar.summary}</HoverText>
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {AI_MOTIVATION.map((card) => (
              <motion.article
                key={card.id}
                whileHover={{ y: -4, borderColor: "rgba(52, 211, 153, 0.45)" }}
                className="rounded-3xl border border-emerald-400/20 bg-gradient-to-b from-emerald-950/35 to-[#090f0d] p-6"
              >
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.2em] text-emerald-300">
                  <Cpu className="h-3.5 w-3.5" />
                  <span>{card.tag}</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-white">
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
        <section id="sorotan" className="border-t border-white/10 py-16 md:py-20">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-serif text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
              <HoverText>Sorotan Personal</HoverText>
            </h2>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    activeCategory === cat
                      ? "bg-amber-300 text-zinc-950"
                      : "border border-white/10 bg-white/[0.02] text-zinc-400 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition hover:border-amber-300/45"
              >
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span className="text-amber-300">{project.category}</span>
                  <span>{project.year}</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-white">
                  <HoverText>{project.title}</HoverText>
                </h3>
                <p className="mt-2.5 text-sm text-zinc-400">
                  <HoverText>{project.description}</HoverText>
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Kontak */}
        <section id="kontak" className="border-t border-white/10 py-16 md:py-20">
          <div className="mx-auto max-w-2xl rounded-3xl border border-white/10 bg-white/[0.03] p-7 text-center sm:p-10">
            <h2 className="font-serif text-3xl font-semibold text-white sm:text-4xl">
              Terhubung
            </h2>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-3 text-sm font-medium text-zinc-950"
              >
                <Mail className="h-4 w-4" />
                <span className="break-all">{PROFILE.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-3 text-sm text-zinc-200"
              >
                {copiedEmail ? (
                  <Check className="h-4 w-4 text-emerald-300" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copiedEmail ? "Tersalin" : "Salin Email"}
              </button>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm text-white"
              >
                Instagram <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.tiktok}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm text-white"
              >
                TikTok <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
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
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-white/15 bg-[#0e1412] p-6"
            >
              <div className="flex items-center justify-between text-xs text-amber-300">
                <span>
                  {selectedProject.category} • {selectedProject.year}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Tutup modal"
                  className="rounded-lg p-1 text-zinc-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <h3 className="mt-3 font-serif text-3xl font-semibold text-white">
                {selectedProject.title}
              </h3>
              <p className="mt-3 text-sm text-zinc-300">{selectedProject.description}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
