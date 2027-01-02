/* ==========================================================================
   Westbridge University (WU) — Standalone Sidebar for Kepala Lembaga Kerjasama
   Exact 6 menus from Figma Page 84:2934 (LK01–LK06)
   ========================================================================== */

window.WU_LK_SIDEBAR = (function () {
  const NAV_GROUPS = [
    {
      label: 'Pemantauan',
      items: [
        { key: 'lk01', label: 'Keaktifan Prodi', href: 'lk01.html' },
        { key: 'lk02', label: 'Aktivitas Partner', href: 'lk02.html' },
        { key: 'lk04', label: 'Jenis Kegiatan', href: 'lk04.html' },
      ],
    },
    {
      label: 'Evaluasi & Tindak Lanjut',
      items: [
        { key: 'lk03', label: 'Pemanfaatan MoU', href: 'lk03.html' },
        { key: 'lk05', label: 'Sebaran Negara', href: 'lk05.html' },
        { key: 'lk06', label: 'Partner Tanpa MoU', href: 'lk06.html' },
      ],
    },
  ];

  function render(activeKey) {
    const mount = document.getElementById('wu-sidebar-mount');
    if (!mount) return;

    const linksHtml = NAV_GROUPS.map(
      (group) => `
        <div class="sidebar__group">
          <span class="sidebar__group-label">${WU_UI.escapeHtml(group.label)}</span>
          ${group.items
            .map((item) => {
              const isActive = item.key === activeKey;
              return `
                <a
                  href="${item.href}"
                  class="sidebar__link${isActive ? ' sidebar__link--active' : ''}"
                  ${isActive ? 'aria-current="page"' : ''}
                  data-track="lk-sidebar-${item.key}"
                >
                  ${WU_ICONS.svg('file-text', 20)}
                  <span>${WU_UI.escapeHtml(item.label)}</span>
                </a>
              `;
            })
            .join('')}
        </div>
      `
    ).join('');

    mount.innerHTML = `
      <header class="mobile-topbar">
        <button type="button" class="btn btn--outline btn--sm" id="mobile-menu-toggle" aria-label="Buka menu navigasi">
          ${WU_ICONS.svg('menu', 18)}
          <span>Menu</span>
        </button>
        <strong style="font-size:0.875rem;">Sistem Internasionalisasi WU</strong>
      </header>
      <aside class="sidebar" id="wu-sidebar" aria-label="Navigasi Utama Kepala Lembaga Kerjasama">
        <div class="sidebar__top">
          <div class="sidebar__brand">
            <p class="sidebar__title">Sistem Internasionalisasi<br>WU</p>
            <p class="sidebar__subtitle">Westbridge University</p>
            <span class="sidebar__role-pill">Kepala Lembaga Kerjasama</span>
          </div>
          <nav class="sidebar__nav" aria-label="Modul Kepala Lembaga Kerjasama">
            ${linksHtml}
          </nav>
        </div>
        <div class="sidebar__footer">© Westbridge University</div>
      </aside>
    `;

    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const sidebar = document.getElementById('wu-sidebar');
    if (toggleBtn && sidebar) {
      toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('sidebar--mobile-open');
      });
    }
  }

  return { render };
})();
