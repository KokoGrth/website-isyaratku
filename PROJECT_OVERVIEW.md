# Project Overview — IsyaratKu

Dokumentasi ringkas ini disusun **secara faktual berdasarkan kondisi kode yang benar-benar ada saat ini** di repositori `website-isyaratku` (`frontend/` dan `backend/`). Tidak ada fitur terencana atau asumsi yang ditambahkan di luar implementasi aktual.

---

## 1. Ringkasan Proyek

- **Nama Aplikasi:** **IsyaratKu** (`aplikasi-belajar-isyarat` pada `frontend/package.json`; metadata HTML: *"IsyaratKu: Belajar Bahasa Isyarat Indonesia"*; label versi UI: `IsyaratKu v1.0`).
- **Tujuan Utama:** Platform pembelajaran bahasa isyarat Indonesia berbasis web yang memisahkan materi ke dalam dua jalur kurikulum, yaitu:
  - **SIBI (Sistem Isyarat Bahasa Indonesia):** difokuskan pada bahasa isyarat baku sesuai kaidah bahasa Indonesia formal dan kebutuhan pendidikan/sekolah (tema warna **Teal**).
  - **BISINDO (Bahasa Isyarat Indonesia):** difokuskan pada bahasa isyarat alami komunitas Tuli untuk percakapan sehari-hari yang ekspresif (tema warna **Biru**).
- **Target Pengguna (tercermin pada teks UI):**
  - Pelajar umum dan pemula yang baru mulai mengenal bahasa isyarat (nama profil default di kode: `"Teman Dengar"`).
  - Pelajar/siswa pada konteks pendidikan formal (jalur SIBI).
  - Pengguna yang ingin berkomunikasi sehari-hari dengan komunitas Tuli (jalur BISINDO).

---

## 2. Tech Stack & Library

Proyek dibagi menjadi dua direktori utama: `frontend/` (aktif dibangun) dan `backend/` (masih berupa starter boilerplate).

### Front-End (`frontend/`)
| Kategori | Teknologi / Library | Versi (`package.json`) | Keterangan Implementasi |
| :--- | :--- | :--- | :--- |
| Framework | Next.js (App Router) | `16.2.7` | Routing berbasis folder di `frontend/app/`, `next.config.ts` default |
| UI & Bahasa | React, React DOM, TypeScript | `19.2.4`, `^5` | Mayoritas halaman menggunakan `"use client"` |
| Styling | Tailwind CSS v4 + `@tailwindcss/postcss` | `^4` | Konfigurasi token di `app/globals.css` + stylesheet khusus halaman |
| Komponen UI | `shadcn` (`base-nova`) + `@base-ui/react` | `^4.24.1`, `^1.9.0` | 15 komponen di `components/ui/` (`alert-dialog`, `avatar`, `badge`, `button`, `card`, `empty`, `popover`, `progress`, `scroll-area`, `separator`, `sheet`, `tabs`, `toggle`, `toggle-group`, `tooltip`) |
| Utilitas CSS | `class-variance-authority`, `cn`, `tw-animate-css` | `^0.7.1`, `^0.5.2`, `^1.4.0` | Styling varian komponen & utilitas animasi |
| Ikon | `@tabler/icons-react`, `lucide-react` | `^3.44.0`, `^1.91.0` | Tabler untuk UI utama; Lucide dipakai internal oleh komponen `shadcn/ui` |
| Tipografi | `next/font/google` | Built-in Next.js | `Plus Jakarta Sans` (utama) dan `Geist Mono` |
| Animasi & Visual | CSS Keyframes, CSS 3D Transforms, Inline SVG, HTML5 `<video>` | Native CSS/HTML | **Tidak** memakai library animasi/3D/chart eksternal (tanpa Framer Motion, GSAP, Three.js, Recharts, maupun library Computer Vision seperti MediaPipe/TensorFlow.js) |
| Linting | ESLint + `eslint-config-next` | `^9`, `16.2.7` | Konfigurasi standar Next.js |

