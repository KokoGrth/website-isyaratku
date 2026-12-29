"use client"

import { CSSProperties, useEffect, useMemo, useState, useSyncExternalStore } from "react"
import Link from "next/link"
import {
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconChevronRight,
  IconClock,
  IconHandStop,
  IconInfoCircle,
  IconPlayerPauseFilled,
  IconPlayerPlayFilled,
  IconPlayerSkipBack,
  IconPlayerSkipForward,
  IconRepeat,
  IconTrophy,
  IconVideo,
} from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { LearningPath, PATH_THEMES } from "./path-theme"
import {
  PolaroidSignItem,
  getAlfabetItems,
  getAngkaItems,
} from "./alfabet-data"
import {
  getServerThemeMode,
  readStoredThemeMode,
  subscribeThemeMode,
} from "./profil-data"

interface VideoChapter {
  id: string
  timeLabel: string
  startSec: number
  endSec: number
  title: string
  subtitle: string
  items: PolaroidSignItem[]
}

const TOTAL_DURATION_SEC = 405 // 06:45

const stagger = (index: number): CSSProperties =>
  ({ "--stagger": index } as CSSProperties)

function formatSeconds(total: number): string {
  const clamped = Math.max(0, Math.min(TOTAL_DURATION_SEC, Math.floor(total)))
  const m = Math.floor(clamped / 60)
  const s = clamped % 60
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
}

