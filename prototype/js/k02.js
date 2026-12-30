/* ==========================================================================
   K02.1 Referensi Kegiatan Kerja Sama (Published Only + Popover Periode)
   ========================================================================== */

(function () {
  const PAGE_SIZE = 5;
  const state = {
    q: '',
    prodi: '',
    negara: '',
    jenis: '',
    periode: '',
    page: 1,
  };

  document.addEventListener('DOMContentLoaded', () => {
    WU_UI.renderSidebar('k02');

    // Mount icons
    document.getElementById('k02-search-icon').innerHTML = WU_ICONS.svg('search', 16);
    document.getElementById('k02-reset-icon').innerHTML = WU_ICONS.svg('rotate-ccw', 15);
    document.getElementById('periode-chevron').innerHTML = WU_ICONS.svg('chevron-down', 16);

    const allPublished = WU_DATA.KEGIATAN.filter((k) => k.status === 'Published');

    // Populate dropdowns
    const prodiSel = document.getElementById('k02-prodi');
    [...new Set(allPublished.map((k) => k.prodi))].sort().forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p;
      opt.textContent = p;
      prodiSel.appendChild(opt);
    });

    const negaraSel = document.getElementById('k02-negara');
    [...new Set(allPublished.map((k) => k.negara))].forEach((n) => {
      const opt = document.createElement('option');
      opt.value = n;
      opt.textContent = n;
      negaraSel.appendChild(opt);
    });

    const jenisSel = document.getElementById('k02-jenis');
    WU_DATA.JENIS_KEGIATAN.forEach((j) => {
      const opt = document.createElement('option');
      opt.value = j;
      opt.textContent = j;
      jenisSel.appendChild(opt);
    });

    // Setup native Popover Periode dropdown (K02.1c exact order)
    const periodeTrigger = document.getElementById('periode-trigger');
    const periodeTriggerText = document.getElementById('periode-trigger-text');
    const periodePopover = document.getElementById('periode-popover');
    const periodeOptionsList = document.getElementById('periode-options-list');
    WU_UI.tetherPopover(periodeTrigger, periodePopover);

    function renderPeriodeOptions() {
      const options = [...WU_DATA.PERIODE_OPTIONS, ''];
      periodeOptionsList.innerHTML = options
        .map((val) => {
          const label = val || 'Semua Periode';
          const selected = state.periode === val;
          return `
            <button
              type="button"
              class="wu-popover__option tabular-nums${selected ? ' wu-popover__option--selected' : ''}"
              data-periode="${WU_UI.escapeHtml(val)}"
              data-track="k02-periode-opt-${label}"
            >
              <span>${WU_UI.escapeHtml(label)}</span>
              ${selected ? WU_ICONS.svg('check', 16) : ''}
            </button>
          `;
        })
        .join('');

      periodeOptionsList.querySelectorAll('[data-periode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.periode = btn.dataset.periode;
          state.page = 1;
          try {
            periodePopover.hidePopover();
          } catch (_) {}
          render();
        });
      });
    }

    const searchInput = document.getElementById('k02-search');
    const resetBtn = document.getElementById('k02-reset');
    document.getElementById('k02-filter-form').addEventListener('submit', (e) => e.preventDefault());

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

    prodiSel.addEventListener('change', () => {
      state.prodi = prodiSel.value;
      state.page = 1;
      render();
    });

    negaraSel.addEventListener('change', () => {
      state.negara = negaraSel.value;
      state.page = 1;
      render();
    });

    jenisSel.addEventListener('change', () => {
      state.jenis = jenisSel.value;
      state.page = 1;
      render();
    });

    resetBtn.addEventListener('click', resetAll);

    function resetAll() {
      state.q = '';
      state.prodi = '';
      state.negara = '';
      state.jenis = '';
      state.periode = '';
      state.page = 1;
      searchInput.value = '';
      prodiSel.value = '';
      negaraSel.value = '';
      jenisSel.value = '';
      render();
    }

    function getFiltered() {
      const qLower = state.q.toLowerCase();
      return allPublished.filter((k) => {
        if (
          qLower &&
          !k.nama.toLowerCase().includes(qLower) &&
          !k.partner.toLowerCase().includes(qLower) &&
          !k.prodi.toLowerCase().includes(qLower)
        ) {
          return false;
        }
        if (state.prodi && k.prodi !== state.prodi) return false;
        if (state.negara && k.negara !== state.negara) return false;
        if (state.jenis && k.jenis !== state.jenis) return false;
        if (state.periode && k.periode !== state.periode) return false;
        return true;
      });
    }

    function syncControlHighlight() {
      prodiSel.classList.toggle('form-select--active', Boolean(state.prodi));
      negaraSel.classList.toggle('form-select--active', Boolean(state.negara));
      jenisSel.classList.toggle('form-select--active', Boolean(state.jenis));
      periodeTrigger.classList.toggle('popover-trigger--active', Boolean(state.periode));
      periodeTriggerText.textContent = state.periode || 'Semua Periode';
      renderPeriodeOptions();
    }

    function renderActiveChips() {
      const bar = document.getElementById('k02-active-filters');
      const chips = [];
      if (state.prodi) chips.push({ key: 'prodi', label: `Prodi: ${state.prodi}` });
      if (state.negara) chips.push({ key: 'negara', label: `Negara: ${state.negara}` });
      if (state.jenis) chips.push({ key: 'jenis', label: `Jenis: ${state.jenis}` });
      if (state.periode) chips.push({ key: 'periode', label: `Periode: ${state.periode}` });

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
          if (key === 'prodi') prodiSel.value = '';
          if (key === 'negara') negaraSel.value = '';
          if (key === 'jenis') jenisSel.value = '';
          state.page = 1;
          render();
        });
      });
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
      const tbody = document.getElementById('k02-tbody');
      const emptyBox = document.getElementById('k02-empty');

      if (totalItems === 0) {
        tbody.innerHTML = '';
        emptyBox.hidden = false;
        const msg = state.q
          ? `Tidak ada kegiatan Published yang cocok dengan "${WU_UI.escapeHtml(state.q)}"`
          : 'Tidak ada kegiatan Published yang sesuai dengan kombinasi filter saat ini';
        emptyBox.innerHTML = `
          <div class="empty-state">
            <div class="empty-state__icon">${WU_ICONS.svg('search', 36)}</div>
            <h2 class="empty-state__title">${msg}</h2>
            <p class="empty-state__desc">Ubah parameter penyaringan atau klik Reset Filter untuk melihat seluruh ${allPublished.length} kegiatan kerja sama berstatus Published.</p>
            <button type="button" class="btn btn--primary" id="k02-empty-reset" data-track="k02-empty-reset">
              Reset Filter &amp; Tampilkan Semua Kegiatan
            </button>
          </div>
        `;
        document.getElementById('k02-empty-reset')?.addEventListener('click', resetAll);
      } else {
        emptyBox.hidden = true;
        emptyBox.innerHTML = '';
        tbody.innerHTML = pageItems
          .map(
            (k) => `
            <tr>
              <td class="data-table__primary-cell">${WU_UI.escapeHtml(k.nama)}</td>
              <td>${WU_UI.escapeHtml(k.prodi)}</td>
              <td>${WU_UI.escapeHtml(k.partner)}</td>
              <td>${WU_UI.escapeHtml(k.negara)}</td>
              <td class="data-table__muted-cell">${WU_UI.escapeHtml(k.jenis)}</td>
              <td class="tabular-nums" style="white-space:nowrap;">${WU_UI.escapeHtml(k.tanggal)}</td>
              <td class="data-table__actions-col">
                <a
                  href="k02-detail.html?id=${encodeURIComponent(k.id)}"
                  class="table-action-link"
                  data-track="k02-lihat-detail-${k.id}"
                >Lihat Detail</a>
              </td>
            </tr>
          `
          )
          .join('');
      }

      WU_UI.renderPagination({
        container: document.getElementById('k02-pagination'),
        currentPage: state.page,
        totalPages,
        totalItems,
        filteredFrom: allPublished.length,
        itemLabel: 'kegiatan Published',
        startIdx: totalItems === 0 ? 0 : start + 1,
        endIdx: start + pageItems.length,
        onPageChange: (nextPage) => {
          state.page = nextPage;
          render();
        },
      });
    }

    render();
  });
})();
