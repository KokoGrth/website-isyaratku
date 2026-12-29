"use client"

import React, { useRef, useState } from "react"
import { useRouter } from "next/navigation"
import {
  IconArrowUpRight,
  IconChevronLeft,
  IconChevronRight,
} from "@tabler/icons-react"
import {
  HeroAlfabetDoodle,
  HeroBelajarDoodle,
  HeroKamusDoodle,
  HeroPencapaianDoodle,
  HeroQuizDoodle,
} from "./HomepageIllustrations"

type CarouselCardItem = {
  id: string
  label: string
  subtitle: string
  href: string
  cardBorder: string
  Illustration: React.ComponentType<{ className?: string }>
}

const CAROUSEL_CARDS: CarouselCardItem[] = [
  {
    id: "alfabet",
    label: "Alfabet & Angka",
    subtitle: "Ejaan jari A–Z & angka 1–10",
    href: "/pilihbahasa",
    cardBorder: "border-2 border-teal-900/20",
    Illustration: HeroAlfabetDoodle,
  },
  {
    id: "kamus",
    label: "Kamus Isyarat",
    subtitle: "2.000+ kosakata & demo video",
    href: "/pilihbahasa",
    cardBorder: "border-slate-700/60",
    Illustration: HeroKamusDoodle,
  },
  {
    id: "belajar",
    label: "SIBI & BISINDO",
    subtitle: "Kurikulum terstruktur & ramah",
    href: "/pilihbahasa",
    cardBorder: "border-teal-700/30",
    Illustration: HeroBelajarDoodle,
  },
  {
    id: "quiz",
    label: "Quiz Interaktif",
    subtitle: "20 level latihan & pembahasan",
    href: "/pilihbahasa",
    cardBorder: "border-slate-700/60",
    Illustration: HeroQuizDoodle,
  },
  {
    id: "pencapaian",
    label: "Pencapaian & XP",
    subtitle: "Streak harian & lencana prestasi",
    href: "/pilihbahasa",
    cardBorder: "border-2 border-teal-900/20",
    Illustration: HeroPencapaianDoodle,
  },
]

function getCircularOffset(index: number, activeIndex: number, total: number) {
  let diff = index - activeIndex
  if (diff > total / 2) diff -= total
  if (diff < -total / 2) diff += total
  return diff
}

