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
  var satExpandAll = false;
  var PREF_KEY = "clinmed_resumos_ui_v1";
  var MARKS_KEY = "clinmed_resumo_marks_v1";
  var lastSelectionDraft = null;
  var activeAnnotContainer = null;
  var selectionBound = false;
  var fmtStatusMessage = "Selecione um trecho do texto abaixo para marcar em negrito, sublinhado ou destaque.";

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
    } catch (e) {}
  }

  function saveUiState() {
    try {
      if (!global.localStorage) return;
      global.localStorage.setItem(PREF_KEY, JSON.stringify({
        w: selectedWeek,
        d: selectedDay,
        f: selectedAreaFilter,
        dp: selectedDepth
      }));
    } catch (e) {}
  }

  loadSavedUiState();

  function loadSavedMarks() {
    try {
      if (!global.localStorage) return [];
      var raw = global.localStorage.getItem(MARKS_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveMarks(list) {
    try {
      if (!global.localStorage) return;
      global.localStorage.setItem(MARKS_KEY, JSON.stringify(list || []));
      if (typeof global.CustomEvent === "function" && typeof global.dispatchEvent === "function") {
        global.dispatchEvent(new global.CustomEvent("clinmed:marks-changed", { detail: list || [] }));
      }
    } catch (e) {}
  }

  function findAnnotTopicId(node, boundaryEl) {
    var cur = node;
    while (cur && cur !== boundaryEl) {
      if (cur.nodeType === 1 && typeof cur.getAttribute === "function") {
        var tid = cur.getAttribute("data-annot-topic");
        if (tid) return tid;
      }
      cur = cur.parentNode;
    }
    return "";
  }

  function captureSelectionDraft(container) {
    try {
      if (typeof global.getSelection !== "function" || !container) return null;
      var sel = global.getSelection();
      if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return null;
      var txt = String(sel.toString() || "").replace(/\s+/g, " ").trim();
      if (txt.length < 2 || txt.length > 260) return null;
      var tid = findAnnotTopicId(sel.anchorNode, container);
      if (!tid) return null;
      lastSelectionDraft = { topicId: tid, text: txt };
      return lastSelectionDraft;
    } catch (e) {
      return null;
    }
  }

  function applySavedMarks(container) {
    try {
      if (!container || typeof container.querySelectorAll !== "function") return;
      if (typeof document === "undefined" || typeof document.createTreeWalker !== "function" || typeof NodeFilter === "undefined") return;
      var marks = loadSavedMarks();
      if (!marks.length) return;
      var roots = container.querySelectorAll("[data-annot-topic]");
      var rootById = {};
      var i;
      for (i = 0; i < roots.length; i++) {
        var idAttr = roots[i].getAttribute("data-annot-topic");
        if (idAttr) rootById[idAttr] = roots[i];
      }
      for (i = 0; i < marks.length; i++) {
        var mk = marks[i];
        if (!mk || !mk.topicId || !mk.text) continue;
        var root = rootById[mk.topicId];
        if (!root) continue;
        var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
        var textNode;
        while ((textNode = walker.nextNode())) {
          var parentEl = textNode.parentNode;
          if (!parentEl || parentEl.nodeType !== 1) continue;
          var pTag = String(parentEl.tagName || "").toUpperCase();
          if (pTag === "BUTTON" || pTag === "SUMMARY" || pTag === "INPUT" || pTag === "SCRIPT" || pTag === "STYLE" || pTag === "A") continue;
          var val = textNode.nodeValue || "";
          var idx = val.indexOf(mk.text);
          if (idx === -1) continue;
          var targetNode = idx > 0 ? textNode.splitText(idx) : textNode;
          if (targetNode.nodeValue.length > mk.text.length) {
            targetNode.splitText(mk.text.length);
          }
          var wrapperTag = mk.style === "bold" ? "strong" : (mk.style === "underline" ? "u" : "mark");
          var wrapperCls = mk.style === "bold" ? "user-fmt-bold" : (mk.style === "underline" ? "user-fmt-underline" : "user-fmt-mark");
          var wrapEl = document.createElement(wrapperTag);
          wrapEl.className = wrapperCls;
          wrapEl.setAttribute("data-user-mark", "1");
          targetNode.parentNode.replaceChild(wrapEl, targetNode);
          wrapEl.appendChild(targetNode);
          break;
        }
      }
    } catch (e) {}
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatReferenceHtml(refStr) {
    var safe = esc(refStr);
    safe = safe.replace(
      /PMID:\s*(\d+)/g,
      '<a class="ref-link" href="https://pubmed.ncbi.nlm.nih.gov/$1/" target="_blank" rel="noopener noreferrer">PMID: $1 ↗</a>'
    );
    safe = safe.replace(
      /NBK(\d+)/g,
      '<a class="ref-link" href="https://www.ncbi.nlm.nih.gov/books/NBK$1/" target="_blank" rel="noopener noreferrer">NBK$1 ↗</a>'
    );
    var raw = String(refStr || "");
    if (/^UpToDate\b/i.test(raw)) {
      safe += ' <a class="ref-link" href="https://www.uptodate.com/contents/search" target="_blank" rel="noopener noreferrer">UpToDate ↗</a>';
    } else if (/^DATASUS\b/i.test(raw)) {
      safe += ' <a class="ref-link" href="https://datasus.saude.gov.br/informacoes-de-saude-tabnet/" target="_blank" rel="noopener noreferrer">DATASUS TABNET ↗</a>';
    }
    return safe;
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
    var safe = String(str || "");
    if (typeof safe.normalize === "function") {
      return safe
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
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

  var DIDACTIC_TOKEN_RE =
    /\b(nunca|Nunca|NUNCA|proibido|Proibido|PROIBIDO|proibida|Proibida|PROIBIDA|contraindicado|Contraindicado|CONTRAINDICADO|contraindicada|Contraindicada|CONTRAINDICADA|imediata|Imediata|IMEDIATA|imediato|Imediato|IMEDIATO|emergência|Emergência|EMERGÊNCIA|1ª\s+(?:linha|medida|MEDIDA|escolha)|regra\s+de\s+ouro)\b|((?:(?:≥|≤|≈|~|&lt;|&gt;)\s*)?\d+(?:[.,–-]\d+)*(?:\s*(?:a|e|ou|x|×)\s*\d+(?:[.,]\d+)*)?\s*(?:mmHg|mg\/dL|mEq\/L|mOsm\/kg|mL\/min(?:\/1,73\s*m²)?|mL\/kg(?:\/h|\/dia)?|g\/dL|g\/dia|g\/g|UI\/L|UI\/kg(?:\/dia|\/h)?|mUI\/L|mcg\/kg\/dia|pg\/mL|ng\/mL|U\/L|irpm|bpm|ms|cm|kg\/m²|horas?|dias?|semanas?|meses?|%)\b|(?:≥|≤|&lt;|&gt;)\s*\d+(?:[.,–-]\d+)*(?:\s*[×x])?|\b(?:CURB-65|CHA2DS2-VASc|TI-RADS(?:\s*\d)?|KDIGO\s*[1-3]|GOLD\s*[1-4ABE]+|Bethesda\s*[I-VI]+|G[1-5]A[1-3]|HbA1c|FEVE|TFGe?|PaCO₂|PaO₂|SatO₂|HCO₃⁻|LDL-?c?|TSAT|FENa|FEUreia)\b)|\b(SBC\s*202[0-6]|SBD\s*202[0-6](?:–202[0-6])?|KDIGO(?:\s*2024|\s*AKI|\s*CKD)?|GINA(?:\s*202[4-5])?|GOLD(?:\s*202[4-5])?|SBPT(?:\s*202[0-5])?|SBEM|SBN(?:\s*202[0-6])?|ABESO|CONITEC|Braunwald|SOCESP|Hampton|Guyton(?:\s*&amp;\s*Hall)?|West|Murray\s*&amp;\s*Nadel|Lúcio\s*Vilar|Williams|Riella|Brenner\s*&amp;\s*Rector|Harrison|Goldman-Cecil|Porto\s*&amp;\s*Porto)\b/g;

  var CLIN_TERM_RE =
    /\b([A-ZÁÀÂÃÉÊÍÓÔÕÚÇ][a-záàâãéêíóôõúç]+(?:\s+(?:de|da|do|das|dos|e|em|com|por|para|[A-ZÁÀÂÃÉÊÍÓÔÕÚÇ][a-záàâãéêíóôõúç-]{2,})){1,5}\s*\([A-ZÁÀÂÃÉÊÍÓÔÕÚÇ]{2,8}(?:[0-9]{0,2}|\/[A-Z]{2,5}|[a-z]{0,2})\))/g;

  function replaceOutsideTags(html, regex, replacer) {
    var parts = String(html || "").split(/(<[^>]+>)/);
    for (var i = 0; i < parts.length; i += 2) {
      parts[i] = parts[i].replace(regex, replacer);
    }
    return parts.join("");
  }

  function formatDidacticHtml(str) {
    var out = esc(str);
    out = out.replace(/\*\*([^*\n]{2,120})\*\*/g, "<strong>$1</strong>");
    out = out.replace(/__([^_\n]{2,120})__/g, '<u class="user-fmt-underline">$1</u>');
    out = replaceOutsideTags(out, CLIN_TERM_RE, '<u class="clin-term">$1</u>');
    out = replaceOutsideTags(out, DIDACTIC_TOKEN_RE, function (match, warnGrp, valGrp, refGrp) {
      if (warnGrp) return '<strong class="clin-warn">' + match + "</strong>";
      if (valGrp) return '<strong class="clin-val">' + match + "</strong>";
      if (refGrp) return '<span class="clin-ref">' + match + "</span>";
      return match;
    });
    return out;
  }

  var ABBREV_END_RE = /\b(?:ex|etc|vs|ed|obs|cap|art|fig|tab|prof|dr|dra|sr|sra|vol|aprox|min|max|seg|ter|qua|qui|sex|sab|dom|jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez|pp|no|nr|ref|pag)$/i;

  function splitIntoSentences(text) {
    var clean = String(text || "").trim();
    if (!clean) return [];
    var out = [];
    var start = 0;
    for (var i = 0; i < clean.length - 2; i++) {
      var ch = clean[i];
      if (ch !== "." && ch !== "!" && ch !== "?") continue;
      if (clean[i + 1] !== " ") continue;
      var nextChar = clean[i + 2];
      if (!/[A-ZÁÀÂÃÉÊÍÓÔÕÚÇ0-9(]/.test(nextChar)) continue;
      var before = clean.slice(start, i);
      var lastWordMatch = /([A-Za-zÀ-ÖØ-öø-ÿ]+)$/.exec(before);
      var lastWord = lastWordMatch ? lastWordMatch[1] : "";
      if (ch === ".") {
        if (lastWord.length <= 1 && !/^(?:I|V|X)$/.test(lastWord)) continue;
        if (ABBREV_END_RE.test(lastWord)) continue;
        if (i > 0 && /\d/.test(clean[i - 1]) && /\d/.test(nextChar)) continue;
      }
      out.push(clean.slice(start, i + 1).trim());
      start = i + 2;
    }
    var tail = clean.slice(start).trim();
    if (tail) out.push(tail);
    return out;
  }

  function renderInlineListItemHtml(rawItem) {
    var item = String(rawItem || "").replace(/^\(\d+\)\s+/, "").trim();
    item = item.replace(/;\s*$/, ".");
    var colonMatch = /^([^:]{2,70}):\s*([\s\S]+)$/.exec(item);
    if (colonMatch) {
      return "<li><strong>" + formatDidacticHtml(colonMatch[1].trim()) + ":</strong> " + formatDidacticHtml(colonMatch[2].trim()) + "</li>";
    }
    var dashMatch = /^([^—]{2,60})\s+—\s+([\s\S]+)$/.exec(item);
    if (dashMatch) {
      return "<li><strong>" + formatDidacticHtml(dashMatch[1].trim()) + "</strong> — " + formatDidacticHtml(dashMatch[2].trim()) + "</li>";
    }
    return "<li>" + formatDidacticHtml(item) + "</li>";
  }

  function formatParagraphsHtml(rawStr, pClass) {
    var txt = String(rawStr || "").trim();
    if (!txt) return "";
    var hasNumberedList = /\(1\)\s/.test(txt) && /\(2\)\s/.test(txt);
    if (hasNumberedList) {
      txt = txt.replace(/(?::|;|,)?\s*(?=\(\d+\)\s)/g, "\n");
    }
    var rawBlocks = txt.split(/\n+/);
    var outHtml = "";
    var listBuffer = [];
    var clsAttr = pClass ? ' class="' + esc(pClass) + '"' : "";

    function flushList() {
      if (!listBuffer.length) return;
      outHtml += '<ul class="didactic-inline-list">' + listBuffer.map(renderInlineListItemHtml).join("") + "</ul>";
      listBuffer = [];
    }

    for (var i = 0; i < rawBlocks.length; i++) {
      var blk = rawBlocks[i].trim();
      if (!blk) continue;
      if (/^\(\d+\)\s/.test(blk)) {
        listBuffer.push(blk);
        continue;
      }
      flushList();
      var sents = splitIntoSentences(blk);
      if (sents.length <= 2) {
        outHtml += "<p" + clsAttr + ">" + formatDidacticHtml(blk) + "</p>";
      } else {
        for (var k = 0; k < sents.length; k += 2) {
          outHtml += "<p" + clsAttr + ">" + formatDidacticHtml(sents.slice(k, k + 2).join(" ")) + "</p>";
        }
      }
    }
    flushList();
    return outHtml;
  }

  function renderClinicalCaseHtml(rawExample) {
    var txt = String(rawExample || "");
    var splitMatch = /\s+(?=(?:Raciocínio:|Conduta\b|Diagnóstico:|Prescrição\b|Qual\s+(?:é|deve|a\s+)|Após\s+excluir|Calculando\b))/.exec(txt);
    if (!splitMatch || splitMatch.index < 40 || txt.length - splitMatch.index < 30) {
      return '<div class="didactic-case">' + formatParagraphsHtml(txt) + "</div>";
    }
    var vignette = txt.slice(0, splitMatch.index).trim();
    var answer = txt.slice(splitMatch.index).trim();
    return (
      '<div class="didactic-case">' +
      formatParagraphsHtml(vignette, "case-vignette") +
      '  <details class="case-reveal">' +
      '    <summary class="case-reveal-btn">Revelar Raciocínio &amp; Conduta</summary>' +
      '    <div class="case-answer">' + formatParagraphsHtml(answer) + "</div>" +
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

    var semiologyDrawer = guide.semiology
      ? '<details class="didactic-drawer">' +
        '  <summary>Na Beira do Leito (Semiologia &amp; Exames)</summary>' +
        '  <div class="didactic-drawer-body">' + formatParagraphsHtml(guide.semiology) + "</div>" +
        "</details>"
      : "";

    var caseDrawer = guide.clinicalExample
      ? '<details class="didactic-drawer">' +
        '  <summary>Mini-Caso Clínico Guiado (Prática Ativa)</summary>' +
        '  <div class="didactic-drawer-body">' + renderClinicalCaseHtml(guide.clinicalExample) + "</div>" +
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

    return (
      '<div class="didactic-guide">' +
      (guide.concept
        ? '<div class="didactic-sec"><h5 class="didactic-sec-title">Entendendo do Zero</h5>' + formatParagraphsHtml(guide.concept) + "</div>"
        : "") +
      figAfterConcept.map(renderInlineFigureHtml).join("") +
      (guide.physiology
        ? '<div class="didactic-sec"><h5 class="didactic-sec-title">Fisiopatologia Passo a Passo</h5>' + formatParagraphsHtml(guide.physiology) + "</div>"
        : "") +
      figAfterPhys.map(renderInlineFigureHtml).join("") +
      stepsHtml +
      figAfterReason.map(renderInlineFigureHtml).join("") +
      semiologyDrawer +
      caseDrawer +
      glossaryDrawer +
      (guide.sources
        ? '<div class="didactic-sources"><strong>Referências bibliográficas base:</strong> ' + esc(guide.sources) + "</div>"
        : "") +
      "</div>"
    );
  }

  function renderTopicBoxHtml(topic, api, startOpen, fallbackImgs, seenFigSrcs) {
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

    var bodyContent = "";
    if (guide && selectedDepth === "completo") {
      var leadHtml = topic.summary
        ? '<div class="didactic-lead">' + formatParagraphsHtml(topic.summary) + "</div>"
        : "";
      var bulletsDrawer = hasBullets
        ? '<details class="didactic-drawer">' +
          "  <summary>Pontos-Chave &amp; Diretrizes (" + topic.bullets.length + " itens)</summary>" +
          '  <div class="didactic-drawer-body">' + bulletsList + "</div>" +
          "</details>"
        : "";
      bodyContent = leadHtml + renderDidacticGuideHtml(guide, fallbackImgs, seenFigSrcs) + bulletsDrawer + alertHtml;
    } else {
      var summaryBlock = topic.summary ? formatParagraphsHtml(topic.summary, "topic-summary") : "";
      var peekGuide = guide
        ? '<details class="didactic-peek">' +
          "  <summary>Abrir explicação completa (Primeiro Contato)</summary>" +
          renderDidacticGuideHtml(guide, fallbackImgs, seenFigSrcs) +
          "</details>"
        : "";
      bodyContent = summaryBlock + bulletsList + alertHtml + peekGuide;
    }

    return (
      '<details class="resumo-topic-acc' + (done ? " is-topic-done" : "") + '"' + (startOpen ? " open" : "") + ' data-resumo-acc="' + esc(topic.id) + '">' +
      '  <summary class="resumo-topic-acc-head">' +
      '    <input type="checkbox" class="resumo-topic-cb" data-resumo-topic-done="' + esc(topic.id) + '" ' + (done ? "checked" : "") + ' title="Marcar tópico como estudado" />' +
      '    <div class="resumo-topic-acc-title-wrap">' +
      '      <h4 class="resumo-topic-title">' + esc(topic.title) + "</h4>" +
      (topic.summary ? '<span class="resumo-topic-preview">' + esc(topic.summary) + "</span>" : "") +
      "    </div>" +
      '    <div class="resumo-topic-badges">' + tagPill + donePill + '<span class="resumo-acc-chevron">▾</span></div>' +
      "  </summary>" +
      '  <div class="resumo-topic-acc-body" data-annot-topic="' + esc(topic.id) + '">' +
      bodyContent +
      "  </div>" +
      "</details>"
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

      return (
        '<section class="panel resumo-card" style="border-top: 4px solid ' + esc(area.color) + '">' +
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
        '      <button type="button" class="btn btn-sm btn-primary" data-resumo-q10="' + esc(area.id) + '">Treinar 10 Questões</button>' +
        '      <button type="button" class="btn btn-sm btn-ghost" data-resumo-fc-day="' + esc(area.id) + '">Flashcards do Dia (' + dayFcCount + ")</button>" +
        '      <button type="button" class="btn btn-sm btn-ghost" data-resumo-open-week="' + esc(area.id) + '">Abrir Semana Completa</button>' +
        "    </div>" +
        "  </div>" +
        '  <div class="resumo-topics-list">' +
        (function () {
          var seenDayFigs = {};
          return matchedTopics.map(function (t, idx) {
            var fb = (!hasMappedFigs && idx === 0) ? week.images : null;
            return renderTopicBoxHtml(t, api, idx === 0, fb, seenDayFigs);
          }).join("");
        })() +
        "  </div>" +
        tableSection +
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
      var seenSatFigs = {};
      return (
        '<section id="sat-area-' + esc(area.id) + '" class="panel resumo-area-block" style="border-left: 5px solid ' + esc(area.color) + '">' +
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
        '      <button type="button" class="btn btn-sm btn-ghost" data-resumo-open-week="' + esc(area.id) + '">Abrir Semana no Roadmap</button>' +
        "    </div>" +
        "  </div>" +
        practicalHtml +
        '<div class="resumo-topics-list">' +
        regularSatTopics.map(function (t, topicIdx) {
          var fb = (!hasMappedSatFigs && topicIdx === 0) ? week.images : null;
          return renderTopicBoxHtml(t, api, satExpandAll || (areaIdx === 0 && topicIdx === 0), fb, seenSatFigs);
        }).join("") +
        "</div>" +
        (courseSatTopics.length
          ? '<div class="course-track-section">' +
            '  <div class="course-track-head"><span class="course-ecg-pill">Curso Diário Progressivo</span> <strong>Fundamentos Fisiológicos do ECG (5 Aulas da Semana ' + selectedWeek + ")</strong></div>" +
            '  <div class="resumo-topics-list">' +
            courseSatTopics.map(function (t, cIdx) {
              return renderTopicBoxHtml(t, api, satExpandAll, null, seenSatFigs);
            }).join("") +
            "  </div>" +
            "</div>"
          : "") +
        tablesHtml +
        pearlsHtml +
        renderExtractedExcerptsDrawerHtml(week.extractedExcerpts) +
        renderChecklistHtml(satTasks) +
        refsHtml +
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
        if (global.QuizEngine && typeof global.QuizEngine.renderFlashcardsView === "function") {
          global.QuizEngine.renderFlashcardsView(container, areaId, selectedWeek, selectedDay);
        }
      });
    }

    var allDayFcBtn = container.querySelector("[data-resumo-fc-all-day]");
    if (allDayFcBtn) {
      allDayFcBtn.addEventListener("click", function () {
        if (global.QuizEngine && typeof global.QuizEngine.renderFlashcardsView === "function") {
          global.QuizEngine.renderFlashcardsView(container, "", selectedWeek, selectedDay);
        }
      });
    }

    // Saturday Flashcards SRS launcher
    var fcBtn = container.querySelector("[data-sat-flashcards]");
    if (fcBtn) {
      fcBtn.addEventListener("click", function () {
        if (global.QuizEngine && typeof global.QuizEngine.renderFlashcardsView === "function") {
          global.QuizEngine.renderFlashcardsView(container, "", selectedWeek, "sab");
        }
      });
    }

    // Study Formatting Toolbar (Bold / Underline / Highlight / Clear)
    activeAnnotContainer = container;
    if (!selectionBound && typeof document !== "undefined" && typeof document.addEventListener === "function") {
      selectionBound = true;
      document.addEventListener("selectionchange", function () {
        if (activeAnnotContainer) captureSelectionDraft(activeAnnotContainer);
      });
    }
    var fmtBtns = container.querySelectorAll("[data-fmt-action]");
    for (i = 0; i < fmtBtns.length; i++) {
      fmtBtns[i].addEventListener("mousedown", function (ev) {
        captureSelectionDraft(container);
        if (ev && typeof ev.preventDefault === "function") ev.preventDefault();
      });
      fmtBtns[i].addEventListener("click", function () {
        var action = this.getAttribute("data-fmt-action") || "";
        var statusEl = container.querySelector("#resumo-fmt-status");
        if (action === "clear") {
          var visibleEls = container.querySelectorAll("[data-annot-topic]");
          var visibleSet = {};
          var v;
          for (v = 0; v < visibleEls.length; v++) {
            var vt = visibleEls[v].getAttribute("data-annot-topic");
            if (vt) visibleSet[vt] = true;
          }
          var existing = loadSavedMarks();
          var remaining = existing.filter(function (item) {
            return !(item && visibleSet[item.topicId]);
          });
          saveMarks(remaining);
          lastSelectionDraft = null;
          fmtStatusMessage = "Marcações dos tópicos visíveis removidas.";
          render(container, api);
          return;
        }
        var draft = captureSelectionDraft(container) || lastSelectionDraft;
        if (!draft || !draft.topicId || !draft.text) {
          fmtStatusMessage = "Selecione primeiro uma palavra ou frase dentro do resumo.";
          if (statusEl) statusEl.textContent = fmtStatusMessage;
          return;
        }
        var list = loadSavedMarks().filter(function (item) {
          return !(item && item.topicId === draft.topicId && item.text === draft.text);
        });
        list.push({ topicId: draft.topicId, text: draft.text, style: action });
        saveMarks(list);
        var styleLabel = action === "bold" ? "Negrito" : (action === "underline" ? "Sublinhado" : "Destaque");
        fmtStatusMessage = styleLabel + ' aplicado em: "' + (draft.text.length > 44 ? draft.text.slice(0, 44) + "..." : draft.text) + '"';
        lastSelectionDraft = null;
        render(container, api);
      });
    }
  }

  function render(container, api) {
    loadSavedUiState();

  function loadSavedMarks() {
    try {
      if (!global.localStorage) return [];
      var raw = global.localStorage.getItem(MARKS_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveMarks(list) {
    try {
      if (!global.localStorage) return;
      global.localStorage.setItem(MARKS_KEY, JSON.stringify(list || []));
      if (typeof global.CustomEvent === "function" && typeof global.dispatchEvent === "function") {
        global.dispatchEvent(new global.CustomEvent("clinmed:marks-changed", { detail: list || [] }));
      }
    } catch (e) {}
  }

  function findAnnotTopicId(node, boundaryEl) {
    var cur = node;
    while (cur && cur !== boundaryEl) {
      if (cur.nodeType === 1 && typeof cur.getAttribute === "function") {
        var tid = cur.getAttribute("data-annot-topic");
        if (tid) return tid;
      }
      cur = cur.parentNode;
    }
    return "";
  }

  function captureSelectionDraft(container) {
    try {
      if (typeof global.getSelection !== "function" || !container) return null;
      var sel = global.getSelection();
      if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return null;
      var txt = String(sel.toString() || "").replace(/\s+/g, " ").trim();
      if (txt.length < 2 || txt.length > 260) return null;
      var tid = findAnnotTopicId(sel.anchorNode, container);
      if (!tid) return null;
      lastSelectionDraft = { topicId: tid, text: txt };
      return lastSelectionDraft;
    } catch (e) {
      return null;
    }
  }

  function applySavedMarks(container) {
    try {
      if (!container || typeof container.querySelectorAll !== "function") return;
      if (typeof document === "undefined" || typeof document.createTreeWalker !== "function" || typeof NodeFilter === "undefined") return;
      var marks = loadSavedMarks();
      if (!marks.length) return;
      var roots = container.querySelectorAll("[data-annot-topic]");
      var rootById = {};
      var i;
      for (i = 0; i < roots.length; i++) {
        var idAttr = roots[i].getAttribute("data-annot-topic");
        if (idAttr) rootById[idAttr] = roots[i];
      }
      for (i = 0; i < marks.length; i++) {
        var mk = marks[i];
        if (!mk || !mk.topicId || !mk.text) continue;
        var root = rootById[mk.topicId];
        if (!root) continue;
        var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
        var textNode;
        while ((textNode = walker.nextNode())) {
          var parentEl = textNode.parentNode;
          if (!parentEl || parentEl.nodeType !== 1) continue;
          var pTag = String(parentEl.tagName || "").toUpperCase();
          if (pTag === "BUTTON" || pTag === "SUMMARY" || pTag === "INPUT" || pTag === "SCRIPT" || pTag === "STYLE" || pTag === "A") continue;
          var val = textNode.nodeValue || "";
          var idx = val.indexOf(mk.text);
          if (idx === -1) continue;
          var targetNode = idx > 0 ? textNode.splitText(idx) : textNode;
          if (targetNode.nodeValue.length > mk.text.length) {
            targetNode.splitText(mk.text.length);
          }
          var wrapperTag = mk.style === "bold" ? "strong" : (mk.style === "underline" ? "u" : "mark");
          var wrapperCls = mk.style === "bold" ? "user-fmt-bold" : (mk.style === "underline" ? "user-fmt-underline" : "user-fmt-mark");
          var wrapEl = document.createElement(wrapperTag);
          wrapEl.className = wrapperCls;
          wrapEl.setAttribute("data-user-mark", "1");
          targetNode.parentNode.replaceChild(wrapEl, targetNode);
          wrapEl.appendChild(targetNode);
          break;
        }
      }
    } catch (e) {}
  }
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

    container.innerHTML =
      '<div class="resumo-page">' +
      '  <div class="resumo-controls">' +
      '    <div class="resumo-top-row">' +
      '      <h2 class="resumo-main-title">Resumos de Estudo <span class="resumo-week-label">· Semana ' + selectedWeek + "</span></h2>" +
      '      <div class="resumo-head-tools">' +
      '        <div class="seg-control">' + weekSegHtml + "</div>" +
      depthSegHtml +
      '        <button type="button" class="btn btn-sm btn-ghost" data-resumo-print="1" title="Imprimir ou Salvar em PDF">PDF</button>' +
      "      </div>" +
      "    </div>" +
      '    <div class="resumo-day-bar" role="tablist" aria-label="Dias de estudo">' +
      dayBarHtml +
      "    </div>" +
      '    <div class="resumo-format-bar" role="toolbar" aria-label="Formatação de estudo no resumo">' +
      '      <span class="resumo-format-lbl">Anotar seleção:</span>' +
      '      <button type="button" class="btn btn-sm btn-ghost fmt-btn" data-fmt-action="bold" title="Aplicar negrito ao trecho selecionado"><strong>B</strong> Negrito</button>' +
      '      <button type="button" class="btn btn-sm btn-ghost fmt-btn" data-fmt-action="underline" title="Aplicar sublinhado ao trecho selecionado"><u>U</u> Sublinhado</button>' +
      '      <button type="button" class="btn btn-sm btn-ghost fmt-btn" data-fmt-action="highlight" title="Destacar trecho selecionado">✦ Destacar</button>' +
      '      <button type="button" class="btn btn-sm btn-ghost fmt-btn" data-fmt-action="clear" title="Limpar marcações nos tópicos visíveis">↺ Limpar marcações</button>' +
      '      <span class="small-txt muted resumo-fmt-status" id="resumo-fmt-status">' + esc(fmtStatusMessage) + "</span>" +
      "    </div>" +
      "  </div>" +
      bodyHtml +
      "</div>";

    applySavedMarks(container);
    bindEvents(container, api);
  }

  R.registerTabPlugin({
    id: "resumos_diarios",
    label: "Resumos",
    primary: true,
    render: render
  });
})(window);
