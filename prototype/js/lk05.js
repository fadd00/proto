/* ==========================================================================
   LK05.1 Sebaran Negara Partner & LK05.2 Side Drawer (Cross-Link -> LK02.2)
   ========================================================================== */

(function () {
  const PAGE_SIZE = 6;
  const state = { q: '', status: '', periode: '2026/2027', page: 1 };

  document.addEventListener('DOMContentLoaded', () => {
    WU_LK_SIDEBAR.render('lk05');

    document.getElementById('lk05-search-icon').innerHTML = WU_ICONS.svg('search', 16);
    document.getElementById('lk05-reset-icon').innerHTML = WU_ICONS.svg('rotate-ccw', 15);
    document.getElementById('lk05-drawer-close').innerHTML = WU_ICONS.svg('x', 20);

    const periodeSel = document.getElementById('lk05-periode');
    const searchInput = document.getElementById('lk05-search');
    const statusSel = document.getElementById('lk05-status');
    const drawer = document.getElementById('lk05-drawer');
    WU_UI.enhanceDialog(drawer);

    document.getElementById('lk05-drawer-close').addEventListener('click', () => WU_UI.closeDialog(drawer));
    document.getElementById('lk05-filter-form').addEventListener('submit', (e) => e.preventDefault());

    periodeSel.addEventListener('change', () => {
      state.periode = periodeSel.value;
    });
    searchInput.addEventListener('input', () => {
      state.q = searchInput.value.trim();
      state.page = 1;
      render();
    });
    statusSel.addEventListener('change', () => {
      state.status = statusSel.value;
      state.page = 1;
      render();
    });
    document.getElementById('lk05-reset').addEventListener('click', resetAll);

    function resetAll() {
      state.q = '';
      state.status = '';
      state.page = 1;
      searchInput.value = '';
      statusSel.value = '';
      render();
    }

    function openCountryDrawer(countryId) {
      const c = WU_LK_DATA.COUNTRIES.find((x) => x.id === countryId);
      if (!c) return;

      document.getElementById('lk05-drawer-title').textContent = c.nama;
      document.getElementById('lk05-drawer-pill').innerHTML = WU_UI.renderStatusPill(c.status);
      document.getElementById('lk05-drawer-subtitle').textContent = `${c.partnerCount} Partner Terdaftar · ${c.kegiatanCount} Kegiatan Published (T.A. ${state.periode})`;

      const bodyEl = document.getElementById('lk05-drawer-body');
      if (c.partners && c.partners.length > 0) {
        bodyEl.innerHTML = `
          <section>
            <h2 class="side-drawer__section-heading" style="margin-bottom:14px;">Daftar Institusi Mitra di ${WU_UI.escapeHtml(c.nama)}</h2>
            <div class="lk-partner-stack">
              ${c.partners
                .map(
                  (p) => `
                <div class="lk-partner-row-card">
                  <div>
                    <span class="lk-partner-row-card__name">${WU_UI.escapeHtml(p.nama)}</span>
                    <span class="lk-partner-row-card__meta tabular-nums">${WU_UI.escapeHtml(p.meta)}</span>
                  </div>
                  <a href="lk02.html?partner=${encodeURIComponent(p.id)}" class="cross-link cross-link--sm">
                    <span>Lihat</span>
                    ${WU_ICONS.svg('arrow-right', 14)}
                  </a>
                </div>
              `
                )
                .join('')}
            </div>
          </section>
        `;
      } else {
        bodyEl.innerHTML = `
          <div class="lk-callout">
            <h2 class="lk-callout__title">Peluang Perluasan Kemitraan</h2>
            <p class="lk-callout__body">
              Westbridge University belum memiliki institusi mitra maupun kegiatan Published di ${WU_UI.escapeHtml(c.nama)} pada T.A. ${WU_UI.escapeHtml(state.periode)}. Negara ini masuk daftar sasaran ekspansi internasionalisasi.
            </p>
          </div>
        `;
      }

      if (!drawer.open) drawer.showModal();
    }

    function render() {
      statusSel.classList.toggle('form-select--active', Boolean(state.status));

      const qLower = state.q.toLowerCase();
      const filtered = WU_LK_DATA.COUNTRIES.filter((c) => {
        if (qLower && !c.nama.toLowerCase().includes(qLower)) return false;
        if (state.status && c.status !== state.status) return false;
        return true;
      });

      const totalItems = filtered.length;
      const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
      if (state.page > totalPages) state.page = totalPages;
      const start = (state.page - 1) * PAGE_SIZE;
      const slice = filtered.slice(start, start + PAGE_SIZE);

      const tbody = document.getElementById('lk05-tbody');
      const emptyBox = document.getElementById('lk05-empty');

      if (totalItems === 0) {
        tbody.innerHTML = '';
        emptyBox.hidden = false;
        emptyBox.innerHTML = `
          <div class="empty-state">
            <div class="empty-state__icon">${WU_ICONS.svg('search', 36)}</div>
            <h2 class="empty-state__title">Negara sasaran tidak ditemukan</h2>
            <p class="empty-state__desc">Ubah kata kunci pencarian atau tekan Reset Filter.</p>
            <button type="button" class="btn btn--primary" id="lk05-empty-reset">Reset Filter</button>
          </div>
        `;
        document.getElementById('lk05-empty-reset')?.addEventListener('click', resetAll);
      } else {
        emptyBox.hidden = true;
        emptyBox.innerHTML = '';
        tbody.innerHTML = slice
          .map(
            (c) => `
            <tr>
              <td class="data-table__primary-cell">${WU_UI.escapeHtml(c.nama)}</td>
              <td>${WU_UI.renderStatusPill(c.status)}</td>
              <td class="tabular-nums" style="font-weight:700;color:var(--color-neutral-900);">${c.partnerCount} Partner</td>
              <td class="tabular-nums" style="font-weight:700;color:var(--color-neutral-900);">${c.kegiatanCount} Kegiatan</td>
              <td class="data-table__actions-col">
                <button type="button" class="table-action-link" data-open-country="${WU_UI.escapeHtml(c.id)}">Lihat Detail</button>
              </td>
            </tr>
          `
          )
          .join('');

        tbody.querySelectorAll('[data-open-country]').forEach((btn) => {
          btn.addEventListener('click', () => openCountryDrawer(btn.dataset.openCountry));
        });
      }

      WU_UI.renderPagination({
        container: document.getElementById('lk05-pagination'),
        currentPage: state.page,
        totalPages,
        totalItems,
        filteredFrom: WU_LK_DATA.COUNTRIES.length,
        itemLabel: 'Negara Sasaran',
        startIdx: totalItems === 0 ? 0 : start + 1,
        endIdx: start + slice.length,
        onPageChange: (p) => {
          state.page = p;
          render();
        },
      });
    }

    render();
  });
})();
