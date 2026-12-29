"use client"

import { CSSProperties, useMemo, useState, useSyncExternalStore } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  IconAt,
  IconAward,
  IconCheck,
  IconChevronRight,
  IconEdit,
  IconFlame,
  IconHandStop,
  IconLanguage,
  IconLetterCase,
  IconLogout,
  IconMail,
  IconMoon,
  IconRosetteDiscountCheckFilled,
  IconSearch,
  IconSun,
  IconTarget,
  IconTrophy,
  IconX,
} from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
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
  DisplayThemeMode,
  ProfileAchievementIconKey,
  ProfileAchievementStatus,
  getDefaultUserProfile,
  getInitials,
  getProfileAchievements,
  getProfileStats,
  getServerThemeMode,
  getServerUserProfile,
  readStoredThemeMode,
  readStoredUserProfileRaw,
  resolveAvatarSrc,
  saveStoredThemeMode,
  subscribeThemeMode,
  subscribeUserProfile,
} from "./profil-data"

const ACHIEVEMENT_ICONS: Record<ProfileAchievementIconKey, React.ElementType> = {
  salam: IconHandStop,
  streak: IconFlame,
  alfabet: IconLetterCase,
  keluarga: IconAward,
  rajin: IconTarget,
}

const stagger = (index: number): CSSProperties =>
  ({ "--stagger": index } as CSSProperties)

function SettingSwitch({
  checked,
  onCheckedChange,
  label,
  isDark = false,
}: {
  checked: boolean
  onCheckedChange: (next: boolean) => void
  label: string
  isDark?: boolean
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2",
        checked
          ? "bg-[var(--primary)]"
          : isDark
            ? "bg-slate-600/80"
            : "bg-slate-300/85"
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none block size-5 rounded-full bg-white shadow-sm transition-transform duration-200",
          checked ? "translate-x-5" : "translate-x-0"
        )}
      />
    </button>
  )
}

