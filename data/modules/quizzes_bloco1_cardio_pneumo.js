/**
 * quizzes_bloco1_cardio_pneumo.js — Extensão OCP (10 questões/semana em Cardio e Pneumo)
 * Adiciona 9 questões em cada semana de Cardiologia (36) e Pneumologia (36),
 * totalizando 40 questões em Cardiologia e 40 em Pneumologia para revisão diária (Seg-Sex).
 */
(function (global) {
  "use strict";
  const R = global.StudyRoadmap;
  if (!R) return;

  // ==================== CARDIOLOGIA SEMANA 1 (+9 = 10) ====================
  R.registerQuizQuestions("cardiologia", 1, [
    {
      stem: "Segundo a Diretriz Brasileira de Hipertensão Arterial 2025, um adulto com PA de consultório de 116 × 74 mmHg é classificado como:",
      options: ["Pré-hipertensão.", "Pressão arterial normal.", "Hipertensão estágio 1.", "Hipotensão leve."],
      answerIndex: 1,
      explanation: "Pressão normal na DBHA 2025 é definida por PAS < 120 mmHg E PAD < 80 mmHg.",
      source: "DBHA SBC 2025",
    },
    {
      stem: "Qual é a meta pressórica geral recomendada pela Diretriz Brasileira de Hipertensão Arterial 2025 para a maioria dos adultos hipertensos (incluindo baixo/médio risco CV)?",
      options: ["< 140/90 mmHg.", "< 130/80 mmHg.", "< 150/90 mmHg.", "< 110/70 mmHg."],
      answerIndex: 1,
      explanation: "A DBHA 2025 padronizou a meta geral em < 130/80 mmHg, respeitando a tolerabilidade individual.",
      source: "DBHA SBC 2025",
    },
    {
      stem: "Na técnica correta de aferição da PA em consultório (Porto & Porto / SBC), qual posição deve ter o membro superior do paciente?",
      options: [
        "Pendente ao longo do corpo.",
        "Apoiado na altura do coração (nível do átrio direito / 4º espaço intercostal).",
        "Elevado acima da cabeça.",
        "Cruzado sobre o abdome.",
      ],
      answerIndex: 1,
      explanation: "Braço abaixo do coração superestima a PA (~8 mmHg a cada 10 cm); braço acima subestima.",
      source: "Porto & Porto 9ª ed. / SBC",
    },
    {
      stem: "Qual associação farmacológica é formalmente CONTRAINDICADA no tratamento da hipertensão arterial?",
      options: [
        "iECA + Anlodipino.",
        "BRA + Hidroclorotiazida.",
        "iECA + BRA associados no mesmo esquema.",
        "BRA + Clortalidona + Anlodipino.",
      ],
      answerIndex: 2,
      explanation: "O duplo bloqueio do SRAA (iECA + BRA) aumenta hipercalemia e LRA sem benefício cardiovascular.",
      source: "DBHA SBC 2025",
    },
    {
      stem: "Paciente com PA = 132 × 84 mmHg no consultório, mas MAPA com média de vigília = 144 × 92 mmHg e média 24h = 140 × 88 mmHg. Qual o fenótipo?",
      options: [
        "Hipertensão do avental branco.",
        "Hipertensão mascarada.",
        "Normotensão verdadeira.",
        "Pseudocrise hipertensiva.",
      ],
      answerIndex: 1,
      explanation: "PA normal no consultório (< 140/90) com PA elevada fora dele (MAPA/MRPA) define Hipertensão Mascarada.",
      source: "DBHA SBC 2025",
    },
    {
      stem: "Qual diurético tiazídico-símile tem maior potência anti-hipertensiva e meia-vida prolongada em ensaios cardiovasculares?",
      options: ["Furosemida.", "Clortalidona (ou Indapamida).", "Amilorida.", "Acetazolamida."],
      answerIndex: 1,
      explanation: "Clortalidona e indapamida possuem meia-vida mais longa e maior evidência de redução de eventos CV.",
      source: "Braunwald 13ª ed. / SBC",
    },
    {
      stem: "Mulher de 31 anos com HAS resistente e sopro sisto-diastólico em região epigástrica/flanco direito tem suspeita de estenose de artéria renal por displasia fibromuscular. Qual classe piora agudamente a TFG na estenose bilateral?",
      options: ["Anlodipino.", "iECA / BRA.", "Clonidina.", "Hidralazina."],
      answerIndex: 1,
      explanation: "iECA/BRA dilatam a arteríola eferente e derrubam a pressão de filtração glomerular na estenose bilateral ou de rim único.",
      source: "SBC / Riella 7ª ed.",
    },
    {
      stem: "Qual é o 4º fármaco preferencial a ser acrescentado na hipertensão arterial resistente após otimizar iECA/BRA + BCC + tiazídico?",
      options: ["Propranolol.", "Espironolactona.", "Metildopa.", "Minoxidil."],
      answerIndex: 1,
      explanation: "Espironolactona (estudo PATHWAY-2) é o 4º fármaco de maior eficácia na HAS resistente.",
      source: "DBHA SBC 2025",
    },
    {
      stem: "Qual é a recomendação diária máxima de sódio na dieta para prevenção e controle da HAS segundo a SBC?",
      options: ["< 2 g/dia de sódio (~5 g de cloreto de sódio/sal).", "< 6 g/dia de sódio.", "< 10 g/dia de sódio.", "Isenção absoluta (0 mg/dia)."],
      answerIndex: 0,
      explanation: "Recomenda-se ingestão de sódio inferior a 2 g/dia (equivalente a ~5 g de sal de cozinha).",
      source: "DBHA SBC 2025",
    },
  ]);

  // ==================== CARDIOLOGIA SEMANA 2 (+9 = 10) ====================
  R.registerQuizQuestions("cardiologia", 2, [
    {
      stem: "Qual parâmetro clínico diferencia uma Emergência Hipertensiva de uma Urgência Hipertensiva?",
      options: [
        "PAS obrigatoriamente > 220 mmHg.",
        "Presença de lesão aguda e progressiva de órgão-alvo (LOA).",
        "Idade superior a 70 anos.",
        "História prévia de diabetes mellitus.",
      ],
      answerIndex: 1,
      explanation: "A presença de LOA aguda (SCA, EAP, AVC, dissecção aórtica, encefalopatia, eclâmpsia) define Emergência Hipertensiva.",
      source: "SBC / SOCESP",
    },
    {
      stem: "Qual fármaco deve ser EVITADO na Urgência Hipertensiva pelo risco de queda brusca e imprevisível da PA e isquemia?",
      options: ["Captopril VO.", "Clonidina VO.", "Nifedipino de liberação rápida sublingual.", "Anlodipino VO."],
      answerIndex: 2,
      explanation: "Nifedipino sublingual é proscrito na crise hipertensiva por causar hipotensão abrupta e eventos isquêmicos.",
      source: "SBC",
    },
    {
      stem: "Na encefalopatia hipertensiva sem outras exceções, qual a meta de redução da PAM na 1ª hora?",
      options: ["50% em 15 minutos.", "No máximo 20% a 25% na 1ª hora.", "Normalizar para 110×70 mmHg imediatamente.", "Não reduzir antes de 24 horas."],
      answerIndex: 1,
      explanation: "Reduções maiores que 25% na 1ª hora rompem a autorregulação cerebral e causam isquemia.",
      source: "Braunwald 13ª ed. / SBC",
    },
    {
      stem: "Na dissecção aguda de aorta, qual o motivo de iniciar betabloqueador EV ANTES do nitroprussiato de sódio?",
      options: [
        "O betabloqueador dilata as coronárias antes.",
        "Evitar taquicardia reflexa e aumento da força de cisalhamento (dP/dt) na parede aórtica causados pelo vasodilatador.",
        "Prevenir hipocalemia.",
        "Aumentar a PA diastólica.",
      ],
      answerIndex: 1,
      explanation: "Vasodilatação isolada ativa reflexo simpático, eleva FC e contratilidade, agravando a propagação da dissecção.",
      source: "SOCESP 4ª ed.",
    },
    {
      stem: "Qual fármaco EV é preferencial na emergência hipertensiva associada à Síndrome Coronariana Aguda (isquemia miocárdica)?",
      options: ["Hidralazina EV.", "Nitroglicerina EV.", "Diazóxido.", "Metildopa."],
      answerIndex: 1,
      explanation: "A nitroglicerina promove venodilatação e dilatação coronariana sem causar roubo coronariano.",
      source: "SBC / Braunwald",
    },
    {
      stem: "Qual toxicidade pode ocorrer com infusão prolongada (> 48–72h) ou em altas doses de Nitroprussiato de Sódio (especialmente na DRC)?",
      options: ["Intoxicação por cianeto e tiocianato.", "Hipercalcemia aguda.", "Fibrose pulmonar imediata.", "Ototoxicidade irreversível."],
      answerIndex: 0,
      explanation: "O metabolismo do nitroprussiato libera cianeto, convertido em tiocianato (excreção renal).",
      source: "Braunwald 13ª ed.",
    },
    {
      stem: "Gestante com 32 semanas apresenta PA = 174 × 112 mmHg, escotomas cintilantes e dor epigástrica em barra. Além de anti-hipertensivo (hidralazina EV ou nifedipino VO), qual droga previne eclâmpsia?",
      options: ["Diazepam EV.", "Sulfato de magnésio (MgSO₄).", "Fenitoína profilática.", "Enalapril EV."],
      answerIndex: 1,
      explanation: "Sulfato de magnésio é o fármaco de escolha para prevenção e tratamento das convulsões na pré-eclâmpsia grave/eclâmpsia; iECA/BRA são teratogênicos.",
      source: "SBC",
    },
    {
      stem: "Paciente com AVC isquêmico agudo há 4 horas, SEM indicação de trombólise ou trombectomia, apresenta PA = 196 × 104 mmHg. Qual a conduta quanto à PA?",
      options: [
        "Reduzir imediatamente com nitroprussiato para < 140/90.",
        "Manter conduta expectante (hipertensão permissiva), tratando apenas se PA ≥ 220/120 mmHg ou outra LOA.",
        "Administrar nifedipino SL.",
        "Iniciar esmolol até PAS 100 mmHg.",
      ],
      answerIndex: 1,
      explanation: "Sem trombólise, reduz-se a PA no AVCI apenas se ≥ 220/120 mmHg (redução cautelosa de ~15% em 24h) para preservar a penumbra isquêmica.",
      source: "SBC",
    },
    {
      stem: "Na hipertensão acelerada-maligna, qual achado típico no exame de fundo de olho (Keith-Wagener-Barker)?",
      options: [
        "Apenas estreitamento arteriolar leve (grau I).",
        "Hemorragias retinianas, exsudatos algodonosos (grau III) e/ou papiledema (grau IV).",
        "Drusas maculares isoladas.",
        "Descolamento regmatogênico.",
      ],
      answerIndex: 1,
      explanation: "Retinopatia graus III e IV (hemorragias/exsudatos/papiledema) definem lesão aguda microvascular da HAS maligna.",
      source: "Porto & Porto 9ª ed.",
    },
  ]);

  // ==================== CARDIOLOGIA SEMANA 3 (+9 = 10) ====================
  R.registerQuizQuestions("cardiologia", 3, [
    {
      stem: "Segundo o escore clínico de Diamond-Forrester, a angina típica exige a presença de quantas das 3 características (dor retroesternal, desencadeada por esforço/estresse, alívio com repouso/nitrato)?",
      options: ["1 de 3.", "2 de 3.", "3 de 3.", "Apenas dor epigástrica em repouso."],
      answerIndex: 2,
      explanation: "Angina típica = todas as 3 características; atípica = 2 de 3; dor não anginosa = ≤ 1.",
      source: "Diretriz SCC SBC 2025",
    },
    {
      stem: "Qual o intervalo PR normal no eletrocardiograma de 12 derivações (Hampton / SBC 2022)?",
      options: ["40 a 80 ms.", "120 a 200 ms (3 a 5 quadradinhos).", "220 a 300 ms.", "> 320 ms."],
      answerIndex: 1,
      explanation: "Intervalo PR normal varia de 120 a 200 ms (0,12 a 0,20 s). > 200 ms define BAV de 1º grau.",
      source: "ECG Fácil Hampton 10ª ed. / SBC 2022",
    },
    {
      stem: "Em um homem de 55 anos com dor torácica aguda, qual a magnitude mínima de supradesnivelamento do ponto J em V2 e V3 para critérios de IAMCSST?",
      options: ["≥ 0,5 mm.", "≥ 1,0 mm.", "≥ 2,0 mm (em homens ≥ 40 anos).", "≥ 5,0 mm."],
      answerIndex: 2,
      explanation: "Em V2–V3 o critério é ≥ 2,0 mm em homens ≥ 40a (≥ 2,5 mm em < 40a; ≥ 1,5 mm em mulheres); nas demais derivações é ≥ 1,0 mm.",
      source: "Diretriz Laudos ECG SBC 2022",
    },
    {
      stem: "Supradesnivelamento de ST em DI, aVL, V5 e V6 localiza a isquemia em qual parede miocárdica?",
      options: ["Parede inferior.", "Parede lateral (alta e baixa).", "Parede septal isolada.", "Ventrículo direito."],
      answerIndex: 1,
      explanation: "DI e aVL representam parede lateral alta; V5 e V6 representam parede lateral baixa (artéria circunflexa ou diagonal).",
      source: "ECG Fácil Hampton 10ª ed.",
    },
    {
      stem: "Qual o alvo de tempo porta-ECG recomendado na admissão de todo paciente com dor torácica sugestiva de SCA?",
      options: ["Até 60 minutos.", "Até 10 minutos.", "Até 3 horas.", "Somente após resultado da troponina."],
      answerIndex: 1,
      explanation: "O ECG de 12 derivações deve ser realizado e interpretado em até 10 minutos da chegada ao pronto-socorro.",
      source: "Braunwald 13ª ed. / SBC",
    },
    {
      stem: "Quando deve ser administrado oxigênio suplementar ao paciente com infarto agudo do miocárdio sem complicações?",
      options: [
        "Em 100% dos pacientes com dor torácica.",
        "Somente quando SatO₂ < 90% (ou sinais de insuficiência respiratória).",
        "Apenas se PAS > 160 mmHg.",
        "Nunca usar oxigênio no IAM.",
      ],
      answerIndex: 1,
      explanation: "Hiperóxia em normoxêmicos pode aumentar resistência vascular coronariana; O₂ só é indicado se SatO₂ < 90%.",
      source: "Braunwald 13ª ed.",
    },
    {
      stem: "Qual é o tempo máximo aceitável desde o diagnóstico de IAMCSST para optar por angioplastia primária (em centro sem hemodinâmica que exija transferência) antes de preferir fibrinólise?",
      options: ["30 minutos.", "120 minutos.", "6 horas.", "24 horas."],
      answerIndex: 1,
      explanation: "Se o tempo esperado até a ICP primária ultrapassar 120 minutos (e não houver contraindicações), deve-se realizar fibrinólise imediata (porta-agulha ≤ 30 min).",
      source: "SBC / Braunwald 13ª ed.",
    },
    {
      stem: "Qual é uma contraindicação ABSOLUTA à terapia fibrinolítica no IAMCSST?",
      options: [
        "Idade de 72 anos.",
        "Qualquer sangramento intracraniano prévio na vida ou AVC isquêmico nos últimos 3–6 meses.",
        "Hipertensão controlada em tratamento.",
        "Diabetes mellitus tipo 2.",
      ],
      answerIndex: 1,
      explanation: "Hemorragia intracraniana prévia, AVCI recente (< 3–6 meses), neoplasia/MAV intracraniana, sangramento ativo ou suspeita de dissecção aórtica são contraindicações absolutas.",
      source: "Braunwald 13ª ed.",
    },
    {
      stem: "Qual exame diferencia IAM sem supra de ST (IAMSSST) de Angina Instável?",
      options: [
        "Radiografia de tórax.",
        "Curva de troponina (elevada com subida/queda no IAMSSST e normal na angina instável).",
        "D-dímero.",
        "Dosagem de BNP.",
      ],
      answerIndex: 1,
      explanation: "Ambas cursam sem supra persistente de ST; a necrose miocárdica detectada pela troponina caracteriza o IAMSSST.",
      source: "SOCESP 4ª ed.",
    },
  ]);

  // ==================== CARDIOLOGIA SEMANA 4 (+9 = 10) ====================
  R.registerQuizQuestions("cardiologia", 4, [
    {
      stem: "Pela Diretriz Brasileira de Insuficiência Cardíaca 2026 (SBC), quais são os valores de FEVE que definem ICFEr, ICFElr e ICFEp, respectivamente?",
      options: [
        "≤ 35%, 36–45%, > 45%.",
        "≤ 40%, 41–49%, ≥ 50%.",
        "< 50%, 50–55%, > 55%.",
        "≤ 30%, 31–40%, > 40%.",
      ],
      answerIndex: 1,
      explanation: "ICFEr: FEVE ≤ 40%; IC com FE levemente reduzida (ICFElr): 41–49%; ICFEp: FEVE ≥ 50%.",
      source: "Diretriz Brasileira de IC 2026 (SBC)",
    },
    {
      stem: "Qual betabloqueador NÃO possui comprovação de redução de mortalidade na ICFEr?",
      options: ["Carvedilol.", "Bisoprolol.", "Succinato de metoprolol.", "Atenolol."],
      answerIndex: 3,
      explanation: "Apenas carvedilol, bisoprolol, succinato de metoprolol (e nebivolol em idosos ≥ 70a) têm benefício prognóstico comprovado na ICFEr.",
      source: "Diretriz Brasileira de IC 2026 (SBC)",
    },
    {
      stem: "Qual diurético alivia congestão pulmonar e edema periférico na IC, porém NÃO reduz mortalidade isoladamente?",
      options: ["Espironolactona.", "Furosemida.", "Dapagliflozina.", "Sacubitril/valsartana."],
      answerIndex: 1,
      explanation: "Diuréticos de alça (furosemida) são essenciais para controle de volemia/sintomas congestivos, mas não são modificadores de sobrevida.",
      source: "Diretriz Brasileira de IC 2026 (SBC)",
    },
    {
      stem: "Em paciente com ICFEr que não tolera iECA/BRA por insuficiência renal avançada ou hipercalemia grave, qual combinação vasodilatadora reduz mortalidade como alternativa?",
      options: [
        "Verapamil + Diltiazem.",
        "Hidralazina + Dinitrato de isossorbida.",
        "Atenolol + Clonidina.",
        "Furosemida + Hidroclorotiazida.",
      ],
      answerIndex: 1,
      explanation: "Hidralazina + nitrato reduz mortalidade na ICFEr (estudo V-HeFT / A-HeFT) sendo alternativa quando iECA/BRA/INRA são contraindicados.",
      source: "Braunwald 13ª ed. / SBC",
    },
    {
      stem: "Quando NÃO se deve iniciar betabloqueador em paciente com ICFEr?",
      options: [
        "Quando o paciente está compensado e euvolêmico em ambulatório.",
        "Durante choque cardiogênico, edema agudo congestivo grave instável ou bradicardia sintomática.",
        "Em pacientes diabéticos.",
        "Em pacientes hipertensos.",
      ],
      answerIndex: 1,
      explanation: "Betabloqueador deve ser iniciado após compensação clínica (euvolêmico, sem hipoperfusão ou congestão aguda grave).",
      source: "Diretriz Brasileira de IC 2026 (SBC)",
    },
    {
      stem: "Paciente com ICFEr prévia (FEVE era 28%) recebe os 4 pilares e evolui com FEVE = 48% e assintomático. Qual a conduta correta quanto às medicações?",
      options: [
        "Suspender todas as drogas por 'cura' da insuficiência cardíaca.",
        "Manter os 4 pilares indefinidamente (IC com FEVE melhorada), pois a suspensão leva à recaída clínica e queda da FEVE.",
        "Suspender o iSGLT2 e o betabloqueador.",
        "Trocar por anlodipino isolado.",
      ],
      answerIndex: 1,
      explanation: "Estudo TRED-HF e diretrizes SBC 2026 reforçam que suspender terapia na IC com FEVE recuperada/melhorada provoca alta taxa de recaída.",
      source: "Diretriz Brasileira de IC 2026 (SBC)",
    },
    {
      stem: "Qual é o exame de imagem padrão-ouro para confirmação diagnóstica, medida da FEVE e avaliação estrutural na suspeita de IC?",
      options: [
        "Radiografia simples de tórax.",
        "Ecocardiograma transtorácico (ETT).",
        "Eletrocardiograma isolado.",
        "Cintilografia pulmonar.",
      ],
      answerIndex: 1,
      explanation: "O ecocardiograma transtorácico define FEVE, função diastólica, valvopatias e alterações segmentares.",
      source: "Diretriz Brasileira de IC 2026 (SBC)",
    },
    {
      stem: "Na ICFEr com FEVE ≤ 35% apesar de ≥ 3 meses de terapia médica otimizada, qual critério eletrocardiográfico indica Terapia de Ressincronização Cardíaca (TRC)?",
      options: [
        "QRS estreito (< 100 ms).",
        "Bloqueio de ramo esquerdo (BRE) com QRS ≥ 150 ms.",
        "Bloqueio de ramo direito isolado com QRS 110 ms.",
        "Onda T invertida em V1 isolada.",
      ],
      answerIndex: 1,
      explanation: "BRE típico com QRS ≥ 150 ms e FEVE ≤ 35% em ritmo sinusal tem indicação Classe I de TRC.",
      source: "Diretriz Brasileira de IC 2026 (SBC)",
    },
    {
      stem: "Qual alteração semiológica é mais específica de sobrecarga ventricular esquerda descompensada / enchimento ventricular rápido na ICFEr?",
      options: ["Desdobramento fisiológico de B2.", "Presença de terceira bulha (B3 — galope protodiastólico).", "Atrito pleural.", "Sopro inocente."],
      answerIndex: 1,
      explanation: "A terceira bulha (B3) tem alta especificidade para disfunção sistólica e elevação de pressões de enchimento na IC.",
      source: "Porto & Porto 9ª ed.",
    },
  ]);

  // ==================== PNEUMOLOGIA SEMANA 1 (+9 = 10) ====================
  R.registerQuizQuestions("pneumologia", 1, [
    {
      stem: "Por que medidas ambientais isoladas (como retirar tapetes e cortinas) são insuficientes no tratamento da asma?",
      options: [
        "Porque ácaros não existem em ambientes domésticos.",
        "Porque a asma possui múltiplos fenótipos inflamatórios (T2-high, eosinofílica tardia, ocupacional, associada à obesidade) e exige controle farmacológico anti-inflamatório adequado.",
        "Porque apenas antibióticos tratam a asma.",
        "Porque corticoide inalatório não atua nas vias aéreas.",
      ],
      answerIndex: 1,
      explanation: "A inflamação brônquica crônica e a heterogeneidade fenotípica exigem terapia controladora (CI), não podendo depender apenas de controle ambiental.",
      source: "SBPT Asma 2020 / GINA",
    },
    {
      stem: "Qual broncodilatador LABA pode ser usado como medicação de alívio (em associação fixa com corticoide inalatório — MART) devido ao seu rápido início de ação?",
      options: ["Salmeterol.", "Formoterol.", "Tiotrópio.", "Vilanterol."],
      answerIndex: 1,
      explanation: "O formoterol tem início de ação rápido (1–3 min) associado a efeito prolongado (~12h), permitindo uso tanto de manutenção quanto de alívio.",
      source: "GINA / SBPT Asma",
    },
    {
      stem: "Na atualização ATS/ERS-SBPT 2024 de Espirometria, qual o critério moderno de resposta significativa ao broncodilatador?",
      options: [
        "Aumento > 10% do valor PREVISTO de VEF₁ ou CVF.",
        "Aumento de 2% apenas do PFE.",
        "Redução de 20% da CVF.",
        "Aumento de 50 mL no VEF₁.",
      ],
      answerIndex: 0,
      explanation: "As recomendações de espirometria SBPT 2024 (alinhadas à ATS/ERS) adotaram aumento > 10% do valor previsto no VEF₁ ou CVF (o critério clássico ≥ 12% e ≥ 200 mL também segue conhecido).",
      source: "SBPT Espirometria 2024",
    },
    {
      stem: "Antes de diagnosticar 'asma grave refratária' e iniciar imunobiológico na Etapa 5, quais fatores devem ser obrigatoriamente verificados?",
      options: [
        "Apenas dosar IgE total.",
        "Adesão ao tratamento, técnica inalatória correta, exposição a gatilhos e diagnósticos diferenciais/comorbidades.",
        "Trocar direto para teofilina oral.",
        "Suspender o corticoide inalatório por 3 meses.",
      ],
      answerIndex: 1,
      explanation: "A maioria dos casos de 'asma de difícil controle' decorre de má adesão, técnica inalatória incorreta ou comorbidades não tratadas.",
      source: "SBPT Asma Grave 2021",
    },
    {
      stem: "Qual imunobiológico atua bloqueando diretamente a IgE circulante na asma alérgica grave?",
      options: ["Mepolizumabe.", "Omalizumabe.", "Benralizumabe.", "Dupilumabe."],
      answerIndex: 1,
      explanation: "Omalizumabe é anti-IgE; mepolizumabe é anti-IL5; benralizumabe é anti-IL5Rα; dupilumabe é anti-IL4Rα.",
      source: "SBPT Asma Grave 2021",
    },
    {
      stem: "Na crise asmática grave no pronto-socorro, quando deve ser administrado o corticoide sistêmico?",
      options: [
        "Somente na alta hospitalar.",
        "Precocemente (idealmente na 1ª hora de atendimento, ex.: prednisona/prednisolona 40–50 mg VO ou hidrocortisona/metilprednisolona EV).",
        "Apenas após 24 horas de observação.",
        "É contraindicado na crise aguda.",
      ],
      answerIndex: 1,
      explanation: "O corticoide sistêmico precoce reduz gravidade, internações e recorrência precoce; seu efeito anti-inflamatório inicia em ~4–6 horas.",
      source: "SBPT Asma / GINA",
    },
    {
      stem: "Durante uma crise asmática grave, paciente previamente taquipneico e agitado passa a apresentar sonolência, murmúrio vesicular abolido ('tórax silencioso') e PaCO₂ = 44 mmHg. O que isso indica?",
      options: [
        "Melhora espontânea da crise.",
        "Fadiga muscular iminente e falência ventilatória (PaCO₂ deveria estar baixa na hiperventilação!).",
        "Resposta excelente ao salbutamol.",
        "Alcalose respiratória benigna.",
      ],
      answerIndex: 1,
      explanation: "Na crise asmática espera-se hipocapnia por hiperventilação; PaCO₂ normal ou elevada indica exaustão respiratória iminente.",
      source: "Murray & Nadel 7ª ed.",
    },
    {
      stem: "Qual anticolinérgico de curta ação é associado ao salbutamol nas crises asmáticas moderadas a graves na emergência?",
      options: ["Tiotrópio.", "Brometo de ipratrópio.", "Umeclidínio.", "Glicopirrônio."],
      answerIndex: 1,
      explanation: "Ipratrópio associado ao SABA nas primeiras horas reduz necessidade de hospitalização em crises moderadas/graves.",
      source: "GINA / SBPT",
    },
    {
      stem: "Na asma induzida por exercício, qual conduta medicamentosa antes da atividade física (além do tratamento controlador de base) ajuda a prevenir broncoespasmo?",
      options: [
        "CI + formoterol em dose baixa (ou SABA se em uso de controlador diário) 10–15 min antes do exercício.",
        "Furosemida pré-treino.",
        "Suspender qualquer exercício físico para o resto da vida.",
        "Amoxicilina profilática.",
      ],
      answerIndex: 0,
      explanation: "Uso de CI-formoterol pré-exercício previne broncoconstrição induzida por exercício mantendo controle inflamatório.",
      source: "GINA 2024/2025",
    },
  ]);

  // ==================== PNEUMOLOGIA SEMANA 2 (+9 = 10) ====================
  R.registerQuizQuestions("pneumologia", 2, [
    {
      stem: "Qual é o critério espirométrico obrigatório para confirmar o diagnóstico de DPOC?",
      options: [
        "VEF₁/CVF < 0,70 apenas antes do broncodilatador.",
        "Relação VEF₁/CVF pós-broncodilatador < 0,70.",
        "CVF reduzida com VEF₁/CVF = 0,88.",
        "Apenas radiografia de tórax com retificação diafragmática.",
      ],
      answerIndex: 1,
      explanation: "A limitação persistente ao fluxo aéreo é confirmada pela relação VEF₁/CVF < 0,70 APÓS broncodilatador.",
      source: "GOLD 2024/2025",
    },
    {
      stem: "Um fumante consome 30 cigarros por dia durante 30 anos. Qual é sua carga tabágica em maços-ano?",
      options: ["15 maços-ano.", "30 maços-ano.", "45 maços-ano.", "90 maços-ano."],
      answerIndex: 2,
      explanation: "(30 cigarros / 20 por maço) × 30 anos = 1,5 × 30 = 45 maços-ano.",
      source: "Porto & Porto 9ª ed.",
    },
    {
      stem: "Na classificação GOLD ABE, paciente com DPOC que teve 2 exacerbações moderadas (tratadas com corticoide/ATB ambulatorialmente) no último ano pertence a qual grupo?",
      options: ["Grupo A.", "Grupo B.", "Grupo E.", "Grupo C."],
      answerIndex: 2,
      explanation: "Grupo E engloba pacientes com ≥ 2 exacerbações moderadas OU ≥ 1 hospitalização por exacerbação no último ano.",
      source: "GOLD 2024/2025",
    },
    {
      stem: "Qual é a terapia inalatória inicial recomendada pelo GOLD 2024/2025 para o Grupo B (muitos sintomas: mMRC ≥ 2 ou CAT ≥ 10, sem exacerbações frequentes)?",
      options: [
        "Corticoide inalatório isolado.",
        "Dupla broncodilatação: LABA + LAMA.",
        "Salbutamol SOS isolado.",
        "Prednisona VO diária.",
      ],
      answerIndex: 1,
      explanation: "Para o Grupo B, o tratamento inicial padrão passou a ser a associação LABA + LAMA (superior à monoterapia no controle de sintomas).",
      source: "GOLD 2024/2025",
    },
    {
      stem: "Na espirometria, qual aspecto típico da alça fluxo-volume caracteriza um distúrbio ventilatório obstrutivo (DPOC/Asma)?",
      options: [
        "Curva estreita e alta ('em torre').",
        "Concavidade voltada para cima no ramo expiratório ('aspecto em colher') com redução do pico de fluxo.",
        "Achatamento retangular inspiratório e expiratório (obstrução fixa de via aérea central).",
        "Aumento isolado da CVF.",
      ],
      answerIndex: 1,
      explanation: "A limitação ao fluxo aéreo gera queda precoce dos fluxos mesoterminais, criando o aspecto côncavo característico no ramo expiratório.",
      source: "SBPT Espirometria 2024",
    },
    {
      stem: "Por que NÃO se deve usar corticoide inalatório (CI) em monoterapia na DPOC?",
      options: [
        "Porque causa broncoespasmo paradoxal em 100% dos casos.",
        "Porque não reduz mortalidade isoladamente e aumenta significativamente o risco de pneumonias (especialmente se eosinófilos < 100).",
        "Porque reduz a carga tabágica.",
        "Porque é inativado pelo LAMA.",
      ],
      answerIndex: 1,
      explanation: "Na DPOC, CI só entra associado a broncodilatadores (terapia tripla) em pacientes exacerbadores com perfil eosinofílico.",
      source: "GOLD 2024/2025",
    },
    {
      stem: "Qual intervenção é a MAIS eficaz para desacelerar a queda anual do VEF₁ e reduzir mortalidade na DPOC em qualquer estágio?",
      options: [
        "Cessação do tabagismo.",
        "Corticoide oral diário.",
        "Mucolíticos contínuos.",
        "Antitussígenos opioides.",
      ],
      answerIndex: 0,
      explanation: "Parar de fumar é a medida de maior impacto na história natural e sobrevida da DPOC.",
      source: "GOLD 2024/2025",
    },
    {
      stem: "Qual o erro mais comum no uso do aerossol dosimetrado (MDI / 'spray') sem espaçador que compromete a entrega pulmonar do fármaco?",
      options: [
        "Agitar o frasco antes de usar.",
        "Inspirar rápido demais ou não coordenar o acionamento do jato com o início de uma inspiração LENTA e profunda.",
        "Fazer apneia de 10 segundos ao final.",
        "Bochechar após corticoide.",
      ],
      answerIndex: 1,
      explanation: "No MDI, inspiração rápida gera impactação na orofaringe; deve ser LENTA e profunda, e o espaçador elimina problemas de coordenação.",
      source: "SBPT",
    },
    {
      stem: "Na exacerbação aguda da DPOC, qual esquema de corticoterapia sistêmica é recomendado pelas diretrizes GOLD?",
      options: [
        "Prednisona 40 mg/dia VO por 5 dias.",
        "Dexametasona por 30 dias.",
        "Hidrocortisona por 6 meses.",
        "Não usar corticoide na exacerbação.",
      ],
      answerIndex: 0,
      explanation: "Curso curto de 5 dias com prednisona 40 mg/dia (ou equivalente EV) reduz falhas terapêuticas e tempo de internação sem excesso de efeitos adversos.",
      source: "GOLD 2024/2025",
    },
  ]);

  // ==================== PNEUMOLOGIA SEMANA 3 (+9 = 10) ====================
  R.registerQuizQuestions("pneumologia", 3, [
    {
      stem: "Qual é o agente bacteriano mais frequente da Pneumonia Adquirida na Comunidade (PAC) em todas as faixas etárias e cenários?",
      options: ["Legionella pneumophila.", "Streptococcus pneumoniae.", "Pseudomonas aeruginosa.", "Staphylococcus aureus."],
      answerIndex: 1,
      explanation: "O pneumococo (S. pneumoniae) permanece o principal agente etiológico da PAC no Brasil e no mundo.",
      source: "SBPT PAC",
    },
    {
      stem: "Em paciente etilista grave com PAC que apresenta escarro em 'geleia de groselha' e abaulamento de cissura interlobar no lobo superior direito na radiografia, qual agente suspeitar?",
      options: ["Mycoplasma pneumoniae.", "Klebsiella pneumoniae.", "Chlamydophila pneumoniae.", "Vírus sincicial respiratório."],
      answerIndex: 1,
      explanation: "Pneumonia do lobo pesado (abaulamento de cissura) em etilistas/diabéticos sugere Klebsiella pneumoniae.",
      source: "Harrison 22ª ed.",
    },
    {
      stem: "Quando um paciente com PAC e CURB-65 = 1 deve, mesmo assim, ser internado no hospital?",
      options: [
        "Nunca; CURB-65 ≤ 1 sempre vai para casa.",
        "Quando apresentar hipoxemia (SatO₂ < 90–92%), derrame pleural complicado, vômitos impedindo medicação VO ou vulnerabilidade social.",
        "Apenas se tiver tosse há 2 dias.",
        "Apenas se leucócitos = 12.000/mm³.",
      ],
      answerIndex: 1,
      explanation: "O CURB-65 não avalia hipoxemia nem derrame pleural ou suporte social — esses fatores indicam internação independente do escore.",
      source: "SBPT PAC",
    },
    {
      stem: "Qual esquema antimicrobiano ambulatorial é recomendado pela SBPT para paciente com PAC e comorbidades (ex.: DPOC, cardiopatia, diabetes) sem indicação de internação?",
      options: [
        "Amoxicilina-clavulanato + Azitromicina (ou monoterapia com quinolona respiratória como levofloxacino).",
        "Vancomicina EV domiciliar.",
        "Cefalexina isolada.",
        "Meropenem + Linezolida.",
      ],
      answerIndex: 0,
      explanation: "Comorbidades elevam risco de H. influenzae produtor de beta-lactamase e atípicos, indicando beta-lactâmico/inibidor + macrolídeo ou quinolona respiratória.",
      source: "SBPT PAC",
    },
    {
      stem: "Por que deve-se evitar prescrever quinolona respiratória (levofloxacino/moxifloxacino) empiricamente em paciente com infiltrado pulmonar sugestivo de tuberculose antes de investigá-la?",
      options: [
        "Porque causa pneumonia necrosante.",
        "Porque tem atividade parcial contra M. tuberculosis, causando melhora clínica temporária, atraso diagnóstico e seleção de cepas resistentes.",
        "Porque não tem absorção oral.",
        "Porque inibe o TRM-TB definitivamente.",
      ],
      answerIndex: 1,
      explanation: "Fluoroquinolonas são drogas de 2ª linha para TB; seu uso empírico inadvertido mascara o quadro e induz resistência.",
      source: "SBPT / Manual TB MS",
    },
    {
      stem: "Paciente com pneumonia pós-influenza grave evolui rapidamente com cavitações e pneumatoceles pulmonares. Qual patógeno típico suspeitar e considerar cobertura?",
      options: [
        "Staphylococcus aureus (incluindo MRSA).",
        "Mycoplasma pneumoniae.",
        "Legionella pneumophila.",
        "Moraxella catarrhalis.",
      ],
      answerIndex: 0,
      explanation: "Pneumonia necrosante pós-influenza com pneumatoceles é clássica de S. aureus.",
      source: "Murray & Nadel 7ª ed.",
    },
    {
      stem: "Qual exame diagnóstico deve ser realizado para confirmar PAC e excluir diagnósticos diferenciais na sala de emergência?",
      options: [
        "Espirometria.",
        "Radiografia de tórax (PA e perfil).",
        "Broncoscopia imediata em todos os casos.",
        "Gasometria arterial obrigatória para todos.",
      ],
      answerIndex: 1,
      explanation: "A radiografia de tórax confirma infiltrado pulmonar novo, avalia extensão e detecta derrame pleural ou cavitações.",
      source: "SBPT PAC",
    },
    {
      stem: "Qual é a duração habitual recomendada do tratamento antibiótico na PAC não complicada com boa resposta clínica precoce?",
      options: ["5 a 7 dias (estável e afebril por ≥ 48–72h).", "21 dias obrigatoriamente.", "30 dias.", "Dose única."],
      answerIndex: 0,
      explanation: "Cursos curtos de 5–7 dias têm eficácia equivalente a tratamentos prolongados quando há estabilidade clínica.",
      source: "SBPT PAC",
    },
    {
      stem: "No paciente internado em enfermaria (não UTI) por PAC, qual esquema empírico EV é padrão pelas diretrizes da SBPT?",
      options: [
        "Ceftriaxona (ou Ampicilina-Sulbactam) + Azitromicina, OU Quinolona respiratória.",
        "Penicilina benzatina IM.",
        "Metronidazol isolado.",
        "Gentamicina isolada.",
      ],
      answerIndex: 0,
      explanation: "A cobertura de enfermaria associa beta-lactâmico EV + macrolídeo (cobrindo típicos e atípicos) ou quinolona respiratória.",
      source: "SBPT PAC",
    },
  ]);

  // ==================== PNEUMOLOGIA SEMANA 4 (+9 = 10) ====================
  R.registerQuizQuestions("pneumologia", 4, [
    {
      stem: "Qual é o tempo de tosse que define 'sintomático respiratório' na população geral segundo o Ministério da Saúde?",
      options: ["Tosse ≥ 3 dias.", "Tosse ≥ 3 semanas (em grupos vulneráveis como PVHIV/privados de liberdade: qualquer duração).", "Tosse ≥ 6 meses.", "Apenas se houver hemoptise."],
      answerIndex: 1,
      explanation: "Na população geral, tosse ≥ 3 semanas indica busca ativa de TB; em populações de maior risco, investigar tosse de qualquer tempo.",
      source: "Manual TB – MS",
    },
    {
      stem: "Qual é a principal forma de tuberculose extrapulmonar em pacientes imunocompetentes (HIV negativos) no Brasil?",
      options: ["TB meningoencefálica.", "TB pleural (seguida da ganglionar periférica).", "TB óssea.", "TB pericárdica."],
      answerIndex: 1,
      explanation: "A TB pleural é a forma extrapulmonar mais comum em HIV negativos (derrame exsudativo linfocítico com ADA > 40 U/L).",
      source: "Manual TB – MS",
    },
    {
      stem: "Qual é o esquema básico padrão de tratamento da tuberculose pulmonar em adultos e adolescentes (≥ 10 anos) no Brasil?",
      options: [
        "2 meses de RHZE + 4 meses de RH (total 6 meses).",
        "4 meses de RHZE + 2 meses de RH.",
        "6 meses de Isoniazida isolada.",
        "12 meses de RHZE.",
      ],
      answerIndex: 0,
      explanation: "Fase intensiva (2 RHZE) + Fase de manutenção (4 RH). Na TB meníngea e osteoarticular a manutenção é estendida para 10 meses (total 12m).",
      source: "Manual TB – MS",
    },
    {
      stem: "Qual fármaco do esquema RHZE é o principal causador de neurite óptica retrobulbar (perda de acuidade visual / discromatopsia verde-vermelho)?",
      options: ["Rifampicina.", "Isoniazida.", "Pirazinamida.", "Etambutol."],
      answerIndex: 3,
      explanation: "O etambutol pode provocar neurite óptica dose-dependente; orientar avaliação oftalmológica se sintomas visuais.",
      source: "Manual TB – MS",
    },
    {
      stem: "Qual fármaco do esquema RHZE tem maior potencial hepatotóxico e também causa hiperuricemia (podendo precipitar crise de gota)?",
      options: ["Etambutol.", "Pirazinamida.", "Estreptomicina.", "Rifapentina."],
      answerIndex: 1,
      explanation: "A pirazinamida é a droga mais hepatotóxica do RHZE e reduz a excreção renal de ácido úrico.",
      source: "Manual TB – MS",
    },
    {
      stem: "Em média, após quantos dias de tratamento regular e eficaz com o esquema básico o paciente com TB pulmonar deixa de ser bacilífero / reduz drasticamente a transmissão?",
      options: ["Após 24 horas.", "Após cerca de 15 dias (2 semanas) de tratamento adequado com melhora clínica.", "Somente ao final de 6 meses.", "Nunca deixa de transmitir."],
      answerIndex: 1,
      explanation: "Com 15 dias de esquema efetivo (em cepas sensíveis) e melhora clínica, a carga bacilar e a infectividade caem drasticamente.",
      source: "Manual TB – MS",
    },
    {
      stem: "Que tipo de máscara de proteção respiratória o profissional de saúde deve usar ao atender paciente com suspeita ou confirmação de tuberculose pulmonar bacilífera?",
      options: [
        "Máscara cirúrgica simples.",
        "Respirador N95 / PFF2 (e o paciente deve usar máscara cirúrgica ao circular).",
        "Máscara de tecido.",
        "Nenhuma máscara é necessária.",
      ],
      answerIndex: 1,
      explanation: "A transmissão ocorre por aerossóis (< 5 micra — núcleos de Wells), exigindo respirador PFF2/N95 bem vedado para a equipe.",
      source: "Manual TB – MS",
    },
    {
      stem: "Quando a cultura de escarro com Teste de Sensibilidade (TS) é OBRIGATÓRIA mesmo que o TRM-TB esteja disponível?",
      options: [
        "Nunca é necessária se houver TRM-TB.",
        "Nos casos de resistência à rifampicina no TRM-TB, retratamento, PVHIV, populações vulneráveis ou suspeita de falência.",
        "Apenas em pacientes menores de 5 anos.",
        "Somente após o 6º mês.",
      ],
      answerIndex: 1,
      explanation: "Cultura + TS confirmam resistência ampliada (TB-MDR) e guiam esquemas especiais.",
      source: "Manual TB – MS",
    },
    {
      stem: "Qual exame laboratorial deve ser oferecido a TODOS os pacientes recém-diagnosticados com tuberculose?",
      options: ["Sorologia para HIV (além de rastrear diabetes).", "Dosagem de PSA.", "FAN e fator reumatoide.", "Eletroforese de proteínas."],
      answerIndex: 0,
      explanation: "A coinfecção TB-HIV muda o manejo (início precoce de TARV e profilaxias) e deve ser investigada em todo caso de TB.",
      source: "Manual TB – MS",
    },
  ]);
})(window);
