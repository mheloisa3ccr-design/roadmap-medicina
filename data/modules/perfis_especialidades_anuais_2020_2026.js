/**
 * perfis_especialidades_anuais_2020_2026.js
 * Catálogo anual completo de todas as 55 especialidades reconhecidas (CFM/CNRM) +
 * 8 Áreas de Atuação Pediátricas R+ (63 perfis individuais), com perfil demográfico,
 * tempo até aprovação, faixa etária, séries nacionais, recortes estaduais e comparativo
 * pelos grandes processos seletivos (2020–2027).
 *
 * Gerado automaticamente por scripts/12_build_specialty_profiles.py
 * Compatível estritamente com ES2017 (Safari iOS 12+ / macOS WebKit).
 */
(function (global) {
  "use strict";
  var R = global.StudyRoadmap;
  if (!R || typeof R.registerResidencyObservatory !== "function") return;
  var specialtyDemographicsMeta = {
    source: "Demografia Médica no Brasil (FMUSP/AMB/MS 2023–2025), CNRM/MEC, CFM Res. 2.330/2023–2.472/2026 & Editais Oficiais 2020–2027",
    totalProfiles: 63,
    cfmRecognizedSpecialtiesCount: 55,
    pediatricExpertiseAreasCount: 8,
    timeToPassGlobalDMB: "Até 1 ano: 51,5% | Até 2 anos: 22,1% | Até 3 anos: 12,5% | Até 5 anos: 9,2% | >5 anos: 4,7%",
    ageGlobalDMB: "R1 Acesso Direto: concentração 24–29 anos | Média global de residentes (R1–R5): 29–31 anos | Média geral médicos Brasil: 44,5–44,8 anos"
  };
  var specialtyProfilesCatalog = [
  {
    "id": "clinica_medica",
    "name": "Clínica Médica",
    "category": "ad_clinica",
    "categoryLabel": "Acesso Direto · Clínica",
    "modality": "Acesso Direto",
    "duration": "2 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Entre as especialidades com menor média etária no país (DMB 2023/2025)",
      "genderShare": "Participação feminina crescente (~50–55%+ entre novos residentes; DMB 2025)",
      "occupancyAndIdleness": "Ocupação >90% nas capitais (1.100 vagas no ENARE 2026); maior rotatividade ocorre em hospitais do interior por desistências em cascata ou ida a plantões.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: 13,17 c/v (5.282/401); FUVEST/USP: 19,50 c/v (1.014/52)",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: 12,29 c/v (7.557/615); USP-SP: 19,81 c/v (1.129/57)",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: 12,20 c/v (13.425/1.100) | USP-SP 2026: 20,91 c/v (1.192/57)",
        "tendencia": "Ocupação >90% nas capitais (1.100 vagas no ENARE 2026); maior rotatividade ocorre em hospitais do interior por desistências em cascata ou ida a plantões."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "13,17 c/v (5.282/401)",
        "y2025": "12,29 c/v (7.557/615)",
        "y2026": "12,20 c/v (13.425/1.100)",
        "y2027": "Edital anual vigente",
        "vagasObs": "1.100 vagas (2026) · 13.425 inscritos nacionais em 2026"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "19,50 c/v (1.014/52)",
        "y2025": "19,81 c/v (1.129/57)",
        "y2026": "20,91 c/v (1.192/57)",
        "y2027": "Edital anual vigente",
        "vagasObs": "57 vagas (HC-FMUSP) · Principal porta clínica do HC-FMUSP"
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "~9,5–11 c/v (>240v)",
        "y2025": "~11–13 c/v",
        "y2026": "~12–14 c/v (~300+v)",
        "y2027": "Edital anual vigente",
        "vagasObs": "~300+ vagas · Maior oferta estadual conjunta de Clínica Médica"
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "~15,3 c/v",
        "y2025": "18,11 c/v (634/35)",
        "y2026": "15,54 c/v (575/37)",
        "y2027": "Edital anual vigente",
        "vagasObs": "37 vagas (2026) · Estabilidade com ampliação para 37 vagas"
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "14,29 c/v (710/49)",
        "y2025": "18,54 c/v (890/48)",
        "y2026": "17,40 c/v (905/52)",
        "y2027": "Edital anual vigente",
        "vagasObs": "52 vagas (2026) · Mais de 900 candidatos em 2026"
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "~14,0 c/v",
        "y2025": "14,36 c/v (517/36)",
        "y2026": "15,00 c/v (510/34)",
        "y2027": "Edital anual vigente",
        "vagasObs": "34 vagas (2026) · Alta estabilidade no interior paulista"
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "~50 c/v",
        "y2025": "~55–60 c/v",
        "y2026": "~55–60+ c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "Quadro HIAE AD · Exige 2ª fase prática OSCE"
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "~30 c/v",
        "y2025": "~30 c/v",
        "y2026": "~30+ c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "Quadro HUPE-UERJ · Maior procura pública do RJ"
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "~16–18 c/v",
        "y2025": "~16–18 c/v",
        "y2026": "~16–18+ c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "Quadro HCPA/UFRGS · Referência federal do Sul"
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Clínica Médica (Acesso Direto · 2 anos):\n\nPrincipal porta de entrada clínica e pré-requisito para Cardiologia, Pneumologia, Endocrinologia, Nefrologia, Gastro, Onco, Hemato e Reumato.\n\n2) Ocupação & Risco de Ociosidade:\n\nOcupação >90% nas capitais (1.100 vagas no ENARE 2026); maior rotatividade ocorre em hospitais do interior por desistências em cascata ou ida a plantões.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "mfc",
    "name": "Medicina de Família e Comunidade (MFC)",
    "category": "ad_clinica",
    "categoryLabel": "Acesso Direto · Clínica / APS",
    "modality": "Acesso Direto",
    "duration": "2 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Entre as especialidades mais jovens do Brasil segundo a DMB",
      "genderShare": "Maioria feminina entre residentes recentes (DMB 2023/2025)",
      "occupancyAndIdleness": "Ociosidade histórica nacional ~44–50% fora das capitais (CNRM/DMB); porém no ENARE 2026 saltou de 3,07 para 7,82 c/v impulsionada pelo bônus de 10% e ENAMED.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: 3,07 c/v (1.067/347); FUVEST/USP: 10,70 c/v (107/10)",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: 4,28 c/v (2.484/581); USP-SP: 8,90 c/v (89/10)",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: 7,82 c/v (7.774/994) | USP-SP 2026: 11,50 c/v (115/10)",
        "tendencia": "Ociosidade histórica nacional ~44–50% fora das capitais (CNRM/DMB); porém no ENARE 2026 saltou de 3,07 para 7,82 c/v impulsionada pelo bônus de 10% e ENAMED."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "MFC apresenta vagas recorrentes de incentivo em Palmas/Manaus/Belém.",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "3,07 c/v (1.067/347)",
        "y2025": "4,28 c/v (2.484/581)",
        "y2026": "7,82 c/v (7.774/994)",
        "y2027": "Edital anual vigente",
        "vagasObs": "994 vagas (2026) · Salto de 3,07 → 7,82 c/v impulsionado pelo ENAMED e bônus de 10%"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "10,70 c/v (107/10)",
        "y2025": "8,90 c/v (89/10)",
        "y2026": "11,50 c/v (115/10)",
        "y2027": "Edital anual vigente",
        "vagasObs": "10 vagas (HC-FMUSP) · Altíssima ocupação frente à média nacional de ~44–50% ociosidade"
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Medicina de Família e Comunidade (MFC) (Acesso Direto · 2 anos):\n\nEstratégica na APS e fortemente impulsionada em processos seletivos pelo bônus adicional de 10% (quando cumpridos requisitos CNRM) e complementações municipais (SMS-Rio, Floripa, Palmas).\n\n2) Ocupação & Risco de Ociosidade:\n\nOciosidade histórica nacional ~44–50% fora das capitais (CNRM/DMB); porém no ENARE 2026 saltou de 3,07 para 7,82 c/v impulsionada pelo bônus de 10% e ENAMED.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "dermatologia",
    "name": "Dermatologia",
    "category": "ad_clinica",
    "categoryLabel": "Acesso Direto · Clínica",
    "modality": "Acesso Direto",
    "duration": "3 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global RM): 51,5% ingressam em até 1 ano pós-formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; 4,7% após >5 anos.\n\nParticularidade desta especialidade de altíssima seletividade (>25–70 c/v): não há dado oficial nominal divulgado por banca isolando o tempo médio de preparação em anos (N/D oficial isolado por especialidade), mas a alta concentração de inscritos por poucas vagas eleva historicamente a proporção de re-candidatos com 2 ou mais ciclos.",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Entrada precoce altamente competitiva (24–29 anos), com forte presença de re-candidatos",
      "genderShare": "~78% a 80,6% de mulheres (especialidade mais feminizada do Brasil; DMB)",
      "occupancyAndIdleness": "Ocupação virtualmente de 100% em todo o país (praticamente zero ociosidade).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: ~30+ c/v",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: ~32,2 c/v (~3.477 / 108v); USP-SP: 45,20 c/v",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~32,2 c/v | USP-SP 2026: 48,60 c/v (486 / 10v) | USP-SP 2027: 46,25 c/v (555 / 12v)",
        "tendencia": "Ocupação virtualmente de 100% em todo o país (praticamente zero ociosidade)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; ocupação elevada mesmo em polos do interior.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "~30+ c/v",
        "y2025": "~32,2 c/v (~3.477 / 108v)",
        "y2026": "~32,2 c/v",
        "y2027": "Ver ciclo vigente",
        "vagasObs": "~108 vagas nacionais · 2ª especialidade mais disputada do ENARE"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "45,20 c/v",
        "y2026": "48,60 c/v (486 / 10v)",
        "y2027": "46,25 c/v (555 / 12v)",
        "vagasObs": "10–12 vagas (HC-FMUSP) · Acima de 45 c/v em todos os ciclos recentes"
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "Alta disputa (>35+ c/v ref.)",
        "y2027": "Edital SES-SP",
        "vagasObs": "Vagas estaduais limitadas · Disputa acirrada no leilão de alocação"
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "~48,0 c/v",
        "y2025": "54,20 c/v (271 / 5v)",
        "y2026": "48,80 c/v (244 / 5v)",
        "y2027": "Edital anual vigente",
        "vagasObs": "5 vagas anuais · Lidera concorrência clínica na UNICAMP"
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "39,38 c/v (315/8)",
        "y2025": "47,50 c/v (380/8)",
        "y2026": "46,25 c/v (370/8)",
        "y2027": "Edital anual vigente",
        "vagasObs": "8 vagas anuais · Série consolidada acima de 46 c/v em 2025–2026"
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "~32,0 c/v",
        "y2025": "34,17 c/v (205/6)",
        "y2026": "34,67 c/v (208/6)",
        "y2027": "Edital anual vigente",
        "vagasObs": "6 vagas anuais · Concorrência sustentada acima de 34 c/v no HCFMRP"
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Dermatologia (Acesso Direto · 3 anos):\n\nConsistente no Top 3 nacional de concorrência em Acesso Direto: ~32,2 c/v no ENARE, ~46–48,6 c/v na USP-SP e ~48,8–54,2 c/v na UNICAMP.\n\n2) Ocupação & Risco de Ociosidade:\n\nOcupação virtualmente de 100% em todo o país (praticamente zero ociosidade).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "neurologia",
    "name": "Neurologia",
    "category": "ad_clinica",
    "categoryLabel": "Acesso Direto · Clínica",
    "modality": "Acesso Direto",
    "duration": "3 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Faixa jovem-adulta concentrada em R1 (24–29 anos)",
      "genderShare": "Distribuição equilibrada com crescimento feminino entre novos ingressantes",
      "occupancyAndIdleness": "Alta taxa de preenchimento (>95% nos grandes centros).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: ~23,4–24,4 c/v (~2.463 / ~100v)",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~23,4–24,4 c/v | USP-SP 2026: 24,18 c/v (411 / 17v) | USP-SP 2027: 22,06 c/v (397 / 18v)",
        "tendencia": "Alta taxa de preenchimento (>95% nos grandes centros)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "~23,4–24,4 c/v (~2.463 / ~100v)",
        "y2026": "~23,4–24,4 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "~100+ vagas nacionais · Líder de procura entre especialidades clínicas específicas de Acesso Direto"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "24,18 c/v (411 / 17v)",
        "y2027": "22,06 c/v (397 / 18v)",
        "vagasObs": "17–18 vagas (HC-FMUSP) · Forte procura acadêmica e ambulatorial"
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "41,42 c/v (497 / 12v)",
        "y2026": "38,12 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "12 vagas (2025) · Mais de 38 c/v no SUS-SP"
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "29,38 c/v (235 / 8v)",
        "y2026": "33,14 c/v (232 / 7v)",
        "y2027": "Edital anual vigente",
        "vagasObs": "7–8 vagas · Elevação em 2026 com redução de 1 vaga"
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "~37 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "Quadro EPM/UNIFESP · Alta densidade na Escola Paulista de Medicina"
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Neurologia (Acesso Direto · 3 anos):\n\nLidera a concorrência entre as especialidades clínicas específicas de 3 anos (~23,4–24,4 c/v no ENARE; 38–41 c/v no SUS-SP; 22–24 c/v na USP-SP).\n\n2) Ocupação & Risco de Ociosidade:\n\nAlta taxa de preenchimento (>95% nos grandes centros).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "psiquiatria",
    "name": "Psiquiatria",
    "category": "ad_clinica",
    "categoryLabel": "Acesso Direto · Clínica",
    "modality": "Acesso Direto",
    "duration": "3 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global RM): 51,5% ingressam em até 1 ano pós-formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; 4,7% após >5 anos.\n\nParticularidade desta especialidade de altíssima seletividade (>25–70 c/v): não há dado oficial nominal divulgado por banca isolando o tempo médio de preparação em anos (N/D oficial isolado por especialidade), mas a alta concentração de inscritos por poucas vagas eleva historicamente a proporção de re-candidatos com 2 ou mais ciclos.",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Forte procura por recém-formados e profissionais buscando transição de área",
      "genderShare": "Crescimento acelerado da participação feminina (DMB 2025)",
      "occupancyAndIdleness": "Ocupação próxima de 100%; salto estrutural de demanda desde 2020.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: ~25,8 c/v (~6.745 / 261v); USP-SP: 35,50 c/v",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~25,8 c/v | USP-SP 2026: 40,61 c/v (731 / 18v) | USP-SP 2027: 36,25 c/v (725 / 20v)",
        "tendencia": "Ocupação próxima de 100%; salto estrutural de demanda desde 2020."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; ocupação elevada mesmo em polos do interior.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "~25,8 c/v (~6.745 / 261v)",
        "y2026": "~25,8 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "~261 vagas nacionais · Uma das especialidades que mais cresceram em procura no pós-pandemia"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "35,50 c/v",
        "y2026": "40,61 c/v (731 / 18v)",
        "y2027": "36,25 c/v (725 / 20v)",
        "vagasObs": "18–20 vagas (IPq-FMUSP) · Mais de 720 inscritos anuais no IPq"
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "28,56 c/v (2.199 / 77v)",
        "y2026": "33,81 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "77 vagas (2025) · Alta procura com mais de 2.199 inscritos em 2025"
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "48,38 c/v (387 / 8v)",
        "y2026": "43,00 c/v (344 / 8v)",
        "y2027": "Edital anual vigente",
        "vagasObs": "8 vagas anuais · Concorrência >40 c/v sustentada"
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "37,1 c/v",
        "y2026": "36,8 c/v (552 / 15v)",
        "y2027": "Edital anual vigente",
        "vagasObs": "15 vagas (2026) · Estabilidade elevada na EPM"
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Psiquiatria (Acesso Direto · 3 anos):\n\nUma das maiores ascensões da década: ~25,8 c/v no ENARE (6.745 inscritos), ~33,8 c/v no SUS-SP e >40 c/v em USP-SP e UNICAMP.\n\n2) Ocupação & Risco de Ociosidade:\n\nOcupação próxima de 100%; salto estrutural de demanda desde 2020.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "infectologia",
    "name": "Infectologia",
    "category": "ad_clinica",
    "categoryLabel": "Acesso Direto · Clínica",
    "modality": "Acesso Direto",
    "duration": "3 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Faixa R1 padrão (24–29 anos)",
      "genderShare": "Maioria feminina leve a moderada entre residentes",
      "occupancyAndIdleness": "Ocupação moderada a alta em capitais/HUs (~4,3–4,5 c/v no ENARE); maior atração pós-pandemia em centros como USP-SP (9–10,6 c/v) e Fiocruz/Emílio Ribas.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: ~4,3–4,5 c/v",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~4,3–4,5 c/v | USP-SP 2026: 9,00 c/v (72 / 8v) | USP-SP 2027: 10,63 c/v (85 / 8v)",
        "tendencia": "Ocupação moderada a alta em capitais/HUs (~4,3–4,5 c/v no ENARE); maior atração pós-pandemia em centros como USP-SP (9–10,6 c/v) e Fiocruz/Emílio Ribas."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "~4,3–4,5 c/v",
        "y2026": "~4,3–4,5 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "Quadro ENARE nacional · Concorrência moderada com alta absorção em hospitais universitários"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "9,00 c/v (72 / 8v)",
        "y2027": "10,63 c/v (85 / 8v)",
        "vagasObs": "8 vagas (HC-FMUSP) · Disputa na USP supera o dobro da média nacional"
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Infectologia (Acesso Direto · 3 anos):\n\nCombina medicina interna complexa, controle de infecção hospitalar (CCIH) e medicina tropical.\n\n2) Ocupação & Risco de Ociosidade:\n\nOcupação moderada a alta em capitais/HUs (~4,3–4,5 c/v no ENARE); maior atração pós-pandemia em centros como USP-SP (9–10,6 c/v) e Fiocruz/Emílio Ribas.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "radiologia",
    "name": "Radiologia e Diagnóstico por Imagem",
    "category": "ad_clinica",
    "categoryLabel": "Acesso Direto · Diagnóstica",
    "modality": "Acesso Direto",
    "duration": "3 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Faixa etária jovem-adulta na entrada",
      "genderShare": "Predomínio masculino histórico em redução nas coortes recentes",
      "occupancyAndIdleness": "Ocupação elevada (>90%); ~16,2–19,6 c/v no ENARE, ~20–23 c/v em SUS-SP/UNICAMP e ~20,4 c/v na USP-SP (2027).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: ~16,2–19,6 c/v",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~16,2–19,6 c/v | USP-SP 2026: 16,50 c/v (396 / 24v) | USP-SP 2027: 20,42 c/v (490 / 24v)",
        "tendencia": "Ocupação elevada (>90%); ~16,2–19,6 c/v no ENARE, ~20–23 c/v em SUS-SP/UNICAMP e ~20,4 c/v na USP-SP (2027)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "~16,2–19,6 c/v",
        "y2026": "~16,2–19,6 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "Quadro ENARE nacional · Alta procura intermediária por qualidade de vida e diagnóstico"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "16,50 c/v (396 / 24v)",
        "y2027": "20,42 c/v (490 / 24v)",
        "vagasObs": "24 vagas (InRad-FMUSP) · Subida de 16,5 para 20,4 c/v em 2027"
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "20,50 c/v (984 / 48v)",
        "y2026": "23,12 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "48 vagas (2025) · Acima de 20 c/v em ambas as edições"
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "19,25 c/v (154 / 8v)",
        "y2026": "21,43 c/v (150 / 7v)",
        "y2027": "Edital anual vigente",
        "vagasObs": "7–8 vagas · Demanda firme ~20 c/v"
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Radiologia e Diagnóstico por Imagem (Acesso Direto · 3 anos):\n\nDemanda sustentada pela integração com radiologia intervencionista, USG e telerradiologia.\n\n2) Ocupação & Risco de Ociosidade:\n\nOcupação elevada (>90%); ~16,2–19,6 c/v no ENARE, ~20–23 c/v em SUS-SP/UNICAMP e ~20,4 c/v na USP-SP (2027).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "med_emergencia",
    "name": "Medicina de Emergência",
    "category": "ad_clinica",
    "categoryLabel": "Acesso Direto · Clínica / Urgência",
    "modality": "Acesso Direto",
    "duration": "3 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Uma das especialidades mais jovens do país em idade média (DMB 2025)",
      "genderShare": "Equilíbrio crescente com perfil dinâmico de plantões",
      "occupancyAndIdleness": "Concorrência nacional acessível (~3,7–4,0 c/v no ENARE; 6,54–7,90 c/v na USP-SP); vagas em expansão institucional no país.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: ~3,7–4,0 c/v",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~3,7–4,0 c/v | USP-SP 2026: 6,54 c/v (157 / 24v) | USP-SP 2027: 7,90 c/v (166 / 21v)",
        "tendencia": "Concorrência nacional acessível (~3,7–4,0 c/v no ENARE; 6,54–7,90 c/v na USP-SP); vagas em expansão institucional no país."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "~3,7–4,0 c/v",
        "y2026": "~3,7–4,0 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "Quadro ENARE nacional · Especialidade jovem em expansão no país"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "6,54 c/v (157 / 24v)",
        "y2027": "7,90 c/v (166 / 21v)",
        "vagasObs": "21–24 vagas (HC-FMUSP) · Maior oferta recente em emergência acadêmica"
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Medicina de Emergência (Acesso Direto · 3 anos):\n\nReconhecida como especialidade autônoma recente (2015); alta taxa de inserção imediata pós-formatura (muitos aprovados com <=1 ano de formado).\n\n2) Ocupação & Risco de Ociosidade:\n\nConcorrência nacional acessível (~3,7–4,0 c/v no ENARE; 6,54–7,90 c/v na USP-SP); vagas em expansão institucional no país.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "med_intensiva",
    "name": "Medicina Intensiva",
    "category": "ad_clinica",
    "categoryLabel": "Acesso Direto · Clínica / UTI",
    "modality": "Acesso Direto",
    "duration": "3 anos (ou R+ equivalente)",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Faixa jovem-adulta (24–30 anos no Acesso Direto)",
      "genderShare": "Distribuição mista com leve predomínio masculino em coortes mais antigas",
      "occupancyAndIdleness": "Ocupação ~85–95% em grandes centros (~4,3–4,9 c/v no ENARE; ~8,8–9,8 c/v na USP-SP); vagas em expansão.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: ~4,3–4,9 c/v",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~4,3–4,9 c/v | USP-SP 2026: 8,80 c/v (88 / 10v) | USP-SP 2027: 9,80 c/v (98 / 10v)",
        "tendencia": "Ocupação ~85–95% em grandes centros (~4,3–4,9 c/v no ENARE; ~8,8–9,8 c/v na USP-SP); vagas em expansão."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "~4,3–4,9 c/v",
        "y2026": "~4,3–4,9 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "Quadro ENARE nacional · Consolidada como Acesso Direto com demanda estável"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "8,80 c/v (88 / 10v)",
        "y2027": "9,80 c/v (98 / 10v)",
        "vagasObs": "10 vagas (HC-FMUSP) · Quase 10 candidatos por vaga em 2027"
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Medicina Intensiva (Acesso Direto · 3 anos (ou R+ equivalente)):\n\nConsolidada em Acesso Direto de 3 anos (além de fluxos R+); forte demanda hospitalar nacional.\n\n2) Ocupação & Risco de Ociosidade:\n\nOcupação ~85–95% em grandes centros (~4,3–4,9 c/v no ENARE; ~8,8–9,8 c/v na USP-SP); vagas em expansão.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "patologia",
    "name": "Patologia",
    "category": "ad_clinica",
    "categoryLabel": "Acesso Direto · Diagnóstica",
    "modality": "Acesso Direto",
    "duration": "3 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Faixa etária heterogênea (recém-formados e transição de carreira)",
      "genderShare": "Participação feminina relevante (~55–65%)",
      "occupancyAndIdleness": "Ociosidade nacional média de ~30% (CNRM/DMB) fora de centros de referência, embora no HC-FMUSP atinja 14,0–16,56 c/v e A.C.Camargo/HSL mantenham alta procura.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado | USP-SP 2026: 14,00 c/v (126 / 9v) | USP-SP 2027: 16,56 c/v (149 / 9v)",
        "tendencia": "Ociosidade nacional média de ~30% (CNRM/DMB) fora de centros de referência, embora no HC-FMUSP atinja 14,0–16,56 c/v e A.C.Camargo/HSL mantenham alta procura."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "14,00 c/v (126 / 9v)",
        "y2027": "16,56 c/v (149 / 9v)",
        "vagasObs": "9 vagas (HC-FMUSP) · Alta procura no HC contrastando com ~30% ociosidade nacional"
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Patologia (Acesso Direto · 3 anos):\n\nEssencial para diagnóstico oncológico e patologia molecular; forte discrepância entre centros de ponta (SP/RJ/RS) e programas periféricos.\n\n2) Ocupação & Risco de Ociosidade:\n\nOciosidade nacional média de ~30% (CNRM/DMB) fora de centros de referência, embora no HC-FMUSP atinja 14,0–16,56 c/v e A.C.Camargo/HSL mantenham alta procura.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "patologia_clinica",
    "name": "Patologia Clínica / Medicina Laboratorial",
    "category": "ad_clinica",
    "categoryLabel": "Acesso Direto · Diagnóstica",
    "modality": "Acesso Direto",
    "duration": "3 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Entre as especialidades com idade média mais elevada entre ativos no país (DMB)",
      "genderShare": "Distribuição equilibrada entre sexos",
      "occupancyAndIdleness": "Maior índice de ociosidade do sistema nacional CNRM (>70% das vagas sem preenchimento segundo painéis MEC/DMB), concentrando ocupação real em poucos serviços (USP/UNIFESP/Einstein/HCPA).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Maior índice de ociosidade do sistema nacional CNRM (>70% das vagas sem preenchimento segundo painéis MEC/DMB), concentrando ocupação real em poucos serviços (USP/UNIFESP/Einstein/HCPA)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Patologia Clínica / Medicina Laboratorial (Acesso Direto · 3 anos):\n\nApesar de estratégica na gestão laboratorial, sofre baixa atratividade entre recém-formados frente às áreas assistenciais.\n\n2) Ocupação & Risco de Ociosidade:\n\nMaior índice de ociosidade do sistema nacional CNRM (>70% das vagas sem preenchimento segundo painéis MEC/DMB), concentrando ocupação real em poucos serviços (USP/UNIFESP/Einstein/HCPA).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "genetica_medica",
    "name": "Genética Médica",
    "category": "ad_clinica",
    "categoryLabel": "Acesso Direto · Clínica / Genômica",
    "modality": "Acesso Direto",
    "duration": "3 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Ingresso jovem-adulto focado em perfil acadêmico/pesquisa",
      "genderShare": "Forte presença feminina (DMB)",
      "occupancyAndIdleness": "Pouquíssimas vagas no país (ex.: 5 vagas/ano na USP-SP com 11,6→15,2 c/v; destaque também em HCPA/UFRGS, IFF/Fiocruz e UNICAMP).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado | USP-SP 2026: 11,60 c/v (58 / 5v) | USP-SP 2027: 15,20 c/v (76 / 5v)",
        "tendencia": "Pouquíssimas vagas no país (ex.: 5 vagas/ano na USP-SP com 11,6→15,2 c/v; destaque também em HCPA/UFRGS, IFF/Fiocruz e UNICAMP)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "11,60 c/v (58 / 5v)",
        "y2027": "15,20 c/v (76 / 5v)",
        "vagasObs": "5 vagas (HC-FMUSP) · Salto de 11,6 para 15,2 c/v em 2027"
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Genética Médica (Acesso Direto · 3 anos):\n\nCrescimento de interesse impulsionado por medicina de precisão, oncogenética e terapias gênicas.\n\n2) Ocupação & Risco de Ociosidade:\n\nPouquíssimas vagas no país (ex.: 5 vagas/ano na USP-SP com 11,6→15,2 c/v; destaque também em HCPA/UFRGS, IFF/Fiocruz e UNICAMP).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "medicina_nuclear",
    "name": "Medicina Nuclear",
    "category": "ad_clinica",
    "categoryLabel": "Acesso Direto · Diagnóstica / Terapia",
    "modality": "Acesso Direto",
    "duration": "3 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Idade média intermediária na categoria",
      "genderShare": "Predomínio masculino discreto",
      "occupancyAndIdleness": "Ociosidade nacional >50% em polos regionais (CNRM/DMB); na USP-SP subiu de 4,40 (2026) para 11,50 c/v (2027).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado | USP-SP 2026: 4,40 c/v (22 / 5v) | USP-SP 2027: 11,50 c/v (46 / 4v)",
        "tendencia": "Ociosidade nacional >50% em polos regionais (CNRM/DMB); na USP-SP subiu de 4,40 (2026) para 11,50 c/v (2027)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "4,40 c/v (22 / 5v)",
        "y2027": "11,50 c/v (46 / 4v)",
        "vagasObs": "4–5 vagas (InRad/ICESP) · Salto de 4,40 para 11,50 c/v em 2027; ociosidade nacional >50% fora de grandes centros"
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Medicina Nuclear (Acesso Direto · 3 anos):\n\nNicho altamente tecnológico (PET-CT, teranóstica oncológica), concentrado em grandes capitais.\n\n2) Ocupação & Risco de Ociosidade:\n\nOciosidade nacional >50% em polos regionais (CNRM/DMB); na USP-SP subiu de 4,40 (2026) para 11,50 c/v (2027).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "radioterapia",
    "name": "Radioterapia",
    "category": "ad_clinica",
    "categoryLabel": "Acesso Direto · Oncológica",
    "modality": "Acesso Direto",
    "duration": "4 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Ingresso jovem-adulto (24–30 anos)",
      "genderShare": "Distribuição mista",
      "occupancyAndIdleness": "Ociosidade nacional >50% fora dos centros oncológicos principais; no ICESP/USP-SP saltou de 5,40 (2026) para 11,20 c/v (2027), com oferta também em INCA e A.C.Camargo.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado | USP-SP 2026: 5,40 c/v (27 / 5v) | USP-SP 2027: 11,20 c/v (56 / 5v)",
        "tendencia": "Ociosidade nacional >50% fora dos centros oncológicos principais; no ICESP/USP-SP saltou de 5,40 (2026) para 11,20 c/v (2027), com oferta também em INCA e A.C.Camargo."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "5,40 c/v (27 / 5v)",
        "y2027": "11,20 c/v (56 / 5v)",
        "vagasObs": "5 vagas (ICESP-FMUSP) · Mais que dobrou c/v no ICESP em 2027; ociosidade nacional >50% em centros menores"
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Radioterapia (Acesso Direto · 4 anos):\n\nDuração ampliada (4 anos) concentrada em grandes parques tecnológicos oncológicos.\n\n2) Ocupação & Risco de Ociosidade:\n\nOciosidade nacional >50% fora dos centros oncológicos principais; no ICESP/USP-SP saltou de 5,40 (2026) para 11,20 c/v (2027), com oferta também em INCA e A.C.Camargo.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "med_fisica_reab",
    "name": "Medicina Física e Reabilitação (Fisiatria)",
    "category": "ad_clinica",
    "categoryLabel": "Acesso Direto · Reabilitação",
    "modality": "Acesso Direto",
    "duration": "3 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Perfil equilibrado",
      "genderShare": "Participação feminina expressiva",
      "occupancyAndIdleness": "Oferta muito restrita no país (destaques: IMREA/HC-FMUSP, UNIFESP, Rede Sarah e HCPA); séries isoladas por área: N/D oficial consolidado.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Oferta muito restrita no país (destaques: IMREA/HC-FMUSP, UNIFESP, Rede Sarah e HCPA); séries isoladas por área: N/D oficial consolidado."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Medicina Física e Reabilitação (Fisiatria) (Acesso Direto · 3 anos):\n\nAtuação em neurorreabilitação, medicina da dor, órteses e reabilitação musculoesquelética.\n\n2) Ocupação & Risco de Ociosidade:\n\nOferta muito restrita no país (destaques: IMREA/HC-FMUSP, UNIFESP, Rede Sarah e HCPA); séries isoladas por área: N/D oficial consolidado.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "medicina_trabalho",
    "name": "Medicina do Trabalho",
    "category": "ad_clinica",
    "categoryLabel": "Acesso Direto · Saúde Ocupacional",
    "modality": "Acesso Direto",
    "duration": "2 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Entre as especialidades com maior idade média entre profissionais ativos (DMB)",
      "genderShare": "Predomínio masculino histórico diminuindo",
      "occupancyAndIdleness": "Vagas CNRM restritas (ex.: HC-FMUSP, UFMG, UFRGS); parte expressiva dos títulos no Brasil advém de cursos de pós-graduação + prova AMB/ANAMT.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Vagas CNRM restritas (ex.: HC-FMUSP, UFMG, UFRGS); parte expressiva dos títulos no Brasil advém de cursos de pós-graduação + prova AMB/ANAMT."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Medicina do Trabalho (Acesso Direto · 2 anos):\n\nForte presença médica na saúde corporativa, perícia trabalhista e ergonomia.\n\n2) Ocupação & Risco de Ociosidade:\n\nVagas CNRM restritas (ex.: HC-FMUSP, UFMG, UFRGS); parte expressiva dos títulos no Brasil advém de cursos de pós-graduação + prova AMB/ANAMT.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "medicina_preventiva",
    "name": "Medicina Preventiva e Social",
    "category": "ad_clinica",
    "categoryLabel": "Acesso Direto · Saúde Coletiva",
    "modality": "Acesso Direto",
    "duration": "2 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Faixa etária geral tradicionalmente mais elevada entre ativos, embora atraia jovens interessados em gestão/epidemiologia",
      "genderShare": "Forte presença feminina (~55–65%)",
      "occupancyAndIdleness": "Alta ociosidade CNRM em programas pouco estruturados (~50%+ em painéis DMB); referência sólida em USP-SP, UNICAMP, UNIFESP, UFRJ e FIOCRUZ.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Alta ociosidade CNRM em programas pouco estruturados (~50%+ em painéis DMB); referência sólida em USP-SP, UNICAMP, UNIFESP, UFRJ e FIOCRUZ."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Medicina Preventiva e Social (Acesso Direto · 2 anos):\n\nFoco em epidemiologia, vigilância sanitária, administração em saúde e políticas públicas.\n\n2) Ocupação & Risco de Ociosidade:\n\nAlta ociosidade CNRM em programas pouco estruturados (~50%+ em painéis DMB); referência sólida em USP-SP, UNICAMP, UNIFESP, UFRJ e FIOCRUZ.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "medicina_esportiva",
    "name": "Medicina do Exercício e do Esporte",
    "category": "ad_clinica",
    "categoryLabel": "Acesso Direto · Clínica",
    "modality": "Acesso Direto",
    "duration": "3 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Ingresso majoritariamente jovem-adulto (24–30 anos)",
      "genderShare": "Predomínio masculino histórico em queda",
      "occupancyAndIdleness": "Pequeníssimo número de programas CNRM no Brasil (HC-FMUSP, UNIFESP, HSPE/IAMSPE, HCPA); relação c/v elevada por escassez de vagas (série isolada: N/D oficial).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Pequeníssimo número de programas CNRM no Brasil (HC-FMUSP, UNIFESP, HSPE/IAMSPE, HCPA); relação c/v elevada por escassez de vagas (série isolada: N/D oficial)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Medicina do Exercício e do Esporte (Acesso Direto · 3 anos):\n\nGrande procura privada; exigência rigorosa de preparação para pouquíssimas vagas anuais.\n\n2) Ocupação & Risco de Ociosidade:\n\nPequeníssimo número de programas CNRM no Brasil (HC-FMUSP, UNIFESP, HSPE/IAMSPE, HCPA); relação c/v elevada por escassez de vagas (série isolada: N/D oficial).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "medicina_legal",
    "name": "Medicina Legal e Perícia Médica",
    "category": "ad_clinica",
    "categoryLabel": "Acesso Direto · Pericial",
    "modality": "Acesso Direto",
    "duration": "2 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Com frequência atrai médicos já inseridos ou em busca de concursos públicos periciais",
      "genderShare": "Equilíbrio crescente",
      "occupancyAndIdleness": "Poucos programas CNRM no país (ex.: HC-FMUSP, UNICAMP, UFRJ); grande parcela ingressa via concursos estaduais de IML + prova AMB/ABMLPM.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Poucos programas CNRM no país (ex.: HC-FMUSP, UNICAMP, UFRJ); grande parcela ingressa via concursos estaduais de IML + prova AMB/ABMLPM."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Medicina Legal e Perícia Médica (Acesso Direto · 2 anos):\n\nAtuação em patologia forense, perícias cíveis/previdenciárias e medicina legal.\n\n2) Ocupação & Risco de Ociosidade:\n\nPoucos programas CNRM no país (ex.: HC-FMUSP, UNICAMP, UFRJ); grande parcela ingressa via concursos estaduais de IML + prova AMB/ABMLPM.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "medicina_trafego",
    "name": "Medicina de Tráfego",
    "category": "ad_clinica",
    "categoryLabel": "Acesso Direto · Pericial / Mobilidade",
    "modality": "Acesso Direto",
    "duration": "2 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Média etária acima de 45 anos no estoque nacional (DMB)",
      "genderShare": "Predomínio masculino histórico",
      "occupancyAndIdleness": "Ociosidade/escassez de PRMs ativos (~50–70%+ sem preenchimento nos raros programas CNRM); titulação majoritariamente via AMB/ABRAMET.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Ociosidade/escassez de PRMs ativos (~50–70%+ sem preenchimento nos raros programas CNRM); titulação majoritariamente via AMB/ABRAMET."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Medicina de Tráfego (Acesso Direto · 2 anos):\n\nPraticada sobretudo via exames de aptidão para condução veicular e mobilidade segura.\n\n2) Ocupação & Risco de Ociosidade:\n\nOciosidade/escassez de PRMs ativos (~50–70%+ sem preenchimento nos raros programas CNRM); titulação majoritariamente via AMB/ABRAMET.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "acupuntura",
    "name": "Acupuntura",
    "category": "ad_clinica",
    "categoryLabel": "Acesso Direto · Clínica / Dor",
    "modality": "Acesso Direto",
    "duration": "2 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Perfil etário mais maduro no estoque nacional",
      "genderShare": "Forte presença feminina",
      "occupancyAndIdleness": "Pouquíssimas vagas CNRM no Brasil (HC-FMUSP, UNIFESP, HSPE); titulação também relevante pela via AMB/CMBA.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Pouquíssimas vagas CNRM no Brasil (HC-FMUSP, UNIFESP, HSPE); titulação também relevante pela via AMB/CMBA."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Acupuntura (Acesso Direto · 2 anos):\n\nForte atuação ambulatorial no manejo de dor crônica e reabilitação integrativa.\n\n2) Ocupação & Risco de Ociosidade:\n\nPouquíssimas vagas CNRM no Brasil (HC-FMUSP, UNIFESP, HSPE); titulação também relevante pela via AMB/CMBA.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "homeopatia",
    "name": "Homeopatia",
    "category": "ad_clinica",
    "categoryLabel": "Acesso Direto · Clínica",
    "modality": "Acesso Direto",
    "duration": "2 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Uma das especialidades com maior idade média entre médicos ativos no Brasil (DMB)",
      "genderShare": "Distribuição mista",
      "occupancyAndIdleness": "Oferta residual de PRMs CNRM ativos no país; titulação tradicionalmente via sociedade/AMB (AMHB).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Oferta residual de PRMs CNRM ativos no país; titulação tradicionalmente via sociedade/AMB (AMHB)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Homeopatia (Acesso Direto · 2 anos):\n\nBaixa participação quantitativa no total nacional de vagas R1 do SUS/ENARE.\n\n2) Ocupação & Risco de Ociosidade:\n\nOferta residual de PRMs CNRM ativos no país; titulação tradicionalmente via sociedade/AMB (AMHB).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "neurocirurgia",
    "name": "Neurocirurgia",
    "category": "ad_cirurgica",
    "categoryLabel": "Acesso Direto · Cirúrgica",
    "modality": "Acesso Direto",
    "duration": "5 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global RM): 51,5% ingressam em até 1 ano pós-formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; 4,7% após >5 anos.\n\nParticularidade desta especialidade de altíssima seletividade (>25–70 c/v): não há dado oficial nominal divulgado por banca isolando o tempo médio de preparação em anos (N/D oficial isolado por especialidade), mas a alta concentração de inscritos por poucas vagas eleva historicamente a proporção de re-candidatos com 2 ou mais ciclos.",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Jovens de 24–29 anos em R1 (residência longa de 5 anos); proporção significativa tenta 2+ ciclos dado o teto >45–72 c/v",
      "genderShare": ">80% homens (entre as áreas mais masculinizadas; DMB 2023/2025)",
      "occupancyAndIdleness": "Ocupação próxima de 100%; praticamente zero ociosidade nacional (36–37 vagas no ENARE com ~1.165 inscritos).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: ~30–32 c/v",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: ~31,5 c/v (~1.165 / 37v); USP-SP: 46,60 c/v",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~30,5–32,4 c/v (36–37v) | USP-SP 2026: 50,50 c/v (303 / 6v) | USP-SP 2027: 47,50 c/v (285 / 6v)",
        "tendencia": "Ocupação próxima de 100%; praticamente zero ociosidade nacional (36–37 vagas no ENARE com ~1.165 inscritos)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; ocupação elevada mesmo em polos do interior.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "~30–32 c/v",
        "y2025": "~31,5 c/v (~1.165 / 37v)",
        "y2026": "~30,5–32,4 c/v (36–37v)",
        "y2027": "Ver ciclo vigente",
        "vagasObs": "36–37 vagas nacionais · Entre as 3 especialidades cirúrgicas mais disputadas do ENARE"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "46,60 c/v",
        "y2026": "50,50 c/v (303 / 6v)",
        "y2027": "47,50 c/v (285 / 6v)",
        "vagasObs": "6 vagas (HC-FMUSP) · 2ª maior disputa do Acesso Direto na USP-SP em 2026"
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "41,33 c/v (372 / 9v)",
        "y2026": "46,11 c/v",
        "y2027": "Edital anual SES-SP",
        "vagasObs": "9 vagas (2025) · Vagas limitadas na rede estadual paulista"
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "48,33 c/v (145 / 3v)",
        "y2026": "56,00 c/v (168 / 3v)",
        "y2027": "Edital COMVEST",
        "vagasObs": "3 vagas anuais · Maior c/v isolada da UNICAMP (56,00 c/v em 2026)"
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "72,3 c/v",
        "y2026": "Topo de demanda EPM (>45 c/v ref.)",
        "y2027": "Edital COREME/EPM",
        "vagasObs": "Vagas enxutas EPM · Pico isolado de 72,3 c/v na EPM em 2025"
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Neurocirurgia (Acesso Direto · 5 anos):\n\nTopo histórico de seletividade cirúrgica direta: ~31,5 c/v no ENARE, 47,50–50,50 c/v na USP-SP, 56,00 c/v na UNICAMP, 46,11 c/v no SUS-SP e 72,3 c/v na UNIFESP (2025).\n\n2) Ocupação & Risco de Ociosidade:\n\nOcupação próxima de 100%; praticamente zero ociosidade nacional (36–37 vagas no ENARE com ~1.165 inscritos).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "cirurgia_geral",
    "name": "Cirurgia Geral",
    "category": "ad_cirurgica",
    "categoryLabel": "Acesso Direto · Cirúrgica",
    "modality": "Acesso Direto",
    "duration": "3 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global RM): 51,5% ingressam em até 1 ano pós-formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; 4,7% após >5 anos.\n\nParticularidade desta especialidade de altíssima seletividade (>25–70 c/v): não há dado oficial nominal divulgado por banca isolando o tempo médio de preparação em anos (N/D oficial isolado por especialidade), mas a alta concentração de inscritos por poucas vagas eleva historicamente a proporção de re-candidatos com 2 ou mais ciclos.",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Faixa R1 jovem-adulta (24–29 anos); porta de acesso para subespecialidades cirúrgicas R+",
      "genderShare": "Histórico masculino, porém com forte avanço feminino entre novos R1 (~40%+)",
      "occupancyAndIdleness": "Ocupação >92–98% nas capitais (~23,1 c/v no ENARE com >11 mil inscritos); rotatividade eventual apenas em programas interioranos sem volume operatório.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: ~23,1 c/v (~11.232 / 487v); USP-SP: 34,92 c/v",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~23,1 c/v | USP-SP 2026: 42,32 c/v (931 / 22v) | USP-SP 2027: 44,43 c/v (1.022 / 23v)",
        "tendencia": "Ocupação >92–98% nas capitais (~23,1 c/v no ENARE com >11 mil inscritos); rotatividade eventual apenas em programas interioranos sem volume operatório."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; ocupação elevada mesmo em polos do interior.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "~23,1 c/v (~11.232 / 487v)",
        "y2026": "~23,1 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "~487 vagas nacionais · Mais de 11 mil inscritos; porta para R+ cirúrgicas"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "34,92 c/v",
        "y2026": "42,32 c/v (931 / 22v)",
        "y2027": "44,43 c/v (1.022 / 23v)",
        "vagasObs": "22–23 vagas (HC-FMUSP) · Ultrapassou mil inscritos no HC em 2027"
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "~20,76 c/v",
        "y2025": "~22–25 c/v",
        "y2026": "~24–26,5 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "Quadro estadual SP · Maior corte entre as áreas básicas grandes do SUS-SP"
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "~32,0 c/v",
        "y2025": "32,36 c/v (453 / 14v)",
        "y2026": "40,25 c/v (483 / 12v)",
        "y2027": "Edital anual vigente",
        "vagasObs": "12–14 vagas · Escalada de +7,9 c/v em 2026"
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "28,06 c/v (477/17)",
        "y2025": "38,38 c/v (614/16)",
        "y2026": "44,00 c/v (704/16)",
        "y2027": "Edital anual vigente",
        "vagasObs": "16 vagas anuais · Saltou de 28 para 44 c/v entre 2024 e 2026"
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "~25,0 c/v",
        "y2025": "25,47 c/v (382/15)",
        "y2026": "27,53 c/v (413/15)",
        "y2027": "Edital anual vigente",
        "vagasObs": "15 vagas anuais · Crescimento constante no HCFMRP"
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": ">120 c/v",
        "y2025": ">130 c/v",
        "y2026": ">130 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "Vagas restritas HIAE · Entre os maiores picos isolados do Brasil"
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": ">70 c/v",
        "y2025": ">70 c/v",
        "y2026": ">70 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "Quadro HUPE-UERJ · Maior c/v cirúrgica pública do RJ"
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "~30–35 c/v",
        "y2025": "~30–35 c/v",
        "y2026": "~30–35+ c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "Quadro HCPA/UFRGS · Líder regional no Sul"
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Cirurgia Geral (Acesso Direto · 3 anos):\n\nBase obrigatória para Cirurgia Plástica, Urologia, Vascular, Aparelho Digestivo, Oncológica e Torácica: 42–44 c/v na USP-SP e UNIFESP, >130 c/v no Einstein e >70 c/v na UERJ.\n\n2) Ocupação & Risco de Ociosidade:\n\nOcupação >92–98% nas capitais (~23,1 c/v no ENARE com >11 mil inscritos); rotatividade eventual apenas em programas interioranos sem volume operatório.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "otorrinolaringologia",
    "name": "Otorrinolaringologia",
    "category": "ad_cirurgica",
    "categoryLabel": "Acesso Direto · Cirúrgica",
    "modality": "Acesso Direto",
    "duration": "3 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global RM): 51,5% ingressam em até 1 ano pós-formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; 4,7% após >5 anos.\n\nParticularidade desta especialidade de altíssima seletividade (>25–70 c/v): não há dado oficial nominal divulgado por banca isolando o tempo médio de preparação em anos (N/D oficial isolado por especialidade), mas a alta concentração de inscritos por poucas vagas eleva historicamente a proporção de re-candidatos com 2 ou mais ciclos.",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Forte presença de candidatos de 24–30 anos, frequentemente com múltiplos ciclos de tentativa pela escassez extrema de vagas",
      "genderShare": "Distribuição equilibrada (forte crescimento feminino)",
      "occupancyAndIdleness": "Ocupação virtualmente integral de 100% em todo o Brasil.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: ~35+ c/v",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: ~38,9 c/v (~2.648 / 68–80v); USP-SP: 56,50 c/v",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~38,9 c/v | USP-SP 2026: 70,75 c/v (283 / 4v) | USP-SP 2027: 55,17 c/v (331 / 6v)",
        "tendencia": "Ocupação virtualmente integral de 100% em todo o Brasil."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; ocupação elevada mesmo em polos do interior.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "~35+ c/v",
        "y2025": "~38,9 c/v (~2.648 / 68–80v)",
        "y2026": "~38,9 c/v",
        "y2027": "Ver ciclo vigente",
        "vagasObs": "68–80 vagas nacionais · Líder absoluta em candidato/vaga no ENARE"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "56,50 c/v",
        "y2026": "70,75 c/v (283 / 4v)",
        "y2027": "55,17 c/v (331 / 6v)",
        "vagasObs": "4–6 vagas (HC-FMUSP) · Pico histórico de 70,75 c/v em 2026 na FUVEST"
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "57,93 c/v (811 / 14v)",
        "y2026": "61,64 c/v",
        "y2027": "Edital SES-SP",
        "vagasObs": "14 vagas (2025) · Especialidade mais concorrida do SUS-SP"
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "40,50 c/v (243 / 6v)",
        "y2026": "52,00 c/v (260 / 5v)",
        "y2027": "Edital COMVEST",
        "vagasObs": "5–6 vagas · Forte alta em 2026 com 52,00 c/v"
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "43,3 c/v (260 / 6v)",
        "y2027": "Edital COREME/EPM",
        "vagasObs": "6 vagas (2026) · Alta procura na EPM"
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Otorrinolaringologia (Acesso Direto · 3 anos):\n\nCampeã absoluta de candidato/vaga no país: ~38,9 c/v no ENARE, 70,75 c/v na USP-SP (2026) / 55,17 (2027), 61,64 c/v no SUS-SP e 52,00 c/v na UNICAMP.\n\n2) Ocupação & Risco de Ociosidade:\n\nOcupação virtualmente integral de 100% em todo o Brasil.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "oftalmologia",
    "name": "Oftalmologia",
    "category": "ad_cirurgica",
    "categoryLabel": "Acesso Direto · Cirúrgica",
    "modality": "Acesso Direto",
    "duration": "3 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global RM): 51,5% ingressam em até 1 ano pós-formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; 4,7% após >5 anos.\n\nParticularidade desta especialidade de altíssima seletividade (>25–70 c/v): não há dado oficial nominal divulgado por banca isolando o tempo médio de preparação em anos (N/D oficial isolado por especialidade), mas a alta concentração de inscritos por poucas vagas eleva historicamente a proporção de re-candidatos com 2 ou mais ciclos.",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Concentração entre 24–30 anos; alta competitividade exige currículo sólido e notas de corte >80–85%",
      "genderShare": "Distribuição equilibrada entre homens e mulheres",
      "occupancyAndIdleness": "Ocupação integral (~100%) em serviços credenciados CNRM.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: ~28,2 c/v (~3.867 / 137v); USP-SP: 27,36 c/v",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~28,2 c/v | USP-SP 2026: 37,08 c/v (482 / 13v) | USP-SP 2027: 36,21 c/v (507 / 14v)",
        "tendencia": "Ocupação integral (~100%) em serviços credenciados CNRM."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; ocupação elevada mesmo em polos do interior.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "~28,2 c/v (~3.867 / 137v)",
        "y2026": "~28,2 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "~137 vagas nacionais · Top 4 do ENARE em Acesso Direto"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "27,36 c/v",
        "y2026": "37,08 c/v (482 / 13v)",
        "y2027": "36,21 c/v (507 / 14v)",
        "vagasObs": "13–14 vagas (HC-FMUSP) · Forte crescimento entre 2025 e 2027"
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "48,05 c/v (961 / 20v)",
        "y2026": "49,95 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "20 vagas (2025) · 2ª maior disputa do SUS-SP em 2026"
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "25,00 c/v (250 / 10v)",
        "y2026": "31,50 c/v (315 / 10v)",
        "y2027": "Edital anual vigente",
        "vagasObs": "10 vagas anuais · Salto de +6,5 c/v em 2026"
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "~36–37 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "Quadro EPM/UNIFESP · Referência nacional em oftalmologia"
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Oftalmologia (Acesso Direto · 3 anos):\n\nTop 4 nacional: ~28,2 c/v no ENARE (~3.867 inscritos), 49,95 c/v no SUS-SP, ~36–37 c/v em USP-SP e UNIFESP e 31,50 c/v na UNICAMP.\n\n2) Ocupação & Risco de Ociosidade:\n\nOcupação integral (~100%) em serviços credenciados CNRM.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "ortopedia",
    "name": "Ortopedia e Traumatologia",
    "category": "ad_cirurgica",
    "categoryLabel": "Acesso Direto · Cirúrgica",
    "modality": "Acesso Direto",
    "duration": "3 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Faixa R1 jovem-adulta (24–29 anos)",
      "genderShare": "~92% homens (2ª especialidade mais masculina do Brasil; DMB)",
      "occupancyAndIdleness": "Ocupação alta (~90–98%), com mais de 5.400 inscritos no ENARE (~18,1 c/v); em SP oscila de 8,38 c/v no SUS-SP (113v) até 34,44 c/v no IOT/USP-SP (2027).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: ~18,1 c/v (~5.465 / 302v); USP-SP: 19,31 c/v",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~18,1 c/v | USP-SP 2026: 24,61 c/v (443 / 18v) | USP-SP 2027: 34,44 c/v (551 / 16v)",
        "tendencia": "Ocupação alta (~90–98%), com mais de 5.400 inscritos no ENARE (~18,1 c/v); em SP oscila de 8,38 c/v no SUS-SP (113v) até 34,44 c/v no IOT/USP-SP (2027)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "~18,1 c/v (~5.465 / 302v)",
        "y2026": "~18,1 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "~302 vagas nacionais · Crescimento estável de demanda cirúrgica musculoesquelética"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "19,31 c/v",
        "y2026": "24,61 c/v (443 / 18v)",
        "y2027": "34,44 c/v (551 / 16v)",
        "vagasObs": "16–18 vagas (IOT-FMUSP) · Salto expressivo de 19,3 para 34,4 c/v entre 2025 e 2027"
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "8,38 c/v (947 / 113v)",
        "y2026": "~8–10 c/v (faixa ref.)",
        "y2027": "Edital anual vigente",
        "vagasObs": "113 vagas (2025) · Grande volume de vagas estaduais dilui a relação c/v"
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "14,67 c/v (132 / 9v)",
        "y2026": "20,57 c/v (144 / 7v)",
        "y2027": "Edital anual vigente",
        "vagasObs": "7–9 vagas · Elevação em 2026"
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Ortopedia e Traumatologia (Acesso Direto · 3 anos):\n\nGrande oferta no INTO (RJ), IOT-FMUSP, EPM e hospitais estaduais de trauma.\n\n2) Ocupação & Risco de Ociosidade:\n\nOcupação alta (~90–98%), com mais de 5.400 inscritos no ENARE (~18,1 c/v); em SP oscila de 8,38 c/v no SUS-SP (113v) até 34,44 c/v no IOT/USP-SP (2027).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "anestesiologia",
    "name": "Anestesiologia",
    "category": "ad_cirurgica",
    "categoryLabel": "Acesso Direto · Procedimental",
    "modality": "Acesso Direto",
    "duration": "3 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Faixa jovem-adulta (24–29 anos); alta taxa de absorção imediata no mercado de trabalho",
      "genderShare": "Maioria masculina moderada com avanço feminino constante",
      "occupancyAndIdleness": "Ocupação >95% (~18,5 c/v no ENARE com 6.794 inscritos; ~33,9 c/v na UNIFESP; ~22,8 c/v no SUS-SP).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: ~18,5 c/v (~6.794 / 367v); USP-SP: 20,30 c/v",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~18,5 c/v | USP-SP 2026: 20,91 c/v (690 / 33v) | USP-SP 2027: 17,91 c/v (627 / 35v)",
        "tendencia": "Ocupação >95% (~18,5 c/v no ENARE com 6.794 inscritos; ~33,9 c/v na UNIFESP; ~22,8 c/v no SUS-SP)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "~18,5 c/v (~6.794 / 367v)",
        "y2026": "~18,5 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "~367 vagas nacionais · Quase 6.800 inscritos em todo o país"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "20,30 c/v",
        "y2026": "20,91 c/v (690 / 33v)",
        "y2027": "17,91 c/v (627 / 35v)",
        "vagasObs": "33–35 vagas (HC-FMUSP) · Uma das maiores ofertas do HC-FMUSP entre áreas fechadas"
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "20,34 c/v (2.481 / 122v)",
        "y2026": "22,79 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "122 vagas (2025) · Alta procura com 2.481+ inscritos"
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "28,78 c/v (259 / 9v)",
        "y2026": "24,10 c/v (241 / 10v)",
        "y2027": "Edital anual vigente",
        "vagasObs": "9–10 vagas · Estável acima de 24 c/v"
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "33,2 c/v (332 / 10v)",
        "y2026": "33,9 c/v (339 / 10v)",
        "y2027": "Edital anual vigente",
        "vagasObs": "10 vagas anuais · Altíssima estabilidade ~33–34 c/v na EPM"
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Anestesiologia (Acesso Direto · 3 anos):\n\nUma das 7 especialidades com maior número de especialistas do país; forte foco em fisiologia cardiovascular/respiratória e farmaco.\n\n2) Ocupação & Risco de Ociosidade:\n\nOcupação >95% (~18,5 c/v no ENARE com 6.794 inscritos; ~33,9 c/v na UNIFESP; ~22,8 c/v no SUS-SP).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "go",
    "name": "Ginecologia e Obstetrícia (GO)",
    "category": "ad_cirurgica",
    "categoryLabel": "Acesso Direto · Clínico-Cirúrgica",
    "modality": "Acesso Direto",
    "duration": "3 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Ingresso predominante de 24–29 anos",
      "genderShare": "Forte predomínio feminino (>65–70% em coortes recentes; DMB)",
      "occupancyAndIdleness": "Ocupação >90% nas capitais (~17,9 c/v no ENARE com 9.908 inscritos; 37,22 c/v na USP-SP; ~18,74 c/v no SUS-SP).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: ~17,9 c/v (~9.908 / 554v); USP-SP: 36,69 c/v",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~17,9 c/v | USP-SP 2026: 38,38 c/v (614 / 16v) | USP-SP 2027: 37,22 c/v (670 / 18v)",
        "tendencia": "Ocupação >90% nas capitais (~17,9 c/v no ENARE com 9.908 inscritos; 37,22 c/v na USP-SP; ~18,74 c/v no SUS-SP)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "~17,9 c/v (~9.908 / 554v)",
        "y2026": "~17,9 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "~554 vagas nacionais · Quase 10 mil inscritos no Brasil"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "36,69 c/v",
        "y2026": "38,38 c/v (614 / 16v)",
        "y2027": "37,22 c/v (670 / 18v)",
        "vagasObs": "16–18 vagas (HC-FMUSP) · Concorrência sustentada em 36–38 c/v no HC"
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "12,57 c/v (2.452 / 195v)",
        "y2026": "18,74 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "195 vagas (2025) · Salto relevante de 12,57 para 18,74 c/v em 2026"
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "33,00 c/v (429 / 13v)",
        "y2026": "27,57 c/v (386 / 14v)",
        "y2027": "Edital anual vigente",
        "vagasObs": "13–14 vagas (CAISM) · Referência nacional em saúde da mulher (CAISM)"
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "36,6 c/v",
        "y2026": "~37 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "Quadro EPM/UNIFESP · Alta estabilidade na EPM"
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Ginecologia e Obstetrícia (GO) (Acesso Direto · 3 anos):\n\nPilar das 5 grandes áreas e pré-requisito para Mastologia e Reprodução Assistida/Medicina Fetal.\n\n2) Ocupação & Risco de Ociosidade:\n\nOcupação >90% nas capitais (~17,9 c/v no ENARE com 9.908 inscritos; 37,22 c/v na USP-SP; ~18,74 c/v no SUS-SP).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "cirurgia_cardiovascular",
    "name": "Cirurgia Cardiovascular",
    "category": "ad_cirurgica",
    "categoryLabel": "Acesso Direto · Cirúrgica",
    "modality": "Acesso Direto",
    "duration": "5 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Ingresso jovem-adulto (24–29 anos) em programa longo de 5 anos",
      "genderShare": ">80% homens (DMB 2023/2025)",
      "occupancyAndIdleness": "Programa de nicho com poucas vagas concentradas em institutos de coração (InCor/FMUSP, Dante Pazzanese, PROCAPE, HCor, IC-RS); séries numéricas isoladas anuais: N/D oficial aberto.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Programa de nicho com poucas vagas concentradas em institutos de coração (InCor/FMUSP, Dante Pazzanese, PROCAPE, HCor, IC-RS); séries numéricas isoladas anuais: N/D oficial aberto."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Cirurgia Cardiovascular (Acesso Direto · 5 anos):\n\nPassou à modalidade Acesso Direto de 5 anos após atualização curricular CNRM, mantendo alta exigência cirúrgica.\n\n2) Ocupação & Risco de Ociosidade:\n\nPrograma de nicho com poucas vagas concentradas em institutos de coração (InCor/FMUSP, Dante Pazzanese, PROCAPE, HCor, IC-RS); séries numéricas isoladas anuais: N/D oficial aberto.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "pediatria",
    "name": "Pediatria",
    "category": "ad_pediatria",
    "categoryLabel": "Acesso Direto · Pediatria",
    "modality": "Acesso Direto",
    "duration": "3 anos",
    "prerequisite": "Graduação em Medicina (CRM)",
    "demographics": {
      "timeToPass": "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; 22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\nTransparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade).",
      "ageProfile": "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\nContexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial.\n\nPerfil etário da área: Concentrada em jovens de 24–29 anos em R1",
      "genderShare": "~76% a 76,8% de mulheres (2ª especialidade mais feminizada do Brasil; DMB)",
      "occupancyAndIdleness": "Ocupação média ~85–95% (diluída pelo grande volume: 727 vagas no ENARE com ~10,7 c/v); serviços de referência como ICr/USP-SP (14,62 c/v), UNICAMP (13,19–14,94 c/v) e Pequeno Príncipe preenchem 100%.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em Acesso Direto."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: ~10,7 c/v (~7.756 / 727v); USP-SP: 11,82 c/v",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~10,7 c/v | USP-SP 2026: 13,40 c/v (536 / 40v) | USP-SP 2027: 14,62 c/v (570 / 39v)",
        "tendencia": "Ocupação média ~85–95% (diluída pelo grande volume: 727 vagas no ENARE com ~10,7 c/v); serviços de referência como ICr/USP-SP (14,62 c/v), UNICAMP (13,19–14,94 c/v) e Pequeno Príncipe preenchem 100%."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Disputa acirrada no DF/GO e ociosidade regional variável (até ~35%+ no estoque geral fora das capitais).",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "~10,7 c/v (~7.756 / 727v)",
        "y2026": "~10,7 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "~727 vagas nacionais · Grande volume nacional dilui c/v global, mantendo cortes altos em capitais"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "11,82 c/v",
        "y2026": "13,40 c/v (536 / 40v)",
        "y2027": "14,62 c/v (570 / 39v)",
        "vagasObs": "39–40 vagas (ICr-FMUSP) · Subida progressiva entre 2025 e 2027"
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "~13,0 c/v",
        "y2025": "14,94 c/v (239/16)",
        "y2026": "13,19 c/v (211/16)",
        "y2027": "Edital anual vigente",
        "vagasObs": "16 vagas anuais · Manutenção de 16 vagas anuais"
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "9,61 c/v (173/18)",
        "y2025": "12,88 c/v (219/17)",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "17–18 vagas · Crescimento entre 2024 e 2025"
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "~11,5 c/v",
        "y2025": "12,94 c/v (233/18)",
        "y2026": "11,65 c/v (233/20)",
        "y2027": "Edital anual vigente",
        "vagasObs": "20 vagas (2026) · Ampliação de 18 para 20 vagas em 2026"
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Pediatria (Acesso Direto · 3 anos):\n\nBase obrigatória para todas as subespecialidades pediátricas R+ (Neonatologia, UTI Pediátrica, Cardiologia Pediátrica e afins).\n\n2) Ocupação & Risco de Ociosidade:\n\nOcupação média ~85–95% (diluída pelo grande volume: 727 vagas no ENARE com ~10,7 c/v); serviços de referência como ICr/USP-SP (14,62 c/v), UNICAMP (13,19–14,94 c/v) e Pequeno Príncipe preenchem 100%.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "cardiologia",
    "name": "Cardiologia",
    "category": "r_plus_clinica",
    "categoryLabel": "Anos Adicionais (R+) · Clínica",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Clínica Médica (2 anos)",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso típico de 27–32 anos após 2 anos de Clínica Médica",
      "genderShare": "Predomínio masculino histórico (~65–70%), com maior equilíbrio entre R3/R4 recentes",
      "occupancyAndIdleness": "Ocupação >92% em hospitais de ponta (~4,6–4,8 c/v no ENARE); notas altíssimas em InCor-FMUSP, Dante Pazzanese, UNIFESP, PROCAPE e HCPA.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: ~4,6–4,8 c/v",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~4,6–4,8 c/v",
        "tendencia": "Ocupação >92% em hospitais de ponta (~4,6–4,8 c/v no ENARE); notas altíssimas em InCor-FMUSP, Dante Pazzanese, UNIFESP, PROCAPE e HCPA."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "~4,6–4,8 c/v",
        "y2026": "~4,6–4,8 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "Quadro R+ ENARE · Maior oferta absoluta de vagas R+ clínicas; InCor/Dante/EPM concentram pico de notas"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Cardiologia (Anos Adicionais (R+) · 2 anos):\n\nUma das 7 maiores especialidades do Brasil e eixo central de internação, ambulatório e terapia intensiva coronariana.\n\n2) Ocupação & Risco de Ociosidade:\n\nOcupação >92% em hospitais de ponta (~4,6–4,8 c/v no ENARE); notas altíssimas em InCor-FMUSP, Dante Pazzanese, UNIFESP, PROCAPE e HCPA.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "endocrinologia",
    "name": "Endocrinologia e Metabologia",
    "category": "r_plus_clinica",
    "categoryLabel": "Anos Adicionais (R+) · Clínica",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Clínica Médica (2 anos)",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso típico de 27–32 anos pós-CM",
      "genderShare": ">70% mulheres (entre as R+ clínicas mais feminizadas; DMB)",
      "occupancyAndIdleness": "R+ clínica MAIS concorrida do ENARE (7,25 c/v — 703 inscritos / 97 vagas); ocupação virtualmente de 100%.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: 7,25 c/v (703 / 97v)",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~7,25 c/v",
        "tendencia": "R+ clínica MAIS concorrida do ENARE (7,25 c/v — 703 inscritos / 97 vagas); ocupação virtualmente de 100%."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "7,25 c/v (703 / 97v)",
        "y2026": "~7,25 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "97 vagas R+ ENARE · R+ clínica mais disputada do ENARE (7,25 c/v)"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Endocrinologia e Metabologia (Anos Adicionais (R+) · 2 anos):\n\nImpulsionada pelo manejo de obesidade, diabetes mellitus (DM1/DM2), síndromes metabólicas e tireoidopatias.\n\n2) Ocupação & Risco de Ociosidade:\n\nR+ clínica MAIS concorrida do ENARE (7,25 c/v — 703 inscritos / 97 vagas); ocupação virtualmente de 100%.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "pneumologia",
    "name": "Pneumologia",
    "category": "r_plus_clinica",
    "categoryLabel": "Anos Adicionais (R+) · Clínica",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Clínica Médica (2 anos)",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso típico de 27–32 anos pós-CM",
      "genderShare": "Equilíbrio crescente (~50–55% mulheres)",
      "occupancyAndIdleness": "Concorrência R+ moderada (3,00 c/v no ENARE — 165 inscritos / 55 vagas); alta procura específica em InCor-FMUSP, UNIFESP, Pavilhão Pereira Filho e Messejana.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: 3,00 c/v (165 / 55v)",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~3,00 c/v",
        "tendencia": "Concorrência R+ moderada (3,00 c/v no ENARE — 165 inscritos / 55 vagas); alta procura específica em InCor-FMUSP, UNIFESP, Pavilhão Pereira Filho e Messejana."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "3,00 c/v (165 / 55v)",
        "y2026": "~3,00 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "55 vagas R+ ENARE · Demanda clínica moderada; picos em centros com transplante pulmonar"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Pneumologia (Anos Adicionais (R+) · 2 anos):\n\nEssencial para manejo de DPOC, asma grave, doenças intersticiais, hipertensão pulmonar e broncoscopia.\n\n2) Ocupação & Risco de Ociosidade:\n\nConcorrência R+ moderada (3,00 c/v no ENARE — 165 inscritos / 55 vagas); alta procura específica em InCor-FMUSP, UNIFESP, Pavilhão Pereira Filho e Messejana.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "nefrologia",
    "name": "Nefrologia",
    "category": "r_plus_clinica",
    "categoryLabel": "Anos Adicionais (R+) · Clínica",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Clínica Médica (2 anos)",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso típico de 27–32 anos pós-CM",
      "genderShare": "Distribuição equilibrada (~50% mulheres)",
      "occupancyAndIdleness": "Relação c/v acessível no ENARE global (2,06 c/v — 169 / 82v), embora centros de transplante (Hospital do Rim/UNIFESP, HC-FMUSP, HU-UFMA) preencham todas as vagas.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: 2,06 c/v (169 / 82v)",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~2,06 c/v",
        "tendencia": "Relação c/v acessível no ENARE global (2,06 c/v — 169 / 82v), embora centros de transplante (Hospital do Rim/UNIFESP, HC-FMUSP, HU-UFMA) preencham todas as vagas."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "2,06 c/v (169 / 82v)",
        "y2026": "~2,06 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "82 vagas R+ ENARE · Menor relação c/v global no R+, contrastando com picos no HC-FMUSP e Hospital do Rim/UNIFESP"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Nefrologia (Anos Adicionais (R+) · 2 anos):\n\nAlta demanda assistencial por diálise, LRA em UTI, DRC KDIGO e glomerulopatias.\n\n2) Ocupação & Risco de Ociosidade:\n\nRelação c/v acessível no ENARE global (2,06 c/v — 169 / 82v), embora centros de transplante (Hospital do Rim/UNIFESP, HC-FMUSP, HU-UFMA) preencham todas as vagas.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "gastroenterologia",
    "name": "Gastroenterologia",
    "category": "r_plus_clinica",
    "categoryLabel": "Anos Adicionais (R+) · Clínica",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Clínica Médica (2 anos)",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso típico de 27–32 anos pós-CM",
      "genderShare": "Crescimento feminino expressivo (~50–55%)",
      "occupancyAndIdleness": "2ª R+ clínica mais concorrida do ENARE (6,41 c/v — 513 inscritos / 80 vagas); ocupação próxima de 100%.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: 6,41 c/v (513 / 80v)",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~6,41 c/v",
        "tendencia": "2ª R+ clínica mais concorrida do ENARE (6,41 c/v — 513 inscritos / 80 vagas); ocupação próxima de 100%."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "6,41 c/v (513 / 80v)",
        "y2026": "~6,41 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "80 vagas R+ ENARE · 2ª R+ clínica mais concorrida no ENARE"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Gastroenterologia (Anos Adicionais (R+) · 2 anos):\n\nAtraente pela interface diagnóstica/terapêutica em endoscopia digestiva e hepatologia.\n\n2) Ocupação & Risco de Ociosidade:\n\n2ª R+ clínica mais concorrida do ENARE (6,41 c/v — 513 inscritos / 80 vagas); ocupação próxima de 100%.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "hematologia",
    "name": "Hematologia e Hemoterapia",
    "category": "r_plus_clinica",
    "categoryLabel": "Anos Adicionais (R+) · Clínica",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Clínica Médica (2 anos)",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso típico de 27–32 anos pós-CM",
      "genderShare": "Maioria feminina leve (~55–60%)",
      "occupancyAndIdleness": "3,35 c/v no ENARE (184 inscritos / 55 vagas); alta atração em Hemocentros universitários (UNICAMP, USP, UNIFESP, HCPA) e TMO (UFPR/CHC).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: 3,35 c/v (184 / 55v)",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~3,35 c/v",
        "tendencia": "3,35 c/v no ENARE (184 inscritos / 55 vagas); alta atração em Hemocentros universitários (UNICAMP, USP, UNIFESP, HCPA) e TMO (UFPR/CHC)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "3,35 c/v (184 / 55v)",
        "y2026": "~3,35 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "55 vagas R+ ENARE · Atração ligada a TMO e imunoterapias"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Hematologia e Hemoterapia (Anos Adicionais (R+) · 2 anos):\n\nForte crescimento terapêutico em onco-hematologia e terapias celulares (CAR-T).\n\n2) Ocupação & Risco de Ociosidade:\n\n3,35 c/v no ENARE (184 inscritos / 55 vagas); alta atração em Hemocentros universitários (UNICAMP, USP, UNIFESP, HCPA) e TMO (UFPR/CHC).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "oncologia_clinica",
    "name": "Oncologia Clínica",
    "category": "r_plus_clinica",
    "categoryLabel": "Anos Adicionais (R+) · Clínica",
    "modality": "Anos Adicionais (R+)",
    "duration": "3 anos",
    "prerequisite": "Clínica Médica (2 anos)",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso típico de 27–33 anos pós-CM (3 anos de R+ totalizando 5 anos de formação)",
      "genderShare": "Equilíbrio entre sexos com forte avanço feminino",
      "occupancyAndIdleness": "2,76 c/v no ENARE (248 / 90v), com seleção muito disputada nos cancer centers (ICESP/USP, INCA, A.C.Camargo, Sírio-Libanês, Hospital de Amor).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: 2,76 c/v (248 / 90v)",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~2,76 c/v",
        "tendencia": "2,76 c/v no ENARE (248 / 90v), com seleção muito disputada nos cancer centers (ICESP/USP, INCA, A.C.Camargo, Sírio-Libanês, Hospital de Amor)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "2,76 c/v (248 / 90v)",
        "y2026": "~2,76 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "90 vagas R+ ENARE · Forte atratividade também no A.C.Camargo, INCA, ICESP, HSL e Barretos"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Oncologia Clínica (Anos Adicionais (R+) · 3 anos):\n\nUma das áreas com maior ritmo de inovação farmacológica e produção científica mundial.\n\n2) Ocupação & Risco de Ociosidade:\n\n2,76 c/v no ENARE (248 / 90v), com seleção muito disputada nos cancer centers (ICESP/USP, INCA, A.C.Camargo, Sírio-Libanês, Hospital de Amor).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "reumatologia",
    "name": "Reumatologia",
    "category": "r_plus_clinica",
    "categoryLabel": "Anos Adicionais (R+) · Clínica",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Clínica Médica (2 anos)",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso típico de 27–32 anos pós-CM",
      "genderShare": "Predomínio feminino expressivo (>60–65%)",
      "occupancyAndIdleness": "3,66 c/v no ENARE (234 inscritos / 64 vagas); boa taxa de preenchimento nas capitais.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: 3,66 c/v (234 / 64v)",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~3,66 c/v",
        "tendencia": "3,66 c/v no ENARE (234 inscritos / 64 vagas); boa taxa de preenchimento nas capitais."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "3,66 c/v (234 / 64v)",
        "y2026": "~3,66 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "64 vagas R+ ENARE · Concorrência R+ moderada/crescente"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Reumatologia (Anos Adicionais (R+) · 2 anos):\n\nProcurada por rotina ambulatorial estruturada e avanço de imunobiológicos.\n\n2) Ocupação & Risco de Ociosidade:\n\n3,66 c/v no ENARE (234 inscritos / 64 vagas); boa taxa de preenchimento nas capitais.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "geriatria",
    "name": "Geriatria",
    "category": "r_plus_clinica",
    "categoryLabel": "Anos Adicionais (R+) · Clínica",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Clínica Médica (2 anos)",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso típico de 27–32 anos pós-CM",
      "genderShare": "Forte presença feminina (>60%)",
      "occupancyAndIdleness": "3ª R+ clínica mais procurada do ENARE (5,78 c/v — 347 inscritos / 60 vagas); forte demanda também em IAMSPE, HC-FMUSP e PUCRS.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: 5,78 c/v (347 / 60v)",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~5,78 c/v",
        "tendencia": "3ª R+ clínica mais procurada do ENARE (5,78 c/v — 347 inscritos / 60 vagas); forte demanda também em IAMSPE, HC-FMUSP e PUCRS."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "5,78 c/v (347 / 60v)",
        "y2026": "~5,78 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "60 vagas R+ ENARE · Forte alta pela transição demográfica brasileira"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Geriatria (Anos Adicionais (R+) · 2 anos):\n\nImpulsionada rapidamente pelo envelhecimento populacional brasileiro.\n\n2) Ocupação & Risco de Ociosidade:\n\n3ª R+ clínica mais procurada do ENARE (5,78 c/v — 347 inscritos / 60 vagas); forte demanda também em IAMSPE, HC-FMUSP e PUCRS.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "alergia_imunologia",
    "name": "Alergia e Imunologia",
    "category": "r_plus_clinica",
    "categoryLabel": "Anos Adicionais (R+) · Clínica",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Clínica Médica ou Pediatria",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso pós-CM ou pós-Pediatria (27–33 anos)",
      "genderShare": ">70% mulheres (entre as especialidades mais feminizadas do país; DMB)",
      "occupancyAndIdleness": "Oferta concentrada em hospitais universitários de referência (HC-FMUSP, UNIFESP, UFRJ, UFPR); séries anuais ENARE isoladas: N/D oficial.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Oferta concentrada em hospitais universitários de referência (HC-FMUSP, UNIFESP, UFRJ, UFPR); séries anuais ENARE isoladas: N/D oficial."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Alergia e Imunologia (Anos Adicionais (R+) · 2 anos):\n\nAceita dois caminhos prévios (Clínica Médica ou Pediatria), ampliando o leque ambulatorial.\n\n2) Ocupação & Risco de Ociosidade:\n\nOferta concentrada em hospitais universitários de referência (HC-FMUSP, UNIFESP, UFRJ, UFPR); séries anuais ENARE isoladas: N/D oficial.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "nutrologia",
    "name": "Nutrologia",
    "category": "r_plus_clinica",
    "categoryLabel": "Anos Adicionais (R+) · Clínica",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Clínica Médica, Cirurgia Geral ou Pediatria",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso pós-residência base (27–33 anos)",
      "genderShare": "Maioria feminina recente",
      "occupancyAndIdleness": "Número reduzido de vagas CNRM no Brasil (destaques: HCFMRP/USP-RP, HC-FMUSP, UNIFESP); alta demanda por formação em terapia nutricional.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Número reduzido de vagas CNRM no Brasil (destaques: HCFMRP/USP-RP, HC-FMUSP, UNIFESP); alta demanda por formação em terapia nutricional."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Nutrologia (Anos Adicionais (R+) · 2 anos):\n\nAtua fortemente em terapia nutricional parenteral/enteral hospitalar e metabologia clínica.\n\n2) Ocupação & Risco de Ociosidade:\n\nNúmero reduzido de vagas CNRM no Brasil (destaques: HCFMRP/USP-RP, HC-FMUSP, UNIFESP); alta demanda por formação em terapia nutricional.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "angiologia",
    "name": "Angiologia",
    "category": "r_plus_clinica",
    "categoryLabel": "Anos Adicionais (R+) · Clínica",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Clínica Médica (2 anos)",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso típico pós-CM (27–32 anos)",
      "genderShare": "Distribuição mista",
      "occupancyAndIdleness": "Poucos programas CNRM exclusivamente clínicos distintos de Cirurgia Vascular; concorrência isolada: N/D oficial.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Poucos programas CNRM exclusivamente clínicos distintos de Cirurgia Vascular; concorrência isolada: N/D oficial."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Angiologia (Anos Adicionais (R+) · 2 anos):\n\nFoca no diagnóstico e tratamento clínico não-cirúrgico de doenças arteriais, venosas e linfáticas.\n\n2) Ocupação & Risco de Ociosidade:\n\nPoucos programas CNRM exclusivamente clínicos distintos de Cirurgia Vascular; concorrência isolada: N/D oficial.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "endoscopia",
    "name": "Endoscopia",
    "category": "r_plus_clinica",
    "categoryLabel": "Anos Adicionais (R+) · Diagnóstica / Intervencionista",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Clínica Médica, Cirurgia Geral ou Gastroenterologia",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso pós-residência base (27–33 anos)",
      "genderShare": "Predomínio masculino histórico (~60–65%) com equilíbrio crescente",
      "occupancyAndIdleness": "Vagas concentradas em grandes hospitais universitários e institutos digestivos (HC-FMUSP, UNIFESP, UNICAMP, HCPA, Santa Casa); séries isoladas: N/D oficial.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Vagas concentradas em grandes hospitais universitários e institutos digestivos (HC-FMUSP, UNIFESP, UNICAMP, HCPA, Santa Casa); séries isoladas: N/D oficial."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Endoscopia (Anos Adicionais (R+) · 2 anos):\n\nEspecialidade reconhecida pela CME/CFM focada em endoscopia digestiva alta/baixa terapêutica, CPRE e ecoendoscopia.\n\n2) Ocupação & Risco de Ociosidade:\n\nVagas concentradas em grandes hospitais universitários e institutos digestivos (HC-FMUSP, UNIFESP, UNICAMP, HCPA, Santa Casa); séries isoladas: N/D oficial.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "cirurgia_plastica",
    "name": "Cirurgia Plástica",
    "category": "r_plus_cirurgica",
    "categoryLabel": "Anos Adicionais (R+) · Cirúrgica",
    "modality": "Anos Adicionais (R+)",
    "duration": "3 anos",
    "prerequisite": "Cirurgia Geral (3 anos)",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso típico entre 28 e 34 anos (após 3 anos de Cirurgia Geral)",
      "genderShare": "Maioria masculina (~75%+), com crescimento feminino contínuo",
      "occupancyAndIdleness": "Ocupação de 100%; R+ mais concorrida do Brasil: ~11,0–11,3 c/v no ENARE e 32,86 c/v na USP-SP (2027; 230 inscritos para 7 vagas).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: ~11,0–11,3 c/v",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~11,0–11,3 c/v | USP-SP 2026: ~28,57 c/v | USP-SP 2027: 32,86 c/v (230 / 7v)",
        "tendencia": "Ocupação de 100%; R+ mais concorrida do Brasil: ~11,0–11,3 c/v no ENARE e 32,86 c/v na USP-SP (2027; 230 inscritos para 7 vagas)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; ocupação elevada mesmo em polos do interior.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "~11,0–11,3 c/v",
        "y2026": "~11,0–11,3 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "Quadro R+ ENARE · R+ mais concorrida do ENARE (exige Cirurgia Geral prévia)"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "~28,57 c/v",
        "y2027": "32,86 c/v (230 / 7v)",
        "vagasObs": "7 vagas (HC-FMUSP) · 32,86 c/v mesmo exigindo 3 anos prévios de Cirurgia Geral"
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Cirurgia Plástica (Anos Adicionais (R+) · 3 anos):\n\nExige preparo prolongado e produção curricular desde os primeiros anos de Cirurgia Geral.\n\n2) Ocupação & Risco de Ociosidade:\n\nOcupação de 100%; R+ mais concorrida do Brasil: ~11,0–11,3 c/v no ENARE e 32,86 c/v na USP-SP (2027; 230 inscritos para 7 vagas).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "urologia",
    "name": "Urologia",
    "category": "r_plus_cirurgica",
    "categoryLabel": "Anos Adicionais (R+) · Cirúrgica",
    "modality": "Anos Adicionais (R+)",
    "duration": "3 anos",
    "prerequisite": "Cirurgia Geral (3 anos)",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso típico entre 28 e 33 anos pós-CG",
      "genderShare": "~96,5% homens (especialidade de maior predominância masculina do Brasil; DMB)",
      "occupancyAndIdleness": "~4,0–4,4 c/v no ENARE e altíssima ocupação nas capitais (USP-SP, UNIFESP, UNICAMP, UERJ, INCA).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: ~4,0–4,4 c/v",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~4,0–4,4 c/v",
        "tendencia": "~4,0–4,4 c/v no ENARE e altíssima ocupação nas capitais (USP-SP, UNIFESP, UNICAMP, UERJ, INCA)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "~4,0–4,4 c/v",
        "y2026": "~4,0–4,4 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "Quadro R+ ENARE · Disputa constante após Cirurgia Geral (maior predominância masculina do país: ~96,5%)"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Urologia (Anos Adicionais (R+) · 3 anos):\n\nGrande avanço em cirurgia robótica, uro-oncologia e endourologia.\n\n2) Ocupação & Risco de Ociosidade:\n\n~4,0–4,4 c/v no ENARE e altíssima ocupação nas capitais (USP-SP, UNIFESP, UNICAMP, UERJ, INCA).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "cirurgia_vascular",
    "name": "Cirurgia Vascular",
    "category": "r_plus_cirurgica",
    "categoryLabel": "Anos Adicionais (R+) · Cirúrgica",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Cirurgia Geral (3 anos)",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso típico entre 28 e 33 anos pós-CG",
      "genderShare": "Predomínio masculino moderado (~70%)",
      "occupancyAndIdleness": "2,60 c/v no ENARE (234 inscritos / 90 vagas); alta atração em SP (Dante, USP, UNIFESP, BP).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: 2,60 c/v (234 / 90v)",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~2,60 c/v",
        "tendencia": "2,60 c/v no ENARE (234 inscritos / 90 vagas); alta atração em SP (Dante, USP, UNIFESP, BP)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "2,60 c/v (234 / 90v)",
        "y2026": "~2,60 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "90 vagas R+ ENARE · Boa oferta nacional R+ após Cirurgia Geral"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Cirurgia Vascular (Anos Adicionais (R+) · 2 anos):\n\nCombina cirurgia aberta convencional e procedimentos endovasculares minimamente invasivos.\n\n2) Ocupação & Risco de Ociosidade:\n\n2,60 c/v no ENARE (234 inscritos / 90 vagas); alta atração em SP (Dante, USP, UNIFESP, BP).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "coloproctologia",
    "name": "Coloproctologia",
    "category": "r_plus_cirurgica",
    "categoryLabel": "Anos Adicionais (R+) · Cirúrgica",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Cirurgia Geral (3 anos)",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso pós-CG (28–33 anos)",
      "genderShare": "Equilíbrio crescente (~60% homens)",
      "occupancyAndIdleness": "4,51 c/v no ENARE (158 inscritos / 35 vagas) — destaque entre as R+ cirúrgicas de 2 anos.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: 4,51 c/v (158 / 35v)",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~4,51 c/v",
        "tendencia": "4,51 c/v no ENARE (158 inscritos / 35 vagas) — destaque entre as R+ cirúrgicas de 2 anos."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "4,51 c/v (158 / 35v)",
        "y2026": "~4,51 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "35 vagas R+ ENARE · Alta procura entre subespecialidades cirúrgicas"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Coloproctologia (Anos Adicionais (R+) · 2 anos):\n\nUne cirurgia colorretal oncológica/funcional, doenças inflamatórias intestinais e colonoscopia.\n\n2) Ocupação & Risco de Ociosidade:\n\n4,51 c/v no ENARE (158 inscritos / 35 vagas) — destaque entre as R+ cirúrgicas de 2 anos.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "mastologia",
    "name": "Mastologia",
    "category": "r_plus_cirurgica",
    "categoryLabel": "Anos Adicionais (R+) · Cirúrgica",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Cirurgia Geral ou Ginecologia e Obstetrícia",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso pós-CG ou pós-GO (27–33 anos)",
      "genderShare": "Maioria feminina crescente entre novos especialistas",
      "occupancyAndIdleness": "2,13 c/v no ENARE (98 inscritos / 46 vagas); referência nacional em ICESP, Pérola Byington, INCA e Hospital de Amor.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: 2,13 c/v (98 / 46v)",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~2,13 c/v",
        "tendencia": "2,13 c/v no ENARE (98 inscritos / 46 vagas); referência nacional em ICESP, Pérola Byington, INCA e Hospital de Amor."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "2,13 c/v (98 / 46v)",
        "y2026": "~2,13 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "46 vagas R+ ENARE · Acessível por Cirurgia Geral ou Ginecologia e Obstetrícia"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Mastologia (Anos Adicionais (R+) · 2 anos):\n\nPossibilidade dupla de pré-requisito (CG ou GO) foca oncoplastia e diagnóstico mamário.\n\n2) Ocupação & Risco de Ociosidade:\n\n2,13 c/v no ENARE (98 inscritos / 46 vagas); referência nacional em ICESP, Pérola Byington, INCA e Hospital de Amor.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "cir_ap_digestivo",
    "name": "Cirurgia do Aparelho Digestivo",
    "category": "r_plus_cirurgica",
    "categoryLabel": "Anos Adicionais (R+) · Cirúrgica",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Cirurgia Geral (3 anos)",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso pós-CG (28–33 anos)",
      "genderShare": "Maioria masculina (~75%)",
      "occupancyAndIdleness": "Concentrada em grandes hospitais universitários e centros de transplante hepático/bariátrica (HC-FMUSP, UNICAMP, UNIFESP, HCPA).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentrada em grandes hospitais universitários e centros de transplante hepático/bariátrica (HC-FMUSP, UNICAMP, UNIFESP, HCPA)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Cirurgia do Aparelho Digestivo (Anos Adicionais (R+) · 2 anos):\n\nAbrange cirurgia hepato-bilio-pancreática, transplantes digestivos, esôfago-gástrica e bariátrica.\n\n2) Ocupação & Risco de Ociosidade:\n\nConcentrada em grandes hospitais universitários e centros de transplante hepático/bariátrica (HC-FMUSP, UNICAMP, UNIFESP, HCPA).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "cirurgia_oncologica",
    "name": "Cirurgia Oncológica",
    "category": "r_plus_cirurgica",
    "categoryLabel": "Anos Adicionais (R+) · Cirúrgica",
    "modality": "Anos Adicionais (R+)",
    "duration": "3 anos",
    "prerequisite": "Cirurgia Geral (3 anos)",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso pós-CG (28–34 anos)",
      "genderShare": "Maioria masculina (~70–75%)",
      "occupancyAndIdleness": "Forte procura nos grandes centros oncológicos (INCA, A.C.Camargo, Hospital de Amor, ICESP, Amaral Carvalho); série geral ENARE: N/D oficial isolado.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Forte procura nos grandes centros oncológicos (INCA, A.C.Camargo, Hospital de Amor, ICESP, Amaral Carvalho); série geral ENARE: N/D oficial isolado."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Cirurgia Oncológica (Anos Adicionais (R+) · 3 anos):\n\nCirurgia de alta complexidade multidisciplinar voltada a ressecções tumorais radicais.\n\n2) Ocupação & Risco de Ociosidade:\n\nForte procura nos grandes centros oncológicos (INCA, A.C.Camargo, Hospital de Amor, ICESP, Amaral Carvalho); série geral ENARE: N/D oficial isolado.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "cirurgia_pediatrica",
    "name": "Cirurgia Pediátrica",
    "category": "r_plus_cirurgica",
    "categoryLabel": "Anos Adicionais (R+) · Cirúrgica",
    "modality": "Anos Adicionais (R+)",
    "duration": "3 anos",
    "prerequisite": "Cirurgia Geral (3 anos)",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso pós-CG (28–34 anos)",
      "genderShare": "Participação feminina crescente (~45–50%)",
      "occupancyAndIdleness": "Vagas concentradas em hospitais infantis terciários e maternidades de alto risco (ICr-FMUSP, IFF/Fiocruz, Pequeno Príncipe, IMIP, Sabará/Santa Casa).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Vagas concentradas em hospitais infantis terciários e maternidades de alto risco (ICr-FMUSP, IFF/Fiocruz, Pequeno Príncipe, IMIP, Sabará/Santa Casa)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Cirurgia Pediátrica (Anos Adicionais (R+) · 3 anos):\n\nAtua desde cirurgia neonatal corretiva de malformações congênitas até oncologia pediátrica.\n\n2) Ocupação & Risco de Ociosidade:\n\nVagas concentradas em hospitais infantis terciários e maternidades de alto risco (ICr-FMUSP, IFF/Fiocruz, Pequeno Príncipe, IMIP, Sabará/Santa Casa).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "cirurgia_toracica",
    "name": "Cirurgia Torácica",
    "category": "r_plus_cirurgica",
    "categoryLabel": "Anos Adicionais (R+) · Cirúrgica",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Cirurgia Geral (3 anos)",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso pós-CG (28–33 anos)",
      "genderShare": "Predomínio masculino (~80%)",
      "occupancyAndIdleness": "Nicho cirúrgico com poucas vagas concentradas em centros como InCor/FMUSP, Messejana (CE), Pereira Filho (RS) e INCA; séries isoladas: N/D oficial.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Nicho cirúrgico com poucas vagas concentradas em centros como InCor/FMUSP, Messejana (CE), Pereira Filho (RS) e INCA; séries isoladas: N/D oficial."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Cirurgia Torácica (Anos Adicionais (R+) · 2 anos):\n\nEnvolve cirurgia pulmonar videotoracoscópica/robótica, traqueia e transplante pulmonar.\n\n2) Ocupação & Risco de Ociosidade:\n\nNicho cirúrgico com poucas vagas concentradas em centros como InCor/FMUSP, Messejana (CE), Pereira Filho (RS) e INCA; séries isoladas: N/D oficial.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "cirurgia_cabeca_pescoco",
    "name": "Cirurgia de Cabeça e Pescoço",
    "category": "r_plus_cirurgica",
    "categoryLabel": "Anos Adicionais (R+) · Cirúrgica",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Cirurgia Geral ou Otorrinolaringologia",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso pós-CG ou pós-Otorrino (28–33 anos)",
      "genderShare": "Maioria masculina (~70–75%)",
      "occupancyAndIdleness": "Concentrada em serviços oncológicos e grandes hospitais terciários (INCA, ICESP, A.C.Camargo, Barretos, Santa Casa SP, Liga Contra o Câncer RN).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentrada em serviços oncológicos e grandes hospitais terciários (INCA, ICESP, A.C.Camargo, Barretos, Santa Casa SP, Liga Contra o Câncer RN)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Cirurgia de Cabeça e Pescoço (Anos Adicionais (R+) · 2 anos):\n\nFoco em neoplasias tireoidianas avançadas, cavidade oral, laringe e glândulas salivares.\n\n2) Ocupação & Risco de Ociosidade:\n\nConcentrada em serviços oncológicos e grandes hospitais terciários (INCA, ICESP, A.C.Camargo, Barretos, Santa Casa SP, Liga Contra o Câncer RN).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "cirurgia_mao",
    "name": "Cirurgia da Mão",
    "category": "r_plus_cirurgica",
    "categoryLabel": "Anos Adicionais (R+) · Cirúrgica",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Ortopedia e Traumatologia ou Cirurgia Plástica",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso pós-Ortopedia ou pós-Cirurgia Plástica (28–34 anos)",
      "genderShare": "Predomínio masculino (~80%+)",
      "occupancyAndIdleness": "Vagas enxutas concentradas em institutos de trauma/ortopedia (IOT-FMUSP, UNIFESP, INTO, Hospital João XXIII); séries anuais: N/D oficial.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Vagas enxutas concentradas em institutos de trauma/ortopedia (IOT-FMUSP, UNIFESP, INTO, Hospital João XXIII); séries anuais: N/D oficial."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Cirurgia da Mão (Anos Adicionais (R+) · 2 anos):\n\nMicrocirurgia reconstrutiva, lesões de plexo braquial e trauma complexo de membro superior.\n\n2) Ocupação & Risco de Ociosidade:\n\nVagas enxutas concentradas em institutos de trauma/ortopedia (IOT-FMUSP, UNIFESP, INTO, Hospital João XXIII); séries anuais: N/D oficial.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "neonatologia",
    "name": "Neonatologia",
    "category": "r_plus_pediatria",
    "categoryLabel": "Anos Adicionais (R+) · Pediatria",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Pediatria (3 anos)",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso típico pós-Pediatria (28–33 anos)",
      "genderShare": ">80% mulheres (acompanha perfil fortemente feminino da Pediatria)",
      "occupancyAndIdleness": "No ENARE registra ~0,7–0,8 c/v (excedente de vagas em chamadas nacionais), enquanto maternidades de ponta (ICr/FMUSP, CAISM/UNICAMP, UNIFESP, IFF, MEAC/UFC) preenchem bem.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: ~0,7–0,8 c/v",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: ~0,7–0,8 c/v",
        "tendencia": "No ENARE registra ~0,7–0,8 c/v (excedente de vagas em chamadas nacionais), enquanto maternidades de ponta (ICr/FMUSP, CAISM/UNICAMP, UNIFESP, IFF, MEAC/UFC) preenchem bem."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial consolidado",
        "y2024": "N/D oficial isolado",
        "y2025": "~0,7–0,8 c/v",
        "y2026": "~0,7–0,8 c/v",
        "y2027": "Edital anual vigente",
        "vagasObs": "Quadro R+ Pediatria ENARE · Relação <1 c/v no ENARE indica sobra de vagas nacionalmente, exceto grandes centros (IFF, CAISM, ICr)"
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Neonatologia (Anos Adicionais (R+) · 2 anos):\n\nÁrea essencial em UTIs neonatais, reanimação e seguimento de prematuros extremos.\n\n2) Ocupação & Risco de Ociosidade:\n\nNo ENARE registra ~0,7–0,8 c/v (excedente de vagas em chamadas nacionais), enquanto maternidades de ponta (ICr/FMUSP, CAISM/UNICAMP, UNIFESP, IFF, MEAC/UFC) preenchem bem.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "uti_pediatrica",
    "name": "Medicina Intensiva Pediátrica (UTI Pediátrica)",
    "category": "r_plus_pediatria",
    "categoryLabel": "Anos Adicionais (R+) · Pediatria",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Pediatria (3 anos)",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso típico pós-Pediatria (28–33 anos)",
      "genderShare": "Maioria feminina expressiva (>75%)",
      "occupancyAndIdleness": "Oferta distribuída entre hospitais infantis e universitários (ICr, UNIFESP, UNICAMP, Pequeno Príncipe, HCPA, Sabará, HINSG); série isolada ENARE: N/D oficial.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Oferta distribuída entre hospitais infantis e universitários (ICr, UNIFESP, UNICAMP, Pequeno Príncipe, HCPA, Sabará, HINSG); série isolada ENARE: N/D oficial."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Medicina Intensiva Pediátrica (UTI Pediátrica) (Anos Adicionais (R+) · 2 anos):\n\nAlta complexidade no suporte avançado de vida, sepse pediátrica e pós-operatório infantil.\n\n2) Ocupação & Risco de Ociosidade:\n\nOferta distribuída entre hospitais infantis e universitários (ICr, UNIFESP, UNICAMP, Pequeno Príncipe, HCPA, Sabará, HINSG); série isolada ENARE: N/D oficial.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "cardiologia_pediatrica",
    "name": "Cardiologia Pediátrica",
    "category": "r_plus_pediatria",
    "categoryLabel": "Anos Adicionais (R+) · Pediatria",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Pediatria ou Cardiologia",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso pós-Pediatria ou Cardiologia (28–33 anos)",
      "genderShare": "Forte presença feminina (~65–75%)",
      "occupancyAndIdleness": "Concentrada em centros de cardiopatia congênita (InCor, Dante, UNIFESP, Pequeno Príncipe, IMIP, Hospital da Criança Brasília).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentrada em centros de cardiopatia congênita (InCor, Dante, UNIFESP, Pequeno Príncipe, IMIP, Hospital da Criança Brasília)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Cardiologia Pediátrica (Anos Adicionais (R+) · 2 anos):\n\nAtua em ecocardiografia fetal/pediátrica, hemodinâmica congênita e seguimento clínico.\n\n2) Ocupação & Risco de Ociosidade:\n\nConcentrada em centros de cardiopatia congênita (InCor, Dante, UNIFESP, Pequeno Príncipe, IMIP, Hospital da Criança Brasília).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "neurologia_pediatrica",
    "name": "Neurologia Pediátrica",
    "category": "r_plus_pediatria",
    "categoryLabel": "Anos Adicionais (R+) · Pediatria",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Pediatria ou Neurologia",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso pós-Pediatria ou Neurologia (28–33 anos)",
      "genderShare": "Maioria feminina (~70%+)",
      "occupancyAndIdleness": "Alta demanda assistencial frente ao número restrito de especialistas no Brasil (destaques: HC-FMUSP, UNICAMP, UNIFESP, HCPA, Pequeno Príncipe).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Alta demanda assistencial frente ao número restrito de especialistas no Brasil (destaques: HC-FMUSP, UNICAMP, UNIFESP, HCPA, Pequeno Príncipe)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Neurologia Pediátrica (Anos Adicionais (R+) · 2 anos):\n\nManejo de epilepsias infantis, transtornos do neurodesenvolvimento e doenças neuromusculares.\n\n2) Ocupação & Risco de Ociosidade:\n\nAlta demanda assistencial frente ao número restrito de especialistas no Brasil (destaques: HC-FMUSP, UNICAMP, UNIFESP, HCPA, Pequeno Príncipe).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "endocrinologia_pediatrica",
    "name": "Endocrinologia Pediátrica",
    "category": "r_plus_pediatria",
    "categoryLabel": "Anos Adicionais (R+) · Pediatria",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Pediatria ou Endocrinologia",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso pós-Pediatria ou Endocrinologia (28–33 anos)",
      "genderShare": "Forte predomínio feminino (>80%)",
      "occupancyAndIdleness": "Vagas concentradas em hospitais universitários de capitais (HC-FMUSP, UNIFESP, UNICAMP, UFMG, UFRGS/HCPA).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Vagas concentradas em hospitais universitários de capitais (HC-FMUSP, UNIFESP, UNICAMP, UFMG, UFRGS/HCPA)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Endocrinologia Pediátrica (Anos Adicionais (R+) · 2 anos):\n\nFoco em DM1 infantil, distúrbios do crescimento, puberdade e doenças congênitas da tireoide/adrenal.\n\n2) Ocupação & Risco de Ociosidade:\n\nVagas concentradas em hospitais universitários de capitais (HC-FMUSP, UNIFESP, UNICAMP, UFMG, UFRGS/HCPA).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "pneumologia_pediatrica",
    "name": "Pneumologia Pediátrica",
    "category": "r_plus_pediatria",
    "categoryLabel": "Anos Adicionais (R+) · Pediatria",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Pediatria (3 anos)",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso pós-Pediatria (28–33 anos)",
      "genderShare": "Maioria feminina (~75%)",
      "occupancyAndIdleness": "Oferta em centros terciários universitários (ICr-FMUSP, UNICAMP, HCPA, HIAS-CE, UFMG); séries isoladas: N/D oficial.",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Oferta em centros terciários universitários (ICr-FMUSP, UNICAMP, HCPA, HIAS-CE, UFMG); séries isoladas: N/D oficial."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Pneumologia Pediátrica (Anos Adicionais (R+) · 2 anos):\n\nManejo de asma grave infantil, fibrose cística, bronquiolite obliterante e discinesia ciliar.\n\n2) Ocupação & Risco de Ociosidade:\n\nOferta em centros terciários universitários (ICr-FMUSP, UNICAMP, HCPA, HIAS-CE, UFMG); séries isoladas: N/D oficial.\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "nefrologia_pediatrica",
    "name": "Nefrologia Pediátrica",
    "category": "r_plus_pediatria",
    "categoryLabel": "Anos Adicionais (R+) · Pediatria",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Pediatria ou Nefrologia",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso pós-Pediatria ou Nefrologia (28–33 anos)",
      "genderShare": "Maioria feminina (~75%)",
      "occupancyAndIdleness": "Nicho de alta especialização com poucas vagas em centros transplantadores pediátricos (Hospital do Rim/UNIFESP, ICr-FMUSP, Pequeno Príncipe, HCPA).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Nicho de alta especialização com poucas vagas em centros transplantadores pediátricos (Hospital do Rim/UNIFESP, ICr-FMUSP, Pequeno Príncipe, HCPA)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Nefrologia Pediátrica (Anos Adicionais (R+) · 2 anos):\n\nSíndrome nefrótica infantil, tubulopatias, GNPE e terapia renal substitutiva pediátrica.\n\n2) Ocupação & Risco de Ociosidade:\n\nNicho de alta especialização com poucas vagas em centros transplantadores pediátricos (Hospital do Rim/UNIFESP, ICr-FMUSP, Pequeno Príncipe, HCPA).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  },
  {
    "id": "gastro_pediatrica",
    "name": "Gastroenterologia Pediátrica",
    "category": "r_plus_pediatria",
    "categoryLabel": "Anos Adicionais (R+) · Pediatria",
    "modality": "Anos Adicionais (R+)",
    "duration": "2 anos",
    "prerequisite": "Pediatria (3 anos)",
    "demographics": {
      "timeToPass": "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\nMédia numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade.",
      "ageProfile": "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\nRecorte etário nominal por edital específico de R+: N/D oficial.\n\nCaracterística demográfica da área: Ingresso pós-Pediatria (28–33 anos)",
      "genderShare": "Maioria feminina (>75%)",
      "occupancyAndIdleness": "Concentrada em hospitais-escola e centros de transplante hepático infantil (ICr-FMUSP, UNIFESP, UNICAMP, UFMG, Pequeno Príncipe).",
      "titulationShare": "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."
    },
    "nationalAnnual2020_2026": [
      {
        "ano": "2020",
        "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
      },
      {
        "ano": "2021",
        "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
      },
      {
        "ano": "2022",
        "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
        "vagasConcorrencia": "N/D oficial consolidado por especialidade",
        "tendencia": "Aumento gradual das notas de corte em especialidades R+."
      },
      {
        "ano": "2023",
        "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
        "vagasConcorrencia": "ENARE em expansão; série específica: N/D oficial",
        "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
      },
      {
        "ano": "2024",
        "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
      },
      {
        "ano": "2025",
        "panorama": "DMB/FMUSP 2025 aponta >635 mil médicos ativos; transição inicial ENARE/FGV para matriz INEP-ENAMED.",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
      },
      {
        "ano": "2026–2027",
        "panorama": "ENARE/ENAMED atinge 98.034 inscritos (~8.287 vagas; 11,83 c/v geral); editais 2026/2027 (FUVEST, UNICAMP, UNIFESP, SUS-SP).",
        "vagasConcorrencia": "ENARE: N/D oficial isolado",
        "tendencia": "Concentrada em hospitais-escola e centros de transplante hepático infantil (ICr-FMUSP, UNIFESP, UNICAMP, UFMG, Pequeno Príncipe)."
      }
    ],
    "stateRegionalProfile": [
      {
        "regiao": "Sudeste (SP, RJ, MG, ES)",
        "oferta": ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram).",
        "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
        "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
      },
      {
        "regiao": "Sul (PR, SC, RS)",
        "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
        "oferta": "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis.",
        "obs": "Enchentes do RS em 2024 geraram adaptações pontuais; baixa ociosidade em especialidades hospitalares."
      },
      {
        "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
        "oferta": "Polos consolidados em Recife (SES-PE/IMIP/UFPE), Salvador (SUS-BA/UFBA/OSID), Fortaleza (UFC/Messejana via ENARE), João Pessoa/Campina Grande, Natal e São Luís.",
        "padrao": "Alta disputa nas capitais; vagas remanescentes eventuais no interior/sertão após reopções.",
        "obs": "Migração de processos como o SURCE (CE) e parte das federais para o ENARE ampliou concorrência interestadual."
      },
      {
        "regiao": "Centro-Oeste (DF, GO, MT, MS)",
        "oferta": "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá, Campo Grande e Dourados.",
        "padrao": "Programas específicos de alta complexidade concentrados em DF e Goiânia.",
        "obs": "SES-DF (IADES) e PSU-GO (AREMG) mantêm seleções próprias fortes ao lado do ENARE."
      },
      {
        "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
        "oferta": "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE).",
        "padrao": "Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE).",
        "obs": "Adesão ao ENARE ampliou a visibilidade nacional das vagas da Região Norte."
      }
    ],
    "byMajorProcess": [
      {
        "processo": "ENARE / ENAMED (EBSERH & INEP)",
        "abrangencia": "Nacional (27 UFs)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-SP / FUVEST (HC-FMUSP)",
        "abrangencia": "Nacional (Sede SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "SUS-SP (SES-SP)",
        "abrangencia": "Estadual Unificado (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."
      },
      {
        "processo": "UNICAMP (COMVEST)",
        "abrangencia": "Estadual / Campinas (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "UNIFESP / EPM (COREME)",
        "abrangencia": "Federal Própria (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "USP-RP (HCFMRP)",
        "abrangencia": "Estadual / Ribeirão Preto (SP)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)."
      },
      {
        "processo": "Albert Einstein & Sírio-Libanês",
        "abrangencia": "Privados Top Nacionais (SP/DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "N/D oficial isolado",
        "y2025": "N/D oficial isolado",
        "y2026": "N/D oficial isolado",
        "y2027": "Edital anual vigente",
        "vagasObs": "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."
      },
      {
        "processo": "PSU-MG (AREMG)",
        "abrangencia": "Estadual Unificado (MG)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Multiescolha por hospital",
        "y2025": "Multiescolha por hospital",
        "y2026": "Multiescolha por hospital",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."
      },
      {
        "processo": "SUS-BA (Strix Educação)",
        "abrangencia": "Estadual Unificado (BA)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual BA",
        "y2025": "Unificado Estadual BA",
        "y2026": "Unificado Estadual BA",
        "y2027": "Edital anual vigente",
        "vagasObs": "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."
      },
      {
        "processo": "SES-PE (IAUPE/UPE)",
        "abrangencia": "Estadual Unificado (PE)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PE",
        "y2025": "Unificado Estadual PE",
        "y2026": "Unificado Estadual PE",
        "y2027": "Edital anual vigente",
        "vagasObs": "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."
      },
      {
        "processo": "SES-DF (IADES / FEPECS)",
        "abrangencia": "Distrital Unificado (DF)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Distrital DF",
        "y2025": "Edital Distrital DF",
        "y2026": "Edital Distrital DF",
        "y2027": "Edital anual vigente",
        "vagasObs": "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."
      },
      {
        "processo": "UERJ (CEPUERJ) & SES-RJ",
        "abrangencia": "Estaduais (RJ)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital Próprio RJ",
        "y2025": "Edital Próprio RJ",
        "y2026": "Edital Próprio RJ",
        "y2027": "Edital anual vigente",
        "vagasObs": "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."
      },
      {
        "processo": "HCPA (UFRGS) & AMRIGS (FUNDATEC)",
        "abrangencia": "Sul (RS / SC / MS / RO)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Edital HCPA / AMRIGS",
        "y2025": "Edital HCPA / AMRIGS",
        "y2026": "Edital HCPA / AMRIGS",
        "y2027": "Edital anual vigente",
        "vagasObs": "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."
      },
      {
        "processo": "AMP-PR (Associação Médica do PR)",
        "abrangencia": "Estadual Unificado (PR)",
        "y2020_2023": "N/D oficial isolado",
        "y2024": "Unificado Estadual PR",
        "y2025": "Unificado Estadual PR",
        "y2026": "Unificado Estadual PR",
        "y2027": "Edital anual vigente",
        "vagasObs": "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."
      }
    ],
    "strategicSummary": "1) Resumo Estratégico — Gastroenterologia Pediátrica (Anos Adicionais (R+) · 2 anos):\n\nDoença inflamatória intestinal pediátrica, alergias alimentares complexas, hepatopatias e nutrição infantil.\n\n2) Ocupação & Risco de Ociosidade:\n\nConcentrada em hospitais-escola e centros de transplante hepático infantil (ICr-FMUSP, UNIFESP, UNICAMP, UFMG, Pequeno Príncipe).\n\n3) Fontes Oficiais de Conferência:\n\nDemografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
  }
];
  R.registerResidencyObservatory({
    specialtyDemographicsMeta: specialtyDemographicsMeta,
    specialtyProfilesCatalog: specialtyProfilesCatalog
  });
})(window);
