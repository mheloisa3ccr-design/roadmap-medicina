/**
 * nefrologia.js — Módulo Extensível OCP (4 Semanas Temáticas)
 * Conteúdo alinhado a Riella (7ª), Brenner & Rector (12ª), Guyton & Hall (15ª),
 * KDIGO (AKI 2012/AKD & CKD 2024), Diretrizes SBN (até 2026) e Porto & Porto (9ª).
 */
(function (global) {
  "use strict";
  const R = global.StudyRoadmap;
  if (!R) return;

  R.registerArea({
    id: "nefrologia",
    name: "Nefrologia",
    shortName: "Nefro",
    color: "#78b0c4",
    description: "Distúrbios hidroeletrolíticos e ácido-básicos, IRA/LRA, DRC + preparo para TRS/Hemodiálise (KDIGO 2024) e Glomerulopatias.",
  });

  // ==================== SEMANA 1 ====================
  R.registerWeek({
    areaId: "nefrologia",
    weekNumber: 1,
    title: "Distúrbios Hidroeletrolíticos e Ácido-Básicos",
    subtitle: "Fisiologia renal (Guyton), sódio, potássio, tubulopatias, gap osmolar e interpretação sistemática de gasometria.",
    practicalActivity:
      "Foco fisiológico-clínico: revisar reabsorção tubular no néfron e tubulopatias (Fanconi, Bartter, Gitelman, Liddle), diferenciar hiperaldosteronismo e HAS renovascular, checar coleta correta da gasometria (arterial vs venosa) e aplicar o método em 5 passos + gap osmolar.",
    references: [
      "Guyton & Hall – Tratado de Fisiologia Médica, 15ª ed. (2025) – Regulação renal e equilíbrio ácido-básico",
      "Miguel Carlos Riella – Princípios de Nefrologia e Distúrbios Hidroeletrolíticos, 7ª ed. (2024)",
      "Brenner & Rector – The Kidney, 12ª ed. (2026)",
      "Harrison – Principles of Internal Medicine, 22ª ed. (2025)",
    ],
    images: [
      {
        src: "assets/images/open_diagrams/nephron_diagram.svg",
        title: "Fisiologia Segmentar do Néfron",
        caption: "Reabsorção de Na⁺, K⁺, H₂O e secreção de H⁺/K⁺ ao longo dos segmentos tubulares (base para compreensão de diuréticos e distúrbios eletrolíticos).",
        license: "CC BY-SA 4.0 (Wikimedia Commons)",
      },
    ],
    topics: [
      {
        id: "nefro_s1_fisiologia",
        title: "Fisiologia Renal Aplicada: Regulação Hídrica, Eletrolítica e Ácido-Básica",
        tag: "Base Fisiológica",
        summary: "Cada segmento do néfron possui transportadores específicos que explicam tanto os distúrbios primários quanto o mecanismo dos diuréticos.",
        bullets: [
          "Túbulo Contorcido Proximal (TCP): reabsorve ~65% do Na⁺ e H₂O e ~85% do HCO₃⁻ filtrado (via anidrase carbônica; alvo da acetazolamida). Acidose tubular renal tipo 2 (proximal) decorre da falha nessa reabsorção.",
          "Alça de Henle (ramo ascendente espesso): cotransportador Na⁺-K⁺-2Cl⁻ (NKCC2, inibido pela furosemida) cria o gradiente medular hipertônico para concentração urinária; é impermeável à água.",
          "Túbulo Contorcido Distal (TCD): cotransportador Na⁺-Cl⁻ (NCC, inibido por tiazídicos) e reabsorção de Ca²⁺ regulada por PTH.",
          "Ducto Coletor Cortical: células principais (canais ENaC estimulados por aldosterona → reabsorvem Na⁺ e criam lúmen negativo que secreta K⁺) e células intercaladas alfa (secretam H⁺ via H⁺-ATPase → alvo da ATR tipo 1 distal).",
          "Tubulopatias Clássicas e Equivalência a Diuréticos: Síndrome de Fanconi (disfunção global do TCP — glicosúria normoglicêmica, fosfatúria, aminoacidúria, ATR tipo 2; equivalente à acetazolamida); Síndrome de Bartter (mutação no NKCC2 da alça espessa — simula uso crônico de furosemida: hipocalemia, alcalose metabólica, hipercalciúria); Síndrome de Gitelman (mutação no NCC do TCD — simula tiazídico: hipocalemia, alcalose metabólica, hipomagnesemia e HIPOCALCIÚRIA); Síndrome de Liddle (hiperativação de ENaC — pseudo-hiperaldosteronismo com HAS, hipocalemia, alcalose, renina e aldosterona suprimidas; trata-se com amilorida!).",
          "Regulação hídrica e Eixo SRAA (Hiperaldosteronismo vs HAS Renovascular): osmorreceptores hipotalâmicos liberam ADH, inserindo AQP2 no ducto coletor. No Hiperaldosteronismo Primário (adenoma/hiperplasia adrenal): ↑ aldosterona, renina SUPRIMIDA, HAS + hipocalemia + alcalose metabólica. Na HAS Renovascular (estenose de artéria renal): ↑ renina E ↑ aldosterona (hiperaldo secundário).",
        ],
      },
      {
        id: "nefro_s1_sodio",
        title: "Distúrbios do Sódio: Hiponatremia e Hipernatremia",
        tag: "Eletrólitos",
        summary: "Alterações do Na⁺ sérico (VN: 135–145 mEq/L) refletem primariamente distúrbios da água corporal livre em relação ao sódio trocável.",
        bullets: [
          "Hiponatremia (< 135 mEq/L): 1º passo é checar osmolalidade plasmática (2×Na + Glicose/18). Descartar pseudo-hiponatremia (hipertrigliceridemia/paraproteinemia) e hiponatremia hipertônica (hiperglicemia: corrigir Na⁺ em +1,6 mEq/L por 100 mg/dL acima de 100, ou +2,4 se > 400).",
          "Hiponatremia hipotônica por volemia: Hipovolêmica (NaU < 20 mEq/L = perda extrarrenal; NaU > 20 = diuréticos/perda renal); Hipervolêmica (ICC, cirrose, síndrome nefrótica); Euvolêmica (SIADH, hipotireoidismo, insuficiência adrenal, polidipsia). Na SIADH: osmolalidade urinária > 100 mOsm/kg e NaU > 30–40 mEq/L.",
          "Conduta na Hiponatremia: se sintomas graves (convulsão, coma, rebaixamento) → NaCl 3% em bolus 100–150 mL em 10–20 min (elevar 4–6 mEq/L rápido). Limite máximo de correção: ≤ 8–10 mEq/L em 24h (≤ 6–8 em alto risco: etilismo, desnutrição, hipocalemia) para prevenir Síndrome de Desmielinização Osmótica (SDO).",
          "Hipernatremia (> 145 mEq/L): sempre significa déficit relativo de água (estado hiperosmolar). Causas: perda de água livre (diabetes insipidus central ou nefrogênico), perdas GI/febre com acesso restrito à água (idosos/UTI). Correção: água livre VO/enteral ou SG 5% / NaCl 0,45% EV, reduzindo Na⁺ no máximo 10–12 mEq/L/24h (evitar edema cerebral).",
        ],
        alert: "Nunca corrija hiponatremia crônica rapidamente (> 8–10 mEq/L/24h)! Se ocorrer hipercorreção, rebaixar o Na⁺ com SG 5% e/ou desmopressina (DDAVP).",
      },
      {
        id: "nefro_s1_potassio",
        title: "Distúrbios do Potássio: Hipocalemia e Hipercalemia",
        tag: "Emergência",
        summary: "O K⁺ (VN: 3,5–5,0 mEq/L) determina o potencial de repouso da membrana celular; alterações ameaçam a vida por arritmias.",
        bullets: [
          "Hipocalemia (< 3,5 mEq/L): causas incluem perdas GI (diarreia, vômitos via alcalose + hiperaldosteronismo secundário), diuréticos (alça/tiazídicos), redistribuição (insulina, beta-2 agonistas, alcalose) e hipomagnesemia associada.",
          "ECG na Hipocalemia: achatamento/inversão de onda T, depressão de ST, onda U proeminente e aumento aparente do QT (QTU). Reposição: preferir KCl VO se leve/moderada; EV em bomba se < 2,5–3,0 ou sintomática/ECG alterado (velocidade usual 10–20 mEq/h periférico; máximo 40 mEq/h em acesso central com monitorização). Sempre dosar e repor Mg²⁺!",
          "Hipercalemia (> 5,0–5,5 mEq/L): descartar pseudo-hipercalemia (hemólise na coleta). Causas: LRA/DRC, iECA/BRA/espironolactona, acidose metabólica, lise tumoral/rabdomiólise, hipoaldosteronismo.",
          "Sequência ECG da Hipercalemia: 1) Onda T apiculada ('em tenda'); 2) Achatamento de onda P e alargamento de PR; 3) Alargamento de QRS; 4) Padrão sinusoidal → FV/assistolia.",
          "Tratamento da Hipercalemia grave ou com alteração no ECG: (1) Estabilizar membrana: Gluconato de cálcio 10% 10 mL EV em 2–5 min (não reduz K⁺, protege o coração!); (2) Shift intracelular: Insulina regular 10 UI + Glicose 50% 50 mL (se glicemia < 250) + Beta-2 inalatório (salbutamol); Bicarbonato EV apenas se acidose metabólica associada; (3) Eliminar K⁺ do corpo: Furosemida (se diurese), resinas/quelantes (SZC/patiromer ou poliestirenossulfonato), ou Hemodiálise de urgência.",
        ],
        alert: "Em hipercalemia COM alteração de ECG, a PRIMEIRA medida imediata é Gluconato de Cálcio 10% EV (início em 1–3 min)!",
      },
      {
        id: "nefro_s1_gasometria",
        title: "Equilíbrio Ácido-Básico e Interpretação de Gasometria (Passo a Passo)",
        tag: "Gasometria",
        summary: "Método sistemático em 5 passos para identificar distúrbios simples, mistos, ânion gap e compensação esperada.",
        bullets: [
          "Valores de referência (gasometria arterial): pH 7,35–7,45 | PaCO₂ 35–45 mmHg | HCO₃⁻ 22–26 mEq/L | BE -2 a +2.",
          "Passo 1 (pH): < 7,35 = acidemia; > 7,45 = alcalemia. (Atenção: pH normal não exclui distúrbio misto se PaCO₂ e HCO₃⁻ estiverem alterados!).",
          "Passo 2 (Distúrbio Primário): Na acidemia, se HCO₃⁻ baixo → acidose metabólica; se PaCO₂ alta → acidose respiratória. Na alcalemia, se HCO₃⁻ alto → alcalose metabólica; se PaCO₂ baixa → alcalose respiratória.",
          "Passo 3 (Compensação Esperada): Acidose Metabólica (Fórmula de Winter): PaCO₂ esp = 1,5 × HCO₃⁻ + 8 (± 2). Se PaCO₂ medida > esperada → há acidose respiratória associada; se menor → alcalose respiratória associada. Alcalose Metabólica: PaCO₂ esp ≈ HCO₃⁻ + 15 (ou 0,7 × ΔHCO₃⁻ + 40). Acidose Respiratória: HCO₃⁻ sobe ~1 mEq/L por 10 mmHg de PaCO₂ (aguda) ou ~3,5–4 (crônica). Alcalose Respiratória: cai ~2 (aguda) ou ~4–5 (crônica).",
          "Passo 4 (Ânion Gap e Gap Osmolar): AG = Na⁺ - (Cl⁻ + HCO₃⁻), VN: 8–12 mEq/L (corrigir pela albumina: +2,5 para cada 1 g/dL abaixo de 4,0). AG elevado (GOLDMARK): cetoacidose, acidose lática, uremia, metanol, etilenoglicol, salicilatos. Em suspeita de intoxicação alcoólica, calcular Gap Osmolar = Osm medida − (2×Na + Glicose/18 + Ureia/6): se > 10 mOsm/kg, confirma substância osmoticamente ativa não medida (metanol/etilenoglicol). AG normal (hiperclorêmica): diarreia, ATR tipos 1, 2 e 4, infusão excessiva de SF 0,9%.",
          "Passo 5 (Delta-Delta e Coleta Adequada): ΔAG / ΔHCO₃⁻ (< 1 = hiperclorêmica associada; 1–2 = AG elevado pura; > 2 = alcalose metabólica associada). Coleta de gasometria: seringa previamente heparinizada sem excesso de heparina líquida, retirar bolhas de ar e processar imediatamente (ou em gelo se demora > 15 min) para evitar queda falsa de pH e PaO₂; a gasometria venosa central/periférica valida pH (~0,03–0,04 menor) e HCO₃⁻ (~1–2 maior), mas NÃO substitui PaO₂!",
        ],
      },
    ],
    tables: [
      {
        title: "Diagnóstico Diferencial das Acidoses Metabólicas",
        headers: ["Tipo", "Ânion Gap", "Potássio Sérico", "Principais Causas"],
        rows: [
          ["AG Aumentado (Normoclorêmica)", "> 12 mEq/L", "Normal ou Alto", "Acidose lática, Cetoacidose (CAD/alcoólica), Uremia (DRC/LRA), Intoxicações (metanol, etilenoglicol, salicilato)"],
          ["AG Normal (Hiperclorêmica) com K⁺ baixo", "8–12 mEq/L", "Baixo", "Diarreia / fístulas entéricas, ATR tipo 2 (proximal), ATR tipo 1 (distal clássica), Acetazolamida"],
          ["AG Normal (Hiperclorêmica) com K⁺ alto", "8–12 mEq/L", "Alto", "ATR tipo 4 (hipoaldosteronismo hiporreninêmico — DM, iECA/BRA, AINE), Uropatia obstrutiva"],
        ],
      },
    ],
    clinicalPearls: [
      "Na alcalose metabólica por vômitos ou diuréticos (Cl⁻ urinário < 20 mEq/L = cloro-responsiva), o tratamento é hidratação com SF 0,9% + reposição de KCl.",
      "Para cada queda de 1 g/dL na albumina abaixo de 4 g/dL, some 2,5 mEq/L ao Ânion Gap calculado para não perder uma acidose de AG elevado oculta!",
    ],
  });

  // ==================== SEMANA 2 ====================
  R.registerWeek({
    areaId: "nefrologia",
    weekNumber: 2,
    title: "Lesão Renal Aguda (LRA)",
    subtitle: "Definição e estadiamento KDIGO, diferenciação pré-renal vs NTA vs pós-renal, investigação e indicações de TRS.",
    practicalActivity:
      "Exercício de raciocínio clínico: diante de elevação aguda de creatinina, aplicar critérios KDIGO, calcular FENa/FEUreia, analisar sedimento urinário e decidir manejo volêmico ou diálise de urgência.",
    references: [
      "KDIGO Clinical Practice Guideline for Acute Kidney Injury (AKI) & AKD updates",
      "Riella – Princípios de Nefrologia, 7ª ed. (2024)",
      "Brenner & Rector – The Kidney, 12ª ed. (2026)",
      "Diretrizes SBN – Injúria Renal Aguda",
    ],
    topics: [
      {
        id: "nefro_s2_definicao",
        title: "Definição e Classificação KDIGO da Lesão Renal Aguda",
        tag: "Critérios KDIGO",
        summary: "A LRA é definida pela elevação abrupta da creatinina sérica ou redução do débito urinário em horas a dias.",
        bullets: [
          "Diagnóstico KDIGO (qualquer 1 dos 3): (1) ↑ Cr ≥ 0,3 mg/dL em 48 horas; OU (2) ↑ Cr ≥ 1,5× o valor basal (presumido/ocorrido nos últimos 7 dias); OU (3) Débito urinário < 0,5 mL/kg/h por ≥ 6 horas.",
          "Estágio 1: Cr 1,5–1,9× basal (ou ↑ ≥ 0,3 mg/dL) OU diurese < 0,5 mL/kg/h por 6–12h.",
          "Estágio 2: Cr 2,0–2,9× basal OU diurese < 0,5 mL/kg/h por ≥ 12h.",
          "Estágio 3: Cr ≥ 3,0× basal OU Cr ≥ 4,0 mg/dL OU início de TRS OU anúria ≥ 12h (diurese < 0,3 mL/kg/h por ≥ 24h).",
        ],
      },
      {
        id: "nefro_s2_etiologias",
        title: "Etiologias Pré-Renais, Renais (Intrínsecas) e Pós-Renais",
        tag: "Diagnóstico Etiológico",
        summary: "Identificar a categoria anatômica direciona o tratamento imediato (reposição volêmica vs desobstrução vs suspensão de nefrotoxinas).",
        bullets: [
          "Pré-Renal (~55–60%): hipoperfusão sem dano estrutural (desidratação, hemorragia, sepse precoce, Síndrome Cardiorrenal [SCR tipo 1: IC aguda levando a IRA], cirrose avançada / Síndrome Hepatorrenal [SHR — vasoconstrição esplâncnica com resposta à albumina EV + terlipressina], associação AINE + iECA/BRA). Reversível se corrigida precocemente.",
          "Renal Intrínseca (~35%): Necrose Tubular Aguda (NTA isquêmica ou nefrotóxica), Nefrite Intersticial Aguda (NIA: tríade febre + rash + eosinofilia/eosinofilúria por beta-lactâmicos/IBP/AINEs), Glomerulonefrites rapidamente progressivas e Microangiopatias trombóticas.",
          "Nefrotoxicidade Medicamentosa (Mecanismos Essenciais): Contraste iodado (vasoconstrição medular + estresse oxidativo — prevenir com hidratação SF 0,9%); Aciclovir (precipitação de cristais intratubulares — prevenir com hidratação + infusão lenta); Anfotericina B (vasoconstrição aferente + lesão tubular distal com perda de K⁺/Mg²⁺ e ATR tipo 1); Aminoglicosídeos e Polimixina B (lesão direta do TCP — LRA tipicamente NÃO oligúrica e hipomagnesemia); AINEs (vasoconstrição aferente por inibição de prostaglandinas + NIA).",
          "Pós-Renal (~5–10%): obstrução bilateral ou de rim único (HPB com globo vesical palpável/submacicez suprapúbica, neoplasia pélvica, litíase bilateral, coágulos). US mostra hidronefrose; sondagem vesical (SVD) ou nefrostomia desobstrui rapidamente!",
        ],
      },
      {
        id: "nefro_s2_investigacao",
        title: "Investigação Clínica, Laboratorial e Índices Urinários",
        tag: "Propedêutica",
        summary: "Urina tipo 1 (EAS), bioquímica urinária e ultrassonografia renal diferenciam LRA pré-renal de NTA.",
        bullets: [
          "Pré-renal: NaU < 20 mEq/L, FENa < 1%, Osmolaridade urinária > 500 mOsm/kg, Relação Ureia/Cr sérica > 40, cilindros hialinos.",
          "NTA: NaU > 40 mEq/L, FENa > 2%, Osmolaridade urinária < 350 mOsm/kg, cilindros granulosos pigmentados ('marrom-barrentos') e células epiteliais tubulares.",
          "Atenção ao uso de diuréticos: furosemida eleva artificialmente a FENa — nesse caso usar FEUreia (< 35% sugere pré-renal; > 50% sugere NTA).",
          "Sempre checar CPK (rabdomiólise), gasometria, eletrólitos (K⁺, Ca²⁺, P), ácido úrico/LDH (lise tumoral) e US renal (diferenciar LRA de DRC agudizada: rins reduzidos com perda da relação córtico-medular sugerem DRC).",
        ],
        alert: "Nem todo rim de tamanho normal exclui DRC! Nefropatia diabética, amiloidose, HIV e doença renal policística cursam com rins de tamanho normal ou aumentado.",
      },
      {
        id: "nefro_s2_tratamento_trs",
        title: "Tratamento Conservador e Indicações de TRS / Hemodiálise de Urgência",
        tag: "Conduta Crítica",
        summary: "Corrigir volemia, suspender nefrotoxinas, ajustar doses de fármacos e reconhecer as indicações absolutas de diálise (AEIOU).",
        bullets: [
          "Manejo clínico: otimizar perfusão renal (cristaloides balanceados em hipovolemia; evitar sobrecarga hídrica), suspender AINEs/aminoglicosídeos/metformina, ajustar antimicrobianos pelo ClCr.",
          "Não usar 'furosemida para transformar LRA oligúrica em não oligúrica' como terapia curativa — diurético só é indicado para tratar congestão/hipervolemia em paciente responsivo.",
          "Indicações Clássicas de Hemodiálise de Urgência (Mnemônico AEIOU): A = Acidose metabólica grave refratária (pH < 7,1–7,15); E = Eletrólitos (Hipercalemia > 6,5 ou com alterações ECG refratária); I = Intoxicações dialisáveis (Lítio, Metanol, Etilenoglicol, Salicilatos); O = Overload (Edema agudo de pulmão / hipervolemia refratária a diuréticos); U = Uremia sintomática (encefalopatia urêmica, pericardite urêmica, sangramento urêmico).",
        ],
      },
    ],
    tables: [
      {
        title: "Diferenciação Laboratorial: LRA Pré-Renal vs Necrose Tubular Aguda (NTA)",
        headers: ["Parâmetro", "Pré-Renal", "NTA (Intrínseca)"],
        rows: [
          ["Sódio Urinário (NaU)", "< 20 mEq/L", "> 40 mEq/L"],
          ["Fração de Excreção de Na⁺ (FENa)", "< 1%", "> 2%"],
          ["FEUreia (preferir se usou diurético)", "< 35%", "> 50%"],
          ["Osmolaridade Urinária", "> 500 mOsm/kg", "< 350 mOsm/kg"],
          ["Relação Ureia / Creatinina sérica", "> 40:1", "10–15:1"],
          ["Sedimento Urinário (EAS)", "Normal ou cilindros hialinos", "Cilindros granulosos marrons e células tubulares"],
        ],
      },
    ],
    clinicalPearls: [
      "Na rabdomiólise (CPK > 5.000–10.000 U/L), o tratamento fundamental é hidratação venosa vigorosa precoce com cristaloides visando débito urinário de 200–300 mL/h.",
      "Pericardite urêmica e encefalopatia urêmica são indicações imediatas de hemodiálise, independentemente do valor isolado da ureia.",
    ],
  });

  // ==================== SEMANA 3 ====================
  R.registerWeek({
    areaId: "nefrologia",
    weekNumber: 3,
    title: "Doença Renal Crônica (DRC) e Preparo para TRS / Hemodiálise",
    subtitle: "Limitações da creatinina, CKD-EPI 2021, estadiamento KDIGO 2024 (G/A), nefroproteção, anemia, DMO-DRC, nutrição e preparo/princípios da hemodiálise.",
    practicalActivity:
      "Calcular TFG pela equação CKD-EPI 2021, classificar na matriz CGA (KDIGO 2024), prescrever nefroproteção e realizar a vivência prática no Centro de Hemodiálise (exame da FAV — frêmito/sopro —, ganho de peso interdialítico e manejo de hipotensão intradialítica).",
    references: [
      "KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of CKD",
      "Diretrizes SBN e PCDT Doença Renal Crônica (MS Brasil)",
      "Riella – Princípios de Nefrologia, 7ª ed. (2024)",
      "Brazil between guidelines and reality: CKD care (BJN 2026)",
    ],
    topics: [
      {
        id: "nefro_s3_definicao_estadiamento",
        title: "Definição, Principais Causas e Estadiamento KDIGO 2024 (CGA)",
        tag: "KDIGO 2024",
        summary: "DRC é definida por anormalidade estrutural ou funcional renal por > 3 meses com implicações para a saúde.",
        bullets: [
          "Critérios (> 3 meses): TFG < 60 mL/min/1,73m² OU marcadores de dano renal (albuminúria RAC ≥ 30 mg/g, hematúria glomerular, alterações tubulares/histológicas ou em exame de imagem).",
          "Principais causas e Doença Renal do Diabetes (DRD): (1) Diabetes Mellitus (principal causa global: evolui com hiperfiltração glomerular → albuminúria A2 → macroalbuminúria A3 → queda de TFG; rastrear anualmente com Cr/TFG + RAC desde o diagnóstico no DM2 e após 5 anos no DM1); (2) Hipertensão Arterial Sistêmica; (3) Glomerulopatias; (4) Doença Renal Policística e causas obstrutivas.",
          "Avaliação da Função Renal e Limitações da Creatinina Sérica: a creatinina sofre influência de massa muscular, sexo, dieta/suplementos e secreção tubular (fármacos como trimetoprima/cimetidina elevam Cr sem reduzir TFG!), além de ter curva hiperbólica (só ultrapassa 1,2–1,4 mg/dL quando > 50% da TFG já foi perdida!). Usar CKD-EPI 2021 (sem ajuste racial; cistatina C em casos duvidosos) → G1 (≥ 90), G2 (60–89), G3a (45–59), G3b (30–44), G4 (15–29), G5 (< 15 ou diálise). Albuminúria: A1 (< 30), A2 (30–300), A3 (> 300 mg/g).",
        ],
      },
      {
        id: "nefro_s3_nefroprotecao",
        title: "Progressão da DRC e Abordagem Terapêutica (Pilares KDIGO 2024)",
        tag: "Terapêutica Atualizada",
        summary: "O KDIGO 2024 consolidou os 4 pilares da nefroproteção + controle pressórico e metabólico.",
        bullets: [
          "Bloqueio do SRAA (iECA ou BRA): primeira escolha se albuminúria (A2/A3) com ou sem DM; nunca associar iECA + BRA. Queda inicial de até 30% na TFG após início é hemodinâmica e esperada (não suspender se ≤ 30% e sem hipercalemia refratária).",
          "Inibidores de SGLT2 (dapagliflozina / empagliflozina): recomendados pelo KDIGO 2024 para adultos com DRC e TFG ≥ 20 mL/min/1,73m² (com ou sem diabetes!) se RAC ≥ 200 mg/g ou IC, e sugeridos se TFG 20–45 com RAC < 200. Podem ser mantidos mesmo se TFG cair < 20 após iniciados, até iniciar diálise.",
          "Finerenona (antagonista mineralocorticoide não esteroidal): indicada no DM2 + DRC com TFG > 25, K⁺ normal e albuminúria persistente > 30 mg/g apesar de dose máxima tolerada de iECA/BRA.",
          "Agonistas de GLP-1 (semaglutida): benefício cardiorrenal adicional em DM2 + DRC.",
          "Alvo de PA (KDIGO 2024): PAS < 120 mmHg quando aferida de forma padronizada e tolerada (SBC 2025: meta geral < 130/80 mmHg). Estatina indicada para maioria dos pacientes ≥ 50 anos com DRC (ou < 50 com alto risco CV).",
        ],
        alert: "Atualização KDIGO 2024: iSGLT2 inicia-se a partir de TFG ≥ 20 mL/min/1,73m² (não exige mais TFG ≥ 30) e beneficia DRC mesmo SEM diabetes!",
      },
      {
        id: "nefro_s3_anemia",
        title: "Anemia da Doença Renal Crônica",
        tag: "Complicações",
        summary: "Anemia normocítica normocrômica por deficiência relativa de eritropoetina (EPO) e alterações no metabolismo do ferro.",
        bullets: [
          "Investigação obrigatória antes de iniciar EPO: hemograma, reticulócitos, ferritina sérica, saturação de transferrina (TSAT), B12 e folato; descartar sangramento oculto.",
          "Reposição de Ferro (antes de AEE): indicada se Ferritina ≤ 500 ng/mL e TSAT ≤ 30% (em não dialíticos testar VO ou EV; em hemodiálise preferir ferro EV).",
          "Agentes Estimuladores da Eritropoese (AEE — epoetina alfa, darbepoetina): iniciar quando Hb < 10 g/dL após estoques de ferro adequados. Alvo de Hb: 10–11,5 g/dL (NUNCA mirar Hb > 13 g/dL pelo risco aumentado de AVC, trombose e mortalidade!).",
        ],
      },
      {
        id: "nefro_s3_dmo",
        title: "Distúrbios Minerais e Ósseos da DRC (DMO-DRC) e Alterações Metabólicas",
        tag: "Metabolismo Ósseo",
        summary: "Retenção de fósforo, déficit de calcitriol e hipocalcemia levam ao hiperparatireoidismo secundário e doença óssea de alto remodelamento.",
        bullets: [
          "Fisiopatologia em cascata: ↓ TFG → ↑ FGF-23 (precocemente!) e retenção de fósforo + ↓ 1-alfa-hidroxilase renal → ↓ calcitriol (1,25-(OH)₂D) → ↓ absorção intestinal de Ca²⁺ → hipocalcemia → ↑ PTH (hiperparatireoidismo secundário → osteíte fibrosa cística).",
          "Manejo sequencial: (1) Restrição dietética de fósforo (evitar ultraprocessados com aditivos fosfatados) + quelantes de fósforo às refeições (carbonato de cálcio se Ca²⁺ normal/baixo; sevelamer se Ca²⁺ alto ou calcificação vascular); (2) Repor vitamina D (colecalciferol se 25-OH-D baixa) e análogos ativos (calcitriol/paricalcitol) se PTH persistentemente elevado; (3) Calcimiméticos (cinacalcete) na diálise se PTH muito elevado.",
          "Acidose metabólica crônica e Terapia Nutricional Conservadora: repor bicarbonato de sódio VO quando HCO₃⁻ < 22 mEq/L (ou < 18 mEq/L KDIGO 2024). Na nutrição em DRC G3–G5 não dialítica: ingestão proteica moderada (~0,8 g/kg/dia, evitando excesso > 1,3 g/kg/dia sem induzir desnutrição), restrição de sódio (< 2 g/dia), controle de fósforo (evitar aditivos fosfatados) e potássio conforme nível sérico.",
        ],
      },
      {
        id: "nefro_s3_trs_hemodialise",
        title: "Preparo para TRS, Modalidades Dialíticas e Prática em Hemodiálise",
        tag: "TRS & Hemodiálise",
        summary: "Integrado ao cuidado da DRC avançada (G4–G5): confecção oportuna da FAV, princípios físicos da diálise e manejo das intercorrências.",
        bullets: [
          "Quando preparar e iniciar TRS eletiva: encaminhar ao nefrologista a partir de G4 (TFG < 30); confeccionar Fístula Arteriovenosa (FAV — maturação 4–8 semanas) preservando veias do membro superior não dominante (nunca aferir PA, coletar sangue ou puncionar veia subclávia no candidato a FAV!). Iniciar diálise eletiva na G5 (TFG ~5–10) por sintomas urêmicos, sobrecarga ou distúrbios refratários. Modalidades: Transplante Renal (melhor sobrevida), Hemodiálise e Diálise Peritoneal.",
          "Princípios da Hemodiálise: Difusão (remoção de ureia, Cr, K⁺ contra fluxo do dialisato; adequação Kt/V ≥ 1,2) e Ultrafiltração (remoção de volume por pressão transmembrana visando 'peso seco'). Acessos: FAV nativa (menor infecção) > Enxerto PTFE > Cateter tunelizado > Cateter temporário.",
          "Semiologia e Intercorrências na Sessão de HD: palpar frêmito contínuo e auscultar sopro da FAV. Hipotensão intradialítica (mais comum!) → Trendelenburg + reduzir/pausar ultrafiltração + bolus pequeno SF 0,9%. Síndrome do Desequilíbrio Dialítico (edema cerebral nas primeiras sessões por remoção rápida de ureia plasmática → prevenir com sessões iniciais curtas e baixo fluxo).",
        ],
      },
    ],
    tables: [
      {
        title: "Estadiamento KDIGO 2024 da DRC por Taxa de Filtração Glomerular",
        headers: ["Categoria", "TFG (mL/min/1,73m²)", "Descrição", "Ação Principal"],
        rows: [
          ["G1", "≥ 90", "Normal ou alta (com marcador de lesão)", "Tratar causa base, reduzir risco CV"],
          ["G2", "60–89", "Levemente diminuída", "Estimar progressão, controle PA/glicemia"],
          ["G3a", "45–59", "Leve a moderadamente diminuída", "Avaliar nefroproteção (iECA/BRA + iSGLT2)"],
          ["G3b", "30–44", "Moderada a gravemente diminuída", "Rastrear anemia, DMO-DRC e acidose; ajustar fármacos"],
          ["G4", "15–29", "Gravemente diminuída", "Encaminhar/acompanhar com nefrologista; preparar TRS/fístula"],
          ["G5", "< 15", "Falência renal", "Iniciar TRS quando uremia sintomática/indicação clínica"],
        ],
      },
    ],
    clinicalPearls: [
      "Na DRC avançada, a preparação para diálise (confecção de fístula arteriovenosa — FAV) deve começar idealmente em G4/G5 precoce, preservando veias do membro superior não dominante (evitar punções na veia cefálica/basílica!).",
      "A primeira alteração bioquímica do DMO-DRC é o aumento de FGF-23 (antes mesmo da hiperfosfatemia franca).",
    ],
  });

  // ==================== SEMANA 4 ====================
  R.registerWeek({
    areaId: "nefrologia",
    weekNumber: 4,
    title: "Glomerulopatias e Síndromes Glomerulares",
    subtitle: "EAS e hematúria dismórfica, Síndrome Nefrótica vs Nefrítica, complicações sistêmicas, etiologias primárias e secundárias (IgA, GNPE, GNRP) e biópsia renal.",
    practicalActivity:
      "Raciocínio diagnóstico glomerular: interpretar EAS (diferenciar hematúria dismórfica/acantócitos + cilindros hemáticos de hematúria urológica), calcular proteinúria, classificar Nefrótica vs Nefrítica, checar complemento sérico (C3/C4) e definir indicações de biópsia renal e pulsoterapia.",
    references: [
      "KDIGO Clinical Practice Guideline for the Management of Glomerular Diseases (2021 / 2024 IgAN/LN updates)",
      "Miguel Carlos Riella – Princípios de Nefrologia e Distúrbios Hidroeletrolíticos, 7ª ed. (2024)",
      "Brenner & Rector – The Kidney, 12ª ed. (2026)",
      "Diretrizes SBN – Glomerulopatias",
    ],
    topics: [
      {
        id: "nefro_s4_propedeutica_eas",
        title: "Propedêutica Glomerular: EAS, Hematúria Dismórfica, Proteinúria e Biópsia Renal",
        tag: "Propedêutica",
        summary: "O exame simples de urina (EAS) com sedimentoscopia é a ferramenta-chave para localizar a origem glomerular do sangramento ou da perda proteica.",
        bullets: [
          "Hematúria Glomerular vs Urológica: hematúria glomerular apresenta dismorfismo eritrocitário (> 70–80% ou ≥ 5% de acantócitos/codócitos), cilindros hemáticos (patognomônicos de lesão glomerular!), urina cor de 'coca-cola/chá', ausência de coágulos e associação com proteinúria. Hematúria urológica (litíase/tumor/ITU) tem hemácias isomórficas, cor vermelho-vivo e pode formar coágulos.",
          "Proteinúria: rastreamento por fita reagente (detecta principalmente albumina) e quantificação pela Relação Proteína/Creatinina (RPC) ou Albumina/Creatinina (RAC) em amostra isolada ou urina de 24h. Faixa nefrótica = ≥ 3,5 g/24h (ou RPC ≥ 3,5 g/g) em adultos, ou ≥ 50 mg/kg/dia em crianças.",
          "Exames complementares obrigatórios na investigação glomerular: complemento sérico (C3, C4, CH50), sorologias (HIV, HBsAg, anti-HCV, VDRL), FAN/anti-DNA, ANCA, anti-MBG, eletroforese de proteínas e US renal.",
          "Biópsia Renal (Indicações e Contraindicações): indicada na maioria dos adultos com síndrome nefrótica (exceto nefropatia diabética típica), síndrome nefrítica com evolução atípica (ex.: C3 baixo > 8 sem), GNRP ou proteinúria subnefrótica persistente associada a hematúria. Contraindicações absolutas/principais: rins contraídos/atróficos (< 8–9 cm com perda córtico-medular), coagulopatia não corrigida, HAS grave não controlada, hidronefrose/infecção urinária ativa e rim único (relativa).",
        ],
      },
      {
        id: "nefro_s4_sind_nefrotica",
        title: "Síndrome Nefrótica: Complicações Sistêmicas e Etiologias Primárias vs Secundárias",
        tag: "Síndrome Nefrótica",
        summary: "Definida por proteinúria ≥ 3,5 g/24h, hipoalbuminemia (< 2,5–3,0 g/dL), edema generalizado e hiperlipidemia/lipidúria (corpos graxos ovalados).",
        bullets: [
          "Complicações da Síndrome Nefrótica (cuidado nas provas!): (1) Estado pró-trombótico — perda urinária de antitrombina III, proteínas C e S associada a ↑ síntese hepática de fibrinogênio e hemoconcentração → risco de Trombose de Veia Renal (clássica na Nefropatia Membranosa: dor lombar + hematúria macroscópica + piora da proteinúria/função renal + varicocele esquerda!) e TEP; (2) Infecções — perda urinária de IgG e fatores do complemento (B/D) → peritonite bacteriana espontânea (Streptococcus pneumoniae); (3) Hipovolemia relativa e LRA pré-renal (ou NTA por diureticoterapia excessiva); (4) Dislipidemia grave e aterosclerose acelerada; (5) Anemia (perda de transferrina/EPO) e ↑ TSH / hipotireoidismo (perda urinária de TBG e T4); (6) Desnutrição proteica.",
          "Principais Primárias: Doença de Lesão Mínima (DLM — causa mais comum em crianças < 10 anos; microscopia óptica normal e fusão dos processos podocitários na ME; excelente resposta a corticoide; lembrar associação com AINEs/Linfoma de Hodgkin); Glomeruloesclerose Segmentar e Focal (GESF — principal primária em adultos brasileiros, associada a negros, obesidade, HIV/anabolizantes; pode recorrer pós-transplante); Nefropatia Membranosa (espessamento da MBG com espículas à prata; anticorpo anti-PLA2R+ em 70–80%; investigar neoplasia oculta em idosos, HBV e LES; maior risco trombótico!); Glomerulonefrite Membranoproliferativa (GNMP — duplo contorno 'em trilho de trem', consome C3, associada a Hepatite C e crioglobulinemia).",
          "Principais Secundárias: Diabetes Mellitus (principal causa secundária global!), Lúpus Eritematoso Sistêmico (Nefrite Lúpica Classe V = membranosa pura), Amiloidose (vermelho Congo+ sob luz polarizada).",
        ],
        alert: "Adulto jovem com Nefropatia Membranosa e dor lombar súbita + piora da função renal + hematúria macroscópica = suspeite imediatamente de Trombose de Veia Renal!",
      },
      {
        id: "nefro_s4_sind_nefritica",
        title: "Síndrome Nefrítica, GNPE, Nefropatia por IgA e GNRP",
        tag: "Síndrome Nefrítica",
        summary: "Caracterizada por hematúria dismórfica com cilindros hemáticos, oligúria, edema periorbitário/leve, HAS volume-dependente e redução variável da TFG.",
        bullets: [
          "Glomerulonefrite Pós-Estreptocócica (GNPE): ocorre após faringoamigdalite (1–3 sem) ou piodermite (3–6 sem) por Streptococcus pyogenes nefritogênico. Laboratório: C3 e CH50 BAIXOS (via alternativa) com C4 normal, ASLO (faringite) ou anti-DNase B (pele) elevados. Evolução: hematúria microscópica e proteinúria leve podem durar meses, mas o C3 DEVE normalizar em até 8 semanas (se permanecer baixo > 8 sem ou oligúria prolongada → biópsia renal para descartar GNMP/LES!). Tratamento: suporte (restrição hidrossalina, furosemida e anti-hipertensivos; penicilina apenas para erradicar cepa, não altera o curso da nefrite).",
          "Nefropatia por IgA (Doença de Berger): glomerulopatia primária mais comum no mundo! Cursa com hematúria macroscópica SINFARINGÍTICA (inicia DURANTE ou 1–5 dias após IVAS, sem período de latência!) ou hematúria microscópica persistente. Complemento sérico (C3/C4) NORMAL! Diagnóstico definitivo por biópsia (depósitos mesangiais de IgA na imunofluorescência). Relação clínica com Púrpura de Henoch-Schönlein (vasculite por IgA).",
          "Glomerulonefrite Rapidamente Progressiva (GNRP): síndrome nefrítica grave com perda > 50% da função renal em dias a semanas e presença de CRESCENTES em > 50% dos glomérulos. Três padrões à IF: Tipo I Anti-MBG (linear — Síndrome de Goodpasture = hemorragia alveolar + GNRP); Tipo II por Imunocomplexos (granular — LES, GNPE, IgA); Tipo III Pauci-imune (sem depósitos, ANCA+ — granulomatose com poliangiíte / poliangiíte microscópica).",
        ],
      },
      {
        id: "nefro_s4_tratamento_imuno",
        title: "Tratamento Antiproteinúrico de Suporte, Imunossupressão e Pulsoterapia",
        tag: "Terapêutica",
        summary: "Todo paciente glomerular com proteinúria beneficia-se de medidas nefroprotetoras, somadas à imunossupressão específica quando indicada.",
        bullets: [
          "Medidas Gerais / Antiproteinúricas: bloqueio do SRAA com iECA ou BRA (reduz pressão intraglomerular e proteinúria mesmo em normotensos) + iSGLT2 em doença glomerular crônica/DRC; dieta hipossódica (< 2 g Na⁺/dia) e normoproteica (~0,8–1 g/kg/dia + perdas); diurético de alça para edema; estatina para dislipidemia persistente; anticoagulação profilática/terapêutica em síndrome nefrótica grave (especialmente Membranosa com albumina < 2,0–2,5 g/dL).",
          "Terapia Imunossupressora e Pulsoterapia: na GNRP ou nefrite lúpica grave (Classes III/IV), iniciar imediatamente pulsoterapia com Metilprednisolona EV (500–1.000 mg/dia por 3 dias) + Ciclofosfamida (ou Micofenolato/Rituximabe) e Plasmaférese (obrigatória na Síndrome de Goodpasture/anti-MBG ou hemorragia alveolar!). Antes de iniciar imunossupressão alta, lembrar de profilaxia/tratamento de estrongiloidíase (ivermectina) e rastreio de TB/hepatites!",
        ],
      },
    ],
    tables: [
      {
        title: "Diagnóstico Diferencial: Síndrome Nefrótica vs Síndrome Nefrítica vs GNPE vs IgA",
        headers: ["Parâmetro", "GNPE (Nefrítica Clássica)", "Nefropatia por IgA", "Doença de Lesão Mínima (Nefrótica)"],
        rows: [
          ["Relação com infecção", "Latência de 1–3 sem (faringe) / 3–6 sem (pele)", "Sinfaringítica (0–5 dias da IVAS)", "Geralmente idiopática / pós-viral / AINE / Hodgkin"],
          ["Apresentação dominante", "Hematúria dismórfica, HAS, edema leve, oligúria", "Hematúria macro/microscópica recorrente", "Proteinúria maciça ≥ 3,5 g/d (≥ 50 mg/kg/d), anasarca"],
          ["Complemento (C3 / C4)", "C3 BAIXO (normaliza ≤ 8 sem); C4 normal", "C3 e C4 NORMAIS", "C3 e C4 NORMAIS"],
          ["Conduta principal", "Suporte (diurético + restrição + controle PA)", "iECA/BRA se proteinúria > 0,5 g/d (± corticoide/novas terapias se alto risco)", "Corticoterapia oral (alta resposta!)"],
        ],
      },
    ],
    clinicalPearls: [
      "Complemento C3 que NÃO normaliza após 8 semanas na suspeita de GNPE obriga a realização de biópsia renal (pensar em GNMP ou Nefrite Lúpica).",
      "Complemento sérico está NORMAL na Doença de Lesão Mínima, GESF, Nefropatia Membranosa primária, Nefropatia por IgA e GNRP pauci-imune (ANCA+).",
    ],
  });

  // ==================== FLASHCARDS & QUIZ DE NEFROLOGIA ====================
  R.registerFlashcards("nefrologia", 1, [
    {
      front: "Qual o limite máximo seguro de correção do Na⁺ sérico em 24 horas na hiponatremia crônica e qual a complicação da hipercorreção?",
      back: "Máximo de 8 a 10 mEq/L em 24h (≤ 6–8 mEq/L em pacientes de alto risco: etilistas, desnutridos, hipocalêmicos).\nComplicação: Síndrome de Desmielinização Osmótica (mielinólise pontina central).",
      tag: "Sódio",
      source: "Riella 7ª ed. / Harrison 22ª ed.",
    },
    {
      front: "Na hipercalemia grave com onda T apiculada ou QRS alargado, qual a PRIMEIRA medida terapêutica e qual seu mecanismo?",
      back: "Gluconato de cálcio 10% (10 mL EV em 2–5 min).\nMecanismo: estabiliza o potencial de limiar da membrana miocárdica em 1–3 min (não reduz o K⁺ sérico).",
      tag: "Potássio",
      source: "Riella 7ª ed. / SBN",
    },
    {
      front: "Como calcular a PaCO₂ esperada pela Fórmula de Winter na acidose metabólica?",
      back: "PaCO₂ esperada = (1,5 × HCO₃⁻) + 8 (± 2 mmHg).\nSe PaCO₂ medida > esperada: acidose respiratória associada.\nSe PaCO₂ medida < esperada: alcalose respiratória associada.",
      tag: "Gasometria",
      source: "Guyton 15ª ed. / Riella 7ª ed.",
    },
  ]);

  R.registerFlashcards("nefrologia", 2, [
    {
      front: "Quais são os critérios diagnósticos de LRA pelo KDIGO?",
      back: "Qualquer um dos 3:\n1) ↑ Creatinina ≥ 0,3 mg/dL em 48h;\n2) ↑ Creatinina ≥ 1,5× o basal em até 7 dias;\n3) Débito urinário < 0,5 mL/kg/h por ≥ 6 horas.",
      tag: "LRA",
      source: "KDIGO AKI",
    },
    {
      front: "Qual o mnemônico das indicações absolutas de hemodiálise de urgência na LRA?",
      back: "AEIOU:\n• Acidose metabólica grave refratária (pH < 7,1)\n• Eletrólitos (Hipercalemia refratária/ECG)\n• Intoxicações dialisáveis (lítio, metanol, etilenoglicol, salicilatos)\n• Overload (Edema agudo/hipervolemia refratária)\n• Uremia sintomática (pericardite, encefalopatia, sangramento).",
      tag: "Hemodiálise Urgência",
      source: "Riella 7ª ed. / SBN",
    },
  ]);

  R.registerFlashcards("nefrologia", 3, [
    {
      front: "Qual o limiar de TFG recomendado pelo KDIGO 2024 para iniciar inibidor de SGLT2 na DRC (com ou sem DM2)?",
      back: "TFG ≥ 20 mL/min/1,73m² (com RAC ≥ 200 mg/g ou IC, e sugerido se TFG 20–45 mesmo com RAC < 200). Se já iniciado, pode ser mantido mesmo que a TFG caia abaixo de 20 até o início de diálise.",
      tag: "KDIGO 2024",
      source: "KDIGO 2024 CKD Guideline",
    },
    {
      front: "Qual o alvo de hemoglobina com eritropoetina (AEE) na anemia da DRC e por que não normalizar (> 13 g/dL)?",
      back: "Alvo: 10 a 11,5 g/dL (iniciar geralmente se Hb < 10 após reposição adequada de ferro: ferritina > 500 ou TSAT > 30%).\nAlvos > 13 g/dL aumentam risco de AVC, trombose vascular e mortalidade.",
      tag: "Anemia DRC",
      source: "KDIGO / SBN",
    },
    {
      front: "Por que devemos evitar punção de veia subclávia e venopunções no membro não dominante em pacientes com DRC G4–G5?",
      back: "Punção de subclávia causa estenose venosa central e inviabiliza futura Fístula Arteriovenosa (FAV) no membro ipsilateral. Preservar veias do membro superior não dominante para FAV (preferir jugular interna direita se cateter necessário).",
      tag: "Preparo TRS / FAV",
      source: "Riella 7ª ed. / SBN",
    },
  ]);

  R.registerFlashcards("nefrologia", 4, [
    {
      front: "Como diferenciar clinicamente a Nefropatia por IgA da GNPE pela história de infecção respiratória e pelo complemento sérico?",
      back: "• Nefropatia por IgA (Berger): hematúria SINFARINGÍTICA (0–5 dias junto à IVAS, sem latência) e complemento sérico (C3/C4) NORMAL.\n• GNPE: latência de 1–3 semanas após faringite (ou 3–6 após piodermite) e C3 BAIXO (deve normalizar em ≤ 8 semanas!).",
      tag: "Glomerulopatias",
      source: "Roteiro Bloco 18 / KDIGO",
    },
    {
      front: "Por que a Síndrome Nefrótica predispõe a trombose (ex.: trombose de veia renal) e infecções graves (ex.: PBE)?",
      back: "• Estado pró-trombótico: perda urinária de antitrombina III, proteínas C e S + hiperprodução hepática de fibrinogênio (clássico na Membranosa!).\n• Infecções (pneumococo): perda urinária de IgG e fatores do complemento.",
      tag: "Síndrome Nefrótica",
      source: "Riella 7ª ed. / Brenner & Rector",
    },
  ]);

  R.registerQuizQuestions("nefrologia", 1, [
    {
      stem: "Paciente etilista crônico dá entrada com Na⁺ = 114 mEq/L, assintomático do ponto de vista neurológico grave (apenas leve astenia), euvolêmico, Osm urinária 420 mOsm/kg e NaU 52 mEq/L. Qual o limite máximo de elevação do sódio nas primeiras 24h e o risco associado ao excesso?",
      options: [
        "Até 15 mEq/L em 24h; risco de edema pulmonar agudo.",
        "Até 6–8 mEq/L em 24h (máx. 8–10); risco de Síndrome de Desmielinização Osmótica.",
        "Até 12–14 mEq/L em 24h; risco de edema cerebral citotóxico.",
        "Não há limite em pacientes euvolêmicos; risco de hipercalemia rebote.",
      ],
      answerIndex: 1,
      explanation: "Etilismo crônico, desnutrição e hipocalemia elevam muito o risco de Síndrome de Desmielinização Osmótica (SDO). O limite rigoroso é ≤ 6–8 mEq/L/24h (jamais ultrapassar 10 mEq/L/24h).",
      source: "Riella 7ª ed. / Harrison 22ª ed.",
    },
    {
      stem: "Gasometria arterial: pH 7,24 | HCO₃⁻ 12 mEq/L | PaCO₂ 26 mmHg | Na⁺ 140 | Cl⁻ 102. Qual a interpretação completa?",
      options: [
        "Acidose metabólica com Ânion Gap normal e acidose respiratória associada.",
        "Acidose metabólica com Ânion Gap elevado (26) e compensação respiratória adequada.",
        "Acidose metabólica com Ânion Gap elevado e alcalose respiratória associada.",
        "Acidose respiratória aguda descompensada.",
      ],
      answerIndex: 1,
      explanation: "AG = 140 - (102 + 12) = 26 (elevado). Pela fórmula de Winter, PaCO₂ esperada = 1,5 × 12 + 8 = 26 mmHg (±2). Como a PaCO₂ medida é exatamente 26 mmHg, a compensação respiratória está adequada (distúrbio simples).",
      source: "Guyton 15ª ed. / Riella 7ª ed.",
    },
  ]);

  R.registerQuizQuestions("nefrologia", 2, [
    {
      stem: "Paciente séptico em uso de furosemida evolui com elevação de creatinina de 0,9 para 2,2 mg/dL em 48h. Qual exame bioquímico urinário tem maior acurácia para diferenciar LRA pré-renal de NTA nesse cenário?",
      options: [
        "Fração de excreção de sódio (FENa), pois não sofre interferência de diuréticos.",
        "Fração de excreção de ureia (FEUreia), pois sofre menor interferência dos diuréticos de alça.",
        "Relação sódio/potássio plasmático.",
        "Apenas a densidade urinária isolada.",
      ],
      answerIndex: 1,
      explanation: "Diuréticos de alça e tiazídicos aumentam a natriurese e elevam falsamente a FENa (> 1%), simulando NTA em pacientes pré-renais. A FEUreia (< 35% pré-renal vs > 50% NTA) mantém boa acurácia.",
      source: "KDIGO AKI / Riella 7ª ed.",
    },
  ]);

  R.registerQuizQuestions("nefrologia", 3, [
    {
      stem: "Segundo o KDIGO 2024, paciente com DRC não diabética, TFG 28 mL/min/1,73m² (G4) e RAC de 450 mg/g (A3), já em uso de dose máxima tolerada de losartana e com K⁺ 4,4 mEq/L, tem indicação preferencial de acrescentar:",
      options: [
        "Enalapril em associação à losartana (duplo bloqueio do SRAA).",
        "Inibidor de SGLT2 (ex.: dapagliflozina ou empagliflozina).",
        "Alopurinol em dose alta para nefroproteção.",
        "Suspender a losartana porque a TFG está abaixo de 30.",
      ],
      answerIndex: 1,
      explanation: "O KDIGO 2024 recomenda iniciar iSGLT2 em adultos com DRC e TFG ≥ 20 mL/min/1,73m² e RAC ≥ 200 mg/g, independentemente da presença de diabetes. Duplo bloqueio (iECA + BRA) é contraindicado.",
      source: "KDIGO 2024 CKD Guideline",
    },
  ]);

  R.registerQuizQuestions("nefrologia", 4, [
    {
      stem: "Menino de 8 anos apresenta hematúria macroscópica (" + '"água de lavagem de carne"' + "), edema bipalpebral matinal e PA 138×90 mmHg cerca de 14 dias após episódio de faringoamigdalite purulenta. Exames: C3 muito baixo, C4 normal, ASLO elevado e cilindros hemáticos no EAS. Após 10 semanas de evolução benigna inicial, o C3 mantém-se persistentemente suprimido. Qual a conduta indicada nesse momento?",
      options: [
        "Manter apenas observação clínica por mais 6 meses, pois o C3 leva até 1 ano para normalizar na GNPE.",
        "Indicar biópsia renal para investigar outras glomerulopatias com consumo persistente de C3 (como GNMP ou nefrite lúpica).",
        "Iniciar imediatamente pulsoterapia com ciclofosfamida sem investigação adicional.",
        "Prescrever penicilina benzatina mensal para acelerar a recuperação do complemento.",
      ],
      answerIndex: 1,
      explanation: "Na GNPE clássica, o complemento C3 deve normalizar em até 8 semanas. Consumo persistente de C3 além de 8 semanas é indicação formal de biópsia renal para excluir Glomerulonefrite Membranoproliferativa (GNMP) ou LES.",
      source: "Roteiro Bloco 18 / KDIGO Glomerular",
    },
  ]);
})(window);
