# Task 2 — Audit Hi-Fi Prototype & Panduan Setup Alat Ukur Testing

**Tanggal Audit:** 30 Desember 2026  
**File Figma:** [`inilah-duo-trio`](https://www.figma.com/design/UUYdbC9eMXpA9WE6QEAJFR/inilah-duo-trio) (`fileKey: UUYdbC9eMXpA9WE6QEAJFR`)  
**Page Diaudit:** `Style Guide` (`47:503`) dan `Surface — Ketua Prodi (K01–K05)` (`72:503`)  
**Kegunaan:** Verifikasi kesiapan prototype sebelum user testing, referensi **Laporan Poin 3**, dan panduan konfigurasi **Maze** (untuk menangkap *time success*, *error rates*, *heatmap prototype*, dan *SUS/SEQ*).

---

## 1. Hasil Audit Live Figma (Terverifikasi 30 Des 2026)

### A. Style Guide & Reusable Components (Page `47:503`) — **SIAP 100%**
- **Frames:**
  - `54:545` — `WU Surface — Style Guide` (`1440×1601`)
  - `57:582` — `WU Surface — Reusable Components` (`1757×3786`)
- **Inventaris Komponen:**
  - **11 Component Sets:** `Button`, `Status Pill` (7 varian: `Aktif`, `Published`, `Berakhir`, `Draft`, `Belum Ada MoU`, `Belum Digunakan`, `Perlu Tindak Lanjut`), `Text Field`, `Checkbox`, `Tab Item`, `Cross-Link`, `Sidebar Nav Item`, `Alert Banner`, `Partner Selection Card`, `Sidebar / Ketua Prodi`, `Sidebar / Kepala Lembaga`.
  - **23 Standalone Components** (ikon Lucide 24px stroke 1.5 & komponen komposit).
- **Design Tokens (Variables):** **4 koleksi** / **151 variabel** (`WU Skeleton Tokens` 25, `WU Surface Primitives` 47, `WU Surface Semantic` 55, `WU Surface Typography` 24; font `Poppins`).
- **Dokumentasi Lokal:** Selaras dengan `design_system_dashboard_dosen.md`.

### B. Interactive Prototype — `Surface — Ketua Prodi (K01–K05)` (Page `72:503`) — **SIAP & SUDAH DIBERSIHKAN**
- **Total Layar:** **22 frame `1440px`** (mencakup 18 layar jalur `K01–K04` + 4 layar `K05` untuk kelengkapan sidebar).
- **Total Interaksi Aktif:** **316 reaksi `ON_CLICK`** + **33 node animasi keyframe** (`0` broken destination IDs).
- **Flow Starting Point:** **1 flow tunggal bersih** → `K01–K03 · Ketua Prodi Flow` pada `73:503` (`K01.1 — Daftar MoU Universitas (Surface)`).

### C. Perbaikan Pra-Testing yang Ditemukan & Diselesaikan (30 Des 2026)
Audit *dry-run* terhadap seluruh node dan reaksi di page `72:503` menemukan **5 bug pra-testing** yang sudah langsung diperbaiki di Figma dan disinkronkan ke PNG lokal:

| # | Temuan Audit | Perbaikan yang Diterapkan | Node Terdampak |
| :---: | :--- | :--- | :--- |
| 1 | Terdapat **3 Flow Starting Point duplikat** dengan nama sama (`73:503`, `83:2103`, `83:2266`) yang berisiko membingungkan import Maze & Present mode. | Dibersihkan menjadi **1 Flow Starting Point tunggal** pada `73:503` (`K01.1`). | `72:503` |
| 2 | Klik `Lihat Detail` pada baris MoU berstatus **Berakhir** (`Technical University of Munich` di `K01.1` & `Seoul National University` di `K01.1-p2`) masih mengarah ke `K01.2` (Aktif). | Diarahkan ke `83:1664` (`K01.2b — Side Drawer Detail MoU Berakhir`). | `73:687`, `83:2318` |
| 3 | Status Pill di dalam drawer `K01.2b` (`Detail Dokumen MoU Berakhir`) masih menampilkan varian **`Aktif`**. | Diubah ke varian **`Berakhir`** (terverifikasi visual, tanpa overflow). | `83:1801` |
| 4 | Pada `K02.2b` (`Detail Kegiatan Tanpa MoU` — *International Seminar on Sustainable Business*, Prodi Manajemen): Status Pill menampilkan **`Aktif`** dan tag Bidang Kerja Sama masih `Teknologi Informasi` / `Teknik`. | Status Pill diubah ke **`Belum Ada MoU`**; 4 tag bidang diperbarui ke **`Bisnis dan Manajemen`** & **`Sosial dan Humaniora`** sesuai taksonomi SRS (terverifikasi visual, tanpa clipping). | `83:1940`, `83:1922`, `83:1924`, `83:1964`, `83:1966` |
| 5 | Teks child `Lihat Daftar MoU` di `K02.2b` memiliki reaksi konflik ke `73:721` (`K01.2`), menimpa parent Box yang mengarah ke `73:503` (`K01.1`). | Reaksi konflik pada child text dihapus agar tombol mengarah bersih ke `K01.1` (`73:503`). | `83:1948` |
| 6 | Ekspor PNG lokal perlu diselaraskan dengan layar hasil perbaikan. | 2 PNG di-export ulang pada skala 1x (`1440px`): `exports/surface/06_K01.2b_Drawer_MoU_Berakhir.png` & `exports/surface/12_K02.2b_Detail_Kegiatan_Tanpa_MoU.png`. | Lokal `exports/surface/` |

---

## 2. Peta Rute Interaktif Prototype `K01–K03` (Acuan Moderator & Expected Path Maze)

Agar moderator dan pengaturan *Expected Path* di Maze selaras 100% dengan perilaku klik di Figma:

### Jalur K01 — Daftar MoU Universitas
- **Start:** `73:503` (`K01.1 — Daftar MoU Universitas`)
  - Klik dropdown `Semua Negara` / `Semua Ruang Lingkup` / `Semua Status` → **`74:1356` (`K01.1b — Filter Aktif: Singapura, Pertukaran Mahasiswa & Riset, Aktif`)** → 1 hasil: *Nanyang Technological University*.
  - Klik `Search Input ("Cari berdasarkan Nama Partner...")` → **`83:2103` (`K01.1c — Hasil Kosong`)** → tombol `Reset Filter & Tampilkan Semua MoU` kembali ke `73:503`.
  - Klik `Lihat Detail` pada baris `Aktif` (NTU, Kyoto, UM, Melbourne) atau baris di `K01.1b` → **`73:721` (`K01.2 — Side Drawer Detail MoU Aktif`, NTU)**.
  - Klik `Lihat Detail` pada baris `Berakhir` (*Technical University of Munich*) → **`83:1664` (`K01.2b — Side Drawer Detail MoU Berakhir`, TUM)**.
  - Di dalam `K01.2` / `K01.2b`: klik `×` atau area *backdrop* gelap → kembali ke `73:503`; klik `Lihat Profil Partner` → `83:1282` (`K04.1`); klik baris kegiatan di tabel riwayat → `74:742` (`K02.2`) / `83:1879` (`K02.2b`).
  - Paginasi (`2`–`5` / `Berikutnya`) → `83:2266` (`K01.1-p2 — Halaman 2`).

### Jalur K02 — Referensi Kegiatan Kerja Sama
- **Akses:** Klik menu sidebar `Kegiatan Kerja Sama` → **`73:930` (`K02.1 — Referensi Kegiatan Kerja Sama`)**
  - Klik `Semua Periode` → **`83:2587` (`K02.1c — Popover Periode`)** → pilih `2025/2026` → **`74:1506` (`K02.1b — Filter Aktif: Singapura + 2025/2026`)**.
  - Klik `Search Input` / `Semua Prodi` / `Semua Negara` / `Semua Jenis` → langsung ke **`74:1506` (`K02.1b`)**.
  - Klik `Lihat Detail` pada *Summer Course on AI 2026*, *Joint Research on Smart Campus IoT*, atau *Guest Lecture* (atau baris di `K02.1b`) → **`74:742` (`K02.2 — Detail Kegiatan Dengan MoU`, NTU — `MoU No. WU/NTU/2023/01`)**.
  - Klik `Lihat Detail` pada *International Seminar on Sustainable Business* atau *Inbound Lecturer Exchange* → **`83:1879` (`K02.2b — Detail Kegiatan Tanpa MoU`, University of Melbourne — `Dilaksanakan Tanpa MoU`)**.
  - Di dalam `K02.2` / `K02.2b`: klik `Kembali ke Daftar Kegiatan` → `73:930`; klik `Lihat Detail MoU` → `73:721` (atau `Lihat Daftar MoU` → `73:503`); klik `Lihat Profil & Rekam Jejak Partner` → `83:1282` (`K04.1`).

### Jalur K03 — Eksplorasi & Komparasi Partner
- **Akses:** Klik menu sidebar `Eksplorasi Partner` → **`74:1654` (`K03.1a — Eksplorasi Partner Default`)**
  - Klik dropdown `Semua Bidang` / `Semua Jenis Kegiatan` / `Semua Negara` atau centang checkbox `Bandingkan` → **`74:889` (`K03.1b — 3/4 Terpilih + Floating Comparison Tray`: NTU, Kyoto Univ, TU Munich)**.
  - Klik dropdown `Semua Status MoU` → **`83:2754` (`K03.1c — Filter Belum Ada MoU`)**.
  - Di `K03.1b`, klik tombol **`Bandingkan Partner`** pada *Floating Comparison Tray* → **`74:1172` (`K03.2a — Matriks Perbandingan 3 Partner`)**.
  - Di `K03.2a`, klik **`+ Tambah Partner`** → **`74:1885` (`K03.2b — Matriks Perbandingan 4 Partner Maks.`: +Universiti Malaya)**.
  - Di `K03.2a` / `K03.2b`: klik `×` menghapus partner; klik `Kembali ke Hasil Pencarian` → `74:889`; klik **`Lihat Rekam Jejak`** → **`83:1282` (`K04.1 — Profil & Rekam Jejak Partner`)**.

---

## 3. Panduan Setup Alat Ukur Testing (Maze + Screen/Webcam Recorder)

Panduan UCP 3 mewajibkan 4 metrik kuantitatif (**time success**, **error rates**, **heatmap prototype**, **SUS/SEQ**) serta **video seluruh sesi + wajah tester**. Kombinasi paling rapi dan minim kerja manual adalah **Figma Prototype + Maze (Free Plan) + OBS Studio / Zoom**.

### Langkah 1 — Salin Link Figma Prototype (Akses Publik)
1. Buka file Figma `inilah-duo-trio` → pindah ke page **`Surface — Ketua Prodi (K01–K05)`**.
2. Klik tombol **Play (Present)** pada Flow `K01–K03 · Ketua Prodi Flow` (mulai di `K01.1`).
3. Di jendela Present, klik **Share prototype** → ubah akses menjadi **Anyone with the link → can view** → klik **Copy link**.
4. Catat link tersebut ke bagian header `ucp3_hifi_prototype.md` dan simpan untuk Lampiran Laporan.

### Langkah 2 — Konfigurasi Study di Maze (Untuk Heatmap, Time Success, Error Rate, & SEQ/SUS)
*Catatan: Maze Free tier memungkinkan 1 active study — cukup untuk menjalankan seluruh 3 task + kuesioner dalam 1 link yang sama untuk ketiga dosen/instruktur!*

1. Daftar/login di [maze.co](https://maze.co) → klik **Create new maze** → pilih **Start from scratch**.
2. Beri judul: `UCP 3 User Testing — Sistem Internasionalisasi WU (UX1 K01–K03)`.
3. Tambahkan blok berurutan berikut:
   - **Blok 1 — Welcome Screen:** Sapaan singkat & instruksi *Think-Aloud* (salin dari `03_prosedur_skenario_dan_instrumen_testing.md`).
   - **Blok 2 — Prototype Test (Mission 1 — K01):**
     - Paste link Figma Prototype → pilih device **Desktop / Scale down to fit width** (`1440px`).
     - Start Screen: `K01.1 — Daftar MoU Universitas (Surface)`.
     - Expected Path 1 (Utama): `K01.1` → `K01.1b` → `K01.2`.
     - Expected Path 2 (Alternatif valid jika langsung klik baris tanpa filter dulu): `K01.1` → `K01.2`.
   - **Blok 3 — Opinion Scale (SEQ Task 1):** Skala `1` (*Sangat Sulit*) – `7` (*Sangat Mudah*).
   - **Blok 4 — Prototype Test (Mission 2 — K02):**
     - Start Screen: `K01.1` *(agar ikut menguji asumsi A0 perpindahan menu sidebar)* — atau `K02.1` jika ingin isolasi waktu K02.
     - Expected Path 1 (Filter Periode via Popover): `K01.1` → `K02.1` → `K02.1c` → `K02.1b` → `K02.2`.
     - Expected Path 2 (Filter Negara/Langsung): `K01.1` → `K02.1` → `K02.1b` → `K02.2`.
   - **Blok 5 — Opinion Scale (SEQ Task 2):** Skala `1` – `7`.
   - **Blok 6 — Prototype Test (Mission 3 — K03):**
     - Start Screen: `K02.2` atau `K03.1a` *(disarankan start `K02.2` agar menguji perpindahan sidebar ke `Eksplorasi Partner`)*.
     - Expected Path: `(K02.2 →) K03.1a` → `K03.1b` → `K03.2a` → `K03.2b` → `K04.1`.
   - **Blok 7 — Opinion Scale (SEQ Task 3):** Skala `1` – `7`.
   - **Blok 8 — 10 Pertanyaan SUS (Opinion Scale `1`–`5`):** Masukkan 10 butir SUS dari dokumen Task 3 *(atau pakai Google Form terpisah jika Maze Free membatasi jumlah blok — cek batas blok saat setup)*.
4. **WAJIB Dry-Run:** Klik **Preview** dan jalankan sendiri 1x penuh sebelum dikirim/dipakai ke dosen (jangan klik *Share live link* untuk dry-run agar data uji tidak mengotori statistik!).
5. Setelah 3 sesi selesai, dari dashboard **Maze Results** Anda otomatis memperoleh:
   - **Direct/Indirect Success Rate & Average Duration (Time Success)** per mission,
   - **Misclick Rate (Error Rate)** per screen & mission,
   - **Click Heatmap** PNG siap screenshot untuk Laporan Poin 5,
   - **Rekap skor SEQ** (dan SUS).

### Langkah 3 — Setup Rekaman Video & Foto Dokumentasi
- **Jika testing tatap muka (di ruang dosen / kampus):**
  - Gunakan **OBS Studio** (Display Capture + Video Capture Device webcam laptop menghadap tester agar wajah tester + layar prototype terekam 1 frame) atau buka **Zoom / Google Meet solo meeting** lalu *Share Screen + Record* (kamera menghadap tester).
  - Gunakan HP untuk memotret **UX Designer bersama Tester** (format akhir `.png`: `User Testing [Angka]_Nama User.png`).
- **Jika testing online (Zoom / Google Meet):**
  - Minta tester **menyalakan kamera** dan **Share Screen** saat membuka link Maze/Figma.
  - Rekam sesi penuh termasuk sesi wawancara & pengisian kuesioner (`.mp4`), dan ambil screenshot/foto saat kamera Anda & tester sama-sama tampil jelas untuk dokumentasi foto.

---

## 4. Checklist Kesiapan Pra-Sesi (Centang Sebelum Sesi Pertama)
- [x] Style Guide & Reusable Components terverifikasi (`47:503`).
- [x] 5 bug pra-testing di page `72:503` sudah diperbaiki & 2 PNG diekspor ulang.
- [x] Hanya ada 1 Flow Starting Point (`73:503`).
- [ ] Link Figma Prototype sudah disetel **Anyone with the link can view**.
- [ ] Maze study sudah dibuat, *Expected Path* terpasang, dan lulus 1x *Preview dry-run*.
- [ ] OBS / Zoom recording sudah dites (audio jelas + wajah & layar terekam).
