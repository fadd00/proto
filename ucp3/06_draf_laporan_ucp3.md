# LAPORAN UCP 3 — HI-FI PROTOTYPE & USER TESTING
## Sistem Informasi Internasionalisasi Westbridge University (WU)

---

### Identitas Pengumpulan *(Wajib — Aturan Laporan Poin 3)*

| Field | Keterangan |
| :--- | :--- |
| **Nama Kelompok** | Inilah Duo Trio |
| **Nama Proyek SRS** | Sistem Informasi Internasionalisasi Westbridge University (WU) |
| **Nama Anggota** | Andhika Prima Hutama |
| **NIM** | `20230140239` |
| **Role User Tanggung Jawab** | **UX Designer 1** — Ketua Prodi (`K01`, `K02`, `K03`) |
| **Format Identitas Resmi** | `Andhika Prima Hutama (20230140239) – UX Designer 1` |
| **Format Nama File PDF Wajib** | `UCP 3_20230140239_Andhika Prima Hutama.pdf` *(Hanya 1 file PDF di folder `UCP 3`)* |
| **Mata Kuliah** | Prototyping — Program Studi Teknologi Informasi UMY |
| **Tanggal Penyusunan** | Januari 2027 *(Deadline: 4 Januari 2027, 23:59 WIB)* |

---

## 1. Link Video (Video Simulasi & Video User Testing)

> *Seluruh tautan Google Drive / YouTube wajib berakses **Viewer (Pelihat)** atau **Unlisted/Public** agar dapat dibuka dosen tanpa meminta izin akses.*

| Jenis Video | Format Nama File Wajib | Lokasi Folder Drive / Platform | Tautan Video |
| :--- | :--- | :--- | :--- |
| **Video Simulasi Prototype** | `Video Simulasi_UX Designer 1_20230140239_Andhika Prima Hutama.mp4` | `Dokumentasi Testing/UX Designer 1_20230140239_Andhika Prima Hutama/` *(atau YouTube)* | `[ISI LINK VIDEO SIMULASI]` |
| **Video User Testing 1** | `Video User Testing 1_Pak Ghifari.mp4` *(lokal: `testing/testing pak ghifari.mp4`, 7m 55s)* | `Dokumentasi Testing/UX Designer 1_20230140239_Andhika Prima Hutama/` | https://drive.google.com/file/d/1Bjeq4nXa50WmNTrwUHTB0Qc3CaAHwjVb/view |
| **Video User Testing 2** | `Video User Testing 2_Pak Dwijoko.mp4` *(di laptop teman)* | `Dokumentasi Testing/UX Designer 1_20230140239_Andhika Prima Hutama/` | `[ISI LINK VIDEO TESTER 2]` |
| **Video User Testing 3** | `Video User Testing 3_Mas Kiki.mp4` *(di laptop teman)* | `Dokumentasi Testing/UX Designer 1_20230140239_Andhika Prima Hutama/` | `[ISI LINK VIDEO TESTER 3]` |

---

## 2. Asumsi yang Dipilih untuk Diuji

Asumsi di bawah ini diambil langsung dari hasil **UCP 1 (Level Structure)** dan **UCP 2 (Level Skeleton — Prioritas Uji 1 s.d. 6)** untuk seluruh user story tanggung jawab **UX Designer 1 — Ketua Prodi (`K01`, `K02`, `K03`)**:

### 2.1 Ringkasan Pemetaan Asumsi, Alasan Pemilihan, & Value yang Dicapai

