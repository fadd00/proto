# Style Guide & Design System — Sistem Informasi Internasionalisasi Westbridge University (WU)

> **Tujuan Dokumen:** *Single Source of Truth* (Style Guide *Level Surface*) untuk AI coding agent (Antigravity), Google Stitch, desainer, dan developer dalam mengimplementasikan antarmuka **Sistem Informasi Internasionalisasi Westbridge University (WU)** secara konsisten.  
> **Basis Visual:** Token warna, tipografi, grid `8pt`, ikonografi, elevasi, dan radius dari *Design System Dashboard Dosen* (`Academic Blue`, `Academic Teal`, `Cool Slate`).  
> **Basis Struktur & Domain:** Arsitektur layar, komponen, taksonomi, *guardrail*, dan tata kelola dari [DESIGN.md](./DESIGN.md) (*Level Skeleton* UCP 2).

---

## 1. Visual Direction & Principles

Seluruh layar *high-fidelity* (*Level Surface*) wajib mempertahankan struktur informasi dan navigasi [DESIGN.md](./DESIGN.md), lalu menerapkan bahasa visual akademik yang bersih, tenang, profesional, dan *data-first* agar nyaman digunakan dalam jangka panjang untuk meninjau MoU, kegiatan kerja sama, komparasi partner, dan pelaporan prodi.

- **Karakter Visual:** Clean, tenang, profesional, akademik, *data-first* (fokus pada keterbacaan tabel, status legalitas MoU, dan perbandingan partner).
- **Pendekatan Surface (*Border-First*):** Gunakan border tipis `#AAB1BA` untuk pemisah statis (sidebar, kartu, tabel, divider); simpan *shadow* hanya untuk kartu statis ringan (`shadow-sm`) serta elemen interaktif atau mengambang seperti hover, dropdown, Side Drawer, dan Floating Comparison Tray (`shadow-md` / `shadow-lg`).
- **Aturan Warna 60-30-10:**
  - **60% Neutral (`Cool Slate`):** Kanvas halaman (`#EDEEF0`), permukaan kartu/tabel/drawer (`#FFFFFF`), header tabel (`#C6CAD1`), border (`#AAB1BA`), dan teks (`#1E242C` / `#475569`).
  - **30% Secondary & Surface Pendukung:** Navigasi sidebar, kontainer filter, header blok detail, kolom label matriks, dan aksen pembanding (`Academic Teal`).
  - **10% Primary & Semantic:** Tombol CTA utama (`#3676E0`), state menu/kartu aktif, *cross-link* antar modul, dan *status pill* legalitas/publikasi.

---

## 2. Design Tokens — Color

### 2.1 Primary (Academic Blue)
| Token | Hex | Kegunaan pada Sistem Internasionalisasi WU |
| :--- | :--- | :--- |
| `--color-primary-50` | `#EBF3FE` | Background menu sidebar aktif, highlight kartu partner terpilih, *hover* baris aksi |
| `--color-primary-100` | `#C2D8FC` | *Hover* lembut pada elemen interaktif biru, *chip* partner terpilih di Floating Tray |
| `--color-primary-200` | `#A5C6FB` | Border aktif lembut, border *chip* pilihan |
| `--color-primary-300` | `#7CABF9` | Fokus ring input/select (`focus-visible`) |
| `--color-primary-400` | `#629BF8` | Ikon pendukung / *chart series* sekunder (khusus layar monitoring) |
| `--color-primary-500` | `#3B82F6` | *Chart series* utama (khusus layar monitoring LK01–LK06) |
| `--color-primary-600` | `#3676E0` | **Base / CTA utama** (`Bandingkan Partner ->`, `Publish`), border aktif sidebar/kartu, *cross-link* (`Lihat Detail`, `<- Kembali`) — aman untuk teks `#FFFFFF` |
| `--color-primary-700` | `#2A5CAF` | *Hover* CTA utama dan *hover* tautan teks |
| `--color-primary-800` | `#204887` | *Active / pressed* CTA utama |
| `--color-primary-900` | `#193767` | Aksen gelap / teks di atas latar `Primary-100` |

### 2.2 Secondary (Academic Teal)
| Token | Hex | Kegunaan pada Sistem Internasionalisasi WU |
| :--- | :--- | :--- |
| `--color-secondary-50` | `#E7F4F3` | Tint ringan blok konteks legalitas / referensi lintas prodi |
| `--color-secondary-100` | `#B4DEDA` | *Hover* lembut elemen sekunder |
| `--color-secondary-200` | `#90CEC8` | Border lembut panel/badge sekunder |
| `--color-secondary-300` | `#5DB7AF` | Aksen *chart* pembanding |
| `--color-secondary-400` | `#3DA9A0` | Aksen *chart* pembanding |
| `--color-secondary-500` | `#0D9488` | *Chart series* ke-2 (khusus layar monitoring) |
| `--color-secondary-600` | `#0C877C` | Aksen / border fokus sekunder |
| `--color-secondary-700` | `#096961` | **Base tombol sekunder solid** (aman untuk teks `#FFFFFF`) |
| `--color-secondary-800` | `#07514B` | *Hover* tombol sekunder solid |
| `--color-secondary-900` | `#053E39` | Aksen gelap |

