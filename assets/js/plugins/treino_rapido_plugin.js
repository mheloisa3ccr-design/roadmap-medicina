/**
 * treino_rapido_plugin.js — Aba OCP "Estudo Rápido" (Questões Rápidas + Flashcards Rápidos)
 *
 * Funcionalidades:
 *  - Escopo claro: especificar "Revisão do Dia (Roteiro Seg–Sex)" ou "Semana Toda"
 *    em ambas as frentes (Questões e Flashcards).
 *  - Questões Rápidas: banco completo de Quizzes + Simulados 2020–2026 com presets de 1 clique;
 *    questões não respondidas vão automaticamente para a Revisão de Domingo, e questões erradas
 *    geram questões semelhantes na Revisão Programada de Sábado.
 *  - Flashcards Rápidos: banco exclusivo (StudyRoadmap.getQuickFlashcards, zero repetição com
 *    Estudos → Flashcards), relatório completo ao final listando todos os cards não acertados,
 *    e envio automático dos cards não avaliados para a Revisão de Domingo.
 *
 * Estritamente compatível com ES2017 (Safari iOS 12+ / macOS WebKit).
 */
(function (global) {
  "use strict";

  var R = global.StudyRoadmap;
  if (!R || typeof R.registerTabPlugin !== "function") return;

  var PREF_KEY = "clinmed_treino_rapido_v1";
  var DAYS = [
    { id: "d1", shortLabel: "Seg (D1)", fullLabel: "Segunda-feira" },
    { id: "d2", shortLabel: "Ter (D2)", fullLabel: "Terça-feira" },
    { id: "d3", shortLabel: "Qua (D3)", fullLabel: "Quarta-feira" },
    { id: "d4", shortLabel: "Qui (D4)", fullLabel: "Quinta-feira" },
    { id: "d5", shortLabel: "Sex (D5)", fullLabel: "Sexta-feira" }
  ];

  var prefs = {
    tab: "questoes",         // questoes | flashcards
    scope: "week",           // week | day
    day: "d1",               // d1..d5
    area: "",
    week: "1",
    origin: "all",           // all | exam | quiz
    priority: "unseen_first",
    count: "10",
    mode: "estudo",          // estudo | prova
    fcCount: "10"            // 5 | 10 | 15 | 20 | all
  };

  function loadPrefs() {
    try {
      if (!global.localStorage) return;
      var raw = global.localStorage.getItem(PREF_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return;
      if (parsed.tab === "questoes" || parsed.tab === "flashcards") prefs.tab = parsed.tab;
      if (parsed.scope === "week" || parsed.scope === "day") prefs.scope = parsed.scope;
      if (/^d[1-5]$/.test(String(parsed.day || ""))) prefs.day = String(parsed.day);
      if (typeof parsed.area === "string") prefs.area = parsed.area;
      if (parsed.week !== undefined && parsed.week !== null) prefs.week = String(parsed.week);
      if (parsed.origin === "all" || parsed.origin === "exam" || parsed.origin === "quiz") prefs.origin = parsed.origin;
      if (
        parsed.priority === "unseen_first" ||
        parsed.priority === "only_unseen" ||
        parsed.priority === "only_wrong" ||
        parsed.priority === "random"
      ) {
        prefs.priority = parsed.priority;
      }
      if (parsed.count) prefs.count = String(parsed.count);
      if (parsed.mode === "estudo" || parsed.mode === "prova") prefs.mode = parsed.mode;
      if (parsed.fcCount) prefs.fcCount = String(parsed.fcCount);
    } catch (e) {}
  }

  function savePrefs() {
    try {
      if (!global.localStorage) return;
      global.localStorage.setItem(PREF_KEY, JSON.stringify(prefs));
    } catch (e) {}
  }

  loadPrefs();

  function esc(str) {
    if (global.StudyFormatters && typeof global.StudyFormatters.esc === "function") {
      return global.StudyFormatters.esc(str);
    }
    var safe = str === undefined || str === null ? "" : String(str);
    return safe
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function norm(str) {
    if (global.StudyFormatters && typeof global.StudyFormatters.normalizeText === "function") {
      return global.StudyFormatters.normalizeText(str);
    }
    return String(str == null ? "" : str).toLowerCase();
  }

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function formatDuration(sec) {
    var sTotal = Math.max(0, Math.floor(sec || 0));
    var mm = Math.floor(sTotal / 60);
    var ss = sTotal % 60;
    return (mm < 10 ? "0" + mm : String(mm)) + ":" + (ss < 10 ? "0" + ss : String(ss));
  }

  function getDayLabel(dayId) {
    for (var i = 0; i < DAYS.length; i++) {
      if (DAYS[i].id === dayId) return DAYS[i].fullLabel;
    }
    return dayId || "";
  }

  function getDayIndex(dayId) {
    for (var i = 0; i < DAYS.length; i++) {
      if (DAYS[i].id === dayId) return i;
    }
    return 0;
  }

  function getDaySyllabusSummary(road, weekNum, dayId, areaFilter) {
    var areas = typeof road.getAreas === "function" ? road.getAreas() : [];
    var wkNum = Number(weekNum || 1) || 1;
    var items = [];
    for (var i = 0; i < areas.length; i++) {
      var a = areas[i];
      if (!a || (areaFilter && a.id !== areaFilter)) continue;
      var wk = typeof road.getWeek === "function" ? road.getWeek(a.id, wkNum) : null;
      var plan = wk && Array.isArray(wk.dailyPlan) ? wk.dailyPlan : [];
      var focus = "";
      for (var p = 0; p < plan.length; p++) {
        if (plan[p] && plan[p].dayId === dayId) {
          focus = plan[p].focus || "";
          break;
        }
      }
      if (!focus && wk) focus = wk.title || "";
      items.push("<strong>" + esc(a.shortName || a.name) + ":</strong> " + esc(focus));
    }
    return items.join(" • ");
  }

  function filterQuestionsByDay(pool, road, weekNum, dayId, areaFilter) {
    var wkNum = Number(weekNum || 1) || 1;
    var dIdx = getDayIndex(dayId);
    var weekScoped = [];
    var i;
    for (i = 0; i < pool.length; i++) {
      var q = pool[i];
      if (!q) continue;
      if (areaFilter && q.areaId !== areaFilter) continue;
      if (wkNum && Number(q.week) !== wkNum) continue;
      weekScoped.push(q);
    }
    if (!weekScoped.length) return [];

    // Tokens from the day's roteiro in each area
    var areas = typeof road.getAreas === "function" ? road.getAreas() : [];
    var tokensByArea = {};
    for (i = 0; i < areas.length; i++) {
      var a = areas[i];
      var wk = typeof road.getWeek === "function" ? road.getWeek(a.id, wkNum) : null;
      var plan = wk && Array.isArray(wk.dailyPlan) ? wk.dailyPlan : [];
      var focusStr = "";
      for (var p = 0; p < plan.length; p++) {
        if (plan[p] && plan[p].dayId === dayId) {
          focusStr = (plan[p].focus || "") + " " + (Array.isArray(plan[p].tasks) ? plan[p].tasks.map(function (t) { return t.text || ""; }).join(" ") : "");
          break;
        }
      }
      var toks = norm(focusStr).replace(/[^a-z0-9]+/g, " ").split(/\s+/).filter(function (tk) {
        return tk && tk.length >= 4;
      });
      tokensByArea[a.id] = toks;
    }

    var scored = [];
    for (i = 0; i < weekScoped.length; i++) {
      var cand = weekScoped[i];
      var aToks = tokensByArea[cand.areaId] || [];
      var hay = " " + norm((cand.stem || "") + " " + (cand.explanation || "")).replace(/[^a-z0-9]+/g, " ") + " ";
      var hits = 0;
      for (var k = 0; k < aToks.length; k++) {
        if (hay.indexOf(" " + aToks[k] + " ") !== -1) hits++;
      }
      var sliceMatch = (i % 5 === dIdx) ? 1 : 0;
      scored.push({ q: cand, hits: hits, sliceMatch: sliceMatch, idx: i });
    }

    var matched = scored.filter(function (s) { return s.hits > 0; });
    if (matched.length >= 4) {
      matched.sort(function (a, b) {
        if (b.hits !== a.hits) return b.hits - a.hits;
        return a.idx - b.idx;
      });
      return matched.map(function (m) { return m.q; });
    }

    // Fallback: combine keyword matches with deterministic day slice across 5 days
    var fallbackOut = [];
    var seenIds = {};
    for (i = 0; i < matched.length; i++) {
      if (!seenIds[matched[i].q.id]) {
        seenIds[matched[i].q.id] = true;
        fallbackOut.push(matched[i].q);
      }
    }
    for (i = 0; i < scored.length; i++) {
      if (scored[i].sliceMatch && !seenIds[scored[i].q.id]) {
        seenIds[scored[i].q.id] = true;
        fallbackOut.push(scored[i].q);
      }
    }
    return fallbackOut.length ? fallbackOut : weekScoped;
  }

  function getUnifiedPool(api) {
    var road = api || R;
    var quizzes = typeof road.getQuizQuestions === "function" ? road.getQuizQuestions() : [];
    var exams = typeof road.getExamQuestions === "function" ? road.getExamQuestions() : [];
    var seen = {};
    var out = [];
    var i;
    for (i = 0; i < exams.length; i++) {
      var eq = exams[i];
      if (!eq || !eq.id || seen[eq.id]) continue;
      seen[eq.id] = true;
      out.push(Object.assign({ _poolKind: "exam" }, eq));
    }
    for (i = 0; i < quizzes.length; i++) {
      var qz = quizzes[i];
      if (!qz || !qz.id || seen[qz.id]) continue;
      seen[qz.id] = true;
      out.push(Object.assign({ _poolKind: "quiz" }, qz));
    }
    return out;
  }

  function pickQuestions(pool, opts, stateSnap, road) {
    var qStats = (stateSnap && stateSnap.questionStats) || {};
    var wrongMap = (stateSnap && stateSnap.wrongQuestionIds) || {};
    var areaF = opts.area || "";
    var weekF = opts.week || "";
    var scopeF = opts.scope || "week";
    var dayF = opts.day || "d1";
    var originF = opts.origin || "all";
    var prioF = opts.priority || "unseen_first";
    var targetN = Number(opts.count || 10);

    var basePool = pool;
    if (scopeF === "day") {
      basePool = filterQuestionsByDay(pool, road || R, weekF || 1, dayF, areaF);
    }

    var filtered = [];
    for (var i = 0; i < basePool.length; i++) {
      var q = basePool[i];
      if (areaF && q.areaId !== areaF) continue;
      if (weekF && String(q.week) !== String(weekF)) continue;
      if (originF !== "all" && q._poolKind !== originF) continue;
      if (prioF === "only_unseen" && qStats[q.id]) continue;
      if (prioF === "only_wrong" && !wrongMap[q.id]) continue;
      filtered.push(q);
    }

    if (prioF === "unseen_first") {
      var unseen = [];
      var wrong = [];
      var rest = [];
      for (var k = 0; k < filtered.length; k++) {
        var item = filtered[k];
        if (!qStats[item.id]) unseen.push(item);
        else if (wrongMap[item.id]) wrong.push(item);
        else rest.push(item);
      }
      var ordered = shuffle(unseen).concat(shuffle(wrong)).concat(shuffle(rest));
      return targetN > 0 ? ordered.slice(0, targetN) : ordered;
    }

    var mixed = shuffle(filtered);
    return targetN > 0 ? mixed.slice(0, targetN) : mixed;
  }

  /* ==================== SESSÃO DE FLASHCARDS RÁPIDOS + RELATÓRIO ==================== */
  function runQuickFlashcardSession(container, cards, config) {
    if (!container) return;
    var cfg = config || {};
    var list = Array.isArray(cards) ? cards.slice() : [];
    if (!list.length) {
      container.innerHTML =
        '<div class="panel empty-state">' +
        "  <h3>Nenhum flashcard encontrado para este filtro</h3>" +
        '  <p class="muted">Ajuste a semana, dia ou especialidade para iniciar os flashcards rápidos.</p>' +
        '  <button type="button" class="btn btn-primary" id="qfc-empty-back">' + esc(cfg.backLabel || "Voltar") + "</button>" +
        "</div>";
      var emptyBtn = container.querySelector("#qfc-empty-back");
      if (emptyBtn && cfg.onExit) emptyBtn.addEventListener("click", cfg.onExit);
      return;
    }

    var idx = 0;
    var flipped = false;
    var startMs = Date.now();
    var hits = [];
    var missed = [];
    var ratedIds = {};

    function saveUnratedToSunday() {
      if (!global.StudyState || typeof global.StudyState.addSundayCarryoverFlashcards !== "function") {
        return 0;
      }
      var pending = [];
      for (var i = 0; i < list.length; i++) {
        var c = list[i];
        if (c && c.id && !ratedIds[c.id]) {
          pending.push({
            id: c.id,
            areaId: c.areaId || "",
            week: c.week ? Number(c.week) : null,
            dayId: c.dayId || cfg.dayId || "",
            source: cfg.title || "Flashcards Rápidos"
          });
        }
      }
      if (pending.length) {
        global.StudyState.addSundayCarryoverFlashcards(pending);
      }
      return pending.length;
    }

    function buildFlashcardReportMarkdown(elapsedSec, queuedCount) {
      var ratedTotal = hits.length + missed.length;
      var pct = ratedTotal ? Math.round((hits.length / ratedTotal) * 100) : 0;
      var lines = [
        "# Relatório de Flashcards (Estudo Rápido) — " + (cfg.title || "Sessão"),
        "- **Data:** " + new Date().toLocaleString("pt-BR"),
        "- **Cards acertados:** " + hits.length + " | **Não acertados:** " + missed.length + " | **Enviados p/ Domingo:** " + queuedCount,
        "- **Aproveitamento:** " + pct + "% (Meta ≥ 85%)",
        "- **Tempo total:** " + formatDuration(elapsedSec),
        "",
        "## Flashcards Não Acertados (" + missed.length + ")"
      ];
      if (!missed.length) {
        lines.push("- Parabéns! Você acertou 100% dos flashcards avaliados nesta sessão.");
      } else {
        for (var i = 0; i < missed.length; i++) {
          var m = missed[i];
          lines.push(
            "### " + (i + 1) + ". [" + (m.areaId || "").toUpperCase() + " · Semana " + (m.week || "-") + (m.dayId ? " · " + m.dayId.toUpperCase() : "") + "]",
            "- **Pergunta:** " + m.front,
            "- **Resposta:** " + m.back,
            ""
          );
        }
      }
      return lines.join("\n");
    }

    function renderFlashcardReport() {
      var elapsedSec = Math.max(1, Math.round((Date.now() - startMs) / 1000));
      var queuedCount = saveUnratedToSunday();
      var ratedTotal = hits.length + missed.length;
      var pct = ratedTotal ? Math.round((hits.length / ratedTotal) * 100) : 0;
      var metaBanner = pct >= 85
        ? '<div class="callout info" style="margin:0 0 16px"><strong>✓ Meta ≥ 85% atingida nos Flashcards (' + pct + "%)!</strong> Excelente retenção ativa.</div>"
        : '<div class="callout callout-warn" style="margin:0 0 16px"><strong>⚠ Abaixo de 85% (' + pct + "%).</strong> Revise os " + missed.length + " flashcards não acertados listados abaixo e refaça-os agora para consolidar.</div>";

      var sundayBanner = queuedCount > 0
        ? '<div class="callout info" style="margin:0 0 16px"><strong>📅 Programação de Domingo atualizada:</strong> os <strong>' + queuedCount + "</strong> flashcard(s) ainda não respondidos desta sessão foram movidos automaticamente para a <strong>Revisão de Domingo</strong>.</div>"
        : "";

      var missedHtml = "";
      if (!missed.length) {
        missedHtml =
          '<div class="callout info"><strong>Nenhum erro registrado!</strong> Todos os flashcards avaliados foram respondidos corretamente.</div>';
      } else {
        missedHtml =
          '<div class="qfc-missed-list">' +
          missed.map(function (c, i) {
            var aObj = typeof R.getArea === "function" ? R.getArea(c.areaId) : null;
            return (
              '<div class="qfc-missed-item">' +
              '  <div class="qfc-missed-head">' +
              "    <strong>Card não acertado #" + (i + 1) + "</strong>" +
              '    <div class="fc-meta">' +
              '      <span class="badge">' + esc(aObj ? aObj.name : c.areaId) + " · Semana " + esc(c.week) + (c.dayId ? " · " + esc(c.dayId.toUpperCase()) : "") + "</span>" +
              (c.week ? '<button type="button" class="btn btn-ghost btn-sm" data-qfc-resumo-area="' + esc(c.areaId) + '" data-qfc-resumo-week="' + esc(c.week) + '" data-qfc-resumo-day="' + esc(c.dayId || "d1") + '">Abrir Resumo</button>' : "") +
              "    </div>" +
              "  </div>" +
              '  <div><strong>Pergunta:</strong> ' + esc(c.front) + "</div>" +
              '  <div class="muted"><strong>Resposta:</strong> ' + esc(c.back) + "</div>" +
              "</div>"
            );
          }).join("") +
          "</div>";
      }

      var fcChartsHtml = "";
      if (global.StudyFormatters && typeof global.StudyFormatters.buildDonutChartSvg === "function") {
        var areaErrMap = {};
        for (var me = 0; me < missed.length; me++) {
          var maObj = typeof R.getArea === "function" ? R.getArea(missed[me].areaId) : null;
          var maName = maObj ? maObj.name : (missed[me].areaId || "Geral");
          areaErrMap[maName] = (areaErrMap[maName] || 0) + 1;
        }
        var errItems = Object.keys(areaErrMap).map(function (k) {
          return { label: k, value: areaErrMap[k], valueLabel: areaErrMap[k] + " erro(s)", color: "var(--err)" };
        }).sort(function (a, b) { return b.value - a.value; });
        fcChartsHtml =
          '<div class="res-chart-grid-2" style="margin:14px 0">' +
          global.StudyFormatters.buildDonutChartSvg({
            title: "Resultado da Sessão (Flashcards Rápidos)",
            svgClass: "qfc-report-svg",
            ariaLabel: "Resultado dos flashcards de estudo rápido",
            segments: [
              { label: "Acertados", value: hits.length, color: "var(--ok)" },
              { label: "Não acertados", value: missed.length, color: "var(--err)" },
              { label: "Movidos p/ Domingo", value: queuedCount, color: "var(--warn)" }
            ],
            centerLabel: pct + "%",
            centerSub: "acertos"
          }) +
          (errItems.length
            ? global.StudyFormatters.buildHorizontalBarChartSvg({
                title: "Erros por Especialidade (Foco de Revisão)",
                svgClass: "qfc-missed-area-svg",
                ariaLabel: "Flashcards não acertados por especialidade",
                items: errItems,
                labelWidth: 126,
                valueWidth: 72,
                heightPerRow: 26
              })
            : "") +
          "</div>";
      }

      container.innerHTML =
        '<div class="panel session-report-panel">' +
        '  <div class="panel-header">' +
        "    <div>" +
        "      <h2>Relatório de Flashcards (Estudo Rápido) — " + esc(cfg.title || "Sessão") + "</h2>" +
        '      <p class="muted">Tempo total: <strong>' + formatDuration(elapsedSec) + "</strong> • Aproveitamento nos avaliados: <strong>" + pct + "%</strong></p>" +
        "    </div>" +
        '    <div class="session-report-actions">' +
        (missed.length > 0 ? '<button type="button" class="btn btn-primary btn-sm" id="qfc-retry-missed">Refazer Não Acertados (' + missed.length + ")</button>" : "") +
        '      <button type="button" class="btn btn-ghost btn-sm" id="qfc-download-md">Baixar Relatório (.md)</button>' +
        '      <button type="button" class="btn btn-ghost btn-sm" id="qfc-report-back">' + esc(cfg.backLabel || "Voltar ao Estudo Rápido") + "</button>" +
        "    </div>" +
        "  </div>" +
        metaBanner +
        sundayBanner +
        '  <div class="kpi-strip">' +
        '    <div class="kpi-card"><div class="kpi-val">' + hits.length + '</div><div class="kpi-lbl">Acertados</div></div>' +
        '    <div class="kpi-card"><div class="kpi-val">' + missed.length + '</div><div class="kpi-lbl">Não acertados</div></div>' +
        '    <div class="kpi-card"><div class="kpi-val">' + queuedCount + '</div><div class="kpi-lbl">Movidos p/ Domingo</div></div>' +
        '    <div class="kpi-card"><div class="kpi-val">' + pct + '%</div><div class="kpi-lbl">Aproveitamento</div></div>' +
        '    <div class="kpi-card"><div class="kpi-val">' + formatDuration(elapsedSec) + '</div><div class="kpi-lbl">Duração</div></div>' +
        "  </div>" +
        fcChartsHtml +
        '  <h3 style="margin:18px 0 4px">Flashcards que Precisam de Reforço (' + missed.length + ")</h3>" +
        '  <p class="muted small-txt" style="margin:0 0 8px">Cards em que você marcou "Não acertei" durante o Estudo Rápido.</p>' +
        missedHtml +
        "</div>";

      var backBtn = container.querySelector("#qfc-report-back");
      if (backBtn && cfg.onExit) backBtn.addEventListener("click", cfg.onExit);

      var retryBtn = container.querySelector("#qfc-retry-missed");
      if (retryBtn) {
        retryBtn.addEventListener("click", function () {
          runQuickFlashcardSession(container, shuffle(missed), {
            title: "Refazer Não Acertados — " + (cfg.title || "Flashcards Rápidos"),
            dayId: cfg.dayId || "",
            backLabel: cfg.backLabel,
            onExit: cfg.onExit
          });
        });
      }

      var dlBtn = container.querySelector("#qfc-download-md");
      if (dlBtn) {
        dlBtn.addEventListener("click", function () {
          var md = buildFlashcardReportMarkdown(elapsedSec, queuedCount);
          try {
            if (typeof Blob !== "undefined" && typeof URL !== "undefined" && typeof URL.createObjectURL === "function") {
              var blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
              var href = URL.createObjectURL(blob);
              var a = document.createElement("a");
              a.href = href;
              a.download = "relatorio-flashcards-estudo-rapido-" + new Date().toISOString().slice(0, 10) + ".md";
              if (document.body && typeof document.body.appendChild === "function") document.body.appendChild(a);
              if (typeof a.click === "function") a.click();
              if (a.parentNode && typeof a.parentNode.removeChild === "function") a.parentNode.removeChild(a);
              setTimeout(function () {
                try { URL.revokeObjectURL(href); } catch (e) {}
              }, 800);
            }
          } catch (err) {}
        });
      }

      var openResBtns = container.querySelectorAll("[data-qfc-resumo-area]");
      for (var r = 0; r < openResBtns.length; r++) {
        openResBtns[r].addEventListener("click", function () {
          var aId = this.getAttribute("data-qfc-resumo-area");
          var wkNum = Number(this.getAttribute("data-qfc-resumo-week") || 1);
          var dId = this.getAttribute("data-qfc-resumo-day") || "d1";
          if (global.StudyEngine && typeof global.StudyEngine.openResumos === "function") {
            global.StudyEngine.openResumos(wkNum, dId, aId);
          }
        });
      }
    }

    function drawCard() {
      var card = list[idx];
      if (!card) {
        renderFlashcardReport();
        return;
      }
      var areaObj = typeof R.getArea === "function" ? R.getArea(card.areaId) : null;
      container.innerHTML =
        '<div class="panel qfc-stage">' +
        '  <div class="panel-header">' +
        "    <div>" +
        "      <h2>" + esc(cfg.title || "Flashcards Rápidos") + "</h2>" +
        '      <div class="fc-meta" style="margin-top:6px">' +
        '        <span class="badge">' + esc(areaObj ? areaObj.name : card.areaId) + " • Semana " + esc(card.week) + (card.dayId ? " • " + esc(card.dayId.toUpperCase()) : "") + "</span>" +
        '        <span class="badge">' + esc(card.tag || "Estudo Rápido") + "</span>" +
        '        <span class="badge badge-ok">Acertos: ' + hits.length + "</span>" +
        '        <span class="badge ' + (missed.length > 0 ? "badge-err" : "") + '">Erros: ' + missed.length + "</span>" +
        "      </div>" +
        "    </div>" +
        '    <div class="session-controls">' +
        '      <button type="button" class="btn btn-ghost btn-sm" id="qfc-exit">Sair (pendentes → Domingo)</button>' +
        '      <button type="button" class="btn btn-primary btn-sm" id="qfc-finish">Finalizar e Ver Relatório (' + (idx + 1) + "/" + list.length + ")</button>" +
        "    </div>" +
        "  </div>" +
        '  <div class="qfc-card-box">' +
        '    <div class="small-txt muted">Card ' + (idx + 1) + " de " + list.length + " • Banco Exclusivo do Estudo Rápido</div>" +
        '    <div class="qfc-front">' + esc(card.front) + "</div>" +
        (flipped
          ? '<div class="qfc-back"><strong>Resposta:</strong> ' + esc(card.back) + (card.source ? '<div class="small-txt muted" style="margin-top:8px">Fonte: ' + esc(card.source) + "</div>" : "") + "</div>"
          : '<div class="muted small-txt">Clique abaixo para conferir a resposta e registrar se acertou ou errou.</div>') +
        "  </div>" +
        '  <div class="fc-actions">' +
        (!flipped
          ? '<button type="button" class="btn btn-primary" id="qfc-flip">Mostrar Resposta</button>'
          : '<button type="button" class="btn btn-danger" id="qfc-miss">✕ Não acertei</button>' +
            '<button type="button" class="btn btn-ok" id="qfc-hit">✓ Acertei</button>') +
        "  </div>" +
        "</div>";

      var flipBtn = container.querySelector("#qfc-flip");
      if (flipBtn) {
        flipBtn.addEventListener("click", function () {
          flipped = true;
          drawCard();
        });
      }

      function recordCard(isHit) {
        ratedIds[card.id] = true;
        if (isHit) hits.push(card);
        else missed.push(card);
        if (global.StudyState && typeof global.StudyState.rateFlashcard === "function") {
          global.StudyState.rateFlashcard(card.id, isHit ? "good" : "again");
        }
        idx++;
        flipped = false;
        if (idx >= list.length) renderFlashcardReport();
        else drawCard();
      }

      var missBtn = container.querySelector("#qfc-miss");
      if (missBtn) missBtn.addEventListener("click", function () { recordCard(false); });
      var hitBtn = container.querySelector("#qfc-hit");
      if (hitBtn) hitBtn.addEventListener("click", function () { recordCard(true); });

      var finBtn = container.querySelector("#qfc-finish");
      if (finBtn) finBtn.addEventListener("click", renderFlashcardReport);
      var exitBtn = container.querySelector("#qfc-exit");
      if (exitBtn) {
        exitBtn.addEventListener("click", function () {
          saveUnratedToSunday();
          if (cfg.onExit) cfg.onExit();
        });
      }
    }

    drawCard();
  }

  function render(container, api) {
    if (!container) return;
    loadPrefs();
    if (global.QuizEngine && typeof global.QuizEngine.cleanupActiveSession === "function") {
      global.QuizEngine.cleanupActiveSession();
    }

    var road = api || R;
    var areas = typeof road.getAreas === "function" ? road.getAreas() : [];

    function draw() {
      var pool = getUnifiedPool(road);
      var quickCardsAll = typeof road.getQuickFlashcards === "function" ? road.getQuickFlashcards() : [];
      var stateSnap = global.StudyState && typeof global.StudyState.get === "function" ? global.StudyState.get() : {};
      var qStats = stateSnap.questionStats || {};
      var wrongMap = stateSnap.wrongQuestionIds || {};
      var history = Array.isArray(stateSnap.quizHistory) ? stateSnap.quizHistory : [];
      var sundayQ = (global.StudyState && typeof global.StudyState.getSundayCarryoverQuestions === "function")
        ? global.StudyState.getSundayCarryoverQuestions(null)
        : [];
      var sundayFc = (global.StudyState && typeof global.StudyState.getSundayCarryoverFlashcards === "function")
        ? global.StudyState.getSundayCarryoverFlashcards(null)
        : [];
      var satSim = (global.StudyState && typeof global.StudyState.getSaturdaySimilarQuestions === "function")
        ? global.StudyState.getSaturdaySimilarQuestions(null)
        : [];

      var totalCount = pool.length;
      var examCount = 0;
      var unseenCount = 0;
      var wrongCount = 0;
      var i;
      for (i = 0; i < pool.length; i++) {
        var item = pool[i];
        if (item._poolKind === "exam") examCount++;
        if (!qStats[item.id]) unseenCount++;
        if (wrongMap[item.id]) wrongCount++;
      }

      var customPreview = pickQuestions(pool, prefs, stateSnap, road);
      var allFilteredRaw = pickQuestions(
        pool,
        { area: prefs.area, week: prefs.week, scope: prefs.scope, day: prefs.day, origin: prefs.origin, priority: prefs.priority, count: 0 },
        stateSnap,
        road
      );

      var dayFilterForFc = prefs.scope === "day" ? prefs.day : null;
      var effectiveWeek = prefs.scope === "day" ? (prefs.week || "1") : (prefs.week || null);
      var quickFcFiltered = typeof road.getQuickFlashcards === "function"
        ? road.getQuickFlashcards(prefs.area || null, effectiveWeek, dayFilterForFc)
        : [];
      var fcLimit = prefs.fcCount === "all" ? quickFcFiltered.length : Number(prefs.fcCount || 10);
      var quickFcSelected = shuffle(quickFcFiltered).slice(0, Math.min(fcLimit, quickFcFiltered.length));

      var scopeBannerHtml =
        '<div class="tr-scope-box">' +
        "  <div>" +
        '    <strong style="font-size:0.9rem">Escopo da Revisão:</strong> ' +
        '    <span class="muted small-txt">Escolha se quer revisar apenas os temas do <strong>Dia do Roteiro</strong> ou da <strong>Semana Toda</strong>.</span>' +
        "  </div>" +
        '  <div class="tr-scope-controls">' +
        '    <div class="seg-control" role="group" aria-label="Escopo dia ou semana">' +
        '      <button type="button" class="seg-btn ' + (prefs.scope === "week" ? "is-active" : "") + '" data-tr-scope="week">Semana Toda</button>' +
        '      <button type="button" class="seg-btn ' + (prefs.scope === "day" ? "is-active" : "") + '" data-tr-scope="day">Revisão do Dia</button>' +
        "    </div>" +
        (prefs.scope === "day"
          ? '<select id="tr-scope-week" class="input" aria-label="Semana para revisão do dia">' +
            [1, 2, 3, 4].map(function (w) {
              return '<option value="' + w + '" ' + (String(prefs.week || "1") === String(w) ? "selected" : "") + ">Semana " + w + "</option>";
            }).join("") +
            "</select>" +
            '<select id="tr-scope-day" class="input" aria-label="Dia da semana">' +
            DAYS.map(function (d) {
              return '<option value="' + esc(d.id) + '" ' + (prefs.day === d.id ? "selected" : "") + ">" + esc(d.shortLabel) + "</option>";
            }).join("") +
            "</select>"
          : "") +
        "  </div>" +
        "</div>" +
        (prefs.scope === "day"
          ? '<div class="tr-day-syllabus"><strong>Foco do Roteiro · Semana ' + esc(prefs.week || "1") + " · " + esc(getDayLabel(prefs.day)) + ":</strong> " +
            getDaySyllabusSummary(road, prefs.week || 1, prefs.day, prefs.area) +
            "</div>"
          : "");

      var queueBannerHtml = "";
      if (sundayQ.length > 0 || sundayFc.length > 0 || satSim.length > 0) {
        queueBannerHtml =
          '<div class="tr-queue-banner">' +
          "  <div class=\"small-txt\">" +
          "    <strong>Revisões Automáticas Programadas:</strong> " +
          (sundayQ.length ? '<span class="badge badge-warn">Domingo · ' + sundayQ.length + " questão(ões) pendente(s)</span> " : "") +
          (sundayFc.length ? '<span class="badge badge-warn">Domingo · ' + sundayFc.length + " flashcard(s) pendente(s)</span> " : "") +
          (satSim.length ? '<span class="badge badge-ok">Sábado · ' + satSim.length + " questão(ões) semelhante(s)</span>" : "") +
          "  </div>" +
          '  <div class="session-report-actions">' +
          (sundayQ.length ? '<button type="button" class="btn btn-ghost btn-sm" id="tr-run-sun-q">Fazer Questões p/ Domingo (' + sundayQ.length + ")</button>" : "") +
          (sundayFc.length ? '<button type="button" class="btn btn-ghost btn-sm" id="tr-run-sun-fc">Fazer Flashcards p/ Domingo (' + sundayFc.length + ")</button>" : "") +
          (satSim.length ? '<button type="button" class="btn btn-ghost btn-sm" id="tr-run-sat-sim">Questões Semelhantes de Sábado (' + satSim.length + ")</button>" : "") +
          "  </div>" +
          "</div>";
      }

      var tabBodyHtml = "";
      if (prefs.tab === "flashcards") {
        tabBodyHtml =
          '<section class="panel">' +
          "  <h3>Flashcards Rápidos (Banco Exclusivo · 0 Repetições com Estudos)</h3>" +
          '  <p class="muted small-txt" style="margin:0 0 12px">Cards objetivos exclusivos para o Estudo Rápido. Ao concluir, você recebe um relatório detalhado com todos os cards que errou; cards não avaliados vão para a Revisão de Domingo.</p>' +
          '  <div class="tr-preset-grid">' +
          '    <button type="button" class="tr-preset-btn is-primary" data-qfc-preset="day">' +
          '      <strong>⚡ Flashcards do Dia (' + esc(getDayLabel(prefs.day)) + ")</strong>" +
          "      <span>Cards do dia especificado conforme o roteiro da Semana " + esc(prefs.week || "1") + ".</span>" +
          "    </button>" +
          '    <button type="button" class="tr-preset-btn" data-qfc-preset="week10">' +
          '      <strong>🎯 Bloco 10 Cards (Semana ' + esc(prefs.week || "1") + ")</strong>" +
          "      <span>10 flashcards inéditos cobrindo as 4 especialidades da semana.</span>" +
          "    </button>" +
          '    <button type="button" class="tr-preset-btn" data-qfc-preset="all15">' +
          '      <strong>✨ 15 Cards Mistos (4 Áreas)</strong>' +
          "      <span>Revisão relâmpago transversal com relatório de erros ao final.</span>" +
          "    </button>" +
          '    <button type="button" class="tr-preset-btn" data-qfc-preset="sunday" ' + (sundayFc.length === 0 ? "disabled" : "") + ">" +
          '      <strong>📅 Pendências de Domingo (' + sundayFc.length + ")</strong>" +
          "      <span>Flashcards do dia não finalizados anteriormente.</span>" +
          "    </button>" +
          "  </div>" +
          scopeBannerHtml +
          '  <div class="tr-custom-grid">' +
          '    <div class="tr-field"><label for="qfc-area">Especialidade</label>' +
          '      <select id="qfc-area" class="input">' +
          '        <option value="">Todas as 4 Áreas</option>' +
          areas.map(function (a) {
            return '<option value="' + esc(a.id) + '" ' + (prefs.area === a.id ? "selected" : "") + ">" + esc(a.name) + "</option>";
          }).join("") +
          "      </select>" +
          "    </div>" +
          '    <div class="tr-field"><label for="qfc-week">Semana</label>' +
          '      <select id="qfc-week" class="input">' +
          '        <option value="" ' + (!prefs.week ? "selected" : "") + ">Todas as Semanas</option>" +
          [1, 2, 3, 4].map(function (w) {
            return '<option value="' + w + '" ' + (String(prefs.week) === String(w) ? "selected" : "") + ">Semana " + w + "</option>";
          }).join("") +
          "      </select>" +
          "    </div>" +
          '    <div class="tr-field"><label for="qfc-count">Quantidade de Cards</label>' +
          '      <select id="qfc-count" class="input">' +
          ["5", "10", "15", "20", "all"].map(function (n) {
            return '<option value="' + n + '" ' + (prefs.fcCount === n ? "selected" : "") + ">" + (n === "all" ? "Todos do filtro" : n + " flashcards") + "</option>";
          }).join("") +
          "      </select>" +
          "    </div>" +
          "  </div>" +
          '  <div class="tr-custom-footer">' +
          '    <span class="muted small-txt">Disponíveis neste filtro: <strong>' + quickFcFiltered.length + "</strong> flashcards rápidos • Serão iniciados <strong>" + quickFcSelected.length + "</strong>.</span>" +
          '    <button type="button" class="btn btn-primary" id="qfc-start-custom" ' + (quickFcSelected.length === 0 ? "disabled" : "") + ">Iniciar Flashcards Rápidos (" + quickFcSelected.length + ")</button>" +
          "  </div>" +
          "</section>";
      } else {
        var areaCardsHtml = areas.map(function (a) {
          var aTotal = 0;
          var aUnseen = 0;
          for (var k = 0; k < pool.length; k++) {
            if (pool[k].areaId === a.id) {
              aTotal++;
              if (!qStats[pool[k].id]) aUnseen++;
            }
          }
          return (
            '<div class="tr-area-card">' +
            "  <div>" +
            '    <div class="tr-area-title" style="color:var(--area-' + esc(a.id) + ", " + esc(a.color) + ')">' + esc(a.name) + "</div>" +
            '    <div class="muted small-txt">' + aTotal + " questões · " + aUnseen + " inéditas</div>" +
            "  </div>" +
            '  <button type="button" class="btn btn-ghost btn-sm" data-tr-area="' + esc(a.id) + '" ' + (aTotal === 0 ? "disabled" : "") + ">Treinar 10Q agora</button>" +
            "</div>"
          );
        }).join("");

        var recentHtml = "";
        if (history.length > 0) {
          var recentRows = history.slice(0, 5).map(function (h) {
            var p = h.total ? Math.round((h.score / h.total) * 100) : 0;
            var cls = p >= 85 ? "badge-ok" : (p < 70 ? "badge-err" : "badge-warn");
            var dt = "";
            try { dt = new Date(h.date).toLocaleDateString("pt-BR"); } catch (e) { dt = ""; }
            return (
              '<div class="tr-history-row">' +
              "  <div><strong>" + esc(h.mode || "Bateria") + '</strong> <span class="muted small-txt">(' + esc(h.areaId || "4 áreas") + (dt ? " · " + esc(dt) : "") + ")</span></div>" +
              '  <div><span class="badge ' + cls + '">' + h.score + "/" + h.total + " (" + p + "%)</span></div>" +
              "</div>"
            );
          }).join("");
          recentHtml =
            '<section class="panel">' +
            '  <h3 style="margin:0 0 4px">Últimas Baterias Concluídas</h3>' +
            '  <p class="muted small-txt" style="margin:0 0 10px">Meta contínua: manter ≥ 85% por bateria.</p>' +
            '  <div class="tr-history-list">' + recentRows + "</div>" +
            "</section>";
        }

        tabBodyHtml =
          '<section class="panel">' +
          '  <h3 style="margin:0 0 4px;font-size:0.98rem">Início em 1 Clique</h3>' +
          '  <div class="tr-preset-grid">' +
          '    <button type="button" class="tr-preset-btn is-primary" data-tr-preset="day10">' +
          '      <strong>📅 Revisão do Dia (' + esc(getDayLabel(prefs.day)) + ")</strong>" +
          "      <span>Questões alinhadas ao roteiro do dia especificado (Semana " + esc(prefs.week || "1") + ").</span>" +
          "    </button>" +
          '    <button type="button" class="tr-preset-btn" data-tr-preset="sprint10">' +
          '      <strong>⚡ Sprint 10Q Misto</strong>' +
          "      <span>10 questões mistas priorizando inéditas com correção imediata.</span>" +
          "    </button>" +
          '    <button type="button" class="tr-preset-btn" data-tr-preset="residencia20" ' + (examCount === 0 ? "disabled" : "") + ">" +
          '      <strong>🎯 Bloco 20Q Residência (2020–2026)</strong>' +
          "      <span>20 questões de bancas (ENARE, USP, UNIFESP, SUS-SP, PSU-MG...).</span>" +
          "    </button>" +
          '    <button type="button" class="tr-preset-btn" data-tr-preset="wrong" ' + (wrongCount === 0 ? "disabled" : "") + ">" +
          '      <strong>🔁 Só Minhas Erradas (' + wrongCount + ")</strong>" +
          "      <span>Ataque direto nos seus erros + agendamento de semelhantes no Sábado.</span>" +
          "    </button>" +
          "  </div>" +
          "</section>" +
          '<section class="panel">' +
          '  <h3 style="margin:0 0 4px">1 Clique por Especialidade (10Q direto)</h3>' +
          '  <p class="muted small-txt" style="margin:0">Prioriza questões inéditas da área selecionada.</p>' +
          '  <div class="tr-area-grid">' + areaCardsHtml + "</div>" +
          "</section>" +
          '<section class="panel">' +
          '  <h3 style="margin:0 0 4px">Estudo Personalizado (Dia ou Semana Toda)</h3>' +
          '  <p class="muted small-txt" style="margin:0">Especifique se deseja revisar apenas o Dia do Roteiro ou a Semana Toda.</p>' +
          scopeBannerHtml +
          '  <div class="tr-custom-grid">' +
          '    <div class="tr-field"><label for="tr-area">Especialidade</label>' +
          '      <select id="tr-area" class="input">' +
          '        <option value="">Todas as 4 Áreas</option>' +
          areas.map(function (a) {
            return '<option value="' + esc(a.id) + '" ' + (prefs.area === a.id ? "selected" : "") + ">" + esc(a.name) + "</option>";
          }).join("") +
          "      </select>" +
          "    </div>" +
          '    <div class="tr-field"><label for="tr-week">Semana do Roteiro</label>' +
          '      <select id="tr-week" class="input">' +
          '        <option value="" ' + (!prefs.week ? "selected" : "") + ">Todas as Semanas (1–4)</option>" +
          [1, 2, 3, 4].map(function (w) {
            return '<option value="' + w + '" ' + (String(prefs.week) === String(w) ? "selected" : "") + ">Semana " + w + "</option>";
          }).join("") +
          "      </select>" +
          "    </div>" +
          '    <div class="tr-field"><label for="tr-origin">Origem das Questões</label>' +
          '      <select id="tr-origin" class="input">' +
          '        <option value="all" ' + (prefs.origin === "all" ? "selected" : "") + ">Banco Completo (" + totalCount + ")</option>" +
          '        <option value="exam" ' + (prefs.origin === "exam" ? "selected" : "") + ">Provas Residência 2020–2026 (" + examCount + ")</option>" +
          '        <option value="quiz" ' + (prefs.origin === "quiz" ? "selected" : "") + ">Quizzes Temáticos (" + (totalCount - examCount) + ")</option>" +
          "      </select>" +
          "    </div>" +
          '    <div class="tr-field"><label for="tr-priority">Seleção</label>' +
          '      <select id="tr-priority" class="input">' +
          '        <option value="unseen_first" ' + (prefs.priority === "unseen_first" ? "selected" : "") + ">Priorizar Inéditas</option>" +
          '        <option value="only_unseen" ' + (prefs.priority === "only_unseen" ? "selected" : "") + ">Somente Inéditas</option>" +
          '        <option value="only_wrong" ' + (prefs.priority === "only_wrong" ? "selected" : "") + ">Somente Erradas Pendentes</option>" +
          '        <option value="random" ' + (prefs.priority === "random" ? "selected" : "") + ">Aleatório Geral</option>" +
          "      </select>" +
          "    </div>" +
          '    <div class="tr-field"><label for="tr-count">Quantidade</label>' +
          '      <select id="tr-count" class="input">' +
          ["5", "10", "15", "20", "30", "50"].map(function (n) {
            return '<option value="' + n + '" ' + (String(prefs.count) === n ? "selected" : "") + ">" + n + " questões</option>";
          }).join("") +
          "      </select>" +
          "    </div>" +
          '    <div class="tr-field"><label for="tr-mode">Modalidade</label>' +
          '      <select id="tr-mode" class="input">' +
          '        <option value="estudo" ' + (prefs.mode === "estudo" ? "selected" : "") + ">Feedback imediato (estudo ativo)</option>" +
          '        <option value="prova" ' + (prefs.mode === "prova" ? "selected" : "") + ">Modo Prova (relatório ao final)</option>" +
          "      </select>" +
          "    </div>" +
          "  </div>" +
          '  <div class="tr-custom-footer">' +
          '    <span class="muted small-txt">Disponíveis no filtro atual: <strong>' + allFilteredRaw.length + "</strong> questões · Serão carregadas <strong>" + customPreview.length + "</strong> (não respondidas vão p/ Domingo).</span>" +
          '    <button type="button" class="btn btn-primary" id="tr-start-custom" ' + (customPreview.length === 0 ? "disabled" : "") + ">Iniciar Bateria Agora (" + customPreview.length + " questões)</button>" +
          "  </div>" +
          "</section>" +
          recentHtml;
      }

      container.innerHTML =
        '<div class="treino-rapido-page">' +
        '  <section class="panel">' +
        '    <div class="panel-header">' +
        "      <div>" +
        "        <h2>Estudo Rápido · Questões &amp; Flashcards Diretos</h2>" +
        '        <p class="muted">Estude direto na prática por Dia do Roteiro ou Semana Toda — pendentes vão para a Revisão de Domingo e erros geram semelhantes no Sábado.</p>' +
        "      </div>" +
        '      <div class="tr-stats-pills">' +
        '        <span class="badge">' + totalCount + " questões</span>" +
        '        <span class="badge">' + quickCardsAll.length + " flashcards exclusivos</span>" +
        '        <span class="badge badge-ok">' + unseenCount + " inéditas</span>" +
        '        <span class="badge ' + (wrongCount > 0 ? "badge-err" : "") + '">' + wrongCount + " erradas</span>" +
        (global.StudyEngine && typeof global.StudyEngine.renderStudyWidthControlHtml === "function" ? global.StudyEngine.renderStudyWidthControlHtml() : "") +
        "      </div>" +
        "    </div>" +
        '    <div class="tr-subtabs" role="tablist" aria-label="Modo do Estudo Rápido">' +
        '      <button type="button" role="tab" aria-selected="' + (prefs.tab === "questoes" ? "true" : "false") + '" class="subtab ' + (prefs.tab === "questoes" ? "is-active" : "") + '" data-tr-tab="questoes">Questões Rápidas (' + totalCount + ")</button>" +
        '      <button type="button" role="tab" aria-selected="' + (prefs.tab === "flashcards" ? "true" : "false") + '" class="subtab ' + (prefs.tab === "flashcards" ? "is-active" : "") + '" data-tr-tab="flashcards">Flashcards Rápidos (' + quickCardsAll.length + " exclusivos)</button>" +
        "    </div>" +
        "  </section>" +
        queueBannerHtml +
        tabBodyHtml +
        "</div>";

      function startQuestionSession(chosen, cfg) {
        if (!global.QuizEngine || typeof global.QuizEngine.runQuestionSession !== "function") return;
        global.QuizEngine.runQuestionSession(container, chosen, {
          title: cfg.title,
          modeLabel: cfg.modeLabel || "Estudo Rápido",
          kind: "quick_drill",
          week: cfg.week || null,
          dayId: cfg.dayId || "",
          areaLabel: cfg.areaLabel || "4 áreas",
          immediateFeedback: cfg.immediateFeedback !== false,
          trackIncompleteToSunday: true,
          backLabel: "Voltar ao Estudo Rápido",
          onExit: draw
        });
      }

      if (global.StudyEngine && typeof global.StudyEngine.bindStudyWidthControls === "function") {
        global.StudyEngine.bindStudyWidthControls(container);
      }

      container.querySelectorAll("[data-tr-tab]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          prefs.tab = btn.dataset.trTab === "flashcards" ? "flashcards" : "questoes";
          savePrefs();
          draw();
        });
      });

      container.querySelectorAll("[data-tr-scope]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          prefs.scope = btn.dataset.trScope === "day" ? "day" : "week";
          if (prefs.scope === "day" && !prefs.week) prefs.week = "1";
          savePrefs();
          draw();
        });
      });

      var scopeWeekSel = container.querySelector("#tr-scope-week");
      if (scopeWeekSel) {
        scopeWeekSel.addEventListener("change", function (e) {
          prefs.week = e.target.value || "1";
          savePrefs();
          draw();
        });
      }
      var scopeDaySel = container.querySelector("#tr-scope-day");
      if (scopeDaySel) {
        scopeDaySel.addEventListener("change", function (e) {
          prefs.day = e.target.value || "d1";
          savePrefs();
          draw();
        });
      }

      var sunQBtn = container.querySelector("#tr-run-sun-q");
      if (sunQBtn && global.QuizEngine && typeof global.QuizEngine.launchSundayCarryoverQuestions === "function") {
        sunQBtn.addEventListener("click", function () {
          global.QuizEngine.launchSundayCarryoverQuestions(container, null, draw, "Voltar ao Estudo Rápido");
        });
      }
      var sunFcBtn = container.querySelector("#tr-run-sun-fc");
      if (sunFcBtn) {
        sunFcBtn.addEventListener("click", function () {
          launchSundayCarryoverFlashcards(container, null, draw, "Voltar ao Estudo Rápido");
        });
      }
      var satSimBtn = container.querySelector("#tr-run-sat-sim");
      if (satSimBtn && global.QuizEngine && typeof global.QuizEngine.launchSaturdaySimilarSession === "function") {
        satSimBtn.addEventListener("click", function () {
          global.QuizEngine.launchSaturdaySimilarSession(container, null, draw, "Voltar ao Estudo Rápido");
        });
      }

      container.querySelectorAll("[data-tr-preset]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var pType = btn.dataset.trPreset;
          if (pType === "day10") {
            var wk = Number(prefs.week || 1) || 1;
            startQuestionSession(
              pickQuestions(pool, { scope: "day", week: wk, day: prefs.day, origin: "all", priority: "unseen_first", count: 10 }, stateSnap, road),
              { title: "Revisão do Dia · Semana " + wk + " (" + getDayLabel(prefs.day) + ")", modeLabel: "Estudo Rápido Dia", week: wk, dayId: prefs.day, immediateFeedback: true }
            );
          } else if (pType === "sprint10") {
            startQuestionSession(
              pickQuestions(pool, { origin: "all", priority: "unseen_first", count: 10 }, stateSnap, road),
              { title: "Estudo Rápido · Sprint 10Q Misto", modeLabel: "Estudo Rápido 10Q", immediateFeedback: true }
            );
          } else if (pType === "residencia20") {
            startQuestionSession(
              pickQuestions(pool, { origin: "exam", priority: "unseen_first", count: 20 }, stateSnap, road),
              { title: "Estudo Rápido · 20Q Residência (2020–2026)", modeLabel: "Estudo Rápido 20Q", immediateFeedback: true }
            );
          } else if (pType === "wrong") {
            startQuestionSession(
              pickQuestions(pool, { origin: "all", priority: "only_wrong", count: 50 }, stateSnap, road),
              { title: "Estudo Rápido · Só Minhas Erradas", modeLabel: "Estudo Rápido Erradas", immediateFeedback: true }
            );
          }
        });
      });

      container.querySelectorAll("[data-tr-area]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var aId = btn.dataset.trArea;
          var aObj = typeof road.getArea === "function" ? road.getArea(aId) : null;
          startQuestionSession(
            pickQuestions(pool, { area: aId, origin: "all", priority: "unseen_first", count: 10 }, stateSnap, road),
            {
              title: "Estudo Rápido · " + (aObj ? aObj.name : aId) + " (10Q)",
              modeLabel: "Estudo Rápido Área",
              areaLabel: aId,
              immediateFeedback: true
            }
          );
        });
      });

      container.querySelectorAll("[data-qfc-preset]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var kind = btn.dataset.qfcPreset;
          var wk = Number(prefs.week || 1) || 1;
          if (kind === "day") {
            var dayCards = typeof road.getQuickFlashcards === "function" ? road.getQuickFlashcards(null, wk, prefs.day) : [];
            runQuickFlashcardSession(container, shuffle(dayCards), {
              title: "Flashcards do Dia · Semana " + wk + " (" + getDayLabel(prefs.day) + ")",
              dayId: prefs.day,
              backLabel: "Voltar aos Flashcards Rápidos",
              onExit: draw
            });
          } else if (kind === "week10") {
            var wkCards = typeof road.getQuickFlashcards === "function" ? road.getQuickFlashcards(null, wk, null) : [];
            runQuickFlashcardSession(container, shuffle(wkCards).slice(0, 10), {
              title: "Flashcards Rápidos · Semana " + wk + " (10 Cards)",
              backLabel: "Voltar aos Flashcards Rápidos",
              onExit: draw
            });
          } else if (kind === "all15") {
            runQuickFlashcardSession(container, shuffle(quickCardsAll).slice(0, 15), {
              title: "Flashcards Rápidos · 15 Cards Mistos",
              backLabel: "Voltar aos Flashcards Rápidos",
              onExit: draw
            });
          } else if (kind === "sunday") {
            launchSundayCarryoverFlashcards(container, null, draw, "Voltar aos Flashcards Rápidos");
          }
        });
      });

      function bindSelect(id, key) {
        var el = container.querySelector("#" + id);
        if (!el) return;
        el.addEventListener("change", function (e) {
          prefs[key] = e.target.value;
          if (key === "week" && !prefs.week && prefs.scope === "day") {
            prefs.scope = "week";
          }
          savePrefs();
          draw();
        });
      }
      bindSelect("tr-area", "area");
      bindSelect("tr-week", "week");
      bindSelect("tr-origin", "origin");
      bindSelect("tr-priority", "priority");
      bindSelect("tr-count", "count");
      bindSelect("tr-mode", "mode");
      bindSelect("qfc-area", "area");
      bindSelect("qfc-week", "week");
      bindSelect("qfc-count", "fcCount");

      var startCustomBtn = container.querySelector("#tr-start-custom");
      if (startCustomBtn) {
        startCustomBtn.addEventListener("click", function () {
          var chosen = pickQuestions(pool, prefs, stateSnap, road);
          var aObj = prefs.area && typeof road.getArea === "function" ? road.getArea(prefs.area) : null;
          var scopeSuffix = prefs.scope === "day" ? " · " + getDayLabel(prefs.day) : "";
          startQuestionSession(chosen, {
            title: "Estudo Rápido" + (aObj ? " — " + aObj.name : "") + (prefs.week ? " (Semana " + prefs.week + ")" : "") + scopeSuffix,
            modeLabel: prefs.mode === "prova" ? "Estudo Rápido (Prova)" : (prefs.scope === "day" ? "Estudo Rápido Dia" : "Estudo Rápido"),
            areaLabel: prefs.area || "4 áreas",
            week: prefs.week ? Number(prefs.week) : null,
            dayId: prefs.scope === "day" ? prefs.day : "",
            immediateFeedback: prefs.mode !== "prova"
          });
        });
      }

      var startFcCustomBtn = container.querySelector("#qfc-start-custom");
      if (startFcCustomBtn) {
        startFcCustomBtn.addEventListener("click", function () {
          var aObj = prefs.area && typeof road.getArea === "function" ? road.getArea(prefs.area) : null;
          var scopeSuffix = prefs.scope === "day" ? " · " + getDayLabel(prefs.day) : "";
          runQuickFlashcardSession(container, quickFcSelected, {
            title: "Flashcards Rápidos" + (aObj ? " — " + aObj.name : "") + (prefs.week ? " (Semana " + prefs.week + ")" : "") + scopeSuffix,
            dayId: prefs.scope === "day" ? prefs.day : "",
            backLabel: "Voltar aos Flashcards Rápidos",
            onExit: draw
          });
        });
      }
    }

    draw();
  }

  function launchSundayCarryoverFlashcards(container, weekNum, onExit, backLabel) {
    if (!global.StudyState || typeof global.StudyState.getSundayCarryoverFlashcards !== "function") {
      if (onExit) onExit();
      return;
    }
    var entries = global.StudyState.getSundayCarryoverFlashcards(weekNum || null);
    var idSet = {};
    for (var i = 0; i < entries.length; i++) {
      if (entries[i] && entries[i].id) idSet[entries[i].id] = true;
    }
    var quickCards = typeof R.getQuickFlashcards === "function" ? R.getQuickFlashcards() : [];
    var regularCards = typeof R.getFlashcards === "function" ? R.getFlashcards() : [];
    var combined = quickCards.concat(regularCards);
    var seen = {};
    var selected = [];
    for (i = 0; i < combined.length; i++) {
      var c = combined[i];
      if (c && c.id && idSet[c.id] && !seen[c.id]) {
        seen[c.id] = true;
        selected.push(c);
      }
    }
    if (!selected.length) {
      if (onExit) onExit();
      return;
    }
    runQuickFlashcardSession(container, shuffle(selected), {
      title: "Revisão de Domingo · Flashcards Pendentes" + (weekNum ? " (Semana " + weekNum + ")" : ""),
      backLabel: backLabel || "Voltar",
      onExit: onExit
    });
  }

  global.QuickStudyFlashcards = {
    runQuickFlashcardSession: runQuickFlashcardSession,
    launchSundayCarryoverFlashcards: launchSundayCarryoverFlashcards
  };

  R.registerTabPlugin({
    id: "treino_rapido",
    label: "Estudo Rápido",
    primary: true,
    order: 60,
    render: render
  });
})(window);
