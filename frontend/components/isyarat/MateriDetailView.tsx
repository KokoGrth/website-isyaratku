"use client"

import { CSSProperties, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { useParams, useRouter, useSearchParams } from "next/navigation"
import {
  IconArrowLeft,
  IconChevronRight,
  IconPlayerPlayFilled,
  IconPlayerPauseFilled,
  IconCheck,
  IconVolume,
  IconBook2,
  IconClock,
  IconTrophy,
  IconInfoCircle,
} from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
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
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  LearningPath,
  PATH_THEMES,
  getModulesForPath,
  recordWatchedVideo,
} from "./path-theme"

function parseDurationToSeconds(label: string): number {
  const parts = label.split(":").map(Number)
  if (parts.length !== 2 || parts.some(Number.isNaN)) return 240
  return parts[0] * 60 + parts[1]
}

function formatSeconds(total: number): string {
  const clamped = Math.max(0, Math.floor(total))
  const m = Math.floor(clamped / 60)
  const s = clamped % 60
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
}

const stagger = (index: number): CSSProperties =>
  ({ "--stagger": index } as CSSProperties)

export function MateriDetailView({ path }: { path: LearningPath }) {
  const router = useRouter()
  const params = useParams<{ modulId?: string }>()
  const searchParams = useSearchParams()
  const theme = PATH_THEMES[path]
  const modules = useMemo(() => getModulesForPath(path), [path])

  const parsedId = Number(params?.modulId)
  const currentModule =
    modules.find((m) => m.id === parsedId) ?? modules[0]

  const initialSesiParam = Number(searchParams.get("sesi"))
  const initialSessionId =
    currentModule.sesi.find((s) => s.id === initialSesiParam)?.id ??
    currentModule.sesi[0].id

  const [activeSessionId, setActiveSessionId] = useState<number>(initialSessionId)
  const [completedSessions, setCompletedSessions] = useState<Record<number, boolean>>(
    () => {
      const map: Record<number, boolean> = {}
      for (const s of currentModule.sesi) {
        map[s.id] = s.selesaiDefault
      }
      return map
    }
  )

  const activeSession =
    currentModule.sesi.find((s) => s.id === activeSessionId) ??
    currentModule.sesi[0]

  const totalSeconds = parseDurationToSeconds(activeSession.durasi)
  const [isPlaying, setIsPlaying] = useState(false)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [playbackRate, setPlaybackRate] = useState<0.75 | 1>(1)
  const [selectedVocabId, setSelectedVocabId] = useState<string>(
    activeSession.kosakata[0]?.id ?? ""
  )

  useEffect(() => {
    setIsPlaying(false)
    setElapsedSeconds(0)
    setSelectedVocabId(activeSession.kosakata[0]?.id ?? "")
  }, [activeSession.id, activeSession.kosakata])

  useEffect(() => {
    if (!isPlaying) return
    const intervalMs = playbackRate === 0.75 ? 1333 : 1000
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev + 1 >= totalSeconds) {
          setIsPlaying(false)
          setCompletedSessions((done) => ({ ...done, [activeSession.id]: true }))
          return totalSeconds
        }
        return prev + 1
      })
    }, intervalMs)
    return () => window.clearInterval(timer)
  }, [isPlaying, playbackRate, totalSeconds, activeSession.id])

  const completedCount = currentModule.sesi.filter(
    (s) => completedSessions[s.id]
  ).length
  const progressPercent = Math.round(
    (completedCount / Math.max(currentModule.sesi.length, 1)) * 100
  )

  const selectedVocab =
    activeSession.kosakata.find((v) => v.id === selectedVocabId) ??
    activeSession.kosakata[0]

  function handleTogglePlay() {
    const nextPlaying = !isPlaying
    setIsPlaying(nextPlaying)
    if (nextPlaying) {
      recordWatchedVideo({
        path,
        moduleId: currentModule.id,
        sessionId: activeSession.id,
        moduleTitle: currentModule.title,
        sessionTitle: activeSession.judul,
        thumbnail: currentModule.thumbnail,
        durationLabel: activeSession.durasi,
        watchedAt: new Date().toISOString(),
        progressPercent: Math.max(progressPercent, 25),
      })
    }
  }

  function handleToggleSessionDone(sessionId: number) {
    setCompletedSessions((prev) => ({
      ...prev,
      [sessionId]: !prev[sessionId],
    }))
  }

  const videoProgress =
    totalSeconds > 0 ? Math.min(100, Math.round((elapsedSeconds / totalSeconds) * 100)) : 0

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
      {/* CLEAN HEADER (TANPA "+ New Card") */}
      <div
        style={stagger(0)}
        className="isyarat-card-enter flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--border)]"
      >
        <div className="flex flex-col gap-1.5">
          <nav
            aria-label="Breadcrumb materi"
            className="flex items-center gap-1.5 text-xs font-semibold text-[var(--muted-foreground)]"
          >
            <Link href={`/${path}/materi`} className="hover:text-[var(--primary)] transition-colors">
              Materi {theme.label}
            </Link>
            <IconChevronRight size={14} className="opacity-50" aria-hidden="true" />
            <span className="text-[var(--foreground)] font-bold">{currentModule.title}</span>
          </nav>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--foreground)]">
            {currentModule.title}: Sesi {activeSession.id}
          </h1>
          <p className="text-sm text-[var(--muted-foreground)]">
            {activeSession.judul} · Durasi {activeSession.durasi}
          </p>
        </div>

        <Button
          variant="outline"
          size="lg"
          nativeButton={false}
          className="h-11 px-4 rounded-xl font-bold w-fit bg-white/85 hover:bg-white"
          render={<Link href={`/${path}/materi`} />}
        >
          <IconArrowLeft data-icon="inline-start" aria-hidden="true" />
          <span>Kembali ke Materi</span>
        </Button>
      </div>

      {/* MAIN 2-COLUMN "MANAGE" LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.48fr_1fr] gap-5 items-start">
        {/* LEFT COLUMN */}
        <div className="flex flex-col gap-5 min-w-0">
          {/* 1. VIDEO MATERI CARD */}
          <Card
            style={stagger(1)}
            className="isyarat-card-enter skeuo-card rounded-[22px] ring-0 py-0 overflow-hidden"
          >
            <CardHeader className="p-5 pb-3">
              <CardTitle className="text-base font-extrabold text-[var(--foreground)]">
                Video Materi
              </CardTitle>
              <CardDescription className="text-xs text-[var(--muted-foreground)]">
                Sesi {activeSession.id}: {activeSession.judul}
              </CardDescription>
              <CardAction>
                <Badge variant="outline" className={cn("font-bold", theme.warmBadgeClass)}>
                  {theme.label} · {activeSession.durasi}
                </Badge>
              </CardAction>
            </CardHeader>

            <CardContent
              key={activeSession.id}
              className="isyarat-panel-enter p-5 pt-2 flex flex-col gap-4"
            >
              {/* Interactive 16:9 Learning Video Frame */}
              <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-video border border-black/15 flex flex-col justify-between">
                <img
                  src={currentModule.thumbnail}
                  alt={`Pratinjau video ${activeSession.judul}`}
                  width={800}
                  height={450}
                  fetchPriority="high"
                  className={cn(
                    "absolute inset-0 size-full object-cover transition-all duration-500",
                    isPlaying ? "opacity-45 scale-[1.02]" : "opacity-60"
                  )}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/25"
                  aria-hidden="true"
                />

                {/* Top Player Status */}
                <div className="relative z-10 p-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-black/55 backdrop-blur-xs text-white text-xs font-bold">
                    <span
                      className={cn(
                        "size-2 rounded-full",
                        isPlaying ? "bg-emerald-400" : "bg-white/60"
                      )}
                      aria-hidden="true"
                    />
                    <span>{isPlaying ? "Sedang Diputar" : "Siap Diputar"}</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => setPlaybackRate((r) => (r === 1 ? 0.75 : 1))}
                    className="h-9 px-3 rounded-lg bg-black/55 hover:bg-black/75 text-white text-xs font-bold transition"
                    aria-label="Ubah kecepatan putar video"
                  >
                    Kecepatan {playbackRate}x
                  </button>
                </div>

                {/* Center Play/Pause Trigger in Warm Secondary Color */}
                <div className="relative z-10 flex flex-col items-center justify-center gap-2 px-4 text-center">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label={isPlaying ? "Jeda video materi" : "Putar video materi"}
                    className={cn(
                      "size-16 rounded-full flex items-center justify-center shadow-xl transition-transform hover:scale-105",
                      theme.warmBtnClass
                    )}
                  >
                    {isPlaying ? (
                      <IconPlayerPauseFilled size={26} aria-hidden="true" />
                    ) : (
                      <IconPlayerPlayFilled size={26} className="ml-0.5" aria-hidden="true" />
                    )}
                  </button>
                  {selectedVocab && (
                    <p className="text-xs sm:text-sm font-bold text-white bg-black/55 px-3.5 py-1 rounded-full">
                      Fokus Gerakan: {selectedVocab.kata}
                    </p>
                  )}
                </div>

                {/* Bottom Scrubber & Timer Controls */}
                <div className="relative z-10 px-4 pb-3.5 pt-2 flex flex-col gap-2">
                  <label htmlFor="video-scrubber" className="sr-only">
                    Posisi durasi video
                  </label>
                  <input
                    id="video-scrubber"
                    type="range"
                    min={0}
                    max={totalSeconds}
                    value={elapsedSeconds}
                    onChange={(e) => setElapsedSeconds(Number(e.target.value))}
                    className="w-full accent-white h-1.5 cursor-pointer"
                  />
                  <div className="flex items-center justify-between text-xs font-semibold text-white/90">
                    <span className="tabular-nums">
                      {formatSeconds(elapsedSeconds)} / {activeSession.durasi}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <IconVolume size={15} aria-hidden="true" />
                      <span>{videoProgress}%</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Session Description & Path-Matched Expression Tip */}
              <div className="flex flex-col gap-3">
                <p className="text-sm text-[var(--foreground)]/85 leading-relaxed">
                  {activeSession.ringkasan}
                </p>

                <div className="skeuo-warm-inset rounded-xl p-3.5 flex items-start gap-2.5">
                  <IconInfoCircle
                    size={18}
                    className={cn("shrink-0 mt-0.5", theme.warmTextClass)}
                    aria-hidden="true"
                  />
                  <div className="text-xs leading-relaxed">
                    <p className="font-extrabold text-[var(--foreground)]">
                      Tips Ekspresi {theme.label}
                    </p>
                    <p className="mt-0.5 text-[var(--contra-ink)]">
                      {activeSession.tipsEkspresi}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 2. DAFTAR KOSAKATA — 4 SQUARE CARDS */}
          <Card
            style={stagger(3)}
            className="isyarat-card-enter skeuo-card rounded-[22px] ring-0 py-0 overflow-hidden"
          >
            <CardHeader className="p-5 pb-3">
              <CardTitle className="text-base font-extrabold text-[var(--foreground)]">
                Daftar Kosakata
              </CardTitle>
              <CardDescription className="text-xs text-[var(--muted-foreground)]">
                Pilih salah satu kartu kosakata untuk melihat petunjuk gerakannya
              </CardDescription>
            </CardHeader>

            <CardContent
              key={activeSession.id}
              className="p-5 pt-2 flex flex-col gap-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {activeSession.kosakata.slice(0, 4).map((item, idx) => {
                  const isSelected = selectedVocab?.id === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedVocabId(item.id)}
                      aria-pressed={isSelected}
                      style={stagger(idx)}
                      className={cn(
                        "isyarat-card-enter aspect-square rounded-2xl border p-3.5 flex flex-col justify-between text-left transition-all",
                        isSelected
                          ? "skeuo-warm-inset border-[var(--contra-solid)] shadow-sm -translate-y-0.5"
                          : "skeuo-inset hover:bg-white hover:border-[var(--primary)]/35"
                      )}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={cn(
                            "size-8 rounded-lg flex items-center justify-center text-xs font-extrabold",
                            isSelected
                              ? theme.warmBtnClass
                              : "bg-white border border-[var(--border)] text-[var(--foreground)]"
                          )}
                        >
                          0{idx + 1}
                        </span>
                        <span className="text-[11px] font-semibold text-[var(--muted-foreground)] tabular-nums">
                          {item.durasi}
                        </span>
                      </div>

                      <div>
                        <p className="text-[11px] font-semibold text-[var(--muted-foreground)]">
                          {item.kategori}
                        </p>
                        <p className="text-sm font-extrabold text-[var(--foreground)] mt-0.5 leading-snug">
                          {item.kata}
                        </p>
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Selected Vocabulary Gesture Detail Box */}
              {selectedVocab && (
                <div
                  key={selectedVocab.id}
                  className="isyarat-panel-enter skeuo-inset rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={cn(
                        "size-10 rounded-xl flex items-center justify-center shrink-0",
                        theme.softBadgeClass
                      )}
                    >
                      <IconBook2 size={19} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-[var(--foreground)]">
                        Panduan Gerak: {selectedVocab.kata}
                      </p>
                      <p className="text-xs text-[var(--muted-foreground)] mt-0.5 leading-relaxed">
                        {selectedVocab.petunjuk}
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline" className={cn("w-fit shrink-0 text-xs font-bold", theme.warmBadgeClass)}>
                    {selectedVocab.kategori}
                  </Badge>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* RIGHT COLUMN: Playlist Sesi Materi + Progres Sesi + Kuis Popup */}
        <div className="flex flex-col gap-5 min-w-0">
          {/* 3. PLAYLIST SESI MATERI */}
          <Card
            style={stagger(2)}
            className="isyarat-card-enter skeuo-card rounded-[22px] ring-0 py-0 overflow-hidden"
          >
            <CardHeader className="p-5 pb-3 border-b border-[var(--border)]">
              <CardTitle className="text-base font-extrabold text-[var(--foreground)]">
                Playlist Sesi Materi
              </CardTitle>
              <CardDescription className="text-xs text-[var(--muted-foreground)]">
                {currentModule.sesi.length} sesi dalam modul {currentModule.title}
              </CardDescription>
            </CardHeader>

            <CardContent className="p-4 flex flex-col gap-2">
              {currentModule.sesi.map((sesi) => {
                const isActive = sesi.id === activeSession.id
                const isDone = Boolean(completedSessions[sesi.id])

                return (
                  <button
                    key={sesi.id}
                    type="button"
                    onClick={() => setActiveSessionId(sesi.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "w-full rounded-xl p-3.5 border text-left flex items-center gap-3 transition",
                      isActive
                        ? "bg-[var(--primary)] text-white border-transparent shadow-sm"
                        : "skeuo-inset hover:bg-white text-[var(--foreground)]"
                    )}
                  >
                    <span
                      className={cn(
                        "size-8 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0",
                        isActive
                          ? "bg-white/20 text-white"
                          : isDone
                            ? theme.warmBadgeClass
                            : "bg-white border border-[var(--border)] text-[var(--foreground)]"
                      )}
                    >
                      {isDone && !isActive ? (
                        <IconCheck size={15} aria-hidden="true" />
                      ) : (
                        sesi.id
                      )}
                    </span>

                    <div className="flex-1 min-w-0">
                      <p
                        className={cn(
                          "text-sm font-extrabold truncate",
                          isActive ? "text-white" : "text-[var(--foreground)]"
                        )}
                      >
                        {sesi.judul}
                      </p>
                      <p
                        className={cn(
                          "text-[11px] font-semibold mt-0.5 inline-flex items-center gap-1",
                          isActive ? "text-white/80" : "text-[var(--muted-foreground)]"
                        )}
                      >
                        <IconClock size={12} aria-hidden="true" />
                        <span>{sesi.durasi}</span>
                        {isDone && <span>· Selesai</span>}
                      </p>
                    </div>

                    {isActive && (
                      <IconPlayerPlayFilled size={15} className="shrink-0" aria-hidden="true" />
                    )}
                  </button>
                )
              })}
            </CardContent>
          </Card>

          {/* 4. PROGRES SESI + TOMBOL KE KUIS (WARM SECONDARY CTA + ALERTDIALOG) */}
          <Card
            style={stagger(4)}
            className="isyarat-card-enter skeuo-card rounded-[22px] ring-0 py-0 overflow-hidden"
          >
            <CardHeader className="p-5 pb-3">
              <CardTitle className="text-base font-extrabold text-[var(--foreground)]">
                Progres Sesi
              </CardTitle>
              <CardDescription className="text-xs text-[var(--muted-foreground)]">
                Pantau penyelesaian sesi pada modul ini sebelum lanjut ke kuis
              </CardDescription>
            </CardHeader>

            <CardContent className="p-5 pt-2 flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-sm font-bold">
                  <span className="text-[var(--foreground)]">
                    {completedCount} dari {currentModule.sesi.length} sesi selesai
                  </span>
                  <span className={cn("font-extrabold tabular-nums", theme.accentTextClass)}>
                    {progressPercent}%
                  </span>
                </div>
                <Progress value={progressPercent} />
              </div>

              <Button
                variant="outline"
                size="lg"
                className="w-full h-11 rounded-xl font-bold"
                onClick={() => handleToggleSessionDone(activeSession.id)}
              >
                <IconCheck data-icon="inline-start" aria-hidden="true" />
                <span>
                  {completedSessions[activeSession.id]
                    ? "Sesi Ini Sudah Selesai"
                    : "Tandai Sesi Ini Selesai"}
                </span>
              </Button>

              <Separator />

              {/* Tombol Pergi ke Kuis + AlertDialog Konfirmasi */}
              <div className="flex flex-col gap-2.5">
                <AlertDialog>
                  <AlertDialogTrigger
                    render={
                      <Button
                        size="lg"
                        className={cn(
                          "w-full h-12 rounded-xl font-extrabold text-sm shadow-sm",
                          theme.warmBtnClass
                        )}
                      />
                    }
                  >
                    <IconTrophy data-icon="inline-start" aria-hidden="true" />
                    <span>Lanjut ke Kuis {theme.label}</span>
                  </AlertDialogTrigger>

                  <AlertDialogContent
                    className={cn(
                      theme.themeClass,
                      "rounded-2xl bg-[var(--popover)] text-[var(--popover-foreground)] border border-[var(--border)] ring-0 shadow-2xl"
                    )}
                  >
                    <AlertDialogHeader>
                      <AlertDialogTitle className="text-base font-extrabold">
                        Kamu ingin lanjut ke kuis?
                      </AlertDialogTitle>
                      <AlertDialogDescription className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                        Pastikan kamu sudah memahami video dan 4 kosakata pada modul{" "}
                        <strong className="text-[var(--foreground)]">{currentModule.title}</strong>{" "}
                        sebelum menguji kemampuanmu di halaman kuis {theme.label}.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel className="h-10 rounded-xl font-bold">
                        Nanti Dulu
                      </AlertDialogCancel>
                      <AlertDialogAction
                        className={cn("h-10 rounded-xl font-extrabold", theme.warmBtnClass)}
                        onClick={() => router.push(`/${path}/quiz`)}
                      >
                        Ya, Mulai Kuis
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>

                <p className="text-xs text-[var(--muted-foreground)] text-center leading-relaxed">
                  Sudah paham kosakata di atas? Uji kemampuanmu lewat kuis interaktif.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
