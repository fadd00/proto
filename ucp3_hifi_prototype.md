# Rencana Kerja & Checklist UCP 3 — Hi-Fi Prototype

**Proyek SRS:** Sistem Informasi Internasionalisasi Westbridge University (WU)  
**Dokumen Acuan:** `Panduan UCP Hi-fi Prototype.pdf` & `spesifikasi_lengkap_ux1_k01_k03_westbridge_university.md`  
**Deadline Pengumpulan Video & Laporan:** **4 Januari 2027, 23:59 WIB**  
**Bobot & Sifat Penilaian:** **40% total nilai Project — INDIVIDU**

> **Identitas Pengumpulan Laporan & Penamaan File:**
> - **Nama Kelompok:** `Inilah Duo Trio`
> - **Nama Anggota:** `Andhika Prima Hutama`
> - **NIM:** `20230140239`
> - **Role & Cakupan:** `UX Designer 1` — Ketua Prodi (`K01`, `K02`, `K03`)
> - **Link Live Web Prototype (HTTPS + Clarity):** https://westborn.hutamalabs.dev
> - **Link Figma Project:** https://www.figma.com/design/UUYdbC9eMXpA9WE6QEAJFR/inilah-duo-trio
> - **Link Prototype Figma (Surface K01–K05, Flow Start `73:503`):** `[ISI LINK PROTOTYPE SHARE — VIEWER]`
> - **Link Google Docs Rekap 36 Screenshot:** https://docs.google.com/document/d/1VPEbUnhu2V4IlHvXEJENBSAiIyBf6kGXiquoy_Vrxdw/edit

---

## Ringkasan Kriteria Penilaian UCP 3 (Total 100)

| Kriteria | Fokus Penilaian | Bobot |
| :--- | :--- | :---: |
| **Spesifikasi** | Kesesuaian spesifikasi hi-fi prototype dengan kebutuhan pengujian asumsi | **30** |
| **Pembuatan** | Kelengkapan hi-fi prototype sesuai spesifikasi (termasuk laporan kemajuan mingguan ke instruktur) | **25** |
| **Simulasi** | Kemampuan simulasi hi-fi prototype saat user testing dalam menjawab asumsi & value | **25** |
| **Presentasi** | Presentasi (maks. 15 menit + Q&A) dan video yang menarik serta informatif | **20** |

---

## Daftar Task UCP 3 (Dipecah per Tahap)

### Task 1 — Finalisasi Asumsi & Value yang Diuji (`K01`, `K02`, `K03`) — ✅ SELESAI
*Dokumen lengkap siap salin (Laporan Poin 2 & Presentasi Poin 1–2): [`ucp3/01_asumsi_dan_value_k01_k03.md`](ucp3/01_asumsi_dan_value_k01_k03.md)*

- [x] **Tentukan asumsi terpilih untuk masing-masing user story (`K01`, `K02`, `K03`) + asumsi lintas-modul (`A0`)** dari `spesifikasi_lengkap_ux1_k01_k03_westbridge_university.md` (Bab 5 & Bab 6):
  - **A1 — K01 (Prioritas 14):** Tabel ringkas (Level 1) + Side Drawer 560px riwayat kegiatan & prodi pengguna (Level 2).
  - **A2 — K02 (Prioritas 2 + Rasionalisasi 5.3):** Menu terpisah *Published* + Halaman penuh detail kegiatan 4 blok + label dasar hukum eksplisit (`MoU` / `Tanpa MoU`).
  - **A3 — K03 (Prioritas 5):** *Filter-First* + *Checkbox* + *Floating Comparison Tray* (2–4 kandidat) + *Side-by-Side Matrix* 6 atribut SRS.
  - **A0 — Lintas (`K01–K03`, Prioritas 2):** Pemisahan 3 menu sidebar sesuai 3 mental model pencarian vs *Omnisearch*.
- [x] **Tuliskan alasan pemilihan** (*mengapa* tiap asumsi dipilih dibanding asumsi lain + rencana perubahan jika terbantahkan).
- [x] **Petakan tiap asumsi ke layar, node ID Figma (`72:503`), mekanisme interaksi, & indikator valid/gagal.**