export default function InteractiveHeroCarousel() {
  const router = useRouter()
  const [activeIndex, setActiveIndex] = useState(2) // Default center: SIBI & BISINDO
  const [dragDelta, setDragDelta] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const pointerStartX = useRef<number | null>(null)
  const didDrag = useRef(false)

  const total = CAROUSEL_CARDS.length

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total)
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Ignore drags starting on nav buttons
    if ((e.target as HTMLElement).closest("button[data-carousel-control]")) {
      return
    }
    pointerStartX.current = e.clientX
    didDrag.current = false
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return
    const delta = e.clientX - pointerStartX.current
    if (!didDrag.current && Math.abs(delta) > 8) {
      didDrag.current = true
      setIsDragging(true)
      try {
        e.currentTarget.setPointerCapture(e.pointerId)
      } catch {
        // Ignore if pointer already released
      }
    }
    if (didDrag.current) {
      // Soft rubber-band limit
      setDragDelta(Math.max(-130, Math.min(130, delta)))
    }
  }

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return
    const delta = e.clientX - pointerStartX.current
    const wasDrag = didDrag.current
    pointerStartX.current = null
    setIsDragging(false)
    setDragDelta(0)

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }

    if (wasDrag) {
      if (delta <= -42) {
        goNext()
      } else if (delta >= 42) {
        goPrev()
      }
      // Reset didDrag on next tick so trailing click doesn't trigger card click
      setTimeout(() => {
        didDrag.current = false
      }, 0)
    }
  }

  const handleCardClick = (index: number, href: string) => {
    if (didDrag.current) {
      didDrag.current = false
      return
    }
    if (index === activeIndex) {
      router.push(href)
    } else {
      setActiveIndex(index)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault()
      goPrev()
    } else if (e.key === "ArrowRight") {
      e.preventDefault()
      goNext()
    }
  }

  const activeCard = CAROUSEL_CARDS[activeIndex]

  return (
    <div
      className="mt-10 md:mt-12 animate-hero-card-center"
      style={{ animationDelay: "0.58s" }}
    >
      {/* 3D Perspective Coverflow Stage */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Fitur Utama IsyaratKu"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        className="coverflow-stage relative mx-auto h-[340px] sm:h-[375px] md:h-[405px] w-full max-w-[1060px] select-none touch-pan-y cursor-grab active:cursor-grabbing focus:outline-none"
      >
        {CAROUSEL_CARDS.map((card, index) => {
          const offset = getCircularOffset(index, activeIndex, total)
          const absOffset = Math.abs(offset)
          const isActive = offset === 0
          const Illustration = card.Illustration

          // Compute 3D Coverflow transform mirroring the reference video
          const dragShift = isDragging ? dragDelta * 0.28 : 0
          let translateXExpr = `calc(0px + ${dragShift}px)`
          let translateZ = 60
          let rotateY = isDragging ? Math.max(-12, Math.min(12, -dragDelta * 0.08)) : 0
          let scale = 1
          let opacity = 1
          let zIndex = 30

          if (absOffset === 1) {
            const sign = offset > 0 ? 1 : -1
            translateXExpr = `calc(${sign} * var(--cf-step-1) + ${dragShift}px)`
            translateZ = -55
            rotateY = sign * -32
            scale = 0.84
            opacity = 0.92
            zIndex = 20
          } else if (absOffset === 2) {
            const sign = offset > 0 ? 1 : -1
            translateXExpr = `calc(${sign} * var(--cf-step-2) + ${dragShift}px)`
            translateZ = -155
            rotateY = sign * -54
            scale = 0.68
            opacity = 0.64
            zIndex = 10
          }

          return (
            <div
              key={card.id}
              onClick={() => handleCardClick(index, card.href)}
              role="button"
              tabIndex={-1}
              aria-label={
                isActive
                  ? `${card.label} — klik untuk mulai belajar`
                  : `Pilih kartu ${card.label}`
              }
              aria-pressed={isActive}
              className={`coverflow-card absolute top-3 left-1/2 -ml-[112px] sm:-ml-[128px] md:-ml-[138px] w-[224px] sm:w-[256px] md:w-[276px] flex flex-col items-center ${
                isDragging ? "coverflow-card-dragging" : ""
              } ${isActive ? "cursor-pointer" : "cursor-pointer"}`}
              style={{
                zIndex,
                opacity,
                transform: `translateX(${translateXExpr}) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
              }}
            >
              {/* Card Frame */}
              <div
                className={`group relative w-full h-[272px] sm:h-[310px] md:h-[336px] rounded-[28px] overflow-hidden border ${card.cardBorder} transition-shadow duration-300 ${
                  isActive
                    ? "shadow-[0_26px_55px_-14px_rgba(15,23,42,0.24)] ring-1 ring-teal-900/10"
                    : "shadow-[0_14px_30px_-10px_rgba(15,23,42,0.16)] hover:brightness-105"
                }`}
              >
                <div className="coverflow-card-clip w-full h-full">
                  <Illustration className="w-full h-full object-cover pointer-events-none transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>

                {/* Subtle top-right action indicator on active card */}
                <div
                  className={`pointer-events-none absolute top-3.5 right-3.5 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isActive
                      ? "opacity-100 scale-100 bg-white/95 text-gray-950 shadow-sm group-hover:bg-emerald-400"
                      : "opacity-0 scale-75 bg-white/80 text-gray-900"
                  }`}
                >
                  <IconArrowUpRight size={16} stroke={2.5} />
                </div>
              </div>

              {/* Clean Caption Directly Underneath Each Card (matching video!) */}
              <p
                className={`mt-3 text-center transition-all duration-300 ${
                  isActive
                    ? "text-sm font-semibold text-gray-950"
                    : "text-xs font-medium text-gray-500"
                }`}
              >
                {card.label}
              </p>
            </div>
          )
        })}
      </div>

      {/* Minimal Interactive Controls + Active Card Description */}
      <div className="mt-2 flex flex-col items-center gap-3">
        <p className="text-xs sm:text-[13px] text-gray-500 text-center">
          {activeCard.subtitle}
        </p>

        <div className="flex items-center gap-3">
          <button
            type="button"
            data-carousel-control="true"
            onClick={goPrev}
            aria-label="Kartu sebelumnya"
            className="w-9 h-9 rounded-full border border-teal-900/15 bg-white text-gray-700 flex items-center justify-center shadow-xs hover:bg-emerald-400 hover:border-emerald-400 hover:text-gray-950 transition-all duration-200 active:scale-95"
          >
            <IconChevronLeft size={18} stroke={2.2} />
          </button>

          {/* Interactive Dots */}
          <div className="flex items-center gap-1.5 px-1">
            {CAROUSEL_CARDS.map((card, i) => {
              const active = i === activeIndex
              return (
                <button
                  key={card.id}
                  type="button"
                  data-carousel-control="true"
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Tampilkan ${card.label}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active
                      ? "w-7 bg-teal-600"
                      : "w-2 bg-teal-900/20 hover:bg-teal-600/50"
                  }`}
                />
              )
            })}
          </div>

          <button
            type="button"
            data-carousel-control="true"
            onClick={goNext}
            aria-label="Kartu berikutnya"
            className="w-9 h-9 rounded-full border border-teal-900/15 bg-white text-gray-700 flex items-center justify-center shadow-xs hover:bg-emerald-400 hover:border-emerald-400 hover:text-gray-950 transition-all duration-200 active:scale-95"
          >
            <IconChevronRight size={18} stroke={2.2} />
          </button>
        </div>
      </div>
    </div>
  )
}
