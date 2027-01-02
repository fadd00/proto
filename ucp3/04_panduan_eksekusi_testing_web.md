# Panduan Eksekusi & Alur User Testing Web — UCP 3 (`westborn.hutamalabs.dev`)

**Role:** UX Designer 1 — Ketua Prodi (`K01`, `K02`, `K03` → `K04`)  
**Prototype Live (HTTPS):** https://westborn.hutamalabs.dev  
**Moderator Hub:** https://westborn.hutamalabs.dev/testing-hub  
**Form SEQ & SUS Otomatis:** https://westborn.hutamalabs.dev/evaluasi  
**Analytics:** Microsoft Clarity (`10175k2zul7`) + Mini-Tracker JS (`Ctrl + Shift + M`)  

> **Aturan Ketat UCP 3:** Jalankan urutan skenario dan prosedur yang **100% sama** untuk seluruh **3 tester** (2 dosen + 1 instruktur, atau 3 dosen Prodi TI UMY). Saat testing berlangsung, **jangan menunjuk atau menyebutkan nama tombol** — cukup bacakan konteks skenario dan biarkan tester mencari sendiri.

---

## 1. Checklist Persiapan Teknis (5 Menit Sebelum Sesi)

1. **Browser & Clarity (Wajib):**
   - Buka **Chrome/Brave Incognito** (atau profil Chrome tanpa ad-blocker/Shields) pada laptop yang DNS-nya sudah `1.1.1.1 / 8.8.8.8`.
   - Buka `https://westborn.hutamalabs.dev/testing-hub` dan pastikan status Microsoft Clarity berwarna hijau **`Aktif`**.
   - **PENTING jika pakai Incognito:** **Jangan tutup jendela Incognito** sebelum selesai klik **`Export CSV`** dan **`Export JSON`** di `/testing-hub` (karena `localStorage` Incognito terhapus saat jendela ditutup).
2. **Reset & Mulai Sesi Tester Baru (di `/testing-hub`):**
   - Klik **`Reset State Demo (K03/K05)`** agar pilihan komparasi kosong bersih.
   - Isi **Nama Tester** (mis. `Dr. Ahmad Fauzi`) dan pilih **Peran Tester** (`Dosen TI UMY` / `Instruktur TI UMY`).
   - Centang **Tampilkan Moderator HUD** *(atau toggle kapan saja dengan `Ctrl + Shift + M`)*.
3. **Rekaman Video & Wajah (Syarat Anti-Nilai-0):**
   - Jalankan **OBS Studio / Zoom Record** → pastikan **layar laptop + webcam wajah tester + mikrofon** terekam jelas.
4. **Siap Masuk Prototype:**
   - Klik **`Mulai Sesi & Buka K01.1 →`** (browser otomatis membuka `https://westborn.hutamalabs.dev/k01`).

---

## 2. Briefing Pembukaan (2 Menit)

Bacakan singkat ke tester sebelum mulai Task 1:

> *"Assalamu'alaikum Bapak/Ibu, terima kasih sudah meluangkan waktu untuk membantu pengujian prototype tugas UCP 3 saya. Di sini Bapak/Ibu berperan sebagai **Ketua Prodi** di Sistem Informasi Internasionalisasi Westbridge University (`Daftar MoU`, `Kegiatan Kerja Sama`, dan `Eksplorasi Partner`).*
>
> *Yang diuji adalah **desain sistemnya, bukan kemampuan Bapak/Ibu**, jadi tidak ada jawaban salah. Mohon selama mencoba sambil menyuarakan apa yang sedang dipikirkan (**think-aloud**) — misalnya kalau ada tombol yang membingungkan atau label yang kurang jelas. Apakah Bapak/Ibu berkenan layar, suara, wajah, dan 1 foto dokumentasi direkam khusus untuk laporan UCP 3?"*

---

## 3. Peta Alur User ("User Harus Kemana-Mana") — Kunci Moderator

### Ringkasan Jalur Utama
`Testing Hub (/testing-hub)` → **Task 1:** `/k01` (Filter + Side Drawer MoU Aktif & Berakhir) → **Task 2:** `/k02` → `/k02-detail` (Dengan MoU) → `/k02` → `/k02-detail` (Tanpa MoU) → **Task 3:** `/k03` (Filter + Floating Tray 3/4) → `/k03-matrix` (+1 Partner → 4/4) → `/k04` (Rekam Jejak & Kontak) → **Evaluasi:** `/evaluasi` (SEQ + SUS) → **Export:** `/testing-hub`

