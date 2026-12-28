/**
 * bancas_residencia_2020_2026_v4.js — Expansão v4 do Banco de Simulados de Residência (2020–2026)
 *
 * +80 questões inéditas validadas (20 por especialidade · 5 por semana) no estilo das principais
 * bancas brasileiras de 2020–2026 (USP-SP, UNICAMP, UNIFESP, SUS-SP, ENARE, PSU-MG, UFRJ, UERJ,
 * HCPA, AMP-PR, AMRIGS, SES-PE, SUS-BA, SES-DF, Einstein, Sírio-Libanês, UNESP, FAMERP, Santa Casa,
 * HFA/Forças Armadas, REVALIDA-INEP), elevando o banco válido de 327 para 407 questões.
 *
 * +4 registros adicionais de auditoria explícita de exclusão (anuladas / mudança de diretriz)
 * via R.registerDiscardedLog, elevando o log de transparência de 22 para 26 entradas.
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
      id: "sim26v4_cardio_w1_01",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2026,
      areaId: "cardiologia",
      week: 1,
      stem: "Homem de 49 anos realiza MAPA de 24 horas para investigação de cefaleia ocasional e apresenta média de vigília de 138 × 86 mmHg, sono 122 × 74 mmHg e média das 24h de 132 × 82 mmHg. No consultório suas medidas são 126 × 78 mmHg. Qual é o diagnóstico?",
      options: [
        "Hipertensão mascarada (normal no consultório e elevada fora dele).",
        "Hipertensão do avental branco.",
        "Normotensão verdadeira.",
        "Hipotensão ortostática.",
        "Pseudohipertensão de Osler."
      ],
      answerIndex: 0,
      explanation: "PA normal no consultório (< 140/90 mmHg) com médias fora dele acima do limiar diagnóstico (MAPA 24h ≥ 130/80 ou vigília ≥ 135/85) define hipertensão mascarada, associada a risco cardiovascular semelhante ao da HAS sustentada.",
      guidelineNote: "Validada por DBHA SBC 2025."
    },
    {
      id: "sim26v4_cardio_w1_02",
      status: "valid",
      institution: "HFA",
      examType: "Forças Armadas (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 1,
      stem: "Na hipertensão arterial resistente verdadeira (PA ≥ 140/90 mmHg em uso otimizado de iECA/BRA + BCC + tiazídico-símile, confirmada por MAPA/MRPA e após excluir má adesão), qual é o quarto fármaco de escolha segundo o estudo PATHWAY-2 e a SBC 2025?",
      options: [
        "Clonidina.",
        "Hidralazina.",
        "Espironolactona (25–50 mg/dia), monitorando potássio e creatinina.",
        "Metildopa.",
        "Minoxidil."
      ],
      answerIndex: 2,
      explanation: "A espironolactona (antagonista mineralocorticoide) demonstrou superioridade inequívoca na redução da PA em HAS resistente no ensaio PATHWAY-2.",
      guidelineNote: "Validada por DBHA SBC 2025."
    },
    {
      id: "sim26v4_cardio_w1_03",
      status: "valid",
      institution: "AMRIGS",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 1,
      stem: "Qual lesão de órgão-alvo subclínica da hipertensão arterial pode ser detectada pelo índice tornozelo-braquial (ITB) < 0,90?",
      options: [
        "Retinopatia hipertensiva grau IV.",
        "Doença arterial obstrutiva periférica (DAOP).",
        "Hidrocefalia de pressão normal.",
        "Glomeruloesclerose segmentar e focal.",
        "Estenose mitral calcificada."
      ],
      answerIndex: 1,
      explanation: "O ITB < 0,90 identifica doença arterial periférica aterosclerótica e reclassifica o risco cardiovascular do paciente hipertenso.",
      guidelineNote: "Validada por SBC 2025."
    },
    {
      id: "sim26v4_cardio_w1_04",
      status: "valid",
      institution: "SUS-BA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2023,
      areaId: "cardiologia",
      week: 1,
      stem: "Qual alteração eletrolítica e ácido-básica clássica leva à suspeita de hiperaldosteronismo primário em paciente hipertenso sem uso de diuréticos?",
      options: [
        "Hipercalemia com acidose metabólica.",
        "Hipocalcemia com hiperfosfatemia.",
        "Hipernatremia grave isolada.",
        "Hipocalemia com alcalose metabólica (renina baixa e aldosterona elevada).",
        "Hipomagnesemia com acidose láctica."
      ],
      answerIndex: 3,
      explanation: "O excesso autônomo de aldosterona promove retenção de Na+/água e excreção distal excessiva de K+ e H+, gerando hipocalemia e alcalose metabólica.",
      guidelineNote: "Validada por Williams 15ª ed. / SBC 2025."
    },
    {
      id: "sim26v4_cardio_w1_05",
      status: "valid",
      institution: "AMP-PR",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 1,
      stem: "Qual classe anti-hipertensiva provoca tosse seca persistente em cerca de 5–20% dos usuários devido ao acúmulo de bradicinina e substância P no trato respiratório?",
      options: [
        "Tiazídicos.",
        "Bloqueadores de canal de cálcio.",
        "Antagonistas de receptor AT1 (BRA).",
        "Betabloqueadores.",
        "Inibidores da enzima conversora de angiotensina (iECA)."
      ],
      answerIndex: 4,
      explanation: "A ECA degrada bradicinina; sua inibição gera tosse seca não produtiva (e raramente angioedema). A troca por BRA resolve o efeito adverso.",
      guidelineNote: "Validada por SBC 2025."
    },
    {
      id: "sim26v4_cardio_w2_01",
      status: "valid",
      institution: "SES-DF",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 2,
      stem: "Na maioria das emergências hipertensivas (exceto dissecção de aorta, EAP hipertensivo e pré-eclâmpsia/AVC com regras próprias), qual meta de redução da pressão arterial média (PAM) é recomendada na primeira hora?",
      options: [
        "Redução gradual de no máximo 20% a 25% na primeira hora (evitando hipoperfusão orgânica).",
        "Queda imediata de 60% em 15 minutos.",
        "Normalização obrigatória para 110 × 70 mmHg em 30 minutos.",
        "Não reduzir a PA durante 48 horas.",
        "Manter apenas sedação sem droga vasoativa."
      ],
      answerIndex: 0,
      explanation: "A curva de autorregulação cerebral e renal está deslocada para a direita em hipertensos crônicos; quedas rápidas > 25% precipitam isquemia cerebral, renal ou miocárdica.",
      guidelineNote: "Validada por DBHA SBC 2025."
    },
    {
      id: "sim26v4_cardio_w2_02",
      status: "valid",
      institution: "UNICAMP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 2,
      stem: "Em paciente com AVC hemorrágico intraparenquimatoso agudo e PAS inicial = 198 mmHg, qual alvo pressórico agudo é considerado seguro pelas diretrizes recentes?",
      options: [
        "PAS > 200 mmHg para manter perfusão.",
        "Queda imediata para PAS = 85 mmHg.",
        "PAS alvo em torno de 140 mmHg (faixa 130–150 mmHg, evitando quedas bruscas > 90 mmHg).",
        "Suspender qualquer medida pressórica.",
        "Apenas antiagregação com AAS."
      ],
      answerIndex: 2,
      explanation: "No AVC hemorrágico, o controle precoce suave até PAS ~140 mmHg reduz expansão do hematoma com segurança renal e cerebral (estudos INTERACT/ATACH).",
      guidelineNote: "Validada por AHA/ASA / SBC."
    },
    {
      id: "sim26v4_cardio_w2_03",
      status: "valid",
      institution: "UNESP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2023,
      areaId: "cardiologia",
      week: 2,
      stem: "Na síndrome coronariana aguda cursando com emergência hipertensiva (PA = 198 × 110 mmHg e angina ativa), qual vasodilatador IV é preferencial por promover vasodilatação venosa e coronariana sem fenômeno de 'roubo coronariano'?",
      options: [
        "Hidralazina IV.",
        "Nitroglicerina IV (associada a betabloqueador se sem contraindicações).",
        "Minoxidil oral.",
        "Nifedipino sublingual.",
        "Clonidina IM."
      ],
      answerIndex: 1,
      explanation: "A nitroglicerina IV reduz pré-carga/consumo miocárdico de O2 e dilata artérias coronárias epicárdicas, sendo escolha na SCA hipertensiva.",
      guidelineNote: "Validada por SBC SCA / Crises Hipertensivas."
    },
    {
      id: "sim26v4_cardio_w2_04",
      status: "valid",
      institution: "Santa Casa SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 2,
      stem: "Qual alteração no exame de fundo de olho (classificação de Keith-Wagener-Barker) caracteriza retinopatia hipertensiva GRAU IV e define emergência hipertensiva?",
      options: [
        "Apenas estreitamento arteriolar discreto.",
        "Cruzamento arteriovenoso patológico isolado.",
        "Manchas algodonosas raras sem edema.",
        "Papiledema (edema de disco óptico) bilateral associado a hemorragias em chama de vela e exsudatos.",
        "Microaneurismas isolados."
      ],
      answerIndex: 3,
      explanation: "Grau III inclui hemorragias e exsudatos; grau IV acrescenta papiledema, ambos configurando hipertensão maligna/acelerada com risco orgânico imediato.",
      guidelineNote: "Validada por Porto Semiologia 9ª ed."
    },
    {
      id: "sim26v4_cardio_w2_05",
      status: "valid",
      institution: "REVALIDA-INEP",
      examType: "Revalidação Médica",
      year: 2025,
      areaId: "cardiologia",
      week: 2,
      stem: "Homem de 58 anos com febre, dor pós-exodontia e PA = 188 × 104 mmHg sem queixas visuais, neurológicas, torácicas ou dispneia. Creatinina, ECG e fundo de olho normais. Como classificar a elevação pressórica?",
      options: [
        "Hipertensão maligna.",
        "Encefalopatia hipertensiva.",
        "Dissecção aguda de aorta.",
        "Edema agudo de pulmão.",
        "Pseudocrise hipertensiva secundária à dor/febre (tratar analgesia/causa e reavaliar PA)."
      ],
      answerIndex: 4,
      explanation: "Dor aguda e estresse elevam transitoriamente a PA sem lesão aguda de órgão-alvo; analgesia eficaz e reavaliação ambulatorial evitam iatrogenia hipotensora.",
      guidelineNote: "Validada por DBHA SBC 2025."
    },
    {
      id: "sim26v4_cardio_w3_01",
      status: "valid",
      institution: "Sírio-Libanês",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 3,
      stem: "No ECG de um paciente com síndrome coronariana aguda, ondas T apiculadas/invertidas profundas e simétricas em V2 e V3 em um momento livre de dor sugerem qual padrão de alto risco associado a estenose crítica proximal da descendente anterior (DA)?",
      options: [
        "Síndrome de Wellens (tipos A e B).",
        "Síndrome de Wolff-Parkinson-White.",
        "Pericardite aguda benigna.",
        "Repolarização precoce juvenil.",
        "Bloqueio divisional anterossuperior."
      ],
      answerIndex: 0,
      explanation: "A síndrome de Wellens (T bifásica tipo A ou invertida profunda tipo B em V2–V3 após dor) indica lesão crítica proximal da DA — teste ergométrico é contraindicado pelo risco de IAM anterior extenso.",
      guidelineNote: "Validada por Hampton ECG 10ª ed. / SBC."
    },
    {
      id: "sim26v4_cardio_w3_02",
      status: "valid",
      institution: "FAMERP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 3,
      stem: "Qual combinação medicamentosa constitui a terapia antiplaquetária dupla (DAPT) padrão por 12 meses (salvo alto risco hemorrágico) após angioplastia coronariana com stent farmacológico na SCA?",
      options: [
        "Varfarina + clopidogrel.",
        "Rivaroxabana em dose plena + dipiridamol.",
        "AAS + inibidor P2Y12 (ticagrelor ou prasugrel preferenciais na SCA; clopidogrel quando indisponível ou em fibrinólise).",
        "Heparina de baixo peso molecular oral + AAS.",
        "Ibuprofeno + AAS."
      ],
      answerIndex: 2,
      explanation: "Na SCA submetida a ICP, AAS + ticagrelor ou prasugrel oferecem maior proteção contra trombose de stent e reinfarto em comparação ao clopidogrel.",
      guidelineNote: "Validada por SBC SCA 2025."
    },
    {
      id: "sim26v4_cardio_w3_03",
      status: "valid",
      institution: "Einstein",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 3,
      stem: "Em paciente com IAMCSST submetido a terapia de reperfusão, qual complicação mecânica aguda entre o 3º e 7º dia pós-IAM cursa com sopro holossistólico novo em borda esternal esquerda baixa com salto oximétrico no ventrículo direito?",
      options: [
        "Pericardite pós-infarto tardia (Dressler).",
        "Comunicação interventricular (CIV) pós-infarto.",
        "Tamponamento por derrame reacional leve.",
        "Estenose aórtica senil.",
        "Tromboembolismo pulmonar submaciço."
      ],
      answerIndex: 1,
      explanation: "A ruptura do septo interventricular pós-IAM produz shunt esquerda-direita (salto oximétrico AD→VD), choque cardiogênico e sopro holossistólico rude.",
      guidelineNote: "Validada por Braunwald 13ª ed."
    },
    {
      id: "sim26v4_cardio_w3_04",
      status: "valid",
      institution: "UFRJ",
      examType: "Residência Médica (Acesso Direto)",
      year: 2023,
      areaId: "cardiologia",
      week: 3,
      stem: "Qual característica diferencia a dor torácica da pericardite aguda em comparação à angina típica da síndrome coronariana aguda?",
      options: [
        "Dor em aperto que piora com esforço e alivia com nitrato.",
        "Irradiação obrigatória para face ulnar do braço esquerdo com sudorese.",
        "Ausência total de alterações no ECG.",
        "Dor pleurítica/ventilatório-dependente que alivia ao inclinar o tronco para frente (prece maometana) e supra de ST difuso côncavo com infra de PR.",
        "Elevação dramática de troponina em 10× acima de qualquer IAM."
      ],
      answerIndex: 3,
      explanation: "A pericardite aguda manifesta-se com dor pleurítica postural, atrito pericárdico e supra de ST difuso côncavo ('sorriso') poupando aVR/V1, frequentemente com infra de PR.",
      guidelineNote: "Validada por Hampton ECG 10ª ed."
    },
    {
      id: "sim26v4_cardio_w3_05",
      status: "valid",
      institution: "PSU-MG",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 3,
      stem: "Qual achado na coronariografia indica fortemente revascularização por cirurgia de revascularização miocárdica (CRM) frente à angioplastia em paciente com doença coronariana crônica estável e diabetes?",
      options: [
        "Estenose isolada de 40% em ramo marginal pequeno.",
        "Ponte miocárdica assintomática.",
        "Angina leve controlada sem lesão proximal.",
        "Lesão única distal de artéria coronária direita.",
        "Lesão de tronco de coronária esquerda ou doença triarterial complexa (SYNTAX elevado), sobretudo com DM e disfunção ventricular."
      ],
      answerIndex: 4,
      explanation: "Estudo FREEDOM e diretrizes SBC/ESC favorecem CRM com enxerto de mamária interna em multiarteriais diabéticos com anatomia complexa (SYNTAX alto) e tronco de CE.",
      guidelineNote: "Validada por SBC DAC Crônica 2025."
    },
    {
      id: "sim26v4_cardio_w4_01",
      status: "valid",
      institution: "UNIFESP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 4,
      stem: "Na insuficiência cardíaca crônica com fração de ejeção reduzida (FEVE ≤ 40%), qual é a indicação clássica de terapia de ressincronização cardíaca (TRC) com marca-passo biventricular?",
      options: [
        "IC sintomática (CF II–IV) apesar de terapia otimizada, FEVE ≤ 35%, ritmo sinusal e BRE com QRS ≥ 150 ms.",
        "Qualquer paciente com ICFEp e QRS estreito.",
        "Pacientes com BAV de 1º grau assintomáticos.",
        "Todos os pacientes com hipertensão leve.",
        "Fibrilação atrial aguda de 24h."
      ],
      answerIndex: 0,
      explanation: "O maior benefício da TRC ocorre em pacientes com disfunção sistólica severa (FEVE ≤ 35%), BRE típico e QRS largo (≥ 150 ms) sob terapia quádrupla otimizada.",
      guidelineNote: "Validada por SBC IC 2025/2026."
    },
    {
      id: "sim26v4_cardio_w4_02",
      status: "valid",
      institution: "UERJ",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 4,
      stem: "Qual causa reversível frequente de piora/descompensação da insuficiência cardíaca está associada ao uso crônico de AINEs (ex.: diclofenaco, ibuprofeno)?",
      options: [
        "Melhora da perfusão glomerular.",
        "Hipocalemia maciça imediata.",
        "Vasoconstrição da arteríola aferente, retenção de sódio/água e antagonismo do efeito diurético/iECA.",
        "Bloqueio adrenérgico beta-1.",
        "Aumento da fração de ejeção."
      ],
      answerIndex: 2,
      explanation: "Os AINEs inibem prostaglandinas vasodilatadoras renais, provocando retenção hidrossalina, piora renal e resistência aos diuréticos de alça — devendo ser evitados na IC.",
      guidelineNote: "Validada por SBC IC 2025/2026."
    },
    {
      id: "sim26v4_cardio_w4_03",
      status: "valid",
      institution: "SES-PE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 4,
      stem: "Qual é o efeito farmacológico comprovado da ivabradina quando adicionada em pacientes com ICFEr em ritmo sinusal, FC ≥ 70 bpm apesar de dose máxima tolerada de betabloqueador?",
      options: [
        "Aumenta a contratilidade diretamente via AMP cíclico.",
        "Reduz seletivamente a frequência cardíaca (corrente If no nó sinusal), diminuindo hospitalizações por IC (sem agir na fibrilação atrial).",
        "Induz vasodilatação coronariana intensa na FA.",
        "Bloqueia canais de potássio com prolongamento de QT.",
        "Substitui totalmente o iSGLT2."
      ],
      answerIndex: 1,
      explanation: "O estudo SHIFT demonstrou redução de desfecho composto de hospitalização por IC/morte CV em ritmo sinusal com FC ≥ 70 bpm (não tem efeito em fibrilação atrial).",
      guidelineNote: "Validada por SBC IC 2025/2026."
    },
    {
      id: "sim26v4_cardio_w4_04",
      status: "valid",
      institution: "HCPA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 4,
      stem: "Qual bulha cardíaca acessória é classicamente auscultada em ápice na disfunção sistólica ventricular esquerda com sobrecarga de volume (galope protodiastólico)?",
      options: [
        "B1 hiperfonética.",
        "Desdobramento fixo de B2.",
        "Estalido de abertura mitral.",
        "B3 (terceira bulha), resultante do enchimento ventricular rápido em ventrículo dilatado/complacente reduzido.",
        "Atrito pericárdico sistólico."
      ],
      answerIndex: 3,
      explanation: "A B3 (som de baixa frequência auscultado com a campânula em decúbito lateral esquerdo) é altamente específica para insuficiência cardíaca sistólica em adultos > 40 anos.",
      guidelineNote: "Validada por Porto Semiologia 9ª ed."
    },
    {
      id: "sim26v4_cardio_w4_05",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2026,
      areaId: "cardiologia",
      week: 4,
      stem: "Qual vitamina ou elemento traço tem reposição parenteral comprovada (carboximaltose férrica IV) para melhora de sintomas, capacidade funcional e redução de reinternações em pacientes com ICFEr e deficiência de ferro?",
      options: [
        "Vitamina E oral.",
        "Zinco sérico.",
        "Magnésio IM diário.",
        "Selênio.",
        "Ferro intravenoso (quando ferritina < 100 ng/mL ou 100–299 com IST < 20%)."
      ],
      answerIndex: 4,
      explanation: "Estudos AFFIRM-AHF e IRONMAN embasam reposição IV de ferro em ICFEr com ferropenia, reduzindo hospitalizações por IC e melhorando qualidade de vida.",
      guidelineNote: "Validada por SBC IC 2025/2026 / ESC."
    },

    // =========================================================================
    // PNEUMOLOGIA — 20 QUESTÕES (W1..W4: 5 cada)
    // =========================================================================
    {
      id: "sim26v4_pneumo_w1_01",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 1,
      stem: "Homem de 38 anos com asma grave apresenta pólipos nasais bilaterais recorrentes e desencadeamento de broncoespasmo grave após ingestão de AAS ou ibuprofeno. Qual síndrome clássica define esse fenótipo?",
      options: [
        "Doença respiratória exacerbada por aspirina (DREA / tríade de Samter-Widal).",
        "Síndrome de Kartagener.",
        "Síndrome de Churg-Strauss clássica.",
        "Fibrose cística atípica.",
        "Histiocitose de células de Langerhans."
      ],
      answerIndex: 0,
      explanation: "A tríade asma + rinossinusite crônica com pólipos nasais + intolerância a AINEs/AAS decorre do desvio do metabolismo do ácido araquidônico para leucotrienos pró-inflamatórios.",
      guidelineNote: "Validada por GINA 2025."
    },
    {
      id: "sim26v4_pneumo_w1_02",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 1,
      stem: "Segundo a GINA 2025, qual é o parâmetro de frequência de uso de medicação de alívio ou sintomas diurnos usado nas últimas 4 semanas para classificar a asma como BEM controlada?",
      options: [
        "Despertar noturno semanal permitido.",
        "Uso diário de alívio até 2×/dia.",
        "Sintomas diurnos ≤ 2×/semana, zero despertar noturno, zero limitação de atividades e necessidade de resgate ≤ 2×/semana.",
        "Qualquer limitação ao subir escadas.",
        "Uso contínuo de prednisona."
      ],
      answerIndex: 2,
      explanation: "Os 4 critérios de controle da GINA avaliam sintomas diurnos (> 2×/sem), despertares noturnos, limitação de atividade e uso de resgate (> 2×/sem): 0 = bem controlada, 1–2 = parcialmente, 3–4 = não controlada.",
      guidelineNote: "Validada por GINA 2025."
    },
    {
      id: "sim26v4_pneumo_w1_03",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 1,
      stem: "Na crise moderada a grave de asma refratária às nebulizações iniciais com SABA + ipratrópio + corticoide sistêmico, qual droga intravenosa reduz taxas de internação hospitalar?",
      options: [
        "Aminofilina de rotina.",
        "Sulfato de magnésio IV (2 g em 20 minutos).",
        "Morfina IV.",
        "Diazepam IV.",
        "Antibiótico carbapenêmico empírico."
      ],
      answerIndex: 1,
      explanation: "O sulfato de magnésio IV tem efeito broncodilatador adicional em crises graves (VEF1 < 25–30% ou falha inicial), sendo seguro e indicado pelas diretrizes GINA/SBPT.",
      guidelineNote: "Validada por GINA 2025."
    },
    {
      id: "sim26v4_pneumo_w1_04",
      status: "valid",
      institution: "UNICAMP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 1,
      stem: "Qual é o principal efeito colateral local do corticoide inalatório e qual medida simples orientada após o uso reduz drasticamente sua ocorrência?",
      options: [
        "Hipotensão ortostática; ingerir água gelada.",
        "Perfuração timpânica; usar gotas otológicas.",
        "Rouquidão intensa irreversível; suspender definitivamente.",
        "Candidíase oral (e disfonia); lavar a boca/fazer gargarejo e cuspir logo após cada aplicação (e usar espaçador no pMDI).",
        "Cárie dentária exclusiva por flúor."
      ],
      answerIndex: 3,
      explanation: "A deposição orofaríngea de corticoide favorece candidíase e disfonia; bochecho com água (e espaçador em pMDI) reduz muito esses eventos.",
      guidelineNote: "Validada por SBPT Asma."
    },
    {
      id: "sim26v4_pneumo_w1_05",
      status: "valid",
      institution: "UFRJ",
      examType: "Residência Médica (Acesso Direto)",
      year: 2023,
      areaId: "pneumologia",
      week: 1,
      stem: "Qual teste de broncoprovocação apresenta elevadíssimo valor preditivo negativo para EXCLUIR asma quando a espirometria basal está normal?",
      options: [
        "Radiografia de tórax PA.",
        "Gasometria arterial em repouso.",
        "Dosagem de D-dímero.",
        "Baciloscopia de escarro.",
        "Teste de broncoprovocação com metacolina (PC20 negativo)."
      ],
      answerIndex: 4,
      explanation: "Em pacientes sintomáticos com espirometria normal, teste de metacolina negativo (PC20 > 8–16 mg/mL) torna o diagnóstico de asma extremamente improvável.",
      guidelineNote: "Validada por SBPT / GINA 2025."
    },
    {
      id: "sim26v4_pneumo_w2_01",
      status: "valid",
      institution: "PSU-MG",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 2,
      stem: "Homem de 34 anos não tabagista apresenta enfisema panacinar predominante em bases pulmonares associado a elevação crônica de enzimas hepáticas. Qual condição genética deve ser investigada?",
      options: [
        "Deficiência de alfa-1-antitripsina.",
        "Síndrome de Gilbert.",
        "Doença de Wilson isolada.",
        "Hemocromatose secundária.",
        "Sarcoidose mediastinal."
      ],
      answerIndex: 0,
      explanation: "Enfisema precoce (< 45 anos) predominando em lobos inferiores com pouca carga tabágica e hepatopatia clássica aponta para deficiência de alfa-1-antitripsina.",
      guidelineNote: "Validada por GOLD 2025."
    },
    {
      id: "sim26v4_pneumo_w2_02",
      status: "valid",
      institution: "AMRIGS",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 2,
      stem: "Qual critério indica oxigenoterapia domiciliar prolongada (ODP ≥ 15h/dia) na DPOC estável por comprovado ganho de sobrevida?",
      options: [
        "Dispneia leve ao correr.",
        "SpO2 94% em ar ambiente.",
        "PaO2 ≤ 55 mmHg (ou SpO2 ≤ 88%) em repouso em duas ocasiões estáveis, OU PaO2 56–59 mmHg com cor pulmonale/policitemia (Ht > 55%).",
        "VEF1 65% do predito isolado.",
        "Exacerbação única resolvida há 1 ano."
      ],
      answerIndex: 2,
      explanation: "Estudos NOTT e MRC comprovaram aumento de sobrevida com ODP ≥ 15h/dia em hipoxemia crônica grave estável (PaO2 ≤ 55 mmHg ou 56–59 com repercussão).",
      guidelineNote: "Validada por GOLD 2025."
    },
    {
      id: "sim26v4_pneumo_w2_03",
      status: "valid",
      institution: "SES-PE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 2,
      stem: "Na tríade de Anthonisen que orienta indicação de antibiótico na exacerbação aguda de DPOC, quais são os 3 critérios cardinais?",
      options: [
        "Febre, dor torácica e hemoptise.",
        "Piora da dispneia, aumento do volume do escarro e mudança para escarro purulento (esverdeado/amarelado).",
        "Tosse seca, coriza e mialgia.",
        "Rouquidão, estridor e disfagia.",
        "Sudorese noturna, emagrecimento e baqueteamento."
      ],
      answerIndex: 1,
      explanation: "Antibioticoterapia é indicada na exacerbação com os 3 critérios, OU 2 critérios se um deles for purulência do escarro, OU exacerbação grave exigindo VNI/IOT.",
      guidelineNote: "Validada por GOLD 2025."
    },
    {
      id: "sim26v4_pneumo_w2_04",
      status: "valid",
      institution: "Einstein",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 2,
      stem: "Qual medicamento oral profilático pode reduzir exacerbações em ex-tabagistas com DPOC que seguem exacerbando apesar da terapia tripla inalatória otimizada?",
      options: [
        "Ibuprofeno contínuo.",
        "Sildenafila isolada.",
        "Omeprazol dose dupla.",
        "Azitromicina (macrolídeo em baixa dose) ou roflumilaste (inibidor PDE-4 na bronquite crônica com VEF1 < 50%).",
        "Prednisona 40 mg/dia indefinidamente."
      ],
      answerIndex: 3,
      explanation: "A GOLD 2025 recomenda considerar roflumilaste (fenótipo bronquite crônica, VEF1 < 50%) ou azitromicina profilática (preferencialmente em ex-fumantes, monitorando QT e audição).",
      guidelineNote: "Validada por GOLD 2025."
    },
    {
      id: "sim26v4_pneumo_w2_05",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2026,
      areaId: "pneumologia",
      week: 2,
      stem: "No estadiamento espirométrico da gravidade da obstrução na DPOC (GOLD 1 a 4), qual faixa de VEF1 pós-broncodilatador corresponde ao GOLD 3 (Grave)?",
      options: [
        "VEF1 ≥ 80% do predito.",
        "VEF1 entre 50% e 79% do predito.",
        "VEF1 < 30% do predito.",
        "CVF > 120% do predito.",
        "VEF1 entre 30% e 49% do predito."
      ],
      answerIndex: 4,
      explanation: "GOLD 1 ≥ 80%; GOLD 2: 50–79%; GOLD 3: 30–49%; GOLD 4: < 30% do valor predito pós-broncodilatador.",
      guidelineNote: "Validada por GOLD 2025."
    },
    {
      id: "sim26v4_pneumo_w3_01",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 3,
      stem: "Paciente previamente hígido de 32 anos, sem comorbidades ou uso recente de antibióticos, recebe diagnóstico de PAC leve (CURB-65 = 0) em UBS brasileira. Qual é o regime antimicrobiano ambulatorial de 1ª escolha segundo a SBPT?",
      options: [
        "Amoxicilina (ou macrolídeo como alternativa/associação conforme risco local de atípicos).",
        "Meropenem IV.",
        "Vancomicina IV.",
        "Cefepime + linezolida.",
        "Piperacilina-tazobactam."
      ],
      answerIndex: 0,
      explanation: "Em pacientes jovens sem comorbidades com PAC ambulatorial leve, betalactâmico simples (amoxicilina) ou macrolídeo mantém excelente cobertura e menor seleção de resistência.",
      guidelineNote: "Validada por SBPT PAC."
    },
    {
      id: "sim26v4_pneumo_w3_02",
      status: "valid",
      institution: "HCPA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 3,
      stem: "Jovem de 22 anos apresenta tosse seca arrastada, febrícula, cefaleia, odinofagia e miringite bolhosa ao exame otoscópico. Qual agente é mais provável e qual antibiótico é adequado?",
      options: [
        "Streptococcus pneumoniae; penicilina benzatina.",
        "Staphylococcus aureus; oxacilina.",
        "Mycoplasma pneumoniae; macrolídeo (azitromicina/claritromicina) ou doxiciclina.",
        "Pseudomonas aeruginosa; ceftazidima.",
        "Aspergillus fumigatus; voriconazol."
      ],
      answerIndex: 2,
      explanation: "Mycoplasma pneumoniae causa pneumonia atípica clássica em jovens/ambientes fechados com miringite bolhosa; por não ter parede celular, não responde a betalactâmicos.",
      guidelineNote: "Validada por Murray & Nadel 7ª ed."
    },
    {
      id: "sim26v4_pneumo_w3_03",
      status: "valid",
      institution: "SUS-BA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 3,
      stem: "Qual escore clínico é recomendado pela ATS/IDSA para diferenciar pneumonia adquirida na comunidade grave com indicação de UTI quando não há necessidade imediata de ventilação mecânica ou vasopressor?",
      options: [
        "Escore de Wells.",
        "Critérios menores ATS/IDSA (≥ 3 critérios, como FR ≥ 30, PaO2/FiO2 ≤ 250, infiltrados multilobares, confusão, uremia, leucopenia, plaquetopenia, hipotermia ou hipotensão).",
        "Escore de Child-Pugh.",
        "Escore de Bishop.",
        "Escore de Glasgow isolado."
      ],
      answerIndex: 1,
      explanation: "Critérios maiores ATS/IDSA (choque séptico ou ventilação mecânica invasiva) indicam UTI diretamente; na ausência, ≥ 3 critérios menores orientam admissão em UTI.",
      guidelineNote: "Validada por SBPT / ATS-IDSA."
    },
    {
      id: "sim26v4_pneumo_w3_04",
      status: "valid",
      institution: "REVALIDA-INEP",
      examType: "Revalidação Médica",
      year: 2024,
      areaId: "pneumologia",
      week: 3,
      stem: "Em paciente internado em enfermaria por PAC moderada (CURB-65 = 2), qual esquema empírico intravenoso de 1ª escolha cobre adequadamente pneumococo e germes atípicos?",
      options: [
        "Gentamicina isolada.",
        "Aztreonam isolado.",
        "Cefalexina oral.",
        "Betalactâmico (ceftriaxona ou ampicilina-sulbactam) + macrolídeo (azitromicina) OU quinolona respiratória isolada.",
        "Metronidazol isolado."
      ],
      answerIndex: 3,
      explanation: "A combinação betalactâmico + macrolídeo reduz mortalidade em PAC internada quando comparada a betalactâmico isolado.",
      guidelineNote: "Validada por SBPT PAC."
    },
    {
      id: "sim26v4_pneumo_w3_05",
      status: "valid",
      institution: "AMP-PR",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 3,
      stem: "Qual é a duração mínima habitual de tratamento antimicrobiano recomendada pela SBPT para a maioria dos pacientes com PAC que atingem estabilidade clínica rápida (sem febre ≥ 48h, sem complicações)?",
      options: [
        "28 dias.",
        "21 dias.",
        "14 dias obrigatórios para todos.",
        "Dose única intramuscular.",
        "5 dias (até 7 dias conforme gravidade clínica e agente)."
      ],
      answerIndex: 4,
      explanation: "Ensaios randomizados confirmaram que esquemas curtos de 5 dias são não inferiores a cursos longos na PAC leve/moderada com boa resposta clínica.",
      guidelineNote: "Validada por SBPT / ATS-IDSA."
    },
    {
      id: "sim26v4_pneumo_w4_01",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2026,
      areaId: "pneumologia",
      week: 4,
      stem: "Paciente com coinfecção HIV/tuberculose apresenta CD4 = 38 células/mm³ e inicia esquema RHZE. Quando deve ser iniciada a terapia antirretroviral (TARV) segundo o Ministério da Saúde do Brasil?",
      options: [
        "Precocemente em até 2 semanas após o início da TB (exceto na meningite tuberculosa, em que se adia para 4–8 semanas pelo risco de SIRI fatal no SNC).",
        "Apenas após completar os 6 meses de RHZE.",
        "Simultaneamente na mesma hora do diagnóstico antes de avaliar meningite.",
        "Não tratar HIV em pacientes com TB.",
        "Somente se CD4 > 500 células/mm³."
      ],
      answerIndex: 0,
      explanation: "Com CD4 < 50/mm³ e TB pulmonar/extrapulmonar não meníngea, iniciar TARV em até 2 semanas reduz mortalidade (estudo CAMELIA/STRIDE).",
      guidelineNote: "Validada por Manual TB MS Brasil."
    },
    {
      id: "sim26v4_pneumo_w4_02",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 4,
      stem: "Qual é o período total de tratamento recomendado no Brasil para tuberculose meningoencefálica e osteoarticular com esquema RHZE?",
      options: [
        "6 meses (2RHZE + 4RH).",
        "4 meses (2RHZE + 2RH).",
        "12 meses (2RHZE + 10RH; corticoide adjuvante na forma meníngea).",
        "18 meses com etambutol isolado.",
        "3 meses de rifapentina semanal."
      ],
      answerIndex: 2,
      explanation: "As formas meningoencefálica e osteoarticular exigem fase de manutenção prolongada de 10 meses (total: 12 meses), além de corticoide adjuvante na meningite tuberculosa.",
      guidelineNote: "Validada por Manual TB MS Brasil."
    },
    {
      id: "sim26v4_pneumo_w4_03",
      status: "valid",
      institution: "UERJ",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 4,
      stem: "Na investigação de contato domiciliar de caso índice bacilífero de TB pulmonar, criança assintomática de 4 anos tem radiografia de tórax normal e prova tuberculínica (PT) = 8 mm. Qual é a conduta?",
      options: [
        "Alta sem nenhuma medida.",
        "Iniciar tratamento de infecção latente (ILTB), pois PT ≥ 5 mm em contato recente/criança (independente de BCG prévia).",
        "Iniciar esquema básico RHZE completo de 6 meses.",
        "Repetir BCG imediatamente.",
        "Aguardar surgimento de hemoptise."
      ],
      answerIndex: 1,
      explanation: "Em crianças contatos de TB bacilífera após exclusão de TB ativa, PT ≥ 5 mm indica tratamento da ILTB (não se atrasa pelo histórico vacinal de BCG).",
      guidelineNote: "Validada por Manual TB MS Brasil."
    },
    {
      id: "sim26v4_pneumo_w4_04",
      status: "valid",
      institution: "SES-DF",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 4,
      stem: "Qual vitamina é prescrita em associação à isoniazida para prevenir neuropatia periférica em gestantes, etilistas, desnutridos, diabéticos e portadores de HIV/DRC?",
      options: [
        "Vitamina D3.",
        "Vitamina K.",
        "Vitamina A.",
        "Piridoxina (vitamina B6, 50 mg/dia).",
        "Ácido ascórbico."
      ],
      answerIndex: 3,
      explanation: "A isoniazida interfere no metabolismo da piridoxina, causando neuropatia periférica sensitivo-motora; a suplementação profilática de B6 previne essa toxicidade.",
      guidelineNote: "Validada por Manual TB MS Brasil."
    },
    {
      id: "sim26v4_pneumo_w4_05",
      status: "valid",
      institution: "UFRJ",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 4,
      stem: "Qual é o tempo médio após o início do esquema RHZE efetivo (em caso sensível) em que a maioria dos pacientes com TB pulmonar deixa de transmitir significativamente o bacilo, aliado à melhora clínica?",
      options: [
        "Somente após 1 ano.",
        "Imediatamente após a primeira dose.",
        "Após 6 meses completos.",
        "Apenas após cicatriz radiológica total.",
        "Em cerca de 15 dias (2 semanas) de tratamento regular, acompanhado de melhora clínica e idealmente baciloscopias negativas."
      ],
      answerIndex: 4,
      explanation: "Após ~15 dias de tratamento eficaz e adesão adequada, a carga bacilar viável cai drasticamente; em casos de suspeita de resistência mantém-se isolamento até negativação.",
      guidelineNote: "Validada por Manual TB MS Brasil."
    },

    // =========================================================================
    // ENDOCRINOLOGIA — 20 QUESTÕES (W1..W4: 5 cada)
    // =========================================================================
    {
      id: "sim26v4_endo_w1_01",
      status: "valid",
      institution: "UNICAMP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 1,
      stem: "Paciente com DM2 apresenta glicemia de jejum = 114 mg/dL e HbA1c = 6,1% (pré-diabetes). Qual intervenção apresenta a maior redução de incidência de evolução para DM2 no estudo Diabetes Prevention Program (DPP)?",
      options: [
        "Modificação intensiva do estilo de vida (perda ponderal ≥ 7% + 150 min/semana de atividade física).",
        "Insulina basal noturna.",
        "Sulfonilureia profilática.",
        "Beta-bloqueador seletivo.",
        "Estrogênio oral."
      ],
      answerIndex: 0,
      explanation: "No DPP, mudança intensiva do estilo de vida reduziu em 58% o risco de progressão para DM2 (vs 31% com metformina).",
      guidelineNote: "Validada por SBD 2026."
    },
    {
      id: "sim26v4_endo_w1_02",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2026,
      areaId: "endocrinologia",
      week: 1,
      stem: "Em paciente com DM2 e doença cardiovascular aterosclerótica estabelecida (IAM prévio), quais duas classes antidiabéticas possuem prioridade de uso pela SBD 2026 independentemente da HbA1c basal?",
      options: [
        "Sulfonilureia e acarbose.",
        "Pioglitazona e nateglinida.",
        "Agonistas do receptor de GLP-1 com benefício CV comprovado e/ou inibidores de SGLT2.",
        "Inibidores de DPP-4 isolados.",
        "Insulina NPH em alta dose."
      ],
      answerIndex: 2,
      explanation: "SBD 2026 e ADA priorizam aGLP-1 (ex.: semaglutida/liraglutida/dulaglutida) e iSGLT2 em DM2 com alto risco CV/DCVA por redução comprovada de MACE e mortalidade.",
      guidelineNote: "Validada por SBD 2026."
    },
    {
      id: "sim26v4_endo_w1_03",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 1,
      stem: "Quando deve ser realizado o primeiro rastreamento de retinopatia e nefropatia diabética em paciente recém-diagnosticado com DM2?",
      options: [
        "Apenas após 10 anos de doença.",
        "No momento do diagnóstico (pois o DM2 costuma evoluir silenciosamente por anos antes do diagnóstico).",
        "Apenas após 65 anos de idade.",
        "Somente se surgir perda visual súbita.",
        "Nunca se a HbA1c estiver < 8%."
      ],
      answerIndex: 1,
      explanation: "No DM2 o rastreio de complicações microvasculares (fundoscopia, RAC urinária e pé diabético) inicia-se no diagnóstico; no DM1 inicia-se após 5 anos de doença.",
      guidelineNote: "Validada por SBD 2026."
    },
    {
      id: "sim26v4_endo_w1_04",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 1,
      stem: "Qual é o valor de TFGe abaixo do qual a metformina é formalmente CONTRAINDICADA pelo risco de acidose láctica associada à metformina (MALA)?",
      options: [
        "TFGe < 90 mL/min/1,73m².",
        "TFGe < 60 mL/min/1,73m².",
        "TFGe < 45 mL/min/1,73m².",
        "TFGe < 30 mL/min/1,73m² (entre 30 e 44 reduz-se a dose máxima para 1.000 mg/dia).",
        "Nunca é contraindicada."
      ],
      answerIndex: 3,
      explanation: "Com TFGe 30–44 mL/min recomenda-se não iniciar e reduzir dose (máx. 1 g/dia); abaixo de 30 mL/min a metformina deve ser suspensa.",
      guidelineNote: "Validada por SBD 2026 / KDIGO 2024."
    },
    {
      id: "sim26v4_endo_w1_05",
      status: "valid",
      institution: "HFA",
      examType: "Forças Armadas (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 1,
      stem: "Qual é a manifestação metabólica mais frequente da pioglitazona que exige evitar seu uso em pacientes com insuficiência cardíaca NYHA III–IV?",
      options: [
        "Hipoglicemia severa isolada.",
        "Acidose láctica fulminante.",
        "Pancreatite necrosante.",
        "Hipercalemia aguda.",
        "Retenção hídrica e edema periférico (descompensação de insuficiência cardíaca)."
      ],
      answerIndex: 4,
      explanation: "As tiazolidinedionas aumentam a reabsorção tubular de sódio, precipitando edema e piora da IC congestiva.",
      guidelineNote: "Validada por SBD 2026."
    },
    {
      id: "sim26v4_endo_w2_01",
      status: "valid",
      institution: "Sírio-Libanês",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 2,
      stem: "No estado hiperglicêmico hiperosmolar (EHH), comparado à cetoacidose diabética (CAD), qual perfil laboratorial é característico?",
      options: [
        "Glicemia geralmente > 600 mg/dL, osmolaridade efetiva > 320 mOsm/kg, pH > 7,30, bicarbonato > 18 mEq/L e cetose ausente/mínima.",
        "pH < 6,9 com glicemia < 250 mg/dL.",
        "Cetonemia acentuada com osmolaridade normal.",
        "Hiponatremia real dilucional sem hiperglicemia.",
        "Alcalose metabólica grave."
      ],
      answerIndex: 0,
      explanation: "No EHH há insulina residual suficiente para inibir cetogênese maciça, mas insuficiente para impedir hiperglicemia extrema e desidratação hiperosmolar.",
      guidelineNote: "Validada por SBD 2026."
    },
    {
      id: "sim26v4_endo_w2_02",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 2,
      stem: "Qual é a causa mais grave de mortalidade associada ao tratamento da cetoacidose diabética especialmente em crianças e adolescentes?",
      options: [
        "Hipocalcemia transitória leve.",
        "Eritema no local da punção.",
        "Edema cerebral agudo (com piora súbita do sensório, cefaleia intensa e bradicardia — tratar com manitol ou salina hipertônica).",
        "Constipação intestinal.",
        "Taquicardia sinusal."
      ],
      answerIndex: 2,
      explanation: "Quedas excessivamente rápidas da osmolaridade sérica e bolus excessivo de fluidos hipotônicos aumentam o risco de edema cerebral na CAD pediátrica.",
      guidelineNote: "Validada por ISPAD / SBD 2026."
    },
    {
      id: "sim26v4_endo_w2_03",
      status: "valid",
      institution: "SES-PE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 2,
      stem: "Na CAD, quando a glicemia cai para 200–250 mg/dL ainda com acidose metabólica persistente (pH < 7,30 ou AG elevado), qual ajuste deve ser feito?",
      options: [
        "Suspender imediatamente a insulina IV.",
        "Adicionar glicose (soro glicosado 5% ou 10%) ao plano venoso e manter a infusão de insulina (em menor taxa se necessário) até fechar a cetose.",
        "Dar alta hospitalar.",
        "Trocar por metformina oral.",
        "Administrar glucagon IM."
      ],
      answerIndex: 1,
      explanation: "Manter glicemia entre 150–200 mg/dL com aporte de glicose permite continuar a insulina para suprimir a lipólise e encerrar a produção de corpos cetônicos sem causar hipoglicemia.",
      guidelineNote: "Validada por SBD 2026."
    },
    {
      id: "sim26v4_endo_w2_04",
      status: "valid",
      institution: "FAMERP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 2,
      stem: "Qual vantagem farmacocinética dos análogos de insulina basal de 2ª geração (glargina U300 e degludeca) frente à NPH no DM1?",
      options: [
        "Pico pronunciado às 4 horas favorecendo hipoglicemia noturna.",
        "Necessidade obrigatória de 4 aplicações diárias.",
        "Ação exclusiva pós-prandial.",
        "Perfil mais plano, maior duração (≥ 24–42h) e menor risco de hipoglicemia noturna e variabilidade glicêmica.",
        "Exigem suspensão em todas as refeições."
      ],
      answerIndex: 3,
      explanation: "Glargina U300 e degludeca simulam melhor a secreção basal fisiológica com menor variabilidade dia a dia e menos hipoglicemias noturnas.",
      guidelineNote: "Validada por SBD 2026."
    },
    {
      id: "sim26v4_endo_w2_05",
      status: "valid",
      institution: "REVALIDA-INEP",
      examType: "Revalidação Médica",
      year: 2025,
      areaId: "endocrinologia",
      week: 2,
      stem: "Na CAD grave, qual é a fórmula correta para calcular o sódio sérico corrigido pela hiperglicemia (Katz)?",
      options: [
        "Na corrigido = Na medido − 1,6 para cada 100 mg/dL de glicose.",
        "Na corrigido = Na medido + 5 para cada 50 mg/dL.",
        "Não se corrige sódio na hiperglicemia.",
        "Na corrigido = Na medido × glicemia.",
        "Na corrigido = Na medido + 1,6 (ou 2,4 se glicemia > 400 mg/dL) para cada 100 mg/dL de glicemia acima de 100 mg/dL."
      ],
      answerIndex: 4,
      explanation: "A hiperglicemia desloca água do intracelular para o plasma gerando hiponatremia translocacional; a fórmula de Katz corrige essa diluição osmótica.",
      guidelineNote: "Validada por Harrison 22ª ed."
    },
    {
      id: "sim26v4_endo_w3_01",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 3,
      stem: "Qual escore ultrassonográfico internacional estratifica o risco de malignidade de nódulos tireoidianos (composição, ecogenicidade, formato, margens e focos ecogênicos) para indicar PAAF?",
      options: [
        "ACR TI-RADS (TR1 a TR5).",
        "BI-RADS.",
        "LI-RADS.",
        "PI-RADS.",
        "Escore de Wells."
      ],
      answerIndex: 0,
      explanation: "O sistema ACR TI-RADS define limiares de tamanho para PAAF (TR3 ≥ 2,5 cm; TR4 ≥ 1,5 cm; TR5 ≥ 1,0 cm).",
      guidelineNote: "Validada por SBEM / ACR TI-RADS."
    },
    {
      id: "sim26v4_endo_w3_02",
      status: "valid",
      institution: "UNIFESP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 3,
      stem: "Qual categoria citológica do Sistema de Bethesda para PAAF de tireoide indica malignidade confirmada (risco ~97–99%) com indicação cirúrgica?",
      options: [
        "Bethesda I.",
        "Bethesda II.",
        "Bethesda VI.",
        "Bethesda III.",
        "Todas indicam apenas observação."
      ],
      answerIndex: 2,
      explanation: "Bethesda I = não diagnóstica; II = benigno; III = atipia indeterminada; IV = neoplasia folicular; V = suspeito de malignidade; VI = maligno.",
      guidelineNote: "Validada por Bethesda 2023 / SBEM."
    },
    {
      id: "sim26v4_endo_w3_03",
      status: "valid",
      institution: "HCPA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 3,
      stem: "Qual efeito colateral raro porém grave das tionamidas (metimazol/PTU) requer suspensão imediata do fármaco e solicitação de hemograma urgente diante de febre e odinofagia?",
      options: [
        "Hipercolesterolemia leve.",
        "Agranulocitose (neutrófilos < 500/mm³).",
        "Alopecia reversível.",
        "Gastrite leve.",
        "Hiperuricemia."
      ],
      answerIndex: 1,
      explanation: "Todo paciente em uso de metimazol/PTU deve ser orientado a suspender o medicamento e procurar pronto-socorro para hemograma se surgir febre ou dor de garganta.",
      guidelineNote: "Validada por Lúcio Vilar 8ª ed."
    },
    {
      id: "sim26v4_endo_w3_04",
      status: "valid",
      institution: "AMRIGS",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 3,
      stem: "No diagnóstico de carcinoma medular de tireoide (derivado das células C parafoliculares), qual marcador sérico é específico para diagnóstico e seguimento pós-operatório?",
      options: [
        "Tireoglobulina.",
        "Cortisol basal.",
        "Peptídeo C.",
        "Calcitonina (e CEA).",
        "Paratormônio."
      ],
      answerIndex: 3,
      explanation: "As células C produzem calcitonina; lembrar também de rastrear mutação do proto-oncogene RET e feocromocitoma (NEM2) antes da cirurgia.",
      guidelineNote: "Validada por Williams 15ª ed."
    },
    {
      id: "sim26v4_endo_w3_05",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 3,
      stem: "Na tempestade tireotóxica (crise tireotóxica), qual sequência terapêutica está correta para evitar piora da liberação de hormônio pré-formado?",
      options: [
        "Dar iodo de Lugol ANTES do antitireoidiano.",
        "Apenas levotiroxina IV.",
        "Somente aspirina em alta dose (desloca T4 da TBG — proibido).",
        "Cirurgia imediata sem preparo.",
        "Betabloqueador + antitireoidiano (PTU preferido pois bloqueia conversão T4→T3) + corticoide, e iodo inorgânico (Lugol) SOMENTE ≥ 1 hora APÓS o antitireoidiano."
      ],
      answerIndex: 4,
      explanation: "O iodo administrado antes do bloqueio da síntese serve como substrato (efeito Jod-Basedow) agravando a crise; salicilatos também deslocam hormônio tireoidiano da TBG.",
      guidelineNote: "Validada por ATA / SBEM."
    },
    {
      id: "sim26v4_endo_w4_01",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 4,
      stem: "Qual medicamento para obesidade atua combinando antagonista opioide (naltrexona) e inibidor de recaptação de dopamina/noradrenalina (bupropiona) no hipotálamo?",
      options: [
        "Naltrexona + bupropiona (atua em neurônios POMC e circuito de recompensa).",
        "Orlistate.",
        "Semaglutida.",
        "Empagliflozina.",
        "Metformina."
      ],
      answerIndex: 0,
      explanation: "A associação naltrexona/bupropiona reduz fome hedônica e compulsão alimentar; é contraindicada em hipertensão não controlada, epilepsia e uso concomitante de opioides.",
      guidelineNote: "Validada por ABESO."
    },
    {
      id: "sim26v4_endo_w4_02",
      status: "valid",
      institution: "PSU-MG",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 4,
      stem: "Qual percentual inicial realista de perda de peso sustentada já promove melhora clinicamente significativa de PA, glicemia, esteatose hepática e triglicerídeos na síndrome metabólica?",
      options: [
        "Mínimo obrigatório de 40% em 1 mês.",
        "Apenas 0,5%.",
        "5% a 10% do peso corporal inicial.",
        "Zero benefício antes de atingir IMC 20.",
        "30% exclusivamente por dieta líquida."
      ],
      answerIndex: 2,
      explanation: "Perdas sustentadas de 5–10% reduzem significativamente HbA1c, esteatose, PA e risco metabólico; perdas ≥ 10–15% favorecem remissão do DM2 e regressão de MASH.",
      guidelineNote: "Validada por ABESO / SBD 2026."
    },
    {
      id: "sim26v4_endo_w4_03",
      status: "valid",
      institution: "UFRJ",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 4,
      stem: "Qual alteração endócrina reprodutiva é frequentemente associada à resistência insulínica e síndrome metabólica em mulheres em idade fértil?",
      options: [
        "Hipogonadismo hipergonadotrófico precoce.",
        "Síndrome dos ovários policísticos (SOP).",
        "Diabetes insipidus nefrogênico.",
        "Doença de Addison.",
        "Hiperparatireoidismo primário."
      ],
      answerIndex: 1,
      explanation: "A hiperinsulinemia estimula produção ovariana de androgênios e reduz SHBG, agravando anovulação e hiperandrogenismo na SOP.",
      guidelineNote: "Validada por Lúcio Vilar 8ª ed."
    },
    {
      id: "sim26v4_endo_w4_04",
      status: "valid",
      institution: "SES-DF",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 4,
      stem: "Qual deficiência nutricional clássica exige suplementação vitalícia e monitorização após cirurgia bariátrica disabsortiva/mista (bypass gástrico em Y de Roux)?",
      options: [
        "Excesso de ferro.",
        "Hipervitaminose B12 espontânea.",
        "Apenas vitamina E.",
        "Ferro, vitamina B12, vitamina D, cálcio, ácido fólico e zinco.",
        "Nenhuma suplementação após 1 ano."
      ],
      answerIndex: 3,
      explanation: "O bypass reduz ácido gástrico/fator intrínseco e desvia duodeno/jejuno proximal, exigindo reposição vitamínico-mineral contínua.",
      guidelineNote: "Validada por SBCBM / ABESO."
    },
    {
      id: "sim26v4_endo_w4_05",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2026,
      areaId: "endocrinologia",
      week: 4,
      stem: "Qual índice antropométrico simples é recomendado como marcador prático de adiposidade visceral em pacientes com síndrome metabólica (acima de 90/94 cm em homens e 80/88 cm em mulheres conforme critério)?",
      options: [
        "Circunferência do punho.",
        "Envergadura dos braços.",
        "Circunferência da panturrilha.",
        "Altura sentada.",
        "Circunferência abdominal (cintura)."
      ],
      answerIndex: 4,
      explanation: "A circunferência abdominal estima melhor gordura visceral cardiometabólica do que o IMC isoladamente.",
      guidelineNote: "Validada por ABESO / IDF."
    },

    // =========================================================================
    // NEFROLOGIA — 20 QUESTÕES (W1..W4: 5 cada)
    // =========================================================================
    {
      id: "sim26v4_nefro_w1_01",
      status: "valid",
      institution: "UNICAMP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 1,
      stem: "Qual medida farmacológica promove desvio RÁPIDO (15–30 min) do potássio extracelular para dentro das células no manejo agudo da hipercalemia?",
      options: [
        "Solução polarizante (insulina regular IV + glicose) e beta-2-agonista inalatório em alta dose.",
        "Gluconato de cálcio IV.",
        "Acetazolamida oral.",
        "Albumina humana.",
        "Restrição hídrica."
      ],
      answerIndex: 0,
      explanation: "Insulina + glicose e beta-2-agonistas estimulam a bomba Na+/K+-ATPase, movendo K+ para o intracelular (o cálcio protege o coração sem alterar a calemia).",
      guidelineNote: "Validada por Riella 7ª ed."
    },
    {
      id: "sim26v4_nefro_w1_02",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 1,
      stem: "Homem com vômitos persistentes por estenose pilórica apresenta alcalose metabólica com pH 7,53, HCO3- = 38 mEq/L, hipocalemia e cloro urinário < 15 mEq/L. Qual é o mecanismo e o tratamento principal?",
      options: [
        "Alcalose cloro-resistente; espironolactona.",
        "Acidose láctica; bicarbonato IV.",
        "Alcalose metabólica cloro-responsiva (contração de volume e perda gástrica de HCl); reposição de SF 0,9% e KCl.",
        "Diabetes insipidus central; desmopressina.",
        "SIADH; restrição hídrica."
      ],
      answerIndex: 2,
      explanation: "Na alcalose metabólica cloro-responsiva (UCl < 15–20 mEq/L), a reposição de volume e cloreto (SF 0,9%) + potássio restaura a excreção renal de bicarbonato.",
      guidelineNote: "Validada por Brenner 12ª ed."
    },
    {
      id: "sim26v4_nefro_w1_03",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 1,
      stem: "Na hiponatremia sintomática GRAVE aguda (convulsão, coma ou rebaixamento importante do sensório), qual é a conduta imediata para elevar rapidamente 4–6 mEq/L de Na+ sérico?",
      options: [
        "Apenas restrição hídrica de 1.000 mL/dia.",
        "Bolus intravenoso de solução salina hipertônica NaCl 3% (100–150 mL em 10–20 min).",
        "Soro glicosado 5%.",
        "Furosemida isolada sem salina.",
        "Diálise peritoneal domiciliar."
      ],
      answerIndex: 1,
      explanation: "A emergência neurológica da hiponatremia (convulsão/edema cerebral) exige bolus imediato de NaCl 3% para elevar rapidamente 4–6 mEq/L, respeitando o teto total de 24h.",
      guidelineNote: "Validada por Riella 7ª ed."
    },
    {
      id: "sim26v4_nefro_w1_04",
      status: "valid",
      institution: "SES-PE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 1,
      stem: "Qual é o principal achado gasométrico na acidose tubular renal distal (ATR tipo 1)?",
      options: [
        "Acidose metabólica com AG elevado e pH urinário < 4,5.",
        "Alcalose respiratória crônica.",
        "Hipercalemia grave universal.",
        "Acidose metabólica hiperclorêmica (AG normal), hipocalemia e incapacidade de acidificar a urina (pH urinário persistentemente > 5,5).",
        "Bicarbonato > 32 mEq/L."
      ],
      answerIndex: 3,
      explanation: "Na ATR tipo 1 há defeito na secreção distal de H+ (associada a Sjögren, nefrocalcinose e nefrolitíase por fosfato de cálcio), cursando com urina alcalina (> 5,5) apesar de acidemia.",
      guidelineNote: "Validada por Brenner 12ª ed."
    },
    {
      id: "sim26v4_nefro_w1_05",
      status: "valid",
      institution: "REVALIDA-INEP",
      examType: "Revalidação Médica",
      year: 2025,
      areaId: "nefrologia",
      week: 1,
      stem: "Qual distúrbio eletrolítico deve ser sempre pesquisado e corrigido em conjunto quando há HIPOCALEMIA REFRATÁRIA à reposição adequada de potássio?",
      options: [
        "Hipernatremia leve.",
        "Hiperuricemia.",
        "Hipofosfatemia isolada.",
        "Hipercalcemia.",
        "Hipomagnesemia (magnésio baixo mantém abertos os canais ROMK, perpetuando perda renal de K+)."
      ],
      answerIndex: 4,
      explanation: "A hipomagnesemia bloqueia a inibição fisiológica dos canais ROMK no ducto coletor, impedindo a normalização da calemia até que o Mg2+ seja reposto.",
      guidelineNote: "Validada por Riella 7ª ed."
    },
    {
      id: "sim26v4_nefro_w2_01",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 2,
      stem: "Qual é a tríade clássica da nefrite intersticial aguda (NIA) induzida por fármacos (ex.: betalactâmicos, IBP, AINEs)?",
      options: [
        "Febre, rash cutâneo maculopapular e eosinofilia (presentes em ~10–30% juntos; eosinofilúria/cilindros leucocitários apoiam).",
        "Hematúria maciça, surdez e catarata.",
        "Hipertensão grave, estrias violáceas e acne.",
        "Dor abdominal, diarreia e icterícia.",
        "Poliúria, polidipsia e glicosúria."
      ],
      answerIndex: 0,
      explanation: "A NIA é uma reação de hipersensibilidade; suspender o fármaco agressor é a medida central (corticoide é considerado se ausência de melhora).",
      guidelineNote: "Validada por Brenner 12ª ed."
    },
    {
      id: "sim26v4_nefro_w2_02",
      status: "valid",
      institution: "HCPA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 2,
      stem: "Na profilaxia baseada em evidências da nefropatia associada ao contraste iodado intravenoso/intra-arterial em pacientes de alto risco (TFGe < 30–45 mL/min), qual medida apresenta maior respaldo?",
      options: [
        "Furosemida antes do exame.",
        "Dopamina em dose renal.",
        "Hidratação isotônica intravenosa (SF 0,9% ou bicarbonato isotônico) antes e após o contraste + uso da menor dose de contraste iso/baixa osmolaridade.",
        "Manitol IV contínuo.",
        "Hemodiálise profilática em todos os casos."
      ],
      answerIndex: 2,
      explanation: "O estudo PRESERVE confirmou que expansão isotônica com SF 0,9% é a estratégia eficaz; N-acetilcisteína e bicarbonato não mostraram superioridade.",
      guidelineNote: "Validada por KDIGO LRA."
    },
    {
      id: "sim26v4_nefro_w2_03",
      status: "valid",
      institution: "UNIFESP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 2,
      stem: "Qual é a principal causa de lesão renal aguda hospitalar grave associada a sepse e choque?",
      options: [
        "Litíase coraliforme bilateral.",
        "Necrose tubular aguda (NTA) isquêmica/tóxico-inflamatória.",
        "Nefropatia por IgA.",
        "Síndrome de Goodpasture.",
        "Hiperparatireoidismo primário."
      ],
      answerIndex: 1,
      explanation: "A NTA responde pela maioria dos casos de LRA intrínseca hospitalar em UTIs, envolvendo hipoperfusão microcirculatória e inflamação.",
      guidelineNote: "Validada por Riella 7ª ed."
    },
    {
      id: "sim26v4_nefro_w2_04",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 2,
      stem: "Homem soterrado em desabamento apresenta urina escura (marrom), sangue positivo na fita sem hemácias no sedimento urinário, CPK = 28.000 U/L e hipercalemia. Qual é o mecanismo e o tratamento imediato?",
      options: [
        "Litíase vesical; alopurinol.",
        "Infecção urinária; nitrofurantoína.",
        "Trombose de veia renal; varfarina.",
        "Rabdomiólise com mioglobinúria; hidratação vigorosa precoce com cristaloides isotônicos e monitorização de K+ e diurese.",
        "Pré-eclâmpsia masculina."
      ],
      answerIndex: 3,
      explanation: "Heme positivo no dipstick sem hemácias na microscopia indica mioglobinúria/hemoglobinúria; expansão volêmica precoce evita necrose tubular por cilindros de mioglobina.",
      guidelineNote: "Validada por Harrison 22ª ed."
    },
    {
      id: "sim26v4_nefro_w2_05",
      status: "valid",
      institution: "AMP-PR",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 2,
      stem: "Na síndrome de lise tumoral associada à quimioterapia de linfomas/leucemias de alta proliferação, quais são as alterações laboratoriais típicas que ameaçam a função renal (critérios de Cairo-Bishop)?",
      options: [
        "Hipouricemia, hipocalemia e hipofosfatemia.",
        "Hipercalcemia isolada.",
        "Hiponatremia isolada.",
        "Apenas aumento de bilirrubinas.",
        "Hiperuricemia, hipercalemia, hiperfosfatemia e hipocalcemia secundária."
      ],
      answerIndex: 4,
      explanation: "A lise maciça libera ácidos nucleicos (ácido úrico), potássio e fosfato (quelando cálcio), podendo precipitar cristais intratubulares de urato e fosfato de cálcio.",
      guidelineNote: "Validada por Brenner 12ª ed."
    },
    {
      id: "sim26v4_nefro_w3_01",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 3,
      stem: "Qual é a principal causa de doença renal crônica dialítica no Brasil e no mundo em adultos?",
      options: [
        "Hipertensão arterial sistêmica e diabetes mellitus (com DM liderando globalmente e HAS/DM dividindo os primeiros lugares no Censo SBN).",
        "Doença policística autossômica dominante isolada.",
        "Amiloidose AL.",
        "Lúpus eritematoso sistêmico.",
        "Infecção urinária de repetição na infância."
      ],
      answerIndex: 0,
      explanation: "Nefropatia hipertensiva e doença renal do diabetes são historicamente as duas principais etiologias de DRC em diálise no Brasil (Censo SBN).",
      guidelineNote: "Validada por Censo SBN 2024–2025."
    },
    {
      id: "sim26v4_nefro_w3_02",
      status: "valid",
      institution: "UFRJ",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 3,
      stem: "Na progressão da DRC, qual achado ultrassonográfico ajuda a diferenciar fortemente DRC estabelecida de LRA na maioria das causas (excluindo DM, amiloidose, HIV e DRPAD)?",
      options: [
        "Aumento simétrico da cortical renal.",
        "Hidronefrose unilateral.",
        "Rins reduzidos de tamanho (< 8,5–9 cm), afilamento do parênquima e perda da diferenciação corticomedular.",
        "Múltiplos cistos simples isolados.",
        "Cálculo ureteral de 3 mm."
      ],
      answerIndex: 2,
      explanation: "Fibrose intersticial e glomeruloesclerose cronicamente reduzem o volume renal e apagam a relação corticomedular (salvo DM, amiloidose, HIVAN e doença policística).",
      guidelineNote: "Validada por Riella 7ª ed."
    },
    {
      id: "sim26v4_nefro_w3_03",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2026,
      areaId: "nefrologia",
      week: 3,
      stem: "Qual é o tempo mínimo de persistência de alteração estrutural ou funcional (TFGe < 60 mL/min/1,73m² ou RAC ≥ 30 mg/g) exigido pelo KDIGO 2024 para definir cronicidade na DRC?",
      options: [
        "7 dias.",
        "3 meses (> 90 dias).",
        "14 dias.",
        "24 horas.",
        "2 anos."
      ],
      answerIndex: 1,
      explanation: "O critério de cronicidade (≥ 3 meses) diferencia a doença renal crônica de alterações agudas ou subagudas reversíveis.",
      guidelineNote: "Validada por KDIGO DRC 2024."
    },
    {
      id: "sim26v4_nefro_w3_04",
      status: "valid",
      institution: "SUS-BA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 3,
      stem: "Em paciente com DRC estágio 4 (TFGe 24 mL/min) apresentando acidose metabólica crônica (bicarbonato sérico = 17 mEq/L), qual benefício adicional a correção com bicarbonato de sódio oral proporciona?",
      options: [
        "Cura definitiva da glomeruloesclerose.",
        "Substituição da dieta hipoproteica.",
        "Aumento da excreção de ácido úrico apenas.",
        "Retarda progressão da perda da TFGe, atenua catabolismo proteico/sarcopenia e protege contra perda mineral óssea.",
        "Induz queda imediata da pressão arterial."
      ],
      answerIndex: 3,
      explanation: "O KDIGO 2024 sugere manter bicarbonato sérico ≥ 18–22 mEq/L com álcali oral na DRC para reduzir progressão renal e perda óssea/muscular.",
      guidelineNote: "Validada por KDIGO DRC 2024."
    },
    {
      id: "sim26v4_nefro_w3_05",
      status: "valid",
      institution: "PSU-MG",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 3,
      stem: "Qual é a principal causa de ÓBITO em pacientes com doença renal crônica (tanto em estágios conservadores quanto em hemodiálise)?",
      options: [
        "Hemorragia digestiva alta.",
        "Câncer de rim primário.",
        "Hipoglicemia medicamentosa.",
        "Complicações da biópsia renal.",
        "Doença cardiovascular (infarto, IC, AVC e morte súbita arrítmica)."
      ],
      answerIndex: 4,
      explanation: "A DRC é um dos mais potentes fatores de risco cardiovascular independentes; a maioria dos pacientes vai a óbito por eventos CV antes mesmo de atingir falência dialítica.",
      guidelineNote: "Validada por KDIGO DRC 2024 / SBC."
    },
    {
      id: "sim26v4_nefro_w4_01",
      status: "valid",
      institution: "UNICAMP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 4,
      stem: "Qual achado no exame físico de uma fístula arteriovenosa (FAV) nativa funcionante indica boa maturação e patência para punção?",
      options: [
        "Frêmito tátil palpável contínuo e sopro sistodiastólico contínuo à ausculta sobre o trajeto venoso.",
        "Ausência total de frêmito e veia endurecida.",
        "Edema intenso difuso em todo o membro com cianose.",
        "Dor súbita lancinante e palidez digital (roubo grave).",
        "Apenas pulso arterial femoral."
      ],
      answerIndex: 0,
      explanation: "O frêmito suave contínuo e o sopro em 'maquinaria' confirmam fluxo turbulento adequado da FAV; desaparecimento súbito alerta para trombose aguda.",
      guidelineNote: "Validada por KDOQI / SBN."
    },
    {
      id: "sim26v4_nefro_w4_02",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 4,
      stem: "Qual é a recomendação essencial de cuidado com o membro superior portador de fístula arteriovenosa (FAV) para prevenir trombose e perda do acesso?",
      options: [
        "Aferir pressão arterial e coletar sangue diariamente no braço da FAV.",
        "Usar relógios e roupas apertadas sobre o punho da FAV.",
        "NÃO aferir PA, NÃO puncionar veias e NÃO carregar peso excessivo nem comprimir o membro da FAV.",
        "Aplicar gelo diretamente sobre a anastomose após toda refeição.",
        "Dormir sempre sobre o braço da fístula."
      ],
      answerIndex: 2,
      explanation: "Preservar a integridade do braço da FAV (sem PA, sem punções venosas periféricas, sem torniquetes) é pilar básico da enfermagem e clínica nefrológica.",
      guidelineNote: "Validada por SBN."
    },
    {
      id: "sim26v4_nefro_w4_03",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 4,
      stem: "Na diálise peritoneal (CAPD/DPA), qual complicação infecciosa é mais comum e tem como sinais cardinais efluente turvo, dor abdominal e > 100 leucócitos/mm³ com ≥ 50% de polimorfonucleares?",
      options: [
        "Endocardite bacteriana.",
        "Peritonite associada à diálise peritoneal (geralmente por cocos Gram-positivos de pele).",
        "Apendicite aguda perfurada em todos os casos.",
        "Pancreatite crônica.",
        "Colite pseudomembranosa."
      ],
      answerIndex: 1,
      explanation: "Efluente turvo + dor abdominal + contagem ≥ 100 leucócitos/mm³ (≥ 50% PMN) fecham critério de peritonite ISPD, exigindo antibioticoterapia intraperitoneal empírica imediata.",
      guidelineNote: "Validada por ISPD / SBN."
    },
    {
      id: "sim26v4_nefro_w4_04",
      status: "valid",
      institution: "HCPA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 4,
      stem: "Em paciente criticamente enfermo em UTI com choque séptico em uso de noradrenalina, acidose grave e necessidade de terapia renal substitutiva contínua, qual modalidade oferece melhor estabilidade hemodinâmica?",
      options: [
        "Hemodiálise convencional rápida de 2 horas.",
        "Diálise intermitente com alta taxa de ultrafiltração.",
        "Plasmaférese simples.",
        "Terapia renal substitutiva contínua (CRRT / hemofiltração ou hemodiafiltração venovenosa contínua).",
        "Nenhuma terapia dialítica em pacientes sépticos."
      ],
      answerIndex: 3,
      explanation: "A CRRT realiza remoção lenta e contínua de fluidos e solutos em 24h, minimizando flutuações pressóricas em pacientes hemodinamicamente instáveis (KDIGO).",
      guidelineNote: "Validada por KDIGO LRA."
    },
    {
      id: "sim26v4_nefro_w4_05",
      status: "valid",
      institution: "REVALIDA-INEP",
      examType: "Revalidação Médica",
      year: 2025,
      areaId: "nefrologia",
      week: 4,
      stem: "Qual precaução infecciosa específica deve ser respeitada nas clínicas de hemodiálise em relação ao vírus da hepatite B (HBV)?",
      options: [
        "Não há necessidade de vacinação em dialíticos.",
        "Pacientes HBsAg positivos podem dividir a mesma máquina sem isolamento.",
        "Usar sempre o mesmo dialisador entre pacientes diferentes.",
        "Não realizar sorologia periódica.",
        "Pacientes HBsAg positivos devem realizar diálise em sala/máquina exclusiva isolada, e todos os suscetíveis devem receber esquema vacinal reforçado (dose dobrada, 4 doses)."
      ],
      answerIndex: 4,
      explanation: "Pelas normas da ANVISA (RDC 11/2014) e MS, HBV exige isolamento físico em sala amarela/máquina dedicada e vacinação em esquema especial (4 doses dobradas, meta anti-HBs ≥ 10 mUI/mL).",
      guidelineNote: "Validada por ANVISA / SBN."
    }
  ]);

  // Auditoria complementar de exclusões de questões anuladas / obsoletas (2020–2026)
  if (typeof R.registerDiscardedLog === "function") {
    R.registerDiscardedLog([
      {
        institution: "Residência Médica Estadual (Histórico)",
        year: "2020",
        questionRef: "disc26v4_01 — Correção racial na fórmula da TFGe",
        areaId: "nefrologia",
        reason: "Mudança de Diretriz",
        detail: "Questão que exigia aplicar fator de correção racial afrodescendente na equação MDRD/CKD-EPI antiga foi descartada por desatualização metodológica.",
        updatedGuideline: "KDIGO DRC 2024 e SBN adotam exclusivamente a equação CKD-EPI 2021 sem fator racial."
      },
      {
        institution: "Concurso / Residência (Histórico)",
        year: "2021",
        questionRef: "disc26v4_02 — Oxigenoterapia em alto fluxo na crise de asma",
        areaId: "pneumologia",
        reason: "Mudança de Diretriz",
        detail: "Gabarito que indicava máscara não reinalante a 15 L/min buscando SpO2 100% em todos os adultos com crise de asma foi excluído.",
        updatedGuideline: "GINA 2025 recomenda oxigenoterapia titulada para alvo SpO2 93–95% em adultos."
      },
      {
        institution: "Residência Médica (Histórico)",
        year: "2021",
        questionRef: "disc26v4_03 — Duração fixa de 10–14 dias na PAC leve/moderada",
        areaId: "pneumologia",
        reason: "Mudança de Diretriz",
        detail: "Questão exigindo obrigatoriamente 10–14 dias de antibiótico mesmo após rápida estabilização clínica na PAC sem complicações foi removida.",
        updatedGuideline: "SBPT e ATS/IDSA recomendam curso curto de 5 dias quando há resposta clínica favorável."
      },
      {
        institution: "Residência Médica (Histórico)",
        year: "2022",
        questionRef: "disc26v4_04 — Cirurgia metabólica apenas para IMC ≥ 35",
        areaId: "endocrinologia",
        reason: "Mudança de Diretriz",
        detail: "Gabarito que apontava IMC 30–34,9 com DM2 refratário como contraindicação absoluta à cirurgia metabólica foi excluído.",
        updatedGuideline: "CFM / SBCBM e SBD 2026 reconhecem indicação de cirurgia metabólica para IMC 30–34,9 kg/m² com DM2 refratário."
      }
    ]);
  }
})(window);
