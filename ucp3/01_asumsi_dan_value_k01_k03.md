# Task 1 — Finalisasi Asumsi & Value yang Diuji (`K01`, `K02`, `K03`)

**Role:** UX Designer 1 — Ketua Prodi  
**Proyek SRS:** Sistem Informasi Internasionalisasi Westbridge University (WU)  
**Sumber Asumsi:** Dokumen UCP 1 & UCP 2 (`spesifikasi_lengkap_ux1_k01_k03_westbridge_university.md`, Bab 5 & Bab 6)  
**Kegunaan:** Bahan siap pakai untuk **Laporan UCP 3 Poin 2** dan **Presentasi Poin 1 & Poin 2**.

---

## 1. Ringkasan Asumsi & Value per User Story (`K01`–`K03`)

Sesuai aturan UCP 3 (wajib memilih minimal 1 asumsi dari UCP 1/UCP 2 untuk setiap user story + mencapai *value* masing-masing user story), ditetapkan **3 asumsi utama** (satu untuk tiap user story) dan **1 asumsi arsitektur lintas-modul** yang diuji secara terintegrasi:

| ID | User Story | Value User Story yang Ingin Dicapai | Asumsi yang Diuji (Sumber UCP 1/2) | Alternatif Struktur Jika Asumsi Terbantahkan |
| :---: | :--- | :--- | :--- | :--- |
| **A1** | **K01** — Melihat MoU yang dimiliki kampus | Ketua Prodi dapat mengetahui dengan cepat partner yang sudah memiliki dasar kerja sama aktif beserta prodi/kegiatan penggunanya. | **Prioritas 14 (K01):** Ketua Prodi memprioritaskan pemeriksaan *status masa berlaku* dan *ruang lingkup MoU* terlebih dahulu di tabel utama (Level 1), baru melihat *riwayat kegiatan & prodi pengguna MoU* di dalam **Side Drawer 560px** (Level 2). | Menambahkan kolom ringkasan jumlah/daftar prodi pengguna atau *inline expandable row* langsung di tabel utama `K01.1`. |
| **A2** | **K02** — Melihat kegiatan kerja sama prodi lain | Ketua Prodi mendapat referensi program dan partner yang valid (*Published*) untuk direplikasi pada prodinya. | **Prioritas 2 + Rasionalisasi 5.3 (K02):** Pemisahan menu khusus referensi kegiatan (*hanya status `Published`*) dengan tampilan **Halaman Penuh Detail Kegiatan (4 Blok)** + **Blok Dasar Hukum Eksplisit (`MoU` / `Tanpa MoU`)** lebih efektif bagi Kaprodi dalam mengevaluasi kelayakan program dibanding *pop-up modal* ringkas atau pencarian gabungan (*Omnisearch*). | Meringkas detail kegiatan menjadi *drawer/modal*, atau menggabungkan menu `K01–K03` menjadi 1 halaman *Unified Discovery / Omnisearch* dengan tab hasil. |
| **A3** | **K03** — Mencari & membandingkan partner | Ketua Prodi mampu menyaring dan menentukan partner paling potensial sesuai kebutuhan kegiatan prodi secara objektif. | **Prioritas 5 (K03):** Ketua Prodi menyeleksi partner secara bertahap dengan membandingkan **2 hingga 4 kandidat terkuat** secara berdampingan (*Filter-First* + *Checkbox* + *Floating Comparison Tray* + *Side-by-Side Matrix* 6 atribut SRS), bukan membandingkan $>10$ partner sekaligus. | Mengganti pola *Floating Tray + Side-by-Side Matrix* menjadi **Full-Screen Sortable Comparison Data Grid** agar bisa membandingkan banyak partner sekaligus. |
| **A0** *(Lintas)* | **K01, K02, K03** | Ketua Prodi tidak kebingungan menemukan pintu masuk fitur sesuai intensinya (cek legalitas MoU, cari inspirasi kegiatan, atau seleksi mitra baru). | **Prioritas 2 (Global UX 1):** Ketua Prodi memiliki **3 mental model pencarian terpisah** (MoU, Kegiatan, Partner) sehingga pemisahan menjadi 3 menu utama pada *Left Vertical Sidebar* lebih intuitif daripada 1 kotak *Omnisearch* terpadu. | Melebur 3 menu menjadi 1 halaman *Unified Discovery / Omnisearch* dengan tab *MoU*, *Kegiatan*, dan *Partner*. |

