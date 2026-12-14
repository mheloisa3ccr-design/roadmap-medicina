/**
 * perfis_dossies_instituicoes_2020_2026.js
 * Base estruturada de dossiês por processo/instituição para o Observatório Residência BR:
 *   - Concorrência por especialidade (2020–2026) com séries oficiais verificadas e "N/D oficial" explícito
 *   - Relação de vagas ocupadas por candidato + observações de abandono/ociosidade e migração ENARE/ENAMED
 *   - Perfis institucionais (história, curiosidades, produção científica, contato, destaques e alertas de qualidade/notícias)
 *   - Perfis de banca, mudanças 2020–2026, varredura de assuntos e distratores mais comuns
 *
 * Compatível estritamente com ES2017 (Safari iOS 12+ / macOS WebKit).
 */
(function (global) {
  "use strict";

  var R = global.StudyRoadmap;
  if (!R || typeof R.registerResidencyObservatory !== "function") return;

  var specialtyConcurrencyByProcess = {
    usp_sp: {
      sourceNotice: "Série oficial por especialidade publicada pela FUVEST/HC-FMUSP (2023–2026). Para 2020–2022, os quadros consolidados abertos por área específica constam como N/D oficial nesta base.",
      migrationNote: "Processo próprio contínuo via FUVEST (não migrou ao ENARE).",
      rows: [
        { area: "Clínica Médica", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "~19–20 c/v", y2024: "19,50 c/v (1.014/52)", y2025: "19,81 c/v (1.129/57)", y2026: "20,91 c/v (1.192/57)", note: "Demanda crescente no acesso direto do HC-FMUSP" },
        { area: "Medicina de Família e Comunidade (MFC)", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "~9–10 c/v", y2024: "10,70 c/v (107/10)", y2025: "8,90 c/v (89/10)", y2026: "11,50 c/v (115/10)", note: "Alta ocupação frente à média nacional de MFC" },
        { area: "Cirurgia Geral", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "N/D oficial", y2025: "35–45 c/v (faixa ref.)", y2026: "35–45+ c/v (faixa ref.)", note: "Entre as mais concorridas da FUVEST" },
        { area: "Dermatologia / Neurocirurgia / Otorrino", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "N/D oficial", y2025: ">45–70 c/v (faixa ref.)", y2026: ">45–70 c/v (faixa ref.)", note: "Otorrino e Neurocirurgia lideram picos históricos" }
      ]
    },
    enare_enamed: {
      sourceNotice: "Quadros oficiais EBSERH/FGV (2024–2025) e INEP-ENAMED (2026). De 2020 a 2022, a adesão gradual de hospitais impede comparação homogênea direta por especialidade (N/D oficial consolidado).",
      migrationNote: "Processo unificado nacional (EBSERH/MEC; a partir de 2025/2026 integrado ao ENAMED/INEP). Absorveu múltiplas federais e estaduais.",
      rows: [
        { area: "Clínica Médica", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "~12–13 c/v", y2024: "13,17 c/v (5.282/401)", y2025: "12,29 c/v (7.557/615)", y2026: "12,20 c/v (13.425/1.100)", note: "Vagas quase dobraram em 2026 com adesão nacional" },
        { area: "Medicina de Família e Comunidade (MFC)", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "~2,8–3,0 c/v", y2024: "3,07 c/v (1.067/347)", y2025: "4,28 c/v (2.484/581)", y2026: "7,82 c/v (7.774/994)", note: "Salto acentuado de inscritos impulsionado por bônus 10% e ENAMED" },
        { area: "Geral Acesso Direto & R+", y2020: "~6–7 c/v", y2021: "~7–8 c/v", y2022: "~8,5 c/v", y2023: "~10,8 c/v", y2024: "~9,5–10 c/v", y2025: "~11,2 c/v", y2026: "11,83 c/v (98.034/8.287)", note: "Consolidação nacional de 98 mil inscritos" }
      ]
    },
    unicamp: {
      sourceNotice: "Dados oficiais publicados pela COREME/COMVEST-UNICAMP (2024–2026). Séries anteriores por especialidade (2020–2023) constam como N/D oficial nesta compilação.",
      migrationNote: "Processo próprio contínuo via COMVEST/COREME-UNICAMP (não aderiu ao ENARE).",
      rows: [
        { area: "Clínica Médica", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "~15,3 c/v", y2025: "18,11 c/v (634/35)", y2026: "15,54 c/v (575/37)", note: "Estabilidade com leve ampliação de vagas em 2026" },
        { area: "Cirurgia Geral", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "~32,0 c/v", y2025: "32,36 c/v (453/14)", y2026: "40,25 c/v (483/12)", note: "Alta pressão em 2026 pela redução de 14 para 12 vagas" },
        { area: "Pediatria", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "~13,0 c/v", y2025: "14,94 c/v (239/16)", y2026: "13,19 c/v (211/16)", note: "Manutenção de 16 vagas anuais" },
        { area: "Dermatologia", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "~48,0 c/v", y2025: "54,20 c/v (271/5)", y2026: "48,80 c/v (244/5)", note: "Especialidade mais disputada em razão candidato/vaga" }
      ]
    },
    unifesp: {
      sourceNotice: "Relatórios oficiais COREME-EPM/UNIFESP (2024–2026). Para 2020–2023 por especialidade individualizada, N/D oficial.",
      migrationNote: "Processo próprio contínuo da Escola Paulista de Medicina (COREME/VUNESP; não migrou ao ENARE).",
      rows: [
        { area: "Clínica Médica", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "14,29 c/v (710/49)", y2025: "18,54 c/v (890/48)", y2026: "17,40 c/v (905/52)", note: "Inscritos cresceram para >900 em Clínica Médica" },
        { area: "Cirurgia Geral", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "28,06 c/v (477/17)", y2025: "38,38 c/v (614/16)", y2026: "44,00 c/v (704/16)", note: "Escalada contínua na demanda cirúrgica" },
        { area: "Pediatria", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "9,61 c/v (173/18)", y2025: "12,88 c/v (219/17)", y2026: "N/D oficial isolado (AD ~23–24 c/v)", note: "Crescimento em 2025 antes da consolidação AD 2026" },
        { area: "Dermatologia", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "39,38 c/v (315/8)", y2025: "47,50 c/v (380/8)", y2026: "46,25 c/v (370/8)", note: "Estabilidade acima de 46 c/v" }
      ]
    },
    usp_rp: {
      sourceNotice: "Quadros oficiais HCFMRP/USP-RP (2024–2026). Para 2020–2023 por área específica, N/D oficial nesta base.",
      migrationNote: "Processo próprio contínuo da Faculdade de Medicina de Ribeirão Preto (não migrou ao ENARE).",
      rows: [
        { area: "Clínica Médica", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "~14,0 c/v", y2025: "14,36 c/v (517/36)", y2026: "15,00 c/v (510/34)", note: "Alta estabilidade no Acesso Direto" },
        { area: "Cirurgia Geral", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "~25,0 c/v", y2025: "25,47 c/v (382/15)", y2026: "27,53 c/v (413/15)", note: "Forte atração regional do interior paulista" },
        { area: "Pediatria", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "~11,5 c/v", y2025: "12,94 c/v (233/18)", y2026: "11,65 c/v (233/20)", note: "Ampliação de 18 para 20 vagas em 2026" },
        { area: "Dermatologia", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "~32,0 c/v", y2025: "34,17 c/v (205/6)", y2026: "34,67 c/v (208/6)", note: "Concorrência >34 c/v sustentada" }
      ]
    },
    sus_sp: {
      sourceNotice: "Faixas oficiais SUS-SP/SES-SP & Quadrix/VUNESP/Consesp (2024–2026). Por agregar dezenas de instituições no leilão pós-prova, o SUS-SP não publica candidato/vaga isolado por hospital antes da escolha de vagas (N/D oficial por hospital).",
      migrationNote: "Processo estadual unificado contínuo da SES-SP (não migrou ao ENARE); escolha presencial/online por nota após resultado.",
      rows: [
        { area: "Cirurgia Geral (Acesso Direto)", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "~20,76 c/v", y2025: "~22–25 c/v", y2026: "~24–26,5 c/v", note: "Especialidade com maior disputa de corte entre as básicas" },
        { area: "Clínica Médica (Acesso Direto)", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "~9,5–11 c/v (>240 vagas)", y2025: "~11–13 c/v", y2026: "~12–14 c/v (~300+ vagas)", note: "Grande oferta de vagas na capital e interior; nota de corte varia por hospital no leilão" },
        { area: "Medicina de Família e Comunidade / Pediatria", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "N/D oficial por hospital", y2025: "Menor relação c/v na base", y2026: "Ocupação dependente de chamadas", note: "Hospital específico só é escolhido na etapa de alocação" }
      ]
    },
    albert_einstein: {
      sourceNotice: "Publicações oficiais Ensino Einstein / VUNESP / FGV (2024–2026). Séries detalhadas anuais completas constam como N/D oficial quando não disponibilizadas pela instituição.",
      migrationNote: "Processo próprio (não migrou ao ENARE); inclui 1ª fase objetiva + OSCE/arguição na 2ª fase.",
      rows: [
        { area: "Geral Acesso Direto", y2020: "~25–30 c/v", y2021: "~28–32 c/v", y2022: "~32–36 c/v", y2023: "~35–38 c/v", y2024: "~40 c/v", y2025: "~41–42 c/v", y2026: ">42 c/v", note: "Entre os processos privados mais concorridos do Brasil" },
        { area: "Cirurgia Geral", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: ">120 c/v", y2025: ">130 c/v", y2026: ">130 c/v", note: "Altíssima concentração em poucas vagas" },
        { area: "Clínica Médica", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "~50 c/v", y2025: "~55–60 c/v", y2026: "~55–60+ c/v", note: "Exige desempenho elevado na prova prática OSCE" }
      ]
    },
    sirio_libanes: {
      sourceNotice: "Boletins oficiais HSL / FCC & VUNESP. Campos sem tabela nominal aberta no portal público estão marcados como N/D oficial.",
      migrationNote: "Processo próprio contínuo (SP e unidade DF — não migrou ao ENARE).",
      rows: [
        { area: "Clínica Médica", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: ">90 c/v (faixa)", y2025: "~104 c/v", y2026: "~95–105+ c/v", note: "Pico extremo de relação candidato/vaga em Clínica Médica" },
        { area: "Cirurgia Geral / Pediatria / GO", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "N/D oficial", y2025: "Alta seletividade", y2026: "Alta seletividade", note: "Vagas enxutas com 2ª fase prático-curricular" }
      ]
    },
    hcpa_ufrgs: {
      sourceNotice: "Boletins oficiais HCPA / FAURGS-UFRGS (2024–2026). Para anos sem série pública aberta completa, indica-se N/D oficial.",
      migrationNote: "Processo próprio tradicional (não aderiu ao ENARE como seleção única; manteve edital HCPA).",
      rows: [
        { area: "Clínica Médica", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "~16–18 c/v", y2025: "~16–18 c/v", y2026: "~16–18+ c/v", note: "Referência federal do Sul com alta taxa de retenção" },
        { area: "Cirurgia Geral", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "~30–35 c/v", y2025: "~30–35 c/v", y2026: "~30–35+ c/v", note: "Alta procura regional RS/SC" }
      ]
    },
    uerj: {
      sourceNotice: "Publicações CEPUERJ / HUPE-UERJ (2024–2026). Anos anteriores sem publicação detalhada por área figuram como N/D oficial.",
      migrationNote: "Processo próprio contínuo da UERJ/CEPUERJ (não migrou ao ENARE).",
      rows: [
        { area: "Clínica Médica", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "~30 c/v", y2025: "~30 c/v", y2026: "~30+ c/v", note: "Uma das maiores concorrências do Estado do Rio" },
        { area: "Cirurgia Geral", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: ">70 c/v", y2025: ">70 c/v", y2026: ">70 c/v", note: "Forte concentração em vagas cirúrgicas no HUPE" }
      ]
    },
    psu_mg: {
      sourceNotice: "AREMG / PSU-MG publica listas de pontuação e convocações por programa, variando conforme hospital aderente. Sem consolidação única 2020–2026 por sub-hospital aberta, registra-se N/D oficial específico.",
      migrationNote: "Processo estadual unificado pela AREMG com dezenas de hospitais (inclui FHEMIG, UFMG parcial/histórico e santas casas); parte das federais de MG migrou ao ENARE enquanto o PSU-MG segue ativo.",
      rows: [
        { area: "Clínica Médica / Cirurgia Geral / Dermatologia", y2020: "N/D oficial unif.", y2021: "N/D oficial unif.", y2022: "N/D oficial unif.", y2023: "N/D oficial unif.", y2024: "Alta disputa nos hospitais de BH", y2025: "Disputa múltipla por escolha de hospital", y2026: "Disputa múltipla por escolha de hospital", note: "Candidato escolhe múltiplas instituições no mesmo edital AREMG" },
        { area: "Medicina de Família e Comunidade (MFC)", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "Baixa/média c/v", y2024: "Menor c/v; vagas remanescentes no interior", y2025: "Vagas remanescentes em editais complementares", y2026: "Editais de reopção após 1ª chamada", note: "Diferença expressiva entre capital (BH) e municípios do interior" }
      ]
    },
    surce_ce: {
      sourceNotice: "Histórico SURCE/UFC-ESP-CE (2020–2024) e transição para o ENARE/ENAMED (2025–2026). Séries isoladas de 2025–2026 passam a integrar a estatística nacional ENARE.",
      migrationNote: "MIGRAÇÃO CONFIRMADA AO ENARE: O Ceará unificou sua seleção principal (UFC, ESP-CE, SESA, UFCA) ao ENARE a partir do ciclo 2025/2026.",
      rows: [
        { area: "Clínica Médica / Cirurgia Geral / Pediatria", y2020: "SURCE ativo (~8–15 c/v)", y2021: "SURCE ativo", y2022: "SURCE ativo", y2023: "SURCE ativo", y2024: "Último ciclo SURCE próprio", y2025: "Migrado ao ENARE (~12,3 c/v CM nac.)", y2026: "ENARE/ENAMED (~11,83 c/v geral)", note: "Consultar notas e concorrência na fila unificada ENARE" }
      ]
    },
    ses_pb_esp: {
      sourceNotice: "Editais ESP-PB / SES-PB e adesões federais (UFPB/HULW e UFCG/HUAC) no ENARE. Séries numéricas anuais detalhadas por especialidade no portal estadual constam como N/D oficial consolidado.",
      migrationNote: "PARCIAL ENARE: UFPB e UFCG integram o ENARE; ESP-PB/SES-PB coordena vagas estaduais em Campina Grande, João Pessoa, Patos e Sertão.",
      rows: [
        { area: "Clínica Médica / MFC / Pediatria / Cirurgia Geral", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "Edital estadual + vagas ENARE", y2025: "Edital estadual + vagas ENARE", y2026: "Integração ENARE (federais) e seleção PB", note: "Acompanhar publicações oficiais da ESP-PB e portal ENARE" }
      ]
    },
    forcas_armadas: {
      sourceNotice: "Editais militares (Exército/EsFCEx, Marinha/HNMD, Aeronáutica/DIRSA e HFA-DF). Vagas específicas de Residência Médica (CEM / Oficiais Médicos) costumam exigir quadro militar ou processo próprio.",
      migrationNote: "Seleções autônomas das Forças Armadas (não participam do leilão civil ENARE, exceto HFA quando disponibiliza vagas civis específicas em edital).",
      rows: [
        { area: "Clínica Médica / Cirurgia Geral / Ortopedia / Anestesiologia", y2020: "N/D oficial unif.", y2021: "N/D oficial unif.", y2022: "N/D oficial unif.", y2023: "Edital específico por Força", y2024: "Vagas restritas / quadro próprio", y2025: "HFA (DF) e hospitais militares RJ/SP/RS/AM", y2026: "Seleção própria + carreira militar", note: "Exige inspeção de saúde, TAF e critérios estatutários além da prova teórica" }
      ]
    },
    sociedades_amb_cnrm: {
      sourceNotice: "Provas de Título de Especialista (AMB / Sociedades de Especialidade: SBC, SBP, SBPT, SBN, SBEM, AMB) e regulação CNRM/MEC. Não são processos de acesso direto de R1 (N/D oficial para R1).",
      migrationNote: "Exames de Titulação (pós-residência ou comprovação de tempo de serviço conforme edital AMB/Sociedade); distintos da matrícula CNRM R1.",
      rows: [
        { area: "Título de Especialista (Clínica, Cardio, Pneumo, Endo, Nefro)", y2020: "Prova anual por Sociedade", y2021: "Prova anual por Sociedade", y2022: "Exigência CNRM/AMB atualizada", y2023: "Prova teórica + prático-oral/currículo", y2024: "Exame nacional unificado por especialidade", y2025: "Atualizações de diretrizes 2025–2026", y2026: "Exige RQE prévio ou residência CNRM concluída", note: "Concorrência não se aplica como vaga limitada (aprovação por nota mínima de corte >= 60–70%)" }
      ]
    },
    __default_publica: {
      sourceNotice: "A instituição ou rede pública não disponibiliza série histórica pública consolidada 2020–2026 por especialidade de forma unificada; campos sem divulgação oficial constam como N/D oficial.",
      migrationNote: "Verificar no card da instituição se o ingresso permanece em edital próprio/estadual ou foi migrado para o ENARE/ENAMED.",
      rows: [
        { area: "Clínica Médica / Cirurgia Geral / Pediatria / GO / MFC", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "Consultar edital COREME / ENARE", y2025: "Consultar edital COREME / ENARE", y2026: "Consultar edital COREME / ENARE", note: "Sem publicação tabular aberta ano a ano por especialidade no portal consultado" }
      ]
    },
    __default_privada: {
      sourceNotice: "Muitas IES privadas de graduação atuam exclusivamente na graduação/internato ou em parcerias hospitalares/ENARE sem manter edital próprio de Residência Médica (PRM CNRM). Onde não há PRM próprio publicado, indica-se N/D oficial (sem edital PRM próprio).",
      migrationNote: "Diferenciar rigorosamente processo de ingresso na graduação (vestibular/ENEM) de Residência Médica credenciada CNRM.",
      rows: [
        { area: "Programas de Residência Médica (PRM CNRM)", y2020: "N/D oficial", y2021: "N/D oficial", y2022: "N/D oficial", y2023: "N/D oficial", y2024: "Verificar convênio ENARE / hospitais parceiros", y2025: "Verificar convênio ENARE / hospitais parceiros", y2026: "Verificar convênio ENARE / hospitais parceiros", note: "Instituições sem edital PRM próprio não divulgam candidato/vaga de residência" }
      ]
    }
  };

  var occupancyAbandonmentByProcess = {
    usp_sp: {
      ratioOccupiedPerCandidate: "~1 vaga ocupada por ~13,78 candidatos inscritos (geral) e ~100% de preenchimento no Acesso Direto",
      occupancyPct2023: "~99–100% (Acesso Direto)",
      occupancyPct2024: "~100% (Acesso Direto)",
      abandonmentObservation: "No HC-FMUSP, a evasão no Acesso Direto é residual (<2%), concentrada em eventuais desistências precoces de reopção para outro serviço ou subespecialidades R+ muito específicas; vagas não preenchidas ocorrem quase exclusivamente em áreas superespecializadas sem candidatos aptos na arguição.",
      migrationObservation: "Mantém processo seletivo próprio pela FUVEST sem previsão de adesão ao ENARE."
    },
    enare_enamed: {
      ratioOccupiedPerCandidate: "Cerca de 1 vaga ofertada para cada 11,83 candidatos em 2026 (98.034 inscritos / 8.287 vagas); taxa nacional de ocupação R1 CNRM subiu de 77,7% (2023) para 80,8% (2024)",
      occupancyPct2023: "77,7% (média nacional CNRM R1 — 5.254 ociosas/23.526)",
      occupancyPct2024: "80,8% (média nacional CNRM R1 — 4.659 ociosas/24.210)",
      abandonmentObservation: "OBSERVAÇÃO DE ABANDONO E OCIOSIDADE: Segundo dados CNRM/MEC e Demografia Médica (FMUSP/AMB), persistem 19,2% de ociosidade em R1 (e ~27,9% no estoque total R1–R3+, >21 mil vagas). As maiores perdas ocorrem por: (1) desistência em cascata quando o aprovado assume outra instituição em 2ª/3ª chamada após encerramento do prazo CNRM de remanejamento (março); (2) abandono ao longo do R1 motivado pela bolsa congelada (~R$ 4.106,09) frente à remuneração imediata em plantões; e (3) ociosidade estrutural de ~44–50% em Medicina de Família e Comunidade e >70% em Patologia Clínica em polos fora dos grandes centros.",
      migrationObservation: "Porta de entrada unificada (EBSERH + INEP/ENAMED) para a maioria dos hospitais universitários federais e dezenas de redes estaduais/municipais."
    },
    sus_sp: {
      ratioOccupiedPerCandidate: "~95–99% de ocupação nos grandes hospitais da capital e ~85–95% em redes do interior após sucessivas chamadas",
      occupancyPct2023: "~93–96%",
      occupancyPct2024: "~94–97%",
      abandonmentObservation: "Como a escolha da instituição funciona por ranqueamento de nota em múltiplas chamadas, há rotatividade elevada nas primeiras semanas (candidatos aprovados também na USP/UNIFESP/UNICAMP/IAMSPE desistem da vaga SUS-SP), gerando reabertura de vagas em especialidades básicas no interior e em MFC.",
      migrationObservation: "Permanece como seleção estadual unificada da SES-SP (não migrou ao ENARE)."
    },
    surce_ce: {
      ratioOccupiedPerCandidate: "Histórico SURCE ~90–96% em especialidades hospitalares; MFC com vagas ociosas antes das chamadas extras",
      occupancyPct2023: "~88–93%",
      occupancyPct2024: "~90–94% (transição ENARE)",
      abandonmentObservation: "Antes da migração ao ENARE, o SURCE registrava desistências em cascata de aprovados que migravam para São Paulo ou outras capitais; com o ENARE, o ranqueamento nacional reduziu parte da duplicidade de matrículas, mas a ociosidade persiste em programas interioranos.",
      migrationObservation: "Encerrou seleção unificada estadual isolada e migrou ao ENARE a partir do ciclo 2025/2026."
    },
    psu_mg: {
      ratioOccupiedPerCandidate: "Alta ocupação (>95%) na Região Metropolitana de BH e média de ~70–85% em programas do interior/MFC",
      occupancyPct2023: "~85–90%",
      occupancyPct2024: "~86–92%",
      abandonmentObservation: "O formato multiescolha da AREMG gera sucessivas rodadas de desistência simultânea quando candidatos aprovados em mais de um hospital da FHEMIG ou do interior optam pela capital ou pelo ENARE/UFMG, motivando editais de vagas remanescentes até o limite legal da CNRM.",
      migrationObservation: "PSU-MG (AREMG) segue ativo para dezenas de hospitais estaduais, filantrópicos e municipais; parte das universidades federais de MG (como UFJF, UFTM, UFU, UFOP, UFLA, UFVJM e parte da UFMG) utiliza o ENARE."
    },
    forcas_armadas: {
      ratioOccupiedPerCandidate: "Ocupação variável conforme inspeção de saúde e quadro de oficiais médicos (N/D oficial consolidado)",
      occupancyPct2023: "N/D oficial unificado",
      occupancyPct2024: "N/D oficial unificado",
      abandonmentObservation: "Desistências ligam-se sobretudo à incompatibilidade com o regime militar, realocação de posto ou opção por vagas civis com menor carga administrativa; algumas especialidades em hospitais militares de guarnição têm sobra de vagas quando não há candidatos habilitados no exame físico/psicológico.",
      migrationObservation: "Regime próprio das Forças Armadas (Exército, Marinha e Aeronáutica), independente do ENARE."
    },
    sociedades_amb_cnrm: {
      ratioOccupiedPerCandidate: "Não se aplica (exame certificador de Título de Especialista por nota de corte, sem limite fixo de vagas)",
      occupancyPct2023: "Não aplicável (certificação)",
      occupancyPct2024: "Não aplicável (certificação)",
      abandonmentObservation: "Não há ociosidade de vaga assistencial; o fenômeno observado é o índice de reprovação nos exames de suficiência (média de aprovação variável entre 40% e 70% conforme a sociedade e a exigência de RQE/tempo de atuação).",
      migrationObservation: "Normatização contínua CNRM/MEC: desde 2023, a CNRM intensificou o descredenciamento e a suspensão de programas cronicamente ociosos por 2 anos consecutivos ou sem preceptoria adequada."
    },
    __default_publica: {
      ratioOccupiedPerCandidate: "Referência nacional CNRM R1: 80,8% de ocupação média (2024); hospitais universitários de capitais alcançam ~95–100%, enquanto redes estaduais/municipais variam de 65% a 95%",
      occupancyPct2023: "N/D oficial local (ref. CNRM: 77,7%)",
      occupancyPct2024: "N/D oficial local (ref. CNRM: 80,8%)",
      abandonmentObservation: "Principais causas documentadas pela CNRM/Demografia Médica e imprensa médica: (1) desistências múltiplas entre listas de chamadas simultâneas; (2) evasão por atraso ou congelamento da bolsa-auxílio (R$ 4.106,09) frente à renda em plantões; (3) déficit de preceptoria ou insumos em unidades periféricas levando à transferência de residentes ou descredenciamento pela CNRM após 2 ciclos ociosos.",
      migrationObservation: "Confirmar no edital vigente do ano se as vagas da instituição estão no ENARE/ENAMED ou em processo estadual/municipal independente."
    },
    __default_privada: {
      ratioOccupiedPerCandidate: "Grandes hospitais filantrópicos de excelência atingem ~98–100% de ocupação; IES de graduação sem PRM próprio não se aplicam (N/D oficial)",
      occupancyPct2023: "N/D oficial (variável por PRM)",
      occupancyPct2024: "N/D oficial (variável por PRM)",
      abandonmentObservation: "Em hospitais filantrópicos de ponta (Einstein, Sírio-Libanês, Santa Casa, HCor, HAOC, IMIP, OSID), a taxa de abandono é baixa e há forte retenção em subespecialidades. Já em programas privados/regionais recém-abertos fora das capitais, há maior rotatividade inicial em MFC e Clínica Médica quando o residente é aprovado em serviços públicos de referência.",
      migrationObservation: "Algumas santas casas e hospitais filantrópicos aderiram ao ENARE ou a consórcios estaduais (PSU-MG, SUS-SP, AMP, AMRIGS), enquanto instituições-sede mantêm processo próprio."
    }
  };

  var institutionProfiles = {
    usp_sp: {
      history: "Complexo do Hospital das Clínicas da FMUSP fundado em 1944 (Faculdade de Medicina desde 1912), maior complexo hospitalar público da América Latina em pesquisa e alta complexidade.",
      curiosities: "Possui institutos temáticos autônomos (InCor, ICESP, ICr, IOT, IPq, ICHC e IMREA) que funcionam como campos exclusivos de treinamento e subespecialização.",
      scientificProduction: "Lidera a produção científica médica brasileira no SciELO/PubMed (cardiologia no InCor, oncologia no ICESP, nefrologia clínica, nefrointensivismo, endocrinologia molecular e pneumologia/terapia intensiva).",
      contact: "COREME FMUSP / FUVEST — Portal oficial: coreme.fm.usp.br · fuvest.br (São Paulo/SP).",
      highlights: "Maior parque tecnológico público SUS do país; 120 questões objetivas com peso 90% e avaliação curricular altamente estruturada.",
      serviceQualityNews: "Notícias e registro público: Greve dos servidores técnico-administrativos e residentes em 2023–2024 impactou agendas ambulatoriais pontuais; alta carga horária cirúrgica frequentemente debatida pela AMERESP e associações de residentes, sem perda de credenciamento CNRM."
    },
    enare_enamed: {
      history: "Criado em 2020/2021 pela EBSERH/MEC para unificar a seleção de residências em Hospitais Universitários Federais e redes públicas parceiras; integrado ao ENAMED/INEP no ciclo 2025/2026.",
      curiosities: "Superou 98 mil inscritos na edição 2026 (~8.287 vagas médicas) com lógica similar ao ENEM/SiSU para escolha nacional de instituições.",
      scientificProduction: "Conecta a rede de 41+ Hospitais Universitários Federais EBSERH às linhas de pesquisa de Pós-Graduação Stricto Sensu de dezenas de universidades públicas brasileiras.",
      contact: "Portal oficial EBSERH/ENARE & INEP — enare.ebserh.gov.br · gov.br/inep.",
      highlights: "Nota única permite concorrer em qualquer região do país; bônus de 10% para MFC/PRMGFC segue regido por resoluções CNRM específicas.",
      serviceQualityNews: "ALERTAS PÚBLICOS RELEVANTES: A rede federal EBSERH enfrentou greve nacional de trabalhadores técnico-administrativos e docentes em 2024 (abril–junho), além de manifestações médicas sobre atraso de repasses e déficit de preceptores em HUs específicos; em 2022–2023 houve mobilização nacional contra cortes no orçamento MEC das bolsas de residência."
    },
    sus_sp: {
      history: "Sistema estadual coordenado pela Secretaria de Estado da Saúde de São Paulo (SES-SP), historicamente responsável pela maior oferta conjunta de vagas SUS na capital e interior paulista.",
      curiosities: "Utiliza sistema de escolha pós-resultado (leilão/convocação por nota) envolvendo hospitais estaduais, municipais e santas casas conveniadas.",
      scientificProduction: "Forte vínculo assistencial com institutos estaduais de referência (Instituto Dante Pazzanese, Emílio Ribas, Hospital Ipiranga, Heliópolis, Mandaqui, Pérola Byington).",
      contact: "SES-SP / CRH / Banca oficial vigente (VUNESP / Quadrix conforme edital do ano) — portal saude.sp.gov.br.",
      highlights: "Volume massivo de vagas em Clínica Médica, Cirurgia Geral, Pediatria e Anestesiologia sem cobrança de 2ª fase prática presencial para a maior parte das vagas.",
      serviceQualityNews: "ALERTAS PÚBLICOS RELEVANTES: Reportagens da imprensa paulista e sindicatos médicos (SIMESP/CREMESP) apontaram recorrentemente sobrecarga de pronto-socorros estaduais, déficit de insumos em hospitais da rede como Mandaqui/Heliópolis em períodos de pico e atraso pontual em pagamentos de auxílios."
    },
    psu_mg: {
      history: "Processo Seletivo Unificado de Minas Gerais (AREMG), articulando hospitais públicos da FHEMIG, santas casas, hospitais filantrópicos e secretarias municipais mineiras.",
      curiosities: "Permite ao candidato selecionar múltiplos hospitais no momento da inscrição pagando taxa proporcional por programa.",
      scientificProduction: "Integra pesquisas clínicas da FHEMIG (Hospital João XXIII, Eduardo de Menezes, Júlia Kubitschek), Santa Casa BH e parceiros acadêmicos mineiros.",
      contact: "AREMG (Associação de Apoio à Residência Médica de Minas Gerais) — portal aremg.org.br (Belo Horizonte/MG).",
      highlights: "Prova objetiva com adoção de métricas de consistência/TRI em edições recentes e análise curricular padronizada em plataforma digital.",
      serviceQualityNews: "ALERTAS PÚBLICOS RELEVANTES: Notícias de imprensa e do Sinmed-MG relataram déficit de escalas médicas e pressões assistenciais em unidades da FHEMIG (como Hospital João XXIII e pronto-atendimentos estaduais) e greves pontuais por recomposição de preceptoria."
    },
    ses_rj: {
      history: "Secretaria de Estado de Saúde do Rio de Janeiro, coordenando programas em grandes hospitais estaduais de emergência, trauma e alta complexidade fluminense.",
      curiosities: "Alternou bancas organizadoras entre 2020 e 2026 (CEPUERJ, IADES, FUNDATEC), exigindo adaptação do candidato ao estilo de questão.",
      scientificProduction: "Produção clínica focada em trauma, emergência, infectologia, terapia intensiva e nefrologia clínica nos hospitais estaduais (Getúlio Vargas, Adão Pereira Nunes, Azevedo Lima).",
      contact: "SES-RJ / COREMEs estaduais — portal saude.rj.gov.br (Rio de Janeiro/RJ).",
      highlights: "Grande exposição prática em emergência e trauma de porta aberta no SUS fluminense.",
      serviceQualityNews: "ALERTAS PÚBLICOS RELEVANTES: Fiscalizações recorrentes do CREMERJ e reportagens jornalísticas (2021–2025) documentaram déficit estrutural, falta de insumos hospitalares, sobrecarga em emergências da Baixada Fluminense e atrasos pontuais de repasses em OSs gestoras, além de mobilizações de residentes por melhores condições de trabalho."
    },
    sms_rj: {
      history: "Secretaria Municipal de Saúde do Rio de Janeiro, destacando-se nacionalmente pelo maior programa municipal de Medicina de Família e Comunidade e pelos grandes hospitais municipais de emergência (Souza Aguiar, Miguel Couto, Lourenço Jorge, Salgado Filho).",
      curiosities: "Oferece historicamente complementação de bolsa municipal para MFC visando fixação médica em Clínicas da Família.",
      scientificProduction: "Pesquisas aplicadas em Atenção Primária à Saúde (APS), saúde coletiva urbana, trauma e medicina de urgência.",
      contact: "SMS-RJ / IADES / Escola de Saúde Pública Municipal — prefeitura.rio / saude.",
      highlights: "Excelente volume de casos agudos e ambulatórios territoriais de APS.",
      serviceQualityNews: "ALERTAS PÚBLICOS RELEVANTES: Vistorias do CREMERJ e sindicatos médicos nos últimos anos registraram queixas sobre segurança no entorno de unidades, carência periódica de exames complementares/medicamentos e sobrecarga de residentes suprindo escalas em emergências municipais."
    },
    ses_df: {
      history: "Secretaria de Estado de Saúde do Distrito Federal (coordenação FEPECS/ESCS), integrando a rede hospitalar pública do DF (Hospital de Base / IGESDF, HRAN, HMIB, HRT, HRC).",
      curiosities: "Tradicionalmente organiza um dos maiores processos distritais do Centro-Oeste via banca IADES ou institutos credenciados.",
      scientificProduction: "Linhas de pesquisa via FEPECS e ESCS em saúde pública do DF, cirurgia do trauma, pediatria, obstetrícia e terapia intensiva.",
      contact: "SES-DF / FEPECS / IADES — portal fepecs.edu.br · saude.df.gov.br (Brasília/DF).",
      highlights: "Centralidade no Distrito Federal com rede hierarquizada completa de atenção terciária.",
      serviceQualityNews: "ALERTAS PÚBLICOS RELEVANTES: Reportagens locais (DF) e relatórios do SindMédico-DF apontaram crises recorrentes de desabastecimento de insumos, superlotação em pronto-socorros sob gestão IGESDF/SES-DF e falta de manutenção em equipamentos diagnósticos."
    },
    ses_pe: {
      history: "Seleção unificada da Secretaria Estadual de Saúde de Pernambuco (SES-PE), executada historicamente via IAUPE/UPE e abrangendo hospitais estaduais do Recife, Caruaru, Petrolina e interior.",
      curiosities: "Tem forte tradição em provas com casos clínicos extensos de medicina tropical, nefrologia, cardiopatias e pediatria.",
      scientificProduction: "Integração acadêmica com UPE (HUOC, PROCAPE, Hospital Agamenon Magalhães) e Hospital da Restauração.",
      contact: "SES-PE / UPENET-IAUPE — portal upenet.com.br · portal.saude.pe.gov.br (Recife/PE).",
      highlights: "Maior processo seletivo unificado de residência do Nordeste fora da adesão plena ao ENARE.",
      serviceQualityNews: "ALERTAS PÚBLICOS RELEVANTES: Sindicato dos Médicos de Pernambuco (SIMEPE) e CREMEPE já apontaram superlotação crônica no Hospital da Restauração e em hospitais regionais do Agreste/Sertão, exigindo atenção do residente quanto à carga assistencial em emergências."
    },
    sus_ba: {
      history: "Processo Seletivo Unificado da Bahia (SUS-BA / CEREM-BA / SESAB), reunindo dezenas de hospitais estaduais e filantrópicos em Salvador e polos do interior (Feira de Santana, Vitória da Conquista, Jequié, Barreiras, Ilhéus).",
      curiosities: "Organizado tradicionalmente pela Strix Educação / ABAEM, famoso pelos enunciados contextualizados e provas situacionais.",
      scientificProduction: "Forte atuação em doenças infecciosas e tropicais, saúde da família (FESF-SUS), medicina interna e cirurgia geral.",
      contact: "CEREM-BA / SESAB / Strix Educação — portal strixeducacao.com.br · saude.ba.gov.br.",
      highlights: "Maior porta unificada de residência médica da Bahia em número de municípios.",
      serviceQualityNews: "ALERTAS PÚBLICOS RELEVANTES: Sindimed-BA e conselhos estaduais registraram periodicamente queixas de falta de preceptoria contínua em alguns polos recentes do interior baiano e rotatividade de gestão em hospitais estaduais terceirizados."
    },
    forcas_armadas: {
      history: "Programas conduzidos pelos Hospitais Militares do Exército (HCE, HMAB, HGe), Marinha (Hospital Naval Marcílio Dias — HNMD) e Aeronáutica (HCA, HFAG, HFASP) além do Hospital das Forças Armadas (HFA-DF).",
      curiosities: "O Hospital Naval Marcílio Dias (RJ) e o HCE (RJ) possuem tradição centenária em clínica, cirurgia e terapia intensiva.",
      scientificProduction: "Linhas em medicina aeroespacial, medicina hiperbárica/submarina, trauma militar, cirurgia reconstrutiva e medicina interna.",
      contact: "Portais oficiais de ingresso: Exército (EsFCEx), Marinha (SSPM/HNMD), Aeronáutica (DIRSA/EAOAR) e HFA (gov.br/hfa).",
      highlights: "Estrutura organizada, hierarquia definida e campos exclusivos de medicina operacional.",
      serviceQualityNews: "Notícias públicas apontam redução eventual de quadros civis em algumas guarnições e exigência rigorosa de aptidão física/estatutária; sem histórico de atraso salarial crônico nas forças regulares, mas com baixa transparência comparativa em tabelas civis."
    },
    sociedades_amb_cnrm: {
      history: "Reúne as Associações de Especialidades filiadas à Associação Médica Brasileira (AMB — SBC, SBPT, SBEM, SBN, SBP, Febrasgo, CBC) e o órgão regulador federal CNRM/MEC.",
      curiosities: "Desde 2023, a CNRM reforçou auditorias presenciais de idoneidade em COREMEs e cancelou vagas cronicamente ociosas há 2 anos ou sem preceptoria mínima.",
      scientificProduction: "Responsáveis pelas Diretrizes Brasileiras atualizadas (SBC 2025/2026, SBD 2026, SBEM, SBPT 2025, SBN 2026) usadas nas provas de residência.",
      contact: "Portal AMB (amb.org.br) · Portal CNRM/MEC (gov.br/mec/pt-br/residencia-medica).",
      highlights: "Referencial normativo obrigatório tanto para qualidade dos PRMs quanto para as condutas cobradas nas questões.",
      serviceQualityNews: "ALERTAS REGULATÓRIOS CNRM (2023–2025): Publicações oficiais no DOU mostram suspensão/descredenciamento de programas com baixa qualidade formativa, déficit de leitos/exames ou ausência de preceptores titulados em todo o país."
    }
  };

  var examBlueprintsByBoard = {
    fuvest: {
      name: "FUVEST (USP-SP)",
      trendsChanged: [
        "Maior integração de imagens reais (ECG, TC de crânio/tórax, retinografia, lâminas e radiografias) dentro dos enunciados.",
        "Cobrança explícita de medicina baseada em evidências, bioestatística aplicada e racionalidade diagnóstica sem pedidos excessivos.",
        "Ampliação de questões de atenção primária/MFC e saúde mental com conduta longitudinal."
      ],
      trendsRemained: [
        "120 questões objetivas em 4 alternativas (A–D) com foco em raciocínio fisiopatológico.",
        "Peso determinante de Clínica Médica, Emergências e Cirurgia de alta complexidade.",
        "Avaliação curricular estruturada (peso 10%) na 2ª fase."
      ],
      topicScan: [
        { macroArea: "Clínica Médica / Cardio / Nefro", topSubjects: "SCA com/sem supra, ICFEr (4 pilares), DHE/gasometria, LRA KDIGO, GN e DRC, DM2 (iSGLT2/GLP-1)", weightPct: "~20%", examFocus: "Conduta passo a passo por diretriz SBC/KDIGO/SBD" },
        { macroArea: "Cirurgia Geral", topSubjects: "ATLS/Trauma, abdome agudo perfurativo/obstrutivo, via biliar, oncologia digestiva e hérnias", weightPct: "~20%", examFocus: "Indicação cirúrgica vs. tratamento conservador" },
        { macroArea: "Pediatria", topSubjects: "Reanimação neonatal (SBP), bronquiolite/asma, vacinação PNI, desidratação e exantemáticas", weightPct: "~20%", examFocus: "Fluxogramas atualizados SBP/MS" },
        { macroArea: "Ginecologia e Obstetrícia", topSubjects: "Pré-natal, síndromes hipertensivas (PE/HELLP), hemorragia pós-parto, sangramento uterino anormal e rastreio CA colo", weightPct: "~20%", examFocus: "Manejo de urgência obstétrica e critérios FEBRASGO" },
        { macroArea: "Medicina Preventiva / MFC", topSubjects: "Testes diagnósticos (VPP/sensibilidade), estudos epidemiológicos, ética, SUS e abordagem familiar", weightPct: "~20%", examFocus: "Interpretação de gráficos/tabelas epidemiológicas" }
      ],
      boardProfileAndDistractors: {
        styleSummary: "Enunciados diretos, densos clinicamente, sem pegadinhas semânticas artificiais: exige diagnosticar primeiro para depois escolher a conduta.",
        commonDistractors: [
          "Trocar tratamento de manutenção por conduta de crise aguda (ex.: iniciar betabloqueador na IC descompensada em choque/congestão aguda).",
          "Pedir exame invasivo ou caro quando o enunciado pede propedêutica inicial ou vigilância.",
          "Alternativas com doses ou metas desatualizadas de diretrizes antigas (ex.: metas antigas de PA ou LDL).",
          "Confundir contraindicação absoluta com relativa (ex.: trombólise no AVC vs. IAM)."
        ]
      }
    },
    inep_enamed: {
      name: "INEP / ENAMED / EBSERH-FGV (ENARE)",
      trendsChanged: [
        "Transição para o ENAMED (INEP) em 2025/2026 com alinhamento às Diretrizes Curriculares Nacionais (DCNs) e maior padronização psicométrica.",
        "Maior peso de saúde pública, Atenção Primária à Saúde, linhas de cuidado do Ministério da Saúde e segurança do paciente.",
        "Fim de provas exclusivamente conteudistas de rodapé, priorizando situações comuns de pronto-socorro e UBS."
      ],
      trendsRemained: [
        "100 questões objetivas em 5 alternativas (A–E) cobrindo equitativamente as 5 grandes áreas.",
        "Forte aderência aos Protocolos Clínicos e Diretrizes Terapêuticas (PCDT) e manuais do Ministério da Saúde.",
        "Ranking nacional unificado estilo SiSU com múltiplas chamadas de alocação."
      ],
      topicScan: [
        { macroArea: "Clínica Médica", topSubjects: "HAS, DM2, TB/PNI-MS, DPOC/Asma (GINA/GOLD), DHE, arboviroses, sepse e antimicrobianos", weightPct: "20%", examFocus: "Protocolos MS/PCDT e medicina ambulatorial" },
        { macroArea: "Cirurgia Geral", topSubjects: "Trauma inicial, apendicite, colecistite, úlcera péptica, trauma abdominal e cicatrização", weightPct: "20%", examFocus: "Estabilização inicial e decisão de encaminhamento" },
        { macroArea: "Pediatria", topSubjects: "Aleitamento materno, crescimento/desenvolvimento, diarreia aguda (Planos A/B/C), PNI e IVAS", weightPct: "20%", examFocus: "Caderneta da Criança e MS" },
        { macroArea: "Ginecologia e Obstetrícia", topSubjects: "Pré-natal de baixo e alto risco, sífilis/HIV na gestação, ITU na gestação, climatério e planejamento familiar", weightPct: "20%", examFocus: "PCDT ISTs e assistência básica" },
        { macroArea: "Preventiva / Saúde Coletiva", topSubjects: "Princípios do SUS, redes de atenção, vigilância epidemiológica, indicadores e método clínico centrado na pessoa", weightPct: "20%", examFocus: "Legislação SUS, notificações compulsórias e APS" }
      ],
      boardProfileAndDistractors: {
        styleSummary: "Casos clínicos contextualizados na rede pública (UBS, UPA, hospital geral), valorizando seguimento integral e indicações precisas do SUS.",
        commonDistractors: [
          "Indicar conduta de nível terciário privado não recomendada como 1ª linha no PCDT do Ministério da Saúde.",
          "Ignorar notificação compulsória imediata ou rastreio de contatos (ex.: TB, sífilis, violência).",
          "Errar esquema empírico ambulatorial vs. hospitalar em pneumonias (CURB-65).",
          "Confundir calendário vacinal atualizado com esquemas antigos."
        ]
      }
    },
    vunesp: {
      name: "Fundação VUNESP (UNESP / UNIFESP / FAMERP / FAMEMA / IAMSPE / SCMSP)",
      trendsChanged: [
        "Enunciados progressivamente mais longos com exames laboratoriais seriados completos e tabelas de evolução.",
        "Crescimento de questões de Cuidados Paliativos, Geriatria e ética na terminalidade.",
        "Aproximação de fluxogramas práticos (OSCE escrito) mesmo na prova objetiva."
      ],
      trendsRemained: [
        "Cobrança clássica de detalhes farmacológicos e critérios classificatórios (GOLD, KDIGO, Child-Pugh, Wells, CHA2DS2-VA).",
        "Presença constante de semiologia médica e interpretações de ECG, gasometria e espirometria.",
        "Equilíbrio rigoroso entre as 5 grandes áreas (geralmente 20 questões cada em provas de 100Q)."
      ],
      topicScan: [
        { macroArea: "Clínica Médica", topSubjects: "Gasometria (Winter/delta-delta), hipo/hipernatremia, calemia, tireoidopatias, IC, DPOC/Asma, pneumonias e TB", weightPct: "20%", examFocus: "Cálculos fisiológicos e diagnósticos diferenciais clássicos" },
        { macroArea: "Cirurgia Geral", topSubjects: "Anatomia cirúrgica, hérnias (Nyhus), isquemia mesentérica, diverticulite (Hinchey) e trauma torácico", weightPct: "20%", examFocus: "Classificações cirúrgicas exatas" },
        { macroArea: "Pediatria", topSubjects: "Neonatologia (icterícia/Bilirrubinas, sepse precoce), glomerulopatias infantis (GNPE vs. síndrome nefrótica)", weightPct: "20%", examFocus: "Critérios laboratoriais diferenciais" },
        { macroArea: "Ginecologia e Obstetrícia", topSubjects: "Partograma/distócias, hemorragias da 1ª e 2ª metade, oncoginecologia e SOP", weightPct: "20%", examFocus: "Leitura de partograma e cardiotocografia" },
        { macroArea: "Preventiva / Epidemiologia", topSubjects: "Cálculo de RR, RRR, NNT, acurácia de testes e declaração de óbito", weightPct: "20%", examFocus: "Preenchimento correto da Declaração de Óbito e fórmulas" }
      ],
      boardProfileAndDistractors: {
        styleSummary: "Prova técnica, previsível na distribuição e exigente em critérios diagnósticos clássicos e fórmulas clínicas.",
        commonDistractors: [
          "Inverter causas de acidose com ânion-gap normal vs. elevado.",
          "Trocar linha superior/inferior da Declaração de Óbito (causa básica vs. terminal).",
          "Apresentar valor laboratorial limítrofe para induzir erro de estadiamento (ex.: KDIGO 1 vs. 2).",
          "Oferecer antibiótico sem cobertura para atípicos ou pseudomonas quando há fator de risco claro."
        ]
      }
    },
    aremg_tri: {
      name: "AREMG (PSU-MG & PSU-GO)",
      trendsChanged: [
        "Adoção de controle estatístico / consistência de resposta e redução de questões meramente memorísticas.",
        "Maior cobrança de urgências clínicas, sepse e doenças crônicas na Atenção Primária mineira/goiana.",
        "Digitalização completa da análise curricular com critérios estritamente pontuados."
      ],
      trendsRemained: [
        "75 questões em geral (4 alternativas), tornando cada questão com maior peso relativo na nota final.",
        "Cobrança forte de Semiologia Médica (inspiração mineira/Cecil/Porto) e exame físico dirigido.",
        "Forte presença de doenças infecciosas regionais (leishmaniose, dengue, chagas, esquistossomose, paracoco)."
      ],
      topicScan: [
        { macroArea: "Clínica Médica / Semiologia", topSubjects: "Semiologia cardiovascular/pulmonar, tireoide, DM/CAD, HAS/emergências hipertensivas e endemias", weightPct: "~20%", examFocus: "Raciocínio clínico a partir do exame físico" },
        { macroArea: "Cirurgia Geral", topSubjects: "Politrauma, queimaduras, abdome agudo, urolitíase e cirurgia ambulatorial", weightPct: "~20%", examFocus: "Conduta prática de plantão geral" },
        { macroArea: "Pediatria", topSubjects: "Puericultura, infecções respiratórias, crises febris e vacinação", weightPct: "~20%", examFocus: "Sinais de alarme na emergência pediátrica" },
        { macroArea: "Ginecologia e Obstetrícia", topSubjects: "Vulvovaginites, DIP, pré-eclâmpsia, diabetes gestacional e rastreio mamário", weightPct: "~20%", examFocus: "Critérios diagnósticos objetivos" },
        { macroArea: "Medicina Preventiva", topSubjects: "Epidemiologia descritiva, vigilância em saúde, ética médica (CEM) e SUS", weightPct: "~20%", examFocus: "Código de Ética Médica e prevenção quaternária" }
      ],
      boardProfileAndDistractors: {
        styleSummary: "Prova enxuta (75 questões = margem de erro menor); textos curtos a médios focados no achado semiológico decisivo.",
        commonDistractors: [
          "Uso de achado semiológico clássico para apontar diagnóstico alternativo muito parecido (ex.: tireoidite subaguda vs. Graves).",
          "Opções com tratamento empírico imediato antes de corrigir potássio na CAD.",
          "Alternativas com exames de alta complexidade desnecessários antes da estratificação clínica.",
          "Armadilhas de ética médica (quebra de sigilo ou recusa de atendimento sem justificativa)."
        ]
      }
    },
    fundatec: {
      name: "FUNDATEC / FAURGS (AMRIGS, HCPA, GHC, SES-RJ)",
      trendsChanged: [
        "Adoção de casos clínicos integrados com guidelines internacionais recentes (ADA/SBD, KDIGO 2024, GOLD 2025, ESC/SBC).",
        "Aumento da densidade em medicina interna e nefrologia/endocrinologia ambulatorial.",
        "Unificação regional crescente em estados do Sul e parcerias municipais."
      ],
      trendsRemained: [
        "100 questões objetivas em 4 ou 5 alternativas conforme convênio (AMRIGS / ACM / AMMS).",
        "Literalidade precisa sobre critérios diagnósticos numéricos (ex.: HbA1c, TFGe, espirometria VEF1/CVF).",
        "Forte presença de doenças prevalentes em idosos, tabagistas e atenção ambulatorial."
      ],
      topicScan: [
        { macroArea: "Clínica Médica", topSubjects: "DPOC (ABE/GOLD), asma (steps GINA), DRC/anemia/DMO, hipotireoidismo, dislipidemias e ECG", weightPct: "20%", examFocus: "Cortes laboratoriais exatos e farmacoterapia" },
        { macroArea: "Cirurgia Geral", topSubjects: "Hemorragia digestiva alta/baixa, obstrução intestinal, nódulo hepático e trauma", weightPct: "20%", examFocus: "Sequência diagnóstica e gravidade" },
        { macroArea: "Pediatria", topSubjects: "Icterícia neonatal, cardiopatias congênitas, asma infantil e infecção urinária", weightPct: "20%", examFocus: "Critérios de investigação e internação" },
        { macroArea: "Ginecologia e Obstetrícia", topSubjects: "Amenorreias, infertilidade básica, pré-natal, trabalho de parto prematuro e sangramentos", weightPct: "20%", examFocus: "Fluxogramas diagnósticos sequenciais" },
        { macroArea: "Preventiva / Saúde Mental", topSubjects: "Psiquiatria ambulatorial, indicadores de saúde, estudos coorte/caso-controle e APS", weightPct: "20%", examFocus: "Medidas de associação e saúde coletiva" }
      ],
      boardProfileAndDistractors: {
        styleSummary: "Banca gaúcha/nacional objetiva, cobrando conhecimento consolidado de diretriz com alternativas numericamente próximas.",
        commonDistractors: [
          "Valores numéricos alterados em uma casa decimal ou limite de corte (ex.: VEF1/CVF pós-BD <0,70 vs. pré-BD).",
          "Inverter indicação de SGLT2 vs. GLP-1 ou IECA vs. BRA em nefroproteção.",
          "Confundir causas de hiponatremia euvolêmica (SIADH) vs. hipovolêmica.",
          "Trocar sensibilidade por especificidade em testes de rastreamento."
        ]
      }
    },
    strix_ba: {
      name: "Strix Educação / ABAEM (SUS-BA) & IAUPE (SES-PE)",
      trendsChanged: [
        "Ampliação de questões situacionais multi-etapas (mesmo caso clínico gerando 2 a 3 perguntas encadeadas no SUS-BA).",
        "Atualização frequente de infectologia, arboviroses, tuberculose resistente e hepatites.",
        "Maior foco na tomada de decisão em hospitais regionais com recursos intermediários."
      ],
      trendsRemained: [
        "Forte interdisciplinaridade clínico-epidemiológica.",
        "Cobrança expressiva de medicina interna tropical, emergência clínica e atenção materno-infantil.",
        "Ausência de 2ª fase prática presencial para maioria dos editais (100% objetiva ou objetiva + currículo)."
      ],
      topicScan: [
        { macroArea: "Clínica Médica", topSubjects: "Dengue com sinais de alarme/choque, esquistossomose, leptospirose, tuberculose, pneumonia, HAS e DM2", weightPct: "20%", examFocus: "Classificação de risco e manejo em cenários do SUS" },
        { macroArea: "Cirurgia Geral", topSubjects: "Trauma penetrante/contuso, abdome agudo vascular/inflamatório e infecções cirúrgicas", weightPct: "20%", examFocus: "Decisão cirúrgica em urgência" },
        { macroArea: "Pediatria", topSubjects: "Doenças exantemáticas, pneumonia comunitária, desnutrição, desidratação e sífilis congênita", weightPct: "20%", examFocus: "Protocolos de urgência pediátrica e neonatologia" },
        { macroArea: "Ginecologia e Obstetrícia", topSubjects: "Hemorragia pós-parto, eclâmpsia, abortamento séptico, rastreio HPV e ISTs", weightPct: "20%", examFocus: "Emergências obstétricas e controle pré-natal" },
        { macroArea: "Preventiva / Saúde Coletiva", topSubjects: "Vigilância epidemiológica, endemias, bioética e financiamento/gestão do SUS", weightPct: "20%", examFocus: "Leitura de séries históricas e políticas públicas" }
      ],
      boardProfileAndDistractors: {
        styleSummary: "Enunciados contextuais ricos em sinais clínicos e epidemiológicos; exige leitura atenta porque uma questão errada pode contaminar subitens encadeados.",
        commonDistractors: [
          "Indicar conduta correta para grupo B de dengue quando o paciente já tem critério de grupo C/D.",
          "Escolher tratamento definitivo antes de estabilizar via aérea ou volemia.",
          "Confundir indicação de corticoterapia sistêmica em TB pleural/meníngea vs. TB pulmonar simples.",
          "Alternativas com linguagem persuasiva porém contrárias ao protocolo do Ministério da Saúde."
        ]
      }
    },
    fcc_comvest_iades: {
      name: "COMVEST (UNICAMP), FCC (HSL), IADES (SES-DF/SMS-RJ) & AMP (PR)",
      trendsChanged: [
        "Maior convergência para questões baseadas em vinhetas clínicas curtas/médias focadas em decisão segura.",
        "Incorporação rápida de recomendações 2024–2026 (ex.: terapias renais, novas metas de PA, novos esquemas de TB e vacinas).",
        "Rigor metodológico crescente em bioestatística e análise crítica de estudos clínicos."
      ],
      trendsRemained: [
        "Cobrança de raciocínio clínico independente sem dependência exclusiva de decoreba.",
        "Foco relevante em emergências cardiovasculares, metabólicas e respiratórias.",
        "Importância decisiva do histórico acadêmico/entrevista quando há 2ª fase."
      ],
      topicScan: [
        { macroArea: "Clínica Médica", topSubjects: "Cardiologia (IAM/arritmias/IC), Pneumo (TEV/TEP/DPOC), Nefro (LRA/diálise de urgência), Endo (CAD/EHH)", weightPct: "20%", examFocus: "Decisão terapêutica imediata e contraindicações" },
        { macroArea: "Cirurgia Geral", topSubjects: "Politrauma, pancreatite aguda grave, colangite, apendicite complicada e vias aéreas", weightPct: "20%", examFocus: "Escores de gravidade e timing cirúrgico" },
        { macroArea: "Pediatria", topSubjects: "Emergências pediátricas, PALS, imunizações e síndromes respiratórias agudas", weightPct: "20%", examFocus: "Reanimação e condutas iniciais" },
        { macroArea: "Ginecologia e Obstetrícia", topSubjects: "Sofrimento fetal agudo, placenta prévia/DPP, câncer de mama/endométrio", weightPct: "20%", examFocus: "Diagnóstico diferencial ágil" },
        { macroArea: "Preventiva / APS", topSubjects: "Prevenção clínica, rastreamentos (USPSTF/INCA), medicina baseada em evidências", weightPct: "20%", examFocus: "Cálculo de risco e tomada de decisão compartilhada" }
      ],
      boardProfileAndDistractors: {
        styleSummary: "Provas que privilegiam segurança clínica: o distrator costuma ser uma ação iatrogênica ou precipitada.",
        commonDistractors: [
          "Indicar biópsia ou cirurgia imediata antes de estabilização ou exame de imagem confirmatório.",
          "Corrigir sódio rapidamente em hiponatremia crônica (>8–10 mEq/L em 24h) causando risco de mielinólise.",
          "Prescrever betabloqueador ou AINE em contraindicação clássica.",
          "Confundir rastreamento oportunístico com organizado em saúde pública."
        ]
      }
    },
    amp_iaupe: {
      name: "AMP / UCAMP (Paraná) & IAUPE (SES-PE)",
      trendsChanged: [
        "Atualização contínua em medicina de urgência e protocolos cardiovasculares/respiratórios.",
        "Provas com distribuição multidisciplinar mais equilibrada e redução de questões ambíguas anuláveis."
      ],
      trendsRemained: [
        "Estilo tradicional direto e exigente em detalhes de fisiopatologia e propedêutica clínica.",
        "Alto peso da nota objetiva na classificação final para hospitais universitários e santas casas regionais."
      ],
      topicScan: [
        { macroArea: "Clínica Médica", topSubjects: "Emergências hipertensivas, SCA, DHE, pneumonias graves, DM descompensada", weightPct: "20%", examFocus: "Critérios clínicos e condutas agudas" },
        { macroArea: "Cirurgia / Trauma", topSubjects: "ATLS, choque hemorrágico, obstrução mecânica e ferimentos abdominais", weightPct: "20%", examFocus: "Classificação de choque e laparo-indicação" },
        { macroArea: "Pediatria / GO / Preventiva", topSubjects: "Puericultura, gestação de alto risco e indicadores epidemiológicos", weightPct: "60%", examFocus: "Base clássica de medicina integral" }
      ],
      boardProfileAndDistractors: {
        styleSummary: "Questões objetivas que punem leitura apressada de negações ('EXCETO', 'INCORRETO') e inversões de critérios diagnósticos.",
        commonDistractors: [
          "Alternativas com premissa verdadeira mas que não respondem ao comando ('INCORRETA' vs. 'CORRETA').",
          "Troca sutil de critério laboratorial (ex.: transudato vs. exsudato nos critérios de Light).",
          "Inversão entre indicações de hemodiálise de urgência (AEIOU) e manejo conservador.",
          "Medicações com mecanismo semelhante porém classe contraindicada no contexto clínico."
        ]
      }
    }
  };

  R.registerResidencyObservatory({
    specialtyConcurrencyByProcess: specialtyConcurrencyByProcess,
    occupancyAbandonmentByProcess: occupancyAbandonmentByProcess,
    institutionProfiles: institutionProfiles,
    examBlueprintsByBoard: examBlueprintsByBoard
  });
})(window);
