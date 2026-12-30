# Hi-Fi Prototype Web — Sistem Informasi Internasionalisasi Westbridge University (WU)

**Peran:** UX Designer 1 — Ketua Prodi (`K01–K05`)  
**Tahap:** UCP 3 (*Hi-Fi Prototype & User Testing*)  
**Style Guide:** `../design_system_dashboard_dosen.md` (*Level Surface* — `Poppins`, `Academic Blue #3676E0`, `Cool Slate`, Lucide Icons `1.5px`)

---

## Peta Rute Multi-Page (Terpisah untuk Heatmap Microsoft Clarity)

| Rute | Layar | Fitur Utama |
| :--- | :--- | :--- |
| `/k01.html` | **K01.1 Daftar MoU + K01.2 Side Drawer** | Pencarian partner, 3 filter + chip aktif, empty state, paginasi 24 MoU, Side Drawer native `<dialog>` (Aktif & Berakhir) dengan riwayat pemanfaatan & cross-link |
| `/k02.html` | **K02.1 Referensi Kegiatan (`Published`)** | Banner khusus `Published`, pencarian + 5 filter (termasuk popover periode `K02.1c`), chip aktif, paginasi 38 kegiatan |
| `/k02-detail.html` | **K02.2 Detail Kegiatan (4 Blok)** | Layout 2 kolom (Informasi Utama, Substansi & Hasil, Dasar Hukum MoU vs `Dilaksanakan Tanpa MoU`, Informasi Partner Terlibat) |
| `/k03.html` | **K03.1 Eksplorasi Partner + Floating Tray** | Filter 4 kriteria kebutuhan, kartu seleksi checkbox (`#EBF3FE` + border `#3676E0`), Floating Comparison Tray maks. 4 partner |
| `/k03-matrix.html` | **K03.2 Matriks Perbandingan Partner** | Komparasi berdampingan 2–4 partner pada tepat 6 atribut wajib AC 5 SRS, tombol `+ Tambah Partner` hingga batas `4/4`, link `Lihat Rekam Jejak` |
| `/k04.html` | **K04.1 Profil & Rekam Jejak Partner** | 3 kartu penuh (Profil & kontak, Riwayat Payung Hukum MoU, Riwayat Kegiatan Published berfilter) |
| `/k05.html` | **K05.1–K05.4 Laporan Prodi Saya** | CRUD interaktif (`localStorage`), `k05-detail.html`, `k05-form.html`, dan modal konfirmasi hapus `<dialog>` |
| `/lk01.html` | **LK01.1–LK01.2 Keaktifan Program Studi** | 3 kartu KPI (`142`, `18`, `2`), filter fakultas/status, peringkat 20 prodi, Side Drawer berpaginasi + *cross-link* ke `LK04` |
| `/lk02.html` | **LK02.1–LK02.2 Aktivitas Partner** | 3 kartu KPI (`24`, `18`, `6`), filter status & MoU, 24 partner + Side Drawer ringkasan & riwayat kegiatan |
| `/lk03.html` | **LK03.1a–c & LK03.2 Pemanfaatan MoU** | Banner peringatan 12 MoU dorman, 3 tab (`Semua MoU`, `MoU Aktif Belum Digunakan`, `MoU Sering Digunakan`) + Side Drawer rekomendasi |
| `/lk04.html` | **LK04.1–LK04.2 Analisis Jenis Kegiatan** | Grafik 8 batang horizontal interaktif (60 kegiatan Published; klik kategori langsung memfilter tabel) + Side Drawer detail kegiatan |
| `/lk05.html` | **LK05.1–LK05.2 Sebaran Negara Partner** | Pemetaan 18 negara sasaran (`Terjangkau` / `Belum Terjangkau`) + Side Drawer daftar mitra dengan *cross-link* ke `LK02` |
| `/lk06.html` | **LK06.1–LK06.2 Partner Aktif Tanpa MoU** | Daftar partner aktif tanpa MoU berlaku + Side Drawer evaluasi `Perlu Tindak Lanjut` & rekomendasi pembaruan/inisiasi MoU |
| `/testing-hub.html` | **Moderator Testing Hub** *(tidak di sidebar)* | Setup Microsoft Clarity ID, mulai sesi tester baru, rekap Time Success / Dead-Click / SEQ / SUS, cadangan Local Heatmap, Export CSV/JSON |
| `/evaluasi.html` | **Kuesioner SEQ & SUS** *(tidak di sidebar)* | Pengisian SEQ (1–7) & 10 butir SUS (1–5) + kalkulator otomatis skor SUS & Grade |

---

## Cara Mengaktifkan Microsoft Clarity & Deploy HTTPS

1. Buat project gratis di [clarity.microsoft.com](https://clarity.microsoft.com) → salin **Project ID** (mis. `p9x8k2m4qr`).
2. Tempel Project ID tersebut ke `js/config.js` pada `CLARITY_PROJECT_ID: 'PASTE_ID_DISINI'` *(atau isi langsung lewat `/testing-hub.html` / parameter `?clarity=PASTE_ID_DISINI`)*.
3. **Deploy folder `prototype/` ke HTTPS** (pilih salah satu yang tercepat):
   - **Vercel:** `npx vercel prototype` (atau drag-and-drop / hubungkan repo GitHub dengan Root Directory `prototype`).
   - **Netlify Drop:** drag folder `prototype/` ke [app.netlify.com/drop](https://app.netlify.com/drop).
   - **GitHub Pages:** push folder `prototype/` ke branch `main` lalu aktifkan GitHub Pages.
4. Saat sesi testing berlangsung:
   - Tekan **`Ctrl + Shift + M`** untuk memunculkan/menyembunyikan **Moderator HUD** (timer Task 1–3, hitung dead-click, dan tombol Local Heatmap).
   - Jika tidak ditekan, tampilan prototype **100% bersih** tanpa elemen tambahan.
