"use client"

import React from "react"

type IllustrationProps = {
  className?: string
}

/* ==========================================================================
   5 COLORED INKDEX HAND-DRAWN DOODLE ILLUSTRATIONS (IsyaratKu Palette)
   Style: Bold hand-drawn ink outlines (#111827), playful 3/4 doodle
   perspective, sketchy ink hatching, burst rays, mini stars/+/x/o — colored
   with IsyaratKu's Teal (#0D9488), Emerald (#34D399), Sky SIBI (#0284C7),
   Amber (#FBBF24), White & Dark Slate (#1E293B).
   ========================================================================== */

/* ══════════════════════════════════════════════════
   DOODLE 1 — Alfabet & Angka (High-Five Signing Hands + Flashcard Stack)
   Inspired by InkDex top-left hands with wristwatch + playful doodle cards
   ══════════════════════════════════════════════════ */
export function HeroAlfabetDoodle({
  className = "w-full h-full",
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 280 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Ilustrasi Doodle Berwarna Alfabet dan Angka Isyarat"
    >
      {/* Card Canvas: Crisp Mint-Tinted Paper so ink lines pop cleanly */}
      <rect width="280" height="340" fill="#E6F7F4" />

      {/* Subtle organic doodle dots & accents around artwork */}
      <g stroke="#111827" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        {/* Burst rays above hands */}
        <path d="M98 62L92 48" />
        <path d="M126 50L128 36" />
        <path d="M164 52L172 38" />
        <path d="M196 74L210 66" />
        <path d="M74 88L60 80" />

        {/* Hand-drawn 4-point doodle stars */}
        <path
          d="M148 34L151 43L160 46L151 49L148 58L145 49L136 46L145 43L148 34Z"
          fill="#34D399"
        />
        <path
          d="M214 96L216.5 103L223.5 105.5L216.5 108L214 115L211.5 108L204.5 105.5L211.5 103L214 96Z"
          fill="#FBBF24"
        />

        {/* Tiny hollow circles, + and x */}
        <circle cx="80" cy="56" r="4" fill="#FFFFFF" />
        <circle cx="222" cy="134" r="3.5" fill="#FFFFFF" />
        <path d="M52 132H62M57 127V137" />
        <path d="M218 256L226 264M226 256L218 264" />
        <circle cx="56" cy="248" r="4" fill="#34D399" />
      </g>

      {/* Tilted Isometric Stack of 3 Alphabet Flashcards (Bottom Half) */}
      <g
        transform="translate(36, 178)"
        stroke="#111827"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Bottom Card — Sky Blue SIBI ("1") */}
        <g transform="rotate(-11 88 68)">
          <rect x="18" y="34" width="96" height="82" rx="14" fill="#0284C7" />
          {/* Sketchy edge hatch */}
          <path d="M24 102L34 110M34 102L44 110" stroke="#0F172A" strokeWidth="2.2" />
          <text
            x="44"
            y="84"
            fill="#FFFFFF"
            stroke="none"
            fontSize="30"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            1
          </text>
        </g>

        {/* Middle Card — Warm Amber ("B") */}
        <g transform="rotate(9 124 66)">
          <rect x="86" y="28" width="96" height="82" rx="14" fill="#FBBF24" />
          <path d="M164 40L174 48M164 50L174 58" stroke="#111827" strokeWidth="2.2" />
          <text
            x="148"
            y="80"
            textAnchor="middle"
            fill="#111827"
            stroke="none"
            fontSize="30"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            B
          </text>
        </g>

        {/* Front Center Card — Crisp White with Teal/Emerald Badge ("A") */}
        <g transform="rotate(-2 104 72)">
          {/* Card thickness */}
          <rect x="52" y="24" width="104" height="90" rx="15" fill="#0D9488" />
          <rect x="48" y="18" width="104" height="90" rx="15" fill="#FFFFFF" />
          <rect x="60" y="30" width="80" height="46" rx="10" fill="#CCFBF1" strokeWidth="2.6" />
          <text
            x="100"
            y="65"
            textAnchor="middle"
            fill="#0D9488"
            stroke="none"
            fontSize="34"
            fontWeight="900"
            fontFamily="sans-serif"
          >
            A
          </text>
          {/* Sketchy text line underneath */}
          <path d="M68 90H110M118 90H132" stroke="#111827" strokeWidth="2.8" />
        </g>
      </g>

      {/* Two Expressive InkDex Signing/Clapping Hands with Wristwatch (Top Half) */}
      <g
        transform="translate(52, 68)"
        stroke="#111827"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Right Hand (slightly behind, Teal Sleeve) */}
        <path
          d="M112 96L106 38C105.5 32 110 28 115 28.5C119.5 29 123 33 123.5 38L126 60L129 33C129.5 27.5 134 24 139 24.5C143.5 25 147 29 146.5 34.5L143 66L147 44C148 39 152.5 36 157 37C161.5 38 164 42.5 163 47.5L156 84C154 96 146 108 134 114L122 120Z"
          fill="#FDBA8C"
        />
        {/* Right Cuff (Teal + Hatch) */}
        <path
          d="M126 112L158 96L172 124L138 140Z"
          fill="#0D9488"
        />
        <path d="M138 116L146 130M150 110L158 124" stroke="#111827" strokeWidth="2.4" />

        {/* Left Hand (Foreground, with Signature InkDex Wristwatch!) */}
        <path
          d="M32 104L24 52C23 46.5 27 42 32 41.5C37 41 41 44.5 42 50L47 70L45 36C44.5 30.5 48.5 26 53.5 26C58.5 26 62.5 30 63 35.5L66 68L69 38C69.5 32.5 74 28.5 79 29C84 29.5 87.5 34 87 39.5L84 74L92 60C95.5 54.5 102 53.5 106.5 57C111 60.5 111.5 67 107.5 72.5L88 99C80 110 66 116 52 115L32 104Z"
          fill="#FFE4CC"
        />
        {/* Palm crease line */}
        <path d="M56 82C64 78 73 79 79 84" strokeWidth="2.4" />

        {/* Left Sleeve (Sky Blue SIBI) */}
        <path d="M6 126L34 102L58 122L28 146Z" fill="#0284C7" />
        {/* InkDex Wristwatch right on the wrist! */}
        <path d="M24 102L46 120" stroke="#111827" strokeWidth="7" />
        <circle cx="37" cy="112" r="14" fill="#FFFFFF" />
        <circle cx="37" cy="112" r="10" fill="#CCFBF1" strokeWidth="2" />
        <path d="M37 107V112L42 115" strokeWidth="2.6" />
      </g>
    </svg>
  )
}

