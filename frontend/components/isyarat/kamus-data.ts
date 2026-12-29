import { LearningPath } from "./path-theme"

export type KamusDifficulty = "Mudah" | "Menengah" | "Sulit"

export type KamusCategoryId =
  | "Semua"
  | "Salam"
  | "Keluarga"
  | "Sekolah"
  | "Makanan"
  | "Hewan"
  | "Pekerjaan"
  | "Tempat"
  | "Emosi"

export type KamusSortOption = "Terbaru" | "A - Z" | "Terkuasai" | "Favorit"

export interface KamusItem {
  id: string
  emoji: string
  title: string
  category: Exclude<KamusCategoryId, "Semua">
  difficulty: KamusDifficulty
  mastered: boolean
  description: string
  steps: string[]
  durationLabel: string
}

export interface KamusCategoryMeta {
  id: KamusCategoryId
  label: string
  subtitle: string
  tagline: string
  sibiGradient: string
  bisindoGradient: string
}

export const KAMUS_SORT_OPTIONS: KamusSortOption[] = [
  "Terbaru",
  "A - Z",
  "Terkuasai",
  "Favorit",
]

export const KAMUS_CATEGORIES: KamusCategoryMeta[] = [
  {
    id: "Semua",
    label: "Semua",
    subtitle: "Seluruh dek kosakata lengkap",
    tagline: "Dek Utama",
    sibiGradient: "from-[#075985] via-[#0284c7] to-[#38bdf8]",
    bisindoGradient: "from-[#115e59] via-[#0d9488] to-[#2dd4bf]",
  },
  {
    id: "Salam",
    label: "Salam",
    subtitle: "Sapaan ramah dan sopan santun",
    tagline: "Etika Dasar",
    sibiGradient: "from-[#0369a1] via-[#0ea5e9] to-[#7dd3fc]",
    bisindoGradient: "from-[#0f766e] via-[#14b8a6] to-[#5eead4]",
  },
  {
    id: "Keluarga",
    label: "Keluarga",
    subtitle: "Panggilan anggota inti rumah",
    tagline: "Relasi Dekat",
    sibiGradient: "from-[#1e3a8a] via-[#1d4ed8] to-[#60a5fa]",
    bisindoGradient: "from-[#065f46] via-[#059669] to-[#34d399]",
  },
  {
    id: "Sekolah",
    label: "Sekolah",
    subtitle: "Aktivitas belajar dan alat tulis",
    tagline: "Edukasi",
    sibiGradient: "from-[#0c4a6e] via-[#0369a1] to-[#38bdf8]",
    bisindoGradient: "from-[#134e4a] via-[#0f766e] to-[#2dd4bf]",
  },
  {
    id: "Makanan",
    label: "Makanan",
    subtitle: "Menu harian dan minuman",
    tagline: "Keseharian",
    sibiGradient: "from-[#155e75] via-[#0891b2] to-[#67e8f9]",
    bisindoGradient: "from-[#047857] via-[#10b981] to-[#6ee7b7]",
  },
  {
    id: "Hewan",
    label: "Hewan",
    subtitle: "Satwa peliharaan dan alam",
    tagline: "Fauna",
    sibiGradient: "from-[#1e40af] via-[#2563eb] to-[#93c5fd]",
    bisindoGradient: "from-[#115e59] via-[#0d9488] to-[#5eead4]",
  },
  {
    id: "Pekerjaan",
    label: "Pekerjaan",
    subtitle: "Profesi di sekitar kita",
    tagline: "Profesi",
    sibiGradient: "from-[#0f3d6e] via-[#0284c7] to-[#60a5fa]",
    bisindoGradient: "from-[#064e3b] via-[#0d9488] to-[#34d399]",
  },
  {
    id: "Tempat",
    label: "Tempat",
    subtitle: "Lokasi dan lingkungan sekitar",
    tagline: "Ruang & Alam",
    sibiGradient: "from-[#164e63] via-[#0284c7] to-[#7dd3fc]",
    bisindoGradient: "from-[#0f766e] via-[#059669] to-[#6ee7b7]",
  },
  {
    id: "Emosi",
    label: "Emosi",
    subtitle: "Ekspresi rasa dan suasana hati",
    tagline: "Perasaan",
    sibiGradient: "from-[#0369a1] via-[#2563eb] to-[#38bdf8]",
    bisindoGradient: "from-[#134e4a] via-[#14b8a6] to-[#34d399]",
  },
]

