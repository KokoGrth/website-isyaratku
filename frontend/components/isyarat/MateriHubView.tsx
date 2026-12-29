"use client"

import { CSSProperties, useEffect, useState } from "react"
import Link from "next/link"
import {
  IconBook,
  IconClock,
  IconPlayerPlayFilled,
  IconChevronRight,
  IconVideoOff,
  IconTrash,
  IconCategory,
  IconHistory,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  LearningPath,
  ModuleStatus,
  PATH_THEMES,
  WATCHED_EVENT_NAME,
  WatchedVideoRecord,
  clearWatchedVideos,
  getModulesForPath,
  getWatchedVideos,
} from "./path-theme"

const STATUS_MAP: Record<ModuleStatus, { label: string; badgeClass: string }> = {
  lengkap: {
    label: "Lengkap",
    badgeClass: "bg-white/92 text-slate-800 border-slate-200/80",
  },
  pemula: {
    label: "Pemula",
    badgeClass: "bg-white/92 text-slate-800 border-slate-200/80",
  },
  menengah: {
    label: "Menengah",
    badgeClass: "bg-white/92 text-slate-800 border-slate-200/80",
  },
  lanjutan: {
    label: "Lanjutan",
    badgeClass: "bg-white/92 text-slate-800 border-slate-200/80",
  },
}

const stagger = (index: number): CSSProperties =>
  ({ "--stagger": index } as CSSProperties)