export function ProfilView({ path }: { path: LearningPath }) {
  const router = useRouter()
  const theme = PATH_THEMES[path]
  const isSibi = path === "SIBI"

  const stats = useMemo(() => getProfileStats(), [])
  const allAchievements = useMemo(() => getProfileAchievements(path), [path])

  // Display theme synced with LearningShell
  const displayMode = useSyncExternalStore(
    subscribeThemeMode,
    readStoredThemeMode,
    getServerThemeMode
  )
  const isDark = displayMode === "dark"

  // Live user profile synced with Edit Profil page & LearningShell
  const storedProfile = useSyncExternalStore(
    subscribeUserProfile,
    readStoredUserProfileRaw,
    getServerUserProfile
  )
  const activeProfile = storedProfile ?? getDefaultUserProfile(path)
  const resolvedAvatar = resolveAvatarSrc(activeProfile.avatarSrc, path)
  const avatarInitials = getInitials(activeProfile.fullName)

  // Achievement panel filter & live search
  const [achievementFilter, setAchievementFilter] =
    useState<ProfileAchievementStatus>("diraih")
  const [searchQuery, setSearchQuery] = useState("")

  // Learning & accessibility preferences (Kecepatan Video intentionally removed per user request)
  const [dailyTarget, setDailyTarget] = useState<"5" | "10" | "15">("10")
  const [reminder, setReminder] = useState(true)
  const [autoLoop, setAutoLoop] = useState(true)

  // Confirmation dialogs
  const [switchDialogOpen, setSwitchDialogOpen] = useState(false)
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false)

  const earnedAchievements = useMemo(
    () => allAchievements.filter((item) => item.status === "diraih"),
    [allAchievements]
  )
  const inProgressAchievements = useMemo(
    () => allAchievements.filter((item) => item.status === "proses"),
    [allAchievements]
  )
  const totalEarnedXp = useMemo(
    () => earnedAchievements.reduce((sum, item) => sum + item.xp, 0),
    [earnedAchievements]
  )

  const visibleAchievements = useMemo(() => {
    const base =
      achievementFilter === "diraih"
        ? earnedAchievements
        : inProgressAchievements
    const keyword = searchQuery.trim().toLowerCase()
    if (!keyword) return base
    return base.filter(
      (item) =>
        item.judul.toLowerCase().includes(keyword) ||
        item.deskripsi.toLowerCase().includes(keyword) ||
        item.kategori.toLowerCase().includes(keyword)
    )
  }, [achievementFilter, earnedAchievements, inProgressAchievements, searchQuery])

  const progressPct = Math.round(
    (stats.progresPelajaran / stats.totalPelajaran) * 100
  )

  const pathBadgeClass = isDark
    ? isSibi
      ? "bg-sky-500/16 text-sky-200 border border-sky-400/30"
      : "bg-teal-500/16 text-teal-200 border border-teal-400/30"
    : theme.softBadgeClass

  function handleSystemToggle(values: string[]) {
    const next = values[0] as LearningPath | undefined
    if (!next || next === path) return
    setSwitchDialogOpen(true)
  }

  function handleConfirmSwitchPath() {
    setSwitchDialogOpen(false)
    router.push(`/${theme.otherPath}/beranda`)
  }

  function handleConfirmLogout() {
    setLogoutDialogOpen(false)
    router.push("/homepage")
  }

  return (
    <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-5">
      {/* ================================================================
          ROW 1: FULL-WIDTH PROFILE HERO CARD
          Cover Banner + Overlapping Avatar + Identity + Edit Button + 4-Stat Strip
         ================================================================ */}
      <section
        aria-label="Ringkasan profil pengguna"
        style={stagger(0)}
        className="isyarat-card-enter skeuo-card rounded-[24px] overflow-hidden"
      >
        {/* Atmospheric Path-Tinted Cover Banner (pure SIBI Blue / pure BISINDO Teal) */}
        <div
          aria-hidden="true"
          className={cn(
            "relative h-32 sm:h-40 w-full overflow-hidden",
            isSibi
              ? isDark
                ? "bg-gradient-to-r from-[#072642] via-[#0c4a6e] to-[#0369a1]"
                : "bg-gradient-to-r from-[#cfe6fc] via-[#93d2fb] to-[#e0f2fe]"
              : isDark
                ? "bg-gradient-to-r from-[#062925] via-[#115e59] to-[#0f766e]"
                : "bg-gradient-to-r from-[#c7f0e6] via-[#84dfd0] to-[#dcfaf4]"
          )}
        >
          {/* Soft Organic Horizon Waves (echoing calm light atmospheric cover) */}
          <svg
            viewBox="0 0 1200 220"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 size-full"
          >
            <defs>
              <radialGradient id={`coverGlow-${path}`} cx="72%" cy="32%" r="55%">
                <stop
                  offset="0%"
                  stopColor={isSibi ? "#ffffff" : "#ffffff"}
                  stopOpacity={isDark ? "0.18" : "0.72"}
                />
                <stop
                  offset="100%"
                  stopColor={isSibi ? "#0284c7" : "#0d9488"}
                  stopOpacity="0"
                />
              </radialGradient>
            </defs>
            <rect width="1200" height="220" fill={`url(#coverGlow-${path})`} />
            <circle
              cx="235"
              cy="205"
              r="210"
              fill={isDark ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.44)"}
            />
            <circle
              cx="235"
              cy="205"
              r="210"
              fill="none"
              stroke={isDark ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.75)"}
              strokeWidth="1.5"
            />
            <path
              d="M 760 220 Q 940 90 1200 135 L 1200 220 Z"
              fill={isDark ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.34)"}
            />
            <path
              d="M 880 0 Q 1015 88 1200 54"
              fill="none"
              stroke={isSibi ? "rgba(2,132,199,0.22)" : "rgba(13,148,136,0.22)"}
              strokeWidth="1.5"
            />
            <path
              d="M 940 0 Q 1060 72 1200 92"
              fill="none"
              stroke={isSibi ? "rgba(2,132,199,0.18)" : "rgba(13,148,136,0.18)"}
              strokeWidth="1.5"
            />
            <path
              d="M 1005 0 Q 1105 56 1200 128"
              fill="none"
              stroke={isSibi ? "rgba(2,132,199,0.14)" : "rgba(13,148,136,0.14)"}
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* Profile Identity Row */}
        <div className="px-5 sm:px-7 pb-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-5 min-w-0">
              {/* Overlapping Circular Avatar */}
              <div className="relative -mt-12 sm:-mt-14 shrink-0 w-fit">
                <Avatar
                  className={cn(
                    "size-24 sm:size-28 shadow-md ring-[5px]",
                    isDark
                      ? isSibi
                        ? "ring-[#0f2238]"
                        : "ring-[#0c2824]"
                      : "ring-white"
                  )}
                >
                  {resolvedAvatar && (
                    <AvatarImage
                      src={resolvedAvatar}
                      alt={`Foto profil ${activeProfile.fullName}`}
                    />
                  )}
                  <AvatarFallback className="text-xl font-extrabold bg-[var(--primary)] text-[var(--primary-foreground)]">
                    {avatarInitials}
                  </AvatarFallback>
                </Avatar>
                <span
                  aria-label="Status aktif"
                  className={cn(
                    "absolute bottom-1.5 right-1.5 size-4 rounded-full bg-emerald-500 ring-2",
                    isDark
                      ? isSibi
                        ? "ring-[#0f2238]"
                        : "ring-[#0c2824]"
                      : "ring-white"
                  )}
                />
              </div>

              {/* Name, Path Badge, Bio, Metadata */}
              <div className="pt-1 sm:pt-3 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--foreground)] leading-tight">
                    {activeProfile.fullName}
                  </h1>
                  <IconRosetteDiscountCheckFilled
                    size={20}
                    className={cn("shrink-0", theme.accentTextClass)}
                    aria-hidden="true"
                  />
                  <Badge
                    variant="outline"
                    className={cn("text-[11px] font-extrabold px-2.5 py-0.5", pathBadgeClass)}
                  >
                    Jalur {theme.label}
                  </Badge>
                  {activeProfile.role !== activeProfile.fullName && (
                    <Badge
                      variant="outline"
                      className="text-[11px] font-bold px-2.5 py-0.5 bg-[var(--muted)]/80 border-[var(--border)] text-[var(--muted-foreground)]"
                    >
                      {activeProfile.role}
                    </Badge>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-[var(--muted-foreground)] mt-1 max-w-2xl leading-relaxed">
                  {activeProfile.bio}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2.5 text-xs font-semibold text-[var(--muted-foreground)]">
                  <span className="inline-flex items-center gap-1.5">
                    <IconAt size={14} className={theme.accentTextClass} aria-hidden="true" />
                    <span>{activeProfile.username.replace(/^@/, "")}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <IconMail size={14} className={theme.accentTextClass} aria-hidden="true" />
                    <span>{activeProfile.email}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <IconLanguage size={14} className={theme.accentTextClass} aria-hidden="true" />
                    <span>{theme.fullName}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right-aligned Edit Profil Button linking to dedicated /profil/edit page */}
            <div className="sm:pb-1 shrink-0">
              <Button
                variant="outline"
                size="lg"
                nativeButton={false}
                className="h-10 px-4 rounded-xl font-bold border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--muted)] shadow-2xs"
                render={<Link href={`/${path}/profil/edit`} />}
              >
                <IconEdit data-icon="inline-start" aria-hidden="true" />
                <span>Edit Profil</span>
              </Button>
            </div>
          </div>
        </div>

        <Separator className="bg-[var(--border)]" />

        {/* 4-Column Divided KPI Stats Strip (Materi Selesai | Kuis Lulus | Streak | Total Pencapaian) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border)] px-2 sm:px-6 py-2 lg:py-5">
          <div className="flex flex-col items-center justify-center text-center py-3.5 lg:py-1 px-3 border-r border-[var(--border)] lg:border-r-0">
            <p className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-[var(--foreground)] tabular-nums leading-none">
              {stats.materiSelesai}
            </p>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mt-1.5">
              Materi Selesai
            </p>
          </div>

          <div className="flex flex-col items-center justify-center text-center py-3.5 lg:py-1 px-3">
            <p className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-[var(--foreground)] tabular-nums leading-none">
              {stats.kuisLulus}
            </p>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mt-1.5">
              Kuis Lulus
            </p>
          </div>

          <div className="flex flex-col items-center justify-center text-center py-3.5 lg:py-1 px-3 border-r border-[var(--border)] lg:border-r-0">
            <p className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-[var(--foreground)] tabular-nums leading-none">
              {stats.streakHari}
              <span className="text-sm font-bold text-[var(--muted-foreground)] ml-1">
                Hari
              </span>
            </p>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mt-1.5">
              Streak Aktif
            </p>
          </div>

          <div className="flex flex-col items-center justify-center text-center py-3.5 lg:py-1 px-3">
            <p className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-[var(--foreground)] tabular-nums leading-none">
              {stats.pencapaianDiraih}
              <span className="text-sm font-semibold text-[var(--muted-foreground)] ml-1">
                / {stats.pencapaianTotal}
              </span>
            </p>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mt-1.5">
              Total Pencapaian
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================
          ROW 2: 2-COLUMN WORKSPACE (Equal bottom edges via items-stretch)
          LEFT (~59%): Pencapaian Diraih (stretches cleanly) + Keluar / Log Out
          RIGHT (~41%): Progres Belajar + Pengaturan Belajar + Aksesibilitas & Tampilan
         ================================================================ */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.42fr)_minmax(340px,1fr)] gap-5 items-stretch">
        {/* LEFT COLUMN: PENCAPAIAN DIRAIH + LOG OUT */}
        <div className="flex flex-col gap-5 min-w-0">
          <Card
            style={stagger(1)}
            className="isyarat-card-enter skeuo-card flex-1 border-0 ring-0 rounded-[24px] py-0 gap-0 overflow-hidden flex flex-col"
          >
            <CardHeader className="px-5 sm:px-6 pt-5 pb-4 flex-row items-start justify-between gap-3">
              <div>
                <CardTitle className="text-base sm:text-lg font-extrabold text-[var(--foreground)]">
                  Pencapaian Diraih
                </CardTitle>
                <CardDescription className="text-xs text-[var(--muted-foreground)] mt-0.5">
                  Lencana yang sudah berhasil kamu kumpulkan pada jalur {theme.label}.
                </CardDescription>
              </div>
              <CardAction>
                <Button
                  variant="outline"
                  size="sm"
                  nativeButton={false}
                  className="h-9 px-3.5 rounded-xl font-bold border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--muted)]"
                  render={<Link href={`/${path}/pencapaian`} />}
                >
                  <span>Lihat Semua</span>
                </Button>
              </CardAction>
            </CardHeader>

            {/* Filter Toggle + Live Search Toolbar */}
            <div className="px-5 sm:px-6 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <ToggleGroup
                value={[achievementFilter]}
                onValueChange={(values) => {
                  const next = values[0] as ProfileAchievementStatus | undefined
                  if (next) setAchievementFilter(next)
                }}
                variant="outline"
                size="sm"
                className="bg-[var(--muted)] p-0.5 rounded-xl border border-[var(--border)] w-fit"
                aria-label="Filter daftar pencapaian"
              >
                <ToggleGroupItem
                  value="diraih"
                  className="px-3 text-xs font-bold text-[var(--muted-foreground)] border-0 rounded-lg hover:text-[var(--foreground)] aria-pressed:bg-[var(--primary)] aria-pressed:text-[var(--primary-foreground)]"
                >
                  Diraih ({earnedAchievements.length})
                </ToggleGroupItem>
                <ToggleGroupItem
                  value="proses"
                  className="px-3 text-xs font-bold text-[var(--muted-foreground)] border-0 rounded-lg hover:text-[var(--foreground)] aria-pressed:bg-[var(--primary)] aria-pressed:text-[var(--primary-foreground)]"
                >
                  Dalam Proses ({inProgressAchievements.length})
                </ToggleGroupItem>
              </ToggleGroup>

              {/* Working Search Input */}
              <div className="relative w-full sm:w-56">
                <IconSearch
                  size={15}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari pencapaian..."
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
            </div>

            <CardContent className="px-5 sm:px-6 pb-5 flex-1 flex flex-col justify-between gap-5">
              <div>
                {/* Table Column Header Strip (matches clean structured scan of reference Projects card) */}
                <div className="hidden sm:grid sm:grid-cols-[minmax(0,1fr)_124px_86px] gap-3 px-3.5 py-2 rounded-xl bg-[var(--muted)]/65 text-[11px] font-extrabold uppercase tracking-wider text-[var(--muted-foreground)] mb-2">
                  <span>Lencana & Keterangan</span>
                  <span className="text-right">
                    {achievementFilter === "diraih" ? "Diraih Pada" : "Progres"}
                  </span>
                  <span className="text-right">Hadiah</span>
                </div>

                {visibleAchievements.length === 0 ? (
                  <Empty className="border border-[var(--border)] bg-[var(--muted)]/25 py-10">
                    <EmptyHeader>
                      <EmptyMedia variant="icon" className="size-10 rounded-xl bg-[var(--muted)]">
                        <IconTrophy className={theme.accentTextClass} aria-hidden="true" />
                      </EmptyMedia>
                      <EmptyTitle className="font-extrabold text-[var(--foreground)]">
                        Pencapaian tidak ditemukan
                      </EmptyTitle>
                      <EmptyDescription>
                        Tidak ada lencana yang cocok dengan kata kunci &ldquo;{searchQuery}&rdquo;.
                      </EmptyDescription>
                    </EmptyHeader>
                    <EmptyContent>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSearchQuery("")}
                        className="rounded-xl font-bold"
                      >
                        Reset Pencarian
                      </Button>
                    </EmptyContent>
                  </Empty>
                ) : (
                  <div className="flex flex-col divide-y divide-[var(--border)]">
                    {visibleAchievements.map((item) => {
                      const Icon = ACHIEVEMENT_ICONS[item.iconKey]
                      const isEarned = item.status === "diraih"
                      const itemPct =
                        item.progress !== undefined &&
                        item.progressTarget &&
                        item.progressTarget > 0
                          ? Math.round((item.progress / item.progressTarget) * 100)
                          : 0

                      return (
                        <div
                          key={item.id}
                          className="py-4 first:pt-2.5 last:pb-2 flex flex-col sm:grid sm:grid-cols-[minmax(0,1fr)_124px_86px] sm:items-center gap-3 transition-colors"
                        >
                          {/* Badge Medallion + Title + Keterangan */}
                          <div className="flex items-start gap-3.5 min-w-0">
                            <div
                              className={cn(
                                "size-11 rounded-2xl shrink-0 flex items-center justify-center shadow-xs",
                                isEarned
                                  ? cn("bg-gradient-to-br text-white", theme.darkCardGradient)
                                  : "bg-[var(--muted)] text-[var(--muted-foreground)] border border-[var(--border)]"
                              )}
                            >
                              <Icon size={21} stroke={1.9} aria-hidden="true" />
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <p className="text-sm font-extrabold text-[var(--foreground)] leading-snug">
                                  {item.judul}
                                </p>
                                <span className="text-[11px] font-semibold text-[var(--muted-foreground)] px-2 py-0.5 rounded-md bg-[var(--muted)]/80">
                                  {item.kategori}
                                </span>
                              </div>
                              <p className="text-xs text-[var(--muted-foreground)] leading-relaxed mt-1">
                                {item.deskripsi}
                              </p>
                            </div>
                          </div>

                          {/* Earned Date OR In-Progress Meter */}
                          <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-1.5 pl-14 sm:pl-0">
                            {isEarned ? (
                              <>
                                <span className="text-xs font-bold text-[var(--foreground)] tabular-nums">
                                  {item.tanggal}
                                </span>
                                <Badge
                                  variant="outline"
                                  className={cn(
                                    "text-[11px] font-bold px-2 py-0",
                                    pathBadgeClass
                                  )}
                                >
                                  <IconCheck size={12} stroke={2.5} aria-hidden="true" />
                                  <span>Diraih</span>
                                </Badge>
                              </>
                            ) : (
                              <div className="w-full max-w-[140px] sm:max-w-full flex flex-col sm:items-end gap-1">
                                <span className="text-xs font-bold text-[var(--foreground)] tabular-nums">
                                  {item.progress} / {item.progressTarget} {item.progressSatuan}
                                </span>
                                <Progress value={itemPct} className="w-full" />
                              </div>
                            )}
                          </div>

                          {/* XP Reward Pill */}
                          <div className="flex items-center sm:justify-end pl-14 sm:pl-0">
                            <Badge
                              variant="outline"
                              className={cn(
                                "px-2.5 py-0.5 text-xs font-extrabold tabular-nums",
                                isEarned
                                  ? pathBadgeClass
                                  : "bg-[var(--muted)]/70 border-[var(--border)] text-[var(--muted-foreground)]"
                              )}
                            >
                              +{item.xp} XP
                            </Badge>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Next Milestone Strip (fills card gracefully with useful progress when viewing Diraih) */}
              {achievementFilter === "diraih" && !searchQuery && inProgressAchievements.length > 0 && (
                <div className="skeuo-inset rounded-2xl p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--muted-foreground)]">
                      Target Lencana Berikutnya
                    </p>
                    <button
                      type="button"
                      onClick={() => setAchievementFilter("proses")}
                      className={cn(
                        "text-xs font-extrabold hover:underline",
                        theme.accentTextClass
                      )}
                    >
                      Lihat detail
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {inProgressAchievements.map((nextItem) => {
                      const NextIcon = ACHIEVEMENT_ICONS[nextItem.iconKey]
                      const nextPct =
                        nextItem.progress !== undefined &&
                        nextItem.progressTarget &&
                        nextItem.progressTarget > 0
                          ? Math.round((nextItem.progress / nextItem.progressTarget) * 100)
                          : 0

                      return (
                        <div
                          key={nextItem.id}
                          className="rounded-xl bg-[var(--card)] border border-[var(--border)] p-3 flex flex-col gap-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="size-7 rounded-lg bg-[var(--muted)] flex items-center justify-center shrink-0">
                                <NextIcon size={15} className={theme.accentTextClass} aria-hidden="true" />
                              </span>
                              <p className="text-xs font-extrabold text-[var(--foreground)] truncate">
                                {nextItem.judul}
                              </p>
                            </div>
                            <span className={cn("text-[11px] font-extrabold tabular-nums shrink-0", theme.accentTextClass)}>
                              {nextPct}%
                            </span>
                          </div>
                          <Progress value={nextPct} />
                          <p className="text-[11px] font-semibold text-[var(--muted-foreground)] tabular-nums">
                            {nextItem.progress} / {nextItem.progressTarget} {nextItem.progressSatuan} · +{nextItem.xp} XP
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </CardContent>

            <CardFooter className="px-5 sm:px-6 py-3.5 border-t border-[var(--border)] bg-[var(--muted)]/35 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[var(--muted-foreground)]">
                Total{" "}
                <span className="font-extrabold text-[var(--foreground)] tabular-nums">
                  {totalEarnedXp} XP
                </span>{" "}
                terkumpul dari {earnedAchievements.length} pencapaian diraih
              </p>
              <Link
                href={`/${path}/pencapaian`}
                className={cn(
                  "inline-flex items-center gap-1 text-xs font-extrabold hover:underline",
                  theme.accentTextClass
                )}
              >
                <span>Buka halaman pencapaian</span>
                <IconChevronRight size={14} aria-hidden="true" />
              </Link>
            </CardFooter>
          </Card>

          {/* LOG OUT CARD (Positioned cleanly at bottom of LEFT column so both columns end evenly) */}
          <div
            style={stagger(5)}
            className="isyarat-card-enter skeuo-card rounded-[22px] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0"
          >
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-[var(--foreground)]">
                Sesi Akun
              </p>
              <p className="text-xs text-[var(--muted-foreground)] mt-0.5">
                Keluar dari akun aktif saat ini · IsyaratKu v1.0
              </p>
            </div>
            <Button
              variant="outline"
              size="lg"
              onClick={() => setLogoutDialogOpen(true)}
              className={cn(
                "h-10 px-5 rounded-xl font-extrabold transition shrink-0",
                isDark
                  ? "bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border-rose-400/30"
                  : "bg-rose-50/85 hover:bg-rose-100/90 text-rose-600 hover:text-rose-700 border-rose-200/80"
              )}
            >
              <IconLogout data-icon="inline-start" aria-hidden="true" />
              <span>Keluar / Log Out</span>
            </Button>
          </div>
        </div>

        {/* ================================================================
            RIGHT COLUMN: STACKED LEARNING & SETTINGS CARDS
            1. Progres Belajar
            2. Pengaturan Belajar
            3. Aksesibilitas & Tampilan (tanpa Kecepatan Video)
           ================================================================ */}
        <div className="flex flex-col gap-5 min-w-0">
          {/* CARD 1: PROGRES BELAJAR */}
          <Card
            style={stagger(2)}
            className="isyarat-card-enter skeuo-card border-0 ring-0 rounded-[24px] py-0 gap-0 overflow-hidden"
          >
            <CardHeader className="px-5 pt-5 pb-3 flex-row items-center justify-between gap-2">
              <CardTitle className="text-base font-extrabold text-[var(--foreground)]">
                Progres Belajar
              </CardTitle>
              <CardAction>
                <Badge
                  variant="outline"
                  className={cn("text-xs font-extrabold px-2.5 py-0.5", pathBadgeClass)}
                >
                  {theme.label}
                </Badge>
              </CardAction>
            </CardHeader>

            <CardContent className="px-5 pb-5 flex flex-col gap-3">
              <div className="flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-[var(--foreground)]">
                    Jalur {theme.label}
                  </p>
                  <p className="text-xs text-[var(--muted-foreground)] truncate">
                    {theme.fullName}
                  </p>
                </div>
                <p className="text-sm font-extrabold text-[var(--foreground)] tabular-nums shrink-0">
                  <span className={theme.accentTextClass}>{stats.progresPelajaran}</span>
                  <span className="text-xs font-semibold text-[var(--muted-foreground)]">
                    {" "}
                    / {stats.totalPelajaran} pelajaran
                  </span>
                </p>
              </div>

              <Progress value={progressPct} />

              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[var(--muted-foreground)] tabular-nums">
                  {progressPct}% Selesai
                </span>
                <Link
                  href={`/${path}/materi`}
                  className={cn(
                    "inline-flex items-center gap-1 font-extrabold hover:underline",
                    theme.accentTextClass
                  )}
                >
                  <span>Lanjutkan materi</span>
                  <IconChevronRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* CARD 2: PENGATURAN BELAJAR */}
          <Card
            style={stagger(3)}
            className="isyarat-card-enter skeuo-card border-0 ring-0 rounded-[24px] py-0 gap-0 overflow-hidden"
          >
            <CardHeader className="px-5 pt-5 pb-3">
              <CardTitle className="text-base font-extrabold text-[var(--foreground)]">
                Pengaturan Belajar
              </CardTitle>
              <CardDescription className="text-xs text-[var(--muted-foreground)]">
                Sesuaikan jalur fokus, pengingat, dan target durasi harian.
              </CardDescription>
            </CardHeader>

            <CardContent className="px-5 pb-5 flex flex-col gap-4">
              {/* Sistem Utama */}
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[var(--foreground)]">
                    Sistem Utama
                  </p>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    Fokus jalur bahasa isyarat
                  </p>
                </div>
                <ToggleGroup
                  value={[path]}
                  onValueChange={handleSystemToggle}
                  variant="outline"
                  size="sm"
                  className="bg-[var(--muted)] p-0.5 rounded-xl border border-[var(--border)] shrink-0"
                  aria-label="Pilih sistem isyarat utama"
                >
                  <ToggleGroupItem
                    value="SIBI"
                    className="px-3 text-xs font-extrabold text-[var(--muted-foreground)] border-0 rounded-lg hover:text-[var(--foreground)] aria-pressed:bg-[var(--primary)] aria-pressed:text-[var(--primary-foreground)]"
                  >
                    SIBI
                  </ToggleGroupItem>
                  <ToggleGroupItem
                    value="BISINDO"
                    className="px-3 text-xs font-extrabold text-[var(--muted-foreground)] border-0 rounded-lg hover:text-[var(--foreground)] aria-pressed:bg-[var(--primary)] aria-pressed:text-[var(--primary-foreground)]"
                  >
                    BISINDO
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>

              <Separator className="bg-[var(--border)]" />

              {/* Pengingat Harian */}
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[var(--foreground)]">
                    Pengingat Harian
                  </p>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    Notifikasi rutin untuk jadwal latihan
                  </p>
                </div>
                <SettingSwitch
                  checked={reminder}
                  onCheckedChange={setReminder}
                  label="Aktifkan pengingat harian"
                  isDark={isDark}
                />
              </div>

              <Separator className="bg-[var(--border)]" />

              {/* Target Waktu Harian */}
              <div className="flex flex-col gap-2.5">
                <div>
                  <p className="text-sm font-bold text-[var(--foreground)]">
                    Target Waktu Harian
                  </p>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    Durasi latihan yang ingin dicapai setiap hari
                  </p>
                </div>
                <ToggleGroup
                  value={[dailyTarget]}
                  onValueChange={(values) => {
                    const next = values[0] as "5" | "10" | "15" | undefined
                    if (next) setDailyTarget(next)
                  }}
                  variant="outline"
                  spacing={2}
                  className="w-full"
                  aria-label="Pilih target waktu belajar harian"
                >
                  {(["5", "10", "15"] as const).map((minutes) => (
                    <ToggleGroupItem
                      key={minutes}
                      value={minutes}
                      className="flex-1 h-11 rounded-xl border border-[var(--border)] bg-[var(--card)] text-xs font-extrabold text-[var(--muted-foreground)] hover:text-[var(--foreground)] aria-pressed:bg-[var(--primary)] aria-pressed:border-[var(--primary)] aria-pressed:text-[var(--primary-foreground)]"
                    >
                      {minutes} menit
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              </div>
            </CardContent>
          </Card>

          {/* CARD 3: AKSESIBILITAS & TAMPILAN (tanpa Kecepatan Video) */}
          <Card
            style={stagger(4)}
            className="isyarat-card-enter skeuo-card border-0 ring-0 rounded-[24px] py-0 gap-0 overflow-hidden"
          >
            <CardHeader className="px-5 pt-5 pb-3">
              <CardTitle className="text-base font-extrabold text-[var(--foreground)]">
                Aksesibilitas & Tampilan
              </CardTitle>
              <CardDescription className="text-xs text-[var(--muted-foreground)]">
                Atur kenyamanan visual dan pemutaran demo isyarat.
              </CardDescription>
            </CardHeader>

            <CardContent className="px-5 pb-5 flex flex-col gap-4">
              {/* Tampilan Mode (Working Light / Dark Mode) */}
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[var(--foreground)]">
                    Tampilan Mode
                  </p>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    Tema terang atau gelap aplikasi
                  </p>
                </div>
                <ToggleGroup
                  value={[displayMode]}
                  onValueChange={(values) => {
                    const next = values[0] as DisplayThemeMode | undefined
                    if (next) saveStoredThemeMode(next)
                  }}
                  variant="outline"
                  size="sm"
                  className="bg-[var(--muted)] p-0.5 rounded-xl border border-[var(--border)] shrink-0"
                  aria-label="Pilih mode tampilan terang atau gelap"
                >
                  <ToggleGroupItem
                    value="light"
                    className="px-2.5 text-xs font-bold text-[var(--muted-foreground)] border-0 rounded-lg hover:text-[var(--foreground)] aria-pressed:bg-[var(--primary)] aria-pressed:text-[var(--primary-foreground)]"
                  >
                    <IconSun size={14} aria-hidden="true" />
                    <span>Terang</span>
                  </ToggleGroupItem>
                  <ToggleGroupItem
                    value="dark"
                    className="px-2.5 text-xs font-bold text-[var(--muted-foreground)] border-0 rounded-lg hover:text-[var(--foreground)] aria-pressed:bg-[var(--primary)] aria-pressed:text-[var(--primary-foreground)]"
                  >
                    <IconMoon size={14} aria-hidden="true" />
                    <span>Gelap</span>
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>

              <Separator className="bg-[var(--border)]" />

              {/* Putar Ulang Otomatis Video */}
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[var(--foreground)]">
                    Putar Ulang Otomatis
                  </p>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    Ulangi demo video isyarat terus-menerus
                  </p>
                </div>
                <SettingSwitch
                  checked={autoLoop}
                  onCheckedChange={setAutoLoop}
                  label="Aktifkan putar ulang otomatis video isyarat"
                  isDark={isDark}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* ================================================================
          DIALOG 1: KONFIRMASI PINDAH JALUR (SIBI <-> BISINDO)
         ================================================================ */}
      <AlertDialog open={switchDialogOpen} onOpenChange={setSwitchDialogOpen}>
        <AlertDialogContent
          className={cn(
            theme.themeClass,
            isDark && "isyarat-dark",
            "rounded-2xl bg-[var(--popover)] text-[var(--popover-foreground)] border border-[var(--border)] shadow-2xl"
          )}
        >
          <AlertDialogHeader>
            <AlertDialogTitle className="text-base font-extrabold">
              Pindah ke jalur {theme.otherPath}?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-xs sm:text-sm text-[var(--muted-foreground)]">
              Fokus belajarmu akan dialihkan ke halaman Beranda jalur {theme.otherPath}. Kamu
              bisa kembali ke {theme.label} kapan saja.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="bg-[var(--muted)]/40 border-t border-[var(--border)]">
            <AlertDialogCancel className="rounded-xl font-bold">Batal</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmSwitchPath}
              className={cn("rounded-xl font-extrabold", theme.primaryBtnClass)}
            >
              Ya, Pindah ke {theme.otherPath}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* ================================================================
          DIALOG 2: KONFIRMASI LOG OUT
         ================================================================ */}
      <AlertDialog open={logoutDialogOpen} onOpenChange={setLogoutDialogOpen}>
        <AlertDialogContent
          className={cn(
            theme.themeClass,
            isDark && "isyarat-dark",
            "rounded-2xl bg-[var(--popover)] text-[var(--popover-foreground)] border border-[var(--border)] shadow-2xl"
          )}
        >
          <AlertDialogHeader>
            <AlertDialogTitle className="text-base font-extrabold">
              Keluar dari IsyaratKu?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-xs sm:text-sm text-[var(--muted-foreground)]">
              Kamu akan diarahkan kembali ke halaman utama IsyaratKu. Progres belajarmu tetap
              tersimpan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="bg-[var(--muted)]/40 border-t border-[var(--border)]">
            <AlertDialogCancel className="rounded-xl font-bold">Batal</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={handleConfirmLogout}
              className="rounded-xl font-extrabold"
            >
              Ya, Keluar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