### 2.3 Neutral (Cool Slate)
| Token | Hex | Kegunaan pada Sistem Internasionalisasi WU |
| :--- | :--- | :--- |
| `--color-neutral-50` | `#EDEEF0` | Background kanvas utama halaman & kontainer Search/Filter Bar |
| `--color-neutral-100` | `#C6CAD1` | Header tabel (`<thead>`), header blok kartu detail, kolom label atribut matriks, *hover* baris tabel, latar pill `Berakhir` |
| `--color-neutral-200` | `#AAB1BA` | Border standar `1px solid` (sidebar, kartu, tabel, divider internal) |
| `--color-neutral-300` | `#848D9B` | Border input, dropdown, tombol outline (`Reset Filter`, `Lihat Rekam Jejak Lengkap ->`), tag taksonomi |
| `--color-neutral-400` | `#6C7787` | Placeholder pencarian, ikon *disabled*, border `1px dashed` untuk status `Belum Ada MoU` / `Tanpa MoU` |
| `--color-neutral-500` | `#475569` | Caption, info paginasi, catatan kaki, warna default ikon Lucide |
| `--color-neutral-600` | `#414D60` | Teks sekunder, subjudul halaman, label field metadata, menu sidebar non-aktif |
| `--color-neutral-700` | `#323C4B` | Label form, isi teks tag taksonomi, sub-body |
| `--color-neutral-800` | `#272F3A` | Sub-judul, judul blok metadata |
| `--color-neutral-900` | `#1E242C` | **Teks utama**, judul H1–H4, isi sel tabel utama, angka KPI |

### 2.4 Semantic (Academic Status)
| Status | Bg (`50`) | Border (`200`) | Icon / Base (`600`) | Text Badge (`800`) | Konteks Pemakaian di WU |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Success** | `#ECFDF5` | `#A7F3D0` | `#059669` | `#065F46` | Status `Aktif`, `MoU Aktif`, `Published`, data terverifikasi, simpan berhasil |
| **Warning** | `#FFFBEB` | `#FDE68A` | `#D97706` | `#92400E` | Peringatan masa berlaku MoU mendekati akhir, kelengkapan form *(teks wajib `#92400E`, bukan putih)* |
| **Error** | `#FEF2F2` | `#FECACA` | `#DC2626` | `#991B1B` | Validasi form gagal, gagal simpan/publish, peringatan error sistem |
| **Info** | `#F0F9FF` | `#BAE6FD` | `#0284C7` | `#075985` | Status `Draft` (khusus K05), catatan informatif (*"Hanya menampilkan kegiatan Published"*), banner konteks |

> **Catatan Status Riwayat & Kosong WU:** Untuk menjaga aturan 60-30-10 tetap tenang di tabel padat, status riwayat `Berakhir` / `MoU Berakhir` memakai Neutral (`#C6CAD1` bg, `1px solid #848D9B`, teks `#475569`), sedangkan kondisi tanpa dokumen (`Belum Ada MoU` / `Dilaksanakan Tanpa MoU`) memakai `#FFFFFF` bg, `1px dashed #6C7787`, teks `#475569`.

---

## 3. Typography

- **Primary Font Family:** `'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` (digunakan seragam untuk seluruh `H1`–`H6`, `Body`, dan `Caption`)
- **Aturan Wajib Angka:** Semua tanggal (`DD/MM/YYYY`), periode akademik (`YYYY/YYYY`), nomor MoU, jumlah kegiatan, persentase, dan angka paginasi **wajib** memakai `font-variant-numeric: tabular-nums`.

| Token | Size | Weight | Line Height | Letter Spacing | Pemakaian di Sistem Internasionalisasi WU |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `H1` | `40px` (`2.5rem`) | `700` | `48px` (`1.2`) | `-0.02em` | Angka KPI utama / highlight besar (hanya layar dashboard monitoring) |
| `H2` | `32px` (`2rem`) | `700` | `40px` (`1.25`) | `-0.02em` | Judul halaman utama (opsional untuk layar ber-hero/ringkasan besar) |
| `H3` | `24px` (`1.5rem`) | `600` / `700` | `32px` (`1.33`) | `-0.015em` | **Judul halaman standar (`Daftar MoU Universitas`, `Detail Kegiatan`, dll.)** & angka KPI kecil |
| `H4` | `20px` (`1.25rem`) | `600` | `28px` (`1.4`) | `-0.01em` | Judul Side Drawer, judul section utama, judul kartu besar |
| `H5` | `16px` (`1rem`) | `600` | `24px` (`1.5`) | `0` | Nama partner di kartu seleksi, judul widget/blok narasi |
| `H6` | `14px` (`0.875rem`) | `600` | `20px` (`1.43`) | `0` | Header kolom tabel, header strip blok kartu, judul identitas sidebar |
| `Body Lg` | `16px` (`1rem`) | `400` | `24px` (`1.5`) | `0` | Narasi deskripsi panjang pada halaman Detail Kegiatan (K02.2) & Profil Partner (K04) |
| `Body UI` | `14px` (`0.875rem`) | `400` / `500` | `20px` (`1.43`) | `0` | Default antarmuka: sel tabel, item menu sidebar, input, dropdown, tombol, subjudul |
| `Caption` | `12px` (`0.75rem`) | `400` / `600` | `16px` (`1.33`) | `+0.01em` | Label metadata, status pill, tag taksonomi, helper text, info paginasi, catatan kaki |