---

### TASK 1 — Cek MoU Aktif & Riwayat Pemakaian Prodi (`K01`)
**Kontrol HUD Moderator:** Klik **`T1`** tepat saat selesai membaca skenario · klik **`+Err`** jika tester tersesat/butuh bantuan > 90 dtk · klik **`Stop`** saat selesai.

- **Skenario yang dibacakan ke tester:**
  > *"Bapak/Ibu berperan sebagai Ketua Prodi yang berencana membuat kerja sama pertukaran mahasiswa dan riset dengan universitas di **Singapura**. Tolong cek apakah kampus sudah punya MoU yang masih **Aktif** di Singapura, lalu buka detail MoU **Nanyang Technological University** untuk menyebutkan **kegiatan dan prodi mana saja** yang pernah memakai MoU tersebut. Setelah itu, tutup panelnya dan coba buka 1 MoU yang statusnya **Berakhir** (*Technical University of Munich*) untuk melihat perbedaannya."*
- **Alur yang harus ditempuh user (kunci pantauan moderator):**
  1. Berada di **`/k01` (Daftar MoU Universitas)**.
  2. Gunakan filter dropdown: **Negara** = `Singapura`, **Status** = `Aktif` *(opsional: Ruang Lingkup = `Pertukaran Mahasiswa & Riset`)*.
     - *Hasil yang tampil:* **1 baris** — `Nanyang Technological University` (`WU/NTU/2023/01`, `15/08/2023 – 14/08/2028`, pill **`Aktif`**).
  3. Klik **`Lihat Detail`** pada baris NTU → **Side Drawer Detail MoU** terbuka di kanan *tanpa pindah halaman*.
  4. Tester menyebutkan **3 riwayat kegiatan + prodi** di dalam Side Drawer:
     - *Summer Course on AI 2026* — **Teknik Informatika**
     - *Joint Research on Smart Campus IoT* — **Sistem Informasi**
     - *Outbound Student Exchange* — **Teknik Industri**
  5. Tester menutup Side Drawer (klik `×` / `Tutup` / klik luar / `Esc`) → klik **`Reset Filter`**.
  6. Tester membuka **`Lihat Detail`** pada **Technical University of Munich** (`WU/TUM/2019/02`) → melihat perbedaan pill status **`Berakhir`** (`01/09/2019 – 31/08/2024`).
- **Tepat setelah Task 1 selesai:** Klik **`Stop`** di HUD → langsung tanya skor **SEQ Task 1 (1–7)**: *"Dari 1 (sangat sulit) sampai 7 (sangat mudah), berapa nilai kemudahan tugas pertama tadi?"*

---

### TASK 2 — Cari Referensi Kegiatan Prodi Lain & Dasar Hukum MoU (`K02`)
**Kontrol HUD Moderator:** Klik **`T2`** saat mulai → **`Stop`** saat selesai.

- **Skenario yang dibacakan ke tester:**
  > *"Sekarang Bapak/Ibu ingin mencari referensi kegiatan kerja sama yang sudah dilaksanakan prodi lain pada periode **2025/2026** di **Singapura** untuk mempelajari hasilnya. Tolong buka detail **`Summer Course on Artificial Intelligence 2026`**, lalu temukan **hasil kegiatannya** dan **nomor MoU** yang digunakan. Setelah itu, kembali ke daftar kegiatan, reset filter, lalu buka detail **`International Seminar on Sustainable Business`** dan cek apakah kegiatan itu menggunakan MoU atau tidak."*
