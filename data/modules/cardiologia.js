/**
 * cardiologia.js — Módulo Extensível OCP (4 Semanas Temáticas)
 * Conteúdo alinhado a Braunwald (13ª ed. 2025/2026), SOCESP (4ª ed.), ECG Fácil Hampton (10ª ed. 2025),
 * Diretrizes SBC (HAS 2025, IC 2026, Laudos ECG 2022, SCC 2025) e Porto & Porto (9ª ed.).
 */
(function (global) {
  "use strict";
  const R = global.StudyRoadmap;
  if (!R) return;

  R.registerArea({
    id: "cardiologia",
    name: "Cardiologia",
    shortName: "Cardio",
    color: "#d48484",
    description: "Hipertensão Arterial (SBC 2025), Crises Hipertensivas, DAC/SCA + ECG e Insuficiência Cardíaca (SBC 2026).",
  });

  // ==================== SEMANA 1 ====================
  R.registerWeek({
    areaId: "cardiologia",
    weekNumber: 1,
    title: "Hipertensão Arterial Sistêmica (HAS)",
    subtitle: "Fisiopatologia, classificação e metas atualizadas (Diretriz Brasileira de HAS 2025), MAPA/MRPA, tratamento e aferição correta da PA.",
    practicalActivity:
      "Habilidade Prática (Porto & Porto / SBC / Roteiro Bloco 17): executar aferição correta da PA (repouso 5 min, bexiga vazia, sem café/exercício/cigarro há 30–60 min, dorso apoiado, braço na altura do coração, manguito 40%×80–100% da circunferência, estimativa palpatória da PAS), aplicar Manobra de Osler em idosos (artéria radial palpável após insuflação acima da PAS → pseudo-hipertensão), calcular ITB, interpretar ECG de LOA (Sokolow-Lyon, Cornell, strain, Morris/SAE) e estruturar atendimento em SOAPe.",
    references: [
      "Diretriz Brasileira de Hipertensão Arterial – 2025 (SBC / SBN / SBH)",
      "Diretrizes Brasileiras de Hipertensão Arterial – 2020 (SBC)",
      "Braunwald – Heart Disease, 13ª ed. (2025/2026)",
      "Porto & Porto – Semiologia Médica, 9ª ed. (2025)",
    ],
    topics: [
      {
        id: "cardio_s1_fisiopat_diag",
        title: "Fisiopatologia, Diagnóstico e Nova Classificação (DBHA 2025)",
        tag: "Atualização SBC 2025",
        summary: "PA = Débito Cardíaco × Resistência Vascular Periférica; regulada por barorreceptores, SRAA, sistema nervoso simpático, peptídeos natriuréticos e rim.",
        bullets: [
          "Classificação de Consultório (Diretriz Brasileira de HAS 2025): Normal: PAS < 120 E PAD < 80 mmHg | Pré-Hipertensão: PAS 120–139 E/OU PAD 80–89 mmHg (unificou faixas anteriores!) | Hipertensão Arterial: PAS ≥ 140 E/OU PAD ≥ 90 mmHg (Estágio 1: 140–159 / 90–99; Estágio 2: 160–179 / 100–109; Estágio 3: ≥ 180 / ≥ 110).",
          "Confirmação diagnóstica: medidas repetidas em ≥ 2 consultas OU MAPA (média 24h ≥ 130/80, vigília ≥ 135/85, sono ≥ 120/70) / MRPA (≥ 130/80). Essencial para identificar Hipertensão do Avental Branco e Hipertensão Mascarada.",
          "Investigar lesão de órgão-alvo (LOA) e propedêutica mínima: ECG (HVE pelos critérios de Sokolow-Lyon [S V1 + R V5/V6 ≥ 35 mm], Cornell [R aVL + S V3 > 28 mm em homens ou > 20 mm em mulheres], padrão strain e Sobrecarga Atrial Esquerda — onda P > 120 ms / índice de Morris em V1), Radiografia de tórax (Índice Cardiotorácico — ICT > 0,50), Creatinina/TFGe, RAC/albuminúria, Índice Tornozelo-Braquial (ITB < 0,90 indica DAP) e fundo de olho.",
          "Semiologia da pseudo-hipertensão e estrutura SOAPe: Manobra de Osler positiva (persistência da artéria radial/braquial palpável mesmo após o manguito obliterar o fluxo acima da PAS — indica calcificação arterial em idosos, evitando sobretratamento). Registrar consulta em formato SOAPe (Subjetivo, Objetivo, Avaliação, Plano e Educação/Encaminhamento).",
          "Causas de HAS secundária: início < 30 ou > 55 anos, HAS resistente, hipocalemia espontânea (hiperaldosteronismo primário), sopro abdominal/lombar (estenose de artéria renal), pulsos femorais diminuídos/atrasados (coarctação da aorta), apneia obstrutiva do sono (SAHOS) e feocromocitoma.",
        ],
        alert: "Novidade da Diretriz Brasileira de HAS 2025: 120–139 / 80–89 mmHg passa a ser classificada uniformemente como PRÉ-HIPERTENSÃO, e a meta pressórica geral para hipertensos caiu para < 130/80 mmHg!",
      },
      {
        id: "cardio_s1_tratamento",
        title: "Tratamento Não Farmacológico, Farmacológico e Meta Pressórica (SBC 2025)",
        tag: "Terapêutica",
        summary: "Mudança no estilo de vida para todos + terapia combinada precoce (preferencialmente em comprimido único) para atingir PA < 130/80 mmHg.",
        bullets: [
          "Meta Pressórica Geral (DBHA 2025): < 130/80 mmHg para a maioria dos hipertensos (inclusive baixo/moderado risco CV, DM, DRC e idosos hígidos, respeitando tolerabilidade).",
          "Não farmacológico: dieta DASH, redução de sódio (< 2 g/dia de sódio = 5 g de sal), aumento de K⁺ dietético (se sem DRC avançada), perda ponderal, exercício aeróbico ≥ 150 min/sem + resistido, cessação do tabagismo, moderação etílica.",
          "Classes de 1ª linha: iECA (enalapril, ramipril) ou BRA (losartana, valsartana) + Bloqueador de Canal de Cálcio di-hidropiridínico (anlodipino) + Diurético Tiazídico/Símile (clortalidona, indapamida, hidroclorotiazida).",
          "Início com combinação dupla: recomendado para maioria dos hipertensos (estágios 2–3 e estágio 1 de moderado/alto risco); monoterapia apenas em estágio 1 de baixo risco, pré-hipertensos de muito alto risco que falham à MEV ou idosos muito frágeis.",
          "HAS Resistente (PA ≥ 140/90 apesar de 3 fármacos em dose otimizada incluindo diurético): checar adesão e aferição, depois adicionar ESPIRONOLACTONA como 4º fármaco!",
          "Conexão com Semana 4 (IC): iECA/BRA, betabloqueadores cardiosseletivos (bisoprolol/succinato de metoprolol/carvedilol — não são 1ª linha na HAS isolada, mas são pilares na IC/DAC!) e espironolactona formam a base também da Insuficiência Cardíaca!",
        ],
      },
    ],
    tables: [
      {
        title: "Classificação da PA no Consultório — Diretriz Brasileira de HAS 2025 (SBC/SBN/SBH)",
        headers: ["Categoria", "PAS (mmHg)", "Relação", "PAD (mmHg)"],
        rows: [
          ["Normal", "< 120", "E", "< 80"],
          ["Pré-Hipertensão", "120 – 139", "E / OU", "80 – 89"],
          ["HAS Estágio 1", "140 – 159", "E / OU", "90 – 99"],
          ["HAS Estágio 2", "160 – 179", "E / OU", "100 – 109"],
          ["HAS Estágio 3", "≥ 180", "E / OU", "≥ 110"],
        ],
      },
      {
        title: "Rastreamento de LOA no Paciente Hipertenso (Roteiro Bloco 17)",
        headers: ["Exame / Medida", "Critério Alterado (LOA)", "Significado Clínico"],
        rows: [
          ["ECG — Sokolow-Lyon", "S em V1 + R em V5 ou V6 ≥ 35 mm", "Hipertrofia Ventricular Esquerda (HVE)"],
          ["ECG — Cornell", "R aVL + S V3 > 28 mm (♂) / > 20 mm (♀)", "Maior sensibilidade para HVE em obesos/mulheres"],
          ["ECG — Strain / SAE", "Infra de ST assimétrico + T invertida V5–V6 / Morris V1", "Sobrecarga sistólica de VE / sobrecarga atrial esquerda"],
          ["Rx Tórax (ICT)", "Diâmetro cardíaco / diâmetro torácico > 0,50", "Cardiomegalia"],
          ["ITB (Tornozelo-Braquial)", "< 0,90 (ou > 1,30 se incompressível)", "Doença arterial obstrutiva periférica"],
        ],
      },
    ],
    clinicalPearls: [
      "Nunca associe iECA + BRA (aumenta risco de LRA e hipercalemia sem benefício CV adicional).",
      "Manguito estreito demais em braço obeso superestima falsamente a PA; manguito largo demais subestima.",
    ],
  });

  // ==================== SEMANA 2 ====================
  R.registerWeek({
    areaId: "cardiologia",
    weekNumber: 2,
    title: "Crises Hipertensivas",
    subtitle: "Diferenciação entre Urgência, Emergência Hipertensiva e Pseudocrise; pesquisa de lesão aguda de órgão-alvo (LOA) e fármacos EV.",
    practicalActivity:
      "Simulação de pronto-socorro: realizar exame dirigido de LOA aguda (neurológico/nível de consciência, fundo de olho para papiledema/hemorragias, ausculta pulmonar e cardíaca, pulsos assimétricos nos 4 membros) e calcular redução pressórica segura.",
    references: [
      "Diretrizes Brasileiras de Hipertensão Arterial (SBC 2020 / 2025) – Crise Hipertensiva",
      "Tratado de Cardiologia SOCESP, 4ª ed.",
      "Braunwald – Heart Disease, 13ª ed. (2025/2026)",
    ],
    topics: [
      {
        id: "cardio_s2_diferenciacao",
        title: "Urgência vs Emergência Hipertensiva vs Pseudocrise",
        tag: "Classificação Crítica",
        summary: "O que define Emergência Hipertensiva NÃO é um valor numérico isolado de PA, mas sim a presença de Lesão Aguda de Órgão-Alvo (LOA).",
        bullets: [
          "Elevação acentuada típica: PAS ≥ 180 e/ou PAD ≥ 120 mmHg.",
          "Emergência Hipertensiva (EH): elevação da PA COM lesão aguda e progressiva de órgão-alvo (encefalopatia hipertensiva, AVC isquêmico/hemorrágico, SCA/IAM, Edema Agudo de Pulmão hipertensivo, Dissecção Aguda de Aorta, pré-eclâmpsia grave/eclâmpsia, hipertensão acelerada-maligna com retinopatia graus III–IV). Conduta: UTI + anti-hipertensivo ENDOVENOSO imediato!",
          "Urgência Hipertensiva (UH): elevação acentuada da PA SEM LOA aguda (risco potencial em horas/dias). Conduta: medicação VIA ORAL (captopril 25–50 mg, clonidina 0,1–0,2 mg, anlodipino — NÃO usar nifedipino de ação rápida sublingual!), observar em repouso e reduzir gradualmente em 24–48 horas com seguimento ambulatorial precoce.",
          "Pseudocrise Hipertensiva: elevação transitória da PA desencadeada por dor aguda, ansiedade, pânico, desconforto ou abandono terapêutico sem LOA. Conduta: tratar a causa base (analgesia, ansiólise, repouso, reintroduzir medicação habitual).",
          "Semiologia da HAS Secundária nas Crises: pesquisar assimetria de pulsos/PA e sopro interescapular (Coarctação/Dissecção), sopro abdominal sistodiastólico (HAS renovascular), fácies cushingoide e estrias violáceas (Cushing), cefaleia + sudorese + palpitações (Feocromocitoma) e fraqueza/parestesias com hipocalemia espontânea (Hiperaldosteronismo Primário).",
        ],
        alert: "NUNCA prescreva nifedipino sublingual na urgência hipertensiva (risco de queda abrupta imprevisível da PA, isquemia cerebral/coronariana e morte)!",
      },
      {
        id: "cardio_s2_manejo_ev",
        title: "Metas de Redução e Escolha dos Fármacos Endovenosos na Emergência",
        tag: "Farmacologia EV",
        summary: "Reduções bruscas da PA podem causar hipoperfusão cerebral/renal; as exceções são Dissecção de Aorta e Edema Agudo de Pulmão.",
        bullets: [
          "Regra geral na EH (ex.: encefalopatia hipertensiva, insuficiência renal aguda hipertensiva): reduzir PAM em no máximo 20–25% na 1ª hora; atingir 160/100–110 mmHg em 2–6 horas.",
          "Exceção 1 — Dissecção Aguda de Aorta: baixar FC primeiro (< 60 bpm) com Betabloqueador EV (Esmolol ou Labetalol/Metoprolol) e DEPOIS reduzir PAS para 100–120 mmHg em 20 minutos com Nitroprussiato de sódio (nunca iniciar nitroprussiato antes do betabloqueador pelo risco de taquicardia reflexa e aumento de estresse de cisalhamento!).",
          "Exceção 2 — Edema Agudo de Pulmão / SCA: Nitroglicerina EV (preferida na SCA/isquemia por dilatar coronárias) ou Nitroprussiato + Furosemida EV (no EAP).",
          "Exceção 3 — AVC Isquêmico agudo: tolerar PA até 220/120 mmHg se NÃO for candidato à trombólise; se candidato à trombólise, manter PA < 185/110 mmHg antes e < 180/105 mmHg por 24h (Labetalol ou Nicardipina/Nitroprussiato cauteloso).",
          "Exceção 4 — Eclâmpsia / Pré-eclâmpsia grave: Hidralazina EV ou Labetalol/Nifedipina VO + Sulfato de Magnésio (prevenção/tratamento de convulsão — nunca usar iECA/BRA ou nitroprussiato prolongado na gestação).",
          "Nitroprussiato de sódio (Nipride) em bomba de infusão contínua (BIC): diluição padrão em SG 5% com equipo fotossensível (início imediato, meia-vida de minutos; dose 0,25–10 mcg/kg/min); monitorização contínua da PA; risco de intoxicação por cianeto/tiocianato em infusão > 48–72h ou disfunção renal/hepática.",
          "Outros fármacos EV em BIC/bolus titulado: Nitroglicerina EV (5–100 mcg/min — vasodilatador predominantemente venoso e coronariano, ideal na SCA/EAP); Esmolol EV (ataque 500 mcg/kg + infusão 50–200 mcg/kg/min — ultracurto, escolha na Dissecção de Aorta); Labetalol EV (bloqueio alfa+beta, útil em AVC/dissecção/gestação); Furosemida EV (associar apenas quando houver congestão/hipervolemia, como no EAP — evitar se hipovolemia ou dissecção sem congestão!).",
        ],
      },
    ],
    tables: [
      {
        title: "Escolha do Fármaco EV e Meta Pressórica por Emergência Hipertensiva",
        headers: ["Cenário Clínico", "Fármaco Preferencial", "Meta Pressórica"],
        rows: [
          ["Encefalopatia Hipertensiva / HAS Maligna", "Nitroprussiato de sódio (ou Labetalol/Nicardipina)", "↓ PAM até 20–25% na 1ª hora"],
          ["Dissecção Aguda de Aorta", "1º Betabloqueador EV (Esmolol) → 2º Nitroprussiato", "FC < 60 bpm + PAS 100–120 mmHg em ~20 min"],
          ["Síndrome Coronariana Aguda (SCA)", "Nitroglicerina EV + Betabloqueador", "Reduzir 20–30% (alívio de dor/isquemia; evitar PAD < 60)"],
          ["Edema Agudo de Pulmão (EAP)", "Nitroglicerina ou Nitroprussiato + Furosemida EV + VNI", "Redução rápida de 25% + alívio congestivo"],
          ["Eclâmpsia / Pré-eclâmpsia grave", "Hidralazina EV (ou Nifedipino VO/Labetalol) + MgSO₄", "PAS 140–150 / PAD 90–100 mmHg"],
        ],
      },
    ],
    clinicalPearls: [
      "Na suspeita de dissecção de aorta (dor torácica dilacerante irradiada para dorso + assimetria de pulsos/PA), sempre bloqueie primeiro a frequência cardíaca com betabloqueador EV antes de iniciar vasodilatador!",
      "No AVC isquêmico agudo sem indicação de trombólise, reduzir a PA agressivamente piora a área de penumbra isquêmica.",
    ],
  });

  // ==================== SEMANA 3 ====================
  R.registerWeek({
    areaId: "cardiologia",
    weekNumber: 3,
    title: "Doença Arterial Coronariana (DAC) e Eletrocardiograma",
    subtitle: "DAC crônica/angina estável, SCA (angina instável, IAMSSST, IAMCSST), estratificação de risco, tratamento e interpretação de ECG.",
    practicalActivity:
      "Leitura Sistemática de ECG de 12 Derivações (Hampton 10ª ed. / SBC 2022): checar ritmo, FC, eixo, intervalo PR (120–200 ms), QRS (< 120 ms), segmento ST (supra/infra), onda T e localizar exatamente a parede acometida na SCA.",
    references: [
      "ECG Fácil – John Hampton, 10ª ed. (2025)",
      "Diretriz SBC sobre Análise e Emissão de Laudos Eletrocardiográficos (2022)",
      "Diretriz de Síndrome Coronariana Crônica – 2025 (SBC)",
      "Braunwald – Heart Disease, 13ª ed. (2025/2026)",
    ],
    images: [
      {
        src: "assets/images/open_diagrams/ecg_stemi_localisation.svg",
        title: "Localização Topográfica do IAMCSST por Derivações do ECG",
        caption: "Correlação entre derivações eletrocardiográficas com supradesnivelamento de ST, parede ventricular e artéria coronária culpada.",
        license: "CC BY-SA 4.0 (Wikimedia Commons)",
      },
      {
        src: "assets/images/open_diagrams/ecg_precordial_leads.png",
        title: "Posicionamento Anatômico das Derivações Precordiais (V1–V6)",
        caption: "Referência semiológica para execução correta do ECG de 12 derivações sem inversão de eletrodos.",
        license: "CC0 (Mikael Häggström / Wikimedia)",
      },
      {
        src: "assets/images/open_diagrams/ecg_12lead_normal.jpg",
        title: "ECG Normal de 12 Derivações (Padrão de Referência)",
        caption: "Ritmo sinusal normal para comparação de ritmo, eixo e segmento ST.",
        license: "Public Domain (Wikimedia Commons)",
      },
    ],
    topics: [
      {
        id: "cardio_s3_dac_cronica",
        title: "Doença Arterial Coronariana Crônica e Angina Estável (SBC 2025)",
        tag: "DAC Crônica",
        summary: "Isquemia miocárdica transitória desencadeada por esforço/estresse e aliviada por repouso ou nitrato.",
        bullets: [
          "Caracterização da angina (Diamond-Forrester): (1) Dor/desconforto retroesternal em aperto; (2) Desencadeada por esforço/emoção; (3) Aliviada em < 10 min por repouso ou nitrato sublingual. Típica = 3/3; Atípica = 2/3; Não anginosa = ≤ 1/3.",
          "Investigação não invasiva: conforme probabilidade pré-teste — Angiotomografia de coronárias (ideal para baixa/intermediária probabilidade para excluir DAC) ou testes funcionais (teste ergométrico, eco sob estresse, cintilografia miocárdica).",
          "Tratamento anti-isquêmico + prognóstico: AAS 100 mg/dia (ou clopidogrel), Estatina de alta potência (atorvastatina 40–80 mg ou rosuvastatina 20–40 mg; alvo LDL < 50 mg/dL!), iECA/BRA (se HAS, DM, IC ou DRC), Betabloqueador (1ª linha antianginosa) ± BCC ou nitrato de ação prolongada + nitrato SL SOS.",
        ],
      },
      {
        id: "cardio_s3_sca_ecg",
        title: "Síndromes Coronarianas Agudas (SCA) e Topografia no ECG",
        tag: "Emergência + ECG",
        summary: "ECG em até 10 minutos da chegada divide a SCA em IAMCSST (reperfusão imediata!) vs SCASSST (IAMSSST / Angina Instável).",
        bullets: [
          "Critério de Supra de ST (IAMCSST): elevação do ponto J em ≥ 2 derivações contíguas ≥ 1 mm (exceto V2–V3: ≥ 2 mm em homens ≥ 40a; ≥ 2,5 mm em homens < 40a; ≥ 1,5 mm em mulheres) OU Bloqueio de Ramo Esquerdo novo/presumivelmente novo com critérios de Sgarbossa.",
          "Paredes no ECG: V1–V2 (Septal) | V3–V4 (Anterior) | V1–V4/V6 + DI/aVL (Anterior extensa — Descendente Anterior) | DI, aVL, V5–V6 (Lateral — Circunflexa/Diagonal) | DII, DIII, aVF (Inferior — Coronária Direita em 85%, sempre pedir V3R/V4R para VD e V7–V9 para posterior!).",
          "Troponina ultrassensível e Estratificação de Risco (HEART, TIMI, GRACE): troponina com curva de subida/queda diferencia IAMSSST de Angina Instável. Escore HEART (História, ECG, Idade, Fatores de Risco, Troponina: 0–3 baixo risco; 4–6 moderado; ≥ 7 alto risco) guia condução no pronto-socorro; TIMI e GRACE (> 140 = alto risco → estratégia invasiva precoce < 24h; ≥ 1 critério de muito alto risco como instabilidade hemodinâmica/choque/arritmia/dor refratária → ICP < 2h).",
          "Fases Histopatológicas Evolutivas do IAM (Morfofisiologia): 0–4h (sem alterações à macroscopia/HE convencional, edema oncolítico precoce) → 4–24h (necrose de coagulação com hipereosinofilia e bandas de contração) → 1–3 dias (infiltrado intenso de neutrófilos) → 3–7 dias (macrófagos fagocitando necrose — MAIOR risco de ruptura miocárdica/parede livre, septo ou músculo papilar!) → 1–3 semanas (tecido de granulação vascularizado e deposição colágena) → > 4–8 semanas (cicatriz fibrosa densa).",
          "Diagnóstico Diferencial da Dor Torácica Aguda (5 Grupos): (1) Cardíaca isquêmica (SCA, angina estável) e não-isquêmica (pericardite, miocardite, estenose aórtica); (2) Vascular aguda (Dissecção de Aorta, TEP); (3) Pulmonar/Pleural (pneumotórax hipertensivo, pneumonia, derrame pleural); (4) Digestiva (DRGE, espasmo esofágico, síndrome de Boerhaave, úlcera/colecistite); (5) Musculoesquelética/Psicogênica (costocondrite/Tietze, herpes zoster, transtorno de pânico).",
        ],
      },
      {
        id: "cardio_s3_tratamento_sca",
        title: "Tratamento Agudo do IAMCSST e SCASSST",
        tag: "Conduta Aguda",
        summary: "Terapia antitrombótica dupla imediata + estratégia de reperfusão no IAMCSST (tempo é músculo!).",
        bullets: [
          "Medicações imediatas na SCA: AAS 160–325 mg mastigado + 2º antiagregante P2Y12 (Ticagrelor 180 mg ou Prasugrel 60 mg na ICP; Clopidogrel 300–600 mg se fibrinólise ou risco hemorrágico) + Anticoagulação (HNF ou Enoxaparina) + Estatina alta potência.",
          "Duração da Dupla Antiagregação (DAPT) e Cenário FA + IAM: regra padrão = 12 meses de DAPT após SCA. Em alto risco hemorrágico (escores PRECISE-DAPT ≥ 25 ou critérios ARC-HBR), pode-se abreviar DAPT para 3–6 meses (ou 1–3 meses com monoterapia P2Y12). Paciente com Fibrilação Atrial + IAM/ICP: terapia tripla (DOAC + AAS + Clopidogrel) idealmente por até 1 mês (ou apenas fase hospitalar/1–4 sem se alto risco hemorrágico), seguida de terapia dupla (DOAC + Clopidogrel) até completar 6–12 meses e depois DOAC isolado.",
          "Oxigênio SOMENTE se SatO₂ < 90%! Morfina apenas se dor refratária a nitrato (atrasa absorção de P2Y12). Nitratos CONTRAINDICADOS se PAS < 90, uso de inibidor de PDE-5 (sildenafila < 24h / tadalafila < 48h) ou IAM de Ventrículo Direito (V3R/V4R)!",
          "Reperfusão no IAMCSST (sintomas ≤ 12h): Angioplastia Primária (ICP) é preferível se tempo porta-balão ≤ 90 min (ou ≤ 120 min se transferência). Se indisponível nesse prazo → Fibrinólise (alteplase ou tenecteplase, porta-agulha ≤ 30 min), seguida de transferência para cinecoronariografia em 2–24h (estratégia fármaco-invasiva).",
        ],
        alert: "No IAM de parede inferior (DII, DIII, aVF) com hipotensão e pulmões limpos, suspeite de IAM de Ventrículo Direito (peça V3R/V4R), NÃO dê nitrato/morfina/diurético e faça prova de volume com SF 0,9%!",
      },
    ],
    tables: [
      {
        title: "Localização de Paredes no ECG e Artéria Culpada",
        headers: ["Derivações com Supra de ST", "Parede Acometida", "Artéria Provável / Cuidado"],
        rows: [
          ["V1 – V2", "Septal", "Descendente Anterior (DA)"],
          ["V3 – V4", "Anterior", "Descendente Anterior (DA)"],
          ["V1 – V6, DI, aVL", "Anterior Extensa", "Tronco de Coronária Esquerda ou DA proximal"],
          ["DI, aVL (alta) / V5–V6 (baixa)", "Lateral", "Circunflexa (CX) ou Diagonal"],
          ["DII, DIII, aVF", "Inferior", "Coronária Direita (85%) — pedir V3R/V4R e V7–V9!"],
          ["Infra de ST V1–V3 (espelho)", "Dorsal / Posterior", "Confirmar com supra em V7–V9"],
        ],
      },
    ],
    clinicalPearls: [
      "Nunca atrase a solicitação de V3R e V4R diante de qualquer IAMCSST inferior (DII, DIII, aVF): o acometimento de VD muda radicalmente o manejo volêmico.",
      "Em paciente com dor torácica, O₂ de rotina com SatO₂ ≥ 90% não beneficia e pode causar vasoconstrição coronariana.",
    ],
  });

  // ==================== SEMANA 4 ====================
  R.registerWeek({
    areaId: "cardiologia",
    weekNumber: 4,
    title: "Insuficiência Cardíaca (IC)",
    subtitle: "Fisiopatologia, etiologias, ICFEr vs ICFElr vs ICFEp (Diretriz SBC 2026), os 4 pilares modificadores de mortalidade e integração com HAS.",
    practicalActivity:
      "Integração Cardio Semanas 1–4: correlacionar os anti-hipertensivos da Semana 1 (iECA/BRA, betabloqueadores, antagonistas mineralocorticoides, diuréticos) com a terapia quádrupla da ICFEr e classificar perfil hemodinâmico (quente/frio × seco/úmido) na IC descompensada.",
    references: [
      "Diretriz Brasileira de Insuficiência Cardíaca – 2026 (SBC – extraída em PDF)",
      "Braunwald – Heart Disease, 13ª ed. (2025/2026)",
      "Tratado de Cardiologia SOCESP, 4ª ed.",
    ],
    topics: [
      {
        id: "cardio_s4_fisiopat_class",
        title: "Fisiopatologia, Etiologias e Classificação por Fração de Ejeção (SBC 2026)",
        tag: "SBC 2026",
        summary: "Síndrome clínica complexa causada por alteração estrutural/funcional cardíaca levando a sintomas típicos e/ou sinais de congestão e baixo débito.",
        bullets: [
          "Principais etiologias no Brasil: Cardiopatia Isquêmica (DAC — principal geral!), Hipertensiva (ligação direta com Semana 1!), Doença de Chagas (muito cobrada em provas brasileiras: BRD + BDAS no ECG, aneurisma apical!), Valvopatias, Miocardiopatia dilatada/alcoólica.",
          "Classificação pela FEVE (SBC 2026): ICFEr (FEVE ≤ 40%) | ICFElr / levemente reduzida (FEVE 41–49%) | ICFEp (FEVE ≥ 50% — associada a HAS, idosos, obesidade, FA, DM2) | IC com FEVE melhorada (era ≤ 40% e subiu > 40% com terapia — NÃO suspender as medicações!).",
          "Diagnóstico e Critérios de Framingham + Classificações (NYHA e AHA/ACC): Critérios de Framingham — 2 maiores OU 1 maior + 2 menores (Maiores: DPN, estase jugular, estertores, cardiomegalia, EAP, B3, refluxo hepatojugular; Menores: edema maleolar, tosse noturna, dispneia aos esforços, hepatomegalia, derrame pleural, FC > 120 bpm). Confirmação com Peptídeos Natriuréticos (BNP ≥ 35 / NT-proBNP ≥ 125 ambulatorial; ≥ 100 / ≥ 300 na emergência) + Ecocardiograma.",
          "Estadiamento AHA/ACC vs NYHA: Estágio A (risco sem doença estrutural — ex. HAS/DM); Estágio B (pré-IC com lesão estrutural/assintomática); Estágio C (IC sintomática atual/prévia — classes funcionais NYHA I a IV); Estágio D (IC avançada refratária — avaliar transplante/DAV/cuidados paliativos). Na Radiografia de tórax: cefalização da trama vascular pulmonar, Linhas B de Kerley (espessamento septal intersticial), derrame pleural e cardiomegalia.",
          "Morfofisiologia das Cardiomiopatias e Ressonância Cardíaca (RMC): Dilatada (cavidades aumentadas, paredes afinadas, disfunção sistólica / ICFEr); Concêntrica/Hipertrófica (hipertrofia parietal, cavidade reduzida, disfunção diastólica / ICFEp); Restritiva (enchimento ventricular limitado por fibrose/infiltração — ex. amiloidose, endomiocardiofibrose). Na RMC com Realce Tardio (LGE): padrão subendocárdico/transmural respeitando território coronariano indica etiologia ISQUÊMICA; padrão mesocárdico, epicárdico ou difuso aponta etiologia NÃO-ISQUÊMICA.",
          "Diagnóstico Diferencial da Dispneia (4 Grupos): (1) Cardíaca (IC descompensada, SCA, tamponamento, valvopatia); (2) Pulmonar/Vias aéreas (asma, DPOC, TEP, pneumonia, pneumotórax); (3) Sistêmica/Hematológica/Metabólica (anemia grave, acidose metabólica/cetoacidose, sepse, doenças neuromusculares); (4) Psicogênica/Ansiedade.",
        ],
      },
      {
        id: "cardio_s4_tratamento_icfer",
        title: "Tratamento Medicamentoso da ICFEr (Os 4 Pilares) e ICFEp (SBC 2026)",
        tag: "Terapia Quádrupla",
        summary: "Na ICFEr, 4 classes reduzem mortalidade e hospitalizações e devem ser iniciadas precocemente em doses baixas e tituladas.",
        bullets: [
          "Os 4 Pilares da ICFEr (FEVE ≤ 40%) e Evidência Pivotal: (1) INRA (sacubitril/valsartana — PARADIGM-HF superior ao enalapril; washout de 36h após iECA!) ou iECA (CONSENSUS/SOLVD) / BRA (CHARM); (2) Betabloqueador específico para IC (Carvedilol [COPERNICUS], Bisoprolol ou Succinato de Metoprolol — iniciar apenas em paciente compensado!); (3) Antagonista Mineralocorticoide (Espironolactona [RALES] ou Eplerenona — checar K⁺ ≤ 5,0 e TFG ≥ 30); (4) Inibidor de SGLT2 (Dapagliflozina [DAPA-HF] ou Empagliflozina [EMPEROR-Reduced] — benefício independente de DM2!).",
          "Diuréticos de alça (Furosemida): aliviam congestão (sintomas), mas NÃO reduzem mortalidade isoladamente.",
          "Terapias adicionais na ICFEr: Hidralazina + Nitrato (alternativa se contraindicação a iECA/BRA/INRA por DRC/hipercalemia, ou adicional em negros NYHA III–IV); Ivabradina (se ritmo sinusal com FC ≥ 70 bpm apesar de BB em dose máxima); CDI (prevenção primária se FEVE ≤ 35% após ≥ 3 meses de TMO) e Terapia de Ressincronização (TRC se BRE com QRS ≥ 150 ms e FEVE ≤ 35%).",
          "Tratamento da ICFEp (FEVE ≥ 50%) e Implementação Global (iCARDIO 2026): iSGLT2 (empagliflozina [EMPEROR-Preserved] / dapagliflozina [DELIVER] — Classe I para redução de hospitalização/morte CV!), diuréticos para congestão, controle rigoroso de HAS (Semana 1), FA e obesidade (semaglutida/tirzepatida se obeso). Em cenários com restrição de recursos (iCARDIO Alliance 2026 / SUS), priorizar os pilares de maior impacto em mortalidade e acesso disponível sem postergar o início da terapia.",
        ],
        alert: "Atenolol e propranolol NÃO têm benefício comprovado de redução de mortalidade na ICFEr — use apenas Carvedilol, Bisoprolol ou Succinato de Metoprolol (e Nebivolol em idosos ≥ 70 anos).",
      },
      {
        id: "cardio_s4_descompensada",
        title: "Perfis Hemodinâmicos na IC Agudamente Descompensada (Stevenson)",
        tag: "Pronto-Socorro",
        summary: "Avaliação à beira-leito de congestão ('úmido' vs 'seco') e perfusão ('quente' vs 'frio') guia a conduta imediata.",
        bullets: [
          "Perfil A (Quente e Seco): compensado; ajustar terapia ambulatorial.",
          "Perfil B (Quente e Úmido — ~80% dos casos!): boa perfusão + congestão → Furosemida EV + Vasodilatador (nitroglicerina/nitroprussiato se PA elevada/normal); manter BB se não houver choque/bradicardia.",
          "Perfil C (Frio e Úmido): má perfusão + congestão → Inotrópico (Dobutamina; ou Milrinona/Levosimendana se em uso crônico de BB!) + diurético cauteloso.",
          "Perfil L (Frio e Seco): má perfusão sem congestão → prova volêmica cautelosa e avaliar inotrópico se necessário.",
        ],
      },
    ],
    tables: [
      {
        title: "Integração HAS (Semana 1) × ICFEr (Semana 4): Fármacos em Comum",
        headers: ["Classe", "Papel na HAS (Semana 1)", "Papel na ICFEr (Semana 4)"],
        rows: [
          ["iECA / BRA (ou INRA)", "1ª linha anti-hipertensiva; nefroproteção", "Pilar 1 — reduz mortalidade (preferir Sacubitril/Valsartana se tolerado)"],
          ["Betabloqueadores", "Segunda linha (usar se DAC, taquiarritmia ou IC)", "Pilar 2 — reduz mortalidade (apenas Carvedilol, Bisoprolol, Metoprolol succ.)"],
          ["Espironolactona", "4º fármaco na HAS resistente", "Pilar 3 — reduz mortalidade em NYHA II–IV (FEVE ≤ 35–40%)"],
          ["Inibidores de SGLT2", "Benefício adicional se DM2/DRC associada", "Pilar 4 — reduz mortalidade/internação na ICFEr e ICFEp"],
          ["Anlodipino (BCC DHP)", "1ª linha anti-hipertensiva", "Seguro na ICFEr se HAS persistir (ao contrário de verapamil/diltiazem que são contraindicados!)"],
        ],
      },
    ],
    clinicalPearls: [
      "Bloqueadores de canal de cálcio NÃO di-hidropiridínicos (verapamil e diltiazem) são contraindicados na ICFEr por efeito inotrópico negativo!",
      "Ao trocar um iECA por sacubitril/valsartana (INRA), aguarde obrigatoriamente 36 horas de washout para evitar angioedema grave.",
    ],
  });

  // ==================== FLASHCARDS & QUIZ DE CARDIOLOGIA ====================
  R.registerFlashcards("cardiologia", 1, [
    {
      front: "Pela Diretriz Brasileira de Hipertensão Arterial 2025 (SBC), como é classificada uma PA de 132 × 84 mmHg e qual a meta geral de tratamento para hipertensos?",
      back: "Classificação: Pré-Hipertensão (120–139 / 80–89 mmHg).\nMeta terapêutica geral para hipertensos na DBHA 2025: PA < 130/80 mmHg.",
      tag: "DBHA 2025",
      source: "Diretriz Brasileira de HAS 2025 (SBC)",
    },
    {
      front: "Qual o 4º fármaco de escolha na Hipertensão Arterial Resistente?",
      back: "Espironolactona (25–50 mg/dia), após confirmar adesão, técnica de aferição, excluir avental branco e otimizar esquema tríplice (iECA/BRA + BCC + Tiazídico).",
      tag: "HAS Resistente",
      source: "SBC 2020 / 2025",
    },
    {
      front: "O que avalia a Manobra de Osler e quais são os principais critérios de HVE no ECG?",
      back: "Manobra de Osler (+): artéria radial segue palpável após insuflação do manguito acima da PAS → indica calcificação arterial / pseudo-hipertensão em idosos.\nECG HVE: Sokolow-Lyon (S V1 + R V5/V6 ≥ 35 mm) e Cornell (R aVL + S V3 > 28 mm ♂ / > 20 mm ♀).",
      tag: "Semiologia / ECG",
      source: "Roteiro Bloco 17 / SBC",
    },
  ]);

  R.registerFlashcards("cardiologia", 2, [
    {
      front: "Na Dissecção Aguda de Aorta com PA 210 × 120 mmHg e FC 105 bpm, qual classe farmacológica deve ser administrada PRIMEIRO e por quê?",
      back: "Betabloqueador EV (ex.: esmolol) ANTES do nitroprussiato!\nMotivo: reduzir FC (< 60 bpm) e dP/dt; usar vasodilatador isolado antes causaria taquicardia reflexa e aumentaria o estresse de cisalhamento na parede aórtica.",
      tag: "Emergência Hipertensiva",
      source: "SBC / SOCESP",
    },
  ]);

  R.registerFlashcards("cardiologia", 3, [
    {
      front: "Paciente com IAMCSST em DII, DIII e aVF chega hipotenso e com ausculta pulmonar limpa. Quais derivações adicionais solicitar e qual droga é contraindicada?",
      back: "Solicitar V3R e V4R (investigar IAM de Ventrículo Direito) e V7–V9 (parede posterior).\nContraindicados: Nitratos, morfina e diuréticos (reduzem pré-carga de VD e causam choque refratário!).",
      tag: "SCA / ECG",
      source: "Braunwald 13ª ed. / SBC",
    },
    {
      front: "Qual período pós-IAM apresenta maior risco de complicações mecânicas (ruptura de parede livre, septo ou músculo papilar) e qual a conduta antitrombótica em FA + IAM/ICP?",
      back: "3 a 7 dias pós-IAM (fase de infiltrado macrofágico/fagocitose e amolecimento da parede necrótica).\nFA + IAM/ICP: terapia tripla (DOAC + AAS + Clopidogrel) por até 1 mês, depois DOAC + Clopidogrel até 6–12 meses, depois DOAC isolado.",
      tag: "Morfofisiologia / DAPT",
      source: "Roteiro Bloco 17 / Braunwald",
    },
  ]);

  R.registerFlashcards("cardiologia", 4, [
    {
      front: "Quais são os 4 pilares farmacológicos que reduzem mortalidade na ICFEr (FEVE ≤ 40%) e qual o cuidado na troca de iECA para sacubitril/valsartana?",
      back: "1) INRA (sacubitril/valsartana) ou iECA/BRA\n2) Betabloqueador (carvedilol, bisoprolol ou succinato de metoprolol)\n3) Antagonista mineralocorticoide (espironolactona)\n4) iSGLT2 (dapagliflozina/empagliflozina).\nWashout obrigatório de 36 horas entre última dose de iECA e início do sacubitril/valsartana.",
      tag: "ICFEr SBC 2026",
      source: "Diretriz Brasileira de IC 2026 (SBC)",
    },
    {
      front: "Na Ressonância Magnética Cardíaca (RMC), como o padrão de Realce Tardio pelo Gadolínio (LGE) diferencia cardiomiopatia isquêmica de não-isquêmica?",
      back: "Isquêmica: realce tardio subendocárdico ou transmural respeitando território de artéria coronária.\nNão-isquêmica: padrão mesocárdico (ex. miocardite/dilatada), epicárdico ou subendocárdico difuso circunferencial (ex. amiloidose).",
      tag: "Imagem / Morfofisiologia",
      source: "Roteiro Bloco 17 / SBC 2026",
    },
  ]);

  R.registerQuizQuestions("cardiologia", 1, [
    {
      stem: "De acordo com a Diretriz Brasileira de Hipertensão Arterial – 2025 (SBC/SBN/SBH), um paciente com PA média de consultório de 128 × 82 mmHg encontra-se em qual classificação?",
      options: [
        "Pressão arterial normal.",
        "Pré-hipertensão.",
        "Hipertensão estágio 1.",
        "Hipertensão sistólica isolada.",
      ],
      answerIndex: 1,
      explanation: "A DBHA 2025 define Pressão Normal como < 120 E < 80 mmHg, e Pré-Hipertensão como PAS 120–139 E/OU PAD 80–89 mmHg.",
      source: "Diretriz Brasileira de HAS 2025 (SBC)",
    },
  ]);

  R.registerQuizQuestions("cardiologia", 2, [
    {
      stem: "Mulher de 62 anos com abandono de anti-hipertensivos procura UBS assintomática, apenas ansiosa por discussão familiar, com PA = 194 × 112 mmHg. Exame neurológico, cardiovascular, pulmonar e fundoscopia normais. Qual a classificação e conduta mais adequada?",
      options: [
        "Emergência hipertensiva; nitroprussiato de sódio EV imediato.",
        "Urgência hipertensiva / Pseudocrise; tranquilizar, retomar medicação oral habitual e reavaliar precocemente, sem nifedipino SL.",
        "Urgência hipertensiva; nifedipino sublingual 10 mg para normalizar PA em 15 min.",
        "AVC hipertensivo subclínico; furosemida EV em bolus.",
      ],
      answerIndex: 1,
      explanation: "Sem lesão aguda de órgão-alvo, não é emergência hipertensiva. Reduções rápidas com nifedipino SL são contraindicadas pelo risco de isquemia cerebral/miocárdica; deve-se retomar/ajustar terapia oral gradualmente.",
      source: "SBC / SOCESP",
    },
  ]);

  R.registerQuizQuestions("cardiologia", 3, [
    {
      stem: "Homem de 60 anos com dor precordial típica há 90 minutos apresenta supradesnivelamento de ST de 3 mm em V1, V2, V3 e V4. Hospital local não dispõe de hemodinâmica e a transferência demorará 180 minutos. Não há contraindicações à trombólise. Qual a melhor conduta de reperfusão?",
      options: [
        "Transferir imediatamente sem trombólise, pois angioplastia sempre supera fibrinólise.",
        "Realizar fibrinólise química imediata (porta-agulha ≤ 30 min) e transferir para cinecoronariografia (estratégia fármaco-invasiva).",
        "Aguardar resultado da troponina seriada em 3 horas antes de decidir.",
        "Tratar apenas com AAS, clopidogrel e enoxaparina conservadoramente.",
      ],
      answerIndex: 1,
      explanation: "Quando o tempo esperado para ICP primária ultrapassa 120 minutos desde o diagnóstico, a fibrinólise imediata (com sintomas ≤ 12h) seguida de transferência para cateterismo em 2–24h reduz mortalidade e preserva miocárdio.",
      source: "Braunwald 13ª ed. / SBC",
    },
  ]);

  R.registerQuizQuestions("cardiologia", 4, [
    {
      stem: "Paciente com ICFEr (FEVE 30%), NYHA II, hipertenso, em uso de enalapril 20 mg 12/12h, carvedilol 25 mg 12/12h, espironolactona 25 mg/dia e dapagliflozina 10 mg/dia, mantém sintomas leves. Ao optar por substituir o enalapril por sacubitril/valsartana, qual cuidado é obrigatório?",
      options: [
        "Suspender o carvedilol antes da troca.",
        "Respeitar intervalo de washout de 36 horas após a última dose de enalapril antes de iniciar sacubitril/valsartana.",
        "Associar enalapril + sacubitril/valsartana por 7 dias na transição.",
        "Suspender a dapagliflozina pelo risco de hipotensão.",
      ],
      answerIndex: 1,
      explanation: "A sobreposição de iECA com sacubitril (inibidor da neprilisina) eleva bradicinina e causa alto risco de angioedema grave. É obrigatório aguardar 36h de washout do iECA (não é necessário washout se estava em BRA).",
      source: "Diretriz Brasileira de IC 2026 (SBC)",
    },
  ]);
})(window);
