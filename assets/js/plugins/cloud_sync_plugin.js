/**
 * cloud_sync_plugin.js — Plugin OCP de Autenticação e Sincronização em Nuvem (Firebase Auth + Cloud Firestore)
 *
 * - Permite login opcional com Google ou E-mail/Senha (quem não logar continua usando 100% local/offline).
 * - Sincroniza `StudyState` (`clinmed_roadmap_state_v1`) e grifos dos resumos (`clinmed_resumo_marks_v1`)
 *   em `/users/{uid}/roadmap/progress_v1` com mesclagem não-destrutiva e cache offline do Firestore.
 * - Compatível estritamente com ES2017 (Safari iOS 12+ / macOS WebKit) e GitHub Pages estático.
 */
(function (global) {
  "use strict";

  var R = global.StudyRoadmap;
  if (!R || typeof R.registerTabPlugin !== "function") return;

  var FIREBASE_CONFIG = {
    projectId: "roadmap-medicina",
    appId: "1:471859417604:web:858c0d44df38f906ed9b51",
    storageBucket: "roadmap-medicina.firebasestorage.app",
    apiKey: "AIzaSyC76WzWPYNG8ND8R0A91rZT2LGEUPPBbyU",
    authDomain: "roadmap-medicina.firebaseapp.com",
    messagingSenderId: "471859417604",
    measurementId: "G-7DD0F8GQ2B"
  };

  var SDK_VERSION = "10.14.1";
  var SDK_INTEGRITY = {
    "firebase-app-compat.js": "sha384-ZaR6mWzmJtrRibZ1Vm7SoHFr8OXjyAuGAXalGDKqbxFT18oi/z+oZLIRFkpeNor1",
    "firebase-auth-compat.js": "sha384-I1LYojsZ5RM1cOda44Z2h42Qa6YfsQ1XkXxREnhp4ueYBR/4d1pG1K+NZM537Vsj",
    "firebase-firestore-compat.js": "sha384-Ke0FJhH7LyRqDxZ0wt+/OXV38yfQVu7g9VPEEGjYmB4RVOY/ta04uecRhsMwT7V3"
  };
  var OWNER_EMAIL = "mheloisa3ccr@gmail.com";
  var MARKS_KEY = "clinmed_resumo_marks_v1";
  var LOCAL_TS_KEY = "clinmed_cloud_local_ts_v1";
  var SHARE_PREF_KEY = "clinmed_cloud_share_enabled_v1";
  var SHARED_TS_KEY = "clinmed_cloud_shared_ts_v1";
  var SYNC_INTERVAL_MS = 10 * 60 * 1000; // 10 minutos

  var sdkState = "idle"; // idle | loading | ready | offline | error
  var sdkPromise = null;
  var fbApp = null;
  var fbAuth = null;
  var fbDb = null;

  var currentUser = null;
  var syncStatus = "local"; // local | syncing | synced | offline | error
  var syncMessage = "Todo progresso feito na conta mheloisa3ccr@gmail.com é salvo localmente na hora e sincronizado na nuvem automaticamente a cada 10 minutos de uso (ou imediatamente ao clicar em 'Sincronizar Agora').";
  var lastSyncIso = "";
  var applyingRemote = false;
  var periodicSyncTimer = null;
  var publicRefreshTimer = null;
  var hasPendingChanges = false;
  var isPushing = false;
  var lastPushMs = 0;
  var lastSyncedHash = "";
  var hasSharedLiveSnapshot = false;
  var activeContainer = null;

  function isOwnerUser(user) {
    return !!(user && user.email && String(user.email).toLowerCase() === OWNER_EMAIL);
  }

  function isShareEnabled() {
    try {
      if (!global.localStorage) return true;
      return global.localStorage.getItem(SHARE_PREF_KEY) !== "0";
    } catch (e) {
      return true;
    }
  }

  function setShareEnabled(val) {
    try {
      if (!global.localStorage) return;
      global.localStorage.setItem(SHARE_PREF_KEY, val ? "1" : "0");
    } catch (e) {}
  }

  function getSharedAppliedMs() {
    try {
      if (!global.localStorage) return 0;
      var v = Number(global.localStorage.getItem(SHARED_TS_KEY) || "0");
      return isFinite(v) && v > 0 ? v : 0;
    } catch (e) {
      return 0;
    }
  }

  function setSharedAppliedMs(ms) {
    try {
      if (!global.localStorage) return;
      global.localStorage.setItem(SHARED_TS_KEY, String(ms || 0));
    } catch (e) {}
  }

  function esc(str) {
    if (global.StudyFormatters && typeof global.StudyFormatters.esc === "function") {
      return global.StudyFormatters.esc(str);
    }
    return String(str == null ? "" : str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function getLocalUpdatedMs() {
    try {
      if (!global.localStorage) return 0;
      var v = Number(global.localStorage.getItem(LOCAL_TS_KEY) || "0");
      return isFinite(v) && v > 0 ? v : 0;
    } catch (e) {
      return 0;
    }
  }

  function setLocalUpdatedMs(ms) {
    try {
      if (!global.localStorage) return;
      global.localStorage.setItem(LOCAL_TS_KEY, String(ms || Date.now()));
    } catch (e) {}
  }

  function loadLocalMarks() {
    try {
      if (!global.localStorage) return [];
      var raw = global.localStorage.getItem(MARKS_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveLocalMarks(list) {
    try {
      if (!global.localStorage) return;
      global.localStorage.setItem(MARKS_KEY, JSON.stringify(Array.isArray(list) ? list : []));
    } catch (e) {}
  }

  function isSafeKey(k) {
    if (typeof k !== "string") return false;
    if (!k || k.length > 160) return false;
    return k !== "__proto__" && k !== "constructor" && k !== "prototype";
  }

  function sanitizeMarkStyle(style) {
    if (style === "highlight" || style === "bold" || style === "underline" || style === "bold-underline") {
      return style;
    }
    return "highlight";
  }

  function mergeBooleanMap(a, b) {
    var out = {};
    var k;
    if (a && typeof a === "object") {
      for (k in a) {
        if (Object.prototype.hasOwnProperty.call(a, k) && isSafeKey(k) && a[k]) out[k] = true;
      }
    }
    if (b && typeof b === "object") {
      for (k in b) {
        if (Object.prototype.hasOwnProperty.call(b, k) && isSafeKey(k) && b[k]) out[k] = true;
      }
    }
    return out;
  }

  function mergeCountMap(a, b) {
    var out = {};
    var k;
    if (a && typeof a === "object") {
      for (k in a) {
        if (Object.prototype.hasOwnProperty.call(a, k) && isSafeKey(k) && Number(a[k]) > 0) {
          out[k] = Number(a[k]);
        }
      }
    }
    if (b && typeof b === "object") {
      for (k in b) {
        if (Object.prototype.hasOwnProperty.call(b, k) && isSafeKey(k) && Number(b[k]) > 0) {
          out[k] = Math.max(out[k] || 0, Number(b[k]));
        }
      }
    }
    return out;
  }

  function parseIsoMs(iso) {
    if (!iso) return 0;
    var t = Date.parse(iso);
    return isFinite(t) ? t : 0;
  }

  function mergeObjectMapByIso(a, b, isoField) {
    var out = {};
    var field = isoField || "addedAt";
    function ingest(src) {
      if (!src || typeof src !== "object" || Array.isArray(src)) return;
      var k;
      for (k in src) {
        if (!Object.prototype.hasOwnProperty.call(src, k) || !isSafeKey(k)) continue;
        var val = src[k];
        if (!val || typeof val !== "object" || Array.isArray(val)) continue;
        var prev = out[k];
        if (!prev || parseIsoMs(val[field]) >= parseIsoMs(prev[field])) {
          var copy = {};
          var sk;
          for (sk in val) {
            if (Object.prototype.hasOwnProperty.call(val, sk) && isSafeKey(sk)) {
              copy[sk] = val[sk];
            }
          }
          out[k] = copy;
        }
      }
    }
    ingest(a);
    ingest(b);
    return out;
  }

  function mergeStates(localS, remoteS, remoteIsNewer) {
    var ls = localS && typeof localS === "object" ? localS : {};
    var rs = remoteS && typeof remoteS === "object" ? remoteS : {};
    var primary = remoteIsNewer ? rs : ls;
    var secondary = remoteIsNewer ? ls : rs;

    var mergedSrs = {};
    var cardId;
    var rSrs = rs.srsCards || {};
    var lSrs = ls.srsCards || {};
    for (cardId in rSrs) {
      if (Object.prototype.hasOwnProperty.call(rSrs, cardId) && isSafeKey(cardId)) mergedSrs[cardId] = rSrs[cardId];
    }
    for (cardId in lSrs) {
      if (!Object.prototype.hasOwnProperty.call(lSrs, cardId) || !isSafeKey(cardId)) continue;
      if (!mergedSrs[cardId]) {
        mergedSrs[cardId] = lSrs[cardId];
      } else {
        var rMs = parseIsoMs(mergedSrs[cardId].lastAt);
        var lMs = parseIsoMs(lSrs[cardId].lastAt);
        if (lMs > rMs || (lMs === rMs && (lSrs[cardId].reviews || 0) > (mergedSrs[cardId].reviews || 0))) {
          mergedSrs[cardId] = lSrs[cardId];
        }
      }
    }

    var mergedQStats = {};
    var qid;
    var rQs = rs.questionStats || {};
    var lQs = ls.questionStats || {};
    for (qid in rQs) {
      if (Object.prototype.hasOwnProperty.call(rQs, qid) && isSafeKey(qid)) mergedQStats[qid] = rQs[qid];
    }
    for (qid in lQs) {
      if (!Object.prototype.hasOwnProperty.call(lQs, qid) || !isSafeKey(qid)) continue;
      if (!mergedQStats[qid]) {
        mergedQStats[qid] = lQs[qid];
      } else {
        var rAtt = Number(mergedQStats[qid].attempts || 0);
        var lAtt = Number(lQs[qid].attempts || 0);
        if (lAtt > rAtt || (lAtt === rAtt && parseIsoMs(lQs[qid].lastAt) > parseIsoMs(mergedQStats[qid].lastAt))) {
          mergedQStats[qid] = lQs[qid];
        }
      }
    }

    var mergedNotes = {};
    var nKey;
    var secNotes = secondary.notes || {};
    var priNotes = primary.notes || {};
    for (nKey in secNotes) {
      if (Object.prototype.hasOwnProperty.call(secNotes, nKey) && isSafeKey(nKey) && secNotes[nKey]) {
        mergedNotes[nKey] = secNotes[nKey];
      }
    }
    for (nKey in priNotes) {
      if (Object.prototype.hasOwnProperty.call(priNotes, nKey) && isSafeKey(nKey) && priNotes[nKey]) {
        mergedNotes[nKey] = priNotes[nKey];
      }
    }

    var histSeen = {};
    var histCombined = [].concat(Array.isArray(rs.quizHistory) ? rs.quizHistory : [], Array.isArray(ls.quizHistory) ? ls.quizHistory : []);
    var histOut = [];
    var i;
    for (i = 0; i < histCombined.length; i++) {
      var h = histCombined[i];
      if (!h || typeof h !== "object") continue;
      var hKey = String(h.date || "") + "|" + String(h.mode || "") + "|" + String(h.areaId || "") + "|" + String(h.score || 0);
      if (histSeen[hKey]) continue;
      histSeen[hKey] = true;
      histOut.push(h);
    }
    histOut.sort(function (a, b) {
      return parseIsoMs(b.date) - parseIsoMs(a.date);
    });
    histOut = histOut.slice(0, 200);

    var extSeen = {};
    var extCombined = [].concat(Array.isArray(rs.customExtensions) ? rs.customExtensions : [], Array.isArray(ls.customExtensions) ? ls.customExtensions : []);
    var extOut = [];
    for (i = 0; i < extCombined.length; i++) {
      var ex = extCombined[i];
      if (!ex) continue;
      var exKey = String(ex.id || ex.title || JSON.stringify(ex));
      if (extSeen[exKey]) continue;
      extSeen[exKey] = true;
      extOut.push(ex);
    }

    var safeTheme = (ls.theme === "light" || ls.theme === "ocean" || ls.theme === "dark")
      ? ls.theme
      : ((rs.theme === "light" || rs.theme === "ocean") ? rs.theme : "dark");
    var safeSidebar = typeof ls.sidebarCollapsed === "boolean"
      ? ls.sidebarCollapsed
      : (typeof rs.sidebarCollapsed === "boolean" ? rs.sidebarCollapsed : null);
    var safeGrouping = (ls.roadmapGrouping === "week_matrix" || ls.roadmapGrouping === "blocks")
      ? ls.roadmapGrouping
      : (rs.roadmapGrouping === "week_matrix" ? "week_matrix" : "blocks");
    var safeFocus = typeof ls.focusMode === "boolean" ? ls.focusMode : (rs.focusMode === true);
    var safeVertical = (ls.verticalLayout === "on" || ls.verticalLayout === "off")
      ? ls.verticalLayout
      : ((rs.verticalLayout === "on" || rs.verticalLayout === "off") ? rs.verticalLayout : "auto");
    var safeStudyWidth = (ls.studyWidth === "amplo" || ls.studyWidth === "tela_cheia" || ls.studyWidth === "padrao")
      ? ls.studyWidth
      : ((rs.studyWidth === "amplo" || rs.studyWidth === "tela_cheia") ? rs.studyWidth : "padrao");

    return {
      theme: safeTheme,
      sidebarCollapsed: safeSidebar,
      roadmapGrouping: safeGrouping,
      focusMode: safeFocus,
      verticalLayout: safeVertical,
      studyWidth: safeStudyWidth,
      completedTopics: mergeBooleanMap(ls.completedTopics, rs.completedTopics),
      completedWeeks: mergeBooleanMap(ls.completedWeeks, rs.completedWeeks),
      completedDailyTasks: mergeBooleanMap(ls.completedDailyTasks, rs.completedDailyTasks),
      completedObjectives: mergeBooleanMap(ls.completedObjectives, rs.completedObjectives),
      srsCards: mergedSrs,
      quizHistory: histOut,
      wrongQuestionIds: mergeCountMap(ls.wrongQuestionIds, rs.wrongQuestionIds),
      questionStats: mergedQStats,
      sundayCarryoverQuestions: mergeObjectMapByIso(ls.sundayCarryoverQuestions, rs.sundayCarryoverQuestions, "addedAt"),
      sundayCarryoverFlashcards: mergeObjectMapByIso(ls.sundayCarryoverFlashcards, rs.sundayCarryoverFlashcards, "addedAt"),
      saturdaySimilarQuestions: mergeObjectMapByIso(ls.saturdaySimilarQuestions, rs.saturdaySimilarQuestions, "addedAt"),
      notes: mergedNotes,
      customExtensions: extOut
    };
  }

  function computePayloadHash(stateObj, marksArr) {
    return JSON.stringify(stateObj || {}) + "\n" + JSON.stringify(Array.isArray(marksArr) ? marksArr : []);
  }

  function mergeMarks(localM, remoteM, remoteIsNewer) {
    var first = remoteIsNewer ? (Array.isArray(localM) ? localM : []) : (Array.isArray(remoteM) ? remoteM : []);
    var second = remoteIsNewer ? (Array.isArray(remoteM) ? remoteM : []) : (Array.isArray(localM) ? localM : []);
    var byKey = {};
    var order = [];
    function ingest(arr) {
      for (var i = 0; i < arr.length; i++) {
        var it = arr[i];
        if (!it || !it.topicId || !it.text) continue;
        var tid = String(it.topicId).slice(0, 120);
        var txt = String(it.text).slice(0, 2000);
        if (!isSafeKey(tid) || !txt) continue;
        var k = tid + "::" + txt;
        if (!byKey[k]) {
          if (order.length >= 1000) continue;
          order.push(k);
        }
        byKey[k] = { topicId: tid, text: txt, style: sanitizeMarkStyle(it.style) };
      }
    }
    ingest(first);
    ingest(second);
    return order.map(function (k) { return byKey[k]; });
  }

  function translateAuthError(err) {
    var code = err && err.code ? String(err.code) : "";
    if (code === "auth/invalid-email") return "E-mail inválido. Confira o endereço digitado.";
    if (code === "auth/user-not-found" || code === "auth/wrong-password" || code === "auth/invalid-credential") {
      return "E-mail ou senha incorretos.";
    }
    if (code === "auth/email-already-in-use") return "Este e-mail já está cadastrado. Clique em 'Entrar com E-mail'.";
    if (code === "auth/weak-password") return "Escolha uma senha mais forte (mínimo de 6 caracteres).";
    if (code === "auth/popup-closed-by-user") return "Janela de login fechada antes da conclusão.";
    if (code === "auth/unauthorized-domain") {
      return "Domínio ainda não autorizado no Firebase Authentication. Adicione este domínio em Authentication > Settings > Authorized domains.";
    }
    if (code === "auth/operation-not-allowed") {
      return "Este método de login ainda precisa ser ativado no Console do Firebase (Authentication > Sign-in method).";
    }
    if (code === "auth/network-request-failed") {
      return "Sem conexão com a internet no momento. Seus dados continuam salvos localmente.";
    }
    return (err && err.message) ? String(err.message) : "Não foi possível completar a operação.";
  }

  function isSecureWebHost() {
    try {
      if (typeof window === "undefined" || !window.location) return false;
      var proto = window.location.protocol;
      var host = window.location.hostname;
      return proto === "https:" || host === "localhost" || host === "127.0.0.1";
    } catch (e) {
      return false;
    }
  }

  function loadScript(url, integrity) {
    return new Promise(function (resolve, reject) {
      if (typeof document === "undefined" || !document.head) {
        reject(new Error("DOM indisponível"));
        return;
      }
      var existing = document.querySelector('script[data-fb-src="' + url + '"]');
      if (existing) {
        if (existing.getAttribute("data-loaded") === "1") resolve();
        else existing.addEventListener("load", function () { resolve(); });
        return;
      }
      var s = document.createElement("script");
      s.src = url;
      s.async = false;
      s.crossOrigin = "anonymous";
      s.referrerPolicy = "no-referrer";
      if (typeof integrity === "string" && integrity) {
        s.integrity = integrity;
      }
      s.setAttribute("data-fb-src", url);
      s.onload = function () {
        s.setAttribute("data-loaded", "1");
        resolve();
      };
      s.onerror = function () {
        reject(new Error("Falha ao carregar " + url));
      };
      document.head.appendChild(s);
    });
  }

  function updateTopbarBtn() {
    if (typeof document === "undefined" || typeof document.querySelector !== "function") return;
    var btn = ensureTopbarButton();
    if (!btn) return;
    var label = "Entrar";
    var cls = "btn btn-ghost btn-sm cloud-auth-btn";
    var tip = "Entrar para sincronizar entre aparelhos a cada 10 minutos e publicar no link compartilhado";
    if (!currentUser) {
      if (hasSharedLiveSnapshot) {
        label = "Ao Vivo";
        cls = "btn btn-ghost btn-sm cloud-auth-btn is-synced";
        tip = "Exibindo progresso compartilhado ao vivo. Entre com sua conta para sincronizar a cada 10 min.";
      }
    } else if (syncStatus === "syncing") {
      label = "Salvando";
      cls = "btn btn-ghost btn-sm cloud-auth-btn is-syncing";
      tip = "Sincronizando dados com a nuvem";
    } else if (syncStatus === "offline") {
      label = "Offline";
      cls = "btn btn-ghost btn-sm cloud-auth-btn is-offline";
      tip = "Offline — alterações salvas localmente e serão enviadas na próxima sincronização";
    } else if (syncStatus === "error") {
      label = "Atenção";
      cls = "btn btn-ghost btn-sm cloud-auth-btn is-error";
      tip = syncMessage || "Erro de sincronização";
    } else if (isOwnerUser(currentUser) && isShareEnabled()) {
      label = "Ao Vivo";
      cls = "btn btn-ghost btn-sm cloud-auth-btn is-synced";
      tip = "Conectado como " + (currentUser.email || currentUser.uid) + " — backup automático a cada 10 min e link público ativo";
    } else {
      label = "Nuvem";
      cls = "btn btn-ghost btn-sm cloud-auth-btn is-synced";
      tip = "Conectado como " + (currentUser.email || currentUser.uid) + " — backup automático a cada 10 min";
    }
    var nextHtml = '☁ <span class="topbar-btn-label">' + esc(label) + "</span>";
    if (btn.className !== cls) btn.className = cls;
    if (btn.title !== tip) btn.title = tip;
    if (typeof btn.getAttribute !== "function" || btn.getAttribute("aria-label") !== tip) {
      btn.setAttribute("aria-label", tip);
    }
    if (btn.innerHTML !== nextHtml) btn.innerHTML = nextHtml;
  }

  function ensureTopbarButton() {
    if (typeof document === "undefined" || typeof document.querySelector !== "function") return null;
    var existing = document.getElementById("cloud-auth-btn");
    if (existing) return existing;
    var actions = document.querySelector(".top-actions");
    if (!actions) return null;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "cloud-auth-btn";
    btn.className = "btn btn-ghost btn-sm cloud-auth-btn";
    btn.innerHTML = '☁ <span class="topbar-btn-label">Entrar</span>';
    btn.addEventListener("click", function () {
      if (global.StudyEngine && typeof global.StudyEngine.openPlugin === "function") {
        global.StudyEngine.openPlugin("cloud_sync");
      }
    });
    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn && themeBtn.parentNode === actions) {
      actions.insertBefore(btn, themeBtn);
    } else {
      actions.appendChild(btn);
    }
    return btn;
  }

  function refreshViewIfNeeded() {
    updateTopbarBtn();
    if (activeContainer && typeof document !== "undefined" && activeContainer.isConnected !== false) {
      if (activeContainer.querySelector("#cloud-sync-root")) {
        var emailEl = activeContainer.querySelector("#cloud-email");
        var passEl = activeContainer.querySelector("#cloud-password");
        var activeEl = document.activeElement;
        var editingForm =
          (emailEl && (activeEl === emailEl || String(emailEl.value || "").length > 0)) ||
          (passEl && (activeEl === passEl || String(passEl.value || "").length > 0));
        if (editingForm) {
          var fb = activeContainer.querySelector("#cloud-feedback");
          if (fb && fb.textContent !== syncMessage) fb.textContent = syncMessage;
          return;
        }
        render(activeContainer, R);
      }
    }
  }

  function refreshStudyViewsAfterCloudPull() {
    try {
      if (global.StudyEngine && typeof global.StudyEngine.renderSidebar === "function") {
        global.StudyEngine.renderSidebar();
      }
      if (typeof document === "undefined") return;
      var activeQuiz = document.querySelector("#qs-timer, .q-stem, .qfc-stage, .flashcard, .session-report-panel");
      if (activeQuiz) return; // Não interromper quiz ou simulado em andamento
      if (!document.querySelector("#cloud-sync-root") && global.StudyEngine && typeof global.StudyEngine.renderAll === "function") {
        global.StudyEngine.renderAll();
      }
    } catch (e) {}
  }

  function getDocRef(uid) {
    if (!fbDb || !uid) return null;
    return fbDb.collection("users").doc(uid).collection("roadmap").doc("progress_v1");
  }

  function getSharedDocRef() {
    if (!fbDb) return null;
    return fbDb.collection("public_roadmap").doc("shared_progress_v1");
  }

  function detachListeners() {
    if (periodicSyncTimer) {
      clearInterval(periodicSyncTimer);
      periodicSyncTimer = null;
    }
    if (publicRefreshTimer) {
      clearInterval(publicRefreshTimer);
      publicRefreshTimer = null;
    }
  }

  function startPeriodicSync() {
    if (periodicSyncTimer) {
      clearInterval(periodicSyncTimer);
      periodicSyncTimer = null;
    }
    periodicSyncTimer = setInterval(function () {
      if (currentUser && hasPendingChanges && !isPushing) {
        pushLocalToCloud(false);
      }
    }, SYNC_INTERVAL_MS);
  }

  function pushLocalToCloud(forceManual) {
    if (!currentUser || !fbDb || !global.StudyState || applyingRemote || isPushing) return Promise.resolve();
    var docRef = getDocRef(currentUser.uid);
    if (!docRef) return Promise.resolve();
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      syncStatus = "offline";
      syncMessage = "Você está offline. As alterações estão salvas neste aparelho e irão para a nuvem quando voltar a internet.";
      refreshViewIfNeeded();
      return Promise.resolve();
    }
    var stateObj = global.StudyState.get();
    var marksArr = loadLocalMarks();
    var stateJsonStr = JSON.stringify(stateObj);
    var marksJsonStr = JSON.stringify(marksArr);
    var payloadHash = computePayloadHash(stateObj, marksArr);
    if (!forceManual && lastSyncedHash && payloadHash === lastSyncedHash) {
      hasPendingChanges = false;
      return Promise.resolve();
    }
    if (stateJsonStr.length > 680000 || marksJsonStr.length > 190000) {
      syncStatus = "error";
      syncMessage = "Limite máximo de tamanho de sincronização excedido. Exporte backup e limpe anotações antigas.";
      refreshViewIfNeeded();
      return Promise.resolve();
    }
    var nowMs = Date.now();
    var srvTs = global.firebase.firestore.FieldValue.serverTimestamp();
    setLocalUpdatedMs(nowMs);
    isPushing = true;
    syncStatus = "syncing";
    refreshViewIfNeeded();

    var writes = [
      docRef.set({
        uid: currentUser.uid,
        schemaVersion: 1,
        stateJson: stateJsonStr,
        resumoMarksJson: marksJsonStr,
        updatedAtMs: nowMs,
        updatedAt: srvTs
      })
    ];

    var willPublishShared = isOwnerUser(currentUser) && isShareEnabled();
    if (willPublishShared) {
      var sharedRef = getSharedDocRef();
      if (sharedRef) {
        writes.push(
          sharedRef.set({
            ownerEmail: OWNER_EMAIL,
            ownerUid: currentUser.uid,
            schemaVersion: 1,
            stateJson: stateJsonStr,
            resumoMarksJson: marksJsonStr,
            updatedAtMs: nowMs,
            updatedAt: srvTs
          })
        );
      }
    }

    return Promise.all(writes).then(function () {
      isPushing = false;
      hasPendingChanges = false;
      lastPushMs = nowMs;
      lastSyncedHash = payloadHash;
      syncStatus = "synced";
      lastSyncIso = new Date().toLocaleTimeString("pt-BR");
      if (willPublishShared) {
        setSharedAppliedMs(nowMs);
        hasSharedLiveSnapshot = true;
        syncMessage = "Sincronizado na sua conta e publicado no link público. Próxima verificação automática em 10 minutos.";
      } else {
        syncMessage = "Progresso sincronizado com a nuvem. Próxima verificação automática em 10 minutos.";
      }
      refreshViewIfNeeded();
    }).catch(function (err) {
      isPushing = false;
      syncStatus = "error";
      syncMessage = translateAuthError(err);
      refreshViewIfNeeded();
    });
  }

  function schedulePush() {
    if (applyingRemote) return;
    setLocalUpdatedMs(Date.now());
    hasPendingChanges = true;
    if (activeContainer && typeof document !== "undefined" && activeContainer.isConnected !== false) {
      var fb = activeContainer.querySelector("#cloud-feedback");
      if (fb && currentUser && syncStatus !== "syncing") {
        fb.textContent = "Alterações salvas neste aparelho. Elas serão enviadas para a nuvem no próximo ciclo automático de 10 minutos (ou clique em 'Sincronizar Agora').";
      }
    }
  }

  function pullSharedPublicOnce() {
    var sharedRef = getSharedDocRef();
    if (!sharedRef || currentUser) return Promise.resolve();

    return sharedRef.get().then(function (snap) {
      if (currentUser) return;
      if (!snap || !snap.exists) {
        hasSharedLiveSnapshot = false;
        refreshViewIfNeeded();
        return;
      }
      var data = snap.data() || {};
      var remoteState = {};
      var remoteMarks = [];
      try {
        remoteState = data.stateJson ? JSON.parse(data.stateJson) : {};
      } catch (e) {
        remoteState = {};
      }
      try {
        remoteMarks = data.resumoMarksJson ? JSON.parse(data.resumoMarksJson) : [];
      } catch (e) {
        remoteMarks = [];
      }
      hasSharedLiveSnapshot = true;
      var remoteMs = Number(data.updatedAtMs || 0);
      if (remoteMs > 0 && remoteMs !== getSharedAppliedMs()) {
        var localState = global.StudyState ? global.StudyState.get() : {};
        var localMarks = loadLocalMarks();
        var mergedState = mergeStates(localState, remoteState, true);
        var mergedMarks = mergeMarks(localMarks, remoteMarks, true);
        applyingRemote = true;
        try {
          if (global.StudyState && typeof global.StudyState.replaceFromCloud === "function") {
            global.StudyState.replaceFromCloud(mergedState);
          }
          saveLocalMarks(mergedMarks);
          setSharedAppliedMs(remoteMs);
        } finally {
          applyingRemote = false;
        }
        lastSyncIso = new Date(remoteMs).toLocaleTimeString("pt-BR");
        syncMessage = "Progresso compartilhado atualizado às " + lastSyncIso + " (verificação automática a cada 10 minutos). Entre como dona para enviar alterações deste aparelho.";
        refreshStudyViewsAfterCloudPull();
      }
      refreshViewIfNeeded();
    }).catch(function () {
      // Leitura publica opcional: falha silenciosa offline ou se ainda nao publicado
    });
  }

  function syncUserOnSignIn(user) {
    detachListeners();
    if (!user || !fbDb) return;
    var docRef = getDocRef(user.uid);
    if (!docRef) return;

    syncStatus = "syncing";
    syncMessage = "Carregando seus dados da nuvem...";
    refreshViewIfNeeded();

    docRef.get().then(function (snap) {
      var localState = global.StudyState ? global.StudyState.get() : {};
      var localMarks = loadLocalMarks();
      var localMs = getLocalUpdatedMs();

      if (!snap || !snap.exists) {
        if (isOwnerUser(user)) {
          var sRef = getSharedDocRef();
          if (sRef) {
            return sRef.get().then(function (sSnap) {
              if (sSnap && sSnap.exists) {
                var sData = sSnap.data() || {};
                try {
                  var sState = sData.stateJson ? JSON.parse(sData.stateJson) : {};
                  var sMarks = sData.resumoMarksJson ? JSON.parse(sData.resumoMarksJson) : [];
                  var mState = mergeStates(localState, sState, Number(sData.updatedAtMs || 0) >= localMs);
                  var mMarks = mergeMarks(localMarks, sMarks, Number(sData.updatedAtMs || 0) >= localMs);
                  applyingRemote = true;
                  try {
                    if (global.StudyState && typeof global.StudyState.replaceFromCloud === "function") {
                      global.StudyState.replaceFromCloud(mState);
                    }
                    saveLocalMarks(mMarks);
                  } finally {
                    applyingRemote = false;
                  }
                } catch (e) {}
              }
              return pushLocalToCloud(true);
            }).catch(function () {
              return pushLocalToCloud(true);
            });
          }
        }
        return pushLocalToCloud(true);
      }

      var data = snap.data() || {};
      var remoteState = {};
      var remoteMarks = [];
      try {
        remoteState = data.stateJson ? JSON.parse(data.stateJson) : {};
      } catch (e) {
        remoteState = {};
      }
      try {
        remoteMarks = data.resumoMarksJson ? JSON.parse(data.resumoMarksJson) : [];
      } catch (e) {
        remoteMarks = [];
      }
      var remoteMs = Number(data.updatedAtMs || 0);
      var remoteIsNewer = remoteMs >= localMs;
      var normalizedRemoteState = mergeStates(remoteState, remoteState, true);
      var normalizedRemoteMarks = mergeMarks(remoteMarks, remoteMarks, true);
      var mergedState = mergeStates(localState, remoteState, remoteIsNewer);
      var mergedMarks = mergeMarks(localMarks, remoteMarks, remoteIsNewer);

      var remoteHash = computePayloadHash(normalizedRemoteState, normalizedRemoteMarks);
      var mergedHash = computePayloadHash(mergedState, mergedMarks);
      lastSyncedHash = remoteHash;

      applyingRemote = true;
      try {
        if (global.StudyState && typeof global.StudyState.replaceFromCloud === "function") {
          global.StudyState.replaceFromCloud(mergedState);
        }
        saveLocalMarks(mergedMarks);
        if (remoteMs > localMs) setLocalUpdatedMs(remoteMs);
      } finally {
        applyingRemote = false;
      }

      hasPendingChanges = mergedHash !== remoteHash;
      syncStatus = "synced";
      lastSyncIso = new Date().toLocaleTimeString("pt-BR");
      syncMessage = (isOwnerUser(user) && isShareEnabled())
        ? "Sincronizado na sua conta e publicado no link público. Sincronização automática a cada 10 minutos."
        : "Progresso sincronizado com a nuvem. Sincronização automática a cada 10 minutos.";
      refreshStudyViewsAfterCloudPull();
      refreshViewIfNeeded();

      if (hasPendingChanges || (isOwnerUser(user) && isShareEnabled() && !hasSharedLiveSnapshot)) {
        return pushLocalToCloud(true);
      }
    }).catch(function (err) {
      syncStatus = "error";
      syncMessage = translateAuthError(err);
      refreshViewIfNeeded();
    }).then(function () {
      if (currentUser && fbDb) {
        startPeriodicSync();
      }
    });
  }

  function ensureFirebaseReady() {
    if (sdkState === "ready" && fbAuth && fbDb) return Promise.resolve(true);
    if (!isSecureWebHost()) {
      sdkState = "offline";
      return Promise.resolve(false);
    }
    if (sdkPromise) return sdkPromise;

    sdkState = "loading";
    var base = "https://www.gstatic.com/firebasejs/" + SDK_VERSION + "/";
    sdkPromise = loadScript(base + "firebase-app-compat.js", SDK_INTEGRITY["firebase-app-compat.js"])
      .then(function () { return loadScript(base + "firebase-auth-compat.js", SDK_INTEGRITY["firebase-auth-compat.js"]); })
      .then(function () { return loadScript(base + "firebase-firestore-compat.js", SDK_INTEGRITY["firebase-firestore-compat.js"]); })
      .then(function () {
        var fb = global.firebase;
        if (!fb) throw new Error("Firebase SDK não inicializado.");
        if (!fb.apps || !fb.apps.length) {
          fbApp = fb.initializeApp(FIREBASE_CONFIG);
        } else {
          fbApp = fb.app();
        }
        fbAuth = fb.auth();
        fbDb = fb.firestore();
        try {
          fbDb.enablePersistence({ synchronizeTabs: true }).catch(function () {});
        } catch (e) {}
        sdkState = "ready";

        fbAuth.getRedirectResult().catch(function () {});
        fbAuth.onAuthStateChanged(function (user) {
          currentUser = user || null;
          if (currentUser) {
            syncUserOnSignIn(currentUser);
          } else {
            detachListeners();
            syncStatus = "local";
            syncMessage = "Todo progresso feito na conta mheloisa3ccr@gmail.com é salvo localmente na hora e sincronizado na nuvem automaticamente a cada 10 minutos de uso (ou imediatamente ao clicar em 'Sincronizar Agora').";
            pullSharedPublicOnce();
            publicRefreshTimer = setInterval(function () {
              if (!currentUser) pullSharedPublicOnce();
            }, SYNC_INTERVAL_MS);
            refreshViewIfNeeded();
          }
        });
        return true;
      })
      .catch(function (err) {
        sdkState = (typeof navigator !== "undefined" && navigator.onLine === false) ? "offline" : "error";
        syncMessage = translateAuthError(err);
        sdkPromise = null;
        refreshViewIfNeeded();
        return false;
      });
    return sdkPromise;
  }

  // Assinar alterações locais em StudyState e grifos dos resumos
  if (global.StudyState && typeof global.StudyState.subscribe === "function") {
    global.StudyState.subscribe(function () {
      schedulePush();
    });
  }
  if (typeof global.addEventListener === "function") {
    global.addEventListener("clinmed:marks-changed", function () {
      schedulePush();
    });
    global.addEventListener("online", function () {
      ensureFirebaseReady().then(function (ok) {
        if (ok && currentUser && hasPendingChanges && (Date.now() - lastPushMs >= SYNC_INTERVAL_MS)) {
          pushLocalToCloud(false);
        }
      });
    });
    global.addEventListener("offline", function () {
      if (currentUser) {
        syncStatus = "offline";
        syncMessage = "Sem internet. Alterações continuam salvas localmente.";
        refreshViewIfNeeded();
      }
    });
  }

  function initCloudSyncOnLoad() {
    ensureTopbarButton();
    updateTopbarBtn();
    ensureFirebaseReady();
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading" && typeof global.addEventListener === "function") {
      global.addEventListener("DOMContentLoaded", function () {
        setTimeout(initCloudSyncOnLoad, 50);
      });
    } else {
      setTimeout(initCloudSyncOnLoad, 0);
    }
  }

  function render(container, _api) {
    activeContainer = container;
    ensureTopbarButton();
    updateTopbarBtn();
    if (sdkState === "idle") ensureFirebaseReady();

    var localState = global.StudyState ? global.StudyState.get() : {};
    var topicsDone = Object.keys(localState.completedTopics || {}).length;
    var tasksDone = Object.keys(localState.completedDailyTasks || {}).length;
    var cardsCount = Object.keys(localState.srsCards || {}).length;
    var marksCount = loadLocalMarks().length;

    var statusLabel = hasSharedLiveSnapshot ? "Espelho Compartilhado Ao Vivo" : "Local no navegador";
    var statusCls = hasSharedLiveSnapshot ? "is-synced" : "";
    if (currentUser) {
      if (syncStatus === "syncing") { statusLabel = "Sincronizando..."; statusCls = "is-syncing"; }
      else if (syncStatus === "offline") { statusLabel = "Offline (cache local ativo)"; statusCls = "is-offline"; }
      else if (syncStatus === "error") { statusLabel = "Atenção"; statusCls = "is-error"; }
      else if (isOwnerUser(currentUser) && isShareEnabled()) { statusLabel = "Ao Vivo no Link Público"; statusCls = "is-synced"; }
      else { statusLabel = "Sincronizado na Nuvem"; statusCls = "is-synced"; }
    }

    var ownerAccount = isOwnerUser(currentUser);
    var shareOn = isShareEnabled();

    var authBoxHtml = currentUser
      ? (
        '<div class="cloud-account-box">' +
        '  <div class="cloud-account-meta">' +
        '    <div>' +
        '      <div class="small-txt muted">Conta conectada</div>' +
        '      <strong style="font-size:1.05rem">' + esc(currentUser.displayName ? (currentUser.displayName + " (" + (currentUser.email || "") + ")") : (currentUser.email || currentUser.uid)) + "</strong>" +
        (lastSyncIso ? '<div class="small-txt muted" style="margin-top:4px">Última sincronização: ' + esc(lastSyncIso) + "</div>" : "") +
        "    </div>" +
        '    <span class="cloud-status-pill ' + statusCls + '">' + esc(statusLabel) + "</span>" +
        "  </div>" +
        '  <div class="cloud-actions-row">' +
        '    <button type="button" class="btn btn-primary btn-sm" id="cloud-sync-now">' + (ownerAccount && shareOn ? "↻ Publicar &amp; Sincronizar Agora" : "↻ Sincronizar Agora") + "</button>" +
        (ownerAccount
          ? '    <button type="button" class="btn btn-ghost btn-sm" id="cloud-toggle-share">' + (shareOn ? "⏸ Pausar link público" : "▶ Ativar publicação no link") + "</button>"
          : "") +
        '    <button type="button" class="btn btn-ghost btn-sm" id="cloud-signout">Sair da Conta</button>' +
        "  </div>" +
        "</div>"
      )
      : (
        '<div class="cloud-auth-grid">' +
        '  <div class="cloud-auth-col">' +
        "    <h4>Entrada Rápida com Google</h4>" +
        '    <p class="small-txt muted">Use sua conta Google no iPhone, Mac e Windows para manter todo o histórico sincronizado.</p>' +
        '    <button type="button" class="btn btn-primary" id="cloud-google-btn">Entrar com Google</button>' +
        "  </div>" +
        '  <div class="cloud-auth-col">' +
        "    <h4>Ou E-mail e Senha</h4>" +
        '    <div class="cloud-form-fields">' +
        '      <label class="field-lbl" for="cloud-email">E-mail</label>' +
        '      <input type="email" class="input" id="cloud-email" placeholder="seuemail@exemplo.com" autocomplete="email" />' +
        '      <label class="field-lbl" for="cloud-password">Senha (mín. 6 caracteres)</label>' +
        '      <input type="password" class="input" id="cloud-password" placeholder="••••••" autocomplete="current-password" />' +
        "    </div>" +
        '    <div class="cloud-actions-row">' +
        '      <button type="button" class="btn btn-primary btn-sm" id="cloud-signin-btn">Entrar com E-mail</button>' +
        '      <button type="button" class="btn btn-ghost btn-sm" id="cloud-signup-btn">Criar Conta</button>' +
        '      <button type="button" class="btn btn-ghost btn-sm" id="cloud-reset-btn">Esqueci a senha</button>' +
        "    </div>" +
        "  </div>" +
        "</div>"
      );

    container.innerHTML =
      '<div class="panel cloud-sync-card" id="cloud-sync-root">' +
      '  <div class="panel-header">' +
      "    <div>" +
      '      <span class="hero-kicker">PROJETO MEDICINA 1–12 · BACKUP AUTOMÁTICO FIREBASE</span>' +
      "      <h2>Sincronização na Nuvem (iPhone · Mac · Windows)</h2>" +
      '      <p class="muted">Todo progresso feito na conta <strong>mheloisa3ccr@gmail.com</strong> é salvo na hora neste aparelho e sincronizado automaticamente na nuvem a cada <strong>10 minutos de uso</strong>' + (hasPendingChanges && currentUser ? " (há alterações pendentes para o próximo envio)." : ".") + "</p>" +
      "    </div>" +
      '    <span class="cloud-status-pill ' + statusCls + '">' + esc(statusLabel) + "</span>" +
      "  </div>" +
      '  <div class="callout callout-practice" id="cloud-feedback">' + esc(syncMessage) + "</div>" +
      authBoxHtml +
      '  <div class="cloud-metrics-row">' +
      '    <div class="mini-card"><strong>' + topicsDone + '</strong><span class="small-txt muted">Tópicos concluídos</span></div>' +
      '    <div class="mini-card"><strong>' + tasksDone + '</strong><span class="small-txt muted">Checklists diários</span></div>' +
      '    <div class="mini-card"><strong>' + cardsCount + '</strong><span class="small-txt muted">Flashcards SRS</span></div>' +
      '    <div class="mini-card"><strong>' + marksCount + '</strong><span class="small-txt muted">Grifos nos resumos</span></div>' +
      "  </div>" +
      "</div>";

    bindEvents(container);
  }

  function setFeedback(container, msg, isErr) {
    var fb = container.querySelector("#cloud-feedback");
    if (fb) {
      fb.textContent = msg;
      fb.className = "callout " + (isErr ? "callout-warn" : "callout-practice");
    }
    syncMessage = msg;
  }

  function bindEvents(container) {
    var googleBtn = container.querySelector("#cloud-google-btn");
    if (googleBtn) {
      googleBtn.addEventListener("click", function () {
        setFeedback(container, "Abrindo autenticação Google...", false);
        var startPopup = function () {
          var provider = new global.firebase.auth.GoogleAuthProvider();
          fbAuth.signInWithPopup(provider).catch(function (err) {
            var code = err && err.code ? String(err.code) : "";
            if (code === "auth/popup-blocked" || code === "auth/operation-not-supported-in-this-browser") {
              return fbAuth.signInWithRedirect(provider);
            }
            setFeedback(container, translateAuthError(err), true);
          });
        };
        if (fbAuth && global.firebase && global.firebase.auth) {
          startPopup();
          return;
        }
        ensureFirebaseReady().then(function (ok) {
          if (!ok || !fbAuth) {
            setFeedback(container, "Conecte-se à internet em https:// ou localhost para fazer login.", true);
            return;
          }
          startPopup();
        });
      });
    }

    var signinBtn = container.querySelector("#cloud-signin-btn");
    var signupBtn = container.querySelector("#cloud-signup-btn");
    var resetBtn = container.querySelector("#cloud-reset-btn");

    function getEmailPass() {
      var eEl = container.querySelector("#cloud-email");
      var pEl = container.querySelector("#cloud-password");
      return {
        email: eEl ? String(eEl.value || "").trim() : "",
        pass: pEl ? String(pEl.value || "") : ""
      };
    }

    if (signinBtn) {
      signinBtn.addEventListener("click", function () {
        var creds = getEmailPass();
        if (!creds.email || !creds.pass) {
          setFeedback(container, "Preencha e-mail e senha para entrar.", true);
          return;
        }
        ensureFirebaseReady().then(function (ok) {
          if (!ok || !fbAuth) {
            setFeedback(container, "Serviço Firebase indisponível offline.", true);
            return;
          }
          fbAuth.signInWithEmailAndPassword(creds.email, creds.pass).catch(function (err) {
            setFeedback(container, translateAuthError(err), true);
          });
        });
      });
    }

    if (signupBtn) {
      signupBtn.addEventListener("click", function () {
        var creds = getEmailPass();
        if (!creds.email || creds.pass.length < 6) {
          setFeedback(container, "Informe um e-mail válido e uma senha com pelo menos 6 caracteres.", true);
          return;
        }
        ensureFirebaseReady().then(function (ok) {
          if (!ok || !fbAuth) {
            setFeedback(container, "Serviço Firebase indisponível offline.", true);
            return;
          }
          fbAuth.createUserWithEmailAndPassword(creds.email, creds.pass).catch(function (err) {
            setFeedback(container, translateAuthError(err), true);
          });
        });
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        var creds = getEmailPass();
        if (!creds.email) {
          setFeedback(container, "Digite seu e-mail acima para enviar o link de redefinição de senha.", true);
          return;
        }
        ensureFirebaseReady().then(function (ok) {
          if (!ok || !fbAuth) {
            setFeedback(container, "Serviço Firebase indisponível offline.", true);
            return;
          }
          fbAuth.sendPasswordResetEmail(creds.email).then(function () {
            setFeedback(container, "Link de redefinição enviado para " + creds.email + ".", false);
          }).catch(function (err) {
            setFeedback(container, translateAuthError(err), true);
          });
        });
      });
    }

    var syncNowBtn = container.querySelector("#cloud-sync-now");
    if (syncNowBtn) {
      syncNowBtn.addEventListener("click", function () {
        pushLocalToCloud(true);
      });
    }

    var shareToggleBtn = container.querySelector("#cloud-toggle-share");
    if (shareToggleBtn) {
      shareToggleBtn.addEventListener("click", function () {
        var nextVal = !isShareEnabled();
        setShareEnabled(nextVal);
        if (nextVal) {
          pushLocalToCloud(true);
        } else {
          syncMessage = "Publicação automática no link público pausada neste aparelho (sincronização privada continua ativa a cada 10 minutos).";
          refreshViewIfNeeded();
        }
      });
    }

    var signoutBtn = container.querySelector("#cloud-signout");
    if (signoutBtn) {
      signoutBtn.addEventListener("click", function () {
        if (!fbAuth) return;
        fbAuth.signOut().catch(function (err) {
          setFeedback(container, translateAuthError(err), true);
        });
      });
    }
  }

  global.StudyCloudSync = {
    mergeStates: mergeStates,
    SYNC_INTERVAL_MS: SYNC_INTERVAL_MS,
    getSyncState: function () {
      return {
        intervalMs: SYNC_INTERVAL_MS,
        hasPendingChanges: hasPendingChanges,
        syncStatus: syncStatus,
        lastPushMs: lastPushMs
      };
    }
  };

  R.registerTabPlugin({
    id: "cloud_sync",
    label: "Sincronização na Nuvem",
    primary: false,
    render: render
  });
})(window);
