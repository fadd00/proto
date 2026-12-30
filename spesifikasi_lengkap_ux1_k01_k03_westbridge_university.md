# Spesifikasi Lengkap UX Desainer 1 (K01 – K03)
## Sistem Informasi Internasionalisasi Westbridge University (WU)

**Peran Pengguna**: Ketua Prodi  
**Cakupan User Story**: K01, K02, K03  
**Dokumen Acuan Tunggal (*Source of Truth*)**: SRS Final Project Prototyping 2026/2027 – Westbridge University  
**Prinsip Perancangan**: Seluruh struktur informasi (*Information Architecture*), alur interaksi (*Interaction Design*), dan rancangan *wireframe* (*Skeleton Design*) diturunkan langsung dari *User Story*, *Acceptance Criteria*, dan *Catatan Aturan Bisnis* pada SRS tanpa menambahkan fitur, komponen, atau halaman yang tidak dibutuhkan.

---

# 1. Ketentuan SRS (Source of Truth) — K01 sampai K03

## 1.1 Konteks Sistem
Westbridge University (WU) adalah kampus swasta di Bandung yang menyelenggarakan berbagai kegiatan mobilitas internasional (mengirim dan mendatangkan dosen serta mahasiswa dari universitas luar negeri) dan melakukan penandatanganan kerja sama (MoU) dengan universitas mitra. Sistem informasi ini dibangun untuk mengelola proses internasionalisasi tersebut, termasuk mendukung **Ketua Prodi** dalam meninjau dasar kerja sama (K01), mencari referensi kegiatan prodi lain (K02), serta mencari dan membandingkan partner potensial (K03).

## 1.2 User Story & Acceptance Criteria Lengkap (K01 – K03)

| Kode | User Story | Acceptance Criteria (Wajib Dipenuhi) |
| :--- | :--- | :--- |
| **K01** | Saya bisa melihat MoU yang dimiliki kampus agar saya mengetahui partner yang sudah memiliki dasar kerja sama dengan universitas. | 1. Ketua Prodi dapat melihat MoU yang dimiliki universitas.<br>2. Informasi MoU menampilkan **nama partner, negara, ruang lingkup kerja sama, tanggal mulai, tanggal berakhir, dan status masa berlaku**.<br>3. Ketua Prodi dapat mencari MoU berdasarkan **nama partner**.<br>4. Ketua Prodi dapat mengetahui MoU berdasarkan **negara, ruang lingkup kerja sama, dan status masa berlaku**.<br>5. Ketua Prodi dapat mengetahui **kegiatan dan prodi lain yang pernah menggunakan suatu MoU**. |
| **K02** | Saya bisa melihat kegiatan kerja sama yang telah dilakukan prodi lain agar saya mendapat referensi program dan partner yang dapat diterapkan pada prodi saya. | 1. Ketua Prodi dapat melihat kegiatan kerja sama yang telah dilaporkan oleh seluruh prodi di WU.<br>2. Informasi kegiatan terdiri atas **nama kegiatan, prodi pelaksana, partner, negara, jenis kegiatan, dan tanggal pelaksanaan**.<br>3. Ketua Prodi dapat mencari kegiatan berdasarkan **prodi, partner, negara, jenis kegiatan, dan periode pelaksanaan**.<br>4. Ketua Prodi dapat mengetahui **deskripsi, bidang kerja sama, jumlah peserta, hasil kegiatan, dan MoU yang digunakan jika ada**.<br>5. Ketua Prodi dapat melihat **informasi partner yang terlibat dalam kegiatan**.<br>6. **Hanya kegiatan berstatus Published** yang dapat digunakan sebagai referensi oleh prodi lain. |
| **K03** | Saya bisa mencari dan membandingkan partner berdasarkan kebutuhan kegiatan prodi agar saya dapat menentukan partner yang potensial untuk diajak bekerja sama. | 1. Ketua Prodi dapat mencari partner berdasarkan **bidang kerja sama, jenis kegiatan yang direncanakan, negara, dan status MoU**.<br>2. Ketua Prodi dapat mengetahui **negara, bidang kerja sama, jumlah kegiatan sebelumnya dengan WU, dan status MoU** dari partner yang sesuai dengan kebutuhan.<br>3. Ketua Prodi dapat melihat **informasi lebih lengkap mengenai partner** yang sedang dipertimbangkan.<br>4. Ketua Prodi dapat **membandingkan beberapa partner**.<br>5. Informasi yang dapat dibandingkan meliputi **bidang kerja sama, negara, status MoU, jenis kegiatan yang pernah dilakukan, jumlah kegiatan, dan prodi WU yang pernah bekerja sama**. |

## 1.3 Catatan & Aturan Bisnis SRS yang Berlaku untuk K01 – K03
1. **Status Kegiatan Kerja Sama (Berlaku pada K02)**:
   * **Draft**: Laporan kegiatan masih dalam proses pengisian; **belum digunakan** sebagai referensi oleh prodi lain.
   * **Published**: Laporan kegiatan telah selesai; **satu-satunya status** yang tampil sebagai referensi di K02 dan dihitung dalam riwayat kegiatan.
2. **Hubungan Kegiatan Kerja Sama dan MoU (Berlaku pada K01 – K03)**:
   * Kegiatan kerja sama **tidak wajib** memiliki MoU.
   * Suatu kegiatan dapat dilaksanakan bersama partner yang: (a) memiliki MoU yang masih berlaku, (b) pernah memiliki MoU tetapi masa berlakunya telah berakhir, atau (c) belum memiliki MoU dengan WU.
   * Apabila kegiatan menggunakan MoU, MoU tersebut dicantumkan; apabila tidak, sistem tetap menampilkan kegiatan tersebut tanpa MoU.
3. **Masa Berlaku MoU (Berlaku pada K01, K03)**:
   * Ditentukan berdasarkan **tanggal mulai** dan **tanggal berakhir** dokumen MoU.
   * MoU yang masa berlakunya telah berakhir tetap disimpan sebagai riwayat kerja sama.
   * Status masa berlaku MoU berbeda dengan status keaktifan partner.
