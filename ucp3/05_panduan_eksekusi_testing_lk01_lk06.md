# Panduan Eksekusi & Alur User Testing Web — Kepala Lembaga Kerjasama (`LK01–LK06`)

**Role:** Kepala Lembaga Kerjasama — `LK01`, `LK02`, `LK03`, `LK04`, `LK05`, `LK06`  
**Prototype Live (HTTPS):** https://westborn.hutamalabs.dev/lk01  
**Moderator Hub:** https://westborn.hutamalabs.dev/testing-hub  
**Form Evaluasi SUS:** https://westborn.hutamalabs.dev/evaluasi  
**Analytics:** Microsoft Clarity (`10175k2zul7`, tag otomatis `LK01.1`–`LK06.1`) + Mini-Tracker JS (`Ctrl + Shift + M`)  

> **Aturan Ketat UCP 3:** Jalankan urutan skenario dan prosedur yang **100% identik** untuk seluruh **3 tester**. Bacakan skenario secara verbal tanpa menunjuk atau menyebutkan tombol yang harus diklik, lalu minta tester berbicara keras (**think-aloud**) selama mencoba.

---

## 1. Checklist Persiapan Teknis (5 Menit Sebelum Sesi)

1. **Browser & Clarity (Wajib):**
   - Buka **Chrome/Brave Incognito** (atau profil tanpa ad-blocker/Shields agar request `clarity.ms` berstatus `200`).
   - Buka **`https://westborn.hutamalabs.dev/testing-hub`** → pastikan status Microsoft Clarity hijau **`Aktif`**, isi **Nama Tester** & **Peran**, lalu klik link atas **`Buka Prototype Kepala Lembaga (LK01–LK06) →`** (atau langsung buka **`https://westborn.hutamalabs.dev/lk01`**).
   - **Catatan Timer HUD:** Tombol timer bawaan di HUD (`Ctrl + Shift + M`) berisi 3 slot (`T1–T3`). Karena modul Kepala Lembaga memiliki **6 task (`LK01–LK06`)**, gunakan **stopwatch HP / tabel observasi di Bagian 5** untuk mencatat waktu & SEQ per 6 task — sementara **Microsoft Clarity (`10175k2zul7`)** + **Mini-Tracker JS** tetap otomatis merekam video sesi, heatmap, dan dead click di seluruh 6 halaman (`LK01.1`–`LK06.1`).
   - **PENTING jika pakai Incognito:** Jangan tutup jendela Incognito sebelum klik **`Export CSV`** dan **`Export JSON`** di `/testing-hub` pada akhir sesi.
2. **Rekaman Video & Wajah (Anti-Nilai-0):**
   - Jalankan **OBS Studio / Zoom Record** → pastikan **layar + wajah tester + suara** terekam penuh dari awal briefing hingga akhir wawancara.

---

## 2. Briefing Pembukaan (2 Menit)

> *"Assalamu'alaikum Bapak/Ibu, terima kasih sudah membantu pengujian prototype Sistem Informasi Internasionalisasi Westbridge University untuk peran **Kepala Lembaga Kerjasama (`LK01–LK06`)**. Peran ini fokus pada **pemantauan & evaluasi strategis** tingkat universitas: keaktifan prodi, aktivitas partner, evaluasi MoU, sebaran jenis kegiatan, sebaran negara, serta tindak lanjut partner aktif tanpa MoU.*
>
> *Yang diuji adalah **desain antarmukanya, bukan kemampuan Bapak/Ibu**, jadi tidak ada jawaban benar atau salah. Mohon selama mencoba sambil menyuarakan apa yang sedang dipikirkan (**think-aloud**). Apakah Bapak/Ibu berkenan layar, suara, wajah, dan 1 foto dokumentasi direkam untuk laporan akademik UCP 3?"*

---

## 3. Peta Alur User ("User Harus Kemana-Mana") — `LK01` sampai `LK06`

### Ringkasan Jalur Utama
```
START: /lk01 (Keaktifan Prodi + Drawer + opsional loncat ke LK04)
  ──▶ Task 2: /lk02 (Aktivitas Partner + Drawer)
  ──▶ Task 3: /lk03 (Evaluasi MoU · 3 Tab + Drawer Rekomendasi)
  ──▶ Task 4: /lk04 (Grafik 8 Jenis Kegiatan Interaktif + Drawer)
  ──▶ Task 5: /lk05 (Sebaran Negara + Drawer + Cross-link ke /lk02?partner=kyoto)
  ──▶ Task 6: /lk06 (Partner Aktif Tanpa MoU + Drawer Evaluasi Pembaruan vs Inisiasi)
  ──▶ AKHIR:  SEQ 6 Task + SUS 10 Item + Wawancara + Foto + Export CSV/JSON (/testing-hub)
```

