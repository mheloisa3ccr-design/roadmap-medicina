/**
 * quizzes_bloco2_endo_nefro.js — Extensão OCP (10 questões/semana em Endo e Nefro)
 * Adiciona 36 questões em Endocrinologia e 35 em Nefrologia, totalizando 40 questões
 * por especialidade (10 por semana) para revisão diária (Seg-Sex).
 */
(function (global) {
  "use strict";
  const R = global.StudyRoadmap;
  if (!R) return;

  // ==================== ENDOCRINOLOGIA SEMANA 1 (+9 = 10) ====================
  R.registerQuizQuestions("endocrinologia", 1, [
    {
      stem: "Qual valor de Hemoglobina Glicada (HbA1c) define a faixa de Pré-Diabetes segundo a SBD 2024–2026?",
      options: ["4,5% – 5,6%.", "5,7% – 6,4%.", "6,5% – 7,0%.", "≥ 7,5%."],
      answerIndex: 1,
      explanation: "HbA1c < 5,7% = normal; 5,7–6,4% = pré-diabetes; ≥ 6,5% = diabetes mellitus.",
      source: "Diretriz SBD 2024–2026",
    },
    {
      stem: "Qual é a meta padrão de HbA1c para a maioria dos adultos com DM2 segundo a Diretriz SBD 2026?",
      options: ["< 5,5%.", "< 7,0% (individualizando alvos mais rígidos em jovens ou mais flexíveis em idosos frágeis).", "< 8,5%.", "< 9,0%."],
      answerIndex: 1,
      explanation: "A meta geral da SBD para adultos com DM2 é HbA1c < 7,0%.",
      source: "Diretriz SBD 2026",
    },
    {
      stem: "A partir de qual valor de Taxa de Filtração Glomerular (TFG) a metformina deve ser formalmente SUSPENSA pelo risco de acidose lática?",
      options: ["TFG < 60 mL/min.", "TFG < 30 mL/min/1,73m² (entre 30 e 45 usar dose reduzida, máx. 1.000 mg/dia).", "TFG < 90 mL/min.", "Nunca se suspende metformina na DRC."],
      answerIndex: 1,
      explanation: "Metformina é contraindicada se TFG < 30 mL/min/1,73m²; entre 30–44 recomenda-se redução de dose (máx. 1 g/dia) e não iniciar de novo.",
      source: "Diretriz SBD / KDIGO 2024",
    },
    {
      stem: "Qual deficiência vitamínica deve ser monitorada periodicamente em pacientes que usam metformina em longo prazo?",
      options: ["Vitamina C.", "Vitamina B12.", "Vitamina K.", "Vitamina A."],
      answerIndex: 1,
      explanation: "A metformina reduz a absorção ileal do complexo fator intrínseco-vitamina B12, podendo causar anemia megaloblástica e neuropatia.",
      source: "Diretriz SBD / Lúcio Vilar 8ª ed.",
    },
    {
      stem: "Qual antidiabético oral está CONTRAINDICADO em pacientes com Insuficiência Cardíaca classes funcionais III e IV por causar retenção hidrossalina?",
      options: ["Dapagliflozina.", "Pioglitazona (tiazolidinediona).", "Metformina.", "Sitagliptina."],
      answerIndex: 1,
      explanation: "Glitazonas (pioglitazona) aumentam retenção de sódio e volume, podendo precipitar descompensação de insuficiência cardíaca.",
      source: "Diretriz SBD / SBC IC 2026",
    },
    {
      stem: "Qual cuidado perioperatório é recomendado para pacientes em uso de inibidores de SGLT2 (empagliflozina/dapagliflozina) que irão realizar cirurgia eletiva de grande porte?",
      options: [
        "Dobrar a dose no dia da cirurgia.",
        "Suspender o iSGLT2 3 dias antes (4 dias para ertugliflozina) para evitar cetoacidose diabética euglicêmica.",
        "Substituir por pioglitazona na véspera.",
        "Manter normalmente mesmo em jejum prolongado.",
      ],
      answerIndex: 1,
      explanation: "O jejum e o estresse cirúrgico associados ao iSGLT2 elevam muito o risco de CAD euglicêmica; recomenda-se suspensão 3 dias antes.",
      source: "Diretriz SBD Perioperatório 2026",
    },
    {
      stem: "Qual classe farmacológica NÃO deve ser prescrita para idosos frágeis com DM2 sempre que houver alternativas mais seguras, pelo alto risco de hipoglicemia grave prolongada?",
      options: ["iDPP-4.", "Sulfonilureias (especialmente glibenclamida).", "iSGLT2.", "Metformina."],
      answerIndex: 1,
      explanation: "Glibenclamida e outras sulfonilureias causam secreção de insulina independente da glicemia, elevando risco de hipoglicemia grave em idosos.",
      source: "Diretriz SBD",
    },
    {
      stem: "Na pesquisa de neuropatia diabética em consultório, qual instrumento simples avalia a perda da sensibilidade protetora plantar (risco de úlcera no pé diabético)?",
      options: ["Estetoscópio.", "Monofilamento de Semmes-Weinstein de 10 g (associado a diapasão 128 Hz).", "Esfigmomanômetro.", "Lanterna clínica."],
      answerIndex: 1,
      explanation: "O teste com monofilamento de 10 g + avaliação vibratória (diapasão 128 Hz) rastreia perda de sensibilidade protetora anualmente.",
      source: "Diretriz SBD Pé Diabético",
    },
    {
      stem: "Qual fármaco é primeira linha para tratamento sintomático da neuropatia diabética periférica dolorosa segundo a SBD?",
      options: ["Ibuprofeno contínuo.", "Pregabalina, duloxetina ou amitriptilina.", "Alopurinol.", "Corticoide oral."],
      answerIndex: 1,
      explanation: "Anticonvulsivantes gabapentinoides (pregabalina/gabapentina) e antidepressivos duais/tricíclicos (duloxetina/amitriptilina) são 1ª linha.",
      source: "Diretriz SBD Neuropatia 2026",
    },
  ]);

  // ==================== ENDOCRINOLOGIA SEMANA 2 (+9 = 10) ====================
  R.registerQuizQuestions("endocrinologia", 2, [
    {
      stem: "Qual autoanticorpo tem maior sensibilidade diagnóstica para DM1 autoimune em adultos (incluindo fenótipo LADA)?",
      options: ["Anti-tireoglobulina.", "Anti-GAD65 (descarboxilase do ácido glutâmico).", "Anti-mitocôndria.", "ANCA."],
      answerIndex: 1,
      explanation: "O anti-GAD65 é o autoanticorpo mais prevalente e duradouro em adultos com DM1 e LADA.",
      source: "Diretriz SBD DM1",
    },
    {
      stem: "Quais são os dois grupos de insulinas que compõem o esquema fisiológico Basal-Bolus no DM1?",
      options: [
        "Duas insulinas ultrarrápidas apenas.",
        "Insulina basal (NPH, glargina, detemir ou degludeca) + insulina prandial/correção (regular ou análogo rápido: lispro/asparte/glulisina).",
        "Apenas insulina regular antes do café.",
        "Metformina + NPH noturna.",
      ],
      answerIndex: 1,
      explanation: "O esquema basal-bolus (~50% basal e ~50% prandial) mimetiza a secreção basal contínua e os picos pós-prandiais fisiológicos.",
      source: "Diretriz SBD Insulinoterapia DM1",
    },
    {
      stem: "Qual o tempo ideal de antecedência para aplicar a insulina Regular humana antes de uma refeição (comparado aos análogos ultrarrápidos)?",
      options: [
        "Imediatamente após terminar de comer.",
        "Cerca de 30 minutos antes da refeição (análogos rápidos: 0–15 min antes).",
        "3 horas antes.",
        "Não se usa insulina regular antes de refeições.",
      ],
      answerIndex: 1,
      explanation: "A insulina regular SC inicia ação em ~30 min (pico 2–4h), devendo ser aplicada ~30 min antes da refeição.",
      source: "Diretriz SBD DM1",
    },
    {
      stem: "O que define a tríade diagnóstica da Cetoacidose Diabética (CAD) pela Diretriz SBD?",
      options: [
        "Glicemia > 600 + Na⁺ > 155 + ausência de cetonas.",
        "Hiperglicemia (glicemia > 200 mg/dL — salvo CAD euglicêmica) + Acidose metabólica (pH < 7,30 ou HCO₃⁻ < 15) + Cetose (cetonemia ≥ 3 mmol/L ou cetonúria ≥ 2+).",
        "Hipoglicemia + alcalose respiratória.",
        "Ureia > 150 + creatinina > 5.",
      ],
      answerIndex: 1,
      explanation: "A SBD (alinhada aos consensos atuais) define hiperglicemia > 200 mg/dL (ou euglicêmica em uso de iSGLT2) + acidose + cetose.",
      source: "Diretriz SBD",
    },
    {
      stem: "Na CAD, quando o bicarbonato de sódio venoso deve ser considerado no tratamento?",
      options: [
        "Em todos os pacientes com HCO₃⁻ < 18.",
        "Apenas em acidemia gravíssima com pH arterial/venoso < 6,9.",
        "Antes mesmo da hidratação com SF 0,9%.",
        "Em doses de 500 mEq na primeira hora.",
      ],
      answerIndex: 1,
      explanation: "Bicarbonato de rotina na CAD não melhora desfechos e pode causar hipocalemia e acidose paradoxal do SNC; restringe-se a pH < 6,9.",
      source: "Williams 15ª ed. / SBD",
    },
    {
      stem: "Qual o cuidado obrigatório na transição da insulina regular EV contínua para a insulina subcutânea após resolução da CAD?",
      options: [
        "Desligar a bomba EV e só aplicar SC 4 horas depois.",
        "Aplicar a dose inicial subcutânea 1 a 2 horas ANTES de desligar a bomba de insulina venosa.",
        "Nunca usar insulina basal após CAD.",
        "Trocar diretamente para glibenclamida VO.",
      ],
      answerIndex: 1,
      explanation: "A meia-vida da insulina regular EV é de poucos minutos; desligar a bomba antes da absorção da SC provoca retorno rápido da cetogênese.",
      source: "Lúcio Vilar 8ª ed. / SBD",
    },
    {
      stem: "Qual é o sinal semiológico de resistência insulínica caracterizado por placas aveludadas e hiperpigmentadas em região cervical posterior e axilas?",
      options: ["Eritema nodoso.", "Acantose nigricans.", "Xantelasma.", "Necrobiose lipoídica."],
      answerIndex: 1,
      explanation: "A acantose nigricans resulta da estimulação de receptores de IGF-1 nos queratinócitos pela hiperinsulinemia.",
      source: "Porto & Porto 9ª ed.",
    },
    {
      stem: "Qual alteração no local de aplicação de insulina pode causar absorção errática da droga e oscilações inexplicadas entre hipo e hiperglicemia?",
      options: ["Lipo-hipertrofia por falta de rodízio dos locais de aplicação.", "Dermatite ocre.", "Eritema palmar.", "Vitiligo."],
      answerIndex: 0,
      explanation: "Aplicar repetidamente no mesmo ponto gera lipo-hipertrofia subcutânea; orientar rodízio sistemático.",
      source: "Porto & Porto 9ª ed. / SBD",
    },
    {
      stem: "Qual análogo de insulina basal apresenta a maior duração de ação (> 42 horas) e menor variabilidade glicêmica e hipoglicemia noturna?",
      options: ["NPH.", "Insulina Degludeca.", "Insulina Regular.", "Insulina Lispro."],
      answerIndex: 1,
      explanation: "Degludeca (seguida por glargina U300) tem perfil plano e ultralongo, reduzindo hipoglicemias noturnas.",
      source: "Diretriz SBD DM1",
    },
  ]);

  // ==================== ENDOCRINOLOGIA SEMANA 3 (+9 = 10) ====================
  R.registerQuizQuestions("endocrinologia", 3, [
    {
      stem: "Qual é a causa mais frequente de hipotireoidismo primário adquirido em áreas suficientes em iodo (como o Brasil)?",
      options: ["Tireoidite subaguda de De Quervain.", "Tireoidite crônica autoimune de Hashimoto.", "Deficiência hipofisária de TSH.", "Carcinoma anaplásico."],
      answerIndex: 1,
      explanation: "A tireoidite de Hashimoto (marcada por anti-TPO positivo) é a principal causa de hipotireoidismo.",
      source: "Lúcio Vilar 8ª ed.",
    },
    {
      stem: "Em paciente idoso (76 anos) com doença arterial coronariana e hipotireoidismo primário recém-diagnosticado (TSH = 38 mUI/L), como iniciar a levotiroxina?",
      options: [
        "Iniciar logo com dose plena de 150 mcg/dia.",
        "Iniciar com dose baixa (12,5–25 mcg/dia) e titular lentamente a cada 4–6 semanas ('start low, go slow') para evitar desencadear angina/arritmia.",
        "Associar T3 (liotironina) em dose alta.",
        "Contraindicar levotiroxina.",
      ],
      answerIndex: 1,
      explanation: "Reposição abrupta de T4 em coronariopatas eleva o consumo miocárdico de O₂ e pode precipitar angina ou IAM.",
      source: "Lúcio Vilar 8ª ed. / SBEM",
    },
    {
      stem: "Em mulher hipotireoidea em uso estável de levotiroxina que descobre gestação, qual o ajuste habitual necessário logo no 1º trimestre?",
      options: [
        "Suspender a levotiroxina na gravidez.",
        "Aumentar a dose semanal em cerca de 25–30% (ex.: passar de 7 para 9 comprimidos/semana) mantendo TSH no alvo gestacional.",
        "Reduzir a dose pela metade.",
        "Trocar por propiltiouracil.",
      ],
      answerIndex: 1,
      explanation: "O aumento da TBG induzido pelo estrogênio e a demanda fetal elevam a necessidade de levotiroxina em ~25–30% logo no início da gestação.",
      source: "SBEM / Williams 15ª ed.",
    },
    {
      stem: "Qual exame laboratorial confirma etiologia autoimune na Doença de Graves com altíssima especificidade?",
      options: ["Anti-TPO isolado.", "TRAb (anticorpo antirreceptor de TSH).", "Calcitonina.", "Tireoglobulina."],
      answerIndex: 1,
      explanation: "O TRAb estimula o receptor de TSH e é positivo em > 95% dos pacientes com Doença de Graves.",
      source: "Lúcio Vilar 8ª ed.",
    },
    {
      stem: "Qual efeito adverso RARO, porém potencialmente fatal, exige orientar todo paciente em uso de Metimazol ou PTU a procurar atendimento e colher hemograma se surgir febre ou odinofagia?",
      options: ["Poliglobulia.", "Agranulocitose (neutropenia grave).", "Hipercalcemia.", "Fibrose retroperitoneal."],
      answerIndex: 1,
      explanation: "Tionamidas podem causar agranulocitose idiossincrática (0,2–0,5%); febre + dor de garganta exigem suspensão imediata e hemograma.",
      source: "Williams 15ª ed.",
    },
    {
      stem: "Paciente em uso crônico de amiodarona desenvolve tireotoxicose. Qual alteração ajuda a diferenciar Tireoidite por Amiodarona Tipo 2 (destrutiva) da Tipo 1 (hiperprodução por sobrecarga de iodo)?",
      options: [
        "Tipo 2 tem fluxo reduzido/ausente ao Doppler da tireoide e responde bem a prednisona; Tipo 1 tem hipervascularização ao Doppler e responde a tionamidas.",
        "Ambas têm captação muito alta (> 60%).",
        "Tipo 2 responde apenas a levotiroxina.",
        "Não existe relação entre amiodarona e tireoide.",
      ],
      answerIndex: 0,
      explanation: "Tipo 1 (Jod-Basedow em tireoide com doença prévia) tem vascularização aumentada; Tipo 2 (tireoidite destrutiva) tem tireoide sem aumento de fluxo e trata-se com corticoide.",
      source: "Lúcio Vilar 8ª ed.",
    },
    {
      stem: "Qual é o tipo histológico mais comum (80–85%) e de melhor prognóstico de carcinoma maligno da tireoide?",
      options: ["Carcinoma anaplásico.", "Carcinoma papilífero.", "Carcinoma medular.", "Linfoma primário."],
      answerIndex: 1,
      explanation: "O carcinoma papilífero representa ~80–85% dos cânceres tireoidianos, com disseminação preferencial linfática e excelente sobrevida.",
      source: "Lúcio Vilar 8ª ed.",
    },
    {
      stem: "Na semiologia da palpação tireoidiana (Porto & Porto), qual manobra é realizada posicionando-se ATRÁS do paciente sentado, com polegares na nuca e dedos indicadores/médios palpando istmo e lobos durante a deglutição?",
      options: ["Manobra de De Quervain.", "Manobra de Giordano.", "Sinal de Murphy.", "Manobra de Lasègue."],
      answerIndex: 0,
      explanation: "A manobra de De Quervain é a abordagem posterior clássica; Lahey e Crile são abordagens anteriores.",
      source: "Porto & Porto 9ª ed.",
    },
    {
      stem: "Na avaliação ultrassonográfica de um nódulo tireoidiano sólido (TSH normal = 2,1 mUI/L), quais características classificam o nódulo como alta suspeição (ACR TI-RADS 5) indicando PAAF já a partir de ≥ 1,0 cm?",
      options: [
        "Nódulo completamente cístico ou espongiforme com bordas lisas.",
        "Nódulo marcadamente hipoecoico, formato mais alto do que largo (taller-than-wide), margens irregulares e microcalcificações pontuadas.",
        "Nódulo isoecoico puramente ovalado com halo fino e sem calcificações.",
        "Qualquer nódulo cístico de 0,4 cm independentemente do risco.",
      ],
      answerIndex: 1,
      explanation: "O ACR TI-RADS 5 combina composição sólida, acentuada hipoecogenicidade, formato taller-than-wide, margens irregulares/lobuladas e focos ecogênicos pontuados (microcalcificações), indicando PAAF se ≥ 1,0 cm.",
      source: "Roteiro Bloco 18 / ACR TI-RADS",
    },
  ]);

  // ==================== ENDOCRINOLOGIA SEMANA 4 (+9 = 10) ====================
  R.registerQuizQuestions("endocrinologia", 4, [
    {
      stem: "Qual hormônio peptídico produzido predominantemente pelo estômago aumenta antes das refeições para estimular o apetite (orexígeno)?",
      options: ["Leptina.", "Grelina.", "GLP-1.", "PYY."],
      answerIndex: 1,
      explanation: "A grelina é o principal hormônio orexígeno periférico, enquanto leptina, GLP-1 e PYY promovem saciedade.",
      source: "Williams 15ª ed.",
    },
    {
      stem: "Homem de 55 anos com IAM prévio (Risco Cardiovascular Muito Alto pela SBC) mantém LDL-c = 92 mg/dL em uso regular de rosuvastatina 40 mg/dia e mudanças no estilo de vida. Qual é a meta de LDL-c e a próxima classe a associar?",
      options: [
        "Meta < 100 mg/dL; manter apenas a estatina.",
        "Meta < 50 mg/dL (com redução ≥ 50%); associar Ezetimiba 10 mg/dia (e considerar inibidor de PCSK9 se persistir acima da meta).",
        "Meta < 130 mg/dL; suspender estatina e iniciar fibrato isolado.",
        "Meta < 70 mg/dL; trocar para orlistate.",
      ],
      answerIndex: 1,
      explanation: "Na prevenção secundária / Muito Alto Risco CV (SBC/ESC), a meta de LDL-c é < 50 mg/dL (e redução ≥ 50% do basal). Não atingindo com estatina de alta potência em dose máxima tolerada, associa-se Ezetimiba e, se necessário, iPCSK9.",
      source: "Roteiro Bloco 18 / Diretriz Dislipidemias SBC",
    },
    {
      stem: "A partir de qual IMC recomenda-se considerar terapia farmacológica adjuvante na obesidade em paciente com comorbidades metabólicas associadas (ex.: HAS, DM2, dislipidemia, SAHOS)?",
      options: ["IMC ≥ 22 kg/m².", "IMC ≥ 27 kg/m² (ou ≥ 30 kg/m² mesmo sem comorbidades).", "Somente IMC ≥ 40 kg/m².", "Qualquer IMC com circunferência > 75 cm."],
      answerIndex: 1,
      explanation: "Critério clássico para farmacoterapia: IMC ≥ 30 kg/m² ou IMC ≥ 27 kg/m² na presença de comorbidade relacionada ao peso.",
      source: "Diretriz SBD/ABESO 2025",
    },
    {
      stem: "Qual fármaco antiobesidade atua por mecanismo duplo como agonista dos receptores de GIP e GLP-1?",
      options: ["Orlistate.", "Tirzepatida.", "Sibutramina.", "Bupropiona."],
      answerIndex: 1,
      explanation: "A tirzepatida é um co-agonista GIP/GLP-1 que proporciona reduções médias de peso de ~18–22%.",
      source: "Diretriz SBD/ABESO 2025",
    },
    {
      stem: "Qual o efeito adverso mais frequente do Orlistate (inibidor de lipases gastrointestinais) e qual cuidado vitamínico pode ser necessário?",
      options: [
        "Constipação grave; repor vitamina B12.",
        "Esteatorreia / urgência fecal após refeições gordurosas; monitorar/suplementar vitaminas lipossolúveis (A, D, E, K).",
        "Taquicardia ventricular.",
        "Hiponatremia grave.",
      ],
      answerIndex: 1,
      explanation: "Por bloquear a absorção de ~30% das gorduras da dieta, o orlistate causa esteatorreia e pode reduzir absorção de vitaminas A, D, E e K.",
      source: "Lúcio Vilar 8ª ed.",
    },
    {
      stem: "Paciente com história de epilepsia e transtorno alimentar (bulimia) solicita tratamento farmacológico para obesidade. Qual medicação combinada é CONTRAINDICADA?",
      options: ["Semaglutida.", "Naltrexona + Bupropiona (pela redução do limiar convulsivo causada pela bupropiona).", "Orlistate.", "Liraglutida."],
      answerIndex: 1,
      explanation: "A bupropiona reduz o limiar convulsivo e é contraindicada em epilepsia, bulimia/anorexia nervosa e uso de IMAO.",
      source: "Lúcio Vilar 8ª ed.",
    },
    {
      stem: "Qual escore não invasivo inicial é recomendado para rastrear fibrose hepática avançada na Doença Hepática Esteatótica Associada à Disfunção Metabólica (MASLD) em pacientes obesos/DM2?",
      options: ["Escore CURB-65.", "Índice FIB-4 (idade, TGO, TGP e plaquetas).", "Critério de Light.", "Escore de Wells."],
      answerIndex: 1,
      explanation: "O FIB-4 (< 1,3 baixo risco; > 2,67 alto risco) é a triagem de 1ª linha para fibrose na MASLD antes da elastografia.",
      source: "Diretriz SBD / SBH",
    },
    {
      stem: "Entre as duas principais técnicas bariátricas, qual costuma melhorar mais o Refluxo Gastroesofágico (DRGE) e o Diabetes Tipo 2, e qual pode agravar a DRGE?",
      options: [
        "Sleeve melhora DRGE; Bypass agrava DRGE.",
        "Bypass Gástrico em Y-de-Roux melhora DRGE e DM2; Gastrectomia Vertical (Sleeve) pode piorar/induzir DRGE.",
        "Nenhuma altera o refluxo.",
        "Banda gástrica é a técnica mais eficaz no DM2.",
      ],
      answerIndex: 1,
      explanation: "O Sleeve cria um tubo gástrico de alta pressão (piorando DRGE/esôfago de Barrett), enquanto o Y-de-Roux desvia o ácido e tem forte efeito incretínico.",
      source: "Lúcio Vilar 8ª ed.",
    },
    {
      stem: "Na aferição semiológica da circunferência abdominal, qual é a referência anatômica correta?",
      options: [
        "Sobre a crista ilíaca inferior apenas.",
        "No ponto médio entre a margem inferior do último arco costal e a borda superior da crista ilíaca, ao final de uma expiração normal.",
        "Na altura dos trocanteres femorais.",
        "Em inspiração profunda forçada.",
      ],
      answerIndex: 1,
      explanation: "Padronização OMS: ponto médio entre última costela e crista ilíaca, com fita horizontal paralela ao solo após expiração normal.",
      source: "Porto & Porto 9ª ed.",
    },
  ]);

  // ==================== NEFROLOGIA SEMANA 1 (+8 = 10) ====================
  R.registerQuizQuestions("nefrologia", 1, [
    {
      stem: "Qual segmento do néfron é o local de ação dos diuréticos de alça (furosemida) e qual transportador é inibido?",
      options: [
        "Túbulo proximal; anidrase carbônica.",
        "Ramo ascendente espesso da alça de Henle; cotransportador Na⁺-K⁺-2Cl⁻ (NKCC2).",
        "Túbulo distal; cotransportador Na⁺-Cl⁻ (NCC).",
        "Ducto coletor; canais ENaC.",
      ],
      answerIndex: 1,
      explanation: "A furosemida bloqueia o NKCC2 no ramo ascendente espesso, reduzindo a hipertonicidade medular e aumentando excreção de Na⁺, K⁺, Ca²⁺ e Mg²⁺.",
      source: "Guyton 15ª ed. / Riella 7ª ed.",
    },
    {
      stem: "Paciente com glicemia = 600 mg/dL e sódio sérico medido = 128 mEq/L apresenta pseudo-hiponatremia ou hiponatremia hipertônica translocacional. Qual é o sódio corrigido aproximado (fator de Hillier 2,4 para glicose > 400)?",
      options: ["120 mEq/L.", "140 mEq/L (128 + 2,4 × 5 = 140).", "128 mEq/L.", "152 mEq/L."],
      answerIndex: 1,
      explanation: "Para glicemias > 400 mg/dL usa-se 2,4 mEq/L por cada 100 mg/dL acima de 100 (5 × 2,4 = +12 → 128 + 12 = 140 mEq/L, ou seja, sódio real normal!).",
      source: "Riella 7ª ed.",
    },
    {
      stem: "Na hipernatremia crônica (Na⁺ = 162 mEq/L há mais de 48h), qual a velocidade máxima segura de redução do sódio em 24h e qual o risco de reduzir rápido demais?",
      options: [
        "Até 10–12 mEq/L em 24h; reduzir rápido demais causa EDEMA CEREBRAL.",
        "Até 30 mEq/L em 6h; risco de mielinólise pontina.",
        "Não há limite de velocidade na hipernatremia.",
        "Reduzir apenas com NaCl 3%.",
      ],
      answerIndex: 0,
      explanation: "Na hipernatremia crônica o cérebro gera osmóis idiogênicos; baixar o Na⁺ rapidamente puxa água para os neurônios e causa edema cerebral.",
      source: "Riella 7ª ed. / Brenner 12ª ed.",
    },
    {
      stem: "Qual alteração eletrocardiográfica é típica da HIPOCALEMIA moderada a grave?",
      options: [
        "Onda T alta e apiculada ('em tenda') e QRS largo.",
        "Achatamento/inversão de onda T, infradesnivelamento de ST e surgimento de onda U proeminente.",
        "Supra de ST difuso côncavo.",
        "Encurtamento acentuado do intervalo QT.",
      ],
      answerIndex: 1,
      explanation: "Hipocalemia achata a onda T, deprime ST e faz surgir a onda U após a T, predispondo a Torsades de Pointes.",
      source: "ECG Fácil Hampton 10ª ed. / Riella 7ª ed.",
    },
    {
      stem: "Quais medidas promovem o desvio (shift) rápido do potássio do meio extracelular para dentro das células na emergência da hipercalemia?",
      options: [
        "Gluconato de cálcio isolado.",
        "Insulina regular + Glicose (se glicemia < 250) e Beta-2 agonista inalatório (salbutamol); bicarbonato EV apenas se acidose metabólica associada.",
        "Resina de troca oral isolada.",
        "Apenas restrição dietética de banana.",
      ],
      answerIndex: 1,
      explanation: "Insulina e beta-2 ativam a bomba Na⁺/K⁺-ATPase, reduzindo o K⁺ sérico em ~0,5–1,2 mEq/L em 15–30 min.",
      source: "Riella 7ª ed. / SBN",
    },
    {
      stem: "Qual das condições abaixo cursa tipicamente com Acidose Metabólica de Ânion Gap NORMAL (Hiperclorêmica) e HIPERCALEMIA?",
      options: [
        "Cetoacidose diabética.",
        "Acidose Tubular Renal tipo 4 (hipoaldosteronismo hiporreninêmico — comum em nefropatia diabética e uso de iECA/AINE).",
        "Diarreia aguda.",
        "Intoxicação por etilenoglicol.",
      ],
      answerIndex: 1,
      explanation: "A ATR tipo 4 decorre de déficit ou resistência à aldosterona, reduzindo excreção de H⁺ e K⁺ (acidose hiperclorêmica + hipercalemia).",
      source: "Brenner & Rector 12ª ed.",
    },
    {
      stem: "Paciente com vômitos incoercíveis por estenose pilórica chega com pH = 7,54, HCO₃⁻ = 38 mEq/L, PaCO₂ = 48 mmHg e Cl⁻ urinário = 8 mEq/L. Qual o diagnóstico e o tratamento?",
      options: [
        "Acidose respiratória; intubação.",
        "Alcalose metabólica cloro-responsiva; reposição volêmica com SF 0,9% + reposição de KCl.",
        "Alcalose metabólica cloro-resistente por síndrome de Cushing.",
        "Alcalose respiratória aguda.",
      ],
      answerIndex: 1,
      explanation: "Vômitos causam perda de HCl e contração de volume com ClU < 20 mEq/L; corrige-se com SF 0,9% (cloreto permite ao rim excretar o bicarbonato em excesso) + KCl.",
      source: "Guyton 15ª ed. / Riella 7ª ed.",
    },
    {
      stem: "Por que devemos corrigir o Ânion Gap pela albumina sérica em pacientes críticos ou nefróticos?",
      options: [
        "Porque a albumina tem carga positiva.",
        "Porque a albumina é o principal ânion não mensurado; hipoalbuminemia reduz falsamente o AG (somar +2,5 mEq/L ao AG para cada 1 g/dL de albumina abaixo de 4,0).",
        "Porque a albumina eleva o sódio sérico.",
        "Não há relação entre albumina e ânion gap.",
      ],
      answerIndex: 1,
      explanation: "Sem corrigir a hipoalbuminemia, uma acidose lática com AG aumentado pode parecer ter AG normal.",
      source: "Riella 7ª ed.",
    },
  ]);

  // ==================== NEFROLOGIA SEMANA 2 (+9 = 10) ====================
  R.registerQuizQuestions("nefrologia", 2, [
    {
      stem: "Pelo KDIGO, qual redução do débito urinário já define Lesão Renal Aguda Estágio 1?",
      options: [
        "< 1,0 mL/kg/h por 2 horas.",
        "< 0,5 mL/kg/h por 6 a 12 horas.",
        "< 0,3 mL/kg/h por 2 horas.",
        "Apenas anúria total por 48 horas.",
      ],
      answerIndex: 1,
      explanation: "Estágio 1: diurese < 0,5 mL/kg/h por 6–12h; Estágio 2: ≥ 12h; Estágio 3: < 0,3 mL/kg/h por ≥ 24h ou anúria ≥ 12h.",
      source: "KDIGO AKI",
    },
    {
      stem: "Qual é o achado clássico no sedimento urinário (EAS) da Necrose Tubular Aguda (NTA)?",
      options: [
        "Cilindros hialinos raros.",
        "Cilindros granulosos pigmentados ('marrom-barrentos') e células epiteliais tubulares.",
        "Cilindros hemáticos e dismorfismo eritrocitário exclusivamente.",
        "Cristais de ácido úrico isolados.",
      ],
      answerIndex: 1,
      explanation: "Cilindros granulosos pigmentados são característicos de descamação epitelial tubular na NTA.",
      source: "Riella 7ª ed.",
    },
    {
      stem: "Qual achado no EAS sugere fortemente Glomerulonefrite (síndrome nefrítica) como causa de LRA intrínseca?",
      options: [
        "Hematúria dismórfica (> 80% acantócitos/codócitos) e cilindros hemáticos.",
        "Piúria isolada com urocultura para E. coli.",
        "FENa < 0,5%.",
        "Cilindros céreos apenas.",
      ],
      answerIndex: 0,
      explanation: "Cilindros hemáticos e dismorfismo eritrocitário confirmam origem glomerular da hematúria.",
      source: "Riella 7ª ed. / Porto & Porto",
    },
    {
      stem: "Qual é a tríade clássica da LRA pré-renal na bioquímica urinária (sem uso recente de diuréticos)?",
      options: [
        "NaU > 40, FENa > 2%, OsmU < 350.",
        "NaU < 20 mEq/L, FENa < 1%, Osmolaridade urinária > 500 mOsm/kg.",
        "NaU > 80, OsmU = 280.",
        "Glicosúria + aminoacidúria.",
      ],
      answerIndex: 1,
      explanation: "Na hipoperfusão renal sem lesão tubular, o néfron ávido por sódio e água concentra a urina (> 500 mOsm/kg) e retém sódio (NaU < 20, FENa < 1%).",
      source: "KDIGO AKI / Riella 7ª ed.",
    },
    {
      stem: "Qual exame de imagem inicial é obrigatório para afastar causa pós-renal (obstrutiva) em qualquer LRA sem etiologia óbvia?",
      options: [
        "Tomografia com contraste iodado.",
        "Ultrassonografia de rins e vias urinárias (pesquisa de hidronefrose e tamanho renal).",
        "Arteriografia renal.",
        "Cintilografia com DMSA.",
      ],
      answerIndex: 1,
      explanation: "A US renal é rápida, não nefrotóxica, detecta dilatação pielocalicial (hidronefrose) e ajuda a distinguir LRA de DRC (rins diminuídos/hiperecogênicos).",
      source: "KDIGO AKI",
    },
    {
      stem: "Qual afirmação está CORRETA sobre o uso de diuréticos de alça (furosemida) na Lesão Renal Aguda?",
      options: [
        "Aceleram a recuperação renal em todos os casos de NTA.",
        "Devem ser usados APENAS para tratar sobrecarga hídrica/congestão pulmonar em pacientes que ainda respondem com diurese; não previnem nem curam LRA.",
        "Devem ser iniciados antes da reposição volêmica na LRA pré-renal.",
        "Substituem a hemodiálise no edema agudo refratário anúrico.",
      ],
      answerIndex: 1,
      explanation: "KDIGO recomenda não usar diuréticos para prevenir ou tratar LRA, exceto para manejo de hipervolemia.",
      source: "KDIGO AKI",
    },
    {
      stem: "Qual manifestação clínica urêmica constitui indicação absoluta e imediata de hemodiálise, independente do valor isolado da creatinina?",
      options: [
        "Ureia de 95 mg/dL assintomática.",
        "Pericardite urêmica (atrito pericárdico) ou encefalopatia urêmica (flapping/rebaixamento).",
        "Naúsea leve isolada que melhorou com antiemético.",
        "Anemia com Hb 10,8 g/dL.",
      ],
      answerIndex: 1,
      explanation: "Complicações urêmicas graves (pericardite pelo risco de tamponamento, encefalopatia, sangramento urêmico) pertencem ao 'U' do mnemônico AEIOU.",
      source: "Riella 7ª ed. / SBN",
    },
    {
      stem: "Qual destas intoxicações exógenas faz parte do 'I' do AEIOU (intoxicações graves removíveis por hemodiálise)?",
      options: [
        "Paracetamol exclusivamente.",
        "Lítio, Metanol, Etilenoglicol e Salicilatos.",
        "Benzodiazepínicos (diazepam).",
        "Digoxina.",
      ],
      answerIndex: 1,
      explanation: "Moléculas pequenas, hidrossolúveis e de baixa ligação proteica (lítio, metanol, etilenoglicol, salicilato, ácido valproico) são dialisáveis.",
      source: "Riella 7ª ed.",
    },
    {
      stem: "Qual combinação medicamentosa frequente na prática ambulatorial forma o 'combo nefrotóxico triplo' ('triple whammy') precipitando LRA pré-renal/hemodinâmica?",
      options: [
        "iECA/BRA + Diurético + AINE.",
        "Metformina + Estatina + Omeprazol.",
        "Anlodipino + Levotiroxina + AAS 100 mg.",
        "Paracetamol + Dipirona + Loratadina.",
      ],
      answerIndex: 0,
      explanation: "AINE contrai a arteríola aferente, iECA/BRA dilata a eferente e o diurético reduz volemia — colapsando a pressão de filtração glomerular.",
      source: "Brenner & Rector 12ª ed.",
    },
  ]);

  // ==================== NEFROLOGIA SEMANA 3 (+9 = 10) ====================
  R.registerQuizQuestions("nefrologia", 3, [
    {
      stem: "Por quanto tempo mínimo devem persistir as alterações estruturais ou funcionais renais (TFG < 60 ou RAC ≥ 30 mg/g) para firmar o diagnóstico de DRC?",
      options: ["48 horas.", "7 dias.", "Mais de 3 meses.", "12 meses."],
      answerIndex: 2,
      explanation: "A cronicidade (> 3 meses) distingue DRC da LRA / Doença Renal Aguda (AKD).",
      source: "KDIGO 2024 CKD",
    },
    {
      stem: "Qual é a principal inovação da equação CKD-EPI 2021 recomendada pelo KDIGO 2024 para estimativa da TFG?",
      options: [
        "Inclui peso corporal e altura.",
        "Removeu o coeficiente de raça/cor da fórmula (equação race-free de creatinina ou creatinina-cistatina C).",
        "Usa apenas ureia sérica.",
        "Só se aplica a maiores de 70 anos.",
      ],
      answerIndex: 1,
      explanation: "KDIGO 2024 endossa equações sem ajuste racial (CKD-EPI 2021) para evitar vieses no diagnóstico, estadiamento e encaminhamento.",
      source: "KDIGO 2024 CKD",
    },
    {
      stem: "Como o KDIGO 2024 classifica um paciente com TFG = 38 mL/min/1,73m² e Relação Albumina/Creatinina urinária (RAC) = 450 mg/g?",
      options: ["G2 A1.", "G3a A2.", "G3b A3 (risco muito alto de progressão).", "G4 A1."],
      answerIndex: 2,
      explanation: "TFG 30–44 = G3b; RAC > 300 mg/g = A3.",
      source: "KDIGO 2024 CKD",
    },
    {
      stem: "Em um paciente com DRC e DM2, TFG = 32 mL/min/1,73m², K⁺ = 4,4 mEq/L e albuminúria residual (RAC 190 mg/g) apesar de dose máxima de losartana + dapagliflozina, qual novo pilar pode ser adicionado segundo o KDIGO 2024?",
      options: [
        "Finerenona (antagonista mineralocorticoide não esteroidal).",
        "Alopurinol.",
        "Ibuprofeno.",
        "Enalapril em associação à losartana.",
      ],
      answerIndex: 0,
      explanation: "Finerenona (FIDELIO-DKD / FIGARO-DKD) reduz progressão da DRC e eventos CV em DM2 + DRC com TFG > 25 e K⁺ normal.",
      source: "KDIGO 2024 CKD",
    },
    {
      stem: "Qual a faixa alvo de hemoglobina recomendada ao tratar anemia da DRC com agentes estimuladores da eritropoese (epoetina)?",
      options: ["7,0 – 8,5 g/dL.", "10,0 – 11,5 g/dL (evitar ultrapassar 13 g/dL).", "13,5 – 15,0 g/dL.", "16,0 g/dL."],
      answerIndex: 1,
      explanation: "Alvos > 13 g/dL aumentam eventos trombóticos, AVC e mortalidade sem ganho funcional proporcional.",
      source: "KDIGO / SBN",
    },
    {
      stem: "Qual é a primeira alteração laboratorial a se elevar precocemente no curso do Distúrbio Mineral e Ósseo da DRC (DMO-DRC), muitas vezes ainda no estágio G2–G3a?",
      options: ["Hipocalcemia grave.", "FGF-23 (fator de crescimento de fibroblastos 23).", "Fosfatase alcalina > 1.000.", "Hipercalcemia."],
      answerIndex: 1,
      explanation: "Os osteócitos elevam precocemente a secreção de FGF-23 para tentar manter a fosfatúria e suprimir a 1-alfa-hidroxilase antes da hiperfosfatemia franca.",
      source: "Riella 7ª ed.",
    },
    {
      stem: "Em paciente com DRC G4, hiperfosfatemia (P = 6,2 mg/dL) e calcificação vascular grave com cálcio sérico limítrofe alto (10,1 mg/dL), qual quelante de fósforo é preferível?",
      options: [
        "Carbonato de cálcio em dose alta.",
        "Quelante livre de cálcio (ex.: Sevelamer).",
        "Suplemento de fosfato oral.",
        "Hidróxido de alumínio contínuo indefinidamente.",
      ],
      answerIndex: 1,
      explanation: "Em pacientes com hipercalcemia ou calcificação vascular, evitar sobrecarga de cálcio optando por quelantes não cálcicos (sevelamer).",
      source: "KDIGO CKD-MBD",
    },
    {
      stem: "Por que se recomenda corrigir a acidose metabólica crônica na DRC (bicarbonato de sódio VO se HCO₃⁻ < 18–22 mEq/L)?",
      options: [
        "Para aumentar o potássio sérico.",
        "Porque a acidose crônica acelera a progressão da DRC, promove catabolismo muscular e desmineralização óssea.",
        "Para elevar a pressão arterial acima de 160/100.",
        "Não há benefício em tratar acidose na DRC.",
      ],
      answerIndex: 1,
      explanation: "A acidose metabólica crônica ativa amoniogênese/complemento tubular, acelera perda de TFG e degrada proteína muscular e matriz óssea.",
      source: "KDIGO 2024 CKD / Riella 7ª ed.",
    },
    {
      stem: "Qual situação clínica cursa com DRC avançada porém com rins de tamanho NORMAL ou AUMENTADO ao ultrassom (exceção à regra de rins contraídos)?",
      options: [
        "Nefroesclerose hipertensiva crônica.",
        "Nefropatia diabética, Doença Renal Policística, Amiloidose e Nefropatia associada ao HIV.",
        "Glomerulonefrite crônica terminal inespecífica.",
        "Pielonefrite crônica cicatricial.",
      ],
      answerIndex: 1,
      explanation: "Diabetes, policística, amiloidose, mieloma e HIV mantêm ou aumentam o volume renal mesmo em DRC avançada.",
      source: "Riella 7ª ed.",
    },
  ]);

  // ==================== NEFROLOGIA SEMANA 4 (+9 = 10 — Glomerulopatias) ====================
  R.registerQuizQuestions("nefrologia", 4, [
    {
      stem: "Qual achado no Exame Simples de Urina (EAS) confirma com maior especificidade que uma hematúria tem origem GLOMERULAR (e não urológica)?",
      options: [
        "Hemácias isomórficas associadas a coágulos macroscópicos.",
        "Dismorfismo eritrocitário (> 70–80% ou acantócitos ≥ 5%) e presença de cilindros hemáticos.",
        "Piúria isolada com cristalúria de oxalato.",
        "Bacteriúria acentuada com nitrito positivo.",
      ],
      answerIndex: 1,
      explanation: "A passagem das hemácias pela membrana basal glomerular danificada e túbulos gera acantócitos/dismorfismo e moldagem de cilindros hemáticos na luz tubular — marca registrada das síndromes nefríticas.",
      source: "Roteiro Bloco 18 / Riella 7ª ed.",
    },
    {
      stem: "Quais são os quatro critérios clássicos que definem a Síndrome Nefrótica em adultos?",
      options: [
        "Hematúria dismórfica, oligúria, HAS e C3 baixo.",
        "Proteinúria ≥ 3,5 g/24h (ou RPC ≥ 3,5 g/g), hipoalbuminemia, edema generalizado e hiperlipidemia/lipidúria.",
        "Anúria, hipercalemia e pericardite urêmica.",
        "Glicosúria normoglicêmica, aminoacidúria e fosfatúria.",
      ],
      answerIndex: 1,
      explanation: "Na síndrome nefrótica ocorre perda proteica glomerular maciça (≥ 3,5 g/24h em adultos; ≥ 50 mg/kg/dia em crianças), levando à hipoalbuminemia, anasarca e síntese hepática compensatória de lipoproteínas.",
      source: "KDIGO Glomerular / Riella 7ª ed.",
    },
    {
      stem: "Qual é o agente etiológico mais clássico da Peritonite Bacteriana Espontânea (PBE) e de infecções graves em crianças e adultos com Síndrome Nefrótica grave?",
      options: [
        "Pseudomonas aeruginosa exclusivamente.",
        "Streptococcus pneumoniae (devido à perda urinária de IgG e fatores opsonizantes do complemento).",
        "Candida albicans.",
        "Mycobacterium tuberculosis.",
      ],
      answerIndex: 1,
      explanation: "A perda urinária de imunoglobulinas (IgG) e fatores B/D da via alternativa do complemento prejudica a opsonização de bactérias encapsuladas, tornando o pneumococo o principal agente de PBE na síndrome nefrótica.",
      source: "Brenner & Rector 12ª ed. / Riella 7ª ed.",
    },
    {
      stem: "Homem de 58 anos com Síndrome Nefrótica por Nefropatia Membranosa (albumina = 1,8 g/dL) desenvolve súbita dor lombar intensa à esquerda, hematúria macroscópica, varicocele aguda à esquerda e piora rápida da função renal. Qual é a complicação mais provável?",
      options: [
        "Pielonefrite enfisematosa.",
        "Trombose de veia renal associada ao estado pró-trombótico (perda de antitrombina III e proteínas C/S).",
        "Glomerulonefrite pós-estreptocócica.",
        "Síndrome do quebra-nozes benigna.",
      ],
      answerIndex: 1,
      explanation: "A Nefropatia Membranosa é a glomerulopatia com maior risco de eventos tromboembólicos. A veia gonadal esquerda drena na veia renal esquerda — explicando a varicocele esquerda na trombose de veia renal!",
      source: "Riella 7ª ed. / KDIGO Glomerular",
    },
    {
      stem: "Menino de 5 anos apresenta edema palpebral e anasarca súbita, proteinúria = 4,8 g/24h, albumina = 1,7 g/dL, colesterol = 410 mg/dL, função renal e C3 normais, sem hematúria. Qual é a causa mais provável e a conduta inicial padrão em pediatria?",
      options: [
        "Nefropatia Membranosa; realizar biópsia renal antes de qualquer tratamento.",
        "Doença de Lesão Mínima; iniciar prova terapêutica com corticoterapia oral (prednisona/prednisolona), reservando biópsia para casos córtico-resistentes.",
        "GNPE; iniciar furosemida sem corticoide.",
        "Nefropatia por IgA; pulsoterapia com ciclofosfamida.",
      ],
      answerIndex: 1,
      explanation: "Em crianças entre 1 e 10 anos com síndrome nefrótica pura típica, ~80–90% correspondem à Doença de Lesão Mínima (fusão pedicelar à microscopia eletrônica), tratada inicialmente com corticoide sem necessidade de biópsia prévia.",
      source: "KDIGO Glomerular / Riella 7ª ed.",
    },
    {
      stem: "Jovem de 22 anos apresenta episódios recorrentes de hematúria macroscópica indolor iniciados NO MESMO DIA ou 48 horas após quadros de infecção de vias aéreas superiores (faringite viral). Pressão arterial normal e complemento sérico (C3 e C4) normais. Qual é o diagnóstico mais provável?",
      options: [
        "Glomerulonefrite Pós-Estreptocócica (GNPE).",
        "Nefropatia por IgA (Doença de Berger — hematúria sinfaringítica).",
        "Nefrite Lúpica Classe IV.",
        "Doença de Alport aguda.",
      ],
      answerIndex: 1,
      explanation: "A hematúria SINFARINGÍTICA (sem período de latência de 1–3 semanas) com complemento sérico NORMAL é a marca clássica da Nefropatia por IgA, a glomerulopatia primária mais comum no mundo.",
      source: "Roteiro Bloco 18 / KDIGO",
    },
    {
      stem: "Homem de 34 anos apresenta hemoptise franca, dispneia, infiltrados alveolares bilaterais ao Rx e elevação rápida da creatinina (1,0 → 4,8 mg/dL em 10 dias) com hematúria dismórfica e cilindros hemáticos. Biópsia renal evidencia GNRP com depósitos LINEARES de IgG na membrana basal glomerular. Qual o diagnóstico e tratamento essencial?",
      options: [
        "GNPE; hidratação vigorosa isolada.",
        "Síndrome de Goodpasture (Doença antimembrana basal glomerular); pulsoterapia com metilprednisolona + ciclofosfamida + PLASMAFÉRESE urgente.",
        "Doença de Lesão Mínima; prednisona oral em monoterapia.",
        "Nefropatia por IgA; losartana isolada.",
      ],
      answerIndex: 1,
      explanation: "Depósito linear de IgG na MBG + síndrome pulmão-rim (hemorragia alveolar + GNRP crescente) define Síndrome de Goodpasture (GNRP Tipo I). A plasmaférese é obrigatória para remover rapidamente os anticorpos anti-MBG circulantes.",
      source: "Brenner & Rector 12ª ed. / KDIGO",
    },
    {
      stem: "Qual medida farmacológica de suporte é pilar fundamental em quase todas as glomerulopatias proteinúricas crônicas (como Nefropatia por IgA, GESF e Membranosa) para reduzir a proteinúria e retardar a perda de função renal?",
      options: [
        "Anticoncepcional combinado.",
        "Bloqueio do SRAA com iECA ou BRA em dose máxima tolerada (reduz pressão intraglomerular), além de avaliação de iSGLT2.",
        "AINE diário contínuo.",
        "Diurético tiazídico em dose dobrada isolado.",
      ],
      answerIndex: 1,
      explanation: "iECA ou BRA dilatam a arteríola eferente, reduzem a hiperfiltração/pressão intraglomerular e diminuem diretamente a proteinúria e a progressão da glomeruloesclerose.",
      source: "KDIGO Glomerular / CKD 2024",
    },
    {
      stem: "Antes de indicar uma biópsia renal percutânea em paciente com suspeita de glomerulopatia crônica, qual achado ultrassonográfico constitui contraindicação clássica ao procedimento por alto risco de sangramento e baixo rendimento diagnóstico?",
      options: [
        "Rins de dimensões normais (11 cm).",
        "Rins bilateralmente contraídos/atróficos (< 8–9 cm) com perda da diferenciação córtico-medular (indicando esclerose irreversível).",
        "Discreto espessamento cortical com tamanho normal.",
        "Presença de proteinúria ≥ 3,5 g/24h.",
      ],
      answerIndex: 1,
      explanation: "Rins atróficos/contraídos (< 8–9 cm), coagulopatia não corrigida, HAS grave descontrolada, hidronefrose e infecção renal ativa contraindicam biópsia renal.",
      source: "Roteiro Bloco 18 / Riella 7ª ed.",
    },
  ]);
})(window);
