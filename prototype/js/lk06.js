/* ==========================================================================
   LK06.1 Partner Aktif Tanpa MoU & LK06.2 Side Drawer Evaluasi Tindak Lanjut
   ========================================================================== */

(function () {
  const PAGE_SIZE = 6;
  const state = { q: '', negara: '', prodi: '', page: 1 };

  document.addEventListener('DOMContentLoaded', () => {
    WU_LK_SIDEBAR.render('lk06');

    document.getElementById('lk06-search-icon').innerHTML = WU_ICONS.svg('search', 16);
    document.getElementById('lk06-reset-icon').innerHTML = WU_ICONS.svg('rotate-ccw', 15);
    document.getElementById('lk06-drawer-close').innerHTML = WU_ICONS.svg('x', 20);

    const negaraSel = document.getElementById('lk06-negara');
    [...new Set(WU_LK_DATA.PARTNERS_NO_MOU.map((p) => p.negara))].sort().forEach((n) => {
      const opt = document.createElement('option');
      opt.value = n;
      opt.textContent = n;
      negaraSel.appendChild(opt);
    });

    const prodiSel = document.getElementById('lk06-prodi');
    [...new Set(WU_LK_DATA.PARTNERS_NO_MOU.flatMap((p) => p.prodiList))].sort().forEach((pr) => {
      const opt = document.createElement('option');
      opt.value = pr;
      opt.textContent = pr;
      prodiSel.appendChild(opt);
    });

    const searchInput = document.getElementById('lk06-search');
    const drawer = document.getElementById('lk06-drawer');
    WU_UI.enhanceDialog(drawer);

    document.getElementById('lk06-drawer-close').addEventListener('click', () => WU_UI.closeDialog(drawer));
    document.getElementById('lk06-filter-form').addEventListener('submit', (e) => e.preventDefault());

    searchInput.addEventListener('input', () => {
      state.q = searchInput.value.trim();
      state.page = 1;
      render();
    });
    negaraSel.addEventListener('change', () => {
      state.negara = negaraSel.value;
      state.page = 1;
      render();
    });
    prodiSel.addEventListener('change', () => {
      state.prodi = prodiSel.value;
      state.page = 1;
      render();
    });
    document.getElementById('lk06-reset').addEventListener('click', resetAll);

    function resetAll() {
      state.q = '';
      state.negara = '';
      state.prodi = '';
      state.page = 1;
      searchInput.value = '';
      negaraSel.value = '';
      prodiSel.value = '';
      render();
    }

    function openEvalDrawer(partnerId) {
      const p = WU_LK_DATA.PARTNERS_NO_MOU.find((x) => x.id === partnerId);
      if (!p) return;

      document.getElementById('lk06-drawer-title').textContent = p.nama;
      document.getElementById('lk06-drawer-subtitle').textContent = `${p.negara} · Kategori: ${p.kategori}`;

      document.getElementById('lk06-drawer-body').innerHTML = `
        <div class="lk-callout">
          <h2 class="lk-callout__title">${WU_UI.escapeHtml(p.rekomendasiTitle)}</h2>
          <p class="lk-callout__body">${WU_UI.escapeHtml(p.rekomendasiBody)}</p>
        </div>

        <div class="lk-summary-box">
          <p class="lk-summary-box__title">Prodi Terlibat: ${WU_UI.escapeHtml(p.prodiText)}</p>
          <p class="lk-summary-box__sub">Riwayat MoU Terakhir: <span class="tabular-nums">${WU_UI.escapeHtml(p.riwayatTerakhir)}</span></p>
        </div>
      `;

      if (!drawer.open) drawer.showModal();
    }

    function render() {
      negaraSel.classList.toggle('form-select--active', Boolean(state.negara));
      prodiSel.classList.toggle('form-select--active', Boolean(state.prodi));

      const qLower = state.q.toLowerCase();
      const filtered = WU_LK_DATA.PARTNERS_NO_MOU.filter((p) => {
        if (qLower && !p.nama.toLowerCase().includes(qLower) && !p.negara.toLowerCase().includes(qLower)) return false;
        if (state.negara && p.negara !== state.negara) return false;
        if (state.prodi && !p.prodiList.includes(state.prodi)) return false;
        return true;
      });

      const totalItems = filtered.length;
      const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
      if (state.page > totalPages) state.page = totalPages;
      const start = (state.page - 1) * PAGE_SIZE;
      const slice = filtered.slice(start, start + PAGE_SIZE);

      const tbody = document.getElementById('lk06-tbody');
      const emptyBox = document.getElementById('lk06-empty');

      if (totalItems === 0) {
        tbody.innerHTML = '';
        emptyBox.hidden = false;
        emptyBox.innerHTML = `
          <div class="empty-state">
            <div class="empty-state__icon">${WU_ICONS.svg('search', 36)}</div>
            <h2 class="empty-state__title">Tidak ada partner tanpa MoU yang sesuai filter</h2>
            <p class="empty-state__desc">Ubah parameter penyaringan atau tekan Reset Filter.</p>
            <button type="button" class="btn btn--primary" id="lk06-empty-reset">Reset Filter</button>
          </div>
        `;
        document.getElementById('lk06-empty-reset')?.addEventListener('click', resetAll);
      } else {
        emptyBox.hidden = true;
        emptyBox.innerHTML = '';
        tbody.innerHTML = slice
          .map(
            (p) => `
            <tr>
              <td class="data-table__primary-cell">${WU_UI.escapeHtml(p.nama)}</td>
              <td>${WU_UI.escapeHtml(p.negara)}</td>
              <td>${WU_UI.renderStatusPill(p.riwayatMoU)}</td>
              <td class="tabular-nums" style="font-weight:700;color:var(--color-neutral-900);">${p.kegiatanCount} Kegiatan</td>
              <td class="data-table__muted-cell">${WU_UI.escapeHtml(p.prodiText)}</td>
              <td class="data-table__actions-col">
                <button type="button" class="table-action-link" data-eval-partner="${WU_UI.escapeHtml(p.id)}">
                  Evaluasi ${WU_ICONS.svg('arrow-right', 14)}
                </button>
              </td>
            </tr>
          `
          )
          .join('');

        tbody.querySelectorAll('[data-eval-partner]').forEach((btn) => {
          btn.addEventListener('click', () => openEvalDrawer(btn.dataset.evalPartner));
        });
      }

      WU_UI.renderPagination({
        container: document.getElementById('lk06-pagination'),
        currentPage: state.page,
        totalPages,
        totalItems,
        filteredFrom: WU_LK_DATA.PARTNERS_NO_MOU.length,
        itemLabel: 'Partner Aktif Tanpa MoU',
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
