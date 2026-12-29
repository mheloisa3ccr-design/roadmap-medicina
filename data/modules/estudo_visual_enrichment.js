/**
 * estudo_visual_enrichment.js — Módulo OCP v53
 * Enriquecimento visual, siglas contextuais, mnemônicos médicos,
 * comparativos compactos e gráficos SVG temáticos para as 16 semanas
 * (Cardiologia, Pneumologia, Endocrinologia e Nefrologia).
 *
 * Estritamente compatível com ES2017 (Safari iOS 12+ / macOS WebKit).
 */
(function (global) {
  "use strict";

  var ACRONYM_DICT = {
    "HAS": "Hipertensão Arterial Sistêmica",
    "PA": "Pressão Arterial",
    "PAS": "Pressão Arterial Sistólica",
    "PAD": "Pressão Arterial Diastólica",
    "MAPA": "Monitorização Ambulatorial da Pressão Arterial (24h)",
    "MRPA": "Monitorização Residencial da Pressão Arterial",
    "LOA": "Lesão Aguda de Órgão-Alvo",
    "SRAA": "Sistema Renina-Angiotensina-Aldosterona",
    "IECA": "Inibidor da Enzima Conversora de Angiotensina",
    "BRA": "Bloqueador do Receptor AT1 da Angiotensina II",
    "BCC": "Bloqueador dos Canais de Cálcio",
    "DHP": "Di-hidropiridínico (ex.: anlodipino)",
    "HCTZ": "Hidroclorotiazida",
    "RVP": "Resistência Vascular Periférica",
    "DC": "Débito Cardíaco",
    "DAC": "Doença Arterial Coronariana",
    "SCA": "Síndrome Coronariana Aguda",
    "IAM": "Infarto Agudo do Miocárdio",
    "IAMCSST": "IAM com Supradesnivelamento do Segmento ST",
    "IAMSSST": "IAM sem Supradesnivelamento do Segmento ST",
    "ECG": "Eletrocardiograma",
    "FA": "Fibrilação Atrial",
    "FC": "Frequência Cardíaca",
    "AVC": "Acidente Vascular Cerebral",
    "AIT": "Ataque Isquêmico Transitório",
    "AAS": "Ácido Acetilsalicílico",
    "DAPT": "Dupla Antiagregação Plaquetária",
    "ICP": "Intervenção Coronariana Percutânea",
    "IC": "Insuficiência Cardíaca",
    "ICFEr": "Insuficiência Cardíaca com Fração de Ejeção Reduzida (<40%)",
    "ICFEp": "Insuficiência Cardíaca com Fração de Ejeção Preservada (≥50%)",
    "ICFElr": "Insuficiência Cardíaca com Fração de Ejeção Levemente Reduzida",
    "FEVE": "Fração de Ejeção do Ventrículo Esquerdo",
    "BNP": "Peptídeo Natriurético Tipo B",
    "NT-proBNP": "Porção N-Terminal do Pró-BNP",
    "ARNI": "Inibidor da Neprilisina e Receptor de Angiotensina (Sacubitril/Valsartana)",
    "ARM": "Antagonista do Receptor Mineralocorticoide (Espironolactona/Eplerenona)",
    "BB": "Betabloqueador",
    "EAP": "Edema Agudo de Pulmão",
    "DPOC": "Doença Pulmonar Obstrutiva Crônica",
    "VEF1": "Volume Expiratório Forçado no 1º Segundo",
    "CVF": "Capacidade Vital Forçada",
    "BD": "Broncodilatador",
    "CI": "Corticoide Inalatório",
    "LABA": "Beta-2 Agonista de Longa Duração",
    "LAMA": "Antimuscarínico de Longa Duração",
    "SABA": "Beta-2 Agonista de Curta Duração",
    "SAMA": "Antimuscarínico de Curta Duração",
    "MART": "Terapia de Manutenção e Alívio no Mesmo Inalador (CI + Formoterol)",
    "DPI": "Inalador de Pó Seco",
    "pMDI": "Inalador Dosimetrado Pressurizado (bombinha)",
    "PFE": "Pico de Fluxo Expiratório (Peak Flow)",
    "GOLD": "Global Initiative for Chronic Obstructive Lung Disease",
    "GINA": "Global Initiative for Asthma",
    "PAC": "Pneumonia Adquirida na Comunidade",
    "CURB-65": "Escore de Gravidade: Confusão, Ureia, FR, PA e Idade ≥65",
    "FR": "Frequência Respiratória",
    "PCR": "Proteína C Reativa",
    "PCT": "Procalcitonina",
    "SDRA": "Síndrome do Desconforto Respiratório Agudo",
    "VNI": "Ventilação Não Invasiva",
    "TB": "Tuberculose",
    "BAAR": "Bacilo Álcool-Ácido Resistente",
    "TRM-TB": "Teste Rápido Molecular para Tuberculose (GeneXpert)",
    "RIPE": "Rifampicina, Isoniazida, Pirazinamida e Etambutol",
    "ILTB": "Infecção Latente pelo Mycobacterium tuberculosis",
    "PT": "Prova Tuberculínica (PPD)",
    "IGRA": "Ensaio de Liberação de Interferon-Gama",
    "DM": "Diabetes Mellitus",
    "DM1": "Diabetes Mellitus Tipo 1",
    "DM2": "Diabetes Mellitus Tipo 2",
    "GJ": "Glicemia de Jejum",
    "HbA1c": "Hemoglobina Glicada",
    "TOTG": "Teste Oral de Tolerância à Glicose (75g)",
    "CAD": "Cetoacidose Diabética",
    "EHH": "Estado Hiperglicêmico Hiperosmolar",
    "iSGLT2": "Inibidor do Cotransportador Sódio-Glicose Tipo 2",
    "aGLP-1": "Agonista do Receptor de GLP-1",
    "iDPP-4": "Inibidor da Enzima DPP-4",
    "MEV": "Mudança de Estilo de Vida",
    "NPH": "Insulina Intermediária (Neutral Protamine Hagedorn)",
    "TSH": "Hormônio Tireoestimulante",
    "T4L": "Tiroxina Livre (T4 Livre)",
    "T3": "Tri-iodotironina",
    "TRAb": "Anticorpo Antirreceptor de TSH",
    "ATPO": "Anticorpo Antiperoxidase Tireoidiana",
    "PAAF": "Punção Aspirativa por Agulha Fina",
    "TI-RADS": "Sistema de Estratificação Ultrassonográfica de Nódulos Tireoidianos",
    "MMI": "Metimazol",
    "PTU": "Propiltiouracil",
    "IMC": "Índice de Massa Corporal (kg/m²)",
    "CA": "Circunferência Abdominal",
    "SM": "Síndrome Metabólica",
    "LDL": "Lipoproteína de Baixa Densidade",
    "HDL": "Lipoproteína de Alta Densidade",
    "TG": "Triglicerídeos",
    "MASLD": "Doença Hepática Esteatótica Associada à Disfunção Metabólica",
    "LRA": "Lesão Renal Aguda",
    "DRC": "Doença Renal Crônica",
    "TFG": "Taxa de Filtração Glomerular",
    "TFGe": "Taxa de Filtração Glomerular Estimada",
    "KDIGO": "Kidney Disease: Improving Global Outcomes",
    "NTA": "Necrose Tubular Aguda",
    "NIA": "Nefrite Intersticial Aguda",
    "GN": "Glomerulonefrite",
    "FENa": "Fração de Excreção de Sódio",
    "FEUreia": "Fração de Excreção de Ureia",
    "DU": "Débito Urinário",
    "TRS": "Terapia Renal Substitutiva",
    "HD": "Hemodiálise",
    "DP": "Diálise Peritoneal",
    "FAV": "Fístula Arteriovenosa",
    "Kt/V": "Índice de Adequação Dialítica (Depuração × Tempo / Volume)",
    "UF": "Ultrafiltração",
    "AG": "Ânion Gap",
    "BE": "Base Excess (Excesso de Bases)",
    "PaCO2": "Pressão Parcial Arterial de CO₂",
    "PaO2": "Pressão Parcial Arterial de O₂",
    "SatO2": "Saturação Periférica/Arterial de Oxigênio",
    "HCO3": "Bicarbonato Sérico",
    "SIADH": "Síndrome da Secreção Inapropriada de ADH",
    "ADH": "Hormônio Antidiurético (Vasopressina)",
    "PTH": "Paratormônio",
    "DMO": "Distúrbio Mineral e Ósseo da DRC",
    "EPO": "Eritropoetina",
    "RAC": "Relação Albuminúria/Creatininúria (mg/g)",
    "TSAT": "Índice de Saturação da Transferrina",
    "UTI": "Unidade de Terapia Intensiva",
    "PS": "Pronto-Socorro",
    "VO": "Via Oral",
    "EV": "Via Endovenosa",
    "IV": "Via Intravenosa",
    "SC": "Via Subcutânea",
    "SL": "Via Sublingual",
    "AINE": "Anti-inflamatório Não Esteroidal",
    "SUS": "Sistema Único de Saúde",
    "SBD": "Sociedade Brasileira de Diabetes",
    "SBC": "Sociedade Brasileira de Cardiologia",
    "SBPT": "Sociedade Brasileira de Pneumologia e Tisiologia",
    "SBEM": "Sociedade Brasileira de Endocrinologia e Metabologia",
    "SBN": "Sociedade Brasileira de Nefrologia",
    "USG": "Ultrassonografia",
    "TC": "Tomografia Computadorizada",
    "RM": "Ressonância Magnética",
    "RX": "Radiografia",
    "Cr": "Creatinina Sérica",
    "Ur": "Ureia Sérica",
    "HPB": "Hiperplasia Prostática Benigna",
    "ITU": "Infecção do Trato Urinário"
  };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeRe(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  var ACRONYM_KEYS = Object.keys(ACRONYM_DICT).sort(function (a, b) {
    return b.length - a.length;
  });

  var ACRONYM_ENTRIES = ACRONYM_KEYS.map(function (abbr) {
    var pat = "(^|[^A-Za-zÀ-ÖØ-öø-ÿ0-9])" + escapeRe(abbr) + "(?=$|[^A-Za-zÀ-ÖØ-öø-ÿ0-9])";
    return { abbr: abbr, full: ACRONYM_DICT[abbr], re: new RegExp(pat) };
  });

  function extractAcronyms(text, limit) {
    var src = String(text || "");
    if (!src) return [];
    var cap = limit || 12;
    var found = [];
    for (var i = 0; i < ACRONYM_ENTRIES.length; i++) {
      var entry = ACRONYM_ENTRIES[i];
      if (entry.re.test(src)) {
        found.push({ abbr: entry.abbr, full: entry.full });
        if (found.length >= cap) break;
      }
    }
    return found;
  }

  function buildSpirometrySvg(subtitle) {
    return (
      '<svg viewBox="0 0 460 256" role="img" aria-label="Curva espirométrica Volume x Tempo comparando Normal, Asma e DPOC">' +
      '<text x="14" y="24" fill="var(--text)" font-size="13" font-weight="700">' + esc(subtitle || "Curva Volume × Tempo (Espirometria)") + "</text>" +
      '<line x1="56" y1="204" x2="432" y2="204" stroke="var(--border-strong)" stroke-width="2" />' +
      '<line x1="56" y1="42" x2="56" y2="204" stroke="var(--border-strong)" stroke-width="2" />' +
      '<line x1="122" y1="46" x2="122" y2="204" stroke="var(--muted)" stroke-dasharray="4 4" />' +
      '<text x="122" y="222" text-anchor="middle" fill="var(--muted)" font-size="12">1 s (VEF1)</text>' +
      '<text x="394" y="222" text-anchor="middle" fill="var(--muted)" font-size="12">6 s (CVF)</text>' +
      '<text x="20" y="128" transform="rotate(-90 20 128)" text-anchor="middle" fill="var(--muted)" font-size="12">Volume (L)</text>' +
      '<path d="M56,204 Q82,76 146,64 L418,60" fill="none" stroke="var(--ok)" stroke-width="3" />' +
      '<text x="260" y="54" fill="var(--ok)" font-size="12" font-weight="700">Normal (VEF1/CVF ≥ 0,75)</text>' +
      '<path d="M56,204 Q98,108 184,90 L418,84" fill="none" stroke="var(--primary)" stroke-width="2.8" stroke-dasharray="7 4" />' +
      '<text x="225" y="106" fill="var(--primary)" font-size="12" font-weight="700">Asma pós-BD (reverte ↑≥12%)</text>' +
      '<path d="M56,204 Q132,158 248,136 L418,128" fill="none" stroke="var(--err)" stroke-width="3" />' +
      '<text x="220" y="156" fill="var(--err)" font-size="12" font-weight="700">DPOC (VEF1/CVF &lt; 0,70 fixo)</text>' +
      '<text x="230" y="244" text-anchor="middle" fill="var(--muted)" font-size="12">Reversibilidade significativa: ↑VEF1 ≥ 12% e ≥ 200 mL pós-BD</text>' +
      "</svg>"
    );
  }

  function buildBronchusSvg() {
    return (
      '<svg viewBox="0 0 460 150" role="img" aria-label="Corte transversal do brônquio: normal, asma e DPOC">' +
      '<circle cx="84" cy="64" r="40" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="4" />' +
      '<circle cx="84" cy="64" r="24" fill="var(--surface)" stroke="var(--ok)" stroke-width="2" />' +
      '<text x="84" y="124" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">Normal</text>' +
      '<circle cx="230" cy="64" r="40" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="7" />' +
      '<circle cx="230" cy="64" r="14" fill="var(--surface)" stroke="var(--primary)" stroke-width="2.5" />' +
      '<text x="230" y="124" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">Asma (espasmo)</text>' +
      '<circle cx="376" cy="64" r="40" fill="var(--err-soft)" stroke="var(--err)" stroke-width="5" stroke-dasharray="8 4" />' +
      '<circle cx="376" cy="64" r="18" fill="var(--surface)" stroke="var(--err)" stroke-width="2" />' +
      '<text x="376" y="124" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">DPOC (fixo)</text>' +
      "</svg>"
    );
  }

  var WEEK_VISUALS = {
    "cardiologia::1": {
      chartTitle: "Alvos de PAS (SBC 2025/2026) & Bloqueio SRAA",
      chartCaption: "Compare rapidamente a meta de PAS conforme o risco cardiovascular e lembre os sítios de IECA/BRA.",
      chartSvg:
        '<svg viewBox="0 0 460 232" role="img" aria-label="Metas de pressão arterial sistólica em mmHg">' +
        '<text x="14" y="24" fill="var(--text)" font-size="13" font-weight="700">Patamares de PAS — Referência Clínica (mmHg)</text>' +
        '<text x="150" y="60" text-anchor="end" fill="var(--text-soft)" font-size="12">Ideal (tolerado)</text>' +
        '<rect x="160" y="45" width="168" height="22" rx="6" fill="var(--ok)" />' +
        '<text x="336" y="61" fill="var(--text)" font-size="12" font-weight="700">120 mmHg</text>' +
        '<text x="150" y="96" text-anchor="end" fill="var(--text-soft)" font-size="12">Alto risco/DM/DRC</text>' +
        '<rect x="160" y="81" width="182" height="22" rx="6" fill="var(--primary)" />' +
        '<text x="350" y="97" fill="var(--text)" font-size="12" font-weight="700">&lt; 130 mmHg</text>' +
        '<text x="150" y="132" text-anchor="end" fill="var(--text-soft)" font-size="12">Diagnóstico HAS</text>' +
        '<rect x="160" y="117" width="196" height="22" rx="6" fill="var(--warn)" />' +
        '<text x="364" y="133" fill="var(--text)" font-size="12" font-weight="700">≥ 140 mmHg</text>' +
        '<text x="150" y="168" text-anchor="end" fill="var(--text-soft)" font-size="12">Crise hipertensiva</text>' +
        '<rect x="160" y="153" width="252" height="22" rx="6" fill="var(--err)" />' +
        '<text x="418" y="169" fill="var(--text)" font-size="12" font-weight="700">≥ 180</text>' +
        '<rect x="14" y="190" width="432" height="32" rx="8" fill="var(--err-soft)" stroke="var(--err)" stroke-width="1.2" />' +
        '<text x="230" y="211" text-anchor="middle" fill="var(--err)" font-size="12" font-weight="700">Proibido associar IECA + BRA (hipercalemia + LRA)</text>' +
        "</svg>",
      prosCons: [
        { title: "IECA (Enalapril / Ramipril)", pro: "Nefroproteção em albuminúria/DM, reduz remodelamento na ICFEr, baixo custo.", con: "Tosse seca (bradicinina), angioedema, hipercalemia; proscrito na gestação." },
        { title: "BRA (Losartana / Valsartana)", pro: "Mesma proteção cardiorrenal sem tosse; losartana tem ação uricosúrica leve.", con: "Hipercalemia e queda de TFG inicial; proscrito na gestação e com IECA." },
        { title: "BCC DHP (Anlodipino)", pro: "Ótimo em idosos, negros e HAS sistólica isolada; neutro metabolicamente.", con: "Edema maleolar dose-dependente, cefaleia e rubor facial." },
        { title: "Tiazídico (Clortalidona / Indapamida)", pro: "Forte redução de desfecho CV; poupa Ca²⁺ urinário (útil em osteoporose).", con: "Hipocalemia, hiponatremia, hiperuricemia e menor ação se TFG < 30." }
      ],
      mnemonics: [
        {
          code: "ABCD",
          title: "Classes de 1ª Linha na HAS",
          context: "Na prescrição inicial (especialmente combinação dupla), escolha uma droga de pilares complementares.",
          items: [
            { letter: "A", meaning: "Angiotensina — IECA ou BRA (nunca juntos)" },
            { letter: "B", meaning: "Betabloqueador (só se indicação específica: IC, DAC, FA)" },
            { letter: "C", meaning: "Canais de Cálcio — BCC DHP (anlodipino)" },
            { letter: "D", meaning: "Diurético tiazídico ou símile (clortalidona/indapamida)" }
          ],
          updateNote: "Atualização SBC: Betabloqueador deixou de ser 1ª linha geral em HAS não complicada."
        }
      ],
      quickCompare: {
        title: "Diagnóstico: Consultório × MAPA × MRPA",
        headers: ["Método", "Ponto de Corte HAS", "Principal Vantagem"],
        rows: [
          ["Consultório", "≥ 140 × 90 mmHg", "Rastreio rápido (2 visitas)"],
          ["MAPA 24h", "≥ 130 × 80 (vigília ≥ 135×85)", "Avalia descenso noturno"],
          ["MRPA", "≥ 130 × 80 mmHg", "Baixo custo e adesão"]
        ]
      }
    },
    "cardiologia::2": {
      chartTitle: "Curva de Redução Segura na Emergência Hipertensiva",
      chartCaption: "Redução brusca causa isquemia cerebral/renal; exceção clássica: dissecção aguda de aorta.",
      chartSvg:
        '<svg viewBox="0 0 460 220" role="img" aria-label="Curva de redução segura da PA na emergência hipertensiva">' +
        '<text x="14" y="24" fill="var(--text)" font-size="13" font-weight="700">Redução da PAM em Emergência Hipertensiva</text>' +
        '<line x1="56" y1="176" x2="430" y2="176" stroke="var(--border-strong)" stroke-width="2" />' +
        '<line x1="56" y1="42" x2="56" y2="176" stroke="var(--border-strong)" stroke-width="2" />' +
        '<polyline points="62,56 170,96 310,126 420,140" fill="none" stroke="var(--ok)" stroke-width="3" />' +
        '<text x="170" y="84" text-anchor="middle" fill="var(--ok)" font-size="12" font-weight="700">1ª h: -20 a -25%</text>' +
        '<text x="320" y="114" text-anchor="middle" fill="var(--ok)" font-size="12" font-weight="700">2–6 h: ~160×100</text>' +
        '<polyline points="62,56 140,148 420,152" fill="none" stroke="var(--err)" stroke-width="2.5" stroke-dasharray="6 4" />' +
        '<text x="176" y="166" fill="var(--err)" font-size="12" font-weight="700">Queda rápida (exceção: dissecção!)</text>' +
        '<text x="64" y="198" fill="var(--muted)" font-size="12">0 h</text>' +
        '<text x="170" y="198" text-anchor="middle" fill="var(--muted)" font-size="12">1 h</text>' +
        '<text x="310" y="198" text-anchor="middle" fill="var(--muted)" font-size="12">6 h</text>' +
        '<text x="415" y="198" text-anchor="middle" fill="var(--muted)" font-size="12">24–48 h</text>' +
        "</svg>",
      prosCons: [
        { title: "Nitroprussiato EV", pro: "Titulação imediata e potente para maioria das emergências (encefalopatia, dissecção pós-BB).", con: "Risco de intoxicação por cianeto/tiocianato em uso prolongado ou DRC/hepatopatia." },
        { title: "Nitroglicerina EV", pro: "Preferida na SCA e no edema agudo de pulmão (venodilatadora).", con: "Cefaleia, taquifilaxia; proscrita após uso recente de sildenafila." }
      ],
      mnemonics: [
        {
          code: "LOA?",
          title: "Urgência vs. Emergência em 3 segundos",
          context: "Antes de escolher o fármaco, procure lesão aguda de órgão-alvo (coração, cérebro, rim, retina, aorta).",
          items: [
            { letter: "S", meaning: "Sem LOA = Urgência -> VO, alta/observação, reduzir em 24–48h" },
            { letter: "C", meaning: "Com LOA = Emergência -> UTI + EV imediato" },
            { letter: "D", meaning: "Dissecção aórtica -> BB EV primeiro (FC < 60, PAS 100–120)" }
          ]
        }
      ],
      quickCompare: {
        title: "Emergências Clássicas & Escolha EV",
        headers: ["Quadro", "Droga de Escolha EV", "Meta 1ª hora"],
        rows: [
          ["SCA / EAP", "Nitroglicerina", "Alívio dor/congestão"],
          ["Dissecção aorta", "Esmolol + Nitroprussiato", "PAS 100–120 e FC <60"],
          ["Pré-eclâmpsia grave", "Hidralazina ou Labetalol", "<160×110 mmHg"]
        ]
      }
    },
    "cardiologia::3": {
      chartTitle: "Territórios Coronarianos no ECG (12 Derivações)",
      chartCaption: "Memorize as paredes anatômicas e a artéria culpada antes de decorar exceções.",
      chartSvg:
        '<svg viewBox="0 0 460 222" role="img" aria-label="Mapa de paredes do ECG e artéria coronária culpada">' +
        '<text x="14" y="24" fill="var(--text)" font-size="13" font-weight="700">Paredes do ECG × Artéria Coronária</text>' +
        '<rect x="16" y="42" width="206" height="52" rx="10" fill="var(--err-soft)" stroke="var(--err)" stroke-width="1.8" />' +
        '<text x="119" y="64" text-anchor="middle" fill="var(--err)" font-size="12" font-weight="700">Anterior / Septal (V1–V4)</text>' +
        '<text x="119" y="83" text-anchor="middle" fill="var(--text)" font-size="12">Artéria Descendente Anterior (DA)</text>' +
        '<rect x="238" y="42" width="206" height="52" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.8" />' +
        '<text x="341" y="64" text-anchor="middle" fill="var(--warn)" font-size="12" font-weight="700">Lateral (D1, aVL, V5–V6)</text>' +
        '<text x="341" y="83" text-anchor="middle" fill="var(--text)" font-size="12">Artéria Circunflexa (CX)</text>' +
        '<rect x="16" y="108" width="206" height="52" rx="10" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="1.8" />' +
        '<text x="119" y="130" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">Inferior (D2, D3, aVF)</text>' +
        '<text x="119" y="149" text-anchor="middle" fill="var(--text)" font-size="12">Coronária Direita (CD) · fazer V3R/V4R</text>' +
        '<rect x="238" y="108" width="206" height="52" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.8" />' +
        '<text x="341" y="130" text-anchor="middle" fill="var(--ok)" font-size="12" font-weight="700">Posterior / Dorsal (V7–V9)</text>' +
        '<text x="341" y="149" text-anchor="middle" fill="var(--text)" font-size="12">Infra V1–V3 = espelho (CD ou CX)</text>' +
        '<rect x="16" y="176" width="428" height="32" rx="8" fill="var(--surface-2)" stroke="var(--border-strong)" stroke-width="1.2" />' +
        '<text x="230" y="197" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">Meta ECG na chegada ao PS: ≤ 10 minutos!</text>' +
        "</svg>",
      prosCons: [
        { title: "Angioplastia Primária (ICP)", pro: "Menor mortalidade e menor risco de AVC hemorrágico se porta-balão ≤ 90–120 min.", con: "Exige centro com hemodinâmica disponível no prazo estipulado." },
        { title: "Fibrinólise (Tenecteplase)", pro: "Alternativa salvadora se ICP > 120 min (meta porta-agulha ≤ 30 min).", con: "Contraindicada em AVC hemorrágico prévio, sangramento ativo ou suspeita de dissecção." }
      ],
      mnemonics: [
        {
          code: "MONABCH",
          title: "Manejo Inicial da SCA (com atualização)",
          context: "Ajuda a não esquecer nenhum pilar na sala de emergência — mas lembre as restrições atuais.",
          items: [
            { letter: "M", meaning: "Morfina (só se dor refratária a nitrato)" },
            { letter: "O", meaning: "Oxigênio (APENAS se SatO₂ < 90–94% ou dispneia)" },
            { letter: "N", meaning: "Nitrato (proibido em IAM de VD / uso de PDE-5)" },
            { letter: "A", meaning: "AAS 160–300 mg mastigado imediatamente" },
            { letter: "B", meaning: "Betabloqueador VO (evitar se choque/IC aguda)" },
            { letter: "C", meaning: "Clopidogrel / Ticagrelor + Estatina alta potência" },
            { letter: "H", meaning: "Heparina (enoxaparina ou HNF)" }
          ],
          updateNote: "Atualização SBC/ESC: O₂ e Morfina NÃO são mais rotineiros para todos os pacientes com SCA."
        }
      ],
      quickCompare: {
        title: "Prazos de Reperfusão (IAMCSST)",
        headers: ["Estratégia", "Tempo-Alvo", "Observação"],
        rows: [
          ["ECG diagnóstico", "≤ 10 min", "Repetir se dor persistir"],
          ["ICP primária", "≤ 90 min (≤120 transf.)", "Padrão-ouro"],
          ["Fibrinólise", "≤ 30 min", "Avaliar critérios de reperfusão"]
        ]
      }
    },
    "cardiologia::4": {
      chartTitle: "Perfis Hemodinâmicos de Stevenson (IC Aguda)",
      chartCaption: "Cruze congestão (úmido/seco) × perfusão periférica (quente/frio) à beira do leito.",
      chartSvg:
        '<svg viewBox="0 0 460 226" role="img" aria-label="Matriz 2x2 de perfis hemodinâmicos de Stevenson na insuficiência cardíaca">' +
        '<text x="230" y="22" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Stevenson na IC Descompensada</text>' +
        '<text x="135" y="44" text-anchor="middle" fill="var(--muted)" font-size="12" font-weight="700">Seco (sem congestão)</text>' +
        '<text x="335" y="44" text-anchor="middle" fill="var(--muted)" font-size="12" font-weight="700">Úmido (congesto)</text>' +
        '<rect x="34" y="54" width="194" height="72" rx="12" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2" />' +
        '<text x="131" y="80" text-anchor="middle" fill="var(--ok)" font-size="13" font-weight="700">Perfil A (Quente-Seco)</text>' +
        '<text x="131" y="102" text-anchor="middle" fill="var(--text)" font-size="12">Ajustar via oral</text>' +
        '<rect x="242" y="54" width="194" height="72" rx="12" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2" />' +
        '<text x="339" y="80" text-anchor="middle" fill="var(--primary)" font-size="13" font-weight="700">Perfil B (Quente-Úmido)</text>' +
        '<text x="339" y="102" text-anchor="middle" fill="var(--text)" font-size="12">Diurético + Vasodilatador</text>' +
        '<rect x="34" y="138" width="194" height="72" rx="12" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2" />' +
        '<text x="131" y="164" text-anchor="middle" fill="var(--warn)" font-size="13" font-weight="700">Perfil L (Frio-Seco)</text>' +
        '<text x="131" y="186" text-anchor="middle" fill="var(--text)" font-size="12">Prova cautelosa de volume</text>' +
        '<rect x="242" y="138" width="194" height="72" rx="12" fill="var(--err-soft)" stroke="var(--err)" stroke-width="2" />' +
        '<text x="339" y="164" text-anchor="middle" fill="var(--err)" font-size="13" font-weight="700">Perfil C (Frio-Úmido)</text>' +
        '<text x="339" y="186" text-anchor="middle" fill="var(--text)" font-size="12">Inotrópico (± vasopressor)</text>' +
        '<text x="16" y="96" transform="rotate(-90 16 96)" text-anchor="middle" fill="var(--muted)" font-size="12" font-weight="700">Quente</text>' +
        '<text x="16" y="180" transform="rotate(-90 16 180)" text-anchor="middle" fill="var(--muted)" font-size="12" font-weight="700">Frio</text>' +
        "</svg>",
      prosCons: [
        { title: "Quádrupla Terapia na ICFEr", pro: "ARNI/IECA + BB + ARM + iSGLT2 reduzem fortemente mortalidade e internações.", con: "Atenção à hipotensão, K⁺ e função renal durante titulação progressiva." },
        { title: "Diurético de Alça (Furosemida)", pro: "Alívio rápido da congestão e dispneia no perfil B/C.", con: "Não reduz mortalidade isoladamente; risco de hipocalemia e LRA pré-renal." }
      ],
      mnemonics: [
        {
          code: "4 PILARES",
          title: "Drogas que Mudam Mortalidade na ICFEr",
          context: "Na IC com FEVE ≤ 40%, todo paciente elegível deve receber os 4 pilares (em doses tituladas).",
          items: [
            { letter: "1", meaning: "ARNI (Sacubitril/Valsartana) ou IECA/BRA" },
            { letter: "2", meaning: "Betabloqueador (Carvedilol, Bisoprolol ou Succinato de Metoprolol)" },
            { letter: "3", meaning: "ARM (Espironolactona ou Eplerenona)" },
            { letter: "4", meaning: "iSGLT2 (Dapagliflozina ou Empagliflozina — também na ICFEp!)" }
          ]
        }
      ],
      quickCompare: {
        title: "Classificação por FEVE",
        headers: ["Fenótipo", "FEVE", "Eixo Terapêutico"],
        rows: [
          ["ICFEr", "≤ 40%", "4 pilares modificadores"],
          ["ICFElr", "41–49%", "iSGLT2 + considerar pilares"],
          ["ICFEp", "≥ 50%", "iSGLT2 + diurético + comorbidades"]
        ]
      }
    },
    "pneumologia::1": {
      chartTitle: "Curva Espirométrica — Asma × Normal × DPOC",
      chartCaption: "Painel fixo para comparar facilmente a resposta broncodilatadora e o corte anatômico do brônquio.",
      chartSvg: buildSpirometrySvg("Asma na Espirometria — Reversibilidade Pós-BD") + buildBronchusSvg(),
      prosCons: [
        { title: "CI + Formoterol (Esquema MART)", pro: "Trata inflamação e alivia crise no mesmo inalador; reduz exacerbações graves (GINA via 1).", con: "Exige técnica inalatória adequada e higiene oral (evitar candidíase)." },
        { title: "SABA isolado no resgate", pro: "Broncodilatação imediata e baixo custo unitário.", con: "Não trata inflamação eosinofílica; uso isolado eleva mortalidade na asma." }
      ],
      mnemonics: [
        {
          code: "12% + 200",
          title: "Critério de Reversibilidade na Asma",
          context: "Para confirmar resposta significativa ao broncodilatador na espirometria, os dois critérios precisam ocorrer juntos.",
          items: [
            { letter: "%", meaning: "Aumento do VEF1 (ou CVF) ≥ 12% em relação ao basal" },
            { letter: "mL", meaning: "Aumento absoluto ≥ 200 mL após broncodilatador" }
          ]
        }
      ],
      quickCompare: {
        title: "Asma — Avaliação de Controle (4 semanas)",
        headers: ["Critério GINA", "Controlada", "Não Controlada"],
        rows: [
          ["Sintomas diurnos >2×/sem", "Não", "Sim (3–4 critérios)"],
          ["Despertar noturno", "Não", "Presente"],
          ["Resgate >2×/sem", "Não", "Presente"],
          ["Limitação de atividade", "Não", "Presente"]
        ]
      }
    },
    "pneumologia::2": {
      chartTitle: "Curva Espirométrica — DPOC (Obstrução Fixa)",
      chartCaption: "Mesmo após broncodilatador, a relação VEF1/CVF permanece < 0,70 na DPOC.",
      chartSvg: buildSpirometrySvg("DPOC na Espirometria — VEF1/CVF < 0,70 Fixo") + buildBronchusSvg(),
      prosCons: [
        { title: "LAMA + LABA (Dupla Broncodilatação)", pro: "Base para dispneia persistente e exacerbações; melhora VEF1 e hiperinsuflação.", con: "Não substitui cessação do tabagismo; boca seca/retenção urinária (LAMA)." },
        { title: "Corticoide Inalatório (CI) na DPOC", pro: "Reduz exacerbações quando eosinófilos ≥ 300/µL (ou ≥ 100 com crises frequentes).", con: "Aumenta risco de pneumonia — evitar uso indiscriminado sem critério." }
      ],
      mnemonics: [
        {
          code: "GOLD ABE",
          title: "Classificação Prática da DPOC",
          context: "Substituiu os antigos grupos C e D combinando sintomas (mMRC/CAT) e histórico de exacerbações.",
          items: [
            { letter: "A", meaning: "0–1 exacerbação sem internação + poucos sintomas -> 1 broncodilatador" },
            { letter: "B", meaning: "0–1 exacerbação sem internação + muito sintomático -> LABA + LAMA" },
            { letter: "E", meaning: "≥ 2 moderadas ou ≥ 1 internação -> LABA + LAMA (± CI se eos ≥ 300)" }
          ]
        }
      ],
      quickCompare: {
        title: "Asma × DPOC (Diferencial Clássico)",
        headers: ["Parâmetro", "Asma", "DPOC"],
        rows: [
          ["Tabagismo", "Opcional", "Fator central"],
          ["Pós-BD", "Reversível", "VEF1/CVF < 0,70 fixo"],
          ["Célula-chave", "Eosinófilo / Th2", "Neutrófilo / CD8⁺"],
          ["Terapia base", "CI + Formoterol", "LAMA + LABA"]
        ]
      }
    },
    "pneumologia::3": {
      chartTitle: "Escore CURB-65 — Decisão de Internação na PAC",
      chartCaption: "Nem toda pneumonia precisa internar: o CURB-65 orienta o local seguro de tratamento.",
      chartSvg:
        '<svg viewBox="0 0 460 212" role="img" aria-label="Decisão de internação na pneumonia segundo escore CURB-65">' +
        '<text x="14" y="24" fill="var(--text)" font-size="13" font-weight="700">CURB-65 — Local de Tratamento na PAC</text>' +
        '<rect x="16" y="44" width="136" height="114" rx="12" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2" />' +
        '<text x="84" y="72" text-anchor="middle" fill="var(--ok)" font-size="14" font-weight="700">0–1 ponto</text>' +
        '<text x="84" y="96" text-anchor="middle" fill="var(--text)" font-size="12">Ambulatorial</text>' +
        '<text x="84" y="116" text-anchor="middle" fill="var(--muted)" font-size="12">Baixo risco</text>' +
        '<text x="84" y="138" text-anchor="middle" fill="var(--muted)" font-size="12">VO (beta-lactâmico</text>' +
        '<rect x="162" y="44" width="136" height="114" rx="12" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2" />' +
        '<text x="230" y="72" text-anchor="middle" fill="var(--warn)" font-size="14" font-weight="700">2 pontos</text>' +
        '<text x="230" y="96" text-anchor="middle" fill="var(--text)" font-size="12">Enfermaria</text>' +
        '<text x="230" y="116" text-anchor="middle" fill="var(--muted)" font-size="12">Risco moderado</text>' +
        '<text x="230" y="138" text-anchor="middle" fill="var(--muted)" font-size="12">Avaliar observação</text>' +
        '<rect x="308" y="44" width="136" height="114" rx="12" fill="var(--err-soft)" stroke="var(--err)" stroke-width="2" />' +
        '<text x="376" y="72" text-anchor="middle" fill="var(--err)" font-size="14" font-weight="700">3–5 pontos</text>' +
        '<text x="376" y="96" text-anchor="middle" fill="var(--text)" font-size="12">Hospital / UTI</text>' +
        '<text x="376" y="116" text-anchor="middle" fill="var(--muted)" font-size="12">Alto risco</text>' +
        '<text x="376" y="138" text-anchor="middle" fill="var(--muted)" font-size="12">Se 4–5: pensar UTI</text>' +
        '<text x="230" y="190" text-anchor="middle" fill="var(--muted)" font-size="12">Sempre associar julgamento clínico, SatO₂ e acesso à medicação oral.</text>' +
        "</svg>",
      prosCons: [
        { title: "Ambulatorial (Beta-lactâmico / Macrolídeo)", pro: "Evita riscos nosocomiais e custos de internação em pacientes de baixo risco.", con: "Falha se vômitos, baixa adesão social ou hipoxemia oculta." },
        { title: "Internação (Ceftriaxona + Azitromicina)", pro: "Cobre agentes típicos (pneumococo) e atípicos (Mycoplasma/Legionella).", con: "Exige monitorização de alergias, função renal e descalonamento oportuno." }
      ],
      mnemonics: [
        {
          code: "CURB-65",
          title: "5 Critérios de Gravidade da PAC",
          context: "Cada item vale 1 ponto para definir rapidamente se o paciente trata em casa ou interna.",
          items: [
            { letter: "C", meaning: "Confusão mental aguda" },
            { letter: "U", meaning: "Ureia > 43–50 mg/dL (BUN > 19)" },
            { letter: "R", meaning: "FR ≥ 30 irpm" },
            { letter: "B", meaning: "PAS < 90 ou PAD ≤ 60 mmHg" },
            { letter: "65", meaning: "Idade ≥ 65 anos" }
          ]
        }
      ],
      quickCompare: {
        title: "Pneumonia Típica × Atípica",
        headers: ["Aspecto", "Típica (Pneumococo)", "Atípica (Mycoplasma)"],
        rows: [
          ["Início", "Súbito, febre alta", "Subagudo / insidioso"],
          ["Tosse", "Produtiva purulenta", "Seca, sintomas sistêmicos"],
          ["RX tórax", "Consolidação lobar", "Infiltrado intersticial"]
        ]
      }
    },
    "pneumologia::4": {
      chartTitle: "Linha do Tempo do Tratamento da Tuberculose (2 + 4 meses)",
      chartCaption: "Esquema básico RIPE no adulto: 2 meses de fase intensiva + 4 meses de manutenção.",
      chartSvg:
        '<svg viewBox="0 0 460 198" role="img" aria-label="Linha do tempo do esquema básico RIPE para tuberculose">' +
        '<text x="14" y="24" fill="var(--text)" font-size="13" font-weight="700">Esquema Básico TB Pulmonar (6 Meses)</text>' +
        '<rect x="18" y="54" width="142" height="64" rx="12" fill="var(--err-soft)" stroke="var(--err)" stroke-width="2" />' +
        '<text x="89" y="81" text-anchor="middle" fill="var(--err)" font-size="13" font-weight="700">Fase Intensiva (2 m)</text>' +
        '<text x="89" y="102" text-anchor="middle" fill="var(--text)" font-size="12">R + I + P + E (diário)</text>' +
        '<rect x="172" y="54" width="270" height="64" rx="12" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2" />' +
        '<text x="307" y="81" text-anchor="middle" fill="var(--primary)" font-size="13" font-weight="700">Fase de Manutenção (4 m)</text>' +
        '<text x="307" y="102" text-anchor="middle" fill="var(--text)" font-size="12">R + I (diário)</text>' +
        '<rect x="18" y="136" width="424" height="44" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.2" />' +
        '<text x="230" y="155" text-anchor="middle" fill="var(--warn)" font-size="12" font-weight="700">TB Meníngea / Osteoarticular = 12 meses (2 RIPE + 10 RI)</text>' +
        '<text x="230" y="172" text-anchor="middle" fill="var(--text)" font-size="12">Isolamento respiratório: máscara N95 (prof.) + cirúrgica (pcte).</text>' +
        "</svg>",
      prosCons: [
        { title: "TRM-TB (GeneXpert)", pro: "Resultado rápido (~2h), maior sensibilidade que BAAR e já detecta resistência à rifampicina.", con: "Não serve para controle de cura (detecta DNA de bacilo morto) — usar baciloscopia." },
        { title: "Esquema RIPE no SUS", pro: "Comprimidos combinados gratuitos (dose fixa) com alta taxa de cura quando aderente.", con: "Hepatotoxicidade (R/I/P), neuropatia periférica (I — repor B6) e neurite óptica (E)." }
      ],
      mnemonics: [
        {
          code: "RIPE",
          title: "Esquema Básico & Efeitos Adversos Clássicos",
          context: "Associe cada fármaco ao efeito adverso mais cobrado em provas de residência.",
          items: [
            { letter: "R", meaning: "Rifampicina — urina alaranjada, indutor hepático (interações!)" },
            { letter: "I", meaning: "Isoniazida — neuropatia periférica (prevenir com piridoxina B6)" },
            { letter: "P", meaning: "Pirazinamida — hiperuricemia / gota e maior hepatotoxicidade" },
            { letter: "E", meaning: "Etambutol — neurite óptica retrobulbar (discromatopsia)" }
          ]
        }
      ],
      quickCompare: {
        title: "Diagnóstico & Controle de Tratamento",
        headers: ["Exame", "Indicação", "Observação"],
        rows: [
          ["TRM-TB", "Diagnóstico inicial", "Detecta resistência a R"],
          ["Baciloscopia (BAAR)", "Seguimento mensal", "Controle de cura"],
          ["Cultura", "Falência / resistência", "Padrão-ouro"]
        ]
      }
    },
    "endocrinologia::1": {
      chartTitle: "Algoritmo Cardiorrenal do DM2 (SBD 2026)",
      chartCaption: "A escolha terapêutica prioriza proteção cardíaca e renal além do controle da HbA1c.",
      chartSvg:
        '<svg viewBox="0 0 460 206" role="img" aria-label="Algoritmo terapêutico resumido do diabetes tipo 2">' +
        '<text x="14" y="24" fill="var(--text)" font-size="13" font-weight="700">Pilares DM2 — Diretriz Cardiorrenal</text>' +
        '<rect x="16" y="48" width="128" height="58" rx="12" fill="var(--primary)" />' +
        '<text x="80" y="74" text-anchor="middle" fill="var(--primary-fg)" font-size="12" font-weight="700">DM2 + MEV</text>' +
        '<text x="80" y="92" text-anchor="middle" fill="var(--primary-fg)" font-size="12">Meta HbA1c &lt;7%</text>' +
        '<line x1="144" y1="77" x2="176" y2="77" stroke="var(--primary)" stroke-width="2.5" />' +
        '<rect x="176" y="48" width="112" height="58" rx="12" fill="var(--surface-2)" stroke="var(--primary)" stroke-width="2" />' +
        '<text x="232" y="74" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">Metformina</text>' +
        '<text x="232" y="92" text-anchor="middle" fill="var(--muted)" font-size="12">TFG ≥ 30</text>' +
        '<line x1="288" y1="64" x2="316" y2="48" stroke="var(--ok)" stroke-width="2" />' +
        '<line x1="288" y1="90" x2="316" y2="112" stroke="var(--warn)" stroke-width="2" />' +
        '<rect x="316" y="34" width="130" height="44" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.8" />' +
        '<text x="381" y="54" text-anchor="middle" fill="var(--ok)" font-size="12" font-weight="700">IC / DRC → iSGLT2</text>' +
        '<text x="381" y="70" text-anchor="middle" fill="var(--text)" font-size="12">Dapa / Empa</text>' +
        '<rect x="316" y="94" width="130" height="44" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.8" />' +
        '<text x="381" y="114" text-anchor="middle" fill="var(--warn)" font-size="12" font-weight="700">DAC/Obes. → aGLP-1</text>' +
        '<text x="381" y="130" text-anchor="middle" fill="var(--text)" font-size="12">Sema / Lira</text>' +
        '<rect x="16" y="152" width="430" height="36" rx="10" fill="var(--surface-2)" stroke="var(--border-strong)" stroke-width="1.2" />' +
        '<text x="231" y="175" text-anchor="middle" fill="var(--text)" font-size="12">Diagnóstico: GJ ≥ 126 · HbA1c ≥ 6,5% · TOTG 75g ≥ 200 mg/dL</text>' +
        "</svg>",
      prosCons: [
        { title: "iSGLT2 (Empagliflozina / Dapagliflozina)", pro: "Reduz internação por IC e progressão da DRC; sem hipoglicemia; leve perda de peso.", con: "Micose genital, depleção volêmica e cetoacidose euglicêmica (suspender pré-op)." },
        { title: "aGLP-1 (Semaglutida / Liraglutida)", pro: "Alta potência na HbA1c, grande perda ponderal e benefício em DAC/AVC.", con: "Náuseas/vômitos iniciais, alto custo; atenção a carcinoma medular de tireoide." },
        { title: "Sulfonilureias (Gliclazida / Glimepirida)", pro: "Acesso amplo no SUS e redução glicêmica rápida.", con: "Risco significativo de hipoglicemia e ganho de peso (cuidado em idosos)." }
      ],
      mnemonics: [
        {
          code: "126·6,5·200",
          title: "Tríade Numérica do Diagnóstico de DM",
          context: "Memorize os 3 cortes clássicos que confirmam diabetes (em 2 amostras ou 1 se sintomas clássicos).",
          items: [
            { letter: "GJ", meaning: "≥ 126 mg/dL (pré-diabetes: 100–125)" },
            { letter: "A1c", meaning: "≥ 6,5% (pré-diabetes: 5,7–6,4%)" },
            { letter: "2h", meaning: "TOTG 75 g ≥ 200 mg/dL (ou acaso ≥ 200 + sintomas)" }
          ]
        }
      ],
      quickCompare: {
        title: "DM1 × DM2",
        headers: ["Aspecto", "DM1", "DM2"],
        rows: [
          ["Fisiopatologia", "Autoimune (absoluta)", "Resistência + falência relativa"],
          ["Peptídeo C", "Muito baixo", "Normal / elevado início"],
          ["Base", "Insulina basal-bolus", "MEV + Metformina/iSGLT2/aGLP-1"]
        ]
      }
    },
    "endocrinologia::2": {
      chartTitle: "Seqüência Segura na Cetoacidose Diabética (CAD)",
      chartCaption: "Hidratação primeiro, potássio antes da insulina se K⁺ < 3,3 mEq/L!",
      chartSvg:
        '<svg viewBox="0 0 460 202" role="img" aria-label="Fluxo de manejo da cetoacidose diabética H-I-K">' +
        '<text x="14" y="24" fill="var(--text)" font-size="13" font-weight="700">Ordem Vital na CAD — Evite Arritmia Fatal</text>' +
        '<rect x="16" y="46" width="132" height="72" rx="12" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2" />' +
        '<text x="82" y="72" text-anchor="middle" fill="var(--primary)" font-size="13" font-weight="700">1. Hidratação</text>' +
        '<text x="82" y="92" text-anchor="middle" fill="var(--text)" font-size="12">Cristaloide EV</text>' +
        '<text x="82" y="109" text-anchor="middle" fill="var(--muted)" font-size="12">1ª medida</text>' +
        '<rect x="164" y="46" width="132" height="72" rx="12" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2" />' +
        '<text x="230" y="72" text-anchor="middle" fill="var(--warn)" font-size="13" font-weight="700">2. Potássio (K⁺)</text>' +
        '<text x="230" y="92" text-anchor="middle" fill="var(--text)" font-size="12">Se &lt;3,3: repor</text>' +
        '<text x="230" y="109" text-anchor="middle" fill="var(--muted)" font-size="12">ANTES da insulina</text>' +
        '<rect x="312" y="46" width="132" height="72" rx="12" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2" />' +
        '<text x="378" y="72" text-anchor="middle" fill="var(--ok)" font-size="13" font-weight="700">3. Insulina EV</text>' +
        '<text x="378" y="92" text-anchor="middle" fill="var(--text)" font-size="12">0,1 UI/kg/h</text>' +
        '<text x="378" y="109" text-anchor="middle" fill="var(--muted)" font-size="12">Se K⁺ ≥ 3,3</text>' +
        '<rect x="16" y="138" width="428" height="44" rx="10" fill="var(--surface-2)" stroke="var(--border-strong)" stroke-width="1.2" />' +
        '<text x="230" y="157" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">Glicemia ≤ 200 mg/dL → adicionar SG 5% (não parar insulina!)</text>' +
        '<text x="230" y="174" text-anchor="middle" fill="var(--muted)" font-size="12">Resolução: pH > 7,30 · HCO₃⁻ ≥ 15–18 · AG normalizado</text>' +
        "</svg>",
      prosCons: [
        { title: "Insulina Regular EV Contínua", pro: "Titulação precisa na CAD moderada/grave com fechamento seguro do ânion gap.", con: "Risco de hipocalemia e hipoglicemia se não monitorizada de hora em hora." },
        { title: "Bicarbonato na CAD", pro: "Considerado apenas se acidemia grave (pH < 6,9).", con: "Uso rotineiro causa hipocalemia, alcalose de rebote e piora de acidose no SNC." }
      ],
      mnemonics: [
        {
          code: "H · K · I",
          title: "Tríade de Segurança na Cetoacidose",
          context: "A ordem correta salva vidas: nunca comece insulina antes de checar o potássio!",
          items: [
            { letter: "H", meaning: "Hidratação vigorosa (corrige déficit volêmico primeiro)" },
            { letter: "K", meaning: "Potássio: <3,3 repor antes | 3,3–5,2 repor junto | >5,2 observar" },
            { letter: "I", meaning: "Insulina EV contínua; manter até fechar cetose/ânion gap" }
          ]
        }
      ],
      quickCompare: {
        title: "CAD × EHH",
        headers: ["Parâmetro", "CAD", "EHH"],
        rows: [
          ["Glicemia típica", "> 250 mg/dL", "> 600 mg/dL"],
          ["pH / HCO₃⁻", "< 7,30 / < 18", "≥ 7,30 / > 18"],
          ["Osmolaridade", "Variável", "> 320 mOsm/kg"],
          ["Cetonúria", "Moderada/alta", "Ausente/leve"]
        ]
      }
    },
    "endocrinologia::3": {
      chartTitle: "Interpretação Rápida do Eixo TSH × T4 Livre",
      chartCaption: "Cruze TSH e T4L antes de pedir autoanticorpos ou imagem da tireoide.",
      chartSvg:
        '<svg viewBox="0 0 460 208" role="img" aria-label="Matriz diagnóstica do eixo TSH e T4 livre">' +
        '<text x="230" y="22" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Eixo Tireoidiano — TSH × T4 Livre</text>' +
        '<rect x="16" y="42" width="208" height="68" rx="12" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2" />' +
        '<text x="120" y="68" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">TSH ↑ · T4L ↓</text>' +
        '<text x="120" y="90" text-anchor="middle" fill="var(--text)" font-size="12">Hipotireoidismo Primário (Hashimoto)</text>' +
        '<rect x="236" y="42" width="208" height="68" rx="12" fill="var(--err-soft)" stroke="var(--err)" stroke-width="2" />' +
        '<text x="340" y="68" text-anchor="middle" fill="var(--err)" font-size="12" font-weight="700">TSH ↓ · T4L ↑</text>' +
        '<text x="340" y="90" text-anchor="middle" fill="var(--text)" font-size="12">Hipertireoidismo Primário (Graves)</text>' +
        '<rect x="16" y="122" width="208" height="68" rx="12" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2" />' +
        '<text x="120" y="148" text-anchor="middle" fill="var(--warn)" font-size="12" font-weight="700">TSH ↑ · T4L Normal</text>' +
        '<text x="120" y="170" text-anchor="middle" fill="var(--text)" font-size="12">Hipotireoidismo Subclínico</text>' +
        '<rect x="236" y="122" width="208" height="68" rx="12" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2" />' +
        '<text x="340" y="148" text-anchor="middle" fill="var(--ok)" font-size="12" font-weight="700">Nódulo + TSH ↓</text>' +
        '<text x="340" y="170" text-anchor="middle" fill="var(--text)" font-size="12">Pedir cintilografia (nódulo quente?)</text>' +
        "</svg>",
      prosCons: [
        { title: "Metimazol (MMI)", pro: "1ª escolha na maioria dos casos de Graves: dose única diária e menor hepatotoxicidade.", con: "Evitar no 1º trimestre de gestação (risco de aplasia cutis)." },
        { title: "Propiltiouracil (PTU)", pro: "Preferido no 1º trimestre da gestação e na tempestade tireoidiana (bloqueia T4→T3).", con: "Risco de hepatotoxicidade grave; requer múltiplas tomadas diárias." }
      ],
      mnemonics: [
        {
          code: "TSH↓ = CINTILO",
          title: "Fluxo do Nódulo Tireoidiano",
          context: "Antes de puncionar qualquer nódulo com PAAF, cheque o TSH para não biopsiar adenoma tóxico.",
          items: [
            { letter: "↓", meaning: "TSH suprimido -> Cintilografia (quente raramente é maligno)" },
            { letter: "N/↑", meaning: "TSH normal/alto -> USG TI-RADS define necessidade de PAAF" },
            { letter: "1T", meaning: "Gestante 1º trimestre com Graves -> PTU (depois trocar para MMI)" }
          ]
        }
      ],
      quickCompare: {
        title: "Hipotireoidismo × Hipertireoidismo",
        headers: ["Clínica", "Hipotireoidismo", "Hipertireoidismo"],
        rows: [
          ["Metabolismo", "Lentificado / frio", "Acelerado / calor"],
          ["Peso / Hábito", "Ganho / constipação", "Perda / diarreia"],
          ["1ª linha", "Levotiroxina em jejum", "MMI (ou PTU no 1T)"]
        ]
      }
    },
    "endocrinologia::4": {
      chartTitle: "Faixas de IMC & 5 Critérios da Síndrome Metabólica",
      chartCaption: "Diagnóstico de SM exige 3 de 5 critérios; foco clínico vai além do peso isolado.",
      chartSvg:
        '<svg viewBox="0 0 460 198" role="img" aria-label="Classificação do IMC em adultos">' +
        '<text x="14" y="24" fill="var(--text)" font-size="13" font-weight="700">Classificação do IMC (kg/m²) — Adultos</text>' +
        '<text x="128" y="60" text-anchor="end" fill="var(--text-soft)" font-size="12">Eutrofia</text>' +
        '<rect x="138" y="45" width="136" height="22" rx="6" fill="var(--ok)" />' +
        '<text x="282" y="61" fill="var(--text)" font-size="12" font-weight="700">18,5 – 24,9</text>' +
        '<text x="128" y="92" text-anchor="end" fill="var(--text-soft)" font-size="12">Sobrepeso</text>' +
        '<rect x="138" y="77" width="168" height="22" rx="6" fill="var(--warn)" />' +
        '<text x="314" y="93" fill="var(--text)" font-size="12" font-weight="700">25,0 – 29,9</text>' +
        '<text x="128" y="124" text-anchor="end" fill="var(--text-soft)" font-size="12">Obesidade I</text>' +
        '<rect x="138" y="109" width="198" height="22" rx="6" fill="var(--err)" />' +
        '<text x="344" y="125" fill="var(--text)" font-size="12" font-weight="700">30,0 – 34,9</text>' +
        '<text x="128" y="156" text-anchor="end" fill="var(--text-soft)" font-size="12">Obesidade II/III</text>' +
        '<rect x="138" y="141" width="234" height="22" rx="6" fill="var(--err)" />' +
        '<text x="380" y="157" fill="var(--text)" font-size="12" font-weight="700">≥ 35 / ≥ 40</text>' +
        '<text x="230" y="186" text-anchor="middle" fill="var(--muted)" font-size="12">Bariátrica: IMC ≥ 40 ou ≥ 35 com comorbidades (critérios clínicos)</text>' +
        "</svg>",
      prosCons: [
        { title: "aGLP-1 / Duplo Agonista (GIP/GLP-1)", pro: "Perda ponderal expressiva e benefício metabólico/cardiovascular comprovado.", con: "Custo alto, sintomas GI e reganho se interrompido sem suporte comportamental." },
        { title: "Cirurgia Bariátrica", pro: "Maior perda sustentada e chance de remissão do DM2 em obesidade grave.", con: "Risco cirúrgico e necessidade de reposição vitamínica/acompanhamento vitalício." }
      ],
      mnemonics: [
        {
          code: "3 de 5",
          title: "Critérios da Síndrome Metabólica",
          context: "Pelo menos 3 critérios presentes fecham diagnóstico (alta associação com MASLD e DAC).",
          items: [
            { letter: "1", meaning: "Circunferência abdominal aumentada" },
            { letter: "2", meaning: "Triglicerídeos ≥ 150 mg/dL (ou tratamento)" },
            { letter: "3", meaning: "HDL < 40 (H) ou < 50 mg/dL (M)" },
            { letter: "4", meaning: "PA ≥ 130 × 85 mmHg (ou tratamento)" },
            { letter: "5", meaning: "Glicemia jejum ≥ 100 mg/dL (ou DM2)" }
          ]
        }
      ],
      quickCompare: {
        title: "Eixos da Abordagem da Obesidade",
        headers: ["Modalidade", "Indicação-Chave", "Foco"],
        rows: [
          ["MEV intensiva", "Todos os estágios", "Déficit calórico + força"],
          ["Farmacoterapia", "IMC ≥ 30 ou ≥ 27 + comorb.", "Sustentar perda"],
          ["Bariátrica", "IMC ≥ 40 ou ≥ 35 + comorb.", "Refratariedade"]
        ]
      }
    },
    "nefrologia::1": {
      chartTitle: "Roteiro Rápido de Gasometria Arterial",
      chartCaption: "Siga sempre os 4 passos na ordem para nunca inverter distúrbio primário e compensação.",
      chartSvg:
        '<svg viewBox="0 0 460 202" role="img" aria-label="Roteiro de 4 passos para interpretar gasometria arterial">' +
        '<text x="14" y="24" fill="var(--text)" font-size="13" font-weight="700">Gasometria em 4 Passos Lineares</text>' +
        '<rect x="16" y="46" width="98" height="70" rx="10" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="1.8" />' +
        '<text x="65" y="72" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">1. pH</text>' +
        '<text x="65" y="92" text-anchor="middle" fill="var(--text)" font-size="12">7,35–7,45</text>' +
        '<text x="65" y="108" text-anchor="middle" fill="var(--muted)" font-size="12">Acid / Alcal</text>' +
        '<rect x="126" y="46" width="98" height="70" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.8" />' +
        '<text x="175" y="72" text-anchor="middle" fill="var(--warn)" font-size="12" font-weight="700">2. Causa</text>' +
        '<text x="175" y="92" text-anchor="middle" fill="var(--text)" font-size="12">HCO₃⁻ / CO₂</text>' +
        '<text x="175" y="108" text-anchor="middle" fill="var(--muted)" font-size="12">Metab / Resp</text>' +
        '<rect x="236" y="46" width="98" height="70" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.8" />' +
        '<text x="285" y="72" text-anchor="middle" fill="var(--ok)" font-size="12" font-weight="700">3. Comp.</text>' +
        '<text x="285" y="92" text-anchor="middle" fill="var(--text)" font-size="12">Winter</text>' +
        '<text x="285" y="108" text-anchor="middle" fill="var(--muted)" font-size="12">1,5×HCO₃+8</text>' +
        '<rect x="346" y="46" width="98" height="70" rx="10" fill="var(--err-soft)" stroke="var(--err)" stroke-width="1.8" />' +
        '<text x="395" y="72" text-anchor="middle" fill="var(--err)" font-size="12" font-weight="700">4. AG</text>' +
        '<text x="395" y="92" text-anchor="middle" fill="var(--text)" font-size="12">Na-(Cl+HCO₃)</text>' +
        '<text x="395" y="108" text-anchor="middle" fill="var(--muted)" font-size="12">Normal 8–12</text>' +
        '<rect x="16" y="136" width="428" height="44" rx="10" fill="var(--surface-2)" stroke="var(--border-strong)" stroke-width="1.2" />' +
        '<text x="230" y="155" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">Hipercalemia grave + ECG alterado: 1ª medida = Gluconato de Cálcio EV</text>' +
        '<text x="230" y="172" text-anchor="middle" fill="var(--muted)" font-size="12">Hiponatremia crônica: corrigir ≤ 8 mEq/L em 24h (evitar mielinólise)</text>' +
        "</svg>",
      prosCons: [
        { title: "Gluconato de Cálcio na Hipercalemia", pro: "Estabiliza a membrana miocárdica em 1–3 minutos quando há alteração no ECG.", con: "Não reduz o K⁺ sérico — é ponte imediata antes de glicoinsulina/diálise." },
        { title: "Correção Rápida de Na⁺ Crônico", pro: "Apenas se sintoma grave agudo (convulsão/coma): 4–6 mEq/L inicial com NaCl 3%.", con: "Ultrapassar 8 mEq/L/24h em hiponatremia crônica causa síndrome de desmielinização osmótica." }
      ],
      mnemonics: [
        {
          code: "GOLD MARK",
          title: "Acidose Metabólica com Ânion Gap Elevado",
          context: "Quando AG > 12 (corrigido pela albumina), busque rapidamente as causas clássicas.",
          items: [
            { letter: "G", meaning: "Glicóis (etilenoglicol, propilenoglicol)" },
            { letter: "O", meaning: "Oxoprolina" },
            { letter: "L", meaning: "L-lactato (sepse / hipoperfusão)" },
            { letter: "D", meaning: "D-lactato" },
            { letter: "M", meaning: "Metanol" },
            { letter: "A", meaning: "Aspirina (salicilatos)" },
            { letter: "R", meaning: "Renal (uremia)" },
            { letter: "K", meaning: "Ketoacidose (CAD, alcoólica, jejum)" }
          ]
        }
      ],
      quickCompare: {
        title: "Eletrolíticos — Sinais Clássicos de ECG",
        headers: ["Distúrbio", "ECG Típico", "Prioridade"],
        rows: [
          ["Hipercalemia", "Onda T apiculada, QRS largo", "Gluconato de Ca²⁺"],
          ["Hipocalemia", "T achatada + onda U", "Repor K⁺ + checar Mg²⁺"]
        ]
      }
    },
    "nefrologia::2": {
      chartTitle: "Estadiamento KDIGO da Lesão Renal Aguda (LRA)",
      chartCaption: "Qualquer um dos dois critérios (Creatinina OU Débito Urinário) classifica no estágio mais grave.",
      chartSvg:
        '<svg viewBox="0 0 460 186" role="img" aria-label="Estágios KDIGO 1, 2 e 3 da Lesão Renal Aguda">' +
        '<text x="14" y="24" fill="var(--text)" font-size="13" font-weight="700">KDIGO — Classificação da LRA (Estágios 1–3)</text>' +
        '<rect x="14" y="42" width="138" height="106" rx="12" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2" />' +
        '<text x="83" y="68" text-anchor="middle" fill="var(--ok)" font-size="13" font-weight="700">Estágio 1</text>' +
        '<text x="83" y="92" text-anchor="middle" fill="var(--text)" font-size="12">Cr 1,5–1,9×</text>' +
        '<text x="83" y="110" text-anchor="middle" fill="var(--text)" font-size="12">ou ↑≥0,3 / 48h</text>' +
        '<text x="83" y="132" text-anchor="middle" fill="var(--muted)" font-size="12">DU &lt;0,5 (6–12h)</text>' +
        '<rect x="161" y="42" width="138" height="106" rx="12" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2" />' +
        '<text x="230" y="68" text-anchor="middle" fill="var(--warn)" font-size="13" font-weight="700">Estágio 2</text>' +
        '<text x="230" y="96" text-anchor="middle" fill="var(--text)" font-size="12">Cr 2,0–2,9×</text>' +
        '<text x="230" y="132" text-anchor="middle" fill="var(--muted)" font-size="12">DU &lt;0,5 (≥12h)</text>' +
        '<rect x="308" y="42" width="138" height="106" rx="12" fill="var(--err-soft)" stroke="var(--err)" stroke-width="2" />' +
        '<text x="377" y="68" text-anchor="middle" fill="var(--err)" font-size="13" font-weight="700">Estágio 3</text>' +
        '<text x="377" y="92" text-anchor="middle" fill="var(--text)" font-size="12">Cr ≥3× ou ≥4,0</text>' +
        '<text x="377" y="110" text-anchor="middle" fill="var(--text)" font-size="12">ou início de TRS</text>' +
        '<text x="377" y="132" text-anchor="middle" fill="var(--muted)" font-size="12">Anúria ≥ 12h</text>' +
        '<text x="230" y="172" text-anchor="middle" fill="var(--muted)" font-size="12">Sempre descartar pós-renal (USG) e suspender nefrotóxicos.</text>' +
        "</svg>",
      prosCons: [
        { title: "Cristaloide Balanceado vs. SF 0,9%", pro: "Balanceado reduz risco de acidose hiperclorêmica em grandes reposições.", con: "SF 0,9% em excesso pode causar vasoconstrição aferente pelo excesso de cloro." },
        { title: "Diurético de Alça na LRA", pro: "Excelente para tratar hipervolemia / congestão pulmonar.", con: "Não previne LRA nem reduz mortalidade em pacientes euvolêmicos." }
      ],
      mnemonics: [
        {
          code: "AEIOU",
          title: "Indicações de Hemodiálise de Urgência",
          context: "Na LRA grave refratária ao manejo clínico, revise estas 5 letras à beira do leito.",
          items: [
            { letter: "A", meaning: "Acidose metabólica refratária (pH < 7,15–7,20)" },
            { letter: "E", meaning: "Eletrólitos: hipercalemia grave refratária" },
            { letter: "I", meaning: "Intoxicações dialisáveis (lítio, metanol, etilenoglicol)" },
            { letter: "O", meaning: "Overload (hipervolemia / EAP refratário)" },
            { letter: "U", meaning: "Uremia sintomática (pericardite, encefalopatia)" }
          ]
        }
      ],
      quickCompare: {
        title: "Pré-Renal × NTA",
        headers: ["Índice", "Pré-Renal", "NTA"],
        rows: [
          ["FENa", "< 1%", "> 2%"],
          ["OsmU", "> 500 mOsm/kg", "< 350 mOsm/kg"],
          ["Sedimento", "Hialinos", "Granulosos marrons"]
        ]
      }
    },
    "nefrologia::3": {
      chartTitle: "Matriz de Risco KDIGO — DRC (CGA: TFGe × Albuminúria)",
      chartCaption: "A DRC exige ≥ 3 meses de alteração; combine estágio G (TFGe) e A (RAC) para prever progressão.",
      chartSvg:
        '<svg viewBox="0 0 460 198" role="img" aria-label="Mapa de risco KDIGO combinando TFGe e albuminúria na DRC">' +
        '<text x="14" y="22" fill="var(--text)" font-size="13" font-weight="700">KDIGO 2024 — Risco de Progressão da DRC</text>' +
        '<text x="190" y="42" text-anchor="middle" fill="var(--muted)" font-size="12">A1 (&lt;30)</text>' +
        '<text x="292" y="42" text-anchor="middle" fill="var(--muted)" font-size="12">A2 (30–300)</text>' +
        '<text x="394" y="42" text-anchor="middle" fill="var(--muted)" font-size="12">A3 (&gt;300)</text>' +
        '<text x="128" y="68" text-anchor="end" fill="var(--text)" font-size="12" font-weight="700">G1–G2 (≥60)</text>' +
        '<rect x="140" y="50" width="98" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" /><rect x="242" y="50" width="98" height="28" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" /><rect x="344" y="50" width="98" height="28" rx="6" fill="var(--err-soft)" stroke="var(--err)" />' +
        '<text x="128" y="102" text-anchor="end" fill="var(--text)" font-size="12" font-weight="700">G3a (45–59)</text>' +
        '<rect x="140" y="84" width="98" height="28" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" /><rect x="242" y="84" width="98" height="28" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" /><rect x="344" y="84" width="98" height="28" rx="6" fill="var(--err-soft)" stroke="var(--err)" />' +
        '<text x="128" y="136" text-anchor="end" fill="var(--text)" font-size="12" font-weight="700">G3b (30–44)</text>' +
        '<rect x="140" y="118" width="98" height="28" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" /><rect x="242" y="118" width="98" height="28" rx="6" fill="var(--err-soft)" stroke="var(--err)" /><rect x="344" y="118" width="98" height="28" rx="6" fill="var(--err-soft)" stroke="var(--err)" />' +
        '<text x="128" y="170" text-anchor="end" fill="var(--text)" font-size="12" font-weight="700">G4–G5 (&lt;30)</text>' +
        '<rect x="140" y="152" width="98" height="28" rx="6" fill="var(--err-soft)" stroke="var(--err)" /><rect x="242" y="152" width="98" height="28" rx="6" fill="var(--err-soft)" stroke="var(--err)" /><rect x="344" y="152" width="98" height="28" rx="6" fill="var(--err)" />' +
        '<text x="189" y="69" text-anchor="middle" fill="var(--ok)" font-size="12">Baixo</text>' +
        '<text x="291" y="69" text-anchor="middle" fill="var(--warn)" font-size="12">Mod.</text>' +
        '<text x="393" y="69" text-anchor="middle" fill="var(--err)" font-size="12">Alto</text>' +
        '<text x="393" y="171" text-anchor="middle" fill="var(--surface)" font-size="12" font-weight="700">Muito Alto</text>' +
        "</svg>",
      prosCons: [
        { title: "IECA/BRA + iSGLT2 na DRC", pro: "Reduzem pressão intraglomerular, proteinúria e perda anual de TFGe.", con: "Queda discreta inicial de TFG (até ~25–30%) é esperada; vigiar potássio." },
        { title: "Anemia da DRC (EPO)", pro: "Melhora sintomas e evita transfusões quando Hb < 10 g/dL após repor ferro.", con: "Evitar alvo Hb > 11,5–12 g/dL pelo maior risco tromboembólico." }
      ],
      mnemonics: [
        {
          code: "C · G · A",
          title: "Estrutura Obrigatória do Diagnóstico de DRC",
          context: "Segundo o KDIGO 2024, descreva sempre os 3 componentes para estadiar com precisão.",
          items: [
            { letter: "C", meaning: "Causa (ex.: DM2, HAS, glomerulopatia)" },
            { letter: "G", meaning: "Categoria da TFGe (G1 até G5)" },
            { letter: "A", meaning: "Albuminúria RAC em mg/g (A1 <30 · A2 30–300 · A3 >300)" }
          ]
        }
      ],
      quickCompare: {
        title: "Principais Complicações da DRC",
        headers: ["Complicação", "Mecanismo", "Manejo Inicial"],
        rows: [
          ["Anemia", "↓EPO + déficit de ferro", "Ferro antes de EPO"],
          ["DMO-DRC", "↓Vit D ativa, ↑Fósforo, ↑PTH", "Quelante + calcitriol"],
          ["Hipercalemia", "↓Excreção renal", "Dieta + diurético/quelante"]
        ]
      }
    },
    "nefrologia::4": {
      chartTitle: "Princípios da Hemodiálise: Difusão × Ultrafiltração",
      chartCaption: "Entenda como o dialisador limpa toxinas pequenas (difusão) e retira água (pressão).",
      chartSvg:
        '<svg viewBox="0 0 460 198" role="img" aria-label="Esquema comparando difusão e ultrafiltração na hemodiálise">' +
        '<text x="14" y="24" fill="var(--text)" font-size="13" font-weight="700">Como Funciona a Hemodiálise</text>' +
        '<rect x="16" y="48" width="206" height="92" rx="12" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2" />' +
        '<text x="119" y="76" text-anchor="middle" fill="var(--primary)" font-size="13" font-weight="700">Difusão</text>' +
        '<text x="119" y="98" text-anchor="middle" fill="var(--text)" font-size="12">Gradiente de concentração</text>' +
        '<text x="119" y="118" text-anchor="middle" fill="var(--muted)" font-size="12">Remove ureia, Cr, K⁺, ácido</text>' +
        '<rect x="238" y="48" width="206" height="92" rx="12" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2" />' +
        '<text x="341" y="76" text-anchor="middle" fill="var(--ok)" font-size="13" font-weight="700">Ultrafiltração (UF)</text>' +
        '<text x="341" y="98" text-anchor="middle" fill="var(--text)" font-size="12">Gradiente de pressão (PTM)</text>' +
        '<text x="341" y="118" text-anchor="middle" fill="var(--muted)" font-size="12">Remove excesso de água</text>' +
        '<rect x="16" y="154" width="428" height="32" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.2" />' +
        '<text x="230" y="175" text-anchor="middle" fill="var(--warn)" font-size="12" font-weight="700">Acesso preferencial a longo prazo: FAV (menor infecção)</text>' +
        "</svg>",
      prosCons: [
        { title: "Fístula Arteriovenosa (FAV)", pro: "Menor taxa de infecção, maior durabilidade e melhor fluxo dialítico.", con: "Exige semanas para maturar; preservar veias do braço não dominante na DRC." },
        { title: "Cateter Venoso Central (CVC)", pro: "Uso imediato em urgências dialíticas.", con: "Maior risco de infecção de corrente sanguínea, trombose e estenose venosa." }
      ],
      mnemonics: [
        {
          code: "D · U · F",
          title: "Segurança Clínica na Sessão de Hemodiálise",
          context: "Ao acompanhar pacientes no serviço de hemodiálise, revise acesso, balanço e complicações.",
          items: [
            { letter: "D", meaning: "Difusão -> depura toxinas pequenas (Kt/V alvo ≥ 1,2)" },
            { letter: "U", meaning: "Ultrafiltração -> excesso rápido causa hipotensão intradialítica" },
            { letter: "F", meaning: "FAV -> palpar frêmito e auscultar sopro; proibido aferir PA no braço!" }
          ]
        }
      ],
      quickCompare: {
        title: "Complicações Comuns na Sessão",
        headers: ["Complicação", "Sinal", "Conduta Imediata"],
        rows: [
          ["Hipotensão", "Tontura, bocejo, queda PA", "Reduzir/pausar UF, Trendelenburg"],
          ["Cãibras", "Espasmo muscular distal", "Reduzir UF / revisão peso seco"],
          ["Desequilíbrio", "Cefaleia, náusea, confusão", "Sessão inicial curta e suave"]
        ]
      }
    }
  };

  function getWeekVisual(areaId, weekNum) {
    return WEEK_VISUALS[String(areaId) + "::" + String(weekNum)] || null;
  }

  function wrapShort(txt, maxLen) {
    var clean = String(txt || "").trim();
    if (clean.length <= maxLen) return clean;
    return clean.slice(0, maxLen - 1).trim() + "…";
  }

  function buildConceptMapSvg(centerTitle, subtitle, branches) {
    var list = Array.isArray(branches) ? branches.slice(0, 5) : [];
    var slots = [
      { x: 16, y: 20, w: 190, h: 48, cx: 111, cy: 44 },
      { x: 254, y: 20, w: 190, h: 48, cx: 349, cy: 44 },
      { x: 16, y: 170, w: 190, h: 48, cx: 111, cy: 194 },
      { x: 254, y: 170, w: 190, h: 48, cx: 349, cy: 194 },
      { x: 135, y: 228, w: 190, h: 44, cx: 230, cy: 250 }
    ];
    var h = list.length >= 5 ? 286 : 234;
    var lines = "";
    var nodes = "";
    for (var i = 0; i < list.length; i++) {
      var s = slots[i];
      var col = i % 2 === 0 ? "var(--primary)" : "var(--ok)";
      lines += '<line x1="230" y1="118" x2="' + s.cx + '" y2="' + s.cy + '" stroke="' + col + '" stroke-width="2" opacity="0.72" />';
      nodes +=
        '<rect x="' + s.x + '" y="' + s.y + '" width="' + s.w + '" height="' + s.h + '" rx="10" fill="var(--surface-2)" stroke="' + col + '" stroke-width="1.6" />' +
        '<text x="' + s.cx + '" y="' + (s.cy + 4) + '" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="600">' + esc(wrapShort(list[i], 24)) + "</text>";
    }
    return (
      '<svg viewBox="0 0 460 ' + h + '" role="img" aria-label="Mapa mental dos tópicos estudados">' +
      lines +
      '<rect x="115" y="88" width="230" height="60" rx="14" fill="var(--primary)" />' +
      '<text x="230" y="114" text-anchor="middle" fill="var(--primary-fg)" font-size="13" font-weight="700">' + esc(wrapShort(centerTitle, 26)) + "</text>" +
      '<text x="230" y="133" text-anchor="middle" fill="var(--primary-fg)" font-size="12">' + esc(wrapShort(subtitle || "Mapa Conceitual", 28)) + "</text>" +
      nodes +
      "</svg>"
    );
  }

  global.StudyVisualEnrichment = {
    ACRONYM_DICT: ACRONYM_DICT,
    WEEK_VISUALS: WEEK_VISUALS,
    extractAcronyms: extractAcronyms,
    getWeekVisual: getWeekVisual,
    buildConceptMapSvg: buildConceptMapSvg
  };
})(window);
