/**
 * roteiro_objetivos_semanais.js — Módulo OCP de Objetivos Diários & Semanais (16 semanas-área)
 * Define:
 *  - dailyOutcomes (d1–d5 + sab): o que o estudante deve dominar ao final de cada dia.
 *  - weeklyOutcomes: o que se espera ter aprendido ao final de cada semana (meta >= 85%).
 *
 * Compatível estritamente com ES2017 (Safari iOS 12+ / macOS WebKit).
 */
(function (global) {
  "use strict";

  var R = global.StudyRoadmap;
  if (!R || typeof R.registerStudyGoals !== "function") return;

  var reg = function (areaId, weekNumber, dailyOutcomes, weeklyOutcomes) {
    R.registerStudyGoals(areaId, weekNumber, {
      dailyOutcomes: dailyOutcomes,
      weeklyOutcomes: weeklyOutcomes
    });
  };

  // ==================== CARDIOLOGIA ====================
  reg("cardiologia", 1, {
    d1: [
      "Executar os 7 passos técnicos da aferição da PA com escolha correta da largura do manguito (40% da circunferência).",
      "Explicar a fisiopatologia hemodinâmica da HAS (PA = DC × RVP) e identificar pseudo-hipertensão pela Manobra de Osler."
    ],
    d2: [
      "Classificar a PA segundo a DBHA SBC 2025, distinguindo Pré-hipertensão (120–139 / 80–89 mmHg) de HAS (≥ 140/90 mmHg) e critérios de MAPA/MRPA.",
      "Reconhecer lesões subclínicas de órgão-alvo (LOA): Sokolow-Lyon/Cornell e padrão strain no ECG, ICT > 0,50 e ITB < 0,90."
    ],
    d3: [
      "Prescrever medidas não farmacológicas quantificadas (dieta DASH, sódio < 2 g/dia, exercício) e estruturar seguimento em SOAPe.",
      "Diferenciar metas pressóricas e individualizar risco cardiovascular global na atenção primária."
    ],
    d4: [
      "Indicar terapia dupla inicial (iECA/BRA + BCC di-hidropiridínico ou tiazídico) visando meta < 130/80 mmHg na maioria dos pacientes.",
      "Justificar por que NUNCA associar iECA + BRA simultaneamente e quando evitar betabloqueador como 1ª linha isolada."
    ],
    d5: [
      "Definir HAS resistente verdadeira (≥ 3 classes incluindo tiazídico) e prescrever espironolactona como 4º fármaco.",
      "Rastrear causas secundárias (hiperaldosteronismo, estenose de artéria renal, SAHOS) a partir de pistas clínicas."
    ],
    sab: [
      "Integrar diagnóstico, MEV e farmacoterapia da HAS (DBHA SBC 2025) conectando bloqueio SRAA com a futura semana de Insuficiência Cardíaca.",
      "Atingir aproveitamento ≥ 85% nas questões diárias e flashcards da Semana 1 de Cardiologia."
    ]
  }, [
    "Diagnosticar e estagiar HAS corretamente (consultório + MAPA/MRPA) segundo a DBHA SBC 2025.",
    "Realizar aferição padronizada da PA à beira do leito evitando erros de manguito e reconhecendo Osler.",
    "Selecionar associações anti-hipertensivas de 1ª linha, respeitando contraindicações e metas pressóricas (< 130/80 mmHg).",
    "Conduzir HAS resistente com espironolactona, rastrear HAS secundária e sustentar ≥ 85% de acertos na semana."
  ]);

  reg("cardiologia", 2, {
    d1: [
      "Diferenciar Emergência Hipertensiva (com LAOA aguda), Urgência Hipertensiva (VO em 24–48h) e Pseudocrise.",
      "Justificar a contraindicação absoluta de nifedipino sublingual na urgência/pseudocrise."
    ],
    d2: [
      "Configurar infusão de nitroprussiato em BIC (equipo fotossensível, vigilância de cianeto) e alternativas EV (esmolol, nitroglicerina, furosemida).",
      "Aplicar metas pressóricas distintas para Encefalopatia Hipertensiva (−20–25% em 1–2h) vs AVCi com ou sem trombólise (< 185/110 vs tolerar até 220/120)."
    ],
    d3: [
      "Executar a sequência obrigatória na Dissecção Aguda de Aorta: 1º betabloqueador EV (FC < 60 bpm) → 2º nitroprussiato EV (PAS 100–120 mmHg).",
      "Tratar Edema Agudo de Pulmão hipertensivo com vasodilatador EV + furosemida EV + VNI."
    ],
    d4: [
      "Conduzir pré-eclâmpsia grave e eclâmpsia com hidralazina EV (ou nifedipino VO) + Sulfato de Magnésio sem drogas teratogênicas.",
      "Reconhecer sinais semiológicos de coarctação de aorta, feocromocitoma e estenose renal diante de crise grave."
    ],
    d5: [
      "Realizar exame físico dirigido de 4 pontos para detectar LAOA no pronto-socorro (fundo de olho, neurológico, pulmões/B3, pulsos/sopros).",
      "Selecionar via de administração e taxa segura de queda pressórica para cada cenário clínico."
    ],
    sab: [
      "Cruzar todas as emergências hipertensivas por órgão-alvo, droga EV de escolha e velocidade de redução da PA.",
      "Consolidar flashcards e questões da Semana 2 com desempenho ≥ 85%."
    ]
  }, [
    "Distinguir com precisão emergência hipertensiva, urgência hipertensiva e pseudocrise sem iatrogenias.",
    "Escolher o anti-hipertensivo endovenoso, via e meta temporal corretos para dissecção aórtica, EAP, AVC e encefalopatia.",
    "Dominar o manejo hipertensivo e neuroprotetor na pré-eclâmpsia/eclâmpsia e a propedêutica rápida de LAOA.",
    "Alcançar ≥ 85% de acertos na revisão semanal e simulados de crises hipertensivas."
  ]);

  reg("cardiologia", 3, {
    d1: [
      "Classificar dor torácica nos 5 grupos etiológicos e aplicar os escores HEART, TIMI e GRACE na decisão inicial.",
      "Diferenciar drogas que melhoram sobrevida (AAS, estatina alta potência, iECA/BRA) de drogas sintomáticas na angina estável."
    ],
    d2: [
      "Distinguir Angina Instável, IAMSSST e IAMCSST pela curva de troponina ultrassensível e diferenciar IAM tipo 1 vs tipo 2.",
      "Correlacionar as fases histológicas do IAM ao pico de complicações mecânicas entre os dias 3 e 7 (CIV, músculo papilar, ruptura livre)."
    ],
    d3: [
      "Localizar parede acometida e artéria culpada no ECG de 12 derivações e saber quando rodar V3R/V4R e V7–V9.",
      "Diagnosticar IAM de VD no supra inferior e respeitar a contraindicação absoluta de nitratos/diuréticos nesse cenário."
    ],
    d4: [
      "Decidir entre ICP primária (porta-balão ≤ 90/120 min) e fibrinólise (≤ 30 min) + transferência fármaco-invasiva.",
      "Prescrever DAPT imediata correta na ICP (ticagrelor/prasugrel) vs pós-fibrinólise (clopidogrel) e anticoagulação."
    ],
    d5: [
      "Manejar paciente com FA crônica + IAM/ICP (terapia tripla curta ≤ 1 mês seguida de DOAC + clopidogrel).",
      "Individualizar duração da DAPT utilizando escores PRECISE-DAPT / ARC-HBR e contraindicações a nitratos (iPDE-5)."
    ],
    sab: [
      "Interpretar traçados de ECG de paredes anterior, lateral, inferior, VD e dorsal (Hampton) integrando ao fluxo da SCA.",
      "Atingir ≥ 85% de acertos nas questões e flashcards de Doença Arterial Coronariana."
    ]
  }, [
    "Interpretar ECG com supradesnivelamento de ST, identificar parede/artéria culpada e diagnosticar IAM de VD e posterior.",
    "Diferenciar IAMSSST, AI e IAMCSST e conduzir reperfusão dentro das janelas porta-balão e porta-agulha.",
    "Prescrever DAPT, anticoagulação e terapia tripla na FA + SCA respeitando contraindicações.",
    "Demonstrar ≥ 85% de acertos nas questões de residência e simulados de SCA/DAC."
  ]);

  reg("cardiologia", 4, {
    d1: [
      "Aplicar os critérios de Framingham, estágios AHA/ACC (A–D) e classe NYHA (I–IV), diferenciando padrões de realce tardio na RMC.",
      "Identificar sinais semiológicos de congestão (B3, turgência jugular, DPN, linhas B de Kerley)."
    ],
    d2: [
      "Prescrever os 4 pilares da ICFEr (INRA ou iECA/BRA, betabloqueador específico, espironolactona e iSGLT2) citando seus estudos pivotais.",
      "Interpretar BNP/NT-proBNP no diagnóstico diferencial da dispneia em 4 grandes grupos."
    ],
    d3: [
      "Indicar terapias adicionais na ICFEr refratária: ivabradina (sinusal FC ≥ 70), hidralazina+nitrato, CDI e ressincronização (TRC).",
      "Conduzir transição segura de iECA para sacubitril-valsartana respeitando washout de 36 horas."
    ],
    d4: [
      "Manejar a ICFEp com iSGLT2 (Classe I), controle de congestão e integração com os anti-hipertensivos da Semana 1.",
      "Justificar a contraindicação de BCC não di-hidropiridínicos (verapamil/diltiazem) na ICFEr."
    ],
    d5: [
      "Classificar a IC aguda descompensada nos 4 perfis hemodinâmicos de Stevenson (A, B, C, L) à beira do leito.",
      "Definir conduta imediata para Perfil B (diurético + vasodilatador, manter BB) vs Perfil C (inotrópico EV, revisar BB)."
    ],
    sab: [
      "Unificar todo o bloco de Cardiologia: progressão HAS → Emergência → DAC/IAM → IC e manejo combinado farmacológico.",
      "Fechar o bloco com taxa de acertos ≥ 85% no relatório semanal."
    ]
  }, [
    "Diagnosticar insuficiência cardíaca (Framingham, BNP, eco) e estratificar ICFEr vs ICFEp.",
    "Instituir os 4 pilares prognósticos da ICFEr (SBC 2026) e suas terapias adjuvantes/dispositivos.",
    "Estabilizar IC descompensada segundo os perfis hemodinâmicos A, B, C e L de Stevenson.",
    "Integrar fármacos de HAS, DAC e IC alcançando ≥ 85% de rendimento semanal."
  ]);

  // ==================== PNEUMOLOGIA ====================
  reg("pneumologia", 1, {
    d1: [
      "Confirmar diagnóstico funcional de asma pela espirometria (critério ΔVEF₁ > 10% do previsto SBPT/ATS-ERS) e diferenciar causas de tosse crônica.",
      "Explicar inflamação brônquica Th2, hiperresponsividade e remodelamento das vias aéreas."
    ],
    d2: [
      "Distinguir fenótipos inflamatórios da asma (eosinofílica T2-alta vs T2-baixa/neutrofílica/paucigranulocítica) e asma ocupacional (latência vs RADS).",
      "Argumentar por que o tratamento não se limita ao controle ambiental domiciliar."
    ],
    d3: [
      "Aplicar o questionário de controle GINA/ACT e prescrever a Trilha 1 (CI + formoterol sob demanda / MART) desde a Etapa 1.",
      "Explicar os riscos de prescrever SABA isolado na asma adulta."
    ],
    d4: [
      "Executar o checklist pré-escalonamento na asma grave (adesão, técnica inalatória, comorbidades) antes de indicar biológicos.",
      "Associar cada imunobiológico ao seu alvo e fenótipo (anti-IgE, anti-IL5/5R, anti-IL4R, anti-TSLP)."
    ],
    d5: [
      "Conduzir a crise aguda de asma no PS: O₂ alvo 93–95%, SABA + ipratrópio repetidos, corticoide sistêmico na 1ªh e MgSO₄ EV.",
      "Reconhecer sinais de exaustão respiratória iminente (PaCO₂ normalizando ou subindo, silêncio auscultatório)."
    ],
    sab: [
      "Revisar as 5 etapas GINA/SBPT, fenótipos e fluxograma de crise asmática garantindo domínio prático do plano de ação.",
      "Superar 85% de acertos nos flashcards e questões de Asma."
    ]
  }, [
    "Diagnosticar asma clinicamente e pela espirometria atualizada (SBPT 2024/2025), descartando diagnósticos diferenciais de tosse crônica.",
    "Classificar controle e escalonar etapas pela Trilha 1 (CI + formoterol / MART), abolindo SABA em monoterapia.",
    "Selecionar biológicos na asma grave refratária após revisão de técnica e comorbidades.",
    "Manejar exacerbações asmáticas graves na emergência e manter ≥ 85% de acertos semanais."
  ]);

  reg("pneumologia", 2, {
    d1: [
      "Calcular carga tabágica em maços-ano e identificar exposições de risco (biomassa, ocupacional, deficiência de alfa-1-antitripsina).",
      "Diferenciar mecanismos fisiopatológicos de obstrução no enfisema (perda de retração elástica) vs bronquite crônica."
    ],
    d2: [
      "Confirmar DPOC pela espirometria (VEF₁/CVF pós-BD < 0,70), estagiar GOLD 1–4 e interpretar a alça fluxo-volume.",
      "Diferenciar Asma × DPOC × ACOS na clínica e no manejo com corticoide inalatório."
    ],
    d3: [
      "Classificar o paciente no sistema GOLD ABE (mMRC/CAT + histórico de exacerbações) e prescrever LABA, LAMA ou dupla broncodilatação.",
      "Indicar terapia tripla (LABA + LAMA + CI) quando eosinófilos ≥ 300 céls/µL (ou Grupo E refratário) evitando CI isolado."
    ],
    d4: [
      "Aplicar critérios de Anthonisen, titulação de O₂ alvo 88–92%, indicação de VNI e corticoide curto (5 dias) na exacerbação.",
      "Indicar oxigenoterapia domiciliar contínua (PaO₂ ≤ 55 mmHg ou ≤ 59 mmHg com cor pulmonale/policitemia) e cessação do tabagismo."
    ],
    d5: [
      "Demonstrar a técnica inalatória correta de MDI com espaçador (inspiração lenta) vs DPI (inspiração rápida vigorosa).",
      "Escolher o dispositivo adequado para idosos com artrite, baixo fluxo inspiratório ou crianças pequenas."
    ],
    sab: [
      "Integrar interpretação da espirometria, classificação GOLD ABE e técnica inalatória comparando Asma × DPOC.",
      "Concluir a Semana 2 com aproveitamento ≥ 85%."
    ]
  }, [
    "Interpretar espirometria obstrutiva, diferenciar Asma × DPOC × ACOS e classificar DPOC nos grupos GOLD 1–4 e ABE.",
    "Prescrever broncodilatadores, terapia tripla guiada por eosinófilos e intervenções de sobrevida (cessação tabágica e O₂ domiciliar).",
    "Manejar exacerbações com VNI, O₂ 88–92%, corticoide 5d e antibióticos (Anthonisen), além de orientar bombinhas na prática.",
    "Consolidar ≥ 85% de acertos nas questões de DPOC e espirometria."
  ]);

  reg("pneumologia", 3, {
    d1: [
      "Diferenciar PAC, PAH e PAV pelos marcos temporais (< 48h vs ≥ 48h/IOT) e distinguir síndromes típica, atípica e viral.",
      "Reconhecer os principais patógenos em cada cenário clínico (pneumococo, Mycoplasma, Legionella, Influenza, SARS-CoV-2)."
    ],
    d2: [
      "Identificar os 5 padrões radiológicos infecciosos, incluindo infiltrado peri-hilar da Pneumocistose no HIV.",
      "Aplicar os critérios de Berlim na SDRA e diferenciar derrame parapneumônico simples de empiema/derrame complicado."
    ],
    d3: [
      "Pontuar CURB-65 / CRB-65 / PSI e decidir internação considerando também hipoxemia (SatO₂ < 90–92%), derrame e contexto social.",
      "Justificar com segurança quando o paciente com pneumonia deve ser tratado em ambulatório."
    ],
    d4: [
      "Prescrever antibioticoterapia empírica ambulatorial diferenciando paciente hígido vs com comorbidades/uso prévio de ATB.",
      "Escolher esquema correto para pneumonia aspirativa sem cobertura anaeróbia redundante."
    ],
    d5: [
      "Prescrever esquema hospitalar empírico (enfermaria vs UTI) e cobertura adicional para MRSA/Pseudomonas quando indicada.",
      "Evitar quinolonas respiratórias diante de suspeita clínica/radiológica de tuberculose pulmonar."
    ],
    sab: [
      "Treinar decisões rápidas de gravidade (CURB-65), drenagem pleural (Light/pH < 7,20) e esquemas antimicrobianos SBPT.",
      "Manter acurácia ≥ 85% na semana de Pneumonias."
    ]
  }, [
    "Correlacionar apresentações clínicas e padrões radiológicos das pneumonias típicas, atípicas, virais e oportunistas.",
    "Decidir entre manejo ambulatorial, enfermaria ou UTI com CURB-65/CRB-65 e critérios clínicos complementares.",
    "Indicar antibioticoterapia empírica SBPT atualizada, drenagem de empiema e diagnóstico precoce de SDRA.",
    "Alcançar ≥ 85% de acertos nas questões e simulados de infecções respiratórias."
  ]);

  reg("pneumologia", 4, {
    d1: [
      "Descrever a fisiopatologia do granuloma caseoso (células de Langhans) e diferenciar complexo de Ghon, TB pós-primária e formas extrapulmonares (pleural/ADA).",
      "Conduzir diagnóstico diferencial e proteção de via aérea na hemoptise maciça (decúbito sobre o lado afetado)."
    ],
    d2: [
      "Diferenciar indicações de TRM-TB (diagnóstico + resistência à rifampicina) vs Baciloscopia (controle mensal de cura) e Cultura/TSA.",
      "Identificar situações que exigem obrigatoriamente cultura e teste de sensibilidade."
    ],
    d3: [
      "Prescrever o esquema básico 2 RHZE + 4 RH (e extensão para 12 meses na TB meníngea/osteoarticular) segundo o Ministério da Saúde.",
      "Ordenar o início de RHZE e TARV na coinfecção TB-HIV (TARV em ≤ 2 sem se CD4 < 50; atenção à TB meníngea)."
    ],
    d4: [
      "Identificar reações adversas características de R, H (neuropatia/B6), Z (hepatotoxicidade/gota) e E (neurite óptica).",
      "Manejar hepatotoxicidade medicamentosa (critérios 3× com sintomas / 5× sem sintomas) e ordem de reintrodução RE → H → Z."
    ],
    d5: [
      "Interpretar PPD (leitura da enduração; corte ≥ 5 mm no Brasil) vs IGRA após afastar doença ativa por Rx de tórax.",
      "Prescrever esquema de ILTB (3HP / isoniazida / rifampicina) e medidas de biossegurança (cirúrgica no paciente vs N95 no profissional)."
    ],
    sab: [
      "Integrar o ciclo completo de Pneumologia (Asma + DPOC + Pneumonias + Tuberculose) nos aspectos clínicos e de vigilância.",
      "Atingir rendimento ≥ 85% nos simulados e flashcards da Semana 4."
    ]
  }, [
    "Diagnosticar tuberculose pulmonar e extrapulmonar utilizando corretamente TRM-TB, baciloscopia, cultura e ADA.",
    "Conduzir esquema RHZE, manejo da hepatotoxicidade e integração terapêutica com HIV e TB resistente.",
    "Executar busca ativa de sintomáticos, rastreamento de contatos, diagnóstico/tratamento de ILTB e biossegurança.",
    "Finalizar o bloco de Pneumologia com ≥ 85% de aproveitamento semanal."
  ]);

  // ==================== ENDOCRINOLOGIA ====================
  reg("endocrinologia", 1, {
    d1: [
      "Explicar o octeto ominoso, resistência insulínica, perda do efeito incretínico e critérios de rastreamento de DM2 (≥ 35 anos ou fatores de risco).",
      "Diferenciar hiperinsulinemia inicial da exaustão progressiva das células β."
    ],
    d2: [
      "Memorizar os critérios diagnósticos SBD 2026 para DM e pré-diabetes, incluindo a atualização do TTGO-1h (≥ 209 mg/dL / ≥ 155 mg/dL).",
      "Interpretar quando 1 exame alterado basta vs quando exige confirmação."
    ],
    d3: [
      "Definir metas glicêmicas individualizadas (HbA1c < 7%, jejum 80–130, PP < 180) e prescrição estruturada de MEV.",
      "Conduzir consulta em SOAPe e aplicar SPIKES/NURSE na comunicação de doença crônica."
    ],
    d4: [
      "Individualizar a farmacoterapia do DM2 priorizando iSGLT2 na IC/DRC e AR GLP-1/tirzepatida na DCV/obesidade além da metformina.",
      "Respeitar ajustes/contraindicações pela TFGe (metformina metade < 45, suspender < 30; manejo perioperatório de iSGLT2)."
    ],
    d5: [
      "Realizar rastreamento anual de complicações crônicas desde o diagnóstico do DM2 (retina, RAC+TFGe, pé diabético) e imunizações.",
      "Diferenciar Estado Hiperglicêmico Hiperosmolar (EHH: glicemia > 600, Osm > 320, prioridade hídrica) da CAD."
    ],
    sab: [
      "Revisar o fluxograma terapêutico SBD 2026 e todas as contraindicações renais e cardiovasculares das classes antidiabéticas.",
      "Atingir ≥ 85% de acertos no bloco de DM2."
    ]
  }, [
    "Aplicar os critérios diagnósticos atualizados SBD 2026 (incluindo TTGO-1h) para DM2 e pré-diabetes.",
    "Prescrever tratamento não farmacológico e combinar antidiabéticos com foco em proteção cardiorrenal.",
    "Rastrear complicações micro/macrovasculares, conduzir pé diabético e diferenciar EHH de descompensações.",
    "Sustentar desempenho ≥ 85% nas questões e flashcards semanais."
  ]);

  reg("endocrinologia", 2, {
    d1: [
      "Identificar autoanticorpos do DM1 (anti-GAD, IA2, ZnT8, IAA) e diferenciar DM1 clássico, LADA e MODY.",
      "Reconhecer associação com outras doenças autoimunes (Hashimoto, doença celíaca)."
    ],
    d2: [
      "Prescrever insulinoterapia basal-bolus (40–50% basal / 50–60% bolus), calcular dose diária total e interpretar CGM / contagem de carboidratos.",
      "Distinguir Fenômeno do Alvorecer do Efeito Somogyi pela glicemia capilar das 03h."
    ],
    d3: [
      "Aplicar a tríade diagnóstica da Cetoacidose Diabética (inclusive CAD euglicêmica por iSGLT2).",
      "Tratar hipoglicemia leve pela Regra dos 15g e hipoglicemia grave nível 3 com glicose 50% EV ou glucagon."
    ],
    d4: [
      "Executar o protocolo hospitalar da CAD etapa por etapa: hidratação SF 0,9%, checar K⁺ (< 3,3 adiar insulina!), insulina EV e SG 5% < 200.",
      "Aplicar critérios laboratoriais de resolução da CAD e sobreposição segura com insulina SC basal."
    ],
    d5: [
      "Realizar exame físico completo do paciente diabético (lipodistrofia/lipohipertrofia, monofilamento 10g, diapasão 128 Hz, pulsos).",
      "Aplicar SPIKES + PEARLS na orientação familiar e organizar seguimento na APS (Caderno 36)."
    ],
    sab: [
      "Revisar tabela de reposição de potássio na CAD, ajuste de insulinas e flashcards SRS da semana.",
      "Atingir ≥ 85% de rendimento nas questões de DM1 e urgências glicêmicas."
    ]
  }, [
    "Diferenciar DM1, LADA e MODY e estruturar esquemas de insulinoterapia basal-bolus com correção de Somogyi/Alvorecer.",
    "Conduzir CAD e hipoglicemia grave em protocolo hospitalar com segurança absoluta no manejo do potássio.",
    "Executar exame físico dirigido (pé diabético e locais de aplicação) com comunicação empática.",
    "Obter ≥ 85% de acertos nos testes e flashcards da Semana 2."
  ]);

  reg("endocrinologia", 3, {
    d1: [
      "Explicar o eixo hipotálamo-hipófise-tireoide, ação nuclear do T3 e etiologias do hipotireoidismo (Hashimoto).",
      "Titular levotiroxina (inclusive incremento de 25–30% na gestação) e conduzir coma mixedematoso (hidrocortisona antes/junto de T4)."
    ],
    d2: [
      "Investigar Doença de Graves (TRAb) e escolher tioamida na gestação (PTU no 1º trimestre; Metimazol no 2º/3º).",
      "Executar sequência terapêutica da tempestade tireoidiana (BB → tioamida → corticoide → iodo apenas 1h depois)."
    ],
    d3: [
      "Usar a cintilografia/RAIU 24h para diferenciar hipertireoidismo verdadeiro (Graves/Plummer) de tireoidites destrutivas (De Quervain, silenciosa, amiodarona).",
      "Distinguir Tireoidite induzida por Amiodarona Tipo 1 vs Tipo 2."
    ],
    d4: [
      "Estadiar nódulos tireoidianos pelo ACR TI-RADS (taller-than-wide, microcalcificações), dosar TSH antes da PAAF e aplicar cortes de punção.",
      "Definir conduta para cada categoria citológica de Bethesda (I a VI)."
    ],
    d5: [
      "Executar as manobras de palpação tireoidiana de Quervain (posterior), Lahey (anterior) e Manobra de Pemberton.",
      "Comunicar risco cirúrgico/oncológico com protocolo SPIKES integrando dados de vigilância."
    ],
    sab: [
      "Consolidar fluxogramas de tireotoxicose (RAIU alta vs baixa), hipotireoidismo subclínico e manejo de nódulos.",
      "Alcançar ≥ 85% de acertos na Semana 3 de Endocrinologia."
    ]
  }, [
    "Diagnosticar e tratar hipotireoidismo (inclusive gestacional e coma mixedematoso) e tireoidites sem uso indevido de tionamidas.",
    "Manejar Doença de Graves e tempestade tireoidiana com domínio de drogas e sequência de bloqueio hormonal.",
    "Investigar nódulos tireoidianos integrando TSH, ACR TI-RADS, PAAF e Sistema Bethesda, além da palpação cervical.",
    "Superar 85% de acertos nos flashcards e questões de doenças tireoidianas."
  ]);

  reg("endocrinologia", 4, {
    d1: [
      "Descrever a regulação neuroendócrina do apetite no núcleo arqueado (NPY/AgRP vs POMC/CART), grelina, resistência à leptina e incretinas.",
      "Relacionar inflamação visceral (TNF-α, IL-6, queda de adiponectina) à resistência insulínica."
    ],
    d2: [
      "Diagnosticar Síndrome Metabólica pelos critérios NCEP-ATP III/IDF e reconhecer marcadores semiológicos (acantose, xantomas, xantelasmas).",
      "Diferenciar dislipidemias primárias de causas secundárias tratáveis (hipotireoidismo, DM, colestase, síndrome nefrótica)."
    ],
    d3: [
      "Definir metas de LDL-c por risco cardiovascular (< 50 / < 70 / < 100 / < 130) e escalonar estatina + ezetimiba + iPCSK9.",
      "Indicar fibrato especificamente para hipertrigliceridemia grave (≥ 500 mg/dL) prevenindo pancreatite."
    ],
    d4: [
      "Comparar eficácia e redução de eventos CV (SELECT) de tirzepatida, semaglutida 2,4 mg, liraglutida, orlistate e naltrexona+bupropiona.",
      "Memorizar as contraindicações absolutas de cada classe antiobesidade (CMT/NEM2 nos AR GLP-1, DCV na sibutramina, convulsão na bupropiona)."
    ],
    d5: [
      "Aplicar critérios de cirurgia bariátrica comparando Bypass em Y de Roux vs Sleeve (deficiências nutricionais e DRGE).",
      "Conduzir abordagem sem estigma na APS com escuta empática."
    ],
    sab: [
      "Unificar obesidade, dislipidemia, DM2 e tireoide em casos metabólicos integrados.",
      "Concluir o bloco de Endocrinologia com taxa ≥ 85% no relatório diagnóstico."
    ]
  }, [
    "Compreender fisiopatologia neuroendócrina da obesidade e diagnosticar Síndrome Metabólica na prática clínica.",
    "Estratificar risco CV, atingir metas de LDL-c e manejar hipertrigliceridemias secundárias e graves.",
    "Prescrever farmacoterapia antiobesidade baseada em evidências e indicar cirurgia bariátrica com segurança.",
    "Finalizar as 4 semanas de Endocrinologia atingindo ≥ 85% de acertos."
  ]);

  // ==================== NEFROLOGIA ====================
  reg("nefrologia", 1, {
    d1: [
      "Localizar transportadores ao longo do néfron (Guyton) e correlacionar Fanconi, Bartter, Gitelman e Liddle aos diuréticos que mimetizam.",
      "Explicar o feedback tubuloglomerular da mácula densa e efeitos hemodinâmicos de AINEs e iECA/BRA."
    ],
    d2: [
      "Classificar hiponatremia por osmolalidade efetiva (corrigir Na⁺ por glicemia) e volemia, diagnosticando SIADH.",
      "Respeitar o teto máximo de correção (≤ 8 mEq/L em 24h) para evitar síndrome da desmielinização osmótica."
    ],
    d3: [
      "Calcular déficit de água livre na hipernatremia e distinguir Diabetes Insipidus Central de Nefrogênico pelo teste com DDAVP.",
      "Conduzir correção gradual evitando edema cerebral iatrogênico."
    ],
    d4: [
      "Identificar alterações eletrocardiográficas da hiper e hipocalemia (T apiculada, QRS largo vs onda T achatada e onda U).",
      "Executar a sequência de emergência na hipercalemia (1º Gluconato de Ca²⁺ → 2º Insulina+Glicose/β2 → 3º Eliminação) e corrigir Mg²⁺ na hipocalemia."
    ],
    d5: [
      "Resolver gasometrias simples e mistas pelo método dos 5 passos (pH, primário, Winter, Ânion Gap corrigido pela albumina, ΔAG/ΔHCO₃⁻).",
      "Interpretar Gap Osmolar (> 10–15) e ânion gap urinário garantindo técnica correta de coleta gasométrica."
    ],
    sab: [
      "Resolver casos de distúrbios ácido-básicos mistos e emergências eletrolíticas (Na⁺ e K⁺) sem hesitação nos tetos de segurança.",
      "Alcançar ≥ 85% de rendimento na Semana 1 de Nefrologia."
    ]
  }, [
    "Integrar fisiologia tubular e equilíbrio ácido-base interpretando qualquer gasometria arterial em 5 passos.",
    "Diagnosticar e corrigir hipo/hipernatremia respeitando tetos de osmolaridade e prevenindo desmielinização.",
    "Manejar hipercalemia ameaçadora à vida na sequência correta e investigar hipocalemia associada a tubulopatias.",
    "Atingir ≥ 85% de acertos nos quizzes, flashcards e simulados da semana."
  ]);

  reg("nefrologia", 2, {
    d1: [
      "Diagnosticar e estadiar LRA nos critérios KDIGO 1–3 por creatinina e débito urinário.",
      "Explicar o atraso de 24–48h da creatinina sérica e reconhecer LRA não oligúrica por nefrotoxinas."
    ],
    d2: [
      "Diferenciar etiologias pré-renais (incluindo Síndrome Hepatorrenal com albumina+terlipressina e Cardiorrenal) de obstrução pós-renal.",
      "Solicitar USG à beira-leito na anúria e monitorar diurese pós-obstrutiva após sondagem."
    ],
    d3: [
      "Distinguir NTA (isquêmica/tóxica) de NIA medicamentosa (tríade clássica e piúria estéril/eosinofilúria).",
      "Reconhecer mecanismos de nefrotoxicidade por contraste, AINEs, aminoglicosídeos, anfotericina B, aciclovir e polimixina."
    ],
    d4: [
      "Calcular e interpretar NaU, FENa, OsmU e usar FEUreia (< 35%) quando o paciente estiver em uso de diuréticos.",
      "Reconhecer rabdomiólise no EAS (sangue positivo sem hemácias) e prevenir NTA com hidratação precoce."
    ],
    d5: [
      "Decidir indicação imediata de hemodiálise de urgência pelo critério AEIOU (Acidose, Eletrólitos, Intoxicação, Overload, Uremia).",
      "Suspender fármacos nefrotóxicos/acumuláveis e ajustar antibióticos na LRA."
    ],
    sab: [
      "Resolver fluxograma completo de investigação (USG → EAS → índices urinários) e decisão dialítica de urgência.",
      "Superar 85% de acertos na Semana 2 de Nefrologia."
    ]
  }, [
    "Diagnosticar e classificar LRA pelo KDIGO e distinguir pré-renal, intrínseca (NTA/NIA) e pós-renal.",
    "Aplicar FENa, FEUreia e análise do sedimento urinário para guiar reposição volêmica vs diálise.",
    "Prevenir LRA induzida por contraste/rabdomiólise/fármacos e reconhecer todas as indicações AEIOU de hemodiálise de urgência.",
    "Garantir ≥ 85% de aproveitamento nas questões de LRA."
  ]);

  reg("nefrologia", 3, {
    d1: [
      "Estadiar DRC na matriz KDIGO 2024 (G1–G5 × A1–A3), usar CKD-EPI 2021/cistatina C e reconhecer história natural da Doença Renal do Diabetes.",
      "Identificar limitações da creatinina isolada em extremos de massa muscular."
    ],
    d2: [
      "Instituir os pilares atuais de nefroproteção na DRC/DRD (iECA/BRA, iSGLT2 até TFGe ≥ 20, finerenona, semaglutida, meta pressórica e dieta 0,8 g/kg).",
      "Tolerar queda funcional esperada da TFGe ≤ 25–30% ao iniciar iECA/BRA/iSGLT2."
    ],
    d3: [
      "Corrigir anemia da DRC corrigindo estoques de ferro antes do AEE e mantendo Hb alvo 10–11,5 g/dL.",
      "Explicar a cascata do DMO-DRC (FGF-23 → queda de calcitriol → PTH ↑) e escolher quelantes de fósforo."
    ],
    d4: [
      "Indicar bicarbonato oral na acidose metabólica da DRC (< 18 mmol/L) e planejar FAV em G4/G5 proibindo punção de veia subclávia.",
      "Comparar modalidades de TRS (HD, diálise peritoneal, transplante) e significado de Kt/V."
    ],
    d5: [
      "Examinar fístula arteriovenosa (frêmito e sopro contínuo em maquinaria) e avaliar peso seco na vivência em hemodiálise.",
      "Reconhecer e tratar hipotensão intradialítica e síndrome do desequilíbrio dialítico."
    ],
    sab: [
      "Integrar nefroproteção KDIGO 2024, DMO/anemia e prática do serviço de hemodiálise.",
      "Conquistar desempenho ≥ 85% na Semana 3."
    ]
  }, [
    "Estadiar DRC pela classificação KDIGO 2024 e prescrever bloqueio cardiorrenal atualizado (SRAA + iSGLT2 + finerenona/GLP-1).",
    "Diagnosticar e manejar complicações metabólicas da DRC (anemia, DMO-DRC, acidose) sem ultrapassar alvos seguros.",
    "Avaliar FAV funcionante, preservar território vascular e conduzir complicações intradialíticas agudas.",
    "Alcançar ≥ 85% de acertos nos exercícios e flashcards semanais."
  ]);

  reg("nefrologia", 4, {
    d1: [
      "Diferenciar hematúria glomerular (acantócitos > 5% / cilindros hemáticos) de urológica e calcular proteinúria por RPC/RAC.",
      "Listar indicações e contraindicações absolutas da biópsia renal percutânea."
    ],
    d2: [
      "Diagnosticar Síndrome Nefrótica (> 3,5 g/24h, hipoalbuminemia, edema, dislipidemia) e reconhecer suas complicações: PBE por pneumococo e trombose de veia renal.",
      "Explicar hipotireoidismo e anemia refratária por perda urinária de proteínas carreadoras."
    ],
    d3: [
      "Comparar glomerulopatias primárias por faixa etária e marcador (DLM em crianças, GESF em adultos, Membranosa anti-PLA2R+ em idosos, GNMP).",
      "Identificar glomerulopatias secundárias clássicas (nefrite lúpica classe IV com 'alças em arame', amiloidose e DM)."
    ],
    d4: [
      "Distinguir GNPE (latência + C3 baixo até 8 sem + ASLO) de Nefropatia por IgA (sinfaringítica + complemento normal).",
      "Classificar GNRP em tipos I (linear/Goodpasture), II (granular/complexos) e III (pauci-imune ANCA+)."
    ],
    d5: [
      "Prescrever bloqueio antiproteinúrico (iECA/BRA + iSGLT2 + restrição sódica) e indicar profilaxia de TEV na membranosa (albumina < 2,0–2,5 g/dL).",
      "Indicar pulsoterapia imunossupressora (metilprednisolona + ciclofosfamida/micofenolato) diante de GNRP ou nefrite lúpica proliferativa."
    ],
    sab: [
      "Dominar quadro comparativo de complemento sérico (quais 4 consomem complemento), nefrótica vs nefrítica e indicações de biópsia.",
      "Fechar todo o ciclo de 4 especialidades mantendo média ≥ 85% nos simulados."
    ]
  }, [
    "Distinguir Síndrome Nefrótica de Síndrome Nefrítica e interpretar dismorfismo eritrocitário e consumo de complemento.",
    "Diferenciar glomerulopatias primárias (DLM, GESF, Membranosa, GNMP, IgA) e secundárias (LES, GNPE, ANCA, Goodpasture).",
    "Instituir tratamento antiproteinúrico, profilaxia trombótica/infecciosa e identificar urgências de pulsoterapia.",
    "Concluir o bloco de Nefrologia com ≥ 85% de acertos no relatório semanal."
  ]);
})(window);
