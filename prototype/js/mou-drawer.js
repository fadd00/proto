/* ==========================================================================
   Westbridge University (WU) — Standalone Side Drawer Detail Dokumen MoU
   Completely independent of K01 page: opens in-place over ANY page without
   changing routes or losing underlying page context.
   ========================================================================== */

window.WU_MOU_DRAWER = (function () {
  const DRAWER_ID = 'wu-mou-drawer';

  function ensureDrawer() {
    let drawer = document.getElementById(DRAWER_ID);
    if (drawer) return drawer;

    drawer = document.createElement('dialog');
    drawer.id = DRAWER_ID;
    drawer.className = 'side-drawer';
    drawer.setAttribute('closedby', 'any');
    drawer.setAttribute('aria-labelledby', 'wu-mou-drawer-title');
    drawer.innerHTML = `
      <div class="side-drawer__header">
        <div>
          <h1 id="wu-mou-drawer-title" class="side-drawer__title">Detail Dokumen MoU</h1>
          <div class="side-drawer__meta" id="wu-mou-drawer-meta"></div>
        </div>
        <button
          type="button"
          id="wu-mou-drawer-close"
          class="icon-close-btn"
          aria-label="Tutup panel detail MoU"
          autofocus
          data-track="mou-drawer-close"
        >${WU_ICONS.svg('x', 20)}</button>
      </div>
      <div class="side-drawer__body" id="wu-mou-drawer-body"></div>
    `;
    document.body.appendChild(drawer);
    WU_UI.enhanceDialog(drawer);
    drawer.querySelector('#wu-mou-drawer-close').addEventListener('click', () => {
      WU_UI.closeDialog(drawer);
    });
    return drawer;
  }

  function open(mouNo, options = {}) {
    const mou = WU_DATA.getMouByNo(mouNo);
    if (!mou) {
      WU_UI.showToast(`Dokumen MoU "${mouNo}" tidak ditemukan.`);
      return;
    }

    const drawer = ensureDrawer();
    const fromScreen = options.fromScreen || (document.body?.dataset?.screen || 'k01').toLowerCase();
    const hidePartnerLink = Boolean(options.hidePartnerLink);

    drawer.querySelector('#wu-mou-drawer-meta').innerHTML = `
      ${WU_UI.renderStatusPill(mou.status)}
      <span class="side-drawer__doc-no tabular-nums">MoU No. ${WU_UI.escapeHtml(mou.no)}</span>
    `;

    const riwayatRows = (mou.drawerRiwayat || [])
      .map(
        (item) => `
        <tr>
          <td>
            <a href="k02-detail.html?id=${encodeURIComponent(item.id)}&from=${encodeURIComponent(fromScreen)}" class="cell-link-title" data-track="drawer-kegiatan-${item.id}">
              ${WU_UI.escapeHtml(item.nama)}
            </a>
            <span class="cell-stack-sub">${WU_UI.escapeHtml(item.prodi)}</span>
          </td>
          <td class="data-table__muted-cell">${WU_UI.escapeHtml(item.jenis)}</td>
          <td class="tabular-nums" style="white-space:nowrap;">${WU_UI.escapeHtml(item.tanggal)}</td>
        </tr>
      `
      )
      .join('');

    const partnerLinkHtml = hidePartnerLink
      ? ''
      : `
        <a
          href="k04.html?partner=${encodeURIComponent(mou.partnerId)}&from=${encodeURIComponent(fromScreen)}"
          class="cross-link cross-link--sm"
          data-track="drawer-profil-partner"
        >
          <span>Lihat Profil Partner</span>
          ${WU_ICONS.svg('external-link', 14)}
        </a>
      `;

    drawer.querySelector('#wu-mou-drawer-body').innerHTML = `
      <section class="section-card">
        <div class="section-card__header">
          <h2 class="section-card__title">INFORMASI DOKUMEN MOU</h2>
        </div>
        <div class="section-card__body">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;">
            <div class="meta-field">
              <span class="meta-field__label">Nama Partner</span>
              <span class="meta-field__value meta-field__value--bold">${WU_UI.escapeHtml(mou.partner)}</span>
            </div>
            ${partnerLinkHtml}
          </div>

          <div class="meta-grid meta-grid--3">
            <div class="meta-field">
              <span class="meta-field__label">Negara</span>
              <span class="meta-field__value">${WU_UI.escapeHtml(mou.negara)}</span>
            </div>
            <div class="meta-field">
              <span class="meta-field__label">Tanggal Mulai</span>
              <span class="meta-field__value tabular-nums">${WU_UI.escapeHtml(mou.tglMulai)}</span>
            </div>
            <div class="meta-field">
              <span class="meta-field__label">Tanggal Berakhir</span>
              <span class="meta-field__value tabular-nums">${WU_UI.escapeHtml(mou.tglBerakhir)}</span>
            </div>
          </div>

          <div class="meta-field">
            <span class="meta-field__label">Ruang Lingkup Kerja Sama</span>
            <span class="meta-field__value">${WU_UI.escapeHtml(mou.ruangLingkup)}</span>
          </div>
        </div>
      </section>

      <section>
        <h2 class="side-drawer__section-heading">Riwayat Pemanfaatan MoU</h2>
        <p class="side-drawer__section-sub">Kegiatan dan prodi lain di WU yang pernah menggunakan MoU ini.</p>
        <div class="table-card">
          <table class="data-table data-table--compact">
            <thead>
              <tr>
                <th scope="col" style="width:48%;">Nama Kegiatan &amp; Prodi</th>
                <th scope="col" style="width:32%;">Jenis Kegiatan</th>
                <th scope="col" style="width:20%;">Tanggal</th>
              </tr>
            </thead>
            <tbody>
              ${
                riwayatRows ||
                '<tr><td colspan="3" class="data-table__muted-cell" style="text-align:center;padding:24px;">Belum ada kegiatan berstatus Published yang tercatat menggunakan MoU ini.</td></tr>'
              }
            </tbody>
          </table>
        </div>
      </section>
    `;

    if (typeof window.clarity === 'function') {
      window.clarity('set', 'drawer_mou', mou.no);
    }

    if (!drawer.open) {
      drawer.showModal();
    }
  }

  function close() {
    const drawer = document.getElementById(DRAWER_ID);
    if (drawer && drawer.open) {
      WU_UI.closeDialog(drawer);
    }
  }

  return { open, close };
})();