---

### Task 2 — Audit & Persiapan Hi-Fi Prototype + Alat Ukur Testing — ✅ AUDIT & FIX SELESAI *(tinggal 2 klik setup Maze/Share Link di browser)*
*Dokumen audit lengkap, peta rute Figma, & panduan setup Maze: [`ucp3/02_audit_prototype_dan_setup_testing.md`](ucp3/02_audit_prototype_dan_setup_testing.md)*

- [x] **Style Guide & Reusable Components** terverifikasi live di Figma page `47:503` (11 Component Sets, 23 standalone components, 4 koleksi / 151 variabel) & selaras dengan `design_system_dashboard_dosen.md`.
- [x] **Audit & Perbaikan Pra-Testing Live Figma (`72:503`, 30 Des 2026):** 22 layar `1440px`, 316 interaksi aktif, `0` broken destinations; **5 bug pra-testing sudah diperbaiki langsung di Figma** (hapus 2 duplikat Flow Starting Point → tinggal 1 di `73:503`; fix rute `Lihat Detail` MoU Berakhir `73:687` & `83:2318` → `K01.2b`; fix Status Pill `K01.2b` → `Berakhir`; fix Status Pill `K02.2b` → `Belum Ada MoU` + 4 tag bidang Manajemen; hapus reaksi konflik child text `83:1948`) + 2 PNG diekspor ulang ke `exports/surface/`.
- [x] **Panduan setup Maze + Expected Paths & perekaman OBS/Zoom** sudah disusun di `ucp3/02_audit_prototype_dan_setup_testing.md`.
- [ ] *(Aksi manual di browser)* Salin **Share Prototype Link** (`Anyone with the link can view`) & buat study Maze sesuai konfigurasi di dokumen Task 2 + 1x *Preview dry-run*.

---

### Task 3 — Penyusunan Prosedur, Skenario Task, & Instrumen User Testing — ✅ SELESAI
*Dokumen lengkap siap pakai saat sesi & salin ke Laporan Poin 4: [`ucp3/03_prosedur_skenario_dan_instrumen_testing.md`](ucp3/03_prosedur_skenario_dan_instrumen_testing.md)*

- [x] **Spesifikasi metode, alat, durasi, & naskah moderator** (*Moderated Usability Testing + Think-Aloud*, consent rekam layar/wajah/foto, aturan ketat tidak ubah prosedur).
- [x] **3 Skenario & Task konkret selaras 100% dengan data asli di Figma `72:503`** (NTU MoU Aktif vs TUM MoU Berakhir; *Summer Course on AI 2026* Dengan MoU vs *International Seminar on Sustainable Business* Tanpa MoU; Seleksi 3→4 partner di *Floating Tray* & Matriks 6 atribut + `K04.1`).
- [x] **Instrumen kuantitatif lengkap:** Kuesioner **SEQ (1–7)**, 10 butir **SUS (1–5)** + rumus hitung & interpretasi grade, serta **Lembar Pencatatan Sesi** siap isi untuk 3 tester.
- [x] **5 pertanyaan wawancara kualitatif terarah** (menguji `A0`, `A1`, `A2`, `A3`, + saran perbaikan) & **template chat WA ke dosen/instruktur TI UMY** untuk langsung memulai Task 4.

---

### Task 4 — Rekrutmen & Penjadwalan Minimal 3 Tester (PRIORITAS SEGERA)
*Aturan: Minimal **3 user/expert** yang terdiri atas **2 dosen + 1 instruktur**, atau **3 dosen Program Studi Teknologi Informasi UMY**.*

- [ ] **Tentukan daftar target tester** (siapkan 4–5 kandidat sebagai cadangan jadwal):
  - [ ] Tester 1 (Dosen TI UMY): `[Nama Dosen 1]` — Jadwal: `[Tanggal & Jam]`
  - [ ] Tester 2 (Dosen TI UMY): `[Nama Dosen 2]` — Jadwal: `[Tanggal & Jam]`
  - [ ] Tester 3 (Dosen / Instruktur TI UMY): `[Nama Dosen 3 / Instruktur]` — Jadwal: `[Tanggal & Jam]`
