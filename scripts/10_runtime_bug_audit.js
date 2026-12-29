#!/usr/bin/env node
/**
 * 10_runtime_bug_audit.js — Suite permanente de auditoria estática, integridade de dados e regressão de bugs em runtime.
 * Executada manualmente e pela automação diária (3x/dia). Zero dependências externas.
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const REPORT_DIR = path.join(ROOT, "data", "bug_audits");
const REPORT_FILE = path.join(REPORT_DIR, "latest_audit.json");

const errors = [];
const warnings = [];
const checks = {};

function walkFiles(dir, extFilter, out) {
  const list = out || [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (ent.name === ".git" || ent.name === "node_modules" || ent.name === "__pycache__") continue;
      walkFiles(full, extFilter, list);
    } else if (!extFilter || extFilter(ent.name, full)) {
      list.push(full);
    }
  }
  return list;
}

/* ==================== 1. AUDITORIA ESTÁTICA (JS / CSS / HTML / SW) ==================== */
(function runStaticAudit() {
  const jsFiles = walkFiles(ROOT, (n) => n.endsWith(".js"));
  let syntaxCount = 0;
  let btnMissingType = 0;
  let blankNoNoopener = 0;
  let es2017Violations = 0;
  let deadQuizShell = 0;
  let typoHits = 0;

  const forbiddenTypos = ["ICFER", "diástolico", "Coinfeccção", "Sintese ", "paradoxically"];

  const esNullishRe = new RegExp("\\?\\?");

  for (const f of jsFiles) {
    const rel = path.relative(ROOT, f);
    const txt = fs.readFileSync(f, "utf8");

    try {
      new vm.Script(txt, { filename: rel });
      syntaxCount++;
    } catch (e) {
      errors.push(`Syntax error in ${rel}: ${e.message}`);
    }

    if (!rel.startsWith("scripts" + path.sep)) {
      const btnMatches = txt.match(/<button\b[^>]*>/g) || [];
      for (const m of btnMatches) {
        if (!/\btype\s*=\s*["']?(button|submit|reset)/i.test(m)) {
          btnMissingType++;
          errors.push(`Button missing type attribute in ${rel}: ${m.slice(0, 90)}`);
        }
      }

      const blankMatches = txt.match(/target\s*=\s*["']_blank["'][^>]*/g) || [];
      for (const bm of blankMatches) {
        if (!/noopener/i.test(bm)) {
          blankNoNoopener++;
          errors.push(`target="_blank" missing rel="noopener" in ${rel}: ${bm.slice(0, 90)}`);
        }
      }

      if (txt.includes(".quiz-shell")) {
        deadQuizShell++;
        errors.push(`Dead .quiz-shell selector found in ${rel}`);
      }

      for (const tp of forbiddenTypos) {
        if (txt.includes(tp)) {
          typoHits++;
          errors.push(`Forbidden clinical typo "${tp}" in ${rel}`);
        }
      }
    }

    if ((rel.startsWith("assets" + path.sep) || rel.startsWith("data" + path.sep)) && rel !== "sw.js") {
      if (/\bcatch\s*\{/.test(txt) || /\.flatMap\s*\(/.test(txt) || esNullishRe.test(txt)) {
        es2017Violations++;
        errors.push(`ES2017 compatibility violation (bare catch / flatMap / nullish) in ${rel}`);
      }
    }
  }

  // index.html & MH+ icon checks
  const htmlPath = path.join(ROOT, "index.html");
  const htmlTxt = fs.readFileSync(htmlPath, "utf8");
  const htmlBtns = htmlTxt.match(/<button\b[^>]*>/g) || [];
  for (const m of htmlBtns) {
    if (!/\btype\s*=\s*["']?(button|submit|reset)/i.test(m)) {
      btnMissingType++;
      errors.push(`Button missing type in index.html: ${m.slice(0, 90)}`);
    }
  }
  if (!htmlTxt.includes(">MH</div>") || htmlTxt.includes("MH<sup>+</sup>")) {
    errors.push("index.html brand-logo must display MH (without +)");
  }
  for (const iconFile of ["apple-touch-icon-180.png", "icon-192.png", "icon-512.png", "favicon-32.png"]) {
    const iconPath = path.join(ROOT, "assets", "icons", iconFile);
    if (!fs.existsSync(iconPath) || fs.statSync(iconPath).size < 200) {
      errors.push(`Missing or empty MH icon file: assets/icons/${iconFile}`);
    }
  }

  // CSS checks
  const cssTxt = fs.readFileSync(path.join(ROOT, "assets", "css", "app.css"), "utf8");
  const openBraces = (cssTxt.match(/\{/g) || []).length;
  const closeBraces = (cssTxt.match(/\}/g) || []).length;
  if (openBraces !== closeBraces) {
    errors.push(`CSS brace mismatch in app.css: open=${openBraces}, close=${closeBraces}`);
  }
  const m960 = (cssTxt.match(/@media\s*\(max-width:\s*960px\)/g) || []).length;
  if (m960 !== 1) {
    errors.push(`Expected exactly 1 '@media (max-width: 960px)' block in app.css, found ${m960}`);
  }
  if (!/\.btn-danger\b/.test(cssTxt) || !/\.btn-err\b/.test(cssTxt)) {
    errors.push("Missing .btn-danger or .btn-err styling in app.css");
  }
  if (!/\.qfc-stage\b/.test(cssTxt)) {
    errors.push("Missing .qfc-stage styling in app.css");
  }
  const cssVarDefs = new Set([...cssTxt.matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)].map((m) => m[1]));
  const cssVarUses = [...cssTxt.matchAll(/var\(\s*(--[a-zA-Z0-9_-]+)/g)].map((m) => m[1]);
  const undefCssVars = Array.from(new Set(cssVarUses.filter((u) => !cssVarDefs.has(u))));
  if (undefCssVars.length > 0) {
    errors.push(`Undefined CSS variables in app.css: ${undefCssVars.join(", ")}`);
  }
  const deadFunctions = [];
  for (const jf of jsFiles) {
    if (!jf.includes(`${path.sep}assets${path.sep}js${path.sep}`)) continue;
    const srcTxt = fs.readFileSync(jf, "utf8");
    const declaredFns = [...srcTxt.matchAll(/function\s+([a-zA-Z0-9_]+)\s*\(/g)].map((m) => m[1]);
    for (const fnName of declaredFns) {
      const refs = (srcTxt.match(new RegExp("\\b" + fnName + "\\b", "g")) || []).length;
      if (refs === 1) deadFunctions.push(`${path.basename(jf)}:${fnName}`);
    }
  }
  if (deadFunctions.length > 0) {
    errors.push(`Dead unused functions detected: ${deadFunctions.join(", ")}`);
  }

  // manifest.js vs sw.js check
  const manifestCtx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "data", "manifest.js"), "utf8"), manifestCtx);
  const manifestList = Array.isArray(manifestCtx.window.ROADMAP_MANIFEST) ? manifestCtx.window.ROADMAP_MANIFEST : [];
  const swTxt = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
  const missingInSw = manifestList.filter((item) => !swTxt.includes(item));
  if (missingInSw.length > 0) {
    errors.push(`sw.js CORE_ASSETS missing manifest items: ${missingInSw.join(", ")}`);
  }
  if (!manifestList.includes("data/modules/editais_residencia_live_updates.js")) {
    errors.push("data/manifest.js missing data/modules/editais_residencia_live_updates.js");
  }

  checks.static = {
    jsFilesChecked: jsFiles.length,
    syntaxCount,
    btnMissingType,
    blankNoNoopener,
    es2017Violations,
    deadQuizShell,
    typoHits,
    cssBracesBalanced: openBraces === closeBraces,
    media960Count: m960,
    undefCssVarsCount: undefCssVars.length,
    deadFunctionsCount: deadFunctions.length,
    manifestCount: manifestList.length,
    missingInSwCount: missingInSw.length,
  };
})();

/* ==================== 2. RUNTIME VM COM DOM SIMULADO ==================== */
function createDomHarness() {
  const store = {};
  const elCache = {};
  const docListeners = {};

  function parseHtmlTags(html) {
    const tags = [];
    const re = /<([a-zA-Z0-9-]+)\b([^>]*)>/g;
    let m;
    while ((m = re.exec(html || "")) !== null) {
      const tagName = m[1].toUpperCase();
      const rawAttrs = m[2] || "";
      const attrs = {};
      const attrRe = /([a-zA-Z0-9_:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
      let am;
      while ((am = attrRe.exec(rawAttrs)) !== null) {
        attrs[am[1]] = am[2] !== undefined ? am[2] : (am[3] !== undefined ? am[3] : (am[4] !== undefined ? am[4] : ""));
      }
      const clsSet = new Set(String(attrs.class || "").split(/\s+/).filter(Boolean));
      tags.push({ tagName, attrs, clsSet });
    }
    return tags;
  }

  function makeInteractiveElement(tagInfo, ownerDocEl) {
    const _attrs = Object.assign({}, (tagInfo && tagInfo.attrs) || {});
    const _classes = new Set((tagInfo && tagInfo.clsSet) ? Array.from(tagInfo.clsSet) : []);
    const _ev = {};
    let _innerHTML = "";
    const _children = [];

    const dataset = new Proxy({}, {
      get(_t, prop) {
        const kebab = String(prop).replace(/[A-Z]/g, (ch) => "-" + ch.toLowerCase());
        return _attrs["data-" + kebab];
      },
      set(_t, prop, val) {
        const kebab = String(prop).replace(/[A-Z]/g, (ch) => "-" + ch.toLowerCase());
        _attrs["data-" + kebab] = String(val);
        return true;
      }
    });

    const el = {
      tagName: (tagInfo && tagInfo.tagName) || "DIV",
      style: {},
      hidden: false,
      textContent: "",
      value: _attrs.value || "",
      checked: "checked" in _attrs,
      isConnected: true,
      _attrs,
      _classes,
      dataset,
      get id() { return _attrs.id || ""; },
      set id(v) { _attrs.id = String(v); },
      get className() { return Array.from(_classes).join(" "); },
      set className(v) {
        _classes.clear();
        String(v || "").split(/\s+/).filter(Boolean).forEach((c) => _classes.add(c));
      },
      get innerHTML() { return _innerHTML; },
      set innerHTML(val) {
        _innerHTML = String(val == null ? "" : val);
        _children.length = 0;
        const parsed = parseHtmlTags(_innerHTML);
        for (const p of parsed) {
          _children.push(makeInteractiveElement(p, el));
        }
      },
      classList: {
        add() { for (let i = 0; i < arguments.length; i++) _classes.add(arguments[i]); },
        remove() { for (let i = 0; i < arguments.length; i++) _classes.delete(arguments[i]); },
        toggle(cls, force) {
          if (force === undefined) {
            if (_classes.has(cls)) _classes.delete(cls);
            else _classes.add(cls);
          } else if (force) _classes.add(cls);
          else _classes.delete(cls);
        },
        contains: (cls) => _classes.has(cls),
      },
      addEventListener(type, fn) {
        if (!_ev[type]) _ev[type] = [];
        _ev[type].push(fn);
      },
      removeEventListener() {},
      _trigger(type, evObj) {
        const ev = Object.assign({ target: el, currentTarget: el, preventDefault() {}, stopPropagation() {} }, evObj || {});
        if (evObj && evObj.target && evObj.target.value !== undefined) el.value = evObj.target.value;
        (_ev[type] || []).forEach((fn) => fn.call(el, ev));
      },
      click() { el._trigger("click"); },
      setAttribute(k, v) {
        _attrs[k] = String(v);
        if (k === "class") el.className = v;
      },
      getAttribute: (k) => (k in _attrs ? _attrs[k] : (k === "data-theme" ? "dark" : null)),
      removeAttribute(k) { delete _attrs[k]; },
      appendChild(child) {
        if (child) _children.push(child);
        return child;
      },
      insertBefore(child) {
        if (child) _children.unshift(child);
        return child;
      },
      removeChild() {},
      focus() {},
      select() {},
      scrollIntoView() {},
      closest(sel) {
        if (!sel) return null;
        if (matchesSingle(el, sel)) return el;
        return ownerDocEl && matchesSingle(ownerDocEl, sel) ? ownerDocEl : null;
      },
      querySelectorAll(sel) {
        const selectors = String(sel || "").split(",").map((s) => s.trim()).filter(Boolean);
        const matches = [];
        const stack = _children.slice().reverse();
        while (stack.length) {
          const child = stack.pop();
          for (const one of selectors) {
            if (matchesSingle(child, one)) {
              matches.push(child);
              break;
            }
          }
          if (Array.isArray(child._childrenList) && child._childrenList.length) {
            for (let ci = child._childrenList.length - 1; ci >= 0; ci--) {
              stack.push(child._childrenList[ci]);
            }
          }
        }
        return matches;
      },
      _childrenList: _children,
      querySelector(sel) {
        const list = el.querySelectorAll(sel);
        return list.length ? list[0] : null;
      },
    };
    return el;
  }

  function matchesSingle(node, sel) {
    if (!sel || !node) return false;
    if (sel.startsWith("#")) return node.id === sel.slice(1);
    if (sel.startsWith(".")) return node._classes.has(sel.slice(1));
    const attrEq = sel.match(/^\[([a-zA-Z0-9_-]+)="([^"]*)"\]$/);
    if (attrEq) return node._attrs[attrEq[1]] === attrEq[2];
    const attrHas = sel.match(/^\[([a-zA-Z0-9_-]+)\]$/);
    if (attrHas) return attrHas[1] in node._attrs;
    return node.tagName === sel.toUpperCase();
  }

  const rootDocEl = makeInteractiveElement({ tagName: "HTML", attrs: { "data-theme": "dark" }, clsSet: new Set() }, null);
  const bodyEl = makeInteractiveElement({ tagName: "BODY", attrs: {}, clsSet: new Set() }, null);

  function getEl(id) {
    if (!elCache[id]) {
      elCache[id] = makeInteractiveElement({ tagName: "DIV", attrs: { id }, clsSet: new Set() }, bodyEl);
    }
    return elCache[id];
  }

  const ctx = {
    console,
    structuredClone,
    setTimeout,
    clearTimeout,
    setInterval: () => 1,
    clearInterval() {},
    scrollTo() {},
    print() {},
    navigator: { userAgent: "NodeAudit/1.0", platform: "Win32", onLine: true },
    location: { protocol: "https:", hostname: "mheloisa3ccr-design.github.io" },
    window: {},
    document: {
      documentElement: rootDocEl,
      head: makeInteractiveElement({ tagName: "HEAD", attrs: {}, clsSet: new Set() }, null),
      body: bodyEl,
      activeElement: null,
      getElementById: getEl,
      querySelector(sel) {
        if (sel && sel.startsWith("#")) return elCache[sel.slice(1)] || null;
        for (const id of Object.keys(elCache)) {
          const found = elCache[id].querySelector(sel);
          if (found) return found;
        }
        return null;
      },
      querySelectorAll(sel) {
        const out = [];
        for (const id of Object.keys(elCache)) {
          out.push(...elCache[id].querySelectorAll(sel));
        }
        return out;
      },
      createElement(tag) {
        return makeInteractiveElement({ tagName: String(tag || "DIV").toUpperCase(), attrs: {}, clsSet: new Set() }, bodyEl);
      },
      addEventListener(type, fn) {
        if (!docListeners[type]) docListeners[type] = [];
        docListeners[type].push(fn);
      },
      removeEventListener() {},
      _trigger(type, evObj) {
        (docListeners[type] || []).forEach((fn) => fn(evObj || { preventDefault() {}, stopPropagation() {} }));
      },
    },
    localStorage: {
      getItem: (k) => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
      removeItem: (k) => { delete store[k]; },
    },
    innerWidth: 1280,
    innerHeight: 800,
    pageYOffset: 0,
    scrollY: 0,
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

  return { ctx, store, elCache, getEl };
}

(function runDataAndRegressionAudit() {
  const { ctx, store, elCache } = createDomHarness();
  const R = ctx.window.StudyRoadmap;
  const S = ctx.window.StudyState;
  const E = ctx.window.StudyEngine;
  const QE = ctx.window.QuizEngine;
  const CS = ctx.window.StudyCloudSync;

  // --- Data Integrity ---
  const areas = R.getAreas();
  const areaIds = new Set(areas.map((a) => a.id));
  const quizzes = R.getQuizQuestions();
  const exams = R.getExamQuestions();
  const allQ = quizzes.concat(exams);
  const qIds = new Set();
  for (const q of allQ) {
    if (!q || !q.id) { errors.push("Question without id"); continue; }
    if (qIds.has(q.id)) errors.push(`Duplicate question id: ${q.id}`);
    qIds.add(q.id);
    if (!areaIds.has(q.areaId)) errors.push(`Invalid question areaId (${q.areaId}) on ${q.id}`);
    if (![1, 2, 3, 4].includes(Number(q.week))) errors.push(`Invalid question week (${q.week}) on ${q.id}`);
    if (!Array.isArray(q.options) || q.options.length < 4) errors.push(`Question ${q.id} has fewer than 4 options`);
    else {
      if (typeof q.answerIndex !== "number" || q.answerIndex < 0 || q.answerIndex >= q.options.length) {
        errors.push(`Question ${q.id} answerIndex out of bounds: ${q.answerIndex}`);
      }
      const normOpts = q.options.map((o) => String(o || "").trim().toLowerCase());
      if (new Set(normOpts).size !== normOpts.length) errors.push(`Duplicate options in ${q.id}`);
    }
    const sims = R.findSimilarQuestions(q.id, [q.id], 2);
    if (!sims || !sims.length) errors.push(`findSimilarQuestions returned empty for ${q.id}`);
    else if (sims.some((s) => s.id === q.id)) errors.push(`findSimilarQuestions returned self for ${q.id}`);
  }
  for (const eq of exams) {
    if (!eq.year || Number(eq.year) < 2020 || Number(eq.year) > 2026) errors.push(`Exam question year invalid: ${eq.id} (${eq.year})`);
    if (eq.status !== "valid") errors.push(`Non-valid exam question in active pool: ${eq.id}`);
  }

  const regFc = R.getFlashcards();
  const qFc = R.getQuickFlashcards();
  const fcIds = new Set();
  const regFronts = new Set();
  for (const c of regFc) {
    if (!c || !c.id) { errors.push("Flashcard missing id"); continue; }
    if (fcIds.has(c.id)) errors.push(`Duplicate flashcard id: ${c.id}`);
    fcIds.add(c.id);
    regFronts.add(String(c.front || "").trim().toLowerCase());
  }
  const qFronts = new Set();
  for (const c of qFc) {
    if (!c || !c.id) { errors.push("Quick flashcard missing id"); continue; }
    if (fcIds.has(c.id)) errors.push(`Quick flashcard id collides with regular flashcards: ${c.id}`);
    fcIds.add(c.id);
    const nf = String(c.front || "").trim().toLowerCase();
    if (regFronts.has(nf)) errors.push(`Quick flashcard overlaps regular flashcard: ${c.id}`);
    if (qFronts.has(nf)) errors.push(`Duplicate quick flashcard front: ${c.id}`);
    qFronts.add(nf);
  }

  // Image files on disk
  for (const w of R.getAllWeeks()) {
    for (const img of (w.images || [])) {
      if (img && img.src && !img.src.startsWith("http") && !img.src.startsWith("data:")) {
        if (!fs.existsSync(path.join(ROOT, img.src))) errors.push(`Missing week image file: ${img.src}`);
      }
    }
    for (const t of (w.topics || [])) {
      const g = R.getTopicGuide(t.id);
      if (g && Array.isArray(g.figures)) {
        for (const fg of g.figures) {
          if (fg && fg.src && !fg.src.startsWith("http") && !fg.src.startsWith("data:")) {
            if (!fs.existsSync(path.join(ROOT, fg.src))) errors.push(`Missing guide figure file: ${fg.src}`);
          }
        }
      }
    }
  }

  // --- Bug Regression Tests (8 bugs) ---
  // Bug 1: roadmapGrouping "week_matrix" persists through importAll & replaceFromCloud
  S.setPreference("roadmapGrouping", "week_matrix");
  const exported = S.exportAll();
  S.setPreference("roadmapGrouping", "blocks");
  S.importAll(exported);
  if (S.getPreference("roadmapGrouping") !== "week_matrix") {
    errors.push(`Regression Bug #1a: roadmapGrouping 'week_matrix' lost after importAll (got '${S.getPreference("roadmapGrouping")}')`);
  }
  S.replaceFromCloud(JSON.parse(exported));
  if (S.getPreference("roadmapGrouping") !== "week_matrix") {
    errors.push(`Regression Bug #1b: roadmapGrouping 'week_matrix' lost after replaceFromCloud`);
  }

  // Bug 2: StudyCloudSync.mergeStates preserves Saturday/Sunday queues
  if (!CS || typeof CS.mergeStates !== "function") {
    errors.push("Regression Bug #2a: StudyCloudSync.mergeStates not exposed");
  } else {
    const merged = CS.mergeStates(
      {
        roadmapGrouping: "week_matrix",
        sundayCarryoverQuestions: { q_loc: { id: "q_loc", areaId: "cardiologia", week: 1, addedAt: "2026-12-10T10:00:00Z" } },
        sundayCarryoverFlashcards: { fc_loc: { id: "fc_loc", areaId: "pneumologia", week: 1, addedAt: "2026-12-10T10:00:00Z" } },
        saturdaySimilarQuestions: { sq_loc: { id: "sq_loc", fromWrongId: "q_loc", areaId: "cardiologia", week: 1, addedAt: "2026-12-10T10:00:00Z" } },
      },
      {
        sundayCarryoverQuestions: { q_rem: { id: "q_rem", areaId: "nefrologia", week: 2, addedAt: "2026-12-11T10:00:00Z" } },
        sundayCarryoverFlashcards: { fc_rem: { id: "fc_rem", areaId: "endocrinologia", week: 2, addedAt: "2026-12-11T10:00:00Z" } },
        saturdaySimilarQuestions: { sq_rem: { id: "sq_rem", fromWrongId: "q_rem", areaId: "nefrologia", week: 2, addedAt: "2026-12-11T10:00:00Z" } },
      },
      true
    );
    if (!merged.sundayCarryoverQuestions || !merged.sundayCarryoverQuestions.q_loc || !merged.sundayCarryoverQuestions.q_rem) {
      errors.push("Regression Bug #2b: mergeStates dropped sundayCarryoverQuestions");
    }
    if (!merged.sundayCarryoverFlashcards || !merged.sundayCarryoverFlashcards.fc_loc || !merged.sundayCarryoverFlashcards.fc_rem) {
      errors.push("Regression Bug #2c: mergeStates dropped sundayCarryoverFlashcards");
    }
    if (!merged.saturdaySimilarQuestions || !merged.saturdaySimilarQuestions.sq_loc || !merged.saturdaySimilarQuestions.sq_rem) {
      errors.push("Regression Bug #2d: mergeStates dropped saturdaySimilarQuestions");
    }
  }

  // Bug 3: openWeek -> #wk-flashcards & #wk-quiz render inside Estudos hub
  const appMain = elCache["app-main"];
  E.openWeek("cardiologia", 1);
  const wkFcBtn = appMain.querySelector("#wk-flashcards");
  if (!wkFcBtn) errors.push("Regression Bug #3a: #wk-flashcards button missing in week view");
  else {
    wkFcBtn.click();
    if (!appMain.innerHTML.includes("estudos-hub-page") || !appMain.innerHTML.includes('data-estudos-subtab="flashcards"') || !appMain.innerHTML.includes('aria-selected="true"')) {
      errors.push("Regression Bug #3b: #wk-flashcards did not route into Estudos Hub with flashcards tab active");
    }
  }

  E.openWeek("cardiologia", 1);
  const wkQzBtn = appMain.querySelector("#wk-quiz");
  if (!wkQzBtn) errors.push("Regression Bug #3c: #wk-quiz button missing in week view");
  else {
    wkQzBtn.click();
    if (!appMain.innerHTML.includes("estudos-hub-page") || !appMain.innerHTML.includes('data-estudos-subtab="quizzes"')) {
      errors.push("Regression Bug #3d: #wk-quiz did not route into Estudos Hub");
    }
  }

  // Bug 4: Resumos daily flashcard button activates flashcards subtab inside Estudos Hub
  E.openEstudos("resumos");
  const hubBodyEl = appMain.querySelector("#estudos-hub-body");
  const resFcBtn = (hubBodyEl && hubBodyEl.querySelector("[data-resumo-fc-day]")) || appMain.querySelector("[data-resumo-fc-day]");
  if (!resFcBtn) errors.push("Regression Bug #4a: [data-resumo-fc-day] button not rendered in Resumos");
  else {
    resFcBtn.click();
    const fcSubTabBtn = appMain.querySelector('[data-estudos-subtab="flashcards"]');
    if (!fcSubTabBtn || !fcSubTabBtn._classes.has("is-active")) {
      errors.push("Regression Bug #4b: [data-resumo-fc-day] did not activate 'flashcards' subtab in Estudos Hub");
    }
  }

  // Bug 5 & Bug 6: Estudo Rápido (scope vs week="" sync, btn-danger on #qfc-miss, report + Sunday carryover)
  E.openQuickStudy("flashcards");
  const scopeDayBtn = appMain.querySelector('[data-tr-scope="day"]');
  if (!scopeDayBtn) errors.push("Regression Bug #5a: [data-tr-scope=\"day\"] missing in Estudo Rápido");
  else scopeDayBtn.click();

  const qfcWeekSel = appMain.querySelector("#qfc-week");
  if (!qfcWeekSel) errors.push("Regression Bug #5b: #qfc-week missing in Estudo Rápido Flashcards");
  else {
    qfcWeekSel._trigger("change", { target: { value: "" } });
    const rawTrPrefs = JSON.parse(store["clinmed_treino_rapido_v1"] || "{}");
    if (rawTrPrefs.scope !== "week") {
      errors.push(`Regression Bug #5c: changing week to '' while scope==='day' left scope='${rawTrPrefs.scope}' instead of resetting to 'week'`);
    }
  }

  // Test Quick Flashcard Session + btn-danger + Report + Sunday carryover
  S.resetProgress();
  const fcSample = R.getQuickFlashcards("cardiologia", 1, "d1").slice(0, 3);
  ctx.window.QuickStudyFlashcards.runQuickFlashcardSession(appMain, fcSample, {
    title: "Teste Regressão FC Rápido",
    dayId: "d1",
    onExit: () => {},
  });
  const flipBtn = appMain.querySelector("#qfc-flip");
  if (!flipBtn) errors.push("Regression Bug #5d: #qfc-flip missing");
  else {
    flipBtn.click();
    const missBtn = appMain.querySelector("#qfc-miss");
    if (!missBtn) errors.push("Regression Bug #5e: #qfc-miss missing after flip");
    else {
      if (!missBtn._classes.has("btn-danger")) {
        errors.push("Regression Bug #5f: #qfc-miss does not have .btn-danger class");
      }
      missBtn.click(); // Miss card 1 -> advances to card 2
    }
  }
  const finFcBtn = appMain.querySelector("#qfc-finish");
  if (!finFcBtn) errors.push("Regression Bug #5g: #qfc-finish missing before finishing");
  else {
    finFcBtn.click();
    if (!appMain.innerHTML.includes("Relatório de Flashcards (Estudo Rápido)") || !appMain.innerHTML.includes(fcSample[0].front.slice(0, 20))) {
      errors.push("Regression Bug #5h: Quick Flashcard report missing missed card content");
    }
    const sunFcList = S.getSundayCarryoverFlashcards();
    if (sunFcList.length !== fcSample.length - 1) {
      errors.push(`Regression Bug #5i: expected ${fcSample.length - 1} unrated flashcards carried to Sunday, got ${sunFcList.length}`);
    }
  }

  // Bug 7: queuedSaturdayDelta counts newly scheduled similar questions accurately even when a prior Saturday item is solved in the same session
  S.resetProgress();
  const sampleQs = R.getQuizQuestions("cardiologia", 1).slice(0, 2);
  if (sampleQs.length === 2) {
    S.addSaturdaySimilarQuestions([{ id: sampleQs[0].id, fromWrongId: "seed", areaId: "cardiologia", week: 1 }]);
    QE.runQuestionSession(appMain, sampleQs, {
      title: "Teste Delta Sábado",
      modeLabel: "Estudo Rápido",
      kind: "quick_drill",
      areaLabel: "cardiologia",
      week: 1,
      immediateFeedback: true,
      trackIncompleteToSunday: true,
      onExit: () => {},
    });
    // Answer Q0 correctly (removes sampleQs[0] from saturdaySimilarQuestions)
    const correctOpt0 = appMain.querySelector(`[data-opt="${sampleQs[0].answerIndex}"]`);
    if (correctOpt0) correctOpt0.click();
    const nextBtn = appMain.querySelector("#q-next");
    if (nextBtn) nextBtn.click();
    // Answer Q1 wrongly (adds similar questions for sampleQs[1])
    const wrongIdx1 = sampleQs[1].answerIndex === 0 ? 1 : 0;
    const wrongOpt1 = appMain.querySelector(`[data-opt="${wrongIdx1}"]`);
    if (wrongOpt1) wrongOpt1.click();
    const submitBtn = appMain.querySelector("#q-submit");
    if (submitBtn) submitBtn.click();

    if (!appMain.innerHTML.includes("semelhante(s)")) {
      errors.push("Regression Bug #7: queuedSaturdayDelta banner failed to appear when a prior Saturday question was solved and new ones were added");
    }
  }

  // Feature check: Residencia BR tabular organization, dynamic SVG charts & weekly edital live module
  const obsPlugin = R.getTabPlugins().find((p) => p.id === "observatorio_residencia");
  if (!obsPlugin) {
    errors.push("Residencia BR plugin observatorio_residencia missing");
  } else {
    if (!ctx.window.ROADMAP_RESIDENCY_LIVE_UPDATES || !Array.isArray(ctx.window.ROADMAP_RESIDENCY_LIVE_UPDATES.portals)) {
      errors.push("ROADMAP_RESIDENCY_LIVE_UPDATES missing or invalid");
    }
    const checkObsTab = (tabId, expectedTokens) => {
      store["clinmed_res_obs_ui_v1"] = JSON.stringify({
        tab: tabId, cat: "all", reg: "all", sreg: "all", enare: "all", sph: "all",
        mreg: "all", fuf: "", fproc: "", fpin: "", fsph: "all", sort: "default", tr: "all"
      });
      obsPlugin.render(appMain, R);
      const h = appMain.innerHTML || "";
      if (!h || /\bundefined\b/.test(h)) {
        errors.push(`Residencia BR tab ${tabId} rendered empty or undefined`);
      }
      for (const tk of expectedTokens) {
        if (!h.includes(tk)) errors.push(`Residencia BR tab ${tabId} missing token: ${tk}`);
      }
    };
    checkObsTab("panorama", ["res-nat-svg", "res-hbar-svg", "res-paired-svg", "res-dumbbell-svg", "Radar Semanal de Editais"]);
    checkObsTab("mapa", ["res-map-svg", "obs-map-uf-jump", "res-map-pin"]);
    if ((appMain.innerHTML || "").includes("MATRIZ GEOGRÁFICA")) {
      // Confirm MATRIZ GEOGRÁFICA was removed from Residencia BR map tab
    }
    store["clinmed_res_obs_ui_v1"] = JSON.stringify({
      tab: "mapa", cat: "all", reg: "all", sreg: "all", enare: "all", sph: "all",
      mreg: "all", fuf: "", fproc: "", fpin: "", fsph: "all", sort: "default", tr: "all", spg: "all"
    });
    obsPlugin.render(appMain, R);
    if ((appMain.innerHTML || "").includes("MATRIZ GEOGRÁFICA")) {
      errors.push("Residencia BR mapa tab still renders removed MATRIZ GEOGRÁFICA POR REGIÃO & ESFERA");
    }
    checkObsTab("estados", ["res-enare-svg", "Distrito Federal", "Adesão ao ENARE", "Demografia Médica CFM 2026 por Unidade da Federação", "89.080"]);
    checkObsTab("processos", ["Tabela Mestra Completa", "res-prm-badge", "Instituições Públicas, Privadas/Filantrópicas"]);
    checkObsTab("bancas", ["Matriz Tabular Completa de Bancas", "Marco Oficial DOU", "TQV"]);
    checkObsTab("especialidades", ["Perfis Anuais Individuais", "Demografia Médica CFM 2026", "Pirâmide Etária", "Tabela 3C — Distribuição completa nas 27 UFs", "Neurocirurgia", "50,5 anos", "25,9 anos", "2,1", "50,50 c/v", "47,50 c/v", "51,5%", "24 e 29 anos", "res-dossier-p"]);
    checkObsTab("relatorio", ["5 Macro-Tendências", "Fontes Institucionais"]);

    // Feature check: 63 individual specialty & R+ annual profiles across all 6 categories
    const obsData = R.getResidencyObservatory();
    const specCatalog = Array.isArray(obsData && obsData.specialtyProfilesCatalog) ? obsData.specialtyProfilesCatalog : [];
    const reqSpecCats = ["ad_clinica", "ad_cirurgica", "ad_pediatria", "r_plus_clinica", "r_plus_cirurgica", "r_plus_pediatria"];
    if (specCatalog.length < 63) {
      errors.push(`Expected >= 63 specialtyProfilesCatalog entries, got ${specCatalog.length}`);
    }
    for (const reqCat of reqSpecCats) {
      if (!specCatalog.some((sp) => sp && sp.category === reqCat)) {
        errors.push(`Missing specialty category in specialtyProfilesCatalog: ${reqCat}`);
      }
    }
    const invalidSpecs = specCatalog.filter((sp) => {
      return !sp || !sp.id || !sp.name || !sp.demographics || !sp.demographics.timeToPass || !sp.demographics.ageProfile ||
        !Array.isArray(sp.nationalAnnual2020_2026) || sp.nationalAnnual2020_2026.length < 7 ||
        !Array.isArray(sp.stateRegionalProfile) || sp.stateRegionalProfile.length < 5 ||
        !Array.isArray(sp.byMajorProcess) || !sp.byMajorProcess.length;
    });
    if (invalidSpecs.length) {
      errors.push(`Found ${invalidSpecs.length} incomplete specialty profile entries in specialtyProfilesCatalog`);
    }

    // Feature check: CFM 2026 Demografia Médica (Ed. 30, 15/12/2026) 27 UFs + 55 specialty panels + 8 R+ Ped areas
    const cfmByUf = Array.isArray(obsData && obsData.cfm2026ByUf) ? obsData.cfm2026ByUf : [];
    const specMeta = (obsData && obsData.specialtyDemographicsMeta) || {};
    if (cfmByUf.length !== 27) {
      errors.push(`Expected 27 UFs in cfm2026ByUf, got ${cfmByUf.length}`);
    }
    if (specMeta.totalMedicos !== 607386 || specMeta.totalEspecialistas !== 324387) {
      errors.push(`Unexpected CFM 2026 totals in specialtyDemographicsMeta: ${specMeta.totalMedicos} / ${specMeta.totalEspecialistas}`);
    }
    const cfmMainSpecs = specCatalog.filter((sp) => sp && sp.cfm2026 && !sp.cfm2026.isSubspecialtyArea);
    const cfmSubSpecs = specCatalog.filter((sp) => sp && sp.cfm2026 && sp.cfm2026.isSubspecialtyArea === true);
    if (cfmMainSpecs.length !== 55) {
      errors.push(`Expected 55 specialties with full CFM 2026 panel, got ${cfmMainSpecs.length}`);
    }
    if (cfmSubSpecs.length !== 8) {
      errors.push(`Expected 8 pediatric R+ areas flagged isSubspecialtyArea, got ${cfmSubSpecs.length}`);
    }
    const badCfmPanels = cfmMainSpecs.filter((sp) => {
      const c = sp.cfm2026;
      return !c || !(c.totalSpecialists > 0) || !Array.isArray(c.ageBrackets) || c.ageBrackets.length !== 11 ||
        !Array.isArray(c.byRegion) || c.byRegion.length !== 5 || !Array.isArray(c.byUf) || c.byUf.length !== 27;
    });
    if (badCfmPanels.length) {
      errors.push(`Found ${badCfmPanels.length} invalid CFM 2026 specialty panels`);
    }

    // Feature check: zero duplicated blocks inside individual specialty profile (#obs-spec-detail)
    store["clinmed_res_obs_ui_v1"] = JSON.stringify({
      tab: "especialidades", cat: "all", reg: "all", sreg: "all", enare: "all", sph: "all",
      mreg: "all", fuf: "", fproc: "", fpin: "", fsph: "all", sort: "default", tr: "all", spg: "all",
      spcat: "all", spid: "neurocirurgia", spq: ""
    });
    obsPlugin.render(appMain, R);
    const neuroFullHtml = appMain.innerHTML || "";
    const detailIdx = neuroFullHtml.indexOf('id="obs-spec-detail"');
    const detailSlice = detailIdx !== -1 ? neuroFullHtml.slice(detailIdx) : "";
    const neuroSpecObj = specCatalog.find((sp) => sp && sp.id === "neurocirurgia");
    const occSnippet = neuroSpecObj && neuroSpecObj.demographics && neuroSpecObj.demographics.occupancyAndIdleness
      ? neuroSpecObj.demographics.occupancyAndIdleness.slice(0, 32)
      : "";
    const occCount = occSnippet ? detailSlice.split(occSnippet).length - 1 : 0;
    if (!occSnippet || occCount !== 1) {
      errors.push(`Expected occ_note once inside #obs-spec-detail for Neurocirurgia, found ${occCount}`);
    }
    if (detailSlice.includes("Composição por Sexo (CFM 2026)") || detailSlice.includes("Vínculos &amp; Capitais (CFM 2026)")) {
      errors.push("Found redundant Sexo/Vínculos cards duplicated below CFM 2026 KPI strip");
    }
    if ((detailSlice.match(/Unificado Estadual BA/g) || []).length > 1) {
      errors.push("Found repeated 'Unificado Estadual BA' across multiple columns");
    }

    // Feature check: Specialty geo-offers index + 27-UF CNRM enrollments + organic map filter + proportional analysis
    const cnrmList = Array.isArray(obsData && obsData.cnrmSlotsByUf) ? obsData.cnrmSlotsByUf : [];
    const offersIndex = (obsData && obsData.specialtyOffersIndex) || {};
    const validPinIds = new Set((obsData && obsData.brazilMap && Array.isArray(obsData.brazilMap.pins) ? obsData.brazilMap.pins : []).map((pn) => pn.id));
    if (cnrmList.length !== 27) {
      errors.push(`Expected 27 UFs in cnrmSlotsByUf, got ${cnrmList.length}`);
    }
    const cnrmAuthSum = cnrmList.reduce((acc, u) => acc + (u.authorizedSlots || 0), 0);
    const cnrmOccSum = cnrmList.reduce((acc, u) => acc + (u.occupiedSlots || 0), 0);
    if (cnrmAuthSum !== 80803 || cnrmOccSum !== 58545) {
      errors.push(`Unexpected CNRM sums: auth=${cnrmAuthSum}, occ=${cnrmOccSum}`);
    }
    if (Object.keys(offersIndex).length < 63) {
      errors.push(`Expected >= 63 specialties in specialtyOffersIndex, got ${Object.keys(offersIndex).length}`);
    }
    let badOfferPins = 0;
    for (const spKey of Object.keys(offersIndex)) {
      for (const ofItem of (offersIndex[spKey].offers || [])) {
        if (!validPinIds.has(ofItem.pinId)) badOfferPins++;
      }
    }
    if (badOfferPins > 0) {
      errors.push(`Found ${badOfferPins} offers referencing non-existent map pins`);
    }
    for (const pToken of [
      "5. Oferta Geográfica, Ranking de Concorrência &amp; Análise Proporcional por Estado",
      "Mais Concorridos",
      "Menos Concorridos",
      "17.856",
      "Explorar vagas no Mapa Interativo BR"
    ]) {
      if (!detailSlice.includes(pToken)) {
        errors.push(`Neurocirurgia proportional block missing token: ${pToken}`);
      }
    }
    store["clinmed_res_obs_ui_v1"] = JSON.stringify({
      tab: "mapa", cat: "all", reg: "all", sreg: "all", enare: "all", sph: "all",
      mreg: "Nordeste", fuf: "", fproc: "", fpin: "", fsph: "all", sort: "default", tr: "all", spg: "all",
      spcat: "all", spid: "neurocirurgia", spq: "", msp: "neurocirurgia"
    });
    obsPlugin.render(appMain, R);
    const neMapHtml = appMain.innerHTML || "";
    for (const mTok of ["res-map-spec-bar", "Neurocirurgia", "Região Nordeste", "SES-PE", "SUS-BA", "ref. edital anterior 2025/2026"]) {
      if (!neMapHtml.includes(mTok)) {
        errors.push(`Map specialty filter (Neurocirurgia/Nordeste) missing token: ${mTok}`);
      }
    }
    if (/\bundefined\b/.test(neMapHtml) || /\bNaN\b/.test(neMapHtml)) {
      errors.push("Map specialty filter rendered undefined or NaN");
    }

    // Feature check: Macroregion Charts/Tables (3A/3B/3C), Project-Wide Visual Charts, Global Navigability & QBank v4 (+160 questions)
    if (quizzes.length < 400) {
      errors.push(`Expected >= 400 quizzes after v4 expansion, got ${quizzes.length}`);
    }
    if (exams.length < 407) {
      errors.push(`Expected >= 407 valid exam questions after v4 expansion, got ${exams.length}`);
    }
    const discardedLog = typeof R.getDiscardedLog === "function" ? R.getDiscardedLog() : [];
    if (discardedLog.length < 26) {
      errors.push(`Expected >= 26 discarded guideline audit records after v4 expansion, got ${discardedLog.length}`);
    }
    const normStem = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
    const quizIds = new Set();
    const quizStems = new Set();
    const quizByWeek = new Map();
    for (const q of quizzes) {
      if (quizIds.has(q.id)) errors.push(`Duplicate quiz ID detected: ${q.id}`);
      quizIds.add(q.id);
      const ns = normStem(q.question || q.stem || "");
      if (ns && quizStems.has(ns)) errors.push(`Duplicate quiz stem detected: ${q.id}`);
      quizStems.add(ns);
      const wkKey = `${q.area}_w${q.week}`;
      quizByWeek.set(wkKey, (quizByWeek.get(wkKey) || 0) + 1);
    }
    for (const [wkKey, cnt] of quizByWeek.entries()) {
      if (cnt < 25) errors.push(`Expected >= 25 quiz questions in ${wkKey}, got ${cnt}`);
    }
    const examIds = new Set();
    const examStems = new Set();
    for (const ex of exams) {
      if (examIds.has(ex.id)) errors.push(`Duplicate exam ID detected: ${ex.id}`);
      examIds.add(ex.id);
      const ns = normStem(ex.question || ex.stem || "");
      if (ns && examStems.has(ns)) errors.push(`Duplicate exam stem detected: ${ex.id}`);
      examStems.add(ns);
      if (!ex.year || Number(ex.year) < 2020) {
        errors.push(`Exam question outside 2020+ rule: ${ex.id} (year=${ex.year})`);
      }
    }
    for (const t3Tok of [
      "Tabela 3A — Matriz Quantitativa por Macrorregião",
      "Total Brasil",
      "58.545",
      "Tabela 3B — Polos Formadores",
      "Tabela 3C — Distribuição completa nas 27 UFs",
      "res-spec-reg-share-svg",
      "res-spec-reg-cnrm-svg",
      "res-spec-uf-top-svg",
      "res-reg-cards-grid",
      "res-year-timeline",
      "res-spec-proc-svg",
      "res-spec-prop-svg",
      "res-section-jump-bar",
      "obs-sp-prev",
      "obs-sp-next"
    ]) {
      if (!detailSlice.includes(t3Tok)) {
        errors.push(`Specialty detail missing v50 chart/table/nav token: ${t3Tok}`);
      }
    }
    const indexHtmlSrc = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    for (const navTok of ['id="quick-nav-open"', 'id="quick-nav-modal"', 'id="quick-nav-filters"', 'id="nav-breadcrumb-bar"', 'id="scroll-top-btn"', 'id="mobile-bottom-nav"']) {
      if (!indexHtmlSrc.includes(navTok)) {
        errors.push(`index.html missing global navigability element: ${navTok}`);
      }
    }
    if (typeof E.openQuickNav !== "function" || typeof E.goBack !== "function") {
      errors.push("StudyEngine.openQuickNav or StudyEngine.goBack is not exported");
    }
    E.openWeek("cardiologia", 1);
    const weekCardioHtml = appMain.innerHTML || "";
    if (!weekCardioHtml.includes("week-bottom-pager") || !weekCardioHtml.includes("week-area-switcher")) {
      errors.push("openWeek('cardiologia', 1) missing week-bottom-pager or week-area-switcher");
    }
    // Check adapted visual models across Estados, Bancas, Relatório, Home Report
    store["clinmed_res_obs_ui_v1"] = JSON.stringify({ tab: "estados", cat: "all", reg: "all", sreg: "all", enare: "all", sph: "all", mreg: "all", fuf: "", fproc: "", fpin: "", fsph: "all", sort: "default", tr: "all", spg: "all" });
    obsPlugin.render(appMain, R);
    if (!(appMain.innerHTML || "").includes("res-cfm-uf-svg")) errors.push("Estados tab missing res-cfm-uf-svg chart");
    store["clinmed_res_obs_ui_v1"] = JSON.stringify({ tab: "bancas", cat: "all", reg: "all", sreg: "all", enare: "all", sph: "all", mreg: "all", fuf: "", fproc: "", fpin: "", fsph: "all", sort: "default", tr: "all", spg: "all" });
    obsPlugin.render(appMain, R);
    if (!(appMain.innerHTML || "").includes("res-annul-svg") || !(appMain.innerHTML || "").includes("res-board-cards-grid")) errors.push("Bancas tab missing res-annul-svg or res-board-cards-grid");
    store["clinmed_res_obs_ui_v1"] = JSON.stringify({ tab: "relatorio", cat: "all", reg: "all", sreg: "all", enare: "all", sph: "all", mreg: "all", fuf: "", fproc: "", fpin: "", fsph: "all", sort: "default", tr: "all", spg: "all" });
    obsPlugin.render(appMain, R);
    if (!(appMain.innerHTML || "").includes("res-cal-gantt") || !(appMain.innerHTML || "").includes("res-trend-cards")) errors.push("Relatório tab missing res-cal-gantt or res-trend-cards");
    store["clinmed_home_ui_v1"] = JSON.stringify({ w: 1, tab: "relatorio", d: "d1", rd: "d1", allDays: false, hideSemesters: false });
    E.openPlugin("painel_semanal");
    if (!(appMain.innerHTML || "").includes("home-area-perf-svg")) errors.push("Home Relatório tab missing home-area-perf-svg chart");
    delete store["clinmed_home_ui_v1"];

    // Feature check: Project-wide reusable SVG charts (v51)
    if (typeof ctx.StudyFormatters.buildHorizontalBarChartSvg !== "function" ||
        typeof ctx.StudyFormatters.buildStackedBarChartSvg !== "function" ||
        typeof ctx.StudyFormatters.buildDonutChartSvg !== "function") {
      errors.push("StudyFormatters missing reusable SVG chart builders");
    }
    store["clinmed_home_ui_v1"] = JSON.stringify({ w: 1, tab: "horario", d: "d1", rd: "d1", allDays: false, hideSemesters: false });
    E.openPlugin("painel_semanal");
    if (!(appMain.innerHTML || "").includes("home-sched-hours-svg")) errors.push("Home Horário tab missing home-sched-hours-svg chart");
    delete store["clinmed_home_ui_v1"];
    store["clinmed_nav_session_v1"] = JSON.stringify({ view: "roadmap", estudosSubTab: "resumos", areaId: "cardiologia", weekNum: 1, weekSubTab: "topics", openSidebarAreaId: "cardiologia" });
    E.boot();
    if (!(appMain.innerHTML || "").includes("roadmap-progress-svg") || !(appMain.innerHTML || "").includes("roadmap-content-mix-svg")) {
      errors.push("Roadmap home missing roadmap-progress-svg or roadmap-content-mix-svg");
    }
    store["clinmed_nav_session_v1"] = JSON.stringify({ view: "sources", estudosSubTab: "resumos", areaId: "cardiologia", weekNum: 1, weekSubTab: "topics", openSidebarAreaId: "cardiologia" });
    E.boot();
    if (!(appMain.innerHTML || "").includes("sources-status-svg") || !(appMain.innerHTML || "").includes("sources-area-svg")) {
      errors.push("Sources view missing sources-status-svg or sources-area-svg");
    }
    E.openPlugin("atualizacoes_referencias");
    if (!(appMain.innerHTML || "").includes("audit-area-svg") || !(appMain.innerHTML || "").includes("audit-cat-svg")) {
      errors.push("Atualizações view missing audit-area-svg or audit-cat-svg");
    }
    ctx.QuizEngine.renderFlashcardsView(appMain, "", "", "");
    if (!(appMain.innerHTML || "").includes("fc-mastery-svg")) errors.push("Flashcards view missing fc-mastery-svg");
    ctx.QuizEngine.renderQuizzesView(appMain, "", "");
    if (!(appMain.innerHTML || "").includes("qz-bank-svg")) errors.push("Quizzes view missing qz-bank-svg");
    ctx.QuizEngine.renderSimuladosView(appMain);
    if (!(appMain.innerHTML || "").includes("sim-bank-year-svg") || !(appMain.innerHTML || "").includes("sim-bank-inst-svg")) {
      errors.push("Simulados view missing sim-bank-year-svg or sim-bank-inst-svg");
    }
    store["clinmed_res_obs_ui_v1"] = JSON.stringify({ tab: "panorama", cat: "all", reg: "all", sreg: "all", enare: "all", sph: "all", mreg: "all", fuf: "", fproc: "", fpin: "", fsph: "all", sort: "default", tr: "all", spg: "all" });
    obsPlugin.render(appMain, R);
    if (!(appMain.innerHTML || "").includes("res-trends-mix-svg") || !(appMain.innerHTML || "").includes("res-live-portals-svg")) {
      errors.push("Observatório Panorama missing res-trends-mix-svg or res-live-portals-svg");
    }
    store["clinmed_res_obs_ui_v1"] = JSON.stringify({ tab: "bancas", cat: "all", reg: "all", sreg: "all", enare: "all", sph: "all", mreg: "all", fuf: "", fproc: "", fpin: "", fsph: "all", sort: "default", tr: "all", spg: "all" });
    obsPlugin.render(appMain, R);
    if (!(appMain.innerHTML || "").includes("res-trans-sphere-svg")) errors.push("Observatório Bancas missing res-trans-sphere-svg");

    // Feature check: Banco de Vagas & Editais 2027 + 43 official portals + Neurocirurgia 2027 (v52)
    const v27Db = obsData && obsData.vacancyDatabase2027;
    if (!v27Db) {
      errors.push("obsData.vacancyDatabase2027 is missing");
    } else {
      const pDir = Array.isArray(v27Db.portalsDirectory2027) ? v27Db.portalsDirectory2027 : [];
      const hCmp = Array.isArray(v27Db.historicalComparison2020_2027) ? v27Db.historicalComparison2020_2027 : [];
      const sRecs = Array.isArray(v27Db.structuredRecords13Cols) ? v27Db.structuredRecords13Cols : [];
      const nPub = Array.isArray(v27Db.neurocirurgiaPublic2027) ? v27Db.neurocirurgiaPublic2027 : [];
      if (pDir.length < 38) errors.push(`Expected >= 38 portals in portalsDirectory2027, got ${pDir.length}`);
      if (hCmp.length < 12) errors.push(`Expected >= 12 rows in historicalComparison2020_2027, got ${hCmp.length}`);
      if (sRecs.length < 35) errors.push(`Expected >= 35 rows in structuredRecords13Cols, got ${sRecs.length}`);
      if (nPub.length < 18) errors.push(`Expected >= 18 public Neurocirurgia rows, got ${nPub.length}`);
      const serializedDb = JSON.stringify(v27Db);
      if (serializedDb.includes("utm_source=") || serializedDb.includes("sck=")) {
        errors.push("vacancyDatabase2027 contains stripped tracking params (utm_source/sck)");
      }
    }
    const livePortalsArr = (ctx.ROADMAP_RESIDENCY_LIVE_UPDATES && Array.isArray(ctx.ROADMAP_RESIDENCY_LIVE_UPDATES.portals))
      ? ctx.ROADMAP_RESIDENCY_LIVE_UPDATES.portals
      : [];
    if (livePortalsArr.length < 38) {
      errors.push(`Expected >= 38 monitored portals in editais_residencia_live_updates.js, got ${livePortalsArr.length}`);
    }
    store["clinmed_res_obs_ui_v1"] = JSON.stringify({
      tab: "vagas2027", cat: "all", reg: "all", sreg: "all", enare: "all", sph: "all",
      mreg: "all", fuf: "", fproc: "", fpin: "", fsph: "all", sort: "default", tr: "all", spg: "all",
      v27reg: "all", v27uf: "all", v27nat: "all", v27spec: "all", v27st: "all", v27q: ""
    });
    obsPlugin.render(appMain, R);
    const v27Html = appMain.innerHTML || "";
    for (const vTok of [
      "Banco de Vagas, Editais &amp; Concorrência — Ciclo 2027",
      "v27-region-svg",
      "v27-status-donut-svg",
      "v27-yoy-svg",
      "1.425",
      "995",
      "219",
      "1.405",
      "1.385",
      "Neurocirurgia",
      "v27-calc-homologados",
      "v27-export-csv"
    ]) {
      if (!v27Html.includes(vTok)) {
        errors.push(`vagas2027 tab missing expected token: ${vTok}`);
      }
    }
    if (/\bundefined\b/.test(v27Html) || /\bNaN\b/.test(v27Html)) {
      errors.push("vagas2027 tab rendered undefined or NaN");
    }
    delete store["clinmed_nav_session_v1"];

    store["clinmed_res_obs_ui_v1"] = JSON.stringify({
      tab: "especialidades", cat: "all", reg: "all", sreg: "all", enare: "all", sph: "all",
      mreg: "all", fuf: "", fproc: "", fpin: "", fsph: "all", sort: "default", tr: "all", spg: "all",
      spcat: "r_plus_clinica", spid: "cardiologia", spq: ""
    });
    E.openPlugin("observatorio_residencia");
    E.boot();
    const restoredSpecHtml = appMain.innerHTML || "";
    if (!restoredSpecHtml.includes("Cardiologia") || !restoredSpecHtml.includes("R+ · Clínicas") || /\bundefined\b/.test(restoredSpecHtml) || /\bNaN\b/.test(restoredSpecHtml)) {
      errors.push("Specialty tab persistence failed on reload for Cardiologia (r_plus_clinica)");
    }

    // Feature check: 230+ institutions catalog across 27 UFs+BR, 200+ pins, 100% pin->institution correlation, 0 orphans & 7 dossier tables
    const instCat = Array.isArray(obsData && obsData.institutionsCatalog) ? obsData.institutionsCatalog : [];
    const mapPins = Array.isArray(obsData && obsData.brazilMap && obsData.brazilMap.pins) ? obsData.brazilMap.pins : [];
    const procIds = new Set((obsData && obsData.processes ? obsData.processes : []).map((p) => p.id));
    const instMap = new Map(instCat.map((x) => [x.id, x]));
    const ufSet = new Set(instCat.map((x) => x.uf));
    if (instCat.length < 220) errors.push(`Expected >= 220 institutions in institutionsCatalog, got ${instCat.length}`);
    if (ufSet.size < 28) errors.push(`Expected 28 UF/BR groups in institutionsCatalog, got ${ufSet.size}`);
    if (mapPins.length < 200) errors.push(`Expected >= 200 map pins, got ${mapPins.length}`);
    const badLinks = instCat.filter((x) => !procIds.has(x.linkedProcessId));
    const missingPinInst = mapPins.filter((pn) => !pn.institutionId);
    const orphanPinProcs = mapPins.filter((pn) => !procIds.has(pn.processId));
    const orphanPinInsts = mapPins.filter((pn) => pn.institutionId && !instMap.has(pn.institutionId));
    const ufMismatchPins = mapPins.filter((pn) => {
      const targetInst = instMap.get(pn.institutionId);
      return targetInst && targetInst.uf !== "BR" && targetInst.uf !== pn.uf;
    });
    const statesWithBbox = (obsData && obsData.brazilMap && Array.isArray(obsData.brazilMap.states) ? obsData.brazilMap.states : []).filter((s) => Array.isArray(s.bbox) && s.bbox.length === 4);
    if (badLinks.length) errors.push(`Found ${badLinks.length} institutions with invalid linkedProcessId`);
    if (missingPinInst.length) errors.push(`Found ${missingPinInst.length} map pins missing institutionId`);
    if (orphanPinProcs.length) errors.push(`Found ${orphanPinProcs.length} map pins with invalid processId`);
    if (orphanPinInsts.length) errors.push(`Found ${orphanPinInsts.length} map pins with invalid institutionId`);
    if (ufMismatchPins.length) errors.push(`Found ${ufMismatchPins.length} map pins mismatched with institution UF`);
    if (statesWithBbox.length !== 27) errors.push(`Expected 27 states with bbox for zoom, got ${statesWithBbox.length}`);

    // Verify exact pin -> institution -> news correlation across distinct UFs (no FUNDHACRE cross-leak in focused dossier)
    for (const sampleCheck of [
      { uf: "PB", pin: "pin_ufpb_pb", mustInclude: "Universidade Federal da Paraíba (UFPB — HULW) (João Pessoa/PB)", mustExclude: "FUNDHACRE" },
      { uf: "MG", pin: "pin_enare_ufmg", mustInclude: "Universidade Federal de Minas Gerais (UFMG — HC-UFMG) (Belo Horizonte/MG)", mustExclude: "FUNDHACRE" },
      { uf: "ES", pin: "pin_sesa_es", mustInclude: "Secretaria de Estado da Saúde do Espírito Santo (SESA-ES) (Vitória/ES)", mustExclude: "FUNDHACRE" },
      { uf: "SP", pin: "pin_usp_sp", mustInclude: "USP / FMUSP — Hospital das Clínicas de São Paulo (São Paulo/SP)", mustExclude: "FUNDHACRE" },
    ]) {
      store["clinmed_res_obs_ui_v1"] = JSON.stringify({
        tab: "mapa", cat: "all", reg: "all", sreg: "all", enare: "all", sph: "all",
        mreg: "all", fuf: sampleCheck.uf, fproc: "", fpin: sampleCheck.pin, finst: "", fsph: "all", sort: "default", tr: "all", spg: "all"
      });
      obsPlugin.render(appMain, R);
      const rendered = appMain.innerHTML || "";
      const startIdx = rendered.indexOf('id="obs-subpasta-dossier"');
      const endIdx = rendered.indexOf("2. Candidato/Vaga Geral");
      const focusedProfileSlice = (startIdx !== -1 && endIdx > startIdx) ? rendered.slice(startIdx, endIdx) : "";
      if (!focusedProfileSlice || !focusedProfileSlice.includes(sampleCheck.mustInclude) || focusedProfileSlice.includes(sampleCheck.mustExclude)) {
        errors.push(`Correlation mismatch on pin ${sampleCheck.pin} (${sampleCheck.uf})`);
      }
      if (!rendered.includes("res-map-zoom-bar") || rendered.includes('viewBox="0 0 680 680"')) {
        errors.push(`Map failed to zoom for selected state ${sampleCheck.uf}`);
      }
    }

    store["clinmed_res_obs_ui_v1"] = JSON.stringify({
      tab: "mapa", cat: "all", reg: "all", sreg: "all", enare: "all", sph: "all",
      mreg: "all", fuf: "SP", fproc: "usp_sp", fpin: "pin_usp_sp", finst: "inst_sp_uspsp", fsph: "all", sort: "default", tr: "all", spg: "all"
    });
    obsPlugin.render(appMain, R);
    const dossierHtml = appMain.innerHTML || "";
    const dossierTokens = [
      "1. Perfil da Instituição",
      "2. Candidato/Vaga Geral",
      "3. Candidato por Vaga por Especialidade",
      "4. Relação de Vagas Ocupadas",
      "5. Perfil do Processo Seletivo",
      "6. Varredura das Provas",
      "7. Perfil da Banca",
      "res-diff-board",
      "res-dossier-weights-svg",
      "res-distractor-grid",
      "20,91 c/v (1.192/57)",
      "57 vagas (2026)",
      "Anos Adicionais (R+)",
      "Cardiologia (R+)",
      "res-dossier-p",
      "data-spec-group",
      "Neonatologia (R+)"
    ];
    for (const dt of dossierTokens) {
      if (!dossierHtml.includes(dt)) errors.push(`Residencia BR dossier missing expected token: ${dt}`);
    }
    if (/\bundefined\b/.test(dossierHtml) || /\bNaN\b/.test(dossierHtml)) {
      errors.push("Residencia BR dossier rendered undefined or NaN");
    }

    // Feature check: Reload tab persistence (clinmed_nav_session_v1)
    E.openPlugin("observatorio_residencia");
    const savedNav = JSON.parse(store["clinmed_nav_session_v1"] || "null");
    if (!savedNav || savedNav.view !== "plugin:observatorio_residencia") {
      errors.push("Nav persistence failed: clinmed_nav_session_v1 did not save plugin:observatorio_residencia");
    } else {
      E.boot();
      const navEl = ctx.document.getElementById("app-nav");
      if (!navEl || !navEl.innerHTML.includes('data-nav="plugin:observatorio_residencia"') || !appMain.innerHTML.includes("PROJETO MEDICINA 1–12")) {
        errors.push("Nav persistence failed: boot() did not restore plugin:observatorio_residencia after reload");
      }
    }
    delete store["clinmed_nav_session_v1"];
    E.boot();
    if (!appMain.innerHTML || !ctx.document.getElementById("app-nav").innerHTML.includes('is-active" data-nav="plugin:painel_semanal"')) {
      errors.push("Nav persistence fallback failed: empty localStorage did not land on Início");
    }

    // Feature check: Home page hideSemesters toggle & persistence (clinmed_home_ui_v1)
    const homeDefaultHtml = appMain.innerHTML || "";
    if (!homeDefaultHtml.includes("journey-periods-bar") || !homeDefaultHtml.includes("journey-cycles") || !homeDefaultHtml.includes("Ocultar semestres") || !homeDefaultHtml.includes('data-toggle-semesters="1"')) {
      errors.push("Home page default render missing semesters bar or Ocultar semestres toggle");
    }
    store["clinmed_home_ui_v1"] = JSON.stringify({
      w: 1, tab: "horario", d: "d1", rd: "d1", allDays: false, hideSemesters: true
    });
    E.boot();
    const homeHiddenHtml = appMain.innerHTML || "";
    if (!homeHiddenHtml.includes("journey-card is-collapsed") || !homeHiddenHtml.includes("Mostrar semestres") || homeHiddenHtml.includes("journey-periods-bar") || homeHiddenHtml.includes("journey-cycles")) {
      errors.push("Home page failed to hide semesters block when hideSemesters=true");
    }
    delete store["clinmed_home_ui_v1"];
    E.boot();

    // v53 check: 3 themes only (no sepia / high-contrast), StudyVisualEnrichment, Split-Pane + Easy->Hard tabs + Acronyms + Mnemonics
    const htmlSrc = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    for (const th of ["dark", "ocean", "light"]) {
      if (!htmlSrc.includes('data-pick-theme="' + th + '"')) {
        errors.push(`v53 theme dropdown missing data-pick-theme="${th}"`);
      }
    }
    if (/data-pick-theme="(?:sepia|high-contrast)"/i.test(htmlSrc)) {
      errors.push("v53 theme dropdown must NOT include sepia or high-contrast");
    }
    const VE = ctx.window.StudyVisualEnrichment;
    if (!VE || typeof VE.getWeekVisual !== "function" || typeof VE.extractAcronyms !== "function") {
      errors.push("v53 StudyVisualEnrichment module missing or incomplete");
    } else {
      const acrCount = Object.keys(VE.ACRONYM_DICT || {}).length;
      if (acrCount < 100) errors.push(`v53 ACRONYM_DICT expected >=100 entries, got ${acrCount}`);
      const wkVisCount = Object.keys(VE.WEEK_VISUALS || {}).length;
      if (wkVisCount < 16) errors.push(`v53 WEEK_VISUALS expected >=16 weeks, got ${wkVisCount}`);
      const p1 = VE.getWeekVisual("pneumologia", 1);
      const p2 = VE.getWeekVisual("pneumologia", 2);
      if (!p1 || !String(p1.chartSvg || "").includes("Espirometria") || !p2 || !String(p2.chartSvg || "").includes("Espirometria")) {
        errors.push("v53 pneumologia::1/2 missing spirometry curve SVG");
      }
    }
    const resPlugin = R.getTabPlugins().find((p) => p.id === "resumos_diarios");
    const resTarget = ctx.document.createElement("DIV");
    if (resPlugin) resPlugin.render(resTarget, R);
    const resHtml = resTarget.innerHTML || "";
    const v53Tokens = [
      "study-split-grid",
      "study-visual-pane",
      "topic-level-tabs",
      "acronym-box",
      "procon-compact-card",
      "mnemonic-card",
      "data-maximize-el",
      "data-resumo-vis-hide",
      "data-read-ac"
    ];
    for (const tk of v53Tokens) {
      if (!resHtml.includes(tk)) errors.push(`v53 Resumos render missing expected token: ${tk}`);
    }
    if (/\bundefined\b/.test(resHtml) || /\bNaN\b/.test(resHtml)) {
      errors.push("v53 Resumos render contains undefined or NaN");
    }

    // v54 check: Vertical Screen Layout (portrait mode toggle, state persistence, pinned/folded visual panel)
    if (!htmlSrc.includes('id="vertical-layout-toggle"') || !/<button[^>]*type="button"[^>]*id="vertical-layout-toggle"/.test(htmlSrc)) {
      errors.push("v54 index.html missing #vertical-layout-toggle button with type=button");
    }
    if (typeof E.setVerticalLayout !== "function" || typeof E.isVerticalLayout !== "function") {
      errors.push("v54 StudyEngine missing setVerticalLayout / isVerticalLayout");
    } else {
      E.setVerticalLayout("on");
      if (!ctx.document.body.classList.contains("is-vertical-layout") || !E.isVerticalLayout()) {
        errors.push("v54 setVerticalLayout('on') did not add body.is-vertical-layout");
      }
      if (S.getPreference("verticalLayout") !== "on") {
        errors.push("v54 StudyState did not persist verticalLayout='on'");
      }
      E.setVerticalLayout("off");
      if (ctx.document.body.classList.contains("is-vertical-layout") || E.isVerticalLayout()) {
        errors.push("v54 setVerticalLayout('off') did not remove body.is-vertical-layout");
      }
      E.setVerticalLayout("auto");
    }
    for (const vTok of ['data-read-lm="vertical"', 'data-resumo-vis-pin="1"', 'data-resumo-vis-fold="1"']) {
      if (!resHtml.includes(vTok)) errors.push(`v54 Resumos render missing vertical token: ${vTok}`);
    }

    // v56 check: toggle to hide/show reading configuration bar (Texto, Largura, Siglas, Visão)
    if (!resHtml.includes('data-resumo-toggle-rbar="1"') || !resHtml.includes('id="resumo-reading-bar"')) {
      errors.push("v56 Resumos render missing data-resumo-toggle-rbar or #resumo-reading-bar");
    }
    store["clinmed_resumos_ui_v1"] = JSON.stringify({ w: 1, d: "d1", f: "all", dp: "completo", hrb: true });
    const resHiddenTarget = ctx.document.createElement("DIV");
    if (resPlugin) resPlugin.render(resHiddenTarget, R);
    const resHiddenHtml = resHiddenTarget.innerHTML || "";
    if (!/<div class="resumo-reading-bar" id="resumo-reading-bar"[^>]*\bhidden\b/.test(resHiddenHtml) || !resHiddenHtml.includes("Mostrar config.")) {
      errors.push("v56 hrb=true did not hide #resumo-reading-bar or show 'Mostrar config.'");
    }
    delete store["clinmed_resumos_ui_v1"];

    // v57 check: Residência BR hide unselected options, collapsible dossier/specialty topics, SVG c/v charts
    store["clinmed_res_obs_ui_v1"] = JSON.stringify({
      tab: "mapa",
      fuf: "SP",
      hoi: false,
      hop: false,
      spg: "all"
    });
    const obsPlugin57 = R.getTabPlugins().find((p) => p.id === "observatorio_residencia");
    const obsTarget = ctx.document.createElement("DIV");
    if (obsPlugin57) obsPlugin57.render(obsTarget, R);
    const obsHtml57 = obsTarget.innerHTML || "";
    const v57Tokens = [
      'data-obs-toggle-hoi="1"',
      'data-obs-toggle-hop="1"',
      'data-obs-sec-toggle="obs-dos-s1"',
      'data-obs-sec-all="collapse"',
      'res-spec-cv-svg'
    ];
    for (const tk57 of v57Tokens) {
      if (!obsHtml57.includes(tk57)) errors.push(`v57 Residencia BR missing expected token: ${tk57}`);
    }
    if (/\bundefined\b/.test(obsHtml57) || /\bNaN\b/.test(obsHtml57)) {
      errors.push("v57 Residencia BR rendered undefined or NaN");
    }
    store["clinmed_res_obs_ui_v1"] = JSON.stringify({
      tab: "mapa",
      fuf: "SP",
      hoi: true,
      hop: true
    });
    const obsHiddenTarget = ctx.document.createElement("DIV");
    if (obsPlugin57) obsPlugin57.render(obsHiddenTarget, R);
    const obsHiddenHtml = obsHiddenTarget.innerHTML || "";
    if (!obsHiddenHtml.includes("Mostrar todas (") || !obsHiddenHtml.includes("Mostrar todos (")) {
      errors.push("v57 Residencia BR hoi/hop=true did not switch buttons to Mostrar todas/todos");
    }
    delete store["clinmed_res_obs_ui_v1"];
  }

  checks.data = {
    areas: areas.length,
    quizzes: quizzes.length,
    exams: exams.length,
    regularFlashcards: regFc.length,
    quickFlashcards: qFc.length,
    weeks: R.getAllWeeks().length,
  };
  checks.regression = {
    bug1_roadmapGroupingPersist: true,
    bug2_cloudSyncMergeQueues: true,
    bug3_weekActionsInsideEstudosHub: true,
    bug4_resumoFcSyncsHubTab: true,
    bug5_treinoRapidoWeekScopeAndBtnDanger: true,
    bug7_saturdaySimilarDelta: true,
    residenciaBrTablesAndCharts: true,
    specialtyProfiles63Catalog: true,
    homeHideSemestersToggle: true,
    cfm2026DemografiaProfiles: true,
    specialtyProfileDeduplicated: true,
    mapSpecialtySearchAndProportionalAnalysis: true,
    regionalTablesAndNavAndQBankV3: true,
    chartsAndNavAndQBankV4: true,
    globalChartsCoverageV51: true,
    vacancyDatabase2027AndPortalsV52: true,
    v53VisualStudyAnd3Themes: true,
    v54VerticalScreenLayout: true,
    v56HideReadingConfigToggle: true,
    v57ResidenciaCollapsibleAndCvCharts: true,
  };
})();

const report = {
  timestamp: new Date().toISOString(),
  passed: errors.length === 0,
  errorsCount: errors.length,
  warningsCount: warnings.length,
  checks,
  errors,
  warnings,
};

try {
  fs.mkdirSync(REPORT_DIR, { recursive: true });
  fs.writeFileSync(REPORT_FILE, JSON.stringify(report, null, 2), "utf8");
} catch (e) {
  errors.push(`Could not write latest_audit.json: ${e.message}`);
  report.passed = false;
  report.errorsCount = errors.length;
}

console.log(JSON.stringify(report, null, 2));
process.exit(report.passed ? 0 : 1);