/* ══════════════════════════════════════════════════
   DOODLE 2 — Kamus Isyarat (3/4 Isometric Dictionary + Video Play + Lens)
   On Dark Slate (#1E293B) with high-contrast white/mint/teal InkDex art!
   ══════════════════════════════════════════════════ */
export function HeroKamusDoodle({
  className = "w-full h-full",
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 280 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Ilustrasi Doodle Berwarna Kamus Video Bahasa Isyarat"
    >
      <rect width="280" height="340" fill="#1E293B" />

      {/* Bright mint/white InkDex floating doodle ornaments on dark canvas */}
      <g stroke="#6EE7B7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Burst lines around play icon */}
        <path d="M112 52L106 38" />
        <path d="M142 44V30" />
        <path d="M172 52L180 38" />
        <path d="M206 76L220 68" />
        <path d="M74 78L60 70" />

        {/* Hand-drawn doodle stars */}
        <path
          d="M58 106L60.5 113L67.5 115.5L60.5 118L58 125L55.5 118L48.5 115.5L55.5 113L58 106Z"
          fill="#34D399"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <path
          d="M226 112L229 120L237 123L229 126L226 134L223 126L215 123L223 120L226 112Z"
          fill="#FBBF24"
          stroke="#FFFFFF"
          strokeWidth="2"
        />

        {/* Tiny +, x, and hollow circles */}
        <path d="M46 242H56M51 237V247" stroke="#FFFFFF" />
        <path d="M224 238L232 246M232 238L224 246" stroke="#38BDF8" />
        <circle cx="76" cy="48" r="4" stroke="#FFFFFF" />
        <circle cx="216" cy="166" r="4" stroke="#6EE7B7" />
        <circle cx="52" cy="186" r="3.5" stroke="#FBBF24" />
      </g>

      {/* Open Hand-Drawn Dictionary Book (Isometric 3/4 InkDex Style) */}
      <g
        transform="translate(26, 148)"
        stroke="#111827"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Crisp white outer sticker contour glow for crisp contrast on dark bg */}
        <path
          d="M14 54C46 36 86 38 114 58C142 38 182 36 214 54V122C182 104 142 106 114 126C86 106 46 104 14 122V54Z"
          fill="#0D9488"
          stroke="#FFFFFF"
          strokeWidth="5"
        />
        {/* Teal hard cover */}
        <path
          d="M14 54C46 36 86 38 114 58C142 38 182 36 214 54V122C182 104 142 106 114 126C86 106 46 104 14 122V54Z"
          fill="#0D9488"
        />

        {/* Layered thick stacked white pages (InkDex notepad feel) */}
        <path
          d="M24 44C54 28 88 32 114 50V114C88 96 54 92 24 108V44Z"
          fill="#FFFFFF"
        />
        <path
          d="M204 44C174 28 140 32 114 50V114C140 96 174 92 204 108V44Z"
          fill="#F0FDFA"
        />
        {/* Extra curled page corner on bottom-right (classic InkDex detail!) */}
        <path d="M188 102C194 94 200 94 204 108L182 106Z" fill="#CCFBF1" />

        {/* Center spine crease */}
        <path d="M114 50V114" strokeWidth="3" />

        {/* Bookmark ribbon hanging down in Sky Blue SIBI */}
        <path
          d="M84 102V140L94 132L104 140V106"
          fill="#0284C7"
          stroke="#FFFFFF"
          strokeWidth="4.5"
        />
        <path d="M84 102V140L94 132L104 140V106" fill="#0284C7" />

        {/* Hand-sketched lines & little sign sketch on left page */}
        <path d="M40 56C56 50 76 52 94 60" strokeWidth="2.5" />
        <path d="M40 68C56 62 74 64 90 71" strokeWidth="2.5" />
        <path d="M40 80C54 75 72 76 86 82" strokeWidth="2.5" />

        {/* Hand-sketched vocabulary grid on right page */}
        <rect x="130" y="54" width="54" height="24" rx="6" fill="#CCFBF1" strokeWidth="2.4" />
        <path d="M138 66H174" stroke="#0D9488" strokeWidth="2.6" />
        <path d="M130 88C148 84 166 84 184 90" strokeWidth="2.5" />
      </g>

      {/* Floating Tilted Video Play Card (Emerald & White InkDex Sticker) */}
      <g
        transform="translate(94, 62) rotate(-5)"
        stroke="#111827"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* White outer halo */}
        <rect x="0" y="0" width="96" height="72" rx="18" fill="#34D399" stroke="#FFFFFF" strokeWidth="5" />
        {/* Depth shadow offset */}
        <rect x="6" y="6" width="90" height="66" rx="16" fill="#0D9488" />
        {/* Main Emerald Play Screen */}
        <rect x="0" y="0" width="90" height="66" rx="16" fill="#34D399" />
        {/* Sketchy hatching corner */}
        <path d="M72 10L80 18M64 10L80 26" stroke="#065F46" strokeWidth="2.2" />
        {/* Crisp White Play Triangle */}
        <path d="M35 20L61 33L35 46V20Z" fill="#FFFFFF" />
      </g>

      {/* Playful Floating Hand-Drawn Magnifying Glass (Bottom-Right overlap) */}
      <g
        transform="translate(178, 128) rotate(12)"
        stroke="#111827"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M38 42L54 62" stroke="#FFFFFF" strokeWidth="10" />
        <path d="M38 42L54 62" stroke="#FBBF24" strokeWidth="7" />
        <path d="M38 42L54 62" stroke="#111827" strokeWidth="3" />
        <circle cx="24" cy="24" r="21" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="5" />
        <circle cx="24" cy="24" r="21" fill="#38BDF8" />
        <circle cx="24" cy="24" r="14" fill="#E0F2FE" strokeWidth="2.6" />
        {/* Lens shine curve */}
        <path d="M17 18C19 15 23 14 27 15" stroke="#FFFFFF" strokeWidth="3" />
      </g>
    </svg>
  )
}

