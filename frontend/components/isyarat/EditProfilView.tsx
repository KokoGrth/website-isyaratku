"use client"

import { CSSProperties, ChangeEvent, FormEvent, useRef, useState, useSyncExternalStore } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  IconAlertTriangle,
  IconArrowLeft,
  IconCamera,
  IconCheck,
  IconCircleCheckFilled,
  IconEye,
  IconEyeOff,
  IconLock,
  IconMail,
  IconRefresh,
  IconRotateClockwise,
  IconShieldLock,
  IconTrash,
  IconUpload,
  IconUserEdit,
} from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Separator } from "@/components/ui/separator"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { LearningPath, PATH_THEMES, clearWatchedVideos } from "./path-theme"
import {
  LEARNER_ROLES,
  LearnerRole,
  clearStoredUserProfile,
  getDefaultUserProfile,
  getInitials,
  getServerThemeMode,
  getServerUserProfile,
  readStoredThemeMode,
  readStoredUserProfileRaw,
  resolveAvatarSrc,
  saveStoredUserProfile,
  subscribeThemeMode,
  subscribeUserProfile,
} from "./profil-data"

type EditSection = "identitas" | "keamanan"

const PRESET_AVATARS: { id: string; label: string; src: string }[] = [
  { id: "preset-1", label: "Avatar Biru", src: "/profilanon1.jpeg" },
  { id: "preset-2", label: "Avatar Teal", src: "/profile1.jpg" },
  { id: "initials", label: "Inisial", src: "initials" },
]

const stagger = (index: number): CSSProperties =>
  ({ "--stagger": index } as CSSProperties)