| Kode & User Story | Sumber & Prioritas | Asumsi Desain yang Diuji | Alasan Pemilihan Dibanding Asumsi Lain | Value User Story yang Ingin Dicapai | Rencana Perubahan Jika Terbantahkan |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`A0` — Lintas Modul (`K01–K03`)** | UCP 1 (Level Structure) | Pemisahan **3 menu sidebar** berdasarkan 3 *mental model* Ketua Prodi (`Daftar MoU`, `Kegiatan Kerja Sama`, `Eksplorasi Partner`) lebih mudah dipahami dibanding 1 halaman pencarian tunggal (*Omnisearch*). | Keputusan arsitektur paling fundamental; jika pemisahan menu membingungkan dosen, seluruh alur K01–K03 akan terdampak. | Navigasi cepat sesuai tujuan kerja Ketua Prodi tanpa tercampur antar entitas (dokumen MoU, kegiatan, & partner). | Mengelompokkan menu secara hierarkis dengan label kategori jelas atau menyediakan pintasan pencarian terpadu. |
| **`A1` — `K01` (Daftar MoU Universitas & Side Drawer)** | UCP 2 **Prioritas Uji 3 & 6** | (1) Tabel 7 kolom + 1 baris filter + kontras warna pill **`Aktif`** vs **`Berakhir`** sudah jelas tanpa tab pemisah status (`K01.1`). (2) Rincian MoU + tabel riwayat kegiatan & prodi pengguna cukup disajikan dalam **Side Drawer `560px`** agar pengguna dapat mengecek beberapa MoU bergantian tanpa kehilangan posisi scroll/filter (`K01.2`). | Menguji langsung efisiensi pemindaian payung hukum kampus: apakah informasi riwayat pemakaian prodi cukup diakses *on-demand* via drawer atau perlu terlihat langsung di tabel utama. | Ketua Prodi mengetahui status legalitas MoU kampus dan prodi mana saja yang pernah menggunakannya secara cepat untuk menghindari duplikasi pengajuan. | Mengubah tabel drawer menjadi daftar kartu vertikal yang lebih lega, menambah tab pemisah status (`Aktif`/`Berakhir`), atau menambah ringkasan jumlah kegiatan di tabel utama. |
| **`A2` — `K02` (Referensi & Detail Kegiatan Kerja Sama)** | UCP 2 **Prioritas Uji 4 & 5** | (1) 5 kriteria pencarian dalam 1 baris filter horizontal (termasuk 8 jenis baku SRS & *searchable dropdown* periode `YYYY/YYYY`) khusus kegiatan **`Published`** mudah dipindai (`K02.1`). (2) Halaman penuh detail asimetris 2 kolom (**Informasi Utama + Substansi & Hasil** di kiri; **Dasar Hukum MoU / Tanpa MoU + Info Partner** di kanan) nyaman dibaca paralel dan tetap proporsional saat kegiatan dilaksanakan **Tanpa MoU** (`K02.2`). | Aturan bisnis SRS menegaskan bahwa kegiatan kerja sama boleh terlaksana tanpa MoU; tampilan pembeda *Dengan MoU* vs *Tanpa MoU* sangat krusial agar Ketua Prodi tidak salah paham soal syarat legalitas. | Ketua Prodi memperoleh referensi studi kasus, luaran/hasil kegiatan prodi lain, serta kepastian dasar hukum (memakai MoU atau tanpa MoU) sebagai acuan replikasi. | Menyederhanakan detail ke 1 kolom vertikal tunggal atau memisahkan filter Partner menjadi *searchable dropdown* tersendiri. |
| **`A3` — `K03` (Eksplorasi & Matriks Perbandingan Partner → `K04`)** | UCP 2 **Prioritas Uji 1 & 2** | (1) Tampilan awal katalog kartu 2 kolom tanpa tray + kemunculan **Floating Comparison Tray** (*sticky* di bawah) begitu ≥1 partner dicentang mudah disadari (`K03.1`). (2) Matriks perbandingan berdampingan **2–4 partner** pada **6 atribut AC 5** + tombol `+ Tambah Partner` (maks. `4/4`) & `Lihat Rekam Jejak →` (`K04.1`) memadai untuk pengambilan keputusan (`K03.2`). | Merupakan **Prioritas Uji #1 & #2 di UCP 2** karena melibatkan interaksi paling kompleks (seleksi bertahap, *floating tray*, batas 4 kolom, & evaluasi 6 atribut sebelum kontak partner). | Ketua Prodi dapat memfilter dan membandingkan kandidat partner secara objektif berdasarkan rekam jejak nyata sebelum menghubungi pihak mitra. | Memindahkan tombol `Bandingkan Partner` ke bagian atas sejajar filter, menaikkan baris `Status MoU` & `Jumlah Kegiatan` ke atas matriks, atau membatasi 3 kolom. |