/* ══════════════════════════════════════════════════
   DOODLE 3 — SIBI & BISINDO (Center Hero! Lightbulb Hand + Greeting Hand)
   Directly inspired by InkDex top-right striped sleeve holding glowing bulb!
   ══════════════════════════════════════════════════ */
export function HeroBelajarDoodle({
  className = "w-full h-full",
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 280 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Ilustrasi Doodle Berwarna Belajar SIBI dan BISINDO"
    >
      {/* Card Canvas: IsyaratKu Primary Teal */}
      <rect width="280" height="340" fill="#0D9488" />

      {/* Subtle lighter hand-drawn circle backdrop */}
      <circle
        cx="140"
        cy="170"
        r="102"
        fill="#0F766E"
        opacity="0.45"
      />

      {/* Expressive Hand-Drawn Burst Rays & Doodle Stars */}
      <g stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        {/* Radiating lightbulb rays */}
        <path d="M140 34V20" />
        <path d="M104 46L94 34" />
        <path d="M176 46L186 34" />
        <path d="M84 78L70 72" />
        <path d="M196 78L210 72" />

        {/* Doodle Stars */}
        <path
          d="M52 128L55.5 138L65.5 141.5L55.5 145L52 155L48.5 145L38.5 141.5L48.5 138L52 128Z"
          fill="#34D399"
          stroke="#111827"
          strokeWidth="2.4"
        />
        <path
          d="M226 110L229 118L237 121L229 124L226 132L223 124L215 121L223 118L226 110Z"
          fill="#FBBF24"
          stroke="#111827"
          strokeWidth="2.4"
        />
        <circle cx="222" cy="54" r="4" fill="#CCFBF1" stroke="#111827" strokeWidth="2.2" />
        <path d="M52 58H62M57 53V63" stroke="#6EE7B7" strokeWidth="2.6" />
        <circle cx="52" cy="272" r="4.5" fill="#FBBF24" stroke="#111827" strokeWidth="2.2" />
        <path d="M222 276L230 284M230 276L222 284" stroke="#FFFFFF" strokeWidth="2.6" />
      </g>

      {/* TOP HALF: Signature InkDex Hand with Striped Sleeve Holding Glowing Bulb */}
      <g
        transform="translate(52, 42)"
        stroke="#111827"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Glowing Amber Lightbulb */}
        <path
          d="M88 8C66 8 50 24 50 45C50 58 57 69 66 76C70 79 72 83 72 88H104C104 83 106 79 110 76C119 69 126 58 126 45C126 24 110 8 88 8Z"
          fill="#FDE047"
        />
        {/* Inner warm highlight crescent */}
        <path
          d="M66 26C72 19 80 16 89 16"
          stroke="#FFFFFF"
          strokeWidth="3.5"
        />
        {/* Classic InkDex curly filament inside bulb! */}
        <path
          d="M78 86V64C78 58 84 58 84 64C84 70 80 70 80 64C80 58 92 58 92 64C92 70 88 70 88 64C88 58 98 58 98 64V86"
          strokeWidth="2.4"
        />
        {/* Bulb screw base */}
        <rect x="74" y="88" width="28" height="7" rx="3" fill="#E2E8F0" />
        <rect x="76" y="95" width="24" height="7" rx="3" fill="#CBD5E1" />
        <path d="M81 102H95" strokeWidth="3.5" />

        {/* Hand Holding the Lightbulb (with iconic InkDex striped sleeve!) */}
        <path
          d="M44 106C54 104 62 110 68 112C76 115 96 114 106 108C110 105 112 96 112 88C112 80 120 77 126 83C132 89 136 104 138 116L146 118L134 156L92 146C70 140 56 128 44 116C40 112 40 107 44 106Z"
          fill="#FFE4CC"
        />
        {/* Finger tuck details */}
        <path d="M62 114C67 109 73 108 78 111" strokeWidth="2.6" />
        <path d="M98 110C102 104 107 101 112 102" strokeWidth="2.6" />

        {/* Striped Sleeve Cuff (Sky Blue SIBI + Ink Stripes like InkDex!) */}
        <path
          d="M142 112L196 126L182 174L128 160Z"
          fill="#0284C7"
        />
        {/* Bold InkDex stripes on sleeve */}
        <path d="M152 116L138 162" stroke="#111827" strokeWidth="9" />
        <path d="M174 121L160 168" stroke="#FFFFFF" strokeWidth="8" />
        <path d="M174 121L160 168" stroke="#111827" strokeWidth="2.5" strokeDasharray="3 5" />
      </g>

      {/* BOTTOM HALF: Crisp White Doodle Speech Bubble + Friendly Waving Sign Hand */}
      <g
        transform="translate(36, 206)"
        stroke="#111827"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Offset doodle shadow */}
        <rect x="6" y="18" width="160" height="76" rx="20" fill="#0F766E" stroke="none" />
        {/* Crisp White Speech Bubble Card */}
        <path
          d="M18 12H148C157 12 164 19 164 28V68C164 77 157 84 148 84H52L28 102L34 84H18C9 84 2 77 2 68V28C2 19 9 12 18 12Z"
          fill="#FFFFFF"
        />
        {/* SIBI & BISINDO Colored Pills inside bubble */}
        <rect x="16" y="26" width="62" height="24" rx="12" fill="#34D399" strokeWidth="2.4" />
        <text
          x="47"
          y="42"
          textAnchor="middle"
          fill="#111827"
          stroke="none"
          fontSize="11.5"
          fontWeight="800"
          fontFamily="sans-serif"
        >
          BISINDO
        </text>
        <rect x="86" y="26" width="62" height="24" rx="12" fill="#0284C7" strokeWidth="2.4" />
        <text
          x="117"
          y="42"
          textAnchor="middle"
          fill="#FFFFFF"
          stroke="none"
          fontSize="11.5"
          fontWeight="800"
          fontFamily="sans-serif"
        >
          SIBI
        </text>
        {/* Sketchy progress line */}
        <path d="M18 66H98" stroke="#0D9488" strokeWidth="4" />
        <path d="M106 66H146" stroke="#CBD5E1" strokeWidth="4" />

        {/* Friendly Little "I Love You / Halo" Sign Hand popping on right */}
        <g transform="translate(154, 16) rotate(8)">
          <path
            d="M16 42V14C16 10.5 18.5 8 21.5 8C24.5 8 27 10.5 27 14V32H34V24C34 21 36.5 19 39 19C41.5 19 44 21 44 24V34H46V16C46 12.5 48.5 10 51.5 10C54.5 10 57 12.5 57 16V46C57 59 47.5 68 34 68H26C16 68 8 60 6 49L2 38C0.5 34.5 2.5 30.5 6 29.5C9.5 28.5 13 30.5 14 34L16 42Z"
            fill="#FDBA8C"
          />
          <path d="M27 32C27 28 34 28 34 32V42H27V32Z" fill="#FFE4CC" />
          <path d="M34 34C34 30 44 30 44 34V43H34V34Z" fill="#FFE4CC" />
        </g>
      </g>
    </svg>
  )
}

