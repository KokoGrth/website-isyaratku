"use client"

import React, { useMemo } from "react"

export type LanguageStage = "center" | "sibi" | "bisindo"

type HandLogo3DProps = {
  stage: LanguageStage
  tiltX?: number
  tiltY?: number
  className?: string
}

const SLICE_COUNT = 29
const CENTER_INDEX = Math.floor(SLICE_COUNT / 2) // 14
const SLICE_STEP_PX = 1.15

const TEAL_FACE =
  "linear-gradient(135deg, #2DD4BF 0%, #0D9488 46%, #007369 100%)"
const BLUE_FACE =
  "linear-gradient(135deg, #38BDF8 0%, #0284C7 44%, #0C40B5 100%)"

function getSliceBackground(index: number, stage: LanguageStage): string {
  const isFront = index === SLICE_COUNT - 1
  const isBack = index === 0

  if (stage === "sibi") {
    if (isFront || isBack) return BLUE_FACE
    const distFromCenter = Math.abs(index - CENTER_INDEX) / CENTER_INDEX // 0..1
    const lightness = Math.round(22 + distFromCenter * 18) // deep cobalt center -> brighter rim
    return `hsl(214, 82%, ${lightness}%)`
  }

  if (stage === "bisindo") {
    if (isFront || isBack) return TEAL_FACE
    const distFromCenter = Math.abs(index - CENTER_INDEX) / CENTER_INDEX
    const lightness = Math.round(18 + distFromCenter * 15) // deep teal center -> brighter rim
    return `hsl(174, 82%, ${lightness}%)`
  }

  // stage === "center": Front = BISINDO Teal, Back = SIBI Blue (bolak-balik!)
  if (isFront) return TEAL_FACE
  if (isBack) return BLUE_FACE

  if (index > CENTER_INDEX) {
    // Front half extruded edge: sculpted deep Teal
    const t = (index - CENTER_INDEX) / CENTER_INDEX
    const lightness = Math.round(19 + t * 14)
    return `hsl(174, 80%, ${lightness}%)`
  }

  if (index < CENTER_INDEX) {
    // Back half extruded edge: sculpted deep SIBI Blue
    const t = (CENTER_INDEX - index) / CENTER_INDEX
    const lightness = Math.round(22 + t * 17)
    return `hsl(215, 80%, ${lightness}%)`
  }

  // Exact center seam dividing Teal & Blue halves
  return "#0A3854"
}

export default function HandLogo3D({
  stage,
  tiltX = 0,
  tiltY = 0,
  className = "w-[220px] h-[220px] sm:w-[270px] sm:h-[270px] lg:w-[320px] lg:h-[320px]",
}: HandLogo3DProps) {
  const slices = useMemo(
    () =>
      Array.from({ length: SLICE_COUNT }, (_, i) => ({
        index: i,
        z: (i - CENTER_INDEX) * SLICE_STEP_PX,
      })),
    []
  )

  const frontZ = (SLICE_COUNT - 1 - CENTER_INDEX) * SLICE_STEP_PX + 0.45
  const backZ = (0 - CENTER_INDEX) * SLICE_STEP_PX - 0.45

  const shadowGradient =
    stage === "sibi"
      ? "radial-gradient(ellipse at center, rgba(2, 132, 199, 0.42) 0%, rgba(12, 64, 181, 0.14) 55%, transparent 76%)"
      : stage === "bisindo"
        ? "radial-gradient(ellipse at center, rgba(13, 148, 136, 0.42) 0%, rgba(6, 95, 91, 0.14) 55%, transparent 76%)"
        : "radial-gradient(ellipse at center, rgba(13, 148, 136, 0.34) 0%, rgba(2, 132, 199, 0.22) 48%, transparent 76%)"

  return (
    <div
      className="hand3d-scene relative flex flex-col items-center justify-center select-none pointer-events-none"
      aria-label={
        stage === "sibi"
          ? "Logo 3D Tangan IsyaratKu berwarna Biru SIBI berputar"
          : stage === "bisindo"
            ? "Logo 3D Tangan IsyaratKu berwarna Teal BISINDO berputar"
            : "Logo 3D Tangan IsyaratKu berwarna Teal dan Biru berputar"
      }
      role="img"
    >
      {/* Interactive subtle pointer tilt wrapper */}
      <div
        className="transition-transform duration-300 ease-out"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
        }}
      >
        {/* Levitation bob */}
        <div className="hand3d-bob">
          {/* Basketball-on-finger continuous Y-axis spin */}
          <div
            className={`relative ${className} ${
              stage === "center" ? "hand3d-spinner" : "hand3d-spinner-detail"
            }`}
          >
            {/* 29 True Extruded 3D Slices using exact transparent IsyaratKu hand mask */}
            {slices.map((slice) => (
              <div
                key={slice.index}
                className="hand3d-slice"
                style={{
                  transform: `translateZ(${slice.z}px)`,
                  background: getSliceBackground(slice.index, stage),
                }}
              />
            ))}

            {/* Animated Glossy Specular Sheen on Front Face */}
            <div
              className="hand3d-slice hand3d-sheen"
              style={{
                transform: `translateZ(${frontZ}px)`,
              }}
            />

            {/* Animated Glossy Specular Sheen on Back Face */}
            <div
              className="hand3d-slice hand3d-sheen"
              style={{
                transform: `translateZ(${backZ}px)`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Grounded 3D Elliptical Floor Shadow */}
      <div
        className="hand3d-shadow mt-5 h-7 w-[68%] rounded-full blur-md transition-all duration-700"
        style={{ background: shadowGradient }}
      />
    </div>
  )
}