---

## 2. Alasan Pemilihan Asumsi (Bahan Wajib Presentasi Poin 1)

*Catatan Panduan UCP 3 Poin 1: "Terangkan MANA SAJA asumsi yang dipilih dan MENGAPA asumsi tersebut terpilih dibanding yang lain."*

Keempat asumsi di atas (`A1`, `A2`, `A3`, dan `A0`) dipilih dibanding asumsi visual/minor lain karena **memiliki risiko struktural tertinggi dan langsung bersumber dari celah spesifikasi SRS**:

1. **Mengapa memilih A1 (Side Drawer Riwayat MoU pada K01)?**
   - **Celah SRS:** AC 2 dan AC 5 pada `K01` mewajibkan informasi dokumen MoU sekaligus riwayat kegiatan & prodi pengguna, tetapi SRS **tidak menentukan** apakah riwayat pengguna harus langsung terlihat di baris tabel utama atau disembunyikan pada level detail.
   - **Risiko jika salah:** Jika Kaprodi sebenarnya butuh langsung melihat *"prodi mana saja yang memakai MoU ini"* tanpa mengklik detail satu per satu, maka *Side Drawer* menambah jumlah klik dan memperlambat *scanning*. Sebaliknya, jika langsung ditumpuk di tabel, tabel akan padat dan mengganggu pembacaan masa berlaku.

2. **Mengapa memilih A2 (Halaman Penuh 4 Blok + Status Dasar Hukum Eksplisit pada K02)?**
   - **Celah SRS:** AC 4 & Aturan Bisnis SRS menegaskan bahwa kegiatan dapat berjalan **dengan MoU maupun tanpa MoU**, serta memuat narasi substantif (*deskripsi*, *hasil kegiatan*, *jumlah peserta*). Namun belum teruji apakah Kaprodi nyaman membuka halaman penuh 4 blok dan apakah kejelasan label `Dilaksanakan Tanpa MoU` benar-benar menjawab keraguan administratif mereka.
   - **Risiko jika salah:** Jika Kaprodi hanya ingin melirik sekilas (*quick glance*) lalu berpindah ke kegiatan lain, halaman penuh terasa berat (*pogo-sticking*). Namun jika pakai modal kecil, narasi deskripsi dan hasil kegiatan terpotong.

3. **Mengapa memilih A3 (Batas 2–4 Kandidat via Floating Tray + Matriks Berdampingan pada K03)?**
   - **Celah SRS:** AC 4 hanya menyebut *"membandingkan beberapa partner"* tanpa menyebut jumlah maksimal kandidat. Keputusan membatasi **2–4 partner** didasarkan pada *Miller's Law* (*working memory limit*) dan keterbacaan 6 atribut kualitatif (AC 5) di layar `1440px`.
   - **Risiko jika salah:** Jika Kaprodi di dunia nyata biasa mengekspor atau membandingkan 10–15 universitas sekaligus dalam format tabel panjang (*spreadsheet-like*), maka mekanisme *Floating Tray* maks. 4 partner akan terasa membatasi dan menjadi *bottleneck* terbesar pada *core value* `K03`.

4. **Mengapa ikut menguji A0 (Pemisahan 3 Menu Sidebar vs Omnisearch)?**
   - **Celah SRS:** SRS memecah kebutuhan menjadi 3 user story (`K01`, `K02`, `K03`), namun ini keputusan arsitektur informasi paling hulu (*Prioritas 2 Global*). Jika salah di pintu masuk navigasi, seluruh skenario di bawahnya ikut terdampak karena tester bisa salah masuk menu.

---

## 3. Pemetaan Asumsi ke Hi-Fi Prototype & Kriteria Uji (Bahan Wajib Presentasi Poin 2)

*Catatan Panduan UCP 3 Poin 2: "FOKUS pada menerangkan bagaimana hi-fi prototype yang dibuat mampu digunakan untuk menguji asumsi yang dipilih di POIN 1."*

