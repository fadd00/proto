/* ==========================================================================
   K02.2 Halaman Penuh Detail Kegiatan Kerja Sama (4 Blok: Dengan / Tanpa MoU)
   ========================================================================== */

(function () {
  document.addEventListener('DOMContentLoaded', () => {
    WU_UI.renderSidebar('k02');

    const id = WU_UI.getQueryParam('id') || 'keg-01';
    const from = WU_UI.getQueryParam('from') || '';
    const kegiatan = WU_DATA.getKegiatanById(id);
    const partner = WU_DATA.getPartnerById(kegiatan.partnerId);
    const mou = kegiatan.mouNo ? WU_DATA.getMouByNo(kegiatan.mouNo) : null;

    document.title = `${kegiatan.nama} — Sistem Internasionalisasi WU`;

    let backHref = 'k02.html';
    let backText = 'Kembali ke Daftar Kegiatan';
    if (from === 'k01') {
      backHref = 'k01.html';
      backText = 'Kembali ke Daftar MoU';
    } else if (from === 'k04') {
      backHref = `k04.html?partner=${encodeURIComponent(partner.id)}`;
      backText = 'Kembali ke Profil Partner';
    }

    // Block 3: Dasar Hukum / MoU (explicitly supports Aktif, Berakhir, & Tanpa MoU)
    let legalBlockHtml = '';
    if (mou) {
      legalBlockHtml = `
        <div>${WU_UI.renderStatusPill(mou.status)}</div>
        <div class="meta-field">
          <span class="meta-field__label">Dasar Hukum Kegiatan</span>
          <span class="meta-field__value meta-field__value--bold tabular-nums">MoU No. ${WU_UI.escapeHtml(mou.no)}</span>
        </div>
        <div class="meta-field">
          <span class="meta-field__label">Masa Berlaku</span>
          <span class="meta-field__value tabular-nums">${WU_UI.escapeHtml(mou.tglMulai)} – ${WU_UI.escapeHtml(mou.tglBerakhir)}</span>
        </div>
        <button
          type="button"
          class="table-action-link"
          style="padding:0;"
          data-open-mou="${WU_UI.escapeHtml(mou.no)}"
          data-track="k02-detail-lihat-mou"
        >
          <span>Lihat Detail MoU</span>
          ${WU_ICONS.svg('external-link', 14)}
        </button>
      `;
    } else {
      legalBlockHtml = `
        <div>${WU_UI.renderStatusPill('Belum Ada MoU')}</div>
        <div class="meta-field">
          <span class="meta-field__label">Dasar Hukum Kegiatan</span>
          <span class="meta-field__value meta-field__value--bold">Dilaksanakan Tanpa MoU</span>
        </div>
        <div class="meta-field">
          <span class="meta-field__label">Masa Berlaku</span>
          <span class="meta-field__value data-table__muted-cell">Tidak mensyaratkan dokumen MoU aktif</span>
        </div>
        <a
          href="k01.html"
          class="cross-link cross-link--sm"
          data-track="k02-detail-lihat-daftar-mou"
        >
          <span>Lihat Daftar MoU</span>
          ${WU_ICONS.svg('external-link', 14)}
        </a>
      `;
    }

    const partnerBidang = partner ? partner.bidang : kegiatan.bidang;
    const partnerKontak = partner ? partner.kontak : 'international@partner.edu';

    document.getElementById('k02-detail-root').innerHTML = `
      <header class="page-header">
        <a href="${backHref}" class="back-link" data-track="k02-detail-back">
          ${WU_ICONS.svg('arrow-left', 16)}
          <span>${WU_UI.escapeHtml(backText)}</span>
        </a>
        <div class="page-header__title-row">
          <h1 class="page-title">${WU_UI.escapeHtml(kegiatan.nama)}</h1>
          ${WU_UI.renderStatusPill(kegiatan.status)}
        </div>
      </header>

      <div class="detail-layout">
        <!-- Left Column (66%) — Block 1 & Block 2 -->
        <div class="detail-col">
          <section class="section-card">
            <div class="section-card__header">
              <h2 class="section-card__title">INFORMASI UTAMA</h2>
            </div>
            <div class="section-card__body">
              <div class="meta-grid meta-grid--3">
                <div class="meta-field">
                  <span class="meta-field__label">Prodi Pelaksana</span>
                  <span class="meta-field__value meta-field__value--bold">${WU_UI.escapeHtml(kegiatan.prodi)}</span>
                </div>
                <div class="meta-field">
                  <span class="meta-field__label">Jenis Kegiatan</span>
                  <span class="meta-field__value">${WU_UI.escapeHtml(kegiatan.jenis)}</span>
                </div>
                <div class="meta-field">
                  <span class="meta-field__label">Jumlah Peserta</span>
                  <span class="meta-field__value meta-field__value--bold tabular-nums">${WU_UI.escapeHtml(kegiatan.peserta)} Peserta</span>
                </div>
              </div>

              <hr class="meta-divider">

              <div class="meta-grid meta-grid--4">
                <div class="meta-field">
                  <span class="meta-field__label">Partner</span>
                  <span class="meta-field__value meta-field__value--bold">${WU_UI.escapeHtml(kegiatan.partner)}</span>
                </div>
                <div class="meta-field">
                  <span class="meta-field__label">Negara</span>
                  <span class="meta-field__value">${WU_UI.escapeHtml(kegiatan.negara)}</span>
                </div>
                <div class="meta-field">
                  <span class="meta-field__label">Tanggal Pelaksanaan</span>
                  <span class="meta-field__value tabular-nums">${WU_UI.escapeHtml(kegiatan.tanggal)}</span>
                </div>
                <div class="meta-field">
                  <span class="meta-field__label">Periode</span>
                  <span class="meta-field__value tabular-nums">${WU_UI.escapeHtml(kegiatan.periode)}</span>
                </div>
              </div>

              <hr class="meta-divider">

              <div class="meta-field">
                <span class="meta-field__label">Bidang Kerja Sama</span>
                <div style="margin-top:4px;">${WU_UI.renderTaxonomyTags(kegiatan.bidang)}</div>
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
                <p class="narrative-block__text">${WU_UI.escapeHtml(kegiatan.deskripsi)}</p>
              </div>
              <hr class="meta-divider">
              <div class="narrative-block">
                <h3 class="narrative-block__label">HASIL KEGIATAN</h3>
                <p class="narrative-block__text">${WU_UI.escapeHtml(kegiatan.hasil)}</p>
              </div>
            </div>
          </section>
        </div>

        <!-- Right Column (34%) — Block 3 & Block 4 -->
        <div class="detail-col">
          <section class="section-card">
            <div class="section-card__header">
              <h2 class="section-card__title">DASAR HUKUM / MOU</h2>
            </div>
            <div class="section-card__body">
              ${legalBlockHtml}
            </div>
          </section>

          <section class="section-card">
            <div class="section-card__header">
              <h2 class="section-card__title">INFORMASI PARTNER TERLIBAT</h2>
            </div>
            <div class="section-card__body">
              <div class="meta-field">
                <span class="meta-field__label">Nama Partner</span>
                <span class="meta-field__value meta-field__value--bold">${WU_UI.escapeHtml(kegiatan.partner)}</span>
              </div>
              <div class="meta-field">
                <span class="meta-field__label">Negara</span>
                <span class="meta-field__value">${WU_UI.escapeHtml(kegiatan.negara)}</span>
              </div>
              <div class="meta-field">
                <span class="meta-field__label">Bidang Kerja Sama</span>
                <div style="margin-top:4px;">${WU_UI.renderTaxonomyTags(partnerBidang)}</div>
              </div>
              <div class="meta-field">
                <span class="meta-field__label">Informasi Kontak Institusi</span>
                <span class="meta-field__value">${WU_UI.escapeHtml(partnerKontak)}</span>
              </div>
              <a
                href="k04.html?partner=${encodeURIComponent(kegiatan.partnerId)}&from=k02-detail&keg=${encodeURIComponent(kegiatan.id)}"
                class="btn btn--outline-primary btn--full"
                style="margin-top:4px;"
                data-track="k02-detail-profil-partner"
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
        WU_UI.openMouDrawer(btn.dataset.openMou, { fromScreen: 'k02-detail' });
      });
    });
  });
})();
