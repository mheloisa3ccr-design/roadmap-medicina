/**
 * state.js — Persistent study state (progress, SRS flashcards, notes, custom extensions)
 */
(function (global) {
  "use strict";

  const STORAGE_KEY = "clinmed_roadmap_state_v1";

  const defaultState = {
    theme: "dark",
    sidebarCollapsed: null,
    roadmapGrouping: "blocks",
    completedTopics: {},      // topicId -> true
    completedWeeks: {},       // "area::week" -> true
    completedDailyTasks: {},  // dailyTaskId -> true
    completedObjectives: {},  // objectiveId -> true
    srsCards: {},             // cardId -> { intervalDays, ease, reps, reviews, lapses, dueAt, lastRating, lastAt }
    quizHistory: [],          // { id, date, mode, kind, areaId, week, score, total, durationSec, breakdown, areaBreakdown }
    wrongQuestionIds: {},     // questionId -> count
    questionStats: {},        // questionId -> { areaId, week, attempts, correct, wrong, lastCorrect, lastAt, mode }
    notes: {},                // "area::week" -> string
    customExtensions: [],     // array of user JSON extension bundles
  };

  function cloneDefault() {
    return JSON.parse(JSON.stringify(defaultState));
  }

  function normalizeState(parsed) {
    const merged = Object.assign({}, cloneDefault(), parsed && typeof parsed === "object" ? parsed : {});
    if (!merged.completedTopics || typeof merged.completedTopics !== "object") merged.completedTopics = {};
    if (!merged.completedWeeks || typeof merged.completedWeeks !== "object") merged.completedWeeks = {};
    if (!merged.completedDailyTasks || typeof merged.completedDailyTasks !== "object") merged.completedDailyTasks = {};
    if (!merged.completedObjectives || typeof merged.completedObjectives !== "object") merged.completedObjectives = {};
    if (!merged.srsCards || typeof merged.srsCards !== "object") merged.srsCards = {};
    if (!merged.wrongQuestionIds || typeof merged.wrongQuestionIds !== "object") merged.wrongQuestionIds = {};
    if (!merged.questionStats || typeof merged.questionStats !== "object") merged.questionStats = {};
    if (!merged.notes || typeof merged.notes !== "object") merged.notes = {};
    if (!Array.isArray(merged.quizHistory)) merged.quizHistory = [];
    if (!Array.isArray(merged.customExtensions)) merged.customExtensions = [];
    return merged;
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
      meta.setAttribute("content", theme === "light" ? "#f3f5f3" : "#131819");
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Could not persist state:", e);
    }
  }

  const StudyState = {
    get: () => state,

    setTheme(theme) {
      state.theme = theme;
      document.documentElement.setAttribute("data-theme", theme);
      syncThemeColorMeta(theme);
      saveState();
    },

    setPreference(key, value) {
      if (key !== "sidebarCollapsed" && key !== "roadmapGrouping") return;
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
      if (isCorrect) {
        delete state.wrongQuestionIds[questionId];
      } else {
        state.wrongQuestionIds[questionId] = (state.wrongQuestionIds[questionId] || 0) + 1;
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

    addCustomExtension(bundle) {
      state.customExtensions.push(bundle);
      saveState();
    },

    getCustomExtensions() {
      return state.customExtensions || [];
    },

    exportAll() {
      return JSON.stringify(state, null, 2);
    },

    importAll(jsonStr) {
      const parsed = JSON.parse(jsonStr);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Backup JSON deve ser um objeto válido.");
      }
      state = normalizeState(parsed);
      saveState();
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