| Asumsi | Layar Figma (`Page 72:503`) yang Menguji | Mekanisme Interaktif di Prototype | Indikator Asumsi **Tervalidasi** | Indikator Asumsi **Terbantahkan** |
| :---: | :--- | :--- | :--- | :--- |
| **A1 (K01)** | `K01.1` (`73:503`) → `K01.1b` (`74:1356`) → `K01.2` (`73:721`) & `K01.2b` (`83:1664`) + `K01.1c` (`83:2103`) | Filter dropdown (`Negara`, `Ruang Lingkup`, `Status`) menyaring tabel utama; klik `Lihat Detail` memunculkan *Side Drawer 560px* (animasi slide-in) berisi info legalitas + tabel riwayat kegiatan/prodi pengguna + *cross-link* ke `K02.2` & `K04.1`; klik `×`/backdrop menutup drawer tanpa kehilangan konteks tabel. | • ≥ 2 dari 3 tester menemukan riwayat prodi pengguna dalam < 45 detik.<br>• *Misclick* rendah di tabel utama.<br>• Tester menilai *Side Drawer* lebih rapi dan menjaga fokus tabel.<br>• Skor SEQ Task 1 ≥ 5,5. | • Tester ragu/bingung harus klik `Lihat Detail` untuk melihat prodi pengguna.<br>• Tester secara eksplisit meminta kolom jumlah/daftar prodi tampil langsung di tabel utama `K01.1`. |
| **A2 (K02)** | `K02.1` (`73:930`) → `K02.1c` (`83:2587`) → `K02.1b` (`74:1506`) → `K02.2` (`74:742`) & `K02.2b` (`83:1879`) | Info banner menegaskan hanya status `Published` yang tampil; 5 filter + popover periode `2025/2026`; klik `Lihat Detail` membuka halaman penuh 2 kolom (4 blok: *Informasi Utama*, *Substansi & Hasil*, *Dasar Hukum/MoU* vs *Dilaksanakan Tanpa MoU*, *Informasi Partner Terlibat* + tombol ke `K04.1`). | • Tester mampu membaca *hasil kegiatan* & membedakan kegiatan *Dengan MoU* vs *Tanpa MoU* tanpa bingung.<br>• Tester merasa layout 4 blok jelas untuk evaluasi replikasi.<br>• Skor SEQ Task 2 ≥ 5,5. | • Tester tidak sadar kegiatan kedua tanpa MoU, atau mengeluh bolak-balik halaman penuh (*pogo-sticking*) dan menginginkan *drawer*/modal. |
| **A3 (K03)** | `K03.1a` (`74:1654`) → `K03.1b` (`74:889`) → `K03.2a` (`74:1172`) → `K03.2b` (`74:1885`) → `K04.1` (`83:1282`) | 4 dropdown kriteria kebutuhan; checkbox `Bandingkan` pada kartu partner memunculkan *Floating Comparison Tray* (spring slide-up, `3/4 terpilih`); klik `Bandingkan Partner` membuka matriks berdampingan 6 atribut AC 5; tombol `+ Tambah Partner` menguji batas maks. `4/4`; tombol `Lihat Rekam Jejak` menuju `K04.1`. | • Tester berhasil menyaring, memilih 3–4 partner, dan mengambil keputusan rekomendasi dengan percaya diri.<br>• Tester menilai batas 2–4 partner berdampingan sudah memadai & mudah dibaca.<br>• Skor SEQ Task 3 ≥ 5,5. | • Tester tidak menyadari *Floating Tray* di bawah layar.<br>• Tester menyatakan butuh membandingkan > 4 partner sekaligus dalam bentuk tabel panjang (*data grid*). |
| **A0 (Global)** | *Left Vertical Sidebar* pada seluruh layar `72:503` (`Daftar MoU`, `Kegiatan Kerja Sama`, `Eksplorasi Partner`, `Laporan Prodi Saya`) | Perpindahan langsung antar-menu dari sidebar yang persisten di setiap layar (`240px`, indikator menu aktif biru `#3676E0` + latar `#EBF3FE`). | • ≥ 2 dari 3 tester langsung mengklik menu sidebar yang tepat saat berpindah dari Task 1 → Task 2 → Task 3 tanpa salah menu. | • Tester salah memilih menu (mis. mencari referensi kegiatan di `Daftar MoU` atau `Eksplorasi Partner`) dan mengusulkan 1 kotak pencarian global. |
