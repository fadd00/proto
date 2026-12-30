/* ==========================================================================
   K01.1 Daftar MoU Universitas & K01.2 Side Drawer Detail MoU Controller
   ========================================================================== */

(function () {
  const PAGE_SIZE = 5;
  const state = {
    q: '',
    negara: '',
    ruangLingkup: '',
    status: '',
    page: 1,
  };

  document.addEventListener('DOMContentLoaded', () => {
    WU_UI.renderSidebar('k01');

    // Mount icons
    document.getElementById('k01-search-icon').innerHTML = WU_ICONS.svg('search', 16);
    document.getElementById('k01-reset-icon').innerHTML = WU_ICONS.svg('rotate-ccw', 15);

    // Populate filter dropdowns
    const negaraSel = document.getElementById('k01-negara');
    const uniqueCountries = [...new Set(WU_DATA.MOUS.map((m) => m.negara))];
    uniqueCountries.forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c;
      opt.textContent = c;
      negaraSel.appendChild(opt);
    });

    const lingkupSel = document.getElementById('k01-ruang-lingkup');
    WU_DATA.RUANG_LINGKUP_CATEGORIES.forEach((cat) => {
      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat;
      lingkupSel.appendChild(opt);
    });

    const statusSel = document.getElementById('k01-status');
    const searchInput = document.getElementById('k01-search');
    const resetBtn = document.getElementById('k01-reset');
    const filterForm = document.getElementById('k01-filter-form');

    filterForm.addEventListener('submit', (e) => e.preventDefault());

    searchInput.addEventListener('input', () => {
      state.q = searchInput.value.trim();
      state.page = 1;
      render();
    });

    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.isComposing) {
        e.preventDefault();
        state.q = searchInput.value.trim();
        state.page = 1;
        render();
      }
    });

    negaraSel.addEventListener('change', () => {
      state.negara = negaraSel.value;
      state.page = 1;
      render();
    });

    lingkupSel.addEventListener('change', () => {
      state.ruangLingkup = lingkupSel.value;
      state.page = 1;
      render();
    });

    statusSel.addEventListener('change', () => {
      state.status = statusSel.value;
      state.page = 1;
      render();
    });

    resetBtn.addEventListener('click', resetAll);

    function resetAll() {
      state.q = '';
      state.negara = '';
      state.ruangLingkup = '';
      state.status = '';
      state.page = 1;
      searchInput.value = '';
      negaraSel.value = '';
      lingkupSel.value = '';
      statusSel.value = '';
      render();
    }

    function getFiltered() {
      const qLower = state.q.toLowerCase();
      return WU_DATA.MOUS.filter((m) => {
        if (qLower && !m.partner.toLowerCase().includes(qLower) && !m.no.toLowerCase().includes(qLower)) {
          return false;
        }
        if (state.negara && m.negara !== state.negara) return false;
        if (state.ruangLingkup && m.ruangLingkupKey !== state.ruangLingkup) return false;
        if (state.status && m.status !== state.status) return false;
        return true;
      });
    }

    function syncControlHighlight() {
      negaraSel.classList.toggle('form-select--active', Boolean(state.negara));
      lingkupSel.classList.toggle('form-select--active', Boolean(state.ruangLingkup));
      statusSel.classList.toggle('form-select--active', Boolean(state.status));
    }

    function renderActiveChips() {
      const bar = document.getElementById('k01-active-filters');
      const chips = [];
      if (state.negara) chips.push({ key: 'negara', label: `Negara: ${state.negara}` });
      if (state.ruangLingkup) chips.push({ key: 'ruangLingkup', label: `Ruang Lingkup: ${state.ruangLingkup}` });
      if (state.status) chips.push({ key: 'status', label: `Status: ${state.status}` });

      if (chips.length === 0) {
        bar.hidden = true;
        bar.innerHTML = '';
        return;
      }

      bar.hidden = false;
      bar.innerHTML = `
        <span class="active-filters-bar__label">Filter aktif (${chips.length}):</span>
        ${chips
          .map(
            (c) => `
          <span class="filter-chip">
            <span>${WU_UI.escapeHtml(c.label)}</span>
            <button type="button" class="filter-chip__remove" data-clear-key="${c.key}" aria-label="Hapus filter ${WU_UI.escapeHtml(c.label)}">
              ${WU_ICONS.svg('x', 12)}
            </button>
          </span>
        `
          )
          .join('')}
      `;

      bar.querySelectorAll('[data-clear-key]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.clearKey;
          state[key] = '';
          if (key === 'negara') negaraSel.value = '';
          if (key === 'ruangLingkup') lingkupSel.value = '';
          if (key === 'status') statusSel.value = '';
          state.page = 1;
          render();
        });
      });
    }

    function openMouDrawer(mouNo) {
      WU_MOU_DRAWER.open(mouNo, { fromScreen: 'k01' });
    }

    function render() {
      syncControlHighlight();
      renderActiveChips();

      const filtered = getFiltered();
      const totalItems = filtered.length;
      const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
      if (state.page > totalPages) state.page = totalPages;

      const start = (state.page - 1) * PAGE_SIZE;
      const pageItems = filtered.slice(start, start + PAGE_SIZE);
      const tbody = document.getElementById('k01-tbody');
      const emptyBox = document.getElementById('k01-empty');

      if (totalItems === 0) {
        tbody.innerHTML = '';
        emptyBox.hidden = false;
        const queryMsg = state.q
          ? `Tidak ada MoU yang cocok dengan pencarian "${WU_UI.escapeHtml(state.q)}"`
          : 'Tidak ada dokumen MoU yang sesuai dengan kombinasi filter saat ini';
        emptyBox.innerHTML = `
          <div class="empty-state">
            <div class="empty-state__icon">${WU_ICONS.svg('search', 36)}</div>
            <h2 class="empty-state__title">${queryMsg}</h2>
            <p class="empty-state__desc">Coba ubah kata kunci pencarian atau tekan Reset Filter untuk melihat seluruh ${WU_DATA.MOUS.length} MoU universitas.</p>
            <button type="button" class="btn btn--primary" id="k01-empty-reset" data-track="k01-empty-reset">
              Reset Filter &amp; Tampilkan Semua MoU
            </button>
          </div>
        `;
        document.getElementById('k01-empty-reset')?.addEventListener('click', resetAll);
      } else {
        emptyBox.hidden = true;
        emptyBox.innerHTML = '';
        tbody.innerHTML = pageItems
          .map(
            (m) => `
            <tr>
              <td class="data-table__primary-cell">${WU_UI.escapeHtml(m.partner)}</td>
              <td>${WU_UI.escapeHtml(m.negara)}</td>
              <td class="data-table__muted-cell">${WU_UI.escapeHtml(m.ruangLingkup)}</td>
              <td class="tabular-nums" style="white-space:nowrap;">${WU_UI.escapeHtml(m.tglMulai)}</td>
              <td class="tabular-nums" style="white-space:nowrap;">${WU_UI.escapeHtml(m.tglBerakhir)}</td>
              <td>${WU_UI.renderStatusPill(m.status)}</td>
              <td class="data-table__actions-col">
                <button
                  type="button"
                  class="table-action-link"
                  data-open-mou="${WU_UI.escapeHtml(m.no)}"
                  data-track="k01-lihat-detail-${m.no}"
                >Lihat Detail</button>
              </td>
            </tr>
          `
          )
          .join('');

        tbody.querySelectorAll('[data-open-mou]').forEach((btn) => {
          btn.addEventListener('click', () => openMouDrawer(btn.dataset.openMou));
        });
      }

      WU_UI.renderPagination({
        container: document.getElementById('k01-pagination'),
        currentPage: state.page,
        totalPages,
        totalItems,
        filteredFrom: WU_DATA.MOUS.length,
        itemLabel: 'MoU',
        startIdx: totalItems === 0 ? 0 : start + 1,
        endIdx: start + pageItems.length,
        onPageChange: (nextPage) => {
          state.page = nextPage;
          render();
        },
      });
    }

    render();

    // Deep-link support: k01.html?mou=WU/NTU/2023/01 opens drawer directly
    const deepMou = WU_UI.getQueryParam('mou');
    if (deepMou && WU_DATA.getMouByNo(deepMou)) {
      setTimeout(() => openMouDrawer(deepMou), 60);
    }
  });
})();
