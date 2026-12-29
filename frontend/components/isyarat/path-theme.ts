export type LearningPath = "SIBI" | "BISINDO"

export type ModuleStatus = "lengkap" | "pemula" | "menengah" | "lanjutan"

export interface VocabItem {
  id: string
  kata: string
  kategori: string
  petunjuk: string
  durasi: string
}

export interface SessionItem {
  id: number
  judul: string
  durasi: string
  ringkasan: string
  tipsEkspresi: string
  selesaiDefault: boolean
  kosakata: VocabItem[]
}

export interface ModuleItem {
  id: number
  title: string
  shortLabel: string
  description: string
  status: ModuleStatus
  totalMateri: number
  durationLabel: string
  progress: number
  thumbnail: string
  sesi: SessionItem[]
}

export interface HeroSlide {
  id: string
  tag: string
  title: string
  description: string
  ctaLabel: string
  ctaHref: string
  secondaryLabel: string
  secondaryHref: string
  image: string
  metaNote: string
}

export interface WatchedVideoRecord {
  path: LearningPath
  moduleId: number
  sessionId: number
  moduleTitle: string
  sessionTitle: string
  thumbnail: string
  durationLabel: string
  watchedAt: string
  progressPercent: number
}

export interface PathThemeConfig {
  path: LearningPath
  otherPath: LearningPath
  themeClass: string
  label: string
  fullName: string
  logoSrc: string
  avatarSrc: string
  brandHex: string
  brandDeepHex: string
  brandSoftHex: string
  dockHex: string
  heroGradient: string
  darkCardGradient: string
  primaryBtnClass: string
  warmBtnClass: string
  softBadgeClass: string
  warmBadgeClass: string
  accentTextClass: string
  warmTextClass: string
  progressFillClass: string
  ringStroke: string
  ringTrack: string
  chartStroke: string
  chartAreaTop: string
  chartPointAccent: string
}

export const PATH_THEMES: Record<LearningPath, PathThemeConfig> = {
  SIBI: {
    path: "SIBI",
    otherPath: "BISINDO",
    themeClass: "theme-sibi",
    label: "SIBI",
    fullName: "Sistem Isyarat Bahasa Indonesia",
    logoSrc: "/IsyaratKu biru.png",
    avatarSrc: "/profilanon1.jpeg",
    brandHex: "#0284C7",
    brandDeepHex: "#0369A1",
    brandSoftHex: "#E0F2FE",
    dockHex: "#FFFFFF",
    heroGradient: "from-[#0369A1] via-[#0284C7] to-[#2563EB]",
    darkCardGradient: "from-[#0369A1] via-[#0284C7] to-[#0EA5E9]",
    primaryBtnClass: "bg-[#0284C7] hover:bg-[#0369A1] text-white",
    warmBtnClass: "bg-[#0284C7] hover:bg-[#0369A1] text-white",
    softBadgeClass: "bg-[#E0F2FE]/90 text-[#0369A1] border border-[#0284C7]/25",
    warmBadgeClass: "bg-[#E0F2FE]/90 text-[#0369A1] border border-[#0284C7]/25",
    accentTextClass: "text-[#0284C7]",
    warmTextClass: "text-[#0284C7]",
    progressFillClass: "bg-[#0284C7]",
    ringStroke: "#FFFFFF",
    ringTrack: "rgba(255, 255, 255, 0.25)",
    chartStroke: "#0284C7",
    chartAreaTop: "rgba(2, 132, 199, 0.24)",
    chartPointAccent: "#0284C7",
  },
  BISINDO: {
    path: "BISINDO",
    otherPath: "SIBI",
    themeClass: "theme-bisindo",
    label: "BISINDO",
    fullName: "Bahasa Isyarat Indonesia",
    logoSrc: "/IsyaratKu.png",
    avatarSrc: "/profile1.jpg",
    brandHex: "#0D9488",
    brandDeepHex: "#0F766E",
    brandSoftHex: "#CCFBF1",
    dockHex: "#FFFFFF",
    heroGradient: "from-[#0F766E] via-[#0D9488] to-[#10B981]",
    darkCardGradient: "from-[#0F766E] via-[#0D9488] to-[#14B8A6]",
    primaryBtnClass: "bg-[#0D9488] hover:bg-[#0F766E] text-white",
    warmBtnClass: "bg-[#0D9488] hover:bg-[#0F766E] text-white",
    softBadgeClass: "bg-[#CCFBF1]/90 text-[#0F766E] border border-[#0D9488]/25",
    warmBadgeClass: "bg-[#CCFBF1]/90 text-[#0F766E] border border-[#0D9488]/25",
    accentTextClass: "text-[#0D9488]",
    warmTextClass: "text-[#0D9488]",
    progressFillClass: "bg-[#0D9488]",
    ringStroke: "#FFFFFF",
    ringTrack: "rgba(255, 255, 255, 0.25)",
    chartStroke: "#0D9488",
    chartAreaTop: "rgba(13, 148, 136, 0.24)",
    chartPointAccent: "#0D9488",
  },
}

