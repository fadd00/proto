/* ==========================================================================
   LK01.1 Pemantauan Keaktifan Program Studi & LK01.2 Side Drawer Controller
   ========================================================================== */

(function () {
  const PAGE_SIZE = 6;
  const DRAWER_PAGE_SIZE = 5;
  const state = {
    periode: '2026/2027',
    q: '',
    fakultas: '',
    status: '',
    page: 1,
    drawerProdiId: null,
    drawerPage: 1,
  };

  document.addEventListener('DOMContentLoaded', () => {
    WU_LK_SIDEBAR.render('lk01');

    document.getElementById('lk01-search-icon').innerHTML = WU_ICONS.svg('search', 16);
    document.getElementById('lk01-reset-icon').innerHTML = WU_ICONS.svg('rotate-ccw', 15);
    document.getElementById('lk01-drawer-close').innerHTML = WU_ICONS.svg('x', 20);

    const fakSel = document.getElementById('lk01-fakultas');
    [...new Set(WU_LK_DATA.PRODI_LIST.map((p) => p.fakultas))].sort().forEach((f) => {
      const opt = document.createElement('option');
      opt.value = f;
      opt.textContent = f;
      fakSel.appendChild(opt);
    });

    const periodeSel = document.getElementById('lk01-periode');
    const searchInput = document.getElementById('lk01-search');
    const statusSel = document.getElementById('lk01-status');
    const drawer = document.getElementById('lk01-drawer');
    WU_UI.enhanceDialog(drawer);

    document.getElementById('lk01-drawer-close').addEventListener('click', () => WU_UI.closeDialog(drawer));
    document.getElementById('lk01-filter-form').addEventListener('submit', (e) => e.preventDefault());

    periodeSel.addEventListener('change', () => {
      state.periode = periodeSel.value;
      render();
    });
    searchInput.addEventListener('input', () => {
      state.q = searchInput.value.trim();
      state.page = 1;
      render();
    });
    fakSel.addEventListener('change', () => {
      state.fakultas = fakSel.value;
      state.page = 1;
      render();
    });
    statusSel.addEventListener('change', () => {
      state.status = statusSel.value;
      state.page = 1;
      render();
    });
    document.querySelectorAll('[data-kpi-status]').forEach((card) => {
      card.addEventListener('click', () => {
        const next = card.dataset.kpiStatus;
        state.status = state.status === next && next !== '' ? '' : next;
        statusSel.value = state.status;
        state.page = 1;
        render();
      });
    });
    document.getElementById('lk01-reset').addEventListener('click', resetAll);

    function resetAll() {
      state.q = '';
      state.fakultas = '';
      state.status = '';
      state.page = 1;
      searchInput.value = '';
      fakSel.value = '';
      statusSel.value = '';
      render();
    }

    function openProdiDrawer(prodiId) {
      state.drawerProdiId = prodiId;
      state.drawerPage = 1;
      renderDrawerContent();
      if (!drawer.open) drawer.showModal();
    }

    function renderDrawerContent() {
      const prodi = WU_LK_DATA.PRODI_LIST.find((p) => p.id === state.drawerProdiId);
      if (!prodi) return;

      document.getElementById('lk01-drawer-title').textContent = prodi.nama;
      document.getElementById('lk01-drawer-pill').innerHTML = WU_UI.renderStatusPill(prodi.status);
      document.getElementById('lk01-drawer-subtitle').textContent = prodi.fakultas;

      const acts = prodi.activities || [];
      const total = acts.length;
      const totalPages = Math.max(1, Math.ceil(total / DRAWER_PAGE_SIZE));
      if (state.drawerPage > totalPages) state.drawerPage = totalPages;
      const start = (state.drawerPage - 1) * DRAWER_PAGE_SIZE;
      const slice = acts.slice(start, start + DRAWER_PAGE_SIZE);

      const rowsHtml =
        slice.length > 0
          ? slice
              .map((a) => {
                const partnerObj = WU_LK_DATA.PARTNERS.find((p) => p.nama === a.partner);
                const partnerHtml = partnerObj
                  ? `<a href="lk02.html?partner=${encodeURIComponent(partnerObj.id)}" class="cell-stack-sub cell-stack-link" data-track="lk01-drawer-partner-${partnerObj.id}">${WU_UI.escapeHtml(a.partner)}</a>`
                  : `<span class="cell-stack-sub">${WU_UI.escapeHtml(a.partner)}</span>`;
                return `
                <tr>
                  <td>
                    <a href="lk04.html?kegiatan=${encodeURIComponent(a.id)}" class="cell-link-title">${WU_UI.escapeHtml(a.nama)}</a>
                    ${partnerHtml}
                  </td>
                  <td class="data-table__muted-cell">${WU_UI.escapeHtml(a.jenis)}</td>
                  <td class="tabular-nums" style="white-space:nowrap;">${WU_UI.escapeHtml(a.tanggal)}</td>
                </tr>
              `;
              })
              .join('')
          : '<tr><td colspan="3" class="data-table__muted-cell" style="text-align:center;padding:24px;">Belum ada kegiatan berstatus Published pada periode ini.</td></tr>';

      const bodyEl = document.getElementById('lk01-drawer-body');
      bodyEl.innerHTML = `
        <div class="lk-summary-box">
          <div class="meta-grid meta-grid--2">
            <div class="meta-field">
              <span class="meta-field__label">Periode Akademik</span>
              <span class="meta-field__value meta-field__value--bold tabular-nums">${WU_UI.escapeHtml(state.periode)}</span>
            </div>
            <div class="meta-field">
              <span class="meta-field__label">Total Kegiatan (Published)</span>
              <span class="meta-field__value meta-field__value--bold tabular-nums">${prodi.kegiatanCount} Kegiatan</span>
            </div>
          </div>
        </div>

        <section>
          <h2 class="side-drawer__section-heading tabular-nums">Daftar Kegiatan Kerja Sama (${prodi.kegiatanCount})</h2>
          <div class="table-card" style="margin-top:12px;">
            <table class="data-table data-table--compact">
              <thead>
                <tr>
                  <th scope="col" style="width:48%;">Nama Kegiatan &amp; Partner</th>
                  <th scope="col" style="width:32%;">Jenis Kegiatan</th>
                  <th scope="col" style="width:20%;">Tanggal</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
          ${total > DRAWER_PAGE_SIZE ? '<div id="lk01-drawer-pagination" class="pagination-bar" style="margin-top:14px;"></div>' : ''}
        </section>
      `;

      if (total > DRAWER_PAGE_SIZE) {
        WU_UI.renderPagination({
          container: document.getElementById('lk01-drawer-pagination'),
          currentPage: state.drawerPage,
          totalPages,
          totalItems: total,
          filteredFrom: total,
          itemLabel: '',
          startIdx: start + 1,
          endIdx: start + slice.length,
          onPageChange: (p) => {
            state.drawerPage = p;
            renderDrawerContent();
          },
        });
      }
    }

    function render() {
      fakSel.classList.toggle('form-select--active', Boolean(state.fakultas));
      statusSel.classList.toggle('form-select--active', Boolean(state.status));
      document.querySelectorAll('[data-kpi-status]').forEach((card) => {
        const active = card.dataset.kpiStatus === state.status;
        card.classList.toggle('kpi-card--active', active);
        card.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      const qLower = state.q.toLowerCase();
      const filtered = WU_LK_DATA.PRODI_LIST.filter((p) => {
        if (qLower && !p.nama.toLowerCase().includes(qLower) && !p.fakultas.toLowerCase().includes(qLower)) {
          return false;
        }
        if (state.fakultas && p.fakultas !== state.fakultas) return false;
        if (state.status && p.status !== state.status) return false;
        return true;
      });

      const totalItems = filtered.length;
      const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
      if (state.page > totalPages) state.page = totalPages;
      const start = (state.page - 1) * PAGE_SIZE;
      const slice = filtered.slice(start, start + PAGE_SIZE);

      const tbody = document.getElementById('lk01-tbody');
      const emptyBox = document.getElementById('lk01-empty');

      if (totalItems === 0) {
        tbody.innerHTML = '';
        emptyBox.hidden = false;
        emptyBox.innerHTML = `
          <div class="empty-state">
            <div class="empty-state__icon">${WU_ICONS.svg('search', 36)}</div>
            <h2 class="empty-state__title">Tidak ada program studi yang sesuai filter</h2>
            <p class="empty-state__desc">Ubah kata kunci pencarian atau tekan Reset Filter untuk menampilkan seluruh 20 program studi.</p>
            <button type="button" class="btn btn--primary" id="lk01-empty-reset">Reset Filter</button>
          </div>
        `;
        document.getElementById('lk01-empty-reset')?.addEventListener('click', resetAll);
      } else {
        emptyBox.hidden = true;
        emptyBox.innerHTML = '';
        tbody.innerHTML = slice
          .map(
            (p) => `
            <tr>
              <td class="tabular-nums" style="font-weight:600;color:var(--color-neutral-600);">#${p.rank}</td>
              <td>
                <span class="cell-stack-title">${WU_UI.escapeHtml(p.nama)}</span>
                <span class="cell-stack-sub">${WU_UI.escapeHtml(p.fakultas)}</span>
              </td>
              <td class="tabular-nums" style="font-weight:700;color:var(--color-neutral-900);">${p.kegiatanCount} Kegiatan</td>
              <td>${WU_UI.renderStatusPill(p.status)}</td>
              <td class="data-table__actions-col">
                <button type="button" class="table-action-link" data-open-prodi="${WU_UI.escapeHtml(p.id)}">Lihat Rincian</button>
              </td>
            </tr>
          `
          )
          .join('');

        tbody.querySelectorAll('[data-open-prodi]').forEach((btn) => {
          btn.addEventListener('click', () => openProdiDrawer(btn.dataset.openProdi));
        });
      }

      WU_UI.renderPagination({
        container: document.getElementById('lk01-pagination'),
        currentPage: state.page,
        totalPages,
        totalItems,
        filteredFrom: WU_LK_DATA.PRODI_LIST.length,
        itemLabel: 'Program Studi',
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
