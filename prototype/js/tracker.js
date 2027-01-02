/* ==========================================================================
   Westbridge University (WU) — Silent Mini-Tracker JS + Hidden Moderator HUD
   Records Time Success, Click Coordinates (Local Heatmap), Dead Clicks/Errors,
   SEQ & SUS across multi-page sessions without cluttering the prototype UI.
   Toggle Moderator HUD: Ctrl + Shift + M  (or ?mode=moderator)
   ========================================================================== */

window.WU_TRACKER = (function () {
  const STORE_KEY = 'wu_ucp3_telemetry_v1';
  const HUD_KEY = 'wu_mod_hud_open';

  function defaultStore() {
    return {
      activeSessionId: null,
      sessions: [],
    };
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.sessions)) return parsed;
      }
    } catch (_) {}
    return defaultStore();
  }

  function saveStore(store) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(store));
    } catch (_) {}
  }

  function createSession(testerName = 'Tester Dry-Run', testerRole = 'Dosen TI UMY') {
    const store = loadStore();
    const id = 'ses_' + Date.now();
    const session = {
      id,
      testerName,
      testerRole,
      startedAt: new Date().toISOString(),
      activeTask: null, // 'T1' | 'T2' | 'T3' | null
      taskStartMs: null,
      tasks: {
        T1: { label: 'Task 1 (K01 — Daftar MoU & Drawer)', durationSec: null, clicks: 0, deadClicks: 0, manualErrors: 0, seq: null, status: 'pending' },
        T2: { label: 'Task 2 (K02 — Referensi & Detail Kegiatan)', durationSec: null, clicks: 0, deadClicks: 0, manualErrors: 0, seq: null, status: 'pending' },
        T3: { label: 'Task 3 (K03 — Komparasi Partner & K04)', durationSec: null, clicks: 0, deadClicks: 0, manualErrors: 0, seq: null, status: 'pending' },
      },
      susAnswers: null, // array of 10 numbers (1..5)
      susScore: null,
      notes: '',
      pageViews: [],
      clicks: [], // { screen, xPct, yPct, xPx, yPx, docW, docH, dead, tag, label, task, ts }
    };
    store.sessions.push(session);
    store.activeSessionId = id;
    saveStore(store);
    try {
      localStorage.setItem('wu_current_tester', testerName);
      if (typeof window.clarity === 'function') {
        window.clarity('set', 'tester', testerName);
      }
    } catch (_) {}
    return session;
  }

  function getActiveSession(autoCreate = true) {
    const store = loadStore();
    let session = store.sessions.find((s) => s.id === store.activeSessionId);
    if (!session && autoCreate) {
      session = createSession();
    }
    return session;
  }

  function updateActiveSession(mutator) {
    const store = loadStore();
    let idx = store.sessions.findIndex((s) => s.id === store.activeSessionId);
    if (idx === -1) {
      const created = createSession();
      return updateActiveSession(mutator);
    }
    mutator(store.sessions[idx]);
    saveStore(store);
    return store.sessions[idx];
  }

  function getScreenId() {
    return document.body?.dataset?.screen || window.location.pathname.split('/').pop() || 'unknown';
  }

  function isInteractiveTarget(el) {
    if (!el || el === document.body || el === document.documentElement) return false;
    // Clicking the <dialog> backdrop itself performs valid light-dismiss closing
    if (el.tagName === 'DIALOG') return true;
    return Boolean(
      el.closest(
        'a, button, input, select, textarea, label, [role="button"], [tabindex], [data-track], .wu-popover, .mod-hud'
      )
    );
  }

  /* --- Task Timer Controls --- */
  function startTask(taskKey) {
    const now = Date.now();
    const session = updateActiveSession((s) => {
      if (s.activeTask && s.taskStartMs) {
        const prev = s.tasks[s.activeTask];
        const elapsed = Math.round((now - s.taskStartMs) / 100) / 10;
        prev.durationSec = Math.round(((prev.durationSec || 0) + elapsed) * 10) / 10;
      }
      s.activeTask = taskKey;
      s.taskStartMs = now;
      s.tasks[taskKey].status = 'running';
    });
    if (typeof window.clarity === 'function') {
      window.clarity('set', 'active_task', taskKey);
    }
    renderHud();
    return session;
  }

  function stopTask(status = 'success') {
    const now = Date.now();
    const session = updateActiveSession((s) => {
      if (!s.activeTask) return;
      const t = s.tasks[s.activeTask];
      if (s.taskStartMs) {
        const elapsed = Math.round((now - s.taskStartMs) / 100) / 10;
        t.durationSec = Math.round(((t.durationSec || 0) + elapsed) * 10) / 10;
      }
      t.status = status;
      s.activeTask = null;
      s.taskStartMs = null;
    });
    renderHud();
    return session;
  }

  function addManualError() {
    updateActiveSession((s) => {
      if (s.activeTask && s.tasks[s.activeTask]) {
        s.tasks[s.activeTask].manualErrors += 1;
      }
    });
    renderHud();
  }

  function setTaskSeq(taskKey, score) {
    updateActiveSession((s) => {
      if (s.tasks[taskKey]) {
        s.tasks[taskKey].seq = Number(score);
      }
    });
    renderHud();
  }

  function saveEvaluation({ seqT1, seqT2, seqT3, susAnswers, notes, testerName, testerRole }) {
    // SUS formula: odd (idx 0,2,4,6,8) => val-1; even (idx 1,3,5,7,9) => 5-val; sum * 2.5
    let susScore = null;
    if (Array.isArray(susAnswers) && susAnswers.length === 10) {
      const total = susAnswers.reduce((acc, val, idx) => {
        const num = Number(val);
        return acc + (idx % 2 === 0 ? num - 1 : 5 - num);
      }, 0);
      susScore = Math.round(total * 2.5 * 10) / 10;
    }
    return updateActiveSession((s) => {
      if (testerName) s.testerName = testerName;
      if (testerRole) s.testerRole = testerRole;
      if (seqT1) s.tasks.T1.seq = Number(seqT1);
      if (seqT2) s.tasks.T2.seq = Number(seqT2);
      if (seqT3) s.tasks.T3.seq = Number(seqT3);
      if (susAnswers) s.susAnswers = susAnswers.map(Number);
      if (susScore !== null) s.susScore = susScore;
      if (typeof notes === 'string') s.notes = notes;
    });
  }

  /* --- Local Thermal Click Heatmap Overlay --- */
  let heatmapVisible = false;
  function toggleHeatmapOverlay() {
    heatmapVisible = !heatmapVisible;
    const existing = document.getElementById('wu-heatmap-canvas');
    if (!heatmapVisible) {
      if (existing) existing.remove();
      renderHud();
      return;
    }
    renderHeatmapOnPage();
    renderHud();
  }

  function renderHeatmapOnPage(filterSessionId = null) {
    const old = document.getElementById('wu-heatmap-canvas');
    if (old) old.remove();

    const store = loadStore();
    const screen = getScreenId();
    const targetSessions = filterSessionId
      ? store.sessions.filter((s) => s.id === filterSessionId)
      : store.sessions;

    const points = [];
    targetSessions.forEach((s) => {
      (s.clicks || []).forEach((c) => {
        if (c.screen === screen) points.push(c);
      });
    });

    const docW = Math.max(document.documentElement.scrollWidth, window.innerWidth);
    const docH = Math.max(document.documentElement.scrollHeight, window.innerHeight);
    const canvas = document.createElement('canvas');
    canvas.id = 'wu-heatmap-canvas';
    canvas.className = 'wu-heatmap-canvas';
    canvas.width = docW;
    canvas.height = docH;
    canvas.style.width = docW + 'px';
    canvas.style.height = docH + 'px';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Subtle dim layer so thermal spots pop
    ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
    ctx.fillRect(0, 0, docW, docH);

    // Draw thermal density blobs
    points.forEach((pt) => {
      const x = (pt.xPct / 100) * docW;
      const y = (pt.yPct / 100) * docH;
      const r = 34;
      const grad = ctx.createRadialGradient(x, y, 2, x, y, r);
      if (pt.dead) {
        grad.addColorStop(0, 'rgba(220, 38, 38, 0.75)');
        grad.addColorStop(0.5, 'rgba(249, 115, 22, 0.40)');
        grad.addColorStop(1, 'rgba(249, 115, 22, 0)');
      } else {
        grad.addColorStop(0, 'rgba(239, 68, 68, 0.65)');
        grad.addColorStop(0.35, 'rgba(245, 158, 11, 0.45)');
        grad.addColorStop(0.7, 'rgba(16, 185, 129, 0.28)');
        grad.addColorStop(1, 'rgba(59, 130, 246, 0)');
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();

      // Center dot
      ctx.fillStyle = pt.dead ? '#dc2626' : '#ffffff';
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  /* --- Export JSON & CSV --- */
  function exportJSON() {
    const store = loadStore();
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wu_ucp3_testing_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function exportCSV() {
    const store = loadStore();
    const headers = [
      'SessionID',
      'TesterName',
      'Role',
      'Date',
      'T1_Status',
      'T1_TimeSec',
      'T1_Clicks',
      'T1_DeadClicks',
      'T1_ManualErrors',
      'T1_SEQ',
      'T2_Status',
      'T2_TimeSec',
      'T2_Clicks',
      'T2_DeadClicks',
      'T2_ManualErrors',
      'T2_SEQ',
      'T3_Status',
      'T3_TimeSec',
      'T3_Clicks',
      'T3_DeadClicks',
      'T3_ManualErrors',
      'T3_SEQ',
      'SUS_Score',
      'TotalClicks',
      'Notes',
    ];
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = store.sessions.map((s) => [
      s.id,
      s.testerName,
      s.testerRole,
      s.startedAt,
      s.tasks.T1.status,
      s.tasks.T1.durationSec ?? '',
      s.tasks.T1.clicks,
      s.tasks.T1.deadClicks,
      s.tasks.T1.manualErrors,
      s.tasks.T1.seq ?? '',
      s.tasks.T2.status,
      s.tasks.T2.durationSec ?? '',
      s.tasks.T2.clicks,
      s.tasks.T2.deadClicks,
      s.tasks.T2.manualErrors,
      s.tasks.T2.seq ?? '',
      s.tasks.T3.status,
      s.tasks.T3.durationSec ?? '',
      s.tasks.T3.clicks,
      s.tasks.T3.deadClicks,
      s.tasks.T3.manualErrors,
      s.tasks.T3.seq ?? '',
      s.susScore ?? '',
      (s.clicks || []).length,
      s.notes || '',
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.map(esc).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wu_ucp3_metrics_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function clearAllData() {
    localStorage.removeItem(STORE_KEY);
    renderHud();
  }

  /* --- Hidden Moderator HUD (Only shown via Ctrl+Shift+M or ?mode=moderator) --- */
  let hudEl = null;
  let hudInterval = null;

  function isHudOpen() {
    return localStorage.getItem(HUD_KEY) === '1';
  }

  function setHudOpen(open) {
    localStorage.setItem(HUD_KEY, open ? '1' : '0');
    renderHud();
  }

  function getLiveTaskSeconds(session, key) {
    const t = session.tasks[key];
    let sec = t.durationSec || 0;
    if (session.activeTask === key && session.taskStartMs) {
      sec += (Date.now() - session.taskStartMs) / 1000;
    }
    return sec.toFixed(1);
  }

  function renderHud() {
    if (document.body?.dataset?.noHud === '1') return;
    if (!hudEl) {
      hudEl = document.createElement('aside');
      hudEl.className = 'mod-hud';
      hudEl.setAttribute('aria-label', 'Panel Moderator User Testing');
      document.body.appendChild(hudEl);
    }

    if (!isHudOpen()) {
      hudEl.hidden = true;
      if (hudInterval) {
        clearInterval(hudInterval);
        hudInterval = null;
      }
      return;
    }

    hudEl.hidden = false;
    const session = getActiveSession(true);
    const active = session.activeTask;
    const currentScreen = getScreenId();
    const screenClicks = (session.clicks || []).filter((c) => c.screen === currentScreen).length;
    const totalDead = (session.clicks || []).filter((c) => c.dead).length;
    const clarityBadge = window.WU_CLARITY_ACTIVE ? 'Clarity ON' : 'Local Tracker';

    hudEl.innerHTML = `
      <div class="mod-hud__head">
        <div>
          <span class="mod-hud__title">Moderator HUD · ${currentScreen}</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <span class="mod-hud__badge">${clarityBadge}</span>
          <button type="button" class="mod-hud__btn" id="mod-close" title="Sembunyikan (Ctrl+Shift+M)">×</button>
        </div>
      </div>

      <div class="mod-hud__row">
        <input type="text" class="mod-hud__input" id="mod-tester-name" value="${WU_UI.escapeHtml(session.testerName)}" aria-label="Nama Tester" placeholder="Nama Tester">
        <button type="button" class="mod-hud__btn" id="mod-new-session" title="Mulai Sesi Tester Baru">+ Sesi</button>
      </div>

      <div class="mod-hud__stats">
        <div>
          <span class="mod-hud__stat-val tabular-nums" id="mod-live-timer">${active ? getLiveTaskSeconds(session, active) + 's' : '—'}</span>
          <span class="mod-hud__stat-lbl">${active ? 'Aktif ' + active : 'Timer Idle'}</span>
        </div>
        <div>
          <span class="mod-hud__stat-val tabular-nums">${screenClicks}</span>
          <span class="mod-hud__stat-lbl">Klik Layar Ini</span>
        </div>
        <div>
          <span class="mod-hud__stat-val tabular-nums">${totalDead}</span>
          <span class="mod-hud__stat-lbl">Dead Click</span>
        </div>
      </div>

      <div class="mod-hud__row">
        <button type="button" class="mod-hud__btn${active === 'T1' ? ' mod-hud__btn--primary' : ''}" data-start="T1">T1 (${session.tasks.T1.durationSec ?? 0}s)</button>
        <button type="button" class="mod-hud__btn${active === 'T2' ? ' mod-hud__btn--primary' : ''}" data-start="T2">T2 (${session.tasks.T2.durationSec ?? 0}s)</button>
        <button type="button" class="mod-hud__btn${active === 'T3' ? ' mod-hud__btn--primary' : ''}" data-start="T3">T3 (${session.tasks.T3.durationSec ?? 0}s)</button>
        ${active ? '<button type="button" class="mod-hud__btn mod-hud__btn--danger" id="mod-stop-task">Stop</button>' : ''}
        ${active ? '<button type="button" class="mod-hud__btn" id="mod-err-plus">+Err</button>' : ''}
      </div>

      <div class="mod-hud__row">
        <button type="button" class="mod-hud__btn${heatmapVisible ? ' mod-hud__btn--primary' : ''}" id="mod-heatmap">${heatmapVisible ? 'Tutup Heatmap' : 'Heatmap Layar'}</button>
        <a href="evaluasi.html" class="mod-hud__btn" style="display:inline-flex;align-items:center;text-decoration:none;">SEQ & SUS</a>
        <a href="testing-hub.html" class="mod-hud__btn" style="display:inline-flex;align-items:center;text-decoration:none;">Hub</a>
        <button type="button" class="mod-hud__btn" id="mod-csv">CSV</button>
      </div>
    `;

    hudEl.querySelector('#mod-close')?.addEventListener('click', () => setHudOpen(false));
    hudEl.querySelector('#mod-tester-name')?.addEventListener('change', (e) => {
      updateActiveSession((s) => {
        s.testerName = e.target.value.trim() || 'Tester';
      });
    });
    hudEl.querySelector('#mod-new-session')?.addEventListener('click', () => {
      const name = prompt('Nama Tester baru (mis. Dr. Budi Santoso):', 'Tester ' + (loadStore().sessions.length + 1));
      if (!name) return;
      createSession(name.trim());
      WU_DATA.saveCompareSelection([]);
      renderHud();
    });
    hudEl.querySelectorAll('[data-start]').forEach((btn) => {
      btn.addEventListener('click', () => startTask(btn.dataset.start));
    });
    hudEl.querySelector('#mod-stop-task')?.addEventListener('click', () => stopTask('success'));
    hudEl.querySelector('#mod-err-plus')?.addEventListener('click', () => addManualError());
    hudEl.querySelector('#mod-heatmap')?.addEventListener('click', () => toggleHeatmapOverlay());
    hudEl.querySelector('#mod-csv')?.addEventListener('click', () => exportCSV());

    if (active && !hudInterval) {
      hudInterval = setInterval(() => {
        const timerEl = document.getElementById('mod-live-timer');
        if (!timerEl) return;
        const cur = getActiveSession(false);
        if (cur && cur.activeTask) {
          timerEl.textContent = getLiveTaskSeconds(cur, cur.activeTask) + 's';
        }
      }, 200);
    } else if (!active && hudInterval) {
      clearInterval(hudInterval);
      hudInterval = null;
    }
  }

  /* --- Automatic Silent Telemetry Listeners --- */
  function init() {
    if (document.body?.dataset?.noTrack === '1') return;

    const params = new URLSearchParams(window.location.search);
    if (params.get('mode') === 'moderator') {
      localStorage.setItem(HUD_KEY, '1');
    }

    // Record page view silently
    const screen = getScreenId();
    updateActiveSession((s) => {
      s.pageViews.push({ screen, url: window.location.pathname + window.location.search, ts: Date.now() });
    });

    // Record every click silently for heatmap & dead-click rate
    document.addEventListener(
      'click',
      (e) => {
        if (e.target.closest && e.target.closest('.mod-hud')) return;
        const docW = Math.max(document.documentElement.scrollWidth, window.innerWidth, 1);
        const docH = Math.max(document.documentElement.scrollHeight, window.innerHeight, 1);
        const xPx = Math.round(e.pageX);
        const yPx = Math.round(e.pageY);
        const xPct = Math.round((xPx / docW) * 1000) / 10;
        const yPct = Math.round((yPx / docH) * 1000) / 10;
        const dead = !isInteractiveTarget(e.target);
        const targetLabel = (e.target.dataset?.track || e.target.textContent || e.target.tagName || '')
          .trim()
          .slice(0, 48);

        updateActiveSession((s) => {
          const task = s.activeTask;
          s.clicks.push({
            screen,
            xPct,
            yPct,
            xPx,
            yPx,
            dead,
            tag: e.target.tagName,
            label: targetLabel,
            task,
            ts: Date.now(),
          });
          if (task && s.tasks[task]) {
            s.tasks[task].clicks += 1;
            if (dead) s.tasks[task].deadClicks += 1;
          }
        });

        if (heatmapVisible) {
          setTimeout(() => renderHeatmapOnPage(), 50);
        }
        if (isHudOpen()) renderHud();
      },
      true
    );

    // Keyboard shortcut Ctrl + Shift + M toggles Moderator HUD
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'm') {
        e.preventDefault();
        setHudOpen(!isHudOpen());
      }
    });

    if (isHudOpen()) {
      renderHud();
    }
  }

  document.addEventListener('DOMContentLoaded', init);

  return {
    loadStore,
    createSession,
    getActiveSession,
    startTask,
    stopTask,
    addManualError,
    setTaskSeq,
    saveEvaluation,
    toggleHeatmapOverlay,
    renderHeatmapOnPage,
    exportJSON,
    exportCSV,
    clearAllData,
    setHudOpen,
  };
})();
