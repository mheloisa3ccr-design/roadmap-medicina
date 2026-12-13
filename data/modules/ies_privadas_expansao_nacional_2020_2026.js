/**
 * ies_privadas_expansao_nacional_2020_2026.js — Extensão OCP Nacional (2020–2026)
 *
 * Cobre:
 *  1) specialtyDemandTrends2020_2026: análise comparativa das áreas médicas que registraram
 *     aumento de interesse/concorrência vs. áreas estáveis vs. áreas de menor procura/ociosidade
 *     crônica (Demografia Médica FMUSP/AMB, Painel CNRM/MEC, ENARE, SUS-SP, USP-SP, PSU-MG, AMRIGS).
 *  2) 21 processos/redes cobrindo IES privadas, centros universitários, fundações hospitalares e
 *     campos de prática nas 5 regiões brasileiras, distinguindo explicitamente "PRM CNRM Ativo"
 *     de unidades voltadas primariamente a "Graduação / Campo Prático & Parcerias SMS".
 *
 * Acoplado via StudyRoadmap.registerResidencyObservatory (Princípio Open-Closed SOLID).
 * Compatível estritamente com ES2017 (Safari iOS 12+ / macOS WebKit).
 */
(function (global) {
  "use strict";

  var R = global.StudyRoadmap;
  if (!R || typeof R.registerResidencyObservatory !== "function") return;

  var buildTimeline = function (entries) {
    return entries.map(function (e) {
      return {
        ano: e[0],
        banca: e[1],
        vagas: e[2],
        inscritos: e[3],
        concorrencia: e[4],
        ocupacao: e[5],
        destaqueEdital: e[6]
      };
    });
  };

  R.registerResidencyObservatory({
    specialtyDemandTrends2020_2026: {
      title: "Evolução do Interesse por Especialidade (2020–2026): Áreas em Alta vs. Menor Procura / Ociosidade",
      summary:
        "Dados da Demografia Médica no Brasil (FMUSP/AMB), do Painel CNRM/MEC e dos principais certames (ENARE, SUS-SP, USP-SP, PSU-MG e AMRIGS) revelam forte polarização: enquanto a ociosidade anual em R1 recuou de 27,8% (2021) para 19,2% (2024), o estoque total credenciado ainda concentra ~27%–28% de vagas desocupadas em áreas de menor atratividade espontânea ou em polos sem preceptoria/bolsa complementar.",
      groups: [
        {
          id: "rising",
          label: "▲ Forte Aumento de Interesse & Disputa Extrema",
          badge: "Alta Demanda",
          description:
            "Especialidades com crescimento expressivo na razão candidato/vaga (c/v), preenchimento próximo de 100% nas chamadas iniciais e alta busca por autonomia ambulatorial/cirúrgica ou estilo de vida.",
          items: [
            {
              specialty: "Dermatologia",
              concurrencyRange: "58–130+ c/v",
              trendLabel: "▲ Topo histórico",
              vacancyFill: "~100% ocupada",
              reason: "Mercado privado/procedimentos, rotina ambulatorial e altíssima seletividade em SUS-SP, IAMSPE e USP-SP."
            },
            {
              specialty: "Otorrinolaringologia",
              concurrencyRange: "38–88 c/v",
              trendLabel: "▲ Pico em Acesso Direto",
              vacancyFill: "~100% ocupada",
              reason: "Lidera concorrência no ENARE (>38 c/v), SUS-SP (~87,7 c/v), Mário Gatti (>70 c/v) e USP-SP."
            },
            {
              specialty: "Oftalmologia",
              concurrencyRange: "28–86 c/v",
              trendLabel: "▲ Procura crescente",
              vacancyFill: "~100% ocupada",
              reason: "Alta resolutividade clínico-cirúrgica; supera 70–86 c/v na Santa Casa POA, SUS-SP e USP-SP."
            },
            {
              specialty: "Psiquiatria",
              concurrencyRange: "25–45+ c/v",
              trendLabel: "▲ Maior aceleração 2020–2026",
              vacancyFill: "~98–100% ocupada",
              reason: "Forte expansão da demanda em saúde mental, telemedicina e valorização pós-pandemia."
            },
            {
              specialty: "Neurocirurgia",
              concurrencyRange: "30–56 c/v",
              trendLabel: "▲ Seletividade extrema",
              vacancyFill: "~100% ocupada",
              reason: "Oferta reduzida de vagas de alta complexidade eleva a disputa em hospitais terciários."
            },
            {
              specialty: "Cirurgia Geral / Cirurgia Plástica (R+)",
              concurrencyRange: "30–45+ c/v",
              trendLabel: "▲ Procura sustentada",
              vacancyFill: "~98–100% ocupada",
              reason: "Porta de entrada obrigatória para R+ cirúrgicos altamente rentáveis e concorridos."
            },
            {
              specialty: "Anestesiologia & Radiologia",
              concurrencyRange: "18–35+ c/v",
              trendLabel: "▲ Em alta",
              vacancyFill: "~95–100% ocupada",
              reason: "Previsibilidade de escalas/plantões (Anestesia) e integração tecnológica/intervencionista (Radiologia)."
            }
          ]
        },
        {
          id: "stable",
          label: "● Procura Estável / Base Assistencial",
          badge: "Procura Estável",
          description:
            "Especialidades estruturantes com grande volume absoluto de vagas, alta ocupação em capitais e hospitais universitários e disputa intermediária fora dos grandes centros.",
          items: [
            {
              specialty: "Clínica Médica",
              concurrencyRange: "12–28 c/v (capitais)",
              trendLabel: "● Estável / Alta porta R+",
              vacancyFill: "Alta ocupação em polos",
              reason: "Maior oferta de vagas do país; concorrida em centros que habilitam R+ de Cardio, Endo, Nefro, Pneumo e Onco."
            },
            {
              specialty: "Pediatria",
              concurrencyRange: "10–24 c/v",
              trendLabel: "● Estável (polos cheios)",
              vacancyFill: "~90–100% em capitais",
              reason: "Ocupação integral em centros dedicados (ex.: HPP), com sobras eventuais apenas em hospitais distantes."
            },
            {
              specialty: "Ginecologia e Obstetrícia (GO)",
              concurrencyRange: "12–26 c/v",
              trendLabel: "● Estável",
              vacancyFill: "Alta em maternidades terciárias",
              reason: "Demanda consistente equilibrada com carga de plantões obstétricos e acesso a subáreas (Reprodução, Mastologia)."
            },
            {
              specialty: "Ortopedia e Traumatologia",
              concurrencyRange: "14–28 c/v",
              trendLabel: "● Estável / Trauma",
              vacancyFill: "Alta ocupação",
              reason: "Forte atração em grandes hospitais municipais e filantrópicos de trauma."
            },
            {
              specialty: "Medicina de Emergência & Medicina Intensiva",
              concurrencyRange: "8–20 c/v",
              trendLabel: "● Expansão absorvida",
              vacancyFill: "Crescente após 2020",
              reason: "Expansão recente de vagas via CNRM/Pró-Residência com absorção sólida em capitais."
            }
          ]
        },
        {
          id: "low_demand",
          label: "▼ Menor Interesse Relativo / Maior Ociosidade Crônica",
          badge: "Ociosidade / Nicho",
          description:
            "Especialidades com menor relação candidato/vaga na ampla concorrência nacional e maiores taxas de vagas não preenchidas no Painel CNRM/MEC (exceto quando há bolsa complementar robusta).",
          items: [
            {
              specialty: "Patologia & Patologia Clínica / Med. Laboratorial",
              concurrencyRange: "Baixa (<5 c/v na média)",
              trendLabel: "▼ Ociosidade crônica",
              vacancyFill: "Entre maiores sobras CNRM",
              reason: "Menor exposição durante a graduação e baixa busca espontânea no acesso direto fora de polos acadêmicos."
            },
            {
              specialty: "Medicina Preventiva e Social",
              concurrencyRange: "Baixa (<6 c/v na média)",
              trendLabel: "▼ Procura reduzida",
              vacancyFill: "Alta ociosidade",
              reason: "Preferência migrou para carreiras de gestão, concurso público direto ou MFC com bônus."
            },
            {
              specialty: "Medicina Nuclear & Radioterapia",
              concurrencyRange: "Baixa / Nicho",
              trendLabel: "▼ Nicho restrito",
              vacancyFill: "Sobras fora de polos Onco",
              reason: "Alta especificidade tecnológica e mercado concentrado em poucos centros oncológicos."
            },
            {
              specialty: "Medicina do Tráfego & Genética Médica",
              concurrencyRange: "Baixa / Nicho",
              trendLabel: "▼ Oferta e procura restritas",
              vacancyFill: "Ociosidade pontual",
              reason: "Baixo número de egressos buscando inserção em programas ainda pouco difundidos."
            },
            {
              specialty: "Infectologia",
              concurrencyRange: "Oscilante (5–12 c/v)",
              trendLabel: "▼ Menor disputa pós-pico",
              vacancyFill: "Sobras fora de capitais",
              reason: "Após pico pandêmico de atenção em 2020–2021, retornou a patamares modestos fora de institutos referência."
            },
            {
              specialty: "Medicina de Família e Comunidade (MFC sem bolsa extra)",
              concurrencyRange: "Baixa na ampla (exceção: bônus/bolsa)",
              trendLabel: "▼ Polarizada por incentivo",
              vacancyFill: "Ociosidade onde paga só bolsa MEC",
              reason: "Sofre ociosidade sem incentivo; inversamente, atrai forte procura em RJ, Floripa, Patos-PB, Criciúma e Gurupi-TO (bolsa complementar + bônus 10% PRMGFC)."
            }
          ]
        }
      ]
    },
    processes: [
      {
        id: "idomed_estacio_rede",
        name: "Estácio / IDOMED (Rede Nacional de Educação Médica — 13 Polos)",
        shortName: "Estácio / IDOMED (Rede BR)",
        category: "privada_filantropica",
        statusPRM: "PRM CNRM Ativo (Econrio) + Campi Graduação/SMS",
        region: "Sudeste",
        uf: "RJ",
        bancaAtual: "Econrio (IDOMED PRM) & Parcerias Municipais/ENARE",
        bancasHistorico: "Banca Econrio nos editais unificados IDOMED (RJ/SP/NE) combinada com atuação de campi de graduação em AM, PA, RO, MT, CE, MA, PI, BA e SC",
        modeloProva: "Nos programas PRM/IDOMED: Prova Objetiva de múltipla escolha (5 grandes áreas) + Análise Curricular; nos campi sem PRM próprio, integração com SMS/SUS local",
        segundaFase: "Avaliação curricular padronizada nos editais PRM IDOMED",
        tendenciaQuestoes: "Clínica Médica, Cirurgia Geral, Pediatria, GO e Medicina de Família voltadas à assistência SUS e atenção secundária conveniada.",
        especialidadesTop: "Clínica Médica, Pediatria, MFC, GO e Cirurgia Geral (unidades com PRM credenciado)",
        ocupacaoResumo: "Cobre campi com PRM próprio via Econrio (ex.: RJ Vista Carioca/Città, Ribeirão Preto, Juazeiro-BA, Canindé/Iguatu/Quixadá/Juazeiro do Norte-CE) e unidades em consolidação/graduação (Itacoatiara/Manacapuru-AM, Castanhal-PA, Alagoinhas-BA, São Luís/FAMEAC Açailândia-MA, UniFacid Teresina-PI, UNIJIPA Ji-Paraná-RO, UNIPANTANAL Cuiabá-MT e Jaraguá do Sul-SC)",
        vagasRecentes: "Variável por unidade credenciada CNRM",
        inscritosRecentes: "N/D público unificado",
        concorrenciaRecente: "Moderada/Alta (polos RJ e RP); N/D campi graduação",
        fontes: "Portal IDOMED (idomed.com.br), Econrio, CNRM/MEC",
        timeline2020_2026: buildTimeline([
          ["2020", "IDOMED / Econrio & Locais", "Vagas PRM em polos base", "N/D público", "Moderada", "Consolidação RJ/NE", "Unificação acadêmica das escolas médicas Estácio sob marca IDOMED"],
          ["2021", "IDOMED / Econrio", "Expansão de parcerias SMS", "N/D público", "Moderada", "Foco APS e Clínica", "Adequa atividades práticas durante pandemia"],
          ["2022", "IDOMED / Econrio", "Editais PRM unificados", "N/D público", "Crescente", "Alinhamento CNRM 17/22", "Ampliação de campos em CE, BA e RJ"],
          ["2023", "IDOMED / Econrio", "Polos RJ/SP/NE", "N/D público", "Crescente", "Preenchimento sólido RJ", "Integração de unidades Mais Médicos / interior"],
          ["2024", "IDOMED / Econrio", "Editais anuais PRM + graduação", "N/D público", "Moderada/Alta", "Boa ocupação RJ/RP", "Expansão de preceptoria em 11 UFs"],
          ["2025", "IDOMED / Econrio", "Editais PRM vigentes", "N/D público", "Moderada/Alta", "Chamadas regulares", "Distinção clara entre polos PRM CNRM e graduação"],
          ["2026", "IDOMED / Econrio & SUS", "Polos credenciados CNRM", "N/D público", "Forte demanda RJ/SP/NE", "Consolidação nacional", "Cobertura de 13 localidades no mapa nacional"]
        ])
      },
      {
        id: "afya_rede_nacional",
        name: "Afya Educacional (Polos Regionais: Palmas, Araguaína, PA, BA e PE)",
        shortName: "Afya (TO/PA/BA/PE)",
        category: "privada_filantropica",
        statusPRM: "Parcerias COREME / Pró-Residência & Campi Graduação",
        region: "Norte",
        uf: "TO",
        bancaAtual: "Comissões Locais / Parcerias SMS & Pró-Residência (DOU)",
        bancasHistorico: "Integração de faculdades médicas Afya (Palmas, Araguaína-TO; Abaetetuba, Bragança-PA; Itabuna-BA; Jaboatão dos Guararapes/Recife e Garanhuns-PE) a hospitais-escola e SMS locais (2020–2026)",
        modeloProva: "Onde há PRM ativo em parceria SUS/COREME: prova objetiva + análise curricular (ou fluxo ENARE/SES); nos demais campi, base de internato e preparo ENAMED",
        segundaFase: "Análise curricular / arguição conforme COREME conveniada",
        tendenciaQuestoes: "Forte alinhamento às 5 grandes áreas básicas, APS e doenças prevalentes do Norte e Nordeste.",
        especialidadesTop: "Medicina de Família e Comunidade, Clínica Médica, Pediatria e GO (parcerias regionais)",
        ocupacaoResumo: "Atua tanto em polos credenciados com redes locais/Pró-Residência (ex.: TO, PA, BA, PE) quanto em unidades focadas em graduação e campos de estágio SUS",
        vagasRecentes: "Variável por hospital parceiro CNRM",
        inscritosRecentes: "N/D público unificado",
        concorrenciaRecente: "Moderada / fixação regional N–NE",
        fontes: "Portal Afya (afya.com.br), DOU/Pró-Residência, COREMEs conveniadas",
        timeline2020_2026: buildTimeline([
          ["2020", "Afya / Redes Locais", "Polos TO/PA/PE/BA", "N/D público", "Moderada", "Estruturação internato", "Consolidação de campi médicos Afya"],
          ["2021", "Afya / COREMEs parceiras", "Vagas via parcerias SUS", "N/D público", "Moderada", "Foco interiorização", "Integração a hospitais municipais e regionais"],
          ["2022", "Afya / COREMEs parceiras", "Apoio graduação & PRM", "N/D público", "Moderada/Crescente", "Boa fixação local", "Expansão em Araguaína, Palmas e Itabuna"],
          ["2023", "Afya / Pró-Residência", "Novas bolsas N/NE", "N/D público", "Crescente", "Uso Pró-Residência", "Foco em atenção primária e medicina interna"],
          ["2024", "Afya / SUS & ENARE", "Polos regionais", "N/D público", "Moderada", "Ocupação crescente", "Expansão Abaetetuba, Bragança e Garanhuns"],
          ["2025", "Afya / SUS & ENARE", "Polos regionais", "N/D público", "Estável", "Integração ENARE/locais", "Preparo alinhado à matriz CNRM/ENAMED"],
          ["2026", "Afya / COREMEs N–NE", "7 cidades mapeadas", "N/D público", "Estável", "Cobertura N–NE", "Distinção entre polos PRM parceiros e graduação"]
        ])
      },
      {
        id: "slmandic_sp_pe",
        name: "São Leopoldo Mandic (Campinas, Araras, Limeira) & Fac. Medicina do Sertão (Arcoverde/PE)",
        shortName: "São Leopoldo Mandic (SP/PE)",
        category: "privada_filantropica",
        statusPRM: "PRM CNRM Ativo (ENARE / Próprio)",
        region: "Sudeste",
        uf: "SP",
        bancaAtual: "ENARE / EBSERH + Editais Próprios / Parcerias SP-PE",
        bancasHistorico: "COREME São Leopoldo Mandic (Campinas, Araras e Limeira-SP) com adesão ao ENARE para Acesso Direto e Pré-Requisito; expansão do Grupo Mandic para Arcoverde (PE)",
        modeloProva: "Vagas vinculadas ao ENARE/ENAMED seguem matriz nacional (100Q TRI + 10% currículo); processos locais complementares usam prova objetiva + currículo",
        segundaFase: "Escolha nacional no ENARE + análise curricular padronizada",
        tendenciaQuestoes: "Raciocínio clínico objetivo nas 5 grandes áreas, emergência hospitalar e APS.",
        especialidadesTop: "Clínica Médica, Cirurgia Geral, Pediatria, GO, MFC e Ortopedia",
        ocupacaoResumo: "Forte ocupação no interior paulista (eixo Campinas–Araras–Limeira) ampliada com adesão ao ENARE; Faculdade de Medicina do Sertão (Arcoverde/PE) compõe o braço nordestino de formação médica do grupo",
        vagasRecentes: "Vagas anuais PRM (Campinas/Araras/Limeira via ENARE)",
        inscritosRecentes: "Pool ENARE + locais",
        concorrenciaRecente: "Alta no interior de SP",
        fontes: "São Leopoldo Mandic (slmandic.edu.br), ENARE/EBSERH, Estratégia MED",
        timeline2020_2026: buildTimeline([
          ["2020", "COREME SLMandic", "PRM Campinas / Araras", "N/D público", "Alta SP interior", "Ocupação elevada", "Programas CNRM no eixo Campinas-Araras"],
          ["2021", "COREME SLMandic", "PRM SP interior", "N/D público", "Alta SP interior", "Ocupação elevada", "Consolidação de hospitais conveniados"],
          ["2022", "SLMandic / Parcerias", "Ampliação Limeira/Araras", "N/D público", "Alta SP interior", "Quase 100%", "Adequação à CNRM nº 17/2022"],
          ["2023", "SLMandic / ENARE", "Integração nacional", "Pool ENARE", "Elevada", "100% principais AD", "Adesão estratégica ao ENARE"],
          ["2024", "SLMandic / ENARE", "AD + R+ via ENARE", "Pool ENARE", "Alta (~10+ c/v média)", "Ocupação plena", "Captação nacional reduz vagas remanescentes"],
          ["2025", "SLMandic / ENARE", "AD + R+ via ENARE", "Pool ENARE (87k)", "Alta", "Ocupação plena", "Expansão do Grupo Mandic no Sertão (Arcoverde/PE)"],
          ["2026", "ENARE / ENAMED + Mandic", "Ciclo 2026/27 unificado", "Pool ENARE (98k)", "Alta interior SP", "Ocupação plena", "Seleção via ENAMED/ENARE nos polos SP"]
        ])
      },
      {
        id: "pucrs_hsl_rs",
        name: "PUCRS — Hospital São Lucas (HSL / Porto Alegre — RS)",
        shortName: "PUCRS / Hosp. São Lucas",
        category: "privada_filantropica",
        statusPRM: "PRM CNRM Ativo (AMRIGS / FUNDATEC)",
        region: "Sul",
        uf: "RS",
        bancaAtual: "AMRIGS (FUNDATEC 90%) + Análise Curricular HSL (10%)",
        bancasHistorico: "Integração contínua à 1ª fase unificada do Exame AMRIGS (FUNDATEC) com 2ª fase institucional pelo Hospital São Lucas da PUCRS (2020–2026)",
        modeloProva: "1ª fase: Prova objetiva AMRIGS/FUNDATEC (peso 90%); 2ª fase: Análise Curricular via Plataforma Lattes / COREME HSL-PUCRS (peso 10%)",
        segundaFase: "Avaliação curricular documentada (Lattes, peso 10%) na PUCRS",
        tendenciaQuestoes: "Raciocínio clínico objetivo padrão FUNDATEC + exigência acadêmica de hospital universitário quaternário em Porto Alegre.",
        especialidadesTop: "Dermatologia, Oftalmologia, Psiquiatria, Neurologia, Clínica Médica, Cirurgia Geral, Anestesiologia e Pediatria",
        ocupacaoResumo: "Um dos complexos privados/confessionais mais tradicionais e disputados do Sul do Brasil (~100% de ocupação em AD e alta procura em R+)",
        vagasRecentes: "~80–110+ vagas anuais (AD + R+ via AMRIGS)",
        inscritosRecentes: "Pool AMRIGS (51.525 inscr. 2027)",
        concorrenciaRecente: "Top notas de corte na AMRIGS/RS",
        fontes: "Portal PUCRS (pucrs.br), AMRIGS/FUNDATEC, Estratégia MED",
        timeline2020_2026: buildTimeline([
          ["2020", "AMRIGS (FUNDATEC) + HSL", "Decenas de vagas AD/R+", "Pool AMRIGS", "Alta em Porto Alegre", "~100% AD", "90% AMRIGS + 10% currículo Lattes"],
          ["2021", "AMRIGS (FUNDATEC) + HSL", "Quadro HSL-PUCRS", "Pool AMRIGS", "Alta em Porto Alegre", "~100% AD", "Estabilidade em especialidades clínicas e cirúrgicas"],
          ["2022", "AMRIGS (FUNDATEC) + HSL", "Quadro HSL-PUCRS", "Pool AMRIGS", "Crescente", "~100% AD", "Forte disputa em Neurologia e Psiquiatria"],
          ["2023", "AMRIGS (FUNDATEC) + HSL", "Quadro HSL-PUCRS", "Pool AMRIGS", "Crescente", "~100% AD", "Adequação às normas CNRM 17/2022"],
          ["2024", "AMRIGS (FUNDATEC) + HSL", "Quadro HSL-PUCRS", "Pool AMRIGS (34k+)", "Alta disputa", "~100% AD", "Concorrência crescente em Dermato/Oftalmo"],
          ["2025", "AMRIGS (FUNDATEC) + HSL", "Quadro HSL-PUCRS", "Pool AMRIGS (44k+)", "Alta disputa", "~100% AD", "Nota de corte entre as maiores do RS"],
          ["2026", "AMRIGS (FUNDATEC) + HSL", "~80–110+ vagas", "Pool AMRIGS (51,5k)", "Top RS em privadas", "Ocupação integral", "Mantém formato 90% AMRIGS + 10% Lattes"]
        ])
      },
      {
        id: "passo_fundo_upf_hsvp_rs",
        name: "Passo Fundo — HSVP (Hospital São Vicente de Paulo), UPF & Atitus Educação (RS)",
        shortName: "Passo Fundo (HSVP/UPF/Atitus)",
        category: "privada_filantropica",
        statusPRM: "PRM CNRM Ativo (HSVP via AMRIGS) + UPF/Atitus",
        region: "Sul",
        uf: "RS",
        bancaAtual: "AMRIGS / FUNDATEC (HSVP Residência Médica) + Próprias (UPF Multi / Atitus Graduação)",
        bancasHistorico: "HSVP (principal hospital formador médico do norte gaúcho) integrado à AMRIGS/FUNDATEC; UPF gerenciando residências multiprofissionais e convênios; Atitus Educação com graduação médica e gestão acadêmica",
        modeloProva: "Residência Médica (HSVP/AMRIGS): prova objetiva FUNDATEC (90%) + análise curricular (10%); UPF aplica banca própria para residências multiprofissionais",
        segundaFase: "Avaliação curricular e arguição conforme programa em Passo Fundo",
        tendenciaQuestoes: "Clínica médica, cirurgia geral, ortopedia, cardiologia, terapia intensiva e radiologia voltadas à macrorregião norte do RS.",
        especialidadesTop: "Anestesiologia, Cirurgia Geral, Clínica Médica, Ortopedia, Radiologia e Cardiologia/Cir. Vascular (R+)",
        ocupacaoResumo: "Maior polo médico do interior do Rio Grande do Sul; HSVP mantém alta ocupação via AMRIGS enquanto Atitus e UPF estruturam internato e pós-graduação regional",
        vagasRecentes: "~45–70 vagas médicas anuais (polo HSVP/AMRIGS)",
        inscritosRecentes: "Pool AMRIGS",
        concorrenciaRecente: "Alta no interior do RS",
        fontes: "HSVP Passo Fundo, UPF, Atitus Educação (atitus.edu.br), AMRIGS",
        timeline2020_2026: buildTimeline([
          ["2020", "AMRIGS (HSVP) / UPF", "Dezenas de vagas PRM + Multi", "Pool AMRIGS", "Alta Norte-RS", "~100% principais AD", "Polo regional de alta complexidade"],
          ["2021", "AMRIGS (HSVP) / UPF", "AD + R+ Passo Fundo", "Pool AMRIGS", "Alta Norte-RS", "~100%", "Forte atuação em Cardiologia e Trauma"],
          ["2022", "AMRIGS / Atitus / UPF", "Expansão acadêmica", "Pool AMRIGS", "Crescente", "~100%", "Integração Atitus/Medcel nos cenários clínicos"],
          ["2023", "AMRIGS (HSVP) / UPF", "AD + R+ consolidados", "Pool AMRIGS", "Crescente", "~100%", "Uso de gestão digital de internato e residência"],
          ["2024", "AMRIGS (HSVP) / UPF", "~45–70 vagas méd.", "Pool AMRIGS", "Alta", "Ocupação plena", "Forte procura para Anestesio e Ortopedia"],
          ["2025", "AMRIGS (HSVP) / UPF", "~45–70 vagas méd.", "Pool AMRIGS", "Alta", "Ocupação plena", "Manutenção de R+ Cardiovascular e UTI"],
          ["2026", "AMRIGS (HSVP) / Atitus / UPF", "~45–70 vagas méd.", "Pool AMRIGS (51,5k)", "Referência interior RS", "Ocupação plena", "Consolidação do hub Passo Fundo (HSVP + UPF + Atitus)"]
        ])
      },
      {
        id: "unisa_sp",
        name: "UNISA — Universidade Santo Amaro (Hospital Geral do Grajaú / São Paulo — SP)",
        shortName: "UNISA (São Paulo)",
        category: "privada_filantropica",
        statusPRM: "PRM CNRM Ativo (COREME UNISA / Grajaú)",
        region: "Sudeste",
        uf: "SP",
        bancaAtual: "COREME UNISA / Seleção Própria & Conveniadas",
        bancasHistorico: "Editais próprios COREME UNISA com forte atuação no Hospital Geral do Grajaú e Zona Sul de São Paulo (2020–2026)",
        modeloProva: "Prova objetiva teórica cobrindo as 5 grandes áreas médicas, Políticas do SUS e Ética Médica + arguição/análise curricular",
        segundaFase: "Avaliação curricular e entrevista pela COREME/UNISA",
        tendenciaQuestoes: "Clínica Médica hospitalar, urgência de pronto-socorro periférico/terciário, saúde coletiva e casos cirúrgicos/obstétricos.",
        especialidadesTop: "Clínica Médica, Cirurgia Geral, Pediatria, Ginecologia e Obstetrícia e Medicina de Família",
        ocupacaoResumo: "Histórico tradicional de residência médica na Zona Sul de SP ligado ao Hospital Geral do Grajaú com ocupação consistente",
        vagasRecentes: "~40–65 vagas anuais (faixa histórica SP)",
        inscritosRecentes: "N/D público unificado",
        concorrenciaRecente: "Moderada/Alta na capital SP",
        fontes: "Portal UNISA (unisa.br), COREME UNISA, Estratégia MED",
        timeline2020_2026: buildTimeline([
          ["2020", "COREME UNISA", "Programas AD + R+ Grajaú", "N/D público", "Moderada/Alta SP", "Alta ocupação", "Editais presenciais na Zona Sul de SP"],
          ["2021", "COREME UNISA", "Programas AD + R+", "N/D público", "Moderada/Alta", "Alta ocupação", "Forte demanda assistencial no Grajaú"],
          ["2022", "COREME UNISA", "Vagas CNRM ativas", "N/D público", "Alta em CM/Ped/GO", "Alta ocupação", "Adequação à CNRM nº 17/2022"],
          ["2023", "COREME UNISA", "Vagas anuais SP", "N/D público", "Alta", "Boa ocupação", "Integração SUS e rede própria"],
          ["2024", "COREME UNISA", "~40–65 vagas", "N/D público", "Alta capital SP", "Quase 100%", "Prova objetiva + entrevista/currículo"],
          ["2025", "COREME UNISA", "~40–65 vagas", "N/D público", "Alta capital SP", "Quase 100%", "Manutenção de programas tradicionais AD"],
          ["2026", "COREME UNISA", "~40–65 vagas", "N/D público", "Alta capital SP", "Ocupação consolidada", "Ciclo 2026/27 ativo na capital paulista"]
        ])
      },
      {
        id: "sao_camilo_sp",
        name: "Centro Universitário São Camilo (Rede de Hospitais São Camilo — São Paulo / SP)",
        shortName: "São Camilo (SP)",
        category: "privada_filantropica",
        statusPRM: "PRM CNRM Ativo (COREME São Camilo)",
        region: "Sudeste",
        uf: "SP",
        bancaAtual: "COREME São Camilo (Seleção Própria)",
        bancasHistorico: "Editais próprios regulares + editais complementares de vagas remanescentes/2ª entrada da COREME São Camilo (2020–2026)",
        modeloProva: "Prova objetiva nas 5 grandes áreas (AD) ou área básica (R+) + avaliação curricular/entrevista",
        segundaFase: "Análise curricular e entrevista institucional na rede São Camilo (Pompeia, Santana, Ipiranga)",
        tendenciaQuestoes: "Medicina interna de alta complexidade, anestesiologia, radiologia e oncologia/hematologia nos hospitais da rede.",
        especialidadesTop: "Anestesiologia, Radiologia, Clínica Médica, Cirurgia Geral e R+ (Geriatria, Oncologia, Mastologia, Hematologia)",
        ocupacaoResumo: "Alta ocupação em Acesso Direto na capital SP com flexibilidade documentada de editais complementares para 2ª entrada (setembro/CNRM)",
        vagasRecentes: "~45–70 vagas anuais (AD + R+)",
        inscritosRecentes: "N/D público unificado",
        concorrenciaRecente: "Alta (Anestesio, Radio, CM) na capital SP",
        fontes: "Portal São Camilo SP (saocamilo-sp.br), Estratégia MED",
        timeline2020_2026: buildTimeline([
          ["2020", "COREME São Camilo", "AD + R+ Pompeia/Santana/Ipiranga", "N/D público", "Alta SP", "~100% AD", "Três unidades hospitalares na capital"],
          ["2021", "COREME São Camilo", "AD + R+ + R+ Onco/Hema", "N/D público", "Alta SP", "~100% AD", "Expansão de subespecialidades clínicas"],
          ["2022", "COREME São Camilo", "AD + R+", "N/D público", "Alta SP", "~100% AD", "Adequação às regras CNRM nº 17/2022"],
          ["2023", "COREME São Camilo", "Editais regulares + remanescentes", "N/D público", "Alta SP", "Alta ocupação", "Chamadas complementares reduzem vacância"],
          ["2024", "COREME São Camilo", "~45–70 vagas", "N/D público", "Alta capital SP", "~100% AD", "Destaque para Anestesiologia e Radiologia"],
          ["2025", "COREME São Camilo", "~45–70 vagas", "N/D público", "Alta capital SP", "~100% AD", "Editais complementares alinhados à 2ª entrada CNRM"],
          ["2026", "COREME São Camilo", "~45–70 vagas", "N/D público", "Alta capital SP", "Ocupação integral AD", "Ciclo 2026/27 ativo na rede São Camilo SP"]
        ])
      },
      {
        id: "unimes_santos_sp",
        name: "UNIMES — Universidade Metropolitana de Santos (Baixada Santista — Santos / SP)",
        shortName: "UNIMES (Santos)",
        category: "privada_filantropica",
        statusPRM: "PRM CNRM Ativo / Rede Baixada Santista",
        region: "Sudeste",
        uf: "SP",
        bancaAtual: "COREME UNIMES / Rede Municipal e Hospitalar de Santos",
        bancasHistorico: "Atuação integrada às policlínicas, hospitais conveniados e rede SUS da Baixada Santista (2020–2026)",
        modeloProva: "Prova objetiva nas grandes áreas médicas + análise curricular conforme edital institucional/parceiros de Santos",
        segundaFase: "Avaliação curricular e entrevistas regionais",
        tendenciaQuestoes: "Clínica médica, saúde da família, urgências hospitalares e ginecologia/obstetrícia de média e alta complexidade no litoral paulista.",
        especialidadesTop: "Clínica Médica, Cirurgia Geral, Pediatria, GO e Medicina de Família e Comunidade",
        ocupacaoResumo: "Referência histórica de ensino médico na Baixada Santista conectando internato e residência aos equipamentos de saúde de Santos",
        vagasRecentes: "Vagas regionais na Baixada Santista",
        inscritosRecentes: "N/D público unificado",
        concorrenciaRecente: "Moderada/Alta no litoral de SP",
        fontes: "Portal UNIMES (unimes.br), SMS-Santos, CNRM/MEC",
        timeline2020_2026: buildTimeline([
          ["2020", "COREME UNIMES / Santos", "Rede Santos/Litoral SP", "N/D público", "Moderada/Alta", "Boa ocupação", "Policlínicas e hospitais da Baixada Santista"],
          ["2021", "COREME UNIMES / Santos", "Rede Santos", "N/D público", "Moderada/Alta", "Boa ocupação", "Forte participação no SUS regional"],
          ["2022", "COREME UNIMES / Santos", "Vagas AD/SUS", "N/D público", "Crescente", "Alta ocupação", "Alinhamento CNRM nº 17/2022"],
          ["2023", "COREME UNIMES / Santos", "Rede Baixada Santista", "N/D público", "Crescente", "Alta ocupação", "Expansão ambulatorial e cirúrgica"],
          ["2024", "COREME UNIMES / Santos", "Vagas anuais", "N/D público", "Moderada/Alta", "Alta ocupação", "Demanda regional consolidada"],
          ["2025", "COREME UNIMES / Santos", "Vagas anuais", "N/D público", "Moderada/Alta", "Alta ocupação", "Integração hospitalar em Santos"],
          ["2026", "COREME UNIMES / Santos", "Rede Santos 2026/27", "N/D público", "Alta no litoral SP", "Ocupação consolidada", "Atuação contínua na Baixada Santista"]
        ])
      },
      {
        id: "unifaj_unifadra_sp",
        name: "UniFAJ (Jaguariúna / prova Extrema-MG) & Unifadra (Dracena — SP)",
        shortName: "UniFAJ & Unifadra (SP/MG)",
        category: "privada_filantropica",
        statusPRM: "Graduação / Campo Prático & Parcerias SMS",
        region: "Sudeste",
        uf: "SP",
        bancaAtual: "Vestibulares Próprios (UniFAJ/UniMAX; Extrema-MG apenas local de prova) + Parcerias SUS regionais",
        bancasHistorico: "Cursos médicos de graduação sediados em Jaguariúna/SP (UniFAJ — aplicando provas em Extrema/MG) e Dracena/SP (Unifadra/Fundec) vinculados a campos práticos e redes municipais locais (2020–2026)",
        modeloProva: "Processos seletivos próprios de ingresso na graduação (UniFAJ/Unifadra); para residência médica pós-formatura, egressos disputam SUS-SP, FAMEMA, UNICAMP, PSU-MG e ENARE",
        segundaFase: "Não aplicável a PRM autônomo consolidado (unidades de graduação/campo prático)",
        tendenciaQuestoes: "Formação generalista orientada para APS, urgência municipal e preparação para provas paulistas/mineiras de acesso direto.",
        especialidadesTop: "Campos práticos generalistas (Atenção Básica, Clínica Médica e Urgência regional em Jaguariúna/Dracena)",
        ocupacaoResumo: "Registro transparente do mapa nacional: Extrema (MG) atua especificamente como polo de aplicação de prova da UniFAJ (cujo curso fica em Jaguariúna/SP), enquanto Unifadra cobre o oeste paulista em Dracena",
        vagasRecentes: "Campus graduação / campos SUS (sem PRM nacional próprio divulgado)",
        inscritosRecentes: "N/D PRM próprio",
        concorrenciaRecente: "Via SUS-SP / UNICAMP / ENARE",
        fontes: "Portal UniFAJ, Unifadra/Fundec Dracena, levantamento nacional de escolas médicas",
        timeline2020_2026: buildTimeline([
          ["2020", "UniFAJ / Unifadra", "Graduação e campos SUS", "N/D PRM", "Integração SUS-SP", "Estruturação clínica", "Consolidação de cursos em Jaguariúna e Dracena"],
          ["2021", "UniFAJ / Unifadra", "Campos práticos locais", "N/D PRM", "Regional SP/Sul-MG", "Estágios municipais", "Parcerias assistenciais com SMSs"],
          ["2022", "UniFAJ / Unifadra", "Internato regional", "N/D PRM", "Preparo acesso direto", "Foco SUS regional", "Extrema/MG utilizada como ponto de prova UniFAJ"],
          ["2023", "UniFAJ / Unifadra", "Expansão hospital-escola", "N/D PRM", "Forte aderência SP", "Campos completos", "Formação de turmas integradas às DCNs"],
          ["2024", "UniFAJ / Unifadra", "Graduação / SMS", "N/D PRM", "Egressos no SUS-SP", "Atuação municipal", "Direcionamento de egressos ao SUS-SP e ENARE"],
          ["2025", "UniFAJ / Unifadra", "Graduação / SMS", "N/D PRM", "Egressos no SUS-SP", "Atuação municipal", "Alinhamento à matriz ENAMED"],
          ["2026", "UniFAJ / Unifadra", "Polos Jaguariúna & Dracena", "N/D PRM", "Foco ENAMED/SUS-SP", "Mapeado com ressalva", "Identificação exata sede Jaguariúna vs. prova Extrema-MG"]
        ])
      },
      {
        id: "bahiana_salvador_ba",
        name: "Escola Bahiana de Medicina e Saúde Pública (EBMSP — Salvador / BA)",
        shortName: "Bahiana (Salvador)",
        category: "privada_filantropica",
        statusPRM: "PRM CNRM Ativo (Integrada SUS-BA / Strix)",
        region: "Nordeste",
        uf: "BA",
        bancaAtual: "SUS-BA / ABAEM (Strix Educação)",
        bancasHistorico: "Integração histórica de programas e hospitais conveniados da Bahiana ao processo unificado estadual SUS-BA (Strix Educação, 2020–2026)",
        modeloProva: "Prova escrita única Strix Educação (situações-problema combinando múltipla escolha + resposta curta objetiva)",
        segundaFase: "Classificação direta na prova escrita SUS-BA com escolha hospitalar",
        tendenciaQuestoes: "Situações clínicas com resposta curta de Clínica Médica, Cirurgia, Pediatria, GO, Dermatologia e Psiquiatria.",
        especialidadesTop: "Dermatologia, Psiquiatria, Ginecologia e Obstetrícia, Clínica Médica e Cirurgia Geral (polo Salvador SUS-BA)",
        ocupacaoResumo: "Instituição privada filantrópica de referência em Salvador integrada ao SUS-BA, registrando ocupação plena e alta nota de corte em 2026/27 (bloco BA: 13,56 c/v)",
        vagasRecentes: "Integrada ao bloco SUS-BA (477 vagas)",
        inscritosRecentes: "Pool SUS-BA (6.467 homologados)",
        concorrenciaRecente: "13,56 c/v (média bloco BA; Dermato/Psiq topo)",
        fontes: "EBMSP (bahiana.edu.br), Strix Educação / SUS-BA, Grupo MedCof",
        timeline2020_2026: buildTimeline([
          ["2020", "SUS-BA (Strix) / EBMSP", "Polo Salvador SUS-BA", "Pool SUS-BA", "Alta na capital BA", "~100% Salvador", "Tradição baiana em situações-problema"],
          ["2021", "SUS-BA (Strix) / EBMSP", "Polo Salvador SUS-BA", "Pool SUS-BA", "Alta na capital BA", "~100% Salvador", "Integração hospitalar com rede filantrópica BA"],
          ["2022", "SUS-BA (Strix) / EBMSP", "Polo Salvador SUS-BA", "Pool SUS-BA", "Alta", "~100% Salvador", "Forte concorrência em Dermato e Psiquiatria"],
          ["2023", "SUS-BA (Strix) / EBMSP", "Bloco 862 vagas", "Pool 3.951", "4,6 c/v (bloco)", "~100% Salvador", "Último ano antes de migração parcial ao ENARE"],
          ["2024", "SUS-BA (Strix) / EBMSP", "Bloco ~700+", "Pool ~4.800+", "6,8 c/v (bloco)", "~100% Salvador", "Concentração de demanda no SUS-BA"],
          ["2025", "SUS-BA (Strix) / EBMSP", "Bloco ~550+", "Pool ~5.700+", "~10 c/v (bloco)", "~100% Salvador", "Elevação expressiva das notas de corte na Bahia"],
          ["2026", "SUS-BA (Strix) / EBMSP", "Bloco 477 vagas", "Pool 6.467", "13,56 c/v (bloco)", "Ocupação plena", "Salto histórico de concorrência no bloco SUS-BA"]
        ])
      },
      {
        id: "imepac_zarns_rede",
        name: "IMEPAC (Araguari/Catalão), Rede Zarns (Salvador/Itumbiara/Pouso Alegre) & UNIMAIS (Inhumas)",
        shortName: "IMEPAC / Zarns / UNIMAIS",
        category: "privada_filantropica",
        statusPRM: "Hosp. Univ. HUSF / Parcerias & Graduação",
        region: "Sudeste",
        uf: "MG",
        bancaAtual: "Vestibular / Gestão Acadêmica Própria + Parcerias Hospitalares (HUSF / SUS locais)",
        bancasHistorico: "Complexo IMEPAC (Araguari-MG com Hospital Universitário Sagrada Família — HUSF, e Catalão-GO), Rede Zarns (Salvador-BA, Itumbiara-GO e Pouso Alegre-MG) e UNIMAIS (Inhumas-GO) em expansão 2020–2026",
        modeloProva: "Cursos estruturados para internato e simulados no padrão acesso direto (PSU-MG, PSU-GO, SUS-BA e ENARE); parcerias hospitalares locais via COREME/SMS onde credenciadas",
        segundaFase: "Concepção voltada ao portfólio prático e currículo médico regional",
        tendenciaQuestoes: "Atenção Primária, Clínica Médica, Cirurgia e urgências hospitalares em polos médios do Triângulo Mineiro, Sul de MG, Goiás e Bahia.",
        especialidadesTop: "Clínica Médica, Cirurgia Geral, Pediatria e Saúde da Família (cenários HUSF e redes regionais)",
        ocupacaoResumo: "Mapeamento transparente dos polos MG/GO/BA de rápida expansão de ensino médico privado com integração progressiva a hospitais-escola regionais",
        vagasRecentes: "Cenários HUSF / parcerias locais (em expansão)",
        inscritosRecentes: "N/D PRM nacional unificado",
        concorrenciaRecente: "Via PSU-MG / PSU-GO / SUS-BA / ENARE",
        fontes: "Portal IMEPAC (imepac.edu.br), Rede Zarns, UNIMAIS",
        timeline2020_2026: buildTimeline([
          ["2020", "IMEPAC / HUSF & Locais", "Polos MG/GO/BA", "N/D PRM", "Integração regional", "Estruturação HUSF", "Expansão do Hospital Universitário Sagrada Família"],
          ["2021", "IMEPAC / Zarns / Locais", "Campos de internato", "N/D PRM", "Integração PSU-MG/GO", "Campos clínicos", "Ampliação de leitos conveniados no Triângulo/GO"],
          ["2022", "IMEPAC / Zarns / UNIMAIS", "Polos em consolidação", "N/D PRM", "Foco acesso direto", "Preceptoria regional", "Consolidação das marcas Zarns e UNIMAIS"],
          ["2023", "IMEPAC / Zarns / UNIMAIS", "Simulados & parcerias", "N/D PRM", "Egressos PSU/ENARE", "Campos ativos", "Uso de plataformas digitais de gestão de internato"],
          ["2024", "IMEPAC / Zarns / UNIMAIS", "6 cidades mapeadas", "N/D PRM", "Foco ENARE/estaduais", "Atuação regional", "Ampliação em Araguari, Catalão, Itumbiara e Pouso Alegre"],
          ["2025", "IMEPAC / Zarns / UNIMAIS", "6 cidades mapeadas", "N/D PRM", "Foco ENAMED/PSU", "Atuação regional", "Preparo integrado às matrizes de residência"],
          ["2026", "IMEPAC / Zarns / UNIMAIS", "Rede MG/GO/BA", "N/D PRM", "Acesso via estaduais/ENARE", "Mapeado no Brasil", "Cobertura geográfica integral dos 6 municípios"]
        ])
      },
      {
        id: "uninassau_asces_ne",
        name: "UNINASSAU (Caruaru/Barreiras/Cacoal), ASCES-UNITA & IES N/NE (UNIFAMETRO, UNESULBAHIA, UNIFAAHF, UniFacema)",
        shortName: "UNINASSAU / ASCES / IES N-NE",
        category: "privada_filantropica",
        statusPRM: "Parcerias Hospitalares / Campo Prático & SMS",
        region: "Nordeste",
        uf: "PE",
        bancaAtual: "Parcerias COREME / SES Estaduais (SES-PE, SUS-BA, ENARE) + Processos Próprios Acadêmicos",
        bancasHistorico: "Instituições privadas e comunitárias do Nordeste e Norte: ASCES-UNITA e UNINASSAU (Caruaru-PE), UNINASSAU (Barreiras-BA e Cacoal-RO), UNESULBAHIA (Eunápolis-BA), UNIFAAHF (Luís Eduardo Magalhães-BA), UNIFAMETRO (Fortaleza-CE) e UniFacema (Caxias-MA)",
        modeloProva: "Egressos e cenários hospitalares conveniados integram os grandes exames regionais/nacionais (SES-PE/IAUPE, SUS-BA/Strix e ENARE) ou editais municipais parceiros",
        segundaFase: "Avaliação curricular / etapas conforme o certame estadual ou nacional aderente",
        tendenciaQuestoes: "Medicina de urgência interiorana, APS, ginecologia/obstetrícia, pediatria e doenças infecciosas regionais.",
        especialidadesTop: "Clínica Médica, Cirurgia Geral, Pediatria, MFC e GO (fluxo regional N–NE)",
        ocupacaoResumo: "Mapeamento completo das faculdades médicas de polos estratégicos do interior (Agreste-PE, Extremo Sul/Oeste da BA, Leste Maranhense, Fortaleza-CE e Cacoal-RO)",
        vagasRecentes: "Cenários SUS-BA / SES-PE / ENARE",
        inscritosRecentes: "Pools estaduais / N/D isolado",
        concorrenciaRecente: "Alta no eixo Caruaru/PE e Fortaleza/CE",
        fontes: "UNINASSAU, ASCES-UNITA, UNIFAMETRO, UNESULBAHIA, UNIFAAHF, UniFacema",
        timeline2020_2026: buildTimeline([
          ["2020", "IES Regionais / SES", "7 polos N–NE", "Pools estaduais", "Moderada/Alta", "Campos hospitalares", "Articulação com hospitais regionais SUS"],
          ["2021", "IES Regionais / SES", "Polos Agreste/Oeste BA", "Pools estaduais", "Crescente", "Fortalecimento APS", "Expansão de vagas médicas no interior"],
          ["2022", "IES / Parcerias SUS", "Campos Caruaru/LEM/Caxias", "Pools estaduais", "Crescente", "Integração internato", "Consolidação de preceptoria municipal"],
          ["2023", "IES / SES-PE / SUS-BA / ENARE", "Articulação regional", "Pools estaduais", "Crescente", "Uso crescente ENARE", "Migração parcial de vagas N–NE ao ENARE"],
          ["2024", "IES / Editais Regionais", "7 municípios mapeados", "Pools estaduais", "Alta PE/BA/CE", "Aderência regional", "Destaque Caruaru (Hosp. Regional Agreste) e Fortaleza"],
          ["2025", "IES / Editais Regionais", "7 municípios mapeados", "Pools estaduais", "Alta PE/BA/CE", "Aderência regional", "Preparo intensivo para SES-PE, SUS-BA e ENARE"],
          ["2026", "IES N–NE / ENAMED", "Cobertura 5 estados", "Pools estaduais", "Forte demanda regional", "Integrado ao mapa", "Mapeamento integral de todas as unidades solicitadas"]
        ])
      },
      {
        id: "unit_se_pe",
        name: "UNIT — Universidade Tiradentes (Aracaju/Estância — SE & Goiana — PE)",
        shortName: "UNIT (SE / Goiana-PE)",
        category: "privada_filantropica",
        statusPRM: "Parcerias COREME / Rede Conveniada SE-PE",
        region: "Nordeste",
        uf: "SE",
        bancaAtual: "Parcerias Hospitalares SE-PE / ENARE & SES-PE",
        bancasHistorico: "Grupo Tiradentes (UNIT Sergipe — Aracaju e Estância; e Campus Goiana — PE) atuando com preceptoria médica e hospitais conveniados entre 2020 e 2026",
        modeloProva: "Inserção de residentes e egressos via redes conveniadas (SES-PE, SES-SE/HUs e ENARE) com provas objetivas nas 5 grandes áreas e avaliação curricular",
        segundaFase: "Avaliação curricular conforme hospital conveniado",
        tendenciaQuestoes: "Clínica médica, saúde materno-infantil, saúde da família e urgências médicas na Zona da Mata/Litoral de SE e PE.",
        especialidadesTop: "Clínica Médica, Pediatria, Ginecologia e Obstetrícia e MFC",
        ocupacaoResumo: "Principal grupo educacional privado de Sergipe expandido para Estância (SE) e Goiana (Polo Automotivo/Mata Norte de PE)",
        vagasRecentes: "Cenários conveniados SE / PE",
        inscritosRecentes: "Pools SE / SES-PE / ENARE",
        concorrenciaRecente: "Moderada/Alta em Aracaju e Mata Norte PE",
        fontes: "Portal UNIT (unit.br), SES-PE, HU-UFS / ENARE",
        timeline2020_2026: buildTimeline([
          ["2020", "UNIT / Redes SE-PE", "Aracaju / Estância / Goiana", "N/D isolado", "Moderada", "Integração SUS local", "Preceptoria hospitalar em SE e PE"],
          ["2021", "UNIT / Redes SE-PE", "Campos hospitalares", "N/D isolado", "Moderada/Crescente", "Boa absorção", "Cooperação clínica em unidades regionais"],
          ["2022", "UNIT / Parcerias COREME", "Polos SE e Goiana", "Pools regionais", "Crescente", "Consolidação", "Adequação às metas CNRM"],
          ["2023", "UNIT / ENARE & SES-PE", "Redes SE-PE", "Pools regionais", "Crescente", "Alta em Aracaju", "Forte participação de egressos no ENARE"],
          ["2024", "UNIT / ENARE & SES-PE", "3 polos mapeados", "Pools regionais", "Alta em Aracaju/PE", "Consolidação", "Expansão do campus Goiana na Mata Norte PE"],
          ["2025", "UNIT / ENARE & SES-PE", "3 polos mapeados", "Pools regionais", "Alta em Aracaju/PE", "Consolidação", "Integração com hospitais de médio/grande porte"],
          ["2026", "UNIT / ENAMED-SES-PE", "Aracaju, Estância e Goiana", "Pools regionais", "Alta no eixo SE-PE", "Integrado ao mapa", "Três unidades georreferenciadas no Nordeste"]
        ])
      },
      {
        id: "unirg_gurupi_to",
        name: "Universidade de Gurupi — UnirG & SMS-Gurupi (Gurupi / TO)",
        shortName: "UnirG (Gurupi)",
        category: "municipal",
        statusPRM: "PRM CNRM Ativo (UnirG / SMS-Gurupi)",
        region: "Norte",
        uf: "TO",
        bancaAtual: "Comissão Própria UnirG / Prefeitura de Gurupi",
        bancasHistorico: "Editais municipais-universitários próprios UnirG + SMS-Gurupi (foco consolidado em MFC, 2020–2026)",
        modeloProva: "Prova Objetiva teórica presencial + Arguição / Análise Curricular pela banca UnirG",
        segundaFase: "Arguição e análise de currículo UnirG",
        tendenciaQuestoes: "Atenção Primária à Saúde, Medicina de Família e Comunidade, Clínica Ambulatorial e Políticas do SUS no sul do Tocantins.",
        especialidadesTop: "Medicina de Família e Comunidade (com bolsa federal + substancial bolsa-auxílio municipal atraindo candidatos de todo o país)",
        ocupacaoResumo: "Instituição municipal tocantinense referência de interiorização no Norte, com alta procura em MFC devido à complementação salarial municipal",
        vagasRecentes: "Vagas anuais MFC (bolsa MEC + auxílio municipal)",
        inscritosRecentes: "N/D público unificado",
        concorrenciaRecente: "Acima da média regional em MFC (por bolsa extra)",
        fontes: "Portal UnirG (unirg.edu.br), Prefeitura de Gurupi",
        timeline2020_2026: buildTimeline([
          ["2020", "COREME UnirG", "Vagas MFC Gurupi", "N/D público", "Moderada", "Fixação sul do TO", "Parceria instituição municipal e SMS-Gurupi"],
          ["2021", "COREME UnirG", "Vagas MFC Gurupi", "N/D público", "Moderada/Alta", "Boa ocupação", "Incentivo financeiro municipal adicional"],
          ["2022", "COREME UnirG", "Vagas MFC Gurupi", "N/D público", "Crescente", "Alta ocupação MFC", "Atração interestadual de recém-formados"],
          ["2023", "COREME UnirG", "Editais UnirG PRM", "N/D público", "Alta em MFC Norte", "Quase 100%", "Consolidação de campo em UBSs de Gurupi"],
          ["2024", "COREME UnirG", "Editais UnirG PRM", "N/D público", "Alta em MFC Norte", "Quase 100%", "Prova objetiva + arguição de currículo"],
          ["2025", "COREME UnirG", "Editais UnirG PRM", "N/D público", "Forte procura MFC", "Ocupação elevada", "Complementação municipal mantém alta atração"],
          ["2026", "COREME UnirG", "Edital MFC 2026/27", "N/D público", "Forte procura nacional", "Referência Norte MFC", "Modelo bem-sucedido de fixação médica municipal"]
        ])
      },
      {
        id: "comunitarias_sc",
        name: "Universidades Comunitárias de SC (UNESC Criciúma, UNIVALI Itajaí, UNOCHAPECÓ Chapecó & UNIVILLE Joinville)",
        shortName: "Comunitárias SC (UNESC/UNIVALI...)",
        category: "privada_filantropica",
        statusPRM: "PRM CNRM Ativo (ACM / Redes Municipais SC)",
        region: "Sul",
        uf: "SC",
        bancaAtual: "Parcerias ACM / AMRIGS (FUNDATEC), ACAFE & COREMEs Municipais/Hospitalares de SC",
        bancasHistorico: "Rede universitária comunitária catarinense atuando com secretarias municipais e hospitais de referência (Criciúma, Itajaí, Chapecó e Joinville, 2020–2026)",
        modeloProva: "Provas objetivas via AMRIGS/ACM ou editais estaduais SES-SC/ACAFE + análise curricular institucional",
        segundaFase: "Análise curricular pelas COREMEs regionais de SC",
        tendenciaQuestoes: "Medicina de Família e Comunidade, Pediatria, GO, Clínica Médica e Cirurgia nas redes públicas de médio/grande porte de Santa Catarina.",
        especialidadesTop: "MFC (UNESC/Criciúma com bolsa municipal extra), Pediatria, GO, Clínica Médica e Cirurgia Geral",
        ocupacaoResumo: "Quatro polos comunitários fundamentais fora da capital Florianópolis (Sul, Litoral, Oeste e Norte de SC), destacando-se Criciúma (UNESC + SMS) pela alta atratividade em MFC, Pediatria e GO",
        vagasRecentes: "Dezenas de vagas somadas nas 4 macrorregiões SC",
        inscritosRecentes: "Pool ACM/AMRIGS + editais locais",
        concorrenciaRecente: "Alta no eixo Litoral/Norte/Sul de SC",
        fontes: "UNESC (unesc.net), UNIVALI, UNOCHAPECÓ, UNIVILLE, ACM",
        timeline2020_2026: buildTimeline([
          ["2020", "ACM / AMRIGS / ACAFE", "4 polos comunitários SC", "Pools SC", "Moderada/Alta", "Boa ocupação", "Integração com hospitais regionais de SC"],
          ["2021", "ACM / AMRIGS / ACAFE", "4 polos comunitários SC", "Pools SC", "Crescente", "Forte em Joinville/Itajaí", "Expansão de MFC em Criciúma e Chapecó"],
          ["2022", "ACM / AMRIGS / Locais", "Criciúma, Itajaí, Chapecó, Joinville", "Pools SC", "Crescente", "Alta em MFC Criciúma", "Parceria UNESC + SMS-Criciúma com bolsa extra"],
          ["2023", "ACM / AMRIGS / Locais", "Programas AD + APS", "Pools SC", "Alta nas 4 regiões", "Quase 100%", "Adequação às resoluções CNRM"],
          ["2024", "ACM / AMRIGS / Locais", "Programas SC", "Pools SC (34k AMRIGS)", "Alta disputa SC", "Quase 100%", "Fortalecimento do Hospital Regional do Oeste (Chapecó)"],
          ["2025", "ACM / AMRIGS / ACAFE", "Programas SC", "Pools SC (44k AMRIGS)", "Alta disputa SC", "Ocupação consolidada", "Consolidação de Itajaí (UNIVALI) e Joinville (UNIVILLE)"],
          ["2026", "ACM / AMRIGS / COREMEs", "4 cidades mapeadas SC", "Pools SC (51,5k)", "Alta em todo estado", "Ocupação plena", "Cobertura completa dos 4 polos comunitários de SC"]
        ])
      },
      {
        id: "uniceub_faciso_co",
        name: "UniCEUB (Brasília — DF) & FACISO (Sinop — MT)",
        shortName: "UniCEUB (DF) & FACISO (MT)",
        category: "privada_filantropica",
        statusPRM: "Graduação / Campo Prático & Integração Rede SUS",
        region: "Centro-Oeste",
        uf: "DF",
        bancaAtual: "Processos Acadêmicos Próprios / Integração com SES-DF, ENARE e Hospitais MT",
        bancasHistorico: "UniCEUB (Centro Universitário de Brasília, tradição clínica no DF) e FACISO (Sinop, norte de Mato Grosso) operando campos de prática na rede SUS (2020–2026)",
        modeloProva: "Cursos voltados à graduação e campos de internato alinhados ao modelo cognitivo da SES-DF (IADES), ENARE e exames de acesso direto",
        segundaFase: "Curricular quando integrados aos certames públicos conveniados",
        tendenciaQuestoes: "Clínica Médica, Atenção Primária e Urgência/Emergência (DF e norte do Mato Grosso).",
        especialidadesTop: "Clínica Médica, MFC, Pediatria e Urgência (eixo DF e Nortão-MT)",
        ocupacaoResumo: "Registro transparente: UniCEUB destaca-se na formação de egressos competitivos no DF (SES-DF / HUB-UnB / HSL), enquanto FACISO consolida o ensino médico no norte de MT",
        vagasRecentes: "Cenários conveniados DF / MT (graduação)",
        inscritosRecentes: "N/D PRM autônomo",
        concorrenciaRecente: "Via SES-DF / ENARE",
        fontes: "Portal UniCEUB, FACISO Sinop, Levantamento Nacional IES",
        timeline2020_2026: buildTimeline([
          ["2020", "UniCEUB / SES-DF & MT", "Campos DF e Sinop", "N/D PRM próprio", "Foco SES-DF/ENARE", "Convênios hospitalares", "Atuação em hospitais regionais DF e MT"],
          ["2021", "UniCEUB / FACISO", "Campos de internato", "N/D PRM próprio", "Crescente", "Integração APS/UPA", "Consolidação clínica no Centro-Oeste"],
          ["2022", "UniCEUB / FACISO", "Egressos SES-DF/ENARE", "N/D PRM próprio", "Forte no DF", "Campos ativos", "Alinhamento pedagógico com provas objetivas"],
          ["2023", "UniCEUB / FACISO", "Redes conveniadas CO", "N/D PRM próprio", "Forte no DF", "Expansão Sinop", "Crescimento assistencial no norte mato-grossense"],
          ["2024", "UniCEUB / FACISO", "Polos Brasília & Sinop", "N/D PRM próprio", "Via IADES / ENARE", "Atuação contínua", "Integração ao ecossistema de saúde CO"],
          ["2025", "UniCEUB / FACISO", "Polos Brasília & Sinop", "N/D PRM próprio", "Via IADES / ENARE", "Atuação contínua", "Direcionamento à matriz ENAMED"],
          ["2026", "UniCEUB / FACISO", "DF e Norte MT", "N/D PRM próprio", "ENAMED / SES-DF", "Mapeado com status claro", "Transparência quanto ao vínculo de graduação/campo SUS"]
        ])
      },
      {
        id: "santa_casa_maceio_al",
        name: "Santa Casa de Misericórdia de Maceió (SCMM — Maceió / AL)",
        shortName: "Santa Casa Maceió (AL)",
        category: "privada_filantropica",
        statusPRM: "PRM CNRM Ativo (CONSESP)",
        region: "Nordeste",
        uf: "AL",
        bancaAtual: "CONSESP",
        bancasHistorico: "Seleção institucional consolidada via banca CONSESP (2020–2026)",
        modeloProva: "Prova Objetiva de múltipla escolha nas 5 grandes áreas (Acesso Direto) e por especialidade (Pré-Requisito)",
        segundaFase: "Classificação objetiva e comprovação documental / pré-requisito RQE conforme edital",
        tendenciaQuestoes: "Clínica Médica hospitalar, Cirurgia Geral, Cardiologia, Oncologia e urgências de referência alagoana.",
        especialidadesTop: "Cardiologia (R+), Clínica Médica, Cirurgia Geral, Anestesiologia e Ortopedia",
        ocupacaoResumo: "Principal processo seletivo filantrópico privado de Alagoas, operando paralelamente ao PSU-AL e ao HUPAA-UFAL (ENARE) com alta ocupação em Maceió",
        vagasRecentes: "~30–45 vagas anuais (AD + R+)",
        inscritosRecentes: "N/D público consolidado",
        concorrenciaRecente: "Alta em Alagoas (topo entre filantrópicas AL)",
        fontes: "Portal Santa Casa de Maceió (santacasademaceio.com.br), CONSESP, Estratégia MED",
        timeline2020_2026: buildTimeline([
          ["2020", "CONSESP / SCMM", "AD + R+ em Maceió", "N/D público", "Alta em AL", "Ocupação elevada", "Maior filantrópico médico de Alagoas"],
          ["2021", "CONSESP / SCMM", "AD + R+ em Maceió", "N/D público", "Alta em AL", "Ocupação elevada", "Edital anual publicado no 2º semestre"],
          ["2022", "CONSESP / SCMM", "AD + R+ em Maceió", "N/D público", "Crescente", "~100% principais AD", "Consolidação da banca CONSESP"],
          ["2023", "CONSESP / SCMM", "~30–40 vagas", "N/D público", "Alta AL", "~100% principais AD", "Adequação CNRM nº 17/2022"],
          ["2024", "CONSESP / SCMM", "~30–45 vagas", "N/D público", "Alta AL", "~100% principais AD", "Forte procura em Cardio, Anestesio e CG"],
          ["2025", "CONSESP / SCMM", "~30–45 vagas", "N/D público", "Alta AL", "Ocupação plena AD", "Exigência RQE nos pré-requisitos"],
          ["2026", "CONSESP / SCMM", "~30–45 vagas", "N/D público", "Referência filantrópica AL", "Ocupação plena AD", "Confirmação oficial de edital próprio AL pela CONSESP"]
        ])
      },
      {
        id: "emescam_vitoria_es",
        name: "EMESCAM / Hospital Santa Casa de Misericórdia de Vitória (Vitória / ES)",
        shortName: "EMESCAM / Sta Casa Vitória",
        category: "privada_filantropica",
        statusPRM: "PRM CNRM Ativo (COREME EMESCAM / HSCMV)",
        region: "Sudeste",
        uf: "ES",
        bancaAtual: "COREME EMESCAM (Editais Próprios / HSCMV)",
        bancasHistorico: "Seleção própria EMESCAM/HSCMV em Vitória (paralela à UNESC-Colatina no interior e ao HUCAM-UFES via ENARE, 2020–2026)",
        modeloProva: "Prova objetiva presencial + análise/arguição curricular para vagas de Acesso Direto e Pré-Requisito",
        segundaFase: "Avaliação curricular institucional pela COREME/EMESCAM",
        tendenciaQuestoes: "Clínica Médica, Anestesiologia, Dermatologia, Medicina Intensiva, GO e Cirurgia Geral na Grande Vitória.",
        especialidadesTop: "Dermatologia, Anestesiologia, Clínica Médica, Cirurgia Geral, GO e Medicina Intensiva",
        ocupacaoResumo: "Mais tradicional escola médica filantrópica do Espírito Santo; confirma oferta de PRM próprio na capital (e coexiste no estado com UNESC-Colatina)",
        vagasRecentes: "~40–60 vagas anuais (AD + R+)",
        inscritosRecentes: "N/D público consolidado",
        concorrenciaRecente: "Alta na Grande Vitória (ES)",
        fontes: "Portal EMESCAM (emescam.br), ResMedica, CNRM/MEC",
        timeline2020_2026: buildTimeline([
          ["2020", "COREME EMESCAM", "HSCMV Vitória (AD+R+)", "N/D público", "Alta ES", "~100% principais AD", "Referência histórica capixaba em PRM"],
          ["2021", "COREME EMESCAM", "HSCMV Vitória", "N/D público", "Alta ES", "Ocupação sólida", "Continuidade de edital próprio no ES"],
          ["2022", "COREME EMESCAM", "HSCMV Vitória", "N/D público", "Crescente", "Ocupação sólida", "Forte busca para Dermato e Anestesio"],
          ["2023", "COREME EMESCAM", "~40–55 vagas", "N/D público", "Alta ES", "Ocupação sólida", "Adequação CNRM nº 17/2022"],
          ["2024", "COREME EMESCAM", "~40–60 vagas", "N/D público", "Alta ES", "Alta ocupação", "Editais divulgados no portal do candidato EMESCAM"],
          ["2025", "COREME EMESCAM", "~40–60 vagas", "N/D público", "Alta ES", "Alta ocupação", "Paralelo ao HUCAM-UFES (ENARE) e UNESC-Colatina"],
          ["2026", "COREME EMESCAM", "~40–60 vagas", "N/D público", "Topo filantrópico ES", "Alta ocupação", "Nota: levantamento de ingresso graduação não confundido com PRM ativo"]
        ])
      },
      {
        id: "santa_casa_cg_ms",
        name: "Associação Beneficente Santa Casa de Campo Grande (Campo Grande / MS)",
        shortName: "Santa Casa Campo Grande",
        category: "privada_filantropica",
        statusPRM: "PRM CNRM Ativo (CONSESP / Própria)",
        region: "Centro-Oeste",
        uf: "MS",
        bancaAtual: "CONSESP / COREME Santa Casa CG",
        bancasHistorico: "Seleção própria com correalização frequente da CONSESP (aplicação em Campo Grande/Três Lagoas, 2020–2026)",
        modeloProva: "Prova Objetiva (fase única ou com análise curricular complementar conforme especialidade/ano) nas 5 grandes áreas (AD) e por especialidade (R+)",
        segundaFase: "Avaliação curricular / comprovação RQE quando aplicável em edital",
        tendenciaQuestoes: "Forte perfil em trauma, neurocirurgia, cirurgia cardiovascular, clínica médica e ortopedia em hospital terciário porta-aberta do MS.",
        especialidadesTop: "Neurocirurgia, Ortopedia e Traumatologia, Anestesiologia, Cirurgia Geral, Clínica Médica e Cardiologia/Cir. Cardiovascular",
        ocupacaoResumo: "Principal hospital filantrópico formador de especialistas de Mato Grosso do Sul (paralelo ao HUMAP-UFMS via ENARE)",
        vagasRecentes: "~45–70 vagas anuais (AD + R+)",
        inscritosRecentes: "N/D público consolidado",
        concorrenciaRecente: "Alta no eixo Centro-Oeste / MS",
        fontes: "Santa Casa Campo Grande, CONSESP, Estratégia MED",
        timeline2020_2026: buildTimeline([
          ["2020", "CONSESP / Santa Casa CG", "AD + R+ Campo Grande", "N/D público", "Alta no MS", "~100% principais áreas", "Maior complexo terciário de MS"],
          ["2021", "CONSESP / Santa Casa CG", "AD + R+ Campo Grande", "N/D público", "Alta no MS", "Ocupação elevada", "Provas em Campo Grande e polo estadual"],
          ["2022", "CONSESP / Santa Casa CG", "AD + R+", "N/D público", "Crescente", "Ocupação elevada", "Foco em especialidades cirúrgicas e trauma"],
          ["2023", "CONSESP / Santa Casa CG", "~45–65 vagas", "N/D público", "Alta MS", "Ocupação elevada", "Adequação CNRM nº 17/2022"],
          ["2024", "CONSESP / Santa Casa CG", "~45–70 vagas", "N/D público", "Alta MS", "Alta ocupação", "Alta demanda em Anestesio/Ortopedia/Neuro"],
          ["2025", "CONSESP / Santa Casa CG", "~45–70 vagas", "N/D público", "Alta MS", "Alta ocupação", "Coexiste com HUMAP-UFMS (ENARE)"],
          ["2026", "CONSESP / Santa Casa CG", "~45–70 vagas", "N/D público", "Referência MS", "Ocupação sólida", "Edital MS confirmado pela CONSESP"]
        ])
      },
      {
        id: "liga_cancer_rn",
        name: "Liga Contra o Câncer (LNRCC — Natal / RN)",
        shortName: "Liga Contra o Câncer (RN)",
        category: "privada_filantropica",
        statusPRM: "PRM CNRM Ativo (FUNCITERN / Próprio)",
        region: "Nordeste",
        uf: "RN",
        bancaAtual: "FUNCITERN / COREME LNRCC",
        bancasHistorico: "Seleção própria via FUNCITERN e COREME Liga Norte-Rio-Grandense Contra o Câncer (2020–2026)",
        modeloProva: "Prova objetiva técnica por especialidade (foco oncológico/cirúrgico/rádio) + análise curricular",
        segundaFase: "Avaliação curricular e comprovação de RQE para subespecialidades R+",
        tendenciaQuestoes: "Oncologia Clínica, Cirurgia Oncológica, Mastologia, Radioterapia e Cirurgia de Cabeça e Pescoço no RN.",
        especialidadesTop: "Cirurgia Oncológica, Oncologia Clínica, Mastologia, Radioterapia e Radiologia",
        ocupacaoResumo: "Principal instituição filantrópica privada com residência médica própria em Natal/RN (complementando a UFRN que migrou ao ENARE)",
        vagasRecentes: "~15–25 vagas R+/oncológicas anuais",
        inscritosRecentes: "N/D público unificado",
        concorrenciaRecente: "Seletiva no NE em oncologia",
        fontes: "Portal Liga Contra o Câncer RN, FUNCITERN, CNRM/DOU",
        timeline2020_2026: buildTimeline([
          ["2020", "FUNCITERN / LNRCC", "Programas Onco RN", "N/D público", "Seletiva NE", "Alta ocupação Onco", "Referência potiguar em oncologia"],
          ["2021", "FUNCITERN / LNRCC", "Programas Onco RN", "N/D público", "Seletiva NE", "Alta ocupação", "Certame próprio fora do ENARE"],
          ["2022", "FUNCITERN / LNRCC", "Programas Onco RN", "N/D público", "Crescente", "Alta ocupação", "Alinhamento CNRM nº 17/2022"],
          ["2023", "FUNCITERN / LNRCC", "~15–25 vagas", "N/D público", "Alta regional", "Ocupação sólida", "Centro de referência SUS no RN"],
          ["2024", "FUNCITERN / LNRCC", "~15–25 vagas", "N/D público", "Alta regional", "Ocupação sólida", "Ampliação da procura após migração UFRN"],
          ["2025", "FUNCITERN / LNRCC", "~15–25 vagas", "N/D público", "Alta regional", "Exigência RQE", "Edital FUNCITERN R+"],
          ["2026", "FUNCITERN / LNRCC", "~15–25 vagas", "N/D público", "Referência RN Onco", "Ocupação consolidada", "Confirmação oficial de edital filantrópico no RN"]
        ])
      },
      {
        id: "pucpr_curitiba_pr",
        name: "PUC-PR (Hosp. Univ. Cajuru, Hosp. Marcelino Champagnat & Santa Casa — Curitiba / PR)",
        shortName: "PUC-PR / Cajuru (Curitiba)",
        category: "privada_filantropica",
        statusPRM: "PRM CNRM Ativo (Integrada AMP / UCAMP)",
        region: "Sul",
        uf: "PR",
        bancaAtual: "AMP / UCAMP (1ª Fase Unificada PR) + COREMEs PUC-PR (2ª Fase)",
        bancasHistorico: "Integração contínua dos hospitais universitários da PUC-PR (Cajuru / Santa Casa / Aliança) ao Exame Unificado da AMP/UCAMP (2020–2026)",
        modeloProva: "1ª fase unificada AMP/UCAMP (100 questões Acesso Direto, corte 50%) + 2ª fase descentralizada com avaliação curricular nas COREMEs PUC-PR",
        segundaFase: "Avaliação curricular e arguição pelas COREMEs da Aliança Saúde PUC-PR",
        tendenciaQuestoes: "Raciocínio clínico objetivo AMP + alta casuística em trauma/ortopedia (Hospital Cajuru) e clínica médica/cirurgia (Santa Casa).",
        especialidadesTop: "Ortopedia e Traumatologia, Cirurgia Geral, Neurocirurgia, Clínica Médica, Cardiologia e Oftalmologia",
        ocupacaoResumo: "Um dos maiores polos privados/filantrópicos dentro do bloco AMP no Paraná (~100% de ocupação em Curitiba)",
        vagasRecentes: "Integrada ao bloco AMP (577 vagas PR)",
        inscritosRecentes: "Pool AMP (18.286 inscrições 2027)",
        concorrenciaRecente: "Top notas de corte na AMP Curitiba",
        fontes: "Portal PUC-PR, AMP / UCAMP (ucamp.org.br), Estratégia MED",
        timeline2020_2026: buildTimeline([
          ["2020", "AMP / UCAMP + COREME PUC-PR", "Polo Cajuru / Sta Casa PR", "Pool AMP (~12k)", "~100% Curitiba", "Ocupação plena", "Integrada ao maior exame do Paraná"],
          ["2021", "AMP / UCAMP + COREME PUC-PR", "Polo PUC-PR", "Pool AMP", "~100% Curitiba", "Ocupação plena", "Forte procura em Ortopedia/Trauma Cajuru"],
          ["2022", "AMP / UCAMP + COREME PUC-PR", "Polo PUC-PR", "Pool AMP", "~100% Curitiba", "Ocupação plena", "Manutenção de 2ª fase descentralizada"],
          ["2023", "AMP / UCAMP + COREME PUC-PR", "Polo PUC-PR", "Pool AMP", "~100% Curitiba", "Ocupação plena", "Aliança Saúde PUC-PR + Santa Casa"],
          ["2024", "AMP / UCAMP + COREME PUC-PR", "Bloco AMP (550+)", "Pool AMP", "Alta disputa PR", "Ocupação plena", "Corte eliminatório de 50% na 1ª fase"],
          ["2025", "AMP / UCAMP + COREME PUC-PR", "Bloco AMP (~570)", "Pool AMP", "Alta disputa PR", "Ocupação plena", "Top notas de corte do estado"],
          ["2026", "AMP / UCAMP + COREME PUC-PR", "Bloco AMP (577 vagas)", "Pool AMP (18.286)", "Alta disputa (~31,7 c/v bloco)", "Ocupação integral", "Confirmação das instituições privadas/filantrópicas PR na AMP"]
        ])
      }
    ]
  });
})(window);
