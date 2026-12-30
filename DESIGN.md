# DESIGN.md — Panduan Desain Level Skeleton (Google Stitch)
## Sistem Informasi Internasionalisasi Westbridge University (WU)

**Tujuan Dokumen**: Acuan tunggal (*Single Source of Truth*) untuk pembuatan seluruh layar wireframe berikutnya di **Google Stitch** (termasuk kelanjutan modul Ketua Prodi seperti K04/K05 maupun modul peran lain pada proyek SRS Westbridge University).  
**Tahap Desain**: **UCP 2 — Level Skeleton** (*Interface Design, Navigation Design, Information Design*).  
**Fidelitas**: **Low-to-Mid Fidelity Pure Grayscale Wireframe** (monokrom murni, bebas elemen *Level Surface*).

---

## 1. Gambaran Tampilan Visual (*Visual Appearance*)

Seluruh layar yang dihasilkan di Google Stitch wajib memiliki tampilan yang seragam, bersih, tegas, dan **100% monokrom (grayscale)** sehingga perhatian evaluator tertuju pada struktur informasi, navigasi, dan tata letak antarmuka — bukan estetika warna atau dekorasi.

### 1.1 Palet Warna Monokrom (Strict Grayscale Tokens)

| Token / Peran | Kode Hex | Penggunaan Wajib |
| :--- | :--- | :--- |
| **Canvas Utama** | `#FFFFFF` | Latar area konten utama, latar kartu, latar baris tabel, latar side drawer, latar input/dropdown. |
| **Surface Halus** | `#FAFAFA` | Latar kontainer Search & Filter Bar, latar kotak metadata, latar baris aksi bawah matriks. |
| **Surface Sekunder** | `#F5F5F5` | Latar Left Vertical Sidebar (`240px`), latar header tabel (`<thead>`), latar header blok kartu, latar kolom label atribut matriks, latar Floating Tray. |
| **State Aktif / Hover** | `#E5E5E5` / `#EAEAEA` | Latar item menu sidebar yang sedang aktif (`#E5E5E5`) dan efek hover lembut (`#EAEAEA`). |
| **Badge Sekunder** | `#EEEEEE` | Latar pill status non-aktif/riwayat seperti `MoU Berakhir`. |
| **Border Standar** | `#CCCCCC` | Garis tepi `1px solid` untuk sidebar, kartu, tabel, input, dropdown, tombol outline, dan divider utama. |
| **Border Halus** | `#E5E5E5` | Divider internal di dalam kartu atau antar-baris tabel ringkas. |
| **Border Dashed / Muted** | `#888888` | Garis tepi `1px dashed` untuk status belum tersedia (`Belum Ada MoU`) atau `1px solid` untuk pill `Berakhir`. |
| **Teks Sekunder / Label** | `#555555` | Subjudul halaman, label field metadata, menu sidebar non-aktif, informasi paginasi, catatan kaki. |
| **Teks Placeholder / Ikon** | `#777777` | Placeholder input pencarian dan ikon garis monokrom minimal (mis. kaca pembesar). |
| **Teks Utama & Aksen Tegas** | `#111111` | Judul H1/H2, teks isi utama, border aktif sidebar (`3px solid`), border kartu terpilih (`2px solid`), tombol CTA utama, dan border Floating Tray. |
| **Pill Status Aktif** | `#222222` | Latar pill status aktif/terverifikasi (`Aktif`, `MoU Aktif`, `Published`) dengan teks `#FFFFFF`. |
| **Overlay Redup (Backdrop)** | `rgba(17, 17, 17, 0.35)` | Lapisan redup di belakang Side Drawer agar konteks tabel latar tetap terlihat. |

### 1.2 Tipografi (*Typography*)

* **Font Family**: `Inter, sans-serif` (tanpa font dekoratif/serif).
* **Skala Tipografi**:
  * **Page Title (H1)**: `24px`, `font-weight: 700`, `color: #111111`, `letter-spacing: -0.01em`.
  * **Section / Drawer Title (H2)**: `18px–20px`, `font-weight: 700`, `color: #111111`.
  * **Card Block Header**: `12px–13px`, `font-weight: 700`, uppercase atau title case tegas di dalam strip `#F5F5F5`.
  * **Subjudul & Teks Isi (Body)**: `13px–14px`, `font-weight: 400`, `line-height: 1.5`, `#111111` (isi) / `#555555` (deskripsi).
  * **Header Tabel & Label Field**: `11px–12px`, `font-weight: 600`, `#111111` (header tabel) / `#555555` (label metadata).
  * **Isi Sel Tabel & Input**: `12px–13px`, `font-weight: 400–500`, `#111111`.
  * **Pill / Tag / Badge**: `11px–12px`, `font-weight: 500–600`.