- [ ] **Hubungi & jadwalkan sesi testing** (durasi ±15–25 menit per sesi, tatap muka atau online).
- [ ] **Simpan screenshot bukti chat ke dosen/instruktur** untuk seluruh tester — **WAJIB dilampirkan di Poin 6 Laporan**.

---

### Task 5 — Pelaksanaan & Dokumentasi User Testing (3 Sesi)
*Aturan: Semua proses testing (termasuk wawancara/kuesioner) dan **wajah tester** wajib terekam; setiap sesi wajib ada foto UX Designer bersama tester.*

- [ ] **Checklist sebelum mulai tiap sesi:**
  - Screen recorder + webcam menyala (cek audio mic jelas & wajah tester terlihat).
  - Tab Maze / Figma Prototype terbuka di state awal (`K01.1`).
  - Lembar catatan observasi & pertanyaan wawancara siap.
- [ ] **Jalankan Sesi Tester 1:**
  - [ ] Rekam seluruh sesi (testing + wawancara/kuesioner + wajah tester) → simpan sebagai `Video User Testing 1_<Nama Tester 1>.mp4`.
  - [ ] Ambil foto dokumentasi (UX Designer bersama Tester 1, angle jelas) → simpan sebagai `User Testing 1_<Nama Tester 1>.png`.
  - [ ] Catat *time success*, *error/misclick*, *heatmap*, skor SEQ/SUS, & feedback kualitatif.
- [ ] **Jalankan Sesi Tester 2:**
  - [ ] Rekam seluruh sesi → `Video User Testing 2_<Nama Tester 2>.mp4`.
  - [ ] Ambil foto dokumentasi → `User Testing 2_<Nama Tester 2>.png`.
  - [ ] Catat metrik kuantitatif & feedback kualitatif.
- [ ] **Jalankan Sesi Tester 3:**
  - [ ] Rekam seluruh sesi → `Video User Testing 3_<Nama Tester 3>.mp4`.
  - [ ] Ambil foto dokumentasi → `User Testing 3_<Nama Tester 3>.png`.
  - [ ] Catat metrik kuantitatif & feedback kualitatif.

---

### Task 6 — Analisis Hasil User Testing & Tindak Lanjut (Perbaikan Prototype)
*Aturan: Wajib memuat data kuantitatif (**time success, error rates, heatmap prototype, SUS/SEQ**) dan kualitatif (**feedback**). Jika perlu perbaikan, **wajib melakukan perbaikan**.*

- [ ] **Olah data kuantitatif dari 3 tester:**
  - Hitung *completion rate / success rate* & rata-rata **time success** per task (`K01`, `K02`, `K03`).
  - Hitung **error rates** (misclick / salah jalur) per task.
  - Export gambar **heatmap prototype** untuk layar-layar kunci yang diuji.
  - Hitung skor **SEQ** per task dan skor **SUS** per tester + rata-rata keseluruhan (beserta interpretasi grade/kelayakan).
- [ ] **Sintesis data kualitatif & validasi asumsi:**
  - Kelompokkan temuan *pain points*, komentar positif, dan saran perbaikan dari ketiga tester.
  - Tarik kesimpulan tegas untuk tiap asumsi (`K01`, `K02`, `K03`): **Tervalidasi / Tervalidasi Sebagian / Terbantahkan**.
- [ ] **Tentukan tindak lanjut & lakukan iterasi perbaikan di Figma:**
  - Terapkan perbaikan UI/interaksi pada Figma berdasarkan temuan prioritas dari user testing.
  - Ambil screenshot **Before vs After** perbaikan untuk dimasukkan ke Laporan & Slide Presentasi.
  - *(Jika ada update layar, ekspor ulang PNG terbaru ke `exports/surface/` agar konsisten.)*

---

### Task 7 — Perekaman Video Simulasi Hi-Fi Prototype
*Aturan: Fokus mensimulasikan cara kerja hi-fi prototype (termasuk seluruh bagian yang dipakai saat user testing), beri penjelasan singkat jika perlu.*

