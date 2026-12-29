"use client"

import Link from "next/link"
import React, { useState } from "react"
import {
  IconArrowDown,
  IconArrowLeft,
  IconArrowUp,
  IconArrowUpRight,
  IconCheck,
} from "@tabler/icons-react"
import HandLogo3D, { type LanguageStage } from "./HandLogo3D"
import "./pilihbahasa.css"

const BISINDO_HIGHLIGHTS = [
  "Tumbuh dari komunitas Tuli",
  "Ekspresif & kaya mimik wajah",
  "Cocok untuk percakapan harian",
  "180+ pelajaran interaktif",
]

const SIBI_HIGHLIGHTS = [
  "Diakui resmi oleh pemerintah",
  "Berbasis tata Bahasa Indonesia",
  "Ideal untuk pendidikan & formal",
  "200+ pelajaran terstruktur",
]

export default function PilihBahasaPage() {
  const [stage, setStage] = useState<LanguageStage>("center")
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5 // -0.5 .. +0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      x: Math.round(-ny * 18 * 10) / 10,
      y: Math.round(nx * 18 * 10) / 10,
    })
  }

  const handleStageMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
  }

  const pageBgClass =
    stage === "sibi"
      ? "bg-[#EFF6FE] selection:bg-sky-200"
      : stage === "bisindo"
        ? "bg-[#EDF9F6] selection:bg-emerald-200"
        : "bg-[#F5FAF9] selection:bg-teal-200"

  // Horizontal 3D logo position on Desktop (same large size across all 3 stages!)
  const desktopCarrierTranslate =
    stage === "sibi"
      ? "md:translate-x-[230px] lg:translate-x-[285px]"
      : stage === "bisindo"
        ? "md:-translate-x-[230px] lg:-translate-x-[285px]"
        : "md:translate-x-0"

  const arcAnimationClass =
    stage === "sibi"
      ? "pb-arc-sibi"
      : stage === "bisindo"
        ? "pb-arc-bisindo"
        : "pb-arc-center"

  return (
    <div
      onMouseMove={handleStageMouseMove}
      onMouseLeave={handleStageMouseLeave}
      className={`relative min-h-screen w-full overflow-x-clip font-sans flex flex-col justify-between transition-colors duration-700 text-gray-950 ${pageBgClass}`}
    >
      {/* ══════════════════════════════════════════════════
          DYNAMIC AMBIENT BACKGROUND (Dot Grid + Luminous Halo)
          ══════════════════════════════════════════════════ */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        {/* Subtle Dot Grid shifting smoothly with active stage */}
        <div
          className={`absolute inset-0 pb-dot-grid-neutral transition-opacity duration-700 ${
            stage === "center" ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute inset-0 pb-dot-grid-sibi transition-opacity duration-700 ${
            stage === "sibi" ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute inset-0 pb-dot-grid-bisindo transition-opacity duration-700 ${
            stage === "bisindo" ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Dual-tone Center Glows (Left Teal BISINDO + Right Blue SIBI) */}
        <div
          className={`absolute top-1/2 -left-24 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-teal-300/30 blur-3xl transition-opacity duration-700 ${
            stage === "sibi" ? "opacity-0" : "opacity-100"
          }`}
        />
        <div
          className={`absolute top-1/2 -right-24 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-sky-300/30 blur-3xl transition-opacity duration-700 ${
            stage === "bisindo" ? "opacity-0" : "opacity-100"
          }`}
        />

        {/* Big Circular Spotlight Halo behind the 3D Logo (tracks logo Left / Center / Right!) */}
        <div
          className={`hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[440px] h-[440px] lg:w-[510px] lg:h-[510px] rounded-full transition-all duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            stage === "sibi"
              ? "translate-x-[calc(-50%+230px)] lg:translate-x-[calc(-50%+285px)] bg-radial from-sky-200/75 via-blue-100/40 to-transparent"
              : stage === "bisindo"
                ? "translate-x-[calc(-50%-230px)] lg:translate-x-[calc(-50%-285px)] bg-radial from-emerald-200/75 via-teal-100/40 to-transparent"
                : "bg-radial from-white/90 via-teal-100/35 to-transparent"
          }`}
        />
      </div>

      {/* ══════════════════════════════════════════════════
          TOP NAVIGATION BAR
          ══════════════════════════════════════════════════ */}
      <header className="relative z-30 w-full max-w-[1180px] mx-auto px-5 sm:px-8 pt-6 pb-3 flex items-center justify-between gap-4">
        {/* Left: Back to Homepage (or back to Center stage) */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/homepage"
            className={`inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-md border px-4 py-2 text-xs sm:text-sm font-semibold text-gray-700 shadow-xs transition-all duration-300 hover:-translate-x-0.5 ${
              stage === "sibi"
                ? "border-sky-900/10 hover:border-[#0284C7] hover:text-[#0284C7]"
                : "border-teal-900/10 hover:border-teal-600 hover:text-teal-700"
            }`}
          >
            <IconArrowLeft size={16} stroke={2.3} />
            <span>Beranda</span>
          </Link>
        </div>

        {/* Center: Sleek 3-Stage Switcher Pill (Desktop/Tablet) */}
        <nav
          aria-label="Pilih jalur bahasa isyarat"
          className="hidden sm:inline-flex items-center rounded-full bg-white/90 backdrop-blur-md border border-gray-900/10 p-1 shadow-xs"
        >
          <button
            type="button"
            onClick={() => setStage("bisindo")}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
              stage === "bisindo"
                ? "bg-teal-600 text-white shadow-sm"
                : "text-gray-600 hover:text-teal-700"
            }`}
          >
            BISINDO
          </button>
          <button
            type="button"
            onClick={() => setStage("center")}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
              stage === "center"
                ? "bg-gray-900 text-white shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Pilih Jalur
          </button>
          <button
            type="button"
            onClick={() => setStage("sibi")}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
              stage === "sibi"
                ? "bg-[#0284C7] text-white shadow-sm"
                : "text-gray-600 hover:text-[#0284C7]"
            }`}
          >
            SIBI
          </button>
        </nav>

        {/* Right: Brand Wordmark */}
        <Link
          href="/homepage"
          className="inline-flex items-center gap-2 group"
        >
          <div className="relative w-7 h-7">
            <img
              src="/IsyaratKu.png"
              alt="Logo IsyaratKu"
              className={`absolute inset-0 w-7 h-7 object-contain transition-opacity duration-500 ${
                stage === "sibi" ? "opacity-0" : "opacity-100"
              }`}
            />
            <img
              src="/IsyaratKu biru.png"
              alt="Logo IsyaratKu SIBI"
              className={`absolute inset-0 w-7 h-7 object-contain transition-opacity duration-500 ${
                stage === "sibi" ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>
          <span
            className={`font-semibold text-base sm:text-lg tracking-tight transition-colors duration-500 ${
              stage === "sibi" ? "text-[#0284C7]" : "text-teal-700"
            }`}
          >
            IsyaratKu
          </span>
        </Link>
      </header>

      {/* ══════════════════════════════════════════════════
          MAIN INTERACTIVE 3-STAGE SHOWCASE
          ══════════════════════════════════════════════════ */}
      <main className="relative z-10 flex-1 flex items-center justify-center w-full max-w-[1180px] mx-auto px-5 sm:px-8 py-6 md:py-0">
        <div className="relative w-full md:min-h-[560px] flex flex-col md:flex-row items-center justify-center">
          {/* ─── PERSISTENT 3D EXTRUDED HAND LOGO CARRIER ───
              Stays continuously mounted so the 3D basketball spin NEVER resets
              while physically arcing DOWN+RIGHT (SIBI) or UP+LEFT (BISINDO)! */}
          <div
            className={`pb-logo-carrier relative md:absolute md:inset-0 z-20 flex items-center justify-center pointer-events-none mb-8 md:mb-0 ${desktopCarrierTranslate}`}
          >
            <div className={arcAnimationClass}>
              <HandLogo3D
                stage={stage}
                tiltX={tilt.x}
                tiltY={tilt.y}
                className="w-[210px] h-[210px] sm:w-[250px] sm:h-[250px] md:w-[290px] md:h-[290px] lg:w-[340px] lg:h-[340px]"
              />
            </div>
          </div>

          {/* ────────────────────────────────────────────────
              STAGE 0: INITIAL CENTER VIEW (BISINDO [3D LOGO] SIBI)
              Matches the centered 3rd scene of the reference video!
              ──────────────────────────────────────────────── */}
          {stage === "center" && (
            <div className="relative z-20 w-full flex flex-col md:flex-row items-center justify-between gap-6 md:gap-0">
              {/* LEFT SIDE — BISINDO */}
              <div className="animate-center-left w-full md:w-[33%] lg:w-[34%] text-center md:text-left">
                <button
                  type="button"
                  onClick={() => setStage("bisindo")}
                  className="group relative w-full md:w-auto text-center md:text-left rounded-3xl p-5 md:p-6 cursor-pointer"
                >
                  {/* Smoothly blooming white glass backdrop */}
                  <span
                    aria-hidden="true"
                    className="pb-choice-glass pointer-events-none absolute inset-0 rounded-3xl bg-white/75 backdrop-blur-md border border-teal-500/20 shadow-[0_18px_42px_-16px_rgba(13,148,136,0.16)] opacity-100 scale-100 md:opacity-0 md:scale-[0.96] md:group-hover:opacity-100 md:group-hover:scale-100"
                  />

                  <div className="relative z-10">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-[11px] font-semibold text-teal-700 mb-3">
                      <span className="w-2 h-2 rounded-full bg-teal-500" />
                      Komunitas Tuli · Alami
                    </span>

                    <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-bold tracking-[-0.03em] text-gray-950 leading-none group-hover:text-teal-700 transition-colors duration-500">
                      BISINDO
                    </h1>

                    <p className="mt-3 text-sm text-gray-600 leading-relaxed max-w-[290px] mx-auto md:mx-0">
                      Bahasa isyarat alami yang tumbuh di komunitas Tuli untuk
                      percakapan sehari-hari.
                    </p>

                    <div className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-teal-600 bg-white px-5 py-2 text-xs sm:text-sm font-semibold text-teal-700 group-hover:bg-teal-600 group-hover:text-white transition-all duration-500">
                      <span>Pilih BISINDO</span>
                      <IconArrowUp
                        size={16}
                        stroke={2.5}
                        className="transition-transform duration-500 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </div>
                </button>
              </div>

              {/* CENTER SPACER FOR PERSISTENT 3D LOGO ON DESKTOP */}
              <div className="hidden md:block md:w-[32%]" aria-hidden="true" />

              {/* RIGHT SIDE — SIBI */}
              <div className="animate-center-right w-full md:w-[33%] lg:w-[34%] text-center md:text-right">
                <button
                  type="button"
                  onClick={() => setStage("sibi")}
                  className="group relative w-full md:w-auto text-center md:text-right rounded-3xl p-5 md:p-6 cursor-pointer"
                >
                  {/* Smoothly blooming white glass backdrop */}
                  <span
                    aria-hidden="true"
                    className="pb-choice-glass pointer-events-none absolute inset-0 rounded-3xl bg-white/75 backdrop-blur-md border border-[#0284C7]/20 shadow-[0_18px_42px_-16px_rgba(2,132,199,0.16)] opacity-100 scale-100 md:opacity-0 md:scale-[0.96] md:group-hover:opacity-100 md:group-hover:scale-100"
                  />

                  <div className="relative z-10">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-[11px] font-semibold text-[#0284C7] mb-3">
                      <span className="w-2 h-2 rounded-full bg-[#0284C7]" />
                      Resmi · Pendidikan
                    </span>

                    <h2 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-bold tracking-[-0.03em] text-gray-950 leading-none group-hover:text-[#0284C7] transition-colors duration-500">
                      SIBI
                    </h2>

                    <p className="mt-3 text-sm text-gray-600 leading-relaxed max-w-[290px] mx-auto md:ml-auto md:mr-0">
                      Sistem isyarat resmi berstruktur Bahasa Indonesia, ideal
                      untuk pendidikan dan formal.
                    </p>

                    <div className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-[#0284C7] bg-white px-5 py-2 text-xs sm:text-sm font-semibold text-[#0284C7] group-hover:bg-[#0284C7] group-hover:text-white transition-all duration-500">
                      <span>Pilih SIBI</span>
                      <IconArrowDown
                        size={16}
                        stroke={2.5}
                        className="transition-transform duration-500 group-hover:translate-y-0.5"
                      />
                    </div>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* ────────────────────────────────────────────────
              STAGE 1: SIBI SELECTED
              Logo swooped DOWNWARD to the RIGHT (Blue) — Description on LEFT!
              ──────────────────────────────────────────────── */}
          {stage === "sibi" && (
            <div className="relative z-20 w-full flex flex-col md:flex-row items-center justify-between">
              <div className="animate-panel-from-bottom w-full md:w-[50%] lg:w-[48%] text-left bg-white/80 md:bg-transparent backdrop-blur-md md:backdrop-blur-none rounded-3xl md:rounded-none p-6 md:p-0 border border-sky-900/10 md:border-none shadow-sm md:shadow-none">
                <span className="inline-flex items-center gap-2 rounded-full bg-sky-100/90 border border-sky-200 px-3.5 py-1 text-xs font-semibold text-[#0284C7] mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#0284C7]" />
                  Jalur Resmi · SIBI
                </span>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.85rem] font-bold tracking-[-0.03em] leading-[1.06] text-gray-950">
                  SIBI<span className="text-[#0284C7]">.</span>
                </h1>

                <p className="mt-2 text-sm sm:text-base font-semibold text-[#0284C7]">
                  Sistem Isyarat Bahasa Indonesia
                </p>

                <p className="mt-4 text-sm sm:text-[15px] text-gray-600 leading-[1.7] text-justify max-w-lg">
                  Bahasa isyarat resmi yang dikembangkan pemerintah Indonesia
                  berdasarkan struktur tata Bahasa Indonesia. Pilihan ideal
                  untuk lingkungan akademik, komunikasi formal, maupun pemula
                  yang sudah terbiasa dengan susunan kalimat baku.
                </p>

                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3 max-w-lg">
                  {SIBI_HIGHLIGHTS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-gray-700"
                    >
                      <span className="w-4 h-4 rounded-full bg-sky-100 text-[#0284C7] flex items-center justify-center shrink-0">
                        <IconCheck size={11} stroke={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Primary CTA & Switch Controls */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href="/SIBI/beranda"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#0284C7] hover:bg-blue-700 text-white font-semibold text-sm px-7 py-3.5 shadow-lg shadow-sky-600/25 hover:shadow-xl hover:shadow-blue-600/30 transition-all duration-300 active:scale-95"
                  >
                    <span>Mulai Belajar SIBI</span>
                    <IconArrowUpRight
                      size={18}
                      stroke={2.5}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>

                  <button
                    type="button"
                    onClick={() => setStage("center")}
                    className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 font-semibold text-xs sm:text-sm px-5 py-3 transition cursor-pointer"
                  >
                    <IconArrowLeft size={15} stroke={2.4} />
                    <span>Kembali</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setStage("bisindo")}
                    className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50/80 hover:bg-teal-600 hover:text-white hover:border-teal-600 text-teal-700 font-semibold text-xs sm:text-sm px-4 py-3 transition cursor-pointer"
                  >
                    <span>Lihat BISINDO</span>
                    <IconArrowUp size={15} stroke={2.4} />
                  </button>
                </div>
              </div>

              {/* Right spacer occupied by persistent 3D Hand Logo */}
              <div className="hidden md:block md:w-[46%]" aria-hidden="true" />
            </div>
          )}

          {/* ────────────────────────────────────────────────
              STAGE 2: BISINDO SELECTED
              Logo swooped UPWARD to the LEFT (Teal) — Description on RIGHT!
              ──────────────────────────────────────────────── */}
          {stage === "bisindo" && (
            <div className="relative z-20 w-full flex flex-col md:flex-row items-center justify-between">
              {/* Left spacer occupied by persistent 3D Hand Logo */}
              <div className="hidden md:block md:w-[46%]" aria-hidden="true" />

              <div className="animate-panel-from-top w-full md:w-[50%] lg:w-[48%] text-left bg-white/80 md:bg-transparent backdrop-blur-md md:backdrop-blur-none rounded-3xl md:rounded-none p-6 md:p-0 border border-teal-900/10 md:border-none shadow-sm md:shadow-none">
                <span className="inline-flex items-center gap-2 rounded-full bg-teal-100/90 border border-teal-200 px-3.5 py-1 text-xs font-semibold text-teal-700 mb-4">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Jalur Alami · BISINDO
                </span>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.85rem] font-bold tracking-[-0.03em] leading-[1.06] text-gray-950">
                  BISINDO<span className="text-teal-600">.</span>
                </h1>

                <p className="mt-2 text-sm sm:text-base font-semibold text-teal-700">
                  Bahasa Isyarat Indonesia
                </p>

                <p className="mt-4 text-sm sm:text-[15px] text-gray-600 leading-[1.7] text-justify max-w-lg">
                  Bahasa isyarat alami yang tumbuh organik di tengah komunitas
                  Tuli Indonesia. Lebih ekspresif, intuitif, serta kaya akan
                  mimik wajah dan nuansa budaya Tuli nusantara untuk percakapan
                  sehari-hari yang hangat.
                </p>

                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3 max-w-lg">
                  {BISINDO_HIGHLIGHTS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-gray-700"
                    >
                      <span className="w-4 h-4 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                        <IconCheck size={11} stroke={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Primary CTA & Switch Controls */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href="/BISINDO/beranda"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm px-7 py-3.5 shadow-lg shadow-teal-600/25 hover:shadow-xl hover:shadow-teal-700/30 transition-all duration-300 active:scale-95"
                  >
                    <span>Mulai Belajar BISINDO</span>
                    <IconArrowUpRight
                      size={18}
                      stroke={2.5}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>

                  <button
                    type="button"
                    onClick={() => setStage("center")}
                    className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 font-semibold text-xs sm:text-sm px-5 py-3 transition cursor-pointer"
                  >
                    <IconArrowLeft size={15} stroke={2.4} />
                    <span>Kembali</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setStage("sibi")}
                    className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50/80 hover:bg-[#0284C7] hover:text-white hover:border-[#0284C7] text-[#0284C7] font-semibold text-xs sm:text-sm px-4 py-3 transition cursor-pointer"
                  >
                    <span>Lihat SIBI</span>
                    <IconArrowDown size={15} stroke={2.4} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* ══════════════════════════════════════════════════
          BOTTOM EDITORIAL BAR + ROTATING CORNER STAMP (Video homage!)
          ══════════════════════════════════════════════════ */}
      <footer className="relative z-20 w-full max-w-[1180px] mx-auto px-5 sm:px-8 pb-6 pt-2 flex items-center justify-between gap-4">
        <p className="text-xs text-gray-500 font-medium">
          Kamu bisa berganti jalur SIBI ↔ BISINDO kapan saja setelah memulai.
        </p>

        {/* Slowly rotating circular editorial stamp */}
        <div
          aria-hidden="true"
          className={`hidden sm:flex items-center justify-center relative w-16 h-16 shrink-0 transition-colors duration-500 ${
            stage === "sibi"
              ? "text-[#0284C7]"
              : stage === "bisindo"
                ? "text-teal-700"
                : "text-gray-700"
          }`}
        >
          <svg
            viewBox="0 0 100 100"
            className="w-16 h-16 animate-stamp-spin"
          >
            <defs>
              <path
                id="stampCirclePath"
                d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
              />
            </defs>
            <text
              fill="currentColor"
              fontSize="10.2"
              fontWeight="700"
              letterSpacing="2.3"
            >
              <textPath href="#stampCirclePath">
                ISYARATKU • SIBI &amp; BISINDO •
              </textPath>
            </text>
          </svg>
          <img
            src={stage === "sibi" ? "/IsyaratKu biru.png" : "/IsyaratKu.png"}
            alt=""
            className="absolute w-5 h-5 object-contain"
          />
        </div>
      </footer>
    </div>
  )
}
