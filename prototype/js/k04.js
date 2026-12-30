/* ==========================================================================
   K04.1 Profil & Rekam Jejak Partner (3-Card Stack · Context-Aware Navigation)
   ========================================================================== */

(function () {
  document.addEventListener('DOMContentLoaded', () => {
    const partnerId = WU_UI.getQueryParam('partner') || 'ntu';
    const from = WU_UI.getQueryParam('from') || 'k03';
    const idsParam = WU_UI.getQueryParam('ids') || '';
    const kegParam = WU_UI.getQueryParam('keg') || '';

    const activeSidebar = from === 'k01' ? 'k01' : from === 'k02-detail' ? 'k02' : from === 'k05-detail' ? 'k05' : 'k03';
    WU_UI.renderSidebar(activeSidebar);

    const partner = WU_DATA.getPartnerById(partnerId);
    const partnerMous = WU_DATA.getMousByPartnerId(partner.id);
    const partnerKegiatan = WU_DATA.getKegiatanByPartnerId(partner.id);

    document.title = `${partner.nama} — Profil & Rekam Jejak Partner`;

    let backHref = 'k03.html';
    let backText = 'Kembali ke Eksplorasi Partner';
    if (from === 'k03-matrix') {
      backHref = idsParam ? `k03-matrix.html?ids=${encodeURIComponent(idsParam)}` : 'k03-matrix.html';
      backText = 'Kembali ke Matriks Perbandingan';
    } else if (from === 'k01') {
      backHref = 'k01.html';
      backText = 'Kembali ke Daftar MoU';
    } else if (from === 'k02-detail') {
      backHref = kegParam ? `k02-detail.html?id=${encodeURIComponent(kegParam)}` : 'k02.html';
      backText = 'Kembali ke Detail Kegiatan';
    } else if (from === 'k05-detail') {
      backHref = 'k05.html';
      backText = 'Kembali ke Laporan Prodi Saya';
    }

    const aktifCount = partnerMous.filter((m) => m.status === 'Aktif').length;
    const berakhirCount = partnerMous.filter((m) => m.status === 'Berakhir').length;
    const mouSummaryMeta =
      partnerMous.length > 0
        ? `${partnerMous.length} Dokumen (${aktifCount} Aktif, ${berakhirCount} Berakhir)`
        : '0 Dokumen MoU';

    const mouRowsHtml =
      partnerMous.length > 0
        ? partnerMous
            .map(
              (m) => `
              <tr>
                <td class="data-table__primary-cell tabular-nums">MoU No. ${WU_UI.escapeHtml(m.no)}</td>
                <td class="data-table__muted-cell">${WU_UI.escapeHtml(m.ruangLingkup)}</td>
                <td class="tabular-nums" style="white-space:nowrap;">${WU_UI.escapeHtml(m.tglMulai)}</td>
                <td class="tabular-nums" style="white-space:nowrap;">${WU_UI.escapeHtml(m.tglBerakhir)}</td>
                <td>${WU_UI.renderStatusPill(m.status)}</td>
                <td class="data-table__actions-col">
                  <button type="button" class="table-action-link" data-open-mou="${WU_UI.escapeHtml(m.no)}" data-track="k04-mou-detail-${m.no}">
                    Lihat Detail ${WU_ICONS.svg('arrow-right', 14)}
                  </button>
                </td>
              </tr>
            `
            )
            .join('')
        : `<tr><td colspan="6" class="data-table__muted-cell" style="text-align:center;padding:24px;">Belum memiliki dokumen MoU terdaftar dengan Westbridge University — kegiatan kerja sama tetap dapat dilaksanakan tanpa MoU.</td></tr>`;

    const prodiOptions = [...new Set(partnerKegiatan.map((k) => k.prodi))].sort();
    const jenisOptions = [...new Set(partnerKegiatan.map((k) => k.jenis))].sort();
    const periodeOptions = [...new Set(partnerKegiatan.map((k) => k.periode))].sort().reverse();

    document.getElementById('k04-root').innerHTML = `
      <header class="page-header">
        <a href="${backHref}" class="back-link" data-track="k04-back">
          ${WU_ICONS.svg('arrow-left', 16)}
          <span>${WU_UI.escapeHtml(backText)}</span>
        </a>
        <div class="page-header__title-row">
          <h1 class="page-title">Profil &amp; Rekam Jejak Partner</h1>
          ${WU_UI.renderStatusPill(partner.statusMoU)}
        </div>
        <p class="page-subtitle">Identitas institusi, riwayat payung hukum MoU, dan kegiatan kerja sama berstatus Published bersama Westbridge University.</p>
      </header>

      <!-- Card 1: PROFIL PARTNER -->
      <section class="section-card">
        <div class="section-card__header">
          <h2 class="section-card__title">PROFIL PARTNER</h2>
        </div>
        <div class="section-card__body">
          <div class="meta-grid meta-grid--3">
            <div class="meta-field">
              <span class="meta-field__label">Nama Partner</span>
              <span class="meta-field__value meta-field__value--bold">${WU_UI.escapeHtml(partner.nama)}</span>
            </div>
            <div class="meta-field">
              <span class="meta-field__label">Negara</span>
              <span class="meta-field__value">${WU_UI.escapeHtml(partner.negara)}</span>
            </div>
            <div class="meta-field">
              <span class="meta-field__label">Bidang Kerja Sama</span>
              <div style="margin-top:4px;">${WU_UI.renderTaxonomyTags(partner.bidang)}</div>
            </div>
          </div>

          <hr class="meta-divider">

          <div class="meta-grid meta-grid--3">
            <div class="meta-field">
              <span class="meta-field__label">Informasi Kontak Institusi</span>
              <span class="meta-field__value">${WU_UI.escapeHtml(partner.kontak)}</span>
            </div>
            <div class="meta-field" style="grid-column: span 2;">
              <span class="meta-field__label">Prodi WU yang Pernah Bekerja Sama</span>
              <span class="meta-field__value">${WU_UI.escapeHtml(partner.prodiProfil || partner.prodiPernah)}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Card 2: RIWAYAT PAYUNG HUKUM MOU -->
      <section class="section-card">
        <div class="section-card__header">
          <h2 class="section-card__title">RIWAYAT PAYUNG HUKUM MOU</h2>
          <span class="section-card__meta tabular-nums">${WU_UI.escapeHtml(mouSummaryMeta)}</span>
        </div>
        <div class="section-card__body">
          <div class="table-card" style="box-shadow:none;">
            <div class="table-wrapper" tabindex="0" role="region" aria-label="Tabel riwayat payung hukum MoU">
              <table class="data-table data-table--compact">
                <thead>
                  <tr>
                    <th scope="col" style="width:20%;">Nomor MoU</th>
                    <th scope="col" style="width:32%;">Ruang Lingkup Kerja Sama</th>
                    <th scope="col" style="width:13%;">Tanggal Mulai</th>
                    <th scope="col" style="width:13%;">Tanggal Berakhir</th>
                    <th scope="col" style="width:11%;">Status</th>
                    <th scope="col" class="data-table__actions-col" style="width:11%;">Aksi</th>
                  </tr>
                </thead>
                <tbody>${mouRowsHtml}</tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <!-- Card 3: RIWAYAT KEGIATAN KERJA SAMA (PUBLISHED) -->
      <section class="section-card">
        <div class="section-card__header">
          <h2 class="section-card__title">RIWAYAT KEGIATAN KERJA SAMA (PUBLISHED)</h2>
          <span class="section-card__meta">Hanya kegiatan berstatus Published</span>
        </div>
        <div class="section-card__body">
          <search aria-label="Filter riwayat kegiatan partner">
            <form id="k04-filter-form" class="filter-row" novalidate>
              <div class="filter-field">
                <label for="k04-prodi" class="visually-hidden">Filter Prodi</label>
                <select id="k04-prodi" class="form-select">
                  <option value="">Prodi: Semua Prodi</option>
                  ${prodiOptions.map((p) => `<option value="${WU_UI.escapeHtml(p)}">${WU_UI.escapeHtml(p)}</option>`).join('')}
                </select>
              </div>
              <div class="filter-field">
                <label for="k04-jenis" class="visually-hidden">Filter Jenis Kegiatan</label>
                <select id="k04-jenis" class="form-select">
                  <option value="">Jenis: Semua Jenis</option>
                  ${jenisOptions.map((j) => `<option value="${WU_UI.escapeHtml(j)}">${WU_UI.escapeHtml(j)}</option>`).join('')}
                </select>
              </div>
              <div class="filter-field">
                <label for="k04-periode" class="visually-hidden">Filter Periode</label>
                <select id="k04-periode" class="form-select">
                  <option value="">Periode: Semua Periode</option>
                  ${periodeOptions.map((pr) => `<option value="${WU_UI.escapeHtml(pr)}">${WU_UI.escapeHtml(pr)}</option>`).join('')}
                </select>
              </div>
              <button type="button" id="k04-reset" class="btn btn--outline">
                ${WU_ICONS.svg('rotate-ccw', 15)}
                <span>Reset Filter</span>
              </button>
            </form>
          </search>

          <div class="table-card" style="box-shadow:none;">
            <div class="table-wrapper" tabindex="0" role="region" aria-label="Tabel riwayat kegiatan Published">
              <table class="data-table data-table--compact">
                <thead>
                  <tr>
                    <th scope="col" style="width:36%;">Nama Kegiatan</th>
                    <th scope="col" style="width:20%;">Prodi Pelaksana</th>
                    <th scope="col" style="width:24%;">Jenis Kegiatan</th>
                    <th scope="col" style="width:12%;">Tanggal</th>
                    <th scope="col" class="data-table__actions-col" style="width:8%;">Aksi</th>
                  </tr>
                </thead>
                <tbody id="k04-kegiatan-tbody"></tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    `;

    const prodiSel = document.getElementById('k04-prodi');
    const jenisSel = document.getElementById('k04-jenis');
    const periodeSel = document.getElementById('k04-periode');
    const tbody = document.getElementById('k04-kegiatan-tbody');

    function renderKegiatanRows() {
      const fProdi = prodiSel.value;
      const fJenis = jenisSel.value;
      const fPeriode = periodeSel.value;
      prodiSel.classList.toggle('form-select--active', Boolean(fProdi));
      jenisSel.classList.toggle('form-select--active', Boolean(fJenis));
      periodeSel.classList.toggle('form-select--active', Boolean(fPeriode));

      const filtered = partnerKegiatan.filter((k) => {
        if (fProdi && k.prodi !== fProdi) return false;
        if (fJenis && k.jenis !== fJenis) return false;
        if (fPeriode && k.periode !== fPeriode) return false;
        return true;
      });

      if (filtered.length === 0) {
        tbody.innerHTML =
          '<tr><td colspan="5" class="data-table__muted-cell" style="text-align:center;padding:24px;">Tidak ada kegiatan berstatus Published yang sesuai filter.</td></tr>';
        return;
      }

      tbody.innerHTML = filtered
        .map(
          (k) => `
          <tr>
            <td class="data-table__primary-cell">${WU_UI.escapeHtml(k.nama)}</td>
            <td>${WU_UI.escapeHtml(k.prodi)}</td>
            <td class="data-table__muted-cell">${WU_UI.escapeHtml(k.jenis)}</td>
            <td class="tabular-nums" style="white-space:nowrap;">${WU_UI.escapeHtml(k.tanggal)}</td>
            <td class="data-table__actions-col">
              <a href="k02-detail.html?id=${encodeURIComponent(k.id)}&from=k04" class="table-action-link" data-track="k04-kegiatan-${k.id}">
                Lihat Detail
              </a>
            </td>
          </tr>
        `
        )
        .join('');
    }

    document.getElementById('k04-filter-form').addEventListener('submit', (e) => e.preventDefault());
    prodiSel.addEventListener('change', renderKegiatanRows);
    jenisSel.addEventListener('change', renderKegiatanRows);
    periodeSel.addEventListener('change', renderKegiatanRows);
    document.getElementById('k04-reset').addEventListener('click', () => {
      prodiSel.value = '';
      jenisSel.value = '';
      periodeSel.value = '';
      renderKegiatanRows();
    });

    document.querySelectorAll('[data-open-mou]').forEach((btn) => {
      btn.addEventListener('click', () => {
        WU_UI.openMouDrawer(btn.dataset.openMou, { hidePartnerLink: true, fromScreen: 'k04' });
      });
    });

    renderKegiatanRows();
  });
})();
