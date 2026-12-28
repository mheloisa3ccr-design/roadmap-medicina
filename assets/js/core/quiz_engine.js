/**
 * quiz_engine.js — Flashcard SRS, Weekly Quizzes & Residency Simulados (2020+)
 * Closed core module operating strictly against StudyRoadmap & StudyState.
 */
(function (global) {
  "use strict";

  function escapeHtml(str) {
    var safe = str === undefined || str === null ? "" : str;
    return String(safe)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function on(el, ev, fn) {
    if (el) el.addEventListener(ev, fn);
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  let _activeCleanup = null;

  function cleanupActiveSession() {
    if (typeof _activeCleanup === "function") {
      try {
        _activeCleanup();
      } finally {
        _activeCleanup = null;
      }
    }
  }

  function formatDuration(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  /* ======================= FLASHCARDS VIEW ======================= */
  function renderFlashcardsView(container, initialArea = "", initialWeek = "", initialDay = "") {
    cleanupActiveSession();
    const areas = global.StudyRoadmap.getAreas();
    let areaFilter = initialArea === "all" ? "" : (initialArea || "");
    let weekFilter = initialWeek === "all" ? "" : (initialWeek || "");
    let dayFilter = initialDay === "all" ? "" : (initialDay || "");
    let onlyDue = false;
    let deck = [];
    let idx = 0;
    let flipped = false;

    const DAY_FILTER_LABELS = {
      d1: "Segunda (D1)",
      d2: "Terça (D2)",
      d3: "Quarta (D3)",
      d4: "Quinta (D4)",
      d5: "Sexta (D5)",
      sab: "Sábado · Revisão Completa",
      sab_only: "Sábado · Síntese Integrativa",
    };

    function rateCurrent(rating) {
      const card = deck[idx];
      if (!card) return;
      global.StudyState.rateFlashcard(card.id, rating);
      if (onlyDue && rating !== "again") {
        deck.splice(idx, 1);
        if (idx >= deck.length) idx = 0;
      } else {
        if (idx < deck.length - 1) idx++;
        else idx = 0;
      }
      flipped = false;
      draw();
    }

    function onFcKeyDown(e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const activeEl = document.activeElement;
      const tag = activeEl ? activeEl.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (!container.querySelector("#fc-card")) return;
      const card = deck[idx];
      if (!card) return;
      if (e.code === "Space" || e.key === "Enter") {
        if (tag === "BUTTON" || tag === "A" || tag === "SUMMARY") return;
        e.preventDefault();
        flipped = !flipped;
        draw();
      } else if (e.key === "ArrowLeft" && idx > 0) {
        idx--;
        flipped = false;
        draw();
      } else if (e.key === "ArrowRight" && idx < deck.length - 1) {
        idx++;
        flipped = false;
        draw();
      } else if (flipped) {
        const map = { "1": "again", "2": "hard", "3": "good", "4": "easy" };
        if (map[e.key]) rateCurrent(map[e.key]);
      }
    }
    document.addEventListener("keydown", onFcKeyDown);
    _activeCleanup = () => document.removeEventListener("keydown", onFcKeyDown);

    function rebuildDeck() {
      let cards = global.StudyRoadmap.getFlashcards(
        areaFilter || null,
        weekFilter || null,
        dayFilter || null
      );
      if (onlyDue) {
        const now = Date.now();
        cards = cards.filter((c) => {
          const st = global.StudyState.getCardStatus(c.id);
          return !st || !st.dueAt || st.dueAt <= now;
        });
      }
      deck = cards;
      idx = 0;
      flipped = false;
    }

    function draw() {
      const totalAll = global.StudyRoadmap.getFlashcards(
        areaFilter || null,
        weekFilter || null,
        dayFilter || null
      ).length;
      const card = deck[idx];
      const st = card ? global.StudyState.getCardStatus(card.id) : null;
      const areaObj = card ? global.StudyRoadmap.getArea(card.areaId) : null;

      container.innerHTML = `
        <div class="panel">
          <div class="panel-header">
            <div>
              <h2>Flashcards com Repetição Espaçada (SRS)</h2>
              <p class="muted">Revise conceitos-chave, critérios diagnósticos, doses e armadilhas de prova.</p>
            </div>
            <div class="filter-row">
              <select id="fc-area" class="input">
                <option value="">Todas as Áreas</option>
                ${areas.map((a) => `<option value="${a.id}" ${areaFilter === a.id ? "selected" : ""}>${escapeHtml(a.name)}</option>`).join("")}
              </select>
              <select id="fc-week" class="input">
                <option value="">Todas as Semanas</option>
                ${[1, 2, 3, 4].map((w) => `<option value="${w}" ${String(weekFilter) === String(w) ? "selected" : ""}>Semana ${w}</option>`).join("")}
              </select>
              <select id="fc-day" class="input">
                <option value="">Todos os Dias</option>
                ${Object.keys(DAY_FILTER_LABELS)
                  .map(
                    (d) =>
                      `<option value="${d}" ${dayFilter === d ? "selected" : ""}>${escapeHtml(DAY_FILTER_LABELS[d])}</option>`
                  )
                  .join("")}
              </select>
              <label class="toggle-chip">
                <input type="checkbox" id="fc-due" ${onlyDue ? "checked" : ""} />
                <span>Somente pendentes SRS</span>
              </label>
              <button type="button" class="btn btn-ghost" id="fc-shuffle">Embaralhar</button>
            </div>
          </div>

          ${(function () {
            const sf = global.StudyFormatters;
            if (!sf || typeof sf.buildStackedBarChartSvg !== "function") return "";
            const scoped = global.StudyRoadmap.getFlashcards(areaFilter || null, weekFilter || null, dayFilter || null);
            if (!scoped.length) return "";
            let mastered = 0, hard = 0, again = 0, fresh = 0;
            scoped.forEach((c) => {
              const cst = global.StudyState.getCardStatus(c.id);
              if (!cst || !cst.lastRating) fresh++;
              else if (cst.lastRating === "good" || cst.lastRating === "easy") mastered++;
              else if (cst.lastRating === "hard") hard++;
              else again++;
            });
            return `<div style="margin-bottom:14px">${sf.buildStackedBarChartSvg({
              title: "Domínio SRS do Baralho Filtrado (" + scoped.length + " cards)",
              svgClass: "fc-mastery-svg",
              ariaLabel: "Distribuição de domínio SRS dos flashcards filtrados",
              segments: [
                { label: "Dominados (Bom/Fácil)", value: mastered, color: "var(--ok)" },
                { label: "Difícil", value: hard, color: "var(--warn)" },
                { label: "Errei", value: again, color: "var(--err)" },
                { label: "Novos / Não revisados", value: fresh, color: "var(--primary)" },
              ],
              total: scoped.length,
              height: 18,
            })}</div>`;
          })()}

          ${
            !card
              ? `<div class="empty-state">
                   <h3>${totalAll === 0 ? "Nenhum flashcard encontrado para esse filtro." : "Todos os flashcards deste filtro já foram revisados!"}</h3>
                   <p class="muted">Desmarque "Somente pendentes SRS" ou escolha outra semana/área.</p>
                 </div>`
              : `
            <div class="fc-meta">
              <span class="badge" style="background:${areaObj ? areaObj.color : "#7ab8b2"}20;color:${areaObj ? "var(--area-" + areaObj.id + ", " + areaObj.color + ")" : "var(--primary)"};border:1px solid ${areaObj ? areaObj.color : "#7ab8b2"}44">
                ${escapeHtml(areaObj ? areaObj.name : card.areaId)} • Semana ${card.week}
              </span>
              ${card.dayId ? `<span class="badge">${escapeHtml(DAY_FILTER_LABELS[card.dayId] || card.dayId.toUpperCase())}</span>` : ""}
              <span class="badge">${escapeHtml(card.tag || "Conceito")}</span>
              <span class="muted">Card ${idx + 1} de ${deck.length}</span>
              ${st ? `<span class="badge badge-ok">Última: ${st.lastRating} (${Math.round(st.intervalDays * 10) / 10}d)</span>` : `<span class="badge">Novo</span>`}
            </div>

            <div class="flashcard ${flipped ? "is-flipped" : ""}" id="fc-card" tabindex="0" title="Clique ou pressione Espaço para virar">
              <div class="flashcard-face flashcard-front">
                <div class="fc-label">PERGUNTA / CENÁRIO CLÍNICO</div>
                <div class="fc-body">${escapeHtml(card.front)}</div>
                <div class="fc-hint muted">Clique ou pressione Espaço para virar • 1–4 para avaliar • ←/→ navegar</div>
              </div>
              <div class="flashcard-face flashcard-back">
                <div class="fc-label">RESPOSTA &amp; CONDUTA ATUALIZADA</div>
                <div class="fc-body">${escapeHtml(card.back).replace(/\n/g, "<br>")}</div>
                ${card.source ? `<div class="fc-source">Fonte: ${escapeHtml(card.source)}</div>` : ""}
              </div>
            </div>

            <div class="fc-actions">
              <button type="button" class="btn btn-ghost" id="fc-prev" ${idx === 0 ? "disabled" : ""}>← Anterior</button>
              ${
                !flipped
                  ? `<button type="button" class="btn btn-primary" id="fc-flip">Mostrar Resposta</button>`
                  : `
                  <div class="srs-buttons">
                    <button type="button" class="btn btn-danger" data-rate="again">Errei (15m)</button>
                    <button type="button" class="btn btn-warn" data-rate="hard">Difícil (1d)</button>
                    <button type="button" class="btn btn-ok" data-rate="good">Bom (3d)</button>
                    <button type="button" class="btn btn-primary" data-rate="easy">Fácil (4d+)</button>
                  </div>
                `
              }
              <button type="button" class="btn btn-ghost" id="fc-next" ${idx >= deck.length - 1 ? "disabled" : ""}>Próximo →</button>
            </div>
          `
          }
        </div>
      `;

      on(container.querySelector("#fc-area"), "change", (e) => {
        areaFilter = e.target.value;
        rebuildDeck();
        draw();
      });
      on(container.querySelector("#fc-week"), "change", (e) => {
        weekFilter = e.target.value;
        rebuildDeck();
        draw();
      });
      on(container.querySelector("#fc-day"), "change", (e) => {
        dayFilter = e.target.value;
        rebuildDeck();
        draw();
      });
      on(container.querySelector("#fc-due"), "change", (e) => {
        onlyDue = e.target.checked;
        rebuildDeck();
        draw();
      });
      on(container.querySelector("#fc-shuffle"), "click", () => {
        deck = shuffle(deck);
        idx = 0;
        flipped = false;
        draw();
      });
      on(container.querySelector("#fc-card"), "click", () => {
        flipped = !flipped;
        draw();
      });
      on(container.querySelector("#fc-flip"), "click", () => {
        flipped = true;
        draw();
      });
      on(container.querySelector("#fc-prev"), "click", () => {
        if (idx > 0) {
          idx--;
          flipped = false;
          draw();
        }
      });
      on(container.querySelector("#fc-next"), "click", () => {
        if (idx < deck.length - 1) {
          idx++;
          flipped = false;
          draw();
        }
      });
      container.querySelectorAll("[data-rate]").forEach((btn) => {
        btn.addEventListener("click", () => rateCurrent(btn.dataset.rate));
      });
    }

    rebuildDeck();
    draw();
  }

  /* ======================= INTERACTIVE QUESTION RUNNER ======================= */
  function runQuestionSession(container, questions, config) {
    cleanupActiveSession();
    if (!Array.isArray(questions) || questions.length === 0) {
      const cfg = config || {};
      if (container) {
        container.innerHTML = `
          <div class="panel empty-state">
            <h3>Nenhuma questão disponível para este filtro.</h3>
            <p class="muted">Ajuste os filtros ou retorne para escolher outra bateria de treino.</p>
            <button type="button" class="btn btn-primary" id="qs-empty-back">${escapeHtml(cfg.backLabel || "Voltar")}</button>
          </div>
        `;
        on(container.querySelector("#qs-empty-back"), "click", () => {
          if (typeof cfg.onExit === "function") cfg.onExit();
        });
      }
      return;
    }
    let idx = 0;
    const answers = {}; // questionId -> chosenIndex
    const startMs = Date.now();
    let timerHandle = null;
    let finished = false;

    function onSessionKeyDown(e) {
      if (finished || e.ctrlKey || e.metaKey || e.altKey) return;
      const activeEl = document.activeElement;
      const tag = activeEl ? activeEl.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const q = questions[idx];
      if (!q) return;

      if (e.key === "ArrowLeft" && idx > 0) {
        idx--;
        renderQuestion();
        return;
      }
      if (e.key === "ArrowRight" && idx < questions.length - 1) {
        idx++;
        renderQuestion();
        return;
      }

      const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, "5": 4, a: 0, b: 1, c: 2, d: 3, e: 4 };
      const chosenOpt = keyMap[String(e.key || "").toLowerCase()];
      if (chosenOpt !== undefined && chosenOpt < (q.options || []).length) {
        const locked = config.immediateFeedback && answers[q.id] !== undefined;
        if (!locked) {
          answers[q.id] = chosenOpt;
          renderQuestion();
        }
      }
    }
    document.addEventListener("keydown", onSessionKeyDown);

    function stopTimer() {
      if (timerHandle) {
        clearInterval(timerHandle);
        timerHandle = null;
      }
      document.removeEventListener("keydown", onSessionKeyDown);
    }
    _activeCleanup = stopTimer;

    function computeScore() {
      let correct = 0;
      questions.forEach((q) => {
        if (answers[q.id] === q.answerIndex) correct++;
      });
      return correct;
    }

    function formatExplanationHtml(txt) {
      if (global.StudyFormatters && typeof global.StudyFormatters.formatParagraphsHtml === "function") {
        return global.StudyFormatters.formatParagraphsHtml(txt);
      }
      var clean = String(txt || "").trim();
      return clean ? `<p>${escapeHtml(clean)}</p>` : "";
    }

    function buildSessionReportMarkdown(summary) {
      const letters = ["A", "B", "C", "D", "E"];
      const lines = [
        `# Relatório da Bateria — ${config.title}`,
        `- **Data:** ${new Date().toLocaleString("pt-BR")}`,
        `- **Modalidade:** ${config.modeLabel || "Bateria de Questões"}`,
        `- **Aproveitamento:** ${summary.pct}% (${summary.correctCount}/${questions.length}) — ${summary.pct >= 85 ? "Meta ≥ 85% atingida" : `Faltam +${85 - summary.pct} p.p. para 85%`}`,
        `- **Tempo total:** ${formatDuration(summary.finalElapsed)} (${summary.avgSec}s/questão · ${summary.paceLabel})`,
        "",
        "## Desempenho por Especialidade",
        ...summary.byArea.map((a) => `- **${a.name}:** ${a.pct}% (${a.correct}/${a.total})${a.pct < 85 ? " — Revisar" : ""}`),
        "",
        "## Plano de Ação — O Que Revisar Agora",
      ];
      if (summary.weakTopics.length) {
        summary.weakTopics.forEach((wt) => {
          const pri = wt.pct < 70 ? "Crítico (< 70%)" : "Atenção (70–84%)";
          lines.push(`- **${wt.areaName} · Semana ${wt.week || "-"}${wt.weekTitle ? ` (${wt.weekTitle})` : ""}:** ${wt.pct}% (${wt.correct}/${wt.total}) [${pri}]`);
        });
      } else {
        lines.push("- Excelente desempenho! Todos os blocos desta bateria ficaram em ≥ 85%.");
      }
      if (summary.missedQuestions.length) {
        lines.push("", `## Questões Erradas / Em Branco (${summary.missedQuestions.length})`);
        summary.missedQuestions.forEach((q, idx) => {
          const chosen = answers[q.id];
          lines.push(
            `### ${idx + 1}. ${q.institution ? `${q.institution} (${q.year || "-"})` : (q.source || "Quiz")} — ${q.areaId || "geral"} · Semana ${q.week || "-"}`,
            q.stem,
            `- **Sua resposta:** ${chosen !== undefined ? letters[chosen] : "Em branco"} | **Gabarito:** ${letters[q.answerIndex]} (${q.options[q.answerIndex]})`,
            `- **Comentário:** ${q.explanation}`,
            ""
          );
        });
      }
      return lines.join("\n");
    }

    function queueUnansweredToSunday() {
      if (!config.trackIncompleteToSunday || !global.StudyState || typeof global.StudyState.addSundayCarryoverQuestions !== "function") {
        return 0;
      }
      const unanswered = questions.filter((q) => q && q.id && answers[q.id] === undefined);
      if (!unanswered.length) return 0;
      global.StudyState.addSundayCarryoverQuestions(
        unanswered.map((q) => ({
          id: q.id,
          areaId: q.areaId || "geral",
          week: q.week ? Number(q.week) : null,
          dayId: config.dayId || "",
          source: config.modeLabel || "Estudo Rápido",
        }))
      );
      return unanswered.length;
    }

    function finishSession() {
      stopTimer();
      finished = true;
      const correct = computeScore();
      const finalElapsed = Math.max(1, Math.round((Date.now() - startMs) / 1000));
      const breakdown = {};
      const areaBreakdown = {};
      const satMapBefore = (global.StudyState.get && global.StudyState.get().saturdaySimilarQuestions) || {};
      const satBeforeKeys = {};
      Object.keys(satMapBefore).forEach((k) => { satBeforeKeys[k] = true; });

      questions.forEach((q) => {
        const aId = q.areaId || "geral";
        const wkNum = q.week ? Number(q.week) : 0;
        const bKey = `${aId}::${wkNum}`;
        if (!breakdown[bKey]) breakdown[bKey] = { areaId: aId, week: wkNum || null, correct: 0, total: 0 };
        if (!areaBreakdown[aId]) areaBreakdown[aId] = { correct: 0, total: 0 };
        const chosenOpt = answers[q.id];
        if (chosenOpt !== undefined) {
          const ok = chosenOpt === q.answerIndex;
          global.StudyState.markQuestionOutcome(q.id, ok, {
            areaId: aId,
            week: wkNum || null,
            mode: config.modeLabel || "",
          });
          breakdown[bKey].total++;
          areaBreakdown[aId].total++;
          if (ok) {
            breakdown[bKey].correct++;
            areaBreakdown[aId].correct++;
          }
        }
      });

      const queuedSundayCount = queueUnansweredToSunday();
      const satMapAfter = (global.StudyState.get && global.StudyState.get().saturdaySimilarQuestions) || {};
      const queuedSaturdayDelta = Object.keys(satMapAfter).filter((k) => !satBeforeKeys[k]).length;

      global.StudyState.recordQuizResult({
        id: `sess_${Date.now()}`,
        mode: config.modeLabel,
        kind: config.kind || "quiz",
        areaId: config.areaLabel || "misto",
        week: config.week ? Number(config.week) : null,
        score: correct,
        total: questions.length,
        durationSec: finalElapsed,
        breakdown,
        areaBreakdown,
      });

      renderSummary(finalElapsed, { queuedSundayCount, queuedSaturdayDelta });
    }

    function renderSummary(finalElapsedSec, queueMeta) {
      const qMeta = queueMeta && typeof queueMeta === "object" ? queueMeta : {};
      const finalElapsed = Math.max(1, Number(finalElapsedSec || Math.round((Date.now() - startMs) / 1000)));
      const letters = ["A", "B", "C", "D", "E"];
      let reviewFilter = "all";

      const correctCount = computeScore();
      let blankCount = 0;
      let wrongAnsweredCount = 0;
      const missedQuestions = [];
      const areaMap = {};
      const topicWeekMap = {};
      const instMap = {};

      questions.forEach((q) => {
        const chosen = answers[q.id];
        const isOk = chosen === q.answerIndex;
        if (chosen === undefined) blankCount++;
        else if (!isOk) wrongAnsweredCount++;
        if (!isOk) missedQuestions.push(q);

        const aId = q.areaId || "geral";
        const areaObj = global.StudyRoadmap.getArea(aId);
        const areaName = areaObj ? areaObj.name : aId;
        const areaColor = areaObj && areaObj.color ? areaObj.color : "#7ab8b2";
        if (!areaMap[aId]) areaMap[aId] = { areaId: aId, name: areaName, color: areaColor, correct: 0, total: 0, pct: 0 };
        areaMap[aId].total++;
        if (isOk) areaMap[aId].correct++;

        const wkNum = q.week ? Number(q.week) : 0;
        const twKey = `${aId}::${wkNum}`;
        if (!topicWeekMap[twKey]) {
          const wkObj = wkNum && global.StudyRoadmap.getWeek ? global.StudyRoadmap.getWeek(aId, wkNum) : null;
          topicWeekMap[twKey] = {
            key: twKey,
            areaId: aId,
            areaName,
            week: wkNum,
            weekTitle: wkObj ? wkObj.title : "",
            correct: 0,
            total: 0,
            pct: 0,
          };
        }
        topicWeekMap[twKey].total++;
        if (isOk) topicWeekMap[twKey].correct++;

        const srcLabel = q.institution ? `${q.institution}${q.year ? ` (${q.year})` : ""}` : (q.source || "Quiz Temático");
        if (!instMap[srcLabel]) instMap[srcLabel] = { label: srcLabel, correct: 0, total: 0, pct: 0 };
        instMap[srcLabel].total++;
        if (isOk) instMap[srcLabel].correct++;
      });

      const byArea = Object.values(areaMap)
        .map((a) => {
          a.pct = Math.round((a.correct / Math.max(1, a.total)) * 100);
          return a;
        })
        .sort((a, b) => a.pct - b.pct);

      const byTopicWeek = Object.values(topicWeekMap)
        .map((t) => {
          t.pct = Math.round((t.correct / Math.max(1, t.total)) * 100);
          return t;
        })
        .sort((a, b) => a.pct - b.pct);

      const byInstitution = Object.values(instMap)
        .map((b) => {
          b.pct = Math.round((b.correct / Math.max(1, b.total)) * 100);
          return b;
        })
        .sort((a, b) => a.pct - b.pct);

      const weakTopics = byTopicWeek.filter((t) => t.pct < 85);
      const pct = questions.length ? Math.round((correctCount / questions.length) * 100) : 0;
      const avgSec = Math.round(finalElapsed / Math.max(1, questions.length));
      const paceLabel = avgSec <= 90 ? "Ágil" : (avgSec <= 180 ? "Ritmo de prova" : "Lento");
      const gap85 = 85 - pct;
      const metaBanner = pct >= 85
        ? `<div class="callout info" style="margin:0 0 18px"><strong>✓ Meta semanal ≥ 85% atingida (${pct}%)!</strong> Consolidação sólida. Use os flashcards espaçados e mantenha o ritmo nos simulados de domingo.</div>`
        : `<div class="callout callout-warn" style="margin:0 0 18px"><strong>⚠ Abaixo da meta de 85% (faltam +${gap85} p.p.).</strong> Foque primeiro nos temas sinalizados no plano de ação abaixo e refaça as ${missedQuestions.length} questões erradas desta bateria.</div>`;

      const summaryObj = {
        finalElapsed,
        correctCount,
        blankCount,
        wrongAnsweredCount,
        missedQuestions,
        pct,
        avgSec,
        paceLabel,
        byArea,
        byTopicWeek,
        byInstitution,
        weakTopics,
      };

      function getStatusCls(valPct) {
        if (valPct >= 85) return "is-ok";
        if (valPct >= 70) return "is-warn";
        return "is-crit";
      }

      function drawSummary() {
        const filteredReview = questions
          .map((q, i) => ({ q, i }))
          .filter((item) => {
            const isOk = answers[item.q.id] === item.q.answerIndex;
            if (reviewFilter === "wrong") return !isOk;
            if (reviewFilter === "ok") return isOk;
            return true;
          });

        container.innerHTML = `
          <div class="panel session-report-panel">
            <div class="panel-header">
              <div>
                <h2>Relatório da Bateria — ${escapeHtml(config.title)}</h2>
                <p class="muted">
                  ${escapeHtml(config.modeLabel || "Bateria")} • ${new Date().toLocaleDateString("pt-BR")} •
                  Tempo total: <strong>${formatDuration(finalElapsed)}</strong> (${avgSec}s/questão · ${paceLabel})
                </p>
              </div>
              <div class="session-report-actions">
                ${missedQuestions.length > 0 ? `<button type="button" class="btn btn-primary btn-sm" id="qs-retry-wrong">Refazer só Erradas (${missedQuestions.length})</button>` : ""}
                <button type="button" class="btn btn-ghost btn-sm" id="qs-copy-md">Copiar Relatório</button>
                <button type="button" class="btn btn-ghost btn-sm" id="qs-download-md">Baixar Relatório (.md)</button>
                <button type="button" class="btn btn-ghost btn-sm" id="qs-back">${escapeHtml(config.backLabel || "Voltar aos Filtros")}</button>
              </div>
            </div>
            <div class="small-txt muted" id="qs-report-status" aria-live="polite" style="margin:-8px 0 12px"></div>

            ${metaBanner}

            <div class="kpi-strip">
              <div class="kpi-card"><div class="kpi-val">${correctCount}/${questions.length}</div><div class="kpi-lbl">Acertos</div></div>
              <div class="kpi-card"><div class="kpi-val">${wrongAnsweredCount + blankCount}</div><div class="kpi-lbl">Erros (${wrongAnsweredCount}) · Branco (${blankCount})</div></div>
              <div class="kpi-card"><div class="kpi-val">${pct}%</div><div class="kpi-lbl">Aproveitamento</div></div>
              <div class="kpi-card"><div class="kpi-val">${formatDuration(finalElapsed)}</div><div class="kpi-lbl">Tempo Total</div></div>
              <div class="kpi-card"><div class="kpi-val">${avgSec}s/q</div><div class="kpi-lbl">Ritmo · ${paceLabel}</div></div>
            </div>

            <div class="session-report-grid">
              <div class="session-report-section">
                <h3>Desempenho por Especialidade</h3>
                <div class="session-area-list">
                  ${byArea
                    .map((a) => {
                      const cls = getStatusCls(a.pct);
                      return `
                        <div class="session-area-row">
                          <div class="session-area-top">
                            <strong style="color:var(--area-${escapeHtml(a.areaId)}, ${escapeHtml(a.color)})">${escapeHtml(a.name)}</strong>
                            <span><strong>${a.pct}%</strong> (${a.correct}/${a.total})</span>
                          </div>
                          <div class="target85-track" aria-label="${escapeHtml(a.name)}: ${a.pct}%">
                            <div class="target85-fill ${cls}" style="width:${Math.min(100, Math.max(4, a.pct))}%"></div>
                            <div class="target85-marker" style="left:85%"><span>85%</span></div>
                          </div>
                        </div>
                      `;
                    })
                    .join("")}
                </div>
              </div>

              <div class="session-report-section">
                <h3>O Que Revisar Agora (Plano de Ação)</h3>
                ${
                  weakTopics.length > 0
                    ? `<div class="session-weak-list">
                        ${weakTopics
                          .map((wt) => {
                            const priCls = wt.pct < 70 ? "badge-err" : "badge-warn";
                            const priLbl = wt.pct < 70 ? "Crítico (<70%)" : "Atenção (<85%)";
                            return `
                              <div class="session-weak-item ${wt.pct < 70 ? "is-crit" : "is-warn"}">
                                <div>
                                  <div class="session-weak-head">
                                    <strong>${escapeHtml(wt.areaName)}${wt.week ? ` · Semana ${wt.week}` : ""}</strong>
                                    <span class="badge ${priCls}">${priLbl} · ${wt.pct}% (${wt.correct}/${wt.total})</span>
                                  </div>
                                  ${wt.weekTitle ? `<div class="muted small-txt">${escapeHtml(wt.weekTitle)}</div>` : ""}
                                </div>
                                ${
                                  wt.week
                                    ? `<button type="button" class="btn btn-ghost btn-sm" data-open-resumo-area="${escapeHtml(wt.areaId)}" data-open-resumo-week="${wt.week}">Abrir Resumo</button>`
                                    : ""
                                }
                              </div>
                            `;
                          })
                          .join("")}
                      </div>`
                    : `<div class="callout info" style="margin:0">
                         <strong>Parabéns!</strong> Todos os tópicos e semanas avaliados nesta bateria ficaram em <strong>≥ 85%</strong>.
                         Recomendação: consolidar via Flashcards SRS ou ampliar desafio no Estudo Rápido.
                       </div>`
                }
              </div>
            </div>

            ${
              (qMeta.queuedSaturdayDelta > 0 || qMeta.queuedSundayCount > 0)
                ? `<div class="callout info" style="margin:14px 0 0">
                     <strong>Programação Automática de Revisão Atualizada:</strong>
                     ${qMeta.queuedSaturdayDelta > 0 ? `<div>• <strong>Sábado (${qMeta.queuedSaturdayDelta} questão(ões) semelhante(s)):</strong> questões semelhantes aos seus erros foram agendadas na <strong>Revisão Programada de Sábado</strong>.</div>` : ""}
                     ${qMeta.queuedSundayCount > 0 ? `<div>• <strong>Domingo (${qMeta.queuedSundayCount} questão(ões) pendente(s)):</strong> questões não respondidas deste treino foram movidas para a <strong>Revisão de Domingo</strong>.</div>` : ""}
                   </div>`
                : ""
            }

            ${
              byInstitution.length >= 2
                ? `<div class="session-report-section" style="margin-top:16px">
                     <h3>Desempenho por Banca / Fonte (${byInstitution.length})</h3>
                     <div class="session-banca-grid">
                       ${byInstitution
                         .map(
                           (b) => `
                             <div class="session-banca-chip">
                               <span class="session-banca-name">${escapeHtml(b.label)}</span>
                               <strong class="${b.pct >= 85 ? "text-ok" : (b.pct < 70 ? "text-err" : "")}">${b.pct}% (${b.correct}/${b.total})</strong>
                             </div>
                           `
                         )
                         .join("")}
                     </div>
                   </div>`
                : ""
            }

            <div class="review-filter-bar" role="group" aria-label="Filtrar revisão comentada">
              <strong>Revisão Comentada</strong>
              <div class="review-filter-pills">
                <button type="button" class="read-ctrl-btn ${reviewFilter === "all" ? "is-active" : ""}" data-review-filter="all">Todas (${questions.length})</button>
                <button type="button" class="read-ctrl-btn ${reviewFilter === "wrong" ? "is-active" : ""}" data-review-filter="wrong">Somente Erradas (${missedQuestions.length})</button>
                <button type="button" class="read-ctrl-btn ${reviewFilter === "ok" ? "is-active" : ""}" data-review-filter="ok">Somente Certas (${correctCount})</button>
              </div>
            </div>

            <div class="review-list">
              ${
                filteredReview.length === 0
                  ? `<div class="empty-state muted panel">Nenhuma questão nesta categoria de filtro.</div>`
                  : filteredReview
                      .map(({ q, i }) => {
                        const chosen = answers[q.id];
                        const isOk = chosen === q.answerIndex;
                        return `
                          <div class="review-item ${isOk ? "is-ok" : "is-wrong"}">
                            <div class="review-head">
                              <strong>Questão ${i + 1}</strong>
                              <span class="badge">${escapeHtml(q.institution ? `${q.institution} ${q.year}` : (q.source || `Semana ${q.week}`))}</span>
                              <span class="badge ${isOk ? "badge-ok" : "badge-err"}">${isOk ? "Acertou" : (chosen === undefined ? "Em branco" : "Errou")}</span>
                            </div>
                            <p class="review-stem">${escapeHtml(q.stem)}</p>
                            <p class="muted">
                              Sua resposta: <strong>${chosen !== undefined ? letters[chosen] : "Em branco"}</strong> •
                              Gabarito: <strong>${letters[q.answerIndex]}</strong> (${escapeHtml(q.options[q.answerIndex])})
                            </p>
                            <div class="explanation-box">
                              <strong>Comentário:</strong>
                              ${formatExplanationHtml(q.explanation)}
                              ${q.guidelineNote ? `<div class="muted" style="margin-top:8px"><em>Validação Diretriz Atual:</em> ${escapeHtml(q.guidelineNote)}</div>` : ""}
                            </div>
                          </div>
                        `;
                      })
                      .join("")
              }
            </div>
          </div>
        `;

        on(container.querySelector("#qs-back"), "click", () => {
          if (config.onExit) config.onExit();
        });
        on(container.querySelector("#qs-retry-wrong"), "click", () => {
          runQuestionSession(
            container,
            shuffle(missedQuestions),
            Object.assign({}, config, {
              title: `Revisão de Erros — ${config.title}`,
              modeLabel: "Refazer Erradas",
              immediateFeedback: true,
            })
          );
        });
        on(container.querySelector("#qs-copy-md"), "click", () => {
          const mdText = buildSessionReportMarkdown(summaryObj);
          const statusEl = container.querySelector("#qs-report-status");
          if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
            navigator.clipboard.writeText(mdText).then(() => {
              if (statusEl) statusEl.textContent = "✓ Relatório copiado para a área de transferência (Markdown).";
            }).catch(() => {
              if (statusEl) statusEl.textContent = "Não foi possível copiar automaticamente — use 'Baixar Relatório (.md)'.";
            });
          } else if (statusEl) {
            statusEl.textContent = "Use o botão 'Baixar Relatório (.md)' para salvar o arquivo completo.";
          }
        });
        on(container.querySelector("#qs-download-md"), "click", () => {
          const mdText = buildSessionReportMarkdown(summaryObj);
          const statusEl = container.querySelector("#qs-report-status");
          try {
            if (typeof Blob !== "undefined" && typeof URL !== "undefined" && typeof URL.createObjectURL === "function") {
              const blob = new Blob([mdText], { type: "text/markdown;charset=utf-8" });
              const href = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = href;
              a.download = `relatorio-bateria-${new Date().toISOString().slice(0, 10)}.md`;
              if (document.body && typeof document.body.appendChild === "function") document.body.appendChild(a);
              if (typeof a.click === "function") a.click();
              if (a.parentNode && typeof a.parentNode.removeChild === "function") a.parentNode.removeChild(a);
              setTimeout(() => {
                try { URL.revokeObjectURL(href); } catch (_e) {}
              }, 800);
              if (statusEl) statusEl.textContent = "✓ Download do arquivo .md iniciado.";
            }
          } catch (_err) {
            if (statusEl) statusEl.textContent = "Não foi possível gerar download neste ambiente.";
          }
        });
        container.querySelectorAll("[data-open-resumo-area]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const areaId = btn.dataset.openResumoArea;
            const wk = Number(btn.dataset.openResumoWeek || 1);
            if (global.StudyEngine && typeof global.StudyEngine.openResumos === "function") {
              global.StudyEngine.openResumos(wk, "d1", areaId);
            }
          });
        });
        container.querySelectorAll("[data-review-filter]").forEach((btn) => {
          btn.addEventListener("click", () => {
            reviewFilter = btn.dataset.reviewFilter || "all";
            drawSummary();
          });
        });
      }

      drawSummary();
    }

    function renderQuestion() {
      if (finished) return;
      const q = questions[idx];
      const chosen = answers[q.id];
      const showFeedback = config.immediateFeedback && chosen !== undefined;
      const letters = ["A", "B", "C", "D", "E"];
      const areaObj = global.StudyRoadmap.getArea(q.areaId);

      container.innerHTML = `
        <div class="panel">
          <div class="panel-header">
            <div>
              <h2>${escapeHtml(config.title)}</h2>
              <div class="fc-meta" style="margin-top:6px">
                <span class="badge" style="background:${areaObj ? areaObj.color : "#7ab8b2"}20;color:${areaObj ? "var(--area-" + areaObj.id + ", " + areaObj.color + ")" : "var(--primary)"};border:1px solid ${areaObj ? areaObj.color : "#7ab8b2"}38">
                  ${escapeHtml(areaObj ? areaObj.name : q.areaId)} • Semana ${q.week || "-"}
                </span>
                ${
                  q.institution
                    ? `<span class="badge">${escapeHtml(q.institution)} • ${q.year} (${escapeHtml(q.examType || "Residência")})</span>`
                    : `<span class="badge">${escapeHtml(q.source || "Quiz Didático")}</span>`
                }
                ${q.guidelineNote ? `<span class="badge badge-ok" title="${escapeHtml(q.guidelineNote)}">✓ Validada Diretriz Atual</span>` : ""}
              </div>
            </div>
            <div class="session-controls">
              <span class="timer-pill" id="qs-timer">${formatDuration(Math.round((Date.now() - startMs) / 1000))}</span>
              <button type="button" class="btn btn-ghost" id="qs-exit">Sair</button>
              <button type="button" class="btn btn-primary" id="qs-finish">Finalizar (${Object.keys(answers).length}/${questions.length})</button>
            </div>
          </div>

          <div class="q-progress-dots ${questions.length > 25 ? "is-compact" : ""}">
            ${questions
              .map((item, i) => {
                let cls = "q-dot";
                if (i === idx) cls += " is-current";
                if (answers[item.id] !== undefined) {
                  if (config.immediateFeedback) {
                    cls += answers[item.id] === item.answerIndex ? " is-ok" : " is-err";
                  } else {
                    cls += " is-answered";
                  }
                }
                return `<button type="button" class="${cls}" data-jump="${i}" aria-label="Questão ${i + 1}">${i + 1}</button>`;
              })
              .join("")}
          </div>

          <div class="q-stem">${escapeHtml(q.stem).replace(/\n/g, "<br>")}</div>

          ${
            q.image
              ? `<div class="q-image"><img src="${escapeHtml(q.image)}" alt="Imagem da questão" loading="lazy" decoding="async" /></div>`
              : ""
          }

          <div class="q-options">
            ${q.options
              .map((opt, optIdx) => {
                let optCls = "q-option";
                if (chosen === optIdx) optCls += " is-selected";
                if (showFeedback) {
                  if (optIdx === q.answerIndex) optCls += " is-correct";
                  else if (chosen === optIdx) optCls += " is-wrong";
                }
                return `
                  <button type="button" class="${optCls}" data-opt="${optIdx}" ${showFeedback ? "disabled" : ""}>
                    <span class="opt-letter">${letters[optIdx]}</span>
                    <span class="opt-text">${escapeHtml(opt)}</span>
                  </button>
                `;
              })
              .join("")}
          </div>

          ${
            showFeedback
              ? `<div class="explanation-box">
                   <strong>${chosen === q.answerIndex ? "✓ Resposta Correta!" : `✕ Resposta incorreta. Gabarito: ${letters[q.answerIndex]}`}</strong>
                   <p>${escapeHtml(q.explanation)}</p>
                   ${q.guidelineNote ? `<p class="muted"><strong>Atualização/Diretriz:</strong> ${escapeHtml(q.guidelineNote)}</p>` : ""}
                 </div>`
              : ""
          }

          <div class="fc-actions" style="margin-top:20px">
            <button type="button" class="btn btn-ghost" id="q-prev" ${idx === 0 ? "disabled" : ""}>← Anterior</button>
            <span class="muted">Questão ${idx + 1} de ${questions.length}</span>
            ${
              idx < questions.length - 1
                ? `<button type="button" class="btn btn-primary" id="q-next">Próxima →</button>`
                : `<button type="button" class="btn btn-ok" id="q-submit">Concluir e Ver Resultado</button>`
            }
          </div>
        </div>
      `;

      container.querySelectorAll("[data-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          answers[q.id] = Number(btn.dataset.opt);
          renderQuestion();
        });
      });

      container.querySelectorAll("[data-jump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          idx = Number(btn.dataset.jump);
          renderQuestion();
        });
      });

      on(container.querySelector("#q-prev"), "click", () => {
        if (idx > 0) {
          idx--;
          renderQuestion();
        }
      });
      on(container.querySelector("#q-next"), "click", () => {
        if (idx < questions.length - 1) {
          idx++;
          renderQuestion();
        }
      });
      on(container.querySelector("#q-submit"), "click", finishSession);
      on(container.querySelector("#qs-finish"), "click", finishSession);
      on(container.querySelector("#qs-exit"), "click", () => {
        stopTimer();
        queueUnansweredToSunday();
        if (config.onExit) config.onExit();
      });

      var curDot = container.querySelector(".q-dot.is-current");
      if (curDot && typeof curDot.scrollIntoView === "function") {
        try {
          curDot.scrollIntoView({ inline: "center", block: "nearest" });
        } catch (_e) {}
      }
    }

    timerHandle = setInterval(() => {
      const el = container.querySelector("#qs-timer");
      if (el) el.textContent = formatDuration(Math.round((Date.now() - startMs) / 1000));
    }, 1000);

    renderQuestion();
  }

  /* ======================= QUIZZES & SIMULADOS HUB ======================= */
  function renderQuizzesView(container, initialArea = "", initialWeek = "") {
    cleanupActiveSession();
    const areas = global.StudyRoadmap.getAreas();
    let selArea = initialArea;
    let selWeek = initialWeek;

    function drawHub() {
      const pool = global.StudyRoadmap.getQuizQuestions(selArea || null, selWeek || null);
      container.innerHTML = `
        <div class="panel">
          <div class="panel-header">
            <div>
              <h2>Quizzes Rápidos por Semana &amp; Tema</h2>
              <p class="muted">Feedback imediato com justificativa baseada nas diretrizes atualizadas.</p>
            </div>
          </div>
          <div class="filter-row" style="margin-bottom:18px">
            <select id="qz-area" class="input">
              <option value="">Todas as Áreas</option>
              ${areas.map((a) => `<option value="${a.id}" ${selArea === a.id ? "selected" : ""}>${escapeHtml(a.name)}</option>`).join("")}
            </select>
            <select id="qz-week" class="input">
              <option value="">Todas as Semanas</option>
              ${[1, 2, 3, 4].map((w) => `<option value="${w}" ${String(selWeek) === String(w) ? "selected" : ""}>Semana ${w}</option>`).join("")}
            </select>
            <button type="button" class="btn btn-primary" id="qz-start" ${pool.length === 0 ? "disabled" : ""}>
              Iniciar Quiz (${pool.length} questões)
            </button>
          </div>
          ${(function () {
            const sf = global.StudyFormatters;
            if (!sf || typeof sf.buildHorizontalBarChartSvg !== "function") return "";
            const qItems = areas.map((a) => {
              const cnt = global.StudyRoadmap.getQuizQuestions(a.id, selWeek || null).length;
              return { label: a.name, value: cnt, valueLabel: cnt + " Q", color: a.color || "var(--primary)" };
            });
            return `<div style="margin-bottom:16px">${sf.buildHorizontalBarChartSvg({
              title: "Banco de Quizzes Disponíveis por Especialidade" + (selWeek ? " (Semana " + selWeek + ")" : " (Total)"),
              svgClass: "qz-bank-svg",
              ariaLabel: "Quantidade de questões de quiz por especialidade",
              items: qItems,
              labelWidth: 126,
              valueWidth: 58,
              heightPerRow: 26,
            })}</div>`;
          })()}
          <div class="grid-4">
            ${areas
              .map((a) => {
                const count = global.StudyRoadmap.getQuizQuestions(a.id, null).length;
                return `
                  <div class="mini-card">
                    <div class="mini-card-title" style="color:var(--area-${a.id}, ${a.color})">${escapeHtml(a.name)}</div>
                    <div class="muted">${count} questões temáticas</div>
                    <button type="button" class="btn btn-ghost btn-sm" data-quick-area="${a.id}" style="margin-top:10px">Treinar ${escapeHtml(a.shortName || a.name)}</button>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `;

      on(container.querySelector("#qz-area"), "change", (e) => {
        selArea = e.target.value;
        drawHub();
      });
      on(container.querySelector("#qz-week"), "change", (e) => {
        selWeek = e.target.value;
        drawHub();
      });
      on(container.querySelector("#qz-start"), "click", () => {
        runQuestionSession(container, shuffle(pool), {
          title: `Quiz Temático${selArea ? ` — ${selArea.toUpperCase()}` : ""}${selWeek ? ` (Semana ${selWeek})` : ""}`,
          modeLabel: "Quiz Semanal",
          kind: "quiz",
          week: selWeek ? Number(selWeek) : null,
          areaLabel: selArea || "geral",
          immediateFeedback: true,
          onExit: drawHub,
        });
      });
      container.querySelectorAll("[data-quick-area]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const areaPool = global.StudyRoadmap.getQuizQuestions(btn.dataset.quickArea, null);
          runQuestionSession(container, shuffle(areaPool), {
            title: `Quiz — ${btn.dataset.quickArea.toUpperCase()}`,
            modeLabel: "Quiz Área",
            kind: "quiz",
            week: null,
            areaLabel: btn.dataset.quickArea,
            immediateFeedback: true,
            onExit: drawHub,
          });
        });
      });
    }

    drawHub();
  }

  function renderSimuladosView(container) {
    cleanupActiveSession();
    const allExams = global.StudyRoadmap.getExamQuestions();
    const discarded = global.StudyRoadmap.getDiscardedLog();
    const areas = global.StudyRoadmap.getAreas();
    const institutions = Array.from(new Set(allExams.map((q) => q.institution))).sort();
    const years = Array.from(new Set(allExams.map((q) => q.year))).sort((a, b) => b - a);

    let areaFilter = "";
    let weekFilter = "";
    let instFilter = "";
    let yearFilter = "";
    let limitCount = "20";
    let mode = "estudo"; // "estudo" (feedback imediato) | "prova" (gabarito no final)
    let onlyWrong = false;
    let showAudit = false;

    function getFiltered() {
      const wrongMap = global.StudyState.get().wrongQuestionIds || {};
      return allExams.filter((q) => {
        if (areaFilter && q.areaId !== areaFilter) return false;
        if (weekFilter && String(q.week) !== String(weekFilter)) return false;
        if (instFilter && q.institution !== instFilter) return false;
        if (yearFilter && String(q.year) !== String(yearFilter)) return false;
        if (onlyWrong && !wrongMap[q.id]) return false;
        return true;
      });
    }

    function drawHub() {
      const filtered = getFiltered();
      const history = global.StudyState.get().quizHistory || [];
      const wrongMap = global.StudyState.get().wrongQuestionIds || {};
      const wrongExamCount = allExams.filter((q) => !!wrongMap[q.id]).length;

      container.innerHTML = `
        <div class="panel">
          <div class="panel-header">
            <div>
              <h2>Simulados de Residência Médica (2020–2026)</h2>
              <p class="muted">
                Banco curado de instituições públicas, privadas e concursos nacionais (INEP Revalida, ENARE, SUS-SP, PSU-MG, USP, UNICAMP, UNIFESP, UFRJ).
                Questões anuladas ou desatualizadas por novas diretrizes (SBD, SBC, SBPT, KDIGO, MS) foram descartadas.
              </p>
            </div>
            <button type="button" class="btn btn-ghost" id="sim-toggle-audit">
              ${showAudit ? "Ocultar Auditoria" : `Auditoria de Exclusões (${discarded.length})`}
            </button>
          </div>

          ${
            showAudit
              ? `<div class="audit-box">
                   <h3>Log de Questões Descartadas (Anuladas ou Mudança de Diretriz)</h3>
                   <p class="muted">Transparência metodológica: nenhuma questão abaixo entra nos simulados ativos.</p>
                   ${(function () {
                     const sf = global.StudyFormatters;
                     if (!sf || typeof sf.buildDonutChartSvg !== "function" || !discarded.length) return "";
                     const byA = {};
                     const byR = {};
                     discarded.forEach((d) => {
                       const ak = String(d.areaId || "geral");
                       byA[ak] = (byA[ak] || 0) + 1;
                       const rk = String(d.reason || "Outro");
                       byR[rk] = (byR[rk] || 0) + 1;
                     });
                     const aCols = { cardiologia: "#e06c75", pneumologia: "#61afef", endocrinologia: "#e5c07b", nefrologia: "#56b6c2" };
                     return `<div class="res-chart-grid-2" style="margin:12px 0 14px">
                       ${sf.buildDonutChartSvg({
                         title: "Exclusões por Especialidade",
                         svgClass: "sim-audit-area-svg",
                         ariaLabel: "Questões descartadas por especialidade",
                         segments: Object.keys(byA).map((k) => ({ label: k, value: byA[k], color: aCols[k] || "var(--primary)" })),
                         centerLabel: String(discarded.length),
                         centerSub: "excl.",
                       })}
                       ${sf.buildHorizontalBarChartSvg({
                         title: "Exclusões por Motivo",
                         svgClass: "sim-audit-reason-svg",
                         ariaLabel: "Motivos de exclusão de questões",
                         items: Object.keys(byR).map((k) => ({ label: k, value: byR[k], valueLabel: String(byR[k]), color: "var(--err)" })).sort((x, y) => y.value - x.value),
                         labelWidth: 160,
                         valueWidth: 42,
                         heightPerRow: 26,
                       })}
                     </div>`;
                   })()}
                   <div class="table-wrap">
                     <table class="data-table">
                       <thead>
                         <tr><th>Banca / Ano</th><th>Área</th><th>Motivo da Exclusão</th><th>Referência Atualizada</th></tr>
                       </thead>
                       <tbody>
                         ${discarded
                           .map(
                             (d) => `
                           <tr>
                             <td><strong>${escapeHtml(d.institution)} ${d.year}</strong> (${escapeHtml(d.questionRef || "-")})</td>
                             <td>${escapeHtml(d.areaId)}</td>
                             <td><span class="badge badge-err">${escapeHtml(d.reason)}</span><br><small>${escapeHtml(d.detail)}</small></td>
                             <td><small>${escapeHtml(d.updatedGuideline)}</small></td>
                           </tr>`
                           )
                           .join("")}
                       </tbody>
                     </table>
                   </div>
                 </div>`
              : ""
          }

          <div class="sim-builder">
            <div class="filter-grid">
              <div>
                <label class="field-lbl">Especialidade</label>
                <select id="sim-area" class="input">
                  <option value="">Todas (Nefro + Endo + Cardio + Pneumo)</option>
                  ${areas.map((a) => `<option value="${a.id}" ${areaFilter === a.id ? "selected" : ""}>${escapeHtml(a.name)}</option>`).join("")}
                </select>
              </div>
              <div>
                <label class="field-lbl">Semana</label>
                <select id="sim-week" class="input">
                  <option value="">Todas (S1–S4)</option>
                  ${[1, 2, 3, 4].map((w) => `<option value="${w}" ${String(weekFilter) === String(w) ? "selected" : ""}>Semana ${w}</option>`).join("")}
                </select>
              </div>
              <div>
                <label class="field-lbl">Banca / Instituição</label>
                <select id="sim-inst" class="input">
                  <option value="">Todas as Bancas</option>
                  ${institutions.map((inst) => `<option value="${escapeHtml(inst)}" ${instFilter === inst ? "selected" : ""}>${escapeHtml(inst)}</option>`).join("")}
                </select>
              </div>
              <div>
                <label class="field-lbl">Ano da Prova (≥ 2020)</label>
                <select id="sim-year" class="input">
                  <option value="">Todos (2020–2026)</option>
                  ${years.map((y) => `<option value="${y}" ${String(yearFilter) === String(y) ? "selected" : ""}>${y}</option>`).join("")}
                </select>
              </div>
              <div>
                <label class="field-lbl">Quantidade</label>
                <select id="sim-limit" class="input">
                  <option value="10" ${limitCount === "10" ? "selected" : ""}>10 questões</option>
                  <option value="20" ${limitCount === "20" ? "selected" : ""}>20 questões</option>
                  <option value="40" ${limitCount === "40" ? "selected" : ""}>40 questões</option>
                  <option value="60" ${limitCount === "60" ? "selected" : ""}>60 questões</option>
                  <option value="100" ${limitCount === "100" ? "selected" : ""}>100 questões</option>
                  <option value="120" ${limitCount === "120" ? "selected" : ""}>120 questões (Simulado Domingo)</option>
                  <option value="all" ${limitCount === "all" ? "selected" : ""}>Todas (${filtered.length})</option>
                </select>
              </div>
              <div>
                <label class="field-lbl">Modo de Simulado</label>
                <select id="sim-mode" class="input">
                  <option value="estudo" ${mode === "estudo" ? "selected" : ""}>Modo Estudo (Comentário imediato)</option>
                  <option value="prova" ${mode === "prova" ? "selected" : ""}>Modo Prova (Gabarito só no final)</option>
                </select>
              </div>
            </div>

            <div class="sim-actions">
              <label class="toggle-chip">
                <input type="checkbox" id="sim-wrong" ${onlyWrong ? "checked" : ""} />
                <span>Somente Caderno de Erros (${wrongExamCount})</span>
              </label>
              <button type="button" class="btn btn-primary" id="sim-start" ${filtered.length === 0 ? "disabled" : ""}>
                Iniciar Simulado (${limitCount === "all" ? filtered.length : Math.min(Number(limitCount), filtered.length)} questões)
              </button>
            </div>
          </div>

          ${(function () {
            const sf = global.StudyFormatters;
            if (!sf || typeof sf.buildHorizontalBarChartSvg !== "function" || !filtered.length) return "";
            const yrMap = {};
            const instMap = {};
            filtered.forEach((q) => {
              const yk = String(q.year || "N/D");
              yrMap[yk] = (yrMap[yk] || 0) + 1;
              const ik = String(q.institution || "Outras");
              instMap[ik] = (instMap[ik] || 0) + 1;
            });
            const yrItems = Object.keys(yrMap).sort().map((y) => ({ label: y, value: yrMap[y], valueLabel: yrMap[y] + " Q", color: "var(--primary)" }));
            const instItems = Object.keys(instMap).map((k) => ({ label: k, value: instMap[k], valueLabel: instMap[k] + " Q", color: "var(--ok)" })).sort((a, b) => b.value - a.value).slice(0, 10);
            return `<div class="res-chart-grid-2" style="margin-top:18px">
              ${sf.buildHorizontalBarChartSvg({
                title: "Distribuição do Filtro Atual por Ano (" + filtered.length + " Q)",
                svgClass: "sim-bank-year-svg",
                ariaLabel: "Distribuição de questões filtradas por ano de prova",
                items: yrItems,
                labelWidth: 66,
                valueWidth: 54,
                heightPerRow: 24,
              })}
              ${sf.buildHorizontalBarChartSvg({
                title: "Top 10 Bancas / Instituições no Filtro",
                svgClass: "sim-bank-inst-svg",
                ariaLabel: "Top 10 instituições no banco filtrado de simulados",
                items: instItems,
                labelWidth: 138,
                valueWidth: 54,
                heightPerRow: 24,
              })}
            </div>`;
          })()}

          ${
            history.length
              ? `<div style="margin-top:24px">
                   <h3>Histórico Recente de Desempenho</h3>
                   ${(function () {
                     const recent = history.slice(0, 10).reverse();
                     const W = 680, H = 190, padL = 42, padR = 24, padT = 18, padB = 34;
                     const plotW = W - padL - padR;
                     const plotH = H - padT - padB;
                     const n = recent.length;
                     const xAt = (idx) => (n === 1 ? padL + plotW / 2 : padL + (idx / (n - 1)) * plotW);
                     const yAt = (pct) => padT + (1 - Math.max(0, Math.min(100, pct)) / 100) * plotH;
                     const y85 = yAt(85).toFixed(1);
                     const pts = recent.map((h, idx) => {
                       const pct = Math.round((h.score / Math.max(1, h.total)) * 100);
                       return { x: xAt(idx), y: yAt(pct), pct, lbl: new Date(h.date).toLocaleDateString("pt-BR").slice(0, 5) };
                     });
                     const poly = pts.length > 1 ? `<polyline fill="none" stroke="var(--primary)" stroke-width="2.5" points="${pts.map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1)).join(" ")}"></polyline>` : "";
                     const bars = pts.map((p) => `<rect x="${(p.x - 10).toFixed(1)}" y="${p.y.toFixed(1)}" width="20" height="${Math.max(2, padT + plotH - p.y).toFixed(1)}" rx="3" style="fill:${p.pct >= 85 ? "var(--ok)" : "var(--primary)"};opacity:0.28"></rect>`).join("");
                     const dots = pts.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" style="fill:${p.pct >= 85 ? "var(--ok)" : "var(--primary)"}"><title>${escapeHtml(p.lbl)}: ${p.pct}%</title></circle><text class="res-svg-val-lbl" x="${p.x.toFixed(1)}" y="${Math.max(11, p.y - 8).toFixed(1)}" text-anchor="middle">${p.pct}%</text><text class="res-svg-sub-lbl" x="${p.x.toFixed(1)}" y="${H - 12}" text-anchor="middle">${escapeHtml(p.lbl)}</text>`).join("");
                     return `<div class="res-nat-chart-wrap" style="margin-bottom:12px">
                       <svg class="sim-history-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolução percentual das sessões recentes de simulado">
                         <line class="res-svg-grid" x1="${padL}" y1="${padT}" x2="${W - padR}" y2="${padT}"></line>
                         <line class="res-svg-grid" x1="${padL}" y1="${padT + plotH / 2}" x2="${W - padR}" y2="${padT + plotH / 2}"></line>
                         <line class="res-svg-grid" x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}"></line>
                         <text class="res-svg-axis-lbl" x="${padL - 6}" y="${padT + 4}" text-anchor="end">100%</text>
                         <text class="res-svg-axis-lbl" x="${padL - 6}" y="${padT + plotH / 2 + 4}" text-anchor="end">50%</text>
                         <text class="res-svg-axis-lbl" x="${padL - 6}" y="${padT + plotH + 4}" text-anchor="end">0%</text>
                         <line x1="${padL}" y1="${y85}" x2="${W - padR}" y2="${y85}" stroke="var(--err)" stroke-width="1.5" stroke-dasharray="4 3"></line>
                         <text x="${W - padR}" y="${Number(y85) - 4}" text-anchor="end" style="fill:var(--err);font-size:10px;font-weight:700">Meta 85%</text>
                         ${bars}${poly}${dots}
                       </svg>
                     </div>`;
                   })()}
                   <div class="table-wrap">
                     <table class="data-table">
                       <thead><tr><th>Data</th><th>Modo</th><th>Filtro</th><th>Acertos</th><th>%</th><th>Tempo</th></tr></thead>
                       <tbody>
                         ${history
                           .slice(0, 8)
                           .map(
                             (h) => `<tr>
                               <td>${new Date(h.date).toLocaleDateString("pt-BR")}</td>
                               <td>${escapeHtml(h.mode)}</td>
                               <td>${escapeHtml(h.areaId)}</td>
                               <td>${h.score}/${h.total}</td>
                               <td><strong>${Math.round((h.score / Math.max(1, h.total)) * 100)}%</strong></td>
                               <td>${formatDuration(h.durationSec || 0)}</td>
                             </tr>`
                           )
                           .join("")}
                       </tbody>
                     </table>
                   </div>
                 </div>`
              : ""
          }
        </div>
      `;

      on(container.querySelector("#sim-toggle-audit"), "click", () => {
        showAudit = !showAudit;
        drawHub();
      });
      on(container.querySelector("#sim-area"), "change", (e) => {
        areaFilter = e.target.value;
        drawHub();
      });
      on(container.querySelector("#sim-week"), "change", (e) => {
        weekFilter = e.target.value;
        drawHub();
      });
      on(container.querySelector("#sim-inst"), "change", (e) => {
        instFilter = e.target.value;
        drawHub();
      });
      on(container.querySelector("#sim-year"), "change", (e) => {
        yearFilter = e.target.value;
        drawHub();
      });
      on(container.querySelector("#sim-limit"), "change", (e) => {
        limitCount = e.target.value;
        drawHub();
      });
      on(container.querySelector("#sim-mode"), "change", (e) => {
        mode = e.target.value;
      });
      on(container.querySelector("#sim-wrong"), "change", (e) => {
        onlyWrong = e.target.checked;
        drawHub();
      });
      on(container.querySelector("#sim-start"), "click", () => {
        let pool = shuffle(filtered);
        if (limitCount !== "all") pool = pool.slice(0, Number(limitCount));
        runQuestionSession(container, pool, {
          title: `Simulado de Residência${instFilter ? ` — ${instFilter}` : ""}`,
          modeLabel: mode === "prova" ? "Simulado Prova" : "Simulado Estudo",
          kind: "simulado",
          week: weekFilter ? Number(weekFilter) : null,
          areaLabel: areaFilter || "4 áreas",
          immediateFeedback: mode === "estudo",
          onExit: drawHub,
        });
      });
    }

    drawHub();
  }

  function launchDaily10Quiz(container, areaId, weekNum, onExit, backLabel) {
    let pool = shuffle(global.StudyRoadmap.getQuizQuestions(areaId, weekNum));
    if (pool.length < 10) {
      const seen = new Set(pool.map((q) => q.id));
      const areaExtras = shuffle(global.StudyRoadmap.getQuizQuestions(areaId, null)).filter((q) => !seen.has(q.id));
      pool = [...pool, ...areaExtras];
    }
    const selected = pool.slice(0, 10);
    const areaObj = global.StudyRoadmap.getArea(areaId);
    runQuestionSession(container, selected, {
      title: `Revisão Diária (10 Questões) — ${areaObj ? areaObj.name : areaId} • Semana ${weekNum}`,
      modeLabel: "Revisão 10Q Diária",
      kind: "daily10",
      week: Number(weekNum),
      areaLabel: areaId,
      backLabel: backLabel || "Voltar",
      immediateFeedback: true,
      onExit,
    });
  }

  function launchWrongQuestionsSession(container, areaId, weekNum, onExit, backLabel) {
    const wrongMap = (global.StudyState.get && global.StudyState.get().wrongQuestionIds) || {};
    const combined = [
      ...global.StudyRoadmap.getQuizQuestions(areaId || null, weekNum || null),
      ...global.StudyRoadmap.getExamQuestions(),
    ];
    const seen = new Set();
    const pool = combined.filter((q) => {
      if (!q || !wrongMap[q.id] || seen.has(q.id)) return false;
      if (areaId && q.areaId !== areaId) return false;
      if (weekNum && Number(q.week) !== Number(weekNum)) return false;
      seen.add(q.id);
      return true;
    });
    if (!pool.length) {
      if (onExit) onExit();
      return;
    }
    const areaObj = areaId ? global.StudyRoadmap.getArea(areaId) : null;
    runQuestionSession(container, shuffle(pool), {
      title: `Caderno de Erros${areaObj ? ` — ${areaObj.name}` : ""}${weekNum ? ` • Semana ${weekNum}` : ""}`,
      modeLabel: "Caderno de Erros",
      kind: "revisao_erros",
      week: weekNum ? Number(weekNum) : null,
      areaLabel: areaId || "4 áreas",
      backLabel: backLabel || "Voltar",
      immediateFeedback: true,
      onExit,
    });
  }

  function launchSunday120Simulado(container, onExit, backLabel) {
    const allExams = shuffle(global.StudyRoadmap.getExamQuestions());
    const selected = allExams.slice(0, 120);
    runQuestionSession(container, selected, {
      title: `Simulado de Domingo (${selected.length} Questões • Provas 2020+)`,
      modeLabel: "Simulado Domingo 120Q",
      kind: "simulado120",
      week: null,
      areaLabel: "4 áreas",
      backLabel: backLabel || "Voltar",
      immediateFeedback: false,
      onExit,
    });
  }

  function getUnifiedQuestionPool() {
    const combined = [
      ...global.StudyRoadmap.getQuizQuestions(),
      ...global.StudyRoadmap.getExamQuestions(),
    ];
    const seen = new Set();
    const out = [];
    combined.forEach((q) => {
      if (q && q.id && !seen.has(q.id)) {
        seen.add(q.id);
        out.push(q);
      }
    });
    return out;
  }

  function launchSaturdaySimilarSession(container, weekNum, onExit, backLabel) {
    if (!global.StudyState || typeof global.StudyState.getSaturdaySimilarQuestions !== "function") {
      if (onExit) onExit();
      return;
    }
    const items = global.StudyState.getSaturdaySimilarQuestions(weekNum || null);
    const ids = new Set(items.map((it) => it.id));
    const pool = getUnifiedQuestionPool().filter((q) => ids.has(q.id));
    if (!pool.length) {
      if (onExit) onExit();
      return;
    }
    runQuestionSession(container, shuffle(pool), {
      title: `Revisão Programada de Sábado · Questões Semelhantes${weekNum ? ` (Semana ${weekNum})` : ""}`,
      modeLabel: "Semelhantes de Sábado",
      kind: "saturday_similar",
      week: weekNum ? Number(weekNum) : null,
      areaLabel: "4 áreas",
      backLabel: backLabel || "Voltar",
      immediateFeedback: true,
      onExit,
    });
  }

  function launchSundayCarryoverQuestions(container, weekNum, onExit, backLabel) {
    if (!global.StudyState || typeof global.StudyState.getSundayCarryoverQuestions !== "function") {
      if (onExit) onExit();
      return;
    }
    const items = global.StudyState.getSundayCarryoverQuestions(weekNum || null);
    const ids = new Set(items.map((it) => it.id));
    const pool = getUnifiedQuestionPool().filter((q) => ids.has(q.id));
    if (!pool.length) {
      if (onExit) onExit();
      return;
    }
    runQuestionSession(container, shuffle(pool), {
      title: `Revisão de Domingo · Questões Pendentes do Estudo Rápido${weekNum ? ` (Semana ${weekNum})` : ""}`,
      modeLabel: "Pendências de Domingo",
      kind: "sunday_carryover",
      week: weekNum ? Number(weekNum) : null,
      areaLabel: "4 áreas",
      backLabel: backLabel || "Voltar",
      immediateFeedback: true,
      trackIncompleteToSunday: true,
      onExit,
    });
  }

  global.QuizEngine = {
    cleanupActiveSession,
    renderFlashcardsView,
    renderQuizzesView,
    renderSimuladosView,
    runQuestionSession,
    launchDaily10Quiz,
    launchWrongQuestionsSession,
    launchSunday120Simulado,
    launchSaturdaySimilarSession,
    launchSundayCarryoverQuestions,
  };
})(window);
