/* ==========================================================================
   LK04.1 Analisis Jenis Kegiatan (Interactive 8-Bar Chart) & LK04.2 Drawer
   ========================================================================== */

(function () {
  const PAGE_SIZE = 5;
  const state = {
    selectedJenis: 'Joint Research', // Default active matching 31_LK04.1
    partner: '',
    prodi: '',
    negara: '',
    periode: '',
    page: 1,
  };

  document.addEventListener('DOMContentLoaded', () => {
    WU_LK_SIDEBAR.render('lk04');

    document.getElementById('lk04-reset-icon').innerHTML = WU_ICONS.svg('rotate-ccw', 15);
    document.getElementById('lk04-drawer-close').innerHTML = WU_ICONS.svg('x', 20);

    const partnerSel = document.getElementById('lk04-partner');
    [...new Set(WU_LK_DATA.LK_ACTIVITIES.map((a) => a.partner))].sort().forEach((v) => {
      const opt = document.createElement('option');
      opt.value = v;
      opt.textContent = v;
      partnerSel.appendChild(opt);
    });

    const prodiSel = document.getElementById('lk04-prodi');
    [...new Set(WU_LK_DATA.LK_ACTIVITIES.map((a) => a.prodi))].sort().forEach((v) => {
      const opt = document.createElement('option');
      opt.value = v;
      opt.textContent = v;
      prodiSel.appendChild(opt);
    });

    const negaraSel = document.getElementById('lk04-negara');
    [...new Set(WU_LK_DATA.LK_ACTIVITIES.map((a) => a.negara))].sort().forEach((v) => {
      const opt = document.createElement('option');
      opt.value = v;
      opt.textContent = v;
      negaraSel.appendChild(opt);
    });

    const periodeSel = document.getElementById('lk04-periode');
    const drawer = document.getElementById('lk04-drawer');
    WU_UI.enhanceDialog(drawer);

    document.getElementById('lk04-drawer-close').addEventListener('click', () => WU_UI.closeDialog(drawer));
    document.getElementById('lk04-filter-form').addEventListener('submit', (e) => e.preventDefault());

    partnerSel.addEventListener('change', () => {
      state.partner = partnerSel.value;
      state.page = 1;
      render();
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
    periodeSel.addEventListener('change', () => {
      state.periode = periodeSel.value;
      state.page = 1;
      render();
    });

    document.getElementById('lk04-reset').addEventListener('click', resetAll);

    function resetAll() {
      state.selectedJenis = '';
      state.partner = '';
      state.prodi = '';
      state.negara = '';
      state.periode = '';
      state.page = 1;
      partnerSel.value = '';
      prodiSel.value = '';
      negaraSel.value = '';
      periodeSel.value = '';
      render();
    }

    function openActivityDrawer(actId) {
      const a = WU_LK_DATA.LK_ACTIVITIES.find((x) => x.id === actId) || WU_LK_DATA.LK_ACTIVITIES[0];
      if (!a) return;

      document.getElementById('lk04-drawer-title').textContent = a.nama;
      document.getElementById('lk04-drawer-pill').innerHTML = WU_UI.renderStatusPill('Published');

      document.getElementById('lk04-drawer-body').innerHTML = `
        <div class="lk-summary-box">
          <div class="meta-grid meta-grid--2">
            <div class="meta-field">
              <span class="meta-field__label">Prodi Pelaksana</span>
              <span class="meta-field__value meta-field__value--bold">${WU_UI.escapeHtml(a.prodi)}</span>
            </div>
            <div class="meta-field">
              <span class="meta-field__label">Jenis Kegiatan</span>
              <span class="meta-field__value">${WU_UI.escapeHtml(a.jenis)}</span>
            </div>
            <div class="meta-field">
              <span class="meta-field__label">Partner</span>
              <span class="meta-field__value meta-field__value--bold">${WU_UI.escapeHtml(a.partner)}</span>
            </div>
            <div class="meta-field">
              <span class="meta-field__label">Negara</span>
              <span class="meta-field__value">${WU_UI.escapeHtml(a.negara)}</span>
            </div>
            <div class="meta-field">
              <span class="meta-field__label">Tanggal Pelaksanaan</span>
              <span class="meta-field__value meta-field__value--bold tabular-nums">${WU_UI.escapeHtml(a.tanggal)}</span>
            </div>
            <div class="meta-field">
              <span class="meta-field__label">Jumlah Peserta</span>
              <span class="meta-field__value tabular-nums">${WU_UI.escapeHtml(a.peserta)} Peserta</span>
            </div>
          </div>
          <div style="margin-top:4px;">${WU_UI.renderTaxonomyTags(a.bidang)}</div>
        </div>

        <section class="narrative-block">
          <h2 class="side-drawer__section-heading" style="margin:0;">Deskripsi Kegiatan</h2>
          <p class="narrative-block__text" style="font-size:0.875rem;color:var(--color-neutral-600);">${WU_UI.escapeHtml(a.deskripsi)}</p>
        </section>

        <section class="narrative-block">
          <h2 class="side-drawer__section-heading" style="margin:0;">Hasil &amp; Dampak Kegiatan</h2>
          <p class="narrative-block__text" style="font-size:0.875rem;color:var(--color-neutral-600);">${WU_UI.escapeHtml(a.hasil)}</p>
        </section>
      `;

      if (!drawer.open) drawer.showModal();
    }

    function renderBarChart() {
      const maxCount = Math.max(...WU_LK_DATA.CATEGORY_ORDER.map((c) => c.count), 1);
      const container = document.getElementById('lk04-bar-chart');
      container.innerHTML = WU_LK_DATA.CATEGORY_ORDER.map((c) => {
        const pct = Math.round((c.count / maxCount) * 1000) / 10;
        const active = state.selectedJenis === c.jenis;
        return `
          <button
            type="button"
            class="lk-bar-row${active ? ' lk-bar-row--active' : ''}"
            data-jenis="${WU_UI.escapeHtml(c.jenis)}"
            aria-pressed="${active ? 'true' : 'false'}"
          >
            <span class="lk-bar-row__label">${WU_UI.escapeHtml(c.jenis)}</span>
            <span class="lk-bar-row__track">
              <span class="lk-bar-row__fill" style="display:block;width:${pct}%;"></span>
            </span>
            <span class="lk-bar-row__count tabular-nums">${c.count} kegiatan</span>
          </button>
        `;
      }).join('');

      container.querySelectorAll('[data-jenis]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const clicked = btn.dataset.jenis;
          state.selectedJenis = state.selectedJenis === clicked ? '' : clicked;
          state.page = 1;
          render();
        });
      });
    }

    function render() {
      renderBarChart();
      partnerSel.classList.toggle('form-select--active', Boolean(state.partner));
      prodiSel.classList.toggle('form-select--active', Boolean(state.prodi));
      negaraSel.classList.toggle('form-select--active', Boolean(state.negara));
      periodeSel.classList.toggle('form-select--active', Boolean(state.periode));

      const filtered = WU_LK_DATA.LK_ACTIVITIES.filter((a) => {
        if (state.selectedJenis && a.jenis !== state.selectedJenis) return false;
        if (state.partner && a.partner !== state.partner) return false;
        if (state.prodi && a.prodi !== state.prodi) return false;
        if (state.negara && a.negara !== state.negara) return false;
        if (state.periode && a.periode !== state.periode) return false;
        return true;
      });

      const totalItems = filtered.length;
      const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
      if (state.page > totalPages) state.page = totalPages;
      const start = (state.page - 1) * PAGE_SIZE;
      const slice = filtered.slice(start, start + PAGE_SIZE);

      const tbody = document.getElementById('lk04-tbody');
      const emptyBox = document.getElementById('lk04-empty');

      if (totalItems === 0) {
        tbody.innerHTML = '';
        emptyBox.hidden = false;
        emptyBox.innerHTML = `
          <div class="empty-state">
            <div class="empty-state__icon">${WU_ICONS.svg('search', 36)}</div>
            <h2 class="empty-state__title">Tidak ada kegiatan yang sesuai kombinasi filter</h2>
            <p class="empty-state__desc">Klik Reset Filter atau pilih kategori lain pada grafik di atas.</p>
            <button type="button" class="btn btn--primary" id="lk04-empty-reset">Reset Filter</button>
          </div>
        `;
        document.getElementById('lk04-empty-reset')?.addEventListener('click', resetAll);
      } else {
        emptyBox.hidden = true;
        emptyBox.innerHTML = '';
        tbody.innerHTML = slice
          .map(
            (a) => `
            <tr>
              <td class="data-table__primary-cell">${WU_UI.escapeHtml(a.nama)}</td>
              <td>${WU_UI.escapeHtml(a.partner)}</td>
              <td>${WU_UI.escapeHtml(a.prodi)}</td>
              <td>${WU_UI.escapeHtml(a.negara)}</td>
              <td class="tabular-nums" style="white-space:nowrap;">${WU_UI.escapeHtml(a.tanggal)}</td>
              <td class="data-table__actions-col">
                <button type="button" class="table-action-link" data-open-act="${WU_UI.escapeHtml(a.id)}">Lihat Detail</button>
              </td>
            </tr>
          `
          )
          .join('');

        tbody.querySelectorAll('[data-open-act]').forEach((btn) => {
          btn.addEventListener('click', () => openActivityDrawer(btn.dataset.openAct));
        });
      }

      const itemLabel = state.selectedJenis ? `kegiatan (${state.selectedJenis})` : 'kegiatan Published';
      WU_UI.renderPagination({
        container: document.getElementById('lk04-pagination'),
        currentPage: state.page,
        totalPages,
        totalItems,
        filteredFrom: totalItems,
        itemLabel,
        startIdx: totalItems === 0 ? 0 : start + 1,
        endIdx: start + slice.length,
        onPageChange: (p) => {
          state.page = p;
          render();
        },
      });
    }

    render();

    // Deep-link support from LK01.2 (lk04.html?kegiatan=lk-keg-00)
    const deepAct = WU_UI.getQueryParam('kegiatan');
    if (deepAct && WU_LK_DATA.LK_ACTIVITIES.some((a) => a.id === deepAct)) {
      setTimeout(() => openActivityDrawer(deepAct), 60);
    }
  });
})();
