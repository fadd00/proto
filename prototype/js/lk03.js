/* ==========================================================================
   LK03.1a/b/c Evaluasi Pemanfaatan MoU (3 Tabs) & LK03.2 Side Drawer
   ========================================================================== */

(function () {
  const PAGE_SIZE = 3;
  const state = {
    tab: 'belum', // 'semua' | 'belum' | 'sering' (default 'belum' matching 27_LK03.1a)
    q: '',
    periode: '2026/2027',
    page: 1,
  };

  document.addEventListener('DOMContentLoaded', () => {
    WU_LK_SIDEBAR.render('lk03');

    document.getElementById('lk03-warn-icon').innerHTML = WU_ICONS.svg('alert-triangle', 20);
    document.getElementById('lk03-search-icon').innerHTML = WU_ICONS.svg('search', 16);
    document.getElementById('lk03-reset-icon').innerHTML = WU_ICONS.svg('rotate-ccw', 15);
    document.getElementById('lk03-drawer-close').innerHTML = WU_ICONS.svg('x', 20);

    const searchInput = document.getElementById('lk03-search');
    const periodeSel = document.getElementById('lk03-periode');
    const drawer = document.getElementById('lk03-drawer');
    WU_UI.enhanceDialog(drawer);

    document.getElementById('lk03-drawer-close').addEventListener('click', () => WU_UI.closeDialog(drawer));
    document.getElementById('lk03-filter-form').addEventListener('submit', (e) => e.preventDefault());

    document.querySelectorAll('.lk-tab').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        state.tab = tabBtn.dataset.tab;
        state.page = 1;
        render();
      });
    });

    searchInput.addEventListener('input', () => {
      state.q = searchInput.value.trim();
      state.page = 1;
      render();
    });

    periodeSel.addEventListener('change', () => {
      state.periode = periodeSel.value;
      document.getElementById('lk03-warn-desc').textContent = `Terdapat 12 dokumen MoU berstatus aktif yang belum memiliki kegiatan Published di tahun akademik ${state.periode}.`;
    });

    document.getElementById('lk03-reset').addEventListener('click', () => {
      state.q = '';
      state.periode = '2026/2027';
      state.page = 1;
      searchInput.value = '';
      periodeSel.value = '2026/2027';
      render();
    });

    function openMouEvalDrawer(mouNo) {
      const m = WU_LK_DATA.LK_MOUS.find((x) => x.no === mouNo);
      if (!m) return;

      const evalBadge =
        m.kegiatanCount === 0
          ? 'Belum Digunakan'
          : m.kegiatanCount >= 4
            ? 'Sering Digunakan'
            : 'Aktif';

      document.getElementById('lk03-drawer-meta').innerHTML = `
        ${WU_UI.renderStatusPill(evalBadge)}
        <span class="side-drawer__doc-no tabular-nums">${WU_UI.escapeHtml(m.no)}</span>
      `;

      const calloutHtml =
        m.kegiatanCount === 0
          ? `
          <div class="lk-callout">
            <h2 class="lk-callout__title">Rekomendasi Tindak Lanjut</h2>
            <p class="lk-callout__body">
              MoU aktif sejak <span class="tabular-nums">${WU_UI.escapeHtml(m.tglMulai)}</span> namun belum memiliki kegiatan Published di T.A. <span class="tabular-nums">${WU_UI.escapeHtml(state.periode)}</span>. Disarankan koordinasi dengan Fakultas terkait.
            </p>
          </div>
        `
          : '';

      const riwayatHtml =
        m.riwayat && m.riwayat.length > 0
          ? `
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
                ${m.riwayat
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
                  .join('')}
              </tbody>
            </table>
          </div>
        `
          : '';

      document.getElementById('lk03-drawer-body').innerHTML = `
        ${calloutHtml}
        <div class="lk-summary-box">
          <p class="lk-summary-box__title">${WU_UI.escapeHtml(m.partner)} (${WU_UI.escapeHtml(m.negara)})</p>
          <p class="lk-summary-box__sub">
            Masa Berlaku: <span class="tabular-nums">${WU_UI.escapeHtml(m.tglMulai)} – ${WU_UI.escapeHtml(m.tglBerakhir)}</span> · Ruang Lingkup: ${WU_UI.escapeHtml(m.ruangLingkup)}
          </p>
        </div>
        <p style="margin:0;font-weight:700;color:var(--color-neutral-800);" class="tabular-nums">
          Total Kegiatan Tercatat: ${m.kegiatanCount} Kegiatan (Published)
        </p>
        ${riwayatHtml}
      `;

      if (!drawer.open) drawer.showModal();
    }

    function getTabSource() {
      if (state.tab === 'belum') {
        return {
          items: WU_LK_DATA.LK_MOUS.filter((m) => m.kegiatanCount === 0),
          label: 'MoU Belum Digunakan',
        };
      }
      if (state.tab === 'sering') {
        return {
          items: WU_LK_DATA.LK_MOUS.filter((m) => m.kegiatanCount >= 4).sort((a, b) => b.kegiatanCount - a.kegiatanCount),
          label: 'MoU Sering Digunakan (≥ 4 kegiatan)',
        };
      }
      return {
        items: WU_LK_DATA.LK_MOUS,
        label: 'MoU Aktif',
      };
    }

    function render() {
      document.querySelectorAll('.lk-tab').forEach((btn) => {
        const active = btn.dataset.tab === state.tab;
        btn.classList.toggle('lk-tab--active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      const { items: tabItems, label } = getTabSource();
      const qLower = state.q.toLowerCase();
      const filtered = tabItems.filter((m) => {
        if (
          qLower &&
          !m.judul.toLowerCase().includes(qLower) &&
          !m.no.toLowerCase().includes(qLower) &&
          !m.partner.toLowerCase().includes(qLower)
        ) {
          return false;
        }
        return true;
      });

      const totalItems = filtered.length;
      const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
      if (state.page > totalPages) state.page = totalPages;
      const start = (state.page - 1) * PAGE_SIZE;
      const slice = filtered.slice(start, start + PAGE_SIZE);

      const tbody = document.getElementById('lk03-tbody');
      const emptyBox = document.getElementById('lk03-empty');

      if (totalItems === 0) {
        tbody.innerHTML = '';
        emptyBox.hidden = false;
        emptyBox.innerHTML = `
          <div class="empty-state">
            <div class="empty-state__icon">${WU_ICONS.svg('search', 36)}</div>
            <h2 class="empty-state__title">Tidak ada dokumen MoU yang cocok</h2>
            <p class="empty-state__desc">Ubah kata kunci pencarian atau pindah ke tab lainnya.</p>
          </div>
        `;
      } else {
        emptyBox.hidden = true;
        emptyBox.innerHTML = '';
        tbody.innerHTML = slice
          .map(
            (m) => `
            <tr>
              <td>
                <span class="cell-stack-title">${WU_UI.escapeHtml(m.judul)}</span>
                <span class="cell-stack-sub tabular-nums">${WU_UI.escapeHtml(m.no)}</span>
              </td>
              <td>
                <span class="cell-stack-title">${WU_UI.escapeHtml(m.partner)}</span>
                <span class="cell-stack-sub">${WU_UI.escapeHtml(m.negara)}</span>
              </td>
              <td class="tabular-nums" style="white-space:nowrap;">${WU_UI.escapeHtml(m.tglMulai)} – ${WU_UI.escapeHtml(m.tglBerakhir)}</td>
              <td>${WU_UI.renderStatusPill(m.status)}</td>
              <td class="tabular-nums" style="font-weight:700;color:var(--color-neutral-900);">${m.kegiatanCount} Kegiatan</td>
              <td class="data-table__actions-col">
                <button type="button" class="table-action-link" data-open-lkmou="${WU_UI.escapeHtml(m.no)}">Lihat Detail</button>
              </td>
            </tr>
          `
          )
          .join('');

        tbody.querySelectorAll('[data-open-lkmou]').forEach((btn) => {
          btn.addEventListener('click', () => openMouEvalDrawer(btn.dataset.openLkmou));
        });
      }

      WU_UI.renderPagination({
        container: document.getElementById('lk03-pagination'),
        currentPage: state.page,
        totalPages,
        totalItems,
        filteredFrom: tabItems.length,
        itemLabel: label,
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