export function EditProfilView({ path }: { path: LearningPath }) {
  const router = useRouter()
  const theme = PATH_THEMES[path]
  const isSibi = path === "SIBI"
  const fileInputRef = useRef<HTMLInputElement>(null)

  const displayMode = useSyncExternalStore(
    subscribeThemeMode,
    readStoredThemeMode,
    getServerThemeMode
  )
  const isDark = displayMode === "dark"

  const storedProfile = useSyncExternalStore(
    subscribeUserProfile,
    readStoredUserProfileRaw,
    getServerUserProfile
  )
  const savedProfile = storedProfile ?? getDefaultUserProfile(path)

  const [activeSection, setActiveSection] = useState<EditSection>("identitas")

  // Nullable draft overrides so SSR & client hydration stay perfectly aligned without effect-setState
  const [draftFullName, setDraftFullName] = useState<string | null>(null)
  const [draftUsername, setDraftUsername] = useState<string | null>(null)
  const [draftBio, setDraftBio] = useState<string | null>(null)
  const [draftRole, setDraftRole] = useState<LearnerRole | null>(null)
  const [draftAvatar, setDraftAvatar] = useState<string | null>(null)
  const [draftEmail, setDraftEmail] = useState<string | null>(null)

  const fullName = draftFullName ?? savedProfile.fullName
  const username = draftUsername ?? savedProfile.username
  const bio = draftBio ?? savedProfile.bio
  const role = draftRole ?? savedProfile.role
  const avatarSrc = draftAvatar ?? savedProfile.avatarSrc
  const email = draftEmail ?? savedProfile.email

  const previewAvatar = resolveAvatarSrc(avatarSrc, path)
  const previewInitials = getInitials(fullName)

  const isIdentityDirty =
    fullName !== savedProfile.fullName ||
    username !== savedProfile.username ||
    bio !== savedProfile.bio ||
    role !== savedProfile.role ||
    avatarSrc !== savedProfile.avatarSrc

  const isEmailDirty = email.trim() !== savedProfile.email

  // Feedback & validation states
  const [avatarError, setAvatarError] = useState<string | null>(null)
  const [identityErrors, setIdentityErrors] = useState<{
    fullName?: string
    username?: string
  }>({})
  const [identitySavedMsg, setIdentitySavedMsg] = useState<string | null>(null)

  const [emailError, setEmailError] = useState<string | null>(null)
  const [emailSavedMsg, setEmailSavedMsg] = useState<string | null>(null)

  // Password form state
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showCurrentPw, setShowCurrentPw] = useState(false)
  const [showNewPw, setShowNewPw] = useState(false)
  const [showConfirmPw, setShowConfirmPw] = useState(false)
  const [pwErrors, setPwErrors] = useState<{
    current?: string
    next?: string
    confirm?: string
  }>({})
  const [pwSavedMsg, setPwSavedMsg] = useState<string | null>(null)

  // Danger zone dialogs & feedback
  const [resetDialogOpen, setResetDialogOpen] = useState(false)
  const [resetDoneMsg, setResetDoneMsg] = useState<string | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [deleteConfirmText, setDeleteConfirmText] = useState("")

  const hasMinLength = newPassword.length >= 8
  const hasLetterAndNumber = /[a-zA-Z]/.test(newPassword) && /\d/.test(newPassword)

  const pathBadgeClass = isDark
    ? isSibi
      ? "bg-sky-500/16 text-sky-200 border border-sky-400/30"
      : "bg-teal-500/16 text-teal-200 border border-teal-400/30"
    : theme.softBadgeClass

  function handleAvatarFileChange(e: ChangeEvent<HTMLInputElement>) {
    setAvatarError(null)
    setIdentitySavedMsg(null)
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith("image/")) {
      setAvatarError("Pilih berkas gambar berformat JPG, PNG, atau WebP.")
      e.target.value = ""
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      setAvatarError("Ukuran foto maksimal 2 MB agar tetap ringan dimuat.")
      e.target.value = ""
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setDraftAvatar(reader.result)
      }
    }
    reader.onerror = () => {
      setAvatarError("Gagal membaca file gambar. Coba pilih gambar lain.")
    }
    reader.readAsDataURL(file)
    e.target.value = ""
  }

  function handleCancelIdentity() {
    setDraftFullName(null)
    setDraftUsername(null)
    setDraftBio(null)
    setDraftRole(null)
    setDraftAvatar(null)
    setIdentityErrors({})
    setAvatarError(null)
    setIdentitySavedMsg(null)
  }

  function handleSaveIdentity(e: FormEvent) {
    e.preventDefault()
    setIdentitySavedMsg(null)

    const cleanName = fullName.trim()
    const rawUser = username.trim()
    const normalizedUser = rawUser
      ? rawUser.startsWith("@")
        ? rawUser
        : `@${rawUser}`
      : ""

    const nextErrors: { fullName?: string; username?: string } = {}
    if (cleanName.length < 2) {
      nextErrors.fullName = "Nama lengkap minimal terdiri dari 2 karakter."
    }
    if (normalizedUser.length < 4) {
      nextErrors.username = "Username minimal terdiri dari 3 karakter."
    } else if (/\s/.test(normalizedUser)) {
      nextErrors.username = "Username tidak boleh mengandung spasi."
    }

    if (Object.keys(nextErrors).length > 0) {
      setIdentityErrors(nextErrors)
      return
    }

    setIdentityErrors({})
    saveStoredUserProfile({
      ...savedProfile,
      fullName: cleanName,
      username: normalizedUser,
      bio: bio.trim(),
      role,
      avatarSrc,
    })

    setDraftFullName(null)
    setDraftUsername(null)
    setDraftBio(null)
    setDraftRole(null)
    setDraftAvatar(null)
    setIdentitySavedMsg("Perubahan identitas profil berhasil disimpan.")
  }

  function handleSaveEmail(e: FormEvent) {
    e.preventDefault()
    setEmailSavedMsg(null)

    const cleanEmail = email.trim()
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(cleanEmail)) {
      setEmailError("Masukkan alamat email yang valid, contoh: nama@email.com.")
      return
    }

    setEmailError(null)
    saveStoredUserProfile({
      ...savedProfile,
      email: cleanEmail,
    })
    setDraftEmail(null)
    setEmailSavedMsg("Alamat email akun berhasil diperbarui.")
  }

  function handleSavePassword(e: FormEvent) {
    e.preventDefault()
    setPwSavedMsg(null)

    const nextErrors: { current?: string; next?: string; confirm?: string } = {}
    if (!currentPassword.trim()) {
      nextErrors.current = "Masukkan kata sandi saat ini terlebih dahulu."
    }
    if (!hasMinLength || !hasLetterAndNumber) {
      nextErrors.next =
        "Kata sandi baru minimal 8 karakter serta mengandung huruf dan angka."
    } else if (newPassword === currentPassword) {
      nextErrors.next = "Kata sandi baru harus berbeda dari kata sandi saat ini."
    }
    if (!confirmPassword) {
      nextErrors.confirm = "Konfirmasi kata sandi baru wajib diisi."
    } else if (confirmPassword !== newPassword) {
      nextErrors.confirm = "Konfirmasi kata sandi tidak cocok dengan kata sandi baru."
    }

    if (Object.keys(nextErrors).length > 0) {
      setPwErrors(nextErrors)
      return
    }

    setPwErrors({})
    setCurrentPassword("")
    setNewPassword("")
    setConfirmPassword("")
    setPwSavedMsg("Kata sandi akun berhasil diperbarui.")
  }

  function handleConfirmResetHistory() {
    clearWatchedVideos("SIBI")
    clearWatchedVideos("BISINDO")
    setResetDialogOpen(false)
    setResetDoneMsg("Riwayat tontonan materi SIBI dan BISINDO berhasil direset.")
  }

  function handleConfirmDeleteAccount() {
    clearStoredUserProfile()
    clearWatchedVideos("SIBI")
    clearWatchedVideos("BISINDO")
    setDeleteDialogOpen(false)
    setDeleteConfirmText("")
    router.push("/homepage")
  }

  return (
    <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-5">
      {/* ================================================================
          PAGE HEADER BAR
         ================================================================ */}
      <header
        style={stagger(0)}
        className="isyarat-card-enter flex flex-col sm:flex-row sm:items-end justify-between gap-3"
      >
        <div className="flex flex-col gap-2">
          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            className="w-fit h-9 px-3 rounded-xl font-bold border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--muted)]"
            render={<Link href={`/${path}/profil`} />}
          >
            <IconArrowLeft data-icon="inline-start" aria-hidden="true" />
            <span>Kembali ke Profil</span>
          </Button>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--foreground)]">
              Edit Profil & Keamanan Akun
            </h1>
            <p className="text-xs sm:text-sm text-[var(--muted-foreground)] mt-0.5">
              Perbarui foto profil, data diri, email, dan kata sandi akun jalur {theme.label}.
            </p>
          </div>
        </div>

        <div className="shrink-0">
          {isIdentityDirty || isEmailDirty ? (
            <Badge
              variant="outline"
              className={cn(
                "px-3 py-1 text-xs font-extrabold",
                isDark
                  ? "bg-amber-500/15 text-amber-200 border-amber-400/30"
                  : "bg-amber-50 text-amber-700 border-amber-200"
              )}
            >
              Perubahan belum disimpan
            </Badge>
          ) : (
            <Badge
              variant="outline"
              className={cn("px-3 py-1 text-xs font-extrabold", pathBadgeClass)}
            >
              <IconCheck size={13} stroke={2.5} aria-hidden="true" />
              <span>Profil tersinkron</span>
            </Badge>
          )}
        </div>
      </header>

      {/* ================================================================
          2-COLUMN EDITOR WORKSPACE
          LEFT RAIL: Live Pratinjau Profil + Kontrol Foto + Navigasi Bagian
          RIGHT PANE: Form Identitas Profil ATAU Form Akun & Keamanan
         ================================================================ */}
      <div
        className={cn(
          "grid grid-cols-1 lg:grid-cols-[324px_minmax(0,1fr)] xl:grid-cols-[348px_minmax(0,1fr)] gap-5",
          activeSection === "identitas" ? "items-stretch" : "items-start"
        )}
      >
        {/* LEFT COLUMN */}
        <aside className="flex flex-col gap-5 min-w-0">
          {/* LIVE PROFILE PREVIEW + AVATAR PICKER */}
          <section
            aria-label="Pratinjau profil langsung"
            style={stagger(1)}
            className="isyarat-card-enter skeuo-card rounded-[24px] overflow-hidden"
          >
            {/* Mini Atmospheric Cover Banner matching ProfilView */}
            <div
              aria-hidden="true"
              className={cn(
                "relative h-24 w-full overflow-hidden",
                isSibi
                  ? isDark
                    ? "bg-gradient-to-r from-[#072642] via-[#0c4a6e] to-[#0369a1]"
                    : "bg-gradient-to-r from-[#cfe6fc] via-[#93d2fb] to-[#e0f2fe]"
                  : isDark
                    ? "bg-gradient-to-r from-[#062925] via-[#115e59] to-[#0f766e]"
                    : "bg-gradient-to-r from-[#c7f0e6] via-[#84dfd0] to-[#dcfaf4]"
              )}
            >
              <svg
                viewBox="0 0 400 120"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 size-full"
              >
                <circle
                  cx="88"
                  cy="112"
                  r="86"
                  fill={isDark ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.45)"}
                />
                <path
                  d="M 210 120 Q 290 42 400 72 L 400 120 Z"
                  fill={isDark ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.34)"}
                />
              </svg>
            </div>

            <div className="px-5 pb-5 flex flex-col gap-4">
              {/* Avatar + Quick Upload Trigger */}
              <div className="flex items-end justify-between gap-3 -mt-11">
                <div className="relative shrink-0">
                  <Avatar
                    className={cn(
                      "size-22 shadow-md ring-[4px]",
                      isDark
                        ? isSibi
                          ? "ring-[#0f2238]"
                          : "ring-[#0c2824]"
                        : "ring-white"
                    )}
                  >
                    {previewAvatar && (
                      <AvatarImage src={previewAvatar} alt={`Pratinjau foto ${fullName}`} />
                    )}
                    <AvatarFallback className="text-lg font-extrabold bg-[var(--primary)] text-[var(--primary-foreground)]">
                      {previewInitials}
                    </AvatarFallback>
                  </Avatar>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    aria-label="Unggah foto profil baru"
                    className={cn(
                      "absolute -bottom-0.5 -right-0.5 size-8 rounded-full flex items-center justify-center shadow-md ring-2 transition hover:scale-105",
                      theme.primaryBtnClass,
                      isDark
                        ? isSibi
                          ? "ring-[#0f2238]"
                          : "ring-[#0c2824]"
                        : "ring-white"
                    )}
                  >
                    <IconCamera size={15} aria-hidden="true" />
                  </button>
                </div>

                <Badge
                  variant="outline"
                  className={cn("text-[11px] font-extrabold px-2.5 py-0.5 mb-1", pathBadgeClass)}
                >
                  Pratinjau Langsung
                </Badge>
              </div>

              {/* Live Name, Handle, Role, Bio */}
              <div className="min-w-0">
                <h2 className="text-lg font-extrabold text-[var(--foreground)] leading-snug truncate">
                  {fullName.trim() || "Nama Lengkap"}
                </h2>
                <p className="text-xs font-semibold text-[var(--muted-foreground)] mt-0.5 truncate">
                  {username.trim() || "@username"} · {role}
                </p>
                <p className="text-xs text-[var(--muted-foreground)] leading-relaxed mt-2 line-clamp-3">
                  {bio.trim() || "Tambahkan bio singkat tentang tujuan belajarmu di IsyaratKu."}
                </p>
              </div>

              <Separator className="bg-[var(--border)]" />

              {/* Photo Upload & Preset Choices */}
              <div className="flex flex-col gap-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleAvatarFileChange}
                  className="sr-only"
                  aria-label="Pilih berkas foto profil"
                />

                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1 h-9 rounded-xl font-bold border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--muted)]"
                  >
                    <IconUpload data-icon="inline-start" aria-hidden="true" />
                    <span>Unggah Foto</span>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={avatarSrc === ""}
                    onClick={() => {
                      setDraftAvatar("")
                      setAvatarError(null)
                      setIdentitySavedMsg(null)
                    }}
                    className="h-9 px-3 rounded-xl font-bold border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)]"
                  >
                    <IconRotateClockwise data-icon="inline-start" aria-hidden="true" />
                    <span>Reset</span>
                  </Button>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[var(--muted-foreground)]">
                    Pilihan cepat:
                  </span>
                  <div className="flex items-center gap-2">
                    {PRESET_AVATARS.map((preset) => {
                      const isPicked =
                        preset.src === "initials"
                          ? avatarSrc === "initials"
                          : previewAvatar === preset.src
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => {
                            setDraftAvatar(preset.src)
                            setAvatarError(null)
                            setIdentitySavedMsg(null)
                          }}
                          aria-label={`Pilih ${preset.label}`}
                          aria-pressed={isPicked}
                          className={cn(
                            "size-9 rounded-full overflow-hidden flex items-center justify-center border-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",
                            isPicked
                              ? "border-[var(--primary)] ring-2 ring-[var(--primary)]/30 scale-105"
                              : "border-[var(--border)] opacity-80 hover:opacity-100"
                          )}
                        >
                          {preset.src === "initials" ? (
                            <span className="size-full bg-[var(--primary)] text-[var(--primary-foreground)] text-[11px] font-extrabold flex items-center justify-center">
                              {previewInitials}
                            </span>
                          ) : (
                            <Avatar className="size-full">
                              <AvatarImage src={preset.src} alt={preset.label} />
                              <AvatarFallback className="text-[10px] font-extrabold bg-[var(--muted)] text-[var(--foreground)]">
                                {previewInitials}
                              </AvatarFallback>
                            </Avatar>
                          )}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {avatarError ? (
                  <p className="text-xs font-semibold text-rose-500">{avatarError}</p>
                ) : (
                  <p className="text-[11px] text-[var(--muted-foreground)]">
                    Format JPG, PNG, atau WebP dengan ukuran maksimal 2 MB.
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* SECTION NAVIGATION CARD */}
          <nav
            aria-label="Navigasi bagian edit profil"
            style={stagger(2)}
            className="isyarat-card-enter skeuo-card rounded-[22px] p-2.5 flex flex-row lg:flex-col gap-1.5"
            role="tablist"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeSection === "identitas"}
              onClick={() => setActiveSection("identitas")}
              className={cn(
                "flex-1 lg:w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",
                activeSection === "identitas"
                  ? "bg-[var(--primary)] text-[var(--primary-foreground)] shadow-sm"
                  : "text-[var(--foreground)] hover:bg-[var(--muted)]"
              )}
            >
              <span
                className={cn(
                  "size-9 rounded-xl flex items-center justify-center shrink-0",
                  activeSection === "identitas"
                    ? "bg-white/18 text-current"
                    : "bg-[var(--muted)] text-[var(--primary)]"
                )}
              >
                <IconUserEdit size={19} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-extrabold leading-tight">
                  Identitas Profil
                </span>
                <span
                  className={cn(
                    "hidden sm:block text-[11px] mt-0.5 truncate",
                    activeSection === "identitas"
                      ? "opacity-85"
                      : "text-[var(--muted-foreground)]"
                  )}
                >
                  Nama, username, peran, dan bio
                </span>
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeSection === "keamanan"}
              onClick={() => setActiveSection("keamanan")}
              className={cn(
                "flex-1 lg:w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",
                activeSection === "keamanan"
                  ? "bg-[var(--primary)] text-[var(--primary-foreground)] shadow-sm"
                  : "text-[var(--foreground)] hover:bg-[var(--muted)]"
              )}
            >
              <span
                className={cn(
                  "size-9 rounded-xl flex items-center justify-center shrink-0",
                  activeSection === "keamanan"
                    ? "bg-white/18 text-current"
                    : "bg-[var(--muted)] text-[var(--primary)]"
                )}
              >
                <IconShieldLock size={19} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-extrabold leading-tight">
                  Akun & Keamanan
                </span>
                <span
                  className={cn(
                    "hidden sm:block text-[11px] mt-0.5 truncate",
                    activeSection === "keamanan"
                      ? "opacity-85"
                      : "text-[var(--muted-foreground)]"
                  )}
                >
                  Email, kata sandi, dan pengelolaan akun
                </span>
              </span>
            </button>
          </nav>
        </aside>

        {/* ================================================================
            RIGHT COLUMN: ACTIVE EDITOR PANEL
           ================================================================ */}
        <div className="min-w-0 flex flex-col gap-5">
          {activeSection === "identitas" ? (
            <form onSubmit={handleSaveIdentity} noValidate className="flex-1 flex flex-col">
              <Card
                style={stagger(2)}
                className="isyarat-card-enter skeuo-card flex-1 flex flex-col border-0 ring-0 rounded-[24px] py-0 gap-0 overflow-hidden"
              >
                <CardHeader className="px-5 sm:px-6 pt-5 pb-4 border-b border-[var(--border)]">
                  <CardTitle className="text-base sm:text-lg font-extrabold text-[var(--foreground)]">
                    Identitas Profil
                  </CardTitle>
                  <CardDescription className="text-xs text-[var(--muted-foreground)] mt-0.5">
                    Informasi dasar ini ditampilkan di halaman Profil dan bilah navigasi IsyaratKu.
                  </CardDescription>
                </CardHeader>

                <CardContent className="p-5 sm:p-6 flex-1 flex flex-col gap-5">
                  {identitySavedMsg && (
                    <div
                      role="status"
                      className={cn(
                        "rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-bold border",
                        isDark
                          ? "bg-emerald-500/15 text-emerald-200 border-emerald-400/30"
                          : "bg-emerald-50 text-emerald-700 border-emerald-200"
                      )}
                    >
                      <span className="inline-flex items-center gap-2">
                        <IconCircleCheckFilled size={16} aria-hidden="true" />
                        <span>{identitySavedMsg}</span>
                      </span>
                      <Link
                        href={`/${path}/profil`}
                        className="underline underline-offset-4 font-extrabold hover:opacity-80"
                      >
                        Lihat Profil
                      </Link>
                    </div>
                  )}

                  {/* Nama Lengkap & Username */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="edit-fullname"
                        className="text-xs font-extrabold text-[var(--foreground)]"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="edit-fullname"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setDraftFullName(e.target.value)
                          setIdentitySavedMsg(null)
                          if (identityErrors.fullName) {
                            setIdentityErrors((prev) => ({ ...prev, fullName: undefined }))
                          }
                        }}
                        aria-invalid={Boolean(identityErrors.fullName)}
                        placeholder="Contoh: Teman Dengar"
                        className={cn(
                          "h-11 w-full rounded-xl border bg-[var(--card)] px-3.5 text-sm font-medium text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]/40 transition",
                          identityErrors.fullName
                            ? "border-rose-400 focus:border-rose-500"
                            : "border-[var(--border)] focus:border-[var(--primary)]"
                        )}
                      />
                      {identityErrors.fullName ? (
                        <p className="text-xs font-semibold text-rose-500">
                          {identityErrors.fullName}
                        </p>
                      ) : (
                        <p className="text-[11px] text-[var(--muted-foreground)]">
                          Nama panggilan atau nama lengkap yang tampil di profil.
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="edit-username"
                        className="text-xs font-extrabold text-[var(--foreground)]"
                      >
                        Username
                      </label>
                      <input
                        id="edit-username"
                        type="text"
                        value={username}
                        onChange={(e) => {
                          setDraftUsername(e.target.value)
                          setIdentitySavedMsg(null)
                          if (identityErrors.username) {
                            setIdentityErrors((prev) => ({ ...prev, username: undefined }))
                          }
                        }}
                        aria-invalid={Boolean(identityErrors.username)}
                        placeholder="@teman_dengar"
                        className={cn(
                          "h-11 w-full rounded-xl border bg-[var(--card)] px-3.5 text-sm font-medium text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]/40 transition",
                          identityErrors.username
                            ? "border-rose-400 focus:border-rose-500"
                            : "border-[var(--border)] focus:border-[var(--primary)]"
                        )}
                      />
                      {identityErrors.username ? (
                        <p className="text-xs font-semibold text-rose-500">
                          {identityErrors.username}
                        </p>
                      ) : (
                        <p className="text-[11px] text-[var(--muted-foreground)]">
                          Tanpa spasi, diawali tanda @ secara otomatis.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Peran / Latar Belajar */}
                  <div className="flex flex-col gap-2">
                    <div>
                      <p className="text-xs font-extrabold text-[var(--foreground)]">
                        Peran / Latar Belajar
                      </p>
                      <p className="text-[11px] text-[var(--muted-foreground)] mt-0.5">
                        Membantu menyesuaikan identitasmu di komunitas IsyaratKu.
                      </p>
                    </div>
                    <ToggleGroup
                      value={[role]}
                      onValueChange={(values) => {
                        const next = values[0] as LearnerRole | undefined
                        if (next) {
                          setDraftRole(next)
                          setIdentitySavedMsg(null)
                        }
                      }}
                      variant="outline"
                      spacing={2}
                      className="w-full flex-wrap"
                      aria-label="Pilih peran atau latar belajar"
                    >
                      {LEARNER_ROLES.map((item) => (
                        <ToggleGroupItem
                          key={item}
                          value={item}
                          className="h-10 px-3.5 rounded-xl border border-[var(--border)] bg-[var(--card)] text-xs font-bold text-[var(--muted-foreground)] hover:text-[var(--foreground)] aria-pressed:bg-[var(--primary)] aria-pressed:border-[var(--primary)] aria-pressed:text-[var(--primary-foreground)]"
                        >
                          {item}
                        </ToggleGroupItem>
                      ))}
                    </ToggleGroup>
                  </div>

                  {/* Bio Singkat */}
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="edit-bio"
                        className="text-xs font-extrabold text-[var(--foreground)]"
                      >
                        Bio Singkat
                      </label>
                      <span className="text-[11px] font-semibold text-[var(--muted-foreground)] tabular-nums">
                        {bio.length} / 160 karakter
                      </span>
                    </div>
                    <textarea
                      id="edit-bio"
                      value={bio}
                      onChange={(e) => {
                        setDraftBio(e.target.value)
                        setIdentitySavedMsg(null)
                      }}
                      rows={4}
                      maxLength={160}
                      placeholder="Ceritakan singkat motivasi atau target belajarmu bulan ini..."
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--card)] px-3.5 py-3 text-sm font-medium text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/70 resize-none focus:outline-none focus:ring-2 focus:ring-[var(--ring)]/40 focus:border-[var(--primary)] transition"
                    />
                  </div>
                </CardContent>

                <CardFooter className="px-5 sm:px-6 py-4 border-t border-[var(--border)] bg-[var(--muted)]/35 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-[var(--muted-foreground)]">
                    {isIdentityDirty
                      ? "Klik Simpan Perubahan agar data langsung diperbarui."
                      : "Semua informasi identitas sudah tersimpan."}
                  </p>
                  <div className="flex items-center gap-2.5">
                    <Button
                      type="button"
                      variant="outline"
                      disabled={!isIdentityDirty}
                      onClick={handleCancelIdentity}
                      className="h-10 px-4 rounded-xl font-bold"
                    >
                      Batalkan
                    </Button>
                    <Button
                      type="submit"
                      disabled={!isIdentityDirty}
                      className={cn("h-10 px-5 rounded-xl font-extrabold shadow-sm", theme.primaryBtnClass)}
                    >
                      <IconCheck data-icon="inline-start" aria-hidden="true" />
                      <span>Simpan Perubahan</span>
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            </form>
          ) : (
            <>
              {/* CARD 1: EMAIL AKUN */}
              <form onSubmit={handleSaveEmail} noValidate>
                <Card
                  style={stagger(2)}
                  className="isyarat-card-enter skeuo-card border-0 ring-0 rounded-[24px] py-0 gap-0 overflow-hidden"
                >
                  <CardHeader className="px-5 sm:px-6 pt-5 pb-3 flex-row items-start justify-between gap-3">
                    <div>
                      <CardTitle className="text-base font-extrabold text-[var(--foreground)]">
                        Alamat Email Akun
                      </CardTitle>
                      <CardDescription className="text-xs text-[var(--muted-foreground)] mt-0.5">
                        Digunakan untuk masuk ke IsyaratKu dan menerima pengingat belajar.
                      </CardDescription>
                    </div>
                    <CardAction>
                      <Badge
                        variant="outline"
                        className={cn("text-[11px] font-bold px-2.5 py-0.5", pathBadgeClass)}
                      >
                        <IconCheck size={12} stroke={2.5} aria-hidden="true" />
                        <span>Terverifikasi</span>
                      </Badge>
                    </CardAction>
                  </CardHeader>

                  <CardContent className="px-5 sm:px-6 pb-5 flex flex-col gap-3">
                    {emailSavedMsg && (
                      <div
                        role="status"
                        className={cn(
                          "rounded-xl px-3.5 py-2.5 flex items-center gap-2 text-xs font-bold border",
                          isDark
                            ? "bg-emerald-500/15 text-emerald-200 border-emerald-400/30"
                            : "bg-emerald-50 text-emerald-700 border-emerald-200"
                        )}
                      >
                        <IconCircleCheckFilled size={15} aria-hidden="true" />
                        <span>{emailSavedMsg}</span>
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row sm:items-start gap-2.5">
                      <div className="flex-1 flex flex-col gap-1.5">
                        <label htmlFor="edit-email" className="sr-only">
                          Alamat Email
                        </label>
                        <div className="relative">
                          <IconMail
                            size={16}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]"
                            aria-hidden="true"
                          />
                          <input
                            id="edit-email"
                            type="email"
                            value={email}
                            onChange={(e) => {
                              setDraftEmail(e.target.value)
                              setEmailError(null)
                              setEmailSavedMsg(null)
                            }}
                            aria-invalid={Boolean(emailError)}
                            placeholder="nama@email.com"
                            className={cn(
                              "h-11 w-full rounded-xl border bg-[var(--card)] pl-10 pr-3.5 text-sm font-medium text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]/40 transition",
                              emailError
                                ? "border-rose-400 focus:border-rose-500"
                                : "border-[var(--border)] focus:border-[var(--primary)]"
                            )}
                          />
                        </div>
                        {emailError && (
                          <p className="text-xs font-semibold text-rose-500">{emailError}</p>
                        )}
                      </div>

                      <Button
                        type="submit"
                        disabled={!isEmailDirty}
                        className={cn("h-11 px-5 rounded-xl font-extrabold shrink-0", theme.primaryBtnClass)}
                      >
                        <span>Simpan Email</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </form>

              {/* CARD 2: UBAH KATA SANDI */}
              <form onSubmit={handleSavePassword} noValidate>
                <Card
                  style={stagger(3)}
                  className="isyarat-card-enter skeuo-card border-0 ring-0 rounded-[24px] py-0 gap-0 overflow-hidden"
                >
                  <CardHeader className="px-5 sm:px-6 pt-5 pb-3">
                    <CardTitle className="text-base font-extrabold text-[var(--foreground)]">
                      Ubah Kata Sandi
                    </CardTitle>
                    <CardDescription className="text-xs text-[var(--muted-foreground)] mt-0.5">
                      Perbarui kata sandi secara berkala untuk menjaga keamanan akunmu.
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="px-5 sm:px-6 pb-5 flex flex-col gap-4">
                    {pwSavedMsg && (
                      <div
                        role="status"
                        className={cn(
                          "rounded-xl px-3.5 py-2.5 flex items-center gap-2 text-xs font-bold border",
                          isDark
                            ? "bg-emerald-500/15 text-emerald-200 border-emerald-400/30"
                            : "bg-emerald-50 text-emerald-700 border-emerald-200"
                        )}
                      >
                        <IconCircleCheckFilled size={15} aria-hidden="true" />
                        <span>{pwSavedMsg}</span>
                      </div>
                    )}

                    {/* Kata Sandi Saat Ini */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="edit-current-password"
                        className="text-xs font-extrabold text-[var(--foreground)]"
                      >
                        Kata Sandi Saat Ini
                      </label>
                      <div className="relative">
                        <IconLock
                          size={16}
                          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]"
                          aria-hidden="true"
                        />
                        <input
                          id="edit-current-password"
                          type={showCurrentPw ? "text" : "password"}
                          value={currentPassword}
                          onChange={(e) => {
                            setCurrentPassword(e.target.value)
                            setPwSavedMsg(null)
                            if (pwErrors.current) {
                              setPwErrors((prev) => ({ ...prev, current: undefined }))
                            }
                          }}
                          aria-invalid={Boolean(pwErrors.current)}
                          placeholder="Masukkan kata sandi saat ini"
                          className={cn(
                            "h-11 w-full rounded-xl border bg-[var(--card)] pl-10 pr-11 text-sm text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]/40 transition",
                            pwErrors.current
                              ? "border-rose-400 focus:border-rose-500"
                              : "border-[var(--border)] focus:border-[var(--primary)]"
                          )}
                        />
                        <button
                          type="button"
                          onClick={() => setShowCurrentPw((v) => !v)}
                          aria-label={
                            showCurrentPw
                              ? "Sembunyikan kata sandi saat ini"
                              : "Tampilkan kata sandi saat ini"
                          }
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition"
                        >
                          {showCurrentPw ? (
                            <IconEyeOff size={17} aria-hidden="true" />
                          ) : (
                            <IconEye size={17} aria-hidden="true" />
                          )}
                        </button>
                      </div>
                      {pwErrors.current && (
                        <p className="text-xs font-semibold text-rose-500">{pwErrors.current}</p>
                      )}
                    </div>

                    {/* Kata Sandi Baru + Konfirmasi */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="edit-new-password"
                          className="text-xs font-extrabold text-[var(--foreground)]"
                        >
                          Kata Sandi Baru
                        </label>
                        <div className="relative">
                          <IconLock
                            size={16}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]"
                            aria-hidden="true"
                          />
                          <input
                            id="edit-new-password"
                            type={showNewPw ? "text" : "password"}
                            value={newPassword}
                            onChange={(e) => {
                              setNewPassword(e.target.value)
                              setPwSavedMsg(null)
                              if (pwErrors.next) {
                                setPwErrors((prev) => ({ ...prev, next: undefined }))
                              }
                            }}
                            aria-invalid={Boolean(pwErrors.next)}
                            placeholder="Minimal 8 karakter"
                            className={cn(
                              "h-11 w-full rounded-xl border bg-[var(--card)] pl-10 pr-11 text-sm text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]/40 transition",
                              pwErrors.next
                                ? "border-rose-400 focus:border-rose-500"
                                : "border-[var(--border)] focus:border-[var(--primary)]"
                            )}
                          />
                          <button
                            type="button"
                            onClick={() => setShowNewPw((v) => !v)}
                            aria-label={
                              showNewPw
                                ? "Sembunyikan kata sandi baru"
                                : "Tampilkan kata sandi baru"
                            }
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition"
                          >
                            {showNewPw ? (
                              <IconEyeOff size={17} aria-hidden="true" />
                            ) : (
                              <IconEye size={17} aria-hidden="true" />
                            )}
                          </button>
                        </div>
                        {pwErrors.next && (
                          <p className="text-xs font-semibold text-rose-500">{pwErrors.next}</p>
                        )}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="edit-confirm-password"
                          className="text-xs font-extrabold text-[var(--foreground)]"
                        >
                          Konfirmasi Kata Sandi Baru
                        </label>
                        <div className="relative">
                          <IconLock
                            size={16}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]"
                            aria-hidden="true"
                          />
                          <input
                            id="edit-confirm-password"
                            type={showConfirmPw ? "text" : "password"}
                            value={confirmPassword}
                            onChange={(e) => {
                              setConfirmPassword(e.target.value)
                              setPwSavedMsg(null)
                              if (pwErrors.confirm) {
                                setPwErrors((prev) => ({ ...prev, confirm: undefined }))
                              }
                            }}
                            aria-invalid={Boolean(pwErrors.confirm)}
                            placeholder="Ulangi kata sandi baru"
                            className={cn(
                              "h-11 w-full rounded-xl border bg-[var(--card)] pl-10 pr-11 text-sm text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]/40 transition",
                              pwErrors.confirm
                                ? "border-rose-400 focus:border-rose-500"
                                : "border-[var(--border)] focus:border-[var(--primary)]"
                            )}
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPw((v) => !v)}
                            aria-label={
                              showConfirmPw
                                ? "Sembunyikan konfirmasi kata sandi"
                                : "Tampilkan konfirmasi kata sandi"
                            }
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition"
                          >
                            {showConfirmPw ? (
                              <IconEyeOff size={17} aria-hidden="true" />
                            ) : (
                              <IconEye size={17} aria-hidden="true" />
                            )}
                          </button>
                        </div>
                        {pwErrors.confirm && (
                          <p className="text-xs font-semibold text-rose-500">
                            {pwErrors.confirm}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Live Password Rules Checklist */}
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 font-semibold",
                          hasMinLength ? theme.accentTextClass : "text-[var(--muted-foreground)]"
                        )}
                      >
                        <IconCheck size={14} stroke={2.4} aria-hidden="true" />
                        <span>Minimal 8 karakter</span>
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 font-semibold",
                          hasLetterAndNumber
                            ? theme.accentTextClass
                            : "text-[var(--muted-foreground)]"
                        )}
                      >
                        <IconCheck size={14} stroke={2.4} aria-hidden="true" />
                        <span>Kombinasi huruf dan angka</span>
                      </span>
                    </div>
                  </CardContent>

                  <CardFooter className="px-5 sm:px-6 py-4 border-t border-[var(--border)] bg-[var(--muted)]/35 flex items-center justify-end">
                    <Button
                      type="submit"
                      className={cn("h-10 px-5 rounded-xl font-extrabold shadow-sm", theme.primaryBtnClass)}
                    >
                      <IconLock data-icon="inline-start" aria-hidden="true" />
                      <span>Perbarui Kata Sandi</span>
                    </Button>
                  </CardFooter>
                </Card>
              </form>

              {/* CARD 3: PENGELOLAAN AKUN */}
              <Card
                style={stagger(4)}
                className="isyarat-card-enter skeuo-card border-0 ring-0 rounded-[24px] py-0 gap-0 overflow-hidden"
              >
                <CardHeader className="px-5 sm:px-6 pt-5 pb-3">
                  <CardTitle className="text-base font-extrabold text-[var(--foreground)]">
                    Pengelolaan Akun
                  </CardTitle>
                  <CardDescription className="text-xs text-[var(--muted-foreground)] mt-0.5">
                    Tindakan sensitif untuk riwayat belajar dan penghapusan akun lokal.
                  </CardDescription>
                </CardHeader>

                <CardContent className="px-5 sm:px-6 pb-5 flex flex-col gap-4">
                  {resetDoneMsg && (
                    <div
                      role="status"
                      className={cn(
                        "rounded-xl px-3.5 py-2.5 flex items-center gap-2 text-xs font-bold border",
                        isDark
                          ? "bg-emerald-500/15 text-emerald-200 border-emerald-400/30"
                          : "bg-emerald-50 text-emerald-700 border-emerald-200"
                      )}
                    >
                      <IconCircleCheckFilled size={15} aria-hidden="true" />
                      <span>{resetDoneMsg}</span>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[var(--foreground)]">
                        Reset Riwayat Tontonan Materi
                      </p>
                      <p className="text-xs text-[var(--muted-foreground)] mt-0.5">
                        Bersihkan daftar video yang baru saja ditonton di tab Lanjut Belajar.
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setResetDialogOpen(true)}
                      className="h-9 px-3.5 rounded-xl font-bold shrink-0"
                    >
                      <IconRefresh data-icon="inline-start" aria-hidden="true" />
                      <span>Reset Riwayat</span>
                    </Button>
                  </div>

                  <Separator className="bg-[var(--border)]" />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p
                        className={cn(
                          "text-sm font-bold",
                          isDark ? "text-rose-300" : "text-rose-600"
                        )}
                      >
                        Hapus Akun
                      </p>
                      <p className="text-xs text-[var(--muted-foreground)] mt-0.5">
                        Hapus data profil yang tersimpan di perangkat ini dan kembali ke beranda utama.
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setDeleteConfirmText("")
                        setDeleteDialogOpen(true)
                      }}
                      className={cn(
                        "h-9 px-3.5 rounded-xl font-extrabold shrink-0",
                        isDark
                          ? "bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border-rose-400/30"
                          : "bg-rose-50 hover:bg-rose-100 text-rose-600 border-rose-200"
                      )}
                    >
                      <IconTrash data-icon="inline-start" aria-hidden="true" />
                      <span>Hapus Akun</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>

      {/* ================================================================
          DIALOG 1: KONFIRMASI RESET RIWAYAT TONTONAN
         ================================================================ */}
      <AlertDialog open={resetDialogOpen} onOpenChange={setResetDialogOpen}>
        <AlertDialogContent
          className={cn(
            theme.themeClass,
            isDark && "isyarat-dark",
            "rounded-2xl bg-[var(--popover)] text-[var(--popover-foreground)] border border-[var(--border)] shadow-2xl"
          )}
        >
          <AlertDialogHeader>
            <AlertDialogTitle className="text-base font-extrabold">
              Reset riwayat tontonan materi?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-xs sm:text-sm text-[var(--muted-foreground)]">
              Semua catatan video terakhir ditonton pada jalur SIBI dan BISINDO akan dibersihkan.
              Data profil dan pencapaianmu tetap aman.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="bg-[var(--muted)]/40 border-t border-[var(--border)]">
            <AlertDialogCancel className="rounded-xl font-bold">Batal</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmResetHistory}
              className={cn("rounded-xl font-extrabold", theme.primaryBtnClass)}
            >
              Ya, Reset Riwayat
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* ================================================================
          DIALOG 2: KONFIRMASI HAPUS AKUN (Ketik HAPUS)
         ================================================================ */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent
          className={cn(
            theme.themeClass,
            isDark && "isyarat-dark",
            "rounded-2xl bg-[var(--popover)] text-[var(--popover-foreground)] border border-[var(--border)] shadow-2xl"
          )}
        >
          <AlertDialogHeader>
            <AlertDialogTitle
              className={cn(
                "text-base font-extrabold flex items-center gap-2",
                isDark ? "text-rose-300" : "text-rose-600"
              )}
            >
              <IconAlertTriangle size={18} aria-hidden="true" />
              <span>Hapus Akun IsyaratKu?</span>
            </AlertDialogTitle>
            <AlertDialogDescription className="text-xs sm:text-sm text-[var(--muted-foreground)]">
              Tindakan ini menghapus data profil lokal dan riwayat latihan di perangkat ini. Ketik{" "}
              <strong className="font-extrabold text-[var(--foreground)]">HAPUS</strong> di bawah
              untuk melanjutkan.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="confirm-delete-input" className="sr-only">
              Ketik HAPUS untuk konfirmasi
            </label>
            <input
              id="confirm-delete-input"
              type="text"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder="Ketik HAPUS"
              className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--card)] px-3.5 text-sm font-bold text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500"
            />
          </div>

          <AlertDialogFooter className="bg-[var(--muted)]/40 border-t border-[var(--border)]">
            <AlertDialogCancel className="rounded-xl font-bold">Batal</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={deleteConfirmText.trim().toUpperCase() !== "HAPUS"}
              onClick={handleConfirmDeleteAccount}
              className="rounded-xl font-extrabold"
            >
              Ya, Hapus Akun
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
