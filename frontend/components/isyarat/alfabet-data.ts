import { LearningPath } from "./path-theme"

export type BookKind = "alfabet" | "angka"

export interface PolaroidSignItem {
  id: string
  kind: BookKind
  label: string
  sublabel: string
  emoji: string
  note: string
  steps: string[]
}

const RAW_ALPHABET: Omit<PolaroidSignItem, "id" | "kind" | "note">[] = [
  { label: "A", sublabel: "Huruf A", emoji: "✊", steps: ["Kepalkan semua jari tangan kanan.", "Posisikan kepalan setinggi bahu.", "Ibu jari menempel rapi di sisi kepalan."] },
  { label: "B", sublabel: "Huruf B", emoji: "🖐️", steps: ["Tegakkan keempat jari (telunjuk sampai kelingking) rapat.", "Tekuk ibu jari melintang ke telapak tangan.", "Telapak tangan menghadap lurus ke depan."] },
  { label: "C", sublabel: "Huruf C", emoji: "🤏", steps: ["Lengkungkan semua jari membentuk kurva huruf C.", "Ibu jari dan jari lain membentuk setengah lingkaran.", "Hadapkan sisi telapak ke samping."] },
  { label: "D", sublabel: "Huruf D", emoji: "☝️", steps: ["Angkat jari telunjuk lurus ke atas.", "Tekuk jari tengah, manis, dan kelingking ke telapak.", "Sentuhkan ibu jari pada ujung jari tengah."] },
  { label: "E", sublabel: "Huruf E", emoji: "🤞", steps: ["Tekuk ujung semua jari ke bawah (setengah kepalan).", "Lipat ibu jari di bawah barisan ujung jari lainnya.", "Telapak menghadap ke depan."] },
  { label: "F", sublabel: "Huruf F", emoji: "👌", steps: ["Pertemukan ujung ibu jari dan telunjuk membentuk lingkaran.", "Tegakkan tiga jari lainnya secara rapat.", "Telapak tangan menghadap ke depan."] },
  { label: "G", sublabel: "Huruf G", emoji: "👈", steps: ["Arahkan jari telunjuk mendatar ke samping kiri.", "Sejajarkan ibu jari di belakang telunjuk.", "Tekuk tiga jari lainnya ke arah telapak."] },
  { label: "H", sublabel: "Huruf H", emoji: "🤙", steps: ["Sejajarkan telunjuk dan jari tengah menunjuk ke samping.", "Topang jari dengan ibu jari dari bagian bawah.", "Tekuk jari manis dan kelingking ke telapak."] },
  { label: "I", sublabel: "Huruf I", emoji: "🤙", steps: ["Angkat jari kelingking tegak lurus ke atas.", "Kepalkan jari telunjuk, tengah, dan manis.", "Tempelkan ibu jari di depan jari yang ditekuk."] },
  { label: "J", sublabel: "Huruf J", emoji: "🤙", steps: ["Mulai dengan posisi kelingking tegak seperti huruf I.", "Gerakkan kelingking melengkung membentuk huruf J di udara.", "Akhiri gerakan dengan posisi kelingking menghadap atas."] },
  { label: "K", sublabel: "Huruf K", emoji: "✌️", steps: ["Tegakkan telunjuk dan jari tengah membuka membentuk V.", "Tempelkan ujung ibu jari di tengah jari tengah.", "Hadapkan telapak ke depan."] },
  { label: "L", sublabel: "Huruf L", emoji: "🤙", steps: ["Tegakkan jari telunjuk lurus ke atas.", "Bentangkan ibu jari ke samping membentuk sudut L.", "Tekuk tiga jari lain rapat ke telapak."] },
  { label: "M", sublabel: "Huruf M", emoji: "🤜", steps: ["Tekuk jari telunjuk, tengah, dan manis ke depan.", "Selipkan ibu jari di bawah ketiga jari tersebut.", "Tekuk kelingking rapat di samping."] },
  { label: "N", sublabel: "Huruf N", emoji: "🤜", steps: ["Tekuk jari telunjuk dan jari tengah ke depan.", "Selipkan ibu jari di bawah kedua jari tersebut.", "Tekuk jari manis dan kelingking ke telapak."] },
  { label: "O", sublabel: "Huruf O", emoji: "👌", steps: ["Lengkungkan seluruh jari dan ibu jari membentuk bulatan.", "Temukan ujung jari-jari dengan ujung ibu jari.", "Pastikan lubang huruf O terlihat jelas dari samping."] },
  { label: "P", sublabel: "Huruf P", emoji: "👇", steps: ["Bentuk posisi jari seperti huruf K.", "Arahkan ujung telunjuk dan jari tengah menunduk ke bawah.", "Jaga pergelangan tangan tetap santai."] },
  { label: "Q", sublabel: "Huruf Q", emoji: "👇", steps: ["Bentuk posisi jari seperti huruf G.", "Arahkan ujung telunjuk dan ibu jari menunjuk ke bawah.", "Tekuk tiga jari lainnya ke telapak."] },
  { label: "R", sublabel: "Huruf R", emoji: "🤞", steps: ["Silangkan jari tengah di belakang jari telunjuk.", "Tegakkan kedua jari yang bersilang lurus ke atas.", "Tekuk jari manis, kelingking, dan ibu jari."] },
  { label: "S", sublabel: "Huruf S", emoji: "✊", steps: ["Kepalkan semua empat jari rapat ke telapak.", "Letakkan ibu jari melintang di depan jari-jari tersebut.", "Telapak kepalan menghadap ke depan."] },
  { label: "T", sublabel: "Huruf T", emoji: "🤜", steps: ["Kepalkan keempat jari ke arah telapak.", "Sisipkan ibu jari di antara telunjuk dan jari tengah.", "Biarkan ujung ibu jari sedikit tampak di depan."] },
  { label: "U", sublabel: "Huruf U", emoji: "✌️", steps: ["Tegakkan telunjuk dan jari tengah rapat berdampingan.", "Tekuk jari manis, kelingking, dan ibu jari.", "Hadapkan telapak tangan ke depan."] },
  { label: "V", sublabel: "Huruf V", emoji: "✌️", steps: ["Tegakkan telunjuk dan jari tengah terbuka membentuk V.", "Tekuk jari manis, kelingking, dan ibu jari.", "Hadapkan telapak tangan ke depan."] },
  { label: "W", sublabel: "Huruf W", emoji: "🖖", steps: ["Tegakkan telunjuk, jari tengah, dan jari manis terbuka.", "Tekuk ibu jari menempel pada jari kelingking.", "Hadapkan telapak tangan ke depan."] },
  { label: "X", sublabel: "Huruf X", emoji: "☝️", steps: ["Angkat jari telunjuk lalu bengkokkan seperti kait.", "Tekuk jari lain rapat ke arah telapak.", "Hadapkan sisi telapak agak menyamping."] },
  { label: "Y", sublabel: "Huruf Y", emoji: "🤙", steps: ["Bentangkan ibu jari dan kelingking ke luar.", "Tekuk telunjuk, jari tengah, dan jari manis ke telapak.", "Hadapkan telapak tangan ke depan."] },
  { label: "Z", sublabel: "Huruf Z", emoji: "☝️", steps: ["Angkat jari telunjuk lurus ke depan atas.", "Tulis pola huruf Z di udara: kanan, diagonal turun, lalu kanan.", "Lakukan gerakan dengan tempo mantap agar mudah dibaca."] },
]