---

### TASK 1 — Pemantauan Keaktifan Program Studi (`LK01`)
**Halaman Awal:** `https://westborn.hutamalabs.dev/lk01`

- **Skenario yang dibacakan ke tester:**
  > *"Sebagai Kepala Lembaga Kerjasama pada T.A. 2026/2027, Anda ingin mengevaluasi prodi mana saja yang **belum memiliki kegiatan kerja sama sama sekali** agar bisa dibina, lalu memeriksa rincian kegiatan dari **program studi paling aktif (#1)** untuk dijadikan contoh praktik baik."*
- **User harus ke mana (kunci moderator):**
  1. Membaca 3 kartu KPI di bagian atas: **`142` Total Kegiatan Published**, **`18` Prodi Aktif**, **`2` Prodi Belum Aktif**.
  2. Menyaring tabel dengan dropdown **Status = `Belum Aktif`** → muncul **2 prodi**: **`S1 Teknik Mesin` (`#19`, `0 Kegiatan`)** dan **`S1 Fisika` (`#20`, `0 Kegiatan`)**.
  3. Klik **`Reset Filter`** → melihat peringkat `#1` yaitu **`S1 Teknik Informatika`** (`18 Kegiatan`).
  4. Klik **`Lihat Rincian`** pada `S1 Teknik Informatika` → **Side Drawer `LK01.2`** terbuka di kanan menampilkan daftar 18 kegiatan (terpaginasi 5 per halaman di dalam drawer), dengan baris teratas **`Summer Course on AI 2026`** *(NTU, Short Course / Summer Program, `10/07/2026`)*.
  5. *(Opsional / uji cross-link jika tester penasaran)*: mengklik judul **`Summer Course on AI 2026`** akan langsung membuka `/lk04?kegiatan=lk-keg-00` beserta Side Drawer detail kegiatannya. Jika tidak, cukup tutup drawer (`×` / `Esc`).
- **Tepat setelah Task 1 selesai:** Catat durasi & error → langsung tanya **SEQ Task 1 (1–7)**.

---

### TASK 2 — Monitoring Aktivitas Partner (`LK02`)
**Target Halaman:** `https://westborn.hutamalabs.dev/lk02`

- **Skenario yang dibacakan ke tester:**
  > *"Sekarang Anda ingin memantau seluruh universitas mitra WU. Coba cari tahu ada berapa partner yang **Tidak Aktif**, temukan partner mana yang **Belum Ada MoU** sekaligus **Tidak Aktif**, lalu cek detail riwayat kegiatan serta alamat kontak dari **partner yang paling aktif**."*
- **User harus ke mana (kunci moderator):**
  1. Klik menu sidebar kiri **`Aktivitas Partner`** → pindah ke **`/lk02`**.
  2. Membaca 3 kartu KPI: **`24` Total Partner**, **`18` Partner Aktif**, **`6` Partner Tidak Aktif**.
  3. Saring dengan filter **Status = `Tidak Aktif`** dan **Status MoU = `Belum Ada MoU`** → tersisa **1 partner**: **`Delft University of Technology`** (`Belanda`, `0 Kegiatan`, `Tidak Aktif`, `Belum Ada MoU`).
  4. Klik **`Reset Filter`** → identifikasi partner paling aktif di baris pertama: **`Nanyang Technological University`** (`Singapura`, `8 Kegiatan`, `MoU Aktif (3)`).
  5. Klik **`Lihat Detail`** pada NTU → **Side Drawer `LK02.2`** terbuka menampilkan email **`international@ntu.edu.sg`**, ringkasan (`8 Kegiatan`, `3 Dokumen MoU Aktif`, `4 Prodi Terlibat`), dan riwayat 4 kegiatan terbaru (*Summer Course on AI 2026*, *Joint Research Smart IoT*, *Outbound Student Exchange*, *Guest Lecture: Robotics*).
  6. Tutup Side Drawer.
- **Tepat setelah Task 2 selesai:** Catat durasi & error → langsung tanya **SEQ Task 2 (1–7)**.

---

### TASK 3 — Evaluasi Pemanfaatan MoU (`LK03`)
**Target Halaman:** `https://westborn.hutamalabs.dev/lk03`

