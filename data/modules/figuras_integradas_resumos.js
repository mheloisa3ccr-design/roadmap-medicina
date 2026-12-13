/**
 * figuras_integradas_resumos.js — Módulo OCP de Figuras Integradas nos Resumos
 * Mapeia os esquemas vetoriais didáticos originais sintetizados dos 19 livros-texto
 * e diretrizes de referência (Braunwald, SOCESP, ECG Fácil, SBC, West, Murray & Nadel,
 * SBPT, Lúcio Vilar, Williams, SBEM, SBD, Riella, Brenner & Rector, Guyton & Hall,
 * SBN, KDIGO, Harrison, Cecil e Porto & Porto) diretamente nos resumos e no Atlas.
 *
 * Compatível estritamente com ES2017 (Safari iOS 12+ / macOS WebKit).
 */
(function (global) {
  "use strict";

  var R = global.StudyRoadmap;
  if (!R || typeof R.registerTopicGuides !== "function") return;

  function addWeekImagesUnique(areaId, weekNumber, imgs) {
    if (typeof R.registerWeek !== "function" || typeof R.getWeek !== "function") return;
    var wk = R.getWeek(areaId, weekNumber);
    var existing = wk && Array.isArray(wk.images) ? wk.images : [];
    var seen = {};
    var i;
    for (i = 0; i < existing.length; i++) {
      if (existing[i] && existing[i].src) seen[existing[i].src] = true;
    }
    var toAdd = [];
    for (i = 0; i < imgs.length; i++) {
      if (imgs[i] && imgs[i].src && !seen[imgs[i].src]) {
        seen[imgs[i].src] = true;
        toAdd.push(imgs[i]);
      }
    }
    if (toAdd.length > 0) {
      R.registerWeek({
        areaId: areaId,
        weekNumber: weekNumber,
        images: toAdd
      });
    }
  }

  // Registra todos os 16 esquemas dos livros-texto e diretrizes na aba Atlas (sem duplicação)
  addWeekImagesUnique("cardiologia", 1, [
    {
      src: "assets/images/textbook_diagrams/cardio_s1_has_sraa_pa.svg",
      title: "HAS: Regulação da PA (DC × RVP), Cascata SRAA e Técnica de Aferição",
      caption: "Integração entre fisiologia hemodinâmica, técnica correta de aferição do manguito (Manobra de Osler) e metas da DBHA SBC 2025.",
      license: "Esquema didático baseado em Braunwald 13ª ed. (2025/2026), Guyton & Hall 15ª ed. (2025), Porto & Porto 9ª ed. (2025) e Diretrizes SBC (2025)"
    }
  ]);
  addWeekImagesUnique("cardiologia", 2, [
    {
      src: "assets/images/textbook_diagrams/cardio_s2_crise_hipertensiva.svg",
      title: "Crises Hipertensivas: Emergência vs Urgência vs Pseudocrise & Terapia EV",
      caption: "Algoritmo de diferenciação por lesão aguda de órgão-alvo e metas pressóricas na dissecção aórtica, EAP, encefalopatia e AVC.",
      license: "Esquema didático baseado em Braunwald 13ª ed. (2025/2026), Tratado de Cardiologia SOCESP 4ª ed. (2019), Cecil 27ª ed. (2023) e Diretrizes SBC (2025)"
    }
  ]);
  addWeekImagesUnique("cardiologia", 3, [
    {
      src: "assets/images/textbook_diagrams/cardio_s3_ecg_paredes_sca.svg",
      title: "DAC & ECG: Topografia das Paredes Miocárdicas e Fluxo na SCA",
      caption: "Correlação entre derivações eletrocardiográficas, artéria culpada e decisões de reperfusão (IAMCSST vs SCASSST).",
      license: "Esquema didático baseado em ECG Fácil — John Hampton 10ª ed. (2025), Braunwald 13ª ed. (2025/2026), Harrison 22ª ed. (2025) e Diretrizes SBC (2025)"
    }
  ]);
  addWeekImagesUnique("cardiologia", 4, [
    {
      src: "assets/images/textbook_diagrams/cardio_s4_ic_hemodinamica_4pilares.svg",
      title: "Insuficiência Cardíaca: Perfis de Stevenson e os 4 Pilares da ICFEr",
      caption: "Mapeamento hemodinâmico à beira-leito (perfis A, B, C e L) e sequenciamento da terapia modificadora de mortalidade.",
      license: "Esquema didático baseado em Braunwald 13ª ed. (2025/2026), Tratado de Cardiologia SOCESP 4ª ed. (2019) e Diretrizes SBC de IC (2026)"
    }
  ]);

  addWeekImagesUnique("pneumologia", 1, [
    {
      src: "assets/images/textbook_diagrams/pneumo_s1_asma_fenotipos_gina.svg",
      title: "Asma: Fenótipos Inflamatórios (T2-High / T2-Low), MART e Crise Aguda",
      caption: "Integração fisiopatológica entre inflamação de vias aéreas, terapia preferencial CI + formoterol e tratamento da exacerbação.",
      license: "Esquema didático baseado em West 10ª ed. (2023), Murray & Nadel 7ª ed. (2021) e Diretrizes SBPT (2020–2025)"
    }
  ]);
  addWeekImagesUnique("pneumologia", 2, [
    {
      src: "assets/images/textbook_diagrams/pneumo_s2_espirometria_dpoc.svg",
      title: "DPOC & Espirometria: Alça Fluxo-Volume, GOLD ABE e Técnica Inalatória",
      caption: "Leitura prática da curva espirométrica, diferenciação de obstrução fixa vs reversível e manejo correto de pMDI/DPI.",
      license: "Esquema didático baseado em West 10ª ed. (2023), Murray & Nadel 7ª ed. (2021), Porto & Porto 9ª ed. (2025) e Diretrizes SBPT (2024–2025)"
    }
  ]);
  addWeekImagesUnique("pneumologia", 3, [
    {
      src: "assets/images/textbook_diagrams/pneumo_s3_pac_curb65_atb.svg",
      title: "Pneumonias (PAC): Quadros Típico vs Atípico vs Viral, CURB-65 e ATB",
      caption: "Critérios de gravidade para decisão entre ambulatório, enfermaria e UTI com escolha empírica dos antimicrobianos.",
      license: "Esquema didático baseado em Murray & Nadel 7ª ed. (2021), Harrison 22ª ed. (2025), Cecil 27ª ed. (2023) e Diretrizes SBPT (2025)"
    }
  ]);
  addWeekImagesUnique("pneumologia", 4, [
    {
      src: "assets/images/textbook_diagrams/pneumo_s4_tb_patogenese_ripez.svg",
      title: "Tuberculose: Transmissão, Investigação Diagnóstica, RIPE e Contatos",
      caption: "Fluxo diagnóstico com TRM-TB/baciloscopia/cultura, esquema básico 2RHZE/4RH, toxicidades e rastreamento de ILTB.",
      license: "Esquema didático baseado em Harrison 22ª ed. (2025), Murray & Nadel 7ª ed. (2021) e Diretrizes SBPT / Manual MS (2025)"
    }
  ]);

  addWeekImagesUnique("endocrinologia", 1, [
    {
      src: "assets/images/open_diagrams/dm2_fisiopatologia_sbd.svg",
      title: "Fisiopatologia do DM2, Alvos Terapêuticos e Critérios SBD 2026",
      caption: "Esquema didático relacionando resistência insulínica, órgãos-alvo das medicações modernas e novos pontos de corte do TTGO-1h.",
      license: "Esquema didático baseado em Lúcio Vilar 8ª ed. (2025), Williams 15ª ed. (2025), Diretrizes SBD (2026) e Diretrizes SBEM"
    }
  ]);
  addWeekImagesUnique("endocrinologia", 2, [
    {
      src: "assets/images/open_diagrams/dm1_insulinas_cad.svg",
      title: "Perfis de Ação das Insulinas e Regra do Potássio na CAD",
      caption: "Comparativo farmacocinético do esquema basal-bolus e fluxograma de segurança do potássio sérico na Cetoacidose Diabética.",
      license: "Esquema didático baseado em Lúcio Vilar 8ª ed. (2025), Williams 15ª ed. (2025), Diretrizes SBD (2026) e Porto & Porto 9ª ed. (2025)"
    }
  ]);
  addWeekImagesUnique("endocrinologia", 3, [
    {
      src: "assets/images/textbook_diagrams/endo_s3_eixo_tireoide_nodulos.svg",
      title: "Tireoide: Eixo HHT, Perfis Laboratoriais, Semiologia e Nódulos",
      caption: "Interpretação integrada de TSH/T4L, palpação tireoidiana e algoritmo de investigação nodular (cintilografia vs PAAF Bethesda).",
      license: "Esquema didático baseado em Lúcio Vilar 8ª ed. (2025), Williams 15ª ed. (2025), Porto & Porto 9ª ed. (2025), Cecil 27ª ed. (2023) e Diretrizes SBEM"
    }
  ]);
  addWeekImagesUnique("endocrinologia", 4, [
    {
      src: "assets/images/textbook_diagrams/endo_s4_obesidade_sm_terapia.svg",
      title: "Obesidade e Síndrome Metabólica: Eixo Neuro-Hormonal e Tratamento",
      caption: "Regulação hipotalâmica do apetite, critérios harmonizados de Síndrome Metabólica e escalonamento farmacológico/cirúrgico.",
      license: "Esquema didático baseado em Lúcio Vilar 8ª ed. (2025), Williams 15ª ed. (2025), Diretrizes SBEM e Diretrizes SBD (2026)"
    }
  ]);

  addWeekImagesUnique("nefrologia", 1, [
    {
      src: "assets/images/textbook_diagrams/nefro_s1_nefron_eletrolitos_ab.svg",
      title: "Fisiologia Tubular do Néfron, Eletrólitos e Gasometria Arterial",
      caption: "Mecanismos de transporte renal, ação dos diuréticos, limite de correção da hiponatremia e algoritmo ácido-básico (Winter / AG).",
      license: "Esquema didático baseado em Guyton & Hall 15ª ed. (2025), Miguel Carlos Riella 7ª ed. (2024), Brenner & Rector 12ª ed. (2026), Harrison 22ª ed. (2025) e Diretrizes SBN (2026)"
    }
  ]);
  addWeekImagesUnique("nefrologia", 2, [
    {
      src: "assets/images/textbook_diagrams/nefro_s2_lra_kdigo_etiologia.svg",
      title: "Lesão Renal Aguda (LRA): Estadiamento KDIGO, Etiologias e Urgência AEIOU",
      caption: "Diferenciação laboratorial entre pré-renal, NTA e pós-renal somada às indicações clássicas de hemodiálise de urgência.",
      license: "Esquema didático baseado em Brenner & Rector 12ª ed. (2026), Miguel Carlos Riella 7ª ed. (2024), Harrison 22ª ed. (2025), KDIGO e Diretrizes SBN (2026)"
    }
  ]);
  addWeekImagesUnique("nefrologia", 3, [
    {
      src: "assets/images/textbook_diagrams/nefro_s3_drc_cga_complicacoes.svg",
      title: "Doença Renal Crônica: Matriz CGA, Nefroproteção e Complicações (Anemia/DMO)",
      caption: "Estadiamento por TFGe e RAC, quatro pilares nefroprotetores e manejo de anemia (alvo Hb 10–11,5) e DMO-DRC.",
      license: "Esquema didático baseado em KDIGO CKD (2024), Miguel Carlos Riella 7ª ed. (2024), Brenner & Rector 12ª ed. (2026) e Diretrizes SBN (2026)"
    }
  ]);
  addWeekImagesUnique("nefrologia", 4, [
    {
      src: "assets/images/textbook_diagrams/nefro_s4_hemodialise_glomerulo.svg",
      title: "Hemodiálise (Difusão/UF/FAV/Complicações) & Síndromes Glomerulares",
      caption: "Princípios dialíticos e manejo beira-leito em serviço de hemodiálise integrados à propedêutica da barreira glomerular.",
      license: "Esquema didático baseado em Miguel Carlos Riella 7ª ed. (2024), Brenner & Rector 12ª ed. (2026), Cecil 27ª ed. (2023), Porto & Porto 9ª ed. (2025), KDIGO e Diretrizes SBN (2026)"
    }
  ]);

  // Mapeia as figuras diretamente no corpo dos resumos de cada tópico
  R.registerTopicGuides({
    // ==================== CARDIOLOGIA ====================
    cardio_s1_fisiopat_diag: {
      figures: [
        {
          src: "assets/images/textbook_diagrams/cardio_s1_has_sraa_pa.svg",
          title: "HAS: Regulação da PA (DC × RVP), Cascata SRAA e Técnica de Aferição",
          caption: "Fisiopatologia hemodinâmica, os 7 passos de aferição (manguito 40% e Osler) e metas da DBHA SBC 2025.",
          license: "Esquema baseado em Braunwald 13ª ed. (2025/2026), Guyton & Hall 15ª ed. (2025), Porto & Porto 9ª ed. (2025) e Diretrizes SBC (2025)",
          placement: "after_physiology"
        },
        {
          src: "assets/images/extracted/sbc_has_2020_p17_1.png",
          title: "Fluxograma de Investigação e Estratificação da HAS (SBC)",
          caption: "Figura extraída das Diretrizes Brasileiras de Hipertensão Arterial (SBC).",
          license: "Open Access — Diretrizes da Sociedade Brasileira de Cardiologia (SBC)",
          placement: "after_reasoning"
        }
      ]
    },
    cardio_s1_tratamento: {
      figures: [
        {
          src: "assets/images/extracted/sbc_has_2020_p31_2.png",
          title: "Combinações Anti-Hipertensivas Preferenciais (SBC)",
          caption: "Associações racionais entre iECA/BRA, bloqueadores de canal de cálcio e diuréticos tiazídicos.",
          license: "Open Access — Diretrizes da Sociedade Brasileira de Cardiologia (SBC)",
          placement: "after_reasoning"
        }
      ]
    },
    cardio_s2_diferenciacao: {
      figures: [
        {
          src: "assets/images/textbook_diagrams/cardio_s2_crise_hipertensiva.svg",
          title: "Crises Hipertensivas: Emergência vs Urgência vs Pseudocrise & Terapia EV",
          caption: "Diferenciação por lesão aguda de órgão-alvo e alvos pressóricos específicos (dissecção aórtica, EAP, AVC, eclâmpsia).",
          license: "Esquema baseado em Braunwald 13ª ed. (2025/2026), Tratado de Cardiologia SOCESP 4ª ed., Cecil 27ª ed. (2023) e Diretrizes SBC (2025)",
          placement: "after_physiology"
        }
      ]
    },
    cardio_s2_manejo_ev: {
      figures: [
        {
          src: "assets/images/extracted/cardio_crise_epmc_p6_2.png",
          title: "Comparativo de Terapia Anti-Hipertensiva Endovenosa em Emergências",
          caption: "Escolha e titulação de agentes venosos conforme o cenário clínico de emergência hipertensiva.",
          license: "Open Access — Europe PMC / Revisão sobre Crises Hipertensivas (conforme SBC / Braunwald)",
          placement: "after_reasoning"
        }
      ]
    },
    cardio_s3_dac_cronica: {
      figures: [
        {
          src: "assets/images/extracted/sbc_ecg_2022_p9_1.png",
          title: "Critérios Eletrocardiográficos de Isquemia e Síndrome Coronariana (SBC)",
          caption: "Padrões eletrocardiográficos de referência na investigação da dor torácica e doença coronariana.",
          license: "Open Access — Diretrizes da Sociedade Brasileira de Cardiologia (SBC 2022/2025) & ECG Fácil (Hampton 10ª ed.)",
          placement: "after_physiology"
        }
      ]
    },
    cardio_s3_sca_ecg: {
      figures: [
        {
          src: "assets/images/textbook_diagrams/cardio_s3_ecg_paredes_sca.svg",
          title: "DAC & ECG: Topografia das Paredes Miocárdicas e Fluxo na SCA",
          caption: "Correlação entre derivações de supra de ST, parede acometida, artéria culpada e conduta imediata (ICP vs fibrinólise).",
          license: "Esquema baseado em ECG Fácil — John Hampton 10ª ed. (2025), Braunwald 13ª ed. (2025/2026), Harrison 22ª ed. (2025) e Diretrizes SBC (2025)",
          placement: "after_physiology"
        }
      ]
    },
    cardio_s3_tratamento_sca: {
      figures: [
        {
          src: "assets/images/extracted/sbc_ecg_2022_p14_2.png",
          title: "Padrões Eletrocardiográficos de Supra/Infra de ST e Evolução Isquêmica (SBC)",
          caption: "Correlação eletrocardiográfica da progressão isquêmica e critérios diagnósticos na emergência.",
          license: "Open Access — Diretrizes da Sociedade Brasileira de Cardiologia (SBC) & Braunwald 13ª ed.",
          placement: "after_reasoning"
        }
      ]
    },
    cardio_s4_fisiopat_class: {
      figures: [
        {
          src: "assets/images/textbook_diagrams/cardio_s4_ic_hemodinamica_4pilares.svg",
          title: "Insuficiência Cardíaca: Perfis de Stevenson e os 4 Pilares da ICFEr",
          caption: "Integração entre hemodinâmica à beira-leito (perfis A/B/C/L), classificação por FEVE e terapia modificadora de mortalidade.",
          license: "Esquema baseado em Braunwald 13ª ed. (2025/2026), Tratado de Cardiologia SOCESP 4ª ed. (2019) e Diretrizes SBC de IC (2026)",
          placement: "after_physiology"
        },
        {
          src: "assets/images/extracted/sbc_ic_2026_p13_1.png",
          title: "Classificação e Diagnóstico da Insuficiência Cardíaca (SBC 2026)",
          caption: "Fluxo diagnóstico atualizado integrando clínica, peptídeos natriuréticos e ecocardiografia.",
          license: "Open Access — Diretriz Brasileira de Insuficiência Cardíaca SBC (2026)",
          placement: "after_reasoning"
        }
      ]
    },
    cardio_s4_tratamento_icfer: {
      figures: [
        {
          src: "assets/images/extracted/sbc_ic_2026_p19_2.png",
          title: "Algoritmo dos 4 Pilares Terapêuticos da ICFEr (SBC 2026)",
          caption: "Sequenciamento prático dos fármacos modificadores de mortalidade na Insuficiência Cardíaca com FEVE reduzida.",
          license: "Open Access — Diretriz Brasileira de Insuficiência Cardíaca SBC (2026)",
          placement: "after_reasoning"
        }
      ]
    },

    // ==================== PNEUMOLOGIA ====================
    pneumo_s1_fisiopat_fenotipos: {
      figures: [
        {
          src: "assets/images/textbook_diagrams/pneumo_s1_asma_fenotipos_gina.svg",
          title: "Asma: Fenótipos Inflamatórios (T2-High / T2-Low), MART e Crise Aguda",
          caption: "Distinção entre endótipos inflamatórios, provas de função pulmonar, estratégia CI + formoterol e tratamento da exacerbação.",
          license: "Esquema baseado em West 10ª ed. (2023), Murray & Nadel 7ª ed. (2021) e Diretrizes SBPT (2020–2025)",
          placement: "after_physiology"
        }
      ]
    },
    pneumo_s1_tratamento_mart: {
      figures: [
        {
          src: "assets/images/extracted/sbpt_asma_grave_2021_p8_1.png",
          title: "Abordagem Fenotípica e Manejo da Asma Grave (SBPT)",
          caption: "Fluxo de checagem pré-escalonamento e seleção de imunobiológicos conforme perfil eosinofílico/alérgico.",
          license: "Open Access — Diretrizes da Sociedade Brasileira de Pneumologia e Tisiologia (SBPT)",
          placement: "after_reasoning"
        }
      ]
    },
    pneumo_s2_fisiopat_diag: {
      figures: [
        {
          src: "assets/images/textbook_diagrams/pneumo_s2_espirometria_dpoc.svg",
          title: "DPOC & Espirometria: Alça Fluxo-Volume, GOLD ABE e Dispositivos Inalatórios",
          caption: "Interpretação espirométrica da concavidade em 'colher', classificação ABE e técnica correta de pMDI vs DPI.",
          license: "Esquema baseado em West 10ª ed. (2023), Murray & Nadel 7ª ed. (2021), Porto & Porto 9ª ed. (2025) e Diretrizes SBPT (2024–2025)",
          placement: "after_physiology"
        }
      ]
    },
    pneumo_s3_etiologia_clinica: {
      figures: [
        {
          src: "assets/images/textbook_diagrams/pneumo_s3_pac_curb65_atb.svg",
          title: "Pneumonias (PAC): Típica vs Atípica vs Viral, CURB-65 e Antibioticoterapia",
          caption: "Semiologia respiratória comparada, critérios de internação pelo CURB-65 e escolha empírica conforme gravidade.",
          license: "Esquema baseado em Murray & Nadel 7ª ed. (2021), Harrison 22ª ed. (2025), Cecil 27ª ed. (2023) e Diretrizes SBPT (2025)",
          placement: "after_physiology"
        }
      ]
    },
    pneumo_s4_fisiopat_transmissao: {
      figures: [
        {
          src: "assets/images/textbook_diagrams/pneumo_s4_tb_patogenese_ripez.svg",
          title: "Tuberculose: Transmissão, Investigação Diagnóstica, RIPE e Contatos",
          caption: "Síntese do diagnóstico molecular (TRM-TB), esquema básico 2RHZE/4RH, efeitos adversos e controle de ILTB.",
          license: "Esquema baseado em Harrison 22ª ed. (2025), Murray & Nadel 7ª ed. (2021) e Diretrizes SBPT / Manual MS (2025)",
          placement: "after_physiology"
        }
      ]
    },
    pneumo_s4_diagnostico: {
      figures: [
        {
          src: "assets/images/extracted/ms_tuberculose_bvsms_p36_1.png",
          title: "Fluxograma Diagnóstico da Tuberculose (Ministério da Saúde)",
          caption: "Integração entre TRM-TB (GeneXpert), baciloscopia e cultura com teste de sensibilidade.",
          license: "Domínio Público — Ministério da Saúde / Diretrizes SBPT (Tuberculose)",
          placement: "after_reasoning"
        }
      ]
    },
    pneumo_s4_tratamento_contatos: {
      figures: [
        {
          src: "assets/images/extracted/ms_tuberculose_bvsms_p251_2.png",
          title: "Controle de Contatos e Rastreamento de ILTB (Ministério da Saúde)",
          caption: "Protocolo de avaliação com radiografia de tórax e prova tuberculínica (PPD) / IGRA.",
          license: "Domínio Público — Ministério da Saúde / Diretrizes SBPT (Tuberculose)",
          placement: "after_reasoning"
        }
      ]
    },

    // ==================== ENDOCRINOLOGIA ====================
    endo_s1_fisiopatologia_diag: {
      figures: [
        {
          src: "assets/images/open_diagrams/dm2_fisiopatologia_sbd.svg",
          title: "Fisiopatologia do DM2, Alvos Terapêuticos e Critérios SBD 2026",
          caption: "Síntese visual conectando órgãos-alvo das medicações protetoras e critérios laboratoriais atualizados (incluindo TTGO-1h).",
          license: "Esquema baseado em Lúcio Vilar 8ª ed. (2025), Williams 15ª ed. (2025), Diretrizes SBD (2026) e Diretrizes SBEM",
          placement: "after_physiology"
        }
      ]
    },
    endo_s2_insulinoterapia: {
      figures: [
        {
          src: "assets/images/open_diagrams/dm1_insulinas_cad.svg",
          title: "Perfis Basal-Bolus das Insulinas e Regra do Potássio na CAD",
          caption: "Curvas esquemáticas de ação insulínica e conduta segura diante dos níveis séricos de K⁺ na Cetoacidose Diabética.",
          license: "Esquema baseado em Lúcio Vilar 8ª ed. (2025), Williams 15ª ed. (2025), Diretrizes SBD (2026) e Porto & Porto 9ª ed. (2025)",
          placement: "after_physiology"
        }
      ]
    },
    endo_s3_hipo: {
      figures: [
        {
          src: "assets/images/textbook_diagrams/endo_s3_eixo_tireoide_nodulos.svg",
          title: "Tireoide: Eixo HHT, Perfis Laboratoriais, Semiologia e Nódulos",
          caption: "Mecanismo de retroalimentação do eixo tireoidiano, palpação cervical e abordagem de nódulos (USG / cintilografia / PAAF).",
          license: "Esquema baseado em Lúcio Vilar 8ª ed. (2025), Williams 15ª ed. (2025), Porto & Porto 9ª ed. (2025), Cecil 27ª ed. (2023) e Diretrizes SBEM",
          placement: "after_physiology"
        }
      ]
    },
    endo_s4_sind_metabolica: {
      figures: [
        {
          src: "assets/images/textbook_diagrams/endo_s4_obesidade_sm_terapia.svg",
          title: "Obesidade e Síndrome Metabólica: Eixo Neuro-Hormonal e Terapia",
          caption: "Regulação leptina/grelina, critérios harmonizados de Síndrome Metabólica e indicações de farmacoterapia/bariátrica.",
          license: "Esquema baseado em Lúcio Vilar 8ª ed. (2025), Williams 15ª ed. (2025), Diretrizes SBEM e Diretrizes SBD (2026)",
          placement: "after_physiology"
        }
      ]
    },
    endo_s4_dislipidemias: {
      figures: [
        {
          src: "assets/images/extracted/endo_dislip_sbc_epmc_p28_1.png",
          title: "Estratificação de Risco Cardiovascular e Metas Lipídicas (SBC 2025)",
          caption: "Diretriz Brasileira de Dislipidemias e Prevenção da Aterosclerose orientando metas de LDL-c.",
          license: "Open Access — Diretrizes SBC / SBD / SBEM",
          placement: "after_reasoning"
        }
      ]
    },

    // ==================== NEFROLOGIA ====================
    nefro_s1_fisiologia: {
      figures: [
        {
          src: "assets/images/textbook_diagrams/nefro_s1_nefron_eletrolitos_ab.svg",
          title: "Fisiologia Tubular do Néfron, Eletrólitos e Gasometria Arterial",
          caption: "Transportadores segmentares, diuréticos, limite seguro da hiponatremia e passo a passo da gasometria (Winter / Ânion Gap).",
          license: "Esquema baseado em Guyton & Hall 15ª ed. (2025), Miguel Carlos Riella 7ª ed. (2024), Brenner & Rector 12ª ed. (2026), Harrison 22ª ed. (2025) e Diretrizes SBN",
          placement: "after_physiology"
        }
      ]
    },
    nefro_s1_sodio: {
      figures: [
        {
          src: "assets/images/extracted/nefro_sbn_hidroelet_epmc_p6_1.png",
          title: "Algoritmo Diagnóstico da Hiponatremia Hipotônica (SBN / EPMC)",
          caption: "Avaliação sequencial de osmolalidade efetiva, volemia clínica e sódio urinário.",
          license: "Open Access — Diretrizes SBN / Europe PMC (compatível com Riella 7ª ed.)",
          placement: "after_reasoning"
        }
      ]
    },
    nefro_s2_definicao: {
      figures: [
        {
          src: "assets/images/textbook_diagrams/nefro_s2_lra_kdigo_etiologia.svg",
          title: "Lesão Renal Aguda (LRA): Estadiamento KDIGO, Etiologias e Urgência AEIOU",
          caption: "Estágios 1–3, diagnóstico diferencial pré-renal vs NTA vs pós-renal e indicações absolutas de diálise de urgência.",
          license: "Esquema baseado em Brenner & Rector 12ª ed. (2026), Miguel Carlos Riella 7ª ed. (2024), Harrison 22ª ed. (2025), KDIGO e Diretrizes SBN (2026)",
          placement: "after_physiology"
        }
      ]
    },
    nefro_s2_investigacao: {
      figures: [
        {
          src: "assets/images/extracted/nefro_sbn_lra_epmc_p4_1.png",
          title: "Preditores e Avaliação Clínica na Lesão Renal Aguda",
          caption: "Diferenciação integrada entre lesão pré-renal, necrose tubular aguda e causas obstrutivas.",
          license: "Open Access — Diretrizes SBN / Europe PMC",
          placement: "after_reasoning"
        }
      ]
    },
    nefro_s2_tratamento_trs: {
      figures: [
        {
          src: "assets/images/extracted/nefro_kdigo_aki_p17_2.png",
          title: "Abordagem Terapêutica Baseada em Estágios KDIGO na LRA",
          caption: "Medidas nefroprotetoras progressivas conforme gravidade e indicações de terapia renal substitutiva.",
          license: "Open Access — KDIGO Clinical Practice Guidelines (LRA)",
          placement: "after_reasoning"
        }
      ]
    },
    nefro_s3_definicao_estadiamento: {
      figures: [
        {
          src: "assets/images/textbook_diagrams/nefro_s3_drc_cga_complicacoes.svg",
          title: "Doença Renal Crônica: Matriz CGA, Nefroproteção e Complicações (Anemia/DMO)",
          caption: "Classificação KDIGO 2024 (G1–G5 × A1–A3), pilares nefroprotetores e manejo da anemia e distúrbio mineral-ósseo.",
          license: "Esquema baseado em KDIGO CKD (2024), Miguel Carlos Riella 7ª ed. (2024), Brenner & Rector 12ª ed. (2026) e Diretrizes SBN (2026)",
          placement: "after_physiology"
        },
        {
          src: "assets/images/extracted/nefro_kdigo_ckd_2024_p1_1.png",
          title: "Matriz Oficial de Risco e Estadiamento CGA da DRC (KDIGO 2024)",
          caption: "Cruzamento oficial de categorias de TFGe e albuminúria para definir prognóstico renal.",
          license: "Open Access — KDIGO 2024 Clinical Practice Guideline for CKD",
          placement: "after_reasoning"
        }
      ]
    },
    nefro_s3_nefroprotecao: {
      figures: [
        {
          src: "assets/images/extracted/jbn_drc_brasil_2026_p2_1.png",
          title: "Panorama e Diretrizes de Cuidado na DRC no Brasil (JBN / SBN 2026)",
          caption: "Estratégias atuais de bloqueio cardiorrenal combinando SRAA, iSGLT2 e antagonista não esteroidal.",
          license: "Open Access — Diretrizes da Sociedade Brasileira de Nefrologia (SBN / BJN 2026)",
          placement: "after_physiology"
        }
      ]
    },
    nefro_s3_trs_hemodialise: {
      figures: [
        {
          src: "assets/images/extracted/nefro_sbn_hd_epmc_p5_1.png",
          title: "Fístula Arteriovenosa e Acesso Vascular no Brasil (SBN)",
          caption: "Dados nacionais reforçando o planejamento precoce da FAV e preservação do leito venoso.",
          license: "Open Access — Diretrizes SBN / Europe PMC",
          placement: "after_reasoning"
        }
      ]
    },
    nefro_s4_propedeutica_eas: {
      figures: [
        {
          src: "assets/images/textbook_diagrams/nefro_s4_hemodialise_glomerulo.svg",
          title: "Hemodiálise (Difusão/UF/FAV/Complicações) & Síndromes Glomerulares",
          caption: "Princípios da TRS, acompanhamento clínico no serviço de hemodiálise e diferenciação entre nefrítica e nefrótica.",
          license: "Esquema baseado em Miguel Carlos Riella 7ª ed. (2024), Brenner & Rector 12ª ed. (2026), Cecil 27ª ed. (2023), Porto & Porto 9ª ed. (2025), KDIGO e SBN",
          placement: "after_physiology"
        }
      ]
    },
    nefro_s4_sind_nefrotica: {
      figures: [
        {
          src: "assets/images/extracted/nefro_sbn_glom_epmc_p3_1.png",
          title: "Perfil Epidemiológico das Glomerulopatias no Brasil (SBN)",
          caption: "Distribuição por biópsia entre formas primárias (GESF, DLM, Membranosa, IgA) e secundárias.",
          license: "Open Access — Diretrizes da Sociedade Brasileira de Nefrologia (SBN)",
          placement: "after_physiology"
        }
      ]
    },
    nefro_s4_tratamento_imuno: {
      figures: [
        {
          src: "assets/images/extracted/nefro_kdigo_gn_p3_1.png",
          title: "Diretriz KDIGO de Manejo das Doenças Glomerulares",
          caption: "Princípios gerais de terapia antiproteinúrica, proteção infecciosa/trombótica e imunossupressão.",
          license: "Open Access — KDIGO Clinical Practice Guidelines (Glomerular Diseases)",
          placement: "after_reasoning"
        }
      ]
    }
  });
})(window);
