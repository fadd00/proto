# Task 3 — Prosedur, Skenario Task, & Instrumen User Testing UCP 3

**Role:** UX Designer 1 — Ketua Prodi (`K01`, `K02`, `K03`)  
**Proyek SRS:** Sistem Informasi Internasionalisasi Westbridge University (WU)  
**Kegunaan:** Panduan pelaksanaan sesi testing, bahan siap salin untuk **Laporan UCP 3 Poin 4**, lembar observasi & kuesioner **SEQ/SUS**, serta template chat penjadwalan ke dosen/instruktur.

> **ATURAN KETAT UCP 3:** Prosedur, skenario, dan urutan task **TIDAK BOLEH DIUBAH di tengah jalan** antar-tester. Jalankan prosedur yang identik untuk seluruh 3 tester.

---

## 1. Spesifikasi Prosedur User Testing (Siap Salin ke Laporan Poin 4)

- **Metode Pengujian:** *Moderated Usability Testing* dengan protokol ***Think-Aloud*** (tester diminta menyuarakan pikiran dan kebingungannya secara verbal saat menyelesaikan tugas), diikuti *Post-Task Rating* (**SEQ**), *Post-Test Questionnaire* (**SUS**), dan wawancara semi-terstruktur.
- **Target Partisipan (Minimal 3 Orang):** **2 Dosen + 1 Instruktur**, atau **3 Dosen Program Studi Teknologi Informasi UMY** (berperan sebagai *expert / domain-representative user* untuk peran Ketua Prodi).
- **Alat yang Digunakan:**
  1. **Figma Interactive Prototype** (`Surface — Ketua Prodi`, page `72:503`, resolusi `1440px`).
  2. **Maze** (pelacakan otomatis *time success*, *misclick/error rate*, dan *click heatmap*).
  3. **OBS Studio / Zoom** (perekaman layar + kamera wajah tester + audio selama sesi testing dan wawancara).
  4. **Google Form / Lembar Kuesioner** (pengisian skor SEQ & SUS).
  5. **Kamera Smartphone / Screenshot Video Call** (foto dokumentasi UX Designer bersama tester).
- **Tujuan Pengujian:**
  1. Memvalidasi 3 asumsi utama (`A1` pada `K01`, `A2` pada `K02`, `A3` pada `K03`) serta asumsi arsitektur 3 menu (`A0`).
  2. Mengukur pencapaian *value* pada setiap user story (kecepatan, akurasi, dan kemudahan penggunaan).
  3. Mengidentifikasi kendala interaksi (*usability issues*) sebagai dasar iterasi perbaikan hi-fi prototype.
- **Estimasi Durasi per Sesi:** **15 – 20 menit** (2 mnt briefing · 10 mnt 3 task + SEQ · 3 mnt SUS · 5 mnt wawancara & foto).

---

## 2. Naskah Moderator (Alur Pelaksanaan Sesi)

### A. Pembukaan & Persetujuan (2 Menit)
> *"Assalamu'alaikum Bapak/Ibu `[Nama Tester]`, terima kasih sudah meluangkan waktu untuk membantu pengujian hi-fi prototype tugas UCP 3 Prototyping saya. Proyek yang kami bangun adalah **Sistem Informasi Internasionalisasi Westbridge University**, dan bagian saya berfokus pada peran **Ketua Prodi** (`K01–K03`: melihat MoU kampus, melihat referensi kegiatan prodi lain, serta mencari dan membandingkan partner potensial).*
>
> *Perlu kami sampaikan, yang diuji di sini adalah **desain sistemnya, bukan kemampuan Bapak/Ibu**. Tidak ada jawaban benar atau salah. Selama mencoba, mohon kesediaannya untuk sambil menyuarakan apa yang sedang dipikirkan (**think-aloud**) — misalnya jika ada tombol yang membingungkan atau label yang kurang jelas.*
>
> *Apakah Bapak/Ibu berkenan sesi layar, suara, wajah, dan 1 foto dokumentasi direkam khusus untuk keperluan pelaporan akademik UCP 3?"*

*(Pastikan rekaman video + webcam sudah berjalan sebelum masuk Task 1.)*

