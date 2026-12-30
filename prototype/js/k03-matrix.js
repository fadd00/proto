/* ==========================================================================
   K03.2 Matriks Perbandingan Partner (2–4 Partner · Exact 6 AC 5 Attributes)
   ========================================================================== */

(function () {
  const MAX_COMPARE = 4;
  let selectedIds = [];

  document.addEventListener('DOMContentLoaded', () => {
    WU_UI.renderSidebar('k03');

    document.getElementById('matrix-back-icon').innerHTML = WU_ICONS.svg('arrow-left', 16);
    document.getElementById('matrix-add-icon').innerHTML = WU_ICONS.svg('plus', 16);
    document.getElementById('add-partner-close').innerHTML = WU_ICONS.svg('x', 20);

    // Resolve IDs from URL param -> sessionStorage -> default 3 showcase partners (NTU, Kyoto, TUM)
    const paramIds = (WU_UI.getQueryParam('ids') || '')
      .split(',')
      .map((s) => s.trim())
      .filter((id) => WU_DATA.PARTNERS.some((p) => p.id === id));

    if (paramIds.length > 0) {
      selectedIds = [...new Set(paramIds)].slice(0, MAX_COMPARE);
    } else {
      const stored = WU_DATA.getCompareSelection();
      selectedIds = stored.length >= 2 ? stored.slice(0, MAX_COMPARE) : ['ntu', 'kyoto', 'tum'];
    }
    WU_DATA.saveCompareSelection(selectedIds);

    const addBtn = document.getElementById('btn-add-partner');
    const addDialog = document.getElementById('add-partner-dialog');
    WU_UI.enhanceDialog(addDialog);

    document.getElementById('add-partner-close').addEventListener('click', () => {
      WU_UI.closeDialog(addDialog);
    });

    addBtn.addEventListener('click', () => {
      if (selectedIds.length >= MAX_COMPARE) return;
      renderPickerList();
      addDialog.showModal();
    });

    function syncUrl() {
      WU_DATA.saveCompareSelection(selectedIds);
      const url = new URL(window.location.href);
      url.searchParams.set('ids', selectedIds.join(','));
      window.history.replaceState({}, '', url.toString());
    }

    function renderPickerList() {
      const listEl = document.getElementById('add-partner-list');
      // Prioritize Universiti Malaya at top if unselected so Task 3 step 3 is effortless
      const candidates = WU_DATA.PARTNERS.filter((p) => p.inK03Catalog && !selectedIds.includes(p.id)).sort((a, b) => {
        if (a.id === 'um') return -1;
        if (b.id === 'um') return 1;
        return 0;
      });

      if (candidates.length === 0) {
        listEl.innerHTML = '<p class="data-table__muted-cell">Semua kandidat partner katalog sudah masuk ke matriks.</p>';
        return;
      }

      listEl.innerHTML = candidates
        .map((p) => {
          const mouLabel = p.statusMoU === 'Belum Ada MoU' ? 'Belum Ada MoU' : `MoU ${p.statusMoU}`;
          return `
            <button type="button" class="picker-item" data-pick-id="${WU_UI.escapeHtml(p.id)}" data-track="k03-matrix-pick-${p.id}">
              <span class="picker-item__info">
                <span class="picker-item__name" style="display:block;">${WU_UI.escapeHtml(p.nama)}</span>
                <span class="picker-item__meta tabular-nums" style="display:block;">${WU_UI.escapeHtml(p.negara)} · ${p.publishedCount} Kegiatan (Published) · ${WU_UI.escapeHtml(mouLabel)}</span>
              </span>
              <span class="btn btn--outline-primary btn--sm" aria-hidden="true">+ Pilih</span>
            </button>
          `;
        })
        .join('');

      listEl.querySelectorAll('[data-pick-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.pickId;
          if (!selectedIds.includes(id) && selectedIds.length < MAX_COMPARE) {
            selectedIds.push(id);
            syncUrl();
            WU_UI.closeDialog(addDialog);
            render();
            WU_UI.showToast(`${WU_DATA.getPartnerById(id).nama} ditambahkan ke matriks (${selectedIds.length}/4).`);
          }
        });
      });
    }

    function render() {
      const partners = selectedIds.map((id) => WU_DATA.getPartnerById(id));
      const count = partners.length;
      const isMax = count >= MAX_COMPARE;

      const subtitleEl = document.getElementById('matrix-subtitle');
      subtitleEl.textContent = isMax
        ? 'Perbandingan berdampingan 4 partner terpilih (batas maksimal) pada 6 atribut evaluasi kerja sama.'
        : `Perbandingan berdampingan ${count} partner terpilih pada 6 atribut evaluasi kerja sama (AC 5 SRS).`;

      addBtn.disabled = isMax;
      document.getElementById('matrix-add-label').textContent = isMax
        ? 'Maks. 4 Partner (4/4)'
        : 'Tambah Partner';

      const table = document.getElementById('matrix-table');

      if (count === 0) {
        table.innerHTML = `
          <tbody>
            <tr>
              <td style="border:none;padding:0;">
                <div class="empty-state">
                  <h2 class="empty-state__title">Belum ada partner di matriks perbandingan</h2>
                  <p class="empty-state__desc">Tambahkan minimal 2 partner untuk mulai membandingkan 6 atribut kerja sama secara berdampingan.</p>
                  <a href="k03.html" class="btn btn--primary">Kembali ke Eksplorasi Partner</a>
                </div>
              </td>
            </tr>
          </tbody>
        `;
        return;
      }

      const headerCols = partners
        .map(
          (p) => `
          <th scope="col" class="matrix-table__partner-th">
            <div class="matrix-partner-header">
              <span class="matrix-partner-header__name">${WU_UI.escapeHtml(p.nama)}</span>
              <button
                type="button"
                class="matrix-partner-header__remove"
                data-remove-partner="${WU_UI.escapeHtml(p.id)}"
                aria-label="Hapus ${WU_UI.escapeHtml(p.nama)} dari matriks"
                data-track="k03-matrix-remove-${p.id}"
              >
                ${WU_ICONS.svg('x', 16)}
              </button>
            </div>
          </th>
        `
        )
        .join('');

      const rowNegara = partners.map((p) => `<td>${WU_UI.escapeHtml(p.negara)}</td>`).join('');

      const rowBidang = partners
        .map((p) => `<td>${WU_UI.renderTaxonomyTags(p.bidang, true)}</td>`)
        .join('');

      const rowStatus = partners
        .map(
          (p) => `
          <td>
            <div>${WU_UI.renderStatusPill(p.statusMoU)}</div>
            <div class="matrix-mou-date tabular-nums">${WU_UI.escapeHtml(p.mouNote)}</div>
          </td>
        `
        )
        .join('');

      const rowJumlah = partners
        .map(
          (p) => `<td class="tabular-nums" style="font-weight:600;color:var(--color-neutral-900);">${p.publishedCount} Kegiatan</td>`
        )
        .join('');

      const rowJenis = partners
        .map((p) => {
          if (!p.pastActivityTypes || p.pastActivityTypes.length === 0) {
            return '<td class="data-table__muted-cell">Belum ada kegiatan Published</td>';
          }
          return `
            <td>
              <ul class="matrix-bullet-list">
                ${p.pastActivityTypes.map((t) => `<li>${WU_UI.escapeHtml(t)}</li>`).join('')}
              </ul>
            </td>
          `;
        })
        .join('');

      const rowProdi = partners.map((p) => `<td>${WU_UI.escapeHtml(p.prodiPernah)}</td>`).join('');

      const rowAksi = partners
        .map(
          (p) => `
          <td>
            <a
              href="k04.html?partner=${encodeURIComponent(p.id)}&from=k03-matrix&ids=${encodeURIComponent(selectedIds.join(','))}"
              class="btn btn--outline btn--sm btn--full"
              data-track="k03-matrix-rekam-jejak-${p.id}"
            >
              <span>Lihat Rekam Jejak</span>
              ${WU_ICONS.svg('arrow-right', 15)}
            </a>
          </td>
        `
        )
        .join('');

      table.innerHTML = `
        <thead>
          <tr>
            <th scope="col" class="matrix-table__attr-col">ATRIBUT PEMBANDING</th>
            ${headerCols}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row" class="matrix-table__attr-col">1. Negara</th>
            ${rowNegara}
          </tr>
          <tr>
            <th scope="row" class="matrix-table__attr-col">2. Bidang Kerja Sama</th>
            ${rowBidang}
          </tr>
          <tr>
            <th scope="row" class="matrix-table__attr-col">3. Status Masa Berlaku MoU</th>
            ${rowStatus}
          </tr>
          <tr>
            <th scope="row" class="matrix-table__attr-col">4. Jumlah Kegiatan Sebelumnya (Published)</th>
            ${rowJumlah}
          </tr>
          <tr>
            <th scope="row" class="matrix-table__attr-col">5. Jenis Kegiatan yang Pernah Dilakukan</th>
            ${rowJenis}
          </tr>
          <tr>
            <th scope="row" class="matrix-table__attr-col">6. Prodi WU yang Pernah Bekerja Sama</th>
            ${rowProdi}
          </tr>
          <tr class="matrix-table__action-row">
            <th scope="row" class="matrix-table__attr-col" style="text-transform:uppercase;font-size:0.75rem;">AKSI</th>
            ${rowAksi}
          </tr>
        </tbody>
      `;

      table.querySelectorAll('[data-remove-partner]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.removePartner;
          selectedIds = selectedIds.filter((x) => x !== id);
          syncUrl();
          render();
        });
      });
    }

    render();
  });
})();