### 1.3 Bentuk, Garis, dan Elevasi (*Shape & Borders*)

* **Border Radius**: Seragam `4px` pada seluruh kartu, kontainer tabel, tombol, input, dropdown, dan badge (hindari sudut terlalu membulat/bubble kecuali pill status kecil).
* **Ketebalan Garis**:
  * Standar komponen & tabel: `1px solid #CCCCCC`.
  * Penanda menu aktif di sidebar: `border-left: 3px solid #111111`.
  * Penanda kartu terpilih & Floating Tray: `2px solid #111111`.
  * Penanda status kosong / belum ada MoU: `1px dashed #888888`.
* **Shadow**: **Tanpa drop shadow** di seluruh elemen datar. Pengecualian tunggal hanya untuk pemisahan bidang melayang (Side Drawer / Floating Tray) dengan bayangan sangat tipis (`rgba(0,0,0,0.08)`).

### 1.4 Kerangka Tata Letak Desktop (*Layout Architecture*)

* **Target Viewport**: Desktop `1280px` ke atas (tidak menumpuk ke tampilan mobile).
* **Struktur 2 Bidang Tetap**:
  1. **Persistent Left Vertical Sidebar (`240px`, fixed/flex-shrink-0)**:
     * Latar `#F5F5F5`, `border-right: 1px solid #CCCCCC`.
     * **Blok Identitas Atas**: Judul `Sistem Internasionalisasi WU` (bold), subjudul `Westbridge University` (muted), dan pill peran monokrom sesuai peran aktif (mis. `Ketua Prodi`).
     * **Daftar Menu Vertikal**: Tepat sesuai menu peran pada *Level Structure* (untuk Ketua Prodi: `Daftar MoU`, `Kegiatan Kerja Sama`, `Eksplorasi Partner`, `Laporan Prodi Saya`). Menu aktif wajib diberi latar `#E5E5E5`, `border-left: 3px solid #111111`, dan teks tebal `#111111`.
     * **Tanpa Top Utility Bar**: Tidak ada bar navigasi horizontal atas berisi lonceng notifikasi, chat, atau avatar pengguna.
  2. **Main Content Area (`flex: 1; min-width: 0; padding: 32px; box-sizing: border-box;`)**:
     * Latar `#FFFFFF`, konten dibatasi `max-width: 1200px` dengan jarak vertikal antar-seksi `24px`.

### 1.5 Pustaka Komponen Baku (*Component Patterns*)

