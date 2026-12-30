#!/usr/bin/env node
/**
 * 16_deep_regression_tests.js — Suíte profunda de testes unitários e de regressão (v58)
 *
 * Verifica:
 *   1) Sistema de exatamente 3 temas (dark, ocean, light) e fallback seguro para inválidos
 *   2) Layout para Tela Vertical (on/off/auto), body.is-vertical-layout e persistência
 *   3) Performance de extractAcronyms (< 100 ms em todos os 72 tópicos) + modos auto/always/hidden
 *   4) Toggle da barra de configuração de leitura (hrb)
 *   5) Residência BR v57 (hoi/hop com seleção múltipla, recolher tópicos csec, SVG c/v 860px sem recorte)
 *   6) Modal Maximizar (remove IDs duplicados e prioridade da tecla Escape sem desativar Modo Foco)
 *   7) Zero variáveis CSS indefinidas e zero funções mortas em assets/js/
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const ROOT = path.resolve(__dirname, "..");

function createHarness(navOverride) {
  const store = {};
  const elCache = {};
  const docListeners = {};

  function makeEl(tag, id) {
    const cls = new Set();
    const attrs = id ? { id } : {};
    const children = [];
    const listeners = {};
    const el = {
      tagName: String(tag || "DIV").toUpperCase(),
      id: id || "",
      hidden: false,
      checked: false,
      disabled: false,
      value: "",
      textContent: "",
      _innerHTML: "",
      style: {},
      dataset: {},
      _attrs: attrs,
      _classes: cls,
      _children: children,
      classList: {
        add(...n) { n.forEach((x) => cls.add(x)); },
        remove(...n) { n.forEach((x) => cls.delete(x)); },
        toggle(n, force) {
          const on = force === undefined ? !cls.has(n) : !!force;
          if (on) cls.add(n); else cls.delete(n);
          return on;
        },
        contains(n) { return cls.has(n); },
      },
      get innerHTML() { return this._innerHTML; },
      set innerHTML(v) { this._innerHTML = String(v == null ? "" : v); children.length = 0; },
      getAttribute(k) { return k in attrs ? attrs[k] : null; },
      setAttribute(k, v) { attrs[k] = String(v); if (k === "id") this.id = String(v); },
      removeAttribute(k) { delete attrs[k]; if (k === "id") this.id = ""; },
      appendChild(child) { children.push(child); return child; },
      remove() {},
      focus() {},
      closest() { return null; },
      scrollIntoView() {},
      addEventListener(type, fn) {
        if (!listeners[type]) listeners[type] = [];
        listeners[type].push(fn);
      },
      removeEventListener() {},
      cloneNode() {
        const c = makeEl(this.tagName, this.id);
        c._innerHTML = this._innerHTML;
        Object.keys(attrs).forEach((k) => { c._attrs[k] = attrs[k]; });
        cls.forEach((k) => c._classes.add(k));
        return c;
      },
      querySelectorAll() { return []; },
      querySelector() { return null; },
    };
    return el;
  }

  function getEl(id) {
    if (!elCache[id]) elCache[id] = makeEl("DIV", id);
    return elCache[id];
  }

  const rootDoc = makeEl("HTML", "");
  const bodyEl = makeEl("BODY", "");
  const ctx = {
    console,
    setTimeout,
    clearTimeout,
    setInterval: () => 1,
    clearInterval() {},
    scrollTo() {},
    print() {},
    navigator: Object.assign({ userAgent: "DeepTest/1.0", onLine: true }, navOverride || {}),
    location: { protocol: "https:", hostname: "mheloisa3ccr-design.github.io" },
    innerWidth: 1280,
    innerHeight: 800,
    pageYOffset: 0,
    scrollY: 0,
    localStorage: {
      getItem: (k) => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
      removeItem: (k) => { delete store[k]; },
    },
    document: {
      documentElement: rootDoc,
      head: makeEl("HEAD", ""),
      body: bodyEl,
      activeElement: null,
      getElementById: getEl,
      querySelector() { return null; },
      querySelectorAll() { return []; },
      createElement: (tag) => makeEl(tag, ""),
      addEventListener(type, fn) {
        if (!docListeners[type]) docListeners[type] = [];
        docListeners[type].push(fn);
      },
      removeEventListener() {},
      _fire(type, ev) {
        (docListeners[type] || []).forEach((fn) => fn(ev || { preventDefault() {}, stopPropagation() {} }));
      },
    },
    window: {},
  };
  ctx.window = ctx;
  ctx.global = ctx;
  ctx.globalThis = ctx;

  for (const rel of [
    "assets/js/core/registry.js",
    "assets/js/core/state.js",
    "assets/js/core/formatters.js",
    "assets/js/core/quiz_engine.js",
    "assets/js/core/engine.js",
    "data/manifest.js",
  ]) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), ctx, { filename: rel });
  }
  for (const rel of ctx.window.ROADMAP_MANIFEST || []) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), ctx, { filename: rel });
  }
  ctx.window.StudyEngine.boot();
  return { ctx, store, elCache, getEl, makeEl };
}

const results = [];
function runSuite(name, fn) {
  const t0 = Date.now();
  fn();
  results.push({ suite: name, ok: true, ms: Date.now() - t0 });
}

const { ctx, store, getEl, makeEl } = createHarness();
const R = ctx.window.StudyRoadmap;
const S = ctx.window.StudyState;
const E = ctx.window.StudyEngine;
const VE = ctx.window.StudyVisualEnrichment;

// Suite 1: 3-Theme System (NO sepia, NO high-contrast)
runSuite("themes_3_exact_and_fallback", () => {
  S.setTheme("dark");
  assert.strictEqual(ctx.document.documentElement.getAttribute("data-theme"), "dark");
  assert.strictEqual(getEl("meta-theme-color").getAttribute("content"), "#131819");

  S.setTheme("ocean");
  assert.strictEqual(ctx.document.documentElement.getAttribute("data-theme"), "ocean");
  assert.strictEqual(getEl("meta-theme-color").getAttribute("content"), "#0e141b");

  S.setTheme("light");
  assert.strictEqual(ctx.document.documentElement.getAttribute("data-theme"), "light");
  assert.strictEqual(getEl("meta-theme-color").getAttribute("content"), "#f3f5f3");

  for (const bad of ["sepia", "high-contrast", "neon", ""]) {
    S.setTheme(bad);
    assert.strictEqual(ctx.document.documentElement.getAttribute("data-theme"), "dark", `Invalid theme ${bad} must fall back to dark`);
  }
});

// Suite 2: Vertical Screen Layout
runSuite("vertical_screen_layout_modes", () => {
  E.setVerticalLayout("on");
  assert.strictEqual(E.isVerticalLayout(), true);
  assert.strictEqual(ctx.document.body.classList.contains("is-vertical-layout"), true);
  assert.strictEqual(S.getPreference("verticalLayout"), "on");

  E.setVerticalLayout("off");
  assert.strictEqual(E.isVerticalLayout(), false);
  assert.strictEqual(ctx.document.body.classList.contains("is-vertical-layout"), false);
  assert.strictEqual(S.getPreference("verticalLayout"), "off");

  ctx.innerWidth = 720;
  ctx.innerHeight = 1280;
  E.setVerticalLayout("auto");
  assert.strictEqual(E.isVerticalLayout(), true, "Portrait viewport should auto-activate vertical layout");

  ctx.innerWidth = 1280;
  ctx.innerHeight = 800;
  E.setVerticalLayout("auto");
  assert.strictEqual(E.isVerticalLayout(), false, "Landscape viewport should stay horizontal in auto mode");
});

// Suite 3: Acronym Performance & Auto/Always/Hidden Modes
runSuite("acronyms_perf_and_visibility_modes", () => {
  const weeks = R.getAllWeeks();
  let totalTopics = 0;
  const t0 = Date.now();
  for (const w of weeks) {
    for (const tp of w.topics || []) {
      totalTopics++;
      const res = VE.extractAcronyms((tp.title || "") + " " + (tp.summary || "") + " " + (tp.bullets || []).join(" "), 12);
      assert.ok(Array.isArray(res) && res.length <= 12);
    }
  }
  const elapsed = Date.now() - t0;
  assert.ok(totalTopics >= 70, `Expected >= 70 topics, got ${totalTopics}`);
  assert.ok(elapsed < 100, `extractAcronyms across ${totalTopics} topics took ${elapsed}ms (expected < 100ms)`);

  const resPlugin = R.getTabPlugins().find((p) => p.id === "resumos_diarios");
  store["clinmed_resumos_ui_v1"] = JSON.stringify({ w: 1, d: "d1", f: "cardiologia", dp: "completo", ac: "hidden" });
  const tHidden = makeEl("DIV");
  resPlugin.render(tHidden, R);
  const openCountHidden = (tHidden.innerHTML.match(/<div class="acronym-grid">/g) || []).length;
  assert.strictEqual(openCountHidden, 0, "ac=hidden must collapse all acronym grids");

  store["clinmed_resumos_ui_v1"] = JSON.stringify({ w: 1, d: "d1", f: "cardiologia", dp: "completo", ac: "always" });
  const tAlways = makeEl("DIV");
  resPlugin.render(tAlways, R);
  const closedCountAlways = (tAlways.innerHTML.match(/<div class="acronym-grid" hidden>/g) || []).length;
  assert.strictEqual(closedCountAlways, 0, "ac=always must open all acronym grids");
});

// Suite 4: Reading Configuration Bar Toggle (hrb)
runSuite("reading_config_bar_toggle", () => {
  const resPlugin = R.getTabPlugins().find((p) => p.id === "resumos_diarios");
  store["clinmed_resumos_ui_v1"] = JSON.stringify({ w: 1, d: "d1", f: "all", dp: "completo", hrb: false });
  const tShow = makeEl("DIV");
  resPlugin.render(tShow, R);
  assert.ok(!/<div class="resumo-reading-bar" id="resumo-reading-bar"[^>]*\bhidden\b/.test(tShow.innerHTML));

  store["clinmed_resumos_ui_v1"] = JSON.stringify({ w: 1, d: "d1", f: "all", dp: "completo", hrb: true });
  const tHide = makeEl("DIV");
  resPlugin.render(tHide, R);
  assert.ok(/<div class="resumo-reading-bar" id="resumo-reading-bar"[^>]*\bhidden\b/.test(tHide.innerHTML));
  assert.ok(tHide.innerHTML.includes("Mostrar config."));
  delete store["clinmed_resumos_ui_v1"];
});

// Suite 5: Residência BR v57 (hide unselected, multi-pin, collapse, SVG 860px)
runSuite("residencia_br_v57_controls_and_svg", () => {
  const obsPlugin = R.getTabPlugins().find((p) => p.id === "observatorio_residencia");
  store["clinmed_res_obs_ui_v1"] = JSON.stringify({
    tab: "mapa",
    fuf: "SP",
    hoi: true,
    hop: true,
    sinsts: ["usp_sp", "unicamp_sp"],
    csec: { "obs-dos-s1": true },
  });
  const t = makeEl("DIV");
  obsPlugin.render(t, R);
  const h = t.innerHTML;
  assert.ok(h.includes("Mostrar todas ("), "hoi=true must display Mostrar todas");
  assert.ok(h.includes("Mostrar todos ("), "hop=true must display Mostrar todos");
  assert.ok(h.includes('id="obs-dos-s1"') && /res-dossier-section is-collapsed" id="obs-dos-s1"/.test(h), "obs-dos-s1 must render collapsed");
  assert.ok(h.includes('viewBox="0 0 860 '), "res-spec-cv-svg must use widened 860px viewBox to prevent right clipping");
  assert.ok(!/\bundefined\b/.test(h) && !/\bNaN\b/.test(h), "No undefined/NaN in dossier HTML");
  delete store["clinmed_res_obs_ui_v1"];
});

// Suite 6: Maximize Modal & Escape Priority (does not kill Focus Mode)
runSuite("maximize_modal_and_escape_priority", () => {
  getEl("img-lightbox").hidden = true;
  getEl("quick-nav-modal").hidden = true;
  getEl("tools-menu").hidden = true;
  getEl("theme-menu").hidden = true;
  E.setFocusMode(true, { autoRoute: false });
  assert.strictEqual(ctx.document.body.classList.contains("is-focus-mode"), true);

  const sample = makeEl("DIV", "sample-card");
  sample.innerHTML = '<div id="dup-id">Conteúdo</div>';
  E.openMaximizeModal("Título Teste", sample);
  assert.strictEqual(getEl("content-max-modal").hidden, false);
  assert.strictEqual(getEl("content-max-title").textContent, "Título Teste");

  ctx.document._fire("keydown", { key: "Escape", preventDefault() {}, stopPropagation() {} });
  assert.strictEqual(getEl("content-max-modal").hidden, true, "Escape must close Maximize Modal");
  assert.strictEqual(ctx.document.body.classList.contains("is-focus-mode"), true, "First Escape must preserve Focus Mode");

  ctx.document._fire("keydown", { key: "Escape", preventDefault() {}, stopPropagation() {} });
  assert.strictEqual(ctx.document.body.classList.contains("is-focus-mode"), false, "Second Escape must disable Focus Mode");
});

// Suite 7: Zero undefined CSS vars & zero dead functions in assets/js/
runSuite("css_vars_and_dead_code_clean", () => {
  const css = fs.readFileSync(path.join(ROOT, "assets/css/app.css"), "utf8");
  const defs = new Set([...css.matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)].map((m) => m[1]));
  const uses = [...css.matchAll(/var\(\s*(--[a-zA-Z0-9_-]+)/g)].map((m) => m[1]);
  const undef = uses.filter((u) => !defs.has(u));
  assert.deepStrictEqual(undef, [], `Undefined CSS variables found: ${Array.from(new Set(undef)).join(", ")}`);

  const jsDir = path.join(ROOT, "assets/js");
  const jsFiles = [];
  (function walk(d) {
    for (const f of fs.readdirSync(d)) {
      const p = path.join(d, f);
      if (fs.statSync(p).isDirectory()) walk(p);
      else if (f.endsWith(".js")) jsFiles.push(p);
    }
  })(jsDir);
  const dead = [];
  for (const f of jsFiles) {
    const src = fs.readFileSync(f, "utf8");
    const fns = [...src.matchAll(/function\s+([a-zA-Z0-9_]+)\s*\(/g)].map((m) => m[1]);
    for (const fn of fns) {
      const count = (src.match(new RegExp("\\b" + fn + "\\b", "g")) || []).length;
      if (count === 1) dead.push(`${path.basename(f)}:${fn}`);
    }
  }
  assert.deepStrictEqual(dead, [], `Dead unused functions found: ${dead.join(", ")}`);
});

// Suite 8: v59 Cloud Sync 10-min cadence (no infinite loop) & Topbar layout guards
runSuite("v59_cloud_sync_10min_and_topbar_guards", () => {
  const CS = ctx.window.StudyCloudSync;
  assert.ok(CS, "StudyCloudSync must be exposed");
  assert.strictEqual(CS.SYNC_INTERVAL_MS, 600000, "Cloud sync interval must be exactly 10 minutes (600000 ms)");

  const cur = ctx.window.StudyState.get();
  const sample = Object.assign({}, cur, { verticalLayout: "on" });
  const merged = CS.mergeStates(sample, sample, true);
  assert.strictEqual(merged.verticalLayout, "on", "mergeStates must preserve verticalLayout='on'");
  assert.strictEqual(
    JSON.stringify(merged),
    JSON.stringify(sample),
    "mergeStates(s, s, true) must be strictly idempotent to avoid infinite sync loops"
  );
  const mergedOff = CS.mergeStates(
    Object.assign({}, cur, { verticalLayout: "off" }),
    Object.assign({}, cur, { verticalLayout: "auto" }),
    true
  );
  assert.strictEqual(mergedOff.verticalLayout, "off", "mergeStates must keep explicit verticalLayout preference");

  const syncBefore = CS.getSyncState();
  for (let i = 0; i < 5; i++) {
    ctx.window.StudyState.toggleTopic("__v59_throttle_test__");
  }
  const syncAfter = CS.getSyncState();
  assert.strictEqual(syncAfter.hasPendingChanges, true, "Local changes must mark hasPendingChanges=true");
  assert.strictEqual(syncAfter.lastPushMs, syncBefore.lastPushMs, "Rapid toggles must NOT trigger immediate cloud push");
  ctx.window.StudyState.toggleTopic("__v59_throttle_test__");

  const cloudSrc = fs.readFileSync(path.join(ROOT, "assets/js/plugins/cloud_sync_plugin.js"), "utf8");
  assert.strictEqual(/\.onSnapshot\s*\(/.test(cloudSrc), false, "cloud_sync_plugin.js must not use onSnapshot loop");
  assert.strictEqual(/\}\s*,\s*900\s*\)/.test(cloudSrc), false, "cloud_sync_plugin.js must not use 900ms debounce push");

  const css = fs.readFileSync(path.join(ROOT, "assets/css/app.css"), "utf8");
  assert.ok(/--topbar-h\s*:/.test(css), "app.css must define --topbar-h");
  assert.ok(css.includes("top: calc(var(--topbar-h, 64px) + 6px)"), ".study-visual-pane.is-pinned-top must use --topbar-h");
  const topbarBlockMatch = css.match(/\/\* ==================== TOPBAR ==================== \*\/([\s\S]*?)\.topbar-left/);
  assert.ok(topbarBlockMatch, "Topbar CSS block must exist");
  assert.strictEqual(/backdrop-filter/.test(topbarBlockMatch[1]), false, ".topbar must not use backdrop-filter (prevents scroll flicker glitch)");
});

// Suite 9: v60 Safari MacBook Reader Mode & WebKit CSS guards
runSuite("v60_safari_macbook_reader_layout", () => {
  const resPlugin = R.getTabPlugins().find((p) => p && p.id === "resumos_diarios");
  assert.ok(resPlugin, "resumos_diarios plugin must exist");

  const c1 = makeEl("DIV", "");
  resPlugin.render(c1, R);
  const h1 = c1.innerHTML || "";
  assert.ok(h1.includes('<h1 class="resumo-main-title">'), "resumos_diarios must expose semantic <h1> for Safari Reader");
  assert.ok(h1.includes("data-resumo-reader-toggle="), "Must provide 1-click Reader Mode toggle");
  assert.ok(h1.includes('data-read-lm="reader"'), "Must include Reader Safari option in Visão");
  assert.ok(h1.includes('data-read-ff="serif"'), "Must include Serifa font option");

  const prevPref = store.clinmed_resumos_ui_v1;
  store.clinmed_resumos_ui_v1 = JSON.stringify({ lm: "reader", ff: "serif", w: 1, d: "d1" });
  const c2 = makeEl("DIV", "");
  resPlugin.render(c2, R);
  const h2 = c2.innerHTML || "";
  assert.ok(h2.includes("is-layout-reader"), "Reader mode must apply is-layout-reader");
  assert.ok(h2.includes("is-font-serif"), "Serif font must apply is-font-serif");
  assert.ok(!/data-level-pane="[^"]+"\s+hidden/.test(h2), "Reader mode must show all 4 progressive layers without hidden");
  assert.ok(h2.includes('class="reader-layer-heading"'), "Reader mode must render layer headings");
  assert.ok(h2.includes('class="study-reader-figure'), "Reader mode must render semantic <figure>");
  assert.ok(h2.includes("<figcaption"), "Reader mode must render semantic <figcaption>");
  if (prevPref === undefined) delete store.clinmed_resumos_ui_v1;
  else store.clinmed_resumos_ui_v1 = prevPref;

  const css = fs.readFileSync(path.join(ROOT, "assets/css/app.css"), "utf8");
  assert.ok(css.includes("position: -webkit-sticky;"), "app.css must include -webkit-sticky for Safari");
  assert.ok(css.includes("top: 0;\n  right: 0;\n  bottom: 0;\n  left: 0;\n  inset: 0;") || css.includes("top: 0;\r\n  right: 0;\r\n  bottom: 0;\r\n  left: 0;\r\n  inset: 0;"), "app.css must provide physical fallbacks before inset: 0");
  assert.ok(css.includes('"New York"') && css.includes('"SF Pro Text"'), "app.css must include Apple SF Pro Text / New York typography");
  assert.ok(css.includes(".resumo-page.is-layout-reader"), "app.css must style .resumo-page.is-layout-reader");
});

// Suite 10: v61 Focus Mode layout fix isolated strictly to Safari on MacBook (Windows untouched)
runSuite("v61_safari_mac_focus_mode_isolation", () => {
  const macSafari = createHarness({
    platform: "MacIntel",
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Safari/605.1.15",
  });
  assert.strictEqual(macSafari.ctx.document.documentElement.classList.contains("is-macos"), true, "Mac Safari must add is-macos");
  assert.strictEqual(macSafari.ctx.document.body.classList.contains("is-safari-mac"), true, "Mac Safari must add is-safari-mac");
  assert.strictEqual(macSafari.ctx.window.StudyEngine.isSafariMac(), true, "isSafariMac() must be true on Mac Safari");

  const winFirefox = createHarness({
    platform: "Win32",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:135.0) Gecko/20100101 Firefox/135.0",
  });
  assert.strictEqual(winFirefox.ctx.document.documentElement.classList.contains("is-macos"), false, "Windows Firefox must NOT add is-macos");
  assert.strictEqual(winFirefox.ctx.document.body.classList.contains("is-safari-mac"), false, "Windows Firefox must NOT add is-safari-mac");
  assert.strictEqual(winFirefox.ctx.window.StudyEngine.isSafariMac(), false, "isSafariMac() must be false on Windows Firefox");

  const winChrome = createHarness({
    platform: "Win32",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/132.0.0.0 Safari/537.36",
  });
  assert.strictEqual(winChrome.ctx.document.body.classList.contains("is-safari-mac"), false, "Windows Chrome must NOT add is-safari-mac");
  assert.strictEqual(winChrome.ctx.window.StudyEngine.isSafariMac(), false, "isSafariMac() must be false on Windows Chrome");

  const css = fs.readFileSync(path.join(ROOT, "assets/css/app.css"), "utf8");
  const idx960 = css.indexOf("@media (max-width: 960px)");
  const idxV61 = css.indexOf("body.is-safari-mac.is-focus-mode");
  assert.ok(idx960 !== -1 && idxV61 > idx960, "v61 Safari Mac Focus Mode rules must appear after @media (max-width: 960px)");
  assert.ok(css.includes("body.is-safari-mac.is-focus-mode .resumo-page:not(.is-layout-reader) .topic-level-tabs"), "Must scope 2x2 tabs grid to non-reader Safari Mac focus mode");
  assert.ok(css.includes("body.is-focus-mode .main-content {\n  max-width: 820px;") || css.includes("body.is-focus-mode .main-content {\r\n  max-width: 820px;"), "Windows generic body.is-focus-mode .main-content must remain untouched at 820px");
});

// Suite 11: v62 Official links + cursinhos + Wayback Machine + Unified Map + Radar/Guia Hub
runSuite("v62_official_links_radar_and_unified_map", () => {
  const obs = R.getResidencyObservatory();
  const procs = obs.processes || [];
  assert.strictEqual(procs.length, 78, "Expected 78 residency processes");
  const mod = obs.officialLinksAndRadar;
  assert.ok(mod && mod.byProcessId, "officialLinksAndRadar module must be registered");
  const byId = mod.byProcessId;

  for (const p of procs) {
    const rd = byId[p.id];
    assert.ok(rd, `Missing officialLinksAndRadar entry for ${p.id}`);
    assert.ok(/^https:\/\//.test(rd.officialPortal), `officialPortal must be https for ${p.id}`);
    assert.ok(rd.waybackTimelineUrl.includes("web.archive.org"), `waybackTimelineUrl must point to Wayback for ${p.id}`);
    assert.ok(rd.cursinhos && rd.cursinhos.medwayGuia && rd.cursinhos.medwayRadar && rd.cursinhos.estrategiaMed && rd.cursinhos.medcof && rd.cursinhos.setimoAno, `Missing cursinho hub for ${p.id}`);
    assert.ok(Array.isArray(rd.radarCronograma) && rd.radarCronograma.length >= 4, `radarCronograma invalid for ${p.id}`);
    assert.ok(rd.guiaResumo && rd.guiaResumo.comoFunciona && rd.guiaResumo.estrategiaProva, `guiaResumo invalid for ${p.id}`);
  }
  assert.strictEqual(byId.enare_enamed.vagasUrl, "https://enare2026.conhecimento.fgv.br/vagas/", "ENARE vagasUrl must match official FGV map");

  const prevObs = store.clinmed_res_obs_ui_v1;
  store.clinmed_res_obs_ui_v1 = JSON.stringify({ tab: "mapa", fuf: "SP", fproc: "usp_sp" });
  const obsPlugin = R.getTabPlugins().find((p) => p && p.id === "observatorio_residencia");
  assert.ok(obsPlugin, "observatorio_residencia plugin must exist");
  const hObs = createHarness();
  hObs.store.clinmed_res_obs_ui_v1 = store.clinmed_res_obs_ui_v1;
  const obsP = hObs.ctx.window.StudyRoadmap.getTabPlugins().find((p) => p && p.id === "observatorio_residencia");
  const el = hObs.makeEl("DIV", "");
  obsP.render(el, hObs.ctx.window.StudyRoadmap);
  const html = el.innerHTML || "";
  assert.ok(html.includes('id="obs-dos-radar"'), "Radar block obs-dos-radar must render");
  assert.ok(html.includes('id="obs-dos-guia"'), "Guia block obs-dos-guia must render");
  assert.ok(html.includes("web.archive.org"), "Wayback links must render");
  assert.ok(html.includes("medway.com.br"), "Medway links must render");
  assert.ok(html.includes("estrategia.com"), "Estratégia MED link must render");
  assert.ok(html.includes("medcof"), "MedCof link must render");
  assert.ok(html.includes("setimoano"), "Sétimo Ano link must render");
  assert.ok(html.includes("enare2026.conhecimento.fgv.br/vagas/"), "Unified ENARE FGV vacancy map link must render");
  const badBlanks = (html.match(/<a\b[^>]*target="_blank"[^>]*>/gi) || []).filter((t) => !/rel="[^"]*noopener/i.test(t));
  assert.deepStrictEqual(badBlanks, [], `Found target="_blank" without noopener: ${badBlanks.join(", ")}`);
  if (prevObs === undefined) delete store.clinmed_res_obs_ui_v1;
  else store.clinmed_res_obs_ui_v1 = prevObs;
});

// Suite 12: v63 Deep extracted official/cursinho/Wayback content & annual SVG charts (no raw annual table)
runSuite("v63_deep_extracted_content_and_annual_charts", () => {
  const obs = R.getResidencyObservatory();
  const procs = obs.processes || [];
  const exMod = obs.extractedOfficialContent;
  assert.ok(exMod && exMod.byProcessId, "extractedOfficialContent must be registered");
  for (const p of procs) {
    const item = exMod.byProcessId[p.id];
    assert.ok(item, `Missing extractedOfficialContent for ${p.id}`);
    assert.ok(item.cursinhoSynthesis && Array.isArray(item.cursinhoSynthesis.areaWeights) && item.cursinhoSynthesis.areaWeights.length === 5, `areaWeights missing for ${p.id}`);
    assert.ok(item.officialDocs && item.waybackCdx, `officialDocs or waybackCdx missing for ${p.id}`);
  }
  const sesPe = exMod.byProcessId.ses_pe;
  const sesPeDocsCount = sesPe.officialDocs.editais.length + sesPe.officialDocs.vagasConcorrencia.length + sesPe.officialDocs.provasResultados.length;
  assert.ok(sesPeDocsCount > 0, `Expected real extracted UPENET 2027 documents for ses_pe, got ${sesPeDocsCount}`);
  assert.ok(sesPe.waybackCdx.totalFound > 0, `Expected real Wayback CDX captures for ses_pe, got ${sesPe.waybackCdx.totalFound}`);

  const hObs = createHarness();
  hObs.store.clinmed_res_obs_ui_v1 = JSON.stringify({ tab: "mapa", fuf: "PE", fproc: "ses_pe" });
  const obsP = hObs.ctx.window.StudyRoadmap.getTabPlugins().find((p) => p && p.id === "observatorio_residencia");
  const el = hObs.makeEl("DIV", "");
  obsP.render(el, hObs.ctx.window.StudyRoadmap);
  const html = el.innerHTML || "";
  assert.strictEqual(html.includes("Ver tabela anual detalhada"), false, "Raw annual table must be replaced by SVG charts");
  assert.ok(html.includes("res-vagas-inscritos-svg"), "Vagas x Inscritos SVG chart must render");
  assert.ok(html.includes("res-occ-timeline-svg"), "Occupancy timeline SVG chart must render");
  assert.ok(html.includes("res-cursinho-area-svg"), "Cursinho area weights SVG chart must render");
  assert.ok(html.includes("res-wb-year-svg"), "Wayback yearly CDX SVG chart must render");
  assert.ok(html.includes("data-radar-subtab="), "In-page extracted subtabs must render");
  const badBlanks = (html.match(/<a\b[^>]*target="_blank"[^>]*>/gi) || []).filter((t) => !/rel="[^"]*noopener/i.test(t));
  assert.deepStrictEqual(badBlanks, [], `Found target="_blank" without noopener: ${badBlanks.join(", ")}`);
});

// Suite 13: v64 Global web desktop study width expansion (padrao | amplo | tela_cheia)
runSuite("v64_web_study_width_expansion", () => {
  const h = createHarness();
  const st = h.ctx.window.StudyState;
  const eng = h.ctx.window.StudyEngine;
  const sync = h.ctx.window.StudyCloudSync;
  const road = h.ctx.window.StudyRoadmap;

  assert.strictEqual(typeof eng.setStudyWidth, "function", "StudyEngine.setStudyWidth must be exported");
  assert.strictEqual(typeof eng.getStudyWidth, "function", "StudyEngine.getStudyWidth must be exported");

  st.setPreference("studyWidth", "padrao");
  assert.strictEqual(st.getPreference("studyWidth"), "padrao", "studyWidth padrao must persist");
  st.setPreference("studyWidth", "amplo");
  assert.strictEqual(st.getPreference("studyWidth"), "amplo", "studyWidth amplo must persist");
  st.setPreference("studyWidth", "tela_cheia");
  assert.strictEqual(st.getPreference("studyWidth"), "tela_cheia", "studyWidth tela_cheia must persist");

  // Strict idempotency with StudyCloudSync.mergeStates
  const snap = JSON.parse(JSON.stringify(st.get()));
  const merged = sync.mergeStates(snap, snap, true);
  assert.strictEqual(merged.studyWidth, "tela_cheia", "mergeStates must preserve studyWidth");
  assert.strictEqual(JSON.stringify(merged), JSON.stringify(snap), "mergeStates must remain strictly idempotent with studyWidth");

  // Body classes toggled correctly
  eng.setStudyWidth("amplo", { syncResumo: true });
  assert.strictEqual(h.ctx.document.body.classList.contains("is-study-w-amplo"), true, "amplo must add is-study-w-amplo");
  assert.strictEqual(h.ctx.document.body.classList.contains("is-study-w-full"), false, "amplo must remove is-study-w-full");

  eng.setStudyWidth("tela_cheia", { syncResumo: true });
  assert.strictEqual(h.ctx.document.body.classList.contains("is-study-w-full"), true, "tela_cheia must add is-study-w-full");
  assert.strictEqual(h.ctx.document.body.classList.contains("is-study-w-amplo"), false, "tela_cheia must remove is-study-w-amplo");

  // Controls render in Estudos (all 4 subtabs), Week view, and Estudo Rápido
  const main = h.ctx.document.getElementById("app-main");
  const hubBody = h.makeEl("DIV", "estudos-hub-body");
  main.querySelector = (sel) => (sel === "#estudos-hub-body" ? hubBody : null);
  ["resumos", "flashcards", "quizzes", "simulados"].forEach((tab) => {
    eng.openEstudos(tab);
    assert.ok((main.innerHTML || "").includes('data-study-width="tela_cheia"'), `Estudos(${tab}) must render study width control`);
  });

  eng.openWeek("cardiologia", 1);
  assert.ok((main.innerHTML || "").includes('data-study-width="amplo"'), "Week view must render study width control");

  const trPlugin = road.getTabPlugins().find((p) => p && p.id === "treino_rapido");
  assert.ok(trPlugin, "treino_rapido plugin must exist");
  const trEl = h.makeEl("DIV", "");
  trPlugin.render(trEl, road);
  assert.ok((trEl.innerHTML || "").includes('data-study-width="tela_cheia"'), "Estudo Rápido must render study width control");

  // Resumos renders Tela Cheia button + quick cycle button + is-wd-full class
  const resPlugin = road.getTabPlugins().find((p) => p && p.id === "resumos_diarios");
  assert.ok(resPlugin, "resumos_diarios plugin must exist");
  const resEl = h.makeEl("DIV", "");
  resPlugin.render(resEl, road);
  const resHtml = resEl.innerHTML || "";
  assert.ok(resHtml.includes('data-read-wd="full"'), "Resumos reading bar must include Tela Cheia width option");
  assert.ok(resHtml.includes("data-resumo-width-cycle="), "Resumos header must include quick width cycle button");
  assert.ok(resHtml.includes("is-wd-full"), "Resumos page must apply is-wd-full when studyWidth is tela_cheia");

  // CSS invariants and expansion selectors
  const css = fs.readFileSync(path.join(ROOT, "assets/css/app.css"), "utf8");
  const media960Count = (css.match(/@media\s*\(\s*max-width\s*:\s*960px\s*\)/g) || []).length;
  assert.strictEqual(media960Count, 1, `media960Count must stay 1, got ${media960Count}`);
  assert.ok(css.includes(".resumo-key-box") && css.includes("body.is-study-w-full:not(.is-vertical-layout) .resumo-key-box"), "CSS must expand .resumo-key-box in full width mode");
  assert.ok(css.includes("body.is-study-w-full:not(.is-vertical-layout) .didactic-sec"), "CSS must expand .didactic-sec in full width mode");
  assert.ok(css.includes(".resumo-page.is-layout-reader.is-wd-full .resumo-topic-card-body"), "CSS must override Reader Mode 68ch cap in full width mode");
});

// Suite 14: v65 Multi-phase (2nd & 3rd phase) topified criteria & 6-year evolution (2020–2026)
runSuite("v65_multiphase_criteria_and_6yr_evolution", () => {
  const obs = R.getResidencyObservatory();
  const procs = obs.processes || [];
  const mp = obs.multiPhaseCriteria2020_2026;
  assert.ok(mp && mp.byProcessId, "multiPhaseCriteria2020_2026 must be registered");
  assert.strictEqual(procs.length, 78, "Expected 78 residency processes");

  for (const p of procs) {
    const entry = mp.byProcessId[p.id];
    assert.ok(entry, `Missing multiPhaseCriteria entry for ${p.id}`);
    assert.ok(Array.isArray(entry.evolution6Years) && entry.evolution6Years.length === 7, `evolution6Years must have 7 years (2020-2026) for ${p.id}`);
    if (entry.phasesCount >= 2) {
      assert.ok(entry.phase2 && Array.isArray(entry.phase2.criteria) && entry.phase2.criteria.length >= 3, `phase2 criteria missing for ${p.id}`);
    }
    if (entry.phasesCount === 3) {
      assert.ok(entry.phase3 && Array.isArray(entry.phase3.criteria) && entry.phase3.criteria.length >= 3, `phase3 criteria missing for ${p.id}`);
    }
  }

  // Dedicated 3-phase and major 2-phase spot checks
  ["unifesp", "usp_rp", "albert_einstein", "sirio_libanes", "unicamp", "forcas_armadas", "sociedades_amb_cnrm"].forEach((id) => {
    assert.strictEqual(mp.byProcessId[id].phasesCount, 3, `${id} must be flagged as 3 phases`);
  });
  ["usp_sp", "psu_mg", "enare_enamed", "ses_pe", "hcpa_ufrgs"].forEach((id) => {
    assert.strictEqual(mp.byProcessId[id].phasesCount, 2, `${id} must be flagged as 2 phases`);
  });

  // Render fases subtab
  const hFases = createHarness();
  hFases.store.clinmed_res_obs_ui_v1 = JSON.stringify({ tab: "fases", ffilt: "3f", fpid: "unifesp" });
  const obsP = hFases.ctx.window.StudyRoadmap.getTabPlugins().find((p) => p && p.id === "observatorio_residencia");
  const elF = hFases.makeEl("DIV", "");
  obsP.render(elF, hFases.ctx.window.StudyRoadmap);
  const fHtml = elF.innerHTML || "";
  assert.ok(fHtml.includes("res-phase-evo-svg"), "Fases tab must render SVG phase evolution chart");
  assert.ok(fHtml.includes("res-criterion-card"), "Fases tab must render topified criterion cards");
  assert.ok(fHtml.includes("Resolução CNRM nº 17/2022"), "Fases tab must include CNRM 17/2022 summary");
  const badBlanks1 = (fHtml.match(/<a\b[^>]*target="_blank"[^>]*>/gi) || []).filter((t) => !/rel="[^"]*noopener/i.test(t));
  assert.deepStrictEqual(badBlanks1, [], `Found target="_blank" without noopener in fases tab`);

  // Render dossier section 0C inside Mapa tab for UNIFESP
  const hDos = createHarness();
  hDos.store.clinmed_res_obs_ui_v1 = JSON.stringify({ tab: "mapa", fuf: "SP", fproc: "unifesp" });
  const obsP2 = hDos.ctx.window.StudyRoadmap.getTabPlugins().find((p) => p && p.id === "observatorio_residencia");
  const elD = hDos.makeEl("DIV", "");
  obsP2.render(elD, hDos.ctx.window.StudyRoadmap);
  const dHtml = elD.innerHTML || "";
  assert.ok(dHtml.includes('id="obs-dos-fases"'), "Dossier must render section 0C obs-dos-fases");
  assert.ok(dHtml.includes("res-phase-evo-svg"), "Dossier must render SVG phase evolution chart");
  assert.ok(dHtml.includes("res-criterion-card"), "Dossier must render topified criterion cards");

  const css = fs.readFileSync(path.join(ROOT, "assets/css/app.css"), "utf8");
  const media960Count = (css.match(/@media\s*\(\s*max-width\s*:\s*960px\s*\)/g) || []).length;
  assert.strictEqual(media960Count, 1, `media960Count must stay 1, got ${media960Count}`);
});

console.log(JSON.stringify({ passed: true, suitesCount: results.length, suites: results }, null, 2));