### Back-End (`backend/`) — *Status: Boilerplate Starter*
| Kategori | Teknologi / Library | Versi (`package.json`) | Keterangan Implementasi |
| :--- | :--- | :--- | :--- |
| Framework & Bahasa | NestJS (`@nestjs/core`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/config`), TypeScript, RxJS | `^12.0.1`, `^6.0.2`, `^7.8.1` | Listen di port `process.env.PORT ?? 3001`, belum mengaktifkan CORS |
| ORM & Database | Prisma + `@prisma/client` + `@prisma/adapter-pg` + `pg` | `^7.10.1`, `^8.23.1` | Datasource `postgresql`, baru memiliki model template `User` & `Post` |
| Testing & Tooling | Vitest, Supertest, Oxlint, Prettier | `^4.1.2`, `^7.0.0`, `^1.58.0`, `^3.4.2` | Pengaturan starter proyek |

---

## 3. Struktur Halaman & Navigasi

### A. Halaman Publik & Pra-Pembelajaran
| Route | File | Fungsi Utama |
| :--- | :--- | :--- |
| `/` | `app/page.tsx` | Melakukan redirect langsung ke `/homepage`. |
| `/homepage` | `app/homepage/page.tsx` | Landing page utama: navbar 3-zona, hero dengan latar dot-grid + cursor spotlight, 3D coverflow carousel 5 kartu fitur, seksi *Program Kami* (BISINDO, SIBI, Kamus & Quiz), CTA, dan footer. |
| `/loginpage` | `app/loginpage/page.tsx` | Halaman Sign In & Register dalam satu layar beranimasi *Double Slider* (Sign In bertema Teal/SIBI, Register bertema Biru/BISINDO; mendukung `?mode=register`). |
| `/pilihbahasa` | `app/pilihbahasa/page.tsx` | Pemilih jalur belajar **BISINDO** vs **SIBI** dengan animasi logo tangan 3D berbasis CSS (`HandLogo3D`) 3 tahap (`center` → `sibi` / `bisindo`), ringkasan perbedaan jalur, dan tombol masuk ke beranda jalur. |

### B. Halaman Jalur Pembelajaran (`/SIBI/*` dan `/BISINDO/*`)
Seluruh route di bawah `/SIBI/*` dan `/BISINDO/*` dibungkus oleh shell terpadu `LearningShell.tsx` yang menyediakan:
- **Top Bar:** logo IsyaratKu sesuai tema jalur, tombol tukar jalur cepat (`SIBI ↔ BISINDO`) yang menjaga sub-halaman aktif, indikator streak, popover notifikasi, dan pintasan profil.
- **Left Floating Sidebar Dock (desktop):** navigasi vertikal 7 menu utama.
- **Bottom Floating Low Bar (desktop):** bar navigasi horizontal 7 menu (`Beranda`, `Materi`, `Kamus`, `Alfabet`, `Quiz`, `Pencapaian`, `Profil`).
- **Mobile Drawer (`Sheet`):** menu responsif untuk layar kecil.
- **Latar Interaktif:** pola dot-grid radial-fade dengan ambient glow & interactive cursor spotlight mengikuti tema jalur (Teal untuk SIBI, Biru untuk BISINDO).

| Route (berlaku untuk `/SIBI` & `/BISINDO`) | Fungsi Utama |
| :--- | :--- |
| `/{jalur}/beranda` | Dashboard utama (`BerandaView.tsx`): carousel banner 3 slide, 3 kartu *Lanjut Belajar*, 3 kartu *Learning Progress*, kartu *Target Harian* + *Pencapaian Baru*, grafik *Progres Mingguan*, dan kartu *Gesture Hari Ini*. |
| `/{jalur}/materi` | Hub materi 2 tab (`MateriHubView.tsx`): tab **Kategori Materi** (grid 6 modul pembelajaran) dan tab **Lanjut Belajar** (riwayat video yang pernah ditonton dari `localStorage`). |
| `/{jalur}/materi/[modulId]` | Ruang belajar sesi modul (`MateriDetailView.tsx`): pemutar simulasi video interaktif, *Tips Ekspresi*, 4 kartu kosakata per modul, playlist sesi materi, pelacak progres sesi, dan tombol lanjut ke kuis. |
| `/{jalur}/kamus` | Katalog kamus 24 kosakata pada 8 kategori (`Salam`, `Keluarga`, `Sekolah`, `Makanan`, `Hewan`, `Pekerjaan`, `Tempat`, `Emosi`) dengan pencarian, filter kategori, pengurutan, favorit, dan modal pratinjau. |
| `/{jalur}/kamus/[kataID]` | Halaman detail satu kosakata (data tersedia untuk `halo`, `terimakasih`, `maaf`, `senang`; slug lain otomatis fallback ke `halo`), langkah gerakan bernomor, tombol latihan kuis, dan 3 kosakata terkait. |
| `/{jalur}/alfabet` | Modul pembelajaran 26 huruf (`A–Z`) dan 10 angka (`1–10`) dalam 2 mode tampilan (**Grid** + modal detail dan **Flashcard**), plus tombol melayang menuju video kompilasi. |
| `/{jalur}/alfabet/video` | Halaman video panduan kompilasi alfabet & angka dengan daftar timestamp dan tips belajar. |
| `/{jalur}/quiz` | Peta jalur kuis zig-zag 20 level (dibagi 2 halaman: Level 1–10 dan Level 11–20) dengan panel detail level di sisi kanan (*drawer*) dan tombol mulai/ulangi kuis. |
| `/{jalur}/quiz/[quizId]` | Halaman pengerjaan kuis pilihan ganda (A–D) dengan soal berbasis video/gambar, pemeriksaan jawaban langsung + pembahasan, fitur lewati soal, dan layar ringkasan skor akhir. |
| `/{jalur}/pencapaian` | Daftar 9 lencana pencapaian gamifikasi dengan filter status (`Semua`, `Sudah Diraih`, `Dalam Proses`, `Terkunci`), progress bar, dan total XP. |
| `/{jalur}/profil` | Halaman profil pengguna, 4 ringkasan statistik, modal edit profil, panel pengaturan belajar & aksesibilitas, modal konfirmasi ganti jalur `SIBI ↔ BISINDO`, dan tombol keluar ke `/homepage`. |

---

## 4. Fitur Front-End yang Sudah Berjalan

### Alur Pengguna Utama (User Flow)
```text
/ → /homepage → /loginpage (Sign In / Register) → /pilihbahasa (BISINDO / SIBI)
  → /{jalur}/beranda
       ├── /{jalur}/materi ──→ /{jalur}/materi/[modulId] ──→ /{jalur}/quiz/1
       ├── /{jalur}/kamus  ──→ Modal Detail / /{jalur}/kamus/[kataID]
       ├── /{jalur}/alfabet (Grid / Flashcard) ──→ /{jalur}/alfabet/video
       ├── /{jalur}/quiz (Peta 20 Level) ──→ /{jalur}/quiz/[quizId]
       ├── /{jalur}/pencapaian
       └── /{jalur}/profil (Edit Profil / Ganti Jalur / Keluar)
```

### Daftar Fitur Interaktif yang Aktif di Front-End
1. **Landing Page & Interaksi Visual (`/homepage`):**
   - Carousel 3D Coverflow 5 kartu (`InteractiveHeroCarousel`) yang bisa digeser klik/swipe/panah dan langsung menautkan ke halaman fitur terkait.
   - Latar dot-grid + efek cursor spotlight yang mengikuti posisi pointer secara real-time.
2. **Transisi Autentikasi & Pemilih Jalur (`/loginpage`, `/pilihbahasa`):**
   - Switch animasi antara mode Sign In (Teal) dan Register (Biru), toggle tampil/sembunyi password, dan navigasi ke `/pilihbahasa`.
   - Pemilih jalur interaktif 3 posisi dengan animasi ekstrusi 3D CSS (`HandLogo3D`) yang berubah warna, orientasi, dan posisi ketika memilih SIBI atau BISINDO.
3. **Navigasi Multi-Jalur Terpadu (`LearningShell`):**
   - Pertukaran jalur langsung `SIBI ↔ BISINDO` dari top bar maupun profil yang mempertahankan konteks sub-halaman aktif, disertai animasi transisi halaman (`page-stage-enter`).
   - Popover notifikasi di top bar dan navigasi drawer pada perangkat mobile.
4. **Dashboard Beranda (`BerandaView`):**
   - Hero carousel 3 slide dengan kontrol prev/next, indikator dot, dan auto-rotate.
   - Grafik kurva *Progres Mingguan* (SVG) yang menampilkan tooltip poin interaktif saat diarahkan kursor/diklik per hari.
5. **Modul Materi & Pelacakan Riwayat Video (`MateriHubView` & `MateriDetailView`):**
   - Perpindahan tab *Kategori Materi* dan *Lanjut Belajar*.
   - Pemutar **simulasi video** dengan tombol Play/Pause, scrubbing bar waktu berjalan berbasis interval, pergantian sesi playlist, tombol *Tandai Selesai* yang memperbarui persentase progres sesi secara dinamis, dan dialog konfirmasi (`AlertDialog`) sebelum masuk ke kuis.
   - Riwayat video yang ditonton disimpan ke `localStorage` per jalur dan muncul otomatis di tab *Lanjut Belajar* (termasuk tombol hapus riwayat).
6. **Kamus Kosakata (`kamus` & `kamus/[kataID]`):**
   - Pencarian real-time berdasarkan judul/kategori, filter 8 kategori, pengurutan (`Terbaru`, `A–Z`, `Terkuasai`, `Favorit`), toggle tombol suka (favorit), dan modal detail kosakata beserta tautan ke halaman detail.
7. **Pembelajaran Alfabet & Angka (`alfabet`):**
   - Switch tab *Alfabet (A–Z)* vs *Angka (1–10)* dan switch mode *Grid* (klik kartu membuka modal detail `AlfabetDetail`) vs *Flashcard* (navigasi kartu sebelumnya/berikutnya + indikator nomor).
8. **Kuis Evaluasi Interaktif (`quiz` & `quiz/[quizId]`):**
   - Peta jalur 20 level dengan pergantian halaman Level 1–10 dan 11–20 serta panel detail level.
   - Pengerjaan kuis 10 soal (khusus `quizId = 1`): memilih opsi A–D, validasi jawaban dengan umpan balik hijau/merah & teks pembahasan, tombol lewati soal, replay video, progress bar soal, dan halaman hasil akhir (jumlah benar/salah, persentase skor, status lulus ≥ 70%, tombol ulangi kuis).
9. **Pencapaian & Profil (`pencapaian`, `profil`):**
   - Filter lencana pencapaian berdasarkan status (`Semua`, `Sudah Diraih`, `Dalam Proses`, `Terkunci`).
   - Edit data profil (username, email, bio) lewat modal dan konfirmasi pindah jalur / log out.

---

## 5. Aset Visual & Media

| Jenis Media | Lokasi / Implementasi | Cara Tampil di Antarmuka |
| :--- | :--- | :--- |
| **Gambar Statis Raster (JPG/PNG)** | `frontend/public/` (`/IsyaratKu.png`, `/IsyaratKu biru.png`, `/salam.jpg`, `/familiy.jpg`, `/profilanon1.jpeg`, `/profile1.jpg`, `/images/homepage/*`, `/images/ilustrasi-isyarat-{1..3}.png`, `/images/quiz/huruf-a.jpg`) | Ditampilkan via `next/image` atau `<img>` sebagai logo, avatar, banner hero beranda, thumbnail modul materi, dan gambar soal kuis bertipe `"image"`. |
| **Ilustrasi Vektor 2D (Inline SVG)** | `HomepageIllustrations.tsx`, `BerandaView.tsx` | 5 ilustrasi doodle 2D pada carousel homepage, 2 ilustrasi seksi *Program Kami*, grafik area/kurva *Progres Mingguan*, dan cincin progres *Target Harian*. |
| **Efek 3D CSS (`mask-image`)** | `app/pilihbahasa/HandLogo3D.tsx` | 29 lapisan `<div>` bertumpuk memakai `mask-image: url("/IsyaratKu.png")` dengan transformasi `rotateY`/`rotateX` 3D CSS murni (bukan file model `.glb`/WebGL). |
| **Emoji Unicode** | `alfabet/`, `kamus/`, `profil/` | Digunakan sebagai pengganti visual utama pada 26 kartu huruf A–Z, 10 kartu angka 1–10, 24 kosakata kamus, serta ikon pendukung UI. |
| **Video Lokal (`<video>`)** | `frontend/public/videos/quiz/BolaMantul.mp4` | **Satu-satunya file video nyata di repositori**; digunakan sebagai video placeholder berulang pada 5 soal bertipe `"video"` di `quiz/[quizId]` (`SIBI` & `BISINDO`). |
| **Simulasi Pemutar Video** | `MateriDetailView.tsx` | Tidak memutar file `.mp4`; menggunakan timer JavaScript + progress bar di atas gambar thumbnail modul. |
| **Referensi Video Belum Tersedia** | `SIBI/alfabet/video/page.tsx` (`/videos/SIBI-lengkap.mp4`), `BISINDO/alfabet/video/page.tsx` (`/videos/bisindo-lengkap.mp4`), poster `/thumbnail-video.jpg` | Tag `<video>` sudah dipasang di kode, namun ketiga file media tersebut **belum ada** di `frontend/public/`. |
| **Placeholder Video Statis** | `kamus/[kataID]/page.tsx` | Hanya kotak `<div>` statis bertuliskan *"Video Isyarat: ..."* dengan tombol play tanpa elemen `<video>`. |
| **Audio & GIF** | Tidak tersedia | **Tidak ada** file audio (`.mp3`/`.wav`) maupun animasi `.gif` di proyek. |

---

## 6. Status Data & Batasan Saat Ini

### A. Klasifikasi Penyimpanan Data
1. **Persisten di Browser (`localStorage`) — *Satu-satunya data persisten*:**
   - Riwayat tontonan materi pada `path-theme.ts` dengan key `isyaratku_watched_videos_SIBI` dan `isyaratku_watched_videos_BISINDO` (ditulis dari `MateriDetailView`, dibaca/dihapus dari tab *Lanjut Belajar* di `MateriHubView`).
2. **Hardcoded / React State Lokal (hilang saat halaman di-refresh):**
   - Seluruh angka dashboard beranda (target harian 65%, streak 7 hari, data grafik mingguan, learning progress, daftar notifikasi).
   - Data 6 modul materi, sesi playlist, daftar kosakata modul, dan status centang selesai sesi di `MateriDetailView`.
   - Data 24 kosakata kamus (identik antara SIBI dan BISINDO) beserta status favorit (`likedIds`), serta 4 detail slug pada `kamus/[kataID]`.
   - Data 26 huruf A–Z dan 10 angka 1–10 pada `alfabet`.
   - Data 20 level peta kuis (hanya Level 1 `selesai`, Level 2 `berjalan`, Level 3 `belum_dibuka`, Level 4–20 `terkunci`) dan 10 soal kuis pada `quizId = 1` (identik antara SIBI dan BISINDO; soal Level 2 dan Level 3 **belum memiliki data** sehingga membuka `/quiz/2` atau `/quiz/3` menampilkan `"Level tidak ditemukan."`).
   - Hasil skor kuis tidak memengaruhi XP, status pembukaan level berikutnya, streak, ataupun lencana di halaman `/pencapaian`.
   - Data 9 lencana pencapaian, profil pengguna (`Teman Dengar`), dan perubahan dari modal *Edit Profil*.

### B. Fitur/Kontrol yang Masih Bersifat UI-Only (Statis)
- **Autentikasi (`/loginpage`):** Form Sign In dan Register tidak memvalidasi kredensial ke server, tidak membuat session/JWT, dan langsung mengarahkan ke `/pilihbahasa` saat disubmit.
- **Tombol tanpa aksi backend/logika penuh:**
  - Tombol `"Usulkan Kosakata"` di halaman `/kamus`.
  - Daftar timestamp `"Lompat ke Bagian"` dan state `playbackSpeed` di `/alfabet/video` (belum dihubungkan ke `videoRef.currentTime` / `playbackRate`).
  - Tombol ikon volume (`IconVolume`) di halaman `/quiz/[quizId]`.
  - Tombol play placeholder di `/kamus/[kataID]`.
  - Pengaturan di `/profil` (toggle Pengingat Harian, Target Harian, Kecepatan Video, Auto-loop, Dark Mode, dan tombol `"Ubah Foto"`) hanya mengubah state lokal komponen profil tanpa memengaruhi tema atau pemutar video di halaman lain.
- **Inkonsistensi minor styling halaman legacy:** Halaman yang belum ikut diredesign penuh (`alfabet`, `kamus`, `quiz`, `pencapaian`, `profil`) masih memakai gaya kartu lama; beberapa modal di dalamnya (`alfabetdetail.tsx`, `kamusmodal.tsx`, `profil/page.tsx`) masih memakai kelas posisi lama (`fixed top-20 left-64`).

### C. Kesenjangan Back-End, Database & Integrasi
- **Nol integrasi API:** Hasil pemeriksaan seluruh file `.ts`/`.tsx` di `frontend/app` dan `frontend/components` menunjukkan **belum ada satu pun pemanggilan `fetch` atau `axios`** ke server backend.
- **Skema Database Belum Mewakili Domain IsyaratKu:** `backend/prisma/schema.prisma` dan `backend/src/app.controller.ts` saat ini hanya berisi contoh bawaan Prisma/NestJS (`User` & `Post` dengan endpoint `/post/:id`, `/feed`, `/filtered-posts/:searchString`, `POST /post`, `POST /user`, `PUT /publish/:id`, `DELETE /post/:id`).
- **Komponen yang Belum Ada Sama Sekali:**
  - Sistem autentikasi & manajemen akun nyata (hashing password, JWT/session, proteksi route).
  - Database & REST API domain IsyaratKu (kurikulum SIBI/BISINDO, modul, video, kamus, bank soal kuis, penyimpanan progres/XP/streak/pencapaian per pengguna).
  - Manajemen aset video bahasa isyarat asli (saat ini masih placeholder/simulasi) dan penyimpanan objek/media.
  - Fitur pengenalan gerakan tangan otomatis (*Computer Vision* / kamera real-time) — belum ada kode webcam maupun model ML/landmark tangan di repositori.

---

### Ringkasan Singkat Posisi Proyek Saat Ini (Bahan Penentuan Ruang Lingkup Skripsi)
Secara keseluruhan, **IsyaratKu saat ini berada pada tahap prototipe Front-End interaktif (Next.js App Router)** dengan struktur navigasi, desain antarmuka dua jalur (SIBI & BISINDO), serta alur pembelajaran lengkap dari landing page hingga kuis dan pencapaian, **namun belum memiliki integrasi Back-End/Database domain, autentikasi nyata, koleksi video peragaan isyarat asli, maupun deteksi gerakan berbasis kamera**.