export function AlfabetVideoView({ path }: { path: LearningPath }) {
  const theme = PATH_THEMES[path]
  const isSibi = path === "SIBI"

  const displayMode = useSyncExternalStore(
    subscribeThemeMode,
    readStoredThemeMode,
    getServerThemeMode
  )
  const isDark = displayMode === "dark"

  const chapters = useMemo<VideoChapter[]>(() => {
    const alfabet = getAlfabetItems(path)
    const angka = getAngkaItems(path)

    return [
      {
        id: "intro",
        timeLabel: "00:00",
        startSec: 0,
        endSec: 30,
        title: `Pengenalan ${theme.label}`,
        subtitle: "Posisi tangan, bahu & arah telapak",
        items: [],
      },
      {
        id: "alfabet-am",
        timeLabel: "00:30",
        startSec: 30,
        endSec: 135,
        title: "Alfabet (A - M)",
        subtitle: "13 huruf pertama",
        items: alfabet.slice(0, 13),
      },
      {
        id: "alfabet-nz",
        timeLabel: "02:15",
        startSec: 135,
        endSec: 240,
        title: "Alfabet (N - Z)",
        subtitle: "13 huruf lanjutan",
        items: alfabet.slice(13, 26),
      },
      {
        id: "angka-15",
        timeLabel: "04:00",
        startSec: 240,
        endSec: 330,
        title: "Angka (1 - 5)",
        subtitle: "5 angka satuan awal",
        items: angka.slice(0, 5),
      },
      {
        id: "angka-610",
        timeLabel: "05:30",
        startSec: 330,
        endSec: TOTAL_DURATION_SEC,
        title: "Angka (6 - 10)",
        subtitle: "5 angka satuan lanjutan",
        items: angka.slice(5, 10),
      },
    ]
  }, [path, theme.label])

  const [isPlaying, setIsPlaying] = useState(false)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [playbackSpeed, setPlaybackSpeed] = useState<"0.5x" | "1.0x">("1.0x")
  const [autoLoop, setAutoLoop] = useState(true)

  useEffect(() => {
    if (!isPlaying) return
    const tickMs = playbackSpeed === "0.5x" ? 2000 : 1000
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev + 1 >= TOTAL_DURATION_SEC) {
          if (autoLoop) return 0
          setIsPlaying(false)
          return TOTAL_DURATION_SEC
        }
        return prev + 1
      })
    }, tickMs)
    return () => window.clearInterval(timer)
  }, [isPlaying, playbackSpeed, autoLoop])

  const activeChapter = useMemo(() => {
    return (
      chapters.find(
        (ch, idx) =>
          elapsedSeconds >= ch.startSec &&
          (idx === chapters.length - 1
            ? elapsedSeconds <= ch.endSec
            : elapsedSeconds < ch.endSec)
      ) ?? chapters[0]
    )
  }, [chapters, elapsedSeconds])

  const activeSign = useMemo(() => {
    if (activeChapter.items.length === 0) return null
    const span = Math.max(1, activeChapter.endSec - activeChapter.startSec)
    const rel = Math.max(0, elapsedSeconds - activeChapter.startSec)
    const idx = Math.min(
      activeChapter.items.length - 1,
      Math.floor((rel / span) * activeChapter.items.length)
    )
    return activeChapter.items[idx]
  }, [activeChapter, elapsedSeconds])

  const progressPct = Math.round((elapsedSeconds / TOTAL_DURATION_SEC) * 100)

  const pathBadgeClass = isDark
    ? isSibi
      ? "bg-sky-500/16 text-sky-200 border border-sky-400/30"
      : "bg-teal-500/16 text-teal-200 border border-teal-400/30"
    : theme.softBadgeClass

  function handleJumpToChapter(chapter: VideoChapter) {
    setElapsedSeconds(chapter.startSec)
    setIsPlaying(true)
  }

  function handleJumpToSign(chapter: VideoChapter, signIndex: number) {
    if (chapter.items.length === 0) return
    const span = chapter.endSec - chapter.startSec
    const targetSec = Math.floor(
      chapter.startSec + (signIndex / chapter.items.length) * span
    )
    setElapsedSeconds(targetSec)
  }

  function handleStepTime(deltaSec: number) {
    setElapsedSeconds((prev) =>
      Math.max(0, Math.min(TOTAL_DURATION_SEC, prev + deltaSec))
    )
  }

  function handleTogglePlay() {
    if (elapsedSeconds >= TOTAL_DURATION_SEC) {
      setElapsedSeconds(0)
    }
    setIsPlaying((prev) => !prev)
  }

  return (
    <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-5">
      {/* ================================================================
          HEADER & BREADCRUMB
         ================================================================ */}
      <header
        style={stagger(0)}
        className="isyarat-card-enter flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-[var(--border)]"
      >
        <div className="flex flex-col gap-1.5">
          <nav
            aria-label="Breadcrumb video alfabet"
            className="flex items-center gap-1.5 text-xs font-semibold text-[var(--muted-foreground)]"
          >
            <Link
              href={`/${path}/alfabet`}
              className="hover:text-[var(--primary)] transition-colors"
            >
              Alfabet & Angka {theme.label}
            </Link>
            <IconChevronRight size={14} className="opacity-60" aria-hidden="true" />
            <span className="text-[var(--foreground)] font-bold">Video Lengkap</span>
          </nav>

          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--foreground)]">
            Panduan Video Utama: Kompilasi Alfabet & Angka 1 sampai 10
          </h1>
          <p className="text-xs sm:text-sm text-[var(--muted-foreground)]">
            Peragaan menyeluruh 26 huruf dan 10 angka jalur {theme.label} dalam satu alur latihan interaktif.
          </p>
        </div>

        <Button
          variant="outline"
          size="lg"
          nativeButton={false}
          className="h-10 px-4 rounded-xl font-bold w-fit border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--muted)] shrink-0"
          render={<Link href={`/${path}/alfabet`} />}
        >
          <IconArrowLeft data-icon="inline-start" aria-hidden="true" />
          <span>Kembali ke Alfabet</span>
        </Button>
      </header>

      {/* ================================================================
          MAIN 2-COLUMN WORKSPACE
          LEFT: Interactive Cinema Video Stage + Synced Sign Guide
          RIGHT: Lompat ke Bagian (Timestamps) + Tips Belajar Efektif
         ================================================================ */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.55fr)_340px] xl:grid-cols-[minmax(0,1.62fr)_360px] gap-5 items-start">
        {/* LEFT COLUMN */}
        <div className="flex flex-col gap-5 min-w-0">
          {/* CARD 1: INTERACTIVE VIDEO STAGE */}
          <Card
            style={stagger(1)}
            className="isyarat-card-enter skeuo-card border-0 ring-0 rounded-[24px] py-0 gap-0 overflow-hidden"
          >
            <CardHeader className="px-5 pt-5 pb-3.5 flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <CardTitle className="text-base font-extrabold text-[var(--foreground)] flex items-center gap-2">
                  <IconVideo size={18} className={theme.accentTextClass} aria-hidden="true" />
                  <span>Kompilasi Isyarat {theme.label}: Alfabet & Angka</span>
                </CardTitle>
                <CardDescription className="text-xs text-[var(--muted-foreground)] mt-0.5">
                  Gunakan kecepatan 0.5x saat baru memulai hafalan untuk mengamati detail transisi jari.
                </CardDescription>
              </div>
              <CardAction>
                <Badge
                  variant="outline"
                  className={cn("text-xs font-extrabold px-2.5 py-0.5 tabular-nums", pathBadgeClass)}
                >
                  06:45 · 36 Isyarat
                </Badge>
              </CardAction>
            </CardHeader>

            <CardContent className="px-4 sm:px-5 pb-5 flex flex-col gap-4">
              {/* Interactive Video Player Frame */}
              <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-video border border-black/20 flex flex-col justify-between shadow-lg">
                {/* Pure Path Ambient Backdrop */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-50",
                    theme.heroGradient
                  )}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.14),transparent_62%)]"
                />

                {/* Top Player Bar: Status + Speed Toggle + Loop Toggle */}
                <div className="relative z-10 p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-black/55 backdrop-blur-xs text-white text-xs font-bold">
                    <span
                      className={cn(
                        "size-2 rounded-full",
                        isPlaying ? "bg-emerald-400" : "bg-white/60"
                      )}
                      aria-hidden="true"
                    />
                    <span>
                      {isPlaying ? "Sedang Diputar" : "Siap Diputar"} · {activeChapter.title}
                    </span>
                  </span>

                  <div className="flex items-center gap-2">
                    <ToggleGroup
                      value={[playbackSpeed]}
                      onValueChange={(values) => {
                        const next = values[0] as "0.5x" | "1.0x" | undefined
                        if (next) setPlaybackSpeed(next)
                      }}
                      variant="outline"
                      size="sm"
                      className="bg-black/55 backdrop-blur-xs p-0.5 rounded-lg border border-white/15"
                      aria-label="Kecepatan putar video"
                    >
                      <ToggleGroupItem
                        value="0.5x"
                        className="h-7 px-2.5 text-[11px] font-extrabold text-white/75 border-0 rounded-md hover:text-white aria-pressed:bg-white aria-pressed:text-slate-900"
                      >
                        0.5x
                      </ToggleGroupItem>
                      <ToggleGroupItem
                        value="1.0x"
                        className="h-7 px-2.5 text-[11px] font-extrabold text-white/75 border-0 rounded-md hover:text-white aria-pressed:bg-white aria-pressed:text-slate-900"
                      >
                        1.0x
                      </ToggleGroupItem>
                    </ToggleGroup>

                    <button
                      type="button"
                      onClick={() => setAutoLoop((v) => !v)}
                      aria-pressed={autoLoop}
                      aria-label="Putar ulang otomatis video"
                      className={cn(
                        "h-8 px-2.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
                        autoLoop
                          ? "bg-white text-slate-900 border-white"
                          : "bg-black/55 text-white/80 border-white/15 hover:text-white"
                      )}
                    >
                      <IconRepeat size={14} aria-hidden="true" />
                      <span className="hidden sm:inline">Ulang</span>
                    </button>
                  </div>
                </div>

                {/* Center Stage: Live Active Sign Preview + Transport Controls */}
                <div className="relative z-10 px-4 flex flex-col items-center justify-center text-center gap-3 my-auto">
                  {activeSign ? (
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="flex items-center gap-3">
                        <span className="px-4 py-1.5 rounded-2xl bg-white/16 backdrop-blur-xs border border-white/25 text-white text-3xl sm:text-4xl font-extrabold tracking-tight leading-none tabular-nums">
                          {activeSign.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-4xl sm:text-5xl leading-none drop-shadow-sm"
                        >
                          {activeSign.emoji}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-white/95 max-w-md line-clamp-1">
                        {activeSign.sublabel}: {activeSign.steps[0]}
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="size-14 rounded-2xl bg-white/16 backdrop-blur-xs border border-white/25 flex items-center justify-center text-white">
                        <IconHandStop size={28} stroke={1.8} aria-hidden="true" />
                      </div>
                      <p className="text-sm sm:text-base font-extrabold text-white">
                        Pengenalan Isyarat {theme.label}
                      </p>
                      <p className="text-xs text-white/80 max-w-md">
                        Posisikan tangan setinggi bahu dengan arah telapak yang jelas sebelum memulai huruf A.
                      </p>
                    </div>
                  )}

                  {/* Transport Buttons: -10s | Play/Pause | +10s */}
                  <div className="flex items-center gap-3 mt-1">
                    <button
                      type="button"
                      onClick={() => handleStepTime(-10)}
                      aria-label="Mundur 10 detik"
                      className="size-10 rounded-full bg-black/50 hover:bg-black/70 border border-white/15 text-white flex items-center justify-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <IconPlayerSkipBack size={18} aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      aria-label={isPlaying ? "Jeda video panduan" : "Putar video panduan"}
                      className={cn(
                        "size-14 sm:size-15 rounded-full flex items-center justify-center shadow-xl transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
                        theme.primaryBtnClass
                      )}
                    >
                      {isPlaying ? (
                        <IconPlayerPauseFilled size={24} aria-hidden="true" />
                      ) : (
                        <IconPlayerPlayFilled size={24} className="ml-0.5" aria-hidden="true" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleStepTime(10)}
                      aria-label="Maju 10 detik"
                      className="size-10 rounded-full bg-black/50 hover:bg-black/70 border border-white/15 text-white flex items-center justify-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <IconPlayerSkipForward size={18} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Bottom Timeline Scrubber with Chapter Tick Markers */}
                <div className="relative z-10 px-4 pb-3.5 pt-2 bg-gradient-to-t from-black/70 via-black/35 to-transparent flex flex-col gap-1.5">
                  <div className="relative flex items-center">
                    <label htmlFor="alfabet-video-scrubber" className="sr-only">
                      Posisi waktu video kompilasi alfabet dan angka
                    </label>
                    <input
                      id="alfabet-video-scrubber"
                      type="range"
                      min={0}
                      max={TOTAL_DURATION_SEC}
                      value={elapsedSeconds}
                      onChange={(e) => setElapsedSeconds(Number(e.target.value))}
                      className="w-full accent-white h-1.5 cursor-pointer relative z-10"
                    />
                    {/* Chapter tick dots */}
                    {chapters.slice(1).map((ch) => (
                      <span
                        key={ch.id}
                        aria-hidden="true"
                        style={{ left: `${(ch.startSec / TOTAL_DURATION_SEC) * 100}%` }}
                        className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 size-2 rounded-full bg-white/80"
                      />
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-white/90">
                    <span className="tabular-nums">
                      {formatSeconds(elapsedSeconds)} / {formatSeconds(TOTAL_DURATION_SEC)}
                    </span>
                    <span className="tabular-nums text-white/80">
                      Kecepatan {playbackSpeed} · {progressPct}%
                    </span>
                  </div>
                </div>
              </div>

              {/* SYNCED ACTIVE CHARACTER / CHAPTER GUIDE PANEL */}
              <div className="skeuo-inset rounded-2xl p-4 sm:p-5 flex flex-col gap-4">
                {activeSign ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <Badge
                          variant="outline"
                          className={cn("text-xs font-extrabold px-2.5 py-0.5", pathBadgeClass)}
                        >
                          {activeChapter.title}
                        </Badge>
                        <h2 className="text-base font-extrabold text-[var(--foreground)]">
                          Panduan Gerakan: {activeSign.sublabel}
                        </h2>
                      </div>
                      <span className="text-xs font-semibold text-[var(--muted-foreground)]">
                        Pilih karakter untuk lompat langsung
                      </span>
                    </div>

                    {/* Quick Jump Character Chips inside Current Chapter */}
                    <div className="flex flex-wrap gap-1.5">
                      {activeChapter.items.map((sign, idx) => {
                        const isCurrent = sign.id === activeSign.id
                        return (
                          <button
                            key={sign.id}
                            type="button"
                            onClick={() => handleJumpToSign(activeChapter, idx)}
                            aria-pressed={isCurrent}
                            className={cn(
                              "min-w-9 h-9 px-2.5 rounded-xl text-xs font-extrabold tabular-nums border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",
                              isCurrent
                                ? "bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)] shadow-xs"
                                : "bg-[var(--card)] text-[var(--foreground)] border-[var(--border)] hover:bg-[var(--muted)]"
                            )}
                          >
                            {sign.label}
                          </button>
                        )
                      })}
                    </div>

                    <Separator className="bg-[var(--border)]" />

                    {/* 3-Step Movement Guide for Active Sign */}
                    <ol className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {activeSign.steps.map((step, stepIdx) => (
                        <li
                          key={stepIdx}
                          className="rounded-xl bg-[var(--card)] border border-[var(--border)] p-3 flex flex-col gap-1.5"
                        >
                          <span
                            className={cn(
                              "inline-flex items-center justify-center size-6 rounded-lg text-[11px] font-extrabold tabular-nums",
                              pathBadgeClass
                            )}
                          >
                            {stepIdx + 1}
                          </span>
                          <p className="text-xs text-[var(--foreground)]/85 leading-relaxed font-medium">
                            {step}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div
                        className={cn(
                          "size-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5",
                          pathBadgeClass
                        )}
                      >
                        <IconInfoCircle size={20} aria-hidden="true" />
                      </div>
                      <div>
                        <h2 className="text-sm sm:text-base font-extrabold text-[var(--foreground)]">
                          Tentang Video Panduan Utama {theme.label}
                        </h2>
                        <p className="text-xs sm:text-[13px] text-[var(--muted-foreground)] leading-relaxed mt-1">
                          Halaman ini menyajikan peragaan alfabet A sampai Z dan angka 1 sampai 10 secara mengalir agar kamu mudah melihat transisi antar bentuk jari. Aktifkan kecepatan{" "}
                          <strong className={cn("font-extrabold", theme.accentTextClass)}>
                            0.5x
                          </strong>{" "}
                          saat baru mulai menghafal.
                        </p>
                      </div>
                    </div>

                    <Button
                      size="sm"
                      onClick={() => handleJumpToChapter(chapters[1])}
                      className={cn("h-9 px-4 rounded-xl font-extrabold shrink-0", theme.primaryBtnClass)}
                    >
                      <span>Mulai Huruf A</span>
                      <IconArrowRight data-icon="inline-end" aria-hidden="true" />
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* ================================================================
            RIGHT COLUMN: TIMESTAMPS + TIPS BELAJAR EFEKTIF
           ================================================================ */}
        <aside className="flex flex-col gap-5 min-w-0">
          {/* CARD 1: LOMPAT KE BAGIAN (INTERACTIVE TIMESTAMPS) */}
          <Card
            style={stagger(2)}
            className="isyarat-card-enter skeuo-card border-0 ring-0 rounded-[24px] py-0 gap-0 overflow-hidden"
          >
            <CardHeader className="px-5 pt-5 pb-3">
              <CardTitle className="text-base font-extrabold text-[var(--foreground)] flex items-center gap-2">
                <IconClock size={18} className={theme.accentTextClass} aria-hidden="true" />
                <span>Lompat ke Bagian</span>
              </CardTitle>
              <CardDescription className="text-xs text-[var(--muted-foreground)]">
                Klik bagian mana saja untuk langsung berpindah ke segmen video.
              </CardDescription>
            </CardHeader>

            <CardContent className="px-4 pb-4 flex flex-col gap-2">
              {chapters.map((chapter) => {
                const isCurrent = chapter.id === activeChapter.id
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => handleJumpToChapter(chapter)}
                    aria-current={isCurrent ? "true" : undefined}
                    className={cn(
                      "w-full flex items-center justify-between gap-3 p-3 rounded-2xl border text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",
                      isCurrent
                        ? "bg-[var(--primary)]/12 border-[var(--primary)]/40 shadow-2xs"
                        : "bg-[var(--card)]/80 border-[var(--border)] hover:bg-[var(--muted)]"
                    )}
                  >
                    <div className="min-w-0">
                      <p
                        className={cn(
                          "text-xs sm:text-[13px] font-extrabold leading-snug truncate",
                          isCurrent ? theme.accentTextClass : "text-[var(--foreground)]"
                        )}
                      >
                        {chapter.title}
                      </p>
                      <p className="text-[11px] font-medium text-[var(--muted-foreground)] truncate mt-0.5">
                        {chapter.subtitle}
                      </p>
                    </div>

                    <span
                      className={cn(
                        "shrink-0 font-mono text-[11px] font-extrabold px-2.5 py-1 rounded-lg tabular-nums transition",
                        isCurrent
                          ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                          : "bg-[var(--muted)] text-[var(--muted-foreground)]"
                      )}
                    >
                      {chapter.timeLabel}
                    </span>
                  </button>
                )
              })}
            </CardContent>
          </Card>

          {/* CARD 2: TIPS BELAJAR EFEKTIF (FOCAL PURE PATH GRADIENT CARD) */}
          <section
            aria-label="Tips belajar efektif"
            style={stagger(3)}
            className={cn(
              "isyarat-card-enter rounded-[24px] bg-gradient-to-br p-5 text-white shadow-lg flex flex-col gap-4",
              theme.darkCardGradient
            )}
          >
            <div className="flex items-center gap-2.5">
              <span className="size-9 rounded-xl bg-white/18 border border-white/25 flex items-center justify-center shrink-0">
                <IconHandStop size={19} aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-base font-extrabold text-white leading-tight">
                  Tips Belajar Efektif
                </h2>
                <p className="text-[11px] font-semibold text-white/80">
                  Panduan latihan harian jalur {theme.label}
                </p>
              </div>
            </div>

            <ul className="flex flex-col gap-2.5 text-xs text-white/90 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <IconCheck size={15} stroke={2.6} className="shrink-0 mt-0.5 text-white" aria-hidden="true" />
                <span>
                  Gunakan tangan dominan (kanan atau kiri) secara konsisten sepanjang latihan agar posisi jari cepat terbiasa.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <IconCheck size={15} stroke={2.6} className="shrink-0 mt-0.5 text-white" aria-hidden="true" />
                <span>
                  Perhatikan arah telapak tangan dan ekspresi wajah karena keduanya memengaruhi kejelasan makna dalam {theme.label}.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <IconCheck size={15} stroke={2.6} className="shrink-0 mt-0.5 text-white" aria-hidden="true" />
                <span>
                  Ulangi sesi singkat minimal 3 kali sehari untuk membangun ingatan otot jari secara alami.
                </span>
              </li>
            </ul>

            <Button
              size="lg"
              nativeButton={false}
              className="w-full h-10 rounded-xl bg-white text-slate-900 hover:bg-white/92 font-extrabold shadow-sm"
              render={<Link href={`/${path}/quiz`} />}
            >
              <IconTrophy data-icon="inline-start" aria-hidden="true" />
              <span>Uji Pemahaman di Quiz</span>
            </Button>
          </section>
        </aside>
      </div>
    </div>
  )
}
