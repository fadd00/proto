/* ==========================================================================
   K05.2 Detail Laporan Kegiatan Prodi
   ========================================================================== */

(function () {
  document.addEventListener('DOMContentLoaded', () => {
    WU_UI.renderSidebar('k05');

    const id = WU_UI.getQueryParam('id');
    const reports = WU_DATA.getK05Reports();
    const report = reports.find((r) => r.id === id) || reports[0];

    if (!report) {
      document.getElementById('k05-detail-root').innerHTML = `
        <div class="table-card"><div class="empty-state">
          <h1 class="empty-state__title">Laporan tidak ditemukan</h1>
          <a href="k05.html" class="btn btn--primary">Kembali ke Laporan Prodi Saya</a>
        </div></div>
      `;
      return;
    }

    const partner = WU_DATA.getPartnerById(report.partnerId);
    const mou = report.mouNo ? WU_DATA.getMouByNo(report.mouNo) : null;

    let legalHtml = '';
    if (mou) {
      legalHtml = `
        <div>${WU_UI.renderStatusPill(mou.status)}</div>
        <div class="meta-field">
          <span class="meta-field__label">Dasar Hukum Kegiatan</span>
          <span class="meta-field__value meta-field__value--bold tabular-nums">MoU No. ${WU_UI.escapeHtml(mou.no)}</span>
        </div>
        <div class="meta-field">
          <span class="meta-field__label">Masa Berlaku</span>
          <span class="meta-field__value tabular-nums">${WU_UI.escapeHtml(mou.tglMulai)} – ${WU_UI.escapeHtml(mou.tglBerakhir)}</span>
        </div>
        <button type="button" class="table-action-link" style="padding:0;" data-open-mou="${WU_UI.escapeHtml(mou.no)}">
          <span>Lihat Detail MoU</span>
          ${WU_ICONS.svg('arrow-right', 15)}
        </button>
      `;
    } else {
      legalHtml = `
        <div>${WU_UI.renderStatusPill('Belum Ada MoU')}</div>
        <div class="meta-field">
          <span class="meta-field__label">Dasar Hukum Kegiatan</span>
          <span class="meta-field__value meta-field__value--bold">Dilaksanakan Tanpa MoU</span>
        </div>
        <div class="meta-field">
          <span class="meta-field__label">Masa Berlaku</span>
          <span class="meta-field__value data-table__muted-cell">Tidak mensyaratkan dokumen MoU aktif</span>
        </div>
        <a href="k01.html" class="cross-link cross-link--sm">
          <span>Lihat Daftar MoU</span>
          ${WU_ICONS.svg('arrow-right', 15)}
        </a>
      `;
    }

    const attachments = report.attachments || [
      { name: 'Laporan_Akhir_Kegiatan.pdf', size: '2.8 MB' },
    ];

    document.getElementById('k05-detail-root').innerHTML = `
      <header class="page-header">
        <a href="k05.html" class="back-link">
          ${WU_ICONS.svg('arrow-left', 16)}
          <span>Kembali ke Laporan Prodi Saya</span>
        </a>
        <div class="page-header__title-row">
          <h1 class="page-title">${WU_UI.escapeHtml(report.nama)}</h1>
          ${WU_UI.renderStatusPill(report.status)}
        </div>
        <div style="margin-top:6px;">
          <a href="k05-form.html?id=${encodeURIComponent(report.id)}" class="btn btn--outline-primary btn--sm">
            Edit Laporan
          </a>
        </div>
      </header>

      <div class="detail-layout">
        <div class="detail-col">
          <section class="section-card">
            <div class="section-card__header">
              <h2 class="section-card__title">INFORMASI UTAMA</h2>
            </div>
            <div class="section-card__body">
              <div class="meta-grid meta-grid--3">
                <div class="meta-field">
                  <span class="meta-field__label">Prodi Pelaksana</span>
                  <span class="meta-field__value meta-field__value--bold">${WU_UI.escapeHtml(report.prodi)}</span>
                </div>
                <div class="meta-field">
                  <span class="meta-field__label">Jenis Kegiatan</span>
                  <span class="meta-field__value">${WU_UI.escapeHtml(report.jenis)}</span>
                </div>
                <div class="meta-field">
                  <span class="meta-field__label">Jumlah Peserta</span>
                  <span class="meta-field__value meta-field__value--bold tabular-nums">${WU_UI.escapeHtml(report.peserta)} Peserta</span>
                </div>
              </div>
              <hr class="meta-divider">
              <div class="meta-grid meta-grid--4">
                <div class="meta-field">
                  <span class="meta-field__label">Partner</span>
                  <span class="meta-field__value meta-field__value--bold">${WU_UI.escapeHtml(report.partner)}</span>
                </div>
                <div class="meta-field">
                  <span class="meta-field__label">Negara</span>
                  <span class="meta-field__value">${WU_UI.escapeHtml(report.negara)}</span>
                </div>
                <div class="meta-field">
                  <span class="meta-field__label">Tanggal Pelaksanaan</span>
                  <span class="meta-field__value tabular-nums">${WU_UI.escapeHtml(report.tanggal)}</span>
                </div>
                <div class="meta-field">
                  <span class="meta-field__label">Periode</span>
                  <span class="meta-field__value tabular-nums">${WU_UI.escapeHtml(report.periode)}</span>
                </div>
              </div>
              <hr class="meta-divider">
              <div class="meta-field">
                <span class="meta-field__label">Bidang Kerja Sama</span>
                <div style="margin-top:4px;">${WU_UI.renderTaxonomyTags(report.bidang)}</div>
              </div>
            </div>
          </section>

          <section class="section-card">
            <div class="section-card__header">
              <h2 class="section-card__title">SUBSTANSI &amp; HASIL KEGIATAN</h2>
            </div>
            <div class="section-card__body" style="gap:20px;">
              <div class="narrative-block">
                <h3 class="narrative-block__label">DESKRIPSI KEGIATAN</h3>
                <p class="narrative-block__text">${WU_UI.escapeHtml(report.deskripsi || 'Belum diisi.')}</p>
              </div>
              <hr class="meta-divider">
              <div class="narrative-block">
                <h3 class="narrative-block__label">HASIL KEGIATAN</h3>
                <p class="narrative-block__text">${WU_UI.escapeHtml(report.hasil || 'Belum dilengkapi (status Draft).')}</p>
              </div>
            </div>
          </section>

          <section class="section-card">
            <div class="section-card__header">
              <h2 class="section-card__title">DOKUMENTASI &amp; LAMPIRAN KEGIATAN</h2>
            </div>
            <div class="section-card__body" style="gap:10px;">
              ${attachments
                .map(
                  (a) => `
                  <div class="attachment-item">
                    <span>${WU_UI.escapeHtml(a.name)} — <span class="tabular-nums">${WU_UI.escapeHtml(a.size)}</span></span>
                    <button type="button" class="table-action-link" data-preview-file="${WU_UI.escapeHtml(a.name)}">Lihat Berkas</button>
                  </div>
                `
                )
                .join('')}
            </div>
          </section>
        </div>

        <div class="detail-col">
          <section class="section-card">
            <div class="section-card__header">
              <h2 class="section-card__title">DASAR HUKUM / MOU</h2>
            </div>
            <div class="section-card__body">${legalHtml}</div>
          </section>

          <section class="section-card">
            <div class="section-card__header">
              <h2 class="section-card__title">INFORMASI PARTNER TERLIBAT</h2>
            </div>
            <div class="section-card__body">
              <div class="meta-field">
                <span class="meta-field__label">Nama Partner</span>
                <span class="meta-field__value meta-field__value--bold">${WU_UI.escapeHtml(report.partner)}</span>
              </div>
              <div class="meta-field">
                <span class="meta-field__label">Negara</span>
                <span class="meta-field__value">${WU_UI.escapeHtml(report.negara)}</span>
              </div>
              <div class="meta-field">
                <span class="meta-field__label">Bidang Kerja Sama</span>
                <div style="margin-top:4px;">${WU_UI.renderTaxonomyTags(partner.bidang)}</div>
              </div>
              <div class="meta-field">
                <span class="meta-field__label">Informasi Kontak Institusi</span>
                <span class="meta-field__value">${WU_UI.escapeHtml(partner.kontak)}</span>
              </div>
              <a
                href="k04.html?partner=${encodeURIComponent(report.partnerId)}&from=k05-detail"
                class="btn btn--outline-primary btn--full"
                style="margin-top:4px;"
              >
                <span>Lihat Profil &amp; Rekam Jejak Partner</span>
                ${WU_ICONS.svg('arrow-right', 16)}
              </a>
            </div>
          </section>
        </div>
      </div>
    `;

    document.querySelectorAll('[data-open-mou]').forEach((btn) => {
      btn.addEventListener('click', () => {
        WU_UI.openMouDrawer(btn.dataset.openMou, { fromScreen: 'k05-detail' });
      });
    });

    document.querySelectorAll('[data-preview-file]').forEach((btn) => {
      btn.addEventListener('click', () => {
        WU_UI.showToast(`Pratinjau berkas "${btn.dataset.previewFile}" (simulasi prototype).`);
      });
    });
  });
})();