| Komponen | Spesifikasi Tampilan |
| :--- | :--- |
| **Search & Filter Bar** | Kontainer `#FAFAFA`, `1px solid #CCCCCC`, `padding: 16px`, **1 baris horizontal utuh** (`display: flex; gap: 8px; align-items: center`). Input & dropdown memakai `min-width: 0; flex: 1`, tombol `Reset Filter` memakai `flex-shrink: 0; white-space: nowrap`. |
| **Tabel Data** | `width: 100%`, border luar `1px solid #CCCCCC`, header `#F5F5F5`, garis pemisah baris `1px solid #CCCCCC`/`#E5E5E5`. Kolom `Aksi` rata kanan dengan tautan teks bergaris bawah (`Lihat Detail`) berproperti `white-space: nowrap`. |
| **Paginasi Sederhana** | Teks ringkasan jumlah data di kiri (`Menampilkan 1–6 dari ...`), tombol kotak monokrom di kanan (`Sebelumnya`, angka halaman dengan halaman aktif fill `#111111` teks `#FFFFFF`, `Berikutnya`). |
| **Status Pill (3 Varian)** | 1) **Aktif / Published**: solid `#222222`, teks `#FFFFFF`.<br>2) **Berakhir / Draft**: latar `#FFFFFF` atau `#EEEEEE`, border `1px solid #888888`, teks `#555555`/`#333333`.<br>3) **Belum Ada MoU / Tanpa MoU**: latar `#FFFFFF`, border `1px dashed #888888`, teks `#555555`. |
| **Tag Taksonomi** | Kotak outline kecil `#FFFFFF`, `1px solid #CCCCCC`, teks `#333333` (`padding: 2px 8px`) untuk menampilkan Bidang Kerja Sama / kategori. |
| **Side Drawer (Level 2)** | Lebar `560px`, menempel di sisi kanan (`height: 100vh`), latar `#FFFFFF`, `border-left: 1px solid #999999`, tombol tutup `×` di kanan atas, di atas latar belakang layar utama yang diredupkan (`rgba(17,17,17,0.35)`). Dipakai saat pengguna butuh meninjau detail ringkas tanpa kehilangan posisi filter/scroll tabel. |
| **Dedicated Detail Page** | Tautan kembali `<- Kembali ke ...` di kiri atas, H1 + status pill, diikuti tata letak 2 kolom **68% (konten & narasi utama) / 32% (konteks legalitas & tautan entitas terkait)** dalam kartu berbingkai `1px solid #CCCCCC` dengan strip header `#F5F5F5`. |
| **Kartu Seleksi + Floating Tray** | Grid 2 kolom; kartu terpilih diberi `border: 2px solid #111111` + checkbox `[✓] Bandingkan`. Di bagian bawah layar muncul bilah melayang (`#F5F5F5`, `border: 2px solid #111111`) berisi chip pilihan dengan `×`, tombol `Hapus Semua`, dan CTA solid `#111111` (`Bandingkan Partner ->`). |
| **Matriks Komparasi** | Tabel *side-by-side* berbatas grid penuh (`1px solid #CCCCCC`): Kolom 1 `#F5F5F5` (label atribut), Kolom 2–4 `#FFFFFF` (nama partner + tombol hapus `×`), baris atribut dikunci ketat pada AC SRS, dan baris aksi bawah tombol outline `Lihat Rekam Jejak Lengkap ->`. |
| **Tautan Lintas Modul (*Cross-Link*)** | Selalu menggunakan penanda arah konsisten: `<- Kembali ke ...` untuk navigasi mundur dan `Lihat ... ->` untuk perpindahan kontekstual ke modul lain (mis. menuju Profil Partner K04 atau Detail MoU K01). |

---

## 2. Daftar Elemen yang BOLEH Ditambahkan (*Allowlist*)

Elemen berikut **diperbolehkan** tampil pada wireframe Google Stitch **hanya jika** terpetakan langsung ke *User Story*, *Acceptance Criteria (AC)*, atau *Level Structure*:

1. **Elemen Navigasi Terstruktur**:
   * Left Vertical Sidebar persisten sesuai daftar menu peran di *Level Structure*.
   * Tautan kembali (`<- Kembali ke ...`) pada halaman penuh level 2.
   * *Cross-link* kontekstual (`Lihat Profil Partner ->`, `Lihat Detail MoU ->`, tautan nama kegiatan) untuk mencegah *dead-end flow*.
   * Paginasi sederhana pada daftar data panjang.
2. **Kontrol Pencarian, Penyaringan, & Seleksi**:
   * Kotak pencarian teks (untuk *known-item search* seperti nama partner/kegiatan).
   * Dropdown filter yang secara eksplisit diminta oleh AC SRS + tombol `Reset Filter`.
   * Checkbox seleksi dan Floating Comparison Tray untuk fitur perbandingan multi-entitas (K03).
3. **Presentasi Data & Hierarki Informasi**:
   * Tabel data, grid kartu, blok metadata 2 kolom, teks narasi terstruktur, dan tabel matriks komparasi *side-by-side*.
   * Pill status monokrom dan tag bidang/jenis kerja sama sesuai taksonomi resmi SRS.
   * Label status eksplisit untuk data kosong/opsional (contoh: `Dilaksanakan Tanpa MoU`, `Belum Ada MoU`, atau keterangan hanya menampilkan data `Published`).