const RAW_NUMBERS: Omit<PolaroidSignItem, "id" | "kind" | "note">[] = [
  { label: "1", sublabel: "Angka 1", emoji: "☝️", steps: ["Angkat jari telunjuk lurus ke atas.", "Tekuk empat jari lainnya rapat ke telapak.", "Tempelkan ibu jari di depan jari yang ditekuk."] },
  { label: "2", sublabel: "Angka 2", emoji: "✌️", steps: ["Angkat jari telunjuk dan jari tengah membentuk V.", "Tekuk jari manis, kelingking, dan ibu jari.", "Hadapkan telapak tangan ke depan."] },
  { label: "3", sublabel: "Angka 3", emoji: "🤟", steps: ["Tegakkan ibu jari, telunjuk, dan jari tengah.", "Tekuk jari manis dan kelingking ke telapak.", "Pastikan ketiga jari terbuka jelas."] },
  { label: "4", sublabel: "Angka 4", emoji: "🖖", steps: ["Tegakkan empat jari (telunjuk sampai kelingking).", "Tekuk ibu jari masuk ke bagian telapak.", "Hadapkan telapak tangan ke depan."] },
  { label: "5", sublabel: "Angka 5", emoji: "🖐️", steps: ["Buka seluruh lima jari termasuk ibu jari.", "Renggangkan jari-jari secara alami.", "Hadapkan telapak tangan lurus ke depan."] },
  { label: "6", sublabel: "Angka 6", emoji: "🤙", steps: ["Pertemukan ujung ibu jari dan jari kelingking.", "Tegakkan telunjuk, jari tengah, dan jari manis.", "Hadapkan telapak tangan ke depan."] },
  { label: "7", sublabel: "Angka 7", emoji: "🤞", steps: ["Pertemukan ujung ibu jari dan jari manis.", "Tegakkan telunjuk, jari tengah, dan kelingking.", "Hadapkan telapak tangan ke depan."] },
  { label: "8", sublabel: "Angka 8", emoji: "🤌", steps: ["Pertemukan ujung ibu jari dan jari tengah.", "Tegakkan telunjuk, jari manis, dan kelingking.", "Hadapkan telapak tangan ke depan."] },
  { label: "9", sublabel: "Angka 9", emoji: "👌", steps: ["Pertemukan ujung ibu jari dan jari telunjuk.", "Tegakkan jari tengah, manis, dan kelingking.", "Hadapkan telapak tangan ke depan."] },
  { label: "10", sublabel: "Angka 10", emoji: "🤙", steps: ["Angkat ibu jari tegak seperti tanda jempol.", "Goyangkan pergelangan ke kiri dan kanan dua kali.", "Posisikan tangan setinggi bahu agar jelas terlihat."] },
]

