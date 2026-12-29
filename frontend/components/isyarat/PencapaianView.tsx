"use client"

import { CSSProperties, useMemo, useState, useSyncExternalStore } from "react"
import Link from "next/link"
import {
  IconArrowRight,
  IconCheck,
  IconChevronRight,
  IconCircleCheckFilled,
  IconClock,
  IconCompass,
  IconFlame,
  IconHandStop,
  IconLetterCase,
  IconLock,
  IconNumbers,
  IconSearch,
  IconTarget,
  IconToolsKitchen2,
  IconTrophy,
  IconUser,
  IconUsersGroup,
  IconX,
} from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { LearningPath, PATH_THEMES } from "./path-theme"
import {
  AchievementIconKey,
  AchievementItem,
  AchievementStatus,
  getAchievementsForPath,
} from "./pencapaian-data"
import {
  getServerThemeMode,
  readStoredThemeMode,
  subscribeThemeMode,
} from "./profil-data"

type TabFilter = "semua" | AchievementStatus

const ACHIEVEMENT_ICONS: Record<AchievementIconKey, React.ElementType> = {
  salam: IconHandStop,
  streak: IconFlame,
  alfabet: IconLetterCase,
  keluarga: IconUsersGroup,
  rajin: IconClock,
  angka: IconNumbers,
  koki: IconToolsKitchen2,
  quiz: IconTrophy,
  penjelajah: IconCompass,
}

const stagger = (index: number): CSSProperties =>
  ({ "--stagger": index } as CSSProperties)

