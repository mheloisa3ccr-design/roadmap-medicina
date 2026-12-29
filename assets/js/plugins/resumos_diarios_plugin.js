/**
 * resumos_diarios_plugin.js — Aba OCP "Resumos (Seg–Sáb)"
 * Fornece:
 *  - Segunda a Sexta (D1–D5): Resumo focado por dia de estudo nas 4 áreas
 *    (Cardiologia, Pneumologia, Endocrinologia, Nefrologia + extensões OCP),
 *    com checklist interativo de tarefas diárias e treino de 10 questões.
 *  - Sábado: Caderno completo consolidado da semana reunindo todos os tópicos,
 *    alertas clínicos, quadros comparativos, pérolas e habilidades práticas das 4 áreas.
 *
 * Compatível estritamente com ES2017 (Safari iOS 12+ / macOS WebKit).
 */
(function (global) {
  "use strict";

  var R = global.StudyRoadmap;
  if (!R || typeof R.registerTabPlugin !== "function") return;

  var CANONICAL_ORDER = ["cardiologia", "pneumologia", "endocrinologia", "nefrologia"];

  var DAYS = [
    { id: "d1", shortLabel: "Seg", fullLabel: "Segunda-feira", badge: "Dia 1" },
    { id: "d2", shortLabel: "Ter", fullLabel: "Terça-feira", badge: "Dia 2" },
    { id: "d3", shortLabel: "Qua", fullLabel: "Quarta-feira", badge: "Dia 3" },
    { id: "d4", shortLabel: "Qui", fullLabel: "Quinta-feira", badge: "Dia 4" },
    { id: "d5", shortLabel: "Sex", fullLabel: "Sexta-feira", badge: "Dia 5" },
    { id: "sab", shortLabel: "Sábado", fullLabel: "Sábado · Resumo Completo", badge: "4 Áreas" }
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
  var selectedDay = "d1";
  var selectedAreaFilter = "all";
  var selectedDepth = "completo";
  var readingFontSize = "md";   // sm | md | lg
  var readingSpacing = "amplo"; // normal | amplo
  var readingFontFamily = "sans"; // sans | serif
  var expandAllLayers = false;
  var satExpandAll = false;
  var visualPanelVisible = true;
  var visualPinnedTop = false;
  var visualFolded = false;
  var hideReadingBar = false;
  var acronymMode = "auto";      // auto | always | hidden
  var readingWidth = "confortavel"; // compacto | confortavel | amplo
  var layoutMode = "auto";       // auto | vertical | split | stacked
  var topicTabState = {};        // topicId -> base | procon | mec | conduta
  var areaVisTabState = {};      // areaId -> chart | map | compare | figs
  var collapsedAreas = {};       // areaId -> true
  var areaMobPane = {};          // areaId -> text | visual
  var PREF_KEY = "clinmed_resumos_ui_v1";

  function loadSavedUiState() {
    try {
      if (!global.localStorage) return;
      var raw = global.localStorage.getItem(PREF_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (parsed && parsed.w >= 1 && parsed.w <= 4) selectedWeek = parsed.w;
      if (parsed && DAYS.some(function (item) { return item.id === parsed.d; })) selectedDay = parsed.d;
      if (parsed && parsed.f) selectedAreaFilter = parsed.f;
      if (parsed && (parsed.dp === "completo" || parsed.dp === "rapido")) selectedDepth = parsed.dp;
      if (parsed && (parsed.fs === "sm" || parsed.fs === "md" || parsed.fs === "lg")) readingFontSize = parsed.fs;
      if (parsed && (parsed.sp === "normal" || parsed.sp === "amplo")) readingSpacing = parsed.sp;
      if (parsed && (parsed.ff === "sans" || parsed.ff === "serif")) readingFontFamily = parsed.ff;
      if (parsed && typeof parsed.el === "boolean") expandAllLayers = parsed.el;
      if (parsed && typeof parsed.vp === "boolean") visualPanelVisible = parsed.vp;
      if (parsed && typeof parsed.vpin === "boolean") visualPinnedTop = parsed.vpin;
      if (parsed && typeof parsed.vfold === "boolean") visualFolded = parsed.vfold;
      if (parsed && typeof parsed.hrb === "boolean") hideReadingBar = parsed.hrb;
      if (parsed && (parsed.ac === "auto" || parsed.ac === "always" || parsed.ac === "hidden")) acronymMode = parsed.ac;
      if (parsed && (parsed.wd === "compacto" || parsed.wd === "confortavel" || parsed.wd === "amplo")) readingWidth = parsed.wd;
      if (parsed && (parsed.lm === "auto" || parsed.lm === "vertical" || parsed.lm === "split" || parsed.lm === "stacked")) layoutMode = parsed.lm;
    } catch (e) {}
  }

  function saveUiState() {
    try {
      if (!global.localStorage) return;
      global.localStorage.setItem(PREF_KEY, JSON.stringify({
        w: selectedWeek,
        d: selectedDay,
        f: selectedAreaFilter,
        dp: selectedDepth,
        fs: readingFontSize,
        sp: readingSpacing,
        ff: readingFontFamily,
        el: expandAllLayers,
        vp: visualPanelVisible,
        vpin: visualPinnedTop,
        vfold: visualFolded,
        hrb: hideReadingBar,
        ac: acronymMode,
        wd: readingWidth,
        lm: layoutMode
      }));
    } catch (e) {}
  }

  loadSavedUiState();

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

  function renderReferencesDrawerHtml(refs) {
    if (!Array.isArray(refs) || !refs.length) return "";
    return (
      '<details class="resumo-table-details resumo-refs-drawer">' +
      "  <summary>Referências &amp; Bases Confiáveis (UpToDate · PubMed · DATASUS — " + refs.length + ")</summary>" +
      '  <div class="resumo-sat-subblock">' +
      '    <ul class="refs-list">' +
      refs.map(function (r) { return "<li>" + formatReferenceHtml(r) + "</li>"; }).join("") +
      "    </ul>" +
      "  </div>" +
      "</details>"
    );
  }

  function normalizeText(str) {
    if (global.StudyFormatters && typeof global.StudyFormatters.normalizeText === "function") {
      return global.StudyFormatters.normalizeText(str);
    }
    return String(str || "").toLowerCase();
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

  function matchTableForDay(week, dayEntry) {
    var tables = week && Array.isArray(week.tables) ? week.tables : [];
    if (!tables.length) return null;
    if (!dayEntry) return tables[0];
    var dayTokens = tokenize(dayEntry.focus || "");
    var best = tables[0];
    var bestScore = -1;
    for (var i = 0; i < tables.length; i++) {
      var tbl = tables[i];
      var headerStr = Array.isArray(tbl.headers) ? tbl.headers.join(" ") : "";
      var sc = scoreOverlap(dayTokens, (tbl.title || "") + " " + headerStr);
      if (sc > bestScore) {
        bestScore = sc;
        best = tbl;
      }
    }
    return best;
  }

  function renderTableHtml(tbl) {
    if (!tbl || !Array.isArray(tbl.headers) || !Array.isArray(tbl.rows)) return "";
    var headCells = tbl.headers.map(function (h) {
      return "<th>" + esc(h) + "</th>";
    }).join("");
    var bodyRows = tbl.rows.map(function (row) {
      var cells = row.map(function (c) {
        return "<td>" + esc(c) + "</td>";
      }).join("");
      return "<tr>" + cells + "</tr>";
    }).join("");

    return (
      '<div class="table-card">' +
      '  <div class="table-card-head">' + esc(tbl.title || "Quadro Comparativo") + "</div>" +
      '  <div class="table-wrap">' +
      '    <table class="data-table">' +
      "      <thead><tr>" + headCells + "</tr></thead>" +
      "      <tbody>" + bodyRows + "</tbody>" +
      "    </table>" +
      "  </div>" +
      "</div>"
    );
  }

  function formatDidacticHtml(str) {
    if (global.StudyFormatters && typeof global.StudyFormatters.formatDidacticHtml === "function") {
      return global.StudyFormatters.formatDidacticHtml(str);
    }
    return esc(str);
  }

  function formatParagraphsHtml(rawStr, pClass) {
    if (global.StudyFormatters && typeof global.StudyFormatters.formatParagraphsHtml === "function") {
      return global.StudyFormatters.formatParagraphsHtml(rawStr, pClass);
    }
    var clean = String(rawStr || "").trim();
    return clean ? ("<p" + (pClass ? ' class="' + esc(pClass) + '"' : "") + ">" + esc(clean) + "</p>") : "";
  }

  function renderClinicalCaseHtml(rawExample) {
    var txt = String(rawExample || "");
    var splitMatch = /\s+(?=(?:Raciocínio:|Conduta\b|Diagnóstico:|Prescrição\b|Qual\s+(?:é|deve|a\s+)|Após\s+excluir|Calculando\b))/.exec(txt);
    if (!splitMatch || splitMatch.index < 40 || txt.length - splitMatch.index < 30) {
      return (
        '<div class="didactic-case">' +
        '  <div class="case-block-label">Cenário Clínico</div>' +
        formatParagraphsHtml(txt, "case-vignette") +
        "</div>"
      );
    }
    var vignette = txt.slice(0, splitMatch.index).trim();
    var answer = txt.slice(splitMatch.index).trim();
    return (
      '<div class="didactic-case">' +
      '  <div class="case-block-label">Cenário Clínico</div>' +
      formatParagraphsHtml(vignette, "case-vignette") +
      '  <details class="case-reveal">' +
      '    <summary class="case-reveal-btn">Revelar Raciocínio &amp; Conduta</summary>' +
      '    <div class="case-answer">' +
      '      <div class="case-block-label is-answer">Raciocínio &amp; Conduta</div>' +
      formatParagraphsHtml(answer) +
      "    </div>" +
      "  </details>" +
      "</div>"
    );
  }

  function renderInlineFigureHtml(fig) {
    if (!fig || !fig.src) return "";
    return (
      '<figure class="resumo-inline-figure" tabindex="0" role="button" aria-label="' + esc((fig.title || "Figura Integrada") + " — clique ou pressione Enter para ampliar") + '" data-inline-fig-src="' + esc(fig.src) + '" data-inline-fig-title="' + esc(fig.title || "Figura Integrada") + '" data-inline-fig-caption="' + esc(fig.caption || "") + '" data-inline-fig-license="' + esc(fig.license || "Open Access") + '" title="Clique para ampliar">' +
      '  <div class="resumo-inline-fig-head">Figura Integrada · Clique para ampliar</div>' +
      '  <div class="resumo-inline-fig-frame"><img src="' + esc(fig.src) + '" alt="' + esc(fig.title || "Figura") + '" loading="lazy" decoding="async" /></div>' +
      "  <figcaption>" +
      "    <strong>" + esc(fig.title || "Figura Clínica") + "</strong>" +
      (fig.caption ? "<span>" + esc(fig.caption) + "</span>" : "") +
      (fig.license ? "<small>" + esc(fig.license) + "</small>" : "") +
      "  </figcaption>" +
      "</figure>"
    );
  }

  function renderExtractedExcerptsDrawerHtml(excerpts) {
    if (!Array.isArray(excerpts) || !excerpts.length) return "";
    var capped = excerpts.slice(0, 4);
    return (
      '<details class="didactic-drawer">' +
      "  <summary>Evidências Extraídas de Diretrizes (" + capped.length + " trechos · PDF / Site Oficial)</summary>" +
      '  <div class="didactic-drawer-body">' +
      '    <div class="resumo-excerpts-list">' +
      capped.map(function (ex) {
        return (
          '<div class="resumo-excerpt-card">' +
          '  <div class="resumo-excerpt-meta"><strong>' + esc(ex.sourceTitle || "Diretriz") + '</strong><span>' + esc(ex.section || "") + "</span></div>" +
          formatParagraphsHtml(ex.text || "") +
          "</div>"
        );
      }).join("") +
      "    </div>" +
      "  </div>" +
      "</details>"
    );
  }

  function renderDidacticGuideHtml(guide, fallbackImgs, seenFigSrcs) {
    if (!guide) return "";
    var figs = Array.isArray(guide.figures) && guide.figures.length
      ? guide.figures
      : (Array.isArray(fallbackImgs) && fallbackImgs.length ? [fallbackImgs[0]] : []);
    var figAfterConcept = [];
    var figAfterPhys = [];
    var figAfterReason = [];
    for (var fi = 0; fi < figs.length; fi++) {
      var fg = figs[fi];
      if (!fg || !fg.src) continue;
      if (seenFigSrcs) {
        if (seenFigSrcs[fg.src]) continue;
        seenFigSrcs[fg.src] = true;
      }
      if (fg.placement === "after_concept") figAfterConcept.push(fg);
      else if (fg.placement === "after_reasoning") figAfterReason.push(fg);
      else figAfterPhys.push(fg);
    }

    var stepsHtml = Array.isArray(guide.clinicalReasoning) && guide.clinicalReasoning.length
      ? '<div class="didactic-sec">' +
        '  <h5 class="didactic-sec-title">Como Diagnosticar e Tratar na Prática</h5>' +
        '  <div class="didactic-timeline">' +
        guide.clinicalReasoning.map(function (st, idx) {
          var m = /^Passo\s+(\d+)\s*(?:[—–-]\s*([^:]+)|\(([^)]+)\)):\s*([\s\S]+)$/.exec(st);
          var num = m ? m[1] : String(idx + 1);
          var title = m ? (m[2] || m[3] || "").trim() : ("Etapa " + (idx + 1));
          var body = m ? m[4].trim() : st;
          return (
            '<div class="didactic-step-item">' +
            '  <span class="didactic-step-num">' + esc(num) + "</span>" +
            '  <div class="didactic-step-content">' +
            '    <strong class="didactic-step-title">' + esc(title) + "</strong>" +
            formatParagraphsHtml(body) +
            "  </div>" +
            "</div>"
          );
        }).join("") +
        "  </div>" +
        "</div>"
      : "";

    var layerOpenAttr = expandAllLayers ? " open" : "";

    var semiologyDrawer = guide.semiology
      ? '<details class="didactic-layer-drawer"' + layerOpenAttr + ">" +
        '  <summary class="didactic-layer-summary"><span class="didactic-layer-kicker">Camada 4</span><span>Na Beira do Leito (Semiologia &amp; Exames)</span><span class="resumo-acc-chevron" aria-hidden="true">▾</span></summary>' +
        '  <div class="didactic-layer-body"><div class="didactic-sec">' + formatParagraphsHtml(guide.semiology) + "</div></div>" +
        "</details>"
      : "";

    var caseDrawer = guide.clinicalExample
      ? '<details class="didactic-layer-drawer"' + layerOpenAttr + ">" +
        '  <summary class="didactic-layer-summary"><span class="didactic-layer-kicker is-practice">Prática Ativa</span><span>Mini-Caso Clínico Guiado (Prática Ativa)</span><span class="resumo-acc-chevron" aria-hidden="true">▾</span></summary>' +
        '  <div class="didactic-layer-body">' + renderClinicalCaseHtml(guide.clinicalExample) + "</div>" +
        "</details>"
      : "";

    var glossaryDrawer = Array.isArray(guide.glossary) && guide.glossary.length
      ? '<details class="didactic-drawer">' +
        '  <summary>Glossário Rápido (' + guide.glossary.length + " termos)</summary>" +
        '  <div class="didactic-drawer-body">' +
        '    <div class="didactic-glossary">' +
        guide.glossary.map(function (g) {
          return (
            '<div class="didactic-glossary-item">' +
            "  <strong>" + esc(g.term) + ":</strong> " +
            "  <span>" + formatDidacticHtml(g.def) + "</span>" +
            "</div>"
          );
        }).join("") +
        "    </div>" +
        "  </div>" +
        "</details>"
      : "";

    var conceptSection = guide.concept
      ? '<div class="didactic-sec"><h5 class="didactic-sec-title">Entendendo do Zero</h5>' + formatParagraphsHtml(guide.concept) + "</div>"
      : "";
    var physContent = (guide.physiology
      ? '<div class="didactic-sec"><h5 class="didactic-sec-title">Fisiopatologia Passo a Passo</h5>' + formatParagraphsHtml(guide.physiology) + "</div>"
      : "") + figAfterPhys.map(renderInlineFigureHtml).join("");
    var physLayer = physContent
      ? '<details class="didactic-layer-drawer"' + layerOpenAttr + ">" +
        '  <summary class="didactic-layer-summary"><span class="didactic-layer-kicker">Camada 2</span><span>Fisiopatologia Passo a Passo</span><span class="resumo-acc-chevron" aria-hidden="true">▾</span></summary>' +
        '  <div class="didactic-layer-body">' + physContent + "</div>" +
        "</details>"
      : "";
    var reasonContent = stepsHtml + figAfterReason.map(renderInlineFigureHtml).join("");
    var reasonLayer = reasonContent
      ? '<details class="didactic-layer-drawer"' + layerOpenAttr + ">" +
        '  <summary class="didactic-layer-summary"><span class="didactic-layer-kicker">Camada 3</span><span>Raciocínio Clínico Passo a Passo</span><span class="resumo-acc-chevron" aria-hidden="true">▾</span></summary>' +
        '  <div class="didactic-layer-body">' + reasonContent + "</div>" +
        "</details>"
      : "";

    return (
      '<div class="didactic-guide">' +
      conceptSection +
      figAfterConcept.map(renderInlineFigureHtml).join("") +
      physLayer +
      reasonLayer +
      semiologyDrawer +
      caseDrawer +
      glossaryDrawer +
      (guide.sources
        ? '<div class="didactic-sources"><strong>Referências bibliográficas base:</strong> ' + esc(guide.sources) + "</div>"
        : "") +
      "</div>"
    );
  }

  function getVisualPack(areaId, weekNum) {
    if (global.StudyVisualEnrichment && typeof global.StudyVisualEnrichment.getWeekVisual === "function") {
      return global.StudyVisualEnrichment.getWeekVisual(areaId, weekNum);
    }
    return null;
  }

  function renderAcronymBoxHtml(rawText, isFirstInArea) {
    if (!global.StudyVisualEnrichment || typeof global.StudyVisualEnrichment.extractAcronyms !== "function") {
      return "";
    }
    var list = global.StudyVisualEnrichment.extractAcronyms(rawText, 12);
    if (!list || !list.length) return "";
    var startOpen = acronymMode === "always" ? true : (acronymMode === "hidden" ? false : !!isFirstInArea);
    var lbl = startOpen ? "Ocultar legendas" : "Mostrar legendas";
    var chips = list.map(function (item) {
      return '<span class="acronym-chip"><strong>' + esc(item.abbr) + ":</strong> " + esc(item.full) + "</span>";
    }).join("");
    return (
      '<div class="acronym-box">' +
      '  <div class="acronym-head">' +
      '    <span class="acronym-title">Legenda de Siglas do Tópico (' + list.length + ")</span>" +
      '    <button type="button" class="acronym-toggle-btn" data-acronym-toggle="1" aria-expanded="' + (startOpen ? "true" : "false") + '">' +
      '      <span data-acronym-lbl="1">' + lbl + "</span>" +
      "    </button>" +
      "  </div>" +
      '  <div class="acronym-grid"' + (startOpen ? "" : " hidden") + ">" + chips + "</div>" +
      "</div>"
    );
  }

  function renderProsConsCompactHtml(visPack) {
    if (!visPack || !Array.isArray(visPack.prosCons) || !visPack.prosCons.length) {
      return '<p class="muted small-txt">Consulte os pontos-chave abaixo para comparar riscos e benefícios das condutas desta semana.</p>';
    }
    return (
      '<div class="procon-compact-grid">' +
      visPack.prosCons.map(function (pc) {
        return (
          '<div class="procon-compact-card">' +
          '  <div class="procon-compact-title">' + esc(pc.title) + "</div>" +
          '  <div class="procon-pro"><strong>+ Prós:</strong> ' + esc(pc.pro) + "</div>" +
          '  <div class="procon-con"><strong>− Contras:</strong> ' + esc(pc.con) + "</div>" +
          "</div>"
        );
      }).join("") +
      "</div>"
    );
  }

  function renderMnemonicsHtml(visPack) {
    if (!visPack || !Array.isArray(visPack.mnemonics) || !visPack.mnemonics.length) return "";
    return visPack.mnemonics.map(function (m) {
      var itemsHtml = Array.isArray(m.items)
        ? '<div class="mnemonic-items">' +
          m.items.map(function (it) {
            return (
              '<div class="mnemonic-item">' +
              '  <span class="mnemonic-letter">' + esc(it.letter) + "</span>" +
              "  <span>" + esc(it.meaning) + "</span>" +
              "</div>"
            );
          }).join("") +
          "</div>"
        : "";
      var updHtml = m.updateNote
        ? '<div class="mnemonic-update"><strong>Nota de Atualização:</strong> ' + esc(m.updateNote) + "</div>"
        : "";
      return (
        '<div class="mnemonic-card">' +
        '  <div class="mnemonic-head">' +
        '    <span class="mnemonic-code">' + esc(m.code) + "</span>" +
        '    <strong style="font-size:0.9rem;color:var(--text)">' + esc(m.title) + "</strong>" +
        "  </div>" +
        (m.context ? '<p class="mnemonic-context">' + esc(m.context) + "</p>" : "") +
        itemsHtml +
        updHtml +
        "</div>"
      );
    }).join("");
  }

  function collectFiguresForTopics(topics, api, fallbackImgs) {
    var out = [];
    var seen = {};
    var i, j;
    for (i = 0; i < topics.length; i++) {
      var t = topics[i];
      if (!t || !api || typeof api.getTopicGuide !== "function") continue;
      var g = api.getTopicGuide(t.id);
      if (!g || !Array.isArray(g.figures)) continue;
      for (j = 0; j < g.figures.length; j++) {
        var f = g.figures[j];
        if (!f || !f.src || seen[f.src]) continue;
        seen[f.src] = true;
        out.push(f);
      }
    }
    if (!out.length && Array.isArray(fallbackImgs)) {
      for (i = 0; i < fallbackImgs.length; i++) {
        var fi = fallbackImgs[i];
        if (!fi || !fi.src || seen[fi.src]) continue;
        seen[fi.src] = true;
        out.push(fi);
      }
    }
    return out;
  }

  function renderStickyVisualPanelHtml(area, week, topics, matchedTable, visPack, api, panelKey) {
    var activeTab = areaVisTabState[panelKey] || "chart";
    var branches = topics.slice(0, 5).map(function (t) { return t && t.title ? t.title : "Tópico"; });
    var mapSvg = global.StudyVisualEnrichment && typeof global.StudyVisualEnrichment.buildConceptMapSvg === "function"
      ? global.StudyVisualEnrichment.buildConceptMapSvg(area.shortName || area.name, "Semana " + selectedWeek + " · " + (week.title || ""), branches)
      : "";
    var figs = collectFiguresForTopics(topics, api, week.images);
    var chartHtml = visPack && visPack.chartSvg
      ? '<div class="study-vis-svg-wrap">' + visPack.chartSvg + "</div>" +
        (visPack.chartCaption ? '<p class="study-vis-caption">' + esc(visPack.chartCaption) + "</p>" : "")
      : '<p class="muted small-txt">Gráfico vetorial da semana em preparação.</p>';
    var mapHtml = mapSvg
      ? '<div class="study-vis-svg-wrap">' + mapSvg + '</div><p class="study-vis-caption">Mapa mental dinâmico dos tópicos exibidos nesta tela.</p>'
      : '<p class="muted small-txt">Sem tópicos para mapear.</p>';
    var compareHtml = "";
    if (matchedTable) compareHtml += renderTableHtml(matchedTable);
    if (visPack && visPack.quickCompare) compareHtml += renderTableHtml(visPack.quickCompare);
    if (!compareHtml) compareHtml = '<p class="muted small-txt">Nenhum quadro comparativo cadastrado.</p>';
    var figsHtml = figs.length
      ? '<div class="study-vis-figs">' +
        figs.slice(0, 4).map(function (fg) {
          return (
            '<button type="button" class="study-vis-fig-btn" data-inline-fig-src="' + esc(fg.src) + '" data-inline-fig-title="' + esc(fg.title || "Figura") + '" data-inline-fig-caption="' + esc(fg.caption || "") + '" data-inline-fig-license="' + esc(fg.license || "Open Access") + '">' +
            '  <img src="' + esc(fg.src) + '" alt="' + esc(fg.title || "Figura") + '" loading="lazy" decoding="async" />' +
            '  <div class="study-vis-fig-cap"><strong>' + esc(fg.title || "Figura") + "</strong>" + (fg.caption ? " — " + esc(fg.caption) : "") + "</div>" +
            "</button>"
          );
        }).join("") +
        "</div>"
      : '<p class="muted small-txt">Sem gravuras externas vinculadas a estes tópicos.</p>';

    var panelId = "vis-panel-" + esc(panelKey);
    var panelCls = "study-visual-pane" + (visualPinnedTop && !visualFolded ? " is-pinned-top" : "") + (visualFolded ? " is-folded" : "");
    return (
      '<aside class="' + panelCls + '" id="' + panelId + '" data-vis-panel-key="' + esc(panelKey) + '">' +
      '  <div class="study-visual-head">' +
      '    <span class="study-visual-title">Painel Visual Fixo · ' + esc(area.shortName || area.name) + "</span>" +
      '    <div class="study-visual-actions">' +
      '      <button type="button" class="btn btn-ghost btn-sm topic-max-btn study-vis-pin-btn' + (visualPinnedTop ? " is-active" : "") + '" data-resumo-vis-pin="1" aria-pressed="' + (visualPinnedTop ? "true" : "false") + '" title="Fixar painel visual no topo durante a rolagem vertical">📌</button>' +
      '      <button type="button" class="btn btn-ghost btn-sm topic-max-btn study-vis-fold-btn" data-resumo-vis-fold="1" aria-expanded="' + (visualFolded ? "false" : "true") + '" title="' + (visualFolded ? "Abrir painel visual" : "Minimizar painel visual em 1 linha") + '">' + (visualFolded ? "⊞" : "⊟") + "</button>" +
      '      <button type="button" class="btn btn-ghost btn-sm topic-max-btn" data-maximize-el="' + panelId + '" data-maximize-title="' + esc((visPack && visPack.chartTitle) ? visPack.chartTitle : ("Painel Visual — " + area.name)) + '" title="Maximizar painel visual">⤢</button>' +
      '      <button type="button" class="btn btn-ghost btn-sm topic-max-btn" data-resumo-vis-hide="1" title="Ocultar painel visual">✕</button>' +
      "    </div>" +
      "  </div>" +
      '  <div class="study-visual-tabs" role="tablist" aria-label="Recursos visuais fixos">' +
      '    <button type="button" role="tab" aria-selected="' + (activeTab === "chart" ? "true" : "false") + '" class="study-vis-tab ' + (activeTab === "chart" ? "is-active" : "") + '" data-vis-tab="chart">Gráfico</button>' +
      '    <button type="button" role="tab" aria-selected="' + (activeTab === "map" ? "true" : "false") + '" class="study-vis-tab ' + (activeTab === "map" ? "is-active" : "") + '" data-vis-tab="map">Mapa Mental</button>' +
      '    <button type="button" role="tab" aria-selected="' + (activeTab === "compare" ? "true" : "false") + '" class="study-vis-tab ' + (activeTab === "compare" ? "is-active" : "") + '" data-vis-tab="compare">Comparativo</button>' +
      '    <button type="button" role="tab" aria-selected="' + (activeTab === "figs" ? "true" : "false") + '" class="study-vis-tab ' + (activeTab === "figs" ? "is-active" : "") + '" data-vis-tab="figs">Gravuras (' + figs.length + ")</button>" +
      "  </div>" +
      '  <div class="study-visual-body">' +
      '    <div data-vis-pane="chart"' + (activeTab === "chart" ? "" : " hidden") + ">" + chartHtml + "</div>" +
      '    <div data-vis-pane="map"' + (activeTab === "map" ? "" : " hidden") + ">" + mapHtml + "</div>" +
      '    <div data-vis-pane="compare"' + (activeTab === "compare" ? "" : " hidden") + ">" + compareHtml + "</div>" +
      '    <div data-vis-pane="figs"' + (activeTab === "figs" ? "" : " hidden") + ">" + figsHtml + "</div>" +
      "  </div>" +
      "</aside>"
    );
  }

  function renderTopicBoxHtml(topic, api, startOpen, fallbackImgs, seenFigSrcs, visPack, isFirstInArea) {
    var done = global.StudyState && typeof global.StudyState.isTopicDone === "function"
      ? global.StudyState.isTopicDone(topic.id)
      : false;
    var guide = api && typeof api.getTopicGuide === "function"
      ? api.getTopicGuide(topic.id)
      : null;

    var hasBullets = Array.isArray(topic.bullets) && topic.bullets.length > 0;
    var bulletsList = hasBullets
      ? '<ul class="topic-bullets">' +
        topic.bullets.map(function (b) { return "<li>" + formatDidacticHtml(b) + "</li>"; }).join("") +
        "</ul>"
      : "";
    var alertHtml = topic.alert
      ? '<div class="callout warn"><strong>Ponto de Atenção / Prova:</strong> ' + formatDidacticHtml(topic.alert) + "</div>"
      : "";
    var donePill = '<span class="badge-pill badge-done" data-topic-badge="' + esc(topic.id) + '"' + (done ? "" : " hidden") + ">✓</span>";
    var tagPill = topic.tag
      ? '<span class="badge-pill">' + esc(topic.tag) + "</span>"
      : "";

    var rawTextForAcronyms = [
      topic.title || "",
      topic.summary || "",
      hasBullets ? topic.bullets.join(" ") : "",
      topic.alert || "",
      guide ? (guide.concept || "") + " " + (guide.physiology || "") : ""
    ].join(" ");
    var acronymBoxHtml = renderAcronymBoxHtml(rawTextForAcronyms, isFirstInArea);

    var keyPointsBox = hasBullets
      ? '<div class="resumo-key-box">' +
        '  <div class="resumo-key-box-title">Ideia-chave em 3 pontos</div>' +
        '  <ul class="resumo-key-list">' +
        topic.bullets.slice(0, 3).map(function (b) { return "<li>" + formatDidacticHtml(b) + "</li>"; }).join("") +
        "  </ul>" +
        "</div>"
      : "";

    var leadHtml = topic.summary
      ? '<div class="didactic-lead">' + formatParagraphsHtml(topic.summary) + "</div>"
      : "";
    var conceptHtml = guide && guide.concept
      ? '<div class="didactic-sec"><h5 class="didactic-sec-title">Entendendo do Zero</h5>' + formatParagraphsHtml(guide.concept) + "</div>"
      : "";

    // Aba 1: Base & Siglas (Fácil)
    var paneBase = keyPointsBox + leadHtml + acronymBoxHtml + (selectedDepth === "completo" ? conceptHtml : "");

    // Aba 2: Prós & Contras (Intermediário)
    var paneProCon =
      (isFirstInArea ? renderProsConsCompactHtml(visPack) : "") +
      (hasBullets
        ? '<div class="didactic-sec"><h5 class="didactic-sec-title">Pontos-Chave &amp; Diretrizes</h5>' + bulletsList + "</div>"
        : "");
    if (!paneProCon) {
      paneProCon = renderProsConsCompactHtml(visPack);
    }

    // Aba 3: Mecanismo & Exame (Intermediário+)
    var physHtml = guide && guide.physiology
      ? '<div class="didactic-sec"><h5 class="didactic-sec-title">Fisiopatologia Passo a Passo</h5>' + formatParagraphsHtml(guide.physiology) + "</div>"
      : "";
    var semiologyHtml = guide && guide.semiology
      ? '<div class="didactic-sec"><h5 class="didactic-sec-title">Na Beira do Leito (Semiologia &amp; Exames)</h5>' + formatParagraphsHtml(guide.semiology) + "</div>"
      : "";
    var glossaryHtml = guide && Array.isArray(guide.glossary) && guide.glossary.length
      ? '<div class="didactic-glossary">' +
        guide.glossary.map(function (g) {
          return '<div class="didactic-glossary-item"><strong>' + esc(g.term) + ":</strong> <span>" + formatDidacticHtml(g.def) + "</span></div>";
        }).join("") +
        "</div>"
      : "";
    var paneMec = (physHtml + semiologyHtml + glossaryHtml) || '<p class="muted small-txt">Consulte as diretrizes na aba Base &amp; Siglas e o Painel Visual Fixo ao lado.</p>';

    // Aba 4: Conduta & Mnemônico (Avançado / Prova)
    var stepsHtml = guide && Array.isArray(guide.clinicalReasoning) && guide.clinicalReasoning.length
      ? '<div class="didactic-sec">' +
        '  <h5 class="didactic-sec-title">Como Diagnosticar e Tratar na Prática</h5>' +
        '  <div class="didactic-timeline">' +
        guide.clinicalReasoning.map(function (st, idx) {
          var m = /^Passo\s+(\d+)\s*(?:[—–-]\s*([^:]+)|\(([^)]+)\)):\s*([\s\S]+)$/.exec(st);
          var num = m ? m[1] : String(idx + 1);
          var title = m ? (m[2] || m[3] || "").trim() : ("Etapa " + (idx + 1));
          var body = m ? m[4].trim() : st;
          return (
            '<div class="didactic-step-item">' +
            '  <span class="didactic-step-num">' + esc(num) + "</span>" +
            '  <div class="didactic-step-content">' +
            '    <strong class="didactic-step-title">' + esc(title) + "</strong>" +
            formatParagraphsHtml(body) +
            "  </div>" +
            "</div>"
          );
        }).join("") +
        "  </div>" +
        "</div>"
      : "";
    var caseHtml = guide && guide.clinicalExample ? renderClinicalCaseHtml(guide.clinicalExample) : "";
    var mnemonicHtml = isFirstInArea ? renderMnemonicsHtml(visPack) : "";
    var paneConduta = mnemonicHtml + stepsHtml + caseHtml + alertHtml +
      (guide && guide.sources ? '<div class="didactic-sources"><strong>Referências base:</strong> ' + esc(guide.sources) + "</div>" : "");
    if (!paneConduta) {
      paneConduta = renderMnemonicsHtml(visPack) + alertHtml + '<p class="muted small-txt">Pratique este conteúdo nas 10 questões diárias e nos flashcards.</p>';
    }

    var activeLevel = topicTabState[topic.id] || "base";
    var cardDomId = "topic-card-" + esc(topic.id);

    return (
      '<article class="resumo-topic-card' + (done ? " is-topic-done" : "") + '" id="' + cardDomId + '" data-resumo-acc="' + esc(topic.id) + '">' +
      '  <div class="resumo-topic-card-head">' +
      '    <div class="resumo-topic-card-left">' +
      '      <input type="checkbox" class="resumo-topic-cb" data-resumo-topic-done="' + esc(topic.id) + '" ' + (done ? "checked" : "") + ' title="Marcar tópico como estudado" />' +
      '      <div class="resumo-topic-acc-title-wrap">' +
      '        <h4 class="resumo-topic-title">' + esc(topic.title) + "</h4>" +
      '        <span class="small-txt muted">Progressão: Fácil → Prova</span>' +
      "      </div>" +
      "    </div>" +
      '    <div class="resumo-topic-badges">' + tagPill + donePill +
      '      <button type="button" class="btn btn-ghost btn-sm topic-max-btn" data-maximize-el="' + cardDomId + '" data-maximize-title="' + esc(topic.title) + '" title="Maximizar este tópico">⤢</button>' +
      "    </div>" +
      "  </div>" +
      '  <div class="topic-level-tabs" role="tablist" aria-label="Níveis de estudo do tópico">' +
      '    <button type="button" role="tab" aria-selected="' + (activeLevel === "base" ? "true" : "false") + '" class="topic-level-tab ' + (activeLevel === "base" ? "is-active" : "") + '" data-level-tab="base">1. Base &amp; Siglas <span class="topic-level-badge">Fácil</span></button>' +
      '    <button type="button" role="tab" aria-selected="' + (activeLevel === "procon" ? "true" : "false") + '" class="topic-level-tab ' + (activeLevel === "procon" ? "is-active" : "") + '" data-level-tab="procon">2. Prós &amp; Contras <span class="topic-level-badge">Interm.</span></button>' +
      '    <button type="button" role="tab" aria-selected="' + (activeLevel === "mec" ? "true" : "false") + '" class="topic-level-tab ' + (activeLevel === "mec" ? "is-active" : "") + '" data-level-tab="mec">3. Mecanismo &amp; Exame <span class="topic-level-badge">Interm.+</span></button>' +
      '    <button type="button" role="tab" aria-selected="' + (activeLevel === "conduta" ? "true" : "false") + '" class="topic-level-tab ' + (activeLevel === "conduta" ? "is-active" : "") + '" data-level-tab="conduta">4. Conduta &amp; Mnemônico <span class="topic-level-badge">Prova</span></button>' +
      "  </div>" +
      '  <div class="resumo-topic-card-body" data-level-pane="base"' + (activeLevel === "base" ? "" : " hidden") + ">" + paneBase + "</div>" +
      '  <div class="resumo-topic-card-body" data-level-pane="procon"' + (activeLevel === "procon" ? "" : " hidden") + ">" + paneProCon + "</div>" +
      '  <div class="resumo-topic-card-body" data-level-pane="mec"' + (activeLevel === "mec" ? "" : " hidden") + ">" + paneMec + "</div>" +
      '  <div class="resumo-topic-card-body" data-level-pane="conduta"' + (activeLevel === "conduta" ? "" : " hidden") + ">" + paneConduta + "</div>" +
      "</article>"
    );
  }

  function renderChecklistHtml(tasks) {
    if (!tasks || !tasks.length) return "";
    var doneCount = 0;
    var itemsHtml = tasks.map(function (task) {
      var checked = global.StudyState && typeof global.StudyState.isDailyTaskDone === "function"
        ? global.StudyState.isDailyTaskDone(task.id)
        : false;
      if (checked) doneCount++;
      return (
        '<label class="daily-check-item ' + (checked ? "is-checked" : "") + '" data-resumo-task-wrap="' + esc(task.id) + '">' +
        '  <input type="checkbox" data-resumo-task="' + esc(task.id) + '" ' + (checked ? "checked" : "") + " />" +
        "  <span>" + esc(task.text) + "</span>" +
        "</label>"
      );
    }).join("");

    return (
      '<div class="resumo-checklist-block">' +
      '  <div class="resumo-checklist-head">' +
      "    <span>Checklist do Dia</span>" +
      '    <span class="resumo-check-count" data-check-progress>' + doneCount + "/" + tasks.length + " concluídas</span>" +
      "  </div>" +
      '  <div class="daily-checklist">' + itemsHtml + "</div>" +
      "</div>"
    );
  }

  function renderWeekdayView(container, api, orderedAreas) {
    var visibleAreas = selectedAreaFilter === "all"
      ? orderedAreas
      : orderedAreas.filter(function (a) { return a.id === selectedAreaFilter; });

    var dayMeta = DAYS[0];
    var dayIdx = 0;
    for (var i = 0; i < DAYS.length; i++) {
      if (DAYS[i].id === selectedDay) {
        dayMeta = DAYS[i];
        dayIdx = i;
        break;
      }
    }

    var filterPillsHtml =
      '<div class="resumo-filter-row">' +
      '  <button type="button" class="filter-chip ' + (selectedAreaFilter === "all" ? "is-active" : "") + '" data-resumo-filter="all" aria-pressed="' + (selectedAreaFilter === "all" ? "true" : "false") + '">Todas (4 Áreas)</button>' +
      orderedAreas.map(function (area) {
        var act = selectedAreaFilter === area.id ? "is-active" : "";
        var pressed = selectedAreaFilter === area.id ? "true" : "false";
        return '<button type="button" class="filter-chip ' + act + '" data-resumo-filter="' + esc(area.id) + '" aria-pressed="' + pressed + '">' + esc(area.shortName || area.name) + "</button>";
      }).join("") +
      "</div>";

    var dayDoneTotal = 0;
    var dayTaskTotal = 0;

    var cardsHtml = visibleAreas.map(function (area) {
      var week = api.getWeek(area.id, selectedWeek);
      if (!week) {
        return (
          '<section class="panel resumo-card" style="border-top: 3px solid ' + esc(area.color) + '">' +
          '  <h3>' + esc(area.name) + " · Semana " + selectedWeek + "</h3>" +
          '  <p class="muted">Nenhum módulo registrado para esta semana.</p>' +
          "</section>"
        );
      }

      var dayEntry = findDayEntry(week, selectedDay);
      var matchedTopics = matchTopicsForDay(week, dayEntry, dayIdx);
      var matchedTable = matchTableForDay(week, dayEntry);
      var tasks = dayEntry && Array.isArray(dayEntry.tasks) ? dayEntry.tasks : [];

      for (var tIdx = 0; tIdx < tasks.length; tIdx++) {
        dayTaskTotal++;
        if (global.StudyState && typeof global.StudyState.isDailyTaskDone === "function") {
          if (global.StudyState.isDailyTaskDone(tasks[tIdx].id)) dayDoneTotal++;
        }
      }

      var tableSection = matchedTable
        ? '<div class="resumo-inline-tables">' +
          '  <div class="resumo-inline-tables-head">Quadro Comparativo do Resumo</div>' +
          renderTableHtml(matchedTable) +
          "</div>"
        : "";

      var dayFcCount = typeof api.getFlashcards === "function"
        ? api.getFlashcards(area.id, selectedWeek, selectedDay).length
        : 0;

      var hasMappedFigs = matchedTopics.some(function (t) {
        var g = typeof api.getTopicGuide === "function" ? api.getTopicGuide(t.id) : null;
        return g && Array.isArray(g.figures) && g.figures.length > 0;
      });
      var excerptsSection = renderExtractedExcerptsDrawerHtml(week.extractedExcerpts);

      var visPack = getVisualPack(area.id, selectedWeek);
      var cardId = "resumo-area-card-" + esc(area.id);
      var isCollapsed = !!collapsedAreas[area.id];
      var mobPane = areaMobPane[area.id] || "text";
      var seenDayFigs = {};
      var topicsHtml = matchedTopics.map(function (t, idx) {
        var fb = (!hasMappedFigs && idx === 0) ? week.images : null;
        return renderTopicBoxHtml(t, api, idx === 0, fb, seenDayFigs, visPack, idx === 0);
      }).join("");
      var stickyVisHtml = renderStickyVisualPanelHtml(area, week, matchedTopics, matchedTable, visPack, api, area.id);

      return (
        '<section class="panel resumo-card' + (isCollapsed ? " is-collapsed" : "") + '" id="' + cardId + '" data-area-card="' + esc(area.id) + '" style="border-top: 4px solid ' + esc(area.color) + '">' +
        '  <div class="resumo-card-head">' +
        "    <div>" +
        '      <div class="resumo-card-kicker">' +
        '        <span class="dot" style="background:' + esc(area.color) + '"></span>' +
        "        <span>" + esc(area.name) + " · Semana " + selectedWeek + " (" + esc(dayMeta.shortLabel) + ")</span>" +
        "      </div>" +
        '      <h3 class="resumo-card-focus">' + esc(dayEntry ? dayEntry.focus : week.title) + "</h3>" +
        '      <p class="muted small-txt">Tema da semana: ' + esc(week.title) + "</p>" +
        "    </div>" +
        '    <div class="resumo-card-actions">' +
        (!visualPanelVisible ? '<button type="button" class="btn btn-sm btn-ghost" data-resumo-vis-show="1">◫ Painel Visual</button>' : "") +
        '      <button type="button" class="btn btn-sm btn-primary" data-resumo-q10="' + esc(area.id) + '">Treinar 10 Questões</button>' +
        '      <button type="button" class="btn btn-sm btn-ghost" data-resumo-fc-day="' + esc(area.id) + '">Flashcards (' + dayFcCount + ")</button>" +
        '      <button type="button" class="btn btn-sm btn-ghost" data-resumo-open-week="' + esc(area.id) + '">Semana Completa</button>' +
        '      <button type="button" class="btn btn-sm btn-ghost" data-resumo-card-collapse="' + esc(area.id) + '">' + (isCollapsed ? "⊞ Expandir" : "⊟ Recolher") + "</button>" +
        '      <button type="button" class="btn btn-sm btn-ghost" data-maximize-el="' + cardId + '" data-maximize-title="' + esc(area.name + " · " + (dayEntry ? dayEntry.focus : week.title)) + '">⤢ Maximizar</button>' +
        "    </div>" +
        "  </div>" +
        '  <div class="study-split-mobile-bar" role="tablist" aria-label="Alternar texto e painel visual">' +
        '    <button type="button" class="study-split-mobile-btn ' + (mobPane === "text" ? "is-active" : "") + '" data-mob-switch="text" data-mob-area="' + esc(area.id) + '">📖 Leitura (Fácil → Prova)</button>' +
        '    <button type="button" class="study-split-mobile-btn ' + (mobPane === "visual" ? "is-active" : "") + '" data-mob-switch="visual" data-mob-area="' + esc(area.id) + '">📊 Painel Visual Fixo</button>' +
        "  </div>" +
        '  <div class="study-split-grid' + (visualPanelVisible ? "" : " is-visual-hidden") + '" data-mob-pane="' + esc(mobPane) + '">' +
        '    <div class="study-read-pane resumo-topics-list">' + topicsHtml + "</div>" +
        stickyVisHtml +
        "  </div>" +
        excerptsSection +
        renderChecklistHtml(tasks) +
        renderReferencesDrawerHtml(week.references) +
        "</section>"
      );
    }).join("");

    var dayPct = dayTaskTotal ? Math.round((dayDoneTotal / dayTaskTotal) * 100) : 0;
    var allDayFcCount = typeof api.getFlashcards === "function"
      ? api.getFlashcards(null, selectedWeek, selectedDay).length
      : 0;

    return (
      '<div class="resumo-weekday-intro">' +
      '  <div class="resumo-weekday-meta">' +
      '    <div><strong>' + esc(dayMeta.fullLabel) + " — Semana " + selectedWeek + '</strong>' +
      '    <span class="muted"> · Estudo dirigido + 10 questões/área.</span></div>' +
      '    <div class="resumo-day-progress">' +
      '      <button type="button" class="btn btn-sm btn-primary" data-resumo-fc-all-day="1">Flashcards do Dia · 4 Áreas (' + allDayFcCount + ")</button>" +
      '      <span class="small-txt muted" data-day-overall-text="1">Progresso do dia: <strong>' + dayDoneTotal + "/" + dayTaskTotal + " (" + dayPct + "%)</strong></span>" +
      '      <div class="progress-bar"><div class="progress-fill" data-day-overall-bar="1" style="width:' + dayPct + '%"></div></div>' +
      "    </div>" +
      "  </div>" +
      filterPillsHtml +
      "</div>" +
      '<div class="resumo-grid">' + cardsHtml + "</div>"
    );
  }

  function renderSaturdayView(container, api, orderedAreas) {
    var anchorsHtml = orderedAreas.map(function (area) {
      return (
        '<button type="button" class="filter-chip" data-sat-jump="sat-area-' + esc(area.id) + '">' +
        '<span class="dot" style="background:' + esc(area.color) + '"></span> ' +
        esc(area.shortName || area.name) +
        "</button>"
      );
    }).join("");

    var satFcCount = typeof api.getFlashcards === "function"
      ? api.getFlashcards(null, selectedWeek, "sab").length
      : 0;
    var satSimListWeek = (global.StudyState && typeof global.StudyState.getSaturdaySimilarQuestions === "function")
      ? global.StudyState.getSaturdaySimilarQuestions(selectedWeek)
      : [];
    var satSimListAll = (global.StudyState && typeof global.StudyState.getSaturdaySimilarQuestions === "function")
      ? global.StudyState.getSaturdaySimilarQuestions(null)
      : [];
    var satSimCount = satSimListWeek.length > 0 ? satSimListWeek.length : satSimListAll.length;
    var satSimScopeWeek = satSimListWeek.length > 0 ? selectedWeek : null;
    var satSimBtnHtml = satSimCount > 0
      ? '<button type="button" class="btn btn-sm btn-primary" data-sat-similar="' + (satSimScopeWeek ? String(satSimScopeWeek) : "all") + '">Questões Semelhantes dos Erros (' + satSimCount + ")</button>"
      : "";

    var bannerHtml = (
      '<div class="panel resumo-sat-banner">' +
      '  <div class="resumo-sat-top">' +
      "    <div>" +
      '      <span class="hero-kicker">SÁBADO · REVISÃO CONSOLIDADA DA SEMANA ' + selectedWeek + "</span>" +
      "      <h3>Caderno Completo das 4 Especialidades</h3>" +
      '      <p class="muted">Navegue por capítulo ou expanda tudo para revisar a Semana ' + selectedWeek + " em sequência.</p>" +
      "    </div>" +
      '    <div class="resumo-sat-cta">' +
      '      <button type="button" class="btn btn-sm btn-ghost" data-sat-toggle-all="1">' + (satExpandAll ? "Recolher tópicos" : "Expandir todos os tópicos") + "</button>" +
      '      <button type="button" class="btn btn-sm btn-primary" data-sat-flashcards="1">Flashcards SRS da Semana (' + satFcCount + ")</button>" +
      satSimBtnHtml +
      '      <button type="button" class="btn btn-sm btn-ghost" data-resumo-print="1">Imprimir PDF</button>' +
      "    </div>" +
      "  </div>" +
      '  <div class="resumo-anchor-row">' +
      '    <span class="small-txt muted">Ir para área:</span>' +
      anchorsHtml +
      "  </div>" +
      "</div>"
    );

    var blocksHtml = orderedAreas.map(function (area, areaIdx) {
      var week = api.getWeek(area.id, selectedWeek);
      if (!week) {
        return (
          '<section id="sat-area-' + esc(area.id) + '" class="panel resumo-area-block">' +
          "  <h3>" + esc(area.name) + " · Semana " + selectedWeek + "</h3>" +
          '  <p class="muted">Conteúdo não cadastrado.</p>' +
          "</section>"
        );
      }

      var topics = Array.isArray(week.topics) ? week.topics : [];
      var doneTopics = 0;
      for (var i = 0; i < topics.length; i++) {
        if (global.StudyState && typeof global.StudyState.isTopicDone === "function") {
          if (global.StudyState.isTopicDone(topics[i].id)) doneTopics++;
        }
      }

      var satEntry = findDayEntry(week, "sab");
      var satTasks = satEntry && Array.isArray(satEntry.tasks) ? satEntry.tasks : [];

      var practicalHtml = week.practicalActivity
        ? '<div class="callout info"><strong>Habilidade / Atividade Prática:</strong>' + formatParagraphsHtml(week.practicalActivity) + "</div>"
        : "";

      var tablesHtml = Array.isArray(week.tables) && week.tables.length
        ? '<div class="resumo-inline-tables">' +
          '  <div class="resumo-inline-tables-head">Quadros Comparativos Integrados (' + week.tables.length + ")</div>" +
          week.tables.map(renderTableHtml).join("") +
          "</div>"
        : "";

      var pearlsHtml = Array.isArray(week.clinicalPearls) && week.clinicalPearls.length
        ? '<details class="resumo-table-details"' + (satExpandAll ? " open" : "") + ">" +
          "  <summary>Pérolas Clínicas &amp; Raciocínio de Prova (" + week.clinicalPearls.length + ")</summary>" +
          '  <div class="resumo-sat-subblock">' +
          '    <ul class="pearls-list">' +
          week.clinicalPearls.map(function (p) { return "<li>" + formatDidacticHtml(p) + "</li>"; }).join("") +
          "    </ul>" +
          "  </div>" +
          "</details>"
        : "";

      var refsHtml = Array.isArray(week.references) && week.references.length
        ? '<div class="resumo-refs"><strong>Referências &amp; Bases Atualizadas:</strong><ul class="refs-list" style="margin:6px 0 0">' +
          week.references.map(function (r) { return "<li>" + formatReferenceHtml(r) + "</li>"; }).join("") +
          "</ul></div>"
        : "";

      var regularSatTopics = [];
      var courseSatTopics = [];
      for (i = 0; i < topics.length; i++) {
        if (topics[i] && topics[i].courseTrack === "ecg_fisiologia") courseSatTopics.push(topics[i]);
        else regularSatTopics.push(topics[i]);
      }
      var hasMappedSatFigs = topics.some(function (t) {
        var g = typeof api.getTopicGuide === "function" ? api.getTopicGuide(t.id) : null;
        return g && Array.isArray(g.figures) && g.figures.length > 0;
      });
      var satVisPack = getVisualPack(area.id, selectedWeek);
      var satSeenFigs = {};
      var satCardId = "sat-area-" + esc(area.id);
      var satCollapsed = !!collapsedAreas[area.id];
      var satMobPane = areaMobPane[area.id] || "text";
      var satTopicsHtml = regularSatTopics.map(function (t, topicIdx) {
        var fb = (!hasMappedSatFigs && topicIdx === 0) ? week.images : null;
        return renderTopicBoxHtml(t, api, satExpandAll || (areaIdx === 0 && topicIdx === 0), fb, satSeenFigs, satVisPack, topicIdx === 0);
      }).join("");
      var satCourseHtml = courseSatTopics.length
        ? '<div class="course-track-section">' +
          '  <div class="course-track-head"><span class="course-ecg-pill">Curso Diário Progressivo</span> <strong>Fundamentos Fisiológicos do ECG (5 Aulas da Semana ' + selectedWeek + ")</strong></div>" +
          '  <div class="resumo-topics-list">' +
          courseSatTopics.map(function (t) {
            return renderTopicBoxHtml(t, api, satExpandAll, null, satSeenFigs, satVisPack, false);
          }).join("") +
          "  </div>" +
          "</div>"
        : "";
      var satStickyVisHtml = renderStickyVisualPanelHtml(area, week, topics, (Array.isArray(week.tables) && week.tables.length ? week.tables[0] : null), satVisPack, api, "sat_" + area.id);
      return (
        '<section id="' + satCardId + '" data-area-card="' + esc(area.id) + '" class="panel resumo-area-block resumo-card' + (satCollapsed ? " is-collapsed" : "") + '" style="border-left: 5px solid ' + esc(area.color) + '">' +
        '  <div class="resumo-area-block-head">' +
        "    <div>" +
        '      <div class="resumo-card-kicker">' +
        '        <span class="dot" style="background:' + esc(area.color) + '"></span>' +
        "        <span>" + esc(area.name) + " · SEMANA " + selectedWeek + "</span>" +
        '        <span class="badge-pill">' + doneTopics + "/" + topics.length + " tópicos concluídos</span>" +
        "      </div>" +
        "      <h3>" + esc(week.title) + "</h3>" +
        (week.subtitle ? '<p class="muted">' + esc(week.subtitle) + "</p>" : "") +
        "    </div>" +
        '    <div class="resumo-card-actions">' +
        (!visualPanelVisible ? '<button type="button" class="btn btn-sm btn-ghost" data-resumo-vis-show="1">◫ Painel Visual</button>' : "") +
        '      <button type="button" class="btn btn-sm btn-ghost" data-resumo-open-week="' + esc(area.id) + '">Abrir Semana</button>' +
        '      <button type="button" class="btn btn-sm btn-ghost" data-resumo-card-collapse="' + esc(area.id) + '">' + (satCollapsed ? "⊞ Expandir" : "⊟ Recolher") + "</button>" +
        '      <button type="button" class="btn btn-sm btn-ghost" data-maximize-el="' + satCardId + '" data-maximize-title="' + esc(area.name + " · Semana " + selectedWeek) + '">⤢ Maximizar</button>' +
        "    </div>" +
        "  </div>" +
        '  <div class="resumo-sat-card-body">' +
        practicalHtml +
        '    <div class="study-split-mobile-bar" role="tablist" aria-label="Alternar texto e painel visual">' +
        '      <button type="button" class="study-split-mobile-btn ' + (satMobPane === "text" ? "is-active" : "") + '" data-mob-switch="text" data-mob-area="' + esc(area.id) + '">📖 Leitura (Fácil → Prova)</button>' +
        '      <button type="button" class="study-split-mobile-btn ' + (satMobPane === "visual" ? "is-active" : "") + '" data-mob-switch="visual" data-mob-area="' + esc(area.id) + '">📊 Painel Visual Fixo</button>' +
        "    </div>" +
        '    <div class="study-split-grid' + (visualPanelVisible ? "" : " is-visual-hidden") + '" data-mob-pane="' + esc(satMobPane) + '">' +
        '      <div class="study-read-pane resumo-topics-list">' + satTopicsHtml + satCourseHtml + "</div>" +
        satStickyVisHtml +
        "    </div>" +
        tablesHtml +
        pearlsHtml +
        renderExtractedExcerptsDrawerHtml(week.extractedExcerpts) +
        renderChecklistHtml(satTasks) +
        refsHtml +
        "  </div>" +
        "</section>"
      );
    }).join("");

    return bannerHtml + '<div class="resumo-sat-stack">' + blocksHtml + "</div>";
  }

  function bindEvents(container, api) {
    // Week selector
    var weekBtns = container.querySelectorAll("[data-resumo-week]");
    var i;
    for (i = 0; i < weekBtns.length; i++) {
      weekBtns[i].addEventListener("click", function () {
        selectedWeek = Number(this.getAttribute("data-resumo-week")) || 1;
        saveUiState();
        render(container, api);
      });
    }

    // Day selector
    var dayBtns = container.querySelectorAll("[data-resumo-day]");
    for (i = 0; i < dayBtns.length; i++) {
      dayBtns[i].addEventListener("click", function () {
        selectedDay = this.getAttribute("data-resumo-day") || "d1";
        saveUiState();
        render(container, api);
      });
    }

    // Depth selector (Primeiro Contato vs Revisão Rápida)
    var depthBtns = container.querySelectorAll("[data-resumo-depth]");
    for (i = 0; i < depthBtns.length; i++) {
      depthBtns[i].addEventListener("click", function () {
        selectedDepth = this.getAttribute("data-resumo-depth") || "completo";
        saveUiState();
        render(container, api);
      });
    }

    // Kindle-like reading controls (Fonte A-/A+, Espaçamento, Sans/Serifa e Camadas)
    var fsBtns = container.querySelectorAll("[data-read-fs]");
    for (i = 0; i < fsBtns.length; i++) {
      fsBtns[i].addEventListener("click", function () {
        var fs = this.getAttribute("data-read-fs");
        if (fs === "sm" || fs === "md" || fs === "lg") {
          readingFontSize = fs;
          saveUiState();
          render(container, api);
        }
      });
    }
    var spBtns = container.querySelectorAll("[data-read-sp]");
    for (i = 0; i < spBtns.length; i++) {
      spBtns[i].addEventListener("click", function () {
        var sp = this.getAttribute("data-read-sp");
        if (sp === "normal" || sp === "amplo") {
          readingSpacing = sp;
          saveUiState();
          render(container, api);
        }
      });
    }
    var ffBtns = container.querySelectorAll("[data-read-ff]");
    for (i = 0; i < ffBtns.length; i++) {
      ffBtns[i].addEventListener("click", function () {
        var ff = this.getAttribute("data-read-ff");
        if (ff === "sans" || ff === "serif") {
          readingFontFamily = ff;
          saveUiState();
          render(container, api);
        }
      });
    }
    var layerBtns = container.querySelectorAll("[data-read-layers]");
    for (i = 0; i < layerBtns.length; i++) {
      layerBtns[i].addEventListener("click", function () {
        expandAllLayers = !expandAllLayers;
        saveUiState();
        render(container, api);
      });
    }

    // v53: Siglas, Largura, Modo de Layout, Recolher/Expandir e Painel Visual Fixo
    var acBtns = container.querySelectorAll("[data-read-ac]");
    for (i = 0; i < acBtns.length; i++) {
      acBtns[i].addEventListener("click", function () {
        var val = this.getAttribute("data-read-ac");
        if (val === "auto" || val === "always" || val === "hidden") {
          acronymMode = val;
          saveUiState();
          render(container, api);
        }
      });
    }
    var wdBtns = container.querySelectorAll("[data-read-wd]");
    for (i = 0; i < wdBtns.length; i++) {
      wdBtns[i].addEventListener("click", function () {
        var val = this.getAttribute("data-read-wd");
        if (val === "compacto" || val === "confortavel" || val === "amplo") {
          readingWidth = val;
          saveUiState();
          render(container, api);
        }
      });
    }
    var lmBtns = container.querySelectorAll("[data-read-lm]");
    for (i = 0; i < lmBtns.length; i++) {
      lmBtns[i].addEventListener("click", function () {
        var val = this.getAttribute("data-read-lm");
        if (val === "auto" || val === "vertical" || val === "split" || val === "stacked") {
          layoutMode = val;
          if (global.StudyEngine && typeof global.StudyEngine.setVerticalLayout === "function") {
            if (val === "vertical") global.StudyEngine.setVerticalLayout("on");
            else if (val === "split") global.StudyEngine.setVerticalLayout("off");
            else if (val === "auto") global.StudyEngine.setVerticalLayout("auto");
          }
          saveUiState();
          render(container, api);
        }
      });
    }
    var visPinBtns = container.querySelectorAll("[data-resumo-vis-pin]");
    for (i = 0; i < visPinBtns.length; i++) {
      visPinBtns[i].addEventListener("click", function () {
        visualPinnedTop = !visualPinnedTop;
        if (visualPinnedTop) visualFolded = false;
        saveUiState();
        render(container, api);
      });
    }
    var visFoldBtns = container.querySelectorAll("[data-resumo-vis-fold]");
    for (i = 0; i < visFoldBtns.length; i++) {
      visFoldBtns[i].addEventListener("click", function () {
        visualFolded = !visualFolded;
        saveUiState();
        render(container, api);
      });
    }
    var rbarToggleBtns = container.querySelectorAll("[data-resumo-toggle-rbar]");
    for (i = 0; i < rbarToggleBtns.length; i++) {
      rbarToggleBtns[i].addEventListener("click", function () {
        hideReadingBar = !hideReadingBar;
        saveUiState();
        render(container, api);
      });
    }
    var collapseAllBtn = container.querySelector("[data-resumo-collapse-all]");
    if (collapseAllBtn) {
      collapseAllBtn.addEventListener("click", function () {
        var cards = container.querySelectorAll("[data-area-card]");
        for (var j = 0; j < cards.length; j++) {
          collapsedAreas[cards[j].getAttribute("data-area-card")] = true;
        }
        render(container, api);
      });
    }
    var expandAllBtn = container.querySelector("[data-resumo-expand-all]");
    if (expandAllBtn) {
      expandAllBtn.addEventListener("click", function () {
        collapsedAreas = {};
        render(container, api);
      });
    }
    var cardColBtns = container.querySelectorAll("[data-resumo-card-collapse]");
    for (i = 0; i < cardColBtns.length; i++) {
      cardColBtns[i].addEventListener("click", function () {
        var aId = this.getAttribute("data-resumo-card-collapse");
        collapsedAreas[aId] = !collapsedAreas[aId];
        render(container, api);
      });
    }
    var visHideBtns = container.querySelectorAll("[data-resumo-vis-hide]");
    for (i = 0; i < visHideBtns.length; i++) {
      visHideBtns[i].addEventListener("click", function () {
        visualPanelVisible = false;
        saveUiState();
        render(container, api);
      });
    }
    var visShowBtns = container.querySelectorAll("[data-resumo-vis-show]");
    for (i = 0; i < visShowBtns.length; i++) {
      visShowBtns[i].addEventListener("click", function () {
        visualPanelVisible = true;
        saveUiState();
        render(container, api);
      });
    }
    var lvlTabBtns = container.querySelectorAll("[data-level-tab]");
    for (i = 0; i < lvlTabBtns.length; i++) {
      lvlTabBtns[i].addEventListener("click", function () {
        var card = this.closest("[data-resumo-acc]");
        if (!card) return;
        var tid = card.getAttribute("data-resumo-acc");
        var key = this.getAttribute("data-level-tab") || "base";
        topicTabState[tid] = key;
        var tabs = card.querySelectorAll("[data-level-tab]");
        for (var j = 0; j < tabs.length; j++) {
          var isAct = tabs[j] === this;
          tabs[j].classList.toggle("is-active", isAct);
          tabs[j].setAttribute("aria-selected", isAct ? "true" : "false");
        }
        var panes = card.querySelectorAll("[data-level-pane]");
        for (var k = 0; k < panes.length; k++) {
          panes[k].hidden = panes[k].getAttribute("data-level-pane") !== key;
        }
      });
    }
    var visTabBtns = container.querySelectorAll("[data-vis-tab]");
    for (i = 0; i < visTabBtns.length; i++) {
      visTabBtns[i].addEventListener("click", function () {
        var panel = this.closest("[data-vis-panel-key]");
        if (!panel) return;
        var pKey = panel.getAttribute("data-vis-panel-key");
        var vKey = this.getAttribute("data-vis-tab") || "chart";
        areaVisTabState[pKey] = vKey;
        var tabs = panel.querySelectorAll("[data-vis-tab]");
        for (var j = 0; j < tabs.length; j++) {
          var isAct = tabs[j] === this;
          tabs[j].classList.toggle("is-active", isAct);
          tabs[j].setAttribute("aria-selected", isAct ? "true" : "false");
        }
        var panes = panel.querySelectorAll("[data-vis-pane]");
        for (var k = 0; k < panes.length; k++) {
          panes[k].hidden = panes[k].getAttribute("data-vis-pane") !== vKey;
        }
      });
    }
    var mobSwitchBtns = container.querySelectorAll("[data-mob-switch]");
    for (i = 0; i < mobSwitchBtns.length; i++) {
      mobSwitchBtns[i].addEventListener("click", function () {
        var areaKey = this.getAttribute("data-mob-area");
        var pane = this.getAttribute("data-mob-switch") || "text";
        areaMobPane[areaKey] = pane;
        var card = this.closest("[data-area-card]");
        if (!card) return;
        var grid = card.querySelector(".study-split-grid");
        if (grid) grid.setAttribute("data-mob-pane", pane);
        var btns = card.querySelectorAll("[data-mob-switch]");
        for (var j = 0; j < btns.length; j++) {
          btns[j].classList.toggle("is-active", btns[j] === this);
        }
      });
    }
    var acrToggles = container.querySelectorAll("[data-acronym-toggle]");
    for (i = 0; i < acrToggles.length; i++) {
      acrToggles[i].addEventListener("click", function () {
        var box = this.closest(".acronym-box");
        var grid = box ? box.querySelector(".acronym-grid") : null;
        if (!grid) return;
        grid.hidden = !grid.hidden;
        this.setAttribute("aria-expanded", String(!grid.hidden));
        var lbl = this.querySelector("[data-acronym-lbl]");
        if (lbl) lbl.textContent = grid.hidden ? "Mostrar legendas" : "Ocultar legendas";
      });
    }
    var maxBtns = container.querySelectorAll("[data-maximize-el]");
    for (i = 0; i < maxBtns.length; i++) {
      maxBtns[i].addEventListener("click", function (e) {
        e.stopPropagation();
        var targetId = this.getAttribute("data-maximize-el");
        var targetEl = targetId ? document.getElementById(targetId) : null;
        var title = this.getAttribute("data-maximize-title") || "Visualização Maximizada";
        if (targetEl && global.StudyEngine && typeof global.StudyEngine.openMaximizeModal === "function") {
          global.StudyEngine.openMaximizeModal(title, targetEl);
        }
      });
    }

    // Area filter (Mon–Fri)
    var filterBtns = container.querySelectorAll("[data-resumo-filter]");
    for (i = 0; i < filterBtns.length; i++) {
      filterBtns[i].addEventListener("click", function () {
        selectedAreaFilter = this.getAttribute("data-resumo-filter") || "all";
        saveUiState();
        render(container, api);
      });
    }

    // Print button
    var printBtns = container.querySelectorAll("[data-resumo-print]");
    for (i = 0; i < printBtns.length; i++) {
      printBtns[i].addEventListener("click", function () {
        if (typeof global.print === "function") global.print();
      });
    }

    // Interactive daily checkboxes (update in-place without scrolling page)
    var checkInputs = container.querySelectorAll("[data-resumo-task]");
    for (i = 0; i < checkInputs.length; i++) {
      checkInputs[i].addEventListener("change", function () {
        var taskId = this.getAttribute("data-resumo-task");
        if (global.StudyState && typeof global.StudyState.toggleDailyTask === "function") {
          global.StudyState.toggleDailyTask(taskId);
        }
        var wrap = this.closest("[data-resumo-task-wrap]");
        if (wrap) {
          if (this.checked) wrap.classList.add("is-checked");
          else wrap.classList.remove("is-checked");
        }
        var block = this.closest(".resumo-checklist-block");
        if (block) {
          var boxes = block.querySelectorAll('input[type="checkbox"]');
          var checkedCnt = 0;
          for (var j = 0; j < boxes.length; j++) {
            if (boxes[j].checked) checkedCnt++;
          }
          var badge = block.querySelector("[data-check-progress]");
          if (badge) badge.textContent = checkedCnt + "/" + boxes.length + " concluídas";
        }
        var allDayBoxes = container.querySelectorAll("[data-resumo-task]");
        if (allDayBoxes.length) {
          var dayChecked = 0;
          for (var k = 0; k < allDayBoxes.length; k++) {
            if (allDayBoxes[k].checked) dayChecked++;
          }
          var pct = Math.round((dayChecked / allDayBoxes.length) * 100);
          var barEl = container.querySelector("[data-day-overall-bar]");
          var txtEl = container.querySelector("[data-day-overall-text]");
          if (barEl) barEl.style.width = pct + "%";
          if (txtEl) txtEl.innerHTML = "Progresso do dia: <strong>" + dayChecked + "/" + allDayBoxes.length + " (" + pct + "%)</strong>";
        }
      });
    }

    // Topic mastery checkboxes inside Resumos accordions
    var topicCbs = container.querySelectorAll("[data-resumo-topic-done]");
    for (i = 0; i < topicCbs.length; i++) {
      topicCbs[i].addEventListener("click", function (e) {
        e.stopPropagation();
      });
      topicCbs[i].addEventListener("change", function () {
        var tid = this.getAttribute("data-resumo-topic-done");
        if (global.StudyState && typeof global.StudyState.toggleTopic === "function") {
          global.StudyState.toggleTopic(tid);
        }
        var acc = this.closest("[data-resumo-acc]");
        if (acc) {
          if (this.checked) acc.classList.add("is-topic-done");
          else acc.classList.remove("is-topic-done");
          var b = acc.querySelector('[data-topic-badge="' + tid + '"]');
          if (b) b.hidden = !this.checked;
        }
        if (global.StudyEngine && typeof global.StudyEngine.renderSidebar === "function") {
          global.StudyEngine.renderSidebar();
        }
      });
    }

    // Clickable inline diagrams/figures opening core lightbox
    function openFigTrigger(el) {
      var img = {
        src: el.getAttribute("data-inline-fig-src") || "",
        title: el.getAttribute("data-inline-fig-title") || "Figura",
        caption: el.getAttribute("data-inline-fig-caption") || "",
        license: el.getAttribute("data-inline-fig-license") || ""
      };
      if (img.src && global.StudyEngine && typeof global.StudyEngine.openImageLightbox === "function") {
        global.StudyEngine.openImageLightbox(img);
      }
    }
    var inlineFigs = container.querySelectorAll("[data-inline-fig-src]");
    for (i = 0; i < inlineFigs.length; i++) {
      inlineFigs[i].addEventListener("click", function () { openFigTrigger(this); });
      inlineFigs[i].addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openFigTrigger(this);
        }
      });
    }

    // Train 10 Questions button
    var q10Btns = container.querySelectorAll("[data-resumo-q10]");
    for (i = 0; i < q10Btns.length; i++) {
      q10Btns[i].addEventListener("click", function () {
        var areaId = this.getAttribute("data-resumo-q10");
        if (global.QuizEngine && typeof global.QuizEngine.launchDaily10Quiz === "function") {
          global.QuizEngine.launchDaily10Quiz(container, areaId, selectedWeek, function () {
            render(container, api);
          });
        }
      });
    }

    // Open full week in Roadmap
    var openWeekBtns = container.querySelectorAll("[data-resumo-open-week]");
    for (i = 0; i < openWeekBtns.length; i++) {
      openWeekBtns[i].addEventListener("click", function () {
        var areaId = this.getAttribute("data-resumo-open-week");
        if (global.StudyEngine && typeof global.StudyEngine.openWeek === "function") {
          global.StudyEngine.openWeek(areaId, selectedWeek);
        }
      });
    }

    // Saturday jump anchors
    var jumpBtns = container.querySelectorAll("[data-sat-jump]");
    for (i = 0; i < jumpBtns.length; i++) {
      jumpBtns[i].addEventListener("click", function () {
        var targetId = this.getAttribute("data-sat-jump");
        var el = document.getElementById(targetId);
        if (el && typeof el.scrollIntoView === "function") {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    // Saturday Expand/Collapse All toggle
    var toggleAllBtn = container.querySelector("[data-sat-toggle-all]");
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", function () {
        satExpandAll = !satExpandAll;
        render(container, api);
      });
    }

    // Daily Flashcards SRS launchers (per-area & all-areas)
    var dayFcBtns = container.querySelectorAll("[data-resumo-fc-day]");
    for (i = 0; i < dayFcBtns.length; i++) {
      dayFcBtns[i].addEventListener("click", function () {
        var areaId = this.getAttribute("data-resumo-fc-day") || "";
        if (global.StudyEngine && typeof global.StudyEngine.openFlashcards === "function") {
          global.StudyEngine.openFlashcards(areaId, selectedWeek, selectedDay);
        } else if (global.QuizEngine && typeof global.QuizEngine.renderFlashcardsView === "function") {
          global.QuizEngine.renderFlashcardsView(container, areaId, selectedWeek, selectedDay);
        }
      });
    }

    var allDayFcBtn = container.querySelector("[data-resumo-fc-all-day]");
    if (allDayFcBtn) {
      allDayFcBtn.addEventListener("click", function () {
        if (global.StudyEngine && typeof global.StudyEngine.openFlashcards === "function") {
          global.StudyEngine.openFlashcards("", selectedWeek, selectedDay);
        } else if (global.QuizEngine && typeof global.QuizEngine.renderFlashcardsView === "function") {
          global.QuizEngine.renderFlashcardsView(container, "", selectedWeek, selectedDay);
        }
      });
    }

    // Saturday Flashcards SRS launcher
    var fcBtn = container.querySelector("[data-sat-flashcards]");
    if (fcBtn) {
      fcBtn.addEventListener("click", function () {
        if (global.StudyEngine && typeof global.StudyEngine.openFlashcards === "function") {
          global.StudyEngine.openFlashcards("", selectedWeek, "sab");
        } else if (global.QuizEngine && typeof global.QuizEngine.renderFlashcardsView === "function") {
          global.QuizEngine.renderFlashcardsView(container, "", selectedWeek, "sab");
        }
      });
    }

    // Saturday Similar Questions (from previous misses)
    var satSimBtn = container.querySelector("[data-sat-similar]");
    if (satSimBtn) {
      satSimBtn.addEventListener("click", function () {
        var wkArg = this.getAttribute("data-sat-similar");
        var wkVal = wkArg && wkArg !== "all" ? Number(wkArg) : null;
        if (global.QuizEngine && typeof global.QuizEngine.launchSaturdaySimilarSession === "function") {
          global.QuizEngine.launchSaturdaySimilarSession(container, wkVal, function () {
            render(container, api);
          }, "Voltar ao Caderno de Sábado");
        }
      });
    }
  }

  function render(container, api) {
    loadSavedUiState();
    var orderedAreas = getOrderedAreas(api);

    var weekSegHtml = [1, 2, 3, 4].map(function (w) {
      var act = selectedWeek === w ? "is-active" : "";
      return '<button type="button" class="seg-btn ' + act + '" data-resumo-week="' + w + '" title="Semana ' + w + '" aria-pressed="' + (selectedWeek === w ? "true" : "false") + '">S' + w + "</button>";
    }).join("");

    var dayBarHtml = DAYS.map(function (d) {
      var act = selectedDay === d.id ? "is-active" : "";
      var satClass = d.id === "sab" ? "is-sat" : "";
      var labelTxt = d.id === "sab" ? "Sábado · 4 Áreas" : d.shortLabel;
      return (
        '<button type="button" role="tab" aria-selected="' + (selectedDay === d.id ? "true" : "false") + '" class="resumo-day-btn ' + act + " " + satClass + '" data-resumo-day="' + esc(d.id) + '" title="' + esc(d.fullLabel) + '">' +
        '  <span class="resumo-day-short">' + esc(labelTxt) + "</span>" +
        "</button>"
      );
    }).join("");

    var depthSegHtml =
      '<div class="seg-control" title="Modo de leitura dos resumos">' +
      '  <button type="button" class="seg-btn ' + (selectedDepth === "completo" ? "is-active" : "") + '" data-resumo-depth="completo" aria-pressed="' + (selectedDepth === "completo" ? "true" : "false") + '">Completo</button>' +
      '  <button type="button" class="seg-btn ' + (selectedDepth === "rapido" ? "is-active" : "") + '" data-resumo-depth="rapido" aria-pressed="' + (selectedDepth === "rapido" ? "true" : "false") + '">Rápido</button>' +
      "</div>";

    var bodyHtml = selectedDay === "sab"
      ? renderSaturdayView(container, api, orderedAreas)
      : renderWeekdayView(container, api, orderedAreas);

    var readingBarHtml =
      '<div class="resumo-reading-bar" id="resumo-reading-bar" role="toolbar" aria-label="Preferências visuais de leitura"' + (hideReadingBar ? " hidden" : "") + ">" +
      '  <div class="read-ctrl-group">' +
      '    <span class="small-txt muted">Texto:</span>' +
      '    <button type="button" class="read-ctrl-btn ' + (readingFontSize === "sm" ? "is-active" : "") + '" data-read-fs="sm" aria-pressed="' + (readingFontSize === "sm" ? "true" : "false") + '" title="Fonte compacta">A-</button>' +
      '    <button type="button" class="read-ctrl-btn ' + (readingFontSize === "md" ? "is-active" : "") + '" data-read-fs="md" aria-pressed="' + (readingFontSize === "md" ? "true" : "false") + '" title="Fonte padrão confortável">A</button>' +
      '    <button type="button" class="read-ctrl-btn ' + (readingFontSize === "lg" ? "is-active" : "") + '" data-read-fs="lg" aria-pressed="' + (readingFontSize === "lg" ? "true" : "false") + '" title="Fonte ampliada">A+</button>' +
      "  </div>" +
      '  <div class="read-ctrl-group">' +
      '    <span class="small-txt muted">Largura:</span>' +
      '    <button type="button" class="read-ctrl-btn ' + (readingWidth === "compacto" ? "is-active" : "") + '" data-read-wd="compacto">Compacto</button>' +
      '    <button type="button" class="read-ctrl-btn ' + (readingWidth === "confortavel" ? "is-active" : "") + '" data-read-wd="confortavel">Confortável</button>' +
      '    <button type="button" class="read-ctrl-btn ' + (readingWidth === "amplo" ? "is-active" : "") + '" data-read-wd="amplo">Amplo</button>' +
      "  </div>" +
      '  <div class="read-ctrl-group">' +
      '    <span class="small-txt muted">Siglas:</span>' +
      '    <button type="button" class="read-ctrl-btn ' + (acronymMode === "auto" ? "is-active" : "") + '" data-read-ac="auto" title="Mostra automaticamente no início do tema e oculta depois (com botão para reabrir)">Auto</button>' +
      '    <button type="button" class="read-ctrl-btn ' + (acronymMode === "always" ? "is-active" : "") + '" data-read-ac="always">Sempre</button>' +
      '    <button type="button" class="read-ctrl-btn ' + (acronymMode === "hidden" ? "is-active" : "") + '" data-read-ac="hidden">Ocultar</button>' +
      "  </div>" +
      '  <div class="read-ctrl-group">' +
      '    <span class="small-txt muted">Visão:</span>' +
      '    <button type="button" class="read-ctrl-btn ' + (layoutMode === "auto" ? "is-active" : "") + '" data-read-lm="auto" title="Detecta automaticamente PC horizontal ou tela vertical">Auto</button>' +
      '    <button type="button" class="read-ctrl-btn ' + (layoutMode === "vertical" ? "is-active" : "") + '" data-read-lm="vertical" title="Layout otimizado para tela vertical (gráfico no topo + abas 2x2)">▯ Vertical</button>' +
      '    <button type="button" class="read-ctrl-btn ' + (layoutMode === "split" ? "is-active" : "") + '" data-read-lm="split" title="Split-Pane lado a lado no PC">▭ Split PC</button>' +
      '    <button type="button" class="read-ctrl-btn ' + (layoutMode === "stacked" ? "is-active" : "") + '" data-read-lm="stacked">Empilhado</button>' +
      "  </div>" +
      '  <div class="read-ctrl-group">' +
      '    <button type="button" class="read-ctrl-btn" data-resumo-collapse-all="1">⊟ Recolher áreas</button>' +
      '    <button type="button" class="read-ctrl-btn" data-resumo-expand-all="1">⊞ Expandir áreas</button>' +
      '    <button type="button" class="read-ctrl-btn" data-resumo-toggle-rbar="1" title="Ocultar barra de configurações" aria-label="Ocultar barra de configurações">✕</button>' +
      "  </div>" +
      "</div>";

    var pageReadingCls = "resumo-page is-fs-" + esc(readingFontSize) + " is-sp-" + esc(readingSpacing) + " is-font-" + esc(readingFontFamily) + " is-wd-" + esc(readingWidth) + (layoutMode === "stacked" ? " is-layout-stacked" : "") + (layoutMode === "vertical" ? " is-layout-vertical" : "");
    var activeDayObj = { fullLabel: "Segunda-feira" };
    for (var di = 0; di < DAYS.length; di++) {
      if (DAYS[di].id === selectedDay) {
        activeDayObj = DAYS[di];
        break;
      }
    }

    container.innerHTML =
      '<div class="' + pageReadingCls + '">' +
      '  <div class="resumo-controls">' +
      '    <div class="resumo-focus-context" aria-label="Dia e semana em foco">' +
      '      <span class="resumo-focus-pill">Semana ' + selectedWeek + "</span>" +
      '      <span class="resumo-focus-sep" aria-hidden="true">·</span>' +
      '      <span class="resumo-focus-day">' + esc(activeDayObj.fullLabel) + "</span>" +
      "    </div>" +
      '    <div class="resumo-top-row">' +
      '      <h2 class="resumo-main-title">Resumos de Estudo <span class="resumo-week-label">· Semana ' + selectedWeek + "</span></h2>" +
      '      <div class="resumo-head-tools">' +
      '        <div class="seg-control">' + weekSegHtml + "</div>" +
      depthSegHtml +
      '        <button type="button" class="btn btn-sm btn-ghost' + (hideReadingBar ? "" : " is-active") + '" data-resumo-toggle-rbar="1" aria-expanded="' + (hideReadingBar ? "false" : "true") + '" aria-controls="resumo-reading-bar" title="Mostrar ou ocultar opções de Texto, Largura, Siglas e Visão">' + (hideReadingBar ? "⚙ Mostrar config." : "⚙ Ocultar config.") + "</button>" +
      '        <button type="button" class="btn btn-sm btn-ghost" data-resumo-print="1" title="Imprimir ou Salvar em PDF">PDF</button>' +
      "      </div>" +
      "    </div>" +
      '    <div class="resumo-day-bar" role="tablist" aria-label="Dias de estudo">' +
      dayBarHtml +
      "    </div>" +
      readingBarHtml +
      "  </div>" +
      bodyHtml +
      "</div>";

    bindEvents(container, api);
  }

  R.registerTabPlugin({
    id: "resumos_diarios",
    label: "Resumos",
    primary: false,
    embeddedInHub: true,
    render: render
  });
})(window);
