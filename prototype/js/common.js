/* ==========================================================================
   Westbridge University (WU) — Shared UI Shell, Dialogs, Popovers & Helpers
   Implements Modern Web Guidance patterns & cross-browser fallbacks
   ========================================================================== */

window.WU_UI = (function () {
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getQueryParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  /* --- Persistent Left Vertical Sidebar (delegates to standalone WU_SIDEBAR) --- */
  function renderSidebar(activeKey) {
    if (window.WU_SIDEBAR) {
      window.WU_SIDEBAR.render(activeKey);
    }
  }

  /* --- Semantic Status Pill Renderer (Ketua Prodi & Kepala Lembaga) --- */
  function renderStatusPill(status) {
    const map = {
      Aktif: 'status-pill--success',
      Published: 'status-pill--success',
      Terjangkau: 'status-pill--success',
      'Sering Digunakan': 'status-pill--success',
      Berakhir: 'status-pill--neutral',
      'Tidak Aktif': 'status-pill--neutral',
      Draft: 'status-pill--info',
      'Belum Aktif': 'status-pill--warning',
      'Belum Digunakan': 'status-pill--warning',
      'Perlu Tindak Lanjut': 'status-pill--danger',
      'Belum Ada MoU': 'status-pill--dashed',
      'Belum Terjangkau': 'status-pill--dashed',
      'Dilaksanakan Tanpa MoU': 'status-pill--dashed',
    };
    const cls = map[status] || 'status-pill--neutral';
    return `<span class="status-pill ${cls}">${escapeHtml(status)}</span>`;
  }

  function renderTaxonomyTags(tags, stacked = false) {
    if (!tags || !tags.length) return '<span class="data-table__muted-cell">—</span>';
    const cls = stacked ? 'tag-list tag-list--stacked' : 'tag-list';
    return `<div class="${cls}">${tags
      .map((t) => `<span class="taxonomy-tag">${escapeHtml(t)}</span>`)
      .join('')}</div>`;
  }

  /* --- Accessible Toast Helper --- */
  let toastTimer = null;
  function showToast(message) {
    let el = document.getElementById('wu-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'wu-toast';
      el.className = 'wu-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('wu-toast--visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('wu-toast--visible');
    }, 3200);
  }

  /* --- Native <dialog> Modern Web Guidance Fallbacks --- */
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
  }

  async function closeDialog(dialog, returnValue = '') {
    if (!dialog || !dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations ? dialog.getAnimations({ subtree: true }) : [];
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 400)),
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }
    dialog.close(returnValue);
  }

  function enhanceDialog(dialog) {
    if (!dialog || dialog.dataset.wuEnhanced === '1') return;
    dialog.dataset.wuEnhanced = '1';

    // Route cancel (Esc) smoothly on browsers without native top-layer exit transition
    dialog.addEventListener('cancel', (event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        closeDialog(dialog);
      }
    });

    // Reset returnValue cleanly after close
    dialog.addEventListener('close', () => {
      dialog.removeAttribute('data-closing');
      setTimeout(() => {
        dialog.returnValue = '';
      }, 0);
    });

    // Light-dismiss fallback when `closedby="any"` is unsupported (e.g. Safari)
    if (!('closedBy' in HTMLDialogElement.prototype) && dialog.getAttribute('closedby') === 'any') {
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e)) {
          closeDialog(dialog);
        }
        pressedOutside = false;
      });
    }
  }

  /* --- Anchor Positioning Fallback for [popover] when CSS position-area unsupported --- */
  function tetherPopover(trigger, popover) {
    if (!trigger || !popover) return;

    // Feature-detect native Popover API; load lightweight polyfill only if missing
    if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
      import('https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js').catch(() => {});
    }

    const syncAria = () => {
      const isOpen = popover.matches(':popover-open');
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    };

    const positionFallback = () => {
      if (CSS.supports('position-area: block-end')) return;
      const rect = trigger.getBoundingClientRect();
      const popWidth = Math.max(rect.width, 210);
      let left = rect.left;
      if (left + popWidth > window.innerWidth - 16) {
        left = Math.max(16, rect.right - popWidth);
      }
      popover.style.position = 'fixed';
      popover.style.inset = 'auto';
      popover.style.top = `${Math.round(rect.bottom + 6)}px`;
      popover.style.left = `${Math.round(left)}px`;
      popover.style.minWidth = `${Math.round(popWidth)}px`;
    };

    popover.addEventListener('toggle', (e) => {
      if (e.newState === 'open') {
        positionFallback();
      }
      syncAria();
    });

    window.addEventListener('resize', () => {
      if (popover.matches(':popover-open')) positionFallback();
    });
    window.addEventListener('scroll', () => {
      if (popover.matches(':popover-open')) positionFallback();
    }, { passive: true });
  }

  /* --- Pagination Renderer --- */
  function renderPagination({ container, currentPage, totalPages, totalItems, filteredFrom, itemLabel, startIdx, endIdx, onPageChange }) {
    if (!container) return;
    let infoText = '';
    if (totalItems === 0) {
      infoText = `Menampilkan <strong class="tabular-nums">0</strong> dari <strong class="tabular-nums">${filteredFrom}</strong> ${escapeHtml(itemLabel)}`;
    } else if (filteredFrom && filteredFrom !== totalItems) {
      infoText = `Menampilkan <strong class="tabular-nums">${startIdx}–${endIdx}</strong> dari <strong class="tabular-nums">${totalItems}</strong> ${escapeHtml(itemLabel)} (difilter dari <span class="tabular-nums">${filteredFrom}</span>)`;
    } else {
      infoText = `Menampilkan <strong class="tabular-nums">${startIdx}–${endIdx}</strong> dari <strong class="tabular-nums">${totalItems}</strong> ${escapeHtml(itemLabel)}`;
    }

    const maxButtons = 5;
    const displayPages = Math.max(1, Math.min(totalPages, maxButtons));
    let startPage = 1;
    if (totalPages > maxButtons) {
      startPage = Math.max(1, Math.min(currentPage - 2, totalPages - maxButtons + 1));
    }

    let pageButtons = '';
    for (let i = 0; i < displayPages; i++) {
      const p = startPage + i;
      pageButtons += `
        <button
          type="button"
          class="page-btn tabular-nums${p === currentPage ? ' page-btn--active' : ''}"
          data-page="${p}"
          ${p === currentPage ? 'aria-current="page"' : ''}
        >${p}</button>
      `;
    }

    container.innerHTML = `
      <div class="pagination-bar__info">${infoText}</div>
      <div class="pagination-bar__controls" role="navigation" aria-label="Paginasi tabel">
        <button type="button" class="page-btn" data-page="${currentPage - 1}" ${currentPage <= 1 || totalItems === 0 ? 'disabled' : ''}>Sebelumnya</button>
        ${totalItems > 0 ? pageButtons : ''}
        <button type="button" class="page-btn" data-page="${currentPage + 1}" ${currentPage >= totalPages || totalItems === 0 ? 'disabled' : ''}>Berikutnya</button>
      </div>
    `;

    container.querySelectorAll('[data-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = Number(btn.dataset.page);
        if (next >= 1 && next <= totalPages && next !== currentPage) {
          onPageChange(next);
        }
      });
    });
  }

  /* --- Reusable Side Drawer Detail Dokumen MoU (delegates to standalone WU_MOU_DRAWER) --- */
  function openMouDrawer(mouNo, options = {}) {
    if (window.WU_MOU_DRAWER) {
      window.WU_MOU_DRAWER.open(mouNo, options);
    }
  }

  return {
    escapeHtml,
    getQueryParam,
    renderSidebar,
    renderStatusPill,
    renderTaxonomyTags,
    showToast,
    enhanceDialog,
    closeDialog,
    tetherPopover,
    renderPagination,
    openMouDrawer,
  };
})();