---

## 4. Spacing, Responsive Grid & Layout Architecture

### 4.1 Spacing Scale (`8pt` Grid)
- **Base Grid:** Sistem `8pt` (`8px`). Half-step `4px` hanya untuk jarak mikro.
- **Scale:** `4px` | `8px` | `16px` | `24px` | `32px` | `40px` | `48px`
  - `4px`: Jarak label ke helper/error text, gap ikon mikro di dalam badge.
  - `8px`: Jarak ikon ke teks tombol/menu, gap antar filter input dan tag taksonomi.
  - `16px`: Padding kontainer Search & Filter Bar, padding tombol horizontal (`10px 16px`), padding sel tabel (`12px 16px`), gap grid rapat.
  - `24px`: Padding dalam kartu/panel & Side Drawer, jarak vertikal antar section utama.
  - `32px`: Padding area konten utama desktop lebar (`>= 1280px`), jarak antar section besar.
  - `40px` / `48px`: Tinggi default input/select/tombol (`40px`), tinggi baris tabel nyaman (`48px`).

### 4.2 Breakpoints & Layout Columns
| Breakpoint | Width | Columns | Gutter | Outer Margin | Navigasi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mobile** | `< 768px` | `4` | `16px` | `16px` | Topbar minimal (`56px`) pemicu drawer navigasi |
| **Tablet** | `768px – 1199px` | `8` | `16px` / `24px` | `24px` | Collapsible sidebar (`64px–72px`) atau drawer |
| **Desktop (Target Utama)** | `>= 1200px` (`1280px+`) | `12` | `24px` | `24px–32px` | Fixed Left Sidebar (`240px`) tanpa global utility topbar |

### 4.3 Kerangka Tata Letak Desktop WU (2 Bidang Tetap)
1. **Persistent Left Vertical Sidebar (`240px`, `flex-shrink: 0`):**
   - Latar `#FFFFFF`, `border-right: 1px solid #AAB1BA`.
   - **Blok Identitas Atas:** Judul `Sistem Internasionalisasi WU` (`H6`, `#1E242C`), subjudul `Westbridge University` (`Caption`, `#475569`), dan role pill monokrom/tinted (`Ketua Prodi`, latar `#C6CAD1`, border `1px solid #848D9B`, teks `#323C4B`, `radius-full`).
   - **Daftar Menu Vertikal:** Mengikuti *Level Structure* sesuai peran (Ketua Prodi: `Daftar MoU`, `Kegiatan Kerja Sama`, `Eksplorasi Partner`, `Laporan Prodi Saya`).
     - State Default: teks `#475569`, ikon Lucide `20px` `#475569`, hover `#EDEEF0`.
     - State Aktif: latar `#EBF3FE`, `border-left: 3px solid #3676E0`, teks `#3676E0` (`font-weight: 600`), ikon `#3676E0`, `radius-md` (`8px` pada sisi kanan/dalam).
   - **Tanpa Global Utility Topbar:** Tidak ada bar horizontal atas berisi notifikasi, chat, pengaturan, atau avatar pada desktop K01–K04.
2. **Main Content Area (`flex: 1; min-width: 0; padding: 32px; box-sizing: border-box;`):**
   - Latar `#EDEEF0`, konten dibatasi `max-width: 1200px` dengan jarak vertikal antar section `24px`.
   - **Pola Grid Desktop 12 Kolom:**
     - **Dedicated Detail Page (K02.2 / K04):** `8` kolom (~68%, narasi & data utama) + `4` kolom (~32%, konteks legalitas MoU & *cross-link* terkait).
     - **Kartu Seleksi Partner (K03.1):** 2 kartu per baris (`6` + `6` kolom).
     - **Tabel Data & Matriks Komparasi (K01.1 / K02.1 / K03.2):** `12` kolom penuh.
     - **KPI Row (hanya layar monitoring LK01–LK06):** 4 kartu × `3` kolom; Analytics Row `8` + `4` kolom.

---

## 5. Iconography

- **Library Wajib:** `lucide-react` / **Lucide Icons** (dilarang mencampur dengan set ikon lain seperti Heroicons, FontAwesome, atau Material Icons).
- **Ukuran & Stroke:**
  - Standar utama: `24px × 24px`, `strokeWidth={1.5}` (header card, empty state).
  - Compact UI: `20px` (item menu sidebar, tombol utama, tombol tutup drawer `X`) dan `16px` (input pencarian, badge status, tautan `ArrowLeft` / `ArrowRight`, aksi tabel), tetap `strokeWidth={1.5}`.
- **Style:** Outline, `stroke-linecap: round`, `stroke-linejoin: round`.
- **Warna:** Default `#475569`, aktif/tautan `#3676E0`, teks di tombol solid `#FFFFFF`, atau mengikuti `Base (600)` / `Text (800)` semantic.
- **Pemetaan Ikon Standar WU:** `FileText` (Daftar MoU), `Briefcase` / `BookOpen` (Kegiatan Kerja Sama), `Globe` (Eksplorasi Partner), `ClipboardList` (Laporan Prodi Saya), `Search` (pencarian), `RotateCcw` (Reset Filter), `ArrowLeft` (`<- Kembali`), `ArrowRight` (`Lihat ... ->`), `X` (tutup drawer/hapus chip), `Check` (checkbox seleksi).

---

