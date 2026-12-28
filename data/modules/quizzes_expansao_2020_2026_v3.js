/**
 * quizzes_expansao_2020_2026_v3.js — Expansão v3 do Banco de Quizzes Temáticos (+80 questões)
 *
 * Eleva cada uma das 16 semanas temáticas (Cardiologia, Pneumologia, Endocrinologia, Nefrologia)
 * de 15 para 20 questões clínicas inéditas (total de 320 questões de quiz), rigorosamente alinhadas
 * às diretrizes vigentes (SBC 2025/2026, GINA/GOLD 2025, SBPT, SBD 2026, SBEM, KDIGO 2024–2026,
 * SBN e Ministério da Saúde do Brasil). Questões anuladas ou obsoletas são excluídas.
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
      id: "qz26v3_cardio_w1_01",
      stem: "Mulher de 54 anos hipertensa apresenta dor torácica atípica e ECG com sobrecarga ventricular esquerda (índice de Sokolow-Lyon = 39 mm). Qual é o critério correto para aferição da PA na consulta inicial quanto ao posicionamento dos membros?",
      options: [
        "Aferir apenas no braço direito, com a paciente em decúbito dorsal.",
        "Aferir em ambos os braços na primeira consulta e usar sempre o braço de maior valor como referência nas visitas seguintes.",
        "Aferir no braço esquerdo com manguito posicionado sobre manga fina de camisa.",
        "Aferir imediatamente após a paciente subir escadas para detectar pico hipertensivo.",
        "Descartar a primeira medida apenas quando a paciente tiver menos de 40 anos."
      ],
      answerIndex: 1,
      explanation: "Na consulta inicial, a PA deve ser medida nos dois braços; diferenças ≥ 15 mmHg sugerem doença vascular periférica/estenose subclávia, e o braço de maior pressão deve ser adotado para acompanhamento.",
      source: "USP-SP 2024 · DBHA SBC 2025"
    },
    {
      id: "qz26v3_cardio_w1_02",
      stem: "Homem de 41 anos com roncos intensos, fadiga diurna e IMC 34 kg/m² mantém PA = 148 × 94 mmHg mesmo em uso de três classes anti-hipertensivas em doses plenas, incluindo diurético tiazídico. Qual é a causa secundária mais frequente de hipertensão resistente nesse perfil?",
      options: [
        "Feocromocitoma adrenal.",
        "Apneia obstrutiva do sono (AOS).",
        "Síndrome de Cushing exógena.",
        "Estenose de artéria renal por displasia fibromuscular.",
        "Acromegalia hipofisária."
      ],
      answerIndex: 1,
      explanation: "A apneia obstrutiva do sono é a causa secundária mais prevalente de hipertensão arterial resistente, sobretudo em homens de meia-idade com obesidade e roncos noturnos.",
      source: "ENARE 2024 · DBHA SBC 2025"
    },
    {
      id: "qz26v3_cardio_w1_03",
      stem: "Gestante de 26 semanas com hipertensão crônica prévia sem proteinúria inicia seguimento pré-natal de alto risco com PA = 152 × 96 mmHg. Qual classe anti-hipertensiva é formalmente contraindicada durante toda a gestação?",
      options: [
        "Alfa-metildopa.",
        "Nifedipino de liberação prolongada.",
        "Inibidores da ECA e bloqueadores do receptor AT1 (BRA).",
        "Hidralazina oral.",
        "Labetalol (onde disponível)."
      ],
      answerIndex: 2,
      explanation: "iECA e BRA (e inibidores diretos da renina) causam fetopatia grave (disgenesia renal fetal, oligo-hidrâmnio, hipoplasia pulmonar e morte fetal) e são absolutamente contraindicados na gestação.",
      source: "SUS-SP 2025 · DBHA SBC 2025"
    },
    {
      id: "qz26v3_cardio_w1_04",
      stem: "Qual é o limiar diagnóstico de Hipertensão Arterial na MAPA de 24 horas segundo a Diretriz Brasileira de Hipertensão Arterial vigente?",
      options: [
        "Média de 24h ≥ 140/90 mmHg.",
        "Média de 24h ≥ 130/80 mmHg (vigília ≥ 135/85 mmHg e sono ≥ 120/70 mmHg).",
        "Média de 24h ≥ 120/75 mmHg.",
        "Média de vigília ≥ 145/95 mmHg.",
        "Apenas descenso noturno ausente já fecha diagnóstico isolado de HAS."
      ],
      answerIndex: 1,
      explanation: "Na MAPA, definem HAS: média de 24h ≥ 130/80 mmHg, vigília ≥ 135/85 mmHg ou sono ≥ 120/70 mmHg.",
      source: "UNICAMP 2025 · DBHA SBC 2025"
    },
    {
      id: "qz26v3_cardio_w1_05",
      stem: "Paciente idoso de 71 anos com HAS Estágio 1, osteoartrite de joelhos e uso frequente de ibuprofeno apresenta piora da PA (158 × 88 mmHg) e aumento de creatinina de 0,9 para 1,4 mg/dL. Qual é a intervenção imediata de maior impacto?",
      options: [
        "Trocar o diurético por indometacina.",
        "Suspender o AINE e reavaliar PA e função renal após substituição por analgesia segura.",
        "Associar iECA + BRA em dose máxima.",
        "Iniciar alfa-bloqueador noturno e manter o AINE.",
        "Encaminhar diretamente para hemodiálise."
      ],
      answerIndex: 1,
      explanation: "AINEs inibem prostaglandinas vasodilatadoras renais, retêm sódio/água, antagonizam iECA/BRA e diuréticos e precipitam LRA hemodinâmica. Sua suspensão é medida prioritária.",
      source: "PSU-MG 2024 · SBC 2025"
    }
  ]);

  // ==================== CARDIOLOGIA · SEMANA 2 (CRISES HIPERTENSIVAS) ====================
  R.registerQuizQuestions("cardiologia", 2, [
    {
      id: "qz26v3_cardio_w2_01",
      stem: "Mulher de 32 anos, gestante de 31 semanas, chega com PA = 174 × 114 mmHg, escotomas cintilantes e cefaleia occipital intensa. Qual é o diagnóstico sindrômico e a medicação endovenosa de primeira escolha para controle agudo da PA?",
      options: [
        "Urgência hipertensiva; captopril sublingual.",
        "Pré-eclâmpsia com sinais de gravidade; hidralazina IV (ou labetalol IV / nifedipino VO) associada a sulfato de magnésio.",
        "Hipertensão gestacional leve; furosemida IV em bolus.",
        "Efeito avental branco; alta com metildopa.",
        "Pseudocrise hipertensiva; diazepam IV."
      ],
      answerIndex: 1,
      explanation: "Na pré-eclâmpsia grave (PA ≥ 160/110 + sintomas neurológicos/visuais), usa-se sulfato de magnésio para neuroproteção/prevenção de eclâmpsia e anti-hipertensivo de ação rápida (hidralazina IV, nifedipino VO ou labetalol IV).",
      source: "UNIFESP 2025 · FEBRASGO / SBC 2025"
    },
    {
      id: "qz26v3_cardio_w2_02",
      stem: "Homem de 59 anos com PA = 228 × 132 mmHg evolui com sonolência, vômitos em jato e papiledema bilateral, sem déficit motor focal. TC de crânio sem hemorragia ou isquemia aguda. Qual é o diagnóstico e a meta pressórica na primeira hora?",
      options: [
        "Urgência hipertensiva; normalizar PA para 120/80 mmHg em 30 minutos.",
        "Encefalopatia hipertensiva; reduzir a PAM em até 20–25% nas primeiras horas com nitroprussiato de sódio (ou nicardipino/labetalol) IV.",
        "AVC hemorrágico; manter PAS > 200 mmHg.",
        "Pseudocrise; apenas analgésico e repouso.",
        "Enxaqueca clássica; sumatriptano IV."
      ],
      answerIndex: 1,
      explanation: "Encefalopatia hipertensiva (cefaleia, vômitos, confusão, papiledema e TC sem lesão estrutural) é emergência hipertensiva neurológica exigindo redução controlada da PAM em 20–25% para evitar isquemia por quebra da autorregulação cerebral.",
      source: "HCPA 2024 · SBC 2025"
    },
    {
      id: "qz26v3_cardio_w2_03",
      stem: "Homem de 34 anos chega agitado após uso de cocaína há 40 minutos com dor torácica opressiva, sudorese, FC 128 bpm e PA = 204 × 122 mmHg. Qual fármaco deve ser EVITADO isoladamente no manejo inicial?",
      options: [
        "Diazepam IV.",
        "Nitroglicerina IV.",
        "Betabloqueador isolado (ex.: propranolol/metoprolol).",
        "Fentolamina IV.",
        "Ácido acetilsalicílico (se descartada dissecção)."
      ],
      answerIndex: 2,
      explanation: "Na intoxicação por simpaticomiméticos (cocaína/crack), o bloqueio beta isolado deixa os receptores alfa-adrenérgicos sem oposição, agravando vasoconstrição coronariana e elevação pressórica. Priorizam-se benzodiazepínicos e nitratos.",
      source: "UERJ 2025 · SBC 2025"
    },
    {
      id: "qz26v3_cardio_w2_04",
      stem: "Em paciente com AVC isquêmico agudo NÃO candidato à trombólise nem trombectomia, com PA = 208 × 114 mmHg, qual é a conduta pressórica recomendada nas primeiras 24 horas?",
      options: [
        "Iniciar nitroprussiato IV imediatamente para PAS < 140 mmHg.",
        "Não reduzir a PA, mantendo conduta expectante salvo se ≥ 220/120 mmHg ou presença de outra emergência hipertensiva.",
        "Administrar captopril 25 mg SL de 30/30 min.",
        "Reduzir a PAM em 50% na primeira hora.",
        "Administrar nifedipino SL."
      ],
      answerIndex: 1,
      explanation: "No AVCi sem terapia de reperfusão, tolera-se hipertensão permissiva até 220/120 mmHg para preservar a zona de penumbra isquêmica. Acima disso (ou se outra LOA), reduz-se cautelosamente ~15% em 24h.",
      source: "SES-PE 2025 · AHA/ASA / SBC"
    },
    {
      id: "qz26v3_cardio_w2_05",
      stem: "Qual é o principal risco clínico do uso prolongado (> 48–72 h) ou em doses elevadas de nitroprussiato de sódio IV, especialmente em pacientes com insuficiência renal ou hepática?",
      options: [
        "Hipercalemia fulminante por efeito poupador de potássio.",
        "Toxicidade por cianeto e tiocianato (acidose láctica, confusão mental, instabilidade).",
        "Agranulocitose irreversível.",
        "Fibrose retroperitoneal aguda.",
        "Bradicardia sinusal grave e BAV total."
      ],
      answerIndex: 1,
      explanation: "O nitroprussiato libera cianeto (metabolizado no fígado em tiocianato e excretado pelos rins). Infusões prolongadas ou altas doses predispõem à intoxicação por cianeto/tiocianato, exigindo vigilância clínica e de lactato.",
      source: "AMP-PR 2024 · Braunwald 13ª ed."
    }
  ]);

  // ==================== CARDIOLOGIA · SEMANA 3 (DAC & SCA / ECG) ====================
  R.registerQuizQuestions("cardiologia", 3, [
    {
      id: "qz26v3_cardio_w3_01",
      stem: "Homem de 60 anos com dor retroesternal em aperto há 50 minutos apresenta no ECG supradesnivelamento de ST em DII, DIII e aVF, com ST de DIII > DII e supra de ST em V1. Qual é a artéria culpada provável e a conduta imediata para investigar complicação associada?",
      options: [
        "Artéria circunflexa; solicitar apenas troponina em 6h.",
        "Artéria coronária direita (ACD) proximal com suspeita de IAM de ventrículo direito; realizar derivações direitas (V3R e V4R).",
        "Artéria descendente anterior; administrar nitrato sublingual em dose alta.",
        "Tronco da coronária esquerda; suspender dupla antiagregação.",
        "Pericardite aguda; prescrever ibuprofeno."
      ],
      answerIndex: 1,
      explanation: "Supra inferior com DIII > DII + supra em V1 sugere acometimento de coronária direita proximal com extensão ao VD. É mandatório rodar V3R e V4R (supra ≥ 1 mm em V4R confirma IAM de VD) e evitar nitratos/morfina que reduzem pré-carga.",
      source: "USP-SP 2025 · SBC SCA / Hampton ECG"
    },
    {
      id: "qz26v3_cardio_w3_02",
      stem: "No ECG de um paciente de 55 anos com dor torácica intermitente em repouso (atualmente assintomático), observa-se ondas T profundamente invertidas e simétricas em V2 e V3 (ou padrão bifásico tipo A). Qual é o diagnóstico eletrocardiográfico clássico e o significado anatômico?",
      options: [
        "Padrão de Wellens; indica estenose crítica proximal da artéria descendente anterior (DA).",
        "Sinal de McGinn-White (S1Q3T3); indica tamponamento cardíaco.",
        "Padrão de Brugada tipo 2; indica pericardite viral.",
        "Ondas épsilon; indica estenose aórtica grave.",
        "Bloqueio divisional anterossuperior esquerdo benigno."
      ],
      answerIndex: 0,
      explanation: "A síndrome de Wellens (ondas T bifásicas ou profundamente invertidas em V2–V3 em paciente com angina recente, muitas vezes já sem dor e com troponina normal/discreta) aponta estenose crítica da DA proximal e contraindica teste ergométrico.",
      source: "Einstein 2025 · SBC / Hampton ECG"
    },
    {
      id: "qz26v3_cardio_w3_03",
      stem: "Paciente com IAM com supra de ST (IAMCSST) em hospital SEM hemodinâmica tem tempo estimado de transferência para angioplastia primária (ICP) de 165 minutos. Qual é a estratégia de reperfusão correta?",
      options: [
        "Transferir imediatamente e aguardar ICP primária mesmo após 165 min.",
        "Realizar fibrinólise imediata (meta porta-agulha ≤ 30 min, preferencialmente tenecteplase) e transferir para estratégia fármaco-invasiva (cateterismo em 2–24 h).",
        "Realizar apenas heparina plena e liberar em 48h.",
        "Aguardar resultado de duas troponinas seriadas antes de decidir.",
        "Indicar cirurgia de revascularização emergencial sem cineangiocoronariografia."
      ],
      answerIndex: 1,
      explanation: "Quando o tempo porta-balão previsto excede 120 minutos em relação ao primeiro contato médico, deve-se indicar fibrinólise imediata (na ausência de contraindicações), seguida de transferência para cineangiocoronariografia (estratégia fármaco-invasiva).",
      source: "ENARE 2025 · SBC IAMCSST"
    },
    {
      id: "qz26v3_cardio_w3_04",
      stem: "Sobre o escore HEART na dor torácica aguda na sala de emergência, qual alternativa reflete corretamente sua aplicação clínica?",
      options: [
        "Avalia apenas pacientes com IAM com supra de ST já diagnosticado.",
        "Pontuação 0–3 identifica pacientes de baixo risco de MACE, podendo ser elegíveis à alta precoce segura após troponinas seriadas negativas.",
        "A variável 'R' refere-se à frequência respiratória acima de 24 irpm.",
        "A variável 'T' avalia apenas temperatura corporal.",
        "Substitui a realização do ECG de 12 derivações nos primeiros 10 minutos."
      ],
      answerIndex: 1,
      explanation: "HEART = History, ECG, Age, Risk factors, Troponin (0–10 pontos). Pontuação 0–3 caracteriza baixo risco para eventos cardiovasculares maiores (MACE) em 30–42 dias quando associada a troponina ultrassensível negativa.",
      source: "SUS-SP 2024 · SBC Dor Torácica"
    },
    {
      id: "qz26v3_cardio_w3_05",
      stem: "No curso eletrofisiológico do ECG, qual alteração iônica corresponde à fase 0 (despolarização rápida) do potencial de ação das células miocárdicas contráteis ventriculares?",
      options: [
        "Efluxo rápido de potássio pelos canais Ito.",
        "Influxo rápido de sódio pelos canais Nav1.5 dependentes de voltagem.",
        "Influxo lento de cálcio pelos canais tipo L.",
        "Ativação exclusiva da bomba Na+/K+ ATPase.",
        "Bloqueio dos canais de cloro sarcolemais."
      ],
      answerIndex: 1,
      explanation: "Nos miócitos ventriculares (resposta rápida), a fase 0 resulta da abertura súbita dos canais rápidos de Na+ (influxo de sódio), gerando a frente de despolarização registrada como complexo QRS.",
      source: "UNICAMP 2024 · Guyton & Hall 15ª ed. / Hampton"
    }
  ]);

  // ==================== CARDIOLOGIA · SEMANA 4 (INSUFICIÊNCIA CARDÍACA) ====================
  R.registerQuizQuestions("cardiologia", 4, [
    {
      id: "qz26v3_cardio_w4_01",
      stem: "Homem de 66 anos com IC com fração de ejeção preservada (ICFEp, FEVE 58%), DM2 e classe funcional NYHA II mantém sintomas congestivos leves apesar de diurético de alça. Qual classe terapêutica possui recomendação Classe I (redução de hospitalização por IC/morte CV) na ICFEp segundo as diretrizes atuais?",
      options: [
        "Digoxina em dose plena.",
        "Inibidores de SGLT2 (dapagliflozina ou empagliflozina).",
        "Verapamil associado à diltiazem.",
        "AINE seletivo COX-2.",
        "Ivabradina para FC de 70 bpm em fibrilação atrial."
      ],
      answerIndex: 1,
      explanation: "Os iSGLT2 (empagliflozina e dapagliflozina) demonstraram redução robusta de hospitalização por IC e morte cardiovascular em todo o espectro da FEVE (ICFEr, ICFEli e ICFEp), sendo Classe I na ICFEp.",
      source: "ENARE 2025 · Diretriz SBC IC"
    },
    {
      id: "qz26v3_cardio_w4_02",
      stem: "Ao trocar enalapril (iECA) por sacubitril/valsartana (INRA) em um paciente com ICFEr ambulatorial, qual é o intervalo obrigatório de washout antes da primeira dose do INRA e por quê?",
      options: [
        "Não há necessidade de washout.",
        "36 horas, para reduzir o risco de angioedema mediado por bradicinina.",
        "7 dias, para evitar hipocalemia grave.",
        "12 horas, apenas em pacientes idosos.",
        "14 dias, devido à meia-vida da valsartana."
      ],
      answerIndex: 1,
      explanation: "A inibição simultânea da neprilisina (sacubitril) e da ECA acumula bradicinina, elevando fortemente o risco de angioedema. O intervalo obrigatório após a última dose de iECA é de 36 horas.",
      source: "USP-SP 2024 · Diretriz SBC IC"
    },
    {
      id: "qz26v3_cardio_w4_03",
      stem: "Paciente com ICFEr descompensada apresenta extremidades frias, tempo de enchimento capilar de 5 segundos, hipotensão (PA 84 × 56 mmHg), ortopneia e estertores até ápices pulmonares. Qual é o perfil clínico-hemodinâmico de Stevenson e a base inicial da conduta?",
      options: [
        "Perfil A (quente e seco); alta com ajuste oral.",
        "Perfil B (quente e úmido); apenas furosemida IV.",
        "Perfil C (frio e úmido); suporte inotrópico (ex.: dobutamina se sem BB em dose alta / vasopressor se choque refratário) e diurético IV cauteloso.",
        "Perfil L (frio e seco); desafio volêmico vigoroso de 2.000 mL.",
        "Perfil D; betabloqueador IV imediato."
      ],
      answerIndex: 2,
      explanation: "Hipoperfusão (frio) + congestão (úmido) caracteriza o Perfil C de Stevenson, exigindo restauração do débito cardíaco (inotrópico/vasopressor conforme PA) e descongestão cuidadosa com diurético IV.",
      source: "SUS-SP 2025 · SBC IC Aguda"
    },
    {
      id: "qz26v3_cardio_w4_04",
      stem: "Qual combinação de betabloqueadores é comprovadamente redutora de mortalidade na insuficiência cardíaca com fração de ejeção reduzida (ICFEr)?",
      options: [
        "Atenolol, propranolol e esmolol.",
        "Bisoprolol, carvedilol e succinato de metoprolol.",
        "Sotalol, nadolol e tartarato de metoprolol.",
        "Labetalol, pindolol e acebutolol.",
        "Apenas propranolol em dose máxima."
      ],
      answerIndex: 1,
      explanation: "Somente bisoprolol, carvedilol e succinato de metoprolol (além de nebivolol em idosos em diretrizes europeias/selecionadas) têm evidência consolidada de redução de mortalidade na ICFEr.",
      source: "PSU-MG 2024 · SBC IC"
    },
    {
      id: "qz26v3_cardio_w4_05",
      stem: "Em paciente com ICFEr (FEVE 30%), ritmo sinusal, FC = 78 bpm já em uso de dose máxima tolerada de bisoprolol, sacubitril/valsartana, espironolactona e dapagliflozina, qual fármaco pode reduzir hospitalizações por IC ao agir na corrente If do nó sinoatrial?",
      options: [
        "Anlodipino.",
        "Ivabradina.",
        "Verapamil.",
        "Hidralazina isolada.",
        "Amiodarona profilática."
      ],
      answerIndex: 1,
      explanation: "A ivabradina inibe seletivamente a corrente If do nó sinusal, indicada em pacientes sintomáticos com ICFEr (FEVE ≤ 35%), em ritmo sinusal e FC ≥ 70 bpm apesar de dose máxima tolerada de betabloqueador.",
      source: "HCPA 2025 · Braunwald 13ª ed."
    }
  ]);

  // ==================== PNEUMOLOGIA · SEMANA 1 (ASMA) ====================
  R.registerQuizQuestions("pneumologia", 1, [
    {
      id: "qz26v3_pneumo_w1_01",
      stem: "Paciente de 24 anos com sintomas de asma menos de 2 vezes por mês, sem despertares noturnos e sem fatores de risco para exacerbações. Segundo o Step 1–2 (Trilha 1 preferencial) da GINA 2025, qual é a prescrição inicial recomendada?",
      options: [
        "SABA (salbutamol) isolado sob demanda, sem corticoide inalatório.",
        "CI em dose baixa + formoterol sob demanda conforme necessidade (AIR).",
        "Corticoide oral contínuo em dias alternados.",
        "Antileucotrieno isolado + teofilina.",
        "Anti-IgE (omalizumabe) profilático."
      ],
      answerIndex: 1,
      explanation: "A GINA 2025 mantém a contraindicação ao SABA isolado na asma do adulto/adolescente. A Trilha 1 preferencial inicia com CI + formoterol em dose baixa sob demanda (terapia anti-inflamatória de alívio).",
      source: "ENARE 2025 · GINA 2025 / SBPT"
    },
    {
      id: "qz26v3_pneumo_w1_02",
      stem: "Na espirometria de confirmação diagnóstica de asma em adulto, qual variação pós-broncodilatador do VEF1 caracteriza resposta broncodilatadora positiva segundo SBPT/ATS/ERS?",
      options: [
        "Aumento ≥ 5% e ≥ 50 mL.",
        "Aumento > 12% e > 200 mL em relação ao valor basal (ou > 10% do previsto pela ERS/ATS 2022).",
        "Aumento exclusivo da CVF sem alteração do VEF1.",
        "Redução da relação VEF1/CVF em 15%.",
        "Aumento ≥ 500 mL obrigatório."
      ],
      answerIndex: 1,
      explanation: "A resposta broncodilatadora clássica na prova de função pulmonar é definida por aumento de VEF1 ≥ 12% e ≥ 200 mL sobre o basal (diretrizes ATS/ERS 2022 também adotam > 10% do previsto).",
      source: "USP-SP 2024 · SBPT / GINA 2025"
    },
    {
      id: "qz26v3_pneumo_w1_03",
      stem: "Mulher de 38 anos com asma grave refratária a doses altas de CI+LABA+LAMA apresenta eosinófilos séricos de 640 céls/µL, FeNO 52 ppb e múltiplas exacerbações anuais, sem alergia mediada por IgE predominante. Qual imunobiológico atua diretamente na via da IL-5/receptor de IL-5?",
      options: [
        "Omalizumabe (anti-IgE).",
        "Mepolizumabe / Benralizumabe (anti-IL-5 / anti-IL-5R).",
        "Infliximabe (anti-TNF-alfa).",
        "Tocilizumabe (anti-IL-6).",
        "Ustequinumabe (anti-IL-12/23)."
      ],
      answerIndex: 1,
      explanation: "Na asma eosinofílica grave (fenótipo T2), mepolizumabe/reslizumabe (anti-IL-5) e benralizumabe (anti-IL-5Rα) reduzem acentuadamente exacerbações e necessidade de corticoide oral.",
      source: "SUS-SP 2025 · SBPT Asma Grave"
    },
    {
      id: "qz26v3_pneumo_w1_04",
      stem: "Pintor automotivo de 33 anos desenvolve sibilos e dispneia que pioram durante os turnos de trabalho com isocianatos e melhoram significativamente nos fins de semana e férias. Qual é o diagnóstico e a medida mais importante?",
      options: [
        "DPOC por tabagismo passivo; oxigenoterapia.",
        "Asma ocupacional sensibilizante; confirmação diagnóstica (PFE seriado no trabalho/folga) e afastamento definitivo da exposição.",
        "Pneumonite intersticial usual; transplante pulmonar.",
        "Bronquiectasia congênita; apenas antibiótico profilático.",
        "Hiperventilação psicogênica; manter no mesmo posto."
      ],
      answerIndex: 1,
      explanation: "A asma ocupacional piora em dias laborais e melhora em períodos de afastamento. A confirmação objetiva e a remoção da exposição ao agente sensibilizante (isocianatos) são cruciais para evitar dano permanente.",
      source: "AMP-PR 2024 · GINA 2025"
    },
    {
      id: "qz26v3_pneumo_w1_05",
      stem: "Na crise grave de asma no pronto-socorro (fala entrecortada, FR 32 irpm, SpO2 89%, sem melhora após 1ª hora de SABA+ipratrópio+corticoide sistêmico), qual droga intravenosa tem recomendação para reduzir risco de intubação?",
      options: [
        "Aminofilina IV em dose alta.",
        "Sulfato de magnésio IV (2 g em infusão de 20 min).",
        "Furosemida IV.",
        "Midazolam IV para sedação profunda.",
        "Azitromicina IV."
      ],
      answerIndex: 1,
      explanation: "O sulfato de magnésio IV (2 g em 20 min) promove broncodilatação adicional e é indicado nas exacerbações graves ou refratárias à terapia broncodilatadora inicial.",
      source: "SES-PE 2024 · GINA 2025 / SBPT"
    }
  ]);

  // ==================== PNEUMOLOGIA · SEMANA 2 (DPOC) ====================
  R.registerQuizQuestions("pneumologia", 2, [
    {
      id: "qz26v3_pneumo_w2_01",
      stem: "Paciente com DPOC apresenta VEF1/CVF pós-BD = 0,62 e VEF1 = 46% do previsto. Pela classificação espirométrica de gravidade da limitação ao fluxo aéreo da GOLD 2025, em qual categoria ele se enquadra?",
      options: [
        "GOLD 1 (leve).",
        "GOLD 2 (moderada).",
        "GOLD 3 (grave: 30% ≤ VEF1 < 50%).",
        "GOLD 4 (muito grave).",
        "Espirometria normal."
      ],
      answerIndex: 2,
      explanation: "GOLD 1: ≥ 80%; GOLD 2: 50–79%; GOLD 3: 30–49%; GOLD 4: < 30% do previsto (sempre com VEF1/CVF pós-BD < 0,70).",
      source: "PSU-MG 2025 · GOLD 2025"
    },
    {
      id: "qz26v3_pneumo_w2_02",
      stem: "Homem de 68 anos com DPOC em tratamento com LABA+LAMA teve duas exacerbações moderadas no último ano e eosinófilos periféricos de 360 céls/µL. Qual ajuste terapêutico é indicado pela GOLD 2025?",
      options: [
        "Suspender LABA e LAMA e manter apenas SABA.",
        "Escalonar para terapia tripla (LABA + LAMA + corticoide inalatório).",
        "Iniciar apenas roflumilaste sem broncodilatador.",
        "Prescrever corticoide oral diário contínuo.",
        "Associar dois beta-agonistas de longa duração."
      ],
      answerIndex: 1,
      explanation: "Pela GOLD 2025, pacientes com exacerbações recorrentes e eosinófilos séricos ≥ 300 céls/µL se beneficiam fortemente do acréscimo de CI (terapia tripla LABA+LAMA+CI), reduzindo exacerbações e mortalidade.",
      source: "UNICAMP 2025 · GOLD 2025"
    },
    {
      id: "qz26v3_pneumo_w2_03",
      stem: "Na avaliação da exacerbação aguda de DPOC (critérios de Anthonisen), quais três sintomas definem a necessidade clássica de antibioticoterapia no Tipo I?",
      options: [
        "Febre, dor torácica pleurítica e hemoptise.",
        "Aumento da dispneia, aumento do volume do escarro e aumento da purulência do escarro.",
        "Tosse seca, coriza e odinofagia.",
        "Edema de MMII, ortopneia e nictúria.",
        "Rouquidão, disfagia e perda ponderal."
      ],
      answerIndex: 1,
      explanation: "Antibióticos na exacerbação de DPOC são indicados nos critérios Tipo I (os 3 sintomas cardinais), Tipo II (2 sintomas desde que um seja purulência do escarro) ou necessidade de VNI/VM.",
      source: "SUS-SP 2024 · GOLD 2025 / SBPT"
    },
    {
      id: "qz26v3_pneumo_w2_04",
      stem: "Qual é a faixa-alvo recomendada de saturação periférica de oxigênio (SpO2) durante a oxigenoterapia suplementar em paciente com exacerbação de DPOC retentor crônico de CO2?",
      options: [
        "98–100% em máscara não reinalante.",
        "88–92% (evitando hiperóxia e agravamento da hipercapnia).",
        "75–80%.",
        "95–99% com alto fluxo imediato.",
        "Sem alvo definido; ajustar apenas pela frequência cardíaca."
      ],
      answerIndex: 1,
      explanation: "Na DPOC exacerbada, a meta é SpO2 de 88–92% para evitar hipercapnia induzida por oxigênio (efeito Haldane e piora da relação V/Q por abolição da vasoconstrição hipóxica).",
      source: "HCPA 2024 · GOLD 2025"
    },
    {
      id: "qz26v3_pneumo_w2_05",
      stem: "Qual orientação técnica correta deve ser dada ao paciente ao utilizar um inalador dosimetrado pressurizado (MDI / 'bombinha') sem espaçador vs com espaçador?",
      options: [
        "Inspirar o mais rápido possível antes de apertar o frasco.",
        "Acoplar espaçador sempre que possível, expirar suavemente, disparar 1 jato, inspirar lenta e profundamente e realizar pausa inspiratória de ~10 segundos.",
        "Disparar 3 jatos simultâneos na boca fechada.",
        "Bater o frasco na pia e prender a respiração por 1 segundo.",
        "Enxaguar apenas após uso de salbutamol e nunca após corticoide."
      ],
      answerIndex: 1,
      explanation: "O espaçador reduz deposição orofaríngea e elimina falha de coordenação mão-pulmão; a inspiração lenta e profunda seguida de apneia de ~10 s maximiza a deposição pulmonar periférica. Após CI, enxaguar a boca previne candidíase oral.",
      source: "ENARE 2024 · SBPT Dispositivos Inalatórios"
    }
  ]);

  // ==================== PNEUMOLOGIA · SEMANA 3 (PNEUMONIAS) ====================
  R.registerQuizQuestions("pneumologia", 3, [
    {
      id: "qz26v3_pneumo_w3_01",
      stem: "Homem de 44 anos previamente hígido apresenta PAC ambulatorial (CURB-65 = 0), tosse produtiva e febre há 3 dias, sem uso recente de antibióticos. Qual esquema empírico ambulatorial é de primeira escolha pelas diretrizes brasileiras (SBPT)?",
      options: [
        "Meropenem IV em hospital-dia.",
        "Amoxicilina (ou amoxicilina-clavulanato / macrolídeo em regiões/perfis selecionados).",
        "Vancomicina oral isolada.",
        "Ciprofloxacino em monoterapia.",
        "Gentamicina IM isolada."
      ],
      answerIndex: 1,
      explanation: "Para paciente hígido sem comorbidades e sem uso recente de ATB (PAC leve ambulatorial), a SBPT recomenda amoxicilina (ou macrolídeo/doxiciclina conforme perfil epidemiológico). Fluoroquinolonas respiratórias ficam reservadas para comorbidades/alergias/falha.",
      source: "USP-SP 2024 · SBPT PAC"
    },
    {
      id: "qz26v3_pneumo_w3_02",
      stem: "Paciente de 58 anos com PAC grave apresenta hiponatremia (Na+ 128 mEq/L), diarreia aquosa, elevação de TGO/TGP e confusão mental após viagem com hospedagem em hotel com ar-condicionado central. Qual agente etiológico atípico é mais provável e qual o exame urinário específico?",
      options: [
        "Streptococcus pneumoniae; antígeno urinário pneumocócico.",
        "Legionella pneumophila; antígeno urinário para Legionella (sorogrupo 1).",
        "Klebsiella pneumoniae; baciloscopia de escarro.",
        "Pneumocystis jirovecii; PPD.",
        "Haemophilus influenzae; ASLO."
      ],
      answerIndex: 1,
      explanation: "Legionella pneumophila classicamente cursa com PAC grave, sintomas gastrointestinais, hiponatremia, alteração hepática e confusão mental. O antígeno urinário rápido detecta o sorogrupo 1.",
      source: "SUS-SP 2025 · Murray & Nadel / SBPT"
    },
    {
      id: "qz26v3_pneumo_w3_03",
      stem: "Na avaliação da gravidade da pneumonia adquirida na comunidade (PAC) pelo escore CURB-65, qual pontuação indica recomendação de internação hospitalar (enfermaria/considerar curta permanência)?",
      options: [
        "CURB-65 = 0.",
        "CURB-65 = 2 (e ≥ 3 sugere avaliação para UTI).",
        "CURB-65 = 1 isolado exclusivamente pela idade 66 anos.",
        "Apenas quando o escore for igual a 5.",
        "O CURB-65 não utiliza ureia sérica."
      ],
      answerIndex: 1,
      explanation: "CURB-65: Confusão, Ureia > 43–50 mg/dL, FR ≥ 30 irpm, PA (PAS < 90 ou PAD ≤ 60 mmHg), idade ≥ 65 anos. Escore 0–1: ambulatorial; 2: internação em enfermaria; ≥ 3: forte suspeita de PAC grave/UTI.",
      source: "PSU-MG 2024 · SBPT PAC"
    },
    {
      id: "qz26v3_pneumo_w3_04",
      stem: "Paciente com pneumonia desenvolve derrame pleural moderado à direita. A toracocentese diagnóstica revela pH pleural 7,08, glicose 34 mg/dL e LDH 1.450 U/L, com aspecto turvo. Qual é a classificação e conduta imediata?",
      options: [
        "Transudato por IC; furosemida apenas.",
        "Derrame parapneumônico complicado / empiema; drenagem pleural fechada em selo d'água associada à antibioticoterapia IV.",
        "Derrame pleural tuberculoso; apenas RIPE.",
        "Quilotórax; dieta zero por 48h.",
        "Derrame parapneumônico simples; apenas observação."
      ],
      answerIndex: 1,
      explanation: "Critérios de derrame parapneumônico complicado: pH < 7,20, glicose < 40–60 mg/dL, LDH > 1.000 U/L, Gram/cultura positivos ou pus franco (empiema). Exige drenagem torácica imediata + ATB.",
      source: "UNIFESP 2024 · SBPT Derrame Pleural"
    },
    {
      id: "qz26v3_pneumo_w3_05",
      stem: "Qual é o esquema antibiótico empírico endovenoso clássico para PAC internada em enfermaria (sem risco para Pseudomonas ou MRSA)?",
      options: [
        "Vancomicina + polimixina B.",
        "Betalactâmico (ceftriaxona ou ampicilina-sulbactam) associado a macrolídeo (azitromicina/claritromicina) — ou fluoroquinolona respiratória isolada.",
        "Amoxicilina oral em dose baixa isolada.",
        "Metronidazol isolado.",
        "Caspofungina IV."
      ],
      answerIndex: 1,
      explanation: "Na PAC em enfermaria, cobre-se pneumococo e atípicos com betalactâmico IV + macrolídeo (preferencialmente) ou monoterapia com fluoroquinolona respiratória (levofloxacino/moxifloxacino).",
      source: "SES-DF 2025 · SBPT PAC"
    }
  ]);

  // ==================== PNEUMOLOGIA · SEMANA 4 (TUBERCULOSE) ====================
  R.registerQuizQuestions("pneumologia", 4, [
    {
      id: "qz26v3_pneumo_w4_01",
      stem: "Paciente com suspeita de tuberculose pulmonar realiza TRM-TB (GeneXpert), que resulta 'Mycobacterium tuberculosis detectado, resistência à rifampicina NÃO detectada'. Qual é a conduta imediata segundo o Ministério da Saúde?",
      options: [
        "Aguardar cultura de 60 dias antes de iniciar tratamento.",
        "Iniciar imediatamente esquema básico RIPE (2RHZE / 4RH) e solicitar cultura/TS conforme protocolo.",
        "Iniciar esquema BPaLM para TB multidrogarresistente.",
        "Repetir três baciloscopias negativas antes de tratar.",
        "Prescrever apenas isoniazida isolada por 9 meses."
      ],
      answerIndex: 1,
      explanation: "TRM-TB positivo com rifampicina sensível autoriza início imediato do esquema básico (2RHZE / 4RH). Casos específicos (ex.: retratamento, HIV+, população vulnerável) também devem ter cultura + teste de sensibilidade coletados.",
      source: "ENARE 2025 · MS Manual TB Brasil"
    },
    {
      id: "qz26v3_pneumo_w4_02",
      stem: "Durante o 2º mês de tratamento RIPE, um paciente desenvolve redução progressiva da acuidade visual e discromatopsia para verde-vermelho. Qual fármaco do esquema é o principal responsável e qual conduta deve ser tomada?",
      options: [
        "Rifampicina; suspender imediatamente e trocar por levofloxacino.",
        "Etambutol (neurite óptica retrobulbar); suspender o etambutol imediatamente e encaminhar ao oftalmologista.",
        "Isoniazida; aumentar a dose de piridoxina apenas.",
        "Pirazinamida; administrar alopurinol.",
        "Rifampicina; tranquilizar pois é efeito transitório igual à urina alaranjada."
      ],
      answerIndex: 1,
      explanation: "O etambutol pode causar neurite óptica dose-dependente (perda visual e discromatopsia verde-vermelho). Deve ser suspenso prontamente para evitar lesão irreversível.",
      source: "USP-SP 2024 · MS Manual TB Brasil"
    },
    {
      id: "qz26v3_pneumo_w4_03",
      stem: "Contato intradomiciliar assintomático de 28 anos, radiografia de tórax normal, realiza Prova Tuberculínica (PT) com enduração de 9 mm. Sem comorbidades ou imunossupressão. Qual é a interpretação e conduta segundo o MS Brasil?",
      options: [
        "TB ativa; iniciar RIPE.",
        "Infecção latente (ILTB) confirmada (PT ≥ 5 mm em contato de TB pulmonar); indicar tratamento preventivo (ex.: 3HP — rifapentina + isoniazida semanal por 12 semanas).",
        "Exame negativo; apenas repetir em 5 anos.",
        "Indicar broncoscopia imediata.",
        "Vacinar com BCG imediatamente."
      ],
      answerIndex: 1,
      explanation: "Em contatos de TB pulmonar ativa e imunossuprimidos, PT ≥ 5 mm (ou IGRA positivo) confirma ILTB após afastar doença ativa. O esquema preferencial atual do MS é 3HP (rifapentina + isoniazida 1×/semana por 12 doses) ou alternativas 4R/6H/9H.",
      source: "SUS-SP 2025 · MS ILTB"
    },
    {
      id: "qz26v3_pneumo_w4_04",
      stem: "Em paciente com meningite tuberculosa (TB meningoencefálica) ou TB osteoarticular, qual é a duração total recomendada do esquema básico no Brasil e que adjuvante é indicado na forma meníngea?",
      options: [
        "6 meses sem corticoide.",
        "12 meses (2RHZE / 10RH); na forma meníngea associa-se corticosteroide (prednisona ou dexametasona) nas primeiras semanas.",
        "3 meses com pirazinamida isolada.",
        "24 meses de estreptomicina IM.",
        "4 meses apenas com rifampicina e etambutol."
      ],
      answerIndex: 1,
      explanation: "TB meningoencefálica e osteoarticular exigem 12 meses de tratamento (2 meses RHZE + 10 meses RH). Na meningite tuberculosa, o corticoide reduz mortalidade e sequelas neurológicas.",
      source: "UERJ 2024 · MS Manual TB Brasil"
    },
    {
      id: "qz26v3_pneumo_w4_05",
      stem: "Qual precaução de biossegurança hospitalar deve ser mantida para paciente internado com TB pulmonar bacilífera suspeita ou confirmada?",
      options: [
        "Apenas precaução de contato com luvas e avental.",
        "Precaução para aerossóis (quarto privativo com pressão negativa/ventilação adequada, porta fechada e máscara PFF2/N95 para profissionais; cirúrgica para o paciente ao transitar).",
        "Apenas precaução de gotículas (máscara cirúrgica para a equipe).",
        "Nenhuma precaução após 24 horas do início do antibiótico.",
        "Isolamento por 6 meses contínuos obrigatório."
      ],
      answerIndex: 1,
      explanation: "A tuberculose transmite-se por núcleos de Wells (aerossóis < 5 µm). Exige precaução respiratória para aerossóis (N95/PFF2 pela equipe) até melhora clínica e negativação baciloscópica conforme critérios do MS.",
      source: "HCPA 2025 · MS / ANVISA"
    }
  ]);

  // ==================== ENDOCRINOLOGIA · SEMANA 1 (DM2) ====================
  R.registerQuizQuestions("endocrinologia", 1, [
    {
      id: "qz26v3_endo_w1_01",
      stem: "Mulher de 57 anos com DM2 recém-diagnosticado, IMC 31 kg/m², histórico de infarto agudo do miocárdio prévio e TFGe 68 mL/min/1,73m². Qual terapia farmacológica inicial é prioritária segundo a Diretriz SBD 2026?",
      options: [
        "Glibenclamida em monoterapia.",
        "Agonista do receptor de GLP-1 ou inibidor de SGLT2 com benefício cardiovascular comprovado (em associação à metformina ou isolado conforme HbA1c/estratificação).",
        "Pioglitazona associada a insulina regular fixa.",
        "Acarbose isolada.",
        "Apenas orientação dietética por 12 meses."
      ],
      answerIndex: 1,
      explanation: "Na presença de doença cardiovascular aterosclerótica estabelecida (alto/muito alto risco CV), a SBD 2026 recomenda prioridade para aGLP-1 ou iSGLT2 com benefício CV comprovado, independentemente da HbA1c basal.",
      source: "ENARE 2025 · Diretriz SBD 2026"
    },
    {
      id: "qz26v3_endo_w1_02",
      stem: "Em relação ao rastreamento de nefropatia diabética em paciente adulto com DM2, quando iniciar a pesquisa anual de albuminúria e TFGe?",
      options: [
        "Apenas após 5 anos do diagnóstico.",
        "No momento do diagnóstico do DM2 e anualmente a partir de então.",
        "Somente quando a creatinina sérica ultrapassar 2,0 mg/dL.",
        "Apenas se houver edema de membros inferiores.",
        "Apenas em pacientes em uso de insulina."
      ],
      answerIndex: 1,
      explanation: "Diferentemente do DM1 (após 5 anos do diagnóstico), no DM2 o rastreamento de complicações microvasculares (retinopatia, nefropatia e neuropatia) inicia-se já ao diagnóstico, pois há latência assintomática prévia.",
      source: "USP-SP 2024 · Diretriz SBD 2026"
    },
    {
      id: "qz26v3_endo_w1_03",
      stem: "Qual é o efeito adverso carencial clássico associado ao uso crônico de metformina que deve ser rastreado periodicamente, sobretudo em pacientes com neuropatia periférica?",
      options: [
        "Deficiência de vitamina K.",
        "Deficiência de vitamina B12.",
        "Escorbuto (vitamina C).",
        "Deficiência severa de vitamina A.",
        "Raquitismo por vitamina D."
      ],
      answerIndex: 1,
      explanation: "O uso prolongado de metformina reduz a absorção ileal de vitamina B12 (dependente de cálcio). Recomenda-se dosar B12 periodicamente em pacientes em uso crônico, anemia megaloblástica ou neuropatia.",
      source: "PSU-MG 2024 · SBD 2026"
    },
    {
      id: "qz26v3_endo_w1_04",
      stem: "Homem de 49 anos assintomático apresenta glicemia de jejum = 129 mg/dL e HbA1c = 6,6% em uma primeira coleta, sem sintomas clássicos de hiperglicemia. Qual é a conduta diagnóstica correta?",
      options: [
        "Descartar diabetes e liberar por 5 anos.",
        "Já se confirma o diagnóstico de Diabetes Mellitus (dois exames distintos alterados na mesma amostra).",
        "Aguardar 6 meses sem exames para confirmar.",
        "Realizar obrigatoriamente teste de tolerância à lactose.",
        "Iniciar insulinoterapia basal-bolus imediata."
      ],
      answerIndex: 1,
      explanation: "Na ausência de sintomas francos de hiperglicemia, dois exames alterados (na mesma amostra ou em momentos diferentes — ex.: GJ ≥ 126 mg/dL + HbA1c ≥ 6,5%) confirmam o diagnóstico de DM.",
      source: "SUS-SP 2025 · SBD 2026"
    },
    {
      id: "qz26v3_endo_w1_05",
      stem: "Qual achado semiológico define neuropatia sensitivo-motora periférica diabética de perda de sensibilidade protetora no exame dos pés em ambulatório?",
      options: [
        "Aumento do reflexo aquileu e sinal de Babinski.",
        "Incapacidade de sentir o monofilamento de 10 g (Semmes-Weinstein) em pontos plantares associados à alteração de sensibilidade vibratória (diapasão 128 Hz).",
        "Presença exclusiva de varizes superficiais.",
        "Hipotensão ortostática isolada.",
        "Edema unilateral com empastamento de panturrilha."
      ],
      answerIndex: 1,
      explanation: "O rastreio ambulatorial do pé diabético combina o monofilamento de 10 g (fibras grossas/sensibilidade protetora) com diapasão de 128 Hz, sensibilidade dolorosa/térmica ou reflexo aquileu.",
      source: "UNICAMP 2024 · SBD 2026 / Porto Semiologia"
    }
  ]);

  // ==================== ENDOCRINOLOGIA · SEMANA 2 (DM1 & CAD) ====================
  R.registerQuizQuestions("endocrinologia", 2, [
    {
      id: "qz26v3_endo_w2_01",
      stem: "Paciente de 19 anos em cetoacidose diabética (CAD) chega com glicemia 440 mg/dL, pH 7,12, HCO3- 9 mEq/L, cetonemia 5,2 mmol/L e potássio sérico de 3,0 mEq/L. Qual é a prioridade imediata antes de iniciar a infusão de insulina regular IV?",
      options: [
        "Iniciar insulina em bolus de 0,5 U/kg IV imediato.",
        "Adiar a insulina, iniciar hidratação venosa e repor potássio (KCl IV) até K+ ≥ 3,3 mEq/L.",
        "Administrar bicarbonato de sódio 8,4% em bolus.",
        "Prescrever furosemida IV.",
        "Iniciar metformina pela sonda nasogástrica."
      ],
      answerIndex: 1,
      explanation: "Na CAD com K+ < 3,3 mEq/L, iniciar insulina antes da reposição de potássio pode causar deslocamento intracelular rápido do K+ e arritmias fatais. Prioriza-se expansão volêmica + reposição de K+ até ≥ 3,3 mEq/L.",
      source: "USP-SP 2025 · SBD 2026 / ADA"
    },
    {
      id: "qz26v3_endo_w2_02",
      stem: "Durante o tratamento da CAD, a glicemia capilar cai para 190 mg/dL, porém o paciente ainda mantém pH 7,22, HCO3- 12 mEq/L e ânion gap de 18. Qual é a conduta correta?",
      options: [
        "Suspender a insulina IV imediatamente e dar alta.",
        "Manter a insulina IV em bomba, reduzir a taxa se necessário e adicionar solução glicosada (SG 5%) para evitar hipoglicemia até resolver a cetoacidose.",
        "Dobrar a dose de insulina regular sem glicose.",
        "Trocar diretamente para glibenclamida oral.",
        "Administrar glucagon IM."
      ],
      answerIndex: 1,
      explanation: "A correção da glicemia ocorre antes da resolução da cetoacidose. Ao atingir ≤ 200 mg/dL (SBD/ADA), adiciona-se SG 5% mantendo a insulina IV até normalizar pH (> 7,30), bicarbonato (≥ 15–18 mEq/L) e ânion gap.",
      source: "ENARE 2024 · SBD 2026"
    },
    {
      id: "qz26v3_endo_w2_03",
      stem: "Qual critério permite suspender a bomba de insulina IV na CAD após resolução bioquímica e iniciar a transição para insulina subcutânea?",
      options: [
        "Glicemia < 300 mg/dL apenas.",
        "Glicemia < 200 mg/dL + pelo menos dois critérios (pH > 7,30; HCO3- ≥ 15–18 mEq/L; ânion gap normal), aplicando insulina basal SC 1–2 horas antes de desligar a bomba IV.",
        "Desligar a bomba IV 4 horas antes de aplicar a insulina SC.",
        "Normalização isolada do sódio corrigido.",
        "Ausência de vômitos por 15 minutos."
      ],
      answerIndex: 1,
      explanation: "A sobreposição obrigatória de 1–2 horas entre a insulina basal SC e o desligamento da bomba IV impede rebote rápido da cetogênese e recorrência da CAD.",
      source: "SUS-SP 2024 · SBD 2026"
    },
    {
      id: "qz26v3_endo_w2_04",
      stem: "Qual é a fisiopatologia primária do diabetes mellitus tipo 1A?",
      options: [
        "Resistência insulínica hepática isolada.",
        "Destruição autoimune mediada por células T das células beta pancreáticas, com autoanticorpos (anti-GAD, anti-IA2, anti-ZnT8, anti-insulina).",
        "Defeito monogênico autossômico dominante da glicoquinase (MODY 2).",
        "Excesso primário de hormônio de crescimento.",
        "Secreção ectópica de glucagon por tumor pulmonar."
      ],
      answerIndex: 1,
      explanation: "O DM1A (forma mais comum) decorre de destruição autoimune das células beta pancreáticas, levando à deficiência absoluta de insulina e tendência à cetose.",
      source: "PSU-MG 2025 · Williams 15ª ed. / SBD 2026"
    },
    {
      id: "qz26v3_endo_w2_05",
      stem: "Jovem com DM1 apresenta glicemia de jejum persistentemente elevada (195 mg/dL), porém monitorização contínua (CGM) revela hipoglicemia (48 mg/dL) às 03:00 da madrugada. Qual fenômeno explica esse achado e qual é o ajuste adequado?",
      options: [
        "Fenômeno do alvorecer; aumentar a insulina basal noturna.",
        "Efeito Somogyi (hiperglicemia de rebote pós-hipoglicemia noturna); reduzir a dose de insulina basal/NPH noturna.",
        "CAD euglicêmica; suspender todas as insulinas.",
        "Resistência extrema à insulina; dobrar a NPH ao deitar.",
        "Diabetes insipidus; iniciar desmopressina."
      ],
      answerIndex: 1,
      explanation: "O efeito Somogyi ocorre quando excesso de insulina noturna provoca hipoglicemia de madrugada seguida de descarga contrarreguladora (glucagon, cortisol, adrenalina) e hiperglicemia matinal. A conduta é reduzir a dose noturna.",
      source: "AMP-PR 2025 · Lúcio Vilar 8ª ed."
    }
  ]);

  // ==================== ENDOCRINOLOGIA · SEMANA 3 (TIREOIDE) ====================
  R.registerQuizQuestions("endocrinologia", 3, [
    {
      id: "qz26v3_endo_w3_01",
      stem: "Mulher de 36 anos apresenta palpitações, perda ponderal, tremor fino, bócio difuso com sopro e oftalmopatia bilateral (exoftalmia). TSH suprimido (< 0,01 mUI/L) e T4 livre elevado. Qual autoanticorpo confirma a etiologia mais provável?",
      options: [
        "Anti-TPO isolado.",
        "TRAb (anticorpo antirreceptor de TSH).",
        "Antitireoglobulina isolado.",
        "Anti-GAD.",
        "Antinuclear (FAN)."
      ],
      answerIndex: 1,
      explanation: "Bócio difuso + orbitopatia + hipertireoidismo caracterizam a Doença de Graves. O TRAb (anticorpo estimulador do receptor de TSH) é o marcador sorológico específico.",
      source: "USP-SP 2025 · SBEM / ATA"
    },
    {
      id: "qz26v3_endo_w3_02",
      stem: "Gestante de 9 semanas diagnosticada com hipertireoidismo por Doença de Graves necessita de antitireoidiano. Qual droga é preferencial no PRIMEIRO trimestre da gestação para minimizar risco de malformações?",
      options: [
        "Metimazol em dose alta.",
        "Propiltiouracil (PTU) no 1º trimestre (avaliando transição para metimazol no 2º trimestre devido à hepatotoxicidade).",
        "Iodo radioativo (I-131).",
        "Apenas levotiroxina.",
        "Amiodarona oral."
      ],
      answerIndex: 1,
      explanation: "No 1º trimestre gestacional, prefere-se propiltiouracil (menor risco de embriopatia/aplasia cútis comparado ao metimazol). Iodo radioativo é absolutamente contraindicado na gravidez.",
      source: "ENARE 2025 · SBEM / ATA"
    },
    {
      id: "qz26v3_endo_w3_03",
      stem: "Paciente com tireoidite subaguda (de Quervain) pós-quadro viral apresenta dor cervical anterior intensa irradiada para mandíbula, VHS muito elevado, TSH suprimido, T4L aumentado e cintilografia com captação MUITO baixa. Qual é o tratamento correto?",
      options: [
        "Propiltiouracil em dose alta por 18 meses.",
        "AINEs (ou corticosteroide oral se dor refratária/intensa) e betabloqueador para sintomas adrenérgicos — sem antitireoidianos.",
        "Tireoidectomia total de urgência.",
        "Iodo radioativo imediato.",
        "Antibiótico IV de amplo espectro."
      ],
      answerIndex: 1,
      explanation: "A tireoidite subaguda é inflamatória autolimitada (destruição folicular com liberação hormonal, captação baixa). Antitireoidianos não funcionam; tratam-se dor e sintomas com AINEs/corticoides e betabloqueador.",
      source: "SUS-SP 2024 · Lúcio Vilar 8ª ed."
    },
    {
      id: "qz26v3_endo_w3_04",
      stem: "Paciente realiza ultrassonografia de tireoide que mostra nódulo sólido hipoecoico de 1,4 cm com margens irregulares, mais alto que largo e microcalcificações (ACR TI-RADS 5). Qual é a conduta diagnóstica indicada?",
      options: [
        "Apenas repetir ultrassom em 5 anos.",
        "Punção aspirativa por agulha fina (PAAF) guiada por ultrassonografia (limiar TI-RADS 5: ≥ 1,0 cm).",
        "Prescrever levotiroxina supressiva.",
        "Solicitar cintilografia com iodo radioativo mesmo com TSH normal.",
        "Alta definitiva sem seguimento."
      ],
      answerIndex: 1,
      explanation: "No sistema ACR TI-RADS, nódulos altamente suspeitos (TR5) têm indicação de PAAF quando medem ≥ 1,0 cm (e acompanhamento se 0,5–0,9 cm).",
      source: "HCPA 2025 · SBEM / ACR TI-RADS"
    },
    {
      id: "qz26v3_endo_w3_05",
      stem: "No hipotireoidismo subclínico (TSH elevado com T4 livre normal) em adulto assintomático de 45 anos sem gestação, qual patamar de TSH costuma indicar tratamento com levotiroxina?",
      options: [
        "Qualquer TSH acima de 4,0 mUI/L.",
        "TSH persistentemente ≥ 10 mUI/L (ou entre 4,5–9,9 mUI/L em situações selecionadas como gestação, sintomas claros, risco CV ou anti-TPO+).",
        "Somente quando TSH > 100 mUI/L.",
        "Nunca tratar hipotireoidismo subclínico.",
        "Tratar com metimazol."
      ],
      answerIndex: 1,
      explanation: "Após confirmar com nova dosagem em 2–3 meses, TSH ≥ 10 mUI/L tem indicação consistente de reposição com levotiroxina pelo risco aumentado de progressão para hipotireoidismo manifesto e doença CV.",
      source: "PSU-MG 2024 · SBEM"
    }
  ]);

  // ==================== ENDOCRINOLOGIA · SEMANA 4 (OBESIDADE & SM) ====================
  R.registerQuizQuestions("endocrinologia", 4, [
    {
      id: "qz26v3_endo_w4_01",
      stem: "Segundo os critérios clínicos utilizados no Brasil (NCEP-ATP III / SBD), qual combinação confirma Síndrome Metabólica em um paciente masculino?",
      options: [
        "Apenas IMC ≥ 25 kg/m² e LDL ≥ 130 mg/dL.",
        "Pelo menos 3 de 5: cintura ≥ 102 cm (ou ≥ 90–94 cm em critérios IDF/latino), triglicerídeos ≥ 150 mg/dL, HDL < 40 mg/dL, PA ≥ 130/85 mmHg e glicemia de jejum ≥ 100 mg/dL.",
        "TSH elevado + ácido úrico > 7 mg/dL + idade > 60 anos.",
        "Exclusivamente HbA1c ≥ 6,5%.",
        "Obesidade grau III isolada sem alteração laboratorial."
      ],
      answerIndex: 1,
      explanation: "A síndrome metabólica exige ≥ 3 dos 5 critérios clássicos (adiposidade visceral, hipertrigliceridemia, HDL baixo, PA elevada e disglicemia de jejum/tratamento).",
      source: "ENARE 2024 · SBEM / SBD 2026"
    },
    {
      id: "qz26v3_endo_w4_02",
      stem: "Mulher de 46 anos com obesidade (IMC 36 kg/m²), sem DM2, possui histórico pessoal de carcinoma medular de tireoide (CMT) tratado há 3 anos. Qual classe antiobesidade é CONTRAINDICADA?",
      options: [
        "Orlistate.",
        "Agonistas de GLP-1 e agonista duplo GIP/GLP-1 (liraglutida, semaglutida, tirzepatida).",
        "Naltrexona + bupropiona.",
        "Topiramato.",
        "Plano alimentar hipocalórico."
      ],
      answerIndex: 1,
      explanation: "História pessoal ou familiar de carcinoma medular de tireoide (CMT) ou síndrome de neoplasia endócrina múltipla tipo 2 (NEM2) é contraindicação formal ao uso de aGLP-1 e tirzepatida.",
      source: "USP-SP 2025 · SBEM / ABESO"
    },
    {
      id: "qz26v3_endo_w4_03",
      stem: "Homem de 52 anos com IMC 38 kg/m² e diabetes mellitus tipo 2 mal controlado, esteatose hepática metabólica (MASLD) e falha de tratamento clínico otimizado pergunta sobre cirurgia bariátrica/metabólica. Qual afirmação está correta pelas normativas brasileiras vigentes?",
      options: [
        "Apenas pacientes com IMC > 50 kg/m² podem operar.",
        "Pacientes com IMC ≥ 35 kg/m² e comorbidades (ou IMC ≥ 40 kg/m² isolado), e em indicações específicas de cirurgia metabólica para DM2 refratário com IMC ≥ 30 kg/m², podem ser candidatos após avaliação multiprofissional.",
        "Cirurgia bariátrica cura definitivamente todas as comorbidades sem necessidade de suplementação vitamínica.",
        "Banda gástrica é a técnica mais eficaz contra DM2.",
        "O uso de álcool ativo grave não contraindica o procedimento."
      ],
      answerIndex: 1,
      explanation: "As diretrizes CFM/SBCBM contemplam IMC ≥ 40 kg/m² ou ≥ 35 kg/m² com comorbidades (e protocolo metabólico para DM2 não controlado com IMC 30–34,9 kg/m²), exigindo acompanhamento nutricional e reposição vitalícia.",
      source: "UNICAMP 2025 · CFM / ABESO"
    },
    {
      id: "qz26v3_endo_w4_04",
      stem: "Qual hormônio gastrointestinal é secretado principalmente pelas células X/A do fundo gástrico durante o jejum, estimula o apetite no hipotálamo e tem sua concentração acentuadamente reduzida após gastrectomia vertical (sleeve)?",
      options: [
        "Leptina.",
        "Grelina.",
        "GLP-1.",
        "Adiponectina.",
        "Colecistocinina."
      ],
      answerIndex: 1,
      explanation: "A grelina é o principal hormônio orexígeno periférico, produzido majoritariamente no fundo gástrico. A ressecção do fundo na gastrectomia vertical reduz drasticamente seus níveis.",
      source: "SUS-SP 2024 · Guyton & Hall 15ª ed."
    },
    {
      id: "qz26v3_endo_w4_05",
      stem: "Sobre o mecanismo de ação do orlistate no tratamento farmacológico da obesidade, qual é a afirmação correta?",
      options: [
        "Agonista central de receptores 5-HT2C.",
        "Inibidor reversível das lipases gástrica e pancreática, reduzindo a absorção intestinal de cerca de 30% das gorduras ingeridas.",
        "Bloqueador do cotransportador renal SGLT2.",
        "Antagonista dos receptores opioides mu.",
        "Estimulante direto da tireoide."
      ],
      answerIndex: 1,
      explanation: "O orlistate inibe lipases gastrointestinais diminuindo em ~30% a absorção de triglicerídeos dietéticos; seus efeitos adversos típicos são esteatorreia, flatulência e redução da absorção de vitaminas lipossolúveis (A, D, E, K).",
      source: "SES-DF 2024 · SBEM / ABESO"
    }
  ]);

  // ==================== NEFROLOGIA · SEMANA 1 (DHE & ÁCIDO-BÁSICO) ====================
  R.registerQuizQuestions("nefrologia", 1, [
    {
      id: "qz26v3_nefro_w1_01",
      stem: "Homem de 62 anos com Na+ sérico = 114 mEq/L há 4 dias (hiponatremia crônica) inicia correção com salina hipertônica após episódio de confusão mental leve. Qual é o limite máximo seguro de elevação do sódio em 24 horas para prevenir a síndrome de desmielinização osmótica?",
      options: [
        "18–20 mEq/L em 24h.",
        "Até 8 mEq/L em 24h (preferencialmente 4–6 mEq/L em pacientes de alto risco como etilistas, desnutridos ou hepatopatas).",
        "0,5 mEq/L em 48h.",
        "Normalizar diretamente para 140 mEq/L em 6 horas.",
        "Não há limite quando há uso de salina 0,9%."
      ],
      answerIndex: 1,
      explanation: "Na hiponatremia crônica (> 48 h), elevar o Na+ além de 8–10 mEq/L em 24h (ou > 8 em alto risco) predispõe à desmielinização osmótica (mielinólise pontina central).",
      source: "USP-SP 2025 · Riella 7ª ed. / SBN"
    },
    {
      id: "qz26v3_nefro_w1_02",
      stem: "Paciente com hipercalemia aguda (K+ = 6,9 mEq/L) apresenta ondas T apiculadas e alargamento do complexo QRS no ECG. Qual é a PRIMEIRA intervenção imediata a ser administrada?",
      options: [
        "Resina de troca oral (poliestirenossulfonato de cálcio).",
        "Gluconato de cálcio 10% IV (1 ampola de 10 mL em 2–5 min) para estabilização imediata da membrana miocárdica.",
        "Furosemida oral em dose baixa.",
        "Solução polarizante somente após 1 hora.",
        "Bicarbonato oral."
      ],
      answerIndex: 1,
      explanation: "Sempre que houver alteração eletrocardiográfica na hipercalemia, a prioridade imediata é estabilizar o limiar de membrana miocárdica com gluconato de cálcio IV (ação em 1–3 min, não reduz o K+ sérico), seguido de medidas de shift intracelular e eliminação.",
      source: "ENARE 2025 · Brenner & Rector 12ª ed. / SBN"
    },
    {
      id: "qz26v3_nefro_w1_03",
      stem: "Gasometria arterial de paciente séptico revela: pH = 7,24, pCO2 = 30 mmHg, HCO3- = 12 mEq/L, Na+ = 138 mEq/L, Cl- = 100 mEq/L. Calcule o ânion gap e a pCO2 esperada pela fórmula de Winter:",
      options: [
        "AG = 10 (normal); distúrbio puro.",
        "AG = 26 (elevado); pCO2 esperada (Winter) = 26 ± 2 mmHg (24–28), indicando acidose metabólica de AG elevado + discreta acidose respiratória associada.",
        "AG = 26; alcalose respiratória associada.",
        "AG = 6; acidose hiperclorêmica.",
        "Gasometria completamente normal."
      ],
      answerIndex: 1,
      explanation: "AG = Na - (Cl + HCO3) = 138 - (100 + 12) = 26 mEq/L (elevado). Fórmula de Winter: pCO2 esperada = (1,5 × 12) + 8 ± 2 = 26 ± 2 mmHg. Como a pCO2 medida (30 mmHg) é > 28, há acidose respiratória associada.",
      source: "UNICAMP 2024 · Riella 7ª ed."
    },
    {
      id: "qz26v3_nefro_w1_04",
      stem: "Jovem com vômitos incoercíveis há 5 dias apresenta pH = 7,52, HCO3- = 36 mEq/L, pCO2 = 46 mmHg, K+ = 2,9 mEq/L e cloro urinário = 8 mEq/L. Qual é o diagnóstico ácido-básico e o tratamento de escolha?",
      options: [
        "Alcalose metabólica cloro-resistente; espironolactona.",
        "Alcalose metabólica cloro-responsiva (Cl- urinário < 15–20 mEq/L); reposição volêmica com SF 0,9% + reposição de KCl IV/VO.",
        "Acidose metabólica hiperclorêmica; bicarbonato IV.",
        "Alcalose respiratória aguda; intubação imediata.",
        "Acidose tubular renal tipo 1."
      ],
      answerIndex: 1,
      explanation: "Vômitos causam perda de HCl e contração volêmica com alcalose metabólica cloro-responsiva (Cl- urinário baixo). A reposição de SF 0,9% e KCl restaura o volume e permite excreção renal de bicarbonato.",
      source: "SUS-SP 2024 · Riella 7ª ed."
    },
    {
      id: "qz26v3_nefro_w1_05",
      stem: "Na fisiologia tubular renal (Guyton), qual segmento do néfron é responsável pela reabsorção de cerca de 65% do sódio, água e bicarbonato filtrados, além de toda a glicose em condições normais?",
      options: [
        "Alça de Henle ascendente espessa.",
        "Túbulo contorcido proximal.",
        "Túbulo coletor medular interno.",
        "Túbulo contorcido distal tardio.",
        "Mácula densa."
      ],
      answerIndex: 1,
      explanation: "O túbulo proximal reabsorve ~65% do sódio e água, ~80–85% do bicarbonato filtrado e praticamente 100% da glicose e aminoácidos (via SGLT2/SGLT1 e outros cotransportadores).",
      source: "PSU-MG 2025 · Guyton & Hall 15ª ed."
    }
  ]);

  // ==================== NEFROLOGIA · SEMANA 2 (LRA) ====================
  R.registerQuizQuestions("nefrologia", 2, [
    {
      id: "qz26v3_nefro_w2_01",
      stem: "Homem de 72 anos com creatinina basal de 1,0 mg/dL evolui após sepse abdominal para creatinina de 2,4 mg/dL em 48 horas e débito urinário de 0,4 mL/kg/h por 14 horas. Qual é o estadiamento KDIGO da Lesão Renal Aguda?",
      options: [
        "KDIGO 1.",
        "KDIGO 2 (creatinina 2,0–2,9× o basal e DU < 0,5 mL/kg/h por ≥ 12 h).",
        "KDIGO 3.",
        "Doença renal crônica G3b.",
        "Função renal normal para a idade."
      ],
      answerIndex: 1,
      explanation: "Pelo KDIGO: Estágio 1 = Cr 1,5–1,9× (ou +0,3 mg/dL em 48h) ou DU < 0,5 mL/kg/h por 6–12h; Estágio 2 = Cr 2,0–2,9× ou DU < 0,5 mL/kg/h por ≥ 12h; Estágio 3 = Cr ≥ 3× ou ≥ 4,0 mg/dL ou TRS.",
      source: "ENARE 2025 · KDIGO LRA / SBN"
    },
    {
      id: "qz26v3_nefro_w2_02",
      stem: "Na diferenciação laboratorial entre LRA pré-renal e necrose tubular aguda (NTA) em paciente sem uso recente de diuréticos, qual conjunto de achados favorece fortemente NTA (lesão intrínseca)?",
      options: [
        "FENa < 1%, osmolaridade urinária > 500 mOsm/kg e cilindros hialinos.",
        "FENa > 2%, sódio urinário > 40 mEq/L, osmolaridade urinária < 350 mOsm/kg e cilindros granulosos pigmentados ('lamacentos').",
        "Relação ureia/creatinina plasmática > 40.",
        "Cilindros hemáticos exclusivamente.",
        "FEUreia < 35%."
      ],
      answerIndex: 1,
      explanation: "Na NTA há perda da capacidade de reabsorção de sódio e de concentração urinária (FENa > 2%, UNa > 40, UOsm baixa), além de cilindros epiteliais e granulosos marrons/lamacentos.",
      source: "USP-SP 2024 · Riella 7ª ed."
    },
    {
      id: "qz26v3_nefro_w2_03",
      stem: "Qual das condições abaixo representa indicação ABSOLUTA/URGENTE de terapia renal substitutiva (hemodiálise) na LRA?",
      options: [
        "Creatinina sérica de 2,8 mg/dL em paciente assintomático e normovolêmico.",
        "Hipercalemia refratária grave com alteração de ECG, acidose metabólica grave refratária (pH < 7,15), edema agudo de pulmão/hipervolemia refratária ou uremia sintomática (encefalopatia/pericardite).",
        "Oligúria de 3 horas responsiva a SF 0,9%.",
        "Aumento isolado de ureia para 70 mg/dL.",
        "Uso recente de contraste iodado sem sintomas."
      ],
      answerIndex: 1,
      explanation: "O mnemônico AEIOU resume as indicações clássicas de urgência dialítica: Acidose refratária, Eletrólitos (hipercalemia refratária), Intoxicação dialisável, Overload (hipervolemia refratária) e Uremia sintomática.",
      source: "HCPA 2025 · SBN / KDIGO"
    },
    {
      id: "qz26v3_nefro_w2_04",
      stem: "Qual estratégia farmacológica apresenta evidência comprovada para prevenção de lesão renal aguda associada ao contraste iodado em pacientes de alto risco?",
      options: [
        "Furosemida em dose alta antes do exame.",
        "Hidratação venosa com cristaloide isotônico (SF 0,9% ou Ringer lactato) antes e após o procedimento e suspensão transitória de nefrotóxicos.",
        "Dopamina em dose 'renal'.",
        "Manitol em bolus.",
        "Corticosteroide IV profilático."
      ],
      answerIndex: 1,
      explanation: "Expansão volêmica cautelosa com cristaloide isotônico e minimização do volume de contraste de baixa/isosmolaridade são as medidas padrão-ouro de nefroproteção; dopamina e furosemida não são recomendadas.",
      source: "SUS-SP 2024 · KDIGO"
    },
    {
      id: "qz26v3_nefro_w2_05",
      stem: "Paciente vítima de soterramento apresenta urina escura (vermelho-acastanhada), fita reagente fortemente positiva para sangue com poucas hemácias à microscopia, CPK = 42.000 U/L e hipocalcemia inicial. Qual é o diagnóstico e a pedra angular do tratamento?",
      options: [
        "Glomerulonefrite pós-estreptocócica; prednisona.",
        "Rabdomiólise com mioglobinúria; hidratação venosa vigorosa precoce visando débito urinário adequado (200–300 mL/h).",
        "Cistite hemorrágica; ciprofloxacino.",
        "Nefrolitíase obstrutiva; analgesia isolada.",
        "Síndrome nefrótica por lesão mínima."
      ],
      answerIndex: 1,
      explanation: "CPK muito elevada + fita positiva para heme sem hematúria microscópica confirma rabdomiólise/mioglobinúria. A expansão volêmica precoce vigorosa previne NTA e precipitação intratubular de mioglobina.",
      source: "UERJ 2024 · Harrison 22ª ed. / SBN"
    }
  ]);

  // ==================== NEFROLOGIA · SEMANA 3 (DRC) ====================
  R.registerQuizQuestions("nefrologia", 3, [
    {
      id: "qz26v3_nefro_w3_01",
      stem: "Homem de 64 anos com DM2 e DRC apresenta em dois exames separados por 4 meses: TFGe (CKD-EPI 2021) = 42 mL/min/1,73m² e relação albumina/creatinina urinária (RAC) = 420 mg/g. Qual é o estadiamento KDIGO 2024 correto?",
      options: [
        "G2 A1.",
        "G3b A3 (alto/muito alto risco de progressão).",
        "G3a A2.",
        "G4 A1.",
        "Normal."
      ],
      answerIndex: 1,
      explanation: "Pela classificação CGA do KDIGO 2024: G3b = 30–44 mL/min/1,73m²; A3 = RAC > 300 mg/g (albuminúria gravemente aumentada).",
      source: "ENARE 2025 · KDIGO DRC 2024"
    },
    {
      id: "qz26v3_nefro_w3_02",
      stem: "Paciente com DRC estágio G3b A3 em uso de dose máxima tolerada de losartana mantém PA = 128 × 76 mmHg e K+ = 4,3 mEq/L. Qual medicação reduz comprovadamente a progressão da DRC e eventos cardiovasculares mesmo com TFGe até 20 mL/min/1,73m²?",
      options: [
        "Ibuprofeno 600 mg/dia.",
        "Inibidor de SGLT2 (empagliflozina ou dapagliflozina).",
        "Suplemento de potássio profilático.",
        "Associação de enalapril à losartana.",
        "Gentamicina profilática."
      ],
      answerIndex: 1,
      explanation: "Pela diretriz KDIGO DRC 2024, recomenda-se iniciar iSGLT2 em pacientes com DRC (com ou sem DM2) quando TFGe ≥ 20 mL/min/1,73m², mantendo mesmo se cair abaixo de 20 até início de TRS ou intolerância.",
      source: "USP-SP 2025 · KDIGO DRC 2024"
    },
    {
      id: "qz26v3_nefro_w3_03",
      stem: "Na investigação de anemia da DRC (normocítica e normocrômica, Hb 9,4 g/dL), antes de iniciar agente estimulador da eritropoiese (alfaepoetina), qual avaliação e correção deve obrigatoriamente preceder a terapia?",
      options: [
        "Dosagem de vitamina C.",
        "Avaliação do perfil de ferro (ferritina e saturação de transferrina) e reposição de ferro caso deficiente.",
        "Indicação direta de transfusão semanal.",
        "Suspensão de toda ingesta proteica.",
        "Biópsia de medula óssea em todos os casos."
      ],
      answerIndex: 1,
      explanation: "A deficiência funcional ou absoluta de ferro é a principal causa de hiporresposta aos agentes estimuladores de eritropoiese (AEE). Deve-se checar e repor ferro antes de iniciar AEE.",
      source: "PSU-MG 2024 · KDIGO Anemia / SBN"
    },
    {
      id: "qz26v3_nefro_w3_04",
      stem: "Sobre o distúrbio mineral e ósseo da DRC (DMO-DRC), qual é a sequência fisiopatológica clássica observada com a queda progressiva da filtração glomerular?",
      options: [
        "Hipofosfatemia → excesso de calcitriol → queda de PTH.",
        "Retenção de fosfato e elevação de FGF-23 → redução da ativação renal de vitamina D (calcitriol) → hipocalcemia relativa → hiperparatireoidismo secundário (PTH elevado).",
        "Hipercalcemia primária → supressão de PTH.",
        "Ausência total de alterações ósseas até DRC estágio 5.",
        "Aumento isolado de calcitonina sem ação do PTH."
      ],
      answerIndex: 1,
      explanation: "A perda de néfrons reduz excreção de fosfato e eleva FGF-23, que inibe a 1-alfa-hidroxilase renal (queda do calcitriol). Menor absorção de cálcio e hiperfosfatemia estimulam continuamente a secreção de PTH.",
      source: "UNICAMP 2025 · Riella 7ª ed. / KDIGO"
    },
    {
      id: "qz26v3_nefro_w3_05",
      stem: "Qual é a principal causa de morte em pacientes portadores de Doença Renal Crônica em todos os estágios (incluindo pacientes em hemodiálise)?",
      options: [
        "Insuficiência hepática aguda.",
        "Doenças cardiovasculares (IAM, insuficiência cardíaca, AVC e arritmias).",
        "Hemorragia digestiva alta.",
        "Pancreatite aguda.",
        "Neoplasia primária de tireoide."
      ],
      answerIndex: 1,
      explanation: "A DRC é um dos mais potentes amplificadores de risco cardiovascular; a maioria dos pacientes vai a óbito por evento cardiovascular antes mesmo de evoluir para falência renal dialítica.",
      source: "SUS-SP 2025 · KDIGO DRC 2024"
    }
  ]);

  // ==================== NEFROLOGIA · SEMANA 4 (HEMODIÁLISE) ====================
  R.registerQuizQuestions("nefrologia", 4, [
    {
      id: "qz26v3_nefro_w4_01",
      stem: "Qual princípio físico explica predominantemente a remoção de pequenos solutos (como ureia e potássio) na hemodiálise convencional através da membrana semipermeável?",
      options: [
        "Osmose reversa exclusiva.",
        "Difusão (movimento de solutos do sangue para o dialisato a favor do gradiente de concentração).",
        "Pinocitose ativa.",
        "Secreção tubular.",
        "Absorção linfática."
      ],
      answerIndex: 1,
      explanation: "Na hemodiálise convencional, pequenos solutos (ureia, creatinina, K+) são removidos principalmente por difusão; já a remoção de água (excesso volêmico) ocorre por ultrafiltração (pressão hidrostática transmembrana).",
      source: "ENARE 2024 · Riella 7ª ed."
    },
    {
      id: "qz26v3_nefro_w4_02",
      stem: "Qual é o acesso vascular de PRIMEIRA escolha para hemodiálise crônica de manutenção devido à menor taxa de infecção, menor risco de trombose e maior sobrevida do acesso?",
      options: [
        "Cateter venoso central não tunelizado (Shilley) femoral.",
        "Fístula arteriovenosa (FAV) nativa (ex.: radiocefálica de Brescia-Cimino).",
        "Cateter venoso subclávio permanente.",
        "Punção venosa periférica comum a cada sessão.",
        "Acesso arterial radial direto."
      ],
      answerIndex: 1,
      explanation: "A fístula arteriovenosa (FAV) nativa é o padrão-ouro para hemodiálise crônica (menor mortalidade, menor risco infeccioso e maior durabilidade em relação a enxertos e cateteres).",
      source: "USP-SP 2024 · SBN / KDOQI"
    },
    {
      id: "qz26v3_nefro_w4_03",
      stem: "Paciente inicia sua primeira sessão de hemodiálise de alta eficiência por uremia grave (ureia = 290 mg/dL) e, ao final da sessão, evolui com cefaleia intensa, náuseas, agitação e convulsão tônico-clônica. Qual é a complicação clássica e como preveni-la?",
      options: [
        "Reação anafilática ao dialisador; trocar por hemodiálise diária longa de 8h na primeira vez.",
        "Síndrome do desequilíbrio dialítico (edema cerebral por gradiente osmótico após depuração rápida de ureia); prevenir com sessões iniciais mais curtas, menor fluxo de sangue e menor eficiência.",
        "Hipotensão intradialítica benigna; apenas elevar os pés.",
        "Embolia gordurosa; anticoagulação plena.",
        "Tamponamento cardíaco; iniciar nitroprussiato."
      ],
      answerIndex: 1,
      explanation: "A retirada muito rápida de ureia plasmática cria gradiente osmótico em relação ao tecido cerebral (ureia cai mais devagar no SNC), causando edema cerebral agudo. Sessões iniciais curtas e suaves evitam o quadro.",
      source: "HCPA 2024 · Riella 7ª ed."
    },
    {
      id: "qz26v3_nefro_w4_04",
      stem: "Qual é a complicação aguda MAIS frequente durante as sessões de hemodiálise crônica?",
      options: [
        "Embolia gasosa fatal.",
        "Hipotensão intradialítica.",
        "Hemólise maciça.",
        "Choque anafilático ao óxido de etileno.",
        "Hipertermia maligna."
      ],
      answerIndex: 1,
      explanation: "A hipotensão intradialítica é a complicação mais comum da hemodiálise, frequentemente associada à taxa excessiva de ultrafiltração, ganho interdialítico elevado, disfunção autonômica e cardiopatia.",
      source: "PSU-MG 2025 · SBN / Brenner 12ª ed."
    },
    {
      id: "qz26v3_nefro_w4_05",
      stem: "Qual indicador clássico de adequação da dose de hemodiálise crônica (3×/semana) é monitorado mensalmente com meta mínima alvo de ≥ 1,2 por sessão (eKt/V ou spKt/V)?",
      options: [
        "Índice de massa corporal.",
        "Kt/V de ureia (depuração × tempo / volume de distribuição de ureia).",
        "Relação LDL/HDL.",
        "Clearance de amilase.",
        "Índice tornozelo-braquial."
      ],
      answerIndex: 1,
      explanation: "O spKt/V de ureia avalia a adequação da depuração dialítica; em regime de 3 sessões semanais, as diretrizes KDOQI/SBN recomendam alvo mínimo de spKt/V ≥ 1,2 (ideal ≥ 1,4).",
      source: "SES-PE 2025 · KDOQI / SBN"
    }
  ]);
})(window);