export function getAlfabetItems(path: LearningPath): PolaroidSignItem[] {
  return RAW_ALPHABET.map((item) => ({
    ...item,
    id: `alfabet-${item.label.toLowerCase()}`,
    kind: "alfabet",
    note: `Isyarat huruf ${item.label} jalur ${path}.`,
  }))
}

export function getAngkaItems(path: LearningPath): PolaroidSignItem[] {
  return RAW_NUMBERS.map((item) => ({
    ...item,
    id: `angka-${item.label}`,
    kind: "angka",
    note: `Isyarat angka ${item.label} jalur ${path}.`,
  }))
}

export interface BookChapterTab {
  label: string
  spreadIndex: number
  tintClass: string
}

export function getBookChapters(kind: BookKind, isSibi: boolean): BookChapterTab[] {
  if (kind === "alfabet") {
    return isSibi
      ? [
          { label: "A-F", spreadIndex: 0, tintClass: "bg-[#0284c7]" },
          { label: "G-L", spreadIndex: 3, tintClass: "bg-[#0369a1]" },
          { label: "M-R", spreadIndex: 6, tintClass: "bg-[#0ea5e9]" },
          { label: "S-Z", spreadIndex: 9, tintClass: "bg-[#1d4ed8]" },
        ]
      : [
          { label: "A-F", spreadIndex: 0, tintClass: "bg-[#0d9488]" },
          { label: "G-L", spreadIndex: 3, tintClass: "bg-[#0f766e]" },
          { label: "M-R", spreadIndex: 6, tintClass: "bg-[#14b8a6]" },
          { label: "S-Z", spreadIndex: 9, tintClass: "bg-[#059669]" },
        ]
  }
  return isSibi
    ? [
        { label: "1-4", spreadIndex: 0, tintClass: "bg-[#0284c7]" },
        { label: "5-8", spreadIndex: 2, tintClass: "bg-[#0ea5e9]" },
        { label: "9-10", spreadIndex: 4, tintClass: "bg-[#0369a1]" },
      ]
    : [
        { label: "1-4", spreadIndex: 0, tintClass: "bg-[#0d9488]" },
        { label: "5-8", spreadIndex: 2, tintClass: "bg-[#14b8a6]" },
        { label: "9-10", spreadIndex: 4, tintClass: "bg-[#0f766e]" },
      ]
}

export function chunkIntoSpreads<T>(items: T[]): [T, T | null][] {
  const spreads: [T, T | null][] = []
  for (let i = 0; i < items.length; i += 2) {
    spreads.push([items[i], items[i + 1] ?? null])
  }
  return spreads
}