- **Skenario yang dibacakan ke tester:**
  > *"Pimpinan universitas meminta laporan efektivitas dokumen MoU yang masih aktif. Tolong cek ada berapa MoU aktif yang **belum digunakan sama sekali**, buka salah satunya (*Universiti Brunei Darussalam*) untuk melihat rekomendasi tindak lanjutnya, lalu bandingkan dengan daftar **MoU yang paling sering digunakan**."*
- **User harus ke mana (kunci moderator):**
  1. Klik menu sidebar kiri **`Pemanfaatan MoU`** → pindah ke **`/lk03`**.
  2. Membaca banner peringatan kuning: **`12 dokumen MoU berstatus aktif yang belum memiliki kegiatan Published di tahun akademik 2026/2027`**, dan tab default yang aktif adalah **`MoU Aktif Belum Digunakan`**.
  3. Klik **`Lihat Detail`** pada baris pertama (**`Universiti Brunei Darussalam`**, `MoU/WU-UBD/2024/I/012`) → **Side Drawer `LK03.2`** menampilkan pill **`Belum Digunakan`**, kotak **`Rekomendasi Tindak Lanjut`** (*koordinasi dengan Fakultas terkait*), dan `Total Kegiatan Tercatat: 0 Kegiatan`.
  4. Tutup drawer, lalu klik tab **`MoU Sering Digunakan`** (`≥ 4 kegiatan`) → terlihat peringkat teratas: **`Nanyang Technological Univ.` (`8 Kegiatan`)**, **`Technische Univ. München` (`6 Kegiatan`)**, **`Universiti Malaya` (`5 Kegiatan`)**.
  5. Klik **`Lihat Detail`** pada **`Nanyang Technological Univ.`** (`MoU/WU-NTU/2022/XI/004`) → melihat pill **`Sering Digunakan`** + daftar kegiatan yang memakainya. *(Boleh cek sekilas tab **`Semua MoU`** lalu tutup drawer).*
- **Tepat setelah Task 3 selesai:** Catat durasi & error → langsung tanya **SEQ Task 3 (1–7)**.

---

### TASK 4 — Analisis Jenis Kegiatan Kerja Sama (`LK04`)
**Target Halaman:** `https://westborn.hutamalabs.dev/lk04`

- **Skenario yang dibacakan ke tester:**
  > *"Anda ingin mengetahui jenis kegiatan internasional apa yang **paling dominan** dan **paling sedikit** di WU. Setelah itu, gunakan grafik untuk menyaring kegiatan kategori **`Short Course / Summer Program`**, lalu buka detail **`Summer Course on Artificial Intelligence 2026`** untuk memeriksa jumlah peserta dan dampaknya."*
- **User harus ke mana (kunci moderator):**
  1. Klik menu sidebar kiri **`Jenis Kegiatan`** → pindah ke **`/lk04`**.
  2. Membaca grafik 8 batang horizontal:
     - **Paling tinggi:** **`Joint Research`** (`14 kegiatan`, default terpilih).
     - **Paling rendah:** **`Community Service`** (`3 kegiatan`).
  3. Mengklik batang grafik **`Short Course / Summer Program`** (`5 kegiatan`) → tabel di bawah otomatis berubah menampilkan **5 kegiatan Short Course**. *(Bisa ditambah filter Negara = `Singapura` atau langsung cari barisnya).*
  4. Klik **`Lihat Detail`** pada **`Summer Course on Artificial Intelligence 2026`** → **Side Drawer `LK04.2`** terbuka menampilkan:
     - Prodi: `S1 Teknik Informatika` · Partner: `Nanyang Technological University` (`Singapura`)
     - Jumlah Peserta: **`45 Peserta`**
     - Hasil & Dampak: *45 peserta menyelesaikan modul pelatihan, luaran 9 purwarupa aplikasi berbasis AI, dan tindak lanjut program pertukaran mahasiswa*.
  5. Tutup Side Drawer.
- **Tepat setelah Task 4 selesai:** Catat durasi & error → langsung tanya **SEQ Task 4 (1–7)**.

---

### TASK 5 — Sebaran Negara Partner & Cross-Link Mitra (`LK05` → `LK02`)
**Target Halaman:** `https://westborn.hutamalabs.dev/lk05`

