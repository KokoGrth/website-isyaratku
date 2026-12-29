"use client"

import { Suspense } from "react"
import { MateriDetailView } from "@/components/isyarat/MateriDetailView"

export default function SibiMateriDetailPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-slate-500">Memuat materi SIBI...</div>}>
      <MateriDetailView path="SIBI" />
    </Suspense>
  )
}
