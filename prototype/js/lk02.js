/* ==========================================================================
   LK02.1 Monitoring Aktivitas Partner & LK02.2 Side Drawer Controller
   ========================================================================== */

(function () {
  const PAGE_SIZE = 5;
  const state = { q: '', status: '', mou: '', page: 1 };

  document.addEventListener('DOMContentLoaded', () => {
    WU_LK_SIDEBAR.render('lk02');

    document.getElementById('lk02-search-icon').innerHTML = WU_ICONS.svg('search', 16);
    document.getElementById('lk02-reset-icon').innerHTML = WU_ICONS.svg('rotate-ccw', 15);
    document.getElementById('lk02-drawer-close').innerHTML = WU_ICONS.svg('x', 20);

    const periodeSel = document.getElementById('lk02-periode');
    const searchInput = document.getElementById('lk02-search');
    const statusSel = document.getElementById('lk02-status');
    const mouSel = document.getElementById('lk02-mou');
    const drawer = document.getElementById('lk02-drawer');
    WU_UI.enhanceDialog(drawer);

    document.getElementById('lk02-drawer-close').addEventListener('click', () => WU_UI.closeDialog(drawer));
    document.getElementById('lk02-filter-form').addEventListener('submit', (e) => e.preventDefault());

    periodeSel.addEventListener('change', () => {
      document.getElementById('lk02-kpi-sub').textContent = `Institusi mitra terdaftar (T.A. ${periodeSel.value})`;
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
    mouSel.addEventListener('change', () => {
      state.mou = mouSel.value;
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
    document.getElementById('lk02-reset').addEventListener('click', resetAll);

    function resetAll() {
      state.q = '';
      state.status = '';
      state.mou = '';
      state.page = 1;
      searchInput.value = '';
      statusSel.value = '';
      mouSel.value = '';
      render();
    }

    function openPartnerDrawer(partnerId) {
      const p = WU_LK_DATA.PARTNERS.find((x) => x.id === partnerId);
      if (!p) return;

      document.getElementById('lk02-drawer-title').textContent = p.nama;
      document.getElementById('lk02-drawer-pill').innerHTML = WU_UI.renderStatusPill(p.statusAktif);
      document.getElementById('lk02-drawer-subtitle').textContent = `${p.negara} · ${p.kontak}`;

      const rowsHtml =
        p.riwayat.length > 0
          ? p.riwayat
              .map(
                (r) => `
                <tr>
                  <td>
                    <span class="cell-stack-title">${WU_UI.escapeHtml(r.nama)}</span>
                    <span class="cell-stack-sub">${WU_UI.escapeHtml(r.prodi)}</span>
                  </td>
                  <td class="data-table__muted-cell">${WU_UI.escapeHtml(r.jenis)}</td>
                  <td class="tabular-nums" style="white-space:nowrap;">${WU_UI.escapeHtml(r.tanggal)}</td>
                </tr>
              `
              )
              .join('')
          : '<tr><td colspan="3" class="data-table__muted-cell" style="text-align:center;padding:24px;">Belum ada kegiatan berstatus Published bersama partner ini pada T.A. berjalan.</td></tr>';

      document.getElementById('lk02-drawer-body').innerHTML = `
        <div class="lk-summary-box">
          <div class="meta-grid meta-grid--3">
            <div class="meta-field">
              <span class="meta-field__label">Total Kegiatan</span>
              <span class="meta-field__value meta-field__value--bold tabular-nums">${p.kegiatanCount} Kegiatan</span>
            </div>
            <div class="meta-field">
              <span class="meta-field__label">MoU Aktif</span>
              <span class="meta-field__value meta-field__value--bold tabular-nums">${p.mouActiveCount} Dokumen</span>
            </div>
            <div class="meta-field">
              <span class="meta-field__label">Prodi Terlibat</span>
              <span class="meta-field__value meta-field__value--bold tabular-nums">${p.prodiCount} Prodi</span>
            </div>
          </div>
        </div>

        <section>
          <h2 class="side-drawer__section-heading">Riwayat Kegiatan Terbaru (Published)</h2>
          <div class="table-card" style="margin-top:12px;">
            <table class="data-table data-table--compact">
              <thead>
                <tr>
                  <th scope="col" style="width:48%;">Nama Kegiatan &amp; Prodi</th>
                  <th scope="col" style="width:32%;">Jenis Kegiatan</th>
                  <th scope="col" style="width:20%;">Tanggal</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        </section>
      `;

      if (!drawer.open) drawer.showModal();
    }

    function render() {
      statusSel.classList.toggle('form-select--active', Boolean(state.status));
      mouSel.classList.toggle('form-select--active', Boolean(state.mou));
      document.querySelectorAll('[data-kpi-status]').forEach((card) => {
        const active = card.dataset.kpiStatus === state.status;
        card.classList.toggle('kpi-card--active', active);
        card.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      const qLower = state.q.toLowerCase();
      const filtered = WU_LK_DATA.PARTNERS.filter((p) => {
        if (qLower && !p.nama.toLowerCase().includes(qLower) && !p.negara.toLowerCase().includes(qLower)) return false;
        if (state.status && p.statusAktif !== state.status) return false;
        if (state.mou && p.mouCategory !== state.mou) return false;
        return true;
      });

      const totalItems = filtered.length;
      const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
      if (state.page > totalPages) state.page = totalPages;
      const start = (state.page - 1) * PAGE_SIZE;
      const slice = filtered.slice(start, start + PAGE_SIZE);

      const tbody = document.getElementById('lk02-tbody');
      const emptyBox = document.getElementById('lk02-empty');

      if (totalItems === 0) {
        tbody.innerHTML = '';
        emptyBox.hidden = false;
        emptyBox.innerHTML = `
          <div class="empty-state">
            <div class="empty-state__icon">${WU_ICONS.svg('search', 36)}</div>
            <h2 class="empty-state__title">Tidak ada institusi partner yang sesuai filter</h2>
            <p class="empty-state__desc">Ubah kata kunci pencarian atau tekan Reset Filter untuk menampilkan seluruh 24 partner.</p>
            <button type="button" class="btn btn--primary" id="lk02-empty-reset">Reset Filter</button>
          </div>
        `;
        document.getElementById('lk02-empty-reset')?.addEventListener('click', resetAll);
      } else {
        emptyBox.hidden = true;
        emptyBox.innerHTML = '';
        tbody.innerHTML = slice
          .map((p) => {
            const mouHtml =
              p.mouCategory === 'Belum Ada MoU'
                ? WU_UI.renderStatusPill('Belum Ada MoU')
                : `<span class="tabular-nums" style="color:var(--color-neutral-700);">${WU_UI.escapeHtml(p.mouLabel)}</span>`;
            return `
              <tr>
                <td class="data-table__primary-cell">${WU_UI.escapeHtml(p.nama)}</td>
                <td>${WU_UI.escapeHtml(p.negara)}</td>
                <td class="tabular-nums" style="font-weight:700;color:var(--color-neutral-900);">${p.kegiatanCount} Kegiatan</td>
                <td>${WU_UI.renderStatusPill(p.statusAktif)}</td>
                <td>${mouHtml}</td>
                <td class="data-table__actions-col">
                  <button type="button" class="table-action-link" data-open-partner="${WU_UI.escapeHtml(p.id)}">Lihat Detail</button>
                </td>
              </tr>
            `;
          })
          .join('');

        tbody.querySelectorAll('[data-open-partner]').forEach((btn) => {
          btn.addEventListener('click', () => openPartnerDrawer(btn.dataset.openPartner));
        });
      }

      WU_UI.renderPagination({
        container: document.getElementById('lk02-pagination'),
        currentPage: state.page,
        totalPages,
        totalItems,
        filteredFrom: WU_LK_DATA.PARTNERS.length,
        itemLabel: 'Partner',
        startIdx: totalItems === 0 ? 0 : start + 1,
        endIdx: start + slice.length,
        onPageChange: (p) => {
          state.page = p;
          render();
        },
      });
    }

    render();

    // Deep-link support from LK05.2 (lk02.html?partner=kyoto)
    const deepPartner = WU_UI.getQueryParam('partner');
    if (deepPartner && WU_LK_DATA.PARTNERS.some((p) => p.id === deepPartner)) {
      setTimeout(() => openPartnerDrawer(deepPartner), 60);
    }
  });
})();
