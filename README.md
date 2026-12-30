# Sistem Informasi Internasionalisasi — Westbridge University (WU)

Hi-Fi Interactive Prototype (HTML + CSS + JS) & dokumentasi UCP 2–3 proyek SRS *Final Project Prototyping* 2026/2027.

- **Live Prototype (Cloudflare Workers Static Assets):** https://westborn.hutamalabs.dev
  - Ketua Prodi (`K01–K05`): https://westborn.hutamalabs.dev/k01
  - Kepala Lembaga Kerjasama (`LK01–LK06`): https://westborn.hutamalabs.dev/lk01
  - Testing Hub & Evaluasi SEQ/SUS: https://westborn.hutamalabs.dev/testing-hub · https://westborn.hutamalabs.dev/evaluasi
- **Deploy ulang setelah perubahan di `prototype/`:** `cf deploy prototype`

## Struktur Direktori

- [`prototype/`](./prototype/) — **Hi-Fi Interactive Prototype Web (Level Surface)** siap deploy HTTPS:
  - **Ketua Prodi (`K01–K05`):** `k01.html` (Daftar MoU + Side Drawer), `k02.html` & `k02-detail.html` (Referensi & Detail Kegiatan `Published`), `k03.html` & `k03-matrix.html` (Eksplorasi Partner, Floating Comparison Tray, & Matriks 6 Atribut), `k04.html` (Profil & Rekam Jejak Partner), `k05.html` / `k05-detail.html` / `k05-form.html` (Laporan Prodi Saya CRUD).
  - **Kepala Lembaga Kerjasama (`LK01–LK06`):** `lk01.html` (Keaktifan Prodi), `lk02.html` (Aktivitas Partner), `lk03.html` (Evaluasi Pemanfaatan MoU — 3 Tab), `lk04.html` (Analisis 8 Jenis Kegiatan + Grafik Interaktif), `lk05.html` (Sebaran Negara Partner), `lk06.html` (Partner Aktif Tanpa MoU).
  - **Alat Ukur UCP 3:** Integrasi **Microsoft Clarity** (`js/config.js`), **Mini-Tracker JS** (`Ctrl + Shift + M`), `testing-hub.html`, dan `evaluasi.html` (SEQ 1–7 & SUS 1–5 otomatis).
- [`design_system_dashboard_dosen.md`](./design_system_dashboard_dosen.md) — Style Guide & Design System *Level Surface* (`Poppins`, `Academic Blue`, `Academic Teal`, `Cool Slate`).
- [`DESIGN.md`](./DESIGN.md) & [`wireframes/`](./wireframes/) — Panduan & wireframe monokrom *Level Skeleton* (UCP 2).
- [`exports/surface/`](./exports/surface/) — 36 ekspor PNG `1440px` *Level Surface* dari Figma.
- [`ucp3/`](./ucp3/) & [`ucp3_hifi_prototype.md`](./ucp3_hifi_prototype.md) — Rencana kerja, asumsi & value (`K01–K03`), audit prototype, serta prosedur/skenario/instrumen *user testing* UCP 3.
