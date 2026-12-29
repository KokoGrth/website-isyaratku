"use client"

import { ReactNode } from "react"
import { LearningShell } from "@/components/isyarat/LearningShell"

export default function BisindoLayout({ children }: { children: ReactNode }) {
  return <LearningShell path="BISINDO">{children}</LearningShell>
}
