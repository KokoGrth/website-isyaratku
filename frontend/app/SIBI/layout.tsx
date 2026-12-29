"use client"

import { ReactNode } from "react"
import { LearningShell } from "@/components/isyarat/LearningShell"

export default function SibiLayout({ children }: { children: ReactNode }) {
  return <LearningShell path="SIBI">{children}</LearningShell>
}