/* ══════════════════════════════════════════════════
   DOODLE 4 — Quiz Interaktif (Isometric Notepad + Pencil + Sliders + Gear)
   Directly inspired by InkDex bottom-middle notepad/pencil & bottom-right sliders!
   ══════════════════════════════════════════════════ */
export function HeroQuizDoodle({
  className = "w-full h-full",
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 280 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Ilustrasi Doodle Berwarna Kuis Interaktif"
    >
      <rect width="280" height="340" fill="#1E293B" />

      {/* Bright InkDex micro-ornaments on dark slate */}
      <g stroke="#6EE7B7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M52 62L55 70L63 73L55 76L52 84L49 76L41 73L49 70L52 62Z"
          fill="#FBBF24"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <path
          d="M230 144L232.5 151L239.5 153.5L232.5 156L230 163L227.5 156L220.5 153.5L227.5 151L230 144Z"
          fill="#34D399"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <circle cx="222" cy="54" r="4" stroke="#FFFFFF" />
        <path d="M44 268H54M49 263V273" stroke="#38BDF8" />
        <path d="M226 276L234 284M234 276L226 284" stroke="#FBBF24" />
      </g>

      {/* TOP HALF: Spiral Quiz Calendar / Checklist Card + Gear (InkDex Style!) */}
      <g
        transform="translate(36, 46)"
        stroke="#111827"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Spiral Checklist Board with White Sticker Halo */}
        <path
          d="M16 24L130 10L144 114L30 128Z"
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="5.5"
        />
        {/* Teal Stand Back */}
        <path d="M16 24L4 112L30 128Z" fill="#0D9488" />
        {/* Front Board */}
        <path d="M16 24L130 10L144 114L30 128Z" fill="#FFFFFF" />
        {/* Top Sky-Blue Header Band */}
        <path d="M16 24L130 10L134 38L20 52Z" fill="#0284C7" />
        {/* Spiral Wire Rings (classic InkDex detail!) */}
        <path d="M32 24C30 12 38 8 42 18" stroke="#FFFFFF" strokeWidth="4.5" />
        <path d="M32 24C30 12 38 8 42 18" stroke="#111827" strokeWidth="2.8" />
        <path d="M58 21C56 9 64 5 68 15" stroke="#FFFFFF" strokeWidth="4.5" />
        <path d="M58 21C56 9 64 5 68 15" stroke="#111827" strokeWidth="2.8" />
        <path d="M84 18C82 6 90 2 94 12" stroke="#FFFFFF" strokeWidth="4.5" />
        <path d="M84 18C82 6 90 2 94 12" stroke="#111827" strokeWidth="2.8" />
        <path d="M110 15C108 3 116 -1 120 9" stroke="#FFFFFF" strokeWidth="4.5" />
        <path d="M110 15C108 3 116 -1 120 9" stroke="#111827" strokeWidth="2.8" />

        {/* Checklist rows with Emerald checkmarks */}
        <rect x="34" y="60" width="16" height="16" rx="4" fill="#34D399" strokeWidth="2.4" />
        <path d="M38 68L41 71L47 64" strokeWidth="2.6" />
        <path d="M58 67L116 60" strokeWidth="2.8" />

        <rect x="38" y="86" width="16" height="16" rx="4" fill="#34D399" strokeWidth="2.4" />
        <path d="M42 94L45 97L51 90" strokeWidth="2.6" />
        <path d="M62 93L110 87" strokeWidth="2.8" />

        {/* Little Hand-Drawn Gear next to board (echoing InkDex bottom-right!) */}
        <g transform="translate(154, 34)">
          <path
            d="M24 4L28 10L36 8L37 16L44 20L40 27L44 34L37 38L36 46L28 44L24 50L20 44L12 46L11 38L4 34L8 27L4 20L11 16L12 8L20 10L24 4Z"
            fill="#FBBF24"
            stroke="#FFFFFF"
            strokeWidth="4.5"
          />
          <path
            d="M24 4L28 10L36 8L37 16L44 20L40 27L44 34L37 38L36 46L28 44L24 50L20 44L12 46L11 38L4 34L8 27L4 20L11 16L12 8L20 10L24 4Z"
            fill="#FBBF24"
          />
          <circle cx="24" cy="27" r="9" fill="#1E293B" />
        </g>
      </g>

      {/* BOTTOM HALF: Isometric Quiz Notepad + Chunky Amber Pencil + Mini Ticket */}
      <g
        transform="translate(36, 168)"
        stroke="#111827"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Mini XP Ticket (echoing InkDex little stub ticket!) */}
        <g transform="translate(8, 66) rotate(-18)">
          <path
            d="M0 8C0 4 4 0 8 0H46C50 0 54 4 54 8V16C50 16 50 24 54 24V32C54 36 50 40 46 40H8C4 40 0 36 0 32V24C4 24 4 16 0 16V8Z"
            fill="#34D399"
            stroke="#FFFFFF"
            strokeWidth="4.5"
          />
          <path
            d="M0 8C0 4 4 0 8 0H46C50 0 54 4 54 8V16C50 16 50 24 54 24V32C54 36 50 40 46 40H8C4 40 0 36 0 32V24C4 24 4 16 0 16V8Z"
            fill="#34D399"
          />
          <text
            x="27"
            y="24"
            textAnchor="middle"
            fill="#111827"
            stroke="none"
            fontSize="12"
            fontWeight="900"
            fontFamily="sans-serif"
          >
            +50
          </text>
        </g>

        {/* Isometric Stacked Answer Pad with Curled Corner */}
        <path
          d="M64 46L140 16L208 66L132 108Z"
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="5.5"
        />
        {/* Paper stack thickness lines */}
        <path d="M64 46V64L132 126L208 84V66" fill="#CCFBF1" />
        <path d="M64 55L132 117L208 75" strokeWidth="2.2" />
        {/* Top crisp white sheet */}
        <path d="M64 46L140 16L208 66L132 108Z" fill="#FFFFFF" />
        {/* Sketchy quiz lines on pad */}
        <path d="M96 48L134 33" stroke="#0D9488" strokeWidth="2.8" />
        <path d="M108 60L152 43" stroke="#0284C7" strokeWidth="2.8" />
        <path d="M122 72L154 59" stroke="#111827" strokeWidth="2.6" />

        {/* Chunky Hand-Drawn Pencil writing on the pad (Amber & Teal!) */}
        <g transform="translate(154, -22) rotate(26)">
          {/* White halo */}
          <path
            d="M8 10C8 4 13 0 19 0C25 0 30 4 30 10V78L19 102L8 78V10Z"
            fill="#FBBF24"
            stroke="#FFFFFF"
            strokeWidth="5"
          />
          {/* Eraser top */}
          <path d="M8 10C8 4 13 0 19 0C25 0 30 4 30 10V18H8V10Z" fill="#34D399" />
          {/* Metal ferrule */}
          <rect x="8" y="18" width="22" height="8" fill="#E2E8F0" />
          {/* Yellow Pencil Body */}
          <rect x="8" y="26" width="22" height="52" fill="#FBBF24" />
          <line x1="15" y1="26" x2="15" y2="78" strokeWidth="2.2" />
          <line x1="23" y1="26" x2="23" y2="78" strokeWidth="2.2" />
          {/* Sharpened wood tip + graphite point */}
          <path d="M8 78L19 102L30 78H8Z" fill="#FFE4CC" />
          <path d="M15 93L19 102L23 93H15Z" fill="#111827" />
        </g>
      </g>
    </svg>
  )
}

