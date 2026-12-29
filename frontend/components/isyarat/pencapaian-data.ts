import { LearningPath } from "./path-theme"

export type AchievementStatus = "diraih" | "proses" | "terkunci"

export type AchievementIconKey =
  | "salam"
  | "streak"
  | "alfabet"
  | "keluarga"
  | "rajin"
  | "angka"
  | "koki"
  | "quiz"
  | "penjelajah"

export interface AchievementItem {
  id: number
  judul: string
  kategori: string
  deskripsi: string
  iconKey: AchievementIconKey
  status: AchievementStatus
  tanggal?: string
  progress?: number
  progressTarget?: number
  progressSatuan?: string
  langkahSelanjutnya?: string
  syarat?: string
  xp: number
  actionLabel?: string
  actionHref: string
}

export function getAchievementsForPath(path: LearningPath): AchievementItem[] {
  const label = path === "SIBI" ? "SIBI" : "BISINDO"

  return [
    {
      id: 1,
      judul: "Pemberi Salam",
      kategori: "Materi Dasar",
      deskripsi: "Selesaikan semua materi di level Salam & Perkenalan.",
      iconKey: "salam",
      status: "diraih",
      tanggal: "10 Jun 2025",
      xp: 50,
      actionLabel: "Ulas Materi",
      actionHref: `/${path}/materi/1`,
    },
    {
      id: 2,
      judul: "7-Day Streak",
      kategori: "Konsistensi",
      deskripsi: "Belajar selama 7 hari berturut-turut tanpa jeda.",
      iconKey: "streak",
      status: "diraih",
      tanggal: "15 Jun 2025",
      xp: 70,
      actionLabel: "Lihat Beranda",
      actionHref: `/${path}/beranda`,
    },
    {
      id: 3,
      judul: "Alphabet Master",
      kategori: "Alfabet",
      deskripsi: `Kuasai seluruh alfabet isyarat ${label} dari A sampai Z.`,
      iconKey: "alfabet",
      status: "diraih",
      tanggal: "18 Jun 2025",
      xp: 80,
      actionLabel: "Latih Alfabet",
      actionHref: `/${path}/alfabet`,
    },
    {
      id: 4,
      judul: "Keluarga Bahagia",
      kategori: "Materi Lanjutan",
      deskripsi: "Selesaikan semua materi di level Anggota Keluarga.",
      iconKey: "keluarga",
      status: "proses",
      progress: 3,
      progressTarget: 8,
      progressSatuan: "materi",
      langkahSelanjutnya: "Selesaikan 5 materi lagi untuk membuka lencana ini.",
      xp: 60,
      actionLabel: "Lanjutkan Materi",
      actionHref: `/${path}/materi/2`,
    },
    {
      id: 5,
      judul: "Rajin Belajar",
      kategori: "Durasi Latihan",
      deskripsi: "Kumpulkan total 500 menit waktu belajar aktif.",
      iconKey: "rajin",
      status: "proses",
      progress: 320,
      progressTarget: 500,
      progressSatuan: "menit",
      langkahSelanjutnya: "Butuh 180 menit lagi untuk membuka lencana ini.",
      xp: 90,
      actionLabel: "Mulai Latihan",
      actionHref: `/${path}/materi`,
    },
    {
      id: 6,
      judul: "Ahli Angka",
      kategori: "Bilangan",
      deskripsi: "Selesaikan semua materi di level Angka 1 sampai 20.",
      iconKey: "angka",
      status: "terkunci",
      syarat: "Selesaikan level Angka 1-20 terlebih dahulu.",
      xp: 70,
      actionLabel: "Lihat Modul",
      actionHref: `/${path}/materi/3`,
    },
    {
      id: 7,
      judul: "Koki Isyarat",
      kategori: "Kosakata Harian",
      deskripsi: "Selesaikan semua materi di level Makanan & Minuman.",
      iconKey: "koki",
      status: "terkunci",
      syarat: "Buka level Makanan & Minuman terlebih dahulu.",
      xp: 70,
      actionLabel: "Lihat Modul",
      actionHref: `/${path}/materi/5`,
    },
    {
      id: 8,
      judul: "Quiz Champion",
      kategori: "Evaluasi",
      deskripsi: "Raih nilai sempurna di 5 kuis berturut-turut.",
      iconKey: "quiz",
      status: "terkunci",
      syarat: "Selesaikan minimal 5 kuis dengan nilai 100.",
      xp: 100,
      actionLabel: "Buka Quiz",
      actionHref: `/${path}/quiz`,
    },
    {
      id: 9,
      judul: "Penjelajah Isyarat",
      kategori: "Penguasaan Penuh",
      deskripsi: `Buka seluruh 10 level pada jalur pembelajaran ${label}.`,
      iconKey: "penjelajah",
      status: "terkunci",
      syarat: `Buka semua 10 level di jalur ${label}.`,
      xp: 150,
      actionLabel: "Lihat Jalur Quiz",
      actionHref: `/${path}/quiz`,
    },
  ]
}
