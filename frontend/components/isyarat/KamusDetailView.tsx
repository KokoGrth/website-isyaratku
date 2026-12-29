"use client"

import { CSSProperties, useEffect, useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import {
  IconArrowLeft,
  IconChevronRight,
  IconHandClick,
  IconInfoCircle,
  IconPlayerPauseFilled,
  IconPlayerPlayFilled,
  IconTrophy,
  IconVolume,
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
import { LearningPath, PATH_THEMES } from "./path-theme"
import {
  getKamusItemById,
  getPathNoteForWord,
  getRelatedKamusItems,
} from "./kamus-data"

const stagger = (index: number): CSSProperties =>
  ({ "--stagger": index } as CSSProperties)

function parseDuration(label: string): number {
  const parts = label.split(":").map(Number)
  if (parts.length !== 2 || parts.some(Number.isNaN)) return 40
  return parts[0] * 60 + parts[1]
}

function formatSeconds(total: number): string {
  const clamped = Math.max(0, Math.floor(total))
  const m = Math.floor(clamped / 60)
  const s = clamped % 60
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
}

export function KamusDetailView({ path }: { path: LearningPath }) {
  const params = useParams<{ kataID?: string }>()
  const slug = typeof params?.kataID === "string" ? params.kataID : "halo"
  const item = getKamusItemById(slug)

  return <KamusDetailContent key={item.id} path={path} item={item} />
}

function KamusDetailContent({
  path,
  item,
}: {
  path: LearningPath
  item: ReturnType<typeof getKamusItemById>
}) {
  const theme = PATH_THEMES[path]
  const related = getRelatedKamusItems(item, 3)

  const totalSeconds = parseDuration(item.durationLabel)
  const [isPlaying, setIsPlaying] = useState(false)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [playbackRate, setPlaybackRate] = useState<0.5 | 1>(1)

  useEffect(() => {
    if (!isPlaying) return
    const intervalMs = playbackRate === 0.5 ? 2000 : 1000
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev + 1 >= totalSeconds) {
          setIsPlaying(false)
          return totalSeconds
        }
        return prev + 1
      })
    }, intervalMs)
    return () => window.clearInterval(timer)
  }, [isPlaying, playbackRate, totalSeconds])

  const progress =
    totalSeconds > 0 ? Math.min(100, Math.round((elapsedSeconds / totalSeconds) * 100)) : 0

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
      {/* Header & Breadcrumb */}
      <div
        style={stagger(0)}
        className="isyarat-card-enter flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--border)]"
      >
        <div className="flex flex-col gap-1.5">
          <nav
            aria-label="Breadcrumb kamus"
            className="flex items-center gap-1.5 text-xs font-semibold text-[var(--muted-foreground)]"
          >
            <Link href={`/${path}/kamus`} className="hover:text-[var(--primary)] transition-colors">
              Kamus {theme.label}
            </Link>
            <IconChevronRight size={14} className="opacity-50" aria-hidden="true" />
            <span>{item.category}</span>
            <IconChevronRight size={14} className="opacity-50" aria-hidden="true" />
            <span className="text-[var(--foreground)] font-bold">{item.title}</span>
          </nav>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--foreground)]">
            Video Isyarat: {item.title}
          </h1>
          <p className="text-sm text-[var(--muted-foreground)]">
            Kategori {item.category} · Tingkat {item.difficulty} · Durasi {item.durationLabel}
          </p>
        </div>

        <Button
          variant="outline"
          size="lg"
          nativeButton={false}
          className="h-11 px-4 rounded-xl font-bold w-fit bg-white/85 hover:bg-white"
          render={<Link href={`/${path}/kamus`} />}
        >
          <IconArrowLeft data-icon="inline-start" aria-hidden="true" />
          <span>Kembali ke Kamus</span>
        </Button>
      </div>

      {/* Main 2-Column Content */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-5 items-start">
        {/* LEFT COLUMN: Video Stage & Explanation */}
        <Card
          style={stagger(1)}
          className="isyarat-card-enter skeuo-card rounded-[22px] ring-0 py-0 overflow-hidden"
        >
          <CardHeader className="p-5 pb-3">
            <CardTitle className="text-base font-extrabold text-[var(--foreground)]">
              Peragaan Gerakan {theme.label}
            </CardTitle>
            <CardDescription className="text-xs text-[var(--muted-foreground)]">
              Putar peragaan atau perlambat ke 0.5x untuk mengamati detail posisi jari
            </CardDescription>
            <CardAction>
              <Badge variant="outline" className={cn("font-bold", theme.warmBadgeClass)}>
                {item.difficulty}
              </Badge>
            </CardAction>
          </CardHeader>

          <CardContent className="p-5 pt-2 flex flex-col gap-4">
            {/* Simulated Interactive Video Player Frame */}
            <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-video border border-black/15 flex flex-col justify-between">
              <div
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 bg-gradient-to-br opacity-45",
                  theme.heroGradient
                )}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-0 flex items-center justify-center text-[9rem] opacity-15"
              >
                {item.emoji}
              </span>

              {/* Top Player Controls */}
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
                  onClick={() => setPlaybackRate((r) => (r === 1 ? 0.5 : 1))}
                  className="h-9 px-3 rounded-lg bg-black/55 hover:bg-black/75 text-white text-xs font-bold transition cursor-pointer"
                  aria-label="Ubah kecepatan putar video"
                >
                  Kecepatan {playbackRate}x
                </button>
              </div>

              {/* Center Play Button */}
              <div className="relative z-10 flex flex-col items-center justify-center gap-2 px-4 text-center">
                <button
                  type="button"
                  onClick={() => {
                    if (elapsedSeconds >= totalSeconds) setElapsedSeconds(0)
                    setIsPlaying((prev) => !prev)
                  }}
                  aria-label={isPlaying ? "Jeda video peragaan" : "Putar video peragaan"}
                  className={cn(
                    "size-16 rounded-full flex items-center justify-center shadow-xl transition-transform hover:scale-105 cursor-pointer",
                    theme.primaryBtnClass
                  )}
                >
                  {isPlaying ? (
                    <IconPlayerPauseFilled size={26} aria-hidden="true" />
                  ) : (
                    <IconPlayerPlayFilled size={26} className="ml-0.5" aria-hidden="true" />
                  )}
                </button>
                <p className="text-xs sm:text-sm font-bold text-white bg-black/55 px-3.5 py-1 rounded-full">
                  Isyarat: {item.title} ({theme.label})
                </p>
              </div>

              {/* Bottom Scrubber */}
              <div className="relative z-10 px-4 pb-3.5 pt-2 flex flex-col gap-2">
                <label htmlFor="kamus-video-scrubber" className="sr-only">
                  Posisi durasi video kosakata
                </label>
                <input
                  id="kamus-video-scrubber"
                  type="range"
                  min={0}
                  max={totalSeconds}
                  value={elapsedSeconds}
                  onChange={(e) => setElapsedSeconds(Number(e.target.value))}
                  className="w-full accent-white h-1.5 cursor-pointer"
                />
                <div className="flex items-center justify-between text-xs font-semibold text-white/90">
                  <span className="tabular-nums">
                    {formatSeconds(elapsedSeconds)} / {item.durationLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <IconVolume size={15} aria-hidden="true" />
                    <span>{progress}%</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Word Description + Path Note */}
            <div className="flex flex-col gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-[var(--foreground)]">
                  {item.title}
                </h2>
                <p className="text-sm text-[var(--foreground)]/85 leading-relaxed mt-1">
                  {item.description}
                </p>
              </div>

              <div className="skeuo-warm-inset rounded-xl p-3.5 flex items-start gap-2.5">
                <IconInfoCircle
                  size={18}
                  className={cn("shrink-0 mt-0.5", theme.accentTextClass)}
                  aria-hidden="true"
                />
                <div className="text-xs leading-relaxed">
                  <p className="font-extrabold text-[var(--foreground)]">
                    Catatan Jalur {theme.label}
                  </p>
                  <p className="mt-0.5 text-[var(--contra-ink)]">
                    {getPathNoteForWord(path, item.title)}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* RIGHT COLUMN: Practice Steps + Quiz CTA */}
        <div className="flex flex-col gap-5 min-w-0">
          <Card
            style={stagger(2)}
            className="isyarat-card-enter skeuo-card rounded-[22px] ring-0 py-0 overflow-hidden"
          >
            <CardHeader className="p-5 pb-3 border-b border-[var(--border)]">
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "size-10 rounded-xl flex items-center justify-center shrink-0",
                    theme.primaryBtnClass
                  )}
                >
                  <IconHandClick size={20} aria-hidden="true" />
                </div>
                <div>
                  <CardTitle className="text-base font-extrabold text-[var(--foreground)]">
                    Panduan Praktik
                  </CardTitle>
                  <CardDescription className="text-xs text-[var(--muted-foreground)]">
                    Ikuti langkah secara perlahan di depan cermin
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-5 flex flex-col gap-3">
              <ol className="flex flex-col gap-3">
                {item.steps.map((step, idx) => (
                  <li
                    key={idx}
                    className="skeuo-inset rounded-xl p-3.5 flex items-start gap-3 text-xs sm:text-sm text-[var(--foreground)]/85 leading-relaxed"
                  >
                    <span
                      className={cn(
                        "size-6 rounded-full text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5",
                        theme.primaryBtnClass
                      )}
                    >
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          <Card
            style={stagger(3)}
            className={cn(
              "isyarat-card-enter rounded-[22px] bg-gradient-to-br text-white border border-white/15 ring-0 py-0 overflow-hidden shadow-lg",
              theme.darkCardGradient
            )}
          >
            <CardContent className="p-5 flex flex-col gap-3">
              <h2 className="text-base font-extrabold text-white">
                Siap Menguji Pemahamanmu?
              </h2>
              <p className="text-xs text-white/85 leading-relaxed">
                Latih ingatan kosakata {theme.label} lewat kuis singkat berlevel setelah memahami peragaan di atas.
              </p>
              <Button
                size="lg"
                nativeButton={false}
                className="w-full h-11 rounded-xl bg-white text-[var(--foreground)] hover:bg-white/90 font-extrabold shadow-sm mt-1"
                render={<Link href={`/${path}/quiz`} />}
              >
                <IconTrophy data-icon="inline-start" aria-hidden="true" />
                <span>Mulai Kuis {theme.label}</span>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <Separator className="opacity-50" />

      {/* Related Vocabulary Cards */}
      <section style={stagger(4)} className="isyarat-card-enter flex flex-col gap-3.5">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-extrabold text-[var(--foreground)]">
            Kosakata Terkait
          </h2>
          <Link
            href={`/${path}/kamus`}
            className={cn("text-xs font-bold hover:underline", theme.accentTextClass)}
          >
            Buka Semua Kategori
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {related.map((rel) => (
            <Link
              key={rel.id}
              href={`/${path}/kamus/${rel.id}`}
              className="group isyarat-card-lift skeuo-card rounded-2xl p-4 flex items-center gap-3.5"
            >
              <div className="skeuo-inset size-14 rounded-2xl flex items-center justify-center text-3xl shrink-0">
                <span aria-hidden="true">{rel.emoji}</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-extrabold text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors truncate">
                  {rel.title}
                </p>
                <p className="text-xs text-[var(--muted-foreground)] mt-0.5">
                  {rel.category} · {rel.difficulty}
                </p>
              </div>
              <IconChevronRight
                size={18}
                className="text-[var(--muted-foreground)]/60 group-hover:text-[var(--primary)] transition-colors shrink-0"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
