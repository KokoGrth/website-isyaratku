import { LearningPath, PATH_THEMES } from "./path-theme"

export type ProfileAchievementStatus = "diraih" | "proses"

export type ProfileAchievementIconKey =
  | "salam"
  | "streak"
  | "alfabet"
  | "keluarga"
  | "rajin"

export interface ProfileAchievementItem {
  id: number
  judul: string
  deskripsi: string
  kategori: string
  iconKey: ProfileAchievementIconKey
  status: ProfileAchievementStatus
  tanggal?: string
  progress?: number
  progressTarget?: number
  progressSatuan?: string
  xp: number
}

export interface ProfileSummaryStats {
  materiSelesai: number
  kuisLulus: number
  streakHari: number
  pencapaianDiraih: number
  pencapaianTotal: number
  progresPelajaran: number
  totalPelajaran: number
}

export type LearnerRole =
  | "Teman Dengar"
  | "Teman Tuli"
  | "Pelajar / Mahasiswa"
  | "Umum"

export const LEARNER_ROLES: LearnerRole[] = [
  "Teman Dengar",
  "Teman Tuli",
  "Pelajar / Mahasiswa",
  "Umum",
]

export interface StoredUserProfile {
  fullName: string
  username: string
  email: string
  bio: string
  role: LearnerRole
  /** Kosong ("") berarti pakai avatar default jalur aktif, "initials" berarti pakai inisial, atau path/dataURL gambar */
  avatarSrc: string
}

export const USER_PROFILE_STORAGE_KEY = "isyaratku_user_profile_v1"
export const USER_PROFILE_EVENT_NAME = "isyaratku:user-profile-changed"