---

## 3. Hasil Akhir Hi-Fi Prototype

### 3.1 Spesifikasi Teknologi & Tautan Hi-Fi Prototype
Hi-Fi Prototype dikembangkan hingga mendekati *end product* (dimensi *Interactivity* tinggi) dalam dua artefak yang saling selaras 100%:
1. **Live Interactive Web Prototype (HTML + CSS + JS, di-deploy HTTPS di Cloudflare Workers Static Assets):**
   - **URL Live:** https://westborn.hutamalabs.dev
   - **Rute Ketua Prodi (`K01–K05`):** `/k01` (Daftar MoU + Side Drawer), `/k02` & `/k02-detail` (Referensi & Detail Kegiatan `Published`), `/k03` & `/k03-matrix` (Eksplorasi, Floating Tray, & Matriks 6 Atribut), `/k04` (Profil & Rekam Jejak Partner), `/k05` (Laporan Prodi Saya).
   - **Rute Kepala Lembaga Kerjasama (`LK01–LK06`):** `/lk01` s.d. `/lk06` *(terintegrasi dalam ekosistem prototype kelompok)*.
   - **Repositori Kode Sumber:** https://github.com/fadd00/proto
2. **Figma High-Fidelity Design & Style Guide (`inilah-duo-trio`):**
   - **Link Project Figma:** https://www.figma.com/design/UUYdbC9eMXpA9WE6QEAJFR/inilah-duo-trio
   - **Link Share Figma Prototype (Viewer):** `[ISI LINK FIGMA PROTOTYPE SHARE — VIEWER]`
   - **Rekap 36 Layar Level Surface (Google Docs):** https://docs.google.com/document/d/1VPEbUnhu2V4IlHvXEJENBSAiIyBf6kGXiquoy_Vrxdw/edit

### 3.2 Style Guide & Reusable Components
Disusun pada `design_system_dashboard_dosen.md` dan Figma Page `47:503` (**151 Figma Variables**, **11 Component Sets**, **23 Standalone Components**):
- **Tipografi:** `Poppins` (Regular 400, Medium 500, SemiBold 600, Bold 700) dengan *tabular numbers* untuk tanggal & angka tabel.
- **Palet Warna Akademik:** *Academic Blue* (`Primary-600` `#3676E0`, `Primary-50` `#EBF3FE`), *Academic Teal* (`Secondary-700` `#096961`), *Cool Slate Neutrals* (`#EDEEF0`–`#1E242C`), serta warna semantik status (`Aktif`/`Published` hijau, `Berakhir` abu netral, `Belum Ada MoU` outline putus-putus, `Peringatan` amber).
- **Komponen Reusable Utama:** Persistent Left Sidebar (terpisah & terkelompok), Filter & Search Bar + Active Filter Chips, Status Pills, Taxonomy Tags, Data Table + Pagination Bar, Side Drawer (`560px`, *light-dismiss* & `Esc`), Floating Comparison Tray (*sticky*), dan Comparison Matrix 6 Atribut.

*(Sematkan screenshot Style Guide / Reusable Components di sini saat finalisasi PDF.)*

### 3.3 Screenshot Layar Utama Hi-Fi Prototype (`K01–K04`)
*(Seluruh gambar PNG resolusi `1440px` tersedia lokal di folder `exports/surface/` untuk langsung dimasukkan ke laporan PDF:)*

