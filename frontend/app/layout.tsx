import type { Metadata } from "next"
import { Plus_Jakarta_Sans, Geist_Mono, Patrick_Hand } from "next/font/google"
import "./globals.css"
import { cn } from "@/lib/utils"
import { TooltipProvider } from "@/components/ui/tooltip"

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const patrickHand = Patrick_Hand({
  variable: "--font-handwriting",
  subsets: ["latin"],
  weight: ["400"],
})

export const metadata: Metadata = {
  title: "IsyaratKu: Belajar Bahasa Isyarat Indonesia",
  description:
    "Platform belajar bahasa isyarat Indonesia (SIBI dan BISINDO) secara interaktif, terstruktur, dan ramah pelajar.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="id"
      className={cn(
        "h-full antialiased scroll-smooth font-sans",
        plusJakartaSans.variable,
        geistMono.variable,
        patrickHand.variable
      )}
    >
      <body className="min-h-full flex flex-col font-sans">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  )
}
