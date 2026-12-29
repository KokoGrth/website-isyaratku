"use client"

import {
  CSSProperties,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import Link from "next/link"
import {
  IconArrowLeft,
  IconBook,
  IconChevronLeft,
  IconChevronRight,
  IconLayoutGrid,
  IconPlayerPlayFilled,
  IconRefresh,
  IconRotateClockwise,
} from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { LearningPath, PATH_THEMES } from "./path-theme"
import {
  BookKind,
  PolaroidSignItem,
  chunkIntoSpreads,
  getAlfabetItems,
  getAngkaItems,
  getBookChapters,
} from "./alfabet-data"
import "./alfabet-book.css"

type ViewMode = "flashcard" | "grid"
type GridFilter = "semua" | "alfabet" | "angka"
type BookOpenPhase = "approaching" | "opening" | "open"

interface PageTurnState {
  direction: "next" | "prev"
  targetIndex: number
}

function getBookCoverGradient(kind: BookKind, isSibi: boolean): string {
  if (kind === "alfabet") {
    return isSibi
      ? "from-[#075985] via-[#0284c7] to-[#0ea5e9]"
      : "from-[#115e59] via-[#0d9488] to-[#14b8a6]"
  }
  return isSibi
    ? "from-[#1e3a8a] via-[#1d4ed8] to-[#3b82f6]"
    : "from-[#065f46] via-[#059669] to-[#34d399]"
}

function getBookBoardGradient(kind: BookKind, isSibi: boolean): string {
  if (kind === "alfabet") {
    return isSibi
      ? "from-[#075985] via-[#0284c7] to-[#0369a1]"
      : "from-[#115e59] via-[#0d9488] to-[#0f766e]"
  }
  return isSibi
    ? "from-[#1e3a8a] via-[#1d4ed8] to-[#2563eb]"
    : "from-[#065f46] via-[#059669] to-[#047857]"
}

/* Shared Hardcover Front Cover used on both the 2-book shelf AND the 3D opening cover */
function HardcoverCoverFace({
  kind,
  pathLabel,
  isSibi,
  footerLabel,
  showArrow = true,
}: {
  kind: BookKind
  pathLabel: string
  isSibi: boolean
  footerLabel: string
  showArrow?: boolean
}) {
  const isAlfabet = kind === "alfabet"
  return (
    <div
      className={cn(
        "relative size-full rounded-l-[8px] rounded-r-[22px] bg-gradient-to-br text-white overflow-hidden border border-white/20 flex flex-col justify-between p-6 pl-8",
        getBookCoverGradient(kind, isSibi)
      )}
    >
      {/* Realistic Book Spine Seam on Left */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-black/28 via-black/10 to-transparent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-5 w-[1.5px] bg-white/25"
      />
      {/* Moleskine-style Subtle Vertical Elastic Band */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-5 w-3 bg-black/14 border-x border-white/15"
      />

      {/* Cover Header */}
      <div className="relative z-10 pr-5">
        <span className="inline-block px-2.5 py-0.5 rounded-md bg-white/18 border border-white/25 text-[10px] font-extrabold uppercase tracking-wider">
          {isAlfabet ? "Buku 01" : "Buku 02"} · {pathLabel}
        </span>
        <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight leading-tight mt-2.5">
          {isAlfabet ? "Alfabet" : "Angka"}
        </h2>
        <p className="text-xs text-white/85 font-semibold mt-0.5">
          {isAlfabet ? "Huruf A sampai Z · 26 Polaroid" : "Angka 1 sampai 10 · 10 Polaroid"}
        </p>
      </div>

      {/* Mini Polaroid Preview Stuck on the Book Cover */}
      <div className="relative z-10 my-auto flex justify-center pr-4">
        <div
          className={cn(
            "relative w-28 sm:w-32 bg-white rounded-[4px] p-2 pb-3 shadow-lg transition-transform duration-300",
            isAlfabet
              ? "-rotate-[4deg] group-hover:-rotate-[1deg] group-hover:scale-105"
              : "rotate-[4deg] group-hover:rotate-[1deg] group-hover:scale-105"
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "polaroid-washi-tape absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-3.5",
              isAlfabet ? "rotate-[3deg]" : "-rotate-[3deg]"
            )}
          />
          <div
            className={cn(
              "aspect-square rounded-[2px] flex items-center justify-center text-4xl sm:text-5xl",
              isAlfabet
                ? isSibi
                  ? "bg-sky-50"
                  : "bg-teal-50"
                : isSibi
                  ? "bg-blue-50"
                  : "bg-emerald-50"
            )}
          >
            <span aria-hidden="true">{isAlfabet ? "✊" : "☝️"}</span>
          </div>
          <p className="font-handwriting text-lg sm:text-xl font-bold text-slate-800 text-center leading-none mt-1.5">
            {isAlfabet ? "A - Z" : "1 - 10"}
          </p>
        </div>
      </div>

      {/* Footer Prompt */}
      <div className="relative z-10 pr-5 flex items-center justify-between text-xs font-extrabold text-white">
        <span>{footerLabel}</span>
        {showArrow && (
          <IconChevronRight
            size={16}
            className="transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  )
}

const stagger = (index: number): CSSProperties =>
  ({ "--stagger": index } as CSSProperties)

const REST_TILTS = [-2.4, 1.8, -1.3, 2.2, -1.9, 1.4, -2.1]

function splitIntoRopeRows(
  items: PolaroidSignItem[],
  rowSizes: number[]
): PolaroidSignItem[][] {
  const rows: PolaroidSignItem[][] = []
  let cursor = 0
  for (const size of rowSizes) {
    if (cursor >= items.length) break
    rows.push(items.slice(cursor, cursor + size))
    cursor += size
  }
  if (cursor < items.length) {
    rows.push(items.slice(cursor))
  }
  return rows
}

/* ==========================================================================
   POLAROID CARD INSIDE THE OPEN SCRAPBOOK PAGE (Taped + Handwritten + Flippable)
   ========================================================================== */
function BookPolaroidCard({
  item,
  pageNumber,
  path,
  isSibi,
  isFlipped,
  onToggleFlip,
  side,
  interactive = true,
}: {
  item: PolaroidSignItem
  pageNumber: number
  path: LearningPath
  isSibi: boolean
  isFlipped: boolean
  onToggleFlip?: () => void
  side: "left" | "right"
  interactive?: boolean
}) {
  const cardTilt = side === "left" ? "-rotate-[1.4deg]" : "rotate-[1.4deg]"
  const tapeTilt = side === "left" ? "-rotate-[3deg]" : "rotate-[3deg]"

  return (
    <div className="relative flex flex-col items-center justify-center w-full h-full px-4 py-5 sm:px-6 sm:py-6">
      {/* Subtle Notebook Page Corner Header */}
      <div className="w-full flex items-center justify-between text-[11px] font-semibold text-slate-400 mb-3 select-none">
        <span>{item.kind === "alfabet" ? "Album Alfabet" : "Album Angka"}</span>
        <span className="tabular-nums">Hal. {String(pageNumber).padStart(2, "0")}</span>
      </div>

      {/* Polaroid Photo Card Wrapper with Washi Tape (Generous proportions so zero text ever clips) */}
      <div
        className={cn(
          "polaroid-scene relative w-full max-w-[292px] h-[388px] transition-transform duration-300",
          !isFlipped && cardTilt,
          interactive && "hover:rotate-0"
        )}
      >
        {/* Translucent Washi Tape Strip Holding Polaroid on the Page */}
        <span
          aria-hidden="true"
          className={cn(
            "polaroid-washi-tape pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 z-20 w-20 h-6 rounded-[2px]",
            tapeTilt
          )}
        />

        <button
          type="button"
          disabled={!interactive}
          onClick={onToggleFlip}
          aria-pressed={interactive ? isFlipped : undefined}
          aria-label={
            isFlipped
              ? `Balik kertas polaroid ${item.sublabel} ke sisi foto`
              : `Balik kertas polaroid ${item.sublabel} untuk melihat penjelasan gerakan`
          }
          className={cn(
            "polaroid-flipper block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] rounded-[4px]",
            interactive && "cursor-pointer",
            isFlipped && "is-flipped"
          )}
        >
          {/* FRONT OF POLAROID PAPER */}
          <div className="polaroid-face rounded-[4px] p-3.5 pb-4 border border-slate-200/90 flex flex-col justify-between">
            {/* Inner Glossy Photo Area */}
            <div
              className={cn(
                "relative w-full h-[252px] rounded-[3px] overflow-hidden flex flex-col items-center justify-center border border-slate-200/75",
                isSibi
                  ? "bg-gradient-to-b from-[#e0f2fe] via-[#f0f9ff] to-[#dbeafe]"
                  : "bg-gradient-to-b from-[#ccfbf1] via-[#f0fdfa] to-[#d1fae5]"
              )}
            >
              {/* Clear Letter / Number Pill Top-Left */}
              <span
                className={cn(
                  "absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md bg-white/90 border border-slate-200/80 shadow-2xs text-sm font-extrabold leading-snug",
                  isSibi ? "text-[#0369a1]" : "text-[#0f766e]"
                )}
              >
                {item.label}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-2.5 right-2.5 text-[11px] font-bold tabular-nums opacity-65",
                  isSibi ? "text-[#0369a1]" : "text-[#0f766e]"
                )}
              >
                #{String(pageNumber).padStart(2, "0")}
              </span>

              <span className="text-[78px] sm:text-[86px] leading-none drop-shadow-xs select-none">
                {item.emoji}
              </span>
            </div>

            {/* Thick Polaroid Bottom Chin with Clear Human Handwriting (NO truncate / NO leading-none) */}
            <div className="pt-3 px-1 flex items-end justify-between gap-2">
              <div className="min-w-0">
                <p className="font-handwriting text-[26px] leading-[1.2] text-slate-900">
                  {item.sublabel}
                </p>
                <p className="font-handwriting text-[15px] leading-[1.25] text-slate-500 mt-0.5">
                  Isyarat {path}
                </p>
              </div>
              <span
                className={cn(
                  "font-handwriting text-[15px] leading-[1.25] inline-flex items-center gap-1 shrink-0 pb-0.5",
                  isSibi ? "text-[#0284c7]" : "text-[#0d9488]"
                )}
              >
                <IconRotateClockwise size={14} aria-hidden="true" />
                <span>balik</span>
              </span>
            </div>
          </div>

          {/* BACK OF POLAROID PAPER (Clear Handwritten Explanation & Steps — Zero Clipping) */}
          <div className="polaroid-face polaroid-back rounded-[4px] p-4 border border-slate-200/90 flex flex-col justify-between">
            <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar pr-0.5">
              <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-200/80">
                <p
                  className={cn(
                    "font-handwriting text-[23px] leading-[1.2]",
                    isSibi ? "text-[#0369a1]" : "text-[#0f766e]"
                  )}
                >
                  {item.sublabel}
                </p>
                <span className="font-handwriting text-[14px] leading-[1.2] text-slate-500">
                  Jalur {path}
                </span>
              </div>

              <p className="font-handwriting text-[15.5px] text-slate-600 leading-[1.35] mt-2">
                {item.note}
              </p>

              <ol className="mt-2.5 flex flex-col gap-2">
                {item.steps.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 font-handwriting text-[15.5px] text-slate-800 leading-[1.38]"
                  >
                    <span
                      className={cn(
                        "font-sans text-[10px] font-extrabold size-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-white",
                        isSibi ? "bg-[#0284c7]" : "bg-[#0d9488]"
                      )}
                    >
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="pt-2 mt-2 border-t border-dashed border-slate-300/80 flex items-center justify-between shrink-0">
              <span className="font-handwriting text-[14px] leading-[1.2] text-slate-500">
                IsyaratKu · #{String(pageNumber).padStart(2, "0")}
              </span>
              <span
                className={cn(
                  "font-handwriting text-[14px] leading-[1.2] inline-flex items-center gap-1",
                  isSibi ? "text-[#0284c7]" : "text-[#0d9488]"
                )}
              >
                <IconRotateClockwise size={13} aria-hidden="true" />
                <span>sisi foto</span>
              </span>
            </div>
          </div>
        </button>
      </div>

      {/* Quiet Handwritten Helper Below Polaroid */}
      <p className="font-handwriting text-[16px] leading-[1.3] text-slate-500 mt-3 text-center select-none">
        {isFlipped ? "Klik kertas foto untuk kembali ke depan" : "Klik foto polaroid untuk melihat cara membentuknya"}
      </p>
    </div>
  )
}

/* ==========================================================================
   MAIN ALFABET & ANGKA VIEW (Shared for SIBI & BISINDO)
   ========================================================================== */
export function AlfabetView({ path }: { path: LearningPath }) {
  const theme = PATH_THEMES[path]
  const isSibi = path === "SIBI"

  const alfabetItems = useMemo(() => getAlfabetItems(path), [path])
  const angkaItems = useMemo(() => getAngkaItems(path), [path])

  // Mode: "flashcard" (2 Books -> Open 3D Page-Turning Book) | "grid" (Hanging Polaroids on Strings)
  const [mode, setMode] = useState<ViewMode>("flashcard")

  // Book mode state
  const [activeBook, setActiveBook] = useState<BookKind | null>(null)
  const [bookOpenPhase, setBookOpenPhase] = useState<BookOpenPhase>("open")
  const [bookOpenCycle, setBookOpenCycle] = useState(0)
  const [spreadIndex, setSpreadIndex] = useState(0)
  const [mobileIndex, setMobileIndex] = useState(0)
  const [mobileDir, setMobileDir] = useState<"next" | "prev">("next")
  const [turning, setTurning] = useState<PageTurnState | null>(null)
  const [flippedBookIds, setFlippedBookIds] = useState<string[]>([])
  const turnTimerRef = useRef<number | null>(null)
  const openStepTimerRef = useRef<number | null>(null)
  const openDoneTimerRef = useRef<number | null>(null)

  // Grid mode (Hanging Polaroids on Strings) state
  const [gridFilter, setGridFilter] = useState<GridFilter>("semua")
  const [hangCycle, setHangCycle] = useState(0)
  const [isEmerging, setIsEmerging] = useState(false)
  const [flippedHangIds, setFlippedHangIds] = useState<string[]>([])
  const alfabetOriginRef = useRef<HTMLDivElement>(null)
  const angkaOriginRef = useRef<HTMLDivElement>(null)
  const hangCardRefs = useRef<Map<string, HTMLDivElement>>(new Map())
  const emergeTimerRef = useRef<number | null>(null)

  const activeItems = useMemo(
    () => (activeBook === "angka" ? angkaItems : alfabetItems),
    [activeBook, alfabetItems, angkaItems]
  )
  const spreads = useMemo(() => chunkIntoSpreads(activeItems), [activeItems])
  const chapters = useMemo(
    () => (activeBook ? getBookChapters(activeBook, isSibi) : []),
    [activeBook, isSibi]
  )

  const toggleBookFlip = useCallback((id: string) => {
    setFlippedBookIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }, [])

  const toggleHangFlip = useCallback((id: string) => {
    setFlippedHangIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }, [])

  const clearBookTimers = useCallback(() => {
    if (turnTimerRef.current) {
      window.clearTimeout(turnTimerRef.current)
      turnTimerRef.current = null
    }
    if (openStepTimerRef.current) {
      window.clearTimeout(openStepTimerRef.current)
      openStepTimerRef.current = null
    }
    if (openDoneTimerRef.current) {
      window.clearTimeout(openDoneTimerRef.current)
      openDoneTimerRef.current = null
    }
  }, [])

  function handleOpenBook(kind: BookKind) {
    clearBookTimers()
    setActiveBook(kind)
    setSpreadIndex(0)
    setMobileIndex(0)
    setTurning(null)
    setFlippedBookIds([])
    setBookOpenCycle((c) => c + 1)

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (prefersReduced) {
      setBookOpenPhase("open")
      return
    }

    // Stage 1: Closed chosen book approaches toward the viewer
    setBookOpenPhase("approaching")

    // Stage 2: Front cover slowly swings open 180deg across the spine
    openStepTimerRef.current = window.setTimeout(() => {
      setBookOpenPhase("opening")
      openStepTimerRef.current = null
    }, 640)

    // Stage 3: Seamlessly enter interactive open spread
    openDoneTimerRef.current = window.setTimeout(() => {
      setBookOpenPhase("open")
      openDoneTimerRef.current = null
    }, 1560)
  }

  function handleCloseBook() {
    clearBookTimers()
    setActiveBook(null)
    setBookOpenPhase("open")
    setSpreadIndex(0)
    setMobileIndex(0)
    setTurning(null)
    setFlippedBookIds([])
  }

  const triggerTurnTo = useCallback(
    (targetIndex: number) => {
      if (bookOpenPhase !== "open" || turning !== null) return
      if (targetIndex < 0 || targetIndex >= spreads.length) return
      if (targetIndex === spreadIndex) return

      const direction: "next" | "prev" = targetIndex > spreadIndex ? "next" : "prev"
      setTurning({ direction, targetIndex })
      setMobileIndex(targetIndex * 2)
      setMobileDir(direction)

      if (turnTimerRef.current) window.clearTimeout(turnTimerRef.current)
      turnTimerRef.current = window.setTimeout(() => {
        setSpreadIndex(targetIndex)
        setTurning(null)
        turnTimerRef.current = null
      }, 700)
    },
    [bookOpenPhase, spreadIndex, spreads.length, turning]
  )

  // Keyboard ArrowLeft / ArrowRight page turning while book is fully open
  useEffect(() => {
    if (mode !== "flashcard" || !activeBook || bookOpenPhase !== "open") return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowRight") {
        e.preventDefault()
        triggerTurnTo(spreadIndex + 1)
      } else if (e.key === "ArrowLeft") {
        e.preventDefault()
        triggerTurnTo(spreadIndex - 1)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [mode, activeBook, bookOpenPhase, spreadIndex, triggerTurnTo])

  function handleSwitchMode(nextMode: ViewMode) {
    if (nextMode === mode) return
    setMode(nextMode)
    if (nextMode === "grid") {
      setFlippedHangIds([])
      setIsEmerging(false)
      setHangCycle((c) => c + 1)
    }
  }

  function handleChangeGridFilter(next: GridFilter) {
    if (next === gridFilter) return
    setGridFilter(next)
    setFlippedHangIds([])
    setIsEmerging(false)
    setHangCycle((c) => c + 1)
  }

  function handleRehangPolaroids() {
    setFlippedHangIds([])
    setIsEmerging(false)
    setHangCycle((c) => c + 1)
  }

  // Rope sections for Hanging Clothesline Grid
  const ropeSections = useMemo(() => {
    const sections: {
      id: string
      title: string
      kind: BookKind
      rows: PolaroidSignItem[][]
    }[] = []

    if (gridFilter === "semua" || gridFilter === "alfabet") {
      sections.push({
        id: "alfabet-ropes",
        title: "Polaroid dari Buku Alfabet (A - Z)",
        kind: "alfabet",
        rows: splitIntoRopeRows(alfabetItems, [6, 5, 5, 5, 5]),
      })
    }
    if (gridFilter === "semua" || gridFilter === "angka") {
      sections.push({
        id: "angka-ropes",
        title: "Polaroid dari Buku Angka (1 - 10)",
        kind: "angka",
        rows: splitIntoRopeRows(angkaItems, [5, 5]),
      })
    }
    return sections
  }, [gridFilter, alfabetItems, angkaItems])

  const visibleGridItems = useMemo(
    () => ropeSections.flatMap((sec) => sec.rows.flat()),
    [ropeSections]
  )

  // Measure exact FLIP vectors so each hanging Polaroid flies out of its source book
  // (Buku Alfabet or Buku Angka) and lands clipped onto its clothesline string.
  useLayoutEffect(() => {
    if (mode !== "grid" || hangCycle === 0) return

    const alfabetOrigin = alfabetOriginRef.current?.getBoundingClientRect()
    const angkaOrigin = angkaOriginRef.current?.getBoundingClientRect()
    if (!alfabetOrigin && !angkaOrigin) return

    const count = visibleGridItems.length
    const stepMs = count > 20 ? 32 : 52

    visibleGridItems.forEach((item, idx) => {
      const cardEl = hangCardRefs.current.get(item.id)
      if (!cardEl) return

      const originRect =
        item.kind === "alfabet" ? alfabetOrigin ?? angkaOrigin : angkaOrigin ?? alfabetOrigin
      if (!originRect) return

      const cardRect = cardEl.getBoundingClientRect()
      const dx = Math.round(
        originRect.left + originRect.width / 2 - (cardRect.left + cardRect.width / 2)
      )
      const dy = Math.round(
        originRect.top + originRect.height / 2 - (cardRect.top + cardRect.height / 2)
      )
      const spin = ((idx % 7) - 3) * 5

      cardEl.style.setProperty("--fly-dx", `${dx}px`)
      cardEl.style.setProperty("--fly-dy", `${dy}px`)
      cardEl.style.setProperty("--fly-spin", `${spin}deg`)
      cardEl.style.setProperty("--fly-delay", `${idx * stepMs}ms`)
    })

    setIsEmerging(true)
    if (emergeTimerRef.current) window.clearTimeout(emergeTimerRef.current)
    const totalMs = Math.max(count - 1, 0) * stepMs + 840
    emergeTimerRef.current = window.setTimeout(() => {
      setIsEmerging(false)
    }, totalMs)

    return () => {
      if (emergeTimerRef.current) window.clearTimeout(emergeTimerRef.current)
    }
    // Re-runs only when switching into Grid mode, changing filter, or clicking Gantung Ulang
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, hangCycle])

  useEffect(() => {
    return () => {
      clearBookTimers()
      if (emergeTimerRef.current) window.clearTimeout(emergeTimerRef.current)
    }
  }, [clearBookTimers])

  // Compute current visible spread pages (static base + turning leaf)
  const currentSpread = spreads[spreadIndex] ?? [activeItems[0], null]
  const targetSpread = turning ? spreads[turning.targetIndex] : null

  const leftBaseItem =
    turning?.direction === "prev" && targetSpread ? targetSpread[0] : currentSpread[0]
  const leftBasePageNum =
    turning?.direction === "prev" && turning ? turning.targetIndex * 2 + 1 : spreadIndex * 2 + 1

  const rightBaseItem =
    turning?.direction === "next" && targetSpread ? targetSpread[1] : currentSpread[1]
  const rightBasePageNum =
    turning?.direction === "next" && turning ? turning.targetIndex * 2 + 2 : spreadIndex * 2 + 2

  const mobileCurrentItem = activeItems[mobileIndex] ?? activeItems[0]

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
      {/* ================================================================
          PAGE HEADER + MODE SWITCH (Buku Flashcard vs Tali Polaroid Grid)
         ================================================================ */}
      <header
        style={stagger(0)}
        className="isyarat-card-enter flex flex-col lg:flex-row lg:items-end justify-between gap-4"
      >
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--foreground)]">
            Alfabet & Angka {theme.label}
          </h1>
          <p className="text-sm text-[var(--muted-foreground)] mt-1">
            {mode === "flashcard"
              ? activeBook
                ? "Buka halaman buku dan klik kertas polaroid untuk membalik penjelasannya."
                : "Pilih salah satu buku album untuk belajar huruf dan angka halaman demi halaman."
              : "Seluruh kertas foto polaroid dari kedua buku tergantung rapi di tali. Klik foto mana saja untuk membaliknya."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Mode Switch: Flashcard (Buku) vs Grid (Gantung Tali) */}
          <ToggleGroup
            value={[mode]}
            onValueChange={(values) => {
              const next = values[0] as ViewMode | undefined
              if (next) handleSwitchMode(next)
            }}
            variant="outline"
            size="sm"
            aria-label="Pilih mode tampilan alfabet dan angka"
            className="bg-white/80 p-1 rounded-xl border border-[var(--border)] shadow-2xs"
          >
            <ToggleGroupItem
              value="flashcard"
              className="h-9 px-3.5 rounded-lg text-xs font-bold gap-1.5 text-[var(--muted-foreground)] border-0 hover:text-[var(--foreground)] aria-pressed:bg-[var(--primary)] aria-pressed:text-white"
            >
              <IconBook size={15} aria-hidden="true" />
              <span>Flashcard (Buku)</span>
            </ToggleGroupItem>
            <ToggleGroupItem
              value="grid"
              className="h-9 px-3.5 rounded-lg text-xs font-bold gap-1.5 text-[var(--muted-foreground)] border-0 hover:text-[var(--foreground)] aria-pressed:bg-[var(--primary)] aria-pressed:text-white"
            >
              <IconLayoutGrid size={15} aria-hidden="true" />
              <span>Grid (Tali Foto)</span>
            </ToggleGroupItem>
          </ToggleGroup>

          <Button
            variant="outline"
            size="lg"
            nativeButton={false}
            className="h-11 px-4 rounded-xl font-bold bg-white/85 hover:bg-white"
            render={<Link href={`/${path}/alfabet/video`} />}
          >
            <IconPlayerPlayFilled data-icon="inline-start" aria-hidden="true" />
            <span>Video Lengkap</span>
          </Button>
        </div>
      </header>

      {/* ================================================================
          MODE 1: FLASHCARD — TWO BOOKS (VIDEO 1) -> OPEN FLIPBOOK (VIDEO 2)
         ================================================================ */}
      {mode === "flashcard" && !activeBook && (
        <section
          aria-label={`Pilihan buku alfabet dan angka ${theme.label}`}
          className="book-shelf-scene py-6 sm:py-10 flex flex-col items-center gap-8"
        >
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14">
            {/* BOOK 1: BUKU ALFABET A - Z */}
            <div style={stagger(1)} className="isyarat-card-enter">
              <button
                type="button"
                onClick={() => handleOpenBook("alfabet")}
                aria-label={`Buka Buku Alfabet A sampai Z jalur ${theme.label}`}
                className="hardcover-book group relative w-[238px] sm:w-[272px] h-[328px] sm:h-[368px] rounded-l-[8px] rounded-r-[22px] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-4"
              >
                {/* Stacked Cream Paper Edge on the Right */}
                <span
                  aria-hidden="true"
                  className="hardcover-pages-edge pointer-events-none absolute top-2.5 bottom-2.5 -right-2.5 w-3.5 rounded-r-[6px] border-y border-r border-slate-300/90"
                />

                <HardcoverCoverFace
                  kind="alfabet"
                  pathLabel={theme.label}
                  isSibi={isSibi}
                  footerLabel="Buka Halaman Buku"
                />
              </button>
            </div>

            {/* BOOK 2: BUKU ANGKA 1 - 10 */}
            <div style={stagger(2)} className="isyarat-card-enter">
              <button
                type="button"
                onClick={() => handleOpenBook("angka")}
                aria-label={`Buka Buku Angka 1 sampai 10 jalur ${theme.label}`}
                className="hardcover-book group relative w-[238px] sm:w-[272px] h-[328px] sm:h-[368px] rounded-l-[8px] rounded-r-[22px] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-4"
              >
                {/* Stacked Cream Paper Edge on the Right */}
                <span
                  aria-hidden="true"
                  className="hardcover-pages-edge pointer-events-none absolute top-2.5 bottom-2.5 -right-2.5 w-3.5 rounded-r-[6px] border-y border-r border-slate-300/90"
                />

                <HardcoverCoverFace
                  kind="angka"
                  pathLabel={theme.label}
                  isSibi={isSibi}
                  footerLabel="Buka Halaman Buku"
                />
              </button>
            </div>
          </div>

          <p
            style={stagger(3)}
            className="isyarat-card-enter text-xs sm:text-sm font-medium text-[var(--muted-foreground)] text-center max-w-md"
          >
            Klik salah satu buku untuk membuka lembarannya, atau pindah ke mode{" "}
            <strong className="text-[var(--foreground)]">Grid (Tali Foto)</strong> untuk melihat seluruh polaroid tergantung sekaligus.
          </p>
        </section>
      )}

      {/* ================================================================
          MODE 1B: OPEN 3D PAGE-TURNING SCRAPBOOK (VIDEO 2)
         ================================================================ */}
      {mode === "flashcard" && activeBook && (
        <section
          aria-label={`Buku ${activeBook === "alfabet" ? "Alfabet" : "Angka"} terbuka`}
          className="flex flex-col gap-4"
        >
          {/* Book Toolbar */}
          <div
            style={stagger(0)}
            className="isyarat-card-enter flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                size="lg"
                onClick={handleCloseBook}
                className="h-10 px-3.5 rounded-xl font-bold bg-white/85 hover:bg-white"
              >
                <IconArrowLeft data-icon="inline-start" aria-hidden="true" />
                <span>Pilih Buku</span>
              </Button>

              <ToggleGroup
                value={[activeBook]}
                onValueChange={(values) => {
                  const next = values[0] as BookKind | undefined
                  if (next && next !== activeBook) handleOpenBook(next)
                }}
                variant="outline"
                size="sm"
                aria-label="Ganti buku aktif"
                className="bg-white/80 p-1 rounded-xl border border-[var(--border)]"
              >
                <ToggleGroupItem
                  value="alfabet"
                  className="h-8 px-3 rounded-lg text-xs font-bold text-[var(--muted-foreground)] border-0 aria-pressed:bg-[var(--primary)] aria-pressed:text-white"
                >
                  Buku Alfabet
                </ToggleGroupItem>
                <ToggleGroupItem
                  value="angka"
                  className="h-8 px-3 rounded-lg text-xs font-bold text-[var(--muted-foreground)] border-0 aria-pressed:bg-[var(--primary)] aria-pressed:text-white"
                >
                  Buku Angka
                </ToggleGroupItem>
              </ToggleGroup>
            </div>

            <Badge
              variant="outline"
              className={cn("px-3 py-1 text-xs font-bold tabular-nums", theme.warmBadgeClass)}
            >
              Lembar {spreadIndex + 1} dari {spreads.length} ({activeItems.length} Polaroid)
            </Badge>
          </div>

          {/* DESKTOP 2-PAGE OPEN SCRAPBOOK WITH APPROACH -> COVER OPEN -> PAGE TURN */}
          <div className="book-opening-scene hidden md:flex items-center justify-center gap-3 lg:gap-5 py-2 overflow-visible">
            {/* Left Page Turn Button */}
            <Button
              variant="outline"
              size="icon-lg"
              onClick={() => triggerTurnTo(spreadIndex - 1)}
              disabled={bookOpenPhase !== "open" || spreadIndex === 0 || turning !== null}
              aria-label="Buka halaman sebelumnya"
              className={cn(
                "size-12 rounded-full bg-white/90 hover:bg-white shadow-md shrink-0 disabled:opacity-35 transition-opacity duration-300",
                bookOpenPhase === "open" ? "opacity-100" : "opacity-0 pointer-events-none"
              )}
            >
              <IconChevronLeft size={22} aria-hidden="true" />
            </Button>

            {/* Stage Anchor: Full 2-Page Spread Width + Space for Side Index Tabs */}
            <div className="relative w-full max-w-[860px] pr-8 overflow-visible">
              {/* Colored Side Index Tabs (Fade in smoothly once the cover finishes opening) */}
              <div
                aria-label="Tab lompat bab buku"
                className={cn(
                  "absolute right-0 top-10 flex flex-col gap-2 z-10 transition-all duration-300",
                  bookOpenPhase === "open"
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-3 pointer-events-none"
                )}
              >
                {chapters.map((chap, idx) => {
                  const nextChapterStart = chapters[idx + 1]?.spreadIndex ?? spreads.length
                  const isCurrentRange =
                    spreadIndex >= chap.spreadIndex && spreadIndex < nextChapterStart
                  return (
                    <button
                      key={chap.label}
                      type="button"
                      onClick={() => triggerTurnTo(chap.spreadIndex)}
                      disabled={bookOpenPhase !== "open" || turning !== null}
                      className={cn(
                        "w-11 h-11 rounded-r-xl text-white text-[11px] font-extrabold shadow-md flex items-center justify-center transition-all cursor-pointer",
                        chap.tintClass,
                        isCurrentRange
                          ? "translate-x-1 ring-2 ring-white"
                          : "opacity-80 hover:opacity-100 hover:translate-x-0.5"
                      )}
                      aria-label={`Lompat ke bagian ${chap.label}`}
                    >
                      {chap.label}
                    </button>
                  )
                })}
              </div>

              {/* Animated Book Carrier (Approaches centered as a closed book, then shifts center as cover opens!) */}
              <div
                key={`desktop-book-${activeBook}-${bookOpenCycle}`}
                className={cn(
                  "scrapbook-stage relative grid grid-cols-2 min-h-[536px] overflow-visible",
                  bookOpenPhase === "approaching" && "book-carrier-approaching",
                  bookOpenPhase === "opening" && "book-carrier-opening"
                )}
              >
                {/* LEFT HALF: Hidden while closed/opening so ONLY the single closed book is visible,
                    then seamlessly takes over at exact pixel match once the front cover finishes opening! */}
                <div
                  className={cn(
                    "relative rounded-l-[22px] p-2.5 sm:p-3 pr-0 bg-gradient-to-br border-y border-l border-white/25 shadow-2xl",
                    getBookBoardGradient(activeBook, isSibi),
                    bookOpenPhase === "open" ? "opacity-100" : "opacity-0 pointer-events-none"
                  )}
                >
                  {/* Stacked Page Edge Left */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 bottom-4 left-1.5 w-1.5 rounded-l-md bg-gradient-to-r from-[#dfd8c8] to-[#f4efe4] z-10"
                  />
                  {/* Left Base Page */}
                  <div className="scrapbook-paper relative size-full min-h-[512px] rounded-l-[14px] border-r border-slate-200/80 overflow-hidden shadow-inner">
                    <span
                      aria-hidden="true"
                      className="scrapbook-spine-shadow-left pointer-events-none absolute inset-y-0 right-0 w-10 z-10"
                    />
                    {leftBaseItem && (
                      <BookPolaroidCard
                        item={leftBaseItem}
                        pageNumber={leftBasePageNum}
                        path={path}
                        isSibi={isSibi}
                        side="left"
                        isFlipped={flippedBookIds.includes(leftBaseItem.id)}
                        onToggleFlip={() => toggleBookFlip(leftBaseItem.id)}
                      />
                    )}
                  </div>
                </div>

                {/* RIGHT HALF: Always mounted — sits right underneath the closed cover and gets revealed as cover swings left! */}
                <div
                  className={cn(
                    "relative rounded-r-[22px] p-2.5 sm:p-3 pl-0 bg-gradient-to-br border-y border-r border-white/25 shadow-2xl",
                    getBookBoardGradient(activeBook, isSibi),
                    bookOpenPhase !== "open" && "rounded-l-[8px]"
                  )}
                >
                  {/* Stacked Cream Paper Block Edge on Right */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute top-3 bottom-3 -right-2 w-2.5 rounded-r-[6px] border-y border-r border-slate-300/90 hardcover-pages-edge transition-opacity duration-300",
                      bookOpenPhase === "open" ? "opacity-65" : "opacity-100"
                    )}
                  />
                  {/* Right Base Page */}
                  <div className="scrapbook-paper relative size-full min-h-[512px] rounded-r-[14px] overflow-hidden shadow-inner">
                    <span
                      aria-hidden="true"
                      className="scrapbook-spine-shadow-right pointer-events-none absolute inset-y-0 left-0 w-10 z-10"
                    />
                    {rightBaseItem && (
                      <BookPolaroidCard
                        item={rightBaseItem}
                        pageNumber={rightBasePageNum}
                        path={path}
                        isSibi={isSibi}
                        side="right"
                        interactive={bookOpenPhase === "open"}
                        isFlipped={flippedBookIds.includes(rightBaseItem.id)}
                        onToggleFlip={() => toggleBookFlip(rightBaseItem.id)}
                      />
                    )}
                  </div>
                </div>

                {/* CENTER RING-BINDER SPINE ACCENTS (Fade in as cover opens past the spine) */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-y-8 left-1/2 -translate-x-1/2 z-40 flex flex-col justify-between py-4 transition-opacity duration-300",
                    bookOpenPhase === "approaching"
                      ? "opacity-0"
                      : bookOpenPhase === "opening"
                        ? "opacity-100 delay-300"
                        : "opacity-100"
                  )}
                >
                  {[0, 1, 2, 3, 4].map((ring) => (
                    <span
                      key={ring}
                      className="w-5 h-2 rounded-full bg-gradient-to-b from-slate-300 via-white to-slate-400 border border-slate-400/60 shadow-xs"
                    />
                  ))}
                </div>

                {/* 3D SWINGING HARDCOVER FRONT COVER (Stages 1 & 2: Approaching Closed -> Swinging Open 180deg!) */}
                {bookOpenPhase !== "open" && (
                  <div
                    className={cn(
                      "book-cover-leaf",
                      bookOpenPhase === "opening" && "book-cover-leaf-opening"
                    )}
                  >
                    {/* Front Face (0deg): Closed Hardcover Front Cover */}
                    <div className="scrapbook-leaf-face">
                      <HardcoverCoverFace
                        kind={activeBook}
                        pathLabel={theme.label}
                        isSibi={isSibi}
                        footerLabel={
                          bookOpenPhase === "approaching"
                            ? "Menyiapkan buku..."
                            : "Membuka halaman..."
                        }
                        showArrow={false}
                      />
                    </div>

                    {/* Back Face (180deg): Exact Left Hardcover Bezel + Page 1 Polaroid landing pixel-for-pixel on Left Half */}
                    <div className="scrapbook-leaf-face scrapbook-leaf-back">
                      <div
                        className={cn(
                          "relative size-full rounded-l-[22px] p-2.5 sm:p-3 pr-0 bg-gradient-to-br border-y border-l border-white/25",
                          getBookBoardGradient(activeBook, isSibi)
                        )}
                      >
                        <div className="scrapbook-paper relative size-full min-h-[512px] rounded-l-[14px] border-r border-slate-200/80 overflow-hidden shadow-inner">
                          <span
                            aria-hidden="true"
                            className="scrapbook-spine-shadow-left pointer-events-none absolute inset-y-0 right-0 w-10 z-10"
                          />
                          {spreads[0]?.[0] && (
                            <BookPolaroidCard
                              item={spreads[0][0]}
                              pageNumber={1}
                              path={path}
                              isSibi={isSibi}
                              side="left"
                              isFlipped={false}
                              interactive={false}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3D TURNING LEAF — FORWARD (Right Page Flips Left Across Spine) */}
                {bookOpenPhase === "open" && turning?.direction === "next" && targetSpread && (
                  <div
                    key={`turn-next-${spreadIndex}-${turning.targetIndex}`}
                    className="scrapbook-turn-leaf scrapbook-turn-leaf-next"
                  >
                    {/* Front of Leaf = Current Right Page */}
                    <div className="scrapbook-leaf-face scrapbook-paper rounded-r-[14px] border-l border-slate-200/80 overflow-hidden">
                      <span
                        aria-hidden="true"
                        className="scrapbook-spine-shadow-right pointer-events-none absolute inset-y-0 left-0 w-10 z-10"
                      />
                      {currentSpread[1] && (
                        <BookPolaroidCard
                          item={currentSpread[1]}
                          pageNumber={spreadIndex * 2 + 2}
                          path={path}
                          isSibi={isSibi}
                          side="right"
                          isFlipped={flippedBookIds.includes(currentSpread[1].id)}
                          interactive={false}
                        />
                      )}
                    </div>

                    {/* Back of Leaf = Next Left Page */}
                    <div className="scrapbook-leaf-face scrapbook-leaf-back scrapbook-paper rounded-l-[14px] border-r border-slate-200/80 overflow-hidden">
                      <span
                        aria-hidden="true"
                        className="scrapbook-spine-shadow-left pointer-events-none absolute inset-y-0 right-0 w-10 z-10"
                      />
                      {targetSpread[0] && (
                        <BookPolaroidCard
                          item={targetSpread[0]}
                          pageNumber={turning.targetIndex * 2 + 1}
                          path={path}
                          isSibi={isSibi}
                          side="left"
                          isFlipped={flippedBookIds.includes(targetSpread[0].id)}
                          interactive={false}
                        />
                      )}
                    </div>
                  </div>
                )}

                {/* 3D TURNING LEAF — BACKWARD (Left Page Flips Right Across Spine) */}
                {bookOpenPhase === "open" && turning?.direction === "prev" && targetSpread && (
                  <div
                    key={`turn-prev-${spreadIndex}-${turning.targetIndex}`}
                    className="scrapbook-turn-leaf scrapbook-turn-leaf-prev"
                  >
                    {/* Front of Leaf = Current Left Page */}
                    <div className="scrapbook-leaf-face scrapbook-paper rounded-l-[14px] border-r border-slate-200/80 overflow-hidden">
                      <span
                        aria-hidden="true"
                        className="scrapbook-spine-shadow-left pointer-events-none absolute inset-y-0 right-0 w-10 z-10"
                      />
                      {currentSpread[0] && (
                        <BookPolaroidCard
                          item={currentSpread[0]}
                          pageNumber={spreadIndex * 2 + 1}
                          path={path}
                          isSibi={isSibi}
                          side="left"
                          isFlipped={flippedBookIds.includes(currentSpread[0].id)}
                          interactive={false}
                        />
                      )}
                    </div>

                    {/* Back of Leaf = Previous Right Page */}
                    <div className="scrapbook-leaf-face scrapbook-leaf-back scrapbook-paper rounded-r-[14px] border-l border-slate-200/80 overflow-hidden">
                      <span
                        aria-hidden="true"
                        className="scrapbook-spine-shadow-right pointer-events-none absolute inset-y-0 left-0 w-10 z-10"
                      />
                      {targetSpread[1] && (
                        <BookPolaroidCard
                          item={targetSpread[1]}
                          pageNumber={turning.targetIndex * 2 + 2}
                          path={path}
                          isSibi={isSibi}
                          side="right"
                          isFlipped={flippedBookIds.includes(targetSpread[1].id)}
                          interactive={false}
                        />
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Page Turn Button */}
            <Button
              variant="outline"
              size="icon-lg"
              onClick={() => triggerTurnTo(spreadIndex + 1)}
              disabled={bookOpenPhase !== "open" || spreadIndex >= spreads.length - 1 || turning !== null}
              aria-label="Buka halaman berikutnya"
              className={cn(
                "size-12 rounded-full bg-white/90 hover:bg-white shadow-md shrink-0 disabled:opacity-35 transition-opacity duration-300",
                bookOpenPhase === "open" ? "opacity-100" : "opacity-0 pointer-events-none"
              )}
            >
              <IconChevronRight size={22} aria-hidden="true" />
            </Button>
          </div>

          {/* MOBILE SINGLE-PAGE SCRAPBOOK VIEW (< 768px) WITH APPROACH + COVER OPEN */}
          <div className="book-opening-scene md:hidden flex flex-col gap-3">
            <div
              key={`mob-book-${activeBook}-${bookOpenCycle}`}
              className={cn(
                "relative rounded-[20px] p-2 shadow-xl bg-gradient-to-br overflow-visible",
                getBookBoardGradient(activeBook, isSibi),
                bookOpenPhase === "approaching" && "mobile-book-approaching"
              )}
            >
              <div
                key={`mob-${activeBook}-${mobileIndex}`}
                className={cn(
                  "scrapbook-paper rounded-[14px] min-h-[468px] overflow-hidden",
                  bookOpenPhase === "open" &&
                    (mobileDir === "next" ? "mobile-turn-next" : "mobile-turn-prev")
                )}
              >
                <BookPolaroidCard
                  item={mobileCurrentItem}
                  pageNumber={mobileIndex + 1}
                  path={path}
                  isSibi={isSibi}
                  side={mobileIndex % 2 === 0 ? "left" : "right"}
                  interactive={bookOpenPhase === "open"}
                  isFlipped={flippedBookIds.includes(mobileCurrentItem.id)}
                  onToggleFlip={() => toggleBookFlip(mobileCurrentItem.id)}
                />
              </div>

              {/* Mobile Hardcover Front Cover Approaching & Opening */}
              {bookOpenPhase !== "open" && (
                <div
                  className={cn(
                    "mobile-cover-leaf",
                    bookOpenPhase === "opening" && "mobile-cover-leaf-opening"
                  )}
                >
                  <HardcoverCoverFace
                    kind={activeBook}
                    pathLabel={theme.label}
                    isSibi={isSibi}
                    footerLabel={
                      bookOpenPhase === "approaching"
                        ? "Menyiapkan buku..."
                        : "Membuka halaman..."
                    }
                    showArrow={false}
                  />
                </div>
              )}
            </div>

            <div
              className={cn(
                "flex items-center justify-between gap-3 transition-opacity duration-300",
                bookOpenPhase === "open" ? "opacity-100" : "opacity-0 pointer-events-none"
              )}
            >
              <Button
                variant="outline"
                size="lg"
                disabled={bookOpenPhase !== "open" || mobileIndex === 0}
                onClick={() => {
                  setMobileDir("prev")
                  setMobileIndex((i) => Math.max(0, i - 1))
                }}
                className="flex-1 h-11 rounded-xl font-bold bg-white/85"
              >
                <IconChevronLeft data-icon="inline-start" aria-hidden="true" />
                <span>Sebelumnya</span>
              </Button>
              <span className="text-xs font-extrabold text-[var(--muted-foreground)] tabular-nums shrink-0">
                {mobileIndex + 1} / {activeItems.length}
              </span>
              <Button
                size="lg"
                disabled={bookOpenPhase !== "open" || mobileIndex >= activeItems.length - 1}
                onClick={() => {
                  setMobileDir("next")
                  setMobileIndex((i) => Math.min(activeItems.length - 1, i + 1))
                }}
                className={cn("flex-1 h-11 rounded-xl font-extrabold", theme.primaryBtnClass)}
              >
                <span>Berikutnya</span>
                <IconChevronRight data-icon="inline-end" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* DESKTOP BOTTOM SPREAD NAVIGATION & DOT PROGRESS */}
          <div
            className={cn(
              "hidden md:flex items-center justify-center gap-4 pt-1 transition-opacity duration-300",
              bookOpenPhase === "open" ? "opacity-100" : "opacity-0 pointer-events-none"
            )}
          >
            <Button
              variant="outline"
              size="sm"
              onClick={() => triggerTurnTo(spreadIndex - 1)}
              disabled={bookOpenPhase !== "open" || spreadIndex === 0 || turning !== null}
              className="h-9 px-3.5 rounded-xl font-bold bg-white/85"
            >
              <IconChevronLeft data-icon="inline-start" aria-hidden="true" />
              <span>Halaman Sebelumnya</span>
            </Button>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Navigasi lembar buku">
              {spreads.map((sp, idx) => (
                <button
                  key={sp[0].id}
                  type="button"
                  role="tab"
                  aria-selected={idx === spreadIndex}
                  aria-label={`Buka lembar ${idx + 1}: ${sp[0].label}${sp[1] ? ` dan ${sp[1].label}` : ""}`}
                  onClick={() => triggerTurnTo(idx)}
                  disabled={bookOpenPhase !== "open" || turning !== null}
                  className={cn(
                    "h-2 rounded-full transition-all cursor-pointer",
                    idx === spreadIndex
                      ? "w-7 bg-[var(--primary)]"
                      : "w-2 bg-[var(--primary)]/25 hover:bg-[var(--primary)]/55"
                  )}
                />
              ))}
            </div>

            <Button
              size="sm"
              onClick={() => triggerTurnTo(spreadIndex + 1)}
              disabled={bookOpenPhase !== "open" || spreadIndex >= spreads.length - 1 || turning !== null}
              className={cn("h-9 px-3.5 rounded-xl font-extrabold", theme.primaryBtnClass)}
            >
              <span>Halaman Berikutnya</span>
              <IconChevronRight data-icon="inline-end" aria-hidden="true" />
            </Button>
          </div>
        </section>
      )}

      {/* ================================================================
          MODE 2: GRID — POLAROIDS EMERGE FROM BOTH BOOKS & HANG ON STRINGS (VIDEO 3)
         ================================================================ */}
      {mode === "grid" && (
        <section
          aria-label={`Galeri tali foto polaroid alfabet dan angka ${theme.label}`}
          className="flex flex-col gap-6"
        >
          {/* Origin Anchor Bar: Two Compact Open Books + Filter + Replay */}
          <div className="skeuo-card rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Compact Open Books Visual Source */}
            <div className="flex items-center gap-3.5 flex-wrap">
              <div
                ref={alfabetOriginRef}
                className={cn(
                  "flex items-center gap-2.5 px-3 py-2 rounded-xl text-white shadow-sm bg-gradient-to-r select-none",
                  isSibi
                    ? "from-[#075985] to-[#0284c7]"
                    : "from-[#115e59] to-[#0d9488]"
                )}
              >
                <IconBook size={18} aria-hidden="true" />
                <div className="leading-tight">
                  <p className="text-xs font-extrabold">Buku Alfabet</p>
                  <p className="text-[10px] text-white/80">26 polaroid</p>
                </div>
              </div>

              <div
                ref={angkaOriginRef}
                className={cn(
                  "flex items-center gap-2.5 px-3 py-2 rounded-xl text-white shadow-sm bg-gradient-to-r select-none",
                  isSibi
                    ? "from-[#1e3a8a] to-[#2563eb]"
                    : "from-[#065f46] to-[#059669]"
                )}
              >
                <IconBook size={18} aria-hidden="true" />
                <div className="leading-tight">
                  <p className="text-xs font-extrabold">Buku Angka</p>
                  <p className="text-[10px] text-white/80">10 polaroid</p>
                </div>
              </div>
            </div>

            {/* Filter & Re-hang Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              <ToggleGroup
                value={[gridFilter]}
                onValueChange={(values) => {
                  const next = values[0] as GridFilter | undefined
                  if (next) handleChangeGridFilter(next)
                }}
                variant="outline"
                size="sm"
                aria-label="Filter tali polaroid"
                className="bg-[var(--muted)] p-1 rounded-xl border border-[var(--border)]"
              >
                <ToggleGroupItem
                  value="semua"
                  className="h-8 px-3 rounded-lg text-xs font-bold text-[var(--muted-foreground)] border-0 aria-pressed:bg-[var(--primary)] aria-pressed:text-white"
                >
                  Semua (36)
                </ToggleGroupItem>
                <ToggleGroupItem
                  value="alfabet"
                  className="h-8 px-3 rounded-lg text-xs font-bold text-[var(--muted-foreground)] border-0 aria-pressed:bg-[var(--primary)] aria-pressed:text-white"
                >
                  Alfabet (26)
                </ToggleGroupItem>
                <ToggleGroupItem
                  value="angka"
                  className="h-8 px-3 rounded-lg text-xs font-bold text-[var(--muted-foreground)] border-0 aria-pressed:bg-[var(--primary)] aria-pressed:text-white"
                >
                  Angka (10)
                </ToggleGroupItem>
              </ToggleGroup>

              <Button
                variant="outline"
                size="sm"
                onClick={handleRehangPolaroids}
                className="h-10 px-3.5 rounded-xl font-bold bg-white/90 hover:bg-white"
              >
                <IconRefresh data-icon="inline-start" aria-hidden="true" />
                <span>Gantung Ulang</span>
              </Button>
            </div>
          </div>

          {/* CLOTHESLINE STRING SECTIONS */}
          <div className="flex flex-col gap-10 pb-6 overflow-visible">
            {ropeSections.map((section) => (
              <div key={section.id} className="flex flex-col gap-6">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm sm:text-base font-extrabold text-[var(--foreground)]">
                    {section.title}
                  </h2>
                  <span className="font-handwriting text-lg text-[var(--muted-foreground)]">
                    klik polaroid untuk membalik di tali
                  </span>
                </div>

                <div className="flex flex-col gap-8">
                  {section.rows.map((rowItems, rowIdx) => {
                    const count = rowItems.length
                    return (
                      <div
                        key={`${section.id}-row-${rowIdx}`}
                        className="relative pt-6 pb-2 overflow-visible"
                      >
                        {/* Curved Catenary String / Wire on Desktop (Reference Video 3) */}
                        <svg
                          viewBox="0 0 1200 44"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                          className="hidden lg:block pointer-events-none absolute top-2 inset-x-0 w-full h-11 overflow-visible z-0"
                        >
                          {/* Subtle Wall Pins */}
                          <circle cx="8" cy="8" r="4.5" fill={theme.brandHex} opacity="0.6" />
                          <circle cx="1192" cy="8" r="4.5" fill={theme.brandHex} opacity="0.6" />
                          {/* Faint Rope Drop Shadow */}
                          <path
                            d="M 8,11 Q 600,41 1192,11"
                            fill="none"
                            stroke="rgba(15, 35, 60, 0.08)"
                            strokeWidth="2.5"
                          />
                          {/* Crisp Curved Twine String */}
                          <path
                            d="M 8,8 Q 600,38 1192,8"
                            fill="none"
                            stroke="rgba(30, 58, 95, 0.34)"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>

                        {/* Hanging Polaroid Row (Spacious 5-6 cards per rope so every letter & step reads cleanly) */}
                        <div
                          className={cn(
                            "relative z-10 grid gap-x-4 gap-y-8 items-start justify-items-center overflow-visible",
                            count === 6
                              ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
                              : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                          )}
                        >
                          {rowItems.map((item, colIdx) => {
                            const isFlipped = flippedHangIds.includes(item.id)
                            const u = (colIdx + 0.5) / count
                            // Exact quadratic Bezier vertical offset to grip the curved rope
                            const sagPx = Math.round(28 * 4 * u * (1 - u))
                            const restTilt = REST_TILTS[(rowIdx * 3 + colIdx) % REST_TILTS.length]

                            return (
                              <div
                                key={`${hangCycle}-${item.id}`}
                                ref={(el) => {
                                  if (el) hangCardRefs.current.set(item.id, el)
                                  else hangCardRefs.current.delete(item.id)
                                }}
                                style={
                                  {
                                    "--rope-sag": `${sagPx}px`,
                                    "--rest-tilt": `${restTilt}deg`,
                                  } as CSSProperties
                                }
                                className={cn(
                                  "hanging-polaroid-carrier lg-rope-sag relative w-full max-w-[202px]",
                                  isEmerging && "is-emerging",
                                  isFlipped && "is-flipped-carrier"
                                )}
                              >
                                {/* Wooden / Natural Clothespin Clipping Top of Polaroid to the Rope */}
                                <span
                                  aria-hidden="true"
                                  className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 z-30 w-3 h-7 rounded-[3px] bg-gradient-to-b from-[#e4caa0] via-[#d2b182] to-[#be9a68] border border-[#9d7c4f]/50 shadow-sm flex items-center justify-center"
                                >
                                  <span className="w-full h-[2px] bg-slate-500/65" />
                                </span>

                                {/* Flippable Hanging Polaroid Card (Tall generous chin + legible back!) */}
                                <div className="polaroid-scene w-full h-[268px]">
                                  <button
                                    type="button"
                                    onClick={() => toggleHangFlip(item.id)}
                                    aria-pressed={isFlipped}
                                    aria-label={
                                      isFlipped
                                        ? `Balik polaroid ${item.sublabel} ke sisi depan`
                                        : `Balik polaroid ${item.sublabel} untuk melihat cara gerakan`
                                    }
                                    className={cn(
                                      "polaroid-flipper block text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] rounded-[4px]",
                                      isFlipped && "is-flipped"
                                    )}
                                  >
                                    {/* FRONT OF HANGING POLAROID */}
                                    <div className="polaroid-face rounded-[4px] p-2.5 pb-3 border border-slate-200/90 flex flex-col justify-between">
                                      <div
                                        className={cn(
                                          "relative w-full h-[176px] rounded-[3px] flex items-center justify-center border border-slate-200/75 overflow-hidden",
                                          item.kind === "alfabet"
                                            ? isSibi
                                              ? "bg-gradient-to-b from-[#e0f2fe] to-[#f0f9ff]"
                                              : "bg-gradient-to-b from-[#ccfbf1] to-[#f0fdfa]"
                                            : isSibi
                                              ? "bg-gradient-to-b from-[#dbeafe] to-[#eff6ff]"
                                              : "bg-gradient-to-b from-[#d1fae5] to-[#ecfdf5]"
                                        )}
                                      >
                                        <span
                                          className={cn(
                                            "absolute top-2 left-2 px-2 py-0.5 rounded-md bg-white/90 border border-slate-200/80 shadow-2xs text-xs font-extrabold leading-snug",
                                            isSibi ? "text-[#0369a1]" : "text-[#0f766e]"
                                          )}
                                        >
                                          {item.label}
                                        </span>
                                        <span className="text-[54px] leading-none select-none">
                                          {item.emoji}
                                        </span>
                                      </div>

                                      <div className="pt-2 px-0.5 flex items-center justify-between gap-1.5">
                                        <p className="font-handwriting text-[20px] leading-[1.2] text-slate-900">
                                          {item.sublabel}
                                        </p>
                                        <IconRotateClockwise
                                          size={13}
                                          className={cn(
                                            "shrink-0 opacity-75",
                                            isSibi ? "text-[#0284c7]" : "text-[#0d9488]"
                                          )}
                                          aria-hidden="true"
                                        />
                                      </div>
                                    </div>

                                    {/* BACK OF HANGING POLAROID (Spacious & Readable — Zero Clipping!) */}
                                    <div className="polaroid-face polaroid-back rounded-[4px] p-3 border border-slate-200/90 flex flex-col justify-between">
                                      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar pr-0.5">
                                        <div className="flex items-center justify-between pb-1 border-b border-slate-200/80">
                                          <p
                                            className={cn(
                                              "font-handwriting text-[18px] leading-[1.2]",
                                              isSibi ? "text-[#0369a1]" : "text-[#0f766e]"
                                            )}
                                          >
                                            {item.sublabel}
                                          </p>
                                          <span className="text-[10px] font-bold text-slate-500">
                                            {path}
                                          </span>
                                        </div>

                                        <ol className="mt-2 flex flex-col gap-1.5">
                                          {item.steps.map((step, sIdx) => (
                                            <li
                                              key={sIdx}
                                              className="font-handwriting text-[13.5px] leading-[1.3] text-slate-800 flex items-start gap-1.5"
                                            >
                                              <span
                                                className={cn(
                                                  "font-sans text-[9px] font-extrabold size-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-white",
                                                  isSibi ? "bg-[#0284c7]" : "bg-[#0d9488]"
                                                )}
                                              >
                                                {sIdx + 1}
                                              </span>
                                              <span>{step}</span>
                                            </li>
                                          ))}
                                        </ol>
                                      </div>

                                      <p className="font-handwriting text-[13px] leading-[1.2] text-slate-500 text-right pt-1.5 border-t border-dashed border-slate-300/75 mt-1 shrink-0">
                                        klik balik ↺
                                      </p>
                                    </div>
                                  </button>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