| Modul | Layar | File Screenshot Sumber (`exports/surface/`) |
| :--- | :--- | :--- |
| **K01** | `K01.1` Daftar MoU Universitas (Default & Filter Aktif) | `01_K01.1_Daftar_MoU.png`, `02_K01.1b_Daftar_MoU_Filter_Aktif.png` |
| **K01** | `K01.2` Side Drawer Detail MoU (Aktif vs Berakhir) | `05_K01.2_Side_Drawer_MoU_Aktif.png`, `06_K01.2b_Side_Drawer_MoU_Berakhir.png` |
| **K02** | `K02.1` Referensi Kegiatan Kerja Sama (`Published` + Popover Periode) | `07_K02.1_Referensi_Kegiatan.png`, `08_K02.1b_Referensi_Kegiatan_Filter.png`, `09_K02.1c_Popover_Periode.png` |
| **K02** | `K02.2` Detail Kegiatan 4 Blok (Dengan MoU vs Tanpa MoU) | `11_K02.2_Detail_Kegiatan_Dengan_MoU.png`, `12_K02.2b_Detail_Kegiatan_Tanpa_MoU.png` |
| **K03** | `K03.1` Eksplorasi Partner & Floating Comparison Tray (3/4) | `13_K03.1a_Eksplorasi_Partner_Default.png`, `14_K03.1b_Eksplorasi_Partner_Tray_3_4.png` |
| **K03** | `K03.2` Matriks Perbandingan Partner (3 vs 4 Partner Maks.) | `16_K03.2a_Matriks_Perbandingan_3_Partner.png`, `17_K03.2b_Matriks_Perbandingan_4_Partner.png` |
| **K04** | `K04.1` Profil & Rekam Jejak Partner (Destinasi lintas-modul) | `18_K04.1_Profil_Partner.png` |

---

## 4. Prosedur User Testing

### 4.1 Metode, Partisipan, & Alat yang Digunakan
- **Metode Pengujian:** *Moderated Usability Testing* dengan protokol ***Think-Aloud*** (partisipan menyuarakan alur pikir & kendala selama menyelesaikan tugas), diikuti *Post-Task Rating* (**SEQ 1–7**), *Post-Test Questionnaire* (**SUS 1–5**), dan wawancara semi-terstruktur. Prosedur dan urutan skenario dijaga **identik** untuk seluruh partisipan.
- **Partisipan / Expert (Minimal 3 Orang):** Dosen / Instruktur Program Studi Teknologi Informasi UMY (sebagai *domain-representative user* untuk peran Ketua Prodi):
  1. **Tester 1:** Pak Ghifari — **Dosen Prodi TI UMY** *(dilaksanakan 31 Desember 2026)*
  2. **Tester 2:** Pak Dwijoko — **Dosen Prodi TI UMY** *(dilaksanakan `[TANGGAL]`)*
  3. **Tester 3:** Mas Kiki — **Instruktur Prodi TI UMY** *(dilaksanakan `[TANGGAL]`)*
- **Alat yang Digunakan:**
  1. **Live Interactive Web Prototype** (`https://westborn.hutamalabs.dev`, multi-page HTML/CSS/JS).
  2. **Microsoft Clarity** (`Project ID: 10175k2zul7`) untuk perekaman otomatis *Click Heatmap*, *Dead Clicks*, dan *Session Replay* pada tiap rute terpisah (`/k01`–`/k04`, `/lk01`–`/lk06`).
  3. **Mini-Tracker JS** (`/testing-hub` & `/evaluasi`) untuk pencatatan koordinat klik, *timestamp* sesi, *dead-click rate*, ekspor CSV/JSON, serta perhitungan otomatis skor **SEQ** & **SUS**.
  4. **OBS Studio** untuk perekaman layar penuh, audio, dan kamera wajah partisipan.
  5. **Kamera Smartphone** untuk foto dokumentasi UX Designer bersama tester.
- **Tujuan Pengujian:**
  1. Memvalidasi asumsi desain `A0`, `A1` (`K01`), `A2` (`K02`), dan `A3` (`K03`).
  2. Mengukur pencapaian *value* melalui metrik kuantitatif (*Time Success*, *Error/Dead-Click Rate*, *Heatmap*, *SEQ*, dan *SUS*).
  3. Mengidentifikasi kendala antarmuka (*usability issues*) sebagai dasar iterasi perbaikan hi-fi prototype.

