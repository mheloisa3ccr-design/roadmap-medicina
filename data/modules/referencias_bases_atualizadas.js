/**
 * referencias_bases_atualizadas.js — Módulo OCP de Referências Atualizadas
 *
 * Acrescenta bases de dados confiáveis e atualizadas (UpToDate 2025/2026,
 * PubMed/MEDLINE com PMIDs verificados 2024–2026 e DATASUS / Vigitel /
 * SINAN / SIH / SIM / SIA-SUS 2024–2026) às 16 semanas do roadmap e ao
 * catálogo "Fontes & Extrações", sem alterar o núcleo da aplicação.
 *
 * Compatível estritamente com ES2017 (Safari iOS 12+ / macOS WebKit).
 */
(function (global) {
  "use strict";

  var R = global.StudyRoadmap;
  if (!R || typeof R.registerWeek !== "function") return;

  var addRefs = function (areaId, weekNumber, refs) {
    var wk = typeof R.getWeek === "function" ? R.getWeek(areaId, weekNumber) : null;
    var existing = wk && Array.isArray(wk.references) ? wk.references : [];
    var filtered = [];
    for (var i = 0; i < refs.length; i++) {
      if (existing.indexOf(refs[i]) === -1) {
        filtered.push(refs[i]);
      }
    }
    if (filtered.length > 0) {
      R.registerWeek({
        areaId: areaId,
        weekNumber: weekNumber,
        references: filtered
      });
    }
  };

  // ==================== CARDIOLOGIA ====================
  addRefs("cardiologia", 1, [
    "UpToDate (2025/2026) — Overview of hypertension in adults & Goal blood pressure in adults with hypertension (Wolters Kluwer)",
    "PubMed / MEDLINE — 2025 AHA/ACC Guideline for High Blood Pressure in Adults (PREVENT, meta <130/80 mmHg). Hypertension. 2025;82(10):e212-e316 (PMID: 40811516) & 2024 ESC Hypertension Guidelines",
    "DATASUS / Vigitel Brasil (2006–2024; expansão municipal 2025) & e-SUS APS / Hiperdia — Vigilância de Hipertensão Arterial e DCNTs (54%–75% dos óbitos no Brasil)"
  ]);

  addRefs("cardiologia", 2, [
    "UpToDate (2025/2026) — Evaluation and treatment of hypertensive emergencies in adults & Management of severe asymptomatic hypertension (Wolters Kluwer)",
    "PubMed / MEDLINE — 2025 AHA/ACC Guideline: Hypertensive Emergencies & Acute Target-Organ Damage. Hypertension. 2025;82(10):e212-e316 (PMID: 40811516)",
    "DATASUS / SIH-SUS & SIM (TABNET 2024–2025) — Internações por Emergências Hipertensivas e Mortalidade por Doenças Cerebrovasculares e Cardiovasculares no SUS"
  ]);

  addRefs("cardiologia", 3, [
    "UpToDate (2025/2026) — Overview of the acute management of ST-elevation & non-ST-elevation acute coronary syndromes; Chronic coronary syndrome (Wolters Kluwer)",
    "PubMed / MEDLINE — 2025 ACC/AHA/ACEP/NAEMSP/SCAI Acute Coronary Syndromes Guideline (JACC 2025; PMID: 40013746), 2024 ESC Chronic Coronary Syndromes (PMID: 39210710) & 2023 ESC ACS (PMID: 37622654)",
    "DATASUS / SIM & SIH-SUS (TABNET 2024–2025) — Mortalidade por Doenças Isquêmicas do Coração (CID-10 I20–I25) e Procedimentos de Revascularização no SUS"
  ]);

  addRefs("cardiologia", 4, [
    "UpToDate (2025/2026) — Overview of the management of heart failure with reduced ejection fraction (HFrEF) and preserved ejection fraction (HFpEF) (Wolters Kluwer)",
    "PubMed / MEDLINE — 2026 ESC Guidelines for the Management of Heart Failure (GDMT, iSGLT2, ARNI, MRA). Eur Heart J. 2026 (PMID: 42661420) & 2026 iCARDIO Alliance Global Implementation Guidelines on Heart Failure (J Card Fail; PMID: 42822640)",
    "DATASUS / SIH-SUS & SIM (TABNET 2024–2025) — Internações Hospitalares, Custos Assistenciais e Letalidade por Insuficiência Cardíaca (CID-10 I50) no SUS"
  ]);

  // ==================== PNEUMOLOGIA ====================
  addRefs("pneumologia", 1, [
    "UpToDate (2025/2026) — An overview of asthma management in adolescents and adults & Acute exacerbations of asthma in adults (Wolters Kluwer)",
    "PubMed / MEDLINE — GINA 2025 Global Strategy for Asthma Management and Prevention (Track 1 ICS-formoterol). Lancet Respir Med. 2025;13(8):e41-e42 (PMID: 40582369)",
    "DATASUS / SIH-SUS & PCDT Asma / Farmácia Popular (MS 2024–2025) — Série Histórica de Internações por Asma (CID-10 J45–J46) e Dispensação de Inalatórios no SUS"
  ]);

  addRefs("pneumologia", 2, [
    "UpToDate (2025/2026) — Chronic obstructive pulmonary disease: Diagnosis, staging, and initial pharmacologic management & Office spirometry (Wolters Kluwer)",
    "PubMed / MEDLINE — GOLD 2025 Report: Global Strategy for Prevention, Diagnosis, and Management of COPD. Lancet Respir Med. 2025;13(1):e7-e8 (PMID: 39647487)",
    "DATASUS / Vigitel Brasil (Vigilância do Tabagismo 2024) & SIH-SUS / PCDT DPOC (MS) — Morbidade Hospitalar por DPOC (CID-10 J40–J44) no Brasil"
  ]);

  addRefs("pneumologia", 3, [
    "UpToDate (2025/2026) — Treatment of community-acquired pneumonia in adults in the outpatient and hospital settings (Wolters Kluwer)",
    "PubMed / MEDLINE — ATS Clinical Practice Guideline: Diagnosis and Management of Community-Acquired Pneumonia (Am J Respir Crit Care Med. 2026; PMID: 40679934; atualiza ATS/IDSA 2019 PMID: 31573350)",
    "DATASUS / SIH-SUS, SIM & SIVEP-Gripe (2024–2026) — Internações por Pneumonia (CID-10 J12–J18) e Vigilância Nacional de SRAG no SUS"
  ]);

  addRefs("pneumologia", 4, [
    "UpToDate (2025/2026) — Treatment of drug-susceptible pulmonary tuberculosis in nonpregnant adults & Diagnosis of pulmonary tuberculosis (Wolters Kluwer)",
    "NCBI Bookshelf / OMS — WHO Consolidated Guidelines on Tuberculosis: Module 4 — Treatment and Care (2025 Edition; NCBI/NLM Bookshelf: NBK387622)",
    "DATASUS / SINAN & Boletim Epidemiológico de Tuberculose (MS 2025–2026) — >85 mil casos novos/ano (~40/100 mil hab.), detecção ~89%, cobertura TRM-TB >63% e Programa Brasil Saudável"
  ]);

  // ==================== ENDOCRINOLOGIA ====================
  addRefs("endocrinologia", 1, [
    "UpToDate (2025/2026) — Initial management of hyperglycemia in adults with type 2 diabetes mellitus & Cardiorenal risk reduction (Wolters Kluwer)",
    "PubMed / MEDLINE — ADA Standards of Care in Diabetes — 2026 (Diabetes Care 2026; PMID: 41358883; Pharmacologic Approaches PMID: 41358900) & ADA/EASD 2026 Consensus Report (Diabetologia 2026; PMID: 42825923)",
    "DATASUS / Vigitel Brasil 2024 & e-SUS APS / Hiperdia — Prevalência de Diabetes Autorreferido nas Capitais atingindo 12,9% em 2024 e Acesso Farmácia Popular"
  ]);

  addRefs("endocrinologia", 2, [
    "UpToDate (2025/2026) — Diabetic ketoacidosis and hyperosmolar hyperglycemic state in adults & Management of blood glucose in adults with type 1 diabetes mellitus (Wolters Kluwer)",
    "PubMed / MEDLINE — The management of type 1 diabetes in adults: updated 2026 consensus report by the ADA and EASD (Diabetologia 2026/2027; PMID: 42747450; Erratum PMID: 42814152); Umpierrez et al. Hyperglycemic Crises Consensus Report (Diabetes Care 2024; PMID: 39052901) & ADA 2026 (PMID: 41358883)",
    "DATASUS / SIH-SUS & PCDT DM1 (CONITEC/MS 2024–2025) — Internações por Cetoacidose Diabética e Dispensação de Análogos de Insulina no SUS"
  ]);

  addRefs("endocrinologia", 3, [
    "UpToDate (2025/2026) — Diagnosis and treatment of hypothyroidism, Graves' hyperthyroidism, thyroiditis & Diagnostic approach to thyroid nodules (Wolters Kluwer)",
    "PubMed / MEDLINE — Ringel MD et al. 2025 ATA Management Guidelines for Adult Patients with Differentiated Thyroid Cancer (Thyroid 2025; PMID: 40844370) & 2026 ETA Consensus Statement on Calcitonin Levels in Thyroid Nodules (Eur Thyroid J 2026; PMID: 43023873 / PMCID: PMC13843555)",
    "DATASUS / SIA-SUS & SIH-SUS (TABNET 2024–2025) — Produção Ambulatorial (TSH, T4L, PAAF) e Cirurgias Tireoidianas no SUS"
  ]);

  addRefs("endocrinologia", 4, [
    "UpToDate (2025/2026) — Obesity in adults: Overview of management, drug therapy (GLP-1/GIP) & Metabolic syndrome (Wolters Kluwer)",
    "PubMed / MEDLINE — Rubino F et al. Lancet Diabetes & Endocrinology Commission: Definition and diagnostic criteria of clinical obesity. Lancet Diabetes Endocrinol. 2025;13(3):221-262 (PMID: 39824205)",
    "DATASUS / Vigitel Brasil 2024 — Excesso de Peso atingindo 62,6% e Obesidade 25,7% dos adultos nas capitais brasileiras (mais que o dobro de 2006)"
  ]);

  // ==================== NEFROLOGIA ====================
  addRefs("nefrologia", 1, [
    "UpToDate (2025/2026) — Overview of the treatment of hyponatremia, hyperkalemia, and simple/mixed acid-base disorders in adults (Wolters Kluwer)",
    "PubMed / MEDLINE — ESE/ESICM/ERA-EDTA Clinical Practice Guideline on Hyponatraemia (Spasovski et al. & ERA 2024 updates) & KDIGO 2024 Electrolyte/Acid-Base Care (PMID: 38490803)",
    "DATASUS / SIH-SUS (TABNET 2024–2025) — Morbidade Hospitalar por Distúrbios Hidroeletrolíticos e do Equilíbrio Ácido-Básico (CID-10 E86–E87) no SUS"
  ]);

  addRefs("nefrologia", 2, [
    "UpToDate (2025/2026) — Overview of the management of acute kidney injury (AKI) in adults & Renal replacement therapy indications (Wolters Kluwer)",
    "PubMed / MEDLINE — KDIGO AKI/AKD Continuum & 2024–2026 CKD/AKI Care Integration (Kidney Int. 2024;105(4S):S117-S314; PMID: 38490803)",
    "DATASUS / SIH-SUS & SIM (TABNET 2024–2025) — Internações e Mortalidade Hospitalar por Insuficiência Renal Aguda (CID-10 N17) no SUS"
  ]);

  addRefs("nefrologia", 3, [
    "UpToDate (2025/2026) — Overview of the management of chronic kidney disease in adults (RAASi, SGLT2i, finerenone, CKD-MBD, anemia) (Wolters Kluwer)",
    "PubMed / MEDLINE — KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease. Kidney Int. 2024;105(4S):S117-S314 (PMID: 38490803)",
    "DATASUS / SIA-SUS (APAC Terapia Renal Substitutiva) & SIH-SUS / PCDT DRC (MS 2024–2025) — Monitoramento da DRC (CID-10 N18), Hemodiálise e Diálise Peritoneal de Alta Complexidade no SUS"
  ]);

  addRefs("nefrologia", 4, [
    "UpToDate (2025/2026) — Glomerular disease: Evaluation and differential diagnosis & Acute complications during hemodialysis (Wolters Kluwer)",
    "PubMed / MEDLINE — KDIGO 2024 Clinical Practice Guideline for Lupus Nephritis (Kidney Int. 2024;105(1S):S1-S69; PMID: 38182286) & KDIGO 2025 IgA Nephropathy Guideline",
    "DATASUS / SIA-SUS (APAC Alta Complexidade — Hemodiálise) & Linha de Cuidado DRC (MS 2024–2025) — Produção Dialítica, Acesso Vascular (FAV) e Seguimento no SUS"
  ]);

  // ==================== CATÁLOGO FONTES & EXTRAÇÕES ====================
  if (typeof R.registerSources === "function") {
    R.registerSources([
      {
        area: "geral",
        kind: "base-clinica",
        title: "UpToDate (Wolters Kluwer) — Revisão Clínica Contínua 2025/2026",
        status: "Base clínica indexada",
        ok: true,
        url: "https://www.uptodate.com/contents/search",
        detail: "Síntese de condutas atualizadas em Cardiologia (HAS, IC, SCA), Pneumologia (Asma, DPOC, PAC, TB), Endocrinologia (DM1/DM2/CAD, Tireoide, Obesidade) e Nefrologia (DHE/AB, LRA, DRC, Hemodiálise)."
      },
      {
        area: "geral",
        kind: "pubmed",
        title: "PubMed / MEDLINE (NLM / NIH) — Diretrizes & Consensos 2024–2026",
        status: "PMIDs verificados",
        ok: true,
        url: "https://pubmed.ncbi.nlm.nih.gov/",
        detail: "Indexação direta das diretrizes recentes com PMIDs verificados: AHA/ACC HAS (40811516), ACC/AHA SCA (40013746), ESC IC 2026 (42661420), iCARDIO IC 2026 (42822640), GINA 2025 (40582369), GOLD 2025 (39647487), ATS PAC (40679934), OMS TB (NBK387622), ADA 2026 (41358883), ADA/EASD DM1 2026 (42747450), Umpierrez CAD (39052901), ATA 2025 (40844370), ETA Calcitonina 2026 (43023873), Lancet Obesidade (39824205), KDIGO DRC (38490803) e NL (38182286)."
      },
      {
        area: "geral",
        kind: "datasus",
        title: "DATASUS / TABNET — SIM, SIH/SUS, SIA/SUS e SINAN (2024–2026)",
        status: "Dados oficiais SUS",
        ok: true,
        url: "https://datasus.saude.gov.br/informacoes-de-saude-tabnet/",
        detail: "Estatísticas vitais e assistenciais do Ministério da Saúde: DCNTs (54%–75% dos óbitos no país), internações por IC/DPOC/PAC/LRA, APAC de Terapia Renal Substitutiva (hemodiálise/diálise peritoneal), e-SUS APS/Hiperdia e séries históricas de morbimortalidade."
      },
      {
        area: "endocrino-cardio",
        kind: "datasus",
        title: "Vigitel Brasil 2006–2024 (expansão municipal 2025) — Ministério da Saúde",
        status: "Inquérito atualizado",
        ok: true,
        url: "https://www.gov.br/saude/pt-br/composicao/svsa/inqueritos-de-saude/vigitel",
        detail: "Série histórica nas capitais e expansão para celulares/municípios (2025): diabetes autorreferido em 12,9% (2024), excesso de peso em 62,6%, obesidade em 25,7% e vigilância de HAS e tabagismo."
      },
      {
        area: "pneumologia",
        kind: "datasus",
        title: "Boletim Epidemiológico de Tuberculose & SINAN (MS 2025–2026)",
        status: "Vigilância MS",
        ok: true,
        url: "https://datasus.saude.gov.br/acesso-a-informacao/casos-de-tuberculose-sinan/",
        detail: "Monitoramento nacional da tuberculose via DATASUS/SINAN: >85 mil casos novos/ano (~40/100 mil hab.), detecção estimada ~89%, cobertura de TRM-TB >63% e foco em populações vulnerabilizadas (Brasil Saudável)."
      }
    ]);
  }
})(window);