/* ══════════════════════════════════════════════════
   DOODLE 5 — Pencapaian & XP (Trophy + Hatched InkDex Shield + Streak)
   Inspired by InkDex checkered shield + burst rays!
   ══════════════════════════════════════════════════ */
export function HeroPencapaianDoodle({
  className = "w-full h-full",
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 280 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Ilustrasi Doodle Berwarna Pencapaian dan Progres Belajar"
    >
      {/* Card Canvas: Crisp Mint-Tinted Paper matching Card 1 symmetry */}
      <rect width="280" height="340" fill="#E6F7F4" />

      {/* Expressive InkDex Burst Rays & Doodle Accents */}
      <g stroke="#111827" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M140 42V26" />
        <path d="M98 54L88 40" />
        <path d="M182 54L192 40" />
        <path d="M62 86L48 78" />
        <path d="M218 86L232 78" />

        {/* Doodle 4-point stars */}
        <path
          d="M52 136L55 145L64 148L55 151L52 160L49 151L40 148L49 145L52 136Z"
          fill="#34D399"
        />
        <path
          d="M226 122L229.5 132L239.5 135.5L229.5 139L226 149L222.5 139L212.5 135.5L222.5 132L226 122Z"
          fill="#FBBF24"
        />
        <circle cx="62" cy="54" r="4" fill="#FFFFFF" />
        <circle cx="220" cy="238" r="4" fill="#34D399" />
        <path d="M48 242H58M53 237V247" />
        <path d="M218 52L226 60M226 52L218 60" />
      </g>

      {/* Main Hand-Drawn Trophy + Checkered InkDex Shield */}
      <g
        transform="translate(50, 62)"
        stroke="#111827"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Background Checkered/Hatched Shield (InkDex top-middle signature!) */}
        <g transform="translate(116, -6) rotate(10)">
          <path
            d="M34 4L66 16V44C66 64 52 78 34 86C16 78 2 64 2 44V16L34 4Z"
            fill="#FFFFFF"
          />
          {/* Top-right & bottom-left colored shield quadrants */}
          <path d="M34 4L66 16V44H34V4Z" fill="#0284C7" />
          <path d="M2 44H34V86C16 78 2 64 2 44Z" fill="#0D9488" />
          {/* Sketchy ink crosshatch inside teal quadrant */}
          <path d="M12 52L24 64M10 62L24 76" stroke="#111827" strokeWidth="2.2" />
        </g>

        {/* Shadow oval on ground */}
        <ellipse cx="90" cy="224" rx="64" ry="12" fill="#99F6E4" stroke="none" />

        {/* Circular Hand-Drawn Progress Arrows framing the trophy */}
        <path
          d="M18 118C4 152 16 188 52 200"
          stroke="#0D9488"
          strokeWidth="6"
        />
        <path d="M40 189L58 201L39 208Z" fill="#0D9488" strokeWidth="2.6" />

        <path
          d="M164 114C178 148 164 184 128 198"
          stroke="#34D399"
          strokeWidth="6"
        />
        <path d="M140 187L122 199L141 206Z" fill="#34D399" strokeWidth="2.6" />

        {/* Hand-Drawn Golden Trophy Cup */}
        {/* Left & Right Curved Handles */}
        <path
          d="M46 48H24C22 78 34 98 54 102"
          fill="none"
          stroke="#111827"
          strokeWidth="10"
        />
        <path
          d="M46 48H24C22 78 34 98 54 102"
          fill="none"
          stroke="#FBBF24"
          strokeWidth="4.5"
        />
        <path
          d="M134 48H156C158 78 146 98 126 102"
          fill="none"
          stroke="#111827"
          strokeWidth="10"
        />
        <path
          d="M134 48H156C158 78 146 98 126 102"
          fill="none"
          stroke="#FBBF24"
          strokeWidth="4.5"
        />

        {/* Cup Body */}
        <path
          d="M44 36H136V88C136 118 116 140 90 140C64 140 44 118 44 88V36Z"
          fill="#FBBF24"
        />
        {/* Crisp White Trophy Banner Stripe + Sketchy Shade */}
        <path d="M45 60H135V82H45V60Z" fill="#FFFFFF" />
        {/* Star emblem on cup */}
        <path
          d="M90 64L93 70L99.5 71L94.8 75.5L96 82L90 78.8L84 82L85.2 75.5L80.5 71L87 70L90 64Z"
          fill="#0D9488"
          strokeWidth="2"
        />
        {/* Cup lip highlight */}
        <path d="M54 46H74" stroke="#FFFFFF" strokeWidth="3.5" />
        {/* Sketchy hatching on right side of cup */}
        <path d="M118 96L128 104M114 106L124 114" strokeWidth="2.2" />

        {/* Stem & Pedestal Base */}
        <path d="M78 140H102V172H78V140Z" fill="#F59E0B" />
        <path d="M56 172H124L130 194H50L56 172Z" fill="#0D9488" />
        <rect x="44" y="194" width="92" height="18" rx="7" fill="#1E293B" />
        {/* Crisp XP Label on pedestal */}
        <rect x="66" y="179" width="48" height="10" rx="4" fill="#FFFFFF" strokeWidth="2" />

        {/* Floating Checkmark Medal (Bottom Right) */}
        <g transform="translate(124, 152)">
          <circle cx="24" cy="24" r="22" fill="#34D399" />
          <path d="M14 24L21 31L34 17" stroke="#111827" strokeWidth="4" />
        </g>

        {/* Floating Streak Flame Badge (Bottom Left) */}
        <g transform="translate(10, 146)">
          <circle cx="20" cy="20" r="19" fill="#FFFFFF" />
          <path
            d="M20 8C24 13 28 16 28 22C28 27 24.5 31 20 31C15.5 31 12 27 12 22C12 18 14 15 16 13C16 16 17.5 17 18.5 17C18 14 18.5 11 20 8Z"
            fill="#FBBF24"
            strokeWidth="2.4"
          />
        </g>
      </g>
    </svg>
  )
}