4. **Elemen Formulir & Aksi Tulis (Bersyarat Hak Akses SRS)**:
   * Tombol `Tambah`, `Simpan Draft`, `Publish`, `Edit`, `Hapus`, serta komponen form input **HANYA BOLEH** ditambahkan pada layar/User Story yang secara eksplisit memiliki fungsi pelaporan atau manajemen data pada SRS (contoh: **K05 — Laporan Prodi Saya** atau modul pengelolaan milik Lembaga Kerja Sama/Admin).
5. **Konten Data Realistis**:
   * Contoh data realistis dalam Bahasa Indonesia yang konsisten lintas layar (contoh partner: *Nanyang Technological University*, *Kyoto University*, *Universiti Malaya*, *Technical University of Munich*, *University of Melbourne*, *Seoul National University*).

---

## 3. Daftar Elemen yang TIDAK BOLEH Ditambahkan (*Blocklist / Strict Scope Guardrail*)

Elemen berikut **DILARANG KERAS** muncul di wireframe Google Stitch pada tahap UCP 2 Level Skeleton:

### A. Larangan Visual (*Melanggar Batas Level Skeleton → Level Surface*)
1. **TIDAK BOLEH ada warna selain grayscale**: dilarang memakai warna merek kampus, badge hijau (`Aktif`), merah (`Berakhir`), kuning (`Draft`), biru untuk link/tombol, atau aksen warna apa pun.
2. **TIDAK BOLEH ada aset grafis/media**: dilarang memasukkan foto kampus, foto kegiatan, logo universitas mitra, ilustrasi vektor, avatar pengguna, peta interaktif, atau gradien.
3. **TIDAK BOLEH ada gaya dekoratif modern berlebihan**: dilarang memakai *glassmorphism*, *neumorphism*, bayangan tebal, atau animasi kompleks.

### B. Larangan Fungsional (*Feature Creep di Luar SRS*)
4. **TIDAK BOLEH ada tombol CRUD pada halaman *read-only***: dilarang menambahkan `Tambah MoU`, `Edit MoU`, `Hapus MoU`, `Tambah Partner`, atau `Upload Dokumen` pada modul eksplorasi/referensi Ketua Prodi (K01–K04).
5. **TIDAK BOLEH ada Kartu KPI / Statistik Ringkasan / Grafik Tren** di atas tabel pada layar operasional/pencarian (mis. *"Total 24 MoU Aktif"*, *pie chart*, *bar chart*), kecuali pada User Story yang memang secara eksplisit meminta dashboard monitoring (mis. peran Kepala Lembaga Kerjasama LK01–LK06).
6. **TIDAK BOLEH ada tombol utilitas di luar AC**: dilarang menambahkan `Export PDF`, `Export Excel/CSV`, `Cetak / Print`, `Bookmark / Favorit`, `Share`, atau `Download Laporan` jika tidak tertulis pada Acceptance Criteria SRS.
7. **TIDAK BOLEH ada header utilitas global**: dilarang menambahkan ikon lonceng Notifikasi, Chat/Komentar, Pusat Bantuan, Toggle Dark Mode, atau dropdown Pengaturan Akun/Profil di pojok kanan atas.
8. **TIDAK BOLEH menampilkan data atau filter `Draft` di katalog referensi publik (K02)**: AC 6 K02 mengunci mutlak bahwa hanya kegiatan berstatus `Published` yang tampil sebagai referensi prodi lain.
9. **TIDAK BOLEH menambah atribut fiktif di luar SRS**: dilarang menambahkan Peringkat QS World University, rating bintang, persentase kecocokan AI, estimasi biaya hidup, atau kolom tambahan di luar 6 atribut wajib AC 5 pada Matriks Perbandingan Partner.
10. **TIDAK BOLEH memakai `Lorem ipsum` atau salah nama institusi**: nama kampus wajib **Westbridge University (WU)** — dilarang menggantinya menjadi singkatan fiktif lain (seperti *Universitas Widya Utama*).

---

## 4. Peraturan-Peraturan Perancangan (*Design Governance Rules*)

Setiap kali membuat atau mengedit layar baru di Google Stitch, wajib mematuhi 6 aturan berikut:

### Peraturan 1 — Kepatuhan Mutlak pada SRS & Level Structure (*Traceability*)
* Setiap komponen UI (kolom tabel, dropdown filter, blok informasi, tautan navigasi) **harus bisa dipertanggungjawabkan** ke minimal satu *Acceptance Criteria (AC)* SRS atau keputusan *Level Structure* (IA & Activity Diagram).
* Tidak ada elemen "pemanis" tanpa alasan *value* atau *usability*.

