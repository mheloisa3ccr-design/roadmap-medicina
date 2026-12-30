/**
 * fases_criterios_evolucao_2020_2026.js — Critérios Topificados de 2ª e 3ª Fases & Evolução (2020–2026)
 *
 * Módulo OCP para o Observatório Residência BR cobrindo todos os 78 processos seletivos:
 *  - Regras oficiais da Resolução CNRM nº 17/2022 (formatos de 1, 2 e 3 fases e tetos de peso)
 *  - Critérios topificados de 2ª fase (OSCE/Prática, Análise Curricular, Inspeção de Saúde, Prático-Oral)
 *  - Critérios topificados de 3ª fase (Análise/Arguição Curricular, TAF/Validação Documental, Títulos AMB)
 *  - Evolução anual documentada de 2020 a 2026 (7 pontos anuais) para cada processo
 *
 * Transparência metodológica: pesos e marcos seguem a Resolução CNRM nº 17/2022 e editais públicos
 * (FUVEST, VUNESP, COMVEST, AREMG, IAUPE/UPENET, FundMed, FCC, EBSERH/INEP, EsFCEx/CIAAR/CSM, AMB).
 * Onde o barema interno varia anualmente por programa ou hospital aderente, indica-se explicitamente
 * "Conforme barema anual".
 *
 * Estritamente compatível com ES2017 (Safari iOS 12+ / macOS WebKit).
 */