export function getHeroSlides(path: LearningPath): HeroSlide[] {
  const isSibi = path === "SIBI"
  return [
    {
      id: "program-utama",
      tag: isSibi ? "Program Jalur SIBI" : "Program Jalur BISINDO",
      title: isSibi
        ? "Kuasai Isyarat Baku SIBI Secara Bertahap"
        : "Belajar Percakapan Alami BISINDO Sehari-hari",
      description: isSibi
        ? "Ikuti 6 kategori materi terstruktur mulai dari ejaan jari, angka, hingga percakapan formal sekolah dan ruang publik."
        : "Latih gerak dua tangan dan ekspresi wajah yang akrab dipakai komunitas Tuli Indonesia melalui sesi video singkat.",
      ctaLabel: "Buka Peta Materi",
      ctaHref: `/${path}/materi`,
      secondaryLabel: "Coba Quiz Harian",
      secondaryHref: `/${path}/quiz`,
      image: isSibi
        ? "/images/homepage/program-sibi-2d.jpg"
        : "/images/homepage/hero-student-2d.jpg",
      metaNote: "6 Kategori Modul · 62 Sesi Video",
    },
    {
      id: "event-tantangan",
      tag: "Agenda Pekan Ini",
      title: "Tantangan Konsisten 7 Hari Isyarat",
      description:
        "Tuntaskan minimal 20 menit latihan setiap hari untuk membuka lencana Streak 7 Hari dan mempercepat penguasaan kosakata dasar.",
      ctaLabel: "Mulai Latihan Quiz",
      ctaHref: `/${path}/quiz`,
      secondaryLabel: "Lihat Pencapaian",
      secondaryHref: `/${path}/pencapaian`,
      image: "/images/homepage/hero-pencapaian-2d.jpg",
      metaNote: "Target Harian: 20 Menit per Hari",
    },
    {
      id: "kamus-visual",
      tag: "Kamus Visual",
      title: isSibi
        ? "Jelajahi Kamus Kosakata SIBI Interaktif"
        : "Cari Gerakan Kosakata BISINDO Dengan Cepat",
      description:
        "Temukan panduan langkah gerak tangan untuk salam, keluarga, makanan, dan aktivitas harian lengkap dengan contoh penggunaannya.",
      ctaLabel: "Buka Kamus Isyarat",
      ctaHref: `/${path}/kamus`,
      secondaryLabel: "Latih Alfabet A sampai Z",
      secondaryHref: `/${path}/alfabet`,
      image: "/images/homepage/hero-kamus-2d.jpg",
      metaNote: "Tersedia Panduan Langkah & Contoh Kalimat",
    },
  ]
}

