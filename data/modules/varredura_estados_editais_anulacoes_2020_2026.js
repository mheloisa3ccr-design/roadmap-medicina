/**
 * varredura_estados_editais_anulacoes_2020_2026.js — Extensão OCP do Observatório de Residência Médica
 *
 * Acoplado via StudyRoadmap.registerResidencyObservatory (Princípio Open-Closed: zero alterações em registry.js):
 *   1) statesCoverage27: varredura completa das 27 UFs (26 Estados + DF), processos, adesão ao ENARE e mudanças 2020–2026
 *   2) regulatoryTimeline2020_2026: evolução normativa CNRM/MEC e editais de 2020 a 2026
 *   3) boardTransitions: trocas de bancas organizadoras e migrações institucionais (2020–2026)
 *   4) annulmentsAudit: auditoria de questões anuladas, trocas de gabarito, regras TQV/TRI e causas frequentes
 *
 * Compatível estritamente com ES2017 (Safari iOS 12+ / macOS WebKit).
 */
(function (global) {
  "use strict";

  var R = global.StudyRoadmap;
  if (!R || typeof R.registerResidencyObservatory !== "function") return;

  R.registerResidencyObservatory({
    statesCoverage27: [
      {
        uf: "AC",
        state: "Acre",
        region: "Norte",
        mainProcesses: "SESACRE (Fundhacre / Hospital de Urgência e Emergência / Maternidade Bárbara Heliodora em Rio Branco) + UFAC via ENARE",
        enareAdhesion: "Total/Majoritária",
        currentBoards: "ENARE / ENAMED (EBSERH/INEP) e editais estaduais SESACRE (Rio Branco)",
        boardChanges2020_2026: "Transição de editais locais/SESACRE em Rio Branco (2020–2022) para uso crescente da rede ENARE (AOCP → FGV → INEP/ENAMED); sem IES privada isolada com edital próprio autônomo fora da rede pública.",
        editalChanges2020_2026: "Adoção da Resolução CNRM nº 17/2022, bônus de 10% PRMGFC/PROVAB e exigência de RQE para R+ (2025/2026).",
        cycleStatus: "Editais 2020–2025/26 fechados; ciclo 2026/27 ancorado no ENARE/ENAMED e SESACRE.",
        officialPortals: "ENARE/EBSERH, SESACRE / CEREM-AC, UFAC"
      },
      {
        uf: "AL",
        state: "Alagoas",
        region: "Nordeste",
        mainProcesses: "PSU-AL (CEREM-AL), HUPAA-UFAL (via ENARE), Santa Casa de Maceió (CONSESP) e Rede D'Or/IDOR",
        enareAdhesion: "Mista",
        currentBoards: "CEREM-AL / PSU-AL, INEP/ENAMED (HUPAA-UFAL), CONSESP (Santa Casa Maceió) e IDOR/Econrio",
        boardChanges2020_2026: "HUPAA-UFAL consolidado no ENARE (AOCP → FGV → INEP/ENAMED); Santa Casa de Maceió confirmada pela CONSESP; PSU-AL mantém seleção estadual unificada própria.",
        editalChanges2020_2026: "Padronização de pesos prova (90%) + currículo (10%), vagas reservadas/cotas e chamadas sequenciais para evitar ociosidade.",
        cycleStatus: "Editais 2020–2025/26 fechados; PSU-AL, Santa Casa Maceió (CONSESP) e ENARE ativos em 2026/27.",
        officialPortals: "CEREM-AL, HUPAA-UFAL / ENARE, Santa Casa Maceió / CONSESP, IDOR"
      },
      {
        uf: "AP",
        state: "Amapá",
        region: "Norte",
        mainProcesses: "COREME UNIFAP / SESA-AP (Hospital de Clínicas Dr. Alberto Lima) + adesão ao ENARE",
        enareAdhesion: "Total/Majoritária",
        currentBoards: "ENARE / ENAMED (INEP/EBSERH) e comissão UNIFAP/SESA-AP",
        boardChanges2020_2026: "Substituição gradual de seleções locais menores pelo ENARE (AOCP → FGV → INEP/ENAMED).",
        editalChanges2020_2026: "Centralização nacional para ampliar procura por vagas na Amazônia Oriental e calendário unificado de março.",
        cycleStatus: "Editais 2020–2025/26 fechados; ciclo 2026/27 via ENARE/SESA-AP.",
        officialPortals: "UNIFAP, SESA-AP, ENARE/EBSERH"
      },
      {
        uf: "AM",
        state: "Amazonas",
        region: "Norte",
        mainProcesses: "CERMAM (SUS-AM/UEA/HUGV-UFAM), vagas ENARE e campi Estácio/IDOMED (Itacoatiara e Manacapuru)",
        enareAdhesion: "Mista",
        currentBoards: "CERMAM / UEA-UFAM e ENARE / ENAMED (FGV/INEP)",
        boardChanges2020_2026: "Coexistência entre edital unificado estadual (CERMAM) e adesão crescente de vagas federais (HUGV-UFAM) ao ENARE.",
        editalChanges2020_2026: "Inclusão de programas estratégicos de saúde amazônica/infectologia, cotas e regras rígidas de RQE em R+.",
        cycleStatus: "Editais 2020–2025/26 fechados; CERMAM e ENARE ativos no ciclo 2026/27.",
        officialPortals: "CERMAM-AM, HUGV-UFAM, ENARE"
      },
      {
        uf: "BA",
        state: "Bahia",
        region: "Nordeste",
        mainProcesses: "SUS-BA (PSU-BA — HGRS, EBMSP/Bahiana, Santa Izabel/OSID), HUPES-UFBA (ENARE), IDOMED (Juazeiro/Alagoinhas), Afya (Itabuna), Zarns, UNESULBAHIA, UNINASSAU e UNIFAAHF",
        enareAdhesion: "Mista",
        currentBoards: "ABAEM / Strix Educação (SUS-BA), INEP/ENAMED (HUs federais) e IDOR/Econrio",
        boardChanges2020_2026: "UFBA/EBSERH migrou ao ENARE (AOCP → FGV → INEP/ENAMED), reduzindo oferta do PSU-BA (862 → 477 vagas) e elevando sua concorrência para 13,56 c/v.",
        editalChanges2020_2026: "SUS-BA preservou fase única híbrida (situações-problema + resposta curta + objetiva); HUs adotaram regra TRI do ENAMED.",
        cycleStatus: "Editais 2020–2025/26 fechados; PSU-BA 2027 (477 vagas / 6.467 inscritos) e ENARE em andamento.",
        officialPortals: "Strix Educação / ABAEM (SUS-BA), HUPES-UFBA, ENARE"
      },
      {
        uf: "CE",
        state: "Ceará",
        region: "Nordeste",
        mainProcesses: "SURCE / ESP-CE (HUWC, HGF, IJF, rede SES-CE) com adesão ENARE, além de UNIFAMETRO (Fortaleza) e Estácio/IDOMED (Canindé, Juazeiro do Norte, Quixadá, Iguatu)",
        enareAdhesion: "Total/Majoritária",
        currentBoards: "ENARE / ENAMED (FGV / INEP) após transição da banca histórica UFC / ESP-CE",
        boardChanges2020_2026: "SURCE operou pela UFC/ESP-CE de 2020 até 2024 (~12.720 inscrições); a partir de 2024/2025 a maior parte das instituições migrou ao ENARE.",
        editalChanges2020_2026: "Passagem da prova objetiva estadual + currículo (corte 50%) para escolha unificada nacional e aproveitamento do ENAMED.",
        cycleStatus: "Editais SURCE 2020–2024 encerrados; ciclos 2025/26 e 2026/27 integrados majoritariamente ao ENARE.",
        officialPortals: "ESP-CE, UFC, EBSERH/ENARE"
      },
      {
        uf: "DF",
        state: "Distrito Federal",
        region: "Centro-Oeste",
        mainProcesses: "SES-DF (HBDF, HRAN), HUB-UnB (ENARE), Hospital Sírio-Libanês (DF), UniCEUB (campos/egressos DF), Rede D'Or e Forças Armadas (HFA)",
        enareAdhesion: "Mista",
        currentBoards: "IADES (SES-DF), VUNESP (HSL-DF), INEP/ENAMED (HUB-UnB) e HFA/Forças Armadas",
        boardChanges2020_2026: "SES-DF manteve IADES estável de 2020 a 2026 (~573 vagas / 7.864 inscrições); HUB-UnB consolidado no ENARE (AOCP → FGV → ENAMED).",
        editalChanges2020_2026: "Ampliação de cotas distritais/federais, bônus PRMGFC e alta taxa de preenchimento no DF.",
        cycleStatus: "Editais 2020–2025/26 fechados; SES-DF, HSL e ENARE em ciclo 2026/27.",
        officialPortals: "IADES / SES-DF, HUB-UnB/ENARE, Ensino HSL"
      },
      {
        uf: "ES",
        state: "Espírito Santo",
        region: "Sudeste",
        mainProcesses: "EMESCAM / Santa Casa de Misericórdia de Vitória (PRM próprio), SESA-ES / ICEPi, HUCAM-UFES (ENARE) e UNESC-Colatina (sem vestibular/ENEM privado de ingresso listado no recorte consultado)",
        enareAdhesion: "Mista",
        currentBoards: "COREME EMESCAM / HSCMV, ENARE / ENAMED (HUCAM-UFES), ICEPi/SESA-ES e UNESC-Colatina",
        boardChanges2020_2026: "EMESCAM/HSCMV confirmada com edital próprio de residência médica em Vitória; HUCAM-UFES integrado ao ENARE; SESA-ES/ICEPi coordena programas estaduais.",
        editalChanges2020_2026: "Sem ingresso de graduação via vestibular/ENEM listado no levantamento consultado, mas com PRM CNRM ativo em Vitória e Colatina e chamadas contra ociosidade.",
        cycleStatus: "Editais 2020–2025/26 fechados; ciclo 2026/27 ativo em EMESCAM, ENARE e ICEPi/SESA-ES.",
        officialPortals: "EMESCAM (emescam.br), ICEPi/SESA-ES, HUCAM-UFES, ENARE"
      },
      {
        uf: "GO",
        state: "Goiás",
        region: "Centro-Oeste",
        mainProcesses: "PSU-GO (HC-UFG, Santa Casa de Goiânia e hospitais SES-GO), ENARE parcial e polos IES privadas (IMEPAC Catalão, Zarns Itumbiara e UNIMAIS Inhumas)",
        enareAdhesion: "Mista",
        currentBoards: "AREMG (PSU-GO) e INEP/ENAMED (vagas EBSERH aderentes)",
        boardChanges2020_2026: "Consolidação da AREMG (mesma gestora do PSU-MG) na coordenação técnica do PSU-GO (~315 vagas / ~9.000 inscrições).",
        editalChanges2020_2026: "Multi-inscrição institucional, análise curricular padronizada AREMG e incorporação da Resolução CNRM nº 17/2022.",
        cycleStatus: "Editais 2020–2025/26 fechados; PSU-GO 2026/27 ativo pela AREMG.",
        officialPortals: "AREMG (PSU-GO), CEREM-GO, HC-UFG/ENARE"
      },
      {
        uf: "MA",
        state: "Maranhão",
        region: "Nordeste",
        mainProcesses: "HU-UFMA (ENARE), SES-MA, Rede D'Or (Hosp. São Domingos), IDOMED (São Luís & FAMEAC Açailândia) e UniFacema (Caxias)",
        enareAdhesion: "Total/Majoritária",
        currentBoards: "ENARE / ENAMED (INEP/FGV), SES-MA e IDOR/Econrio",
        boardChanges2020_2026: "HU-UFMA consolidou adesão integral ao ENARE (AOCP → FGV → ENAMED); Rede D'Or incorporou Hospital São Domingos ao circuito IDOR.",
        editalChanges2020_2026: "Padronização de 2ª etapa curricular no ENARE e chamadas de suplentes estaduais.",
        cycleStatus: "Editais 2020–2025/26 fechados; ciclo 2026/27 ativo no ENARE e SES-MA.",
        officialPortals: "HU-UFMA, SES-MA, ENARE, IDOR"
      },
      {
        uf: "MT",
        state: "Mato Grosso",
        region: "Centro-Oeste",
        mainProcesses: "HUJM-UFMT (ENARE), UFR (Rondonópolis), SES-MT, Estácio do Pantanal (UNIPANTANAL Cuiabá) e FACISO (Sinop)",
        enareAdhesion: "Total/Majoritária",
        currentBoards: "ENARE / ENAMED (HUJM-UFMT e parceiros) e comissões SES-MT",
        boardChanges2020_2026: "Migração progressiva de vagas federais (UFMT) ao exame nacional ENARE para reduzir barreiras geográficas.",
        editalChanges2020_2026: "Estado figurava entre os maiores índices de ociosidade CNRM; CNRM aplicou medidas de bloqueio de vagas não ofertadas e integração ao ENARE.",
        cycleStatus: "Editais 2020–2025/26 fechados; ciclo 2026/27 via ENARE e SES-MT.",
        officialPortals: "HUJM-UFMT, SES-MT, ENARE"
      },
      {
        uf: "MS",
        state: "Mato Grosso do Sul",
        region: "Centro-Oeste",
        mainProcesses: "Santa Casa de Campo Grande (CONSESP — confirmada), HUMAP-UFMS (Campo Grande) & HU-UFGD (Dourados) via ENARE, AMRIGS/AMMS e SES-MS",
        enareAdhesion: "Mista",
        currentBoards: "CONSESP (Santa Casa Campo Grande), ENARE / ENAMED (UFMS/UFGD), FUNDATEC (AMRIGS/AMMS) e SES-MS",
        boardChanges2020_2026: "HUs federais migraram ao ENARE; Santa Casa de Campo Grande mantém seleção própria/CONSESP confirmada; AMMS manteve aliança AMRIGS/FUNDATEC.",
        editalChanges2020_2026: "Provas presenciais em Campo Grande e Três Lagoas na Santa Casa CG + coexistência de exame interestadual (AMRIGS) e nacional (ENARE).",
        cycleStatus: "Editais 2020–2025/26 fechados; Santa Casa CG, ENARE e AMRIGS ativos em 2026/27.",
        officialPortals: "Santa Casa CG / CONSESP, HUMAP-UFMS, HU-UFGD, AMRIGS/AMMS, ENARE"
      },
      {
        uf: "MG",
        state: "Minas Gerais",
        region: "Sudeste",
        mainProcesses: "PSU-MG (AREMG), Santa Casa BH (IBGP), Odilon Behrens, HU-UFJF/UFU (ENARE), IMEPAC/HUSF (Araguari), Zarns (Pouso Alegre) e polo prova UniFAJ (Extrema — curso Jaguariúna/SP)",
        enareAdhesion: "Mista",
        currentBoards: "AREMG (PSU-MG com TRI) e INEP/ENAMED (HUs EBSERH parceiros)",
        boardChanges2020_2026: "AREMG manteve hegemonia em MG com adoção da TRI (~1.429 vagas e ~49.702 inscrições em 2026/27), enquanto HUs federais (ex: UFJF/UFU/UFTM) ampliaram adesão ao ENARE.",
        editalChanges2020_2026: "Adoção/consolidação da TRI na Prova Geral AREMG, currículo unificado e histórico transparente de recursos (2 anuladas em 2025, 4 em 2026, 1 em 2027).",
        cycleStatus: "Editais 2020–2025/26 fechados; PSU-MG 2027 com recursos julgados e ENARE em andamento.",
        officialPortals: "AREMG (aremg.org.br), EBSERH/ENARE"
      },
      {
        uf: "PA",
        state: "Pará",
        region: "Norte",
        mainProcesses: "PSU UEPA / UFPA, SESPA, vagas ENARE, Estácio/IDOMED (Castanhal) e Afya (Abaetetuba e Bragança)",
        enareAdhesion: "Mista",
        currentBoards: "Comissão UEPA / UFPA e ENARE / ENAMED (vagas EBSERH integradas)",
        boardChanges2020_2026: "Manutenção do tradicional Processo Seletivo Unificado paraense (UEPA/SESPA) em paralelo à entrada gradual de programas federais no ENARE.",
        editalChanges2020_2026: "Forte foco epidemiológico regional, bônus PRMGFC e adequação à Resolução CNRM nº 17/2022.",
        cycleStatus: "Editais 2020–2025/26 fechados; ciclo 2026/27 ativo no PA.",
        officialPortals: "UEPA, UFPA/EBSERH, ENARE"
      },
      {
        uf: "PB",
        state: "Paraíba",
        region: "Nordeste",
        mainProcesses: "HULW-UFPB (João Pessoa), HUAC-UFCG (Campina Grande) e HUJB-UFCG (Cajazeiras) via ENARE + FAMENE, UNIFACISA / Fundação Pedro Américo (Hospital HELP), SMS-João Pessoa, UNIFIP / SMS-Patos, Hospital Napoleão Laureano, SES-PB/ESP-PB e FCM-PB",
        enareAdhesion: "Mista",
        currentBoards: "ENARE / ENAMED (HUs UFPB/UFCG e adesão UNIFACISA/Fund. Pedro Américo), COREME FAMENE, COREME SMS-JP, UNIFIP/Studus (Patos), COREME HNL e ESP-PB/SES-PB",
        boardChanges2020_2026: "HUs federais (UFPB e UFCG) consolidados no ENARE; UNIFACISA / Fundação Pedro Américo (Hospital HELP) migrou de editais próprios locais (2020–início 2026) para adesão formal ao ENARE; FAMENE, SMS-JP (52 vagas), UNIFIP/Patos (54 vagas) e Hospital Napoleão Laureano mantêm seleções próprias.",
        editalChanges2020_2026: "Expansão expressiva de vagas privadas, filantrópicas e municipais em João Pessoa, Campina Grande e Patos (bolsa complementar em MFC); etapa única objetiva na FAMENE e corte de 50% com bônus PRMFC na SMS-JP.",
        cycleStatus: "Editais 2020–2025/26 fechados; ciclo 2026/27 ativo no ENARE/ENAMED, FAMENE, SMS-JP (Edital 12/2026), UNIFIP/Patos (prova jan/2027), HNL e ESP-PB.",
        officialPortals: "FAMENE (facene.com.br), UNIFACISA / Fund. Pedro Américo (Hospital HELP), SMS-JP, UNIFIP/Patos, Hosp. Napoleão Laureano, SES-PB/ESP-PB, ENARE"
      },
      {
        uf: "PR",
        state: "Paraná",
        region: "Sul",
        mainProcesses: "AMP/UCAMP (42 instituições: PUC-PR/Cajuru, Santa Casa Curitiba, HC-UFPR, HUEM, UEL, UEM), Hospital Pequeno Príncipe (próprio), FEAS/SMS-Curitiba e CHC-UFPR (ENARE)",
        enareAdhesion: "Parcial",
        currentBoards: "UCAMP / AMP (incluindo PUC-PR/Cajuru e filantrópicas PR), COREME HPP/FPP, FEAS-Curitiba e INEP/ENAMED",
        boardChanges2020_2026: "AMP/UCAMP confirmada como principal exame estadual (577 vagas / 18.286 inscrições em 2026/27), coexistindo com seleções próprias do Hospital Pequeno Príncipe, FEAS-Curitiba e parcela EBSERH no ENARE.",
        editalChanges2020_2026: "Corte de 50% na 1ª fase e 2ª fase descentralizada por COREME (ex.: PUC-PR); ciclo 2027 (prova em 01/11/2026) publicou Ata oficial de recursos da UCAMP/AMP com anulações e retificações na Prova Geral e especialidades.",
        cycleStatus: "Editais 2020–2025/26 fechados; AMP 2026/27 (após ata de recursos), HPP, FEAS e ENARE ativos.",
        officialPortals: "AMP / UCAMP, PUC-PR, HPP/FPP, FEAS Curitiba, ENARE"
      },
      {
        uf: "PE",
        state: "Pernambuco",
        region: "Nordeste",
        mainProcesses: "SES-PE / IAUPE (HUOC, PROCAPE, IMIP), HC-UFPE (ENARE), Afya (Jaboatão/Garanhuns), ASCES-UNITA & UNINASSAU (Caruaru), Fac. Med. do Sertão/Mandic (Arcoverde) e UNIT (Goiana)",
        enareAdhesion: "Parcial",
        currentBoards: "IAUPE / UPE (SES-PE), INEP/ENAMED (HC-UFPE/EBSERH) e IDOR/Econrio",
        boardChanges2020_2026: "SES-PE manteve estabilidade exemplar com IAUPE/UPE de 2020 a 2026 (~981–994 vagas e >7.128 aptos); HC-UFPE participa do ENARE.",
        editalChanges2020_2026: "Objetiva (100Q, corte 50%, peso 90%) + Análise Curricular (peso 10%) + bônus 10% PRMGFC; expansão no Agreste e Sertão.",
        cycleStatus: "Editais 2020–2025/26 fechados; SES-PE 2027 com 7.128+ inscritos aptos.",
        officialPortals: "IAUPE/UPE (SES-PE), HC-UFPE, ENARE"
      },
      {
        uf: "PI",
        state: "Piauí",
        region: "Nordeste",
        mainProcesses: "HU-UFPI (ENARE), UESPI / SESAPI e UniFacid Wyden / IDOMED (Teresina)",
        enareAdhesion: "Total/Majoritária",
        currentBoards: "ENARE / ENAMED (INEP/FGV) e comissão UESPI/SESAPI",
        boardChanges2020_2026: "HU-UFPI consolidado no ENARE; rede estadual UESPI/SESAPI ampliou aproximação ao modelo unificado nacional.",
        editalChanges2020_2026: "Adoção integral das regras CNRM 17/2022 e foco na fixação de clínicos, pediatras e cirurgiões no estado.",
        cycleStatus: "Editais 2020–2025/26 fechados; ciclo 2026/27 via ENARE e SESAPI.",
        officialPortals: "HU-UFPI, SESAPI/UESPI, ENARE"
      },
      {
        uf: "RJ",
        state: "Rio de Janeiro",
        region: "Sudeste",
        mainProcesses: "UERJ (CEPUERJ), SES-RJ (FUNDATEC), SMS-RJ, UFRJ/UFF/UNIRIO (ENARE), Estácio/IDOMED (Vista Carioca, Città e Angra dos Reis), Rede D'Or e Forças Armadas",
        enareAdhesion: "Mista",
        currentBoards: "CEPUERJ (UERJ), FUNDATEC (SES-RJ), INEP/ENAMED (UFRJ/UFF/UNIRIO), IDOR/Econrio e Forças Armadas",
        boardChanges2020_2026: "UFRJ, UFF, UNIRIO e institutos federais migraram maciçamente ao ENARE (AOCP → FGV → ENAMED); SES-RJ adotou FUNDATEC (~146 vagas); UERJ preservou CEPUERJ (~223 vagas / ~5.200 inscritos).",
        editalChanges2020_2026: "Esvaziamento de provas próprias federais no RJ em favor do ENARE, elevando a seletividade de UERJ e Rede D'Or entre os certames próprios.",
        cycleStatus: "Editais 2020–2025/26 fechados; ciclo 2026/27 com ENAMED, CEPUERJ, FUNDATEC e IDOR.",
        officialPortals: "CEPUERJ, SES-RJ/FUNDATEC, ENARE, IDOR"
      },
      {
        uf: "RN",
        state: "Rio Grande do Norte",
        region: "Nordeste",
        mainProcesses: "HUOL-UFRN / MEJC / HUAB (ENARE), SESAP-RN e Liga Contra o Câncer — LNRCC (FUNCITERN — confirmada)",
        enareAdhesion: "Mista",
        currentBoards: "ENARE / ENAMED (UFRN/EBSERH e rede SESAP) e FUNCITERN / LNRCC (editais próprios R+)",
        boardChanges2020_2026: "Migração ampla da UFRN (HUOL/MEJC) para o ENARE (AOCP → FGV → ENAMED), enquanto a Liga Contra o Câncer (RN) manteve editais próprios confirmados via FUNCITERN.",
        editalChanges2020_2026: "Padronização de cotas, bônus PRMGFC e exigência de RQE nas seleções oncológicas da Liga Contra o Câncer.",
        cycleStatus: "Editais 2020–2025/26 fechados; ciclo 2026/27 via ENARE e Liga Contra o Câncer (FUNCITERN).",
        officialPortals: "HUOL-UFRN, Liga Contra o Câncer / FUNCITERN, ENARE"
      },
      {
        uf: "RS",
        state: "Rio Grande do Sul",
        region: "Sul",
        mainProcesses: "AMRIGS (principal portal RS/SC: PUCRS/HSL, HSVP Passo Fundo, etc.), HCPA (UFRGS), Santa Casa POA/UFCSPA, Moinhos de Vento, UPF/Atitus e HUSM-UFSM/UFPel (ENARE)",
        enareAdhesion: "Parcial",
        currentBoards: "FUNDATEC (AMRIGS — ~2.012 vagas / ~51.525 inscrições), FundMed/Objetiva (HCPA — ~294 vagas / 4.170 inscritos) e ENARE (federais do interior)",
        boardChanges2020_2026: "AMRIGS manteve FUNDATEC de 2020 a 2026 expandindo de ~1,4k para >2 mil vagas; HCPA manteve FundMed com apoio Objetiva; HUs federais do interior integraram ENARE.",
        editalChanges2020_2026: "Estabilidade no formato objetivo + 2ª fase institucional; troca documentada de gabarito na AMRIGS 2027 (Q56 AD) e 11 anuladas em R+.",
        cycleStatus: "Editais 2020–2025/26 fechados; AMRIGS 2027 e HCPA 2027 com gabaritos publicados.",
        officialPortals: "AMRIGS/FUNDATEC, FundMed/HCPA, ENARE"
      },
      {
        uf: "RO",
        state: "Rondônia",
        region: "Norte",
        mainProcesses: "SESAU-RO (Porto Velho), UNIR, Estácio UNIJIPA & FAMEJIPA (Ji-Paraná), UNINASSAU (Cacoal) e vagas via AMRIGS/ENARE",
        enareAdhesion: "Mista",
        currentBoards: "SESAU-RO, FUNDATEC (via participação na AMRIGS) e ENARE / ENAMED",
        boardChanges2020_2026: "Inclusão de programas de RO no exame unificado interestadual AMRIGS/FUNDATEC e ampliação do alcance via ENARE.",
        editalChanges2020_2026: "Calendário sincronizado para reduzir vagas remanescentes na região Norte.",
        cycleStatus: "Editais 2020–2025/26 fechados; ciclo 2026/27 ativo.",
        officialPortals: "SESAU-RO, AMRIGS/FUNDATEC, ENARE"
      },
      {
        uf: "RR",
        state: "Roraima",
        region: "Norte",
        mainProcesses: "SESAU-RR (Hospital Geral de Roraima) e UFRR com captação vinculada ao ENARE",
        enareAdhesion: "Total/Majoritária",
        currentBoards: "ENARE / ENAMED e comissão SESAU-RR / UFRR",
        boardChanges2020_2026: "Transição de editais estaduais isolados para aproveitamento crescente da plataforma unificada ENARE.",
        editalChanges2020_2026: "Foco em Medicina de Família, Clínica Médica, Pediatria, GO e Cirurgia com incentivos de fixação.",
        cycleStatus: "Editais 2020–2025/26 fechados; ciclo 2026/27 ativo.",
        officialPortals: "SESAU-RR, UFRR, ENARE"
      },
      {
        uf: "SC",
        state: "Santa Catarina",
        region: "Sul",
        mainProcesses: "SES-SC / ACM (AMRIGS/ACAFE), HU-UFSC (ENARE), SMS-Florianópolis, HMSJ Joinville e comunitárias SC (UNESC Criciúma, UNIVALI Itajaí, UNOCHAPECÓ Chapecó, UNIVILLE Joinville) + IDOMED Jaraguá do Sul",
        enareAdhesion: "Mista",
        currentBoards: "FUNDATEC (ACM via prova AMRIGS), ACAFE / SES-SC e INEP/ENAMED (HU-UFSC)",
        boardChanges2020_2026: "Parceria duradoura da ACM com a AMRIGS/FUNDATEC somada ao processo SES-SC/ACAFE e adesão do HU-UFSC ao ENARE.",
        editalChanges2020_2026: "Rigor na validação documental de bônus PRMGFC e concorrência crescente em Florianópolis/Joinville.",
        cycleStatus: "Editais 2020–2025/26 fechados; ACM/AMRIGS, SES-SC e ENARE ativos em 2026/27.",
        officialPortals: "SES-SC, ACM, AMRIGS/FUNDATEC, HU-UFSC/ENARE"
      },
      {
        uf: "SP",
        state: "São Paulo",
        region: "Sudeste",
        mainProcesses: "SUS-SP, USP-SP, USP-RP, UNICAMP, UNIFESP, UNESP, IAMSPE, Santa Casa SP, FAMERP, FAMEMA, Einstein, Sírio, BP, A.C.Camargo, Mandic (Campinas/Araras/Limeira), IDOMED RP, UNIMES Santos, UNISA, São Camilo, UniFAJ Jaguariúna e Unifadra Dracena",
        enareAdhesion: "Parcial",
        currentBoards: "VUNESP (SUS-SP 2027, UNIFESP, UNESP, Einstein, Sírio, FAMERP, FAMEMA), FUVEST (USP-SP), COMVEST (UNICAMP), FCC (Santa Casa), Avança SP (IAMSPE), COREME (USP-RP)",
        boardChanges2020_2026: "Principal destaque: SUS-SP operou com Quadrix (2022–2026, 18 anuladas acumuladas) e retornou à VUNESP para ingresso 2027; UNIFESP consolidada com VUNESP e IAMSPE com Avança SP.",
        editalChanges2020_2026: "Incorporação de vagas SMS-SP ao SUS-SP (a partir do ciclo 2025); mudança em Einstein e SUS-SP 2027 (VUNESP) excluindo anuladas via TQV em vez de ponto automático; recordes de inscritos (SUS-SP 32.383; USP-SP 11.904).",
        cycleStatus: "Editais 2020–2025/26 fechados; SUS-SP/VUNESP e USP-SP/FUVEST (gabarito def. 14/12/2026) no ciclo 2026/27.",
        officialPortals: "FUVEST, VUNESP, COMVEST, FCC, HC-FMRP, IAMSPE"
      },
      {
        uf: "SE",
        state: "Sergipe",
        region: "Nordeste",
        mainProcesses: "HU-UFS (Aracaju) e HUL-UFS (Lagarto) via ENARE, SES-SE, UNIT (Aracaju e Estância) e Rede D'Or",
        enareAdhesion: "Total/Majoritária",
        currentBoards: "ENARE / ENAMED (INEP/FGV), SES-SE e IDOR/Econrio",
        boardChanges2020_2026: "HUs da UFS e parte relevante da rede sergipana concentraram-se no ENARE (AOCP → FGV → ENAMED).",
        editalChanges2020_2026: "Ampliação da oferta em Clínica Médica, Pediatria e GO com classificação nacional.",
        cycleStatus: "Editais 2020–2025/26 fechados; ciclo 2026/27 via ENARE e SES-SE.",
        officialPortals: "HU-UFS, SES-SE, ENARE, IDOR"
      },
      {
        uf: "TO",
        state: "Tocantins",
        region: "Norte",
        mainProcesses: "SES-TO (HGP Palmas), FESP/SMS-Palmas, UFT/HDT-UFT (ENARE), UnirG (Gurupi — MFC com bolsa extra) e Afya (Palmas e Araguaína)",
        enareAdhesion: "Mista",
        currentBoards: "ENARE / ENAMED (HDT-UFT e parceiros) e comissão SES-TO / UFT",
        boardChanges2020_2026: "Integração de vagas EBSERH de Araguaína/Palmas ao ENARE em paralelo aos editais estaduais SES-TO.",
        editalChanges2020_2026: "Alinhamento integral às diretrizes da CNRM nº 17/2022 e combate à ociosidade regional.",
        cycleStatus: "Editais 2020–2025/26 fechados; ciclo 2026/27 ativo.",
        officialPortals: "SES-TO, UFT/HDT, ENARE"
      }
    ],
    regulatoryTimeline2020_2026: [
      {
        period: "2020 – 2021",
        framework: "Resolução CNRM nº 2/2015 + Regras Pandêmicas",
        keyChanges:
          "Criação do ENARE (piloto 2020 pela AOCP); adaptações sanitárias nas provas presenciais e redução/substituição temporária de estações práticas OSCE; pico de ociosidade em R1 no Brasil atingiu 27,8% em 2021."
      },
      {
        period: "2022",
        framework: "Publicação da Resolução CNRM nº 17/2022 (21/12/2022)",
        keyChanges:
          "Novo marco jurídico substituindo a CNRM nº 2/2015: padronizou etapas, prazos de publicação, transparência em análise curricular e fiscalização das COREMEs/CEREMs. Quadrix assume o SUS-SP."
      },
      {
        period: "2023",
        framework: "Vigência inicial da CNRM nº 17/2022 + Controle de Ociosidade",
        keyChanges:
          "Regimentos da CNRM passaram a prever bloqueio/redução de vagas autorizadas e não ofertadas por 2 anos consecutivos. Consolidação da correção TRI no PSU-MG (AREMG)."
      },
      {
        period: "2024",
        framework: "Aplicação plena da CNRM nº 17/2022 + Expansão FGV/ENARE",
        keyChanges:
          "FGV assume o ENARE (4.874 vagas); adesão maciça de estados do NE (migração da SURCE-CE) e RJ (UFRJ). Ampliação de políticas de ações afirmativas (PPI/PcD) e queda da ociosidade de R1 para 19,2%."
      },
      {
        period: "2025",
        framework: "Resolução CNRM nº 3/2025 + Nova Regra TQV",
        keyChanges:
          "Exigência obrigatória do RQE (Registro de Qualificação de Especialista) para ingresso em vagas de pré-requisito/R+ e áreas de atuação. Consolidação de editais privados (como Einstein) recalculando anuladas sobre o Total de Questões Válidas (TQV)."
      },
      {
        period: "2026 (Ciclo 2026/2027)",
        framework: "Resolução CNRM nº 4/2026 (25/05/2026, DOU 28/05) + ENAMED/INEP + Retorno VUNESP SUS-SP",
        keyChanges:
          "Autorização formal de escala de proficiência (TRI) e uso da nota do ENAMED (100Q INEP) no Acesso Direto (inclusive fora do ENARE se em edital); início fixo em 1º de março ou 1º de setembro (2.880h/ano); retorno da VUNESP ao SUS-SP com regra TQV; normas de 2026 amparam pós-graduação/pesquisa do residente."
      }
    ],
    boardTransitions: [
      {
        process: "ENARE — Acesso Direto",
        before: "Instituto AOCP (2020–2023)",
        middle: "FGV (2024–2025)",
        current2026: "INEP / ENAMED (nota teórica TRI) + plataforma EBSERH",
        impact: "Mudança profunda do estilo decoreba/FGV literal para matriz situacional SUS/APS em 7 áreas com Modelo de Rasch (TRI)."
      },
      {
        process: "ENARE — Pré-requisito / R+",
        before: "Instituto AOCP (2020–2023)",
        middle: "FGV (2024–2025)",
        current2026: "FGV / EBSERH (mantida para R+ e multi)",
        impact: "Acesso direto migrou ao ENAMED, enquanto R+ seguiu na FGV com dezenas de provas específicas e anulações pontuais por caderno."
      },
      {
        process: "SUS-SP (SES-SP)",
        before: "VUNESP (ciclos anteriores)",
        middle: "Instituto Quadrix (2022–2026)",
        current2026: "Fundação VUNESP (ingresso 2027)",
        impact: "Retificação de out/2026 alterou cálculo de anuladas para TQV (sem ponto automático); inscritos saltaram de 26.441 para 32.383."
      },
      {
        process: "SURCE (Ceará)",
        before: "UFC / ESP-CE (2020–2024)",
        middle: "Transição 2024/2025",
        current2026: "ENARE / ENAMED (adesão majoritária)",
        impact: "Hospitais como HUWC, HGF e Sobral deixaram o certame estadual isolado (~12,7k inscrições) para captação nacional."
      },
      {
        process: "UFRJ (HUCFF / IPPMG / ME)",
        before: "Seleção Própria UFRJ (2020)",
        middle: "ENARE AOCP → FGV (2021–2025)",
        current2026: "ENAMED / ENARE (2026/2027)",
        impact: "Fim da prova discursiva/objetiva própria da UFRJ; seleção agora por nota nacional unificada."
      },
      {
        process: "UFRN / UFBA / UFPB / UFPI / UFMS / UFMT",
        before: "Editais próprios universitários",
        middle: "Adesão progressiva ao ENARE",
        current2026: "ENARE / ENAMED (EBSERH/INEP)",
        impact: "Unificou calendário e reduziu barreira geográfica para candidatos do Norte, Nordeste e Centro-Oeste."
      },
      {
        process: "UNIFESP (EPM / Hospital SP)",
        before: "COREME / FapUnifesp",
        middle: "Apoio Fundação VUNESP",
        current2026: "VUNESP / COREME-UNIFESP",
        impact: "Maior padronização da 1ª fase objetiva no estilo VUNESP mantendo rigor clínico da Escola Paulista."
      },
      {
        process: "IAMSPE (HSPE)",
        before: "VUNESP (ciclos anteriores)",
        middle: "Editais próprios / alternância",
        current2026: "Avança SP / Comissão IAMSPE",
        impact: "Mudança operacional de banca mantendo alta densidade (>31 c/v e Dermato >110–130 c/v)."
      },
      {
        process: "Santa Casa de SP (ISCMSP)",
        before: "Comissão própria / parceiras",
        middle: "FCC (Fundação Carlos Chagas)",
        current2026: "FCC / Própria (pesos reestruturados)",
        impact: "Reajuste nos pesos entre prova objetiva e análise curricular em edições recentes."
      },
      {
        process: "SES-RJ",
        before: "Consórcios estaduais anteriores",
        middle: "Transição estadual",
        current2026: "FUNDATEC (2024–2026)",
        impact: "Padronização de enunciados no perfil objetivo FUNDATEC (mesma banca da AMRIGS)."
      },
      {
        process: "HCPA (Porto Alegre — UFRGS)",
        before: "FundMed (apoio UFRGS)",
        middle: "FundMed",
        current2026: "FundMed / Objetiva Concursos",
        impact: "Parceria operacional atualizada mantendo alto rigor de hospital quaternário (~22–24 c/v no Acesso Direto)."
      },
      {
        process: "PSU-MG & PSU-GO",
        before: "AREMG (escore clássico)",
        middle: "Adoção de escala TRI (MG)",
        current2026: "AREMG com TRI / currículo unificado",
        impact: "Consolidou a calibração por dificuldade das questões, alinhada à Resolução CNRM nº 4/2026."
      }
    ],
    annulmentsAudit: {
      scoringRules: [
        {
          id: "point_all",
          title: "1. Pontuação atribuída a todos (Regra Clássica)",
          exams: "PSU-MG (AREMG), SUS-SP fase Quadrix (até 2026), AMRIGS/FUNDATEC e maioria histórica de editais até 2024",
          effect: "Cada questão anulada garante o ponto integral a todos os candidatos presentes, mantendo o denominador fixo (ex: sobre 100 questões)."
        },
        {
          id: "tqv",
          title: "2. Exclusão do cálculo via TQV (Tendência 2025–2027)",
          exams: "Hospital Albert Einstein (VUNESP) e SUS-SP 2027 (VUNESP, retificação out/2026)",
          effect: "A questão anulada é removida do Total de Questões Válidas (ex: de 100 para 95 válidas), evitando que quem errou ou acertou ganhe ponto artificial."
        },
        {
          id: "tri_drop",
          title: "3. Desconsideração psicométrica TRI (ENAMED / INEP)",
          exams: "ENAMED / ENARE Acesso Direto (INEP, ciclo 2026/2027)",
          effect: "Além de anulações formais por erro de conteúdo (ex: 2 no ENAMED 2026), itens com falha de ajuste estatístico no Modelo de Rasch são desconsiderados (ex: 4 itens), resultando em 94 itens válidos."
        }
      ],
      topCauses: [
        "Atualização recente de diretrizes médicas não acompanhada pelo gabarito preliminar (SBC HAS 2020→2025, IC 2026, SBD 2024→2026, KDIGO 2024, GINA/GOLD).",
        "Presença de duas alternativas defensáveis quando o enunciado omite critério de exclusão clínica ou faixa etária/estágio.",
        "Erro de digitação, divergência numérica laboratorial ou imagem/ECG com resolução ambígua na impressão.",
        "Cobrança de conduta divergente entre Ministério da Saúde/PCDT e sociedade de especialidade sem especificar a referência no comando.",
        "Desajuste psicométrico nos parâmetros da TRI (itens que não discriminam proficiência ou com correlação negativa)."
      ],
      records: [
        {
          exam: "ENAMED / INEP (ENARE Acesso Direto)",
          cycle: "2026 (Ingresso 2027)",
          board: "INEP",
          annulled: "2 questões anuladas + 4 desconsideradas (TRI)",
          changed: "0 trocas extras além das 6 excluídas (94/100 válidas)",
          ruleImpact: "Escala TRI Rasch (corte 60 pts)",
          details: "Aplicação regular: 2 anuladas por recurso/conteúdo e 4 desconsideradas por desajuste estatístico no cálculo oficial do INEP."
        },
        {
          exam: "ENARE — Provas R+ / Pré-requisito",
          cycle: "2025 / 2026",
          board: "FGV",
          annulled: "Dezenas de questões no somatório dos cadernos de R+",
          changed: "Retificações oficiais por caderno de especialidade",
          ruleImpact: "Divulgação em comunicados FGV/ENARE",
          details: "Como cada especialidade R+ possui caderno distinto, as anulações distribuíram-se individualmente por subespecialidade pós-recursos."
        },
        {
          exam: "ENARE (Edições anteriores AOCP/FGV)",
          cycle: "2023 – 2025",
          board: "AOCP (23–24) / FGV (25)",
          annulled: "2 a várias unidades por caderno específico (multi/R+/AD)",
          changed: "Retificações nominais de gabarito preliminar → definitivo",
          ruleImpact: "Atribuição ou ajuste conforme edital vigente",
          details: "Ajustes recorrentes em clínica, saúde coletiva e pediatria após recursos contra diretrizes desatualizadas."
        },
        {
          exam: "USP-SP (Acesso Direto)",
          cycle: "2022/2023 (Ingresso 2023)",
          board: "FUVEST",
          annulled: "3 questões anuladas",
          changed: "Gabarito definitivo oficial pós-recursos",
          ruleImpact: "Pontuação conforme edital FUVEST AD",
          details: "Prova escrita de 120 questões teve 3 anulações deferidas na 1ª fase de Acesso Direto."
        },
        {
          exam: "USP-SP (Acesso Direto — Tipo A1)",
          cycle: "2023/2024 (Ingresso 2024)",
          board: "FUVEST",
          annulled: "2 questões anuladas (Q79 e Q110)",
          changed: "Mantidas demais 118 questões do caderno A1",
          ruleImpact: "Relatório transparente de recursos FUVEST",
          details: "Gabarito definitivo FUVEST confirmou anulação exatamente nas questões 79 e 110 da prova Tipo A1."
        },
        {
          exam: "USP-SP (Ciclo 2026/2027)",
          cycle: "2026 (Ingresso 2027)",
          board: "FUVEST",
          annulled: "Definitivo previsto para 14/12/2026 (em janela de recursos)",
          changed: "Gabarito preliminar publicado em 07/12/2026",
          ruleImpact: "Regra FUVEST (90% 1ª fase + 10% currículo)",
          details: "Status aberto em dezembro/2026 aguardando publicação oficial do resultado de recursos em 14/12/2026."
        },
        {
          exam: "SUS-SP (Acesso Direto)",
          cycle: "2023/2024 (Ingresso 2024)",
          board: "Instituto Quadrix",
          annulled: "5 questões anuladas (Q12, Q24, Q28, Q54 e Q81)",
          changed: "Divulgado em jan/2024 após prova de dez/2023",
          ruleImpact: "Ponto atribuído a todos os candidatos",
          details: "Cinco anulações confirmadas no caderno de Acesso Direto na gestão Quadrix."
        },
        {
          exam: "SUS-SP (Acesso Direto)",
          cycle: "2024/2025 (Ingresso 2025)",
          board: "Instituto Quadrix",
          annulled: "5 questões anuladas (incl. Q78)",
          changed: "Publicado em jan/2025 pós-recursos",
          ruleImpact: "Ponto atribuído a todos os candidatos",
          details: "Repetição do patamar de 5 questões anuladas em Acesso Direto antes da troca de banca."
        },
        {
          exam: "SUS-SP (Consolidado Ciclo Quadrix)",
          cycle: "2022 – 2025",
          board: "Instituto Quadrix",
          annulled: "18 questões anuladas no acumulado do ciclo",
          changed: "Inclui retificações em AD e pré-requisitos",
          ruleImpact: "Alta incidência de recursos deferidos no período",
          details: "Histórico consolidado motivou cobrança por maior rigor técnico na transição para o certame 2027."
        },
        {
          exam: "SUS-SP (Novo Edital VUNESP)",
          cycle: "2026 (Ingresso 2027)",
          board: "Fundação VUNESP",
          annulled: "Prova dez/2026; nova regra TQV publicada em out/2026",
          changed: "Alteração normativa do cálculo pós-anulação",
          ruleImpact: "Anuladas EXCLUÍDAS via TQV (sem ponto automático)",
          details: "Retificação oficial de outubro/2026 mudou a regra histórica: questões anuladas deixam de somar ponto universal."
        },
        {
          exam: "PSU-MG (Prova Geral)",
          cycle: "2024/2025 (Ingresso 2025)",
          board: "AREMG",
          annulled: "2 questões anuladas (Q12 e Q67 Tipo 1)",
          changed: "Ajuste por caderno (Tipos 1 a 4)",
          ruleImpact: "Ponto atribuído aos candidatos da Prova Geral",
          details: "Divulgação detalhada por número equivalente em cada versão de caderno."
        },
        {
          exam: "PSU-MG (Prova Geral)",
          cycle: "2025/2026 (Ingresso 2026)",
          board: "AREMG",
          annulled: "4 questões anuladas (Q49, Q57, Q65 e Q74 Tipo 1)",
          changed: "Mais anulações em provas de GO e Medicina Paliativa",
          ruleImpact: "Ponto atribuído aos candidatos da respectiva prova",
          details: "Aumento pontual para 4 anulações na Prova Geral + itens específicos de pré-requisito."
        },
        {
          exam: "PSU-MG (Prova Geral + R+)",
          cycle: "2026 (Ingresso 2027)",
          board: "AREMG",
          annulled: "1 anulada na Prova Geral (Q53 T1 / Q38 T2 / Q23 T3 / Q08 T4)",
          changed: "Também houve anulações em GO e Mastologia (R+)",
          ruleImpact: "Ponto atribuído a todos os candidatos da prova",
          details: "Redução de anulações na Prova Geral em 2026/27 (apenas 1 item por caderno)."
        },
        {
          exam: "AMRIGS",
          cycle: "2023/2024 (Ingresso 2024)",
          board: "FUNDATEC",
          annulled: "3 questões anuladas (de 95 questões)",
          changed: "Gabarito definitivo oficial pós-recursos",
          ruleImpact: "Conforme edital FUNDATEC/AMRIGS",
          details: "Fechamento com 3 anulações na prova de Acesso Direto."
        },
        {
          exam: "AMRIGS",
          cycle: "2024/2025 (Ingresso 2025)",
          board: "FUNDATEC",
          annulled: "3 questões anuladas",
          changed: "2 alterações de gabarito",
          ruleImpact: "Nota recalculada para gabarito retificado",
          details: "Edital consolidou 5 modificações totais (3 anulações + 2 trocas de letra)."
        },
        {
          exam: "AMRIGS",
          cycle: "2026 (Ingresso 2027)",
          board: "FUNDATEC",
          annulled: "0 AD / 11 anuladas em 9 provas de pré-requisito (R+)",
          changed: "1 alteração em AD (Q56: D → C) + 1 troca em Pediatria R+",
          ruleImpact: "Apenas troca de alternativa no Acesso Direto",
          details: "Na prova de nov/2026 para 2027, o Acesso Direto não teve anulações, mas trocou a questão 56 de D para C; R+ teve 11 anuladas."
        },
        {
          exam: "AMP (Paraná — Prova Geral)",
          cycle: "2023/2024 (Ingresso 2024)",
          board: "UCAMP / AMP",
          annulled: "3 questões anuladas (de 100 questões)",
          changed: "Gabarito definitivo oficial",
          ruleImpact: "Ajuste para habilitação no corte de 50%",
          details: "Impacto direto na linha de corte eliminatória de 50% de acertos."
        },
        {
          exam: "AMP (Paraná — Prova Geral)",
          cycle: "2025/2026 (Ingresso 2026)",
          board: "UCAMP / AMP",
          annulled: "4 questões anuladas",
          changed: "1 alteração de resposta (troca de gabarito)",
          ruleImpact: "Pontuação ajustada antes da 2ª fase nas COREMEs",
          details: "Cinco ajustes totais na prova principal antes do envio às 42 instituições."
        },
        {
          exam: "AMP (Paraná — Prova Geral e R+)",
          cycle: "2026 (Ingresso 2027)",
          board: "UCAMP / AMP",
          annulled: "Anulações e alterações publicadas na Ata oficial de recursos (nov/2026)",
          changed: "Retificações na Prova Geral (incl. análise de recursos de questões como Q42) e especialidades no portal UCAMP",
          ruleImpact: "Recálculo de notas antes do envio às 42 instituições participantes",
          details: "Prova aplicada em 01/11/2026 pela UCAMP/AMP com publicação de gabarito definitivo e Ata oficial de julgamento de recursos em ucamp.org.br."
        },
        {
          exam: "Hospital Israelita Albert Einstein (HIAE)",
          cycle: "2024 – 2026/2027",
          board: "Fundação VUNESP",
          annulled: "Varia por caderno/edição (ver portal VUNESP)",
          changed: "Publicação transparente por decisão de recursos na VUNESP",
          ruleImpact: "Regra TQV (anuladas excluídas do total válido)",
          details: "Consolidou o modelo em que eventuais questões anuladas não dão ponto automático, recalculando a nota sobre questões válidas."
        }
      ]
    }
  });
})(window);