export function PencapaianView({ path }: { path: LearningPath }) {
  const theme = PATH_THEMES[path]
  const isSibi = path === "SIBI"

  const displayMode = useSyncExternalStore(
    subscribeThemeMode,
    readStoredThemeMode,
    getServerThemeMode
  )
  const isDark = displayMode === "dark"

  const achievements = useMemo(() => getAchievementsForPath(path), [path])
  const [activeTab, setActiveTab] = useState<TabFilter>("semua")
  const [searchQuery, setSearchQuery] = useState("")

  const summary = useMemo(() => {
    const diraihList = achievements.filter((a) => a.status === "diraih")
    const prosesList = achievements.filter((a) => a.status === "proses")
    const terkunciList = achievements.filter((a) => a.status === "terkunci")

    const xpDiraih = diraihList.reduce((sum, a) => sum + a.xp, 0)
    const xpProses = prosesList.reduce((sum, a) => sum + a.xp, 0)
    const xpTerkunci = terkunciList.reduce((sum, a) => sum + a.xp, 0)
    const xpTotal = xpDiraih + xpProses + xpTerkunci
    const completionPct = Math.round((diraihList.length / achievements.length) * 100)

    const closestInProgress = [...prosesList].sort((a, b) => {
      const pctA = (a.progress ?? 0) / (a.progressTarget ?? 1)
      const pctB = (b.progress ?? 0) / (b.progressTarget ?? 1)
      return pctB - pctA
    })[0]

    return {
      diraihCount: diraihList.length,
      prosesCount: prosesList.length,
      terkunciCount: terkunciList.length,
      totalCount: achievements.length,
      xpDiraih,
      xpProses,
      xpTerkunci,
      xpTotal,
      completionPct,
      closestInProgress,
    }
  }, [achievements])

  const filtered = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase()
    return achievements.filter((item) => {
      if (activeTab !== "semua" && item.status !== activeTab) return false
      if (!keyword) return true
      return (
        item.judul.toLowerCase().includes(keyword) ||
        item.deskripsi.toLowerCase().includes(keyword) ||
        item.kategori.toLowerCase().includes(keyword) ||
        (item.syarat?.toLowerCase().includes(keyword) ?? false) ||
        (item.langkahSelanjutnya?.toLowerCase().includes(keyword) ?? false)
      )
    })
  }, [achievements, activeTab, searchQuery])

  const diraih = useMemo(
    () => filtered.filter((a) => a.status === "diraih"),
    [filtered]
  )
  const proses = useMemo(
    () => filtered.filter((a) => a.status === "proses"),
    [filtered]
  )
  const terkunci = useMemo(
    () => filtered.filter((a) => a.status === "terkunci"),
    [filtered]
  )

  const pathBadgeClass = isDark
    ? isSibi
      ? "bg-sky-500/16 text-sky-200 border border-sky-400/30"
      : "bg-teal-500/16 text-teal-200 border border-teal-400/30"
    : theme.softBadgeClass

  const ringRadius = 46
  const ringCircumference = 2 * Math.PI * ringRadius
  const ringOffset = ringCircumference * (1 - summary.completionPct / 100)

  const closestPct =
    summary.closestInProgress &&
    summary.closestInProgress.progress !== undefined &&
    summary.closestInProgress.progressTarget
      ? Math.round(
          (summary.closestInProgress.progress /
            summary.closestInProgress.progressTarget) *
            100
        )
      : 0

  return (
    <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-5">
      {/* ================================================================
          ROW 1: EDITORIAL PAGE HEADER
         ================================================================ */}
      <header
        style={stagger(0)}
        className="isyarat-card-enter flex flex-col sm:flex-row sm:items-end justify-between gap-3"
      >
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--foreground)]">
            Pencapaian {theme.label}
          </h1>
          <p className="text-xs sm:text-sm text-[var(--muted-foreground)] mt-1">
            Koleksi lencana yang sudah diraih, target aktif yang sedang berjalan, dan tantangan berikutnya.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          nativeButton={false}
          className="w-fit h-9 px-3.5 rounded-xl font-bold border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--muted)] shrink-0"
          render={<Link href={`/${path}/profil`} />}
        >
          <IconUser data-icon="inline-start" aria-hidden="true" />
          <span>Lihat di Profil</span>
        </Button>
      </header>

      {/* ================================================================
          ROW 2: FOCAL HERO SUMMARY CARD
          Left: Pure Path Gradient Ring Dial | Right: 3-Col Breakdown + Closest Target CTA
         ================================================================ */}
      <section
        aria-label={`Ringkasan pencapaian jalur ${theme.label}`}
        style={stagger(1)}
        className="isyarat-card-enter skeuo-card rounded-[24px] p-2.5 sm:p-3 grid grid-cols-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.3fr)] gap-3 overflow-hidden"
      >
        {/* Left Focal Brand Card with Progress Ring */}
        <div
          className={cn(
            "rounded-[18px] bg-gradient-to-br p-5 sm:p-6 text-white flex flex-col sm:flex-row items-center gap-5 shadow-md",
            theme.darkCardGradient
          )}
        >
          {/* SVG Circular Completion Ring */}
          <div className="relative size-28 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 112 112" className="size-full -rotate-90" aria-hidden="true">
              <circle
                cx="56"
                cy="56"
                r={ringRadius}
                fill="none"
                stroke={theme.ringTrack}
                strokeWidth="10"
              />
              <circle
                cx="56"
                cy="56"
                r={ringRadius}
                fill="none"
                stroke={theme.ringStroke}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-extrabold leading-none tabular-nums">
                {summary.completionPct}%
              </span>
              <span className="text-[11px] font-semibold text-white/85 mt-1 tabular-nums">
                {summary.diraihCount} / {summary.totalCount}
              </span>
            </div>
          </div>

          <div className="flex-1 min-w-0 text-center sm:text-left">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-white/80">
              Koleksi Lencana {theme.label}
            </p>
            <h2 className="text-lg sm:text-xl font-extrabold text-white leading-snug mt-1">
              {summary.diraihCount} dari {summary.totalCount} Pencapaian Diraih
            </h2>
            <p className="text-xs sm:text-[13px] text-white/85 leading-relaxed mt-1.5">
              Kamu telah mengumpulkan{" "}
              <strong className="font-extrabold text-white tabular-nums">
                {summary.xpDiraih} XP
              </strong>{" "}
              dari total {summary.xpTotal} XP yang tersedia pada jalur {theme.label}.
            </p>
          </div>
        </div>

        {/* Right Breakdown Metrics + Closest Milestone Shortcut */}
        <div className="px-3 sm:px-4 py-3 flex flex-col justify-between gap-4">
          <div className="grid grid-cols-3 divide-x divide-[var(--border)]">
            <div className="flex flex-col items-center justify-center text-center px-2 py-1">
              <p className="text-2xl sm:text-[26px] font-extrabold text-[var(--foreground)] tabular-nums leading-none">
                {summary.diraihCount}
              </p>
              <p className="text-xs font-bold text-[var(--foreground)]/85 mt-1.5">
                Sudah Diraih
              </p>
              <p className={cn("text-[11px] font-extrabold tabular-nums mt-0.5", theme.accentTextClass)}>
                {summary.xpDiraih} XP
              </p>
            </div>

            <div className="flex flex-col items-center justify-center text-center px-2 py-1">
              <p className="text-2xl sm:text-[26px] font-extrabold text-[var(--foreground)] tabular-nums leading-none">
                {summary.prosesCount}
              </p>
              <p className="text-xs font-bold text-[var(--foreground)]/85 mt-1.5">
                Dalam Proses
              </p>
              <p className="text-[11px] font-bold text-[var(--muted-foreground)] tabular-nums mt-0.5">
                +{summary.xpProses} XP
              </p>
            </div>

            <div className="flex flex-col items-center justify-center text-center px-2 py-1">
              <p className="text-2xl sm:text-[26px] font-extrabold text-[var(--foreground)] tabular-nums leading-none">
                {summary.terkunciCount}
              </p>
              <p className="text-xs font-bold text-[var(--foreground)]/85 mt-1.5">
                Terkunci
              </p>
              <p className="text-[11px] font-bold text-[var(--muted-foreground)] tabular-nums mt-0.5">
                +{summary.xpTerkunci} XP
              </p>
            </div>
          </div>

          <Separator className="bg-[var(--border)]" />

          {summary.closestInProgress && (
            <div className="skeuo-inset rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className={cn("text-[11px] font-extrabold px-2 py-0", pathBadgeClass)}
                  >
                    Paling Dekat · {closestPct}%
                  </Badge>
                  <p className="text-xs sm:text-sm font-extrabold text-[var(--foreground)] truncate">
                    {summary.closestInProgress.judul}
                  </p>
                </div>
                <p className="text-xs text-[var(--muted-foreground)] mt-1">
                  {summary.closestInProgress.langkahSelanjutnya}
                </p>
              </div>
              <Button
                size="sm"
                nativeButton={false}
                className={cn("h-9 px-4 rounded-xl font-extrabold shrink-0", theme.primaryBtnClass)}
                render={<Link href={summary.closestInProgress.actionHref} />}
              >
                <span>{summary.closestInProgress.actionLabel}</span>
                <IconArrowRight data-icon="inline-end" aria-hidden="true" />
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================
          ROW 3: FILTER TABS & LIVE SEARCH BAR
         ================================================================ */}
      <section
        aria-label="Filter dan pencarian pencapaian"
        style={stagger(2)}
        className="isyarat-card-enter skeuo-card rounded-[20px] p-3 sm:px-4 sm:py-3 flex flex-col md:flex-row md:items-center justify-between gap-3"
      >
        <div className="overflow-x-auto no-scrollbar">
          <ToggleGroup
            value={[activeTab]}
            onValueChange={(values) => {
              const next = values[0] as TabFilter | undefined
              if (next) setActiveTab(next)
            }}
            variant="outline"
            size="sm"
            className="bg-[var(--muted)] p-0.5 rounded-xl border border-[var(--border)] w-max"
            aria-label="Filter status pencapaian"
          >
            <ToggleGroupItem
              value="semua"
              className="px-3.5 text-xs font-bold text-[var(--muted-foreground)] border-0 rounded-lg hover:text-[var(--foreground)] aria-pressed:bg-[var(--primary)] aria-pressed:text-[var(--primary-foreground)]"
            >
              Semua ({summary.totalCount})
            </ToggleGroupItem>
            <ToggleGroupItem
              value="diraih"
              className="px-3.5 text-xs font-bold text-[var(--muted-foreground)] border-0 rounded-lg hover:text-[var(--foreground)] aria-pressed:bg-[var(--primary)] aria-pressed:text-[var(--primary-foreground)]"
            >
              Sudah Diraih ({summary.diraihCount})
            </ToggleGroupItem>
            <ToggleGroupItem
              value="proses"
              className="px-3.5 text-xs font-bold text-[var(--muted-foreground)] border-0 rounded-lg hover:text-[var(--foreground)] aria-pressed:bg-[var(--primary)] aria-pressed:text-[var(--primary-foreground)]"
            >
              Dalam Proses ({summary.prosesCount})
            </ToggleGroupItem>
            <ToggleGroupItem
              value="terkunci"
              className="px-3.5 text-xs font-bold text-[var(--muted-foreground)] border-0 rounded-lg hover:text-[var(--foreground)] aria-pressed:bg-[var(--primary)] aria-pressed:text-[var(--primary-foreground)]"
            >
              Terkunci ({summary.terkunciCount})
            </ToggleGroupItem>
          </ToggleGroup>
        </div>

        <div className="relative w-full md:w-64 shrink-0">
          <IconSearch
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama atau syarat lencana..."
            aria-label="Cari pencapaian"
            className="h-9 w-full rounded-xl border border-[var(--border)] bg-[var(--card)] pl-9 pr-8 text-xs font-medium text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/75 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]/40 focus:border-[var(--primary)] transition"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Hapus pencarian"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition"
            >
              <IconX size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      </section>

      {/* ================================================================
          ROW 4: GROUPED ACHIEVEMENT SECTIONS (Distinct composition per status)
         ================================================================ */}
      {filtered.length === 0 ? (
        <div
          style={stagger(3)}
          className="isyarat-card-enter skeuo-card rounded-[24px] p-6"
        >
          <Empty className="border border-[var(--border)] bg-[var(--muted)]/25 py-12">
            <EmptyHeader>
              <EmptyMedia variant="icon" className="size-11 rounded-2xl bg-[var(--muted)]">
                <IconTrophy className={theme.accentTextClass} aria-hidden="true" />
              </EmptyMedia>
              <EmptyTitle className="font-extrabold text-[var(--foreground)]">
                Pencapaian tidak ditemukan
              </EmptyTitle>
              <EmptyDescription>
                Tidak ada lencana yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchQuery("")
                  setActiveTab("semua")
                }}
                className="rounded-xl font-bold"
              >
                Tampilkan Semua Pencapaian
              </Button>
            </EmptyContent>
          </Empty>
        </div>
      ) : (
        <div key={activeTab} className="flex flex-col gap-7">
          {/* SECTION 1: SUDAH DIRAIH (3-Column Medallion Showcase) */}
          {diraih.length > 0 && (
            <section aria-labelledby="heading-diraih" className="flex flex-col gap-3.5">
              <div
                style={stagger(3)}
                className="isyarat-card-enter flex items-center justify-between gap-2"
              >
                <h2
                  id="heading-diraih"
                  className="text-base sm:text-lg font-extrabold text-[var(--foreground)] inline-flex items-center gap-2"
                >
                  <IconCircleCheckFilled
                    size={19}
                    className={theme.accentTextClass}
                    aria-hidden="true"
                  />
                  <span>Sudah Diraih</span>
                </h2>
                <Badge
                  variant="outline"
                  className={cn("px-2.5 py-0.5 text-xs font-extrabold tabular-nums", pathBadgeClass)}
                >
                  {diraih.length} Diraih
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {diraih.map((item, idx) => (
                  <EarnedAchievementCard
                    key={item.id}
                    item={item}
                    index={idx}
                    gradientClass={theme.darkCardGradient}
                    accentTextClass={theme.accentTextClass}
                    badgeClass={pathBadgeClass}
                  />
                ))}
              </div>
            </section>
          )}

          {/* SECTION 2: DALAM PROSES (2-Column Wide Progress Cards) */}
          {proses.length > 0 && (
            <section aria-labelledby="heading-proses" className="flex flex-col gap-3.5">
              <div
                style={stagger(4)}
                className="isyarat-card-enter flex items-center justify-between gap-2"
              >
                <h2
                  id="heading-proses"
                  className="text-base sm:text-lg font-extrabold text-[var(--foreground)] inline-flex items-center gap-2"
                >
                  <IconTarget
                    size={19}
                    className={theme.accentTextClass}
                    aria-hidden="true"
                  />
                  <span>Dalam Proses</span>
                </h2>
                <Badge
                  variant="outline"
                  className={cn("px-2.5 py-0.5 text-xs font-extrabold tabular-nums", pathBadgeClass)}
                >
                  {proses.length} Sedang Berjalan
                </Badge>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {proses.map((item, idx) => (
                  <InProgressAchievementCard
                    key={item.id}
                    item={item}
                    index={idx}
                    accentTextClass={theme.accentTextClass}
                    badgeClass={pathBadgeClass}
                  />
                ))}
              </div>
            </section>
          )}

          {/* SECTION 3: TERKUNCI (4-Column High-Contrast Milestone Vault) */}
          {terkunci.length > 0 && (
            <section aria-labelledby="heading-terkunci" className="flex flex-col gap-3.5">
              <div
                style={stagger(5)}
                className="isyarat-card-enter flex items-center justify-between gap-2"
              >
                <h2
                  id="heading-terkunci"
                  className="text-base sm:text-lg font-extrabold text-[var(--foreground)] inline-flex items-center gap-2"
                >
                  <IconLock
                    size={18}
                    className="text-[var(--muted-foreground)]"
                    aria-hidden="true"
                  />
                  <span>Terkunci</span>
                </h2>
                <Badge
                  variant="outline"
                  className="px-2.5 py-0.5 text-xs font-extrabold tabular-nums bg-[var(--muted)]/80 border-[var(--border)] text-[var(--muted-foreground)]"
                >
                  {terkunci.length} Tantangan
                </Badge>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {terkunci.map((item, idx) => (
                  <LockedAchievementCard
                    key={item.id}
                    item={item}
                    index={idx}
                    accentTextClass={theme.accentTextClass}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  )
}

function EarnedAchievementCard({
  item,
  index,
  gradientClass,
  accentTextClass,
  badgeClass,
}: {
  item: AchievementItem
  index: number
  gradientClass: string
  accentTextClass: string
  badgeClass: string
}) {
  const Icon = ACHIEVEMENT_ICONS[item.iconKey]

  return (
    <article
      style={stagger(3 + index)}
      className="isyarat-card-enter isyarat-card-lift skeuo-card rounded-[22px] p-5 flex flex-col justify-between gap-4"
    >
      <div className="flex flex-col gap-3.5">
        <div className="flex items-start justify-between gap-3">
          <div
            className={cn(
              "size-12 rounded-2xl bg-gradient-to-br text-white flex items-center justify-center shadow-sm shrink-0",
              gradientClass
            )}
          >
            <Icon size={23} stroke={1.9} aria-hidden="true" />
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="text-[11px] font-bold text-[var(--muted-foreground)] bg-[var(--muted)]/80 px-2.5 py-0.5 rounded-full tabular-nums">
              {item.tanggal}
            </span>
            <span className="text-[11px] font-semibold text-[var(--muted-foreground)]">
              {item.kategori}
            </span>
          </div>
        </div>

        <div>
          <h3 className="text-base font-extrabold text-[var(--foreground)] leading-snug">
            {item.judul}
          </h3>
          <p className="text-xs text-[var(--muted-foreground)] leading-relaxed mt-1">
            {item.deskripsi}
          </p>
        </div>
      </div>

      <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between gap-2">
        <Badge
          variant="outline"
          className={cn("text-xs font-extrabold px-2.5 py-0.5 tabular-nums", badgeClass)}
        >
          <IconCheck size={13} stroke={2.5} aria-hidden="true" />
          <span>+{item.xp} XP</span>
        </Badge>
        <Link
          href={item.actionHref}
          className={cn(
            "inline-flex items-center gap-1 text-xs font-extrabold hover:underline",
            accentTextClass
          )}
        >
          <span>{item.actionLabel ?? "Buka"}</span>
          <IconChevronRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}

function InProgressAchievementCard({
  item,
  index,
  accentTextClass,
  badgeClass,
}: {
  item: AchievementItem
  index: number
  accentTextClass: string
  badgeClass: string
}) {
  const Icon = ACHIEVEMENT_ICONS[item.iconKey]
  const pct =
    item.progress !== undefined && item.progressTarget && item.progressTarget > 0
      ? Math.round((item.progress / item.progressTarget) * 100)
      : 0

  return (
    <article
      style={stagger(4 + index)}
      className="isyarat-card-enter isyarat-card-lift skeuo-card rounded-[22px] p-5 flex flex-col justify-between gap-4"
    >
      <div className="flex items-start gap-4">
        <div className={cn("size-12 rounded-2xl flex items-center justify-center shrink-0", badgeClass)}>
          <Icon size={22} stroke={1.9} aria-hidden="true" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-[var(--muted-foreground)]">
                {item.kategori}
              </p>
              <h3 className="text-base font-extrabold text-[var(--foreground)] leading-snug mt-0.5">
                {item.judul}
              </h3>
            </div>
            <span className={cn("text-base font-extrabold tabular-nums shrink-0", accentTextClass)}>
              {pct}%
            </span>
          </div>
          <p className="text-xs text-[var(--muted-foreground)] leading-relaxed mt-1">
            {item.deskripsi}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Progress value={pct} />
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-bold text-[var(--foreground)] tabular-nums">
            {item.progress} / {item.progressTarget} {item.progressSatuan}
          </span>
          <Badge
            variant="outline"
            className={cn("text-[11px] font-extrabold px-2 py-0 tabular-nums", badgeClass)}
          >
            Hadiah +{item.xp} XP
          </Badge>
        </div>
      </div>

      <div className="skeuo-inset rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-medium text-[var(--foreground)]/85 flex-1 min-w-[180px]">
          {item.langkahSelanjutnya}
        </p>
        <Link
          href={item.actionHref}
          className={cn(
            "inline-flex items-center gap-1 text-xs font-extrabold hover:underline shrink-0",
            accentTextClass
          )}
        >
          <span>{item.actionLabel ?? "Lanjutkan"}</span>
          <IconChevronRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}

function LockedAchievementCard({
  item,
  index,
  accentTextClass,
}: {
  item: AchievementItem
  index: number
  accentTextClass: string
}) {
  const Icon = ACHIEVEMENT_ICONS[item.iconKey]

  return (
    <article
      style={stagger(5 + index)}
      className="isyarat-card-enter skeuo-card rounded-[22px] p-5 flex flex-col justify-between gap-4 opacity-90 hover:opacity-100 transition-opacity"
    >
      <div className="flex flex-col items-center text-center gap-3">
        <div className="relative size-12">
          <div className="size-12 rounded-2xl bg-[var(--muted)] border border-[var(--border)] flex items-center justify-center text-[var(--muted-foreground)]">
            <Icon size={22} stroke={1.8} aria-hidden="true" />
          </div>
          <span
            aria-hidden="true"
            className="absolute -bottom-1 -right-1 size-5 rounded-full bg-[var(--card)] border border-[var(--border)] flex items-center justify-center text-[var(--muted-foreground)] shadow-2xs"
          >
            <IconLock size={11} stroke={2.2} />
          </span>
        </div>

        <div>
          <p className="text-[11px] font-bold text-[var(--muted-foreground)]">
            {item.kategori}
          </p>
          <h3 className="text-sm font-extrabold text-[var(--foreground)]/90 mt-0.5">
            {item.judul}
          </h3>
          <p className="text-xs text-[var(--muted-foreground)] leading-relaxed mt-1.5">
            {item.syarat ?? item.deskripsi}
          </p>
        </div>
      </div>

      <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between gap-2">
        <Badge
          variant="outline"
          className="text-[11px] font-extrabold px-2 py-0 tabular-nums bg-[var(--muted)]/75 border-[var(--border)] text-[var(--muted-foreground)]"
        >
          +{item.xp} XP
        </Badge>
        <Link
          href={item.actionHref}
          className={cn(
            "inline-flex items-center gap-1 text-xs font-extrabold hover:underline",
            accentTextClass
          )}
        >
          <span>{item.actionLabel ?? "Lihat"}</span>
          <IconChevronRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
