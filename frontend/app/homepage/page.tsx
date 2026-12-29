"use client"

import Link from "next/link"
import { useRef, useState } from "react"
import {
  IconArrowRight,
  IconArrowUpRight,
  IconMenu2,
  IconX,
} from "@tabler/icons-react"
import {
  ProgramBisindo2D,
  ProgramKamus2D,
} from "./HomepageIllustrations"
import InteractiveHeroCarousel from "./InteractiveHeroCarousel"
import "./homepage.css"

type ProgramCard = {
  id: string
  titleTop: string
  titleBottom: string
  description: string
  image?: string
  Illustration?: React.ComponentType<{ className?: string }>
  imageBg: string
  alt: string
  href: string
  featured?: boolean
}

const PROGRAM_CARDS: ProgramCard[] = [
  {
    id: "bisindo",
    titleTop: "Jalur",
    titleBottom: "BISINDO",
    description:
      "Bahasa isyarat alami komunitas Tuli untuk komunikasi sehari-hari yang ekspresif.",
    Illustration: ProgramBisindo2D,
    imageBg: "bg-[#0D9488]",
    alt: "Ilustrasi 2D Pembelajaran Jalur BISINDO",
    href: "/BISINDO/beranda",
  },
  {
    id: "sibi",
    titleTop: "Jalur",
    titleBottom: "SIBI",
    description:
      "Sistem isyarat resmi berstruktur Bahasa Indonesia untuk pendidikan dan formal.",
    image: "/images/homepage/program-sibi-2d.jpg",
    imageBg: "bg-[#34D399]",
    alt: "Ilustrasi 2D Pembelajaran Jalur SIBI",
    href: "/SIBI/beranda",
    featured: true,
  },
  {
    id: "kamus-quiz",
    titleTop: "Kamus &",
    titleBottom: "Quiz Seru",
    description:
      "Jelajahi 2.000+ kosakata isyarat, alfabet A–Z, dan uji pemahaman lewat kuis interaktif.",
    Illustration: ProgramKamus2D,
    imageBg: "bg-[#0D9488]",
    alt: "Ilustrasi 2D Kamus Kosakata dan Kuis Isyarat",
    href: "/pilihbahasa",
  },
]

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [heroHover, setHeroHover] = useState(false)
  const heroBgRef = useRef<HTMLDivElement>(null)

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = heroBgRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    el.style.setProperty("--mx", `${x}px`)
    el.style.setProperty("--my", `${y}px`)
  }

  return (
    <div
      id="beranda"
      className="relative min-h-screen overflow-x-clip bg-[#F6FAF9] text-gray-900 font-sans selection:bg-emerald-200 selection:text-gray-950"
    >
      {/* ══════════════════════════════════════════════════
          NAVBAR (3-Zone Minimalist Header matching reference)
          ══════════════════════════════════════════════════ */}
      <header className="sticky top-0 z-50 bg-[#F6FAF9]/85 backdrop-blur-md">
        <div className="max-w-[1120px] mx-auto px-6 md:px-10">
          <div className="h-18 md:h-20 border-b border-teal-900/10 grid grid-cols-2 md:grid-cols-3 items-center">
            {/* Left Nav Links */}
            <nav
              aria-label="Navigasi utama"
              className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-600"
            >
              <a
                href="#beranda"
                className="hover:text-teal-600 transition-colors"
              >
                Beranda
              </a>
              <a
                href="#program"
                className="hover:text-teal-600 transition-colors"
              >
                Program
              </a>
              <a
                href="#tentang"
                className="hover:text-teal-600 transition-colors"
              >
                Tentang
              </a>
            </nav>

            {/* Center Brand */}
            <div className="flex items-center justify-start md:justify-center">
              <Link
                href="/homepage"
                className="inline-flex items-center gap-2 group"
              >
                <img
                  src="/IsyaratKu.png"
                  alt="IsyaratKu Logo"
                  className="w-7 h-7 object-contain transition-transform duration-200 group-hover:scale-105"
                />
                <span className="font-semibold text-lg tracking-tight text-gray-950">
                  IsyaratKu
                </span>
              </Link>
            </div>

            {/* Right Actions */}
            <div className="flex items-center justify-end gap-4 sm:gap-5">
              <Link
                href="/loginpage"
                className="hidden sm:inline-block text-sm font-medium text-gray-600 hover:text-teal-600 transition-colors"
              >
                Masuk
              </Link>
              <Link
                href="/loginpage?mode=register"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-emerald-400 bg-white px-4 py-1.5 text-sm font-semibold text-gray-900 hover:bg-emerald-400 hover:text-gray-950 transition-all duration-200"
              >
                <span>Daftar</span>
                <IconArrowUpRight size={15} stroke={2.4} />
              </Link>

              {/* Mobile Menu Trigger */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
                className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 text-gray-700 hover:bg-gray-50 transition"
              >
                {mobileMenuOpen ? <IconX size={19} /> : <IconMenu2 size={19} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-gray-200 bg-white px-6 py-4 space-y-3 animate-fade-slide-in">
            <div className="flex flex-col gap-2.5 text-sm font-medium text-gray-700">
              <a
                href="#beranda"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-teal-600"
              >
                Beranda
              </a>
              <a
                href="#program"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-teal-600"
              >
                Program
              </a>
              <a
                href="#tentang"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-teal-600"
              >
                Tentang
              </a>
            </div>
            <div className="pt-3 border-t border-gray-100 flex items-center gap-3">
              <Link
                href="/loginpage"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 text-center py-2.5 rounded-full border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
              >
                Masuk
              </Link>
              <Link
                href="/loginpage?mode=register"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-1 py-2.5 rounded-full bg-emerald-400 text-sm font-bold text-gray-950 hover:bg-emerald-500 transition"
              >
                <span>Daftar</span>
                <IconArrowUpRight size={15} stroke={2.4} />
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* ══════════════════════════════════════════════════
          HERO SECTION (Full-bleed Interactive Dot Grid + Ambient Glows)
          ══════════════════════════════════════════════════ */}
      <main>
        <section
          onMouseMove={handleHeroMouseMove}
          onMouseEnter={() => setHeroHover(true)}
          onMouseLeave={() => setHeroHover(false)}
          className="relative pt-14 pb-12 md:pt-20 md:pb-16"
        >
          {/* Option A Interactive Background Layer */}
          <div
            ref={heroBgRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            {/* Subtle Dot Grid with Radial Edge Fade */}
            <div className="absolute inset-0 hero-dot-grid" />

            {/* Interactive Dot Highlight Following Cursor */}
            <div
              className={`absolute inset-0 hero-dot-grid-spotlight transition-opacity duration-500 ${
                heroHover ? "opacity-100" : "opacity-0"
              }`}
            />

            {/* Soft Ambient Teal/Emerald/Sky Radial Glows */}
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-radial from-emerald-200/35 via-teal-100/20 to-transparent blur-3xl" />
            <div className="absolute top-[46%] left-[18%] w-[420px] h-[320px] rounded-full bg-teal-200/25 blur-3xl" />
            <div className="absolute top-[42%] right-[16%] w-[380px] h-[300px] rounded-full bg-sky-200/25 blur-3xl" />

            {/* Interactive Cursor-Following Soft Spotlight */}
            <div
              className={`absolute inset-0 transition-opacity duration-500 ${
                heroHover ? "opacity-100" : "opacity-0"
              }`}
              style={{
                background:
                  "radial-gradient(420px circle at var(--mx, 50%) var(--my, 35%), rgba(52, 211, 153, 0.14), rgba(13, 148, 136, 0.06) 45%, transparent 72%)",
              }}
            />
          </div>

          <div className="relative z-10 max-w-[1120px] mx-auto px-6 md:px-10">
          {/* Display Headline + Decorative Stars */}
          <div className="relative max-w-3xl mx-auto text-center">
            {/* Top-Right 4-Point Sparkle */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-5 right-2 md:-top-7 md:right-8 text-emerald-400 pointer-events-none animate-hero-star-pop"
              style={{ animationDelay: "0.58s, 1.35s" }}
            >
              <SparkleAccent className="w-14 h-14 md:w-18 md:h-18" />
            </div>

            {/* Bottom-Left 8-Point Asterisk */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute bottom-1 left-2 md:bottom-2 md:left-6 text-emerald-400 pointer-events-none animate-hero-star-pop"
              style={{ animationDelay: "0.66s, 1.75s" }}
            >
              <AsteriskAccent className="w-8 h-8 md:w-10 md:h-10" />
            </div>

            <h1 className="text-[2.5rem] sm:text-[3.5rem] md:text-[4.15rem] font-semibold tracking-[-0.025em] leading-[1.14] text-gray-950">
              {/* Line 1 Masked Slide-Up */}
              <span className="block overflow-hidden py-1 -my-1">
                <span
                  className="block animate-hero-mask-up"
                  style={{ animationDelay: "0.15s" }}
                >
                  Belajar Bahasa
                </span>
              </span>

              {/* Line 2 Masked Slide-Up + Elastic Inline Arrow Pill */}
              <span className="block overflow-hidden py-1.5 -my-1">
                <span className="flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3.5 my-1">
                  <span
                    className="inline-block animate-hero-mask-up"
                    style={{ animationDelay: "0.28s" }}
                  >
                    Isyarat
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center h-9 sm:h-11 md:h-12 w-15 sm:w-19 md:w-22 rounded-full bg-emerald-400 text-gray-950 shadow-sm shadow-emerald-400/30 animate-hero-pill-pop"
                    style={{ animationDelay: "0.45s" }}
                  >
                    <IconArrowRight
                      className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 animate-hero-arrow-nudge"
                      style={{ animationDelay: "0.60s" }}
                      stroke={2.5}
                    />
                  </span>
                  <span
                    className="inline-block animate-hero-mask-up"
                    style={{ animationDelay: "0.34s" }}
                  >
                    Secara
                  </span>
                </span>
              </span>

              {/* Line 3 Masked Slide-Up */}
              <span className="block overflow-hidden py-1 -my-1">
                <span
                  className="block animate-hero-mask-up"
                  style={{ animationDelay: "0.40s" }}
                >
                  Mudah &amp; Seru
                </span>
              </span>
            </h1>
          </div>

          {/* Stats (Left) & Split Pill CTA (Right) */}
          <div className="mt-10 md:mt-14 flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* Compact Stats Block */}
            <div
              className="text-center sm:text-left animate-hero-soft-rise"
              style={{ animationDelay: "0.52s" }}
            >
              <p className="text-xs font-medium text-gray-500 mb-1">
                Lebih dari
              </p>
              <p className="text-sm md:text-[15px] font-bold tracking-tight text-gray-950 leading-snug">
                50K+ PELAJAR AKTIF
              </p>
              <p className="text-sm md:text-[15px] font-bold tracking-tight text-gray-950 leading-snug">
                2K+ KOSAKATA ISYARAT
              </p>
            </div>

            {/* Split Pill CTA -> Pilih Bahasa */}
            <div
              className="animate-hero-soft-rise"
              style={{ animationDelay: "0.60s" }}
            >
              <Link
                href="/pilihbahasa"
                className="group inline-flex items-center gap-2 focus:outline-none"
              >
                <span className="px-6 py-2.5 rounded-full border-2 border-emerald-400 bg-white text-gray-950 text-sm md:text-base font-semibold tracking-tight transition-colors duration-200 group-hover:bg-emerald-50">
                  Mulai Belajar
                </span>
                <span className="w-11 h-11 rounded-full bg-emerald-400 text-gray-950 flex items-center justify-center shadow-sm shadow-emerald-400/30 transition-all duration-300 group-hover:scale-105 group-hover:bg-teal-600 group-hover:text-white">
                  <IconArrowUpRight
                    size={21}
                    stroke={2.5}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </Link>
            </div>
          </div>

          {/* 5-Card Interactive 3D Coverflow Showcase (Colored InkDex Doodles) */}
          <InteractiveHeroCarousel />
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            MAIN ROUNDED FRAME: PROGRAM KAMI + QUOTE VISI
            ══════════════════════════════════════════════════ */}
        <div className="relative max-w-[1120px] mx-auto px-6 md:px-10">
          {/* Gentle ambient backdrop behind the elevated white card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-[82%] h-48 rounded-full bg-teal-200/20 blur-3xl"
          />
          <section
            id="program"
            className="relative z-10 scroll-mt-24 mt-6 md:mt-10 rounded-[32px] md:rounded-[40px] border border-teal-900/10 bg-white px-6 py-10 sm:px-10 sm:py-12 md:px-14 md:py-16 shadow-[0_12px_40px_rgba(13,148,136,0.06)]"
          >
          {/* Section Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
            <h2 className="text-3xl sm:text-[2.25rem] font-semibold tracking-[-0.02em] text-gray-950">
              Program Kami
            </h2>
            <p className="text-sm sm:text-[15px] text-gray-500 max-w-sm leading-relaxed">
              Berikut pilihan jalur dan fitur belajar yang siap menemanimu
              menguasai bahasa isyarat Indonesia.
            </p>
          </div>

          {/* 3 Equal Program Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROGRAM_CARDS.map((program) => {
              const isFeatured = Boolean(program.featured)

              return (
                <Link
                  key={program.id}
                  href={program.href}
                  className={`group flex flex-col justify-between rounded-[28px] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1.5 ${
                    isFeatured
                      ? "bg-teal-700 text-white shadow-xl shadow-teal-700/20 hover:shadow-2xl hover:shadow-teal-700/25"
                      : "bg-white text-gray-950 border-2 border-gray-900 hover:shadow-xl hover:shadow-gray-900/10"
                  }`}
                >
                  <div>
                    {/* Title + Corner Arrow Button */}
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-2xl font-semibold tracking-[-0.02em] leading-[1.2]">
                        <span className="block">{program.titleTop}</span>
                        <span className="block">{program.titleBottom}</span>
                      </h3>
                      <span
                        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 ${
                          isFeatured
                            ? "bg-emerald-400 text-gray-950"
                            : "bg-teal-600 text-white"
                        }`}
                      >
                        <IconArrowUpRight
                          size={19}
                          stroke={2.5}
                          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                    </div>

                    {/* Card Description */}
                    <p
                      className={`mt-3.5 mb-6 text-xs sm:text-[13.5px] leading-relaxed ${
                        isFeatured ? "text-white/95" : "text-gray-500"
                      }`}
                    >
                      {program.description}
                    </p>
                  </div>

                  {/* Bottom Rounded 2D Illustration Box */}
                  <div
                    className={`mt-auto w-full aspect-[16/10] rounded-[20px] overflow-hidden ${program.imageBg}`}
                  >
                    {program.Illustration ? (
                      <program.Illustration className="w-full h-full transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                      <img
                        src={program.image}
                        alt={program.alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                  </div>
                </Link>
              )
            })}
          </div>

          {/* ── Quote & Vision Block (Inside the same frame, matching reference) ── */}
          <div
            id="tentang"
            className="scroll-mt-28 relative mt-14 md:mt-20 pt-2 pb-2 text-center"
          >
            {/* Left 8-Point Asterisk */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-2 md:left-8 top-1/2 -translate-y-1/2 text-emerald-400 pointer-events-none"
            >
              <AsteriskAccent className="w-10 h-10 md:w-12 md:h-12" />
            </div>

            {/* Right 4-Point Sparkle */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute right-2 md:right-8 top-1/2 -translate-y-1/2 text-emerald-400 pointer-events-none"
            >
              <SparkleAccent className="w-12 h-12 md:w-14 md:h-14" />
            </div>

            <blockquote className="max-w-xl mx-auto">
              <p className="text-2xl sm:text-3xl md:text-[2.1rem] font-semibold tracking-[-0.02em] text-gray-950 leading-[1.38]">
                Terus{" "}
                <span className="inline-block rounded-full border-2 border-emerald-400 px-4 py-0.5 mx-0.5 align-baseline">
                  berisyarat
                </span>{" "}
                hingga
                <br className="hidden sm:inline" /> semua saling{" "}
                <span className="text-teal-600">memahami</span>
              </p>

              <footer className="mt-6">
                <p className="text-sm font-medium italic text-gray-800">
                  Bima Cetta Indratma &amp; Koko Anugrah Pratama
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Tim Pengembang IsyaratKu
                </p>
              </footer>
            </blockquote>
          </div>
          </section>
        </div>
      </main>

      {/* ══════════════════════════════════════════════════
          MINIMALIST FOOTER (Matching reference bottom bar)
          ══════════════════════════════════════════════════ */}
      <footer className="max-w-[1120px] mx-auto px-6 md:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-gray-500">
        <p>Copyright © 2026 IsyaratKu</p>
        <div className="flex items-center gap-2 font-medium text-gray-600">
          <span>IsyaratKu</span>
          <span className="text-teal-600">•</span>
          <span>2026</span>
        </div>
      </footer>
    </div>
  )
}

/* ══════════════════════════════════════════════════
   DECORATIVE ACCENT SVGS (Matching reference geometry)
   ══════════════════════════════════════════════════ */

function SparkleAccent({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Main 4-point star */}
      <path
        d="M36 6C37.5 26 44 32.5 64 34C44 35.5 37.5 42 36 62C34.5 42 28 35.5 8 34C28 32.5 34.5 26 36 6Z"
        fill="currentColor"
      />
      {/* Small companion sparkle */}
      <path
        d="M65 10C65.6 15.2 67.8 17.4 73 18C67.8 18.6 65.6 20.8 65 26C64.4 20.8 62.2 18.6 57 18C62.2 17.4 64.4 15.2 65 10Z"
        fill="currentColor"
      />
    </svg>
  )
}

function AsteriskAccent({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M24 4V44M4 24H44M9.86 9.86L38.14 38.14M38.14 9.86L9.86 38.14"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  )
}
