/**
 * engine.js — Core Study Roadmap UI Engine (CLOSED for modification, OPEN via StudyRoadmap)
 * Focused, low-clutter UX with progressive disclosure, accordion sidebar, and week sub-tabs.
 */
(function (global) {
  "use strict";

  const mainEl = () => document.getElementById("app-main");
  const navEl = () => document.getElementById("app-nav");
  const sidebarEl = () => document.getElementById("app-sidebar");
  const toolsMenuEl = () => document.getElementById("tools-menu");

  let currentView = "plugin:painel_semanal"; // plugin:painel_semanal | roadmap | estudos | plugin:resumos_diarios | area | week | flashcards | quizzes | simulados | sources | extend | plugin:<id>
  let estudosSubTab = "resumos"; // resumos | flashcards | quizzes | simulados
  let currentAreaId = "cardiologia";
  let currentWeekNum = 1;
  let weekSubTab = "topics"; // topics | daily | atlas | notes
  let expandedTopics = new Set(); // tracks open accordion topic IDs
  let expandAllTopics = false;
  let openSidebarAreaId = "cardiologia";
  let sidebarCollapsed = false;
  let mobileDrawerOpen = false;
  let quickNavOpen = false;
  let themeMenuOpen = false;
  let maxModalOpen = false;
  let quickNavCategory = "all";
  let navHistoryStack = [];
  let lastNavSnapshotKey = "";
  let isNavigatingBack = false;
  let focusMode = false;
  let verticalLayoutPref = "auto"; // "auto" | "on" | "off"
  let studyWidthPref = "padrao"; // "padrao" | "amplo" | "tela_cheia"
  const FOCUS_STUDY_VIEWS = {
    estudos: true,
    "plugin:resumos_diarios": true,
    "plugin:treino_rapido": true,
    week: true,
    flashcards: true,
    quizzes: true,
    simulados: true,
  };
  const FOCUS_POMODORO_SECONDS = 25 * 60;
  let focusTimerSeconds = FOCUS_POMODORO_SECONDS;
  let focusTimerRunning = false;
  let focusTimerInterval = null;
  let hasBooted = false;
  let resizeTimer = null;
  let roadmapGrouping = "blocks"; // "blocks" | "week_matrix"
  let searchQuery = "";
  let searchTimer = null;
  let notesTimer = null;
  let flushPendingNotes = null;
  let _searchIndex = [];
  let lastFocusedBeforeLightbox = null;
  let lastFocusedBeforeMax = null;

  function syncThemeMenuUI(activeTheme) {
    const safe = activeTheme === "light" || activeTheme === "ocean" ? activeTheme : "dark";
    const menu = document.getElementById("theme-menu");
    if (!menu || typeof menu.querySelectorAll !== "function") return;
    menu.querySelectorAll("[data-pick-theme]").forEach((btn) => {
      const isAct = btn.getAttribute("data-pick-theme") === safe;
      btn.classList.toggle("is-active", isAct);
      btn.setAttribute("aria-checked", isAct ? "true" : "false");
    });
  }

  function closeMaximizeModal() {
    const modal = document.getElementById("content-max-modal");
    const body = document.getElementById("content-max-body");
    maxModalOpen = false;
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (body) body.innerHTML = "";
    const prev = lastFocusedBeforeMax;
    lastFocusedBeforeMax = null;
    if (prev && typeof prev.focus === "function" && prev.isConnected !== false) {
      try {
        prev.focus();
      } catch (_e) {}
    }
  }

  function openMaximizeModal(title, sourceElOrHtml) {
    const modal = document.getElementById("content-max-modal");
    const titleEl = document.getElementById("content-max-title");
    const body = document.getElementById("content-max-body");
    if (!modal || !body) return;
    lastFocusedBeforeMax = document.activeElement || null;
    if (titleEl) titleEl.textContent = title ? String(title) : "Visualização Maximizada";
    body.innerHTML = "";
    if (typeof sourceElOrHtml === "string") {
      body.innerHTML = sourceElOrHtml;
    } else if (sourceElOrHtml && typeof sourceElOrHtml.cloneNode === "function") {
      const clone = sourceElOrHtml.cloneNode(true);
      clone.removeAttribute("id");
      clone.removeAttribute("hidden");
      if (clone.classList) clone.classList.remove("is-collapsed");
      clone.querySelectorAll("[data-maximize-el], [data-maximize-card], [data-toggle-collapse], [data-resumo-vis-hide], [data-resumo-card-collapse]").forEach((b) => {
        b.remove();
      });
      clone.querySelectorAll("[id]").forEach((el) => {
        el.removeAttribute("id");
      });
      body.appendChild(clone);
    }
    maxModalOpen = true;
    modal.hidden = false;
    const closeBtn = document.getElementById("content-max-close");
    if (closeBtn && typeof closeBtn.focus === "function") {
      try {
        closeBtn.focus();
      } catch (_e) {}
    }
  }

  const NAV_SESSION_KEY = "clinmed_nav_session_v1";

  function saveNavSession() {
    try {
      if (!global.localStorage) return;
      const payload = {
        view: currentView,
        estudosSubTab: estudosSubTab,
        areaId: currentAreaId,
        weekNum: currentWeekNum,
        weekSubTab: weekSubTab,
        openSidebarAreaId: openSidebarAreaId,
        updatedAt: Date.now(),
      };
      global.localStorage.setItem(NAV_SESSION_KEY, JSON.stringify(payload));
    } catch (_e) {}
  }

  function isValidRestoredView(view, areaId, weekNum) {
    if (!view || typeof view !== "string") return false;
    if (
      view === "roadmap" ||
      view === "estudos" ||
      view === "flashcards" ||
      view === "quizzes" ||
      view === "simulados" ||
      view === "sources" ||
      view === "extend" ||
      view === "plugin:resumos_diarios"
    ) {
      return true;
    }
    if (view === "area") {
      return global.StudyRoadmap.getAreas().some((a) => a.id === areaId);
    }
    if (view === "week") {
      return !!global.StudyRoadmap.getWeek(areaId, Number(weekNum));
    }
    if (view.indexOf("plugin:") === 0) {
      const pid = view.slice(7);
      return global.StudyRoadmap.getTabPlugins().some((p) => p.id === pid);
    }
    return false;
  }

  function restoreNavSession() {
    try {
      if (!global.localStorage) return null;
      const raw = global.localStorage.getItem(NAV_SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return null;
      const areaId = typeof parsed.areaId === "string" && parsed.areaId ? parsed.areaId : "cardiologia";
      const weekNum = Number(parsed.weekNum) || 1;
      if (!isValidRestoredView(parsed.view, areaId, weekNum)) return null;
      const validEstudosTabs = { resumos: true, flashcards: true, quizzes: true, simulados: true };
      const validWeekSubTabs = { topics: true, daily: true, atlas: true, notes: true };
      return {
        view: parsed.view,
        estudosSubTab: validEstudosTabs[parsed.estudosSubTab] ? parsed.estudosSubTab : "resumos",
        areaId: areaId,
        weekNum: weekNum,
        weekSubTab: validWeekSubTabs[parsed.weekSubTab] ? parsed.weekSubTab : "topics",
        openSidebarAreaId:
          typeof parsed.openSidebarAreaId === "string" && parsed.openSidebarAreaId ? parsed.openSidebarAreaId : areaId,
      };
    } catch (_e) {
      return null;
    }
  }

  function announceStatus(msg) {
    const el = document.getElementById("app-live-status");
    if (!el) return;
    el.textContent = "";
    setTimeout(function () {
      el.textContent = String(msg || "");
    }, 20);
  }

  function closeLightbox() {
    const lb = document.getElementById("img-lightbox");
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    const prev = lastFocusedBeforeLightbox;
    lastFocusedBeforeLightbox = null;
    if (prev && typeof prev.focus === "function" && prev.isConnected !== false) {
      try {
        prev.focus();
      } catch (_e) {}
    }
  }

  function closeMobileDrawer(returnFocus) {
    mobileDrawerOpen = false;
    renderSidebar();
    if (returnFocus) {
      const sbToggle = document.getElementById("sidebar-toggle");
      if (sbToggle && typeof sbToggle.focus === "function") {
        try {
          sbToggle.focus();
        } catch (_e) {}
      }
    }
  }

  function isFocusStudyView(view) {
    return !!FOCUS_STUDY_VIEWS[view];
  }

  function formatFocusTimer(sec) {
    const sTotal = Math.max(0, Math.floor(sec || 0));
    const mm = Math.floor(sTotal / 60);
    const ss = sTotal % 60;
    return (mm < 10 ? "0" + mm : String(mm)) + ":" + (ss < 10 ? "0" + ss : String(ss));
  }

  function syncFocusTimerUi() {
    if (typeof document === "undefined") return;
    const wrap = document.getElementById("focus-timer-wrap");
    const btn = document.getElementById("focus-timer-btn");
    const resetBtn = document.getElementById("focus-timer-reset");
    if (wrap) wrap.hidden = !focusMode;
    if (btn) {
      btn.classList.toggle("is-running", focusTimerRunning);
      if (focusTimerRunning) {
        btn.textContent = "⏸ " + formatFocusTimer(focusTimerSeconds);
      } else if (focusTimerSeconds <= 0) {
        btn.textContent = "✓ 00:00";
      } else {
        btn.textContent = "⏱ " + formatFocusTimer(focusTimerSeconds);
      }
    }
    if (resetBtn) {
      resetBtn.hidden = focusTimerSeconds === FOCUS_POMODORO_SECONDS && !focusTimerRunning;
    }
  }

  function stopFocusTimer(reset) {
    if (focusTimerInterval) {
      clearInterval(focusTimerInterval);
      focusTimerInterval = null;
    }
    focusTimerRunning = false;
    if (reset) {
      focusTimerSeconds = FOCUS_POMODORO_SECONDS;
    }
    syncFocusTimerUi();
  }

  function toggleFocusTimer() {
    if (focusTimerRunning) {
      stopFocusTimer(false);
      announceStatus("Cronômetro de foco pausado.");
      return;
    }
    if (focusTimerSeconds <= 0) {
      focusTimerSeconds = FOCUS_POMODORO_SECONDS;
    }
    focusTimerRunning = true;
    syncFocusTimerUi();
    announceStatus("Sessão de foco iniciada (" + formatFocusTimer(focusTimerSeconds) + ").");
    focusTimerInterval = setInterval(function () {
      focusTimerSeconds -= 1;
      if (focusTimerSeconds <= 0) {
        focusTimerSeconds = 0;
        stopFocusTimer(false);
        announceStatus("Sessão de foco de 25 minutos concluída! Faça uma pausa breve.");
      } else {
        syncFocusTimerUi();
      }
    }, 1000);
  }

  function syncFocusStrip() {
    if (typeof document === "undefined") return;
    const strip = document.getElementById("focus-study-strip");
    if (!strip) return;
    strip.hidden = !focusMode;
    const stripTarget =
      currentView === "week" || (currentView === "estudos" && estudosSubTab === "resumos")
        ? "plugin:resumos_diarios"
        : currentView === "estudos"
          ? estudosSubTab
          : currentView;
    const btns = strip.querySelectorAll("[data-focus-view]");
    if (btns && typeof btns.length === "number") {
      for (let i = 0; i < btns.length; i++) {
        const b = btns[i];
        const v = b.getAttribute("data-focus-view");
        const active = v === stripTarget;
        if (b.classList) b.classList.toggle("is-active", active);
        if (active) b.setAttribute("aria-current", "page");
        else if (typeof b.removeAttribute === "function") b.removeAttribute("aria-current");
      }
    }
  }

  function updateFocusReadProgress() {
    if (typeof document === "undefined") return;
    const bar = document.getElementById("focus-read-progress");
    if (!bar || !bar.style) return;
    if (!focusMode) {
      bar.style.width = "0%";
      return;
    }
    const docEl = document.documentElement;
    const scrollTop = (typeof window !== "undefined" ? (window.pageYOffset || window.scrollY || 0) : 0) || (docEl && docEl.scrollTop) || 0;
    const scrollH = (docEl && docEl.scrollHeight) || 0;
    const clientH = (typeof window !== "undefined" ? window.innerHeight : 0) || (docEl && docEl.clientHeight) || 0;
    const maxScroll = scrollH - clientH;
    const pct = maxScroll > 20 ? Math.min(100, Math.max(0, Math.round((scrollTop / maxScroll) * 100))) : 0;
    bar.style.width = pct + "%";
  }

  function applyFocusMode(enabled, opts) {
    focusMode = !!enabled;
    const options = opts && typeof opts === "object" ? opts : {};
    if (typeof document !== "undefined") {
      if (document.body && document.body.classList) {
        document.body.classList.toggle("is-focus-mode", focusMode);
      }
      const cb = document.getElementById("focus-mode-cb");
      if (cb) {
        cb.checked = focusMode;
        const lbl = typeof cb.closest === "function" ? cb.closest(".focus-mode-toggle") : null;
        if (lbl) {
          if (lbl.classList) lbl.classList.toggle("is-active", focusMode);
          lbl.setAttribute("title", focusMode ? "Modo Foco ativo (Esc ou Alt+F para sair)" : "Alternar Modo Foco (Alt+F · Esc para sair)");
        }
      }
      const toolsMenu = document.getElementById("tools-menu");
      const toolsToggle = document.getElementById("tools-toggle");
      if (focusMode && toolsMenu && !toolsMenu.hidden) {
        toolsMenu.hidden = true;
        if (toolsToggle) toolsToggle.setAttribute("aria-expanded", "false");
      }
    }
    if (focusMode && isMobileViewport() && mobileDrawerOpen) {
      mobileDrawerOpen = false;
      renderSidebar();
    }
    let routed = false;
    if (focusMode && options.autoRoute !== false && !isFocusStudyView(currentView)) {
      estudosSubTab = "resumos";
      currentView = "estudos";
      routed = true;
    }
    if (!focusMode && focusTimerRunning) {
      stopFocusTimer(false);
    }
    syncFocusStrip();
    syncFocusTimerUi();
    updateFocusReadProgress();
    syncTopbarHeightVar();
    if (routed && hasBooted) {
      renderAll();
      if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
        try {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } catch (_e) {
          window.scrollTo(0, 0);
        }
      }
    }
  }

  const isAppleOS = typeof navigator !== "undefined" && /(Mac|iPhone|iPad|iPod)/i.test(navigator.platform || navigator.userAgent || "");
  const isMacOS = typeof navigator !== "undefined" && /Mac/i.test(navigator.platform || navigator.userAgent || "") && !/(iPhone|iPad|iPod)/i.test(navigator.userAgent || "");
  const isSafariBrowser = typeof navigator !== "undefined" && /Safari/i.test(navigator.userAgent || "") && !/(Chrome|Chromium|CriOS|Edg|OPR|Firefox|FxiOS|Brave|Vivaldi)/i.test(navigator.userAgent || "");

  function isSafariMac() {
    return !!(isMacOS && isSafariBrowser);
  }

  function applyAppleMacSafariHints() {
    if (typeof document === "undefined") return;
    if (isMacOS && document.documentElement && document.documentElement.classList) {
      document.documentElement.classList.add("is-macos");
    }
    if (isSafariMac() && document.body && document.body.classList) {
      document.body.classList.add("is-safari-mac");
    }
    if (!isMacOS) return;
    const qnBtn = document.getElementById("quick-nav-open");
    if (qnBtn) qnBtn.setAttribute("title", "Busca e salto rápido (⌘K ou /)");
    const vBtn = document.getElementById("vertical-layout-toggle");
    if (vBtn) vBtn.setAttribute("title", "Alternar layout para tela vertical (⌥V)");
    const fCb = document.getElementById("focus-mode-cb");
    const fLbl = fCb && typeof fCb.closest === "function" ? fCb.closest(".focus-mode-toggle") : null;
    if (fLbl) fLbl.setAttribute("title", "Alternar Modo Foco (⌥F · Esc para sair)");
  }

  function isPortraitViewport() {
    return typeof window !== "undefined" && window.innerHeight > 0 && window.innerWidth > 0 && window.innerHeight > window.innerWidth * 1.05;
  }

  function isVerticalLayout() {
    return !!(document.body && document.body.classList && document.body.classList.contains("is-vertical-layout"));
  }

  function syncTopbarHeightVar() {
    try {
      if (typeof document === "undefined" || !document.documentElement || !document.documentElement.style || typeof document.documentElement.style.setProperty !== "function") return;
      const tb = typeof document.querySelector === "function" ? document.querySelector(".topbar") : null;
      if (!tb || typeof tb.getBoundingClientRect !== "function") return;
      const rect = tb.getBoundingClientRect();
      if (rect && rect.height > 20) {
        document.documentElement.style.setProperty("--topbar-h", Math.round(rect.height) + "px");
      }
    } catch (_e) {}
  }

  function applyVerticalLayout(pref) {
    if (pref === "auto" || pref === "on" || pref === "off") {
      verticalLayoutPref = pref;
    }
    const active = verticalLayoutPref === "on" ? true : (verticalLayoutPref === "off" ? false : isPortraitViewport());
    if (document.body && document.body.classList) {
      document.body.classList.toggle("is-vertical-layout", active);
    }
    const btn = document.getElementById("vertical-layout-toggle");
    if (btn) {
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      const lbl = typeof btn.querySelector === "function" ? btn.querySelector(".topbar-btn-label") : null;
      if (lbl) {
        lbl.textContent = verticalLayoutPref === "on" ? "Vertical ✓" : "Vertical";
      } else {
        btn.textContent = verticalLayoutPref === "on" ? "▯ Vertical ✓" : "▯ Vertical";
      }
    }
    syncTopbarHeightVar();
    return active;
  }

  function setVerticalLayout(mode) {
    const safeMode = mode === "on" || mode === "off" ? mode : "auto";
    global.StudyState.setPreference("verticalLayout", safeMode);
    const active = applyVerticalLayout(safeMode);
    renderSidebar();
    return active;
  }

  function normalizeStudyWidth(val) {
    return val === "amplo" || val === "tela_cheia" ? val : "padrao";
  }

  function getStudyWidth() {
    return studyWidthPref;
  }

  function syncResumosWidthUi(mode) {
    const mapped = mode === "tela_cheia" ? "full" : (mode === "amplo" ? "amplo" : "confortavel");
    try {
      if (global.localStorage) {
        const raw = global.localStorage.getItem("clinmed_resumos_ui_v1");
        const prev = raw ? JSON.parse(raw) : {};
        prev.wd = mapped;
        global.localStorage.setItem("clinmed_resumos_ui_v1", JSON.stringify(prev));
      }
    } catch (_e) {}
    if (typeof document === "undefined") return;
    const pages = document.querySelectorAll(".resumo-page");
    for (let i = 0; i < pages.length; i++) {
      const pg = pages[i];
      if (!pg || !pg.classList) continue;
      pg.classList.remove("is-wd-compacto", "is-wd-confortavel", "is-wd-amplo", "is-wd-full");
      pg.classList.add("is-wd-" + mapped);
    }
    const readBtns = document.querySelectorAll("[data-read-wd]");
    for (let i = 0; i < readBtns.length; i++) {
      const b = readBtns[i];
      const act = b.getAttribute("data-read-wd") === mapped;
      if (b.classList) b.classList.toggle("is-active", act);
      b.setAttribute("aria-pressed", act ? "true" : "false");
    }
    const cycLbl = mode === "tela_cheia" ? "↔ Tela Cheia" : (mode === "amplo" ? "↔ Amplo" : "↔ Padrão");
    const cycBtns = document.querySelectorAll("[data-resumo-width-cycle]");
    for (let i = 0; i < cycBtns.length; i++) {
      cycBtns[i].textContent = cycLbl;
    }
  }

  function applyStudyWidth(pref, opts) {
    studyWidthPref = normalizeStudyWidth(pref);
    const options = opts && typeof opts === "object" ? opts : {};
    if (typeof document !== "undefined") {
      if (document.body && document.body.classList) {
        document.body.classList.toggle("is-study-w-amplo", studyWidthPref === "amplo");
        document.body.classList.toggle("is-study-w-full", studyWidthPref === "tela_cheia");
      }
      const ctrlBtns = document.querySelectorAll("[data-study-width]");
      for (let i = 0; i < ctrlBtns.length; i++) {
        const b = ctrlBtns[i];
        const act = b.getAttribute("data-study-width") === studyWidthPref;
        if (b.classList) b.classList.toggle("is-active", act);
        b.setAttribute("aria-pressed", act ? "true" : "false");
      }
    }
    if (options.syncResumo) {
      syncResumosWidthUi(studyWidthPref);
    }
    return studyWidthPref;
  }

  function setStudyWidth(mode, opts) {
    const safeMode = normalizeStudyWidth(mode);
    global.StudyState.setPreference("studyWidth", safeMode);
    return applyStudyWidth(safeMode, opts);
  }

  function renderStudyWidthControlHtml() {
    const opts = [
      { id: "padrao", label: "Padrão", title: "Largura de leitura padrão" },
      { id: "amplo", label: "Amplo", title: "Expandir largura do texto no desktop" },
      { id: "tela_cheia", label: "Tela Cheia", title: "Usar quase toda a largura da tela no desktop" },
    ];
    return (
      `<div class="study-width-ctrl" role="group" aria-label="Largura do conteúdo na versão web">` +
      `<span class="study-width-lbl">Largura:</span>` +
      opts
        .map(
          (o) =>
            `<button type="button" class="study-width-btn ${studyWidthPref === o.id ? "is-active" : ""}" data-study-width="${o.id}" aria-pressed="${studyWidthPref === o.id ? "true" : "false"}" title="${o.title}">${o.label}</button>`
        )
        .join("") +
      `</div>`
    );
  }

  function bindStudyWidthControls(rootEl) {
    const scope = rootEl || mainEl();
    if (!scope || typeof scope.querySelectorAll !== "function") return;
    const labels = { padrao: "Padrão", amplo: "Amplo", tela_cheia: "Tela Cheia" };
    scope.querySelectorAll("[data-study-width]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = normalizeStudyWidth(btn.getAttribute("data-study-width"));
        setStudyWidth(val, { syncResumo: true });
        announceStatus("Largura de leitura alterada para " + (labels[val] || val) + ".");
      });
    });
  }

  function isMobileViewport() {
    return typeof window !== "undefined" && ((window.innerWidth > 0 && window.innerWidth <= 960) || isVerticalLayout());
  }

  function normalizeText(str) {
    if (global.StudyFormatters && typeof global.StudyFormatters.normalizeText === "function") {
      return global.StudyFormatters.normalizeText(str);
    }
    return String(str == null ? "" : str).toLowerCase();
  }

  function rebuildSearchIndex() {
    _searchIndex = [];
    global.StudyRoadmap.getAllWeeks().forEach(function (w) {
      var pearlsText = (w.clinicalPearls || []).join(" ");
      (w.topics || []).forEach(function (t) {
        var raw = w.title + " " + t.title + " " + (t.summary || "") + " " + (t.bullets || []).join(" ") + " " + pearlsText;
        _searchIndex.push({
          areaId: w.areaId,
          weekNumber: w.weekNumber,
          weekTitle: w.title,
          topic: t,
          haystack: normalizeText(raw),
        });
      });
    });
  }

  function esc(str) {
    if (global.StudyFormatters && typeof global.StudyFormatters.esc === "function") {
      return global.StudyFormatters.esc(str);
    }
    return String(str == null ? "" : str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function formatReferenceHtml(refStr) {
    if (global.StudyFormatters && typeof global.StudyFormatters.formatReferenceHtml === "function") {
      return global.StudyFormatters.formatReferenceHtml(refStr);
    }
    return esc(refStr);
  }

  function on(el, ev, fn) {
    if (el) el.addEventListener(ev, fn);
  }

  function cleanupQuizSession() {
    if (global.QuizEngine && typeof global.QuizEngine.cleanupActiveSession === "function") {
      global.QuizEngine.cleanupActiveSession();
    }
  }

  function flattenDailyTasks(plan) {
    return (plan || []).reduce(function (acc, d) {
      return acc.concat(d && Array.isArray(d.tasks) ? d.tasks : []);
    }, []);
  }

  function readFileAsText(file, callback) {
    if (typeof FileReader !== "undefined") {
      var reader = new FileReader();
      reader.onload = function (ev) {
        callback(ev.target.result);
      };
      reader.readAsText(file, "utf-8");
    } else if (file && typeof file.text === "function") {
      file.text().then(callback);
    }
  }

  function calcAreaProgress(areaId) {
    const weeks = global.StudyRoadmap.getWeeksForArea(areaId);
    let totalTopics = 0;
    let doneTopics = 0;
    weeks.forEach((w) => {
      (w.topics || []).forEach((t) => {
        totalTopics++;
        if (global.StudyState.isTopicDone(t.id)) doneTopics++;
      });
    });
    const pct = totalTopics ? Math.round((doneTopics / totalTopics) * 100) : 0;
    return { totalTopics, doneTopics, pct };
  }

  function calcGlobalProgress() {
    const areas = global.StudyRoadmap.getAreas();
    let total = 0;
    let done = 0;
    areas.forEach((a) => {
      const p = calcAreaProgress(a.id);
      total += p.totalTopics;
      done += p.doneTopics;
    });
    return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function openWeek(areaId, weekNum) {
    cleanupQuizSession();
    if (isMobileViewport()) {
      mobileDrawerOpen = false;
    }
    currentAreaId = areaId;
    openSidebarAreaId = areaId;
    currentWeekNum = Number(weekNum);
    currentView = "week";
    weekSubTab = "topics";
    expandAllTopics = false;
    expandedTopics.clear();
    const wk = global.StudyRoadmap.getWeek(areaId, currentWeekNum);
    if (wk && wk.topics && wk.topics[0]) {
      expandedTopics.add(wk.topics[0].id);
    }
    renderAll();
    if (typeof window.scrollTo === "function") {
      try {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (_e) {
        window.scrollTo(0, 0);
      }
    }
  }

  function getDefaultLandingView() {
    const plugins = global.StudyRoadmap.getTabPlugins();
    if (plugins.some((p) => p.id === "painel_semanal")) return "plugin:painel_semanal";
    if (plugins.some((p) => p.id === "resumos_diarios")) return "plugin:resumos_diarios";
    return "roadmap";
  }

  function openResumos(weekNum, dayId, areaFilter) {
    cleanupQuizSession();
    if (isMobileViewport()) mobileDrawerOpen = false;
    try {
      const raw = global.localStorage && global.localStorage.getItem("clinmed_resumos_ui_v1");
      const prev = raw ? JSON.parse(raw) : {};
      const next = {
        w: weekNum ? Number(weekNum) : (prev.w || 1),
        d: dayId || prev.d || "d1",
        f: areaFilter || "all",
        dp: prev.dp === "rapido" ? "rapido" : "completo",
      };
      if (global.localStorage) {
        global.localStorage.setItem("clinmed_resumos_ui_v1", JSON.stringify(next));
      }
    } catch (_e) {}
    estudosSubTab = "resumos";
    currentView = "estudos";
    hasBooted = true;
    renderAll();
    updateFocusReadProgress();
    syncTopbarHeightVar();
    if (typeof setTimeout === "function") {
      setTimeout(syncTopbarHeightVar, 60);
    }
  }

  function openFlashcards(areaId, weekNum, dayId) {
    if (typeof flushPendingNotes === "function") {
      flushPendingNotes();
      flushPendingNotes = null;
    }
    cleanupQuizSession();
    if (isMobileViewport()) mobileDrawerOpen = false;
    estudosSubTab = "flashcards";
    currentView = "flashcards";
    hasBooted = true;
    renderNav();
    renderSidebar();
    renderEstudosHub("flashcards", { areaId: areaId || "", weekNum: weekNum || "", dayId: dayId || "" });
    updateFocusReadProgress();
    saveNavSession();
  }

  function openSimulados() {
    cleanupQuizSession();
    if (isMobileViewport()) mobileDrawerOpen = false;
    estudosSubTab = "simulados";
    currentView = "simulados";
    hasBooted = true;
    renderAll();
    updateFocusReadProgress();
    syncTopbarHeightVar();
    if (typeof setTimeout === "function") {
      setTimeout(syncTopbarHeightVar, 60);
    }
  }

  function openEstudos(subTab, opts) {
    cleanupQuizSession();
    if (isMobileViewport()) mobileDrawerOpen = false;
    estudosSubTab = subTab || "resumos";
    currentView = "estudos";
    hasBooted = true;
    renderNav();
    renderSidebar();
    renderEstudosHub(estudosSubTab, opts || {});
    updateFocusReadProgress();
    saveNavSession();
  }

  function openQuickStudy(subTab) {
    cleanupQuizSession();
    if (isMobileViewport()) mobileDrawerOpen = false;
    try {
      if (subTab && global.localStorage) {
        const raw = global.localStorage.getItem("clinmed_treino_rapido_v1");
        const prev = raw ? JSON.parse(raw) : {};
        prev.tab = subTab;
        global.localStorage.setItem("clinmed_treino_rapido_v1", JSON.stringify(prev));
      }
    } catch (_e) {}
    currentView = "plugin:treino_rapido";
    hasBooted = true;
    renderAll();
    updateFocusReadProgress();
    syncTopbarHeightVar();
    if (typeof setTimeout === "function") {
      setTimeout(syncTopbarHeightVar, 60);
    }
  }

  function isEstudosActiveView(view) {
    return (
      view === "estudos" ||
      view === "plugin:resumos_diarios" ||
      view === "flashcards" ||
      view === "quizzes" ||
      view === "simulados"
    );
  }

  function getOrderedTopTabs() {
    const plugins = global.StudyRoadmap.getTabPlugins();
    const byId = {};
    plugins.forEach((p) => {
      if (p && p.id) byId[p.id] = p;
    });
    const tabs = [];
    if (byId.painel_semanal) tabs.push({ id: "plugin:painel_semanal", label: byId.painel_semanal.label });
    tabs.push({ id: "roadmap", label: "Roadmap" });
    tabs.push({ id: "estudos", label: "Estudos" });
    if (byId.treino_rapido) tabs.push({ id: "plugin:treino_rapido", label: byId.treino_rapido.label });
    if (byId.observatorio_residencia) tabs.push({ id: "plugin:observatorio_residencia", label: byId.observatorio_residencia.label });

    const handled = {
      painel_semanal: true,
      resumos_diarios: true,
      treino_rapido: true,
      observatorio_residencia: true,
    };
    plugins
      .filter((p) => p.primary === true && p.embeddedInHub !== true && !handled[p.id])
      .sort((a, b) => (a.order || 50) - (b.order || 50))
      .forEach((p) => {
        tabs.push({ id: `plugin:${p.id}`, label: p.label });
      });
    return { tabs, plugins };
  }

  /* ======================= TOPBAR NAV & TOOLS DROPDOWN ======================= */
  function renderNav() {
    const { tabs: primaryTabs, plugins } = getOrderedTopTabs();
    const secondaryPlugins = plugins.filter((p) => p.primary !== true && p.embeddedInHub !== true);

    navEl().innerHTML = primaryTabs
      .map((t) => {
        const active =
          currentView === t.id ||
          (t.id === "roadmap" && (currentView === "area" || currentView === "week")) ||
          (t.id === "estudos" && isEstudosActiveView(currentView));
        return `<button type="button" class="nav-tab ${active ? "is-active" : ""}" data-nav="${esc(t.id)}"${active ? ' aria-current="page"' : ""}>${esc(t.label)}</button>`;
      })
      .join("");

    navEl().querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (isMobileViewport()) mobileDrawerOpen = false;
        currentView = btn.dataset.nav;
        renderAll();
      });
    });

    // Secondary tools & OCP plugins go cleanly into the "Ferramentas" dropdown
    const toolItems = [
      ...secondaryPlugins.map((p) => ({ id: `plugin:${p.id}`, label: p.label })),
      { id: "sources", label: "Fontes & Extrações" },
      { id: "extend", label: "+ Expandir Roadmap (OCP)" },
    ];

    const menu = toolsMenuEl();
    if (menu) {
      menu.innerHTML = toolItems
        .map(
          (item) =>
            `<button type="button" role="menuitem" class="dropdown-item ${currentView === item.id ? "is-active" : ""}" data-tool-nav="${esc(item.id)}"${currentView === item.id ? ' aria-current="page"' : ""}>${esc(item.label)}</button>`
        )
        .join("");

      menu.querySelectorAll("[data-tool-nav]").forEach((btn) => {
        btn.addEventListener("click", () => {
          currentView = btn.dataset.toolNav;
          menu.hidden = true;
          const toggle = document.getElementById("tools-toggle");
          if (toggle) toggle.setAttribute("aria-expanded", "false");
          renderAll();
        });
      });
    }
    syncFocusStrip();
    syncMobileBottomNav();
  }

  function syncMobileBottomNav() {
    const mnav = document.getElementById("mobile-bottom-nav");
    if (!mnav) return;
    mnav.querySelectorAll("[data-mnav]").forEach((btn) => {
      const target = btn.dataset.mnav;
      const isAct =
        currentView === target ||
        (target === "estudos" && isEstudosActiveView(currentView));
      btn.classList.toggle("is-active", isAct);
      if (isAct) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
  }

  let quickNavItemsCache = [];
  let quickNavActiveIdx = 0;

  function getNavSnapshot() {
    return {
      view: currentView,
      estudosSubTab: estudosSubTab,
      areaId: currentAreaId,
      weekNum: currentWeekNum,
      weekSubTab: weekSubTab,
    };
  }

  function snapshotKey(sn) {
    return [sn.view, sn.estudosSubTab, sn.areaId, sn.weekNum, sn.weekSubTab].join("|");
  }

  function recordNavHistory() {
    if (!hasBooted || isNavigatingBack) return;
    const cur = getNavSnapshot();
    const key = snapshotKey(cur);
    if (lastNavSnapshotKey && lastNavSnapshotKey !== key) {
      const prevParts = lastNavSnapshotKey.split("|");
      navHistoryStack.push({
        view: prevParts[0],
        estudosSubTab: prevParts[1],
        areaId: prevParts[2],
        weekNum: Number(prevParts[3]) || 1,
        weekSubTab: prevParts[4] || "topics",
      });
      if (navHistoryStack.length > 20) navHistoryStack.shift();
    }
    lastNavSnapshotKey = key;
  }

  function goBack() {
    if (!navHistoryStack.length) {
      currentView = getDefaultLandingView();
      renderAll();
      return;
    }
    const prev = navHistoryStack.pop();
    isNavigatingBack = true;
    currentView = prev.view;
    estudosSubTab = prev.estudosSubTab;
    currentAreaId = prev.areaId;
    currentWeekNum = prev.weekNum;
    weekSubTab = prev.weekSubTab;
    lastNavSnapshotKey = snapshotKey(prev);
    renderAll();
    isNavigatingBack = false;
  }

  function renderBreadcrumbBar() {
    const bar = document.getElementById("nav-breadcrumb-bar");
    if (!bar) return;
    const isRootHome = currentView === "plugin:painel_semanal" && !navHistoryStack.length;
    if (focusMode || isRootHome) {
      bar.hidden = true;
      bar.innerHTML = "";
      return;
    }
    const crumbs = [{ label: "Início", action: "home" }];
    if (currentView === "roadmap") {
      crumbs.push({ label: "Roadmap" });
    } else if (currentView === "area") {
      const a = global.StudyRoadmap.getArea(currentAreaId);
      crumbs.push({ label: "Roadmap", action: "roadmap" });
      crumbs.push({ label: a ? a.name : currentAreaId });
    } else if (currentView === "week") {
      const a = global.StudyRoadmap.getArea(currentAreaId);
      crumbs.push({ label: "Roadmap", action: "roadmap" });
      crumbs.push({ label: a ? a.name : currentAreaId, action: "area" });
      crumbs.push({ label: "Semana " + currentWeekNum });
    } else if (currentView === "estudos" || currentView === "plugin:resumos_diarios") {
      crumbs.push({ label: "Estudos" });
      crumbs.push({ label: "Resumos" });
    } else if (currentView === "flashcards") {
      crumbs.push({ label: "Estudos", action: "estudos" });
      crumbs.push({ label: "Flashcards" });
    } else if (currentView === "quizzes") {
      crumbs.push({ label: "Estudos", action: "estudos" });
      crumbs.push({ label: "Quizzes" });
    } else if (currentView === "simulados") {
      crumbs.push({ label: "Estudos", action: "estudos" });
      crumbs.push({ label: "Simulados" });
    } else if (currentView === "plugin:treino_rapido") {
      crumbs.push({ label: "Estudo Rápido" });
    } else if (currentView === "plugin:observatorio_residencia") {
      crumbs.push({ label: "Residência BR" });
    } else if (currentView === "sources") {
      crumbs.push({ label: "Fontes & Extrações" });
    } else if (currentView === "extend") {
      crumbs.push({ label: "Extensões OCP" });
    } else if (currentView.startsWith("plugin:")) {
      const pid = currentView.slice(7);
      const pl = global.StudyRoadmap.getTabPlugins().find((p) => p.id === pid);
      crumbs.push({ label: pl ? pl.label : pid });
    }
    const trailHtml = crumbs
      .map((c, idx) => {
        const sep = idx > 0 ? '<span class="bc-sep" aria-hidden="true">›</span>' : "";
        if (c.action && idx < crumbs.length - 1) {
          return sep + `<button type="button" class="crumb-link" data-bc-action="${esc(c.action)}">${esc(c.label)}</button>`;
        }
        return sep + `<span class="bc-current">${esc(c.label)}</span>`;
      })
      .join("");
    bar.hidden = false;
    bar.innerHTML =
      `<div class="nav-bc-left">` +
      `<button type="button" class="btn btn-ghost btn-sm nav-back-btn" id="nav-back-btn" ${navHistoryStack.length ? "" : "disabled"}>← Voltar</button>` +
      `<div class="nav-bc-trail">${trailHtml}</div>` +
      `</div>` +
      `<div class="nav-bc-right">` +
      `<button type="button" class="btn btn-ghost btn-sm" data-bc-quick="v27">Vagas 2027</button>` +
      `<button type="button" class="btn btn-ghost btn-sm" data-bc-quick="treino">⚡ Rápido</button>` +
      `<button type="button" class="btn btn-ghost btn-sm" data-bc-quick="search">🔍 Ctrl+K</button>` +
      `</div>`;
    on(bar.querySelector("#nav-back-btn"), "click", goBack);
    bar.querySelectorAll("[data-bc-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.bcAction;
        if (act === "home") currentView = "plugin:painel_semanal";
        else if (act === "roadmap") currentView = "roadmap";
        else if (act === "area") currentView = "area";
        else if (act === "estudos") { estudosSubTab = "resumos"; currentView = "estudos"; }
        renderAll();
      });
    });
    bar.querySelectorAll("[data-bc-quick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.bcQuick === "treino") openQuickStudy();
        else if (btn.dataset.bcQuick === "v27") openObsTab("vagas2027");
        else openQuickNav();
      });
    });
  }

  function buildQuickNavItems() {
    const items = [
      { cat: "study", kind: "Aba", title: "Início · Horário Semanal & Projeto 1–12", sub: "Cronograma 08h–20h e diagnóstico", action: () => { currentView = "plugin:painel_semanal"; renderAll(); } },
      { cat: "study", kind: "Aba", title: "Roadmap de Estudos (4 áreas × 4 semanas)", sub: "Visão geral das 16 semanas", action: () => { currentView = "roadmap"; renderAll(); } },
      { cat: "study", kind: "Aba", title: "Estudos · Resumos, Flashcards, Quizzes & Simulados", sub: "Central de estudos integrada", action: () => { openEstudos("resumos"); } },
      { cat: "study", kind: "Aba", title: "Estudo Rápido (Questões & Flashcards inéditos)", sub: "Revisão focada do dia ou da semana", action: () => { openQuickStudy(); } },
      { cat: "study", kind: "Aba", title: "Flashcards SRS", sub: "Revisão espaçada das 4 especialidades", action: () => { openFlashcards("all", 0, ""); } },
      { cat: "study", kind: "Aba", title: "Quizzes Temáticos (400 questões)", sub: "25 questões por semana clínica", action: () => { openEstudos("quizzes"); } },
      { cat: "study", kind: "Aba", title: "Simulados Residência BR (2020–2026)", sub: "407 questões validadas + log de anuladas", action: () => { openSimulados(); } },
      { cat: "geo", kind: "Residência", title: "Observatório de Residência Médica (Panorama)", sub: "Tabelas, gráficos e radar semanal", action: () => { openObsTab("panorama"); } },
      { cat: "geo", kind: "Residência", title: "Banco de Vagas & Editais 2027 (6 Unif. + 27 UFs)", sub: "Comparativo 2020–2027, 43 portais oficiais e calculadora c/v", action: () => { openObsTab("vagas2027"); } },
      { cat: "spec", kind: "Residência", title: "Neurocirurgia Pública 2027 (Planilha & c/v)", sub: "26 programas públicos mapeados com exportação CSV", action: () => { openObsTab("vagas2027", { v27spec: "Neurocirurgia", v27nat: "publica", v27reg: "all", v27uf: "all", v27q: "" }); } },
      { cat: "geo", kind: "Residência", title: "Mapa Interativo BR (Editais & Busca por Área)", sub: "208 locais em 27 UFs com zoom e vagas", action: () => { openObsTab("mapa"); } },
      { cat: "geo", kind: "Residência", title: "Mapa 27 UFs & Demografia CFM 2026", sub: "Processos, bancas e estatísticas por estado", action: () => { openObsTab("estados"); } },
      { cat: "spec", kind: "Residência", title: "Perfis por Área (63 · Especialidades & R+)", sub: "CFM 2026, gráficos macrorregionais e proporção", action: () => { openObsTab("especialidades"); } },
      { cat: "study", kind: "Ação", title: "Abrir Simulado 120Q (Domingo)", sub: "Sessão completa misturando as 4 áreas", action: () => { currentView = "simulados"; renderNav(); renderSidebar(); global.QuizEngine.launchSunday120Simulado(mainEl(), () => { currentView = "plugin:painel_semanal"; renderAll(); }); } },
      { cat: "study", kind: "Ação", title: "Alternar Modo Foco", sub: "Interface sem distrações + cronômetro Pomodoro", action: () => { applyFocusMode(!focusMode, { autoRoute: true }); global.StudyState.setPreference("focusMode", focusMode); announceStatus(focusMode ? "Modo Foco ativado." : "Modo Foco desativado."); } },
      { cat: "study", kind: "Ação", title: "Alternar Tema Claro / Escuro", sub: "Trocar paleta visual", action: () => { const cur = document.documentElement.getAttribute("data-theme") || "dark"; global.StudyState.setTheme(cur === "dark" ? "light" : "dark"); } },
      { cat: "study", kind: "Ferramenta", title: "Fontes & Extrações", sub: "Diretrizes, livros e bases oficiais", action: () => { currentView = "sources"; renderAll(); } },
    ];

    const areas = global.StudyRoadmap.getAreas ? global.StudyRoadmap.getAreas() : [];
    for (let ai = 0; ai < areas.length; ai++) {
      const a = areas[ai];
      if (!a || !Array.isArray(a.weeks)) continue;
      items.push({
        cat: "study",
        kind: "Área",
        title: a.name,
        sub: a.description || "Visão geral da especialidade",
        action: () => { currentAreaId = a.id; currentView = "area"; renderAll(); },
      });
      for (let wi = 0; wi < a.weeks.length; wi++) {
        const w = a.weeks[wi];
        if (!w) continue;
        items.push({
          cat: "study",
          kind: "Semana",
          title: `${a.name} · S${w.weekNumber} — ${w.title}`,
          sub: (w.topics ? w.topics.length : 0) + " tópicos + resumo + questões",
          action: () => { openWeek(a.id, w.weekNumber); },
        });
        const tps = Array.isArray(w.topics) ? w.topics : [];
        for (let ti = 0; ti < tps.length; ti++) {
          const tp = tps[ti];
          if (!tp || !tp.title) continue;
          items.push({
            cat: "study",
            kind: "Tópico",
            title: tp.title,
            sub: `${a.name} · S${w.weekNumber} — ${w.title}`,
            action: () => {
              expandedTopics.add(tp.id);
              weekSubTab = "topics";
              openWeek(a.id, w.weekNumber);
            },
          });
        }
      }
    }

    const obs = global.StudyRoadmap.getResidencyObservatory ? global.StudyRoadmap.getResidencyObservatory() : null;
    if (obs && Array.isArray(obs.specialtyProfilesCatalog)) {
      for (let si = 0; si < obs.specialtyProfilesCatalog.length; si++) {
        const sp = obs.specialtyProfilesCatalog[si];
        if (!sp) continue;
        items.push({
          cat: "spec",
          kind: "Especialidade",
          title: sp.name,
          sub: `${sp.categoryLabel} · ${sp.duration} (Perfil + Vagas no Mapa)`,
          action: () => {
            openObsTab("especialidades", { spid: sp.id, spcat: "all" });
          },
        });
      }
    }
    if (obs && Array.isArray(obs.processes)) {
      for (let pi = 0; pi < obs.processes.length; pi++) {
        const pr = obs.processes[pi];
        if (!pr) continue;
        items.push({
          cat: "geo",
          kind: "Processo",
          title: pr.shortName || pr.name,
          sub: `${pr.name} · ${pr.uf || "BR"} (${pr.bancaAtual || "Edital"})`,
          action: () => {
            openObsTab("mapa", { fuf: pr.uf && pr.uf.length === 2 ? pr.uf : "", fproc: pr.id, fpin: "" });
          },
        });
      }
    }
    if (obs && obs.brazilMap && Array.isArray(obs.brazilMap.states)) {
      for (let ui = 0; ui < obs.brazilMap.states.length; ui++) {
        const st = obs.brazilMap.states[ui];
        if (!st) continue;
        items.push({
          cat: "geo",
          kind: "UF",
          title: `${st.uf} — ${st.name}`,
          sub: `Região ${st.region} · Abrir zoom no Mapa Interativo BR`,
          action: () => {
            openObsTab("mapa", { fuf: st.uf, fpin: "", fproc: "" });
          },
        });
      }
    }
    return items;
  }

  function openObsTab(subTab, extra) {
    try {
      const key = "clinmed_res_obs_ui_v1";
      let cur = {};
      if (global.localStorage) {
        const raw = global.localStorage.getItem(key);
        if (raw) cur = JSON.parse(raw) || {};
        cur.tab = subTab;
        if (extra && typeof extra === "object") {
          Object.keys(extra).forEach((k) => { cur[k] = extra[k]; });
        }
        global.localStorage.setItem(key, JSON.stringify(cur));
      }
    } catch (_e) {}
    openPlugin("observatorio_residencia");
  }

  function normSearchText(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function renderQuickNavResults(query) {
    const box = document.getElementById("quick-nav-results");
    const countEl = document.getElementById("quick-nav-count");
    if (!box) return;
    const q = normSearchText(query).trim();
    const all = buildQuickNavItems().filter((it) => quickNavCategory === "all" || it.cat === quickNavCategory);
    const matched = q
      ? all.filter((it) => normSearchText(it.kind + " " + it.title + " " + it.sub).indexOf(q) !== -1)
      : all;
    quickNavItemsCache = matched.slice(0, q ? 24 : 14);
    quickNavActiveIdx = 0;
    if (countEl) countEl.textContent = `${matched.length} ${matched.length === 1 ? "resultado" : "resultados"}`;
    if (!quickNavItemsCache.length) {
      box.innerHTML = `<div class="muted small-txt" style="padding:18px;text-align:center">Nenhum atalho encontrado para "${esc(query)}".</div>`;
      return;
    }
    box.innerHTML = quickNavItemsCache
      .map(
        (it, idx) =>
          `<button type="button" role="option" class="quick-nav-item ${idx === 0 ? "is-selected" : ""}" data-qn-idx="${idx}" aria-selected="${idx === 0 ? "true" : "false"}">` +
          `<span class="badge">${esc(it.kind)}</span>` +
          `<span class="quick-nav-item-text"><strong>${esc(it.title)}</strong><span class="small-txt muted">${esc(it.sub)}</span></span>` +
          `</button>`
      )
      .join("");
    box.querySelectorAll("[data-qn-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.qnIdx);
        const target = quickNavItemsCache[idx];
        closeQuickNav();
        if (target && typeof target.action === "function") target.action();
      });
    });
  }

  function openQuickNav() {
    const modal = document.getElementById("quick-nav-modal");
    const inp = document.getElementById("quick-nav-input");
    if (!modal || !inp) return;
    closeLightbox();
    modal.hidden = false;
    quickNavOpen = true;
    inp.value = "";
    renderQuickNavResults("");
    if (typeof inp.focus === "function") {
      try { inp.focus(); } catch (_e) {}
    }
  }

  function closeQuickNav() {
    const modal = document.getElementById("quick-nav-modal");
    quickNavOpen = false;
    if (!modal || modal.hidden) return;
    modal.hidden = true;
  }

  /* ======================= ACCORDION SIDEBAR ======================= */
  function renderSidebar() {
    const mobile = isMobileViewport();
    const layout = document.getElementById("app-layout");
    const backdrop = document.getElementById("sidebar-backdrop");
    const sbToggle = document.getElementById("sidebar-toggle");
    if (mobile) {
      if (layout) {
        layout.classList.toggle("is-collapsed", !mobileDrawerOpen);
        layout.classList.toggle("is-mobile-open", mobileDrawerOpen);
      }
      if (backdrop) backdrop.hidden = !mobileDrawerOpen;
      if (document.body) document.body.classList.toggle("has-drawer-open", mobileDrawerOpen);
      if (sbToggle) {
        sbToggle.setAttribute("aria-expanded", String(mobileDrawerOpen));
        sbToggle.textContent = mobileDrawerOpen ? "✕" : "☰";
      }
    } else {
      mobileDrawerOpen = false;
      if (layout) {
        layout.classList.toggle("is-collapsed", sidebarCollapsed);
        layout.classList.remove("is-mobile-open");
      }
      if (backdrop) backdrop.hidden = true;
      if (document.body) document.body.classList.remove("has-drawer-open");
      if (sbToggle) {
        sbToggle.setAttribute("aria-expanded", String(!sidebarCollapsed));
        sbToggle.textContent = "☰";
      }
    }

    const mobileNavTabs = getOrderedTopTabs().tabs;

    const blocks = global.StudyRoadmap.getBlocks();
    const areas = global.StudyRoadmap.getAreas();
    const g = calcGlobalProgress();
    const areaMap = new Map(areas.map((a) => [a.id, a]));
    const groupedIds = new Set();
    blocks.forEach((b) => (b.areaIds || []).forEach((id) => groupedIds.add(id)));
    const ungrouped = areas.filter((a) => !groupedIds.has(a.id));

    function areaBlockHtml(area) {
      if (!area) return "";
      const weeks = global.StudyRoadmap.getWeeksForArea(area.id);
      const prog = calcAreaProgress(area.id);
      const isOpen = openSidebarAreaId === area.id;
      return `
        <div class="sb-area ${isOpen ? "is-open" : ""}">
          <button type="button" class="sb-area-btn ${currentAreaId === area.id && (currentView === "area" || currentView === "week") ? "is-active" : ""}" data-toggle-area="${esc(area.id)}" aria-expanded="${isOpen ? "true" : "false"}">
            <span class="dot" style="background:${area.color}"></span>
            <span class="sb-area-name">${esc(area.name)}</span>
            <span class="sb-pct">${prog.pct}%</span>
            <span class="sb-chevron">▸</span>
          </button>
          <div class="sb-weeks">
            ${weeks
              .map((w) => {
                const isCur = currentView === "week" && currentAreaId === area.id && currentWeekNum === w.weekNumber;
                const done = global.StudyState.isWeekDone(w.key);
                return `<button type="button" class="sb-week-btn ${isCur ? "is-active" : ""} ${done ? "is-done" : ""}" data-open-week="${esc(area.id)}::${w.weekNumber}"${isCur ? ' aria-current="page"' : ""}>
                  <span>S${w.weekNumber} · ${esc(w.title)}</span>
                  ${done ? "<span>✓</span>" : ""}
                </button>`;
              })
              .join("")}
          </div>
        </div>
      `;
    }

    sidebarEl().innerHTML = `
      <div class="sb-mobile-head">
        <strong>Menu · Clínica Médica</strong>
        <button type="button" class="icon-btn" id="sidebar-close-mobile" aria-label="Fechar menu">✕</button>
      </div>
      <div class="sb-mobile-nav" role="navigation" aria-label="Navegação mobile">
        ${mobileNavTabs
          .map((t) => {
            const active =
              currentView === t.id ||
              (t.id === "roadmap" && (currentView === "area" || currentView === "week"));
            return `<button type="button" class="sb-mobile-nav-btn ${active ? "is-active" : ""}" data-sb-nav="${esc(t.id)}">${esc(t.label)}</button>`;
          })
          .join("")}
      </div>
      <div class="sb-progress-box">
        <div class="sb-progress-head">
          <span>Progresso Geral</span>
          <strong>${g.done}/${g.total} (${g.pct}%)</strong>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${g.pct}%"></div></div>
      </div>

      ${blocks
        .map(
          (b) => `
          <div class="sb-group">
            <div class="sb-group-title">${esc(b.title)}</div>
            ${(b.areaIds || []).map((id) => areaBlockHtml(areaMap.get(id))).join("")}
          </div>
        `
        )
        .join("")}

      ${
        ungrouped.length
          ? `<div class="sb-group">
               <div class="sb-group-title">Módulos Estendidos</div>
               ${ungrouped.map(areaBlockHtml).join("")}
             </div>`
          : ""
      }
    `;

    const closeMobileBtn = document.getElementById("sidebar-close-mobile");
    if (closeMobileBtn) {
      closeMobileBtn.addEventListener("click", () => closeMobileDrawer(true));
    }

    sidebarEl().querySelectorAll("[data-sb-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mobileDrawerOpen = false;
        currentView = btn.dataset.sbNav;
        renderAll();
      });
    });

    sidebarEl().querySelectorAll("[data-toggle-area]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const aId = btn.dataset.toggleArea;
        openSidebarAreaId = openSidebarAreaId === aId ? null : aId;
        renderSidebar();
      });
    });

    sidebarEl().querySelectorAll("[data-open-week]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [aId, wNum] = btn.dataset.openWeek.split("::");
        openWeek(aId, Number(wNum));
      });
    });
  }

  /* ======================= ROADMAP HOME ======================= */
  function renderRoadmapHome() {
    const blocks = global.StudyRoadmap.getBlocks();
    const areas = global.StudyRoadmap.getAreas();
    const areaMap = new Map(areas.map((a) => [a.id, a]));
    const totalFc = global.StudyRoadmap.getFlashcards().length;
    const totalQ = global.StudyRoadmap.getQuizQuestions().length + global.StudyRoadmap.getExamQuestions().length;
    const g = calcGlobalProgress();
    const hasResumos = global.StudyRoadmap.getTabPlugins().some((p) => p.id === "resumos_diarios");
    const sf = global.StudyFormatters;
    const roadmapChartsHtml =
      sf && typeof sf.buildHorizontalBarChartSvg === "function"
        ? `<div class="res-chart-grid-2" style="margin-bottom:18px">
             ${sf.buildHorizontalBarChartSvg({
               title: "Progresso por Especialidade (% de Tópicos)",
               svgClass: "roadmap-progress-svg",
               ariaLabel: "Progresso percentual de tópicos concluídos por especialidade",
               items: areas.map((a) => {
                 const pr = calcAreaProgress(a.id);
                 return {
                   label: a.name,
                   value: pr.pct,
                   valueLabel: `${pr.pct}% (${pr.done}/${pr.total})`,
                   color: a.color || "var(--primary)",
                 };
               }),
               maxVal: 100,
               labelWidth: 120,
               valueWidth: 96,
               heightPerRow: 26,
             })}
             ${sf.buildDonutChartSvg({
               title: "Composição do Banco de Estudos",
               svgClass: "roadmap-content-mix-svg",
               ariaLabel: "Composição do banco de questões e flashcards",
               segments: [
                 { label: "Quizzes Temáticos", value: global.StudyRoadmap.getQuizQuestions().length, color: "var(--primary)" },
                 { label: "Simulados 2020–2026", value: global.StudyRoadmap.getExamQuestions().length, color: "var(--ok)" },
                 { label: "Flashcards SRS", value: totalFc, color: "var(--warn)" },
                 { label: "Cards Estudo Rápido", value: typeof global.StudyRoadmap.getQuickFlashcards === "function" ? global.StudyRoadmap.getQuickFlashcards().length : 0, color: "#9b87f5" },
               ],
               centerLabel: String(totalQ + totalFc),
               centerSub: "itens",
             })}
           </div>`
        : "";

    mainEl().innerHTML = `
      <div class="home-header">
        <div>
          <h1>Seu Plano de Estudos</h1>
          <p class="muted" style="margin:0">Escolha uma semana para estudar, acompanhe o plano diário ou revise nos simulados.</p>
        </div>
        <div class="home-stats">
          <span class="stat-pill"><strong>${g.done}/${g.total}</strong> tópicos</span>
          <span class="stat-pill"><strong>${totalFc}</strong> flashcards</span>
          <span class="stat-pill"><strong>${totalQ}</strong> questões</span>
        </div>
      </div>

      <div class="toolbar-row">
        <div class="toolbar-left-group">
          <div class="seg-control">
            <button type="button" class="seg-btn ${roadmapGrouping === "blocks" ? "is-active" : ""}" data-grp="blocks">Por Blocos</button>
            <button type="button" class="seg-btn ${roadmapGrouping === "week_matrix" ? "is-active" : ""}" data-grp="week_matrix">Semana 1 → 4</button>
          </div>
          ${hasResumos ? `<button type="button" class="btn btn-ghost btn-sm" id="home-open-resumos">Abrir Resumos (Seg–Sáb)</button>` : ""}
        </div>
        <input type="search" id="global-search" class="input search-input" placeholder="Buscar assunto, fármaco ou diretriz... (${isAppleOS ? "⌘K" : "Ctrl+K"})" value="${esc(searchQuery)}" />
      </div>

      <div id="search-results-slot">${searchQuery.trim() ? renderSearchResults(searchQuery.trim()) : ""}</div>

      ${roadmapChartsHtml}

      ${
        roadmapGrouping === "blocks"
          ? blocks
              .map((b) => {
                const blockAreas = (b.areaIds || []).map((id) => areaMap.get(id)).filter(Boolean);
                return `
                  <section class="block-section">
                    <div class="block-header">
                      <h2>${esc(b.title)}</h2>
                      <span class="muted small-txt">${esc(b.subtitle || "")}</span>
                    </div>
                    <div class="grid-2">
                      ${blockAreas.map((a) => renderAreaCardHtml(a)).join("")}
                    </div>
                  </section>
                `;
              })
              .join("")
          : renderWeekMatrixHtml(areas)
      }
    `;

    mainEl().querySelectorAll("[data-grp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        roadmapGrouping = btn.dataset.grp;
        global.StudyState.setPreference("roadmapGrouping", roadmapGrouping);
        renderRoadmapHome();
      });
    });

    on(mainEl().querySelector("#global-search"), "input", (e) => {
      searchQuery = e.target.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        const slot = mainEl().querySelector("#search-results-slot");
        if (!slot) return;
        const trimmed = searchQuery.trim();
        slot.innerHTML = trimmed ? renderSearchResults(trimmed) : "";
        bindRoadmapCardListeners(slot);
      }, 120);
    });

    on(mainEl().querySelector("#home-open-resumos"), "click", () => {
      currentView = "plugin:resumos_diarios";
      renderAll();
    });

    bindRoadmapCardListeners(mainEl());
  }

  function renderAreaCardHtml(area) {
    const weeks = global.StudyRoadmap.getWeeksForArea(area.id);
    const prog = calcAreaProgress(area.id);
    return `
      <div class="area-card">
        <div class="area-card-head">
          <div class="area-title-wrap">
            <span class="dot" style="background:${area.color};width:10px;height:10px"></span>
            <h3>${esc(area.name)}</h3>
          </div>
          <span class="badge">${prog.pct}%</span>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${prog.pct}%;background:${area.color}"></div></div>
        <div class="week-list">
          ${weeks
            .map((w) => {
              const doneCount = (w.topics || []).filter((t) => global.StudyState.isTopicDone(t.id)).length;
              const tot = (w.topics || []).length;
              const weekDone = global.StudyState.isWeekDone(w.key);
              return `
                <button type="button" class="week-row-btn" data-jump-week="${esc(area.id)}::${w.weekNumber}">
                  <span class="week-row-title">
                    <span class="week-num-chip">S${w.weekNumber}</span>
                    <span class="week-row-name">${esc(w.title)}</span>
                  </span>
                  <span class="badge ${weekDone || (doneCount === tot && tot > 0) ? "badge-ok" : ""}">
                    ${weekDone ? "✓" : `${doneCount}/${tot}`}
                  </span>
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  function renderWeekMatrixHtml(areas) {
    return [1, 2, 3, 4]
      .map(
        (wn) => `
          <section class="block-section">
            <div class="block-header">
              <h2>Semana ${wn}</h2>
            </div>
            <div class="grid-2">
              ${areas
                .map((a) => {
                  const w = global.StudyRoadmap.getWeek(a.id, wn);
                  if (!w) return "";
                  const doneCount = (w.topics || []).filter((t) => global.StudyState.isTopicDone(t.id)).length;
                  const tot = (w.topics || []).length;
                  return `
                    <button type="button" class="week-row-btn" data-jump-week="${esc(a.id)}::${wn}" style="padding:14px 16px;background:var(--surface);border:1px solid var(--border)">
                      <span class="week-row-title">
                        <span class="dot" style="background:${a.color}"></span>
                        <span><strong>${esc(a.shortName || a.name)}</strong> · ${esc(w.title)}</span>
                      </span>
                      <span class="badge ${doneCount === tot && tot > 0 ? "badge-ok" : ""}">${doneCount}/${tot}</span>
                    </button>
                  `;
                })
                .join("")}
            </div>
          </section>
        `
      )
      .join("");
  }

  function renderSearchResults(query) {
    const q = normalizeText(query);
    if (!q) return "";
    if (!_searchIndex.length) rebuildSearchIndex();
    const matches = _searchIndex.filter(function (entry) {
      return entry.haystack.indexOf(q) !== -1;
    });
    return `
      <div class="panel" style="margin-bottom:22px;padding:18px 20px">
        <div class="topics-toolbar" style="margin-bottom:10px">
          <strong>Resultados para "${esc(query)}" (${matches.length})</strong>
        </div>
        ${
          matches.length === 0
            ? `<p class="muted" style="margin:0">Nenhum tópico encontrado.</p>`
            : `<div class="week-list" style="margin-top:0">
                ${matches
                  .slice(0, 10)
                  .map(
                    (m) => `<button type="button" class="week-row-btn" data-jump-week="${esc(m.areaId)}::${m.weekNumber}">
                      <span class="week-row-title">
                        <span class="week-num-chip">${esc(m.areaId.slice(0, 5).toUpperCase())} S${m.weekNumber}</span>
                        <span class="week-row-name">${esc(m.topic.title)}</span>
                      </span>
                      <span class="muted small-txt">${esc(m.weekTitle)}</span>
                    </button>`
                  )
                  .join("")}
              </div>`
        }
      </div>
    `;
  }

  function bindRoadmapCardListeners(root = mainEl()) {
    root.querySelectorAll("[data-jump-week]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [aId, wNum] = btn.dataset.jumpWeek.split("::");
        openWeek(aId, Number(wNum));
      });
    });
  }

  function renderAreaView(areaId) {
    const area = global.StudyRoadmap.getArea(areaId);
    if (!area) return renderRoadmapHome();
    mainEl().innerHTML = `<div class="week-shell">${renderAreaCardHtml(area)}</div>`;
    bindRoadmapCardListeners();
  }

  /* ======================= FOCUSED WEEK WORKSPACE ======================= */
  function renderWeekView(areaId, weekNum) {
    const area = global.StudyRoadmap.getArea(areaId);
    const week = global.StudyRoadmap.getWeek(areaId, weekNum);
    if (!area || !week) return renderRoadmapHome();

    const weeksInArea = global.StudyRoadmap.getWeeksForArea(areaId);
    const weekDone = global.StudyState.isWeekDone(week.key);
    const fcCount = global.StudyRoadmap.getFlashcards(areaId, weekNum).length;
    const qzCount = global.StudyRoadmap.getQuizQuestions(areaId, weekNum).length;
    const doneTopics = (week.topics || []).filter((t) => global.StudyState.isTopicDone(t.id)).length;
    const totalTopics = (week.topics || []).length;
    const dailyPlan = getEffectiveDailyPlan(week);
    const allDayTasks = flattenDailyTasks(dailyPlan);
    const doneDayTasks = allDayTasks.filter((t) => global.StudyState.isDailyTaskDone(t.id)).length;

    const subTabDefs = [
      { id: "topics", label: `Resumo (${doneTopics}/${totalTopics})` },
      { id: "daily", label: "Plano Diário" },
      { id: "atlas", label: `Atlas (${(week.images || []).length})` },
      { id: "notes", label: "Anotações" },
    ];

    mainEl().innerHTML = `
      <div class="week-shell">
        <div class="breadcrumb-bar">
          <div class="breadcrumb">
            <button type="button" class="crumb-link" id="bc-home">Roadmap</button>
            <span>›</span>
            <button type="button" class="crumb-link" id="bc-area" style="color:var(--area-${area.id}, ${area.color})">${esc(area.name)}</button>
            <span>›</span>
            <span>Semana ${week.weekNumber}</span>
          </div>
          <div class="week-stepper">
            <button type="button" class="btn btn-ghost btn-sm" id="wk-prev" ${weekNum <= 1 ? "disabled" : ""}>← Semana ${weekNum - 1}</button>
            <button type="button" class="btn btn-ghost btn-sm" id="wk-next" ${weekNum >= weeksInArea.length ? "disabled" : ""}>Semana ${weekNum + 1} →</button>
          </div>
        </div>

        <div class="panel">
          <div class="week-header">
            <div class="fc-meta" style="margin-bottom:4px">
              <span class="badge" style="background:${area.color}20;color:var(--area-${area.id}, ${area.color});border:1px solid ${area.color}38">${esc(area.name)} • Semana ${week.weekNumber}</span>
              ${weekDone ? `<span class="badge badge-ok">✓ Concluída</span>` : ""}
            </div>
            <h1>${esc(week.title)}</h1>
            <p class="muted" style="margin:0">${esc(week.subtitle || "")}</p>
            <div class="week-actions-bar">
              <button type="button" class="btn btn-primary btn-sm" id="wk-flashcards">Flashcards (${fcCount})</button>
              <button type="button" class="btn btn-primary btn-sm" id="wk-quiz">Quiz (${qzCount})</button>
              <button type="button" class="btn ${weekDone ? "btn-ok" : "btn-ghost"} btn-sm" id="wk-toggle-done">
                ${weekDone ? "✓ Semana Concluída" : "Marcar como Concluída"}
              </button>
              ${renderStudyWidthControlHtml()}
            </div>
          </div>

          <div class="week-area-switcher" role="navigation" aria-label="Trocar área na mesma semana">
            <span class="small-txt muted">Semana ${weekNum} em:</span>
            ${(global.StudyRoadmap.getAreas() || [])
              .map((a) => `<button type="button" class="chip-btn ${a.id === areaId ? "is-active" : ""}" data-wk-switch-area="${esc(a.id)}">${esc(a.name)}</button>`)
              .join("")}
          </div>

          <div class="subtabs">
            ${subTabDefs
              .map(
                (st) =>
                  `<button type="button" class="subtab ${weekSubTab === st.id ? "is-active" : ""}" data-subtab="${st.id}">${esc(st.label)}</button>`
              )
              .join("")}
          </div>

          <div id="week-tab-body">
            ${renderWeekTabBody(week)}
          </div>

          <div class="week-bottom-pager" aria-label="Navegação entre semanas">
            ${weekNum > 1
              ? `<button type="button" class="btn btn-ghost btn-sm" data-wk-pager="${weekNum - 1}">← Semana ${weekNum - 1}</button>`
              : `<button type="button" class="btn btn-ghost btn-sm" data-wk-back-area="1">← Voltar para ${esc(area.name)}</button>`}
            <span class="small-txt muted">${esc(area.name)} · Semana ${weekNum} de 4</span>
            ${weekNum < 4
              ? `<button type="button" class="btn btn-primary btn-sm" data-wk-pager="${weekNum + 1}">Semana ${weekNum + 1} →</button>`
              : `<button type="button" class="btn btn-soft btn-sm" data-wk-back-area="1">Ver todas as semanas →</button>`}
          </div>
        </div>
      </div>
    `;

    // Bind navigation & subtab listeners
    on(mainEl().querySelector("#bc-home"), "click", () => {
      currentView = "roadmap";
      renderAll();
    });
    on(mainEl().querySelector("#bc-area"), "click", () => {
      currentView = "area";
      renderAll();
    });
    on(mainEl().querySelector("#wk-prev"), "click", () => openWeek(areaId, weekNum - 1));
    on(mainEl().querySelector("#wk-next"), "click", () => openWeek(areaId, weekNum + 1));
    mainEl().querySelectorAll("[data-wk-pager]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openWeek(areaId, Number(btn.dataset.wkPager));
        if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
          try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (_e) { window.scrollTo(0, 0); }
        }
      });
    });
    mainEl().querySelectorAll("[data-wk-switch-area]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetArea = btn.dataset.wkSwitchArea;
        if (targetArea && targetArea !== areaId) openWeek(targetArea, weekNum);
      });
    });
    mainEl().querySelectorAll("[data-wk-back-area]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentView = "area";
        renderAll();
      });
    });

    on(mainEl().querySelector("#wk-toggle-done"), "click", () => {
      global.StudyState.toggleWeekDone(week.key);
      renderAll();
    });
    on(mainEl().querySelector("#wk-flashcards"), "click", () => {
      openFlashcards(areaId, weekNum, "");
    });
    on(mainEl().querySelector("#wk-quiz"), "click", () => {
      if (typeof flushPendingNotes === "function") {
        flushPendingNotes();
        flushPendingNotes = null;
      }
      openEstudos("quizzes", { areaId, weekNum });
    });

    mainEl().querySelectorAll("[data-subtab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (typeof flushPendingNotes === "function") flushPendingNotes();
        weekSubTab = btn.dataset.subtab;
        saveNavSession();
        renderWeekView(areaId, weekNum);
      });
    });

    bindStudyWidthControls(mainEl());
    bindWeekBodyListeners(week);
  }

  function getEffectiveDailyPlan(week) {
    if (Array.isArray(week.dailyPlan) && week.dailyPlan.length > 0) {
      return week.dailyPlan;
    }
    const topics = week.topics || [];
    const days = ["Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira"];
    const plan = days.map((dayLabel, idx) => {
      const t = topics[idx % Math.max(1, topics.length)];
      const baseId = `${week.areaId}_w${week.weekNumber}_d${idx + 1}`;
      return {
        dayId: `d${idx + 1}`,
        dayLabel,
        focus: t ? t.title : `Aprofundamento — ${week.title}`,
        actionType: "daily10",
        tasks: [
          { id: `${baseId}_t1`, text: t ? `Estudar resumo e diretrizes: ${t.title}` : `Estudar ${week.title}` },
          { id: `${baseId}_t2`, text: `Resolver 10 questões de revisão da área (${week.areaId.toUpperCase()})` },
        ],
      };
    });
    plan.push({
      dayId: "sab",
      dayLabel: "Sábado",
      focus: "Revisão Ativa da Semana + Habilidade Prática",
      actionType: "flashcards",
      tasks: [
        { id: `${week.areaId}_w${week.weekNumber}_sab_1`, text: "Revisar todos os Flashcards SRS da semana" },
        { id: `${week.areaId}_w${week.weekNumber}_sab_2`, text: "Revisar Quadros-Resumo, Pérolas Clínicas e Caderno de Erros" },
      ],
    });
    plan.push({
      dayId: "dom",
      dayLabel: "Domingo",
      focus: "Simulado Semanal Completo (120 Questões)",
      actionType: "simulado120",
      tasks: [
        { id: `${week.areaId}_w${week.weekNumber}_dom_1`, text: "Realizar Simulado cronometrado de 120 questões (2020+)" },
        { id: `${week.areaId}_w${week.weekNumber}_dom_2`, text: "Corrigir erros e registrar pontos-chave nas anotações" },
      ],
    });
    return plan;
  }

  function formatDidacticHtml(str) {
    if (global.StudyFormatters && typeof global.StudyFormatters.formatDidacticHtml === "function") {
      return global.StudyFormatters.formatDidacticHtml(str);
    }
    return esc(str);
  }

  function formatParagraphsHtml(rawStr, pClass = "") {
    if (global.StudyFormatters && typeof global.StudyFormatters.formatParagraphsHtml === "function") {
      return global.StudyFormatters.formatParagraphsHtml(rawStr, pClass);
    }
    var clean = String(rawStr || "").trim();
    return clean ? `<p${pClass ? ` class="${esc(pClass)}"` : ""}>${esc(clean)}</p>` : "";
  }

  function renderInlineFigureHtml(fig) {
    if (!fig || !fig.src) return "";
    return `
      <figure class="resumo-inline-figure" tabindex="0" role="button" aria-label="${esc((fig.title || "Figura Integrada") + " — clique ou pressione Enter para ampliar")}" data-inline-fig-src="${esc(fig.src)}" data-inline-fig-title="${esc(fig.title || "Figura Integrada")}" data-inline-fig-caption="${esc(fig.caption || "")}" data-inline-fig-license="${esc(fig.license || "Open Access")}" title="Clique para ampliar">
        <div class="resumo-inline-fig-head">Figura Integrada · Clique para ampliar</div>
        <div class="resumo-inline-fig-frame"><img src="${esc(fig.src)}" alt="${esc(fig.title || "Figura")}" loading="lazy" decoding="async" /></div>
        <figcaption>
          <strong>${esc(fig.title || "Figura Clínica")}</strong>
          ${fig.caption ? `<span>${esc(fig.caption)}</span>` : ""}
          ${fig.license ? `<small>${esc(fig.license)}</small>` : ""}
        </figcaption>
      </figure>
    `;
  }

  function renderClinicalCaseBody(rawExample) {
    const txt = String(rawExample || "");
    const splitMatch = /\s+(?=(?:Raciocínio:|Conduta\b|Diagnóstico:|Prescrição\b|Qual\s+(?:é|deve|a\s+)|Após\s+excluir|Calculando\b))/.exec(txt);
    if (!splitMatch || splitMatch.index < 40 || txt.length - splitMatch.index < 30) {
      return `
        <div class="didactic-case">
          <div class="case-block-label">Cenário Clínico</div>
          ${formatParagraphsHtml(txt, "case-vignette")}
        </div>
      `;
    }
    const vignette = txt.slice(0, splitMatch.index).trim();
    const answer = txt.slice(splitMatch.index).trim();
    return `
      <div class="didactic-case">
        <div class="case-block-label">Cenário Clínico</div>
        ${formatParagraphsHtml(vignette, "case-vignette")}
        <details class="case-reveal">
          <summary class="case-reveal-btn">Revelar Raciocínio &amp; Conduta</summary>
          <div class="case-answer">
            <div class="case-block-label is-answer">Raciocínio &amp; Conduta</div>
            ${formatParagraphsHtml(answer)}
          </div>
        </details>
      </div>
    `;
  }

  function renderTopicDidacticHtml(guide, fallbackImgs, seenFigSrcs) {
    if (!guide) return "";
    const figs = Array.isArray(guide.figures) && guide.figures.length
      ? guide.figures
      : (Array.isArray(fallbackImgs) && fallbackImgs.length ? [fallbackImgs[0]] : []);
    const figAfterConcept = [];
    const figAfterPhys = [];
    const figAfterReason = [];
    figs.forEach((fg) => {
      if (!fg || !fg.src) return;
      if (seenFigSrcs) {
        if (seenFigSrcs[fg.src]) return;
        seenFigSrcs[fg.src] = true;
      }
      if (fg.placement === "after_concept") figAfterConcept.push(fg);
      else if (fg.placement === "after_reasoning") figAfterReason.push(fg);
      else figAfterPhys.push(fg);
    });

    const stepsHtml =
      Array.isArray(guide.clinicalReasoning) && guide.clinicalReasoning.length
        ? `<div class="didactic-sec"><h5 class="didactic-sec-title">Como Diagnosticar e Tratar na Prática</h5><div class="didactic-timeline">${guide.clinicalReasoning
            .map((s, idx) => {
              const m = /^Passo\s+(\d+)\s*(?:[—–-]\s*([^:]+)|\(([^)]+)\)):\s*([\s\S]+)$/.exec(s);
              const num = m ? m[1] : String(idx + 1);
              const title = m ? (m[2] || m[3] || "").trim() : `Etapa ${idx + 1}`;
              const body = m ? m[4].trim() : s;
              return `<div class="didactic-step-item"><span class="didactic-step-num">${esc(num)}</span><div class="didactic-step-content"><strong class="didactic-step-title">${esc(title)}</strong>${formatParagraphsHtml(body)}</div></div>`;
            })
            .join("")}</div></div>`
        : "";
    const semiologyDrawer = guide.semiology
      ? `<details class="didactic-layer-drawer"><summary class="didactic-layer-summary"><span class="didactic-layer-kicker">Camada 4</span><span>Na Beira do Leito (Semiologia &amp; Exames)</span><span class="resumo-acc-chevron" aria-hidden="true">▾</span></summary><div class="didactic-layer-body"><div class="didactic-sec">${formatParagraphsHtml(guide.semiology)}</div></div></details>`
      : "";
    const caseDrawer = guide.clinicalExample
      ? `<details class="didactic-layer-drawer"><summary class="didactic-layer-summary"><span class="didactic-layer-kicker is-practice">Prática Ativa</span><span>Mini-Caso Clínico Guiado (Prática Ativa)</span><span class="resumo-acc-chevron" aria-hidden="true">▾</span></summary><div class="didactic-layer-body">${renderClinicalCaseBody(guide.clinicalExample)}</div></details>`
      : "";
    const glossaryDrawer =
      Array.isArray(guide.glossary) && guide.glossary.length
        ? `<details class="didactic-drawer"><summary>Glossário Rápido (${guide.glossary.length} termos)</summary><div class="didactic-drawer-body"><div class="didactic-glossary">${guide.glossary.map((g) => `<div class="didactic-glossary-item"><strong>${esc(g.term)}:</strong> <span>${formatDidacticHtml(g.def)}</span></div>`).join("")}</div></div></details>`
        : "";

    return `
      <div class="didactic-guide">
        ${guide.concept ? `<div class="didactic-sec"><h5 class="didactic-sec-title">Entendendo do Zero</h5>${formatParagraphsHtml(guide.concept)}</div>` : ""}
        ${figAfterConcept.map(renderInlineFigureHtml).join("")}
        ${guide.physiology ? `<div class="didactic-sec"><h5 class="didactic-sec-title">Fisiopatologia Passo a Passo</h5>${formatParagraphsHtml(guide.physiology)}</div>` : ""}
        ${figAfterPhys.map(renderInlineFigureHtml).join("")}
        ${stepsHtml}
        ${figAfterReason.map(renderInlineFigureHtml).join("")}
        ${semiologyDrawer}
        ${caseDrawer}
        ${glossaryDrawer}
        ${guide.sources ? `<div class="didactic-sources"><strong>Referências bibliográficas base:</strong> ${esc(guide.sources)}</div>` : ""}
      </div>
    `;
  }

  function renderDayCardHtml(day) {
    const isSat = day.dayId === "sab";
    const isSun = day.dayId === "dom";
    const tasks = day.tasks || [];
    const doneCnt = tasks.filter((t) => global.StudyState.isDailyTaskDone(t.id)).length;
    let btnHtml = `<button type="button" class="btn btn-ghost btn-sm" data-day-action="daily10">Treinar 10 Questões</button>`;
    if (day.actionType === "flashcards" || isSat) {
      btnHtml = `<button type="button" class="btn btn-ghost btn-sm" data-day-action="flashcards">Revisar Flashcards SRS</button>`;
    } else if (day.actionType === "simulado120" || isSun) {
      btnHtml = `<button type="button" class="btn btn-primary btn-sm" data-day-action="simulado120">Iniciar Simulado 120Q</button>`;
    }
    return `
      <div class="day-card ${isSat ? "is-weekend" : ""} ${isSun ? "is-sunday" : ""}">
        <div class="day-card-head">
          <div class="day-title-row">
            <span class="day-chip">${esc(day.dayLabel)}</span>
            <strong>${esc(day.focus)}</strong>
            <span class="badge ${doneCnt === tasks.length && tasks.length > 0 ? "badge-ok" : ""}">${doneCnt}/${tasks.length}</span>
          </div>
          ${btnHtml}
        </div>
        <div class="day-tasks">
          ${tasks
            .map((tk) => {
              const checked = global.StudyState.isDailyTaskDone(tk.id);
              return `
                <label class="day-task-row ${checked ? "is-done" : ""}">
                  <input type="checkbox" data-daily-task="${esc(tk.id)}" ${checked ? "checked" : ""} />
                  <span>${esc(tk.text)}</span>
                </label>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  function renderWeekTabBody(week) {
    if (weekSubTab === "daily") {
      const plan = getEffectiveDailyPlan(week);
      const allTasks = flattenDailyTasks(plan);
      const doneTasks = allTasks.filter((t) => global.StudyState.isDailyTaskDone(t.id)).length;
      const weekdays = plan.filter((d) => d.dayId !== "sab" && d.dayId !== "dom");
      const weekend = plan.filter((d) => d.dayId === "sab" || d.dayId === "dom");
      return `
        <div class="topics-toolbar">
          <span class="muted small-txt">Seg–Sex: estudo dirigido + 10 questões. Sábado: revisão ativa. Domingo: simulado 120Q.</span>
          <span class="badge ${doneTasks === allTasks.length && allTasks.length > 0 ? "badge-ok" : ""}" data-daily-overall-badge="1">${doneTasks}/${allTasks.length} tarefas concluídas</span>
        </div>
        ${
          weekdays.length
            ? `<div class="daily-group-label">Segunda a Sexta · Estudo Dirigido + 10 Questões</div>
               <div class="daily-grid">${weekdays.map(renderDayCardHtml).join("")}</div>`
            : ""
        }
        ${
          weekend.length
            ? `<div class="daily-group-label">Fim de Semana · Revisão &amp; Simulado 120Q</div>
               <div class="daily-grid">${weekend.map(renderDayCardHtml).join("")}</div>`
            : ""
        }
      `;
    }

    if (weekSubTab === "topics") {
      const topics = week.topics || [];
      const seenWeekFigs = {};
      const dayChipLabels = { d1: "Seg", d2: "Ter", d3: "Qua", d4: "Qui", d5: "Sex" };
      const regularTopics = topics.filter((t) => t.courseTrack !== "ecg_fisiologia");
      const courseTopics = topics.filter((t) => t.courseTrack === "ecg_fisiologia");

      function renderTopicArticle(t) {
        const checked = global.StudyState.isTopicDone(t.id);
        const isOpen = expandedTopics.has(t.id);
        const guide =
          typeof global.StudyRoadmap.getTopicGuide === "function"
            ? global.StudyRoadmap.getTopicGuide(t.id)
            : null;
        const hasBullets = Array.isArray(t.bullets) && t.bullets.length > 0;
        const bulletsBlock = hasBullets
          ? guide
            ? `<details class="didactic-drawer"><summary>Pontos-Chave &amp; Diretrizes (${t.bullets.length} itens)</summary><div class="didactic-drawer-body"><ul class="topic-bullets">${t.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div></details>`
            : `<ul class="topic-bullets">${t.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`
          : "";
        return `
          <article class="topic-item ${checked ? "is-checked" : ""} ${isOpen ? "is-open" : ""}">
            <div class="topic-trigger" data-acc-topic="${esc(t.id)}">
              <div class="topic-trigger-left">
                <input type="checkbox" data-topic-toggle="${esc(t.id)}" ${checked ? "checked" : ""} title="Marcar tópico como estudado" />
                <h3 class="topic-title">${esc(t.title)}</h3>
              </div>
              <div class="topic-trigger-right">
                ${t.dayId && dayChipLabels[t.dayId] ? `<span class="course-ecg-pill">${esc(dayChipLabels[t.dayId])}</span>` : ""}
                ${t.tag ? `<span class="badge">${esc(t.tag)}</span>` : ""}
                <button type="button" class="btn btn-ghost btn-sm topic-max-btn" data-week-topic-max="${esc(t.id)}" title="Maximizar tópico">⤢</button>
                <span class="topic-arrow">▾</span>
              </div>
            </div>
            <div class="topic-body">
              ${t.summary ? (guide ? `<div class="didactic-lead">${formatParagraphsHtml(t.summary)}</div>` : formatParagraphsHtml(t.summary, "topic-summary")) : ""}
              ${guide ? renderTopicDidacticHtml(guide, null, seenWeekFigs) : ""}
              ${bulletsBlock}
              ${
                t.alert
                  ? `<div class="callout callout-warn"><strong>Armadilha de Prova:</strong> ${formatDidacticHtml(t.alert)}</div>`
                  : ""
              }
            </div>
          </article>
        `;
      }

      return `
        <div class="topics-toolbar">
          <span class="muted small-txt">Clique em um tópico para abrir a explicação guiada; marque o checkbox ao concluir.</span>
          <button type="button" class="btn btn-ghost btn-sm" id="toggle-all-topics">
            ${expandAllTopics ? "Recolher todos" : "Expandir todos"}
          </button>
        </div>

        <div class="topics-stack">
          ${regularTopics.map(renderTopicArticle).join("")}
        </div>

        ${
          courseTopics.length
            ? `<div class="course-track-section">
                 <div class="course-track-head">
                   <span class="course-ecg-pill">Curso Diário Progressivo</span>
                   <strong>Fundamentos Fisiológicos do ECG (Seg → Sex)</strong>
                 </div>
                 <div class="topics-stack">${courseTopics.map(renderTopicArticle).join("")}</div>
               </div>`
            : ""
        }

        ${
          (week.tables || []).length
            ? `<div class="section-block resumo-inline-tables">
                 <h3>Quadros-Resumo Comparativos da Semana</h3>
                 ${week.tables
                   .map(
                     (tb) => `
                   <div class="table-card">
                     <h4>${esc(tb.title)}</h4>
                     <div class="table-wrap">
                       <table class="data-table">
                         <thead><tr>${tb.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
                         <tbody>
                           ${tb.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}
                         </tbody>
                       </table>
                     </div>
                   </div>`
                   )
                   .join("")}
               </div>`
            : ""
        }

        ${
          week.practicalActivity
            ? `<div class="callout callout-practice">
                 <strong>Habilidade Prática &amp; Semiologia</strong>
                 <div style="margin-top:8px">${formatParagraphsHtml(week.practicalActivity)}</div>
               </div>`
            : ""
        }

        ${
          (week.clinicalPearls || []).length
            ? `<div class="callout callout-pearl">
                 <strong>Pérolas Clínicas &amp; Atualizações</strong>
                 <ul>${week.clinicalPearls.map((p) => `<li>${formatDidacticHtml(p)}</li>`).join("")}</ul>
               </div>`
            : ""
        }
      `;
    }

    if (weekSubTab === "atlas") {
      return `
        ${
          (week.images || []).length
            ? `<div class="section-block" style="margin-top:0">
                 <h3>Diagramas &amp; Figuras Extraídas (clique para ampliar)</h3>
                 <div class="media-grid">
                   ${week.images
                     .map(
                       (img, idx) => `
                     <figure class="media-card" tabindex="0" role="button" aria-label="${esc(img.title + " — clique ou pressione Enter para ampliar")}" data-zoom-img="${idx}">
                       <img src="${esc(img.src)}" alt="${esc(img.title)}" loading="lazy" decoding="async" />
                       <figcaption>
                         <strong>${esc(img.title)}</strong>
                         <div class="muted small-txt">${esc(img.caption || "")}</div>
                         <div class="muted small-txt" style="margin-top:4px">${esc(img.license || "Open Access")}</div>
                       </figcaption>
                     </figure>`
                     )
                     .join("")}
                 </div>
               </div>`
            : `<p class="muted">Nenhuma figura vinculada a esta semana.</p>`
        }

        ${
          (week.extractedExcerpts || []).length
            ? `<div class="section-block">
                 <h3>Trechos Extraídos de Diretrizes (PDF / HTML)</h3>
                 ${week.extractedExcerpts
                   .map(
                     (ex) => `
                   <details class="excerpt-box">
                     <summary><strong>${esc(ex.sourceTitle)}</strong> · ${esc(ex.section || "Trecho")}</summary>
                     <p>${esc(ex.text)}</p>
                   </details>`
                   )
                   .join("")}
               </div>`
            : ""
        }

        <div class="section-block">
          <h3>Referências Bibliográficas &amp; Bases Atualizadas</h3>
          <ul class="refs-list">${(week.references || []).map((r) => `<li>${formatReferenceHtml(r)}</li>`).join("")}</ul>
        </div>
      `;
    }

    // Notes tab
    const savedNote = global.StudyState.getNote(week.key);
    return `
      <div class="section-block" style="margin-top:0">
        <h3>Anotações Pessoais da Semana</h3>
        <textarea id="wk-notes" class="input notes-area" placeholder="Anote dúvidas de tutoria, casos clínicos, mnemônicos ou pontos de prova...">${esc(savedNote)}</textarea>
        <div class="muted small-txt" id="wk-notes-status" style="margin-top:6px">Salvo automaticamente no navegador.</div>
      </div>
      <div id="week-decorators-slot" style="margin-top:18px"></div>
    `;
  }

  function bindWeekBodyListeners(week) {
    // Daily checklist checkboxes (atualização cirúrgica sem recriar o DOM inteiro)
    mainEl().querySelectorAll("[data-daily-task]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const checked = global.StudyState.toggleDailyTask(cb.dataset.dailyTask);
        const taskRow = cb.closest(".day-task-row");
        if (taskRow) taskRow.classList.toggle("is-done", checked);

        const dayCard = cb.closest(".day-card");
        if (dayCard) {
          const allInDay = dayCard.querySelectorAll("[data-daily-task]");
          const doneInDay = dayCard.querySelectorAll("[data-daily-task]:checked").length;
          const badge = dayCard.querySelector(".day-title-row .badge");
          if (badge) {
            badge.textContent = `${doneInDay}/${allInDay.length}`;
            badge.classList.toggle("badge-ok", allInDay.length > 0 && doneInDay === allInDay.length);
          }
        }

        const allDayTasks = flattenDailyTasks(getEffectiveDailyPlan(week));
        const doneAll = allDayTasks.filter((t) => global.StudyState.isDailyTaskDone(t.id)).length;
        const overallBadge = mainEl().querySelector("[data-daily-overall-badge]");
        if (overallBadge) {
          overallBadge.textContent = `${doneAll}/${allDayTasks.length} tarefas concluídas`;
          overallBadge.classList.toggle("badge-ok", allDayTasks.length > 0 && doneAll === allDayTasks.length);
        }
      });
    });

    mainEl().querySelectorAll("[data-day-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (typeof flushPendingNotes === "function") {
          flushPendingNotes();
          flushPendingNotes = null;
        }
        if (isMobileViewport()) mobileDrawerOpen = false;
        const act = btn.dataset.dayAction;
        if (act === "daily10") {
          currentView = "quizzes";
          renderNav();
          renderSidebar();
          global.QuizEngine.launchDaily10Quiz(mainEl(), week.areaId, week.weekNumber, () => {
            currentView = "week";
            renderAll();
          });
        } else if (act === "flashcards") {
          openFlashcards(week.areaId, week.weekNumber, "");
        } else if (act === "simulado120") {
          currentView = "simulados";
          renderNav();
          renderSidebar();
          global.QuizEngine.launchSunday120Simulado(mainEl(), () => {
            currentView = "week";
            renderAll();
          });
        }
      });
    });

    // Prevent checkbox click from toggling accordion
    mainEl().querySelectorAll("[data-topic-toggle]").forEach((cb) => {
      cb.addEventListener("click", (e) => e.stopPropagation());
      cb.addEventListener("change", () => {
        global.StudyState.toggleTopic(cb.dataset.topicToggle);
        renderSidebar();
        const item = cb.closest(".topic-item");
        if (item) item.classList.toggle("is-checked", cb.checked);
        const topics = week.topics || [];
        const doneCount = topics.filter((t) => global.StudyState.isTopicDone(t.id)).length;
        const subTabBtn = mainEl().querySelector('[data-subtab="topics"]');
        if (subTabBtn) subTabBtn.textContent = `Resumo (${doneCount}/${topics.length})`;
      });
    });

    mainEl().querySelectorAll("[data-week-topic-max]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const item = btn.closest(".topic-item");
        const titleNode = item ? item.querySelector(".topic-title") : null;
        if (item) {
          const wasOpen = item.classList.contains("is-open");
          item.classList.add("is-open");
          openMaximizeModal(titleNode ? titleNode.textContent : "Tópico", item);
          if (!wasOpen) item.classList.remove("is-open");
        }
      });
    });

    mainEl().querySelectorAll("[data-acc-topic]").forEach((trig) => {
      trig.addEventListener("click", () => {
        const id = trig.dataset.accTopic;
        const item = trig.closest(".topic-item");
        if (expandedTopics.has(id)) {
          expandedTopics.delete(id);
          if (item) item.classList.remove("is-open");
          expandAllTopics = false;
          const toggleAllBtn = mainEl().querySelector("#toggle-all-topics");
          if (toggleAllBtn) toggleAllBtn.textContent = "Expandir todos";
        } else {
          expandedTopics.add(id);
          if (item) item.classList.add("is-open");
        }
      });
    });

    on(mainEl().querySelector("#toggle-all-topics"), "click", () => {
      expandAllTopics = !expandAllTopics;
      expandedTopics.clear();
      if (expandAllTopics) {
        (week.topics || []).forEach((t) => expandedTopics.add(t.id));
      }
      renderWeekView(week.areaId, week.weekNumber);
    });

    mainEl().querySelectorAll("[data-zoom-img]").forEach((fig) => {
      const openZoom = () => {
        const img = (week.images || [])[Number(fig.dataset.zoomImg)];
        if (img) openLightbox(img);
      };
      fig.addEventListener("click", openZoom);
      fig.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openZoom();
        }
      });
    });

    mainEl().querySelectorAll("[data-inline-fig-src]").forEach((fig) => {
      const openInline = () => {
        const img = {
          src: fig.getAttribute("data-inline-fig-src") || "",
          title: fig.getAttribute("data-inline-fig-title") || "Figura",
          caption: fig.getAttribute("data-inline-fig-caption") || "",
          license: fig.getAttribute("data-inline-fig-license") || "",
        };
        if (img.src) openLightbox(img);
      };
      fig.addEventListener("click", openInline);
      fig.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openInline();
        }
      });
    });

    const notesInput = mainEl().querySelector("#wk-notes");
    if (notesInput) {
      const flushNotes = () => {
        clearTimeout(notesTimer);
        notesTimer = null;
        global.StudyState.saveNote(week.key, notesInput.value);
        const st = mainEl().querySelector("#wk-notes-status");
        if (st) st.textContent = "Salvo às " + new Date().toLocaleTimeString("pt-BR");
      };
      flushPendingNotes = flushNotes;
      notesInput.addEventListener("input", () => {
        const st = mainEl().querySelector("#wk-notes-status");
        if (st) st.textContent = "Salvando...";
        clearTimeout(notesTimer);
        notesTimer = setTimeout(flushNotes, 350);
      });
      notesInput.addEventListener("blur", flushNotes);
    } else {
      flushPendingNotes = null;
    }

    if (weekSubTab === "notes") {
      const slot = mainEl().querySelector("#week-decorators-slot");
      if (slot) {
        global.StudyRoadmap.getWeekDecorators().forEach((fn) => {
          try {
            fn(week, slot, global.StudyRoadmap);
          } catch (e) {
            console.warn("Decorator error:", e);
          }
        });
      }
    }
  }

  function openLightbox(img) {
    const lb = document.getElementById("img-lightbox");
    if (!lb) return;
    lastFocusedBeforeLightbox = document.activeElement;
    document.getElementById("lightbox-title").textContent = img.title || "Figura";
    document.getElementById("lightbox-img").src = img.src;
    document.getElementById("lightbox-img").alt = img.title || "Figura médica ampliada";
    document.getElementById("lightbox-caption").textContent = `${img.caption || ""} (${img.license || ""})`;
    lb.hidden = false;
    const closeBtn = document.getElementById("lightbox-close");
    if (closeBtn && typeof closeBtn.focus === "function") {
      closeBtn.focus();
    }
  }

  /* ======================= SECONDARY VIEWS ======================= */
  function renderSourcesView() {
    const sources = global.StudyRoadmap.getSources();
    const sf = global.StudyFormatters;
    let okCount = 0;
    let warnCount = 0;
    const areaCounts = {};
    sources.forEach((s) => {
      if (s.ok) okCount++;
      else warnCount++;
      const k = String(s.area || s.kind || "geral");
      areaCounts[k] = (areaCounts[k] || 0) + 1;
    });
    const srcAreaItems = Object.keys(areaCounts)
      .map((k) => ({ label: k, value: areaCounts[k], valueLabel: String(areaCounts[k]), color: "var(--primary)" }))
      .sort((a, b) => b.value - a.value);
    const sourcesChartsHtml =
      sf && typeof sf.buildDonutChartSvg === "function" && sources.length
        ? `<div class="res-chart-grid-2" style="margin-bottom:16px">
             ${sf.buildDonutChartSvg({
               title: "Status de Extração das Fontes",
               svgClass: "sources-status-svg",
               ariaLabel: "Proporção de fontes validadas vs com alerta",
               segments: [
                 { label: "Processadas / OK", value: okCount, color: "var(--ok)" },
                 { label: "Atenção / Pendente", value: warnCount, color: "var(--warn)" },
               ],
               centerLabel: String(sources.length),
               centerSub: "fontes",
             })}
             ${sf.buildHorizontalBarChartSvg({
               title: "Fontes por Área / Categoria",
               svgClass: "sources-area-svg",
               ariaLabel: "Distribuição de fontes por área ou tipo",
               items: srcAreaItems.slice(0, 8),
               labelWidth: 126,
               valueWidth: 46,
               heightPerRow: 24,
             })}
           </div>`
        : "";
    mainEl().innerHTML = `
      <div class="panel">
        <div class="panel-header">
          <div>
            <h2>Fontes Open-Source &amp; Documentos Extraídos</h2>
            <p class="muted">Diretrizes oficiais, diagramas livres e cadernos de provas processados pelos scripts Python.</p>
          </div>
        </div>
        ${sourcesChartsHtml}
        <details class="didactic-drawer" style="margin-top:8px">
          <summary>Ver lista tabular detalhada (${sources.length} fontes)</summary>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Área</th><th>Documento / Título</th><th>Status</th><th>Detalhes</th></tr></thead>
              <tbody>
                ${sources
                  .map(
                    (s) => `<tr>
                      <td><span class="badge">${esc(s.area || s.kind || "geral")}</span></td>
                      <td><strong>${esc(s.title)}</strong>${s.url ? ` <a class="ref-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">Acessar ↗</a>` : ""}</td>
                      <td><span class="badge ${s.ok ? "badge-ok" : "badge-warn"}">${esc(s.status)}</span></td>
                      <td><small class="muted">${esc(s.detail || "")}</small></td>
                    </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </details>
      </div>
    `;
  }

  function renderExtendOcpView() {
    const customCount = global.StudyState.getCustomExtensions().length;
    mainEl().innerHTML = `
      <div class="panel">
        <h2>Expandir Roadmap (Princípio SOLID Open-Closed)</h2>
        <p class="muted">
          Adicione novos tópicos, semanas, flashcards ou questões sem modificar o núcleo do aplicativo.
        </p>

        <div class="grid-3" style="margin:18px 0">
          <div class="mini-card">
            <h4>1. Extensão JSON aqui</h4>
            <p class="muted small-txt">Cole JSON abaixo para injetar tópicos ou flashcards salvos localmente.</p>
          </div>
          <div class="mini-card">
            <h4>2. Módulos JS em <code>data/modules/</code></h4>
            <p class="muted small-txt">Crie um módulo chamando <code>StudyRoadmap.registerWeek(...)</code> e rode o build.</p>
          </div>
          <div class="mini-card">
            <h4>3. Plugins em <code>assets/js/plugins/</code></h4>
            <p class="muted small-txt">Registre novas abas em <strong>Ferramentas</strong> com <code>registerTabPlugin()</code>.</p>
          </div>
        </div>

        <p class="muted small-txt">Extensões aplicadas no navegador: <strong>${customCount}</strong></p>
        <textarea id="ocp-json-input" class="input notes-area" style="font-family:monospace">${esc(
          JSON.stringify(
            {
              flashcards: [
                {
                  areaId: "nefrologia",
                  week: 1,
                  front: "Exemplo OCP: Qual a fórmula da osmolalidade plasmática efetiva?",
                  back: "2 × Na⁺ + Glicose / 18.",
                  tag: "Extensão",
                },
              ],
            },
            null,
            2
          )
        )}</textarea>
        <div class="sim-actions" style="margin-top:12px">
          <button type="button" class="btn btn-primary" id="ocp-apply">Aplicar Extensão JSON</button>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-ghost btn-sm" id="ocp-export-state">Exportar Backup</button>
            <label class="btn btn-ghost btn-sm">
              Importar Backup
              <input type="file" id="ocp-import-file" accept=".json" hidden />
            </label>
            <button type="button" class="btn btn-danger btn-sm" id="ocp-reset">Resetar Progresso</button>
          </div>
        </div>
        <div id="ocp-msg" class="muted" style="margin-top:10px"></div>
      </div>
    `;

    on(mainEl().querySelector("#ocp-apply"), "click", () => {
      const msg = mainEl().querySelector("#ocp-msg");
      try {
        const parsed = JSON.parse(mainEl().querySelector("#ocp-json-input").value);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          msg.textContent = "Erro no JSON: informe um objeto de extensão válido.";
          return;
        }
        const ok = global.StudyRoadmap.applyExtensionBundle(parsed);
        if (!ok) {
          msg.textContent = "Erro ao aplicar extensão JSON.";
          return;
        }
        global.StudyState.addCustomExtension(parsed);
        rebuildSearchIndex();
        renderSidebar();
        msg.textContent = "✓ Extensão aplicada e salva!";
      } catch (e) {
        msg.textContent = "Erro no JSON: " + e.message;
      }
    });

    on(mainEl().querySelector("#ocp-export-state"), "click", () => {
      const blob = new Blob([global.StudyState.exportAll()], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `roadmap_clinmed_backup_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    on(mainEl().querySelector("#ocp-import-file"), "change", (e) => {
      const files = e.target && e.target.files;
      const f = files && files[0];
      if (!f) return;
      const msg = mainEl().querySelector("#ocp-msg");
      readFileAsText(f, (txt) => {
        try {
          global.StudyState.importAll(txt);
          (global.StudyState.getCustomExtensions() || []).forEach((b) => global.StudyRoadmap.applyExtensionBundle(b));
          rebuildSearchIndex();
          renderAll();
        } catch (err) {
          if (msg) msg.textContent = "Erro ao importar backup JSON: " + (err && err.message ? err.message : "arquivo inválido");
        }
      });
    });

    on(mainEl().querySelector("#ocp-reset"), "click", () => {
      if (confirm("Deseja zerar o checklist de tópicos, histórico de quizzes e SRS?")) {
        global.StudyState.resetProgress();
        renderAll();
      }
    });
  }

  function openPlugin(pluginId) {
    cleanupQuizSession();
    if (isMobileViewport()) mobileDrawerOpen = false;
    currentView = "plugin:" + String(pluginId || "");
    hasBooted = true;
    renderAll();
    updateFocusReadProgress();
    syncTopbarHeightVar();
    if (typeof setTimeout === "function") {
      setTimeout(syncTopbarHeightVar, 60);
    }
  }

  function renderEstudosHub(subTab, opts) {
    estudosSubTab = subTab || estudosSubTab || "resumos";
    const options = opts && typeof opts === "object" ? opts : {};
    const hubItems = [
      { id: "resumos", label: "Resumos" },
      { id: "flashcards", label: "Flashcards" },
      { id: "quizzes", label: "Quizzes" },
      { id: "simulados", label: "Simulados" },
    ];
    mainEl().innerHTML = `
      <div class="estudos-hub-page">
        <div class="estudos-hub-bar" role="tablist" aria-label="Módulos de Estudos">
          <div class="estudos-hub-title-wrap">
            <span class="hero-kicker">ESTUDOS COMPLETOS</span>
            <span class="muted small-txt">Teoria didática, flashcards espaçados, quizzes e simulados completos.</span>
          </div>
          <div class="estudos-hub-tabs">
            ${hubItems
              .map(
                (it) =>
                  `<button type="button" role="tab" aria-selected="${estudosSubTab === it.id ? "true" : "false"}" class="subtab ${estudosSubTab === it.id ? "is-active" : ""}" data-estudos-subtab="${esc(it.id)}">${esc(it.label)}</button>`
              )
              .join("")}
          </div>
          ${renderStudyWidthControlHtml()}
        </div>
        <div id="estudos-hub-body" class="estudos-hub-body"></div>
      </div>
    `;

    const bodyEl = mainEl().querySelector("#estudos-hub-body");
    if (estudosSubTab === "flashcards") {
      global.QuizEngine.renderFlashcardsView(bodyEl, options.areaId || "", options.weekNum || "", options.dayId || "");
    } else if (estudosSubTab === "quizzes") {
      global.QuizEngine.renderQuizzesView(bodyEl, options.areaId || "", options.weekNum || "");
    } else if (estudosSubTab === "simulados") {
      global.QuizEngine.renderSimuladosView(bodyEl);
    } else {
      const resPlugin = global.StudyRoadmap.getTabPlugins().find((p) => p.id === "resumos_diarios");
      if (resPlugin) resPlugin.render(bodyEl, global.StudyRoadmap);
      else renderRoadmapHome();
    }

    bindStudyWidthControls(mainEl());
    mainEl().querySelectorAll("[data-estudos-subtab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextSub = btn.dataset.estudosSubtab || "resumos";
        estudosSubTab = nextSub;
        currentView = nextSub === "resumos" ? "estudos" : nextSub;
        renderAll();
      });
    });
  }

  function renderAll() {
    if (searchTimer) {
      clearTimeout(searchTimer);
      searchTimer = null;
    }
    if (typeof flushPendingNotes === "function") {
      flushPendingNotes();
      flushPendingNotes = null;
    }
    cleanupQuizSession();
    recordNavHistory();
    renderNav();
    renderSidebar();
    renderBreadcrumbBar();

    if (currentView === "roadmap") renderRoadmapHome();
    else if (currentView === "area") renderAreaView(currentAreaId);
    else if (currentView === "week") renderWeekView(currentAreaId, currentWeekNum);
    else if (currentView === "estudos" || currentView === "plugin:resumos_diarios") renderEstudosHub(currentView === "plugin:resumos_diarios" ? "resumos" : estudosSubTab);
    else if (currentView === "flashcards") {
      estudosSubTab = "flashcards";
      renderEstudosHub("flashcards");
    } else if (currentView === "quizzes") {
      estudosSubTab = "quizzes";
      renderEstudosHub("quizzes");
    } else if (currentView === "simulados") {
      estudosSubTab = "simulados";
      renderEstudosHub("simulados");
    } else if (currentView === "sources") renderSourcesView();
    else if (currentView === "extend") renderExtendOcpView();
    else if (currentView.startsWith("plugin:")) {
      const pid = currentView.slice(7);
      const plugin = global.StudyRoadmap.getTabPlugins().find((p) => p.id === pid);
      if (plugin) plugin.render(mainEl(), global.StudyRoadmap);
      else renderRoadmapHome();
    }
    if (hasBooted) saveNavSession();
  }

  function boot() {
    const theme = global.StudyState.get().theme || "dark";
    global.StudyState.setTheme(theme);
    sidebarCollapsed = !!global.StudyState.getPreference("sidebarCollapsed", isMobileViewport());
    roadmapGrouping = global.StudyState.getPreference("roadmapGrouping", "blocks");
    focusMode = !!global.StudyState.getPreference("focusMode", false);
    verticalLayoutPref = global.StudyState.getPreference("verticalLayout", "auto");
    applyVerticalLayout(verticalLayoutPref);
    studyWidthPref = normalizeStudyWidth(global.StudyState.getPreference("studyWidth", "padrao"));
    applyStudyWidth(studyWidthPref);
    applyAppleMacSafariHints();

    (global.StudyState.getCustomExtensions() || []).forEach((b) => {
      global.StudyRoadmap.applyExtensionBundle(b);
    });
    rebuildSearchIndex();
    const restored = restoreNavSession();
    if (restored) {
      currentView = restored.view;
      estudosSubTab = restored.estudosSubTab;
      currentAreaId = restored.areaId;
      currentWeekNum = restored.weekNum;
      weekSubTab = restored.weekSubTab;
      openSidebarAreaId = restored.openSidebarAreaId;
    } else {
      currentView = getDefaultLandingView();
    }
    applyFocusMode(focusMode, { autoRoute: true });

    on(document.getElementById("vertical-layout-toggle"), "click", () => {
      const nextMode = isVerticalLayout() ? "off" : "on";
      const active = setVerticalLayout(nextMode);
      announceStatus(active ? "Layout para tela vertical ativado." : "Layout horizontal padrão ativado.");
    });

    const focusCb = document.getElementById("focus-mode-cb");
    on(focusCb, "change", () => {
      applyFocusMode(!!focusCb.checked, { autoRoute: true });
      global.StudyState.setPreference("focusMode", focusMode);
      announceStatus(focusMode ? "Modo Foco ativado." : "Modo Foco desativado.");
    });

    const focusStrip = document.getElementById("focus-study-strip");
    if (focusStrip && typeof focusStrip.querySelectorAll === "function") {
      focusStrip.querySelectorAll("[data-focus-view]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetView = btn.getAttribute("data-focus-view");
          if (!targetView) return;
          currentView = targetView;
          renderAll();
          updateFocusReadProgress();
          if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
            try {
              window.scrollTo({ top: 0, behavior: "smooth" });
            } catch (_e) {
              window.scrollTo(0, 0);
            }
          }
        });
      });
    }
    on(document.getElementById("focus-timer-btn"), "click", toggleFocusTimer);
    on(document.getElementById("focus-timer-reset"), "click", () => {
      stopFocusTimer(true);
      announceStatus("Cronômetro de foco reiniciado para 25:00.");
    });
    if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
      window.addEventListener("scroll", updateFocusReadProgress, { passive: true });
    }

    const themeToggle = document.getElementById("theme-toggle");
    const themeMenu = document.getElementById("theme-menu");
    const THEME_LABELS = {
      dark: "Noturno Sálvia",
      ocean: "Meia-Noite Oceano",
      light: "Claro Clínico",
    };
    syncThemeMenuUI(global.StudyState.get().theme || "dark");
    if (themeMenu) themeMenu.hidden = true;
    const maxModalInit = document.getElementById("content-max-modal");
    if (maxModalInit) maxModalInit.hidden = true;
    on(themeToggle, "click", (e) => {
      e.stopPropagation();
      if (!themeMenu) return;
      const toolsM = document.getElementById("tools-menu");
      if (toolsM && !toolsM.hidden) {
        toolsM.hidden = true;
        const toolsT = document.getElementById("tools-toggle");
        if (toolsT) toolsT.setAttribute("aria-expanded", "false");
      }
      themeMenuOpen = !themeMenuOpen;
      themeMenu.hidden = !themeMenuOpen;
      themeToggle.setAttribute("aria-expanded", String(themeMenuOpen));
    });
    if (themeMenu && typeof themeMenu.querySelectorAll === "function") {
      themeMenu.querySelectorAll("[data-pick-theme]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const chosen = btn.getAttribute("data-pick-theme") || "dark";
          global.StudyState.setTheme(chosen);
          syncThemeMenuUI(chosen);
          themeMenuOpen = false;
          themeMenu.hidden = true;
          if (themeToggle) themeToggle.setAttribute("aria-expanded", "false");
          announceStatus("Tema alterado para " + (THEME_LABELS[chosen] || chosen) + ".");
        });
      });
    }

    on(document.getElementById("sidebar-toggle"), "click", () => {
      if (isMobileViewport()) {
        mobileDrawerOpen = !mobileDrawerOpen;
        renderSidebar();
      } else {
        sidebarCollapsed = !sidebarCollapsed;
        global.StudyState.setPreference("sidebarCollapsed", sidebarCollapsed);
        renderSidebar();
      }
    });

    on(document.getElementById("sidebar-backdrop"), "click", () => {
      closeMobileDrawer(false);
    });

    if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
      window.addEventListener("resize", () => {
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          applyVerticalLayout();
          if (!isMobileViewport() && mobileDrawerOpen) {
            mobileDrawerOpen = false;
          }
          renderSidebar();
          syncTopbarHeightVar();
        }, 140);
      });
      window.addEventListener("orientationchange", () => {
        applyVerticalLayout();
        renderSidebar();
        syncTopbarHeightVar();
      });
    }

    const toolsToggle = document.getElementById("tools-toggle");
    const toolsMenu = document.getElementById("tools-menu");
    on(toolsToggle, "click", (e) => {
      e.stopPropagation();
      if (!toolsMenu) return;
      if (themeMenuOpen && themeMenu) {
        themeMenuOpen = false;
        themeMenu.hidden = true;
        if (themeToggle) themeToggle.setAttribute("aria-expanded", "false");
      }
      toolsMenu.hidden = !toolsMenu.hidden;
      toolsToggle.setAttribute("aria-expanded", String(!toolsMenu.hidden));
    });
    document.addEventListener("click", () => {
      if (toolsMenu && !toolsMenu.hidden) {
        toolsMenu.hidden = true;
        if (toolsToggle) toolsToggle.setAttribute("aria-expanded", "false");
      }
      if (themeMenuOpen && themeMenu) {
        themeMenuOpen = false;
        themeMenu.hidden = true;
        if (themeToggle) themeToggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (e) => {
      const lb = document.getElementById("img-lightbox");
      if (lb && !lb.hidden && e.key === "Tab") {
        const closeBtn = document.getElementById("lightbox-close");
        if (closeBtn) {
          e.preventDefault();
          closeBtn.focus();
        }
        return;
      }
      if (e.key === "Escape") {
        const maxModal = document.getElementById("content-max-modal");
        if (maxModalOpen && maxModal && !maxModal.hidden) {
          closeMaximizeModal();
          return;
        }
        const qnModal = document.getElementById("quick-nav-modal");
        if (quickNavOpen && qnModal && !qnModal.hidden) {
          closeQuickNav();
          return;
        }
        if (lb && !lb.hidden) {
          closeLightbox();
          return;
        }
        if (mobileDrawerOpen && isMobileViewport()) {
          closeMobileDrawer(true);
          return;
        }
        if (themeMenuOpen && themeMenu && !themeMenu.hidden) {
          themeMenuOpen = false;
          themeMenu.hidden = true;
          if (themeToggle) {
            themeToggle.setAttribute("aria-expanded", "false");
            themeToggle.focus();
          }
          return;
        }
        if (toolsMenu && !toolsMenu.hidden) {
          toolsMenu.hidden = true;
          if (toolsToggle) {
            toolsToggle.setAttribute("aria-expanded", "false");
            toolsToggle.focus();
          }
          return;
        }
        if (focusMode) {
          applyFocusMode(false, { autoRoute: false });
          global.StudyState.setPreference("focusMode", false);
          announceStatus("Modo Foco desativado.");
          const fCb = document.getElementById("focus-mode-cb");
          if (fCb && typeof fCb.focus === "function") {
            try {
              fCb.focus();
            } catch (_e) {}
          }
        }
        return;
      }
      const isCtrlK = (e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === "k";
      const activeEl = document.activeElement;
      const tag = activeEl ? activeEl.tagName : "";
      const isAltV = e.altKey && !e.ctrlKey && !e.metaKey && String(e.key).toLowerCase() === "v";
      if (isAltV && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
        e.preventDefault();
        const nextV = isVerticalLayout() ? "off" : "on";
        const activeV = setVerticalLayout(nextV);
        announceStatus(activeV ? "Layout para tela vertical ativado." : "Layout horizontal padrão ativado.");
        return;
      }
      const isAltF = e.altKey && !e.ctrlKey && !e.metaKey && String(e.key).toLowerCase() === "f";
      if (isAltF && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
        e.preventDefault();
        applyFocusMode(!focusMode, { autoRoute: true });
        global.StudyState.setPreference("focusMode", focusMode);
        announceStatus(focusMode ? "Modo Foco ativado." : "Modo Foco desativado.");
        return;
      }
      const isSlash = e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT";
      if (isCtrlK || isSlash) {
        e.preventDefault();
        openQuickNav();
      }
    });

    on(document.getElementById("quick-nav-open"), "click", openQuickNav);
    on(document.getElementById("quick-nav-close"), "click", closeQuickNav);
    on(document.getElementById("quick-nav-backdrop"), "click", closeQuickNav);
    const qnInput = document.getElementById("quick-nav-input");
    on(qnInput, "input", () => {
      renderQuickNavResults(qnInput ? qnInput.value : "");
    });
    const qnFilters = document.getElementById("quick-nav-filters");
    if (qnFilters && typeof qnFilters.querySelectorAll === "function") {
      qnFilters.querySelectorAll("[data-qn-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          quickNavCategory = btn.getAttribute("data-qn-cat") || "all";
          qnFilters.querySelectorAll("[data-qn-cat]").forEach((b) => {
            b.classList.toggle("is-active", b === btn);
          });
          renderQuickNavResults(qnInput ? qnInput.value : "");
        });
      });
    }
    on(qnInput, "keydown", (e) => {
      if (!quickNavItemsCache.length) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const delta = e.key === "ArrowDown" ? 1 : -1;
        quickNavActiveIdx = (quickNavActiveIdx + delta + quickNavItemsCache.length) % quickNavItemsCache.length;
        const box = document.getElementById("quick-nav-results");
        if (box) {
          box.querySelectorAll("[data-qn-idx]").forEach((btn, idx) => {
            const act = idx === quickNavActiveIdx;
            btn.classList.toggle("is-selected", act);
            btn.setAttribute("aria-selected", act ? "true" : "false");
          });
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        const chosen = quickNavItemsCache[quickNavActiveIdx];
        closeQuickNav();
        if (chosen && typeof chosen.action === "function") chosen.action();
      }
    });

    const mnavEl = document.getElementById("mobile-bottom-nav");
    if (mnavEl) {
      mnavEl.querySelectorAll("[data-mnav]").forEach((btn) => {
        btn.addEventListener("click", () => {
          closeMobileDrawer(false);
          currentView = btn.dataset.mnav;
          renderAll();
        });
      });
      mnavEl.querySelectorAll("[data-mnav-search]").forEach((btn) => {
        btn.addEventListener("click", () => {
          closeMobileDrawer(false);
          openQuickNav();
        });
      });
    }

    const scrollTopBtn = document.getElementById("scroll-top-btn");
    if (scrollTopBtn) {
      on(scrollTopBtn, "click", () => {
        if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
          try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (_e) { window.scrollTo(0, 0); }
        }
      });
      if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
        window.addEventListener("scroll", () => {
          const y = window.scrollY || window.pageYOffset || 0;
          scrollTopBtn.hidden = y < 360;
        });
      }
    }

    on(document.getElementById("lightbox-close"), "click", closeLightbox);
    on(document.getElementById("lightbox-close-bg"), "click", closeLightbox);
    on(document.getElementById("content-max-close"), "click", closeMaximizeModal);
    on(document.getElementById("content-max-backdrop"), "click", closeMaximizeModal);

    // Delegação interativa dentro do Modal Maximizado (abas, siglas, mini-caso)
    const maxBodyEl = document.getElementById("content-max-body");
    on(maxBodyEl, "click", (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== "function") return;
      const lvlTab = target.closest("[data-level-tab]");
      if (lvlTab) {
        const scope = lvlTab.closest(".resumo-topic-card") || maxBodyEl;
        const key = lvlTab.getAttribute("data-level-tab");
        scope.querySelectorAll("[data-level-tab]").forEach((b) => {
          const act = b === lvlTab;
          b.classList.toggle("is-active", act);
          b.setAttribute("aria-selected", act ? "true" : "false");
        });
        scope.querySelectorAll("[data-level-pane]").forEach((p) => {
          p.hidden = p.getAttribute("data-level-pane") !== key;
        });
        return;
      }
      const visTab = target.closest("[data-vis-tab]");
      if (visTab) {
        const vScope = visTab.closest(".study-visual-pane") || maxBodyEl;
        const vKey = visTab.getAttribute("data-vis-tab");
        vScope.querySelectorAll("[data-vis-tab]").forEach((b) => {
          const act = b === visTab;
          b.classList.toggle("is-active", act);
          b.setAttribute("aria-selected", act ? "true" : "false");
        });
        vScope.querySelectorAll("[data-vis-pane]").forEach((p) => {
          p.hidden = p.getAttribute("data-vis-pane") !== vKey;
        });
        return;
      }
      const acrBtn = target.closest("[data-acronym-toggle]");
      if (acrBtn) {
        const acrBox = acrBtn.closest(".acronym-box");
        const grid = acrBox ? acrBox.querySelector(".acronym-grid") : null;
        if (grid) {
          grid.hidden = !grid.hidden;
          acrBtn.setAttribute("aria-expanded", String(!grid.hidden));
          const lbl = acrBtn.querySelector("[data-acronym-lbl]");
          if (lbl) lbl.textContent = grid.hidden ? "Mostrar legendas" : "Ocultar legendas";
        }
        return;
      }
      const figTrig = target.closest("[data-inline-fig-src]");
      if (figTrig) {
        openLightbox({
          src: figTrig.getAttribute("data-inline-fig-src") || "",
          title: figTrig.getAttribute("data-inline-fig-title") || "",
          caption: figTrig.getAttribute("data-inline-fig-caption") || "",
          license: figTrig.getAttribute("data-inline-fig-license") || "",
        });
      }
    });

    const brandHome = document.getElementById("brand-home");
    const goBrandHome = () => {
      if (isMobileViewport()) mobileDrawerOpen = false;
      currentView = getDefaultLandingView();
      renderAll();
    };
    on(brandHome, "click", goBrandHome);
    on(brandHome, "keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        goBrandHome();
      }
    });

    hasBooted = true;
    renderAll();
    updateFocusReadProgress();
    syncTopbarHeightVar();
    if (typeof setTimeout === "function") {
      setTimeout(syncTopbarHeightVar, 60);
    }
  }

  global.StudyEngine = {
    boot,
    renderAll,
    openWeek,
    openResumos,
    openEstudos,
    openQuickStudy,
    openFlashcards,
    openSimulados,
    openPlugin,
    openQuickNav,
    goBack,
    openImageLightbox: openLightbox,
    openMaximizeModal,
    closeMaximizeModal,
    announceStatus,
    renderSidebar,
    setFocusMode: applyFocusMode,
    setVerticalLayout,
    isVerticalLayout,
    setStudyWidth,
    getStudyWidth,
    renderStudyWidthControlHtml,
    bindStudyWidthControls,
    isSafariMac,
  };
})(window);
