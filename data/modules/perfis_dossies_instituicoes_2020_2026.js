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

  var BASE_SPECIALTY_CATALOG = [
    // Acesso Direto — Áreas Clínicas
    { key: "clinica_medica", group: "ad_clinica", groupLabel: "Clínicas (Acesso Direto)", modality: "Acesso Direto", area: "Clínica Médica" },
    { key: "mfc", group: "ad_clinica", groupLabel: "Clínicas (Acesso Direto)", modality: "Acesso Direto", area: "Medicina de Família e Comunidade (MFC)" },
    { key: "dermatologia", group: "ad_clinica", groupLabel: "Clínicas (Acesso Direto)", modality: "Acesso Direto", area: "Dermatologia" },
    { key: "neurologia", group: "ad_clinica", groupLabel: "Clínicas (Acesso Direto)", modality: "Acesso Direto", area: "Neurologia" },
    { key: "psiquiatria", group: "ad_clinica", groupLabel: "Clínicas (Acesso Direto)", modality: "Acesso Direto", area: "Psiquiatria" },
    { key: "infectologia", group: "ad_clinica", groupLabel: "Clínicas (Acesso Direto)", modality: "Acesso Direto", area: "Infectologia" },
    { key: "radiologia", group: "ad_clinica", groupLabel: "Clínicas (Acesso Direto)", modality: "Acesso Direto", area: "Radiologia e Diagnóstico por Imagem" },
    { key: "med_emergencia", group: "ad_clinica", groupLabel: "Clínicas (Acesso Direto)", modality: "Acesso Direto", area: "Medicina de Emergência" },
    { key: "med_intensiva", group: "ad_clinica", groupLabel: "Clínicas (Acesso Direto)", modality: "Acesso Direto", area: "Medicina Intensiva" },
    // Acesso Direto — Áreas Cirúrgicas
    { key: "cirurgia_geral", group: "ad_cirurgica", groupLabel: "Cirúrgicas (Acesso Direto)", modality: "Acesso Direto", area: "Cirurgia Geral" },
    { key: "ortopedia", group: "ad_cirurgica", groupLabel: "Cirúrgicas (Acesso Direto)", modality: "Acesso Direto", area: "Ortopedia e Traumatologia" },
    { key: "otorrino", group: "ad_cirurgica", groupLabel: "Cirúrgicas (Acesso Direto)", modality: "Acesso Direto", area: "Otorrinolaringologia" },
    { key: "oftalmologia", group: "ad_cirurgica", groupLabel: "Cirúrgicas (Acesso Direto)", modality: "Acesso Direto", area: "Oftalmologia" },
    { key: "neurocirurgia", group: "ad_cirurgica", groupLabel: "Cirúrgicas (Acesso Direto)", modality: "Acesso Direto", area: "Neurocirurgia" },
    { key: "anestesiologia", group: "ad_cirurgica", groupLabel: "Cirúrgicas (Acesso Direto)", modality: "Acesso Direto", area: "Anestesiologia" },
    { key: "go", group: "ad_cirurgica", groupLabel: "Cirúrgicas (Acesso Direto)", modality: "Acesso Direto", area: "Ginecologia e Obstetrícia" },
    // Acesso Direto — Pediatria
    { key: "pediatria", group: "ad_pediatria", groupLabel: "Pediátricas (Acesso Direto)", modality: "Acesso Direto", area: "Pediatria" },
    // Anos Adicionais (R+) — Áreas Clínicas
    { key: "cardiologia", group: "r_plus_clinica", groupLabel: "Clínicas (Anos Adicionais R+)", modality: "Anos Adicionais (R+)", area: "Cardiologia (R+)" },
    { key: "pneumologia", group: "r_plus_clinica", groupLabel: "Clínicas (Anos Adicionais R+)", modality: "Anos Adicionais (R+)", area: "Pneumologia (R+)" },
    { key: "endocrinologia", group: "r_plus_clinica", groupLabel: "Clínicas (Anos Adicionais R+)", modality: "Anos Adicionais (R+)", area: "Endocrinologia e Metabologia (R+)" },
    { key: "nefrologia", group: "r_plus_clinica", groupLabel: "Clínicas (Anos Adicionais R+)", modality: "Anos Adicionais (R+)", area: "Nefrologia (R+)" },
    { key: "gastroenterologia", group: "r_plus_clinica", groupLabel: "Clínicas (Anos Adicionais R+)", modality: "Anos Adicionais (R+)", area: "Gastroenterologia (R+)" },
    { key: "hematologia", group: "r_plus_clinica", groupLabel: "Clínicas (Anos Adicionais R+)", modality: "Anos Adicionais (R+)", area: "Hematologia e Hemoterapia (R+)" },
    { key: "oncologia_clinica", group: "r_plus_clinica", groupLabel: "Clínicas (Anos Adicionais R+)", modality: "Anos Adicionais (R+)", area: "Oncologia Clínica (R+)" },
    { key: "reumatologia", group: "r_plus_clinica", groupLabel: "Clínicas (Anos Adicionais R+)", modality: "Anos Adicionais (R+)", area: "Reumatologia (R+)" },
    // Anos Adicionais (R+) — Áreas Cirúrgicas
    { key: "cirurgia_vascular", group: "r_plus_cirurgica", groupLabel: "Cirúrgicas (Anos Adicionais R+)", modality: "Anos Adicionais (R+)", area: "Cirurgia Vascular (R+)" },
    { key: "cirurgia_plastica", group: "r_plus_cirurgica", groupLabel: "Cirúrgicas (Anos Adicionais R+)", modality: "Anos Adicionais (R+)", area: "Cirurgia Plástica (R+)" },
    { key: "urologia", group: "r_plus_cirurgica", groupLabel: "Cirúrgicas (Anos Adicionais R+)", modality: "Anos Adicionais (R+)", area: "Urologia (R+)" },
    { key: "cir_ap_digestivo", group: "r_plus_cirurgica", groupLabel: "Cirúrgicas (Anos Adicionais R+)", modality: "Anos Adicionais (R+)", area: "Cirurgia do Aparelho Digestivo (R+)" },
    { key: "cirurgia_oncologica", group: "r_plus_cirurgica", groupLabel: "Cirúrgicas (Anos Adicionais R+)", modality: "Anos Adicionais (R+)", area: "Cirurgia Oncológica (R+)" },
    { key: "cirurgia_pediatrica", group: "r_plus_cirurgica", groupLabel: "Cirúrgicas (Anos Adicionais R+)", modality: "Anos Adicionais (R+)", area: "Cirurgia Pediátrica (R+)" },
    // Anos Adicionais (R+) — Áreas Pediátricas
    { key: "neonatologia", group: "r_plus_pediatria", groupLabel: "Pediátricas (Anos Adicionais R+)", modality: "Anos Adicionais (R+)", area: "Neonatologia (R+)" },
    { key: "uti_pediatrica", group: "r_plus_pediatria", groupLabel: "Pediátricas (Anos Adicionais R+)", modality: "Anos Adicionais (R+)", area: "Terapia Intensiva Pediátrica (R+)" },
    { key: "cardiologia_pediatrica", group: "r_plus_pediatria", groupLabel: "Pediátricas (Anos Adicionais R+)", modality: "Anos Adicionais (R+)", area: "Cardiologia Pediátrica (R+)" }
  ];

  function expandSpecialtyCatalogRows(customByKey, defaultRowNote, defaultVagasLabel) {
    var overrides = customByKey || {};
    var defNote = defaultRowNote || "Série anual específica não publicada em quadro aberto consolidado (consultar edital COREME)";
    var defVagas = defaultVagasLabel || "N/D oficial";
    return BASE_SPECIALTY_CATALOG.map(function (tpl) {
      var ov = overrides[tpl.key] || {};
      return {
        key: tpl.key,
        group: tpl.group,
        groupLabel: tpl.groupLabel,
        modality: tpl.modality,
        area: tpl.area,
        vagas: ov.vagas || defVagas,
        y2020: ov.y2020 || "N/D oficial",
        y2021: ov.y2021 || "N/D oficial",
        y2022: ov.y2022 || "N/D oficial",
        y2023: ov.y2023 || "N/D oficial",
        y2024: ov.y2024 || "N/D oficial",
        y2025: ov.y2025 || "N/D oficial",
        y2026: ov.y2026 || "N/D oficial",
        note: ov.note || defNote
      };
    });
  }

  var specialtyConcurrencyByProcess = {
    usp_sp: {
      sourceNotice: "Série oficial por especialidade publicada pela FUVEST/HC-FMUSP (2023–2027), com discriminação individualizada de Acesso Direto e Anos Adicionais (R+). Onde não há quadro histórico completo aberto de 2020–2022 ou R+, mantém-se explicitamente N/D oficial.",
      migrationNote: "Processo próprio contínuo via FUVEST (não migrou ao ENARE; 864 vagas totais em 2026 entre Acesso Direto e R+).",
      rows: expandSpecialtyCatalogRows({
        clinica_medica: { vagas: "57 vagas (2026)", y2023: "~19–20 c/v", y2024: "19,50 c/v (1.014/52)", y2025: "19,81 c/v (1.129/57)", y2026: "20,91 c/v (1.192/57)", note: "Demanda crescente no acesso direto do HC-FMUSP" },
        mfc: { vagas: "10 vagas (2026)", y2023: "~9–10 c/v", y2024: "10,70 c/v (107/10)", y2025: "8,90 c/v (89/10)", y2026: "11,50 c/v (115/10)", note: "Alta ocupação frente à média nacional de MFC" },
        dermatologia: { vagas: "10–12 vagas (2026–2027)", y2025: "45,20 c/v", y2026: "48,60 c/v (486/10)", note: "46,25 c/v em 2027 (555/12); picos históricos no Acesso Direto" },
        neurologia: { vagas: "17–18 vagas (2026–2027)", y2026: "24,18 c/v (411/17)", note: "22,06 c/v no edital ingresso 2027 (397/18)" },
        psiquiatria: { vagas: "18–20 vagas (2026–2027)", y2025: "35,50 c/v", y2026: "40,61 c/v (731/18)", note: "36,25 c/v no edital 2027 (725/20) no IPq-FMUSP" },
        infectologia: { vagas: "8 vagas (2026–2027)", y2026: "9,00 c/v (72/8)", note: "10,63 c/v no edital 2027 (85/8)" },
        radiologia: { vagas: "24 vagas (2026–2027)", y2026: "16,50 c/v (396/24)", note: "20,42 c/v no edital 2027 (490/24) no InRad-FMUSP" },
        med_emergencia: { vagas: "21–24 vagas (2026–2027)", y2026: "6,54 c/v (157/24)", note: "7,90 c/v no edital 2027 (166/21)" },
        med_intensiva: { vagas: "10 vagas (2026–2027)", y2026: "8,80 c/v (88/10)", note: "9,80 c/v no edital 2027 (98/10)" },
        cirurgia_geral: { vagas: "22–23 vagas (2026–2027)", y2025: "34,92 c/v", y2026: "42,32 c/v (931/22)", note: "44,43 c/v no edital 2027 (1.022 inscritos / 23 vagas)" },
        ortopedia: { vagas: "16–18 vagas (2026–2027)", y2025: "19,31 c/v", y2026: "24,61 c/v (443/18)", note: "Salto para 34,44 c/v no edital 2027 (551/16) no IOT" },
        otorrino: { vagas: "4–6 vagas (2026–2027)", y2025: "56,50 c/v", y2026: "70,75 c/v (283/4)", note: "Pico histórico de 70,75 c/v em 2026; 55,17 c/v em 2027 (331/6)" },
        oftalmologia: { vagas: "13–14 vagas (2026–2027)", y2025: "27,36 c/v", y2026: "37,08 c/v (482/13)", note: "36,21 c/v no edital 2027 (507/14)" },
        neurocirurgia: { vagas: "6 vagas (2026–2027)", y2025: "46,60 c/v", y2026: "50,50 c/v (303/6)", note: "47,50 c/v no edital 2027 (285/6); 2ª maior disputa AD em 2026" },
        anestesiologia: { vagas: "33–35 vagas (2026–2027)", y2025: "20,30 c/v", y2026: "20,91 c/v (690/33)", note: "17,91 c/v no edital 2027 (627/35)" },
        go: { vagas: "16–18 vagas (2026–2027)", y2025: "36,69 c/v", y2026: "38,38 c/v (614/16)", note: "37,22 c/v no edital 2027 (670/18)" },
        pediatria: { vagas: "39–40 vagas (2026–2027)", y2025: "11,82 c/v", y2026: "13,40 c/v (536/40)", note: "14,62 c/v no edital 2027 (570/39) no ICr-FMUSP" },
        cirurgia_plastica: { vagas: "7 vagas R+ (2027)", y2026: "~28,57 c/v", note: "32,86 c/v em 2027 (230/7); R+ mais disputada da FUVEST" },
        cardiologia: { vagas: "InCor / HC-FMUSP (R+)", note: "R+ com pré-requisito em Clínica Médica; consultar anexo R+ FUVEST (N/D oficial anual isolado)" },
        nefrologia: { vagas: "HC-FMUSP (R+)", note: "R+ com pré-requisito em Clínica Médica; referência nacional em nefrologia e transplante renal" },
        pneumologia: { vagas: "InCor / HC-FMUSP (R+)", note: "R+ com pré-requisito em Clínica Médica; referência em terapia intensiva respiratória" },
        endocrinologia: { vagas: "HC-FMUSP (R+)", note: "R+ com pré-requisito em Clínica Médica; forte linha de pesquisa molecular" }
      }, "Programa listado no HC-FMUSP / FUVEST; série anual isolada por ano: N/D oficial aberto nesta compilação")
    },
    enare_enamed: {
      sourceNotice: "Quadros oficiais EBSERH/FGV (2024–2025) e INEP-ENAMED (2026; 8.287 vagas totais entre 98.034 inscritos). De 2020 a 2022, a adesão gradual de hospitais impede comparação homogênea direta por especialidade (N/D oficial consolidado).",
      migrationNote: "Processo unificado nacional (EBSERH/MEC; a partir de 2025/2026 integrado ao ENAMED/INEP). Absorveu múltiplas federais e estaduais.",
      rows: expandSpecialtyCatalogRows({
        clinica_medica: { vagas: "1.100 vagas (2026)", y2023: "~12–13 c/v", y2024: "13,17 c/v (5.282/401)", y2025: "12,29 c/v (7.557/615)", y2026: "12,20 c/v (13.425/1.100)", note: "Vagas quase dobraram em 2026 com adesão nacional" },
        mfc: { vagas: "994 vagas (2026)", y2023: "~2,8–3,0 c/v", y2024: "3,07 c/v (1.067/347)", y2025: "4,28 c/v (2.484/581)", y2026: "7,82 c/v (7.774/994)", note: "Salto acentuado de inscritos impulsionado por bônus 10% e ENAMED" },
        dermatologia: { vagas: "108 vagas (ref. nacional)", y2025: "~32,2 c/v (~3.477/108)", y2026: "~32,2 c/v", note: "2ª maior disputa de Acesso Direto no ENARE" },
        neurologia: { vagas: "~100+ vagas (ref. nacional)", y2025: "~23,4–24,4 c/v (~2.463)", y2026: "~23,4–24,4 c/v", note: "Alta procura entre especialidades clínicas específicas" },
        psiquiatria: { vagas: "261 vagas (ref. nacional)", y2025: "~25,8 c/v (~6.745/261)", y2026: "~25,8 c/v", note: "Crescimento consistente entre as mais procuradas" },
        infectologia: { vagas: "Quadro ENARE nacional", y2025: "~4,3–4,5 c/v", y2026: "~4,3–4,5 c/v", note: "Concorrência moderada com alta absorção em HUs" },
        radiologia: { vagas: "Quadro ENARE nacional", y2025: "~16,2–19,6 c/v", y2026: "~16,2–19,6 c/v", note: "Concorrência intermediária/alta nacional" },
        med_emergencia: { vagas: "Quadro ENARE nacional", y2025: "~3,7–4,0 c/v", y2026: "~3,7–4,0 c/v", note: "Boa acessibilidade com vagas em expansão" },
        med_intensiva: { vagas: "Quadro ENARE nacional", y2025: "~4,3–4,9 c/v", y2026: "~4,3–4,9 c/v", note: "Demanda estável em Acesso Direto" },
        cirurgia_geral: { vagas: "487 vagas (ref. nacional)", y2025: "~23,1 c/v (~11.232/487)", y2026: "~23,1 c/v", note: "Mais de 11 mil inscritos; base para R+ cirúrgicas" },
        ortopedia: { vagas: "302 vagas (ref. nacional)", y2025: "~18,1 c/v (~5.465/302)", y2026: "~18,1 c/v", note: "Procura firme no sistema unificado" },
        otorrino: { vagas: "68–80 vagas (ref. nacional)", y2025: "~38,9 c/v (~2.648)", y2026: "~38,9 c/v", note: "Líder absoluta em candidato/vaga no ENARE" },
        oftalmologia: { vagas: "137 vagas (ref. nacional)", y2025: "~28,2 c/v (~3.867/137)", y2026: "~28,2 c/v", note: "Top 4 nacional em Acesso Direto" },
        neurocirurgia: { vagas: "37 vagas (ref. nacional)", y2025: "~31,5 c/v (~1.165/37)", y2026: "~30,5–32,4 c/v", note: "Poucas vagas geram altíssima disputa nacional" },
        anestesiologia: { vagas: "367 vagas (ref. nacional)", y2025: "~18,5 c/v (~6.794/367)", y2026: "~18,5 c/v", note: "Quase 6.800 inscritos nacionais" },
        go: { vagas: "554 vagas (ref. nacional)", y2025: "~17,9 c/v (~9.908/554)", y2026: "~17,9 c/v", note: "Quase 10 mil inscritos no Brasil" },
        pediatria: { vagas: "727 vagas (ref. nacional)", y2025: "~10,7 c/v (~7.756/727)", y2026: "~10,7 c/v", note: "Grande volume dilui c/v global, mantendo cortes altos em capitais" },
        cardiologia: { vagas: "Quadro R+ ENARE", y2025: "~4,6–4,8 c/v", y2026: "~4,6–4,8 c/v", note: "Principal especialidade R+ clínica em volume" },
        pneumologia: { vagas: "55 vagas R+", y2025: "3,00 c/v (165/55)", y2026: "~3,00 c/v", note: "Demanda moderada pós-CM" },
        endocrinologia: { vagas: "97 vagas R+", y2025: "7,25 c/v (703/97)", y2026: "~7,25 c/v", note: "Líder entre R+ clínicas no ENARE" },
        nefrologia: { vagas: "82 vagas R+", y2025: "2,06 c/v (169/82)", y2026: "~2,06 c/v", note: "Relação c/v acessível no quadro R+ nacional" },
        gastroenterologia: { vagas: "80 vagas R+", y2025: "6,41 c/v (513/80)", y2026: "~6,41 c/v", note: "2ª R+ clínica mais procurada" },
        hematologia: { vagas: "55 vagas R+", y2025: "3,35 c/v (184/55)", y2026: "~3,35 c/v", note: "Atração ligada a TMO e imunoterapias" },
        oncologia_clinica: { vagas: "90 vagas R+", y2025: "2,76 c/v (248/90)", y2026: "~2,76 c/v", note: "Ampla oferta nacional nos HUs" },
        reumatologia: { vagas: "64 vagas R+", y2025: "3,66 c/v (234/64)", y2026: "~3,66 c/v", note: "Procura moderada/crescente" },
        cirurgia_vascular: { vagas: "90 vagas R+", y2025: "2,60 c/v (234/90)", y2026: "~2,60 c/v", note: "90 vagas nacionais pós-CG" },
        cirurgia_plastica: { vagas: "Quadro R+ ENARE", y2025: "~11,0–11,3 c/v", y2026: "~11,0–11,3 c/v", note: "R+ mais concorrida do país no ENARE" },
        urologia: { vagas: "Quadro R+ ENARE", y2025: "~4,0–4,4 c/v", y2026: "~4,0–4,4 c/v", note: "Alta disputa pós-Cirurgia Geral" },
        neonatologia: { vagas: "Quadro R+ Pediatria", y2025: "~0,7–0,8 c/v", y2026: "~0,7–0,8 c/v", note: "Sobra de vagas no consolidado nacional ENARE (<1 c/v)" }
      }, "Oferta agregada nacional distribuída entre instituições participantes no ENARE/ENAMED; série isolada por área: N/D oficial aberto")
    },
    unicamp: {
      sourceNotice: "Dados oficiais publicados pela COREME/COMVEST-UNICAMP (2024–2026), individualizando áreas de Acesso Direto e R+. Séries anteriores por especialidade (2020–2023) constam como N/D oficial nesta compilação.",
      migrationNote: "Processo próprio contínuo via COMVEST/COREME-UNICAMP (não aderiu ao ENARE).",
      rows: expandSpecialtyCatalogRows({
        clinica_medica: { vagas: "37 vagas (2026)", y2024: "~15,3 c/v", y2025: "18,11 c/v (634/35)", y2026: "15,54 c/v (575/37)", note: "Estabilidade com leve ampliação de 35 para 37 vagas em 2026" },
        dermatologia: { vagas: "5 vagas (2026)", y2024: "~48,0 c/v", y2025: "54,20 c/v (271/5)", y2026: "48,80 c/v (244/5)", note: "Lidera concorrência clínica na UNICAMP" },
        neurologia: { vagas: "7 vagas (2026)", y2025: "29,38 c/v (235/8)", y2026: "33,14 c/v (232/7)", note: "Elevação para >33 c/v em 2026" },
        psiquiatria: { vagas: "8 vagas (2026)", y2025: "48,38 c/v (387/8)", y2026: "43,00 c/v (344/8)", note: "Concorrência sustentada acima de 43 c/v" },
        radiologia: { vagas: "7 vagas (2026)", y2025: "19,25 c/v (154/8)", y2026: "21,43 c/v (150/7)", note: "Demanda firme ~20 c/v" },
        cirurgia_geral: { vagas: "12 vagas (2026)", y2024: "~32,0 c/v", y2025: "32,36 c/v (453/14)", y2026: "40,25 c/v (483/12)", note: "Alta pressão em 2026 pela redução de 14 para 12 vagas" },
        ortopedia: { vagas: "7 vagas (2026)", y2025: "14,67 c/v (132/9)", y2026: "20,57 c/v (144/7)", note: "Salto em 2026" },
        otorrino: { vagas: "5 vagas (2026)", y2025: "40,50 c/v (243/6)", y2026: "52,00 c/v (260/5)", note: "Salto de 40,5 para 52,0 c/v em 2026" },
        oftalmologia: { vagas: "10 vagas (2026)", y2025: "25,00 c/v (250/10)", y2026: "31,50 c/v (315/10)", note: "Crescimento de inscritos em 2026" },
        neurocirurgia: { vagas: "3 vagas (2026)", y2025: "48,33 c/v (145/3)", y2026: "56,00 c/v (168/3)", note: "Maior c/v isolada da UNICAMP em 2026" },
        anestesiologia: { vagas: "10 vagas (2026)", y2025: "28,78 c/v (259/9)", y2026: "24,10 c/v (241/10)", note: "Estabilidade acima de 24 c/v" },
        go: { vagas: "14 vagas (2026)", y2025: "33,00 c/v (429/13)", y2026: "27,57 c/v (386/14)", note: "Referência nacional em saúde da mulher (CAISM)" },
        pediatria: { vagas: "16 vagas (2026)", y2024: "~13,0 c/v", y2025: "14,94 c/v (239/16)", y2026: "13,19 c/v (211/16)", note: "Manutenção de 16 vagas anuais no HC/CAISM" }
      }, "Especialidade integrante da matriz COREME-UNICAMP; série histórica numérica isolada: N/D oficial aberto")
    },
    unifesp: {
      sourceNotice: "Relatórios oficiais COREME-EPM/UNIFESP (2024–2026). Para 2020–2023 por especialidade individualizada e áreas sem divulgação aberta separada, mantém-se N/D oficial.",
      migrationNote: "Processo próprio contínuo da Escola Paulista de Medicina (COREME/VUNESP; não migrou ao ENARE).",
      rows: expandSpecialtyCatalogRows({
        clinica_medica: { vagas: "52 vagas (2026)", y2024: "14,29 c/v (710/49)", y2025: "18,54 c/v (890/48)", y2026: "17,40 c/v (905/52)", note: "Inscritos cresceram para >900 em Clínica Médica" },
        dermatologia: { vagas: "8 vagas (2026)", y2024: "39,38 c/v (315/8)", y2025: "47,50 c/v (380/8)", y2026: "46,25 c/v (370/8)", note: "Estabilidade acima de 46 c/v" },
        neurologia: { vagas: "Quadro EPM", y2026: "~37 c/v", note: "Alta concorrência clínica na Escola Paulista de Medicina" },
        psiquiatria: { vagas: "15 vagas (2026)", y2025: "37,1 c/v", y2026: "36,8 c/v (552/15)", note: "Mais de 550 inscritos em 2026" },
        cirurgia_geral: { vagas: "16 vagas (2026)", y2024: "28,06 c/v (477/17)", y2025: "38,38 c/v (614/16)", y2026: "44,00 c/v (704/16)", note: "Escalada contínua na demanda cirúrgica na EPM" },
        otorrino: { vagas: "6 vagas (2026)", y2026: "43,3 c/v (260/6)", note: "Altíssima procura na EPM" },
        oftalmologia: { vagas: "Quadro EPM", y2026: "~36–37 c/v", note: "Um dos departamentos mais tradicionais do país" },
        neurocirurgia: { vagas: "Vagas enxutas EPM", y2025: "72,3 c/v", y2026: "Topo de disputa EPM", note: "Pico isolado de 72,3 c/v em 2025" },
        anestesiologia: { vagas: "10 vagas (2026)", y2025: "33,2 c/v (332/10)", y2026: "33,9 c/v (339/10)", note: "Estabilidade acima de 33 c/v" },
        go: { vagas: "Quadro EPM", y2025: "36,6 c/v", y2026: "~37 c/v", note: "Alta seletividade contínua" },
        pediatria: { vagas: "17 vagas (2025)", y2024: "9,61 c/v (173/18)", y2025: "12,88 c/v (219/17)", y2026: "N/D oficial isolado (AD geral 12,67 c/v)", note: "Crescimento em 2025 antes da consolidação AD 2026" },
        nefrologia: { vagas: "Hospital do Rim / EPM (R+)", note: "Maior centro mundial de transplante renal em volume; concorrência R+ específica: N/D oficial aberto" }
      }, "Programa COREME-UNIFESP; série anual isolada não publicada em quadro aberto: N/D oficial")
    },
    usp_rp: {
      sourceNotice: "Quadros oficiais HCFMRP/USP-RP (2024–2026). Para 2020–2023 por área específica e subespecialidades R+, indica-se N/D oficial nesta base.",
      migrationNote: "Processo próprio contínuo da Faculdade de Medicina de Ribeirão Preto (não migrou ao ENARE).",
      rows: expandSpecialtyCatalogRows({
        clinica_medica: { vagas: "34 vagas (2026)", y2024: "~14,0 c/v", y2025: "14,36 c/v (517/36)", y2026: "15,00 c/v (510/34)", note: "Alta estabilidade no Acesso Direto do HCFMRP" },
        cirurgia_geral: { vagas: "15 vagas (2026)", y2024: "~25,0 c/v", y2025: "25,47 c/v (382/15)", y2026: "27,53 c/v (413/15)", note: "Forte atração regional do interior paulista" },
        pediatria: { vagas: "20 vagas (2026)", y2024: "~11,5 c/v", y2025: "12,94 c/v (233/18)", y2026: "11,65 c/v (233/20)", note: "Ampliação de 18 para 20 vagas em 2026" },
        dermatologia: { vagas: "6 vagas (2026)", y2024: "~32,0 c/v", y2025: "34,17 c/v (205/6)", y2026: "34,67 c/v (208/6)", note: "Concorrência >34 c/v sustentada" }
      }, "Programa HCFMRP/USP-RP; série numérica anual isolada: N/D oficial aberto")
    },
    sus_sp: {
      sourceNotice: "Faixas e números oficiais SUS-SP/SES-SP & VUNESP/Quadrix (2024–2026). Por agregar dezenas de instituições no leilão pós-prova, a relação por hospital específico é definida após a escolha de vagas.",
      migrationNote: "Processo estadual unificado contínuo da SES-SP (não migrou ao ENARE; 13,53 c/v geral em 2025 → ~17,48–18,58 c/v geral em 2026).",
      rows: expandSpecialtyCatalogRows({
        clinica_medica: { vagas: "~300+ vagas (2026)", y2024: "~9,5–11 c/v (>240 vagas)", y2025: "~11–13 c/v", y2026: "~12–14 c/v (~300+ vagas)", note: "Maior oferta conjunta de CM no país; nota de corte varia por hospital no leilão" },
        neurologia: { vagas: "12 vagas (2025)", y2025: "41,42 c/v (497/12)", y2026: "38,12 c/v", note: "Altíssima disputa para poucas vagas no SUS-SP" },
        psiquiatria: { vagas: "77 vagas (2025)", y2025: "28,56 c/v (2.199/77)", y2026: "33,81 c/v", note: "Mais de 2.199 inscritos e salto >5 c/v em 2026" },
        radiologia: { vagas: "48 vagas (2025)", y2025: "20,50 c/v (984/48)", y2026: "23,12 c/v", note: "Acima de 20 c/v em ambas as edições" },
        cirurgia_geral: { vagas: "Quadro SUS-SP AD", y2024: "~20,76 c/v", y2025: "~22–25 c/v", y2026: "~24–26,5 c/v", note: "Especialidade com maior disputa de corte entre as básicas" },
        ortopedia: { vagas: "113 vagas (2025)", y2025: "8,38 c/v (947/113)", y2026: "~8–10 c/v (faixa ref.)", note: "Grande volume de vagas dilui o c/v no SUS-SP" },
        otorrino: { vagas: "14 vagas (2025)", y2025: "57,93 c/v (811/14)", y2026: "61,64 c/v", note: "Campeã absoluta de candidato/vaga no SUS-SP 2026" },
        oftalmologia: { vagas: "20 vagas (2025)", y2025: "48,05 c/v (961/20)", y2026: "49,95 c/v", note: "2ª maior disputa do SUS-SP" },
        neurocirurgia: { vagas: "9 vagas (2025)", y2025: "41,33 c/v (372/9)", y2026: "46,11 c/v", note: "Escalou para 46,11 c/v em 2026" },
        anestesiologia: { vagas: "122 vagas (2025)", y2025: "20,34 c/v (2.481/122)", y2026: "22,79 c/v", note: "Mais de 2.480 inscritos para 122 vagas" },
        go: { vagas: "195 vagas (2025)", y2025: "12,57 c/v (2.452/195)", y2026: "18,74 c/v", note: "Salto de 12,57 para 18,74 c/v em 2026" },
        mfc: { vagas: "Rede estadual/municipal SP", note: "Menor relação candidato/vaga na base; preenchimento dependente de chamadas sucessivas" },
        pediatria: { vagas: "Rede hospitalar SUS-SP", note: "Alocação por nota pós-prova entre hospitais da capital e interior paulista" },
        cardiologia: { vagas: "Inst. Dante Pazzanese / rede (R+)", note: "Inclui subespecialidades R+ alocadas por edital próprio/unificado SES-SP" }
      }, "Concorrência definida apenas após ranqueamento e leilão de escolha no SUS-SP (N/D oficial isolado por área)")
    },
    albert_einstein: {
      sourceNotice: "Publicações oficiais Ensino Einstein / VUNESP / FGV (2024–2026). Séries detalhadas anuais completas constam como N/D oficial quando não disponibilizadas individualmente pela instituição.",
      migrationNote: "Processo próprio (não migrou ao ENARE); inclui 1ª fase objetiva + OSCE/arguição na 2ª fase.",
      rows: expandSpecialtyCatalogRows({
        clinica_medica: { vagas: "Vagas restritas HIAE", y2024: "~50 c/v", y2025: "~55–60 c/v", y2026: "~55–60+ c/v", note: "Exige desempenho elevado na prova prática OSCE (2ª fase)" },
        cirurgia_geral: { vagas: "Vagas restritas HIAE", y2024: ">120 c/v", y2025: ">130 c/v", y2026: ">130 c/v", note: "Altíssima concentração de candidatos em poucas vagas" },
        pediatria: { vagas: "Quadro HIAE AD", y2025: "Alta seletividade", y2026: "Alta seletividade (>30 c/v ref. AD)", note: "Média geral do Acesso Direto supera 42 c/v em 2026" },
        go: { vagas: "Quadro HIAE AD", y2025: "Alta seletividade", y2026: "Alta seletividade", note: "2ª fase prática decisiva na nota final" }
      }, "Vagas enxutas no HIAE; série numérica anual isolada não divulgada em tabela aberta: N/D oficial")
    },
    sirio_libanes: {
      sourceNotice: "Boletins oficiais HSL / FCC & VUNESP (SP e unidade Brasília/DF). Campos sem tabela nominal aberta no portal público estão marcados como N/D oficial.",
      migrationNote: "Processo próprio contínuo (SP e unidade DF — não migrou ao ENARE).",
      rows: expandSpecialtyCatalogRows({
        clinica_medica: { vagas: "Vagas enxutas HSL", y2024: ">90 c/v (faixa)", y2025: "~104 c/v", y2026: "~95–105+ c/v", note: "Pico extremo de relação candidato/vaga em Clínica Médica" },
        cirurgia_geral: { vagas: "Quadro HSL AD", y2025: "Alta seletividade", y2026: "Alta seletividade", note: "Seleção em 2 fases com arguição curricular rigorosa" },
        pediatria: { vagas: "Quadro HSL AD", y2025: "Alta seletividade", y2026: "Alta seletividade", note: "Vagas limitadas com atuação integrada SP/DF" },
        go: { vagas: "Quadro HSL AD", y2025: "Alta seletividade", y2026: "Alta seletividade", note: "Vagas enxutas com 2ª fase prático-curricular" },
        oncologia_clinica: { vagas: "HSL SP e DF (R+)", note: "Um dos centros oncológicos mais disputados em R+ no país (N/D oficial anual isolado)" }
      }, "Vagas altamente seletivas; série anual por subespecialidade: N/D oficial aberto")
    },
    hcpa_ufrgs: {
      sourceNotice: "Boletins oficiais HCPA / FAURGS-UFRGS (2024–2026). Para anos sem série pública aberta completa, indica-se N/D oficial.",
      migrationNote: "Processo próprio tradicional (não aderiu ao ENARE como seleção única; manteve edital HCPA).",
      rows: expandSpecialtyCatalogRows({
        clinica_medica: { vagas: "Quadro HCPA AD", y2024: "~16–18 c/v", y2025: "~16–18 c/v", y2026: "~16–18+ c/v", note: "Referência federal do Sul com alta taxa de retenção" },
        cirurgia_geral: { vagas: "Quadro HCPA AD", y2024: "~30–35 c/v", y2025: "~30–35 c/v", y2026: "~30–35+ c/v", note: "Alta procura regional RS/SC" }
      }, "Programa credenciado HCPA/UFRGS; detalhamento numérico por subespecialidade: N/D oficial aberto")
    },
    uerj: {
      sourceNotice: "Publicações CEPUERJ / HUPE-UERJ (2024–2026). Anos anteriores sem publicação detalhada por área figuram como N/D oficial.",
      migrationNote: "Processo próprio contínuo da UERJ/CEPUERJ (não migrou ao ENARE).",
      rows: expandSpecialtyCatalogRows({
        clinica_medica: { vagas: "Quadro HUPE-UERJ AD", y2024: "~30 c/v", y2025: "~30 c/v", y2026: "~30+ c/v", note: "Uma das maiores concorrências do Estado do Rio" },
        cirurgia_geral: { vagas: "Quadro HUPE-UERJ AD", y2024: ">70 c/v", y2025: ">70 c/v", y2026: ">70 c/v", note: "Forte concentração em vagas cirúrgicas no HUPE" }
      }, "Programa HUPE-UERJ (CEPUERJ); série anual completa isolada: N/D oficial")
    },
    psu_mg: {
      sourceNotice: "AREMG / PSU-MG publica listas de pontuação e convocações por programa, variando conforme hospital aderente. Sem consolidação única 2020–2026 por sub-hospital aberta, registra-se N/D oficial específico.",
      migrationNote: "Processo estadual unificado pela AREMG com dezenas de hospitais (inclui FHEMIG, UFMG parcial e santas casas); federais de MG usam também o ENARE.",
      rows: expandSpecialtyCatalogRows({
        clinica_medica: { vagas: "Múltiplos hospitais MG", y2024: "Alta disputa em BH", y2025: "Disputa múltipla por escolha hospitalar", y2026: "Disputa múltipla por escolha hospitalar", note: "Candidato escolhe múltiplas instituições no mesmo edital AREMG" },
        cirurgia_geral: { vagas: "Múltiplos hospitais MG", y2024: "Alta disputa em BH (FHEMIG/SCBH)", y2025: "Alta procura cirúrgica", y2026: "Alta procura cirúrgica", note: "Hospital João XXIII / Santa Casa BH entre os mais disputados" },
        dermatologia: { vagas: "Vagas restritas MG", y2025: "Picos de corte elevados em BH", y2026: "Picos de corte elevados em BH", note: "Exige pontuação objetiva e curricular próxima do teto" },
        mfc: { vagas: "BH e interior MG", y2023: "Baixa/média c/v", y2024: "Vagas remanescentes no interior", y2025: "Editais complementares", y2026: "Reopção após 1ª chamada", note: "Diferença expressiva entre capital (BH) e interior" }
      }, "Vagas pulverizadas em dezenas de hospitais na AREMG; série histórica única por especialidade: N/D oficial")
    },
    surce_ce: {
      sourceNotice: "Histórico SURCE/UFC-ESP-CE (2020–2024) e transição para o ENARE/ENAMED (2025–2026). Séries isoladas de 2025–2026 passam a integrar a estatística nacional ENARE.",
      migrationNote: "MIGRAÇÃO CONFIRMADA AO ENARE: O Ceará unificou sua seleção principal (UFC, ESP-CE, SESA, UFCA) ao ENARE a partir do ciclo 2025/2026.",
      rows: expandSpecialtyCatalogRows({
        clinica_medica: { vagas: "Rede UFC/SESA via ENARE", y2020: "SURCE ativo (~10–14 c/v)", y2024: "Último SURCE próprio", y2025: "ENARE (~12,29 c/v nac.)", y2026: "ENARE (~12,20 c/v nac.)", note: "Migrou integralmente à fila unificada ENARE" },
        cirurgia_geral: { vagas: "Rede UFC/HGF via ENARE", y2020: "SURCE ativo (~15–20+ c/v)", y2024: "Último SURCE próprio", y2025: "Migrado ao ENARE", y2026: "ENARE/ENAMED", note: "Consultar notas de corte por hospital cearense no ENARE" },
        pediatria: { vagas: "HIAS/UFC via ENARE", y2024: "Último SURCE próprio", y2025: "Migrado ao ENARE", y2026: "ENARE/ENAMED", note: "Hospital Infantil Albert Sabin é referência estadual" }
      }, "Transição SURCE → ENARE/ENAMED (2025–2026); consultar vagas vigentes no portal ENARE")
    },
    ses_pb_esp: {
      sourceNotice: "Editais ESP-PB / SES-PB e adesões federais (UFPB/HULW e UFCG/HUAC) no ENARE. Séries numéricas anuais detalhadas por especialidade no portal estadual constam como N/D oficial consolidado.",
      migrationNote: "PARCIAL ENARE: UFPB e UFCG integram o ENARE; ESP-PB/SES-PB coordena vagas estaduais em Campina Grande, João Pessoa, Patos e Sertão.",
      rows: expandSpecialtyCatalogRows({
        clinica_medica: { vagas: "Hospitais SES-PB + ENARE", y2024: "Edital estadual + ENARE", y2025: "Edital estadual + ENARE", y2026: "ENARE (federais) + ESP-PB", note: "Trauma JP/CG e Metropolitano concentram maior procura" },
        mfc: { vagas: "Rede PB (JP/CG/Patos)", y2024: "Oferta ampliada APS/Sertão", y2025: "Editais estaduais e municipais", y2026: "Chamadas estaduais ESP-PB", note: "Acompanhar publicações oficiais da ESP-PB" },
        pediatria: { vagas: "Arlinda Marques / HUJB", y2024: "Edital estadual + ENARE", y2025: "Edital estadual + ENARE", y2026: "Edital estadual + ENARE", note: "Referência pediátrica estadual na Paraíba" },
        cirurgia_geral: { vagas: "Hospitais Trauma JP/CG", y2024: "Alta demanda cirúrgica PB", y2025: "Edital ESP-PB / ENARE", y2026: "Edital ESP-PB / ENARE", note: "Forte demanda traumatológica nos hospitais de emergência" }
      }, "Programa da Paraíba (ESP-PB/SES-PB ou parceiros); série numérica isolada: N/D oficial")
    },
    forcas_armadas: {
      sourceNotice: "Editais militares (Exército/EsFCEx, Marinha/HNMD, Aeronáutica/DIRSA e HFA-DF). Vagas específicas de Residência Médica (CEM / Oficiais Médicos) costumam exigir quadro militar ou processo próprio.",
      migrationNote: "Seleções autônomas das Forças Armadas (não participam do leilão civil ENARE, exceto HFA quando disponibiliza vagas civis específicas em edital).",
      rows: expandSpecialtyCatalogRows({
        clinica_medica: { vagas: "Quadro HCE/HNMD/FAB/HFA", y2024: "Vagas restritas / edital próprio", y2025: "HFA (DF) e hospitais militares", y2026: "Seleção própria + carreira militar", note: "Exige inspeção de saúde, TAF e critérios estatutários além da prova teórica" },
        cirurgia_geral: { vagas: "Quadro HCE/HNMD/FAB/HFA", y2024: "Edital militar específico", y2025: "Seleção própria por Força", y2026: "Seleção própria por Força", note: "Foco em trauma e cirurgia geral hospitalar militar" },
        ortopedia: { vagas: "Quadro HCE/HNMD/HFA", y2025: "Edital próprio por Força", y2026: "Edital próprio por Força", note: "Tradicional em hospitais centrais militares do RJ e DF" },
        anestesiologia: { vagas: "Quadro HCE/HNMD/FAB", y2025: "Edital próprio por Força", y2026: "Edital próprio por Força", note: "Disponibilidade anual variável conforme quadro de oficiais" }
      }, "Vagas autorizadas conforme edital militar anual (N/D oficial unificado entre Forças)")
    },
    sociedades_amb_cnrm: {
      sourceNotice: "Provas de Título de Especialista (AMB / Sociedades de Especialidade: SBC, SBP, SBPT, SBN, SBEM, AMB) e regulação CNRM/MEC. Não são processos de acesso direto de R1 (N/D oficial para R1).",
      migrationNote: "Exames de Titulação (pós-residência ou comprovação de tempo de serviço conforme edital AMB/Sociedade); distintos da matrícula CNRM R1.",
      rows: expandSpecialtyCatalogRows({
        clinica_medica: { vagas: "Certificação SBCM / AMB", y2026: "Aprovação >= 60–70%", note: "Exame de Título de Especialista (requer PRM ou tempo comprovado)" },
        cardiologia: { vagas: "Título TEC / SBC-AMB", y2026: "Aprovação >= 60–70%", note: "Prova anual unificada da Sociedade Brasileira de Cardiologia (SBC)" },
        pneumologia: { vagas: "Título SBPT / AMB", y2026: "Aprovação >= 60–70%", note: "Exame anual da Sociedade Brasileira de Pneumologia e Tisiologia" },
        endocrinologia: { vagas: "Título TEEM / SBEM-AMB", y2026: "Aprovação >= 60–70%", note: "Exame anual da Sociedade Brasileira de Endocrinologia e Metabologia" },
        nefrologia: { vagas: "Título SBN / AMB", y2026: "Aprovação >= 60–70%", note: "Exame anual da Sociedade Brasileira de Nefrologia" }
      }, "Exame certificador de RQE pela AMB/Sociedade (sem limite numérico de vagas)")
    },
    __default_publica: {
      sourceNotice: "A instituição ou rede pública não disponibiliza série histórica pública consolidada 2020–2026 por especialidade de forma unificada; cada área abaixo é listada individualmente com indicação explícita de N/D oficial onde não há série aberta.",
      migrationNote: "Verificar no card da instituição se o ingresso permanece em edital próprio/estadual ou foi migrado para o ENARE/ENAMED.",
      rows: expandSpecialtyCatalogRows({}, "Consultar edital COREME / ENARE vigente para oferta específica na unidade (N/D oficial isolado)")
    },
    __default_privada: {
      sourceNotice: "Muitas IES privadas de graduação atuam exclusivamente na graduação/internato ou em parcerias hospitalares/ENARE sem manter edital próprio de Residência Médica (PRM CNRM). Onde não há PRM próprio publicado, indica-se N/D oficial (sem edital PRM próprio).",
      migrationNote: "Diferenciar rigorosamente processo de ingresso na graduação (vestibular/ENEM) de Residência Médica credenciada CNRM.",
      rows: expandSpecialtyCatalogRows({}, "Sem publicação aberta de PRM próprio isolado nesta unidade; confirmar credenciamento CNRM/parceiros (N/D oficial)")
    }
  };

  var occupancyAbandonmentByProcess = {
    usp_sp: {
      ratioOccupiedPerCandidate: "~1 vaga ocupada por ~13,78 candidatos inscritos (geral) e ~100% de preenchimento no Acesso Direto",
      occupancyPct2023: "~99–100% (Acesso Direto)",
      occupancyPct2024: "~100% (Acesso Direto)",
      abandonmentObservation: "1) Retenção no HC-FMUSP: a evasão no Acesso Direto é residual (<2%), mantendo ocupação próxima de 100% desde as primeiras convocações.\n\n2) Ociosidade pontual: limita-se a desistências precoces de reopção para outro serviço ou subespecialidades R+ muito específicas sem candidatos aptos na arguição curricular.",
      migrationObservation: "Mantém processo seletivo próprio pela FUVEST sem previsão de adesão ao ENARE."
    },
    enare_enamed: {
      ratioOccupiedPerCandidate: "Cerca de 1 vaga ofertada para cada 11,83 candidatos em 2026 (98.034 inscritos / 8.287 vagas); taxa nacional de ocupação R1 CNRM subiu de 77,7% (2023) para 80,8% (2024)",
      occupancyPct2023: "77,7% (média nacional CNRM R1 — 5.254 ociosas/23.526)",
      occupancyPct2024: "80,8% (média nacional CNRM R1 — 4.659 ociosas/24.210)",
      abandonmentObservation: "1) Panorama CNRM/Demografia Médica: persistem 19,2% de ociosidade em R1 (2024) e ~27,9% no estoque total R1–R3+ (>21 mil vagas em todo o país).\n\n2) Desistência em cascata: o aprovado assume uma vaga provisória e desiste após convocação em 2ª/3ª chamada de outro hospital, muitas vezes após o prazo limite CNRM de remanejamento (março).\n\n3) Evasão no R1 e áreas críticas: a bolsa congelada (~R$ 4.106,09) frente à remuneração imediata em plantões eleva a evasão precoce, deixando ~44–50% de ociosidade em MFC e >70% em Patologia Clínica fora dos grandes centros.",
      migrationObservation: "Porta de entrada unificada (EBSERH + INEP/ENAMED) para a maioria dos hospitais universitários federais e dezenas de redes estaduais/municipais."
    },
    sus_sp: {
      ratioOccupiedPerCandidate: "~95–99% de ocupação nos grandes hospitais da capital e ~85–95% em redes do interior após sucessivas chamadas",
      occupancyPct2023: "~93–96%",
      occupancyPct2024: "~94–97%",
      abandonmentObservation: "1) Efeito leilão pós-prova: como a escolha da instituição funciona por ranqueamento de nota, há rotatividade elevada nas primeiras semanas.\n\n2) Reopções sucessivas: candidatos também aprovados na USP/UNIFESP/UNICAMP/IAMSPE desistem do SUS-SP, gerando reabertura de vagas básicas no interior e em MFC.",
      migrationObservation: "Permanece como seleção estadual unificada da SES-SP (não migrou ao ENARE)."
    },
    surce_ce: {
      ratioOccupiedPerCandidate: "Histórico SURCE ~90–96% em especialidades hospitalares; MFC com vagas ociosas antes das chamadas extras",
      occupancyPct2023: "~88–93%",
      occupancyPct2024: "~90–94% (transição ENARE)",
      abandonmentObservation: "1) Duplicidade pré-ENARE: antes da migração, o SURCE registrava desistências em cascata de aprovados que assumiam vagas em São Paulo ou outras capitais.\n\n2) Cenário pós-unificação: o ranqueamento nacional ENARE reduziu matrículas duplicadas, embora persista ociosidade em programas interioranos.",
      migrationObservation: "Encerrou seleção unificada estadual isolada e migrou ao ENARE a partir do ciclo 2025/2026."
    },
    psu_mg: {
      ratioOccupiedPerCandidate: "Alta ocupação (>95%) na Região Metropolitana de BH e média de ~70–85% em programas do interior/MFC",
      occupancyPct2023: "~85–90%",
      occupancyPct2024: "~86–92%",
      abandonmentObservation: "1) Formato multiescolha AREMG: candidatos aprovados simultaneamente em vários hospitais da FHEMIG ou do interior optam pela capital ou pelo ENARE/UFMG.\n\n2) Editais remanescentes: essa dinâmica gera sucessivas rodadas de desistência simultânea até o prazo limite legal da CNRM.",
      migrationObservation: "PSU-MG (AREMG) segue ativo para dezenas de hospitais estaduais, filantrópicos e municipais; parte das universidades federais de MG utiliza o ENARE."
    },
    forcas_armadas: {
      ratioOccupiedPerCandidate: "Ocupação variável conforme inspeção de saúde e quadro de oficiais médicos (N/D oficial consolidado)",
      occupancyPct2023: "N/D oficial unificado",
      occupancyPct2024: "N/D oficial unificado",
      abandonmentObservation: "1) Adaptação estatutária: desistências ligam-se sobretudo à incompatibilidade com o regime militar, realocação de posto ou opção por vagas civis.\n\n2) Ociosidade em guarnições: algumas especialidades registram sobra de vagas quando não há candidatos habilitados na inspeção de saúde ou TAF.",
      migrationObservation: "Regime próprio das Forças Armadas (Exército, Marinha e Aeronáutica), independente do ENARE."
    },
    sociedades_amb_cnrm: {
      ratioOccupiedPerCandidate: "Não se aplica (exame certificador de Título de Especialista por nota de corte, sem limite fixo de vagas)",
      occupancyPct2023: "Não aplicável (certificação)",
      occupancyPct2024: "Não aplicável (certificação)",
      abandonmentObservation: "1) Índice de suficiência: não há ociosidade assistencial de R1, mas reprovação variável (~30–60%) nos exames de Título conforme exigência de RQE.\n\n2) Auditoria CNRM/MEC: desde 2023, a CNRM intensificou o descredenciamento e suspensão de programas cronicamente ociosos por 2 anos consecutivos ou sem preceptoria mínima.",
      migrationObservation: "Normatização contínua CNRM/MEC e Sociedades Médicas filiadas à AMB."
    },
    __default_publica: {
      ratioOccupiedPerCandidate: "Referência nacional CNRM R1: 80,8% de ocupação média (2024); hospitais universitários de capitais alcançam ~95–100%, enquanto redes estaduais/municipais variam de 65% a 95%",
      occupancyPct2023: "N/D oficial local (ref. CNRM: 77,7%)",
      occupancyPct2024: "N/D oficial local (ref. CNRM: 80,8%)",
      abandonmentObservation: "1) Desistências em cascata: listas de chamadas simultâneas entre ENARE e certames estaduais/municipais geram vacância após prazos de remanejamento.\n\n2) Fator financeiro (R$ 4.106,09): a defasagem da bolsa-auxílio frente à remuneração imediata em plantões estimula evasão no R1.\n\n3) Infraestrutura e preceptoria: déficit de insumos ou preceptores em unidades periféricas pode levar a transferência de residentes ou descredenciamento CNRM após 2 ciclos ociosos.",
      migrationObservation: "Confirmar no edital vigente do ano se as vagas da instituição estão no ENARE/ENAMED ou em processo estadual/municipal independente."
    },
    __default_privada: {
      ratioOccupiedPerCandidate: "Grandes hospitais filantrópicos de excelência atingem ~98–100% de ocupação; IES de graduação sem PRM próprio não se aplicam (N/D oficial)",
      occupancyPct2023: "N/D oficial (variável por PRM)",
      occupancyPct2024: "N/D oficial (variável por PRM)",
      abandonmentObservation: "1) Alta retenção em hospitais de ponta: serviços filantrópicos/privados tradicionais (Einstein, Sírio-Libanês, Santa Casa, HCor, HAOC, IMIP, OSID) têm evasão muito baixa.\n\n2) Rotatividade em programas regionais jovens: vagas recentes em MFC ou Clínica Médica fora das capitais sofrem maior troca quando o residente é convocado em serviços públicos maiores.",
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