- **Alur yang harus ditempuh user (kunci pantauan moderator):**
  1. Klik menu sidebar kiri **`Kegiatan Kerja Sama`** → pindah ke **`/k02`** *(perhatikan apakah tester membaca banner info bahwa daftar ini khusus kegiatan **`Published`**)*.
  2. Gunakan filter: **Negara** = `Singapura`, **Periode** = `2025/2026`.
     - *Hasil yang tampil:* **2 baris** — `Summer Course on Artificial Intelligence 2026` dan `Joint Research on Smart Campus IoT`.
  3. Klik **`Detail`** pada **`Summer Course on Artificial Intelligence 2026`** → pindah ke **`/k02-detail?id=keg-01`**.
  4. Tester menyebutkan dari 4 blok halaman detail:
     - **Hasil kegiatan:** *Publikasi 3 artikel ilmiah bersama + pengakuan transfer kredit 2 SKS bagi 45 mahasiswa Teknik Informatika*.
     - **Dasar hukum:** **`MoU No. WU/NTU/2023/01`** (status **`Aktif`**). *(Jika tester klik `Lihat Detail MoU`, Side Drawer akan terbuka langsung di tempat — nilai plus untuk observasi!)*
  5. Klik **`← Kembali ke Kegiatan Kerja Sama`** → kembali ke **`/k02`** → klik **`Reset Filter`**.
  6. Klik **`Detail`** pada **`International Seminar on Sustainable Business`** (*University of Melbourne*, Prodi Manajemen) → pindah ke **`/k02-detail?id=keg-03`**.
  7. Tester melihat blok **Dasar Hukum / MoU** menampilkan pill **`Belum Ada MoU`** dan keterangan **`Dilaksanakan Tanpa MoU`**.
- **Tepat setelah Task 2 selesai:** Klik **`Stop`** di HUD → langsung tanya skor **SEQ Task 2 (1–7)**.

---

### TASK 3 — Eksplorasi, Komparasi 3 → 4 Partner, & Rekam Jejak Partner (`K03` → `K04`)
**Kontrol HUD Moderator:** Klik **`T3`** saat mulai → **`Stop`** saat selesai.

- **Skenario yang dibacakan ke tester:**
  > *"Prodi Bapak/Ibu berencana mengadakan program **Student Exchange** di bidang **Teknologi Informasi**. Tolong cari kandidat partner yang sesuai, pilih **3 partner** untuk dibandingkan berdampingan di halaman **Matriks Perbandingan**, lalu dari dalam matriks tambahkan **1 partner lagi hingga maksimal 4 partner**. Bandingkan keenam atributnya, sebutkan **partner mana yang paling Anda pilih** beserta alasannya, lalu buka halaman **Rekam Jejak / Profil Lengkap** partner tersebut untuk mencari email kontaknya."*
- **Alur yang harus ditempuh user (kunci pantauan moderator):**
  1. Klik menu sidebar kiri **`Eksplorasi Partner`** → pindah ke **`/k03`**.
  2. Gunakan filter: **Bidang Kerja Sama** = `Teknologi Informasi`, **Jenis Kegiatan** = `Student Exchange` *(atau langsung eksplorasi kartu katalog)*.
  3. Centang checkbox **`Bandingkan`** pada **3 partner** (misalnya: **Nanyang Technological University**, **Kyoto University**, **Technical University of Munich**) → muncul **Floating Comparison Tray** di bagian bawah layar (`Dipilih (3/4)`).
  4. Klik tombol **`Bandingkan Partner →`** di Floating Tray → pindah ke **`/k03-matrix`**.
  5. Di halaman Matriks (3 kolom), klik tombol **`+ Tambah Partner`** di kanan atas → pilih **Universiti Malaya** *(atau kandidat ke-4 lainnya)* → matriks menjadi **4 kolom** dan tombol berubah nonaktif **`Maks. 4 Partner (4/4)`**.
  6. Tester membandingkan **6 atribut (AC 5)**: Negara, Bidang Kerja Sama, Status Masa Berlaku MoU, Jumlah Kegiatan Published, Jenis Kegiatan, dan Prodi WU yang pernah bekerja sama → menyebut partner terbaik + alasannya.
  7. Klik **`Lihat Rekam Jejak →`** pada partner pilihannya (mis. NTU) → pindah ke **`/k04?partner=ntu...`**.
  8. Tester menemukan:
     - **Email kontak:** `international@ntu.edu.sg` (untuk NTU) / sesuai partner pilihan.
     - **Riwayat MoU:** mis. NTU memiliki `2 Dokumen (1 Aktif, 1 Berakhir)` (klik `Lihat Detail` membuka Side Drawer in-place).
     - **Riwayat Kegiatan Published.**