/* ══════════════════════════════════════════════════
   PROGRAM CARD 1 — Jalur BISINDO
   Clean borderless 2D Flat Vector on #0D9488 (matches Program 2 SIBI 2D style)
   ══════════════════════════════════════════════════ */
export function ProgramBisindo2D({
  className = "w-full h-full",
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 360 225"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Ilustrasi 2D Pembelajaran Jalur BISINDO"
    >
      <rect width="360" height="225" fill="#0D9488" />
      <circle cx="180" cy="112" r="94" fill="#0F766E" opacity="0.35" />

      <rect x="44" y="176" width="272" height="12" rx="6" fill="#FFFFFF" />
      <rect x="56" y="188" width="248" height="5" rx="2.5" fill="#0F766E" opacity="0.6" />

      <g transform="translate(56, 122)">
        <path d="M22 26C12 18 11 7 18 3C24 9 25 18 22 26Z" fill="#34D399" />
        <path d="M24 26C28 14 36 8 42 12C40 20 34 25 24 26Z" fill="#6EE7B7" />
        <path d="M22 28C10 26 4 19 8 14C15 16 20 22 22 28Z" fill="#10B981" />
        <path d="M9 28H37L33 54H13L9 28Z" fill="#FFFFFF" />
        <rect x="6" y="25" width="34" height="6" rx="3" fill="#E2E8F0" />
      </g>

      <g transform="translate(108, 38)">
        <rect x="6" y="8" width="154" height="138" rx="16" fill="#0F766E" opacity="0.55" />
        <rect width="154" height="138" rx="16" fill="#1E293B" />
        <rect x="9" y="9" width="136" height="120" rx="10" fill="#F8FAFC" />

        <rect x="17" y="17" width="120" height="15" rx="7.5" fill="#FFFFFF" />
        <circle cx="25" cy="24.5" r="3.5" fill="#0D9488" />
        <rect x="34" y="22.5" width="44" height="4" rx="2" fill="#CBD5E1" />
        <circle cx="118" cy="24.5" r="3" fill="#34D399" />
        <circle cx="127" cy="24.5" r="3" fill="#FBBF24" />

        <rect x="17" y="38" width="28" height="83" rx="8" fill="#FFFFFF" />
        <rect x="22" y="46" width="18" height="7" rx="3.5" fill="#0D9488" />
        <rect x="22" y="59" width="18" height="7" rx="3.5" fill="#CCFBF1" />
        <rect x="22" y="72" width="18" height="7" rx="3.5" fill="#CCFBF1" />
        <rect x="22" y="98" width="18" height="14" rx="5" fill="#E0F2FE" />

        <rect x="51" y="38" width="58" height="83" rx="10" fill="#FFFFFF" />
        <rect x="57" y="44" width="46" height="50" rx="8" fill="#0D9488" />
        <g transform="translate(67, 50) scale(0.56)">
          <path
            d="M12 28V12C12 10 13.5 8.5 15.5 8.5C17.5 8.5 19 10 19 12V23H20V8.5C20 6.5 21.5 5 23.5 5C25.5 5 27 6.5 27 8.5V23H28V10.5C28 8.5 29.5 7 31.5 7C33.5 7 35 8.5 35 10.5V25H36V16.5C36 14.8 37.4 13.5 39 13.5C40.7 13.5 42 14.8 42 16.5V31C42 38.5 36.5 44 29 44H22C16 44 11 39.5 9.8 33.8L6.5 26C5.8 24.2 6.7 22.2 8.5 21.5C10.3 20.8 12.1 21.8 12.8 23.6L14 27"
            fill="#FFFFFF"
          />
        </g>
        <rect x="59" y="101" width="42" height="5" rx="2.5" fill="#0D9488" />
        <rect x="65" y="110" width="30" height="4" rx="2" fill="#CBD5E1" />

        <rect x="115" y="38" width="22" height="39" rx="8" fill="#34D399" />
        <path d="M123 52L131 57.5L123 63V52Z" fill="#FFFFFF" />

        <rect x="115" y="83" width="22" height="38" rx="8" fill="#FBBF24" />
        <path d="M121 102L124.5 105.5L131 99" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <g transform="translate(52, 54)">
        <rect width="46" height="30" rx="10" fill="#FFFFFF" />
        <path d="M14 29L10 38L22 29Z" fill="#FFFFFF" />
        <circle cx="15" cy="15" r="3" fill="#0D9488" />
        <circle cx="23" cy="15" r="3" fill="#34D399" />
        <circle cx="31" cy="15" r="3" fill="#0284C7" />
      </g>

      <g transform="translate(270, 96)">
        <path d="M12 28L-10 80H26L22 28H12Z" fill="#FEF08A" opacity="0.18" />
        <path d="M28 76C38 56 38 30 24 18" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M8 26C8 14 16 8 25 10L31 24L8 26Z" fill="#FFFFFF" />
        <circle cx="18" cy="26" r="4.5" fill="#FBBF24" />
        <rect x="11" y="72" width="32" height="8" rx="4" fill="#FBBF24" />
      </g>
    </svg>
  )
}