(function (global) {
  "use strict";

  var R = global.StudyRoadmap;
  if (!R || typeof R.registerResidencyObservatory !== "function") return;

  function makeYr(year, f1, f2, f3, changeTag, highlight) {
    return {
      year: String(year),
      f1: Number(f1),
      f2: Number(f2),
      f3: Number(f3),
      changeTag: changeTag,
      highlight: highlight
    };
  }

  function makeStdCurricularCriteria(opts) {
    var o = opts || {};
    return [
      {
        topic: "Histórico Escolar & Desempenho Acadêmico (IRA)",
        weightRef: o.iraWeight || "Conforme barema anual (alta relevância)",
        howScored: o.iraHow || "Avalia média global do curso, ausência de reprovações e menções honrosas; costuma premiar o quartil superior da turma em formato progressivo.",
        pitfall: o.iraPitfall || "Histórico parcial sem assinatura/QR Code institucional ou ausência de legenda oficial da escala de notas (0–10 vs 0–100) pode zerar o item."
      },
      {
        topic: "Produção Científica & Artigos Indexados",
        weightRef: o.artWeight || "Conforme barema anual (maior peso unitário)",
        howScored: o.artHow || "Artigos completos publicados em periódicos indexados (PubMed/MEDLINE, SciELO, LILACS) pontuam muito acima de resumos em anais ou relatos simples.",
        pitfall: o.artPitfall || "Carta de aceite sem DOI/comprovação final ou revista predatória não indexada costuma ser glosada na revisão documental."
      },
      {
        topic: "Iniciação Científica (IC) & Monitoria Oficial",
        weightRef: o.icWeight || "Conforme barema anual",
        howScored: o.icHow || "Exige vínculo institucional formal (bolsa PIBIC/FAPESP/CNPq ou voluntária cadastrada na Pró-Reitoria) e cumprimento da carga horária mínima semestral/anual.",
        pitfall: o.icPitfall || "Declaração assinada apenas pelo professor orientador, sem carimbo/protocolo da coordenação ou Pró-Reitoria, geralmente é indeferida."
      },
      {
        topic: "Extensão, Ligas Acadêmicas & PET-Saúde",
        weightRef: o.extWeight || "Conforme barema anual",
        howScored: o.extHow || "Projetos de extensão registrados, ligas oficiais com estatuto/tempo mínimo e programas governamentais (PET-Saúde, Ver-SUS) pontuam com teto por categoria.",
        pitfall: o.extPitfall || "Certificados de ligas sem registro formal na instituição ou sem carga horária total especificada costumam receber nota zero."
      },
      {
        topic: "Estágios Extracurriculares & Cursos de Suporte (ACLS/ATLS/PALS)",
        weightRef: o.estWeight || "Conforme barema anual",
        howScored: o.estHow || "Estágios eletivos em serviços reconhecidos (urgência, UTI, atenção terciária) e certificações internacionais válidas somam pontos complementares.",
        pitfall: o.estPitfall || "Certificados vencidos (ex.: ACLS/ATLS >2–4 anos), estágios obrigatórios do internato ou sem discriminação de horas não são aceitos."
      },
      {
        topic: "Proficiência em Língua Estrangeira & Rigor Documental",
        weightRef: o.langWeight || "Conforme barema anual",
        howScored: o.langHow || "Exames oficiais de inglês (TOEFL, IELTS, Cambridge B2/C1/C2) ganham espaço crescente nos baremas 2022–2026, somados ao envio digital único por categoria.",
        pitfall: o.langPitfall || "Comprovantes fora do formato PDF/limite de MB, sem autenticação exigida em edital ou enviados apenas no recurso são vedados."
      }
    ];
  }

  function makeStdCurricularEvo6(overrides) {
    var ov = overrides || {};
    return [
      makeYr(2020, 90, 10, 0, ov.t2020 || "Digitalização", ov.h2020 || "Início do envio 100% digital de currículos na pandemia; manutenção da proporção clássica 90% teórica / 10% currículo."),
      makeYr(2021, 90, 10, 0, ov.t2021 || "Adaptação", ov.h2021 || "Consolidação de uploads por categoria em PDF e suspensão de entrevistas presenciais em diversos certames."),
      makeYr(2022, 90, 10, 0, ov.t2022 || "CNRM 17/2022", ov.h2022 || "Publicação da Resolução CNRM nº 17/2022 oficializando o teto de 10% para análise curricular em processos de 2 fases."),
      makeYr(2023, 90, 10, 0, ov.t2023 || "Rigor Antifraude", ov.h2023 || "Ampliação da exigência de validação por QR Code, assinaturas eletrônicas ICP-Brasil ou carimbo institucional oficial."),
      makeYr(2024, 90, 10, 0, ov.t2024 || "Padronização", ov.h2024 || "Proibição consolidada de anexar documentos faltantes durante a fase recursal; maior peso para histórico e artigos indexados."),
      makeYr(2025, 90, 10, 0, ov.t2025 || "Estabilidade", ov.h2025 || "Regras estáveis de barema (90/10) com pontuação mais objetiva para inglês (B2/C1) e cursos práticos com validade vigente."),
      makeYr(2026, 90, 10, 0, ov.t2026 || "Refino Digital", ov.h2026 || "Consolidação de checklists pré-envio e tetos claros por item para reduzir contenciosos judiciais e recursos subjetivos.")
    ];
  }

  function makeSinglePhaseEvo6(note2026) {
    return [
      makeYr(2020, 100, 0, 0, "Pandemia", "Classificação 100% baseada na prova teórica objetiva com protocolos sanitários presenciais."),
      makeYr(2021, 100, 0, 0, "Fase Única", "Manutenção da etapa única objetiva (100%), com bônus legal de 10% PRMGFC/PROVAB quando aplicável."),
      makeYr(2022, 100, 0, 0, "CNRM 17/2022", "Resolução CNRM nº 17/2022 valida integralmente o formato de fase única cognitiva (peso 100%)."),
      makeYr(2023, 100, 0, 0, "Estabilidade", "Sem cobrança de currículo ou OSCE; critérios de desempate baseados em idade e notas nas grandes áreas."),
      makeYr(2024, 100, 0, 0, "Refino Matriz", "Maior cobrança de casos situacionais, diretrizes do MS e protocolos atualizados na prova objetiva."),
      makeYr(2025, 100, 0, 0, "Desempate", "Definição rígida de critérios objetivos de desempate e janela única para escolha institucional/alocação."),
      makeYr(2026, 100, 0, 0, "Ciclo Atual", note2026 || "Mantida fase única teórica (100%) + comprovação documental/RQE apenas no ato da matrícula.")
    ];
  }

  function buildGeneric2PhaseEntry(id, label, formatDesc, sources, extraOpts) {
    var o = extraOpts || {};
    return {
      processId: id,
      phasesCount: 2,
      phasesLabel: "2 Fases (Teórica 90% + Currículo 10%)",
      weightsCurrent: { f1: 90, f2: 10, f3: 0 },
      cutoffRule: o.cutoffRule || "Classificação pela 1ª fase objetiva (nota mínima/corte conforme edital anual) com análise curricular para habilitados.",
      cnrmFrame: "Modelo CNRM 17/2022 — 2 Fases com Análise Curricular (90% Teórica / 10% Currículo)",
      phase2: {
        title: o.p2Title || ("2ª Fase — " + label),
        weightLabel: "10% da nota final",
        format: formatDesc,
        criteria: makeStdCurricularCriteria(o.criteriaOpts || {})
      },
      phase3: null,
      evolution6Years: makeStdCurricularEvo6(o.evoOverrides || {}),
      singlePhaseNote: null,
      sources: sources || "Editais COREME e Resolução CNRM nº 17/2022"
    };
  }

  function buildSinglePhaseEntry(id, label, note, sources, customEvo) {
    return {
      processId: id,
      phasesCount: 1,
      phasesLabel: "Fase Única (100% Prova Objetiva)",
      weightsCurrent: { f1: 100, f2: 0, f3: 0 },
      cutoffRule: "Não há 2ª ou 3ª fase eliminatória/classificatória (etapa documental/RQE ocorre apenas na matrícula).",
      cnrmFrame: "Modelo CNRM 17/2022 — Fase Única Cognitiva (100% Teórica)",
      phase2: null,
      phase3: null,
      evolution6Years: customEvo || makeSinglePhaseEvo6(note),
      singlePhaseNote: note || ("O processo " + label + " adota classificação integralmente baseada na prova objetiva (100%), com eventual bonificação legal de 10% (PRMGFC/PROVAB) quando prevista em edital."),
      sources: sources || "Edital vigente e Resolução CNRM nº 17/2022"
    };
  }

  var byProcessId = {
    /* ==================== PROCESSOS DE 3 FASES (DETALHADOS) ==================== */
    unifesp: {
      processId: "unifesp",
      phasesCount: 3,
      phasesLabel: "3 Fases (Teórica 50% + Prática 40% + Currículo 10%)",
      weightsCurrent: { f1: 50, f2: 40, f3: 10 },
      cutoffRule: "Convocação escalonada por vaga (geralmente 3× a 5× o número de vagas conforme especialidade) para a 2ª fase prática e 3ª fase curricular.",
      cnrmFrame: "Modelo CNRM 17/2022 — 3 Fases Completas (50% Teórica / 40% Prática / 10% Currículo)",
      phase2: {
        title: "2ª Fase — Prova Prática / Habilidades & Estações Multimídia (OSCE)",
        weightLabel: "40% da nota final",
        format: "Estações práticas estruturadas nas 5 grandes áreas (CM, CG, Ped, GO, Preventiva) combinadas, conforme edital, a avaliação informatizada/multimídia.",
        criteria: [
          {
            topic: "Estações com Paciente Padronizado (Atores)",
            weightRef: "Checklist estruturado por estação",
            howScored: "Anamnese dirigida, exame físico focado, raciocínio sindrômico, comunicação clara (incluindo más notícias) e plano terapêutico seguro.",
            pitfall: "Esquecer higiene das mãos, identificação do paciente ou confirmação de alergias/sinais vitais gera perda imediata de itens obrigatórios no checklist."
          },
          {
            topic: "Habilidades Técnicas & Urgência/Emergência",
            weightRef: "Checklist técnico objetivo",
            howScored: "Execução sequencial em manequins/simuladores (PCR/ACLS, acesso venoso, via aérea, sutura, parto, estabilização do trauma).",
            pitfall: "Chegar ao diagnóstico correto sem verbalizar a conduta imediata de suporte (ABCDE, monitorização, oxigênio) não garante pontuação plena."
          },
          {
            topic: "Interpretação de Exames & Estações Informatizadas",
            weightRef: "Pontuação direta por acerto técnico",
            howScored: "Leitura ágil de ECG, radiografia de tórax, TC de crânio/tórax, partograma, curvas de crescimento e lâminas/vídeos clínicos.",
            pitfall: "Tempo estrito por estação; travar em um único achado deixa questões sequenciais em branco sem retorno após o sinal sonoro."
          },
          {
            topic: "Prevenção, SUS & Segurança do Paciente",
            weightRef: "Critérios transversais de qualidade",
            howScored: "Notificação compulsória, rastreamentos populacionais, consentimento informado e adesão aos protocolos do Ministério da Saúde.",
            pitfall: "Prescrever condutas de exceção terciária ou exames invasivos desnecessários quando a estação pede conduta custo-efetiva na APS/UPA."
          }
        ]
      },
      phase3: {
        title: "3ª Fase — Análise Curricular Documentada (EPM/UNIFESP)",
        weightLabel: "10% da nota final",
        format: "Envio eletrônico estruturado por categorias com pontuação limitada a teto por item (sem arguição presencial obrigatória na maioria dos AD).",
        criteria: makeStdCurricularCriteria({
          iraWeight: "Fatia central do barema EPM",
          artWeight: "Alto peso unitário (PubMed/SciELO/LILACS)",
          langWeight: "Pontuação objetiva B2/C1/C2"
        })
      },
      evolution6Years: [
        makeYr(2020, 50, 40, 10, "Pandemia", "Protocolo sanitário adaptado na prova prática e reforço do envio digital dos comprovantes curriculares."),
        makeYr(2021, 90, 0, 10, "Suspensão OSCE", "Em função da pandemia, parte dos programas suprimiu a prática presencial, redistribuindo o peso para teórica + currículo."),
        makeYr(2022, 50, 40, 10, "Retorno + CNRM 17", "Retomada gradual das estações práticas/informatizadas alinhada à Resolução CNRM nº 17/2022."),
        makeYr(2023, 50, 40, 10, "Multimídia", "Consolidação das estações informatizadas com vídeos, exames seriados e checklists mais objetivos."),
        makeYr(2024, 50, 40, 10, "Rigor Documental", "Upload PDF segmentado por categoria sem possibilidade de inclusão tardia em recurso curricular."),
        makeYr(2025, 50, 40, 10, "Banca VUNESP", "Entrada da Fundação VUNESP na operacionalização de etapas; manutenção do peso 50/40/10 nos programas de 3 fases."),
        makeYr(2026, 50, 40, 10, "Consolidado 3F", "Checklists detalhados de segurança assistencial e barema digital rigoroso para os ciclos 2026/2027.")
      ],
      singlePhaseNote: null,
      sources: "COREME-EPM/UNIFESP, Fundação VUNESP e Resolução CNRM nº 17/2022"
    },

    usp_rp: {
      processId: "usp_rp",
      phasesCount: 3,
      phasesLabel: "3 Fases (Teórica 50% + Prática OSCE 40% + Currículo 10%)",
      weightsCurrent: { f1: 50, f2: 40, f3: 10 },
      cutoffRule: "Avançam para o OSCE presencial os candidatos dentro do múltiplo de corte por especialidade definido no edital FMRP/HCFMRP-USP.",
      cnrmFrame: "Modelo CNRM 17/2022 — 3 Fases Completas (50% Teórica / 40% Prática / 10% Currículo)",
      phase2: {
        title: "2ª Fase — Prova Prática Presencial (OSCE FMRP-USP)",
        weightLabel: "40% da nota final",
        format: "Estações cronometradas nas 5 grandes áreas (CM, CG, Ped, GO, Medicina Social/Preventiva), com atores padronizados e tarefas práticas reais.",
        criteria: [
          {
            topic: "Anamnese, Raciocínio Clínico & Exame Físico",
            weightRef: "Núcleo avaliativo das 5 estações",
            howScored: "Coleta estruturada de dados clínicos, solicitação dirigida de exame físico relevante e formulação de hipóteses diagnósticas priorizadas.",
            pitfall: "Realizar anamnese desorganizada em 'metralhadora' ou esquecer perguntas de alarme (red flags) que destravam a liberação dos achados pelo ator."
          },
          {
            topic: "Conduta Terapêutica & Prescrição Verbalizada",
            weightRef: "Pontuação crítica por item",
            howScored: "Indicação de fármaco, via, dose/critério de escalonamento, critérios de internação e orientações de retorno ao paciente.",
            pitfall: "Dar diagnóstico certo mas omitir medidas iniciais de estabilização, encaminhamento ou aconselhamento de adesão terapêutica."
          },
          {
            topic: "Comunicação Médica & Humanização",
            weightRef: "Checklist específico de comunicação",
            howScored: "Linguagem acessível sem jargões, escuta ativa, empatia em situações delicadas (ex.: violência, luto, gestação de risco) e checagem de entendimento.",
            pitfall: "Olhar apenas para o avaliador ou prontuário, ignorando dúvidas explícitas do paciente padronizado."
          },
          {
            topic: "Medicina Social, Vigilância & Rastreamento",
            weightRef: "1 estação dedicada (alta tradição USP-RP)",
            howScored: "Abordagem familiar/comunitária, notificação epidemiológica, vacinação, saúde do trabalhador e rastreamento na atenção básica.",
            pitfall: "Tratar a estação de Preventiva como ambulatório especializado sem acionar rede SUS, CAPS, vigilância ou visita domiciliar."
          }
        ]
      },
      phase3: {
        title: "3ª Fase — Análise Curricular & Arguição (HCFMRP-USP)",
        weightLabel: "10% da nota final",
        format: "Pontuação objetiva do currículo enviado em plataforma oficial + verificação documental e coerência com o histórico acadêmico.",
        criteria: makeStdCurricularCriteria({
          iraWeight: "Histórico escolar com peso relevante",
          artWeight: "Forte valorização de pesquisa (FMRP)",
          icWeight: "IC formal/FAPESP/CNPq bem pontuada"
        })
      },
      evolution6Years: [
        makeYr(2020, 50, 40, 10, "Adaptação", "Manutenção da estrutura OSCE presencial com rigoroso distanciamento e equipamentos individuais."),
        makeYr(2021, 90, 0, 10, "Sem OSCE", "Suspensão excepcional da etapa prática presencial no auge pandêmico em diversos programas."),
        makeYr(2022, 50, 40, 10, "Retorno OSCE", "Volta plena das estações presenciais em Ribeirão Preto após a Resolução CNRM nº 17/2022."),
        makeYr(2023, 50, 40, 10, "Checklists", "Padronização mais fina dos checklists e maior peso para comunicação clínica e segurança do paciente."),
        makeYr(2024, 50, 40, 10, "Digitalização", "Sistema digital aprimorado para submissão curricular com bloqueio automático de formatos inválidos."),
        makeYr(2025, 50, 40, 10, "Estabilidade", "Consolidada a tríade 50% teórica / 40% OSCE / 10% currículo como referência nacional em avaliação prática."),
        makeYr(2026, 50, 40, 10, "Ciclo Atual", "Aprofundamento de cenários integrados APS–urgência e rigor documental absoluto na 3ª etapa.")
      ],
      singlePhaseNote: null,
      sources: "COREME / HCFMRP-USP e Resolução CNRM nº 17/2022"
    },

    albert_einstein: {
      processId: "albert_einstein",
      phasesCount: 3,
      phasesLabel: "3 Fases (Teórica 50% + Prática OSCE 40% + Entrevista/Currículo 10%)",
      weightsCurrent: { f1: 50, f2: 40, f3: 10 },
      cutoffRule: "Chamada por especialidade após prova teórica (VUNESP) para estações práticas no Centro de Simulação Realística + entrevista/currículo.",
      cnrmFrame: "Modelo CNRM 17/2022 — 3 Fases Completas (50% Teórica / 40% Prática / 10% Currículo e Arguição)",
      phase2: {
        title: "2ª Fase — Prova Prática Estruturada (Centro de Simulação Realística)",
        weightLabel: "40% da nota final",
        format: "Estações de alta fidelidade clínica com manequins inteligentes, atores treinados, procedimentos e interpretação de evidências científicas.",
        criteria: [
          {
            topic: "Segurança do Paciente & Protocolos Institucionais",
            weightRef: "Critério transversal eliminatório de pontos",
            howScored: "Metas internacionais de segurança (identificação, comunicação SBAR, higiene das mãos, prevenção de erro medicamentoso e checklist cirúrgico).",
            pitfall: "Omitir dupla checagem de medicação de alta vigilância ou alergias custa pontos pesados mesmo com diagnóstico exato."
          },
          {
            topic: "Raciocínio Diagnóstico & Decisão sob Pressão",
            weightRef: "Estações de alta complexidade",
            howScored: "Condução de choque, sepse, dor torácica, AVC, via aérea difícil e urgências pediátricas/obstétricas com monitor multiparamétrico.",
            pitfall: "Pedir bateria aleatória de exames caros sem priorizar conduta imediata que salva vida no primeiro minuto."
          },
          {
            topic: "Comunicação Empática & Trabalho em Equipe",
            weightRef: "Avaliado por ator + examinador",
            howScored: "Postura colaborativa com enfermagem/equipe multiprofissional, passagem de plantão estruturada e comunicação de eventos adversos.",
            pitfall: "Tom autoritário ou defensivo diante de questionamentos de familiares simulados derruba drasticamente a nota comportamental."
          },
          {
            topic: "Medicina Baseada em Evidências (MBE)",
            weightRef: "Estação diferenciada Einstein",
            howScored: "Análise rápida de resumo científico, NNT, intervalo de confiança ou aplicabilidade de diretriz ao caso simulado.",
            pitfall: "Decorar números sem saber explicar se o resultado tem relevância clínica real para o paciente da estação."
          }
        ]
      },
      phase3: {
        title: "3ª Fase — Entrevista Estruturada & Análise Curricular",
        weightLabel: "10% da nota final",
        format: "Combinação de barema curricular objetivo (pesquisa, idiomas, desempenho, extensão) com entrevista presencial/estruturada de aderência institucional.",
        criteria: makeStdCurricularCriteria({
          artWeight: "Alto peso em pesquisa e qualidade assistencial",
          langWeight: "Inglês avançado amplamente valorizado",
          estWeight: "Estágios observacionais/eletivos de excelência"
        })
      },
      evolution6Years: [
        makeYr(2020, 50, 40, 10, "Protocolo COVID", "Estações adaptadas com foco em controle de infecção e triagem respiratória de alta complexidade."),
        makeYr(2021, 50, 40, 10, "Simulação", "Retorno ágil do Centro de Simulação Realística com uso de checklists digitais em tempo real."),
        makeYr(2022, 50, 40, 10, "CNRM 17/2022", "Ajuste formal de proporções (50/40/10) mantendo ênfase em metas internacionais de segurança."),
        makeYr(2023, 50, 40, 10, "MBE + SBAR", "Reforço na avaliação de comunicação estruturada (SBAR) e leitura crítica de artigos em estações."),
        makeYr(2024, 50, 40, 10, "Rigor Curricular", "Auditoria documental estrita e exigência de certificações de suporte avançado dentro da validade."),
        makeYr(2025, 50, 40, 10, "Alta Fidelidade", "Ampliação de cenários com pacientes de alta complexidade, tecnologia e cuidado centrado no paciente."),
        makeYr(2026, 50, 40, 10, "Ciclo Atual", "Integração contínua VUNESP na 1ª fase + OSCE premium e entrevista por competências na 3ª etapa.")
      ],
      singlePhaseNote: null,
      sources: "Ensino Albert Einstein (HIAE), VUNESP e Resolução CNRM nº 17/2022"
    },

    sirio_libanes: {
      processId: "sirio_libanes",
      phasesCount: 3,
      phasesLabel: "3 Fases (Teórica 50% + Prática OSCE 40% + Arguição/Currículo 10%)",
      weightsCurrent: { f1: 50, f2: 40, f3: 10 },
      cutoffRule: "Seleção por nota de corte da prova objetiva (VUNESP) para convocação às estações práticas e análise/arguição curricular.",
      cnrmFrame: "Modelo CNRM 17/2022 — 3 Fases Completas (50% Teórica / 40% Prática / 10% Currículo e Arguição)",
      phase2: {
        title: "2ª Fase — Prova Prática Estruturada (OSCE Sírio-Libanês)",
        weightLabel: "40% da nota final",
        format: "Estações práticas cronometradas em cenários hospitalares e ambulatoriais cobrindo raciocínio clínico, procedimentos e interpretação de exames.",
        criteria: [
          {
            topic: "Raciocínio Clínico Integrado à Gestão do Cuidado",
            weightRef: "Núcleo das estações médicas",
            howScored: "Definição de prioridades diagnósticas, estratificação de risco e escolha de terapia proporcional baseada em diretrizes atualizadas.",
            pitfall: "Enumerar lista genérica de diagnósticos diferenciais sem justificar qual é o mais provável e mais grave no caso."
          },
          {
            topic: "Interpretação de Imagem, ECG & Exames Críticos",
            weightRef: "Pontuação objetiva direta",
            howScored: "Análise sistemática de ECG, gasometria, RX/TC e exames laboratoriais seriados vinculados à conduta imediata.",
            pitfall: "Laudar o exame tecnicamente sem traduzi-lo em ação clínica concreta para o paciente da estação."
          },
          {
            topic: "Habilidades Cirúrgicas & Atendimento Agudo",
            weightRef: "Checklist procedimental",
            howScored: "Paramentação, assepsia, técnicas básicas de sutura/acesso, manejo de trauma e reanimação cardiopulmonar.",
            pitfall: "Contaminação de campo estéril ou pulo de etapa obrigatória de conferência de materiais e segurança."
          },
          {
            topic: "Comunicação & Ética Médica",
            weightRef: "Checklist comportamental",
            howScored: "Consentimento esclarecido, tomada de decisão compartilhada e abordagem respeitosa de pacientes graves e cuidadores.",
            pitfall: "Prometer desfechos incertos ou omitir riscos relevantes de procedimentos propostos."
          }
        ]
      },
      phase3: {
        title: "3ª Fase — Arguição & Análise Curricular (Ensino e Pesquisa HSL)",
        weightLabel: "10% da nota final",
        format: "Pontuação do currículo documentado somada a arguição focada em maturidade profissional, produção científica e trajetória acadêmica.",
        criteria: makeStdCurricularCriteria({
          artWeight: "Grande destaque em publicações e pesquisa clínica",
          icWeight: "IC e projetos de extensão estruturados",
          langWeight: "Inglês comprovado pontua positivamente"
        })
      },
      evolution6Years: [
        makeYr(2020, 50, 40, 10, "Pandemia", "Readequação de estações práticas e entrevista/arguição com medidas sanitárias reforçadas."),
        makeYr(2021, 50, 40, 10, "Digital + OSCE", "Digitalização completa do envio de títulos com manutenção do peso prático expressivo."),
        makeYr(2022, 50, 40, 10, "CNRM 17/2022", "Enquadramento explícito nos tetos de peso (50% teórica, 40% prática, 10% currículo/arguição)."),
        makeYr(2023, 50, 40, 10, "Arguição Estrut.", "Maior padronização da rubrica de entrevista/arguição para reduzir variabilidade entre examinadores."),
        makeYr(2024, 50, 40, 10, "Foco Científico", "Valorização de artigos revisados por pares, pesquisa aplicada e liderança em projetos assistenciais."),
        makeYr(2025, 50, 40, 10, "Estabilidade", "Checklists detalhados para as 5 grandes áreas e foco em decisão baseada em evidências."),
        makeYr(2026, 50, 40, 10, "Ciclo Atual", "Equilíbrio consolidado entre excelência técnica, segurança assistencial e perfil acadêmico (SP/DF).")
      ],
      singlePhaseNote: null,
      sources: "Ensino e Pesquisa Hospital Sírio-Libanês, VUNESP e Resolução CNRM nº 17/2022"
    },

    unicamp: {
      processId: "unicamp",
      phasesCount: 3,
      phasesLabel: "2 a 3 Fases conforme programa (Teórica + Prática/Específica + Currículo)",
      weightsCurrent: { f1: 50, f2: 40, f3: 10 },
      cutoffRule: "Varia por programa/ano (alguns editais operam com Teórica 50% + Prática 40% + Currículo 10%; outros programas ou ciclos aplicam Teórica 90% + Currículo 10%).",
      cnrmFrame: "Modelo CNRM 17/2022 — 3 Fases nos programas com prova prática/OSCE (50/40/10) ou 2 Fases (90/10)",
      phase2: {
        title: "2ª Fase — Avaliação Prática Estruturada / Específica (FCM-UNICAMP)",
        weightLabel: "Até 40% (quando prevista no programa)",
        format: "Estações práticas clínicas/cirúrgicas ou prova aplicada de interpretação de casos e exames conforme edital anual COMVEST/COREME.",
        criteria: [
          {
            topic: "Raciocínio Clínico em Urgência & Enfermaria",
            weightRef: "Checklist estruturado FCM",
            howScored: "Condução passo a passo de casos prevalentes do HC-UNICAMP/CAISM com foco em fisiopatologia e conduta imediata.",
            pitfall: "Ignorar critérios clínicos de gravidade ou demorar na estratificação inicial de risco."
          },
          {
            topic: "Exame Físico & Interpretação de Exames",
            weightRef: "Pontuação objetiva por item",
            howScored: "Semiologia direcionada, leitura de traçados/imagens e definição da propedêutica mínima necessária.",
            pitfall: "Esquecer de justificar verbalmente a indicação e contraindicação dos exames solicitados."
          },
          {
            topic: "Saúde da Mulher, Pediatria & Preventiva",
            weightRef: "Alta tradição HC/CAISM",
            howScored: "Pré-natal de risco, partograma, urgências neonatais e organização de redes SUS.",
            pitfall: "Não reconhecer sinais de alarme obstétricos ou falhar na prescrição pediátrica por peso (mg/kg)."
          }
        ]
      },
      phase3: {
        title: "3ª Fase — Análise Curricular Digital (COMVEST / COREME)",
        weightLabel: "10% da nota final",
        format: "Submissão eletrônica exclusiva dentro do prazo do edital; barema objetivo focado em graduação, pesquisa e extensão.",
        criteria: makeStdCurricularCriteria({
          iraWeight: "Histórico escolar oficial obrigatório",
          artWeight: "Artigos indexados com maior teto",
          icWeight: "IC institucional (PIBIC/FAPESP/CNPq)"
        })
      },
      evolution6Years: [
        makeYr(2020, 50, 40, 10, "Pandemia", "Readequação emergencial das provas práticas e transição integral do currículo para formato digital."),
        makeYr(2021, 90, 0, 10, "Adaptação", "Retirada pontual de etapas presenciais em programas específicos durante a crise sanitária."),
        makeYr(2022, 50, 40, 10, "CNRM 17/2022", "Ajuste formal aos limites da Resolução CNRM nº 17/2022 com clara publicação dos pesos por programa."),
        makeYr(2023, 50, 40, 10, "Barema Digital", "Maior padronização de envio e conferência documental eletrônica via sistema COMVEST/FCM."),
        makeYr(2024, 50, 40, 10, "Rigor de Prazo", "Vedação total à complementação documental após encerramento do período de envio inicial."),
        makeYr(2025, 50, 40, 10, "Formatos Mistos", "Convivência conforme especialidade entre modelo de 3 fases (com prática) e 2 fases (teórica + currículo)."),
        makeYr(2026, 50, 40, 10, "Ciclo Atual", "Checklists transparentes e exigência de comprovação estrita de vínculo em IC, monitoria e ligas.")
      ],
      singlePhaseNote: null,
      sources: "COMVEST / COREME-FCM-UNICAMP e Resolução CNRM nº 17/2022"
    },

    forcas_armadas: {
      processId: "forcas_armadas",
      phasesCount: 3,
      phasesLabel: "3 Fases (Teórica + Inspeção Saúde/Psicológica + TAF/Títulos)",
      weightsCurrent: { f1: 80, f2: 0, f3: 20 },
      cutoffRule: "2ª e 3ª fases têm caráter majoritariamente eliminatório (aptidão médica, psicológica e física), com prova de títulos/currículo conforme edital militar (EsFCEx, CSM, CIAAR).",
      cnrmFrame: "Regime Militar Específico (Exército, Marinha, Aeronáutica e HFA — etapas eliminatórias obrigatórias)",
      phase2: {
        title: "2ª Fase — Inspeção de Saúde & Avaliação Psicológica (Eliminatória)",
        weightLabel: "Eliminatória (Apto / Inapto)",
        format: "Junta médica militar oficial com exames laboratoriais/imagem, toxicológico, avaliação odontológica e exames psicológicos de perfil militar.",
        criteria: [
          {
            topic: "Bateria Clínica & Exames Laboratoriais/Imagem",
            weightRef: "Eliminatória",
            howScored: "Hemograma, sorologias, RX de tórax, ECG, ergometria, audiometria, acuidade visual e exames exigidos no edital anual de cada Força.",
            pitfall: "Esquecer um único exame complementar ou apresentar laudo fora do prazo máximo de validade (em geral 60–180 dias) causa inaptidão imediata."
          },
          {
            topic: "Critérios de Aptidão Médica & Odontológica",
            weightRef: "Eliminatória",
            howScored: "Avalia condições crônicas, cirurgias prévias, deformidades, limitações osteoarticulares e saúde bucal compatíveis com serviço ativo.",
            pitfall: "Omitir histórico cirúrgico/medicação controlada no questionário de saúde pode gerar reprovação na junta revisora."
          },
          {
            topic: "Avaliação Psicológica / Perfil Militar",
            weightRef: "Eliminatória (quando exigida)",
            howScored: "Testes de personalidade, atenção concentrada, controle emocional, liderança e adaptação à hierarquia e disciplina militar.",
            pitfall: "Falta de descanso prévio ou atraso na apresentação elimina o candidato sem direito a segunda chamada fora do edital."
          }
        ]
      },
      phase3: {
        title: "3ª Fase — TAF (Teste de Aptidão Física) & Validação Documental / Títulos",
        weightLabel: "Eliminatória (TAF) + Títulos/CRM",
        format: "Índices mínimos físicos por sexo, faixa etária e Força (Exército/Marinha/Aeronáutica), além de verificação documental e prova de títulos nos quadros de carreira.",
        criteria: [
          {
            topic: "Corrida de 12 min (Cooper) ou 2.400 m",
            weightRef: "Eliminatória (índice mínimo por sexo)",
            howScored: "Percorrer a distância mínima estipulada em edital (varia entre Forças, idade e sexo) em pista aferida com cronômetro oficial.",
            pitfall: "Treinar apenas em esteira; a pista aberta, o calor e a pressão emocional derrubam o ritmo na última volta."
          },
          {
            topic: "Flexão de Braços & Abdominal Supra/Remador",
            weightRef: "Eliminatória (execução técnica rígida)",
            howScored: "Contagem estrita apenas das repetições com amplitude completa (alinhamento de tronco, ângulo de cotovelo e retorno ao solo).",
            pitfall: "Movimentos rápidos e parciais são zerados pelo avaliador militar na hora, esgotando a fadiga sem atingir o mínimo."
          },
          {
            topic: "Natação / Barra Fixa (conforme Força)",
            weightRef: "Eliminatória (ex.: Marinha/Exército)",
            howScored: "Exigida em editais específicos (ex.: natação 25m/50m na Marinha ou barra fixa no Exército) com técnica padronizada.",
            pitfall: "Deixar para conferir o anexo físico específico da Força após a prova escrita impede tempo hábil de condicionamento seguro."
          },
          {
            topic: "Validação Documental, CRM & Títulos",
            weightRef: "Eliminatória / Classificatória (Títulos)",
            howScored: "Conferência de diploma, registro no CRM, situação eleitoral/militar e certificados de residência/títulos quando o quadro é de carreira.",
            pitfall: "Pendência de certidões negativas ou declaração de conclusão fora da data de matrícula impede a incorporação."
          }
        ]
      },
      evolution6Years: [
        makeYr(2020, 80, 0, 20, "Pandemia", "Reagendamentos de inspeções de saúde e TAF presenciais com protocolos sanitários de campo."),
        makeYr(2021, 80, 0, 20, "Retomada TAF", "Volta regular do calendário militar com exigência estrita de exames negativos e prazos reduzidos."),
        makeYr(2022, 80, 0, 20, "Padronização", "Clareza maior nos anexos de exames complementares e critérios de execução técnica das repetições do TAF."),
        makeYr(2023, 80, 0, 20, "Digitalização", "Inscrição e acompanhamento de etapas intermediárias consolidados nos portais EsFCEx, CIAAR e Marinha."),
        makeYr(2024, 80, 0, 20, "HFA / ENARE", "Vagas civis de residência no HFA e hospitais militares passaram a coexistir com editais próprios e/ou fluxos integrados."),
        makeYr(2025, 80, 0, 20, "Rigor Médico", "Reforço na checagem de laudos laboratoriais/toxicológicos e índices físicos por faixa etária."),
        makeYr(2026, 80, 0, 20, "Ciclo Atual", "Distinção nítida entre quadros de carreira (com TAF completo) e programas civis de residência vinculada.")
      ],
      singlePhaseNote: null,
      sources: "EsFCEx/DDS (Exército), CSM/CPesFN (Marinha), CIAAR (Aeronáutica) e HFA"
    },

    sociedades_amb_cnrm: {
      processId: "sociedades_amb_cnrm",
      phasesCount: 3,
      phasesLabel: "3 Fases (Teórica + Prático-Oral + Títulos/RQE AMB)",
      weightsCurrent: { f1: 50, f2: 30, f3: 20 },
      cutoffRule: "Regido pelo edital anual de cada Sociedade de Especialidade filiada à AMB (ex.: TEC-SBC, TE-SBPT, TEEM-SBEM, SBN) — não segue teto 10% da CNRM de R1.",
      cnrmFrame: "Titulação AMB / Sociedades de Especialidade (regras próprias distintas dos editais CNRM de R1)",
      phase2: {
        title: "2ª Fase — Prova Prática / Multimídia / Prático-Oral",
        weightLabel: "30% a 40% (varia por Sociedade)",
        format: "Interpretação de casos reais, exames complementares de especialidade (ECG/ECO, espirometria/TCAR, biópsia renal, provas dinâmicas endócrinas) em ambiente digital ou presencial.",
        criteria: [
          {
            topic: "Leitura de Exames de Especialidade",
            weightRef: "Núcleo da prova prática",
            howScored: "Ex.: laudo sistemático de ECG/ECO/CATE (SBC), espirometria/TC de tórax (SBPT), testes hormonais/US tireoide (SBEM), gasometria/biópsia (SBN).",
            pitfall: "Focar apenas no achado principal sem relatar critérios diagnósticos completos ou conduta terapêutica recomendada pela diretriz vigente."
          },
          {
            topic: "Casos Clínicos Complexos & Diretrizes Atuais",
            weightRef: "Alto rigor técnico",
            howScored: "Tomada de decisão conforme última atualização oficial da respectiva Sociedade (ex.: SBC 2025/2026, SBD 2026, KDIGO 2024, SBPT).",
            pitfall: "Estudar apenas diretrizes antigas pré-2023 derruba questões em que houve mudança de alvo terapêutico ou nova classe farmacológica."
          },
          {
            topic: "Arguição Oral (em Sociedades que mantêm)",
            weightRef: "Conforme edital anual",
            howScored: "Clareza argumentativa, segurança na justificativa de exames e postura ética diante de dilemas clínicos avançados.",
            pitfall: "Responder por tentativa-e-erro sem estruturar linha lógica de raciocínio."
          }
        ]
      },
      phase3: {
        title: "3ª Fase — Análise Curricular / Títulos & Tempo de Prática (AMB)",
        weightLabel: "10% a 20% (ou pré-requisito)",
        format: "Conferência de residência médica credenciada pela CNRM ou tempo mínimo comprovado de atuação + títulos acadêmicos, artigos e cursos oficiais.",
        criteria: [
          {
            topic: "Comprovação de Residência CNRM ou Tempo de Atuação",
            weightRef: "Requisito obrigatório de inscrição",
            howScored: "Certificado de conclusão CNRM ou declaração de tempo de atuação médica na especialidade (dobro da duração da residência) assinada por diretor técnico.",
            pitfall: "Declaração sem registro de vínculo real ou carga horária mínima incompleta indefere a inscrição antes mesmo da prova."
          },
          {
            topic: "Títulos Acadêmicos (Mestrado/Doutorado) & Artigos",
            weightRef: "Conforme edital de cada Sociedade",
            howScored: "Diplomas stricto sensu, artigos indexados na área da especialidade e apresentações em congressos oficiais da Sociedade.",
            pitfall: "Submeter certificados fora da janela temporal permitida (muitas Sociedades aceitam apenas os últimos 5 anos)."
          },
          {
            topic: "Educação Continuada & Cursos Oficiais",
            weightRef: "Pontuação complementar",
            howScored: "Congressos anuais oficiais (SBC, SBPT, SBEM, SBN) e cursos de atualização certificados.",
            pitfall: "Eventos comerciais sem chancela oficial da Sociedade/AMB não pontuam."
          }
        ]
      },
      evolution6Years: [
        makeYr(2020, 50, 30, 20, "Pandemia", "Adiamentos pontuais e primeiras experiências de prova teórica/prática remota supervisionada."),
        makeYr(2021, 50, 30, 20, "Prova Digital", "Adoção ampla de plataformas digitais com monitoramento por câmera e casos multimídia."),
        makeYr(2022, 50, 30, 20, "Multimídia", "Substituição parcial de provas orais presenciais por estações computadorizadas com imagem/vídeo."),
        makeYr(2023, 50, 30, 20, "Atualização", "Incorporação mais veloz de diretrizes publicadas até 6–12 meses antes do exame."),
        makeYr(2024, 50, 30, 20, "Padronização AMB", "Harmonização de requisitos documentais e critérios anti-fraude com autenticação digital."),
        makeYr(2025, 50, 30, 20, "Rigor Diretrizes", "Exigência crescente de novas terapias (iSGLT2, ARNI, biológicos, GLP-1/GIP) em casos práticos."),
        makeYr(2026, 50, 30, 20, "Ciclo Atual", "Provas híbridas/digitais consolidadas com alta fidelidade diagnóstica e checagem rígida de pré-requisito.")
      ],
      singlePhaseNote: null,
      sources: "AMB, SBC (TEC), SBPT, SBEM (TEEM), SBN e diretrizes oficiais 2020–2026"
    },

    /* ==================== GRANDES PROCESSOS DE 2 FASES (DETALHADOS) ==================== */
    enare_enamed: {
      processId: "enare_enamed",
      phasesCount: 2,
      phasesLabel: "2 Fases (histórico 90/10 → transição ENAMED 100% AD + bônus)",
      weightsCurrent: { f1: 100, f2: 0, f3: 0 },
      cutoffRule: "Histórico (2020–2024/25): 90% prova + 10% currículo. Ciclo 2025/2026+ (ENAMED/INEP): Acesso Direto passou a priorizar a nota unificada da prova (100% TRI, corte 60 pts) + bônus legal PRMGFC 10%, mantendo análise curricular em modalidades de pré-requisito/edital específico.",
      cnrmFrame: "Evolução CNRM 17/2022 → Centralização ENAMED/INEP (2025/2026)",
      phase2: {
        title: "2ª Etapa — Análise Curricular (2020–2025 / R+) & Escolha Nacional de Vagas",
        weightLabel: "Histórico: 10% · AD 2026: ENAMED 100% + alocação",
        format: "No ciclo histórico AOCP/FGV, barema padronizado nacional (100 pts convertidos em 10%); no ciclo ENAMED/ENARE, foco em escolha eletrônica de vagas em janelas sucessivas.",
        criteria: makeStdCurricularCriteria({
          iraWeight: "Até 40% do barema curricular histórico (muito decisivo)",
          artWeight: "Artigos indexados + resumos em anais",
          icWeight: "IC e monitorias oficiais com teto claro",
          estWeight: "Estágios extracurriculares reconhecidos",
          langWeight: "Proficiência em idioma estrangeiro (B2+)"
        })
      },
      phase3: null,
      evolution6Years: [
        makeYr(2020, 90, 10, 0, "1ª Edição AOCP", "Criação do ENARE (EBSERH/AOCP): 90% prova objetiva + 10% análise curricular nacional padronizada."),
        makeYr(2021, 90, 10, 0, "Expansão 90/10", "Salto para 2.336 vagas mantendo currículo unificado de 10% e janela única de envio digital."),
        makeYr(2022, 90, 10, 0, "CNRM 17/2022", "Resolução CNRM nº 17/2022 reforça o modelo 90/10; histórico escolar responde por grande fatia da nota."),
        makeYr(2023, 90, 10, 0, "Fim Era AOCP", "Último ciclo integralmente AOCP; alto volume de recursos curriculares e judicializações por validação documental."),
        makeYr(2024, 90, 10, 0, "Entrada FGV", "FGV assume o certame (4.874 vagas), mantendo 90% prova + 10% currículo e bônus PRMGFC de 10%."),
        makeYr(2025, 90, 10, 0, "Transição TRI", "Recorde de 87 mil inscritos na transição FGV/EBSERH e anúncio da integração nacional com o ENAMED/INEP."),
        makeYr(2026, 100, 0, 0, "ENAMED / INEP", "Ruptura histórica: nota do ENAMED (100Q TRI) vira acesso direto (sem envio prévio de currículo no AD geral); escolha unificada na plataforma FGV/EBSERH.")
      ],
      singlePhaseNote: null,
      sources: "EBSERH / ENARE, INEP / ENAMED, FGV e Resolução CNRM nº 17/2022"
    },

    usp_sp: {
      processId: "usp_sp",
      phasesCount: 2,
      phasesLabel: "2 Fases (Teórica FUVEST 90% + Currículo 10%)",
      weightsCurrent: { f1: 90, f2: 10, f3: 0 },
      cutoffRule: "Convocação para envio/avaliação curricular segundo nota de corte da 1ª fase (120Q FUVEST) por especialidade. Sem prova prática/OSCE padrão no Acesso Direto.",
      cnrmFrame: "Modelo CNRM 17/2022 — 2 Fases com Análise Curricular (90% Teórica / 10% Currículo)",
      phase2: {
        title: "2ª Fase — Avaliação Curricular Online (HC-FMUSP / FUVEST)",
        weightLabel: "10% da nota final",
        format: "Envio eletrônico obrigatório de documentação em arquivo único/por categoria na plataforma FUVEST, avaliado com barema próprio do HC-FMUSP.",
        criteria: makeStdCurricularCriteria({
          iraWeight: "Desempenho acadêmico e ausência de reprovações",
          artWeight: "Grande diferencial nas especialidades >40 c/v (ORL, Dermato, Neurocir.)",
          icWeight: "IC com bolsa (FAPESP/CNPq/PIBIC) ou voluntária oficial",
          extWeight: "Ligas acadêmicas oficiais, extensão e monitoria semestral",
          langWeight: "Proficiência em língua inglesa (TOEFL/IELTS/Cambridge)"
        })
      },
      phase3: null,
      evolution6Years: [
        makeYr(2020, 90, 10, 0, "Consolidado", "Modelo FUVEST 120Q (90%) + Análise Curricular (10%) sem prova prática OSCE no Acesso Direto."),
        makeYr(2021, 90, 10, 0, "100% Digital", "Submissão e avaliação integralmente digitais em função das medidas sanitárias."),
        makeYr(2022, 90, 10, 0, "CNRM 17/2022", "Manutenção estável dos pesos 90/10 em aderência plena à Resolução CNRM nº 17/2022."),
        makeYr(2023, 90, 10, 0, "Rigor de PDF", "Endurecimento das regras de consolidação de PDFs, tamanho máximo e legibilidade dos comprovantes."),
        makeYr(2024, 90, 10, 0, "Peso Pesquisa", "Valorização contínua de publicações indexadas e formação científica consistente em especialidades disputadas."),
        makeYr(2025, 90, 10, 0, "Corte Alto", "8.705 inscritos em AD ampliam o papel do currículo como fator de desempate nas primeiras vagas."),
        makeYr(2026, 90, 10, 0, "Recorde AD", "9.238 inscritos em AD (11.904 totais); 10% do currículo decide múltiplas vagas em ORL, Neurocirurgia e Dermato.")
      ],
      singlePhaseNote: null,
      sources: "FUVEST / COREME HC-FMUSP (2020–2026/2027) e Resolução CNRM nº 17/2022"
    },

    psu_mg: {
      processId: "psu_mg",
      phasesCount: 2,
      phasesLabel: "2 Fases (Teórica AREMG 90% + Currículo 10%)",
      weightsCurrent: { f1: 90, f2: 10, f3: 0 },
      cutoffRule: "Anexos rigorosos de currículo enviados já no ato da inscrição (ou janela AREMG) para todos os hospitais unificados de MG.",
      cnrmFrame: "Modelo CNRM 17/2022 — 2 Fases com Análise Curricular (90% Teórica / 10% Currículo)",
      phase2: {
        title: "2ª Fase — Análise Curricular Unificada (AREMG / PSU-MG)",
        weightLabel: "10% da nota final",
        format: "Barema estadual mais previsível e rígido do país, com autenticação obrigatória e vedação estrita de novos documentos em recurso.",
        criteria: [
          {
            topic: "Histórico Escolar & Aproveitamento Global",
            weightRef: "Item estruturante do barema AREMG",
            howScored: "Média global das notas com fórmula de conversão oficial da AREMG e comprovante de ausência de dependências/reprovações.",
            pitfall: "Esquecer escala de conversão ou deixar página do histórico sem carimbo/QR Code invalida o documento inteiro."
          },
          {
            topic: "Autenticação Cartorial / Assinatura Digital com QR Code",
            weightRef: "Exigência formal eliminatória do item",
            howScored: "Todo certificado que não possua assinatura digital verificável (QR Code / ICP-Brasil) deve ser autenticado em cartório frente e verso.",
            pitfall: "Marca registrada da AREMG: documentos simples escaneados sem autenticação recebem nota ZERO, mesmo sendo verdadeiros."
          },
          {
            topic: "Monitoria & Iniciação Científica (Carga Horária Mínima)",
            weightRef: "Teto objetivo por item",
            howScored: "Exige comprovação emitida pela Pró-Reitoria/Coordenação especificando período exato, área e carga horária total cumprida.",
            pitfall: "Carta simples de preceptor/orientador sem chancela institucional não pontua na AREMG."
          },
          {
            topic: "Produção Científica, Extensão & Língua Estrangeira",
            weightRef: "Diferencial competitivo nos cortes",
            howScored: "Artigos indexados (DOI/PubMed/SciELO), apresentação em congressos, ligas registradas e certificados de inglês com nível explícito.",
            pitfall: "Regra de ouro AREMG: o que não foi anexado no prazo inicial JAMAIS pode ser inserido durante o período de recurso."
          }
        ]
      },
      phase3: null,
      evolution6Years: [
        makeYr(2020, 90, 10, 0, "Digital AREMG", "Padronização do upload online com exigência rigorosa de legibilidade e validação por instituição."),
        makeYr(2021, 90, 10, 0, "Rigor Cartório", "Reforço da regra de autenticação em cartório ou assinatura digital verificável para combater fraudes."),
        makeYr(2022, 90, 10, 0, "CNRM 17/2022", "Manutenção plena dos 10% com atualização anual dos Anexos de Acesso Direto e Pré-Requisito."),
        makeYr(2023, 90, 10, 0, "Sem Recurso Novo", "Jurisprudência administrativa consolidada: vedado envio de documentos faltantes na fase recursal."),
        makeYr(2024, 90, 10, 0, "QR Code", "Aceitação ampliada de assinaturas eletrônicas governamentais/ICP-Brasil com QR Code público."),
        makeYr(2025, 90, 10, 0, "Previsibilidade", "Atualização anual pontual de tetos mantendo o barema como 'gold standard' estadual."),
        makeYr(2026, 90, 10, 0, "Ciclo 2027", "1.425 vagas unificadas em MG mantendo 90% prova / 10% currículo AREMG e conferência rigorosa.")
      ],
      singlePhaseNote: null,
      sources: "AREMG (Anexos PSU-MG 2020–2027) e Resolução CNRM nº 17/2022"
    },

    psu_go: buildGeneric2PhaseEntry(
      "psu_go",
      "Análise Curricular Unificada (PSU-GO / CEREM-GO)",
      "Modelo alinhado ao padrão estadual unificado (90% teórica / 10% currículo), gerido em ciclos recentes por AREMG e Instituto Verbena/UFG.",
      "AREMG / Instituto Verbena-UFG / SES-GO (2020–2027)",
      {
        evoOverrides: {
          t2023: "Padrão AREMG",
          h2023: "Adoção rigorosa de autenticação e regras documentais padronizadas no eixo MG–GO.",
          t2026: "Verbena / UFG",
          h2026: "Gestão SES-GO 2027 pelo Instituto Verbena/UFG (219 vagas) com regras digitais claras."
        }
      }
    ),

    ses_pe: buildGeneric2PhaseEntry(
      "ses_pe",
      "Análise Curricular SES-PE (IAUPE / UPENET)",
      "Barema estadual padronizado (peso 10%) avaliando histórico, monitorias, extensão/ligas certificadas pela coordenação, IC e produção científica; bônus legal de 10% PRMGFC/PROVAB.",
      "SES-PE / IAUPE / UPENET (2020–2027)",
      {
        evoOverrides: {
          t2024: "Extensão & Ligas",
          h2024: "Maior rigor nas certidões institucionais de ligas e projetos de extensão com assinatura da coordenação.",
          t2026: "SUS-PE 2027",
          h2026: "995 vagas no SUS-PE 2027 (UPENET) mantendo 2ª etapa curricular (10%) + transparência de concorrência."
        }
      }
    ),

    hcpa_ufrgs: buildGeneric2PhaseEntry(
      "hcpa_ufrgs",
      "Avaliação Curricular Padronizada (HCPA / UFRGS)",
      "Modelo clássico 90% teórica (FundMed) + 10% currículo objetivo com forte peso em pesquisa científica formal, bolsas de IC e proficiência em inglês.",
      "COREME HCPA / FundMed (2020–2026/2027)",
      {
        criteriaOpts: {
          artWeight: "Peso máximo em artigos originais indexados",
          icWeight: "IC com bolsa formal altamente pontuada",
          langWeight: "Inglês (B2/C1/C2) muito valorizado no Sul"
        }
      }
    ),

    santa_casa_sp: buildGeneric2PhaseEntry(
      "santa_casa_sp",
      "Análise Curricular & Etapas Específicas (ISCMSP / FCC)",
      "Composição 90% prova escrita + 10% análise curricular (com reestruturações pontuais em subespecialidades R+ e etapas complementares conforme edital anual).",
      "ISCMSP / FCC e Resolução CNRM nº 17/2022"
    ),

    unesp: buildGeneric2PhaseEntry(
      "unesp",
      "Análise Curricular FMB-UNESP (ou Etapa Única em programas específicos)",
      "A maioria dos programas aplica 90% prova + 10% currículo; editais recentes também permitem etapa única objetiva em áreas específicas como Clínica Médica/Ortopedia conforme decisão anual da COREME.",
      "COREME FMB-UNESP (2020–2026)",
      {
        evoOverrides: {
          t2025: "Flexibilização",
          h2025: "Adoção seletiva de fase única em alguns programas de AD e manutenção de currículo onde previsto.",
          t2026: "Edital por Área",
          h2026: "Conferência obrigatória do anexo anual de cada programa (CM/Orto vs demais áreas)."
        }
      }
    ),

    iamspe: buildGeneric2PhaseEntry(
      "iamspe",
      "Avaliação Curricular & Entrevista (HSPE / IAMSPE)",
      "Barema estadual voltado à graduação sólida, produção científica, estágios eletivos e cursos de suporte avançado (ACLS/ATLS) conforme edital CEDEP/IAMSPE.",
      "CEDEP / IAMSPE (2020–2027)"
    ),

    famerp: buildGeneric2PhaseEntry("famerp", "Avaliação Curricular (FAMERP)", "Análise documental digital padronizada (peso 10%) focada em histórico, IC, monitoria e artigos.", "COREME / FAMERP"),
    famema: buildGeneric2PhaseEntry("famema", "Avaliação Curricular (FAMEMA)", "Análise curricular objetiva (peso 10%) em consonância com a Resolução CNRM nº 17/2022.", "COREME / FAMEMA"),
    amrigs: buildGeneric2PhaseEntry(
      "amrigs",
      "2ª Etapa Descentralizada por Hospital (AMRIGS / FUNDATEC)",
      "A prova objetiva unificada AMRIGS compõe a 1ª fase; a 2ª fase (currículo, entrevista e/ou prática) é definida e executada individualmente por cada hospital aderente (RS/SC/MS/RO/RJ).",
      "AMRIGS / FUNDATEC + Editais das COREMEs aderentes",
      {
        cutoffRule: "Cada hospital aderente publica seu próprio edital de 2ª fase (data, peso 10% currículo ou 40% prática, e regras de envio).",
        evoOverrides: {
          t2024: "Multi-edital",
          h2024: "Reforço da regra: aprovação na nota AMRIGS não dispensa leitura do anexo específico do hospital escolhido.",
          t2026: "Ciclo 2027",
          h2026: "Convivência entre hospitais com 90/10 (currículo), 100% objetiva e 50/40/10 (prática) no mesmo exame unificado."
        }
      }
    ),
    amp_pr: buildGeneric2PhaseEntry(
      "amp_pr",
      "2ª Etapa Descentralizada por COREME (AMP / UCAMP)",
      "Prova unificada da Associação Médica do Paraná na 1ª fase; análise/defesa curricular ou prova prática sob responsabilidade de cada uma das 42 instituições participantes (208 programas).",
      "UCAMP / AMP (PR) + Editais das instituições participantes",
      {
        cutoffRule: "Cada COREME aderente define o peso da 2ª fase (geralmente 10% currículo ou arguição) em edital complementar próprio."
      }
    ),
    uerj: buildGeneric2PhaseEntry("uerj", "Avaliação Curricular / Títulos (HUPE / UERJ)", "Critérios objetivos de pontuação curricular/desempate definidos em edital CEPUERJ/HUPE.", "CEPUERJ / HUPE-UERJ (2020–2027)"),
    ses_rj: buildGeneric2PhaseEntry("ses_rj", "Avaliação Curricular / Classificação Direta (SES-RJ)", "Conforme edital anual da SES-RJ/FUNDATEC, com peso máximo de 10% para currículo quando adotada 2ª fase.", "SES-RJ / FUNDATEC"),
    ufrj: buildGeneric2PhaseEntry("ufrj", "Escolha de Cenário & Currículo (UFRJ via ENARE)", "Histórico próprio com currículo/títulos; nos ciclos mais recentes integrada à plataforma nacional ENARE/ENAMED.", "COREME UFRJ / EBSERH-ENARE"),
    surce_ce: buildGeneric2PhaseEntry(
      "surce_ce",
      "Histórico Análise Curricular → Adesão ao ENARE (SURCE-CE)",
      "Entre 2020 e 2023 o SURCE adotou prova escrita + currículo (10%); a partir de 2024 grande parte das vagas migrou para o ENARE/ENAMED.",
      "ESP-CE / SURCE e EBSERH-ENARE",
      {
        evoOverrides: {
          t2024: "Migração ENARE",
          h2024: "Principais instituições do Ceará (UFC, UFCA e hospitais estaduais) migram para o ENARE.",
          t2026: "Via ENAMED",
          h2026: "Vagas majoritariamente alocadas pelo exame unificado nacional (ENAMED/ENARE)."
        }
      }
    ),
    rede_dor_idor: buildGeneric2PhaseEntry("rede_dor_idor", "Análise Curricular & Entrevista (Rede D'Or / IDOR)", "Análise documental objetiva e entrevista/arguição institucional nas unidades participantes (RJ/SP/PE/DF/BA/MA).", "IDOR / Rede D'Or São Luiz"),
    bp_beneficencia: buildGeneric2PhaseEntry("bp_beneficencia", "Análise Curricular & Entrevista (BP São Paulo)", "Avaliação curricular documentada somada a entrevista institucional focada em perfil assistencial e segurança do paciente.", "Faculdade BP / Beneficência Portuguesa de SP"),
    accamargo: buildGeneric2PhaseEntry("accamargo", "Análise Curricular & Entrevista Acadêmica (A.C.Camargo)", "Ênfase expressiva em produção científica em oncologia, IC, residência prévia (R+) e entrevista acadêmico-clínica.", "A.C.Camargo Cancer Center"),
    moinhos_de_vento: buildGeneric2PhaseEntry("moinhos_de_vento", "Arguição Curricular & Entrevista (Hosp. Moinhos de Vento)", "Avaliação de currículo estruturado e entrevista institucional (atenção a inglês e pesquisa).", "Instituto Moinhos / IEP-HMV"),
    feas_curitiba: buildGeneric2PhaseEntry("feas_curitiba", "Arguição / Análise Curricular (FEAS / SMS-Curitiba)", "2ª fase curricular (peso 10%) com políticas afirmativas (cotas PPI e PcD) previstas em edital municipal.", "FEAS / SMS-Curitiba"),
    pucrs_hsl_rs: buildGeneric2PhaseEntry("pucrs_hsl_rs", "Avaliação Curricular Lattes Documentada (PUCRS / HSL)", "Envio documentado baseado na plataforma Lattes (peso 10%) exigindo comprovação integral de cada linha declarada.", "COREME PUCRS / Hospital São Lucas"),

    /* ==================== PROCESSOS DE FASE ÚNICA (100% OBJETIVA) ==================== */
    sus_sp: buildSinglePhaseEntry("sus_sp", "SUS-SP", "Tradicionalmente fase única teórica (100% prova objetiva) seguida de leilão/escolha eletrônica de hospitais. Retorno da VUNESP em 2026/2027 (32.383 inscritos).", "SES-SP / Quadrix / VUNESP"),
    sus_ba: buildSinglePhaseEntry("sus_ba", "SUS-BA", "Matriz recente em fase única objetiva (100%) com escolha hospitalar eletrônica; sem 2ª fase prática separada.", "SESAB / Strix / ABAEM"),
    osid_santa_izabel_ba: buildSinglePhaseEntry("osid_santa_izabel_ba", "Obras Sociais Irmã Dulce & Santa Izabel", "Seleção integrada via prova escrita SUS-BA (fase única 100%) com escolha institucional pela classificação.", "SUS-BA / OSID / Santa Izabel"),
    bahiana_salvador_ba: buildSinglePhaseEntry("bahiana_salvador_ba", "Escola Bahiana (Salvador)", "Seleção integrada via prova escrita SUS-BA (fase única 100%) com alocação hospitalar conforme ordem de nota.", "SUS-BA / Bahiana"),
    famene_pb: buildSinglePhaseEntry("famene_pb", "FAMENE (João Pessoa)", "Classificação 100% objetiva sem 2ª fase curricular obrigatória, acrescida de bônus legal de 10% PRMGFC/PROVAB quando aplicável.", "COREME FAMENE-PB"),
    sms_jp_pb: buildSinglePhaseEntry("sms_jp_pb", "SMS-João Pessoa", "Classificação objetiva direta com bonificação de 10% PRMFC (CNRM) conforme edital municipal vigente.", "SMS-João Pessoa"),
    ses_df: buildSinglePhaseEntry("ses_df", "SES-DF", "Historicamente fase única objetiva (IADES/Instituto) com eventuais critérios de títulos apenas para desempate conforme edital anual.", "SES-DF / IADES"),
    santa_casa_maceio_al: buildSinglePhaseEntry("santa_casa_maceio_al", "Santa Casa de Maceió (AL)", "Classificação objetiva com comprovação documental/pré-requisito RQE apenas na etapa de matrícula.", "Santa Casa de Maceió / PSU-AL"),
    unifaj_unifadra_sp: buildSinglePhaseEntry("unifaj_unifadra_sp", "UniFAJ & Unifadra (SP/MG)", "Unidades voltadas majoritariamente à graduação e campo prático; sem processo seletivo multi-fase de PRM autônomo consolidado até 2026.", "Portais institucionais UniFAJ/Unifadra")
  };

  /* ==================== COBERTURA COMPLETA DOS DEMAIS PROCESSOS (2 FASES) ==================== */
  var remaining2PhaseSpecs = [
    ["sms_sp", "Escolha Hospitalar & Títulos (SMS-SP)", "Análise documental/títulos conforme bloco municipal (ou integração SUS-SP).", "SMS-SP / SES-SP"],
    ["sms_rj", "Avaliação Curricular (SMS-RJ)", "Avaliação curricular / classificação com bônus legal PRMGFC quando previsto.", "SMS-RJ"],
    ["mario_gatti", "Avaliação Curricular & Entrevista (Mário Gatti)", "Barema curricular municipal + entrevista quando prevista no edital de Campinas.", "Rede Mário Gatti"],
    ["fmabc_sbc", "Avaliação Curricular (FMABC / ABC Paulista)", "Etapa curricular complementar (peso 10%) conforme edital anual da COREME FMABC.", "FMABC"],
    ["odilon_behrens", "Análise Curricular AREMG (Odilon Behrens)", "Segue integralmente o barema unificado AREMG/PSU-MG (90% / 10% + autenticação obrigatória).", "AREMG / HOB-BH"],
    ["hmsj_joinville", "Análise Curricular (HMSJ Joinville)", "Análise curricular pela COREME do Hospital Municipal São José + cotas PPI e PcD.", "HMSJ Joinville"],
    ["sms_florianopolis", "Avaliação Curricular (SMS-Florianópolis)", "Análise documental curricular conforme edital catarinense vigente.", "SMS-Florianópolis"],
    ["sms_palmas", "Análise de Currículo (SMS-Palmas / FESP)", "Avaliação curricular padronizada para MFC e demais programas municipais de Palmas.", "FESP / SMS-Palmas"],
    ["fmj_jundiai", "Análise Curricular & Arguição (FMJ Jundiaí)", "Barema curricular documentado e arguição conforme edital anual da Faculdade de Medicina de Jundiaí.", "FMJ Jundiaí"],
    ["santa_casa_bh", "Análise Curricular / RQE (Santa Casa BH)", "Avaliação curricular unificada (PSU-MG/AREMG ou edital próprio) + checagem de RQE nos R+.", "Santa Casa BH / AREMG"],
    ["santa_casa_poa", "Análise Curricular (Santa Casa POA / UFCSPA)", "Avaliação curricular padronizada (UFCSPA/ISCMPA) com foco em histórico, IC e artigos.", "ISCMPA / UFCSPA"],
    ["pequeno_principe", "Entrevista & Análise Curricular (Pequeno Príncipe)", "Análise curricular e entrevista focada em perfil pediátrico e humanização assistencial.", "HPP / FPP Curitiba"],
    ["santa_marcelina", "Escolha / Arguição Curricular (Santa Marcelina)", "Escolha eletrônica via SUS-SP no AD ou arguição curricular nos programas R+ próprios.", "Santa Marcelina / SUS-SP"],
    ["haoc_sp", "Análise Curricular & Entrevista (Oswaldo Cruz / HAOC)", "Barema curricular institucional e arguição/entrevista focada em excelência assistencial.", "HAOC São Paulo"],
    ["hcor_sp", "Entrevista & Arguição Curricular (HCor)", "Análise de currículo e entrevista institucional (alta tradição em cardiologia e terapia intensiva).", "HCor São Paulo"],
    ["hospital_amor_barretos", "Avaliação Curricular & Entrevista (Hospital de Amor)", "Análise curricular e entrevista acadêmica/assistencial voltada à oncologia e cuidado humanizado.", "Hospital de Amor Barretos"],
    ["puc_campinas_sp", "Análise Curricular & Entrevista (PUC-Campinas / PUC-SP)", "Barema objetivo de graduação, pesquisa e extensão + entrevista conforme edital anual.", "PUC-Campinas / PUC-SP"],
    ["imip_recife", "Análise Curricular Integrada (IMIP via SES-PE)", "Classificação integrada pela SES-PE com peso 10% curricular e escolha para o IMIP.", "IMIP / SES-PE"],
    ["unifacisa_pedro_americo_pb", "Análise/Arguição Curricular (UNIFACISA / Pedro Américo)", "Análise curricular nos editais próprios; nos ciclos recentes também integrada à alocação ENARE.", "UNIFACISA / FPA / ENARE"],
    ["unifip_sms_patos_pb", "Análise Curricular Classificatória (UNIFIP / SMS-Patos)", "Barema curricular classificatório (peso 10%) conforme edital municipal/COREME.", "UNIFIP / SMS-Patos"],
    ["hosp_napoleao_laureano_pb", "Análise Curricular & RQE (Hosp. Napoleão Laureano)", "Avaliação curricular e comprovação obrigatória de pré-requisito RQE em oncologia.", "Hosp. Napoleão Laureano"],
    ["ses_pb_esp", "Análise Curricular (SES-PB / ESP-PB)", "Análise curricular conforme edital ESP-PB ou migração operacional à plataforma ENARE.", "ESP-PB / ENARE"],
    ["idomed_estacio_rede", "Avaliação Curricular (Estácio / IDOMED)", "Avaliação curricular padronizada nos editais de PRM da rede IDOMED no Brasil.", "IDOMED / COREMEs locais"],
    ["afya_rede_nacional", "Análise Curricular & Arguição (Afya)", "Análise documental e arguição conforme COREME conveniada em TO/PA/BA/PE.", "Afya / COREMEs"],
    ["slmandic_sp_pe", "Análise Curricular (São Leopoldo Mandic)", "Escolha nacional via ENARE e/ou análise curricular padronizada conforme unidade SP/PE.", "SLMandic / ENARE"],
    ["passo_fundo_upf_hsvp_rs", "Avaliação Curricular & Arguição (Passo Fundo)", "Análise curricular e arguição conforme edital AMRIGS/HSVP/UPF/Atitus em Passo Fundo.", "HSVP / UPF / AMRIGS"],
    ["unisa_sp", "Avaliação Curricular & Entrevista (UNISA)", "Análise curricular documentada e entrevista conduzida pela COREME/UNISA.", "COREME UNISA"],
    ["sao_camilo_sp", "Análise Curricular & Entrevista (São Camilo SP)", "Barema curricular e entrevista institucional na rede São Camilo (Pompeia, Santana, Ipiranga).", "Rede São Camilo SP"],
    ["unimes_santos_sp", "Avaliação Curricular & Entrevistas (UNIMES Santos)", "Avaliação de currículo e entrevistas regionais pela COREME/UNIMES.", "COREME UNIMES"],
    ["imepac_zarns_rede", "Portfólio Prático & Currículo (IMEPAC / Zarns / UNIMAIS)", "Avaliação baseada em portfólio prático e currículo médico regional conforme edital.", "IMEPAC / Zarns / UNIMAIS"],
    ["uninassau_asces_ne", "Avaliação Curricular (UNINASSAU / ASCES / IES N-NE)", "Etapa curricular conforme certame estadual ou nacional aderente no N/NE.", "COREMEs aderentes"],
    ["unit_se_pe", "Avaliação Curricular (UNIT SE / Goiana-PE)", "Análise documental de currículo segundo regras do hospital conveniado.", "UNIT / COREMEs"],
    ["unirg_gurupi_to", "Arguição & Análise Curricular (UnirG Gurupi)", "Avaliação curricular e arguição conduzidas pela COREME UnirG.", "UnirG Gurupi"],
    ["comunitarias_sc", "Análise Curricular (Comunitárias SC)", "Avaliação curricular pelas COREMEs regionais (UNESC, UNIVALI, UNIVILLE, UNOCHAPECÓ).", "COREMEs SC / AMRIGS"],
    ["uniceub_faciso_co", "Avaliação Curricular (UniCEUB DF & FACISO MT)", "Etapa curricular quando vinculados aos certames públicos conveniados.", "UniCEUB / FACISO"],
    ["emescam_vitoria_es", "Avaliação Curricular (EMESCAM / Sta Casa Vitória)", "Análise curricular institucional pela COREME/EMESCAM (ES).", "EMESCAM Vitória"],
    ["santa_casa_cg_ms", "Avaliação Curricular / RQE (Santa Casa CG-MS)", "Análise curricular e comprovação de RQE quando aplicável em edital AMRIGS/próprio.", "Santa Casa CG-MS"],
    ["liga_cancer_rn", "Avaliação Curricular & RQE (Liga Contra o Câncer RN)", "Avaliação curricular e checagem de pré-requisito RQE para subespecialidades R+.", "Liga Contra o Câncer RN"],
    ["pucpr_curitiba_pr", "Avaliação Curricular & Arguição (PUC-PR / Cajuru)", "Avaliação curricular e arguição pelas COREMEs da Aliança Saúde PUC-PR (via AMP/próprio).", "PUC-PR / AMP"]
  ];

  for (var ri = 0; ri < remaining2PhaseSpecs.length; ri++) {
    var sp = remaining2PhaseSpecs[ri];
    byProcessId[sp[0]] = buildGeneric2PhaseEntry(sp[0], sp[1], sp[2], sp[3]);
  }

  R.registerResidencyObservatory({
    multiPhaseCriteria2020_2026: {
      meta: {
        title: "Critérios de 2ª e 3ª Fases & Evolução dos Últimos 6 Anos (2020–2026)",
        subtitle: "Mapeamento topificado dos critérios de OSCE, Análise Curricular, Entrevista, Prático-Oral (AMB) e TAF/Saúde (Forças Armadas), alinhado à Resolução CNRM nº 17/2022.",
        updatedLabel: "Ciclos 2020–2026 (78 processos auditados)"
      },
      cnrmNormative: {
        title: "Resolução CNRM nº 17/2022 — Os 4 Formatos Oficiais de Fases e Pesos (R1 / PRM)",
        formats: [
          { label: "Fase Única", weights: "100% Teórica", desc: "Apenas avaliação cognitiva objetiva/escrita (ex.: SUS-SP, SUS-BA, FAMENE)." },
          { label: "2 Fases c/ Currículo", weights: "90% Teórica + 10% Currículo", desc: "Formato mais comum do país (ex.: USP-SP, PSU-MG, SES-PE, HCPA)." },
          { label: "2 Fases c/ Prática", weights: "50–60% Teórica + 40–50% Prática", desc: "Avaliação cognitiva + estações práticas sem pontuação curricular." },
          { label: "3 Fases Completas", weights: "50–60% Teórica + 30–40% Prática + 10% Currículo", desc: "Modelo mais exigente (ex.: UNIFESP, USP-RP, Einstein, Sírio-Libanês)." }
        ]
      },
      macroEvolution2020_2026: [
        {
          period: "2020–2021",
          tag: "Pandemia",
          summary: "Suspensão temporária de provas práticas (OSCE) em diversas escolas, virtualização de entrevistas e migração definitiva do currículo para envio em PDF digital."
        },
        {
          period: "2022",
          tag: "CNRM 17/2022",
          summary: "Publicação da Resolução CNRM nº 17/2022 padronizando tetos de peso (10% currículo; 30–50% prática) e dando maior segurança jurídica aos editais."
        },
        {
          period: "2023",
          tag: "Antifraude",
          summary: "Endurecimento documental contra certificados falsos: autenticação cartorial (AREMG/PSU-MG), assinatura eletrônica ICP-Brasil/QR Code e checklists digitais."
        },
        {
          period: "2024",
          tag: "Rigor & Prazo",
          summary: "Vedação estrita à inclusão de novos comprovantes em fase de recurso; valorização clara de histórico escolar (IRA), artigos indexados e proficiência em inglês."
        },
        {
          period: "2025–2026",
          tag: "ENAMED vs OSCE",
          summary: "Divergência estrutural: o ENARE/ENAMED centralizou o Acesso Direto em fase única cognitiva (TRI), enquanto USP-RP, UNIFESP, Einstein e Sírio refinaram OSCE e baremas."
        }
      ],
      byProcessId: byProcessId
    }
  });
})(window);