- [ ] **Susun alur singkat demo (±3–5 menit):**
  - Perkenalan singkat (nama, NIM, role UX Designer 1, proyek Westbridge University).
  - Tunjukkan *Style Guide & Reusable Components* singkat (`47:503`).
  - Demonstrasikan secara interaktif seluruh alur `K01` (pencarian, filter, side drawer aktif/berakhir, cross-link), `K02` (filter 5 kriteria, popover periode, detail kegiatan MoU vs Tanpa MoU), dan `K03` (filter kebutuhan, seleksi checkbox + Floating Comparison Tray, matriks 3↔4 partner, link ke profil partner `K04`).
  - Tunjukkan singkat hasil perbaikan pasca-testing (jika ada).
- [ ] **Rekam & edit seperlunya** (audio jernih, resolusi jelas terbaca).
- [ ] **Beri nama file sesuai format wajib:** `Video Simulasi_Role_NIM_Nama`  
  *(Contoh: `Video Simulasi_UX Designer 1_20230140212_Refky Syahreza`)*
- [ ] **Upload ke YouTube atau Google Drive:**
  - Jika ke GDrive: simpan di folder `Role_NIM_Nama` di dalam folder kelompok dan atur izin akses ke **Viewer (Pelihat)**.
  - Jika ke YouTube: pastikan visibilitas *Public* / *Unlisted* (bukan *Private*) dan siapkan link-nya untuk Laporan.

---

### Task 8 — Penyusunan Laporan PDF, Pengumpulan, & Slide Presentasi
*Aturan: Laporan **WAJIB PDF**, hanya **1 file** di folder `UCP 3`, dikumpulkan sendiri (tidak diwakilkan).*

- [ ] **Susun Laporan UCP 3 lengkap sesuai 6 poin wajib:**
  - **Identitas di Cover/Header (WAJIB):** Nama kelompok, nama proyek SRS, nama anggota, NIM, dan role user tanggung jawab.
  - **1. Link Video:** Link YouTube / Google Drive untuk Video Simulasi Prototype & 3 Video User Testing (cek semua link dapat dibuka tanpa *request access*).
  - **2. Asumsi yang Dipilih untuk Diuji:** Daftar asumsi per user story (`K01`, `K02`, `K03`), asal asumsi (UCP 1/2), alasan pemilihan, dan value yang ingin dicapai.
  - **3. Hasil Akhir Hi-Fi Prototype:** Screenshot hi-fi prototype (ambil dari `exports/surface/` + screenshot Style Guide/Components + Before-After jika ada perbaikan) + tautan Figma Prototype.
  - **4. Prosedur User Testing:** Metode testing, alat yang digunakan, tujuan pengujian, skenario, task yang diberikan, serta instrumen SUS/SEQ.
  - **5. Hasil Analisis User Testing & Tindak Lanjut:** Data kuantitatif (*time success*, *error rates*, *heatmap prototype*, *SUS/SEQ*), data kualitatif (*feedback* tester), kesimpulan validasi asumsi, dan tindak lanjut / perbaikan yang dikerjakan.
  - **6. Lampiran:** Foto dokumentasi testing (3 tester), **bukti chat ke dosen**, link project Figma, dan link prototype.
- [ ] **Export laporan ke PDF** dengan nama file wajib: `UCP 3_NIM_Nama Anggota.pdf`  
  *(Contoh: `UCP 3_2004014001_Rifky Syahreza.pdf`)*
- [ ] **Upload seluruh berkas ke Google Drive kelompok** (lakukan sendiri, **jangan diwakilkan**):
  - Folder `UCP 3/` → `UCP 3_NIM_Nama Anggota.pdf` *(pastikan hanya ada 1 file laporan, bukan duplikat!)* + video jika via GDrive.
  - Folder `Dokumentasi Testing/<Role_NIM_Nama>/` → 3 file foto `User Testing [Angka]_Nama User.png` (+ video testing jika disimpan di folder masing-masing).
  - Pastikan semua tautan/folder berakses **Viewer (Pelihat)**.