- **Skenario yang dibacakan ke tester:**
  > *"Untuk target ekspansi internasionalisasi tahun depan, tolong cari negara sasaran mana saja yang **Belum Terjangkau** (buka detail **`Finlandia`** untuk melihat catatannya). Setelah itu, reset filter, buka detail negara dengan kegiatan terbanyak (**`Jepang`**), lalu langsung masuk ke profil detail **`Kyoto University`** dari dalam panel tersebut."*
- **User harus ke mana (kunci moderator):**
  1. Klik menu sidebar kiri **`Sebaran Negara`** → pindah ke **`/lk05`**.
  2. Filter **Status = `Belum Terjangkau`** → muncul 7 negara sasaran (`Finlandia`, `Brasil`, `Afrika Selatan`, `Kanada`, `Swedia`, `Prancis`, `Uni Emirat Arab`, semuanya `0 Partner · 0 Kegiatan`).
  3. Klik **`Lihat Detail`** pada **`Finlandia`** → Side Drawer menampilkan kotak **`Peluang Perluasan Kemitraan`** *(belum ada mitra/kegiatan, masuk sasaran ekspansi)*.
  4. Tutup drawer → klik **`Reset Filter`** → klik **`Lihat Detail`** pada **`Jepang`** (`6 Partner`, `14 Kegiatan`).
  5. Di Side Drawer `LK05.2` (daftar 4 institusi mitra Jepang), klik tautan **`Lihat →`** pada baris **`Kyoto University`** (`6 Kegiatan · MoU Berakhir`).
  6. Browser **otomatis berpindah ke `/lk02?partner=kyoto`** dan langsung membuka **Side Drawer Detail Partner `Kyoto University`** (`intl-affairs@kyoto-u.ac.jp`, 3 riwayat kegiatan).
  7. Tutup Side Drawer.
- **Tepat setelah Task 5 selesai:** Catat durasi & error → langsung tanya **SEQ Task 5 (1–7)**.

---

### TASK 6 — Partner Aktif Tanpa MoU & Evaluasi Tindak Lanjut (`LK06`)
**Target Halaman:** `https://westborn.hutamalabs.dev/lk06`

- **Skenario yang dibacakan ke tester:**
  > *"Terakhir, Anda ingin memprioritaskan penyusunan atau perpanjangan MoU bagi universitas mitra yang **sudah aktif berkegiatan tetapi tidak memiliki MoU aktif**. Bandingkan rekomendasi tindak lanjut antara **`Kyoto University`** (yang MoU-nya pernah berakhir) dengan **`Tohoku University`** (yang belum pernah punya MoU)."*
- **User harus ke mana (kunci moderator):**
  1. Klik menu sidebar kiri **`Partner Tanpa MoU`** → pindah ke **`/lk06`** (menampilkan **4 partner prioritas**: `Kyoto University`, `Tohoku University`, `University of Auckland`, `Universiti Sains Malaysia`). *(Opsional: filter Negara = `Jepang` untuk menyaring 2 partner Jepang).*
  2. Klik **`Evaluasi →`** pada **`Kyoto University`** (`Berakhir`, `4 Kegiatan`, `Teknik Mesin, Fisika`) → Side Drawer `LK06.2` menampilkan **`Rekomendasi Pembaruan MoU`** *(MoU berakhir `31/08/2024`, prioritas perpanjangan)*.
  3. Tutup drawer → klik **`Evaluasi →`** pada **`Tohoku University`** (`Belum Ada MoU`, `3 Kegiatan`, `Teknik Sipil`) → Side Drawer `LK06.2` menampilkan **`Rekomendasi Inisiasi MoU Baru`** *(belum pernah menandatangani MoU, disarankan menyusun draf MoU payung)*.
  4. Tutup drawer.
- **Tepat setelah Task 6 selesai:** Catat durasi & error → langsung tanya **SEQ Task 6 (1–7)**.

---

## 4. Kuesioner SUS, Wawancara Kualitatif, Foto, & Export Data

1. **Hitung Skor SUS (10 Item, Skala 1–5):**
   - Bisa gunakan form **`https://westborn.hutamalabs.dev/evaluasi`** (isi Bagian B — 10 item SUS untuk hitung skor `0–100` & Grade otomatis; catatan: untuk Bagian A SEQ 6 task `LK01–LK06`, catat langsung di tabel Bagian 5 di bawah atau tulis di kolom Catatan Bagian C).