/* ══════════════════════════════════════════════════
   PROGRAM CARD 3 — Kamus & Quiz Seru
   Clean borderless 2D Flat Vector on #0D9488 (matches Program 2 SIBI 2D style)
   ══════════════════════════════════════════════════ */
export function ProgramKamus2D({
  className = "w-full h-full",
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 360 225"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Ilustrasi 2D Kamus Kosakata dan Kuis Isyarat"
    >
      <rect width="360" height="225" fill="#0D9488" />
      <circle cx="180" cy="116" r="94" fill="#0F766E" opacity="0.38" />

      <g transform="translate(54, 128)">
        <path d="M38 64C18 48 10 26 20 6C34 18 42 40 38 64Z" fill="#34D399" />
        <path d="M34 64C12 60 2 45 6 32C20 34 32 46 34 64Z" fill="#6EE7B7" />
      </g>

      <g transform="translate(182, 118) rotate(4) translate(-98, -74)">
        <rect x="6" y="9" width="196" height="148" rx="18" fill="#0F766E" opacity="0.65" />
        <rect width="196" height="148" rx="18" fill="#FFFFFF" />

        <circle cx="20" cy="18" r="4.5" fill="#0D9488" />
        <rect x="31" y="15" width="46" height="6" rx="3" fill="#E2E8F0" />
        <rect x="138" y="15" width="38" height="6" rx="3" fill="#0284C7" />

        <rect x="14" y="32" width="52" height="48" rx="10" fill="#34D399" />
        <circle cx="40" cy="50" r="10" fill="#FFFFFF" opacity="0.95" />
        <path d="M36 51L39 46L44 51" stroke="#0D9488" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="22" y="67" width="22" height="4" rx="2" fill="#FFFFFF" />
        <circle cx="55" cy="69" r="5" fill="#FFFFFF" />
        <path d="M52.5 69L54.2 70.7L57.5 67.5" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="72" y="32" width="52" height="48" rx="10" fill="#0284C7" />
        <circle cx="98" cy="50" r="10" fill="#FFFFFF" opacity="0.95" />
        <path d="M95 54V46M101 54V46" stroke="#0284C7" strokeWidth="2.6" strokeLinecap="round" />
        <rect x="80" y="67" width="22" height="4" rx="2" fill="#BAE6FD" />
        <circle cx="113" cy="69" r="5" fill="#FFFFFF" />
        <path d="M110.5 69L112.2 70.7L115.5 67.5" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="130" y="32" width="52" height="48" rx="10" fill="#34D399" />
        <circle cx="156" cy="50" r="10" fill="#FFFFFF" opacity="0.95" />
        <text x="156" y="54" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="800" fontFamily="sans-serif">
          B
        </text>
        <rect x="138" y="67" width="22" height="4" rx="2" fill="#FFFFFF" />
        <circle cx="171" cy="69" r="5" fill="#CCFBF1" />

        <rect x="14" y="87" width="52" height="48" rx="10" fill="#0284C7" />
        <circle cx="40" cy="105" r="10" fill="#FFFFFF" opacity="0.95" />
        <text x="40" y="109" textAnchor="middle" fill="#0284C7" fontSize="11" fontWeight="800" fontFamily="sans-serif">
          C
        </text>
        <rect x="22" y="122" width="22" height="4" rx="2" fill="#BAE6FD" />
        <circle cx="55" cy="124" r="5" fill="#7DD3FC" />

        <rect x="72" y="87" width="52" height="48" rx="10" fill="#34D399" />
        <circle cx="98" cy="105" r="10" fill="#FFFFFF" opacity="0.95" />
        <path d="M94 105L97 108L102 102" stroke="#059669" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="80" y="122" width="22" height="4" rx="2" fill="#FFFFFF" />
        <circle cx="113" cy="124" r="5" fill="#FFFFFF" />
        <path d="M110.5 124L112.2 125.7L115.5 122.5" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="130" y="87" width="52" height="48" rx="10" fill="#0284C7" />
        <circle cx="156" cy="105" r="10" fill="#FFFFFF" opacity="0.95" />
        <path d="M153 102L160 105.5L153 109V102Z" fill="#0284C7" />
        <rect x="138" y="122" width="22" height="4" rx="2" fill="#BAE6FD" />
        <circle cx="171" cy="124" r="5" fill="#FFFFFF" />
        <path d="M168.5 124L170.2 125.7L173.5 122.5" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <g transform="translate(48, 26)">
        <line x1="16" y1="36" x2="5" y2="50" stroke="#0284C7" strokeWidth="8.5" strokeLinecap="round" />
        <circle cx="27" cy="23" r="17" fill="#FFFFFF" />
        <circle cx="27" cy="23" r="12" fill="#BAE6FD" />
        <path d="M21 18C23 15.5 26.5 15 29 16" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
      </g>

      <g transform="translate(272, 20)">
        <circle cx="24" cy="24" r="21" fill="#FBBF24" />
        <circle cx="24" cy="24" r="15" fill="#FDE047" />
        <path
          d="M24 14L26.8 19.7L33 20.6L28.5 25L29.6 31.2L24 28.3L18.4 31.2L19.5 25L15 20.6L21.2 19.7L24 14Z"
          fill="#FFFFFF"
        />
      </g>
    </svg>
  )
}
