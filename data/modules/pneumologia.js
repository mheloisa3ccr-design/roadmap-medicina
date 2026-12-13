/**
 * pneumologia.js — Módulo Extensível OCP (4 Semanas Temáticas)
 * Conteúdo alinhado a West (10ª ed. 2023), Murray & Nadel (7ª ed.), Diretrizes SBPT
 * (Asma 2020/2021, Espirometria 2024, PAC), GINA/GOLD 2024–2025 e Manual TB MS.
 */
(function (global) {
  "use strict";
  const R = global.StudyRoadmap;
  if (!R) return;

  R.registerArea({
    id: "pneumologia",
    name: "Pneumologia",
    shortName: "Pneumo",
    color: "#78be9b",
    description: "Asma (fenótipos e MART), DPOC (GOLD ABE + espirometria + inalatórios), Pneumonias (CURB-65) e Tuberculose (MS).",
  });

  // ==================== SEMANA 1 ====================
  R.registerWeek({
    areaId: "pneumologia",
    weekNumber: 1,
    title: "Asma e Seus Fenótipos",
    subtitle: "Fisiopatologia inflamatória, fenótipos (T2-high vs T2-low, asma ocupacional), tratamento escalonado (MART) e manejo de crises.",
    practicalActivity:
      "Elaborar um Plano de Ação Escrito para o paciente asmático, diferenciando medicação controladora de alívio, identificando gatilhos (alergênicos, ocupacionais, AAS/AINEs) e evitando a armadilha de limitar o manejo apenas ao controle ambiental ('tirar tapetes e cortinas').",
    references: [
      "Recomendações para o Manejo da Asma – SBPT (2020) e Asma Grave – SBPT (2021)",
      "GINA – Global Initiative for Asthma (2024–2025)",
      "West – Fisiopatologia Pulmonar, 10ª ed. (2023)",
      "Murray & Nadel – Textbook of Respiratory Medicine, 7ª ed. (2021)",
    ],
    topics: [
      {
        id: "pneumo_s1_fisiopat_fenotipos",
        title: "Fisiopatologia, Diagnóstico e Fenótipos de Asma (Além do Controle Ambiental)",
        tag: "Fenótipos & Diagnóstico",
        summary: "Doença heterogênea caracterizada por inflamação crônica das vias aéreas, hiper-responsividade brônquica e limitação variável ao fluxo aéreo.",
        bullets: [
          "Visão moderna + Morfofisiologia (Roteiro Bloco 17): a inflamação crônica (via Th2 com IL-4, IL-5 e IL-13 → IgE e eosinófilos; ou T2-low neutrofílica/paucigranulocítica) promove hiperplasia de células caliciformes, hipersecreção de muco, espessamento da membrana basal e hipertrofia do músculo liso brônquico (remodelamento das vias aéreas). Medidas ambientais isoladas (tirar tapetes/cortinas) NÃO substituem o tratamento anti-inflamatório nem a fenotipagem!",
          "Principais Fenótipos: (1) Asma Alérgica T2-high (início precoce, IgE ↑, FeNO ↑, resposta a CI/anti-IgE/anti-IL4R); (2) Asma Eosinofílica (eosinófilos ≥ 150–300/µL, polipose nasal, responde a anti-IL5/R); (3) Asma Neutrofílica (Th1/Th17, menos responsiva a CI), Mista ou Paucigranulocítica; (4) Asma Induzida por Exercício; (5) Asma associada à Obesidade; (6) Asma Ocupacional (piora no trabalho, melhora nas férias — isocianatos, farinha, látex; confirmar com PFE seriado).",
          "Diagnóstico funcional (Espirometria — SBPT 2024) + DD de Tosse Crônica (≥ 8 sem): Distúrbio Ventilatório Obstrutivo (VEF₁/CVF < LIN ou < 0,70) com resposta ao broncodilatador (↑ VEF₁ ou CVF ≥ 10% do previsto pela SBPT/ERS-ATS 2024, ou critério clássico ≥ 12% e ≥ 200 mL). Lembrar do DD da tosse crônica (≥ 8 semanas): gotejamento pós-nasal (rinossinusite/rinite — causa mais comum), asma/bronquite eosinofílica, DRGE, uso de iECA e bronquiectasias/DPOC/TB.",
        ],
      },
      {
        id: "pneumo_s1_tratamento_mart",
        title: "Avaliação do Controle e Tratamento Atualizado (Trilha 1 GINA / SBPT — MART)",
        tag: "Atualização GINA/SBPT",
        summary: "NÃO se recomenda mais tratar asma leve com SABA (salbutamol) isolado em monoterapia! Todo paciente precisa de Corticoide Inalatório (CI).",
        bullets: [
          "Avaliação do controle (últimas 4 semanas + ACT): critérios clínicos (sintomas diurnos > 2×/sem, despertar noturno, resgate > 2×/sem, limitação de atividades → Controlada 0; Parcial 1–2; Não controlada 3–4) e escore ACT (Asthma Control Test: ≥ 20 controlada; 16–19 parcialmente controlada; ≤ 15 não controlada).",
          "Trilha 1 Preferencial (GINA 2025 / SBPT): Alívio e manutenção com CI + Formoterol (ex.: budesonida + formoterol — estratégia MART)! O formoterol é um LABA de início RÁPIDO (1–3 min), permitindo usar o mesmo dispositivo tanto para alívio sob demanda (Etapas 1–2) quanto para manutenção + alívio (Etapas 3–5).",
          "Etapa 5 (Asma Grave — SBPT 2021): antes de escalonar para imunobiológicos, checar 3 pontos: (1) Adesão; (2) Técnica inalatória; (3) Diagnóstico diferencial/comorbidades (DRGE, rinossinusite, ABPA). Se persistir não controlada em CI dose alta + LABA (± LAMA/tiotrópio), fenotipar para biológicos: Omalizumabe (anti-IgE), Mepolizumabe/Benralizumabe (anti-IL5/R; além de opções de longa ação como Depemokimabe), Dupilumabe (anti-IL4Rα), Tezepelumabe (anti-TSLP).",
        ],
        alert: "SABA isolado (salbutamol SOS sem corticoide inalatório) é proscrito como monoterapia nas diretrizes atuais de asma por aumentar risco de exacerbações graves e mortalidade!",
      },
      {
        id: "pneumo_s1_crise",
        title: "Manejo da Crise / Exacerbação Aguda de Asma",
        tag: "Emergência",
        summary: "Broncodilatador de curta duração em doses repetidas + corticoide sistêmico precoce + oxigênio titulado.",
        bullets: [
          "Sinais de gravidade/risco iminente: incapacidade de falar frases completas, FR > 30, FC > 120, uso de musculatura acessória, SatO₂ < 90%, PFE < 50% do melhor, silêncio respiratório / rebaixamento / PaCO₂ normal ou alta (fadiga!).",
          "Tratamento imediato: (1) O₂ para manter SatO₂ 93–95%; (2) SABA (salbutamol 4–10 jatos com espaçador a cada 20 min na 1ª hora) + Brometo de Ipratrópio nas crises moderadas/graves; (3) Corticoide sistêmico PRECOCE na 1ª hora (Prednisona/Prednisolona 40–50 mg VO ou Hidrocortisona/Metilprednisolona EV se impossibilidade de VO, por 5–7 dias); (4) Sulfato de Magnésio EV (2 g em 20 min) se crise grave refratária.",
        ],
      },
    ],
    tables: [
      {
        title: "Tratamento Escalonado da Asma — Trilha Preferencial (GINA / SBPT)",
        headers: ["Etapa", "Controlador + Alívio (Trilha 1)", "Observação Prática"],
        rows: [
          ["Etapas 1–2", "CI + Formoterol dose baixa SOS (conforme demanda)", "Substitui o antigo salbutamol isolado"],
          ["Etapa 3", "CI + Formoterol dose baixa diário + SOS (MART)", "Mesmo inalador para manutenção e resgate"],
          ["Etapa 4", "CI + Formoterol dose média diário + SOS (MART)", "Avaliar adesão e técnica antes de subir para Etapa 5"],
          ["Etapa 5", "CI dose alta + LABA + LAMA (tiotrópio) + Biológico conforme fenótipo", "Evitar corticoide oral contínuo se possível"],
        ],
      },
    ],
    clinicalPearls: [
      "Na crise asmática, PaCO₂ normal (35–45 mmHg) em paciente taquipneico e fatigado é sinal de alarme iminente de falência ventilatória!",
      "Asma ocupacional exige investigação de exposição laboral e monitorização do PFE durante períodos de trabalho vs afastamento.",
    ],
  });

  // ==================== SEMANA 2 ====================
  R.registerWeek({
    areaId: "pneumologia",
    weekNumber: 2,
    title: "DPOC, Espirometria e Dispositivos Inalatórios",
    subtitle: "Fisiopatologia, tabagismo, diferenciação Asma vs DPOC, classificação GOLD ABE, interpretação de espirometria e técnica dos dispositivos.",
    practicalActivity:
      "Habilidades Práticas: (1) Interpretar curvas espirométricas (fluxo-volume e volume-tempo, VEF₁/CVF pós-BD < 0,70); (2) Demonstrar técnica correta passo a passo de aerossol dosimetrado (MDI com/sem espaçador) e inaladores de pó seco (DPI — turbuhaler, ellipta, aerolizer/capsulatório) e orientar o paciente.",
    references: [
      "Novas Recomendações de Espirometria da SBPT – Atualização 2024 (PDF extraído)",
      "GOLD – Global Strategy for Prevention, Diagnosis and Management of COPD (2024–2025)",
      "PCDT DPOC – Ministério da Saúde / CONITEC",
      "West – Fisiopatologia Pulmonar, 10ª ed. (2023)",
    ],
    images: [
      {
        src: "assets/images/open_diagrams/spirometry_curves.png",
        title: "Curvas Espirométricas: Padrão Normal, Asma (Obstrutivo Reversível) e DPOC",
        caption: "Comparação visual da curva volume-tempo e redução do VEF₁ e da relação VEF₁/CVF nos distúrbios obstrutivos.",
        license: "CC BY-SA 3.0 (Evgenios Metaxas MD / Wikimedia)",
      },
      {
        src: "assets/images/open_diagrams/flow_volume_loop.svg",
        title: "Alça Fluxo-Volume: Normal vs Obstrutivo vs Restritivo",
        caption: "Concavidade característica do ramo expiratório ('em colher') na obstrução ao fluxo aéreo (DPOC/Asma).",
        license: "CC BY-SA 3.0 (Wikimedia Commons)",
      },
    ],
    topics: [
      {
        id: "pneumo_s2_fisiopat_diag",
        title: "Fisiopatologia, Tabagismo, Diagnóstico e Diferenciação Asma vs DPOC",
        tag: "GOLD 2024/2025",
        summary: "Limitação crônica e geralmente progressiva ao fluxo aéreo causada por anormalidades das vias aéreas (bronquite) e/ou alvéolos (enfisema).",
        bullets: [
          "Fatores de risco: Tabagismo (principal! Calcular carga tabágica em maços-ano = [cigarros/dia ÷ 20] × anos), exposição à biomassa (fogão a lenha — muito comum no Brasil!), poeiras ocupacionais e deficiência de alfa-1-antitripsina (suspeitar em jovens < 45 anos ou enfisema panacinar basal).",
          "Diagnóstico obrigatório por Espirometria: VEF₁/CVF pós-broncodilatador < 0,70 (confirma limitação persistente ao fluxo aéreo!). Gravidade espirométrica (GOLD 1–4): GOLD 1 (VEF₁ ≥ 80%), GOLD 2 (50–79%), GOLD 3 (30–49%), GOLD 4 (< 30%).",
          "Diferenciação Asma × DPOC × Sobreposição Asma-DPOC (ACOS): Asma inicia jovem, sintomas variáveis, gatilhos alérgicos, reversibilidade ao BD e CI como base. DPOC inicia > 40 anos, carga tabágica relevante, destruição alveolar (enfisema) / hipersecreção brônquica crônica (tosse produtiva ≥ 3 meses em ≥ 2 anos consecutivos = bronquite crônica), pouca reversibilidade ao BD e base em LABA/LAMA. Na ACOS (asma crônica + tabagismo com obstrução fixa VEF₁/CVF < 0,70 + alta resposta ao BD/eosinofilia), é OBRIGATÓRIO incluir Corticoide Inalatório junto ao broncodilatador!",
        ],
      },
      {
        id: "pneumo_s2_tratamento_abe",
        title: "Classificação GOLD ABE e Manejo Clínico da DPOC",
        tag: "GOLD ABE",
        summary: "O tratamento medicamentoso baseia-se nos sintomas (mMRC / CAT) e histórico de exacerbações no último ano.",
        bullets: [
          "Grupo A (poucos sintomas: mMRC 0–1, CAT < 10 e ≤ 1 exacerbação moderada sem internação): 1 broncodilatador (preferir LAMA ou LABA).",
          "Grupo B (muitos sintomas: mMRC ≥ 2 ou CAT ≥ 10 e ≤ 1 exacerbação moderada sem internação): Dupla broncodilatação (LABA + LAMA).",
          "Grupo E (Exacerbadores: ≥ 2 exacerbações moderadas OU ≥ 1 internação por exacerbação no último ano): Iniciar LABA + LAMA; considerar terapia tripla (LABA + LAMA + CI) se Eosinófilos no sangue ≥ 300 células/µL!",
          "NUNCA usar Corticoide Inalatório em monoterapia na DPOC (aumenta risco de pneumonia sem benefício isolado).",
          "Intervenções que comprovadamente reduzem mortalidade na DPOC: (1) Cessação do tabagismo (mais eficaz!); (2) Oxigenoterapia domiciliar prolongada (≥ 15h/dia) se PaO₂ ≤ 55 mmHg ou SatO₂ ≤ 88% (ou PaO₂ 56–59 com cor pulmonale/policitemia Ht > 55%); (3) Reabilitação pulmonar/vacinação (Influenza, Pneumocócica, COVID, dTpa, VSR); (4) VNI na hipercapnia crônica selecionada.",
        ],
      },
      {
        id: "pneumo_s2_dispositivos",
        title: "Técnica Correta dos Dispositivos Inalatórios ('Bombinhas')",
        tag: "Habilidade Prática",
        summary: "A técnica incorreta é uma das maiores causas de falha terapêutica em asma e DPOC — checar em toda consulta!",
        bullets: [
          "Aerossol Dosimetrado (MDI — 'spray' pressurizado): agitar o frasco → expirar totalmente → acoplar bocal (ou usar espaçador, altamente recomendado especialmente com corticoides!) → iniciar inspiração LENTA e PROFUNDA acionando o jato no início → prender a respiração por 10 segundos.",
          "Inalador de Pó Seco (DPI — cápsula/Aerolizer, Turbuhaler, Diskus, Ellipta): NÃO agitar (exceto preparos específicos); preparar/perfurar dose → expirar longe do bocal (para não umedecer o pó!) → realizar inspiração RÁPIDA e PROFUNDA (exige fluxo inspiratório adequado!) → apneia de 10 segundos.",
          "Escolha do dispositivo por perfil de paciente (Casos Práticos): (a) Idoso com artrite/má coordenação mão-pulmão → MDI com espaçador valvulado ou dispositivo de fácil disparo (Evitar DPI capsulatório complexo); (b) Fraqueza inspiratória / DPOC grave (< 30 L/min) → MDI + espaçador, inalador de névoa suave (Respimat) ou nebulizador (DPI perde eficácia sem fluxo inspiratório forte!); (c) Criança < 6 anos → MDI com espaçador valvulado + máscara facial bem vedada.",
          "Higiene oral: após qualquer dispositivo contendo corticoide inalatório (CI), orientar bochecho com água e cuspir para prevenir candidíase oral e disfonia.",
        ],
        alert: "Regra de ouro das bombinhas: MDI = inspiração LENTA e profunda (usar espaçador se dificuldade de coordenação); Pó Seco (DPI) = inspiração RÁPIDA e vigorosa!",
      },
    ],
    tables: [
      {
        title: "Diagnóstico Diferencial: Asma vs DPOC",
        headers: ["Característica", "Asma", "DPOC"],
        rows: [
          ["Idade habitual de início", "Infância / adulto jovem", "Geralmente > 40 anos"],
          ["História de tabagismo", "Variável / muitas vezes ausente", "Quase sempre presente (ou biomassa)"],
          ["Padrão dos sintomas", "Variável ao longo do dia/semanas; piora noturna", "Crônico e lentamente progressivo"],
          ["Espirometria pós-BD", "Normaliza ou mantém reversibilidade significativa", "VEF₁/CVF pós-BD persiste < 0,70"],
          ["Base do tratamento", "Corticoide Inalatório (CI) em todas as etapas", "Broncodilatadores de longa (LAMA/LABA); CI só se Eos ≥ 300 ou asma associada"],
        ],
      },
    ],
    clinicalPearls: [
      "Na exacerbação aguda de DPOC (piora de dispneia, volume e/ou purulência do escarro — critérios de Anthonisen): broncodilatador curta ação + prednisona 40 mg/dia por 5 dias + O₂ alvo 88–92% (evitar hiperóxia que piora hipercapnia!) + ATB se escarro purulento ou VNI/VM.",
      "Sempre cheque a técnica inalatória antes de trocar ou aumentar a dose das medicações.",
    ],
  });

  // ==================== SEMANA 3 ====================
  R.registerWeek({
    areaId: "pneumologia",
    weekNumber: 3,
    title: "Pneumonias (PAC e Critérios de Internação)",
    subtitle: "PAC, PAH e PAV; pneumonias virais e bacterianas (típicas vs atípicas), 5 padrões radiográficos, CURB-65 / CRB-65 / PSI e antibioticoterapia.",
    practicalActivity:
      "Tomada de decisão à beira-leito: calcular CURB-65, CRB-65 (APS) e PSI; identificar os 5 padrões radiológicos (incluindo Pneumocistose) e critérios adicionais (SatO₂ < 90–92%, derrame pleural, acometimento multilobar, vulnerabilidade social) para decidir entre alta com ATB VO vs internação.",
    references: [
      "Recomendações para o Manejo da Pneumonia Adquirida na Comunidade – SBPT (PDF extraído)",
      "Murray & Nadel – Textbook of Respiratory Medicine, 7ª ed. (2021)",
      "Harrison – Principles of Internal Medicine, 22ª ed. (2025)",
    ],
    topics: [
      {
        id: "pneumo_s3_etiologia_clinica",
        title: "Etiologia (Típicas, Atípicas e Virais) e Investigação Diagnóstica",
        tag: "Etiologia & Propedêutica",
        summary: "Streptococcus pneumoniae segue como o agente bacteriano mais frequente da PAC em todos os cenários.",
        bullets: [
          "Classificação por cenário de aquisição: PAC (comunidade ou < 48h de admissão) vs PAH / Pneumonia Nosocomial (≥ 48h após internação hospitalar) vs PAV (≥ 48–72h após intubação/ventilação mecânica — foco em Pseudomonas, Acinetobacter e MRSA).",
          "Bactérias típicas: Streptococcus pneumoniae (mais comum!), Haemophilus influenzae (tabagistas/DPOC), Staphylococcus aureus (pós-influenza, pneumonia necrosante/pneumatoceles), Klebsiella pneumoniae (etilistas, lobo pesado/abaulamento de cissura).",
          "Bactérias atípicas: Mycoplasma pneumoniae (jovens, miringite bolhosa, anemia hemolítica por crioaglutininas), Chlamydophila pneumoniae, Legionella pneumophila (quadro grave, hiponatremia, diarreia, bradicardia relativa — sinal de Faget).",
          "Pneumonias virais (diferenciação clínica): Influenza (febre súbita, mialgia intensa, oseltamivir precoce ≤ 48h em graves/risco), SARS-CoV-2 / COVID-19 (vidro fosco periférico bilateral, anosmia, hipoxemia silenciosa, dexametasona se O₂), VSR (lactentes/idosos, bronquiolite/sibilância), Rinovírus e Adenovírus (pródromos de IVAS/faringoconjuntivite).",
          "Os 5 Padrões Radiológicos na PAC + SDRA & Bronquiectasias: (1) Consolidação lobar/segmentar com broncograma aéreo (pneumococo); (2) Broncopneumonia multifocal; (3) Infiltrado intersticial/vidro fosco (vírus/atípicos); (4) Pneumocistose (P. jirovecii em PVHIV CD4 < 200: vidro fosco/asa de borboleta perihilar poupando periferia, pneumatoceles; lembrar sulfametoxazol-trimetoprim + corticoide se PaO₂ < 70!); (5) Pneumonia cavitária/necrosante (S. aureus, Klebsiella, anaeróbios). Relacionar com complicações: SDRA (Critérios de Berlim: agudo ≤ 7d, opacidades bilaterais, não explicado por IC/hipervolemia, PaO₂/FiO₂ ≤ 300 com PEEP ≥ 5) e Bronquiectasias (dilatação brônquica irreversível, 'anel de sinete' na TCAR, colonização por Pseudomonas).",
        ],
      },
      {
        id: "pneumo_s3_gravidade_decisao",
        title: "Critérios de Internação: Nem Todo Paciente Precisa Internar (CURB-65)",
        tag: "Decisão Clínica",
        summary: "Usar CURB-65 + julgamento clínico (oxigenação, comorbidades e suporte social) para definir local de tratamento.",
        bullets: [
          "Escore CURB-65, CRB-65 e PSI (Índice de PORT): CURB-65 (1 ponto cada: Confusão mental | Ureia > 50 mg/dL | FR ≥ 30 irpm | PAS < 90 ou PAD ≤ 60 | Idade ≥ 65 anos). Na Atenção Primária sem exame laboratorial, usar CRB-65 (sem a ureia: 0 = ambulatorial; 1–2 = considerar internação; ≥ 3 = internação urgente). O PSI (Classes I–V) estratifica com alta acurácia idosos e comorbidades (I–II ambulatorial; III breve observação/internação; IV–V internação).",
          "Conduta pelo CURB-65: 0–1 ponto → Tratamento ambulatorial; 2 pontos → Considerar internação hospitalar (ou observação rigorosa); 3–5 pontos → Internação hospitalar (avaliar UTI se 4–5 ou critérios maiores de sepse/VM/vasopressor).",
          "Atenção clínica além do escore: mesmo com CURB-65 = 0 ou 1, INTERNAR se hipoxemia (SatO₂ < 90–92%), derrame pleural volumoso/complicado, vômitos impedindo medicação VO, ou vulnerabilidade social.",
        ],
        alert: "Um paciente jovem (CURB-65 = 0) com SatO₂ de 87% em ar ambiente TEM indicação de internação — o escore nunca substitui a oximetria e o julgamento clínico!",
      },
      {
        id: "pneumo_s3_antibioticoterapia",
        title: "Escolha do Tratamento Antimicrobiano Empírico (SBPT)",
        tag: "Antibioticoterapia",
        summary: "A escolha depende do local de tratamento (ambulatorial, enfermaria ou UTI) e fatores de risco/comorbidades.",
        bullets: [
          "Ambulatorial sem comorbidades e sem ATB prévio (< 3 meses): Amoxicilina (ou Amoxicilina-Clavulanato) por 5–7 dias OU Macrolídeo (azitromicina/claritromicina — atenção à resistência pneumocócica) OU Doxiciclina.",
          "Ambulatorial COM comorbidades (cardiopatia, DPOC, DM, DRC) ou uso recente de ATB: Beta-lactâmico (Amoxicilina-Clavulanato ou Cefuroxima) + Macrolídeo OU Quinolona respiratória (Levofloxacino/Moxifloxacino em monoterapia — sempre descartar TB antes!).",
          "Enfermaria (não UTI): Beta-lactâmico EV (Ceftriaxona ou Ampicilina-Sulbactam) + Macrolídeo (Azitromicina) OU Quinolona respiratória.",
          "UTI (PAC grave): Beta-lactâmico EV (Ceftriaxona/Cefotaxima) + Macrolídeo OU Beta-lactâmico + Quinolona respiratória. Cobrir Pseudomonas (piperacilina-tazobactam/cefepime/meropenem) ou MRSA (vancomicina/linezolida) apenas se fatores de risco específicos.",
        ],
      },
    ],
    tables: [
      {
        title: "Decisão de Local de Tratamento e Esquema Empírico Inicial na PAC (SBPT)",
        headers: ["Cenário", "CURB-65 Típico", "Esquema Empírico Padrão"],
        rows: [
          ["Ambulatorial hígido", "0–1", "Amoxicilina (ou Amoxicilina-Clavulanato) ou Macrolídeo"],
          ["Ambulatorial com comorbidades", "0–1", "Amoxicilina-Clavulanato + Azitromicina (ou Levofloxacino/Moxifloxacino)"],
          ["Internação Enfermaria", "2 (ou 3 sem choque)", "Ceftriaxona + Azitromicina (ou Levofloxacino)"],
          ["Internação UTI", "3–5 + critérios gravidade", "Ceftriaxona + Azitromicina (ou + Levofloxacino)"],
        ],
      },
    ],
    clinicalPearls: [
      "Nunca use quinolona respiratória (levofloxacino/moxifloxacino) em paciente com suspeita de tuberculose antes de investigá-la, pois mascara temporariamente a TB e induz resistência!",
      "Derrame pleural parapneumônico > 1 cm na radiografia em decúbito lateral (Laurell) deve ser puncionado para descartar empiema (pH < 7,2, glicose < 40, LDH > 1.000, pus ou Gram+ → drenagem em selo d'água).",
    ],
  });

  // ==================== SEMANA 4 ====================
  R.registerWeek({
    areaId: "pneumologia",
    weekNumber: 4,
    title: "Tuberculose (Diagnóstico, Tratamento e Controle)",
    subtitle: "Fisiopatologia, transmissão, diagnóstico (TRM-TB, baciloscopia, cultura), esquema básico RHZE, reações adversas, ILTB e contatos.",
    practicalActivity:
      "Simulação de vigilância na APS/ambulatório: diante de sintomático respiratório (tosse ≥ 3 semanas — ou qualquer duração em populações de risco), solicitar TRM-TB/baciloscopia + Rx de tórax, notificar no SINAN, rastrear contatos domiciliares e indicar TDO/ILTB.",
    references: [
      "Manual de Recomendações para o Controle da Tuberculose no Brasil – Ministério da Saúde (2ª ed. e atualizações)",
      "Diretrizes SBPT – Tuberculose",
      "Harrison – Principles of Internal Medicine, 22ª ed. (2025)",
    ],
    topics: [
      {
        id: "pneumo_s4_fisiopat_transmissao",
        title: "Fisiopatologia, Transmissão e Manifestações Clínicas",
        tag: "Vigilância & Clínica",
        summary: "Causada pelo Mycobacterium tuberculosis (bacilo de Koch, BAAR aeróbio estrito), transmitida por via aérea através de aerossóis (núcleos de Wells).",
        bullets: [
          "Fisiopatologia e Histopatologia: após inalação de bacilos de Koch (aeróbios estritos), macrófagos alveolares não eliminam totalmente o patógeno, formando o Granuloma Caseoso típico (necrose caseosa central cercada por macrófagos epitelioides, linfócitos e células gigantes multinucleadas do tipo Langhans — núcleos em ferradura).",
          "Formas clínicas: TB Pulmonar Primária (mais comum em crianças; complexo de Ghon, adenopatia hilar); TB Pulmonar Pós-Primária/Secundária (adultos: infiltrado/cavitação em lobos superiores segmentos apicais/posteriores — maior relação V/Q e O₂!); TB Miliar (micronódulos difusos em imunossuprimidos); TB Pleural (principal forma extrapulmonar em HIV-, derrame unilateral exsudativo linfocítico com ADA > 40 U/L).",
          "Diagnóstico Diferencial da Hemoptise: diante de escarro hemoptoico/hemoptise, sempre diferenciar Tuberculose ativa (ou aspergiloma colonizando cavitação tuberculosa prévia — 'bola fúngica' com sinal do crescente aéreo!), Bronquiectasias, Carcinoma broncogênico (tabagista > 40a), TEP/infarto pulmonar, bronquite crônica e estenose mitral.",
          "Definição de Sintomático Respiratório: população geral com tosse ≥ 3 semanas (em grupos vulneráveis como PVHIV, privados de liberdade, indígenas e situação de rua: investigar tosse de QUALQUER duração!).",
        ],
      },
      {
        id: "pneumo_s4_diagnostico",
        title: "Diagnóstico Bacteriológico e Molecular (Protocolo MS Brasil)",
        tag: "Diagnóstico MS",
        summary: "O Teste Rápido Molecular (TRM-TB / Xpert MTB-RIF) revolucionou o diagnóstico ao identificar o bacilo e resistência à rifampicina em ~2 horas.",
        bullets: [
          "TRM-TB (preferencial no SUS para casos novos): 1 amostra de escarro já detecta M. tuberculosis e mutação rpoB (resistência à rifampicina). Atenção: NÃO serve para controle de cura (detecta DNA de bacilos mortos)! Para controle mensal de cura usar Baciloscopia (BAAR) mensal.",
          "Baciloscopia (Ziehl-Neelsen): 2 amostras (1ª no momento da consulta + 2ª na manhã seguinte). Se TRM-TB indisponível, usar baciloscopia.",
          "Cultura + Teste de Sensibilidade (TS): obrigatória em retratamento, resistência à rifampicina no TRM-TB, PVHIV, populações vulneráveis ou falha terapêutica.",
          "Sempre oferecer testagem para HIV (e rastrear diabetes/etilismo) em TODO paciente diagnosticado com tuberculose!",
        ],
      },
      {
        id: "pneumo_s4_tratamento_contatos",
        title: "Esquema Básico (RHZE), Efeitos Adversos, Contatos e ILTB",
        tag: "Tratamento & Prevenção",
        summary: "Esquema básico de 6 meses (2 RHZE + 4 RH) com Tratamento Diretamente Observado (TDO) e rastreamento ativo de contatos.",
        bullets: [
          "Esquema Básico (adultos e ≥ 10 anos): Fase Intensiva = 2 meses de RHZE (Rifampicina + Isoniazida + Pirazinamida + Etambutol) em dose fixa combinada; Fase de Manutenção = 4 meses de RH (Rifampicina + Isoniazida). Na TB meningoencefálica e osteoarticular: 2 RHZE + 10 RH (total 12 meses) + corticoide na meníngea!",
          "Principais reações adversas (memorize para provas!): Pirazinamida = maior causadora de hepatotoxicidade e hiperuricemia/gota | Isoniazida = neuropatia periférica (prevenir/tratar com Piridoxina/Vitamina B6, obrigatória em gestantes, PVHIV, etilistas, DM, desnutridos) e hepatotoxicidade | Rifampicina = urina/suor alaranjados, interação medicamentosa intensa (indutor CYP450: reduz eficácia de ACO, varfarina, antirretrovirais!), plaquetopenia/nefrite | Etambutol = neurite óptica (alteração de cores verde/vermelho).",
          "Controle de contatos e ILTB (PPD/PT vs IGRA): Todo contato de TB pulmonar deve ser avaliado. Se assintomático + Rx normal → fazer Prova Tuberculínica (PPD: injeção intradérmica de 0,1 mL na face anterior do antebraço esquerdo — técnica de Mantoux; leitura em 48–72h medindo APENAS o diâmetro transverso da ENDURAÇÃO, nunca o eritema!) ou IGRA (dosagem sanguínea de interferon-gama — NÃO sofre interferência de vacina BCG prévia nem micobactérias ambientais!). Se PT ≥ 5 mm (ou IGRA+), após descartar TB ativa, tratar ILTB (Isoniazida 6–9 meses ou 3HP = Rifapentina + Isoniazida semanal por 12 semanas ou Rifampicina 4 meses).",
          "TB-MDR / Resistência e Controle de Transmissão: resistência à Rifampicina no TRM-TB ou falência exige Cultura + TS e encaminhamento para referência (esquemas para TB-MDR com bedaquilina/linezolida/levofloxacino). Controle hospitalar: isolamento respiratório (máscara N95/PFF2 para equipe, máscara cirúrgica para o paciente ao transitar, quarto com pressão negativa/ventilação natural) e vacina BCG ao nascer (protege contra formas graves: miliar e meníngea).",
        ],
        alert: "Lembre-se: TRM-TB NÃO serve para acompanhamento/controle de tratamento (pode dar positivo com bacilos mortos) — o acompanhamento mensal faz-se com Baciloscopia de escarro!",
      },
    ],
    tables: [
      {
        title: "Principais Efeitos Adversos dos Fármacos do Esquema Básico (RHZE)",
        headers: ["Fármaco", "Efeito Adverso Clássico", "Conduta / Prevenção"],
        rows: [
          ["Rifampicina (R)", "Secreções alaranjadas, forte indutor CYP450, hepatite, plaquetopenia", "Orientar cor benigna; ajustar/trocar ACO e TARV"],
          ["Isoniazida (H)", "Neuropatia periférica, hepatotoxicidade", "Associar Piridoxina (B6) em grupos de risco"],
          ["Pirazinamida (Z)", "Hepatotoxicidade (mais hepatotóxica!), hiperuricemia", "Suspender esquema se TGO/TGP > 3× com sintomas ou > 5× LSN"],
          ["Etambutol (E)", "Neurite óptica (perda visual / discromatopsia)", "Avaliar acuidade visual; evitar se alterações visuais prévias"],
        ],
      },
    ],
    clinicalPearls: [
      "Em paciente com derrame pleural exsudativo com predomínio de linfócitos (> 80%), poucas células mesoteliais e ADA > 40 U/L, o diagnóstico mais provável é tuberculose pleural.",
      "Em PVHIV com TB e sem uso prévio de TARV: iniciar primeiro o esquema RHZE e introduzir a TARV em até 2 semanas (se CD4 < 50, dentro de 2 semanas; cuidado com síndrome inflamatória de reconstituição imune — SIRI).",
    ],
  });

  // ==================== FLASHCARDS & QUIZ DE PNEUMOLOGIA ====================
  R.registerFlashcards("pneumologia", 1, [
    {
      front: "Qual o regime preferencial da Trilha 1 (GINA / SBPT) para alívio e manutenção na asma (estratégia MART) e por que não usar salbutamol isolado?",
      back: "CI + Formoterol (ex.: budesonida + formoterol) tanto para alívio quanto para manutenção (MART), pois o formoterol tem início rápido (1–3 min) e garante corticoide a cada resgate.\nSABA isolado não trata inflamação e aumenta exacerbações graves.",
      tag: "Asma MART",
      source: "GINA / SBPT",
    },
    {
      front: "Na Espirometria (SBPT 2024), qual é o critério atual de resposta significativa ao broncodilatador e quais são as principais causas de tosse crônica (≥ 8 sem)?",
      back: "Resposta ao BD (SBPT/ERS-ATS 2024): incremento ≥ 10% do previsto no VEF₁ ou CVF (critério clássico: ≥ 12% e ≥ 200 mL).\nTosse crônica (≥ 8 sem): gotejamento pós-nasal (causa nº 1), asma/bronquite eosinofílica, DRGE e uso de iECA.",
      tag: "Espirometria / Tosse",
      source: "SBPT 2024 / Roteiro Bloco 17",
    },
  ]);

  R.registerFlashcards("pneumologia", 2, [
    {
      front: "Na DPOC Grupo E (exacerbador: ≥ 2 exacerbações moderadas ou ≥ 1 internação/ano), quando adicionar Corticoide Inalatório ao esquema LABA + LAMA (terapia tripla)?",
      back: "Quando os eosinófilos no sangue periférico forem ≥ 300 células/µL (ou ≥ 100 com exacerbações persistentes apesar de LABA+LAMA). Se < 100 células/µL, evitar CI pelo risco de pneumonia.",
      tag: "DPOC GOLD ABE",
      source: "GOLD 2024/2025",
    },
    {
      front: "Qual a diferença fundamental de técnica respiratória entre o inalador dosimetrado (MDI) e o inalador de pó seco (DPI)?",
      back: "• MDI (spray): agitar + inspiração LENTA e profunda (preferir com espaçador).\n• DPI (pó seco): não agitar + expirar fora do bocal + inspiração RÁPIDA e vigorosa.",
      tag: "Dispositivos Inalatórios",
      source: "SBPT",
    },
    {
      front: "Qual dispositivo inalatório escolher para (1) idoso com artrite/má coordenação, (2) DPOC grave com baixo fluxo inspiratório e (3) criança < 6 anos?",
      back: "1) Idoso com artrite: MDI + espaçador valvulado (ou névoa suave).\n2) Fluxo inspiratório fraco: MDI + espaçador ou nebulizador (EVITAR inaladores de pó seco / DPI!).\n3) Criança < 6 anos: MDI + espaçador valvulado com máscara facial.",
      tag: "Casos Práticos Inaladores",
      source: "Roteiro Bloco 17 / SBPT",
    },
  ]);

  R.registerFlashcards("pneumologia", 3, [
    {
      front: "O que significa cada letra do escore CURB-65 e qual pontuação indica tratamento ambulatorial?",
      back: "C = Confusão mental | U = Ureia > 50 mg/dL | R = FR ≥ 30 irpm | B = PAS < 90 ou PAD ≤ 60 | 65 = Idade ≥ 65 anos.\n0–1 ponto: tratamento ambulatorial (sempre checando SatO₂, derrame e condição social).",
      tag: "PAC / CURB-65",
      source: "SBPT PAC",
    },
  ]);

  R.registerFlashcards("pneumologia", 4, [
    {
      front: "Qual o exame mais sensível para diagnóstico inicial de TB pulmonar no SUS e por que ele NÃO deve ser usado para controle de cura?",
      back: "TRM-TB (Xpert MTB-RIF), pois detecta M. tuberculosis e resistência à rifampicina em ~2h.\nNão serve para controle de cura porque amplifica DNA de bacilos mortos — usar Baciloscopia mensal!",
      tag: "Tuberculose",
      source: "Manual TB MS Brasil",
    },
    {
      front: "Como se realiza corretamente a leitura do PPD (Prova Tuberculínica) e qual a principal vantagem do IGRA?",
      back: "PPD (Mantoux): injeção intradérmica de 0,1 mL no antebraço esquerdo; leitura em 48–72h medindo apenas a ENDURAÇÃO transversa em mm (NÃO medir o eritema!).\nIGRA: dosagem no sangue que não sofre falso-positivo pela vacina BCG prévia.",
      tag: "PPD / IGRA",
      source: "Roteiro Bloco 17 / MS TB",
    },
  ]);

  R.registerQuizQuestions("pneumologia", 1, [
    {
      stem: "Adulto jovem procura pronto-socorro por asma leve intermitente (sintomas 1×/mês). Segundo a atualização GINA / SBPT, qual a conduta medicamentosa recomendada?",
      options: [
        "Prescrever apenas salbutamol spray SOS e orientar retirar cortinas e tapetes.",
        "Prescrever associação de corticoide inalatório + formoterol em dose baixa para uso conforme necessidade.",
        "Iniciar teofilina oral de liberação prolongada.",
        "Prescrever LABA isolado (salmeterol) em monoterapia.",
      ],
      answerIndex: 1,
      explanation: "SABA isolado não é mais recomendado como monoterapia em nenhuma etapa da asma. A Trilha 1 recomenda CI + formoterol dose baixa SOS nas etapas 1–2, associando controle inflamatório desde a primeira crise.",
      source: "GINA / SBPT Asma",
    },
  ]);

  R.registerQuizQuestions("pneumologia", 2, [
    {
      stem: "Homem de 67 anos, tabagista 45 maços-ano, apresenta dispneia mMRC 2, VEF₁/CVF pós-BD = 0,58, VEF₁ = 54% do previsto, 2 internações por exacerbação no último ano e eosinófilos periféricos de 380 células/µL. Qual a classificação GOLD e o esquema terapêutico inicial recomendado?",
      options: [
        "GOLD B; LAMA isolado.",
        "GOLD E; terapia tripla com LABA + LAMA + Corticoide Inalatório.",
        "GOLD D; apenas corticoide inalatório em dose alta.",
        "GOLD A; salbutamol SOS.",
      ],
      answerIndex: 1,
      explanation: "Com ≥ 1 internação por exacerbação no último ano, pertence ao Grupo E (exacerbador). Como possui eosinófilos ≥ 300 células/µL, recomenda-se iniciar terapia tripla (LABA + LAMA + CI).",
      source: "GOLD 2024/2025",
    },
  ]);

  R.registerQuizQuestions("pneumologia", 3, [
    {
      stem: "Mulher de 54 anos, previamente hígida, febre há 3 dias, tosse produtiva, Rx de tórax com consolidação em base direita. Exame: lúcida e orientada, PA 122×78 mmHg, FR 22 irpm, SatO₂ 95% em ar ambiente, ureia 34 mg/dL. Qual o escore CURB-65 e a conduta?",
      options: [
        "CURB-65 = 0; tratamento ambulatorial com antibiótico via oral (ex.: amoxicilina).",
        "CURB-65 = 2; internação obrigatória em enfermaria.",
        "CURB-65 = 1; internação em UTI.",
        "CURB-65 = 0; não iniciar antibiótico sem hemocultura positiva.",
      ],
      answerIndex: 0,
      explanation: "Nenhum critério de gravidade do CURB-65 presente (escore = 0) e boa oxigenação (SatO₂ 95%), indicando tratamento ambulatorial seguro com reavaliação em 48–72h.",
      source: "SBPT PAC",
    },
  ]);

  R.registerQuizQuestions("pneumologia", 4, [
    {
      stem: "Paciente em 3º mês de tratamento para tuberculose pulmonar (fase de manutenção com RH) refere que o exame de TRM-TB solicitado por engano veio novamente positivo, embora esteja assintomático e com baciloscopia negativa. Qual a interpretação correta?",
      options: [
        "Falência terapêutica imediata; trocar para esquema multirresistente.",
        "Resultado esperado/falso-positivo por detecção de DNA de bacilos mortos; o controle de cura deve ser feito por baciloscopia.",
        "Reinfecção por micobactéria não tuberculosa.",
        "Reiniciar fase intensiva com RHZE por mais 2 meses.",
      ],
      answerIndex: 1,
      explanation: "O TRM-TB detecta material genético de bacilos viáveis ou não viáveis e NÃO deve ser usado para seguimento. A resposta terapêutica é monitorada pela clínica e baciloscopia mensal.",
      source: "Manual de Recomendações TB – MS",
    },
  ]);
})(window);
