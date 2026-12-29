"use client"

import { CSSProperties, useMemo, useRef, useState } from "react"
import Link from "next/link"
import {
  IconAward,
  IconBook2,
  IconBriefcase,
  IconCheck,
  IconCircleCheck,
  IconHandStop,
  IconLock,
  IconMapPin,
  IconMoodSmile,
  IconNumbers,
  IconPalette,
  IconPaw,
  IconPlayerPlayFilled,
  IconStar,
  IconStarFilled,
  IconSun,
  IconToolsKitchen2,
  IconUsersGroup,
} from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { LearningPath, PATH_THEMES } from "./path-theme"
import {
  QUIZ_CANVAS_HEIGHT,
  QUIZ_CANVAS_WIDTH,
  QUIZ_ROUTE_COMPLETED_PATH,
  QUIZ_ROUTE_SPINE_PATH,
  QuizIconKey,
  QuizLevelStatus,
  getQuizPathLevels,
} from "./quiz-path-data"
import "./quiz-path.css"

const LEVEL_ICONS: Record<QuizIconKey, React.ElementType> = {
  salam: IconHandStop,
  keluarga: IconUsersGroup,
  angka: IconNumbers,
  warna: IconPalette,
  makanan: IconToolsKitchen2,
  hewan: IconPaw,
  aktivitas: IconSun,
  profesi: IconBriefcase,
  tempat: IconMapPin,
  emosi: IconMoodSmile,
}

const stagger = (index: number): CSSProperties =>
  ({ "--stagger": index } as CSSProperties)

function getStatusMeta(status: QuizLevelStatus): {
  label: string
  ctaLabel: string
} {
  switch (status) {
    case "selesai":
      return { label: "Selesai", ctaLabel: "Kerjakan Ulang Quiz" }
    case "berjalan":
      return { label: "Level Aktif", ctaLabel: "Lanjutkan Quiz" }
    case "belum_dibuka":
      return { label: "Terbuka", ctaLabel: "Mulai Quiz" }
    case "terkunci":
      return { label: "Terkunci", ctaLabel: "Level Terkunci" }
  }
}

function getPolaroidTileGradient(
  levelId: number,
  status: QuizLevelStatus,
  isSibi: boolean
): string {
  if (status === "terkunci") {
    return isSibi
      ? "from-slate-200/95 via-sky-50/75 to-slate-100"
      : "from-slate-200/95 via-teal-50/75 to-slate-100"
  }
  const sibiTones = [
    "from-[#075985] via-[#0284c7] to-[#38bdf8]",
    "from-[#0369a1] via-[#0ea5e9] to-[#7dd3fc]",
    "from-[#1e40af] via-[#2563eb] to-[#60a5fa]",
    "from-[#0c4a6e] via-[#0284c7] to-[#7dd3fc]",
  ]
  const bisindoTones = [
    "from-[#115e59] via-[#0d9488] to-[#2dd4bf]",
    "from-[#0f766e] via-[#14b8a6] to-[#5eead4]",
    "from-[#065f46] via-[#059669] to-[#34d399]",
    "from-[#134e4a] via-[#0d9488] to-[#5eead4]",
  ]
  const palette = isSibi ? sibiTones : bisindoTones
  return palette[(levelId - 1) % palette.length]
}

