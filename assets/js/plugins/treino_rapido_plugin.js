/**
 * treino_rapido_plugin.js — Aba OCP "Treino Rápido (Só Questões)"
 *
 * Estudo ativo focado diretamente em questões (sem precisar revisar resumos antes),
 * reunindo o banco completo (Quizzes Temáticos + Simulados Residência 2020–2026) com
 * presets de 1 clique, priorização inteligente de questões inéditas/erradas e relatório
 * completo automático ao término de cada bateria.
 *
 * Estritamente compatível com ES2017 (Safari iOS 12+ / macOS WebKit).
 */
(function (global) {
  "use strict";

  var R = global.StudyRoadmap;
  if (!R || typeof R.registerTabPlugin !== "function") return;

  var PREF_KEY = "clinmed_treino_rapido_v1";
  var prefs = {
    area: "",
    week: "",
    origin: "all",       // all | exam | quiz
    priority: "unseen_first", // unseen_first | only_unseen | only_wrong | random
    count: "10",         // 5 | 10 | 15 | 20 | 30 | 50
    mode: "estudo"       // estudo | prova
  };

  function loadPrefs() {
    try {
      if (!global.localStorage) return;
      var raw = global.localStorage.getItem(PREF_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        if (typeof parsed.area === "string") prefs.area = parsed.area;
        if (typeof parsed.week === "string") prefs.week = parsed.week;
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
      }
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

  function getUnifiedPool(api) {
    var road = api || R;
    var quizzes = typeof road.getQuizQuestions === "function" ? road.getQuizQuestions() : [];
    var exams = typeof road.getExamQuestions === "function" ? road.getExamQuestions() : [];
    var seen = {};
    var out = [];
    for (var i = 0; i < exams.length; i++) {
      var eq = exams[i];
      if (!eq || !eq.id || seen[eq.id]) continue;
      seen[eq.id] = true;
      out.push(Object.assign({ _poolKind: "exam" }, eq));
    }
    for (var j = 0; j < quizzes.length; j++) {
      var qz = quizzes[j];
      if (!qz || !qz.id || seen[qz.id]) continue;
      seen[qz.id] = true;
      out.push(Object.assign({ _poolKind: "quiz" }, qz));
    }
    return out;
  }

  function pickQuestions(pool, opts, stateSnap) {
    var qStats = (stateSnap && stateSnap.questionStats) || {};
    var wrongMap = (stateSnap && stateSnap.wrongQuestionIds) || {};
    var areaF = opts.area || "";
    var weekF = opts.week || "";
    var originF = opts.origin || "all";
    var prioF = opts.priority || "unseen_first";
    var targetN = Number(opts.count || 10);

    var filtered = [];
    for (var i = 0; i < pool.length; i++) {
      var q = pool[i];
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

  function render(container, api) {
    if (!container) return;
    if (global.QuizEngine && typeof global.QuizEngine.cleanupActiveSession === "function") {
      global.QuizEngine.cleanupActiveSession();
    }

    var road = api || R;
    var areas = typeof road.getAreas === "function" ? road.getAreas() : [];

    function draw() {
      var pool = getUnifiedPool(road);
      var stateSnap = global.StudyState && typeof global.StudyState.get === "function" ? global.StudyState.get() : {};
      var qStats = stateSnap.questionStats || {};
      var wrongMap = stateSnap.wrongQuestionIds || {};
      var history = Array.isArray(stateSnap.quizHistory) ? stateSnap.quizHistory : [];

      var totalCount = pool.length;
      var examCount = 0;
      var unseenCount = 0;
      var wrongCount = 0;
      for (var i = 0; i < pool.length; i++) {
        var item = pool[i];
        if (item._poolKind === "exam") examCount++;
        if (!qStats[item.id]) unseenCount++;
        if (wrongMap[item.id]) wrongCount++;
      }

      var customPreview = pickQuestions(pool, prefs, stateSnap);
      var allFilteredRaw = pickQuestions(
        pool,
        { area: prefs.area, week: prefs.week, origin: prefs.origin, priority: prefs.priority, count: 0 },
        stateSnap
      );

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
          '  <div>' +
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
          try {
            dt = new Date(h.date).toLocaleDateString("pt-BR");
          } catch (e) {
            dt = "";
          }
          return (
            '<div class="tr-history-row">' +
            '  <div><strong>' + esc(h.mode || "Bateria") + '</strong> <span class="muted small-txt">(' + esc(h.areaId || "4 áreas") + (dt ? " · " + esc(dt) : "") + ")</span></div>" +
            '  <div><span class="badge ' + cls + '">' + h.score + "/" + h.total + " (" + p + "%)</span></div>" +
            "</div>"
          );
        }).join("");
        recentHtml =
          '<section class="panel">' +
          '  <h3 style="margin:0 0 4px">Últimas Baterias Concluídas</h3>' +
          '  <p class="muted small-txt" style="margin:0 0 10px">Meta contínua: manter ≥ 85% por bateria para consolidação definitiva.</p>' +
          '  <div class="tr-history-list">' + recentRows + "</div>" +
          "</section>";
      }

      container.innerHTML =
        '<div class="treino-rapido-page">' +
        '  <section class="panel">' +
        '    <div class="panel-header">' +
        '      <div>' +
        '        <h2>Treino Rápido · Só Questões (Estudo Ativo Direto)</h2>' +
        '        <p class="muted">Pratique diretamente sem precisar ler resumos antes — com feedback comentado e relatório completo automático ao final de cada bateria.</p>' +
        '      </div>' +
        '      <div class="tr-stats-pills">' +
        '        <span class="badge">' + totalCount + ' questões ativas</span>' +
        '        <span class="badge badge-ok">' + unseenCount + ' inéditas</span>' +
        '        <span class="badge ' + (wrongCount > 0 ? "badge-err" : "") + '">' + wrongCount + ' para revisar</span>' +
        "      </div>" +
        "    </div>" +
        '    <h3 style="margin:4px 0 4px;font-size:0.95rem">Início em 1 Clique</h3>' +
        '    <div class="tr-preset-grid">' +
        '      <button type="button" class="tr-preset-btn is-primary" data-tr-preset="sprint10">' +
        '        <strong>⚡ Sprint 10Q Misto</strong>' +
        '        <span>10 questões mistas priorizando inéditas com correção imediata.</span>' +
        "      </button>" +
        '      <button type="button" class="tr-preset-btn" data-tr-preset="residencia20" ' + (examCount === 0 ? "disabled" : "") + ">" +
        '        <strong>🎯 Bloco 20Q Residência (2020–2026)</strong>' +
        '        <span>20 questões de bancas (ENARE, USP, UNIFESP, SUS-SP, PSU-MG...).</span>' +
        "      </button>" +
        '      <button type="button" class="tr-preset-btn" data-tr-preset="unseen15" ' + (unseenCount === 0 ? "disabled" : "") + ">" +
        '        <strong>✨ 15Q Só Inéditas</strong>' +
        '        <span>Apenas questões que você ainda não respondeu (' + unseenCount + " disponíveis).</span>" +
        "      </button>" +
        '      <button type="button" class="tr-preset-btn" data-tr-preset="wrong" ' + (wrongCount === 0 ? "disabled" : "") + ">" +
        '        <strong>🔁 Só Minhas Erradas (' + wrongCount + ")</strong>" +
        '        <span>Ataque direto nos seus erros pendentes para subir para ≥ 85%.</span>' +
        "      </button>" +
        "    </div>" +
        "  </section>" +
        '  <section class="panel">' +
        '    <h3 style="margin:0 0 4px">1 Clique por Especialidade (10Q direto)</h3>' +
        '    <p class="muted small-txt" style="margin:0">Prioriza questões inéditas da área selecionada.</p>' +
        '    <div class="tr-area-grid">' + areaCardsHtml + "</div>" +
        "  </section>" +
        '  <section class="panel">' +
        '    <h3 style="margin:0 0 4px">Treino Personalizado Rápido</h3>' +
        '    <p class="muted small-txt" style="margin:0">Combine filtro de especialidade, semana, origem e modo prova/estudo.</p>' +
        '    <div class="tr-custom-grid">' +
        '      <div class="tr-field"><label for="tr-area">Especialidade</label>' +
        '        <select id="tr-area" class="input">' +
        '          <option value="">Todas as 4 Áreas</option>' +
        areas.map(function (a) {
          return '<option value="' + esc(a.id) + '" ' + (prefs.area === a.id ? "selected" : "") + ">" + esc(a.name) + "</option>";
        }).join("") +
        "        </select>" +
        "      </div>" +
        '      <div class="tr-field"><label for="tr-week">Semana do Roteiro</label>' +
        '        <select id="tr-week" class="input">' +
        '          <option value="">Todas as Semanas (1–4)</option>' +
        [1, 2, 3, 4].map(function (w) {
          return '<option value="' + w + '" ' + (String(prefs.week) === String(w) ? "selected" : "") + ">Semana " + w + "</option>";
        }).join("") +
        "        </select>" +
        "      </div>" +
        '      <div class="tr-field"><label for="tr-origin">Origem das Questões</label>' +
        '        <select id="tr-origin" class="input">' +
        '          <option value="all" ' + (prefs.origin === "all" ? "selected" : "") + ">Banco Completo (" + totalCount + ")</option>" +
        '          <option value="exam" ' + (prefs.origin === "exam" ? "selected" : "") + ">Provas Residência 2020–2026 (" + examCount + ")</option>" +
        '          <option value="quiz" ' + (prefs.origin === "quiz" ? "selected" : "") + ">Quizzes Temáticos (" + (totalCount - examCount) + ")</option>" +
        "        </select>" +
        "      </div>" +
        '      <div class="tr-field"><label for="tr-priority">Seleção</label>' +
        '        <select id="tr-priority" class="input">' +
        '          <option value="unseen_first" ' + (prefs.priority === "unseen_first" ? "selected" : "") + ">Priorizar Inéditas</option>" +
        '          <option value="only_unseen" ' + (prefs.priority === "only_unseen" ? "selected" : "") + ">Somente Inéditas</option>" +
        '          <option value="only_wrong" ' + (prefs.priority === "only_wrong" ? "selected" : "") + ">Somente Erradas Pendentes</option>" +
        '          <option value="random" ' + (prefs.priority === "random" ? "selected" : "") + ">Aleatório Geral</option>" +
        "        </select>" +
        "      </div>" +
        '      <div class="tr-field"><label for="tr-count">Quantidade</label>' +
        '        <select id="tr-count" class="input">' +
        ["5", "10", "15", "20", "30", "50"].map(function (n) {
          return '<option value="' + n + '" ' + (String(prefs.count) === n ? "selected" : "") + ">" + n + " questões</option>";
        }).join("") +
        "        </select>" +
        "      </div>" +
        '      <div class="tr-field"><label for="tr-mode">Modalidade</label>' +
        '        <select id="tr-mode" class="input">' +
        '          <option value="estudo" ' + (prefs.mode === "estudo" ? "selected" : "") + ">Feedback imediato (estudo ativo)</option>" +
        '          <option value="prova" ' + (prefs.mode === "prova" ? "selected" : "") + ">Modo Prova (relatório ao final)</option>" +
        "        </select>" +
        "      </div>" +
        "    </div>" +
        '    <div class="tr-custom-footer">' +
        '      <span class="muted small-txt">Disponíveis no filtro atual: <strong>' + allFilteredRaw.length + "</strong> questões · Serão carregadas <strong>" + customPreview.length + "</strong>.</span>" +
        '      <button type="button" class="btn btn-primary" id="tr-start-custom" ' + (customPreview.length === 0 ? "disabled" : "") + ">Iniciar Bateria Agora (" + customPreview.length + " questões)</button>" +
        "    </div>" +
        "  </section>" +
        recentHtml +
        "</div>";

      function startSession(chosen, cfg) {
        if (!global.QuizEngine || typeof global.QuizEngine.runQuestionSession !== "function") return;
        global.QuizEngine.runQuestionSession(container, chosen, {
          title: cfg.title,
          modeLabel: cfg.modeLabel || "Treino Rápido",
          kind: "quick_drill",
          week: cfg.week || null,
          areaLabel: cfg.areaLabel || "4 áreas",
          immediateFeedback: cfg.immediateFeedback !== false,
          backLabel: "Voltar ao Treino Rápido",
          onExit: draw
        });
      }

      container.querySelectorAll("[data-tr-preset]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var pType = btn.dataset.trPreset;
          if (pType === "sprint10") {
            startSession(
              pickQuestions(pool, { origin: "all", priority: "unseen_first", count: 10 }, stateSnap),
              { title: "Treino Rápido · Sprint 10Q Misto", modeLabel: "Treino Rápido 10Q", immediateFeedback: true }
            );
          } else if (pType === "residencia20") {
            startSession(
              pickQuestions(pool, { origin: "exam", priority: "unseen_first", count: 20 }, stateSnap),
              { title: "Treino Rápido · 20Q Residência (2020–2026)", modeLabel: "Treino Rápido 20Q", immediateFeedback: true }
            );
          } else if (pType === "unseen15") {
            startSession(
              pickQuestions(pool, { origin: "all", priority: "only_unseen", count: 15 }, stateSnap),
              { title: "Treino Rápido · 15Q Inéditas", modeLabel: "Treino Rápido Inéditas", immediateFeedback: true }
            );
          } else if (pType === "wrong") {
            startSession(
              pickQuestions(pool, { origin: "all", priority: "only_wrong", count: 50 }, stateSnap),
              { title: "Treino Rápido · Revisão de Erradas", modeLabel: "Treino Rápido Erradas", immediateFeedback: true }
            );
          }
        });
      });

      container.querySelectorAll("[data-tr-area]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var aId = btn.dataset.trArea;
          var aObj = typeof road.getArea === "function" ? road.getArea(aId) : null;
          startSession(
            pickQuestions(pool, { area: aId, origin: "all", priority: "unseen_first", count: 10 }, stateSnap),
            {
              title: "Treino Rápido · " + (aObj ? aObj.name : aId) + " (10Q)",
              modeLabel: "Treino Rápido Área",
              areaLabel: aId,
              immediateFeedback: true
            }
          );
        });
      });

      function bindSelect(id, key) {
        var el = container.querySelector("#" + id);
        if (!el) return;
        el.addEventListener("change", function (e) {
          prefs[key] = e.target.value;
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

      var startCustomBtn = container.querySelector("#tr-start-custom");
      if (startCustomBtn) {
        startCustomBtn.addEventListener("click", function () {
          var chosen = pickQuestions(pool, prefs, stateSnap);
          var aObj = prefs.area && typeof road.getArea === "function" ? road.getArea(prefs.area) : null;
          startSession(chosen, {
            title: "Treino Personalizado" + (aObj ? " — " + aObj.name : "") + (prefs.week ? " (S" + prefs.week + ")" : ""),
            modeLabel: prefs.mode === "prova" ? "Treino Rápido (Prova)" : "Treino Rápido",
            areaLabel: prefs.area || "4 áreas",
            week: prefs.week ? Number(prefs.week) : null,
            immediateFeedback: prefs.mode !== "prova"
          });
        });
      }
    }

    draw();
  }

  R.registerTabPlugin({
    id: "treino_rapido",
    label: "Treino Rápido",
    primary: true,
    order: 60,
    render: render
  });
})(window);
