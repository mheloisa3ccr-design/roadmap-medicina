/**
 * formatters.js — Utilitários compartilhados de formatação didática, sanitização HTML e rolagem (ES2017)
 * Baixo acoplamento e alta coesão: reutilizado por engine.js e plugins OCP sem duplicação de lógica.
 */
(function (global) {
  "use strict";

  var DIDACTIC_TOKEN_RE =
    /\b(nunca|Nunca|NUNCA|proibido|Proibido|PROIBIDO|proibida|Proibida|PROIBIDA|contraindicado|Contraindicado|CONTRAINDICADO|contraindicada|Contraindicada|CONTRAINDICADA|imediata|Imediata|IMEDIATA|imediato|Imediato|IMEDIATO|emergência|Emergência|EMERGÊNCIA|1ª\s+(?:linha|medida|MEDIDA|escolha)|regra\s+de\s+ouro)\b|((?:(?:≥|≤|≈|~|&lt;|&gt;)\s*)?\d+(?:[.,–-]\d+)*(?:\s*(?:a|e|ou|x|×)\s*\d+(?:[.,]\d+)*)?\s*(?:mmHg|mg\/dL|mEq\/L|mOsm\/kg|mL\/min(?:\/1,73\s*m²)?|mL\/kg(?:\/h|\/dia)?|g\/dL|g\/dia|g\/g|UI\/L|UI\/kg(?:\/dia|\/h)?|mUI\/L|mcg\/kg\/dia|pg\/mL|ng\/mL|U\/L|irpm|bpm|ms|cm|kg\/m²|horas?|dias?|semanas?|meses?|%)\b|(?:≥|≤|&lt;|&gt;)\s*\d+(?:[.,–-]\d+)*(?:\s*[×x])?|\b(?:CURB-65|CHA2DS2-VASc|TI-RADS(?:\s*\d)?|KDIGO\s*[1-3]|GOLD\s*[1-4ABE]+|Bethesda\s*[I-VI]+|G[1-5]A[1-3]|HbA1c|FEVE|TFGe?|PaCO₂|PaO₂|SatO₂|HCO₃⁻|LDL-?c?|TSAT|FENa|FEUreia)\b)|\b(SBC\s*202[0-6]|SBD\s*202[0-6](?:–202[0-6])?|KDIGO(?:\s*2024|\s*AKI|\s*CKD)?|GINA(?:\s*202[4-5])?|GOLD(?:\s*202[4-5])?|SBPT(?:\s*202[0-5])?|SBEM|SBN(?:\s*202[0-6])?|ABESO|CONITEC|Braunwald|SOCESP|Hampton|Guyton(?:\s*&amp;\s*Hall)?|West|Murray\s*&amp;\s*Nadel|Lúcio\s*Vilar|Williams|Riella|Brenner\s*&amp;\s*Rector|Harrison|Goldman-Cecil|Porto\s*&amp;\s*Porto)\b/g;

  var CLIN_TERM_RE =
    /\b([A-ZÁÀÂÃÉÊÍÓÔÕÚÇ][a-záàâãéêíóôõúç]+(?:\s+(?:de|da|do|das|dos|e|em|com|por|para|[A-ZÁÀÂÃÉÊÍÓÔÕÚÇ][a-záàâãéêíóôõúç-]{2,})){1,5}\s*\([A-ZÁÀÂÃÉÊÍÓÔÕÚÇ]{2,8}(?:[0-9]{0,2}|\/[A-Z]{2,5}|[a-z]{0,2})\))/g;

  var ABBREV_END_RE =
    /\b(?:ex|etc|vs|ed|obs|cap|art|fig|tab|prof|dr|dra|sr|sra|vol|aprox|min|max|seg|ter|qua|qui|sex|sab|dom|jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez|pp|no|nr|ref|pag)$/i;

  function esc(str) {
    var safe = str === undefined || str === null ? "" : String(str);
    return safe
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeText(str) {
    var safe = str === undefined || str === null ? "" : String(str);
    var low = safe.toLowerCase();
    if (typeof low.normalize === "function") {
      return low.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }
    return low;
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
      var expanded = [];
      for (var s = 0; s < sents.length; s++) {
        var one = sents[s];
        if (one.length > 260 && one.indexOf("; ") !== -1) {
          var semiParts = one.split(/;\s+/);
          var longEnough = 0;
          for (var sp = 0; sp < semiParts.length; sp++) {
            if (semiParts[sp].trim().length >= 45) longEnough++;
          }
          if (longEnough >= 2) {
            for (var sp2 = 0; sp2 < semiParts.length; sp2++) {
              var piece = semiParts[sp2].trim();
              if (!piece) continue;
              if (sp2 < semiParts.length - 1 && !/[.!?;:]$/.test(piece)) piece += ";";
              expanded.push(piece);
            }
            continue;
          }
        }
        expanded.push(one);
      }
      if (!expanded.length) {
        outHtml += "<p" + clsAttr + ">" + formatDidacticHtml(blk) + "</p>";
      } else {
        var buf = "";
        for (var k = 0; k < expanded.length; k++) {
          var seg = expanded[k];
          if (!buf) {
            buf = seg;
          } else if (buf.length < 165 && (buf.length + 1 + seg.length) <= 220) {
            buf += " " + seg;
          } else {
            outHtml += "<p" + clsAttr + ">" + formatDidacticHtml(buf) + "</p>";
            buf = seg;
          }
        }
        if (buf) {
          outHtml += "<p" + clsAttr + ">" + formatDidacticHtml(buf) + "</p>";
        }
      }
    }
    flushList();
    return outHtml;
  }

  function scrollIntoViewSafe(el) {
    if (!el || typeof el.scrollIntoView !== "function") return;
    try {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (e) {
      el.scrollIntoView();
    }
  }

  global.StudyFormatters = {
    esc: esc,
    normalizeText: normalizeText,
    formatReferenceHtml: formatReferenceHtml,
    replaceOutsideTags: replaceOutsideTags,
    formatDidacticHtml: formatDidacticHtml,
    splitIntoSentences: splitIntoSentences,
    renderInlineListItemHtml: renderInlineListItemHtml,
    formatParagraphsHtml: formatParagraphsHtml,
    scrollIntoViewSafe: scrollIntoViewSafe
  };
})(window);