### Peraturan 2 — Konsistensi Penamaan Label & Taksonomi Baku WU
* Seluruh label antarmuka wajib menggunakan **Bahasa Indonesia** yang identik lintas layar (mengacu pada Tabel Metadata & Labeling):
  * Identitas institusi: `Sistem Internasionalisasi WU` / `Westbridge University`.
  * Format tanggal konsisten: `DD/MM/YYYY` (contoh: `15/08/2023`).
  * Format periode akademik: `YYYY/YYYY` (contoh: `2025/2026`).
* **8 Jenis Kegiatan Baku SRS** (1 kegiatan = 1 jenis utama):
  1. `Student Exchange`
  2. `Lecturer Exchange`
  3. `Guest Lecture`
  4. `Joint Research`
  5. `Joint Publication`
  6. `International Seminar/Conference`
  7. `Community Service`
  8. `Short Course / Summer Program`
* **8 Bidang Kerja Sama Baku SRS** (1 partner/kegiatan dapat memiliki `>= 1` bidang):
  1. `Teknologi Informasi`
  2. `Teknik`
  3. `Sains`
  4. `Bisnis dan Manajemen`
  5. `Pendidikan`
  6. `Kesehatan`
  7. `Sosial dan Humaniora`
  8. `Seni dan Desain`

### Peraturan 3 — Aturan Bisnis Inti yang Harus Tercermin di UI
* **Kegiatan tidak wajib memiliki MoU**: tampilan detail kegiatan dan partner harus mendukung 3 kondisi legalitas secara eksplisit — `Aktif`, `Berakhir`, atau `Belum Ada MoU` / `Dilaksanakan Tanpa MoU` (jangan sembunyikan blok MoU saat kosong).
* **MoU Berakhir tetap tersimpan sebagai riwayat**: tetap tampil di daftar MoU dan profil partner dengan pembeda visual monokrom yang jelas terhadap status `Aktif`.
* **Status laporan kegiatan**: hanya kegiatan `Published` yang tampil di katalog referensi lintas prodi (K02) dan dihitung dalam `Jumlah Kegiatan Sebelumnya (Published)`.

### Peraturan 4 — Pemilihan Pola Tampilan Level 2 (Drawer vs Halaman Penuh)
* Gunakan **Side Drawer (`560px`)** jika detail bersifat ringkas dan pengguna sering melakukan pemindaian berulang dari daftar utama (contoh: mengecek beberapa dokumen MoU di K01 tanpa kehilangan konteks filter & scroll).
* Gunakan **Halaman Penuh (*Dedicated View*)** jika detail memuat narasi panjang, banyak blok informasi, atau perbandingan multi-kolom (contoh: Detail Kegiatan K02.2, Profil Lengkap Partner K04, Matriks Komparasi K03.2, Form Pelaporan K05).

### Peraturan 5 — Integritas Tata Letak & Anti-Overflow (*Desktop Viewport Safety*)
* Seluruh konten harus muat **100% di dalam viewport desktop `1280px`** dengan margin kanan minimal `32px` dan **nol horizontal clipping/overflow**.
* Terapkan `flex: 1; min-width: 0; box-sizing: border-box;` pada area konten utama serta `min-width: 0` pada input/dropdown di dalam Filter Bar.
* Terapkan `white-space: nowrap` pada tombol `Reset Filter`, header `Aksi`, dan tautan aksi singkat (`Lihat Detail`) agar tidak terpotong menjadi dua baris.

### Peraturan 6 — Pemisahan Asumsi Level Skeleton (Khusus UCP 2)
* Setiap keputusan tata letak, navigasi, dan penyajian informasi yang dibuat berdasarkan `DESIGN.md` ini dapat memunculkan **Asumsi Level Skeleton** (bukan Level Structure/Surface).
* Dokumentasikan asumsi tersebut apabila suatu keputusan antarmuka (mis. pemakaian *Side Drawer* vs *Full Page*, tata letak 2 kolom 68%/32%, atau batas maksimal 4 kartu di *Floating Tray*) belum terverifikasi datanya di SRS dan berpotensi perlu diubah jika terbukti salah saat pengujian.

---