export function QuizPathView({ path }: { path: LearningPath }) {
  const theme = PATH_THEMES[path]
  const isSibi = path === "SIBI"
  const levels = useMemo(() => getQuizPathLevels(path), [path])

  const defaultSelectedId = useMemo(
    () => levels.find((lvl) => lvl.status === "berjalan")?.id ?? levels[0].id,
    [levels]
  )
  const [selectedLevelId, setSelectedLevelId] = useState<number>(defaultSelectedId)
  const infoPanelRef = useRef<HTMLElement>(null)

  const selectedLevel = useMemo(
    () => levels.find((lvl) => lvl.id === selectedLevelId) ?? levels[0],
    [levels, selectedLevelId]
  )

  const completedCount = useMemo(
    () => levels.filter((lvl) => lvl.status === "selesai").length,
    [levels]
  )
  const totalXpEarned = useMemo(
    () =>
      levels
        .filter((lvl) => lvl.status === "selesai")
        .reduce((sum, lvl) => sum + lvl.xp, 0),
    [levels]
  )

  const SelectedIcon = LEVEL_ICONS[selectedLevel.iconKey]
  const selectedMeta = getStatusMeta(selectedLevel.status)
  const selectedPct =
    selectedLevel.materi > 0
      ? Math.round((selectedLevel.selesai / selectedLevel.materi) * 100)
      : 0

  function handleSelectLevel(levelId: number) {
    setSelectedLevelId(levelId)
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      infoPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
    }
  }

  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-6 py-5 lg:pt-5 lg:pb-0 lg:h-full flex flex-col gap-4 lg:overflow-hidden">
      {/* Stationary Page Header — Title on LEFT, Summary Badges on RIGHT */}
      <header
        style={stagger(0)}
        className="isyarat-card-enter shrink-0 flex flex-col sm:flex-row sm:items-end justify-between gap-2.5"
      >
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--foreground)] leading-tight">
            Quiz & Evaluasi {theme.label}
          </h1>
          <p className="text-xs sm:text-sm text-[var(--muted-foreground)] mt-1">
            Pilih level pada jalur di sebelah kiri untuk melihat detail dan memulai kuis.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Badge
            variant="outline"
            className={cn("px-3 py-1 text-xs font-extrabold tabular-nums", theme.warmBadgeClass)}
          >
            {completedCount} / {levels.length} Level Selesai
          </Badge>
          <Badge
            variant="outline"
            className="px-3 py-1 text-xs font-extrabold tabular-nums bg-white/85 border-[var(--border)] text-[var(--foreground)]"
          >
            {totalXpEarned} XP Diraih
          </Badge>
        </div>
      </header>

      {/* Split Workspace: LEFT = Scrollable Learning Path | RIGHT = Fixed Level Info Panel */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_344px] xl:grid-cols-[minmax(0,1fr)_376px] gap-5 lg:overflow-hidden">
        {/* ================================================================
            RIGHT COLUMN (KANAN): Stationary Level Info Panel
            Stays locked in place on desktop while ONLY the left Learning Path scrolls
           ================================================================ */}
        <aside
          ref={infoPanelRef}
          aria-label={`Informasi level quiz ${theme.label}`}
          className="order-1 lg:order-2 flex flex-col min-w-0 lg:h-full lg:min-h-0 lg:pb-16 lg:overflow-hidden"
        >
          {/* Stationary Level Detail Card */}
          <div
            style={stagger(2)}
            className="isyarat-card-enter skeuo-card rounded-[24px] overflow-hidden flex flex-col min-h-0 max-h-full"
          >
            {/* Card Top Gradient Banner */}
            <div
              className={cn(
                "px-5 py-3.5 text-white bg-gradient-to-br flex flex-col gap-2.5 shrink-0",
                selectedLevel.status === "terkunci"
                  ? "from-slate-600 via-slate-500 to-slate-600"
                  : theme.heroGradient
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-white/20 border border-white/25 text-xs font-extrabold">
                  Level {selectedLevel.id}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-black/15 text-[11px] font-bold inline-flex items-center gap-1">
                  {selectedLevel.status === "selesai" && (
                    <IconStarFilled size={12} className="text-amber-300" aria-hidden="true" />
                  )}
                  <span>{selectedMeta.label}</span>
                </span>
              </div>

              <div key={`head-${selectedLevel.id}`} className="quiz-info-swap flex items-center gap-3">
                <div className="size-11 rounded-2xl bg-white/18 border border-white/25 flex items-center justify-center shrink-0">
                  <SelectedIcon size={24} stroke={1.8} className="text-white" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-base sm:text-lg font-extrabold leading-snug text-white truncate">
                    {selectedLevel.title}
                  </h2>
                  <p className="text-xs text-white/85 font-semibold mt-0.5">
                    Jalur {theme.label} · +{selectedLevel.xp} XP
                  </p>
                </div>
              </div>
            </div>

            {/* Card Body (graceful inner overflow only on very short screens) */}
            <div
              key={`body-${selectedLevel.id}`}
              className="quiz-info-swap p-4 sm:p-4.5 flex-1 min-h-0 overflow-y-auto quiz-path-scroll flex flex-col gap-3"
            >
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--muted-foreground)]">
                Tentang Level Ini
              </p>
              <p className="text-xs sm:text-[13px] text-[var(--foreground)]/85 leading-relaxed mt-1">
                {selectedLevel.deskripsi}
              </p>
            </div>

            {/* Progress & Question Count */}
            <div className="skeuo-inset rounded-2xl p-3.5 flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-[var(--muted-foreground)]">Progres Penyelesaian</span>
                <span className={cn("font-extrabold tabular-nums", theme.accentTextClass)}>
                  {selectedLevel.selesai} / {selectedLevel.materi} soal ({selectedPct}%)
                </span>
              </div>
              <Progress value={selectedPct} />
              <div className="flex items-center justify-between text-xs font-semibold text-[var(--muted-foreground)] pt-0.5">
                <span className="inline-flex items-center gap-1.5">
                  <IconCircleCheck size={15} className={theme.accentTextClass} aria-hidden="true" />
                  <span>{selectedLevel.materi} soal interaktif</span>
                </span>
                <span className="font-extrabold text-[var(--foreground)] tabular-nums">
                  +{selectedLevel.xp} XP
                </span>
              </div>
            </div>

            {/* Achievement Badge */}
            {selectedLevel.achievement && (
              <div className="flex items-center gap-3 rounded-2xl p-3 bg-white/75 border border-[var(--border)]">
                <div
                  className={cn(
                    "size-9 rounded-xl flex items-center justify-center shrink-0",
                    selectedLevel.status === "selesai"
                      ? theme.softBadgeClass
                      : "bg-slate-200/75 text-slate-500"
                  )}
                >
                  <IconAward size={19} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-[var(--foreground)] truncate">
                    Lencana: {selectedLevel.achievement}
                  </p>
                  <p className="text-[11px] text-[var(--muted-foreground)] mt-0.5">
                    {selectedLevel.status === "selesai"
                      ? `+${selectedLevel.xp} XP sudah berhasil diraih.`
                      : "Selesaikan kuis ini untuk meraih lencana."}
                  </p>
                </div>
              </div>
            )}

            {/* Related Materi Shortcut */}
            <Link
              href={
                selectedLevel.relatedMateriId
                  ? `/${path}/materi/${selectedLevel.relatedMateriId}`
                  : `/${path}/materi`
              }
              className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white/75 hover:bg-white border border-[var(--border)] transition"
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold text-[var(--foreground)] min-w-0">
                <IconBook2 size={16} className={cn("shrink-0", theme.accentTextClass)} aria-hidden="true" />
                <span className="truncate">
                  {selectedLevel.relatedMateriTitle
                    ? `Ulas Materi: ${selectedLevel.relatedMateriTitle}`
                    : `Lihat Daftar Materi ${theme.label}`}
                </span>
              </span>
              <span className={cn("text-xs font-extrabold shrink-0", theme.accentTextClass)}>
                Buka
              </span>
            </Link>
          </div>

          {/* Card Footer Action */}
          <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-3 border-t border-[var(--border)] bg-white/55 shrink-0">
            {selectedLevel.status === "terkunci" ? (
              <div className="flex flex-col gap-2">
                <div className="rounded-xl bg-slate-100/90 border border-slate-200/90 px-3 py-2 flex items-start gap-2 text-[11px] text-slate-600 leading-snug">
                  <IconLock size={14} className="shrink-0 mt-0.5 text-slate-500" aria-hidden="true" />
                  <span>
                    Selesaikan level sebelumnya terlebih dahulu untuk membuka level ini.
                  </span>
                </div>
                <Button size="lg" disabled className="w-full h-10 rounded-xl font-extrabold">
                  <IconLock data-icon="inline-start" aria-hidden="true" />
                  <span>{selectedMeta.ctaLabel}</span>
                </Button>
              </div>
            ) : (
              <Button
                size="lg"
                nativeButton={false}
                className={cn(
                  "w-full h-11 rounded-xl font-extrabold shadow-md",
                  theme.primaryBtnClass
                )}
                render={<Link href={`/${path}/quiz/${selectedLevel.id}`} />}
              >
                <IconPlayerPlayFilled data-icon="inline-start" aria-hidden="true" />
                <span>{selectedMeta.ctaLabel}</span>
              </Button>
            )}
          </div>
        </div>
      </aside>

      {/* ================================================================
          LEFT COLUMN (KIRI): Independently Scrollable 10-Level Learning Path
          ONLY this pane scrolls on desktop while the Right Info Panel stays fixed
         ================================================================ */}
      <section
        aria-label={`Jalur learning path 10 level quiz ${theme.label}`}
        style={stagger(1)}
        className="order-2 lg:order-1 isyarat-card-enter min-w-0 lg:h-full lg:min-h-0 lg:overflow-y-auto quiz-path-scroll lg:pr-1.5 lg:pb-24"
      >
        <div className="w-full skeuo-card rounded-[24px] p-3.5 sm:p-5 overflow-hidden">
          {/* Inner Tinted Editorial Board */}
          <div
            className={cn(
              "relative w-full rounded-[18px] p-4 sm:p-6 overflow-hidden border",
              isSibi
                ? "bg-gradient-to-b from-[#d9ecfd] via-[#e4f2fe] to-[#d4e9fc] border-sky-200/80"
                : "bg-gradient-to-b from-[#d3f2ea] via-[#dff6f0] to-[#ceeee6] border-teal-200/80"
            )}
          >
            {/* Board Top Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-3 border-b border-white/65">
              <div>
                <p
                  className={cn(
                    "text-xs font-extrabold uppercase tracking-wider",
                    theme.accentTextClass
                  )}
                >
                  Jalur Tantangan {theme.label}
                </p>
                <p className="text-xs font-semibold text-[var(--muted-foreground)] mt-0.5">
                  Level 1 sampai Level 10 · Gulir ke bawah untuk menjelajahi semua level
                </p>
              </div>

              <div className="flex items-center gap-3.5 text-xs font-bold text-[var(--foreground)]/80">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={cn("size-2.5 rounded-full", isSibi ? "bg-[#0284c7]" : "bg-[#0d9488]")}
                    aria-hidden="true"
                  />
                  <span>Selesai</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={cn(
                      "size-2.5 rounded-full ring-2",
                      isSibi ? "bg-[#38bdf8] ring-sky-200" : "bg-[#2dd4bf] ring-teal-200"
                    )}
                    aria-hidden="true"
                  />
                  <span>Aktif</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-slate-300" aria-hidden="true" />
                  <span>Terkunci</span>
                </span>
              </div>
            </div>

            {/* DESKTOP & TABLET ORGANIC 10-LEVEL EDITORIAL POLAROID ROUTE (sm+) */}
            <div
              className="hidden sm:block relative w-full max-w-[840px] mx-auto select-none"
              style={{
                aspectRatio: `${QUIZ_CANVAS_WIDTH} / ${QUIZ_CANVAS_HEIGHT}`,
              }}
            >
              {/* SVG Layer: Thick Rounded-Corner Angular Spine + Dotted Connectors */}
              <svg
                viewBox={`0 0 ${QUIZ_CANVAS_WIDTH} ${QUIZ_CANVAS_HEIGHT}`}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 size-full overflow-visible"
              >
                {/* Soft Shadow Under Route Spine */}
                <path
                  d={QUIZ_ROUTE_SPINE_PATH}
                  fill="none"
                  stroke="rgba(15, 35, 60, 0.1)"
                  strokeWidth="13"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  transform="translate(0, 4)"
                />

                {/* Main Bright White Editorial Route Spine */}
                <path
                  d={QUIZ_ROUTE_SPINE_PATH}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Completed Segment Highlight in Active Path Color */}
                <path
                  d={QUIZ_ROUTE_COMPLETED_PATH}
                  fill="none"
                  stroke={theme.brandHex}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* 10 Dotted Connectors Linking Each Numbered Circle to Its Polaroid Card */}
                {levels.map((level) => {
                  const isSelected = selectedLevel.id === level.id
                  const isDoneOrActive =
                    level.status === "selesai" || level.status === "berjalan"
                  return (
                    <path
                      key={`conn-${level.id}`}
                      d={level.layout.connectorPath}
                      fill="none"
                      stroke={
                        isSelected || isDoneOrActive
                          ? theme.brandHex
                          : "rgba(255, 255, 255, 0.96)"
                      }
                      strokeWidth={isSelected ? "4.5" : "3.6"}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="1 10"
                    />
                  )
                })}
              </svg>

              {/* 10 NUMBERED CHECK-IN CIRCLES ALONG THE ROUTE */}
              {levels.map((level) => {
                const isSelected = selectedLevel.id === level.id
                const isCompleted = level.status === "selesai"
                const isActive = level.status === "berjalan"
                const isReady = level.status === "belum_dibuka"
                const isLocked = level.status === "terkunci"

                return (
                  <div
                    key={`node-${level.id}`}
                    style={{
                      left: `${(level.layout.nodeX / QUIZ_CANVAS_WIDTH) * 100}%`,
                      top: `${(level.layout.nodeY / QUIZ_CANVAS_HEIGHT) * 100}%`,
                    }}
                    className={cn(
                      "absolute -translate-x-1/2 -translate-y-1/2",
                      isSelected ? "z-30" : isActive ? "z-20" : "z-10"
                    )}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className={cn(
                          "quiz-node-pulse pointer-events-none absolute -inset-2.5 rounded-full border-2",
                          isSibi
                            ? "border-[#0ea5e9] bg-sky-400/25"
                            : "border-[#14b8a6] bg-teal-400/25"
                        )}
                      />
                    )}

                    <button
                      type="button"
                      onClick={() => handleSelectLevel(level.id)}
                      aria-label={`Pilih Level ${level.id}: ${level.title}`}
                      aria-pressed={isSelected}
                      className={cn(
                        "relative size-9 xl:size-11 rounded-full border-[2.5px] flex items-center justify-center text-xs xl:text-sm font-extrabold tabular-nums shadow-md transition-transform duration-200 hover:scale-110 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",
                        isSelected && "scale-112 ring-4 ring-white/90",
                        isCompleted &&
                          (isSibi
                            ? "bg-[#0284c7] border-white text-white"
                            : "bg-[#0d9488] border-white text-white"),
                        isActive &&
                          (isSibi
                            ? "bg-gradient-to-b from-[#38bdf8] to-[#0284c7] border-white text-white"
                            : "bg-gradient-to-b from-[#2dd4bf] to-[#0d9488] border-white text-white"),
                        isReady &&
                          (isSibi
                            ? "bg-white border-[#0284c7] text-[#0369a1]"
                            : "bg-white border-[#0d9488] text-[#0f766e]"),
                        isLocked && "bg-slate-200 border-white text-slate-500"
                      )}
                    >
                      {level.id}
                    </button>
                  </div>
                )
              })}

              {/* 10 WHITE POLAROID LEVEL CARDS ATTACHED TO EACH STOP */}
              {levels.map((level) => {
                const Icon = LEVEL_ICONS[level.iconKey]
                const isSelected = selectedLevel.id === level.id
                const isCompleted = level.status === "selesai"
                const isActive = level.status === "berjalan"
                const isLocked = level.status === "terkunci"

                return (
                  <button
                    key={`card-${level.id}`}
                    type="button"
                    onClick={() => handleSelectLevel(level.id)}
                    aria-label={`Level ${level.id}: ${level.title} (${getStatusMeta(level.status).label})`}
                    aria-pressed={isSelected}
                    style={
                      {
                        left: `${(level.layout.cardX / QUIZ_CANVAS_WIDTH) * 100}%`,
                        top: `${(level.layout.cardY / QUIZ_CANVAS_HEIGHT) * 100}%`,
                        "--card-tilt": `${level.layout.tiltDeg}deg`,
                      } as CSSProperties
                    }
                    className={cn(
                      "quiz-polaroid-card absolute -translate-x-1/2 -translate-y-1/2 w-[19.5%] bg-white rounded-[6px] p-1.5 xl:p-2 pb-2 xl:pb-3 border-2 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",
                      isSelected
                        ? isSibi
                          ? "is-selected border-[#0284c7] z-30"
                          : "is-selected border-[#0d9488] z-30"
                        : "border-white z-20"
                    )}
                  >
                    {/* Square Visual Frame Inside Polaroid */}
                    <div
                      className={cn(
                        "relative w-full aspect-square rounded-[3px] overflow-hidden bg-gradient-to-br flex items-center justify-center",
                        getPolaroidTileGradient(level.id, level.status, isSibi)
                      )}
                    >
                      {/* Subtle Geometric Studio Rings */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-5 -right-5 size-16 rounded-full bg-white/14"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-6 -left-6 size-18 rounded-full bg-white/10"
                      />

                      {/* Status Corner Pill */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute top-1.5 right-1.5 size-5 xl:size-6 rounded-full flex items-center justify-center shadow-xs",
                          isCompleted && "bg-white text-emerald-600",
                          isActive && "bg-white text-[var(--primary)]",
                          !isCompleted && !isActive && !isLocked && "bg-white/90 text-[var(--primary)]",
                          isLocked && "bg-white/85 text-slate-400"
                        )}
                      >
                        {isCompleted && <IconCheck size={12} stroke={2.6} />}
                        {isActive && <IconPlayerPlayFilled size={10} className="ml-0.5" />}
                        {!isCompleted && !isActive && !isLocked && <IconStar size={11} stroke={2.2} />}
                        {isLocked && <IconLock size={11} stroke={2.1} />}
                      </span>

                      {/* Center Subject Icon */}
                      <Icon
                        stroke={1.7}
                        className={cn(
                          "relative z-10 size-8 xl:size-11",
                          isLocked ? "text-slate-400" : "text-white drop-shadow-xs"
                        )}
                        aria-hidden="true"
                      />
                    </div>

                    {/* White Polaroid Bottom Chin: Bold "Level X" + Short Topic */}
                    <div className="pt-2 px-0.5 text-center">
                      <p
                        className={cn(
                          "text-xs xl:text-sm font-extrabold tracking-tight leading-tight",
                          isLocked ? "text-slate-500" : "text-slate-900"
                        )}
                      >
                        Level {level.id}
                      </p>
                      <p className="text-[10px] xl:text-[11px] font-semibold text-slate-500 truncate mt-0.5">
                        {level.shortTopic}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* MOBILE VERTICAL EDITORIAL POLAROID ROUTE (< 640px) */}
            <div className="sm:hidden relative flex flex-col gap-4 pl-10 py-2">
              {/* Vertical White Spine Line */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-5 bottom-5 w-1.5 rounded-full bg-white shadow-xs"
              />

              {levels.map((level) => {
                const Icon = LEVEL_ICONS[level.iconKey]
                const isSelected = selectedLevel.id === level.id
                const isCompleted = level.status === "selesai"
                const isActive = level.status === "berjalan"
                const isLocked = level.status === "terkunci"

                return (
                  <div key={`mob-${level.id}`} className="relative flex items-center gap-3">
                    {/* Numbered Node on Left Rail */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -left-10 size-8 rounded-full border-2 flex items-center justify-center text-xs font-extrabold tabular-nums shadow-sm",
                        isCompleted &&
                          (isSibi
                            ? "bg-[#0284c7] border-white text-white"
                            : "bg-[#0d9488] border-white text-white"),
                        isActive &&
                          (isSibi
                            ? "bg-[#38bdf8] border-white text-white"
                            : "bg-[#2dd4bf] border-white text-white"),
                        !isCompleted &&
                          !isActive &&
                          !isLocked &&
                          "bg-white border-[var(--primary)] text-[var(--primary)]",
                        isLocked && "bg-slate-200 border-white text-slate-500"
                      )}
                    >
                      {level.id}
                    </span>

                    {/* Dotted Connector Line */}
                    <span
                      aria-hidden="true"
                      className="w-4 border-t-[3px] border-dotted border-white shrink-0 -ml-2"
                    />

                    {/* Polaroid Mini Card */}
                    <button
                      type="button"
                      onClick={() => handleSelectLevel(level.id)}
                      aria-pressed={isSelected}
                      className={cn(
                        "flex-1 bg-white rounded-[8px] p-2 border-2 flex items-center gap-3 text-left shadow-sm transition cursor-pointer",
                        isSelected
                          ? isSibi
                            ? "border-[#0284c7] shadow-md"
                            : "border-[#0d9488] shadow-md"
                          : "border-white"
                      )}
                    >
                      <div
                        className={cn(
                          "size-14 rounded-[4px] bg-gradient-to-br flex items-center justify-center shrink-0",
                          getPolaroidTileGradient(level.id, level.status, isSibi)
                        )}
                      >
                        <Icon
                          size={24}
                          className={isLocked ? "text-slate-400" : "text-white"}
                          aria-hidden="true"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-extrabold text-slate-900">
                          Level {level.id}
                        </p>
                        <p className="text-xs font-semibold text-slate-500 truncate">
                          {level.title}
                        </p>
                      </div>
                      <span className="shrink-0 text-slate-400 pr-1">
                        {isCompleted && (
                          <IconCheck size={16} className="text-emerald-600" aria-hidden="true" />
                        )}
                        {isActive && (
                          <IconPlayerPlayFilled
                            size={14}
                            className={theme.accentTextClass}
                            aria-hidden="true"
                          />
                        )}
                        {isLocked && <IconLock size={15} aria-hidden="true" />}
                      </span>
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>
      </div>
    </div>
  )
}