### 4.2 Skenario dan Tugas (*Task*) yang Diberikan
1. **Task 1 — Menguji `K01` (Daftar MoU & Side Drawer):**
   - *Skenario:* Ketua Prodi merencanakan pertukaran mahasiswa & riset di **Singapura** dan perlu mengecek status MoU kampus beserta prodi mana saja yang pernah menggunakannya.
   - *Tugas:* (a) Saring MoU **Aktif** di **Singapura**; (b) Buka detail **Nanyang Technological University** (`WU/NTU/2023/01`) dan sebutkan 3 kegiatan serta prodi penggunanya; (c) Tutup panel, reset filter, lalu buka 1 MoU berstatus **Berakhir** (*Technical University of Munich*) untuk melihat perbedaannya.
2. **Task 2 — Menguji `K02` (Referensi Kegiatan & Dasar Hukum MoU vs Tanpa MoU):**
   - *Skenario:* Ketua Prodi mencari referensi kegiatan prodi lain pada periode **2025/2026** di **Singapura** untuk mempelajari luaran serta kepastian kewajiban MoU.
   - *Tugas:* (a) Buka menu `Kegiatan Kerja Sama` dan filter **Singapura** + **2025/2026**; (b) Buka detail *Summer Course on Artificial Intelligence 2026* untuk menemukan hasil kegiatan & nomor MoU (`WU/NTU/2023/01`); (c) Kembali ke daftar, reset filter, lalu buka *International Seminar on Sustainable Business* untuk mengecek apakah kegiatan tersebut memakai MoU atau tanpa MoU.
3. **Task 3 — Menguji `K03` → `K04` (Eksplorasi, Floating Tray, Matriks 3→4 Partner, & Rekam Jejak):**
   - *Skenario:* Prodi berencana mengadakan *Student Exchange* bidang **Teknologi Informasi** dan perlu membandingkan 3–4 kandidat partner secara berdampingan sebelum menghubungi mitra terpilih.
   - *Tugas:* (a) Buka `Eksplorasi Partner`, filter **Teknologi Informasi** / **Student Exchange**, lalu pilih 3 kandidat untuk masuk ke `Matriks Perbandingan` via *Floating Tray*; (b) Dari matriks, tambahkan 1 partner lagi hingga batas maksimal (`4/4`); (c) Bandingkan 6 atribut, tentukan partner paling potensial beserta alasannya, lalu klik `Lihat Rekam Jejak` (`K04`) untuk menemukan alamat email kontaknya.

### 4.3 Instrumen Pengukuran Kuantitatif
- **SEQ (*Single Ease Question*, skala 1–7):** Ditanyakan segera setelah setiap task (*1 = Sangat Sulit* s.d. *7 = Sangat Mudah*; benchmark industri ≈ `5,5`).
- **SUS (*System Usability Scale*, 10 pernyataan, skala 1–5):** Ditanyakan di akhir sesi; rumus `Skor SUS = Σ(Ganjil - 1, 5 - Genap) × 2,5` (rentang `0–100`; layak/Good `≥ 68`, Excellent `≥ 80,3`).

---

## 5. Hasil Analisis User Testing & Tindak Lanjut

### 5.1 Data Kuantitatif (Time Success, Error Rate, SEQ, & SUS)