## 5. Template Prompt Acuan untuk Google Stitch Berikutnya

Salin blok di bawah ini sebagai pembuka (*prefix*) setiap kali membuat layar baru di Google Stitch agar hasilnya 100% konsisten dengan layar K01–K03:

```text
Create a strict low-to-mid fidelity grayscale desktop UX wireframe (Level Skeleton) in Bahasa Indonesia for Westbridge University's "Sistem Internasionalisasi WU", Screen [KODE LAYAR]: "[JUDUL LAYAR]".

STRICT DESIGN SYSTEM (FOLLOW DESIGN.md):
- 100% pure monochrome grayscale ONLY: #FFFFFF canvas, #FAFAFA filter/meta surfaces, #F5F5F5 sidebar/table headers, #E5E5E5 active menu, 1px solid #CCCCCC borders, #111111 primary text, #555555 secondary text, #222222 solid pill for Active/Published.
- ZERO brand colors, ZERO green/red/blue/yellow badges, ZERO gradients, ZERO drop shadows, ZERO photos/logos/avatars/illustrations.
- Clean Inter sans-serif typography, uniform 4px border radius.
- Desktop 1280px+ viewport safety: main content must use flex: 1; min-width: 0; padding: 32px; box-sizing: border-box; ZERO right-edge horizontal overflow or clipped buttons/links.

PERSISTENT LEFT VERTICAL SIDEBAR (240px width, #F5F5F5, 1px right border #CCCCCC):
- Top identity: "Sistem Internasionalisasi WU", subtitle "Westbridge University", monochrome bordered role pill "[NAMA PERAN]".
- Navigation menu items: [DAFTAR MENU SESUAI PERAN], with "[MENU AKTIF]" styled as ACTIVE (#E5E5E5 fill, 3px solid #111111 left border, bold #111111 text).
- NO top navbar, NO notification bell, NO chat, NO settings or user avatar widgets.

MAIN CONTENT AREA (ONLY ELEMENTS MAPPED TO SRS ACCEPTANCE CRITERIA):
[Tuliskan struktur blok, filter, tabel/form/kartu, dan data realistis Bahasa Indonesia sesuai SRS]

STRICT EXCLUSIONS:
- NO KPI/stat cards or trend charts (unless explicitly required by this User Story).
- NO CRUD buttons on read-only screens.
- NO Export PDF/Excel, Print, Bookmark, Favorite, or Share buttons.
- NO fictional metrics outside SRS (no world rankings, star ratings, AI scores).
- Use "Westbridge University (WU)" — never invent another university name.
```

---

## 6. Checklist Audit Visual Sebelum Layar Dinyatakan Selesai

Sebelum menyetujui hasil generate Google Stitch untuk dimasukkan ke Laporan/Presentasi UCP 2, periksa 8 poin berikut:

- [ ] **100% Grayscale**: Tidak ada satu pun warna non-monokrom pada badge, tombol, ikon, atau tautan.
- [ ] **Sidebar Konsisten**: Lebar `240px`, judul `Sistem Internasionalisasi WU` + `Westbridge University` + pill peran, dan menu aktif tepat.
- [ ] **Tidak Ada Clipping / Overflow**: Tepi kanan tabel, kolom `Aksi`, tombol `Reset Filter`, dan paginasi `Berikutnya` terlihat utuh.
- [ ] **Tidak Ada Elemen Terlarang**: Bebas dari lonceng notifikasi, avatar, kartu KPI liar, tombol Export/Print/Bookmark, maupun tombol CRUD pada layar *read-only*.
- [ ] **Label & Taksonomi Sesuai SRS**: Memakai Bahasa Indonesia yang konsisten serta 8 Jenis Kegiatan & 8 Bidang Kerja Sama baku WU.
- [ ] **Data Realistis & Valid**: Tidak ada `Lorem ipsum`, tidak ada negara/universitas yang tertukar (mis. Jerman vs Jepang), dan format tanggal seragam `DD/MM/YYYY`.
- [ ] **Cross-Link Lengkap**: Tautan `<- Kembali` dan `->` ke modul terkait tersedia agar alur tidak buntu (*dead-end*).
- [ ] **Sesuai AC SRS**: Seluruh Acceptance Criteria untuk User Story layar tersebut telah terwakili secara jelas.
