/**
 * export_hub_plugin.js — Plugin OCP para Exportação & Integrações
 * (Obsidian Markdown, Obsidian JSON Canvas 1.0, Google Sheets / Excel CSV e Google Docs).
 *
 * Registra-se via StudyRoadmap.registerTabPlugin() sem alterar o núcleo da aplicação.
 * Compatível estritamente com ES2017 (Safari iOS 12+ / macOS WebKit).
 */
(function (global) {
  "use strict";

  var R = global.StudyRoadmap;
  if (!R || typeof R.registerTabPlugin !== "function") return;

  var TARGET_PCT = 85;
  var CANONICAL_ORDER = ["cardiologia", "pneumologia", "endocrinologia", "nefrologia"];
  var DAYS_ORDER = [
    { id: "d1", label: "Segunda-feira (D1)" },
    { id: "d2", label: "Terça-feira (D2)" },
    { id: "d3", label: "Quarta-feira (D3)" },
    { id: "d4", label: "Quinta-feira (D4)" },
    { id: "d5", label: "Sexta-feira (D5)" },
    { id: "sab", label: "Sábado · Revisão Consolidada" },
    { id: "dom", label: "Domingo · Simulado 120Q" }
  ];

  var scopeWeek = "all"; // "all" | "1" | "2" | "3" | "4"
  var scopeArea = "all"; // "all" | areaId
  var lastPreviewTitle = "";
  var lastPreviewText = "";

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getOrderedAreas(api) {
    var areas = typeof api.getAreas === "function" ? api.getAreas() : [];
    var byId = {};
    var i;
    for (i = 0; i < areas.length; i++) {
      byId[areas[i].id] = areas[i];
    }
    var out = [];
    for (i = 0; i < CANONICAL_ORDER.length; i++) {
      if (byId[CANONICAL_ORDER[i]]) {
        out.push(byId[CANONICAL_ORDER[i]]);
        delete byId[CANONICAL_ORDER[i]];
      }
    }
    for (i = 0; i < areas.length; i++) {
      if (byId[areas[i].id]) out.push(areas[i]);
    }
    return out;
  }

  function getSelectedWeeks(wk) {
    if (wk && wk !== "all") {
      var n = Number(wk);
      if (n >= 1 && n <= 4) return [n];
    }
    return [1, 2, 3, 4];
  }

  function getSelectedAreas(api, areaId) {
    var ordered = getOrderedAreas(api);
    if (areaId && areaId !== "all") {
      var filtered = ordered.filter(function (a) { return a.id === areaId; });
      if (filtered.length) return filtered;
    }
    return ordered;
  }

  function getStateSnapshot() {
    if (global.StudyState && typeof global.StudyState.get === "function") {
      return global.StudyState.get() || {};
    }
    return {};
  }

  function isTopicDone(topicId) {
    return !!(global.StudyState && typeof global.StudyState.isTopicDone === "function" && global.StudyState.isTopicDone(topicId));
  }

  function isDailyTaskDone(taskId) {
    return !!(global.StudyState && typeof global.StudyState.isDailyTaskDone === "function" && global.StudyState.isDailyTaskDone(taskId));
  }

  function buildQuestionMap(api) {
    var map = {};
    var qz = typeof api.getQuizQuestions === "function" ? api.getQuizQuestions() : [];
    var ex = typeof api.getExamQuestions === "function" ? api.getExamQuestions() : [];
    var i;
    for (i = 0; i < qz.length; i++) map[qz[i].id] = qz[i];
    for (i = 0; i < ex.length; i++) map[ex[i].id] = ex[i];
    return map;
  }

  function computeAreaWeekMetrics(api, areaId, weekNum, qMap) {
    var state = getStateSnapshot();
    var qStats = state.questionStats || {};
    var history = Array.isArray(state.quizHistory) ? state.quizHistory : [];
    var wrongIds = state.wrongQuestionIds || {};
    var srsCards = state.srsCards || {};
    var lookup = qMap || buildQuestionMap(api);

    var wk = api.getWeek(areaId, weekNum);
    var topics = wk && Array.isArray(wk.topics) ? wk.topics : [];
    var doneTopics = 0;
    var i;
    for (i = 0; i < topics.length; i++) {
      if (isTopicDone(topics[i].id)) doneTopics++;
    }

    var answered = 0;
    var correct = 0;
    var qKeys = Object.keys(qStats);
    for (i = 0; i < qKeys.length; i++) {
      var st = qStats[qKeys[i]];
      var qObj = lookup[qKeys[i]];
      var stArea = (st && st.areaId) || (qObj && qObj.areaId) || "";
      var stWeek = (st && st.week) ? Number(st.week) : (qObj && qObj.week ? Number(qObj.week) : null);
      if (stArea !== areaId || stWeek !== Number(weekNum)) continue;
      if (!st || (st.attempts || 0) <= 0) continue;
      answered++;
      if (st.lastCorrect === true) correct++;
    }

    if (answered === 0) {
      var bKey = areaId + "::" + Number(weekNum);
      for (i = 0; i < history.length; i++) {
        var h = history[i];
        if (h.breakdown && h.breakdown[bKey]) {
          answered += h.breakdown[bKey].total || 0;
          correct += h.breakdown[bKey].correct || 0;
        } else if (h.areaId === areaId && Number(h.week) === Number(weekNum)) {
          answered += h.total || 0;
          correct += h.score || 0;
        }
      }
    }

    var pct = answered > 0 ? Math.round((correct / answered) * 100) : null;
    var wrongCount = 0;
    var wKeys = Object.keys(wrongIds);
    for (i = 0; i < wKeys.length; i++) {
      var wq = lookup[wKeys[i]];
      if (wq && wq.areaId === areaId && Number(wq.week) === Number(weekNum)) wrongCount++;
    }

    var cards = typeof api.getFlashcards === "function" ? api.getFlashcards(areaId, weekNum) : [];
    var fcReviewed = 0;
    var fcMastered = 0;
    var hardCards = [];
    for (i = 0; i < cards.length; i++) {
      var cs = srsCards[cards[i].id];
      if (!cs) continue;
      fcReviewed++;
      if (cs.lastRating === "good" || cs.lastRating === "easy") {
        fcMastered++;
      } else if (cs.lastRating === "again" || cs.lastRating === "hard") {
        hardCards.push({ card: cards[i], rating: cs.lastRating });
      }
    }

    return {
      week: wk,
      topicsTotal: topics.length,
      topicsDone: doneTopics,
      topicsPct: topics.length ? Math.round((doneTopics / topics.length) * 100) : 0,
      answered: answered,
      correct: correct,
      pct: pct,
      wrongCount: wrongCount,
      fcTotal: cards.length,
      fcReviewed: fcReviewed,
      fcMastered: fcMastered,
      hardCards: hardCards
    };
  }

  function weekWikilinkName(areaName, weekNum) {
    return areaName + " - Semana " + weekNum;
  }

  /* ======================= 1. OBSIDIAN FLAVORED MARKDOWN ======================= */
  function buildObsidianMarkdown(api, opts) {
    var o = opts || {};
    var weeks = getSelectedWeeks(o.week);
    var areas = getSelectedAreas(api, o.areaId);
    var qMap = buildQuestionMap(api);
    var today = new Date().toISOString().slice(0, 10);
    var scopeLabel = (weeks.length === 1 ? "Semana " + weeks[0] : "Semanas 1-4") +
      (areas.length === 1 ? " · " + areas[0].name : " · 4 Áreas");

    var lines = [];
    lines.push("---");
    lines.push('title: "Caderno Clínica Médica — ' + scopeLabel.replace(/"/g, "'") + '"');
    lines.push("date: " + today);
    lines.push("meta_acerto: 85");
    lines.push("tags:");
    lines.push("  - clinica-medica");
    lines.push("  - residencia-medica");
    for (var ai = 0; ai < areas.length; ai++) {
      lines.push("  - " + areas[ai].id);
    }
    lines.push("aliases:");
    lines.push('  - "Roadmap Clínica Médica (' + scopeLabel.replace(/"/g, "'") + ')"');
    lines.push("---");
    lines.push("");
    lines.push("# Caderno de Estudos — Clínica Médica (" + scopeLabel + ")");
    lines.push("");
    lines.push("> [!abstract] Organização do Ciclo & Critério de Aprovação");
    lines.push("> Horário diário **08:00–12:00** e **14:00–20:00** (pausa 12h–14h), cobrindo 4 especialidades por dia, Sábado para revisão consolidada e Domingo para Simulado de 120 questões. Meta mínima semanal: **≥ 85% de acertos**.");
    lines.push("");

    var corMap = {
      "cardiologia::1": ["[[Cardiologia - Semana 4]]", "[[Nefrologia - Semana 3]]"],
      "cardiologia::4": ["[[Cardiologia - Semana 1]]", "[[Pneumologia - Semana 1]]"],
      "endocrinologia::1": ["[[Nefrologia - Semana 3]]", "[[Endocrinologia - Semana 4]]"],
      "endocrinologia::2": ["[[Nefrologia - Semana 1]]"],
      "nefrologia::1": ["[[Endocrinologia - Semana 2]]", "[[Nefrologia - Semana 2]]"],
      "nefrologia::2": ["[[Nefrologia - Semana 4]]", "[[Nefrologia - Semana 3]]"],
      "pneumologia::1": ["[[Pneumologia - Semana 2]]"]
    };

    for (var wi = 0; wi < weeks.length; wi++) {
      var wNum = weeks[wi];
      lines.push("## Semana " + wNum);
      lines.push("");

      for (var i = 0; i < areas.length; i++) {
        var area = areas[i];
        var m = computeAreaWeekMetrics(api, area.id, wNum, qMap);
        var wk = m.week;
        if (!wk) continue;
        var goals = typeof api.getStudyGoals === "function" ? api.getStudyGoals(area.id, wNum) : null;
        var noteTitle = weekWikilinkName(area.name, wNum);

        lines.push("### " + area.name + " · S" + wNum + " — " + wk.title);
        lines.push("");
        lines.push("**Nota vinculada:** [[" + noteTitle + "]] · **Progresso:** " + m.topicsDone + "/" + m.topicsTotal + " tópicos · **Acerto:** " + (m.pct !== null ? m.pct + "%" : "Sem questões") + " · **Flashcards dominados:** " + m.fcMastered + "/" + m.fcTotal);
        if (wk.subtitle) lines.push("**Ementa:** " + wk.subtitle);
        lines.push("");

        var calloutType = m.pct !== null && m.pct >= TARGET_PCT ? "success" : (m.pct !== null && m.pct < TARGET_PCT ? "warning" : "info");
        var statusTxt = m.pct === null
          ? "Ainda sem questões respondidas nesta semana. Execute os blocos diários de 10 questões."
          : (m.pct >= TARGET_PCT
            ? "Meta atingida (" + m.pct + "% ≥ 85%). Manter revisão espaçada no Sábado."
            : "Abaixo da meta (" + m.pct + "% < 85%). Reforçar " + m.wrongCount + " erro(s) e " + m.hardCards.length + " flashcard(s) difíceis.");
        lines.push("> [!" + calloutType + "] Diagnóstico da Meta 85%");
        lines.push("> " + statusTxt);
        lines.push("");

        var topics = wk.topics || [];
        if (topics.length) {
          lines.push("#### Tópicos & Pontos-Chave");
          for (var ti = 0; ti < topics.length; ti++) {
            var tp = topics[ti];
            var mark = isTopicDone(tp.id) ? "x" : " ";
            lines.push("- [" + mark + "] **" + tp.title + "**" + (tp.summary ? " — " + tp.summary : ""));
            if (Array.isArray(tp.bullets)) {
              for (var bi = 0; bi < Math.min(3, tp.bullets.length); bi++) {
                lines.push("  - " + tp.bullets[bi]);
              }
            }
          }
          lines.push("");
        }

        if (goals && Array.isArray(goals.weeklyOutcomes) && goals.weeklyOutcomes.length) {
          lines.push("> [!tip] O que se espera dominar ao final da semana");
          for (var gi = 0; gi < goals.weeklyOutcomes.length; gi++) {
            lines.push("> - " + goals.weeklyOutcomes[gi]);
          }
          lines.push("");
        }

        if (Array.isArray(wk.clinicalPearls) && wk.clinicalPearls.length) {
          lines.push("**Pérolas Clínicas & Provas:**");
          for (var pi = 0; pi < wk.clinicalPearls.length; pi++) {
            lines.push("- " + wk.clinicalPearls[pi]);
          }
          lines.push("");
        }

        if (Array.isArray(wk.references) && wk.references.length) {
          lines.push("**Referências & Bases Atualizadas (UpToDate · PubMed · DATASUS):**");
          for (var ri = 0; ri < wk.references.length; ri++) {
            lines.push("- " + wk.references[ri]);
          }
          lines.push("");
        }

        var links = corMap[area.id + "::" + wNum];
        if (links && links.length) {
          lines.push("**Conexões clínicas no Vault:** " + links.join(" · "));
          lines.push("");
        }
      }
    }
    return lines.join("\n");
  }

  /* ======================= 2. OBSIDIAN JSON CANVAS 1.0 ======================= */
  function makeHexId(idx) {
    var hex = Number(idx).toString(16);
    while (hex.length < 4) hex = "0" + hex;
    return "a1b2c3d4e5f6" + hex;
  }

  function buildJsonCanvas(api) {
    var areas = getOrderedAreas(api);
    var qMap = buildQuestionMap(api);
    var nodes = [];
    var edges = [];
    var canvasColors = {
      cardiologia: "1",
      pneumologia: "5",
      endocrinologia: "3",
      nefrologia: "4"
    };

    var colWidth = 460;
    var rowHeight = 250;
    var groupPadding = 40;
    var idSeq = 1;
    var weekNodeIds = {};

    for (var ai = 0; ai < areas.length; ai++) {
      var area = areas[ai];
      var gx = ai * (colWidth + 90);
      var gy = 0;
      var gw = colWidth;
      var gh = groupPadding + 4 * rowHeight + 20;

      nodes.push({
        id: makeHexId(idSeq++),
        type: "group",
        x: gx,
        y: gy,
        width: gw,
        height: gh,
        color: canvasColors[area.id] || "6",
        label: area.name
      });

      for (var wNum = 1; wNum <= 4; wNum++) {
        var m = computeAreaWeekMetrics(api, area.id, wNum, qMap);
        var wk = m.week || { title: "Semana " + wNum, subtitle: "" };
        var statusLine = m.pct === null
          ? "Sem questões"
          : (m.pct >= TARGET_PCT ? "✅ " + m.pct + "% (Meta ≥85%)" : "⚠️ " + m.pct + "% (<85%)");

        var nodeId = makeHexId(idSeq++);
        weekNodeIds[area.id + "::" + wNum] = nodeId;

        nodes.push({
          id: nodeId,
          type: "text",
          x: gx + 20,
          y: gy + 50 + (wNum - 1) * rowHeight,
          width: colWidth - 40,
          height: 205,
          color: canvasColors[area.id] || "6",
          text:
            "### S" + wNum + " · " + wk.title + "\n" +
            "- **Tópicos:** " + m.topicsDone + "/" + m.topicsTotal + " (" + m.topicsPct + "%)\n" +
            "- **Desempenho:** " + statusLine + "\n" +
            "- **Flashcards:** " + m.fcMastered + "/" + m.fcTotal + " dominados\n\n" +
            (wk.subtitle || "")
        });

        if (wNum > 1) {
          edges.push({
            id: makeHexId(idSeq++),
            fromNode: weekNodeIds[area.id + "::" + (wNum - 1)],
            fromSide: "bottom",
            toNode: nodeId,
            toSide: "top",
            label: "S" + (wNum - 1) + " → S" + wNum
          });
        }
      }
    }

    // Conexões clínicas interdisciplinares entre especialidades
    var crossLinks = [
      { from: "cardiologia::1", to: "cardiologia::4", label: "SRAA / Terapia IC", fs: "right", ts: "right" },
      { from: "endocrinologia::1", to: "nefrologia::3", label: "Nefropatia Diabética / iSGLT2", fs: "right", ts: "left" },
      { from: "endocrinologia::2", to: "nefrologia::1", label: "CAD: AG & Potássio", fs: "right", ts: "left" },
      { from: "cardiologia::1", to: "nefrologia::3", label: "Meta PA na DRC", fs: "bottom", ts: "top" }
    ];

    for (var ci = 0; ci < crossLinks.length; ci++) {
      var cl = crossLinks[ci];
      if (weekNodeIds[cl.from] && weekNodeIds[cl.to]) {
        edges.push({
          id: makeHexId(idSeq++),
          fromNode: weekNodeIds[cl.from],
          fromSide: cl.fs || "right",
          toNode: weekNodeIds[cl.to],
          toSide: cl.ts || "left",
          label: cl.label
        });
      }
    }

    return JSON.stringify({ nodes: nodes, edges: edges }, null, 2);
  }

  /* ======================= 3. CSV GOOGLE SHEETS / EXCEL ======================= */
  function csvCell(val) {
    var s = String(val == null ? "" : val).replace(/\r?\n/g, " ");
    if (s.indexOf('"') !== -1 || s.indexOf(",") !== -1 || s.indexOf(";") !== -1) {
      return '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  }

  function buildPerformanceCsv(api, opts) {
    var o = opts || {};
    var weeks = getSelectedWeeks(o.week);
    var areas = getSelectedAreas(api, o.areaId);
    var qMap = buildQuestionMap(api);

    var rows = [
      [
        "Semana",
        "Especialidade",
        "Tema da Semana",
        "Topicos Concluidos",
        "Total Topicos",
        "% Topicos",
        "Questoes Respondidas",
        "Acertos",
        "% Acerto",
        "Meta 85%",
        "Erros Ativos",
        "Flashcards Dominados",
        "Total Flashcards"
      ]
    ];

    for (var wi = 0; wi < weeks.length; wi++) {
      var wNum = weeks[wi];
      for (var ai = 0; ai < areas.length; ai++) {
        var area = areas[ai];
        var m = computeAreaWeekMetrics(api, area.id, wNum, qMap);
        var wk = m.week;
        if (!wk) continue;
        var metaStatus = m.pct === null
          ? "Pendente"
          : (m.pct >= TARGET_PCT ? "Atingida (>=85%)" : "Abaixo da meta (<85%)");

        rows.push([
          "Semana " + wNum,
          area.name,
          wk.title,
          m.topicsDone,
          m.topicsTotal,
          m.topicsPct + "%",
          m.answered,
          m.correct,
          m.pct === null ? "-" : (m.pct + "%"),
          metaStatus,
          m.wrongCount,
          m.fcMastered,
          m.fcTotal
        ]);
      }
    }

    var lines = rows.map(function (r) {
      return r.map(csvCell).join(",");
    });
    return "\uFEFF" + lines.join("\r\n");
  }

  function buildScheduleCsv(api, opts) {
    var o = opts || {};
    var weeks = getSelectedWeeks(o.week);
    var areas = getOrderedAreas(api);

    var rows = [
      ["Semana", "Dia", "Horario", "Tipo", "Especialidade", "Assunto / Atividade", "Concluido"]
    ];

    var weekdayHours = [
      "08:00-10:00",
      "10:00-12:00",
      "14:00-16:00",
      "16:00-18:00"
    ];

    for (var wi = 0; wi < weeks.length; wi++) {
      var wNum = weeks[wi];
      for (var di = 0; di < DAYS_ORDER.length; di++) {
        var day = DAYS_ORDER[di];
        if (day.id === "dom") {
          rows.push(["Semana " + wNum, day.label, "08:00-12:00", "Simulado", "4 Areas", "Simulado Integrado 120 Questoes (2020+)", ""]);
          rows.push(["Semana " + wNum, day.label, "12:00-14:00", "Pausa", "-", "Intervalo de Almoco", "-"]);
          rows.push(["Semana " + wNum, day.label, "14:00-20:00", "Correcao", "Caderno de Erros", "Revisao comentada das questoes erradas + ajuste para meta >= 85%", ""]);
          continue;
        }

        for (var ai = 0; ai < areas.length; ai++) {
          if (ai === 2) {
            rows.push(["Semana " + wNum, day.label, "12:00-14:00", "Pausa", "-", "Intervalo de Almoco", "-"]);
          }
          var area = areas[ai];
          var wk = api.getWeek(area.id, wNum);
          var plan = wk && Array.isArray(wk.dailyPlan) ? wk.dailyPlan : [];
          var dayEntry = null;
          for (var pi = 0; pi < plan.length; pi++) {
            if (plan[pi].dayId === day.id) {
              dayEntry = plan[pi];
              break;
            }
          }
          var tasks = dayEntry && Array.isArray(dayEntry.tasks) ? dayEntry.tasks : [];
          var doneCount = 0;
          for (var ti = 0; ti < tasks.length; ti++) {
            if (isDailyTaskDone(tasks[ti].id)) doneCount++;
          }
          var statusStr = tasks.length ? (doneCount + "/" + tasks.length + " tarefas") : "0/0";
          rows.push([
            "Semana " + wNum,
            day.label,
            weekdayHours[ai] || "08:00-20:00",
            day.id === "sab" ? "Revisao Consolidada" : "Estudo Dirigido",
            area.name,
            (dayEntry && dayEntry.focus) ? dayEntry.focus : (wk ? wk.title : ""),
            statusStr
          ]);
        }

        rows.push([
          "Semana " + wNum,
          day.label,
          "18:00-20:00",
          day.id === "sab" ? "SRS Semanal" : "Pratica Ativa",
          "4 Areas",
          day.id === "sab"
            ? "Flashcards SRS consolidados da semana + fechamento de pendencias"
            : "40 questoes diarias (10/area) + Flashcards SRS do dia",
          ""
        ]);
      }
    }

    var lines = rows.map(function (r) {
      return r.map(csvCell).join(",");
    });
    return "\uFEFF" + lines.join("\r\n");
  }

  /* ======================= 4. RELATÓRIO PARA GOOGLE DOCS ======================= */
  function buildDiagnosticReport(api, opts) {
    var o = opts || {};
    var weeks = getSelectedWeeks(o.week);
    var areas = getSelectedAreas(api, o.areaId);
    var qMap = buildQuestionMap(api);
    var today = new Date().toISOString().slice(0, 10);

    var out = [];
    out.push("# Relatório Diagnóstico de Estudos — Clínica Médica (" + today + ")");
    out.push("Critério mínimo semanal exigido: **>= 85% de acertos** em questões diárias, quizzes e simulados.");
    out.push("");

    var totalAns = 0;
    var totalCor = 0;
    var belowTarget = [];

    for (var wi = 0; wi < weeks.length; wi++) {
      var wNum = weeks[wi];
      out.push("## Semana " + wNum);
      for (var ai = 0; ai < areas.length; ai++) {
        var area = areas[ai];
        var m = computeAreaWeekMetrics(api, area.id, wNum, qMap);
        if (!m.week) continue;
        totalAns += m.answered;
        totalCor += m.correct;
        var pctStr = m.pct !== null ? m.pct + "%" : "Sem questões respondidas";
        var flag = m.pct === null ? "PENDENTE" : (m.pct >= TARGET_PCT ? "OK (>=85%)" : "REFORÇAR (<85%)");
        out.push("- **" + area.name + " (" + m.week.title + ")**: " + pctStr + " [" + flag + "] · Tópicos " + m.topicsDone + "/" + m.topicsTotal + " · Erros ativos: " + m.wrongCount + " · Flashcards dominados: " + m.fcMastered + "/" + m.fcTotal);

        if ((m.pct !== null && m.pct < TARGET_PCT) || m.wrongCount > 0 || m.hardCards.length > 0) {
          belowTarget.push({
            week: wNum,
            area: area.name,
            title: m.week.title,
            pct: m.pct,
            wrongCount: m.wrongCount,
            hardCount: m.hardCards.length
          });
        }
      }
      out.push("");
    }

    var globalPct = totalAns > 0 ? Math.round((totalCor / totalAns) * 100) + "%" : "N/A";
    out.push("## Resumo Executivo");
    out.push("- Aproveitamento global no escopo selecionado: **" + globalPct + "** (" + totalCor + "/" + totalAns + " acertos).");
    out.push("- Blocos priorizados para revisão:");
    if (belowTarget.length === 0) {
      out.push("  - Nenhum bloco com pendência crítica no momento (ou ainda sem questões registradas).");
    } else {
      for (var bi = 0; bi < belowTarget.length; bi++) {
        var b = belowTarget[bi];
        out.push("  - **S" + b.week + " · " + b.area + "** (" + b.title + "): " + (b.pct !== null ? b.pct + "% · " : "") + b.wrongCount + " erro(s) · " + b.hardCount + " flashcard(s) difíceis.");
      }
    }
    return out.join("\n");
  }

  /* ======================= DOWNLOAD & CLIPBOARD HELPERS ======================= */
  function triggerDownload(filename, content, mime) {
    var blob = new Blob([content], { type: mime || "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    if (global.StudyEngine && typeof global.StudyEngine.announceStatus === "function") {
      global.StudyEngine.announceStatus("Arquivo " + filename + " preparado para download.");
    }
  }

  function copyToClipboard(text, statusEl, okMsg) {
    function notify(done) {
      if (statusEl) statusEl.textContent = done ? okMsg : "Não foi possível copiar automaticamente; use a pré-visualização abaixo.";
      if (done && global.StudyEngine && typeof global.StudyEngine.announceStatus === "function") {
        global.StudyEngine.announceStatus(okMsg);
      }
    }
    if (global.navigator && global.navigator.clipboard && typeof global.navigator.clipboard.writeText === "function") {
      global.navigator.clipboard.writeText(text).then(function () {
        notify(true);
      }, function () {
        notify(fallbackCopy(text));
      });
    } else {
      notify(fallbackCopy(text));
    }
  }

  function fallbackCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand && document.execCommand("copy");
      document.body.removeChild(ta);
      return !!ok;
    } catch (e) {
      return false;
    }
  }

  /* ======================= RENDER & INTERAÇÃO OCP ======================= */
  function render(container, api) {
    var areas = getOrderedAreas(api);
    var today = new Date().toISOString().slice(0, 10);

    var opts = { week: scopeWeek, areaId: scopeArea };
    var canvasData = JSON.parse(buildJsonCanvas(api));

    container.innerHTML =
      '<div class="panel">' +
      '  <div class="panel-header">' +
      "    <div>" +
      '      <span class="hero-kicker">INTEGRAÇÕES OCP · OBSIDIAN · GOOGLE SHEETS · GOOGLE DOCS</span>' +
      '      <h2 style="margin:4px 0 6px">Exportar Cadernos, Mapas &amp; Relatórios</h2>' +
      '      <p class="muted" style="margin:0">Gere arquivos padronizados prontos para abrir no Obsidian, importar no Google Sheets/Excel ou colar no Google Docs.</p>' +
      "    </div>" +
      "  </div>" +
      '  <div class="export-scope-bar">' +
      '    <div class="export-field">' +
      '      <label class="field-lbl" for="exp-week">Escopo de Semanas</label>' +
      '      <select id="exp-week" class="input">' +
      '        <option value="all"' + (scopeWeek === "all" ? " selected" : "") + ">Todas as Semanas (S1–S4 · 16 módulos)</option>" +
      [1, 2, 3, 4].map(function (w) {
        return '<option value="' + w + '"' + (String(scopeWeek) === String(w) ? " selected" : "") + ">Semana " + w + "</option>";
      }).join("") +
      "      </select>" +
      "    </div>" +
      '    <div class="export-field">' +
      '      <label class="field-lbl" for="exp-area">Especialidade</label>' +
      '      <select id="exp-area" class="input">' +
      '        <option value="all"' + (scopeArea === "all" ? " selected" : "") + ">Todas as 4 Especialidades</option>" +
      areas.map(function (a) {
        return '<option value="' + esc(a.id) + '"' + (scopeArea === a.id ? " selected" : "") + ">" + esc(a.name) + "</option>";
      }).join("") +
      "      </select>" +
      "    </div>" +
      "  </div>" +
      '  <div id="exp-status" class="muted small-txt" role="status" style="margin-top:10px;min-height:1.4em"></div>' +
      '  <div class="export-grid">' +
      '    <div class="mini-card export-card">' +
      "      <div>" +
      '        <div class="export-card-head"><h3>1. Caderno Obsidian (<code>.md</code>)</h3><span class="badge">Obsidian Flavored</span></div>' +
      '        <p class="export-meta">Inclui frontmatter YAML, callouts <code>&gt; [!tip]</code>/<code>[!warning]</code>, <code>[[wikilinks]]</code> entre módulos correlatos, checklists e metas da semana.</p>' +
      "      </div>" +
      '      <div class="export-actions">' +
      '        <button type="button" class="btn btn-primary btn-sm" id="btn-exp-md">Baixar .md</button>' +
      '        <button type="button" class="btn btn-ghost btn-sm" id="btn-copy-md">Copiar Markdown</button>' +
      '        <button type="button" class="btn btn-ghost btn-sm" id="btn-prev-md">Pré-visualizar</button>' +
      "      </div>" +
      "    </div>" +
      '    <div class="mini-card export-card">' +
      "      <div>" +
      '        <div class="export-card-head"><h3>2. Mapa Visual Obsidian (<code>.canvas</code>)</h3><span class="badge">JSON Canvas 1.0</span></div>' +
      '        <p class="export-meta">' + canvasData.nodes.length + " nós (4 grupos + 16 semanas) e " + canvasData.edges.length + " conexões clínicas interdisciplinares (HAS → IC, DM2 → DRC, DM1/CAD → Ácido-Básico).</p>" +
      "      </div>" +
      '      <div class="export-actions">' +
      '        <button type="button" class="btn btn-primary btn-sm" id="btn-exp-canvas">Baixar .canvas</button>' +
      '        <button type="button" class="btn btn-ghost btn-sm" id="btn-prev-canvas">Pré-visualizar JSON</button>' +
      "      </div>" +
      "    </div>" +
      '    <div class="mini-card export-card">' +
      "      <div>" +
      '        <div class="export-card-head"><h3>3. Planilha Google Sheets / Excel (<code>.csv</code>)</h3><span class="badge">UTF-8 BOM</span></div>' +
      '        <p class="export-meta">Exporte a tabela de desempenho por semana e especialidade (meta ≥ 85%) ou a grade semanal completa 08:00–20:00.</p>' +
      "      </div>" +
      '      <div class="export-actions">' +
      '        <button type="button" class="btn btn-primary btn-sm" id="btn-exp-csv-perf">CSV Meta 85%</button>' +
      '        <button type="button" class="btn btn-ghost btn-sm" id="btn-exp-csv-sched">CSV Horário 08h–20h</button>' +
      '        <button type="button" class="btn btn-ghost btn-sm" id="btn-prev-csv">Pré-visualizar CSV</button>' +
      "      </div>" +
      "    </div>" +
      '    <div class="mini-card export-card">' +
      "      <div>" +
      '        <div class="export-card-head"><h3>4. Relatório Diagnóstico (Google Docs / PDF)</h3><span class="badge badge-ok">Meta ≥ 85%</span></div>' +
      '        <p class="export-meta">Síntese executiva com especialidades abaixo de 85%, caderno de erros ativos, flashcards críticos e prioridades de revisão.</p>' +
      "      </div>" +
      '      <div class="export-actions">' +
      '        <button type="button" class="btn btn-primary btn-sm" id="btn-copy-doc">Copiar p/ Google Docs</button>' +
      '        <button type="button" class="btn btn-ghost btn-sm" id="btn-exp-doc">Baixar Relatório .md</button>' +
      '        <button type="button" class="btn btn-ghost btn-sm" id="btn-exp-print">Imprimir PDF</button>' +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      (lastPreviewText
        ? '<div class="export-preview" id="exp-preview-box">' +
          '  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">' +
          "    <strong>Pré-visualização: " + esc(lastPreviewTitle) + "</strong>" +
          '    <button type="button" class="btn btn-ghost btn-sm" id="btn-prev-close">Fechar prévia</button>' +
          "  </div>" +
          "  <pre>" + esc(lastPreviewText.slice(0, 6000)) + (lastPreviewText.length > 6000 ? "\n\n... [prévia truncada para exibição]" : "") + "</pre>" +
          "</div>"
        : "") +
      "</div>";

    var statusEl = container.querySelector("#exp-status");
    var wkSel = container.querySelector("#exp-week");
    var arSel = container.querySelector("#exp-area");

    if (wkSel) {
      wkSel.addEventListener("change", function () {
        scopeWeek = wkSel.value;
        lastPreviewText = "";
        render(container, api);
      });
    }
    if (arSel) {
      arSel.addEventListener("change", function () {
        scopeArea = arSel.value;
        lastPreviewText = "";
        render(container, api);
      });
    }

    function wire(id, fn) {
      var el = container.querySelector("#" + id);
      if (el) el.addEventListener("click", fn);
    }

    wire("btn-exp-md", function () {
      triggerDownload("clinmed_caderno_" + today + ".md", buildObsidianMarkdown(api, opts), "text/markdown;charset=utf-8");
      if (statusEl) statusEl.textContent = "Caderno Obsidian (.md) baixado com sucesso.";
    });
    wire("btn-copy-md", function () {
      copyToClipboard(buildObsidianMarkdown(api, opts), statusEl, "Markdown Obsidian copiado para a área de transferência.");
    });
    wire("btn-prev-md", function () {
      lastPreviewTitle = "Obsidian Markdown (.md)";
      lastPreviewText = buildObsidianMarkdown(api, opts);
      render(container, api);
    });

    wire("btn-exp-canvas", function () {
      triggerDownload("clinmed_mapa_estudos_" + today + ".canvas", buildJsonCanvas(api), "application/json;charset=utf-8");
      if (statusEl) statusEl.textContent = "Mapa JSON Canvas 1.0 (.canvas) baixado com sucesso.";
    });
    wire("btn-prev-canvas", function () {
      lastPreviewTitle = "JSON Canvas 1.0 (.canvas)";
      lastPreviewText = buildJsonCanvas(api);
      render(container, api);
    });

    wire("btn-exp-csv-perf", function () {
      triggerDownload("clinmed_desempenho_85_" + today + ".csv", buildPerformanceCsv(api, opts), "text/csv;charset=utf-8");
      if (statusEl) statusEl.textContent = "CSV de Desempenho & Meta 85% baixado (pronto para Google Sheets/Excel).";
    });
    wire("btn-exp-csv-sched", function () {
      triggerDownload("clinmed_horario_08_20_" + today + ".csv", buildScheduleCsv(api, opts), "text/csv;charset=utf-8");
      if (statusEl) statusEl.textContent = "CSV do Horário 08:00–20:00 baixado (pronto para Google Sheets/Excel).";
    });
    wire("btn-prev-csv", function () {
      lastPreviewTitle = "Planilha Meta ≥ 85% (CSV)";
      lastPreviewText = buildPerformanceCsv(api, opts);
      render(container, api);
    });

    wire("btn-copy-doc", function () {
      copyToClipboard(buildDiagnosticReport(api, opts), statusEl, "Relatório diagnóstico copiado (pronto para colar no Google Docs).");
    });
    wire("btn-exp-doc", function () {
      triggerDownload("clinmed_relatorio_diagnostico_" + today + ".md", buildDiagnosticReport(api, opts), "text/markdown;charset=utf-8");
      if (statusEl) statusEl.textContent = "Relatório Diagnóstico (.md) baixado com sucesso.";
    });
    wire("btn-exp-print", function () {
      if (typeof global.print === "function") global.print();
    });
    wire("btn-prev-close", function () {
      lastPreviewText = "";
      render(container, api);
    });
  }

  R.registerTabPlugin({
    id: "export_hub",
    label: "Exportar (Obsidian · Sheets · Docs)",
    primary: false,
    order: 80,
    render: render
  });

  global.StudyExportHub = {
    buildObsidianMarkdown: buildObsidianMarkdown,
    buildJsonCanvas: buildJsonCanvas,
    buildPerformanceCsv: buildPerformanceCsv,
    buildScheduleCsv: buildScheduleCsv,
    buildDiagnosticReport: buildDiagnosticReport
  };
})(window);