2. **5 Pertanyaan Wawancara Khusus Kepala Lembaga (`LK01–LK06`):**
   1. **(Navigasi 6 Menu Monitoring):** Apakah pembagian 6 menu di sidebar (`Keaktifan Prodi`, `Aktivitas Partner`, `Pemanfaatan MoU`, `Jenis Kegiatan`, `Sebaran Negara`, `Partner Tanpa MoU`) sudah mencakup kebutuhan evaluasi pimpinan, atau ada menu yang terasa tumpang tindih (misal `Aktivitas Partner` vs `Partner Tanpa MoU`)?
   2. **(Kartu KPI + Side Drawer `LK01–LK02`):** Apakah kombinasi 3 kartu KPI di atas tabel + rincian di Side Drawer sudah memudahkan pimpinan menangkap masalah (prodi/partner tidak aktif) tanpa harus membuka halaman baru?
   3. **(Tab Evaluasi MoU `LK03`):** Apakah membuka tab `MoU Aktif Belum Digunakan` sebagai tampilan awal (default) + banner peringatan 12 MoU sudah tepat untuk memicu tindak lanjut pimpinan?
   4. **(Grafik 8 Batang Interaktif `LK04`):** Apakah interaksi klik batang grafik untuk langsung menyaring tabel di bawahnya terasa intuitif dan membantu analisis?
   5. **(Cross-Link `LK05 → LK02` & Rekomendasi `LK06`):** Bagaimana pendapat Bapak/Ibu mengenai tombol loncat langsung dari detail negara ke detail partner (`LK05 → LK02`) serta pembedaan rekomendasi **Pembaruan MoU** vs **Inisiasi MoU Baru** di `LK06`? Adakah saran perbaikan utama?
3. **Dokumentasi & Export Wajib:**
   - Ambil **foto bersama tester** (`User Testing [1/2/3]_Nama User.png`) & simpan **video rekaman penuh + wajah** (`Video User Testing [1/2/3]_Nama Tester.mp4`).
   - Buka **`https://westborn.hutamalabs.dev/testing-hub`** → **WAJIB klik `Export CSV` & `Export JSON`** sebelum menutup jendela Incognito.

---

## 5. Lembar Pencatatan Sesi Testing `LK01–LK06` (Template 3 Tester)

| Field | Tester 1 | Tester 2 | Tester 3 | Rata-Rata |
| :--- | :--- | :--- | :--- | :---: |
| **Nama & Peran** | `[Nama 1]` | `[Nama 2]` | `[Nama 3]` | — |
| **Tanggal & Media (Luring/Zoom)** | `[Tgl / Media]` | `[Tgl / Media]` | `[Tgl / Media]` | — |
| **Task 1 (`LK01` Prodi) — Waktu / Err / SEQ** | `[__s · __ err · SEQ __]` | `[__s · __ err · SEQ __]` | `[__s · __ err · SEQ __]` | `[__s · __ / 7]` |
| **Task 2 (`LK02` Partner) — Waktu / Err / SEQ** | `[__s · __ err · SEQ __]` | `[__s · __ err · SEQ __]` | `[__s · __ err · SEQ __]` | `[__s · __ / 7]` |
| **Task 3 (`LK03` MoU 3 Tab) — Waktu / Err / SEQ** | `[__s · __ err · SEQ __]` | `[__s · __ err · SEQ __]` | `[__s · __ err · SEQ __]` | `[__s · __ / 7]` |
| **Task 4 (`LK04` Grafik 8 Jenis) — Waktu / Err / SEQ** | `[__s · __ err · SEQ __]` | `[__s · __ err · SEQ __]` | `[__s · __ err · SEQ __]` | `[__s · __ / 7]` |
| **Task 5 (`LK05→LK02` Negara) — Waktu / Err / SEQ** | `[__s · __ err · SEQ __]` | `[__s · __ err · SEQ __]` | `[__s · __ err · SEQ __]` | `[__s · __ / 7]` |
| **Task 6 (`LK06` Tanpa MoU) — Waktu / Err / SEQ** | `[__s · __ err · SEQ __]` | `[__s · __ err · SEQ __]` | `[__s · __ err · SEQ __]` | `[__s · __ / 7]` |
| **Skor SUS Total (0–100)** | `[__]` | `[__]` | `[__]` | `[__]` |
| **Catatan Verbatim & Temuan Utama** | `[Isi poin feedback]` | `[Isi poin feedback]` | `[Isi poin feedback]` | — |
| **File Video & Foto** | `Video 1 / Foto 1` | `Video 2 / Foto 2` | `Video 3 / Foto 3` | — |
