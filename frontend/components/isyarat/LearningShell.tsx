"use client"

import { MouseEvent, ReactNode, useRef, useState, useSyncExternalStore } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  IconHome,
  IconMap,
  IconBook,
  IconLetterCase,
  IconTrophy,
  IconAward,
  IconUser,
  IconFlame,
  IconBell,
  IconMenu2,
  IconArrowsExchange,
  IconCheck,
} from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { LearningPath, PATH_THEMES } from "./path-theme"
import {
  getDefaultUserProfile,
  getInitials,
  getServerThemeMode,
  getServerUserProfile,
  readStoredThemeMode,
  readStoredUserProfileRaw,
  resolveAvatarSrc,
  subscribeThemeMode,
  subscribeUserProfile,
} from "./profil-data"
import "./isyarat-shell.css"

interface NavItem {
  icon: React.ElementType
  label: string
  shortLabel: string
  segment: string
}

const NAV_ITEMS: NavItem[] = [
  { icon: IconHome, label: "Beranda", shortLabel: "Beranda", segment: "beranda" },
  { icon: IconMap, label: "Materi", shortLabel: "Materi", segment: "materi" },
  { icon: IconBook, label: "Kamus", shortLabel: "Kamus", segment: "kamus" },
  { icon: IconLetterCase, label: "Alfabet & Angka", shortLabel: "Alfabet", segment: "alfabet" },
  { icon: IconTrophy, label: "Quiz", shortLabel: "Quiz", segment: "quiz" },
  { icon: IconAward, label: "Pencapaian", shortLabel: "Pencapaian", segment: "pencapaian" },
]

function getInitialNotifications(path: LearningPath) {
  return [
    {
      id: 1,
      title: "Streak 7 Hari Tercapai",
      desc: `Kamu rutin berlatih ${path} selama 7 hari berturut-turut.`,
      time: "Baru saja",
      unread: true,
      href: `/${path}/pencapaian`,
    },
    {
      id: 2,
      title: "Sisa 7 Menit Target Harian",
      desc: "Lanjutkan 1 sesi materi singkat untuk menyelesaikan target 20 menit.",
      time: "1 jam lalu",
      unread: true,
      href: `/${path}/materi`,
    },
    {
      id: 3,
      title: "Kosakata Hari Ini: Terima Kasih",
      desc: `Lihat panduan gerakan Terima Kasih pada kamus ${path}.`,
      time: "Kemarin",
      unread: false,
      href: `/${path}/kamus/terimakasih`,
    },
  ]
}