### B. Pelaksanaan 3 Skenario Task (10 Menit)
- Bacakan **1 skenario** sebelum tester mulai mengklik; biarkan tester mengeksplorasi secara mandiri tanpa diarahkan (*hindari menunjuk tombol*).
- Jika tester benar-benar macet > 90 detik, catat sebagai *assisted/error*, baru berikan petunjuk minimal.
- Tepat setelah masing-masing task selesai, langsung tanyakan **skor SEQ (1–7)** sebelum lanjut ke task berikutnya.

### C. Kuesioner SUS, Wawancara Singkat, & Dokumentasi Foto (5–8 Menit)
- Minta tester mengisi 10 pernyataan **SUS (1–5)**.
- Ajukan 5 pertanyaan wawancara kualitatif (Bagian 5).
- Ambil **foto dokumentasi** menampilkan UX Designer bersama tester dengan *angle* jelas, lalu ucapkan terima kasih dan simpan seluruh berkas segera.

---

## 3. Skenario & Daftar Tugas (*Task*) untuk Tester

Seluruh skenario di bawah ini diselaraskan **100% dengan data aktual** pada Figma Prototype (`72:503`):

### Skenario & Task 1 — Menguji `K01` (Asumsi A1: Tabel Ringkas + Side Drawer Riwayat MoU)
- **Konteks Skenario:**
  > *"Anda berperan sebagai Ketua Prodi yang sedang merencanakan kerja sama pertukaran mahasiswa dan riset dengan universitas di Singapura. Anda ingin mengecek apakah kampus sudah memiliki dokumen MoU yang masih aktif di negara tersebut, lalu memeriksa kegiatan dan prodi mana saja yang pernah memakai MoU itu."*
- **Tugas (Task) untuk Tester:**
  1. Gunakan filter yang tersedia untuk menyaring daftar MoU yang masih **Aktif** di **Singapura** (ruang lingkup pertukaran mahasiswa & riset).
  2. Buka rincian dokumen MoU **Nanyang Technological University**, lalu sebutkan **kegiatan dan program studi mana saja** yang pernah menggunakan MoU tersebut.
  3. Tutup panel detail, lalu coba buka detail salah satu MoU yang statusnya **Berakhir** (*Technical University of Munich*) untuk melihat bagaimana perbedaannya ditampilkan.
- **Kunci Verifikasi Data (Dari Figma):**
  - Hasil filter (`K01.1b`): 1 MoU (`Nanyang Technological University`, Singapura, `15/08/2023 – 14/08/2028`, `Aktif`).
  - Riwayat pemanfaatan di *Side Drawer* (`K01.2`):
    1. *Summer Course on AI 2026* — **Teknik Informatika**
    2. *Joint Research on Smart Campus IoT* — **Sistem Informasi**
    3. *Outbound Student Exchange* — **Teknik Industri**
  - MoU Berakhir (`K01.2b`): Pill status **`Berakhir`**, `MoU No. WU/TUM/2019/02`, *Technical University of Munich* (`01/09/2019 – 31/08/2024`).
- **Catatan Moderator:** Jika tester mengklik kolom *Search Input* lebih dulu, prototype akan masuk ke state *Hasil Kosong* (`K01.1c`) — biarkan tester menggunakan tombol `Reset Filter` untuk pulih kembali, lalu catat observasinya.

---

### Skenario & Task 2 — Menguji `K02` (Asumsi A2: Menu Terpisah `Published` + Detail 4 Blok + Dasar Hukum Eksplisit)
- **Konteks Skenario:**
  > *"Anda ingin mencari referensi kegiatan kerja sama yang telah dilaksanakan oleh program studi lain di Westbridge University pada periode 2025/2026, untuk mempelajari hasil kegiatannya sekaligus memastikan apakah kegiatan tersebut wajib menggunakan MoU atau bisa tanpa MoU."*
- **Tugas (Task) untuk Tester:**
  1. Berpindah ke halaman **Referensi Kegiatan Kerja Sama** prodi lain.
  2. Saring daftar kegiatan untuk periode **2025/2026** (atau negara **Singapura**).
  3. Buka detail kegiatan **`Summer Course on Artificial Intelligence 2026`**, lalu temukan **hasil kegiatannya** dan **nomor MoU** yang dipakai.
  4. Kembali ke daftar kegiatan, lalu buka detail **`International Seminar on Sustainable Business`** dan cek apakah kegiatan tersebut menggunakan MoU atau tidak.
