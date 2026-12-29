import { LearningPath } from "./path-theme"

export type QuizLevelStatus = "selesai" | "berjalan" | "belum_dibuka" | "terkunci"

export type QuizIconKey =
  | "salam"
  | "keluarga"
  | "angka"
  | "warna"
  | "makanan"
  | "hewan"
  | "aktivitas"
  | "profesi"
  | "tempat"
  | "emosi"

export interface QuizPathNodeLayout {
  /** Posisi titik lingkaran nomor pada kanvas virtual 840 x 1860 */
  nodeX: number
  nodeY: number
  /** Posisi tengah kartu polaroid pada kanvas virtual 840 x 1860 */
  cardX: number
  cardY: number
  /** Jalur garis titik-titik SVG (d attribute) dari titik nomor menuju tepi kartu polaroid */
  connectorPath: string
  /** Arah sedikit kemiringan halus kertas polaroid agar terasa alami */
  tiltDeg: number
}

export interface QuizLevelData {
  id: number
  title: string
  shortTopic: string
  status: QuizLevelStatus
  materi: number
  selesai: number
  achievement: string | null
  xp: number
  deskripsi: string
  iconKey: QuizIconKey
  relatedMateriId: number | null
  relatedMateriTitle: string | null
  layout: QuizPathNodeLayout
}

/** Dimensi kanvas virtual Learning Path panel kanan (rasio 840 : 1860) */
export const QUIZ_CANVAS_WIDTH = 840
export const QUIZ_CANVAS_HEIGHT = 1860

/**
 * Jalur utama Learning Path 10 level (mengalir acak secara organis
 * namun tetap rapi menurun dari Level 1 sampai Level 10).
 */
export const QUIZ_ROUTE_SPINE_PATH = [
  "M 316 86",
  "L 474 86",
  "Q 498 86 512 106",
  "L 536 146",
  "Q 548 166 548 190",
  "L 548 256",
  "Q 548 280 532 296",
  "L 502 328",
  "Q 486 344 486 368",
  "L 486 482",
  "Q 486 506 466 518",
  "L 386 552",
  "Q 366 562 366 586",
  "L 366 668",
  "Q 366 692 350 708",
  "L 308 742",
  "Q 292 756 292 780",
  "L 292 856",
  "Q 292 878 316 882",
  "L 494 898",
  "Q 518 902 518 926",
  "L 518 1020",
  "Q 518 1044 532 1064",
  "L 544 1086",
  "Q 554 1106 554 1130",
  "L 554 1228",
  "Q 554 1252 532 1260",
  "L 410 1288",
  "Q 388 1296 388 1320",
  "L 388 1404",
  "Q 388 1428 408 1442",
  "L 476 1476",
  "Q 496 1488 496 1512",
  "L 496 1602",
  "Q 496 1626 476 1638",
  "L 382 1668",
  "Q 362 1676 362 1700",
  "L 362 1806",
].join(" ")

/** Segmen jalur yang sudah ditempuh (Level 1 menuju Level 2 aktif) */
export const QUIZ_ROUTE_COMPLETED_PATH = [
  "M 316 86",
  "L 474 86",
  "Q 498 86 512 106",
  "L 536 146",
  "Q 548 166 548 190",
  "L 548 214",
].join(" ")

/** Posisi 10 titik node & 10 kartu Polaroid pada kanvas kanan 840 x 1860 (bebas tabrakan) */
const NODE_LAYOUTS: Record<number, QuizPathNodeLayout> = {
  1: {
    nodeX: 316,
    nodeY: 86,
    cardX: 122,
    cardY: 224,
    connectorPath: "M 290 86 L 122 86 L 122 117",
    tiltDeg: -1.4,
  },
  2: {
    nodeX: 548,
    nodeY: 214,
    cardX: 720,
    cardY: 174,
    connectorPath: "M 548 188 L 548 174 L 638 174",
    tiltDeg: 1.4,
  },
  3: {
    nodeX: 486,
    nodeY: 434,
    cardX: 712,
    cardY: 452,
    connectorPath: "M 512 434 L 630 434",
    tiltDeg: -1.1,
  },
  4: {
    nodeX: 366,
    nodeY: 608,
    cardX: 134,
    cardY: 608,
    connectorPath: "M 340 608 L 216 608",
    tiltDeg: 1.3,
  },
  5: {
    nodeX: 292,
    nodeY: 824,
    cardX: 118,
    cardY: 886,
    connectorPath: "M 266 824 L 200 824",
    tiltDeg: -1.4,
  },
  6: {
    nodeX: 518,
    nodeY: 962,
    cardX: 716,
    cardY: 940,
    connectorPath: "M 544 962 L 634 962",
    tiltDeg: 1.2,
  },
  7: {
    nodeX: 554,
    nodeY: 1184,
    cardX: 722,
    cardY: 1224,
    connectorPath: "M 580 1184 L 640 1184",
    tiltDeg: -1.2,
  },
  8: {
    nodeX: 388,
    nodeY: 1348,
    cardX: 138,
    cardY: 1326,
    connectorPath: "M 362 1348 L 220 1348",
    tiltDeg: 1.3,
  },
  9: {
    nodeX: 496,
    nodeY: 1552,
    cardX: 714,
    cardY: 1552,
    connectorPath: "M 522 1552 L 632 1552",
    tiltDeg: -1.3,
  },
  10: {
    nodeX: 362,
    nodeY: 1732,
    cardX: 132,
    cardY: 1708,
    connectorPath: "M 336 1732 L 214 1732",
    tiltDeg: 1.2,
  },
}