| Metrik | Tester 1 — **Pak Ghifari** *(Dosen TI UMY, 31 Des 2026)* | Tester 2 — **Pak Dwijoko** *(Dosen TI UMY)* | Tester 3 — **Mas Kiki** *(Instruktur TI UMY)* | Rata-Rata (3 Tester) |
| :--- | :--- | :--- | :--- | :--- |
| **Status Penyelesaian Task** | Selesai dieksplorasi (`K01–K05` & `LK01–LK06`) | `[Sukses / Assisted]` | `[Sukses / Assisted]` | `[__%]` |
| **Durasi / Time Success** | Eksplorasi `K01–K05`: **`80,8 dtk`** (27 klik)<br>Eksplorasi `LK01–LK06`: **`250,5 dtk`** (33 klik)<br>Total sesi rekaman: **`474,6 dtk`** (`7m 55s`) | `[T1:__s · T2:__s · T3:__s]` | `[T1:__s · T2:__s · T3:__s]` | `[__ dtk]` |
| **Error / Dead-Click Rate** | `K01–K05`: **`1 / 27` (`3,7%`)**<br>`LK01–LK06`: **`6 / 33` (`18,2%`)**<br>**Total efektif: `7 / 60` (`11,7%`)** *(4 klik backdrop `<dialog>` dikeluarkan karena merupakan gestur light-dismiss valid)* | `[__ / __ (__%)]` | `[__ / __ (__%)]` | `[__%]` |
| **SEQ Task 1 (`K01`)** | **`5 / 7`** | `[__ / 7]` | `[__ / 7]` | `[__ / 7]` |
| **SEQ Task 2 (`K02`)** | **`4 / 7`** | `[__ / 7]` | `[__ / 7]` | `[__ / 7]` |
| **SEQ Task 3 (`K03 → K04`)** | **`6 / 7`** | `[__ / 7]` | `[__ / 7]` | `[__ / 7]` |
| **Rata-Rata SEQ per Tester** | **`5,0 / 7`** | `[__ / 7]` | `[__ / 7]` | `[__ / 7]` |
| **Skor SUS (0–100)** | **`50,0`** *(Grade F — Poor)*<br>Rincian 10 item: `[4, 3, 3, 2, 3, 2, 3, 4, 3, 5]` | `[__]` | `[__]` | `[__]` |

#### Analisis Rinci Skor SUS Tester 1 (Pak Ghifari)
- **Kekuatan yang terlihat:** Item Q1 (`4/5` — menilai sistem akan sering dibutuhkan) & SEQ Task 3 (`6/7` — alur eksplorasi & perbandingan partner mudah diikuti).
- **Titik kritis penyebab skor SUS turun (`50,0`):**
  - **Q10 = `5/5` (Negatif):** *"Saya perlu mempelajari banyak hal terlebih dahulu sebelum bisa menggunakan sistem ini."*
  - **Q8 = `4/5` (Negatif):** *"Saya merasa sistem ini cukup merepotkan/canggung untuk digunakan."*
  - **Q2 = `3/5` (Negatif) & SEQ T2 = `4/7`:** Menunjukkan beban orientasi saat berpindah antar-halaman dan banyaknya daftar menu datar.

### 5.2 Heatmap Prototype (Microsoft Clarity & Local Click Log)
*(Masukkan screenshot **Click Heatmap** dari dashboard Microsoft Clarity `https://clarity.microsoft.com` — project `westbridge`, domain `westborn.hutamalabs.dev` — untuk layar `K01`, `K02`, `K03`, `K04`, dan `LK01` di bagian ini.)*

- `[GAMBAR 5.1 — Click Heatmap K01 Daftar MoU Universitas]`
- `[GAMBAR 5.2 — Click Heatmap K02 Referensi & Detail Kegiatan]`
- `[GAMBAR 5.3 — Click Heatmap K03 Eksplorasi & Matriks Perbandingan Partner]`
- `[GAMBAR 5.4 — Click Heatmap K04 Profil Partner / LK01 KPI Dead Click]`

### 5.3 Data Kualitatif (Feedback & Observasi Partisipan)
1. **Tester 1 — Pak Ghifari (Dosen TI UMY):**
   - **Feedback Verbatim:** **`"terlalu banyak menu"`**.
   - **Observasi Perilaku dari Log Interaksi (`wu_ucp3_testing_2026-12-31.json`):**
     - Pada `K01–K04`, alur *Side Drawer MoU*, *Floating Comparison Tray*, dan *Matriks Perbandingan* dapat dieksekusi lancar (hanya 1 dead click kecil saat mengklik tepat di atas tautan `← Kembali ke Matriks Perbandingan` di `K04.1`).
     - Ketika melihat modul `LK01–LK06` (6 menu datar tanpa pengelompokan), partisipan langsung berkomentar bahwa menu terasa terlalu banyak dan mencoba mengklik **kartu angka KPI (`142 kegiatan`, `18 program studi`)** di `LK01` karena berekspektasi kartu KPI berfungsi sebagai filter cepat, serta mengklik teks nama **`Universiti Malaya`** di dalam Side Drawer `LK01.2`.
2. **Tester 2 — Pak Dwijoko (Dosen TI UMY):**
   - `[Isi ringkasan feedback verbatim & temuan observasi Pak Dwijoko]`