- **Kunci Verifikasi Data (Dari Figma):**
  - Banner info (`K02.1`): hanya menampilkan kegiatan berstatus **`Published`**.
  - Detail Dengan MoU (`K02.2`): Hasil = *Publikasi 3 artikel ilmiah bersama + transfer kredit 2 SKS bagi 45 mahasiswa*; Dasar Hukum = **`MoU No. WU/NTU/2023/01` (`Aktif`)**.
  - Detail Tanpa MoU (`K02.2b`): Prodi Manajemen, *University of Melbourne*, Bidang `Bisnis dan Manajemen` & `Sosial dan Humaniora`; Dasar Hukum = **`Dilaksanakan Tanpa MoU`** (pill **`Belum Ada MoU`**).

---

### Skenario & Task 3 — Menguji `K03` (Asumsi A3: Filter-First + Floating Tray 2–4 Kandidat + Matriks 6 Atribut)
- **Konteks Skenario:**
  > *"Program studi Anda berencana mengadakan program Student Exchange di bidang Teknologi Informasi. Anda perlu mencari kandidat partner yang sesuai, membandingkan 3 sampai 4 partner secara berdampingan, lalu menentukan partner mana yang paling potensial untuk diajak bekerja sama dan mengecek profil rekam jejak lengkapnya."*
- **Tugas (Task) untuk Tester:**
  1. Berpindah ke halaman **Eksplorasi Partner**, lalu saring kandidat berdasarkan kebutuhan (**Teknologi Informasi** / **Student Exchange**) atau tandai partner yang ingin dibandingkan.
  2. Dari panel perbandingan yang muncul di bawah (*3 partner terpilih*), lanjutkan ke halaman **Matriks Perbandingan Partner**.
  3. Tambahkan 1 partner lagi hingga mencapai batas maksimal (**4 partner**) melalui tombol **`+ Tambah Partner`**.
  4. Bandingkan keenam atribut pada matriks, sebutkan **partner mana yang paling Anda pilih** beserta alasannya, lalu klik **`Lihat Rekam Jejak`** untuk melihat profil lengkap & kontak partner tersebut.
- **Kunci Verifikasi Data (Dari Figma):**
  - Floating Tray (`K03.1b`): `Dipilih (3/4): Nanyang Tech. Univ., Kyoto University, TU Munich`.
  - Matriks 3 → 4 Partner (`K03.2a` → `K03.2b`): menambah **Universiti Malaya** (`Malaysia`, `Aktif s.d. 09/01/2027`, `5 Kegiatan Published`), status tombol menjadi `Maks. 4 Partner (4/4)`.
  - 6 Atribut AC 5: Negara, Bidang Kerja Sama, Status Masa Berlaku MoU, Jumlah Kegiatan Sebelumnya (*Published*), Jenis Kegiatan yang Pernah Dilakukan, Prodi WU yang Pernah Bekerja Sama.
  - Profil Partner (`K04.1`): menampilkan kontak `international@ntu.edu.sg`, 2 riwayat payung hukum MoU (`1 Aktif, 1 Berakhir`), dan riwayat kegiatan *Published*.

---

## 4. Instrumen Kuesioner Kuantitatif (SEQ & SUS)

### A. SEQ (*Single Ease Question*) — Ditanyakan Segera Setelah Setiap Task
> *"Secara keseluruhan, seberapa mudah atau sulit menyelesaikan tugas ini?"*

| Task | 1 (Sangat Sulit) | 2 | 3 | 4 (Netral) | 5 | 6 | 7 (Sangat Mudah) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Task 1 (`K01` — Daftar MoU & Drawer)** | ○ | ○ | ○ | ○ | ○ | ○ | ○ |
| **Task 2 (`K02` — Referensi Kegiatan)** | ○ | ○ | ○ | ○ | ○ | ○ | ○ |
| **Task 3 (`K03` — Komparasi Partner)** | ○ | ○ | ○ | ○ | ○ | ○ | ○ |

- **Benchmark Interpretasi SEQ:** Rata-rata industri UX ≈ **5,5 / 7,0**. Skor `< 5,0` menandakan area prioritas perbaikan.

---

### B. SUS (*System Usability Scale*) — Ditanyakan di Akhir Sesi (Skala 1–5)
*Keterangan skala: `1` = Sangat Tidak Setuju · `2` = Tidak Setuju · `3` = Netral · `4` = Setuju · `5` = Sangat Setuju.*

