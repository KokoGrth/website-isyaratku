"use client"

import { Suspense } from "react"
import { MateriDetailView } from "@/components/isyarat/MateriDetailView"

export default function BisindoMateriDetailPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-slate-500">Memuat materi BISINDO...</div>}>
      <MateriDetailView path="BISINDO" />
    </Suspense>
  )
}
