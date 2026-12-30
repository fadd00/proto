/* ==========================================================================
   K03.1 Eksplorasi & Komparasi Partner (Filter-First + Floating Tray 2–4)
   ========================================================================== */

(function () {
  const MAX_COMPARE = 4;
  const state = {
    bidang: '',
    jenis: '',
    negara: '',
    status: '',
    selectedIds: [],
  };

  document.addEventListener('DOMContentLoaded', () => {
    WU_UI.renderSidebar('k03');

    document.getElementById('k03-reset-icon').innerHTML = WU_ICONS.svg('rotate-ccw', 15);
    document.getElementById('tray-compare-icon').innerHTML = WU_ICONS.svg('arrow-right', 16);

    const catalogPartners = WU_DATA.PARTNERS.filter((p) => p.inK03Catalog);

    // Hydrate selected partner IDs from sessionStorage
    state.selectedIds = WU_DATA.getCompareSelection();

    // Populate filter dropdowns
    const bidangSel = document.getElementById('k03-bidang');
    WU_DATA.BIDANG_KERJA_SAMA.forEach((b) => {
      const opt = document.createElement('option');
      opt.value = b;
      opt.textContent = b;
      bidangSel.appendChild(opt);
    });

    const jenisSel = document.getElementById('k03-jenis');
    WU_DATA.JENIS_KEGIATAN.forEach((j) => {
      const opt = document.createElement('option');
      opt.value = j;
      opt.textContent = j;
      jenisSel.appendChild(opt);
    });

    const negaraSel = document.getElementById('k03-negara');
    [...new Set(catalogPartners.map((p) => p.negara))].forEach((n) => {
      const opt = document.createElement('option');
      opt.value = n;
      opt.textContent = n;
      negaraSel.appendChild(opt);
    });

    const statusSel = document.getElementById('k03-status');

    document.getElementById('k03-filter-form').addEventListener('submit', (e) => e.preventDefault());

    bidangSel.addEventListener('change', () => {
      state.bidang = bidangSel.value;
      render();
    });

    jenisSel.addEventListener('change', () => {
      state.jenis = jenisSel.value;
      render();
    });

    negaraSel.addEventListener('change', () => {
      state.negara = negaraSel.value;
      render();
    });

    statusSel.addEventListener('change', () => {
      state.status = statusSel.value;
      render();
    });

    document.getElementById('k03-reset').addEventListener('click', resetFilters);

    document.getElementById('tray-clear').addEventListener('click', () => {
      state.selectedIds = [];
      WU_DATA.saveCompareSelection([]);
      syncCardSelectionStates();
      renderTray();
    });

    document.getElementById('tray-compare').addEventListener('click', () => {
      if (state.selectedIds.length < 2) {
        WU_UI.showToast('Pilih minimal 2 partner untuk membuka matriks perbandingan.');
        return;
      }
      WU_DATA.saveCompareSelection(state.selectedIds);
      window.location.href = `k03-matrix.html?ids=${encodeURIComponent(state.selectedIds.join(','))}`;
    });

    function resetFilters() {
      state.bidang = '';
      state.jenis = '';
      state.negara = '';
      state.status = '';
      bidangSel.value = '';
      jenisSel.value = '';
      negaraSel.value = '';
      statusSel.value = '';
      render();
    }

    function syncCardSelectionStates() {
      document.querySelectorAll('#k03-grid .partner-card').forEach((card) => {
        const cb = card.querySelector('input[data-partner-id]');
        if (!cb) return;
        const isSel = state.selectedIds.includes(cb.dataset.partnerId);
        cb.checked = isSel;
        card.classList.toggle('partner-card--selected', isSel);
      });
    }

    function togglePartner(id, checkboxEl) {
      const exists = state.selectedIds.includes(id);
      if (exists) {
        state.selectedIds = state.selectedIds.filter((x) => x !== id);
      } else {
        if (state.selectedIds.length >= MAX_COMPARE) {
          if (checkboxEl) checkboxEl.checked = false;
          WU_UI.showToast('Maksimal 4 partner dapat dibandingkan sekaligus. Hapus 1 partner terlebih dahulu.');
          return;
        }
        state.selectedIds.push(id);
      }
      WU_DATA.saveCompareSelection(state.selectedIds);
      syncCardSelectionStates();
      renderTray();
    }

    function getFilteredPartners() {
      return catalogPartners.filter((p) => {
        if (state.bidang && !p.bidang.includes(state.bidang)) return false;
        if (state.jenis && !p.supportedActivityTypes.includes(state.jenis)) return false;
        if (state.negara && p.negara !== state.negara) return false;
        if (state.status && p.statusMoU !== state.status) return false;
        return true;
      });
    }

    function syncControlHighlight() {
      bidangSel.classList.toggle('form-select--active', Boolean(state.bidang));
      jenisSel.classList.toggle('form-select--active', Boolean(state.jenis));
      negaraSel.classList.toggle('form-select--active', Boolean(state.negara));
      statusSel.classList.toggle('form-select--active', Boolean(state.status));
    }

    function renderTray() {
      const tray = document.getElementById('comparison-tray');
      const countEl = document.getElementById('tray-count');
      const chipsEl = document.getElementById('tray-chips');
      const compareBtn = document.getElementById('tray-compare');
      const hintEl = document.getElementById('tray-hint');

      const count = state.selectedIds.length;
      if (count === 0) {
        tray.hidden = true;
        return;
      }

      tray.hidden = false;
      countEl.textContent = `Dipilih (${count}/${MAX_COMPARE}):`;
      chipsEl.innerHTML = state.selectedIds
        .map((id) => {
          const p = WU_DATA.getPartnerById(id);
          return `
            <span class="tray-chip">
              <span>${WU_UI.escapeHtml(p.shortName || p.nama)}</span>
              <button
                type="button"
                class="tray-chip__remove"
                data-remove-id="${WU_UI.escapeHtml(id)}"
                aria-label="Hapus ${WU_UI.escapeHtml(p.nama)} dari perbandingan"
                data-track="k03-tray-remove-${id}"
              >
                ${WU_ICONS.svg('x', 13)}
              </button>
            </span>
          `;
        })
        .join('');

      chipsEl.querySelectorAll('[data-remove-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.selectedIds = state.selectedIds.filter((x) => x !== btn.dataset.removeId);
          WU_DATA.saveCompareSelection(state.selectedIds);
          syncCardSelectionStates();
          renderTray();
        });
      });

      const canCompare = count >= 2;
      compareBtn.disabled = !canCompare;
      hintEl.hidden = canCompare;
    }

    function render() {
      syncControlHighlight();
      renderTray();

      const filtered = getFilteredPartners();
      const counterEl = document.getElementById('k03-counter');
      const gridEl = document.getElementById('k03-grid');
      const emptyEl = document.getElementById('k03-empty');

      if (state.status === 'Belum Ada MoU' && filtered.length > 0) {
        counterEl.innerHTML = `Menampilkan <strong class="tabular-nums">${filtered.length}</strong> partner dengan status <strong>Belum Ada MoU</strong> — tetap dapat diajak kerja sama tanpa MoU`;
      } else {
        counterEl.innerHTML = `Menampilkan <strong class="tabular-nums">${filtered.length}</strong> partner yang sesuai kriteria kebutuhan`;
      }

      if (filtered.length === 0) {
        gridEl.innerHTML = '';
        gridEl.hidden = true;
        emptyEl.hidden = false;
        emptyEl.innerHTML = `
          <div class="empty-state">
            <div class="empty-state__icon">${WU_ICONS.svg('search', 36)}</div>
            <h2 class="empty-state__title">Tidak ada kandidat partner yang cocok dengan kriteria filter</h2>
            <p class="empty-state__desc">Longgarkan salah satu kriteria kebutuhan (Bidang, Jenis Kegiatan, Negara, atau Status MoU) atau klik Reset Filter.</p>
            <button type="button" class="btn btn--primary" id="k03-empty-reset">Reset Filter &amp; Tampilkan Semua Partner</button>
          </div>
        `;
        document.getElementById('k03-empty-reset')?.addEventListener('click', resetFilters);
        return;
      }

      gridEl.hidden = false;
      emptyEl.hidden = true;
      emptyEl.innerHTML = '';

      gridEl.innerHTML = filtered
        .map((p) => {
          const isSelected = state.selectedIds.includes(p.id);
          const displayTags = p.cardBidang || p.bidang;
          return `
            <article class="partner-card${isSelected ? ' partner-card--selected' : ''}">
              <div class="partner-card__top">
                <label class="compare-checkbox" data-track="k03-checkbox-${p.id}">
                  <input
                    type="checkbox"
                    data-partner-id="${WU_UI.escapeHtml(p.id)}"
                    ${isSelected ? 'checked' : ''}
                  >
                  <span>Bandingkan</span>
                </label>
                ${WU_UI.renderStatusPill(p.statusMoU)}
              </div>

              <h2 class="partner-card__name">${WU_UI.escapeHtml(p.nama)}</h2>

              <p class="partner-card__meta tabular-nums">
                ${WU_UI.escapeHtml(p.negara)} · ${p.publishedCount} Kegiatan (Published)
              </p>

              <div class="partner-card__bottom">
                ${WU_UI.renderTaxonomyTags(displayTags)}
                <a
                  href="k04.html?partner=${encodeURIComponent(p.id)}&from=k03"
                  class="cross-link cross-link--sm"
                  data-track="k03-lihat-profil-${p.id}"
                >
                  <span>Lihat Profil Lengkap</span>
                  ${WU_ICONS.svg('external-link', 14)}
                </a>
              </div>
            </article>
          `;
        })
        .join('');

      gridEl.querySelectorAll('input[data-partner-id]').forEach((cb) => {
        cb.addEventListener('change', () => togglePartner(cb.dataset.partnerId, cb));
      });
    }

    render();
  });
})();