export function getModulesForPath(path: LearningPath): ModuleItem[] {
  const isSibi = path === "SIBI"
  const expressionLabel = isSibi ? "SIBI" : "BISINDO"

  return [
    {
      id: 1,
      title: "Salam & Perkenalan",
      shortLabel: "Sapaan",
      description:
        "Dasar sapaan ramah, memperkenalkan nama diri, serta ungkapan sopan santun sehari-hari.",
      status: "lengkap",
      totalMateri: 12,
      durationLabel: "18 menit",
      progress: 67,
      thumbnail: "/salam.jpg",
      sesi: [
        {
          id: 1,
          judul: "Perkenalan Kelas",
          durasi: "04:20",
          ringkasan:
            "Simulasi menyapa teman baru di kelas dan menyebutkan nama lengkap menggunakan ejaan jari.",
          tipsEkspresi: `Pada jalur ${expressionLabel}, jaga kontak mata yang hangat dan buka gerak telapak tangan sejajar bahu saat menyapa.`,
          selesaiDefault: true,
          kosakata: [
            {
              id: "halo",
              kata: "Halo",
              kategori: "Sapaan",
              petunjuk: "Angkat telapak tangan kanan terbuka lalu lambaikan perlahan di depan bahu.",
              durasi: "00:25",
            },
            {
              id: "nama-saya",
              kata: "Nama Saya",
              kategori: "Perkenalan",
              petunjuk: "Arahkan telunjuk ke dada lalu bentuk isyarat nama dengan tempo stabil.",
              durasi: "00:35",
            },
            {
              id: "siapa-namamu",
              kata: "Siapa namamu?",
              kategori: "Kalimat Tanya",
              petunjuk: "Naikkan sedikit alis saat mengakhiri gerak tanya agar maksud pertanyaan jelas.",
              durasi: "00:40",
            },
            {
              id: "selamat-pagi",
              kata: "Selamat Pagi",
              kategori: "Waktu",
              petunjuk: "Awali gerak dari dada mengarah ke atas seperti matahari terbit dengan senyum ringan.",
              durasi: "00:30",
            },
          ],
        },
        {
          id: 2,
          judul: "Bertemu Teman Baru",
          durasi: "05:10",
          ringkasan:
            "Latihan tanya jawab singkat menanyakan kabar, asal daerah, dan respon terima kasih.",
          tipsEkspresi: `Gunakan anggukan halus ketika merespons lawan bicara di ${expressionLabel} agar percakapan terasa natural.`,
          selesaiDefault: true,
          kosakata: [
            {
              id: "apa-kabar",
              kata: "Apa Kabar",
              kategori: "Sapaan",
              petunjuk: "Buka kedua tangan ke depan dada disertai ekspresi wajah ingin tahu.",
              durasi: "00:30",
            },
            {
              id: "baik",
              kata: "Kabar Baik",
              kategori: "Respon",
              petunjuk: "Tunjukkan gerak positif mantap di depan dada dengan senyum ramah.",
              durasi: "00:20",
            },
            {
              id: "terima-kasih",
              kata: "Terima Kasih",
              kategori: "Sopan Santun",
              petunjuk: "Sentuhkan jari terbuka di dekat dagu lalu gerakkan maju perlahan.",
              durasi: "00:28",
            },
            {
              id: "sama-sama",
              kata: "Sama-sama",
              kategori: "Sopan Santun",
              petunjuk: "Gerakkan telapak tangan terbuka lembut ke arah lawan bicara.",
              durasi: "00:22",
            },
          ],
        },
        {
          id: 3,
          judul: "Berpamitan Rapi",
          durasi: "04:45",
          ringkasan:
            "Menutup percakapan dengan sopan menggunakan isyarat sampai jumpa dan ucapan hati-hati.",
          tipsEkspresi: `Tahan gerak penutup setengah detik lebih lama agar pesan perpisahan mudah terbaca.`,
          selesaiDefault: false,
          kosakata: [
            {
              id: "sampai-jumpa",
              kata: "Sampai Jumpa",
              kategori: "Penutup",
              petunjuk: "Lambaikan tangan dari sisi kanan ke kiri dengan posisi siku santai.",
              durasi: "00:25",
            },
            {
              id: "permisi",
              kata: "Permisi",
              kategori: "Sopan Santun",
              petunjuk: "Usap ringan telapak tangan dengan gestur sopan sebelum melangkah.",
              durasi: "00:24",
            },
            {
              id: "maaf",
              kata: "Maaf",
              kategori: "Sopan Santun",
              petunjuk: "Putar tangan lembut di depan dada sambil menunjukkan ekspresi tulus.",
              durasi: "00:30",
            },
            {
              id: "hati-hati",
              kata: "Hati-hati",
              kategori: "Penutup",
              petunjuk: "Arahkan gerak perhatian perlahan ke depan disertai anggukan singkat.",
              durasi: "00:28",
            },
          ],
        },
      ],
    },
    {
      id: 2,
      title: "Anggota Keluarga",
      shortLabel: "Keluarga",
      description:
        "Mengenal kosakata keluarga inti seperti ayah, ibu, kakak, adik, dan kalimat tentang rumah.",
      status: "pemula",
      totalMateri: 10,
      durationLabel: "15 menit",
      progress: 30,
      thumbnail: "/familiy.jpg",
      sesi: [
        {
          id: 1,
          judul: "Keluarga Inti",
          durasi: "04:50",
          ringkasan:
            "Memperkenalkan istilah ayah, ibu, kakak, dan adik dengan posisi jari yang tepat.",
          tipsEkspresi: `Bedakan tinggi posisi tangan di area wajah dan dada agar kosakata keluarga pada ${expressionLabel} tidak tertukar.`,
          selesaiDefault: true,
          kosakata: [
            {
              id: "ayah",
              kata: "Ayah",
              kategori: "Keluarga",
              petunjuk: "Posisikan tangan dekat pelipis atas lalu gerakkan singkat ke depan.",
              durasi: "00:25",
            },
            {
              id: "ibu",
              kata: "Ibu",
              kategori: "Keluarga",
              petunjuk: "Posisikan tangan dekat pipi atau dagu dengan gerak lembut ke depan.",
              durasi: "00:25",
            },
            {
              id: "kakak",
              kata: "Kakak",
              kategori: "Keluarga",
              petunjuk: "Tunjukkan isyarat saudara diikuti posisi tangan lebih tinggi.",
              durasi: "00:30",
            },
            {
              id: "adik",
              kata: "Adik",
              kategori: "Keluarga",
              petunjuk: "Tunjukkan isyarat saudara diikuti posisi tangan lebih rendah.",
              durasi: "00:30",
            },
          ],
        },
        {
          id: 2,
          judul: "Keluarga Besar & Rumah",
          durasi: "05:15",
          ringkasan:
            "Kosakata kakek, nenek, paman, bibi, serta cara menceritakan anggota keluarga di rumah.",
          tipsEkspresi: "Rangkaikan subjek dan kata kerja secara berurutan tanpa tergesa-gesa.",
          selesaiDefault: false,
          kosakata: [
            {
              id: "kakek",
              kata: "Kakek",
              kategori: "Keluarga",
              petunjuk: "Mulai dari posisi ayah lalu tambahkan gerak lengkung perlahan ke depan.",
              durasi: "00:32",
            },
            {
              id: "nenek",
              kata: "Nenek",
              kategori: "Keluarga",
              petunjuk: "Mulai dari posisi ibu lalu tambahkan gerak lengkung perlahan ke depan.",
              durasi: "00:32",
            },
            {
              id: "rumah",
              kata: "Rumah",
              kategori: "Tempat",
              petunjuk: "Temukan kedua ujung jari membentuk atap lalu turunkan sejajar dinding.",
              durasi: "00:28",
            },
            {
              id: "keluarga",
              kata: "Keluarga",
              kategori: "Keluarga",
              petunjuk: "Bentuk lingkaran menyatu di depan dada dengan kedua tangan.",
              durasi: "00:35",
            },
          ],
        },
      ],
    },
    {
      id: 3,
      title: "Angka & Hitungan",
      shortLabel: "Angka",
      description:
        "Menghitung angka 1 sampai 20, menyebutkan usia, jam, serta jumlah benda dalam percakapan.",
      status: "menengah",
      totalMateri: 11,
      durationLabel: "16 menit",
      progress: 45,
      thumbnail: "/images/homepage/hero-alfabet-2d.jpg",
      sesi: [
        {
          id: 1,
          judul: "Angka Dasar 1 sampai 10",
          durasi: "04:10",
          ringkasan:
            "Melatih kejelasan formasi jari untuk angka satuan agar tidak keliru dibaca dari depan.",
          tipsEkspresi: `Hadapkan telapak tangan dengan sudut konsisten sesuai kaidah ${expressionLabel}.`,
          selesaiDefault: true,
          kosakata: [
            {
              id: "satu-lima",
              kata: "Angka 1 sampai 5",
              kategori: "Bilangan",
              petunjuk: "Buka jari satu per satu secara tegas dengan pergelangan tangan stabil.",
              durasi: "00:40",
            },
            {
              id: "enam-sepuluh",
              kata: "Angka 6 sampai 10",
              kategori: "Bilangan",
              petunjuk: "Perhatikan sentuhan ibu jari ke jari lain untuk membedakan 6, 7, 8, dan 9.",
              durasi: "00:45",
            },
            {
              id: "berapa",
              kata: "Berapa?",
              kategori: "Kalimat Tanya",
              petunjuk: "Buka jari dari kepalan menghadap atas disertai alis sedikit terangkat.",
              durasi: "00:25",
            },
            {
              id: "jam",
              kata: "Pukul / Jam",
              kategori: "Waktu",
              petunjuk: "Ketuk perlahan punggung pergelangan tangan kiri dengan telunjuk kanan.",
              durasi: "00:24",
            },
          ],
        },
        {
          id: 2,
          judul: "Belasan & Waktu Harian",
          durasi: "05:30",
          ringkasan:
            "Menggabungkan pola angka belasan untuk menyebutkan tanggal, harga, dan jadwal harian.",
          tipsEkspresi: "Beri jeda sepersekian detik antara angka puluhan dan satuan.",
          selesaiDefault: false,
          kosakata: [
            {
              id: "sebelas",
              kata: "Angka 11 sampai 15",
              kategori: "Bilangan",
              petunjuk: "Gunakan gerak transisi cepat namun terbaca dari satuan ke belasan.",
              durasi: "00:40",
            },
            {
              id: "enam-belas",
              kata: "Angka 16 sampai 20",
              kategori: "Bilangan",
              petunjuk: "Jaga posisi tangan setinggi dada agar setiap jari terlihat jelas.",
              durasi: "00:42",
            },
            {
              id: "hari-ini",
              kata: "Hari Ini",
              kategori: "Waktu",
              petunjuk: "Arahkan kedua telapak tangan turun singkat di depan tubuh.",
              durasi: "00:22",
            },
            {
              id: "besok",
              kata: "Besok",
              kategori: "Waktu",
              petunjuk: "Gerakkan jari dari sisi pipi melengkung ke depan.",
              durasi: "00:24",
            },
          ],
        },
      ],
    },
    {
      id: 4,
      title: "Percakapan Dasar",
      shortLabel: "Percakapan",
      description:
        "Menyusun kalimat sederhana untuk bertanya arah, meminta bantuan, dan merespons obrolan.",
      status: "menengah",
      totalMateri: 15,
      durationLabel: "22 menit",
      progress: 35,
      thumbnail: "/images/homepage/hero-kamus-2d.jpg",
      sesi: [
        {
          id: 1,
          judul: "Bertanya & Meminta Tolong",
          durasi: "06:00",
          ringkasan:
            "Kosakata praktis saat membutuhkan bantuan di sekolah, kampus, atau transportasi umum.",
          tipsEkspresi: "Ekspresi wajah membantu menegaskan apakah kalimat berupa pertanyaan atau permintaan.",
          selesaiDefault: false,
          kosakata: [
            {
              id: "tolong",
              kata: "Tolong",
              kategori: "Permintaan",
              petunjuk: "Letakkan kepalan tangan kanan di telapak kiri lalu angkat bersama ke atas.",
              durasi: "00:28",
            },
            {
              id: "di-mana",
              kata: "Di Mana?",
              kategori: "Kalimat Tanya",
              petunjuk: "Goyangkan telunjuk tegak ke kanan dan kiri dengan ekspresi bertanya.",
              durasi: "00:25",
            },
            {
              id: "mengerti",
              kata: "Mengerti",
              kategori: "Respon",
              petunjuk: "Angkat telunjuk di dekat pelipis sambil mengangguk mantap.",
              durasi: "00:24",
            },
            {
              id: "ulangi",
              kata: "Tolong Ulangi",
              kategori: "Permintaan",
              petunjuk: "Gerakkan jari kanan melengkung menyentuh telapak kiri secara berulang lembut.",
              durasi: "00:30",
            },
          ],
        },
      ],
    },
    {
      id: 5,
      title: "Makanan & Minuman",
      shortLabel: "Kuliner",
      description:
        "Isyarat makanan pokok, minuman sehari-hari, rasa manis/pedas, dan cara memesan hidangan.",
      status: "pemula",
      totalMateri: 9,
      durationLabel: "14 menit",
      progress: 20,
      thumbnail: "/images/ilustrasi-isyarat-2.png",
      sesi: [
        {
          id: 1,
          judul: "Makan, Minum & Rasa",
          durasi: "04:40",
          ringkasan:
            "Kosakata dasar di meja makan dan kantin yang langsung bisa dipakai sehari-hari.",
          tipsEkspresi: "Gunakan mimik wajah alami saat menyebut rasa seperti enak, manis, atau pedas.",
          selesaiDefault: false,
          kosakata: [
            {
              id: "makan",
              kata: "Makan",
              kategori: "Aktivitas",
              petunjuk: "Kuncupkan ujung jari lalu arahkan mendekati mulut dua kali.",
              durasi: "00:20",
            },
            {
              id: "minum",
              kata: "Minum",
              kategori: "Aktivitas",
              petunjuk: "Bentuk tangan seperti memegang gelas lalu miringkan mendekati mulut.",
              durasi: "00:22",
            },
            {
              id: "air",
              kata: "Air",
              kategori: "Minuman",
              petunjuk: "Tunjukkan gestur minum yang diikuti isyarat air secara jelas.",
              durasi: "00:24",
            },
            {
              id: "enak",
              kata: "Enak",
              kategori: "Rasa",
              petunjuk: "Tunjukkan ekspresi puas sambil menggerakkan tangan lembut di depan dada.",
              durasi: "00:22",
            },
          ],
        },
      ],
    },
    {
      id: 6,
      title: "Lingkungan & Aktivitas",
      shortLabel: "Lingkungan",
      description:
        "Kosakata tempat umum, sekolah, transportasi, serta aktivitas harian di sekitar kita.",
      status: "lanjutan",
      totalMateri: 8,
      durationLabel: "17 menit",
      progress: 15,
      thumbnail: "/images/ilustrasi-isyarat-3.png",
      sesi: [
        {
          id: 1,
          judul: "Sekolah & Tempat Umum",
          durasi: "05:05",
          ringkasan:
            "Mengenal isyarat tempat yang sering dikunjungi seperti sekolah, pasar, dan stasiun.",
          tipsEkspresi: "Jaga ruang gerak di depan tubuh agar kombinasi dua kata tetap terbaca rapi.",
          selesaiDefault: false,
          kosakata: [
            {
              id: "sekolah",
              kata: "Sekolah",
              kategori: "Tempat",
              petunjuk: "Tepukkan kedua telapak tangan ringan dua kali dengan ritme teratur.",
              durasi: "00:24",
            },
            {
              id: "belajar",
              kata: "Belajar",
              kategori: "Aktivitas",
              petunjuk: "Arahkan gerak dari telapak kiri (buku) menuju dahi dengan jari menguncup.",
              durasi: "00:28",
            },
            {
              id: "kerja",
              kata: "Bekerja",
              kategori: "Aktivitas",
              petunjuk: "Ketukkan pergelangan tangan kanan ke pergelangan tangan kiri dua kali.",
              durasi: "00:26",
            },
            {
              id: "jalan",
              kata: "Berjalan",
              kategori: "Aktivitas",
              petunjuk: "Gerakkan dua tangan bergantian ke depan dengan tempo santai.",
              durasi: "00:25",
            },
          ],
        },
      ],
    },
  ]
}