export function LearningShell({
  path,
  children,
}: {
  path: LearningPath
  children: ReactNode
}) {
  const pathname = usePathname()
  const theme = PATH_THEMES[path]
  const isSibi = path === "SIBI"

  const [mobileOpen, setMobileOpen] = useState(false)
  const [notifications, setNotifications] = useState(() => getInitialNotifications(path))
  const [cursorActive, setCursorActive] = useState(false)
  const bgLayerRef = useRef<HTMLDivElement>(null)

  const unreadCount = notifications.filter((n) => n.unread).length

  const allItems: NavItem[] = [
    ...NAV_ITEMS,
    { icon: IconUser, label: "Profil", shortLabel: "Profil", segment: "profil" },
  ]

  const themeMode = useSyncExternalStore(
    subscribeThemeMode,
    readStoredThemeMode,
    getServerThemeMode
  )
  const isDark = themeMode === "dark"

  const storedProfile = useSyncExternalStore(
    subscribeUserProfile,
    readStoredUserProfileRaw,
    getServerUserProfile
  )
  const activeProfile = storedProfile ?? getDefaultUserProfile(path)
  const resolvedAvatar = resolveAvatarSrc(activeProfile.avatarSrc, path)
  const avatarInitials = getInitials(activeProfile.fullName)

  const switchPathHref = `/${theme.otherPath}/beranda`
  const isQuizSplitPage = pathname === `/${path}/quiz`
  const hasCardCascade =
    pathname === `/${path}/beranda` ||
    pathname === `/${path}/materi` ||
    pathname.startsWith(`/${path}/materi/`) ||
    pathname === `/${path}/kamus` ||
    pathname.startsWith(`/${path}/kamus/`) ||
    pathname === `/${path}/alfabet` ||
    pathname.startsWith(`/${path}/alfabet/`) ||
    pathname === `/${path}/pencapaian` ||
    pathname === `/${path}/profil` ||
    pathname.startsWith(`/${path}/profil/`) ||
    isQuizSplitPage

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const el = bgLayerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`)
    el.style.setProperty("--my", `${e.clientY - rect.top}px`)
  }

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
  }

  function markOneRead(id: number) {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    )
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setCursorActive(true)}
      onMouseLeave={() => setCursorActive(false)}
      className={cn(
        theme.themeClass,
        isDark && "isyarat-dark",
        "relative h-screen w-full overflow-hidden bg-[var(--shell-bg)] text-[var(--foreground)] flex flex-col"
      )}
    >
      {/* ================================================================
          FULL-BLEED INTERACTIVE BACKGROUND (Homepage-style Dot Grid + Ambient Glows + Cursor Spotlight)
         ================================================================ */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden z-0"
      >
        {/* Bright Airy Ambient Glow Orbs tailored to SIBI or BISINDO */}
        <div
          className={cn(
            "absolute -top-28 left-[14%] w-[640px] h-[380px] rounded-full blur-3xl",
            isSibi ? "bg-sky-300/45" : "bg-teal-300/45"
          )}
        />
        <div
          className={cn(
            "absolute top-[42%] -left-20 w-[480px] h-[380px] rounded-full blur-3xl",
            isSibi ? "bg-blue-300/35" : "bg-emerald-300/35"
          )}
        />
        <div
          className={cn(
            "absolute -bottom-24 right-[10%] w-[540px] h-[380px] rounded-full blur-3xl",
            isSibi ? "bg-sky-200/45" : "bg-emerald-200/45"
          )}
        />
        <div
          className={cn(
            "absolute top-[18%] right-[6%] w-[400px] h-[320px] rounded-full blur-3xl",
            isSibi ? "bg-cyan-200/40" : "bg-teal-200/40"
          )}
        />

        {/* Radial-Fade Dot Grid */}
        <div className="absolute inset-0 dash-dot-grid" />

        {/* Interactive Cursor-Following Dot Highlight */}
        <div
          className={cn(
            "absolute inset-0 dash-dot-grid-spotlight transition-opacity duration-500",
            cursorActive ? "opacity-100" : "opacity-0"
          )}
        />

        {/* Interactive Cursor-Following Luminous Soft Spotlight */}
        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-500",
            cursorActive ? "opacity-100" : "opacity-0"
          )}
          style={{
            background:
              "radial-gradient(460px circle at var(--mx, 50%) var(--my, 35%), var(--spot-glow-inner), var(--spot-glow-mid) 45%, transparent 72%)",
          }}
        />
      </div>

      {/* Keyboard Skip Link */}
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Lewati ke konten utama
      </a>

      {/* ================================================================
          LIGHT FROSTED GLASS TOP BAR
          LEFT: Mobile Menu + Original Borderless Logo IsyaratKu + Switch Path
          RIGHT: Streak + Notifikasi + Profil
         ================================================================ */}
      <header className="relative px-3 pt-3 sm:px-5 sm:pt-4 shrink-0 z-30">
        <div className="skeuo-topbar h-16 rounded-2xl px-2.5 sm:px-5 flex items-center justify-between gap-2 sm:gap-3">
          {/* TOP BAR LEFT */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink-0">
            {/* Mobile Sheet Trigger */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon-lg"
                    className="md:hidden size-9 sm:size-11 rounded-xl border-[var(--border)] bg-white/80 text-[var(--foreground)] shrink-0"
                    aria-label="Buka menu navigasi"
                  />
                }
              >
                <IconMenu2 aria-hidden="true" />
              </SheetTrigger>
              <SheetContent
                side="left"
                className={cn(
                  theme.themeClass,
                  "w-72 p-0 bg-white/95 backdrop-blur-lg text-[var(--foreground)] border-r border-[var(--border)]"
                )}
              >
                <SheetHeader className="p-5 pb-4 border-b border-[var(--border)]">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={theme.logoSrc}
                      alt=""
                      width={34}
                      height={34}
                      className="size-8.5 object-contain"
                    />
                    <div className="text-left">
                      <SheetTitle className="text-base font-bold tracking-tight">
                        IsyaratKu
                      </SheetTitle>
                      <SheetDescription className={cn("text-xs font-semibold", theme.accentTextClass)}>
                        Jalur {theme.label}
                      </SheetDescription>
                    </div>
                  </div>
                </SheetHeader>

                <div className="p-4 flex flex-col gap-4 flex-1 overflow-y-auto">
                  <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[var(--muted)] border border-[var(--border)]">
                    <span className="py-2 text-center rounded-lg text-xs font-extrabold bg-[var(--primary)] text-white">
                      {theme.label}
                    </span>
                    <Link
                      href={switchPathHref}
                      onClick={() => setMobileOpen(false)}
                      className="py-2 text-center rounded-lg text-xs font-bold text-[var(--muted-foreground)] hover:bg-white transition"
                    >
                      Ke {theme.otherPath}
                    </Link>
                  </div>

                  <nav aria-label="Navigasi utama mobile" className="flex flex-col gap-1">
                    {allItems.map((item) => {
                      const href = `/${path}/${item.segment}`
                      const isActive =
                        pathname === href || pathname.startsWith(`${href}/`)
                      const Icon = item.icon
                      return (
                        <Link
                          key={item.segment}
                          href={href}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            "flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold transition",
                            isActive
                              ? "bg-[var(--primary)] text-white font-bold shadow-sm"
                              : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
                          )}
                        >
                          <Icon size={20} stroke={2} aria-hidden="true" />
                          <span>{item.label}</span>
                        </Link>
                      )
                    })}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>

            {/* Original Borderless Logo matching uploaded reference (exact hand PNG + IsyaratKu text) */}
            <Link
              href={`/${path}/beranda`}
              className="flex items-center gap-2 py-1 pr-1 rounded-xl hover:opacity-85 transition shrink-0"
              aria-label={`IsyaratKu jalur ${theme.label}`}
            >
              <img
                src={theme.logoSrc}
                alt={`Logo IsyaratKu ${theme.label}`}
                width={34}
                height={34}
                className="size-8 sm:size-9 object-contain shrink-0"
              />
              <span className="text-base sm:text-[19px] font-bold tracking-tight text-[var(--foreground)] leading-none">
                IsyaratKu
              </span>
            </Link>

            {/* Switch Path Button */}
            <Link
              href={switchPathHref}
              className={cn(
                "hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-xs font-bold border transition shrink-0",
                isSibi
                  ? "bg-teal-50/90 text-[#0F766E] border-teal-200 hover:bg-teal-100"
                  : "bg-sky-50/90 text-[#0369A1] border-sky-200 hover:bg-sky-100"
              )}
              title={`Beralih dari ${theme.label} ke Beranda jalur ${theme.otherPath}`}
            >
              <IconArrowsExchange size={15} aria-hidden="true" />
              <span>Tukar ke {theme.otherPath}</span>
            </Link>
          </div>

          {/* TOP BAR RIGHT: Streak + Notifikasi + Profil */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Streak Badge in Pure Path Palette */}
            <Link
              href={`/${path}/pencapaian`}
              className={cn(
                "inline-flex items-center gap-1 sm:gap-1.5 h-9 sm:h-11 px-2.5 sm:px-3.5 rounded-full text-xs sm:text-sm font-extrabold transition shrink-0",
                isSibi
                  ? "bg-sky-50/95 hover:bg-sky-100 border border-sky-200 text-[#0369A1]"
                  : "bg-teal-50/95 hover:bg-teal-100 border border-teal-200 text-[#0F766E]"
              )}
              aria-label="Streak belajar 7 hari"
            >
              <IconFlame
                size={15}
                className={cn(
                  "shrink-0 sm:size-[17px]",
                  isSibi ? "text-[#0284C7] fill-[#0284C7]" : "text-[#0D9488] fill-[#0D9488]"
                )}
                aria-hidden="true"
              />
              <span className="whitespace-nowrap">7 Hari</span>
            </Link>

            {/* Interactive Notifications Popover */}
            <Popover>
              <PopoverTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon-lg"
                    className="relative size-9 sm:size-11 rounded-full border-[var(--border)] bg-white/80 text-[var(--foreground)] hover:bg-white shrink-0"
                    aria-label="Buka notifikasi"
                  />
                }
              >
                <IconBell aria-hidden="true" />
                {unreadCount > 0 && (
                  <span
                    className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 size-2 rounded-full ring-2 ring-white"
                    style={{ backgroundColor: "var(--contra-solid)" }}
                    aria-hidden="true"
                  />
                )}
              </PopoverTrigger>
              <PopoverContent
                align="end"
                sideOffset={8}
                className={cn(
                  theme.themeClass,
                  "w-80 p-0 rounded-2xl overflow-hidden bg-[var(--popover)] backdrop-blur-lg text-[var(--popover-foreground)] border-0 ring-0 shadow-xl"
                )}
              >
                <PopoverHeader className="px-4 py-3 border-b border-[var(--border)] flex-row items-center justify-between">
                  <div className="flex items-center gap-2">
                    <PopoverTitle className="text-sm font-extrabold">
                      Notifikasi
                    </PopoverTitle>
                    {unreadCount > 0 && (
                      <Badge variant="outline" className={cn("text-[11px] font-bold", theme.warmBadgeClass)}>
                        {unreadCount} baru
                      </Badge>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={markAllRead}
                      className={cn(
                        "inline-flex items-center gap-1 text-xs font-bold hover:underline",
                        theme.accentTextClass
                      )}
                    >
                      <IconCheck size={14} aria-hidden="true" />
                      <span>Tandai dibaca</span>
                    </button>
                  )}
                </PopoverHeader>
                <div className="divide-y divide-[var(--border)] max-h-72 overflow-y-auto">
                  {notifications.map((notif) => (
                    <Link
                      key={notif.id}
                      href={notif.href}
                      onClick={() => markOneRead(notif.id)}
                      className={cn(
                        "block px-4 py-3 hover:bg-[var(--muted)]/60 transition",
                        notif.unread && "bg-[var(--contra-soft)]/55"
                      )}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-bold text-[var(--foreground)]">{notif.title}</p>
                        {notif.unread && (
                          <span
                            className="size-2 rounded-full shrink-0 mt-1"
                            style={{ backgroundColor: "var(--contra-solid)" }}
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <p className="text-xs text-[var(--muted-foreground)] mt-0.5 leading-relaxed">
                        {notif.desc}
                      </p>
                      <p className="text-[11px] font-medium text-[var(--muted-foreground)]/75 mt-1">
                        {notif.time}
                      </p>
                    </Link>
                  ))}
                </div>
              </PopoverContent>
            </Popover>

            {/* Profile Pill (RIGHT) */}
            <Link
              href={`/${path}/profil`}
              className="flex items-center gap-2 p-1 sm:pl-3 sm:pr-1.5 sm:py-1.5 rounded-full skeuo-topbar-pill hover:bg-white transition shrink-0"
              aria-label={`Buka halaman profil ${activeProfile.fullName}`}
            >
              <div className="hidden sm:flex flex-col text-right leading-tight">
                <span className="text-xs font-extrabold text-[var(--foreground)]">
                  {activeProfile.fullName}
                </span>
                <span className={cn("text-[11px] font-bold", theme.accentTextClass)}>
                  Jalur {theme.label}
                </span>
              </div>
              <Avatar className="size-8 ring-2 ring-white shadow-xs">
                {resolvedAvatar && (
                  <AvatarImage src={resolvedAvatar} alt={`Avatar ${activeProfile.fullName}`} />
                )}
                <AvatarFallback className="text-xs font-bold bg-[var(--primary)] text-[var(--primary-foreground)]">
                  {avatarInitials}
                </AvatarFallback>
              </Avatar>
            </Link>
          </div>
        </div>
      </header>

      {/* ================================================================
          BODY AREA: Frosted Deep Icon Dock + Translucent Glassy Stage
         ================================================================ */}
      <div className="relative flex-1 min-h-0 flex items-stretch gap-3 sm:gap-4 px-3 pb-3 pt-3 sm:px-5 sm:pb-4 z-10">
        {/* FLOATING LEFT ICON-ONLY SIDEBAR DOCK */}
        <aside
          aria-label={`Navigasi ikon jalur ${theme.label}`}
          className="hidden md:flex flex-col items-center justify-center shrink-0 z-20"
        >
          <div className="skeuo-dock rounded-full py-3 px-2 flex flex-col items-center gap-1.5">
            {NAV_ITEMS.map((item) => {
              const href = `/${path}/${item.segment}`
              const isActive =
                pathname === href || pathname.startsWith(`${href}/`)
              const Icon = item.icon

              return (
                <Tooltip key={item.segment}>
                  <TooltipTrigger
                    render={
                      <Link
                        href={href}
                        aria-label={item.label}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "size-11 rounded-full flex items-center justify-center transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",
                          isActive
                            ? "skeuo-dock-active scale-105"
                            : "text-[var(--shell-dock-text)] hover:text-[var(--foreground)] hover:bg-[var(--shell-dock-hover)]"
                        )}
                      />
                    }
                  >
                    <Icon size={20} stroke={isActive ? 2.25 : 1.85} aria-hidden="true" />
                  </TooltipTrigger>
                  <TooltipContent
                    side="right"
                    sideOffset={12}
                    className={cn(
                      theme.themeClass,
                      "bg-white/95 text-[var(--foreground)] border border-[var(--border)] shadow-md"
                    )}
                  >
                    {item.label}
                  </TooltipContent>
                </Tooltip>
              )
            })}

            <Separator className="w-6 my-1 bg-[var(--border)]" />

            {(() => {
              const href = `/${path}/profil`
              const isActive = pathname === href || pathname.startsWith(`${href}/`)
              return (
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Link
                        href={href}
                        aria-label="Profil"
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "size-11 rounded-full flex items-center justify-center transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",
                          isActive
                            ? "skeuo-dock-active scale-105"
                            : "text-[var(--shell-dock-text)] hover:text-[var(--foreground)] hover:bg-[var(--shell-dock-hover)]"
                        )}
                      />
                    }
                  >
                    <IconUser size={20} stroke={isActive ? 2.25 : 1.85} aria-hidden="true" />
                  </TooltipTrigger>
                  <TooltipContent
                    side="right"
                    sideOffset={12}
                    className={cn(
                      theme.themeClass,
                      "bg-white/95 text-[var(--foreground)] border border-[var(--border)] shadow-md"
                    )}
                  >
                    Profil
                  </TooltipContent>
                </Tooltip>
              )
            })()}
          </div>
        </aside>

        {/* TRANSLUCENT FROSTED GLASS STAGE */}
        <main
          id="konten-utama"
          className={cn(
            "flex-1 min-w-0 skeuo-stage rounded-[26px] relative",
            isQuizSplitPage
              ? "overflow-y-auto lg:overflow-hidden"
              : "overflow-y-auto"
          )}
        >
          <div
            key={pathname}
            className={cn(
              isQuizSplitPage ? "pb-24 lg:pb-0 lg:h-full" : "pb-24",
              !hasCardCascade && "isyarat-page-enter"
            )}
          >
            {children}
          </div>
        </main>

        {/* LONG FLOATING BOTTOM LOW BAR (Light Frosted Glass) */}
        <div className="pointer-events-none fixed bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-30 max-w-[calc(100vw-1.5rem)]">
          <nav
            aria-label="Navigasi bilah bawah"
            className="pointer-events-auto skeuo-dock rounded-full p-1.5 flex items-center gap-1 overflow-x-auto no-scrollbar"
          >
            {allItems.map((item) => {
              const href = `/${path}/${item.segment}`
              const isActive =
                pathname === href || pathname.startsWith(`${href}/`)

              return (
                <Link
                  key={item.segment}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "px-3.5 sm:px-4 h-9 rounded-full inline-flex items-center justify-center text-xs sm:text-[13px] font-semibold whitespace-nowrap transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",
                    isActive
                      ? "skeuo-dock-active font-extrabold"
                      : "text-[var(--shell-dock-text)] hover:text-[var(--foreground)] hover:bg-[var(--shell-dock-hover)]"
                  )}
                >
                  {item.shortLabel}
                </Link>
              )
            })}
          </nav>
        </div>
      </div>
    </div>
  )
}