4. **Taksonomi Baku 8 Jenis Kegiatan Kerja Sama (Berlaku pada K02, K03 — Setiap kegiatan memiliki 1 jenis utama)**:
   * *Student Exchange*, *Lecturer Exchange*, *Guest Lecture*, *Joint Research*, *Joint Publication*, *International Seminar/Conference*, *Community Service*, *Short Course / Summer Program*.
5. **Taksonomi Baku 8 Bidang Kerja Sama (Berlaku pada K02, K03 — Satu partner dapat memiliki >1 bidang)**:
   * *Teknologi Informasi*, *Teknik*, *Sains*, *Bisnis dan Manajemen*, *Pendidikan*, *Kesehatan*, *Sosial dan Humaniora*, *Seni dan Desain*.

---

# 2. Information Architecture (IA) — UX Desainer 1

Bagian ini memetakan pengelompokan informasi domain secara murni (*bukan sitemap*, bebas istilah *interface* dan *CRUD*).

## 2.1 Taxonomy Tree Diagram (PlantUML WBS)

### A. Taksonomi Informasi K01 (Dokumen MoU & Riwayat Pemanfaatan)
```plantuml
@startwbs
title Taksonomi Informasi K01: Informasi Dokumen MoU & Riwayat Pemanfaatan

* Informasi Dokumen MoU (K01)
** Informasi Legalitas Dokumen
*** Identitas Kemitraan
**** Nama Partner
**** Negara Asal Partner
*** Ruang Lingkup Kerja Sama
*** Masa Berlaku Dokumen
**** Tanggal Mulai Berlaku
**** Tanggal Berakhir Berlaku
**** Status Masa Berlaku
***** Aktif
***** Berakhir
** Riwayat Pemanfaatan Dokumen
*** Program Studi Pengguna MoU
**** Nama Program Studi Pelaksana
*** Kegiatan Kerja Sama Pengguna MoU
**** Nama Kegiatan
**** Jenis Kegiatan Utama
**** Tanggal Pelaksanaan
@endwbs
```

### B. Taksonomi Informasi K02 (Referensi Kegiatan Kerja Sama)
```plantuml
@startwbs
title Taksonomi Informasi K02: Informasi Referensi Kegiatan Kerja Sama

* Informasi Referensi Kegiatan Kerja Sama (K02)
** Identitas Pelaksanaan Kegiatan
*** Nama Kegiatan
*** Program Studi Pelaksana
*** Tanggal Pelaksanaan
*** Periode Pelaksanaan (Tahun Akademik)
*** Status Laporan Kegiatan
**** Published (Terverifikasi Lengkap)
** Entitas Kemitraan Terlibat
*** Nama Partner
*** Negara Asal Partner
** Substansi dan Capaian Kegiatan
*** Jenis Kegiatan Utama (1 dari 8 Jenis WU)
*** Bidang Kerja Sama (1 atau lebih dari 8 Bidang WU)
*** Jumlah Peserta
*** Deskripsi Pelaksanaan Kegiatan
*** Hasil dan Dampak Kegiatan
** Dasar Hukum Pelaksanaan
*** Penggunaan Dokumen MoU
**** Identitas MoU Terdaftar yang Digunakan
**** Keterangan Dilaksanakan Tanpa MoU
@endwbs
```

### C. Taksonomi Informasi K03 (Kebutuhan, Kandidat, & Matriks Komparasi Partner)
```plantuml
@startwbs
title Taksonomi Informasi K03: Informasi Kebutuhan, Kandidat, & Matriks Komparasi Partner

* Informasi Seleksi & Komparasi Partner (K03)
** Kriteria Kebutuhan Rencana Kegiatan
*** Bidang Kerja Sama yang Dibutuhkan (8 Bidang)
*** Jenis Kegiatan yang Direncanakan (8 Jenis)
*** Negara Sasaran yang Dituju
*** Status Masa Berlaku MoU yang Diinginkan
** Informasi Ringkasan Kandidat Partner
*** Identitas Institusi
**** Nama Partner
**** Negara Asal Partner
*** Cakupan Bidang Kerja Sama
*** Status Masa Berlaku MoU Saat Ini
*** Akumulasi Kegiatan Sebelumnya bersama WU
** Informasi Matriks Komparasi Partner
*** Komparasi Karakteristik Institusi
**** Negara Asal Partner
**** Cakupan Bidang Kerja Sama
*** Komparasi Kesiapan Hukum
**** Status Masa Berlaku MoU Saat Ini
*** Komparasi Rekam Jejak Historis bersama WU
**** Jenis Kegiatan yang Pernah Dilakukan
**** Jumlah Kegiatan Sebelumnya (Published)
**** Daftar Program Studi WU yang Pernah Bekerja Sama
@endwbs
```

## 2.2 Tabel Metadata & Labeling Terintegrasi (K01 – K03)

Tabel ini menjaga konsistensi penamaan label antara Information Architecture, Interaction Design, dan Wireframe:

| Entitas/Metadata | Label | Tipe Data | Value/Nilai |
| :--- | :--- | :--- | :--- |
| Partner.nama | Nama Partner | String | Nanyang Technological University |
| Partner.negara | Negara | String | Singapura |
| Partner.kontak | Informasi Kontak Institusi | String | international@ntu.edu.sg |
| Partner.bidang | Bidang Kerja Sama | Set of Enum | Teknologi Informasi, Teknik |
| Partner.jumlah_kegiatan | Jumlah Kegiatan Sebelumnya | Integer | 4 Kegiatan |
| Partner.riwayat_prodi | Prodi WU yang Pernah Bekerja Sama | List of String | Teknik Informatika, Sistem Informasi |
| Partner.riwayat_jenis | Jenis Kegiatan yang Pernah Dilakukan | List of Enum | Student Exchange, Joint Research |
| MoU.ruang_lingkup | Ruang Lingkup Kerja Sama | String | Pertukaran Mahasiswa, Dosen, dan Riset Bersama |
| MoU.tanggal_mulai | Tanggal Mulai | Date | 15/08/2023 |
| MoU.tanggal_berakhir | Tanggal Berakhir | Date | 14/08/2028 |
| MoU.status | Status Masa Berlaku | Enum | Aktif |
| Kegiatan.nama | Nama Kegiatan | String | Summer Course on Artificial Intelligence 2026 |
| Kegiatan.prodi | Prodi Pelaksana | String | Teknik Informatika |
| Kegiatan.jenis | Jenis Kegiatan | Enum | Short Course / Summer Program |
| Kegiatan.tanggal | Tanggal Pelaksanaan | Date | 10/07/2026 |
| Kegiatan.periode | Periode Pelaksanaan | String | 2025/2026 |
| Kegiatan.status_laporan | Status Laporan Kegiatan | Enum | Published |
| Kegiatan.peserta | Jumlah Peserta | Integer | 45 Peserta |
| Kegiatan.deskripsi | Deskripsi Kegiatan | Text | Program perkuliahan intensif dan lokakarya AI selama dua minggu |
| Kegiatan.bidang | Bidang Kerja Sama | Set of Enum | Teknologi Informasi |
| Kegiatan.hasil | Hasil Kegiatan | Text | Publikasi 3 artikel ilmiah bersama dan transfer kredit 2 SKS |
| Kegiatan.dasar_hukum | Dasar Hukum Kegiatan | String | MoU No. WU/NTU/2023/01 |
| Kriteria.bidang_rencana | Bidang Kerja Sama yang Dibutuhkan | Enum | Teknologi Informasi |
| Kriteria.jenis_rencana | Jenis Kegiatan yang Direncanakan | Enum | Student Exchange |
| Kriteria.negara_tujuan | Negara Sasaran | String | Jepang |
| Kriteria.status_mou | Status MoU yang Diinginkan | Enum | Aktif |

## 2.3 Information Priority per User Story

### A. Prioritas Informasi K01 (Melihat MoU Kampus)
| Tingkat Prioritas | Informasi / Atribut | Alasan Penentuan Prioritas |
| :--- | :--- | :--- |
| **Prioritas 1 (Utama)** | Status Masa Berlaku, Nama Partner, Ruang Lingkup Kerja Sama | Penentu awal apakah dasar kerja sama masih aktif dan mencakup jenis program yang direncanakan. |
| **Prioritas 2 (Pendukung)** | Negara, Tanggal Mulai, Tanggal Berakhir | Verifikasi lokasi geografis mitra dan sisa durasi keberlakuan dokumen MoU. |
| **Prioritas 3 (Rincian)** | Daftar Prodi Pengguna MoU, Daftar Kegiatan Pengguna MoU (Nama, Jenis, Tanggal) | Validasi empiris (*social proof*) bahwa MoU benar-benar aktif dipakai prodi lain di WU. |

### B. Prioritas Informasi K02 (Melihat Kegiatan Kerja Sama Prodi Lain)
| Tingkat Prioritas | Informasi / Atribut | Alasan Penentuan Prioritas |
| :--- | :--- | :--- |
| **Prioritas 1 (Utama)** | Nama Kegiatan, Jenis Kegiatan Utama, Prodi Pelaksana, Partner, Negara | Atribut pemindaian cepat (*scanning*) untuk menemukan kesesuaian rumpun prodi dan bentuk kegiatan. |
| **Prioritas 2 (Pendukung)** | Deskripsi Kegiatan, Hasil Kegiatan, Jumlah Peserta, Bidang Kerja Sama, Tanggal & Periode | Evaluasi kelayakan teknis, skala peserta, dan luaran nyata sebelum program direplikasi. |
| **Prioritas 3 (Rincian)** | Dasar Hukum (MoU yang digunakan / Tanpa MoU), Informasi Partner Terlibat | Kejelasan kebutuhan legalitas dan langkah lanjut menuju profil partner (K04). |

### C. Prioritas Informasi K03 (Mencari dan Membandingkan Partner)
| Tingkat Prioritas | Informasi / Atribut | Alasan Penentuan Prioritas |
| :--- | :--- | :--- |
| **Prioritas 1 (Utama)** | Bidang Kerja Sama, Negara, Status Masa Berlaku MoU Saat Ini | Kriteria eliminasi awal agar kandidat yang tidak cocok langsung tersaring keluar. |
| **Prioritas 2 (Pendukung)** | Jumlah Kegiatan Sebelumnya (Published), Jenis Kegiatan yang Pernah Dilakukan, Prodi WU yang Pernah Bekerja Sama | Dimensi inti pada matriks komparasi untuk menilai pengalaman nyata partner bersama WU. |
| **Prioritas 3 (Rincian)** | Informasi Lengkap Partner & Kontak Institusi (tautan ke K04) | Dibutuhkan setelah perbandingan selesai untuk menjajaki komunikasi dengan partner terpilih. |

---

# 3. Interaction Design — Activity Diagram dengan Respons Sistem (PlantUML)

Setiap *User Story* dipecah menjadi **1 Flow Besar (Makro)** dan **3 Sub-Flow (Mikro)** menggunakan *swimlane* `Ketua Prodi` dan `Sistem`, bebas istilah *interface* dan aksi *CRUD*.

## 3.1 Activity Diagram K01 — Melihat MoU Kampus

### Flow Besar K01
```plantuml
@startuml
title K01 - Flow Besar: Melihat MoU Kampus

|#E8F0FE|Ketua Prodi|
start
:Buka daftar MoU;

|#F1F3F4|Sistem|
:Sajikan daftar MoU universitas;

|Ketua Prodi|
:Cari atau saring MoU;

|Sistem|
:Sajikan hasil pencarian / penyaringan MoU;

|Ketua Prodi|
:Pilih salah satu MoU;

|Sistem|
:Sajikan rincian dokumen & riwayat pemanfaatan MoU;

|Ketua Prodi|
:Pelajari rincian dokumen & riwayat kegiatan prodi lain;
stop
@enduml
```

