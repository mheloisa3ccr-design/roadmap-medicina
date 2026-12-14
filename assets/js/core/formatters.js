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
    out = replaceOutsideTags(out, CLIN_TERM_RE, '<strong class="clin-term">$1</strong>');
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
        var prevChar = i > 0 ? clean[i - 1] : "";
        if (/[A-Za-zÀ-ÖØ-öø-ÿ]/.test(prevChar) && lastWord.length === 1 && !/^(?:I|V|X)$/.test(lastWord)) continue;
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

  function formatProseParaHtml(rawPara, clsAttr) {
    var cleanPara = String(rawPara || "").trim();
    if (!cleanPara) return "";
    if (!/^(?:\*\*|__)/.test(cleanPara)) {
      var anchorMatch = /^([^:.!?]{3,48}):\s+([\s\S]+)$/.exec(cleanPara);
      if (anchorMatch) {
        return "<p" + clsAttr + '><strong class="prose-lead-anchor">' + esc(anchorMatch[1].trim()) + ":</strong> " + formatDidacticHtml(anchorMatch[2].trim()) + "</p>";
      }
    }
    return "<p" + clsAttr + ">" + formatDidacticHtml(cleanPara) + "</p>";
  }

  function renderInlineEnumListHtml(items) {
    if (!items || !items.length) return "";
    return '<ul class="didactic-inline-list">' + items.map(renderInlineListItemHtml).join("") + "</ul>";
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
      outHtml += renderInlineEnumListHtml(listBuffer);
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
      if (!sents.length) {
        outHtml += formatProseParaHtml(blk, clsAttr);
      } else {
        var buf = "";
        for (var s = 0; s < sents.length; s++) {
          var one = sents[s];
          var convertedEnum = false;
          if (one.length >= 180 && one.indexOf("; ") !== -1) {
            var semiParts = one.split(/;\s+/);
            var validParts = [];
            for (var sp = 0; sp < semiParts.length; sp++) {
              var trimmed = semiParts[sp].trim();
              if (trimmed) validParts.push(trimmed);
            }
            var longCount = 0;
            for (var lc = 0; lc < validParts.length; lc++) {
              if (validParts[lc].length >= 30) longCount++;
            }
            if (validParts.length >= 2 && longCount >= 2) {
              if (buf) {
                outHtml += formatProseParaHtml(buf, clsAttr);
                buf = "";
              }
              var firstPart = validParts[0];
              var colonIdx = firstPart.indexOf(": ");
              var listItems = validParts;
              if (colonIdx !== -1 && colonIdx <= 140) {
                var introTxt = firstPart.slice(0, colonIdx + 1).trim();
                var afterColon = firstPart.slice(colonIdx + 2).trim();
                if (introTxt) outHtml += formatProseParaHtml(introTxt, clsAttr);
                listItems = afterColon ? [afterColon].concat(validParts.slice(1)) : validParts.slice(1);
              }
              outHtml += renderInlineEnumListHtml(listItems);
              convertedEnum = true;
            }
          }
          if (convertedEnum) continue;

          if (!buf) {
            buf = one;
          } else if (buf.length < 120 && (buf.length + 1 + one.length) <= 195) {
            buf += " " + one;
          } else {
            outHtml += formatProseParaHtml(buf, clsAttr);
            buf = one;
          }
        }
        if (buf) {
          outHtml += formatProseParaHtml(buf, clsAttr);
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
