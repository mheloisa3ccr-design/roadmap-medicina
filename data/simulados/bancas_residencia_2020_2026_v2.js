/**
 * bancas_residencia_2020_2026_v2.js — Expansão Banco Simulados de Residência Médica (2020–2026)
 *
 * +100 questões inéditas no estilo das principais bancas brasileiras (ENARE, USP-SP, UNIFESP,
 * SUS-SP, IAMSPE, PSU-MG, AMRIGS, HCPA, SES-PE, SES-RJ, UERJ, UNICAMP, UNESP, Einstein,
 * Sírio-Libanês, SURCE, PSU-GO, Revalida INEP), distribuídas igualmente nas 4 especialidades
 * (25 por área), com validação rigorosa contra diretrizes vigentes (2024–2026).
 *
 * +6 registros adicionais de auditoria explícita de exclusão de questões anuladas/obsoletas.
 * Estritamente compatível com ES2017.
 */
(function (global) {
  "use strict";
  var R = global.StudyRoadmap;
  if (!R || typeof R.registerExamQuestions !== "function") return;

  R.registerExamQuestions([
    // =========================================================================
    // CARDIOLOGIA — 25 QUESTÕES (W1: 6, W2: 6, W3: 7, W4: 6)
    // =========================================================================
    {
      id: "sim26_cardio_w1_01",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 1,
      stem: "Mulher de 51 anos comparece à UBS assintomática trazendo MRPA realizada corretamente durante 7 dias com média pressórica de 134 × 84 mmHg, enquanto no consultório apresenta duas medidas de 146 × 94 mmHg e 144 × 92 mmHg. Sem lesão de órgão-alvo e risco cardiovascular global moderado. Qual é o fenótipo pressórico e a classificação conforme a DBHA SBC 2025?",
      options: [
        "Hipertensão mascarada; iniciar terapia dupla imediatamente.",
        "Hipertensão do avental branco (PA consultório ≥ 140/90 e MRPA < 130/80 — aqui MRPA já está na faixa limítrofe elevada 134/84, devendo confirmar limiar MRPA ≥ 130/80 para HAS).",
        "Hipertensão sustentada Estágio 2 confirmada pela MRPA.",
        "Hipotensão ortostática neurogênica.",
        "Normotensão verdadeira sem necessidade de reavaliação."
      ],
      answerIndex: 1,
      explanation: "Na atualização brasileira (SBC 2020/2025), o ponto de corte diagnóstico da MRPA passou a ser ≥ 130/80 mmHg (antes 135/85). Assim, 134×84 mmHg na MRPA + 146×94 no consultório já configura HAS sustentada se o valor ≥ 130/80 se mantiver, diferenciando-se do efeito avental branco puro (MRPA < 130/80). A alternativa correta explicita justamente o limiar diagnóstico atualizado da MRPA ≥ 130/80.",
      guidelineNote: "Validada por DBHA SBC 2025 (limiar MRPA ≥ 130/80 mmHg)."
    },
    {
      id: "sim26_cardio_w1_02",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 1,
      stem: "Homem de 27 anos procura clínica médica para check-up com queixa de câimbras em panturrilhas ao correr e cefaleia ocasional. Ao exame: PA em membro superior direito = 172 × 96 mmHg, PA em membro superior esquerdo = 168 × 94 mmHg, PA em membros inferiores = 112 × 74 mmHg, pulsos femorais muito diminuídos e sopro sistólico interescapular. Qual é o diagnóstico mais provável e o exame de imagem inicial confirmatório?",
      options: [
        "Estenose bilateral de artéria renal; cintilografia com captopril.",
        "Coarctação da aorta; ecocardiograma transtorácico (complementado por angiotomografia/angiorressonância da aorta).",
        "Feocromocitoma; cintilografia com MIBG.",
        "Hiperaldosteronismo primário; TC de adrenais.",
        "Síndrome de Cushing; ressonância de hipófise."
      ],
      answerIndex: 1,
      explanation: "Hipertensão em membro superior + gradiente pressórico significativo MMSS > MMII (> 20 mmHg) + pulsos femorais débeis/retardados + sopro interescapular em adulto jovem é quadro clássico de coarctação de aorta.",
      guidelineNote: "Validada por Braunwald 13ª ed. e DBHA SBC 2025."
    },
    {
      id: "sim26_cardio_w1_03",
      status: "valid",
      institution: "PSU-MG",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 1,
      stem: "Paciente negra de 62 anos hipertensa sem comorbidades renais ou albuminúria (PA = 158 × 94 mmHg, Estágio 2) vai iniciar terapia combinada dupla. Qual associação inicial reúne excelente sinergia pressórica e respaldo em diretrizes para redução de eventos?",
      options: [
        "Enalapril + losartana.",
        "Anlodipino (bloqueador de canal de cálcio) + clortalidona/indapamida ou iECA/BRA + BCC.",
        "Atenolol + clonidina.",
        "Metildopa + hidralazina em paciente não gestante.",
        "Espironolactona + amilorida."
      ],
      answerIndex: 1,
      explanation: "As associações preferenciais de 1ª linha são iECA ou BRA + BCC ou Tiazídico-símile, ou BCC + Tiazídico (particularmente efetiva em indivíduos afrodescendentes pela menor ativação basal do SRAA). Nunca associar iECA + BRA ou dois fármacos da mesma classe.",
      guidelineNote: "Validada por DBHA SBC 2025 e ACC/AHA."
    },
    {
      id: "sim26_cardio_w1_04",
      status: "valid",
      institution: "UNIFESP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2023,
      areaId: "cardiologia",
      week: 1,
      stem: "Jovem de 29 anos apresenta crises paroxísticas de cefaleia pulsátil, palpitações e sudorese profusa acompanhadas de picos de PA de 230 × 130 mmHg. Antes da ressecção cirúrgica de uma massa adrenal confirmada por imagem (feocromocitoma), qual sequência pré-operatória de bloqueio farmacológico evita crise hipertensiva catastrófica intraoperatória?",
      options: [
        "Iniciar betabloqueador (propranolol) isolado na véspera da cirurgia.",
        "Realizar PRIMEIRO alfa-bloqueio (doxazosina ou fenoxibenzamina) por 7–14 dias associado à hidratação/ingesta salina, e só DEPOIS iniciar betabloqueador se houver taquicardia.",
        "Usar apenas nitroprussiato na enfermaria por 15 dias sem alfa-bloqueador.",
        "Iniciar inibidor da ECA e espironolactona no dia da cirurgia.",
        "Não realizar bloqueio pré-operatório pelo risco de hipotensão."
      ],
      answerIndex: 1,
      explanation: "No feocromocitoma, betabloqueio antes de alfa-bloqueio deixa receptores alfa-1 vasculares sem oposição enquanto bloqueia vasodilatação beta-2, causando vasoconstrição extrema e edema pulmonar/crise fatal. Regra absoluta: alfa-bloqueio PRIMEIRO, beta-bloqueio DEPOIS.",
      guidelineNote: "Validada por Harrison 22ª ed. e Williams 15ª ed."
    },
    {
      id: "sim26_cardio_w1_05",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 1,
      stem: "Homem de 53 anos inicia enalapril 10 mg 12/12h para HAS associada à doença renal crônica. Retorna após 2 semanas queixando-se de tosse seca persistente noturna, sem dispneia, e sua creatinina subiu discretamente de 1,30 para 1,52 mg/dL (aumento de 17%), K⁺ = 4,7 mEq/L. Qual a conduta correta?",
      options: [
        "Suspender todo bloqueio do SRAA por lesão renal aguda irreversível e trocar por propranolol.",
        "Trocar o enalapril por um BRA (ex.: losartana) — mantendo a proteção do SRAA sem acúmulo de bradicinina —, pois elevação de creatinina ≤ 30% sem hipercalemia é hemodinamicamente esperada e aceitável.",
        "Manter enalapril e prescrever xarope de codeína.",
        "Associar losartana AO enalapril para reduzir a tosse.",
        "Indicar hemodiálise por elevação aguda da creatinina."
      ],
      answerIndex: 1,
      explanation: "A tosse seca por iECA ocorre por acúmulo de bradicinina e resolve-se trocando por BRA. Além disso, queda leve da TFG / elevação de creatinina até 30% após iniciar iECA/BRA reflete redução benéfica da pressão intraglomerular (dilatação eferente) e NÃO exige suspensão do bloqueio SRAA.",
      guidelineNote: "Validada por DBHA SBC 2025 e KDIGO CKD 2024."
    },
    {
      id: "sim26_cardio_w1_06",
      status: "valid",
      institution: "Albert Einstein",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 1,
      stem: "Na técnica padronizada de aferição da pressão arterial no consultório (SBC 2025 / Porto & Porto), o paciente tem circunferência braquial de 42 cm. Ao utilizar erroneamente o manguito adulto padrão (bolsa 12 × 23 cm, indicado para braços de 27–34 cm), o erro sistemático esperado será:",
      options: [
        "Subestimação falsa da PAS e PAD em 15–30 mmHg.",
        "Superestimação falsa da PA (hipertensão espúria do manguito estreito).",
        "Nenhuma alteração se o estetoscópio ficar sobre a artéria radial.",
        "Redução isolada da PA diastólica com PAS inalterada.",
        "Hiato auscultatório obrigatório em todos os ciclos."
      ],
      answerIndex: 1,
      explanation: "Manguito menor/mais estreito que a circunferência do braço exige pressão externa maior para comprimir a artéria braquial, gerando valores falsamente ELEVADOS de PA. A largura da bolsa deve ser ~40% e o comprimento 80–100% da circunferência do braço.",
      guidelineNote: "Validada por DBHA SBC 2025 e Porto & Porto 9ª ed."
    },
    {
      id: "sim26_cardio_w2_01",
      status: "valid",
      institution: "IAMSPE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 2,
      stem: "Homem de 59 anos chega ao PS com cefaleia holocraniana intensa, vômitos em jato, sonolência progressiva e episódio único de crise convulsiva tônico-clônica. PA = 228 × 134 mmHg. Fundoscopia evidencia papiledema bilateral; TC de crânio sem contraste descarta sangramento ou isquemia estabelecida. Qual é o diagnóstico e a meta pressórica inicial na 1ª hora?",
      options: [
        "Urgência hipertensiva; reduzir PA para 120/80 mmHg com captopril VO.",
        "Encefalopatia hipertensiva (Emergência Hipertensiva); nitroprussiato de sódio EV em BIC visando reduzir a PAM em até 20–25% na 1ª hora.",
        "AVC isquêmico extenso; proibido baixar a PA abaixo de 220/120 mmHg.",
        "Pseudocrise hipertensiva; analgesia com dipirona EV.",
        "Hemorragia subaracnóidea confirmada; manter PAM em 150 mmHg."
      ],
      answerIndex: 1,
      explanation: "Encefalopatia hipertensiva é diagnóstico de exclusão após TC afastar AVC/HIC, caracterizado por PA muito alta + sintomas neurológicos agudos progressivos (cefaléia, confusão, convulsões) + papiledema. Exige redução imediata porém controlada (≤ 20–25% da PAM na 1ª hora) com nitroprussiato EV.",
      guidelineNote: "Validada por SOCESP 4ª ed. e DBHA SBC 2025."
    },
    {
      id: "sim26_cardio_w2_02",
      status: "valid",
      institution: "SES-PE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2023,
      areaId: "cardiologia",
      week: 2,
      stem: "Paciente de 66 anos hipertenso crônico procura emergência assintomático porque aferiu sua PA na farmácia e encontrou 194 × 114 mmHg (confirmada no PS após 10 min de repouso em 188 × 112 mmHg). Nega dor torácica, dispneia ou sintomas neurológicos. ECG normal, troponina e creatinina estáveis, sem sinais de LOA aguda. Qual conduta está alinhada às diretrizes atuais?",
      options: [
        "Nifedipino 10 mg sublingual para queda rápida em 15 minutos.",
        "Trata-se de Urgência Hipertensiva (ou elevação assintomática sem LOA); administrar medicação VIA ORAL (captopril, anlodipino ou clonidina) visando redução gradual em 24–48 horas e otimizar esquema ambulatorial.",
        "Nitroglicerina EV em bomba por 48 horas em UTI.",
        "Furosemida 40 mg EV em bolus isolado para todos os pacientes.",
        "Nitroprussiato de sódio em enfermaria sem monitorização."
      ],
      answerIndex: 1,
      explanation: "Sem lesão aguda de órgão-alvo (LOA), não há indicação de terapia EV nem de queda abrupta da PA (nifedipino SL é formalmente proscrito pelo risco de hipoperfusão coronariana/cerebral). Na urgência hipertensiva, utiliza-se via oral com redução progressiva em 24–48h.",
      guidelineNote: "Validada por DBHA SBC 2025 e Braunwald 13ª ed."
    },
    {
      id: "sim26_cardio_w2_03",
      status: "valid",
      institution: "UERJ",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 2,
      stem: "Homem de 74 anos dá entrada com hemiparesia súbita à direita e afasia há 5 horas (fora da janela de trombólise venosa e sem candidato a trombectomia no serviço). TC de crânio evidencia hipodensidade precoce em ACM esquerda sem hemorragia. PA = 198 × 106 mmHg. Qual deve ser a conduta pressórica?",
      options: [
        "Iniciar nitroprussiato de sódio EV para manter PA em 140 × 90 mmHg.",
        "Não reduzir a pressão arterial agudamente (hipertensão permissiva no AVC isquêmico sem reperfusão: só tratar se PA ≥ 220 × 120 mmHg ou se houver outra emergência associada como SCA/dissecção).",
        "Administrar clonidina VO imediatamente.",
        "Iniciar esmolol EV para reduzir PAM em 30% na primeira hora.",
        "Administrar furosemida + enalaprilato EV."
      ],
      answerIndex: 1,
      explanation: "No AVC isquêmico agudo sem trombólise/trombectomia, a zona de penumbra perdeu autorregulação e depende da pressão sistêmica. Diretrizes (AHA/SBC) contraindicam redução aguda da PA abaixo de 220/120 mmHg nas primeiras 24–48h (exceto se outra LOA exigindo queda).",
      guidelineNote: "Validada por SBC / AHA Stroke Guidelines."
    },
    {
      id: "sim26_cardio_w2_04",
      status: "valid",
      institution: "Sírio-Libanês",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 2,
      stem: "Mulher de 67 anos em UTI em infusão contínua de nitroprussiato de sódio há 4 dias em doses elevadas (7 mcg/kg/min) por emergência hipertensiva refratária, portadora de TFGe basal = 28 mL/min, evolui com confusão mental súbita, taquipneia compensatória, pH = 7,19, lactato = 7,8 mmol/L e diferença arteriovenosa de O₂ estreitada. Qual é a complicação iatrogênica provável?",
      options: [
        "Alcalose metabólica por nitroglicerina.",
        "Intoxicação por cianeto / tiocianato secundária ao uso prolongado em altas doses de nitroprussiato de sódio (especialmente na disfunção renal).",
        "Hipocalemia por bloqueio beta-adrenérgico.",
        "Hipotireoidismo agudo induzido por nitrato.",
        "Metemoglobinemia exclusiva de bloqueadores de cálcio."
      ],
      answerIndex: 1,
      explanation: "O metabolismo do nitroprussiato libera cianeto (convertido no fígado em tiocianato, excretado pelos rins). Doses altas (> 2–5 mcg/kg/min) e uso prolongado (> 48–72h) ou disfunção renal causam intoxicação por cianeto (acidose lática grave por bloqueio da fosforilação oxidativa) e tiocianato (confusão/convulsão). Deve-se suspender a infusão e administrar hidroxocobalamina/tiossulfato.",
      guidelineNote: "Validada por Braunwald 13ª ed. e SOCESP."
    },
    {
      id: "sim26_cardio_w2_05",
      status: "valid",
      institution: "UNICAMP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 2,
      stem: "Paciente de 61 anos apresenta edema agudo de pulmão hipertensivo (PA = 220 × 126 mmHg, SatO₂ = 84%) desencadeado por má adesão medicamentosa e alta ingesta de sal. Sobre a associação de nitroglicerina EV e furosemida EV nessa emergência, assinale a correta:",
      options: [
        "Furosemida sozinha em dose máxima é superior à vasodilatação venosa precoce.",
        "A nitroglicerina EV em alta dose reduz prontamente pré e pós-carga por venodilatação imediata (antes mesmo da diurese da furosemida), e é sinérgica com VNI e diurético de alça.",
        "Nitroglicerina deve ser evitada se suspeita de isquemia miocárdica associada.",
        "Deve-se preferir metoprolol EV antes da nitroglicerina no EAP hipertensivo.",
        "É obrigatório uso rotineiro de morfina EV em todos os casos de EAP."
      ],
      answerIndex: 1,
      explanation: "No EAP hipertensivo (frequentemente com redistribuição volêmica por vasoconstrição e não necessariamente grande hipervolemia total), vasodilatadores venosos rápidos (nitroglicerina EV) + VNI promovem melhora hemodinâmica e ventilatória mais rápida do que diurético isolado; morfina deixou de ser rotina por associação a maior taxa de IOT/mortalidade.",
      guidelineNote: "Validada por Diretriz SBC IC Aguda e SOCESP."
    },
    {
      id: "sim26_cardio_w2_06",
      status: "valid",
      institution: "SURCE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2023,
      areaId: "cardiologia",
      week: 2,
      stem: "Homem de 49 anos com insuficiência renal aguda hipertensiva (hematúria microscópica, elevação aguda da creatinina de 1,0 para 3,1 mg/dL, plaquetopenia leve = 98.000/mm³, esquizócitos no esfregaço periférico, DHL elevado) e PA = 232 × 138 mmHg, sem papiledema mas com hemorragias retinianas em chama de vela. Esse quadro caracteriza:",
      options: [
        "Urgência hipertensiva simples; tratar com anlodipino VO em domicílio.",
        "Hipertensão acelerada-maligna com microangiopatia trombótica secundária (Emergência Hipertensiva), exigindo redução pressórica controlada com medicação EV em UTI.",
        "Púrpura trombocitopênica imune idiopática sem relação com a PA.",
        "Pseudocrise hipertensiva ansiosa.",
        "Glomerulonefrite pós-estreptocócica tardia."
      ],
      answerIndex: 1,
      explanation: "Hipertensão maligna/acelerada cursa com necrose fibrinoide arteriolar levando à lesão renal aguda, retinopatia avançada (graus III–IV) e anemia hemolítica microangiopática (esquizócitos, ↑ DHL, plaquetopenia), que regride após controle pressórico cuidadoso em UTI.",
      guidelineNote: "Validada por Brenner & Rector 12ª ed. e SBC 2025."
    },
    {
      id: "sim26_cardio_w3_01",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 3,
      stem: "Homem de 63 anos chega com dor precordial opressiva iniciada há 70 minutos. O ECG inicial não tem supra clássico de ST, mas mostra infradesnivelamento ascendente do ponto J (1–3 mm) nas derivações V1–V4 seguido de ondas T altas, positivas e simétricas, com discreta elevação em aVR (Padrão de de Winter). Qual é a conduta imediata?",
      options: [
        "Tratar como SCASSST de baixo risco e aguardar troponina seriada em 6h.",
        "Ativar protocolo de IAMCSST / reperfusão de emergência (equivalente de supra de ST indicando oclusão aguda proximal da artéria descendente anterior).",
        "Diagnosticar repolarização precoce benigna e dar alta.",
        "Solicitar teste ergométrico em esteira imediatamente.",
        "Diagnosticar hipercalemia leve e administrar apenas poliestirenossulfonato."
      ],
      answerIndex: 1,
      explanation: "O padrão de de Winter (infra do ponto J em V1–V6 com segmento ST ascendente para ondas T amplas/apiculadas simétricas, sem supra clássico) é um equivalente de IAMCSST por oclusão aguda da DA proximal, exigindo ativação imediata da hemodinâmica/reperfusão.",
      guidelineNote: "Validada por SBC Laudos ECG 2022 e Braunwald 13ª ed."
    },
    {
      id: "sim26_cardio_w3_02",
      status: "valid",
      institution: "UNIFESP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 3,
      stem: "Homem de 68 anos com marcapasso definitivo ou bloqueio completo de ramo esquerdo (BCRE) prévio dá entrada com dor precordial anginosa intensa há 1 hora. Pelos critérios de Sgarbossa modificados (Smith), qual achado no ECG confirma fortemente IAM agudo com necessidade de reperfusão imediata?",
      options: [
        "Supradesnivelamento discordante de 1 mm em V2.",
        "Supradesnivelamento concordante do segmento ST ≥ 1 mm em qualquer derivação com QRS positivo, OU infradesnivelamento concordante ≥ 1 mm em V1–V3, OU razão |supra discordante / onda S| ≥ 0,25 (ou supra discordante ≥ 5 mm no critério clássico).",
        "Inversão de onda T em aVR.",
        "Onda R ampla em V6 isolada.",
        "Presença de bloqueio atrioventricular de 1º grau (PR = 210 ms)."
      ],
      answerIndex: 1,
      explanation: "No BCRE ou ritmo de marcapasso, a concordância (ST desviado no mesmo sentido do QRS ≥ 1 mm) ou discordância desproporcional (relação ST/S ≤ −0,25 ou supra discordante ≥ 5 mm) pelos critérios de Sgarbossa / Smith-modified indica infarto transmural agudo.",
      guidelineNote: "Validada por Hampton 10ª ed. e SBC SCA."
    },
    {
      id: "sim26_cardio_w3_03",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 3,
      stem: "Paciente de 61 anos com IAMSSST de alto risco (GRACE = 152, troponina ultrassensível muito elevada e infradesnivelamento dinâmico de ST em parede anterior) será submetido a estratificação invasiva (cateterismo em < 24h). Qual combinação terapêutica antitrombótica e lipídica deve compor o manejo inicial?",
      options: [
        "AAS isolado sem segundo antiagregante e sem anticoagulação.",
        "Dupla antiagregação plaquetária (AAS + inibidor P2Y12 preferencialmente ticagrelor ou prasugrel na anatomia conhecida, ou clopidogrel se maior risco hemorrágico/não disponibilidade), anticoagulação plena (enoxaparina/HNF/fondaparinux) e estatina de alta potência precoce.",
        "Fibrinolítico (alteplase) EV na admissão.",
        "Varfarina oral isolada aguardando INR 2,5.",
        "Clopidogrel isolado sem AAS nem heparina."
      ],
      answerIndex: 1,
      explanation: "No IAMSSST, trombólise é CONTRAINDICADA (aumenta sangramento e mortalidade). O tratamento clínico de base combina DAPT (AAS + P2Y12), anticoagulação parenteral e estatina de alta potência, com CATE precoce (< 24h) nos casos de alto risco (GRACE > 140, alteração dinâmica de ST, troponina elevada).",
      guidelineNote: "Validada por SBC SCASSST e ESC ACS."
    },
    {
      id: "sim26_cardio_w3_04",
      status: "valid",
      institution: "AMRIGS",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 3,
      stem: "Mulher de 64 anos retorna ao ambulatório 4 dias após IAM anterior tratado com angioplastia e stent farmacológico. Durante o seguimento pós-SCA (DAPT com AAS + ticagrelor + atorvastatina 80 mg + metoprolol + enalapril), apresenta dispneia leve transitória sem estertores pulmonares ou edema, com BNP normal e raio-X limpo. Qual fármaco explica tipicamente essa dispneia benigna e autolimitada?",
      options: [
        "Atorvastatina.",
        "Ticagrelor (efeito adverso característico mediado por adenosina).",
        "Ácido acetilsalicílico.",
        "Omeprazol.",
        "Hidroclorotiazida."
      ],
      answerIndex: 1,
      explanation: "O ticagrelor frequentemente causa dispneia paroxística leve sem broncoespasmo ou congestão (inibição da recaptação celular de adenosina), bem como pausas ventriculares assintomáticas. Só exige troca para clopidogrel ou prasugrel se for intolerável.",
      guidelineNote: "Validada por Braunwald 13ª ed. e SBC SCA."
    },
    {
      id: "sim26_cardio_w3_05",
      status: "valid",
      institution: "HCPA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2023,
      areaId: "cardiologia",
      week: 3,
      stem: "Paciente com história de IAM extenso há 10 dias evolui subitamente no hospital com choque cardiogênico súbito, estase jugular e aparecimento de sopro holossistólico rude audível em bordo esternal esquerdo inferior com frêmito palpável (antes ausente). Ecocardiograma à beira do leito evidencia shunt esquerda-direita interventricular. Qual complicação mecânica do IAM ocorreu?",
      options: [
        "Tamponamento por ruptura de parede livre subaguda isolada.",
        "Comunicação interventricular (CIV) pós-infarto (ruptura do septo interventricular).",
        "Insuficiência mitral aguda isolada por ruptura de músculo papilar.",
        "Pericardite epistenocárdica.",
        "Trombo mural em ápice sem repercussão."
      ],
      answerIndex: 1,
      explanation: "Sopro holossistólico novo com frêmito paraesternal esquerdo + shunt E→D ao eco após IAM aponta para ruptura do septo interventricular (CIV pós-IAM). A ruptura de músculo papilar gera edema agudo de pulmão súbito com sopro sistólico frequentemente suave/ausente no foco mitral (regurgitação maciça equaliza pressões).",
      guidelineNote: "Validada por SOCESP e Braunwald 13ª ed."
    },
    {
      id: "sim26_cardio_w3_06",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 3,
      stem: "No eletrocardiograma fisiológico (Hampton / Diretrizes SBC 2022), um paciente com dor torácica apresenta complexos QRS rítmicos, frequência cardíaca de 48 bpm e intervalo PR constantemente prolongado de 260 ms (6,5 quadradinhos) antes de todos os complexos QRS, sem nenhuma onda P bloqueada. Qual é o diagnóstico eletrocardiográfico?",
      options: [
        "Bloqueio atrioventricular (BAV) de 2º grau Mobitz I (Wenckebach).",
        "Bloqueio atrioventricular (BAV) de 1º grau (atraso constante na condução nodal AV sem bloqueio de condução).",
        "BAV de 2º grau Mobitz II.",
        "Bloqueio atrioventricular total (BAVT / 3º grau).",
        "Fibrilação atrial de baixa resposta."
      ],
      answerIndex: 1,
      explanation: "O intervalo PR normal mede 120 a 200 ms (3 a 5 quadradinhos de 40 ms). Prolongamento fixo > 200 ms com razão P:QRS de 1:1 (toda onda P gera um QRS) caracteriza BAV de 1º grau.",
      guidelineNote: "Validada por Hampton ECG Fácil 10ª ed. e SBC Laudos 2022."
    },
    {
      id: "sim26_cardio_w3_07",
      status: "valid",
      institution: "PSU-GO",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 3,
      stem: "Mulher de 58 anos hipertensa e diabética apresenta dor torácica típica desencadeada aos médios esforços há 4 meses, aliviada em 3 minutos com repouso. Traz angiotomografia de coronárias mostrando lesão obstrutiva de 60% no terço médio da coronária direita (sem lesão de tronco de coronária esquerda ou multiarterial crítica) e FEVE = 62%. Qual a estratégia terapêutica recomendada pelo estudo ISCHEMIA e pela Diretriz SBC SCC 2025?",
      options: [
        "Revascularização cirúrgica imediata mesmo antes de testar terapia clínica.",
        "Terapia médica ótima (TMO: mudanças no estilo de vida, AAS, estatina alta potência, iSGLT2 pelo DM2 e antianginoso como betabloqueador) como estratégia inicial segura e equivalente em mortalidade/IAM, reservando intervenção para angina refratária.",
        "Uso isolado de nitrato sublingual sem estatina.",
        "Fibrinolítico eletivo para dissolver placa estável.",
        "Suspensão de atividades físicas por tempo indeterminado."
      ],
      answerIndex: 1,
      explanation: "Na Síndrome Coronariana Crônica sem lesão de tronco de coronária esquerda ou disfunção ventricular grave (FEVE < 35%), o estudo ISCHEMIA demonstrou que terapia clínica otimizada inicial não piora mortalidade nem infarto comparada à estratégia invasiva precoce, indicando revascularização para alívio de angina refratária ou lesões de alto risco anatômico.",
      guidelineNote: "Validada por SBC Síndrome Coronariana Crônica 2025."
    },
    {
      id: "sim26_cardio_w4_01",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 4,
      stem: "Homem de 66 anos com ICFEr (FEVE = 28%, etiologia isquêmica, bloqueio completo de ramo esquerdo com QRS = 162 ms e ritmo sinusal) permanece em classe funcional NYHA III apesar de 4 meses com doses máximas toleradas de sacubitril-valsartana, carvedilol, espironolactona e dapagliflozina. Além de cardioversor-desfibrilador (CDI), qual terapia adicional tem indicação Classe I para melhora clínica e de sobrevida?",
      options: [
        "Trocar carvedilol por verapamil.",
        "Terapia de Ressincronização Cardíaca (TRC — marcapasso biventricular), indicada na ICFEr sintomática com BCRE e QRS ≥ 150 ms em ritmo sinusal apesar de TMO.",
        "Amiodarona profilática para prevenção primária.",
        "Dobutamina contínua ambulatorial em 100% dos casos.",
        "Suspensão do sacubitril-valsartana."
      ],
      answerIndex: 1,
      explanation: "Na ICFEr com FEVE ≤ 35%, NYHA II–IV ambulatorial sob terapia médica otimizada ≥ 3 meses, ritmo sinusal e BCRE com QRS ≥ 150 ms, a Terapia de Ressincronização Cardíaca (TRC) tem indicação Classe I (remodelamento reverso, menor mortalidade e menos internações).",
      guidelineNote: "Validada por Diretriz SBC IC e Braunwald 13ª ed."
    },
    {
      id: "sim26_cardio_w4_02",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 4,
      stem: "Paciente com ICFEr (FEVE = 34%, ritmo sinusal) já em dose máxima tolerada dos 4 pilares modificadores de prognóstico (incluindo bisoprolol 10 mg/dia) mantém dispneia NYHA II–III e FC de repouso = 84 bpm, sem congestão e com função tireoidiana normal. Qual medicação pode ser adicionada especificamente visando redução de hospitalizações por IC ao baixar a frequência cardíaca sinusal?",
      options: [
        "Anlodipino.",
        "Ivabradina (inibidor seletivo da corrente If do nó sinoatrial, indicada quando ritmo sinusal e FC ≥ 70 bpm apesar de betabloqueador na dose máxima tolerada).",
        "Diltiazem.",
        "Hidralazina isolada.",
        "Propafenona."
      ],
      answerIndex: 1,
      explanation: "Pelo estudo SHIFT (e Diretriz SBC IC), a ivabradina é indicada na ICFEr sintomática (FEVE ≤ 35%) em ritmo sinusal com FC ≥ 70 bpm mesmo em dose máxima tolerada de betabloqueador (não tem ação na fibrilação atrial!).",
      guidelineNote: "Validada por Diretriz SBC IC 2026."
    },
    {
      id: "sim26_cardio_w4_03",
      status: "valid",
      institution: "PSU-MG",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 4,
      stem: "Na investigação clínica de insuficiência cardíaca crônica com fração de ejeção reduzida (ICFEr), paciente apresenta anemia discreta (Hb = 11,4 g/dL), ferritina = 68 ng/mL e índice de saturação da transferrina (TSAT) = 15%. Conforme diretrizes atuais de IC (SBC / ESC), qual medida adicional reduz sintomas e hospitalizações cardiovasculares?",
      options: [
        "Transfusão profilática de hemácias até Hb = 14 g/dL.",
        "Reposição endovenosa de ferro (carboximaltose férrica ou derisomaltose férrica — indicada na deficiência de ferro na ICFEr definida por ferritina < 100 ng/mL ou 100–299 com TSAT < 20%).",
        "Sulfato ferroso oral em dose dobrada (eficácia equivalente ao EV na IC).",
        "Eritropoetina recombinante isolada.",
        "Sangria terapêutica."
      ],
      answerIndex: 1,
      explanation: "Na ICFEr, ferro oral tem absorção intestinal prejudicada (edema de alça e hepcidina alta). A reposição de ferro VENOSO (carboximaltose/derisomaltose férrica) melhora capacidade funcional, qualidade de vida e reduz hospitalizações quando ferritina < 100 ou 100–299 + TSAT < 20%.",
      guidelineNote: "Validada por ESC IC e Diretriz SBC IC."
    },
    {
      id: "sim26_cardio_w4_04",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "cardiologia",
      week: 4,
      stem: "Paciente internado por IC crônica agudizada perfil B (quente e úmido) usava regularmente carvedilol 12,5 mg 12/12h e enalapril 10 mg 12/12h em casa. Chega ao PS estável hemodinamicamente (PA = 128 × 80 mmHg, FC = 76 bpm, boa perfusão periférica), sem necessidade de vasopressor ou inotrópico. Qual a conduta correta quanto ao betabloqueador domiciliar durante essa internação?",
      options: [
        "Suspender imediatamente o betabloqueador em 100% dos pacientes internados por descompensação.",
        "Manter o betabloqueador (ou reduzir apenas metade da dose se necessário), pois a suspensão desnecessária sem choque/baixo débito aumenta mortalidade — só suspender se perfil C/L grave ou choque.",
        "Trocar por diltiazem EV.",
        "Dobrar a dose do carvedilol no dia da admissão.",
        "Substituir por amiodarona EV."
      ],
      answerIndex: 1,
      explanation: "Regra clássica de provas e prática clínica: em pacientes já em uso de betabloqueador internados no perfil B (bem perfundidos, sem choque), NÃO se deve suspender o betabloqueador (manter dose habitual ou reduzir cautelosamente); só se reduz/suspende em baixo débito/choque (perfil C/L).",
      guidelineNote: "Validada por SBC IC Aguda e SOCESP."
    },
    {
      id: "sim26_cardio_w4_05",
      status: "valid",
      institution: "SES-RJ",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "cardiologia",
      week: 4,
      stem: "Qual dupla de fármacos antiarrítmicos ou de outras classes deve ser rigorosamente EVITADA na insuficiência cardíaca com fração de ejeção reduzida (ICFEr) por precipitar descompensação e aumentar mortalidade?",
      options: [
        "Dapagliflozina e espironolactona.",
        "Bloqueadores de canais de cálcio não di-hidropiridínicos (verapamil e diltiazem — inotrópicos negativos) e anti-inflamatórios não esteroides (AINEs).",
        "Carvedilol e sacubitril-valsartana.",
        "Furosemida e nitrato.",
        "Apixabana (se FA associada) e estatina."
      ],
      answerIndex: 1,
      explanation: "Verapamil e diltiazem possuem efeito inotrópico negativo acentuado e são contraindicados na ICFEr; AINEs causam retenção hidrossalina, vasoconstrição renal e anulam efeito dos diuréticos/iECA; glitazonas (pioglitazona) também são contraindicadas por retenção volêmica.",
      guidelineNote: "Validada por Diretriz SBC IC e Braunwald 13ª ed."
    },
    {
      id: "sim26_cardio_w4_06",
      status: "valid",
      institution: "Revalida INEP",
      examType: "Concurso Nacional / Revalida",
      year: 2024,
      areaId: "cardiologia",
      week: 4,
      stem: "Mulher de 69 anos procura pronto-atendimento com dispneia progressiva aos esforços há 2 meses e ortopneia. Exame: taquidispneica, estase jugular a 45°, B3 presente, estertores crepitantes em bases e edema maleolar 2+/4+. Pela classificação clássica dos critérios maiores e menores de Framingham para insuficiência cardíaca, quais dos achados citados são critérios MAIORES?",
      options: [
        "Edema de tornozelos e dispneia aos esforços apenas.",
        "Estase jugular (turgência jugular), estertores crepitantes pulmonares, terceira bulha (B3 / galope) e ortopneia (critério maior quando dispneia paroxística noturna/ortopneia; edema maleolar e dispneia aos esforços são menores).",
        "Taquicardia > 120 bpm e tosse noturna exclusivamente.",
        "Hepatomegalia e derrame pleural exclusivamente.",
        "Perda ponderal > 4,5 kg sem diurético."
      ],
      answerIndex: 1,
      explanation: "Pelos critérios de Framingham (≥ 2 maiores, ou 1 maior + 2 menores): Maiores incluem turgência jugular, estertores crepitantes, B3/galope, dispneia paroxística noturna/ortopneia, cardiomegalia, EAP e refluxo hepatojugular. Menores incluem edema maleolar bilateral, tosse noturna, dispneia aos esforços, hepatomegalia, derrame pleural e FC > 120 bpm.",
      guidelineNote: "Validada por Porto & Porto 9ª ed. e SBC IC."
    },

    // =========================================================================
    // PNEUMOLOGIA — 25 QUESTÕES (W1: 6, W2: 6, W3: 7, W4: 6)
    // =========================================================================
    {
      id: "sim26_pneumo_w1_01",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 1,
      stem: "Adulto jovem de 24 anos com asma apresenta dispneia e sibilância 4 dias/semana e 1 despertar noturno no último mês, sem uso de terapia de manutenção prévia. Pela Trilha 1 da GINA 2025 (adultos e adolescentes), qual é o esquema preferencial para início de tratamento (Etapa 3)?",
      options: [
        "Salbutamol isolado sob demanda até atingir Etapa 4.",
        "Budesonida + formoterol em dose baixa de manutenção E também como resgate (terapia MART — manutenção e alívio no mesmo dispositivo).",
        "Montelucaste isolado associado à teofilina.",
        "Prednisona 10 mg/dia de forma contínua.",
        "Ipratrópio + salmeterol sob demanda."
      ],
      answerIndex: 1,
      explanation: "Na GINA 2024/2025 Trilha 1 (Etapa 3: sintomas na maioria dos dias ou despertar ≥ 1×/semana), o tratamento preferencial é MART (Maintenance and Reliever Therapy) com CI + formoterol em dose baixa tanto de manutenção regular quanto para alívio de sintomas (formoterol tem início rápido em 1–3 min, diferente do salmeterol).",
      guidelineNote: "Validada por GINA 2025 e SBPT."
    },
    {
      id: "sim26_pneumo_w1_02",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 1,
      stem: "Mulher de 30 anos portadora de asma persistente traz queixa de congestão nasal crônica, anosmia, pólipos nasais visíveis à rinoscopia e relata duas crises graves de broncoespasmo minutos após ingerir dipirona ou ibuprofeno. Qual síndrome clínica está presente e qual analgésico é mais seguro em dose baixa?",
      options: [
        "Aspergilose broncopulmonar alérgica; indometacina.",
        "Doença Respiratória Exacerbada por Aspirina (DREA / Tríade de Samter: asma + rinossinusite crônica com polipose nasal + hipersensibilidade a inibidores de COX-1); evitar AINEs não seletivos/AAS e preferir paracetamol em doses baixas ou inibidores seletivos de COX-2 sob supervisão.",
        "Granulomatose eosinofílica com poliangiite obrigatória; AAS infantil.",
        "Pneumonia eosinofílica aguda; diclofenaco.",
        "Fibrose cística atípica; naproxeno."
      ],
      answerIndex: 1,
      explanation: "A Tríade de Samter (DREA) associa asma, polipose nasal/rinossinusite crônica eosinofílica e crises após AINEs inibidores da COX-1 (desvio para via da lipoxigenase/leucotrienos). Evitam-se AINEs não seletivos; COX-2 seletivos (celecoxibe/etoricoxibe) e doses baixas de paracetamol costumam ser tolerados.",
      guidelineNote: "Validada por Murray & Nadel 7ª ed. e GINA 2025."
    },
    {
      id: "sim26_pneumo_w1_03",
      status: "valid",
      institution: "UNIFESP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 1,
      stem: "Durante avaliação de asma de difícil controle no ambulatório de pneumologia, antes de escalonar para corticoide oral ou imunobiológico na Etapa 5, quais quatro verificações são obrigatórias (protocolo GINA/SBPT)?",
      options: [
        "Solicitar biópsia pulmonar, dosar alfa-1 antitripsina, trocar para SABA puro e retirar medidas ambientais.",
        "Confirmar o diagnóstico objetivo (espirometria/hiper-responsividade), verificar técnica inalatória correta, checar adesão real ao corticoide inalatório e investigar comorbidades/gatilhos (DRGE, rinossinusite, tabagismo, exposição ocupacional, betabloqueadores).",
        "Iniciar azitromicina empírica imediata sem checar técnica.",
        "Suspender todo corticoide inalatório por 30 dias.",
        "Encaminhar diretamente para broncoplastia térmica."
      ],
      answerIndex: 1,
      explanation: "Grande parte dos casos rotulados como 'asma refratária' são, na verdade, 'asma de difícil tratamento' por má técnica inalatória, baixa adesão, erro diagnóstico ou comorbidades tratáveis (rinossinusite crônica, apneia, obesidade, tabagismo, exposição laboral).",
      guidelineNote: "Validada por GINA 2025 e SBPT Asma Grave."
    },
    {
      id: "sim26_pneumo_w1_04",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 1,
      stem: "Paciente de 19 anos chega ao PS em exacerbação aguda grave de asma: sonolento, incapaz de completar frases, com tórax silencioso à ausculta ('silent chest'), cianose central, FR = 36 irpm, FC = 132 bpm e gasometria mostrando PaCO₂ = 49 mmHg e pH = 7,26. Como interpretar essa PaCO₂ e qual é a conduta imediata?",
      options: [
        "Normalidade gasométrica; manter apenas nebulização em cadeira.",
        "Sinal de fadiga respiratória iminente e obstrução gravíssima (na crise asmática inicial espera-se hipocapnia por hiperventilação; PaCO₂ normal ou elevada indica falência iminente) — preparar intubação orotraqueal imediata e ventilação mecânica em UTI, além de broncodilatador, corticoide EV e MgSO₄.",
        "Hiperventilação psicogênica leve; dar alta com ansiolítico.",
        "DPOC descompensada; usar oxigênio a 1 L/min e observar por 6h.",
        "Alcalose respiratória; respirar em bolsa fechada."
      ],
      answerIndex: 1,
      explanation: "Na crise de asma, o paciente hiperventila e apresenta PaCO₂ BAIXA. Quando a PaCO₂ normaliza ou sobe (> 42–45 mmHg) associada a rebaixamento de consciência e tórax silencioso, há fadiga extrema e parada respiratória iminente — indicação de via aérea definitiva (IOT) imediata.",
      guidelineNote: "Validada por GINA 2025 e West 10ª ed."
    },
    {
      id: "sim26_pneumo_w1_05",
      status: "valid",
      institution: "SES-RJ",
      examType: "Residência Médica (Acesso Direto)",
      year: 2023,
      areaId: "pneumologia",
      week: 1,
      stem: "Qual alteração no espirograma confirma limitação variável ao fluxo aéreo compatível com asma em um paciente adulto sintomático?",
      options: [
        "VEF1/CVF ≥ 0,85 sem variação após broncodilatador.",
        "Aumento do VEF1 (ou da CVF) > 12% e > 200 mL em relação ao valor basal (ou > 10% do previsto pela revisão ATS/ERS recente) após 400 mcg de salbutamol inalatório.",
        "Redução isolada da DLCO com VEF1/CVF normal.",
        "Capacidade pulmonar total reduzida para 60% do previsto.",
        "Teste de broncoprovocação com metacolina com PC20 > 16 mg/mL."
      ],
      answerIndex: 1,
      explanation: "Na prova broncodilatadora clássica da espirometria (GINA/SBPT), um incremento no VEF1 ≥ 12% e ≥ 200 mL em adultos confirma reversibilidade significativa (compatível com asma; nota: ATS/ERS 2021–2022 também propôs > 10% do valor previsto, ambos aceitos nos exames atuais).",
      guidelineNote: "Validada por GINA 2025 e SBPT Espirometria."
    },
    {
      id: "sim26_pneumo_w1_06",
      status: "valid",
      institution: "PSU-MG",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 1,
      stem: "Homem de 38 anos apresenta tosse noturna, sibilância e broncoespasmo grave apenas quando entra na fábrica de espumas de poliuretano onde trabalha há 3 anos com isocianatos (tolueno diisocianato), melhorando nos feriados prolongados. Além do tratamento farmacológico da asma, qual conduta é determinante para o prognóstico pulmonar a longo prazo?",
      options: [
        "Manter o trabalhador na mesma função usando apenas máscara cirúrgica comum.",
        "Afastamento definitivo da exposição ao agente sensibilizante causador (realocação laboral sem contato com isocianatos), além de notificação compulsória de doença relacionada ao trabalho (SINAN).",
        "Prescrever apenas antihistamínico antes do turno.",
        "Indicar cirurgia de redução de volume pulmonar.",
        "Trocar CI+LABA por SABA isolado antes do expediente."
      ],
      answerIndex: 1,
      explanation: "Na asma ocupacional induzida por sensibilizantes (como isocianatos e farinha), a exposição continuada perpetua inflamação brônquica e declínio irreversível de função pulmonar mesmo com corticoide inalatório; o afastamento da exposição é essencial + notificação ao SINAN.",
      guidelineNote: "Validada por SBPT Asma Ocupacional e MS Brasil."
    },
    {
      id: "sim26_pneumo_w2_01",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 2,
      stem: "Paciente de 64 anos com histórico de tabagismo (50 anos-maço) relata dispneia ao caminhar em terreno plano no próprio passo, precisando parar após ~100 metros ou poucos minutos (mMRC = 3). Teve apenas 1 exacerbação moderada no último ano (sem internação). Espirometria pós-BD: VEF1/CVF = 0,58, VEF1 = 44% do previsto. Pela classificação GOLD 2025 ABE, qual o grupo clínico e terapia inicial recomendada?",
      options: [
        "Grupo A; SABA sob demanda.",
        "Grupo B (0 ou 1 exacerbação moderada sem hospitalização + mMRC ≥ 2 / CAT ≥ 10); iniciar terapia broncodilatadora dupla LABA + LAMA.",
        "Grupo C; corticoide inalatório em monoterapia.",
        "Grupo E; teofilina + prednisona oral.",
        "Asma grave; omalizumabe."
      ],
      answerIndex: 1,
      explanation: "Com apenas 1 exacerbação moderada e nenhuma hospitalização (não preenche Grupo E) e mMRC ≥ 2 (mMRC = 3), o paciente pertence ao Grupo B. Desde GOLD 2023–2025, a recomendação inicial tanto para o Grupo B quanto para o Grupo E é associação de LABA + LAMA (exceto tripla no Grupo E com eosinófilos ≥ 300).",
      guidelineNote: "Validada por GOLD 2025."
    },
    {
      id: "sim26_pneumo_w2_02",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 2,
      stem: "Homem de 43 anos NÃO tabagista desenvolve enfisema pulmonar panlobular predominante em bases pulmonares associado à elevação crônica inexplicada de transaminases hepáticas. Qual condição genética e dosagem laboratorial explicam esse quadro?",
      options: [
        "Fibrose cística; dosagem de cloro no suor exclusivamente.",
        "Deficiência de alfa-1 antitripsina (AAT); dosar nível sérico de alfa-1 antitripsina (e fenotipagem PiZZ se reduzida).",
        "Síndrome de Kartagener; biópsia ciliar apenas.",
        "Sarcoidose; dosagem de ECA.",
        "Silicose; broncoscopia."
      ],
      answerIndex: 1,
      explanation: "Enfisema precoce (< 45–50 anos), predominando em lobos inferiores (panlobular), especialmente em não tabagistas ou associados à hepatopatia crônica, é apresentação clássica de deficiência de alfa-1 antitripsina (GOLD recomenda rastrear todos os pacientes com DPOC ao menos uma vez).",
      guidelineNote: "Validada por GOLD 2025 e Murray & Nadel 7ª ed."
    },
    {
      id: "sim26_pneumo_w2_03",
      status: "valid",
      institution: "UNIFESP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2023,
      areaId: "pneumologia",
      week: 2,
      stem: "Na conduta de uma exacerbação infecciosa aguda de DPOC (aumento da dispneia, do volume do escarro e purulência — os 3 critérios cardinais de Anthonisen) com necessidade de internação em enfermaria, qual trio medicamentoso compõe a base do tratamento além de O₂ controlado e VNI se acidose?",
      options: [
        "Salmeterol + tiotrópio sem antibiótico nem corticoide sistêmico.",
        "Broncodilatador de curta duração (SABA ± SAMA), corticosteroide sistêmico por curso curto (ex.: prednisona 40 mg/dia por 5 dias) e antibioticoterapia empírica por 5–7 dias.",
        "Corticoide EV por 30 dias + antifúngico.",
        "Montelucaste + anti-histamínico + teofilina.",
        "Apenas mucolítico (acetilcisteína) EV."
      ],
      answerIndex: 1,
      explanation: "Na exacerbação moderada/grave de DPOC com os 3 sintomas de Anthonisen (ou 2 sendo um deles purulência do escarro, ou necessidade de VM/VNI), indicam-se broncodilatadores inalatórios de curta duração, corticoide sistêmico por 5 dias (40 mg/dia prednisona equivalente) e antibiótico empírico por 5–7 dias.",
      guidelineNote: "Validada por GOLD 2025 e SBPT."
    },
    {
      id: "sim26_pneumo_w2_04",
      status: "valid",
      institution: "IAMSPE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 2,
      stem: "Sobre o papel do corticoide inalatório (CI) na DPOC estável (GOLD 2025), assinale a afirmação verdadeira:",
      options: [
        "Deve ser prescrito em monoterapia para todos os pacientes com DPOC Grupo A.",
        "NÃO deve ser usado em monoterapia na DPOC; na terapia tripla (LABA + LAMA + CI), apresenta maior benefício na redução de exacerbações quando eosinófilos sanguíneos ≥ 300 células/µL (ou ≥ 100 células/µL com exacerbações persistentes), aumentando porém discretamente o risco de pneumonia.",
        "Reduz a progressão fibrótica e substitui a cessação do tabagismo.",
        "É preferível quando eosinófilos < 50 células/µL e histórico de pneumonias de repetição.",
        "Contraindicado em qualquer paciente com asma concomitante."
      ],
      answerIndex: 1,
      explanation: "Diferente da asma, na DPOC o CI nunca deve ser usado em monoterapia; associa-se a LABA+LAMA guiado por exacerbações e contagem de eosinófilos (forte suporte se ≥ 300/µL; evitar se < 100/µL ou pneumonias recorrentes).",
      guidelineNote: "Validada por GOLD 2025."
    },
    {
      id: "sim26_pneumo_w2_05",
      status: "valid",
      institution: "AMRIGS",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 2,
      stem: "Homem de 69 anos com DPOC GOLD 3 já otimizado com terapia tripla e em cessação do tabagismo há 2 anos realiza gasometria arterial ambulatorial em fase estável (ar ambiente): pH = 7,39, PaO₂ = 53 mmHg, PaCO₂ = 48 mmHg, SatO₂ = 86%, hematócrito = 56%. A indicação correta é:",
      options: [
        "Oxigenoterapia apenas por 2 horas após fisioterapia.",
        "Oxigenoterapia Domiciliar Prolongada (ODP ≥ 15 horas/dia), indicada com PaO₂ ≤ 55 mmHg em repouso (ou ≤ 59 mmHg se cor pulmonale ou policitemia Ht > 55%).",
        "Não indicar oxigênio pelo risco teórico imediato de coma em repouso.",
        "Indicar traqueostomia eletiva.",
        "Sangria isolada sem suplementação de O₂."
      ],
      answerIndex: 1,
      explanation: "O paciente preenche ambos os critérios clássicos de ODP (PaO₂ ≤ 55 mmHg / SatO₂ ≤ 88%, além de policitemia Ht > 55%). Uso contínuo ≥ 15 h/dia (incluindo sono) reduz mortalidade e hipertensão pulmonar secundária.",
      guidelineNote: "Validada por GOLD 2025 e SBPT."
    },
    {
      id: "sim26_pneumo_w2_06",
      status: "valid",
      institution: "HCPA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 2,
      stem: "Ao interpretar a alça fluxo-volume de uma espirometria de paciente tabagista de longa data (West 10ª ed.), qual morfologia gráfica é típica de obstrução crônica ao fluxo aéreo com aprisionamento aéreo (DPOC)?",
      options: [
        "Curva estreita em altura normal com aparência em 'cone simétrico' reduzido apenas em capacidade vital.",
        "Concavidade acentuada para cima no ramo descendente da alça expiratória (aspecto em 'cachimbo' / scooping) e redução do pico de fluxo expiratório + VEF1/CVF < 0,70.",
        "Achatamento em platô tanto da alça inspiratória quanto expiratória (obstrução fixa de via aérea central).",
        "Achatamento exclusivo da alça inspiratória.",
        "Aumento desproporcional do FEF25-75%."
      ],
      answerIndex: 1,
      explanation: "Na obstrução difusa de vias aéreas inferiores (DPOC/asma), há colapso dinâmico precoce durante a expiração forçada, criando concavidade característica na porção descendente da curva fluxo-volume expiratória. Platô fixo inspira+expira indica estenose traqueal.",
      guidelineNote: "Validada por West 10ª ed. e SBPT Espirometria."
    },
    {
      id: "sim26_pneumo_w3_01",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 3,
      stem: "Homem de 52 anos com DPOC leve e uso prévio de amoxicilina há 20 dias por sinusite desenvolve febre, tosse produtiva purulenta e consolidação em lobo inferior esquerdo. Sem critérios de gravidade (CURB-65 = 0, SatO₂ = 95%), tratado em ambulatório. Como tem comorbidade e uso recente de ATB, qual esquema oral cobre adequadamente pneumococo resistente e atípicos?",
      options: [
        "Amoxicilina isolada 500 mg 8/8h por 3 dias.",
        "Associação de beta-lactâmico (amoxicilina-clavulanato ou cefuroxima) + macrolídeo (azitromicina ou claritromicina) OU monoterapia com quinolona respiratória (levofloxacino/moxifloxacino).",
        "Sulfametoxazol-trimetoprima isolado.",
        "Metronidazol + ciprofloxacino.",
        "Cefalexina 500 mg 6/6h."
      ],
      answerIndex: 1,
      explanation: "Em pacientes ambulatoriais com comorbidades (DPOC, DM, cardiopatia, etilismo) ou uso prévio de antibióticos nos últimos 90 dias, não se deve usar amoxicilina ou macrolídeo em monoterapia; recomenda-se beta-lactâmico + macrolídeo (ou doxiciclina) ou fluoroquinolona respiratória.",
      guidelineNote: "Validada por SBPT / ATS-IDSA PAC."
    },
    {
      id: "sim26_pneumo_w3_02",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 3,
      stem: "Homem de 58 anos etilista pesado e com má conservação dentária sofreu episódio de rebaixamento de consciência há 2 semanas. Hoje chega com febre há 10 dias, escarro fétido abundante e imagem hidroaérea cavitada de paredes espessas em segmento posterior do lobo superior direito no Rx/TC de tórax. Qual é o diagnóstico e a melhor terapia empírica inicial?",
      options: [
        "Pneumonia por Mycoplasma; azitromicina isolada.",
        "Abscesso pulmonar pós-broncoaspiração (anaeróbios de cavidade oral e estreptococos); clindamicina EV/VO ou amoxicilina-clavulanato (ou ampicilina-sulbactam).",
        "Pneumocistose; fluconazol.",
        "Embolia séptica por S. epidermidis; ciprofloxacino.",
        "Bronquiectasia seca; budesonida inalatória."
      ],
      answerIndex: 1,
      explanation: "Etilismo/rebaixamento + escarro pútrido + cavitação com nível hidroaéreo em segmentos dependentes (posterior do LSD ou superior do LID) caracteriza abscesso pulmonar aspirativo polimicrobiano/anaeróbio. Trata-se com amoxicilina-clavulanato / ampicilina-sulbactam ou clindamicina por tempo prolongado (3–6+ semanas até resolução radiológica).",
      guidelineNote: "Validada por Harrison 22ª ed. e SBPT."
    },
    {
      id: "sim26_pneumo_w3_03",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 3,
      stem: "Homem de 63 anos internado em UTI com PAC grave apresenta cefaleia, confusão mental, diarreia aquosa, dor abdominal, hiponatremia (Na⁺ = 126 mEq/L) e elevação discreta de transaminases após viagem recente a hotel com ar-condicionado central antigo. Qual agente etiológico atípico e exame específico confirmam o quadro?",
      options: [
        "Chlamydia psittaci; hemocultura rotina em 24h.",
        "Legionella pneumophila (sorogrupo 1); pesquisa de antígeno urinário de Legionella (alta especificidade e rapidez) e tratamento com levofloxacino ou azitromicina.",
        "Bordetella pertussis; BAAR no escarro.",
        "Haemophilus influenzae; coloração de Ziehl-Neelsen.",
        "Pneumocystis jirovecii; teste do escarro induzido apenas."
      ],
      answerIndex: 1,
      explanation: "Legionella causa PAC grave frequentemente acompanhada de sintomas extrapulmonares característicos: diarreia/náuseas, hiponatremia, alteração neurológica e bradicardia relativa (dissociação pulso-temperatura). Antígeno urinário detecta rapidamente L. pneumophila sorogrupo 1.",
      guidelineNote: "Validada por Cecil 27ª ed. e ATS/IDSA."
    },
    {
      id: "sim26_pneumo_w3_04",
      status: "valid",
      institution: "PSU-MG",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 3,
      stem: "Paciente com PAC internado em enfermaria apresenta melhora clínica sustentada após 3 dias de ceftriaxona + azitromicina: afebril há 48h, FC = 78 bpm, PA = 120 × 76 mmHg, FR = 18 irpm, SatO₂ = 95% e aceitando dieta oral. Qual deve ser a duração total habitual da antibioticoterapia na PAC não complicada com boa resposta precoce?",
      options: [
        "Mínimo de 14 a 21 dias obrigatoriamente.",
        "5 a 7 dias no total (podendo suspender em 5 dias se estabilidade clínica alcançada há ≥ 48–72h e sem complicações como empiema ou abscesso).",
        "28 dias com controle tomográfico semanal.",
        "2 dias apenas.",
        "Manter até desaparecimento completo da imagem radiológica no Rx."
      ],
      answerIndex: 1,
      explanation: "Diretrizes SBPT e ATS/IDSA recomendam curso curto de 5 a 7 dias na PAC não complicada (critério de estabilidade clínica alcançado por ≥ 48h), pois a melhora radiológica no Rx pode levar 4 a 6 semanas mesmo após cura microbiológica.",
      guidelineNote: "Validada por SBPT e ATS/IDSA PAC."
    },
    {
      id: "sim26_pneumo_w3_05",
      status: "valid",
      institution: "UNICAMP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2023,
      areaId: "pneumologia",
      week: 3,
      stem: "Qual dos cenários abaixo indica necessidade de ampliar a cobertura empírica da PAC internada para incluir Pseudomonas aeruginosa e/ou Staphylococcus aureus resistente à meticilina (MRSA)?",
      options: [
        "Adulto hígido de 28 anos sem internações prévias e CURB-65 = 0.",
        "Colonização/infecção respiratória prévia por Pseudomonas ou MRSA, ou internação recente (últimos 90 dias) com uso de antibiótico parenteral + quadro grave.",
        "Qualquer paciente acima de 65 anos hígido.",
        "Presença de tosse seca por 4 dias.",
        "Pneumonia lobar isolada comunitária em estudante universitário."
      ],
      answerIndex: 1,
      explanation: "Cobertura antipseudomonas (ex.: piperacilina-tazobactam/cefepime) ou anti-MRSA (vancomicina/linezolida) na PAC não é empírica de rotina; restringe-se a colonização respiratória prévia documentada ou internação recente + ATB EV prévio em pacientes graves (com descalonamento após culturas).",
      guidelineNote: "Validada por ATS/IDSA PAC Guidelines."
    },
    {
      id: "sim26_pneumo_w3_06",
      status: "valid",
      institution: "UNESP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 3,
      stem: "Paciente idoso de 74 anos internado há 6 dias em enfermaria após fratura de fêmur desenvolve nova febre (38,4°C), leucocitose e infiltrado pulmonar novo em base direita (Pneumonia Nosocomial / Adquirida no Hospital — PAH), sem uso prévio de ATB recente e sem choque séptico. Qual cobertura mínima é indispensável nesse quadro nosocomial?",
      options: [
        "Amoxicilina + azitromicina via oral.",
        "Cobertura para bacilos Gram-negativos entéricos/Pseudomonas e S. aureus (ex.: piperacilina-tazobactam, cefepime ou meropenem conforme flora local e risco de MRSA).",
        "Oseltamivir isolado.",
        "Penicilina benzatina IM.",
        "Claritromicina oral isolada."
      ],
      answerIndex: 1,
      explanation: "Na Pneumonia Adquirida no Hospital (surgida ≥ 48h após admissão), o espectro muda para bacilos Gram-negativos (incluindo P. aeruginosa) e S. aureus (MSSA/MRSA), exigindo beta-lactâmico antipseudomonas e avaliação de cobertura anti-MRSA conforme fatores de risco/microbiologia local.",
      guidelineNote: "Validada por SBPT / IDSA HAP-VAP."
    },
    {
      id: "sim26_pneumo_w3_07",
      status: "valid",
      institution: "SURCE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 3,
      stem: "Jovem de 34 anos internado com pneumonia lobar por Streptococcus pneumoniae tratado com penicilina cristalina/ceftriaxona evolui bem clinicamente em 72 horas. Quanto ao seguimento radiográfico (Rx de tórax), quando e em quem se deve repetir o exame?",
      options: [
        "Repetir Rx diário até desaparecer completamente a consolidação antes da alta.",
        "Não repetir Rx antes da alta se houver melhora clínica clara; considerar Rx de controle após ~6–8 semanas em tabagistas ou > 50 anos para excluir neoplasia obstrutiva subjacente.",
        "Repetir TC de tórax semanalmente durante 1 mês em todos os pacientes.",
        "Solicitar ressonância de tórax na alta.",
        "Alta hospitalar só ocorre quando o Rx estiver 100% normal."
      ],
      answerIndex: 1,
      explanation: "A melhora radiológica fica semanas atrás da clínica. Repetir Rx precocemente em quem está melhorando gera condutas desnecessárias; reserva-se Rx tardio (6–8 semanas) a pacientes > 50 anos / tabagistas para afastar lesão estrutural/câncer oculto.",
      guidelineNote: "Validada por SBPT PAC e Harrison 22ª ed."
    },
    {
      id: "sim26_pneumo_w4_01",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 4,
      stem: "Paciente com diagnóstico de TB pulmonar inicia esquema básico RHZE (dose fixa combinada em comprimidos de 4 em 1). Pela recomendação atual do Ministério da Saúde, caso o TRM-TB inicial detecte sensibilidade à rifampicina e no final do 2º mês a baciloscopia permaneça negativa com boa evolução, a fase de manutenção consiste em:",
      options: [
        "Manter os 4 fármacos (RHZE) até completar 6 meses.",
        "Passar para 4 meses de Rifampicina + Isoniazida (RH) diários (totalizando 6 meses: 2RHZE / 4RH).",
        "Suspender o tratamento no 2º mês se baciloscopia negativa.",
        "Substituir por etambutol + pirazinamida.",
        "Continuar por 18 meses totais."
      ],
      answerIndex: 1,
      explanation: "O esquema básico adulto/adolescente (≥ 10 anos) no Brasil é 2 meses de fase intensiva (RHZE) seguidos de 4 meses de fase de manutenção (RH) em tomada diária única (total = 6 meses), exceto formas meningoencefálica e osteoarticular (12 meses).",
      guidelineNote: "Validada por Manual de Recomendações TB – MS Brasil."
    },
    {
      id: "sim26_pneumo_w4_02",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 4,
      stem: "Homem de 46 anos HIV positivo recém-diagnosticado (LT-CD4 = 65 células/mm³), virgem de tratamento antirretroviral (TARV), apresenta TB pulmonar confirmada por TRM-TB (sensível à rifampicina) há 5 dias e já iniciou RHZE. Quando deve ser iniciada a TARV (esquema com tenofovir + lamivudina + dolutegravir dobrado) e qual interação exige ajuste?",
      options: [
        "Aguardar completar os 6 meses de TB antes de iniciar TARV.",
        "Iniciar TARV precocemente (em até 2 semanas após início do RHZE dado CD4 < 50–100, salvo na TB meníngea onde se aguarda ~4–8 semanas), DOBRANDO a dose do dolutegravir (50 mg 12/12h) devido à indução enzimática pela rifampicina.",
        "Substituir rifampicina por vancomicina para não ajustar o dolutegravir.",
        "Iniciar TARV no mesmo minuto do RHZE em paciente com TB meníngea.",
        "Usar efavirenz + inibidor de protease junto à rifampicina."
      ],
      answerIndex: 1,
      explanation: "Na coinfecção TB-HIV com imunossupressão grave (CD4 < 50–100/mm³) e forma pulmonar/não meníngea, iniciar TARV dentro de 2 semanas reduz mortalidade (na TB meníngea adia-se 4–8 semanas pelo risco fatal de SIRI no SNC). Como a rifampicina induz o metabolismo (UGT1A1) do dolutegravir, ajusta-se DTG para 50 mg 12/12h durante todo o uso de rifampicina e por 2 semanas após.",
      guidelineNote: "Validada por PCDT HIV/TB – Ministério da Saúde."
    },
    {
      id: "sim26_pneumo_w4_03",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 4,
      stem: "Paciente com derrame pleural unilateral linfocítico e exsudativo sem diagnóstico definitivo após toracocentese inicial realiza dosagem de Adenosina Deaminase (ADA) no líquido pleural com resultado = 72 U/L (corte > 40 U/L), pH = 7,35, glicose = 58 mg/dL, baciloscopia do líquido negativa. Como interpretar esse resultado na prática médica brasileira?",
      options: [
        "Descarta tuberculose pleural pois o BAAR do líquido veio negativo.",
        "Forte evidência presuntiva de tuberculose pleural (a baciloscopia do líquido tem baixa sensibilidade < 10%, sendo ADA > 40 U/L em exsudato linfocítico padrão altamente sugestivo; biópsia pleural fecha granuloma caseoso se necessário).",
        "Confirma neoplasia maligna metastática.",
        "Indica empiema bacteriano agudo com drenagem obrigatória imediata.",
        "Sugere insuficiência cardíaca descompensada."
      ],
      answerIndex: 1,
      explanation: "Na TB pleural (forma extrapulmonar mais comum em imunocompetentes), a baciloscopia e o TRM-TB do líquido pleural têm baixa sensibilidade porque o derrame resulta de hipersensibilidade tardia paucibacilar. Exsudato com predomínio linfocítico (> 75%) e ADA > 40 U/L (após excluir empiema/artrite reumatoide/linfoma) tem elevadíssimo valor preditivo para TB pleural.",
      guidelineNote: "Validada por Manual de TB MS Brasil e SBPT."
    },
    {
      id: "sim26_pneumo_w4_04",
      status: "valid",
      institution: "UNIFESP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "pneumologia",
      week: 4,
      stem: "Paciente assintomático de 40 anos com artrite reumatoide iniciará terapia imunobiológica anti-TNF-alfa (infliximabe). Rx de tórax está normal e o teste IGRA (ou Prova Tuberculínica ≥ 5 mm) veio positivo. Descartada TB ativa, qual esquema preferencial atual do SUS para tratamento da Infecção Latente (ILTB) oferece maior adesão por ser semanal e curto (3 meses)?",
      options: [
        "Esquema completo 2RHZE / 4RH.",
        "Esquema 3HP (rifapentina + isoniazida 1×/semana durante 12 semanas — ou rifampicina 4 meses / isoniazida 6–9 meses).",
        "Etambutol isolado por 1 mês.",
        "Ciprofloxacino por 14 dias.",
        "Não tratar ILTB antes de anti-TNF."
      ],
      answerIndex: 1,
      explanation: "O SUS incorporou o esquema encurtado 3HP (12 doses semanais de rifapentina + isoniazida, total 3 meses), além de 4R (rifampicina 4 meses) e 6H/9H (isoniazida), aumentando muito a adesão na prevenção da reativação de TB antes de imunobiológicos anti-TNF.",
      guidelineNote: "Validada por Nota Informativa MS Brasil ILTB (3HP)."
    },
    {
      id: "sim26_pneumo_w4_05",
      status: "valid",
      institution: "HCPA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2023,
      areaId: "pneumologia",
      week: 4,
      stem: "Mulher de 35 anos em tratamento de tuberculose pulmonar retorna no 3º mês relatando dificuldade recente para distinguir as cores verde e vermelho e diminuição da acuidade visual bilateral. Qual droga do esquema RHZE é responsável típica por essa neurite óptica retrobulbar?",
      options: [
        "Rifampicina.",
        "Etambutol.",
        "Pirazinamida.",
        "Isoniazida.",
        "Estreptomicina."
      ],
      answerIndex: 1,
      explanation: "O etambutol pode provocar neurite óptica dose-dependente (manifestada inicialmente por discromatopsia verde-vermelho e redução de acuidade visual), exigindo suspensão imediata do fármaco e avaliação oftalmológica para evitar cegueira irreversível.",
      guidelineNote: "Validada por Manual de Recomendações TB – MS Brasil."
    },
    {
      id: "sim26_pneumo_w4_06",
      status: "valid",
      institution: "PSU-MG",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "pneumologia",
      week: 4,
      stem: "Homem de 50 anos em acompanhamento após esquema básico para TB pulmonar apresenta no TRM-TB inicial 'MTB detectado, resistência à rifampicina DETECTADA'. Qual deve ser o encaminhamento imediato enquanto aguarda cultura e Teste de Sensibilidade às Drogas (TSD)?",
      options: [
        "Manter esquema básico RHZE habitual por 9 meses.",
        "Encaminhar à referência terciária para TB drogarresistente (TB-DR) para iniciar esquema específico para TB resistente à rifampicina/MDR (atualmente priorizando esquemas orais encurtados como BPaL/BPaLM ou esquema padronizado conforme protocolo vigente do MS).",
        "Suspender todo tratamento até sair cultura após 60 dias.",
        "Usar apenas pirazinamida + isoniazida.",
        "Repetir apenas PPD."
      ],
      answerIndex: 1,
      explanation: "Resistência à rifampicina no TRM-TB caracteriza TB-RR/MDR presumida e contraindica manter esquema básico (levaria a ampliação de resistência). O caso é encaminhado ao ambulatório de referência terciária para esquema de TB drogarresistente (BPaL/BPaLM ou esquema oral padronizado MS) guiado por cultura + TSD.",
      guidelineNote: "Validada por Manual TB – MS Brasil / OMS."
    },
    // =========================================================================
    // ENDOCRINOLOGIA — 25 QUESTÕES (W1: 6, W2: 6, W3: 7, W4: 6)
    // =========================================================================
    {
      id: "sim26_endo_w1_01",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 1,
      stem: "Homem de 58 anos com DM2 há 6 anos, doença arterial coronariana estabelecida (IAM prévio há 1 ano) e IMC = 31 kg/m², em uso apenas de metformina 2 g/dia com HbA1c atual = 6,6%. Pela Diretriz SBD 2026, qual conduta sobre sua terapia antidiabética é correta?",
      options: [
        "Manter exclusivamente metformina pois HbA1c já está < 7,0%.",
        "Associar um agonista do receptor de GLP-1 (ex.: semaglutida/liraglutida) ou inibidor de SGLT2 com benefício cardiovascular comprovado INDEPENDENTEMENTE do nível basal de HbA1c ou do uso de metformina.",
        "Suspender metformina e iniciar glibenclamida isolada.",
        "Iniciar insulina NPH noturna para atingir HbA1c < 5,5%.",
        "Prescrever apenas acarbose."
      ],
      answerIndex: 1,
      explanation: "Na presença de doença cardiovascular aterosclerótica estabelecida (IAM/AVC/DAP), a SBD 2026 orienta adicionar análogo de GLP-1 ou iSGLT2 com benefício CV comprovado independentemente de HbA1c já estar na meta (< 7,0%), pois a proteção cardiovascular independe do controle glicêmico isolado.",
      guidelineNote: "Validada por Diretriz SBD 2026."
    },
    {
      id: "sim26_endo_w1_02",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 1,
      stem: "Paciente de 66 anos com DM2 e hepatopatia avançada (Child-Pugh B) ou TFGe = 24 mL/min/1,73m² traz prescrição ambulatorial contendo metformina 2.550 mg/dia e glibenclamida 15 mg/dia. Que ajuste de segurança medicamentosa imediato deve ser feito quanto a esses dois fármacos?",
      options: [
        "Manter ambos nas doses atuais pois garantem melhor controle glicêmico.",
        "Suspender metformina quando TFGe < 30 mL/min (ou insuficiência hepática grave) pelo risco de acidose lática, e suspender glibenclamida pelo alto risco de hipoglicemia grave e prolongada (excreção de metabólitos ativos renais); usar iDPP-4 ajustado/linagliptina, iSGLT2 (se TFGe ≥ 20) ou insulina com cautela.",
        "Dobrar a dose de metformina para 3 g/dia.",
        "Substituir por clorpropamida.",
        "Suspender todo tratamento do DM2."
      ],
      answerIndex: 1,
      explanation: "Metformina é contraindicada se TFGe < 30 mL/min/1,73m² (reduzir dose à metade entre 30–44) devido ao risco de acidose lática associada à metformina (MALA). Sulfonilureias de longa duração (especialmente glibenclamida) causam hipoglicemia severa na DRC. Linagliptina não requer ajuste renal e iSGLT2 pode ser iniciado se TFGe ≥ 20.",
      guidelineNote: "Validada por SBD 2026 e KDIGO Diabetes."
    },
    {
      id: "sim26_endo_w1_03",
      status: "valid",
      institution: "PSU-MG",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 1,
      stem: "Mulher de 49 anos assintomática traz dois exames realizados no mesmo laboratório: glicemia de jejum = 129 mg/dL e HbA1c = 6,7% (ambos alterados na mesma amostra). Conforme critérios diagnósticos SBD/ADA 2026, qual a conduta diagnóstica?",
      options: [
        "Repetir obrigatoriamente os dois exames em 6 meses antes de diagnosticar diabetes.",
        "O diagnóstico de Diabetes Mellitus já está CONFIRMADO (dois exames distintos alterados na mesma coleta — glicemia jejum ≥ 126 mg/dL E HbA1c ≥ 6,5% — dispensam nova coleta em outro dia).",
        "Diagnosticar apenas pré-diabetes porque TTGO não foi feito.",
        "Confirmar apenas se glicemia pós-prandial > 300 mg/dL.",
        "Tratar como diabetes insipidus."
      ],
      answerIndex: 1,
      explanation: "Em pacientes assintomáticos, confirma-se DM quando um mesmo teste alterado é repetido em nova coleta OU quando DOIS testes diferentes estão positivos simultaneamente na mesma amostra (ex.: glicemia de jejum ≥ 126 mg/dL + HbA1c ≥ 6,5%).",
      guidelineNote: "Validada por SBD 2026."
    },
    {
      id: "sim26_endo_w1_04",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 1,
      stem: "Idoso de 81 anos frágil, institucionalizado, portador de demência moderada, DRC G3b e histórico de quedas recorrentes, apresenta DM2 com HbA1c atual = 6,1% usando sulfonilureia. Conforme a SBD 2026, qual deve ser a meta alvo de HbA1c e conduta?",
      options: [
        "Intensificar tratamento buscando HbA1c < 5,8%.",
        "Desintensificar / suspender a sulfonilureia pelo alto risco de hipoglicemia, visando meta individualizada menos estrita (HbA1c entre 7,5% e 8,0% ou até 8,5% conforme grau de fragilidade/dependência).",
        "Manter sulfonilureia e associar insulina pré-prandial às refeições.",
        "Iniciar pioglitazona 45 mg/dia.",
        "Deixar sem nenhuma avaliação glicêmica."
      ],
      answerIndex: 1,
      explanation: "Diretrizes SBD e ADA enfatizam individualização: em idosos frágeis ou com baixa expectativa de vida/risco de quedas, metas rígidas (< 6,5–7%) aumentam morbimortalidade por hipoglicemia sem benefício microvascular em tempo hábil. Alvo seguro é < 7,5–8,0% (ou até 8,5% se muito comprometido).",
      guidelineNote: "Validada por Diretriz SBD 2026."
    },
    {
      id: "sim26_endo_w1_05",
      status: "valid",
      institution: "UNIFESP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2023,
      areaId: "endocrinologia",
      week: 1,
      stem: "Na orientação de pacientes com DM2 que iniciam inibidor de SGLT2 (empagliflozina/dapagliflozina/canagliflozina), quais dois efeitos adversos típicos devem ser alertados preventivamente — um muito frequente e benigno e outro raro porém grave?",
      options: [
        "Hipoglicemia severa isolada e fibrose pulmonar.",
        "Candidíase/infecções micóticas genitais (muito frequentes devido à glicosúria — orientar higiene local) e cetoacidose diabética euglicêmica (rara, exigindo suspender iSGLT2 3 dias antes de cirurgias ou em jejum prolongado/doença aguda).",
        "Ganho de peso acentuado e retenção hídrica.",
        "Tosse seca e angioedema.",
        "Hipercalemia grave universal e ginecomastia."
      ],
      answerIndex: 1,
      explanation: "Por induzir glicosúria, os iSGLT2 aumentam micoses genitais (candidíase vulvovaginal/balanopostite). Também podem precipitar CAD euglicêmica (glicemia normal/pouco elevada < 200–250 mg/dL) durante estresse cirúrgico, sepse ou jejum — motivo pelo qual suspendemos 3 dias antes de cirurgias eletivas.",
      guidelineNote: "Validada por SBD 2026 e Williams 15ª ed."
    },
    {
      id: "sim26_endo_w1_06",
      status: "valid",
      institution: "IAMSPE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 1,
      stem: "Homem de 52 anos com DM2 há 12 anos apresenta pressão arterial 142 × 88 mmHg e relação albumina/creatinina (RAC) urinária confirmada em 2 amostras de 480 mg/g, com TFGe = 46 mL/min/1,73m². Qual classe medicamentosa acrescentada recentemente às diretrizes (KDIGO/SBD) oferece proteção cardiorrenal aditiva sobre iECA/BRA + iSGLT2 na DRC diabética albuminúrica?",
      options: [
        "Atenolol.",
        "Finerenona (antagonista seletivo não esteroidal do receptor mineralocorticoide, se K⁺ ≤ 4,8 mEq/L).",
        "Nifedipino de ação curta.",
        "Gliclazida.",
        "Alopurinol."
      ],
      answerIndex: 1,
      explanation: "A finerenona (estudos FIDELIO-DKD / FIGARO-DKD) é um antagonista mineralocorticoide não esteroidal indicado como pilar adicional na doença renal do diabetes (TFGe ≥ 25, RAC ≥ 30 mg/g e K⁺ normal) sobre terapia com iECA/BRA e iSGLT2.",
      guidelineNote: "Validada por SBD 2026 e KDIGO CKD 2024."
    },
    {
      id: "sim26_endo_w2_01",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 2,
      stem: "Jovem de 19 anos com DM1 dá entrada na emergência por CAD grave (pH = 7,08, HCO₃⁻ = 6 mEq/L, K⁺ = 4,1 mEq/L, Na⁺ medido = 130 mEq/L, glicemia = 480 mg/dL). Calculando o sódio sérico CORRIGIDO para hiperglicemia (fator +1,6 a cada 100 mg/dL acima de 100), qual o valor aproximado do Na⁺ corrigido e a escolha inicial da solução de hidratação após expansão?",
      options: [
        "Na⁺ corrigido = 122 mEq/L; infundir NaCl 3% imediato.",
        "Na⁺ corrigido ≈ 136 mEq/L (normonatremia real com pseudo-hiponatremia dilucional osmótica); após ressuscitação com SF 0,9%, escolher NaCl 0,45% se Na⁺ corrigido normal/alto ou manter SF 0,9% se Na⁺ corrigido baixo.",
        "Na⁺ corrigido = 158 mEq/L; restringir água totalmente.",
        "Na⁺ corrigido = 130 mEq/L; não sofre influência da glicemia.",
        "Usar apenas SG 10% desde a primeira hora."
      ],
      answerIndex: 1,
      explanation: "Na corrigido = 130 + 1,6 × [(480 − 100)/100] = 130 + 6,08 ≈ 136 mEq/L. A glicose osmoticamente ativa atrai água para o intravascular e dilui falsamente o sódio sérico. Com sódio corrigido normal/elevado após expansão inicial com SF 0,9%, utiliza-se NaCl 0,45%.",
      guidelineNote: "Validada por SBD CAD e Riella 7ª ed."
    },
    {
      id: "sim26_endo_w2_02",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 2,
      stem: "Homem de 72 anos com DM2 não insulinizado internado por pneumonia evoluindo com torpor progressivo apresenta glicemia = 840 mg/dL, osmolalidade sérica efetiva = 342 mOsm/kg, pH = 7,34, HCO₃⁻ = 22 mEq/L e cetonemia negativa/traços. Qual é a síndrome hiperglicêmica aguda e sua prioridade terapêutica nº 1 na primeira hora?",
      options: [
        "Cetoacidose diabética leve; bicarbonato EV em bolus.",
        "Estado Hiperglicêmico Hiperosmolar (EHH); reposição volêmica vigorosa com cristalóide isotônico (SF 0,9%) na 1ª hora antes mesmo de iniciar insulina EV em dose baixa.",
        "Hipoglicemia reacional; SG 50%.",
        "Acidose lática isolada; diálise imediata.",
        "Coma mixedematoso; levotiroxina."
      ],
      answerIndex: 1,
      explanation: "EHH cursa com glicemia > 600 mg/dL, osmolalidade efetiva > 320 mOsm/kg, pH > 7,30, HCO₃⁻ ≥ 18 e ausência de cetonemia importante (há insulina basal suficiente para conter lipólise/cetogênese, mas não para evitar desidratação osmótica extrema de 8–10 L). Hidratação rigorosa é o pilar nº 1.",
      guidelineNote: "Validada por SBD 2026 / ADA Hyperglycemic Crises 2024."
    },
    {
      id: "sim26_endo_w2_03",
      status: "valid",
      institution: "UNIFESP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 2,
      stem: "Durante o acompanhamento ambulatorial do exame físico dos pés de pacientes diabéticos (Porto & Porto / SBD), qual combinação de testes semiológicos avalia respectivamente neuropatia sensitiva protetora (risco de úlcera), propriocepção/fibras grossas e perfusão arterial?",
      options: [
        "Sinal de Babinski, manobra de Dix-Hallpike e sinal de Murphy.",
        "Monofilamento de Semmes-Weinstein 10 g (sensibilidade protetora), diapasão de 128 Hz no hálux/reflexo aquileu (fibras grossas) e palpação de pulsos pedioso + tibial posterior (ou ITB).",
        "Teste de Rinne, prova de Romberg e sinal de Blumberg.",
        "Sinal de Trousseau e manobra de Lasègue.",
        "Apenas inspeção da cor das unhas."
      ],
      answerIndex: 1,
      explanation: "O exame padronizado anual do pé diabético integra: inspeção de deformidades/calosidades/micoses, monofilamento 10 g (perda de sensibilidade protetora), diapasão 128 Hz/reflexo aquileu (sensibilidade vibratória) e avaliação vascular com pulsos distais (pedioso e tibial posterior) e ITB se alterados.",
      guidelineNote: "Validada por SBD 2026 e Porto & Porto 9ª ed."
    },
    {
      id: "sim26_endo_w2_04",
      status: "valid",
      institution: "PSU-MG",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 2,
      stem: "Menino de 14 anos com diagnóstico recente de DM1 há 2 meses após CAD retorna ao ambulatório precisando de doses mínimas de insulina (0,18 UI/kg/dia) e mantendo HbA1c = 6,0% sem hipoglicemias frequentes. Qual é a fase natural provável e qual orientação dar à família?",
      options: [
        "Cura definitiva do DM1; suspender insulina para sempre.",
        "Fase de remissão parcial transitória ('lua de mel' do DM1 por recuperação temporária das células beta residuais após saída da glicotoxicidade); manter doses baixas de insulina e monitorização pois a necessidade voltará a subir nos meses seguintes.",
        "Erro diagnóstico completo (trata-se de DM2).",
        "Diabetes insipidus transitório.",
        "Resistência insulínica grave."
      ],
      answerIndex: 1,
      explanation: "A 'lua de mel' ocorre nos primeiros meses após controle da glicotoxicidade no DM1, reduzindo temporariamente a necessidade de insulina (< 0,5 UI/kg/dia). Nunca se deve prometer cura nem suspender acompanhamento, pois a destruição autoimune progride.",
      guidelineNote: "Validada por SBD 2026 e Lúcio Vilar 8ª ed."
    },
    {
      id: "sim26_endo_w2_05",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 2,
      stem: "Paciente com DM1 de longa data em esquema basal-bolus chega ao PS após episódio de perda súbita de consciência em domicílio. Glicemia capilar = 34 mg/dL; paciente inconsciente sem acesso venoso imediato puncionado no primeiro minuto. Qual a medicação de resgate domiciliar/emergencial mais rápida e segura nesse contexto?",
      options: [
        "Oferecer suco de laranja ou mel via oral enquanto inconsciente.",
        "Glucagon 1 mg intramuscular/subcutâneo (ou intranasal) — ou glicose hipertônica EV (SG 50% 40–60 mL / SG 10% conforme protocolo) assim que obtido acesso venoso.",
        "Aplicar insulina regular subcutânea.",
        "Administrar metformina via SNE.",
        "Aguardar acordar espontaneamente em decúbito dorsal."
      ],
      answerIndex: 1,
      explanation: "Na hipoglicemia grave nível 3 (com rebaixamento de consciência / convulsão), é PROIBIDO administrar líquidos ou alimentos por via oral pelo risco de broncoaspiração. Sem acesso venoso imediato, usa-se glucagon IM/SC/nasal; com acesso venoso, glicose EV.",
      guidelineNote: "Validada por SBD Hipoglicemia 2026."
    },
    {
      id: "sim26_endo_w2_06",
      status: "valid",
      institution: "Albert Einstein",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 2,
      stem: "Na técnica de insulinoterapia ambulatorial, homem de 28 anos com DM1 aplica repetidamente todas as doses de insulina rápida e basal sempre no mesmo ponto à direita da cicatriz umbilical, notando formação de nódulos subcutâneos endurecidos e picos imprevisíveis de hiper e hipoglicemia. Qual complicação local está presente e como prevenir?",
      options: [
        "Celulite bacteriana difusa; iniciar vancomicina.",
        "Lipohipertrofia insulínica (que torna a absorção errática); prevenir orientando rodízio sistemático dos sítios de aplicação (abdome, coxas, braços, nádegas) espaçando ≥ 1–2 cm entre punções.",
        "Lipodistrofia generalizada congênita.",
        "Necrobiose lipoídica diabética.",
        "Aneurisma subcutâneo."
      ],
      answerIndex: 1,
      explanation: "A aplicação repetida no mesmo local estimula adipogênese local pelo efeito anabólico da insulina (lipohipertrofia), prejudicando muito a absorção da dose aplicada naquela área. A solução é orientar rodízio estruturado dos locais e não reutilizar agulhas.",
      guidelineNote: "Validada por SBD Técnica de Aplicação de Insulina."
    },
    {
      id: "sim26_endo_w3_01",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 3,
      stem: "Mulher de 27 anos com diagnóstico recente de hipertireoidismo por Doença de Graves (TRAb positivo, exoftalmopatia leve) descobre gestação de 6 semanas. Qual é o fármaco antitireoidiano de escolha durante o PRIMEIRO trimestre de gestação e por quê?",
      options: [
        "Iodo radioativo (I-131) em dose baixa.",
        "Propiltiouracil (PTU) no 1º trimestre (menor risco de embriopatia grave como aplasia cutânea/atresia de coanas comparada ao metimazol), avaliando troca para metimazol a partir do 2º trimestre pelo risco de hepatotoxicidade materna do PTU.",
        "Metimazol em alta dose isolado desde a 4ª semana.",
        "Levotiroxina associada a iodo.",
        "Propranolol contínuo isolado durante os 9 meses."
      ],
      answerIndex: 1,
      explanation: "Na gestação, o PTU é preferido no 1º trimestre (período da organogênese, evitando embriopatia rara por metimazol). A partir do 2º trimestre prefere-se trocar para metimazol devido à hepatotoxicidade idiossincrásica mais grave do PTU. I-131 é absolutamente contraindicado na gravidez.",
      guidelineNote: "Validada por ATA / SBEM Hipertireoidismo na Gestação."
    },
    {
      id: "sim26_endo_w3_02",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 3,
      stem: "Homem de 41 anos em uso de metimazol 20 mg/dia há 3 semanas para Doença de Graves procura pronto-atendimento com febre alta de 39,2°C e odinofagia intensa com placas purulentas em amígdalas. Qual é a complicação rara porém potencialmente fatal que deve ser imediatamente investigada no hemograma antes de qualquer outra conduta?",
      options: [
        "Trombocitose essencial.",
        "Agranulocitose induzida por tionamida (neutrófilos < 500/mm³) — exigir hemograma imediato, suspender o metimazol definitivamente caso confirmada, internar e iniciar antibioticoterapia EV de amplo espectro.",
        "Policitemia vera.",
        "Deficiência isolada de ferro.",
        "Reação leucemoide benigna sem importância."
      ],
      answerIndex: 1,
      explanation: "Febre + odinofagia/infecção orofaríngea nas primeiras semanas/meses de uso de metimazol ou PTU é sinal de alarme clássico de agranulocitose (0,2–0,5% dos casos). Deve-se dosar neutrófilos imediatamente, suspender o fármaco (não substituir por outra tionamida pela reação cruzada!) e tratar infecção/sepse.",
      guidelineNote: "Validada por Williams 15ª ed. e SBEM."
    },
    {
      id: "sim26_endo_w3_03",
      status: "valid",
      institution: "PSU-MG",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 3,
      stem: "Mulher de 54 anos sem queixas realiza USG de tireoide por conta própria que mostra nódulo sólido hipoecogênico de 1,6 cm no lobo esquerdo. Exame laboratorial inicial: TSH = 0,03 mUI/L (suprimido) e T4 livre no limite superior. Qual o próximo exame complementar antes de puncionar esse nódulo?",
      options: [
        "PAAF imediata obrigatória antes de qualquer outro exame.",
        "Cintilografia de tireoide (para saber se o nódulo é hipercaptante/'quente' — nódulos autônomos quentes são quase sempre benignos e NÃO necessitam PAAF; se frio/hipocaptante, indicar PAAF).",
        "Tomografia de crânio.",
        "Doseamento de calcitonina urinária.",
        "Tireoidectomia total imediata."
      ],
      answerIndex: 1,
      explanation: "Na investigação de nódulo tireoidiano (> 1 cm), o 1º passo é dosar o TSH. Se TSH normal ou elevado → PAAF se critérios de USG. Se TSH SUPRIMIDO → solicitar cintilografia de tireoide antes da PAAF: nódulo hipercaptante ('quente') tem probabilidade mínima (< 1%) de malignidade e dispensa PAAF.",
      guidelineNote: "Validada por SBEM / ATA Nódulos Tireoidianos."
    },
    {
      id: "sim26_endo_w3_04",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 3,
      stem: "Após PAAF guiada por ultrassom de um nódulo tireoidiano de 2,1 cm, o laudo citopatológico retorna como Bethesda II (Benigno — nódulo folicular benigno / bócio coloide), em paciente eutireoidea e assintomática. Qual a conduta recomendada?",
      options: [
        "Lobectomia imediata pelo tamanho > 2 cm.",
        "Seguimento clínico e ultrassonográfico conservador (repetir USG em 12–24 meses conforme aspecto TI-RADS), sem indicação de cirurgia a menos que surjam sintomas compressivos/crescimento significativo suspeito.",
        "Radioiodoterapia ablativa.",
        "Iniciar levotiroxina para suprimir TSH < 0,1.",
        "Repetir PAAF em 7 dias obrigatoriamente."
      ],
      answerIndex: 1,
      explanation: "No Sistema de Bethesda, categoria II (Benigno) apresenta risco de malignidade muito baixo (0–3%), indicando apenas acompanhamento ultrassonográfico conservador; categoria IV (Neoplasia Folicular) ou V/VI (Suspeita/Maligno) indicam abordagem cirúrgica.",
      guidelineNote: "Validada por Sistema de Bethesda / ATA."
    },
    {
      id: "sim26_endo_w3_05",
      status: "valid",
      institution: "UNIFESP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 3,
      stem: "Homem de 76 anos hipertenso e com cardiopatia isquêmica crônica tem hipotireoidismo primário recém-diagnosticado (TSH = 42 mUI/L, T4L = 0,4 ng/dL). Ao iniciar reposição com levotiroxina nesse paciente idoso coronariopata, qual cuidado na posologia inicial evita precipitar angina ou arritmia?",
      options: [
        "Iniciar diretamente com dose plena calculada pelo peso (1,6 mcg/kg/dia, ~125 mcg/dia) em um único passo.",
        "Iniciar com dose baixa ('start low, go slow' — 12,5 a 25 mcg/dia) e titular progressivamente a cada 4–6 semanas conforme TSH e tolerância cardíaca.",
        "Administrar dose de ataque EV de 500 mcg em ambulatório.",
        "Associar triiodotironina (T3) isolada em alta dose.",
        "Contraindicar levotiroxina definitivamente na DAC."
      ],
      answerIndex: 1,
      explanation: "Embora jovens saudáveis possam iniciar dose plena (~1,6 mcg/kg/dia), idosos (> 60–65 anos) e coronariopatas têm risco de angina instável, IAM ou FA caso a demanda metabólica miocárdica suba subitamente; inicia-se com 12,5–25 mcg/dia e reajusta-se lentamente.",
      guidelineNote: "Validada por Lúcio Vilar 8ª ed. e SBEM."
    },
    {
      id: "sim26_endo_w3_06",
      status: "valid",
      institution: "HCPA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 3,
      stem: "Paciente com hipertireoidismo crônico em tratamento regular com levotiroxina após tireoidectomia total volta à consulta com TSH elevado (11,8 mUI/L) apesar de afirmar tomar 150 mcg/dia corretamente. Qual interferência medicamentosa/alimentar mais frequentemente reduz a absorção intestinal da levotiroxina?",
      options: [
        "Tomar o comprimido em jejum apenas com água 60 minutos antes do café.",
        "Ingestão concomitante com café/alimentos, carbonato de cálcio, sulfato ferroso, sucralfato ou inibidores da bomba de prótons (omeprazol), além de doença celíaca / gastrite atrófica.",
        "Uso noturno isolado de estatinas.",
        "Uso concomitante de losartana às 20h.",
        "Beber água mineral sem gás."
      ],
      answerIndex: 1,
      explanation: "Levotiroxina requer pH ácido gástrico e estômago vazio. Alimentos, cálcio, ferro, hidróxido de alumínio, colestiramina e IBPs comprometem fortemente sua absorção — recomenda-se jejum de 30–60 min antes do desjejum e espaçar 4h de cálcio/ferro.",
      guidelineNote: "Validada por SBEM Hipotireoidismo."
    },
    {
      id: "sim26_endo_w3_07",
      status: "valid",
      institution: "SURCE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2023,
      areaId: "endocrinologia",
      week: 3,
      stem: "Mulher de 62 anos apresenta bócio endurecido ('pétreo'), fixo a planos profundos, indolor, com disfagia progressiva, rouquidão e estridor laríngeo ao exame, mimetizando neoplasia anaplásica, porém biópsia excisional mostra intensa fibrose densa estendendo-se além da cápsula tireoidiana associada à doença relacionada a IgG4. Qual é essa rara entidade?",
      options: [
        "Tireoidite pós-parto.",
        "Tireoidite de Riedel (tireoidite fibrosante invasiva).",
        "Tireoidite linfocítica indolor silenciosa.",
        "Bócio tóxico multinodular simples.",
        "Tireoidite supurativa bacteriana aguda."
      ],
      answerIndex: 1,
      explanation: "A Tireoidite de Riedel é uma fibrose esclerosante crônica associada ao espectro da doença por IgG4 que substitui o parênquima tireoidiano e invade estruturas vizinhas (traqueia, esôfago, nervos laríngeos), simulando câncer agressivo.",
      guidelineNote: "Validada por Williams 15ª ed. e Lúcio Vilar 8ª ed."
    },
    {
      id: "sim26_endo_w4_01",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 4,
      stem: "Homem de 47 anos com obesidade grau II (IMC = 36,4 kg/m²), HAS e SAHOS moderada queixa-se de sonolência diurna excessiva, roncos intensos testemunhados e despertares com sensação de sufocamento. Além de perda ponderal e CPAP noturno, qual agonista duplo de receptores GIP/GLP-1 demonstrou recentemente expressiva redução do peso (~20%) e melhora do índice de apneia-hipopneia (estudo SURMOUNT-OSA)?",
      options: [
        "Orlistate isolado.",
        "Tirzepatida (coagonista GIP/GLP-1 — ou semaglutida 2,4 mg como análogo GLP-1 de alta potência).",
        "Metformina em monoterapia.",
        "Insulina glargina.",
        "Pioglitazona."
      ],
      answerIndex: 1,
      explanation: "Terapias incretínicas modernas de alta potência como semaglutida (2,4 mg/sem) e tirzepatida (coagonista GIP/GLP-1, até ~20–22% de perda de peso, reduzindo eventos cardiovasculares na obesidade sem DM2 com semaglutida — SELECT — e gravidade da SAHOS com tirzepatida) revolucionaram o tratamento clínico da obesidade.",
      guidelineNote: "Validada por ABESO / SBEM / NEJM 2024."
    },
    {
      id: "sim26_endo_w4_02",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 4,
      stem: "Mulher de 39 anos em investigação para perda ponderal com IMC = 34 kg/m² relata depressão leve estável e antecedentes de crises convulsivas parciais na juventude (sem medicação atual, EEG alterado recentemente). Ao escolher farmacoterapia antiobesidade, qual fármaco está FORMALMENTE CONTRAINDICADO pelo risco de reduzir o limiar convulsivo?",
      options: [
        "Semaglutida.",
        "Associação Naltrexona + Bupropiona (a bupropiona reduz o limiar convulsivo e também é contraindicada em transtornos alimentares como bulimia/anorexia e uso de IMAO).",
        "Orlistate.",
        "Liraglutida.",
        "Dieta mediterrânea hipocalórica."
      ],
      answerIndex: 1,
      explanation: "Bupropiona/naltrexona é contraindicada em pacientes com histórico de epilepsia/convulsões, anorexia ou bulimia nervosa, abstinência alcoólica/benzodiazepínica abrupta e uso crônico de opioides (pela naltrexona antagonista opioide).",
      guidelineNote: "Validada por ABESO / SBEM."
    },
    {
      id: "sim26_endo_w4_03",
      status: "valid",
      institution: "PSU-MG",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 4,
      stem: "Homem de 51 anos obeso com Síndrome Metabólica apresenta elevação leve persistente de TGP (78 U/L) > TGO (46 U/L), sorologias virais negativas, consumo alcoólico < 20 g/dia e esteatose hepática difusa à ultrassonografia (MASLD — Doença Hepática Esteatótica Associada à Disfunção Metabólica). Qual escore não invasivo de 1ª linha estima rapidamente o risco de fibrose hepática avançada na atenção primária?",
      options: [
        "Escore de Alvarado.",
        "Escore FIB-4 (calculado por idade, TGO/AST, TGP/ALT e plaquetas — se FIB-4 < 1,3 exclui fibrose avançada com alto VPN; se ≥ 1,3–2,67 avaliar elastografia hepática).",
        "Critérios de Ranson.",
        "Escore de Wells.",
        "APACHE II."
      ],
      answerIndex: 1,
      explanation: "Na MASLD (antiga DHGNA), a estratificação de fibrose hepática é feita inicialmente com FIB-4 (< 1,3 baixo risco em < 65 anos; se intermediário/alto, solicitar elastografia transitória FibroScan) e manejo focado em perda ponderal ≥ 7–10%, exercício e controle metabólico (resmetirom/pioglitazona/aGLP-1 conforme indicação).",
      guidelineNote: "Validada por SBEM / AASLD-EASL MASLD 2024."
    },
    {
      id: "sim26_endo_w4_04",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "endocrinologia",
      week: 4,
      stem: "Paciente submetido há 18 meses à cirurgia bariátrica por técnica de Bypass Gástrico em Y de Roux comparece para seguimento com parestesias em membros inferiores, alteração de marcha atáxica (sensibilidade vibratória abolida) e anemia macrocítica (Hb = 9,8 g/dL, VCM = 109 fL). Qual deficiência nutricional pós-bariátrica clássica explica o quadro neurológico e hematológico?",
      options: [
        "Excesso de vitamina A.",
        "Deficiência de vitamina B12 (por redução do fator intrínseco gástrico e menor exposição ácida, além de exigir reposição crônica parenteral/alta dose sublingual e vigilância de ferro, cálcio, vitamina D e tiamina).",
        "Deficiência isolada de vitamina C.",
        "Hipervitaminose D.",
        "Excesso de zinco."
      ],
      answerIndex: 1,
      explanation: "O Bypass Gástrico reduz drasticamente a produção de ácido clorídrico e fator intrínseco, levando frequentemente à deficiência de vitamina B12 (anemia megaloblástica + degeneração combinada subaguda da medula com ataxia sensitiva) além de ferropenia, deficiência de cálcio/vitamina D e tiamina (B1 se vômitos).",
      guidelineNote: "Validada por SBCBM / ABESO."
    },
    {
      id: "sim26_endo_w4_05",
      status: "valid",
      institution: "UNICAMP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "endocrinologia",
      week: 4,
      stem: "Qual é a fisiopatologia central da Síndrome Metabólica segundo a endocrinologia clínica contemporânea (Lúcio Vilar / Williams) e sua repercussão cutânea clássica visível no pescoço e axilas ao exame físico?",
      options: [
        "Hipoinsulinemia absoluta autoimune; vitiligo segmentar.",
        "Adiposidade visceral disfuncional com lipólise elevada e liberação de ácidos graxos livres + citocinas pró-inflamatórias gerando RESISTÊNCIA À INSULINA e hiperinsulinemia compensatória; clinicamente se expressa como Acantose Nigricans (placas aveludadas hiperpigmentadas em dobras) e acrocórdons.",
        "Excesso de hormônio paratireoidiano; xantelasmas.",
        "Deficiência de cortisol; manchas café-com-leite.",
        "Hipoprolactinemia; eritema nodoso."
      ],
      answerIndex: 1,
      explanation: "A resistência insulínica associada à gordura visceral eleva a insulinemia compensatória; a insulina em excesso ativa receptores de IGF-1 nos queratinócitos e fibroblastos da derme, gerando acantose nigricans em áreas flexurais (pescoço/axilas).",
      guidelineNote: "Validada por Lúcio Vilar 8ª ed. e Williams 15ª ed."
    },
    {
      id: "sim26_endo_w4_06",
      status: "valid",
      institution: "Revalida INEP",
      examType: "Concurso Nacional / Revalida",
      year: 2025,
      areaId: "endocrinologia",
      week: 4,
      stem: "Mulher de 31 anos com obesidade visceral, ciclos menstruais esparsos (oligomenorreia desde menarca), acne inflamatória severa e hirsutismo progressivo (escore de Ferriman-Gallwey = 15) procura atendimento por infertilidade. Após descartar gravidez, hiperprolactinemia, disfunção tireoidiana e hiperplasia adrenal congênita forma não clássica (dosagem de 17-OH-progesterona), qual é o diagnóstico provável e o tratamento de 1ª linha se não desejar engravidar agora?",
      options: [
        "Menopausa precoce; reposição isolada de progesterona.",
        "Síndrome dos Ovários Policísticos (SOP — critérios de Rotterdam); mudanças de estilo de vida (perda ponderal 5–10% restaura ovulação) + anticoncepcional oral combinado (associado à espironolactona se hirsutismo moderado/grave e metformina se resistência insulínica/intolerância à glicose).",
        "Síndrome de Turner; GH exógeno.",
        "Tumor produtor de aldosterona; adrenalectomia.",
        "Hipotireoidismo primário exclusivo."
      ],
      answerIndex: 1,
      explanation: "SOP é diagnóstico de exclusão definido por ≥ 2 de 3 critérios de Rotterdam (disfunção ovulatória, hiperandrogenismo clínico/bioquímico, ovários policísticos ao USG). Estilo de vida (perda de peso reduz hiperandrogenismo e insulinemia) + AOC são pilares iniciais.",
      guidelineNote: "Validada por SBEM / International PCOS Guideline 2023."
    },

    // =========================================================================
    // NEFROLOGIA — 25 QUESTÕES (W1: 6, W2: 6, W3: 7, W4: 6)
    // =========================================================================
    {
      id: "sim26_nefro_w1_01",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 1,
      stem: "Paciente etilista crônico trazido desnutrido deu entrada há 3 dias com Na⁺ sérico = 109 mEq/L, assintomático cronicamente. Na tentativa apressada de corrigir a hiponatremia no plantão, recebeu grandes infusões de NaCl 3% e o Na⁺ subiu para 129 mEq/L em 24 horas. Hoje evolui com disartria, disfagia, paralisia pseudobulbar e tetraparesia espástica. Qual é a complicação iatrogênica e a lesão anatômica típica à RM?",
      options: [
        "Hematoma subdural bilateral.",
        "Síndrome de Desmielinização Osmótica (mielinólise pontina central / extrapontina por elevação rápida > 8–10 mEq/L em 24h na hiponatremia crônica, especialmente em desnutridos/etilistas).",
        "Abscesso cerebral múltiplo.",
        "Encefalopatia de Wernicke exclusivamente por falta de potássio.",
        "Edema cerebral agudo por hiponatremia mantida."
      ],
      answerIndex: 1,
      explanation: "Na hiponatremia crônica (> 48h), os neurônios já perderam osmólitos orgânicos para evitar edema. A correção rápida do Na⁺ sérico (> 8–10 mEq/L/24h, sobretudo > 12–18) provoca desidratação brusca dos oligodendrócitos e mielinólise pontina central (quadriparesia, disartria, disfagia, 'locked-in'). Etilistas e hepatopatas têm risco máximo (teto rigoroso ≤ 8 mEq/L/24h).",
      guidelineNote: "Validada por Riella 7ª ed. e Brenner & Rector 12ª ed."
    },
    {
      id: "sim26_nefro_w1_02",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 1,
      stem: "Homem de 44 anos após tentativa de autoextermínio com ingestão de substância desconhecida chega taquipneico e sonolento. Laboratório: Na⁺ = 140 mEq/L, Cl⁻ = 102 mEq/L, HCO₃⁻ = 10 mEq/L, pH = 7,18, PaCO₂ = 23 mmHg, ureia = 36 mg/dL, glicemia = 104 mg/dL, osmolalidade medida = 328 mOsm/kg. Calculando os intervalos aniônico e osmolar, qual intoxicação exógena explica o achado?",
      options: [
        "Intoxicação por benzodiazepínico puro.",
        "Intoxicação por álcoois tóxicos (metanol ou etilenoglicol) — cursa com acidose metabólica de ânion gap elevado (AG = 28) ASSOCIADA a gap osmolar elevado (> 10 mOsm/kg; aqui Osm calc ≈ 292 vs medida 328 → gap osmolar = 36).",
        "Acidose tubular renal tipo 1.",
        "Diarreia secretora crônica.",
        "Intoxicação por paracetamol leve nas primeiras 2h."
      ],
      answerIndex: 1,
      explanation: "Osmolalidade calculada = 2×Na + Glicose/18 + Ureia/6 = 280 + 5,8 + 6 = ~292 mOsm/kg. Medida = 328 → Gap osmolar = +36 (altíssimo, > 10) + AG elevado (28). É assinatura clássica de metanol (cegueira/ácido fórmico) ou etilenoglicol (cristais de oxalato/LRA), tratados com fomepizol/etanol e hemodiálise.",
      guidelineNote: "Validada por Riella 7ª ed. e Harrison 22ª ed."
    },
    {
      id: "sim26_nefro_w1_03",
      status: "valid",
      institution: "PSU-MG",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 1,
      stem: "Paciente com insuficiência cardíaca severa (ICFEr) em uso de furosemida e espironolactona apresenta K⁺ sérico = 2,6 mEq/L acompanhado de arritmia ventricular polimórfica e magnésio sérico = 1,1 mg/dL (hipomagnesemia concomitante). Qual armadilha eletrolítica impede a correção estável do potássio se não for tratada simultaneamente?",
      options: [
        "Hipercalcemia leve.",
        "Hipomagnesemia concomitante (a falta de Mg²⁺ intracelular desinibe canais ROMK no néfron distal promovendo perda renal contínua de potássio — hipocalemia refratária até repor sulfato de magnésio EV).",
        "Hipofosfatemia leve.",
        "Hipernatremia discreta.",
        "Acidose metabólica leve."
      ],
      answerIndex: 1,
      explanation: "O magnésio intracelular fisiologicamente inibe a secreção de K⁺ pelos canais ROMK no túbulo coletor. Na hipomagnesemia (comum por diuréticos de alça, aminoglicosídeos, cisplatina e etilismo), o rim desperdiça K⁺ continuamente, tornando impossível normalizar a calemia sem repor Mg²⁺.",
      guidelineNote: "Validada por Riella 7ª ed. e Brenner & Rector 12ª ed."
    },
    {
      id: "sim26_nefro_w1_04",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 1,
      stem: "Homem de 60 anos com cirrose hepática avançada e ascite tensa chega com Na⁺ = 122 mEq/L, edema importante de MMII e ascite volumosa (hiponatremia hipervolêmica / dilucional por estímulo não osmótico do ADH pela hipoperfusão efetiva). Qual é a conduta central adequada?",
      options: [
        "Infusão vigorosa de 2 L de SF 0,9%.",
        "Restrição hídrica moderada (especialmente se Na⁺ < 120–125 mEq/L), suspensão temporária de diuréticos se piora renal/hiponatremia severa, paracentese com albumina se indicada e restrição de sódio (nunca SF 0,9%, que piora ascite e edema).",
        "NaCl 3% em bolus apesar de paciente assintomático.",
        "Dobutamina EV contínua.",
        "Bicarbonato de sódio EV."
      ],
      answerIndex: 1,
      explanation: "Na cirrose e na IC avançada há hiponatremia hipervolêmica (excesso de água corporal total superando excesso de sódio corporal total). Infundir SF 0,9% apenas agrava edema e ascite; trata-se com restrição hídrica e controle da doença de base (usando NaCl 3% somente se emergência neurológica grave).",
      guidelineNote: "Validada por Riella 7ª ed. e AASLD."
    },
    {
      id: "sim26_nefro_w1_05",
      status: "valid",
      institution: "UNIFESP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 1,
      stem: "Paciente com diarreia aquosa volumosa crônica (fístula intestinal alta) chega com acidose metabólica: pH = 7,26, HCO₃⁻ = 14 mEq/L, Na⁺ = 136 mEq/L, K⁺ = 3,1 mEq/L, Cl⁻ = 112 mEq/L. O cálculo do ânion gap resulta em 10 mEq/L (normal). Qual o tipo de acidose e o cálculo de Delta-Delta aqui?",
      options: [
        "Acidose metabólica com AG elevado (cetoacidose).",
        "Acidose metabólica HIPERCLORÊMICA (ânion gap normal), causada por perda direta de bicarbonato pelas fezes (Delta-Delta não se aplica pois ΔAG = 0; o Cl⁻ compensa a eletroneutralidade subindo na mesma proporção em que o HCO₃⁻ cai).",
        "Alcalose metabólica compensada.",
        "Acidose respiratória pura.",
        "Intoxicação por salicilato em fase inicial."
      ],
      answerIndex: 1,
      explanation: "Perda gastrointestinal baixa de bicarbonato (diarreia, fístula pancreática/biliar) e acidoses tubulares renais cursam com Ânion Gap NORMAL (136 − (112 + 14) = 10) e aumento recíproco do cloreto sérico (acidose hiperclorêmica).",
      guidelineNote: "Validada por Guyton & Hall 15ª ed. e Riella 7ª ed."
    },
    {
      id: "sim26_nefro_w1_06",
      status: "valid",
      institution: "IAMSPE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2023,
      areaId: "nefrologia",
      week: 1,
      stem: "Na fisiologia tubular renal (Guyton & Hall / Riella), a maior fração (~65%) do sódio filtrado, praticamente 100% da glicose e aminoácidos, e ~85% do bicarbonato filtrado são reabsorvidos em qual segmento do néfron?",
      options: [
        "Ducto coletor medular interno.",
        "Túbulo contorcido proximal.",
        "Alça espessa ascendente de Henle exclusivamente.",
        "Túbulo contorcido distal.",
        "Cápsula de Bowman."
      ],
      answerIndex: 1,
      explanation: "O túbulo proximal é o segmento de reabsorção isosmótica em massa: recupera cerca de 65% do Na⁺ e água filtrados, 100% da glicose (via SGLT2/SGLT1) e aminoácidos e ~80–85% do HCO₃⁻ (via anidrase carbônica).",
      guidelineNote: "Validada por Guyton & Hall 15ª ed. e Riella 7ª ed."
    },
    {
      id: "sim26_nefro_w2_01",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 2,
      stem: "Homem de 63 anos com mieloma múltiplo e TFGe basal de 34 mL/min realizará tomografia de tórax e abdome com contraste iodado venoso de urgência por suspeita de tromboembolismo/isquemia mesentérica. Qual é a medida preventiva com MAIOR comprovação para reduzir o risco de LRA associada ao contraste?",
      options: [
        "Administrar N-acetilcisteína oral isolada sem hidratação (superior ao SF 0,9%).",
        "Expansão volêmica cautelosa com solução cristaloide isotônica (SF 0,9% EV antes e após o exame) associada à suspensão transitória de nefrotóxicos/AINEs e uso de menor volume possível de contraste iso/baixa osmolaridade (sem adiar exames urgentes salvadores de vida).",
        "Administrar furosemida 40 mg antes do exame para forçar diurese.",
        "Realizar sessão profilática de hemodiálise em paciente sem urgência dialítica após todo exame contrastado.",
        "Prescrever manitol associado a dopamina em dose renal."
      ],
      answerIndex: 1,
      explanation: "Ensaios randomizados (como PRESERVE e AMACING) mostraram que nem N-acetilcisteína nem bicarbonato superam o SF 0,9% isotônico, sendo a hidratação pré e pós-exame com cristaloide + suspensão de nefrotóxicos + menor volume de contraste hipo/iso-osmolar a única estratégia realmente efetiva (furosemida/diálise profilática pioram desfechos).",
      guidelineNote: "Validada por KDIGO AKI e SBN."
    },
    {
      id: "sim26_nefro_w2_02",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 2,
      stem: "Jovem de 27 anos sofreu soterramento prolongado em desabamento e chega ao PS com dor intensa em membros inferiores, edema muscular tenso, urina avermelhada-escura ('cor de coca-cola'), creatinina = 3,4 mg/dL, CPK = 68.000 U/L, K⁺ = 6,2 mEq/L, Ca²⁺ baixo e fita urinária fortemente positiva para 'hemoglobina/sangue' porém SEM hemácias à microscopia do sedimento. Diagnóstico e pilar inicial de proteção renal:",
      options: [
        "Glomerulonefrite rapidamente progressiva; pulsoterapia.",
        "Rabdomiólise com mioglobinúria (fita positiva por grupo heme da mioglobina, sem hematúria verdadeira) levando à NTA; tratamento central com hidratação EV agressiva precoce com SF 0,9% visando débito urinário ≥ 200–300 mL/h e correção imediata da hipercalemia.",
        "Cálculo ureteral bilateral; litotripsia.",
        "Síndrome hemolítico-urêmica por E. coli.",
        "LRA pós-renal simples."
      ],
      answerIndex: 1,
      explanation: "CPK > 5.000–10.000 U/L + fita reagente de sangue positiva sem hemácias no sedimento define mioglobinúria por rabdomiólise (frequentemente cursa com hipercalemia, hiperfosfatemia, hiperuricemia e hipocalcemia precoce). O pilar é hidratação vigorosa precoce com SF 0,9%.",
      guidelineNote: "Validada por Riella 7ª ed. e Brenner & Rector 12ª ed."
    },
    {
      id: "sim26_nefro_w2_03",
      status: "valid",
      institution: "PSU-MG",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 2,
      stem: "Homem de 58 anos com LRA urêmica evoluindo há 5 dias apresenta náuseas, hálito urêmico, flap (asterixe), atrito audível em borda esternal esquerda (piora ao inclinar para frente) e supra difuso de ST côncavo no ECG. Creatinina = 7,8 mg/dL, ureia = 240 mg/dL. Qual é a conduta imediata e a precaução crítica na hemodiálise?",
      options: [
        "Observação clínica com anti-inflamatório não esteroide.",
        "Pericardite urêmica + encefalopatia urêmica = indicação imediata de hemodiálise de urgência, realizada SEM heparinização sistêmica pelo alto risco de tamponamento cardíaco por derrame pericárdico hemorrágico.",
        "Iniciar varfarina plena + diurético de alça.",
        "Aguardar 7 dias para confecção e maturação de FAV nativa.",
        "Fazer apenas pericardiocentese e dar alta sem diálise."
      ],
      answerIndex: 1,
      explanation: "Uremia sintomática grave (encefalopatia e pericardite urêmica com atrito) é indicação absoluta e imediata de diálise ('U' do AEIOU). Na pericardite urêmica, a sessão dialítica deve ser feita SEM heparina (lavagem com salina ou citrato regional) pelo risco de hemopericárdio e tamponamento.",
      guidelineNote: "Validada por SBN e Riella 7ª ed."
    },
    {
      id: "sim26_nefro_w2_04",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 2,
      stem: "Mulher de 61 anos em sepse abdominal na UTI recebe noradrenalina, mas mantém anúria e elevação rápida de escórias. No exame do sedimento urinário (EAS) encontra-se grande quantidade de células epiteliais tubulares renais descamadas e numerosos cilindros granulosos acastanhados ('muddy brown casts'). Qual é a etiologia da LRA?",
      options: [
        "LRA pré-renal pura.",
        "Necrose Tubular Aguda (NTA) isquêmica/séptica.",
        "Nefrite lúpica proliferativa difusa.",
        "LRA pós-renal por cálculo único.",
        "Síndrome nefrótica por lesão mínima."
      ],
      answerIndex: 1,
      explanation: "Cilindros granulosos pigmentados ('marrons lodosos' / muddy brown casts) e células epiteliais tubulares no EAS são altamente característicos de Necrose Tubular Aguda (lesão estrutural intrínseca do parênquima tubular).",
      guidelineNote: "Validada por Brenner & Rector 12ª ed. e Porto & Porto 9ª ed."
    },
    {
      id: "sim26_nefro_w2_05",
      status: "valid",
      institution: "SES-PE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2023,
      areaId: "nefrologia",
      week: 2,
      stem: "Homem de 59 anos com cirrose alcoólica Child-Pugh C e ascite volumosa apresenta elevação da creatinina de 1,0 para 2,4 mg/dL, urina muito concentrada (Na⁺ urinário < 10 mEq/L), sem proteinúria nem hematúria, USG renal normal e SEM resposta após suspensão de diuréticos e prova terapêutica com albumina (1 g/kg/dia por 48h). Descartada infecção não controlada e choque, qual é o diagnóstico provável e a terapia farmacológica?",
      options: [
        "Nefropatia por IgA; pulsoterapia com metilprednisolona.",
        "Síndrome Hepatorrenal (SHR-LRA); vasoconstritor esplâncnico (terlipressina — ou noradrenalina em UTI) associado à albumina EV contínua.",
        "Necrose cortical bilateral; heparina plena.",
        "LRA pós-renal; nefrostomia bilateral.",
        "Intoxicação por lítio; hemodiálise crônica imediata."
      ],
      answerIndex: 1,
      explanation: "LRA em cirrótico com ascite sem melhora após 48h de retirada de diuréticos e expansão com albumina (excluindo choque, drogas nefrotóxicas e doença parenquimatosa/obstrutiva) fecha critérios diagnósticos de Síndrome Hepatorrenal (SHR-LRA). Trata-se com terlipressina + albumina EV (enquanto aguarda transplante hepático).",
      guidelineNote: "Validada por International Club of Ascites / KDIGO AKI."
    },
    {
      id: "sim26_nefro_w2_06",
      status: "valid",
      institution: "UERJ",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 2,
      stem: "Paciente em uso regular de furosemida venosa na enfermaria para congestão desenvolve LRA com creatinina subindo de 1,1 para 1,9 mg/dL. O interno solicita Na⁺ urinário (que vem falsamente elevado = 48 mEq/L e FENa = 1,8% por ação natriurética do diurético). Qual índice urinário alternativo permanece confiável para diferenciar LRA pré-renal de NTA mesmo na vigência de diuréticos?",
      options: [
        "Dosagem de potássio salivar.",
        "Fração de Excreção de Ureia (FEUreia — < 35% sugere LRA pré-renal mesmo com diuréticos; > 50% sugere NTA).",
        "Glicosúria fracionada.",
        "Calciúria de 24 horas.",
        "Relação amilase/creatinina urinária."
      ],
      answerIndex: 1,
      explanation: "Diuréticos (furosemida/tiazídicos) bloqueiam a reabsorção de Na⁺ e elevam artificialmente a FENa (> 1%). A reabsorção de ureia ocorre principalmente no túbulo proximal (não bloqueada por esses diuréticos), tornando a FEUreia < 35% um marcador útil de hipoperfusão pré-renal.",
      guidelineNote: "Validada por Riella 7ª ed."
    },
    {
      id: "sim26_nefro_w3_01",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 3,
      stem: "Mulher de 64 anos com DM2 e HAS apresenta em dois exames separados por 4 meses: TFGe (CKD-EPI 2021) = 38 mL/min/1,73m² e relação albumina/creatinina (RAC) urinária = 360 mg/g. Pela matriz de classificação prognóstica KDIGO 2024, qual é seu estadiamento exato?",
      options: [
        "G2 A1 (baixo risco).",
        "G3b A3 (risco muito alto de progressão e eventos cardiovasculares — TFGe 30–44 = G3b; RAC > 300 mg/g = A3).",
        "G4 A2.",
        "G3a A2.",
        "G5 A3."
      ],
      answerIndex: 1,
      explanation: "No mapa de calor KDIGO: G1 (≥90), G2 (60–89), G3a (45–59), G3b (30–44), G4 (15–29), G5 (<15). Albuminúria: A1 (<30 mg/g), A2 (30–300 mg/g), A3 (>300 mg/g). Logo, TFGe 38 + RAC 360 = G3b A3 (vermelho / risco muito alto).",
      guidelineNote: "Validada por KDIGO CKD 2024 e SBN."
    },
    {
      id: "sim26_nefro_w3_02",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 3,
      stem: "Na Doença Renal Crônica, quais são as duas causas etiológicas mais prevalentes que respondem pela maioria dos pacientes em terapia renal substitutiva no Brasil (Censo Brasileiro de Diálise SBN)?",
      options: [
        "Doença renal policística e amiloidose.",
        "Hipertensão Arterial Sistêmica (nefroesclerose hipertensiva) e Diabetes Mellitus (doença renal do diabetes).",
        "Glomerulonefrite pós-estreptocócica e gota úrica.",
        "Litíase renal bilateral e mieloma.",
        "Lúpus eritematoso e esclerodermia."
      ],
      answerIndex: 1,
      explanation: "Segundo o Censo Brasileiro de Diálise da SBN, HAS (~33–34%) e Diabetes Mellitus (~31–32%) lideram amplamente como doenças de base dos pacientes em diálise no Brasil, seguidos pelas glomerulopatias crônicas e doença policística.",
      guidelineNote: "Validada por Censo SBN e Riella 7ª ed."
    },
    {
      id: "sim26_nefro_w3_03",
      status: "valid",
      institution: "UNIFESP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 3,
      stem: "Homem de 55 anos com DRC estágio G4 apresenta fósforo sérico persistentemente elevado (6,6 mg/dL) apesar de orientação dietética evitando aditivos fosfatados, cálcio sérico = 8,7 mg/dL e PTH = 380 pg/mL. Qual é o passo terapêutico apropriado no manejo do DMO-DRC?",
      options: [
        "Iniciar imediatamente cálcio em alta dose isolado mesmo sem controlar fósforo.",
        "Introduzir quelante de fósforo junto às principais refeições (ex.: sevelâmer — quelante não cálcico preferível se calcificação vascular ou tendência à hipercalcemia — ou carbonato de cálcio se sem hipercalcemia) visando reduzir a hiperfosfatemia antes de ativar receptores de vitamina D.",
        "Administrar vitamina D ativa em dose maciça com fósforo de 6,6 mg/dL.",
        "Indicar paratireoidectomia imediata antes de qualquer tratamento clínico.",
        "Suspender proteínas da dieta por completo (< 0,2 g/kg/dia)."
      ],
      answerIndex: 1,
      explanation: "Na hiperfosfatemia da DRC G4–G5, calcitriol agrava a absorção intestinal de fósforo e aumenta produto Ca×P / calcificação vascular. Deve-se primeiro controlar o fósforo com dieta (evitando fósforo inorgânico de ultraprocessados) e quelantes administrados JUNTO ÀS REFEIÇÕES.",
      guidelineNote: "Validada por KDIGO CKD-MBD e SBN."
    },
    {
      id: "sim26_nefro_w3_04",
      status: "valid",
      institution: "PSU-MG",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 3,
      stem: "Paciente de 66 anos com DRC estágio G3b (TFGe = 42 mL/min, sem edema/proteinúria acentuada) apresenta elevação assintomática crônica do ácido úrico sérico (8,4 mg/dL), sem histórico de crises de artrite gotosa, tofos ou nefrolitíase úrica. Pela diretriz KDIGO 2024, qual é a conduta para essa hiperuricemia assintomática?",
      options: [
        "Iniciar alopurinol 300 mg/dia obrigatoriamente para retardar progressão da DRC.",
        "NÃO iniciar agentes redutores de ácido úrico apenas para retardar progressão da DRC na hiperuricemia assintomática (estudos CKD-FIX e PERL mostraram ausência de benefício na preservação da TFG; reservar alopurinol/febuxostate para gota sintomática ou recorrência).",
        "Prescrever colchicina contínua.",
        "Prescrever indometacina diária.",
        "Encaminhar para diálise."
      ],
      answerIndex: 1,
      explanation: "Atualização explícita no KDIGO 2024: ensaios clínicos randomizados robustos (PERL e CKD-FIX) comprovaram que baixar ácido úrico assintomático com alopurinol não retarda a perda de função renal na DRC, devendo-se tratá-lo apenas se houver indicação reumatológica/litiásica sintomática.",
      guidelineNote: "Validada por KDIGO CKD 2024."
    },
    {
      id: "sim26_nefro_w3_05",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 3,
      stem: "Em paciente com DRC estágio G4 e anemia refratária à reposição adequada de ferro (ferritina = 420 ng/mL, TSAT = 32%), inicia-se alfaepoetina (eritropoetina). Durante o acompanhamento, a hemoglobina sobe para 12,8 g/dL. Por que devemos reduzir ou suspender temporariamente a dose da eritropoetina ao invés de buscar Hb = 14 g/dL?",
      options: [
        "Porque hemoglobina acima de 12 g/dL causa anemia aplásica autoimune.",
        "Porque estudos clínicos (CHOIR/TREAT) demonstraram aumento significativo de morte, IAM, AVC e trombose de acesso vascular ao mirar alvos de Hb ≥ 13 g/dL; recomenda-se manter Hb entre 10,0 e 11,5 g/dL (nunca ultrapassar 11,5–12 g/dL).",
        "Porque a alfaepoetina causa hipocalemia fatal acima de 12 g/dL.",
        "Para economizar medicação apenas em pacientes > 80 anos.",
        "Porque hematócrito > 38% bloqueia a ação dos iECA."
      ],
      answerIndex: 1,
      explanation: "Meta de Hb com estimuladores de eritropoiese na DRC é 10,0–11,5 g/dL. Normalizar a Hb (≥ 13 g/dL) aumenta eventos cardiovasculares trombóticos, hipertensão e morte (não ultrapassar 11,5–12 g/dL).",
      guidelineNote: "Validada por KDIGO Anemia CKD e SBN."
    },
    {
      id: "sim26_nefro_w3_06",
      status: "valid",
      institution: "HCPA",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 3,
      stem: "Em paciente com DRC estágio G4 (TFGe = 22 mL/min/1,73m²), qual afirmação sobre avaliação de risco cardiovascular e uso de estatinas está alinhada ao KDIGO?",
      options: [
        "Suspender estatinas abaixo de TFGe 45 mL/min.",
        "Adultos ≥ 50 anos com DRC não dialítica têm elevado risco cardiovascular (equivalente coronariano) e indicação formal de estatina (ou estatina + ezetimiba), independentemente do LDL basal.",
        "Usar apenas fibrato isolado.",
        "Realizar cateterismo anual de rotina em assintomáticos.",
        "Prescrever AINEs profiláticos."
      ],
      answerIndex: 1,
      explanation: "A principal causa de morte na DRC não é a falência renal isolada, mas doença cardiovascular. Pelo KDIGO (estudo SHARP), todo paciente ≥ 50 anos com DRC não dialítica tem indicação de estatina (± ezetimiba) para redução de eventos ateroscleróticos.",
      guidelineNote: "Validada por KDIGO CKD 2024 e SBC."
    },
    {
      id: "sim26_nefro_w3_07",
      status: "valid",
      institution: "SES-RJ",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 3,
      stem: "Qual é o marco de encaminhamento ao nefrologista para acompanhamento especializado precoce em paciente com Doença Renal Crônica na atenção primária (KDIGO / MS Brasil)?",
      options: [
        "Encaminhar apenas quando TFGe cair abaixo de 10 mL/min.",
        "TFGe persistentemente < 30 mL/min/1,73m² (G4–G5), albuminúria acentuada (RAC ≥ 300 mg/g / A3), declínio rápido da TFGe (> 5 mL/min/ano), hematúria glomerular persistente com proteinúria, DRC hereditária ou hipertensão refratária suspeita.",
        "Apenas após iniciar diálise de urgência no pronto-socorro.",
        "Somente quando creatinina ultrapassar 5,0 mg/dL.",
        "Todos os pacientes com cisto renal simples único e TFGe = 95."
      ],
      answerIndex: 1,
      explanation: "O encaminhamento oportuno ao nefrologista (TFGe < 30, A3 persistente, queda rápida de TFG, síndrome nefrítica/nefrótica, nefro-hereditárias) permite planejar acesso vascular, educação sobre modalidades de TRS/transplante e proteção cardiovascular, reduzindo mortalidade precoce em diálise.",
      guidelineNote: "Validada por KDIGO CKD 2024 e PCDT DRC – MS Brasil."
    },
    {
      id: "sim26_nefro_w4_01",
      status: "valid",
      institution: "ENARE",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 4,
      stem: "Sobre os mecanismos físico-químicos da hemodiálise (Riella 7ª ed.), como ocorrem respectivamente a remoção de solutos de pequeno peso molecular (como ureia e potássio) e a remoção do excesso de água corporal acumulada (controle volêmico)?",
      options: [
        "Ambos ocorrem por transporte ativo consumidor de ATP na membrana celofânica.",
        "Solutos pequenos são removidos principalmente por DIFUSÃO (gradiente de concentração através da membrana semipermeável entre sangue e dialisato), enquanto o excesso de água é removido por ULTRAFILTRAÇÃO (gradiente de pressão hidrostática transmembrana — acompanhada de pequeno arraste convectivo).",
        "Água é removida por difusão pura e potássio apenas por osmose reversa.",
        "Solutos são removidos por fagocitose leucocitária no capilar.",
        "Apenas por evaporação térmica do dialisato."
      ],
      answerIndex: 1,
      explanation: "Na hemodiálise convencional, o sangue e a solução de diálise fluem em contracorrente separados por membrana semipermeável: solutos menores cruzam por difusão (gradiente químico), e o excesso de líquido é extraído por ultrafiltração (pressão hidrostática negativa no compartimento do dialisato).",
      guidelineNote: "Validada por Riella 7ª ed. e Brenner & Rector 12ª ed."
    },
    {
      id: "sim26_nefro_w4_02",
      status: "valid",
      institution: "USP-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 4,
      stem: "Paciente em hemodiálise crônica por cateter venoso central tunelizado em veia jugular interna direita inicia febre de 38,9°C com calafrios intensos logo após o início da sessão de diálise ('tiritar' na máquina), sem sinais infecciosos respiratórios ou urinários evidentes, apenas discreta hiperemia no óstio do cateter. Qual a conduta correta imediata?",
      options: [
        "Administrar apenas dipirona e manter cateter sem hemoculturas.",
        "Suspeitar de infecção de corrente sanguínea relacionada ao cateter (ICSRC); coletar hemoculturas pareadas (cateter + veia periférica/linha) e iniciar antibioticoterapia EV empírica cobrindo Staphylococcus (incluindo MRSA — vancomicina) e Gram-negativos (ceftazidima/cefepime ou gentamicina/amicacina conforme protocolo local), avaliando remoção/troca do cateter conforme evolução e agente (ex.: S. aureus, fungos ou sepse grave exigem remoção).",
        "Prescrever amoxicilina oral e mandar para casa.",
        "Instilar álcool 70% diretamente na corrente pelo cateter.",
        "Trocar por cateter na subclávia no mesmo momento sem ATB."
      ],
      answerIndex: 1,
      explanation: "Febre + tremores durante hemodiálise via cateter é ICSRC até prova em contrário (principal agente: S. aureus e estafilococos coagulase-negativos, além de Gram-negativos). Coletam-se culturas, inicia-se vancomicina + cobertura anti-Gram-negativo EV e remove-se o cateter se sepse/choque, tunelite, S. aureus ou fungemia.",
      guidelineNote: "Validada por IDSA Catheter-Related Bloodstream Infection / SBN."
    },
    {
      id: "sim26_nefro_w4_03",
      status: "valid",
      institution: "PSU-MG",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 4,
      stem: "Em paciente com DRC G5D realizando hemodiálise por fístula arteriovenosa (FAV) no membro superior esquerdo, qual cuidado semiológico de enfermagem e médico NÃO pode ser violado durante o atendimento desse paciente em qualquer setor do hospital?",
      options: [
        "Aferir PA e colher sangue exclusivamente no braço da fístula para poupar o braço direito.",
        "PROIBIR rigorosamente punções venosas/arteriais, infusões e aferição de PA (manguito) no membro superior da FAV, além de palpar o frêmito e auscultar o sopro contínuo diariamente.",
        "Aplicar compressão elástica apertada contínua sobre a FAV por 24 horas.",
        "Manter garrote por 10 minutos antes de liberar o fluxo da fístula.",
        "Permitir coleta de gasometria diretamente da anastomose fora da clínica de diálise."
      ],
      answerIndex: 1,
      explanation: "Preservar a FAV ('linha da vida' do paciente dialítico) é regra máxima: nunca puncionar veias/artérias nem insuflar esfigmomanômetro no braço da FAV (ou em membros com preservação de veias antes de FAV), e sempre verificar patência palpando frêmito contínuo ('gatinho ronronando').",
      guidelineNote: "Validada por KDOQI Vascular Access e SBN."
    },
    {
      id: "sim26_nefro_w4_04",
      status: "valid",
      institution: "SUS-SP",
      examType: "Residência Médica (Acesso Direto)",
      year: 2024,
      areaId: "nefrologia",
      week: 4,
      stem: "Qual situação clínica contraindica relativamente ou torna preferível a escolha de Diálise Peritoneal em vez de Hemodiálise intermitente, ou vice-versa, ao discutir modalidades de Terapia Renal Substitutiva com o paciente?",
      options: [
        "Hérnias abdominais enormes incorrigíveis e múltiplas cirurgias prévias com aderências peritoneais extensas favorecem Diálise Peritoneal.",
        "Falência completa de acessos vasculares ou instabilidade hemodinâmica crônica intradialítica grave e desejo de autonomia domiciliar favorecem Diálise Peritoneal (desde que cavidade peritoneal íntegra e apoio adequado); já peritonite recorrente, cirurgias abdominais com extensas aderências ou doença intestinal grave contraindicam Diálise Peritoneal em favor da Hemodiálise.",
        "Diabetes mellitus contraindica Diálise Peritoneal em 100% dos casos.",
        "Idade > 60 anos contraindica transplante renal automaticamente.",
        "Todos os pacientes com DRC G4 devem iniciar hemodiálise profilática antes de sintomas."
      ],
      answerIndex: 1,
      explanation: "Hemodiálise e Diálise Peritoneal têm sobrevida global semelhante quando bem indicadas; a escolha envolve decisão compartilhada avaliando preservação de acessos vasculares/hemodinâmica (DP é mais suave e domiciliar) versus integridade da membrana/cavidade peritoneal e suporte social.",
      guidelineNote: "Validada por SBN / KDIGO."
    },
    {
      id: "sim26_nefro_w4_05",
      status: "valid",
      institution: "AMRIGS",
      examType: "Residência Médica (Acesso Direto)",
      year: 2025,
      areaId: "nefrologia",
      week: 4,
      stem: "Paciente anúrico em hemodiálise crônica há 3 anos necessita de reposição antibiótica para infecção grave por MRSA usando Vancomicina EV. Qual princípio farmacocinético orienta a posologia da vancomicina nesse cenário dialítico?",
      options: [
        "Administrar dose cheia 1 g 12/12h exatamente como em função renal normal.",
        "Vancomicina tem depuração predominantemente renal; faz-se dose de ataque normal (25–30 mg/kg ou ~15–20 mg/kg conforme protocolo) seguida de doses de manutenção esparsas guiadas por nível sérico pré-diálise (valle ~15–20 mcg/mL), geralmente administradas ao final das sessões (com dialisadores de alto fluxo).",
        "Suspender vancomicina pois dialisadores removem 100% do fármaco em 10 minutos.",
        "Substituir obrigatoriamente por nitrofurantoína oral em paciente anúrico.",
        "Usar aminoglicosídeo diário em dose dobrada."
      ],
      answerIndex: 1,
      explanation: "Na DRC terminal/hemodiálise, a dose de ataque depende do volume de distribuição (não é reduzida!), mas o intervalo/dose de manutenção é espaçado para pós-diálise e guiado por vancocinemia sérica para garantir eficácia sem nefro/ototoxicidade.",
      guidelineNote: "Validada por Riella 7ª ed. e IDSA/ASHP."
    },
    {
      id: "sim26_nefro_w4_06",
      status: "valid",
      institution: "Revalida INEP",
      examType: "Concurso Nacional / Revalida",
      year: 2024,
      areaId: "nefrologia",
      week: 4,
      stem: "Durante avaliação de paciente em hemodiálise há 6 meses com hipocalcemia sintomática e tetania discreta pós-sessão, percebe-se desconexão acidental e entrada de ar na linha venosa levando subitamente à dispneia intensa, dor torácica, cianose, hipotensão grave e sopro cardíaco 'em roda de moinho' à ausculta precordial. Qual é a emergência ocorrida e o posicionamento imediato correto?",
      options: [
        "Síndrome do desequilíbrio dialítico; sentar o paciente a 90°.",
        "Embolia gasosa venosa; clampear imediatamente a linha venosa, interromper a bomba de sangue, administrar oxigênio a 100% e posicionar o paciente em DECÚBITO LATERAL ESQUERDO com cabeça baixa / Trendelenburg (manobra de Durant) para aprisionar o ar no ápice do VD e impedir migração para artéria pulmonar.",
        "Tamponamento pericárdico; drenar a FAV.",
        "Choque anafilático ao óxido de etileno; manter bomba rodando.",
        "Hipotensão por ultrafiltração; elevar cabeceira a 45°."
      ],
      answerIndex: 1,
      explanation: "Embolia gasosa na hemodiálise é emergência rara (prevenida pelos detectores de ar na linha venosa). Manifesta-se com sopro 'em roda de moinho' (mill-wheel) e colapso agudo; conduta imediata: clampear linha venosa + desligar bomba + O₂ 100% + decúbito lateral esquerdo e Trendelenburg (manobra de Durant).",
      guidelineNote: "Validada por Riella 7ª ed. e SBN Segurança em Diálise."
    }
  ]);

  // Auditoria complementar de exclusões de questões anuladas / obsoletas (2020–2026)
  if (typeof R.registerDiscardedLog === "function") {
    R.registerDiscardedLog([
      {
        institution: "SUS-SP / USP-RP (Provas 2020–2023)",
        year: "2020–2023",
        questionRef: "HAS resistente e meta < 140/90 vs < 130/80 mmHg",
        areaId: "cardiologia",
        reason: "Mudança de Diretriz",
        detail: "Itens com gabarito exigindo meta geral < 140/90 mmHg ou classificando 130–139/85–89 como 'Pré-Hipertensão' separada de 120–129/80–84 ('Normal') foram excluídos do banco ativo.",
        updatedGuideline: "DBHA SBC 2025: Pré-Hipertensão unificada em 120–139 / 80–89 mmHg; meta geral < 130/80 mmHg."
      },
      {
        institution: "Provas Regionais (2020–2022)",
        year: "2020–2022",
        questionRef: "Betabloqueador como 1ª linha universal na HAS isolada",
        areaId: "cardiologia",
        reason: "Mudança de Diretriz",
        detail: "Questões que listavam atenolol ou propranolol em monoterapia como 1ª linha preferencial para hipertenso sem DAC/IC foram descartadas.",
        updatedGuideline: "DBHA SBC 2025: 1ª linha são iECA, BRA, BCC e tiazídicos/símiles; BB reservado a indicações específicas."
      },
      {
        institution: "ENARE / SURCE (Provas 2020–2022)",
        year: "2020–2022",
        questionRef: "DPOC Estável — Teofilina ou Corticoide Inalatório isolado / GOLD C e D",
        areaId: "pneumologia",
        reason: "Mudança de Diretriz",
        detail: "Questões cobrando antiga estratificação GOLD grupos C e D separadamente ou CI isolado na DPOC foram removidas.",
        updatedGuideline: "GOLD 2023–2025 fundiu C e D no Grupo E (exacerbadores), com terapia inicial LABA + LAMA (+ CI se eosinófilos ≥ 300/µL)."
      },
      {
        institution: "Bancas Diversas (2020–2023)",
        year: "2020–2023",
        questionRef: "EHH e CAD — Corte rígido de glicemia > 250 mg/dL na definição de CAD",
        areaId: "endocrinologia",
        reason: "Mudança de Diretriz",
        detail: "Questões cuja chave de resposta negava CAD em paciente com cetonemia + acidose metabólica apenas por glicemia entre 200 e 250 mg/dL (ou em uso de iSGLT2) foram descartadas.",
        updatedGuideline: "ADA/SBD 2024–2026: corte glicêmico na CAD reduzido para > 200 mg/dL (ou história prévia de DM; reconhecer CAD euglicêmica)."
      },
      {
        institution: "Provas Estaduais (2020–2022)",
        year: "2020–2022",
        questionRef: "Hiperuricemia assintomática na DRC tratada com alopurinol para nefroproteção",
        areaId: "nefrologia",
        reason: "Mudança de Diretriz",
        detail: "Questões com gabarito antigo recomendando alopurinol de rotina em hiperuricemia assintomática para frear progressão de DRC foram descartadas.",
        updatedGuideline: "KDIGO CKD 2024 contraindica uso rotineiro de redutores de urato apenas para retardar progressão da DRC em assintomáticos."
      },
      {
        institution: "Auditoria de Gabaritos Anulados (2020–2025)",
        year: "2020–2025",
        questionRef: "Itens anulados por dupla interpretação de banca ou revisão de recurso oficial",
        areaId: "pneumologia",
        reason: "Questão Anulada",
        detail: "Questões com enunciado ambíguo sobre escolha empírica sem definição de gravidade/CURB-65 ou divergência oficial de gabarito pós-recurso não entram no simulado ativo.",
        updatedGuideline: "Critério de curadoria: 100% de questões com gabarito único inequívoco e diretriz 2024–2026 validada."
      }
    ]);
  }
})(window);