### Sub-Flow K01.1 — Buka & Eksplorasi Daftar MoU (AC 1, AC 2)
```plantuml
@startuml
title K01 - Sub-Flow 1: Buka & Eksplorasi Daftar MoU

|#E8F0FE|Ketua Prodi|
start
:Buka daftar MoU;

|#F1F3F4|Sistem|
:Ambil seluruh arsip data MoU milik universitas;
:Sajikan daftar MoU dengan informasi:
- Nama partner
- Negara
- Ruang lingkup kerja sama
- Tanggal mulai & tanggal berakhir
- Status masa berlaku (Aktif / Berakhir);

|Ketua Prodi|
:Lihat daftar MoU yang dimiliki universitas;
stop
@enduml
```

### Sub-Flow K01.2 — Cari & Saring MoU (AC 3, AC 4)
```plantuml
@startuml
title K01 - Sub-Flow 2: Cari & Saring MoU

|#E8F0FE|Ketua Prodi|
start
if (Pilih Cara Menemukan MoU) then (Pencarian Nama)
  :Masukkan nama partner;
  |#F1F3F4|Sistem|
  :Cocokkan kata kunci nama partner;
  :Sajikan daftar MoU yang sesuai nama partner;
else (Penyaringan Kriteria)
  |Ketua Prodi|
  :Tentukan parameter kriteria:
  - Negara
  - Ruang lingkup kerja sama
  - Status masa berlaku (Aktif / Berakhir);
  |Sistem|
  :Filter data MoU berdasarkan kriteria terpilih;
  :Sajikan daftar MoU yang memenuhi kriteria;
endif

|Ketua Prodi|
:Tinjau hasil daftar MoU yang telah dipersempit;
stop
@enduml
```

### Sub-Flow K01.3 — Lihat Rincian Dokumen & Riwayat Pemanfaatan (AC 5)
```plantuml
@startuml
title K01 - Sub-Flow 3: Lihat Rincian Dokumen & Riwayat Pemanfaatan

|#E8F0FE|Ketua Prodi|
start
:Pilih salah satu MoU yang ingin diperiksa;

|#F1F3F4|Sistem|
:Ambil data lengkap dokumen MoU dan riwayat kegiatannya;
:Sajikan rincian dokumen MoU:
- Nama partner & negara
- Ruang lingkup kerja sama
- Tanggal mulai, tanggal berakhir, & status masa berlaku;
:Sajikan riwayat pemanfaatan MoU:
- Daftar kegiatan yang pernah menggunakan MoU
- Nama prodi lain yang pernah menggunakan MoU
- Jenis kegiatan & tanggal pelaksanaan;

|Ketua Prodi|
:Periksa rincian dokumen & histori pemanfaatan prodi lain;
stop
@enduml
```

---

## 3.2 Activity Diagram K02 — Melihat Kegiatan Kerja Sama Prodi Lain

### Flow Besar K02
```plantuml
@startuml
title K02 - Flow Besar: Melihat Kegiatan Kerja Sama Prodi Lain

|#E8F0FE|Ketua Prodi|
start
:Buka daftar kegiatan kerja sama;

|#F1F3F4|Sistem|
:Terapkan filter status Published;
:Sajikan daftar kegiatan kerja sama seluruh prodi di WU;

|Ketua Prodi|
:Saring kegiatan kerja sama;

|Sistem|
:Sajikan daftar kegiatan hasil penyaringan;

|Ketua Prodi|
:Pilih salah satu kegiatan;

|Sistem|
:Sajikan rincian lengkap kegiatan & informasi partner terlibat;

|Ketua Prodi|
:Pelajari rincian kegiatan sebagai referensi program;
stop
@enduml
```

### Sub-Flow K02.1 — Buka & Eksplorasi Referensi Kegiatan (AC 1, AC 2, AC 6)
```plantuml
@startuml
title K02 - Sub-Flow 1: Buka & Eksplorasi Referensi Kegiatan

|#E8F0FE|Ketua Prodi|
start
:Buka daftar kegiatan kerja sama;

|#F1F3F4|Sistem|
:Filter otomatis data kegiatan:
Hanya ambil kegiatan berstatus Published dari seluruh prodi di WU;
:Sajikan daftar kegiatan kerja sama dengan atribut:
- Nama kegiatan
- Prodi pelaksana
- Partner
- Negara
- Jenis kegiatan utama (1 dari 8 jenis)
- Tanggal pelaksanaan;

|Ketua Prodi|
:Lihat daftar kegiatan kerja sama yang telah dilaporkan prodi lain;
stop
@enduml
```

### Sub-Flow K02.2 — Saring Kegiatan Prodi Lain (AC 3)
```plantuml
@startuml
title K02 - Sub-Flow 2: Saring Kegiatan Prodi Lain

|#E8F0FE|Ketua Prodi|
start
:Tentukan parameter penyaringan kegiatan:
- Prodi pelaksana
- Partner
- Negara
- Jenis kegiatan
- Periode pelaksanaan;

|#F1F3F4|Sistem|
:Proses penyaringan pada data kegiatan berstatus Published;
:Sajikan daftar kegiatan yang sesuai dengan kriteria penyaringan;

|Ketua Prodi|
:Tinjau hasil daftar kegiatan yang telah disaring;
stop
@enduml
```

### Sub-Flow K02.3 — Lihat Rincian Kegiatan & Mitra Terlibat (AC 4, AC 5)
```plantuml
@startuml
title K02 - Sub-Flow 3: Lihat Rincian Kegiatan & Mitra Terlibat

|#E8F0FE|Ketua Prodi|
start
:Pilih salah satu kegiatan yang ingin dipelajari;

|#F1F3F4|Sistem|
:Ambil data lengkap kegiatan dan informasi mitra terkait;
:Sajikan rincian lengkap kegiatan:
- Nama kegiatan, prodi pelaksana, partner, negara, tanggal, & peserta
- Deskripsi singkat kegiatan
- Bidang kerja sama (1 atau lebih dari 8 bidang)
- Hasil kegiatan
- Dasar hukum (MoU yang digunakan atau Dilaksanakan Tanpa MoU);
:Sajikan informasi partner yang terlibat dalam kegiatan;

|Ketua Prodi|
:Pelajari rincian substansi kegiatan & profil partner terlibat;
stop
@enduml
```

