/**
 * sw.js — Service Worker Offline v2 (Compatível com Safari iOS 11.3+ e macOS)
 * Pré-carrega shell + módulos essenciais, inclui fallback offline de navegação e Cache-First.
 */
"use strict";

var CACHE_NAME = "clinmed-roadmap-v65";
var CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/css/app.css",
  "./assets/js/core/registry.js",
  "./assets/js/core/state.js",
  "./assets/js/core/formatters.js",
  "./assets/js/core/quiz_engine.js",
  "./assets/js/core/engine.js",
  "./data/manifest.js",
  "./assets/js/core/boot.js",
  "./data/modules/nefrologia.js",
  "./data/modules/endocrinologia.js",
  "./data/modules/cardiologia.js",
  "./data/modules/pneumologia.js",
  "./data/modules/cronograma_semanal_diario.js",
  "./data/modules/curso_ecg_fisiologia_cardiologia.js",
  "./data/modules/extracted_guidelines_overlay.js",
  "./data/modules/figuras_integradas_resumos.js",
  "./data/modules/estudo_visual_enrichment.js",
  "./data/modules/resumos_didaticos_cardiologia.js",
  "./data/modules/resumos_didaticos_pneumologia.js",
  "./data/modules/resumos_didaticos_endocrinologia.js",
  "./data/modules/resumos_didaticos_nefrologia.js",
  "./data/modules/flashcards_diarios_expansao.js",
  "./data/modules/flashcards_estudo_rapido.js",
  "./data/modules/jornada_medicina_1_12.js",
  "./data/modules/observatorio_residencia_2020_2026.js",
  "./data/modules/editais_municipais_filantropia_2020_2026.js",
  "./data/modules/ies_privadas_expansao_nacional_2020_2026.js",
  "./data/modules/perfis_dossies_instituicoes_2020_2026.js",
  "./data/modules/perfis_especialidades_anuais_2020_2026.js",
  "./data/modules/ofertas_geograficas_especialidades.js",
  "./data/modules/instituicoes_publicas_nacionais_2020_2026.js",
  "./data/modules/mapa_brasil_editais_residencia.js",
  "./data/modules/varredura_estados_editais_anulacoes_2020_2026.js",
  "./data/modules/editais_residencia_live_updates.js",
  "./data/modules/banco_vagas_editais_2027.js",
  "./data/modules/links_oficiais_radar_editais.js",
  "./data/modules/conteudo_extraido_editais_wayback.js",
  "./data/modules/fases_criterios_evolucao_2020_2026.js",
  "./data/modules/roteiro_objetivos_semanais.js",
  "./data/modules/changelog_atualizacoes_semanais.js",
  "./data/modules/quizzes_bloco1_cardio_pneumo.js",
  "./data/modules/quizzes_bloco2_endo_nefro.js",
  "./data/modules/quizzes_expansao_2020_2026.js",
  "./data/modules/quizzes_expansao_2020_2026_v3.js",
  "./data/modules/quizzes_expansao_2020_2026_v4.js",
  "./data/modules/referencias_bases_atualizadas.js",
  "./data/simulados/bancas_residencia_expansao.js",
  "./data/simulados/bancas_residencia_2020_2026_v2.js",
  "./data/simulados/bancas_residencia_2020_2026_v3.js",
  "./data/simulados/bancas_residencia_2020_2026_v4.js",
  "./data/simulados/residencia_2020_plus.js",
  "./data/simulados/revalida_extracted_module.js",
  "./assets/js/plugins/clinical_calculators_plugin.js",
  "./assets/js/plugins/cloud_sync_plugin.js",
  "./assets/js/plugins/export_hub_plugin.js",
  "./assets/js/plugins/observatorio_residencia_plugin.js",
  "./assets/js/plugins/atualizacoes_plugin.js",
  "./assets/js/plugins/resumos_diarios_plugin.js",
  "./assets/js/plugins/painel_semanal_plugin.js",
  "./assets/js/plugins/treino_rapido_plugin.js",
  "./assets/icons/apple-touch-icon-180.png",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/favicon-32.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(CORE_ASSETS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (k) {
          if (k !== CACHE_NAME) return caches.delete(k);
          return Promise.resolve();
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (!req || req.method !== "GET") return;
  var url;
  try {
    url = new URL(req.url);
  } catch (_e) {
    return;
  }
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok && res.type === "basic") {
          var navCopy = res.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(req, navCopy);
          });
        }
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) {
          return hit || caches.match("./index.html");
        });
      })
    );
    return;
  }

  var isStaticMedia =
    url.pathname.indexOf("/assets/images/") !== -1 ||
    url.pathname.indexOf("/assets/icons/") !== -1;

  if (isStaticMedia) {
    event.respondWith(
      caches.match(req).then(function (cached) {
        var networkFetch = fetch(req).then(function (res) {
          if (res && res.ok && res.type === "basic") {
            var copy = res.clone();
            caches.open(CACHE_NAME).then(function (cache) {
              cache.put(req, copy);
            });
          }
          return res;
        }).catch(function () {
          return cached;
        });
        return cached || networkFetch;
      })
    );
    return;
  }

  // HTML / CSS / JS / Manifest: Network-First para refletir atualizações imediatamente, com fallback offline
  event.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok && res.type === "basic") {
        var copy = res.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(req, copy);
        });
      }
      return res;
    }).catch(function () {
      return caches.match(req);
    })
  );
});
