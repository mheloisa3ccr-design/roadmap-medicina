/**
 * observatorio_residencia_plugin.js — Página Dedicada OCP: Observatório de Residência Médica (2020–2026)
 *
 * Acessível pela barra superior ("Residência BR") e diretamente pelo card Projeto Medicina 1–12 na aba Início.
 * Apresenta 4 sub-abas limpas:
 *   1) Panorama Geral (2020–2026): série nacional CNRM/Demografia Médica, tabela comparativa e regiões
 *   2) Processos & Editais (2020–2026): filtros por categoria/região/busca + linha do tempo 2020–2026 de cada processo
 *   3) Bancas & Tendências de Questões: perfil das 8 principais bancas e impacto no 5º período
 *   4) Relatório Geral & Estratégia 90%: síntese consolidada 2020–2026 e calendário anual de editais
 *
 * Compatível estritamente com ES2017 (Safari iOS 12+ / macOS WebKit).
 */
(function (global) {
  "use strict";

  var R = global.StudyRoadmap;
  if (!R || typeof R.registerTabPlugin !== "function") return;

  var PREF_KEY = "clinmed_res_obs_ui_v1";
  var activeSubTab = "panorama"; // panorama | mapa | estados | processos | bancas | relatorio
  var selectedCategory = "all";
  var selectedRegion = "all";
  var selectedStateRegion = "all";
  var selectedEnareFilter = "all";
  var selectedSphere = "all"; // all | federal | estadual | privado
  var selectedMapRegion = "all";
  var mapSearch = "";
  var folderStateUf = "";
  var folderProcessId = "";
  var folderPinId = "";
  var folderSphereFilter = "all";
  var stateQuery = "";
  var filterQuery = "";
  var sortMode = "default"; // default | name | vagas
  var trendFilter = "all"; // all | rising | stable | low_demand

  function loadUiState() {
    try {
      if (!global.localStorage) return;
      var raw = global.localStorage.getItem(PREF_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (p && (p.tab === "panorama" || p.tab === "mapa" || p.tab === "estados" || p.tab === "processos" || p.tab === "bancas" || p.tab === "relatorio")) {
        activeSubTab = p.tab;
      }
      if (p && typeof p.cat === "string") selectedCategory = p.cat;
      if (p && typeof p.reg === "string") selectedRegion = p.reg;
      if (p && typeof p.sreg === "string") selectedStateRegion = p.sreg;
      if (p && typeof p.enare === "string") selectedEnareFilter = p.enare;
      if (p && typeof p.sph === "string") selectedSphere = p.sph;
      if (p && typeof p.mreg === "string") selectedMapRegion = p.mreg;
      if (p && typeof p.fuf === "string") folderStateUf = p.fuf;
      if (p && typeof p.fproc === "string") folderProcessId = p.fproc;
      if (p && typeof p.fpin === "string") folderPinId = p.fpin;
      if (p && typeof p.fsph === "string") folderSphereFilter = p.fsph;
      if (p && typeof p.sort === "string") sortMode = p.sort;
      if (p && (p.tr === "all" || p.tr === "rising" || p.tr === "stable" || p.tr === "low_demand")) {
        trendFilter = p.tr;
      }
    } catch (e) {}
  }

  function saveUiState() {
    try {
      if (!global.localStorage) return;
      global.localStorage.setItem(PREF_KEY, JSON.stringify({
        tab: activeSubTab,
        cat: selectedCategory,
        reg: selectedRegion,
        sreg: selectedStateRegion,
        enare: selectedEnareFilter,
        sph: selectedSphere,
        mreg: selectedMapRegion,
        fuf: folderStateUf,
        fproc: folderProcessId,
        fpin: folderPinId,
        fsph: folderSphereFilter,
        sort: sortMode,
        tr: trendFilter
      }));
    } catch (e) {}
  }

  loadUiState();

  function esc(str) {
    if (global.StudyFormatters && typeof global.StudyFormatters.esc === "function") {
      return global.StudyFormatters.esc(str);
    }
    return String(str == null ? "" : str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function normalizeText(str) {
    if (global.StudyFormatters && typeof global.StudyFormatters.normalizeText === "function") {
      return global.StudyFormatters.normalizeText(str);
    }
    return String(str || "").toLowerCase();
  }

  function formatObsTextHtml(str, pClass) {
    if (global.StudyFormatters && typeof global.StudyFormatters.formatParagraphsHtml === "function") {
      return global.StudyFormatters.formatParagraphsHtml(str, pClass);
    }
    var txt = String(str || "").trim();
    return txt ? ("<p" + (pClass ? ' class="' + esc(pClass) + '"' : "") + ">" + esc(txt) + "</p>") : "";
  }

  function scrollObsTarget(el) {
    if (global.StudyFormatters && typeof global.StudyFormatters.scrollIntoViewSafe === "function") {
      global.StudyFormatters.scrollIntoViewSafe(el);
    } else if (el && typeof el.scrollIntoView === "function") {
      el.scrollIntoView();
    }
  }

  function formatInt(n) {
    if (n === null || n === undefined || isNaN(Number(n))) return "N/D público";
    return String(Math.round(Number(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function categoryLabel(categories, id) {
    for (var i = 0; i < categories.length; i++) {
      if (categories[i] && categories[i].id === id) return categories[i].label;
    }
    return id || "Outro";
  }

  function extractNumericVagas(str) {
    var m = String(str || "").replace(/\./g, "").match(/\d+/g);
    if (!m || !m.length) return -1;
    return Number(m[m.length - 1]) || -1;
  }

  function filterProcesses(processes) {
    var q = normalizeText(filterQuery.trim());
    var out = (processes || []).filter(function (p) {
      if (selectedCategory !== "all" && p.category !== selectedCategory) return false;
      if (selectedRegion !== "all" && p.region !== selectedRegion) return false;
      if (!q) return true;
      var hay = normalizeText(
        (p.name || "") + " " +
        (p.shortName || "") + " " +
        (p.uf || "") + " " +
        (p.region || "") + " " +
        (p.bancaAtual || "") + " " +
        (p.bancasHistorico || "") + " " +
        (p.especialidadesTop || "")
      );
      return hay.indexOf(q) !== -1;
    });

    if (sortMode === "name") {
      out.sort(function (a, b) {
        return String(a.shortName || a.name).localeCompare(String(b.shortName || b.name));
      });
    } else if (sortMode === "vagas") {
      out.sort(function (a, b) {
        return extractNumericVagas(b.vagasRecentes) - extractNumericVagas(a.vagasRecentes);
      });
    }
    return out;
  }

  function renderSpecialtyTrendsSection(obs, compact) {
    var trends = obs && obs.specialtyDemandTrends2020_2026 ? obs.specialtyDemandTrends2020_2026 : null;
    if (!trends || !Array.isArray(trends.groups) || trends.groups.length === 0) return "";

    var chipDefs = [
      { id: "all", label: "Todas as Tendências" },
      { id: "rising", label: "▲ Em Alta / Disputa Extrema" },
      { id: "stable", label: "● Procura Estável" },
      { id: "low_demand", label: "▼ Menor Procura / Ociosidade" }
    ];
    var chipsHtml = chipDefs.map(function (c) {
      return '<button type="button" class="filter-chip ' + (trendFilter === c.id ? "is-active" : "") + '" data-trend-filter="' + esc(c.id) + '">' + esc(c.label) + "</button>";
    }).join("");

    var groupsHtml = trends.groups.filter(function (g) {
      return trendFilter === "all" || g.id === trendFilter;
    }).map(function (g) {
      var items = Array.isArray(g.items) ? g.items : [];
      var cardsHtml = items.map(function (it) {
        return (
          '<article class="res-trend-card is-' + esc(g.id) + '">' +
          '  <div class="res-trend-card-head">' +
          "    <strong>" + esc(it.specialty) + "</strong>" +
          '    <span class="res-trend-pill is-' + esc(g.id) + '">' + esc(it.concurrencyRange || "") + "</span>" +
          "  </div>" +
          '  <div class="res-trend-card-meta small-txt">' +
          "    <span>" + esc(it.trendLabel || "") + "</span>" +
          "    <span>" + esc(it.vacancyFill || "") + "</span>" +
          "  </div>" +
          '  <div class="res-trend-reason">' + formatObsTextHtml(it.reason || "", "res-prose-p") + "</div>" +
          "</article>"
        );
      }).join("");

      return (
        '<div class="res-trend-group">' +
        '  <div class="res-trend-group-head">' +
        '    <div><h4>' + esc(g.label) + '</h4><div class="res-obs-lead" style="margin:6px 0 0">' + formatObsTextHtml(g.description, "res-prose-p") + "</div></div>" +
        '    <span class="res-trend-pill is-' + esc(g.id) + '">' + esc(g.badge) + " (" + items.length + ")</span>" +
        "  </div>" +
        '  <div class="res-trend-grid">' + cardsHtml + "</div>" +
        "</div>"
      );
    }).join("");

    return (
      '  <section class="panel" id="obs-specialty-trends">' +
      '    <div class="panel-header">' +
      "      <div>" +
      '        <span class="hero-kicker">DEMOGRAFIA MÉDICA &amp; PAINEL CNRM · DEMANDA POR ÁREA (2020–2026)</span>' +
      "        <h3>" + esc(trends.title || "Evolução do Interesse por Especialidade (2020–2026)") + "</h3>" +
      (compact ? "" : '        <div class="res-obs-lead">' + formatObsTextHtml(trends.summary || "", "res-prose-p") + "</div>") +
      "      </div>" +
      '      <div class="resumo-filter-row" role="group" aria-label="Filtrar tendência por especialidade">' + chipsHtml + "</div>" +
      "    </div>" +
      groupsHtml +
      "  </section>"
    );
  }

  function renderNationalOccupancyChartSvg(nat) {
    if (!Array.isArray(nat) || !nat.length) return "";
    var maxAuth = 1;
    var i;
    for (i = 0; i < nat.length; i++) {
      var authVal = Number((nat[i] && nat[i].authorized) || 0);
      if (authVal > maxAuth) maxAuth = authVal;
    }
    var yMax = Math.ceil(maxAuth / 5000) * 5000;
    if (yMax < 5000) yMax = 5000;

    var W = 740;
    var H = 264;
    var padL = 56;
    var padR = 52;
    var padT = 28;
    var padB = 46;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;
    var n = nat.length;
    var slotW = plotW / Math.max(1, n);
    var barW = Math.min(44, Math.max(22, slotW * 0.48));

    var gridHtml = "";
    var ticks = [0, 0.333, 0.666, 1];
    for (i = 0; i < ticks.length; i++) {
      var ratio = ticks[i];
      var gy = (padT + plotH - ratio * plotH).toFixed(1);
      var kVal = Math.round((ratio * yMax) / 1000) + "k";
      var pVal = Math.round(ratio * 100) + "%";
      gridHtml += '<line class="res-svg-grid" x1="' + padL + '" y1="' + gy + '" x2="' + (W - padR) + '" y2="' + gy + '"></line>';
      gridHtml += '<text class="res-svg-axis-lbl" x="' + (padL - 8) + '" y="' + (Number(gy) + 4).toFixed(1) + '" text-anchor="end">' + esc(kVal) + "</text>";
      gridHtml += '<text class="res-svg-axis-lbl" x="' + (W - padR + 8) + '" y="' + (Number(gy) + 4).toFixed(1) + '" text-anchor="start">' + esc(pVal) + "</text>";
    }

    var barsHtml = "";
    var linePts = [];
    var dotsHtml = "";
    for (i = 0; i < n; i++) {
      var row = nat[i];
      var cx = padL + slotW * (i + 0.5);
      var bx = (cx - barW / 2).toFixed(1);
      var auth = Number(row.authorized || 0);
      var totalH = Math.max(6, (auth / yMax) * plotH);
      var topY = padT + plotH - totalH;
      var kTxt = (auth / 1000).toFixed(1).replace(".", ",") + "k";

      if (row.occupied !== null && row.occupied !== undefined && row.idle !== null && row.idle !== undefined) {
        var occH = (Number(row.occupied) / yMax) * plotH;
        var idleH = Math.max(0, totalH - occH);
        var occY = padT + plotH - occH;
        barsHtml += '<rect class="res-nat-bar-idle" x="' + bx + '" y="' + topY.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + idleH.toFixed(1) + '" rx="4"><title>' + esc(row.year) + " · Ociosas: " + esc(formatInt(row.idle)) + "</title></rect>";
        barsHtml += '<rect class="res-nat-bar-occ" x="' + bx + '" y="' + occY.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + occH.toFixed(1) + '" rx="4"><title>' + esc(row.year) + " · Ocupadas: " + esc(formatInt(row.occupied)) + " (" + esc(String(row.occupancyPct).replace(".", ",")) + "%)</title></rect>";
      } else {
        barsHtml += '<rect class="res-nat-bar-pending" x="' + bx + '" y="' + topY.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + totalH.toFixed(1) + '" rx="4"><title>' + esc(row.year) + " · Autorizadas: ~" + esc(formatInt(auth)) + " (" + esc(row.scope) + ")</title></rect>";
      }

      barsHtml += '<text class="res-svg-val-muted" x="' + cx.toFixed(1) + '" y="' + (topY - 6).toFixed(1) + '" text-anchor="middle">' + esc((row.year >= 2025 ? "~" : "") + kTxt) + "</text>";
      barsHtml += '<text class="res-svg-yr-lbl" x="' + cx.toFixed(1) + '" y="' + (H - 22) + '" text-anchor="middle">' + esc(row.year) + "</text>";
      barsHtml += '<text class="res-svg-sub-lbl" x="' + cx.toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle">' + esc(row.year >= 2025 ? "CNRM total" : "R1") + "</text>";

      if (row.occupancyPct !== null && row.occupancyPct !== undefined) {
        var py = padT + plotH - (Math.max(0, Math.min(100, Number(row.occupancyPct))) / 100) * plotH;
        linePts.push(cx.toFixed(1) + "," + py.toFixed(1));
        var occLbl = Number(row.occupancyPct).toFixed(1).replace(".", ",") + "%";
        dotsHtml += '<circle class="res-nat-point" cx="' + cx.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="5.5"><title>' + esc(row.year) + " · Ocupação R1: " + esc(occLbl) + "</title></circle>";
        dotsHtml += '<text class="res-nat-pct-lbl" x="' + cx.toFixed(1) + '" y="' + (py - 11).toFixed(1) + '" text-anchor="middle">' + esc(occLbl) + "</text>";
      }
    }

    var lineHtml = linePts.length >= 2 ? '<polyline class="res-nat-line" points="' + linePts.join(" ") + '"></polyline>' : "";

    return (
      '<div class="res-nat-chart-wrap">' +
      '  <div class="res-chart-legend">' +
      '    <span><i class="res-legend-swatch is-occ"></i>Vagas R1 ocupadas</span>' +
      '    <span><i class="res-legend-swatch is-idle"></i>Vagas R1 ociosas</span>' +
      '    <span><i class="res-legend-swatch is-pending"></i>Estoque total CNRM (2025–2026)</span>' +
      '    <span><i class="res-legend-swatch is-line"></i>Taxa de ocupação R1 (%)</span>' +
      "  </div>" +
      '  <svg class="res-nat-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Gráfico combinado de vagas ocupadas, ociosas e taxa de ocupação nacional de 2020 a 2026">' +
      gridHtml + barsHtml + lineHtml + dotsHtml +
      "  </svg>" +
      "</div>"
    );
  }

  function renderPanoramaTab(obs) {
    var nat = Array.isArray(obs.nationalSeries) ? obs.nationalSeries : [];
    var regs = Array.isArray(obs.regionalDistribution) ? obs.regionalDistribution : [];
    var procs = Array.isArray(obs.processes) ? obs.processes : [];
    var cats = Array.isArray(obs.categories) ? obs.categories : [];

    var natRows = nat.map(function (row) {
      var occStr = row.occupancyPct !== null && row.occupancyPct !== undefined ? (row.occupancyPct.toFixed(1).replace(".", ",") + "%") : "N/D";
      var idleStr = row.idlePct !== null && row.idlePct !== undefined ? (row.idlePct.toFixed(1).replace(".", ",") + "%") : "N/D";
      var barW = row.occupancyPct !== null && row.occupancyPct !== undefined ? Math.max(0, Math.min(100, row.occupancyPct)) : 0;
      var authPrefix = row.year >= 2025 ? "~" : "";
      return (
        "<tr>" +
        "  <td><strong>" + esc(row.year) + "</strong></td>" +
        '  <td><span class="small-txt">' + esc(row.scope) + "</span></td>" +
        "  <td>" + esc(authPrefix + formatInt(row.authorized)) + "</td>" +
        "  <td>" + (row.occupied !== null ? esc(formatInt(row.occupied)) : '<span class="muted">Em curso (ENAMED)</span>') + "</td>" +
        "  <td>" + (row.idle !== null ? esc(formatInt(row.idle)) : '<span class="muted">Pós-chamadas</span>') + "</td>" +
        "  <td>" +
        (barW > 0
          ? '<div class="res-obs-occ-cell"><span>' + esc(occStr) + '</span><span class="muted small-txt">(' + esc(idleStr) + ' ociosa)</span></div>' +
            '<div class="res-obs-bar-track"><div class="res-obs-bar-fill" style="width:' + barW + '%"></div></div>'
          : '<span class="muted small-txt">Série R1 anual em consolidação CNRM</span>') +
        "  </td>" +
        '  <td class="small-txt">' + esc(row.note) + "</td>" +
        "</tr>"
      );
    }).join("");

    var filteredComp = filterProcesses(procs);
    var catOptions = cats.map(function (c) {
      return '<option value="' + esc(c.id) + '" ' + (selectedCategory === c.id ? "selected" : "") + ">" + esc(c.label) + "</option>";
    }).join("");

    var compRows = filteredComp.map(function (p) {
      return (
        "<tr>" +
        '  <td><strong>' + esc(p.shortName || p.name) + '</strong><div class="small-txt muted">' + esc(categoryLabel(cats, p.category)) + " • " + esc(p.uf) + "</div></td>" +
        '  <td class="small-txt">' + esc(p.bancaAtual) + "</td>" +
        '  <td class="small-txt">' + esc(p.vagasRecentes) + "</td>" +
        '  <td class="small-txt">' + esc(p.inscritosRecentes) + "</td>" +
        '  <td class="small-txt"><strong>' + esc(p.concorrenciaRecente) + "</strong></td>" +
        '  <td class="small-txt">' + esc(p.ocupacaoResumo) + "</td>" +
        '  <td><button type="button" class="btn btn-ghost btn-sm" data-obs-jump-proc="' + esc(p.id) + '">2020–2026 →</button></td>' +
        "</tr>"
      );
    }).join("");

    var regRows = regs.map(function (rg) {
      return (
        "<tr>" +
        "  <td><strong>" + esc(rg.region) + "</strong></td>" +
        "  <td><strong>" + esc(String(rg.specialistsSharePct).replace(".", ",") + "%") + "</strong></td>" +
        "  <td>" + esc(rg.densityPerThousand) + "</td>" +
        '  <td class="small-txt">' + esc(rg.profile) + "</td>" +
        '  <td class="small-txt">' + esc(rg.occupancyBehavior) + "</td>" +
        "</tr>"
      );
    }).join("");

    return (
      '<div class="res-obs-stack">' +
      '  <section class="panel">' +
      '    <div class="panel-header">' +
      "      <div>" +
      '        <span class="hero-kicker">SÉRIE HISTÓRICA OFICIAL · CNRM / MEC &amp; DEMOGRAFIA MÉDICA</span>' +
      "        <h3>Evolução Nacional de Vagas, Ocupação e Ociosidade (2020–2026)</h3>" +
      '        <div class="res-obs-lead">' + formatObsTextHtml("Acompanhamento das vagas autorizadas na porta de entrada (R1, 2020–2024) e do estoque total multi-anual credenciado pela CNRM/MEC (2025–2026).", "res-prose-p") + "</div>" +
      "      </div>" +
      "    </div>" +
      renderNationalOccupancyChartSvg(nat) +
      '    <div class="table-wrap" style="margin-top:16px">' +
      '      <table class="data-table">' +
      "        <thead><tr><th>Ano</th><th>Recorte</th><th>Autorizadas</th><th>Ocupadas</th><th>Ociosas</th><th>Taxa de Ocupação</th><th>Marco do Ciclo</th></tr></thead>" +
      "        <tbody>" + natRows + "</tbody>" +
      "      </table>" +
      "    </div>" +
      "  </section>" +
      '  <section class="panel">' +
      '    <div class="panel-header">' +
      "      <div>" +
      '        <span class="hero-kicker">MAPA GERAL DE PROCESSOS SELETIVOS NO BRASIL</span>' +
      "        <h3>Tabela Comparativa Consolidada (" + filteredComp.length + " de " + procs.length + " processos)</h3>" +
      '        <div class="res-obs-lead">' + formatObsTextHtml("Públicos, privados/filantrópicos, estaduais unificados, associações médicas, Forças Armadas e Sociedades/AMB.", "res-prose-p") + "</div>" +
      "      </div>" +
      '      <div class="filter-row">' +
      '        <select class="input" id="obs-pan-cat" aria-label="Filtrar categoria na tabela">' + catOptions + "</select>" +
      '        <select class="input" id="obs-pan-sort" aria-label="Ordenar tabela">' +
      '          <option value="default" ' + (sortMode === "default" ? "selected" : "") + ">Ordem Curatorial</option>" +
      '          <option value="vagas" ' + (sortMode === "vagas" ? "selected" : "") + ">Maior Oferta de Vagas</option>" +
      '          <option value="name" ' + (sortMode === "name" ? "selected" : "") + ">Ordem Alfabética</option>" +
      "        </select>" +
      "      </div>" +
      "    </div>" +
      '    <div class="table-wrap">' +
      '      <table class="data-table">' +
      "        <thead><tr><th>Processo / Instituição</th><th>Banca Atual</th><th>Vagas (Ciclo Recente)</th><th>Inscritos / Inscrições</th><th>Concorrência</th><th>Evolução &amp; Ocupação</th><th>Série 2020–2026</th></tr></thead>" +
      "        <tbody>" + compRows + "</tbody>" +
      "      </table>" +
      "    </div>" +
      "  </section>" +
      '  <section class="panel">' +
      '    <div class="panel-header">' +
      "      <div>" +
      '        <span class="hero-kicker">DISTRIBUIÇÃO REGIONAL (DEMOGRAFIA MÉDICA &amp; CNRM)</span>' +
      "        <h3>Concentração de Especialistas e Comportamento da Ocupação por Região</h3>" +
      "      </div>" +
      "    </div>" +
      '    <div class="table-wrap">' +
      '      <table class="data-table">' +
      "        <thead><tr><th>Região</th><th>% Especialistas BR</th><th>Densidade Médica</th><th>Principais Portas de Entrada</th><th>Dinâmica de Ocupação e Ociosidade</th></tr></thead>" +
      "        <tbody>" + regRows + "</tbody>" +
      "      </table>" +
      "    </div>" +
      "  </section>" +
      renderSpecialtyTrendsSection(obs, false) +
      "</div>"
    );
  }

  function renderProcessosTab(obs) {
    var procs = Array.isArray(obs.processes) ? obs.processes : [];
    var cats = Array.isArray(obs.categories) ? obs.categories : [];
    var filtered = filterProcesses(procs);

    var catChips = cats.map(function (c) {
      return (
        '<button type="button" class="filter-chip ' + (selectedCategory === c.id ? "is-active" : "") + '" data-obs-cat="' + esc(c.id) + '">' +
        esc(c.label) +
        "</button>"
      );
    }).join("");

    var regOptions = ["all", "Nacional", "Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"].map(function (rg) {
      var lbl = rg === "all" ? "Todas as Regiões" : rg;
      return '<option value="' + esc(rg) + '" ' + (selectedRegion === rg ? "selected" : "") + ">" + esc(lbl) + "</option>";
    }).join("");

    var cardsHtml = filtered.length === 0
      ? '<div class="panel empty-state"><h3>Nenhum processo encontrado para os filtros atuais.</h3><p class="muted">Limpe a busca ou troque a categoria selecionada.</p></div>'
      : filtered.map(function (p, idx) {
          var rowsHtml = (p.timeline2020_2026 || []).map(function (t) {
            return (
              "<tr>" +
              "  <td><strong>" + esc(t.ano) + "</strong></td>" +
              '  <td class="small-txt">' + esc(t.banca) + "</td>" +
              '  <td class="small-txt">' + esc(t.vagas) + "</td>" +
              '  <td class="small-txt">' + esc(t.inscritos) + "</td>" +
              '  <td class="small-txt"><strong>' + esc(t.concorrencia) + "</strong></td>" +
              '  <td class="small-txt">' + esc(t.ocupacao) + "</td>" +
              '  <td class="small-txt muted">' + esc(t.destaqueEdital) + "</td>" +
              "</tr>"
            );
          }).join("");

          var openAttr = idx < 2 ? " open" : "";
          return (
            '<details class="res-obs-proc-card" id="proc-' + esc(p.id) + '"' + openAttr + ">" +
            '  <summary class="res-obs-proc-summary">' +
            '    <div class="res-obs-proc-title-wrap">' +
            '      <div class="res-obs-proc-kicker">' +
            '        <span class="badge">' + esc(categoryLabel(cats, p.category)) + "</span>" +
            '        <span class="badge">' + esc(p.region) + " (" + esc(p.uf) + ")</span>" +
            '        <span class="badge badge-ok">Banca: ' + esc(p.bancaAtual) + "</span>" +
            (p.statusPRM ? '        <span class="res-prm-badge">' + esc(p.statusPRM) + "</span>" : "") +
            "      </div>" +
            "      <strong>" + esc(p.name) + "</strong>" +
            "    </div>" +
            '    <div class="res-obs-proc-meta">' +
            '      <span class="badge">Vagas: ' + esc(p.vagasRecentes) + "</span>" +
            '      <span class="badge badge-warn">Concorr.: ' + esc(p.concorrenciaRecente) + "</span>" +
            '      <span class="resumo-acc-chevron" aria-hidden="true">▾</span>' +
            "    </div>" +
            "  </summary>" +
            '  <div class="res-obs-proc-body">' +
            '    <div class="res-obs-meta-grid">' +
            '      <div class="mini-card res-prose-card"><div class="res-prose-card-title">Histórico de Bancas (2020–2026)</div>' + formatObsTextHtml(p.bancasHistorico, "res-prose-p") + "</div>" +
            '      <div class="mini-card res-prose-card"><div class="res-prose-card-title">Formato da 1ª Fase</div>' + formatObsTextHtml(p.modeloProva, "res-prose-p") + "</div>" +
            '      <div class="mini-card res-prose-card"><div class="res-prose-card-title">2ª Fase / Critérios Finais</div>' + formatObsTextHtml(p.segundaFase, "res-prose-p") + "</div>" +
            '      <div class="mini-card res-prose-card"><div class="res-prose-card-title">Especialidades Mais Disputadas</div>' + formatObsTextHtml(p.especialidadesTop, "res-prose-p") + "</div>" +
            "    </div>" +
            '    <div class="callout callout-practice res-obs-callout">' +
            "      <strong>Tendência das Questões &amp; Estilo da Prova</strong>" + formatObsTextHtml(p.tendenciaQuestoes) +
            "    </div>" +
            '    <div class="callout callout-pearl res-obs-callout">' +
            "      <strong>Evolução da Ocupação das Vagas</strong>" + formatObsTextHtml(p.ocupacaoResumo) +
            "    </div>" +
            '    <div class="table-wrap">' +
            '      <table class="data-table">' +
            "        <thead><tr><th>Ano</th><th>Banca</th><th>Vagas</th><th>Inscritos / Inscrições</th><th>Concorrência</th><th>Ocupação</th><th>Destaque do Edital</th></tr></thead>" +
            "        <tbody>" + rowsHtml + "</tbody>" +
            "      </table>" +
            "    </div>" +
            '    <div class="small-txt muted">Fontes de referência: ' + esc(p.fontes) + "</div>" +
            "  </div>" +
            "</details>"
          );
        }).join("");

    return (
      '<div class="res-obs-stack">' +
      '  <section class="panel">' +
      '    <div class="filter-grid">' +
      "      <div>" +
      '        <label class="field-lbl" for="obs-search">Buscar processo, estado ou banca</label>' +
      '        <input type="search" class="input" id="obs-search" placeholder="Ex: ENARE, FUVEST, VUNESP, AREMG, Einstein, SP..." value="' + esc(filterQuery) + '" />' +
      "      </div>" +
      "      <div>" +
      '        <label class="field-lbl" for="obs-region">Região</label>' +
      '        <select class="input" id="obs-region">' + regOptions + "</select>" +
      "      </div>" +
      "      <div>" +
      '        <label class="field-lbl" for="obs-sort">Ordenação</label>' +
      '        <select class="input" id="obs-sort">' +
      '          <option value="default" ' + (sortMode === "default" ? "selected" : "") + ">Ordem Curatorial</option>" +
      '          <option value="vagas" ' + (sortMode === "vagas" ? "selected" : "") + ">Maior Oferta de Vagas</option>" +
      '          <option value="name" ' + (sortMode === "name" ? "selected" : "") + ">Nome (A–Z)</option>" +
      "        </select>" +
      "      </div>" +
      "    </div>" +
      '    <div class="resumo-filter-row" role="group" aria-label="Categorias de processos seletivos">' + catChips + "</div>" +
      "  </section>" +
      '  <div class="res-obs-proc-list">' + cardsHtml + "</div>" +
      "</div>"
    );
  }

  function sphereLabel(sphere) {
    if (sphere === "federal") return "Federal";
    if (sphere === "estadual") return "Estadual";
    if (sphere === "municipal") return "Municipal";
    if (sphere === "privado") return "Privado / Filantrópico";
    return "Nacional / Regulação";
  }

  function inferProcessSphere(proc) {
    if (!proc) return "estadual";
    if (proc.category === "municipal") return "municipal";
    if (proc.category === "privada_filantropica" || proc.category === "associacao") return "privado";
    if (proc.category === "nacional" || proc.category === "forcas_armadas" || proc.category === "sociedade_amb") return "federal";
    if (proc.id === "unifesp" || proc.id === "ufrj" || proc.id === "hcpa_ufrgs") return "federal";
    return "estadual";
  }

  function parseConcurrencyScore(str) {
    var s = String(str || "");
    if (!s || /N\/D|Varia|Pool|Regul|Migrada|Unificadas/i.test(s)) return -1;
    var nums = s.replace(/\./g, "").match(/\d+(?:,\d+)?/g);
    if (!nums || !nums.length) return -1;
    var v = parseFloat(nums[0].replace(",", "."));
    return isNaN(v) ? -1 : v;
  }

  function findProcessById(obs, pid) {
    var procs = Array.isArray(obs && obs.processes) ? obs.processes : [];
    for (var i = 0; i < procs.length; i++) {
      if (procs[i] && procs[i].id === pid) return procs[i];
    }
    return procs[0] || null;
  }

  function findPinById(mapData, pinId) {
    var pins = Array.isArray(mapData && mapData.pins) ? mapData.pins : [];
    for (var i = 0; i < pins.length; i++) {
      if (pins[i] && pins[i].id === pinId) return pins[i];
    }
    return null;
  }

  function renderProcessEvolutionChartSvg(tl, sphere, procName) {
    if (!Array.isArray(tl) || !tl.length) {
      return '<div class="panel muted small-txt">Sem série histórica registrada para este processo.</div>';
    }
    var sph = sphere || "estadual";
    var points = [];
    var numericPts = [];
    var i;
    for (i = 0; i < tl.length; i++) {
      var row = tl[i] || {};
      var val = parseConcurrencyScore(row.concorrencia);
      var pt = {
        idx: i,
        ano: String(row.ano || ""),
        val: val,
        label: String(row.concorrencia || "N/D"),
        vagas: String(row.vagas || ""),
        banca: String(row.banca || ""),
        ocupacao: String(row.ocupacao || "")
      };
      points.push(pt);
      if (val > 0) numericPts.push(pt);
    }

    if (!numericPts.length) {
      var stepCards = points.map(function (pt) {
        return (
          '<div class="res-timeline-step">' +
          '  <div class="res-timeline-yr">' + esc(pt.ano) + "</div>" +
          '  <div class="small-txt"><strong>' + esc(pt.banca || "Edital vigente") + "</strong></div>" +
          '  <div class="small-txt muted">' + esc(pt.vagas || "Vagas por ciclo") + "</div>" +
          '  <span class="badge">' + esc(pt.label) + "</span>" +
          "</div>"
        );
      }).join("");
      return (
        '<div class="res-evo-wrap">' +
        '  <div class="res-obs-lead" style="margin:0 0 12px">' + formatObsTextHtml("Este processo não divulga concorrência numérica única em todas as especialidades; acompanhe abaixo a linha do tempo dos editais e vagas entre 2020 e 2026.", "res-prose-p") + "</div>" +
        '  <div class="res-timeline-stepper">' + stepCards + "</div>" +
        "</div>"
      );
    }

    var firstPt = numericPts[0];
    var lastPt = numericPts[numericPts.length - 1];
    var peakPt = numericPts[0];
    var sumVal = 0;
    for (i = 0; i < numericPts.length; i++) {
      sumVal += numericPts[i].val;
      if (numericPts[i].val > peakPt.val) peakPt = numericPts[i];
    }
    var avgVal = sumVal / numericPts.length;
    var avgStr = avgVal.toFixed(1).replace(".", ",") + " c/v";

    var trendStr = "Série pontual";
    var trendCls = "";
    if (numericPts.length >= 2 && firstPt.val > 0) {
      var deltaPct = Math.round(((lastPt.val - firstPt.val) / firstPt.val) * 100);
      if (deltaPct >= 4) {
        trendStr = "+" + deltaPct + "% desde " + firstPt.ano;
        trendCls = "is-up";
      } else if (deltaPct <= -4) {
        trendStr = deltaPct + "% desde " + firstPt.ano;
        trendCls = "is-down";
      } else {
        trendStr = "Estável (" + (deltaPct >= 0 ? "+" : "") + deltaPct + "%)";
      }
    }

    var rawMax = Math.max(peakPt.val * 1.18, 4);
    var yMax = rawMax <= 10 ? Math.ceil(rawMax) : Math.ceil(rawMax / 5) * 5;

    var W = 720;
    var H = 262;
    var padL = 52;
    var padR = 26;
    var padT = 30;
    var padB = 50;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;
    var n = points.length;

    function xFor(idx) {
      if (n <= 1) return padL + plotW / 2;
      return padL + (idx / (n - 1)) * plotW;
    }
    function yFor(v) {
      return padT + plotH - (Math.max(0, v) / yMax) * plotH;
    }

    var gradId = "resEvoGrad_" + sph;
    var gridHtml = "";
    var yTicks = [0, 0.333, 0.666, 1];
    for (i = 0; i < yTicks.length; i++) {
      var r = yTicks[i];
      var gy = yFor(r * yMax).toFixed(1);
      var lblV = Math.round(r * yMax) + " c/v";
      gridHtml += '<line class="res-svg-grid" x1="' + padL + '" y1="' + gy + '" x2="' + (W - padR) + '" y2="' + gy + '"></line>';
      gridHtml += '<text class="res-svg-axis-lbl" x="' + (padL - 8) + '" y="' + (Number(gy) + 4).toFixed(1) + '" text-anchor="end">' + esc(lblV) + "</text>";
    }

    var avgY = yFor(avgVal).toFixed(1);
    var avgLineHtml =
      '<line class="res-evo-avg-line" x1="' + padL + '" y1="' + avgY + '" x2="' + (W - padR) + '" y2="' + avgY + '"></line>' +
      '<text class="res-evo-avg-lbl" x="' + (W - padR) + '" y="' + (Number(avgY) - 6).toFixed(1) + '" text-anchor="end">Média: ' + esc(avgStr) + "</text>";

    var polyCoords = [];
    for (i = 0; i < numericPts.length; i++) {
      var np = numericPts[i];
      polyCoords.push({ x: xFor(np.idx), y: yFor(np.val), pt: np });
    }

    var areaHtml = "";
    var lineHtml = "";
    if (polyCoords.length >= 2) {
      var ptsStr = polyCoords.map(function (c) { return c.x.toFixed(1) + "," + c.y.toFixed(1); }).join(" ");
      var baseY = (padT + plotH).toFixed(1);
      var areaPts = polyCoords[0].x.toFixed(1) + "," + baseY + " " + ptsStr + " " + polyCoords[polyCoords.length - 1].x.toFixed(1) + "," + baseY;
      areaHtml = '<polygon class="res-evo-area is-' + esc(sph) + '" points="' + areaPts + '" fill="url(#' + esc(gradId) + ')"></polygon>';
      lineHtml = '<polyline class="res-evo-line is-' + esc(sph) + '" points="' + ptsStr + '"></polyline>';
    }

    var nodesHtml = "";
    for (i = 0; i < points.length; i++) {
      var p = points[i];
      var px = xFor(i);
      var shortVagas = p.vagas.length > 16 ? p.vagas.slice(0, 15) + "…" : p.vagas;
      nodesHtml += '<text class="res-svg-yr-lbl" x="' + px.toFixed(1) + '" y="' + (H - 24) + '" text-anchor="middle">' + esc(p.ano) + "</text>";
      nodesHtml += '<text class="res-svg-sub-lbl" x="' + px.toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle">' + esc(shortVagas) + "</text>";

      if (p.val > 0) {
        var py = yFor(p.val);
        var isPeak = p.idx === peakPt.idx;
        var tip = p.ano + " · " + p.label + " · Vagas: " + p.vagas + " · Banca: " + p.banca + (p.ocupacao ? " · Ocupação: " + p.ocupacao : "");
        if (isPeak) {
          nodesHtml += '<circle class="res-evo-peak-ring is-' + esc(sph) + '" cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="10.5"></circle>';
        }
        nodesHtml += '<circle class="res-evo-dot is-' + esc(sph) + (isPeak ? " is-peak" : "") + '" cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="' + (isPeak ? "6.5" : "5.5") + '"><title>' + esc(tip) + "</title></circle>";
        nodesHtml += '<text class="res-evo-val-lbl' + (isPeak ? " is-peak" : "") + '" x="' + px.toFixed(1) + '" y="' + (py - (isPeak ? 15 : 12)).toFixed(1) + '" text-anchor="middle">' + esc(p.label) + "</text>";
      } else {
        var ndY = padT + plotH - 8;
        nodesHtml += '<circle class="res-evo-dot is-nd" cx="' + px.toFixed(1) + '" cy="' + ndY.toFixed(1) + '" r="4"><title>' + esc(p.ano) + " · " + esc(p.label) + "</title></circle>";
        nodesHtml += '<text class="res-svg-val-muted" x="' + px.toFixed(1) + '" y="' + (ndY - 10).toFixed(1) + '" text-anchor="middle">N/D</text>';
      }
    }

    return (
      '<div class="res-evo-wrap">' +
      '  <div class="res-evo-kpis">' +
      '    <div class="res-evo-kpi"><span>Início (' + esc(firstPt.ano) + ')</span><strong>' + esc(firstPt.label) + "</strong></div>" +
      '    <div class="res-evo-kpi"><span>Pico (' + esc(peakPt.ano) + ')</span><strong>' + esc(peakPt.label) + "</strong></div>" +
      '    <div class="res-evo-kpi"><span>Ciclo recente (' + esc(lastPt.ano) + ')</span><strong>' + esc(lastPt.label) + "</strong></div>" +
      '    <div class="res-evo-kpi"><span>Tendência na série</span><strong class="' + esc(trendCls) + '">' + esc(trendStr) + "</strong></div>" +
      "  </div>" +
      '  <svg class="res-evo-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Gráfico de evolução da concorrência de ' + esc(procName || "edital") + ' entre 2020 e 2026">' +
      "    <defs>" +
      '      <linearGradient id="' + esc(gradId) + '" x1="0" y1="0" x2="0" y2="1">' +
      '        <stop offset="0%" class="res-evo-stop-start is-' + esc(sph) + '"></stop>' +
      '        <stop offset="100%" class="res-evo-stop-end"></stop>' +
      "      </linearGradient>" +
      "    </defs>" +
      gridHtml + avgLineHtml + areaHtml + lineHtml + nodesHtml +
      "  </svg>" +
      '  <div class="res-evo-legend small-txt muted">' +
      '    <span><i class="res-legend-dot is-' + esc(sph) + '"></i>Concorrência por ciclo (c/v)</span>' +
      '    <span><i class="res-legend-ring"></i>Pico da série histórica</span>' +
      '    <span><i class="res-legend-dash"></i>Média histórica (' + esc(avgStr) + ")</span>" +
      "  </div>" +
      "</div>"
    );
  }

  function renderSubpastaFolder(obs, mapData) {
    var allPins = Array.isArray(mapData && mapData.pins) ? mapData.pins : [];
    var allProcs = Array.isArray(obs && obs.processes) ? obs.processes : [];
    var states27 = Array.isArray(obs && obs.statesCoverage27) ? obs.statesCoverage27 : [];

    var statePins = allPins.filter(function (pn) {
      return pn && pn.uf === folderStateUf;
    });
    var selectedPin = findPinById(mapData, folderPinId);
    if (!selectedPin || selectedPin.uf !== folderStateUf) {
      selectedPin = statePins[0] || null;
    }

    var focusedProc = folderProcessId ? findProcessById(obs, folderProcessId) : (selectedPin ? findProcessById(obs, selectedPin.processId) : allProcs[0]);
    if (!focusedProc && allProcs.length) focusedProc = allProcs[0];

    var focusedSphere = selectedPin ? selectedPin.sphere : inferProcessSphere(focusedProc);
    var stateInfo = null;
    var i;
    for (i = 0; i < states27.length; i++) {
      if (states27[i] && states27[i].uf === folderStateUf) {
        stateInfo = states27[i];
        break;
      }
    }

    var pinChipsHtml = statePins.map(function (pn) {
      var isAct = selectedPin && pn.id === selectedPin.id;
      return (
        '<button type="button" class="filter-chip ' + (isAct ? "is-active" : "") + '" data-folder-pin="' + esc(pn.id) + '">' +
        '  <span class="res-sphere-dot is-' + esc(pn.sphere) + '"></span>' +
        "  <span>" + esc(pn.shortLabel) + " (" + esc(pn.city) + ")</span>" +
        "</button>"
      );
    }).join("");

    // Gráfico SVG didático de evolução 2020-2026 do processo focado
    var tl = focusedProc && Array.isArray(focusedProc.timeline2020_2026) ? focusedProc.timeline2020_2026 : [];
    var evoChartHtml = renderProcessEvolutionChartSvg(tl, focusedSphere, focusedProc ? (focusedProc.shortName || focusedProc.name) : "Edital");

    var procRowsHtml = tl.map(function (t) {
      return (
        "<tr>" +
        "  <td><strong>" + esc(t.ano) + "</strong></td>" +
        '  <td class="small-txt">' + esc(t.banca) + "</td>" +
        '  <td class="small-txt">' + esc(t.vagas) + "</td>" +
        '  <td class="small-txt">' + esc(t.inscritos) + "</td>" +
        '  <td class="small-txt"><strong>' + esc(t.concorrencia) + "</strong></td>" +
        '  <td class="small-txt">' + esc(t.ocupacao) + "</td>" +
        '  <td class="small-txt muted">' + esc(t.destaqueEdital) + "</td>" +
        "</tr>"
      );
    }).join("");

    // Subpasta Nacional: comparativo de concorrência de todos e evolução 2020-2026
    var primaryCityByProc = {};
    for (i = 0; i < allPins.length; i++) {
      var pn = allPins[i];
      if (pn && pn.processId && !primaryCityByProc[pn.processId]) {
        primaryCityByProc[pn.processId] = pn.city + "/" + pn.uf;
      }
    }

    var compList = allProcs.filter(function (pr) {
      if (folderSphereFilter === "all") return true;
      return inferProcessSphere(pr) === folderSphereFilter;
    });

    // Painel de ranking visual de concorrências mensuradas
    var rankedItems = compList.map(function (pr) {
      var score = parseConcurrencyScore(pr.concorrenciaRecente);
      return { proc: pr, score: score, sphere: inferProcessSphere(pr) };
    }).filter(function (it) {
      return it.score > 0;
    }).sort(function (a, b) {
      return b.score - a.score;
    });
    var topScore = rankedItems.length ? rankedItems[0].score : 1;
    var medianScore = 0;
    if (rankedItems.length) {
      var midIdx = Math.floor(rankedItems.length / 2);
      medianScore = rankedItems.length % 2 === 1
        ? rankedItems[midIdx].score
        : (rankedItems[midIdx - 1].score + rankedItems[midIdx].score) / 2;
    }
    var medianBarHtml = rankedItems.length
      ? '<div class="res-comp-median-bar small-txt">' +
        '  <span>Processos com série numérica: <strong>' + rankedItems.length + "</strong></span>" +
        '  <span>Mediana da esfera: <strong>' + esc(medianScore.toFixed(1).replace(".", ",")) + " c/v</strong></span>" +
        '  <span>Maior disputa: <strong>' + esc(rankedItems[0].proc.shortName || rankedItems[0].proc.name) + " (" + esc(rankedItems[0].proc.concorrenciaRecente) + ")</strong></span>" +
        "</div>"
      : "";

    var rankHtml = rankedItems.map(function (it, rIdx) {
      var wPct = Math.max(6, Math.round((it.score / topScore) * 100));
      var isFoc = focusedProc && it.proc.id === focusedProc.id;
      var locStr = primaryCityByProc[it.proc.id] || it.proc.uf || "Nacional";
      return (
        '<button type="button" class="res-comp-row ' + (isFoc ? "is-focused" : "") + '" data-folder-proc="' + esc(it.proc.id) + '" data-folder-uf="' + esc(it.proc.uf || folderStateUf) + '">' +
        '  <div class="res-comp-lbl">' +
        '    <span class="res-comp-rank-num">#' + (rIdx + 1) + "</span>" +
        '    <span class="res-sphere-dot is-' + esc(it.sphere) + '"></span>' +
        "    <strong>" + esc(it.proc.shortName || it.proc.name) + "</strong>" +
        '    <span class="small-txt muted">(' + esc(locStr) + ")</span>" +
        "  </div>" +
        '  <div class="res-comp-bar-wrap"><div class="res-comp-bar-fill is-' + esc(it.sphere) + '" style="width:' + wPct + '%"></div></div>' +
        '  <div class="res-comp-val"><strong>' + esc(it.proc.concorrenciaRecente) + "</strong></div>" +
        "</button>"
      );
    }).join("");

    // Tabela Matriz Nacional 2020-2026
    var years = ["2020", "2021", "2022", "2023", "2024", "2025", "2026"];
    var matrixRows = compList.map(function (pr) {
      var sph = inferProcessSphere(pr);
      var isFoc = focusedProc && pr.id === focusedProc.id;
      var locStr = primaryCityByProc[pr.id] || pr.uf || "BR";
      var byYear = {};
      var arr = Array.isArray(pr.timeline2020_2026) ? pr.timeline2020_2026 : [];
      for (var yi = 0; yi < arr.length; yi++) {
        if (arr[yi] && arr[yi].ano) byYear[String(arr[yi].ano)] = arr[yi].concorrencia;
      }
      var yearCells = years.map(function (yr) {
        return '<td class="small-txt">' + esc(byYear[yr] || "—") + "</td>";
      }).join("");
      var jumpUf = (pr.uf || folderStateUf).split("/")[0];
      return (
        '<tr class="' + (isFoc ? "is-focused-row" : "") + '">' +
        '  <td><strong>' + esc(pr.shortName || pr.name) + '</strong><div class="small-txt muted">' + esc(locStr) + "</div></td>" +
        '  <td><span class="res-sphere-badge is-' + esc(sph) + '">' + esc(sphereLabel(sph)) + "</span></td>" +
        yearCells +
        '  <td><button type="button" class="btn btn-ghost btn-sm" data-folder-proc="' + esc(pr.id) + '" data-folder-uf="' + esc(jumpUf) + '">Focar</button></td>' +
        "</tr>"
      );
    }).join("");

    var sphereChips = [
      { id: "all", label: "Todas as Esferas (" + allProcs.length + ")" },
      { id: "federal", label: "● Federal" },
      { id: "estadual", label: "● Estadual" },
      { id: "municipal", label: "● Municipal" },
      { id: "privado", label: "● Privado / Filantrópico" }
    ].map(function (sp) {
      return '<button type="button" class="filter-chip ' + (folderSphereFilter === sp.id ? "is-active" : "") + '" data-folder-sphere="' + esc(sp.id) + '">' + esc(sp.label) + "</button>";
    }).join("");

    return (
      '<div class="res-obs-stack">' +
      '  <section class="panel">' +
      '    <div class="res-folder-head">' +
      "      <div>" +
      '        <div class="res-obs-proc-kicker">' +
      '          <span class="res-obs-uf-badge">' + esc(folderStateUf) + "</span>" +
      '          <span class="res-sphere-badge is-' + esc(focusedSphere) + '">' + esc(sphereLabel(focusedSphere)) + "</span>" +
      (selectedPin ? '          <span class="badge">Cidade: ' + esc(selectedPin.city) + "/" + esc(selectedPin.uf) + "</span>" : "") +
      (focusedProc && focusedProc.statusPRM ? '          <span class="res-prm-badge">' + esc(focusedProc.statusPRM) + "</span>" : "") +
      "        </div>" +
      '        <h2 style="margin:6px 0 4px">Subpasta · ' + esc(focusedProc ? focusedProc.name : (stateInfo ? stateInfo.state : folderStateUf)) + "</h2>" +
      (stateInfo
        ? '        <div class="res-obs-lead">' + formatObsTextHtml(stateInfo.state + " (" + stateInfo.region + ") — Adesão ENARE: " + stateInfo.enareAdhesion + ". " + stateInfo.editalChanges2020_2026, "res-prose-p") + "</div>"
        : "") +
      "      </div>" +
      '      <div class="res-obs-actions">' +
      '        <button type="button" class="btn btn-ghost btn-sm" id="obs-scroll-map">↑ Ver no Mapa</button>' +
      '        <button type="button" class="btn btn-primary btn-sm" data-map-back="1">✕ Limpar Seleção (Mostrar Todo o Brasil)</button>' +
      "      </div>" +
      "    </div>" +
      (pinChipsHtml
        ? '    <div style="margin-top:12px">' +
          '      <div class="small-txt muted" style="margin-bottom:6px"><strong>Editais mapeados em ' + esc(stateInfo ? stateInfo.state : folderStateUf) + " (clique para alternar na subpasta):</strong></div>" +
          '      <div class="resumo-filter-row">' + pinChipsHtml + "</div>" +
          "    </div>"
        : "") +
      (focusedProc
        ? '    <div class="res-obs-meta-grid" style="margin-top:18px">' +
          '      <div class="mini-card res-prose-card"><div class="res-prose-card-title">Banca Atual &amp; Histórico</div>' + formatObsTextHtml(focusedProc.bancaAtual + " · " + focusedProc.bancasHistorico, "res-prose-p") + "</div>" +
          '      <div class="mini-card res-prose-card"><div class="res-prose-card-title">Formato &amp; 2ª Fase</div>' + formatObsTextHtml(focusedProc.modeloProva + " | 2ª fase: " + focusedProc.segundaFase, "res-prose-p") + "</div>" +
          '      <div class="mini-card res-prose-card"><div class="res-prose-card-title">Especialidades Mais Disputadas</div>' + formatObsTextHtml(focusedProc.especialidadesTop, "res-prose-p") + "</div>" +
          '      <div class="mini-card res-prose-card"><div class="res-prose-card-title">Tendência das Questões &amp; Ocupação</div>' + formatObsTextHtml(focusedProc.tendenciaQuestoes, "res-prose-p") + "</div>" +
          "    </div>" +
          '    <div style="margin-top:22px">' +
          '      <div class="didactic-sec-title">Evolução da Concorrência deste Edital (2020–2026)</div>' +
          evoChartHtml +
          "    </div>" +
          '    <div class="table-wrap" style="margin-top:16px">' +
          '      <table class="data-table"><thead><tr><th>Ano</th><th>Banca</th><th>Vagas</th><th>Inscritos / Inscrições</th><th>Concorrência</th><th>Ocupação</th><th>Destaque</th></tr></thead><tbody>' + procRowsHtml + "</tbody></table>" +
          "    </div>"
        : "") +
      "  </section>" +
      '  <section class="panel">' +
      '    <div class="panel-header">' +
      "      <div>" +
      '        <span class="hero-kicker">SUBPASTA NACIONAL · COMPARATIVO DE CONCORRÊNCIAS NO BRASIL</span>' +
      "        <h3>Concorrências de Todos os Processos &amp; Evolução (2020–2026)</h3>" +
      '        <div class="res-obs-lead">' + formatObsTextHtml("Referência nacional CNRM/MEC (R1): ocupação subiu de 75,4% (2020) e 72,2% (2021) para 80,8% (2024). Compare abaixo o edital aberto em destaque com todas as instituições.", "res-prose-p") + "</div>" +
      "      </div>" +
      '      <div class="resumo-filter-row">' + sphereChips + "</div>" +
      "    </div>" +
      medianBarHtml +
      (rankHtml ? '    <div class="res-comp-list">' + rankHtml + "</div>" : "") +
      '    <div class="table-wrap" style="margin-top:18px">' +
      '      <table class="data-table">' +
      "        <thead><tr><th>Processo (Cidade/UF)</th><th>Esfera</th><th>2020</th><th>2021</th><th>2022</th><th>2023</th><th>2024</th><th>2025</th><th>2026</th><th>Ação</th></tr></thead>" +
      "        <tbody>" + matrixRows + "</tbody>" +
      "      </table>" +
      "    </div>" +
      "  </section>" +
      "</div>"
    );
  }

  function renderMapaTab(obs) {
    var mapData = obs.brazilMap || null;
    if (!mapData || !Array.isArray(mapData.states)) {
      return '<div class="panel empty-state"><h3>Malha geográfica do Brasil não carregada.</h3><p class="muted">Verifique se mapa_brasil_editais_residencia.js está registrado em data/manifest.js.</p></div>';
    }

    var allPins = Array.isArray(mapData.pins) ? mapData.pins : [];
    var allProcs = Array.isArray(obs.processes) ? obs.processes : [];
    var states27 = Array.isArray(obs.statesCoverage27) ? obs.statesCoverage27 : [];
    var regByUf = {};
    var i;
    for (i = 0; i < states27.length; i++) {
      if (states27[i]) regByUf[states27[i].uf] = states27[i].region;
    }

    var hasSelection = !!folderStateUf;
    var activePinId = folderPinId;
    if (hasSelection && !activePinId) {
      for (i = 0; i < allPins.length; i++) {
        if (allPins[i] && allPins[i].uf === folderStateUf) {
          activePinId = allPins[i].id;
          break;
        }
      }
    }

    var q = normalizeText(mapSearch.trim());
    var filteredPins = allPins.filter(function (pn) {
      if (!pn) return false;
      if (selectedSphere !== "all" && pn.sphere !== selectedSphere) return false;
      if (selectedMapRegion !== "all" && regByUf[pn.uf] !== selectedMapRegion) return false;
      if (!q) return true;
      var hay = normalizeText((pn.label || "") + " " + (pn.shortLabel || "") + " " + (pn.city || "") + " " + (pn.uf || "") + " " + sphereLabel(pn.sphere));
      return hay.indexOf(q) !== -1;
    });

    var sphereChips = [
      { id: "all", label: "Todos (" + allPins.length + ")", cls: "" },
      { id: "federal", label: "Federal", cls: "is-federal" },
      { id: "estadual", label: "Estadual", cls: "is-estadual" },
      { id: "municipal", label: "Municipal", cls: "is-municipal" },
      { id: "privado", label: "Privado / Filantrópico", cls: "is-privado" }
    ].map(function (sp) {
      return (
        '<button type="button" class="filter-chip ' + (selectedSphere === sp.id ? "is-active" : "") + '" data-map-sphere="' + esc(sp.id) + '">' +
        (sp.cls ? '<span class="res-sphere-dot ' + sp.cls + '"></span>' : "") +
        "  <span>" + esc(sp.label) + "</span>" +
        "</button>"
      );
    }).join("");

    var regOptions = ["all", "Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"].map(function (rg) {
      var lbl = rg === "all" ? "Todas as Regiões" : rg;
      return '<option value="' + esc(rg) + '" ' + (selectedMapRegion === rg ? "selected" : "") + ">" + esc(lbl) + "</option>";
    }).join("");

    var sortedUfs = mapData.states.slice().sort(function (a, b) {
      return String(a.uf || "").localeCompare(String(b.uf || ""));
    });
    var ufJumpOptions = ['<option value="">Ir para UF (27)...</option>'].concat(sortedUfs.map(function (st) {
      return '<option value="' + esc(st.uf) + '" ' + (folderStateUf === st.uf ? "selected" : "") + ">" + esc(st.uf) + " — " + esc(st.name) + "</option>";
    })).join("");

    var statesSvgHtml = mapData.states.map(function (st) {
      var isSelUf = hasSelection && st.uf === folderStateUf;
      var dimmed = (!hasSelection && selectedMapRegion !== "all" && st.region !== selectedMapRegion) ? " is-dimmed" : "";
      var selCls = isSelUf ? " is-selected" : "";
      var titleTxt = st.name + " (" + st.uf + ") — Clique para evidenciar e abrir subpasta de editais";
      return (
        '<path class="res-map-uf' + dimmed + selCls + '" d="' + esc(st.d) + '" data-map-uf="' + esc(st.uf) + '" tabindex="0" role="button" aria-label="' + esc(titleTxt) + '">' +
        "  <title>" + esc(titleTxt) + "</title>" +
        "</path>" +
        '<text class="res-map-uf-lbl' + selCls + '" x="' + esc(st.lx) + '" y="' + esc(st.ly) + '" text-anchor="middle" dominant-baseline="central">' + esc(st.uf) + "</text>"
      );
    }).join("");

    var pinsSvgHtml = filteredPins.map(function (pn) {
      var pr = findProcessById(obs, pn.processId);
      var concStr = pr ? pr.concorrenciaRecente : "Consultar";
      var ttip = pn.label + " • " + pn.city + "/" + pn.uf + " (" + sphereLabel(pn.sphere) + ") — Concorr.: " + concStr;
      var isPinSel = hasSelection && pn.id === activePinId;
      var isInUf = hasSelection && pn.uf === folderStateUf;
      var extraCls = (isPinSel ? " is-selected" : "") + (isInUf ? " is-in-state" : "");
      return (
        '<g class="res-map-pin is-' + esc(pn.sphere) + extraCls + '" data-map-pin="' + esc(pn.id) + '" tabindex="0" role="button" aria-label="' + esc(ttip) + '">' +
        "  <title>" + esc(ttip) + "</title>" +
        '  <circle class="res-map-pin-halo" cx="' + esc(pn.x) + '" cy="' + esc(pn.y) + '" r="8.5" />' +
        '  <circle class="res-map-pin-dot" cx="' + esc(pn.x) + '" cy="' + esc(pn.y) + '" r="4.5" />' +
        "</g>"
      );
    }).join("");

    var sidebarPins = filteredPins.slice();
    var inStateCount = 0;
    if (hasSelection) {
      for (i = 0; i < sidebarPins.length; i++) {
        if (sidebarPins[i].uf === folderStateUf) inStateCount++;
      }
      sidebarPins.sort(function (a, b) {
        var aIn = a.uf === folderStateUf ? 0 : 1;
        var bIn = b.uf === folderStateUf ? 0 : 1;
        return aIn - bIn;
      });
    }

    var dividerAdded = false;
    var sidebarListHtml = sidebarPins.length === 0
      ? '<div class="muted small-txt" style="padding:16px;text-align:center">Nenhum edital encontrado para este filtro.</div>'
      : sidebarPins.map(function (pn) {
          var pr = findProcessById(obs, pn.processId);
          var concStr = pr ? pr.concorrenciaRecente : "";
          var isBtnSel = hasSelection && pn.id === activePinId;
          var isBtnDim = hasSelection && pn.uf !== folderStateUf;
          var dividerHtml = "";
          if (hasSelection && isBtnDim && !dividerAdded && inStateCount > 0) {
            dividerAdded = true;
            dividerHtml = '<div class="res-map-sidebar-divider">Outras UFs (escurecidas no mapa)</div>';
          }
          return (
            dividerHtml +
            '<button type="button" class="res-map-pin-btn' + (isBtnSel ? " is-selected" : "") + (isBtnDim ? " is-dimmed" : "") + '" data-map-pin="' + esc(pn.id) + '">' +
            '  <div class="res-map-pin-btn-top">' +
            '    <span class="res-sphere-dot is-' + esc(pn.sphere) + '"></span>' +
            "    <strong>" + esc(pn.shortLabel) + "</strong>" +
            '    <span class="badge">' + esc(pn.city) + "/" + esc(pn.uf) + "</span>" +
            "  </div>" +
            '  <div class="small-txt muted" style="display:flex;justify-content:space-between;gap:8px;width:100%">' +
            "    <span>" + esc(sphereLabel(pn.sphere)) + "</span>" +
            "    <span>" + esc(concStr) + "</span>" +
            "  </div>" +
            "</button>"
          );
        }).join("");

    var sidebarHeadCount = hasSelection
      ? (inStateCount + " em " + folderStateUf + " · " + filteredPins.length + " no Brasil")
      : String(filteredPins.length);

    var subpastaHtml = hasSelection ? renderSubpastaFolder(obs, mapData) : "";

    return (
      '<div class="res-obs-stack">' +
      '  <section class="panel" id="obs-map-anchor">' +
      '    <div class="panel-header">' +
      "      <div>" +
      '        <span class="hero-kicker">GEO-LOCALIZAÇÃO POR CIDADE &amp; ESFERA (IBGE · 27 UFs · SPOTLIGHT)</span>' +
      "        <h3>Mapa Interativo dos Editais no Brasil (" + filteredPins.length + " locais · " + allProcs.length + " processos)</h3>" +
      '        <p class="muted small-txt">Ao clicar em um estado ou marcador (Federal, Estadual, Municipal ou Privado/Filantrópico), os demais territórios e marcadores escurecem para deixar o local clicado em evidência e abrir a subpasta nacional logo abaixo.</p>' +
      "      </div>" +
      (hasSelection
        ? '<div class="res-obs-actions"><button type="button" class="btn btn-primary btn-sm" data-map-back="1">✕ Limpar Seleção (Mostrar Todo o Brasil)</button></div>'
        : "") +
      "    </div>" +
      '    <div class="filter-grid">' +
      "      <div>" +
      '        <label class="field-lbl" for="obs-map-search">Buscar cidade, instituição ou UF</label>' +
      '        <input type="search" class="input" id="obs-map-search" placeholder="Ex: São Paulo, Campinas, Joinville, Einstein, Mário Gatti, DF..." value="' + esc(mapSearch) + '" />' +
      "      </div>" +
      "      <div>" +
      '        <label class="field-lbl" for="obs-map-region">Região</label>' +
      '        <select class="input" id="obs-map-region">' + regOptions + "</select>" +
      "      </div>" +
      "      <div>" +
      '        <label class="field-lbl" for="obs-map-uf-jump">Atalho por Estado (UF)</label>' +
      '        <select class="input" id="obs-map-uf-jump">' + ufJumpOptions + "</select>" +
      "      </div>" +
      "    </div>" +
      '    <div class="res-map-legend" role="group" aria-label="Filtrar por esfera administrativa">' + sphereChips + "</div>" +
      '    <div class="res-map-layout">' +
      '      <div class="res-map-stage">' +
      '        <svg class="res-map-svg' + (hasSelection ? " has-selection" : "") + '" viewBox="' + esc(mapData.viewBox || "0 0 680 680") + '" role="img" aria-label="Mapa interativo dos editais de Residência Médica no Brasil">' +
      statesSvgHtml +
      pinsSvgHtml +
      "        </svg>" +
      '        <div class="small-txt muted" style="text-align:center;margin-top:8px">' + esc(mapData.sourceLabel || "Malha IBGE 27 UFs") + "</div>" +
      "      </div>" +
      '      <div class="res-map-sidebar">' +
      '        <div class="res-map-sidebar-head"><strong>Cidades &amp; Editais (' + esc(sidebarHeadCount) + ")</strong><span class=\"small-txt muted\">Clique para destacar e abrir</span></div>" +
      '        <div class="res-map-pin-list">' + sidebarListHtml + "</div>" +
      "      </div>" +
      "    </div>" +
      "  </section>" +
      subpastaHtml +
      "</div>"
    );
  }

  function renderEstadosTab(obs) {
    var states = Array.isArray(obs.statesCoverage27) ? obs.statesCoverage27 : [];
    var q = normalizeText(stateQuery.trim());
    var filtered = states.filter(function (st) {
      if (selectedStateRegion !== "all" && st.region !== selectedStateRegion) return false;
      if (selectedEnareFilter !== "all" && st.enareAdhesion !== selectedEnareFilter) return false;
      if (!q) return true;
      var hay = normalizeText(
        (st.uf || "") + " " + (st.state || "") + " " + (st.region || "") + " " +
        (st.mainProcesses || "") + " " + (st.currentBoards || "") + " " + (st.boardChanges2020_2026 || "")
      );
      return hay.indexOf(q) !== -1;
    });

    var regOptions = ["all", "Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"].map(function (rg) {
      var lbl = rg === "all" ? "Todas as Regiões (27 UFs)" : rg;
      return '<option value="' + esc(rg) + '" ' + (selectedStateRegion === rg ? "selected" : "") + ">" + esc(lbl) + "</option>";
    }).join("");

    var enareOptions = ["all", "Total/Majoritária", "Mista", "Parcial"].map(function (en) {
      var lbl = en === "all" ? "Toda Adesão ENARE" : ("Adesão " + en);
      return '<option value="' + esc(en) + '" ' + (selectedEnareFilter === en ? "selected" : "") + ">" + esc(lbl) + "</option>";
    }).join("");

    var rowsHtml = filtered.length === 0
      ? '<tr><td colspan="8" class="muted" style="text-align:center;padding:24px">Nenhuma UF encontrada para os filtros selecionados.</td></tr>'
      : filtered.map(function (st) {
          var adhBadge = st.enareAdhesion === "Total/Majoritária"
            ? "badge-ok"
            : (st.enareAdhesion === "Mista" ? "badge-warn" : "");
          return (
            "<tr>" +
            '  <td><span class="res-obs-uf-badge">' + esc(st.uf) + "</span> <strong>" + esc(st.state) + '</strong><div class="small-txt muted">' + esc(st.region) + "</div></td>" +
            '  <td class="small-txt">' + esc(st.mainProcesses) + "</td>" +
            '  <td><span class="badge ' + adhBadge + '">' + esc(st.enareAdhesion) + "</span></td>" +
            '  <td class="small-txt"><strong>' + esc(st.currentBoards) + '</strong><div class="muted" style="margin-top:4px">' + esc(st.boardChanges2020_2026) + "</div></td>" +
            '  <td class="small-txt">' + esc(st.editalChanges2020_2026) + "</td>" +
            '  <td class="small-txt">' + esc(st.cycleStatus) + "</td>" +
            '  <td class="small-txt muted">' + esc(st.officialPortals) + "</td>" +
            '  <td><button type="button" class="btn btn-ghost btn-sm" data-state-open-map="' + esc(st.uf) + '">Mapa →</button></td>' +
            "</tr>"
          );
        }).join("");

    return (
      '<div class="res-obs-stack">' +
      '  <section class="panel">' +
      '    <div class="panel-header">' +
      "      <div>" +
      '        <span class="hero-kicker">VARREDURA NACIONAL COMPLETA · 26 ESTADOS + DISTRITO FEDERAL</span>' +
      "        <h3>Mapa Estadual de Processos, Bancas e Editais (" + filtered.length + " de " + states.length + " UFs)</h3>" +
      '        <p class="muted small-txt">Mapeamento completo dos processos abertos/fechados (2020–2026), nível de adesão ao ENARE/ENAMED, trocas de banca e mudanças de editais em cada unidade federativa.</p>' +
      "      </div>" +
      "    </div>" +
      '    <div class="filter-grid">' +
      "      <div>" +
      '        <label class="field-lbl" for="obs-state-search">Buscar estado, sigla (UF), hospital ou banca</label>' +
      '        <input type="search" class="input" id="obs-state-search" placeholder="Ex: DF, SP, CE, PE, FUVEST, AREMG, FUNDATEC..." value="' + esc(stateQuery) + '" />' +
      "      </div>" +
      "      <div>" +
      '        <label class="field-lbl" for="obs-state-region">Região</label>' +
      '        <select class="input" id="obs-state-region">' + regOptions + "</select>" +
      "      </div>" +
      "      <div>" +
      '        <label class="field-lbl" for="obs-state-enare">Adesão ao ENARE / ENAMED</label>' +
      '        <select class="input" id="obs-state-enare">' + enareOptions + "</select>" +
      "      </div>" +
      "    </div>" +
      '    <div class="table-wrap">' +
      '      <table class="data-table">' +
      "        <thead><tr><th>UF / Estado</th><th>Principais Processos (2020–2026)</th><th>Adesão ENARE</th><th>Bancas &amp; Trocas (2020–2026)</th><th>Mudanças nos Editais</th><th>Status Ciclos (2020–2026)</th><th>Fontes / Portais</th><th>Mapa</th></tr></thead>" +
      "        <tbody>" + rowsHtml + "</tbody>" +
      "      </table>" +
      "    </div>" +
      "  </section>" +
      "</div>"
    );
  }

  function renderBancasTab(obs) {
    var regTimeline = Array.isArray(obs.regulatoryTimeline2020_2026) ? obs.regulatoryTimeline2020_2026 : [];
    var transitions = Array.isArray(obs.boardTransitions) ? obs.boardTransitions : [];
    var audit = obs.annulmentsAudit || {};
    var scoringRules = Array.isArray(audit.scoringRules) ? audit.scoringRules : [];
    var topCauses = Array.isArray(audit.topCauses) ? audit.topCauses : [];
    var records = Array.isArray(audit.records) ? audit.records : [];
    var boards = Array.isArray(obs.boardsAnalysis) ? obs.boardsAnalysis : [];

    var regRows = regTimeline.map(function (r) {
      return (
        "<tr>" +
        "  <td><strong>" + esc(r.period) + "</strong></td>" +
        '  <td class="small-txt"><strong>' + esc(r.framework) + "</strong></td>" +
        '  <td class="small-txt">' + esc(r.keyChanges) + "</td>" +
        "</tr>"
      );
    }).join("");

    var transRows = transitions.map(function (tr) {
      return (
        "<tr>" +
        "  <td><strong>" + esc(tr.process) + "</strong></td>" +
        '  <td class="small-txt">' + esc(tr.before) + "</td>" +
        '  <td class="small-txt">' + esc(tr.middle) + "</td>" +
        '  <td class="small-txt"><strong>' + esc(tr.current2026) + "</strong></td>" +
        '  <td class="small-txt muted">' + esc(tr.impact) + "</td>" +
        "</tr>"
      );
    }).join("");

    var ruleCards = scoringRules.map(function (rl) {
      return (
        '<div class="mini-card">' +
        "  <h4>" + esc(rl.title) + "</h4>" +
        '  <p class="small-txt"><strong>Onde se aplica:</strong> ' + esc(rl.exams) + "</p>" +
        '  <p class="small-txt muted">' + esc(rl.effect) + "</p>" +
        "</div>"
      );
    }).join("");

    var recordRows = records.map(function (rec) {
      return (
        "<tr>" +
        "  <td><strong>" + esc(rec.exam) + '</strong><div class="small-txt muted">' + esc(rec.board) + "</div></td>" +
        '  <td class="small-txt">' + esc(rec.cycle) + "</td>" +
        '  <td class="small-txt"><strong>' + esc(rec.annulled) + "</strong></td>" +
        '  <td class="small-txt">' + esc(rec.changed) + "</td>" +
        '  <td class="small-txt">' + esc(rec.ruleImpact) + "</td>" +
        '  <td class="small-txt muted">' + esc(rec.details) + "</td>" +
        "</tr>"
      );
    }).join("");

    var causesHtml = topCauses.map(function (c) {
      return "<li>" + esc(c) + "</li>";
    }).join("");

    var cards = boards.map(function (b) {
      var archHtml = (b.questionArchetypes || []).map(function (item) {
        return "<li>" + esc(item) + "</li>";
      }).join("");
      return (
        '<article class="panel res-obs-board-card">' +
        '  <div class="res-obs-board-head">' +
        '    <span class="hero-kicker">PERFIL DE BANCA &amp; COBRANÇA</span>' +
        "    <h3>" + esc(b.name) + "</h3>" +
        '    <p class="small-txt muted"><strong>Abrangência:</strong> ' + esc(b.scope) + "</p>" +
        '    <p class="small-txt muted"><strong>Formato:</strong> ' + esc(b.format) + "</p>" +
        "  </div>" +
        '  <div>' +
        '    <div class="didactic-sec-title">Modelos de Questões Mais Repetidos</div>' +
        '    <ul class="topic-bullets">' + archHtml + "</ul>" +
        "  </div>" +
        '  <div class="callout callout-warn">' +
        "    <strong>Principal Armadilha da Banca:</strong> " + esc(b.pitfalls) +
        "  </div>" +
        '  <div class="callout callout-pearl">' +
        "    <strong>Conexão com seu 5º Período (Clínica Médica):</strong> " + esc(b.studyAlignment) +
        "  </div>" +
        "</article>"
      );
    }).join("");

    var dou = obs.douProResidenciaSummary || null;
    var douHtml = "";
    if (dou) {
      var douList = (dou.highlights || []).map(function (h) {
        return "<li>" + esc(h) + "</li>";
      }).join("");
      douHtml =
        '  <section class="panel">' +
        '    <div class="panel-header">' +
        "      <div>" +
        '        <span class="hero-kicker">DIÁRIO OFICIAL DA UNIÃO · CNRM &amp; PRÓ-RESIDÊNCIA (2020–2026)</span>' +
        "        <h3>" + esc(dou.title) + "</h3>" +
        "      </div>" +
        "    </div>" +
        '    <div class="didactic-lead res-obs-lead">' + formatObsTextHtml(dou.summary || "") + "</div>" +
        (douList ? '    <ul class="pearls-list" style="margin-top:12px">' + douList + "</ul>" : "") +
        "  </section>";
    }

    return (
      '<div class="res-obs-stack">' +
      douHtml +
      (regRows
        ? '  <section class="panel">' +
          '    <div class="panel-header">' +
          "      <div>" +
          '        <span class="hero-kicker">EVOLUÇÃO NORMATIVA DOS EDITAIS · 2020–2026</span>' +
          "        <h3>Mudanças nos Editais Ano a Ano (CNRM nº 2/2015 → CNRM nº 17/2022 → CNRM nº 3/2025 &amp; nº 4/2026)</h3>" +
          "      </div>" +
          "    </div>" +
          '    <div class="table-wrap"><table class="data-table"><thead><tr><th>Período</th><th>Marco Normativo</th><th>Principais Alterações nos Editais</th></tr></thead><tbody>' + regRows + "</tbody></table></div>" +
          "  </section>"
        : "") +
      (transRows
        ? '  <section class="panel">' +
          '    <div class="panel-header">' +
          "      <div>" +
          '        <span class="hero-kicker">TROCAS DE BANCA &amp; MIGRAÇÕES · 2020–2026</span>' +
          "        <h3>Mudanças de Bancas Organizadoras e Centralização no ENARE/ENAMED</h3>" +
          "      </div>" +
          "    </div>" +
          '    <div class="table-wrap"><table class="data-table"><thead><tr><th>Certame / Instituição</th><th>2020–2022</th><th>Transição (2023–2025)</th><th>Ciclo Atual (2026/27)</th><th>Impacto Prático na Prova</th></tr></thead><tbody>' + transRows + "</tbody></table></div>" +
          "  </section>"
        : "") +
      (recordRows
        ? '  <section class="panel">' +
          '    <div class="panel-header">' +
          "      <div>" +
          '        <span class="hero-kicker">AUDITORIA DE RECURSOS, ANULAÇÕES &amp; GABARITOS DEFINITIVOS</span>' +
          "        <h3>Questões Anuladas, Mudanças de Gabarito e Regras TQV/TRI (2022–2026/27)</h3>" +
          "      </div>" +
          "    </div>" +
          (ruleCards ? '<div class="res-obs-rules-grid">' + ruleCards + "</div>" : "") +
          '    <div class="table-wrap" style="margin-top:14px"><table class="data-table"><thead><tr><th>Exame / Banca</th><th>Ciclo</th><th>Anuladas / TRI</th><th>Mudança de Gabarito</th><th>Impacto na Nota</th><th>Observação Auditada</th></tr></thead><tbody>' + recordRows + "</tbody></table></div>" +
          (causesHtml ? '<div class="callout callout-warn" style="margin-top:14px"><strong>Principais Motivos de Anulação e Alteração de Gabarito:</strong><ul>' + causesHtml + "</ul></div>" : "") +
          "  </section>"
        : "") +
      '  <div class="res-obs-board-grid">' + cards + "</div>" +
      "</div>"
    );
  }

  function renderRelatorioTab(obs) {
    var rep = obs.globalReport || {};
    var meth = obs.methodology || {};
    var trendsHtml = (rep.trends2020_2026 || []).map(function (t) {
      return "<li>" + esc(t) + "</li>";
    }).join("");
    var calRows = (rep.annualCalendar || []).map(function (c) {
      return "<tr><td><strong>" + esc(c.period) + "</strong></td><td>" + esc(c.event) + "</td></tr>";
    }).join("");
    var caveatsHtml = (meth.caveats || []).map(function (c) {
      return "<li>" + esc(c) + "</li>";
    }).join("");
    var sourcesHtml = (meth.sources || []).map(function (s) {
      return "<li>" + esc(s) + "</li>";
    }).join("");

    return (
      '<div class="res-obs-stack">' +
      '  <section class="panel">' +
      '    <div class="panel-header">' +
      "      <div>" +
      '        <span class="hero-kicker">SÍNTESE EXECUTIVA NACIONAL · 2020–2026</span>' +
      "        <h3>Relatório Geral dos Processos de Residência Médica</h3>" +
      "      </div>" +
      '      <div class="res-obs-actions">' +
      '        <button type="button" class="btn btn-ghost btn-sm" id="obs-print-btn">Imprimir / PDF</button>' +
      '        <button type="button" class="btn btn-primary btn-sm" id="obs-back-home">Voltar ao Início</button>' +
      "      </div>" +
      "    </div>" +
      '    <div class="didactic-lead res-obs-lead">' + formatObsTextHtml(rep.executiveSummary || "") + "</div>" +
      '    <div class="section-block">' +
      "      <h3>5 Macro-Tendências Validadas no Ciclo 2020–2026</h3>" +
      '      <ul class="pearls-list">' + trendsHtml + "</ul>" +
      "    </div>" +
      '    <div class="callout callout-pearl res-obs-callout">' +
      "      <strong>Aplicação Direta ao Projeto Medicina 1–12 (Meta 85% → 90%)</strong>" + formatObsTextHtml(rep.strategyForProject1_12 || "") +
      "    </div>" +
      "  </section>" +
      renderSpecialtyTrendsSection(obs, true) +
      '  <section class="panel">' +
      '    <div class="panel-header">' +
      "      <div>" +
      '        <span class="hero-kicker">PLANEJAMENTO ANUAL DE EDITAIS</span>' +
      "        <h3>Calendário Típico dos Certames de Residência Médica no Brasil</h3>" +
      "      </div>" +
      "    </div>" +
      '    <div class="table-wrap">' +
      '      <table class="data-table">' +
      "        <thead><tr><th>Janela Anual</th><th>O Que Acontece nos Processos Seletivos</th></tr></thead>" +
      "        <tbody>" + calRows + "</tbody>" +
      "      </table>" +
      "    </div>" +
      "  </section>" +
      '  <section class="panel">' +
      '    <div class="panel-header">' +
      "      <div>" +
      '        <span class="hero-kicker">TRANSPARÊNCIA METODOLÓGICA</span>' +
      "        <h3>Notas de Escopo &amp; Fontes Oficiais Consultadas</h3>" +
      "      </div>" +
      "    </div>" +
      '    <p class="small-txt muted">' + esc(meth.summary || "") + "</p>" +
      '    <div class="res-obs-report-grid">' +
      '      <div class="mini-card"><h4>Ressalvas de Leitura dos Dados</h4><ul class="refs-list">' + caveatsHtml + "</ul></div>" +
      '      <div class="mini-card"><h4>Fontes Institucionais &amp; Bancas</h4><ul class="refs-list">' + sourcesHtml + "</ul></div>" +
      "    </div>" +
      "  </section>" +
      "</div>"
    );
  }

  function bindEvents(container, api) {
    var i;
    var subBtns = container.querySelectorAll("[data-obs-subtab]");
    for (i = 0; i < subBtns.length; i++) {
      subBtns[i].addEventListener("click", function () {
        activeSubTab = this.getAttribute("data-obs-subtab") || "panorama";
        saveUiState();
        render(container, api);
      });
    }

    var catBtns = container.querySelectorAll("[data-obs-cat]");
    for (i = 0; i < catBtns.length; i++) {
      catBtns[i].addEventListener("click", function () {
        selectedCategory = this.getAttribute("data-obs-cat") || "all";
        saveUiState();
        render(container, api);
      });
    }

    var jumpBtns = container.querySelectorAll("[data-obs-jump-proc]");
    for (i = 0; i < jumpBtns.length; i++) {
      jumpBtns[i].addEventListener("click", function () {
        var pid = this.getAttribute("data-obs-jump-proc");
        activeSubTab = "processos";
        selectedCategory = "all";
        selectedRegion = "all";
        filterQuery = "";
        saveUiState();
        render(container, api);
        var card = container.querySelector("#proc-" + pid);
        if (card) {
          card.setAttribute("open", "open");
          scrollObsTarget(card);
        }
      });
    }

    var panCat = container.querySelector("#obs-pan-cat");
    if (panCat) {
      panCat.addEventListener("change", function () {
        selectedCategory = this.value || "all";
        saveUiState();
        render(container, api);
      });
    }

    var panSort = container.querySelector("#obs-pan-sort");
    if (panSort) {
      panSort.addEventListener("change", function () {
        sortMode = this.value || "default";
        saveUiState();
        render(container, api);
      });
    }

    var procRegion = container.querySelector("#obs-region");
    if (procRegion) {
      procRegion.addEventListener("change", function () {
        selectedRegion = this.value || "all";
        saveUiState();
        render(container, api);
      });
    }

    var procSort = container.querySelector("#obs-sort");
    if (procSort) {
      procSort.addEventListener("change", function () {
        sortMode = this.value || "default";
        saveUiState();
        render(container, api);
      });
    }

    var searchEl = container.querySelector("#obs-search");
    if (searchEl) {
      searchEl.addEventListener("input", function () {
        filterQuery = this.value || "";
        var pos = this.selectionStart;
        render(container, api);
        var nextInput = container.querySelector("#obs-search");
        if (nextInput && typeof nextInput.focus === "function") {
          nextInput.focus();
          if (typeof nextInput.setSelectionRange === "function" && typeof pos === "number") {
            try {
              nextInput.setSelectionRange(pos, pos);
            } catch (e) {}
          }
        }
      });
    }

    var stateReg = container.querySelector("#obs-state-region");
    if (stateReg) {
      stateReg.addEventListener("change", function () {
        selectedStateRegion = this.value || "all";
        saveUiState();
        render(container, api);
      });
    }

    var stateEnare = container.querySelector("#obs-state-enare");
    if (stateEnare) {
      stateEnare.addEventListener("change", function () {
        selectedEnareFilter = this.value || "all";
        saveUiState();
        render(container, api);
      });
    }

    var stateSearchEl = container.querySelector("#obs-state-search");
    if (stateSearchEl) {
      stateSearchEl.addEventListener("input", function () {
        stateQuery = this.value || "";
        var pos = this.selectionStart;
        render(container, api);
        var nextInput = container.querySelector("#obs-state-search");
        if (nextInput && typeof nextInput.focus === "function") {
          nextInput.focus();
          if (typeof nextInput.setSelectionRange === "function" && typeof pos === "number") {
            try {
              nextInput.setSelectionRange(pos, pos);
            } catch (e) {}
          }
        }
      });
    }

    var printBtn = container.querySelector("#obs-print-btn");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        if (typeof global.print === "function") global.print();
      });
    }

    var backHomeBtns = container.querySelectorAll("#obs-back-home, #obs-hero-home");
    for (i = 0; i < backHomeBtns.length; i++) {
      backHomeBtns[i].addEventListener("click", function () {
        if (global.StudyEngine && typeof global.StudyEngine.openPlugin === "function") {
          global.StudyEngine.openPlugin("painel_semanal");
        }
      });
    }

    // Eventos do Mapa Interativo & Subpasta
    var obsRef = api && typeof api.getResidencyObservatory === "function" ? api.getResidencyObservatory() : null;
    var mapDataRef = obsRef && obsRef.brazilMap ? obsRef.brazilMap : null;

    var openPinInFolder = function (pinId) {
      var pn = findPinById(mapDataRef, pinId);
      if (!pn) return;
      activeSubTab = "mapa";
      folderStateUf = pn.uf;
      folderPinId = pn.id;
      folderProcessId = pn.processId;
      saveUiState();
      render(container, api);
    };

    var openUfInFolder = function (uf) {
      if (!uf) return;
      activeSubTab = "mapa";
      folderStateUf = uf;
      var pins = Array.isArray(mapDataRef && mapDataRef.pins) ? mapDataRef.pins : [];
      var first = null;
      var matchedSpherePin = null;
      for (var pi = 0; pi < pins.length; pi++) {
        if (pins[pi] && pins[pi].uf === uf) {
          if (!first) first = pins[pi];
          if (selectedSphere !== "all" && pins[pi].sphere === selectedSphere) {
            matchedSpherePin = pins[pi];
            break;
          }
          if (selectedSphere === "all") break;
        }
      }
      var chosenPin = matchedSpherePin || first;
      folderPinId = chosenPin ? chosenPin.id : "";
      folderProcessId = chosenPin ? chosenPin.processId : "";
      saveUiState();
      render(container, api);
    };

    var pinTriggers = container.querySelectorAll("[data-map-pin]");
    for (i = 0; i < pinTriggers.length; i++) {
      pinTriggers[i].addEventListener("click", function (ev) {
        if (ev && typeof ev.stopPropagation === "function") ev.stopPropagation();
        openPinInFolder(this.getAttribute("data-map-pin"));
      });
      pinTriggers[i].addEventListener("keydown", function (ev) {
        if (ev && (ev.key === "Enter" || ev.key === " ")) {
          ev.preventDefault();
          openPinInFolder(this.getAttribute("data-map-pin"));
        }
      });
    }

    var ufTriggers = container.querySelectorAll("[data-map-uf]");
    for (i = 0; i < ufTriggers.length; i++) {
      ufTriggers[i].addEventListener("click", function () {
        openUfInFolder(this.getAttribute("data-map-uf"));
      });
      ufTriggers[i].addEventListener("keydown", function (ev) {
        if (ev && (ev.key === "Enter" || ev.key === " ")) {
          ev.preventDefault();
          openUfInFolder(this.getAttribute("data-map-uf"));
        }
      });
    }

    var mapSphereBtns = container.querySelectorAll("[data-map-sphere]");
    for (i = 0; i < mapSphereBtns.length; i++) {
      mapSphereBtns[i].addEventListener("click", function () {
        selectedSphere = this.getAttribute("data-map-sphere") || "all";
        saveUiState();
        render(container, api);
      });
    }

    var mapReg = container.querySelector("#obs-map-region");
    if (mapReg) {
      mapReg.addEventListener("change", function () {
        selectedMapRegion = this.value || "all";
        saveUiState();
        render(container, api);
      });
    }

    var mapUfJump = container.querySelector("#obs-map-uf-jump");
    if (mapUfJump) {
      mapUfJump.addEventListener("change", function () {
        var val = this.value || "";
        if (!val) {
          folderStateUf = "";
          folderPinId = "";
          folderProcessId = "";
          saveUiState();
          render(container, api);
          return;
        }
        openUfInFolder(val);
      });
    }

    var trendBtns = container.querySelectorAll("[data-trend-filter]");
    for (i = 0; i < trendBtns.length; i++) {
      trendBtns[i].addEventListener("click", function () {
        trendFilter = this.getAttribute("data-trend-filter") || "all";
        saveUiState();
        render(container, api);
      });
    }

    var stateMapBtns = container.querySelectorAll("[data-state-open-map]");
    for (i = 0; i < stateMapBtns.length; i++) {
      stateMapBtns[i].addEventListener("click", function () {
        var targetUf = this.getAttribute("data-state-open-map") || "";
        if (!targetUf) return;
        openUfInFolder(targetUf);
        var anchor = container.querySelector("#obs-map-anchor");
        if (anchor && typeof anchor.scrollIntoView === "function") {
          try {
            anchor.scrollIntoView({ behavior: "smooth", block: "start" });
          } catch (e) {
            anchor.scrollIntoView();
          }
        }
      });
    }

    var scrollMapBtn = container.querySelector("#obs-scroll-map");
    if (scrollMapBtn) {
      scrollMapBtn.addEventListener("click", function () {
        var anchor = container.querySelector("#obs-map-anchor");
        if (anchor && typeof anchor.scrollIntoView === "function") {
          try {
            anchor.scrollIntoView({ behavior: "smooth", block: "start" });
          } catch (e) {
            anchor.scrollIntoView();
          }
        }
      });
    }

    var mapSearchEl = container.querySelector("#obs-map-search");
    if (mapSearchEl) {
      mapSearchEl.addEventListener("input", function () {
        mapSearch = this.value || "";
        var pos = this.selectionStart;
        render(container, api);
        var nextInput = container.querySelector("#obs-map-search");
        if (nextInput && typeof nextInput.focus === "function") {
          nextInput.focus();
          if (typeof nextInput.setSelectionRange === "function" && typeof pos === "number") {
            try {
              nextInput.setSelectionRange(pos, pos);
            } catch (e) {}
          }
        }
      });
    }

    var mapBackBtns = container.querySelectorAll("[data-map-back]");
    for (i = 0; i < mapBackBtns.length; i++) {
      mapBackBtns[i].addEventListener("click", function () {
        folderStateUf = "";
        folderPinId = "";
        folderProcessId = "";
        saveUiState();
        render(container, api);
      });
    }

    var folderPinBtns = container.querySelectorAll("[data-folder-pin]");
    for (i = 0; i < folderPinBtns.length; i++) {
      folderPinBtns[i].addEventListener("click", function () {
        openPinInFolder(this.getAttribute("data-folder-pin"));
      });
    }

    var folderProcBtns = container.querySelectorAll("[data-folder-proc]");
    for (i = 0; i < folderProcBtns.length; i++) {
      folderProcBtns[i].addEventListener("click", function () {
        var pid = this.getAttribute("data-folder-proc");
        var puf = this.getAttribute("data-folder-uf") || folderStateUf;
        var pins = Array.isArray(mapDataRef && mapDataRef.pins) ? mapDataRef.pins : [];
        var matchPin = null;
        for (var pi = 0; pi < pins.length; pi++) {
          if (pins[pi] && pins[pi].processId === pid) {
            if (!matchPin) matchPin = pins[pi];
            if (!puf || pins[pi].uf === puf) {
              matchPin = pins[pi];
              break;
            }
          }
        }
        folderProcessId = pid;
        folderStateUf = matchPin ? matchPin.uf : puf;
        folderPinId = matchPin ? matchPin.id : "";
        saveUiState();
        render(container, api);
      });
    }

    var folderSphereBtns = container.querySelectorAll("[data-folder-sphere]");
    for (i = 0; i < folderSphereBtns.length; i++) {
      folderSphereBtns[i].addEventListener("click", function () {
        folderSphereFilter = this.getAttribute("data-folder-sphere") || "all";
        saveUiState();
        render(container, api);
      });
    }
  }

  function render(container, api) {
    loadUiState();
    var obs = api && typeof api.getResidencyObservatory === "function" ? api.getResidencyObservatory() : null;
    if (!obs) {
      container.innerHTML = '<div class="panel empty-state"><h3>Observatório de Residência Médica indisponível.</h3><p class="muted">Verifique se o módulo observatorio_residencia_2020_2026.js está listado em data/manifest.js.</p></div>';
      return;
    }

    var procsCount = Array.isArray(obs.processes) ? obs.processes.length : 0;
    var boardsCount = Array.isArray(obs.boardsAnalysis) ? obs.boardsAnalysis.length : 0;
    var statesCount = Array.isArray(obs.statesCoverage27) ? obs.statesCoverage27.length : 0;

    var subTabsHtml = [
      { id: "panorama", label: "Panorama Geral (2020–2026)" },
      { id: "mapa", label: "Mapa Interativo BR" },
      { id: "estados", label: "Mapa " + (statesCount || 27) + " UFs (Estados + DF)" },
      { id: "processos", label: "Processos & Editais (" + procsCount + ")" },
      { id: "bancas", label: "Editais, Bancas & Anulações" },
      { id: "relatorio", label: "Relatório Geral & Meta 90%" }
    ].map(function (st) {
      return '<button type="button" class="subtab ' + (activeSubTab === st.id ? "is-active" : "") + '" data-obs-subtab="' + esc(st.id) + '">' + esc(st.label) + "</button>";
    }).join("");

    var bodyHtml = "";
    if (activeSubTab === "mapa") bodyHtml = renderMapaTab(obs);
    else if (activeSubTab === "estados") bodyHtml = renderEstadosTab(obs);
    else if (activeSubTab === "processos") bodyHtml = renderProcessosTab(obs);
    else if (activeSubTab === "bancas") bodyHtml = renderBancasTab(obs);
    else if (activeSubTab === "relatorio") bodyHtml = renderRelatorioTab(obs);
    else bodyHtml = renderPanoramaTab(obs);

    container.innerHTML =
      '<div class="res-obs-page">' +
      '  <div class="panel home-hero res-obs-hero">' +
      '    <div class="home-hero-top">' +
      "      <div>" +
      '        <span class="hero-kicker">PROJETO MEDICINA 1–12 · INTELIGÊNCIA DE EDITAIS &amp; PROVAS (2020–2026)</span>' +
      '        <h1 class="home-main-title">' + esc(obs.title) + "</h1>" +
      '        <p class="muted">' + esc(obs.subtitle) + " — " + esc(obs.updatedLabel) + ".</p>" +
      "      </div>" +
      '      <div><button type="button" class="btn btn-ghost btn-sm" id="obs-hero-home">← Voltar ao Início</button></div>' +
      "    </div>" +
      '    <div class="kpi-strip home-kpi-strip">' +
      '      <div class="kpi-card"><div class="kpi-val">' + esc(procsCount) + ' / ' + esc(statesCount || 27) + '</div><div class="kpi-lbl">Certames &amp; Editais em ' + esc(statesCount || 27) + ' UFs (Estados + DF)</div></div>' +
      '      <div class="kpi-card"><div class="kpi-val">80,8%</div><div class="kpi-lbl">Ocupação R1 CNRM (2024) · ociosidade caiu de 27,8% para 19,2%</div></div>' +
      '      <div class="kpi-card"><div class="kpi-val">98.034</div><div class="kpi-lbl">Inscritos no ENARE/ENAMED 2026 (~8.287 vagas; 11,83 c/v)</div></div>' +
      '      <div class="kpi-card"><div class="kpi-val">75,4k–80k</div><div class="kpi-lbl">Estoque Total CNRM (R1–R3+; ~27,9% de ociosidade média)</div></div>' +
      "    </div>" +
      '    <div class="subtabs home-subtabs">' + subTabsHtml + "</div>" +
      "  </div>" +
      bodyHtml +
      "</div>";

    bindEvents(container, api);
  }

  R.registerTabPlugin({
    id: "observatorio_residencia",
    label: "Residência BR",
    primary: true,
    order: 2,
    render: render
  });
})(window);