## 6. Elevation & Corner Radius

### 6.1 Shadow Tokens
| Token | CSS Value | Pemakaian di WU |
| :--- | :--- | :--- |
| `none` | `none` + `border: 1px solid #AAB1BA` | Sidebar, tabel data, kontainer filter, divider section |
| `shadow-sm` | `0 1px 2px 0 rgba(15, 23, 42, 0.05)` | Kartu partner, kartu blok detail, kartu KPI (monitoring), tombol sekunder |
| `shadow-md` | `0 4px 12px -2px rgba(15, 23, 42, 0.08), 0 2px 4px -2px rgba(15, 23, 42, 0.04)` | Hover kartu seleksi, dropdown, popover, tooltip |
| `shadow-lg` | `0 12px 24px -4px rgba(15, 23, 42, 0.12), 0 4px 8px -4px rgba(15, 23, 42, 0.06)` | Side Drawer (`560px`), Floating Comparison Tray, modal konfirmasi |

### 6.2 Radius Tokens
| Token | Value | Pemakaian di WU |
| :--- | :--- | :--- |
| `radius-sm` | `4px` | Checkbox seleksi, tag taksonomi bidang/jenis kecil, mini tooltip |
| `radius-md` | `8px` | Tombol, input teks, dropdown select, item menu sidebar aktif, tombol paginasi, inline alert |
| `radius-lg` | `16px` | Kontainer tabel, kartu partner, kartu blok detail, Floating Comparison Tray, modal |
| `radius-full` | `9999px` | Status pill badge (`Aktif`, `Published`, `Berakhir`, `Belum Ada MoU`), role pill sidebar, chip pilihan |

---

## 7. Pustaka Komponen Baku (*Component Patterns* — WU Level Surface)

| Komponen | Spesifikasi Visual & Perilaku |
| :--- | :--- |
| **Search & Filter Bar** | Kontainer `#FFFFFF`, `border: 1px solid #AAB1BA`, `radius-lg` (`16px`), `padding: 16px`, `shadow-sm`. **1 baris horizontal utuh** (`display: flex; gap: 8px; align-items: center`). Input & select tinggi `40px`, `radius-md` (`8px`), border `#848D9B`, fokus border `#3676E0` + ring `#A5C6FB`, `min-width: 0; flex: 1`. Tombol `Reset Filter` outline (`#FFFFFF`, border `#848D9B`, teks `#323C4B`, hover `#C6CAD1`) memakai `flex-shrink: 0; white-space: nowrap`. |
| **Tabel Data** | Kontainer `#FFFFFF`, `border: 1px solid #AAB1BA`, `radius-lg` (`16px`), `overflow: hidden`. Header (`<thead>`) latar `#C6CAD1`, teks `H6` `#323C4B`. Baris `48px` min-height, pemisah `1px solid #AAB1BA`, hover `#EDEEF0`. Kolom numerik/tanggal memakai `tabular-nums`. Kolom `Aksi` rata kanan dengan tautan `#3676E0` (`font-weight: 500`, hover `#2A5CAF` + underline) `Lihat Detail` berproperti `white-space: nowrap`. |
| **Paginasi Sederhana** | Teks ringkasan di kiri (`Menampilkan 1–6 dari ...`, `Caption` `#475569`, `tabular-nums`). Tombol di kanan (`Sebelumnya`, angka halaman, `Berikutnya`, tinggi `36px`, `radius-md`, border `#848D9B`, teks `#323C4B`, `white-space: nowrap`). Halaman aktif memakai fill `#3676E0`, border `#3676E0`, teks `#FFFFFF`. |
| **Status Pill (4 Kondisi WU)** | `radius-full`, `padding: 4px 10px`, `Caption` `600`, `white-space: nowrap`:<br>1) **Aktif / MoU Aktif / Published**: bg `#ECFDF5`, border `1px solid #A7F3D0`, teks `#065F46`.<br>2) **Berakhir / MoU Berakhir**: bg `#C6CAD1`, border `1px solid #848D9B`, teks `#475569`.<br>3) **Draft** (khusus K05): bg `#F0F9FF`, border `1px solid #BAE6FD`, teks `#075985`.<br>4) **Belum Ada MoU / Dilaksanakan Tanpa MoU**: bg `#FFFFFF`, border `1px dashed #6C7787`, teks `#475569`. |
| **Tag Taksonomi** | Kotak `#EDEEF0`, `border: 1px solid #848D9B`, `radius-sm` (`4px`), teks `Caption` `#323C4B` (`padding: 2px 8px`) untuk 8 Bidang Kerja Sama & 8 Jenis Kegiatan baku SRS. |
| **Side Drawer (Level 2)** | Lebar `560px`, menempel sisi kanan (`height: 100vh`), latar `#FFFFFF`, `border-left: 1px solid #AAB1BA`, `shadow-lg`, tombol tutup `X` (`20px`, `#475569`) di kanan atas, di atas backdrop `rgba(15, 23, 42, 0.35)`. Dipakai untuk inspeksi cepat (K01.2) tanpa kehilangan posisi filter/scroll tabel. |
| **Dedicated Detail Page** | Tautan kembali `<- Kembali ke ...` (`#3676E0`, `Body UI` `500`) di kiri atas, judul `H3` + Status Pill, lalu grid 12 kolom **8 kolom (konten & narasi utama) / 4 kolom (konteks legalitas MoU & *cross-link* entitas terkait)**. Setiap kartu memakai `#FFFFFF`, `border: 1px solid #AAB1BA`, `radius-lg`, `shadow-sm`, dan strip header `#C6CAD1` (`border-bottom: 1px solid #AAB1BA`). |
| **Kartu Seleksi + Floating Tray** | Grid 2 kolom (`gap: 24px`). Kartu default: `#FFFFFF`, `border: 1px solid #AAB1BA`, `radius-lg`, `shadow-sm`, hover `shadow-md`. Kartu terpilih: `border: 2px solid #3676E0`, latar `#EBF3FE` tint lembut pada header/checkbox `[✓] Bandingkan`. **Floating Comparison Tray** di bawah layar: `#FFFFFF`, `border: 2px solid #3676E0`, `radius-lg`, `shadow-lg`, berisi chip partner (`#EBF3FE`, border `#A5C6FB`, teks `#193767` + `X`), tombol teks/outline `Hapus Semua`, dan CTA solid `#3676E0` (`Bandingkan Partner ->`). |
| **Matriks Komparasi** | Tabel *side-by-side* berbatas grid `1px solid #AAB1BA` di dalam kontainer `radius-lg`: Kolom 1 `#C6CAD1` (label 6 atribut wajib AC 5, `H6` `#323C4B`), Kolom 2–4 `#FFFFFF` (nama partner + tombol hapus `X`), baris aksi bawah `#EDEEF0` dengan tombol outline `Lihat Rekam Jejak Lengkap ->` (border `#848D9B`, teks `#3676E0`, hover `#EBF3FE`). |
| **Tautan Lintas Modul (*Cross-Link*)** | Warna `#3676E0` (`font-weight: 500`, hover `#2A5CAF` + underline) dengan penanda arah konsisten: `<- Kembali ke ...` (ikon `ArrowLeft` `16px`) untuk navigasi mundur dan `Lihat ... ->` (ikon `ArrowRight` `16px`) untuk perpindahan kontekstual ke modul terkait (mis. Profil Partner K04 atau Detail MoU K01). |