- **Tepat setelah Task 3 selesai:** Klik **`Stop`** di HUD → langsung tanya skor **SEQ Task 3 (1–7)**.

> **Catatan tentang `K05` & `LK01–LK06`:** Jangan masukkan `Laporan Prodi Saya` (`/k05`) atau `Kepala Lembaga` (`/lk01`–`/lk06`) ke dalam 3 task terukur di atas agar durasi terjaga 15–20 menit dan fokus menguji asumsi UX Designer 1 (`K01–K03`). Jika dosen penasaran setelah sesi selesai, boleh ditunjukkan sebagai bonus di luar timer.

---

## 4. Evaluasi, Wawancara, Foto, & Penyimpanan Data (5–8 Menit)

1. **Isi Kuesioner SEQ & SUS Otomatis:**
   - Klik tombol **`SEQ & SUS`** di Moderator HUD (atau buka `https://westborn.hutamalabs.dev/evaluasi`).
   - Pastikan **Nama & Peran Tester** sudah terisi → minta tester memilih **SEQ Task 1–3 (1–7)** dan **10 item SUS (1–5)** → klik **`Simpan & Hitung Skor SEQ / SUS`**.
   - Skor SUS (`0–100`) + Grade (`A–F`) langsung keluar otomatis.
2. **5 Pertanyaan Wawancara Singkat (Rekam di Video):**
   1. **(A0 — 3 Menu):** Apakah pemisahan `Daftar MoU`, `Kegiatan Kerja Sama`, dan `Eksplorasi Partner` sudah sesuai alur berpikir Ketua Prodi, atau lebih suka 1 kolom pencarian gabung?
   2. **(A1 — Side Drawer K01):** Apakah penempatan riwayat pemakaian MoU di Side Drawer (`Lihat Detail`) sudah nyaman, atau lebih baik langsung tampil di kolom tabel utama?
   3. **(A2 — Detail 4 Blok K02):** Apakah tampilan detail 4 blok + label `Dengan MoU` vs `Dilaksanakan Tanpa MoU` sudah cukup jelas?
   4. **(A3 — Matriks Maks. 4 Partner K03):** Apakah batas 2–4 partner via Floating Tray sudah cukup untuk mengambil keputusan, atau butuh tabel panjang > 10 partner sekaligus?
   5. **(Saran Perbaikan):** Bagian mana yang paling membingungkan atau perlu diperbaiki sebelum pengembangan?
   - Catat poin penting/kutipan verbatim di kolom catatan (atau langsung di `/evaluasi`).
3. **Dokumentasi Wajib Anti-Nilai-0:**
   - Ambil **foto bersama tester** (UX Designer + tester terlihat jelas) → beri nama `User Testing [1/2/3]_Nama User.png`.
   - Hentikan rekaman video → beri nama `Video User Testing [1/2/3]_Nama Tester.mp4`.
4. **WAJIB Export Data Mini-Tracker (Sebelum Tutup Incognito!):**
   - Buka **`https://westborn.hutamalabs.dev/testing-hub`**.
   - Cek tabel rekap metrik (Time Success, Error/Dead Click Rate, SEQ, SUS).
   - Klik **`Export CSV`** dan **`Export JSON`** lalu simpan ke folder `ucp3/hasil_testing/`.
   - *(Jika mau screenshot cadangan heatmap lokal per layar, klik tombol **`Buka Layar →`** di kartu bagian 4 lalu tekan `Heatmap Layar` di HUD).*

---

## 5. Checklist Berkas Wajib per Tester (Anti-Nilai-0 UCP 3)

- [ ] **Screenshot bukti chat penjadwalan** ke dosen/instruktur (untuk Poin 6 Lampiran Laporan).
- [ ] **Video User Testing penuh + wajah tester** (`Video User Testing [1/2/3]_Nama Tester.mp4`).
- [ ] **Foto dokumentasi UX Designer bersama tester** (`User Testing [1/2/3]_Nama User.png`).
- [ ] **File CSV & JSON hasil Mini-Tracker** dari `/testing-hub` (Time Success, Dead-Click/Error Rate, SEQ, SUS).
- [ ] **Screenshot Heatmap & Session Replay dari Microsoft Clarity** (`https://clarity.microsoft.com`, project `westbridge` — muncul ±15–30 menit setelah sesi).