---

## 3.3 Activity Diagram K03 — Mencari dan Membandingkan Partner

### Flow Besar K03
```plantuml
@startuml
title K03 - Flow Besar: Mencari dan Membandingkan Partner

|#E8F0FE|Ketua Prodi|
start
:Buka pencarian partner;
:Tentukan kriteria kebutuhan kegiatan prodi;

|#F1F3F4|Sistem|
:Sajikan daftar partner yang sesuai dengan kebutuhan;

|Ketua Prodi|
if (Pilih Cara Evaluasi) then (Inspeksi Satu Partner)
  :Pilih satu partner yang dipertimbangkan;
  |Sistem|
  :Sajikan informasi lebih lengkap mengenai partner;
  |Ketua Prodi|
  :Pelajari profil mendalam partner;
else (Komparasi Beberapa Partner)
  :Tandai beberapa partner yang ingin dibandingkan;
  :Ajukan perbandingan partner;
  |Sistem|
  :Sajikan perbandingan berdampingan pada 6 atribut;
  |Ketua Prodi|
  :Evaluasi perbandingan untuk menentukan partner potensial;
endif

stop
@enduml
```

### Sub-Flow K03.1 — Cari Partner Sesuai Kebutuhan (AC 1, AC 2)
```plantuml
@startuml
title K03 - Sub-Flow 1: Cari Partner Sesuai Kebutuhan

|#E8F0FE|Ketua Prodi|
start
:Buka pencarian partner;
:Tentukan parameter kebutuhan kegiatan:
- Bidang kerja sama
- Jenis kegiatan yang direncanakan
- Negara
- Status MoU;

|#F1F3F4|Sistem|
:Cocokkan parameter kebutuhan dengan data partner;
:Sajikan daftar partner yang sesuai kebutuhan dengan informasi:
- Nama partner
- Negara
- Bidang kerja sama
- Jumlah kegiatan sebelumnya dengan WU (Published)
- Status MoU saat ini;

|Ketua Prodi|
:Tinjau daftar partner yang sesuai dengan kebutuhan prodi;
stop
@enduml
```

### Sub-Flow K03.2 — Lihat Informasi Lengkap Partner (AC 3)
```plantuml
@startuml
title K03 - Sub-Flow 2: Lihat Informasi Lengkap Partner

|#E8F0FE|Ketua Prodi|
start
:Pilih salah satu partner yang sedang dipertimbangkan;

|#F1F3F4|Sistem|
:Ambil profil lengkap dan riwayat rekam jejak partner;
:Sajikan informasi lebih lengkap mengenai partner:
- Profil institusi, negara, dan kontak institusi jika tersedia
- Status dan masa berlaku MoU (aktif maupun pernah berlaku)
- Riwayat kegiatan kerja sama sebelumnya bersama prodi WU;

|Ketua Prodi|
:Pelajari rekam jejak lengkap partner yang dipertimbangkan;
stop
@enduml
```

### Sub-Flow K03.3 — Bandingkan Beberapa Partner (AC 4, AC 5)
```plantuml
@startuml
title K03 - Sub-Flow 3: Bandingkan Beberapa Partner

|#E8F0FE|Ketua Prodi|
start
:Tandai beberapa partner yang sedang dipertimbangkan (2 hingga 4 partner);

|#F1F3F4|Sistem|
:Kunci daftar partner yang ditandai;

|Ketua Prodi|
:Ajukan perbandingan partner yang ditandai;

|#F1F3F4|Sistem|
:Ambil data pembanding dari seluruh partner terpilih;
:Sajikan perbandingan berdampingan yang menyelaraskan 6 atribut:
1. Bidang kerja sama
2. Negara
3. Status MoU
4. Jenis kegiatan yang pernah dilakukan
5. Jumlah kegiatan
6. Prodi WU yang pernah bekerja sama;

|Ketua Prodi|
:Bandingkan kelebihan dan kekurangan antar-partner secara berdampingan;
:Tentukan partner yang paling potensial untuk diajak bekerja sama;
stop
@enduml
```

---

# 4. Skeleton Design (Spesifikasi Wireframe Ketat K01 – K03)

Wireframe dirancang dalam gaya **low-to-mid fidelity grayscale** (monokrom, 1px solid border, tanpa warna merek, tanpa ilustrasi/foto, tanpa dekorasi berlebih) dan **hanya memuat elemen yang secara langsung memetakan Acceptance Criteria SRS**.

## 4.1 Kerangka Navigasi Global Ketua Prodi
* **Left Vertical Sidebar (240px)** yang konsisten di seluruh 6 layar:
  * Identitas Sistem: `Sistem Internasionalisasi WU` + penanda peran `Ketua Prodi`.
  * 4 Menu Utama sesuai cakupan peran Ketua Prodi: `Daftar MoU` (K01), `Kegiatan Kerja Sama` (K02), `Eksplorasi Partner` (K03), `Laporan Prodi Saya` (K05).
  * *Catatan*: K04 tidak menjadi menu mandiri di sidebar melainkan diakses melalui *cross-link* kontekstual dari K01, K02, dan K03.

## 4.2 Pemetaan Elemen Wireframe terhadap Acceptance Criteria