---

## 8. Ready-to-Use CSS Variables

```css
:root {
  /* Primary (Academic Blue) */
  --color-primary-50: #ebf3fe;
  --color-primary-100: #c2d8fc;
  --color-primary-200: #a5c6fb;
  --color-primary-300: #7cabf9;
  --color-primary-400: #629bf8;
  --color-primary-500: #3b82f6;
  --color-primary-600: #3676e0;
  --color-primary-700: #2a5caf;
  --color-primary-800: #204887;
  --color-primary-900: #193767;

  /* Secondary (Academic Teal) */
  --color-secondary-50: #e7f4f3;
  --color-secondary-100: #b4deda;
  --color-secondary-200: #90cec8;
  --color-secondary-300: #5db7af;
  --color-secondary-400: #3da9a0;
  --color-secondary-500: #0d9488;
  --color-secondary-600: #0c877c;
  --color-secondary-700: #096961;
  --color-secondary-800: #07514b;
  --color-secondary-900: #053e39;

  /* Neutral (Cool Slate) */
  --color-neutral-50: #edeef0;
  --color-neutral-100: #c6cad1;
  --color-neutral-200: #aab1ba;
  --color-neutral-300: #848d9b;
  --color-neutral-400: #6c7787;
  --color-neutral-500: #475569;
  --color-neutral-600: #414d60;
  --color-neutral-700: #323c4b;
  --color-neutral-800: #272f3a;
  --color-neutral-900: #1e242c;

  /* Semantic (Academic Status) */
  --color-success-50: #ecfdf5;
  --color-success-200: #a7f3d0;
  --color-success-600: #059669;
  --color-success-800: #065f46;

  --color-warning-50: #fffbeb;
  --color-warning-200: #fde68a;
  --color-warning-600: #d97706;
  --color-warning-800: #92400e;

  --color-error-50: #fef2f2;
  --color-error-200: #fecaca;
  --color-error-600: #dc2626;
  --color-error-800: #991b1b;

  --color-info-50: #f0f9ff;
  --color-info-200: #bae6fd;
  --color-info-600: #0284c7;
  --color-info-800: #075985;

  /* Overlay */
  --color-backdrop: rgba(15, 23, 42, 0.35);

  /* Typography */
  --font-sans: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

  /* Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;
  --radius-full: 9999px;

  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgba(15, 23, 42, 0.05);
  --shadow-md: 0 4px 12px -2px rgba(15, 23, 42, 0.08), 0 2px 4px -2px rgba(15, 23, 42, 0.04);
  --shadow-lg: 0 12px 24px -4px rgba(15, 23, 42, 0.12), 0 4px 8px -4px rgba(15, 23, 42, 0.06);
}
```

---

## 9. Daftar Elemen yang BOLEH Ditambahkan (*Allowlist*)

Elemen berikut **diperbolehkan** tampil **hanya jika** terpetakan langsung ke *User Story*, *Acceptance Criteria (AC)* SRS, atau *Level Structure*:

1. **Elemen Navigasi Terstruktur:**
   - Persistent Left Vertical Sidebar sesuai daftar menu peran pada *Level Structure*.
   - Tautan kembali (`<- Kembali ke ...`) pada halaman penuh level 2.
   - *Cross-link* kontekstual (`Lihat Profil Partner ->`, `Lihat Detail MoU ->`, tautan nama kegiatan) untuk mencegah *dead-end flow*.
   - Paginasi sederhana pada daftar data panjang.
2. **Kontrol Pencarian, Penyaringan, & Seleksi:**
   - Kotak pencarian teks untuk *known-item search* (nama partner/kegiatan).
   - Dropdown filter yang secara eksplisit diminta AC SRS + tombol `Reset Filter`.
   - Checkbox seleksi dan Floating Comparison Tray untuk fitur perbandingan multi-entitas (K03).
3. **Presentasi Data & Hierarki Informasi:**
   - Tabel data, grid kartu, blok metadata 2 kolom, narasi terstruktur, dan tabel matriks komparasi *side-by-side*.
   - Status pill semantic (`Success`, `Info`, `Neutral`, `Warning`, `Error`) dan tag bidang/jenis kerja sama sesuai taksonomi resmi SRS.
   - Label status eksplisit untuk data kosong/opsional (`Dilaksanakan Tanpa MoU`, `Belum Ada MoU`, atau catatan hanya menampilkan data `Published`).
4. **Elemen Formulir & Aksi Tulis (Bersyarat Hak Akses SRS):**
   - Tombol `Tambah`, `Simpan Draft`, `Publish`, `Edit`, `Hapus`, serta komponen form input **HANYA BOLEH** muncul pada layar/User Story dengan fungsi pelaporan atau manajemen data pada SRS (mis. **K05 — Laporan Prodi Saya** atau modul Lembaga Kerja Sama/Admin).
5. **Konten Data Realistis:**
   - Data contoh Bahasa Indonesia yang konsisten lintas layar (contoh partner: *Nanyang Technological University*, *Kyoto University*, *Universiti Malaya*, *Technical University of Munich*, *University of Melbourne*, *Seoul National University*).

---

## 10. Daftar Elemen yang TIDAK BOLEH Ditambahkan (*Blocklist & Implementation Guardrails*)

### A. Larangan Visual & Aksesibilitas (*Style Guide Guardrails*)
1. **DILARANG memakai teks putih di atas warna `Warning` (`#D97706`)** — selalu gunakan background `Warning-50` (`#FFFBEB`) dengan teks gelap `Warning-800` (`#92400E`).
2. **DILARANG memakai warna tombol teks putih selain `Primary-600` (`#3676E0`) atau `Secondary-700` (`#096961`)** agar rasio kontras WCAG tetap terjaga.
3. **DILARANG menambahkan warna neon/saturated berlebihan atau gradien dekoratif** yang melanggar aturan 60-30-10.
4. **DILARANG menambahkan shadow berat, *glassmorphism*, atau *neumorphism*** di luar 3 token shadow baku (`shadow-sm`, `shadow-md`, `shadow-lg`).
5. **DILARANG mencampur icon library berbeda** (wajib hanya `lucide-react` / Lucide `strokeWidth={1.5}`) atau memakai nilai radius/spacing acak di luar token `4/8/16/9999px` dan grid `8pt`.
6. **DILARANG menambahkan media dekoratif yang tidak diminta SRS** (foto stok kampus, ilustrasi vektor besar, avatar pengguna fiktif, peta interaktif).

### B. Larangan Fungsional (*Feature Creep di Luar SRS*)
7. **TIDAK BOLEH ada tombol CRUD pada halaman *read-only*** (`Tambah MoU`, `Edit MoU`, `Hapus MoU`, `Tambah Partner`, `Upload Dokumen` pada K01–K04).
8. **TIDAK BOLEH ada Kartu KPI / Statistik Ringkasan / Grafik Tren** di atas tabel pada layar operasional/pencarian (K01–K04), kecuali pada User Story yang secara eksplisit meminta dashboard monitoring (mis. Kepala Lembaga Kerjasama LK01–LK06).
9. **TIDAK BOLEH ada tombol utilitas di luar AC** (`Export PDF`, `Export Excel/CSV`, `Cetak / Print`, `Bookmark / Favorit`, `Share`, `Download Laporan`) jika tidak tertulis pada Acceptance Criteria SRS.
10. **TIDAK BOLEH ada global utility header** (lonceng Notifikasi, Chat/Komentar, Pusat Bantuan, Toggle Dark Mode, atau dropdown Pengaturan Akun/Avatar di pojok kanan atas).
11. **TIDAK BOLEH menampilkan data atau filter `Draft` di katalog referensi publik (K02)** — AC 6 K02 mengunci mutlak bahwa hanya kegiatan berstatus `Published` yang tampil sebagai referensi lintas prodi.
12. **TIDAK BOLEH menambah atribut fiktif di luar SRS** (Peringkat QS World University, rating bintang, skor kecocokan AI, estimasi biaya hidup, atau kolom tambahan di luar 6 atribut wajib AC 5 pada Matriks Perbandingan Partner).
13. **TIDAK BOLEH memakai `Lorem ipsum` atau salah nama institusi** — nama kampus wajib **Westbridge University (WU)**.

---

## 11. Peraturan Perancangan (*Design Governance Rules*)

Setiap kali merancang atau mengimplementasikan layar WU menggunakan Style Guide ini, wajib mematuhi 6 aturan berikut:

