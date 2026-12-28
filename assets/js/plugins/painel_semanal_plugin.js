/**
 * painel_semanal_plugin.js — Aba Inicial OCP ("Início")
 *
 * Contém 3 módulos integrados em fluxo limpo (Princípio Open-Closed):
 *  1) Horário Semanal (08:00–12:00 | Almoço 12:00–14:00 | 14:00–20:00)
 *     atualizado dinamicamente conforme tópicos e tarefas diárias das 4 áreas são concluídos.
 *  2) Roteiro & Objetivos Diários / Semanais ("o que estudar hoje" +
 *     "o que saber ao final do dia" + "o que esperar ao final da semana").
 *  3) Relatório Completo & Meta ≥ 85% (questões diárias, flashcards SRS e simulados),
 *     com plano de ação priorizado do que melhorar.
 *
 * Compatível estritamente com ES2017 (Safari iOS 12+ / macOS WebKit).
 */
(function (global) {
  "use strict";

  var R = global.StudyRoadmap;
  if (!R || typeof R.registerTabPlugin !== "function") return;

  var TARGET_PCT = 85;
  var PREF_KEY = "clinmed_home_ui_v1";
  var CANONICAL_ORDER = ["cardiologia", "pneumologia", "endocrinologia", "nefrologia"];

  var ALL_DAYS = [
    { id: "d1", shortLabel: "Seg", fullLabel: "Segunda-feira" },
    { id: "d2", shortLabel: "Ter", fullLabel: "Terça-feira" },
    { id: "d3", shortLabel: "Qua", fullLabel: "Quarta-feira" },
    { id: "d4", shortLabel: "Qui", fullLabel: "Quinta-feira" },
    { id: "d5", shortLabel: "Sex", fullLabel: "Sexta-feira" },
    { id: "sab", shortLabel: "Sáb", fullLabel: "Sábado · Revisão" },
    { id: "dom", shortLabel: "Dom", fullLabel: "Domingo · Simulado 120Q" }
  ];

  var ROTEIRO_DAYS = [
    { id: "d1", shortLabel: "Seg", fullLabel: "Segunda-feira (D1)" },
    { id: "d2", shortLabel: "Ter", fullLabel: "Terça-feira (D2)" },
    { id: "d3", shortLabel: "Qua", fullLabel: "Quarta-feira (D3)" },
    { id: "d4", shortLabel: "Qui", fullLabel: "Quinta-feira (D4)" },
    { id: "d5", shortLabel: "Sex", fullLabel: "Sexta-feira (D5)" },
    { id: "sab", shortLabel: "Sáb", fullLabel: "Sábado · Revisão Consolidada" },
    { id: "semana", shortLabel: "Fechamento da Semana", fullLabel: "Fechamento Semanal · Metas das 4 Áreas" }
  ];

  var STOPWORDS = {
    para: true, com: true, sem: true, dos: true, das: true, nos: true, nas: true,
    por: true, pela: true, pelo: true, sobre: true, entre: true, como: true, mais: true,
    menos: true, revisao: true, revisar: true, estudar: true, dominar: true, aplicar: true,
    memorizar: true, comparar: true, diferenciar: true, fixar: true, resolver: true,
    questoes: true, area: true, semana: true, dia: true, abordagem: true, manejo: true,
    clinico: true, clinica: true, diagnostico: true, tratamento: true, criterios: true,
    avaliacao: true, paciente: true, pacientes: true, principais: true, uso: true,
    tabela: true, flashcards: true, srs: true, resumo: true, consolidar: true
  };

  var SHORT_CLINICAL_TOKENS = {
    ic: true, tb: true, pa: true, dm: true, hd: true, dp: true, tx: true,
    cr: true, ph: true, fe: true, bk: true, na: true, k: true, ca: true
  };

  var selectedWeek = 1;
  var selectedSubTab = "horario"; // horario | roteiro | relatorio
  var selectedDay = "d1";
  var roteiroDay = "d1";
  var showAllDays = false;
  var hideSemesters = false;
  var slotRegistry = {};

  function loadUiState() {
    try {
      if (!global.localStorage) return;
      var raw = global.localStorage.getItem(PREF_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (p && p.w >= 1 && p.w <= 4) selectedWeek = p.w;
      if (p && (p.tab === "horario" || p.tab === "roteiro" || p.tab === "relatorio")) selectedSubTab = p.tab;
      if (p && ALL_DAYS.some(function (x) { return x.id === p.d; })) selectedDay = p.d;
      if (p && ROTEIRO_DAYS.some(function (x) { return x.id === p.rd; })) roteiroDay = p.rd;
      if (p && typeof p.allDays === "boolean") showAllDays = p.allDays;
      if (p && typeof p.hideSemesters === "boolean") hideSemesters = p.hideSemesters;
    } catch (e) {}
  }

  function saveUiState() {
    try {
      if (!global.localStorage) return;
      global.localStorage.setItem(PREF_KEY, JSON.stringify({
        w: selectedWeek,
        tab: selectedSubTab,
        d: selectedDay,
        rd: roteiroDay,
        allDays: showAllDays,
        hideSemesters: hideSemesters
      }));
    } catch (e) {}
  }

  loadUiState();

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeText(str) {
    var safe = String(str || "");
    if (typeof safe.normalize === "function") {
      return safe.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    }
    return safe.toLowerCase();
  }

  function tokenize(str) {
    var clean = normalizeText(str).replace(/[^a-z0-9+]+/g, " ");
    var parts = clean.split(/\s+/);
    var seen = {};
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var tok = parts[i].replace(/\+/g, "");
      if (!tok) continue;
      if (tok.length < 3 && !SHORT_CLINICAL_TOKENS[tok]) continue;
      if (STOPWORDS[tok] || seen[tok]) continue;
      seen[tok] = true;
      out.push(tok);
    }
    return out;
  }

  function scoreOverlap(dayTokens, targetStr) {
    if (!dayTokens.length || !targetStr) return 0;
    var normTarget = " " + normalizeText(targetStr).replace(/[^a-z0-9]+/g, " ") + " ";
    var score = 0;
    for (var i = 0; i < dayTokens.length; i++) {
      var tok = dayTokens[i];
      if (normTarget.indexOf(" " + tok + " ") !== -1) {
        score += 2;
      } else if (tok.length >= 4 && normTarget.indexOf(tok) !== -1) {
        score += 1;
      }
    }
    return score;
  }

  function getOrderedAreas(api) {
    var all = api.getAreas();
    var byId = {};
    var i;
    for (i = 0; i < all.length; i++) {
      byId[all[i].id] = all[i];
    }
    var ordered = [];
    for (i = 0; i < CANONICAL_ORDER.length; i++) {
      if (byId[CANONICAL_ORDER[i]]) ordered.push(byId[CANONICAL_ORDER[i]]);
    }
    for (i = 0; i < all.length; i++) {
      if (CANONICAL_ORDER.indexOf(all[i].id) === -1) ordered.push(all[i]);
    }
    return ordered;
  }

  function findDayEntry(week, dayId) {
    var plan = week && Array.isArray(week.dailyPlan) ? week.dailyPlan : [];
    for (var i = 0; i < plan.length; i++) {
      if (plan[i] && plan[i].dayId === dayId) return plan[i];
    }
    return null;
  }

  function matchTopicsForDay(week, dayEntry, dayIdx) {
    var topics = week && Array.isArray(week.topics) ? week.topics : [];
    if (!topics.length) return [];

    var regularTopics = [];
    var dayBoundTopics = [];
    var i;
    for (i = 0; i < topics.length; i++) {
      var tp = topics[i];
      if (tp && tp.dayId) {
        if (dayEntry && tp.dayId === dayEntry.dayId) dayBoundTopics.push(tp);
      } else {
        regularTopics.push(tp);
      }
    }

    if (!regularTopics.length) return dayBoundTopics.length ? dayBoundTopics : topics.slice(0, 2);
    if (!dayEntry) return regularTopics.slice(0, 2);

    var taskTexts = [];
    var tasks = Array.isArray(dayEntry.tasks) ? dayEntry.tasks : [];
    for (i = 0; i < tasks.length; i++) {
      if (tasks[i] && tasks[i].id && tasks[i].id.indexOf("_q10") !== -1) continue;
      if (tasks[i] && tasks[i].text) taskTexts.push(tasks[i].text);
    }
    var dayTokens = tokenize((dayEntry.focus || "") + " " + taskTexts.join(" "));

    var scored = [];
    for (i = 0; i < regularTopics.length; i++) {
      var t = regularTopics[i];
      var titleScore = scoreOverlap(dayTokens, (t.title || "") + " " + (t.tag || "")) * 3;
      var summaryScore = scoreOverlap(dayTokens, t.summary || "") * 1.5;
      var bulletsText = Array.isArray(t.bullets) ? t.bullets.join(" ") : "";
      var detailScore = scoreOverlap(dayTokens, bulletsText + " " + (t.alert || ""));
      var posDenom = regularTopics.length > 1 ? regularTopics.length - 1 : 1;
      var dayRatio = dayIdx / 4;
      var topRatio = i / posDenom;
      var posAffinity = (1 - Math.abs(dayRatio - topRatio)) * 1.6;
      var total = titleScore + summaryScore + detailScore + posAffinity;
      scored.push({ topic: t, score: total, index: i });
    }

    scored.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.index - b.index;
    });

    var chosen = [scored[0].topic];
    if (scored.length > 1) {
      var second = scored[1];
      if (second.score >= scored[0].score * 0.42 && second.score >= 2.5) {
        chosen.push(second.topic);
      }
    }
    return chosen.concat(dayBoundTopics);
  }

  function isTaskDone(taskId) {
    return global.StudyState && typeof global.StudyState.isDailyTaskDone === "function"
      ? global.StudyState.isDailyTaskDone(taskId)
      : false;
  }

  function isTopicDone(topicId) {
    return global.StudyState && typeof global.StudyState.isTopicDone === "function"
      ? global.StudyState.isTopicDone(topicId)
      : false;
  }

  function isObjDone(objId) {
    return global.StudyState && typeof global.StudyState.isObjectiveDone === "function"
      ? global.StudyState.isObjectiveDone(objId)
      : false;
  }

  function formatDurationShort(minutes) {
    var h = Math.floor(minutes / 60);
    var m = minutes % 60;
    if (h > 0 && m > 0) return h + "h " + m + "m";
    if (h > 0) return h + "h";
    return m + " min";
  }

  /* ======================= HORÁRIO SEMANAL (08H–20H) ======================= */
  function evaluateSlotCompletion(slot) {
    if (slot.isBreak) {
      return { done: false, partial: false, doneUnits: 0, totalUnits: 0 };
    }
    var taskIds = slot.taskIds || [];
    var topicIds = slot.topicIds || [];
    var totalUnits = taskIds.length + topicIds.length;
    var doneUnits = 0;
    var i;
    for (i = 0; i < taskIds.length; i++) {
      if (isTaskDone(taskIds[i])) doneUnits++;
    }
    for (i = 0; i < topicIds.length; i++) {
      if (isTopicDone(topicIds[i])) doneUnits++;
    }
    if (totalUnits === 0 && slot.fallbackTaskId) {
      totalUnits = 1;
      if (isTaskDone(slot.fallbackTaskId)) doneUnits = 1;
    }
    var allDone = totalUnits > 0 && doneUnits === totalUnits;
    var partial = !allDone && doneUnits > 0;
    return { done: allDone, partial: partial, doneUnits: doneUnits, totalUnits: totalUnits };
  }

  function buildDaySlots(api, orderedAreas, weekNum, dayId) {
    var areaMap = {};
    var i;
    for (i = 0; i < orderedAreas.length; i++) {
      areaMap[orderedAreas[i].id] = orderedAreas[i];
    }

    var weekdayMeta = [
      { time: "08:00 – 09:50", mins: 110, areaId: "cardiologia" },
      { time: "09:50 – 10:10", mins: 20, breakTitle: "Pausa Curta · Hidratação e Descanso Visual", breakDesc: "20 min de descanso antes do próximo bloco da manhã." },
      { time: "10:10 – 12:00", mins: 110, areaId: "pneumologia" },
      { time: "12:00 – 14:00", mins: 120, isLunch: true, breakTitle: "Almoço & Descanso (12h às 14h)", breakDesc: "Intervalo obrigatório de 2 horas para refeição, repouso e consolidação da memória." },
      { time: "14:00 – 15:50", mins: 110, areaId: "endocrinologia" },
      { time: "15:50 – 16:10", mins: 20, breakTitle: "Pausa Curta · Café e Alongamento", breakDesc: "20 min para recuperar o foco antes da Nefrologia e da bateria de questões." },
      { time: "16:10 – 18:00", mins: 110, areaId: "nefrologia" }
    ];

    var slots = [];
    var dayIdxMap = { d1: 0, d2: 1, d3: 2, d4: 3, d5: 4 };

    if (dayId in dayIdxMap) {
      var dIdx = dayIdxMap[dayId];
      for (i = 0; i < weekdayMeta.length; i++) {
        var meta = weekdayMeta[i];
        if (!meta.areaId) {
          slots.push({
            id: "w" + weekNum + "_" + dayId + "_brk_" + i,
            time: meta.time,
            mins: meta.mins,
            isBreak: true,
            isLunch: !!meta.isLunch,
            title: meta.breakTitle,
            subtitle: meta.breakDesc
          });
          continue;
        }
        var area = areaMap[meta.areaId];
        var wk = api.getWeek(meta.areaId, weekNum);
        var dayEntry = findDayEntry(wk, dayId);
        var matchedTopics = matchTopicsForDay(wk, dayEntry, dIdx);
        var nonQTasks = [];
        var tasks = dayEntry && Array.isArray(dayEntry.tasks) ? dayEntry.tasks : [];
        for (var j = 0; j < tasks.length; j++) {
          if (tasks[j].id && tasks[j].id.indexOf("_q10") === -1) nonQTasks.push(tasks[j].id);
        }
        var topicIds = matchedTopics.map(function (t) { return t.id; });
        var topicTitles = matchedTopics.map(function (t) { return t.title; });
        slots.push({
          id: "w" + weekNum + "_" + dayId + "_" + meta.areaId,
          time: meta.time,
          mins: meta.mins,
          isBreak: false,
          area: area,
          areaId: meta.areaId,
          dayId: dayId,
          title: (area ? area.name : meta.areaId) + " — " + (dayEntry ? dayEntry.focus : (wk ? wk.title : "")),
          subtitle: topicTitles.length ? "Tópicos do resumo: " + topicTitles.join(" · ") : (wk ? wk.subtitle : ""),
          taskIds: nonQTasks,
          topicIds: topicIds,
          fallbackTaskId: "painel_" + meta.areaId + "_w" + weekNum + "_" + dayId,
          actions: [
            { label: "Resumo", type: "resumo", areaId: meta.areaId, dayId: dayId },
            { label: "10 Questões", type: "q10", areaId: meta.areaId },
            { label: "Flashcards", type: "fc", areaId: meta.areaId, dayId: dayId }
          ]
        });
      }

      // 18:00 - 19:15 Prática Integrada 40Q
      var q10Ids = [];
      var q10Btns = [];
      for (i = 0; i < orderedAreas.length; i++) {
        var ar = orderedAreas[i];
        var wObj = api.getWeek(ar.id, weekNum);
        var dObj = findDayEntry(wObj, dayId);
        var tList = dObj && Array.isArray(dObj.tasks) ? dObj.tasks : [];
        for (var k = 0; k < tList.length; k++) {
          if (tList[k].id && tList[k].id.indexOf("_q10") !== -1) q10Ids.push(tList[k].id);
        }
        q10Btns.push({ label: "10Q " + (ar.shortName || ar.name), type: "q10", areaId: ar.id });
      }
      slots.push({
        id: "w" + weekNum + "_" + dayId + "_q40",
        time: "18:00 – 19:15",
        mins: 75,
        isBreak: false,
        title: "Prática Integrada · 40 Questões (10Q × 4 áreas)",
        subtitle: "Resolver 10 questões de Cardio, Pneumo, Endo e Nefro buscando aproveitamento ≥ 85%.",
        taskIds: q10Ids,
        topicIds: [],
        fallbackTaskId: "painel_q40_w" + weekNum + "_" + dayId,
        actions: q10Btns
      });

      // 19:15 - 20:00 Flashcards SRS + Erros
      var dayCards = typeof api.getFlashcards === "function" ? api.getFlashcards(null, weekNum, dayId) : [];
      var state = global.StudyState ? global.StudyState.get() : {};
      var srsMap = state.srsCards || {};
      var revCnt = 0;
      for (i = 0; i < dayCards.length; i++) {
        if (srsMap[dayCards[i].id]) revCnt++;
      }
      slots.push({
        id: "w" + weekNum + "_" + dayId + "_srs",
        time: "19:15 – 20:00",
        mins: 45,
        isBreak: false,
        title: "Consolidação Noturna · Flashcards SRS do Dia + Erros",
        subtitle: "Revisar os flashcards de " + dayId.toUpperCase() + " (" + revCnt + "/" + dayCards.length + " revisados) e anotar dúvidas até fechar às 20:00.",
        taskIds: ["painel_srs_w" + weekNum + "_" + dayId],
        topicIds: [],
        actions: [
          { label: "Flashcards do Dia (" + dayCards.length + ")", type: "fc", areaId: "", dayId: dayId },
          { label: "Ver Relatório 85%", type: "subtab", targetSubTab: "relatorio" }
        ]
      });

      return slots;
    }

    if (dayId === "sab") {
      var sabTaskBloco1 = [];
      var sabTopicsBloco1 = [];
      var sabTaskBloco2 = [];
      var sabTopicsBloco2 = [];
      var b1Ids = ["cardiologia", "pneumologia"];
      var b2Ids = ["endocrinologia", "nefrologia"];
      for (i = 0; i < b1Ids.length; i++) {
        var wk1 = api.getWeek(b1Ids[i], weekNum);
        var s1 = findDayEntry(wk1, "sab");
        if (s1 && Array.isArray(s1.tasks)) {
          s1.tasks.forEach(function (tk) { sabTaskBloco1.push(tk.id); });
        }
        if (wk1 && Array.isArray(wk1.topics)) {
          wk1.topics.forEach(function (tp) { sabTopicsBloco1.push(tp.id); });
        }
      }
      for (i = 0; i < b2Ids.length; i++) {
        var wk2 = api.getWeek(b2Ids[i], weekNum);
        var s2 = findDayEntry(wk2, "sab");
        if (s2 && Array.isArray(s2.tasks)) {
          s2.tasks.forEach(function (tk) { sabTaskBloco2.push(tk.id); });
        }
        if (wk2 && Array.isArray(wk2.topics)) {
          wk2.topics.forEach(function (tp) { sabTopicsBloco2.push(tp.id); });
        }
      }
      var satAllFc = typeof api.getFlashcards === "function" ? api.getFlashcards(null, weekNum, "sab") : [];
      slots.push({
        id: "w" + weekNum + "_sab_b1",
        time: "08:00 – 10:00",
        mins: 120,
        isBreak: false,
        title: "Revisão Bloco 1 · Cardiologia + Pneumologia",
        subtitle: "Caderno Completo de Sábado, quadros comparativos, pérolas clínicas e pendências da semana.",
        taskIds: sabTaskBloco1,
        topicIds: sabTopicsBloco1,
        actions: [{ label: "Caderno Sábado (Bloco 1)", type: "resumo", areaId: "all", dayId: "sab" }]
      });
      slots.push({
        id: "w" + weekNum + "_sab_b2",
        time: "10:00 – 12:00",
        mins: 120,
        isBreak: false,
        title: "Revisão Bloco 2 · Endocrinologia + Nefrologia",
        subtitle: "Caderno Completo de Sábado, quadros comparativos, semiologia e atividade prática.",
        taskIds: sabTaskBloco2,
        topicIds: sabTopicsBloco2,
        actions: [{ label: "Caderno Sábado (Bloco 2)", type: "resumo", areaId: "all", dayId: "sab" }]
      });
      slots.push({
        id: "w" + weekNum + "_sab_lunch",
        time: "12:00 – 14:00",
        mins: 120,
        isBreak: true,
        isLunch: true,
        title: "Almoço & Descanso (12h às 14h)",
        subtitle: "Pausa obrigatória de 2 horas para refeição e recuperação cognitiva."
      });
      slots.push({
        id: "w" + weekNum + "_sab_fc",
        time: "14:00 – 16:30",
        mins: 150,
        isBreak: false,
        title: "Maratona Flashcards SRS da Semana (4 Áreas)",
        subtitle: "Zerar cards pendentes e difíceis da Semana " + weekNum + " (" + satAllFc.length + " cards disponíveis).",
        taskIds: ["painel_sab_fc_w" + weekNum],
        topicIds: [],
        actions: [{ label: "Flashcards SRS (" + satAllFc.length + ")", type: "fc", areaId: "", dayId: "sab" }]
      });
      var satErrActions = [];
      var errCounts = getWrongCounts(api, weekNum);
      var satSimListWeek = (global.StudyState && typeof global.StudyState.getSaturdaySimilarQuestions === "function")
        ? global.StudyState.getSaturdaySimilarQuestions(weekNum)
        : [];
      var satSimListAll = (global.StudyState && typeof global.StudyState.getSaturdaySimilarQuestions === "function")
        ? global.StudyState.getSaturdaySimilarQuestions(null)
        : [];
      var satSimCount = satSimListWeek.length > 0 ? satSimListWeek.length : satSimListAll.length;
      if (errCounts.week > 0) {
        satErrActions.push({ label: "Refazer Erros da Semana (" + errCounts.week + ")", type: "wrong", areaId: "" });
      } else if (errCounts.total > 0) {
        satErrActions.push({ label: "Refazer Caderno de Erros (" + errCounts.total + ")", type: "wrong_all" });
      }
      if (satSimCount > 0) {
        satErrActions.push({ label: "Questões Semelhantes dos Erros (" + satSimCount + ")", type: "sat_similar", weekArg: satSimListWeek.length > 0 ? String(weekNum) : "all" });
      }
      satErrActions.push({ label: "Abrir Relatório 85%", type: "subtab", targetSubTab: "relatorio" });
      slots.push({
        id: "w" + weekNum + "_sab_erros",
        time: "16:30 – 18:30",
        mins: 120,
        isBreak: false,
        title: "Caderno de Erros & Questões Semelhantes (< 85%)",
        subtitle: satSimCount > 0
          ? "Refazer questões erradas + " + satSimCount + " questão(ões) semelhante(s) programada(s) para sábado antes do simulado."
          : "Refazer questões erradas nos treinos diários da semana (e questões semelhantes geradas pelos seus erros).",
        taskIds: ["painel_sab_err_w" + weekNum],
        topicIds: [],
        actions: satErrActions
      });
      slots.push({
        id: "w" + weekNum + "_sab_metas",
        time: "18:30 – 20:00",
        mins: 90,
        isBreak: false,
        title: "Checagem dos Objetivos Semanais & Síntese",
        subtitle: "Validar no Roteiro o que se espera ter dominado até o encerramento desta semana.",
        taskIds: ["painel_sab_metas_w" + weekNum],
        topicIds: [],
        actions: [{ label: "Ver Fechamento Semanal", type: "roteiro_semana" }]
      });
      return slots;
    }

    // Domingo
    var dom1Ids = [];
    var dom2Ids = [];
    for (i = 0; i < orderedAreas.length; i++) {
      var aId = orderedAreas[i].id;
      var wDom = api.getWeek(aId, weekNum);
      var dEntry = findDayEntry(wDom, "dom");
      var dTasks = dEntry && Array.isArray(dEntry.tasks) ? dEntry.tasks : [];
      if (dTasks[0]) dom1Ids.push(dTasks[0].id);
      if (dTasks[1]) dom2Ids.push(dTasks[1].id);
    }
    slots.push({
      id: "w" + weekNum + "_dom_sim",
      time: "08:00 – 12:00",
      mins: 240,
      isBreak: false,
      title: "Simulado Semanal Cronometrado (120 Questões · Provas 2020+)",
      subtitle: "Modo Prova com bancas atualizadas (Revalida, ENARE, SUS-SP, USP, UNICAMP) mirando ≥ 85%.",
      taskIds: dom1Ids,
      topicIds: [],
      fallbackTaskId: "painel_dom_sim_w" + weekNum,
      actions: [{ label: "Iniciar Simulado 120Q", type: "simulado120" }]
    });
    slots.push({
      id: "w" + weekNum + "_dom_lunch",
      time: "12:00 – 14:00",
      mins: 120,
      isBreak: true,
      isLunch: true,
      title: "Almoço & Descanso (12h às 14h)",
      subtitle: "Descanso completo após a prova de 4 horas antes da correção comentada."
    });
    var domErrCounts = getWrongCounts(api, weekNum);
    var domCorrActions = [];
    if (domErrCounts.week > 0) {
      domCorrActions.push({ label: "Revisar Erros da Semana (" + domErrCounts.week + ")", type: "wrong", areaId: "" });
    } else if (domErrCounts.total > 0) {
      domCorrActions.push({ label: "Revisar Caderno de Erros (" + domErrCounts.total + ")", type: "wrong_all" });
    } else {
      domCorrActions.push({ label: "Sem erros pendentes · Ver Relatório", type: "subtab", targetSubTab: "relatorio" });
    }
    slots.push({
      id: "w" + weekNum + "_dom_corr",
      time: "14:00 – 17:00",
      mins: 180,
      isBreak: false,
      title: "Correção Comentada & Registro de Lacunas",
      subtitle: "Revisar os comentários atualizados das questões erradas ou com dúvida no simulado.",
      taskIds: dom2Ids,
      topicIds: [],
      fallbackTaskId: "painel_dom_corr_w" + weekNum,
      actions: domCorrActions
    });
    var sunCarryQ = (global.StudyState && typeof global.StudyState.getSundayCarryoverQuestions === "function")
      ? global.StudyState.getSundayCarryoverQuestions(null)
      : [];
    var sunCarryFc = (global.StudyState && typeof global.StudyState.getSundayCarryoverFlashcards === "function")
      ? global.StudyState.getSundayCarryoverFlashcards(null)
      : [];
    var domRefActions = [];
    if (sunCarryQ.length > 0) {
      domRefActions.push({ label: "Pendências Estudo Rápido · Questões (" + sunCarryQ.length + ")", type: "sun_carry_q" });
    }
    if (sunCarryFc.length > 0) {
      domRefActions.push({ label: "Pendências Estudo Rápido · Flashcards (" + sunCarryFc.length + ")", type: "sun_carry_fc" });
    }
    domRefActions.push({ label: "Abrir Relatório Completo", type: "subtab", targetSubTab: "relatorio" });
    var sunPendingTotal = sunCarryQ.length + sunCarryFc.length;
    slots.push({
      id: "w" + weekNum + "_dom_ref",
      time: "17:00 – 19:00",
      mins: 120,
      isBreak: false,
      title: "Reforço Dirigido & Pendências do Estudo Rápido",
      subtitle: sunPendingTotal > 0
        ? "Concluir " + sunCarryQ.length + " questão(ões) e " + sunCarryFc.length + " flashcard(s) não finalizados no Estudo Rápido do dia, além dos temas < 85%."
        : "Analisar o Relatório Completo para atacar imediatamente os temas abaixo da meta de 85%.",
      taskIds: ["painel_dom_ref_w" + weekNum],
      topicIds: [],
      actions: domRefActions
    });
    slots.push({
      id: "w" + weekNum + "_dom_plan",
      time: "19:00 – 20:00",
      mins: 60,
      isBreak: false,
      title: "Fechamento da Semana " + weekNum + " & Preparo da Próxima",
      subtitle: "Conferir objetivos aprendidos na semana e organizar metas até 20:00.",
      taskIds: ["painel_dom_plan_w" + weekNum],
      topicIds: [],
      actions: [{ label: "Objetivos da Semana", type: "roteiro_semana" }]
    });
    return slots;
  }

  function computeDayStats(slots) {
    var totalStudyMins = 0;
    var doneStudyMins = 0;
    var totalStudySlots = 0;
    var doneStudySlots = 0;
    var firstPending = null;
    for (var i = 0; i < slots.length; i++) {
      var sl = slots[i];
      if (sl.isBreak) continue;
      totalStudySlots++;
      totalStudyMins += sl.mins || 0;
      var st = evaluateSlotCompletion(sl);
      if (st.done) {
        doneStudySlots++;
        doneStudyMins += sl.mins || 0;
      } else {
        if (!firstPending) firstPending = sl;
        if (st.partial && st.totalUnits > 0) {
          doneStudyMins += Math.round((sl.mins || 0) * (st.doneUnits / st.totalUnits));
        }
      }
    }
    var pct = totalStudyMins ? Math.round((doneStudyMins / totalStudyMins) * 100) : 0;
    return {
      totalStudyMins: totalStudyMins,
      doneStudyMins: doneStudyMins,
      totalStudySlots: totalStudySlots,
      doneStudySlots: doneStudySlots,
      firstPending: firstPending,
      pct: pct
    };
  }

  function findNextPendingInWeek(api, orderedAreas, weekNum) {
    for (var i = 0; i < ALL_DAYS.length; i++) {
      var d = ALL_DAYS[i];
      var slots = buildDaySlots(api, orderedAreas, weekNum, d.id);
      for (var j = 0; j < slots.length; j++) {
        if (slots[j].isBreak) continue;
        var st = evaluateSlotCompletion(slots[j]);
        if (!st.done) {
          return { day: d, slot: slots[j], status: st };
        }
      }
    }
    return null;
  }

  function renderSlotActionButtons(slot) {
    if (!slot.actions || !slot.actions.length) return "";
    return (
      '<div class="schedule-slot-actions">' +
      slot.actions.map(function (act) {
        if (act.type === "resumo") {
          return '<button type="button" class="btn btn-ghost btn-sm" data-home-resumo="' + esc(act.areaId || "all") + '" data-home-day="' + esc(act.dayId || selectedDay) + '">' + esc(act.label) + "</button>";
        }
        if (act.type === "q10") {
          return '<button type="button" class="btn btn-ghost btn-sm" data-home-q10="' + esc(act.areaId) + '">' + esc(act.label) + "</button>";
        }
        if (act.type === "fc") {
          return '<button type="button" class="btn btn-ghost btn-sm" data-home-fc-area="' + esc(act.areaId || "") + '" data-home-fc-day="' + esc(act.dayId || "") + '">' + esc(act.label) + "</button>";
        }
        if (act.type === "wrong") {
          return '<button type="button" class="btn btn-ghost btn-sm" data-home-wrong="' + esc(act.areaId || "") + '">' + esc(act.label) + "</button>";
        }
        if (act.type === "wrong_all") {
          return '<button type="button" class="btn btn-ghost btn-sm" data-home-wrong-all="1">' + esc(act.label) + "</button>";
        }
        if (act.type === "sat_similar") {
          return '<button type="button" class="btn btn-primary btn-sm" data-home-sat-similar="' + esc(act.weekArg || "all") + '">' + esc(act.label) + "</button>";
        }
        if (act.type === "sun_carry_q") {
          return '<button type="button" class="btn btn-primary btn-sm" data-home-sun-q="1">' + esc(act.label) + "</button>";
        }
        if (act.type === "sun_carry_fc") {
          return '<button type="button" class="btn btn-primary btn-sm" data-home-sun-fc="1">' + esc(act.label) + "</button>";
        }
        if (act.type === "simulado120") {
          return '<button type="button" class="btn btn-primary btn-sm" data-home-sim120="1">' + esc(act.label) + "</button>";
        }
        if (act.type === "subtab") {
          return '<button type="button" class="btn btn-ghost btn-sm" data-home-subtab="' + esc(act.targetSubTab) + '">' + esc(act.label) + "</button>";
        }
        if (act.type === "roteiro_semana") {
          return '<button type="button" class="btn btn-ghost btn-sm" data-home-roteiro-semana="1">' + esc(act.label) + "</button>";
        }
        return "";
      }).join("") +
      "</div>"
    );
  }

  function renderScheduleDayList(slots, nextSlotId) {
    slotRegistry = slotRegistry || {};
    return (
      '<div class="schedule-timeline">' +
      slots.map(function (slot) {
        slotRegistry[slot.id] = slot;
        if (slot.isBreak) {
          return (
            '<div class="schedule-slot is-break' + (slot.isLunch ? " is-lunch" : "") + '">' +
            '  <div class="schedule-time-col">' +
            '    <span class="schedule-time">' + esc(slot.time) + "</span>" +
            '    <span class="schedule-dur muted small-txt">' + esc(formatDurationShort(slot.mins)) + "</span>" +
            "  </div>" +
            '  <div class="schedule-slot-body">' +
            '    <div class="schedule-break-title">' + esc(slot.title) + "</div>" +
            '    <div class="muted small-txt">' + esc(slot.subtitle) + "</div>" +
            "  </div>" +
            "</div>"
          );
        }

        var st = evaluateSlotCompletion(slot);
        var isNext = nextSlotId && slot.id === nextSlotId;
        var cls = "schedule-slot";
        if (st.done) cls += " is-done";
        else if (st.partial) cls += " is-partial";
        if (isNext) cls += " is-next";

        var dotHtml = slot.area
          ? '<span class="dot" style="background:' + esc(slot.area.color) + '"></span>'
          : "";
        var accentStyle = (!st.done && !st.partial && slot.area && slot.area.color)
          ? ' style="border-left: 4px solid ' + esc(slot.area.color) + '"'
          : "";
        var statusBadge = st.done
          ? '<span class="badge badge-ok">Estudado</span>'
          : (st.partial
            ? '<span class="badge badge-warn">Parcial (' + st.doneUnits + "/" + st.totalUnits + ")</span>"
            : (isNext ? '<span class="badge" style="border-color:var(--primary);color:var(--primary)">Próximo bloco</span>' : '<span class="badge">Pendente</span>'));

        return (
          '<div class="' + cls + '"' + accentStyle + ">" +
          '  <div class="schedule-time-col">' +
          '    <span class="schedule-time">' + esc(slot.time) + "</span>" +
          '    <span class="schedule-dur muted small-txt">' + esc(formatDurationShort(slot.mins)) + "</span>" +
          "  </div>" +
          '  <div class="schedule-slot-body">' +
          '    <div class="schedule-slot-top">' +
          '      <label class="schedule-check-label">' +
          '        <input type="checkbox" class="schedule-cb" data-slot-toggle="' + esc(slot.id) + '" ' + (st.done ? "checked" : "") + ' title="Marcar este bloco como estudado" />' +
          '        <span class="schedule-slot-title">' + dotHtml + " " + esc(slot.title) + "</span>" +
          "      </label>" +
          '      <div class="schedule-slot-badges">' + statusBadge + "</div>" +
          "    </div>" +
          (slot.subtitle ? '<p class="schedule-slot-sub muted small-txt">' + esc(slot.subtitle) + "</p>" : "") +
          renderSlotActionButtons(slot) +
          "  </div>" +
          "</div>"
        );
      }).join("") +
      "</div>"
    );
  }

  function renderScheduleSubTab(api, orderedAreas) {
    slotRegistry = {};
    var nextInWeek = findNextPendingInWeek(api, orderedAreas, selectedWeek);
    var nextBannerHtml = nextInWeek
      ? '<div class="home-next-banner">' +
        '  <div>' +
        '    <div class="home-kicker-sm">PRÓXIMO BLOCO PENDENTE · SEMANA ' + selectedWeek + "</div>" +
        '    <strong>' + esc(nextInWeek.day.fullLabel) + " (" + esc(nextInWeek.slot.time) + ") — " + esc(nextInWeek.slot.title) + "</strong>" +
        (nextInWeek.slot.subtitle ? '<div class="muted small-txt" style="margin-top:3px">' + esc(nextInWeek.slot.subtitle) + "</div>" : "") +
        "  </div>" +
        '  <div class="home-next-actions">' +
        '    <button type="button" class="btn btn-primary btn-sm" data-jump-day="' + esc(nextInWeek.day.id) + '">Focar no Dia</button>' +
        (nextInWeek.slot.areaId
          ? '<button type="button" class="btn btn-ghost btn-sm" data-home-resumo="' + esc(nextInWeek.slot.areaId) + '" data-home-day="' + esc(nextInWeek.day.id) + '">Estudar Resumo</button>'
          : "") +
        "  </div>" +
        "</div>"
      : '<div class="callout info" style="margin:0"><strong>✓ Semana ' + selectedWeek + ' 100% concluída no horário!</strong> Revise o Relatório &amp; Meta 85% para checar seus índices de acertos.</div>';

    var dayTabsHtml = ALL_DAYS.map(function (d) {
      var dSlots = buildDaySlots(api, orderedAreas, selectedWeek, d.id);
      var stats = computeDayStats(dSlots);
      var act = !showAllDays && selectedDay === d.id ? "is-active" : "";
      return (
        '<button type="button" class="resumo-day-btn ' + act + '" data-sched-day="' + esc(d.id) + '">' +
        '  <span class="resumo-day-short">' + esc(d.shortLabel) + ' <small class="muted">(' + stats.pct + "%)</small></span>" +
        "</button>"
      );
    }).join("");

    var bodyHtml = "";
    if (showAllDays) {
      bodyHtml =
        '<div class="schedule-week-stack">' +
        ALL_DAYS.map(function (d) {
          var dSlots = buildDaySlots(api, orderedAreas, selectedWeek, d.id);
          var stats = computeDayStats(dSlots);
          var nextId = nextInWeek && nextInWeek.day.id === d.id ? nextInWeek.slot.id : null;
          return (
            '<section class="panel home-day-panel">' +
            '  <div class="home-day-panel-head">' +
            "    <div>" +
            '      <h3>' + esc(d.fullLabel) + " · Semana " + selectedWeek + "</h3>" +
            '      <span class="muted small-txt">08:00 às 20:00 (Almoço 12:00–14:00) • ' + esc(formatDurationShort(stats.doneStudyMins)) + " / " + esc(formatDurationShort(stats.totalStudyMins)) + " concluídas</span>" +
            "    </div>" +
            '    <span class="badge ' + (stats.pct >= 100 ? "badge-ok" : "") + '">' + stats.doneStudySlots + "/" + stats.totalStudySlots + " blocos (" + stats.pct + "%)</span>" +
            "  </div>" +
            renderScheduleDayList(dSlots, nextId) +
            "</section>"
          );
        }).join("") +
        "</div>";
    } else {
      var curDayMeta = ALL_DAYS[0];
      for (var i = 0; i < ALL_DAYS.length; i++) {
        if (ALL_DAYS[i].id === selectedDay) { curDayMeta = ALL_DAYS[i]; break; }
      }
      var curSlots = buildDaySlots(api, orderedAreas, selectedWeek, selectedDay);
      var curStats = computeDayStats(curSlots);
      var curNextId = nextInWeek && nextInWeek.day.id === selectedDay ? nextInWeek.slot.id : null;
      bodyHtml =
        '<section class="panel home-day-panel">' +
        '  <div class="home-day-panel-head">' +
        "    <div>" +
        '      <h3>' + esc(curDayMeta.fullLabel) + " — Semana " + selectedWeek + "</h3>" +
        '      <span class="muted small-txt">Jornada 08:00 às 20:00 · Pausa de almoço 12:00–14:00 · Concluído hoje: <strong>' + esc(formatDurationShort(curStats.doneStudyMins)) + "</strong> de " + esc(formatDurationShort(curStats.totalStudyMins)) + " (" + curStats.pct + "%)</span>" +
        "    </div>" +
        '    <span class="badge ' + (curStats.pct >= 100 ? "badge-ok" : "") + '">' + curStats.doneStudySlots + "/" + curStats.totalStudySlots + " blocos estudados</span>" +
        "  </div>" +
        renderScheduleDayList(curSlots, curNextId) +
        "</section>";
    }

    var schedChartHtml = "";
    if (global.StudyFormatters && typeof global.StudyFormatters.buildHorizontalBarChartSvg === "function") {
      var schedItems = ALL_DAYS.map(function (d) {
        var ds = buildDaySlots(api, orderedAreas, selectedWeek, d.id);
        var st = computeDayStats(ds);
        return {
          label: d.shortLabel,
          value: st.pct,
          valueLabel: st.pct + "% (" + st.doneStudySlots + "/" + st.totalStudySlots + ")",
          color: st.pct >= 100 ? "var(--ok)" : (st.pct >= 50 ? "var(--primary)" : "var(--warn)"),
          title: d.fullLabel + ": " + formatDurationShort(st.doneStudyMins) + " / " + formatDurationShort(st.totalStudyMins)
        };
      });
      schedChartHtml = global.StudyFormatters.buildHorizontalBarChartSvg({
        title: "Progresso Diário da Semana " + selectedWeek + " (% de Blocos Concluídos)",
        svgClass: "home-sched-hours-svg",
        ariaLabel: "Progresso percentual de estudo por dia da semana",
        items: schedItems,
        maxVal: 100,
        labelWidth: 88,
        valueWidth: 102,
        heightPerRow: 24
      });
    }

    return (
      nextBannerHtml +
      schedChartHtml +
      '<div class="home-sched-bar">' +
      '  <div class="resumo-day-bar" style="flex:1">' + dayTabsHtml + "</div>" +
      '  <button type="button" class="btn btn-ghost btn-sm" data-sched-all="' + (showAllDays ? "0" : "1") + '">' +
      (showAllDays ? "Focar em 1 Dia" : "Ver Semana Completa (Seg–Dom)") +
      "</button>" +
      "</div>" +
      bodyHtml
    );
  }

  /* ======================= ROTEIRO DIÁRIO & SEMANAL ======================= */
  function renderRoteiroSubTab(api, orderedAreas) {
    var tabsHtml = ROTEIRO_DAYS.map(function (d) {
      var act = roteiroDay === d.id ? "is-active" : "";
      var extraCls = d.id === "semana" ? "is-sat" : "";
      return (
        '<button type="button" class="resumo-day-btn ' + act + " " + extraCls + '" data-rot-day="' + esc(d.id) + '">' +
        '  <span class="resumo-day-short">' + esc(d.shortLabel) + "</span>" +
        "</button>"
      );
    }).join("");

    if (roteiroDay === "semana") {
      var weeklyCardsHtml = orderedAreas.map(function (area) {
        var wk = api.getWeek(area.id, selectedWeek);
        var goals = typeof api.getStudyGoals === "function" ? api.getStudyGoals(area.id, selectedWeek) : null;
        var weeklyList = goals && Array.isArray(goals.weeklyOutcomes) ? goals.weeklyOutcomes : [];
        var topics = wk && Array.isArray(wk.topics) ? wk.topics : [];
        var doneT = 0;
        topics.forEach(function (t) { if (isTopicDone(t.id)) doneT++; });
        var stats = computeWeekAreaReport(api, area.id, selectedWeek);
        var accBadge = stats.answered > 0
          ? '<span class="badge ' + (stats.pct >= TARGET_PCT ? "badge-ok" : "badge-err") + '">' + stats.pct + "% acertos (Meta ≥ 85%)</span>"
          : '<span class="badge">Meta ≥ 85% acertos</span>';

        return (
          '<section class="panel roteiro-card" style="border-top: 4px solid ' + esc(area.color) + '">' +
          '  <div class="roteiro-card-head">' +
          "    <div>" +
          '      <div class="resumo-card-kicker"><span class="dot" style="background:' + esc(area.color) + '"></span><span>' + esc(area.name) + " · Semana " + selectedWeek + "</span></div>" +
          '      <h3>' + esc(wk ? wk.title : area.name) + "</h3>" +
          "    </div>" +
          '    <div class="roteiro-badges">' +
          '      <span class="badge ' + (doneT === topics.length && topics.length > 0 ? "badge-ok" : "") + '">' + doneT + "/" + topics.length + " tópicos</span>" +
          accBadge +
          "    </div>" +
          "  </div>" +
          '  <div class="roteiro-section">' +
          '    <h4>O que se espera ter aprendido ao final da Semana ' + selectedWeek + "</h4>" +
          '    <div class="goal-checklist">' +
          weeklyList.map(function (txt, idx) {
            var oid = "goal_" + area.id + "_w" + selectedWeek + "_wk_" + idx;
            var chk = isObjDone(oid);
            return (
              '<label class="daily-check-item ' + (chk ? "is-checked" : "") + '">' +
              '  <input type="checkbox" data-goal-toggle="' + esc(oid) + '" ' + (chk ? "checked" : "") + " />" +
              "  <span>" + esc(txt) + "</span>" +
              "</label>"
            );
          }).join("") +
          "    </div>" +
          "  </div>" +
          (wk && wk.practicalActivity
            ? '<div class="callout info"><strong>Habilidade Prática Esperada:</strong> ' + esc(wk.practicalActivity) + "</div>"
            : "") +
          '  <div class="schedule-slot-actions">' +
          '    <button type="button" class="btn btn-ghost btn-sm" data-home-week="' + esc(area.id) + '">Abrir Semana no Roadmap</button>' +
          '    <button type="button" class="btn btn-ghost btn-sm" data-home-resumo="' + esc(area.id) + '" data-home-day="sab">Caderno de Sábado</button>' +
          '    <button type="button" class="btn btn-primary btn-sm" data-home-q10="' + esc(area.id) + '">Treinar 10 Questões</button>' +
          "  </div>" +
          "</section>"
        );
      }).join("");

      return (
        '<div class="resumo-day-bar">' + tabsHtml + "</div>" +
        '<div class="panel" style="padding:18px 22px">' +
        '  <h3 style="margin:0 0 4px">Competências Esperadas ao Final da Semana ' + selectedWeek + "</h3>" +
        '  <p class="muted" style="margin:0">Marque cada competência conquistada nas 4 especialidades. O critério mínimo aceitável de acertos é <strong>≥ 85%</strong>.</p>' +
        "</div>" +
        '<div class="roteiro-grid">' + weeklyCardsHtml + "</div>"
      );
    }

    var dayIdxMap = { d1: 0, d2: 1, d3: 2, d4: 3, d5: 4 };
    var dIdx = roteiroDay in dayIdxMap ? dayIdxMap[roteiroDay] : 4;
    var rDayMeta = ROTEIRO_DAYS[0];
    for (var ri = 0; ri < ROTEIRO_DAYS.length; ri++) {
      if (ROTEIRO_DAYS[ri].id === roteiroDay) { rDayMeta = ROTEIRO_DAYS[ri]; break; }
    }

    var dailyCardsHtml = orderedAreas.map(function (area) {
      var wk = api.getWeek(area.id, selectedWeek);
      var dayEntry = findDayEntry(wk, roteiroDay);
      var matchedTopics = roteiroDay === "sab"
        ? (wk && Array.isArray(wk.topics) ? wk.topics : [])
        : matchTopicsForDay(wk, dayEntry, dIdx);
      var tasks = dayEntry && Array.isArray(dayEntry.tasks) ? dayEntry.tasks : [];
      var goals = typeof api.getStudyGoals === "function" ? api.getStudyGoals(area.id, selectedWeek) : null;
      var outcomes = goals && goals.dailyOutcomes && Array.isArray(goals.dailyOutcomes[roteiroDay])
        ? goals.dailyOutcomes[roteiroDay]
        : [];

      return (
        '<section class="panel roteiro-card" style="border-top: 4px solid ' + esc(area.color) + '">' +
        '  <div class="roteiro-card-head">' +
        "    <div>" +
        '      <div class="resumo-card-kicker"><span class="dot" style="background:' + esc(area.color) + '"></span><span>' + esc(area.name) + " · Semana " + selectedWeek + "</span></div>" +
        '      <h3>' + esc(dayEntry ? dayEntry.focus : (wk ? wk.title : area.name)) + "</h3>" +
        "    </div>" +
        '    <div class="schedule-slot-actions">' +
        '      <button type="button" class="btn btn-primary btn-sm" data-home-resumo="' + esc(area.id) + '" data-home-day="' + esc(roteiroDay) + '">Abrir Resumo</button>' +
        '      <button type="button" class="btn btn-ghost btn-sm" data-home-q10="' + esc(area.id) + '">10 Questões</button>' +
        '      <button type="button" class="btn btn-ghost btn-sm" data-home-fc-area="' + esc(area.id) + '" data-home-fc-day="' + esc(roteiroDay) + '">Flashcards</button>' +
        "    </div>" +
        "  </div>" +
        '  <div class="roteiro-columns">' +
        '    <div class="roteiro-section">' +
        '      <h4>O que estudar hoje (' + esc(rDayMeta.shortLabel) + ")</h4>" +
        '      <div class="goal-checklist">' +
        matchedTopics.map(function (t) {
          var tChk = isTopicDone(t.id);
          var prefixHtml = t.courseTrack === "ecg_fisiologia"
            ? '<span class="course-ecg-pill">Curso ECG</span> '
            : "<strong>Tópico:</strong> ";
          return (
            '<label class="daily-check-item ' + (tChk ? "is-checked" : "") + '">' +
            '  <input type="checkbox" data-rot-topic="' + esc(t.id) + '" ' + (tChk ? "checked" : "") + " />" +
            "  <span>" + prefixHtml + esc(t.title) + "</span>" +
            "</label>"
          );
        }).join("") +
        tasks.map(function (tk) {
          var kChk = isTaskDone(tk.id);
          return (
            '<label class="daily-check-item ' + (kChk ? "is-checked" : "") + '">' +
            '  <input type="checkbox" data-rot-task="' + esc(tk.id) + '" ' + (kChk ? "checked" : "") + " />" +
            "  <span>" + esc(tk.text) + "</span>" +
            "</label>"
          );
        }).join("") +
        "      </div>" +
        "    </div>" +
        '    <div class="roteiro-section roteiro-outcomes-box">' +
        "      <h4>O que você deve saber ao final deste estudo</h4>" +
        '      <div class="goal-checklist">' +
        outcomes.map(function (txt, idx) {
          var oid = "goal_" + area.id + "_w" + selectedWeek + "_" + roteiroDay + "_" + idx;
          var chk = isObjDone(oid);
          return (
            '<label class="daily-check-item ' + (chk ? "is-checked" : "") + '">' +
            '  <input type="checkbox" data-goal-toggle="' + esc(oid) + '" ' + (chk ? "checked" : "") + " />" +
            "  <span>" + esc(txt) + "</span>" +
            "</label>"
          );
        }).join("") +
        "      </div>" +
        "    </div>" +
        "  </div>" +
        "</section>"
      );
    }).join("");

    return (
      '<div class="resumo-day-bar">' + tabsHtml + "</div>" +
      '<div class="panel" style="padding:18px 22px">' +
      '  <h3 style="margin:0 0 4px">Roteiro de Estudo — ' + esc(rDayMeta.fullLabel) + " · Semana " + selectedWeek + "</h3>" +
      '  <p class="muted" style="margin:0">Acompanhe exatamente o que estudar em cada área e valide os objetivos práticos esperados ao final do dia.</p>' +
      "</div>" +
      '<div class="roteiro-grid">' + dailyCardsHtml + "</div>"
    );
  }

  /* ======================= RELATÓRIO & META >= 85% ======================= */
  var _qLookupCache = null;
  var _qLookupKey = "";

  function buildQuestionLookup(api) {
    var quizzes = typeof api.getQuizQuestions === "function" ? api.getQuizQuestions() : [];
    var exams = typeof api.getExamQuestions === "function" ? api.getExamQuestions() : [];
    var cacheKey = quizzes.length + ":" + exams.length;
    if (_qLookupCache && _qLookupKey === cacheKey) {
      return _qLookupCache;
    }
    var map = {};
    var i;
    for (i = 0; i < quizzes.length; i++) {
      map[quizzes[i].id] = quizzes[i];
    }
    for (i = 0; i < exams.length; i++) {
      map[exams[i].id] = exams[i];
    }
    _qLookupCache = map;
    _qLookupKey = cacheKey;
    return map;
  }

  function getWrongCounts(api, weekNum) {
    var state = global.StudyState ? global.StudyState.get() : {};
    var wrongIds = state.wrongQuestionIds || {};
    var qLookup = buildQuestionLookup(api);
    var keys = Object.keys(wrongIds);
    var wkCnt = 0;
    for (var i = 0; i < keys.length; i++) {
      var qObj = qLookup[keys[i]];
      if (qObj && Number(qObj.week) === Number(weekNum)) wkCnt++;
    }
    return { total: keys.length, week: wkCnt };
  }

  function computeWeekAreaReport(api, areaId, weekNum) {
    var state = global.StudyState ? global.StudyState.get() : {};
    var qStats = state.questionStats || {};
    var qLookup = buildQuestionLookup(api);
    var history = Array.isArray(state.quizHistory) ? state.quizHistory : [];
    var wrongIds = state.wrongQuestionIds || {};
    var srsCards = state.srsCards || {};

    var answered = 0;
    var correct = 0;
    var wrong = 0;

    var qKeys = Object.keys(qStats);
    var i;
    for (i = 0; i < qKeys.length; i++) {
      var qId = qKeys[i];
      var st = qStats[qId];
      var qObj = qLookup[qId];
      var stArea = (st && st.areaId) || (qObj && qObj.areaId) || "";
      var stWeek = (st && st.week) ? Number(st.week) : (qObj && qObj.week ? Number(qObj.week) : null);
      if (stArea !== areaId || stWeek !== Number(weekNum)) continue;
      if (!st || (st.attempts || 0) <= 0) continue;
      answered++;
      if (st.lastCorrect === true) correct++;
      else wrong++;
    }

    // Fallback to session breakdown if no per-question stats were recorded for this week/area
    if (answered === 0) {
      for (i = 0; i < history.length; i++) {
        var h = history[i];
        var bKey = areaId + "::" + Number(weekNum);
        if (h.breakdown && h.breakdown[bKey]) {
          answered += h.breakdown[bKey].total || 0;
          correct += h.breakdown[bKey].correct || 0;
          wrong += Math.max(0, (h.breakdown[bKey].total || 0) - (h.breakdown[bKey].correct || 0));
        } else if (h.areaId === areaId && Number(h.week) === Number(weekNum)) {
          answered += h.total || 0;
          correct += h.score || 0;
          wrong += Math.max(0, (h.total || 0) - (h.score || 0));
        }
      }
    }

    var pct = answered > 0 ? Math.round((correct / answered) * 100) : null;

    // Flashcards SRS stats for this area/week
    var cards = typeof api.getFlashcards === "function" ? api.getFlashcards(areaId, weekNum) : [];
    var fcReviewed = 0;
    var fcMastered = 0;
    var hardCards = [];
    for (i = 0; i < cards.length; i++) {
      var c = cards[i];
      var cs = srsCards[c.id];
      if (cs) {
        fcReviewed++;
        if (cs.lastRating === "good" || cs.lastRating === "easy") {
          fcMastered++;
        } else if (cs.lastRating === "again" || cs.lastRating === "hard") {
          hardCards.push({ card: c, status: cs });
        }
      }
    }
    var fcRetention = fcReviewed > 0 ? Math.round((fcMastered / fcReviewed) * 100) : null;

    // Wrong question objects for this area/week
    var wrongList = [];
    var wKeys = Object.keys(wrongIds);
    for (i = 0; i < wKeys.length; i++) {
      var wq = qLookup[wKeys[i]];
      if (wq && wq.areaId === areaId && Number(wq.week) === Number(weekNum)) {
        wrongList.push(wq);
      }
    }

    // Topic progress
    var wk = api.getWeek(areaId, weekNum);
    var topics = wk && Array.isArray(wk.topics) ? wk.topics : [];
    var pendingTopics = [];
    var doneTopics = 0;
    for (i = 0; i < topics.length; i++) {
      if (isTopicDone(topics[i].id)) doneTopics++;
      else pendingTopics.push(topics[i]);
    }

    return {
      areaId: areaId,
      weekNumber: Number(weekNum),
      answered: answered,
      correct: correct,
      wrong: wrong,
      pct: pct,
      fcTotal: cards.length,
      fcReviewed: fcReviewed,
      fcMastered: fcMastered,
      fcRetention: fcRetention,
      hardCards: hardCards,
      wrongList: wrongList,
      totalTopics: topics.length,
      doneTopics: doneTopics,
      pendingTopics: pendingTopics
    };
  }

  function computeWeekOverallReport(api, orderedAreas, weekNum) {
    var areaReports = [];
    var sumAns = 0;
    var sumCor = 0;
    var sumFcTot = 0;
    var sumFcRev = 0;
    var sumFcMast = 0;
    var sumHard = 0;
    var sumWrongActive = 0;
    var sumTopicsTot = 0;
    var sumTopicsDone = 0;

    for (var i = 0; i < orderedAreas.length; i++) {
      var r = computeWeekAreaReport(api, orderedAreas[i].id, weekNum);
      r.area = orderedAreas[i];
      areaReports.push(r);
      sumAns += r.answered;
      sumCor += r.correct;
      sumFcTot += r.fcTotal;
      sumFcRev += r.fcReviewed;
      sumFcMast += r.fcMastered;
      sumHard += r.hardCards.length;
      sumWrongActive += r.wrongList.length;
      sumTopicsTot += r.totalTopics;
      sumTopicsDone += r.doneTopics;
    }

    // Fallback to session history matching weekNum if per-area breakdown didn't capture it
    if (sumAns === 0) {
      var state = global.StudyState ? global.StudyState.get() : {};
      var history = Array.isArray(state.quizHistory) ? state.quizHistory : [];
      for (var j = 0; j < history.length; j++) {
        if (Number(history[j].week) === Number(weekNum)) {
          sumAns += history[j].total || 0;
          sumCor += history[j].score || 0;
        }
      }
    }

    return {
      weekNumber: Number(weekNum),
      areaReports: areaReports,
      answered: sumAns,
      correct: sumCor,
      pct: sumAns > 0 ? Math.round((sumCor / sumAns) * 100) : null,
      fcTotal: sumFcTot,
      fcReviewed: sumFcRev,
      fcMastered: sumFcMast,
      fcRetention: sumFcRev > 0 ? Math.round((sumFcMast / sumFcRev) * 100) : null,
      hardCount: sumHard,
      wrongActiveCount: sumWrongActive,
      topicsTotal: sumTopicsTot,
      topicsDone: sumTopicsDone
    };
  }

  function computeModalityStats(api) {
    var state = global.StudyState ? global.StudyState.get() : {};
    var history = Array.isArray(state.quizHistory) ? state.quizHistory : [];
    var srsCards = state.srsCards || {};
    var allCards = typeof api.getFlashcards === "function" ? api.getFlashcards(null, null) : [];

    var qzSess = 0, qzCor = 0, qzTot = 0, qzSec = 0;
    var simSess = 0, simCor = 0, simTot = 0, simSec = 0;
    var errSess = 0, errCor = 0, errTot = 0;

    var i;
    for (i = 0; i < history.length; i++) {
      var h = history[i];
      var kind = h.kind || "";
      var modeLow = normalizeText(h.mode || "");
      if (kind === "simulado" || kind === "simulado120" || modeLow.indexOf("simulado") !== -1) {
        simSess++;
        simCor += h.score || 0;
        simTot += h.total || 0;
        simSec += h.durationSec || 0;
      } else if (kind === "revisao_erros" || modeLow.indexOf("erros") !== -1) {
        errSess++;
        errCor += h.score || 0;
        errTot += h.total || 0;
      } else {
        qzSess++;
        qzCor += h.score || 0;
        qzTot += h.total || 0;
        qzSec += h.durationSec || 0;
      }
    }

    var fcReviewed = 0, fcMastered = 0, fcAgain = 0, fcHard = 0;
    for (i = 0; i < allCards.length; i++) {
      var cs = srsCards[allCards[i].id];
      if (!cs) continue;
      fcReviewed++;
      if (cs.lastRating === "good" || cs.lastRating === "easy") fcMastered++;
      else if (cs.lastRating === "again") fcAgain++;
      else if (cs.lastRating === "hard") fcHard++;
    }

    return {
      dailyQuizzes: {
        sessions: qzSess,
        correct: qzCor,
        total: qzTot,
        pct: qzTot > 0 ? Math.round((qzCor / qzTot) * 100) : null,
        avgSecPerQ: qzTot > 0 ? Math.round(qzSec / qzTot) : 0
      },
      flashcards: {
        totalCards: allCards.length,
        reviewed: fcReviewed,
        mastered: fcMastered,
        againCount: fcAgain,
        hardCount: fcHard,
        retentionPct: fcReviewed > 0 ? Math.round((fcMastered / fcReviewed) * 100) : null
      },
      simulados: {
        sessions: simSess,
        correct: simCor,
        total: simTot,
        pct: simTot > 0 ? Math.round((simCor / simTot) * 100) : null,
        avgSecPerQ: simTot > 0 ? Math.round(simSec / simTot) : 0
      },
      wrongReview: {
        sessions: errSess,
        correct: errCor,
        total: errTot
      }
    };
  }

  function renderStatusBadge(pct) {
    if (pct === null || pct === undefined) {
      return '<span class="badge">Sem questões ainda</span>';
    }
    if (pct >= TARGET_PCT) {
      return '<span class="badge badge-ok">✓ Meta ≥ 85% (' + pct + "%)</span>";
    }
    if (pct >= 70) {
      return '<span class="badge badge-warn">⚠ Atenção (' + pct + "% · −" + (TARGET_PCT - pct) + " p.p.)</span>";
    }
    return '<span class="badge badge-err">✕ Crítico (' + pct + "% · −" + (TARGET_PCT - pct) + " p.p.)</span>";
  }

  function renderReportSubTab(api, orderedAreas) {
    var weekSummaries = [1, 2, 3, 4].map(function (w) {
      return computeWeekOverallReport(api, orderedAreas, w);
    });
    var curReport = weekSummaries[selectedWeek - 1];
    var modalities = computeModalityStats(api);
    var totalWrongAll = Object.keys((global.StudyState.get && global.StudyState.get().wrongQuestionIds) || {}).length;

    // 1) Panorama Semanal S1-S4 vs Meta 85%
    var weeksPanoramaHtml =
      '<div class="panel">' +
      '  <div class="panel-header">' +
      "    <div>" +
      '      <h3>Panorama Semanal vs Meta Mínima de 85%</h3>' +
      '      <p class="muted">Cada semana tem critério aceitável ≥ 85% de acertos somando questões diárias, quizzes e simulados.</p>' +
      "    </div>" +
      '    <div class="schedule-slot-actions">' +
      '      <button type="button" class="btn btn-ghost btn-sm" data-home-export-hub="1">Exportar (Sheets · Obsidian)</button>' +
      '      <button type="button" class="btn btn-ghost btn-sm" data-home-print="1">Imprimir Relatório PDF</button>' +
      "    </div>" +
      "  </div>" +
      '  <div class="report-weeks-grid">' +
      weekSummaries.map(function (ws) {
        var barPct = ws.pct === null ? 0 : ws.pct;
        var barTone = ws.pct === null ? "is-empty" : (ws.pct >= TARGET_PCT ? "is-ok" : (ws.pct >= 70 ? "is-warn" : "is-crit"));
        var activeRing = ws.weekNumber === selectedWeek ? " is-selected-week" : "";
        return (
          '<div class="report-week-box' + activeRing + '">' +
          '  <div class="report-week-top">' +
          '    <strong>Semana ' + ws.weekNumber + "</strong>" +
          renderStatusBadge(ws.pct) +
          "  </div>" +
          '  <div class="target85-track" title="Linha tracejada marca a meta de 85%">' +
          '    <div class="target85-fill ' + barTone + '" style="width:' + barPct + '%"></div>' +
          '    <div class="target85-marker" style="left:85%"><span>85%</span></div>' +
          "  </div>" +
          '  <div class="muted small-txt">' +
          (ws.answered > 0
            ? ws.correct + "/" + ws.answered + " acertos · SRS: " + ws.fcReviewed + "/" + ws.fcTotal + " cards"
            : "0 questões respondidas · SRS: " + ws.fcReviewed + "/" + ws.fcTotal + " cards") +
          "  </div>" +
          "</div>"
        );
      }).join("") +
      "  </div>" +
      "</div>";

    // 2) Desempenho por Área na Semana Selecionada (Gráfico + Tabela de Ação)
    var areaPerfChartHtml = (function (reports) {
      if (!Array.isArray(reports) || !reports.length) return "";
      var W = 680, rowH = 52, padL = 126, padR = 54, padT = 18, padB = 22;
      var H = padT + reports.length * rowH + padB;
      var barArea = W - padL - padR;
      var x85 = (padL + 0.85 * barArea).toFixed(1);
      var rowsSvg = reports.map(function (ar, idx) {
        var y = padT + idx * rowH;
        var qPct = ar.answered > 0 && typeof ar.pct === "number" ? ar.pct : 0;
        var fcPct = typeof ar.fcRetention === "number" ? ar.fcRetention : 0;
        var tPct = ar.totalTopics > 0 ? Math.round((ar.doneTopics / ar.totalTopics) * 100) : 0;
        var wQ = Math.max(qPct > 0 ? 3 : 0, (Math.min(100, qPct) / 100) * barArea);
        var wF = Math.max(fcPct > 0 ? 3 : 0, (Math.min(100, fcPct) / 100) * barArea);
        var wT = Math.max(tPct > 0 ? 3 : 0, (Math.min(100, tPct) / 100) * barArea);
        var nm = ar.area && ar.area.name ? ar.area.name : ar.areaId;
        return (
          '<text class="res-svg-row-lbl" x="' + (padL - 8) + '" y="' + (y + 26) + '" text-anchor="end">' + esc(nm) + "</text>" +
          '<rect class="res-svg-track-bg" x="' + padL + '" y="' + (y + 4) + '" width="' + barArea + '" height="10" rx="3"></rect>' +
          '<rect style="fill:var(--primary)" x="' + padL + '" y="' + (y + 4) + '" width="' + wQ.toFixed(1) + '" height="10" rx="3"></rect>' +
          '<text class="res-svg-val-lbl" x="' + (padL + barArea + 6) + '" y="' + (y + 12) + '" text-anchor="start">' + esc(ar.answered > 0 ? (qPct + "% Q") : "— Q") + "</text>" +
          '<rect class="res-svg-track-bg" x="' + padL + '" y="' + (y + 18) + '" width="' + barArea + '" height="10" rx="3"></rect>' +
          '<rect style="fill:var(--ok)" x="' + padL + '" y="' + (y + 18) + '" width="' + wF.toFixed(1) + '" height="10" rx="3"></rect>' +
          '<text class="res-svg-val-lbl" x="' + (padL + barArea + 6) + '" y="' + (y + 26) + '" text-anchor="start">' + esc(typeof ar.fcRetention === "number" ? (fcPct + "% SRS") : "— SRS") + "</text>" +
          '<rect class="res-svg-track-bg" x="' + padL + '" y="' + (y + 32) + '" width="' + barArea + '" height="10" rx="3"></rect>' +
          '<rect style="fill:var(--warn)" x="' + padL + '" y="' + (y + 32) + '" width="' + wT.toFixed(1) + '" height="10" rx="3"></rect>' +
          '<text class="res-svg-val-lbl" x="' + (padL + barArea + 6) + '" y="' + (y + 40) + '" text-anchor="start">' + esc(tPct + "% Tóp.") + "</text>"
        );
      }).join("");
      return (
        '<div class="res-nat-chart-wrap" style="margin-bottom:14px">' +
        '  <div class="res-chart-legend">' +
        '    <span><i class="res-legend-swatch" style="background:var(--primary)"></i>Questões (%)</span>' +
        '    <span><i class="res-legend-swatch" style="background:var(--ok)"></i>Retenção SRS (%)</span>' +
        '    <span><i class="res-legend-swatch" style="background:var(--warn)"></i>Tópicos Concluídos (%)</span>' +
        '    <span><i class="res-legend-swatch" style="background:var(--err)"></i>Meta 85%</span>' +
        "  </div>" +
        '  <svg class="home-area-perf-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Gráfico comparativo de desempenho por especialidade na semana">' +
        rowsSvg +
        '    <line x1="' + x85 + '" y1="' + (padT - 4) + '" x2="' + x85 + '" y2="' + (H - padB + 4) + '" stroke="var(--err)" stroke-width="1.6" stroke-dasharray="4 3"></line>' +
        '    <text x="' + x85 + '" y="' + (H - 5) + '" text-anchor="middle" style="fill:var(--err);font-size:10px;font-weight:700">Meta 85%</text>' +
        "  </svg>" +
        "</div>"
      );
    })(curReport.areaReports);

    var areaTableHtml =
      '<div class="panel">' +
      '  <div class="panel-header">' +
      "    <div>" +
      '      <h3>Desempenho por Área — Semana ' + selectedWeek + "</h3>" +
      '      <p class="muted">Cruzamento entre acertos em questões, retenção nos flashcards SRS e tópicos estudados.</p>' +
      "    </div>" +
      "  </div>" +
      areaPerfChartHtml +
      '  <div class="table-wrap">' +
      '    <table class="data-table">' +
      "      <thead>" +
      "        <tr><th>Especialidade</th><th>Questões (Acertos)</th><th>Meta ≥ 85%</th><th>Flashcards SRS</th><th>Tópicos</th><th>Ação</th></tr>" +
      "      </thead>" +
      "      <tbody>" +
      curReport.areaReports.map(function (ar) {
        var qTxt = ar.answered > 0 ? ar.correct + "/" + ar.answered + " (" + ar.pct + "%)" : "0 respondidas";
        var fcTxt = ar.fcReviewed + "/" + ar.fcTotal + (ar.fcRetention !== null ? " (" + ar.fcRetention + "% bom)" : "");
        return (
          "<tr>" +
          '  <td><span class="dot" style="background:' + esc(ar.area.color) + '"></span> <strong>' + esc(ar.area.name) + "</strong></td>" +
          "  <td>" + esc(qTxt) + "</td>" +
          "  <td>" + renderStatusBadge(ar.pct) + "</td>" +
          "  <td>" + esc(fcTxt) + (ar.hardCards.length ? '<br><small class="muted">' + ar.hardCards.length + " difícil(is)</small>" : "") + "</td>" +
          "  <td>" + ar.doneTopics + "/" + ar.totalTopics + "</td>" +
          '  <td><button type="button" class="btn btn-ghost btn-sm" data-home-q10="' + esc(ar.areaId) + '">Treinar 10Q</button></td>' +
          "</tr>"
        );
      }).join("") +
      "      </tbody>" +
      "    </table>" +
      "  </div>" +
      "</div>";

    // 3) Raio-X das 3 Modalidades
    var modHtml =
      '<div class="grid-3">' +
      '  <div class="panel mini-report-card">' +
      '    <div class="home-kicker-sm">QUESTÕES DIÁRIAS &amp; QUIZZES</div>' +
      '    <div class="mini-report-big">' + (modalities.dailyQuizzes.pct !== null ? modalities.dailyQuizzes.pct + "%" : "—") + "</div>" +
      '    <p class="muted small-txt">' +
      modalities.dailyQuizzes.sessions + " sessões • " + modalities.dailyQuizzes.correct + "/" + modalities.dailyQuizzes.total + " acertos" +
      (modalities.dailyQuizzes.avgSecPerQ ? " • ~" + modalities.dailyQuizzes.avgSecPerQ + "s/questão" : "") +
      "</p>" +
      "  </div>" +
      '  <div class="panel mini-report-card">' +
      '    <div class="home-kicker-sm">FLASHCARDS SRS (' + modalities.flashcards.totalCards + " CARDS)</div>" +
      '    <div class="mini-report-big">' + (modalities.flashcards.retentionPct !== null ? modalities.flashcards.retentionPct + "%" : "—") + "</div>" +
      '    <p class="muted small-txt">' +
      modalities.flashcards.reviewed + "/" + modalities.flashcards.totalCards + " revisados • " +
      modalities.flashcards.againCount + " Errei / " + modalities.flashcards.hardCount + " Difícil" +
      "</p>" +
      "  </div>" +
      '  <div class="panel mini-report-card">' +
      '    <div class="home-kicker-sm">SIMULADOS (PROVAS 2020+ / 120Q)</div>' +
      '    <div class="mini-report-big">' + (modalities.simulados.pct !== null ? modalities.simulados.pct + "%" : "—") + "</div>" +
      '    <p class="muted small-txt">' +
      modalities.simulados.sessions + " simulados • " + modalities.simulados.correct + "/" + modalities.simulados.total + " acertos" +
      (modalities.simulados.avgSecPerQ ? " • ~" + modalities.simulados.avgSecPerQ + "s/questão" : "") +
      "</p>" +
      "  </div>" +
      "</div>";

    // 4) Plano de Melhoria Priorizado ("O que posso melhorar")
    var priorityList = curReport.areaReports.slice().sort(function (a, b) {
      function urgencyScore(item) {
        var score = 0;
        if (item.pct !== null && item.pct < TARGET_PCT) score += 200 + (TARGET_PCT - item.pct);
        score += item.wrongList.length * 15;
        score += item.hardCards.length * 8;
        score += item.pendingTopics.length * 2;
        if (item.pct !== null && item.pct >= TARGET_PCT && item.wrongList.length === 0 && item.hardCards.length === 0) score -= 50;
        return score;
      }
      return urgencyScore(b) - urgencyScore(a);
    });

    var hasAnyActivity =
      modalities.dailyQuizzes.total > 0 ||
      modalities.simulados.total > 0 ||
      modalities.flashcards.reviewed > 0 ||
      totalWrongAll > 0;

    var improvementHtml = "";
    if (!hasAnyActivity) {
      improvementHtml =
        '<div class="panel">' +
        '  <h3>O Que Posso Melhorar — Plano Personalizado (Semana ' + selectedWeek + ")</h3>" +
        '  <p class="muted">Assim que você responder aos primeiros quizzes diários (10Q), revisar flashcards SRS ou concluir um simulado, este relatório listará automaticamente as especialidades abaixo de <strong>85%</strong>, suas questões erradas e os cards críticos.</p>' +
        '  <div class="schedule-slot-actions" style="margin-top:12px">' +
        '    <button type="button" class="btn btn-primary btn-sm" data-home-q10="cardiologia">Começar 10Q de Cardiologia</button>' +
        '    <button type="button" class="btn btn-ghost btn-sm" data-home-fc-area="" data-home-fc-day="d1">Revisar Flashcards Dia 1</button>' +
        '    <button type="button" class="btn btn-ghost btn-sm" data-home-sim120="1">Ir para Simulado 120Q</button>' +
        "  </div>" +
        "</div>";
    } else {
      improvementHtml =
        '<div class="panel">' +
        '  <div class="panel-header">' +
        "    <div>" +
        '      <h3>O Que Posso Melhorar — Plano Priorizado (Semana ' + selectedWeek + ")</h3>" +
        '      <p class="muted">Ordenado por urgência abaixo de 85%, questões no Caderno de Erros e flashcards marcados como "Errei" ou "Difícil".</p>' +
        "    </div>" +
        (totalWrongAll > 0
          ? '<button type="button" class="btn btn-primary btn-sm" data-home-wrong-all="1">Refazer Todos os Erros (' + totalWrongAll + ")</button>"
          : "") +
        "  </div>" +
        '  <div class="report-priority-stack">' +
        priorityList.map(function (item) {
          var tone = "is-ok";
          var headline = "Desempenho dentro da meta ≥ 85% — manter revisões espaçadas.";
          if (item.pct !== null && item.pct < 70) {
            tone = "is-crit";
            headline = "Prioridade Alta: " + item.pct + "% de acertos (faltam +" + (TARGET_PCT - item.pct) + " p.p. para atingir 85%). Refazer resumo guiado e lista de erros.";
          } else if (item.pct !== null && item.pct < TARGET_PCT) {
            tone = "is-warn";
            headline = "Reforço Necessário: " + item.pct + "% de acertos (faltam +" + (TARGET_PCT - item.pct) + " p.p. para atingir 85%). Revisar flashcards difíceis e treinar 10Q.";
          } else if (item.pct === null && (item.wrongList.length > 0 || item.hardCards.length > 0)) {
            tone = "is-warn";
            headline = "Pontos de melhoria detectados em cards difíceis ou erros anteriores.";
          } else if (item.pct === null) {
            tone = "is-neutral";
            headline = "Sem questões respondidas nesta área na Semana " + selectedWeek + ". Execute o bloco de 10 questões do dia.";
          }

          var wrongPreview = item.wrongList.slice(0, 4).map(function (wq) {
            var lbl = wq.institution ? (wq.institution + " " + wq.year) : ("Quiz S" + (wq.week || selectedWeek));
            var txt = String(wq.stem || "").replace(/\s+/g, " ").slice(0, 120);
            return "<li><strong>[" + esc(lbl) + "]</strong> " + esc(txt) + "...</li>";
          }).join("");

          var hardPreview = item.hardCards.slice(0, 4).map(function (hc) {
            var rLbl = hc.status.lastRating === "again" ? "Errei" : "Difícil";
            return "<li><strong>[" + esc(rLbl) + " · " + esc(hc.card.tag || "Card") + "]</strong> " + esc(String(hc.card.front || "").slice(0, 110)) + "</li>";
          }).join("");

          return (
            '<div class="report-priority-card ' + tone + '">' +
            '  <div class="report-priority-head">' +
            '    <div><span class="dot" style="background:' + esc(item.area.color) + '"></span> <strong>' + esc(item.area.name) + " · Semana " + selectedWeek + "</strong></div>" +
            renderStatusBadge(item.pct) +
            "  </div>" +
            '  <p style="margin:6px 0 10px">' + esc(headline) + "</p>" +
            (wrongPreview
              ? '<div class="report-detail-block"><strong>Questões para revisar (' + item.wrongList.length + '):</strong><ul>' + wrongPreview + "</ul></div>"
              : "") +
            (hardPreview
              ? '<div class="report-detail-block"><strong>Flashcards críticos ("Errei" / "Difícil" — ' + item.hardCards.length + '):</strong><ul>' + hardPreview + "</ul></div>"
              : "") +
            (item.pendingTopics.length
              ? '<div class="muted small-txt" style="margin-top:6px">Tópicos ainda não marcados na semana: ' + esc(item.pendingTopics.map(function (tp) { return tp.title; }).join(" · ")) + "</div>"
              : "") +
            '  <div class="schedule-slot-actions" style="margin-top:10px">' +
            (item.wrongList.length
              ? '<button type="button" class="btn btn-primary btn-sm" data-home-wrong="' + esc(item.areaId) + '">Refazer Erros de ' + esc(item.area.shortName || item.area.name) + " (" + item.wrongList.length + ")</button>"
              : "") +
            '    <button type="button" class="btn btn-ghost btn-sm" data-home-resumo="' + esc(item.areaId) + '" data-home-day="sab">Revisar Resumo</button>' +
            '    <button type="button" class="btn btn-ghost btn-sm" data-home-fc-area="' + esc(item.areaId) + '" data-home-fc-day="sab">Flashcards SRS (' + item.fcTotal + ")</button>" +
            '    <button type="button" class="btn btn-ghost btn-sm" data-home-q10="' + esc(item.areaId) + '">Nova Bateria 10Q</button>' +
            "  </div>" +
            "</div>"
          );
        }).join("") +
        "  </div>" +
        "</div>";
    }

    return weeksPanoramaHtml + areaTableHtml + modHtml + improvementHtml;
  }

  /* ======================= RENDER & EVENT BINDING ======================= */
  function toggleSlotItems(slot) {
    if (!slot || slot.isBreak || !global.StudyState) return;
    var st = evaluateSlotCompletion(slot);
    var makeDone = !st.done;
    var taskIds = slot.taskIds || [];
    var topicIds = slot.topicIds || [];
    var i;
    for (i = 0; i < taskIds.length; i++) {
      if (isTaskDone(taskIds[i]) !== makeDone) {
        global.StudyState.toggleDailyTask(taskIds[i]);
      }
    }
    for (i = 0; i < topicIds.length; i++) {
      if (isTopicDone(topicIds[i]) !== makeDone) {
        global.StudyState.toggleTopic(topicIds[i]);
      }
    }
    if (taskIds.length === 0 && topicIds.length === 0 && slot.fallbackTaskId) {
      if (isTaskDone(slot.fallbackTaskId) !== makeDone) {
        global.StudyState.toggleDailyTask(slot.fallbackTaskId);
      }
    }
    if (global.StudyEngine && typeof global.StudyEngine.renderSidebar === "function") {
      global.StudyEngine.renderSidebar();
    }
  }

  function bindEvents(container, api) {
    var i;
    var wkBtns = container.querySelectorAll("[data-home-week-seg]");
    for (i = 0; i < wkBtns.length; i++) {
      wkBtns[i].addEventListener("click", function () {
        selectedWeek = Number(this.getAttribute("data-home-week-seg")) || 1;
        saveUiState();
        render(container, api);
      });
    }

    var subBtns = container.querySelectorAll("[data-home-subtab]");
    for (i = 0; i < subBtns.length; i++) {
      subBtns[i].addEventListener("click", function () {
        selectedSubTab = this.getAttribute("data-home-subtab") || "horario";
        saveUiState();
        render(container, api);
      });
    }

    var schedDays = container.querySelectorAll("[data-sched-day]");
    for (i = 0; i < schedDays.length; i++) {
      schedDays[i].addEventListener("click", function () {
        selectedDay = this.getAttribute("data-sched-day") || "d1";
        showAllDays = false;
        saveUiState();
        render(container, api);
      });
    }

    var jumpDayBtns = container.querySelectorAll("[data-jump-day]");
    for (i = 0; i < jumpDayBtns.length; i++) {
      jumpDayBtns[i].addEventListener("click", function () {
        selectedDay = this.getAttribute("data-jump-day") || "d1";
        showAllDays = false;
        saveUiState();
        render(container, api);
      });
    }

    var allDaysBtn = container.querySelector("[data-sched-all]");
    if (allDaysBtn) {
      allDaysBtn.addEventListener("click", function () {
        showAllDays = this.getAttribute("data-sched-all") === "1";
        saveUiState();
        render(container, api);
      });
    }

    var rotDays = container.querySelectorAll("[data-rot-day]");
    for (i = 0; i < rotDays.length; i++) {
      rotDays[i].addEventListener("click", function () {
        roteiroDay = this.getAttribute("data-rot-day") || "d1";
        saveUiState();
        render(container, api);
      });
    }

    var rotSemBtns = container.querySelectorAll("[data-home-roteiro-semana]");
    for (i = 0; i < rotSemBtns.length; i++) {
      rotSemBtns[i].addEventListener("click", function () {
        selectedSubTab = "roteiro";
        roteiroDay = "semana";
        saveUiState();
        render(container, api);
      });
    }

    var slotCbs = container.querySelectorAll("[data-slot-toggle]");
    for (i = 0; i < slotCbs.length; i++) {
      slotCbs[i].addEventListener("change", function () {
        var slotId = this.getAttribute("data-slot-toggle");
        var slot = slotRegistry[slotId];
        toggleSlotItems(slot);
        render(container, api);
      });
    }

    var rotTopics = container.querySelectorAll("[data-rot-topic]");
    for (i = 0; i < rotTopics.length; i++) {
      rotTopics[i].addEventListener("change", function () {
        var tid = this.getAttribute("data-rot-topic");
        if (global.StudyState) global.StudyState.toggleTopic(tid);
        if (global.StudyEngine && typeof global.StudyEngine.renderSidebar === "function") {
          global.StudyEngine.renderSidebar();
        }
        render(container, api);
      });
    }

    var rotTasks = container.querySelectorAll("[data-rot-task]");
    for (i = 0; i < rotTasks.length; i++) {
      rotTasks[i].addEventListener("change", function () {
        var taskId = this.getAttribute("data-rot-task");
        if (global.StudyState) global.StudyState.toggleDailyTask(taskId);
        render(container, api);
      });
    }

    var goalCbs = container.querySelectorAll("[data-goal-toggle]");
    for (i = 0; i < goalCbs.length; i++) {
      goalCbs[i].addEventListener("change", function () {
        var oid = this.getAttribute("data-goal-toggle");
        if (global.StudyState && typeof global.StudyState.toggleObjective === "function") {
          global.StudyState.toggleObjective(oid);
        }
        var lbl = this.closest("label");
        if (lbl) lbl.classList.toggle("is-checked", this.checked);
      });
    }

    var resumoBtns = container.querySelectorAll("[data-home-resumo]");
    for (i = 0; i < resumoBtns.length; i++) {
      resumoBtns[i].addEventListener("click", function () {
        var areaId = this.getAttribute("data-home-resumo") || "all";
        var dId = this.getAttribute("data-home-day") || "d1";
        if (global.StudyEngine && typeof global.StudyEngine.openResumos === "function") {
          global.StudyEngine.openResumos(selectedWeek, dId, areaId);
        }
      });
    }

    var weekOpenBtns = container.querySelectorAll("[data-home-week]");
    for (i = 0; i < weekOpenBtns.length; i++) {
      weekOpenBtns[i].addEventListener("click", function () {
        var areaId = this.getAttribute("data-home-week");
        if (areaId && global.StudyEngine && typeof global.StudyEngine.openWeek === "function") {
          global.StudyEngine.openWeek(areaId, selectedWeek);
        }
      });
    }

    var fcBtns = container.querySelectorAll("[data-home-fc-area]");
    for (i = 0; i < fcBtns.length; i++) {
      fcBtns[i].addEventListener("click", function () {
        var areaId = this.getAttribute("data-home-fc-area") || "";
        var dId = this.getAttribute("data-home-fc-day") || "";
        if (global.StudyEngine && typeof global.StudyEngine.openFlashcards === "function") {
          global.StudyEngine.openFlashcards(areaId, selectedWeek, dId);
        } else if (global.QuizEngine && typeof global.QuizEngine.renderFlashcardsView === "function") {
          global.QuizEngine.renderFlashcardsView(container, areaId, selectedWeek, dId);
        }
      });
    }

    var q10Btns = container.querySelectorAll("[data-home-q10]");
    for (i = 0; i < q10Btns.length; i++) {
      q10Btns[i].addEventListener("click", function () {
        var areaId = this.getAttribute("data-home-q10");
        if (areaId && global.QuizEngine && typeof global.QuizEngine.launchDaily10Quiz === "function") {
          global.QuizEngine.launchDaily10Quiz(container, areaId, selectedWeek, function () {
            render(container, api);
          }, "Voltar ao Início");
        }
      });
    }

    var wrongBtns = container.querySelectorAll("[data-home-wrong]");
    for (i = 0; i < wrongBtns.length; i++) {
      wrongBtns[i].addEventListener("click", function () {
        var areaId = this.getAttribute("data-home-wrong") || "";
        if (global.QuizEngine && typeof global.QuizEngine.launchWrongQuestionsSession === "function") {
          global.QuizEngine.launchWrongQuestionsSession(container, areaId || null, selectedWeek, function () {
            render(container, api);
          }, "Voltar ao Relatório");
        }
      });
    }

    var wrongAllBtns = container.querySelectorAll("[data-home-wrong-all]");
    for (i = 0; i < wrongAllBtns.length; i++) {
      wrongAllBtns[i].addEventListener("click", function () {
        if (global.QuizEngine && typeof global.QuizEngine.launchWrongQuestionsSession === "function") {
          global.QuizEngine.launchWrongQuestionsSession(container, null, null, function () {
            render(container, api);
          }, "Voltar ao Relatório");
        }
      });
    }

    var sim120Btns = container.querySelectorAll("[data-home-sim120]");
    for (i = 0; i < sim120Btns.length; i++) {
      sim120Btns[i].addEventListener("click", function () {
        if (global.QuizEngine && typeof global.QuizEngine.launchSunday120Simulado === "function") {
          global.QuizEngine.launchSunday120Simulado(container, function () {
            render(container, api);
          }, "Voltar ao Início");
        }
      });
    }

    var satSimBtns = container.querySelectorAll("[data-home-sat-similar]");
    for (i = 0; i < satSimBtns.length; i++) {
      satSimBtns[i].addEventListener("click", function () {
        var wkArg = this.getAttribute("data-home-sat-similar");
        var wkVal = wkArg && wkArg !== "all" ? Number(wkArg) : null;
        if (global.QuizEngine && typeof global.QuizEngine.launchSaturdaySimilarSession === "function") {
          global.QuizEngine.launchSaturdaySimilarSession(container, wkVal, function () {
            render(container, api);
          }, "Voltar ao Início");
        }
      });
    }

    var sunQBtns = container.querySelectorAll("[data-home-sun-q]");
    for (i = 0; i < sunQBtns.length; i++) {
      sunQBtns[i].addEventListener("click", function () {
        if (global.QuizEngine && typeof global.QuizEngine.launchSundayCarryoverQuestions === "function") {
          global.QuizEngine.launchSundayCarryoverQuestions(container, null, function () {
            render(container, api);
          }, "Voltar ao Início");
        }
      });
    }

    var sunFcBtns = container.querySelectorAll("[data-home-sun-fc]");
    for (i = 0; i < sunFcBtns.length; i++) {
      sunFcBtns[i].addEventListener("click", function () {
        if (global.QuickStudyFlashcards && typeof global.QuickStudyFlashcards.launchSundayCarryoverFlashcards === "function") {
          global.QuickStudyFlashcards.launchSundayCarryoverFlashcards(container, null, function () {
            render(container, api);
          }, "Voltar ao Início");
        }
      });
    }

    var printBtn = container.querySelector("[data-home-print]");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        if (typeof global.print === "function") global.print();
      });
    }

    var exportBtn = container.querySelector("[data-home-export-hub]");
    if (exportBtn) {
      exportBtn.addEventListener("click", function () {
        if (global.StudyEngine && typeof global.StudyEngine.openPlugin === "function") {
          global.StudyEngine.openPlugin("export_hub");
        }
      });
    }

    var obsBtn = container.querySelector("[data-open-residency-obs]");
    if (obsBtn) {
      obsBtn.addEventListener("click", function () {
        if (global.StudyEngine && typeof global.StudyEngine.openPlugin === "function") {
          global.StudyEngine.openPlugin("observatorio_residencia");
        }
      });
    }

    var toggleSemBtns = container.querySelectorAll("[data-toggle-semesters]");
    for (i = 0; i < toggleSemBtns.length; i++) {
      toggleSemBtns[i].addEventListener("click", function () {
        hideSemesters = !hideSemesters;
        saveUiState();
        render(container, api);
      });
    }
  }

  function renderJourneyBanner(api) {
    var j = api && typeof api.getJourney === "function" ? api.getJourney() : null;
    if (!j) return "";

    var totalP = Number(j.totalPeriods) || 12;
    var activeP = Number(j.activePeriod) || 5;
    if (hideSemesters) {
      return (
        '<section class="panel journey-card is-collapsed" aria-label="Projeto Medicina 1–12">' +
        '  <div class="journey-collapsed-info">' +
        '    <span class="hero-kicker">PROJETO MEDICINA 1–12</span>' +
        '    <span class="small-txt muted">Semestres ocultos · Foco atual: ' + activeP + "º Período</span>" +
        "  </div>" +
        '  <div class="journey-collapsed-actions">' +
        '    <button type="button" class="btn btn-ghost btn-sm" data-open-residency-obs="1">Residência BR →</button>' +
        '    <button type="button" class="btn btn-soft btn-sm" data-toggle-semesters="1" aria-expanded="false">Mostrar semestres</button>' +
        "  </div>" +
        "</section>"
      );
    }

    var cycles = Array.isArray(j.cycles) ? j.cycles : [];
    var phases = Array.isArray(j.routinePhases) ? j.routinePhases : [];

    var cyclesHtml = cycles.map(function (c) {
      var cls = c.status === "done" ? "is-done" : (c.status === "current" ? "is-current" : "is-upcoming");
      return (
        '<div class="journey-cycle-pill ' + cls + '">' +
        '  <div class="journey-cycle-top">' +
        "    <strong>" + esc(c.label) + "</strong>" +
        '    <span class="badge">' + esc(c.range) + "</span>" +
        "  </div>" +
        '  <div class="small-txt muted">' + esc(c.note || "") + "</div>" +
        "</div>"
      );
    }).join("");

    var periodsHtml = "";
    for (var p = 1; p <= totalP; p++) {
      var pCls = p < activeP ? "is-done" : (p === activeP ? "is-current" : "is-upcoming");
      var pTitle = p < activeP
        ? (p + "º período (concluído)")
        : (p === activeP ? (p + "º período (em preparação nas férias)") : (p + "º período (próximos módulos)"));
      periodsHtml +=
        '<div class="journey-period-chip ' + pCls + '" title="' + esc(pTitle) + '">' +
        p + "º" + (p === activeP ? " • Foco" : "") +
        "</div>";
    }

    var phasesHtml = phases.map(function (ph) {
      return (
        '<div class="journey-phase-item">' +
        '  <div class="badge">' + esc(ph.badge) + "</div>" +
        "  <strong>" + esc(ph.title) + "</strong>" +
        '  <p class="small-txt muted">' + esc(ph.desc) + "</p>" +
        "</div>"
      );
    }).join("");

    return (
      '<section class="panel journey-card" aria-label="Projeto Medicina 1–12">' +
      '  <div class="journey-top">' +
      "    <div>" +
      '      <span class="hero-kicker">PROJETO MEDICINA 1–12 · RUMO À RESIDÊNCIA</span>' +
      '      <h1 class="journey-title">Preparação para o ' + activeP + "º Período (Ciclo Clínico)</h1>" +
      "    </div>" +
      '    <div class="journey-badges">' +
      '      <span class="badge badge-ok">' + esc(j.currentStatusLabel || "Em férias · Pré-5º período") + "</span>" +
      '      <span class="badge badge-warn">' + esc(j.startDateLabel || "Início: final de jan ou fev · data a definir") + "</span>" +
      '      <button type="button" class="btn btn-ghost btn-sm journey-toggle-btn" data-toggle-semesters="1" aria-expanded="true">Ocultar semestres</button>' +
      "    </div>" +
      "  </div>" +
      '  <p class="journey-desc muted">' + esc(j.activeBlockSummary || "") + "</p>" +
      (cyclesHtml ? '<div class="journey-cycles">' + cyclesHtml + "</div>" : "") +
      '  <div class="journey-periods-bar" aria-label="Progresso do 1º ao 12º período">' + periodsHtml + "</div>" +
      (phasesHtml
        ? '  <details class="didactic-drawer journey-drawer">' +
          "    <summary>Ver rotina do Projeto 1–12 (Pré-período → Aulas → Revisão Final 90%)</summary>" +
          '    <div class="journey-phases-grid">' + phasesHtml + "</div>" +
          "  </details>"
        : "") +
      '  <div class="journey-footer">' +
      '    <span class="small-txt muted">Panorama nacional de editais, bancas, tendências de questões e ocupação das vagas (2020–2026):</span>' +
      '    <button type="button" class="btn btn-primary btn-sm" data-open-residency-obs="1">Observatório de Residência Médica (2020–2026) →</button>' +
      "  </div>" +
      "</section>"
    );
  }

  function render(container, api) {
    loadUiState();
    var orderedAreas = getOrderedAreas(api);
    var weekReport = computeWeekOverallReport(api, orderedAreas, selectedWeek);
    var totalWrongAll = Object.keys((global.StudyState.get && global.StudyState.get().wrongQuestionIds) || {}).length;

    // Week completed slots across all 7 days
    var weekDoneSlots = 0;
    var weekTotSlots = 0;
    for (var di = 0; di < ALL_DAYS.length; di++) {
      var st = computeDayStats(buildDaySlots(api, orderedAreas, selectedWeek, ALL_DAYS[di].id));
      weekDoneSlots += st.doneStudySlots;
      weekTotSlots += st.totalStudySlots;
    }
    var weekPct = weekTotSlots ? Math.round((weekDoneSlots / weekTotSlots) * 100) : 0;

    var weekSegHtml = [1, 2, 3, 4].map(function (w) {
      return '<button type="button" class="seg-btn ' + (selectedWeek === w ? "is-active" : "") + '" data-home-week-seg="' + w + '">S' + w + "</button>";
    }).join("");

    var perfKpiVal = weekReport.pct !== null ? weekReport.pct + "%" : "—";
    var perfKpiTone = weekReport.pct === null ? "" : (weekReport.pct >= TARGET_PCT ? "color:var(--ok)" : (weekReport.pct >= 70 ? "color:var(--warn)" : "color:var(--err)"));

    var subTabsHtml = [
      { id: "horario", label: "Horário Semanal (08h–20h)" },
      { id: "roteiro", label: "Roteiro & Objetivos" },
      { id: "relatorio", label: "Relatório & Meta 85%" }
    ].map(function (st) {
      return '<button type="button" class="subtab ' + (selectedSubTab === st.id ? "is-active" : "") + '" data-home-subtab="' + esc(st.id) + '">' + esc(st.label) + "</button>";
    }).join("");

    var mainBodyHtml = "";
    if (selectedSubTab === "roteiro") mainBodyHtml = renderRoteiroSubTab(api, orderedAreas);
    else if (selectedSubTab === "relatorio") mainBodyHtml = renderReportSubTab(api, orderedAreas);
    else mainBodyHtml = renderScheduleSubTab(api, orderedAreas);

    var journeyHtml = renderJourneyBanner(api);

    container.innerHTML =
      '<div class="home-page">' +
      journeyHtml +
      '  <div class="panel home-hero">' +
      '    <div class="home-hero-top">' +
      "      <div>" +
      '        <span class="hero-kicker">PREPARAÇÃO 5º PERÍODO (4 SEMANAS) · ROTINA 08H–20H &amp; META ≥ 85%</span>' +
      '        <h2 class="home-main-title">Cronograma Semanal &amp; Diagnóstico — Semana ' + selectedWeek + "</h2>" +
      '        <p class="muted">Estudos das 08:00 às 12:00 e das 14:00 às 20:00 (almoço 12h–14h) integrando as 4 áreas, roteiro diário e relatório de desempenho.</p>' +
      "      </div>" +
      '      <div class="seg-control" aria-label="Selecionar semana">' + weekSegHtml + "</div>" +
      "    </div>" +
      '    <div class="kpi-strip home-kpi-strip">' +
      '      <div class="kpi-card">' +
      '        <div class="kpi-val">' + weekPct + "%</div>" +
      '        <div class="kpi-lbl">Blocos S' + selectedWeek + " (" + weekDoneSlots + "/" + weekTotSlots + ") · " + weekReport.topicsDone + "/" + weekReport.topicsTotal + " tópicos</div>" +
      "      </div>" +
      '      <div class="kpi-card">' +
      '        <div class="kpi-val" style="' + perfKpiTone + '">' + esc(perfKpiVal) + "</div>" +
      '        <div class="kpi-lbl">Acertos Semana ' + selectedWeek + " (Meta ≥ 85%)</div>" +
      "      </div>" +
      '      <div class="kpi-card">' +
      '        <div class="kpi-val">' + weekReport.fcReviewed + "/" + weekReport.fcTotal + "</div>" +
      '        <div class="kpi-lbl">Flashcards S' + selectedWeek + (weekReport.fcRetention !== null ? " · " + weekReport.fcRetention + "% retenção" : "") + "</div>" +
      "      </div>" +
      '      <button type="button" class="kpi-card kpi-card-btn" data-home-subtab="relatorio">' +
      '        <div class="kpi-val">' + totalWrongAll + "</div>" +
      '        <div class="kpi-lbl">Caderno de Erros Ativos →</div>' +
      "      </button>" +
      "    </div>" +
      '    <div class="subtabs home-subtabs">' + subTabsHtml + "</div>" +
      "  </div>" +
      mainBodyHtml +
      "</div>";

    bindEvents(container, api);
  }

  R.registerTabPlugin({
    id: "painel_semanal",
    label: "Início",
    primary: true,
    order: 1,
    render: render
  });
})(window);
