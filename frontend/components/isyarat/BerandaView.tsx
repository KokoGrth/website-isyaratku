"use client"

import { CSSProperties, PointerEvent, useRef, useState } from "react"
import Link from "next/link"
import {
  IconChevronLeft,
  IconChevronRight,
  IconChevronDown,
  IconPlayerPlayFilled,
  IconFlame,
  IconAlphabetLatin,
  IconHandMove,
  IconHandStop,
  IconUsersGroup,
  IconTrees,
  IconCheck,
} from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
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
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  LearningPath,
  PATH_THEMES,
  getHeroSlides,
  getModulesForPath,
} from "./path-theme"

type WeekPeriod = "minggu-ini" | "minggu-lalu"

const WEEKLY_STUDY: Record<
  WeekPeriod,
  {
    totalMenit: number
    catatan: string
    defaultIdx: number
    data: { hari: string; lengkap: string; menit: number }[]
  }
> = {
  "minggu-ini": {
    totalMenit: 138,
    catatan: "Rata-rata 20 menit per hari",
    defaultIdx: 6,
    data: [
      { hari: "Sen", lengkap: "Senin", menit: 15 },
      { hari: "Sel", lengkap: "Selasa", menit: 22 },
      { hari: "Rab", lengkap: "Rabu", menit: 18 },
      { hari: "Kam", lengkap: "Kamis", menit: 24 },
      { hari: "Jum", lengkap: "Jumat", menit: 16 },
      { hari: "Sab", lengkap: "Sabtu", menit: 20 },
      { hari: "Min", lengkap: "Minggu", menit: 23 },
    ],
  },
  "minggu-lalu": {
    totalMenit: 114,
    catatan: "Aktif 6 hari belajar",
    defaultIdx: 5,
    data: [
      { hari: "Sen", lengkap: "Senin", menit: 12 },
      { hari: "Sel", lengkap: "Selasa", menit: 16 },
      { hari: "Rab", lengkap: "Rabu", menit: 20 },
      { hari: "Kam", lengkap: "Kamis", menit: 14 },
      { hari: "Jum", lengkap: "Jumat", menit: 15 },
      { hari: "Sab", lengkap: "Sabtu", menit: 22 },
      { hari: "Min", lengkap: "Minggu", menit: 15 },
    ],
  },
}

const GESTURE_GUIDE = [
  "Buka telapak tangan kanan dengan jari-jari merapat tepat di depan dagu.",
  "Gerakkan tangan perlahan ke depan dan sedikit ke bawah ke arah lawan bicara.",
  "Sertai senyum ramah dan anggukan lembut untuk menyampaikan rasa syukur.",
]

const stagger = (index: number): CSSProperties =>
  ({ "--stagger": index } as CSSProperties)

