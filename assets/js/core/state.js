/**
 * state.js — Persistent study state (progress, SRS flashcards, notes, custom extensions)
 */
(function (global) {
  "use strict";

  const STORAGE_KEY = "clinmed_roadmap_state_v1";
  const MARKS_KEY = "clinmed_resumo_marks_v1";
  const listeners = [];

  const defaultState = {
    theme: "dark",
    sidebarCollapsed: null,
    roadmapGrouping: "blocks",
    focusMode: false,
    verticalLayout: "auto",
    studyWidth: "padrao",
    completedTopics: {},      // topicId -> true
    completedWeeks: {},       // "area::week" -> true
    completedDailyTasks: {},  // dailyTaskId -> true
    completedObjectives: {},  // objectiveId -> true
    srsCards: {},             // cardId -> { intervalDays, ease, reps, reviews, lapses, dueAt, lastRating, lastAt }
    quizHistory: [],          // { id, date, mode, kind, areaId, week, score, total, durationSec, breakdown, areaBreakdown }
    wrongQuestionIds: {},     // questionId -> count
    questionStats: {},        // questionId -> { areaId, week, attempts, correct, wrong, lastCorrect, lastAt, mode }
    sundayCarryoverQuestions: {},   // qId -> { id, areaId, week, dayId, addedAt, source }
    sundayCarryoverFlashcards: {},  // fcId -> { id, areaId, week, dayId, addedAt, source }
    saturdaySimilarQuestions: {},   // simQId -> { id, fromWrongId, areaId, week, addedAt }
    notes: {},                // "area::week" -> string
    customExtensions: [],     // array of user JSON extension bundles
  };

  function isSafeKey(k) {
    if (typeof k !== "string" || !k || k.length > 160) return false;
    return k !== "__proto__" && k !== "constructor" && k !== "prototype";
  }

  function sanitizeBoolMap(obj) {
    const out = {};
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
    const keys = Object.keys(obj);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (isSafeKey(k) && obj[k] === true) {
        out[k] = true;
      }
    }
    return out;
  }

  function sanitizeCountMap(obj) {
    const out = {};
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
    const keys = Object.keys(obj);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (!isSafeKey(k)) continue;
      const n = Number(obj[k]);
      if (isFinite(n) && n > 0) out[k] = Math.floor(n);
    }
    return out;
  }

  function sanitizeNotesMap(obj) {
    const out = {};
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
    const keys = Object.keys(obj);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (!isSafeKey(k)) continue;
      if (typeof obj[k] === "string" && obj[k]) {
        out[k] = obj[k].slice(0, 20000);
      }
    }
    return out;
  }

  function sanitizePlainObjectMap(obj) {
    const out = {};
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
    const keys = Object.keys(obj);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (!isSafeKey(k)) continue;
      const val = obj[k];
      if (!val || typeof val !== "object" || Array.isArray(val)) continue;
      const cleanEntry = {};
      const subKeys = Object.keys(val);
      for (let j = 0; j < subKeys.length; j++) {
        const sk = subKeys[j];
        if (!isSafeKey(sk)) continue;
        cleanEntry[sk] = val[sk];
      }
      out[k] = cleanEntry;
    }
    return out;
  }

  function sanitizeResumoMarks(list) {
    if (!Array.isArray(list)) return [];
    const out = [];
    for (let i = 0; i < list.length && out.length < 1000; i++) {
      const it = list[i];
      if (!it || typeof it !== "object" || !it.topicId || !it.text) continue;
      const tid = String(it.topicId).slice(0, 120);
      const txt = String(it.text).slice(0, 2000);
      if (!isSafeKey(tid) || !txt) continue;
      const st = it.style;
      const safeStyle =
        st === "highlight" || st === "bold" || st === "underline" || st === "bold-underline"
          ? st
          : "highlight";
      out.push({ topicId: tid, text: txt, style: safeStyle });
    }
    return out;
  }

  function cloneDefault() {
    return JSON.parse(JSON.stringify(defaultState));
  }

  function normalizeState(parsed) {
    const p = parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    const out = cloneDefault();
    out.theme = p.theme === "light" || p.theme === "ocean" ? p.theme : "dark";
    out.sidebarCollapsed = typeof p.sidebarCollapsed === "boolean" ? p.sidebarCollapsed : null;
    out.roadmapGrouping = p.roadmapGrouping === "week_matrix" ? "week_matrix" : "blocks";
    out.focusMode = p.focusMode === true;
    out.verticalLayout = (p.verticalLayout === "on" || p.verticalLayout === "off") ? p.verticalLayout : "auto";
    out.studyWidth = (p.studyWidth === "amplo" || p.studyWidth === "tela_cheia") ? p.studyWidth : "padrao";
    out.completedTopics = sanitizeBoolMap(p.completedTopics);
    out.completedWeeks = sanitizeBoolMap(p.completedWeeks);
    out.completedDailyTasks = sanitizeBoolMap(p.completedDailyTasks);
    out.completedObjectives = sanitizeBoolMap(p.completedObjectives);
    out.wrongQuestionIds = sanitizeCountMap(p.wrongQuestionIds);
    out.srsCards = sanitizePlainObjectMap(p.srsCards);
    out.questionStats = sanitizePlainObjectMap(p.questionStats);
    out.sundayCarryoverQuestions = sanitizePlainObjectMap(p.sundayCarryoverQuestions);
    out.sundayCarryoverFlashcards = sanitizePlainObjectMap(p.sundayCarryoverFlashcards);
    out.saturdaySimilarQuestions = sanitizePlainObjectMap(p.saturdaySimilarQuestions);
    out.notes = sanitizeNotesMap(p.notes);
    out.quizHistory = Array.isArray(p.quizHistory)
      ? p.quizHistory.filter(function (h) { return h && typeof h === "object" && !Array.isArray(h); }).slice(0, 200)
      : [];
    out.customExtensions = Array.isArray(p.customExtensions)
      ? p.customExtensions.filter(function (ex) { return ex && typeof ex === "object" && !Array.isArray(ex); }).slice(0, 50)
      : [];
    return out;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      return normalizeState(JSON.parse(raw));
    } catch (_e) {
      return cloneDefault();
    }
  }

  function syncThemeColorMeta(theme) {
    var meta = document.getElementById("meta-theme-color");
    if (meta) {
      var color = theme === "light" ? "#f3f5f3" : (theme === "ocean" ? "#0e141b" : "#131819");
      meta.setAttribute("content", color);
    }
  }

  let state = loadState();

  function saveState(silent) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Could not persist state:", e);
    }
    if (!silent) {
      listeners.slice().forEach(function (fn) {
        try {
          fn(state);
        } catch (_e) {}
      });
    }
  }

  const StudyState = {
    get: () => state,

    setTheme(theme) {
      var safeTheme = theme === "light" || theme === "ocean" ? theme : "dark";
      state.theme = safeTheme;
      document.documentElement.setAttribute("data-theme", safeTheme);
      syncThemeColorMeta(safeTheme);
      saveState();
    },

    setPreference(key, value) {
      if (key !== "sidebarCollapsed" && key !== "roadmapGrouping" && key !== "focusMode" && key !== "verticalLayout" && key !== "studyWidth") return;
      state[key] = value;
      saveState();
    },

    getPreference(key, fallback) {
      return state[key] !== undefined && state[key] !== null ? state[key] : fallback;
    },

    toggleTopic(topicId) {
      if (state.completedTopics[topicId]) delete state.completedTopics[topicId];
      else state.completedTopics[topicId] = true;
      saveState();
      return !!state.completedTopics[topicId];
    },

    isTopicDone(topicId) {
      return !!state.completedTopics[topicId];
    },

    toggleWeekDone(weekKey) {
      if (state.completedWeeks[weekKey]) delete state.completedWeeks[weekKey];
      else state.completedWeeks[weekKey] = true;
      saveState();
      return !!state.completedWeeks[weekKey];
    },

    isWeekDone(weekKey) {
      return !!state.completedWeeks[weekKey];
    },

    toggleDailyTask(taskId) {
      if (state.completedDailyTasks[taskId]) delete state.completedDailyTasks[taskId];
      else state.completedDailyTasks[taskId] = true;
      saveState();
      return !!state.completedDailyTasks[taskId];
    },

    isDailyTaskDone(taskId) {
      return !!state.completedDailyTasks[taskId];
    },

    toggleObjective(objId) {
      if (!state.completedObjectives) state.completedObjectives = {};
      if (state.completedObjectives[objId]) delete state.completedObjectives[objId];
      else state.completedObjectives[objId] = true;
      saveState();
      return !!state.completedObjectives[objId];
    },

    isObjectiveDone(objId) {
      return !!(state.completedObjectives && state.completedObjectives[objId]);
    },

    rateFlashcard(cardId, rating) {
      // SM-2 inspired lightweight spaced repetition
      const prev = state.srsCards[cardId] || { intervalDays: 0, ease: 2.5, reps: 0 };
      let interval = 1;
      let ease = prev.ease;
      let reps = prev.reps;

      if (rating === "again") {
        reps = 0;
        interval = 0.01; // ~15 minutes
        ease = Math.max(1.3, ease - 0.2);
      } else if (rating === "hard") {
        reps += 1;
        interval = Math.max(1, prev.intervalDays * 1.2 || 1);
        ease = Math.max(1.3, ease - 0.15);
      } else if (rating === "good") {
        reps += 1;
        interval = reps === 1 ? 1 : reps === 2 ? 3 : Math.round(prev.intervalDays * ease);
      } else if (rating === "easy") {
        reps += 1;
        ease = Math.min(3.0, ease + 0.15);
        interval = reps === 1 ? 4 : Math.round((prev.intervalDays || 2) * ease * 1.3);
      }

      const dueAt = Date.now() + interval * 24 * 60 * 60 * 1000;
      const prevReviews = typeof prev.reviews === "number" ? prev.reviews : (prev.lastRating ? 1 : 0);
      const prevLapses = typeof prev.lapses === "number" ? prev.lapses : 0;
      const isLapse = rating === "again" || rating === "hard";
      state.srsCards[cardId] = {
        intervalDays: interval,
        ease,
        reps,
        reviews: prevReviews + 1,
        lapses: prevLapses + (isLapse ? 1 : 0),
        dueAt,
        lastRating: rating,
        lastAt: new Date().toISOString(),
      };
      if (state.sundayCarryoverFlashcards && state.sundayCarryoverFlashcards[cardId]) {
        delete state.sundayCarryoverFlashcards[cardId];
      }
      saveState();
      return state.srsCards[cardId];
    },

    getCardStatus(cardId) {
      return state.srsCards[cardId] || null;
    },

    saveNote(weekKey, text) {
      state.notes[weekKey] = text;
      saveState();
    },

    getNote(weekKey) {
      return state.notes[weekKey] || "";
    },

    recordQuizResult(entry) {
      state.quizHistory.unshift(Object.assign({}, entry, { date: new Date().toISOString() }));
      state.quizHistory = state.quizHistory.slice(0, 200);
      saveState();
    },

    markQuestionOutcome(questionId, isCorrect, meta) {
      if (!state.wrongQuestionIds) state.wrongQuestionIds = {};
      if (!state.questionStats) state.questionStats = {};
      if (!state.sundayCarryoverQuestions) state.sundayCarryoverQuestions = {};
      if (!state.saturdaySimilarQuestions) state.saturdaySimilarQuestions = {};
      if (state.sundayCarryoverQuestions[questionId]) {
        delete state.sundayCarryoverQuestions[questionId];
      }
      if (isCorrect) {
        delete state.wrongQuestionIds[questionId];
        if (state.saturdaySimilarQuestions[questionId]) {
          delete state.saturdaySimilarQuestions[questionId];
        }
      } else {
        state.wrongQuestionIds[questionId] = (state.wrongQuestionIds[questionId] || 0) + 1;
        if (global.StudyRoadmap && typeof global.StudyRoadmap.findSimilarQuestions === "function") {
          const excludeIds = [questionId].concat(Object.keys(state.saturdaySimilarQuestions));
          const similars = global.StudyRoadmap.findSimilarQuestions(questionId, excludeIds, 2);
          for (let sIdx = 0; sIdx < similars.length; sIdx++) {
            const sim = similars[sIdx];
            if (!sim || !isSafeKey(sim.id)) continue;
            state.saturdaySimilarQuestions[sim.id] = {
              id: sim.id,
              fromWrongId: questionId,
              areaId: sim.areaId || (meta && meta.areaId) || "",
              week: sim.week ? Number(sim.week) : ((meta && meta.week) ? Number(meta.week) : null),
              addedAt: new Date().toISOString(),
            };
          }
        }
      }
      const prev = state.questionStats[questionId] || {
        areaId: "",
        week: null,
        attempts: 0,
        correct: 0,
        wrong: 0,
      };
      const m = meta && typeof meta === "object" ? meta : {};
      state.questionStats[questionId] = {
        areaId: m.areaId || prev.areaId || "",
        week: m.week ? Number(m.week) : (prev.week || null),
        attempts: (prev.attempts || 0) + 1,
        correct: (prev.correct || 0) + (isCorrect ? 1 : 0),
        wrong: (prev.wrong || 0) + (isCorrect ? 0 : 1),
        lastCorrect: !!isCorrect,
        lastAt: new Date().toISOString(),
        mode: m.mode || prev.mode || "",
      };
      saveState();
    },

    addSundayCarryoverQuestions(items) {
      if (!Array.isArray(items) || !items.length) return;
      if (!state.sundayCarryoverQuestions) state.sundayCarryoverQuestions = {};
      let changed = false;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (!it || !isSafeKey(it.id)) continue;
        state.sundayCarryoverQuestions[it.id] = {
          id: it.id,
          areaId: it.areaId || "",
          week: it.week ? Number(it.week) : null,
          dayId: it.dayId || "",
          addedAt: it.addedAt || new Date().toISOString(),
          source: it.source || "Estudo Rápido",
        };
        changed = true;
      }
      if (changed) saveState();
    },

    resolveSundayCarryoverQuestion(qId) {
      if (state.sundayCarryoverQuestions && state.sundayCarryoverQuestions[qId]) {
        delete state.sundayCarryoverQuestions[qId];
        saveState();
      }
    },

    getSundayCarryoverQuestions(weekFilter) {
      const map = state.sundayCarryoverQuestions || {};
      const wk = weekFilter && weekFilter !== "all" ? Number(weekFilter) : null;
      return Object.keys(map)
        .map((k) => map[k])
        .filter((it) => it && it.id && (!wk || Number(it.week) === wk));
    },

    addSundayCarryoverFlashcards(items) {
      if (!Array.isArray(items) || !items.length) return;
      if (!state.sundayCarryoverFlashcards) state.sundayCarryoverFlashcards = {};
      let changed = false;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (!it || !isSafeKey(it.id)) continue;
        state.sundayCarryoverFlashcards[it.id] = {
          id: it.id,
          areaId: it.areaId || "",
          week: it.week ? Number(it.week) : null,
          dayId: it.dayId || "",
          addedAt: it.addedAt || new Date().toISOString(),
          source: it.source || "Estudo Rápido",
        };
        changed = true;
      }
      if (changed) saveState();
    },

    resolveSundayCarryoverFlashcard(fcId) {
      if (state.sundayCarryoverFlashcards && state.sundayCarryoverFlashcards[fcId]) {
        delete state.sundayCarryoverFlashcards[fcId];
        saveState();
      }
    },

    getSundayCarryoverFlashcards(weekFilter) {
      const map = state.sundayCarryoverFlashcards || {};
      const wk = weekFilter && weekFilter !== "all" ? Number(weekFilter) : null;
      return Object.keys(map)
        .map((k) => map[k])
        .filter((it) => it && it.id && (!wk || Number(it.week) === wk));
    },

    addSaturdaySimilarQuestions(items) {
      if (!Array.isArray(items) || !items.length) return;
      if (!state.saturdaySimilarQuestions) state.saturdaySimilarQuestions = {};
      let changed = false;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (!it || !isSafeKey(it.id)) continue;
        state.saturdaySimilarQuestions[it.id] = {
          id: it.id,
          fromWrongId: it.fromWrongId || "",
          areaId: it.areaId || "",
          week: it.week ? Number(it.week) : null,
          addedAt: it.addedAt || new Date().toISOString(),
        };
        changed = true;
      }
      if (changed) saveState();
    },

    resolveSaturdaySimilarQuestion(qId) {
      if (state.saturdaySimilarQuestions && state.saturdaySimilarQuestions[qId]) {
        delete state.saturdaySimilarQuestions[qId];
        saveState();
      }
    },

    getSaturdaySimilarQuestions(weekFilter) {
      const map = state.saturdaySimilarQuestions || {};
      const wk = weekFilter && weekFilter !== "all" ? Number(weekFilter) : null;
      return Object.keys(map)
        .map((k) => map[k])
        .filter((it) => it && it.id && (!wk || Number(it.week) === wk));
    },

    addCustomExtension(bundle) {
      state.customExtensions.push(bundle);
      saveState();
    },

    getCustomExtensions() {
      return state.customExtensions || [];
    },

    exportAll() {
      var marks = [];
      try {
        var rawMarks = localStorage.getItem(MARKS_KEY);
        var parsedMarks = rawMarks ? JSON.parse(rawMarks) : [];
        if (Array.isArray(parsedMarks)) marks = parsedMarks;
      } catch (_e) {}
      return JSON.stringify(Object.assign({}, state, { resumoMarks: marks }), null, 2);
    },

    importAll(jsonStr) {
      if (typeof jsonStr !== "string" || jsonStr.length > 2000000) {
        throw new Error("Backup JSON excede o tamanho máximo permitido (2 MB).");
      }
      const parsed = JSON.parse(jsonStr);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Backup JSON deve ser um objeto válido.");
      }
      if (Array.isArray(parsed.resumoMarks)) {
        try {
          localStorage.setItem(MARKS_KEY, JSON.stringify(sanitizeResumoMarks(parsed.resumoMarks)));
        } catch (_e) {}
      }
      state = normalizeState(parsed);
      saveState();
      return state;
    },

    subscribe(fn) {
      if (typeof fn !== "function") return function () {};
      listeners.push(fn);
      return function () {
        var idx = listeners.indexOf(fn);
        if (idx !== -1) listeners.splice(idx, 1);
      };
    },

    replaceFromCloud(parsedState) {
      state = normalizeState(parsedState);
      if (typeof document !== "undefined" && document.documentElement) {
        document.documentElement.setAttribute("data-theme", state.theme || "dark");
        syncThemeColorMeta(state.theme || "dark");
      }
      saveState(true);
      return state;
    },

    resetProgress() {
      const exts = state.customExtensions;
      const savedTheme = state.theme;
      const savedSidebar = state.sidebarCollapsed;
      const savedGrouping = state.roadmapGrouping;
      state = cloneDefault();
      state.customExtensions = exts;
      if (savedTheme) state.theme = savedTheme;
      if (typeof savedSidebar === "boolean") state.sidebarCollapsed = savedSidebar;
      if (savedGrouping) state.roadmapGrouping = savedGrouping;
      saveState();
    },
  };

  global.StudyState = StudyState;
})(window);