3. **Tester 3 — Mas Kiki (Instruktur TI UMY):**
   - `[Isi ringkasan feedback verbatim & temuan observasi Mas Kiki]`

### 5.4 Kesimpulan Validasi Asumsi *(Sementara Tester 1 — Finalisasi Setelah 3 Tester)*

| Asumsi | Indikator Hasil Testing | Status Validasi | Ringkasan Alasan |
| :--- | :--- | :---: | :--- |
| **`A0` — Arsitektur Menu Sidebar** | Verbatim `"terlalu banyak menu"`, SUS Q10 = `5/5` | **Terbantahkan Sebagian → Diperbaiki** | Menu datar tanpa kategorisasi memicu *cognitive overload* pada pengguna baru; perlu pengelompokan berlabel jelas. |
| **`A1` — `K01` Tabel + Side Drawer MoU** | SEQ T1 = `5/7`, 0 dead click asli di `K01` | **Tervalidasi** | Partisipan berhasil membuka Side Drawer NTU & melompat ke profil partner (`K04`) tanpa kehilangan konteks halaman utama. |
| **`A2` — `K02` Referensi & Detail Kegiatan** | SEQ T2 = `4/7` | **Tervalidasi Sebagian → Cek Tester 2–3** | Struktur 4 blok dapat dipahami, namun perpindahan ke `K02` masih butuh kejelasan label navigasi agar mudah dibedakan dari `K01`. |
| **`A3` — `K03` Floating Tray & Matriks 2–4 Partner** | SEQ T3 = `6/7`, berhasil filter → pilih kartu → matriks → `K04` | **Tervalidasi** | Skor SEQ tertinggi (`6/7`); interaksi *checkbox*, *Floating Comparison Tray*, dan *Matriks* sangat intuitif. |

### 5.5 Tindak Lanjut & Perbaikan Hi-Fi Prototype yang Sudah Dikerjakan (Iterasi v1.1 — 2 Jan 2027)
Sesuai aturan UCP 3 (*"Jika perlu perbaikan, anggota wajib melakukan perbaikan"*), seluruh temuan utama dari sesi Tester 1 langsung ditindaklanjuti pada live prototype `https://westborn.hutamalabs.dev`:

| No | Temuan Masalah (Before) | Perbaikan yang Diterapkan (After — v1.1) | Dampak yang Diharapkan |
| :---: | :--- | :--- | :--- |
| **1** | Feedback **`"terlalu banyak menu"`** & SUS Q10 = `5` akibat daftar menu sidebar datar tanpa hierarki visual (`sidebar.js` & `lk-sidebar.js`). | Menambahkan **pengelompokan 2 kategori berlabel tegas** + garis pemisah halus: pada Ketua Prodi (**`REFERENSI & PARTNER`** vs **`PELAPORAN`**) dan pada Kepala Lembaga (**`PEMANTAUAN`** vs **`EVALUASI & TINDAK LANJUT`**). | Mempercepat orientasi pengguna baru & menurunkan beban kognitif tanpa menghilangkan fungsionalitas SRS. |
| **2** | **2 dead clicks** di `LK01` saat partisipan mengklik kartu KPI `142 kegiatan` dan `18 program studi` karena mengira kartu dapat memfilter tabel. | Mengubah 3 kartu KPI di `LK01` & `LK02` menjadi **kartu filter interaktif (`click-to-filter`)** dengan efek *hover*, status `aria-pressed`, dan sinkronisasi otomatis ke dropdown Status. | Menghilangkan dead click pada kartu KPI dan mempercepat penyaringan prodi/partner tidak aktif hanya dengan 1 klik. |
| **3** | **Dead click** pada teks partner **`Universiti Malaya`** di dalam Side Drawer `LK01.2`. | Menjadikan seluruh nama partner di dalam Side Drawer `LK01.2` sebagai **tautan aktif ke `LK02`** (`lk02.html?partner=<id>`) yang langsung membuka detail partner terkait. | Menghilangkan dead click di dalam drawer dan memperkaya navigasi lintas-modul. |
| **4** | **Dead click meleset** tepat di atas tautan `← Kembali ke Matriks Perbandingan` (`K04.1`) & celah antar-baris grafik `Joint Research` (`LK04.1`). | Memperbesar area klik `.back-link` (`min-height: 36px; padding: 6px 10px 6px 0`) dan merapatkan celah tombol baris pada grafik horizontal `LK04`. | Mengurangi *misclick* pada elemen navigasi kembali dan grafik interaktif. |
| **5** | Klik area backdrop `<dialog>` untuk menutup Side Drawer terhitung sebagai *false-positive dead click* di `tracker.js` (4 klik). | Memperbarui `isInteractiveTarget()` pada `prototype/js/tracker.js` agar klik light-dismiss `<dialog>` tercatat sebagai interaksi valid. | Metrik *Error Rate* pada Tester 2 & 3 mencerminkan kesalahan nyata pengguna secara akurat. |

