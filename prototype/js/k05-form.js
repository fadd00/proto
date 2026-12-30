/* ==========================================================================
   K05.3 Form Buat / Edit Laporan Kegiatan Prodi (Blur + Submit Validation)
   ========================================================================== */

(function () {
  document.addEventListener('DOMContentLoaded', () => {
    WU_UI.renderSidebar('k05');
    document.getElementById('form-back-icon').innerHTML = WU_ICONS.svg('arrow-left', 16);

    const editId = WU_UI.getQueryParam('id');
    const reports = WU_DATA.getK05Reports();
    const editing = editId ? reports.find((r) => r.id === editId) : null;

    const partnerSel = document.getElementById('f-partner');
    WU_DATA.PARTNERS.forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = `${p.nama} (${p.negara})`;
      partnerSel.appendChild(opt);
    });

    const jenisSel = document.getElementById('f-jenis');
    WU_DATA.JENIS_KEGIATAN.forEach((j) => {
      const opt = document.createElement('option');
      opt.value = j;
      opt.textContent = j;
      jenisSel.appendChild(opt);
    });

    const periodeSel = document.getElementById('f-periode');
    WU_DATA.PERIODE_OPTIONS.forEach((pr) => {
      const opt = document.createElement('option');
      opt.value = pr;
      opt.textContent = pr;
      periodeSel.appendChild(opt);
    });

    const bidangSel = document.getElementById('f-bidang');
    WU_DATA.BIDANG_KERJA_SAMA.forEach((b) => {
      const opt = document.createElement('option');
      opt.value = b;
      opt.textContent = b;
      bidangSel.appendChild(opt);
    });

    const mouSel = document.getElementById('f-mou');
    WU_DATA.MOUS.forEach((m) => {
      const opt = document.createElement('option');
      opt.value = m.no;
      opt.textContent = `MoU No. ${m.no} — ${m.partner} (${m.status})`;
      mouSel.appendChild(opt);
    });

    const fNama = document.getElementById('f-nama');
    const fTanggal = document.getElementById('f-tanggal');
    const fPeserta = document.getElementById('f-peserta');
    const fDeskripsi = document.getElementById('f-deskripsi');
    const fHasil = document.getElementById('f-hasil');

    if (editing) {
      fNama.value = editing.nama;
      partnerSel.value = editing.partnerId;
      jenisSel.value = editing.jenis;
      fTanggal.value = editing.tanggal;
      periodeSel.value = editing.periode;
      fPeserta.value = String(editing.peserta);
      bidangSel.value = editing.bidang?.[0] || 'Teknologi Informasi';
      mouSel.value = editing.mouNo || '';
      fDeskripsi.value = editing.deskripsi || '';
      fHasil.value = editing.hasil || '';
    }

    function setFieldError(input, errId, isInvalid) {
      input.classList.toggle('form-control--error', isInvalid);
      input.setAttribute('aria-invalid', isInvalid ? 'true' : 'false');
      const errEl = document.getElementById(errId);
      if (errEl) errEl.classList.toggle('form-error-msg--visible', isInvalid);
    }

    const validators = [
      { el: fNama, errId: 'err-nama', valid: () => fNama.value.trim().length > 0 },
      { el: fTanggal, errId: 'err-tanggal', valid: () => /^\d{2}\/\d{2}\/\d{4}$/.test(fTanggal.value.trim()) },
      { el: fPeserta, errId: 'err-peserta', valid: () => /^\d+$/.test(fPeserta.value.trim().replace(/\s*peserta$/i, '')) },
      { el: fDeskripsi, errId: 'err-deskripsi', valid: () => fDeskripsi.value.trim().length > 0 },
    ];

    // Validate on blur, clear on input (per Modern Web Guidance forms matrix)
    validators.forEach(({ el, errId, valid }) => {
      el.addEventListener('blur', () => setFieldError(el, errId, !valid()));
      el.addEventListener('input', () => {
        if (valid()) setFieldError(el, errId, false);
      });
    });

    function saveReport(targetStatus) {
      let firstInvalid = null;
      validators.forEach(({ el, errId, valid }) => {
        const invalid = !valid();
        setFieldError(el, errId, invalid);
        if (invalid && !firstInvalid) firstInvalid = el;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        WU_UI.showToast('Mohon lengkapi seluruh kolom wajib yang ditandai (*).');
        return;
      }

      const partner = WU_DATA.getPartnerById(partnerSel.value);
      const pesertaNum = parseInt(fPeserta.value.trim().replace(/\D/g, ''), 10) || 1;
      const payload = {
        id: editing ? editing.id : 'lap-' + Date.now(),
        nama: fNama.value.trim(),
        prodi: 'Teknik Informatika',
        partnerId: partner.id,
        partner: partner.nama,
        negara: partner.negara,
        jenis: jenisSel.value,
        tanggal: fTanggal.value.trim(),
        periode: periodeSel.value,
        peserta: pesertaNum,
        bidang: [bidangSel.value],
        mouNo: mouSel.value || null,
        status: targetStatus,
        deskripsi: fDeskripsi.value.trim(),
        hasil: fHasil.value.trim(),
        attachments: editing?.attachments || [{ name: 'Laporan_Kegiatan_Prodi.pdf', size: '2.1 MB' }],
      };

      const nextList = editing
        ? reports.map((r) => (r.id === editing.id ? payload : r))
        : [payload, ...reports];
      WU_DATA.saveK05Reports(nextList);
      window.location.href = 'k05.html';
    }

    document.getElementById('btn-save-draft').addEventListener('click', () => saveReport('Draft'));
    document.getElementById('k05-report-form').addEventListener('submit', (e) => {
      e.preventDefault();
      saveReport('Published');
    });
  });
})();