### Peraturan 1 — Kepatuhan Mutlak pada SRS & Level Structure (*Traceability*)
- Setiap komponen UI (kolom tabel, dropdown filter, blok informasi, tombol, *cross-link*) **harus dapat ditelusuri** ke minimal satu *Acceptance Criteria (AC)* SRS atau keputusan *Level Structure*.
- Tidak ada komponen pemanis tanpa nilai fungsional atau kegunaan.

### Peraturan 2 — Konsistensi Label, Taksonomi Baku WU & Format Angka
- Seluruh label antarmuka wajib menggunakan **Bahasa Indonesia** yang konsisten lintas layar:
  - Identitas institusi: `Sistem Internasionalisasi WU` / `Westbridge University`.
  - Format tanggal: `DD/MM/YYYY` (contoh: `15/08/2023`) dengan `tabular-nums`.
  - Format periode akademik: `YYYY/YYYY` (contoh: `2025/2026`) dengan `tabular-nums`.
- **8 Jenis Kegiatan Baku SRS** (1 kegiatan = 1 jenis utama):
  1. `Student Exchange`
  2. `Lecturer Exchange`
  3. `Guest Lecture`
  4. `Joint Research`
  5. `Joint Publication`
  6. `International Seminar/Conference`
  7. `Community Service`
  8. `Short Course / Summer Program`
- **8 Bidang Kerja Sama Baku SRS** (1 partner/kegiatan dapat memiliki `>= 1` bidang):
  1. `Teknologi Informasi`
  2. `Teknik`
  3. `Sains`
  4. `Bisnis dan Manajemen`
  5. `Pendidikan`
  6. `Kesehatan`
  7. `Sosial dan Humaniora`
  8. `Seni dan Desain`

### Peraturan 3 — Aturan Bisnis Inti yang Harus Tercermin di UI
- **Kegiatan tidak wajib memiliki MoU:** Detail kegiatan dan profil partner harus menampilkan 3 kondisi legalitas secara eksplisit — `Aktif`, `Berakhir`, atau `Belum Ada MoU` / `Dilaksanakan Tanpa MoU` (jangan menyembunyikan blok MoU saat kosong).
- **MoU Berakhir tetap tersimpan sebagai riwayat:** Tetap tampil di daftar MoU dan profil partner dengan pembeda visual yang jelas (`Neutral` vs `Success` untuk `Aktif`).
- **Status laporan kegiatan:** Hanya kegiatan berstatus `Published` yang tampil di katalog referensi lintas prodi (K02) dan dihitung dalam `Jumlah Kegiatan Sebelumnya (Published)`.

### Peraturan 4 — Pemilihan Pola Tampilan Level 2 (Drawer vs Halaman Penuh)
- Gunakan **Side Drawer (`560px`, `shadow-lg`)** jika detail ringkas dan pengguna memindai banyak item berulang dari daftar utama (contoh: K01.2 Detail MoU).
- Gunakan **Halaman Penuh (*Dedicated View*)** jika detail memuat narasi panjang, banyak blok informasi, perbandingan multi-kolom, atau formulir (contoh: K02.2 Detail Kegiatan, K03.2 Matriks Komparasi, K04 Profil Partner, K05 Laporan Prodi Saya).

### Peraturan 5 — Integritas Tata Letak & Anti-Overflow (*Desktop Viewport Safety*)
- Seluruh konten harus muat **100% di viewport desktop `1280px`** dengan padding luar `24px–32px` dan **nol horizontal clipping/overflow**.
- Terapkan `flex: 1; min-width: 0; box-sizing: border-box;` pada area konten utama serta `min-width: 0` pada input/dropdown dalam Filter Bar.
- Terapkan `white-space: nowrap` pada tombol `Reset Filter`, header `Aksi`, status pill, dan tautan aksi singkat (`Lihat Detail`).

### Peraturan 6 — Pemisahan Tahap *Level Skeleton* vs *Level Surface*
- Dokumen [DESIGN.md](./DESIGN.md) tetap menjadi acuan **Level Skeleton** (wireframe grayscale murni untuk evaluasi struktur & navigasi UCP 2).
- Dokumen ini (`design_system_dashboard_dosen.md`) menjadi acuan **Level Surface** (Style Guide visual final dengan token warna, tipografi, ikon Lucide, radius, dan elevasi) tanpa mengubah struktur navigasi, aturan bisnis, atau batasan ruang lingkup SRS dari [DESIGN.md](./DESIGN.md).

---

## 12. Template Prompt Acuan (AI Coding Agent & Google Stitch)

Salin blok berikut sebagai pembuka (*prefix*) setiap kali mengimplementasikan layar *high-fidelity* baru untuk Sistem Informasi Internasionalisasi WU:

