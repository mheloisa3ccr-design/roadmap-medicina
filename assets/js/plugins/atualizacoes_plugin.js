/**
 * atualizacoes_plugin.js — Plugin OCP "Atualizações (Antes × Depois)"
 *
 * Exibe o observatório semanal de alterações clínicas (diretrizes, condutas,
 * farmacoterapia, diagnóstico e vigilância SUS) com comparativo Antes vs. Depois,
 * histórico das auditorias semanais e candidatos recentes encontrados.
 *
 * Registra-se via StudyRoadmap.registerTabPlugin() sem alterar o núcleo da aplicação.
 * Compatível estritamente com ES2017 (Safari iOS 12+ / macOS WebKit).
 */
(function (global) {
  "use strict";

  var R = global.StudyRoadmap;
  if (!R || typeof R.registerTabPlugin !== "function") return;

  var filterArea = "all";
  var filterCategory = "all";

  var AREA_LABELS = {
    cardiologia: "Cardiologia",
    pneumologia: "Pneumologia",
    endocrinologia: "Endocrinologia",
    nefrologia: "Nefrologia"
  };

  function esc(str) {
    if (global.StudyFormatters && typeof global.StudyFormatters.esc === "function") {
      return global.StudyFormatters.esc(str);
    }
    var safe = str === undefined || str === null ? "" : String(str);
    return safe
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatRef(str) {
    if (global.StudyFormatters && typeof global.StudyFormatters.formatReferenceHtml === "function") {
      return global.StudyFormatters.formatReferenceHtml(str);
    }
    return esc(str);
  }

  function getAreaLabel(areaId) {
    return AREA_LABELS[areaId] || String(areaId || "Geral");
  }

  function collectCategories(changes) {
    var seen = {};
    var out = [];
    for (var i = 0; i < changes.length; i++) {
      var cat = String((changes[i] && changes[i].category) || "");
      if (cat && !seen[cat]) {
        seen[cat] = true;
        out.push(cat);
      }
    }
    return out;
  }

  function render(container, _api) {
    var data = global.ROADMAP_WEEKLY_CHANGELOG || {};
    var changes = Array.isArray(data.changes) ? data.changes : [];
    var sources = Array.isArray(data.sources) ? data.sources : [];
    var runs = Array.isArray(data.weeklyRuns) ? data.weeklyRuns : [];
    var sourcesStatus = Array.isArray(data.latestSourcesStatus) ? data.latestSourcesStatus : [];
    var candidates = Array.isArray(data.latestCandidates) ? data.latestCandidates : [];
    var categories = collectCategories(changes);

    var filtered = changes.filter(function (ch) {
      if (!ch) return false;
      if (filterArea !== "all" && ch.areaId !== filterArea) return false;
      if (filterCategory !== "all" && ch.category !== filterCategory) return false;
      return true;
    });

    var newCandCount = 0;
    for (var ci = 0; ci < candidates.length; ci++) {
      if (candidates[ci] && !candidates[ci].alreadyIndexed) newCandCount++;
    }

    var sourcesBadgesHtml = "";
    for (var si = 0; si < sources.length; si++) {
      var src = sources[si];
      sourcesBadgesHtml += '<span class="pill" title="' + esc(src.scope || "") + '">' + esc(src.name || "") + "</span>";
    }

    var areaBtnsHtml = '<button type="button" class="btn btn-sm ' + (filterArea === "all" ? "btn-primary" : "btn-ghost") + '" data-audit-area="all">Todas (' + changes.length + ")</button>";
    var areaKeys = ["cardiologia", "pneumologia", "endocrinologia", "nefrologia"];
    for (var ai = 0; ai < areaKeys.length; ai++) {
      var ak = areaKeys[ai];
      areaBtnsHtml += '<button type="button" class="btn btn-sm ' + (filterArea === ak ? "btn-primary" : "btn-ghost") + '" data-audit-area="' + esc(ak) + '">' + esc(getAreaLabel(ak)) + "</button>";
    }

    var catBtnsHtml = '<button type="button" class="btn btn-sm ' + (filterCategory === "all" ? "btn-primary" : "btn-ghost") + '" data-audit-cat="all">Todas as categorias</button>';
    for (var ki = 0; ki < categories.length; ki++) {
      var catName = categories[ki];
      catBtnsHtml += '<button type="button" class="btn btn-sm ' + (filterCategory === catName ? "btn-primary" : "btn-ghost") + '" data-audit-cat="' + esc(catName) + '">' + esc(catName) + "</button>";
    }

    var cardsHtml = "";
    if (!filtered.length) {
      cardsHtml = '<div class="panel muted" style="text-align:center">Nenhuma alteração encontrada para os filtros selecionados.</div>';
    } else {
      for (var i = 0; i < filtered.length; i++) {
        var item = filtered[i];
        cardsHtml += [
          '<article class="panel audit-diff-card">',
          '  <div class="audit-diff-head">',
          '    <div class="row-wrap" style="gap:8px">',
          '      <span class="pill">' + esc(getAreaLabel(item.areaId)) + " · Sem " + esc(item.week || "-") + "</span>",
          '      <span class="pill">' + esc(item.category || "Diretriz") + "</span>",
          '      <span class="muted small-txt">Revisado em ' + esc(item.date || "-") + "</span>",
          "    </div>",
          "    <h3>" + esc(item.title || "") + "</h3>",
          "  </div>",
          '  <div class="audit-diff-grid">',
          '    <div class="audit-col audit-col-before">',
          '      <div class="audit-col-label">Como era antes</div>',
          "      <p>" + esc(item.before || "") + "</p>",
          "    </div>",
          '    <div class="audit-col audit-col-after">',
          '      <div class="audit-col-label">Como ficou agora (atualizado)</div>',
          "      <p>" + esc(item.after || "") + "</p>",
          "    </div>",
          "  </div>",
          '  <div class="audit-impact-row">',
          "    <strong>Impacto clínico e em prova:</strong> " + esc(item.practicalImpact || ""),
          "  </div>",
          '  <div class="audit-source-row muted small-txt">',
          "    <strong>Fonte verificada:</strong> " + formatRef(item.source || ""),
          "  </div>",
          "</article>"
        ].join("\n");
      }
    }

    var runsHtml = "";
    if (runs.length) {
      runsHtml += '<div class="table-card"><table class="audit-run-table"><thead><tr><th>Data</th><th>Fontes</th><th>Publicações analisadas</th><th>Novas candidatas</th><th>Resumo</th></tr></thead><tbody>';
      for (var ri = 0; ri < runs.length; ri++) {
        var r = runs[ri];
        runsHtml += "<tr><td>" + esc(r.date || "") + "</td><td>" + esc(r.sourcesChecked || 0) + "</td><td>" + esc(r.candidatesScanned || 0) + "</td><td>" + esc(r.newCandidatesCount || 0) + "</td><td>" + esc(r.summary || "") + "</td></tr>";
      }
      runsHtml += "</tbody></table></div>";
    } else {
      runsHtml = '<p class="muted small-txt">Aguardando primeira execução agendada.</p>';
    }

    var srcStatusHtml = "";
    if (sourcesStatus.length) {
      srcStatusHtml += '<ul class="audit-status-list">';
      for (var st = 0; st < sourcesStatus.length; st++) {
        var ss = sourcesStatus[st];
        srcStatusHtml += "<li><strong>" + esc(ss.source || "") + "</strong> — status <code>" + esc(ss.status || "") + "</code> (" + esc(ss.itemsFound || 0) + " itens)" + (ss.error ? " · <span class=\"muted\">" + esc(ss.error) + "</span>" : "") + "</li>";
      }
      srcStatusHtml += "</ul>";
    }

    var candidatesHtml = "";
    if (candidates.length) {
      candidatesHtml += '<ul class="audit-candidates-list">';
      for (var ci2 = 0; ci2 < candidates.length; ci2++) {
        var cand = candidates[ci2];
        var safeUrl = cand.url && /^https?:\/\//i.test(String(cand.url)) ? String(cand.url) : "";
        candidatesHtml += "<li>";
        candidatesHtml += '<span class="pill">' + esc(getAreaLabel(cand.areaId)) + "</span> ";
        candidatesHtml += '<span class="pill">' + (cand.alreadyIndexed ? "Já indexado" : "Novo candidato") + "</span> ";
        candidatesHtml += "<strong>" + esc(cand.title || "") + "</strong> ";
        candidatesHtml += '<span class="muted small-txt">(' + esc(cand.journal || "") + " · " + esc(cand.pubDate || "") + " · " + esc(cand.id || "") + ")</span>";
        if (safeUrl) {
          candidatesHtml += ' <a class="ref-link" href="' + esc(safeUrl) + '" target="_blank" rel="noopener noreferrer">Abrir ↗</a>';
        }
        candidatesHtml += "</li>";
      }
      candidatesHtml += "</ul>";
    } else {
      candidatesHtml = '<p class="muted small-txt">Nenhum candidato registrado nesta varredura.</p>';
    }

    var resLive = global.ROADMAP_RESIDENCY_LIVE_UPDATES || {};
    var resPortals = Array.isArray(resLive.portals) ? resLive.portals : (Array.isArray(data.residencyPortalsStatus) ? data.residencyPortalsStatus : []);
    var sf = global.StudyFormatters;
    var auditChartsHtml = "";
    if (sf && typeof sf.buildHorizontalBarChartSvg === "function" && changes.length) {
      var aMap = {};
      var cMap = {};
      for (var ach = 0; ach < changes.length; ach++) {
        var chObj = changes[ach];
        if (!chObj) continue;
        var aLbl = getAreaLabel(chObj.areaId);
        aMap[aLbl] = (aMap[aLbl] || 0) + 1;
        var cLbl = String(chObj.category || "Diretriz");
        cMap[cLbl] = (cMap[cLbl] || 0) + 1;
      }
      auditChartsHtml = [
        '<section class="res-chart-grid-2" style="margin-bottom:14px">',
        sf.buildDonutChartSvg({
          title: "Mudanças Antes × Depois por Área",
          svgClass: "audit-area-svg",
          ariaLabel: "Distribuição das atualizações clínicas por especialidade",
          segments: Object.keys(aMap).map(function (k, idx) {
            var palette = ["var(--primary)", "var(--ok)", "var(--warn)", "var(--err)", "#9b87f5"];
            return { label: k, value: aMap[k], color: palette[idx % palette.length] };
          }),
          centerLabel: String(changes.length),
          centerSub: "itens"
        }),
        sf.buildHorizontalBarChartSvg({
          title: "Mudanças por Categoria Clínica",
          svgClass: "audit-cat-svg",
          ariaLabel: "Distribuição das atualizações clínicas por categoria",
          items: Object.keys(cMap).map(function (k) {
            return { label: k, value: cMap[k], valueLabel: String(cMap[k]), color: "var(--primary)" };
          }).sort(function (x, y) { return y.value - x.value; }),
          labelWidth: 140,
          valueWidth: 42,
          heightPerRow: 24
        }),
        "</section>"
      ].join("\n");
    }

    var resPortalsTableHtml = "";
    if (resPortals.length) {
      var pOk = 0, pOther = 0;
      var pSphereMap = {};
      for (var rpIdx = 0; rpIdx < resPortals.length; rpIdx++) {
        var rpi = resPortals[rpIdx];
        if (!rpi) continue;
        if (Number(rpi.httpStatus) >= 200 && Number(rpi.httpStatus) < 400) pOk++;
        else pOther++;
        var spk = String(rpi.sphere || "federal");
        pSphereMap[spk] = (pSphereMap[spk] || 0) + 1;
      }
      var resPortalChartsHtml = (sf && typeof sf.buildDonutChartSvg === "function")
        ? ('<div class="res-chart-grid-2" style="margin-bottom:12px">' +
            sf.buildDonutChartSvg({
              title: "Status HTTP dos Portais Oficiais",
              svgClass: "audit-portals-svg",
              ariaLabel: "Status de resposta HTTP dos portais monitorados",
              segments: [
                { label: "Acessíveis (2xx/3xx)", value: pOk, color: "var(--ok)" },
                { label: "Alerta / Bloqueio / Outro", value: pOther, color: "var(--warn)" }
              ],
              centerLabel: String(resPortals.length),
              centerSub: "portais"
            }) +
            sf.buildHorizontalBarChartSvg({
              title: "Portais Monitorados por Esfera",
              svgClass: "audit-portals-sphere-svg",
              ariaLabel: "Quantidade de portais oficiais por esfera administrativa",
              items: Object.keys(pSphereMap).map(function (k) {
                return { label: k, value: pSphereMap[k], valueLabel: String(pSphereMap[k]), color: "var(--primary)" };
              }).sort(function (x, y) { return y.value - x.value; }),
              labelWidth: 118,
              valueWidth: 42,
              heightPerRow: 24
            }) +
           "</div>")
        : "";
      var resPortalRows = resPortals.map(function (rp) {
        var safeUrl = rp.url && /^https?:\/\//i.test(String(rp.url)) ? String(rp.url) : "";
        var noticesTxt = Array.isArray(rp.notices) && rp.notices.length ? rp.notices[0] : (rp.pageTitle || "Portal monitorado");
        return (
          "<tr>" +
          "  <td><strong>" + esc(rp.name || "") + "</strong></td>" +
          '  <td><span class="pill">' + esc(rp.uf || "") + " · " + esc(rp.sphere || "") + "</span></td>" +
          '  <td class="small-txt"><code>' + esc(rp.httpStatus || "-") + "</code> " + esc(rp.portalStatus || "") + "</td>" +
          '  <td class="small-txt">' + esc(noticesTxt) + "</td>" +
          '  <td class="small-txt">' + (safeUrl ? '<a class="ref-link" href="' + esc(safeUrl) + '" target="_blank" rel="noopener noreferrer">Portal ↗</a>' : "-") + "</td>" +
          "</tr>"
        );
      }).join("");
      resPortalsTableHtml = [
        '<section class="panel" style="margin-top:16px">',
        '  <div class="row-between row-wrap" style="gap:10px;margin-bottom:10px">',
        "    <div>",
        '      <h3 style="margin:0 0 4px">Monitoramento Semanal de Editais de Residência Médica (Portais Oficiais)</h3>',
        '      <p class="muted small-txt" style="margin:0">Última checagem automática: <strong>' + esc(resLive.lastCheckedDate || data.lastAuditDate || "-") + "</strong> · Portais verificados: <strong>" + resPortals.length + "</strong></p>",
        "    </div>",
        '    <button type="button" class="btn btn-primary btn-sm" id="audit-open-res-br">Abrir Tabelas em Residência BR →</button>',
        "  </div>",
        resPortalChartsHtml,
        '  <details class="didactic-drawer">',
        "    <summary>Ver tabela detalhada dos " + resPortals.length + " portais monitorados</summary>",
        '    <div class="table-wrap">',
        '      <table class="data-table">',
        "        <thead><tr><th>Instituição / Banca</th><th>UF / Esfera</th><th>Status</th><th>Edital / Aviso Detectado</th><th>Portal Oficial</th></tr></thead>",
        "        <tbody>" + resPortalRows + "</tbody>",
        "      </table>",
        "    </div>",
        "  </details>",
        "</section>"
      ].join("\n");
    }

    container.innerHTML = [
      '<section class="panel audit-hero">',
      '  <div class="row-between row-wrap" style="gap:10px">',
      "    <div>",
      '      <h2 style="margin:0 0 6px">' + esc(data.title || "Atualizações Clínicas (Antes × Depois)") + "</h2>",
      '      <p class="muted" style="margin:0">' + esc(data.subtitle || "") + "</p>",
      "    </div>",
      '    <span class="pill">Agendamento: ' + esc(data.scheduleLabel || "Domingos às 21:00 (America/Sao_Paulo)") + "</span>",
      "  </div>",
      '  <div class="audit-hero-metrics">',
      '    <div class="mini-card"><span>Última auditoria</span><strong>' + esc(data.lastAuditDate || "-") + "</strong></div>",
      '    <div class="mini-card"><span>Mudanças Antes × Depois</span><strong>' + esc(changes.length) + "</strong></div>",
      '    <div class="mini-card"><span>Candidatos na última varredura</span><strong>' + esc(candidates.length) + " (" + esc(newCandCount) + " novos)</strong></div>",
      "  </div>",
      '  <div class="row-wrap" style="gap:6px;margin-top:12px">' + sourcesBadgesHtml + "</div>",
      '  <p class="muted small-txt" style="margin:10px 0 0">Varredura ética via APIs e portais abertos oficiais (PubMed/PMC, Europe PMC, SciELO/OpenAlex, Ministério da Saúde/CONITEC/DATASUS, cabeçalhos públicos do UpToDate e portais oficiais de Residência Médica), sem Sci-Hub ou contorno de assinatura. Relatório completo em Markdown: <code>' + esc(data.latestReportPath || "data/weekly_audits/") + "</code>.</p>",
      "</section>",

      auditChartsHtml,
      '<section class="panel audit-filters">',
      '  <div class="row-wrap" style="gap:8px;margin-bottom:8px">' + areaBtnsHtml + "</div>",
      '  <div class="row-wrap" style="gap:8px">' + catBtnsHtml + "</div>",
      "</section>",

      '<section class="audit-diff-list">' + cardsHtml + "</section>",
      resPortalsTableHtml,

      '<details class="panel audit-drawer">',
      '  <summary style="cursor:pointer;font-weight:700">Histórico de Auditorias Semanais &amp; Candidatos Detectados (' + esc(runs.length) + " execuções)</summary>",
      '  <div style="margin-top:14px">',
      "    <h4>Status por fonte na última varredura</h4>",
      srcStatusHtml,
      "    <h4>Histórico das execuções</h4>",
      runsHtml,
      "    <h4>Publicações recentes detectadas para revisão (última varredura)</h4>",
      candidatesHtml,
      "  </div>",
      "</details>"
    ].join("\n");

    var openResBrBtn = container.querySelector("#audit-open-res-br");
    if (openResBrBtn) {
      openResBrBtn.addEventListener("click", function () {
        if (global.StudyEngine && typeof global.StudyEngine.openPlugin === "function") {
          global.StudyEngine.openPlugin("observatorio_residencia");
        }
      });
    }

    var areaBtns = container.querySelectorAll("[data-audit-area]");
    for (var b = 0; b < areaBtns.length; b++) {
      areaBtns[b].addEventListener("click", function () {
        filterArea = this.getAttribute("data-audit-area") || "all";
        render(container, _api);
      });
    }
    var catBtns = container.querySelectorAll("[data-audit-cat]");
    for (var c = 0; c < catBtns.length; c++) {
      catBtns[c].addEventListener("click", function () {
        filterCategory = this.getAttribute("data-audit-cat") || "all";
        render(container, _api);
      });
    }
  }

  R.registerTabPlugin({
    id: "atualizacoes_referencias",
    label: "Atualizações (Antes × Depois)",
    primary: false,
    order: 72,
    render: render
  });
})(window);