export const KAMUS_ITEMS: KamusItem[] = [
  // Salam
  {
    id: "halo",
    emoji: "👋",
    title: "Halo",
    category: "Salam",
    difficulty: "Mudah",
    mastered: true,
    durationLabel: "00:35",
    description: "Sapaan umum untuk menyapa lawan bicara dan membuka percakapan dengan ramah.",
    steps: [
      "Angkat tangan dominan setinggi bahu dengan jari-jari terbuka.",
      "Hadapkan telapak tangan ke arah lawan bicara.",
      "Lambaikan pergelangan tangan ke kanan dan kiri disertai kontak mata dan senyum.",
    ],
  },
  {
    id: "terimakasih",
    emoji: "🙏",
    title: "Terima Kasih",
    category: "Salam",
    difficulty: "Mudah",
    mastered: true,
    durationLabel: "00:40",
    description: "Ungkapan syukur dan rasa hormat setelah menerima bantuan atau kebaikan.",
    steps: [
      "Sentuhkan ujung jari tangan dominan dengan lembut di dekat dagu atau depan dada.",
      "Gerakkan tangan perlahan ke depan dan sedikit ke bawah ke arah lawan bicara.",
      "Sertai anggukan kepala ringan dan ekspresi wajah yang tulus.",
    ],
  },
  {
    id: "maaf",
    emoji: "😔",
    title: "Maaf",
    category: "Salam",
    difficulty: "Mudah",
    mastered: false,
    durationLabel: "00:45",
    description: "Ungkapan penyesalan dan permohonan maaf dengan sikap rendah hati.",
    steps: [
      "Kepalkan tangan kanan dengan ibu jari berada di depan jari telunjuk.",
      "Tempelkan kepalan di dada lalu putar searah jarum jam 2 sampai 3 kali.",
      "Tunjukkan ekspresi wajah menyesal dan tulus tanpa senyum berlebihan.",
    ],
  },

  // Keluarga
  {
    id: "ibu",
    emoji: "👩",
    title: "Ibu",
    category: "Keluarga",
    difficulty: "Mudah",
    mastered: true,
    durationLabel: "00:38",
    description: "Sebutan untuk orang tua perempuan dalam lingkup keluarga inti.",
    steps: [
      "Sentuhkan ibu jari tangan kanan ke pipi kanan secara lembut.",
      "Gerakkan ibu jari turun perlahan menuju bawah dagu.",
      "Tampilkan ekspresi wajah hangat dan penuh kasih sayang.",
    ],
  },
  {
    id: "ayah",
    emoji: "👨",
    title: "Ayah",
    category: "Keluarga",
    difficulty: "Mudah",
    mastered: false,
    durationLabel: "00:38",
    description: "Sebutan untuk orang tua laki-laki dalam keluarga.",
    steps: [
      "Sentuhkan ibu jari tangan kanan ke bagian samping dahi.",
      "Gerakkan tangan turun mantap ke arah bawah dagu.",
      "Jaga posisi bahu dan tubuh tetap tegak serta jelas.",
    ],
  },
  {
    id: "anak",
    emoji: "👧",
    title: "Anak",
    category: "Keluarga",
    difficulty: "Mudah",
    mastered: false,
    durationLabel: "00:42",
    description: "Merujuk pada anak atau keturunan dari orang tua.",
    steps: [
      "Rentangkan tangan dominan setinggi pinggang dengan telapak menghadap ke bawah.",
      "Gerakkan telapak tangan turun sedikit sebanyak dua kali berirama.",
      "Sertakan ekspresi ramah untuk menunjukkan tinggi badan anak.",
    ],
  },

  // Sekolah
  {
    id: "sekolah",
    emoji: "🏫",
    title: "Sekolah",
    category: "Sekolah",
    difficulty: "Menengah",
    mastered: false,
    durationLabel: "00:50",
    description: "Tempat menuntut ilmu dan kegiatan pembelajaran formal.",
    steps: [
      "Bentuk konfigurasi huruf S dengan jari tangan kanan di depan dada.",
      "Gerakkan tangan dari kiri ke kanan secara teratur.",
      "Akhiri dengan membuka kedua telapak tangan sejajar di depan badan.",
    ],
  },
  {
    id: "buku",
    emoji: "📚",
    title: "Buku",
    category: "Sekolah",
    difficulty: "Mudah",
    mastered: false,
    durationLabel: "00:36",
    description: "Kumpulan halaman bacaan berisi pelajaran, catatan, atau cerita.",
    steps: [
      "Rapatkan kedua telapak tangan di depan dada seperti sampul tertutup.",
      "Buka kedua telapak tangan ke samping seolah membuka lembar buku.",
      "Tahan posisi terbuka selama 1 detik agar terbaca jelas.",
    ],
  },
  {
    id: "menulis",
    emoji: "✏️",
    title: "Menulis",
    category: "Sekolah",
    difficulty: "Mudah",
    mastered: false,
    durationLabel: "00:44",
    description: "Aktivitas mencatat huruf atau informasi memakai alat tulis.",
    steps: [
      "Buka telapak tangan kiri menghadap ke atas sebagai alas kertas.",
      "Rapatkan ujung ibu jari dan telunjuk tangan kanan seperti memegang pena.",
      "Gerakkan tangan kanan menggores di atas telapak tangan kiri 2 sampai 3 kali.",
    ],
  },

  // Makanan
  {
    id: "nasi",
    emoji: "🍚",
    title: "Nasi",
    category: "Makanan",
    difficulty: "Mudah",
    mastered: false,
    durationLabel: "00:40",
    description: "Makanan pokok sehari-hari masyarakat Indonesia.",
    steps: [
      "Bentuk cekungan pada tangan kiri seperti memegang mangkuk kecil.",
      "Gerakkan jari tangan kanan seperti menyendok nasi dari mangkuk.",
      "Arahkan gerakan perlahan mendekati mulut tanpa menyentuhnya.",
    ],
  },
  {
    id: "minum",
    emoji: "🥤",
    title: "Minum",
    category: "Makanan",
    difficulty: "Mudah",
    mastered: false,
    durationLabel: "00:35",
    description: "Aktivitas meneguk air atau minuman dari gelas.",
    steps: [
      "Lengkungkan jari tangan kanan menyerupai posisi memegang gelas.",
      "Angkat tangan menuju depan mulut secara santai.",
      "Miringkan pergelangan tangan sedikit seperti sedang menuang minuman.",
    ],
  },
  {
    id: "buah",
    emoji: "🍎",
    title: "Buah",
    category: "Makanan",
    difficulty: "Mudah",
    mastered: false,
    durationLabel: "00:42",
    description: "Hasil tanaman segar yang bisa dimakan dan menyehatkan.",
    steps: [
      "Hadapkan telapak tangan ke atas lalu lengkungkan jari seolah menggenggam buah bulat.",
      "Putar pergelangan tangan perlahan di samping pipi atau depan dada.",
      "Angkat sedikit tangan ke atas sebagai penekanan bentuk buah.",
    ],
  },

  // Hewan
  {
    id: "kucing",
    emoji: "🐱",
    title: "Kucing",
    category: "Hewan",
    difficulty: "Mudah",
    mastered: true,
    durationLabel: "00:45",
    description: "Hewan peliharaan jinak yang dikenal dengan kumisnya.",
    steps: [
      "Letakkan ujung ibu jari dan telunjuk di dekat pipi samping hidung.",
      "Tarik jari menyamping keluar sebanyak dua kali menyerupai kumis kucing.",
      "Tampilkan mimik wajah ringan agar gerakan semakin mudah dipahami.",
    ],
  },
  {
    id: "anjing",
    emoji: "🐕",
    title: "Anjing",
    category: "Hewan",
    difficulty: "Mudah",
    mastered: false,
    durationLabel: "00:46",
    description: "Hewan peliharaan yang setia dan tangkas.",
    steps: [
      "Tepuk ringan sisi paha dengan telapak tangan kanan satu kali.",
      "Jentikkan jari tangan kanan dua kali ke arah bawah.",
      "Sertakan ekspresi ramah seperti saat memanggil hewan peliharaan.",
    ],
  },
  {
    id: "burung",
    emoji: "🐦",
    title: "Burung",
    category: "Hewan",
    difficulty: "Menengah",
    mastered: false,
    durationLabel: "00:48",
    description: "Hewan bersayap yang dapat terbang di udara.",
    steps: [
      "Kaitkan kedua ibu jari di depan dada dengan jari lain terbentang ke samping.",
      "Kipaskan jari-jari kedua tangan naik turun perlahan seperti kepakan sayap.",
      "Arahkan pandangan sedikit ke atas mengikuti gerak sayap.",
    ],
  },

  // Pekerjaan
  {
    id: "dokter",
    emoji: "👨‍⚕️",
    title: "Dokter",
    category: "Pekerjaan",
    difficulty: "Menengah",
    mastered: false,
    durationLabel: "00:50",
    description: "Tenaga medis profesional yang memeriksa dan merawat kesehatan.",
    steps: [
      "Buka pergelangan tangan kiri menghadap ke atas di depan badan.",
      "Sentuhkan ujung jari telunjuk dan tengah kanan ke nadi pergelangan kiri.",
      "Tekan ringan dua kali seolah sedang memeriksa denyut nadi.",
    ],
  },
  {
    id: "guru",
    emoji: "👩‍🏫",
    title: "Guru",
    category: "Pekerjaan",
    difficulty: "Mudah",
    mastered: true,
    durationLabel: "00:46",
    description: "Pendidik yang mengajar dan membimbing siswa di sekolah.",
    steps: [
      "Arahkan jari tangan di dekat pelipis sebagai simbol ilmu dan pengetahuan.",
      "Gerakkan kedua tangan maju ke depan sambil membuka telapak.",
      "Akhiri dengan gestur memberi arahan secara ramah ke depan.",
    ],
  },
  {
    id: "polisi",
    emoji: "👮",
    title: "Polisi",
    category: "Pekerjaan",
    difficulty: "Mudah",
    mastered: false,
    durationLabel: "00:44",
    description: "Petugas penegak hukum yang menjaga ketertiban dan keamanan.",
    steps: [
      "Bentuk lengkungan huruf C dengan tangan kanan.",
      "Tempelkan sisi jari ke dada kiri atau bahu seolah menunjukkan lencana.",
      "Jaga postur tubuh tegak dan gerakan tegas.",
    ],
  },

  // Tempat
  {
    id: "rumah",
    emoji: "🏠",
    title: "Rumah",
    category: "Tempat",
    difficulty: "Mudah",
    mastered: false,
    durationLabel: "00:40",
    description: "Bangunan tempat tinggal dan berlindung bagi keluarga.",
    steps: [
      "Pertemukan ujung-ujung jari kedua tangan di atas membentuk sudut atap segitiga.",
      "Tarik kedua telapak tangan sejajar ke bawah membentuk dinding rumah.",
      "Hentikan gerakan sejajar dada agar bentuk rumah terlihat utuh.",
    ],
  },
  {
    id: "air",
    emoji: "💧",
    title: "Air",
    category: "Tempat",
    difficulty: "Mudah",
    mastered: false,
    durationLabel: "00:38",
    description: "Cairan jernih yang menjadi sumber kehidupan sehari-hari.",
    steps: [
      "Rentangkan tiga jari (telunjuk, tengah, manis) menghadap ke depan.",
      "Gerakkan tangan bergelombang perlahan ke bawah seperti aliran air.",
      "Ulangi gerakan 2 kali dengan tempo mengalir.",
    ],
  },
  {
    id: "taman",
    emoji: "🌳",
    title: "Taman",
    category: "Tempat",
    difficulty: "Mudah",
    mastered: false,
    durationLabel: "00:46",
    description: "Ruang terbuka hijau dengan pepohonan untuk bersantai.",
    steps: [
      "Letakkan telapak tangan kiri mendatar sebagai permukaan tanah.",
      "Tegakkan siku kanan di atas punggung tangan kiri dengan lima jari terbuka.",
      "Putar pergelangan tangan kanan perlahan menyerupai rimbunan daun pohon.",
    ],
  },

  // Emosi
  {
    id: "senang",
    emoji: "😊",
    title: "Senang",
    category: "Emosi",
    difficulty: "Mudah",
    mastered: false,
    durationLabel: "00:38",
    description: "Ekspresi perasaan gembira, bahagia, dan penuh semangat.",
    steps: [
      "Buka kedua telapak tangan menghadap ke arah dada.",
      "Sapukan kedua tangan melingkar naik di depan dada secara bergantian.",
      "Sertakan senyum lebar dan sorot mata ceria.",
    ],
  },
  {
    id: "sedih",
    emoji: "😢",
    title: "Sedih",
    category: "Emosi",
    difficulty: "Mudah",
    mastered: false,
    durationLabel: "00:40",
    description: "Ekspresi perasaan duka, kecewa, atau haru.",
    steps: [
      "Arahkan ujung jari kedua tangan di bawah mata atau depan wajah.",
      "Turunkan kedua tangan perlahan ke bawah menyerupai aliran air mata.",
      "Tampilkan ekspresi wajah murung dan bahu sedikit menurun.",
    ],
  },
  {
    id: "marah",
    emoji: "😠",
    title: "Marah",
    category: "Emosi",
    difficulty: "Menengah",
    mastered: false,
    durationLabel: "00:45",
    description: "Ekspresi ketidaksetujuan atau perasaan kesal yang kuat.",
    steps: [
      "Lengkungkan jari atau kepalkan kedua tangan di depan dada.",
      "Gerakkan kedua tangan keluar dengan tarikan tegas dan singkat.",
      "Kerutkan alis dan tampilkan mimik wajah serius sesuai konteks.",
    ],
  },
]

export function getKamusCountByCategory(category: KamusCategoryId): number {
  if (category === "Semua") return KAMUS_ITEMS.length
  return KAMUS_ITEMS.filter((item) => item.category === category).length
}

export function getKamusItemById(id: string): KamusItem {
  return KAMUS_ITEMS.find((item) => item.id === id) ?? KAMUS_ITEMS[0]
}

export function getRelatedKamusItems(current: KamusItem, limit = 3): KamusItem[] {
  const sameCategory = KAMUS_ITEMS.filter(
    (item) => item.category === current.category && item.id !== current.id
  )
  const others = KAMUS_ITEMS.filter(
    (item) => item.category !== current.category && item.id !== current.id
  )
  return [...sameCategory, ...others].slice(0, limit)
}

export function getPathNoteForWord(path: LearningPath, title: string): string {
  if (path === "SIBI") {
    return `Pada jalur SIBI, perhatikan ketepatan bentuk jari baku dan urutan gerakan untuk kata "${title}" agar sesuai standar pembelajaran formal.`
  }
  return `Pada jalur BISINDO, padukan gerakan alami tangan dengan ekspresi wajah yang jelas saat memperagakan kata "${title}" dalam percakapan.`
}
