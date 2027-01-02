/* ==========================================================================
   Westbridge University (WU) — Standalone Persistent Left Sidebar Component
   Decoupled from individual pages; mounts into #wu-sidebar-mount.
   ========================================================================== */

window.WU_SIDEBAR = (function () {
  const NAV_GROUPS = [
    {
      label: 'Referensi & Partner',
      items: [
        { key: 'k01', label: 'Daftar MoU', href: 'k01.html' },
        { key: 'k02', label: 'Kegiatan Kerja Sama', href: 'k02.html' },
        { key: 'k03', label: 'Eksplorasi Partner', href: 'k03.html' },
      ],
    },
    {
      label: 'Pelaporan',
      items: [
        { key: 'k05', label: 'Laporan Prodi Saya', href: 'k05.html' },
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
                  data-track="sidebar-${item.key}"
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
      <aside class="sidebar" id="wu-sidebar" aria-label="Navigasi Utama Ketua Prodi">
        <div class="sidebar__top">
          <div class="sidebar__brand">
            <p class="sidebar__title">Sistem Internasionalisasi<br>WU</p>
            <p class="sidebar__subtitle">Westbridge University</p>
            <span class="sidebar__role-pill">Ketua Prodi</span>
          </div>
          <nav class="sidebar__nav" aria-label="Modul Ketua Prodi">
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
