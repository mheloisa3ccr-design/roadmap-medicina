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

  function numSafe(v, fallback) {
    var n = Number(v);
    return isFinite(n) ? n : (fallback || 0);
  }

  function buildHorizontalBarChartSvg(cfg) {
    var c = cfg || {};
    var items = Array.isArray(c.items) ? c.items : [];
    if (!items.length) return "";
    var rowH = numSafe(c.heightPerRow, 28);
    var padL = numSafe(c.labelWidth, 148);
    var padR = numSafe(c.valueWidth, 92);
    var padT = 10;
    var W = numSafe(c.width, 680);
    var H = padT + items.length * rowH + 12;
    var barArea = Math.max(80, W - padL - padR);
    var maxVal = numSafe(c.maxVal, 0);
    var i;
    if (maxVal <= 0) {
      maxVal = 1;
      for (i = 0; i < items.length; i++) {
        var iv = numSafe(items[i].value, 0);
        if (iv > maxVal) maxVal = iv;
      }
    }
    var rows = items.map(function (it, idx) {
      var y = padT + idx * rowH;
      var val = Math.max(0, numSafe(it.value, 0));
      var bw = val > 0 ? Math.max(4, Math.min(1, val / maxVal) * barArea) : 0;
      var rawLbl = String(it.label || "-");
      var maxChars = Math.max(10, Math.floor((padL - 14) / 6.2));
      var lbl = rawLbl.length > maxChars ? rawLbl.slice(0, maxChars - 1) + "…" : rawLbl;
      var valTxt = it.valueLabel !== undefined ? String(it.valueLabel) : (val + (c.unit ? String(c.unit) : ""));
      var fill = it.color ? String(it.color) : "var(--primary)";
      var trackH = Math.max(10, rowH - 13);
      var barY = y + Math.round((rowH - trackH) / 2);
      var tip = it.title ? String(it.title) : (rawLbl + ": " + valTxt);
      return (
        '<text class="res-svg-row-lbl" x="' + (padL - 8) + '" y="' + (barY + trackH - 2) + '" text-anchor="end">' + esc(lbl) + "</text>" +
        '<rect class="res-svg-track-bg" x="' + padL + '" y="' + barY + '" width="' + barArea + '" height="' + trackH + '" rx="4"></rect>' +
        (bw > 0
          ? '<rect x="' + padL + '" y="' + barY + '" width="' + bw.toFixed(1) + '" height="' + trackH + '" rx="4" style="fill:' + esc(fill) + '"><title>' + esc(tip) + "</title></rect>"
          : "") +
        '<text class="res-svg-val-lbl" x="' + (padL + barArea + 8) + '" y="' + (barY + trackH - 2) + '" text-anchor="start">' + esc(valTxt) + "</text>"
      );
    }).join("");
    return (
      '<div class="res-nat-chart-wrap sf-chart-card">' +
      (c.title ? "  <div><strong>" + esc(c.title) + "</strong></div>" : "") +
      (c.legendHtml ? '  <div class="res-chart-legend">' + c.legendHtml + "</div>" : "") +
      '  <svg class="' + esc(c.svgClass || "sf-hbar-svg") + '" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(c.ariaLabel || c.title || "Gráfico de barras") + '">' +
      rows +
      "  </svg>" +
      "</div>"
    );
  }

  function buildStackedBarChartSvg(cfg) {
    var c = cfg || {};
    var segs = Array.isArray(c.segments) ? c.segments : [];
    var total = numSafe(c.total, 0);
    var i;
    if (total <= 0) {
      for (i = 0; i < segs.length; i++) total += Math.max(0, numSafe(segs[i].value, 0));
    }
    if (total <= 0 || !segs.length) return "";
    var W = numSafe(c.width, 640);
    var barH = numSafe(c.height, 26);
    var H = barH + 8;
    var x = 0;
    var rects = segs.map(function (s) {
      var val = Math.max(0, numSafe(s.value, 0));
      if (val <= 0) return "";
      var sw = (val / total) * W;
      var rx = x === 0 ? 6 : 0;
      var pct = Math.round((val / total) * 100);
      var out = '<rect x="' + x.toFixed(1) + '" y="4" width="' + sw.toFixed(1) + '" height="' + barH + '" rx="' + rx + '" style="fill:' + esc(s.color || "var(--primary)") + '"><title>' + esc((s.label || "") + ": " + val + " (" + pct + "%)") + "</title></rect>";
      x += sw;
      return out;
    }).join("");
    var legend = segs.map(function (s) {
      var val = Math.max(0, numSafe(s.value, 0));
      var pct = Math.round((val / total) * 100);
      return '<span><i class="res-legend-swatch" style="background:' + esc(s.color || "var(--primary)") + '"></i>' + esc(s.label || "") + ": <strong>" + esc(val) + "</strong> (" + pct + "%)</span>";
    }).join("");
    return (
      '<div class="res-nat-chart-wrap sf-chart-card">' +
      (c.title ? "  <div><strong>" + esc(c.title) + "</strong></div>" : "") +
      '  <svg class="' + esc(c.svgClass || "sf-stacked-svg") + '" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(c.ariaLabel || c.title || "Gráfico de barras empilhadas") + '">' +
      '    <rect class="res-svg-track-bg" x="0" y="4" width="' + W + '" height="' + barH + '" rx="6"></rect>' +
      rects +
      "  </svg>" +
      '  <div class="res-chart-legend">' + legend + "</div>" +
      "</div>"
    );
  }

  function buildDonutChartSvg(cfg) {
    var c = cfg || {};
    var segs = Array.isArray(c.segments) ? c.segments : [];
    var total = 0;
    var i;
    for (i = 0; i < segs.length; i++) total += Math.max(0, numSafe(segs[i].value, 0));
    if (total <= 0) return "";
    var r = 42;
    var circ = 2 * Math.PI * r;
    var offset = 0;
    var arcs = segs.map(function (s) {
      var val = Math.max(0, numSafe(s.value, 0));
      if (val <= 0) return "";
      var len = (val / total) * circ;
      var pct = Math.round((val / total) * 100);
      var out = '<circle cx="60" cy="60" r="' + r + '" fill="none" stroke="' + esc(s.color || "var(--primary)") + '" stroke-width="18" stroke-dasharray="' + len.toFixed(2) + " " + circ.toFixed(2) + '" stroke-dashoffset="' + (-offset).toFixed(2) + '" transform="rotate(-90 60 60)"><title>' + esc((s.label || "") + ": " + val + " (" + pct + "%)") + "</title></circle>";
      offset += len;
      return out;
    }).join("");
    var legend = segs.map(function (s) {
      var val = Math.max(0, numSafe(s.value, 0));
      var pct = Math.round((val / total) * 100);
      return '<div class="sf-donut-leg-row"><i class="res-legend-swatch" style="background:' + esc(s.color || "var(--primary)") + '"></i><span>' + esc(s.label || "") + '</span><strong>' + esc(val) + " (" + pct + "%)</strong></div>";
    }).join("");
    return (
      '<div class="res-nat-chart-wrap sf-chart-card">' +
      (c.title ? "  <div><strong>" + esc(c.title) + "</strong></div>" : "") +
      '  <div class="sf-donut-layout">' +
      '    <svg class="' + esc(c.svgClass || "sf-donut-svg") + '" viewBox="0 0 120 120" role="img" aria-label="' + esc(c.ariaLabel || c.title || "Gráfico em anel") + '">' +
      '      <circle cx="60" cy="60" r="' + r + '" fill="none" stroke="var(--surface-2)" stroke-width="18"></circle>' +
      arcs +
      '      <text x="60" y="58" text-anchor="middle" class="sf-donut-center-val">' + esc(c.centerLabel !== undefined ? c.centerLabel : String(total)) + "</text>" +
      (c.centerSub ? '      <text x="60" y="73" text-anchor="middle" class="sf-donut-center-sub">' + esc(c.centerSub) + "</text>" : "") +
      "    </svg>" +
      '    <div class="sf-donut-legend">' + legend + "</div>" +
      "  </div>" +
      "</div>"
    );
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
    scrollIntoViewSafe: scrollIntoViewSafe,
    buildHorizontalBarChartSvg: buildHorizontalBarChartSvg,
    buildStackedBarChartSvg: buildStackedBarChartSvg,
    buildDonutChartSvg: buildDonutChartSvg
  };
})(window);
