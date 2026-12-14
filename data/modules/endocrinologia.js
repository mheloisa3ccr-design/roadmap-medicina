/**
 * endocrinologia.js — Módulo Extensível OCP (4 Semanas Temáticas)
 * Conteúdo alinhado a Diretrizes SBD 2024–2026 (extraídas de diretriz.diabetes.org.br),
 * SBEM, Lúcio Vilar (8ª ed. 2025), Williams (15ª ed. 2025) e Porto & Porto (9ª ed. 2025).
 */
(function (global) {
  "use strict";
  const R = global.StudyRoadmap;
  if (!R) return;

  R.registerArea({
    id: "endocrinologia",
    name: "Endocrinologia",
    shortName: "Endo",
    color: "#d4ae72",
    description: "DM2, DM1 + CAD + exame físico do diabético, Doenças da Tireoide (TI-RADS / palpação) e Obesidade + Dislipidemias / Síndrome Metabólica (SBD 2026 / SBEM / SBC).",
  });

  // ==================== SEMANA 1 ====================
  R.registerWeek({
    areaId: "endocrinologia",
    weekNumber: 1,
    title: "Diabetes Mellitus Tipo 2 (DM2)",
    subtitle: "Fisiopatologia, atualizações diagnósticas da SBD (incluindo TTGO-1h), terapia farmacológica cardiorrenal e rastreamento de complicações.",
    practicalActivity:
      "Habilidades & Ambulatório (Bloco 18): aplicar fluxograma terapêutico SBD 2025/2026 (DRC 3B/ICFEr/DCV), estruturar atendimento em SOAPe, examinar pé diabético (monofilamento 10 g em 10 pontos plantares, diapasão 128 Hz, reflexos, acantose nigricans), atualizar vacinas (influenza/pneumocócica) e praticar comunicação difícil (SPIKES / NURSE).",
    references: [
      "Diretrizes da Sociedade Brasileira de Diabetes (SBD) – Edições/Atualizações 2024–2026 (diretriz.diabetes.org.br)",
      "Lúcio Vilar – Endocrinologia Clínica, 8ª ed. (2025)",
      "Williams – Textbook of Endocrinology, 15ª ed. (2025)",
      "Diretrizes SBEM – Atualizações por tema",
    ],
    topics: [
      {
        id: "endo_s1_fisiopatologia_diag",
        title: "Fisiopatologia e Critérios Diagnósticos Atualizados (SBD 2024–2026)",
        tag: "Atualização SBD",
        summary: "O DM2 resulta da interação entre resistência à insulina (tecido adiposo, fígado, músculo) e falência progressiva das células beta pancreáticas.",
        bullets: [
          "Fisiopatologia (Eixo Pancreático-Hepático-Muscular-Adiposo): resistência periférica à insulina (músculo esquelético, tecido adiposo com inflamação crônica e fígado aumentando produção hepática de glicose) associada à falência progressiva das células beta pancreáticas.",
          "Rastreamento (SBD): indicado para TODOS os adultos com ≥ 35 anos de idade (antes era 45!) ou em qualquer adulto com sobrepeso/obesidade (IMC ≥ 25 kg/m²) + 1 fator de risco (HAS, dislipidemia, história familiar, SOP, doença CV prévia, sedentarismo, acantose nigricans) ou FINDRISC alto.",
          "Critérios diagnósticos de DM (confirmar com 2 exames alterados ou 2 alterações no mesmo dia, exceto se sintomas clássicos + glicemia casual ≥ 200 mg/dL):",
          "• Glicemia de jejum ≥ 126 mg/dL (Pré-DM: 100–125 mg/dL);",
          "• TTGO 75 g – Glicemia de 2 horas ≥ 200 mg/dL (Pré-DM: 140–199 mg/dL);",
          "• NOVO CRITÉRIO SBD 2024–2026: TTGO 75 g – Glicemia de 1 hora ≥ 209 mg/dL para Diabetes Mellitus (e ≥ 155 mg/dL para Pré-Diabetes/disglicemia precoce!)",
          "• Hemoglobina Glicada (HbA1c) ≥ 6,5% (Pré-DM: 5,7–6,4%).",
        ],
        alert: "Atenção à atualização da SBD: idade de rastreamento universal caiu para 35 anos, e a glicemia de 1h no TTGO ≥ 209 mg/dL (DM) / ≥ 155 mg/dL (pré-DM) entrou oficialmente nos critérios diagnósticos!",
      },
      {
        id: "endo_s1_nao_farmaco_farmaco",
        title: "Tratamento Não Farmacológico e Farmacológico (Visão Cardiorrenal-Metabólica)",
        tag: "SBD 2025/2026",
        summary: "O tratamento moderno vai além de baixar a HbA1c: escolhe-se fármacos com proteção cardiovascular, renal e sobrepeso.",
        bullets: [
          "Metas glicêmicas (SBD 2026): HbA1c < 7,0% para maioria dos adultos (glicemia jejum/pré-prandial 80–130 mg/dL e pós-prandial < 180 mg/dL; mais restrita < 6,5% em jovens sem hipoglicemia; flexível 7,5–8,0% em idosos frágeis).",
          "Medidas não farmacológicas: perda de 5–10% (ou ≥ 15% para remissão em DM2 precoce) do peso, dieta rica em fibras/baixo índice glicêmico, 150 min/semana de exercício aeróbico + 2–3×/semana resistido.",
          "Classes de antidiabéticos e individualização (SBD): Metformina (base de 1ª linha; ajustar/suspender se TFG < 30; monitorar B12), Inibidores de SGLT2 (empagliflozina/dapagliflozina — obrigatórios independente da HbA1c se ICFEr/ICFEp, DRC ou alto risco CV!), Agonistas de GLP-1 (semaglutida/liraglutida/dulaglutida — ou duplo GIP/GLP-1 tirzepatida, preferidos se DCV aterosclerótica/obesidade), iDPP-4 (neutros em peso, baixo risco de hipoglicemia; úteis em idosos/DRC), Sulfonilureias (gliclazida — baixo custo, mas evitar em idosos frágeis por hipoglicemia), Tiazolidinedionas (pioglitazona — útil em MASLD, mas contraindicada em IC III–IV) e Insulinas (basal e prandial).",
          "Comunicação Difícil (SPIKES / NURSE / Calgary-Cambridge) e Saúde Coletiva: conduzir más notícias (indicação de hemodiálise, retinopatia grave ou amputação transtibial) via SPIKES e validar emoções com NURSE (Naming, Understanding, Respecting, Supporting, Exploring). Integrar transição epidemiológica/demográfica, indicadores (incidência, prevalência, DALYs) e desenhos de estudo (transversal, coorte, caso-controle, ensaio clínico; dados Vigitel/ELSA/PNS).",
        ],
      },
      {
        id: "endo_s1_complicacoes",
        title: "Complicações Agudas e Crônicas & Rastreamento Anual",
        tag: "Rastreamento",
        summary: "Diferentemente do DM1 (rastrear após 5 anos do diagnóstico), no DM2 o rastreamento de complicações microvasculares começa NO MOMENTO DO DIAGNÓSTICO.",
        bullets: [
          "Complicação aguda típica do DM2: Estado Hiperglicêmico Hiperosmolar (EHH) — glicemia > 600 mg/dL, osmolalidade efetiva > 320 mOsm/kg, pH > 7,30, HCO₃⁻ > 18 mEq/L, cetonúria ausente/discreta, desidratação grave e déficit neurológico focal/rebaixamento. Tratamento prioritário: hidratação venosa vigorosa + K⁺ + insulina em bomba.",
          "Nefropatia (Doença Renal do Diabetes): rastrear anualmente com RAC (relação albumina/creatinina em amostra isolada) + creatinina sérica (TFG CKD-EPI 2021).",
          "Retinopatia diabética: fundoscopia / mapeamento de retina ao diagnóstico e anual (ou a cada 2 anos se normal e bem controlado).",
          "Neuropatia e Pé Diabético: inspeção dos pés em TODA consulta + teste anual com monofilamento 10 g + diapasão 128 Hz + reflexo aquileu. Se neuropatia dolorosa: pregabalina, duloxetina ou amitriptilina.",
        ],
      },
    ],
    tables: [
      {
        title: "Critérios Diagnósticos de Diabetes e Pré-Diabetes (Diretriz SBD 2024–2026)",
        headers: ["Exame", "Normal", "Pré-Diabetes", "Diabetes Mellitus"],
        rows: [
          ["Glicemia de Jejum (mg/dL)", "< 100", "100 – 125", "≥ 126"],
          ["TTGO 75g – 1 hora (mg/dL) [Atualização SBD]", "< 155", "155 – 208", "≥ 209"],
          ["TTGO 75g – 2 horas (mg/dL)", "< 140", "140 – 199", "≥ 200"],
          ["HbA1c (%)", "< 5,7%", "5,7% – 6,4%", "≥ 6,5%"],
          ["Glicemia ao acaso + sintomas clássicos", "—", "—", "≥ 200 (confirma imediato)"],
        ],
      },
    ],
    clinicalPearls: [
      "iSGLT2 reduzem internação por insuficiência cardíaca e progressão de DRC, mas aumentam risco de candidíase genital e podem causar cetoacidose euglicêmica em jejum/cirurgia (suspender 3 dias antes de cirurgias eletivas!).",
      "No DM2 recém-diagnosticado, o rastreamento de retinopatia, nefropatia e neuropatia é imediato (ao diagnóstico), pois a doença pode evoluir assintomática por anos.",
    ],
  });

  // ==================== SEMANA 2 ====================
  R.registerWeek({
    areaId: "endocrinologia",
    weekNumber: 2,
    title: "Diabetes Mellitus Tipo 1 (DM1) e Cetoacidose Diabética",
    subtitle: "Fisiopatologia autoimune, insulinoterapia basal-bolus, manejo passo a passo da CAD e exame físico do paciente diabético.",
    practicalActivity:
      "Habilidades & Semiologia (Bloco 18): realizar exame físico da CAD simulada (nível de consciência/Glasgow, respiração de Kussmaul, hálito cetônico, mucosas/turgor/enchimento capilar, pulso/PA), examinar pé diabético e locais de insulina (lipodistrofia) e simular comunicação difícil aos pais (protocolos SPIKES + PEARLS).",
    references: [
      "Diretrizes SBD – Insulinoterapia no DM1, Rastreamento de DM1 e Cetoacidose Diabética (2022–2026)",
      "Lúcio Vilar – Endocrinologia Clínica, 8ª ed. (2025)",
      "Porto & Porto – Semiologia Médica, 9ª ed. (2025)",
    ],
    topics: [
      {
        id: "endo_s2_dm1_diag",
        title: "Fisiopatologia, Rastreamento Autoimune e Diagnóstico do DM1",
        tag: "DM1",
        summary: "Destruição imunomediada (DM1A) ou idiopática (DM1B) das células beta pancreáticas, levando à deficiência absoluta de insulina.",
        bullets: [
          "Autoanticorpos marcadores: anti-GAD65 (mais sensível em adultos/LADA), anti-IA2, anti-ZnT8 e anti-insulina (IAA, útil em crianças antes de usar insulina exógena).",
          "LADA (Latent Autoimmune Diabetes in Adults): início > 30 anos, inicialmente sem necessidade de insulina por ≥ 6 meses, porém com anti-GAD positivo — evolui para insulinodependência.",
          "MODY (Maturity-Onset Diabetes of the Young): diabetes monogênico autossômico dominante (história familiar em 2–3 gerações, diagnóstico < 25 anos, autoanticorpos NEGATIVOS e peptídeo C detectável!). MODY 2 (GCK): hiperglicemia leve estável sem complicações (geralmente não requer medicação); MODY 3 (HNF1A): resposta excelente a sulfonilureias em dose baixa!",
          "Estágios pré-clínicos do DM1 (SBD 2025 / Consenso ADA-EASD 2026): Estágio 1 (≥ 2 autoanticorpos + normoglicemia); Estágio 2 (≥ 2 autoanticorpos + disglicemia — janela para intervenções que visam retardar a progressão ao Estágio 3); Estágio 3 (hiperglicemia clínica/sintomática). O Consenso ADA/EASD 2026 reforça também rastreamento de complicações crônicas e manejo ativo de obesidade e fatores de risco cardiovascular no adulto com DM1.",
          "Comorbidades autoimunes associadas ao DM1 (rastrear periodicamente!): Tireoidite de Hashimoto (TSH + anti-TPO — mais comum!), Doença Celíaca (anti-transglutaminase IgA + IgA total) e Insuficiência Adrenal (Doença de Addison).",
        ],
      },
      {
        id: "endo_s2_insulinoterapia",
        title: "Insulinoterapia no DM1 (Esquema Basal-Bolus)",
        tag: "Insulinoterapia",
        summary: "Mimetizar a secreção fisiológica pancreática com insulina basal + bolus prandial/correção (ou bomba de infusão contínua).",
        bullets: [
          "Dose total diária (DTD) inicial típica: 0,4 a 1,0 UI/kg/dia (~50% basal e ~50% prandial dividida antes das refeições). Na fase de lua-de-mel pode ser menor (< 0,5 UI/kg/dia).",
          "Insulinas Basais: NPH (pico 4–8h, duração 12–18h — 2 a 3 aplicações/dia), Glargina U100/U300, Detemir, Degludeca (ultralonga > 42h, menor risco de hipoglicemia noturna).",
          "Insulinas Prandiais (Bolus): Regular (início 30 min, aplicar 30 min antes da refeição); Análogos ultrarrápidos (Lispro, Asparte, Glulisina — início 5–15 min, aplicar imediatamente antes) e Asparte ultrarrápida (faster aspart).",
          "Contagem de carboidratos (Razão Insulina/Carboidrato) + Fator de Sensibilidade (Regra dos 1500 ou 1800 / DTD) otimizam o controle sem hipoglicemias.",
          "Esquema Convencional vs Intensivo Basal-Bolus vs Bomba de Infusão Contínua (BIC / AID) e CGM: o padrão-ouro no DM1 é esquema intensivo basal-bolus (múltiplas doses diárias) ou sistemas automatizados de liberação de insulina (AID/BIC), integrados à monitorização contínua (CGM — alvo Time in Range 70–180 mg/dL ≥ 70% e hipoglicemias < 4%) e educação estruturada (DSMES, Consenso ADA/EASD 2026).",
          "Manejo da Hipoglicemia (< 70 mg/dL) e Cuidado na APS/Comunicação: se paciente consciente (leve/moderada) → Regra dos 15: ofertar 15 g de carboidrato rápido (1 colher sopa açúcar em água / 150 mL suco ou refrigerante comum) e rechecar em 15 min! Se grave (inconsciente/convulsão) → Glicose EV ou Glucagon IM/SC/nasal. Na entrega diagnóstica familiar, aplicar SPIKES + PEARLS e articular cuidado longitudinal na APS (Caderno nº 36 MS).",
        ],
      },
      {
        id: "endo_s2_cad",
        title: "Cetoacidose Diabética (CAD) e Descompensação Glicêmica",
        tag: "Emergência Médica",
        summary: "Tríade diagnóstica: Hiperglicemia (> 200 mg/dL, ou < 200 na CAD euglicêmica por iSGLT2) + Acidose Metabólica (pH < 7,30 ou HCO₃⁻ < 15–18) + Cetose.",
        bullets: [
          "Tríade + Exame Físico da CAD: Hiperglicemia (> 200 mg/dL, ou euglicêmica se iSGLT2) + Acidose (pH < 7,30 / HCO₃⁻ < 15–18) + Cetonemia/Cetonúria. Sinais semiotécnicos chave: taquipneia com respiração profunda e rápida de Kussmaul, hálito cetônico (maçã passada), desidratação (turgor reduzido, mucosas secas, enchimento capilar lento), taquicardia, dor abdominal e vômitos (muitas vezes simulam abdome agudo!).",
          "Fatores precipitantes (regra dos 'Is'): Infecção (principal!), Insulina omitida/falha de bomba, Infarto, Isquemia, iSGLT2 (CAD euglicêmica).",
          "Pilar 1 — Hidratação Venosa: SF 0,9% 1.000 mL (ou 15–20 mL/kg) na 1ª hora; depois ajustar conforme Na⁺ corrigido (se Na⁺ corr normal/alto → NaCl 0,45%; se baixo → SF 0,9%). Quando glicemia atingir 200 mg/dL, trocar para SG 5% + NaCl 0,45% para evitar hipoglicemia enquanto fecha o ânion gap.",
          "Pilar 2 — Potássio (CRÍTICO ANTES DA INSULINA): Se K⁺ < 3,3 mEq/L → NÃO INICIAR INSULINA; repor K⁺ (20–40 mEq/L) até K⁺ ≥ 3,3! Se K⁺ 3,3–5,2 → repor 20–30 mEq em cada litro de soro junto com insulina. Se K⁺ > 5,2 → não repor agora e reavaliar em 2h.",
          "Pilar 3 — Insulinoterapia EV Contínua: Insulina Regular EV 0,1 UI/kg/h (ou bolus 0,1 UI/kg seguido de 0,1 UI/kg/h) visando queda de 50–75 mg/dL/h. Quando glicemia < 200 mg/dL, reduzir infusão para 0,02–0,05 UI/kg/h e adicionar soro glicosado até resolução da acidose.",
          "Bicarbonato EV: NÃO indicado de rotina! Considerar apenas se pH < 6,9.",
          "Critérios de resolução da CAD: glicemia < 200 mg/dL + 2 dos seguintes: HCO₃⁻ ≥ 15–18 mEq/L, pH venoso > 7,30, Ânion Gap ≤ 12 mEq/L. Só desligar bomba EV 1–2 horas APÓS aplicar insulina SC!",
        ],
        alert: "NUNCA inicie insulina na CAD se o potássio sérico estiver < 3,3 mEq/L (risco de hipocalemia fatal e parada cardíaca)!",
      },
    ],
    tables: [
      {
        title: "Protocolo de Conduta pelo Potássio na Cetoacidose Diabética (CAD)",
        headers: ["Potássio Sérico Inicial", "Conduta com Insulina", "Reposição de K⁺"],
        rows: [
          ["K⁺ < 3,3 mEq/L", "ADIAR insulina até K⁺ ≥ 3,3", "Repor KCl 20–40 mEq/L imediatamente"],
          ["K⁺ 3,3 – 5,2 mEq/L", "Iniciar/manter insulina EV", "Repor KCl 20–30 mEq por litro de hidratação (alvo 4–5 mEq/L)"],
          ["K⁺ > 5,2 mEq/L", "Iniciar insulina EV", "Não repor agora; reavaliar K⁺ a cada 2h"],
        ],
      },
    ],
    clinicalPearls: [
      "Ao finalizar a CAD, aplique a insulina regular/análoga rápida subcutânea 1 a 2 horas ANTES de desligar a bomba de insulina venosa para evitar rebote de cetoacidose.",
      "Na consulta de rotina do diabético, palpar os locais de aplicação de insulina previne lipo-hipertrofia (que causa absorção errática e hipoglicemias inexplicadas).",
    ],
  });

  // ==================== SEMANA 3 ====================
  R.registerWeek({
    areaId: "endocrinologia",
    weekNumber: 3,
    title: "Doenças da Tireoide",
    subtitle: "Hipotireoidismo, hipertireoidismo, tireoidites, investigação de nódulos tireoidianos (TI-RADS / PAAF) e palpação tireoidiana.",
    practicalActivity:
      "Habilidades & CORE (Bloco 18): executar inspeção, palpação posterior (De Quervain) e anterior (Lahey/Crile), deglutição e ausculta de sopro tireoidiano; interpretar USG da tireoide pela classificação ACR TI-RADS (TI-RADS 2 a 5) para indicar PAAF; conduzir comunicação difícil (TI-RADS 5 / bócio compressivo) pelo protocolo SPIKES e modelo de Pendleton.",
    references: [
      "Lúcio Vilar – Endocrinologia Clínica, 8ª ed. (2025)",
      "Williams – Textbook of Endocrinology, 15ª ed. (2025)",
      "Diretrizes / Consensos SBEM – Tireoide",
      "Porto & Porto – Semiologia Médica, 9ª ed. (2025)",
    ],
    images: [
      {
        src: "assets/images/open_diagrams/thyroid_system.svg",
        title: "Eixo Hipotálamo–Hipófise–Tireoide",
        caption: "Feedback negativo de T3 e T4 sobre TRH e TSH e principais pontos de alteração no hipotireoidismo/hipertireoidismo primário vs central.",
        license: "Public Domain (Wikimedia Commons)",
      },
    ],
    topics: [
      {
        id: "endo_s3_hipo",
        title: "Hipotireoidismo (Primário, Subclínico e Central)",
        tag: "Hipotireoidismo",
        summary: "Deficiência de hormônios tireoidianos; no Brasil a principal causa é a Tireoidite de Hashimoto (autoimune).",
        bullets: [
          "Fisiologia do Eixo Hipotálamo–Hipófise–Tireoide (FDM Bloco 18): TRH hipotalâmico estimula TSH hipofisário, que regula síntese/liberação de T4 (pró-hormônio, maior produção) e T3 (forma biologicamente ativa, conversão periférica via deiodinases). O T3 liga-se a receptores NUCLEARES alterando a transcrição gênica (aumenta metabolismo basal, termogênese e expressão de receptores beta-adrenérgicos!) e exerce retroalimentação negativa sobre hipófise e hipotálamo.",
          "Diagnóstico: TSH elevado + T4 livre baixo = Hipotireoidismo Primário (Anti-TPO+ na Tireoidite de Hashimoto). TSH elevado + T4L normal = Subclínico. TSH baixo/inapropriadamente normal + T4L baixo = Central (hipotálamo/hipófise).",
          "Tratamento: Levotiroxina (LT4) em jejum (30–60 min antes do café, longe de ferro/cálcio/IBP). Dose plena média 1,6 mcg/kg/dia em jovens saudáveis; em idosos ou coronariopatas iniciar baixo (12,5–25 mcg/dia) e titular a cada 4–6 semanas pelo TSH.",
          "Hipotireoidismo subclínico: tratar se TSH ≥ 10 mUI/L, gestantes/tentantes, ou sintomas/anti-TPO+ em < 65 anos com TSH 7–9,9. Na gestação a necessidade de LT4 aumenta 25–30% logo no 1º trimestre!",
          "Coma mixedematoso (emergência): hipotermia, bradicardia, hipoventilação, hiponatremia, rebaixamento → LT4 EV + Hidrocortisona EV (sempre associar corticoide até excluir insuficiência adrenal concomitante!).",
        ],
      },
      {
        id: "endo_s3_hiper_tireoidites",
        title: "Hipertireoidismo, Doença de Graves, Tempestade Tireoidiana e Tireoidites",
        tag: "Tireotoxicose",
        summary: "Diferenciar hipertireoidismo verdadeiro (hiperprodução: Graves, Bócio Multinodular Tóxico, Adenoma Tóxico) de tireoidites destrutivas (liberação de estoque).",
        bullets: [
          "Doença de Graves (principal causa de tireotoxicose): bócio difuso com sopro, oftalmopatia (exoftalmia), mixedema pré-tibial, TRAb positivo e captação alta e difusa na cintilografia (RAIU alta).",
          "Tratamento do Graves e Situação Especial na Gestação: Betabloqueador (propranolol) + Tionamidas (Metimazol — 1ª escolha geral; Propiltiouracil/PTU preferido APENAS no 1º trimestre da gestação por menor risco de embriopatia, devendo-se avaliar troca para Metimazol no 2º trimestre pelo risco de hepatotoxicidade do PTU! Também preferido na crise tireotóxica por inibir T4→T3), Radioiodoterapia (I-131, estritamente contraindicada na gestação/amamentação e oftalmopatia grave) ou Tireoidectomia.",
          "Tireoidites: Subaguda de De Quervain (pós-viral, dor cervical intensa irradiada para mandíbula/ouvido, VHS muito alto, RAIU BAIXA — tratar com AINE/prednisona, NÃO usar metimazol!); Tireoidite silenciosa/pós-parto (indolor, RAIU baixa); Induzida por amiodarona (Tipo 1 hiperprodução vs Tipo 2 destrutiva).",
          "Crise Tireotóxica (Tempestade Tireoidiana): febre alta, taquicardia extrema/FA, agitação/delírio (Escore de Burch-Wartofsky ≥ 45). Sequência terapêutica: (1) Betabloqueador (propranolol); (2) PTU (ou metimazol) para bloquear síntese; (3) Iodo inorgânico (Lugol) SOMENTE ≥ 1 hora APÓS a tionamida (efeito Wolff-Chaikoff sem alimentar a síntese!); (4) Hidrocortisona EV (reduz T4→T3 e trata insuficiência adrenal relativa).",
        ],
        alert: "Na tireotoxicose com captação (RAIU) BAIXA na cintilografia, trata-se de tireoidite destrutiva ou tireotoxicose factícia — antitireoidianos (metimazol/PTU) NÃO funcionam!",
      },
      {
        id: "endo_s3_nodulos",
        title: "Investigação de Nódulos Tireoidianos",
        tag: "Nódulos",
        summary: "Roteiro diagnóstico baseado em TSH + Ultrassonografia cervical (TI-RADS) → Punção Aspirativa por Agulha Fina (PAAF).",
        bullets: [
          "Passo 1: Dosar TSH e fazer US de tireoide. Se TSH suprimido → fazer Cintilografia de tireoide! Nódulo 'quente' (hipercaptante) raramente é maligno → não puncionar, tratar hipertireoidismo.",
          "Passo 2: Se TSH normal/alto (ou nódulo 'frio'), estratificar risco pela Ultrassonografia segundo ACR TI-RADS e critérios ATA: TI-RADS 2 (benigno: cístico ou espongiforme — NÃO puncionar); TI-RADS 3 (baixo risco: sólido/isoecoico ou hiperecoico, bordas suaves, sem microcalcificações — PAAF se ≥ 2,5 cm); TI-RADS 4 (risco moderado: sólido, hipoecoico, margens irregulares/lobuladas — PAAF se ≥ 1,5 cm); TI-RADS 5 (alta suspeita: marcadamente hipoecoico, forma mais alta que larga [taller-than-wide], margens irregulares e microcalcificações — PAAF se ≥ 1,0 cm!). Bócio volumoso subesternal com compressão traqueal indica avaliação cirúrgica!",
          "Classificação de Bethesda (citologia da PAAF): I (não diagnóstica → repetir PAAF), II (benigno → seguimento), III/IV (indeterminado/neoplasia folicular → repetir/teste molecular/lobectomia), V/VI (suspeito/maligno — carcinoma papilífero é o mais comum → tireoidectomia). Nota (Consenso ETA 2026): quando calcitonina sérica for dosada na investigação de nódulos (suspeita de carcinoma medular / protocolos ETA), valores discretamente acima do limite superior exigem interpretação criteriosa conforme o ensaio antes de indicar cirurgia vs. seguimento.",
        ],
      },
    ],
    tables: [
      {
        title: "Diferenciação das Causas de Tireotoxicose (Captação / RAIU e Anticorpos)",
        headers: ["Condição", "TSH / T4L", "Captação (RAIU 24h)", "Achados Chave"],
        rows: [
          ["Doença de Graves", "TSH ↓ / T4L ↑", "ALTA e difusa", "TRAb (+), oftalmopatia, bócio difuso com sopro"],
          ["Bócio Multinodular Tóxico / Plummer", "TSH ↓ / T4L ↑", "ALTA e focal/heterogênea", "Idosos, nódulo autônomo ('quente')"],
          ["Tireoidite de De Quervain", "TSH ↓ / T4L ↑", "BAIXA (< 5%)", "Dor cervical intensa, VHS ↑↑, pós-IVAS"],
          ["Tireotoxicose Factícia (exógena)", "TSH ↓ / T4L ↑", "BAIXA (< 5%)", "Tireoglobulina sérica BAIXA (suprimida)"],
        ],
      },
    ],
    clinicalPearls: [
      "Na crise tireotóxica, administre a tionamida (PTU) PELO MENOS 1 hora ANTES do iodo (Lugol), evitando o efeito Jod-Basedow.",
      "Em nódulos tireoidianos com TSH suprimido, a cintilografia vem ANTES da PAAF!",
    ],
  });

  // ==================== SEMANA 4 ====================
  R.registerWeek({
    areaId: "endocrinologia",
    weekNumber: 4,
    title: "Obesidade, Dislipidemias e Síndrome Metabólica",
    subtitle: "Fisiopatologia neuroendócrina, avaliação semiológica (xantomas/acantose), dislipidemias e metas de LDL-c (SBC/ESC), síndrome metabólica e tratamento da obesidade.",
    practicalActivity:
      "Habilidades & Ambulatório (Bloco 18): aferir IMC e circunferência abdominal, pesquisar estigmas de resistência insulínica e dislipidemia (acantose nigricans, estrias, xantelasmas, xantomas, hepatomegalia), estratificar risco cardiovascular e metas de LDL-c (SBC), abordar peso sem estigma (SPIKES) e analisar dados da APS (SISAB/VIGITEL).",
    references: [
      "Diretriz SBD/ABESO – Tratamento da Obesidade e Prevenção de Doença Cardiovascular (2025)",
      "Lúcio Vilar – Endocrinologia Clínica, 8ª ed. (2025)",
      "Williams – Textbook of Endocrinology, 15ª ed. (2025)",
      "Diretrizes SBEM / ABESO",
    ],
    topics: [
      {
        id: "endo_s4_fisiopatologia",
        title: "Fisiopatologia da Obesidade e Avaliação Clínica/Metabólica",
        tag: "Fisiopatologia",
        summary: "Doença crônica neuroendócrina e inflamatória multifatorial envolvendo desregulação do balanço energético hipotalâmico e adiposopatia.",
        bullets: [
          "Eixo hipotálamo-intestino-tecido adiposo (FDM Bloco 18): hipotálamo regula apetite e gasto energético (núcleo arqueado: neurônios NPY/AgRP orexígenos vs POMC/CART anorexígenos). Grelina (orexígena gástrica) vs Leptina (anorexígena secretada por adipócitos — obesos apresentam hiperleptinemia com RESISTÊNCIA central à leptina!), Insulina, GLP-1 e PYY (sacietogênicos). O tecido adiposo hipertrofiado atua como órgão endócrino inflamatório (adipocinas pró-inflamatórias como TNF-α/IL-6, menor adiponectina → resistência insulínica).",
          "Avaliação Semiológica (CORE/Habilidades): medida precisa de IMC (Sobrepeso 25–29,9 | Obesidade Grau I 30–34,9 | Grau II 35–39,9 | Grau III ≥ 40 kg/m²), circunferência abdominal, pesquisa de acantose nigricans, estrias, hepatomegalia (MASLD), edema/pulsos periféricos e achados típicos de dislipidemia (xantelasmas palpebrais, xantomas tendinosos em Aquiles/extensores das mãos ou eruptivos).",
          "Descartar causas secundárias quando houver suspeita clínica: Hipotireoidismo, Síndrome de Cushing (estrias violáceas largas, pletora, miopatia proximal), SOP, fármacos (corticoides, antipsicóticos atípicos, insulina, sulfonilureias).",
        ],
      },
      {
        id: "endo_s4_dislipidemias",
        title: "Dislipidemias: Classificação, Metas de LDL-c e Terapia Hipolipemiante (SBC / ESC)",
        tag: "Risco Cardiovascular",
        summary: "Estratificar o risco cardiovascular global determina a meta de LDL-colesterol e a intensidade da terapia hipolipemiante.",
        bullets: [
          "Classificação: Dislipidemias Primárias (hipercolesterolemia familiar, hipertrigliceridemia familiar — investigar se LDL ≥ 190 mg/dL, xantomas tendinosos ou DAC precoce familiar!) e Secundárias (sempre excluir hipotireoidismo, síndrome nefrótica, DM descompensado, colestase/hepatopatia, alcoolismo e fármacos).",
          "Metas de LDL-c pela Estratificação de Risco (SBC): Risco Muito Alto (aterosclerose clínica significativa: IAM, AVC, DAP, lesão subclínica importante) → LDL < 50 mg/dL (e redução ≥ 50%); Risco Alto (DM com lesão ou fatores de risco, DRC não dialítica, hipercolesterolemia familiar, escore alto) → LDL < 70 mg/dL (e ↓ ≥ 50%); Risco Intermediário → LDL < 100 mg/dL; Risco Baixo → LDL < 130 mg/dL.",
          "Terapia Escalonada do LDL-c: (1) Estatina de alta potência (Rosuvastatina 20–40 mg ou Atorvastatina 40–80 mg — 1ª linha absoluta!); (2) Se fora da meta → associar Ezetimiba 10 mg/dia (inibe NPC1L1 intestinal); (3) Se persistir fora da meta em muito alto risco/HF → Inibidor de PCSK9 (Evolocumabe / Alirocumabe) ou Ácido Bempedoico (opção oral para intolerantes a estatinas).",
          "Hipertrigliceridemia: TG < 500 mg/dL → prioridade é atingir meta de LDL/não-HDL com estilo de vida + estatina; se TG ≥ 500 mg/dL → iniciar FIBRATO (preferir fenofibrato se associado a estatina — nunca genfibrozila com estatina pelo alto risco de rabdomiólise!) para prevenir pancreatite aguda!",
        ],
      },
      {
        id: "endo_s4_sind_metabolica",
        title: "Síndrome Metabólica e Comorbidades Associadas",
        tag: "Síndrome Metabólica",
        summary: "Conjunto de fatores de risco inter-relacionados mediados por adiposidade visceral e resistência insulínica.",
        bullets: [
          "Critérios NCEP-ATP III / Harmonizado (≥ 3 dos 5): (1) Circunferência abdominal aumentada (≥ 102 cm H / ≥ 88 cm M no NCEP; ou ≥ 94/90 cm H e ≥ 80 cm M nos critérios IDF/latino-americanos); (2) Triglicerídeos ≥ 150 mg/dL (ou em tratamento); (3) HDL < 40 mg/dL H / < 50 mg/dL M; (4) PA ≥ 130/85 mmHg (ou anti-hipertensivo); (5) Glicemia jejum ≥ 100 mg/dL (ou DM2).",
          "Comorbidades principais a rastrear: DM2, HAS, dislipidemia aterogênica, MASLD/MASH (doença hepática esteatótica metabólica — avaliar FIB-4!), SAHOS, osteoartrite, SOP, IC com fração de ejeção preservada (ICFEp) e neoplasias.",
        ],
      },
      {
        id: "endo_s4_tratamento",
        title: "Tratamento Não Farmacológico, Farmacológico e Cirurgia Bariátrica",
        tag: "Terapêutica",
        summary: "Abordagem escalonada associando mudança de estilo de vida, farmacoterapia moderna e indicação cirúrgica quando cabível.",
        bullets: [
          "Indicação de farmacoterapia antiobesidade: IMC ≥ 30 kg/m² OU IMC ≥ 27 kg/m² com comorbidade associada (DM2, HAS, dislipidemia, SAHOS).",
          "Principais fármacos aprovados no Brasil: Semaglutida 2,4 mg/sem SC (agonista GLP-1; estudo SELECT mostrou ↓ 20% em MACE em obesos com DCV sem DM!); Tirzepatida (agonista duplo GIP/GLP-1 — maior potência de perda de peso ~20%); Liraglutida 3,0 mg/dia; Orlistate (inibidor de lipase pancreática); Sibutramina (contraindicada em DCV, HAS não controlada ou arritmias!); Naltrexona + Bupropiona.",
          "Cirurgia Bariátrica e Metabólica (CFM / SBCBM): IMC ≥ 40 kg/m² (independente de comorbidades), OU IMC ≥ 35 kg/m² com comorbidades graves associadas à obesidade (incluindo DM2, HAS, SAHOS), ou IMC 30–34,9 com DM2 refratário (cirurgia metabólica). Principais técnicas: Bypass Gástrico em Y-de-Roux (melhor efeito metabólico/DRGE, exige reposição de B12/ferro/cálcio/vitamina D) e Gastrectomia Vertical (Sleeve — piora DRGE).",
        ],
        alert: "Sibutramina é estritamente contraindicada em pacientes com doença cardiovascular estabelecida, AVC prévio ou hipertensão não controlada (estudo SCOUT).",
      },
    ],
    tables: [
      {
        title: "Estratificação de Risco Cardiovascular e Metas de LDL-c (SBC — Semana 4)",
        headers: ["Categoria de Risco", "Exemplos Clássicos", "Meta de LDL-c"],
        rows: [
          ["Muito Alto Risco", "DCV aterosclerótica manifesta (IAM, AVC, DAP, revascularização)", "< 50 mg/dL (e redução ≥ 50% do basal)"],
          ["Alto Risco", "DM com complicações/fatores de risco, DRC TFG < 60, LDL ≥ 190 mg/dL", "< 70 mg/dL (e redução ≥ 50% do basal)"],
          ["Risco Intermediário", "Escore de risco global intermediário (sem critérios acima)", "< 100 mg/dL"],
          ["Risco Baixo", "Sem fatores agravantes e escore global baixo", "< 130 mg/dL"],
        ],
      },
      {
        title: "Principais Fármacos para Obesidade — Mecanismo e Contraindicações",
        headers: ["Fármaco", "Mecanismo", "Perda Média", "Cuidados / Contraindicações"],
        rows: [
          ["Tirzepatida", "Agonista duplo GIP/GLP-1", "~18–22%", "Efeitos GI; contraindicado em história pessoal/familiar de CMT ou NEM-2"],
          ["Semaglutida 2,4 mg", "Agonista receptor GLP-1", "~15%", "Reduz MACE em DCV (SELECT); evitar se CMT/NEM-2 ou pancreatite aguda"],
          ["Liraglutida 3,0 mg", "Agonista receptor GLP-1", "~8%", "Aplicação diária SC; mesmos cuidados de classe"],
          ["Naltrexona + Bupropiona", "Antagonista opioide + IRND", "~5–8%", "Contraindicada em HAS não controlada, epilepsia/risco convulsivo e uso de opioides"],
          ["Orlistate", "Inibidor de lipases GI", "~5%", "Esteatorreia; reduzir absorção de vitaminas lipossolúveis (A, D, E, K)"],
        ],
      },
    ],
    clinicalPearls: [
      "Na obesidade com ICFEp ou DCV estabelecida, a semaglutida demonstrou melhora de desfechos cardiovasculares e de qualidade de vida (SBD/ABESO 2025).",
      "Após Bypass Gástrico em Y-de-Roux, a suplementação vitalícia de polivitamínico, vitamina B12, ferro, cálcio e vitamina D é obrigatória.",
    ],
  });

  // ==================== FLASHCARDS & QUIZ DE ENDOCRINOLOGIA ====================
  R.registerFlashcards("endocrinologia", 1, [
    {
      front: "Quais são os 2 novos valores de glicemia de 1 hora no TTGO 75g incorporados pelas Diretrizes da SBD (2024–2026)?",
      back: "• ≥ 155 mg/dL (até 208): Pré-Diabetes / disglicemia precoce\n• ≥ 209 mg/dL: Diagnóstico de Diabetes Mellitus.",
      tag: "Diagnóstico SBD",
      source: "Diretriz SBD 2024–2026",
    },
    {
      front: "A partir de qual idade a SBD recomenda o rastreamento universal de DM2 em adultos assintomáticos sem outros fatores de risco?",
      back: "A partir dos 35 anos de idade (antes era 45 anos). Abaixo de 35 anos, rastrear se sobrepeso/obesidade + ≥ 1 fator de risco ou FINDRISC alto.",
      tag: "Rastreamento SBD",
      source: "Diretriz SBD 2024–2026",
    },
  ]);

  R.registerFlashcards("endocrinologia", 2, [
    {
      front: "Como diferenciar Fenômeno do Alvorecer de Efeito Somogyi em paciente com DM1 e hiperglicemia matinal em jejum?",
      back: "Medindo a glicemia capilar por volta das 3h da madrugada:\n• Glicemia 3h normal/alta → Fenômeno do Alvorecer (pico de GH/cortisol).\n• Glicemia 3h baixa (< 70 mg/dL) → Efeito Somogyi (hiperglicemia rebote pós-hipoglicemia; reduzir insulina basal noturna).",
      tag: "Insulinoterapia",
      source: "Lúcio Vilar 8ª ed. / SBD",
    },
    {
      front: "Quais são os critérios de resolução da Cetoacidose Diabética (CAD) para transição da insulina EV para SC?",
      back: "Glicemia < 200 mg/dL + pelo menos 2 dos seguintes:\n• HCO₃⁻ ≥ 15–18 mEq/L\n• pH venoso > 7,30\n• Ânion Gap ≤ 12 mEq/L.\nAplicar insulina SC 1–2h ANTES de desligar a bomba EV.",
      tag: "CAD",
      source: "SBD / Williams 15ª ed.",
    },
  ]);

  R.registerFlashcards("endocrinologia", 3, [
    {
      front: "Na Tempestade Tireoidiana, por que o iodo (Lugol) só deve ser administrado após a tionamida (PTU/metimazol)?",
      back: "Para bloquear a organificação e síntese de novo hormônio antes de ofertar substrato (iodo), evitando o efeito Jod-Basedow (agravamento da tireotoxicose).",
      tag: "Crise Tireotóxica",
      source: "Lúcio Vilar 8ª ed. / SBEM",
    },
    {
      front: "Na classificação ACR TI-RADS de nódulos tireoidianos, quais características definem um TI-RADS 5 (alta suspeita) e a partir de qual tamanho indicar PAAF?",
      back: "Nódulo sólido, marcadamente hipoecoico, mais alto do que largo (taller-than-wide), margens irregulares/lobuladas e microcalcificações.\nIndicação de PAAF: ≥ 1,0 cm (TI-RADS 4: ≥ 1,5 cm; TI-RADS 3: ≥ 2,5 cm; TI-RADS 2 cístico/espongiforme: NÃO puncionar!).",
      tag: "TI-RADS / PAAF",
      source: "Roteiro Bloco 18 / ACR TI-RADS",
    },
    {
      front: "Diante de um nódulo tireoidiano de 2,2 cm em paciente com TSH suprimido (< 0,05 mUI/L), qual o próximo exame?",
      back: "Cintilografia de tireoide (para saber se o nódulo é hipercaptante/'quente'). Nódulos quentes são quase sempre benignos e NÃO precisam de PAAF.",
      tag: "Nódulo Tireoide",
      source: "SBEM / Lúcio Vilar 8ª ed.",
    },
  ]);

  R.registerFlashcards("endocrinologia", 4, [
    {
      front: "Qual o efeito cardiovascular comprovado da semaglutida 2,4 mg em pacientes com obesidade e DCV estabelecida SEM diabetes (Estudo SELECT)?",
      back: "Redução de 20% em eventos cardiovasculares maiores (MACE: morte CV, IAM não fatal ou AVC não fatal), recomendação incorporada pela SBD/ABESO 2025.",
      tag: "Obesidade",
      source: "Diretriz SBD/ABESO 2025",
    },
    {
      front: "Quais são as metas de LDL-c para Muito Alto Risco e Alto Risco pela SBC e qual a sequência medicamentosa quando a meta não é atingida?",
      back: "Muito Alto Risco: LDL < 50 mg/dL (e ↓ ≥ 50%). Alto Risco: LDL < 70 mg/dL.\nSequência: 1º Estatina de alta potência → 2º Associar Ezetimiba → 3º Inibidor de PCSK9 (ou Ácido Bempedoico). Se TG ≥ 500 mg/dL, associar Fenofibrato (nunca genfibrozila com estatina!).",
      tag: "Dislipidemias SBC",
      source: "Roteiro Bloco 18 / SBC",
    },
  ]);

  R.registerQuizQuestions("endocrinologia", 1, [
    {
      stem: "Homem de 58 anos com DM2 recém-diagnosticado, IMC 31 kg/m², IAM prévio há 2 anos e TFG 52 mL/min/1,73m² (RAC 180 mg/g), apresenta HbA1c inicial de 7,3%. Além de metformina e MEV, qual classe farmacológica deve ser associada imediatamente segundo a SBD?",
      options: [
        "Sulfonilureia (gliclazida MR) como monoterapia associada.",
        "Inibidor de SGLT2 (empagliflozina/dapagliflozina) e/ou agonista de GLP-1 com benefício CV/renal comprovado.",
        "Apenas observar por 6 meses com dieta antes de usar outra medicação.",
        "Pioglitazona em dose máxima.",
      ],
      answerIndex: 1,
      explanation: "Na presença de DCV estabelecida e/ou DRC, as diretrizes SBD 2025/2026 recomendam associar iSGLT2 e/ou agonista de GLP-1 com benefício cardiorrenal comprovado independentemente da HbA1c inicial.",
      source: "Diretriz SBD 2025–2026",
    },
  ]);

  R.registerQuizQuestions("endocrinologia", 2, [
    {
      stem: "Jovem com DM1 chega ao pronto-socorro em cetoacidose diabética: glicemia 440 mg/dL, pH 7,12, HCO₃⁻ 8 mEq/L, cetonúria 4+, Na⁺ 132 mEq/L e K⁺ 2,9 mEq/L. Após iniciar SF 0,9% 1.000 mL na 1ª hora, qual a conduta correta quanto à insulina?",
      options: [
        "Iniciar insulina regular EV 0,1 UI/kg/h imediatamente em paralelo.",
        "Aplicar insulina NPH 0,5 UI/kg SC.",
        "Adiar a insulina EV e iniciar reposição imediata de KCl até K⁺ ≥ 3,3 mEq/L.",
        "Administrar bicarbonato de sódio 8,4% 200 mL em bolus antes da insulina.",
      ],
      answerIndex: 2,
      explanation: "Com K⁺ < 3,3 mEq/L, a insulina promoveria entrada intracelular de potássio e precipitaria hipocalemia grave com risco de arritmia fatal. Deve-se repor KCl primeiro até K⁺ ≥ 3,3 mEq/L.",
      source: "SBD / Williams 15ª ed.",
    },
  ]);

  R.registerQuizQuestions("endocrinologia", 3, [
    {
      stem: "Mulher de 36 anos apresenta palpitações, tremor fino, perda ponderal de 4 kg e dor intensa na região cervical anterior irradiada para a orelha esquerda há 2 semanas após IVAS. Exame: tireoide muito dolorosa à palpação. Labs: TSH < 0,01, T4L 3,2 ng/dL, VHS 78 mm/h, captação de iodo (RAIU) de 24h = 2%. Qual o diagnóstico e tratamento?",
      options: [
        "Doença de Graves; iniciar metimazol 20 mg/dia.",
        "Tireoidite subaguda granulomatosa (De Quervain); tratar com AINE ou prednisona + betabloqueador.",
        "Adenoma tóxico; encaminhar para radioiodoterapia imediata.",
        "Tireoidite de Hashimoto em fase crônica; iniciar levotiroxina.",
      ],
      answerIndex: 1,
      explanation: "Dor cervical pós-viral + VHS muito elevado + tireotoxicose com captação (RAIU) suprimida (< 5%) fecham diagnóstico de Tireoidite Subaguda de De Quervain. Como não há hiperprodução hormonal, não se usa tionamida — trata-se com AINE/corticoide e betabloqueador.",
      source: "Lúcio Vilar 8ª ed. / SBEM",
    },
  ]);

  R.registerQuizQuestions("endocrinologia", 4, [
    {
      stem: "Qual dos critérios abaixo NÃO faz parte dos 5 critérios da Síndrome Metabólica (NCEP-ATP III / Harmonizado)?",
      options: [
        "Triglicerídeos ≥ 150 mg/dL ou em tratamento.",
        "HDL-colesterol < 40 mg/dL (homens) ou < 50 mg/dL (mulheres).",
        "LDL-colesterol ≥ 130 mg/dL.",
        "Pressão arterial ≥ 130/85 mmHg ou uso de anti-hipertensivo.",
      ],
      answerIndex: 2,
      explanation: "Os 5 critérios são: obesidade abdominal (circunferência), TG ≥ 150, HDL baixo (< 40 H / < 50 M), PA ≥ 130/85 e glicemia de jejum ≥ 100 mg/dL. LDL elevado não entra nos critérios diagnósticos de síndrome metabólica.",
      source: "Lúcio Vilar 8ª ed. / SBC",
    },
  ]);
})(window);