export function getDefaultUserProfile(path: LearningPath): StoredUserProfile {
  return {
    fullName: "Teman Dengar",
    username: "@teman_dengar",
    email: "teman.dengar@email.com",
    bio: `Semangat belajar bahasa isyarat! Fokus menguasai jalur ${path} bulan ini.`,
    role: "Teman Dengar",
    avatarSrc: "",
  }
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return "TD"
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export function resolveAvatarSrc(
  profileAvatar: string,
  path: LearningPath
): string | undefined {
  if (profileAvatar === "initials") return undefined
  if (profileAvatar.trim().length > 0) return profileAvatar
  return PATH_THEMES[path].avatarSrc
}

let cachedProfileRaw: string | null | undefined = undefined
let cachedProfileParsed: StoredUserProfile | null = null

export function readStoredUserProfileRaw(): StoredUserProfile | null {
  if (typeof window === "undefined") return null
  try {
    const raw = window.localStorage.getItem(USER_PROFILE_STORAGE_KEY)
    if (raw === cachedProfileRaw) {
      return cachedProfileParsed
    }
    cachedProfileRaw = raw
    if (!raw) {
      cachedProfileParsed = null
      return null
    }
    const parsed = JSON.parse(raw) as Partial<StoredUserProfile>
    if (!parsed || typeof parsed !== "object") {
      cachedProfileParsed = null
      return null
    }
    const role: LearnerRole = LEARNER_ROLES.includes(parsed.role as LearnerRole)
      ? (parsed.role as LearnerRole)
      : "Teman Dengar"
    cachedProfileParsed = {
      fullName:
        typeof parsed.fullName === "string" && parsed.fullName.trim()
          ? parsed.fullName
          : "Teman Dengar",
      username:
        typeof parsed.username === "string" && parsed.username.trim()
          ? parsed.username
          : "@teman_dengar",
      email:
        typeof parsed.email === "string" && parsed.email.trim()
          ? parsed.email
          : "teman.dengar@email.com",
      bio:
        typeof parsed.bio === "string"
          ? parsed.bio
          : "Semangat belajar bahasa isyarat!",
      role,
      avatarSrc: typeof parsed.avatarSrc === "string" ? parsed.avatarSrc : "",
    }
    return cachedProfileParsed
  } catch {
    cachedProfileRaw = null
    cachedProfileParsed = null
    return null
  }
}

export function saveStoredUserProfile(next: StoredUserProfile): void {
  if (typeof window === "undefined") return
  try {
    const serialized = JSON.stringify(next)
    window.localStorage.setItem(USER_PROFILE_STORAGE_KEY, serialized)
    cachedProfileRaw = serialized
    cachedProfileParsed = next
    window.dispatchEvent(new CustomEvent(USER_PROFILE_EVENT_NAME))
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function clearStoredUserProfile(): void {
  if (typeof window === "undefined") return
  try {
    window.localStorage.removeItem(USER_PROFILE_STORAGE_KEY)
    cachedProfileRaw = null
    cachedProfileParsed = null
    window.dispatchEvent(new CustomEvent(USER_PROFILE_EVENT_NAME))
  } catch {
    // Ignore storage errors cleanly
  }
}

export function subscribeUserProfile(callback: () => void) {
  if (typeof window === "undefined") return () => {}
  window.addEventListener(USER_PROFILE_EVENT_NAME, callback)
  window.addEventListener("storage", callback)
  return () => {
    window.removeEventListener(USER_PROFILE_EVENT_NAME, callback)
    window.removeEventListener("storage", callback)
  }
}

export function getServerUserProfile(): StoredUserProfile | null {
  return null
}

export function getProfileStats(): ProfileSummaryStats {
  return {
    materiSelesai: 42,
    kuisLulus: 18,
    streakHari: 7,
    pencapaianDiraih: 3,
    pencapaianTotal: 9,
    progresPelajaran: 35,
    totalPelajaran: 100,
  }
}

export function getProfileAchievements(path: LearningPath): ProfileAchievementItem[] {
  const pathLabel = path === "SIBI" ? "SIBI" : "BISINDO"

  return [
    {
      id: 1,
      judul: "Pemberi Salam",
      deskripsi: "Selesaikan semua materi di level Salam & Perkenalan.",
      kategori: "Materi Dasar",
      iconKey: "salam",
      status: "diraih",
      tanggal: "10 Jun 2025",
      xp: 50,
    },
    {
      id: 2,
      judul: "7-Day Streak",
      deskripsi: "Belajar selama 7 hari berturut-turut tanpa jeda.",
      kategori: "Konsistensi",
      iconKey: "streak",
      status: "diraih",
      tanggal: "15 Jun 2025",
      xp: 70,
    },
    {
      id: 3,
      judul: "Alphabet Master",
      deskripsi: `Kuasai seluruh alfabet isyarat ${pathLabel} dari A sampai Z.`,
      kategori: "Alfabet",
      iconKey: "alfabet",
      status: "diraih",
      tanggal: "18 Jun 2025",
      xp: 80,
    },
    {
      id: 4,
      judul: "Keluarga Bahagia",
      deskripsi: "Selesaikan semua materi di level Anggota Keluarga.",
      kategori: "Materi Lanjutan",
      iconKey: "keluarga",
      status: "proses",
      progress: 3,
      progressTarget: 8,
      progressSatuan: "materi",
      xp: 60,
    },
    {
      id: 5,
      judul: "Rajin Belajar",
      deskripsi: "Kumpulkan total 500 menit waktu belajar aktif.",
      kategori: "Durasi",
      iconKey: "rajin",
      status: "proses",
      progress: 320,
      progressTarget: 500,
      progressSatuan: "menit",
      xp: 90,
    },
  ]
}

export const THEME_MODE_STORAGE_KEY = "isyaratku_theme_mode"
export const THEME_MODE_EVENT_NAME = "isyaratku:theme-mode-changed"

export type DisplayThemeMode = "light" | "dark"

export function readStoredThemeMode(): DisplayThemeMode {
  if (typeof window === "undefined") return "light"
  try {
    return window.localStorage.getItem(THEME_MODE_STORAGE_KEY) === "dark"
      ? "dark"
      : "light"
  } catch {
    return "light"
  }
}

export function saveStoredThemeMode(mode: DisplayThemeMode): void {
  if (typeof window === "undefined") return
  try {
    window.localStorage.setItem(THEME_MODE_STORAGE_KEY, mode)
    window.dispatchEvent(new CustomEvent(THEME_MODE_EVENT_NAME, { detail: mode }))
  } catch {
    // Ignore storage errors cleanly
  }
}

export function subscribeThemeMode(callback: () => void) {
  if (typeof window === "undefined") return () => {}
  window.addEventListener(THEME_MODE_EVENT_NAME, callback)
  window.addEventListener("storage", callback)
  return () => {
    window.removeEventListener(THEME_MODE_EVENT_NAME, callback)
    window.removeEventListener("storage", callback)
  }
}

export function getServerThemeMode(): DisplayThemeMode {
  return "light"
}
