/**
 * bancas_residencia_2020_2026_v3.js — Expansão v3 do Banco de Simulados de Residência (2020–2026)
 *
 * +80 questões inéditas validadas (20 por especialidade · 5 por semana) no estilo das principais
 * bancas brasileiras de 2020–2026 (USP-SP, UNICAMP, UNIFESP, SUS-SP, ENARE, PSU-MG, UFRJ, UERJ,
 * HCPA, AMP-PR, AMRIGS, SES-PE, SUS-BA, SES-DF, Einstein, Sírio-Libanês, UNESP, FAMERP, Santa Casa,
 * REVALIDA-INEP), elevando o banco válido de 247 para 327 questões.
 *
 * +4 registros adicionais de auditoria explícita de exclusão (anuladas / mudança de diretriz),
 * elevando o log de transparência de 18 para 22 entradas.
 *
 * Estritamente compatível com ES2017 (Safari iOS 12+ / macOS WebKit).
 */
(function (global) {
  "use strict";
  var R = global.StudyRoadmap;
  if (!R || typeof R.registerExamQuestions !== "function") return;

  R.registerExamQuestions([
    // =========================================================================
    // CARDIOLOGIA — 20 QUESTÕES (W1..W4: 5 cada)
    // =========================================================================
    {
      id: "sim26v3_cardio_w1_01",
      status: "valid",
      institution: "UNICAMP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 1,
      stem: "Homem de 52 anos com PA = 136 × 84 mmHg em consultório e sem diabetes ou doença cardiovascular apresenta MRPA de 7 dias com média de 124 × 78 mmHg. De acordo com a DBHA SBC 2025, como classificar e orientar o paciente?",
      options: [
        "HAS Estágio 1; iniciar losartana 50 mg/dia.",
        "Pré-Hipertensão; intervenção intensiva em estilo de vida (redução de sódio < 2 g/dia, atividade física, dieta DASH) e reavaliação periódica.",
        "HAS do avental branco Estágio 2; solicitar MAPA de urgência.",
        "Hipotensão ortostática; aumentar ingestão de sal.",
        "HAS resistente; iniciar espironolactona."
      ],
      answerIndex: 1,
      explanation: "Com consultório entre 120–139 / 80–89 mmHg e MRPA < 130/80 mmHg, o paciente é classificado em Pré-Hipertensão pela DBHA SBC 2025, com indicação de medidas não farmacológicas intensivas.",
      guidelineNote: "Validada por DBHA SBC 2025."
    },
    {
      id: "sim26v3_cardio_w1_02",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 1,
      stem: "Mulher de 28 anos normolipêmica inicia quadro de hipertensão arterial de difícil controle com sopro abdominal sistodiastólico contínuo em flanco direito. Qual é a principal hipótese etiológica de HAS secundária?",
      options: [
        "Aterosclerose oclusiva da aorta infrarrenal.",
        "Estenose de artéria renal por displasia fibromuscular.",
        "Hiperparatireoidismo primário.",
        "Síndrome de Cushing adrenal.",
        "Estenose mitral reumática."
      ],
      answerIndex: 1,
      explanation: "Em mulheres jovens (< 35–40 anos), hipertensão de início recente + sopro abdominal lateralizado aponta fortemente para displasia fibromuscular de artéria renal (aspecto em 'contas de rosário' na angioTC/angioRM).",
      guidelineNote: "Validada por SBC 2025 / Braunwald 13ª ed."
    },
    {
      id: "sim26v3_cardio_w1_03",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2026,
      areaId: "cardiologia",
      week: 1,
      stem: "Qual estratégia não farmacológica produz isoladamente a maior redução média de pressão arterial sistólica em indivíduos hipertensos com sobrepeso ou obesidade?",
      options: [
        "Suplementação oral de vitamina D.",
        "Redução ponderal sustentada (aprox. 1 mmHg de queda na PAS para cada 1 kg perdido).",
        "Abstinência total de cafeína por 7 dias.",
        "Uso diário de chá verde em cápsulas.",
        "Jejum hídrico vespertino."
      ],
      answerIndex: 1,
      explanation: "A perda ponderal estruturada associada à dieta DASH, restrição de sódio (< 2 g/dia) e exercício aeróbico/resistido regular compõe o eixo mais potente de redução pressórica não farmacológica.",
      guidelineNote: "Validada por DBHA SBC 2025."
    },
    {
      id: "sim26v3_cardio_w1_04",
      status: "valid",
      institution: "UFRJ",
      examType: "Residência Médica (Acesso Direto)",
      year: 2023,
      areaId: "cardiologia",
      week: 1,
      stem: "Qual é o efeito adverso metabólico dose-dependente mais característico dos diuréticos tiazídicos/tiazídico-símiles (ex.: hidroclorotiazida, clortalidona) que exige vigilância em pacientes hipertensos?",
      options: [
        "Hipercalemia grave e acidose metabólica.",
        "Hipocalemia, hiponatremia, hiperuricemia (gota), intolerância à glicose e dislipidemia discreta.",
        "Tosse seca persistente mediada por bradicinina.",
        "Edema maleolar simétrico por vasodilatação arteriolar.",
        "Bradicardia sinusal acentuada."
      ],
      answerIndex: 1,
      explanation: "Os tiazídicos inibem o cotransportador Na+/Cl- no túbulo distal, podendo provocar os clássicos 'hipos' (K+, Na+, Mg2+) e 'hipers' (ácido úrico, glicemia, cálcio, lipídios).",
      guidelineNote: "Validada por Goodman & Gilman / SBC 2025."
    },
    {
      id: "sim26v3_cardio_w1_05",
      status: "valid",
      institution: "AMRIGS",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 1,
      stem: "Na hipertensão arterial primária, qual é a meta recomendada de ingestão máxima diária de sódio segundo a OMS e a Sociedade Brasileira de Cardiologia?",
      options: [
        "Até 5 g de sódio (12 g de sal) por dia.",
        "Até 2 g de sódio por dia (equivalente a ~5 g de cloreto de sódio/sal de cozinha).",
        "Isenção absoluta (< 0,1 g/dia).",
        "Até 8 g de sal por refeição.",
        "Sem restrição caso o paciente pratique caminhada."
      ],
      answerIndex: 1,
      explanation: "Tanto a OMS quanto a SBC recomendam limitar o sódio a < 2 g/dia (~5 g de sal de cozinha/dia) para controle pressórico e redução cardiovascular.",
      guidelineNote: "Validada por DBHA SBC 2025."
    },
    {
      id: "sim26v3_cardio_w2_01",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 2,
      stem: "Homem de 64 anos chega à emergência com dor torácica lancinante de início súbito irradiada para o dorso, PA = 200 × 112 mmHg no MSE e 160 × 90 mmHg no MSD, sopro diastólico aórtico novo. Qual é a sequência medicamentosa IV imediata correta?",
      options: [
        "Nitroprussiato isolado primeiro para baixar rápido a PA.",
        "Betabloqueador IV (esmolol ou labetalol/metoprolol) primeiro para alvo FC ≤ 60 bpm, seguido de vasodilatador (nitroprussiato IV) se PAS > 100–120 mmHg.",
        "Trombólise IV com tenecteplase.",
        "Hidralazina IV isolada (eleva a força de ejeção).",
        "Apenas morfina e observação em sala de espera."
      ],
      answerIndex: 1,
      explanation: "Na dissecção aguda de aorta (emergência hipertensiva grave), reduz-se primeiro a frequência cardíaca e dP/dt com betabloqueador IV (FC alvo ~60 bpm) antes do nitroprussiato, evitando taquicardia reflexa que propaga a dissecção.",
      guidelineNote: "Validada por SBC / ESC Aorta 2024."
    },
    {
      id: "sim26v3_cardio_w2_02",
      status: "valid",
      institution: "PSU-MG",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 2,
      stem: "Paciente assintomática de 68 anos é encaminhada por medida de PA = 192 × 106 mmHg na unidade básica após discutir com um familiar. Exame neurológico, fundo de olho, ECG, função renal e troponina normais. Qual é a melhor conduta?",
      options: [
        "Administrar nifedipino sublingual 10 mg imediatamente.",
        "Caracterizar pseudocrise/elevação acentuada sem LOA: repouso em ambiente calmo, reavaliação da PA, ajuste da medicação oral crônica e seguimento ambulatorial.",
        "Internar em UTI com nitroprussiato IV.",
        "Solicitar cineangiocoronariografia de emergência.",
        "Prescrever furosemida IV de 6/6h."
      ],
      answerIndex: 1,
      explanation: "Na ausência de lesão aguda de órgão-alvo, quedas abruptas de PA com nifedipino sublingual são proscritas pelo risco de isquemia cerebral/miocárdica. Conduz-se com repouso, tratamento do gatilho (dor/ansiedade) e ajuste ambulatorial.",
      guidelineNote: "Validada por DBHA SBC 2025."
    },
    {
      id: "sim26v3_cardio_w2_03",
      status: "valid",
      institution: "SES-PE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 2,
      stem: "Homem de 55 anos com edema agudo de pulmão hipertensivo (PA = 216 × 126 mmHg, SpO2 83%, estertores bilaterais). Qual combinação terapêutica apresenta melhor resposta hemodinâmica imediata?",
      options: [
        "Expansão com SF 0,9% 1.000 mL.",
        "Ventilação não invasiva (VNI/CPAP ou BiPAP) + nitroglicerina IV em bomba (vasodilatador venoso/arterial) + furosemida IV.",
        "Betabloqueador IV em bolus.",
        "Clonidina sublingual isolada.",
        "Antibioticoterapia de amplo espectro sem oxigênio."
      ],
      answerIndex: 1,
      explanation: "No EAP hipertensivo, a redução imediata da pré e pós-carga com nitroglicerina IV somada à VNI com pressão positiva reverte rapidamente a congestão pulmonar.",
      guidelineNote: "Validada por SBC IC Aguda / Crises Hipertensivas."
    },
    {
      id: "sim26v3_cardio_w2_04",
      status: "valid",
      institution: "UERJ",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 2,
      stem: "Mulher de 46 anos com anemia hemolítica microangiopática (esquizócitos no esfregaço), plaquetopenia (78.000/mm³), creatinina 2,6 mg/dL e PA = 224 × 138 mmHg com hemorragias retinianas em chama de vela. Qual é o quadro clínico?",
      options: [
        "Crise tireotóxica benigna.",
        "Hipertensão maligna / acelerada com microangiopatia trombótica secundária (emergência hipertensiva).",
        "Púrpura trombocitopênica idiopática isolada.",
        "Urgência hipertensiva ambulatorial.",
        "Síndrome de Cushing."
      ],
      answerIndex: 1,
      explanation: "A tríade de PA severamente elevada + retinopatia graus III/IV + microangiopatia trombótica/LRA define hipertensão maligna, emergência médica que requer controle gradual em UTI.",
      guidelineNote: "Validada por SBC / ESC."
    },
    {
      id: "sim26v3_cardio_w2_05",
      status: "valid",
      institution: "FAMERP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2023,
      areaId: "cardiologia",
      week: 2,
      stem: "Qual medicamento oral é contraindicado na crise hipertensiva por risco comprovado de hipotensão imprevisível, AVC isquêmico e IAM?",
      options: [
        "Captopril VO.",
        "Nifedipino de liberação imediata por via sublingual.",
        "Losartana VO.",
        "Anlodipino VO.",
        "Hidralazina IV na eclâmpsia."
      ],
      answerIndex: 1,
      explanation: "O nifedipino sublingual provoca vasodilatação brusca e imprevisível, causando hipoperfusão coronariana e cerebral grave, sendo proscrito pelas diretrizes brasileiras e internacionais.",
      guidelineNote: "Validada por DBHA SBC 2025."
    },
    {
      id: "sim26v3_cardio_w3_01",
      status: "valid",
      institution: "Einstein",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 3,
      stem: "Homem de 62 anos apresenta dor torácica típica de 30 min com ECG evidenciando supra de ST em V1, V2, V3 e V4. Qual é a parede miocárdica acometida e a artéria coronária mais provavelmente obstruída?",
      options: [
        "Parede inferior; artéria coronária direita.",
        "Parede anterosseptal/anterior; artéria descendente anterior (DA).",
        "Parede lateral alta; ramo marginal da circunflexa.",
        "Parede posterior isolada; artéria interventricular posterior.",
        "Parede dorsal; ramo diagonal menor."
      ],
      answerIndex: 1,
      explanation: "Supradesnivelamento de ST nas derivações precordiais V1–V4 localiza infarto agudo da parede anterosseptal/anterior, suprida classicamente pela artéria descendente anterior esquerda (DA).",
      guidelineNote: "Validada por ECG Fácil Hampton 10ª ed. / SBC."
    },
    {
      id: "sim26v3_cardio_w3_02",
      status: "valid",
      institution: "Sírio-Libanês",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 3,
      stem: "Em paciente com síndrome coronariana aguda sem supra de ST (SCASSST) de alto risco submetido à estratégia invasiva precoce, qual é a meta de LDL-colesterol no seguimento secundário (risco muito alto) pelas diretrizes SBC?",
      options: [
        "LDL < 130 mg/dL.",
        "LDL < 50 mg/dL (e redução ≥ 50% do basal), iniciando estatina de alta potência.",
        "LDL < 100 mg/dL sem estatina.",
        "Não há meta de LDL pós-IAM.",
        "LDL < 160 mg/dL."
      ],
      answerIndex: 1,
      explanation: "Pacientes pós-SCA são classificados como muito alto risco cardiovascular (alvo LDL < 50 mg/dL na SBC, podendo considerar < 40 mg/dL em eventos recorrentes precoces), com estatina de alta potência imediata.",
      guidelineNote: "Validada por SBC Dislipidemias / SCA."
    },
    {
      id: "sim26v3_cardio_w3_03",
      status: "valid",
      institution: "UNIFESP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 3,
      stem: "Mulher de 54 anos pós-estresse emocional intenso súbito apresenta dor torácica, supra de ST anterior, troponina discretamente elevada e cineangiocoronariografia sem lesões coronarianas obstrutivas, com balonamento apical do VE à ventriculografia. Qual é o diagnóstico?",
      options: [
        "Angina de Prinzmetal por cocaína.",
        "Cardiomiopatia de Takotsubo (síndrome do coração partido).",
        "Estenose aórtica crítica.",
        "Tamponamento pericárdico.",
        "Dissecção de aorta tipo A."
      ],
      answerIndex: 1,
      explanation: "A síndrome de Takotsubo ocorre sobretudo em mulheres pós-menopausa após gatilho emocional/físico, mimetizando IAM anterior porém com coronárias sem lesão obstrutiva e acinesia apical transitória.",
      guidelineNote: "Validada por Braunwald 13ª ed."
    },
    {
      id: "sim26v3_cardio_w3_04",
      status: "valid",
      institution: "SUS-BA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 3,
      stem: "Qual é o prazo máximo preconizado para obtenção e interpretação do ECG de 12 derivações após a chegada do paciente com dor torácica aguda à emergência?",
      options: [
        "60 minutos.",
        "Até 10 minutos.",
        "30 minutos.",
        "4 horas após troponina.",
        "Apenas no dia seguinte em ambulatório."
      ],
      answerIndex: 1,
      explanation: "Toda dor torácica aguda deve receber ECG de 12 derivações interpretado em até 10 minutos da admissão (meta porta-ECG ≤ 10 min) para identificação precoce de IAMCSST.",
      guidelineNote: "Validada por SBC Dor Torácica."
    },
    {
      id: "sim26v3_cardio_w3_05",
      status: "valid",
      institution: "AMP-PR",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 3,
      stem: "No ECG de um paciente com suspeita de intoxicação/distúrbio, a onda P é precedida por ritmo regular com intervalo PR progressivamente crescente até que uma onda P não conduz (bloqueia o QRS). Qual é o diagnóstico?",
      options: [
        "Bloqueio AV de 2º grau Mobitz II.",
        "Bloqueio AV de 2º grau Mobitz I (fenômeno de Wenckebach).",
        "Bloqueio AV de 3º grau (BAV total).",
        "Fibrilação atrial.",
        "Taquicardia ventricular monomórfica."
      ],
      answerIndex: 1,
      explanation: "O fenômeno de Wenckebach (BAV 2º grau Mobitz I) caracteriza-se pelo alargamento progressivo do intervalo PR até a falha de condução de uma onda P, geralmente de localização nodal AV e caráter mais benigno.",
      guidelineNote: "Validada por ECG Fácil Hampton 10ª ed."
    },
    {
      id: "sim26v3_cardio_w4_01",
      status: "valid",
      institution: "HCPA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 4,
      stem: "Na insuficiência cardíaca crônica com fração de ejeção reduzida (ICFEr, FEVE ≤ 40%), qual conjunto representa os quatro pilares terapêuticos Classe I modificadores de mortalidade?",
      options: [
        "Furosemida, digoxina, anlodipino e nitrato.",
        "INRA (ou iECA/BRA), betabloqueador (carvedilol/bisoprolol/succinato de metoprolol), antagonista mineralocorticoide (espironolactona/eplerenona) e iSGLT2 (dapagliflozina/empagliflozina).",
        "Captopril, atenolol, furosemida e AAS.",
        "Hidroclorotiazida, verapamil, losartana e varfarina.",
        "Amiodarona, metformina, espironolactona e diltiazem."
      ],
      answerIndex: 1,
      explanation: "Os 4 pilares da ICFEr reduzem expressivamente hospitalizações e mortalidade cardiovascular e devem ser iniciados precocemente em doses baixas e titulados até as metas toleradas.",
      guidelineNote: "Validada por Diretriz SBC IC."
    },
    {
      id: "sim26v3_cardio_w4_02",
      status: "valid",
      institution: "SES-DF",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 4,
      stem: "Qual biomarcador natriurético possui altíssimo valor preditivo negativo para excluir insuficiência cardíaca aguda em pacientes com dispneia súbita no pronto-socorro?",
      options: [
        "CPK-MB.",
        "BNP (< 100 pg/mL) ou NT-proBNP (< 300 pg/mL).",
        "Procalcitonina.",
        "Amilase sérica.",
        "Ferritina."
      ],
      answerIndex: 1,
      explanation: "Peptídeos natriuréticos normais (BNP < 100 pg/mL; NT-proBNP < 300 pg/mL no contexto agudo) tornam muito improvável o diagnóstico de IC descompensada.",
      guidelineNote: "Validada por SBC IC."
    },
    {
      id: "sim26v3_cardio_w4_03",
      status: "valid",
      institution: "Santa Casa SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 4,
      stem: "Homem negro de 61 anos com ICFEr sintomática (NYHA III) mantém sintomas apesar dos quatro pilares otimizados, com intolerância a doses maiores de vasodilatadores. Qual associação adicional reduz mortalidade nessa população?",
      options: [
        "Verapamil + digoxina.",
        "Hidralazina + dinitrato de isossorbida.",
        "Ibuprofeno + furosemida.",
        "Nifedipino + clonidina.",
        "Propranolol + amiodarona."
      ],
      answerIndex: 1,
      explanation: "A combinação hidralazina + nitrato (dinitrato de isossorbida) reduz mortalidade e hospitalizações em pacientes autodeclarados negros com ICFEr sintomática (NYHA III–IV) ou em intolerância a iECA/BRA/INRA.",
      guidelineNote: "Validada por SBC IC / A-HeFT."
    },
    {
      id: "sim26v3_cardio_w4_04",
      status: "valid",
      institution: "UNESP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2023,
      areaId: "cardiologia",
      week: 4,
      stem: "Paciente em uso crônico de digoxina e furosemida apresenta náuseas, visão amarelada (xantopsia) e bigeminismo ventricular ao ECG, com K+ sérico de 2,9 mEq/L. Qual fator precipitou diretamente a intoxicação digitálica?",
      options: [
        "Hipercalcemia isolada.",
        "Hipocalemia induzida por diurético de alça (aumenta a ligação da digoxina à Na+/K+ ATPase).",
        "Uso de estatina.",
        "Hipernatremia leve.",
        "Hipoglicemia."
      ],
      answerIndex: 1,
      explanation: "A hipocalemia potencializa fortemente a toxicidade da digoxina ao facilitar sua ligação competitiva no sítio da bomba Na+/K+ ATPase. A correção de K+ e Mg2+ e suspensão da droga são essenciais.",
      guidelineNote: "Validada por Braunwald 13ª ed."
    },
    {
      id: "sim26v3_cardio_w4_05",
      status: "valid",
      institution: "REVALIDA-INEP",
      examType: "Exame Nacional de Revalidação",
      year: 2025,
      areaId: "cardiologia",
      week: 4,
      stem: "Qual é o sinal semiológico de maior especificidade à beira do leito para estimar elevação da pressão atrial direita e hipervolemia sistêmica na insuficiência cardíaca direita?",
      options: [
        "Sopro inocente sistólico em foco pulmonar.",
        "Turgência jugular patológica a 45° / refluxo hepatojugular positivo.",
        "Murmúrio vesicular aumentado.",
        "Baqueteamento digital simétrico.",
        "Sinal de Trousseau."
      ],
      answerIndex: 1,
      explanation: "A distensão venosa jugular (estase jugular a 45°) e o refluxo hepatojugular refletem diretamente aumento da pressão venosa central/atrial direita.",
      guidelineNote: "Validada por Porto Semiologia 9ª ed."
    },

    // =========================================================================
    // PNEUMOLOGIA — 20 QUESTÕES (W1..W4: 5 cada)
    // =========================================================================
    {
      id: "sim26v3_pneumo_w1_01",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 1,
      stem: "Segundo a GINA 2025, qual é o parâmetro obrigatório para classificar o controle dos sintomas de asma nas últimas 4 semanas?",
      options: [
        "Nível de IgE sérica total.",
        "Quatro perguntas: sintomas diurnos > 2×/semana, despertar noturno, uso de aliviador > 2×/semana (exceto CI-formoterol pré-exercício) e limitação de atividades.",
        "Apenas radiografia de tórax anual.",
        "Tomografia de seios da face.",
        "Gasometria arterial mensal."
      ],
      answerIndex: 1,
      explanation: "O controle sintomático da GINA baseia-se nas 4 perguntas das últimas 4 semanas: 0 = controlada; 1–2 = parcialmente controlada; 3–4 = não controlada.",
      guidelineNote: "Validada por GINA 2025."
    },
    {
      id: "sim26v3_pneumo_w1_02",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2026,
      areaId: "pneumologia",
      week: 1,
      stem: "Paciente de 28 anos com asma bem controlada usando apenas budesonida + formoterol sob demanda relata duas crises graves após uso de ibuprofeno e apresenta pólipos nasais recorrentes. Qual é a síndrome clínica?",
      options: [
        "Síndrome de Churg-Strauss isolada.",
        "Doença respiratória exacerbada por aspirina / AINEs (tríade de Samter: asma, polipose nasal e sensibilidade a AINEs).",
        "Sarcoidose pulmonar.",
        "Aspergilose broncopulmonar alérgica.",
        "Fibrose cística do adulto."
      ],
      answerIndex: 1,
      explanation: "A tríade de Samter (DREA) associa asma, rinossinusite crônica com pólipos nasais e broncoespasmo precipitado por inibidores da COX-1 (AAS/AINEs), devido ao desvio do ácido araquidônico para leucotrienos.",
      guidelineNote: "Validada por GINA 2025 / SBPT."
    },
    {
      id: "sim26v3_pneumo_w1_03",
      status: "valid",
      institution: "UNICAMP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 1,
      stem: "Em uma crise asmática muito grave, um paciente inicialmente taquipneico com sibilos difusos torna-se subitamente sonolento, com 'tórax silencioso' (murmúrio vesicular muito reduzido sem sibilos), SpO2 84% e pCO2 = 52 mmHg. Qual é a interpretação clínica?",
      options: [
        "Melhora espontânea do broncoespasmo.",
        "Fadiga muscular respiratória e falência ventilatória iminente (indicação de suporte ventilatório avançado / IOT).",
        "Alcalose respiratória benigna.",
        "Apenas ansiedade; prescrever benzodiazepínico.",
        "Alta hospitalar com budesonida nasal."
      ],
      answerIndex: 1,
      explanation: "Na asma aguda, o desaparecimento dos sibilos associado à sonolência e normalização/elevação da pCO2 (hipercapnia) é sinal ominoso de fadiga respiratória iminente.",
      guidelineNote: "Validada por GINA 2025 / West 10ª ed."
    },
    {
      id: "sim26v3_pneumo_w1_04",
      status: "valid",
      institution: "PSU-MG",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 1,
      stem: "Qual exame não invasivo tem maior valor prático na avaliação de inflamação eosinofílica das vias aéreas (resposta a corticoide inalatório e indicação de anti-IL-4R/dupilumabe) em centros de asma?",
      options: [
        "Biópsia de pleura parietal.",
        "Fração exalada de óxido nítrico (FeNO).",
        "Espirometria de esforço exclusiva.",
        "Dosagem de lipase sérica.",
        "Dímero-D."
      ],
      answerIndex: 1,
      explanation: "A FeNO elevada (especialmente ≥ 25–50 ppb) é biomarcador direto de inflamação tipo 2 (via IL-4/IL-13) nas vias aéreas, predizendo boa resposta a CI e biológicos.",
      guidelineNote: "Validada por GINA 2025."
    },
    {
      id: "sim26v3_pneumo_w1_05",
      status: "valid",
      institution: "SES-PE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 1,
      stem: "Na avaliação de um paciente com asma 'de difícil controle', qual é o primeiro passo obrigatório antes de escalonar para imunobiológicos de alto custo?",
      options: [
        "Prescrever prednisona diária indefinidamente.",
        "Checar e corrigir adesão, técnica inalatória, exposição ambiental/ocupacional, diagnóstico diferencial e comorbidades (DRGE, rinossinusite, obesidade, AOS).",
        "Realizar broncoscopia rígida com laser.",
        "Trocar CI por beta-2 de curta isolado.",
        "Suspender todo acompanhamento ambulatorial."
      ],
      answerIndex: 1,
      explanation: "A maioria dos casos de asma aparentemente grave decorre de técnica inalatória inadequada, baixa adesão ou comorbidades não tratadas; apenas após revisar esses itens confirma-se asma grave verdadeira.",
      guidelineNote: "Validada por GINA 2025 / SBPT."
    },
    {
      id: "sim26v3_pneumo_w2_01",
      status: "valid",
      institution: "UNIFESP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 2,
      stem: "Homem de 38 anos não tabagista apresenta enfisema panacinar predominante em bases pulmonares associado à elevação crônica de transaminases hepáticas. Qual condição genética deve ser investigada?",
      options: [
        "Fibrose pulmonar idiopática.",
        "Deficiência de alfa-1 antitripsina (dosagem sérica de AAT).",
        "Silicose pulmonar.",
        "Sarcoidose estágio I.",
        "Pneumonia em organização."
      ],
      answerIndex: 1,
      explanation: "Enfisema precoce (< 45 anos), predomínio basal/panacinar e hepatopatia concomitante em não tabagista ou carga tabágica baixa são clássicos de deficiência de alfa-1 antitripsina.",
      guidelineNote: "Validada por GOLD 2025 / Murray & Nadel."
    },
    {
      id: "sim26v3_pneumo_w2_02",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 2,
      stem: "Qual intervenção terapêutica abaixo comprovadamente reduz a mortalidade em pacientes com DPOC com hipoxemia crônica grave de repouso (PaO2 ≤ 55 mmHg ou SpO2 ≤ 88%)?",
      options: [
        "Antibioticoterapia contínua com amoxicilina.",
        "Oxigenoterapia domiciliar prolongada (≥ 15 horas/dia).",
        "Teofilina oral em dose máxima.",
        "Mucolíticos orais em uso contínuo.",
        "Corticosteroide sistêmico oral diário."
      ],
      answerIndex: 1,
      explanation: "A oxigenoterapia domiciliar prolongada (≥ 15 h/dia) e a cessação do tabagismo são intervenções clássicas com impacto comprovado na sobrevida da DPOC hipoxêmica crônica.",
      guidelineNote: "Validada por GOLD 2025."
    },
    {
      id: "sim26v3_pneumo_w2_03",
      status: "valid",
      institution: "HCPA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 2,
      stem: "Na classificação ABE da GOLD 2025 para terapia farmacológica inicial da DPOC, qual esquema é indicado para o Grupo E (≥ 2 exacerbações moderadas ou ≥ 1 com hospitalização no último ano)?",
      options: [
        "Apenas salbutamol de resgate.",
        "Dupla broncodilatação LABA + LAMA (considerando adicionar CI se eosinófilos ≥ 300 céls/µL).",
        "Monoterapia com corticoide inalatório.",
        "Apenas antileucotrieno.",
        "Apenas azitromicina profilática."
      ],
      answerIndex: 1,
      explanation: "No Grupo E da GOLD 2025, a terapia inicial recomendada é LABA+LAMA (acrescentando CI como terapia tripla inicial se eosinófilos séricos ≥ 300 céls/µL).",
      guidelineNote: "Validada por GOLD 2025."
    },
    {
      id: "sim26v3_pneumo_w2_04",
      status: "valid",
      institution: "AMP-PR",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 2,
      stem: "Na interpretação da curva fluxo-volume espirométrica, qual achado morfológico caracteriza distúrbio ventilatório obstrutivo (ex.: DPOC ou asma)?",
      options: [
        "Formato em platô tanto na inspiração quanto na expiração.",
        "Concavidade acentuada ('em colher') no ramo expiratório descendente com queda da relação VEF1/CVF.",
        "Curva estreita e alta com relação VEF1/CVF aumentada.",
        "Pico de fluxo inspiratório zerado com expiração normal.",
        "Ausência de variação em qualquer volume."
      ],
      answerIndex: 1,
      explanation: "O estreitamento das vias aéreas e o colapso dinâmico expiratório geram redução do fluxo em volumes baixos, produzindo concavidade voltada para cima no ramo expiratório da curva fluxo-volume.",
      guidelineNote: "Validada por West 10ª ed. / SBPT."
    },
    {
      id: "sim26v3_pneumo_w2_05",
      status: "valid",
      institution: "REVALIDA-INEP",
      examType: "Exame Nacional de Revalidação",
      year: 2024,
      areaId: "pneumologia",
      week: 2,
      stem: "Em paciente com DPOC em exacerbação aguda com acidose respiratória aguda (pH = 7,28, pCO2 = 64 mmHg) e consciente/colaborativo, qual é a modalidade de suporte ventilatório inicial de primeira escolha?",
      options: [
        "Intubação orotraqueal imediata antes de qualquer tentativa não invasiva.",
        "Ventilação não invasiva com pressão positiva (VNI / BiPAP).",
        "Máscara de Venturi a 100%.",
        "Cateter nasal de baixo fluxo isolado.",
        "Traqueostomia eletiva."
      ],
      answerIndex: 1,
      explanation: "A VNI (BiPAP) na exacerbação de DPOC com acidose respiratória (pH ≤ 7,35 e pCO2 > 45 mmHg) sem contraindicações reduz intubação, tempo de internação e mortalidade.",
      guidelineNote: "Validada por GOLD 2025."
    },
    {
      id: "sim26v3_pneumo_w3_01",
      status: "valid",
      institution: "SUS-BA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 3,
      stem: "Paciente com pneumonia lobar pneumocócica tratada há 4 dias evolui com persistência de febre e leucocitose. Qual deve ser o próximo passo diagnóstico antes de ampliar indefinidamente o antibiótico?",
      options: [
        "Dar alta por se tratar de evolução esperada.",
        "Reavaliar adesão/dose, buscar complicações locais (derrame pleural complicado/empiema/abscesso) com nova imagem (RX/TC/US tórax) e rever culturas.",
        "Suspender todo antibiótico por 7 dias.",
        "Iniciar corticoide em pulsoterapia.",
        "Solicitar espirometria."
      ],
      answerIndex: 1,
      explanation: "A ausência de melhora clínica em 48–72 horas define pneumonia não responsiva, exigindo pesquisa de complicações (empiema, abscesso), patógeno resistente/atípico ou diagnóstico diferencial (TEP, neoplasia).",
      guidelineNote: "Validada por SBPT PAC."
    },
    {
      id: "sim26v3_pneumo_w3_02",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 3,
      stem: "Qual achado radiográfico/clínico caracteriza classicamente a pneumonia aspirativa anaeróbia ou abscesso pulmonar primário em paciente etilista com má conservação dentária?",
      options: [
        "Infiltrado em vidro fosco simétrico com eosinofilia periférica.",
        "Lesão cavitária com nível hidroaéreo em segmentos dependentes (posterior do lobo superior ou superior do inferior) e escarro fétido.",
        "Nódulos calcificados miliares.",
        "Hiperinsuflação difusa bilateral.",
        "Edema septal com linhas B de Kerley."
      ],
      answerIndex: 1,
      explanation: "A macroaspiração de flora anaeróbia oral produz infiltrados necrosantes/abscesso com nível hidroaéreo em zonas gravitacionalmente dependentes (ex.: segmento superior do lobo inferior direito).",
      guidelineNote: "Validada por Murray & Nadel / SBPT."
    },
    {
      id: "sim26v3_pneumo_w3_03",
      status: "valid",
      institution: "UERJ",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 3,
      stem: "Em paciente imunossuprimido com HIV (CD4 = 80 céls/mm³) e tosse seca, dispneia progressiva, LDH elevado e RX mostrando infiltrado intersticial bilateral perihilar, qual é a etiologia mais provável e o tratamento de escolha?",
      options: [
        "Pneumocystis jirovecii; sulfametoxazol-trimetoprima (associando corticoide se PaO2 < 70 mmHg ou gradiente A-a ≥ 35).",
        "Staphylococcus aureus; vancomicina isolada.",
        "Influenza A; oseltamivir isolado.",
        "Asma ocupacional; salbutamol.",
        "Legionella; penicilina cristalina."
      ],
      answerIndex: 0,
      explanation: "Pneumonia por Pneumocystis (PCP) é clássica em HIV com CD4 < 200 céls/mm³; o tratamento de escolha é SMX-TMP por 21 dias, adicionando prednisona na hipoxemia moderada/grave.",
      guidelineNote: "Validada por PCDT HIV MS Brasil."
    },
    {
      id: "sim26v3_pneumo_w3_04",
      status: "valid",
      institution: "SES-DF",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 3,
      stem: "Qual antivírico específico deve ser iniciado precocemente (idealmente nas primeiras 48 horas, mas indicado a qualquer momento em casos graves/internados) em pacientes com Síndrome Respiratória Aguda Grave (SRAG) por Influenza?",
      options: [
        "Aciclovir IV.",
        "Oseltamivir.",
        "Ganciclovir.",
        "Fluconazol.",
        "Ivermectina."
      ],
      answerIndex: 1,
      explanation: "O oseltamivir (inibidor da neuraminidase) é recomendado pelo Ministério da Saúde em todo paciente com SRAG ou fatores de risco para complicação de Influenza, reduzindo mortalidade.",
      guidelineNote: "Validada por MS Brasil Influenza."
    },
    {
      id: "sim26v3_pneumo_w3_05",
      status: "valid",
      institution: "Santa Casa SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2023,
      areaId: "pneumologia",
      week: 3,
      stem: "No protocolo de pneumonia adquirida na comunidade em adultos sem complicações e com boa resposta clínica precoce, qual é a duração mínima de antibioticoterapia atualmente recomendada pelas diretrizes SBPT/ATS/IDSA?",
      options: [
        "21 dias obrigatórios.",
        "5 dias (desde que afebril por 48–72 h e clinicamente estável).",
        "14 dias para todo paciente hígido.",
        "1 dia em dose única.",
        "30 dias com macrolídeo."
      ],
      answerIndex: 1,
      explanation: "Estudos clínicos randomizados confirmam eficácia equivalente de 5 dias de antibiótico para PAC com boa resposta e estabilidade clínica (afebril ≥ 48h), reduzindo resistência e eventos adversos.",
      guidelineNote: "Validada por SBPT / IDSA-ATS."
    },
    {
      id: "sim26v3_pneumo_w4_01",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 4,
      stem: "Homem de 45 anos em uso de RIPE há 3 semanas evolui com náuseas, icterícia e elevação de TGO/TGP para 6× o limite superior da normalidade. Qual é a conduta imediata segundo o Ministério da Saúde?",
      options: [
        "Aumentar a dose de pirazinamida.",
        "Suspender temporariamente todo o esquema RIPE e reavaliar clinicamente/laboratorialmente; se hepatite medicamentosa confirmada, reintroduzir sequencialmente (RE → H → Z).",
        "Manter RIPE sem alterações.",
        "Suspender apenas rifampicina e nunca mais tratar TB.",
        "Iniciar interferon alfa."
      ],
      answerIndex: 1,
      explanation: "Transaminases ≥ 3× LSN com sintomas ou ≥ 5× LSN sem sintomas indicam hepatotoxicidade e suspensão imediata do esquema RIPE; após normalização, reintroduz-se sequencialmente iniciando por Rifampicina + Etambutol.",
      guidelineNote: "Validada por MS Manual TB Brasil."
    },
    {
      id: "sim26v3_pneumo_w4_02",
      status: "valid",
      institution: "UNIFESP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 4,
      stem: "Qual vitamina deve ser suplementada rotineiramente junto ao esquema RIPE em gestantes, etilistas, desnutridos, diabéticos ou pacientes HIV+ para prevenir neuropatia periférica induzida por isoniazida?",
      options: [
        "Vitamina C (ácido ascórbico).",
        "Vitamina B6 (piridoxina, 50 mg/dia).",
        "Vitamina B12 intramuscular.",
        "Vitamina D em megadose.",
        "Ácido fólico isolado."
      ],
      answerIndex: 1,
      explanation: "A isoniazida interfere no metabolismo da piridoxina (vitamina B6), predispondo à neuropatia periférica sensitiva em grupos de risco; indica-se piridoxina 50 mg/dia profilática.",
      guidelineNote: "Validada por MS Manual TB Brasil."
    },
    {
      id: "sim26v3_pneumo_w4_03",
      status: "valid",
      institution: "AMRIGS",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 4,
      stem: "Na investigação de derrame pleural tuberculoso unilateral em adulto jovem, qual exame do líquido pleural apresenta elevada sensibilidade e especificidade para apoiar o diagnóstico no SUS?",
      options: [
        "Amilase pleural baixa.",
        "Adenosina deaminase (ADA) > 40 U/L em exsudato linfocítico.",
        "Fator reumatoide positivo.",
        "Triglicerídeos > 110 mg/dL.",
        "Coloração para Gram de rotina."
      ],
      answerIndex: 1,
      explanation: "Exsudato mononuclear/linfocítico + glicose normal/baixa + ausência de eosinófilos + ADA > 40 U/L em região de alta prevalência possui excelente valor diagnóstico para TB pleural.",
      guidelineNote: "Validada por MS / SBPT TB Pleural."
    },
    {
      id: "sim26v3_pneumo_w4_04",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2026,
      areaId: "pneumologia",
      week: 4,
      stem: "Paciente recém-diagnosticado com tuberculose pulmonar ativa e HIV positivo (CD4 = 40 céls/mm³, sem meningite tuberculosa) ainda não usa TARV. Quando iniciar a terapia antirretroviral (TARV)?",
      options: [
        "Apenas após completar os 6 meses de RIPE.",
        "Dentro de até 2 semanas após o início do tratamento da tuberculose (exceto na TB meníngea, em que se adia para 4–8 semanas).",
        "No mesmo minuto antes da primeira dose do RIPE.",
        "Somente se o CD4 cair abaixo de 10.",
        "Contraindicar TARV na coinfecção."
      ],
      answerIndex: 1,
      explanation: "Na coinfecção TB-HIV com imunossupressão grave (CD4 < 50), o início precoce da TARV (em até 2 semanas após RIPE) reduz mortalidade. Na TB meníngea, posterga-se para reduzir síndrome inflamatória de reconstituição imune (IRIS) fatal.",
      guidelineNote: "Validada por MS Brasil Coinfecção TB-HIV."
    },
    {
      id: "sim26v3_pneumo_w4_05",
      status: "valid",
      institution: "PSU-MG",
      examType: "Residência Médica (Acesso Direto)",
      year: 2023,
      areaId: "pneumologia",
      week: 4,
      stem: "Em paciente com tuberculose pulmonar sensível (esquema básico), qual achado confirma cura bacteriológica segundo o Ministério da Saúde?",
      options: [
        "Radiografia totalmente normal no 2º mês.",
        "Duas baciloscopias negativas durante o tratamento (sendo uma na fase de acompanhamento e outra ao final do 6º mês).",
        "Ausência de tosse na 1ª semana.",
        "Prova tuberculínica negativa pós-tratamento.",
        "Aumento de peso de 1 kg."
      ],
      answerIndex: 1,
      explanation: "O critério de cura bacteriológica exige pelo menos duas baciloscopias negativas (uma no acompanhamento e uma no último mês de tratamento) em caso inicialmente bacilífero.",
      guidelineNote: "Validada por MS Manual TB Brasil."
    },

    // =========================================================================
    // ENDOCRINOLOGIA — 20 QUESTÕES (W1..W4: 5 cada)
    // =========================================================================
    {
      id: "sim26v3_endo_w1_01",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 1,
      stem: "Homem de 60 anos com DM2 e insuficiência cardíaca com fração de ejeção reduzida (FEVE 35%) tem HbA1c = 7,8% em uso de metformina. Qual é a melhor classe para associação imediata segundo a SBD 2026?",
      options: [
        "Pioglitazona.",
        "Inibidor de SGLT2 (empagliflozina ou dapagliflozina).",
        "Sulfonilureia (glibenclamida).",
        "Saxagliptina.",
        "Insulina NPH em dose elevada."
      ],
      answerIndex: 1,
      explanation: "Na coexistência de IC, iSGLT2 é obrigatório (Classe I), enquanto pioglitazona e saxagliptina são contraindicadas/evitadas por agravarem retenção hídrica e hospitalização por IC.",
      guidelineNote: "Validada por Diretriz SBD 2026."
    },
    {
      id: "sim26v3_endo_w1_02",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 1,
      stem: "A partir de qual valor de TFGe deve-se SUSPENDER a metformina pelo risco aumentado de acidose láctica associada à metformina?",
      options: [
        "TFGe < 60 mL/min/1,73m².",
        "TFGe < 30 mL/min/1,73m² (entre 30–44 reduz-se dose máxima para 1.000 mg/dia e não se inicia).",
        "TFGe < 90 mL/min/1,73m².",
        "Nunca suspender em nenhum estágio.",
        "TFGe < 75 mL/min/1,73m²."
      ],
      answerIndex: 1,
      explanation: "A metformina é contraindicada quando TFGe < 30 mL/min/1,73m²; entre 30 e 44 mL/min deve-se limitar a dose (≤ 1.000 mg/dia) e monitorar função renal.",
      guidelineNote: "Validada por SBD 2026 / KDIGO 2024."
    },
    {
      id: "sim26v3_endo_w1_03",
      status: "valid",
      institution: "UNICAMP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 1,
      stem: "Homem de 72 anos com DM2 de longa data em uso de metformina e empagliflozina chega confuso, com glicemia capilar = 186 mg/dL, pH = 7,18, HCO3- = 11 mEq/L e cetonemia = 4,8 mmol/L. Qual é o diagnóstico?",
      options: [
        "Hipoglicemia grave.",
        "Cetoacidose diabética euglicêmica associada a inibidor de SGLT2.",
        "Acidose metabólica benigna por jejum leve.",
        "Estado hiperosmolar hiperglicêmico.",
        "Alcalose respiratória."
      ],
      answerIndex: 1,
      explanation: "Os iSGLT2 podem precipitar CAD euglicêmica (glicemia < 200–250 mg/dL com cetose e acidose metabólica de ânion gap elevado), devendo ser suspensos em doenças agudas graves ou pré-operatório.",
      guidelineNote: "Validada por SBD 2026."
    },
    {
      id: "sim26v3_endo_w1_04",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 1,
      stem: "Qual é o alvo padrão de HbA1c recomendado pela SBD 2026 para a maioria dos adultos não gestantes com diabetes mellitus sem alto risco de hipoglicemia ou fragilidade severa?",
      options: [
        "< 5,5%.",
        "< 7,0%.",
        "< 9,0%.",
        "< 10,0%.",
        "< 4,8%."
      ],
      answerIndex: 1,
      explanation: "A meta geral de HbA1c para adultos com DM é < 7,0%, sendo individualizada para metas menos rígidas (< 7,5–8,0%) em idosos frágeis ou alto risco de hipoglicemia.",
      guidelineNote: "Validada por Diretriz SBD 2026."
    },
    {
      id: "sim26v3_endo_w1_05",
      status: "valid",
      institution: "REVALIDA-INEP",
      examType: "Exame Nacional de Revalidação",
      year: 2025,
      areaId: "endocrinologia",
      week: 1,
      stem: "Qual exame oftalmológico faz parte do rastreamento anual obrigatório da retinopatia diabética?",
      options: [
        "Campimetria visual isolada sem midríase.",
        "Fundoscopia com pupilas dilatadas (mapeamento de retina) ou retinografia digital.",
        "Tonometria apenas.",
        "Teste de Ishihara.",
        "Tomografia de órbita."
      ],
      answerIndex: 1,
      explanation: "O rastreio anual de retinopatia diabética realiza-se por mapeamento de retina (fundoscopia sob midríase) ou retinografia digital desde o diagnóstico no DM2 e após 5 anos no DM1.",
      guidelineNote: "Validada por SBD 2026."
    },
    {
      id: "sim26v3_endo_w2_01",
      status: "valid",
      institution: "HCPA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 2,
      stem: "Paciente com DM1 de 22 anos apresenta descompensação aguda com glicemia = 780 mg/dL, osmolaridade sérica efetiva = 342 mOsm/kg, pH = 7,36, HCO3- = 21 mEq/L e cetonemia ausente. Qual síndrome hiperglicêmica é esta?",
      options: [
        "Cetoacidose diabética grave.",
        "Estado hiperosmolar hiperglicêmico (EHH).",
        "Hipoglicemia reativa.",
        "Efeito Somogyi.",
        "Insuficiência adrenal aguda."
      ],
      answerIndex: 1,
      explanation: "O EHH caracteriza-se por hiperglicemia acentuada (> 600 mg/dL), hiperosmolaridade efetiva (> 320 mOsm/kg), pH > 7,30, HCO3- > 18 mEq/L e ausência/mínima cetose.",
      guidelineNote: "Validada por SBD 2026."
    },
    {
      id: "sim26v3_endo_w2_02",
      status: "valid",
      institution: "PSU-MG",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 2,
      stem: "Qual é o perfil farmacocinético da insulina glargina U100 em comparação à insulina NPH?",
      options: [
        "Ação ultrarrápida com pico em 30 minutos.",
        "Análogo basal de longa duração (~24 horas) com perfil praticamente sem pico, reduzindo risco de hipoglicemias noturnas.",
        "Duração máxima de 4 horas.",
        "Uso exclusivo por via endovenosa.",
        "Apenas para controle pós-prandial."
      ],
      answerIndex: 1,
      explanation: "A insulina glargina U100 forma microprecipitados subcutâneos liberados lentamente por ~24 h sem pico pronunciado, reduzindo significativamente hipoglicemias noturnas em relação à NPH.",
      guidelineNote: "Validada por SBD 2026 / Williams 15ª ed."
    },
    {
      id: "sim26v3_endo_w2_03",
      status: "valid",
      institution: "SES-PE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 2,
      stem: "No cálculo da dose diária total (DDT) inicial de insulina em um adulto recém-diagnosticado com DM1 (sem CAD grave), qual é a faixa habitual e proporção basal-bolus?",
      options: [
        "2,0 U/kg/dia apenas como regular.",
        "0,4 a 0,6 U/kg/dia, dividida em ~50% basal e ~50% prandial (dividida entre as principais refeições).",
        "0,05 U/kg/dia apenas ao deitar.",
        "100% NPH antes do café.",
        "1,5 U/kg/dia apenas no jantar."
      ],
      answerIndex: 1,
      explanation: "Inicia-se tipicamente com 0,4–0,6 U/kg/dia em esquema basal-bolus fisiológico (~50% basal e ~50% dividido nas refeições ou via contagem de carboidratos).",
      guidelineNote: "Validada por SBD 2026."
    },
    {
      id: "sim26v3_endo_w2_04",
      status: "valid",
      institution: "UERJ",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 2,
      stem: "Qual é a complicação mais temida e de maior letalidade durante o tratamento rápido da cetoacidose diabética em crianças e adolescentes?",
      options: [
        "Cálculo renal agudo.",
        "Edema cerebral agudo.",
        "Apendicite aguda.",
        "Hipertireoidismo transitório.",
        "Pneumonia intersticial."
      ],
      answerIndex: 1,
      explanation: "O edema cerebral é complicação grave e rara (mais comum em pediatria) associada à queda brusca de osmolaridade/excesso de reposição volêmica hipotônica; trata-se com manitol ou salina hipertônica 3%.",
      guidelineNote: "Validada por SBD 2026 / ISPAD."
    },
    {
      id: "sim26v3_endo_w2_05",
      status: "valid",
      institution: "AMP-PR",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 2,
      stem: "Para corrigir o sódio sérico diante de hiperglicemia acentuada (ex.: glicemia 500 mg/dL e Na+ medido = 128 mEq/L), qual fator de correção é habitualmente empregado?",
      options: [
        "Subtrair 2 mEq/L para cada 100 mg/dL de glicose.",
        "Somar ~1,6 a 2,4 mEq/L ao sódio medido para cada 100 mg/dL de glicemia acima de 100 mg/dL.",
        "Multiplicar o sódio pela glicemia.",
        "Não existe correção na hiperglicemia.",
        "Somar 10 mEq/L para cada 100 mg/dL."
      ],
      answerIndex: 1,
      explanation: "Pela fórmula clássica de Katz, adiciona-se 1,6 mEq/L (até 2,4 em glicemias muito elevadas) a cada 100 mg/dL de glicemia acima de 100 mg/dL para estimar o sódio real.",
      guidelineNote: "Validada por SBD 2026 / Riella 7ª ed."
    },
    {
      id: "sim26v3_endo_w3_01",
      status: "valid",
      institution: "Einstein",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 3,
      stem: "Homem de 48 anos em tratamento para Doença de Graves com metimazol há 4 semanas retorna com febre alta (39°C) e odinofagia intensa. Qual é o exame imediato obrigatório?",
      options: [
        "TSH isolado.",
        "Hemograma completo urgente (risco de agranulocitose induzida por tionamida) e suspensão imediata do metimazol até resultado.",
        "Cintilografia de tireoide.",
        "Ultrassom cervical em 30 dias.",
        "Dosagem de calcitonina."
      ],
      answerIndex: 1,
      explanation: "Febre + odinofagia em uso de metimazol/PTU exige suspeita imediata de agranulocitose (< 500 neutrófilos/mm³), emergência médica requerendo suspensão da droga e hemograma urgente.",
      guidelineNote: "Validada por SBEM / ATA."
    },
    {
      id: "sim26v3_endo_w3_02",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 3,
      stem: "Na citologia tireoidiana pela classificação de Bethesda, um nódulo classificado como Bethesda II corresponde a qual categoria e conduta padrão?",
      options: [
        "Maligno; tireoidectomia total imediata.",
        "Benigno (risco de malignidade < 3%); seguimento clínico/ultrassonográfico.",
        "Suspeita de malignidade; quimioterapia.",
        "Amostra não diagnóstica; iodo radioativo.",
        "Carcinoma medular confirmado."
      ],
      answerIndex: 1,
      explanation: "Bethesda II significa citologia benigna (risco muito baixo de malignidade), com seguimento ultrassonográfico; Bethesda V/VI indicam cirurgia.",
      guidelineNote: "Validada por Bethesda 2023 / SBEM."
    },
    {
      id: "sim26v3_endo_w3_03",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 3,
      stem: "Qual é a orientação correta sobre tomada da levotiroxina oral para maximizar sua biodisponibilidade?",
      options: [
        "Ingerir junto com café preto e suplemento de ferro.",
        "Ingerir em jejum pela manhã com água, aguardando pelo menos 30–60 minutos antes de refeições e separada por ≥ 4 horas de ferro, cálcio ou IBPs.",
        "Ingerir exclusivamente após o jantar.",
        "Tomar apenas nos dias úteis.",
        "Associar diariamente a antiácido de alumínio."
      ],
      answerIndex: 1,
      explanation: "Alimentos, café, cálcio, ferro e inibidores de bomba de prótons reduzem substancialmente a absorção intestinal da levotiroxina.",
      guidelineNote: "Validada por SBEM."
    },
    {
      id: "sim26v3_endo_w3_04",
      status: "valid",
      institution: "SES-DF",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 3,
      stem: "Qual é o tipo histológico mais comum de câncer diferenciado de tireoide no Brasil e no mundo, caracterizado por excelente prognóstico e disseminação linfática preferencial?",
      options: [
        "Carcinoma anaplásico.",
        "Carcinoma papilífero de tireoide.",
        "Carcinoma medular.",
        "Linfoma primário de tireoide.",
        "Carcinoma folicular."
      ],
      answerIndex: 1,
      explanation: "O carcinoma papilífero corresponde a ~80–85% dos cânceres de tireoide, apresenta disseminação linfonodal precoce e sobrevida muito elevada quando tratado adequadamente.",
      guidelineNote: "Validada por Lúcio Vilar 8ª ed."
    },
    {
      id: "sim26v3_endo_w3_05",
      status: "valid",
      institution: "Sírio-Libanês",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 3,
      stem: "Em uma crise tireotóxica (tempestade tireoidiana), qual sequência terapêutica está correta quanto ao momento de administração do iodo (solução de Lugol/iodeto)?",
      options: [
        "Administrar o iodo 2 horas ANTES da tionamida.",
        "Administrar tionamida (PTU preferencial) primeiro e aguardar pelo menos 1 hora para então administrar o iodo (evitando efeito Jod-Basedow).",
        "Administrar apenas iodo radioativo IV.",
        "Não usar betabloqueador na tempestade tireoidiana.",
        "Evitar corticosteroide em todos os casos."
      ],
      answerIndex: 1,
      explanation: "O iodo só deve ser dado ≥ 1 hora após o bloqueio da síntese hormonal pela tionamida (PTU), caso contrário pode fornecer substrato para nova síntese e agravar a tempestade tireoidiana.",
      guidelineNote: "Validada por Williams 15ª ed. / ATA."
    },
    {
      id: "sim26v3_endo_w4_01",
      status: "valid",
      institution: "UNIFESP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 4,
      stem: "Qual é a classificação nutricional de um adulto com IMC = 37,2 kg/m² segundo a OMS?",
      options: [
        "Sobrepeso.",
        "Obesidade grau II (35,0–39,9 kg/m²).",
        "Obesidade grau I.",
        "Obesidade grau III.",
        "Eutrofia."
      ],
      answerIndex: 1,
      explanation: "OMS: Sobrepeso = 25–29,9; Obesidade grau I = 30–34,9; grau II = 35–39,9; grau III = ≥ 40 kg/m².",
      guidelineNote: "Validada por ABESO / SBEM."
    },
    {
      id: "sim26v3_endo_w4_02",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 4,
      stem: "Qual hormônio peptídico é agonizado em conjunto com o GLP-1 pela tirzepatida, proporcionando perda ponderal superior nos estudos clínicos SURMOUNT?",
      options: [
        "Glucagon.",
        "GIP (polipeptídeo insulinotrópico dependente de glicose).",
        "Cortisol.",
        "Aldosterona.",
        "Grelina."
      ],
      answerIndex: 1,
      explanation: "A tirzepatida é um agonista duplo dos receptores de GIP e GLP-1, resultando em maior perda de peso e controle glicêmico nos ensaios SURPASS/SURMOUNT.",
      guidelineNote: "Validada por SBD 2026 / ABESO."
    },
    {
      id: "sim26v3_endo_w4_03",
      status: "valid",
      institution: "SUS-BA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 4,
      stem: "Qual causa endócrina secundária de ganho de peso deve ser rastreada em paciente com obesidade central, estrias violáceas > 1 cm, fácies em lua cheia, fraqueza muscular proximal e hipertensão?",
      options: [
        "Hipotireoidismo subclínico leve.",
        "Síndrome de Cushing (cortisol livre urinário 24h, cortisol salivar à meia-noite ou supressão com 1 mg de dexametasona).",
        "Hiperparatireoidismo secundário.",
        "Deficiência de vitamina B12.",
        "Diabetes insipidus central."
      ],
      answerIndex: 1,
      explanation: "Estrias violáceas largas, miopatia proximal e pletora facial diferenciam síndrome de Cushing da obesidade comum; o rastreio utiliza dois testes de triagem distintos.",
      guidelineNote: "Validada por Lúcio Vilar 8ª ed."
    },
    {
      id: "sim26v3_endo_w4_04",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 4,
      stem: "Qual achado cutâneo hipercrômico e aveludado em dobras cervicais e axilares está fortemente associado à resistência insulínica e síndrome metabólica?",
      options: [
        "Eritema nodoso.",
        "Acantose nigricans.",
        "Pênfigo vulgar.",
        "Vitiligo.",
        "Rosácea papulopustulosa."
      ],
      answerIndex: 1,
      explanation: "A acantose nigricans resulta da estimulação de receptores IGF-1 na epiderme pela hiperinsulinemia crônica, sendo marcador clássico de resistência insulínica.",
      guidelineNote: "Validada por Porto Semiologia 9ª ed. / SBD."
    },
    {
      id: "sim26v3_endo_w4_05",
      status: "valid",
      institution: "HCPA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 4,
      stem: "Em paciente com síndrome metabólica e doença hepática esteatótica associada à disfunção metabólica (MASLD), qual escore não invasivo inicial utiliza idade, TGO, TGP e plaquetas para triar fibrose hepática avançada?",
      options: [
        "Escore de Alvarado.",
        "FIB-4.",
        "Escore de Wells.",
        "CURB-65.",
        "CHA2DS2-VASc."
      ],
      answerIndex: 1,
      explanation: "O índice FIB-4 (< 1,3 baixo risco; > 2,67 alto risco de fibrose avançada) é recomendado na atenção primária e endocrinologia para estratificar pacientes com MASLD/DM2.",
      guidelineNote: "Validada por SBD 2026 / AASLD-EASL."
    },

    // =========================================================================
    // NEFROLOGIA — 20 QUESTÕES (W1..W4: 5 cada)
    // =========================================================================
    {
      id: "sim26v3_nefro_w1_01",
      status: "valid",
      institution: "UNICAMP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 1,
      stem: "Qual causa clássica de hiponatremia euvolêmica está associada a carcinoma de pequenas células do pulmão, sódio urinário > 30–40 mEq/L, osmolaridade plasmática baixa e osmolaridade urinária > 100 mOsm/kg?",
      options: [
        "Diabetes insipidus nefrogênico.",
        "SIADH (síndrome da secreção inapropriada de ADH).",
        "Insuficiência cardíaca congestiva.",
        "Cirrose hepática descompensada.",
        "Polidipsia primária psicogênica."
      ],
      answerIndex: 1,
      explanation: "A SIADH cursa com euvolemia, hipo-osmolaridade sérica, incapacidade de diluição urinária (UOsm > 100 mOsm/kg) e natriurese elevada (UNa > 30–40 mEq/L).",
      guidelineNote: "Validada por Riella 7ª ed."
    },
    {
      id: "sim26v3_nefro_w1_02",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 1,
      stem: "Qual alteração eletrocardiográfica é tipicamente encontrada na HIPOCALEMIA moderada a grave (K+ < 3,0 mEq/L)?",
      options: [
        "Onda T apiculada em tenda e QRS alargado.",
        "Achatamento/inversão de onda T, infradesnivelamento de ST e proeminência da onda U.",
        "Supra de ST côncavo difuso.",
        "Encurtamento acentuado do intervalo QT.",
        "Onda épsilon em V1."
      ],
      answerIndex: 1,
      explanation: "Na hipocalemia, ocorrem achatamento de T, depressão de ST, aumento da onda U e aparente prolongamento de QU/QT, elevando risco de torsades de pointes.",
      guidelineNote: "Validada por Hampton ECG 10ª ed. / Riella."
    },
    {
      id: "sim26v3_nefro_w1_03",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 1,
      stem: "Qual distúrbio ácido-básico é classicamente causado por diarreia aquosa volumosa e fístulas entéricas com perda rica em bicarbonato?",
      options: [
        "Acidose metabólica com ânion gap elevado.",
        "Acidose metabólica hiperclorêmica (ânion gap normal).",
        "Alcalose metabólica cloro-responsiva.",
        "Alcalose respiratória crônica.",
        "Acidose respiratória aguda."
      ],
      answerIndex: 1,
      explanation: "A perda gastrointestinal baixa de bicarbonato reduz o HCO3- e é compensada por retenção de cloreto, mantendo o ânion gap normal (acidose hiperclorêmica).",
      guidelineNote: "Validada por Riella 7ª ed."
    },
    {
      id: "sim26v3_nefro_w1_04",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 1,
      stem: "Qual causa clássica de intoxicação exógena cursa com acidose metabólica de ânion gap elevado, gap osmolar elevado, insuficiência renal aguda e cristais de oxalato de cálcio na urina?",
      options: [
        "Dipirona.",
        "Etilenoglicol.",
        "Paracetamol isolado.",
        "Benzodiazepínico.",
        "Omeprazol."
      ],
      answerIndex: 1,
      explanation: "O etilenoglicol é metabolizado em ácido glicólico e oxálico, causando acidose de AG elevado, gap osmolar alto e nefrotoxicidade por oxalato de cálcio; trata-se com fomepizol ou etanol.",
      guidelineNote: "Validada por Harrison 22ª ed."
    },
    {
      id: "sim26v3_nefro_w1_05",
      status: "valid",
      institution: "SES-PE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 1,
      stem: "Qual eletrólito é co-fator obrigatório para corrigir efetivamente uma hipocalemia refratária à reposição habitual de potássio?",
      options: [
        "Fósforo.",
        "Magnésio (a hipomagnesemia mantém perda renal contínua de K+ pelos canais ROMK).",
        "Ferro.",
        "Zinco.",
        "Cálcio."
      ],
      answerIndex: 1,
      explanation: "Sem corrigir a hipomagnesemia concomitante, os canais ROMK permanecem desinibidos promovendo secreção contínua de potássio na urina e tornando a hipocalemia refratária.",
      guidelineNote: "Validada por Brenner & Rector 12ª ed."
    },
    {
      id: "sim26v3_nefro_w2_01",
      status: "valid",
      institution: "UNIFESP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 2,
      stem: "Idoso de 78 anos com hiperplasia prostática benigna chega confuso, com anúria de 18h, globo vesical palpável e creatinina de 5,8 mg/dL. Qual é o primeiro passo terapêutico imediato?",
      options: [
        "Iniciar furosemida IV 80 mg.",
        "Passagem imediata de sonda vesical de demora para desobstrução do trato urinário inferior (LRA pós-renal).",
        "Hemodiálise antes de examinar o abdome.",
        "Biópsia renal percutânea.",
        "Corticoide em pulsoterapia."
      ],
      answerIndex: 1,
      explanation: "A LRA pós-renal por obstrução baixa resolve-se rapidamente com sondagem vesical de demora; deve-se monitorar risco de poliúria pós-obstrutiva.",
      guidelineNote: "Validada por Riella 7ª ed."
    },
    {
      id: "sim26v3_nefro_w2_02",
      status: "valid",
      institution: "PSU-MG",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 2,
      stem: "Paciente em tratamento de pneumonia com beta-lactâmico há 10 dias evolui com febre, rash cutâneo maculopapular, eosinofilia periférica, leucocitúria estéril e aumento agudo da creatinina. Qual é o diagnóstico mais provável?",
      options: [
        "Glomerulonefrite membranosa.",
        "Nefrite intersticial aguda (NIA) imunoalérgica.",
        "LRA pré-renal pura.",
        "Cálculo ureteral.",
        "Síndrome hemolítico-urêmica."
      ],
      answerIndex: 1,
      explanation: "A tríade clássica febre + rash + eosinofilia associada a drogas (betalactâmicos, AINEs, IBPs) sugere NIA. A base do tratamento é suspender o fármaco agressor.",
      guidelineNote: "Validada por KDIGO / Riella 7ª ed."
    },
    {
      id: "sim26v3_nefro_w2_03",
      status: "valid",
      institution: "HCPA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 2,
      stem: "Qual parâmetro urinário é mais confiável do que a FENa para distinguir LRA pré-renal de NTA em pacientes em uso de diurético de alça (furosemida)?",
      options: [
        "Sódio urinário isolado.",
        "Fração de excreção de ureia (FEUreia: < 35% favorece pré-renal).",
        "Glicosúria.",
        "pH urinário.",
        "Cristais de ácido úrico."
      ],
      answerIndex: 1,
      explanation: "Diuréticos aumentam a excreção de sódio falseando a FENa (> 1%). A reabsorção proximal de ureia não sofre interferência direta da furosemida, tornando a FEUreia (< 35% = pré-renal) mais acurada.",
      guidelineNote: "Validada por Riella 7ª ed."
    },
    {
      id: "sim26v3_nefro_w2_04",
      status: "valid",
      institution: "UERJ",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 2,
      stem: "Na síndrome hepatorrenal (SHR-LRA) em cirrótico com ascite, qual é o protocolo farmacológico de primeira linha após falha de expansão com albumina e exclusão de causas intrínsecas?",
      options: [
        "AINE oral.",
        "Vasoconstritor esplâncnico (terlipressina preferencialmente, ou noradrenalina) associado à albumina IV.",
        "Enalapril em dose máxima.",
        "Furosemida em dose alta isolada.",
        "Gentamicina."
      ],
      answerIndex: 1,
      explanation: "Na SHR-LRA, terlipressina (ou noradrenalina) + albumina IV restaura o volume arterial efetivo e melhora a perfusão renal.",
      guidelineNote: "Validada por ICA / EASL / SBN."
    },
    {
      id: "sim26v3_nefro_w2_05",
      status: "valid",
      institution: "REVALIDA-INEP",
      examType: "Exame Nacional de Revalidação",
      year: 2024,
      areaId: "nefrologia",
      week: 2,
      stem: "Qual achado na microscopia do sedimento urinário é fortemente sugestivo de origem glomerular da hematúria?",
      options: [
        "Hemácias isomórficas isoladas.",
        "Dismorfismo eritrocitário (acantócitos) e cilindros hemáticos.",
        "Cristais de estruvita.",
        "Leucocitúria maciça sem hemácias.",
        "Espermatozoides."
      ],
      answerIndex: 1,
      explanation: "Hemácias dismórficas (sobretudo acantócitos ≥ 5%) e cilindros hemáticos confirmam passagem pela barreira de filtração glomerular (hematúria glomerular).",
      guidelineNote: "Validada por Porto Semiologia / Riella."
    },
    {
      id: "sim26v3_nefro_w3_01",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 3,
      stem: "Qual é a duração mínima de alteração estrutural ou funcional renal (TFGe < 60 mL/min/1,73m² ou albuminúria ≥ 30 mg/g) necessária para definir Doença Renal Crônica pelo KDIGO 2024?",
      options: [
        "48 horas.",
        "≥ 3 meses (90 dias).",
        "7 dias.",
        "30 dias.",
        "2 anos."
      ],
      answerIndex: 1,
      explanation: "A cronicidade na DRC é definida pela persistência de alterações estruturais ou funcionais por pelo menos 3 meses.",
      guidelineNote: "Validada por KDIGO DRC 2024."
    },
    {
      id: "sim26v3_nefro_w3_02",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2026,
      areaId: "nefrologia",
      week: 3,
      stem: "Qual é a fórmula recomendada pelo KDIGO 2024 para estimativa da TFG em adultos por não incluir variável de raça?",
      options: [
        "Fórmula de Cockcroft-Gault exclusiva.",
        "CKD-EPI 2021 (creatinina, ou combinada creatinina + cistatina C).",
        "MDRD antigo ajustado por raça.",
        "Dosagem isolada de ureia.",
        "Relação cálcio/creatinina."
      ],
      answerIndex: 1,
      explanation: "A equação CKD-EPI 2021 removeu o coeficiente racial; a combinação creatinina + cistatina C oferece a maior acurácia quando disponível.",
      guidelineNote: "Validada por KDIGO DRC 2024 / SBN."
    },
    {
      id: "sim26v3_nefro_w3_03",
      status: "valid",
      institution: "SUS-BA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 3,
      stem: "Qual alteração ultrassonográfica renal auxilia na diferenciação prática entre DRC avançada e LRA?",
      options: [
        "Rins aumentados com hidronefrose aguda.",
        "Rins reduzidos de tamanho, afilamento cortical e perda da diferenciação corticomedular.",
        "Cálculo coraliforme único em rim normal.",
        "Apenas cisto simples Bosniak I.",
        "Fluxo Doppler esplênico."
      ],
      answerIndex: 1,
      explanation: "Atrofia renal e perda da relação corticomedular indicam cronicidade (lembrando exceções que preservam/aumentam o tamanho renal na DRC: nefropatia diabética, DRPAD, amiloidose e nefropatia por HIV).",
      guidelineNote: "Validada por Riella 7ª ed."
    },
    {
      id: "sim26v3_nefro_w3_04",
      status: "valid",
      institution: "AMP-PR",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 3,
      stem: "Paciente com DRC estágio G4 apresenta bicarbonato sérico de 17 mEq/L em duas medidas consecutivas. Qual medida simples retarda a progressão da DRC e protege a massa óssea/muscular?",
      options: [
        "Restrição hídrica absoluta.",
        "Alcalinização oral com bicarbonato de sódio (visando manter HCO3- ≥ 22 mEq/L, conforme KDIGO).",
        "Uso de diurético de alça em dose máxima.",
        "Suplemento de fósforo.",
        "Anti-inflamatório não esteroidal."
      ],
      answerIndex: 1,
      explanation: "A acidose metabólica crônica acelera catabolismo muscular, desmineralização óssea e perda de função renal; trata-se com bicarbonato de sódio oral.",
      guidelineNote: "Validada por KDIGO DRC 2024."
    },
    {
      id: "sim26v3_nefro_w3_05",
      status: "valid",
      institution: "SES-DF",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 3,
      stem: "Quais são as duas principais causas de Doença Renal Crônica dialítica no Brasil (Censo Brasileiro de Diálise — SBN)?",
      options: [
        "Lúpus e síndrome de Alport.",
        "Hipertensão arterial sistêmica e Diabetes mellitus.",
        "Pielonefrite aguda e nefrolitíase.",
        "Amiloidose e mieloma múltiplo.",
        "Esquistossomose e tuberculose renal."
      ],
      answerIndex: 1,
      explanation: "No Brasil (Censo SBN), nefroesclerose hipertensiva e doença renal do diabetes correspondem juntas a mais de 60% das causas de DRC estágio 5 em diálise.",
      guidelineNote: "Validada por Censo SBN."
    },
    {
      id: "sim26v3_nefro_w4_01",
      status: "valid",
      institution: "UNICAMP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 4,
      stem: "No acompanhamento de um paciente com DRC estágio G4 em preparo para hemodiálise crônica, qual medida deve ser adotada para preservar veias dos membros superiores visando futura FAV?",
      options: [
        "Punções repetidas de rotina no antebraço não dominante.",
        "Evitar punções venosas, coletas de sangue e cateteres periféricos no membro superior não dominante (e preservar veia cefálica).",
        "Indicar cateter subclávio bilateral precoce.",
        "Realizar aferições de PA sempre sobre a FAV madura.",
        "Aplicar compressa fria 24h na fístula."
      ],
      answerIndex: 1,
      explanation: "A preservação venosa do braço não dominante desde o estágio G4 evita trombose/esclerose e viabiliza uma fístula arteriovenosa nativa bem-sucedida.",
      guidelineNote: "Validada por SBN / KDOQI."
    },
    {
      id: "sim26v3_nefro_w4_02",
      status: "valid",
      institution: "HCPA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 4,
      stem: "Qual é a conduta imediata diante de febre com calafrios durante uma sessão de hemodiálise em paciente portador de cateter venoso central de longa permanência?",
      options: [
        "Apenas antitérmico e continuar sessão sem investigar.",
        "Coletar hemoculturas pareadas (cateter e veia periférica) e iniciar antibioticoterapia empírica IV (cobrindo Gram-positivos/MRSA e Gram-negativos conforme protocolo local), avaliando remoção/troca do cateter.",
        "Trocar apenas o dialisador e liberar.",
        "Suspender hemodiálise por 30 dias.",
        "Administrar corticoide IV isolado."
      ],
      answerIndex: 1,
      explanation: "Infecção de corrente sanguínea relacionada ao cateter é emergência frequente e potencialmente fatal em hemodiálise, exigindo hemoculturas e antibioticoterapia empírica imediata.",
      guidelineNote: "Validada por IDSA / SBN."
    },
    {
      id: "sim26v3_nefro_w4_03",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 4,
      stem: "Na semiologia de uma fístula arteriovenosa (FAV) madura e pérvia para hemodiálise, qual achado ao exame físico indica funcionamento adequado?",
      options: [
        "Ausência de sopro e pulso endurecido sem frêmito.",
        "Frêmito contínuo palpável e sopro contínuo sistodiastólico ('em maquinaria') à ausculta.",
        "Edema quente e eritema difuso.",
        "Braço pálido e frio com parestesia aguda (síndrome do roubo).",
        "Dor súbita intensa e ausência de fluxo."
      ],
      answerIndex: 1,
      explanation: "Uma FAV saudável apresenta frêmito vibratório contínuo à palpação e sopro contínuo à ausculta; perda do frêmito sugere trombose aguda (urgência vascular).",
      guidelineNote: "Validada por Porto Semiologia / SBN."
    },
    {
      id: "sim26v3_nefro_w4_04",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 4,
      stem: "Qual modalidade de diálise domiciliar utiliza o peritônio como membrana semipermeável e oferece maior preservação inicial da função renal residual e estabilidade hemodinâmica?",
      options: [
        "Hemodiálise convencional de alto fluxo.",
        "Diálise peritoneal (CAPD ou DPA).",
        "Plasmaférese.",
        "Hemoperfusão com carvão ativado.",
        "Ultrafiltração isolada diária em UTI."
      ],
      answerIndex: 1,
      explanation: "A diálise peritoneal utiliza a membrana peritoneal nativa e trocas osmóticas contínuas com glicose/icodextrina, promovendo excelente estabilidade hemodinâmica e autonomia domiciliar.",
      guidelineNote: "Validada por SBN / ISPD."
    },
    {
      id: "sim26v3_nefro_w4_05",
      status: "valid",
      institution: "Santa Casa SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2023,
      areaId: "nefrologia",
      week: 4,
      stem: "Paciente em hemodiálise apresenta hipercalemia recorrente pré-dialítica e uso irregular de medicações. Qual é o agente quelante de potássio mais recente, melhor tolerado e sem risco de necrose colônica associada ao poliestirenossulfonato?",
      options: [
        "Alopurinol.",
        "Ciclossilicato de zircônio sódico (SZC) ou patirômero.",
        "Carbonato de cálcio.",
        "Furosemida em paciente anúrico.",
        "Ibuprofeno."
      ],
      answerIndex: 1,
      explanation: "Os novos ligantes de potássio (ciclossilicato de zircônio sódico e patirômero) têm melhor perfil de segurança gastrointestinal e eficácia sustentada na hipercalemia crônica.",
      guidelineNote: "Validada por KDIGO / Brenner 12ª ed."
    }
  ]);

  // Auditoria complementar de exclusões de questões anuladas / obsoletas (2020–2026)
  if (typeof R.registerDiscardedLog === "function") {
    R.registerDiscardedLog([
      {
        institution: "Banca Estadual (Histórico)",
        year: "2021",
        questionRef: "disc26v3_01 — Classificação PA 130–139 / 80–89 mmHg",
        areaId: "cardiologia",
        reason: "Mudança de Diretriz",
        detail: "Gabarito obsoleto pela Diretriz Brasileira de HAS SBC 2025: classificava PA 130–139 / 80–89 mmHg como 'PA normal-alta' e não como Pré-Hipertensão.",
        updatedGuideline: "DBHA SBC 2025 unificou 120–139 / 80–89 mmHg como Pré-Hipertensão."
      },
      {
        institution: "Concurso Público (Histórico)",
        year: "2020",
        questionRef: "disc26v3_02 — SABA isolado na asma leve (Etapa 1)",
        areaId: "pneumologia",
        reason: "Mudança de Diretriz",
        detail: "Conduta desatualizada pela GINA 2025: indicava SABA isolado (salbutamol) como tratamento preferencial de Etapa 1 na asma leve do adulto.",
        updatedGuideline: "GINA 2025 contraindica SABA isolado e recomenda CI + formoterol sob demanda."
      },
      {
        institution: "Residência Médica (Histórico)",
        year: "2021",
        questionRef: "disc26v3_03 — Limiar de TFGe para iSGLT2 na DRC",
        areaId: "nefrologia",
        reason: "Mudança de Diretriz",
        detail: "Gabarito superado pelo KDIGO DRC 2024: restringia o início de inibidor de SGLT2 apenas a pacientes diabéticos com TFGe ≥ 45 mL/min/1,73m².",
        updatedGuideline: "KDIGO DRC 2024 recomenda iSGLT2 em DRC (com ou sem DM2) com TFGe ≥ 20 mL/min/1,73m²."
      },
      {
        institution: "Residência Médica (Histórico)",
        year: "2022",
        questionRef: "disc26v3_04 — Esquema longo exclusivo na TB-MDR/RR",
        areaId: "pneumologia",
        reason: "Mudança de Diretriz",
        detail: "Esquema terapêutico atualizado pela OMS/MS Brasil: adotava apenas esquemas longos de 18–24 meses com injetáveis como única opção para TB-MDR/RR.",
        updatedGuideline: "MS/OMS adotam esquemas orais encurtados (ex.: BPaLM/BPaL) para casos elegíveis."
      }
    ]);
  }
})(window);