export function getQuizPathLevels(path: LearningPath): QuizLevelData[] {
  const isSibi = path === "SIBI"

  return [
    {
      id: 1,
      title: "Salam & Perkenalan",
      shortTopic: "Salam",
      status: "selesai",
      materi: 6,
      selesai: 6,
      achievement: "Pemberi Salam",
      xp: 50,
      deskripsi: isSibi
        ? "Pelajari cara menyapa, memperkenalkan diri, dan berpamitan menggunakan bahasa isyarat SIBI."
        : "Pelajari cara menyapa, memperkenalkan diri, dan berpamitan menggunakan bahasa isyarat BISINDO.",
      iconKey: "salam",
      relatedMateriId: 1,
      relatedMateriTitle: "Salam & Perkenalan",
      layout: NODE_LAYOUTS[1],
    },
    {
      id: 2,
      title: "Anggota Keluarga",
      shortTopic: "Keluarga",
      status: "berjalan",
      materi: 8,
      selesai: 3,
      achievement: "Keluarga Bahagia",
      xp: 60,
      deskripsi:
        "Kenali isyarat untuk anggota keluarga seperti ayah, ibu, kakak, adik, dan kerabat lainnya.",
      iconKey: "keluarga",
      relatedMateriId: 2,
      relatedMateriTitle: "Anggota Keluarga",
      layout: NODE_LAYOUTS[2],
    },
    {
      id: 3,
      title: "Angka 1-20",
      shortTopic: "Angka",
      status: "belum_dibuka",
      materi: 10,
      selesai: 0,
      achievement: "Ahli Angka",
      xp: 70,
      deskripsi:
        "Kuasai isyarat angka 1 hingga 20 yang sering digunakan dalam kehidupan sehari-hari.",
      iconKey: "angka",
      relatedMateriId: 3,
      relatedMateriTitle: "Angka & Hitungan",
      layout: NODE_LAYOUTS[3],
    },
    {
      id: 4,
      title: "Warna & Bentuk",
      shortTopic: "Warna",
      status: "terkunci",
      materi: 7,
      selesai: 0,
      achievement: "Seniman Isyarat",
      xp: 60,
      deskripsi:
        "Pelajari isyarat untuk berbagai warna dan bentuk geometri dasar.",
      iconKey: "warna",
      relatedMateriId: null,
      relatedMateriTitle: null,
      layout: NODE_LAYOUTS[4],
    },
    {
      id: 5,
      title: "Makanan & Minuman",
      shortTopic: "Makanan",
      status: "terkunci",
      materi: 9,
      selesai: 0,
      achievement: "Koki Isyarat",
      xp: 70,
      deskripsi:
        "Eksplorasi isyarat untuk makanan dan minuman yang umum dikonsumsi sehari-hari.",
      iconKey: "makanan",
      relatedMateriId: 4,
      relatedMateriTitle: "Makanan & Sehari-hari",
      layout: NODE_LAYOUTS[5],
    },
    {
      id: 6,
      title: "Hewan Peliharaan",
      shortTopic: "Hewan",
      status: "terkunci",
      materi: 8,
      selesai: 0,
      achievement: "Pecinta Hewan",
      xp: 65,
      deskripsi:
        "Kenali isyarat untuk berbagai hewan peliharaan dan hewan yang sering dijumpai.",
      iconKey: "hewan",
      relatedMateriId: null,
      relatedMateriTitle: null,
      layout: NODE_LAYOUTS[6],
    },
    {
      id: 7,
      title: "Aktivitas Sehari-hari",
      shortTopic: "Aktivitas",
      status: "terkunci",
      materi: 10,
      selesai: 0,
      achievement: "Aktif Berisyarat",
      xp: 80,
      deskripsi:
        "Pelajari isyarat untuk kegiatan rutin seperti makan, tidur, mandi, dan bekerja.",
      iconKey: "aktivitas",
      relatedMateriId: 6,
      relatedMateriTitle: "Lingkungan & Aktivitas",
      layout: NODE_LAYOUTS[7],
    },
    {
      id: 8,
      title: "Profesi & Pekerjaan",
      shortTopic: "Profesi",
      status: "terkunci",
      materi: 9,
      selesai: 0,
      achievement: "Profesional Isyarat",
      xp: 75,
      deskripsi:
        "Kenali isyarat untuk berbagai profesi dan jenis pekerjaan.",
      iconKey: "profesi",
      relatedMateriId: null,
      relatedMateriTitle: null,
      layout: NODE_LAYOUTS[8],
    },
    {
      id: 9,
      title: "Tempat & Lokasi",
      shortTopic: "Tempat",
      status: "terkunci",
      materi: 8,
      selesai: 0,
      achievement: "Penjelajah Isyarat",
      xp: 70,
      deskripsi:
        "Pelajari isyarat untuk tempat-tempat umum seperti sekolah, rumah sakit, dan pasar.",
      iconKey: "tempat",
      relatedMateriId: 6,
      relatedMateriTitle: "Lingkungan & Aktivitas",
      layout: NODE_LAYOUTS[9],
    },
    {
      id: 10,
      title: "Perasaan & Emosi",
      shortTopic: "Emosi",
      status: "terkunci",
      materi: 7,
      selesai: 0,
      achievement: "Ekspresi Jiwa",
      xp: 65,
      deskripsi:
        "Ungkapkan perasaan dan emosi seperti senang, sedih, marah, dan takut melalui isyarat.",
      iconKey: "emosi",
      relatedMateriId: 5,
      relatedMateriTitle: "Emosi & Ekspresi",
      layout: NODE_LAYOUTS[10],
    },
  ]
}