| No | Pernyataan (Adaptasi Baku Bahasa Indonesia) | Tipe | Skor (1–5) |
| :---: | :--- | :---: | :---: |
| 1 | Saya rasa saya akan sering menggunakan sistem ini. | Positif (Ganjil) | `[ ]` |
| 2 | Saya merasa sistem ini terlalu rumit tanpa alasan yang jelas. | Negatif (Genap) | `[ ]` |
| 3 | Saya merasa sistem ini mudah untuk digunakan. | Positif (Ganjil) | `[ ]` |
| 4 | Saya merasa membutuhkan bantuan orang teknis agar dapat menggunakan sistem ini. | Negatif (Genap) | `[ ]` |
| 5 | Saya merasa berbagai fitur dalam sistem ini terintegrasi dengan baik. | Positif (Ganjil) | `[ ]` |
| 6 | Saya merasa terlalu banyak ketidakkonsistenan dalam sistem ini. | Negatif (Genap) | `[ ]` |
| 7 | Saya membayangkan sebagian besar orang akan sangat cepat belajar menggunakan sistem ini. | Positif (Ganjil) | `[ ]` |
| 8 | Saya merasa sistem ini sangat merepotkan/canggung untuk digunakan. | Negatif (Genap) | `[ ]` |
| 9 | Saya merasa sangat percaya diri saat menggunakan sistem ini. | Positif (Ganjil) | `[ ]` |
| 10 | Saya perlu mempelajari banyak hal terlebih dahulu sebelum bisa menggunakan sistem ini. | Negatif (Genap) | `[ ]` |

- **Rumus Hitung Skor SUS per Tester (Skala 0 – 100):**
  - Item **ganjil** (1, 3, 5, 7, 9): `Kontribusi = Skor - 1`
  - Item **genap** (2, 4, 6, 8, 10): `Kontribusi = 5 - Skor`
  - `Skor SUS = (Total Kontribusi 10 Item) × 2,5`
- **Panduan Interpretasi SUS:**
  - `≥ 80,3` = **Grade A (Excellent / Acceptable)**
  - `68,0 – 80,2` = **Grade B–C (Good / Di atas rata-rata)**
  - `51,0 – 67,9` = **Grade D (Marginal — Perlu Perbaikan)**
  - `< 51,0` = **Grade F (Poor — Tidak Layak)**

---

## 5. Daftar Pertanyaan Wawancara Kualitatif Pasca-Testing

Ajukan 5 pertanyaan ini sambil merekam video agar alasan di balik angka kuantitatif tergali jelas:

1. **(Uji Asumsi A0 — Arsitektur 3 Menu):** *"Tadi Bapak/Ibu berpindah antara `Daftar MoU`, `Kegiatan Kerja Sama`, dan `Eksplorasi Partner` di sidebar. Apakah pemisahan 3 menu ini sudah sesuai dengan alur berpikir Ketua Prodi, atau Bapak/Ibu lebih suka jika ketiganya digabung ke dalam 1 halaman pencarian terpadu (Omnisearch)?"*
2. **(Uji Asumsi A1 — Side Drawer K01):** *"Pada halaman Daftar MoU, informasi riwayat kegiatan & prodi pengguna kami letakkan di Side Drawer setelah klik `Lihat Detail`. Apakah penempatan itu sudah nyaman, atau Bapak/Ibu merasa riwayat/jumlah prodi pengguna seharusnya langsung terlihat di tabel utama?"*
3. **(Uji Asumsi A2 — Halaman Penuh & Dasar Hukum K02):** *"Saat membuka detail kegiatan prodi lain, bagaimana pendapat Bapak/Ibu mengenai pembagian 4 blok (Informasi Utama, Substansi & Hasil, Dasar Hukum MoU/Tanpa MoU, dan Info Partner) dalam halaman penuh? Apakah pembedaan kegiatan Dengan MoU vs Tanpa MoU sudah cukup jelas?"*
4. **(Uji Asumsi A3 — Matriks 2–4 Partner K03):** *"Pada fitur komparasi partner, kami membatasi perbandingan berdampingan maksimal 4 partner sekaligus melalui Floating Tray. Menurut pengalaman Bapak/Ibu, apakah 2–4 kandidat sudah cukup untuk mengambil keputusan, atau dibutuhkan tabel panjang yang bisa membandingkan lebih dari 10 partner sekaligus?"*
5. **(Saran Perbaikan Terbuka):** *"Dari seluruh alur yang baru saja dicoba, bagian mana yang paling membingungkan, terasa kurang, atau paling perlu diperbaiki sebelum sistem ini masuk tahap pengembangan?"*

