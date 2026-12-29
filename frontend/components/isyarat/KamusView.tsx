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
import { createPortal } from "react-dom"
import Link from "next/link"
import {
  IconArrowLeft,
  IconBriefcase,
  IconCards,
  IconCheck,
  IconChevronRight,
  IconHandStop,
  IconHeart,
  IconHeartFilled,
  IconMapPin,
  IconMoodSmile,
  IconPaw,
  IconPlayerPlayFilled,
  IconRefresh,
  IconRotateClockwise,
  IconSchool,
  IconSearch,
  IconToolsKitchen2,
  IconUsers,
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
import { Separator } from "@/components/ui/separator"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { LearningPath, PATH_THEMES } from "./path-theme"
import {
  KAMUS_CATEGORIES,
  KAMUS_ITEMS,
  KAMUS_SORT_OPTIONS,
  KamusCategoryId,
  KamusItem,
  KamusSortOption,
  getKamusCountByCategory,
  getPathNoteForWord,
} from "./kamus-data"
import "./kamus-deck.css"

const CATEGORY_ICONS: Record<KamusCategoryId, React.ElementType> = {
  Semua: IconCards,
  Salam: IconHandStop,
  Keluarga: IconUsers,
  Sekolah: IconSchool,
  Makanan: IconToolsKitchen2,
  Hewan: IconPaw,
  Pekerjaan: IconBriefcase,
  Tempat: IconMapPin,
  Emosi: IconMoodSmile,
}

const stagger = (index: number): CSSProperties =>
  ({ "--stagger": index } as CSSProperties)

interface KamusTableCardFaceProps {
  item: KamusItem
  cardNumber: string
  isLiked: boolean
  softBadgeClass: string
  accentTextClass: string
  showStaticHeart?: boolean
  surfaceClassName?: string
}

function KamusTableCardFace({
  item,
  cardNumber,
  isLiked,
  softBadgeClass,
  accentTextClass,
  showStaticHeart = false,
  surfaceClassName,
}: KamusTableCardFaceProps) {
  return (
    <div
      className={cn(
        "relative size-full rounded-[20px] p-3 flex flex-col justify-between text-left",
        surfaceClassName
      )}
    >
      {/* Top Playing-Card Index Row */}
      <div className="flex items-center justify-between gap-1.5 w-full">
        <span className="text-[11px] font-extrabold text-[var(--muted-foreground)] tabular-nums">
          {cardNumber}
        </span>
        {item.mastered && (
          <span
            title="Sudah dikuasai"
            className={cn(
              "mr-7 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-extrabold",
              softBadgeClass
            )}
          >
            <IconCheck size={11} aria-hidden="true" />
            <span>Kuasai</span>
          </span>
        )}
      </div>

      {showStaticHeart && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute top-2.5 right-2.5 size-7 rounded-lg flex items-center justify-center",
            isLiked
              ? "text-rose-500 bg-rose-50/95"
              : "text-[var(--muted-foreground)]/60"
          )}
        >
          {isLiked ? <IconHeartFilled size={15} /> : <IconHeart size={15} />}
        </span>
      )}

      {/* Center Emoji Medallion */}
      <div className="my-auto flex flex-col items-center justify-center py-2">
        <div className="skeuo-inset size-16 rounded-2xl flex items-center justify-center text-4xl leading-none transition-transform duration-200 group-hover:scale-108">
          <span aria-hidden="true">{item.emoji}</span>
        </div>
      </div>

      {/* Bottom Title + Category & Difficulty */}
      <div className="w-full flex flex-col gap-1.5">
        <div className="text-center">
          <h3 className="text-sm font-extrabold text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors truncate">
            {item.title}
          </h3>
          <p className="text-[11px] font-medium text-[var(--muted-foreground)] truncate">
            {item.category}
          </p>
        </div>
        <div className="flex items-center justify-between pt-1.5 border-t border-[var(--border)] text-[10px] font-bold">
          <span className="text-[var(--muted-foreground)]">
            {item.difficulty}
          </span>
          <span className={cn("font-extrabold", accentTextClass)}>
            Balik Kartu
          </span>
        </div>
      </div>
    </div>
  )
}

interface PickedCardState {
  item: KamusItem
  cardNumber: string
  slotWidth: number
  slotHeight: number
  fromX: number
  fromY: number
  fromScaleX: number
  fromScaleY: number
}

type FlipPhase = "idle" | "entering" | "open" | "returning"