- [ ] **Siapkan Slide Presentasi Kelas (maks. 15 menit + Q&A)** berisi 5 poin wajib:
  1. Penentuan asumsi (mana yang dipilih & mengapa)
  2. Penjelasan singkat prototype (bagaimana prototype menguji asumsi Poin 1)
  3. Proses user testing (singkat + dokumentasi foto)
  4. Analisis hasil user testing (kuantitatif + kualitatif + kesimpulan)
  5. Tindak lanjut user testing (perbaikan yang dikerjakan)

---

## Checklist Anti-Nilai-0 (Wajib Cek Sebelum 4 Jan 2027, 23:59 WIB)

| Item Cek | Aturan Mutlak (Melanggar = Nilai `0`) | Status |
| :--- | :--- | :---: |
| **Nama file Laporan** | `UCP 3_NIM_Nama Anggota.pdf` (persis sesuai format) | [ ] |
| **Format Laporan** | **Hanya PDF** (`.pdf`) | [ ] |
| **Jumlah file Laporan** | **Hanya 1 file** di folder `UCP 3` (hapus draft/duplikat!) | [ ] |
| **Lokasi Laporan** | Folder `UCP 3` di dalam folder kelompok (tidak lewat jalur lain) | [ ] |
| **Identitas di Laporan** | Memuat nama kelompok, proyek SRS, nama, NIM, dan role | [ ] |
| **Nama file Video Simulasi** | `Video Simulasi_Role_NIM_Nama` | [ ] |
| **Nama file Video Testing** | `Video User Testing [Angka]_Nama Tester.mp4` (min. 3 tester, wajah terlihat) | [ ] |
| **Nama file Foto Testing** | `User Testing [Angka]_Nama User.png` di `Dokumentasi Testing/Role_NIM_Nama/` | [ ] |
| **Akses Berbagi GDrive/YT** | **Viewer (Pelihat)** / *Unlisted-Public* (tanpa minta akses) | [ ] |
| **Pengirim** | Dikirim/diunggah **sendiri** (tidak diwakilkan tanpa izin dosen) | [ ] |
| **Batas Waktu** | Sebelum **4 Januari 2027, 23:59 WIB** | [ ] |

---

## Rekomendasi Timeline 5 Hari (30 Des 2026 – 4 Jan 2027)

| Hari / Tanggal | Fokus Target |
| :--- | :--- |
| **Hari 1 — Rab, 30 Des 2026 (Hari ini)** | **Task 1, Task 3, & Task 4:** Kunci asumsi `K01–K03`, susun skenario/task/kuesioner, **langsung chat 3–4 dosen/instruktur TI UMY** untuk minta jadwal testing + simpan screenshot chat. |
| **Hari 2 — Kam, 31 Des 2026** | **Task 2 & Task 5 (Sesi 1–2):** Setup Maze/alat heatmap + dry-run prototype Figma; mulai eksekusi user testing dengan tester yang sudah tersedia. |
| **Hari 3 — Jum, 1 Jan 2027** | **Task 5 (Sesi 2–3) & Task 6 awal:** Selesaikan sisa sesi user testing (total min. 3 tester), rekap metrik kuantitatif (*time, error, heatmap, SUS/SEQ*) & catatan kualitatif. |
| **Hari 4 — Sab, 2 Jan 2027** | **Task 6 selesai & Task 7:** Lakukan perbaikan prototype di Figma (jika ada temuan), ambil screenshot *before-after*, lalu rekam & upload **Video Simulasi Prototype** + **3 Video User Testing**. |
| **Hari 5 — Min, 3 Jan 2027** | **Task 8 (Laporan + Slide):** Tulis Laporan lengkap 6 bagian, masukkan seluruh screenshot/heatmap/bukti chat/link, export ke PDF, susun slide presentasi. |
| **Buffer — Sen, 4 Jan 2027 (maks. 23:59 WIB)** | **Audit Anti-Nilai-0 & Submit:** Cek ulang seluruh penamaan file, izin akses *Viewer*, upload final ke folder `UCP 3` & `Dokumentasi Testing` jauh sebelum malam. |
