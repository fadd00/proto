/* ==========================================================================
   Westbridge University (WU) — Runtime Config & Microsoft Clarity Loader
   ========================================================================== */

window.WU_CONFIG = {
  /**
   * Paste your Microsoft Clarity Project ID here after creating a project
   * at https://clarity.microsoft.com (e.g. "p9x8k2m4qr").
   * You can also set it live via /testing-hub.html or ?clarity=YOUR_ID
   */
  CLARITY_PROJECT_ID: '10175k2zul7',
  APP_VERSION: 'ucp3-hifi-v1.0',
  INSTITUTION: 'Westbridge University (WU)',
  ROLE: 'Ketua Prodi',
};

(function initClarity() {
  try {
    const params = new URLSearchParams(window.location.search);
    const urlId = params.get('clarity');
    if (urlId && /^[a-zA-Z0-9_-]{4,32}$/.test(urlId)) {
      localStorage.setItem('wu_clarity_project_id', urlId);
    }

    const storedId = localStorage.getItem('wu_clarity_project_id') || '';
    const projectId = (window.WU_CONFIG.CLARITY_PROJECT_ID || storedId).trim();

    window.WU_CLARITY_ACTIVE = false;
    window.WU_CLARITY_ID = projectId;

    if (!projectId) return;
    if (window.location.protocol === 'file:') {
      console.info('[WU Clarity] Deploy over HTTPS so Clarity can record sessions.');
      return;
    }

    (function (c, l, a, r, i, t, y) {
      c[a] =
        c[a] ||
        function () {
          (c[a].q = c[a].q || []).push(arguments);
        };
      t = l.createElement(r);
      t.async = 1;
      t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0];
      y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', projectId);

    window.WU_CLARITY_ACTIVE = true;

    const tagClarityContext = () => {
      if (typeof window.clarity !== 'function') return;
      const screenId = document.body?.dataset?.screen || window.location.pathname;
      window.clarity('set', 'screen', screenId);
      const tester = localStorage.getItem('wu_current_tester');
      if (tester) window.clarity('set', 'tester', tester);
    };
    if (document.body) {
      tagClarityContext();
    } else {
      document.addEventListener('DOMContentLoaded', tagClarityContext, { once: true });
    }
  } catch (err) {
    console.warn('[WU Clarity] Init skipped:', err);
  }
})();
