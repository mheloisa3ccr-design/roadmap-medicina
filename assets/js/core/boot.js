/**
 * boot.js — Bootstrap externo de scripts e Service Worker (ES2017 estrito, compatível com CSP sem script inline)
 */
(function (global) {
  "use strict";

  function loadRegisteredScripts() {
    var files = global.ROADMAP_MANIFEST || [];
    if (!files.length) {
      if (global.StudyEngine && typeof global.StudyEngine.boot === "function") {
        global.StudyEngine.boot();
      }
      return;
    }

    var settled = 0;
    function onSettled() {
      settled += 1;
      if (settled >= files.length && global.StudyEngine && typeof global.StudyEngine.boot === "function") {
        global.StudyEngine.boot();
      }
    }

    for (var i = 0; i < files.length; i++) {
      (function (src) {
        var s = document.createElement("script");
        s.src = src;
        s.async = false; // Baixa em paralelo, executa estritamente em ordem do manifesto
        s.onload = onSettled;
        s.onerror = function () {
          if (global.console && typeof global.console.warn === "function") {
            global.console.warn("Optional module failed to load:", src);
          }
          onSettled();
        };
        document.body.appendChild(s);
      })(files[i]);
    }
  }

  function registerOfflineServiceWorker() {
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
    var host = global.location ? global.location.hostname : "";
    var proto = global.location ? global.location.protocol : "";
    var secureContext = proto === "https:" || host === "localhost" || host === "127.0.0.1";
    if (!secureContext) return;
    global.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").catch(function (_e) {});
    });
  }

  loadRegisteredScripts();
  registerOfflineServiceWorker();
})(window);
