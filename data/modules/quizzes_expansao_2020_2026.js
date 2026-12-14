/**
 * quizzes_expansao_2020_2026.js — Expansão do Banco de Quizzes Temáticos (+80 questões · 5 por semana)
 *
 * Eleva cada uma das 16 semanas temáticas (Cardiologia, Pneumologia, Endocrinologia, Nefrologia)
 * de 10 para 15 questões clínicas atualizadas (total de 240 questões de quiz), baseadas nos
 * padrões de provas de residência médica (2020–2026) e validadas pelas diretrizes vigentes
 * (SBC 2025/2026, GINA/GOLD 2025, SBPT, SBD 2026, ATA, KDIGO 2024, SBN, MS Brasil).
 *
 * Estritamente compatível com ES2017.
 */
(function (global) {
  "use strict";
  var R = global.StudyRoadmap;
  if (!R || typeof R.registerQuizQuestions !== "function") return;

  // ==================== CARDIOLOGIA · SEMANA 1 (HAS) ====================
  R.registerQuizQuestions("cardiologia", 1, [
    {
      id: "qz26_cardio_w1_01",
      stem: "Homem de 47 anos sem comorbidades apresenta média de duas medidas de consultório de 128 × 82 mmHg, confirmada por MRPA de 126 × 81 mmHg. Pela Diretriz Brasileira de Hipertensão Arterial (SBC 2025), qual a classificação e a conduta inicial?",
      options: [
        "Pressão Arterial Normal; orientar retorno de rotina em 2 anos.",
        "Pré-Hipertensão; prescrever mudanças de estilo de vida intensivas e seguimento anual.",
        "HAS Estágio 1 de baixo risco; iniciar monoterapia com losartana.",
        "Hipertensão do avental branco; repetir MAPA em 30 dias.",
        "HAS Estágio 1 de risco moderado; iniciar combinação dupla."
      ],
      answerIndex: 1,
      explanation: "Na Diretriz Brasileira de HAS (SBC 2025), a faixa entre 120–139 mmHg de PAS e/ou 80–89 mmHg de PAD foi unificada como Pré-Hipertensão. A conduta inicial para baixo/moderado risco é intervenção intensiva no estilo de vida.",
      source: "ENARE 2025 · DBHA SBC 2025"
    },
    {
      id: "qz26_cardio_w1_02",
      stem: "Mulher de 39 anos com HAS há 2 anos refere episódios de fraqueza muscular e cãibras noturnas. Em uso de anlodipino 10 mg/dia e clortalidona 25 mg/dia, mantém PA = 158 × 98 mmHg e potássio sérico de 2,8 mEq/L antes mesmo de iniciar o diurético. Qual é o exame de triagem inicial para a principal suspeita de HAS secundária?",
      options: [
        "Dosagem de metanefrinas urinárias de 24 horas.",
        "Relação aldosterona plasmática / atividade plasmática de renina (RAP/APR).",
        "Polissonografia noturna completa.",
        "Dosagem de cortisol salivar à meia-noite.",
        "Angiorressonância de aorta torácica."
      ],
      answerIndex: 1,
      explanation: "Hipertensão resistente ou associada à hipocalemia espontânea (< 3,5 mEq/L) fortemente sugere hiperaldosteronismo primário. O rastreio inicial é feito com a relação aldosterona/renina plasmática.",
      source: "USP-SP 2024 · DBHA SBC 2025"
    },
    {
      id: "qz26_cardio_w1_03",
      stem: "Paciente de 63 anos com HAS Estágio 2 (PA = 166 × 98 mmHg), DM2 e albuminúria moderadamente aumentada (RAC = 110 mg/g). Segundo a SBC 2025, qual é a estratégia medicamentosa inicial preferencial e a meta pressórica?",
      options: [
        "Monoterapia com atenolol; meta < 140/90 mmHg.",
        "Combinação dupla com iECA ou BRA + bloqueador de canal de cálcio (ou tiazídico-símile); meta < 130/80 mmHg.",
        "Associação fixa de iECA + BRA; meta < 120/70 mmHg.",
        "Monoterapia com furosemida; meta < 135/85 mmHg.",
        "Clonidina associada à alfa-metildopa; meta < 140/90 mmHg."
      ],
      answerIndex: 1,
      explanation: "HAS Estágio 2 ou presença de alto risco/LOA exige terapia combinada inicial (preferencialmente em comprimido único) com iECA ou BRA (nefroproteção na albuminúria) + BCC ou tiazídico, visando meta < 130/80 mmHg. Nunca combinar iECA + BRA.",
      source: "PSU-MG 2025 · DBHA SBC 2025"
    },
    {
      id: "qz26_cardio_w1_04",
      stem: "Homem de 58 anos mantém PA = 152 × 94 mmHg em uso comprovadamente regular de losartana 100 mg/dia, anlodipino 10 mg/dia e hidroclorotiazida 25 mg/dia, com MAPA média de vigília 146 × 90 mmHg. Creatinina 1,0 mg/dL, K⁺ = 4,1 mEq/L. Qual é o 4º fármaco de primeira escolha na HAS resistente?",
      options: [
        "Hidralazina 50 mg 12/12h.",
        "Propranolol 40 mg 12/12h.",
        "Espironolactona 25 mg/dia.",
        "Clonidina 0,1 mg 12/12h.",
        "Ramipril 10 mg/dia associado à losartana."
      ],
      answerIndex: 2,
      explanation: "Após excluir pseudo-resistência (má adesão, técnica inadequada e efeito avental branco via MAPA/MRPA), a espironolactona (antagonista mineralocorticoide) é a quarta droga padrão-ouro na HAS resistente (estudo PATHWAY-2 / SBC 2025).",
      source: "UNIFESP 2024 · DBHA SBC 2025"
    },
    {
      id: "qz26_cardio_w1_05",
      stem: "Durante avaliação de rotina, paciente de 76 anos apresenta PA auscultatória de 190 × 100 mmHg, porém sem hipertrofia ventricular ao ecocardiograma, sem lesão renal ou retinopatia. Ao insuflar o manguito acima da PAS auscultatória, a artéria radial permanece palpável como um cordão rígido. Como se denomina essa manobra semiológica e qual seu significado?",
      options: [
        "Manobra de Valsalva; indica hipertensão sistólica isolada verdadeira.",
        "Manobra de Osler positiva; sugere pseudo-hipertensão por calcificação arterial.",
        "Sinal de Musset; sugere insuficiência aórtica grave.",
        "Teste de Allen positivo; contraindica punção radial.",
        "Manobra de Rivero-Carvallo; indica hipertensão pulmonar."
      ],
      answerIndex: 1,
      explanation: "A Manobra de Osler positiva (pulso radial ainda palpável após o manguito obliterar o fluxo acima da PAS) identifica rigidez arterial por aterosclerose/calcificação severa em idosos, gerando superestimação da PA (pseudo-hipertensão).",
      source: "SUS-SP 2023 · Porto & Porto 9ª ed."
    }
  ]);

  // ==================== CARDIOLOGIA · SEMANA 2 (CRISES HIPERTENSIVAS) ====================
  R.registerQuizQuestions("cardiologia", 2, [
    {
      id: "qz26_cardio_w2_01",
      stem: "Mulher de 62 anos chega ao pronto-socorro após discussão familiar com ansiedade intensa e PA = 196 × 112 mmHg. Nega dor torácica, dispneia, déficit neurológico ou alterações visuais. Exame físico cardiovascular e neurológico normais, fundoscopia sem papiledema ou hemorragias. Qual é o diagnóstico e a conduta adequada?",
      options: [
        "Emergência hipertensiva; nitroprussiato de sódio EV imediato.",
        "Pseudocrise hipertensiva; repouso em ambiente calmo, ansiólise/analgesia se necessário e reavaliação ambulatorial.",
        "Urgência hipertensiva; nifedipino sublingual 10 mg imediato.",
        "Encefalopatia hipertensiva; hidralazina EV em bolus.",
        "Pseudocrise; captopril EV em bomba de infusão."
      ],
      answerIndex: 1,
      explanation: "Sem lesão aguda de órgão-alvo (LOA) e com gatilho emocional evidente, trata-se de pseudocrise hipertensiva. Não se deve usar medicação EV nem nifedipino sublingual pelo risco de isquemia cerebral/coronariana por queda abrupta da PA.",
      source: "ENARE 2024 · SOCESP / SBC"
    },
    {
      id: "qz26_cardio_w2_02",
      stem: "Homem de 69 anos dá entrada com dor torácica dilacerante irradiada para região interescapular há 1 hora, PA = 204 × 110 mmHg em membro superior direito e 168 × 88 mmHg no esquerdo, FC = 108 bpm e sopro diastólico em foco aórtico. Qual deve ser o PRIMEIRO fármaco anti-hipertensivo administrado?",
      options: [
        "Nitroprussiato de sódio EV em bomba contínua.",
        "Hidralazina EV em bolus.",
        "Betabloqueador venoso (esmolol ou metoprolol) para reduzir FC ≤ 60 bpm.",
        "Nitroglicerina sublingual associada à furosemida.",
        "Captopril 50 mg via oral."
      ],
      answerIndex: 2,
      explanation: "Na dissecção aguda de aorta, deve-se controlar PRIMEIRO a frequência cardíaca e o estresse de cisalhamento (dP/dt) com betabloqueador EV (esmolol ou metoprolol) antes de iniciar vasodilatador (nitroprussiato), evitando taquicardia reflexa.",
      source: "USP-SP 2025 · Braunwald 13ª ed."
    },
    {
      id: "qz26_cardio_w2_03",
      stem: "Paciente de 72 anos apresenta déficit motor súbito à esquerda há 90 minutos. TC de crânio sem contraste afasta hemorragia e tem aspecto compatível com AVC isquêmico agudo em território de ACM direita. É elegível para trombólise com alteplase, mas sua PA atual é 202 × 114 mmHg. Qual o alvo pressórico obrigatório antes de iniciar o trombolítico?",
      options: [
        "Não reduzir a PA se estiver abaixo de 220 × 120 mmHg.",
        "Manter PA < 185 × 110 mmHg antes da infusão e < 180 × 105 mmHg nas primeiras 24h.",
        "Reduzir imediatamente para < 120 × 80 mmHg com nitroprussiato.",
        "Administrar nifedipino oral até atingir PAM de 70 mmHg.",
        "Aguardar 6 horas de redução espontânea antes da alteplase."
      ],
      answerIndex: 1,
      explanation: "No AVC isquêmico candidato à trombólise EV, a PA deve ser mantida rigorosamente < 185/110 mmHg antes da infusão (e < 180/105 mmHg nas 24h seguintes) para reduzir o risco de transformação hemorrágica. Só se tolera até 220/120 mmHg quando NÃO há indicação de trombólise.",
      source: "IAMSPE 2024 · SBC / AHA Stroke"
    },
    {
      id: "qz26_cardio_w2_04",
      stem: "Homem de 64 anos hipertenso chega dispneico, ortopneico, sudoreico, com estertores crepitantes até ápices pulmonares, SatO₂ = 86% e PA = 216 × 124 mmHg (Edema Agudo de Pulmão hipertensivo). Qual esquema endovenoso é preferencial além de VNI?",
      options: [
        "Betabloqueador EV em bolus + hidralazina.",
        "Nitroglicerina EV em bomba contínua + furosemida EV.",
        "Dobutamina + noradrenalina.",
        "Clonidina oral + enalaprilato isolado.",
        "Manitol EV + nifedipino sublingual."
      ],
      answerIndex: 1,
      explanation: "No edema agudo de pulmão hipertensivo, a nitroglicerina EV (venodilatadora predominante e dilatadora coronariana) associada à furosemida EV e ventilação não invasiva reduz rapidamente pré e pós-carga com alta segurança.",
      source: "UNESP 2024 · SOCESP"
    },
    {
      id: "qz26_cardio_w2_05",
      stem: "Gestante com 33 semanas dá entrada com cefaleia frontal intensa, escotomas cintilantes, epigastralgia e PA = 174 × 114 mmHg em duas medidas. Qual a combinação medicamentosa prioritária imediata?",
      options: [
        "Nitroprussiato de sódio + losartana.",
        "Hidralazina EV (anti-hipertensivo) + Sulfato de Magnésio (prevenção de eclâmpsia).",
        "Enalapril EV + diazepam.",
        "Furosemida EV + fenitoína.",
        "Metildopa isolada e alta para acompanhamento ambulatorial."
      ],
      answerIndex: 1,
      explanation: "Pré-eclâmpsia com sinais de gravidade (PAS ≥ 160 ou PAD ≥ 110 + sintomas premonitórios) exige controle pressórico seguro na gestação (hidralazina EV ou nifedipino VO) e Sulfato de Magnésio EV para neuroproteção/prevenção de convulsões. iECA e BRA são contraindicados na gestação.",
      source: "PSU-MG 2024 · MS Brasil / FEBRASGO"
    }
  ]);

  // ==================== CARDIOLOGIA · SEMANA 3 (DAC / SCA / ECG) ====================
  R.registerQuizQuestions("cardiologia", 3, [
    {
      id: "qz26_cardio_w3_01",
      stem: "Homem de 59 anos com dor torácica típica há 50 minutos apresenta supra de ST de 3 mm em DII, DIII e aVF, com infra de ST em V1–V2. Foi solicitada derivação V3R–V4R que mostrou supra de ST de 1,5 mm. Além de AAS e ticagrelor/clopidogrel, qual medicação deve ser EVITADA pela alta probabilidade de choque?",
      options: [
        "Heparina não fracionada.",
        "Atorvastatina em alta potência.",
        "Nitratos (dinitrato de isossorbida / nitroglicerina) e morfina.",
        "Cloreto de sódio 0,9% se hipotensão com pulmões limpos.",
        "Clopidogrel em dose de ataque."
      ],
      answerIndex: 2,
      explanation: "O infarto inferior (DII, DIII, aVF) associado a supra em V3R–V4R indica acometimento do ventrículo direito (IAM de VD). O débito do VD é estritamente dependente da pré-carga; venodilatadores como nitratos e morfina podem desencadear hipotensão refratária.",
      source: "SUS-SP 2025 · SBC SCA"
    },
    {
      id: "qz26_cardio_w3_02",
      stem: "Paciente em UPA interiorana sem hemodinâmica chega com dor torácica típica há 2 horas e supra de ST anterior extenso (V1–V5). O hospital de referência com angioplastia primária fica a 3 horas de ambulância. Sem contraindicações ao fibrinolítico, qual a meta de reperfusão correta?",
      options: [
        "Transferir imediatamente sem trombólise para tentar angioplastia primária em 180 minutos.",
        "Administrar fibrinolítico na UPA (tempo porta-agulha ≤ 30 min) e transferir em estratégia fármaco-invasiva (cateterismo em 2–24h).",
        "Aguardar resultado de troponina quantitativa antes de decidir.",
        "Realizar apenas anticoagulação plena por 48 horas antes do cateterismo.",
        "Administrar metade da dose de tenecteplase e observar ECG após 4 horas."
      ],
      answerIndex: 1,
      explanation: "Quando o tempo estimado primeiro contato médico-balão excede 120 minutos e o paciente apresenta < 12h de dor sem contraindicações, indica-se fibrinólise imediata (alvo porta-agulha ≤ 10–30 min) seguida de transferência para cineangiocoronariografia em 2–24h.",
      source: "ENARE 2024 · SBC IAMCSST"
    },
    {
      id: "qz26_cardio_w3_03",
      stem: "Homem de 55 anos procurou emergência após episódio de angina em repouso que cedeu espontaneamente. No momento sem dor, o ECG revela ondas T profundamente invertidas e simétricas em V2 e V3 com segmento ST isoelétrico. Qual é o significado desse achado eletrocardiográfico?",
      options: [
        "Pericardite aguda em fase tardia.",
        "Síndrome de Wellens (suboclusão crítica proximal da artéria descendente anterior — risco de IAM extenso).",
        "Bloqueio divisional anterossuperior benigno.",
        "Sobrecarga atrial esquerda isolada.",
        "Hipercalemia leve assintomática."
      ],
      answerIndex: 1,
      explanation: "O padrão de Wellens (ondas T bifásicas ou profundamente invertidas e simétricas em V2–V3 após resolução da dor) é um equivalente de alto risco de estenose crítica proximal da DA. Contraindica teste ergométrico pelo risco de infarto anterior maciço.",
      source: "HCPA 2024 · Hampton 10ª ed."
    },
    {
      id: "qz26_cardio_w3_04",
      stem: "Pela Diretriz de Síndrome Coronariana Crônica (SBC 2025), em paciente com DAC crônica estável, FEVE 58%, angina CCS II e DM2 associado, qual dupla de fármacos demonstrou redução comprovada de eventos cardiovasculares maiores além do AAS?",
      options: [
        "Nitrato de ação prolongada + ivabradina isolados.",
        "Estatina de alta potência (meta LDL-c < 50 mg/dL) + inibidor de SGLT2 (ou iECA se HAS/DRC).",
        "Trimetazidina + ácido acetilsalicílico apenas.",
        "Digoxina + bloqueador de canal de cálcio di-hidropiridínico.",
        "Clopidogrel isolado sem estatina se LDL basal < 110 mg/dL."
      ],
      answerIndex: 1,
      explanation: "Na DAC crônica (muito alto risco cardiovascular), a meta de LDL-c é < 50 mg/dL com estatina de alta potência (ex.: rosuvastatina/atorvastatina), associada à terapia anti-isquêmica e cardioprotetores (iSGLT2 no DM2, iECA/BRA se HAS/IC/DRC). Nitratos melhoram sintomas, mas não reduzem mortalidade.",
      source: "UNIFESP 2025 · SBC SCC 2025"
    },
    {
      id: "qz26_cardio_w3_05",
      stem: "Na leitura fisiológica do ECG normal (Hampton / SBC), uma deflexão positiva em DII com duração < 120 ms e amplitude < 2,5 mm que antecede cada complexo QRS representa fisiologicamente:",
      options: [
        "Repolarização lenta dos músculos papilares.",
        "Despolarização atrial sequencial (átrio direito seguido do átrio esquerdo).",
        "Retardo fisiológico dentro do feixe de His.",
        "Despolarização inicial do septo interventricular da direita para a esquerda.",
        "Repolarização ventricular precoce."
      ],
      answerIndex: 1,
      explanation: "A onda P traduz a despolarização atrial originada no nó sinoatrial (primeira metade AD, segunda metade AE), sendo habitualmente positiva em DI, DII e aVF e negativa em aVR.",
      source: "Revalida INEP · Hampton ECG Fácil 10ª ed."
    }
  ]);

  // ==================== CARDIOLOGIA · SEMANA 4 (INSUFICIÊNCIA CARDÍACA) ====================
  R.registerQuizQuestions("cardiologia", 4, [
    {
      id: "qz26_cardio_w4_01",
      stem: "Homem de 65 anos com miocardiopatia dilatada e FEVE = 32%, classe funcional NYHA II, sem edema ou ortopneia. Usa enalapril 20 mg/dia e carvedilol 25 mg 12/12h, PA = 122 × 76 mmHg, FC = 62 bpm, K⁺ = 4,4 mEq/L, TFGe = 54 mL/min. Para completar os 4 pilares modificadores de prognóstico na ICFEr, deve-se associar:",
      options: [
        "Digoxina + furosemida em dose fixa.",
        "Espironolactona (antagonista mineralocorticoide) + inibidor de SGLT2 (dapagliflozina ou empagliflozina), considerando trocar iECA por sacubitril-valsartana.",
        "Anlodipino + hidroclorotiazida.",
        "Nitrato + hidralazina em substituição ao betabloqueador.",
        "Ivabradina + amiodarona profilática."
      ],
      answerIndex: 1,
      explanation: "Os 4 pilares da ICFEr com redução comprovada de mortalidade são: (1) iECA/INRA (sacubitril-valsartana), (2) betabloqueador (carvedilol/bisoprolol/succinato de metoprolol), (3) antagonista mineralocorticoide (espironolactona) e (4) iSGLT2 (dapagliflozina/empagliflozina).",
      source: "ENARE 2025 · Diretriz SBC IC 2026"
    },
    {
      id: "qz26_cardio_w4_02",
      stem: "Ao substituir enalapril por sacubitril-valsartana (INRA) em paciente com ICFEr sintomática, qual intervalo mínimo de segurança (washout) deve ser respeitado entre a última dose do iECA e a primeira do INRA?",
      options: [
        "Não há necessidade de intervalo; iniciar na próxima tomada.",
        "Pelo menos 36 horas, devido ao risco de angioedema grave por acúmulo de bradicinina.",
        "7 dias completos sem bloqueio do SRAA.",
        "6 horas após administração de anti-histamínico.",
        "14 dias de suspensão prévia."
      ],
      answerIndex: 1,
      explanation: "Como o sacubitril inibe a neprilisina (que degrada peptídeos natriuréticos e bradicinina) e o iECA bloqueia a degradação de bradicinina pela ECA, a sobreposição provoca angioedema grave; exige-se washout mínimo de 36 horas ao trocar de iECA para INRA.",
      source: "PSU-MG 2024 · SBC IC"
    },
    {
      id: "qz26_cardio_w4_03",
      stem: "Mulher de 74 anos hipertensa e obesa apresenta dispneia aos esforços, ortopneia eventual, BNP elevado (420 pg/mL) e ecocardiograma com FEVE = 58%, hipertrofia concêntrica do VE e disfunção diastólica grau II. Qual classe farmacológica reduz hospitalizações por IC e eventos nesse cenário de ICFEp?",
      options: [
        "Digoxina em dose plena.",
        "Inibidores de SGLT2 (empagliflozina ou dapagliflozina), associados a diuréticos se congestão e controle rigoroso da PA.",
        "Dobutamina intermitente ambulatorial.",
        "Verapamil associado à ivabradina como terapia exclusiva.",
        "Clopidogrel em monoterapia."
      ],
      answerIndex: 1,
      explanation: "Nos ensaios EMPEROR-Preserved e DELIVER (incorporados nas diretrizes SBC/ESC), os iSGLT2 mostraram redução significativa de hospitalizações e desfecho composto na IC com FEVE preservada (> 50%), tornando-se recomendação Classe I (além da finerenona como nova evidência em ICFEp/ICFElr).",
      source: "USP-SP 2025 · SBC / ESC IC"
    },
    {
      id: "qz26_cardio_w4_04",
      stem: "Paciente com IC crônica chega ao PS com dispneia em repouso, B3 audível, estase jugular e crepitações bibasais, porém extremidades quentes, enchimento capilar < 2s e PA = 134 × 82 mmHg. Qual o perfil clínico-hemodinâmico de Stevenson e a conduta inicial?",
      options: [
        "Perfil L (frio e seco); hidratação vigorosa.",
        "Perfil C (frio e úmido); noradrenalina + dobutamina.",
        "Perfil B (quente e úmido); diurético de alça EV (furosemida) e vasodilatador se PA permitir.",
        "Perfil A (quente e seco); apenas ajuste ambulatorial.",
        "Perfil B; suspensão imediata de todos os fármacos orais e infusão de dopamina."
      ],
      answerIndex: 2,
      explanation: "Extremidades bem perfundidas ('quente') + sinais claros de congestão ('úmido') definem o Perfil B, o mais frequente na emergência. O tratamento visa descongestão rápida com furosemida EV + vasodilatador (nitroglicerina ou iECA/nitrato), mantendo perfusão.",
      source: "SES-RJ 2024 · SBC IC Aguda"
    },
    {
      id: "qz26_cardio_w4_05",
      stem: "Paciente em perfil C (extremidades frias, lactato elevado, oligúria e congestão pulmonar) dá entrada em choque cardiogênico com PA = 98 × 60 mmHg e já fazia uso crônico de carvedilol em dose máxima. Qual inotrópico tende a manter eficácia mesmo na presença de betabloqueio crônico?",
      options: [
        "Propranolol venoso.",
        "Milrinona ou levosimendana (atuam independentemente de receptores beta-adrenérgicos).",
        "Dobutamina em dose mínima (única opção se betabloqueado).",
        "Adrenalina intramuscular.",
        "Verapamil EV."
      ],
      answerIndex: 1,
      explanation: "Milrinona (inibidor da fosfodiesterase-3) e levosimendana (sensibilizador de cálcio) geram inotropismo e vasodilatação por vias independentes dos receptores beta-adrenérgicos, preservando efeito em pacientes previamente betabloqueados (desde que a PA suporte vasodilatação).",
      source: "UNICAMP 2024 · Braunwald 13ª ed."
    }
  ]);

  // ==================== PNEUMOLOGIA · SEMANA 1 (ASMA) ====================
  R.registerQuizQuestions("pneumologia", 1, [
    {
      id: "qz26_pneumo_w1_01",
      stem: "Jovem de 23 anos apresenta sibilância e dispneia leve 2 vezes por mês, sem despertares noturnos, com espirometria basal normal e prova broncodilatadora positiva (↑ VEF1 14% e +260 mL). Pela GINA 2024/2025 e SBPT, qual é a terapia preferencial (Trilha 1)?",
      options: [
        "Salbutamol isolado sob demanda (SABA SOS).",
        "Associação budesonida + formoterol (corticoide inalatório + LABA de início rápido) em dose baixa sob demanda.",
        "Montelucaste oral isolado à noite.",
        "Tiotrópio em monoterapia.",
        "Prednisona 20 mg/dia contínua."
      ],
      answerIndex: 1,
      explanation: "A GINA não recomenda mais monoterapia com SABA na Etapa 1. A Trilha 1 preferencial usa CI + formoterol sob demanda desde as etapas iniciais (1 e 2), reduzindo drasticamente o risco de exacerbações graves.",
      source: "ENARE 2025 · GINA 2025 / SBPT"
    },
    {
      id: "qz26_pneumo_w1_02",
      stem: "Padeiro de 36 anos desenvolve sibilância e tosse seca durante a jornada de trabalho na padaria, com melhora nítida nos fins de semana e férias. Qual exame funcional simples confirma objetivamente a relação causal ocupacional antes de definir afastamento?",
      options: [
        "Broncoscopia com biópsia transbrônquica.",
        "Monitorização seriada do Pico de Fluxo Expiratório (PFE) durante períodos de trabalho e afastamento (pelo menos 2 semanas em cada).",
        "Gasometria arterial em repouso.",
        "Cintilografia pulmonar ventilação-perfusão.",
        "Espirometria única apenas em um domingo."
      ],
      answerIndex: 1,
      explanation: "Na asma ocupacional relacionada ao trabalho (por sensibilizantes como farinha de trigo), a medição seriada do PFE (4×/dia) comparando semanas de exposição laboral e semanas de afastamento documenta objetivamente a piora associada ao trabalho.",
      source: "USP-SP 2024 · SBPT Asma"
    },
    {
      id: "qz26_pneumo_w1_03",
      stem: "Mulher de 41 anos chega ao PS em crise asmática grave: fala frases entrecortadas, FR = 32 irpm, FC = 124 bpm, PFE = 40% do previsto, SatO₂ = 88% em ar ambiente. Além de O₂ suplementar, SABA inalatório em doses repetidas, brometo de ipratrópio e corticoide sistêmico precoce, não houve melhora na 1ª hora. Qual medida adjuvante tem forte recomendação nessa crise refratária?",
      options: [
        "Teofilina EV em dose de ataque.",
        "Sulfato de magnésio 2 g EV em 20 minutos.",
        "Intubação orotraqueal imediata mesmo com paciente lúcida e estável.",
        "Antibioticoterapia empírica com ceftriaxona + azitromicina de rotina.",
        "Fisioterapia respiratória vigorosa com tapotagem."
      ],
      answerIndex: 1,
      explanation: "Na crise grave de asma refratária à primeira hora de broncodilatação otimizada + corticoide sistêmico, o sulfato de magnésio EV (2 g em 20 min) promove broncodilatação adicional pelo bloqueio de canais de cálcio na musculatura brônquica e reduz necessidade de internação/IOT.",
      source: "SUS-SP 2024 · GINA 2025"
    },
    {
      id: "qz26_pneumo_w1_04",
      stem: "Homem de 44 anos com asma grave não controlada mesmo em Etapa 5 (dose alta de CI + LABA + LAMA, boa técnica inalatória e adesão confirmadas) apresenta eosinófilos sanguíneos = 520 células/µL e 4 exacerbações com corticoide oral no último ano, sem IgE específica para alérgenos perenes. Qual classe de imunobiológico atua diretamente nesse fenótipo eosinofílico T2 alto?",
      options: [
        "Anticorpo anti-TNF-alfa (infliximabe).",
        "Anti-IL-5 / anti-receptor de IL-5 (mepolizumabe, reslizumabe ou benralizumabe) ou anti-IL-4R (dupilumabe).",
        "Macrolídeo EV contínuo por 12 semanas.",
        "Anticorpo anti-CD20 (rituximabe).",
        "Imunoglobulina humana hiperimune."
      ],
      answerIndex: 1,
      explanation: "A asma grave com fenótipo T2 alto eosinofílico (eosinófilos ≥ 150–300/µL) responde a biológicos direcionados à via IL-5/IL-5R (mepolizumabe, benralizumabe) ou IL-4/IL-13 (dupilumabe) ou TSLP (tezepelumabe), poupando corticoide sistêmico.",
      source: "UNIFESP 2025 · SBPT Asma Grave"
    },
    {
      id: "qz26_pneumo_w1_05",
      stem: "Ao avaliar o controle dos sintomas da asma nas últimas 4 semanas no ambulatório (questionário GINA), um paciente relata sintomas diurnos 1 vez/semana, uso de resgate 1 vez/semana, nenhuma limitação de atividades e nenhum despertar noturno. Sua asma está classificada como:",
      options: [
        "Não controlada.",
        "Parcialmente controlada.",
        "Bem controlada (0 pontos no escore GINA).",
        "Asma de difícil controle.",
        "Em remissão completa definitiva sem necessidade de seguimento."
      ],
      answerIndex: 2,
      explanation: "Os 4 critérios GINA nas últimas 4 semanas são: sintomas diurnos > 2×/sem, uso de resgate > 2×/sem (SABA ou alívio sintomático), qualquer despertar noturno e qualquer limitação de atividades. Com 0 respostas positivas, a asma está bem controlada.",
      source: "AMRIGS 2024 · GINA 2025"
    }
  ]);

  // ==================== PNEUMOLOGIA · SEMANA 2 (DPOC & ESPIROMETRIA) ====================
  R.registerQuizQuestions("pneumologia", 2, [
    {
      id: "qz26_pneumo_w2_01",
      stem: "Tabagista de 45 anos-maço com dispneia aos esforços realiza espirometria. Após broncodilatador, apresenta VEF1/CVF = 0,61 e VEF1 = 54% do previsto. Como se classificam o distúrbio ventilatório e o grau de limitação ao fluxo aéreo pelo GOLD 2025?",
      options: [
        "Distúrbio restritivo; GOLD 1.",
        "Distúrbio ventilatório obstrutivo (VEF1/CVF < 0,70 pós-BD); GOLD 2 (moderado: VEF1 50–79%).",
        "Espirometria normal; bronquite crônica simples.",
        "Distúrbio obstrutivo; GOLD 3 (grave).",
        "Distúrbio misto incompatível com DPOC."
      ],
      answerIndex: 1,
      explanation: "O critério espirométrico indispensável de DPOC é relação VEF1/CVF < 0,70 após broncodilatador. A gravidade da obstrução pelo VEF1 pós-BD segue: GOLD 1 (≥80%), GOLD 2 (50–79%), GOLD 3 (30–49%) e GOLD 4 (<30%).",
      source: "ENARE 2024 · GOLD 2025"
    },
    {
      id: "qz26_pneumo_w2_02",
      stem: "Homem de 67 anos com DPOC apresenta CAT = 16 pontos e teve 2 exacerbações moderadas tratadas com corticoide oral no último ano (sem internação). Hemograma atual mostra eosinófilos = 340 células/µL. Pela classificação GOLD ABE (2025), qual o grupo e o esquema inalatório inicial recomendado?",
      options: [
        "Grupo B; apenas SABA SOS.",
        "Grupo E; terapia dupla LABA + LAMA, devendo considerar terapia tripla (LABA + LAMA + CI) devido a eosinófilos ≥ 300 células/µL.",
        "Grupo C; LABA + corticoide inalatório isolado.",
        "Grupo A; LAMA isolado sem orientar cessação do tabagismo.",
        "Grupo D; teofilina oral + corticoide oral contínuo."
      ],
      answerIndex: 1,
      explanation: "Na classificação GOLD atualizada (ABE), ≥ 2 exacerbações moderadas ou ≥ 1 hospitalização já coloca o paciente no Grupo E (independentemente de mMRC/CAT). A base é LABA + LAMA, indicando-se LABA + LAMA + CI (tripla) quando eosinófilos ≥ 300/µL.",
      source: "USP-SP 2025 · GOLD 2025"
    },
    {
      id: "qz26_pneumo_w2_03",
      stem: "Paciente com DPOC exacerbada chega sonolento porém despertável e colaborativo, com gasometria arterial em O₂ a 2 L/min: pH = 7,28, PaCO₂ = 68 mmHg, HCO₃⁻ = 31 mEq/L, PaO₂ = 62 mmHg. Qual é a intervenção ventilatória com maior nível de evidência para evitar intubação e reduzir mortalidade?",
      options: [
        "Aumentar cateter nasal de O₂ para 10 L/min visando SatO₂ = 100%.",
        "Iniciar Ventilação Mecânica Não Invasiva (VNI — BiPAP) imediata, mantendo alvo de SatO₂ entre 88–92%.",
        "Bicarbonato de sódio EV para corrigir pH para 7,45.",
        "Sedação com midazolam + intubação eletiva imediata mesmo colaborativo.",
        "Aguardar 6 horas de nebulização antes de definir suporte ventilatório."
      ],
      answerIndex: 1,
      explanation: "Acidose respiratória aguda na exacerbação de DPOC (pH < 7,35 e PaCO₂ ≥ 45 mmHg) sem contraindicações à máscara é indicação absoluta (Classe I) de VNI (BiPAP), aliada a O₂ titulado para SatO₂ 88–92% (evitar hiperóxia e efeito Haldane/piora da hipercapnia).",
      source: "PSU-MG 2025 · GOLD 2025 / SBPT"
    },
    {
      id: "qz26_pneumo_w2_04",
      stem: "Entre as medidas não farmacológicas/terapêuticas em pacientes estáveis com DPOC avançado, qual par comprovadamente aumenta a sobrevida (reduz mortalidade)?",
      options: [
        "Antibioticoterapia profilática contínua com amoxicilina + fisioterapia torácica isolada.",
        "Cessação do tabagismo + Oxigenoterapia Domiciliar Prolongada (≥ 15h/dia quando PaO₂ ≤ 55 mmHg ou ≤ 59 mmHg com cor pulmonale/policitemia).",
        "Corticoide inalatório em dose máxima + metilxantina.",
        "Broncodilatador de curta duração horário + mucolítico.",
        "Corticoterapia oral em dias alternados."
      ],
      answerIndex: 1,
      explanation: "Na DPOC, cessar o tabagismo (desacelera o declínio do VEF1) e instituir oxigenoterapia domiciliar prolongada (≥ 15 h/dia nos critérios estritos de hipoxemia crônica) são intervenções clássicas com redução comprovada de mortalidade.",
      source: "SUS-SP 2024 · GOLD 2025 / Murray & Nadel"
    },
    {
      id: "qz26_pneumo_w2_05",
      stem: "Na orientação prática dos dispositivos inalatórios ao paciente, qual diferença técnica é crucial entre o inalador pressurizado dosimetrado (pMDI / 'bombinha') e o inalador de pó seco (DPI, ex.: Turbuhaler/Diskus/Aerolizer)?",
      options: [
        "O pMDI exige inspiração muito rápida e forçada, enquanto o DPI exige inspiração lenta.",
        "O pMDI exige inspiração LENTA e profunda com pausa inspiratória de 10s (ou uso com espaçador); o DPI exige inspiração RÁPIDA e vigorosa para desagregar o pó.",
        "Ambos precisam obrigatoriamente de espaçador valvulado para funcionar.",
        "Não é necessário enxaguar a boca após usar DPI contendo corticoide.",
        "No DPI, o jato sai automaticamente por propelente hidrofluoralcano."
      ],
      answerIndex: 1,
      explanation: "Erros de técnica são causa líder de falha terapêutica: pMDI (propelente gera aerossol) requer disparo coordenado e fluxo inspiratório LENTO e profundo (preferencialmente com espaçador); DPI depende da força inspiratória do paciente, exigindo inalação RÁPIDA e profunda desde o início.",
      source: "HCPA 2025 · SBPT Dispositivos Inalatórios"
    }
  ]);

  // ==================== PNEUMOLOGIA · SEMANA 3 (PNEUMONIAS) ====================
  R.registerQuizQuestions("pneumologia", 3, [
    {
      id: "qz26_pneumo_w3_01",
      stem: "Mulher de 32 anos previamente hígida procura UBS com febre de 38,6°C, tosse produtiva há 3 dias e consolidação em base direita no Rx de tórax. Lúcida, orientada, FR = 18 irpm, PA = 118 × 74 mmHg, SatO₂ = 97% em ar ambiente. Sem comorbidades nem uso recente de ATB. Qual o escore CURB-65/CRB-65 e o esquema ambulatorial de 1ª escolha?",
      options: [
        "CRB-65 = 2; internar e iniciar ceftriaxona + azitromicina.",
        "CRB-65 = 0; tratamento ambulatorial com amoxicilina (ou macrolídeo/doxiciclina conforme perfil local).",
        "CRB-65 = 1; internar obrigatoriamente em enfermaria por 7 dias.",
        "CRB-65 = 0; levofloxacino EV ambulatorial obrigatório.",
        "CRB-65 = 3; encaminhar à UTI."
      ],
      answerIndex: 1,
      explanation: "Paciente < 65 anos, orientada, FR < 30 irpm, PA normal e boa oxigenação tem CRB-65 = 0, podendo ser tratada ambulatorialmente com amoxicilina (cobre o agente mais comum, S. pneumoniae) ou macrolídeo/doxiciclina.",
      source: "ENARE 2024 · SBPT PAC"
    },
    {
      id: "qz26_pneumo_w3_02",
      stem: "Homem de 70 anos internado em enfermaria por pneumonia adquirida na comunidade (CURB-65 = 3) apresenta melhora clínica parcial, mas volta a ter febre no 4º dia de ceftriaxona + azitromicina. Novo Rx revela derrame pleural moderado à direita. Toracocentese: líquido turvo, pH = 7,08, glicose = 28 mg/dL, LDH = 1.480 U/L. Qual é o diagnóstico e a conduta imprescindível?",
      options: [
        "Derrame parapneumônico simples; manter apenas antibiótico.",
        "Derrame parapneumônico complicado / empiema; drenagem pleural em selo d'água imediata além da adequação antimicrobiana.",
        "Transudato por hiper-hidratação; prescrever furosemida EV.",
        "Derrame por tuberculose; suspender antibióticos e iniciar RHZE empírico.",
        "Hemotórax iatrogênico; observar por 72 horas."
      ],
      answerIndex: 1,
      explanation: "Derrame pleural parapneumônico com aspecto turvo/purulento, pH < 7,20, glicose < 40–60 mg/dL ou LDH > 1.000 U/L caracteriza derrame complicado/empiema, exigindo drenagem torácica imediata além de antibioticoterapia.",
      source: "USP-SP 2024 · SBPT / Light"
    },
    {
      id: "qz26_pneumo_w3_03",
      stem: "Jovem de 26 anos inicia quadro progressivo há 10 dias com tosse seca persistente, odinofagia, miringite bolhosa (dor otológica com vesículas na membrana timpânica), mialgia leve e infiltrado intersticial bilateral mais exuberante no Rx do que na ausculta pulmonar ('dissociação clínico-radiológica'). Qual é o agente etiológico típico e o tratamento mais indicado?",
      options: [
        "Streptococcus pneumoniae; amoxicilina.",
        "Mycoplasma pneumoniae; macrolídeo (ex.: azitromicina) ou doxiciclina.",
        "Pseudomonas aeruginosa; piperacilina-tazobactam.",
        "Klebsiella pneumoniae; cefepime.",
        "Aspergillus fumigatus; voriconazol."
      ],
      answerIndex: 1,
      explanation: "Mycoplasma pneumoniae causa pneumonia atípica clássica em adultos jovens, com pródromos de via aérea superior, miringite bolhosa e dissociação clínico-radiológica. Por não possuir parede celular, beta-lactâmicos são ineficazes — tratamos com macrolídeo, doxiciclina ou quinolona respiratória.",
      source: "SUS-SP 2023 · Cecil 27ª ed."
    },
    {
      id: "qz26_pneumo_w3_04",
      stem: "Paciente com PAC grave internado em UTI evolui com boa estabilidade após 48h de ceftriaxona EV + azitromicina EV. Qual estratégia tem evidência para reduzir custo, flebite e permanência hospitalar sem aumentar mortalidade?",
      options: [
        "Manter ambos antibióticos venosos por no mínimo 21 dias.",
        "Terapia sequencial precoce (transição EV → VO assim que houver estabilidade clínica, melhora da tosse/febre e tolerância gastrointestinal).",
        "Trocar por vancomicina EV isolada na UTI.",
        "Suspender completamente os antibióticos após 48 horas.",
        "Adicionar anfotericina B profilática."
      ],
      answerIndex: 1,
      explanation: "A transição precoce da via EV para VO (switch therapy) ao atingir estabilidade hemodinâmica, apirexia ≥ 24h e capacidade de ingesta reduz complicações de acesso venoso e tempo de internação com segurança equivalente.",
      source: "IAMSPE 2024 · SBPT PAC"
    },
    {
      id: "qz26_pneumo_w3_05",
      stem: "Gestante no 3º trimestre apresenta febre alta de início súbito, mialgia intensa, tosse seca e taquipneia (FR = 26 irpm, SatO₂ = 94%) durante surto sazonal de síndrome respiratória aguda grave (SRAG). Qual antiviral deve ser iniciado empiricamente nas primeiras 48 horas (ou mesmo após, na SRAG)?",
      options: [
        "Aciclovir oral por 5 dias.",
        "Oseltamivir 75 mg VO 12/12h por 5 dias.",
        "Ganciclovir EV.",
        "Ivermectina em dose única.",
        "Oseltamivir é contraindicado durante toda a gestação."
      ],
      answerIndex: 1,
      explanation: "Gestantes são grupo de altíssimo risco para influenza grave. O oseltamivir deve ser iniciado precocemente na síndrome gripal em grupos de risco e obrigatoriamente em qualquer caso de SRAG, independentemente de confirmação laboratorial prévia.",
      source: "ENARE 2024 · Ministério da Saúde SRAG"
    }
  ]);

  // ==================== PNEUMOLOGIA · SEMANA 4 (TUBERCULOSE) ====================
  R.registerQuizQuestions("pneumologia", 4, [
    {
      id: "qz26_pneumo_w4_01",
      stem: "Homem de 34 anos procura UPA com tosse produtiva há 4 semanas, febre vespertina, sudorese noturna e perda de 6 kg. Rx de tórax mostra cavitação em ápice direito. Qual é a recomendação diagnóstica inicial prioritária do Ministério da Saúde na suspeita de TB pulmonar?",
      options: [
        "Iniciar esquema RHZE sem coletar escarro e solicitar PPD após 15 dias.",
        "Coletar duas amostras de escarro para Teste Rápido Molecular para TB (TRM-TB / Xpert MTB/RIF Ultra) + cultura com teste de sensibilidade.",
        "Solicitar apenas sorologia IgG/IgM para micobactérias.",
        "Realizar biópsia pulmonar a céu aberto de imediato.",
        "Aguardar resultado da cultura líquida (42 dias) antes de iniciar tratamento."
      ],
      answerIndex: 1,
      explanation: "O TRM-TB (GeneXpert) possui sensibilidade superior à baciloscopia e detecta simultaneamente resistência à rifampicina em ~2 horas. Deve ser acompanhado de cultura para confirmação e teste de sensibilidade aos fármacos.",
      source: "ENARE 2025 · MS Manual TB"
    },
    {
      id: "qz26_pneumo_w4_02",
      stem: "Paciente diagnosticado com tuberculose meningoencefálica (sem resistência à rifampicina) inicia tratamento. Qual ajuste de duração e terapia adjuvante é obrigatório segundo o protocolo brasileiro?",
      options: [
        "Esquema padrão de 6 meses (2RHZE / 4RH) sem corticoide.",
        "Esquema estendido para 12 meses (2 meses de RHZE + 10 meses de RH) associado a corticosteroide sistêmico nas primeiras 4–8 semanas.",
        "Esquema reduzido de 4 meses apenas com rifampicina e isoniazida.",
        "Substituição do etambutol por vancomicina EV.",
        "Uso exclusivo de pirazinamida + estreptomicina."
      ],
      answerIndex: 1,
      explanation: "Na forma meningoencefálica (e na osteoarticular), a fase de manutenção com RH é estendida de 4 para 10 meses (total = 12 meses), e associa-se prednisona ou dexametasona nas primeiras semanas para reduzir sequelas neurológicas e mortalidade.",
      source: "PSU-MG 2024 · MS Brasil TB"
    },
    {
      id: "qz26_pneumo_w4_03",
      stem: "Criança de 4 anos assintomática, vacinada com BCG ao nascer, é contato intradomiciliar de pai com TB pulmonar bacilífera. Rx de tórax da criança está normal e a Prova Tuberculínica (PT/PPD) resultou em 7 mm. Qual é a conduta para Infecção Latente pelo M. tuberculosis (ILTB)?",
      options: [
        "Não tratar por ter sido vacinada com BCG ao nascer (PPD 7 mm é efeito vacinal).",
        "Indicar tratamento de ILTB (ex.: isoniazida 6–9 meses ou esquema 3HP se elegível), pois em contatos com PT ≥ 5 mm após descartar TB ativa o benefício supera eventual reação vacinal.",
        "Iniciar esquema completo 2RHZE/4RH imediatamente.",
        "Repetir BCG imediatamente e observar por 1 ano.",
        "Fazer tomografia de tórax mensal sem profilaxia."
      ],
      answerIndex: 1,
      explanation: "Pelo protocolo do Ministério da Saúde, contatos de pacientes bacilíferos (especialmente crianças < 5 anos) com PT ≥ 5 mm (independentemente de cicatriz de BCG!) têm indicação formal de tratamento da ILTB após afastamento clínico-radiológico de doença ativa.",
      source: "SUS-SP 2025 · MS Recomendações TB"
    },
    {
      id: "qz26_pneumo_w4_04",
      stem: "Homem de 52 anos com TB pulmonar está no 20º dia de RHZE e refere escurecimento discreto da urina (alaranjada) e parestesia leve em extremidades distais dos pés, sem icterícia e com transaminases normais. Qual é a explicação e a conduta?",
      options: [
        "Hepatotoxicidade fulminante; suspender RHZE definitivamente.",
        "Coloração alaranjada da urina é efeito benigno da rifampicina; neuropatia periférica é causada pela isoniazida e deve ser tratada/prevenida com piridoxina (vitamina B6) sem suspender o esquema.",
        "Toxicidade ocular pelo etambutol; iniciar corticoide.",
        "Gota aguda por pirazinamida; trocar por esquema de multidrogarresistência.",
        "Nefrite intersticial por isoniazida; iniciar hemodiálise."
      ],
      answerIndex: 1,
      explanation: "Rifampicina tinge fluidos corporais de laranja-avermelhado (benigno — orientar paciente e não confundir com colúria por bilirrubina direta). Isoniazida depletam piridoxina causando neuropatia periférica; associa-se vitamina B6 (50 mg/dia) mantendo o RHZE.",
      source: "HCPA 2024 · MS Manual TB"
    },
    {
      id: "qz26_pneumo_w4_05",
      stem: "Quanto ao controle da transmissão hospitalar de paciente internado com diagnóstico confirmado de tuberculose pulmonar bacilífera, quais medidas de biossegurança são indicadas para equipe e paciente?",
      options: [
        "Precaução de contato apenas (luvas e avental); equipe usa máscara cirúrgica comum.",
        "Isolamento respiratório para aerossóis em quarto privativo com pressão negativa (ou ventilação adequada), uso de máscara PFF2/N95 pelos profissionais e máscara cirúrgica no paciente ao se deslocar.",
        "Manter em enfermaria coletiva desde que a cama fique a 1 metro de distância.",
        "Proibir visitas por 6 meses inteiros mesmo após negativação do escarro.",
        "Paciente deve usar máscara N95 com válvula exalatória dentro do corredor."
      ],
      answerIndex: 1,
      explanation: "A transmissão do bacilo de Koch ocorre por aerossóis (núcleos de Wells). Exige quarto de isolamento respiratório para aerossóis, máscara PFF2/N95 bem vedada para profissionais e máscara cirúrgica no paciente fora do quarto (nunca N95 valvulada no paciente).",
      source: "Revalida INEP · ANVISA / MS"
    }
  ]);

  // ==================== ENDOCRINOLOGIA · SEMANA 1 (DM2) ====================
  R.registerQuizQuestions("endocrinologia", 1, [
    {
      id: "qz26_endo_w1_01",
      stem: "Homem de 37 anos assintomático e eutrófico (IMC = 23,5 kg/m²), sem fatores de risco adicionais, comparece à UBS para check-up. Pela Diretriz da Sociedade Brasileira de Diabetes (SBD 2024–2026), qual é a indicação de rastreamento para DM2?",
      options: [
        "Não rastrear; rastreamento universal só começa aos 45 anos.",
        "Realizar rastreamento já nesta consulta, pois a SBD atualizou a idade de início do rastreamento universal para ≥ 35 anos (independentemente de fatores de risco).",
        "Solicitar apenas peptídeo C e anti-GAD.",
        "Realizar rastreamento somente se houver acantose nigricans.",
        "Aguardar completar 50 anos se tiver PA < 130/80 mmHg."
      ],
      answerIndex: 1,
      explanation: "A Diretriz da SBD (alinhada à ADA) reduziu de 45 para ≥ 35 anos a idade de início do rastreamento universal de diabetes em adultos assintomáticos (ou antes se sobrepeso/obesidade + fator de risco).",
      source: "ENARE 2025 · Diretriz SBD 2026"
    },
    {
      id: "qz26_endo_w1_02",
      stem: "De acordo com a SBD (edição 2024–2026), durante o Teste Oral de Tolerância à Glicose com 75 g (TTGO), a medida da glicemia de 1 hora (TTGO-1h) foi incorporada oficialmente. Qual valor de glicemia em 1 hora no TTGO é diagnóstico de Diabetes Mellitus?",
      options: [
        "≥ 140 mg/dL.",
        "≥ 155 mg/dL.",
        "≥ 180 mg/dL.",
        "≥ 209 mg/dL (enquanto 155–208 mg/dL define hiperglicemia intermediária / pré-diabetes).",
        "≥ 250 mg/dL."
      ],
      answerIndex: 3,
      explanation: "Novidade marcante das diretrizes SBD 2024–2026 e IDF: no TTGO-1h, glicemia ≥ 209 mg/dL faz diagnóstico de DM (com necessidade de confirmação se assintomático), e valores de 155 a 208 mg/dL caracterizam pré-diabetes (hiperglicemia intermediária).",
      source: "USP-SP 2025 · SBD 2026"
    },
    {
      id: "qz26_endo_w1_03",
      stem: "Mulher de 62 anos com DM2 recém-diagnosticado (HbA1c = 7,9%), HAS, obesidade e doença renal crônica estágio G3aA2 (TFGe = 52 mL/min/1,73m², RAC = 140 mg/g). Qual esquema antidiabético inicial traz benefício cardiorrenal direto segundo a SBD 2026?",
      options: [
        "Glibenclamida isolada pela alta potência hipoglicemiante.",
        "Metformina associada a um inibidor de SGLT2 (ex.: dapagliflozina ou empagliflozina) desde o início (preferencialmente combinado à educação alimentar).",
        "Pioglitazona + acarbose.",
        "Insulina NPH noturna como primeira opção isolada.",
        "Repaglinida antes das refeições apenas."
      ],
      answerIndex: 1,
      explanation: "Na presença de doença cardiovascular aterosclerótica, IC ou DRC (TFG ≥ 20–25 mL/min e albuminúria), a SBD 2026 orienta iniciar terapia dupla com iSGLT2 (ou aGLP-1) associada à metformina independentemente da HbA1c basal, pela nefro e cardioproteção comprovadas.",
      source: "PSU-MG 2025 · SBD 2026 / KDIGO"
    },
    {
      id: "qz26_endo_w1_04",
      stem: "Qual das opções abaixo descreve corretamente o rastreamento das complicações crônicas microvasculares após o diagnóstico do Diabetes Mellitus tipo 2?",
      options: [
        "Iniciar rastreamento somente após 5 anos do diagnóstico, igual ao DM1.",
        "Rastrear já AO DIAGNÓSTICO (fundo de olho/retinografia, creatinina+TFGe + relação albumina/creatinina urinária e exame dos pés com monofilamento de 10 g), repetindo anualmente.",
        "Solicitar apenas urina I sem dosagem de albuminúria.",
        "Aferir apenas pulso pedioso; teste neuropático com monofilamento é opcional.",
        "Rastrear retinopatia apenas quando o paciente queixar-se de borramento visual."
      ],
      answerIndex: 1,
      explanation: "Diferente do DM1 (que começa 5 anos após o diagnóstico), no DM2 o período pré-clínico costuma durar anos; por isso o rastreio de retinopatia, doença renal do diabetes (TFGe + RAC) e neuropatia/pé diabético deve ser feito imediatamente ao diagnóstico e repetido anualmente.",
      source: "SUS-SP 2024 · SBD 2026"
    },
    {
      id: "qz26_endo_w1_05",
      stem: "Homem de 54 anos com DM2 em uso de metformina 2 g/dia há 4 anos apresenta HbA1c = 7,4%, parestesias simétricas em 'meia' nos pés e macrocitose discreta no hemograma (VCM = 104 fL) com Hb = 11,4 g/dL. Qual deficiência medicamentosa iatrogênica deve ser dosada e reposta?",
      options: [
        "Deficiência de vitamina C.",
        "Deficiência de vitamina B12 induzida pelo uso prolongado de metformina.",
        "Deficiência de vitamina K.",
        "Deficiência de zinco.",
        "Intoxicação por cálcio."
      ],
      answerIndex: 1,
      explanation: "A metformina reduz a absorção ileal de vitamina B12 (mecanismo cálcio-dependente). Uso prolongado pode causar anemia megaloblástica e simular ou agravar neuropatia diabética; recomenda-se dosar B12 periodicamente em usuários crônicos.",
      source: "HCPA 2024 · Lúcio Vilar 8ª ed."
    }
  ]);

  // ==================== ENDOCRINOLOGIA · SEMANA 2 (DM1 & CAD) ====================
  R.registerQuizQuestions("endocrinologia", 2, [
    {
      id: "qz26_endo_w2_01",
      stem: "Adolescente de 16 anos chega à emergência com vômitos, dor abdominal difusa, respiração profunda e rápida (Kussmaul) e hálito cetônico. Exames: glicemia = 228 mg/dL, pH venoso = 7,18, HCO₃⁻ = 10 mEq/L, cetonemia capilar = 4,2 mmol/L, K⁺ = 3,0 mEq/L, Na⁺ = 134 mEq/L. Após iniciar expansão com SF 0,9%, qual a conduta quanto à insulina e ao potássio?",
      options: [
        "Iniciar insulina regular EV em bolus + BIC imediata antes de dosar novamente o K⁺.",
        "REPOR POTÁSSIO EV antes de iniciar insulina (NÃO infundir insulina enquanto K⁺ < 3,3 mEq/L, pelo risco de arritmia fatal por hipocalemia grave).",
        "Administrar bicarbonato de sódio EV de rotina para pH = 7,18.",
        "Não se trata de CAD pois a glicemia está abaixo de 250 mg/dL; liberar com SRO.",
        "Administrar apenas insulina NPH subcutânea em dose única."
      ],
      answerIndex: 1,
      explanation: "Diretrizes atuais (ADA/SBD 2024–2026) definem hiperglicemia na CAD como glicemia > 200 mg/dL (não mais 250 mg/dL rígido) associada a cetonemia/cetonúria e acidose metabólica. Se K⁺ inicial < 3,3 mEq/L, é obrigatório repor K⁺ EV e adiar a insulina até K⁺ ≥ 3,3 mEq/L.",
      source: "ENARE 2025 · SBD 2026 / ADA DKA 2024"
    },
    {
      id: "qz26_endo_w2_02",
      stem: "Na evolução do tratamento de uma Cetoacidose Diabética após horas de hidratação e insulina regular EV em bomba contínua, a glicemia capilar cai para 185 mg/dL, mas o paciente ainda apresenta pH = 7,22 e HCO₃⁻ = 13 mEq/L (ânion gap = 19 mEq/L). O que se deve fazer neste momento?",
      options: [
        "Desligar a bomba de insulina imediatamente pois a CAD já foi resolvida.",
        "Manter a infusão de insulina EV e associar solução com glicose (ex.: SG 5% + NaCl 0,45% ou 0,9%) para manter glicemia entre 140–200 mg/dL até fechar o ânion gap e resolver a acidose.",
        "Aplicar insulina rápida subcutânea em bolus dobrado.",
        "Suspender hidratação venosa e liberar dieta pastosa exclusiva.",
        "Infudir bicarbonato de sódio até pH 7,45 para desligar insulina."
      ],
      answerIndex: 1,
      explanation: "A correção da glicemia ocorre antes da resolução da cetonemia/acidose. Ao atingir < 200 mg/dL, acrescenta-se soro glicosado e mantém-se a insulina EV em taxa reduzida até cumprir os critérios de resolução da CAD (pH > 7,30, HCO₃⁻ ≥ 18 e fechamento do ânion gap/cetonemia).",
      source: "USP-SP 2024 · SBD CAD"
    },
    {
      id: "qz26_endo_w2_03",
      stem: "Quando já preenchidos os critérios de resolução da CAD e o paciente estiver apto a se alimentar, qual cuidado prático evita o rebote imediato da cetoacidose ao desligar a insulina regular venosa?",
      options: [
        "Desligar a bomba venosa e aplicar a primeira dose de insulina basal subcutânea 4 horas depois.",
        "Aplicar a dose de insulina basal subcutânea (NPH ou análogo lento) e aguardar 1 a 2 horas de sobreposição ANTES de desligar a bomba de insulina EV.",
        "Manter apenas metformina via oral após desligar a bomba.",
        "Aguardar a glicemia passar de 300 mg/dL para iniciar insulina subcutânea.",
        "Substituir por sulfonilureia de longa duração."
      ],
      answerIndex: 1,
      explanation: "A insulina EV tem meia-vida de poucos minutos (~5–10 min). Se desligada abruptamente sem que a insulina basal subcutânea tenha atingido absorção sistêmica (1–2h de overlap), ocorre recaída rápida em cetogênese.",
      source: "PSU-MG 2024 · Williams 15ª ed."
    },
    {
      id: "qz26_endo_w2_04",
      stem: "Adulto jovem de 24 anos, magro, diagnóstico recente de DM1 em esquema basal-bolus, acorda recorrentemente com glicemia de jejum = 238 mg/dL. Ao checar glicemia capilar às 3h da madrugada em 3 noites seguidas, encontra valores entre 46 e 54 mg/dL. Qual fenômeno explica essa hiperglicemia matinal e qual o ajuste correto?",
      options: [
        "Fenômeno do Alvorecer; aumentar a dose de insulina basal noturna.",
        "Efeito Somogyi (hiperglicemia reacional a hipoglicemia noturna); REDUZIR a dose da insulina basal noturna (ou antecipar/reajustar horário).",
        "Lua de mel do DM1; suspender todas as insulinas.",
        "Resistência severa à insulina; dobrar a dose de glargina à noite.",
        "Erro do glicosímetro; apenas repetir exames após 3 meses."
      ],
      answerIndex: 1,
      explanation: "No Efeito Somogyi, excesso de insulina noturna provoca hipoglicemia às ~3h da manhã seguida de resposta contrarreguladora (glucagon, adrenalina, cortisol, GH), gerando hiperglicemia ao despertar. A conduta é REDUZIR a insulina noturna — o oposto do Fenômeno do Alvorecer (glicemia às 3h normal/alta).",
      source: "SUS-SP 2024 · Lúcio Vilar 8ª ed."
    },
    {
      id: "qz26_endo_w2_05",
      stem: "Na investigação diagnóstica inicial de diabetes autoimune (DM1 clássico ou LADA em adulto magro), qual painel laboratorial confirma a natureza autoimune e avalia reserva insulínica?",
      options: [
        "Anti-TPO + tireoglobulina.",
        "Anticorpos anti-GAD (mais sensível no adulto), anti-IA2, anti-ZnT8 e peptídeo C sérico (baixo se falência beta-celular avançada).",
        "Dosagem de glucagon basal isolada.",
        "Teste de tolerância à lactose.",
        "Curva insulinêmica após 75 g de glicose em paciente com glicemia de 320 mg/dL."
      ],
      answerIndex: 1,
      explanation: "A positividade de autoanticorpos pancreáticos (anti-GAD, anti-IA2, anti-ZnT8, anti-insulina antes do início da insulina) confirma etiologia autoimune (DM1/LADA), enquanto o peptídeo C avalia produção endógena residual de insulina.",
      source: "UNICAMP 2024 · SBD 2026"
    }
  ]);

  // ==================== ENDOCRINOLOGIA · SEMANA 3 (TIREOIDE) ====================
  R.registerQuizQuestions("endocrinologia", 3, [
    {
      id: "qz26_endo_w3_01",
      stem: "Mulher de 32 anos, gestante de 9 semanas, realiza exame de rotina mostrando TSH = 5,4 mUI/L (VR lab geral 0,4–4,5), T4 livre normal e anti-TPO fortemente positivo. Qual a conduta quanto ao hipotireoidismo subclínico nesta gestação?",
      options: [
        "Não tratar pois o T4 livre está normal; repetir no 3º trimestre.",
        "Iniciar levotiroxina imediatamente devido à gestação + anti-TPO positivo com TSH elevado, visando manter TSH < 2,5 mUI/L no 1º trimestre.",
        "Prescrever propiltiouracil em dose baixa.",
        "Solicitar cintilografia de tireoide com iodo-131.",
        "Realizar tireoidectomia total profilática."
      ],
      answerIndex: 1,
      explanation: "Na gestação, especialmente com anti-TPO positivo e TSH acima do limite específico gestacional (ou > 4,0 / > 2,5 mUI/L com autoimunidade), indica-se levotiroxina prontamente para proteger o neurodesenvolvimento fetal e reduzir risco de abortamento.",
      source: "ENARE 2024 · SBEM / ATA"
    },
    {
      id: "qz26_endo_w3_02",
      stem: "Mulher de 34 anos apresenta há 2 semanas dor intensa na região cervical anterior irradiada para ouvido e mandíbula após infecção viral recente, associada a tremores, taquicardia (FC = 112 bpm) e febre baixa. Exames: TSH < 0,01 mUI/L, T4L = 2,9 ng/dL, VHS = 74 mm/h e captação de iodo radioativo (RAIU 24h) < 2%. Qual o diagnóstico e tratamento?",
      options: [
        "Doença de Graves; metimazol 30 mg/dia por 18 meses.",
        "Tireoidite subaguda granulomatosa (De Quervain); tratamento sintomático com AINE (ou prednisona se dor intensa) + betabloqueador (propranolol), SEM tionamidas.",
        "Bócio multinodular tóxico; radioiodoterapia imediata.",
        "Tireoidite de Riedel; cirurgia de urgência.",
        "Crise tireotóxica por adenoma tóxico; propiltiouracil + iodo."
      ],
      answerIndex: 1,
      explanation: "Tireotoxicose pós-viral com tireoide muito dolorosa à palpação, VHS elevado e BAIXA captação de iodo (< 5%) define Tireoidite Subaguda de De Quervain (destruição folicular com liberação de hormônio pré-formado). Tionamidas (metimazol/PTU) são ineficazes pois não há hiperprodução.",
      source: "USP-SP 2025 · Lúcio Vilar 8ª ed."
    },
    {
      id: "qz26_endo_w3_03",
      stem: "Paciente com hipertireoidismo por Doença de Graves internada com pneumonia evolui para febre de 39,8°C, FC = 152 bpm em fibrilação atrial, agitação psicomotora e vômitos (tempestade tireoidiana / crise tireotóxica). Qual deve ser a SEQUÊNCIA correta de administração das medicações antitireoidianas?",
      options: [
        "Administrar iodo (Lugol) primeiro para fechar a tireoide e só no dia seguinte iniciar metimazol.",
        "Iniciar PRIMEIRO tionamida em dose de ataque (preferencialmente propiltiouracil — bloqueia síntese e conversão periférica T4→T3) + betabloqueador + corticoide (hidrocortisona), e administrar iodo (Lugol/iodeto) SOMENTE ≥ 1 hora após o PTU.",
        "Aplicar levotiroxina EV + radioiodo na emergência.",
        "Apenas propranolol VO aguardando soro fisiológico.",
        "Tireoidectomia imediata ainda com T4L elevado e sem bloqueio."
      ],
      answerIndex: 1,
      explanation: "Na tempestade tireoidiana, nunca se administra iodo antes da tionamida (efeito Jod-Basedow agravaria a síntese hormonal). Dá-se primeiro PTU (que ainda inibe T4→T3), betabloqueador (propranolol) e hidrocortisona (também reduz T4→T3 e trata insuficiência adrenal relativa), e após ≥ 1h o iodo (efeito Wolff-Chaikoff).",
      source: "PSU-MG 2024 · Williams 15ª ed."
    },
    {
      id: "qz26_endo_w3_04",
      stem: "À ultrassonografia cervical, mulher de 48 anos eutireoidea (TSH = 1,9 mUI/L) apresenta nódulo tireoidiano único de 1,3 cm, sólido, hipoecogênico, com margens irregulares e microcalcificações (ACR TI-RADS 5). Qual a conduta indicada?",
      options: [
        "Solicitar cintilografia de tireoide antes da punção.",
        "Indicar Punção Aspirativa por Agulha Fina (PAAF) guiada por ultrassonografia (corte ≥ 1,0 cm no TI-RADS 5).",
        "Apenas repetir USG em 24 meses por ter menos de 2 cm.",
        "Iniciar levotiroxina supressiva para diminuir o nódulo.",
        "Indicar tireoidectomia total direta sem PAAF prévia."
      ],
      answerIndex: 1,
      explanation: "Nódulo com características de alta suspeição (sólido, hipoecogênico, microcalcificações, margens irregulares, mais alto que largo — TI-RADS 5) tem indicação de PAAF a partir de 1,0 cm. Em pacientes com TSH normal/alto, não se faz cintilografia de rotina antes da PAAF.",
      source: "UNIFESP 2024 · SBEM / ACR TI-RADS"
    },
    {
      id: "qz26_endo_w3_05",
      stem: "Ao exame físico da tireoide (Porto & Porto), qual manobra permite palpar com maior precisão os lobos tireoidianos, o istmo e avaliar mobilidade de nódulos durante a deglutição?",
      options: [
        "Abordagem anterior exclusiva sem pedir deglutição.",
        "Abordagem posterior (Manobra de Quervain): examinador posicionado atrás do paciente sentado, usando polpas dos dedos bilateralmente abaixo da cartilagem cricoide enquanto o paciente deglute água.",
        "Percussão direta sobre o esterno com paciente em decúbito dorsal.",
        "Compressão bilateral simultânea das artérias carótidas.",
        "Ausculta exclusiva em foco tricúspide."
      ],
      answerIndex: 1,
      explanation: "Na Manobra de Quervain (abordagem posterior), as duas mãos abraçam o pescoço logo abaixo da cartilagem cricoide enquanto o paciente deglute, fazendo a glândula subir e permitindo sentir consistência, simetria e nódulos aderidos ou móveis.",
      source: "SES-RJ 2024 · Porto & Porto Semiologia 9ª ed."
    }
  ]);

  // ==================== ENDOCRINOLOGIA · SEMANA 4 (OBESIDADE & SM) ====================
  R.registerQuizQuestions("endocrinologia", 4, [
    {
      id: "qz26_endo_w4_01",
      stem: "Mulher de 46 anos apresenta IMC = 28,4 kg/m² e as seguintes medidas: circunferência abdominal = 94 cm, triglicerídeos = 188 mg/dL, HDL = 44 mg/dL, PA = 134 × 84 mmHg e glicemia de jejum = 108 mg/dL. Quantos critérios para Síndrome Metabólica (NCEP-ATP III / IDF harmonizado) ela preenche?",
      options: [
        "Apenas 2 critérios (não fecha síndrome metabólica).",
        "Todos os 5 critérios (CA ≥ 88 cm, TG ≥ 150, HDL < 50 na mulher, PA ≥ 130/85 e glicemia ≥ 100 mg/dL).",
        "Nenhum critério pois o IMC é < 30 kg/m².",
        "Apenas 3 critérios (HDL não conta em mulheres acima de 40).",
        "Apenas 1 critério pois PA < 140/90 mmHg."
      ],
      answerIndex: 1,
      explanation: "Pelos critérios harmonizados (IDF/NCEP-ATP III), o diagnóstico de Síndrome Metabólica exige ≥ 3 de 5: obesidade visceral (CA ≥ 80–88 cm mulher), TG ≥ 150, HDL < 50 mulher (< 40 homem), PA ≥ 130/85 mmHg e glicemia jejum ≥ 100 mg/dL. O IMC < 30 não impede a síndrome metabólica.",
      source: "ENARE 2024 · ABESO / SBEM"
    },
    {
      id: "qz26_endo_w4_02",
      stem: "Homem de 42 anos, IMC = 33,2 kg/m², com SAHOS e esteatose hepática metabólica (MASLD), falhou em atingir perda ponderal satisfatória após 6 meses de dieta hipocalórica estruturada e exercício físico regular. Qual é a indicação correta de farmacoterapia antiobesidade pelas diretrizes da ABESO/SBEM?",
      options: [
        "Contraindicada pois só se prescreve medicação com IMC ≥ 40 kg/m².",
        "Formalmente indicada (critério: IMC ≥ 30 kg/m² ou ≥ 27 kg/m² com comorbidades relacionadas ao peso), associada à manutenção das medidas de estilo de vida.",
        "Indicar exclusivamente suplemento termogênico sem evidência.",
        "Prescrever levotiroxina em doses altas para acelerar metabolismo.",
        "Realizar cirurgia bariátrica imediata sem tentar farmacoterapia."
      ],
      answerIndex: 1,
      explanation: "Os critérios clássicos para farmacoterapia antiobesidade aprovada (liraglutida, semaglutida, tirzepatida, naltrexona+bupropiona, orlistate ou sibutramina quando sem contraindicação CV) são IMC ≥ 30 kg/m² ou ≥ 27 kg/m² com comorbidades metabólicas/mecânicas associadas.",
      source: "USP-SP 2025 · ABESO / SBEM"
    },
    {
      id: "qz26_endo_w4_03",
      stem: "Na avaliação clínica inicial de paciente jovem com obesidade de ganho rápido e distribuição centrípeta, aparecem estrias violáceas largas (> 1 cm), pletora facial, miopatia proximal (dificuldade de levantar da cadeira sem apoio) e equimoses espontâneas. Qual causa endócrina secundária deve ser investigada?",
      options: [
        "Hipotireoidismo leve subclínico.",
        "Síndrome de Cushing (cortisol salivar à meia-noite, cortisol livre urinário de 24h ou teste de supressão com 1 mg de dexametasona).",
        "Diabetes insipidus central.",
        "Feocromocitoma clássico.",
        "Hiperparatireoidismo primário."
      ],
      answerIndex: 1,
      explanation: "Diferente da obesidade primária, a Síndrome de Cushing apresenta sinais de catabolismo proteico específicos (fraqueza muscular proximal, estrias violáceas > 1 cm, pletora facial e fragilidade capilar), exigindo rastreio de hipercortisolismo após descartar uso exógeno de corticoide.",
      source: "IAMSPE 2024 · Lúcio Vilar 8ª ed."
    },
    {
      id: "qz26_endo_w4_04",
      stem: "Paciente com IMC = 37,5 kg/m² apresenta hipertensão arterial grave de difícil controle, DM2 e artropatia grave de joelhos, refratários há mais de 2 anos ao tratamento clínico otimizado. Segundo os critérios brasileiros (CFM / SBCBM), esse paciente preenche critério para cirurgia bariátrica?",
      options: [
        "Não, pois a cirurgia exige obrigatoriamente IMC ≥ 45 kg/m².",
        "Sim, pois apresenta IMC ≥ 35 kg/m² com comorbidades graves relacionadas à obesidade e refratariedade ao tratamento clínico longitudinal (além de indicação em IMC 30–34,9 com DM2 grave).",
        "Não, pois a idade de corte mínima é 50 anos.",
        "Sim, mas exige internação psiquiátrica prévia obrigatória em 100% dos casos.",
        "Não, pois hipertensão contraindica cirurgia metabólica."
      ],
      answerIndex: 1,
      explanation: "Os critérios consolidados (CFM) indicam cirurgia bariátrica para IMC ≥ 40 kg/m², IMC ≥ 35 kg/m² com comorbidades associadas (HAS, DM2, SAHOS, dislipidemia, artropatias) após falha de tratamento clínico por ≥ 2 anos, e cirurgia metabólica para IMC 30–34,9 kg/m² com DM2 refratário.",
      source: "PSU-MG 2024 · CFM / ABESO"
    },
    {
      id: "qz26_endo_w4_05",
      stem: "Antes de iniciar orlistate para tratamento adjuvante da obesidade, qual orientação prática e contraindicação absoluta deve ser verificada com o paciente?",
      options: [
        "Provoca taquicardia e retenção hídrica severa; contraindicado na hipertensão leve.",
        "Inibe lipases gastrointestinais reduzindo absorção de ~30% das gorduras da dieta (causando esteatorreia se dieta gordurosa e possível deficiência de vitaminas lipossolúveis A, D, E, K); contraindicado na síndrome de má absorção crônica e colestase.",
        "Causa hipertensão pulmonar primária se usado por mais de 3 meses.",
        "Deve ser evitado exclusivamente se o paciente tiver esteatose hepática.",
        "Exige monitorização semanal de lipase sérica por causar pancreatite aguda em 20% dos usuários."
      ],
      answerIndex: 1,
      explanation: "O orlistate atua na luz intestinal inibindo lipases gástrica e pancreática (sem ação no SNC). Efeitos gastrointestinais (urgência fecal/esteatorreia) ocorrem sobretudo com alta ingestão lipídica; contraindicações são má absorção crônica e colestase.",
      source: "Revalida INEP · SBEM"
    }
  ]);

  // ==================== NEFROLOGIA · SEMANA 1 (ELETROLÍTICOS E ÁCIDO-BÁSICO) ====================
  R.registerQuizQuestions("nefrologia", 1, [
    {
      id: "qz26_nefro_w1_01",
      stem: "Mulher de 55 anos em pós-operatório recebe grandes volumes de solução hipotônica e evolui com confusão mental e uma crise convulsiva. Na⁺ sérico = 114 mEq/L. Qual o limite máximo seguro de elevação do sódio nas primeiras 24 horas após o bolus inicial de NaCl 3%?",
      options: [
        "Corrigir totalmente para 135 mEq/L em 12 horas.",
        "Não ultrapassar 8 a 10 mEq/L em 24 horas (e meta inicial aguda de apenas 4–6 mEq/L para abortar a emergência neurológica), prevenindo Síndrome de Desmielinização Osmótica.",
        "Elevar no máximo 2 mEq/L em 7 dias.",
        "Corrigir 20 mEq/L nas primeiras 24 horas.",
        "Administrar água livre até atingir sódio normal."
      ],
      answerIndex: 1,
      explanation: "Mesmo na hiponatremia sintomática grave (que exige bolus rápido de NaCl 3% para subir 4–6 mEq/L e reduzir o edema cerebral), a variação acumulada em 24h deve ser mantida ≤ 8–10 mEq/L para evitar mielinólise pontina / Síndrome de Desmielinização Osmótica (SDO).",
      source: "ENARE 2025 · Riella 7ª ed."
    },
    {
      id: "qz26_nefro_w1_02",
      stem: "Homem de 29 anos com DM1 em CAD chega com a seguinte gasometria arterial: pH = 7,16, HCO₃⁻ = 8 mEq/L, Na⁺ = 138 mEq/L, Cl⁻ = 102 mEq/L, PaCO₂ = 21 mmHg. Aplicando a fórmula de Winter e calculando o ânion gap, qual a interpretação ácido-básica exata?",
      options: [
        "Acidose metabólica hiperclorêmica não compensada.",
        "Acidose metabólica com ânion gap elevado (AG = 28 mEq/L) adequadamente compensada pela hiperventilação (PaCO₂ esperada = 1,5 × 8 + 8 ± 2 = 18–22 mmHg).",
        "Acidose mista (metabólica + respiratória associada).",
        "Alcalose respiratória primária com acidose compensatória.",
        "Alcalose metabólica pura."
      ],
      answerIndex: 1,
      explanation: "Ânion Gap = Na − (Cl + HCO₃) = 138 − (102 + 8) = 28 mEq/L (AG elevado, VR ~8–12). Pela fórmula de Winter, PaCO₂ esperada = (1,5 × 8) + 8 ± 2 = 20 ± 2 (18 a 22 mmHg). Como PaCO₂ medida = 21 mmHg, há compensação respiratória adequada.",
      source: "USP-SP 2024 · Guyton & Hall / Riella 7ª ed."
    },
    {
      id: "qz26_nefro_w1_03",
      stem: "Paciente com hipertensão portadora de carcinoma de pequenas células do pulmão apresenta hiponatremia crônica (Na⁺ = 123 mEq/L), normovolemia clínica, osmolalidade plasmática baixa (256 mOsm/kg), osmolalidade urinária inapropriadamente concentrada (420 mOsm/kg) e sódio urinário = 62 mEq/L. Tireoide e adrenal normais. Qual é a base do tratamento na SIADH crônica assintomática?",
      options: [
        "Infusão contínua de SF 0,9% para diluir o ADH.",
        "Restrição hídrica rigorosa (800–1.000 mL/dia), ajuste da ingesta proteica/salina e tratamento da neoplasia/causa base.",
        "Desmopressina nasal 2×/dia.",
        "NaCl 3% em bolus repetidos em paciente sem sintomas neurológicos.",
        "Restrição total de sódio associada a água livre à vontade."
      ],
      answerIndex: 1,
      explanation: "Na SIADH euvolêmica, infundir SF 0,9% pode piorar a hiponatremia (pois a urina concentrada excreta o Na⁺ infundido e retém água livre!). A base do manejo ambulatorial é restrição hídrica e abordagem da causa subjacente.",
      source: "PSU-MG 2025 · Riella 7ª ed."
    },
    {
      id: "qz26_nefro_w1_04",
      stem: "Paciente jovem dá entrada após vômitos incoercíveis há 4 dias por obstrução pilórica. Gasometria: pH = 7,52, HCO₃⁻ = 36 mEq/L, PaCO₂ = 48 mmHg, Cl⁻ urinário = 8 mEq/L, K⁺ = 2,9 mEq/L. Qual distúrbio está presente e qual é o tratamento fisiopatológico corretivo?",
      options: [
        "Alcalose metabólica cloreto-resistente; espironolactona isolada.",
        "Alcalose metabólica cloreto-responsiva (por perda gástrica de HCl e contração de volume); reposição volêmica com SF 0,9% (NaCl) + reposição de KCl.",
        "Alcalose respiratória aguda; ventilação em saco plástico.",
        "Acidose metabólica compensada; bicarbonato EV.",
        "Alcalose metabólica por hiperaldosteronismo primário; cirurgia adrenal."
      ],
      answerIndex: 1,
      explanation: "Vômitos causam perda de HCl e hipovolemia, levando a hiperaldosteronismo secundário e alcalose metabólica mantida por deficiência de cloro e potássio (Cl⁻ urinário < 20 mEq/L = cloreto-responsiva). Corrige-se restaurando volume/cloro com SF 0,9% e repondo KCl.",
      source: "SUS-SP 2024 · Riella 7ª ed."
    },
    {
      id: "qz26_nefro_w1_05",
      stem: "Além do gluconato de cálcio EV na hipercalemia com alteração eletrocardiográfica (estabilização de membrana sem baixar o potássio sérico), quais medidas promovem influxo rápido de potássio para dentro das células (shift intracelular) em 15–30 minutos?",
      options: [
        "Poliestirenossulfonato de cálcio VO isolado e espironolactona.",
        "Solução polarizante (insulina regular EV + glicose hipertônica) e beta-2 agonista inalatório em dose alta (salbutamol/fenoterol).",
        "Apenas furosemida VO e restrição de banana.",
        "Hidroclorotiazida associada a losartana.",
        "Infusão isolada de cloreto de sódio a 0,9% sem insulina."
      ],
      answerIndex: 1,
      explanation: "Insulina + glicose estimulam a bomba Na⁺/K⁺-ATPase levando K⁺ para o intracelular (efeito em ~15–30 min); beta-2 agonistas inalatórios têm efeito aditivo sinérgico. Já resinas de troca, diuréticos de alça e hemodiálise reduzem o estoque corporal total.",
      source: "HCPA 2025 · KDIGO / SBN"
    }
  ]);

  // ==================== NEFROLOGIA · SEMANA 2 (LRA) ====================
  R.registerQuizQuestions("nefrologia", 2, [
    {
      id: "qz26_nefro_w2_01",
      stem: "Paciente séptico com creatinina basal = 0,8 mg/dL evolui após 36 horas com creatinina = 2,6 mg/dL e débito urinário = 0,25 mL/kg/h durante 14 horas consecutivas. Segundo o critério KDIGO para Lesão Renal Aguda (LRA), em qual estágio ele se encontra?",
      options: [
        "LRA KDIGO Estágio 1.",
        "LRA KDIGO Estágio 2.",
        "LRA KDIGO Estágio 3 (Cr > 3× o basal e/ou oligúria < 0,3 mL/kg/h por ≥ 24h ou anúria ≥ 12h — critério de Cr 3,25× já define Estágio 3).",
        "Não preenche critérios de LRA pois não atingiu 4,0 mg/dL.",
        "Doença renal crônica agudizada não estadiável."
      ],
      answerIndex: 2,
      explanation: "No KDIGO LRA, basta atingir o maior estágio entre creatinina e débito urinário: creatinina de 0,8 → 2,6 mg/dL representa aumento de 3,25× o valor basal (≥ 3,0× = KDIGO Estágio 3!).",
      source: "ENARE 2024 · KDIGO AKI"
    },
    {
      id: "qz26_nefro_w2_02",
      stem: "Homem de 70 anos desenvolve LRA após diarreia intensa e uso de AINE. Para diferenciar etiologia pré-renal pura de Necrose Tubular Aguda (NTA) já estabelecida na ausência de diurético recente, quais achados urinários são característicos da LRA Pré-Renal?",
      options: [
        "FENa > 2%, sódio urinário > 40 mEq/L, osmolalidade urinária < 300 mOsm/kg e cilindros granulosos pigmentados.",
        "FENa < 1%, sódio urinário < 20 mEq/L, osmolalidade urinária > 500 mOsm/kg e sedimento urinário sem cilindros celulares/granulosos extensos.",
        "Eosinofilúria acentuada e cilindros hemáticos.",
        "Hematúria dismórfica > 80% + proteinúria nefrótica.",
        "Cristais hexagonais de cistina em urina alcalina."
      ],
      answerIndex: 1,
      explanation: "Com túbulos ainda íntegros tentando reter água e sódio na hipoperfusão (LRA pré-renal), a urina fica concentrada (Uosm > 500 mOsm/kg), pobre em sódio (UNa < 20 mEq/L) e com Fração de Excreção de Sódio (FENa) < 1% (na vigência de diurético usar FEUreia < 35%).",
      source: "USP-SP 2024 · Riella 7ª ed."
    },
    {
      id: "qz26_nefro_w2_03",
      stem: "Paciente com LRA oligúrica grave (Cr = 5,8 mg/dL) evolui com pH = 7,12 e HCO₃⁻ = 9 mEq/L refratários à reposição de bicarbonato, K⁺ = 6,8 mEq/L com onda T apiculada apesar de medidas clínicas e congestão pulmonar com hipoxemia sem resposta à furosemida EV em dose alta. Qual é a conduta imediata?",
      options: [
        "Aumentar dose de furosemida para 1 g/dia e reavaliar em 48 horas.",
        "Indicar Terapia Renal Substitutiva (hemodiálise de urgência — mnemônico AEIOU presente).",
        "Trocar furosemida por hidroclorotiazida.",
        "Infundir 2 litros de Ringer lactato para estimular diurese.",
        "Prescrever apenas resina de troca oral."
      ],
      answerIndex: 1,
      explanation: "Acidose metabólica refratária grave, hipercalemia refratária e hipervolemia/edema pulmonar refratário a diuréticos constituem indicações absolutas de diálise de urgência (mnemônico AEIOU: Acidose, Eletrólitos/K⁺, Intoxicações, Overload/hipervolemia, Uremia sintomática com encefalopatia/pericardite).",
      source: "PSU-MG 2025 · SBN / KDIGO AKI"
    },
    {
      id: "qz26_nefro_w2_04",
      stem: "Homem de 78 anos com prostatismo crônico dá entrada em confusão mental, anúria há 18 horas, globo vesical palpável até cicatriz umbilical e creatinina = 4,9 mg/dL. Além de USG de vias urinárias confirmando hidronefrose bilateral, qual é a intervenção terapêutica imediata?",
      options: [
        "Hemodiálise imediata antes de aliviar a via urinária.",
        "Desobstrução imediata do trato urinário (sondagem vesical de demora — ou cistostomia se estenose uretral/falha de sondagem).",
        "Furosemida EV em bolus dobrado.",
        "Biópsia renal percutânea.",
        "Corticoterapia em pulsoterapia."
      ],
      answerIndex: 1,
      explanation: "LRA pós-renal por obstrução infravesical (HPB/globo vesical) exige desobstrução mecânica imediata com sondagem vesical de alívio/demora (observando poliúria pós-desobstrução nas horas seguintes). Nunca se dá diurético antes de desobstruir!",
      source: "SUS-SP 2024 · Riella 7ª ed."
    },
    {
      id: "qz26_nefro_w2_05",
      stem: "Mulher de 49 anos tratada há 10 dias com omeprazol e amoxicilina desenvolve febre baixa, exantema maculopapular pruriginoso, eosinofilia periférica e elevação da creatinina de 0,9 para 2,8 mg/dL, com leucocitúria estéril no EAS. Qual é o diagnóstico mais provável e a primeira conduta?",
      options: [
        "Glomerulonefrite rapidamente progressiva; ciclofosfamida.",
        "Nefrite Intersticial Aguda (NIA) medicamentosa; suspender imediatamente os fármacos suspeitos (e avaliar corticoterapia se não houver melhora rápida).",
        "Nefrolitíase obstrutiva bilateral; litotripsia.",
        "Síndrome hepatorrenal; terlipressina + albumina.",
        "Necrose papilar por diabetes; insulina EV."
      ],
      answerIndex: 1,
      explanation: "Tríade clássica (presente em ~10–30% dos casos) de febre, rash cutâneo e eosinofilia/eosinofilúria após antibióticos, AINEs ou IBPs (omeprazol) aponta para Nefrite Intersticial Aguda alérgica. A medida mais importante é retirar prontamente a droga causadora.",
      source: "HCPA 2024 · Brenner & Rector 12ª ed."
    }
  ]);

  // ==================== NEFROLOGIA · SEMANA 3 (DRC) ====================
  R.registerQuizQuestions("nefrologia", 3, [
    {
      id: "qz26_nefro_w3_01",
      stem: "De acordo com a diretriz KDIGO 2024 de Doença Renal Crônica, para o cálculo da Taxa de Filtração Glomerular estimada (TFGe) a partir da creatinina sérica na prática clínica atual, deve-se utilizar:",
      options: [
        "Fórmula de Cockcroft-Gault multiplicada por fator racial.",
        "Equação CKD-EPI 2021 livre de variável racial (sem ajuste por raça/cor).",
        "MDRD antigo com multiplicador 1,21 para afrodescendentes.",
        "Creatinina sérica isolada sem necessidade de estimativa de TFG.",
        "Clearance de ureia de 12 horas apenas."
      ],
      answerIndex: 1,
      explanation: "O KDIGO 2024 adotou definitivamente a equação CKD-EPI 2021 sem fator racial (ou creatinina + cistatina C quando maior acurácia for necessária), corrigindo distorções históricas na estimativa e encaminhamento nefrológico.",
      source: "ENARE 2025 · KDIGO CKD 2024"
    },
    {
      id: "qz26_nefro_w3_02",
      stem: "Homem de 59 anos com DRC hipertensiva e diabética apresenta TFGe = 28 mL/min/1,73m² e RAC urinária = 420 mg/g, em uso de losartana 100 mg/dia e PA = 122 × 74 mmHg. Pela KDIGO 2024 e SBN, qual fármaco deve ser mantido ou iniciado para retardar a progressão renal até a diálise?",
      options: [
        "Contraindicar iSGLT2 por TFGe < 30 mL/min e suspender a losartana.",
        "Iniciar inibidor de SGLT2 (empagliflozina ou dapagliflozina — indicado para iniciar com TFGe ≥ 20 mL/min/1,73m² e manter até início de diálise/transplante) e considerar finerenona se K⁺ ≤ 4,8 mEq/L.",
        "Trocar losartana por atenolol e furosemida.",
        "Prescrever dieta hiperproteica (> 1,8 g/kg/dia).",
        "Substituir por ibuprofeno diário."
      ],
      answerIndex: 1,
      explanation: "Na KDIGO 2024, recomenda-se iniciar iSGLT2 em pacientes com DRC (com ou sem DM2) quando TFGe ≥ 20 mL/min/1,73m² (evidência Classe 1A), mantendo-o mesmo que a TFG caia abaixo de 20 posteriormente, até entrada em terapia substitutiva.",
      source: "USP-SP 2025 · KDIGO CKD 2024 / SBN"
    },
    {
      id: "qz26_nefro_w3_03",
      stem: "Paciente com DRC estágio G4 apresenta anemia normocítica e normocrômica com Hb = 9,1 g/dL, índice de saturação da transferrina (TSAT) = 14% e ferritina = 65 ng/mL. Qual é o passo terapêutico inicial obrigatório antes de prescrever eritropoetina recombinante (alfaepoetina)?",
      options: [
        "Iniciar eritropoetina em dose dobrada imediatamente sem ferro.",
        "Repor ferro (EV ou VO, visando TSAT > 20–30% e ferritina > 100–200 ng/mL) antes ou junto à avaliação de eritropoetina; manter alvo de Hb entre 10,0 e 11,5 g/dL se iniciar EPO.",
        "Transfundir 2 concentrados de hemácias em ambulatório.",
        "Prescrever vitamina K oral.",
        "Elevar hemoglobina acima de 13,5 g/dL com eritropoetina."
      ],
      answerIndex: 1,
      explanation: "Ferropenia absoluta ou funcional é causa comum de resistência à eritropoetina e piora cardiovascular se ignorada. Repõe-se ferro primeiro (TSAT ≤ 20–30%); quando EPO é usada, o alvo é Hb ~10,0–11,5 g/dL (nunca ≥ 13 g/dL pelo risco de AVC/trombose).",
      source: "PSU-MG 2024 · KDIGO Anemia DRC"
    },
    {
      id: "qz26_nefro_w3_04",
      stem: "Na fisiopatologia do Distúrbio Mineral e Ósseo da Doença Renal Crônica (DMO-DRC), a sequência clássica de alterações bioquímicas desencadeadas pela perda progressiva de néfrons envolve:",
      options: [
        "Hipofosfatemia → excesso de calcitriol → supressão do PTH.",
        "Retenção de fósforo + aumento de FGF-23 + redução da 1-alfa-hidroxilase renal (queda de calcitriol) → hipocalcemia → hiperparatireoidismo secundário.",
        "Hipercalcemia primária → queda do FGF-23 → osteomalacia por excesso de vitamina D.",
        "Aumento da excreção renal de ácido úrico → nefrocalcinose.",
        "Supressão isolada da calcitonina por hipercalemia."
      ],
      answerIndex: 1,
      explanation: "Com queda da TFG há menor excreção de fosfato (estimulando FGF-23 e PTH) e menor conversão renal de 25(OH)D em calcitriol (1,25(OH)₂D), reduzindo absorção intestinal de Ca²⁺. O resultado é hiperparatireoidismo secundário progressivo e osteodistrofia renal.",
      source: "SUS-SP 2024 · Riella 7ª ed."
    },
    {
      id: "qz26_nefro_w3_05",
      stem: "Paciente com DRC G4 sem sobrecarga volêmica apresenta acidose metabólica crônica com bicarbonato sérico persistente = 17 mEq/L. Qual intervenção simples retarda a perda óssea, reduz catabolismo proteico e ajuda a desacelerar a progressão da DRC?",
      options: [
        "Corticoide oral contínuo.",
        "Reposição oral de bicarbonato de sódio (visando manter HCO₃⁻ ≥ 22 mEq/L, conforme KDIGO 2024).",
        "Dieta acidogênica rica em embutidos e refrigerantes de cola.",
        "Acetazolamida oral contínua.",
        "Não tratar acidose metabólica crônica antes da hemodiálise."
      ],
      answerIndex: 1,
      explanation: "O KDIGO 2024 recomenda avaliar terapia alcalinizante oral (bicarbonato de sódio) quando HCO₃⁻ sérico cai abaixo de 18–22 mEq/L em pacientes com DRC para proteger osso, músculo e função renal residual.",
      source: "HCPA 2025 · KDIGO CKD 2024"
    }
  ]);

  // ==================== NEFROLOGIA · SEMANA 4 (HEMODIÁLISE) ====================
  R.registerQuizQuestions("nefrologia", 4, [
    {
      id: "qz26_nefro_w4_01",
      stem: "Paciente com DRC G5 pré-dialítica (TFGe = 13 mL/min) encontra-se estável, assintomático e tem previsão de iniciar hemodiálise nos próximos 6–12 meses. Qual é o acesso vascular de primeira escolha a ser confeccionado com antecedência por apresentar menor risco de infecção e maior patência a longo prazo?",
      options: [
        "Cateter venoso central duplo-lúmen não tunelizado em veia femoral.",
        "Fístula arteriovenosa (FAV) autóloga/nativa em membro superior não dominante (respeitando tempo de maturação de ~4–8 semanas).",
        "Cateter venoso central tunelizado em subclávia de rotina.",
        "Prótese sintética de PTFE em primeira intenção mesmo com veias adequadas.",
        "Punção repetida de artéria radial sem fístula."
      ],
      answerIndex: 1,
      explanation: "A Fístula Arteriovenosa (FAV) nativa é o acesso padrão-ouro em hemodiálise crônica por menor taxa de bacteremia, trombose e mortalidade comparada a enxertos e cateteres. Evita-se punção de veia subclávia pelo risco de estenose venosa central.",
      source: "ENARE 2025 · SBN / KDOQI"
    },
    {
      id: "qz26_nefro_w4_02",
      stem: "Homem de 60 anos com ureia pré-diálise muito elevada (290 mg/dL) faz sua PRIMEIRA sessão de hemodiálise com duração longa e alto fluxo de sangue. Perto do final da sessão desenvolve cefaleia intensa, náuseas, vômitos, agitação e crise convulsiva focal. Qual a complicação aguda ocorrida e como preveni-la na 1ª sessão?",
      options: [
        "Embolia gasosa maciça; prevenir com posição de Trendelenburg.",
        "Síndrome do Desequilíbrio Dialítico (edema cerebral por gradiente osmótico entre sangue depurado rapidamente e líquor/parênquima cerebral); prevenir usando sessões iniciais curtas, menor fluxo sanguíneo e redução gradual da ureia.",
        "Reação anafilática ao dialisador tipo B; prevenir aumentando taxa de ultrafiltração.",
        "Alcalose metabólica grave; administrar ácido clorídrico EV.",
        "Hipotermia severa; aquecer dialisato a 42°C."
      ],
      answerIndex: 1,
      explanation: "Na Síndrome do Desequilíbrio Dialítico, a remoção muito rápida de ureia plasmática na 1ª sessão cria gradiente osmótico que desloca água para o encéfalo (efeito ureia reverso). Previne-se iniciando com sessões mais curtas (~2h), fluxo de sangue menor e menor depuração inicial.",
      source: "USP-SP 2024 · Riella 7ª ed."
    },
    {
      id: "qz26_nefro_w4_03",
      stem: "Na segunda hora de sessão de hemodiálise de rotina com ultrafiltração programada de 3,2 litros, o paciente queixa-se de tontura, bocejos e sudorese, com PA caindo de 138 × 82 para 84 × 50 mmHg. Qual a sequência de conduta imediata na sala de diálise?",
      options: [
        "Aumentar ainda mais a taxa de ultrafiltração e dar anti-hipertensivo.",
        "Zerar/reduzir imediatamente a ultrafiltração, posicionar paciente em Trendelenburg (se possível), infundir bolus de SF 0,9% (ou glicose/albumina conforme protocolo) e reavaliar ganho de peso interdialítico.",
        "Desconectar as linhas sem devolver o sangue do circuito ao paciente.",
        "Administrar furosemida 80 mg EV mesmo em paciente anúrico.",
        "Injetar protamina em bolus pela linha venosa."
      ],
      answerIndex: 1,
      explanation: "A hipotensão intradialítica decorre principalmente de ultrafiltração excessiva superando a taxa de reenchimento vascular. Deve-se interromper a ultrafiltração, colocar em decúbito/Trendelenburg, repor volume IV e ajustar peso seco e restrição hidrossalina interdialítica.",
      source: "PSU-MG 2024 · SBN Hemodiálise"
    },
    {
      id: "qz26_nefro_w4_04",
      stem: "Em paciente em programa regular de hemodiálise 3 vezes por semana (4h/sessão), qual parâmetro laboratorial-cinético avalia a adequação mínima da dose de diálise administrada por sessão?",
      options: [
        "Clearance isolado de ácido úrico > 10.",
        "Kt/V (spKt/V) ≥ 1,2 por sessão (ou Taxa de Redução da Ureia — URR ≥ 65%).",
        "Relação cálcio/fósforo < 1,0.",
        "Creatinina pós-diálise < 1,0 mg/dL.",
        "Proteinúria de 24 horas < 150 mg."
      ],
      answerIndex: 1,
      explanation: "A adequação dialítica em hemodiálise trissemanal é monitorada mensalmente pelo Kt/V de ureia (alvo mínimo spKt/V ≥ 1,2 e URR ≥ 65%), correlacionado a menor morbimortalidade.",
      source: "SUS-SP 2025 · KDOQI / SBN"
    },
    {
      id: "qz26_nefro_w4_05",
      stem: "Sobre o acompanhamento infeccioso e vacinal de pacientes em hemodiálise crônica (portaria MS/SBN), qual conduta referente à hepatite B é correta?",
      options: [
        "Vacinar apenas se houver contato domiciliar positivo para HBsAg.",
        "Vacinar contra hepatite B com esquema especial (dose dobrada de 40 mcg em 4 doses: 0, 1, 2 e 6 meses) e checar soroconversão (anti-HBs ≥ 10 mUI/mL).",
        "Utilizar metade da dose padrão de adulto para evitar nefrotoxicidade.",
        "Contraindicar vacina contra hepatite B após início da diálise.",
        "Dispensar controle sorológico semestral de HBsAg e anti-HCV em pacientes dialíticos."
      ],
      answerIndex: 1,
      explanation: "Pacientes em hemodiálise têm resposta imunológica reduzida; recebem esquema vacinal para hepatite B com dose dobrada (4 doses de 40 mcg) e controle regular de anti-HBs, além de rotina sorológica periódica nas clínicas de diálise.",
      source: "HCPA 2024 · Ministério da Saúde / SBN"
    }
  ]);
})(window);