export function BerandaView({ path }: { path: LearningPath }) {
  const theme = PATH_THEMES[path]
  const slides = getHeroSlides(path)
  const modules = getModulesForPath(path)
  const continueLessons = modules.slice(0, 3)

  const [slideIdx, setSlideIdx] = useState(0)
  const [gestureOpen, setGestureOpen] = useState(false)
  const [weekPeriod, setWeekPeriod] = useState<WeekPeriod>("minggu-ini")
  const [activeDayIdx, setActiveDayIdx] = useState(WEEKLY_STUDY["minggu-ini"].defaultIdx)

  const dragStartX = useRef<number | null>(null)

  function goPrevSlide() {
    setSlideIdx((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  function goNextSlide() {
    setSlideIdx((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }

  function handlePointerDown(e: PointerEvent<HTMLDivElement>) {
    dragStartX.current = e.clientX
  }

  function handlePointerUp(e: PointerEvent<HTMLDivElement>) {
    if (dragStartX.current === null) return
    const delta = e.clientX - dragStartX.current
    dragStartX.current = null
    if (delta > 45) goPrevSlide()
    else if (delta < -45) goNextSlide()
  }

  const activeSlide = slides[slideIdx]
  const activeWeek = WEEKLY_STUDY[weekPeriod]

  const learningProgressRows = [
    {
      id: 1,
      label: "Sapaan",
      detail: "12 dari 12 sesi",
      percent: 100,
      icon: IconHandStop,
    },
    {
      id: 2,
      label: "Keluarga",
      detail: "7 dari 10 sesi",
      percent: 70,
      icon: IconUsersGroup,
    },
    {
      id: 6,
      label: "Lingkungan",
      detail: "4 dari 11 sesi",
      percent: 35,
      icon: IconTrees,
    },
  ]

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-5">
      {/* Greeting Header on Soft Muted Stage */}
      <section
        style={stagger(0)}
        className="isyarat-card-enter flex flex-col sm:flex-row sm:items-end justify-between gap-2.5"
      >
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--foreground)]">
            Selamat datang kembali, Teman Dengar
          </h1>
          <p className="text-sm text-[var(--muted-foreground)] mt-1">
            Lanjutkan sesi belajar {theme.label} hari ini untuk menjaga ritme latihanmu.
          </p>
        </div>
        <Badge
          variant="outline"
          className={cn("w-fit px-3 py-1 text-xs font-bold shadow-2xs", theme.warmBadgeClass)}
        >
          {theme.fullName}
        </Badge>
      </section>

      {/* ================================================================
          UNIFIED 2-COLUMN DASHBOARD (Zero dead gap, pixel-aligned bottom edges)
          LEFT: Hero Carousel (Focal Dark + Warm CTA) + Lanjut Belajar (3 Soft Ivory cards) + Progres Mingguan
          RIGHT: Learning Progress (3 Soft Ivory cards) + Target Harian & Pencapaian (Focal Dark) + Gesture Hari Ini
         ================================================================ */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.58fr_1fr] gap-5 items-start">
        {/* ══════════════ LEFT COLUMN ══════════════ */}
        <div className="flex flex-col gap-5 min-w-0">
          {/* 1. FOCAL DARK HERO CAROUSEL + WARM SECONDARY CTA */}
          <section
            aria-label="Sorotan agenda dan program IsyaratKu"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            style={stagger(1)}
            className={cn(
              "isyarat-card-enter relative overflow-hidden rounded-[22px] bg-gradient-to-br text-white p-5 sm:p-6 select-none border border-white/15 shadow-lg",
              theme.heroGradient
            )}
          >
            <div
              key={activeSlide.id}
              className="isyarat-panel-enter grid grid-cols-1 md:grid-cols-[1.25fr_0.9fr] gap-5 items-center"
            >
              <div className="flex flex-col gap-3.5 z-10">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-lg bg-white/18 border border-white/25 text-white text-xs font-bold">
                    {activeSlide.tag}
                  </span>
                  <span className="text-xs font-semibold text-white/85 tabular-nums">
                    {slideIdx + 1} / {slides.length}
                  </span>
                </div>

                <div>
                  <h2 className="text-xl sm:text-[26px] font-extrabold tracking-tight leading-tight text-white">
                    {activeSlide.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-white/88 leading-relaxed mt-2 max-w-lg">
                    {activeSlide.description}
                  </p>
                </div>

                <p className="text-xs font-semibold text-white/75">
                  {activeSlide.metaNote}
                </p>

                <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                  <Button
                    size="lg"
                    nativeButton={false}
                    className="h-11 px-5 rounded-xl bg-white text-[var(--foreground)] hover:bg-white/90 font-extrabold shadow-md"
                    render={<Link href={activeSlide.ctaHref} />}
                  >
                    {activeSlide.ctaLabel}
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    nativeButton={false}
                    className="h-11 px-4 rounded-xl bg-white/10 text-white border-white/25 hover:bg-white/20 hover:text-white font-semibold"
                    render={<Link href={activeSlide.secondaryHref} />}
                  >
                    {activeSlide.secondaryLabel}
                  </Button>
                </div>
              </div>

              <div className="relative z-10">
                <div className="overflow-hidden rounded-2xl border border-white/20 bg-black/15 aspect-[4/3] shadow-lg">
                  <img
                    src={activeSlide.image}
                    alt={activeSlide.title}
                    width={480}
                    height={360}
                    fetchPriority="high"
                    className="size-full object-cover"
                    draggable={false}
                  />
                </div>
              </div>
            </div>

            {/* Carousel Controls Bar */}
            <div className="mt-5 pt-3.5 border-t border-white/15 flex items-center justify-between gap-3">
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Pilih slide pengumuman"
              >
                {slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === slideIdx}
                    aria-label={`Tampilkan slide ${idx + 1}: ${slide.title}`}
                    onClick={() => setSlideIdx(idx)}
                    className={cn(
                      "h-2.5 rounded-full transition-all",
                      idx === slideIdx
                        ? "w-8 bg-white"
                        : "w-2.5 bg-white/40 hover:bg-white/70"
                    )}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrevSlide}
                  aria-label="Slide sebelumnya"
                  className="size-10 rounded-full bg-white/12 hover:bg-white/22 border border-white/20 text-white flex items-center justify-center transition"
                >
                  <IconChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNextSlide}
                  aria-label="Slide berikutnya"
                  className="size-10 rounded-full bg-white/12 hover:bg-white/22 border border-white/20 text-white flex items-center justify-center transition"
                >
                  <IconChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>

          {/* 2. LANJUT BELAJAR — 3 SOFT IVORY CARDS (Illustrations blend cleanly!) */}
          <section className="flex flex-col gap-3">
            <div
              style={stagger(2)}
              className="isyarat-card-enter flex items-center justify-between"
            >
              <h2 className="text-base sm:text-lg font-extrabold text-[var(--foreground)]">
                Lanjut Belajar
              </h2>
              <Link
                href={`/${path}/materi`}
                className={cn(
                  "inline-flex items-center gap-1 text-xs sm:text-sm font-bold hover:underline",
                  theme.warmTextClass
                )}
              >
                <span>Lihat Semua Materi</span>
                <IconChevronRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {continueLessons.map((mod, idx) => (
                <Link
                  key={mod.id}
                  href={`/${path}/materi/${mod.id}`}
                  style={stagger(3 + idx)}
                  className="isyarat-card-enter group isyarat-card-lift skeuo-card rounded-2xl overflow-hidden flex flex-col"
                >
                  <div className="relative h-32 w-full overflow-hidden bg-[var(--muted)]">
                    <img
                      src={mod.thumbnail}
                      alt={mod.title}
                      width={320}
                      height={180}
                      className="size-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <span
                      className={cn(
                        "absolute top-3 left-3 size-9 rounded-full flex items-center justify-center shadow-md",
                        idx === 0 ? theme.warmBtnClass : theme.primaryBtnClass
                      )}
                    >
                      <IconPlayerPlayFilled size={14} aria-hidden="true" />
                    </span>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold text-[var(--muted-foreground)]">
                        {mod.totalMateri} Pelajaran · {mod.durationLabel}
                      </p>
                      <h3 className="text-sm font-extrabold mt-1 leading-snug text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors">
                        {mod.title}
                      </h3>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-[var(--muted-foreground)]">Progres</span>
                        <span className={cn("tabular-nums", idx === 0 ? theme.warmTextClass : theme.accentTextClass)}>
                          {mod.progress}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full overflow-hidden bg-[var(--muted)]">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${mod.progress}%`,
                            backgroundColor: idx === 0 ? "var(--contra-solid)" : "var(--primary)",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* 3. PROGRES MINGGUAN (POSISI KIRI — Fixed natural height, never resizes when Gesture Hari Ini expands) */}
          <Card
            style={stagger(6)}
            className="isyarat-card-enter skeuo-card rounded-[22px] ring-0 py-0 overflow-hidden flex flex-col"
          >
            <CardHeader className="p-5 pb-3 flex-col sm:flex-row sm:items-center gap-3">
              <div>
                <CardTitle className="text-base font-extrabold text-[var(--foreground)]">
                  Progres Mingguan
                </CardTitle>
                <CardDescription className="text-xs text-[var(--muted-foreground)] mt-0.5">
                  Total {activeWeek.totalMenit} menit · {activeWeek.catatan}
                </CardDescription>
              </div>
              <CardAction>
                <ToggleGroup
                  value={[weekPeriod]}
                  onValueChange={(values) => {
                    const next = values[0] as WeekPeriod | undefined
                    if (next) {
                      setWeekPeriod(next)
                      setActiveDayIdx(WEEKLY_STUDY[next].defaultIdx)
                    }
                  }}
                  variant="outline"
                  size="sm"
                  className="bg-[var(--muted)] p-0.5 rounded-xl border border-[var(--border)]"
                  aria-label="Pilih periode progres mingguan"
                >
                  <ToggleGroupItem
                    value="minggu-ini"
                    className="px-3 text-xs font-bold text-[var(--muted-foreground)] border-0 rounded-lg hover:text-[var(--foreground)] aria-pressed:bg-[var(--primary)] aria-pressed:text-white"
                  >
                    Minggu Ini
                  </ToggleGroupItem>
                  <ToggleGroupItem
                    value="minggu-lalu"
                    className="px-3 text-xs font-bold text-[var(--muted-foreground)] border-0 rounded-lg hover:text-[var(--foreground)] aria-pressed:bg-[var(--primary)] aria-pressed:text-white"
                  >
                    Minggu Lalu
                  </ToggleGroupItem>
                </ToggleGroup>
              </CardAction>
            </CardHeader>

            <CardContent className="p-5 pt-2 flex flex-col">
              <WeeklyDurationChart
                data={activeWeek.data}
                activeIndex={activeDayIdx}
                onSelect={setActiveDayIdx}
                strokeColor={theme.chartStroke}
                areaTopColor={theme.chartAreaTop}
                pointAccent={theme.chartPointAccent}
                path={path}
              />
            </CardContent>
          </Card>
        </div>

        {/* ══════════════ RIGHT COLUMN ══════════════ */}
        <div className="flex flex-col gap-5 min-w-0">
          {/* 4. LEARNING PROGRESS — 3 SOFT IVORY HORIZONTAL CARDS */}
          <section className="flex flex-col gap-3">
            <div
              style={stagger(1)}
              className="isyarat-card-enter flex items-center justify-between"
            >
              <h2 className="text-base sm:text-lg font-extrabold text-[var(--foreground)]">
                Learning Progress
              </h2>
              <Link
                href={`/${path}/materi`}
                className={cn("text-xs font-bold hover:underline", theme.warmTextClass)}
              >
                Detail Modul
              </Link>
            </div>

            <div className="flex flex-col gap-3">
              {learningProgressRows.map((row, idx) => {
                const Icon = row.icon
                return (
                  <Link
                    key={row.id}
                    href={`/${path}/materi/${row.id}`}
                    style={stagger(2 + idx)}
                    className="isyarat-card-enter group isyarat-card-lift skeuo-card rounded-2xl p-3.5 flex items-center gap-3.5"
                  >
                    <div
                      className={cn(
                        "size-11 rounded-xl flex items-center justify-center shrink-0",
                        idx === 0 ? theme.warmBadgeClass : theme.softBadgeClass
                      )}
                    >
                      <Icon size={20} stroke={2} aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-extrabold text-[var(--foreground)] truncate group-hover:text-[var(--primary)] transition-colors">
                          {row.label}
                        </span>
                        <span
                          className={cn(
                            "text-xs font-extrabold shrink-0 tabular-nums",
                            idx === 0 ? theme.warmTextClass : theme.accentTextClass
                          )}
                        >
                          {row.percent}%
                        </span>
                      </div>
                      <Progress value={row.percent} className="w-full" />
                      <span className="text-[11px] font-medium text-[var(--muted-foreground)]">
                        {row.detail}
                      </span>
                    </div>
                    <IconChevronRight
                      size={17}
                      className="text-[var(--muted-foreground)]/60 group-hover:text-[var(--primary)] transition-colors shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                )
              })}
            </div>
          </section>

          {/* 5. FOCAL DARK CARD: TARGET HARIAN + PENCAPAIAN BARU + WARM SECONDARY RING & CTA */}
          <section
            style={stagger(5)}
            className={cn(
              "isyarat-card-enter rounded-[22px] bg-gradient-to-b text-white p-5 flex flex-col gap-4 border border-white/15 shadow-lg",
              theme.darkCardGradient
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-extrabold text-white">
                  Target Harian
                </h2>
                <p className="text-xs text-white/75 mt-0.5">
                  Ringkasan durasi dan lencana terbarumu
                </p>
              </div>
              <Link
                href={`/${path}/pencapaian`}
                className="text-xs font-bold text-white/90 hover:text-white underline underline-offset-4"
              >
                Pencapaian
              </Link>
            </div>

            {/* Target Ring Dial (Warm Secondary Ring Contrasts Against Cool Dark Card!) */}
            <div className="flex flex-col items-center text-center">
              <div className="relative size-32 flex items-center justify-center">
                <svg viewBox="0 0 128 128" className="size-full -rotate-90" aria-hidden="true">
                  <circle
                    cx="64"
                    cy="64"
                    r="54"
                    fill="none"
                    stroke={theme.ringTrack}
                    strokeWidth="11"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="54"
                    fill="none"
                    stroke={theme.ringStroke}
                    strokeWidth="11"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 54}
                    strokeDashoffset={2 * Math.PI * 54 * (1 - 0.65)}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-extrabold text-white leading-none">
                    65%
                  </span>
                  <span className="text-[11px] font-semibold text-white/80 mt-1">
                    13 / 20 mnt
                  </span>
                </div>
              </div>

              <p className="text-xs text-white/80 mt-2.5 max-w-[230px] leading-relaxed">
                Sisa <strong className="text-white">7 menit</strong> lagi untuk mencapai target belajar hari ini.
              </p>

              <Button
                size="lg"
                nativeButton={false}
                className="w-full h-11 mt-3.5 rounded-xl bg-white text-[var(--foreground)] hover:bg-white/90 font-extrabold shadow-md"
                render={<Link href={`/${path}/quiz`} />}
              >
                Mulai Latihan Hari Ini
              </Button>
            </div>

            <Separator className="bg-white/15" />

            {/* Pencapaian Baru Didapatkan (Inside the SAME Focal Card) */}
            <div className="flex flex-col gap-2.5">
              <p className="text-xs font-bold text-white/80">
                Pencapaian Baru Didapatkan
              </p>
              <div className="grid grid-cols-3 gap-2.5">
                <Link
                  href={`/${path}/pencapaian`}
                  className="rounded-xl bg-white/14 hover:bg-white/22 border border-white/18 p-2.5 flex flex-col items-center text-center gap-1 transition"
                >
                  <div className="size-9 rounded-full bg-white/18 flex items-center justify-center">
                    <IconFlame size={18} className="text-white fill-white" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-extrabold text-white">7 Hari</span>
                  <span className="text-[10px] text-white/80 leading-tight">Streak</span>
                </Link>

                <Link
                  href={`/${path}/pencapaian`}
                  className="rounded-xl bg-white/10 hover:bg-white/16 border border-white/12 p-2.5 flex flex-col items-center text-center gap-1 transition"
                >
                  <div className="size-9 rounded-full bg-white/12 flex items-center justify-center">
                    <IconAlphabetLatin size={18} className="text-white" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-extrabold text-white">A sampai Z</span>
                  <span className="text-[10px] text-white/75 leading-tight">Alfabet</span>
                </Link>

                <Link
                  href={`/${path}/pencapaian`}
                  className="rounded-xl bg-white/10 hover:bg-white/16 border border-white/12 p-2.5 flex flex-col items-center text-center gap-1 transition"
                >
                  <div className="size-9 rounded-full bg-white/12 flex items-center justify-center">
                    <IconHandMove size={18} className="text-white" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-extrabold text-white">Sapaan</span>
                  <span className="text-[10px] text-white/75 leading-tight">Salam</span>
                </Link>
              </div>
            </div>
          </section>

          {/* 6. GESTURE HARI INI (POSISI KANAN — Expands independently without affecting left column) */}
          <Card
            style={stagger(7)}
            className="isyarat-card-enter skeuo-card rounded-[22px] ring-0 py-0 overflow-hidden flex flex-col"
          >
            <CardHeader className="p-5 pb-3">
              <CardTitle className="text-base font-extrabold text-[var(--foreground)]">
                Gesture Hari Ini
              </CardTitle>
              <CardDescription className="text-xs text-[var(--muted-foreground)]">
                Latihan cepat 1 kosakata harian jalur {theme.label}
              </CardDescription>
              <CardAction>
                <Badge variant="outline" className={cn("font-bold", theme.warmBadgeClass)}>
                  {theme.label}
                </Badge>
              </CardAction>
            </CardHeader>

            <CardContent className="p-5 pt-2 flex flex-col gap-3.5">
              <div className="skeuo-warm-inset flex items-center gap-3.5 p-3 rounded-2xl">
                <div className="size-14 rounded-xl overflow-hidden shrink-0 border border-black/8 bg-white">
                  <img
                    src="/salam.jpg"
                    alt="Isyarat Terima Kasih"
                    width={56}
                    height={56}
                    className="size-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-extrabold text-[var(--foreground)]">
                    Terima Kasih
                  </p>
                  <p className="text-xs text-[var(--contra-ink)] font-medium mt-0.5">
                    Sopan santun dasar · 3 langkah praktik
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="outline"
                  size="lg"
                  className="flex-1 h-11 rounded-xl font-bold"
                  onClick={() => setGestureOpen((prev) => !prev)}
                  aria-expanded={gestureOpen}
                >
                  <span>{gestureOpen ? "Tutup Langkah" : "Lihat Langkah"}</span>
                  <IconChevronDown
                    data-icon="inline-end"
                    className={cn("transition-transform", gestureOpen && "rotate-180")}
                    aria-hidden="true"
                  />
                </Button>

                <Button
                  size="lg"
                  nativeButton={false}
                  className={cn("flex-1 h-11 rounded-xl font-extrabold", theme.primaryBtnClass)}
                  render={<Link href={`/${path}/kamus/terimakasih`} />}
                >
                  Pelajari di Kamus
                </Button>
              </div>

              {gestureOpen && (
                <ol className="isyarat-panel-enter flex flex-col gap-2 pt-2.5 border-t border-[var(--border)]">
                  {GESTURE_GUIDE.map((text, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2.5 text-xs text-[var(--foreground)]/85 leading-relaxed"
                    >
                      <span
                        className={cn(
                          "size-5 rounded-full text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5",
                          theme.warmBtnClass
                        )}
                      >
                        {index + 1}
                      </span>
                      <span>{text}</span>
                    </li>
                  ))}
                  <li className="flex items-center gap-1.5 text-xs font-semibold text-[var(--muted-foreground)] pt-1">
                    <IconCheck size={14} className={theme.accentTextClass} aria-hidden="true" />
                    <span>Ulangi gerakan 3 kali dengan tempo perlahan agar mantap.</span>
                  </li>
                </ol>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function WeeklyDurationChart({
  data,
  activeIndex,
  onSelect,
  strokeColor,
  areaTopColor,
  pointAccent,
  path,
}: {
  data: { hari: string; lengkap: string; menit: number }[]
  activeIndex: number
  onSelect: (idx: number) => void
  strokeColor: string
  areaTopColor: string
  pointAccent: string
  path: LearningPath
}) {
  const width = 620
  const height = 165
  const padX = 24
  const padTop = 24
  const padBottom = 14
  const maxVal = 30
  const innerW = width - padX * 2
  const innerH = height - padTop - padBottom
  const stepX = innerW / (data.length - 1)

  const coords = data.map((d, i) => ({
    ...d,
    x: padX + i * stepX,
    y: padTop + innerH - (d.menit / maxVal) * innerH,
  }))

  const linePath = coords.reduce((acc, pt, i, arr) => {
    if (i === 0) return `M ${pt.x},${pt.y}`
    const prev = arr[i - 1]
    const cx = (prev.x + pt.x) / 2
    return `${acc} C ${cx},${prev.y} ${cx},${pt.y} ${pt.x},${pt.y}`
  }, "")

  const areaPath = `${linePath} L ${coords[coords.length - 1].x},${height - padBottom} L ${coords[0].x},${height - padBottom} Z`
  const active = coords[activeIndex] ?? coords[coords.length - 1]
  const gradId = `weeklyGrad-${path}`

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[var(--muted-foreground)] font-medium">
          Pilih hari pada grafik untuk melihat durasi belajar
        </span>
        <span className="font-extrabold text-[var(--contra-ink)] bg-[var(--contra-soft)] border border-[var(--contra-border)] px-3 py-1 rounded-lg tabular-nums">
          {active.lengkap}: {active.menit} menit
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-44 sm:h-48 overflow-visible"
        role="img"
        aria-label={`Grafik durasi belajar mingguan jalur ${path}`}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={areaTopColor} />
            <stop offset="100%" stopColor={areaTopColor} stopOpacity="0" />
          </linearGradient>
        </defs>

        {[10, 20, 30].map((tick) => {
          const y = padTop + innerH - (tick / maxVal) * innerH
          return (
            <line
              key={tick}
              x1={padX}
              y1={y}
              x2={width - padX}
              y2={y}
              stroke="rgba(30, 58, 95, 0.12)"
              strokeDasharray="4 4"
              strokeWidth="1"
            />
          )
        })}

        <path d={areaPath} fill={`url(#${gradId})`} />
        <path
          d={linePath}
          fill="none"
          stroke={strokeColor}
          strokeWidth="3"
          strokeLinecap="round"
        />

        <line
          x1={active.x}
          y1={active.y}
          x2={active.x}
          y2={height - padBottom}
          stroke={pointAccent}
          strokeDasharray="3 3"
          strokeOpacity="0.7"
        />

        {coords.map((pt, i) => {
          const isCurrent = i === activeIndex
          return (
            <g
              key={pt.hari}
              className="cursor-pointer"
              onMouseEnter={() => onSelect(i)}
              onClick={() => onSelect(i)}
            >
              <rect
                x={pt.x - stepX / 2}
                y={padTop - 8}
                width={stepX}
                height={innerH + 16}
                fill="transparent"
              />
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isCurrent ? 6.5 : 4}
                fill={isCurrent ? pointAccent : "#FFFFFF"}
                stroke={isCurrent ? pointAccent : strokeColor}
                strokeWidth={isCurrent ? 3 : 2.2}
              />
            </g>
          )
        })}
      </svg>

      <div className="grid grid-cols-7 gap-1.5">
        {coords.map((pt, i) => {
          const isCurrent = i === activeIndex
          return (
            <button
              key={pt.hari}
              type="button"
              onMouseEnter={() => onSelect(i)}
              onClick={() => onSelect(i)}
              className={cn(
                "py-1.5 rounded-lg text-xs font-bold transition",
                isCurrent
                  ? "bg-[var(--contra-solid)] text-white shadow-xs"
                  : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
              )}
            >
              {pt.hari}
            </button>
          )
        })}
      </div>
    </div>
  )
}