export function MateriHubView({ path }: { path: LearningPath }) {
  const theme = PATH_THEMES[path]
  const modules = getModulesForPath(path)

  const [activeTab, setActiveTab] = useState<string>("kategori")
  const [watchedVideos, setWatchedVideos] = useState<WatchedVideoRecord[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    function syncWatched() {
      setWatchedVideos(getWatchedVideos(path))
      setIsLoaded(true)
    }
    syncWatched()
    window.addEventListener(WATCHED_EVENT_NAME, syncWatched)
    window.addEventListener("storage", syncWatched)
    return () => {
      window.removeEventListener(WATCHED_EVENT_NAME, syncWatched)
      window.removeEventListener("storage", syncWatched)
    }
  }, [path])

  function handleClearHistory() {
    clearWatchedVideos(path)
    setWatchedVideos([])
  }

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
      {/* Header Section on Soft Muted Stage */}
      <div
        style={stagger(0)}
        className="isyarat-card-enter flex flex-col sm:flex-row sm:items-end justify-between gap-3"
      >
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--foreground)]">
            Materi {theme.label}
          </h1>
          <p className="text-sm text-[var(--muted-foreground)] mt-1">
            {modules.length} kategori terstruktur · Pilih topik yang ingin kamu pelajari hari ini.
          </p>
        </div>
        <Badge
          variant="outline"
          className={cn("w-fit px-3 py-1 text-xs font-bold shadow-2xs", theme.warmBadgeClass)}
        >
          {theme.fullName}
        </Badge>
      </div>

      {/* 2-TAB VIEW */}
      <Tabs value={activeTab} onValueChange={(val) => setActiveTab(String(val))} className="gap-5">
        <TabsList
          style={stagger(1)}
          className="isyarat-card-enter h-11 p-1 rounded-xl bg-white/75 border border-[var(--border)] shadow-2xs"
        >
          <TabsTrigger
            value="kategori"
            className="px-4 h-9 rounded-lg text-xs sm:text-sm font-bold gap-2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] data-active:bg-[var(--primary)] data-active:text-white"
          >
            <IconCategory size={16} aria-hidden="true" />
            <span>Kategori Materi</span>
          </TabsTrigger>
          <TabsTrigger
            value="lanjut-belajar"
            className="px-4 h-9 rounded-lg text-xs sm:text-sm font-bold gap-2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] data-active:bg-[var(--contra-solid)] data-active:text-white"
          >
            <IconHistory size={16} aria-hidden="true" />
            <span>Lanjut Belajar</span>
            {watchedVideos.length > 0 && (
              <span className="ml-1 px-1.5 py-0.5 rounded-md bg-black/15 text-[11px] font-extrabold leading-none">
                {watchedVideos.length}
              </span>
            )}
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: SEMUA KATEGORI MATERI (Langsung Grid Kategori, Tanpa Progres) */}
        <TabsContent value="kategori" className="flex flex-col gap-4">
          <div
            key={`hdr-${activeTab}`}
            style={stagger(1)}
            className="isyarat-card-enter flex items-center justify-between"
          >
            <h2 className="text-base sm:text-lg font-extrabold text-[var(--foreground)]">
              Semua Kategori Materi {theme.label}
            </h2>
            <span className="text-xs font-semibold text-[var(--muted-foreground)]">
              {modules.length} modul tersedia
            </span>
          </div>

          <div
            key={`grid-${activeTab}`}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {modules.map((mod, idx) => {
              const st = STATUS_MAP[mod.status]
              return (
                <Link
                  key={mod.id}
                  href={`/${path}/materi/${mod.id}`}
                  style={stagger(2 + idx)}
                  className="isyarat-card-enter group isyarat-card-lift skeuo-card rounded-2xl overflow-hidden flex flex-col"
                >
                  <div className="relative h-40 w-full overflow-hidden bg-[var(--muted)]">
                    <img
                      src={mod.thumbnail}
                      alt={mod.title}
                      width={420}
                      height={220}
                      fetchPriority={mod.id === 1 ? "high" : undefined}
                      className="size-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <span
                      className={cn(
                        "absolute top-3 right-3 text-[11px] font-bold px-2.5 py-1 rounded-lg border backdrop-blur-xs",
                        st.badgeClass
                      )}
                    >
                      {st.label}
                    </span>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="text-base font-extrabold text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors">
                        {mod.title}
                      </h3>
                      <p className="text-xs text-[var(--muted-foreground)] mt-1.5 line-clamp-2 leading-relaxed">
                        {mod.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[var(--border)] text-xs font-semibold text-[var(--muted-foreground)]">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <IconBook size={14} aria-hidden="true" />
                          {mod.totalMateri} Materi
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <IconClock size={14} aria-hidden="true" />
                          {mod.durationLabel}
                        </span>
                      </div>
                      <span
                        className={cn(
                          "inline-flex items-center gap-0.5 font-extrabold transition-transform group-hover:translate-x-0.5",
                          theme.warmTextClass
                        )}
                      >
                        <span>Mulai</span>
                        <IconChevronRight size={15} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </TabsContent>

        {/* TAB 2: LANJUT BELAJAR (Grid Video Ditonton + Progres / Empty State) */}
        <TabsContent value="lanjut-belajar" className="flex flex-col gap-5">
          {!isLoaded ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-56 rounded-2xl skeuo-card opacity-70" aria-hidden="true" />
              ))}
            </div>
          ) : watchedVideos.length === 0 ? (
            <Empty
              key={`empty-${activeTab}`}
              style={stagger(1)}
              className="isyarat-card-enter min-h-[360px] rounded-[24px] border border-dashed border-[var(--border)] bg-white/75"
            >
              <EmptyHeader>
                <EmptyMedia
                  variant="icon"
                  className={cn("size-14 rounded-2xl", theme.warmBadgeClass)}
                >
                  <IconVideoOff size={26} aria-hidden="true" />
                </EmptyMedia>
                <EmptyTitle className="text-base sm:text-lg font-extrabold text-[var(--foreground)]">
                  Kamu belum menonton video pembelajaran
                </EmptyTitle>
                <EmptyDescription className="text-sm text-[var(--muted-foreground)]">
                  Buka salah satu modul di Kategori Materi lalu putar video sesinya agar riwayat belajarmu muncul di sini.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button
                  size="lg"
                  className={cn("h-11 px-5 rounded-xl font-extrabold", theme.warmBtnClass)}
                  onClick={() => setActiveTab("kategori")}
                >
                  Pilih Kategori Materi
                </Button>
              </EmptyContent>
            </Empty>
          ) : (
            <div key={`watched-${activeTab}`} className="flex flex-col gap-4">
              <div
                style={stagger(1)}
                className="isyarat-card-enter flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-[var(--foreground)]">
                    Riwayat Video Pembelajaran ({watchedVideos.length})
                  </h2>
                  <p className="text-xs text-[var(--muted-foreground)] mt-0.5">
                    Klik video mana saja untuk melanjutkan dari sesi terakhir yang kamu tonton.
                  </p>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  className="h-9 px-3 rounded-lg text-xs font-bold bg-white/80"
                  onClick={handleClearHistory}
                >
                  <IconTrash data-icon="inline-start" aria-hidden="true" />
                  <span>Bersihkan Riwayat</span>
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {watchedVideos.map((item, idx) => (
                  <Link
                    key={`${item.moduleId}-${item.sessionId}`}
                    href={`/${path}/materi/${item.moduleId}?sesi=${item.sessionId}`}
                    style={stagger(Math.min(2 + idx, 8))}
                    className="isyarat-card-enter group isyarat-card-lift skeuo-card rounded-2xl overflow-hidden flex flex-col"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                      <img
                        src={item.thumbnail}
                        alt={item.sessionTitle}
                        width={420}
                        height={236}
                        className="size-full object-cover opacity-85 group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                      <span
                        className={cn(
                          "absolute inset-0 m-auto size-12 rounded-full flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform",
                          theme.warmBtnClass
                        )}
                      >
                        <IconPlayerPlayFilled size={20} className="ml-0.5" aria-hidden="true" />
                      </span>
                      <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/75 text-white text-[11px] font-bold">
                        {item.durationLabel}
                      </span>
                    </div>

                    <div className="p-4 flex flex-col gap-2">
                      <p className={cn("text-[11px] font-extrabold", theme.warmTextClass)}>
                        {item.moduleTitle}
                      </p>
                      <h3 className="text-sm font-extrabold text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors line-clamp-1">
                        Sesi {item.sessionId}: {item.sessionTitle}
                      </h3>
                      <div className="flex flex-col gap-1.5 pt-1">
                        <Progress value={item.progressPercent} />
                        <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--muted-foreground)]">
                          <span>Terakhir ditonton</span>
                          <span className="tabular-nums">{item.progressPercent}%</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
