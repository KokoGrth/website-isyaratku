"use client"

import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import React, { Suspense, useEffect, useRef, useState } from "react"
import {
  IconArrowLeft,
  IconArrowRight,
  IconEye,
  IconEyeOff,
} from "@tabler/icons-react"
import "./loginpage.css"

function LoginPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const initialMode =
    searchParams.get("mode") === "register" ? "register" : "signin"

  const [mode, setMode] = useState<"signin" | "register">(initialMode)

  // Keep synced if query param changes
  useEffect(() => {
    const paramMode = searchParams.get("mode")
    if (paramMode === "register") setMode("register")
    else if (paramMode === "signin") setMode("signin")
  }, [searchParams])

  // Sign-in form state
  const [loginEmail, setLoginEmail] = useState("")
  const [loginPassword, setLoginPassword] = useState("")
  const [showLoginPw, setShowLoginPw] = useState(false)
  const [staySignedIn, setStaySignedIn] = useState(false)

  // Register form state
  const [regName, setRegName] = useState("")
  const [regEmail, setRegEmail] = useState("")
  const [regPassword, setRegPassword] = useState("")
  const [regConfirm, setRegConfirm] = useState("")
  const [showRegPw, setShowRegPw] = useState(false)
  const [regError, setRegError] = useState<string | null>(null)

  // Interactive cursor spotlight on the sliding overlay panel
  const overlayRef = useRef<HTMLDivElement>(null)
  const [overlayHovered, setOverlayHovered] = useState(false)

  const handleOverlayMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = overlayRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    el.style.setProperty("--ox", `${x}px`)
    el.style.setProperty("--oy", `${y}px`)
  }

  const isRegister = mode === "register"

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    router.push("/pilihbahasa")
  }

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (regPassword && regConfirm && regPassword !== regConfirm) {
      setRegError("Konfirmasi password tidak cocok.")
      return
    }
    setRegError(null)
    router.push("/pilihbahasa")
  }

  return (
    <div
      className={`relative min-h-screen w-full overflow-x-clip font-sans flex flex-col justify-between transition-colors duration-700 ${
        isRegister
          ? "bg-[#EDF4FC] selection:bg-sky-200 selection:text-slate-950"
          : "bg-[#EDF7F5] selection:bg-emerald-200 selection:text-slate-950"
      }`}
    >
      {/* ══════════════════════════════════════════════════
          OUTER AMBIENT PAGE BACKGROUND (Shifts Teal ↔ Blue)
          ══════════════════════════════════════════════════ */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        {/* Subtle Dot Grid shifting Teal ↔ Blue */}
        <div
          className={`absolute inset-0 login-page-dots-teal transition-opacity duration-700 ${
            isRegister ? "opacity-0" : "opacity-100"
          }`}
        />
        <div
          className={`absolute inset-0 login-page-dots-blue transition-opacity duration-700 ${
            isRegister ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Soft Ambient Corner Glows */}
        <div
          className={`absolute -top-28 -left-24 w-[520px] h-[520px] rounded-full blur-3xl transition-colors duration-700 ${
            isRegister ? "bg-sky-300/30" : "bg-teal-300/30"
          }`}
        />
        <div
          className={`absolute -bottom-28 -right-24 w-[520px] h-[520px] rounded-full blur-3xl transition-colors duration-700 ${
            isRegister ? "bg-blue-300/25" : "bg-emerald-300/30"
          }`}
        />
      </div>

      {/* ══════════════════════════════════════════════════
          TOP BAR (Back to Homepage + Preserved IsyaratKu Logo)
          ══════════════════════════════════════════════════ */}
      <header className="relative z-20 w-full max-w-[960px] mx-auto px-5 sm:px-8 pt-6 pb-2 flex items-center justify-between">
        <Link
          href="/homepage"
          className={`inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-md border px-4 py-2 text-xs sm:text-sm font-semibold text-gray-700 shadow-xs transition-all duration-300 hover:-translate-x-0.5 ${
            isRegister
              ? "border-sky-900/10 hover:border-[#0284C7] hover:text-[#0284C7]"
              : "border-teal-900/10 hover:border-teal-600 hover:text-teal-700"
          }`}
        >
          <IconArrowLeft size={16} stroke={2.3} />
          <span>Beranda</span>
        </Link>

        {/* Preserved IsyaratKu Brand Logo (Cross-fades Teal ↔ Blue) */}
        <Link
          href="/homepage"
          className="inline-flex items-center gap-2.5 group"
        >
          <div className="relative w-8 h-8">
            <img
              src="/IsyaratKu.png"
              alt="Logo IsyaratKu"
              className={`absolute inset-0 w-8 h-8 object-contain transition-opacity duration-500 ${
                isRegister ? "opacity-0" : "opacity-100"
              }`}
            />
            <img
              src="/IsyaratKu biru.png"
              alt="Logo IsyaratKu SIBI"
              className={`absolute inset-0 w-8 h-8 object-contain transition-opacity duration-500 ${
                isRegister ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>
          <span
            className={`font-semibold text-lg tracking-tight transition-colors duration-500 ${
              isRegister ? "text-[#0284C7]" : "text-teal-700"
            }`}
          >
            IsyaratKu
          </span>
        </Link>
      </header>

      {/* ══════════════════════════════════════════════════
          MAIN DOUBLE-SLIDER AUTH CARD
          ══════════════════════════════════════════════════ */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 py-6 sm:py-8">
        {/* ─────────── DESKTOP DOUBLE SLIDER (md+) ─────────── */}
        <div
          className={`hidden md:block auth-slider-container animate-login-card w-full max-w-[920px] h-[600px] bg-white rounded-[32px] border transition-shadow duration-700 ${
            isRegister
              ? "is-register border-sky-900/10 shadow-[0_24px_70px_-18px_rgba(2,132,199,0.22)]"
              : "border-teal-900/10 shadow-[0_24px_70px_-18px_rgba(13,148,136,0.22)]"
          }`}
        >
          {/* ─── PANEL 1: SIGN IN FORM (BISINDO Teal Theme) ─── */}
          <div className="auth-form-panel auth-signin-panel bg-white flex flex-col justify-center px-11 lg:px-14">
            <div className="mb-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200/80 px-3 py-1 text-[11px] font-semibold text-teal-700 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Sign In · IsyaratKu
              </span>
              <h1 className="text-[1.85rem] font-semibold tracking-[-0.025em] text-gray-950 leading-tight">
                Masuk di sini.
              </h1>
              <p className="text-xs text-gray-500 mt-1.5">
                Lanjutkan progres belajar bahasa isyaratmu hari ini.
              </p>
            </div>

            <form onSubmit={handleSignInSubmit} className="space-y-3.5">
              <div>
                <label
                  htmlFor="signin-email"
                  className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5"
                >
                  Email atau Username
                </label>
                <input
                  id="signin-email"
                  type="text"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-teal-600 focus:ring-3 focus:ring-teal-500/15 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="signin-password"
                  className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="signin-password"
                    type={showLoginPw ? "text" : "password"}
                    autoComplete="current-password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Masukkan password"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50/70 pl-4 pr-11 py-3 text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-teal-600 focus:ring-3 focus:ring-teal-500/15 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPw((v) => !v)}
                    aria-label={
                      showLoginPw ? "Sembunyikan password" : "Lihat password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-teal-600 transition p-1"
                  >
                    {showLoginPw ? (
                      <IconEyeOff size={18} />
                    ) : (
                      <IconEye size={18} />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-0.5 text-xs">
                <label className="flex items-center gap-2 text-gray-600 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={staySignedIn}
                    onChange={(e) => setStaySignedIn(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 accent-teal-600 cursor-pointer"
                  />
                  <span>Ingat saya</span>
                </label>
                <button
                  type="button"
                  onClick={() => setMode("register")}
                  className="font-semibold text-teal-700 hover:text-teal-800 hover:underline transition"
                >
                  Lupa password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full mt-2 rounded-full bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm py-3.5 shadow-md shadow-teal-600/25 hover:shadow-lg hover:shadow-teal-600/30 transition-all duration-200 active:scale-[0.99] cursor-pointer"
              >
                Masuk
              </button>
            </form>

            {/* Divider & Google OAuth */}
            <div className="mt-5">
              <div className="relative flex items-center justify-center mb-4">
                <div className="border-t border-gray-200 w-full" />
                <span className="bg-white px-3 text-[11px] font-medium text-gray-400 whitespace-nowrap">
                  atau gunakan akun
                </span>
                <div className="border-t border-gray-200 w-full" />
              </div>

              <button
                type="button"
                onClick={() => router.push("/pilihbahasa")}
                className="w-full flex items-center justify-center gap-2.5 rounded-full border border-gray-200 bg-white py-2.5 text-xs font-semibold text-gray-700 hover:bg-teal-50/50 hover:border-teal-300 transition cursor-pointer"
              >
                <GoogleIcon />
                <span>Masuk dengan Google</span>
              </button>
            </div>
          </div>

          {/* ─── PANEL 2: REGISTER FORM (SIBI Blue Theme) ─── */}
          <div className="auth-form-panel auth-register-panel bg-white flex flex-col justify-center px-11 lg:px-14">
            <div className="mb-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200/80 px-3 py-1 text-[11px] font-semibold text-[#0284C7] mb-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                Register · IsyaratKu
              </span>
              <h2 className="text-[1.85rem] font-semibold tracking-[-0.025em] text-gray-950 leading-tight">
                Daftar di sini.
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Buat akun gratis untuk akses penuh materi SIBI &amp; BISINDO.
              </p>
            </div>

            <form onSubmit={handleRegisterSubmit} className="space-y-3">
              <div>
                <label
                  htmlFor="reg-name"
                  className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1"
                >
                  Nama Lengkap
                </label>
                <input
                  id="reg-name"
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Nama lengkap kamu"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-[#0284C7] focus:ring-3 focus:ring-sky-500/15 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-email"
                  className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1"
                >
                  Email
                </label>
                <input
                  id="reg-email"
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-[#0284C7] focus:ring-3 focus:ring-sky-500/15 transition"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="reg-password"
                    className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="reg-password"
                      type={showRegPw ? "text" : "password"}
                      autoComplete="new-password"
                      value={regPassword}
                      onChange={(e) => {
                        setRegPassword(e.target.value)
                        if (regError) setRegError(null)
                      }}
                      placeholder="Min. 6 karakter"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/70 pl-3.5 pr-9 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-[#0284C7] focus:ring-3 focus:ring-sky-500/15 transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegPw((v) => !v)}
                      aria-label={
                        showRegPw ? "Sembunyikan password" : "Lihat password"
                      }
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0284C7] transition p-0.5"
                    >
                      {showRegPw ? (
                        <IconEyeOff size={16} />
                      ) : (
                        <IconEye size={16} />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reg-confirm"
                    className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1"
                  >
                    Konfirmasi
                  </label>
                  <input
                    id="reg-confirm"
                    type={showRegPw ? "text" : "password"}
                    autoComplete="new-password"
                    value={regConfirm}
                    onChange={(e) => {
                      setRegConfirm(e.target.value)
                      if (regError) setRegError(null)
                    }}
                    placeholder="Ulangi password"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-[#0284C7] focus:ring-3 focus:ring-sky-500/15 transition"
                  />
                </div>
              </div>

              {regError && (
                <p className="text-xs font-medium text-red-500">{regError}</p>
              )}

              <button
                type="submit"
                className="w-full mt-1.5 rounded-full bg-[#0284C7] hover:bg-blue-700 text-white font-semibold text-sm py-3.5 shadow-md shadow-sky-600/25 hover:shadow-lg hover:shadow-blue-600/30 transition-all duration-200 active:scale-[0.99] cursor-pointer"
              >
                Daftar
              </button>
            </form>

            {/* Divider & Google OAuth */}
            <div className="mt-4">
              <div className="relative flex items-center justify-center mb-3.5">
                <div className="border-t border-gray-200 w-full" />
                <span className="bg-white px-3 text-[11px] font-medium text-gray-400 whitespace-nowrap">
                  atau daftar dengan
                </span>
                <div className="border-t border-gray-200 w-full" />
              </div>

              <button
                type="button"
                onClick={() => router.push("/pilihbahasa")}
                className="w-full flex items-center justify-center gap-2.5 rounded-full border border-gray-200 bg-white py-2.5 text-xs font-semibold text-gray-700 hover:bg-sky-50/60 hover:border-sky-300 transition cursor-pointer"
              >
                <GoogleIcon />
                <span>Daftar dengan Google</span>
              </button>
            </div>
          </div>

          {/* ─── SLIDING OVERLAY PANEL (High-Contrast Dot Grid + Ambient Glow + Cursor Spotlight) ─── */}
          <div
            ref={overlayRef}
            onMouseMove={handleOverlayMouseMove}
            onMouseEnter={() => setOverlayHovered(true)}
            onMouseLeave={() => setOverlayHovered(false)}
            className="auth-overlay-wrapper select-none"
          >
            {/* Dynamic High-Contrast Backdrop Layer (Cross-fades BISINDO Teal ↔ SIBI Blue) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
            >
              {/* 1) BISINDO Teal Rich Backdrop (Active in Sign In) */}
              <div
                className={`absolute inset-0 bg-linear-to-br from-[#07443F] via-[#0D9488] to-[#0B6E66] transition-opacity duration-700 ${
                  isRegister ? "opacity-0" : "opacity-100"
                }`}
              >
                {/* Vivid Ambient Glow Orbs */}
                <div className="absolute -top-16 -right-12 w-72 h-72 rounded-full bg-emerald-300/40 blur-3xl" />
                <div className="absolute -bottom-20 -left-16 w-72 h-72 rounded-full bg-teal-300/35 blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-emerald-400/20 blur-2xl" />

                {/* High-Contrast Radial-Fade Dot Grid */}
                <div className="absolute inset-0 overlay-dots-teal" />

                {/* Interactive Cursor Spotlight Dots & Glow */}
                <div
                  className={`absolute inset-0 overlay-dots-teal-spotlight transition-opacity duration-300 ${
                    overlayHovered ? "opacity-100" : "opacity-0"
                  }`}
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    overlayHovered ? "opacity-100" : "opacity-0"
                  }`}
                  style={{
                    background:
                      "radial-gradient(280px circle at var(--ox, 50%) var(--oy, 50%), rgba(110, 231, 183, 0.34), rgba(52, 211, 153, 0.14) 48%, transparent 75%)",
                  }}
                />
              </div>

              {/* 2) SIBI Blue Rich Backdrop (Active in Register) */}
              <div
                className={`absolute inset-0 bg-linear-to-br from-[#0A2E5C] via-[#0284C7] to-[#1D4ED8] transition-opacity duration-700 ${
                  isRegister ? "opacity-100" : "opacity-0"
                }`}
              >
                {/* Vivid Ambient Glow Orbs */}
                <div className="absolute -top-16 -left-12 w-72 h-72 rounded-full bg-sky-300/40 blur-3xl" />
                <div className="absolute -bottom-20 -right-16 w-72 h-72 rounded-full bg-blue-300/35 blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-sky-400/25 blur-2xl" />

                {/* High-Contrast Radial-Fade Dot Grid */}
                <div className="absolute inset-0 overlay-dots-blue" />

                {/* Interactive Cursor Spotlight Dots & Glow */}
                <div
                  className={`absolute inset-0 overlay-dots-blue-spotlight transition-opacity duration-300 ${
                    overlayHovered ? "opacity-100" : "opacity-0"
                  }`}
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    overlayHovered ? "opacity-100" : "opacity-0"
                  }`}
                  style={{
                    background:
                      "radial-gradient(280px circle at var(--ox, 50%) var(--oy, 50%), rgba(125, 211, 252, 0.36), rgba(56, 189, 248, 0.15) 48%, transparent 75%)",
                  }}
                />
              </div>
            </div>

            {/* Double-Width Sliding Content Track */}
            <div className="auth-overlay-track relative z-10">
              {/* LEFT OVERLAY CONTENT (Shown when Register is Active — SIBI Blue) */}
              <div className="auth-overlay-panel auth-overlay-left px-10 text-white">
                {/* Preserved IsyaratKu Logo Pill */}
                <div className="inline-flex items-center gap-2.5 rounded-2xl bg-white/95 px-4 py-2 shadow-lg shadow-blue-950/20 mb-6">
                  <img
                    src="/IsyaratKu biru.png"
                    alt="IsyaratKu"
                    className="w-7 h-7 object-contain"
                  />
                  <span className="font-semibold text-base tracking-tight text-[#0284C7]">
                    IsyaratKu
                  </span>
                </div>

                <h2 className="text-3xl font-semibold tracking-[-0.025em] leading-tight mb-3">
                  Halo, Teman!
                </h2>
                <p className="text-sm text-sky-100/90 leading-relaxed max-w-[270px] mb-8">
                  Sudah punya akun? Masuk sekarang untuk melanjutkan latihan
                  isyarat dan menjaga streak harianmu.
                </p>

                <button
                  type="button"
                  onClick={() => setMode("signin")}
                  className="group inline-flex items-center gap-2.5 rounded-full border-2 border-white/85 bg-white/12 backdrop-blur-md px-8 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#0284C7] shadow-lg shadow-blue-950/15 transition-all duration-300 active:scale-95 cursor-pointer"
                >
                  <IconArrowLeft
                    size={16}
                    stroke={2.4}
                    className="transition-transform duration-300 group-hover:-translate-x-1"
                  />
                  <span>Masuk</span>
                </button>
              </div>

              {/* RIGHT OVERLAY CONTENT (Shown when Sign In is Active — BISINDO Teal) */}
              <div className="auth-overlay-panel auth-overlay-right px-10 text-white">
                {/* Preserved IsyaratKu Logo Pill */}
                <div className="inline-flex items-center gap-2.5 rounded-2xl bg-white/95 px-4 py-2 shadow-lg shadow-teal-950/20 mb-6">
                  <img
                    src="/IsyaratKu.png"
                    alt="IsyaratKu"
                    className="w-7 h-7 object-contain"
                  />
                  <span className="font-semibold text-base tracking-tight text-teal-700">
                    IsyaratKu
                  </span>
                </div>

                <h2 className="text-3xl font-semibold tracking-[-0.025em] leading-tight mb-3">
                  Mulai langkah
                  <br />
                  isyaratmu
                </h2>
                <p className="text-sm text-teal-50/90 leading-relaxed max-w-[270px] mb-8">
                  Belum punya akun IsyaratKu? Daftar sekarang dan jelajahi
                  materi SIBI &amp; BISINDO gratis.
                </p>

                <button
                  type="button"
                  onClick={() => setMode("register")}
                  className="group inline-flex items-center gap-2.5 rounded-full border-2 border-white/85 bg-white/12 backdrop-blur-md px-8 py-3 text-sm font-semibold text-white hover:bg-white hover:text-teal-700 shadow-lg shadow-teal-950/15 transition-all duration-300 active:scale-95 cursor-pointer"
                >
                  <span>Daftar</span>
                  <IconArrowRight
                    size={16}
                    stroke={2.4}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ─────────── MOBILE RESPONSIVE CARD (< md) ─────────── */}
        <div
          className={`md:hidden animate-login-card w-full max-w-[440px] bg-white rounded-[28px] overflow-hidden border transition-shadow duration-700 ${
            isRegister
              ? "border-sky-900/10 shadow-[0_20px_50px_-14px_rgba(2,132,199,0.22)]"
              : "border-teal-900/10 shadow-[0_20px_50px_-14px_rgba(13,148,136,0.22)]"
          }`}
        >
          {/* Mobile Themed Header Banner (High-Contrast Dot Grid + Glow) */}
          <div className="relative overflow-hidden px-6 pt-7 pb-6 text-center text-white">
            {/* Teal Backdrop */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 bg-linear-to-br from-[#07443F] via-[#0D9488] to-[#0B6E66] transition-opacity duration-700 ${
                isRegister ? "opacity-0" : "opacity-100"
              }`}
            >
              <div className="absolute -top-12 -right-10 w-44 h-44 rounded-full bg-emerald-300/35 blur-2xl" />
              <div className="absolute inset-0 overlay-dots-teal" />
            </div>

            {/* Blue Backdrop */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 bg-linear-to-br from-[#0A2E5C] via-[#0284C7] to-[#1D4ED8] transition-opacity duration-700 ${
                isRegister ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className="absolute -top-12 -left-10 w-44 h-44 rounded-full bg-sky-300/35 blur-2xl" />
              <div className="absolute inset-0 overlay-dots-blue" />
            </div>

            <div className="relative z-10 flex flex-col items-center">
              <div className="inline-flex items-center gap-2 rounded-2xl bg-white/95 px-3.5 py-1.5 shadow-md mb-4">
                <img
                  src={isRegister ? "/IsyaratKu biru.png" : "/IsyaratKu.png"}
                  alt="IsyaratKu"
                  className="w-6 h-6 object-contain"
                />
                <span
                  className={`font-semibold text-sm tracking-tight ${
                    isRegister ? "text-[#0284C7]" : "text-teal-700"
                  }`}
                >
                  IsyaratKu
                </span>
              </div>

              <h1 className="text-2xl font-semibold tracking-tight">
                {isRegister ? "Buat Akun Baru" : "Selamat Datang Kembali"}
              </h1>
              <p className="text-xs text-white/85 mt-1 max-w-xs">
                {isRegister
                  ? "Daftar gratis untuk belajar SIBI & BISINDO."
                  : "Masuk untuk melanjutkan progres belajarmu."}
              </p>

              {/* Mobile Segmented Switcher */}
              <div className="mt-5 inline-flex rounded-full bg-black/20 p-1 backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => setMode("signin")}
                  className={`px-5 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ${
                    !isRegister
                      ? "bg-white text-teal-700 shadow-sm"
                      : "text-white/85 hover:text-white"
                  }`}
                >
                  Masuk
                </button>
                <button
                  type="button"
                  onClick={() => setMode("register")}
                  className={`px-5 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ${
                    isRegister
                      ? "bg-white text-[#0284C7] shadow-sm"
                      : "text-white/85 hover:text-white"
                  }`}
                >
                  Daftar
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Form Body */}
          <div className="p-6">
            {!isRegister ? (
              <form onSubmit={handleSignInSubmit} className="space-y-3.5">
                <div>
                  <label
                    htmlFor="m-signin-email"
                    className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5"
                  >
                    Email atau Username
                  </label>
                  <input
                    id="m-signin-email"
                    type="text"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-teal-600 focus:ring-3 focus:ring-teal-500/15 transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="m-signin-password"
                    className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="m-signin-password"
                      type={showLoginPw ? "text" : "password"}
                      autoComplete="current-password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Masukkan password"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/70 pl-4 pr-11 py-3 text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-teal-600 focus:ring-3 focus:ring-teal-500/15 transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPw((v) => !v)}
                      aria-label={
                        showLoginPw ? "Sembunyikan password" : "Lihat password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-teal-600 p-1"
                    >
                      {showLoginPw ? (
                        <IconEyeOff size={18} />
                      ) : (
                        <IconEye size={18} />
                      )}
                    </button>
                  </div>
                </div>

                <label className="flex items-center gap-2 text-xs text-gray-600 pt-0.5">
                  <input
                    type="checkbox"
                    checked={staySignedIn}
                    onChange={(e) => setStaySignedIn(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 accent-teal-600"
                  />
                  <span>Ingat saya</span>
                </label>

                <button
                  type="submit"
                  className="w-full rounded-full bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm py-3.5 shadow-md shadow-teal-600/25 transition"
                >
                  Masuk
                </button>

                <button
                  type="button"
                  onClick={() => router.push("/pilihbahasa")}
                  className="w-full flex items-center justify-center gap-2.5 rounded-full border border-gray-200 bg-white py-2.5 text-xs font-semibold text-gray-700 hover:bg-teal-50/50 transition"
                >
                  <GoogleIcon />
                  <span>Masuk dengan Google</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-3">
                <div>
                  <label
                    htmlFor="m-reg-name"
                    className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="m-reg-name"
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Nama lengkap kamu"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-[#0284C7] focus:ring-3 focus:ring-sky-500/15 transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="m-reg-email"
                    className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1"
                  >
                    Email
                  </label>
                  <input
                    id="m-reg-email"
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-[#0284C7] focus:ring-3 focus:ring-sky-500/15 transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="m-reg-password"
                    className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="m-reg-password"
                      type={showRegPw ? "text" : "password"}
                      autoComplete="new-password"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Minimal 6 karakter"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/70 pl-4 pr-11 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-[#0284C7] focus:ring-3 focus:ring-sky-500/15 transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegPw((v) => !v)}
                      aria-label={
                        showRegPw ? "Sembunyikan password" : "Lihat password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0284C7] p-1"
                    >
                      {showRegPw ? (
                        <IconEyeOff size={18} />
                      ) : (
                        <IconEye size={18} />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="m-reg-confirm"
                    className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1"
                  >
                    Konfirmasi Password
                  </label>
                  <input
                    id="m-reg-confirm"
                    type={showRegPw ? "text" : "password"}
                    autoComplete="new-password"
                    value={regConfirm}
                    onChange={(e) => setRegConfirm(e.target.value)}
                    placeholder="Ulangi password"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-[#0284C7] focus:ring-3 focus:ring-sky-500/15 transition"
                  />
                </div>

                {regError && (
                  <p className="text-xs font-medium text-red-500">{regError}</p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#0284C7] hover:bg-blue-700 text-white font-semibold text-sm py-3.5 shadow-md shadow-sky-600/25 transition"
                >
                  Daftar
                </button>

                <button
                  type="button"
                  onClick={() => router.push("/pilihbahasa")}
                  className="w-full flex items-center justify-center gap-2.5 rounded-full border border-gray-200 bg-white py-2.5 text-xs font-semibold text-gray-700 hover:bg-sky-50/50 transition"
                >
                  <GoogleIcon />
                  <span>Daftar dengan Google</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      {/* Subtle Footer */}
      <footer className="relative z-10 w-full max-w-[960px] mx-auto px-5 sm:px-8 pb-5 pt-2 flex items-center justify-between text-[11px] text-gray-400 font-medium">
        <span>© 2026 IsyaratKu</span>
        <span>v1.0 · BISINDO &amp; SIBI</span>
      </footer>
    </div>
  )
}

export default function SignInPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#EDF7F5] flex items-center justify-center">
          <div className="w-9 h-9 rounded-full border-2 border-teal-600 border-t-transparent animate-spin" />
        </div>
      }
    >
      <LoginPageContent />
    </Suspense>
  )
}

function GoogleIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 01-1.8 2.72v2.26h2.91c1.7-1.57 2.69-3.88 2.69-6.62z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.91-2.26c-.81.54-1.84.86-3.05.86-2.35 0-4.34-1.58-5.05-3.71H.96v2.33A8.997 8.997 0 009 18z"
      />
      <path
        fill="#FBBC05"
        d="M3.95 10.71A5.41 5.41 0 013.68 9c0-.59.1-1.17.27-1.71V4.96H.96A8.997 8.997 0 000 9c0 1.45.35 2.83.96 4.04l2.99-2.33z"
      />
      <path
        fill="#EA4335"
        d="M9 3.58c1.32 0 2.51.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A8.997 8.997 0 00.96 4.96l2.99 2.33C4.66 5.16 6.65 3.58 9 3.58z"
      />
    </svg>
  )
}