```text
Implement a clean, academic high-fidelity desktop UI (Level Surface) in Bahasa Indonesia for Westbridge University's "Sistem Internasionalisasi WU", Screen [KODE LAYAR]: "[JUDUL LAYAR]".

STRICT STYLE GUIDE (FOLLOW design_system_dashboard_dosen.md):
- 60-30-10 Academic Palette: #EDEEF0 page canvas, #FFFFFF cards/tables/sidebar, #C6CAD1 table & card headers, 1px solid #AAB1BA border-first surfaces, #1E242C primary text, #475569 secondary text.
- Primary CTA & active states: #3676E0 (hover #2A5CAF, active tint #EBF3FE, border #A5C6FB) — white text ONLY on #3676E0 or Secondary #096961.
- Semantic status pills (radius 9999px): Aktif/Published (#ECFDF5 bg, #A7F3D0 border, #065F46 text), Berakhir (#C6CAD1 bg, #848D9B border, #475569 text), Draft (#F0F9FF bg, #BAE6FD border, #075985 text), Belum Ada MoU (#FFFFFF bg, 1px dashed #6C7787 border, #475569 text), Warning (#FFFBEB bg, #FDE68A border, #92400E dark text — NEVER white text on #D97706).
- Typography: Poppins sans-serif (all headings, body, and captions), mandatory font-variant-numeric: tabular-nums on all dates (DD/MM/YYYY), academic periods (YYYY/YYYY), counts, and IDs.
- Spacing, Radius, Elevation & Icons: 8pt grid (4/8/16/24/32/40/48px), radius tokens (4px sm, 8px md, 16px lg, 9999px full), shadow-sm on static cards, shadow-lg ONLY on Drawer/Floating Tray/Modal, Lucide Icons ONLY (strokeWidth 1.5, 20px nav/buttons, 16px inline/badges).
- Desktop 1280px+ viewport safety: main content must use flex: 1; min-width: 0; padding: 32px; box-sizing: border-box; ZERO right-edge horizontal overflow or clipped buttons/links.

PERSISTENT LEFT VERTICAL SIDEBAR (240px width, #FFFFFF, 1px right border #AAB1BA):
- Top identity: "Sistem Internasionalisasi WU", subtitle "Westbridge University", role pill "[NAMA PERAN]".
- Navigation menu items: [DAFTAR MENU SESUAI PERAN], with "[MENU AKTIF]" styled as ACTIVE (#EBF3FE fill, 3px solid #3676E0 left border, #3676E0 semibold text & icon).
- NO global top utility bar, NO notification bell, NO chat, NO dark mode toggle, NO user avatar widget.

MAIN CONTENT AREA (ONLY ELEMENTS MAPPED TO SRS ACCEPTANCE CRITERIA):
[Tuliskan struktur blok, filter, tabel/form/kartu, dan data realistis Bahasa Indonesia sesuai SRS]

STRICT EXCLUSIONS:
- NO KPI/stat cards or trend charts (unless explicitly required by this User Story, e.g. LK01–LK06).
- NO CRUD buttons on read-only screens (K01–K04).
- NO Export PDF/Excel, Print, Bookmark, Favorite, or Share buttons outside AC.
- NO fictional metrics outside SRS (no QS world rankings, star ratings, AI scores).
- NO mixed icon libraries, NO neon/gradients, NO Lorem ipsum. Always use "Westbridge University (WU)".
```

---

## 13. Checklist Audit Visual & Kepatuhan Style Guide

Sebelum menyetujui layar atau implementasi UI dinyatakan selesai, periksa 10 poin berikut:

- [ ] **Kepatuhan Token & 60-30-10:** Seluruh warna, radius (`4/8/16/9999px`), shadow (`none/sm/md/lg`), dan spacing (`8pt`) mengacu tepat pada token CSS di dokumen ini.
- [ ] **Kontras & Aksesibilitas:** Teks putih hanya dipakai di atas `#3676E0` (`Primary-600`) atau `#096961` (`Secondary-700`); warna `Warning` selalu memakai teks gelap `#92400E` di atas `#FFFBEB`.
- [ ] **Tipografi & `tabular-nums`:** Menggunakan `Poppins` dan menerapkan `font-variant-numeric: tabular-nums` pada seluruh tanggal (`DD/MM/YYYY`), periode (`YYYY/YYYY`), nomor MoU, dan angka tabel.
- [ ] **Ikonografi Seragam:** Hanya memakai **Lucide Icons** dengan `strokeWidth={1.5}` dan ukuran konsisten (`24/20/16px`).
- [ ] **Sidebar & Tata Letak Konsisten:** Lebar `240px`, identitas `Sistem Internasionalisasi WU` + `Westbridge University` + role pill, menu aktif `#EBF3FE` + border kiri `3px solid #3676E0`, tanpa top utility bar liar.
- [ ] **Anti-Overflow Desktop `1280px+`:** Tepi kanan tabel, kolom `Aksi`, tombol `Reset Filter`, status pill, dan paginasi `Berikutnya` tampil utuh tanpa terpotong.
- [ ] **Bebas Elemen Terlarang:** Tidak ada lonceng notifikasi, avatar, kartu KPI liar, tombol Export/Print/Bookmark, maupun tombol CRUD pada layar *read-only*.
- [ ] **Taksonomi & Aturan Bisnis WU:** Menggunakan Bahasa Indonesia konsisten, 8 Jenis Kegiatan & 8 Bidang Kerja Sama baku, mendukung 3 kondisi legalitas MoU, dan mengunci katalog K02 hanya pada status `Published`.
- [ ] **Data Realistis & Valid:** Bebas `Lorem ipsum`, negara/universitas akurat, dan nama institusi tepat **Westbridge University (WU)**.
- [ ] **Cross-Link & Traceability SRS:** Tautan `<- Kembali` dan `Lihat ... ->` lengkap (tanpa *dead-end*) dan seluruh komponen terpetakan ke AC SRS.
