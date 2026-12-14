/**
 * registry.js — Core Open-Closed Principle (OCP) Registry
 *
 * CLOSED for modification: core engine reads exclusively from this registry.
 * OPEN for extension: any module in data/modules/*.js, data/simulados/*.js,
 * assets/js/plugins/*.js, or user-imported JSON extensions registers via
 * StudyRoadmap.register* without altering core files.
 */
(function (global) {
  "use strict";

  const _areas = new Map();       // id -> areaSpec
  const _blocks = new Map();      // id -> blockSpec { id, title, subtitle, areaIds[] }
  const _weeks = new Map();       // `${areaId}::${weekNumber}` -> weekSpec
  const _flashcards = [];         // { id, areaId, week, front, back, tag, source }
  const _quickFlashcards = [];    // Exclusive Estudo Rápido flashcards (no overlap with _flashcards)
  const _quizQuestions = [];      // { id, areaId, week, stem, options, answerIndex, explanation, source, tag }
  const _examQuestions = [];      // Residency 2020+ curated questions
  const _discardedLog = [];       // Audit log of annulled / guideline-outdated questions
  const _tabPlugins = [];         // { id, label, icon, render(container, api) }
  const _weekDecorators = [];     // fn(weekSpec, container, api) -> appends custom UI blocks
  const _sourcesCatalog = [];     // Extracted open-source guidelines & references
  const _topicGuides = new Map();   // topicId -> first-contact didactic guide
  const _studyGoals = new Map();    // `${areaId}::${weekNumber}` -> { dailyOutcomes, weeklyOutcomes }
  let _journeyProfile = null;       // Projeto Medicina 1-12 journey metadata (OCP)
  let _residencyObservatory = null; // Observatório Nacional de Residência Médica 2020-2026 (OCP)

  function ensureWeek(areaId, weekNumber) {
    const key = `${areaId}::${weekNumber}`;
    if (!_weeks.has(key)) {
      _weeks.set(key, {
        key,
        areaId,
        weekNumber,
        title: `Semana ${weekNumber}`,
        subtitle: "",
        practicalActivity: "",
        references: [],
        topics: [],
        tables: [],
        clinicalPearls: [],
        images: [],
        extractedExcerpts: [],
        dailyPlan: [],
      });
    }
    return _weeks.get(key);
  }

  const StudyRoadmap = {
    version: "1.0.0-ocp",

    registerBlock(blockSpec) {
      if (!blockSpec || !blockSpec.id) return;
      const existing = _blocks.get(blockSpec.id) || { areaIds: [] };
      const mergedAreas = Array.from(new Set([...(existing.areaIds || []), ...(blockSpec.areaIds || [])]));
      _blocks.set(blockSpec.id, { ...existing, ...blockSpec, areaIds: mergedAreas });
    },

    registerArea(areaSpec) {
      if (!areaSpec || !areaSpec.id) return;
      const prev = _areas.get(areaSpec.id) || {};
      _areas.set(areaSpec.id, { ...prev, ...areaSpec });
    },

    registerWeek(weekSpec) {
      if (!weekSpec || !weekSpec.areaId || !weekSpec.weekNumber) return;
      const w = ensureWeek(weekSpec.areaId, weekSpec.weekNumber);
      if (weekSpec.title) w.title = weekSpec.title;
      if (weekSpec.subtitle) w.subtitle = weekSpec.subtitle;
      if (weekSpec.practicalActivity) w.practicalActivity = weekSpec.practicalActivity;
      if (Array.isArray(weekSpec.references)) {
        w.references = [...w.references, ...weekSpec.references];
      }
      if (Array.isArray(weekSpec.topics)) {
        w.topics = [...w.topics, ...weekSpec.topics];
      }
      if (Array.isArray(weekSpec.tables)) {
        w.tables = [...w.tables, ...weekSpec.tables];
      }
      if (Array.isArray(weekSpec.clinicalPearls)) {
        w.clinicalPearls = [...w.clinicalPearls, ...weekSpec.clinicalPearls];
      }
      if (Array.isArray(weekSpec.images)) {
        w.images = [...w.images, ...weekSpec.images];
      }
      if (Array.isArray(weekSpec.extractedExcerpts)) {
        w.extractedExcerpts = [...w.extractedExcerpts, ...weekSpec.extractedExcerpts];
      }
      if (Array.isArray(weekSpec.dailyPlan)) {
        w.dailyPlan = weekSpec.dailyPlan;
      }
    },

    registerFlashcards(areaId, weekNumber, cards) {
      if (!Array.isArray(cards)) return;
      cards.forEach((c, idx) => {
        if (!c) return;
        const entry = {
          id: c.id || `${areaId}_w${weekNumber}_fc_${_flashcards.length + idx + 1}`,
          areaId: c.areaId || areaId,
          week: c.week || weekNumber,
          dayId: c.dayId || "",
          front: c.front,
          back: c.back,
          tag: c.tag || "Conceito-Chave",
          source: c.source || "",
        };
        if (c.id) {
          const exIdx = _flashcards.findIndex((item) => item.id === c.id);
          if (exIdx >= 0) {
            _flashcards[exIdx] = entry;
            return;
          }
        }
        _flashcards.push(entry);
      });
    },

    registerQuizQuestions(areaId, weekNumber, questions) {
      if (!Array.isArray(questions)) return;
      questions.forEach((q, idx) => {
        if (!q) return;
        const entry = {
          id: q.id || `${areaId}_w${weekNumber}_qz_${_quizQuestions.length + idx + 1}`,
          areaId: q.areaId || areaId,
          week: q.week || weekNumber,
          ...q,
        };
        if (q.id) {
          const exIdx = _quizQuestions.findIndex((item) => item.id === q.id);
          if (exIdx >= 0) {
            _quizQuestions[exIdx] = entry;
            return;
          }
        }
        _quizQuestions.push(entry);
      });
    },

    registerExamQuestions(questions) {
      if (!Array.isArray(questions)) return;
      questions.forEach((q) => {
        if (q && q.status === "valid") {
          if (q.id) {
            const exIdx = _examQuestions.findIndex((item) => item.id === q.id);
            if (exIdx >= 0) {
              _examQuestions[exIdx] = q;
              return;
            }
          }
          _examQuestions.push(q);
        }
      });
    },

    registerDiscardedLog(items) {
      if (!Array.isArray(items)) return;
      _discardedLog.push(...items);
    },

    registerSources(sources) {
      if (!Array.isArray(sources)) return;
      _sourcesCatalog.push(...sources);
    },

    registerTabPlugin(pluginSpec) {
      if (!pluginSpec || !pluginSpec.id || typeof pluginSpec.render !== "function") return;
      const idx = _tabPlugins.findIndex((p) => p.id === pluginSpec.id);
      if (idx >= 0) _tabPlugins[idx] = pluginSpec;
      else _tabPlugins.push(pluginSpec);
    },

    registerWeekDecorator(fn) {
      if (typeof fn === "function") _weekDecorators.push(fn);
    },

    registerTopicGuides(guidesMap) {
      if (!guidesMap || typeof guidesMap !== "object") return;
      Object.keys(guidesMap).forEach((topicId) => {
        const entry = guidesMap[topicId];
        if (!topicId || !entry || typeof entry !== "object") return;
        const prev = _topicGuides.get(topicId) || {};
        _topicGuides.set(topicId, Object.assign({}, prev, entry));
      });
    },

    registerStudyGoals(areaId, weekNumber, spec) {
      if (!areaId || !weekNumber || !spec || typeof spec !== "object") return;
      const num = Number(weekNumber);
      const key = `${areaId}::${num}`;
      const prev = _studyGoals.get(key) || {
        areaId,
        weekNumber: num,
        dailyOutcomes: {},
        weeklyOutcomes: [],
      };
      const mergedDaily = Object.assign({}, prev.dailyOutcomes, spec.dailyOutcomes || {});
      const mergedWeekly = Array.isArray(spec.weeklyOutcomes) && spec.weeklyOutcomes.length
        ? spec.weeklyOutcomes.slice()
        : prev.weeklyOutcomes;
      _studyGoals.set(key, {
        areaId,
        weekNumber: num,
        dailyOutcomes: mergedDaily,
        weeklyOutcomes: mergedWeekly,
      });
    },

    registerQuickFlashcards(areaId, weekNumber, cards) {
      if (!Array.isArray(cards)) return;
      cards.forEach((c, idx) => {
        if (!c) return;
        const entry = {
          id: c.id || `${areaId}_w${weekNumber}_qfc_${_quickFlashcards.length + idx + 1}`,
          areaId: c.areaId || areaId,
          week: Number(c.week || weekNumber),
          dayId: c.dayId || "",
          front: c.front,
          back: c.back,
          tag: c.tag || "Estudo Rápido",
          source: c.source || "",
        };
        if (c.id) {
          const exIdx = _quickFlashcards.findIndex((item) => item.id === c.id);
          if (exIdx >= 0) {
            _quickFlashcards[exIdx] = entry;
            return;
          }
        }
        _quickFlashcards.push(entry);
      });
    },

    registerJourney(spec) {
      if (!spec || typeof spec !== "object") return;
      _journeyProfile = Object.assign({}, _journeyProfile || {}, spec);
    },

    registerResidencyObservatory(spec) {
      if (!spec || typeof spec !== "object") return;
      const prev = _residencyObservatory || {};
      const next = Object.assign({}, prev, spec);
      const mergeById = function (baseArr, addArr) {
        if (!Array.isArray(addArr)) return Array.isArray(baseArr) ? baseArr : [];
        const map = new Map();
        (Array.isArray(baseArr) ? baseArr : []).forEach(function (item) {
          if (item && item.id) map.set(item.id, item);
        });
        addArr.forEach(function (item) {
          if (item && item.id) {
            map.set(item.id, Object.assign({}, map.get(item.id) || {}, item));
          }
        });
        return Array.from(map.values());
      };
      if (Array.isArray(spec.categories) || Array.isArray(prev.categories)) {
        next.categories = mergeById(prev.categories, spec.categories);
      }
      if (Array.isArray(spec.processes) || Array.isArray(prev.processes)) {
        next.processes = mergeById(prev.processes, spec.processes);
      }
      if (Array.isArray(spec.boardsAnalysis) || Array.isArray(prev.boardsAnalysis)) {
        next.boardsAnalysis = mergeById(prev.boardsAnalysis, spec.boardsAnalysis);
      }
      _residencyObservatory = next;
    },

    /**
     * Load a declarative JSON extension bundle (used for user extensions
     * saved in localStorage or uploaded via the UI).
     */
    applyExtensionBundle(bundle) {
      if (!bundle || typeof bundle !== "object" || Array.isArray(bundle)) return false;
      (bundle.blocks || []).forEach((b) => this.registerBlock(b));
      (bundle.areas || []).forEach((a) => this.registerArea(a));
      (bundle.weeks || []).forEach((w) => this.registerWeek(w));
      if (Array.isArray(bundle.flashcards)) {
        bundle.flashcards.forEach((c) => this.registerFlashcards(c.areaId, c.week || 1, [c]));
      }
      if (Array.isArray(bundle.quizQuestions)) {
        bundle.quizQuestions.forEach((q) => this.registerQuizQuestions(q.areaId, q.week || 1, [q]));
      }
      if (Array.isArray(bundle.examQuestions)) {
        this.registerExamQuestions(bundle.examQuestions);
      }
      if (bundle.topicGuides && typeof bundle.topicGuides === "object") {
        this.registerTopicGuides(bundle.topicGuides);
      }
      if (bundle.journey && typeof bundle.journey === "object") {
        this.registerJourney(bundle.journey);
      }
      if (bundle.residencyObservatory && typeof bundle.residencyObservatory === "object") {
        this.registerResidencyObservatory(bundle.residencyObservatory);
      }
      return true;
    },

    // Read-only accessors for the core engine
    getBlocks: () => Array.from(_blocks.values()),
    getAreas: () => Array.from(_areas.values()),
    getArea: (id) => _areas.get(id),
    getWeeksForArea: (areaId) =>
      Array.from(_weeks.values())
        .filter((w) => w.areaId === areaId)
        .sort((a, b) => a.weekNumber - b.weekNumber),
    getWeek: (areaId, weekNumber) => _weeks.get(`${areaId}::${weekNumber}`),
    getAllWeeks: () => Array.from(_weeks.values()),
    getFlashcards: (areaId = null, week = null, dayId = null) => {
      const normArea = areaId && areaId !== "all" ? areaId : null;
      const normWeek = week && week !== "all" ? Number(week) : null;
      const normDay = dayId && dayId !== "all" ? dayId : null;
      return _flashcards.filter((c) => {
        if (normArea && c.areaId !== normArea) return false;
        if (normWeek && c.week !== normWeek) return false;
        if (!normDay) return true;
        if (normDay === "sab") {
          return !c.dayId || c.dayId === "sab" || /^d[1-5]$/.test(c.dayId);
        }
        if (normDay === "sab_only") {
          return c.dayId === "sab";
        }
        return c.dayId === normDay;
      });
    },
    getQuickFlashcards: (areaId = null, week = null, dayId = null) => {
      const normArea = areaId && areaId !== "all" ? areaId : null;
      const normWeek = week && week !== "all" ? Number(week) : null;
      const normDay = dayId && dayId !== "all" && dayId !== "week" ? dayId : null;
      return _quickFlashcards.filter((c) => {
        if (normArea && c.areaId !== normArea) return false;
        if (normWeek && Number(c.week) !== normWeek) return false;
        if (!normDay) return true;
        return c.dayId === normDay;
      });
    },
    findSimilarQuestions: (sourceOrId, excludeIds = [], limit = 2) => {
      const unified = [..._quizQuestions, ..._examQuestions];
      let source = null;
      if (sourceOrId && typeof sourceOrId === "object") {
        source = sourceOrId;
      } else if (typeof sourceOrId === "string" && sourceOrId) {
        source = unified.find((item) => item && item.id === sourceOrId) || null;
      }
      if (!source) return [];
      const excl = new Set(Array.isArray(excludeIds) ? excludeIds : []);
      if (source.id) excl.add(source.id);

      const normToks = (str) => {
        const s = String(str || "").toLowerCase();
        const plain = typeof s.normalize === "function" ? s.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : s;
        return plain
          .replace(/[^a-z0-9]+/g, " ")
          .split(/\s+/)
          .filter((t) => t && t.length >= 4);
      };
      const srcToks = new Set(normToks(`${source.stem || ""} ${source.explanation || ""}`));
      const sameWeekPool = unified.filter(
        (c) => c && c.id && !excl.has(c.id) && c.areaId === source.areaId && (!source.week || Number(c.week) === Number(source.week))
      );
      const areaFallbackPool = sameWeekPool.length >= limit
        ? sameWeekPool
        : unified.filter((c) => c && c.id && !excl.has(c.id) && c.areaId === source.areaId);

      const ranked = areaFallbackPool.map((cand, idx) => {
        const candToks = normToks(`${cand.stem || ""} ${cand.explanation || ""}`);
        let overlap = 0;
        const seenTok = new Set();
        for (let i = 0; i < candToks.length; i++) {
          const tk = candToks[i];
          if (srcToks.has(tk) && !seenTok.has(tk)) {
            seenTok.add(tk);
            overlap++;
          }
        }
        const weekBonus = source.week && Number(cand.week) === Number(source.week) ? 100 : 0;
        return { cand, score: weekBonus + overlap, idx };
      });
      ranked.sort((a, b) => (b.score !== a.score ? b.score - a.score : a.idx - b.idx));
      return ranked.slice(0, limit).map((r) => r.cand);
    },
    getQuizQuestions: (areaId = null, week = null) =>
      _quizQuestions.filter(
        (q) => (!areaId || q.areaId === areaId) && (!week || q.week === Number(week))
      ),
    getExamQuestions: () => [..._examQuestions],
    getDiscardedLog: () => [..._discardedLog],
    getSources: () => [..._sourcesCatalog],
    getTabPlugins: () => [..._tabPlugins],
    getWeekDecorators: () => [..._weekDecorators],
    getTopicGuide: (topicId) => _topicGuides.get(topicId) || null,
    getAllTopicGuides: () => Array.from(_topicGuides.entries()),
    getStudyGoals: (areaId, weekNumber) => _studyGoals.get(`${areaId}::${Number(weekNumber)}`) || null,
    getAllStudyGoals: () => Array.from(_studyGoals.entries()),
    getJourney: () => _journeyProfile,
    getResidencyObservatory: () => _residencyObservatory,
  };

  global.StudyRoadmap = StudyRoadmap;
})(window);
