/* ==========================================================================
   K05.1 Laporan Prodi Saya & K05.4 Modal Konfirmasi Hapus
   ========================================================================== */

(function () {
  let pendingDeleteId = null;

  document.addEventListener('DOMContentLoaded', () => {
    WU_UI.renderSidebar('k05');

    document.getElementById('k05-plus-icon').innerHTML = WU_ICONS.svg('plus', 16);
    document.getElementById('k05-search-icon').innerHTML = WU_ICONS.svg('search', 16);
    document.getElementById('k05-reset-icon').innerHTML = WU_ICONS.svg('rotate-ccw', 15);
    document.getElementById('delete-dialog-close').innerHTML = WU_ICONS.svg('x', 20);

    const jenisSel = document.getElementById('k05-jenis');
    WU_DATA.JENIS_KEGIATAN.forEach((j) => {
      const opt = document.createElement('option');
      opt.value = j;
      opt.textContent = j;
      jenisSel.appendChild(opt);
    });

    const searchInput = document.getElementById('k05-search');
    const statusSel = document.getElementById('k05-status');
    const deleteDialog = document.getElementById('delete-dialog');
    WU_UI.enhanceDialog(deleteDialog);

    document.getElementById('k05-filter-form').addEventListener('submit', (e) => e.preventDefault());
    searchInput.addEventListener('input', render);
    jenisSel.addEventListener('change', render);
    statusSel.addEventListener('change', render);
    document.getElementById('k05-reset').addEventListener('click', () => {
      searchInput.value = '';
      jenisSel.value = '';
      statusSel.value = '';
      render();
    });

    const closeModal = () => {
      pendingDeleteId = null;
      WU_UI.closeDialog(deleteDialog);
    };

    document.getElementById('delete-dialog-close').addEventListener('click', closeModal);
    document.getElementById('delete-cancel-btn').addEventListener('click', closeModal);
    document.getElementById('delete-confirm-btn').addEventListener('click', () => {
      if (!pendingDeleteId) return;
      const list = WU_DATA.getK05Reports();
      const target = list.find((r) => r.id === pendingDeleteId);
      const next = list.filter((r) => r.id !== pendingDeleteId);
      WU_DATA.saveK05Reports(next);
      closeModal();
      render();
      if (target) {
        WU_UI.showToast(`Laporan "${target.nama}" berhasil dihapus.`);
      }
    });

    function openDeleteModal(report) {
      pendingDeleteId = report.id;
      document.getElementById('delete-dialog-message').innerHTML = `
        Laporan <strong>"${WU_UI.escapeHtml(report.nama)}"</strong> (${WU_UI.escapeHtml(report.status)}) akan dihapus permanen dari arsip Program Studi S1 Teknik Informatika.
      `;
      deleteDialog.showModal();
    }

    function render() {
      const all = WU_DATA.getK05Reports();
      const pubCount = all.filter((r) => r.status === 'Published').length;
      const draftCount = all.filter((r) => r.status === 'Draft').length;
      document.getElementById('k05-count-meta').textContent = `${all.length} Laporan Terdaftar (${pubCount} Published, ${draftCount} Draft)`;

      const q = searchInput.value.trim().toLowerCase();
      const fJenis = jenisSel.value;
      const fStatus = statusSel.value;
      jenisSel.classList.toggle('form-select--active', Boolean(fJenis));
      statusSel.classList.toggle('form-select--active', Boolean(fStatus));

      const filtered = all.filter((r) => {
        if (
          q &&
          !r.nama.toLowerCase().includes(q) &&
          !r.partner.toLowerCase().includes(q) &&
          !(r.mouNo || '').toLowerCase().includes(q)
        ) {
          return false;
        }
        if (fJenis && r.jenis !== fJenis) return false;
        if (fStatus && r.status !== fStatus) return false;
        return true;
      });

      const tbody = document.getElementById('k05-tbody');
      const emptyBox = document.getElementById('k05-empty');

      if (filtered.length === 0) {
        tbody.innerHTML = '';
        emptyBox.hidden = false;
        emptyBox.innerHTML = `
          <div class="empty-state">
            <div class="empty-state__icon">${WU_ICONS.svg('search', 36)}</div>
            <h2 class="empty-state__title">Tidak ada laporan prodi yang ditemukan</h2>
            <p class="empty-state__desc">Ubah kata kunci pencarian, klik Reset Filter, atau buat laporan kegiatan baru.</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
              <button type="button" class="btn btn--outline" id="k05-restore-demo">Pulihkan Data Awal Demo</button>
              <a href="k05-form.html" class="btn btn--primary">+ Buat Laporan Baru</a>
            </div>
          </div>
        `;
        document.getElementById('k05-restore-demo')?.addEventListener('click', () => {
          WU_DATA.resetK05Reports();
          searchInput.value = '';
          jenisSel.value = '';
          statusSel.value = '';
          render();
          WU_UI.showToast('Data arsip laporan awal dipulihkan.');
        });
        return;
      }

      emptyBox.hidden = true;
      emptyBox.innerHTML = '';

      tbody.innerHTML = filtered
        .map(
          (r) => `
          <tr>
            <td class="data-table__primary-cell">${WU_UI.escapeHtml(r.nama)}</td>
            <td>${WU_UI.escapeHtml(r.partner)} (${WU_UI.escapeHtml(r.negara)})</td>
            <td class="data-table__muted-cell">${WU_UI.escapeHtml(r.jenis)}</td>
            <td class="tabular-nums" style="white-space:nowrap;">${WU_UI.escapeHtml(r.tanggal)}</td>
            <td class="tabular-nums">
              ${r.mouNo ? WU_UI.escapeHtml(r.mouNo) : WU_UI.renderStatusPill('Belum Ada MoU')}
            </td>
            <td>${WU_UI.renderStatusPill(r.status)}</td>
            <td class="data-table__actions-col">
              <div class="table-action-group">
                <a href="k05-detail.html?id=${encodeURIComponent(r.id)}" class="table-action-link">Detail</a>
                <a href="k05-form.html?id=${encodeURIComponent(r.id)}" class="table-action-link">Edit</a>
                <button type="button" class="table-action-link table-action-link--danger" data-delete-id="${WU_UI.escapeHtml(r.id)}">Hapus</button>
              </div>
            </td>
          </tr>
        `
        )
        .join('');

      tbody.querySelectorAll('[data-delete-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = all.find((x) => x.id === btn.dataset.deleteId);
          if (target) openDeleteModal(target);
        });
      });
    }

    render();
  });
})();
