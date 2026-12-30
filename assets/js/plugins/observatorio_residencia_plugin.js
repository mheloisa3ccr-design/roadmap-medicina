/**
 * observatorio_residencia_plugin.js — Página Dedicada OCP: Observatório de Residência Médica (2020–2026+)
 *
 * Acessível pela barra superior ("Residência BR") e diretamente pelo card Projeto Medicina 1–12 na aba Início.
 * Estruturada em 6 sub-abas baseadas em fontes oficiais (CNRM/MEC, Demografia Médica FMUSP/AMB, EBSERH/ENARE,
 * INEP/ENAMED, FUVEST, VUNESP, AREMG, FUNDATEC, AMP, Strix, IAUPE, COREMEs e portais oficiais):
 *   1) Panorama Geral: gráficos dinâmicos + 6 tabelas consolidadas + monitor semanal de editais abertos
 *   2) Mapa Interativo BR: spotlight geográfico IBGE (27 UFs), subpasta nacional e matriz Região × Esfera
 *   3) Mapa 27 UFs (Estados + DF): gráfico de adesão ENARE + resumo regional + varredura completa das 27 UFs
 *   4) Processos & Editais (78+): tabela mestra integral de todos os certames + dossiês anuais 2020–2026+
 *   5) Editais, Bancas & Anulações: DOU/Pró-Residência, normas CNRM, trocas de banca, TQV/TRI e matriz das bancas
 *   6) Relatório Geral & Meta 90%: macro-tendências, demanda por especialidade, calendário anual e fontes oficiais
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
  var selectedSphere = "all"; // all | federal | estadual | municipal | privado
  var selectedMapRegion = "all";
  var mapSearch = "";
  var folderStateUf = "";
  var folderProcessId = "";
  var folderPinId = "";
  var focusedInstitutionId = "";
  var folderSphereFilter = "all";
  var instCatalogSphereFilter = "all";
  var instCatalogUfFilter = "all";
  var instCatalogQuery = "";
  var stateQuery = "";
  var filterQuery = "";
  var sortMode = "default"; // default | name | vagas
  var trendFilter = "all"; // all | rising | stable | low_demand
  var specGroupFilter = "all"; // all | ad_clinica | ad_cirurgica | ad_pediatria | r_plus_clinica | r_plus_cirurgica | r_plus_pediatria
  var specCatFilter = "all";
  var selectedSpecialtyId = "neurocirurgia";
  var specialtySearchQuery = "";
  var selectedMapSpecialty = "";
  var selectedMapModality = "all"; // all | acesso_direto | pre_requisito
  var selectedMapStatus = "all";   // all | edital_aberto | em_andamento | via_enare | previsto_2027
  var activeRadarSubTab = "oficial"; // oficial | cursinhos | wayback
  var fasesFilter = "multi"; // multi | 3f | 2f | 1f
  var fasesSearch = "";
  var selectedFasesProcId = "unifesp";
  var v27RegionFilter = "all";
  var v27UfFilter = "all";
  var v27NatureFilter = "all";
  var v27SpecFilter = "all";
  var v27StatusFilter = "all";
  var v27Query = "";
  var hideOtherInsts = false;
  var hideOtherPins = false;
  var selectedInstIds = [];
  var selectedPinIds = [];
  var collapsedObsSections = {};

  function loadUiState() {
    try {
      if (!global.localStorage) return;
      var raw = global.localStorage.getItem(PREF_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (p && (p.tab === "panorama" || p.tab === "mapa" || p.tab === "estados" || p.tab === "processos" || p.tab === "bancas" || p.tab === "especialidades" || p.tab === "vagas2027" || p.tab === "fases" || p.tab === "relatorio")) {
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
      if (p && typeof p.finst === "string") focusedInstitutionId = p.finst;
      if (p && typeof p.fsph === "string") folderSphereFilter = p.fsph;
      if (p && typeof p.isph === "string") instCatalogSphereFilter = p.isph;
      if (p && typeof p.iuf === "string") instCatalogUfFilter = p.iuf;
      if (p && typeof p.iq === "string") instCatalogQuery = p.iq;
      if (p && typeof p.q === "string") filterQuery = p.q;
      if (p && typeof p.sq === "string") stateQuery = p.sq;
      if (p && typeof p.mq === "string") mapSearch = p.mq;
      if (p && typeof p.sort === "string") sortMode = p.sort;
      if (p && (p.tr === "all" || p.tr === "rising" || p.tr === "stable" || p.tr === "low_demand")) {
        trendFilter = p.tr;
      }
      if (p && typeof p.spg === "string") specGroupFilter = p.spg;
      if (p && typeof p.spcat === "string") specCatFilter = p.spcat;
      if (p && typeof p.spid === "string" && p.spid) selectedSpecialtyId = p.spid;
      if (p && typeof p.spq === "string") specialtySearchQuery = p.spq;
      if (p && typeof p.msp === "string") selectedMapSpecialty = p.msp;
      if (p && (p.mmod === "all" || p.mmod === "acesso_direto" || p.mmod === "pre_requisito")) selectedMapModality = p.mmod;
      if (p && (p.mst === "all" || p.mst === "edital_aberto" || p.mst === "em_andamento" || p.mst === "via_enare" || p.mst === "previsto_2027")) selectedMapStatus = p.mst;
      if (p && (p.ffilt === "multi" || p.ffilt === "3f" || p.ffilt === "2f" || p.ffilt === "1f")) fasesFilter = p.ffilt;
      if (p && typeof p.fq === "string") fasesSearch = p.fq;
      if (p && typeof p.fpid === "string" && p.fpid) selectedFasesProcId = p.fpid;
      if (p && typeof p.v27reg === "string") v27RegionFilter = p.v27reg;
      if (p && typeof p.v27uf === "string") v27UfFilter = p.v27uf;
      if (p && typeof p.v27nat === "string") v27NatureFilter = p.v27nat;
      if (p && typeof p.v27spec === "string") v27SpecFilter = p.v27spec;
      if (p && typeof p.v27st === "string") v27StatusFilter = p.v27st;
      if (p && typeof p.v27q === "string") v27Query = p.v27q;
      if (p && typeof p.hoi === "boolean") hideOtherInsts = p.hoi;
      if (p && typeof p.hop === "boolean") hideOtherPins = p.hop;
      if (p && Array.isArray(p.sinsts)) selectedInstIds = p.sinsts.filter(function (x) { return typeof x === "string" && x; }).slice(0, 40);
      if (p && Array.isArray(p.spins)) selectedPinIds = p.spins.filter(function (x) { return typeof x === "string" && x; }).slice(0, 40);
      if (p && p.csec && typeof p.csec === "object" && !Array.isArray(p.csec)) collapsedObsSections = p.csec;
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
        finst: focusedInstitutionId,
        fsph: folderSphereFilter,
        isph: instCatalogSphereFilter,
        iuf: instCatalogUfFilter,
        iq: instCatalogQuery,
        q: filterQuery,
        sq: stateQuery,
        mq: mapSearch,
        sort: sortMode,
        tr: trendFilter,
        spg: specGroupFilter,
        spcat: specCatFilter,
        spid: selectedSpecialtyId,
        spq: specialtySearchQuery,
        msp: selectedMapSpecialty,
        mmod: selectedMapModality,
        mst: selectedMapStatus,
        ffilt: fasesFilter,
        fq: fasesSearch,
        fpid: selectedFasesProcId,
        v27reg: v27RegionFilter,
        v27uf: v27UfFilter,
        v27nat: v27NatureFilter,
        v27spec: v27SpecFilter,
        v27st: v27StatusFilter,
        v27q: v27Query,
        hoi: hideOtherInsts,
        hop: hideOtherPins,
        sinsts: selectedInstIds,
        spins: selectedPinIds,
        csec: collapsedObsSections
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

  function formatDossierParagraphsHtml(str) {
    var raw = String(str || "").replace(/\r\n/g, "\n").trim();
    if (!raw) return '<p class="res-dossier-p">-</p>';
    var blocks = raw.split(/\n{2,}/);
    var paras = [];
    var i;
    var j;
    for (i = 0; i < blocks.length; i++) {
      var blk = blocks[i].trim();
      if (!blk) continue;
      var numberedSplit = blk.replace(/\s+(\(\d+\)\s+)/g, "\n$1").replace(/\s+(\d+\)\s+)/g, "\n$1").split("\n");
      for (j = 0; j < numberedSplit.length; j++) {
        var piece = numberedSplit[j].trim();
        if (!piece) continue;
        if (piece.length > 260) {
          var sents = piece.replace(/([.;])\s+(?=[A-ZÁÀÂÃÉÊÍÓÔÕÚÇ])/g, "$1\n").split("\n");
          if (sents.length >= 2) {
            var buf = "";
            for (var si = 0; si < sents.length; si++) {
              buf = buf ? (buf + " " + sents[si]) : sents[si];
              if (buf.length >= 165 || si === sents.length - 1) {
                paras.push(buf.trim());
                buf = "";
              }
            }
            continue;
          }
        }
        paras.push(piece);
      }
    }
    if (!paras.length) return '<p class="res-dossier-p">' + esc(raw) + "</p>";
    return paras.map(function (p) {
      return '<p class="res-dossier-p">' + esc(p) + "</p>";
    }).join("");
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

  function formatDecPt(n, dec) {
    var v = Number(n);
    return isNaN(v) ? "N/D" : v.toFixed(dec === undefined ? 1 : dec).replace(".", ",");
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

  function parseConcurrencyRange(str) {
    var s = String(str || "");
    var nums = s.replace(/\./g, "").match(/\d+(?:,\d+)?/g);
    if (!nums || !nums.length) return null;
    var a = parseFloat(nums[0].replace(",", "."));
    var b = nums.length >= 2 ? parseFloat(nums[1].replace(",", ".")) : a;
    if (isNaN(a)) return null;
    if (isNaN(b) || b < a) b = a;
    return { min: a, max: b };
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

  function resolveOfficialRadarData(obs, proc) {
    var mod = obs && obs.officialLinksAndRadar;
    var byId = (mod && mod.byProcessId) || {};
    var pid = proc && proc.id ? proc.id : "";
    if (pid && byId[pid]) return byId[pid];
    var fallbackPortal = "https://enare2026.conhecimento.fgv.br/";
    var fallbackVagas = "https://enare2026.conhecimento.fgv.br/vagas/";
    return {
      processId: pid || "enare_enamed",
      officialPortal: fallbackPortal,
      vagasUrl: fallbackVagas,
      editalUrl: fallbackPortal,
      httpStatus: 200,
      verificationStatus: "verificado_online",
      lastChecked: "2026-12-30",
      waybackSnapshotUrl: "",
      waybackTimestamp: "",
      waybackTimelineUrl: "https://web.archive.org/web/*/" + fallbackPortal,
      waybackYears: {
        "2020": "https://web.archive.org/web/2020*/" + fallbackPortal,
        "2021": "https://web.archive.org/web/2021*/" + fallbackPortal,
        "2022": "https://web.archive.org/web/2022*/" + fallbackPortal,
        "2023": "https://web.archive.org/web/2023*/" + fallbackPortal,
        "2024": "https://web.archive.org/web/2024*/" + fallbackPortal,
        "2025": "https://web.archive.org/web/2025*/" + fallbackPortal,
        "2026": "https://web.archive.org/web/2026*/" + fallbackPortal
      },
      cursinhos: {
        medwayGuia: "https://www.medway.com.br/conteudo/editais-de-residencia-medica/",
        medwayGuiaIsDirect: false,
        medwayRadar: "https://www.medway.com.br/radar-concursos-e-editais/",
        medwayRadarIsDirect: false,
        estrategiaMed: "https://med.estrategia.com/portal/calendario-de-residencia-medica/",
        medcof: "https://www.medcofhub.com.br/",
        setimoAno: "https://setimoano.com.br/"
      },
      radarStatus: "via_enare",
      radarStatusLabel: "Adesão / Via ENARE",
      radarCronograma: [
        { step: "Edital", state: "done", desc: "Portal nacional" },
        { step: "Inscrições", state: "done", desc: "Conforme anexo" },
        { step: "1ª Fase", state: "done", desc: "Prova objetiva" },
        { step: "2ª Fase", state: "active", desc: "Currículo / Escolha" },
        { step: "Resultado", state: "next", desc: "Classificação final" },
        { step: "Matrícula", state: "next", desc: "COREME local" }
      ],
      modalidades: ["Acesso Direto", "Pré-requisito (R+)"],
      guiaResumo: {
        comoFunciona: (proc && proc.modeloProva) || "Prova objetiva conforme edital oficial.",
        pesosFases: (proc && proc.bancaAtual) || "Consulte pesos oficiais no anexo do edital.",
        notaCorteRef: (proc && proc.concorrenciaRecente) || "Consultar lista de homologados.",
        estrategiaProva: (proc && proc.tendenciaQuestoes) || "Priorize provas antigas (2020–2026) da banca."
      }
    };
  }

  function radarStatusClass(statusKey) {
    if (statusKey === "edital_aberto") return "is-aberto";
    if (statusKey === "em_andamento") return "is-andamento";
    if (statusKey === "via_enare") return "is-enare";
    return "is-previsto";
  }

  function parseFirstIntPt(str) {
    var m = String(str || "").match(/(\d{1,3}(?:\.\d{3})+|\d+)/);
    if (!m) return 0;
    var n = Number(m[1].replace(/\./g, ""));
    return isFinite(n) && n > 0 ? n : 0;
  }

  function parseFirstPctPt(str) {
    var m = String(str || "").match(/(\d{1,3}(?:[.,]\d+)?)\s*%/);
    if (!m) return 0;
    var n = Number(m[1].replace(",", "."));
    return isFinite(n) && n >= 0 ? Math.min(100, n) : 0;
  }

  function resolveExtractedData(obs, proc) {
    var mod = obs && obs.extractedOfficialContent;
    var byId = (mod && mod.byProcessId) || {};
    var pid = proc && proc.id ? proc.id : "";
    if (pid && byId[pid]) return byId[pid];
    return {
      processId: pid,
      officialPortalTitle: "",
      crawledUrlsCount: 0,
      officialHeadings: [],
      officialTables: [],
      officialDocs: { editais: [], vagasConcorrencia: [], provasResultados: [] },
      pdfExtracts: [],
      cursinhoSynthesis: { areaWeights: [], quickSpecs: [], highlights: [], tables: [] },
      waybackCdx: { totalFound: 0, byYear: {}, archivedHighlights: [] }
    };
  }

  function renderExtractedTableVisualHtml(rows, caption) {
    if (!Array.isArray(rows) || rows.length < 2) return "";
    var head = rows[0];
    var body = rows.slice(1);
    var headHtml = head.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("");
    var bodyHtml = body.map(function (r) {
      return "<tr>" + r.map(function (c) { return '<td class="small-txt">' + esc(c) + "</td>"; }).join("") + "</tr>";
    }).join("");
    return (
      '<div class="res-extracted-tbl-card">' +
      (caption ? '<div class="res-extracted-tbl-cap">' + esc(caption) + "</div>" : "") +
      '  <div class="table-wrap"><table class="data-table"><thead><tr>' + headHtml + "</tr></thead><tbody>" + bodyHtml + "</tbody></table></div>" +
      "</div>"
    );
  }

  function renderProcessVagasInscritosChartSvg(tl) {
    var items = (Array.isArray(tl) ? tl : []).map(function (t) {
      return {
        ano: String(t.ano || "").replace(/\s*\(.*\)/, ""),
        vagas: parseFirstIntPt(t.vagas),
        inscritos: parseFirstIntPt(t.inscritos),
        vagasTxt: String(t.vagas || "-"),
        inscTxt: String(t.inscritos || "-")
      };
    });
    var hasAny = items.some(function (it) { return it.vagas > 0 || it.inscritos > 0; });
    if (!hasAny) {
      return '<div class="res-chart-card"><div class="res-chart-card-head"><strong>Vagas × Inscritos (2020–2026+)</strong></div><p class="small-txt muted">Sem série numérica isolada divulgada para este edital.</p></div>';
    }
    var maxV = 1, maxI = 1, i;
    for (i = 0; i < items.length; i++) {
      if (items[i].vagas > maxV) maxV = items[i].vagas;
      if (items[i].inscritos > maxI) maxI = items[i].inscritos;
    }
    var W = 520, H = 225, padL = 36, padR = 16, padT = 32, padB = 40;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;
    var step = plotW / Math.max(1, items.length);
    var barW = Math.min(20, Math.max(10, step * 0.28));
    var bars = items.map(function (it, idx) {
      var cx = padL + idx * step + step / 2;
      var vh = it.vagas > 0 ? Math.max(4, (it.vagas / maxV) * plotH) : 0;
      var ih = it.inscritos > 0 ? Math.max(4, (it.inscritos / maxI) * plotH) : 0;
      var vy = padT + plotH - vh;
      var iy = padT + plotH - ih;
      var vLbl = it.vagas > 0 ? String(it.vagas) : "N/D";
      var iLbl = it.inscritos >= 1000 ? (it.inscritos / 1000).toFixed(1).replace(".", ",") + "k" : (it.inscritos > 0 ? String(it.inscritos) : "N/D");
      return (
        '<rect x="' + (cx - barW - 2).toFixed(1) + '" y="' + vy.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + vh.toFixed(1) + '" rx="3" fill="var(--sphere-estadual)" opacity="0.9"><title>' + esc(it.ano + " · Vagas: " + it.vagasTxt) + "</title></rect>" +
        '<text x="' + (cx - barW / 2 - 2).toFixed(1) + '" y="' + (vy - 4).toFixed(1) + '" text-anchor="middle" font-size="9" fill="var(--text-soft)">' + esc(vLbl) + "</text>" +
        '<rect x="' + (cx + 2).toFixed(1) + '" y="' + iy.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + ih.toFixed(1) + '" rx="3" fill="var(--primary)" opacity="0.88"><title>' + esc(it.ano + " · Inscritos: " + it.inscTxt) + "</title></rect>" +
        '<text x="' + (cx + barW / 2 + 2).toFixed(1) + '" y="' + (iy - 4).toFixed(1) + '" text-anchor="middle" font-size="9" fill="var(--text-soft)">' + esc(iLbl) + "</text>" +
        '<text x="' + cx.toFixed(1) + '" y="' + (H - 18).toFixed(1) + '" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">' + esc(it.ano.slice(0, 7)) + "</text>"
      );
    }).join("");

    return (
      '<div class="res-chart-card">' +
      '  <div class="res-chart-card-head"><strong>Vagas × Inscritos (escala proporcional)</strong><span class="small-txt muted">■ Verde: Vagas · ■ Teal: Inscritos</span></div>' +
      '  <svg class="res-vagas-inscritos-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Gráfico anual de vagas e inscritos">' +
      '    <line x1="' + padL + '" y1="' + (padT + plotH) + '" x2="' + (W - padR) + '" y2="' + (padT + plotH) + '" stroke="var(--border-strong)" stroke-width="1" />' +
      bars +
      "  </svg>" +
      "</div>"
    );
  }

  function renderProcessOccupancyTimelineChartSvg(tl) {
    var items = (Array.isArray(tl) ? tl : []).map(function (t) {
      return {
        ano: String(t.ano || "").slice(0, 9),
        pct: parseFirstPctPt(t.ocupacao),
        raw: String(t.ocupacao || "N/D")
      };
    });
    if (!items.length) return "";
    var W = 520, rowH = 28, padL = 78, padR = 132, padT = 18;
    var H = padT + items.length * rowH + 14;
    var barMaxW = W - padL - padR;
    var rowsSvg = items.map(function (it, idx) {
      var y = padT + idx * rowH;
      var bw = it.pct > 0 ? Math.max(4, (it.pct / 100) * barMaxW) : 0;
      var fill = it.pct >= 85 ? "var(--ok)" : (it.pct >= 65 ? "var(--primary)" : "var(--warn)");
      var shortRaw = it.raw.length > 22 ? it.raw.slice(0, 21) + "…" : it.raw;
      return (
        '<text x="' + (padL - 8) + '" y="' + (y + 15) + '" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">' + esc(it.ano) + "</text>" +
        '<rect x="' + padL + '" y="' + (y + 4) + '" width="' + barMaxW + '" height="16" rx="4" fill="var(--surface)" stroke="var(--border)" stroke-width="0.6" />' +
        '<rect x="' + padL + '" y="' + (y + 4) + '" width="' + bw.toFixed(1) + '" height="16" rx="4" fill="' + fill + '" opacity="0.9"><title>' + esc(it.ano + " · Ocupação: " + it.raw) + "</title></rect>" +
        '<text x="' + (padL + barMaxW + 8) + '" y="' + (y + 15) + '" font-size="10" fill="var(--text-soft)">' + esc(shortRaw) + "</text>"
      );
    }).join("");
    return (
      '<div class="res-chart-card">' +
      '  <div class="res-chart-card-head"><strong>Taxa de Ocupação das Vagas por Ano (%)</strong><span class="small-txt muted">2020–2026+</span></div>' +
      '  <svg class="res-occ-timeline-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Gráfico de ocupação das vagas por ano">' +
      rowsSvg +
      "  </svg>" +
      "</div>"
    );
  }

  function renderCursinhoAreaWeightsSvg(weights) {
    var list = Array.isArray(weights) && weights.length ? weights : [];
    if (!list.length) return "";
    var maxPct = 40;
    for (var i = 0; i < list.length; i++) {
      if ((list[i].pct || 0) > maxPct) maxPct = list[i].pct;
    }
    var W = 540, rowH = 30, padL = 175, padR = 54, padT = 14;
    var H = padT + list.length * rowH + 12;
    var barMaxW = W - padL - padR;
    var colors = ["var(--area-cardiologia)", "var(--area-nefrologia)", "var(--area-pneumologia)", "var(--area-endocrinologia)", "var(--sphere-municipal)"];
    var rows = list.map(function (it, idx) {
      var y = padT + idx * rowH;
      var bw = Math.max(6, ((it.pct || 0) / maxPct) * barMaxW);
      return (
        '<text x="' + (padL - 8) + '" y="' + (y + 16) + '" text-anchor="end" font-size="11" font-weight="600" fill="var(--text)">' + esc(it.area) + "</text>" +
        '<rect x="' + padL + '" y="' + (y + 4) + '" width="' + barMaxW + '" height="18" rx="4" fill="var(--surface)" stroke="var(--border)" stroke-width="0.6" />' +
        '<rect x="' + padL + '" y="' + (y + 4) + '" width="' + bw.toFixed(1) + '" height="18" rx="4" fill="' + colors[idx % colors.length] + '" opacity="0.88" />' +
        '<text x="' + (padL + barMaxW + 8) + '" y="' + (y + 17) + '" font-size="11" font-weight="700" fill="var(--text)">' + esc(String(it.pct) + "%") + "</text>"
      );
    }).join("");
    return (
      '<div class="res-chart-card">' +
      '  <div class="res-chart-card-head"><strong>Distribuição Estimada por Grande Área (Síntese de Cursinhos)</strong><span class="small-txt muted">Acesso Direto · Perfil da prova</span></div>' +
      '  <svg class="res-cursinho-area-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Distribuição de questões por grande área">' +
      rows +
      "  </svg>" +
      "</div>"
    );
  }

  function renderWaybackYearlyChartSvg(byYear) {
    var years = ["2020", "2021", "2022", "2023", "2024", "2025", "2026"];
    var data = years.map(function (yr) {
      var arr = byYear && Array.isArray(byYear[yr]) ? byYear[yr] : [];
      return { yr: yr, count: arr.length };
    });
    var maxC = 1;
    for (var i = 0; i < data.length; i++) {
      if (data[i].count > maxC) maxC = data[i].count;
    }
    var W = 540, H = 165, padL = 24, padR = 24, padT = 26, padB = 30;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;
    var step = plotW / years.length;
    var barW = Math.min(36, step * 0.56);
    var bars = data.map(function (it, idx) {
      var cx = padL + idx * step + step / 2;
      var bh = it.count > 0 ? Math.max(6, (it.count / maxC) * plotH) : 2;
      var by = padT + plotH - bh;
      var col = it.count > 0 ? "var(--warn)" : "var(--border-strong)";
      return (
        '<rect x="' + (cx - barW / 2).toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="4" fill="' + col + '" opacity="' + (it.count > 0 ? "0.9" : "0.45") + '" />' +
        '<text x="' + cx.toFixed(1) + '" y="' + (by - 5).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">' + esc(String(it.count)) + "</text>" +
        '<text x="' + cx.toFixed(1) + '" y="' + (H - 10).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text-soft)">' + esc(it.yr) + "</text>"
      );
    }).join("");
    return (
      '<div class="res-chart-card">' +
      '  <div class="res-chart-card-head"><strong>Documentos &amp; Páginas Arquivadas no Wayback Machine CDX (2020–2026)</strong><span class="small-txt muted">Capturas únicas</span></div>' +
      '  <svg class="res-wb-year-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Capturas Wayback por ano">' +
      '    <line x1="' + padL + '" y1="' + (padT + plotH) + '" x2="' + (W - padR) + '" y2="' + (padT + plotH) + '" stroke="var(--border-strong)" stroke-width="1" />' +
      bars +
      "  </svg>" +
      "</div>"
    );
  }

  function renderProcessRadarAndGuideHtml(obs, focusedProc, _tl) {
    if (!focusedProc) return "";
    var rd = resolveOfficialRadarData(obs, focusedProc);
    var ex = resolveExtractedData(obs, focusedProc);
    var cur = rd.cursinhos || {};
    var vBadgeCls = rd.verificationStatus === "verificado_online"
      ? "badge-ok"
      : (rd.verificationStatus === "protegido_waf" ? "badge-warn" : "");
    var vBadgeTxt = rd.verificationStatus === "verificado_online"
      ? ("✓ Portal Online Extraído (HTTP " + esc(rd.httpStatus || 200) + ")")
      : (rd.verificationStatus === "protegido_waf"
        ? "🛡 WAF/Anti-bot · Dados via Cursinhos & Wayback"
        : "🕰 Portal Instável · Dados via Wayback Machine");

    var modsHtml = (Array.isArray(rd.modalidades) ? rd.modalidades : []).map(function (m) {
      return '<span class="badge">' + esc(m) + "</span>";
    }).join("");

    var stepsHtml = (Array.isArray(rd.radarCronograma) ? rd.radarCronograma : []).map(function (st, idx) {
      var stCls = st.state === "done" ? "is-done" : (st.state === "active" ? "is-active" : "");
      return (
        '<div class="res-radar-step ' + stCls + '">' +
        '  <span class="res-radar-step-num">' + (st.state === "done" ? "✓" : String(idx + 1)) + "</span>" +
        '  <strong class="res-radar-step-lbl">' + esc(st.step) + "</strong>" +
        '  <span class="small-txt muted">' + esc(st.desc) + "</span>" +
        "</div>"
      );
    }).join("");

    // Aba 1: Conteúdo Oficial & Documentos Extraídos diretamente do portal (e 1-hop + pypdf)
    var docs = ex.officialDocs || { editais: [], vagasConcorrencia: [], provasResultados: [] };
    var renderDocCol = function (title, arr, emptyMsg) {
      var items = Array.isArray(arr) ? arr : [];
      var listHtml = items.length
        ? items.map(function (d) {
            return (
              '<div class="res-doc-item">' +
              '  <div class="res-doc-item-top">' +
              '    <span class="badge">' + esc(d.type || "DOC") + "</span>" +
              (d.date ? '<span class="small-txt muted">' + esc(d.date) + "</span>" : "") +
              "  </div>" +
              '  <div class="res-doc-item-title">' + esc(d.title) + "</div>" +
              '  <a class="res-doc-src-link" href="' + esc(d.url) + '" target="_blank" rel="noopener noreferrer">Abrir fonte original ↗</a>' +
              "</div>"
            );
          }).join("")
        : '<p class="small-txt muted" style="margin:6px 0">' + esc(emptyMsg) + "</p>";
      return (
        '<div class="res-doc-col">' +
        '  <div class="res-doc-col-head"><strong>' + esc(title) + '</strong><span class="badge">' + items.length + "</span></div>" +
        listHtml +
        "</div>"
      );
    };

    var pdfHtml = (Array.isArray(ex.pdfExtracts) && ex.pdfExtracts.length)
      ? ex.pdfExtracts.map(function (pf) {
          return (
            '<div class="res-pdf-snippet-box">' +
            '  <div class="small-txt"><strong>📄 Trecho extraído de PDF oficial:</strong> ' + esc(pf.title) + "</div>" +
            '  <p class="small-txt muted" style="margin:4px 0 0;line-height:1.6">' + esc(pf.snippet) + "</p>" +
            "</div>"
          );
        }).join("")
      : "";

    var offHeadingsHtml = (Array.isArray(ex.officialHeadings) && ex.officialHeadings.length)
      ? '<div class="res-extracted-headings"><strong class="small-txt">Destaques lidos na página oficial:</strong> ' +
        ex.officialHeadings.map(function (hd) { return '<span class="badge">' + esc(hd) + "</span>"; }).join(" ") +
        "</div>"
      : "";

    var offTablesHtml = (Array.isArray(ex.officialTables) ? ex.officialTables : []).map(function (tb, idx) {
      return renderExtractedTableVisualHtml(tb, "Tabela extraída do portal oficial #" + (idx + 1));
    }).join("");

    var panelOficialHtml =
      (ex.officialPortalTitle ? '<div class="small-txt muted" style="margin-bottom:8px"><strong>Portal analisado:</strong> ' + esc(ex.officialPortalTitle) + " · " + esc(String(ex.crawledUrlsCount || 0)) + " página(s) varrida(s)</div>" : "") +
      offHeadingsHtml +
      pdfHtml +
      offTablesHtml +
      '<div class="res-doc-columns">' +
      renderDocCol("Editais, Anexos & Comunicados", docs.editais, "Nenhum edital listado diretamente no HTML atual (consulte a aba Wayback 2020–2026).") +
      renderDocCol("Vagas, Inscritos & Concorrência", docs.vagasConcorrencia, "Sem tabela pública direta de vagas/concorrência na raiz atual.") +
      renderDocCol("Provas, Gabaritos & Resultados", docs.provasResultados, "Provas/gabaritos ainda não publicados ou em subportal autenticado.") +
      "</div>" +
      '<div class="res-links-group-row" style="margin-top:10px">' +
      '  <a class="res-link-pill is-official" href="' + esc(rd.officialPortal) + '" target="_blank" rel="noopener noreferrer">🏛 Fonte Oficial ↗</a>' +
      '  <a class="res-link-pill" href="' + esc(rd.vagasUrl) + '" target="_blank" rel="noopener noreferrer">📋 Vagas / Concorrência ↗</a>' +
      '  <a class="res-link-pill" href="' + esc(rd.editalUrl) + '" target="_blank" rel="noopener noreferrer">📄 Editais &amp; Provas ↗</a>' +
      "</div>";

    // Aba 2: Análise & Gráficos de Cursinhos (Medway, Estratégia MED, MedCof, Sétimo Ano)
    var curSynth = ex.cursinhoSynthesis || {};
    var specsGridHtml = (Array.isArray(curSynth.quickSpecs) ? curSynth.quickSpecs : []).map(function (sp) {
      return '<div class="mini-card"><div class="small-txt muted">' + esc(sp.label) + '</div><strong style="font-size:0.88rem">' + esc(sp.value) + "</strong></div>";
    }).join("");
    var curHighlightsHtml = (Array.isArray(curSynth.highlights) && curSynth.highlights.length)
      ? '<ul class="res-cursinho-hl-list">' + curSynth.highlights.map(function (h) { return '<li class="small-txt">' + esc(h) + "</li>"; }).join("") + "</ul>"
      : "";
    var curTablesHtml = (Array.isArray(curSynth.tables) ? curSynth.tables : []).map(function (tb, idx) {
      return renderExtractedTableVisualHtml(tb, "Tabela extraída de guia de cursinho #" + (idx + 1));
    }).join("");

    var panelCursinhosHtml =
      renderCursinhoAreaWeightsSvg(curSynth.areaWeights) +
      '<div class="res-cursinho-specs-grid">' + specsGridHtml + "</div>" +
      curHighlightsHtml +
      curTablesHtml +
      '<div class="res-links-group-row" style="margin-top:10px">' +
      '  <a class="res-link-pill is-cursinho" href="' + esc(cur.medwayGuia || "https://www.medway.com.br/") + '" target="_blank" rel="noopener noreferrer">📘 Medway · Guia ↗</a>' +
      '  <a class="res-link-pill is-cursinho" href="' + esc(cur.medwayRadar || "https://www.medway.com.br/radar-concursos-e-editais/") + '" target="_blank" rel="noopener noreferrer">📡 Medway · Radar ↗</a>' +
      '  <a class="res-link-pill is-cursinho" href="' + esc(cur.estrategiaMed || "https://med.estrategia.com/portal/residencia-medica/") + '" target="_blank" rel="noopener noreferrer">🎯 Estratégia MED ↗</a>' +
      '  <a class="res-link-pill is-cursinho" href="' + esc(cur.medcof || "https://www.medcofhub.com.br/") + '" target="_blank" rel="noopener noreferrer">🩺 MedCofHub ↗</a>' +
      '  <a class="res-link-pill is-cursinho" href="' + esc(cur.setimoAno || "https://setimoano.com.br/") + '" target="_blank" rel="noopener noreferrer">📅 Sétimo Ano ↗</a>' +
      "</div>";

    // Aba 3: Acervo Histórico Wayback Machine CDX (2020–2026) extraído para dentro da página
    var wbCdx = ex.waybackCdx || { totalFound: 0, byYear: {}, archivedHighlights: [] };
    var wbByYear = wbCdx.byYear || {};
    var wbHlHtml = (Array.isArray(wbCdx.archivedHighlights) && wbCdx.archivedHighlights.length)
      ? '<div class="res-pdf-snippet-box" style="margin-bottom:10px"><strong class="small-txt">🕰 Conteúdo lido de páginas antigas arquivadas:</strong>' +
        '<ul class="res-cursinho-hl-list" style="margin:6px 0 0">' + wbCdx.archivedHighlights.map(function (h) { return '<li class="small-txt">' + esc(h) + "</li>"; }).join("") + "</ul></div>"
      : "";
    var wbYearKeys = Object.keys(wbByYear).sort(function (a, b) { return Number(b) - Number(a); });
    var wbYearCardsHtml = wbYearKeys.length
      ? '<div class="res-wb-year-grid">' +
        wbYearKeys.map(function (yr) {
          var arr = wbByYear[yr] || [];
          return (
            '<div class="res-wb-year-card">' +
            '  <div class="res-doc-col-head"><strong>' + esc(yr) + '</strong><span class="badge badge-warn">' + arr.length + " arq.</span></div>" +
            arr.map(function (it) {
              return (
                '<div class="res-doc-item">' +
                '  <div class="res-doc-item-top"><span class="badge">' + esc(it.type) + '</span><span class="small-txt muted">' + esc(it.date) + "</span></div>" +
                '  <div class="res-doc-item-title">' + esc(it.title) + "</div>" +
                '  <a class="res-doc-src-link" href="' + esc(it.archiveUrl) + '" target="_blank" rel="noopener noreferrer">Abrir captura ↗</a>' +
                "</div>"
              );
            }).join("") +
            "</div>"
          );
        }).join("") +
        "</div>"
      : '<p class="small-txt muted">Nenhuma captura CDX pública encontrada automaticamente para este domínio específico (use a linha do tempo geral abaixo).</p>';

    var panelWaybackHtml =
      renderWaybackYearlyChartSvg(wbByYear) +
      wbHlHtml +
      wbYearCardsHtml +
      '<div class="res-links-group-row" style="margin-top:10px">' +
      (rd.waybackSnapshotUrl ? '<a class="res-link-pill is-wayback" href="' + esc(rd.waybackSnapshotUrl) + '" target="_blank" rel="noopener noreferrer">🕰 Última Captura (' + esc(rd.waybackTimestamp || "Wayback") + ") ↗</a>" : "") +
      '  <a class="res-link-pill is-wayback" href="' + esc(rd.waybackTimelineUrl) + '" target="_blank" rel="noopener noreferrer">🗂 Linha do Tempo Completa ↗</a>' +
      "</div>";

    var totalDocsFound = (docs.editais || []).length + (docs.vagasConcorrencia || []).length + (docs.provasResultados || []).length;
    var gr = rd.guiaResumo || {};
    var guiaHtml =
      '<div class="res-dossier-section' + (collapsedObsSections["obs-dos-guia"] ? " is-collapsed" : "") + '" id="obs-dos-guia">' +
      renderObsTopicHead("obs-dos-guia", "0B. Guia Completo do Processo Seletivo (Estilo Guia Editorial)", "div") +
      '  <div class="res-dossier-body">' +
      '    <div class="res-guia-grid">' +
      '      <div class="res-guia-box"><div class="res-guia-box-kicker">1 · COMO FUNCIONA &amp; FASES</div><p>' + esc(gr.comoFunciona || "-") + "</p></div>" +
      '      <div class="res-guia-box"><div class="res-guia-box-kicker">2 · PESOS &amp; CRITÉRIOS</div><p>' + esc(gr.pesosFases || "-") + "</p></div>" +
      '      <div class="res-guia-box"><div class="res-guia-box-kicker">3 · NOTA DE CORTE, VAGAS &amp; CONCORRÊNCIA</div><p>' + esc(gr.notaCorteRef || "-") + "</p></div>" +
      '      <div class="res-guia-box"><div class="res-guia-box-kicker">4 · ESTRATÉGIA DE PROVA &amp; BANCA</div><p>' + esc(gr.estrategiaProva || "-") + "</p></div>" +
      "    </div>" +
      "  </div>" +
      "</div>";

    var radarHtml =
      '<div class="res-dossier-section res-radar-card' + (collapsedObsSections["obs-dos-radar"] ? " is-collapsed" : "") + '" id="obs-dos-radar">' +
      renderObsTopicHead("obs-dos-radar", "0A. Radar de Editais · Conteúdo Extraído (Oficial, Cursinhos &amp; Wayback)", "div") +
      '  <div class="res-dossier-body">' +
      '    <div class="res-radar-status-row">' +
      '      <span class="res-radar-status-pill ' + radarStatusClass(rd.radarStatus) + '">' + esc(rd.radarStatusLabel) + "</span>" +
      '      <span class="badge ' + vBadgeCls + '">' + esc(vBadgeTxt) + "</span>" +
      modsHtml +
      '      <span class="small-txt muted">Extraído em ' + esc(rd.lastChecked || "2026-12-30") + "</span>" +
      "    </div>" +
      '    <div class="res-radar-stepper" aria-label="Ciclo do edital">' + stepsHtml + "</div>" +
      '    <div class="res-extracted-tabs" role="tablist" aria-label="Conteúdo analisado do processo">' +
      '      <button type="button" role="tab" aria-selected="' + (activeRadarSubTab === "oficial" ? "true" : "false") + '" class="res-extracted-tab ' + (activeRadarSubTab === "oficial" ? "is-active" : "") + '" data-radar-subtab="oficial">🏛 Oficial &amp; Editais (' + totalDocsFound + ")</button>" +
      '      <button type="button" role="tab" aria-selected="' + (activeRadarSubTab === "cursinhos" ? "true" : "false") + '" class="res-extracted-tab ' + (activeRadarSubTab === "cursinhos" ? "is-active" : "") + '" data-radar-subtab="cursinhos">📚 Análise de Cursinhos</button>' +
      '      <button type="button" role="tab" aria-selected="' + (activeRadarSubTab === "wayback" ? "true" : "false") + '" class="res-extracted-tab ' + (activeRadarSubTab === "wayback" ? "is-active" : "") + '" data-radar-subtab="wayback">🕰 Acervo Wayback 2020–2026 (' + (wbCdx.totalFound || 0) + ")</button>" +
      "    </div>" +
      '    <div class="res-extracted-panel" data-radar-panel="oficial"' + (activeRadarSubTab === "oficial" ? "" : " hidden") + ">" + panelOficialHtml + "</div>" +
      '    <div class="res-extracted-panel" data-radar-panel="cursinhos"' + (activeRadarSubTab === "cursinhos" ? "" : " hidden") + ">" + panelCursinhosHtml + "</div>" +
      '    <div class="res-extracted-panel" data-radar-panel="wayback"' + (activeRadarSubTab === "wayback" ? "" : " hidden") + ">" + panelWaybackHtml + "</div>" +
      "  </div>" +
      "</div>";

    return radarHtml + guiaHtml;
  }

  function findInstitutionById(obs, instId) {
    if (!instId) return null;
    var cat = Array.isArray(obs && obs.institutionsCatalog) ? obs.institutionsCatalog : [];
    for (var i = 0; i < cat.length; i++) {
      if (cat[i] && cat[i].id === instId) return cat[i];
    }
    return null;
  }

  function inferBoardKey(proc, inst) {
    if (inst && inst.boardKey) return inst.boardKey;
    var b = String((proc && (proc.bancaAtual || proc.bancasHistorico)) || "").toUpperCase();
    if (b.indexOf("FUVEST") !== -1) return "fuvest";
    if (b.indexOf("ENARE") !== -1 || b.indexOf("ENAMED") !== -1 || b.indexOf("INEP") !== -1 || b.indexOf("EBSERH") !== -1) return "inep_enamed";
    if (b.indexOf("VUNESP") !== -1) return "vunesp";
    if (b.indexOf("AREMG") !== -1) return "aremg_tri";
    if (b.indexOf("FUNDATEC") !== -1 || b.indexOf("FAURGS") !== -1 || b.indexOf("AMRIGS") !== -1) return "fundatec";
    if (b.indexOf("STRIX") !== -1 || b.indexOf("ABAEM") !== -1) return "strix_ba";
    if (b.indexOf("AMP") !== -1 || b.indexOf("IAUPE") !== -1) return "amp_iaupe";
    return "fcc_comvest_iades";
  }

  function resolveInstitutionDossier(obs, selectedPin, focusedProc, instId, ufFilter) {
    var cat = Array.isArray(obs && obs.institutionsCatalog) ? obs.institutionsCatalog : [];
    var inst = findInstitutionById(obs, instId);
    if (!inst && selectedPin && selectedPin.institutionId) {
      inst = findInstitutionById(obs, selectedPin.institutionId);
    }
    var procId = (inst && inst.linkedProcessId) || (focusedProc && focusedProc.id) || "";
    var targetUf = (inst && inst.uf) || ufFilter || (selectedPin && selectedPin.uf) || (focusedProc && focusedProc.uf) || "";
    var i;
    if (!inst && procId) {
      for (i = 0; i < cat.length; i++) {
        if (cat[i] && cat[i].linkedProcessId === procId && (!targetUf || cat[i].uf === targetUf)) {
          inst = cat[i];
          break;
        }
      }
      if (!inst && (!targetUf || targetUf === "BR")) {
        for (i = 0; i < cat.length; i++) {
          if (cat[i] && cat[i].linkedProcessId === procId) {
            inst = cat[i];
            break;
          }
        }
      }
    }

    var specMap = (obs && obs.specialtyConcurrencyByProcess) || {};
    var occMap = (obs && obs.occupancyAbandonmentByProcess) || {};
    var profMap = (obs && obs.institutionProfiles) || {};
    var bpMap = (obs && obs.examBlueprintsByBoard) || {};

    var isPriv = (inst && inst.sphere === "privado") || (focusedProc && focusedProc.category === "privada_filantropica") || (selectedPin && selectedPin.sphere === "privado");
    var specBlock = specMap[procId] || (isPriv ? specMap.__default_privada : specMap.__default_publica) || {
      sourceNotice: "Série por especialidade indisponível em base aberta consolidada (N/D oficial).",
      migrationNote: (inst && inst.enareStatus) || "Consultar edital oficial vigente.",
      rows: []
    };
    var occBlock = occMap[procId] || (isPriv ? occMap.__default_privada : occMap.__default_publica) || {
      ratioOccupiedPerCandidate: "N/D oficial consolidado",
      occupancyPct2023: "N/D oficial",
      occupancyPct2024: "N/D oficial",
      abandonmentObservation: "Consultar editais de reopção e chamadas complementares da COREME.",
      migrationObservation: (inst && inst.enareStatus) || ""
    };

    var procProf = (!inst || inst.linkedProcessId === "usp_sp" || inst.linkedProcessId === "sus_sp" || inst.linkedProcessId === "psu_mg" || inst.linkedProcessId === "ses_rj" || inst.linkedProcessId === "sms_rj" || inst.linkedProcessId === "ses_df" || inst.linkedProcessId === "ses_pe" || inst.linkedProcessId === "sus_ba" || inst.linkedProcessId === "forcas_armadas" || inst.linkedProcessId === "sociedades_amb_cnrm")
      ? (profMap[procId] || {})
      : {};
    var instProf = (inst && inst.profile) || {};
    var newsStr = instProf.serviceQualityNews || procProf.serviceQualityNews ||
      (inst ? (inst.name + " (" + inst.city + "/" + inst.uf + "): sem alerta público adicional registrado nesta atualização; verificar notas no edital vigente.") : "Sem registro específico adicional compilado nesta atualização; verificar notas de acompanhamento no edital vigente.");

    var mergedProfile = {
      history: instProf.history || procProf.history || (focusedProc ? focusedProc.name + " — processo seletivo de residência médica monitorado." : "-"),
      curiosities: instProf.curiosities || procProf.curiosities || "Programa estruturado conforme normas da Comissão Nacional de Residência Médica (CNRM/MEC).",
      scientificProduction: instProf.scientificProduction || procProf.scientificProduction || "Atuação assistencial e acadêmica vinculada às linhas clínicas do serviço.",
      contact: instProf.contact || procProf.contact || ((focusedProc && focusedProc.fontes) ? "Fontes oficiais: " + focusedProc.fontes : "Consultar COREME / edital oficial."),
      highlights: instProf.highlights || procProf.highlights || (focusedProc && focusedProc.especialidadesTop) || "-",
      serviceQualityNews: newsStr
    };

    var bKey = inferBoardKey(focusedProc, inst);
    var blueprint = bpMap[bKey] || bpMap.inep_enamed || {
      name: (focusedProc && focusedProc.bancaAtual) || "Banca Oficial",
      trendsChanged: [],
      trendsRemained: [],
      topicScan: [],
      boardProfileAndDistractors: { styleSummary: "-", commonDistractors: [] }
    };

    return {
      inst: inst,
      procId: procId,
      specBlock: specBlock,
      occBlock: occBlock,
      profile: mergedProfile,
      blueprint: blueprint
    };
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
        (p.especialidadesTop || "") + " " +
        (p.fontes || "")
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

  function collectTimelineYears(processes) {
    var base = { "2020": true, "2021": true, "2022": true, "2023": true, "2024": true, "2025": true, "2026": true };
    var arr = Array.isArray(processes) ? processes : [];
    for (var i = 0; i < arr.length; i++) {
      var tl = Array.isArray(arr[i] && arr[i].timeline2020_2026) ? arr[i].timeline2020_2026 : [];
      for (var j = 0; j < tl.length; j++) {
        if (tl[j] && tl[j].ano) base[String(tl[j].ano)] = true;
      }
    }
    return Object.keys(base).sort();
  }

  /* ==================== GRÁFICOS DIDÁTICOS SVG ==================== */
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
      var subTxt = (row.scope && String(row.scope).indexOf("R1") !== -1) ? "R1" : (row.year >= 2025 ? "CNRM total" : "Ciclo");
      barsHtml += '<text class="res-svg-sub-lbl" x="' + cx.toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle">' + esc(subTxt) + "</text>";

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
      '    <span><i class="res-legend-swatch is-pending"></i>Estoque total CNRM (2025–2026+)</span>' +
      '    <span><i class="res-legend-swatch is-line"></i>Taxa de ocupação R1 (%)</span>' +
      "  </div>" +
      '  <svg class="res-nat-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Gráfico combinado de vagas ocupadas, ociosas e taxa de ocupação nacional">' +
      gridHtml + barsHtml + lineHtml + dotsHtml +
      "  </svg>" +
      "</div>"
    );
  }

  function renderCategorySphereChartSvg(procs, cats) {
    if (!Array.isArray(procs) || !procs.length) return "";
    var byCat = {};
    var i;
    for (i = 0; i < procs.length; i++) {
      var p = procs[i];
      if (!p) continue;
      var c = p.category || "outro";
      if (!byCat[c]) byCat[c] = { id: c, count: 0, sphCounts: { federal: 0, estadual: 0, municipal: 0, privado: 0 } };
      byCat[c].count++;
      var s = inferProcessSphere(p);
      byCat[c].sphCounts[s] = (byCat[c].sphCounts[s] || 0) + 1;
    }

    var rows = [];
    for (var k in byCat) {
      if (Object.prototype.hasOwnProperty.call(byCat, k)) {
        var entry = byCat[k];
        var domSph = "estadual";
        var bestVal = -1;
        var sphKeys = ["federal", "estadual", "municipal", "privado"];
        for (var si = 0; si < sphKeys.length; si++) {
          if ((entry.sphCounts[sphKeys[si]] || 0) > bestVal) {
            bestVal = entry.sphCounts[sphKeys[si]] || 0;
            domSph = sphKeys[si];
          }
        }
        rows.push({
          id: entry.id,
          label: categoryLabel(cats || [], entry.id),
          count: entry.count,
          pct: Math.round((entry.count / procs.length) * 100),
          sphere: domSph
        });
      }
    }
    rows.sort(function (a, b) { return b.count - a.count; });

    var maxCnt = rows.length ? rows[0].count : 1;
    var W = 540;
    var rowH = 34;
    var padL = 175;
    var padR = 64;
    var padT = 10;
    var H = padT + rows.length * rowH + 14;
    var barArea = W - padL - padR;

    var bars = rows.map(function (rw, idx) {
      var y = padT + idx * rowH;
      var bw = Math.max(8, (rw.count / Math.max(1, maxCnt)) * barArea);
      var lbl = rw.label.length > 24 ? rw.label.slice(0, 23) + "…" : rw.label;
      return (
        '<text class="res-svg-row-lbl" x="' + (padL - 10) + '" y="' + (y + 18) + '" text-anchor="end">' + esc(lbl) + "</text>" +
        '<rect class="res-svg-track-bg" x="' + padL + '" y="' + (y + 6) + '" width="' + barArea + '" height="16" rx="5"></rect>' +
        '<rect class="res-bar-' + esc(rw.sphere) + '" x="' + padL + '" y="' + (y + 6) + '" width="' + bw.toFixed(1) + '" height="16" rx="5"><title>' + esc(rw.label) + ": " + rw.count + " processos (" + rw.pct + "%)</title></rect>" +
        '<text class="res-svg-val-lbl" x="' + (padL + barArea + 8) + '" y="' + (y + 18) + '" text-anchor="start">' + esc(rw.count + " (" + rw.pct + "%)") + "</text>"
      );
    }).join("");

    return (
      '<div class="res-nat-chart-wrap">' +
      '  <div><strong>Distribuição de Certames por Categoria &amp; Esfera (' + procs.length + " processos)</strong></div>" +
      '  <div class="res-chart-legend">' +
      '    <span><i class="res-legend-dot is-federal"></i>Federal / Nacional</span>' +
      '    <span><i class="res-legend-dot is-estadual"></i>Estadual</span>' +
      '    <span><i class="res-legend-dot is-municipal"></i>Municipal</span>' +
      '    <span><i class="res-legend-dot is-privado"></i>Privado / Filantrópico</span>' +
      "  </div>" +
      '  <svg class="res-hbar-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Gráfico de barras horizontais mostrando os processos seletivos por categoria e esfera">' +
      bars +
      "  </svg>" +
      "</div>"
    );
  }

  function renderRegionalComparisonChartSvg(regs, procs, mapData) {
    if (!Array.isArray(regs) || !regs.length) return "";
    var pinRegCounts = {};
    var regByUf = {};
    var states = Array.isArray(mapData && mapData.states) ? mapData.states : [];
    var i;
    for (i = 0; i < states.length; i++) {
      if (states[i]) regByUf[states[i].uf] = states[i].region;
    }
    var pins = Array.isArray(mapData && mapData.pins) ? mapData.pins : [];
    var totalPins = pins.length || 1;
    for (i = 0; i < pins.length; i++) {
      var rg = regByUf[pins[i].uf] || "Outro";
      pinRegCounts[rg] = (pinRegCounts[rg] || 0) + 1;
    }

    var rows = regs.map(function (r) {
      var pCount = pinRegCounts[r.region] || 0;
      var pPct = Math.round((pCount / totalPins) * 1000) / 10;
      return {
        region: r.region,
        specPct: Number(r.specialistsSharePct || 0),
        pinPct: pPct,
        pinCount: pCount
      };
    });

    var W = 540;
    var rowH = 44;
    var padL = 112;
    var padR = 54;
    var padT = 12;
    var H = padT + rows.length * rowH + 14;
    var barArea = W - padL - padR;

    var bars = rows.map(function (rw, idx) {
      var y = padT + idx * rowH;
      var w1 = Math.max(4, (Math.min(70, rw.specPct) / 70) * barArea);
      var w2 = Math.max(4, (Math.min(70, rw.pinPct) / 70) * barArea);
      return (
        '<text class="res-svg-row-lbl" x="' + (padL - 10) + '" y="' + (y + 24) + '" text-anchor="end">' + esc(rw.region) + "</text>" +
        '<rect class="res-svg-track-bg" x="' + padL + '" y="' + (y + 6) + '" width="' + barArea + '" height="11" rx="4"></rect>' +
        '<rect class="res-bar-specialists" x="' + padL + '" y="' + (y + 6) + '" width="' + w1.toFixed(1) + '" height="11" rx="4"><title>' + esc(rw.region) + ": " + rw.specPct + "% dos especialistas BR</title></rect>" +
        '<text class="res-svg-val-lbl" x="' + (padL + w1 + 6).toFixed(1) + '" y="' + (y + 15) + '" text-anchor="start">' + esc(String(rw.specPct).replace(".", ",") + "%") + "</text>" +
        '<rect class="res-svg-track-bg" x="' + padL + '" y="' + (y + 21) + '" width="' + barArea + '" height="11" rx="4"></rect>' +
        '<rect class="res-bar-processes" x="' + padL + '" y="' + (y + 21) + '" width="' + w2.toFixed(1) + '" height="11" rx="4"><title>' + esc(rw.region) + ": " + rw.pinCount + " locais no mapa (" + rw.pinPct + "%)</title></rect>" +
        '<text class="res-svg-val-lbl" x="' + (padL + w2 + 6).toFixed(1) + '" y="' + (y + 30) + '" text-anchor="start">' + esc(String(rw.pinPct).replace(".", ",") + "% (" + rw.pinCount + ")") + "</text>"
      );
    }).join("");

    return (
      '<div class="res-nat-chart-wrap">' +
      "  <div><strong>Comparativo Regional: % Especialistas × % Locais Mapeados</strong></div>" +
      '  <div class="res-chart-legend">' +
      '    <span><i class="res-legend-swatch" style="background:var(--primary)"></i>% Especialistas (Demografia Médica)</span>' +
      '    <span><i class="res-legend-swatch" style="background:var(--warn)"></i>% Locais/Editais no Mapa (' + pins.length + ")</span>" +
      "  </div>" +
      '  <svg class="res-paired-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Gráfico comparativo pareado de especialistas e editais mapeados por região">' +
      bars +
      "  </svg>" +
      "</div>"
    );
  }

  function renderSpecialtyDemandChartSvg(trends) {
    if (!trends || !Array.isArray(trends.groups)) return "";
    var rows = [];
    for (var g = 0; g < trends.groups.length; g++) {
      var grp = trends.groups[g];
      if (!grp || !Array.isArray(grp.items)) continue;
      for (var k = 0; k < grp.items.length; k++) {
        var it = grp.items[k];
        var rng = parseConcurrencyRange(it && it.concurrencyRange);
        if (!rng) continue;
        rows.push({
          specialty: it.specialty,
          groupId: grp.id,
          rangeStr: it.concurrencyRange,
          min: rng.min,
          max: rng.max
        });
      }
    }
    if (!rows.length) return "";
    var maxVal = 10;
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].max > maxVal) maxVal = rows[i].max;
    }
    var xAxisMax = Math.ceil(maxVal / 10) * 10;
    if (xAxisMax < 30) xAxisMax = 30;

    var W = 740;
    var rowH = 26;
    var padL = 195;
    var padR = 90;
    var padT = 22;
    var H = padT + rows.length * rowH + 18;
    var plotW = W - padL - padR;

    function xPos(v) {
      return padL + (Math.max(0, Math.min(xAxisMax, v)) / xAxisMax) * plotW;
    }

    var gridHtml = "";
    var ticks = [0, 0.25, 0.5, 0.75, 1];
    for (i = 0; i < ticks.length; i++) {
      var val = Math.round(ticks[i] * xAxisMax);
      var gx = xPos(val).toFixed(1);
      gridHtml += '<line class="res-svg-grid" x1="' + gx + '" y1="' + (padT - 4) + '" x2="' + gx + '" y2="' + (H - 18) + '"></line>';
      gridHtml += '<text class="res-svg-axis-lbl" x="' + gx + '" y="' + (H - 4) + '" text-anchor="middle">' + esc(val + " c/v") + "</text>";
    }

    var bodyHtml = rows.map(function (rw, idx) {
      var cy = padT + idx * rowH + 11;
      var x1 = xPos(rw.min);
      var x2 = xPos(rw.max);
      if (Math.abs(x2 - x1) < 4) x2 = x1 + 4;
      var spLbl = rw.specialty.length > 26 ? rw.specialty.slice(0, 25) + "…" : rw.specialty;
      return (
        '<text class="res-svg-row-lbl" x="' + (padL - 10) + '" y="' + (cy + 4) + '" text-anchor="end">' + esc(spLbl) + "</text>" +
        '<line class="res-dumb-stem is-' + esc(rw.groupId) + '" x1="' + x1.toFixed(1) + '" y1="' + cy.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + cy.toFixed(1) + '"><title>' + esc(rw.specialty + ": " + rw.rangeStr) + "</title></line>" +
        '<circle class="res-dumb-dot is-' + esc(rw.groupId) + '" cx="' + x1.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="4.5"></circle>' +
        '<circle class="res-dumb-dot is-' + esc(rw.groupId) + '" cx="' + x2.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="5.5"></circle>' +
        '<text class="res-svg-val-lbl" x="' + (padL + plotW + 8) + '" y="' + (cy + 4) + '" text-anchor="start">' + esc(rw.rangeStr) + "</text>"
      );
    }).join("");

    return (
      '<div class="res-nat-chart-wrap" style="margin-bottom:16px">' +
      "  <div><strong>Faixa de Concorrência por Especialidade (Gráfico de Amplitude c/v · 2020–2026)</strong></div>" +
      '  <div class="res-chart-legend">' +
      '    <span><i class="res-legend-swatch" style="background:var(--err)"></i>Em Alta / Disputa Extrema</span>' +
      '    <span><i class="res-legend-swatch" style="background:var(--primary)"></i>Procura Estável</span>' +
      '    <span><i class="res-legend-swatch" style="background:var(--warn)"></i>Menor Procura / Ociosidade</span>' +
      "  </div>" +
      '  <svg class="res-dumbbell-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Gráfico de amplitude da concorrência por especialidade médica">' +
      gridHtml + bodyHtml +
      "  </svg>" +
      "</div>"
    );
  }

  function parseFirstNumberPt(str) {
    var s = String(str || "");
    var m = s.match(/(\d+(?:[.,]\d+)?)/);
    if (!m) return null;
    var val = parseFloat(m[1].replace(",", "."));
    return isFinite(val) ? val : null;
  }

  function parsePercentMidPt(str) {
    var s = String(str || "");
    var m = s.match(/(\d+(?:[.,]\d+)?)\s*(?:[-–a]\s*(\d+(?:[.,]\d+)?))?\s*%/);
    if (!m) return null;
    var a = parseFloat(m[1].replace(",", "."));
    var b = m[2] ? parseFloat(m[2].replace(",", ".")) : a;
    if (!isFinite(a) || !isFinite(b)) return null;
    return (a + b) / 2;
  }

  function renderSpecMacroShareChartSvg(regMetrics, specName, isSubspec) {
    if (!Array.isArray(regMetrics) || !regMetrics.length) return "";
    var totCfm = 0, totVag = 0, totOcc = 0;
    var i;
    for (i = 0; i < regMetrics.length; i++) {
      totCfm += regMetrics[i].cfmCount || 0;
      totVag += regMetrics[i].vagas || 0;
      totOcc += regMetrics[i].cnrmOcc || 0;
    }
    var useCfm = !isSubspec && totCfm > 0;
    var W = 540, rowH = 44, padL = 104, padR = 64, padT = 10;
    var H = padT + regMetrics.length * rowH + 14;
    var barArea = W - padL - padR;
    var maxPct = 10;
    var rows = regMetrics.map(function (rm) {
      var p1 = useCfm ? (rm.cfmPct || 0) : (totOcc > 0 ? ((rm.cnrmOcc / totOcc) * 100) : 0);
      var p2 = totVag > 0 ? ((rm.vagas / totVag) * 100) : 0;
      if (p1 > maxPct) maxPct = p1;
      if (p2 > maxPct) maxPct = p2;
      return { region: rm.region, p1: p1, p2: p2, vag: rm.vagas || 0, cfm: rm.cfmCount || 0 };
    });
    var scaleMax = Math.max(20, Math.ceil(maxPct / 10) * 10);
    var bars = rows.map(function (rw, idx) {
      var y = padT + idx * rowH;
      var w1 = Math.max(3, (rw.p1 / scaleMax) * barArea);
      var w2 = Math.max(rw.p2 > 0 ? 3 : 0, (rw.p2 / scaleMax) * barArea);
      return (
        '<text class="res-svg-row-lbl" x="' + (padL - 10) + '" y="' + (y + 24) + '" text-anchor="end">' + esc(rw.region) + "</text>" +
        '<rect class="res-svg-track-bg" x="' + padL + '" y="' + (y + 6) + '" width="' + barArea + '" height="11" rx="4"></rect>' +
        '<rect class="res-bar-specialists" x="' + padL + '" y="' + (y + 6) + '" width="' + w1.toFixed(1) + '" height="11" rx="4"><title>' + esc(rw.region + ": " + formatDecPt(rw.p1, 1) + "%") + "</title></rect>" +
        '<text class="res-svg-val-lbl" x="' + (padL + Math.min(barArea, w1) + 6).toFixed(1) + '" y="' + (y + 15) + '" text-anchor="start">' + esc(formatDecPt(rw.p1, 1) + "%") + "</text>" +
        '<rect class="res-svg-track-bg" x="' + padL + '" y="' + (y + 21) + '" width="' + barArea + '" height="11" rx="4"></rect>' +
        '<rect class="res-bar-processes" x="' + padL + '" y="' + (y + 21) + '" width="' + w2.toFixed(1) + '" height="11" rx="4"><title>' + esc(rw.region + ": " + formatInt(rw.vag) + " vagas (" + formatDecPt(rw.p2, 1) + "%)") + "</title></rect>" +
        '<text class="res-svg-val-lbl" x="' + (padL + Math.min(barArea, w2) + 6).toFixed(1) + '" y="' + (y + 30) + '" text-anchor="start">' + esc(totVag > 0 ? (formatDecPt(rw.p2, 1) + "% (" + rw.vag + ")") : "N/D") + "</text>"
      );
    }).join("");

    return (
      '<div class="res-nat-chart-wrap">' +
      "  <div><strong>Participação Regional — " + esc(specName) + "</strong></div>" +
      '  <div class="res-chart-legend">' +
      '    <span><i class="res-legend-swatch" style="background:var(--primary)"></i>' + (useCfm ? "% Especialistas CFM 2026" : "% Matriculados CNRM (base)") + "</span>" +
      '    <span><i class="res-legend-swatch" style="background:var(--warn)"></i>% Vagas Mapeadas da Área</span>' +
      "  </div>" +
      '  <svg class="res-spec-reg-share-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Participação regional comparando especialistas e vagas mapeadas de ' + esc(specName) + '">' +
      bars +
      "  </svg>" +
      "</div>"
    );
  }

  function renderSpecMacroCnrmChartSvg(regMetrics) {
    if (!Array.isArray(regMetrics) || !regMetrics.length) return "";
    var maxAuth = 1;
    var i;
    for (i = 0; i < regMetrics.length; i++) {
      if ((regMetrics[i].cnrmAuth || 0) > maxAuth) maxAuth = regMetrics[i].cnrmAuth;
    }
    var W = 540, rowH = 38, padL = 104, padR = 118, padT = 10;
    var H = padT + regMetrics.length * rowH + 14;
    var barArea = W - padL - padR;

    var bars = regMetrics.map(function (rm, idx) {
      var y = padT + idx * rowH;
      var auth = rm.cnrmAuth || 0;
      var occ = rm.cnrmOcc || 0;
      var idle = Math.max(0, auth - occ);
      var pct = auth > 0 ? (occ / auth) * 100 : 0;
      var wOcc = auth > 0 ? Math.max(3, (occ / maxAuth) * barArea) : 0;
      var wIdle = auth > 0 ? Math.max(idle > 0 ? 2 : 0, (idle / maxAuth) * barArea) : 0;
      var lbl = auth > 0 ? (formatInt(occ) + "/" + formatInt(auth) + " (" + formatDecPt(pct, 1) + "%)") : "N/D";
      return (
        '<text class="res-svg-row-lbl" x="' + (padL - 10) + '" y="' + (y + 20) + '" text-anchor="end">' + esc(rm.region) + "</text>" +
        '<rect class="res-svg-track-bg" x="' + padL + '" y="' + (y + 8) + '" width="' + barArea + '" height="16" rx="4"></rect>' +
        '<rect class="res-nat-bar-occ" x="' + padL + '" y="' + (y + 8) + '" width="' + wOcc.toFixed(1) + '" height="16" rx="4"><title>' + esc(rm.region + " · Ocupadas: " + formatInt(occ)) + "</title></rect>" +
        '<rect class="res-nat-bar-idle" x="' + (padL + wOcc).toFixed(1) + '" y="' + (y + 8) + '" width="' + wIdle.toFixed(1) + '" height="16" rx="3"><title>' + esc(rm.region + " · Ociosas: " + formatInt(idle)) + "</title></rect>" +
        '<text class="res-svg-val-lbl" x="' + (padL + barArea + 8) + '" y="' + (y + 20) + '" text-anchor="start">' + esc(lbl) + "</text>"
      );
    }).join("");

    return (
      '<div class="res-nat-chart-wrap">' +
      "  <div><strong>Ocupação CNRM/MEC por Macrorregião (Geral)</strong></div>" +
      '  <div class="res-chart-legend">' +
      '    <span><i class="res-legend-swatch" style="background:var(--ok)"></i>Matriculados (Ocupadas)</span>' +
      '    <span><i class="res-legend-swatch" style="background:var(--err);opacity:0.45"></i>Vagas Ociosas</span>' +
      "  </div>" +
      '  <svg class="res-spec-reg-cnrm-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Ocupação e ociosidade CNRM por macrorregião">' +
      bars +
      "  </svg>" +
      "</div>"
    );
  }

  function renderSpecTopUfsChartSvg(byUf, specName) {
    if (!Array.isArray(byUf) || !byUf.length) return "";
    var top = byUf.slice(0, 10);
    var maxCnt = 1;
    var i;
    for (i = 0; i < top.length; i++) {
      if ((top[i].count || 0) > maxCnt) maxCnt = top[i].count;
    }
    var W = 720, rowH = 26, padL = 135, padR = 115, padT = 10;
    var H = padT + top.length * rowH + 12;
    var barArea = W - padL - padR;

    var bars = top.map(function (u, idx) {
      var y = padT + idx * rowH;
      var bw = Math.max(4, ((u.count || 0) / maxCnt) * barArea);
      var lbl = (idx + 1) + "º " + u.uf + " — " + (u.name.length > 14 ? u.name.slice(0, 13) + "…" : u.name);
      return (
        '<text class="res-svg-row-lbl" x="' + (padL - 8) + '" y="' + (y + 16) + '" text-anchor="end">' + esc(lbl) + "</text>" +
        '<rect class="res-svg-track-bg" x="' + padL + '" y="' + (y + 5) + '" width="' + barArea + '" height="14" rx="4"></rect>' +
        '<rect class="res-bar-specialists" x="' + padL + '" y="' + (y + 5) + '" width="' + bw.toFixed(1) + '" height="14" rx="4"><title>' + esc(u.name + ": " + formatInt(u.count) + " (" + formatDecPt(u.pct, 1) + "%)") + "</title></rect>" +
        '<text class="res-svg-val-lbl" x="' + (padL + barArea + 8) + '" y="' + (y + 16) + '" text-anchor="start">' + esc(formatInt(u.count) + " (" + formatDecPt(u.pct, 1) + "%)") + "</text>"
      );
    }).join("");

    return (
      '<div class="res-nat-chart-wrap" style="margin-top:14px">' +
      "  <div><strong>Top 10 UFs em Especialistas RQE — " + esc(specName) + " (CFM 2026)</strong></div>" +
      '  <svg class="res-spec-uf-top-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Top 10 UFs em especialistas de ' + esc(specName) + '">' +
      bars +
      "  </svg>" +
      "</div>"
    );
  }

  function renderSpecProcessCompareChartSvg(procRows, specName) {
    if (!Array.isArray(procRows) || !procRows.length) return "";
    var parsed = [];
    var maxVal = 1;
    for (var i = 0; i < procRows.length; i++) {
      var pr = procRows[i];
      var src = [pr.y2027, pr.y2026, pr.y2025, pr.y2024, pr.y2020_2023];
      var found = null, yrLbl = "";
      var yrNames = ["2027", "2026", "2025", "2024", "2020–23"];
      for (var k = 0; k < src.length; k++) {
        var s = String(src[k] || "");
        if (/c\/v/i.test(s) || /^\s*\d+[.,]\d+\s*$/.test(s)) {
          var n = parseFirstNumberPt(s);
          if (n !== null && n > 0) { found = n; yrLbl = yrNames[k]; break; }
        }
      }
      if (found !== null) {
        if (found > maxVal) maxVal = found;
        parsed.push({ name: pr.processo || "Processo", val: found, yr: yrLbl });
      }
    }
    if (!parsed.length) return "";
    parsed.sort(function (a, b) { return b.val - a.val; });
    var W = 720, rowH = 26, padL = 205, padR = 110, padT = 12;
    var H = padT + parsed.length * rowH + 12;
    var barArea = W - padL - padR;

    var bars = parsed.map(function (it, idx) {
      var cy = padT + idx * rowH + 13;
      var x2 = padL + Math.max(4, (it.val / maxVal) * barArea);
      var lbl = it.name.length > 28 ? it.name.slice(0, 27) + "…" : it.name;
      return (
        '<text class="res-svg-row-lbl" x="' + (padL - 8) + '" y="' + (cy + 4) + '" text-anchor="end">' + esc(lbl) + "</text>" +
        '<line class="res-svg-grid" x1="' + padL + '" y1="' + cy + '" x2="' + (padL + barArea) + '" y2="' + cy + '"></line>' +
        '<line class="res-dumb-stem is-stable" x1="' + padL + '" y1="' + cy + '" x2="' + x2.toFixed(1) + '" y2="' + cy + '"></line>' +
        '<circle class="res-dumb-dot is-rising" cx="' + x2.toFixed(1) + '" cy="' + cy + '" r="5"><title>' + esc(it.name + ": " + formatDecPt(it.val, 2) + " c/v (" + it.yr + ")") + "</title></circle>" +
        '<text class="res-svg-val-lbl" x="' + (padL + barArea + 8) + '" y="' + (cy + 4) + '" text-anchor="start">' + esc(formatDecPt(it.val, 2) + " c/v (" + it.yr + ")") + "</text>"
      );
    }).join("");

    return (
      '<div class="res-nat-chart-wrap" style="margin-bottom:14px">' +
      "  <div><strong>Ranking Visual de Concorrência (c/v mais recente divulgado) — " + esc(specName) + "</strong></div>" +
      '  <svg class="res-spec-proc-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Comparativo de concorrência entre grandes processos seletivos">' +
      bars +
      "  </svg>" +
      "</div>"
    );
  }

  function renderSpecStatePropChartSvg(stRowsAll, specName) {
    if (!Array.isArray(stRowsAll) || !stRowsAll.length) return "";
    var top = stRowsAll.slice(0, 10);
    var W = 740, rowH = 38, padL = 135, padR = 72, padT = 10;
    var H = padT + top.length * rowH + 14;
    var barArea = W - padL - padR;

    var bars = top.map(function (sr, idx) {
      var y = padT + idx * rowH;
      var shPct = typeof sr.shareMappedVagasPct === "number" ? sr.shareMappedVagasPct : 0;
      var occPct = typeof sr.cnrmOccupancyPct === "number" ? sr.cnrmOccupancyPct : 0;
      var w1 = Math.max(shPct > 0 ? 3 : 0, (Math.min(100, shPct) / 100) * barArea);
      var w2 = Math.max(occPct > 0 ? 3 : 0, (Math.min(100, occPct) / 100) * barArea);
      return (
        '<text class="res-svg-row-lbl" x="' + (padL - 8) + '" y="' + (y + 22) + '" text-anchor="end">' + esc(sr.uf + " · " + (sr.name.length > 13 ? sr.name.slice(0, 12) + "…" : sr.name)) + "</text>" +
        '<rect class="res-svg-track-bg" x="' + padL + '" y="' + (y + 5) + '" width="' + barArea + '" height="10" rx="3"></rect>' +
        '<rect class="res-bar-processes" x="' + padL + '" y="' + (y + 5) + '" width="' + w1.toFixed(1) + '" height="10" rx="3"><title>' + esc(sr.uf + " · % das vagas mapeadas: " + formatDecPt(shPct, 1) + "%") + "</title></rect>" +
        '<text class="res-svg-val-lbl" x="' + (padL + barArea + 6) + '" y="' + (y + 13) + '" text-anchor="start">' + esc(shPct > 0 ? formatDecPt(shPct, 1) + "% vag." : "N/D") + "</text>" +
        '<rect class="res-svg-track-bg" x="' + padL + '" y="' + (y + 19) + '" width="' + barArea + '" height="10" rx="3"></rect>' +
        '<rect class="res-nat-bar-occ" x="' + padL + '" y="' + (y + 19) + '" width="' + w2.toFixed(1) + '" height="10" rx="3"><title>' + esc(sr.uf + " · Ocupação CNRM: " + formatDecPt(occPct, 1) + "%") + "</title></rect>" +
        '<text class="res-svg-val-lbl" x="' + (padL + barArea + 6) + '" y="' + (y + 27) + '" text-anchor="start">' + esc(formatDecPt(occPct, 1) + "% CNRM") + "</text>"
      );
    }).join("");

    return (
      '<div class="res-nat-chart-wrap" style="margin-bottom:14px">' +
      "  <div><strong>Proporção Estadual (Top 10 UFs): % Vagas Mapeadas × % Ocupação CNRM — " + esc(specName) + "</strong></div>" +
      '  <div class="res-chart-legend">' +
      '    <span><i class="res-legend-swatch" style="background:var(--warn)"></i>% das Vagas Mapeadas na Área</span>' +
      '    <span><i class="res-legend-swatch" style="background:var(--ok)"></i>Taxa de Ocupação CNRM no Estado (%)</span>' +
      "  </div>" +
      '  <svg class="res-spec-prop-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Análise proporcional por estado em ' + esc(specName) + '">' +
      bars +
      "  </svg>" +
      "</div>"
    );
  }

  function renderObsTopicHead(secId, titleHtml, tagName) {
    var tag = tagName === "h3" ? "h3" : "div";
    var clsAttr = tag === "div" ? ' class="didactic-sec-title"' : "";
    var isCol = !!collapsedObsSections[secId];
    return (
      '<div class="res-topic-head-row">' +
      "  <" + tag + clsAttr + ">" + titleHtml + "</" + tag + ">" +
      '  <button type="button" class="btn btn-ghost btn-sm res-sec-collapse-btn" data-obs-sec-toggle="' + esc(secId) + '" aria-expanded="' + (isCol ? "false" : "true") + '">' +
      (isCol ? "⊞ Expandir" : "⊟ Recolher") +
      "  </button>" +
      "</div>"
    );
  }

  function parseLatestSpecCv(sr) {
    var yrs = ["y2026", "y2025", "y2024", "y2023", "y2022", "y2021", "y2020"];
    for (var yi = 0; yi < yrs.length; yi++) {
      var raw = sr && sr[yrs[yi]];
      if (!raw || typeof raw !== "string") continue;
      if (/N\/D/i.test(raw)) continue;
      var m = /(\d+(?:[.,]\d+)?)\s*c\/v/i.exec(raw);
      if (m) {
        var val = parseFloat(m[1].replace(",", "."));
        if (isFinite(val) && val > 0) return { val: val, year: yrs[yi].slice(1), raw: raw };
      }
      var mNum = /^(\d+(?:[.,]\d+)?)$/.exec(raw.trim());
      if (mNum) {
        var val2 = parseFloat(mNum[1].replace(",", "."));
        if (isFinite(val2) && val2 > 0) return { val: val2, year: yrs[yi].slice(1), raw: raw + " c/v" };
      }
    }
    return null;
  }

  function renderDossierSpecCvChartSvg(specRows) {
    var list = Array.isArray(specRows) ? specRows : [];
    if (!list.length) return "";
    var parsed = list.map(function (sr) {
      var cv = parseLatestSpecCv(sr);
      var grp = (sr && sr.group) || "";
      var colorVar = "var(--primary)";
      if (grp === "ad_cirurgica") colorVar = "var(--err)";
      else if (grp === "ad_pediatria") colorVar = "var(--ok)";
      else if (grp.indexOf("r_plus") === 0) colorVar = "var(--warn)";
      var shortMod = grp.indexOf("r_plus") === 0 ? "R+" : "AD";
      return {
        area: (sr && sr.area) || "-",
        shortMod: shortMod,
        vagas: (sr && sr.vagas) || "N/D",
        cv: cv,
        color: colorVar
      };
    });
    // Sort numeric entries descending first, N/D entries after
    parsed.sort(function (a, b) {
      var av = a.cv ? a.cv.val : -1;
      var bv = b.cv ? b.cv.val : -1;
      return bv - av;
    });
    var maxVal = 10;
    for (var mi = 0; mi < parsed.length; mi++) {
      if (parsed[mi].cv && parsed[mi].cv.val > maxVal) maxVal = parsed[mi].cv.val;
    }
    var scaleMax = Math.ceil(maxVal * 1.12);
    var W = 860, rowH = 29, padL = 225, padR = 250, padT = 10;
    var H = padT + parsed.length * rowH + 12;
    var barArea = W - padL - padR;

    var barsHtml = parsed.map(function (it, idx) {
      var y = padT + idx * rowH;
      var nm = it.area.length > 26 ? it.area.slice(0, 25) + "…" : it.area;
      var lbl = "[" + it.shortMod + "] " + nm;
      var vagasClean = String(it.vagas || "N/D").replace(/\s*\([^)]*\)/g, "").trim();
      if (it.cv) {
        var bw = Math.max(8, (it.cv.val / scaleMax) * barArea);
        var valTxt = it.cv.val.toFixed(1).replace(".", ",") + " c/v (" + it.cv.year + ") · " + vagasClean;
        if (valTxt.length > 34) valTxt = valTxt.slice(0, 33) + "…";
        return (
          '<text fill="var(--text-soft)" font-size="11.5" font-weight="600" x="' + (padL - 8) + '" y="' + (y + 18) + '" text-anchor="end">' + esc(lbl) + "</text>" +
          '<rect fill="var(--surface)" x="' + padL + '" y="' + (y + 6) + '" width="' + barArea + '" height="16" rx="5"></rect>' +
          '<rect fill="' + it.color + '" x="' + padL + '" y="' + (y + 6) + '" width="' + bw.toFixed(1) + '" height="16" rx="5"></rect>' +
          '<text fill="var(--text)" font-size="11.5" font-weight="700" x="' + (padL + barArea + 8) + '" y="' + (y + 18) + '" text-anchor="start">' + esc(valTxt) + "</text>"
        );
      }
      var vagasLbl = vagasClean.length > 34 ? vagasClean.slice(0, 33) + "…" : vagasClean;
      return (
        '<text fill="var(--text-soft)" font-size="11.5" font-weight="600" x="' + (padL - 8) + '" y="' + (y + 18) + '" text-anchor="end">' + esc(lbl) + "</text>" +
        '<rect fill="none" stroke="var(--border-strong)" stroke-dasharray="4 3" x="' + padL + '" y="' + (y + 6) + '" width="' + Math.round(barArea * 0.42) + '" height="16" rx="5"></rect>' +
        '<text fill="var(--muted)" font-size="11" x="' + (padL + 8) + '" y="' + (y + 18) + '" text-anchor="start">N/D oficial</text>' +
        '<text fill="var(--muted)" font-size="11.5" x="' + (padL + barArea + 8) + '" y="' + (y + 18) + '" text-anchor="start">' + esc(vagasLbl) + "</text>"
      );
    }).join("");

    return (
      '<div class="res-chart-card" id="obs-spec-cv-chart-box">' +
      '  <div class="res-chart-card-head">' +
      '    <div><strong>Gráfico · Candidato por Vaga por Especialidade</strong> <span class="small-txt muted">(última série oficial numérica disponível · ' + parsed.length + " áreas)</span></div>" +
      '    <button type="button" class="btn btn-ghost btn-sm topic-max-btn" data-maximize-obs="obs-spec-cv-chart-box" data-maximize-title="Candidato por Vaga por Especialidade">⤢ Maximizar</button>' +
      "  </div>" +
      '  <svg class="res-spec-cv-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Gráfico horizontal de candidato por vaga por especialidade">' +
      barsHtml +
      "  </svg>" +
      "</div>"
    );
  }

  function renderDossierOccupancyGaugeSvg(occ) {
    if (!occ) return "";
    var p23 = parsePercentMidPt(occ.occupancyPct2023);
    var p24 = parsePercentMidPt(occ.occupancyPct2024);
    var items = [];
    if (p23 !== null) items.push({ label: "Ocupação 2023", pct: p23, raw: occ.occupancyPct2023 });
    if (p24 !== null) items.push({ label: "Ocupação 2024", pct: p24, raw: occ.occupancyPct2024 });
    if (!items.length) return "";
    var W = 540, rowH = 34, padL = 120, padR = 110, padT = 8;
    var H = padT + items.length * rowH + 10;
    var barArea = W - padL - padR;
    var bars = items.map(function (it, idx) {
      var y = padT + idx * rowH;
      var bw = Math.max(4, (Math.min(100, it.pct) / 100) * barArea);
      var cls = it.pct >= 85 ? "res-nat-bar-occ" : (it.pct >= 65 ? "res-bar-processes" : "res-nat-bar-idle");
      return (
        '<text class="res-svg-row-lbl" x="' + (padL - 8) + '" y="' + (y + 18) + '" text-anchor="end">' + esc(it.label) + "</text>" +
        '<rect class="res-svg-track-bg" x="' + padL + '" y="' + (y + 6) + '" width="' + barArea + '" height="16" rx="5"></rect>' +
        '<rect class="' + cls + '" x="' + padL + '" y="' + (y + 6) + '" width="' + bw.toFixed(1) + '" height="16" rx="5"></rect>' +
        '<text class="res-svg-val-lbl" x="' + (padL + barArea + 8) + '" y="' + (y + 18) + '" text-anchor="start">' + esc(it.raw) + "</text>"
      );
    }).join("");
    return (
      '<div class="res-nat-chart-wrap" style="margin-bottom:12px">' +
      "  <div><strong>Termômetro Visual de Ocupação das Vagas</strong></div>" +
      '  <svg class="res-dossier-occ-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Termômetro de ocupação de vagas">' +
      bars +
      "  </svg>" +
      "</div>"
    );
  }

  function renderDossierTopicWeightsSvg(scanArr, bpName) {
    if (!Array.isArray(scanArr) || !scanArr.length) return "";
    var W = 680, rowH = 30, padL = 165, padR = 80, padT = 10;
    var H = padT + scanArr.length * rowH + 10;
    var barArea = W - padL - padR;
    var maxW = 20;
    var rows = scanArr.map(function (sc) {
      var w = parsePercentMidPt(sc.weightPct) || 20;
      if (w > maxW) maxW = w;
      return { area: sc.macroArea || "-", w: w, raw: sc.weightPct || "—" };
    });
    var scaleMax = Math.max(30, Math.ceil(maxW / 10) * 10);
    var bars = rows.map(function (rw, idx) {
      var y = padT + idx * rowH;
      var bw = Math.max(6, (rw.w / scaleMax) * barArea);
      var lbl = rw.area.length > 22 ? rw.area.slice(0, 21) + "…" : rw.area;
      return (
        '<text class="res-svg-row-lbl" x="' + (padL - 8) + '" y="' + (y + 18) + '" text-anchor="end">' + esc(lbl) + "</text>" +
        '<rect class="res-svg-track-bg" x="' + padL + '" y="' + (y + 6) + '" width="' + barArea + '" height="16" rx="5"></rect>' +
        '<rect class="res-bar-specialists" x="' + padL + '" y="' + (y + 6) + '" width="' + bw.toFixed(1) + '" height="16" rx="5"></rect>' +
        '<text class="res-svg-val-lbl" x="' + (padL + barArea + 8) + '" y="' + (y + 18) + '" text-anchor="start">' + esc(rw.raw) + "</text>"
      );
    }).join("");
    return (
      '<div class="res-nat-chart-wrap" style="margin-bottom:12px">' +
      "  <div><strong>Peso Aproximado das Grandes Áreas na Prova (" + esc(bpName || "Banca") + ")</strong></div>" +
      '  <svg class="res-dossier-weights-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Peso aproximado das grandes áreas na prova">' +
      bars +
      "  </svg>" +
      "</div>"
    );
  }

  function renderCfmStatesChartSvg(filteredCfm) {
    if (!Array.isArray(filteredCfm) || !filteredCfm.length) return "";
    var sorted = filteredCfm.slice().sort(function (a, b) {
      return (b.densityPer100k || 0) - (a.densityPer100k || 0);
    }).slice(0, 12);
    var maxDens = 1;
    var i;
    for (i = 0; i < sorted.length; i++) {
      if ((sorted[i].densityPer100k || 0) > maxDens) maxDens = sorted[i].densityPer100k;
    }
    var W = 720, rowH = 34, padL = 132, padR = 96, padT = 10;
    var H = padT + sorted.length * rowH + 12;
    var barArea = W - padL - padR;
    var bars = sorted.map(function (u, idx) {
      var y = padT + idx * rowH;
      var dens = u.densityPer100k || 0;
      var espPct = u.pctEspecialistas || 0;
      var w1 = Math.max(4, (dens / maxDens) * barArea);
      var w2 = Math.max(3, (Math.min(100, espPct) / 100) * barArea);
      var stName = String(u.name || u.state || u.uf || "");
      return (
        '<text class="res-svg-row-lbl" x="' + (padL - 8) + '" y="' + (y + 20) + '" text-anchor="end">' + esc(u.uf + " · " + (stName.length > 12 ? stName.slice(0, 11) + "…" : stName)) + "</text>" +
        '<rect class="res-svg-track-bg" x="' + padL + '" y="' + (y + 4) + '" width="' + barArea + '" height="10" rx="3"></rect>' +
        '<rect class="res-bar-specialists" x="' + padL + '" y="' + (y + 4) + '" width="' + w1.toFixed(1) + '" height="10" rx="3"></rect>' +
        '<text class="res-svg-val-lbl" x="' + (padL + barArea + 6) + '" y="' + (y + 12) + '" text-anchor="start">' + esc(formatDecPt(dens, 1) + "/100k") + "</text>" +
        '<rect class="res-svg-track-bg" x="' + padL + '" y="' + (y + 18) + '" width="' + barArea + '" height="10" rx="3"></rect>' +
        '<rect class="res-bar-processes" x="' + padL + '" y="' + (y + 18) + '" width="' + w2.toFixed(1) + '" height="10" rx="3"></rect>' +
        '<text class="res-svg-val-lbl" x="' + (padL + barArea + 6) + '" y="' + (y + 26) + '" text-anchor="start">' + esc(espPct + "% RQE") + "</text>"
      );
    }).join("");
    return (
      '<div class="res-nat-chart-wrap" style="margin-bottom:14px">' +
      "  <div><strong>Comparativo Demográfico CFM 2026 (Top " + sorted.length + " UFs filtradas)</strong></div>" +
      '  <div class="res-chart-legend">' +
      '    <span><i class="res-legend-swatch" style="background:var(--primary)"></i>Densidade / 100 mil hab</span>' +
      '    <span><i class="res-legend-swatch" style="background:var(--warn)"></i>% Especialistas com RQE</span>' +
      "  </div>" +
      '  <svg class="res-cfm-uf-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Densidade médica e percentual de especialistas por UF">' +
      bars +
      "  </svg>" +
      "</div>"
    );
  }

  function renderAnnulmentsChartSvg(records) {
    if (!Array.isArray(records) || !records.length) return "";
    var parsed = [];
    var maxSum = 1;
    for (var i = 0; i < records.length; i++) {
      var rec = records[i];
      var a = parseFirstNumberPt(rec.annulled) || 0;
      var c = parseFirstNumberPt(rec.changed) || 0;
      if (a === 0 && c === 0) continue;
      if (a + c > maxSum) maxSum = a + c;
      var label = String(rec.exam || "Exame") + " " + String(rec.cycle || "");
      parsed.push({ label: label, a: a, c: c });
    }
    if (!parsed.length) return "";
    var top = parsed.slice(0, 12);
    var W = 720, rowH = 26, padL = 215, padR = 76, padT = 10;
    var H = padT + top.length * rowH + 12;
    var barArea = W - padL - padR;
    var bars = top.map(function (it, idx) {
      var y = padT + idx * rowH;
      var wa = Math.max(it.a > 0 ? 4 : 0, (it.a / maxSum) * barArea);
      var wc = Math.max(it.c > 0 ? 4 : 0, (it.c / maxSum) * barArea);
      var lbl = it.label.length > 30 ? it.label.slice(0, 29) + "…" : it.label;
      return (
        '<text class="res-svg-row-lbl" x="' + (padL - 8) + '" y="' + (y + 16) + '" text-anchor="end">' + esc(lbl) + "</text>" +
        '<rect class="res-svg-track-bg" x="' + padL + '" y="' + (y + 5) + '" width="' + barArea + '" height="14" rx="4"></rect>' +
        '<rect class="res-nat-bar-idle" x="' + padL + '" y="' + (y + 5) + '" width="' + wa.toFixed(1) + '" height="14" rx="3"><title>' + esc(it.label + " · Anuladas: " + it.a) + "</title></rect>" +
        '<rect class="res-bar-processes" x="' + (padL + wa).toFixed(1) + '" y="' + (y + 5) + '" width="' + wc.toFixed(1) + '" height="14" rx="3"><title>' + esc(it.label + " · Gab. alterado: " + it.c) + "</title></rect>" +
        '<text class="res-svg-val-lbl" x="' + (padL + barArea + 8) + '" y="' + (y + 16) + '" text-anchor="start">' + esc(it.a + "A / " + it.c + "G") + "</text>"
      );
    }).join("");
    return (
      '<div class="res-nat-chart-wrap" style="margin-bottom:14px">' +
      "  <div><strong>Volume de Questões Anuladas (A) &amp; Mudanças de Gabarito (G) nos Ciclos Auditados</strong></div>" +
      '  <div class="res-chart-legend">' +
      '    <span><i class="res-legend-swatch" style="background:var(--err);opacity:0.55"></i>Anuladas (A)</span>' +
      '    <span><i class="res-legend-swatch" style="background:var(--warn)"></i>Mudança de Gabarito (G)</span>' +
      "  </div>" +
      '  <svg class="res-annul-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Gráfico empilhado de anulações e mudanças de gabarito por prova">' +
      bars +
      "  </svg>" +
      "</div>"
    );
  }

  function renderAnnualCalendarVisual(calItems) {
    if (!Array.isArray(calItems) || !calItems.length) return "";
    var monthHints = [
      { re: /jan/i, s: 0 }, { re: /fev/i, s: 1 }, { re: /mar/i, s: 2 },
      { re: /abr/i, s: 3 }, { re: /mai/i, s: 4 }, { re: /jun/i, s: 5 },
      { re: /jul/i, s: 6 }, { re: /ago/i, s: 7 }, { re: /set/i, s: 8 },
      { re: /out/i, s: 9 }, { re: /nov/i, s: 10 }, { re: /dez/i, s: 11 }
    ];
    var months = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
    var rowsHtml = calItems.map(function (c, idx) {
      var p = String(c.period || "");
      var hits = [];
      for (var m = 0; m < monthHints.length; m++) {
        if (monthHints[m].re.test(p)) hits.push(monthHints[m].s);
      }
      var start = hits.length ? hits[0] : (idx * 2) % 12;
      var end = hits.length > 1 ? hits[hits.length - 1] : Math.min(11, start + 1);
      var leftPct = ((start / 12) * 100).toFixed(1);
      var widthPct = (Math.max(1, end - start + 1) / 12 * 100).toFixed(1);
      return (
        '<div class="res-cal-gantt-row">' +
        '  <div class="res-cal-gantt-label"><strong>' + esc(c.period) + '</strong><span class="small-txt muted">' + esc(c.event) + "</span></div>" +
        '  <div class="res-cal-gantt-track"><span class="res-cal-gantt-bar" style="left:' + leftPct + "%;width:" + widthPct + '%"></span></div>' +
        "</div>"
      );
    }).join("");
    return (
      '<div class="res-cal-gantt">' +
      '  <div class="res-cal-gantt-head"><div>Janela / Etapa</div><div class="res-cal-months">' + months.map(function (mn) { return "<span>" + mn + "</span>"; }).join("") + "</div></div>" +
      rowsHtml +
      "</div>"
    );
  }

  function renderEnareAdhesionChartSvg(states) {
    if (!Array.isArray(states) || !states.length) return "";
    var order = ["Nordeste", "Sudeste", "Norte", "Sul", "Centro-Oeste"];
    var map = {};
    var i;
    for (i = 0; i < states.length; i++) {
      var st = states[i];
      if (!st) continue;
      var rg = st.region || "Outra";
      if (!map[rg]) map[rg] = { region: rg, total: 0, mista: 0, parcial: 0, ufs: 0 };
      map[rg].ufs++;
      if (st.enareAdhesion === "Total/Majoritária") map[rg].total++;
      else if (st.enareAdhesion === "Mista") map[rg].mista++;
      else map[rg].parcial++;
    }
    var rows = [];
    for (i = 0; i < order.length; i++) {
      if (map[order[i]]) rows.push(map[order[i]]);
    }
    if (!rows.length) return "";
    var maxUfs = 9;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].ufs > maxUfs) maxUfs = rows[i].ufs;
    }

    var W = 680;
    var rowH = 34;
    var padL = 115;
    var padR = 70;
    var padT = 12;
    var H = padT + rows.length * rowH + 10;
    var barArea = W - padL - padR;

    var bars = rows.map(function (rw, idx) {
      var y = padT + idx * rowH;
      var wTot = (rw.total / maxUfs) * barArea;
      var wMis = (rw.mista / maxUfs) * barArea;
      var wPar = (rw.parcial / maxUfs) * barArea;
      var x0 = padL;
      return (
        '<text class="res-svg-row-lbl" x="' + (padL - 10) + '" y="' + (y + 19) + '" text-anchor="end">' + esc(rw.region) + "</text>" +
        '<rect class="res-enare-total" x="' + x0.toFixed(1) + '" y="' + (y + 7) + '" width="' + wTot.toFixed(1) + '" height="16" rx="3"><title>' + esc(rw.region) + " · Total/Majoritária: " + rw.total + " UFs</title></rect>" +
        '<rect class="res-enare-mista" x="' + (x0 + wTot).toFixed(1) + '" y="' + (y + 7) + '" width="' + wMis.toFixed(1) + '" height="16" rx="3"><title>' + esc(rw.region) + " · Mista: " + rw.mista + " UFs</title></rect>" +
        '<rect class="res-enare-parcial" x="' + (x0 + wTot + wMis).toFixed(1) + '" y="' + (y + 7) + '" width="' + wPar.toFixed(1) + '" height="16" rx="3"><title>' + esc(rw.region) + " · Parcial: " + rw.parcial + " UFs</title></rect>" +
        '<text class="res-svg-val-lbl" x="' + (x0 + wTot + wMis + wPar + 8).toFixed(1) + '" y="' + (y + 19) + '" text-anchor="start">' + esc(rw.ufs + " UFs") + "</text>"
      );
    }).join("");

    return (
      '<div class="res-nat-chart-wrap" style="margin-bottom:16px">' +
      "  <div><strong>Adesão ao ENARE / ENAMED por Região (26 Estados + DF)</strong></div>" +
      '  <div class="res-chart-legend">' +
      '    <span><i class="res-legend-swatch" style="background:var(--ok)"></i>Adesão Total / Majoritária</span>' +
      '    <span><i class="res-legend-swatch" style="background:var(--warn)"></i>Adesão Mista (ENARE + Estadual)</span>' +
      '    <span><i class="res-legend-swatch" style="background:var(--primary)"></i>Adesão Parcial (Editais Próprios Dominantes)</span>' +
      "  </div>" +
      '  <svg class="res-enare-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Gráfico de barras empilhadas mostrando a adesão das 27 UFs ao ENARE por região">' +
      bars +
      "  </svg>" +
      "</div>"
    );
  }

  /* ==================== SUB-SEÇÃO: TENDÊNCIAS POR ESPECIALIDADE EM TABELA ==================== */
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

    var flatRows = [];
    var groups = trends.groups.filter(function (g) {
      return trendFilter === "all" || g.id === trendFilter;
    });
    for (var gi = 0; gi < groups.length; gi++) {
      var g = groups[gi];
      var items = Array.isArray(g.items) ? g.items : [];
      for (var ii = 0; ii < items.length; ii++) {
        var it = items[ii];
        flatRows.push(
          "<tr>" +
          "  <td><strong>" + esc(it.specialty) + "</strong></td>" +
          '  <td><span class="res-trend-pill is-' + esc(g.id) + '">' + esc(g.badge) + "</span></td>" +
          '  <td class="small-txt"><strong>' + esc(it.concurrencyRange || "-") + "</strong></td>" +
          '  <td class="small-txt">' + esc(it.trendLabel || "-") + "</td>" +
          '  <td class="small-txt">' + esc(it.vacancyFill || "-") + "</td>" +
          '  <td class="small-txt muted">' + esc(it.reason || "") + "</td>" +
          "</tr>"
        );
      }
    }

    var chartHtml = !compact ? renderSpecialtyDemandChartSvg(trends) : "";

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
      (function () {
        var sf = global.StudyFormatters;
        if (!sf || typeof sf.buildStackedBarChartSvg !== "function" || !Array.isArray(trends.groups)) return "";
        var segs = trends.groups.map(function (g) {
          return {
            label: g.label || g.id,
            value: Array.isArray(g.items) ? g.items.length : 0,
            color: g.id === "rising" ? "var(--err)" : (g.id === "stable" ? "var(--primary)" : "var(--warn)")
          };
        });
        return '<div style="margin-bottom:12px">' + sf.buildStackedBarChartSvg({
          title: "Distribuição das Especialidades por Grupo de Demanda (2020–2026)",
          svgClass: "res-trends-mix-svg",
          ariaLabel: "Proporção de especialidades em alta, estáveis e em ociosidade",
          segments: segs,
          height: 20
        }) + "</div>";
      })() +
      chartHtml +
      '    <div class="table-wrap">' +
      '      <table class="data-table">' +
      "        <thead><tr><th>Especialidade Médica</th><th>Grupo de Demanda</th><th>Faixa Concorr. (c/v)</th><th>Tendência (2020–2026)</th><th>Ocupação de Vagas</th><th>Fatores Estruturais &amp; Raciocínio de Prova</th></tr></thead>" +
      "        <tbody>" + flatRows.join("") + "</tbody>" +
      "      </table>" +
      "    </div>" +
      "  </section>"
    );
  }

  /* ==================== TABELA MONITORAMENTO SEMANAL DE EDITAIS ==================== */
  function renderLiveEditaisMonitorPanel(obs) {
    var live = global.ROADMAP_RESIDENCY_LIVE_UPDATES || {};
    var portals = Array.isArray(live.portals) ? live.portals : [];
    var openCatalog = Array.isArray(live.openEditaisCatalog) ? live.openEditaisCatalog : [];
    var hasAny = portals.length > 0 || openCatalog.length > 0;
    if (!hasAny) return "";

    var rowsHtml = portals.map(function (rp) {
      var safeUrl = rp.url && /^https?:\/\//i.test(String(rp.url)) ? String(rp.url) : "";
      var noticesTxt = Array.isArray(rp.notices) && rp.notices.length ? rp.notices.join(" · ") : (rp.pageTitle || "Portal monitorado");
      var proc = findProcessById(obs, rp.processId);
      var jumpUf = proc && proc.uf ? proc.uf.split("/")[0] : (rp.uf === "Nacional" ? "DF" : rp.uf);
      return (
        "<tr>" +
        "  <td><strong>" + esc(rp.name || "") + "</strong></td>" +
        '  <td><span class="res-sphere-badge is-' + esc(rp.sphere || "federal") + '">' + esc(sphereLabel(rp.sphere || "federal")) + "</span></td>" +
        "  <td>" + esc(rp.uf || "Nacional") + "</td>" +
        '  <td class="small-txt"><code>' + esc(rp.httpStatus || "-") + "</code> " + esc(rp.portalStatus || "") + "</td>" +
        '  <td class="small-txt">' + esc(noticesTxt) + "</td>" +
        '  <td class="small-txt">' + esc(rp.lastCheckedDate || live.lastCheckedDate || "-") + "</td>" +
        '  <td class="small-txt">' +
        (safeUrl ? '<a class="res-obs-src-link" href="' + esc(safeUrl) + '" target="_blank" rel="noopener noreferrer">Edital/Portal ↗</a> ' : "") +
        (rp.processId ? '<button type="button" class="btn btn-ghost btn-sm" data-folder-proc="' + esc(rp.processId) + '" data-folder-uf="' + esc(jumpUf) + '" data-live-open-map="1">Mapa</button>' : "") +
        "  </td>" +
        "</tr>"
      );
    }).join("");

    var openRowsHtml = openCatalog.slice(0, 12).map(function (oe) {
      var safeUrl = oe.url && /^https?:\/\//i.test(String(oe.url)) ? String(oe.url) : "";
      return (
        "<tr>" +
        "  <td><strong>" + esc(oe.institution || "") + "</strong></td>" +
        "  <td>" + esc(oe.uf || "Nacional") + "</td>" +
        '  <td><span class="badge badge-ok">' + esc(oe.cycle || "2026/2027") + "</span></td>" +
        '  <td class="small-txt">' + esc(oe.headline || "") + "</td>" +
        '  <td class="small-txt">' + esc(oe.detectedAt || live.lastCheckedDate || "-") + "</td>" +
        '  <td class="small-txt">' + (safeUrl ? '<a class="res-obs-src-link" href="' + esc(safeUrl) + '" target="_blank" rel="noopener noreferrer">Abrir ↗</a>' : "-") + "</td>" +
        "</tr>"
      );
    }).join("");

    return (
      '  <section class="panel" id="obs-live-editais">' +
      '    <div class="panel-header">' +
      "      <div>" +
      '        <span class="hero-kicker">ATUALIZAÇÃO SEMANAL AUTOMÁTICA · PORTAIS OFICIAIS DE RESIDÊNCIA MÉDICA</span>' +
      "        <h3>Radar Semanal de Editais &amp; Bancas Oficiais (" + esc(portals.length) + " portais · " + esc(live.lastCheckedDate || "-") + ")</h3>" +
      '        <div class="res-obs-lead">' + formatObsTextHtml("A automação semanal monitora os portais oficiais (ENARE/EBSERH, CNRM/MEC, FUVEST, VUNESP, AREMG, AMRIGS, AMP, SURCE, IAUPE, COREMEs e SMS-SP), atualizando editais detectados e alimentando automaticamente os gráficos quando novos ciclos abrem.", "res-prose-p") + "</div>" +
      "      </div>" +
      '      <div><button type="button" class="btn btn-ghost btn-sm" id="obs-open-atualizacoes">Ver Aba Atualizações →</button></div>' +
      "    </div>" +
      (function () {
        var sf = global.StudyFormatters;
        if (!sf || typeof sf.buildDonutChartSvg !== "function" || !portals.length) return "";
        var pOk = 0, pErr = 0;
        var spCounts = {};
        for (var pi = 0; pi < portals.length; pi++) {
          var pItem = portals[pi];
          if (!pItem) continue;
          if (Number(pItem.httpStatus) >= 200 && Number(pItem.httpStatus) < 400) pOk++;
          else pErr++;
          var sk = sphereLabel(pItem.sphere || "federal");
          spCounts[sk] = (spCounts[sk] || 0) + 1;
        }
        return '<div class="res-chart-grid-2" style="margin-bottom:14px">' +
          sf.buildDonutChartSvg({
            title: "Disponibilidade HTTP dos Portais Oficiais",
            svgClass: "res-live-portals-svg",
            ariaLabel: "Disponibilidade dos portais oficiais de residência",
            segments: [
              { label: "Respondendo (2xx/3xx)", value: pOk, color: "var(--ok)" },
              { label: "Alerta / Bloqueio / Outro", value: pErr, color: "var(--warn)" }
            ],
            centerLabel: String(portals.length),
            centerSub: "portais"
          }) +
          sf.buildHorizontalBarChartSvg({
            title: "Portais Monitorados por Esfera",
            svgClass: "res-live-sphere-svg",
            ariaLabel: "Portais oficiais agrupados por esfera",
            items: Object.keys(spCounts).map(function (k) {
              return { label: k, value: spCounts[k], valueLabel: String(spCounts[k]), color: "var(--primary)" };
            }).sort(function (a, b) { return b.value - a.value; }),
            labelWidth: 132,
            valueWidth: 42,
            heightPerRow: 24
          }) +
        "</div>";
      })() +
      (openRowsHtml
        ? '<div class="didactic-sec-title" style="margin-bottom:8px">Editais Acompanhados &amp; Destaques Recentes (2026/2027)</div>' +
          '<div class="table-wrap" style="margin-bottom:18px"><table class="data-table"><thead><tr><th>Instituição</th><th>UF</th><th>Ciclo</th><th>Edital / Chamada / Aviso Oficial</th><th>Verificado em</th><th>Fonte</th></tr></thead><tbody>' + openRowsHtml + "</tbody></table></div>"
        : "") +
      (rowsHtml
        ? '<div class="didactic-sec-title" style="margin-bottom:8px">Status Individual dos ' + portals.length + " Portais Oficiais Verificados</div>" +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>Portal Oficial</th><th>Esfera</th><th>UF</th><th>Verificação</th><th>Publicações &amp; Avisos Extraídos</th><th>Data</th><th>Acesso</th></tr></thead><tbody>' + rowsHtml + "</tbody></table></div>"
        : "") +
      "  </section>"
    );
  }

  /* ==================== SUB-ABA 1: PANORAMA GERAL ==================== */
  function renderPanoramaTab(obs) {
    var nat = Array.isArray(obs.nationalSeries) ? obs.nationalSeries : [];
    var regs = Array.isArray(obs.regionalDistribution) ? obs.regionalDistribution : [];
    var procs = Array.isArray(obs.processes) ? obs.processes : [];
    var cats = Array.isArray(obs.categories) ? obs.categories : [];
    var mapData = obs.brazilMap || {};
    var pins = Array.isArray(mapData.pins) ? mapData.pins : [];

    var natRows = nat.map(function (row) {
      var occStr = row.occupancyPct !== null && row.occupancyPct !== undefined ? (Number(row.occupancyPct).toFixed(1).replace(".", ",") + "%") : "N/D";
      var idleStr = row.idlePct !== null && row.idlePct !== undefined ? (Number(row.idlePct).toFixed(1).replace(".", ",") + "%") : "N/D";
      var barW = row.occupancyPct !== null && row.occupancyPct !== undefined ? Math.max(0, Math.min(100, Number(row.occupancyPct))) : 0;
      var authPrefix = Number(row.year) >= 2025 ? "~" : "";
      return (
        "<tr>" +
        "  <td><strong>" + esc(row.year) + "</strong></td>" +
        '  <td><span class="small-txt">' + esc(row.scope) + "</span></td>" +
        "  <td>" + esc(authPrefix + formatInt(row.authorized)) + "</td>" +
        "  <td>" + (row.occupied !== null && row.occupied !== undefined ? esc(formatInt(row.occupied)) : '<span class="muted">Em curso (ENAMED)</span>') + "</td>" +
        "  <td>" + (row.idle !== null && row.idle !== undefined ? esc(formatInt(row.idle)) : '<span class="muted">Pós-chamadas</span>') + "</td>" +
        "  <td>" +
        (barW > 0
          ? '<div class="res-obs-occ-cell"><span>' + esc(occStr) + '</span><span class="muted small-txt">(' + esc(idleStr) + " ociosa)</span></div>" +
            '<div class="res-obs-bar-track"><div class="res-obs-bar-fill" style="width:' + barW + '%"></div></div>'
          : '<span class="muted small-txt">Série R1 anual em consolidação CNRM</span>') +
        "  </td>" +
        '  <td class="small-txt">' + esc(row.note) + "</td>" +
        "</tr>"
      );
    }).join("");

    // Tabela de síntese por categoria e esfera
    var catSummaryRows = cats.filter(function (c) { return c && c.id !== "all"; }).map(function (c) {
      var list = procs.filter(function (p) { return p && p.category === c.id; });
      if (!list.length) return "";
      var peak = -1;
      var peakName = "-";
      var boardFreq = {};
      var domSph = inferProcessSphere(list[0]);
      for (var i = 0; i < list.length; i++) {
        var pr = list[i];
        var sc = parseConcurrencyScore(pr.concorrenciaRecente);
        if (sc > peak) {
          peak = sc;
          peakName = (pr.shortName || pr.name) + " (" + pr.concorrenciaRecente + ")";
        }
        var bk = String(pr.bancaAtual || "").split("/")[0].trim();
        if (bk) boardFreq[bk] = (boardFreq[bk] || 0) + 1;
      }
      var topBoards = Object.keys(boardFreq).sort(function (a, b) { return boardFreq[b] - boardFreq[a]; }).slice(0, 3).join(", ");
      var pctTot = procs.length ? ((list.length / procs.length) * 100).toFixed(1).replace(".", ",") : "0";
      return (
        "<tr>" +
        "  <td><strong>" + esc(c.label) + "</strong></td>" +
        '  <td><span class="res-sphere-badge is-' + esc(domSph) + '">' + esc(sphereLabel(domSph)) + "</span></td>" +
        "  <td><strong>" + list.length + "</strong></td>" +
        "  <td>" + esc(pctTot + "%") + "</td>" +
        '  <td class="small-txt">' + esc(peakName) + "</td>" +
        '  <td class="small-txt muted">' + esc(topBoards || "Comissões próprias / ENARE") + "</td>" +
        '  <td><button type="button" class="btn btn-ghost btn-sm" data-pan-cat-jump="' + esc(c.id) + '">Filtrar →</button></td>' +
        "</tr>"
      );
    }).join("");

    var filteredComp = filterProcesses(procs);
    var catOptions = cats.map(function (c) {
      return '<option value="' + esc(c.id) + '" ' + (selectedCategory === c.id ? "selected" : "") + ">" + esc(c.label) + "</option>";
    }).join("");
    var regOptions = ["all", "Nacional", "Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"].map(function (rg) {
      return '<option value="' + esc(rg) + '" ' + (selectedRegion === rg ? "selected" : "") + ">" + esc(rg === "all" ? "Todas as Regiões" : rg) + "</option>";
    }).join("");

    var compRows = filteredComp.map(function (p) {
      var sph = inferProcessSphere(p);
      return (
        "<tr>" +
        '  <td><strong>' + esc(p.shortName || p.name) + '</strong><div class="small-txt muted">' + esc(categoryLabel(cats, p.category)) + " • " + esc(p.uf) + " (" + esc(p.region) + ')</div></td>' +
        '  <td><span class="res-sphere-badge is-' + esc(sph) + '">' + esc(sphereLabel(sph)) + "</span></td>" +
        '  <td class="small-txt">' + esc(p.bancaAtual) + "</td>" +
        '  <td class="small-txt">' + esc(p.vagasRecentes) + "</td>" +
        '  <td class="small-txt">' + esc(p.inscritosRecentes) + "</td>" +
        '  <td class="small-txt"><strong>' + esc(p.concorrenciaRecente) + "</strong></td>" +
        '  <td class="small-txt">' + esc(p.ocupacaoResumo) + "</td>" +
        '  <td class="small-txt muted">' + esc(p.fontes) + "</td>" +
        '  <td><button type="button" class="btn btn-ghost btn-sm" data-obs-jump-proc="' + esc(p.id) + '">2020–2026 →</button></td>' +
        "</tr>"
      );
    }).join("");

    // Contagem de locais mapeados por região para Tabela Regional
    var statesArr = Array.isArray(mapData.states) ? mapData.states : [];
    var regByUf = {};
    var si;
    for (si = 0; si < statesArr.length; si++) {
      if (statesArr[si]) regByUf[statesArr[si].uf] = statesArr[si].region;
    }
    var pinRegCounts = {};
    for (si = 0; si < pins.length; si++) {
      var prg = regByUf[pins[si].uf] || "Outro";
      pinRegCounts[prg] = (pinRegCounts[prg] || 0) + 1;
    }

    var regRows = regs.map(function (rg) {
      return (
        "<tr>" +
        "  <td><strong>" + esc(rg.region) + "</strong></td>" +
        "  <td><strong>" + esc(String(rg.specialistsSharePct).replace(".", ",") + "%") + "</strong></td>" +
        "  <td>" + esc(rg.densityPerThousand) + "</td>" +
        "  <td><strong>" + esc(pinRegCounts[rg.region] || 0) + " locais</strong></td>" +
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
      '        <div class="res-obs-lead">' + formatObsTextHtml("Acompanhamento das vagas autorizadas na porta de entrada (R1, 2020–2024) e do estoque total multi-anual credenciado pela CNRM/MEC (2025–2026), atualizado automaticamente conforme novos dados oficiais entram no observatório.", "res-prose-p") + "</div>" +
      "      </div>" +
      "    </div>" +
      renderNationalOccupancyChartSvg(nat) +
      '    <div class="table-wrap" style="margin-top:16px">' +
      '      <table class="data-table">' +
      "        <thead><tr><th>Ano</th><th>Recorte Oficial</th><th>Autorizadas</th><th>Ocupadas</th><th>Ociosas</th><th>Taxa de Ocupação</th><th>Marco do Ciclo</th></tr></thead>" +
      "        <tbody>" + natRows + "</tbody>" +
      "      </table>" +
      "    </div>" +
      "  </section>" +
      '  <section class="panel">' +
      '    <div class="panel-header">' +
      "      <div>" +
      '        <span class="hero-kicker">ESTRUTURA DO SISTEMA DE RESIDÊNCIA MÉDICA NO BRASIL</span>' +
      "        <h3>Radiografia Visual &amp; Tabular por Categoria, Esfera e Região (" + procs.length + " certames)</h3>" +
      "      </div>" +
      "    </div>" +
      '    <div class="res-chart-grid-2">' +
      renderCategorySphereChartSvg(procs, cats) +
      renderRegionalComparisonChartSvg(regs, procs, mapData) +
      "    </div>" +
      '    <div class="table-wrap" style="margin-top:16px">' +
      '      <table class="data-table">' +
      "        <thead><tr><th>Categoria de Processo Seletivo</th><th>Esfera Predominante</th><th>Certames</th><th>% da Base</th><th>Maior Disputa Registrada</th><th>Principais Bancas / Portais</th><th>Filtro</th></tr></thead>" +
      "        <tbody>" + catSummaryRows + "</tbody>" +
      "      </table>" +
      "    </div>" +
      "  </section>" +
      renderLiveEditaisMonitorPanel(obs) +
      '  <section class="panel">' +
      '    <div class="panel-header">' +
      "      <div>" +
      '        <span class="hero-kicker">MAPA GERAL DE PROCESSOS SELETIVOS NO BRASIL · FONTES OFICIAIS</span>' +
      "        <h3>Tabela Comparativa Consolidada (" + filteredComp.length + " de " + procs.length + " processos)</h3>" +
      '        <div class="res-obs-lead">' + formatObsTextHtml("Varredura tabular completa reunindo processos nacionais, estaduais unificados, universidades públicas, hospitais privados/filantrópicos, municipais (SMS), associações médicas, Forças Armadas e Sociedades/AMB.", "res-prose-p") + "</div>" +
      "      </div>" +
      '      <div class="filter-row">' +
      '        <select class="input" id="obs-pan-cat" aria-label="Filtrar categoria na tabela">' + catOptions + "</select>" +
      '        <select class="input" id="obs-pan-reg" aria-label="Filtrar região na tabela">' + regOptions + "</select>" +
      '        <select class="input" id="obs-pan-sort" aria-label="Ordenar tabela">' +
      '          <option value="default" ' + (sortMode === "default" ? "selected" : "") + ">Ordem Curatorial</option>" +
      '          <option value="vagas" ' + (sortMode === "vagas" ? "selected" : "") + ">Maior Oferta de Vagas</option>" +
      '          <option value="name" ' + (sortMode === "name" ? "selected" : "") + ">Ordem Alfabética</option>" +
      "        </select>" +
      "      </div>" +
      "    </div>" +
      (function () {
        var sf = global.StudyFormatters;
        if (!sf || typeof sf.buildHorizontalBarChartSvg !== "function" || !filteredComp.length) return "";
        var withVagas = filteredComp.map(function (pr) {
          var vNum = typeof parseLatestVagas === "function" ? parseLatestVagas(pr) : 0;
          return { label: pr.shortName || pr.name, value: vNum || 0, valueLabel: vNum > 0 ? formatInt(vNum) + " vag." : "N/D", color: "var(--primary)" };
        }).filter(function (x) { return x.value > 0; }).sort(function (a, b) { return b.value - a.value; }).slice(0, 10);
        if (!withVagas.length) return "";
        return '<div style="margin-bottom:14px">' + sf.buildHorizontalBarChartSvg({
          title: "Top 10 Processos Seletivos por Oferta de Vagas (Filtro Atual)",
          svgClass: "res-top-procs-vagas-svg",
          ariaLabel: "Top 10 processos seletivos por número de vagas",
          items: withVagas,
          labelWidth: 185,
          valueWidth: 82,
          heightPerRow: 24
        }) + "</div>";
      })() +
      '    <div class="table-wrap">' +
      '      <table class="data-table">' +
      "        <thead><tr><th>Processo / Instituição</th><th>Esfera</th><th>Banca Atual</th><th>Vagas (Ciclo Recente)</th><th>Inscritos / Inscrições</th><th>Concorrência</th><th>Evolução &amp; Ocupação</th><th>Fontes Oficiais</th><th>Série 2020–2026</th></tr></thead>" +
      "        <tbody>" + compRows + "</tbody>" +
      "      </table>" +
      "    </div>" +
      "  </section>" +
      '  <section class="panel">' +
      '    <div class="panel-header">' +
      "      <div>" +
      '        <span class="hero-kicker">DISTRIBUIÇÃO REGIONAL (DEMOGRAFIA MÉDICA &amp; CNRM)</span>' +
      "        <h3>Tabela Regional: Especialistas, Densidade Médica, Locais Mapeados e Ocupação</h3>" +
      "      </div>" +
      "    </div>" +
      '    <div class="table-wrap">' +
      '      <table class="data-table">' +
      "        <thead><tr><th>Região</th><th>% Especialistas BR</th><th>Densidade Médica</th><th>Locais Mapeados</th><th>Principais Portas de Entrada</th><th>Dinâmica de Ocupação e Ociosidade</th></tr></thead>" +
      "        <tbody>" + regRows + "</tbody>" +
      "      </table>" +
      "    </div>" +
      "  </section>" +
      renderSpecialtyTrendsSection(obs, false) +
      "</div>"
    );
  }

  /* ==================== SUB-ABA 4: PROCESSOS & EDITAIS (TABELA MESTRA + SÉRIES) ==================== */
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

    var masterRowsHtml = filtered.length === 0
      ? '<tr><td colspan="10" class="muted" style="text-align:center;padding:20px">Nenhum processo encontrado para os filtros selecionados.</td></tr>'
      : filtered.map(function (p) {
          var sph = inferProcessSphere(p);
          var rdRow = resolveOfficialRadarData(obs, p);
          return (
            "<tr>" +
            '  <td><strong>' + esc(p.shortName || p.name) + '</strong><div class="small-txt muted">' + esc(p.name) + '</div><div style="margin-top:4px;display:flex;flex-wrap:wrap;gap:4px"><span class="res-radar-status-pill is-sm ' + radarStatusClass(rdRow.radarStatus) + '">' + esc(rdRow.radarStatusLabel) + "</span></div></td>" +
            '  <td><span class="res-sphere-badge is-' + esc(sph) + '">' + esc(categoryLabel(cats, p.category)) + "</span></td>" +
            '  <td class="small-txt"><strong>' + esc(p.uf) + "</strong><div class=\"muted\">" + esc(p.region) + "</div></td>" +
            '  <td class="small-txt">' + (p.statusPRM ? '<span class="res-prm-badge">' + esc(p.statusPRM) + "</span>" : '<span class="muted">PRM Ativo</span>') + "</td>" +
            '  <td class="small-txt"><strong>' + esc(p.bancaAtual) + '</strong><div class="muted">' + esc(p.bancasHistorico || "") + "</div></td>" +
            '  <td class="small-txt">' + esc(p.modeloProva || "-") + "</td>" +
            '  <td class="small-txt">' + esc(p.segundaFase || "-") + "</td>" +
            '  <td class="small-txt">' + esc(p.vagasRecentes) + ' · <strong>' + esc(p.concorrenciaRecente) + "</strong></td>" +
            '  <td class="small-txt" style="white-space:nowrap">' +
            '    <a class="btn btn-ghost btn-sm" href="' + esc(rdRow.officialPortal) + '" target="_blank" rel="noopener noreferrer">🏛 Oficial</a> ' +
            '    <a class="btn btn-ghost btn-sm" href="' + esc(rdRow.waybackSnapshotUrl || rdRow.waybackTimelineUrl) + '" target="_blank" rel="noopener noreferrer">🕰</a>' +
            "  </td>" +
            '  <td style="white-space:nowrap">' +
            '    <button type="button" class="btn btn-primary btn-sm" data-open-proc-radar="' + esc(p.id) + '" data-open-proc-uf="' + esc(String(p.uf || "BR").split("/")[0].split(" ")[0]) + '">Guia &amp; Radar →</button> ' +
            '    <button type="button" class="btn btn-ghost btn-sm" data-obs-jump-proc="' + esc(p.id) + '">Série ↓</button>' +
            "  </td>" +
            "</tr>"
          );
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

    var instCatalog = Array.isArray(obs.institutionsCatalog) ? obs.institutionsCatalog : [];
    var iq = normalizeText(instCatalogQuery.trim());
    var filteredInsts = instCatalog.filter(function (inst) {
      if (!inst) return false;
      if (instCatalogSphereFilter !== "all" && inst.sphere !== instCatalogSphereFilter) return false;
      if (instCatalogUfFilter !== "all" && inst.uf !== instCatalogUfFilter) return false;
      if (!iq) return true;
      var hay = normalizeText(
        (inst.name || "") + " " +
        (inst.city || "") + " " +
        (inst.uf || "") + " " +
        (inst.region || "") + " " +
        (inst.sphereLabel || "") + " " +
        (inst.enareStatus || "") + " " +
        (inst.generalCompetitionSummary || "")
      );
      return hay.indexOf(iq) !== -1;
    });

    var instUfSet = {};
    for (var iu = 0; iu < instCatalog.length; iu++) {
      if (instCatalog[iu] && instCatalog[iu].uf) instUfSet[instCatalog[iu].uf] = true;
    }
    var instUfOptions = ['<option value="all">Todas as 27 UFs + BR</option>'].concat(
      Object.keys(instUfSet).sort().map(function (ufc) {
        return '<option value="' + esc(ufc) + '" ' + (instCatalogUfFilter === ufc ? "selected" : "") + ">" + esc(ufc) + "</option>";
      })
    ).join("");

    var instSphereOptions = [
      { id: "all", label: "Todas as Esferas" },
      { id: "federal", label: "Pública Federal" },
      { id: "estadual", label: "Pública Estadual / DF" },
      { id: "municipal", label: "Pública Municipal" },
      { id: "privado", label: "Privada / Filantrópica" },
      { id: "forcas_armadas", label: "Forças Armadas" },
      { id: "sociedade_amb", label: "Sociedades Médicas / AMB" }
    ].map(function (sp) {
      return '<option value="' + esc(sp.id) + '" ' + (instCatalogSphereFilter === sp.id ? "selected" : "") + ">" + esc(sp.label) + "</option>";
    }).join("");

    var instRowsHtml = filteredInsts.length === 0
      ? '<tr><td colspan="6" class="muted" style="text-align:center;padding:18px">Nenhuma instituição encontrada para os filtros selecionados.</td></tr>'
      : filteredInsts.slice(0, 120).map(function (inst) {
          var sphCls = inst.sphere === "forcas_armadas" ? "federal" : (inst.sphere === "sociedade_amb" ? "estadual" : inst.sphere);
          return (
            "<tr>" +
            '  <td><strong>' + esc(inst.name) + '</strong><div class="small-txt muted">' + esc(inst.region) + "</div></td>" +
            '  <td class="small-txt"><strong>' + esc(inst.city) + " / " + esc(inst.uf) + "</strong></td>" +
            '  <td><span class="res-sphere-badge is-' + esc(sphCls) + '">' + esc(inst.sphereLabel) + "</span></td>" +
            '  <td class="small-txt">' + esc(inst.enareStatus) + "</td>" +
            '  <td class="small-txt">' + esc(inst.generalCompetitionSummary) + "</td>" +
            '  <td><button type="button" class="btn btn-primary btn-sm" data-open-inst="' + esc(inst.id) + '">Abrir Dossiê →</button></td>' +
            "</tr>"
          );
        }).join("");

    return (
      '<div class="res-obs-stack">' +
      '  <section class="panel">' +
      '    <div class="panel-header">' +
      "      <div>" +
      '        <span class="hero-kicker">CATÁLOGO NACIONAL INTEGRAL · 27 UFs + FORÇAS ARMADAS + SOCIEDADES/AMB (' + filteredInsts.length + " DE " + instCatalog.length + ")</span>" +
      "        <h3>Instituições Públicas, Privadas/Filantrópicas, Militares &amp; Sociedades</h3>" +
      '        <p class="muted small-txt">Selecione qualquer instituição para abrir na Subpasta o perfil histórico, notícias/qualidade do serviço, tabelas de candidato/vaga por área (ou N/D oficial), ocupação/abandono e análise da banca.</p>' +
      "      </div>" +
      "    </div>" +
      '    <div class="filter-grid">' +
      "      <div>" +
      '        <label class="field-lbl" for="obs-inst-search">Buscar instituição, município ou UF</label>' +
      '        <input type="search" class="input" id="obs-inst-search" placeholder="Ex: UFBA, FUNDHACRE, FAMENE, UNIFACISA, Marinha, SBC, HCPA..." value="' + esc(instCatalogQuery) + '" />' +
      "      </div>" +
      "      <div>" +
      '        <label class="field-lbl" for="obs-inst-sphere">Esfera / Natureza</label>' +
      '        <select class="input" id="obs-inst-sphere">' + instSphereOptions + "</select>" +
      "      </div>" +
      "      <div>" +
      '        <label class="field-lbl" for="obs-inst-uf">Estado (UF)</label>' +
      '        <select class="input" id="obs-inst-uf">' + instUfOptions + "</select>" +
      "      </div>" +
      "    </div>" +
      '    <div class="table-wrap" style="margin-top:14px">' +
      '      <table class="data-table">' +
      "        <thead><tr><th>Instituição</th><th>Cidade / UF</th><th>Esfera</th><th>Regime / ENARE</th><th>Concorrência Geral</th><th>Dossiê Completo</th></tr></thead>" +
      "        <tbody>" + instRowsHtml + "</tbody>" +
      "      </table>" +
      (filteredInsts.length > 120 ? '<div class="small-txt muted" style="padding:10px 4px">Mostrando as 120 primeiras instituições de ' + filteredInsts.length + ". Use os filtros de UF, Esfera ou busca acima para refinar.</div>" : "") +
      "    </div>" +
      "  </section>" +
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
      '  <section class="panel">' +
      '    <div class="panel-header">' +
      "      <div>" +
      '        <span class="hero-kicker">VARREDURA INTEGRAL DE TODOS OS PROCESSOS CITADOS (' + filtered.length + " DE " + procs.length + ")</span>" +
      "        <h3>Tabela Mestra Completa — Bancas, Etapas, Vagas, Concorrência &amp; Fontes Oficiais</h3>" +
      "      </div>" +
      "    </div>" +
      '    <div class="table-wrap">' +
      '      <table class="data-table">' +
      "        <thead><tr><th>Processo Seletivo</th><th>Categoria</th><th>UF / Região</th><th>Status PRM</th><th>Banca Atual &amp; Histórico</th><th>Modelo 1ª Fase</th><th>2ª Fase / Currículo</th><th>Vagas &amp; Concorr.</th><th>Fontes Oficiais</th><th>Detalhes</th></tr></thead>" +
      "        <tbody>" + masterRowsHtml + "</tbody>" +
      "      </table>" +
      "    </div>" +
      "  </section>" +
      '  <div class="res-obs-proc-list">' + cardsHtml + "</div>" +
      "</div>"
    );
  }

  /* ==================== SUB-ABA 2: MAPA INTERATIVO & SUBPASTA ==================== */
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
      '  <svg class="res-evo-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Gráfico de evolução da concorrência de ' + esc(procName || "edital") + '">' +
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
    var allInsts = Array.isArray(obs && obs.institutionsCatalog) ? obs.institutionsCatalog : [];

    var statePins = allPins.filter(function (pn) {
      return pn && pn.uf === folderStateUf;
    });
    var selectedPin = findPinById(mapData, folderPinId);
    if (!selectedPin || selectedPin.uf !== folderStateUf) {
      selectedPin = statePins[0] || null;
    }

    var focusedInst = findInstitutionById(obs, focusedInstitutionId);
    if (focusedInst && focusedInst.uf !== folderStateUf) {
      focusedInst = null;
    }

    var focusedProc = (focusedInst && findProcessById(obs, focusedInst.linkedProcessId))
      || (folderProcessId ? findProcessById(obs, folderProcessId) : (selectedPin ? findProcessById(obs, selectedPin.processId) : allProcs[0]));
    if (!focusedProc && allProcs.length) focusedProc = allProcs[0];

    var dossier = resolveInstitutionDossier(obs, selectedPin, focusedProc, focusedInst ? focusedInst.id : focusedInstitutionId, folderStateUf);
    var activeInst = dossier.inst;
    var activeSphereRaw = (activeInst && activeInst.sphere) || (selectedPin && selectedPin.sphere) || inferProcessSphere(focusedProc);
    var focusedSphere = activeSphereRaw === "forcas_armadas" ? "federal" : (activeSphereRaw === "sociedade_amb" ? "estadual" : activeSphereRaw);

    var stateInfo = null;
    var i;
    for (i = 0; i < states27.length; i++) {
      if (states27[i] && states27[i].uf === folderStateUf) {
        stateInfo = states27[i];
        break;
      }
    }
    if (!stateInfo && folderStateUf === "BR") {
      stateInfo = {
        uf: "BR",
        state: "Nacional — Forças Armadas & Sociedades/AMB",
        region: "Brasil",
        enareAdhesion: "Editais Nacionais / Titulação AMB",
        editalChanges2020_2026: "Inclui Exército, Marinha, Aeronáutica, Hospital das Forças Armadas e Provas de Título / Regulação CNRM-MEC."
      };
    }

    var stateInsts = allInsts.filter(function (it) {
      return it && it.uf === folderStateUf;
    });

    var activeInstSet = {};
    if (activeInst && activeInst.id) activeInstSet[activeInst.id] = true;
    for (i = 0; i < selectedInstIds.length; i++) activeInstSet[selectedInstIds[i]] = true;
    var selectedInstCount = 0;
    for (i = 0; i < stateInsts.length; i++) {
      if (stateInsts[i] && activeInstSet[stateInsts[i].id]) selectedInstCount++;
    }
    var visibleStateInsts = (hideOtherInsts && selectedInstCount > 0)
      ? stateInsts.filter(function (it) { return it && activeInstSet[it.id]; })
      : stateInsts;

    var instChipsHtml = visibleStateInsts.map(function (it) {
      var isAct = activeInst && it.id === activeInst.id;
      var isPinned = !!activeInstSet[it.id];
      var dotCls = it.sphere === "forcas_armadas" ? "federal" : (it.sphere === "sociedade_amb" ? "estadual" : it.sphere);
      return (
        '<span class="res-chip-multi-wrap">' +
        '  <button type="button" class="filter-chip ' + (isAct ? "is-active" : "") + '" data-folder-inst="' + esc(it.id) + '">' +
        '    <span class="res-sphere-dot is-' + esc(dotCls) + '"></span>' +
        "    <span>" + esc(it.name) + "</span>" +
        "  </button>" +
        '  <button type="button" class="res-chip-pin-btn' + (isPinned ? " is-pinned" : "") + '" data-pin-inst="' + esc(it.id) + '" title="' + (isPinned ? "Remover da seleção múltipla" : "Manter visível na seleção múltipla") + '" aria-label="Selecionar ' + esc(it.name) + '">' + (isPinned ? "✓" : "+") + "</button>" +
        "</span>"
      );
    }).join("");

    var activePinSet = {};
    if (selectedPin && selectedPin.id) activePinSet[selectedPin.id] = true;
    for (i = 0; i < selectedPinIds.length; i++) activePinSet[selectedPinIds[i]] = true;
    var selectedPinCount = 0;
    for (i = 0; i < statePins.length; i++) {
      if (statePins[i] && activePinSet[statePins[i].id]) selectedPinCount++;
    }
    var visibleStatePins = (hideOtherPins && selectedPinCount > 0)
      ? statePins.filter(function (pn) { return pn && activePinSet[pn.id]; })
      : statePins;

    var pinChipsHtml = visibleStatePins.map(function (pn) {
      var isAct = selectedPin && pn.id === selectedPin.id;
      var isPinned = !!activePinSet[pn.id];
      return (
        '<span class="res-chip-multi-wrap">' +
        '  <button type="button" class="filter-chip ' + (isAct ? "is-active" : "") + '" data-folder-pin="' + esc(pn.id) + '">' +
        '    <span class="res-sphere-dot is-' + esc(pn.sphere) + '"></span>' +
        "    <span>" + esc(pn.shortLabel) + " (" + esc(pn.city) + ")</span>" +
        "  </button>" +
        '  <button type="button" class="res-chip-pin-btn' + (isPinned ? " is-pinned" : "") + '" data-pin-map-edital="' + esc(pn.id) + '" title="' + (isPinned ? "Remover edital da seleção" : "Manter edital visível na seleção") + '" aria-label="Selecionar ' + esc(pn.shortLabel) + '">' + (isPinned ? "✓" : "+") + "</button>" +
        "</span>"
      );
    }).join("");

    var tl = focusedProc && Array.isArray(focusedProc.timeline2020_2026) ? focusedProc.timeline2020_2026 : [];
    var evoChartHtml = renderProcessEvolutionChartSvg(tl, focusedSphere, focusedProc ? (focusedProc.shortName || focusedProc.name) : "Edital");

    // 7 Tabelas Estruturadas do Dossiê Institucional & Processo Seletivo
    var prof = dossier.profile || {};
    var hasQualityAlert = String(prof.serviceQualityNews || "").indexOf("ALERTA") !== -1 ||
      String(prof.serviceQualityNews || "").indexOf("superlot") !== -1 ||
      String(prof.serviceQualityNews || "").indexOf("greve") !== -1 ||
      String(prof.serviceQualityNews || "").indexOf("déficit") !== -1 ||
      String(prof.serviceQualityNews || "").indexOf("insumos") !== -1;

    var newsHtml = formatDossierParagraphsHtml(prof.serviceQualityNews || "-");
    var dossierProfileTableHtml =
      '<div class="res-dossier-section' + (collapsedObsSections["obs-dos-s1"] ? " is-collapsed" : "") + '" id="obs-dos-s1">' +
      renderObsTopicHead("obs-dos-s1", "1. Perfil da Instituição, Produção Científica &amp; Alerta de Qualidade (Notícias)", "div") +
      '  <div class="res-dossier-body">' +
      '    <div class="table-wrap">' +
      '      <table class="data-table">' +
      "        <thead><tr><th>Dimensão Institucional</th><th>Registro Compilado</th></tr></thead>" +
      "        <tbody>" +
      "          <tr><td><strong>Instituição / Unidade</strong></td><td class=\"small-txt\"><strong>" + esc((activeInst && activeInst.name) || (focusedProc && focusedProc.name) || "-") + "</strong>" + (activeInst ? " — " + esc(activeInst.city + "/" + activeInst.uf + " (" + activeInst.sphereLabel + ")") : "") + "</td></tr>" +
      "          <tr><td><strong>História Breve</strong></td><td class=\"small-txt\">" + esc(prof.history || "-") + "</td></tr>" +
      "          <tr><td><strong>Curiosidades &amp; Marcos</strong></td><td class=\"small-txt\">" + esc(prof.curiosities || "-") + "</td></tr>" +
      "          <tr><td><strong>Produção Científica &amp; Linhas de Pesquisa</strong></td><td class=\"small-txt\">" + esc(prof.scientificProduction || "-") + "</td></tr>" +
      "          <tr><td><strong>Contato Oficial / COREME</strong></td><td class=\"small-txt\">" + esc(prof.contact || "-") + "</td></tr>" +
      "          <tr><td><strong>Destaques Relevantes</strong></td><td class=\"small-txt\">" + esc(prof.highlights || "-") + "</td></tr>" +
      "        </tbody>" +
      "      </table>" +
      "    </div>" +
      '    <div class="' + (hasQualityAlert ? "res-quality-alert" : "res-dossier-note") + '">' +
      '      <div class="res-dossier-note-title">Notícias &amp; Resumo sobre Qualidade do Serviço / Preceptoria:</div>' +
      newsHtml +
      "    </div>" +
      "  </div>" +
      "</div>";

    var allSpecRows = Array.isArray(dossier.specBlock && dossier.specBlock.rows) ? dossier.specBlock.rows : [];
    var specGroupDefs = [
      { id: "all", label: "Todas" },
      { id: "ad_clinica", label: "AD · Clínicas" },
      { id: "ad_cirurgica", label: "AD · Cirúrgicas" },
      { id: "ad_pediatria", label: "AD · Pediatria" },
      { id: "r_plus_clinica", label: "R+ · Clínicas" },
      { id: "r_plus_cirurgica", label: "R+ · Cirúrgicas" },
      { id: "r_plus_pediatria", label: "R+ · Pediatria" }
    ];
    var specGroupCounts = { all: allSpecRows.length };
    for (i = 0; i < allSpecRows.length; i++) {
      var sg = allSpecRows[i] && allSpecRows[i].group;
      if (sg) specGroupCounts[sg] = (specGroupCounts[sg] || 0) + 1;
    }
    var specFilterChipsHtml = specGroupDefs.map(function (gd) {
      var cnt = specGroupCounts[gd.id] || 0;
      if (gd.id !== "all" && cnt === 0) return "";
      return '<button type="button" class="filter-chip ' + (specGroupFilter === gd.id ? "is-active" : "") + '" data-spec-group="' + esc(gd.id) + '">' + esc(gd.label) + " (" + cnt + ")</button>";
    }).join("");

    var specRows = allSpecRows.filter(function (sr) {
      if (specGroupFilter === "all") return true;
      return sr && sr.group === specGroupFilter;
    });
    var specRowsHtml = specRows.length === 0
      ? '<tr><td colspan="11" class="muted small-txt">Nenhuma especialidade encontrada para este filtro (N/D oficial).</td></tr>'
      : specRows.map(function (sr) {
          var modStr = sr.groupLabel || sr.modality || "Acesso Direto";
          return (
            "<tr>" +
            '  <td class="small-txt"><span class="res-spec-mod-badge">' + esc(modStr) + "</span></td>" +
            "  <td><strong>" + esc(sr.area || "-") + "</strong></td>" +
            '  <td class="small-txt"><strong>' + esc(sr.vagas || "N/D oficial") + "</strong></td>" +
            '  <td class="small-txt">' + esc(sr.y2020 || "N/D oficial") + "</td>" +
            '  <td class="small-txt">' + esc(sr.y2021 || "N/D oficial") + "</td>" +
            '  <td class="small-txt">' + esc(sr.y2022 || "N/D oficial") + "</td>" +
            '  <td class="small-txt">' + esc(sr.y2023 || "N/D oficial") + "</td>" +
            '  <td class="small-txt">' + esc(sr.y2024 || "N/D oficial") + "</td>" +
            '  <td class="small-txt">' + esc(sr.y2025 || "N/D oficial") + "</td>" +
            '  <td class="small-txt"><strong>' + esc(sr.y2026 || "N/D oficial") + "</strong></td>" +
            '  <td class="small-txt muted">' + esc(sr.note || "-") + "</td>" +
            "</tr>"
          );
        }).join("");

    var dossierSpecTableHtml =
      '<div class="res-dossier-section' + (collapsedObsSections["obs-dos-s3"] ? " is-collapsed" : "") + '" id="obs-dos-s3">' +
      renderObsTopicHead("obs-dos-s3", "3. Candidato por Vaga por Especialidade / Área (2020–2026) — Individualizado (Acesso Direto &amp; R+)", "div") +
      '  <div class="res-dossier-body">' +
      '    <div class="resumo-filter-row" role="group" aria-label="Filtrar especialidades por categoria" style="margin:8px 0 12px">' + specFilterChipsHtml + "</div>" +
      renderDossierSpecCvChartSvg(specRows) +
      '    <details class="didactic-drawer">' +
      "      <summary>Ver tabela numérica completa (2020–2026 · " + specRows.length + " especialidades)</summary>" +
      '      <div class="didactic-drawer-body">' +
      '        <div class="table-wrap">' +
      '          <table class="data-table">' +
      "            <thead><tr><th>Modalidade / Grupo</th><th>Especialidade / Área</th><th>Vagas</th><th>2020</th><th>2021</th><th>2022</th><th>2023</th><th>2024</th><th>2025</th><th>2026</th><th>Observação Oficial</th></tr></thead>" +
      "            <tbody>" + specRowsHtml + "</tbody>" +
      "          </table>" +
      "        </div>" +
      "      </div>" +
      "    </details>" +
      '    <div class="res-dossier-note">' +
      '      <div class="res-dossier-note-title">Transparência Estatística:</div>' +
      formatDossierParagraphsHtml((dossier.specBlock && dossier.specBlock.sourceNotice) || "N/D oficial.") +
      "    </div>" +
      "  </div>" +
      "</div>";

    var occ = dossier.occBlock || {};
    var occNoteCombined = "";
    if (activeInst && activeInst.vacancyOccupancyNote && occ.abandonmentObservation) {
      occNoteCombined = activeInst.vacancyOccupancyNote + "\n\n" + occ.abandonmentObservation;
    } else {
      occNoteCombined = (activeInst && activeInst.vacancyOccupancyNote) || occ.abandonmentObservation || "-";
    }
    var dossierOccTableHtml =
      '<div class="res-dossier-section' + (collapsedObsSections["obs-dos-s4"] ? " is-collapsed" : "") + '" id="obs-dos-s4">' +
      renderObsTopicHead("obs-dos-s4", "4. Relação de Vagas Ocupadas por Candidato &amp; Observação de Abandono/Ociosidade", "div") +
      '  <div class="res-dossier-body">' +
      renderDossierOccupancyGaugeSvg(occ) +
      '    <div class="kpi-strip res-dossier-kpi-strip">' +
      '      <div class="kpi-card"><div class="kpi-val">' + esc(occ.ratioOccupiedPerCandidate || "-") + '</div><div class="kpi-lbl">Vagas Ocupadas / Candidato</div></div>' +
      '      <div class="kpi-card"><div class="kpi-val">' + esc(occ.occupancyPct2023 || "N/D") + '</div><div class="kpi-lbl">Ocupação Ref. 2023</div></div>' +
      '      <div class="kpi-card"><div class="kpi-val">' + esc(occ.occupancyPct2024 || "N/D") + '</div><div class="kpi-lbl">Ocupação Ref. 2024</div></div>' +
      '      <div class="kpi-card"><div class="kpi-val small-txt">' + esc((activeInst && activeInst.enareStatus) || occ.migrationObservation || "-") + '</div><div class="kpi-lbl">Status Migração / ENARE</div></div>' +
      "    </div>" +
      '    <div class="res-dossier-note">' +
      '      <div class="res-dossier-note-title">Observação sobre Abandono de Vagas, Desistência em Cascata &amp; Ociosidade:</div>' +
      formatDossierParagraphsHtml(occNoteCombined) +
      "    </div>" +
      "  </div>" +
      "</div>";

    var bp = dossier.blueprint || {};
    var chArr = Array.isArray(bp.trendsChanged) ? bp.trendsChanged : [];
    var remArr = Array.isArray(bp.trendsRemained) ? bp.trendsRemained : [];
    var changedListHtml = chArr.length
      ? chArr.map(function (c) { return '<div class="res-diff-item is-changed"><span class="res-diff-dot">Δ</span><span>' + esc(c) + "</span></div>"; }).join("")
      : '<p class="small-txt muted">Sem alterações estruturais registradas.</p>';
    var remainedListHtml = remArr.length
      ? remArr.map(function (c) { return '<div class="res-diff-item is-remained"><span class="res-diff-dot">✓</span><span>' + esc(c) + "</span></div>"; }).join("")
      : '<p class="small-txt muted">Mantém formato tradicional de seleção.</p>';
    var dossierTrendsTableHtml =
      '<div class="res-dossier-section' + (collapsedObsSections["obs-dos-s5"] ? " is-collapsed" : "") + '" id="obs-dos-s5">' +
      renderObsTopicHead("obs-dos-s5", "5. Perfil do Processo Seletivo: O que Mudou vs. O que Permanece (2020–2026)", "div") +
      '  <div class="res-dossier-body">' +
      '    <div class="res-diff-board">' +
      '      <div class="res-diff-col is-changed"><h4>O que Mudou (2020–2026)</h4>' + changedListHtml + "</div>" +
      '      <div class="res-diff-col is-remained"><h4>O que Permanece Consistente</h4>' + remainedListHtml + "</div>" +
      "    </div>" +
      "  </div>" +
      "</div>";

    var scanArr = Array.isArray(bp.topicScan) ? bp.topicScan : [];
    var scanCardsHtml = scanArr.length === 0
      ? '<p class="muted small-txt">Matriz temática padrão das 5 grandes áreas (CM, CG, Pediatria, GO, Preventiva/MFC).</p>'
      : '<div class="res-topic-scan-grid">' + scanArr.map(function (sc) {
          return (
            '<div class="res-dossier-card res-topic-scan-card">' +
            '  <div class="res-topic-scan-head"><strong>' + esc(sc.macroArea || "-") + '</strong><span class="res-spec-mod-badge">' + esc(sc.weightPct || "—") + "</span></div>" +
            '  <p class="small-txt">' + esc(sc.topSubjects || "-") + "</p>" +
            '  <p class="small-txt muted">' + esc(sc.examFocus || "-") + "</p>" +
            "</div>"
          );
        }).join("") + "</div>";
    var dossierScanTableHtml =
      '<div class="res-dossier-section' + (collapsedObsSections["obs-dos-s6"] ? " is-collapsed" : "") + '" id="obs-dos-s6">' +
      renderObsTopicHead("obs-dos-s6", "6. Varredura das Provas: Assuntos Mais Cobrados (" + esc(bp.name || "Banca") + ")", "div") +
      '  <div class="res-dossier-body">' +
      renderDossierTopicWeightsSvg(scanArr, bp.name || "Banca") +
      scanCardsHtml +
      "  </div>" +
      "</div>";

    var bpd = bp.boardProfileAndDistractors || {};
    var distArr = Array.isArray(bpd.commonDistractors) ? bpd.commonDistractors : [];
    var distCardsHtml = distArr.length === 0
      ? '<p class="muted small-txt">Padrão clássico de alternativas clínicas com pegadinhas de conduta sequencial.</p>'
      : '<div class="res-distractor-grid">' + distArr.map(function (dt, di) {
          return (
            '<div class="res-distractor-card">' +
            '  <span class="res-distractor-num">Distrator #' + (di + 1) + "</span>" +
            '  <p class="small-txt">' + esc(dt) + "</p>" +
            "</div>"
          );
        }).join("") + "</div>";
    var dossierBoardTableHtml =
      '<div class="res-dossier-section' + (collapsedObsSections["obs-dos-s7"] ? " is-collapsed" : "") + '" id="obs-dos-s7">' +
      renderObsTopicHead("obs-dos-s7", "7. Perfil da Banca &amp; Distratores Mais Comuns", "div") +
      '  <div class="res-dossier-body">' +
      '    <div class="res-dossier-note" style="margin-bottom:10px"><strong>Estilo da Banca (' + esc(bp.name || "-") + "):</strong> " + esc(bpd.styleSummary || "-") + "</div>" +
      distCardsHtml +
      "  </div>" +
      "</div>";

    // Tabela Ficha Técnica do Edital Selecionado
    var techSpecTableHtml = focusedProc
      ? '<div class="table-wrap" style="margin-top:16px">' +
        '  <table class="data-table">' +
        "    <thead><tr><th>Parâmetro Oficial do Edital</th><th>Detalhamento Auditado</th></tr></thead>" +
        "    <tbody>" +
        "      <tr><td><strong>Banca Atual &amp; Histórico</strong></td><td class=\"small-txt\">" + esc(focusedProc.bancaAtual + " · " + (focusedProc.bancasHistorico || "")) + "</td></tr>" +
        "      <tr><td><strong>Modelo 1ª Fase</strong></td><td class=\"small-txt\">" + esc(focusedProc.modeloProva || "-") + "</td></tr>" +
        "      <tr><td><strong>2ª Fase / Análise Curricular</strong></td><td class=\"small-txt\">" + esc(focusedProc.segundaFase || "-") + "</td></tr>" +
        "      <tr><td><strong>Especialidades Mais Disputadas</strong></td><td class=\"small-txt\">" + esc(focusedProc.especialidadesTop || "-") + "</td></tr>" +
        "      <tr><td><strong>Tendência das Questões</strong></td><td class=\"small-txt\">" + esc(focusedProc.tendenciaQuestoes || "-") + "</td></tr>" +
        "      <tr><td><strong>Ocupação das Vagas</strong></td><td class=\"small-txt\">" + esc(focusedProc.ocupacaoResumo || "-") + "</td></tr>" +
        "      <tr><td><strong>Fontes Oficiais de Referência</strong></td><td class=\"small-txt muted\">" + esc(focusedProc.fontes || "-") + "</td></tr>" +
        "    </tbody>" +
        "  </table>" +
        "</div>"
      : "";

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

    var years = collectTimelineYears(allProcs);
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

    var yearHeadersHtml = years.map(function (yr) {
      return "<th>" + esc(yr) + "</th>";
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

    var radarAndGuideHtml = renderProcessRadarAndGuideHtml(obs, focusedProc, tl);
    var multiPhaseDossierHtml = focusedProc ? renderMultiPhaseDetailBlock(obs, focusedProc, "obs-dos-fases", true) : "";
    return (
      '<div class="res-obs-stack">' +
      '  <section class="panel" id="obs-subpasta-dossier">' +
      '    <div class="res-folder-head">' +
      "      <div>" +
      '        <div class="res-obs-proc-kicker">' +
      '          <span class="res-obs-uf-badge">' + esc(folderStateUf) + "</span>" +
      '          <span class="res-sphere-badge is-' + esc(focusedSphere) + '">' + esc((activeInst && activeInst.sphereLabel) || sphereLabel(focusedSphere)) + "</span>" +
      ((activeInst || selectedPin) ? '          <span class="badge">Cidade: ' + esc((activeInst && activeInst.city) || (selectedPin && selectedPin.city)) + "/" + esc((activeInst && activeInst.uf) || (selectedPin && selectedPin.uf)) + "</span>" : "") +
      (focusedProc && focusedProc.statusPRM ? '          <span class="res-prm-badge">' + esc(focusedProc.statusPRM) + "</span>" : "") +
      "        </div>" +
      '        <h2 style="margin:6px 0 4px">Subpasta · ' + esc((activeInst && activeInst.name) || (focusedProc ? focusedProc.name : (stateInfo ? stateInfo.state : folderStateUf))) + "</h2>" +
      (stateInfo
        ? '        <div class="res-obs-lead">' + formatObsTextHtml(stateInfo.state + " (" + stateInfo.region + ") — Adesão ENARE: " + stateInfo.enareAdhesion + ". " + stateInfo.editalChanges2020_2026, "res-prose-p") + "</div>"
        : "") +
      "      </div>" +
      '      <div class="res-obs-actions">' +
      '        <button type="button" class="btn btn-ghost btn-sm" id="obs-scroll-map">↑ Ver no Mapa</button>' +
      '        <button type="button" class="btn btn-primary btn-sm" data-map-back="1">✕ Limpar Seleção (Mostrar Todo o Brasil)</button>' +
      "      </div>" +
      "    </div>" +
      '    <div class="res-section-jump-bar" role="navigation" aria-label="Atalhos das seções do dossiê">' +
      (focusedProc ? '      <button type="button" class="chip-btn" data-obs-jump="obs-dos-radar">0A. Radar &amp; Links</button>' : "") +
      (focusedProc ? '      <button type="button" class="chip-btn" data-obs-jump="obs-dos-guia">0B. Guia Completo</button>' : "") +
      (focusedProc ? '      <button type="button" class="chip-btn" data-obs-jump="obs-dos-fases">0C. 2ª &amp; 3ª Fases</button>' : "") +
      '      <button type="button" class="chip-btn" data-obs-jump="obs-dos-s1">1. Perfil</button>' +
      (focusedProc ? '      <button type="button" class="chip-btn" data-obs-jump="obs-dos-s2">2. Geral</button>' : "") +
      '      <button type="button" class="chip-btn" data-obs-jump="obs-dos-s3">3. Áreas</button>' +
      '      <button type="button" class="chip-btn" data-obs-jump="obs-dos-s4">4. Ocupação</button>' +
      '      <button type="button" class="chip-btn" data-obs-jump="obs-dos-s5">5. Mudanças</button>' +
      '      <button type="button" class="chip-btn" data-obs-jump="obs-dos-s6">6. Assuntos</button>' +
      '      <button type="button" class="chip-btn" data-obs-jump="obs-dos-s7">7. Banca</button>' +
      '      <button type="button" class="btn btn-ghost btn-sm" data-obs-sec-all="collapse" data-obs-sec-scope="dos">⊟ Recolher tópicos</button>' +
      '      <button type="button" class="btn btn-ghost btn-sm" data-obs-sec-all="expand" data-obs-sec-scope="dos">⊞ Expandir todos</button>' +
      "    </div>" +
      (stateInsts.length
        ? '    <div style="margin-top:14px">' +
          '      <div class="res-chip-bar-head">' +
          '        <span class="small-txt muted"><strong>Instituições cadastradas em ' + esc(stateInfo ? stateInfo.state : folderStateUf) + " (" + stateInsts.length + " unidades · " + selectedInstCount + " selecionada(s)):</strong></span>" +
          '        <button type="button" class="btn btn-ghost btn-sm' + (hideOtherInsts ? " is-active" : "") + '" data-obs-toggle-hoi="1">' +
          (hideOtherInsts ? ("👁 Mostrar todas (" + stateInsts.length + ")") : "🎯 Ocultar não selecionadas") +
          "        </button>" +
          "      </div>" +
          '      <div class="res-inst-chips">' + instChipsHtml + "</div>" +
          "    </div>"
        : "") +
      (statePins.length
        ? '    <div style="margin-top:12px">' +
          '      <div class="res-chip-bar-head">' +
          '        <span class="small-txt muted"><strong>Editais mapeados no mapa (' + esc(stateInfo ? stateInfo.state : folderStateUf) + " · " + statePins.length + " editais · " + selectedPinCount + " selecionado(s)):</strong></span>" +
          '        <button type="button" class="btn btn-ghost btn-sm' + (hideOtherPins ? " is-active" : "") + '" data-obs-toggle-hop="1">' +
          (hideOtherPins ? ("👁 Mostrar todos (" + statePins.length + ")") : "🎯 Ocultar outros editais") +
          "        </button>" +
          "      </div>" +
          '      <div class="resumo-filter-row">' + pinChipsHtml + "</div>" +
          "    </div>"
        : "") +
      radarAndGuideHtml +
      multiPhaseDossierHtml +
      dossierProfileTableHtml +
      (focusedProc
        ? (function () {
            var latestTl = tl.length ? tl[tl.length - 1] : null;
            var latestKpiHtml = latestTl
              ? '      <div class="kpi-strip res-dossier-kpi-strip" style="margin-top:10px">' +
                '        <div class="kpi-card"><div class="kpi-val">' + esc(latestTl.ano || "-") + '</div><div class="kpi-lbl">Último Ano</div></div>' +
                '        <div class="kpi-card"><div class="kpi-val">' + esc(latestTl.concorrencia || "-") + '</div><div class="kpi-lbl">Concorrência</div></div>' +
                '        <div class="kpi-card"><div class="kpi-val">' + esc(latestTl.vagas || "-") + '</div><div class="kpi-lbl">Vagas</div></div>' +
                '        <div class="kpi-card"><div class="kpi-val">' + esc(latestTl.ocupacao || "-") + '</div><div class="kpi-lbl">Ocupação</div></div>' +
                "      </div>"
              : "";
            var yearMilestonesHtml = tl.length
              ? '      <div class="res-year-milestone-grid" style="margin-top:12px">' +
                tl.map(function (t) {
                  return (
                    '<div class="res-year-milestone-card">' +
                    '  <div class="res-year-milestone-top"><strong>' + esc(t.ano) + '</strong><span class="badge">' + esc(t.concorrencia || "-") + "</span></div>" +
                    '  <div class="small-txt"><strong>Banca:</strong> ' + esc(t.banca || "-") + "</div>" +
                    '  <div class="small-txt muted">' + esc(t.destaqueEdital || "-") + "</div>" +
                    "</div>"
                  );
                }).join("") +
                "      </div>"
              : "";
            return (
              '    <div class="res-dossier-section' + (collapsedObsSections["obs-dos-s2"] ? " is-collapsed" : "") + '" id="obs-dos-s2">' +
              renderObsTopicHead("obs-dos-s2", "2. Candidato/Vaga Geral (2020–2026+) &amp; Evolução Visual Anual", "div") +
              '      <div class="res-dossier-body">' +
              evoChartHtml +
              '        <div class="res-chart-grid-2" style="margin-top:12px">' +
              renderProcessVagasInscritosChartSvg(tl) +
              renderProcessOccupancyTimelineChartSvg(tl) +
              "        </div>" +
              yearMilestonesHtml +
              latestKpiHtml +
              '        <div class="res-dossier-note"><strong>Observação de Vigência &amp; Migração ENARE/ENAMED:</strong> ' + esc((dossier.specBlock && dossier.specBlock.migrationNote) || (activeInst && activeInst.enareStatus) || "-") + "</div>" +
              "      </div>" +
              "    </div>"
            );
          })()
        : "") +
      dossierSpecTableHtml +
      dossierOccTableHtml +
      dossierTrendsTableHtml +
      dossierScanTableHtml +
      dossierBoardTableHtml +
      (focusedProc
        ? '    <div class="res-obs-meta-grid" style="margin-top:18px">' +
          '      <div class="mini-card res-prose-card"><div class="res-prose-card-title">Banca Atual &amp; Histórico</div>' + formatObsTextHtml(focusedProc.bancaAtual + " · " + focusedProc.bancasHistorico, "res-prose-p") + "</div>" +
          '      <div class="mini-card res-prose-card"><div class="res-prose-card-title">Formato &amp; 2ª Fase</div>' + formatObsTextHtml(focusedProc.modeloProva + " | 2ª fase: " + focusedProc.segundaFase, "res-prose-p") + "</div>" +
          '      <div class="mini-card res-prose-card"><div class="res-prose-card-title">Especialidades Mais Disputadas</div>' + formatObsTextHtml(focusedProc.especialidadesTop, "res-prose-p") + "</div>" +
          '      <div class="mini-card res-prose-card"><div class="res-prose-card-title">Tendência das Questões &amp; Ocupação</div>' + formatObsTextHtml(focusedProc.tendenciaQuestoes, "res-prose-p") + "</div>" +
          "    </div>" +
          techSpecTableHtml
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
      '    <details class="didactic-drawer" style="margin-top:14px">' +
      "      <summary>Ver tabela completa ano a ano (" + compList.length + " processos)</summary>" +
      '      <div class="didactic-drawer-body">' +
      '        <div class="table-wrap">' +
      '          <table class="data-table">' +
      "            <thead><tr><th>Processo (Cidade/UF)</th><th>Esfera</th>" + yearHeadersHtml + "<th>Ação</th></tr></thead>" +
      "            <tbody>" + matrixRows + "</tbody>" +
      "          </table>" +
      "        </div>" +
      "      </div>" +
      "    </details>" +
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
    var offersIdx = (obs && obs.specialtyOffersIndex) || {};
    var activeSpecOffer = (selectedMapSpecialty && offersIdx[selectedMapSpecialty]) ? offersIdx[selectedMapSpecialty] : null;
    var offerByPinId = {};
    var ufHasOffer = {};
    if (activeSpecOffer && Array.isArray(activeSpecOffer.offers)) {
      for (i = 0; i < activeSpecOffer.offers.length; i++) {
        var ofItem = activeSpecOffer.offers[i];
        if (ofItem && ofItem.pinId) {
          offerByPinId[ofItem.pinId] = ofItem;
          if (ofItem.uf) ufHasOffer[ofItem.uf] = true;
        }
      }
    }

    var specSuggest = null;
    if (!activeSpecOffer && q.length >= 3) {
      var specKeys = Object.keys(offersIdx);
      for (i = 0; i < specKeys.length; i++) {
        var cand = offersIdx[specKeys[i]];
        if (!cand) continue;
        var normCand = normalizeText((cand.name || "") + " " + String(cand.id || "").replace(/_/g, " "));
        if (normCand.indexOf(q) !== -1) {
          specSuggest = cand;
          break;
        }
      }
    }

    var filteredPins = allPins.filter(function (pn) {
      if (!pn) return false;
      if (activeSpecOffer && !offerByPinId[pn.id]) return false;
      if (selectedSphere !== "all" && pn.sphere !== selectedSphere) return false;
      if (selectedMapRegion !== "all" && regByUf[pn.uf] !== selectedMapRegion) return false;
      if (selectedMapStatus !== "all" || selectedMapModality !== "all") {
        var pnProc = findProcessById(obs, pn.processId);
        var pnRd = resolveOfficialRadarData(obs, pnProc);
        if (selectedMapStatus !== "all" && pnRd.radarStatus !== selectedMapStatus) return false;
        if (selectedMapModality !== "all") {
          var pnMods = Array.isArray(pnRd.modalidades) ? pnRd.modalidades.join(" ").toLowerCase() : "";
          if (selectedMapModality === "acesso_direto" && pnMods.indexOf("acesso direto") === -1) return false;
          if (selectedMapModality === "pre_requisito" && pnMods.indexOf("pré-requisito") === -1 && pnMods.indexOf("r+") === -1) return false;
        }
      }
      if (!q || specSuggest) return true;
      var hay = normalizeText((pn.label || "") + " " + (pn.shortLabel || "") + " " + (pn.city || "") + " " + (pn.uf || "") + " " + sphereLabel(pn.sphere));
      return hay.indexOf(q) !== -1;
    });

    var mapSpecGroups = [
      { id: "ad_clinica", label: "Acesso Direto · Clínicas & Diagnósticas" },
      { id: "ad_cirurgica", label: "Acesso Direto · Cirúrgicas" },
      { id: "ad_pediatria", label: "Acesso Direto · Pediatria" },
      { id: "r_plus_clinica", label: "Anos Adicionais (R+) · Clínicas" },
      { id: "r_plus_cirurgica", label: "Anos Adicionais (R+) · Cirúrgicas" },
      { id: "r_plus_pediatria", label: "Anos Adicionais (R+) · Pediátricas" }
    ];
    var mapSpecOptions = ['<option value="">Todas as áreas (mapa completo)</option>'];
    var catalogForMap = Array.isArray(obs.specialtyProfilesCatalog) ? obs.specialtyProfilesCatalog : [];
    for (i = 0; i < mapSpecGroups.length; i++) {
      var mg = mapSpecGroups[i];
      var gItems = catalogForMap.filter(function (sp) { return sp && sp.category === mg.id && offersIdx[sp.id]; });
      if (!gItems.length) continue;
      mapSpecOptions.push('<optgroup label="' + esc(mg.label) + '">');
      for (var gi = 0; gi < gItems.length; gi++) {
        var gsp = gItems[gi];
        var gAn = offersIdx[gsp.id].analytics || {};
        var gTag = gAn.totalMappedVagas > 0 ? (" · " + gAn.totalMappedVagas + "v") : (" · " + (gAn.mappedOffersCount || 0) + " polos");
        mapSpecOptions.push('<option value="' + esc(gsp.id) + '" ' + (selectedMapSpecialty === gsp.id ? "selected" : "") + ">" + esc(gsp.name + gTag) + "</option>");
      }
      mapSpecOptions.push("</optgroup>");
    }
    var mapSpecOptionsHtml = mapSpecOptions.join("");

    var specBarHtml = "";
    if (activeSpecOffer) {
      var scopeVagas = 0;
      var scopeNumericLocs = 0;
      var scopePriorLocs = 0;
      var scopeMinC = null;
      var scopeMaxC = null;
      var scopeUfs = {};
      for (i = 0; i < filteredPins.length; i++) {
        var ofRow = offerByPinId[filteredPins[i].id];
        if (!ofRow) continue;
        scopeUfs[ofRow.uf] = true;
        if (typeof ofRow.vagas === "number" && ofRow.vagas > 0) {
          scopeVagas += ofRow.vagas;
          scopeNumericLocs++;
          if (ofRow.isPriorYearRef) scopePriorLocs++;
        }
        if (typeof ofRow.concNum === "number") {
          if (scopeMinC === null || ofRow.concNum < scopeMinC) scopeMinC = ofRow.concNum;
          if (scopeMaxC === null || ofRow.concNum > scopeMaxC) scopeMaxC = ofRow.concNum;
        }
      }
      var scopeName = hasSelection && folderStateUf !== "BR"
        ? folderStateUf
        : (selectedMapRegion !== "all" ? ("Região " + selectedMapRegion) : "Brasil");
      var vagasText = scopeNumericLocs > 0
        ? (formatInt(scopeVagas) + " vagas mapeadas" + (scopePriorLocs > 0 ? " (inclui ref. edital anterior 2025/2026)" : " (editais 2026/2027)"))
        : "Vagas isoladas: N/D oficial aberto";
      var concText = scopeMinC !== null
        ? (" · Concorr.: " + formatDecPt(scopeMinC, 1) + (scopeMaxC !== null && scopeMaxC !== scopeMinC ? (" a " + formatDecPt(scopeMaxC, 1)) : "") + " c/v")
        : "";
      var enareNote = activeSpecOffer.enareNationalPool
        ? (" · Pool ENARE nacional: " + activeSpecOffer.enareNationalPool.vagasLabel)
        : "";

      specBarHtml =
        '<div class="res-map-spec-bar" role="status">' +
        '  <div class="res-map-spec-bar-info">' +
        '    <span class="res-spec-mod-badge">' + esc(activeSpecOffer.categoryLabel) + "</span>" +
        '    <span class="small-txt"><strong>' + esc(activeSpecOffer.name) + "</strong> em <strong>" + esc(scopeName) + "</strong>: " + esc(filteredPins.length) + " locais em " + esc(Object.keys(scopeUfs).length) + " UF(s) · <strong>" + esc(vagasText) + "</strong>" + esc(concText) + esc(enareNote) + "</span>" +
        "  </div>" +
        '  <div class="res-obs-actions">' +
        '    <button type="button" class="btn btn-soft btn-sm" data-open-spec-profile="' + esc(activeSpecOffer.id) + '">Análise proporcional &amp; perfil →</button>' +
        '    <button type="button" class="btn btn-ghost btn-sm" data-map-spec-clear="1">✕ Limpar área</button>' +
        "  </div>" +
        "</div>";
    } else if (specSuggest) {
      var sugAn = specSuggest.analytics || {};
      var sugInfo = (sugAn.mappedOffersCount || 0) + " locais" + (sugAn.totalMappedVagas > 0 ? (" · " + sugAn.totalMappedVagas + " vagas mapeadas") : "");
      specBarHtml =
        '<div class="res-map-spec-suggest">' +
        '  <span class="small-txt">Você quis filtrar por área de residência? <strong>' + esc(specSuggest.name) + "</strong> (" + esc(sugInfo) + ")</span>" +
        '  <button type="button" class="btn btn-primary btn-sm" data-map-apply-spec="' + esc(specSuggest.id) + '">Filtrar mapa por ' + esc(specSuggest.name) + " →</button>" +
        "</div>";
    }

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
    var ufJumpOptions = ['<option value="">Ir para UF (27 + BR)...</option>'].concat(sortedUfs.map(function (st) {
      return '<option value="' + esc(st.uf) + '" ' + (folderStateUf === st.uf ? "selected" : "") + ">" + esc(st.uf) + " — " + esc(st.name) + "</option>";
    })).concat([
      '<option value="BR" ' + (folderStateUf === "BR" ? "selected" : "") + ">BR — Nacional (Forças Armadas &amp; Sociedades AMB)</option>"
    ]).join("");

    var zoomUfs = {};
    var zoomLabel = "";
    if (hasSelection && folderStateUf !== "BR") {
      zoomUfs[folderStateUf] = true;
      zoomLabel = folderStateUf;
    } else if (!hasSelection) {
      var filterActive = (selectedMapRegion !== "all") || !!q;
      if (filterActive && filteredPins.length > 0) {
        var uniquePinUfs = {};
        for (i = 0; i < filteredPins.length; i++) {
          if (filteredPins[i] && filteredPins[i].uf) uniquePinUfs[filteredPins[i].uf] = true;
        }
        var uKeys = Object.keys(uniquePinUfs);
        if (uKeys.length === 1) {
          zoomUfs[uKeys[0]] = true;
          zoomLabel = uKeys[0];
        } else if (selectedMapRegion !== "all") {
          for (i = 0; i < uKeys.length; i++) zoomUfs[uKeys[i]] = true;
          zoomLabel = "Região " + selectedMapRegion;
        }
      } else if (selectedMapRegion !== "all") {
        for (i = 0; i < mapData.states.length; i++) {
          if (mapData.states[i] && mapData.states[i].region === selectedMapRegion) {
            zoomUfs[mapData.states[i].uf] = true;
          }
        }
        zoomLabel = "Região " + selectedMapRegion;
      }
    }

    var mapViewBox = mapData.viewBox || "0 0 680 680";
    var isZoomed = false;
    var zoomScale = 1;
    var zKeys = Object.keys(zoomUfs);
    if (zKeys.length > 0) {
      var zx0 = 680, zy0 = 680, zx1 = 0, zy1 = 0, matchedBox = false;
      for (i = 0; i < mapData.states.length; i++) {
        var stItem = mapData.states[i];
        if (stItem && zoomUfs[stItem.uf] && Array.isArray(stItem.bbox) && stItem.bbox.length === 4) {
          zx0 = Math.min(zx0, stItem.bbox[0]);
          zy0 = Math.min(zy0, stItem.bbox[1]);
          zx1 = Math.max(zx1, stItem.bbox[2]);
          zy1 = Math.max(zy1, stItem.bbox[3]);
          matchedBox = true;
        }
      }
      if (matchedBox && zx1 > zx0 && zy1 > zy0) {
        var bw = zx1 - zx0;
        var bh = zy1 - zy0;
        var cx = (zx0 + zx1) / 2;
        var cy = (zy0 + zy1) / 2;
        var padSide = Math.max(bw * 1.44, bh * 1.44, 150);
        if (padSide < 640) {
          var half = padSide / 2;
          var vx = Math.max(0, Math.min(680 - padSide, cx - half));
          var vy = Math.max(0, Math.min(680 - padSide, cy - half));
          mapViewBox = vx.toFixed(1) + " " + vy.toFixed(1) + " " + padSide.toFixed(1) + " " + padSide.toFixed(1);
          isZoomed = true;
          zoomScale = Math.max(0.35, Math.sqrt(padSide / 680));
        }
      }
    }
    var lblFontPx = (10 * zoomScale).toFixed(1);
    var ufStrokeW = (1 * zoomScale).toFixed(2);
    var pinDotR = (4.5 * zoomScale).toFixed(2);
    var pinHaloR = (8.5 * zoomScale).toFixed(2);

    var statesSvgHtml = mapData.states.map(function (st) {
      var isSelUf = hasSelection && st.uf === folderStateUf;
      var dimByRegion = !hasSelection && selectedMapRegion !== "all" && st.region !== selectedMapRegion;
      var dimBySpec = !hasSelection && !!activeSpecOffer && !ufHasOffer[st.uf];
      var dimmed = (dimByRegion || dimBySpec) ? " is-dimmed" : "";
      var selCls = isSelUf ? " is-selected" : "";
      var titleTxt = st.name + " (" + st.uf + ") — Clique para evidenciar e abrir subpasta de editais";
      return (
        '<path class="res-map-uf' + dimmed + selCls + '" d="' + esc(st.d) + '" data-map-uf="' + esc(st.uf) + '" style="stroke-width:' + (isSelUf ? (2.2 * zoomScale).toFixed(2) : ufStrokeW) + '" tabindex="0" role="button" aria-label="' + esc(titleTxt) + '">' +
        "  <title>" + esc(titleTxt) + "</title>" +
        "</path>" +
        '<text class="res-map-uf-lbl' + selCls + '" x="' + esc(st.lx) + '" y="' + esc(st.ly) + '" style="font-size:' + (isSelUf ? (11.5 * zoomScale).toFixed(1) : lblFontPx) + 'px" text-anchor="middle" dominant-baseline="central">' + esc(st.uf) + "</text>"
      );
    }).join("");

    var pinsSvgHtml = filteredPins.map(function (pn) {
      var pr = findProcessById(obs, pn.processId);
      var ofPin = activeSpecOffer ? offerByPinId[pn.id] : null;
      var concStr = ofPin ? (ofPin.vagasLabel + " · " + ofPin.concorrencia) : (pr ? pr.concorrenciaRecente : "Consultar");
      var ttip = pn.label + " • " + pn.city + "/" + pn.uf + " (" + sphereLabel(pn.sphere) + ") — " + (ofPin ? (activeSpecOffer.name + ": " + concStr) : ("Concorr.: " + concStr));
      var isPinSel = hasSelection && pn.id === activePinId;
      var isInUf = hasSelection && pn.uf === folderStateUf;
      var extraCls = (isPinSel ? " is-selected" : "") + (isInUf ? " is-in-state" : "");
      return (
        '<g class="res-map-pin is-' + esc(pn.sphere) + extraCls + '" data-map-pin="' + esc(pn.id) + '" tabindex="0" role="button" aria-label="' + esc(ttip) + '">' +
        "  <title>" + esc(ttip) + "</title>" +
        '  <circle class="res-map-pin-halo" cx="' + esc(pn.x) + '" cy="' + esc(pn.y) + '" r="' + (isPinSel ? (10 * zoomScale).toFixed(2) : pinHaloR) + '" />' +
        '  <circle class="res-map-pin-dot" cx="' + esc(pn.x) + '" cy="' + esc(pn.y) + '" r="' + (isPinSel ? (5.6 * zoomScale).toFixed(2) : pinDotR) + '" />' +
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
          var ofRowSb = activeSpecOffer ? offerByPinId[pn.id] : null;
          var concStr = ofRowSb ? ofRowSb.concorrencia : (pr ? pr.concorrenciaRecente : "");
          var isBtnSel = hasSelection && pn.id === activePinId;
          var isBtnDim = hasSelection && pn.uf !== folderStateUf;
          var dividerHtml = "";
          if (hasSelection && isBtnDim && !dividerAdded && inStateCount > 0) {
            dividerAdded = true;
            dividerHtml = '<div class="res-map-sidebar-divider">Outras UFs (escurecidas no mapa)</div>';
          }
          var vagasBadgeHtml = ofRowSb
            ? '<span class="res-vagas-pill' + (ofRowSb.isPriorYearRef ? " is-prior" : "") + '">' + esc(ofRowSb.vagasLabel) + " · " + esc(ofRowSb.isPriorYearRef ? "Ref. ant." : "2026/27") + "</span>"
            : "";
          return (
            dividerHtml +
            '<button type="button" class="res-map-pin-btn' + (isBtnSel ? " is-selected" : "") + (isBtnDim ? " is-dimmed" : "") + '" data-map-pin="' + esc(pn.id) + '">' +
            '  <div class="res-map-pin-btn-top">' +
            '    <span class="res-sphere-dot is-' + esc(pn.sphere) + '"></span>' +
            "    <strong>" + esc(pn.shortLabel) + "</strong>" +
            '    <span class="badge">' + esc(pn.city) + "/" + esc(pn.uf) + "</span>" +
            "  </div>" +
            (ofRowSb
              ? '  <div class="res-map-pin-spec-meta">' + vagasBadgeHtml + '<span class="small-txt muted">' + esc(ofRowSb.editalRef) + "</span></div>"
              : "") +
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

    var modFilterOptions = [
      { id: "all", label: "Todas as Modalidades" },
      { id: "acesso_direto", label: "Acesso Direto" },
      { id: "pre_requisito", label: "Pré-requisito (R+)" }
    ].map(function (md) {
      return '<option value="' + esc(md.id) + '" ' + (selectedMapModality === md.id ? "selected" : "") + ">" + esc(md.label) + "</option>";
    }).join("");

    var statusFilterOptions = [
      { id: "all", label: "Todos os Status" },
      { id: "edital_aberto", label: "Edital Aberto / 2027" },
      { id: "em_andamento", label: "Ciclo em Andamento" },
      { id: "via_enare", label: "Via ENARE / FGV" },
      { id: "previsto_2027", label: "Acompanhar 2027" }
    ].map(function (stf) {
      return '<option value="' + esc(stf.id) + '" ' + (selectedMapStatus === stf.id ? "selected" : "") + ">" + esc(stf.label) + "</option>";
    }).join("");

    var linksMeta = (obs.officialLinksAndRadar && obs.officialLinksAndRadar.meta) || {};
    var unifiedBannerHtml =
      '<div class="res-unified-banner">' +
      '  <div class="res-unified-banner-txt">' +
      '    <span class="badge badge-ok">Explorador Unificado</span>' +
      '    <span class="small-txt">Reúne <strong>ENARE/FGV + Estaduais + Municipais + Privadas/Filantrópicas + Forças Armadas</strong> com links oficiais verificados, guias (Medway, Estratégia MED, MedCof, Sétimo Ano) e backups do Wayback Machine.</span>' +
      "  </div>" +
      '  <div class="res-obs-actions">' +
      '    <a class="btn btn-primary btn-sm" href="https://enare2026.conhecimento.fgv.br/vagas/" target="_blank" rel="noopener noreferrer">🗺 Mapa Oficial ENARE (FGV) ↗</a>' +
      '    <a class="btn btn-ghost btn-sm" href="https://www.medway.com.br/radar-concursos-e-editais/" target="_blank" rel="noopener noreferrer">📡 Radar Medway ↗</a>' +
      "  </div>" +
      "</div>" +
      '<div class="res-unified-kpis">' +
      '  <div class="mini-card"><strong>' + allProcs.length + '</strong><span class="small-txt muted">Processos mapeados</span></div>' +
      '  <div class="mini-card"><strong>' + filteredPins.length + '</strong><span class="small-txt muted">Polos/Locais no filtro</span></div>' +
      '  <div class="mini-card"><strong>' + (linksMeta.verifiedOnlineCount || allProcs.length) + '</strong><span class="small-txt muted">Portais oficiais online</span></div>' +
      '  <div class="mini-card"><strong>' + (linksMeta.waybackSnapshotsFound || allProcs.length) + '</strong><span class="small-txt muted">Backups Wayback ativos</span></div>' +
      "</div>";

    return (
      '<div class="res-obs-stack">' +
      '  <section class="panel" id="obs-map-anchor">' +
      '    <div class="panel-header">' +
      "      <div>" +
      '        <span class="hero-kicker">MAPA UNIFICADO DE VAGAS &amp; EDITAIS (IBGE · 27 UFs · ZOOM &amp; SPOTLIGHT)</span>' +
      "        <h3>Mapa Interativo dos Editais no Brasil (" + filteredPins.length + " locais · " + allProcs.length + " processos)</h3>" +
      '        <p class="muted small-txt">Ao clicar em um estado, marcador ou filtrar abaixo, o mapa destaca o território e abre o <strong>Radar de Editais, Guia Completo, Links Oficiais, Cursinhos e Wayback Machine</strong>.</p>' +
      "      </div>" +
      (hasSelection
        ? '<div class="res-obs-actions"><button type="button" class="btn btn-primary btn-sm" data-map-back="1">✕ Limpar Seleção (Mostrar Todo o Brasil)</button></div>'
        : "") +
      "    </div>" +
      unifiedBannerHtml +
      '    <div class="filter-grid res-map-filter-grid">' +
      "      <div>" +
      '        <label class="field-lbl" for="obs-map-search">Buscar cidade, instituição ou área</label>' +
      '        <input type="search" class="input" id="obs-map-search" placeholder="Ex: Neurocirurgia, Recife, Campinas, USP..." value="' + esc(mapSearch) + '" />' +
      "      </div>" +
      "      <div>" +
      '        <label class="field-lbl" for="obs-map-specialty">Área / Especialidade (63)</label>' +
      '        <select class="input" id="obs-map-specialty">' + mapSpecOptionsHtml + "</select>" +
      "      </div>" +
      "      <div>" +
      '        <label class="field-lbl" for="obs-map-region">Região</label>' +
      '        <select class="input" id="obs-map-region">' + regOptions + "</select>" +
      "      </div>" +
      "      <div>" +
      '        <label class="field-lbl" for="obs-map-uf-jump">Atalho por Estado (UF)</label>' +
      '        <select class="input" id="obs-map-uf-jump">' + ufJumpOptions + "</select>" +
      "      </div>" +
      "      <div>" +
      '        <label class="field-lbl" for="obs-map-modality">Modalidade</label>' +
      '        <select class="input" id="obs-map-modality">' + modFilterOptions + "</select>" +
      "      </div>" +
      "      <div>" +
      '        <label class="field-lbl" for="obs-map-status">Status do Edital</label>' +
      '        <select class="input" id="obs-map-status">' + statusFilterOptions + "</select>" +
      "      </div>" +
      "    </div>" +
      '    <div class="res-map-legend" role="group" aria-label="Filtrar por esfera administrativa">' + sphereChips + "</div>" +
      specBarHtml +
      (isZoomed
        ? '    <div class="res-map-zoom-bar">' +
          '      <span class="small-txt"><strong>Zoom ativo:</strong> ' + esc(zoomLabel) + " · território destacado no enquadramento</span>" +
          '      <button type="button" class="btn btn-ghost btn-sm" data-map-zoom-reset="1">↺ Ver Brasil Inteiro</button>' +
          "    </div>"
        : "") +
      '    <div class="res-map-layout">' +
      '      <div class="res-map-stage" id="obs-map-stage-box">' +
      '        <div style="display:flex;justify-content:flex-end;margin-bottom:6px"><button type="button" class="btn btn-ghost btn-sm topic-max-btn" data-maximize-obs="obs-map-stage-box" data-maximize-title="Mapa Interativo dos Editais no Brasil">⤢ Maximizar Mapa</button></div>' +
      '        <svg class="res-map-svg' + (hasSelection ? " has-selection" : "") + (isZoomed ? " is-zoomed" : "") + '" viewBox="' + esc(mapViewBox) + '" role="img" aria-label="Mapa interativo dos editais de Residência Médica no Brasil">' +
      statesSvgHtml +
      pinsSvgHtml +
      "        </svg>" +
      '        <div class="small-txt muted" style="text-align:center;margin-top:8px">' + esc(mapData.sourceLabel || "Malha IBGE 27 UFs") + "</div>" +
      "      </div>" +
      '      <div class="res-map-sidebar">' +
      '        <div class="res-map-sidebar-head"><strong>Cidades &amp; Editais (' + esc(sidebarHeadCount) + ')</strong><span class="small-txt muted">Clique para destacar e abrir</span></div>' +
      '        <div class="res-map-pin-list">' + sidebarListHtml + "</div>" +
      "      </div>" +
      "    </div>" +
      "  </section>" +
      subpastaHtml +
      "</div>"
    );
  }

  /* ==================== SUB-ABA 3: MAPA 27 UFs (ESTADOS + DF) ==================== */
  function renderEstadosTab(obs) {
    var states = Array.isArray(obs.statesCoverage27) ? obs.statesCoverage27 : [];
    var pins = Array.isArray(obs.brazilMap && obs.brazilMap.pins) ? obs.brazilMap.pins : [];
    var pinsByUf = {};
    var i;
    for (i = 0; i < pins.length; i++) {
      if (pins[i] && pins[i].uf) pinsByUf[pins[i].uf] = (pinsByUf[pins[i].uf] || 0) + 1;
    }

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

    // Tabela Resumo Regional de Adesão ENARE
    var regSummaryMap = {};
    var regList = ["Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"];
    for (i = 0; i < regList.length; i++) {
      regSummaryMap[regList[i]] = { region: regList[i], ufs: 0, total: 0, mista: 0, parcial: 0, locals: 0 };
    }
    for (i = 0; i < states.length; i++) {
      var s = states[i];
      if (!s || !regSummaryMap[s.region]) continue;
      regSummaryMap[s.region].ufs++;
      regSummaryMap[s.region].locals += (pinsByUf[s.uf] || 0);
      if (s.enareAdhesion === "Total/Majoritária") regSummaryMap[s.region].total++;
      else if (s.enareAdhesion === "Mista") regSummaryMap[s.region].mista++;
      else regSummaryMap[s.region].parcial++;
    }
    var regSummaryRows = regList.map(function (rg) {
      var rs = regSummaryMap[rg];
      return (
        "<tr>" +
        "  <td><strong>" + esc(rs.region) + "</strong></td>" +
        "  <td><strong>" + rs.ufs + "</strong></td>" +
        '  <td><span class="badge badge-ok">' + rs.total + " UFs</span></td>" +
        '  <td><span class="badge badge-warn">' + rs.mista + " UFs</span></td>" +
        '  <td><span class="badge">' + rs.parcial + " UFs</span></td>" +
        "  <td><strong>" + rs.locals + " locais</strong></td>" +
        "</tr>"
      );
    }).join("");

    var rowsHtml = filtered.length === 0
      ? '<tr><td colspan="9" class="muted" style="text-align:center;padding:24px">Nenhuma UF encontrada para os filtros selecionados.</td></tr>'
      : filtered.map(function (st) {
          var adhBadge = st.enareAdhesion === "Total/Majoritária"
            ? "badge-ok"
            : (st.enareAdhesion === "Mista" ? "badge-warn" : "");
          return (
            "<tr>" +
            '  <td><span class="res-obs-uf-badge">' + esc(st.uf) + "</span> <strong>" + esc(st.state) + '</strong><div class="small-txt muted">' + esc(st.region) + "</div></td>" +
            '  <td class="small-txt"><strong>' + (pinsByUf[st.uf] || 0) + "</strong></td>" +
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
      '        <span class="hero-kicker">SÍNTESE REGIONAL DE ADESÃO AO ENARE / ENAMED (27 UFs)</span>' +
      "        <h3>Cobertura por Região, Nível de Adesão ao ENARE e Locais Mapeados</h3>" +
      "      </div>" +
      "    </div>" +
      renderEnareAdhesionChartSvg(states) +
      '    <div class="table-wrap">' +
      '      <table class="data-table">' +
      "        <thead><tr><th>Região</th><th>Total UFs</th><th>Total / Majoritária</th><th>Mista</th><th>Parcial</th><th>Locais Mapeados</th></tr></thead>" +
      "        <tbody>" + regSummaryRows + "</tbody>" +
      "      </table>" +
      "    </div>" +
      "  </section>" +
      '  <section class="panel">' +
      '    <div class="panel-header">' +
      "      <div>" +
      '        <span class="hero-kicker">VARREDURA NACIONAL COMPLETA · 26 ESTADOS + DISTRITO FEDERAL</span>' +
      "        <h3>Tabela Completa por Estado: Processos, Bancas e Editais (" + filtered.length + " de " + states.length + " UFs)</h3>" +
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
      "        <thead><tr><th>UF / Estado</th><th>Locais</th><th>Principais Processos (2020–2026)</th><th>Adesão ENARE</th><th>Bancas &amp; Trocas (2020–2026)</th><th>Mudanças nos Editais</th><th>Status Ciclos (2020–2026)</th><th>Fontes / Portais Oficiais</th><th>Mapa</th></tr></thead>" +
      "        <tbody>" + rowsHtml + "</tbody>" +
      "      </table>" +
      "    </div>" +
      "  </section>" +
      (function () {
        var cfmUfs = Array.isArray(obs.cfm2026ByUf) ? obs.cfm2026ByUf : [];
        if (!cfmUfs.length) return "";
        var qUf = String(stateQuery || "").trim().toLowerCase();
        var filteredCfm = cfmUfs.filter(function (u) {
          if (selectedStateRegion !== "all" && u.region !== selectedStateRegion) return false;
          if (!qUf) return true;
          var hay = (u.uf + " " + u.name + " " + u.region).toLowerCase();
          return hay.indexOf(qUf) !== -1;
        });
        var cfmMeta = obs.specialtyDemographicsMeta || {};
        var fmtPtDec = formatDecPt;
        var cfmRows = filteredCfm.map(function (u) {
          return (
            "<tr>" +
            '  <td><span class="res-obs-uf-badge">' + esc(u.uf) + "</span> <strong>" + esc(u.name) + '</strong><div class="small-txt muted">' + esc(u.region) + "</div></td>" +
            '  <td class="small-txt">' + esc(formatInt(u.totalMedicos)) + "</td>" +
            '  <td class="small-txt"><strong>' + esc(formatInt(u.totalEspecialistas)) + "</strong> (" + esc(u.pctEspecialistas) + "%)</td>" +
            '  <td class="small-txt">' + esc(fmtPtDec(u.densityPer100k, 1)) + "</td>" +
            '  <td class="small-txt">' + esc(u.capitalsPct) + "%</td>" +
            '  <td class="small-txt">' + esc(fmtPtDec(u.meanAge, 1)) + " anos</td>" +
            '  <td class="small-txt">' + esc(fmtPtDec(u.meanYearsGraduated, 1)) + " anos</td>" +
            '  <td class="small-txt">' + esc(fmtPtDec(u.meanLinks, 1)) + "</td>" +
            '  <td class="small-txt">' + esc(fmtPtDec(u.femalePct, 1)) + "% F / " + esc(fmtPtDec(u.malePct, 1)) + "% M</td>" +
            "</tr>"
          );
        }).join("");
        if (!cfmRows) {
          cfmRows = '<tr><td colspan="9" class="muted">Nenhuma UF encontrada para o filtro atual.</td></tr>';
        }
        return (
          '  <section class="panel">' +
          '    <div class="panel-header">' +
          "      <div>" +
          '        <span class="hero-kicker">DEMOGRAFIA MÉDICA CFM 2026 · EDIÇÃO 30 (15/12/2026)</span>' +
          "        <h3>Demografia Médica CFM 2026 por Unidade da Federação (" + filteredCfm.length + " de " + cfmUfs.length + " UFs)</h3>" +
          '        <p class="muted small-txt">Total Brasil: <strong>' + esc(formatInt(cfmMeta.totalMedicos || 607386)) + " médicos</strong> · <strong>" + esc(formatInt(cfmMeta.totalEspecialistas || 324387)) + " especialistas (" + esc(cfmMeta.pctEspecialistas || 53) + "%)</strong> · Densidade: " + esc(cfmMeta.densityTotalPer1000 || "2,85") + "/1.000 hab · Idade média: " + esc(cfmMeta.meanAgeEspecialistas || "49,0") + " anos · Vínculos (CNES jun/2025): " + esc(cfmMeta.meanLinksTotal || "1,6") + ".</p>" +
          "      </div>" +
          (cfmMeta.cfm2026Url
            ? '<a class="btn btn-ghost btn-sm" href="' + esc(cfmMeta.cfm2026Url) + '" target="_blank" rel="noopener noreferrer">Abrir Edição 30 (CFM) ↗</a>'
            : "") +
          "    </div>" +
          renderCfmStatesChartSvg(filteredCfm) +
          '    <div class="table-wrap">' +
          '      <table class="data-table">' +
          "        <thead><tr><th>UF / Estado</th><th>Total Médicos</th><th>Especialistas RQE (%)</th><th>Dens./100 mil hab</th><th>% Capital</th><th>Idade Média</th><th>Tempo Formado</th><th>Média Vínculos</th><th>Sexo (F / M)</th></tr></thead>" +
          "        <tbody>" + cfmRows + "</tbody>" +
          "      </table>" +
          "    </div>" +
          "  </section>"
        );
      })() +
      "</div>"
    );
  }

  /* ==================== SUB-ABA 5: EDITAIS, BANCAS & ANULAÇÕES (TUDO EM TABELAS) ==================== */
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

    var ruleRows = scoringRules.map(function (rl) {
      return (
        "<tr>" +
        "  <td><strong>" + esc(rl.title) + "</strong></td>" +
        '  <td class="small-txt">' + esc(rl.exams) + "</td>" +
        '  <td class="small-txt muted">' + esc(rl.effect) + "</td>" +
        "</tr>"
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

    var causesRows = topCauses.map(function (c, idx) {
      return (
        "<tr>" +
        "  <td><strong>#" + (idx + 1) + "</strong></td>" +
        '  <td class="small-txt">' + esc(c) + "</td>" +
        "</tr>"
      );
    }).join("");

    var boardRows = boards.map(function (b) {
      var archText = (b.questionArchetypes || []).join(" • ");
      return (
        "<tr>" +
        "  <td><strong>" + esc(b.name) + '</strong><div class="small-txt muted">' + esc(b.scope) + "</div></td>" +
        '  <td class="small-txt">' + esc(b.format) + "</td>" +
        '  <td class="small-txt">' + esc(archText) + "</td>" +
        '  <td class="small-txt">' + esc(b.pitfalls) + "</td>" +
        '  <td class="small-txt muted">' + esc(b.studyAlignment) + "</td>" +
        "</tr>"
      );
    }).join("");

    var douCardsHtml = "";
    var dou = obs.douProResidenciaSummary || null;
    var douHtml = "";
    if (dou) {
      douCardsHtml = (dou.highlights || []).map(function (h, idx) {
        return '<div class="res-highlight-card"><span class="res-highlight-num">#' + (idx + 1) + '</span><p class="small-txt">' + esc(h) + "</p></div>";
      }).join("");
      douHtml =
        '  <section class="panel">' +
        '    <div class="panel-header">' +
        "      <div>" +
        '        <span class="hero-kicker">DIÁRIO OFICIAL DA UNIÃO · CNRM &amp; PRÓ-RESIDÊNCIA (2020–2026)</span>' +
        "        <h3>" + esc(dou.title) + "</h3>" +
        "      </div>" +
        "    </div>" +
        '    <div class="didactic-lead res-obs-lead" style="margin-bottom:14px">' + formatObsTextHtml(dou.summary || "") + "</div>" +
        (douCardsHtml
          ? '<div class="small-txt muted" style="margin-bottom:8px"><strong>Marco Oficial DOU / CNRM / Pró-Residência (2020–2026)</strong></div>' +
            '<div class="res-highlight-grid">' + douCardsHtml + "</div>"
          : "") +
        "  </section>";
    }

    var regTimelineCardsHtml = regTimeline.map(function (r) {
      return (
        '<div class="res-timeline-card">' +
        '  <span class="res-year-pill">' + esc(r.period) + "</span>" +
        '  <div class="res-timeline-card-body"><strong>' + esc(r.framework) + '</strong><p class="small-txt muted">' + esc(r.keyChanges) + "</p></div>" +
        "</div>"
      );
    }).join("");

    var causesCardsHtml = topCauses.map(function (c, idx) {
      return '<div class="res-distractor-card"><span class="res-distractor-num">Motivo #' + (idx + 1) + '</span><p class="small-txt">' + esc(c) + "</p></div>";
    }).join("");

    var boardCardsHtml = boards.map(function (b) {
      var archChips = (b.questionArchetypes || []).map(function (a) {
        return '<span class="res-spec-mod-badge">' + esc(a) + "</span>";
      }).join("");
      return (
        '<div class="res-dossier-card res-board-card">' +
        '  <div class="res-topic-scan-head"><strong>' + esc(b.name) + '</strong><span class="badge">' + esc(b.scope) + "</span></div>" +
        '  <div class="small-txt muted">' + esc(b.format) + "</div>" +
        '  <div class="res-spec-header-meta">' + archChips + "</div>" +
        '  <div class="res-board-pitfall small-txt"><strong>Armadilha:</strong> ' + esc(b.pitfalls) + "</div>" +
        '  <div class="small-txt muted"><strong>5º Período:</strong> ' + esc(b.studyAlignment) + "</div>" +
        "</div>"
      );
    }).join("");

    return (
      '<div class="res-obs-stack">' +
      douHtml +
      (regTimelineCardsHtml
        ? '  <section class="panel">' +
          '    <div class="panel-header">' +
          "      <div>" +
          '        <span class="hero-kicker">EVOLUÇÃO NORMATIVA DOS EDITAIS · 2020–2026</span>' +
          "        <h3>Linha do Tempo Normativa: CNRM nº 2/2015 → nº 17/2022 → nº 3/2025 &amp; nº 4/2026</h3>" +
          "      </div>" +
          "    </div>" +
          '    <div class="res-year-timeline">' + regTimelineCardsHtml + "</div>" +
          "  </section>"
        : "") +
      (transRows
        ? '  <section class="panel">' +
          '    <div class="panel-header">' +
          "      <div>" +
          '        <span class="hero-kicker">TROCAS DE BANCA &amp; MIGRAÇÕES · 2020–2026</span>' +
          "        <h3>Tabela de Mudanças de Bancas Organizadoras e Centralização no ENARE/ENAMED</h3>" +
          "      </div>" +
          "    </div>" +
          (function () {
            var sf = global.StudyFormatters;
            if (!sf || typeof sf.buildStackedBarChartSvg !== "function" || !transitions.length) return "";
            var enareCnt = 0, localCnt = 0;
            for (var ti = 0; ti < transitions.length; ti++) {
              var curTxt = String((transitions[ti] && transitions[ti].current2026) || "");
              if (/enare|enamed/i.test(curTxt)) enareCnt++;
              else localCnt++;
            }
            return '<div style="margin-bottom:12px">' + sf.buildStackedBarChartSvg({
              title: "Destino das Migrações de Banca (2020–2026)",
              svgClass: "res-trans-sphere-svg",
              ariaLabel: "Proporção de migrações de banca para ENARE/ENAMED vs banca própria",
              segments: [
                { label: "Migraram / Integraram ENARE ou ENAMED", value: enareCnt, color: "var(--primary)" },
                { label: "Mantêm Banca Própria / Regional", value: localCnt, color: "var(--warn)" }
              ],
              height: 20
            }) + "</div>";
          })() +
          '    <div class="table-wrap"><table class="data-table"><thead><tr><th>Certame / Instituição</th><th>2020–2022</th><th>Transição (2023–2025)</th><th>Ciclo Atual (2026/27)</th><th>Impacto Prático na Prova</th></tr></thead><tbody>' + transRows + "</tbody></table></div>" +
          "  </section>"
        : "") +
      (recordRows
        ? '  <section class="panel">' +
          '    <div class="panel-header">' +
          "      <div>" +
          '        <span class="hero-kicker">AUDITORIA DE RECURSOS, ANULAÇÕES &amp; GABARITOS DEFINITIVOS</span>' +
          "        <h3>Regras Oficiais (TQV/TRI) &amp; Questões Anuladas / Mudanças de Gabarito (2022–2026/27)</h3>" +
          "      </div>" +
          "    </div>" +
          renderAnnulmentsChartSvg(records) +
          (ruleRows
            ? '<div class="table-wrap" style="margin-bottom:14px"><table class="data-table"><thead><tr><th>Regra Oficial</th><th>Onde se Aplica</th><th>Efeito no Cálculo da Nota</th></tr></thead><tbody>' + ruleRows + "</tbody></table></div>"
            : "") +
          '    <div class="table-wrap"><table class="data-table"><thead><tr><th>Exame / Banca</th><th>Ciclo</th><th>Anuladas / TRI</th><th>Mudança de Gabarito</th><th>Impacto na Nota</th><th>Observação Auditada</th></tr></thead><tbody>' + recordRows + "</tbody></table></div>" +
          (causesCardsHtml
            ? '<div class="small-txt muted" style="margin:14px 0 8px"><strong>Principais Motivos de Anulação e Alteração de Gabarito em Editais</strong></div>' +
              '<div class="res-distractor-grid">' + causesCardsHtml + "</div>"
            : "") +
          "  </section>"
        : "") +
      (boardRows
        ? '  <section class="panel">' +
          '    <div class="panel-header">' +
          "      <div>" +
          '        <span class="hero-kicker">PERFIL COMPARATIVO DAS BANCAS ORGANIZADORAS (' + boards.length + " PRINCIPAIS BANCAS)</span>" +
          "        <h3>Matriz Tabular Completa de Bancas, Arquétipos de Questões, Armadilhas &amp; Conexão 5º Período</h3>" +
          "      </div>" +
          "    </div>" +
          '    <div class="res-board-cards-grid">' + boardCardsHtml + "</div>" +
          '    <details class="didactic-drawer" style="margin-top:12px">' +
          "      <summary>Ver tabela comparativa compacta das " + boards.length + " bancas</summary>" +
          '      <div class="table-wrap"><table class="data-table"><thead><tr><th>Banca &amp; Abrangência</th><th>Formato</th><th>Modelos de Questões Mais Repetidos</th><th>Principal Armadilha</th><th>Conexão com seu 5º Período</th></tr></thead><tbody>' + boardRows + "</tbody></table></div>" +
          "    </details>" +
          "  </section>"
        : "") +
      "</div>"
    );
  }

  /* ==================== SUB-ABA 6: RELATÓRIO GERAL & META 90% ==================== */
  function renderRelatorioTab(obs) {
    var rep = obs.globalReport || {};
    var meth = obs.methodology || {};
    var macroCards = (rep.trends2020_2026 || []).map(function (t, idx) {
      return '<div class="res-highlight-card"><span class="res-highlight-num">Tendência #' + (idx + 1) + '</span><p class="small-txt">' + esc(t) + "</p></div>";
    }).join("");
    var sourcesCards = (meth.sources || []).map(function (s, idx) {
      return '<div class="res-mini-list-card"><strong>' + (idx + 1) + '.</strong> <span class="small-txt">' + esc(s) + "</span></div>";
    }).join("");
    var caveatsCards = (meth.caveats || []).map(function (c, idx) {
      return '<div class="res-mini-list-card"><strong>' + (idx + 1) + '.</strong> <span class="small-txt muted">' + esc(c) + "</span></div>";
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
      '    <div class="didactic-lead res-obs-lead" style="margin-bottom:14px">' + formatObsTextHtml(rep.executiveSummary || "") + "</div>" +
      (macroCards
        ? '<div class="small-txt muted" style="margin-bottom:8px"><strong>5 Macro-Tendências Validadas no Ciclo 2020–2026</strong></div>' +
          '<div class="res-trend-cards" style="margin-bottom:14px">' + macroCards + "</div>"
        : "") +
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
      renderAnnualCalendarVisual(rep.annualCalendar || []) +
      "  </section>" +
      '  <section class="panel">' +
      '    <div class="panel-header">' +
      "      <div>" +
      '        <span class="hero-kicker">TRANSPARÊNCIA METODOLÓGICA &amp; FONTES OFICIAIS</span>' +
      "        <h3>Fontes Institucionais Consultadas &amp; Ressalvas Estatísticas</h3>" +
      "      </div>" +
      "    </div>" +
      '    <p class="small-txt muted">' + esc(meth.summary || "") + "</p>" +
      '    <div class="res-dossier-grid-2" style="margin-top:12px">' +
      '      <div><h4 class="res-subtable-title">Fontes Institucionais &amp; Bancas Oficiais</h4><div class="res-mini-list-grid">' + sourcesCards + "</div></div>" +
      '      <div><h4 class="res-subtable-title">Ressalvas Metodológicas de Leitura</h4><div class="res-mini-list-grid">' + caveatsCards + "</div></div>" +
      "    </div>" +
      "  </section>" +
      "</div>"
    );
  }

  /* ==================== BINDINGS ==================== */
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

    var obsMaxBtns = container.querySelectorAll("[data-maximize-obs]");
    for (i = 0; i < obsMaxBtns.length; i++) {
      obsMaxBtns[i].addEventListener("click", function () {
        var elId = this.getAttribute("data-maximize-obs");
        var el = elId ? document.getElementById(elId) : null;
        var title = this.getAttribute("data-maximize-title") || "Observatório Residência BR";
        if (el && global.StudyEngine && typeof global.StudyEngine.openMaximizeModal === "function") {
          global.StudyEngine.openMaximizeModal(title, el);
        }
      });
    }

    var panCatJump = container.querySelectorAll("[data-pan-cat-jump]");
    for (i = 0; i < panCatJump.length; i++) {
      panCatJump[i].addEventListener("click", function () {
        selectedCategory = this.getAttribute("data-pan-cat-jump") || "all";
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

    var panReg = container.querySelector("#obs-pan-reg");
    if (panReg) {
      panReg.addEventListener("change", function () {
        selectedRegion = this.value || "all";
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
        saveUiState();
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
        saveUiState();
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

    var openAtualizBtn = container.querySelector("#obs-open-atualizacoes");
    if (openAtualizBtn) {
      openAtualizBtn.addEventListener("click", function () {
        if (global.StudyEngine && typeof global.StudyEngine.openPlugin === "function") {
          global.StudyEngine.openPlugin("atualizacoes_referencias");
        }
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
      focusedInstitutionId = pn.institutionId || "";
      saveUiState();
      render(container, api);
    };

    var openUfInFolder = function (uf) {
      if (!uf) return;
      activeSubTab = "mapa";
      folderStateUf = uf;
      focusedInstitutionId = "";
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
      folderProcessId = chosenPin ? chosenPin.processId : (uf === "BR" ? "forcas_armadas" : "");
      saveUiState();
      render(container, api);
    };

    var openInstitutionTarget = function (iid, scrollToDossier) {
      var targetInst = findInstitutionById(obsRef, iid);
      if (!targetInst) return;
      activeSubTab = "mapa";
      focusedInstitutionId = targetInst.id;
      folderStateUf = targetInst.uf;
      folderProcessId = targetInst.linkedProcessId;
      var pins = Array.isArray(mapDataRef && mapDataRef.pins) ? mapDataRef.pins : [];
      var matchP = null;
      for (var pi = 0; pi < pins.length; pi++) {
        if (pins[pi] && (pins[pi].institutionId === targetInst.id || (pins[pi].processId === targetInst.linkedProcessId && pins[pi].uf === targetInst.uf))) {
          matchP = pins[pi];
          if (pins[pi].institutionId === targetInst.id) break;
        }
      }
      folderPinId = matchP ? matchP.id : "";
      saveUiState();
      render(container, api);
      if (scrollToDossier) {
        var dAnchor = container.querySelector("#obs-subpasta-dossier");
        scrollObsTarget(dAnchor || container.querySelector("#obs-map-anchor"));
      }
    };

    var folderInstBtns = container.querySelectorAll("[data-folder-inst]");
    for (i = 0; i < folderInstBtns.length; i++) {
      folderInstBtns[i].addEventListener("click", function () {
        openInstitutionTarget(this.getAttribute("data-folder-inst"), false);
      });
    }

    var openInstBtns = container.querySelectorAll("[data-open-inst]");
    for (i = 0; i < openInstBtns.length; i++) {
      openInstBtns[i].addEventListener("click", function () {
        openInstitutionTarget(this.getAttribute("data-open-inst"), true);
      });
    }

    var instSph = container.querySelector("#obs-inst-sphere");
    if (instSph) {
      instSph.addEventListener("change", function () {
        instCatalogSphereFilter = this.value || "all";
        saveUiState();
        render(container, api);
      });
    }

    var instUfEl = container.querySelector("#obs-inst-uf");
    if (instUfEl) {
      instUfEl.addEventListener("change", function () {
        instCatalogUfFilter = this.value || "all";
        saveUiState();
        render(container, api);
      });
    }

    function bindCaretSearch(selector, setter) {
      var inputEl = container.querySelector(selector);
      if (!inputEl) return;
      inputEl.addEventListener("input", function () {
        setter(this.value || "");
        var pos = this.selectionStart;
        saveUiState();
        render(container, api);
        var nextInput = container.querySelector(selector);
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

    bindCaretSearch("#obs-inst-search", function (val) { instCatalogQuery = val; });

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

    var mapModEl = container.querySelector("#obs-map-modality");
    if (mapModEl) {
      mapModEl.addEventListener("change", function () {
        selectedMapModality = this.value || "all";
        saveUiState();
        render(container, api);
      });
    }

    var mapStatusEl = container.querySelector("#obs-map-status");
    if (mapStatusEl) {
      mapStatusEl.addEventListener("change", function () {
        selectedMapStatus = this.value || "all";
        saveUiState();
        render(container, api);
      });
    }

    var openRadarBtns = container.querySelectorAll("[data-open-proc-radar]");
    for (i = 0; i < openRadarBtns.length; i++) {
      openRadarBtns[i].addEventListener("click", function () {
        var pid = this.getAttribute("data-open-proc-radar") || "";
        var puf = this.getAttribute("data-open-proc-uf") || "BR";
        if (!pid) return;
        activeSubTab = "mapa";
        folderStateUf = puf;
        folderProcessId = pid;
        folderPinId = "";
        focusedInstitutionId = "";
        saveUiState();
        render(container, api);
        scrollObsTarget(container.querySelector("#obs-dos-radar") || container.querySelector("#obs-subpasta-dossier"));
      });
    }

    var radarTabBtns = container.querySelectorAll("[data-radar-subtab]");
    for (i = 0; i < radarTabBtns.length; i++) {
      radarTabBtns[i].addEventListener("click", function () {
        var nextKey = this.getAttribute("data-radar-subtab") || "oficial";
        activeRadarSubTab = nextKey;
        var allTabs = container.querySelectorAll("[data-radar-subtab]");
        for (var tj = 0; tj < allTabs.length; tj++) {
          var isAct = allTabs[tj] === this;
          allTabs[tj].classList.toggle("is-active", isAct);
          allTabs[tj].setAttribute("aria-selected", isAct ? "true" : "false");
        }
        var allPanels = container.querySelectorAll("[data-radar-panel]");
        for (var pj = 0; pj < allPanels.length; pj++) {
          allPanels[pj].hidden = allPanels[pj].getAttribute("data-radar-panel") !== nextKey;
        }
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
        scrollObsTarget(anchor);
      });
    }

    var scrollMapBtn = container.querySelector("#obs-scroll-map");
    if (scrollMapBtn) {
      scrollMapBtn.addEventListener("click", function () {
        scrollObsTarget(container.querySelector("#obs-map-anchor"));
      });
    }

    bindCaretSearch("#obs-map-search", function (val) { mapSearch = val; });

    var resetMapSelection = function () {
      folderStateUf = "";
      folderPinId = "";
      folderProcessId = "";
      focusedInstitutionId = "";
      selectedMapRegion = "all";
      mapSearch = "";
      saveUiState();
      render(container, api);
    };

    var mapBackBtns = container.querySelectorAll("[data-map-back]");
    for (i = 0; i < mapBackBtns.length; i++) {
      mapBackBtns[i].addEventListener("click", resetMapSelection);
    }

    var mapZoomResetBtns = container.querySelectorAll("[data-map-zoom-reset]");
    for (i = 0; i < mapZoomResetBtns.length; i++) {
      mapZoomResetBtns[i].addEventListener("click", resetMapSelection);
    }

    var specGroupBtns = container.querySelectorAll("[data-spec-group]");
    for (i = 0; i < specGroupBtns.length; i++) {
      specGroupBtns[i].addEventListener("click", function () {
        specGroupFilter = this.getAttribute("data-spec-group") || "all";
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
        var openMap = this.getAttribute("data-live-open-map") === "1";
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
        if (openMap) activeSubTab = "mapa";
        folderProcessId = pid;
        focusedInstitutionId = "";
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

    var spCatBtns = container.querySelectorAll("[data-sp-cat]");
    for (i = 0; i < spCatBtns.length; i++) {
      spCatBtns[i].addEventListener("click", function () {
        specCatFilter = this.getAttribute("data-sp-cat") || "all";
        saveUiState();
        render(container, api);
      });
    }

    var obsJumpBtns = container.querySelectorAll("[data-obs-jump]");
    for (i = 0; i < obsJumpBtns.length; i++) {
      obsJumpBtns[i].addEventListener("click", function () {
        var tid = this.getAttribute("data-obs-jump") || "";
        if (!tid) return;
        if (collapsedObsSections[tid]) {
          delete collapsedObsSections[tid];
          saveUiState();
          render(container, api);
        }
        scrollObsTarget(container.querySelector("#" + tid));
      });
    }

    var toggleHoiBtns = container.querySelectorAll("[data-obs-toggle-hoi]");
    for (i = 0; i < toggleHoiBtns.length; i++) {
      toggleHoiBtns[i].addEventListener("click", function () {
        hideOtherInsts = !hideOtherInsts;
        saveUiState();
        render(container, api);
      });
    }
    var toggleHopBtns = container.querySelectorAll("[data-obs-toggle-hop]");
    for (i = 0; i < toggleHopBtns.length; i++) {
      toggleHopBtns[i].addEventListener("click", function () {
        hideOtherPins = !hideOtherPins;
        saveUiState();
        render(container, api);
      });
    }
    var pinInstBtns = container.querySelectorAll("[data-pin-inst]");
    for (i = 0; i < pinInstBtns.length; i++) {
      pinInstBtns[i].addEventListener("click", function (e) {
        e.stopPropagation();
        var pid = this.getAttribute("data-pin-inst") || "";
        if (!pid) return;
        var idx = selectedInstIds.indexOf(pid);
        if (idx >= 0) selectedInstIds.splice(idx, 1);
        else selectedInstIds.push(pid);
        saveUiState();
        render(container, api);
      });
    }
    var pinMapBtns = container.querySelectorAll("[data-pin-map-edital]");
    for (i = 0; i < pinMapBtns.length; i++) {
      pinMapBtns[i].addEventListener("click", function (e) {
        e.stopPropagation();
        var pid = this.getAttribute("data-pin-map-edital") || "";
        if (!pid) return;
        var idx = selectedPinIds.indexOf(pid);
        if (idx >= 0) selectedPinIds.splice(idx, 1);
        else selectedPinIds.push(pid);
        saveUiState();
        render(container, api);
      });
    }
    var secToggleBtns = container.querySelectorAll("[data-obs-sec-toggle]");
    for (i = 0; i < secToggleBtns.length; i++) {
      secToggleBtns[i].addEventListener("click", function () {
        var sid = this.getAttribute("data-obs-sec-toggle") || "";
        if (!sid) return;
        if (collapsedObsSections[sid]) delete collapsedObsSections[sid];
        else collapsedObsSections[sid] = true;
        saveUiState();
        render(container, api);
      });
    }
    var secAllBtns = container.querySelectorAll("[data-obs-sec-all]");
    for (i = 0; i < secAllBtns.length; i++) {
      secAllBtns[i].addEventListener("click", function () {
        var act = this.getAttribute("data-obs-sec-all");
        var scope = this.getAttribute("data-obs-sec-scope");
        var ids = scope === "sp"
          ? ["obs-sp-s1", "obs-sp-s2", "obs-sp-s3", "obs-sp-s4", "obs-sp-s5", "obs-sp-s6"]
          : ["obs-dos-radar", "obs-dos-guia", "obs-dos-fases", "obs-dos-s1", "obs-dos-s2", "obs-dos-s3", "obs-dos-s4", "obs-dos-s5", "obs-dos-s6", "obs-dos-s7"];
        for (var j = 0; j < ids.length; j++) {
          if (act === "collapse") collapsedObsSections[ids[j]] = true;
          else delete collapsedObsSections[ids[j]];
        }
        saveUiState();
        render(container, api);
      });
    }

    var spItemBtns = container.querySelectorAll("[data-select-spec]");
    for (i = 0; i < spItemBtns.length; i++) {
      spItemBtns[i].addEventListener("click", function () {
        var spid = this.getAttribute("data-select-spec") || "";
        if (spid) selectedSpecialtyId = spid;
        saveUiState();
        render(container, api);
        scrollObsTarget(container.querySelector("#obs-spec-detail"));
      });
    }

    var spSelectEl = container.querySelector("#obs-sp-select");
    if (spSelectEl) {
      spSelectEl.addEventListener("change", function () {
        if (this.value) selectedSpecialtyId = this.value;
        saveUiState();
        render(container, api);
      });
    }

    var mapSpecEl = container.querySelector("#obs-map-specialty");
    if (mapSpecEl) {
      mapSpecEl.addEventListener("change", function () {
        selectedMapSpecialty = this.value || "";
        folderStateUf = "";
        folderPinId = "";
        folderProcessId = "";
        focusedInstitutionId = "";
        saveUiState();
        render(container, api);
      });
    }

    var mapSpecClearBtns = container.querySelectorAll("[data-map-spec-clear]");
    for (i = 0; i < mapSpecClearBtns.length; i++) {
      mapSpecClearBtns[i].addEventListener("click", function () {
        selectedMapSpecialty = "";
        saveUiState();
        render(container, api);
      });
    }

    var mapApplySpecBtns = container.querySelectorAll("[data-map-apply-spec]");
    for (i = 0; i < mapApplySpecBtns.length; i++) {
      mapApplySpecBtns[i].addEventListener("click", function () {
        var targetId = this.getAttribute("data-map-apply-spec") || "";
        if (!targetId) return;
        selectedMapSpecialty = targetId;
        mapSearch = "";
        folderStateUf = "";
        folderPinId = "";
        saveUiState();
        render(container, api);
      });
    }

    var openSpecProfBtns = container.querySelectorAll("[data-open-spec-profile]");
    for (i = 0; i < openSpecProfBtns.length; i++) {
      openSpecProfBtns[i].addEventListener("click", function () {
        var targetId = this.getAttribute("data-open-spec-profile") || "";
        if (!targetId) return;
        activeSubTab = "especialidades";
        selectedSpecialtyId = targetId;
        specCatFilter = "all";
        saveUiState();
        render(container, api);
        scrollObsTarget(container.querySelector("#obs-spec-detail"));
      });
    }

    var openSpecMapBtns = container.querySelectorAll("[data-open-spec-map]");
    for (i = 0; i < openSpecMapBtns.length; i++) {
      openSpecMapBtns[i].addEventListener("click", function () {
        var targetId = this.getAttribute("data-open-spec-map") || "";
        if (!targetId) return;
        activeSubTab = "mapa";
        selectedMapSpecialty = targetId;
        selectedMapRegion = "all";
        mapSearch = "";
        folderStateUf = "";
        folderPinId = "";
        saveUiState();
        render(container, api);
        scrollObsTarget(container.querySelector("#obs-map-anchor"));
      });
    }

    var openSpecMapUfBtns = container.querySelectorAll("[data-open-spec-map-uf]");
    for (i = 0; i < openSpecMapUfBtns.length; i++) {
      openSpecMapUfBtns[i].addEventListener("click", function () {
        var parts = String(this.getAttribute("data-open-spec-map-uf") || "").split("|");
        if (parts.length < 2) return;
        activeSubTab = "mapa";
        selectedMapSpecialty = parts[0];
        folderStateUf = parts[1];
        folderPinId = "";
        folderProcessId = "";
        focusedInstitutionId = "";
        selectedMapRegion = "all";
        mapSearch = "";
        saveUiState();
        render(container, api);
        scrollObsTarget(container.querySelector("#obs-map-anchor"));
      });
    }

    bindCaretSearch("#obs-sp-search", function (val) { specialtySearchQuery = val; });

    var jumpV27Btn = container.querySelector("#obs-jump-v27");
    if (jumpV27Btn) {
      jumpV27Btn.addEventListener("click", function () {
        activeSubTab = "vagas2027";
        saveUiState();
        render(container, api);
      });
    }

    var openV27SpecBtns = container.querySelectorAll("[data-open-v27-spec]");
    for (i = 0; i < openV27SpecBtns.length; i++) {
      openV27SpecBtns[i].addEventListener("click", function () {
        var spName = this.getAttribute("data-open-v27-spec") || "all";
        activeSubTab = "vagas2027";
        v27SpecFilter = spName;
        v27RegionFilter = "all";
        v27UfFilter = "all";
        v27Query = "";
        saveUiState();
        render(container, api);
        scrollObsTarget(container.querySelector("#obs-v27-s2"));
      });
    }

    var v27RegEl = container.querySelector("#v27-reg");
    if (v27RegEl) {
      v27RegEl.addEventListener("change", function () {
        v27RegionFilter = this.value || "all";
        saveUiState();
        render(container, api);
      });
    }
    var v27UfEl = container.querySelector("#v27-uf");
    if (v27UfEl) {
      v27UfEl.addEventListener("change", function () {
        v27UfFilter = this.value || "all";
        saveUiState();
        render(container, api);
      });
    }
    var v27NatEl = container.querySelector("#v27-nat");
    if (v27NatEl) {
      v27NatEl.addEventListener("change", function () {
        v27NatureFilter = this.value || "all";
        saveUiState();
        render(container, api);
      });
    }
    var v27SpecEl = container.querySelector("#v27-spec");
    if (v27SpecEl) {
      v27SpecEl.addEventListener("change", function () {
        v27SpecFilter = this.value || "all";
        saveUiState();
        render(container, api);
      });
    }
    var v27StEl = container.querySelector("#v27-status");
    if (v27StEl) {
      v27StEl.addEventListener("change", function () {
        v27StatusFilter = this.value || "all";
        saveUiState();
        render(container, api);
      });
    }
    var v27Presets = container.querySelectorAll("[data-v27-preset]");
    for (i = 0; i < v27Presets.length; i++) {
      v27Presets[i].addEventListener("click", function () {
        var pr = this.getAttribute("data-v27-preset") || "reset";
        if (pr === "neuro_pub") {
          v27SpecFilter = "Neurocirurgia";
          v27NatureFilter = "publica";
          v27StatusFilter = "all";
          v27RegionFilter = "all";
          v27UfFilter = "all";
          v27Query = "";
        } else if (pr === "pub_only") {
          v27NatureFilter = "publica";
        } else if (pr === "cv_pub") {
          v27StatusFilter = "publicada";
        } else {
          v27RegionFilter = "all";
          v27UfFilter = "all";
          v27NatureFilter = "all";
          v27SpecFilter = "all";
          v27StatusFilter = "all";
          v27Query = "";
        }
        saveUiState();
        render(container, api);
      });
    }
    bindCaretSearch("#v27-search", function (val) { v27Query = val; });

    var v27CsvBtn = container.querySelector("#v27-export-csv");
    if (v27CsvBtn) {
      v27CsvBtn.addEventListener("click", function () {
        var obsNow = api && typeof api.getResidencyObservatory === "function" ? api.getResidencyObservatory() : null;
        var dbNow = obsNow && obsNow.vacancyDatabase2027;
        if (!dbNow || !Array.isArray(dbNow.structuredRecords13Cols)) return;
        var rowsNow = filterV27Records(dbNow.structuredRecords13Cols);
        var hdr = ["UF", "Cidade", "Regiao", "Instituicao_Hospital", "Natureza", "Processo_Banca", "Especialidade", "Modalidade", "Vagas_2027", "Vagas_2026", "Homologados_2027", "Candidato_Vaga", "Nota_Corte", "Data_Prova", "Link_Edital", "Link_Concorrencia", "Observacao"];
        var csvLines = [hdr.join(";")];
        for (var ci = 0; ci < rowsNow.length; ci++) {
          var r = rowsNow[ci];
          var vals = [
            r.uf, r.cidade, r.regiao, r.instituicaoHospital, r.natureza, r.processoBanca,
            r.especialidade, r.modalidade, r.vagas2027Label, r.vagas2026 == null ? "" : r.vagas2026,
            r.homologados2027 == null ? "" : r.homologados2027, r.candidatoVaga,
            r.notaCorteClassificacao, r.dataProva, r.linkEdital, r.linkConcorrencia, r.observacao
          ].map(function (cell) {
            return '"' + String(cell == null ? "" : cell).replace(/"/g, '""') + '"';
          });
          csvLines.push(vals.join(";"));
        }
        try {
          var blob = new Blob(["\uFEFF" + csvLines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
          var href = URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = href;
          a.download = "banco-vagas-editais-2027.csv";
          if (document.body && typeof document.body.appendChild === "function") document.body.appendChild(a);
          if (typeof a.click === "function") a.click();
          if (a.parentNode && typeof a.parentNode.removeChild === "function") a.parentNode.removeChild(a);
          setTimeout(function () { try { URL.revokeObjectURL(href); } catch (_e) {} }, 800);
        } catch (_err) {}
      });
    }

    var calcHom = container.querySelector("#v27-calc-homologados");
    var calcVag = container.querySelector("#v27-calc-vagas");
    var calcOut = container.querySelector("#v27-calc-out");
    function updateCvCalc() {
      if (!calcHom || !calcVag || !calcOut) return;
      var h = Number(calcHom.value || 0);
      var v = Number(calcVag.value || 0);
      if (!isFinite(h) || !isFinite(v) || v <= 0 || h < 0) {
        calcOut.textContent = "Informe valores válidos (vagas > 0).";
        return;
      }
      var res = h / v;
      calcOut.textContent = formatDecPt(res, 2) + " candidatos / vaga (" + formatInt(h) + " ÷ " + formatInt(v) + ")";
    }
    if (calcHom) calcHom.addEventListener("input", updateCvCalc);
    if (calcVag) calcVag.addEventListener("input", updateCvCalc);

    // v65: Eventos da sub-aba 2ª & 3ª Fases
    var fasesFilterBtns = container.querySelectorAll("[data-fases-filter]");
    for (i = 0; i < fasesFilterBtns.length; i++) {
      fasesFilterBtns[i].addEventListener("click", function () {
        fasesFilter = this.getAttribute("data-fases-filter") || "multi";
        saveUiState();
        render(container, api);
      });
    }
    bindCaretSearch("#obs-fases-search", function (val) { fasesSearch = val; });
    var fasesProcBtns = container.querySelectorAll("[data-fases-proc]");
    for (i = 0; i < fasesProcBtns.length; i++) {
      fasesProcBtns[i].addEventListener("click", function () {
        var pid = this.getAttribute("data-fases-proc") || "";
        if (pid) selectedFasesProcId = pid;
        saveUiState();
        render(container, api);
        scrollObsTarget(container.querySelector("#obs-fases-detail"));
      });
    }
    var fasesOpenMapBtns = container.querySelectorAll("[data-fases-open-map]");
    for (i = 0; i < fasesOpenMapBtns.length; i++) {
      fasesOpenMapBtns[i].addEventListener("click", function () {
        var pid = this.getAttribute("data-fases-open-map") || "";
        var puf = this.getAttribute("data-fases-uf") || "SP";
        if (!pid) return;
        activeSubTab = "mapa";
        folderProcessId = pid;
        folderStateUf = puf.split("/")[0] || "SP";
        focusedInstitutionId = "";
        folderPinId = "";
        var pins = Array.isArray(mapDataRef && mapDataRef.pins) ? mapDataRef.pins : [];
        for (var pi = 0; pi < pins.length; pi++) {
          if (pins[pi] && pins[pi].processId === pid) {
            folderStateUf = pins[pi].uf;
            folderPinId = pins[pi].id;
            break;
          }
        }
        saveUiState();
        render(container, api);
        scrollObsTarget(container.querySelector("#obs-dos-fases"));
      });
    }
  }

  function filterV27Records(records) {
    var nq = normalizeText(v27Query).trim();
    return (Array.isArray(records) ? records : []).filter(function (r) {
      if (!r) return false;
      if (v27RegionFilter !== "all" && r.regiao !== v27RegionFilter) return false;
      if (v27UfFilter !== "all" && r.uf !== v27UfFilter) return false;
      if (v27NatureFilter === "publica" && r.natureza !== "Pública") return false;
      if (v27NatureFilter === "mista" && r.natureza === "Pública") return false;
      if (v27SpecFilter !== "all" && r.especialidade !== v27SpecFilter) return false;
      if (v27StatusFilter !== "all" && r.statusConcorrencia !== v27StatusFilter) return false;
      if (!nq) return true;
      var hay = normalizeText([r.uf, r.cidade, r.instituicaoHospital, r.processoBanca, r.especialidade, r.observacao].join(" "));
      return hay.indexOf(nq) !== -1;
    });
  }

  function renderV27YoyChartSvg(hist) {
    var rows = (Array.isArray(hist) ? hist : []).filter(function (h) {
      return typeof h.vagas2026 === "number" && h.vagas2026 > 0 && typeof h.vagas2027 === "number" && h.vagas2027 > 0;
    });
    if (!rows.length) return "";
    var maxV = 100;
    var i;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].vagas2026 > maxV) maxV = rows[i].vagas2026;
      if (rows[i].vagas2027 > maxV) maxV = rows[i].vagas2027;
    }
    var W = 680, rowH = 44, padL = 185, padR = 96, padT = 10;
    var H = padT + rows.length * rowH + 14;
    var barArea = W - padL - padR;
    var bars = rows.map(function (rw, idx) {
      var y = padT + idx * rowH;
      var w26 = Math.max(4, (rw.vagas2026 / maxV) * barArea);
      var w27 = Math.max(4, (rw.vagas2027 / maxV) * barArea);
      var nm = rw.processo.length > 26 ? rw.processo.slice(0, 25) + "…" : rw.processo;
      return (
        '<text class="res-svg-row-lbl" x="' + (padL - 8) + '" y="' + (y + 24) + '" text-anchor="end">' + esc(nm) + "</text>" +
        '<rect class="res-svg-track-bg" x="' + padL + '" y="' + (y + 6) + '" width="' + barArea + '" height="11" rx="4"></rect>' +
        '<rect class="res-bar-specialists" x="' + padL + '" y="' + (y + 6) + '" width="' + w26.toFixed(1) + '" height="11" rx="4"></rect>' +
        '<text class="res-svg-val-lbl" x="' + (padL + barArea + 8) + '" y="' + (y + 15) + '" text-anchor="start">' + esc(formatInt(rw.vagas2026) + " (2026)") + "</text>" +
        '<rect class="res-svg-track-bg" x="' + padL + '" y="' + (y + 21) + '" width="' + barArea + '" height="11" rx="4"></rect>' +
        '<rect class="res-nat-bar-occ" x="' + padL + '" y="' + (y + 21) + '" width="' + w27.toFixed(1) + '" height="11" rx="4"></rect>' +
        '<text class="res-svg-val-lbl" x="' + (padL + barArea + 8) + '" y="' + (y + 30) + '" text-anchor="start">' + esc(formatInt(rw.vagas2027) + " (2027)") + "</text>"
      );
    }).join("");
    return (
      '<div class="res-nat-chart-wrap" style="margin-bottom:14px">' +
      "  <div><strong>Comparativo de Vagas: Ciclo 2026 × Ciclo 2027 (Editais com Quadro Numérico Divulgado)</strong></div>" +
      '  <div class="res-chart-legend">' +
      '    <span><i class="res-legend-swatch" style="background:var(--primary)"></i>Vagas 2026</span>' +
      '    <span><i class="res-legend-swatch" style="background:var(--ok)"></i>Vagas 2027</span>' +
      "  </div>" +
      '  <svg class="v27-yoy-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Comparativo de vagas entre 2026 e 2027">' +
      bars +
      "  </svg>" +
      "</div>"
    );
  }

  function renderVagas2027Tab(obs) {
    var db = obs && obs.vacancyDatabase2027;
    if (!db) {
      return '<div class="panel empty-state"><h3>Banco de Vagas &amp; Editais 2027 indisponível.</h3><p class="muted">Verifique se data/modules/banco_vagas_editais_2027.js está listado em data/manifest.js.</p></div>';
    }
    var sf = global.StudyFormatters;
    var meta = db.meta || {};
    var portals = Array.isArray(db.portalsDirectory2027) ? db.portalsDirectory2027 : [];
    var hist = Array.isArray(db.historicalComparison2020_2027) ? db.historicalComparison2020_2027 : [];
    var regDist = Array.isArray(db.regionalDistribution2027) ? db.regionalDistribution2027 : [];
    var allRecords = Array.isArray(db.structuredRecords13Cols) ? db.structuredRecords13Cols : [];
    var filteredRecords = filterV27Records(allRecords);

    var liveOk = 0, liveWarn = 0, liveOther = 0;
    var i;
    for (i = 0; i < portals.length; i++) {
      var hc = Number(portals[i].liveHttpStatus || 0);
      if (hc >= 200 && hc < 400) liveOk++;
      else if (hc === 401 || hc === 403) liveWarn++;
      else liveOther++;
    }

    var regionSvg = sf && typeof sf.buildHorizontalBarChartSvg === "function"
      ? sf.buildHorizontalBarChartSvg({
          title: "Distribuição das Vagas 2027 Confirmadas por Região",
          svgClass: "v27-region-svg",
          ariaLabel: "Distribuição regional de vagas confirmadas em editais 2027",
          items: regDist.filter(function (r) { return r.vagas2027Confirmed > 0 || r.portalsCount > 0; }).map(function (r) {
            return {
              label: r.region,
              value: r.vagas2027Confirmed,
              valueLabel: r.vagas2027Confirmed > 0 ? (formatInt(r.vagas2027Confirmed) + "v · " + r.portalsCount + "p") : (r.portalsCount + " portais"),
              color: r.vagas2027Confirmed > 0 ? "var(--primary)" : "var(--warn)"
            };
          }),
          labelWidth: 108,
          valueWidth: 106,
          heightPerRow: 26
        })
      : "";

    var statusDonutSvg = sf && typeof sf.buildDonutChartSvg === "function"
      ? sf.buildDonutChartSvg({
          title: "Status HTTP ao Vivo dos Portais 2027",
          svgClass: "v27-status-donut-svg",
          ariaLabel: "Status ao vivo dos portais oficiais 2027",
          segments: [
            { label: "Respondendo (2xx/3xx)", value: liveOk, color: "var(--ok)" },
            { label: "Protegido (401/403)", value: liveWarn, color: "var(--warn)" },
            { label: "Acompanhar / Instável", value: liveOther, color: "var(--err)" }
          ],
          centerLabel: String(portals.length),
          centerSub: "portais"
        })
      : "";

    var histRowsHtml = hist.map(function (h) {
      var dCls = "v27-delta-flat";
      if (typeof h.deltaPct === "number") {
        dCls = h.deltaPct > 0 ? "v27-delta-up" : (h.deltaPct < 0 ? "v27-delta-down" : "v27-delta-flat");
      }
      var deltaStr = h.delta2026to2027 + (typeof h.deltaPct === "number" ? " (" + (h.deltaPct > 0 ? "+" : "") + formatDecPt(h.deltaPct, 1) + "%)" : "");
      return (
        "<tr>" +
        "  <td><strong>" + esc(h.processo) + '</strong> <span class="res-obs-uf-badge">' + esc(h.uf) + "</span></td>" +
        '  <td class="small-txt">' + esc(h.natureza) + "</td>" +
        '  <td class="small-txt">' + esc(h.vagas2020_2023) + "</td>" +
        '  <td class="small-txt">' + esc(h.vagas2024 == null ? "N/D" : formatInt(h.vagas2024)) + "</td>" +
        '  <td class="small-txt">' + esc(h.vagas2025 == null ? "N/D" : formatInt(h.vagas2025)) + "</td>" +
        '  <td class="small-txt">' + esc(h.vagas2026 == null ? "N/D" : formatInt(h.vagas2026)) + "</td>" +
        '  <td class="small-txt"><strong>' + esc(h.vagas2027 == null ? "Aguard." : formatInt(h.vagas2027)) + "</strong></td>" +
        '  <td class="small-txt"><span class="' + dCls + '">' + esc(deltaStr) + "</span></td>" +
        '  <td class="small-txt">' + esc(h.concorrencia2027) + "</td>" +
        '  <td class="small-txt muted">' + esc(h.observacaoOficial) + "</td>" +
        "</tr>"
      );
    }).join("");

    // Distinct filter options
    var ufSet = {};
    var specSet = {};
    for (i = 0; i < allRecords.length; i++) {
      ufSet[allRecords[i].uf] = true;
      specSet[allRecords[i].especialidade] = true;
    }
    var ufOpts = ['<option value="all">Todas as UFs</option>'].concat(
      Object.keys(ufSet).sort().map(function (u) {
        return '<option value="' + esc(u) + '"' + (v27UfFilter === u ? " selected" : "") + ">" + esc(u) + "</option>";
      })
    ).join("");
    var specOpts = ['<option value="all">Todas as Especialidades</option>'].concat(
      Object.keys(specSet).sort().map(function (sp) {
        return '<option value="' + esc(sp) + '"' + (v27SpecFilter === sp ? " selected" : "") + ">" + esc(sp) + "</option>";
      })
    ).join("");

    var filteredChartHtml = "";
    if (sf && typeof sf.buildHorizontalBarChartSvg === "function" && filteredRecords.length) {
      var chartRows = filteredRecords.filter(function (r) {
        return (typeof r.vagas2027 === "number" && r.vagas2027 > 0) || (typeof r.vagas2026 === "number" && r.vagas2026 > 0);
      }).slice(0, 12).map(function (r) {
        var v = r.vagas2027 != null ? r.vagas2027 : r.vagas2026;
        var isRef = r.vagas2027 == null;
        return {
          label: r.uf + " · " + r.instituicaoHospital,
          value: v,
          valueLabel: v + (isRef ? "v (ref. 26)" : "v (2027)"),
          color: isRef ? "var(--warn)" : "var(--ok)"
        };
      });
      if (chartRows.length) {
        filteredChartHtml = sf.buildHorizontalBarChartSvg({
          title: "Distribuição das Vagas no Filtro Atual (Top " + chartRows.length + " · Verde=2027, Amarelo=Ref. 2026)",
          svgClass: "v27-filtered-svg",
          ariaLabel: "Gráfico das vagas filtradas no Banco 2027",
          items: chartRows,
          labelWidth: 196,
          valueWidth: 96,
          heightPerRow: 24
        });
      }
    }

    var recRowsHtml = filteredRecords.length
      ? filteredRecords.map(function (r) {
          var links = [];
          if (r.linkEdital) links.push('<a class="res-obs-src-link" href="' + esc(r.linkEdital) + '" target="_blank" rel="noopener noreferrer">Edital ↗</a>');
          if (r.linkConcorrencia) links.push('<a class="res-obs-src-link" href="' + esc(r.linkConcorrencia) + '" target="_blank" rel="noopener noreferrer">c/v ↗</a>');
          if (r.linkResultado) links.push('<a class="res-obs-src-link" href="' + esc(r.linkResultado) + '" target="_blank" rel="noopener noreferrer">Result. ↗</a>');
          var stBadge = r.statusConcorrencia === "publicada"
            ? '<span class="badge badge-ok">Publicada</span>'
            : (r.statusConcorrencia === "edital_aberto" ? '<span class="badge">Edital 2027</span>' : '<span class="badge">Acompanhar</span>');
          return (
            "<tr>" +
            '  <td class="small-txt"><span class="res-obs-uf-badge">' + esc(r.uf) + "</span> <strong>" + esc(r.cidade) + "</strong></td>" +
            '  <td class="small-txt"><strong>' + esc(r.instituicaoHospital) + '</strong><div class="muted">' + esc(r.natureza) + "</div></td>" +
            '  <td class="small-txt">' + esc(r.processoBanca) + "</td>" +
            '  <td class="small-txt"><strong>' + esc(r.especialidade) + '</strong><div class="muted">' + esc(r.modalidade) + "</div></td>" +
            '  <td class="small-txt"><strong>' + esc(r.vagas2027Label) + "</strong>" + (r.vagas2026 != null ? '<div class="muted">2026: ' + esc(r.vagas2026) + "v</div>" : "") + "</td>" +
            '  <td class="small-txt">' + esc(r.homologados2027 == null ? "N/D" : formatInt(r.homologados2027)) + "</td>" +
            '  <td class="small-txt"><strong>' + esc(r.candidatoVaga) + "</strong> " + stBadge + "</td>" +
            '  <td class="small-txt">' + esc(r.notaCorteClassificacao) + "</td>" +
            '  <td class="small-txt">' + esc(r.dataProva) + "</td>" +
            '  <td class="small-txt">' + (links.join(" · ") || "—") + "</td>" +
            "</tr>"
          );
        }).join("")
      : '<tr><td colspan="10" class="muted" style="text-align:center">Nenhum registro encontrado para os filtros selecionados.</td></tr>';

    var unifiedCardsHtml = portals.filter(function (p) { return p.group === "nacional_unificado"; }).map(function (p) {
      var httpOk = p.liveHttpStatus >= 200 && p.liveHttpStatus < 400;
      return (
        '<div class="res-dossier-card v27-portal-card">' +
        '  <div class="res-topic-scan-head"><strong>' + esc(p.processName) + '</strong><span class="badge ' + (httpOk ? "badge-ok" : "") + '">' + esc(p.liveHttpStatus ? ("HTTP " + p.liveHttpStatus) : "Monitorado") + "</span></div>" +
        '  <div class="small-txt"><strong>' + esc(p.institution) + "</strong> · " + esc(p.uf) + "</div>" +
        '  <div class="small-txt"><strong>Vagas 2027:</strong> ' + esc(p.vagas2027Label) + "</div>" +
        '  <div class="small-txt muted">' + esc(p.deadlineOrStatus) + "</div>" +
        (p.isMixedPublicPrivate ? '  <div><span class="res-spec-mod-badge">Misto — filtrar públicas no anexo</span></div>' : "") +
        '  <div class="res-spec-header-meta">' +
        (p.editalUrl ? '<a class="btn btn-primary btn-sm" href="' + esc(p.editalUrl) + '" target="_blank" rel="noopener noreferrer">Edital / Portal ↗</a>' : "") +
        (p.concorrenciaUrl ? '<a class="btn btn-ghost btn-sm" href="' + esc(p.concorrenciaUrl) + '" target="_blank" rel="noopener noreferrer">Concorrência ↗</a>' : "") +
        "  </div>" +
        "</div>"
      );
    }).join("");

    var cvHubCardsHtml = portals.filter(function (p) { return p.hasConcorrenciaLink; }).map(function (p) {
      return (
        '<div class="res-highlight-card">' +
        '  <span class="res-highlight-num">' + esc(p.uf) + " · c/v disponível</span>" +
        '  <div><strong>' + esc(p.processName) + "</strong></div>" +
        '  <p class="small-txt muted">' + esc(p.deadlineOrStatus) + "</p>" +
        '  <a class="res-obs-src-link" href="' + esc(p.concorrenciaUrl) + '" target="_blank" rel="noopener noreferrer">Abrir candidato/vaga ↗</a>' +
        "</div>"
      );
    }).join("");

    var regOrder = ["Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"];
    var stateDirHtml = regOrder.map(function (rn) {
      var list = portals.filter(function (p) { return p.group === "estadual_publico" && p.region === rn; });
      if (!list.length) return "";
      var cards = list.map(function (p) {
        var httpOk = p.liveHttpStatus >= 200 && p.liveHttpStatus < 400;
        return (
          '<div class="res-mini-list-card">' +
          '  <div class="res-topic-scan-head"><span><span class="res-obs-uf-badge">' + esc(p.uf) + "</span> <strong>" + esc(p.institution) + '</strong></span><span class="badge ' + (httpOk ? "badge-ok" : "") + '">' + esc(p.liveHttpStatus ? ("HTTP " + p.liveHttpStatus) : "OK") + "</span></div>" +
          '  <div class="small-txt muted">' + esc(p.city) + " · " + esc(p.vagas2027Label) + "</div>" +
          '  <div class="small-txt">' + (p.editalUrl ? '<a class="res-obs-src-link" href="' + esc(p.editalUrl) + '" target="_blank" rel="noopener noreferrer">Abrir portal ↗</a>' : "") +
          (p.concorrenciaUrl ? ' · <a class="res-obs-src-link" href="' + esc(p.concorrenciaUrl) + '" target="_blank" rel="noopener noreferrer">c/v ↗</a>' : "") + "</div>" +
          "</div>"
        );
      }).join("");
      return '<div style="margin-bottom:14px"><h4 class="res-subtable-title">Região ' + esc(rn) + " (" + list.length + " portais)</h4><div class=\"res-reg-cards-grid\">" + cards + "</div></div>";
    }).join("");

    return (
      '<div class="res-obs-stack">' +
      '  <section class="panel">' +
      '    <div class="panel-header">' +
      "      <div>" +
      '        <span class="hero-kicker">MONITORAMENTO AO VIVO · ' + esc(meta.updatedDate || "2026-12-29") + " · " + esc(meta.totalPortalsMonitored || portals.length) + " PORTAIS OFICIAIS</span>" +
      "        <h2>Banco de Vagas, Editais &amp; Concorrência — Ciclo 2027</h2>" +
      '        <p class="muted">Reúne os 6 processos nacionais/unificados, os portais públicos das 27 UFs, os 6 links diretos de candidato/vaga e o levantamento nacional público de <strong>Neurocirurgia 2027</strong> (com comparativo 2020–2027).</p>' +
      "      </div>" +
      "    </div>" +
      '    <div class="res-section-jump-bar" role="navigation" aria-label="Seções do Banco de Vagas 2027">' +
      '      <button type="button" class="chip-btn" data-obs-jump="obs-v27-s1">1. Gráficos &amp; Comparativo 2020–2027</button>' +
      '      <button type="button" class="chip-btn" data-obs-jump="obs-v27-s2">2. Banco 13 Colunas &amp; Neurocirurgia</button>' +
      '      <button type="button" class="chip-btn" data-obs-jump="obs-v27-s3">3. Portais Oficiais (6 Unif. + 27 UFs)</button>' +
      '      <button type="button" class="chip-btn" data-obs-jump="obs-v27-s4">4. Calculadora c/v &amp; Metodologia</button>' +
      "    </div>" +
      '    <div class="kpi-strip">' +
      '      <div class="kpi-card"><div class="kpi-val">' + esc(meta.totalUnifiedPortals || 6) + '</div><div class="kpi-lbl">Processos Nacionais &amp; Unificados</div></div>' +
      '      <div class="kpi-card"><div class="kpi-val">' + esc(meta.totalPortalsMonitored || portals.length) + '</div><div class="kpi-lbl">Portais Oficiais 2027 Monitorados</div></div>' +
      '      <div class="kpi-card"><div class="kpi-val">' + esc(liveOk) + '</div><div class="kpi-lbl">Respondendo HTTP 2xx/3xx ao vivo</div></div>' +
      '      <div class="kpi-card"><div class="kpi-val">' + esc((db.neurocirurgiaPublic2027 || []).length) + '</div><div class="kpi-lbl">Programas Públicos de Neurocirurgia</div></div>' +
      "    </div>" +
      "  </section>" +
      '  <section class="panel" id="obs-v27-s1">' +
      "    <h3>1. Distribuição Regional &amp; Comparativo Histórico de Vagas (2020–2027)</h3>" +
      '    <div class="res-chart-grid-2" style="margin:12px 0">' + regionSvg + statusDonutSvg + "</div>" +
      renderV27YoyChartSvg(hist) +
      '    <div class="callout callout-warn" style="margin:12px 0"><strong>Atenção a retificações (SUS-SP 2027):</strong> a VUNESP anuncia <strong>1.405 vagas</strong>, enquanto o edital inicial publicado no Diário Oficial de SP indicou <strong>1.385 vagas</strong>. Confira sempre as retificações vigentes antes de calcular a concorrência.</div>' +
      '    <div class="table-wrap">' +
      '      <table class="data-table">' +
      "        <thead><tr><th>Processo / UF</th><th>Natureza</th><th>2020–2023</th><th>2024</th><th>2025</th><th>2026</th><th>2027</th><th>Δ 26→27</th><th>c/v 2027</th><th>Observação Oficial</th></tr></thead>" +
      "        <tbody>" + histRowsHtml + "</tbody>" +
      "      </table>" +
      "    </div>" +
      "  </section>" +
      '  <section class="panel" id="obs-v27-s2">' +
      '    <div class="panel-header">' +
      "      <div>" +
      "        <h3>2. Banco Estruturado (13 Colunas) &amp; Neurocirurgia Pública 2027 (" + filteredRecords.length + " de " + allRecords.length + ")</h3>" +
      '        <p class="muted small-txt">Campos ainda não divulgados pelos editais aparecem explicitamente como <strong>N/D</strong> / <strong>Acompanhar</strong> (zero dados inventados).</p>' +
      "      </div>" +
      '      <button type="button" class="btn btn-primary btn-sm" id="v27-export-csv">⬇ Exportar CSV (Filtro Atual)</button>' +
      "    </div>" +
      '    <div class="v27-preset-bar">' +
      '      <button type="button" class="chip-btn ' + (v27SpecFilter === "Neurocirurgia" ? "is-active" : "") + '" data-v27-preset="neuro_pub">Neurocirurgia Pública 2027</button>' +
      '      <button type="button" class="chip-btn ' + (v27NatureFilter === "publica" ? "is-active" : "") + '" data-v27-preset="pub_only">Somente Públicas</button>' +
      '      <button type="button" class="chip-btn ' + (v27StatusFilter === "publicada" ? "is-active" : "") + '" data-v27-preset="cv_pub">Com Concorrência Publicada</button>' +
      '      <button type="button" class="chip-btn" data-v27-preset="reset">↺ Limpar Filtros</button>' +
      "    </div>" +
      '    <div class="filter-row" style="margin:10px 0 14px">' +
      '      <select id="v27-reg" class="input" aria-label="Filtrar região">' +
      '        <option value="all">Todas as Regiões</option>' +
      ["Nacional", "Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"].map(function (rg) {
        return '<option value="' + rg + '"' + (v27RegionFilter === rg ? " selected" : "") + ">" + rg + "</option>";
      }).join("") +
      "      </select>" +
      '      <select id="v27-uf" class="input" aria-label="Filtrar UF">' + ufOpts + "</select>" +
      '      <select id="v27-nat" class="input" aria-label="Filtrar natureza">' +
      '        <option value="all"' + (v27NatureFilter === "all" ? " selected" : "") + ">Todas as Naturezas</option>" +
      '        <option value="publica"' + (v27NatureFilter === "publica" ? " selected" : "") + ">Somente Públicas</option>" +
      '        <option value="mista"' + (v27NatureFilter === "mista" ? " selected" : "") + ">Mista (filtrar anexo)</option>" +
      "      </select>" +
      '      <select id="v27-spec" class="input" aria-label="Filtrar especialidade">' + specOpts + "</select>" +
      '      <select id="v27-status" class="input" aria-label="Filtrar status de concorrência">' +
      '        <option value="all"' + (v27StatusFilter === "all" ? " selected" : "") + ">Todos os Status</option>" +
      '        <option value="publicada"' + (v27StatusFilter === "publicada" ? " selected" : "") + ">Concorrência Publicada</option>" +
      '        <option value="edital_aberto"' + (v27StatusFilter === "edital_aberto" ? " selected" : "") + ">Edital 2027 Aberto</option>" +
      '        <option value="acompanhar"' + (v27StatusFilter === "acompanhar" ? " selected" : "") + ">Acompanhar</option>" +
      "      </select>" +
      '      <input type="search" id="v27-search" class="res-input" placeholder="Buscar hospital, banca, cidade..." value="' + esc(v27Query) + '" />' +
      "    </div>" +
      filteredChartHtml +
      '    <div class="table-wrap" style="margin-top:12px">' +
      '      <table class="data-table">' +
      "        <thead><tr><th>UF / Cidade</th><th>Instituição / Hospital</th><th>Processo / Banca</th><th>Especialidade / Mod.</th><th>Vagas 2027</th><th>Homolog.</th><th>Candidato/Vaga</th><th>Nota Corte / Classif.</th><th>Prova</th><th>Links Oficiais</th></tr></thead>" +
      "        <tbody>" + recRowsHtml + "</tbody>" +
      "      </table>" +
      "    </div>" +
      "  </section>" +
      '  <section class="panel" id="obs-v27-s3">' +
      "    <h3>3. Diretório Oficial de Portais 2027 (6 Nacionais/Unificados + 6 Links c/v + 27 UFs)</h3>" +
      '    <h4 class="res-subtable-title">Processos Nacionais e Unificados</h4>' +
      '    <div class="res-reg-cards-grid v27-portal-cards">' + unifiedCardsHtml + "</div>" +
      '    <h4 class="res-subtable-title">Links Diretos para Candidato/Vaga (Concorrência Publicada)</h4>' +
      '    <div class="res-highlight-grid">' + cvHubCardsHtml + "</div>" +
      stateDirHtml +
      "  </section>" +
      '  <section class="panel" id="obs-v27-s4">' +
      "    <h3>4. Calculadora Interativa de Candidato/Vaga &amp; Metodologia</h3>" +
      '    <div class="v27-calc-card">' +
      '      <div class="res-dossier-grid-2">' +
      '        <label class="field-lbl">Inscrições homologadas<input type="number" id="v27-calc-homologados" class="input" min="0" value="240" /></label>' +
      '        <label class="field-lbl">Vagas disponíveis<input type="number" id="v27-calc-vagas" class="input" min="1" value="6" /></label>' +
      "      </div>" +
      '      <div class="v27-calc-result"><span>Resultado:</span> <strong id="v27-calc-out">40,00 candidatos / vaga (240 ÷ 6)</strong></div>' +
      "    </div>" +
      '    <div class="callout info" style="margin-top:12px">' +
      '      <strong>Fórmula oficial:</strong> ' + esc(meta.formulaNote || "") + "<br>" +
      '      <strong>Distinção público × privado:</strong> ' + esc(meta.publicOnlyFilterNote || "") +
      "    </div>" +
      "  </section>" +
      "</div>"
    );
  }

  function renderEspecialidadesTab(obs) {
    var catalog = Array.isArray(obs && obs.specialtyProfilesCatalog) ? obs.specialtyProfilesCatalog : [];
    var meta = (obs && obs.specialtyDemographicsMeta) || {};
    if (!catalog.length) {
      return '<div class="panel empty-state"><h3>Catálogo de Especialidades &amp; R+ indisponível.</h3><p class="muted">Verifique se perfis_especialidades_anuais_2020_2026.js está carregado em data/manifest.js.</p></div>';
    }

    var catDefs = [
      { id: "all", label: "Todas" },
      { id: "ad_clinica", label: "AD · Clínicas & Diagnósticas" },
      { id: "ad_cirurgica", label: "AD · Cirúrgicas" },
      { id: "ad_pediatria", label: "AD · Pediatria" },
      { id: "r_plus_clinica", label: "R+ · Clínicas" },
      { id: "r_plus_cirurgica", label: "R+ · Cirúrgicas" },
      { id: "r_plus_pediatria", label: "R+ · Pediátricas" }
    ];

    var countsByCat = { all: catalog.length };
    var i;
    for (i = 0; i < catalog.length; i++) {
      var itemCat = catalog[i].category || "outro";
      countsByCat[itemCat] = (countsByCat[itemCat] || 0) + 1;
    }

    var normQ = String(specialtySearchQuery || "").trim().toLowerCase();
    var filtered = catalog.filter(function (sp) {
      if (specCatFilter !== "all" && sp.category !== specCatFilter) return false;
      if (!normQ) return true;
      var hay = [sp.name, sp.categoryLabel, sp.modality, sp.prerequisite, sp.id].join(" ").toLowerCase();
      return hay.indexOf(normQ) !== -1;
    });

    var activeSpec = null;
    for (i = 0; i < filtered.length; i++) {
      if (filtered[i].id === selectedSpecialtyId) {
        activeSpec = filtered[i];
        break;
      }
    }
    if (!activeSpec && filtered.length) activeSpec = filtered[0];
    if (!activeSpec) {
      for (i = 0; i < catalog.length; i++) {
        if (catalog[i].id === selectedSpecialtyId) {
          activeSpec = catalog[i];
          break;
        }
      }
    }
    if (!activeSpec) activeSpec = catalog[0];

    var catButtonsHtml = catDefs.map(function (c) {
      var cnt = countsByCat[c.id] || 0;
      return '<button type="button" class="chip-btn ' + (specCatFilter === c.id ? "is-active" : "") + '" data-sp-cat="' + esc(c.id) + '">' + esc(c.label) + " (" + cnt + ")</button>";
    }).join("");

    var optionsHtml = catalog.map(function (sp) {
      var isSel = activeSpec && sp.id === activeSpec.id;
      return '<option value="' + esc(sp.id) + '"' + (isSel ? " selected" : "") + ">" + esc(sp.name) + " — " + esc(sp.categoryLabel) + "</option>";
    }).join("");

    var gridHtml = filtered.length
      ? filtered.map(function (sp) {
        var isSel = activeSpec && sp.id === activeSpec.id;
        return '<button type="button" class="res-spec-pill-card' + (isSel ? " is-active" : "") + '" data-select-spec="' + esc(sp.id) + '">' +
          '<span class="res-spec-pill-title">' + esc(sp.name) + "</span>" +
          '<span class="res-spec-pill-meta">' + esc(sp.categoryLabel) + " · " + esc(sp.duration) + "</span>" +
        "</button>";
      }).join("")
      : '<p class="muted">Nenhuma especialidade encontrada para "' + esc(specialtySearchQuery) + '".</p>';

    var demo = (activeSpec && activeSpec.demographics) || {};
    var natRows = Array.isArray(activeSpec && activeSpec.nationalAnnual2020_2026) ? activeSpec.nationalAnnual2020_2026 : [];
    var regRows = Array.isArray(activeSpec && activeSpec.stateRegionalProfile) ? activeSpec.stateRegionalProfile : [];
    var procRows = Array.isArray(activeSpec && activeSpec.byMajorProcess) ? activeSpec.byMajorProcess : [];

    var natTimelineHtml = natRows.map(function (r) {
      return (
        '<div class="res-timeline-card">' +
        '  <span class="res-year-pill">' + esc(r.ano) + "</span>" +
        '  <div class="res-timeline-card-body">' +
        '    <div class="res-timeline-top"><strong>' + esc(r.vagasConcorrencia) + '</strong><span class="badge">' + esc(r.tendencia) + "</span></div>" +
        '    <p class="small-txt muted">' + esc(r.panorama) + "</p>" +
        "  </div>" +
        "</div>"
      );
    }).join("");

    var regCardsHtml = regRows.map(function (r) {
      return (
        '<div class="res-dossier-card res-reg-card">' +
        '  <div class="res-topic-scan-head"><strong>' + esc(r.regiao) + '</strong><span class="res-spec-mod-badge">' + esc(r.padrao) + "</span></div>" +
        '  <p class="small-txt"><strong>Polos:</strong> ' + esc(r.oferta) + "</p>" +
        '  <p class="small-txt muted"><strong>Marco / ENARE:</strong> ' + esc(r.obs) + "</p>" +
        "</div>"
      );
    }).join("");

    var activeIdx = -1;
    for (i = 0; i < filtered.length; i++) {
      if (filtered[i].id === activeSpec.id) { activeIdx = i; break; }
    }
    var prevSpec = activeIdx > 0 ? filtered[activeIdx - 1] : null;
    var nextSpec = (activeIdx >= 0 && activeIdx < filtered.length - 1) ? filtered[activeIdx + 1] : null;
    var specPagerHtml =
      '<div class="res-spec-pager">' +
      (prevSpec
        ? '<button type="button" class="btn btn-ghost btn-sm" id="obs-sp-prev" data-select-spec="' + esc(prevSpec.id) + '">← ' + esc(prevSpec.name) + "</button>"
        : '<button type="button" class="btn btn-ghost btn-sm" id="obs-sp-prev" disabled>← Início da lista</button>') +
      '<span class="small-txt muted">' + (activeIdx >= 0 ? (activeIdx + 1) + " / " + filtered.length : filtered.length) + "</span>" +
      (nextSpec
        ? '<button type="button" class="btn btn-ghost btn-sm" id="obs-sp-next" data-select-spec="' + esc(nextSpec.id) + '">' + esc(nextSpec.name) + " →</button>"
        : '<button type="button" class="btn btn-ghost btn-sm" id="obs-sp-next" disabled>Fim da lista →</button>') +
      "</div>";

    var procHtml = procRows.map(function (r) {
      return "<tr>" +
        "<td><strong>" + esc(r.processo) + "</strong></td>" +
        "<td>" + esc(r.abrangencia) + "</td>" +
        "<td>" + esc(r.y2020_2023) + "</td>" +
        "<td>" + esc(r.y2024) + "</td>" +
        "<td>" + esc(r.y2025) + "</td>" +
        "<td><strong>" + esc(r.y2026) + "</strong></td>" +
        "<td>" + esc(r.y2027) + "</td>" +
        "<td>" + esc(r.vagasObs) + "</td>" +
      "</tr>";
    }).join("");

    var fmtDecPt = formatDecPt;

    var cfm = (activeSpec && activeSpec.cfm2026) || null;
    var cfmStripHtml = "";
    var pyramidHtml = "";
    var ufDrawerHtml = "";

    if (cfm && cfm.isSubspecialtyArea) {
      var bp = cfm.basePediatria || {};
      cfmStripHtml =
        '<div class="res-dossier-card res-spec-sub-note">' +
        "  <h4>Demografia Médica CFM 2026 — Área de Atuação Pediátrica R+</h4>" +
        '  <p class="res-dossier-p">' + esc(cfm.note || "Dados isolados N/D oficial no CFM 2026.") + "</p>" +
        '  <div class="res-spec-header-meta">' +
        '    <span class="res-spec-mod-badge">Pediatria (base): ' + esc(formatInt(bp.totalSpecialists)) + " RQE</span>" +
        '    <span class="res-spec-mod-badge">Densidade: ' + esc(fmtDecPt(bp.densityPer100k, 1)) + "/100 mil hab</span>" +
        '    <span class="res-spec-mod-badge">Idade média: ' + esc(fmtDecPt(bp.meanAge, 1)) + " anos</span>" +
        '    <span class="res-spec-mod-badge">Sexo: ' + esc(fmtDecPt(bp.femalePct, 1)) + "% F / " + esc(fmtDecPt(bp.malePct, 1)) + "% M</span>" +
        '    <span class="res-spec-mod-badge">Capitais: ' + esc(bp.capitalsPct) + "%</span>" +
        '    <span class="res-spec-mod-badge">Vínculos: ' + esc(fmtDecPt(bp.meanLinks, 1)) + "</span>" +
        "  </div>" +
        "</div>";
    } else if (cfm && cfm.totalSpecialists) {
      cfmStripHtml =
        '<div class="kpi-strip res-spec-cfm-strip">' +
        '  <div class="kpi-card"><div class="kpi-val">' + esc(formatInt(cfm.totalSpecialists)) + '</div><div class="kpi-lbl">Especialistas RQE no Brasil (CFM 2026)</div></div>' +
        '  <div class="kpi-card"><div class="kpi-val">' + esc(fmtDecPt(cfm.densityPer100k, 1)) + '</div><div class="kpi-lbl">Densidade por 100 mil habitantes</div></div>' +
        '  <div class="kpi-card"><div class="kpi-val">' + esc(fmtDecPt(cfm.meanAge, 1)) + ' anos</div><div class="kpi-lbl">Idade média (' + esc(fmtDecPt(cfm.meanYearsGraduated, 1)) + " anos de formado)</div></div>" +
        '  <div class="kpi-card"><div class="kpi-val">' + esc(fmtDecPt(cfm.femalePct, 1)) + "% F / " + esc(fmtDecPt(cfm.malePct, 1)) + '% M</div><div class="kpi-lbl">' + esc(formatInt(cfm.femaleCount)) + " mulheres · " + esc(formatInt(cfm.maleCount)) + " homens</div></div>" +
        '  <div class="kpi-card"><div class="kpi-val">' + esc(cfm.capitalsPct) + '%</div><div class="kpi-lbl">Nas capitais (F: ' + esc(cfm.capitalsFemalePct) + "% · M: " + esc(cfm.capitalsMalePct) + "%)</div></div>" +
        '  <div class="kpi-card"><div class="kpi-val">' + esc(fmtDecPt(cfm.meanLinks, 1)) + '</div><div class="kpi-lbl">Vínculos médios (máx. F: ' + esc(cfm.maxLinksFemale) + " · M: " + esc(cfm.maxLinksMale) + ")</div></div>" +
        "</div>";

      if (Array.isArray(cfm.ageBrackets) && cfm.ageBrackets.length) {
        var maxBracketTotal = 1;
        for (i = 0; i < cfm.ageBrackets.length; i++) {
          if (cfm.ageBrackets[i].total > maxBracketTotal) maxBracketTotal = cfm.ageBrackets[i].total;
        }
        var pyrRows = cfm.ageBrackets.map(function (b) {
          var fW = Math.round((b.female / maxBracketTotal) * 100);
          var mW = Math.round((b.male / maxBracketTotal) * 100);
          return (
            "<tr>" +
            "  <td><strong>" + esc(b.label) + "</strong></td>" +
            '  <td class="small-txt">' + esc(formatInt(b.female)) + "</td>" +
            '  <td class="small-txt">' + esc(formatInt(b.male)) + "</td>" +
            '  <td class="small-txt"><strong>' + esc(formatInt(b.total)) + "</strong> (" + esc(fmtDecPt(b.pct, 1)) + "%)</td>" +
            '  <td><div class="res-age-bar-track">' +
            '    <span class="res-age-bar-f" style="width:' + fW + '%" title="Feminino: ' + esc(formatInt(b.female)) + '"></span>' +
            '    <span class="res-age-bar-m" style="width:' + mW + '%" title="Masculino: ' + esc(formatInt(b.male)) + '"></span>' +
            "  </div></td>" +
            "</tr>"
          );
        }).join("");

        pyramidHtml =
          '<div class="res-dossier-card res-age-pyramid-wrap">' +
          '  <div class="res-panel-head">' +
          "    <h4>Pirâmide Etária Oficial (Demografia Médica CFM 2026 — 11 faixas etárias por sexo)</h4>" +
          '    <span class="res-spec-mod-badge">Jovens ≤34 anos: ' + esc(formatInt(cfm.youngUpTo34Count)) + " (" + esc(fmtDecPt(cfm.youngUpTo34Pct, 1)) + "%) · ≥60 anos: " + esc(fmtDecPt(cfm.senior60PlusPct, 1)) + "%</span>" +
          "  </div>" +
          '  <div class="res-table-wrap">' +
          '    <table class="res-table">' +
          '      <thead><tr><th>Faixa Etária</th><th>Feminino</th><th>Masculino</th><th>Total (% da área)</th><th>Distribuição Proporcional (<span class="res-leg-f">■ F</span> / <span class="res-leg-m">■ M</span>)</th></tr></thead>' +
          "      <tbody>" + pyrRows + "</tbody>" +
          "    </table>" +
          "  </div>" +
          "</div>";
      }

      if (Array.isArray(cfm.byUf) && cfm.byUf.length) {
        var cnrmByUfMap = {};
        var cnrmAllList = Array.isArray(obs.cnrmSlotsByUf) ? obs.cnrmSlotsByUf : [];
        for (i = 0; i < cnrmAllList.length; i++) {
          if (cnrmAllList[i] && cnrmAllList[i].uf) cnrmByUfMap[cnrmAllList[i].uf] = cnrmAllList[i];
        }
        var geoStateByUf = {};
        var geoForUf = (obs.specialtyOffersIndex && obs.specialtyOffersIndex[activeSpec.id]) || null;
        if (geoForUf && geoForUf.analytics && Array.isArray(geoForUf.analytics.byStateProportional)) {
          for (i = 0; i < geoForUf.analytics.byStateProportional.length; i++) {
            var gsItem = geoForUf.analytics.byStateProportional[i];
            if (gsItem && gsItem.uf) geoStateByUf[gsItem.uf] = gsItem;
          }
        }
        var ufRowsHtml = cfm.byUf.map(function (u, idx) {
          var cnU = cnrmByUfMap[u.uf] || null;
          var gsU = geoStateByUf[u.uf] || null;
          var vagasTxt = (gsU && gsU.mappedVagas !== null) ? ("<strong>" + esc(formatInt(gsU.mappedVagas)) + "</strong>") : '<span class="muted">N/D</span>';
          var cnrmTxt = cnU ? (esc(formatInt(cnU.occupiedSlots)) + " / " + esc(formatInt(cnU.authorizedSlots)) + " (" + esc(fmtDecPt(cnU.occupancyPct, 1)) + "%)") : "N/D";
          return (
            "<tr>" +
            "  <td>" + (idx + 1) + "º</td>" +
            '  <td><span class="res-obs-uf-badge">' + esc(u.uf) + "</span> <strong>" + esc(u.name) + "</strong></td>" +
            '  <td class="small-txt">' + esc(u.region) + "</td>" +
            '  <td class="small-txt"><strong>' + esc(formatInt(u.count)) + "</strong></td>" +
            '  <td class="small-txt">' + esc(fmtDecPt(u.pct, 1)) + "%</td>" +
            '  <td class="small-txt">' + vagasTxt + "</td>" +
            '  <td class="small-txt">' + cnrmTxt + "</td>" +
            "</tr>"
          );
        }).join("");

        ufDrawerHtml =
          renderSpecTopUfsChartSvg(cfm.byUf, activeSpec.name) +
          '<details class="didactic-drawer res-spec-uf-drawer">' +
          "  <summary>Tabela 3C — Distribuição completa nas 27 UFs (CFM 2026 · Vagas · CNRM — " + esc(formatInt(cfm.ufRegistrationsTotal || cfm.totalSpecialists)) + " registros por UF)</summary>" +
          '  <p class="small-txt muted" style="margin:6px 0 10px">Nota metodológica CFM: a soma por UF pode superar o total único nacional pois um mesmo médico especialista pode manter inscrição secundária em mais de um estado.</p>' +
          '  <div class="res-table-wrap">' +
          '    <table class="res-table">' +
          "      <thead><tr><th>#</th><th>UF / Estado</th><th>Região</th><th>Especialistas RQE</th><th>% BR</th><th>Vagas Mapeadas</th><th>Matriculados CNRM (Ocup. %)</th></tr></thead>" +
          "      <tbody>" + ufRowsHtml + "</tbody>" +
          "    </table>" +
          "  </div>" +
          "</details>";
      }
    }

    return '' +
      '<div class="panel res-obs-panel">' +
      '  <div class="res-panel-head">' +
      "    <div>" +
      "      <h2>Perfis Anuais Individuais — Todas as 55 Especialidades (CFM) + 8 Áreas Pediátricas R+</h2>" +
      '      <p class="muted">Fonte demográfica oficial: ' + esc(meta.source || "Demografia Médica CFM 2026 (Ed. 30 · 15/12/2026)") + ". Campos sem divulgação oficial isolada por área são sinalizados explicitamente como <strong>N/D oficial</strong>.</p>" +
      "    </div>" +
      '    <div class="res-spec-header-meta">' +
      '      <span class="res-spec-mod-badge">' + esc(catalog.length) + " perfis completos (AD + R+)</span>" +
      (meta.cfm2026Url
        ? '<a class="btn btn-ghost btn-sm" href="' + esc(meta.cfm2026Url) + '" target="_blank" rel="noopener noreferrer">Fonte: CFM Edição 30 ↗</a>'
        : "") +
      "    </div>" +
      "  </div>" +
      '  <div class="kpi-strip">' +
      '    <div class="kpi-card"><div class="kpi-val">' + esc(formatInt(meta.totalMedicos || 607386)) + '</div><div class="kpi-lbl">Médicos no Brasil · ' + esc(formatInt(meta.totalEspecialistas || 324387)) + " especialistas (" + esc(meta.pctEspecialistas || 53) + "%)</div></div>" +
      '    <div class="kpi-card"><div class="kpi-val">' + esc(meta.meanAgeEspecialistas || "49,0") + ' anos</div><div class="kpi-lbl">Idade média RQE (' + esc(meta.meanYearsGraduated || "23,8") + "a formado · CFM 2026)</div></div>" +
      '    <div class="kpi-card"><div class="kpi-val">' + esc(meta.capitalsTotalPct || 57) + '% capitais</div><div class="kpi-lbl">Densidade: ' + esc(meta.densityTotalPer1000 || "2,85") + "/mil hab · " + esc(meta.meanLinksTotal || "1,6") + " vínculos médios</div></div>" +
      '    <div class="kpi-card"><div class="kpi-val">51,5% ≤ 1 ano</div><div class="kpi-lbl">Tempo até R1 (DMB): 22,1% ≤2a · 12,5% ≤3a · 9,2% ≤5a · 4,7% >5a</div></div>' +
      "  </div>" +
      '  <div class="res-spec-filter-bar">' +
      '    <div class="chip-row">' + catButtonsHtml + "</div>" +
      '    <div class="res-spec-controls-row">' +
      '      <input type="search" id="obs-sp-search" class="res-input" placeholder="Filtrar especialidade ou área R+ (ex.: Neurocirurgia, Otorrino, Cardiopatia...)" value="' + esc(specialtySearchQuery) + '" />' +
      '      <select id="obs-sp-select" class="res-select" aria-label="Selecionar especialidade">' + optionsHtml + "</select>" +
      "    </div>" +
      "  </div>" +
      '  <div class="res-spec-dir-grid">' + gridHtml + "</div>" +
      "</div>" +
      '<div class="panel res-obs-panel" id="obs-spec-detail">' +
      '  <div class="res-panel-head">' +
      "    <div>" +
      "      <h2>" + esc(activeSpec.name) + "</h2>" +
      '      <div class="res-spec-header-meta">' +
      '        <span class="res-spec-mod-badge">' + esc(activeSpec.categoryLabel) + "</span>" +
      '        <span class="res-spec-mod-badge">Ingresso: ' + esc(activeSpec.modality) + "</span>" +
      '        <span class="res-spec-mod-badge">Duração: ' + esc(activeSpec.duration) + "</span>" +
      '        <span class="res-spec-mod-badge">Pré-requisito: ' + esc(activeSpec.prerequisite) + "</span>" +
      "      </div>" +
      "    </div>" +
      specPagerHtml +
      "  </div>" +
      '  <div class="res-section-jump-bar" role="navigation" aria-label="Atalhos das seções da especialidade">' +
      '    <button type="button" class="chip-btn" data-obs-jump="obs-sp-s1">1. Demografia</button>' +
      '    <button type="button" class="chip-btn" data-obs-jump="obs-sp-s2">2. Nacional</button>' +
      '    <button type="button" class="chip-btn" data-obs-jump="obs-sp-s3">3. Macrorregiões</button>' +
      '    <button type="button" class="chip-btn" data-obs-jump="obs-sp-s4">4. Bancas</button>' +
      '    <button type="button" class="chip-btn" data-obs-jump="obs-sp-s5">5. Oferta &amp; Proporção</button>' +
      '    <button type="button" class="chip-btn" data-obs-jump="obs-sp-s6">6. Estratégia</button>' +
      '    <button type="button" class="btn btn-ghost btn-sm" data-obs-sec-all="collapse" data-obs-sec-scope="sp">⊟ Recolher tópicos</button>' +
      '    <button type="button" class="btn btn-ghost btn-sm" data-obs-sec-all="expand" data-obs-sec-scope="sp">⊞ Expandir todos</button>' +
      '    <button type="button" class="btn btn-ghost btn-sm" data-maximize-obs="obs-spec-detail" data-maximize-title="' + esc("Perfil — " + activeSpec.name) + '">⤢ Maximizar</button>' +
      '    <button type="button" class="btn btn-primary btn-sm" data-open-v27-spec="' + esc(activeSpec.name) + '">Ver no Banco 2027 →</button>' +
      "  </div>" +
      cfmStripHtml +
      '  <div class="res-dossier-section' + (collapsedObsSections["obs-sp-s1"] ? " is-collapsed" : "") + '" id="obs-sp-s1">' +
      renderObsTopicHead("obs-sp-s1", "1. Demografia, Tempo Médio para Aprovação, Faixa Etária &amp; Mercado (CFM 2026)", "h3") +
      '    <div class="res-dossier-body">' +
      '    <div class="res-dossier-grid-2">' +
      '      <div class="res-dossier-card">' +
      "        <h4>Tempo Médio de Formatura até a Aprovação</h4>" +
      '        <div class="res-dossier-paragraphs">' + formatDossierParagraphsHtml(demo.timeToPass) + "</div>" +
      "      </div>" +
      '      <div class="res-dossier-card">' +
      "        <h4>Faixa Etária de Ingresso &amp; Perfil Etário</h4>" +
      '        <div class="res-dossier-paragraphs">' + formatDossierParagraphsHtml(demo.ageProfile) + "</div>" +
      "      </div>" +
      "    </div>" +
      '    <div class="res-dossier-grid-2">' +
      '      <div class="res-dossier-card"><h4>Ocupação &amp; Ociosidade CNRM</h4><p class="res-dossier-p">' + esc(demo.occupancyAndIdleness || "N/D oficial") + "</p></div>" +
      '      <div class="res-dossier-card"><h4>Via de Titulação (RM vs AMB)</h4><p class="res-dossier-p">' + esc(demo.titulationShare || "63,7% RM / 36,3% AMB") + "</p></div>" +
      "    </div>" +
      pyramidHtml +
      "    </div>" +
      "  </div>" +
      '  <div class="res-dossier-section' + (collapsedObsSections["obs-sp-s2"] ? " is-collapsed" : "") + '" id="obs-sp-s2">' +
      renderObsTopicHead("obs-sp-s2", "2. Perfil Nacional Anual da Área (2020–2027)", "h3") +
      '    <div class="res-dossier-body">' +
      '    <div class="res-year-timeline">' + natTimelineHtml + "</div>" +
      '    <details class="didactic-drawer" style="margin-top:10px">' +
      "      <summary>Ver tabela compacta anual (2020–2027)</summary>" +
      '      <div class="res-table-wrap">' +
      '        <table class="res-table">' +
      "          <thead><tr><th>Ano</th><th>Panorama Nacional &amp; Marco Regulatório</th><th>Vagas / Concorrência Nacional</th><th>Tendência &amp; Ocupação</th></tr></thead>" +
      "          <tbody>" + natRows.map(function (r) {
        return "<tr><td><strong>" + esc(r.ano) + "</strong></td><td>" + esc(r.panorama) + "</td><td><strong>" + esc(r.vagasConcorrencia) + "</strong></td><td>" + esc(r.tendencia) + "</td></tr>";
      }).join("") + "</tbody>" +
      "        </table>" +
      "      </div>" +
      "    </details>" +
      "    </div>" +
      "  </div>" +
      '  <div class="res-dossier-section' + (collapsedObsSections["obs-sp-s3"] ? " is-collapsed" : "") + '" id="obs-sp-s3">' +
      renderObsTopicHead("obs-sp-s3", "3. Perfil Estadual &amp; Regional por Macrorregião", "h3") +
      '    <div class="res-dossier-body">' +
      (function () {
        var regionNames = ["Sudeste", "Sul", "Nordeste", "Centro-Oeste", "Norte"];
        var cfmRegMap = {};
        if (cfm && Array.isArray(cfm.byRegion)) {
          for (i = 0; i < cfm.byRegion.length; i++) {
            cfmRegMap[cfm.byRegion[i].region] = cfm.byRegion[i];
          }
        }
        var cnrmRegAgg = {};
        var cnrmListAll = Array.isArray(obs.cnrmSlotsByUf) ? obs.cnrmSlotsByUf : [];
        for (i = 0; i < cnrmListAll.length; i++) {
          var cu = cnrmListAll[i];
          if (!cu) continue;
          if (!cnrmRegAgg[cu.region]) cnrmRegAgg[cu.region] = { auth: 0, occ: 0 };
          cnrmRegAgg[cu.region].auth += cu.authorizedSlots || 0;
          cnrmRegAgg[cu.region].occ += cu.occupiedSlots || 0;
        }
        var geoSp = (obs.specialtyOffersIndex && obs.specialtyOffersIndex[activeSpec.id]) || null;
        var vagRegAgg = {};
        if (geoSp && Array.isArray(geoSp.offers)) {
          for (i = 0; i < geoSp.offers.length; i++) {
            var ofR = geoSp.offers[i];
            if (!ofR) continue;
            if (!vagRegAgg[ofR.region]) vagRegAgg[ofR.region] = { vagas: 0, hasNum: false, locals: 0 };
            vagRegAgg[ofR.region].locals++;
            if (typeof ofR.vagas === "number" && ofR.vagas > 0) {
              vagRegAgg[ofR.region].vagas += ofR.vagas;
              vagRegAgg[ofR.region].hasNum = true;
            }
          }
        }
        var regMetrics = [];
        var totCfm = 0, totAuth = 0, totOcc = 0, totVag = 0, totLocs = 0, anyVag = false;
        var matRows = regionNames.map(function (rn) {
          var cr = cfmRegMap[rn] || null;
          var cn = cnrmRegAgg[rn] || { auth: 0, occ: 0 };
          var vr = vagRegAgg[rn] || { vagas: 0, hasNum: false, locals: 0 };
          var occPct = cn.auth > 0 ? ((cn.occ / cn.auth) * 100) : 0;
          regMetrics.push({
            region: rn,
            cfmCount: cr ? (cr.count || 0) : 0,
            cfmPct: cr ? (cr.pct || 0) : 0,
            vagas: vr.hasNum ? vr.vagas : 0,
            locals: vr.locals,
            cnrmAuth: cn.auth,
            cnrmOcc: cn.occ
          });
          if (cr) totCfm += cr.count || 0;
          totAuth += cn.auth;
          totOcc += cn.occ;
          totLocs += vr.locals;
          if (vr.hasNum) { totVag += vr.vagas; anyVag = true; }
          var cfmCell = cr
            ? ("<strong>" + esc(formatInt(cr.count)) + "</strong> (" + esc(fmtDecPt(cr.pct, 1)) + "%)")
            : (cfm && cfm.isSubspecialtyArea ? '<span class="muted">N/D isolado (base Ped.)</span>' : '<span class="muted">N/D oficial</span>');
          var topsCell = (cr && Array.isArray(cr.topUfs) && cr.topUfs.length)
            ? esc(cr.topUfs.slice(0, 4).join(", "))
            : '<span class="muted">—</span>';
          var vagCell = vr.hasNum
            ? ("<strong>" + esc(formatInt(vr.vagas)) + "</strong> (" + esc(vr.locals) + " locais)")
            : (vr.locals > 0 ? (esc(vr.locals) + ' polos <span class="muted">(N/D isol.)</span>') : '<span class="muted">—</span>');
          var cnrmCell = cn.auth > 0
            ? ("<strong>" + esc(formatInt(cn.occ)) + "</strong> / " + esc(formatInt(cn.auth)) + " (" + esc(fmtDecPt(occPct, 1)) + "%)")
            : "N/D";
          return (
            "<tr>" +
            "  <td><strong>" + esc(rn) + "</strong></td>" +
            '  <td class="small-txt">' + cfmCell + "</td>" +
            '  <td class="small-txt">' + topsCell + "</td>" +
            '  <td class="small-txt">' + vagCell + "</td>" +
            '  <td class="small-txt">' + cnrmCell + "</td>" +
            "</tr>"
          );
        }).join("");

        var totOccPct = totAuth > 0 ? ((totOcc / totAuth) * 100) : 0;
        var totalRow =
          '<tr class="res-table-total">' +
          "  <td><strong>Total Brasil</strong></td>" +
          '  <td class="small-txt"><strong>' + (totCfm > 0 ? esc(formatInt(totCfm)) : "N/D isolado") + "</strong></td>" +
          '  <td class="small-txt muted">27 UFs</td>' +
          '  <td class="small-txt"><strong>' + (anyVag ? esc(formatInt(totVag)) : "N/D") + "</strong> (" + esc(totLocs) + " locais)</td>" +
          '  <td class="small-txt"><strong>' + esc(formatInt(totOcc)) + "</strong> / " + esc(formatInt(totAuth)) + " (" + esc(fmtDecPt(totOccPct, 1)) + "%)</td>" +
          "</tr>";

        return (
          '    <div class="res-chart-grid-2" style="margin-bottom:14px">' +
          renderSpecMacroShareChartSvg(regMetrics, activeSpec.name, !!(cfm && cfm.isSubspecialtyArea)) +
          renderSpecMacroCnrmChartSvg(regMetrics) +
          "    </div>" +
          '    <h4 class="res-subtable-title">Tabela 3A — Matriz Quantitativa por Macrorregião (CFM 2026 · Vagas Mapeadas · Matriculados CNRM)</h4>' +
          '    <div class="res-table-wrap" style="margin-bottom:14px">' +
          '      <table class="res-table">' +
          "        <thead><tr><th>Macrorregião</th><th>Especialistas CFM 2026 (% BR)</th><th>Principais UFs (CFM 2026)</th><th>Vagas Mapeadas da Área</th><th>Matriculados CNRM na Região (Ocup. %)</th></tr></thead>" +
          "        <tbody>" + matRows + totalRow + "</tbody>" +
          "      </table>" +
          "    </div>"
        );
      })() +
      '    <h4 class="res-subtable-title">Tabela 3B — Polos Formadores &amp; Dinâmica Regional de Editais</h4>' +
      '    <div class="res-reg-cards-grid">' + regCardsHtml + "</div>" +
      ufDrawerHtml +
      "    </div>" +
      "  </div>" +
      '  <div class="res-dossier-section' + (collapsedObsSections["obs-sp-s4"] ? " is-collapsed" : "") + '" id="obs-sp-s4">' +
      renderObsTopicHead("obs-sp-s4", "4. Comparativo por Grande Processo Seletivo (ENARE, Unificados Estaduais &amp; Mais Concorridos · 2020–2027)", "h3") +
      '    <div class="res-dossier-body">' +
      renderSpecProcessCompareChartSvg(procRows, activeSpec.name) +
      '    <div class="res-table-wrap">' +
      '      <table class="res-table">' +
      "        <thead><tr><th>Processo Seletivo</th><th>Abrangência</th><th>2020–2023</th><th>2024</th><th>2025</th><th>2026</th><th>2027</th><th>Vagas &amp; Observações Oficiais</th></tr></thead>" +
      "        <tbody>" + procHtml + "</tbody>" +
      "      </table>" +
      "    </div>" +
      "    </div>" +
      "  </div>" +
      (function () {
        var geoIdx = (obs && obs.specialtyOffersIndex) || {};
        var geoData = geoIdx[activeSpec.id];
        if (!geoData || !geoData.analytics) return "";
        var an = geoData.analytics;
        var cnrmMeta = obs.cnrmNationalSummary || {};

        var renderRankList = function (arr, emptyMsg) {
          if (!Array.isArray(arr) || !arr.length) {
            return '<p class="small-txt muted">' + esc(emptyMsg) + "</p>";
          }
          return '<ol class="res-rank-list">' + arr.map(function (it) {
            return (
              "<li>" +
              "<strong>" + esc(it.label) + "</strong>" +
              ' <span class="muted">(' + esc(it.uf) + " · " + esc(it.vagasLabel) + ")</span>" +
              " — <strong>" + esc(it.concorrencia) + "</strong>" +
              "</li>"
            );
          }).join("") + "</ol>";
        };

        var topUf = an.topVagasState;
        var topUfHtml = topUf
          ? '<p class="res-dossier-p"><strong>' + esc(topUf.name + " (" + topUf.uf + ")") + "</strong> lidera com <strong>" + esc(formatInt(topUf.vagas)) + " vagas mapeadas</strong> em " + esc(topUf.processCount) + " processos (" + esc(formatDecPt(topUf.sharePct, 1)) + "% do total mapeado).</p>"
          : '<p class="res-dossier-p">Sem contagem numérica isolada consolidada por UF (N/D oficial aberto).</p>';
        var sumLineHtml = '<p class="res-dossier-p">Total mapeado (fora pool ENARE): <strong>' + esc(formatInt(an.totalMappedVagas)) + " vagas</strong> em " + esc(an.mappedOffersCount) + " locais / " + esc(an.ufsWithOffersCount) + " UFs (" + esc(an.currentEditalCount) + " editais 2026/27 · " + esc(an.priorYearRefCount) + " ref. 2025/26).</p>";
        var enarePoolLine = geoData.enareNationalPool
          ? '<p class="res-dossier-p">Pool nacional ENARE/ENAMED: <strong>' + esc(geoData.enareNationalPool.vagasLabel) + "</strong> (" + esc(geoData.enareNationalPool.concorrencia) + ").</p>"
          : "";

        var stRowsAll = Array.isArray(an.byStateProportional) ? an.byStateProportional : [];
        var makeStateRow = function (sr) {
          var vagasCell = sr.mappedVagas !== null
            ? ("<strong>" + esc(formatInt(sr.mappedVagas)) + "</strong>" + (sr.shareMappedVagasPct !== null ? (' <span class="muted">(' + esc(formatDecPt(sr.shareMappedVagasPct, 1)) + "%)</span>") : ""))
            : '<span class="muted">N/D oficial</span>';
          var mapBtn = sr.mappedProcessCount > 0
            ? '<div><button type="button" class="btn btn-ghost btn-sm" data-open-spec-map-uf="' + esc(activeSpec.id + "|" + sr.uf) + '">Mapa ' + esc(sr.uf) + " →</button></div>"
            : "";
          return (
            "<tr>" +
            '  <td><span class="res-obs-uf-badge">' + esc(sr.uf) + "</span> <strong>" + esc(sr.name) + '</strong><div class="small-txt muted">' + esc(sr.region) + "</div>" + mapBtn + "</td>" +
            '  <td class="small-txt">' + (sr.processLabels && sr.processLabels.length ? esc(sr.processLabels.join(" · ")) : '<span class="muted">Sem processo isolado mapeado</span>') + "</td>" +
            '  <td class="small-txt">' + vagasCell + "</td>" +
            '  <td class="small-txt">' + esc(sr.editalRefTag) + "</td>" +
            '  <td class="small-txt"><strong>' + esc(sr.concRange) + "</strong></td>" +
            '  <td class="small-txt"><strong>' + esc(formatInt(sr.cnrmOccupied)) + "</strong> / " + esc(formatInt(sr.cnrmAuthorized)) + ' <span class="muted">(' + esc(formatDecPt(sr.cnrmOccupancyPct, 1)) + "%)</span>" + '<div class="muted">' + esc(formatDecPt(sr.cnrmShareBrazilPct, 1)) + "% do Brasil</div></td>" +
            '  <td class="small-txt">' + esc(sr.proportionalInsight) + "</td>" +
            "</tr>"
          );
        };

        var primaryRows = stRowsAll.slice(0, 12).map(makeStateRow).join("");
        var extraRows = stRowsAll.slice(12).map(makeStateRow).join("");
        var extraDrawer = extraRows
          ? ('<details class="didactic-drawer res-spec-uf-drawer">' +
             "  <summary>Ver demais " + (stRowsAll.length - 12) + " estados com registros CNRM/CFM nesta área</summary>" +
             '  <div class="res-table-wrap"><table class="res-table"><thead><tr><th>UF / Região</th><th>Processos Somados na UF</th><th>Vagas da Área (% mapeado)</th><th>Ref. Edital</th><th>Concorrência</th><th>Matriculados CNRM no Estado</th><th>Leitura Proporcional</th></tr></thead><tbody>' + extraRows + "</tbody></table></div>" +
             "</details>")
          : "";

        return (
          '  <div class="res-dossier-section' + (collapsedObsSections["obs-sp-s5"] ? " is-collapsed" : "") + '" id="obs-sp-s5">' +
          renderObsTopicHead("obs-sp-s5", "5. Oferta Geográfica, Ranking de Concorrência &amp; Análise Proporcional por Estado", "h3") +
          '    <div class="res-dossier-body">' +
          '    <div class="res-panel-head">' +
          "      <div>" +
          '        <p class="small-txt muted">Compara a soma de vagas dos processos em cada estado com o total oficial de matriculados CNRM/MEC no Brasil (<strong>' + esc(formatInt(cnrmMeta.totalOccupied || 58545)) + "</strong> matriculados / <strong>" + esc(formatInt(cnrmMeta.totalAuthorized || 80803)) + "</strong> vagas autorizadas · " + esc(formatDecPt(cnrmMeta.nationalOccupancyPct || 72.5, 1)) + "% ocupação). Onde o edital vigente não saiu, usa-se referência do edital anterior (2025/2026) explicitamente sinalizada.</p>" +
          "      </div>" +
          '      <button type="button" class="btn btn-primary btn-sm" data-open-spec-map="' + esc(activeSpec.id) + '">Explorar vagas no Mapa Interativo BR →</button>' +
          "    </div>" +
          '    <div class="res-dossier-grid-3" style="margin-bottom:12px">' +
          '      <div class="res-dossier-card"><h4>Mais Concorridos (séries oficiais)</h4>' + renderRankList(an.mostCompetitive, "Série c/v numérica isolada ainda não divulgada (N/D oficial).") + "</div>" +
          '      <div class="res-dossier-card"><h4>Menos Concorridos (séries oficiais)</h4>' + renderRankList(an.leastCompetitive, "Série c/v numérica isolada ainda não divulgada (N/D oficial).") + "</div>" +
          '      <div class="res-dossier-card"><h4>Maior Volume de Vagas por Estado</h4>' + topUfHtml + sumLineHtml + enarePoolLine + "</div>" +
          "    </div>" +
          renderSpecStatePropChartSvg(stRowsAll, activeSpec.name) +
          '    <div class="res-table-wrap">' +
          '      <table class="res-table">' +
          "        <thead><tr><th>UF / Região</th><th>Processos Somados na UF</th><th>Vagas da Área (% mapeado)</th><th>Ref. Edital</th><th>Concorrência</th><th>Matriculados CNRM no Estado</th><th>Leitura Proporcional</th></tr></thead>" +
          "        <tbody>" + primaryRows + "</tbody>" +
          "      </table>" +
          "    </div>" +
          extraDrawer +
          "    </div>" +
          "  </div>"
        );
      })() +
      '  <div class="res-dossier-section' + (collapsedObsSections["obs-sp-s6"] ? " is-collapsed" : "") + '" id="obs-sp-s6">' +
      renderObsTopicHead("obs-sp-s6", "6. Leitura Estratégica &amp; Fontes Oficiais", "h3") +
      '    <div class="res-dossier-body">' +
      '      <div class="res-dossier-card res-dossier-paragraphs">' + formatDossierParagraphsHtml(activeSpec.strategicSummary) + "</div>" +
      "    </div>" +
      "  </div>" +
      specPagerHtml +
      "</div>";
  }

  function renderPhaseWeightsEvolutionSvg(evoArr, procName) {
    if (!Array.isArray(evoArr) || !evoArr.length) return "";
    var W = 720, rowH = 29, padL = 62, padR = 128, padT = 10;
    var H = padT + evoArr.length * rowH + 10;
    var barArea = W - padL - padR;
    var bars = evoArr.map(function (yr, idx) {
      var y = padT + idx * rowH;
      var f1 = Math.max(0, Number(yr.f1 || 0));
      var f2 = Math.max(0, Number(yr.f2 || 0));
      var f3 = Math.max(0, Number(yr.f3 || 0));
      var sum = f1 + f2 + f3;
      if (sum <= 0) sum = 100;
      var w1 = (f1 / sum) * barArea;
      var w2 = (f2 / sum) * barArea;
      var w3 = (f3 / sum) * barArea;
      var x2 = padL + w1;
      var x3 = x2 + w2;
      var tagTxt = String(yr.changeTag || "-");
      if (tagTxt.length > 18) tagTxt = tagTxt.slice(0, 17) + "…";
      var segs = "";
      if (w1 > 0) {
        segs += '<rect class="res-phase-seg-f1" x="' + padL + '" y="' + (y + 5) + '" width="' + w1.toFixed(1) + '" height="18" rx="3"><title>' + esc(yr.year + " · 1ª Fase: " + f1 + "%") + "</title></rect>";
        if (w1 >= 44) segs += '<text class="res-phase-seg-txt" x="' + (padL + w1 / 2).toFixed(1) + '" y="' + (y + 18) + '" text-anchor="middle">' + esc(f1 + "%") + "</text>";
      }
      if (w2 > 0) {
        segs += '<rect class="res-phase-seg-f2" x="' + x2.toFixed(1) + '" y="' + (y + 5) + '" width="' + w2.toFixed(1) + '" height="18" rx="3"><title>' + esc(yr.year + " · 2ª Fase: " + f2 + "%") + "</title></rect>";
        if (w2 >= 36) segs += '<text class="res-phase-seg-txt" x="' + (x2 + w2 / 2).toFixed(1) + '" y="' + (y + 18) + '" text-anchor="middle">' + esc(f2 + "%") + "</text>";
      }
      if (w3 > 0) {
        segs += '<rect class="res-phase-seg-f3" x="' + x3.toFixed(1) + '" y="' + (y + 5) + '" width="' + w3.toFixed(1) + '" height="18" rx="3"><title>' + esc(yr.year + " · 3ª Fase: " + f3 + "%") + "</title></rect>";
        if (w3 >= 34) segs += '<text class="res-phase-seg-txt" x="' + (x3 + w3 / 2).toFixed(1) + '" y="' + (y + 18) + '" text-anchor="middle">' + esc(f3 + "%") + "</text>";
      }
      return (
        '<text class="res-svg-row-lbl" x="' + (padL - 8) + '" y="' + (y + 18) + '" text-anchor="end">' + esc(yr.year) + "</text>" +
        '<rect class="res-svg-track-bg" x="' + padL + '" y="' + (y + 5) + '" width="' + barArea + '" height="18" rx="3"></rect>' +
        segs +
        '<text class="res-svg-val-lbl" x="' + (padL + barArea + 8) + '" y="' + (y + 18) + '" text-anchor="start">' + esc(tagTxt) + "</text>"
      );
    }).join("");
    return (
      '<div class="res-nat-chart-wrap" style="margin:12px 0">' +
      "  <div><strong>Evolução da Composição de Pesos entre Fases (2020–2026) — " + esc(procName || "Edital") + "</strong></div>" +
      '  <div class="res-chart-legend">' +
      '    <span><i class="res-legend-swatch" style="background:var(--primary)"></i>1ª Fase (Teórica / Objetiva)</span>' +
      '    <span><i class="res-legend-swatch" style="background:var(--warn)"></i>2ª Fase (Prática / OSCE / Currículo / Saúde)</span>' +
      '    <span><i class="res-legend-swatch" style="background:var(--ok)"></i>3ª Fase (Currículo / TAF / Títulos)</span>' +
      "  </div>" +
      '  <svg class="res-phase-evo-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Evolução dos pesos entre fases de 2020 a 2026">' +
      bars +
      "  </svg>" +
      "</div>"
    );
  }

  function renderPhaseCriteriaCardsHtml(phaseObj) {
    if (!phaseObj || !Array.isArray(phaseObj.criteria) || !phaseObj.criteria.length) return "";
    var cards = phaseObj.criteria.map(function (cr, idx) {
      return (
        '<div class="res-criterion-card">' +
        '  <div class="res-criterion-head">' +
        '    <strong>' + (idx + 1) + ". " + esc(cr.topic || "Critério") + "</strong>" +
        '    <span class="res-phase-badge">' + esc(cr.weightRef || "Conforme edital") + "</span>" +
        "  </div>" +
        '  <p class="small-txt res-criterion-body"><strong>Como pontua:</strong> ' + esc(cr.howScored || "-") + "</p>" +
        '  <div class="res-criterion-pitfall small-txt"><strong>⚠ Pegadinha / o que zera:</strong> ' + esc(cr.pitfall || "-") + "</div>" +
        "</div>"
      );
    }).join("");
    return (
      '<div class="res-phase-block">' +
      '  <div class="res-phase-block-head">' +
      "    <div>" +
      '      <h4>' + esc(phaseObj.title || "Etapa") + "</h4>" +
      '      <p class="small-txt muted" style="margin:2px 0 0">' + esc(phaseObj.format || "") + "</p>" +
      "    </div>" +
      '    <span class="badge">' + esc(phaseObj.weightLabel || "-") + "</span>" +
      "  </div>" +
      '  <div class="res-phase-criteria-grid">' + cards + "</div>" +
      "</div>"
    );
  }

  function renderMultiPhaseDetailBlock(obs, proc, sectionId, isDossier) {
    var mp = obs && obs.multiPhaseCriteria2020_2026;
    if (!mp || !mp.byProcessId || !proc) return "";
    var info = mp.byProcessId[proc.id];
    if (!info) return "";
    var isCollapsed = isDossier && !!collapsedObsSections[sectionId];
    var headTitle = "0C. 2ª &amp; 3ª Fases: Critérios Topificados &amp; Evolução (2020–2026)";
    var w = info.weightsCurrent || { f1: 100, f2: 0, f3: 0 };
    var wStr = info.phasesCount === 3
      ? (w.f1 + "% / " + w.f2 + "% / " + w.f3 + "%")
      : (info.phasesCount === 2 ? (w.f1 + "% / " + w.f2 + "%") : (w.f1 + "% (Única)"));
    var badgeCls = info.phasesCount === 3 ? "is-f3" : (info.phasesCount === 2 ? "is-f2" : "is-f1");
    var evo = Array.isArray(info.evolution6Years) ? info.evolution6Years : [];
    var timelineHtml = evo.map(function (yr) {
      return (
        '<div class="res-phase-yr-card">' +
        '  <div class="res-phase-yr-top"><strong>' + esc(yr.year) + '</strong><span class="res-phase-tag">' + esc(yr.changeTag || "-") + "</span></div>" +
        '  <p class="small-txt muted" style="margin:4px 0 0">' + esc(yr.highlight || "-") + "</p>" +
        "</div>"
      );
    }).join("");

    var bodyInner =
      '<div class="kpi-strip res-dossier-kpi-strip" style="margin-bottom:12px">' +
      '  <div class="kpi-card"><div class="kpi-val"><span class="res-phase-count-pill ' + esc(badgeCls) + '">' + esc(info.phasesCount === 1 ? "Fase Única" : (info.phasesCount + " Fases")) + '</span></div><div class="kpi-lbl">Estrutura do Certame</div></div>' +
      '  <div class="kpi-card"><div class="kpi-val">' + esc(wStr) + '</div><div class="kpi-lbl">Pesos Atuais (F1 / F2 / F3)</div></div>' +
      '  <div class="kpi-card"><div class="kpi-val small-txt">' + esc(info.cnrmFrame || "Res. CNRM 17/2022") + '</div><div class="kpi-lbl">Enquadramento Normativo</div></div>' +
      '  <div class="kpi-card"><div class="kpi-val small-txt">' + esc(info.sources || "-") + '</div><div class="kpi-lbl">Fontes Oficiais</div></div>' +
      "</div>" +
      '<div class="res-dossier-note" style="margin-bottom:12px"><strong>Regra de Convocação &amp; Transição:</strong> ' + esc(info.cutoffRule || "-") + "</div>";

    if (info.phasesCount === 1) {
      bodyInner += '<div class="res-dossier-card"><p class="res-dossier-p"><strong>Sem 2ª ou 3ª fase separada:</strong> ' + esc(info.singlePhaseNote || "-") + "</p></div>";
    } else {
      if (info.phase2) bodyInner += renderPhaseCriteriaCardsHtml(info.phase2);
      if (info.phase3) bodyInner += renderPhaseCriteriaCardsHtml(info.phase3);
    }

    bodyInner +=
      renderPhaseWeightsEvolutionSvg(evo, proc.shortName || proc.name) +
      '<div class="res-phase-timeline-grid">' + timelineHtml + "</div>";

    if (isDossier) {
      return (
        '<div class="res-dossier-section' + (isCollapsed ? " is-collapsed" : "") + '" id="' + esc(sectionId) + '">' +
        renderObsTopicHead(sectionId, headTitle, "div") +
        '  <div class="res-dossier-body">' + bodyInner + "</div>" +
        "</div>"
      );
    }
    return (
      '<section class="panel" id="' + esc(sectionId) + '">' +
      '  <div class="panel-header">' +
      "    <div>" +
      '      <span class="hero-kicker">CRITÉRIOS TOPIFICADOS &amp; EVOLUÇÃO 2020–2026</span>' +
      '      <h3 style="margin:4px 0">' + esc(proc.shortName || proc.name) + " — " + esc(info.phasesLabel) + "</h3>" +
      "    </div>" +
      '    <button type="button" class="btn btn-primary btn-sm" data-fases-open-map="' + esc(proc.id) + '" data-fases-uf="' + esc(proc.uf || "SP") + '">Abrir Dossiê no Mapa →</button>' +
      "  </div>" +
      bodyInner +
      "</section>"
    );
  }

  function renderFasesTab(obs) {
    var mp = obs && obs.multiPhaseCriteria2020_2026;
    if (!mp || !mp.byProcessId) {
      return '<div class="panel empty-state"><h3>Base de critérios de 2ª e 3ª fases não carregada.</h3><p class="muted">Verifique se fases_criterios_evolucao_2020_2026.js está registrado em data/manifest.js.</p></div>';
    }
    var procs = Array.isArray(obs.processes) ? obs.processes : [];
    var byId = mp.byProcessId;
    var c3 = 0, c2 = 0, c1 = 0;
    var i;
    for (i = 0; i < procs.length; i++) {
      var it = byId[procs[i].id];
      if (!it) continue;
      if (it.phasesCount === 3) c3++;
      else if (it.phasesCount === 2) c2++;
      else c1++;
    }

    var nq = normalizeText(fasesSearch).trim();
    var filtered = procs.filter(function (p) {
      var info = byId[p.id];
      if (!info) return false;
      if (fasesFilter === "multi" && info.phasesCount < 2) return false;
      if (fasesFilter === "3f" && info.phasesCount !== 3) return false;
      if (fasesFilter === "2f" && info.phasesCount !== 2) return false;
      if (fasesFilter === "1f" && info.phasesCount !== 1) return false;
      if (!nq) return true;
      return normalizeText([p.name, p.shortName, p.uf, p.bancaAtual, info.phasesLabel].join(" ")).indexOf(nq) !== -1;
    });

    var activeProc = findProcessById(obs, selectedFasesProcId);
    if (!activeProc || !filtered.some(function (fp) { return fp.id === activeProc.id; })) {
      activeProc = filtered[0] || findProcessById(obs, "unifesp") || procs[0];
    }

    var filterDefs = [
      { id: "multi", label: "Todos Multi-fase (" + (c3 + c2) + ")" },
      { id: "3f", label: "3 Fases (" + c3 + ")" },
      { id: "2f", label: "2 Fases (" + c2 + ")" },
      { id: "1f", label: "Fase Única (" + c1 + ")" }
    ];
    var filterBtnsHtml = filterDefs.map(function (fd) {
      return '<button type="button" class="filter-chip ' + (fasesFilter === fd.id ? "is-active" : "") + '" data-fases-filter="' + esc(fd.id) + '">' + esc(fd.label) + "</button>";
    }).join("");

    var sf = global.StudyFormatters;
    var distChartHtml = (sf && typeof sf.buildStackedBarChartSvg === "function")
      ? sf.buildStackedBarChartSvg({
          title: "Distribuição dos 78 Processos por Estrutura de Fases (2020–2026)",
          svgClass: "res-fases-dist-svg",
          ariaLabel: "Proporção de processos com 3 fases, 2 fases e fase única",
          segments: [
            { label: "3 Fases (Prática/OSCE ou TAF/AMB)", value: c3, color: "var(--ok)" },
            { label: "2 Fases (Currículo / Prática)", value: c2, color: "var(--primary)" },
            { label: "Fase Única (100% Objetiva)", value: c1, color: "var(--warn)" }
          ],
          height: 22
        })
      : "";

    var cnrmFormats = Array.isArray(mp.cnrmNormative && mp.cnrmNormative.formats) ? mp.cnrmNormative.formats : [];
    var cnrmCardsHtml = cnrmFormats.map(function (fm) {
      return (
        '<div class="res-dossier-card">' +
        '  <div class="res-criterion-head"><strong>' + esc(fm.label) + '</strong><span class="res-phase-badge">' + esc(fm.weights) + "</span></div>" +
        '  <p class="small-txt muted" style="margin:6px 0 0">' + esc(fm.desc) + "</p>" +
        "</div>"
      );
    }).join("");

    var macroArr = Array.isArray(mp.macroEvolution2020_2026) ? mp.macroEvolution2020_2026 : [];
    var macroCardsHtml = macroArr.map(function (mc) {
      return (
        '<div class="res-phase-yr-card">' +
        '  <div class="res-phase-yr-top"><strong>' + esc(mc.period) + '</strong><span class="res-phase-tag">' + esc(mc.tag) + "</span></div>" +
        '  <p class="small-txt muted" style="margin:4px 0 0">' + esc(mc.summary) + "</p>" +
        "</div>"
      );
    }).join("");

    var dirBtnsHtml = filtered.map(function (p) {
      var info = byId[p.id];
      var isAct = activeProc && p.id === activeProc.id;
      var cls = info.phasesCount === 3 ? "is-f3" : (info.phasesCount === 2 ? "is-f2" : "is-f1");
      return (
        '<button type="button" class="res-fases-proc-btn ' + (isAct ? "is-active" : "") + '" data-fases-proc="' + esc(p.id) + '">' +
        '  <span class="res-fases-proc-name">' + esc(p.shortName || p.name) + ' <small class="muted">(' + esc(p.uf) + ")</small></span>" +
        '  <span class="res-phase-count-pill ' + esc(cls) + '">' + esc(info.phasesCount + "F") + "</span>" +
        "</button>"
      );
    }).join("");

    return (
      '<div class="res-obs-stack">' +
      '  <section class="panel">' +
      '    <span class="hero-kicker">RESOLUÇÃO CNRM Nº 17/2022 · 2020–2026</span>' +
      '    <h2>' + esc(mp.meta && mp.meta.title || "Critérios de 2ª e 3ª Fases") + "</h2>" +
      '    <p class="muted">' + esc(mp.meta && mp.meta.subtitle || "") + "</p>" +
      distChartHtml +
      '    <h4 style="margin:14px 0 8px">' + esc(mp.cnrmNormative && mp.cnrmNormative.title || "Formatos Oficiais CNRM 17/2022") + "</h4>" +
      '    <div class="res-phase-criteria-grid">' + cnrmCardsHtml + "</div>" +
      '    <h4 style="margin:16px 0 8px">Os 5 Macro-Movimentos dos Últimos 6 Anos (2020–2026)</h4>' +
      '    <div class="res-phase-timeline-grid">' + macroCardsHtml + "</div>" +
      "  </section>" +
      '  <section class="panel">' +
      '    <div class="panel-header">' +
      "      <div>" +
      "        <h3>Selecione o Processo Seletivo (" + filtered.length + " exibidos)</h3>" +
      '        <p class="small-txt muted">Clique em qualquer instituição para ver os critérios topificados e a evolução anual 2020–2026.</p>' +
      "      </div>" +
      '      <div class="resumo-filter-row">' + filterBtnsHtml + "</div>" +
      "    </div>" +
      '    <input type="search" id="obs-fases-search" class="res-input" style="margin-bottom:12px" placeholder="Buscar processo (ex.: UNIFESP, USP-RP, Einstein, PSU-MG, Forças Armadas, SES-PE...)" value="' + esc(fasesSearch) + '" />' +
      '    <div class="res-fases-directory-grid">' + dirBtnsHtml + "</div>" +
      "  </section>" +
      renderMultiPhaseDetailBlock(obs, activeProc, "obs-fases-detail", false) +
      "</div>"
    );
  }

  function render(container, api) {
    loadUiState();
    var obs = api && typeof api.getResidencyObservatory === "function" ? api.getResidencyObservatory() : null;
    if (!obs) {
      container.innerHTML = '<div class="panel empty-state"><h3>Observatório de Residência Médica indisponível.</h3><p class="muted">Verifique se o módulo observatorio_residencia_2020_2026.js está listado em data/manifest.js.</p></div>';
      return;
    }

    var procsCount = Array.isArray(obs.processes) ? obs.processes.length : 0;
    var statesCount = Array.isArray(obs.statesCoverage27) ? obs.statesCoverage27.length : 0;
    var liveInfo = global.ROADMAP_RESIDENCY_LIVE_UPDATES || {};
    var portalsCount = Array.isArray(liveInfo.portals) ? liveInfo.portals.length : 0;

    var specCatalogCount = Array.isArray(obs.specialtyProfilesCatalog) ? obs.specialtyProfilesCatalog.length : 63;
    var subTabsHtml = [
      { id: "panorama", label: "Panorama & Tabelas (2020–2026)" },
      { id: "vagas2027", label: "Banco de Vagas & Editais 2027" },
      { id: "fases", label: "2ª & 3ª Fases (Critérios 2020–2026)" },
      { id: "mapa", label: "Mapa Interativo BR" },
      { id: "estados", label: "Mapa " + (statesCount || 27) + " UFs (Estados + DF)" },
      { id: "processos", label: "Processos & Editais (" + procsCount + ")" },
      { id: "bancas", label: "Editais, Bancas & Anulações" },
      { id: "especialidades", label: "Perfis por Área (" + specCatalogCount + " · Esp. & R+)" },
      { id: "relatorio", label: "Relatório Geral & Meta 90%" }
    ].map(function (st) {
      return '<button type="button" class="subtab ' + (activeSubTab === st.id ? "is-active" : "") + '" data-obs-subtab="' + esc(st.id) + '">' + esc(st.label) + "</button>";
    }).join("");

    var bodyHtml = "";
    if (activeSubTab === "vagas2027") bodyHtml = renderVagas2027Tab(obs);
    else if (activeSubTab === "fases") bodyHtml = renderFasesTab(obs);
    else if (activeSubTab === "mapa") bodyHtml = renderMapaTab(obs);
    else if (activeSubTab === "estados") bodyHtml = renderEstadosTab(obs);
    else if (activeSubTab === "processos") bodyHtml = renderProcessosTab(obs);
    else if (activeSubTab === "bancas") bodyHtml = renderBancasTab(obs);
    else if (activeSubTab === "especialidades") bodyHtml = renderEspecialidadesTab(obs);
    else if (activeSubTab === "relatorio") bodyHtml = renderRelatorioTab(obs);
    else bodyHtml = renderPanoramaTab(obs);

    container.innerHTML =
      '<div class="res-obs-page">' +
      '  <div class="panel home-hero res-obs-hero">' +
      '    <div class="home-hero-top">' +
      "      <div>" +
      '        <span class="hero-kicker">PROJETO MEDICINA 1–12 · INTELIGÊNCIA DE EDITAIS &amp; PROVAS (2020–2026)</span>' +
      '        <h1 class="home-main-title">' + esc(obs.title) + "</h1>" +
      '        <p class="muted">' + esc(obs.subtitle) + " — " + esc(obs.updatedLabel) + (portalsCount ? " · Radar semanal ativo (" + portalsCount + " portais)" : "") + ".</p>" +
      "      </div>" +
      '      <div class="res-obs-actions"><button type="button" class="btn btn-primary btn-sm" id="obs-jump-v27">Banco 2027 →</button><button type="button" class="btn btn-ghost btn-sm" id="obs-hero-home">← Voltar ao Início</button></div>' +
      "    </div>" +
      '    <div class="kpi-strip home-kpi-strip">' +
      '      <div class="kpi-card"><div class="kpi-val">' + esc(procsCount) + " / " + esc(statesCount || 27) + '</div><div class="kpi-lbl">Certames &amp; Editais em ' + esc(statesCount || 27) + " UFs (Estados + DF)</div></div>" +
      '      <div class="kpi-card"><div class="kpi-val">80,8%</div><div class="kpi-lbl">Ocupação R1 CNRM (2024) · ociosidade caiu de 27,8% para 19,2%</div></div>' +
      '      <div class="kpi-card"><div class="kpi-val">98.034</div><div class="kpi-lbl">Inscritos no ENARE/ENAMED 2026 (~8.287 vagas; 11,83 c/v)</div></div>' +
      '      <div class="kpi-card"><div class="kpi-val">' + (portalsCount ? esc(portalsCount + " portais") : "75,4k–80k") + '</div><div class="kpi-lbl">' + (portalsCount ? "Monitorados semanalmente (" + esc(liveInfo.lastCheckedDate || "2026") + ")" : "Estoque Total CNRM (R1–R3+; ~27,9% ociosidade)") + "</div></div>" +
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