export function KamusView({ path }: { path: LearningPath }) {
  const theme = PATH_THEMES[path]
  const isSibi = path === "SIBI"

  // Null = initial Category Deck Gallery; non-null = Table View with dealt cards
  const [activeCategory, setActiveCategory] = useState<KamusCategoryId | null>(null)
  const [search, setSearch] = useState("")
  const [sort, setSort] = useState<KamusSortOption>("Terbaru")
  const [likedIds, setLikedIds] = useState<string[]>([])

  // Dealing physics cycle (re-triggers playing-card burst from top of category deck)
  const [dealCycle, setDealCycle] = useState(0)
  const [isDealing, setIsDealing] = useState(false)
  const deckBoxRef = useRef<HTMLDivElement>(null)
  const slotRefs = useRef<Map<string, HTMLDivElement>>(new Map())

  // Picked-up card & 3D flip overlay state
  const [pickedCard, setPickedCard] = useState<PickedCardState | null>(null)
  const [flipPhase, setFlipPhase] = useState<FlipPhase>("idle")
  const [showBackFace, setShowBackFace] = useState(true)
  const [returnClipPath, setReturnClipPath] = useState<string | undefined>(undefined)
  const overlayCardRef = useRef<HTMLDivElement>(null)
  const closeTimerRef = useRef<number | null>(null)
  const dealTimerRef = useRef<number | null>(null)

  const activeCategoryMeta = useMemo(
    () => KAMUS_CATEGORIES.find((cat) => cat.id === activeCategory) ?? null,
    [activeCategory]
  )

  const categoryItems = useMemo(() => {
    if (!activeCategory) return []
    if (activeCategory === "Semua") return KAMUS_ITEMS
    return KAMUS_ITEMS.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  const filteredItems = useMemo(() => {
    if (!activeCategory) return []
    const query = search.trim().toLowerCase()
    return categoryItems
      .filter((item) => {
        const matchSearch =
          query.length === 0 ||
          item.title.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query)
        const matchFav = sort === "Favorit" ? likedIds.includes(item.id) : true
        return matchSearch && matchFav
      })
      .sort((a, b) => {
        if (sort === "A - Z") return a.title.localeCompare(b.title, "id")
        if (sort === "Terkuasai") return (b.mastered ? 1 : 0) - (a.mastered ? 1 : 0)
        return (
          KAMUS_ITEMS.findIndex((x) => x.id === a.id) -
          KAMUS_ITEMS.findIndex((x) => x.id === b.id)
        )
      })
  }, [activeCategory, categoryItems, search, sort, likedIds])

  const toggleLike = useCallback((id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }, [])

  function handleSelectCategory(catId: KamusCategoryId) {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    setPickedCard(null)
    setFlipPhase("idle")
    setSearch("")
    setSort("Terbaru")
    setIsDealing(false)
    setActiveCategory(catId)
    setDealCycle((c) => c + 1)
  }

  function handleBackToCategories() {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    setPickedCard(null)
    setFlipPhase("idle")
    setSearch("")
    setSort("Terbaru")
    setActiveCategory(null)
    setIsDealing(false)
  }

  function handleRedeal() {
    setPickedCard(null)
    setFlipPhase("idle")
    setIsDealing(false)
    setDealCycle((c) => c + 1)
  }

  // Measure exact coordinates from each table card slot back to the TOP edge
  // of the selected category deck box before browser paint (FLIP dealing physics).
  useLayoutEffect(() => {
    if (!activeCategory || dealCycle === 0) return

    const deckEl = deckBoxRef.current
    if (!deckEl) return

    const deckRect = deckEl.getBoundingClientRect()
    const originX = deckRect.left + deckRect.width / 2
    const originTopY = deckRect.top + 8

    const count = filteredItems.length
    const stepMs = count > 12 ? 48 : 65

    filteredItems.forEach((item, idx) => {
      const slotEl = slotRefs.current.get(item.id)
      if (!slotEl) return

      const slotRect = slotEl.getBoundingClientRect()
      const slotCenterX = slotRect.left + slotRect.width / 2
      const slotCenterY = slotRect.top + slotRect.height / 2

      const dx = Math.round(originX - slotCenterX)
      const dy = Math.round(originTopY - slotCenterY)
      const col = idx % 6
      const tilt = ((col - 2.5) * 4.2).toFixed(1)

      slotEl.style.setProperty("--deal-dx", `${dx}px`)
      slotEl.style.setProperty("--deal-dy", `${dy}px`)
      slotEl.style.setProperty("--deal-tilt", `${tilt}deg`)
      slotEl.style.setProperty("--deal-delay", `${idx * stepMs}ms`)
    })

    setIsDealing(true)
    if (dealTimerRef.current) window.clearTimeout(dealTimerRef.current)
    const totalMs = Math.max(count - 1, 0) * stepMs + 720
    dealTimerRef.current = window.setTimeout(() => {
      setIsDealing(false)
    }, totalMs)

    return () => {
      if (dealTimerRef.current) window.clearTimeout(dealTimerRef.current)
    }
    // Intentionally triggered ONLY when a category is opened or re-dealt,
    // not on every search keystroke.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategory, dealCycle])

  // Pick a card off the table, leaving an empty slot behind, and flip it in 3D
  function handlePickCard(
    item: KamusItem,
    cardNumber: string,
    buttonEl: HTMLButtonElement
  ) {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    const rect = buttonEl.getBoundingClientRect()
    const fromX = rect.left + rect.width / 2 - window.innerWidth / 2
    const fromY = rect.top + rect.height / 2 - window.innerHeight / 2

    // If the clicked card was partially clipped by the scrolled stage (top bar or bottom low bar),
    // smoothly bring its empty slot completely into view so returning lands cleanly without clipping.
    const stageEl = document.getElementById("konten-utama")
    if (stageEl) {
      const stageRect = stageEl.getBoundingClientRect()
      const safeTop = stageRect.top + 20
      const safeBottom = stageRect.bottom - 92
      if (rect.top < safeTop) {
        stageEl.scrollTo({
          top: Math.max(0, stageEl.scrollTop - (safeTop - rect.top)),
          behavior: "smooth",
        })
      } else if (rect.bottom > safeBottom) {
        stageEl.scrollTo({
          top: stageEl.scrollTop + (rect.bottom - safeBottom),
          behavior: "smooth",
        })
      }
    }

    setReturnClipPath(undefined)
    setPickedCard({
      item,
      cardNumber,
      slotWidth: rect.width,
      slotHeight: rect.height,
      fromX,
      fromY,
      fromScaleX: rect.width / 384,
      fromScaleY: rect.height / 476,
    })
    setShowBackFace(true)
    setFlipPhase("entering")
  }

  // Measure the actual untransformed overlay dimensions before first paint so
  // the lifted card AND its shared Front Face render at EXACT 1:1 pixel parity with the table card.
  useLayoutEffect(() => {
    if (flipPhase !== "entering" || !pickedCard) return

    const carrier = overlayCardRef.current
    if (carrier) {
      const overlayW = carrier.offsetWidth || 384
      const overlayH = carrier.offsetHeight || 476
      const exactScaleX = pickedCard.slotWidth / overlayW
      const exactScaleY = pickedCard.slotHeight / overlayH
      carrier.style.setProperty("--inv-sx", String(overlayW / pickedCard.slotWidth))
      carrier.style.setProperty("--inv-sy", String(overlayH / pickedCard.slotHeight))
      carrier.style.transform = `translate3d(${pickedCard.fromX}px, ${pickedCard.fromY}px, 0px) scale(${exactScaleX}, ${exactScaleY})`
    }

    let raf2 = 0
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setFlipPhase("open")
      })
    })
    return () => {
      window.cancelAnimationFrame(raf1)
      if (raf2) window.cancelAnimationFrame(raf2)
    }
  }, [flipPhase, pickedCard])

  // Flip the card back and glide it cleanly down to the EXACT 1:1 size & layout of its empty slot
  const handlePutCardBack = useCallback(() => {
    if (!pickedCard || flipPhase === "returning") return

    const slotEl = slotRefs.current.get(pickedCard.item.id)
    const carrier = overlayCardRef.current
    const overlayW = carrier?.offsetWidth || 384
    const overlayH = carrier?.offsetHeight || 476

    if (slotEl) {
      const rect = slotEl.getBoundingClientRect()
      const nextX = rect.left + rect.width / 2 - window.innerWidth / 2
      const nextY = rect.top + rect.height / 2 - window.innerHeight / 2
      const nextScaleX = rect.width / overlayW
      const nextScaleY = rect.height / overlayH
      if (carrier) {
        carrier.style.setProperty("--inv-sx", String(overlayW / rect.width))
        carrier.style.setProperty("--inv-sy", String(overlayH / rect.height))
      }

      // Guard: if the user closed before smooth scroll finished (so the slot is still
      // partially under the stage's top/bottom clip edge), clip the returning portal cleanly
      // to the stage bounds so the card tucks underneath the Top Bar instead of painting over it.
      const stageEl = document.getElementById("konten-utama")
      if (stageEl) {
        const stageRect = stageEl.getBoundingClientRect()
        const isClipped = rect.top < stageRect.top || rect.bottom > stageRect.bottom
        if (isClipped) {
          const topInset = Math.max(0, Math.round(stageRect.top))
          const bottomInset = Math.max(0, Math.round(window.innerHeight - stageRect.bottom))
          setReturnClipPath(`inset(${topInset}px 0px ${bottomInset}px 0px)`)
        } else {
          setReturnClipPath(undefined)
        }
      }

      setPickedCard((prev) =>
        prev
          ? {
              ...prev,
              slotWidth: rect.width,
              slotHeight: rect.height,
              fromX: nextX,
              fromY: nextY,
              fromScaleX: nextScaleX,
              fromScaleY: nextScaleY,
            }
          : null
      )
    }

    setFlipPhase("returning")
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current)
    closeTimerRef.current = window.setTimeout(() => {
      setPickedCard(null)
      setFlipPhase("idle")
      setReturnClipPath(undefined)
      closeTimerRef.current = null
    }, 450)
  }, [pickedCard, flipPhase])

  // Close flipped card via Escape key
  useEffect(() => {
    if (!pickedCard) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault()
        handlePutCardBack()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [pickedCard, handlePutCardBack])

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current)
      if (dealTimerRef.current) window.clearTimeout(dealTimerRef.current)
    }
  }, [])

  const isOverlayOpen = flipPhase === "open"
  const isOverlayReturning = flipPhase === "returning"
  const isCardFlipped = isOverlayOpen && showBackFace

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
      {/* ================================================================
          STATE 1: CATEGORY DECK SHOWCASE (NO Search & NO Sort until chosen)
         ================================================================ */}
      {!activeCategory && (
        <>
          <header
            style={stagger(0)}
            className="isyarat-card-enter flex flex-col sm:flex-row sm:items-end justify-between gap-3"
          >
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--foreground)]">
                Kamus Isyarat {theme.label}
              </h1>
              <p className="text-sm text-[var(--muted-foreground)] mt-1">
                Pilih kotak kategori untuk membagikan kartu kosakata ke atas meja belajar.
              </p>
            </div>
            <Badge
              variant="outline"
              className={cn("w-fit px-3 py-1 text-xs font-bold shadow-2xs", theme.warmBadgeClass)}
            >
              {KAMUS_CATEGORIES.length} Kategori · {KAMUS_ITEMS.length} Kosakata
            </Badge>
          </header>

          {/* Portrait Category Deck Cards (Hover scales/lifts WITHOUT blurring siblings) */}
          <section
            aria-label={`Daftar kategori kamus ${theme.label}`}
            className="kamus-cat-grid flex flex-wrap justify-center gap-4 sm:gap-5 pt-4 pb-6"
          >
            {KAMUS_CATEGORIES.map((cat, idx) => {
              const Icon = CATEGORY_ICONS[cat.id]
              const count = getKamusCountByCategory(cat.id)
              const gradientClass = isSibi ? cat.sibiGradient : cat.bisindoGradient

              return (
                <div
                  key={cat.id}
                  style={stagger(Math.min(idx + 1, 9))}
                  className="isyarat-card-enter"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectCategory(cat.id)}
                    aria-label={`Buka kategori ${cat.label}, berisi ${count} kosakata`}
                    className="kamus-cat-card group relative w-[154px] sm:w-[180px] lg:w-[202px] h-[226px] sm:h-[256px] lg:h-[280px] text-left rounded-[22px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 cursor-pointer"
                  >
                    {/* Subtle tucked card edges peeking above the deck box */}
                    <span
                      aria-hidden="true"
                      className="kamus-deck-peek pointer-events-none absolute -top-2.5 inset-x-4 h-4 rounded-t-xl bg-white/80 border border-white/95 shadow-xs"
                    />
                    <span
                      aria-hidden="true"
                      className="kamus-deck-peek pointer-events-none absolute -top-1.5 inset-x-2.5 h-3.5 rounded-t-xl bg-white/92 border border-white shadow-xs"
                    />

                    {/* Main Portrait Deck Box Face */}
                    <div
                      className={cn(
                        "relative size-full rounded-[22px] bg-gradient-to-b text-white p-4 sm:p-5 flex flex-col justify-between overflow-hidden shadow-md border border-white/25",
                        gradientClass
                      )}
                    >
                      {/* Subtle Top-to-Bottom Depth Scrim for WCAG AA Readability */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/28 via-transparent to-slate-950/38"
                      />

                      {/* Faint Playing-Card Corner Frame */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-2.5 rounded-[15px] border border-white/18"
                      />

                      {/* Top Row: Eyebrow + Category Title (left) & Count Pip (right) */}
                      <div className="relative z-10 flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-white/80">
                            {cat.tagline}
                          </span>
                          <h2 className="text-lg sm:text-xl font-extrabold tracking-tight leading-tight text-white mt-0.5">
                            {cat.label}
                          </h2>
                        </div>
                        <span className="shrink-0 px-2 py-0.5 rounded-lg bg-white/18 border border-white/25 text-[11px] font-extrabold tabular-nums text-white">
                          {count}
                        </span>
                      </div>

                      {/* Center Medallion Crest */}
                      <div className="relative z-10 flex items-center justify-center my-auto">
                        <div className="size-16 sm:size-[74px] rounded-2xl bg-white/16 border border-white/28 backdrop-blur-xs flex items-center justify-center shadow-inner transition-transform duration-300 group-hover:scale-108">
                          <Icon size={34} stroke={1.8} className="text-white" aria-hidden="true" />
                        </div>
                      </div>

                      {/* Bottom Description & Open Prompt */}
                      <div className="relative z-10 flex flex-col gap-2">
                        <p className="text-[11px] sm:text-xs text-white/88 leading-snug line-clamp-2">
                          {cat.subtitle}
                        </p>
                        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-white">
                          <span>Buka Dek</span>
                          <IconChevronRight
                            size={14}
                            className="transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </button>
                </div>
              )
            })}
          </section>
        </>
      )}

      {/* ================================================================
          STATE 2: CATEGORY SELECTED — DECK BOX + SEARCH & SORT + 6-COL TABLE
         ================================================================ */}
      {activeCategory && activeCategoryMeta && (
        <>
          {/* Top Action Header */}
          <header
            style={stagger(0)}
            className="isyarat-card-enter flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <Button
                variant="outline"
                size="lg"
                onClick={handleBackToCategories}
                className="h-10 px-3.5 rounded-xl font-bold bg-white/85 hover:bg-white shrink-0"
              >
                <IconArrowLeft data-icon="inline-start" aria-hidden="true" />
                <span>Semua Kategori</span>
              </Button>
              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-[var(--foreground)] truncate">
                  Kategori {activeCategoryMeta.label}
                </h1>
                <p className="text-xs text-[var(--muted-foreground)] truncate">
                  Menampilkan {filteredItems.length} dari {categoryItems.length} kartu kosakata {theme.label}
                </p>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={handleRedeal}
              className="h-10 px-3.5 rounded-xl font-bold bg-white/85 hover:bg-white shrink-0"
            >
              <IconRefresh data-icon="inline-start" aria-hidden="true" />
              <span>Bagikan Ulang</span>
            </Button>
          </header>

          {/* Search & Sort Controls (ONLY visible after a category is chosen!) */}
          <section
            aria-label="Pencarian dan pengurutan kosakata"
            style={stagger(1)}
            className="isyarat-card-enter skeuo-card rounded-2xl p-3.5 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
          >
            {/* Search Box */}
            <div className="relative flex-1 min-w-0">
              <IconSearch
                size={18}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]"
                aria-hidden="true"
              />
              <label htmlFor="kamus-search-input" className="sr-only">
                Cari kosakata dalam kategori {activeCategoryMeta.label}
              </label>
              <input
                id="kamus-search-input"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={`Cari kosakata di ${activeCategoryMeta.label}...`}
                className="w-full h-11 pl-10 pr-9 rounded-xl bg-white/90 border border-[var(--border)] text-sm font-medium text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/75 focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:border-transparent transition"
              />
              {search.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Hapus kata pencarian"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 size-7 rounded-lg flex items-center justify-center text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)] transition cursor-pointer"
                >
                  <IconX size={15} aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Sort ToggleGroup (Shadcn Base UI) */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              <span className="text-xs font-bold text-[var(--muted-foreground)] whitespace-nowrap hidden sm:inline">
                Urutkan:
              </span>
              <ToggleGroup
                value={[sort]}
                onValueChange={(values) => {
                  const next = values[0] as KamusSortOption | undefined
                  if (next) setSort(next)
                }}
                variant="outline"
                size="sm"
                aria-label="Urutkan kosakata"
                className="bg-[var(--muted)] p-1 rounded-xl border border-[var(--border)] shrink-0"
              >
                {KAMUS_SORT_OPTIONS.map((option) => (
                  <ToggleGroupItem
                    key={option}
                    value={option}
                    className="h-8 px-3 text-xs font-bold text-[var(--muted-foreground)] border-0 rounded-lg hover:text-[var(--foreground)] aria-pressed:bg-[var(--primary)] aria-pressed:text-white whitespace-nowrap"
                  >
                    <span>{option}</span>
                    {option === "Favorit" && likedIds.length > 0 && (
                      <span className="ml-1 text-[10px] opacity-85 tabular-nums">
                        ({likedIds.length})
                      </span>
                    )}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
          </section>

          {/* Selected Category Deck Box Anchor (Cards burst UP out of its TOP opening!) */}
          <div className="relative flex flex-col items-center pt-10 pb-2 overflow-visible">
            <div
              ref={deckBoxRef}
              className={cn(
                "relative w-[220px] sm:w-[248px] rounded-[20px] bg-gradient-to-br text-white px-4 py-3.5 shadow-lg border border-white/25 select-none",
                isSibi ? activeCategoryMeta.sibiGradient : activeCategoryMeta.bisindoGradient,
                isDealing && "kamus-deck-dealing"
              )}
            >
              {/* Open Top Slit of the Card Box */}
              <div
                aria-hidden="true"
                className="absolute -top-2 inset-x-5 h-3.5 rounded-t-xl bg-slate-950/35 border-x border-t border-white/30 backdrop-blur-xs"
              />
              {/* Subtle card edge resting inside the open slit */}
              <div
                aria-hidden="true"
                className="absolute -top-1 inset-x-7 h-1.5 rounded-t-md bg-white/85"
              />

              <div className="relative z-10 flex items-center gap-3">
                <div className="size-11 rounded-xl bg-white/18 border border-white/25 flex items-center justify-center shrink-0">
                  {(() => {
                    const ActiveIcon = CATEGORY_ICONS[activeCategoryMeta.id]
                    return <ActiveIcon size={22} stroke={1.9} className="text-white" aria-hidden="true" />
                  })()}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-white/80">
                    Kotak Dek Aktif
                  </p>
                  <p className="text-sm font-extrabold text-white truncate">
                    {activeCategoryMeta.label}
                  </p>
                  <p className="text-[11px] font-semibold text-white/85">
                    {categoryItems.length} kartu dibagikan
                  </p>
                </div>
              </div>
            </div>
            <p className="text-xs font-medium text-[var(--muted-foreground)] mt-2.5 text-center">
              Klik salah satu kartu di meja untuk mengambil dan membaliknya.
            </p>
          </div>

          {/* ============================================================
              THE CARD TABLE: Strictly max 6 cards per row on desktop (lg:grid-cols-6)
             ============================================================ */}
          {filteredItems.length > 0 ? (
            <section
              aria-label={`Meja kartu kosakata kategori ${activeCategoryMeta.label}`}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 overflow-visible pb-4"
            >
              {filteredItems.map((item, idx) => {
                const isPicked = pickedCard?.item.id === item.id
                const isLiked = likedIds.includes(item.id)
                const cardNumber = String(idx + 1).padStart(2, "0")

                return (
                  <div
                    key={`${activeCategory}-${dealCycle}-${item.id}`}
                    ref={(el) => {
                      if (el) slotRefs.current.set(item.id, el)
                      else slotRefs.current.delete(item.id)
                    }}
                    className={cn(
                      "relative min-h-[214px] sm:min-h-[224px] overflow-visible",
                      isDealing && "kamus-card-dealing"
                    )}
                  >
                    {isPicked ? (
                      /* EMPTY SLOT REMAINS ON THE TABLE WHILE CARD IS PICKED UP */
                      <div
                        data-empty-slot={item.id}
                        aria-label={`Slot kosong kartu ${item.title} sedang diambil`}
                        className="kamus-empty-slot size-full min-h-[214px] sm:min-h-[224px] rounded-[20px] p-3 flex flex-col items-center justify-center gap-1.5 text-center select-none"
                      >
                        <div
                          className={cn(
                            "flex flex-col items-center justify-center gap-1.5 transition-opacity duration-150",
                            isOverlayOpen ? "opacity-100" : "opacity-0"
                          )}
                        >
                          <span className="size-8 rounded-full border border-dashed border-[var(--contra-border)] flex items-center justify-center text-[11px] font-bold text-[var(--muted-foreground)]/80 tabular-nums">
                            {cardNumber}
                          </span>
                          <span className="text-[11px] font-bold text-[var(--muted-foreground)]/85">
                            Kartu Diambil
                          </span>
                        </div>
                      </div>
                    ) : (
                      /* PLAYING CARD RESTING ON THE TABLE */
                      <div className="relative size-full">
                        <button
                          type="button"
                          onClick={(e) =>
                            handlePickCard(item, cardNumber, e.currentTarget)
                          }
                          aria-label={`Ambil dan balik kartu ${item.title}`}
                          className="kamus-table-card skeuo-card group size-full min-h-[214px] sm:min-h-[224px] rounded-[20px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                        >
                          <KamusTableCardFace
                            item={item}
                            cardNumber={cardNumber}
                            isLiked={isLiked}
                            softBadgeClass={theme.softBadgeClass}
                            accentTextClass={theme.accentTextClass}
                          />
                        </button>

                        {/* Independent Favorite Toggle (Does NOT trigger card pick-up) */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleLike(item.id)
                          }}
                          aria-label={
                            isLiked
                              ? `Hapus ${item.title} dari favorit`
                              : `Tambahkan ${item.title} ke favorit`
                          }
                          aria-pressed={isLiked}
                          className={cn(
                            "absolute top-2.5 right-2.5 size-7 rounded-lg flex items-center justify-center transition cursor-pointer z-10",
                            isLiked
                              ? "text-rose-500 bg-rose-50/95 hover:bg-rose-100"
                              : "text-[var(--muted-foreground)]/60 hover:text-rose-500 hover:bg-white/90"
                          )}
                        >
                          {isLiked ? (
                            <IconHeartFilled size={15} aria-hidden="true" />
                          ) : (
                            <IconHeart size={15} aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                )
              })}
            </section>
          ) : (
            <Empty className="min-h-[300px] rounded-[24px] border border-dashed border-[var(--border)] bg-white/75">
              <EmptyHeader>
                <EmptyMedia
                  variant="icon"
                  className={cn("size-14 rounded-2xl", theme.warmBadgeClass)}
                >
                  <IconSearch size={26} aria-hidden="true" />
                </EmptyMedia>
                <EmptyTitle className="text-base sm:text-lg font-extrabold text-[var(--foreground)]">
                  Kosakata tidak ditemukan
                </EmptyTitle>
                <EmptyDescription className="text-sm text-[var(--muted-foreground)]">
                  {sort === "Favorit" && likedIds.length === 0
                    ? "Belum ada kosakata yang ditandai favorit. Klik ikon hati pada kartu untuk menyimpannya."
                    : "Coba ubah kata kunci pencarian atau pilih urutan lainnya."}
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button
                  size="lg"
                  className={cn("h-10 px-5 rounded-xl font-extrabold", theme.primaryBtnClass)}
                  onClick={() => {
                    setSearch("")
                    setSort("Terbaru")
                  }}
                >
                  Reset Pencarian & Filter
                </Button>
              </EmptyContent>
            </Empty>
          )}
        </>
      )}

      {/* ================================================================
          STATE 3: PICKED-UP CARD 3D FLIP OVERLAY
          Rendered via Portal directly in document.body so it sits on the
          highest layer ABOVE the Top Bar, Left Sidebar, Stage, and Low Bar,
          while keeping the card table & empty slot clearly visible beneath.
         ================================================================ */}
      {pickedCard &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="picked-card-title"
            onClick={handlePutCardBack}
            style={
              isOverlayReturning && returnClipPath
                ? { clipPath: returnClipPath }
                : undefined
            }
            className={cn(
              theme.themeClass,
              "fixed inset-0 z-[100] flex items-center justify-center p-4 transition-colors duration-300",
              isOverlayOpen ? "bg-slate-950/32" : "bg-slate-950/0"
            )}
          >
          <div
            onClick={(e) => e.stopPropagation()}
            className="kamus-flip-scene w-full max-w-[384px]"
          >
            <div
              ref={overlayCardRef}
              className={cn(
                "kamus-flip-carrier w-full",
                isOverlayReturning && "is-returning"
              )}
              style={{
                transform: isOverlayOpen
                  ? "translate3d(0px, 0px, 0px) scale(1, 1)"
                  : `translate3d(${pickedCard.fromX}px, ${pickedCard.fromY}px, 0px) scale(${pickedCard.fromScaleX}, ${pickedCard.fromScaleY})`,
              }}
            >
              <div
                className={cn(
                  "kamus-flip-inner",
                  isOverlayReturning && "is-returning",
                  isCardFlipped && "is-flipped"
                )}
              >
                {/* FRONT FACE: Renders the EXACT shared KamusTableCardFace at slotWidth x slotHeight
                    scaled by (--inv-sx, --inv-sy), so carrier scale * inverse scale = 1.0000x pixel-perfect! */}
                <div
                  aria-hidden={isCardFlipped}
                  onClick={() => {
                    if (isOverlayOpen && !showBackFace) setShowBackFace(true)
                  }}
                  className={cn(
                    "kamus-flip-face absolute inset-0 overflow-visible",
                    isCardFlipped && "pointer-events-none",
                    isOverlayOpen && !showBackFace && "cursor-pointer"
                  )}
                >
                  <div
                    style={{
                      width: `${pickedCard.slotWidth}px`,
                      height: `${pickedCard.slotHeight}px`,
                      transform: "scale(var(--inv-sx, 2), var(--inv-sy, 2))",
                      transformOrigin: "top left",
                    }}
                  >
                    <KamusTableCardFace
                      item={pickedCard.item}
                      cardNumber={pickedCard.cardNumber}
                      isLiked={likedIds.includes(pickedCard.item.id)}
                      softBadgeClass={theme.softBadgeClass}
                      accentTextClass={theme.accentTextClass}
                      showStaticHeart
                      surfaceClassName={cn(
                        "shadow-[0_6px_20px_rgba(15,35,60,0.08)] text-[var(--foreground)]",
                        isSibi ? "bg-[#f6fbff]" : "bg-[#f5fbfa]"
                      )}
                    />
                  </div>
                </div>

                {/* BACK FACE (Revealed after 180deg 3D Flip — Balanced aspect ratio matching table card) */}
                <div
                  aria-hidden={!isCardFlipped}
                  className={cn(
                    "kamus-flip-face kamus-flip-back rounded-[26px] bg-white shadow-2xl border border-[var(--border)] overflow-hidden flex flex-col",
                    !isCardFlipped && "pointer-events-none"
                  )}
                >
                  {/* Top Gradient Strip */}
                  <div
                    className={cn(
                      "bg-gradient-to-r text-white px-4 py-3.5 flex items-center justify-between gap-2.5",
                      theme.heroGradient
                    )}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="size-11 rounded-2xl bg-white/18 border border-white/25 flex items-center justify-center text-2xl shrink-0">
                        <span aria-hidden="true">{pickedCard.item.emoji}</span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-white/80">
                          {pickedCard.item.category} · {pickedCard.item.difficulty}
                        </p>
                        <h2
                          id="picked-card-title"
                          className="text-base font-extrabold text-white truncate"
                        >
                          {pickedCard.item.title}
                        </h2>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleLike(pickedCard.item.id)}
                        aria-label={
                          likedIds.includes(pickedCard.item.id)
                            ? "Hapus dari favorit"
                            : "Simpan ke favorit"
                        }
                        aria-pressed={likedIds.includes(pickedCard.item.id)}
                        className="size-8 rounded-xl bg-white/16 hover:bg-white/26 border border-white/20 flex items-center justify-center text-white transition cursor-pointer"
                      >
                        {likedIds.includes(pickedCard.item.id) ? (
                          <IconHeartFilled size={16} className="text-rose-200" aria-hidden="true" />
                        ) : (
                          <IconHeart size={16} aria-hidden="true" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowBackFace(false)}
                        aria-label="Balik ke sisi depan kartu"
                        title="Lihat sisi depan kartu"
                        className="size-8 rounded-xl bg-white/16 hover:bg-white/26 border border-white/20 flex items-center justify-center text-white transition cursor-pointer"
                      >
                        <IconRotateClockwise size={16} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={handlePutCardBack}
                        aria-label="Taruh kembali kartu ke meja"
                        className="size-8 rounded-xl bg-white/16 hover:bg-white/26 border border-white/20 flex items-center justify-center text-white transition cursor-pointer"
                      >
                        <IconX size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Card Explanation Body */}
                  <div className="p-4 flex flex-col gap-3">
                    <div>
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--primary)]">
                        Penjelasan Kosakata
                      </p>
                      <p className="text-xs sm:text-[13px] text-[var(--foreground)]/85 leading-relaxed mt-1">
                        {pickedCard.item.description}
                      </p>
                    </div>

                    <div className="skeuo-inset rounded-2xl p-3 flex flex-col gap-2">
                      <p className="text-xs font-extrabold text-[var(--foreground)]">
                        Langkah Gerakan ({theme.label})
                      </p>
                      <ol className="flex flex-col gap-1.5">
                        {pickedCard.item.steps.map((step, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-2 text-xs text-[var(--foreground)]/85 leading-snug"
                          >
                            <span
                              className={cn(
                                "size-4.5 rounded-full text-[10px] font-extrabold flex items-center justify-center shrink-0 mt-0.5",
                                theme.primaryBtnClass
                              )}
                            >
                              {index + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <p className="text-[11px] text-[var(--muted-foreground)] leading-snug">
                      {getPathNoteForWord(path, pickedCard.item.title)}
                    </p>

                    <Separator />

                    {/* Actions: Tonton Video + Taruh Kembali (compact side-by-side keeps card aspect ratio ~0.80 matching table slot) */}
                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        variant="outline"
                        size="lg"
                        onClick={handlePutCardBack}
                        className="h-10 rounded-xl font-bold text-xs"
                      >
                        Taruh Kembali
                      </Button>

                      <Button
                        size="lg"
                        nativeButton={false}
                        className={cn(
                          "h-10 rounded-xl font-extrabold text-xs shadow-sm",
                          theme.primaryBtnClass
                        )}
                        render={<Link href={`/${path}/kamus/${pickedCard.item.id}`} />}
                      >
                        <IconPlayerPlayFilled data-icon="inline-start" aria-hidden="true" />
                        <span>Tonton Video</span>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>,
          document.body
        )}
    </div>
  )
}