const WATCHED_STORAGE_PREFIX = "isyaratku_watched_videos_"
export const WATCHED_EVENT_NAME = "isyaratku:watched-updated"

export function getWatchedVideos(path: LearningPath): WatchedVideoRecord[] {
  if (typeof window === "undefined") return []
  try {
    const raw = window.localStorage.getItem(`${WATCHED_STORAGE_PREFIX}${path}`)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function recordWatchedVideo(record: WatchedVideoRecord): WatchedVideoRecord[] {
  if (typeof window === "undefined") return []
  const existing = getWatchedVideos(record.path).filter(
    (item) => !(item.moduleId === record.moduleId && item.sessionId === record.sessionId)
  )
  const updated = [record, ...existing].slice(0, 12)
  try {
    window.localStorage.setItem(
      `${WATCHED_STORAGE_PREFIX}${record.path}`,
      JSON.stringify(updated)
    )
    window.dispatchEvent(new CustomEvent(WATCHED_EVENT_NAME, { detail: { path: record.path } }))
  } catch {
    // Ignore storage quota errors cleanly
  }
  return updated
}

export function clearWatchedVideos(path: LearningPath): void {
  if (typeof window === "undefined") return
  try {
    window.localStorage.removeItem(`${WATCHED_STORAGE_PREFIX}${path}`)
    window.dispatchEvent(new CustomEvent(WATCHED_EVENT_NAME, { detail: { path } }))
  } catch {
    // Ignore storage errors
  }
}