---

## 6. Lembar Pencatatan Sesi Testing (Template Siap Isi untuk 3 Tester)

Salin blok ini untuk **Tester 1**, **Tester 2**, dan **Tester 3**:

| Field | Tester 1 | Tester 2 | Tester 3 | Rata-Rata |
| :--- | :--- | :--- | :--- | :---: |
| **Nama & Peran (Dosen/Instruktur)** | `[Nama 1]` | `[Nama 2]` | `[Nama 3]` | — |
| **Tanggal & Media (Luring/Zoom)** | `[Tgl / Media]` | `[Tgl / Media]` | `[Tgl / Media]` | — |
| **Task 1 (K01) — Status & Time Success (dtk)** | `[Sukses/Gagal · __ dtk]` | `[Sukses/Gagal · __ dtk]` | `[Sukses/Gagal · __ dtk]` | `[__ dtk]` |
| **Task 1 (K01) — Error/Misclick & SEQ (1–7)** | `[__ err · SEQ __]` | `[__ err · SEQ __]` | `[__ err · SEQ __]` | `[__ / 7]` |
| **Task 2 (K02) — Status & Time Success (dtk)** | `[Sukses/Gagal · __ dtk]` | `[Sukses/Gagal · __ dtk]` | `[Sukses/Gagal · __ dtk]` | `[__ dtk]` |
| **Task 2 (K02) — Error/Misclick & SEQ (1–7)** | `[__ err · SEQ __]` | `[__ err · SEQ __]` | `[__ err · SEQ __]` | `[__ / 7]` |
| **Task 3 (K03) — Status & Time Success (dtk)** | `[Sukses/Gagal · __ dtk]` | `[Sukses/Gagal · __ dtk]` | `[Sukses/Gagal · __ dtk]` | `[__ dtk]` |
| **Task 3 (K03) — Error/Misclick & SEQ (1–7)** | `[__ err · SEQ __]` | `[__ err · SEQ __]` | `[__ err · SEQ __]` | `[__ / 7]` |
| **Skor SUS Total (0–100)** | `[__]` | `[__]` | `[__]` | `[__]` |
| **Catatan Verbatim & Temuan Utama** | `[Isi poin feedback]` | `[Isi poin feedback]` | `[Isi poin feedback]` | — |
| **File Video** | `Video User Testing 1_...mp4` | `Video User Testing 2_...mp4` | `Video User Testing 3_...mp4` | — |
| **File Foto** | `User Testing 1_...png` | `User Testing 2_...png` | `User Testing 3_...png` | — |

---

## 7. Template Chat Penjadwalan ke Dosen / Instruktur TI UMY *(Persiapan Task 4)*

> **PENTING:** Setelah mengirim dan mendapat balasan, **langsung screenshot chat-nya** untuk dilampirkan pada **Poin 6 (Lampiran) Laporan UCP 3**.

```text
Assalamu'alaikum warahmatullahi wabarakatuh, Bapak/Ibu [Nama Dosen/Instruktur].
Mohon maaf mengganggu waktunya.

Perkenalkan saya [Nama Lengkap] (NIM [NIM]), mahasiswa Prodi Teknologi Informasi UMY yang sedang menempuh mata kuliah Prototyping. Untuk memenuhi tugas UCP 3 (Hi-Fi Prototype), saya perlu melakukan sesi user testing singkat terhadap prototype Sistem Informasi Internasionalisasi Westbridge University (peran Ketua Prodi: K01–K03).

Apakah Bapak/Ibu berkenan meluangkan waktu sekitar 15–20 menit antara tanggal 31 Desember 2026 – 2 Januari 2027 (secara luring di kampus atau daring via Zoom/Meet, menyesuaikan kesediaan Bapak/Ibu) untuk menjadi tester/expert?

Atas perhatian dan bantuan Bapak/Ibu, saya ucapkan terima kasih banyak.
Wassalamu'alaikum warahmatullahi wabarakatuh.
```