### A. Wireframe K01 — 2 Layar
| Layar | Elemen Wireframe yang Wajib Ada | Pemetaan ke SRS / AC |
| :--- | :--- | :--- |
| **Layar K01.1: Daftar MoU Universitas** | 1. Judul halaman `Daftar MoU Universitas`.<br>2. Kolom pencarian teks: `Cari berdasarkan Nama Partner...`.<br>3. Tiga dropdown filter: `Negara`, `Ruang Lingkup Kerja Sama`, `Status Masa Berlaku` + tombol `Reset Filter`.<br>4. Tabel 7 kolom: `Nama Partner`, `Negara`, `Ruang Lingkup Kerja Sama`, `Tanggal Mulai`, `Tanggal Berakhir`, `Status Masa Berlaku` (pill `Aktif` / `Berakhir`), dan tautan `Lihat Detail`.<br>5. Paginasi sederhana di bawah tabel. | AC 1 (lihat MoU)<br>AC 2 (6 atribut MoU)<br>AC 3 (cari nama partner)<br>AC 4 (filter negara, ruang lingkup, status) |
| **Layar K01.2: Side Drawer Detail MoU** | 1. Latar belakang tabel diredupkan (*overlay* abu-abu transparan) dengan panel geser kanan (*Side Drawer* 560px).<br>2. **Blok 1 (Informasi Dokumen MoU)**: Status Masa Berlaku, Nama Partner + tautan `Lihat Profil Partner ->` (ke K04), Negara, Ruang Lingkup Kerja Sama, Tanggal Mulai, Tanggal Berakhir.<br>3. **Blok 2 (Riwayat Pemanfaatan MoU)**: Tabel ringkas 4 kolom (`Nama Kegiatan` [tautan ke K02], `Prodi Pelaksana`, `Jenis Kegiatan`, `Tanggal Pelaksanaan`). | AC 2 (rincian MoU)<br>AC 5 (kegiatan & prodi lain pengguna MoU) |

### B. Wireframe K02 — 2 Layar
| Layar | Elemen Wireframe yang Wajib Ada | Pemetaan ke SRS / AC |
| :--- | :--- | :--- |
| **Layar K02.1: Referensi Kegiatan Kerja Sama** | 1. Judul `Referensi Kegiatan Kerja Sama` + keterangan bahwa hanya kegiatan berstatus `Published` dari seluruh prodi di WU yang ditampilkan.<br>2. Baris penyaringan 5 kriteria: input cari `Partner` (atau nama kegiatan), dropdown `Prodi Pelaksana`, `Negara`, `Jenis Kegiatan`, `Periode Pelaksanaan`, + tombol `Reset Filter`.<br>3. Tabel 7 kolom: `Nama Kegiatan`, `Prodi Pelaksana`, `Partner`, `Negara`, `Jenis Kegiatan`, `Tanggal Pelaksanaan`, dan tautan `Lihat Detail`.<br>4. Paginasi sederhana. | AC 1 (kegiatan seluruh prodi)<br>AC 2 (6 atribut kegiatan)<br>AC 3 (cari 5 kriteria)<br>AC 6 (hanya *Published*) |
| **Layar K02.2: Halaman Penuh Detail Kegiatan** | 1. Tautan `<- Kembali ke Daftar Kegiatan` + judul kegiatan + pill status `Published`.<br>2. **Kolom Kiri (68%)**:<br>   • **Blok 1 (Informasi Utama)**: Prodi Pelaksana, Jenis Kegiatan, Partner, Negara, Tanggal Pelaksanaan, Periode Pelaksanaan, Jumlah Peserta, Bidang Kerja Sama.<br>   • **Blok 2 (Substansi & Hasil)**: Deskripsi Kegiatan dan Hasil Kegiatan.<br>3. **Kolom Kanan (32%)**:<br>   • **Blok 3 (Dasar Hukum / MoU)**: Informasi MoU yang digunakan + tautan `Lihat Detail MoU ->`, atau label `Dilaksanakan Tanpa MoU`.<br>   • **Blok 4 (Informasi Partner Terlibat)**: Nama Partner, Negara, Bidang Kerja Sama, Kontak Institusi, dan tombol `Lihat Profil & Rekam Jejak Partner ->` (ke K04). | AC 2 (atribut utama termasuk Negara)<br>AC 4 (deskripsi, bidang, peserta, hasil, MoU jika ada)<br>AC 5 (informasi partner terlibat) |

### C. Wireframe K03 — 2 Layar
| Layar | Elemen Wireframe yang Wajib Ada | Pemetaan ke SRS / AC |
| :--- | :--- | :--- |
| **Layar K03.1: Pencarian Partner & Seleksi Komparasi** | 1. Judul `Eksplorasi & Komparasi Partner`.<br>2. Kotak 4 dropdown kriteria kebutuhan: `Bidang Kerja Sama`, `Jenis Kegiatan yang Direncanakan`, `Negara`, `Status MoU` + `Reset Filter`.<br>3. Grid kartu partner (2 kolom) di mana setiap kartu hanya menampilkan: Checkbox `[ ] Bandingkan`, badge `Status MoU` (`Aktif` / `Berakhir` / `Belum Ada MoU`), `Nama Partner`, `Negara`, `Jumlah Kegiatan Sebelumnya dengan WU (Published)`, tag `Bidang Kerja Sama`, dan tautan `Lihat Profil Lengkap ->` (ke K04).<br>4. **Floating Comparison Tray** (bilah bawah melayang) berisi daftar 2–4 partner terpilih, tombol `Hapus Semua`, dan tombol `Bandingkan Partner ->`. | AC 1 (4 kriteria kebutuhan)<br>AC 2 (4 atribut hasil pencarian)<br>AC 3 (akses info lengkap partner)<br>AC 4 (memilih beberapa partner) |
| **Layar K03.2: Matriks Perbandingan Partner** | 1. Tautan `<- Kembali ke Hasil Pencarian`, judul `Matriks Perbandingan Partner`, tombol `+ Tambah Partner`.<br>2. Tabel perbandingan berdampingan (*Side-by-Side*): Kolom 1 = label atribut, Kolom 2–4 = partner terpilih (dengan ikon hapus `x`).<br>3. Tepat **6 baris atribut pembanding**: `Negara`, `Bidang Kerja Sama`, `Status Masa Berlaku MoU`, `Jumlah Kegiatan Sebelumnya (Published)`, `Jenis Kegiatan yang Pernah Dilakukan`, dan `Prodi WU yang Pernah Bekerja Sama`.<br>4. Baris aksi bawah: tombol `Lihat Rekam Jejak Lengkap ->` (ke K04) di tiap kolom partner. | AC 4 (membandingkan beberapa partner)<br>AC 5 (6 atribut komparasi wajib) |

