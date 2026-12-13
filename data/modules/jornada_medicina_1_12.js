/**
 * jornada_medicina_1_12.js — Módulo declarativo OCP do Projeto Medicina 1–12
 * Descreve a trilha longitudinal de 12 períodos até a Residência Médica,
 * posicionando o bloco atual de férias como preparação antecipada para o 5º período.
 * Compatível estritamente com ES2017 (Safari iOS 12+ / macOS WebKit).
 */
(function (global) {
  "use strict";

  var R = global.StudyRoadmap;
  if (!R || typeof R.registerJourney !== "function") return;

  R.registerJourney({
    id: "medicina_1_12",
    title: "Projeto Medicina 1–12",
    subtitle: "Trilha contínua de preparação para a Residência Médica",
    totalPeriods: 12,
    activePeriod: 5,
    currentStatusLabel: "Em férias · Preparação antecipada para o 5º período",
    startDateLabel: "Início do 5º período: final de janeiro ou fevereiro (data ainda a definir)",
    activeBlockSummary:
      "Estas 4 semanas revisam e antecipam os conteúdos do 5º período (Clínica Médica) para você iniciar as aulas já com domínio estruturado e focar na faculdade em aprofundar e tirar dúvidas.",
    currentTargetPct: 85,
    finalReviewTargetPct: 90,
    cycles: [
      {
        id: "basico",
        label: "Ciclo Básico",
        range: "1º ao 4º período",
        start: 1,
        end: 4,
        status: "done",
        note: "Concluído"
      },
      {
        id: "clinico",
        label: "Ciclo Clínico",
        range: "5º ao 8º período",
        start: 5,
        end: 8,
        status: "current",
        note: "Preparando para o 5º"
      },
      {
        id: "internato",
        label: "Internato",
        range: "9º ao 12º período",
        start: 9,
        end: 12,
        status: "upcoming",
        note: "Prática + Residência"
      }
    ],
    routinePhases: [
      {
        id: "pre_periodo",
        badge: "Etapa Atual · 4 semanas",
        title: "Antes das aulas (Férias / Pré-período)",
        desc: "Projetos preparatórios como este para construir noção sólida antes do semestre começar e usar as aulas para tirar dúvidas (meta atual ≥ 85%)."
      },
      {
        id: "durante_aulas",
        badge: "Durante o semestre",
        title: "Acompanhamento das aulas na universidade",
        desc: "Novos módulos acoplados (arquitetura OCP) acompanhando os blocos, ambulatórios, tutorias e atualizações de cada período do 5º ao 12º."
      },
      {
        id: "revisao_final",
        badge: "Meta 90% · 4 semanas",
        title: "Revisão final das 4 grandes áreas",
        desc: "Ciclo de consolidação de 4 semanas integrando as 4 grandes áreas com foco em atingir 90% de acertos rumo à Residência Médica."
      }
    ]
  });
})(window);