*(Sematkan screenshot **Before vs After** dari Sidebar terkelompok & Kartu KPI interaktif di sini sebelum ekspor PDF.)*

---

## 6. Lampiran

### 6.1 Foto Dokumentasi User Testing *(Wajib — Angle Jelas UX Designer Bersama Tester)*
*(Unggah juga file PNG aslinya ke folder Google Drive `Inilah Duo Trio/Dokumentasi Testing/UX Designer 1_20230140239_Andhika Prima Hutama/`)*
1. **Foto Tester 1:** `User Testing 1_Pak Ghifari.png` — `[BELUM ADA — MINTA / AMBIL FOTO BARENG PAK GHIFARI]`
2. **Foto Tester 2:** `User Testing 2_Pak Dwijoko.png` — **Sudah diupload ke Drive** (https://drive.google.com/file/d/1TfH-Civfkr51RQkjN-AX2Pk3UZM-d851/view · lokal: `ucp3/dokumentasi_testing/User Testing 2_Pak Dwijoko.png`)
3. **Foto Tester 3:** `User Testing 3_Mas Kiki.png` — `[BELUM ADA — MINTA / AMBIL FOTO BARENG MAS KIKI]`

### 6.2 Bukti Chat Penjadwalan ke Dosen / Instruktur *(Wajib — 3/3 Lengkap)*
1. **Bukti Chat Pak Ghifari (Dosen):** **Siap** (`ucp3/lampiran/chat_1_pak_ghifari.jpeg`)
2. **Bukti Chat Pak Dwijoko (Dosen):** **Siap** (`ucp3/lampiran/chat_2_pak_dwijoko.jpeg`)
3. **Bukti Chat Mas Kiki (Instruktur):** **Siap (sudah di-crop bersih)** (`ucp3/lampiran/chat_3_mas_kiki_clean.png`)

### 6.3 Tautan Project & Prototype
- **Live Interactive Web Prototype (HTTPS + Clarity):** https://westborn.hutamalabs.dev
- **Moderator Testing Hub & Evaluasi SEQ/SUS:** https://westborn.hutamalabs.dev/testing-hub · https://westborn.hutamalabs.dev/evaluasi
- **Figma Project (`inilah-duo-trio`):** https://www.figma.com/design/UUYdbC9eMXpA9WE6QEAJFR/inilah-duo-trio
- **Figma Prototype Share Link (Viewer):** `[ISI LINK PROTOTYPE SHARE FIGMA]`
- **Rekap 36 Layar Level Surface (Google Docs):** https://docs.google.com/document/d/1VPEbUnhu2V4IlHvXEJENBSAiIyBf6kGXiquoy_Vrxdw/edit
- **GitHub Repository:** https://github.com/fadd00/proto
- **Google Drive Kelompok (`Inilah Duo Trio`):** https://drive.google.com/drive/folders/1pRTkiNKtSUtMc4blktHxQ6YLjlaHi-3b
- **Folder Dokumentasi Testing (`UX Designer 1_20230140239_Andhika Prima Hutama`):** https://drive.google.com/drive/folders/1pWjIxZjCWbPqc6eD95pw9Hhxg2Fgw8wr