## 4.3 Daftar Elemen yang Sengaja TIDAK Ditambahkan pada Wireframe (Strict Scope Guardrail)
Agar wireframe tetap bersih, fokus, dan tidak melenceng dari ketentuan SRS K01–K03, elemen-elemen berikut **sengaja tidak dimasukkan**:
1. **Tidak ada tombol aksi CRUD (*Tambah MoU*, *Edit MoU*, *Hapus MoU*, *Tambah Partner*)**: Peran Ketua Prodi pada K01–K03 murni bersifat *read-only* (eksplorasi, referensi, komparasi). Hak pelaporan hanya ada pada K05.
2. **Tidak ada kartu statistik/KPI ringkasan (*Total MoU*, *Grafik Tren*) di atas tabel K01–K03**: Pemantauan makro dan grafik agregasi merupakan ruang lingkup Kepala Lembaga Kerjasama (LK01–LK06), bukan Ketua Prodi.
3. **Tidak ada tombol *Export PDF/Excel*, *Cetak*, *Bookmark/Favorit*, atau *Share***: Tidak diminta pada satu pun Acceptance Criteria K01–K03.
4. **Tidak ada ikon *Notifikasi*, *Chat/Komentar*, atau *Pengaturan Akun* kompleks di header**: Menghindari gangguan visual (*visual noise*) pada tahap *Skeleton Design*.
5. **Tidak ada filter status *Draft* di K02**: AC 6 secara tegas mengunci bahwa hanya kegiatan *Published* yang boleh dijadikan referensi prodi lain.
6. **Tidak ada kolom tambahan di luar AC 5 pada Matriks Komparasi K03** (seperti peringkat universitas dunia, biaya hidup, atau skor AI): Seluruh baris perbandingan dikunci ketat pada 6 atribut resmi SRS.

---

# 5. Rasionalisasi Desain: Kenapa Harus Memakai Hal Tersebut & Mengapa Tidak Alternatif Lain

## 5.1 Arsitektur Navigasi Global UX 1
| Keputusan Desain | Kenapa Harus Memakai Ini? | Kenapa TIDAK Memakai Alternatif Lain? |
| :--- | :--- | :--- |
| **Pemisahan 3 Menu (K01, K02, K03)** | Intensi kognitif dan objek data ketiganya berbeda: **K01** mencari legalitas dokumen MoU; **K02** mencari ide program dari kegiatan prodi lain; **K03** menyeleksi institusi partner untuk kebutuhan baru. | **Tidak memakai 1 halaman *Omnisearch*** karena parameter filter ketiga entitas saling bertabrakan (filter MoU berbeda dengan filter kegiatan dan kebutuhan partner) sehingga mencampuradukkan hasil pencarian. |
| **Left Vertical Sidebar** | Memberi ruang lega untuk label menu Bahasa Indonesia yang panjang dan menjaga navigasi utama selalu terlihat (*persistent*) saat berpindah antar-modul. | **Tidak memakai *Hamburger Menu*** karena menyembunyikan menu utama dan menambah klik ekstra setiap kali Ketua Prodi berpindah dari K01 ke K02 atau K03. |

## 5.2 Rasionalisasi Fitur K01 (Direktori MoU)
| Fitur / Elemen | Kenapa Dibutuhkan & Kenapa Harus Fitur Ini? | Kenapa TIDAK Memakai Alternatif Lain? |
| :--- | :--- | :--- |
| **Tabel Ringkas (Level 1) + Side Drawer (Level 2)** | Satu MoU dapat dipakai oleh belasan kegiatan lintas-prodi selama bertahun-tahun. Memisahkan atribut legalitas di tabel utama membuat proses *screening* status aktif/berakhir selesai dalam hitungan detik, sementara *Side Drawer* menampilkan riwayat pemakaian tanpa menghilangkan posisi *scroll* dan filter di tabel latar belakang. | **Tidak memakai *Nested/Expandable Row*** karena membuka daftar panjang di dalam sel tabel menyebabkan *layout shift* vertikal yang parah dan mengacaukan pemindaian tanggal. **Tidak memakai *Full-Page Reload*** karena memaksa pengguna menekan tombol *Back* berulang kali (*pogo-sticking*) saat mengecek beberapa MoU. |
| **Search Bar Nama Partner + 3 Dropdown Filter** | Menangani dua pola pencarian nyata: pencarian langsung (*known-item search*) ketika Kaprodi sudah tahu nama kampusnya (AC 3), dan pencarian eksploratif berdasarkan negara, ruang lingkup, atau status (AC 4). | **Tidak memakai dropdown nama partner** karena daftar puluhan hingga ratusan universitas luar negeri terlalu panjang dan lambat digulir dibanding mengetik langsung di *search bar*. |
| **Cross-Link Aktif di Drawer (ke K02 & K04)** | Mencegah *dead-end flow*. Setelah melihat prodi lain pernah memakai MoU tersebut, langkah alami pengguna adalah membuka rincian kegiatan itu (K02) atau profil mitranya (K04) dalam 1 klik. | **Tidak memakai teks statis** karena memaksa pengguna menyalin nama kegiatan/partner lalu mengetiknya ulang secara manual di menu lain. |

