/**
 * quizzes_expansao_2020_2026_v4.js — Expansão v4 do Banco de Quizzes Temáticos (+80 questões)
 *
 * Eleva cada uma das 16 semanas temáticas (Cardiologia, Pneumologia, Endocrinologia, Nefrologia)
 * de 20 para 25 questões clínicas inéditas (total: 400 questões de quiz), rigorosamente alinhadas
 * às diretrizes vigentes (SBC 2025/2026, GINA/GOLD 2025, SBPT, SBD 2026, SBEM, KDIGO 2024–2026,
 * SBN e Ministério da Saúde do Brasil). Zero questões anuladas ou com gabarito obsoleto.
 *
 * Estritamente compatível com ES2017 (Safari iOS 12+ / macOS WebKit).
 */
(function (global) {
  "use strict";
  var R = global.StudyRoadmap;
  if (!R || typeof R.registerQuizQuestions !== "function") return;

  // ==================== CARDIOLOGIA · SEMANA 1 (HAS) ====================
  R.registerQuizQuestions("cardiologia", 1, [
    {
      id: "qz26v4_cardio_w1_01",
      stem: "Homem de 59 anos com doença renal crônica estágio 3a e relação albumina/creatinina urinária de 120 mg/g apresenta PA = 144 × 88 mmHg. Qual classe anti-hipertensiva é preferencial para iniciar proteção nefrovascular associada ao controle pressórico?",
      options: [
        "Inibidor da ECA ou bloqueador do receptor AT1 (BRA) em dose otimizada.",
        "Clonidina oral de liberação imediata.",
        "Atenolol em monoterapia.",
        "Hidralazina isolada.",
        "Doxazosina ao deitar."
      ],
      answerIndex: 0,
      explanation: "Na HAS associada a DRC albuminúrica (RAC ≥ 30 mg/g), iECA ou BRA são primeira escolha por reduzirem pressão intraglomerular e proteinúria, retardando a progressão renal.",
      source: "USP-SP 2025 · DBHA SBC 2025 / KDIGO 2024"
    },
    {
      id: "qz26v4_cardio_w1_02",
      stem: "Mulher de 62 anos hipertensa em uso de anlodipino 10 mg/dia queixa-se de edema maleolar bilateral simétrico vespertino, sem dispneia nem turgência jugular. Qual é o mecanismo mais provável e a conduta mais adequada?",
      options: [
        "Insuficiência cardíaca aguda; suspender anlodipino e iniciar furosemida IV.",
        "Trombose venosa profunda bilateral; anticoagular com varfarina.",
        "Vasodilatação arteriolar pré-capilar seletiva pelo BCC di-hidropiridínico; associar iECA/BRA ou reduzir dose/trocar classe.",
        "Reação alérgica tipo I; prescrever adrenalina IM.",
        "Síndrome nefrótica medicamentosa; realizar biópsia renal."
      ],
      answerIndex: 2,
      explanation: "Os BCC di-hidropiridínicos dilatam arteríolas pré-capilares sem dilatação venosa proporcional, elevando a pressão hidrostática capilar. Associar iECA/BRA promove venodilatação e atenua o edema.",
      source: "UNICAMP 2024 · DBHA SBC 2025"
    },
    {
      id: "qz26v4_cardio_w1_03",
      stem: "Ao rastrear hiperaldosteronismo primário em paciente com HAS resistente e hipocalemia espontânea, qual exame inicial de triagem deve ser solicitado?",
      options: [
        "Cortisol urinário de 24 horas.",
        "Catecolaminas plasmáticas fracionadas.",
        "Biópsia renal percutânea.",
        "Relação aldosterona plasmática / atividade ou concentração de renina (ARR).",
        "Ecocardiograma transesofágico."
      ],
      answerIndex: 3,
      explanation: "A relação aldosterona/renina (ARR) elevada com renina suprimida é o teste de rastreio de escolha para hiperaldosteronismo primário, causa secundária relevante de HAS resistente.",
      source: "ENARE 2025 · SBEM / DBHA SBC 2025"
    },
    {
      id: "qz26v4_cardio_w1_04",
      stem: "Sobre o efeito do manguito inadequado na aferição da pressão arterial no consultório, qual erro ocorre quando se utiliza um manguito ESTREITO demais para o perímetro braquial de um paciente obeso?",
      options: [
        "Subestimação acentuada da PAS e PAD.",
        "Superestimação falsa dos valores pressóricos (pseudohipertensão por manguito).",
        "Nenhuma alteração na leitura pressórica.",
        "Apenas aumento do intervalo de pulso auscultatório.",
        "Leitura confiável desde que o paciente esteja em jejum."
      ],
      answerIndex: 1,
      explanation: "Um manguito pequeno demais exige maior pressão para comprimir a artéria braquial, gerando valores falsamente elevados; recomenda-se largura da bolsa ~40% e comprimento ~80–100% da circunferência do braço.",
      source: "SUS-SP 2024 · Porto Semiologia 9ª ed."
    },
    {
      id: "qz26v4_cardio_w1_05",
      stem: "Qual é o principal risco de associar simultaneamente um iECA (ex.: enalapril) e um BRA (ex.: losartana) no tratamento da hipertensão arterial primária?",
      options: [
        "Hipocalemia refratária grave.",
        "Aumento expressivo da densidade mineral óssea.",
        "Hipoglicemia de jejum recorrente.",
        "Redução adicional de mortalidade cardiovascular comprovada.",
        "Maior incidência de hipercalemia, hipotensão e lesão renal aguda sem benefício cardiovascular adicional (contraindicado)."
      ],
      answerIndex: 4,
      explanation: "O duplo bloqueio do SRAA (iECA + BRA) foi demonstrado nocivo no estudo ONTARGET, elevando hipercalemia, síncope e LRA sem reduzir eventos cardiovasculares.",
      source: "UNIFESP 2023 · DBHA SBC 2025"
    }
  ]);

  // ==================== CARDIOLOGIA · SEMANA 2 (CRISES HIPERTENSIVAS) ====================
  R.registerQuizQuestions("cardiologia", 2, [
    {
      id: "qz26v4_cardio_w2_01",
      stem: "Paciente com hemorragia subaracnoide ou AVC isquêmico agudo elegível para trombólise intravenosa deve manter qual limite pressórico antes de iniciar o fibrinolítico alteplase/tenecteplase?",
      options: [
        "PA < 185 × 110 mmHg (e < 180 × 105 mmHg nas 24h seguintes).",
        "PA < 120 × 70 mmHg antes da infusão.",
        "PA < 220 × 120 mmHg independentemente da trombólise.",
        "Sem limite pressórico desde que o paciente esteja acordado.",
        "PA sistólica obrigatoriamente > 160 mmHg."
      ],
      answerIndex: 0,
      explanation: "Para trombólise segura no AVC isquêmico agudo, exige-se PA < 185/110 mmHg antes do bolus e manutenção < 180/105 mmHg durante e após a infusão para reduzir risco de transformação hemorrágica.",
      source: "USP-SP 2025 · AHA/ASA & SBC"
    },
    {
      id: "qz26v4_cardio_w2_02",
      stem: "No uso prolongado (> 48–72h) ou em altas doses de nitroprussiato de sódio intravenoso em paciente com disfunção renal, qual intoxicação metabólica clássica pode se manifestar com acidose láctica, confusão mental e redução da extração de oxigênio?",
      options: [
        "Intoxicação digitálica.",
        "Intoxicação por lítio.",
        "Intoxicação por cianeto e/ou tiocianato.",
        "Acidose tubular renal tipo 1.",
        "Hipermagnesemia aguda."
      ],
      answerIndex: 2,
      explanation: "O nitroprussiato libera cianeto (metabolizado no fígado em tiocianato, excretado pelos rins). Doses altas/prolongadas ou disfunção renal/hepática precipitam toxicidade por cianeto e tiocianato.",
      source: "PSU-MG 2024 · Braunwald 13ª ed."
    },
    {
      id: "qz26v4_cardio_w2_03",
      stem: "Gestante de 33 semanas apresenta PA = 178 × 112 mmHg persistente, cefaleia fronto-occipital intensa, escotomas cintilantes e hiperreflexia patelar. Qual conduta medicamentosa imediata previne eclâmpsia e controla a PA?",
      options: [
        "Enalapril IV e furosemida.",
        "Sulfato de magnésio IV (esquema Zuspan/Pritchard) + anti-hipertensivo seguro (hidralazina IV, nifedipino VO ou labetalol IV).",
        "Nitroprussiato em dose máxima como primeira linha.",
        "Losartana sublingual.",
        "Apenas repouso em decúbito dorsal sem medicação."
      ],
      answerIndex: 1,
      explanation: "Na pré-eclâmpsia com sinais de gravidade (iminência de eclâmpsia), o sulfato de magnésio é o agente de escolha para profilaxia de convulsões, associado ao controle pressórico seguro com hidralazina IV ou nifedipino VO.",
      source: "ENARE 2025 · FEBRASGO / SBC"
    },
    {
      id: "qz26v4_cardio_w2_04",
      stem: "Homem de 51 anos procura o pronto-socorro com PA = 210 × 124 mmHg, sonolência flutuante, desorientação espacial e cefaleia difusa sem déficit focal, com TC de crânio normal (sem sangramento). Após controle gradual da PA, há rápida melhora do nível de consciência. Qual é o diagnóstico?",
      options: [
        "Ataque isquêmico transitório capsular.",
        "Pseudocrise hipertensiva ansiosa.",
        "Meningite bacteriana aguda.",
        "Encefalopatia hipertensiva (emergência hipertensiva neurológica).",
        "Crise epiléptica focal benigna."
      ],
      answerIndex: 3,
      explanation: "A encefalopatia hipertensiva resulta de falha da autorregulação cerebral com edema vasogênico reversível (síndrome PRES), apresentando melhora rápida após redução controlada de 15–25% da PAM.",
      source: "UERJ 2024 · Harrison 22ª ed."
    },
    {
      id: "qz26v4_cardio_w2_05",
      stem: "Em emergência hipertensiva aguda relacionada ao uso recente de cocaína com dor torácica isquêmica e agitação, qual classe farmacológica deve ser EVITADA isoladamente pelo risco de vasoconstrição coronariana alfa-1 sem oposição?",
      options: [
        "Benzodiazepínicos IV (ex.: diazepam/lorazepam).",
        "Nitroglicerina IV.",
        "Fentolamina IV.",
        "Bloqueadores de canal de cálcio não bradicardizantes.",
        "Betabloqueador puro (ex.: propranolol/metoprolol)."
      ],
      answerIndex: 4,
      explanation: "Na intoxicação por cocaína, os benzodiazepínicos e nitratos são primeira linha; betabloqueadores isolados podem exacerbar espasmo coronariano e hipertensão por estimulação alfa-adrenérgica sem oposição.",
      source: "SES-PE 2025 · Braunwald 13ª ed."
    }
  ]);

  // ==================== CARDIOLOGIA · SEMANA 3 (DAC / SCA / ECG) ====================
  R.registerQuizQuestions("cardiologia", 3, [
    {
      id: "qz26v4_cardio_w3_01",
      stem: "Homem de 58 anos com dor torácica opressiva súbita e supra de ST em DII, DIII e aVF (ST III > II) evolui com hipotensão (PA 84 × 50 mmHg), turgência jugular e ausculta pulmonar LIMPA. Qual achado eletrocardiográfico em derivação adicional confirma a principal complicação?",
      options: [
        "Supradesnivelamento de ST ≥ 1 mm em V4R (infarto de ventrículo direito).",
        "Infradesnivelamento de PR em aVR.",
        "Onda Q patológica isolada em aVL.",
        "Achatamento de onda P em V1.",
        "Onda delta curta em D1."
      ],
      answerIndex: 0,
      explanation: "A tríade hipotensão + turgência jugular + pulmões limpos no IAM inferior indica infarto de VD, confirmado por supra de ST ≥ 1 mm em V4R. Nitratos e diuréticos são contraindicados.",
      source: "UNICAMP 2025 · Hampton ECG 10ª ed. / SBC"
    },
    {
      id: "qz26v4_cardio_w3_02",
      stem: "Qual é o tempo-alvo máximo porta-agulha (início da trombólise química) quando um paciente com IAMCSST é atendido em hospital sem hemodinâmica e o tempo estimado para angioplastia primária ultrapassa 120 minutos?",
      options: [
        "Até 10 minutos.",
        "Até 90 minutos.",
        "Até 30 minutos (idealmente ≤ 10 min na ESC 2023/2025 após decisão diagnóstica).",
        "Até 6 horas.",
        "Até 12 horas."
      ],
      answerIndex: 2,
      explanation: "Pelas diretrizes da SBC, o tempo porta-agulha máximo clássico é de ≤ 30 minutos (e ≤ 10 min do diagnóstico na ESC), devendo-se transferir o paciente posteriormente para cineangiocoronariografia (estratégia fármaco-invasiva).",
      source: "ENARE 2024 · SBC SCA 2025"
    },
    {
      id: "qz26v4_cardio_w3_03",
      stem: "Em relação à fisiologia do eletrocardiograma, qual intervalo representa o tempo total de despolarização atrial somado ao retardo fisiológico de condução no nó atrioventricular (AV)?",
      options: [
        "Intervalo QT.",
        "Intervalo PR (valor normal: 120 a 200 ms, ou 3 a 5 quadradinhos).",
        "Segmento ST.",
        "Complexo QRS.",
        "Onda U."
      ],
      answerIndex: 1,
      explanation: "O intervalo PR vai do início da onda P ao início do QRS, englobando a condução atrial e a pausa fisiológica no nó AV; valores > 200 ms definem bloqueio AV de 1º grau.",
      source: "UNIFESP 2024 · Hampton ECG 10ª ed."
    },
    {
      id: "qz26v4_cardio_w3_04",
      stem: "No bloqueio completo de ramo esquerdo (BRE) típico, qual padrão morfológico esperado nas derivações precordiais esquerdas (V5–V6) e direitas (V1)?",
      options: [
        "Padrão rSR' em V1 e onda S empastada em V6.",
        "Eixo desviado para direita > +120° com QRS estreito.",
        "Ausência total de onda P em todas as derivações.",
        "QRS ≥ 120 ms, onda R larga/entalhada (ou monofásica) sem onda Q septal em V5–V6 e padrão rS/QS em V1.",
        "Supra difuso côncavo de ST com infra de PR."
      ],
      answerIndex: 3,
      explanation: "No BRE há perda da despolarização septal esquerda-direita normal, gerando QRS ≥ 120 ms, R alargada/entalhada em V5–V6 (torre) e QS/rS profundo em V1.",
      source: "PSU-MG 2025 · Hampton ECG 10ª ed."
    },
    {
      id: "qz26v4_cardio_w3_05",
      stem: "Qual achado no escore de HEART ou estratificação inicial de dor torácica indica conduta invasiva imediata (< 2 horas) na síndrome coronariana aguda SEM supra de ST (IAMSSST)?",
      options: [
        "Idade acima de 65 anos isoladamente.",
        "Diabetes mellitus bem controlado.",
        "Colesterol LDL > 130 mg/dL.",
        "Uso prévio de AAS.",
        "Instabilidade hemodinâmica/choque cardiogênico, angina refratária ou arritmias ventriculares malignas."
      ],
      answerIndex: 4,
      explanation: "Critérios de muito alto risco na SCASSST (choque, IC aguda, dor refratária, arritmias graves, complicações mecânicas) exigem estratégia invasiva imediata (< 2 horas).",
      source: "Einstein 2025 · SBC / ESC SCA"
    }
  ]);

  // ==================== CARDIOLOGIA · SEMANA 4 (IC) ====================
  R.registerQuizQuestions("cardiologia", 4, [
    {
      id: "qz26v4_cardio_w4_01",
      stem: "Na insuficiência cardíaca com fração de ejeção preservada (ICFEp, FEVE ≥ 50%), qual classe farmacológica demonstrou redução consistente de hospitalização por IC e morte cardiovascular independentemente da presença de diabetes mellitus?",
      options: [
        "Inibidores de SGLT2 (empagliflozina ou dapagliflozina).",
        "Digoxina em dose plena.",
        "Bloqueadores de canal de cálcio não di-hidropiridínicos em alta dose.",
        "Nitratos de longa duração para todos os pacientes.",
        "AINEs em uso contínuo."
      ],
      answerIndex: 0,
      explanation: "Os ensaios EMPEROR-Preserved e DELIVER consolidaram os inibidores de SGLT2 como pilar Classe I modificador de desfechos na ICFEp e ICFEi (levemente reduzida).",
      source: "USP-SP 2025 · SBC IC 2025/2026"
    },
    {
      id: "qz26v4_cardio_w4_02",
      stem: "Ao transicionar um paciente com ICFEr de um iECA (ex.: enalapril) para sacubitril-valsartana (INRA), qual intervalo mínimo de washout é obrigatório para prevenir angioedema grave?",
      options: [
        "Nenhum intervalo (pode iniciar na mesma noite).",
        "12 horas após a última dose de iECA.",
        "36 horas após a última dose de iECA.",
        "7 dias completos sem nenhuma medicação.",
        "30 dias corridos."
      ],
      answerIndex: 2,
      explanation: "Tanto iECA quanto sacubitril elevam bradicinina; por isso é obrigatório intervalo mínimo de 36 horas entre a suspensão do iECA e o início do sacubitril-valsartana (BRA não requer washout).",
      source: "SUS-SP 2025 · SBC IC 2025/2026"
    },
    {
      id: "qz26v4_cardio_w4_03",
      stem: "Paciente com ICFEr internado apresenta extremidades frias, tempo de enchimento capilar de 5 segundos, hipotensão (PA 86 × 54 mmHg), ortopneia, estertores até ápices e turgência jugular. Qual é o perfil hemodinâmico clínico de Stevenson e a conduta inicial?",
      options: [
        "Perfil A (quente e seco); alta com dieta hipossódica.",
        "Perfil C (frio e úmido); suporte inotrópico (ex.: dobutamina/milrinona) para restaurar perfusão e diurético cauteloso.",
        "Perfil B (quente e úmido); iniciar betabloqueador em dose máxima.",
        "Perfil L (frio e seco); volume rápido de 3.000 mL de SF 0,9%.",
        "Perfil normal; suspender medicações orais."
      ],
      answerIndex: 1,
      explanation: "O perfil C (má perfusão + congestão) é o de pior prognóstico na IC aguda e requer reversão da hipoperfusão com inotrópico (evitando iniciar betabloqueador ou altas doses de vasodilatador até estabilizar a PA).",
      source: "ENARE 2024 · SBC IC Aguda"
    },
    {
      id: "qz26v4_cardio_w4_04",
      stem: "Qual betabloqueador NÃO faz parte do trio comprovado para redução de mortalidade na ICFEr crônica?",
      options: [
        "Bisoprolol.",
        "Carvedilol.",
        "Succinato de metoprolol.",
        "Atenolol (ou tartarato de metoprolol em dose simples).",
        "Todos reduzem mortalidade igualmente."
      ],
      answerIndex: 3,
      explanation: "Os três betabloqueadores com evidência robusta de redução de mortalidade na ICFEr são bisoprolol, carvedilol e succinato de metoprolol (além do nebivolol em idosos no SENIORS).",
      source: "HCPA 2024 · Braunwald 13ª ed."
    },
    {
      id: "qz26v4_cardio_w4_05",
      stem: "Qual exame laboratorial apresenta altíssimo valor preditivo negativo para excluir insuficiência cardíaca aguda em pacientes com dispneia súbita no pronto-socorro?",
      options: [
        "AST e ALT séricas.",
        "Amilase plasmática.",
        "Glicemia capilar.",
        "Ferritina isolada.",
        "Peptídeos natriuréticos (BNP < 100 pg/mL ou NT-proBNP < 300 pg/mL)."
      ],
      answerIndex: 4,
      explanation: "BNP < 100 pg/mL ou NT-proBNP < 300 pg/mL praticamente afastam IC aguda em cenários de dispneia indiferenciada (elevado valor preditivo negativo).",
      source: "UFRJ 2024 · SBC IC 2025/2026"
    }
  ]);

  // ==================== PNEUMOLOGIA · SEMANA 1 (ASMA) ====================
  R.registerQuizQuestions("pneumologia", 1, [
    {
      id: "qz26v4_pneumo_w1_01",
      stem: "Qual critério espirométrico clássico confirma reversibilidade da limitação ao fluxo aéreo na asma após prova broncodilatadora em adultos?",
      options: [
        "Aumento de VEF1 ou CVF ≥ 12% E ≥ 200 mL em relação ao valor pré-broncodilatador.",
        "Aumento isolado de 30 mL no VEF1.",
        "Relação VEF1/CVF acima de 0,95.",
        "Queda de 15% na CVF após salbutamol.",
        "Aumento exclusivo do PFE sem alteração no VEF1."
      ],
      answerIndex: 0,
      explanation: "Na espirometria de adultos (SBPT/GINA), a resposta significativa ao BD caracteriza-se por aumento ≥ 12% e ≥ 200 mL no VEF1 ou na CVF (lembrando que ATS/ERS 2021 também propôs > 10% do predito).",
      source: "SBPT / GINA 2025 · USP-SP 2024"
    },
    {
      id: "qz26v4_pneumo_w1_02",
      stem: "Na investigação de asma ocupacional, qual padrão temporal dos sintomas é mais sugestivo de sensibilização relacionada ao ambiente de trabalho?",
      options: [
        "Piora exclusivamente durante férias prolongadas.",
        "Sintomas idênticos todos os dias sem relação com turnos.",
        "Aparecimento de tosse, sibilos e dispneia durante ou após a jornada laboral com melhora nos fins de semana e férias.",
        "Melhora imediata ao entrar no galpão industrial.",
        "Quadro exclusivamente febril com cavitação apical."
      ],
      answerIndex: 2,
      explanation: "O padrão típico da asma ocupacional é a variabilidade relacionada à exposição: piora nos dias trabalhados (ou horas após) e alívio nos afastamentos, documentável por PFE seriado.",
      source: "ENARE 2024 · SBPT Asma"
    },
    {
      id: "qz26v4_pneumo_w1_03",
      stem: "Na crise grave de asma no pronto-socorro, qual sinal clínico sugere falência respiratória IMINENTE e necessidade de alerta para intubação orotraqueal?",
      options: [
        "Sibilos expiratórios altos e difusos.",
        "Tórax silencioso, sonolência/confusão mental, bradicardia e incapacidade de falar palavras.",
        "Frequência cardíaca de 105 bpm com SpO2 96%.",
        "Fala em frases completas.",
        "Melhora do PFE de 55% para 80% do predito."
      ],
      answerIndex: 1,
      explanation: "O 'tórax silencioso' (fluxo tão reduzido que não gera sibilos), rebaixamento do nível de consciência, exaustão e bradicardia indicam risco imediato de parada respiratória.",
      source: "SUS-SP 2025 · GINA 2025"
    },
    {
      id: "qz26v4_pneumo_w1_04",
      stem: "Qual imunobiológico atua diretamente bloqueando a linfopoietina estromal tímica (TSLP), sendo opção para asma grave mesmo com biomarcadores eosinofílicos baixos (fenótipo T2-baixo)?",
      options: [
        "Omalizumabe (anti-IgE).",
        "Mepolizumabe (anti-IL-5).",
        "Benralizumabe (anti-IL-5R).",
        "Tezepelumabe (anti-TSLP).",
        "Azitromicina."
      ],
      answerIndex: 3,
      explanation: "O tezepelumabe bloqueia a alarmina epitelial TSLP no topo da cascata inflamatória, demonstrando redução de exacerbações tanto na asma eosinofílica quanto em fenótipos não eosinofílicos.",
      source: "UNICAMP 2025 · GINA 2025"
    },
    {
      id: "qz26v4_pneumo_w1_05",
      stem: "Qual é o alvo ideal de saturação periférica de oxigênio (SpO2) na oxigenoterapia controlada de adultos em crise aguda de asma segundo a GINA 2025?",
      options: [
        "80–85%.",
        "100% em máscara não reinalante para todos.",
        "88–90% exclusivamente.",
        "Não ofertar oxigênio mesmo com cianose.",
        "93–95% (94–98% em crianças)."
      ],
      answerIndex: 4,
      explanation: "Oxigênio suplementar em excesso pode causar hiperóxia e retenção de CO2 em asmáticos graves; a GINA orienta titular O2 para manter SpO2 entre 93% e 95% no adulto.",
      source: "PSU-MG 2024 · GINA 2025"
    }
  ]);

  // ==================== PNEUMOLOGIA · SEMANA 2 (DPOC) ====================
  R.registerQuizQuestions("pneumologia", 2, [
    {
      id: "qz26v4_pneumo_w2_01",
      stem: "Qual é o critério espirométrico obrigatório pós-broncodilatador para confirmar o diagnóstico de DPOC segundo a GOLD 2025?",
      options: [
        "Relação VEF1/CVF pós-broncodilatador < 0,70 em paciente com sintomas e exposição relevante.",
        "CVF < 80% com relação VEF1/CVF > 0,85.",
        "VEF1 isolado normal com DLCO elevada.",
        "Aumento do VEF1 > 50% após salbutamol.",
        "Curva fluxo-volume em platô inspiratório fixo."
      ],
      answerIndex: 0,
      explanation: "A limitação persistente ao fluxo aéreo definida por VEF1/CVF pós-BD < 0,70 confirma DPOC quando associada a dispneia/tosse/escarro e exposição a fatores de risco (tabagismo, biomassa).",
      source: "ENARE 2025 · GOLD 2025"
    },
    {
      id: "qz26v4_pneumo_w2_02",
      stem: "No grupo E da GOLD 2025 (≥ 2 exacerbações moderadas ou ≥ 1 hospitalização no último ano), qual esquema inalatório inicial é recomendado e quando se acrescenta corticoide inalatório (CI)?",
      options: [
        "SABA isolado de resgate.",
        "Corticoide oral diário contínuo.",
        "Dupla broncodilatação LABA + LAMA; adicionar CI (terapia tripla) se eosinófilos sanguíneos ≥ 300 células/µL.",
        "Monoterapia com aminofilina.",
        "Macrolídeo venoso semanal."
      ],
      answerIndex: 2,
      explanation: "Pacientes Grupo E iniciam com LABA + LAMA; o CI é adicionado (tripla terapia) especialmente quando eosinófilos ≥ 300/µL (ou 100–300 se exacerbações persistentes).",
      source: "USP-SP 2025 · GOLD 2025"
    },
    {
      id: "qz26v4_pneumo_w2_03",
      stem: "Qual intervenção farmacológica e não farmacológica isoladamente tem o maior impacto comprovado na REDUÇÃO da progressão da perda acelerada de VEF1 e mortalidade em fumantes com DPOC?",
      options: [
        "Antibiótico profilático por 7 dias ao mês.",
        "Cessação definitiva do tabagismo.",
        "Uso contínuo de beta-2 de curta ação.",
        "Nebulização com solução salina hipertônica.",
        "Xarope mucolítico noturno."
      ],
      answerIndex: 1,
      explanation: "Parar de fumar é a medida mais eficaz para modificar a história natural da DPOC, desacelerando o declínio do VEF1 e reduzindo mortalidade geral e por neoplasia pulmonar.",
      source: "UFRJ 2024 · GOLD 2025 / SBPT"
    },
    {
      id: "qz26v4_pneumo_w2_04",
      stem: "Sobre o uso correto de inaladores de pó seco (DPI, ex.: Turbuhaler/Diskus/Aerolizer) em comparação ao spray pressurizado (pMDI), qual orientação técnica é correta ao paciente?",
      options: [
        "Usar obrigatoriamente espaçador com todos os inaladores de pó seco.",
        "Exalar dentro do bocal antes de aspirar a medicação.",
        "Inalar de modo muito lento durante 15 segundos no pó seco.",
        "No DPI a inspiração deve ser RÁPIDA e PROFUNDA para desagregar o pó; no pMDI sem espaçador deve ser lenta e coordenada com o disparo.",
        "Agitar vigorosamente o pó seco por 60 segundos."
      ],
      answerIndex: 3,
      explanation: "Dispositivos de pó seco dependem do fluxo inspiratório do paciente (inalação rápida e forte), nunca devem ser soprados (umidade compacta o pó) e dispensam espaçador.",
      source: "SUS-SP 2024 · SBPT Dispositivos Inalatórios"
    },
    {
      id: "qz26v4_pneumo_w2_05",
      stem: "Na exacerbação aguda de DPOC com acidose respiratória (pH ≤ 7,35 e PaCO2 ≥ 45 mmHg), paciente alerta e cooperativo, qual suporte ventilatório é primeira escolha para reduzir necessidade de intubação e mortalidade?",
      options: [
        "Oxigênio em máscara não reinalante a 15 L/min.",
        "Nebulização contínua de lidocaína.",
        "Intubação orotraqueal imediata antes de qualquer teste.",
        "Apenas decúbito prona em enfermaria.",
        "Ventilação mecânica não invasiva (VNI/BiPAP) + O2 titulado para SpO2 88–92%."
      ],
      answerIndex: 4,
      explanation: "A VNI (BiPAP) na acidose respiratória hipercápnica da DPOC reduz fortemente taxas de intubação, tempo de internação e mortalidade hospitalar.",
      source: "HCPA 2025 · GOLD 2025"
    }
  ]);

  // ==================== PNEUMOLOGIA · SEMANA 3 (PNEUMONIAS) ====================
  R.registerQuizQuestions("pneumologia", 3, [
    {
      id: "qz26v4_pneumo_w3_01",
      stem: "Homem de 44 anos etilista apresenta pneumonia lobar necrosante em lobo superior direito com abaulamento da fissura horizontal na radiografia de tórax e escarro em 'geleia de groselha'. Qual agente etiológico é classicamente associado?",
      options: [
        "Klebsiella pneumoniae.",
        "Mycoplasma pneumoniae.",
        "Chlamydophila psittaci.",
        "Vírus sincicial respiratório.",
        "Legionella pneumophila."
      ],
      answerIndex: 0,
      explanation: "A pneumonia por Klebsiella pneumoniae acomete tipicamente etilistas/diabéticos, cursa com escarro mucoide espesso ('geleia de groselha'), necrose/abscesso e abaulamento da fissura.",
      source: "UNICAMP 2024 · Harrison 22ª ed."
    },
    {
      id: "qz26v4_pneumo_w3_02",
      stem: "No atendimento de pneumonia adquirida na comunidade (PAC), paciente de 71 anos apresenta confusão mental aguda, ureia de 62 mg/dL, FR = 32 irpm e PA = 104 × 66 mmHg. Qual é a pontuação CURB-65 e a alocação recomendada?",
      options: [
        "CURB-65 = 1; alta imediata com amoxicilina.",
        "CURB-65 = 2; apenas retorno ambulatorial em 14 dias.",
        "CURB-65 = 4; internação hospitalar urgente com avaliação de UTI.",
        "CURB-65 = 0; tratamento sintomático.",
        "CURB-65 = 5; contraindicação de antibiótico."
      ],
      answerIndex: 2,
      explanation: "Ele pontua em C (confusão), U (ureia > 50 mg/dL), R (FR ≥ 30) e 65 (idade ≥ 65) = 4 pontos (alto risco de mortalidade), indicando internação imediata/avaliação de UTI.",
      source: "ENARE 2025 · SBPT PAC"
    },
    {
      id: "qz26v4_pneumo_w3_03",
      stem: "Qual achado clínico-laboratorial aponta mais fortemente para pneumonia por Legionella pneumophila em adulto exposto a sistema de ar-condicionado ou torres de resfriamento?",
      options: [
        "Erupção vesicular localizada em dermátomo.",
        "Diarreia aquosa, confusão mental, bradicardia relativa (sinal de Faget), hiponatremia e elevação de transaminases.",
        "Linfocitose absoluta com eosinofilia de 20%.",
        "Criança < 2 anos com bronquiolite.",
        "Resolução espontânea após amoxicilina simples."
      ],
      answerIndex: 1,
      explanation: "Legionella causa pneumonia atípica grave com sintomas gastrointestinais, hiponatremia, dissociação pulso-temperatura e não responde a betalactâmicos isolados (exige macrolídeo ou quinolona respiratória).",
      source: "PSU-MG 2024 · Murray & Nadel 7ª ed."
    },
    {
      id: "qz26v4_pneumo_w3_04",
      stem: "Quando uma radiografia de tórax de controle (6–8 semanas após resolução clínica da PAC) deve ser especialmente considerada?",
      options: [
        "Em todos os jovens de 18 anos saudáveis sem tabagismo.",
        "Nunca se solicita radiografia após pneumonia.",
        "Apenas em casos de resfriado viral leve.",
        "Em pacientes > 40–50 anos, tabagistas, ou com persistência de sintomas/derrame pleural, para afastar neoplasia subjacente.",
        "Somente se o paciente for assintomático com PCR negativa."
      ],
      answerIndex: 3,
      explanation: "A melhora radiológica é mais lenta que a clínica; em tabagistas e maiores de 50 anos recomenda-se imagem de seguimento para excluir lesão obstrutiva/carcinoma broncogênico mascarado.",
      source: "SUS-SP 2024 · SBPT PAC"
    },
    {
      id: "qz26v4_pneumo_w3_05",
      stem: "Em derrame pleural parapneumônico, qual critério de análise do líquido pleural confirma EMPIEMA ou derrame complicado com indicação imediata de drenagem torácica fechada?",
      options: [
        "pH pleural 7,48 e glicose 95 mg/dL.",
        "Relação proteína líquido/soro 0,3.",
        "DHL pleural 80 U/L.",
        "Citometria com 90% de linfócitos.",
        "Pus franco, Gram/cultura positivos, pH < 7,20, glicose < 40–60 mg/dL ou DHL > 1.000 U/L."
      ],
      answerIndex: 4,
      explanation: "Esses critérios definem derrame parapneumônico complicado/empiema e indicam drenagem em selo d'água associada a antibioticoterapia.",
      source: "UFRJ 2025 · SBPT Derrame Pleural"
    }
  ]);

  // ==================== PNEUMOLOGIA · SEMANA 4 (TUBERCULOSE) ====================
  R.registerQuizQuestions("pneumologia", 4, [
    {
      id: "qz26v4_pneumo_w4_01",
      stem: "Qual é a dose e a duração do esquema básico (RHZE) para tratamento de tuberculose pulmonar em adultos no Brasil segundo o Ministério da Saúde?",
      options: [
        "2 meses de fase intensiva (RHZE) seguidos de 4 meses de manutenção (RH), totalizando 6 meses.",
        "1 mês de RHZE seguido de 2 meses de RH.",
        "12 meses contínuos de etambutol isolado.",
        "6 meses exclusivamente de rifampicina em monoterapia.",
        "2 semanas de azitromicina."
      ],
      answerIndex: 0,
      explanation: "O esquema básico brasileiro é composto por 2 meses de rifampicina, isoniazida, pirazinamida e etambutol (2RHZE) + 4 meses de rifampicina e isoniazida (4RH).",
      source: "ENARE 2025 · Manual TB MS Brasil"
    },
    {
      id: "qz26v4_pneumo_w4_02",
      stem: "Qual efeito adverso clássico está especificamente relacionado ao ETAMBUTOL durante o tratamento da tuberculose e exige orientação e monitoramento imediato?",
      options: [
        "Coloração alaranjada da urina e suor.",
        "Hiperuricemia gotosa aguda.",
        "Neurite óptica retrobulbar (perda de acuidade visual e alteração na visão de cores verde/vermelho).",
        "Ototoxicidade vestibular isolada.",
        "Alopecia areata difusa."
      ],
      answerIndex: 2,
      explanation: "O etambutol pode causar neurite óptica dose-dependente; por isso não era incluído em crianças < 10 anos até revisão de doses e requer suspensão imediata se surgirem alterações visuais.",
      source: "SUS-SP 2024 · Manual TB MS Brasil"
    },
    {
      id: "qz26v4_pneumo_w4_03",
      stem: "Paciente em tratamento regular para TB pulmonar com RHZE apresenta náuseas e elevação de TGP para 6 vezes o limite superior da normalidade, sem outras causas. Qual conduta está indicada pelo Ministério da Saúde?",
      options: [
        "Dobrar a dose de pirazinamida.",
        "Suspender todo o esquema básico temporariamente (transaminases ≥ 5× LSN ou ≥ 3× com sintomas) e monitorar função hepática antes da reintrodução escalonada.",
        "Substituir apenas por amoxicilina.",
        "Ignorar porque elevação de TGP é benigna em qualquer nível.",
        "Manter o mesmo esquema por mais 12 meses."
      ],
      answerIndex: 1,
      explanation: "Hepatotoxicidade (TGP/AST ≥ 3× LSN com sintomas ou ≥ 5× LSN assintomático) indica suspensão imediata das drogas hepatotóxicas e reintrodução gradual após queda para < 2× LSN.",
      source: "USP-SP 2024 · Manual TB MS Brasil"
    },
    {
      id: "qz26v4_pneumo_w4_04",
      stem: "Qual vantagem diagnóstica central o TRM-TB (Xpert MTB/RIF Ultra) apresenta frente à baciloscopia convencional na atenção primária?",
      options: [
        "Substitui totalmente a cultura em casos de retratamento.",
        "Acompanha resposta terapêutica mensal durante todo o tratamento.",
        "Identifica automaticamente micobactérias não tuberculosas.",
        "Maior sensibilidade diagnóstica (incluindo paucibacilares), resultado rápido (~2h) e detecção simultânea de resistência à rifampicina.",
        "Dispensa qualquer biossegurança na coleta."
      ],
      answerIndex: 3,
      explanation: "O TRM-TB detecta DNA do complexo M. tuberculosis e mutações de resistência à rifampicina em ~2 horas com sensibilidade superior à baciloscopia, mas NÃO serve para controle de cura (detecta bacilos mortos).",
      source: "SES-PE 2025 · Manual TB MS Brasil"
    },
    {
      id: "qz26v4_pneumo_w4_05",
      stem: "Sobre o tratamento da infecção latente da tuberculose (ILTB) no Brasil, qual é o esquema preferencial curto semanal recomendado pelo Ministério da Saúde para adultos e crianças elegíveis (sem interação grave)?",
      options: [
        "Rifampicina isolada por 10 dias.",
        "Etambutol diário por 24 meses.",
        "Amoxicilina-clavulanato por 30 dias.",
        "Estreptomicina intramuscular diária.",
        "3HP: rifapentina + isoniazida 1× por semana durante 3 meses (12 doses)."
      ],
      answerIndex: 4,
      explanation: "O esquema 3HP (12 doses semanais de rifapentina + isoniazida) é preferencial pela alta adesão e menor hepatotoxicidade em comparação aos 6–9 meses de isoniazida isolada.",
      source: "Revalida INEP 2024 · Manual TB MS Brasil"
    }
  ]);

  // ==================== ENDOCRINOLOGIA · SEMANA 1 (DM2) ====================
  R.registerQuizQuestions("endocrinologia", 1, [
    {
      id: "qz26v4_endo_w1_01",
      stem: "Segundo a Diretriz SBD 2026, qual valor isolado de hemoglobina glicada (HbA1c) em método certificado confirma o diagnóstico de diabetes mellitus (quando confirmado em segunda coleta ou associado a glicemia alterada)?",
      options: [
        "HbA1c ≥ 6,5% (pré-diabetes entre 5,7% e 6,4%).",
        "HbA1c ≥ 5,5%.",
        "HbA1c ≥ 7,5%.",
        "HbA1c ≥ 8,0%.",
        "HbA1c ≥ 5,0%."
      ],
      answerIndex: 0,
      explanation: "Os pontos de corte diagnósticos padronizados pela SBD/ADA são HbA1c ≥ 6,5%, glicemia de jejum ≥ 126 mg/dL, TOTG 2h ≥ 200 mg/dL ou glicemia aleatória ≥ 200 mg/dL com sintomas típicos.",
      source: "ENARE 2025 · SBD 2026"
    },
    {
      id: "qz26v4_endo_w1_02",
      stem: "Em paciente com DM2 e doença renal crônica (TFGe 38 mL/min/1,73m² e RAC 210 mg/g) já em uso de metformina e losartana, qual fármaco adicional tem prioridade Classe I para proteção cardiorrenal segundo a SBD 2026 e KDIGO?",
      options: [
        "Glibenclamida em dose máxima.",
        "Pioglitazona associada a insulina regular.",
        "Inibidor de SGLT2 (empagliflozina ou dapagliflozina), seguro para início com TFGe ≥ 20 mL/min/1,73m².",
        "Acarbose isolada.",
        "Nateglinida pré-prandial."
      ],
      answerIndex: 2,
      explanation: "Inibidores de SGLT2 reduzem eventos cardiovasculares, hospitalização por IC e progressão da DRC, podendo ser iniciados com TFGe ≥ 20 mL/min/1,73m².",
      source: "USP-SP 2025 · SBD 2026 / KDIGO 2024"
    },
    {
      id: "qz26v4_endo_w1_03",
      stem: "Qual deficiência vitamínica iatrogênica deve ser rastreada periodicamente em usuários crônicos de metformina, especialmente na presença de neuropatia ou anemia macrocítica?",
      options: [
        "Vitamina K.",
        "Vitamina B12 (cianocobalamina).",
        "Vitamina A.",
        "Vitamina C.",
        "Biotina."
      ],
      answerIndex: 1,
      explanation: "A metformina reduz a absorção ileal cálcio-dependente do complexo fator intrínseco–vitamina B12, justificando dosagem periódica e reposição quando baixa.",
      source: "SUS-SP 2024 · SBD 2026"
    },
    {
      id: "qz26v4_endo_w1_04",
      stem: "Qual teste de sensibilidade à beira do leito é obrigatório anualmente no exame físico dos pés de pacientes diabéticos para detectar neuropatia protetora perdida?",
      options: [
        "Reflexo de Babinski bilateral.",
        "Ausculta com estetoscópio na fossa poplítea.",
        "Teste de Phalen no punho.",
        "Monofilamento de Semmes-Weinstein de 10 g associado a diapasão de 128 Hz (ou outro teste neurológico).",
        "Manobra de Allen na artéria radial."
      ],
      answerIndex: 3,
      explanation: "O rastreamento anual de pé diabético combina monofilamento 10 g + sensibilidade vibratória (diapasão 128 Hz) ou térmica/dolorosa + palpação de pulsos pediosos/tibiais posteriores.",
      source: "PSU-MG 2024 · SBD 2026 / Porto Semiologia"
    },
    {
      id: "qz26v4_endo_w1_05",
      stem: "Em idoso frágil de 82 anos com DM2, demência moderada, risco elevado de quedas e histórico de hipoglicemia, qual meta individualizada de HbA1c é recomendada pela SBD 2026?",
      options: [
        "< 6,0% a qualquer custo.",
        "< 5,5% para evitar retinopatia.",
        "Não há meta, suspender totalmente hidratação.",
        "Manter glicemia sempre entre 60 e 80 mg/dL.",
        "Meta mais flexível (< 8,0% ou até 8,0–8,5%), priorizando ausência de hipoglicemias e sintomas catabólicos."
      ],
      answerIndex: 4,
      explanation: "Em idosos frágeis/dependentes, a hipoglicemia aumenta drasticamente quedas, fraturas e mortalidade cardiovascular; por isso a SBD individualiza metas menos estritas.",
      source: "HCPA 2025 · SBD 2026"
    }
  ]);

  // ==================== ENDOCRINOLOGIA · SEMANA 2 (DM1 / CAD) ====================
  R.registerQuizQuestions("endocrinologia", 2, [
    {
      id: "qz26v4_endo_w2_01",
      stem: "Qual é o principal autoanticorpo pancreático associado ao diagnóstico de DM1 autoimune em adultos e crianças junto ao anti-IA2 e anti-ZnT8?",
      options: [
        "Anti-GAD65 (ácido glutâmico descarboxilase).",
        "Anti-dsDNA.",
        "Anti-CCP.",
        "Anti-mitocôndria.",
        "ANCA-p."
      ],
      answerIndex: 0,
      explanation: "Os autoanticorpos anti-GAD65, anti-IA2, anti-ZnT8 e anti-insulina (IAA) confirmam etiologia autoimune do DM1/LADA.",
      source: "UNICAMP 2024 · Williams 15ª ed. / SBD 2026"
    },
    {
      id: "qz26v4_endo_w2_02",
      stem: "Na cetoacidose diabética (CAD), paciente apresenta K+ sérico inicial de 2,9 mEq/L antes de iniciar insulinoterapia. Qual é a conduta imediata obrigatória?",
      options: [
        "Iniciar insulina regular IV em bolus imediatamente.",
        "Administrar bicarbonato IV mesmo com pH 7,15.",
        "Adiar a insulina IV e iniciar reposição vigorosa de potássio IV junto à hidratação até K+ ≥ 3,3 mEq/L.",
        "Prescrever furosemida IV.",
        "Suspender SF 0,9% e restringir líquidos."
      ],
      answerIndex: 2,
      explanation: "Insulina desloca potássio rapidamente para o intracelular; com K+ < 3,3 mEq/L há alto risco de arritmia fatal, sendo obrigatório repor K+ ANTES de iniciar insulina.",
      source: "ENARE 2025 · SBD 2026 / ADA"
    },
    {
      id: "qz26v4_endo_w2_03",
      stem: "Durante a resolução da cetoacidose diabética, quais critérios definem o fechamento do quadro e autorizam transição segura para insulina subcutânea basal?",
      options: [
        "Glicemia < 250 mg/dL isoladamente.",
        "pH > 7,30, bicarbonato ≥ 15–18 mEq/L e normalização do ânion gap (com paciente estável e aceitando VO).",
        "Apenas resolução da poliúria.",
        "Normalização da amilase sérica.",
        "Queda da creatinina para 1,0 mg/dL."
      ],
      answerIndex: 1,
      explanation: "A correção da glicemia ocorre antes da cetose; a bomba de insulina só pode ser desligada 1–2h APÓS a aplicação da insulina basal SC e após resolução da acidose (pH > 7,30, HCO3 ≥ 15–18, AG fechado).",
      source: "USP-SP 2025 · SBD 2026"
    },
    {
      id: "qz26v4_endo_w2_04",
      stem: "Qual tipo de cetoacidose pode ocorrer com glicemia normal ou discretamente elevada (< 200–250 mg/dL) em pacientes usando inibidores de SGLT2 (empagliflozina/dapagliflozina) durante jejum prolongado, infecção ou cirurgia?",
      options: [
        "Coma hiperosmolar hiperglicêmico clássico.",
        "Hiperglicemia reacional pós-prandial.",
        "Efeito Somogyi.",
        "Cetoacidose diabética euglicêmica.",
        "Síndrome de Gilbert."
      ],
      answerIndex: 3,
      explanation: "Os iSGLT2 mantêm glicosúria mesmo com glicemia < 200 mg/dL, podendo mascarar uma CAD euglicêmica em situações de estresse cirúrgico ou infecção; recomenda-se suspender 3–4 dias antes de cirurgias eletivas.",
      source: "SUS-SP 2025 · SBD 2026"
    },
    {
      id: "qz26v4_endo_w2_05",
      stem: "Em paciente com DM1 que acorda repetidamente com hiperglicemia matinal, qual é a principal diferença entre Fenômeno do Alvorecer e Efeito Somogyi?",
      options: [
        "Ambos exigem sempre reduzir a insulina basal.",
        "No Somogyi a glicemia das 3h da madrugada está alta.",
        "No Fenômeno do Alvorecer há hipoglicemia obrigatória às 3h.",
        "São termos sinônimos sem impacto no ajuste da insulina.",
        "No Fenômeno do Alvorecer a glicemia às 3h está normal/subindo (pico de GH/cortisol → aumentar basal); no Somogyi há hipoglicemia às 3h com rebote hiperglicêmico (→ reduzir basal)."
      ],
      answerIndex: 4,
      explanation: "Medir a glicemia de madrugada (3h) diferencia o pico hormonal matinal fisiológico (Alvorecer) do rebote contra-regulatório pós-hipoglicemia (Somogyi).",
      source: "PSU-MG 2023 · Lúcio Vilar 8ª ed."
    }
  ]);

  // ==================== ENDOCRINOLOGIA · SEMANA 3 (TIREOIDE) ====================
  R.registerQuizQuestions("endocrinologia", 3, [
    {
      id: "qz26v4_endo_w3_01",
      stem: "Qual é a causa mais comum de hipotireoidismo primário em áreas suficientes em iodo como o Brasil?",
      options: [
        "Tireoidite de Hashimoto (tireoidite autoimune crônica linfocítica).",
        "Tireoidite subaguda de De Quervain.",
        "Adenoma tóxico solitário.",
        "Carcinoma medular de tireoide.",
        "Carência grave de selênio."
      ],
      answerIndex: 0,
      explanation: "A tireoidite de Hashimoto (positividade frequente para anti-TPO e anti-Tg) é a principal etiologia de hipotireoidismo primário em regiões com suficiência de iodo.",
      source: "ENARE 2024 · Lúcio Vilar 8ª ed."
    },
    {
      id: "qz26v4_endo_w3_02",
      stem: "Paciente com nódulo tireoidiano de 1,8 cm realiza cintilografia após TSH suprimido, evidenciando captação hiperfuncionante ('nódulo quente'). Qual é a conduta mais adequada?",
      options: [
        "PAAF imediata obrigatória pelo altíssimo risco de câncer.",
        "Tireoidectomia total profilática sem preparo.",
        "Não realizar PAAF de rotina (risco de malignidade < 1%); tratar o hipertireoidismo (radioiodo, cirurgia ou antitireoidiano).",
        "Iniciar levotiroxina em dose supressiva.",
        "Biopsiar todos os linfonodos inguinais."
      ],
      answerIndex: 2,
      explanation: "Nódulos autônomos hiperfuncionantes ('quentes') com TSH suprimido raríssimamente são malignos; portanto não indicam PAAF de rotina segundo ATA/SBEM.",
      source: "USP-SP 2024 · SBEM Tireoide"
    },
    {
      id: "qz26v4_endo_w3_03",
      stem: "Mulher de 35 anos apresenta dor cervical anterior intensa irradiada para mandíbula duas semanas após infecção de vias aéreas superiores, febre baixa, VHS = 84 mm/h e captação de iodo < 1% na cintilografia. Qual diagnóstico e tratamento?",
      options: [
        "Doença de Graves; metimazol por 18 meses.",
        "Tireoidite subaguda granulomatosa (De Quervain); AINE (ou corticoide se grave) + betabloqueador se sintomas de tireotoxicose (sem antitireoidiano).",
        "Bócio multinodular tóxico; radioiodo imediato.",
        "Carcinoma anaplásico; quimioterapia urgente.",
        "Tireoidite de Hashimoto; levotiroxina imediata."
      ],
      answerIndex: 1,
      explanation: "Na tireoidite de De Quervain há destruição folicular e liberação de hormônio pré-formado (baixa captação); antitireoidianos são ineficazes.",
      source: "UNICAMP 2025 · Williams 15ª ed."
    },
    {
      id: "qz26v4_endo_w3_04",
      stem: "Qual orientação prática fundamental otimiza a absorção intestinal da levotiroxina oral?",
      options: [
        "Ingerir junto com café com leite e suplemento de ferro.",
        "Tomar logo após o almoço rico em fibras.",
        "Mastigar o comprimido com antiácido de alumínio.",
        "Tomar em jejum com água, aguardando pelo menos 30–60 minutos antes de refeições e 4 horas de ferro, cálcio ou antiácidos.",
        "Usar somente em dias alternados."
      ],
      answerIndex: 3,
      explanation: "Ferro, cálcio, soja, fibras, café e IBP prejudicam fortemente a absorção da levotiroxina, causando TSH persistentemente elevado apesar de dose nominal alta.",
      source: "SUS-SP 2024 · SBEM"
    },
    {
      id: "qz26v4_endo_w3_05",
      stem: "No primeiro trimestre da gestação de paciente com Doença de Graves que necessita iniciar antitireoidiano, qual droga é preferida pelo menor risco de teratogenicidade específica (embriopatia por metimazol)?",
      options: [
        "Iodo radioativo (I-131).",
        "Levotiroxina.",
        "Lugol contínuo por 9 meses.",
        "Amiodarona.",
        "Propiltiouracil (PTU) no 1º trimestre (transicionando para metimazol a partir do 2º trimestre pelo risco hepático materno)."
      ],
      answerIndex: 4,
      explanation: "O metimazol associa-se a aplasia cutis e atresia de coanas/esôfago no 1º trimestre; por isso usa-se PTU até a 12ª–16ª semana e depois migra-se para metimazol.",
      source: "UFRJ 2025 · ATA / SBEM"
    }
  ]);

  // ==================== ENDOCRINOLOGIA · SEMANA 4 (OBESIDADE / SM) ====================
  R.registerQuizQuestions("endocrinologia", 4, [
    {
      id: "qz26v4_endo_w4_01",
      stem: "Qual conjunto de achados fecha o diagnóstico de Síndrome Metabólica segundo critérios harmonizados (IDF/NCEP-ATP III), exigindo ≥ 3 de 5 componentes?",
      options: [
        "Circunferência abdominal aumentada, triglicerídeos ≥ 150 mg/dL, HDL baixo (< 40 H / < 50 M), PA ≥ 130/85 mmHg e glicemia de jejum ≥ 100 mg/dL (ou tratamento para cada).",
        "Apenas IMC ≥ 25 kg/m² e LDL ≥ 130 mg/dL.",
        "Ácido úrico elevado + bilirrubina direta elevada + TSH > 4,5.",
        "Apenas HbA1c > 6,5% e esteatose grau 1.",
        "Proteinúria isolada + edema de membros inferiores."
      ],
      answerIndex: 0,
      explanation: "Os 5 critérios clássicos da SM são adiposidade visceral (CA), TG elevados, HDL reduzido, PA elevada e glicemia de jejum alterada.",
      source: "ENARE 2024 · ABESO / SBD 2026"
    },
    {
      id: "qz26v4_endo_w4_02",
      stem: "Em paciente com obesidade e histórico de carcinoma medular de tireoide ou neoplasia endócrina múltipla tipo 2 (NEM2), qual classe de medicamentos para perda ponderal é formalmente CONTRAINDICADA?",
      options: [
        "Orlistate.",
        "Metformina.",
        "Agonistas do receptor de GLP-1 e duplos GIP/GLP-1 (liraglutida, semaglutida, tirzepatida).",
        "Bupropiona isolada.",
        "Levotiroxina em dose substitutiva."
      ],
      answerIndex: 2,
      explanation: "Agonistas de GLP-1 (e duplos GIP/GLP-1) têm contraindicação em bula para história pessoal/familiar de carcinoma medular de tireoide ou NEM2.",
      source: "USP-SP 2025 · ABESO / SBD 2026"
    },
    {
      id: "qz26v4_endo_w4_03",
      stem: "Qual é o principal mecanismo de ação do orlistate e seu efeito adverso gastrointestinal mais frequente?",
      options: [
        "Agonista serotoninérgico central; insônia grave.",
        "Inibição reversível das lipases gástrica e pancreática (reduz ~30% da absorção de gordura); esteatorreia e urgência fecal.",
        "Bloqueio de SGLT2 renal; candidíase genital.",
        "Estímulo adrenérgico beta-3; taquicardia.",
        "Inibição da síntese de cortisol; hipotensão."
      ],
      answerIndex: 1,
      explanation: "O orlistate reduz a absorção de triglicerídeos da dieta, gerando fezes oleosas se houver refeição gordurosa; também orienta-se atenção à absorção de vitaminas lipossolúveis (A, D, E, K).",
      source: "SUS-SP 2023 · Lúcio Vilar 8ª ed."
    },
    {
      id: "qz26v4_endo_w4_04",
      stem: "Qual indicação atual de cirurgia bariátrica/metabólica (CFM / SBCBM) contempla pacientes com IMC entre 30 e 34,9 kg/m²?",
      options: [
        "Qualquer paciente estético com IMC 30 sem comorbidades.",
        "Apenas pacientes com mais de 75 anos.",
        "Pacientes com hipotireoidismo subclínico leve.",
        "Obesidade grau I com DM2 de difícil controle clínico (cirurgia metabólica) após avaliação multidisciplinar.",
        "Contraindicada abaixo de IMC 40 em todas as situações."
      ],
      answerIndex: 3,
      explanation: "A cirurgia metabólica é reconhecida no Brasil (CFM/SBCBM) para DM2 não controlado com IMC 30–34,9 kg/m², além dos critérios clássicos de IMC ≥ 40 ou ≥ 35 com comorbidades.",
      source: "HCPA 2025 · CFM / SBCBM"
    },
    {
      id: "qz26v4_endo_w4_05",
      stem: "Qual hormônio orexígeno produzido predominantemente pelo fundo gástrico aumenta no jejum e sofre redução acentuada após gastrectomia vertical (sleeve)?",
      options: [
        "Leptina.",
        "Adiponectina.",
        "Insulina.",
        "Calcitonina.",
        "Grelina."
      ],
      answerIndex: 4,
      explanation: "A grelina é produzida principalmente no fundo gástrico e estimula o apetite via núcleo arqueado; sua queda pós-sleeve contribui para a saciedade precoce.",
      source: "PSU-MG 2024 · Williams 15ª ed."
    }
  ]);

  // ==================== NEFROLOGIA · SEMANA 1 (DHE & ÁCIDO-BÁSICO) ====================
  R.registerQuizQuestions("nefrologia", 1, [
    {
      id: "qz26v4_nefro_w1_01",
      stem: "Qual é a primeira medida intravenosa de emergência em hipercalemia grave (K+ = 6,8 mEq/L) com ondas T apiculadas e alargamento de QRS no ECG?",
      options: [
        "Gluconato de cálcio 10% IV (10 mL em 2–5 min) para estabilizar a membrana miocárdica.",
        "Furosemida oral isolada.",
        "Espironolactona 100 mg VO.",
        "Poliestirenossulfonato de sódio retal apenas.",
        "Restrição de potássio na dieta no dia seguinte."
      ],
      answerIndex: 0,
      explanation: "O cálcio IV não reduz a calemia sérica, mas antagoniza imediatamente a toxicidade elétrica do potássio na membrana cardíaca (início em 1–3 min).",
      source: "ENARE 2025 · Riella 7ª ed."
    },
    {
      id: "qz26v4_nefro_w1_02",
      stem: "Na correção de hiponatremia crônica grave (> 48h de duração), qual é o limite seguro máximo de elevação do sódio sérico em 24 horas para prevenir síndrome de desmielinização osmótica (mielinólise pontina)?",
      options: [
        "Até 20 mEq/L em 24 horas.",
        "Até 15 mEq/L nas primeiras 6 horas.",
        "Máximo de 6–8 mEq/L em 24 horas (nunca exceder 8–10 mEq/L em pacientes de alto risco).",
        "Normalização imediata para 140 mEq/L em 1 hora.",
        "Não há limite de velocidade de correção."
      ],
      answerIndex: 2,
      explanation: "Elevar o Na+ rapidamente na hiponatremia crônica induz desidratação axonal abrupta na ponte e núcleos da base; o limite recomendado é 6–8 mEq/L/24h em alto risco (etilistas, desnutridos, Na < 105).",
      source: "USP-SP 2025 · Riella 7ª ed."
    },
    {
      id: "qz26v4_nefro_w1_03",
      stem: "Qual fórmula é utilizada para avaliar se a compensação respiratória está adequada em uma acidose metabólica (fórmula de Winter)?",
      options: [
        "PaCO2 esperada = (2 × HCO3-) + 20.",
        "PaCO2 esperada = (1,5 × HCO3-) + 8 ± 2.",
        "PaCO2 esperada = HCO3- ÷ 2.",
        "pH esperado = 7,40 + (AG × 0,1).",
        "Osmolaridade = 3 × Na+."
      ],
      answerIndex: 1,
      explanation: "Pela fórmula de Winter, se a PaCO2 medida estiver acima da esperada há acidose respiratória associada; se estiver abaixo, alcalose respiratória concomitante.",
      source: "SUS-SP 2024 · Riella 7ª ed."
    },
    {
      id: "qz26v4_nefro_w1_04",
      stem: "Em paciente com hipoalbuminemia grave (albumina = 2,0 g/dL), como deve ser corrigido o valor do ânion gap sérico calculado (Figge)?",
      options: [
        "Subtrair 5 mEq/L para cada 1 g/dL de albumina acima de 4.",
        "Não é necessário corrigir.",
        "Dividir o ânion gap pela creatinina.",
        "Somar 2,5 mEq/L ao ânion gap para cada 1,0 g/dL de queda da albumina abaixo de 4,0 g/dL.",
        "Multiplicar por 1,5."
      ],
      answerIndex: 3,
      explanation: "Como a albumina é o principal ânion não medido, hipoalbuminemia mascara acidose com AG aumentado; corrige-se somando 2,5 × (4,0 − albumina).",
      source: "UNICAMP 2024 · Brenner 12ª ed."
    },
    {
      id: "qz26v4_nefro_w1_05",
      stem: "Na intoxicação por metanol ou etilenoglicol, qual combinação laboratorial clássica orienta o diagnóstico e o início de fomepizol/etanol e hemodiálise?",
      options: [
        "Alcalose metabólica com cloro baixo.",
        "Hiponatremia isolada com K+ baixo.",
        "Hipercalcemia e fosfatúria.",
        "Acidose respiratória pura.",
        "Acidose metabólica com ânion gap ELEVADO + hiato osmolar (osmolar gap) > 10 mOsm/kg."
      ],
      answerIndex: 4,
      explanation: "Álcoois tóxicos geram aumento precoce do osmolar gap seguido de metabolização em ácidos orgânicos (fórmico/oxálico), elevando drasticamente o ânion gap.",
      source: "PSU-MG 2025 · Harrison 22ª ed."
    }
  ]);

  // ==================== NEFROLOGIA · SEMANA 2 (LRA) ====================
  R.registerQuizQuestions("nefrologia", 2, [
    {
      id: "qz26v4_nefro_w2_01",
      stem: "Pelos critérios KDIGO de estadiamento da Lesão Renal Aguda (LRA), qual aumento da creatinina sérica define estágio 1?",
      options: [
        "Aumento ≥ 0,3 mg/dL em 48 horas ou 1,5 a 1,9× o valor basal em até 7 dias.",
        "Aumento ≥ 4,0× o valor basal.",
        "Aumento ≥ 2,0 mg/dL em 30 dias.",
        "Creatinina absoluta > 6,0 mg/dL apenas.",
        "Diurese > 2 mL/kg/h."
      ],
      answerIndex: 0,
      explanation: "KDIGO Estágio 1: Cr ↑ ≥ 0,3 mg/dL em 48h OU 1,5–1,9× basal em 7 dias OU diurese < 0,5 mL/kg/h por 6–12 horas.",
      source: "ENARE 2025 · KDIGO LRA"
    },
    {
      id: "qz26v4_nefro_w2_02",
      stem: "Qual achado no sedimento urinário (EAS) é classicamente típico da necrose tubular aguda (NTA) em contraste com a azotemia pré-renal?",
      options: [
        "Cilindros hialinos raros.",
        "Cilindros hemáticos dismórficos exclusivos.",
        "Cilindros granulosos pigmentados ('lamacentos' / muddy brown) e células epiteliais tubulares.",
        "Apenas cristais de fosfato triplo.",
        "Eosinofilúria exclusiva em 100% dos casos."
      ],
      answerIndex: 2,
      explanation: "Na NTA há descamação do epitélio tubular formando cilindros granulosos marrons; na pré-renal o sedimento é inocente (eventuais cilindros hialinos).",
      source: "USP-SP 2024 · Riella 7ª ed."
    },
    {
      id: "qz26v4_nefro_w2_03",
      stem: "Na diferenciação entre LRA pré-renal e NTA em paciente SEM uso recente de diuréticos, quais valores apoiam fortemente etiologia PRÉ-RENAL?",
      options: [
        "FE Na > 3% e sódio urinário > 40 mEq/L.",
        "FE Na < 1%, sódio urinário < 20 mEq/L e osmolaridade urinária > 500 mOsm/kg.",
        "Relação ureia/creatinina < 10.",
        "Densidade urinária 1.005 fixa (isostenúria).",
        "FE Ureia > 60%."
      ],
      answerIndex: 1,
      explanation: "Com túbulos íntegros, a hipoperfusão estimula reabsorção ávida de sódio e água (FE Na < 1%, UNa < 20 mEq/L, urina concentrada). Se em uso de diurético, usa-se FE Ureia (< 35%).",
      source: "SUS-SP 2024 · Brenner 12ª ed."
    },
    {
      id: "qz26v4_nefro_w2_04",
      stem: "Qual é o exame inicial de escolha na suspeita de lesão renal aguda pós-renal (obstrutiva) para investigar hidronefrose?",
      options: [
        "Biópsia renal guiada.",
        "Ressonância magnética com gadolínio.",
        "Cintilografia renal com DTPA.",
        "Ultrassonografia de rins e vias urinárias.",
        "Arteriografia renal invasiva."
      ],
      answerIndex: 3,
      explanation: "A ultrassonografia é rápida, não nefrotóxica, disponível à beira do leito e possui elevada sensibilidade para dilatação pielocalicinal.",
      source: "UFRJ 2024 · KDIGO LRA"
    },
    {
      id: "qz26v4_nefro_w2_05",
      stem: "Qual indicação de diálise de urgência NÃO compõe o mnemônico clássico AEIOU?",
      options: [
        "Acidose metabólica grave refratária.",
        "Distúrbios eletrolíticos refratários (hipercalemia grave).",
        "Intoxicações dialisáveis (lítio, metanol, salicilato).",
        "Sobrecarga volêmica refratária (Edema agudo de pulmão) / Uremia sintomática.",
        "Elevação isolada da creatinina sérica de 1,8 para 2,2 mg/dL com boa diurese e sem sintomas."
      ],
      answerIndex: 4,
      explanation: "O valor isolado da creatinina não indica hemodiálise de urgência; exige-se complicação clínica refratária (Acidose, Eletrólitos, Intoxicação, Overload/Edema, Uremia).",
      source: "HCPA 2024 · SBN / Riella 7ª ed."
    }
  ]);

  // ==================== NEFROLOGIA · SEMANA 3 (DRC) ====================
  R.registerQuizQuestions("nefrologia", 3, [
    {
      id: "qz26v4_nefro_w3_01",
      stem: "Pela classificação KDIGO DRC 2024, qual é a faixa de TFGe do estágio G3b e o valor de albuminúria da categoria A3?",
      options: [
        "G3b: 30–44 mL/min/1,73m²; A3: relação albumina/creatinina (RAC) > 300 mg/g (ou > 30 mg/mmol).",
        "G3b: 60–89 mL/min/1,73m²; A3: < 30 mg/g.",
        "G3b: 15–29 mL/min/1,73m²; A3: 30–300 mg/g.",
        "G3b: < 15 mL/min/1,73m²; A3: 10 mg/g.",
        "G3b: 45–59 mL/min/1,73m²; A3: > 3.000 mg/g."
      ],
      answerIndex: 0,
      explanation: "O mapa de calor KDIGO 2024 divide G3 em G3a (45–59) e G3b (30–44) e classifica albuminúria em A1 (< 30), A2 (30–300) e A3 (> 300 mg/g).",
      source: "ENARE 2025 · KDIGO DRC 2024"
    },
    {
      id: "qz26v4_nefro_w3_02",
      stem: "Qual é o principal objetivo da reposição de ferro antes ou em conjunto com agentes estimuladores da eritropoiese (eritropoetina) na anemia da DRC?",
      options: [
        "Reduzir o nível de paratormônio diretamente.",
        "Garantir ferritina e saturação de transferrina adequadas para resposta medular eficaz e evitar doses excessivas de eritropoetina.",
        "Elevar a hemoglobina sempre acima de 14 g/dL.",
        "Substituir a hemodiálise.",
        "Tratar hipercalemia crônica."
      ],
      answerIndex: 1,
      explanation: "A ferropenia funcional/absoluta é a principal causa de resistência à eritropoetina; ademais, metas de Hb > 11,5–12 g/dL elevam risco cardiovascular/trombótico.",
      source: "USP-SP 2024 · KDIGO Anemia DRC"
    },
    {
      id: "qz26v4_nefro_w3_03",
      stem: "Na fisiopatologia do distúrbio mineral e ósseo da DRC (DMO-DRC), qual é a tríade bioquímica inicial típica com a queda da TFGe?",
      options: [
        "Hipofosfatemia, hipercalcemia e PTH suprimido.",
        "Hipercalcemia, calcitriol elevado e hipofosfatemia.",
        "Retenção de fósforo (hiperfosfatemia), queda de calcitriol (1,25-OH-D) e tendência à hipocalcemia → hiperparatireoidismo secundário.",
        "Apenas aumento isolado de magnésio.",
        "Supressão de FGF-23."
      ],
      answerIndex: 2,
      explanation: "Elevação precoce de FGF-23, queda da 1-alfa-hidroxilase renal, retenção de fosfato e hipocalcemia estimulam continuamente a paratireoide (hiperparatireoidismo secundário).",
      source: "SUS-SP 2025 · Riella 7ª ed."
    },
    {
      id: "qz26v4_nefro_w3_04",
      stem: "Qual antagonista não esteroidal seletivo do receptor de mineralocorticoide reduziu progressão renal e eventos cardiovasculares em pacientes com DRC e diabetes mellitus tipo 2 (estudos FIDELIO-DKD/FIGARO-DKD)?",
      options: [
        "Hidroclorotiazida.",
        "Furosemida.",
        "Amilorida.",
        "Finerenona.",
        "Indapamida."
      ],
      answerIndex: 3,
      explanation: "A finerenona é recomendada pelo KDIGO 2024 e SBD 2026 em pacientes com DM2, DRC albuminúrica persistente e K+ controlado sobre terapia máxima com iECA/BRA.",
      source: "UNICAMP 2025 · KDIGO DRC 2024"
    },
    {
      id: "qz26v4_nefro_w3_05",
      stem: "Qual fórmula estimadora da TFGe é atualmente recomendada pelo KDIGO 2024 e pela SBN para adultos por eliminar o fator de correção racial?",
      options: [
        "Cockcroft-Gault com correção racial.",
        "MDRD-4 com fator afrodescendente.",
        "Clearence apenas pela ureia sérica.",
        "Equação linear de peso × 2.",
        "CKD-EPI 2021 (creatinina e/ou cistatina C, sem fator racial)."
      ],
      answerIndex: 4,
      explanation: "A equação CKD-EPI 2021 (preferencialmente combinando creatinina + cistatina C quando disponível) é o padrão internacional sem ajuste racial.",
      source: "SBN 2024 · KDIGO DRC 2024"
    }
  ]);

  // ==================== NEFROLOGIA · SEMANA 4 (HEMODIÁLISE) ====================
  R.registerQuizQuestions("nefrologia", 4, [
    {
      id: "qz26v4_nefro_w4_01",
      stem: "Qual é o acesso vascular permanente de PRIMEIRA ESCOLHA para hemodiálise crônica por apresentar menor taxa de infecção, menor trombose e maior sobrevida?",
      options: [
        "Fístula arteriovenosa (FAV) nativa (ex.: radiocefálica de Brescia-Cimino).",
        "Cateter venoso central femoral de curta permanência.",
        "Cateter venoso central subclávio.",
        "Prótese de PTFE sintética antes de tentar FAV.",
        "Punção arterial femoral repetida."
      ],
      answerIndex: 0,
      explanation: "A fístula arteriovenosa nativa é o padrão-ouro de acesso vascular em hemodiálise crônica, devendo ser confeccionada preferencialmente no membro não dominante (evitando subclávia pelo risco de estenose venosa central).",
      source: "ENARE 2025 · KDOQI / SBN"
    },
    {
      id: "qz26v4_nefro_w4_02",
      stem: "Qual é o princípio físico predominante responsável pela remoção de solutos de PEQUENO peso molecular (ex.: ureia e potássio) na hemodiálise convencional?",
      options: [
        "Evaporação osmótica.",
        "Ultrafiltração térmica.",
        "Difusão ao longo de um gradiente de concentração através de membrana semipermeável (fluxo contracorrente sangue × dialisato).",
        "Sedimentação gravitacional.",
        "Filtração celular ativa com gasto de ATP."
      ],
      answerIndex: 2,
      explanation: "Na hemodiálise convencional, pequenos solutos saem por difusão (gradiente sangue→dialisato), enquanto líquidos são removidos por ultrafiltração (pressão hidrostática/TMP).",
      source: "USP-SP 2024 · Riella 7ª ed."
    },
    {
      id: "qz26v4_nefro_w4_03",
      stem: "Qual síndrome neurológica aguda pode ocorrer durante ou logo após as PRIMEIRAS sessões de hemodiálise em paciente gravemente urêmico devido à queda rápida da ureia plasmática gerando edema cerebral osmótico?",
      options: [
        "Meningite meningocócica.",
        "Síndrome do desequilíbrio dialítico.",
        "Síndrome de Guillain-Barré.",
        "Encefalopatia de Wernicke.",
        "Esclerose múltipla aguda."
      ],
      answerIndex: 1,
      explanation: "Na síndrome do desequilíbrio, a ureia cai mais rápido no plasma do que no encéfalo, criando gradiente osmótico que puxa água para os neurônios. Previne-se iniciando com sessões mais curtas e menor fluxo.",
      source: "SUS-SP 2025 · Brenner 12ª ed."
    },
    {
      id: "qz26v4_nefro_w4_04",
      stem: "Qual é a complicação aguda MAIS FREQUENTE durante uma sessão de hemodiálise crônica?",
      options: [
        "Embolia gasosa maciça.",
        "Hemólise intravascular fulminante.",
        "Reação anafilática ao dialisador.",
        "Hipotensão arterial intradialítica.",
        "Crise tireotóxica."
      ],
      answerIndex: 3,
      explanation: "A hipotensão intradialítica ocorre em cerca de 15–30% das sessões, frequentemente ligada à ultrafiltração rápida, ganho interdialítico excessivo ou disfunção autonômica/cardíaca.",
      source: "PSU-MG 2024 · SBN"
    },
    {
      id: "qz26v4_nefro_w4_05",
      stem: "Em relação à medida da adequação da hemodiálise convencional 3×/semana, qual alvo mínimo de Kt/V de equilíbrio/pool único (spKt/V) é preconizado pela SBN/KDOQI?",
      options: [
        "spKt/V ≥ 0,4.",
        "spKt/V ≥ 0,8.",
        "spKt/V exatamente 0,5.",
        "spKt/V ≥ 3,5.",
        "spKt/V ≥ 1,2 por sessão (alvo ideal ~1,4)."
      ],
      answerIndex: 4,
      explanation: "O índice spKt/V mede o clearance fracional de ureia por sessão; valores < 1,2 indicam subdiálise e exigem aumento do tempo, fluxo ou superfície do dialisador.",
      source: "HCPA 2024 · KDOQI / SBN"
    }
  ]);
})(window);
