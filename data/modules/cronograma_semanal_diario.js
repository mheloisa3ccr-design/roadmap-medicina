/**
 * cronograma_semanal_diario.js — Extensão OCP do Plano Diário (Segunda a Domingo)
 * Especifica exatamente o que estudar de Segunda a Sexta (com 10 questões/área),
 * Sábado (revisão ativa) e Domingo (Simulado de 120 questões) para todas as 16 semanas.
 */
(function (global) {
  "use strict";
  const R = global.StudyRoadmap;
  if (!R) return;

  function buildPlan(areaId, weekNum, daysMonFri, satFocus, satExtra) {
    const plan = daysMonFri.map((d, i) => ({
      dayId: `d${i + 1}`,
      dayLabel: ["Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira"][i],
      focus: d.focus,
      actionType: "daily10",
      tasks: [
        ...d.tasks.map((txt, j) => ({ id: `${areaId}_w${weekNum}_d${i + 1}_t${j + 1}`, text: txt })),
        { id: `${areaId}_w${weekNum}_d${i + 1}_q10`, text: `Resolver 10 questões de revisão da área (${areaId.toUpperCase()})` },
      ],
    }));

    plan.push({
      dayId: "sab",
      dayLabel: "Sábado",
      focus: satFocus || "Revisão Consolidada da Semana",
      actionType: "flashcards",
      tasks: [
        { id: `${areaId}_w${weekNum}_sab_1`, text: "Revisar todos os Flashcards SRS da semana e zerar pendências" },
        { id: `${areaId}_w${weekNum}_sab_2`, text: satExtra || "Revisar Quadros-Resumo, Pérolas Clínicas e Caderno de Erros" },
      ],
    });

    plan.push({
      dayId: "dom",
      dayLabel: "Domingo",
      focus: "Simulado Semanal Completo — 120 Questões (2020+)",
      actionType: "simulado120",
      tasks: [
        { id: `${areaId}_w${weekNum}_dom_1`, text: "Realizar Simulado cronometrado com 120 questões de residência (2020+)" },
        { id: `${areaId}_w${weekNum}_dom_2`, text: "Revisar gabarito comentado e enviar erros para o Caderno de Erros" },
      ],
    });

    return plan;
  }

  // ==================== NEFROLOGIA ====================
  R.registerWeek({
    areaId: "nefrologia",
    weekNumber: 1,
    dailyPlan: buildPlan("nefrologia", 1, [
      { focus: "Fisiologia Renal (Guyton) & Tubulopatias Clássicas", tasks: ["Revisar transporte no TCP, Alça, TCD e Coletor + Fanconi, Bartter, Gitelman e Liddle (equivalência a diuréticos) e hiperaldo vs HAS renovascular"] },
      { focus: "Distúrbios do Sódio — Hiponatremia", tasks: ["Estudar osmolalidade efetiva, Na⁺ corrigido, SIADH e teto de correção (≤ 8–10 mEq/L/24h)"] },
      { focus: "Distúrbios do Sódio — Hipernatremia e Volemia", tasks: ["Estudar diabetes insipidus, cálculo de déficit de água livre e manejo seguro"] },
      { focus: "Distúrbios do Potássio (Hipo e Hipercalemia)", tasks: ["Dominar alterações no ECG e sequência de emergência (Gluconato de Ca²⁺ → Insulina+Glicose → Eliminação)"] },
      { focus: "Gasometria, Coleta Correta e Gap Osmolar", tasks: ["Aplicar método dos 5 passos (pH, distúrbio, Winter, Ânion Gap), gap osmolar e cuidados de coleta arterial/venosa"] },
    ], "Revisão Integrada: Eletólitos, Tubulopatias & Gasometrias", "Resolver 5 casos clínicos de gasometria mista + revisar tabela de acidoses metabólicas"),
  });

  R.registerWeek({
    areaId: "nefrologia",
    weekNumber: 2,
    dailyPlan: buildPlan("nefrologia", 2, [
      { focus: "Definição e Classificação KDIGO da LRA", tasks: ["Memorizar critérios KDIGO (Cr ≥ 0,3 em 48h, ≥ 1,5× basal, diurese < 0,5 mL/kg/h) e estágios 1–3"] },
      { focus: "Etiologias Pré-Renais (SHR/SCR) e Pós-Renais", tasks: ["Estudar Síndrome Hepatorrenal, Síndrome Cardiorrenal e semiologia do globo vesical / desobstrução rápida"] },
      { focus: "LRA Intrínseca (NTA, NIA e Nefrotoxicidade)", tasks: ["Revisar NTA/NIA e mecanismos de contraste iodado, aciclovir, anfotericina B, polimixina B, aminoglicosídeos e AINEs"] },
      { focus: "Investigação Laboratorial e Índices Urinários", tasks: ["Comparar NaU, FENa, FEUreia (em uso de diuréticos), osmolaridade urinária e EAS"] },
      { focus: "Tratamento Conservador e Diálise de Urgência", tasks: ["Fixar as indicações absolutas de hemodiálise de urgência (AEIOU) e ajuste de fármacos"] },
    ], "Revisão LRA + Casos de Urgência Dialítica", "Revisar quadro comparativo Pré-renal vs NTA e indicações AEIOU"),
  });

  R.registerWeek({
    areaId: "nefrologia",
    weekNumber: 3,
    dailyPlan: buildPlan("nefrologia", 3, [
      { focus: "DRC, Doença Renal do Diabetes e Limitações da Cr", tasks: ["Estudar limitações da creatinina, CKD-EPI 2021, história natural da DRD e matriz G1–G5 × A1–A3 (KDIGO 2024)"] },
      { focus: "Nefroproteção, Progressão e Terapia Nutricional", tasks: ["Dominar iECA/BRA, iSGLT2 (TFG ≥ 20), finerenona, AR GLP-1, metas de PA e dieta conservadora (~0,8 g/kg proteína)"] },
      { focus: "Anemia da DRC e Distúrbios Minerais/Ósseos (DMO)", tasks: ["Revisar metabolismo do ferro (TSAT/ferritina), AEE (alvo Hb 10–11,5), FGF-23 → P → calcitriol → PTH e quelantes"] },
      { focus: "Acidose Metabólica, Preparo para TRS e Acessos (FAV)", tasks: ["Revisar bicarbonato na DRC, modalidades (HD/DP/Tx), preparo da FAV em G4/G5 (não puncionar subclávia!) e Kt/V"] },
      { focus: "Vivência no Serviço de Hemodiálise e Intercorrências", tasks: ["Aplicar exame da FAV (frêmito/sopro), avaliar peso seco/ganho interdialítico, hipotensão e desequilíbrio dialítico"] },
    ], "Revisão KDIGO 2024, DRC & Centro de Hemodiálise", "Treinar cálculo de ClCr/estadiamento + consolidar anotações do Centro de Hemodiálise"),
  });

  R.registerWeek({
    areaId: "nefrologia",
    weekNumber: 4,
    dailyPlan: buildPlan("nefrologia", 4, [
      { focus: "Propedêutica Glomerular: EAS, Hematúria e Biópsia", tasks: ["Diferenciar hematúria dismórfica/acantócitos + cilindros hemáticos de urológica, RPC/RAC e indicações de biópsia"] },
      { focus: "Síndrome Nefrótica e Suas Complicações Sistêmicas", tasks: ["Estudar trombose de veia renal, PBE (pneumococo), hipovolemia relativa, dislipidemia, anemia e ↑ TSH"] },
      { focus: "Glomerulopatias Primárias vs Secundárias", tasks: ["Comparar Lesão Mínima, GESF, Membranosa (anti-PLA2R), GNMP vs DM, LES e Amiloidose"] },
      { focus: "Síndrome Nefrítica, GNPE, Nefropatia por IgA e GNRP", tasks: ["Diferenciar GNPE (latência + C3↓ ≤ 8 sem) de IgA (sinfaringítica + C3 normal) e padrões I/II/III da GNRP"] },
      { focus: "Tratamento Antiproteinúrico, TEV e Pulsoterapia", tasks: ["Revisar iECA/BRA, profilaxia de TEV na membranosa e pulsoterapia/imunossupressão (metilprednisolona/ciclofosfamida)"] },
    ], "Revisão Integrada: Glomerulopatias (Nefrótica × Nefrítica)", "Revisar quadro comparativo GNPE × IgA × DLM + complemento sérico + Flashcards SRS"),
  });

  // ==================== ENDOCRINOLOGIA ====================
  R.registerWeek({
    areaId: "endocrinologia",
    weekNumber: 1,
    dailyPlan: buildPlan("endocrinologia", 1, [
      { focus: "Fisiopatologia e Rastreamento do DM2 (SBD)", tasks: ["Estudar eixo pancreático-hepático-muscular, inflamação crônica e rastreamento ≥ 35 anos"] },
      { focus: "Critérios Diagnósticos e Epidemiologia (SBD 2026)", tasks: ["Memorizar GJ ≥ 126, HbA1c ≥ 6,5%, TTGO-2h ≥ 200, TTGO-1h ≥ 209 + estudos epidemiológicos (Vigitel/ELSA)"] },
      { focus: "Tratamento Não Farmacológico, SOAPe e Comunicação", tasks: ["Estudar metas (HbA1c < 7%, jejum 80–130, PP < 180), consulta SOAPe e protocolos SPIKES/NURSE"] },
      { focus: "Farmacoterapia Individualizada do DM2", tasks: ["Dominar metformina, iSGLT2 (IC/DRC 3B), AR GLP-1/tirzepatida, iDPP-4, SU, glitazonas e insulina basal"] },
      { focus: "Complicações, Exame dos Pés e Imunização", tasks: ["Revisar EHH, rastreio anual (microalbuminúria, ECG, retina), monofilamento 10g/diapasão e vacinas (influenza/pneumo)"] },
    ], "Revisão Fluxograma SBD 2026", "Revisar quadro diagnóstico SBD + contraindicações das classes antidiabéticas"),
  });

  R.registerWeek({
    areaId: "endocrinologia",
    weekNumber: 2,
    dailyPlan: buildPlan("endocrinologia", 2, [
      { focus: "Fisiopatologia, Autoanticorpos e DD (DM1 × LADA × MODY)", tasks: ["Estudar autoanticorpos (anti-GAD, IA2, ZnT8), diferenciação DM1 × LADA × MODY e Hashimoto/celíaca"] },
      { focus: "Insulinoterapia Basal-Bolus, BIC e CGM", tasks: ["Revisar insulinas (NPH/regular/análogos), contagem de carboidratos, BIC, CGM e Somogyi vs Alvorecer"] },
      { focus: "Cetoacidose Diabética (CAD) e Hipoglicemia", tasks: ["Estudar tríade CAD, regra dos 15g na hipoglicemia leve vs glucagon na grave"] },
      { focus: "Manejo Hospitalar da CAD e Estações Práticas", tasks: ["Memorizar K⁺ (< 3,3 adiar insulina!), SF 0,9%, Kussmaul/hálito cetônico e resolução da CAD"] },
      { focus: "Exame Físico Diabético, SPIKES + PEARLS e APS", tasks: ["Treinar pé diabético (monofilamento 10g, lipodistrofia), entrega diagnóstica familiar (SPIKES/PEARLS) e Caderno 36"] },
    ], "Revisão Emergência CAD + Exame Físico", "Revisar tabela de reposição de K⁺ na CAD + Flashcards SRS"),
  });

  R.registerWeek({
    areaId: "endocrinologia",
    weekNumber: 3,
    dailyPlan: buildPlan("endocrinologia", 3, [
      { focus: "Fisiologia HHT, Hipotireoidismo e Gestação", tasks: ["Estudar ação nuclear de T3, Hashimoto, titulação de levotiroxina (+25–30% na gestação) e coma mixedematoso"] },
      { focus: "Hipertireoidismo, Graves e PTU vs Metimazol", tasks: ["Estudar TRAb, PTU no 1º trimestre vs Metimazol 2º/3º trim., radioiodo e tempestade tireoidiana"] },
      { focus: "Tireoidites e Diagnósticos Diferenciais", tasks: ["Diferenciar RAIU alta (Graves/Plummer) vs RAIU baixa (De Quervain, silenciosa, amiodarona, factícia)"] },
      { focus: "Nódulos de Tireoide, ACR TI-RADS e PAAF", tasks: ["Interpretar US (TI-RADS 2 a 5, taller-than-wide, microcalcificações), indicações de PAAF e Bethesda I–VI"] },
      { focus: "Palpação da Tireoide e Comunicação (SPIKES / SUS)", tasks: ["Treinar De Quervain/Lahey, abordagem SPIKES (TI-RADS 5 / bócio compressivo) e indicadores DATASUS/IBGE"] },
    ], "Revisão Eixo Tireoidiano & Nódulos", "Revisar quadro comparativo das tireotoxicoses e indicações de PAAF"),
  });

  R.registerWeek({
    areaId: "endocrinologia",
    weekNumber: 4,
    dailyPlan: buildPlan("endocrinologia", 4, [
      { focus: "Morfofisiologia da Obesidade e Eixo Neuroendócrino", tasks: ["Estudar hipotálamo (NPY/POMC), grelina, resistência à leptina, GLP-1/PYY e inflamação do tecido adiposo"] },
      { focus: "Semiologia, Síndrome Metabólica e Dislipidemias", tasks: ["Identificar acantose/xantelasmas/xantomas, critérios NCEP-ATP III e dislipidemias primárias vs secundárias"] },
      { focus: "Estratificação Risco CV, Metas de LDL-c e Hipolipemiantes", tasks: ["Dominar metas LDL (< 50 / < 70 / < 100), estatinas, ezetimiba, iPCSK9, ácido bempedoico e fibratos"] },
      { focus: "Farmacoterapia Antiobesidade (SBD/ABESO 2025)", tasks: ["Comparar tirzepatida, semaglutida 2,4 mg (SELECT), liraglutida, orlistate, naltrexona+bupropiona e sibutramina"] },
      { focus: "Bariátrica, Comunicação Empática e APS (SISAB/VIGITEL)", tasks: ["Revisar critérios cirúrgicos (Bypass vs Sleeve), abordagem sem estigma (SPIKES) e vigilância na APS"] },
    ], "Revisão Obesidade, Dislipidemias & Síndrome Metabólica", "Revisar metas de LDL-c + tabela de fármacos antiobesidade + Flashcards SRS"),
  });

  // ==================== CARDIOLOGIA ====================
  R.registerWeek({
    areaId: "cardiologia",
    weekNumber: 1,
    dailyPlan: buildPlan("cardiologia", 1, [
      { focus: "Fisiopatologia, Aferição Correta da PA e Osler", tasks: ["Revisar DC × RVP, checklist de aferição com manguito adequado e Manobra de Osler (pseudo-hipertensão)"] },
      { focus: "Diagnóstico, DBHA SBC 2025 e LOA (ECG / Rx / ITB)", tasks: ["Memorizar Pré-HAS (120–139 / 80–89), Sokolow-Lyon, Cornell, padrão strain, Morris V1, ICT > 0,50 e ITB < 0,90"] },
      { focus: "Prevenção Cardiovascular, MEV e Consulta SOAPe", tasks: ["Estudar dieta DASH, restrição sódio (< 2 g/dia), exercício e estruturação SOAPe na APS"] },
      { focus: "Farmacoterapia de 1ª Linha e Combinações", tasks: ["Dominar iECA/BRA, BCC di-hidropiridínico e tiazídicos, além de meta geral < 130/80 mmHg (SBC 2025)"] },
      { focus: "HAS Resistente e Causas Secundárias", tasks: ["Estudar espironolactona como 4º fármaco e rastreamento de hiperaldosteronismo, estenose renal e SAHOS"] },
    ], "Revisão DBHA SBC 2025 & Técnica de PA", "Revisar tabela de classificação 2025 + preparar base medicamentosa para IC (Semana 4)"),
  });

  R.registerWeek({
    areaId: "cardiologia",
    weekNumber: 2,
    dailyPlan: buildPlan("cardiologia", 2, [
      { focus: "Diferenciação: Urgência vs Emergência vs Pseudocrise", tasks: ["Fixar conceito de LOA aguda, VO na urgência (captopril/clonidina — sem nifedipino SL!) e pseudocrise"] },
      { focus: "Bombas de Infusão EV e Emergências Cerebrovasculares", tasks: ["Dominar nitroprussiato em BIC (equipo fotossensível), esmolol/labetalol/furosemida e meta em AVC/encefalopatia"] },
      { focus: "Dissecção Aguda de Aorta e EAP Hipertensivo", tasks: ["Memorizar sequência obrigatória na dissecção: 1º Betabloqueador EV (esmolol) → 2º Nitroprussiato (FC < 60, PAS 100–120)"] },
      { focus: "Crises na Gestação e Semiologia da HAS Secundária", tasks: ["Revisar pré-eclâmpsia/eclâmpsia (hidralazina + MgSO₄) e achados de coarctação/estenose renal/Cushing/feocromocitoma"] },
      { focus: "Prática de Pronto-Socorro: Escolha de Vias e Doses", tasks: ["Treinar exame dirigido de LOA aguda (fundo de olho, pulsos assimétricos, ausculta) e cuidados com nitroprussiato"] },
    ], "Revisão Crises Hipertensivas", "Revisar tabela de escolha do fármaco EV por cenário + Flashcards SRS"),
  });

  R.registerWeek({
    areaId: "cardiologia",
    weekNumber: 3,
    dailyPlan: buildPlan("cardiologia", 3, [
      { focus: "DAC Crônica, DD da Dor Torácica (5 Grupos) e Escores", tasks: ["Estudar angina estável (SBC 2025), 5 grupos de dor torácica e escores HEART/TIMI/GRACE"] },
      { focus: "SCA, Fases Histológicas do IAM e Troponina", tasks: ["Diferenciar AI/IAMSSST/IAMCSST e fases histológicas (atenção ao pico de ruptura mecânica em 3–7 dias!)"] },
      { focus: "ECG na Prática: Topografia de Paredes e Artérias", tasks: ["Dominar correlação de derivações (anterior, lateral, inferior + V3R/V4R + V7–V9) usando atlas ECG"] },
      { focus: "Tratamento Agudo do IAMCSST (Reperfusão)", tasks: ["Memorizar DAPT imediata, anticoagulação e decisão ICP primária (≤ 90/120 min) vs fibrinólise (≤ 30 min)"] },
      { focus: "Duração de DAPT (PRECISE-DAPT / ARC-HBR) e FA + IAM", tasks: ["Revisar terapia tripla até 1 mês na FA + IAM/ICP e contraindicações de nitrato (VD / iPDE-5)"] },
    ], "Revisão Atlas de ECG & Fluxo SCA", "Praticar leitura de 5 traçados de ECG (Hampton) + revisar tabela de paredes coronarianas"),
  });

  R.registerWeek({
    areaId: "cardiologia",
    weekNumber: 4,
    dailyPlan: buildPlan("cardiologia", 4, [
      { focus: "Framingham, NYHA/AHA-ACC, Morfofisiologia e RMC", tasks: ["Estudar critérios de Framingham, estágios A–D, cardiomiopatias (dilatada/concêntrica/restritiva), LGE na RMC e Kerley B"] },
      { focus: "Os 4 Pilares da ICFEr e Trials Pivotais (SBC 2026)", tasks: ["Dominar PARADIGM-HF/CONSENSUS, COPERNICUS, RALES, DAPA-HF/EMPEROR e DD da Dispneia em 4 grupos"] },
      { focus: "Terapias Adicionais e Dispositivos na ICFEr", tasks: ["Revisar hidralazina+nitrato, ivabradina (FC ≥ 70 sinusal), CDI e TRC"] },
      { focus: "ICFEp e Integração com Hipertensão (Semana 1)", tasks: ["Estudar papel Classe I dos iSGLT2 na ICFEp e correlacionar fármacos comuns com HAS"] },
      { focus: "IC Descompensada — Perfis Hemodinâmicos (Stevenson)", tasks: ["Treinar conduta para Perfis A, B (quente/úmido), C (frio/úmido) e L à beira-leito"] },
    ], "Revisão Integrada Cardio (HAS + DAC + IC)", "Revisar quadro integrativo HAS × ICFEr + Flashcards SRS"),
  });

  // ==================== PNEUMOLOGIA ====================
  R.registerWeek({
    areaId: "pneumologia",
    weekNumber: 1,
    dailyPlan: buildPlan("pneumologia", 1, [
      { focus: "Fisiopatologia, Histopatologia e Diagnóstico Funcional", tasks: ["Estudar inflamação Th2, remodelamento brônquico, espirometria (ΔVEF₁ SBPT 2024) e DD de tosse crônica ≥ 8 sem"] },
      { focus: "Fenótipos de Asma e Asma Ocupacional", tasks: ["Compreender por que tratamento vai além de controle ambiental; diferenciar eosinofílica/neutrofílica/mista/paucigranulocítica"] },
      { focus: "Avaliação do Controle (ACT) e Trilha 1 (MART)", tasks: ["Memorizar escore ACT, critérios clínicos e uso de CI + formoterol desde Etapa 1 (sem SABA isolado!)"] },
      { focus: "Asma Grave e Imunobiológicos (SBPT / GINA 2025)", tasks: ["Revisar checklist pré-escalonamento e biológicos (anti-IgE, anti-IL5/R + depemokimabe, anti-IL4R, anti-TSLP)"] },
      { focus: "Manejo da Crise Aguda de Asma", tasks: ["Fixar protocolo de emergência: O₂ (93–95%), SABA + ipratrópio, corticoide sistêmico na 1ªh e MgSO₄ EV"] },
    ], "Revisão Fenótipos & Plano de Ação na Asma", "Revisar tabela de etapas GINA/SBPT + Flashcards SRS"),
  });

  R.registerWeek({
    areaId: "pneumologia",
    weekNumber: 2,
    dailyPlan: buildPlan("pneumologia", 2, [
      { focus: "Fisiopatologia, Tabagismo e Fatores de Risco", tasks: ["Estudar carga tabágica (maços-ano), biomassa, alfa-1-antitripsina e enfisema vs bronquite"] },
      { focus: "Espirometria e Diferenciação Asma × DPOC × ACOS", tasks: ["Interpretar VEF₁/CVF pós-BD < 0,70, alça fluxo-volume, GOLD 1–4 e sobreposição Asma-DPOC (ACOS)"] },
      { focus: "Classificação GOLD ABE (mMRC/CAT) e Terapia", tasks: ["Dominar mMRC/CAT, grupos A/B/E, dupla broncodilatação (LABA+LAMA) e CI se eosinófilos ≥ 300"] },
      { focus: "Exacerbação (Anthonisen) e O₂ Domiciliar", tasks: ["Revisar Anthonisen, O₂ alvo 88–92%, VNI, prednisona 5d e critérios de O₂ domiciliar (PaO₂ ≤ 55 ou ≤ 59 + sinais)"] },
      { focus: "Prática: Escolha e Técnica de Dispositivos Inalatórios", tasks: ["Treinar MDI (espaçador) vs DPI (rápida) em idoso com artrite, fraqueza inspiratória e criança < 6 anos"] },
    ], "Revisão Espirometria & Técnica Inalatória", "Praticar interpretação das curvas no Atlas + revisar tabela Asma vs DPOC"),
  });

  R.registerWeek({
    areaId: "pneumologia",
    weekNumber: 3,
    dailyPlan: buildPlan("pneumologia", 3, [
      { focus: "PAC, PAH, PAV e Etiologias (Típicas, Atípicas e Virais)", tasks: ["Diferenciar cenários de aquisição, bactérias clássicas e vírus (COVID-19, Influenza, Rinovírus, Adenovírus, VSR)"] },
      { focus: "5 Padrões Radiológicos, SDRA e Bronquiectasias", tasks: ["Reconhecer padrões no Rx (incluindo Pneumocistose), critérios de Berlim (SDRA), bronquiectasias e derrame pleural"] },
      { focus: "Escores (CURB-65, CRB-65, PSI) e Decisão de Internação", tasks: ["Treinar decisão ambulatorial vs enfermaria vs UTI (CURB-65, CRB-65 APS, PSI + SatO₂ + critérios sociais)"] },
      { focus: "Antibioticoterapia Empírica Ambulatorial (SBPT)", tasks: ["Diferenciar escolha em paciente hígido vs com comorbidades ou uso recente de ATB"] },
      { focus: "Antibioticoterapia Hospitalar e Cuidados com TB", tasks: ["Revisar esquemas de enfermaria/UTI e por que evitar quinolonas se suspeita de tuberculose"] },
    ], "Revisão CURB-65 & Esquemas Antimicrobianos", "Praticar pontuação na calculadora CURB-65 + Flashcards SRS"),
  });

  R.registerWeek({
    areaId: "pneumologia",
    weekNumber: 4,
    dailyPlan: buildPlan("pneumologia", 4, [
      { focus: "Fisiopatologia (Langhans), Formas e DD da Hemoptise", tasks: ["Estudar granuloma caseoso (Langhans), formas clínicas (Ghon, pós-primária, pleural/ADA) e DD da hemoptise"] },
      { focus: "Diagnóstico Molecular e Bacteriológico (MS)", tasks: ["Diferenciar TRM-TB (diagnóstico + resistência a R) vs Baciloscopia (controle mensal de cura!) e Cultura"] },
      { focus: "Esquema Básico (RHZE), TB-MDR e Coinfecção HIV", tasks: ["Fixar 2 RHZE + 4 RH (12m meníngea), manejo TB-MDR/XDR e integração TARV + testagem HIV"] },
      { focus: "Reações Adversas e Interações do RHZE", tasks: ["Memorizar toxicidade de R, H (B6), Z (mais hepatotóxica/gota) e E (neurite óptica) + conduta na hepatite"] },
      { focus: "Contatos, ILTB (PPD Mantoux × IGRA) e Biossegurança", tasks: ["Dominar técnica/leitura do PPD (enduração!) vs IGRA, esquema 3HP/Isoniazida e máscara N95/cirúrgica"] },
    ], "Revisão Integrada Pneumo (Asma + DPOC + PAC + TB)", "Revisar quadro de efeitos adversos do RHZE + Flashcards SRS"),
  });
})(window);