## 5.3 Rasionalisasi Fitur K02 (Referensi Kegiatan Prodi Lain)
| Fitur / Elemen | Kenapa Dibutuhkan & Kenapa Harus Fitur Ini? | Kenapa TIDAK Memakai Alternatif Lain? |
| :--- | :--- | :--- |
| **Pre-Filter Otomatis Hanya *Published*** | Memenuhi AC 6 secara mutlak dan menjaga agar katalog referensi hanya memuat kegiatan yang sudah lengkap, valid, dan selesai dilaksanakan. | **Tidak menampilkan *Draft* dengan badge** karena draf masih belum lengkap (bisa saja batal atau belum ada hasil kegiatan) dan merupakan ruang kerja privat prodi pelapor. |
| **Halaman Penuh Detail Kegiatan (*Dedicated View* 4 Blok)** | Detail kegiatan K02 memuat narasi panjang (*Deskripsi* dan *Hasil Kegiatan*), metadata pelaksanaan, dasar hukum MoU, dan info partner. Halaman penuh memberi ruang baca luas layaknya membaca studi kasus. | **Tidak memakai *Pop-up Modal* kecil** karena teks deskripsi dan hasil kegiatan akan terpotong dan memicu *nested scrolling* yang sempit dan tidak nyaman dibaca. |
| **Blok Dasar Hukum Eksplisit ("MoU" / "Tanpa MoU")** | Menjawab langsung keraguan administratif Kaprodi apakah suatu program mensyaratkan MoU atau boleh dijalankan mandiri tanpa MoU sesuai aturan SRS. | **Tidak menyembunyikan blok MoU saat kosong** karena ruang kosong tanpa keterangan membuat pengguna ragu apakah datanya lupa diinput atau memang tanpa MoU. |
| **Kartu Partner Terlibat + Tombol ke K04** | Mewujudkan tujuan utuh User Story K02 (*"mendapat referensi program DAN partner"*), menjembatani fase inspirasi langsung ke fase pemeriksaan rekam jejak partner. | **Tidak menumpuk seluruh histori partner di halaman K02** agar fokus halaman tetap pada satu kegiatan spesifik dan tidak menduplikasi fungsi K04. |

## 5.4 Rasionalisasi Fitur K03 (Pencarian & Komparasi Partner)
| Fitur / Elemen | Kenapa Dibutuhkan & Kenapa Harus Fitur Ini? | Kenapa TIDAK Memakai Alternatif Lain? |
| :--- | :--- | :--- |
| **Pola *Filter-First* (4 Kriteria Kebutuhan)** | Menghindari *decision paralysis* akibat terlalu banyak pilihan mitra; langsung menyaring partner berdasarkan kecocokan kebutuhan akademik dan rencana kegiatan prodi (AC 1). | **Tidak menampilkan daftar acak tanpa filter kebutuhan** karena memaksa pengguna menyortir secara manual dari ratusan universitas yang bidang ilmunya tidak relevan. |
| **Checkbox + *Floating Comparison Tray* (Maks. 2–4 Partner)** | Mematuhi *Miller's Law* (*working memory limit*): manusia sulit membandingkan 6 atribut kompleks pada lebih dari 4 entitas sekaligus. *Checkbox* bekerja cepat dalam 1 klik, dan *Floating Tray* memberi umpan balik visual permanen saat pengguna menggulir daftar kartu. | **Tidak memakai *Drag-and-Drop*** karena beban motoriknya tinggi dan rawan lepas saat layar digulir. **Tidak membandingkan semua hasil filter sekaligus** karena memicu *horizontal scrolling* ekstrem yang menghilangkan kolom pertama saat melihat kolom kelima. |
| **Matriks Perbandingan Berdampingan (*Side-by-Side*)** | Menyelaraskan tepat 6 atribut wajib AC 5 pada baris yang sejajar secara horizontal, sehingga mata dapat membandingkan data kualitatif (seperti daftar prodi WU dan jenis kegiatan sebelumnya) antar-partner secara *apple-to-apple*. | **Tidak memakai *Data Grid* biasa (partner sebagai baris)** karena memaksa mata melompat naik-turun antar-baris berjauhan sambil menghafal isi sel baris sebelumnya. |

---

# 6. Asumsi Level Structure Khusus UX Desainer 1 (Untuk Pengujian)

Asumsi berikut berkaitan langsung dengan keputusan *Level Structure* K01–K03 dan diurutkan berdasarkan tingkat urgensi pengujiannya:

| Prioritas Global | Kode Terkait | Pernyataan Asumsi | Asal-Usul (Celah SRS) | Perubahan Struktur Jika Asumsi Salah |
| :---: | :---: | :--- | :--- | :--- |
| **Prioritas 2** | **K01, K02, K03** | Ketua Prodi memiliki 3 skenario mental model pencarian yang terpisah (cek legalitas MoU, cari ide kegiatan, seleksi mitra) sehingga dipisah menjadi 3 menu utama. | SRS membagi kebutuhan menjadi 3 User Story terpisah, namun belum terverifikasi apakah pengguna di lapangan lebih suka 1 kotak pencarian terpadu. | Ketiga menu dilebur menjadi 1 halaman **Unified Discovery / Omnisearch** dengan tab hasil MoU, Kegiatan, dan Partner. |
| **Prioritas 5** | **K03** | Ketua Prodi menyeleksi partner secara bertahap dengan membandingkan **2 hingga 4 kandidat terkuat** secara berdampingan. | SRS AC 4 meminta perbandingan beberapa partner tanpa menyebut jumlah maksimal kandidat yang biasa dibandingkan sekaligus. | Jika pengguna ingin membandingkan $>10$ partner sekaligus, pola *Floating Tray + Side-by-Side Matrix* diganti menjadi **Full-Screen Sortable Comparison Data Grid**. |
| **Prioritas 14** | **K01** | Ketua Prodi memprioritaskan pemeriksaan status masa berlaku dan ruang lingkup MoU terlebih dahulu sebelum melihat riwayat kegiatan prodi lain di dalam *drawer*. | SRS AC 2 dan AC 5 tidak menetapkan apakah riwayat prodi pengguna harus tampil di level pertama atau level kedua. | Menambahkan kolom ringkasan jumlah/daftar prodi pengguna atau *inline expandable row* langsung di tabel utama K01. |
