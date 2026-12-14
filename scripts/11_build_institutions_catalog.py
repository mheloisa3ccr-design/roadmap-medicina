#!/usr/bin/env python3
"""
11_build_institutions_catalog.py
Gera o catálogo nacional completo de instituições de Residência Médica e IES associadas
(Lista Pública Federal/Estadual/Municipal das 27 UFs, Rede Privada/Filantrópica das 27 UFs,
Forças Armadas e Sociedades Médicas/AMB), garantindo 100% de vínculo válido com `obs.processes`
e compatibilidade estrita com ES2017.

Saída:
  roadmap_medicina/data/modules/instituicoes_publicas_nacionais_2020_2026.js
"""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT_PATH = ROOT / "data" / "modules" / "instituicoes_publicas_nacionais_2020_2026.js"

UF_REGION = {
    "AC": "Norte", "AP": "Norte", "AM": "Norte", "PA": "Norte", "RO": "Norte", "RR": "Norte", "TO": "Norte",
    "AL": "Nordeste", "BA": "Nordeste", "CE": "Nordeste", "MA": "Nordeste", "PB": "Nordeste",
    "PE": "Nordeste", "PI": "Nordeste", "RN": "Nordeste", "SE": "Nordeste",
    "DF": "Centro-Oeste", "GO": "Centro-Oeste", "MT": "Centro-Oeste", "MS": "Centro-Oeste",
    "ES": "Sudeste", "MG": "Sudeste", "RJ": "Sudeste", "SP": "Sudeste",
    "PR": "Sul", "RS": "Sul", "SC": "Sul",
    "BR": "Nacional",
}

SPHERE_LABELS = {
    "federal": "Pública Federal",
    "estadual": "Pública Estadual / Distrital",
    "municipal": "Pública Municipal",
    "privado": "Privada / Filantrópica",
    "forcas_armadas": "Forças Armadas",
    "sociedade_amb": "Sociedade Médica / AMB / CNRM",
}

# Tuple format:
# (inst_id, name, city, uf, sphere, linked_proc_id, board_key, enare_status, comp_summary, history, research, contact, quality_news)

PUBLIC_INSTITUTIONS = [
    # --- NORTE ---
    ("inst_ac_fundhacre", "Fundação Hospital Estadual do Acre (FUNDHACRE)", "Rio Branco", "AC", "estadual", "enare_enamed", "inep_enamed", "Integrado / Parceiro ENARE",
     "ENARE 11,83 c/v (2026); série local isolada: N/D oficial",
     "Principal complexo hospitalar terciário público do Acre em Rio Branco, referência estadual em média e alta complexidade.",
     "Linhas clínicas em infectologia amazônica, hepatites virais (delta/B), nefrologia e cirurgia geral.",
     "COREME FUNDHACRE / SESACRE — Portal oficial: ac.gov.br · enare.ebserh.gov.br (Rio Branco/AC).",
     "Notícias públicas do Acre registram pressões recorrentes por ampliação de leitos de UTI e manutenção estrutural na rede estadual, além de chamadas complementares para fixação de preceptores na Região Norte."),

    ("inst_ac_sesacre", "Secretaria de Estado de Saúde do Acre (SESACRE)", "Rio Branco", "AC", "estadual", "enare_enamed", "inep_enamed", "Integrado ao ENARE",
     "ENARE nacional ~11,83 c/v (2026); histórico isolado pré-ENARE: N/D oficial",
     "Órgão gestor estadual coordenador dos programas de residência vinculados à rede hospitalar e atenção especializada do Acre.",
     "Saúde amazônica, vigilância epidemiológica, atenção materno-infantil e medicina de família.",
     "SESACRE / COREME Estadual — Portal: saude.ac.gov.br (Rio Branco/AC).",
     "Editais e notas sindicais regionais apontam desafios históricos de reposição de insumos e fixação médica em unidades do Vale do Juruá e Alto Acre."),

    ("inst_ap_unifap", "Universidade Federal do Amapá (UNIFAP)", "Macapá", "AP", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026); HU-UNIFAP em expansão desde 2022–2025",
     "Universidade federal sediada em Macapá cujo Hospital Universitário (HU-UNIFAP/EBSERH) ampliou a oferta de campos de prática no extremo Norte.",
     "Pesquisa em doenças tropicais, atenção primária amazônica, ginecologia/obstetrícia e clínica médica.",
     "COREME UNIFAP / HU-UNIFAP EBSERH — Portal: unifap.br · ebserh.gov.br (Macapá/AP).",
     "ALERTA PÚBLICO: Como HU federal da rede EBSERH, foi impactado pela greve nacional EBSERH de 2024 e enfrenta fase de implantação gradual de leitos e equipes completas de preceptoria."),

    ("inst_am_ufam", "Universidade Federal do Amazonas (UFAM — HUGV)", "Manaus", "AM", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026); histórico pré-ENARE via CERMAM",
     "Hospital Universitário Getúlio Vargas (HUGV-UFAM/EBSERH), referência terciária federal no Amazonas desde a década de 1960.",
     "Cirurgia, clínica médica, doenças infecciosas amazônicas (Fundação de Medicina Tropical parceira) e nefrologia.",
     "COREME HUGV-UFAM / EBSERH — Portal: ufam.edu.br · hugv.ebserh.gov.br (Manaus/AM).",
     "ALERTA PÚBLICO: Impactado pela paralisação nacional EBSERH (2024) e demandas sindicais por reajuste/infraestrutura no HUGV após entregas de novos blocos hospitalares."),

    ("inst_am_cermam", "Comissão Estadual de Residência Médica do Amazonas (CERMAM)", "Manaus", "AM", "estadual", "enare_enamed", "inep_enamed", "Seleção Unificada Estadual / Articulação ENARE",
     "Série unificada local variável; vagas federais no ENARE (~11,83 c/v); detalhamento por especialidade: N/D oficial",
     "Comissão responsável pela seleção unificada estadual (SUSAM/SES-AM: HPS 28 de Agosto, João Lúcio, Francisca Mendes, FMT-HVD).",
     "Trauma amazônico, cardiologia (Hospital Francisca Mendes), infectologia tropical (FMT) e pediatria.",
     "CERMAM / SUS-AM — Portal oficial: cermam.com.br · saude.am.gov.br (Manaus/AM).",
     "Notícias locais e do CRM-AM relatam superlotação frequente nos prontos-socorros 28 de Agosto e João Lúcio e debates sobre escalas e insumos na rede estadual."),

    ("inst_pa_ufpa", "Universidade Federal do Pará (UFPA)", "Belém", "PA", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE (após transição PSU-PA)",
     "Migrada ao ENARE (~11,83 c/v 2026); antes via PSU-PA (~8–12 c/v)",
     "Tradicional universidade federal paraense formando residentes no Complexo Hospitalar Universitário da UFPA (HUBFS e HUJBB).",
     "Endemias tropicais da Amazônia, pneumologia/TB, endocrinologia e clínica médica.",
     "COREME UFPA / Complexo HU-UFPA EBSERH — Portal: ufpa.br · chu.ebserh.gov.br (Belém/PA).",
     "ALERTA PÚBLICO: Greve nacional dos trabalhadores EBSERH em 2024 afetou atendimentos eletivos no complexo hospitalar em Belém; ociosidade pontual em MFC no interior."),

    ("inst_pa_uepa", "Universidade do Estado do Pará (UEPA)", "Belém", "PA", "estadual", "enare_enamed", "inep_enamed", "PSU-PA / Articulação Estadual e ENARE",
     "Histórico PSU-PA ~7–12 c/v; séries abertas anuais isoladas: N/D oficial",
     "Universidade estadual com forte atuação na capital (Belém) e polos do interior paraense (Santarém, Marabá).",
     "Medicina tropical, saúde coletiva amazônica, trauma (Hospital Metropolitano) e cirurgia.",
     "UEPA / COREME Estadual — Portal: uepa.br (Belém/PA).",
     "Sindicatos médicos paraenses (Sindmepa) apontaram pontualmente desafios de infraestrutura e segurança em hospitais regionais conveniados no interior."),

    ("inst_pa_hujbb", "Hospital Universitário João de Barros Barreto (HUJBB / UFPA)", "Belém", "PA", "federal", "enare_enamed", "inep_enamed", "Adesão ENARE (EBSERH)",
     "ENARE ~11,83 c/v (2026); destaque em Pneumologia e Infectologia",
     "Hospital universitário referência histórica na Região Norte para doenças infectoparasitárias, tuberculose multirresistente, pneumologia e endocrinologia.",
     "Pneumologia (TB/DPOC), endocrinologia (diabetes/tireoide), oncologia e infectologia.",
     "COREME HUJBB-UFPA/EBSERH — Portal: ufpa.br · ebserh.gov.br (Belém/PA).",
     "ALERTA PÚBLICO: Sujeito às greves EBSERH (2024) e demandas históricas de modernização de alas hospitalares registradas pela imprensa paraense."),

    ("inst_pa_psupa", "Processo Seletivo Unificado do Pará (PSU-PA — Belém, Marabá e Santarém)", "Belém, Marabá e Santarém", "PA", "estadual", "enare_enamed", "inep_enamed", "Histórico Unificado Estadual / Migração parcial ENARE",
     "Histórico geral ~7–11 c/v; detalhamento por hospital/ano: N/D oficial consolidado",
     "Seleção estadual integrando hospitais públicos regionais (Ophir Loyola, Santa Casa do Pará, Gaspar Vianna, regionais de Marabá e Santarém).",
     "Oncologia (Ophir Loyola), cardiologia (Gaspar Vianna), obstetrícia de alto risco e interiorização médica.",
     "SESPA / COREMEs participantes — Portal: saude.pa.gov.br (PA).",
     "Notícias estaduais documentam alta rotatividade e sobra de vagas em especialidades básicas nos polos de Marabá e Santarém frente à concentração em Belém."),

    ("inst_ro_sesauro", "Secretaria de Estado da Saúde de Rondônia (SESAU-RO)", "Porto Velho", "RO", "estadual", "enare_enamed", "inep_enamed", "Integrado ao ENARE / Seleção Estadual",
     "ENARE ~11,83 c/v (2026); série isolada RO: N/D oficial",
     "Coordenação estadual dos programas de residência médica em Rondônia vinculados à SESAU e CEREM-RO.",
     "Medicina de urgência, clínica médica, infectologia de fronteira amazônica e MFC.",
     "SESAU-RO / COREME Porto Velho — Portal: rondonia.ro.gov.br (Porto Velho/RO).",
     "Relatórios locais do CREMERO e imprensa estadual citaram superlotação crônica e falta de insumos pontuais nos prontos-socorros João Paulo II e rede estadual."),

    ("inst_ro_arypinheiro", "Hospital de Base Dr. Ary Pinheiro (Porto Velho / RO)", "Porto Velho", "RO", "estadual", "enare_enamed", "inep_enamed", "Seleção Estadual RO / ENARE",
     "Edital estadual RO / ENARE; concorrência isolada: N/D oficial",
     "Principal hospital terciário de alta complexidade da rede estadual de Rondônia, sediado em Porto Velho.",
     "Clínica médica, cirurgia geral, terapia intensiva, nefrologia e obstetrícia de alto risco.",
     "COREME HBAP / SESAU-RO — Portal: rondonia.ro.gov.br (Porto Velho/RO).",
     "ALERTA PÚBLICO: Vistorias do CREMERO e reportagens regionais apontaram déficit de leitos cirúrgicos e sobrecarga de demanda de todo o estado e sul do Amazonas."),

    ("inst_rr_ufrr", "Universidade Federal de Roraima (UFRR)", "Boa Vista", "RR", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026); série isolada pré-ENARE: N/D oficial",
     "Única universidade federal de Roraima, atuando em parceria com o Hospital Geral de Roraima e rede assistencial de fronteira.",
     "Saúde indígena, medicina de família e comunidade, infectologia de fronteira e pediatria.",
     "COREME UFRR — Portal oficial: ufrr.br · enare.ebserh.gov.br (Boa Vista/RR).",
     "Notícias nacionais destacaram forte pressão assistencial em Boa Vista decorrente do fluxo migratório e crise sanitária regional, sobrecarregando serviços-escola."),

    ("inst_rr_cerem", "Comissão Estadual de Residência Médica de Roraima (CEREM-RR)", "Boa Vista", "RR", "estadual", "enare_enamed", "inep_enamed", "Articulação Estadual / ENARE",
     "Edital estadual RR / ENARE; séries isoladas por área: N/D oficial",
     "Coordenação estadual dos programas ligados ao Hospital Geral de Roraima (HGR) e Hospital Materno Infantil Nossa Senhora de Nazareth.",
     "Trauma, ginecologia/obstetrícia de alto risco, infectologia e pediatria.",
     "SESAU-RR / CEREM-RR — Portal: saude.rr.gov.br (Boa Vista/RR).",
     "ALERTA PÚBLICO: Denúncias do CRM-RR e Ministério Público apontaram intercorrências graves na maternidade e reformas prolongadas no HGR afetando campos de estágio."),

    ("inst_to_uft", "Universidade Federal do Tocantins (UFT — HDT/HGP)", "Palmas", "TO", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026); vagas em Palmas e rede parceira",
     "Principal instituição federal do Tocantins, atuando no Hospital Geral de Palmas (HGP) e rede parceira.",
     "Clínica médica, cardiologia, MFC, obstetrícia e doenças tropicais.",
     "COREME UFT — Portal: uft.edu.br · enare.ebserh.gov.br (Palmas/TO).",
     "Notícias estaduais registraram periodicamente sobrecarga no Hospital Geral de Palmas e mobilizações por pagamento regular de complementações e infraestrutura."),

    ("inst_to_ufnt", "Universidade Federal do Norte do Tocantins (UFNT — HDT/EBSERH)", "Araguaína", "TO", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026); polo norte do Tocantins",
     "Desmembrada da UFT, gerencia o Hospital de Doenças Tropicais (HDT-UFNT/EBSERH) em Araguaína, único HU EBSERH do estado.",
     "Doenças infecciosas/tropicais, clínica médica e atenção integral no Bico do Papagaio.",
     "COREME HDT-UFNT/EBSERH — Portal: ufnt.edu.br · hdt.ebserh.gov.br (Araguaína/TO).",
     "ALERTA PÚBLICO: Afectada pelas paralisações da rede EBSERH (2024) e desafios de fixação de especialistas no norte tocantinense."),

    ("inst_to_smspalmas", "Secretaria Municipal de Saúde de Palmas (FESP / SMS-Palmas)", "Palmas", "TO", "municipal", "sms_palmas", "inep_enamed", "Edital Municipal / Integração Regional",
     "Processo próprio FESP/Palmas (~3–8 c/v em MFC e Saúde Coletiva); séries completas: N/D oficial",
     "Programa municipal referência nacional na Região Norte em Medicina de Família e Comunidade integrado à Fundação Escola de Saúde Pública (FESP).",
     "Atenção Primária à Saúde, saúde coletiva e matriciamento no SUS municipal.",
     "FESP / SMS-Palmas — Portal: palmas.to.gov.br (Palmas/TO).",
     "Avaliação positiva na APS, embora editais registrem vagas remanescentes eventuais em MFC acompanhando a tendência nacional de ociosidade parcial da especialidade."),

    # --- NORDESTE ---
    ("inst_al_ufal", "Universidade Federal de Alagoas (UFAL — HUPAA)", "Maceió", "AL", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026); Hospital Universitário Prof. Alberto Antunes",
     "Complexo HUPAA-UFAL/EBSERH em Maceió, principal centro acadêmico federal de Alagoas.",
     "Clínica médica, endocrinologia, nefrologia, pediatria e ginecologia/obstetrícia.",
     "COREME HUPAA-UFAL/EBSERH — Portal: ufal.br · hupaa.ebserh.gov.br (Maceió/AL).",
     "ALERTA PÚBLICO: Envolvido na greve nacional EBSERH de 2024; imprensa local já destacou fila cirúrgica eletiva e demandas por renovação de equipamentos."),

    ("inst_al_uncisal", "Universidade Estadual de Ciências da Saúde de Alagoas (UNCISAL)", "Maceió", "AL", "estadual", "enare_enamed", "inep_enamed", "PSU-AL / Articulação ENARE",
     "Edital UNCISAL/PSU-AL; séries isoladas: N/D oficial",
     "Universidade estadual pública exclusiva da área de saúde em Maceió, ligada ao Hospital Escola Hélvio Auto e Maternidade Santa Mônica.",
     "Infectologia, pediatria, neonatologia, ginecologia/obstetrícia e nefrologia.",
     "UNCISAL / COREME — Portal: uncisal.edu.br (Maceió/AL).",
     "Notícias de Alagoas relataram historicamente crises pontuais de repasse orçamentário estadual e superlotação na Maternidade Escola Santa Mônica."),

    ("inst_al_psual", "Processo Seletivo Unificado de Alagoas (PSU-AL)", "Maceió", "AL", "estadual", "enare_enamed", "inep_enamed", "Seleção Unificada AL / Convergência ENARE",
     "Histórico estadual consolidado: N/D oficial aberto 2020–2026 por especialidade",
     "Certame unificado reunindo instituições públicas estaduais (SESAU-AL / Hospital Geral do Estado — HGE) e parceiros em Maceió e Arapiraca.",
     "Trauma de alta demanda (HGE), emergência clínica, pediatria e cirurgia geral.",
     "CEREM-AL / SESAU-AL — Portal: saude.al.gov.br (Maceió/AL).",
     "Sindmed-AL e imprensa estadual denunciaram superlotação crônica do HGE de Maceió e escalas tensas em urgências."),

    ("inst_ba_ufba", "Universidade Federal da Bahia (UFBA — HUPES / MCO)", "Salvador", "BA", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE (após histórico SUS-BA)",
     "Migrada plenamente ao ENARE (~11,83 c/v 2026)",
     "Berço histórico do ensino médico brasileiro (1808), com o Complexo Hospitalar Universitário Prof. Edgard Santos (HUPES) e Maternidade Climério de Oliveira.",
     "Imunologia, doenças tropicais, cardiologia, endocrinologia, nefrologia e pneumologia.",
     "COREME HUPES-UFBA/EBSERH — Portal: ufba.br · hupes.ebserh.gov.br (Salvador/BA).",
     "ALERTA PÚBLICO: Paralisação nacional EBSERH (2024) impactou ambulatórios no HUPES; manutenção predial de áreas antigas tem histórico recorrente na mídia baiana."),

    ("inst_ba_sesab", "Secretaria da Saúde do Estado da Bahia (SESAB)", "Salvador", "BA", "estadual", "sus_ba", "strix_ba", "SUS-BA / PSU-BA (Strix Educação)",
     "SUS-BA ~8–18 c/v conforme especialidade; dados isolados por hospital: N/D oficial",
     "Gestora dos grandes hospitais públicos da capital (HGRS, HGE, Couto Maia, Ana Nery, Ernesto Simões) e interior baiano.",
     "Trauma, cardiologia intervencionista (Ana Nery), nefrologia (HGRS) e infectologia (Couto Maia).",
     "SESAB / CEREM-BA — Portal: saude.ba.gov.br · strixeducacao.com.br (Salvador/BA).",
     "ALERTA PÚBLICO: Sindimed-BA e CREMEB apontaram em diferentes anos superlotação no HGE e rotatividade de OSs/equipes em hospitais estaduais do interior."),

    ("inst_ba_fesfsus", "Fundação Estatal Saúde da Família (FESF-SUS — Bahia)", "Salvador", "BA", "estadual", "sus_ba", "strix_ba", "SUS-BA / Editais Próprios APS",
     "Demanda variável em MFC (maior ociosidade fora de Salvador); séries completas: N/D oficial",
     "Fundação pública interfederativa baiana reconhecida nacionalmente pela residência integrada em Medicina de Família e Comunidade.",
     "Atenção Primária à Saúde, saúde da população do campo/quilombola e gestão do SUS.",
     "FESF-SUS Bahia — Portal: fesfsus.ba.gov.br (Salvador/BA).",
     "Apresenta desafio comum nacional da MFC com vagas remanescentes em municípios distantes da Região Metropolitana de Salvador."),

    ("inst_ba_susba", "SUS-BA / PSU-BA — Hospitais Públicos Regionais (10+ Polos na Bahia)", "Salvador, Feira de Santana, Jequié, Juazeiro, Ilhéus, Barreiras, Guanambi, Irecê, Santo Antônio de Jesus e Vitória da Conquista", "BA", "estadual", "sus_ba", "strix_ba", "Processo Unificado Estadual (Strix/CEREM-BA)",
     "Geral SUS-BA ~8–15 c/v; concorrência por polo interiorano: N/D oficial detalhado",
     "Maior processo seletivo unificado estadual do Nordeste em capilaridade territorial, cobrindo 10 polos hospitalares públicos baianos.",
     "Urgência e emergência regional, cirurgia geral, clínica médica, pediatria e ginecologia/obstetrícia.",
     "CEREM-BA / Strix Educação — Portal: strixeducacao.com.br (BA).",
     "ALERTA PÚBLICO: Relatos do Sindimed apontam disparidade estrutural entre hospitais consolidados de Salvador/Feira/Conquista e polos menores do Oeste/Sertão quanto à regularidade de preceptoria."),

    ("inst_ce_ufc", "Universidade Federal do Ceará (UFC — Fortaleza e Sobral)", "Fortaleza / Sobral", "CE", "federal", "surce_ce", "inep_enamed", "Migrado ao ENARE (2025/2026 após SURCE)",
     "Até 2024 no SURCE; em 2025/2026 no ENARE (~11,83 c/v geral)",
     "Hospital Universitário Walter Cantídio (HUWC) e Maternidade Escola Assis Chateaubriand (MEAC) em Fortaleza, além do campus Sobral.",
     "Transplantes, gastroenterologia, hematologia, endocrinologia, obstetrícia de alto risco e medicina intensiva.",
     "COREME Complexo CH-UFC/EBSERH — Portal: ufc.br · chufc.ebserh.gov.br (Fortaleza/Sobral — CE).",
     "ALERTA PÚBLICO: Aderiu ao movimento nacional de greve EBSERH em 2024; alta reputação acadêmica, porém com registro de superlotação no setor de emergências parceiras."),

    ("inst_ce_ufca", "Universidade Federal do Cariri (UFCA — Barbalha)", "Barbalha", "CE", "federal", "surce_ce", "inep_enamed", "ENARE / Histórico SURCE",
     "ENARE ~11,83 c/v (2026); interiorização no Cariri cearense",
     "Campus médico no sul do Ceará atuando em parceria com o Hospital Regional do Cariri e hospitais-escola em Barbalha e Juazeiro do Norte.",
     "Clínica médica, saúde coletiva do semiárido e cirurgia.",
     "COREME UFCA — Portal: ufca.edu.br (Barbalha/CE).",
     "Observação: programas interioranos enfrentam competição com capitais, ocasionando chamadas adicionais para preenchimento integral."),

    ("inst_ce_espce", "Escola de Saúde Pública do Ceará (ESP-CE)", "Fortaleza", "CE", "estadual", "surce_ce", "inep_enamed", "Migrado ao ENARE (ex-SURCE)",
     "Histórico SURCE; integrado ao ENARE 2025/2026",
     "Instituição estadual estratégica na coordenação da rede de residências médicas e multiprofissionais da SESA-CE no Ceará.",
     "Medicina de família e comunidade, saúde coletiva, emergência e gestão em saúde.",
     "ESP-CE — Portal oficial: esp.ce.gov.br (Fortaleza/CE).",
     "Reconhecida pela formação na rede de policlínicas e hospitais regionais; segue dinâmica nacional de reopções em vagas de MFC no interior."),

    ("inst_ce_sesa", "Secretaria da Saúde do Estado do Ceará (SESA-CE)", "Fortaleza", "CE", "estadual", "surce_ce", "inep_enamed", "Migrado ao ENARE (ex-SURCE)",
     "Histórico SURCE; integrado ao ENARE 2025/2026",
     "Coordena hospitais estaduais de referência em Fortaleza e interior (HGF, Hospital de Messejana, HIAS, HGCC, HRN Sobral, HRC Cariri).",
     "Cardiologia e pneumologia no Hospital de Messejana (referência nacional em transplante pulmonar/cardíaco), neurologia/AVC no HGF.",
     "SESA-CE / COREMEs — Portal: saude.ce.gov.br (Fortaleza/CE).",
     "ALERTA PÚBLICO: Imprensa cearense e Sindicato dos Médicos do Ceará noticiaram frequentemente superlotação no HGF e no IJF (municipal parceiro), além de déficit ocasional de insumos."),

    ("inst_ce_surce", "SURCE — Processo Seletivo Unificado do Ceará (Municípios Participantes)", "Fortaleza e interior do CE", "CE", "estadual", "surce_ce", "inep_enamed", "Encerrou seleção própria → Migrado ao ENARE",
     "Ativo até 2024; 2025–2026 unificado via ENARE/ENAMED",
     "Consórcio estadual que unificou por décadas UFC, SESA, ESP-CE e SMS Fortaleza antes da transição definitiva ao ENARE nacional.",
     "Clínica, cirurgia, pediatria, GO, cardiologia/pneumologia (Messejana) e trauma (IJF).",
     "Portal histórico SURCE / ESP-CE · Atual: enare.ebserh.gov.br (CE).",
     "OBSERVAÇÃO DE TRANSIÇÃO: Candidatos devem obrigatoriamente acompanhar o edital ENARE/ENAMED vigente em vez de buscar edital SURCE isolado."),

    ("inst_ma_ufma", "Universidade Federal do Maranhão (UFMA)", "São Luís", "MA", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026); principal polo federal do Maranhão",
     "Principal instituição federal maranhense de ensino médico, com programas no HU-UFMA e unidades parceiras.",
     "Nefrologia (referência em diálise e transplante no MA), cardiologia, clínica médica e obstetrícia.",
     "COREME UFMA — Portal: portais.ufma.br · enare.ebserh.gov.br (São Luís/MA).",
     "ALERTA PÚBLICO: Envolvida na greve nacional EBSERH de 2024; mantém uma das maiores estruturas terciárias do estado."),

    ("inst_ma_uema", "Universidade Estadual do Maranhão (UEMA)", "São Luís", "MA", "estadual", "enare_enamed", "inep_enamed", "Edital Estadual / Articulação ENARE",
     "Concorrência local isolada: N/D oficial consolidado",
     "Instituição estadual maranhense com expansão médica recente (Caxias e São Luís) e vínculo com a rede pública estadual SES-MA.",
     "Saúde coletiva, medicina preventiva e clínica médica.",
     "UEMA / SES-MA — Portal: uema.br · saude.ma.gov.br (São Luís/MA).",
     "Programas mais jovens em consolidação junto aos hospitais estaduais (Hospital Dr. Carlos Macieira / Socorrão)."),

    ("inst_ma_huufma", "Hospital Universitário da UFMA (HU-UFMA / EBSERH)", "São Luís", "MA", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026)",
     "Hospital Presidente Dutra e Unidade Materno-Infantil sob gestão EBSERH, centro de alta complexidade SUS no Maranhão.",
     "Nefrologia, cirurgia cardiovascular, neonatologia, ginecologia/obstetrícia e pneumologia.",
     "COREME HU-UFMA/EBSERH — Portal: huufma.ebserh.gov.br (São Luís/MA).",
     "ALERTA PÚBLICO: Paralisação EBSERH (2024) e denúncias pontuais de déficit de escalas em emergências municipais conveniadas em São Luís."),

    ("inst_ma_imperatriz", "Rede Pública Estadual de Imperatriz (Hospital Macrorregional / SES-MA)", "Imperatriz", "MA", "estadual", "enare_enamed", "inep_enamed", "Seleção Estadual SES-MA / ENARE",
     "Séries anuais detalhadas: N/D oficial aberto",
     "Unidades estaduais polo do sul maranhense (Hospital Macrorregional Dra. Ruth Noleto e Hospital Municipal de Imperatriz).",
     "Trauma regional, clínica médica, obstetrícia e medicina de família no eixo Tocantins-Maranhão.",
     "SES-MA / COREME Imperatriz — Portal: saude.ma.gov.br (Imperatriz/MA).",
     "Notícias regionais já registraram sobrecarga assistencial e atrasos pontuais de insumos no Socorrão de Imperatriz."),

    ("inst_pb_ufpb", "Universidade Federal da Paraíba (UFPB — HULW)", "João Pessoa", "PB", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026); antes seleção própria UFPB",
     "Hospital Universitário Lauro Wanderley (HULW-UFPB/EBSERH), referência terciária federal em João Pessoa desde 1980.",
     "Endocrinologia, cardiologia, reumatologia, infectologia, pediatria e cirurgia geral.",
     "COREME HULW-UFPB/EBSERH — Portal: ufpb.br · hulw.ebserh.gov.br (João Pessoa/PB).",
     "ALERTA PÚBLICO: Participou da greve nacional EBSERH de 2024; reportagens paraibanas também registraram demandas de manutenção predial e filas cirúrgicas no HULW."),

    ("inst_pb_ufcg_cg", "Universidade Federal de Campina Grande (UFCG — HUAC Campina Grande)", "Campina Grande", "PB", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026)",
     "Hospital Universitário Alcides Carneiro (HUAC-UFCG/EBSERH), principal polo acadêmico federal do interior da Paraíba.",
     "Clínica médica, pediatria, ginecologia/obstetrícia e cirurgia geral.",
     "COREME HUAC-UFCG/EBSERH — Portal: ufcg.edu.br · huac.ebserh.gov.br (Campina Grande/PB).",
     "ALERTA PÚBLICO: Greve nacional EBSERH (2024) e obras de ampliação hospitalar em andamento; boa avaliação de preceptoria acadêmica pelo CRM-PB."),

    ("inst_pb_ufcg_cajazeiras", "Universidade Federal de Campina Grande (UFCG — HUJB Cajazeiras)", "Cajazeiras", "PB", "federal", "enare_enamed", "inep_enamed", "Adesão ENARE",
     "ENARE ~11,83 c/v (2026); interiorização no Sertão paraibano",
     "Hospital Universitário Júlio Bandeira (HUJB-UFCG/EBSERH) em Cajazeiras, referência em pediatria e atenção materno-infantil no Alto Sertão.",
     "Pediatria, clínica médica e Medicina de Família e Comunidade no Sertão.",
     "COREME HUJB-UFCG/EBSERH — Portal: hujb.ebserh.gov.br (Cajazeiras/PB).",
     "Programas do Sertão enfrentam maior risco de vagas remanescentes em chamadas iniciais, exigindo novas convocações via ENARE."),

    ("inst_pb_esppb", "Escola de Saúde Pública da Paraíba (ESP-PB / SES-PB)", "João Pessoa", "PB", "estadual", "ses_pb_esp", "inep_enamed", "Seleção Estadual Própria (ESP-PB)",
     "Concorrência variável por polo (JP/CG/Patos); séries anuais consolidadas: N/D oficial",
     "Escola estadual que coordena os programas de residência médica da rede SES-PB (Trauma JP, Trauma CG, Edson Ramalho, Arlinda Marques, Metropolitano de Santa Rita).",
     "Trauma, cardiologia intervencionista (Metropolitano), pediatria (Arlinda Marques), MFC e ginecologia/obstetrícia.",
     "ESP-PB / SES-PB — Portal: paraiba.pb.gov.br/saude · esp.pb.gov.br (João Pessoa/PB).",
     "Notícias locais e CRM-PB registram alta demanda nos Hospitais de Trauma de João Pessoa e Campina Grande e fiscalizações sobre escalas em hospitais regionais do Sertão."),

    ("inst_pb_smsjp", "Secretaria Municipal de Saúde de João Pessoa (SMS-JP)", "João Pessoa", "PB", "municipal", "sms_jp_pb", "inep_enamed", "Seleção Municipal / Integração Regional",
     "Processo próprio / municipal (vagas concentradas em MFC e rede municipal); histórico aberto parcial: N/D oficial completo",
     "Coordena o programa de Medicina de Família e Comunidade e campos nos hospitais municipais Santa Isabel e Trauminha de Mangabeira.",
     "Atenção Primária à Saúde, urgência traumatológica municipal e clínica médica.",
     "SMS João Pessoa — Portal: joaopessoa.pb.gov.br (João Pessoa/PB).",
     "Vistorias do CRM-PB no Complexo Hospitalar Tarcísio Burity (Trauminha) em anos recentes apontaram necessidade de adequação estrutural e insumos."),

    ("inst_pb_smscg", "Secretaria Municipal de Saúde de Campina Grande (SMS-CG)", "Campina Grande", "PB", "municipal", "ses_pb_esp", "inep_enamed", "Seleção Municipal / Parceria Regional",
     "Séries anuais por especialidade: N/D oficial aberto",
     "Rede municipal da segunda maior cidade da Paraíba, integrando Unidades Básicas de Saúde e o Hospital Municipal Pedro I / ISEI.",
     "Medicina de Família e Comunidade e atenção secundária municipal.",
     "SMS Campina Grande — Portal: campinagrande.pb.gov.br (Campina Grande/PB).",
     "CRM-PB e imprensa local já apontaram pressões orçamentárias e filas de regulação no SUS municipal e rede conveniada de Campina Grande."),

    ("inst_pe_ufpe", "Universidade Federal de Pernambuco (UFPE — HC-UFPE)", "Recife", "PE", "federal", "ses_pe", "amp_iaupe", "SES-PE / Articulação ENARE (ver edital anual)",
     "Histórico SES-PE ~10–30 c/v conforme especialidade",
     "Hospital das Clínicas da UFPE (HC-UFPE/EBSERH), referência federal terciária em Pernambuco desde 1979.",
     "Nefrologia, pneumologia, endocrinologia, cardiologia, doenças infecciosas e cirurgia.",
     "COREME HC-UFPE/EBSERH — Portal: ufpe.br · hcufpe.ebserh.gov.br (Recife/PE).",
     "ALERTA PÚBLICO: Participação na greve EBSERH de 2024 e relatos periódicos da mídia local sobre restrições estruturais de blocos do HC-UFPE em reforma."),

    ("inst_pe_upe_recife", "Universidade de Pernambuco (UPE — HUOC / PROCAPE — Recife)", "Recife", "PE", "estadual", "ses_pe", "amp_iaupe", "SES-PE Unificado (IAUPE/UPE)",
     "Histórico SES-PE; PROCAPE/HUOC entre os mais disputados do NE",
     "Integra o Hospital Universitário Oswaldo Cruz (HUOC), o Pronto-Socorro Cardiológico de Pernambuco (PROCAPE) e o CISAM.",
     "Cardiologia (PROCAPE), oncologia/infectologia (HUOC) e obstetrícia de alto risco (CISAM).",
     "UPE / UPENET-IAUPE — Portal: upe.br · upenet.com.br (Recife/PE).",
     "Notícias estaduais e CREMEPE já relataram superlotação frequente na emergência cardiológica do PROCAPE devido à demanda macrorregional."),

    ("inst_pe_sespe", "Secretaria Estadual de Saúde de Pernambuco (SES-PE)", "Recife", "PE", "estadual", "ses_pe", "amp_iaupe", "Processo Unificado SES-PE (IAUPE)",
     "Geral ~8–16 c/v; varia fortemente entre capital (HR/Getúlio Vargas) e interior",
     "Maior seleção unificada estadual do Nordeste, unindo grandes hospitais de emergência do Recife (Restauração, Getúlio Vargas, Otávio de Freitas, Agamenon Magalhães) e interior.",
     "Trauma/neurocirurgia, pneumologia (Otávio de Freitas), nefrologia/endocrinologia (Agamenon) e clínica médica.",
     "SES-PE / UPENET-IAUPE — Portal: saude.pe.gov.br · upenet.com.br (Recife/PE).",
     "ALERTA PÚBLICO: SIMEPE e CREMEPE denunciaram reiteradamente superlotação severa e déficit de macas/insumos no Hospital da Restauração (HR) e Getúlio Vargas."),

    ("inst_pe_univasf", "Universidade Federal do Vale do São Francisco (UNIVASF — HU-UNIVASF)", "Petrolina", "PE", "federal", "enare_enamed", "inep_enamed", "ENARE / Articulação SES-PE",
     "ENARE ~11,83 c/v (2026); polo do Submédio São Francisco",
     "Hospital Universitário da UNIVASF (HU-UNIVASF/EBSERH), referência de trauma e alta complexidade para cerca de 53 municípios de PE e BA.",
     "Trauma, ortopedia, clínica médica, neurocirurgia e medicina intensiva.",
     "COREME HU-UNIVASF/EBSERH — Portal: univasf.edu.br · huunivasf.ebserh.gov.br (Petrolina/PE).",
     "ALERTA PÚBLICO: Greve EBSERH (2024) e relatos recorrentes da imprensa do Sertão sobre superlotação crônica da porta de trauma do HU-UNIVASF."),

    ("inst_pe_upe_garanhuns", "Universidade de Pernambuco (UPE — Campus Garanhuns)", "Garanhuns", "PE", "estadual", "ses_pe", "amp_iaupe", "SES-PE Unificado (IAUPE)",
     "Edital SES-PE Interior; série isolada por área: N/D oficial",
     "Polo do Agreste Meridional vinculado ao Hospital Regional Dom Moura e rede municipal/estadual de Garanhuns.",
     "Medicina de Família e Comunidade, clínica médica e saúde materno-infantil regional.",
     "UPE Campus Garanhuns / SES-PE — Portal: upe.br · upenet.com.br (Garanhuns/PE).",
     "Notícias locais apontam maior rotatividade de preceptores e menor volume subespecializado comparado ao Recife."),

    ("inst_pe_upe_serratalhada", "Universidade de Pernambuco (UPE — Campus Serra Talhada)", "Serra Talhada", "PE", "estadual", "ses_pe", "amp_iaupe", "SES-PE Unificado (IAUPE)",
     "Edital SES-PE Sertão; série isolada por área: N/D oficial",
     "Campus interiorizado no Sertão do Pajeú integrado ao Hospital Regional Professor Agamenon Magalhães (HOSPAM).",
     "Clínica médica, saúde coletiva do semiárido e MFC.",
     "UPE Serra Talhada / SES-PE — Portal: upe.br · upenet.com.br (Serra Talhada/PE).",
     "Programas do Sertão registraram em editais vagas remanescentes eventuais após chamadas iniciais da capital."),

    ("inst_pi_ufpi", "Universidade Federal do Piauí (UFPI)", "Teresina", "PI", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026)",
     "Principal instituição federal do Piauí, atuando na formação de médicos residentes desde a década de 1980.",
     "Clínica médica, cardiologia, pneumologia, dermatologia e MFC.",
     "COREME UFPI — Portal: ufpi.br · enare.ebserh.gov.br (Teresina/PI).",
     "Integrada plenamente ao ENARE; eventuais tensões registradas no Piauí concentram-se na rede estadual parceira."),

    ("inst_pi_uespi", "Universidade Estadual do Piauí (UESPI — Hospital Getúlio Vargas)", "Teresina", "PI", "estadual", "enare_enamed", "inep_enamed", "Articulação Estadual / ENARE",
     "Séries consolidadas por especialidade: N/D oficial aberto",
     "Universidade estadual com forte vínculo assistencial ao Hospital Getúlio Vargas (HGV) e Maternidade Dona Evangelina Rosa.",
     "Cirurgia geral, clínica médica, ginecologia/obstetrícia e ortopedia.",
     "UESPI / COREME SESAPI — Portal: uespi.br · saude.pi.gov.br (Teresina/PI).",
     "ALERTA PÚBLICO: CRM-PI e imprensa local noticiaram superlotação e limitações estruturais históricas no HGV e na antiga Maternidade Dona Evangelina Rosa."),

    ("inst_pi_huufpi", "Hospital Universitário da UFPI (HU-UFPI / EBSERH)", "Teresina", "PI", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026)",
     "Hospital universitário gerido pela EBSERH em Teresina com forte perfil cirúrgico e diagnóstico eletivo.",
     "Cardiologia, pneumologia, endocrinologia, nefrologia e cirurgia.",
     "COREME HU-UFPI/EBSERH — Portal: huufpi.ebserh.gov.br (Teresina/PI).",
     "ALERTA PÚBLICO: Impactado pela greve EBSERH de 2024; infraestrutura moderna com alta taxa de ocupação de vagas."),

    ("inst_pi_lucidioportella", "Hospital Infantil Lucídio Portella (HILP / SESAPI)", "Teresina", "PI", "estadual", "enare_enamed", "inep_enamed", "Seleção Estadual / ENARE",
     "Séries anuais isoladas: N/D oficial aberto",
     "Principal hospital pediátrico público estadual de referência terciária do Piauí e Meio-Norte.",
     "Pediatria clínica, terapia intensiva pediátrica e cirurgia pediátrica.",
     "SESAPI / COREME HILP — Portal: saude.pi.gov.br (Teresina/PI).",
     "Notícias locais apontam pressão assistencial sazonal intensa em picos de síndromes respiratórias infantis."),

    ("inst_rn_ufrn", "Universidade Federal do Rio Grande do Norte (UFRN — HUOL / MEJC)", "Natal", "RN", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026)",
     "Complexo Hospitalar Universitário Onofre Lopes (HUOL) e Maternidade Escola Januário Cicco (MEJC) sob gestão EBSERH em Natal.",
     "Nefrologia, cardiologia, endocrinologia, obstetrícia de alto risco e medicina intensiva.",
     "COREME HUOL-UFRN/EBSERH — Portal: ufrn.br · huol.ebserh.gov.br (Natal/RN).",
     "ALERTA PÚBLICO: Greve EBSERH (2024) em Natal e reportagens sobre restrição pontual de cirurgias e superlotação na rede estadual de apoio (Walfredo Gurgel)."),

    ("inst_rn_emcm_caico", "Escola Multicampi de Ciências Médicas da UFRN (EMCM — Caicó)", "Caicó", "RN", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026); interiorização no Seridó potiguar",
     "Modelo nacional de formação médica multicampi no interior (Seridó), integrando Caicó, Currais Novos e Santa Cruz.",
     "Medicina de Família e Comunidade, clínica médica interiorana e saúde coletiva.",
     "EMCM-UFRN — Portal: emcm.ufrn.br · enare.ebserh.gov.br (Caicó/RN).",
     "Programas do interior apresentam ocasionalmente vagas remanescentes em chamadas iniciais, preenchidas por reopção nacional."),

    ("inst_rn_uern", "Universidade do Estado do Rio Grande do Norte (UERN)", "Mossoró", "RN", "estadual", "enare_enamed", "inep_enamed", "Adesão / Articulação ENARE",
     "Séries anuais consolidadas: N/D oficial aberto",
     "Faculdade de Ciências da Saúde estadual sediada em Mossoró com atuação no Hospital Regional Tarcísio Maia.",
     "Clínica médica, cirurgia geral e medicina de família e comunidade no Oeste potiguar.",
     "UERN / COREME Mossoró — Portal: uern.br (Mossoró/RN).",
     "ALERTA PÚBLICO: Imprensa potiguar e CREMERN noticiaram recorrentemente superlotação e falta de insumos no Hospital Regional Tarcísio Maia (campo de prática estadual)."),

    ("inst_rn_ufersa", "Universidade Federal Rural do Semi-Árido (UFERSA)", "Mossoró", "RN", "federal", "enare_enamed", "inep_enamed", "ENARE / Programas Regionais",
     "ENARE nacional (~11,83 c/v 2026); histórico isolado limitado",
     "Curso de medicina federal criado pela expansão das universidades federais no semiárido, articulando residências com a rede de Mossoró.",
     "Atenção primária, MFC e clínica médica no semiárido.",
     "UFERSA — Portal: ufersa.edu.br (Mossoró/RN).",
     "Em consolidação hospitalar em parceria com rede municipal/estadual de Mossoró."),

    ("inst_se_ufs", "Universidade Federal de Sergipe (UFS — HU-UFS / Lagarto)", "São Cristóvão / Aracaju", "SE", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026)",
     "Hospital Universitário da UFS (HU-UFS/EBSERH) em Aracaju/São Cristóvão e campus Lagarto (HUL-UFS), referência federal em Sergipe.",
     "Infectologia, endocrinologia, pneumologia, clínica médica e cirurgia.",
     "COREME HU-UFS/EBSERH — Portal: ufs.br · huufs.ebserh.gov.br (São Cristóvão/Aracaju — SE).",
     "ALERTA PÚBLICO: Impactado pela greve nacional EBSERH de 2024; CRM-SE também acompanha sobrecarga da rede estadual associada."),

    ("inst_se_huse", "Hospital de Urgência de Sergipe (HUSE / SES-SE)", "Aracaju", "SE", "estadual", "enare_enamed", "inep_enamed", "Seleção Estadual SES-SE / ENARE",
     "Séries isoladas por área: N/D oficial aberto",
     "Maior hospital público de urgência e emergência de Sergipe, gerido pela Secretaria de Estado da Saúde (SES-SE).",
     "Trauma, emergência clínica, terapia intensiva, nefrologia de urgência e cirurgia geral.",
     "SES-SE / COREME HUSE — Portal: saude.se.gov.br (Aracaju/SE).",
     "ALERTA PÚBLICO: Notícias locais e Sindimed-SE apontaram repetidamente superlotação no pronto-socorro do HUSE e carência de leitos de retaguarda."),

    # --- CENTRO-OESTE ---
    ("inst_df_unb", "Universidade de Brasília (UnB — HUB / EBSERH)", "Brasília", "DF", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026); entre os destinos mais disputados do CO no ENARE",
     "Hospital Universitário de Brasília (HUB-UnB/EBSERH), referência acadêmica federal no Distrito Federal desde 1972.",
     "Cardiologia, endocrinologia, nefrologia, dermatologia, reumatologia e clínica médica.",
     "COREME HUB-UnB/EBSERH — Portal: unb.br · hub.ebserh.gov.br (Brasília/DF).",
     "ALERTA PÚBLICO: Greve nacional EBSERH (2024) afetou agendas eletivas; alta procura nacional e baixa evasão de residentes."),

    ("inst_df_sesdf", "Secretaria de Estado de Saúde do Distrito Federal (SES-DF)", "Brasília", "DF", "estadual", "ses_df", "fcc_comvest_iades", "Processo Próprio Distrital (IADES / SES-DF)",
     "Geral ~8–16 c/v; varia conforme hospital (HBDF, HRAN, HMIB, Taguatinga, Ceilândia)",
     "Uma das maiores redes públicas de saúde do Brasil, com hospitais regionais abrangendo todo o Distrito Federal e Entorno.",
     "Emergência clínica, trauma, pediatria (HMIB/HCB), obstetrícia e medicina de família.",
     "SES-DF / FEPECS — Portal: saude.df.gov.br · fepecs.edu.br (Brasília/DF).",
     "ALERTA PÚBLICO: SindMédico-DF e notícias locais apontaram desabastecimento periódico de insumos, superlotação nos hospitais geridos pelo IGESDF (Base/Santa Maria) e falta de equipamentos diagnósticos."),

    ("inst_df_fepecs", "Fundação de Ensino e Pesquisa em Ciências da Saúde (FEPECS — DF)", "Brasília", "DF", "estadual", "ses_df", "fcc_comvest_iades", "Coordenação SES-DF (IADES)",
     "Seleção vinculada ao edital SES-DF",
     "Fundação pública vinculada à SES-DF que coordena a Escola Superior de Ciências da Saúde (ESCS) e toda a pós-graduação/residência distrital.",
     "Educação médica baseada na comunidade, gestão SUS-DF e pesquisas clínicas hospitalares.",
     "FEPECS — Portal oficial: fepecs.edu.br (Brasília/DF).",
     "Sujeita às mesmas condições estruturais da rede assistencial SES-DF/IGESDF relatadas pela imprensa distrital."),

    ("inst_df_hfa", "Hospital das Forças Armadas (HFA — Brasília/DF)", "Brasília", "DF", "forcas_armadas", "forcas_armadas", "fcc_comvest_iades", "Edital Próprio HFA / Ministério da Defesa",
     "Concorrência variável (vagas civis + militares); séries detalhadas: N/D oficial completo",
     "Hospital federal ligado ao Ministério da Defesa atendendo militares e convênios em Brasília, com tradição em residências clínicas e cirúrgicas.",
     "Clínica médica, cardiologia, pneumologia, ortopedia e cirurgia geral.",
     "COREME HFA — Portal: gov.br/hfa (Brasília/DF).",
     "Notícias federais já abordaram restrições orçamentárias pontuais e reestruturação administrativa no HFA; ambiente organizado de menor superlotação de porta aberta."),

    ("inst_go_ufg", "Universidade Federal de Goiás (UFG)", "Goiânia", "GO", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE (após transição do CEREM-GO/UFG)",
     "ENARE ~11,83 c/v (2026); historicamente alta disputa no Centro-Oeste",
     "Universidade federal histórica de Goiás, reconhecida pelo Hospital das Clínicas de Goiânia.",
     "Doenças tropicais/infecciosas, pneumologia, cardiologia, nefrologia e cirurgia.",
     "COREME HC-UFG/EBSERH — Portal: ufg.br · hcufg.ebserh.gov.br (Goiânia/GO).",
     "ALERTA PÚBLICO: Impactada pela greve nacional EBSERH de 2024; forte produção científica e procura consistente."),

    ("inst_go_sesgo", "Secretaria de Estado da Saúde de Goiás (SES-GO)", "Goiânia", "GO", "estadual", "psu_go", "aremg_tri", "PSU-GO / CEREM-GO",
     "PSU-GO ~7–14 c/v; séries por hospital: N/D oficial completo",
     "Coordena residências em grandes hospitais estaduais de Goiânia e interior (HUGO, HGG, HDT, HMI, Hugol, Hecad).",
     "Trauma (HUGO/Hugol), endocrinologia e clínica (HGG), infectologia (HDT) e pediatria.",
     "SES-GO / CEREM-GO — Portal: saude.go.gov.br (Goiânia/GO).",
     "Notícias estaduais acompanham rotatividade de OSs gestoras em hospitais estaduais goianos e demandas sindicais por condições em urgências."),

    ("inst_go_hcufg", "Hospital das Clínicas da UFG (HC-UFG / EBSERH)", "Goiânia", "GO", "federal", "enare_enamed", "inep_enamed", "Adesão ENARE (EBSERH)",
     "ENARE ~11,83 c/v (2026)",
     "Novo prédio de 20 andares do HC-UFG/EBSERH em Goiânia ampliou capacidade diagnóstica e de internação terciária.",
     "Terapia intensiva, nefrologia, endocrinologia, cardiologia e clínica médica.",
     "HC-UFG/EBSERH — Portal: hcufg.ebserh.gov.br (Goiânia/GO).",
     "ALERTA PÚBLICO: Paralisação nacional EBSERH (2024) e desafios na ativação integral de leitos contratualizados com o SUS local."),

    ("inst_go_psugo", "Processo Seletivo Unificado de Goiás (PSU-GO — Goiânia e Municípios)", "Goiânia e municípios GO", "GO", "estadual", "psu_go", "aremg_tri", "Processo Unificado Estadual (AREMG / CEREM-GO)",
     "Geral ~8–13 c/v; concorrência varia por unidade e ano",
     "Processo unificado estadual organizado historicamente em parceria com a AREMG, integrando hospitais estaduais, filantrópicos e municipais em Goiás.",
     "Clínica médica, cirurgia geral, GO, pediatria e MFC.",
     "CEREM-GO / AREMG — Portal: ceremgoias.org.br · aremg.org.br (GO).",
     "Adoção recente de ferramentas de consistência pela banca AREMG exige atenção a múltiplos editais/listas de convocação para evitar ociosidade tardia."),

    ("inst_mt_ufmt", "Universidade Federal de Mato Grosso (UFMT — HUJM)", "Cuiabá", "MT", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026)",
     "Hospital Universitário Júlio Müller (HUJM-UFMT/EBSERH) em Cuiabá, referência federal em Mato Grosso.",
     "Infectologia/medicina tropical, clínica médica, pediatria, obstetrícia e cirurgia.",
     "COREME HUJM-UFMT/EBSERH — Portal: ufmt.br · hujm.ebserh.gov.br (Cuiabá/MT).",
     "ALERTA PÚBLICO: Greve EBSERH (2024) e obras prolongadas do novo HUJM registradas pela imprensa mato-grossense."),

    ("inst_mt_sesmt", "Secretaria de Estado de Saúde de Mato Grosso (SES-MT)", "Cuiabá", "MT", "estadual", "enare_enamed", "inep_enamed", "Seleção Estadual / ENARE",
     "Séries anuais consolidadas: N/D oficial aberto",
     "Coordena vagas estaduais em hospitais regionais e no Hospital Estadual Santa Casa em Cuiabá, Rondonópolis, Sinop e Cáceres.",
     "Clínica médica, ortopedia/trauma, pediatria e medicina de família.",
     "SES-MT / ESP-MT — Portal: saude.mt.gov.br (Cuiabá/MT).",
     "Notícias estaduais e CRM-MT registraram carência pontual de insumos e sobrecarga nas emergências da Grande Cuiabá."),

    ("inst_mt_unemat", "Universidade do Estado de Mato Grosso (UNEMAT)", "Cáceres", "MT", "estadual", "enare_enamed", "inep_enamed", "Seleção Regional / ENARE",
     "Concorrência local: N/D oficial aberto",
     "Universidade estadual atuando no Hospital Regional de Cáceres Dr. Antônio Fontes e rede do oeste mato-grossense.",
     "Medicina de Família e Comunidade, clínica médica e cirurgia regional.",
     "UNEMAT — Portal: unemat.br (Cáceres/MT).",
     "Interiorização fronteiriça apresenta maior incidência de vagas remanescentes em primeiras chamadas."),

    ("inst_mt_ufr", "Universidade Federal de Rondonópolis (UFR)", "Rondonópolis", "MT", "federal", "enare_enamed", "inep_enamed", "Adesão ENARE / Rede Sul MT",
     "ENARE ~11,83 c/v (2026)",
     "Universidade federal criada pelo desmembramento do campus Rondonópolis da UFMT, vinculada ao Hospital Regional Irmã Elza Giovanella e Santa Casa.",
     "Clínica médica, MFC e pediatria no sul do estado.",
     "UFR Rondonópolis — Portal: ufr.edu.br (Rondonópolis/MT).",
     "Em expansão de programas e preceptoria local junto aos serviços públicos municipais/estaduais."),

    ("inst_mt_smssinop", "Secretaria Municipal de Saúde de Sinop (SMS-Sinop)", "Sinop", "MT", "municipal", "enare_enamed", "inep_enamed", "Programa Municipal / ENARE",
     "Séries anuais isoladas: N/D oficial",
     "Programas vinculados à rede municipal de saúde e Hospital Regional de Sinop no norte de Mato Grosso.",
     "Medicina de Família e Comunidade e atenção básica/urgência regional.",
     "SMS Sinop — Portal: sinop.mt.gov.br (Sinop/MT).",
     "Polos do Norte de MT sofrem competição com capitais, demandando bolsas complementares municipais para retenção em MFC."),

    ("inst_ms_ufms", "Universidade Federal de Mato Grosso do Sul (UFMS — HUMAP)", "Campo Grande", "MS", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026)",
     "Hospital Universitário Maria Aparecida Pedrossian (HUMAP-UFMS/EBSERH) em Campo Grande, centro de referência do MS.",
     "Cardiologia, nefrologia, infectologia/doenças tropicais, clínica médica e cirurgia.",
     "COREME HUMAP-UFMS/EBSERH — Portal: ufms.br · humap.ebserh.gov.br (Campo Grande/MS).",
     "ALERTA PÚBLICO: Greve nacional EBSERH (2024) e notificações pontuais sobre superlotação no pronto-atendimento médico em picos sazonais."),

    ("inst_ms_ufgd", "Universidade Federal da Grande Dourados (UFGD — HU-UFGD)", "Dourados", "MS", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026)",
     "Hospital Universitário da Grande Dourados (HU-UFGD/EBSERH), referência no Cone Sul do MS e atendimento à saúde indígena.",
     "Saúde indígena, obstetrícia de alto risco, pediatria e clínica médica.",
     "COREME HU-UFGD/EBSERH — Portal: ufgd.edu.br · huufgd.ebserh.gov.br (Dourados/MS).",
     "ALERTA PÚBLICO: Impactado pela greve EBSERH (2024) e alta demanda obstétrica macrorregional."),

    ("inst_ms_hrms", "Hospital Regional de Mato Grosso do Sul (HRMS)", "Campo Grande", "MS", "estadual", "enare_enamed", "inep_enamed", "CEREM-MS / Articulação ENARE",
     "Séries por especialidade isolada: N/D oficial consolidado",
     "Principal hospital público estadual de alta complexidade do Mato Grosso do Sul em Campo Grande.",
     "Nefrologia, terapia intensiva, hematologia, cirurgia e clínica médica.",
     "HRMS / SES-MS — Portal: hrms.ms.gov.br (Campo Grande/MS).",
     "ALERTA PÚBLICO: Notícias locais e CRM-MS apontaram superlotação no PAM do HRMS e debates sobre dimensionamento de escalas."),

    ("inst_ms_cerem", "Comissão Estadual de Residência Médica de MS (CEREM-MS)", "Campo Grande", "MS", "estadual", "enare_enamed", "inep_enamed", "Coordenação Estadual / ENARE",
     "Centraliza processos estaduais e remanejamentos em MS",
     "Comissão estadual articulando editais da rede SES-MS, Santa Casa e hospitais parceiros.",
     "Coordenação de residência médica em todo o Mato Grosso do Sul.",
     "CEREM-MS — Portal: saude.ms.gov.br (Campo Grande/MS).",
     "Registra variação de ocupação entre vagas na capital (alta) e programas de MFC no interior."),

    # --- SUDESTE ---
    ("inst_es_ufes", "Universidade Federal do Espírito Santo (UFES — HUCAM)", "Vitória", "ES", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026); HUCAM referência federal capixaba",
     "Hospital Universitário Cassiano Antônio Moraes (HUCAM-UFES/EBSERH) em Vitória, centro histórico da medicina capixaba.",
     "Pneumologia, nefrologia, cardiologia, endocrinologia, oftalmologia e cirurgia.",
     "COREME HUCAM-UFES/EBSERH — Portal: ufes.br · hucam.ebserh.gov.br (Vitória/ES).",
     "ALERTA PÚBLICO: Aderiu à greve EBSERH de 2024; imprensa capixaba também relata alta demanda por cirurgias eletivas."),

    ("inst_es_hinsg", "Hospital Estadual Infantil Nossa Senhora da Glória (HINSG / SESA-ES)", "Vitória", "ES", "estadual", "enare_enamed", "inep_enamed", "Seleção Estadual ES / ENARE",
     "Séries anuais isoladas: N/D oficial aberto",
     "Principal hospital infantil público de referência em pediatria e especialidades pediátricas do Espírito Santo.",
     "Pediatria clínica, hemato-oncologia pediátrica, infectologia e terapia intensiva infantil.",
     "SESA-ES / COREME HINSG — Portal: saude.es.gov.br (Vitória/ES).",
     "ALERTA PÚBLICO: Reportagens locais destacaram ao longo dos últimos anos necessidade de ampliação e reformas estruturais na unidade antiga em Santa Lúcia."),

    ("inst_es_icepi", "Instituto Capixaba de Ensino, Pesquisa e Inovação em Saúde (ICEPi)", "Vitória", "ES", "estadual", "enare_enamed", "inep_enamed", "Edital Próprio ICEPi / SESA-ES",
     "Concorrência variável em MFC e Psiquiatria; séries completas: N/D oficial",
     "Autarquia de inovação da SESA-ES que transformou a formação em Medicina de Família e Comunidade e Saúde Coletiva no Espírito Santo.",
     "Atenção Primária à Saúde, saúde mental/psiquiatria e qualificação do SUS capixaba.",
     "ICEPi / SESA-ES — Portal: icepi.es.gov.br (Vitória/ES).",
     "Projeto estadual em expansão acelerada de vagas de MFC com incentivos de fixação em municípios do interior capixaba."),

    ("inst_es_sesa", "Secretaria de Estado da Saúde do Espírito Santo (SESA-ES)", "Vitória", "ES", "estadual", "enare_enamed", "inep_enamed", "Editais SESA-ES / ICEPi / ENARE",
     "Séries detalhadas unificadas: N/D oficial aberto",
     "Coordena os programas dos hospitais da rede estadual capixaba (Hospital Dório Silva, Antônio Bezerra de Faria, Jayme Santos Neves).",
     "Trauma, emergência clínica, terapia intensiva e clínica médica.",
     "SESA-ES — Portal: saude.es.gov.br (Vitória/ES).",
     "Sindicatos médicos (SIMES) já apontaram pressões em prontos-socorros da Grande Vitória e modelos de gestão por OSs/fundações."),

    ("inst_mg_ufmg", "Universidade Federal de Minas Gerais (UFMG — HC-UFMG)", "Belo Horizonte", "MG", "federal", "psu_mg", "aremg_tri", "PSU-MG (AREMG) / Adesão parcial ENARE",
     "Entre os serviços mais disputados de MG (~15–40+ c/v conforme área); série isolada 2020–2026: N/D oficial único",
     "Hospital das Clínicas da UFMG (HC-UFMG/EBSERH), referência nacional em pesquisa clínica, transplantes e alta complexidade em Belo Horizonte.",
     "Cardiologia, nefrologia, endocrinologia, neurologia, hematologia e transplantes.",
     "COREME HC-UFMG/EBSERH — Portal: medicina.ufmg.br · hcmg.ebserh.gov.br (Belo Horizonte/MG).",
     "ALERTA PÚBLICO: Participação na greve EBSERH de 2024 impactou agendas eletivas; excelência acadêmica reconhecida e altíssima retenção."),

    ("inst_mg_fhemig", "Fundação Hospitalar do Estado de Minas Gerais (FHEMIG)", "Belo Horizonte", "MG", "estadual", "psu_mg", "aremg_tri", "PSU-MG (AREMG)",
     "PSU-MG AREMG; alta disputa em BH (João XXIII, IPSEMG/Julia Kubitschek)",
     "Maior rede hospitalar pública de Minas Gerais (Hospital João XXIII em trauma, Eduardo de Menezes em infecto, Alberto Cavalcanti, Maternidade Odete Valadares).",
     "Trauma e toxicologia (João XXIII), infectologia (Eduardo de Menezes), pneumologia (Júlia Kubitschek) e obstetrícia.",
     "FHEMIG / AREMG — Portal: fhemig.mg.gov.br · aremg.org.br (Belo Horizonte/MG).",
     "ALERTA PÚBLICO: Notícias e Sinmed-MG relataram déficit de escalas médicas, ameaça de terceirizações de unidades FHEMIG e superlotação no Hospital João XXIII."),

    ("inst_mg_smsbh", "Secretaria Municipal de Saúde de Belo Horizonte (SMS-BH)", "Belo Horizonte", "MG", "municipal", "psu_mg", "aremg_tri", "PSU-MG (AREMG) / Edital SMS-BH",
     "PSU-MG; foco expressivo em MFC e urgência municipal",
     "Rede municipal referência nacional na Estratégia Saúde da Família (Centros de Saúde de BH) e UPAs/hospitais municipais.",
     "Atenção Primária à Saúde, saúde da família urbana e emergências clínicas.",
     "SMS-BH / Prefeitura BH — Portal: prefeitura.pbh.gov.br/saude (Belo Horizonte/MG).",
     "Relatos de imprensa acompanham pressão de demanda nos pronto-atendimentos municipais em picos de arboviroses (dengue)."),

    ("inst_mg_ufjf", "Universidade Federal de Juiz de Fora (UFJF — HU-UFJF)", "Juiz de Fora", "MG", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026)",
     "Hospital Universitário da UFJF (HU-UFJF/EBSERH), referência acadêmica federal da Zona da Mata mineira.",
     "Clínica médica, cardiologia, endocrinologia, pneumologia e cirurgia.",
     "COREME HU-UFJF/EBSERH — Portal: ufjf.br · huufjf.ebserh.gov.br (Juiz de Fora/MG).",
     "ALERTA PÚBLICO: Greve EBSERH (2024) e debates sobre conclusão de obras hospitalares na unidade Dom Bosco/Santa Catarina."),

    ("inst_mg_ufla", "Universidade Federal de Lavras (UFLA)", "Lavras", "MG", "federal", "enare_enamed", "inep_enamed", "ENARE / Parcerias Regionais",
     "ENARE ~11,83 c/v (2026)",
     "Curso de medicina federal no sul de Minas com programas de residência integrados à rede hospitalar de Lavras (Vaz Monteiro / Santa Casa).",
     "Medicina de Família e Comunidade, clínica médica e saúde regional.",
     "UFLA Medicina — Portal: ufla.br (Lavras/MG).",
     "Programas jovens em consolidação junto aos hospitais filantrópicos conveniados do Sul de Minas."),

    ("inst_mg_ufop", "Universidade Federal de Ouro Preto (UFOP)", "Ouro Preto", "MG", "federal", "enare_enamed", "inep_enamed", "Adesão ENARE / PSU-MG",
     "ENARE ~11,83 c/v (2026)",
     "Tradicional universidade mineira com programas voltados à atenção primária, saúde da família e clínica na Região dos Inconfidentes.",
     "Medicina de Família e Comunidade e medicina interna regional.",
     "UFOP Escola de Medicina — Portal: ufop.br (Ouro Preto/MG).",
     "Parceria com Santa Casa de Ouro Preto e rede municipal local sujeita às oscilações financeiras de santas casas do interior."),

    ("inst_mg_uftm", "Universidade Federal do Triângulo Mineiro (UFTM — HC-UFTM)", "Uberaba", "MG", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026)",
     "Hospital de Clínicas da UFTM (HC-UFTM/EBSERH), referência terciária histórica no Triângulo Mineiro (doença de Chagas e transplantes).",
     "Doença de Chagas, cardiologia, nefrologia, hematologia e cirurgia geral.",
     "COREME HC-UFTM/EBSERH — Portal: uftm.edu.br · hcuftm.ebserh.gov.br (Uberaba/MG).",
     "ALERTA PÚBLICO: Participou da greve EBSERH de 2024; forte tradição de preceptoria."),

    ("inst_mg_ufu", "Universidade Federal de Uberlândia (UFU — HC-UFU)", "Uberlândia", "MG", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026)",
     "Hospital de Clínicas de Uberlândia (HC-UFU/EBSERH), grande centro de referência terciária e porta de emergência do Triângulo Mineiro.",
     "Trauma, oncologia, cardiologia, nefrologia, pediatria e terapia intensiva.",
     "COREME HC-UFU/EBSERH — Portal: ufu.br · hcufu.ebserh.gov.br (Uberlândia/MG).",
     "ALERTA PÚBLICO: Greve EBSERH (2024) e relatos periódicos da mídia local sobre superlotação no Pronto-Socorro do HC-UFU."),

    ("inst_mg_unimontes", "Universidade Estadual de Montes Claros (UNIMONTES — HUCF)", "Montes Claros", "MG", "estadual", "psu_mg", "aremg_tri", "PSU-MG (AREMG) / Edital Próprio",
     "PSU-MG / certame estadual; séries completas: N/D oficial",
     "Hospital Universitário Clemente de Faria (HUCF-UNIMONTES), referência pública para todo o Norte de Minas Gerais e Vale do Jequitinhonha.",
     "Clínica médica, pediatria, endocrinologia, infectologia tropical (leishmaniose/Chagas) e obstetrícia.",
     "UNIMONTES / HUCF — Portal: unimontes.br · aremg.org.br (Montes Claros/MG).",
     "Notícias regionais já destacaram limitações orçamentárias estaduais periódicas no HUCF e alta demanda do Norte de Minas."),

    ("inst_mg_ufvjm", "Universidade Federal dos Vales do Jequitinhonha e Mucuri (UFVJM)", "Diamantina e Teófilo Otoni", "MG", "federal", "enare_enamed", "inep_enamed", "Adesão ENARE",
     "ENARE ~11,83 c/v (2026)",
     "Atua nos polos de Diamantina (Santa Casa de Caridade / Nossa Senhora da Saúde) e Teófilo Otoni (Hospital Santa Rosália).",
     "Medicina de Família e Comunidade, clínica médica e saúde rural/interior.",
     "UFVJM — Portal: ufvjm.edu.br · enare.ebserh.gov.br (Diamantina/Teófilo Otoni — MG).",
     "Programas do Jequitinhonha e Mucuri registram vagas remanescentes eventuais em primeira chamada por localização interiorana."),

    ("inst_mg_unifal", "Universidade Federal de Alfenas (UNIFAL-MG)", "Alfenas", "MG", "federal", "enare_enamed", "inep_enamed", "Adesão ENARE / PSU-MG",
     "ENARE ~11,83 c/v (2026)",
     "Atua em parceria com a Casa de Caridade de Alfenas (Hospital Nossa Senhora do Perpétuo Socorro) e Santa Casa no Sul de Minas.",
     "Clínica médica, cirurgia geral, pediatria e MFC.",
     "UNIFAL-MG — Portal: unifal-mg.edu.br (Alfenas/MG).",
     "Santas casas parceiras do interior mineiro enfrentam desafios periódicos de custeio SUS."),

    ("inst_mg_hmgv", "Hospital Municipal de Governador Valadares (HMGV)", "Governador Valadares", "MG", "municipal", "psu_mg", "aremg_tri", "PSU-MG (AREMG) / Edital Municipal",
     "PSU-MG AREMG; série isolada: N/D oficial",
     "Hospital público municipal referência do Vale do Rio Doce em média e alta complexidade.",
     "Trauma, clínica médica, pediatria, obstetrícia e terapia intensiva.",
     "HMGV / Prefeitura GV / AREMG — Portal: valadares.mg.gov.br · aremg.org.br (Governador Valadares/MG).",
     "ALERTA PÚBLICO: Imprensa do Leste de Minas e CRM-MG já noticiaram superlotação e debates sobre escalas/contratos no pronto-socorro municipal."),

    ("inst_mg_psumg", "PSU-MG / AREMG — Rede Unificada de Minas Gerais (Diversos Municípios)", "Diversos municípios (MG)", "MG", "estadual", "psu_mg", "aremg_tri", "Processo Unificado AREMG",
     "Múltiplos editais simultâneos; BH altamente concorrido vs. interior com reopções",
     "Maior consórcio estadual de residência médica de Minas Gerais, agregando dezenas de hospitais públicos, municipais e santas casas.",
     "Todas as especialidades de acesso direto e pré-requisito.",
     "AREMG — Portal oficial: aremg.org.br (MG).",
     "Desistências em cascata são frequentes após chamadas simultâneas do ENARE e UFMG, gerando reaberturas sucessivas de vagas pela AREMG."),

    ("inst_rj_ufrj", "Universidade Federal do Rio de Janeiro (UFRJ — HUCFF / IPPMG / ME)", "Rio de Janeiro", "RJ", "federal", "ufrj", "inep_enamed", "ENARE / Transição HUCFF-EBSERH & Edital UFRJ",
     "Histórico UFRJ ~12–28+ c/v; transição para gestão EBSERH a partir de 2024",
     "Hospital Universitário Clementino Fraga Filho (HUCFF), Instituto de Puericultura Martagão Gesteira (IPPMG) e Maternidade Escola na Ilha do Fundão/Laranjeiras.",
     "Pneumologia, nefrologia, endocrinologia, cardiologia, pediatria (IPPMG) e obstetrícia.",
     "COREME UFRJ — Portal: medicina.ufrj.br · hucff.ufrj.br (Rio de Janeiro/RJ).",
     "ALERTA PÚBLICO: Reportagens cariocas (2020–2024) documentaram décadas de subfinanciamento e alas desativadas do HUCFF antes da assinatura de contrato com a EBSERH em 2024 e greve universitária federal em 2024."),

    ("inst_rj_unirio", "Universidade Federal do Estado do Rio de Janeiro (UNIRIO — HUGG)", "Rio de Janeiro", "RJ", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026)",
     "Hospital Universitário Gaffrée e Guinle (HUGG-UNIRIO/EBSERH) na Tijuca, pioneiro nacional na atenção ao HIV/Aids e clínica médica.",
     "Infectologia, dermatologia, clínica médica, ginecologia e cirurgia.",
     "COREME HUGG-UNIRIO/EBSERH — Portal: unirio.br · hugg.ebserh.gov.br (Rio de Janeiro/RJ).",
     "ALERTA PÚBLICO: Participou da greve EBSERH de 2024; restrições físicas históricas da planta da Tijuca relatadas em vistorias do CREMERJ."),

    ("inst_rj_uff", "Universidade Federal Fluminense (UFF — HUAP)", "Niterói", "RJ", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026)",
     "Hospital Universitário Antônio Pedro (HUAP-UFF/EBSERH), referência terciária da Região Metropolitana II (Niterói, São Gonçalo e Leste Fluminense).",
     "Cardiologia, nefrologia, pneumologia, neurologia, cirurgia e hematologia.",
     "COREME HUAP-UFF/EBSERH — Portal: uff.br · huap.ebserh.gov.br (Niterói/RJ).",
     "ALERTA PÚBLICO: Greve nacional EBSERH (2024) e queixas sindicais periódicas sobre pressão assistencial pela falta de retaguarda nos hospitais municipais vizinhos."),

    ("inst_rj_uerj", "Universidade do Estado do Rio de Janeiro (UERJ — HUPE)", "Rio de Janeiro", "RJ", "estadual", "uerj", "fcc_comvest_iades", "Processo Próprio UERJ / CEPUERJ",
     "CM ~30 c/v; CG >70 c/v (2024–2026); processo próprio altamente seletivo",
     "Hospital Universitário Pedro Ernesto (HUPE) em Vila Isabel, um dos centros universitários estaduais mais tradicionais e concorridos do Brasil.",
     "Cirurgia robótica/geral, nefrologia, cardiologia, pneumologia, reumatologia e endocrinologia.",
     "COREME HUPE-UERJ / CEPUERJ — Portal: cepuerj.uerj.br · hupe.uerj.br (Rio de Janeiro/RJ).",
     "ALERTA PÚBLICO: Apesar da alta qualidade acadêmica, sofreu crises financeiras severas do Estado do RJ entre 2016–2022 e greves eventuais de servidores estaduais."),

    ("inst_rj_fiocruz", "Fundação Oswaldo Cruz (Fiocruz — INI & IFF)", "Rio de Janeiro", "RJ", "federal", "enare_enamed", "inep_enamed", "Editais Próprios Fiocruz / ENARE",
     "Altamente disputado em Infectologia (INI) e Pediatria/Neonatologia (IFF); série isolada: N/D oficial completo",
     "Instituto Nacional de Infectologia Evandro Chagas (INI) em Manguinhos e Instituto Nacional de Saúde da Mulher, da Criança e do Adolescente Fernandes Figueira (IFF) no Flamengo.",
     "Doenças infecciosas (HIV, TB, micoses, arboviroses), medicina tropical, genética médica, neonatologia e ginecologia/obstetrícia de alto risco fetal.",
     "Fiocruz Campus Manguinhos / IFF — Portal: fiocruz.br · ini.fiocruz.br · iff.fiocruz.br (Rio de Janeiro/RJ).",
     "Forte produção científica em PubMed/SciELO; greve dos servidores da Fiocruz em 2024 afetou pontualmente cronogramas administrativos."),

    ("inst_rj_inca", "Instituto Nacional de Câncer (INCA — Ministério da Saúde)", "Rio de Janeiro", "RJ", "federal", "enare_enamed", "inep_enamed", "Processo Próprio INCA / Articulação ENARE",
     "Referência máxima nacional em Oncologia Clínica, Cirurgia Oncológica e Hematologia; série isolada: N/D oficial completo",
     "Órgão auxiliar do Ministério da Saúde responsável pelo controle do câncer no Brasil, com 4 unidades hospitalares assistenciais no Rio.",
     "Oncologia clínica, cirurgia oncológica, radioterapia, hematologia, cuidados paliativos e patologia.",
     "INCA / Ensino — Portal: gov.br/inca (Rio de Janeiro/RJ).",
     "Notícias federais já abordaram vacância de servidores concursados e necessidade de reposição de pessoal nos hospitais do INCA no Rio."),

    ("inst_rj_into", "Instituto Nacional de Traumatologia e Ortopedia (INTO — MS)", "Rio de Janeiro", "RJ", "federal", "enare_enamed", "inep_enamed", "Edital Próprio INTO / R4 / Acesso Direto",
     "Ortopedia e Traumatologia entre as maiores concorrências do país; série completa: N/D oficial",
     "Centro nacional de referência do Ministério da Saúde para cirurgia ortopédica de alta complexidade e reconstrução musculoesquelética.",
     "Ortopedia e traumatologia, cirurgia da coluna, quadril, joelho, mão e oncologia ortopédica.",
     "INTO — Portal oficial: into.saude.gov.br (Rio de Janeiro/RJ).",
     "Vistorias federais e imprensa já citaram subutilização de leitos por falta de recursos humanos concursados em períodos recentes."),

    ("inst_rj_smsrio", "Secretaria Municipal de Saúde do Rio de Janeiro (SMS-Rio)", "Rio de Janeiro", "RJ", "municipal", "sms_rj", "fcc_comvest_iades", "Seleção Municipal Própria (IADES / SMS-Rio)",
     "Centenas de vagas em MFC, Clínica, Cirurgia e Pediatria; séries anuais detalhadas: N/D oficial completo",
     "Maior rede municipal de MFC do país e hospitais gerais municipais de emergência (Souza Aguiar, Miguel Couto, Lourenço Jorge, Salgado Filho).",
     "Atenção Primária (Clínicas da Família), trauma urbano e urgências.",
     "SMS-Rio — Portal: prefeitura.rio/web/sms (Rio de Janeiro/RJ).",
     "ALERTA PÚBLICO: Fiscalizações do CREMERJ e reportagens documentaram deficiência de insumos pontuais, segurança no entorno de unidades e sobrecarga de residentes em emergências municipais."),

    ("inst_rj_sesrj", "Secretaria de Estado de Saúde do Rio de Janeiro (SES-RJ)", "Rio de Janeiro", "RJ", "estadual", "ses_rj", "fundatec", "Seleção Estadual Própria (FUNDATEC / IADES)",
     "Trocas de banca 2020–2026; séries detalhadas: N/D oficial consolidado",
     "Reúne grandes hospitais estaduais de trauma e referência (Getúlio Vargas, Adão Pereira Nunes, Azevedo Lima, IECAC, IEDE).",
     "Endocrinologia no IEDE, cardiologia no IECAC, trauma e emergência clínica.",
     "SES-RJ — Portal: saude.rj.gov.br (Rio de Janeiro/RJ).",
     "ALERTA PÚBLICO: Graves denúncias históricas do CREMERJ sobre infraestrutura, carência de medicamentos, atrasos de bolsas/OSs e sobrecarga nas emergências estaduais."),

    ("inst_rj_smsmacae", "Secretaria Municipal de Saúde de Macaé (SMS-Macaé)", "Macaé", "RJ", "municipal", "ses_rj", "fundatec", "Edital Municipal Macaé / Parceiro",
     "Seleção municipal específica; série histórica: N/D oficial",
     "Programas municipais estruturados no Norte Fluminense (Hospital Público Municipal de Macaé — HPM e rede APS).",
     "Clínica médica, cirurgia geral, pediatria e Medicina de Família e Comunidade.",
     "SMS Macaé — Portal: macae.rj.gov.br (Macaé/RJ).",
     "Fiscalizações regionais apontaram desafios comuns de fixação de preceptoria contínua no interior fluminense."),

    ("inst_sp_uspsp", "USP / FMUSP — Hospital das Clínicas de São Paulo", "São Paulo", "SP", "estadual", "usp_sp", "fuvest", "Processo Próprio FUVEST (Não ENARE)",
     "13,29 (2025) → 13,78 c/v (2026) geral; CM 20,91 c/v (2026); MFC 11,50 c/v (2026)",
     "Complexo HC-FMUSP fundado em 1944 (FMUSP 1912), maior complexo hospitalar público da América Latina.",
     "Liderança nacional em publicações PubMed/SciELO via InCor, ICESP, ICHC, ICr, IOT, IPq e IMREA.",
     "COREME FMUSP / FUVEST — Portal: coreme.fm.usp.br · fuvest.br (São Paulo/SP).",
     "Greves pontuais de servidores/residentes em 2023–2024 e debates sobre jornada em especialidades cirúrgicas; ocupação próxima de 100%."),

    ("inst_sp_usprp", "USP / FMRP — Hospital das Clínicas de Ribeirão Preto", "Ribeirão Preto", "SP", "estadual", "usp_rp", "fcc_comvest_iades", "Processo Próprio HCFMRP (Não ENARE)",
     "CM 14,36→15,00 c/v; CG 25,47→27,53 c/v; Dermato 34,67 c/v (2025–2026)",
     "Faculdade de Medicina de Ribeirão Preto (USP) criada em 1952, com Hospital das Clínicas Campus e Unidade de Emergência de alta complexidade.",
     "Endocrinologia, nefrologia, hematologia/hemoterapia, cardiologia e pesquisa translacional.",
     "COREME HCFMRP-USP — Portal: hcrp.usp.br · fmrp.usp.br (Ribeirão Preto/SP).",
     "Reconhecido pela excelente supervisão de preceptoria; notícias locais acompanham pressão assistencial na Unidade de Emergência do Centro."),

    ("inst_sp_uspbauru", "USP / FMBRU — Hospital de Reabilitação / HC Bauru", "Bauru", "SP", "estadual", "usp_rp", "fcc_comvest_iades", "Edital Próprio USP Bauru / FUVEST-AR",
     "Campus novo (2018); séries completas em consolidação (N/D oficial histórico longo)",
     "Faculdade de Medicina de Bauru da USP (FMBRU) integrada ao Hospital de Clínicas de Bauru e HRAC (Centrinho), referência mundial em anomalias craniofaciais.",
     "Otorrinolaringologia, cirurgia plástica/craniofacial, clínica médica, pediatria e MFC.",
     "FMBRU-USP — Portal: medicina.bauru.usp.br (Bauru/SP).",
     "Notícias estaduais abordaram debates sobre transição gerencial do Hospital das Clínicas de Bauru entre FAMESP e autarquia estadual/USP."),

    ("inst_sp_unicamp", "UNICAMP — Hospital de Clínicas de Campinas (FCM)", "Campinas", "SP", "estadual", "unicamp", "fcc_comvest_iades", "Processo Próprio COMVEST/FCM (Não ENARE)",
     "CM 15,54 c/v; CG 40,25 c/v; Ped 13,19 c/v; Dermato 48,80 c/v (2026)",
     "Faculdade de Ciências Médicas da UNICAMP (1963) e Complexo HC/CAISM/Gastrocentro/Hemocentro em Barão Geraldo.",
     "Cirurgia do trauma, medicina interna, hematologia, oncologia, saúde da mulher (CAISM) e nefrologia.",
     "COREME FCM-UNICAMP / COMVEST — Portal: fcm.unicamp.br · comvest.unicamp.br (Campinas/SP).",
     "Notícias da região de Campinas registram eventualmente filas na Unidade de Emergência Referenciada do HC e mobilizações sindicais estudantis/servidores."),

    ("inst_sp_unesp", "UNESP — Faculdade de Medicina de Botucatu (FMB)", "Botucatu", "SP", "estadual", "unesp", "vunesp", "Processo Próprio VUNESP (Não ENARE)",
     "Geral ~10–15 c/v; tradição VUNESP com 2ª fase curricular",
     "Hospital das Clínicas da FMB-UNESP em Rubião Júnior, grande complexo público autárquico atendendo mais de 60 municípios do centro-oeste paulista.",
     "Pneumologia, nefrologia, dermatologia, doenças tropicais, neurologia e anestesiologia.",
     "COREME FMB-UNESP / VUNESP — Portal: fmb.unesp.br · vunesp.com.br (Botucatu/SP).",
     "Baixa ociosidade em especialidades hospitalares; notícias locais ocasionalmente apontam sobrecarga na porta de urgência referenciada."),

    ("inst_sp_unifesp", "UNIFESP — Escola Paulista de Medicina (Hospital São Paulo)", "São Paulo", "SP", "federal", "unifesp", "vunesp", "Processo Próprio COREME/VUNESP (Não ENARE)",
     "CM 17,40 c/v; CG 44,00 c/v; Dermato 46,25 c/v (2026); AD geral ~23–24 c/v",
     "Escola Paulista de Medicina fundada em 1933, sede do Hospital São Paulo e Hospital do Rim (referência mundial em transplante renal).",
     "Nefrologia/transplante renal (Hospital do Rim), cardiologia, pneumologia, endocrinologia e oftalmologia.",
     "COREME EPM/UNIFESP — Portal: sp.unifesp.br · residenciamedica.unifesp.br (São Paulo/SP).",
     "ALERTA PÚBLICO: Notícias paulistas relataram crises financeiras históricas da SPDM/Hospital São Paulo em anos passados e greve de servidores federais da UNIFESP em 2024."),

    ("inst_sp_ufscar", "Universidade Federal de São Carlos (UFSCar)", "São Carlos", "SP", "federal", "enare_enamed", "inep_enamed", "ENARE / Parceria HU-UFSCar (EBSERH)",
     "ENARE ~11,83 c/v (2026)",
     "Hospital Universitário da UFSCar (HU-UFSCar/EBSERH) em São Carlos com forte currículo integrado em atenção primária e medicina interna.",
     "Medicina de Família e Comunidade, clínica médica e pediatria.",
     "COREME HU-UFSCar/EBSERH — Portal: ufscar.br · hufscar.ebserh.gov.br (São Carlos/SP).",
     "ALERTA PÚBLICO: Envolvida na greve EBSERH de 2024; programas jovens em ampliação junto à Santa Casa e rede municipal de São Carlos."),

    ("inst_sp_famema", "Faculdade de Medicina de Marília (FAMEMA)", "Marília", "SP", "estadual", "famema", "vunesp", "Processo Próprio VUNESP (Não ENARE)",
     "Geral ~8–14 c/v; séries completas por área: N/D oficial aberto",
     "Autarquia estadual paulista pioneira em metodologias ativas (PBL), ligada ao Complexo Assistencial HC-FAMEMA.",
     "Clínica médica, cardiologia, hematologia, cirurgia e saúde coletiva.",
     "COREME FAMEMA / VUNESP — Portal: famema.br · vunesp.com.br (Marília/SP).",
     "Notícias estaduais documentam debates sobre orçamento da autarquia estadual e custeio do Hospital das Clínicas de Marília."),

    ("inst_sp_famerp", "Faculdade de Medicina de São José do Rio Preto (FAMERP — Hospital de Base)", "São José do Rio Preto", "SP", "estadual", "famerp", "vunesp", "Processo Próprio VUNESP (Não ENARE)",
     "Geral ~11–18 c/v; alta atração no noroeste paulista",
     "Complexo Funfarme / Hospital de Base de São José do Rio Preto, um dos maiores hospitais-escola em volume cirúrgico e transplantes do Brasil.",
     "Transplante hepático/renal/cardíaco, neurocirurgia, trauma, hematologia e clínica médica.",
     "COREME FAMERP — Portal: famerp.br · hospitaldebase.com.br (São José do Rio Preto/SP).",
     "Excelente avaliação assistencial e volume prático elevado; alta ocupação de vagas em especialidades hospitalares."),

    ("inst_sp_iamspe", "IAMSPE — Hospital do Servidor Público Estadual", "São Paulo", "SP", "estadual", "iamspe", "vunesp", "Processo Próprio VUNESP (Não ENARE)",
     "Geral ~12–20 c/v; alta procura na capital paulista",
     "Instituto de Assistência Médica ao Servidor Público Estadual na Vila Clementino (SP), atendendo mais de 1 milhão de servidores paulistas.",
     "Geriatria, clínica médica, endocrinologia, cardiologia, oncologia e cirurgia.",
     "COREME IAMSPE / VUNESP — Portal: iamspe.sp.gov.br · vunesp.com.br (São Paulo/SP).",
     "ALERTA PÚBLICO: Reportagens e sindicatos denunciaram frequentemente redução de leitos próprios, déficit de pessoal técnico e terceirizações no HSPE."),

    ("inst_sp_smssp", "Secretaria Municipal de Saúde de São Paulo (SMS-SP)", "São Paulo", "SP", "municipal", "sms_sp", "vunesp", "Processo Próprio SMS-SP (SUS-SP / VUNESP)",
     "Centenas de vagas municipais; concorrência varia por hospital e MFC",
     "Hospitais municipais da Prefeitura de São Paulo (Tatuapé, Ermelino Matarazzo, Campo Limpo, Saboya, Tide Setúbal, Cachoeirinha) e extensa rede APS.",
     "Trauma e emergência municipal (Tatuapé/Campo Limpo), obstetrícia (Cachoeirinha) e MFC.",
     "SMS-SP / COREME Municipal — Portal: prefeitura.sp.gov.br/saude (São Paulo/SP).",
     "ALERTA PÚBLICO: Notícias paulistanas e CREMESP registraram frequentemente superlotação dos prontos-socorros municipais da periferia e tensões em contratos de gestão OS."),

    ("inst_sp_sessp", "Secretaria de Estado da Saúde de São Paulo (SUS-SP / SES-SP)", "São Paulo e interior (SP)", "SP", "estadual", "sus_sp", "vunesp", "Processo Unificado SUS-SP (Não ENARE)",
     "CG ~20,7–26,5 c/v; CM ~9,5–14 c/v (>240–300 vagas); por hospital: N/D oficial",
     "Maior processo seletivo unificado estadual de SP, abrangendo hospitais estaduais próprios (Dante Pazzanese, Emílio Ribas, Heliópolis, Mandaqui, Ipiranga) e conveniados.",
     "Todas as especialidades médicas com escolha presencial/digital por ranking de nota.",
     "SES-SP / Banca vigente — Portal: saude.sp.gov.br (São Paulo/SP).",
     "ALERTA PÚBLICO: Imprensa relatou sobrecarga em hospitais da rede como Mandaqui e Heliópolis; alta taxa de chamadas em cascata após USP/UNIFESP/UNICAMP."),

    ("inst_sp_smscampinas", "SMS-Campinas / Rede Mário Gatti (Hospital Mário Gatti & Ouro Verde)", "Campinas", "SP", "municipal", "mario_gatti", "vunesp", "Edital Próprio Rede Mário Gatti / SUS-SP",
     "Geral ~8–16 c/v; séries isoladas por área: N/D oficial aberto",
     "Autarquia municipal gerenciando o Hospital Municipal Dr. Mário Gatti, Hospital Ouro Verde e Complexo Prefeito Edivaldo Orsi em Campinas.",
     "Trauma, emergência, terapia intensiva, pediatria, clínica médica e MFC.",
     "Rede Mário Gatti — Portal: hmmg.sp.gov.br (Campinas/SP).",
     "ALERTA PÚBLICO: Notícias de Campinas e Sindimed local relataram superlotação frequente nos prontos-socorros do Mário Gatti e Ouro Verde e mobilizações de residentes por preceptoria."),

    ("inst_sp_fmj", "Faculdade de Medicina de Jundiaí (FMJ — Hospital São Vicente)", "Jundiaí", "SP", "municipal", "fmj_jundiai", "vunesp", "Processo Próprio FMJ (VUNESP)",
     "Geral ~10–18 c/v; altamente procurada no eixo Campinas-SP",
     "Autarquia municipal tradicional de Jundiaí vinculada ao Hospital de Caridade São Vicente de Paulo e Hospital Universitário Materno-Infantil.",
     "Cirurgia geral, ortopedia, clínica médica, ginecologia/obstetrícia e pediatria.",
     "COREME FMJ — Portal: fmj.br · vunesp.com.br (Jundiaí/SP).",
     "Alta taxa de ocupação; notícias locais apontam forte demanda assistencial regional sobre o pronto-socorro do Hospital São Vicente."),

    # --- SUL ---
    ("inst_pr_ufpr", "Universidade Federal do Paraná (UFPR — CHC-UFPR)", "Curitiba", "PR", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE (após edital próprio histórico)",
     "ENARE ~11,83 c/v (2026); CHC-UFPR entre os 10 mais buscados do ENARE",
     "Complexo Hospital de Clínicas da UFPR (CHC-UFPR/EBSERH) em Curitiba, fundado em 1961 e referência em transplante de medula óssea.",
     "Hematologia/TMO, nefrologia, endocrinologia, cardiologia, pneumologia e pediatria.",
     "COREME CHC-UFPR/EBSERH — Portal: hc.ufpr.br · enare.ebserh.gov.br (Curitiba/PR).",
     "ALERTA PÚBLICO: Participou da greve EBSERH de 2024; excelência acadêmica consolidada com mínima ociosidade."),

    ("inst_pr_uel", "Universidade Estadual de Londrina (UEL — HU-UEL)", "Londrina", "PR", "estadual", "amp_pr", "amp_iaupe", "Processo Próprio HU-UEL / AMP",
     "Geral ~10–18 c/v; referência no Norte do Paraná",
     "Hospital Universitário da UEL, referência terciária estadual para queimados, trauma, transplantes e alta complexidade no Norte do PR.",
     "Terapia intensiva, queimados, clínica médica, obstetrícia de alto risco e cirurgia.",
     "COREME HU-UEL — Portal: hu.uel.br · uel.br (Londrina/PR).",
     "ALERTA PÚBLICO: Notícias paranaenses registraram superlotação crônica do pronto-socorro do HU-UEL em picos de trauma e déficit ocasional de servidores estaduais."),

    ("inst_pr_uem", "Universidade Estadual de Maringá (UEM — HUM)", "Maringá", "PR", "estadual", "amp_pr", "amp_iaupe", "Edital Próprio HUM-UEM / AMP",
     "Geral ~8–15 c/v; forte procura no Noroeste do PR",
     "Hospital Universitário Regional de Maringá (HUM-UEM), atendendo a 15ª Regional de Saúde do Paraná.",
     "Clínica médica, pediatria, cirurgia geral, GO e ortopedia.",
     "COREME HUM-UEM — Portal: hum.uem.br · uem.br (Maringá/PR).",
     "Imprensa regional aponta alta demanda de pronto-atendimento no HUM e negociações recorrentes por ampliação de quadro estadual."),

    ("inst_pr_uepg", "Universidade Estadual de Ponta Grossa (UEPG — HU-UEPG)", "Ponta Grossa", "PR", "estadual", "amp_pr", "amp_iaupe", "Seleção Estadual PR / AMP",
     "Séries completas por área: N/D oficial consolidado",
     "Hospital Universitário Regional dos Campos Gerais (HU-UEPG), referência estadual macrorregional em alta complexidade.",
     "Cardiologia, neurologia, cirurgia vascular/geral e clínica médica.",
     "HU-UEPG — Portal: hu.uepg.br (Ponta Grossa/PR).",
     "Em expansão de programas de especialidades nos Campos Gerais com alta absorção regional."),

    ("inst_pr_unicentro", "Universidade Estadual do Centro-Oeste (UNICENTRO)", "Guarapuava", "PR", "estadual", "amp_pr", "amp_iaupe", "Seleção Regional / AMP",
     "Séries anuais isoladas: N/D oficial",
     "Atua no Hospital Regional do Centro-Oeste e rede hospitalar pública/filantrópica de Guarapuava (Hospital São Vicente de Paulo).",
     "Clínica médica, cirurgia e Medicina de Família e Comunidade.",
     "UNICENTRO — Portal: unicentro.br (Guarapuava/PR).",
     "Programas recentes no centro-sul paranaense com vagas complementares eventuais."),

    ("inst_pr_unioeste", "Universidade Estadual do Oeste do Paraná (UNIOESTE — HUOP)", "Cascavel", "PR", "estadual", "amp_pr", "amp_iaupe", "Edital Próprio HUOP / AMP",
     "Geral ~8–14 c/v; referência do Oeste do Paraná",
     "Hospital Universitário do Oeste do Paraná (HUOP) em Cascavel, centro de trauma e gestação de alto risco da macrorregião oeste.",
     "Trauma, neurocirurgia, obstetrícia de alto risco, pediatria e clínica médica.",
     "HUOP-UNIOESTE — Portal: unioeste.br/huop (Cascavel/PR).",
     "ALERTA PÚBLICO: Imprensa do Oeste do PR reportou frequentemente superlotação do pronto-socorro do HUOP pela demanda regional da tríplice fronteira."),

    ("inst_pr_feascuritiba", "FEAS / SMS-Curitiba (Fundação Estatal de Atenção à Saúde)", "Curitiba", "PR", "municipal", "feas_curitiba", "amp_iaupe", "Processo Próprio FEAS / AMP",
     "Geral ~7–14 c/v (Hospital do Idoso Zilda Arns, Maternidade Bairro Novo e MFC)",
     "Fundação pública da Prefeitura de Curitiba administrando hospitais municipais (Hospital do Idoso Zilda Arns) e ampla rede de APS.",
     "Geriatria, medicina de família e comunidade, clínica médica e obstetrícia.",
     "FEAS / SMS Curitiba — Portal: feas.curitiba.pr.gov.br (Curitiba/PR).",
     "Avaliação estrutural sólida em Curitiba; eventual rotatividade em vagas de MFC em comparação com especialidades hospitalares."),

    ("inst_pr_smsfoz", "Secretaria Municipal de Saúde de Foz do Iguaçu (Hospital Municipal Padre Germano Lauck)", "Foz do Iguaçu", "PR", "municipal", "amp_pr", "amp_iaupe", "Edital Municipal / AMP",
     "Séries anuais isoladas: N/D oficial",
     "Fundação Municipal de Saúde de Foz do Iguaçu operando o Hospital Municipal Padre Germano Lauck em zona de tríplice fronteira.",
     "Trauma, emergência, clínica médica e saúde de fronteira.",
     "HMPGL / SMS Foz — Portal: hmpgl.com.br · pmfi.pr.gov.br (Foz do Iguaçu/PR).",
     "ALERTA PÚBLICO: Notícias locais já registraram crises financeiras municipais, greves pontuais e pressão intensa por atendimentos transfronteiriços."),

    ("inst_pr_amp", "Associação Médica do Paraná (AMP — Processo Unificado)", "Curitiba e municípios PR", "PR", "estadual", "amp_pr", "amp_iaupe", "Processo Unificado Estadual (AMP)",
     "Geral ~8–18 c/v entre dezenas de hospitais públicos e filantrópicos",
     "Tradicional seleção estadual paranaense unificando hospitais universitários, estaduais, municipais e filantrópicos em todo o Paraná.",
     "Clínica, cirurgia, pediatria, GO, cardiologia, ortopedia e subespecialidades.",
     "AMP — Portal oficial: amp.org.br (Curitiba/PR).",
     "Exige atenção às taxas múltiplas por instituição participante e prazos curtos de chamadas subsequentes."),

    ("inst_rs_ufcspa", "Universidade Federal de Ciências da Saúde de Porto Alegre (UFCSPA — ISCMPA)", "Porto Alegre", "RS", "federal", "santa_casa_poa", "fundatec", "Edital Próprio ISCMPA/UFCSPA & AMRIGS",
     "Geral ~14–22 c/v em parceria histórica com a Santa Casa de Porto Alegre",
     "Universidade federal especializada exclusivamente em ciências da saúde, operando em complexo conjunto com a Santa Casa de Misericórdia de Porto Alegre (ISCMPA).",
     "Transplantes (Dom Vicente Scherer), pneumologia (Pavilhão Pereira Filho), neurologia, oncologia e clínica médica.",
     "UFCSPA / COREME ISCMPA — Portal: ufcspa.edu.br · santacasa.org.br (Porto Alegre/RS).",
     "Greve docente/técnica federal em 2024 e impactos climáticos severos das enchentes do RS em maio de 2024 sobre deslocamentos e cronogramas."),

    ("inst_rs_ufrgs_hcpa", "UFRGS / Hospital de Clínicas de Porto Alegre (HCPA)", "Porto Alegre", "RS", "federal", "hcpa_ufrgs", "fundatec", "Processo Próprio HCPA/FAURGS (Não ENARE)",
     "CM ~16–18 c/v; CG ~30–35 c/v (2024–2026); processo próprio altamente disputado",
     "Empresa pública hospitalar universitária da UFRGS em Porto Alegre, referência máxima em qualidade assistencial (acreditação JCI) e pesquisa no Sul.",
     "Genética médica, nefrologia, cardiologia, endocrinologia, pneumologia, psiquiatria e pesquisa clínica.",
     "COREME HCPA / FAURGS — Portal: hcpa.edu.br · portalfaurgs.com.br (Porto Alegre/RS).",
     "Enchentes históricas no RS (2024) afetaram logística estadual temporariamente; baixa evasão de residentes e excelente preceptoria."),

    ("inst_rs_ufsm", "Universidade Federal de Santa Maria (UFSM — HUSM)", "Santa Maria", "RS", "federal", "enare_enamed", "inep_enamed", "ENARE / AMRIGS conforme edital vigente",
     "ENARE ~11,83 c/v (2026) / histórico AMRIGS",
     "Hospital Universitário de Santa Maria (HUSM-UFSM/EBSERH), referência terciária pública para a Região Central do Rio Grande do Sul.",
     "Oncologia, clínica médica, terapia intensiva, obstetrícia de alto risco e pediatria.",
     "COREME HUSM-UFSM/EBSERH — Portal: ufsm.br · husm.ebserh.gov.br (Santa Maria/RS).",
     "ALERTA PÚBLICO: Participação na greve EBSERH de 2024 e impactos regionais das enchentes de 2024 sobre estradas de acesso."),

    ("inst_rs_ufpel", "Universidade Federal de Pelotas (UFPel — HE-UFPel)", "Pelotas", "RS", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026)",
     "Hospital Escola da UFPel (HE-UFPel/EBSERH), referência em oncologia, clínica e atenção domiciliar na Metade Sul do RS.",
     "Saúde coletiva/epidemiologia (programa internacionalmente reconhecido), clínica médica, oncologia e MFC.",
     "COREME HE-UFPel/EBSERH — Portal: ufpel.edu.br · heufpel.ebserh.gov.br (Pelotas/RS).",
     "ALERTA PÚBLICO: Greve nacional EBSERH (2024) e limitações físicas de prédio alugado aguardando conclusão da nova sede própria."),

    ("inst_rs_furg", "Universidade Federal do Rio Grande (FURG — HU-FURG)", "Rio Grande", "RS", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE",
     "ENARE ~11,83 c/v (2026)",
     "Hospital Universitário Dr. Miguel Riet Corrêa Jr. (HU-FURG/EBSERH) no Litoral Sul gaúcho.",
     "Infectologia/HIV, clínica médica, ginecologia/obstetrícia e cirurgia.",
     "COREME HU-FURG/EBSERH — Portal: furg.br · hufurg.ebserh.gov.br (Rio Grande/RS).",
     "ALERTA PÚBLICO: Impactado pelas cheias da Lagoa dos Patos em 2024 (evacuações/suspensões temporárias) e greve EBSERH (2024)."),

    ("inst_rs_unipampa", "Universidade Federal do Pampa (UNIPAMPA — Uruguaiana/Bagé)", "Bagé", "RS", "federal", "enare_enamed", "inep_enamed", "ENARE / AMRIGS Regional",
     "ENARE ~11,83 c/v (2026); interiorização na Campanha gaúcha",
     "Universidade federal multicampi da metade sul/fronteira oeste do RS (Uruguaiana e Bagé) com programas focados em APS e saúde rural.",
     "Medicina de Família e Comunidade e atenção integral na fronteira sul.",
     "UNIPAMPA — Portal: unipampa.edu.br (Bagé/Uruguaiana — RS).",
     "Programas de fronteira registram maior índice de ociosidade inicial e dependem de chamadas complementares."),

    ("inst_rs_uffs", "Universidade Federal da Fronteira Sul (UFFS — Passo Fundo)", "Passo Fundo", "RS", "federal", "passo_fundo_upf_hsvp_rs", "fundatec", "AMRIGS / ENARE (convênio HSVP e HCPF)",
     "Parceria com HSVP/HCPF em Passo Fundo (~8–15 c/v AMRIGS)",
     "Campus federal de Passo Fundo atuando em consórcio com o Hospital São Vicente de Paulo (HSVP) e Hospital de Clínicas de Passo Fundo.",
     "Neurocirurgia, cardiologia, oncologia, clínica médica e MFC no Planalto Médio.",
     "UFFS / COREME Passo Fundo — Portal: uffs.edu.br · amrigs.org.br (Passo Fundo/RS).",
     "Forte estrutura filantrópica parceira (HSVP); concorrência expressiva no interior gaúcho."),

    ("inst_rs_ghc", "Grupo Hospitalar Conceição (GHC — Ministério da Saúde)", "Porto Alegre", "RS", "federal", "amrigs", "fundatec", "Edital Próprio GHC / AMRIGS (100% SUS)",
     "Geral ~10–18 c/v; referência nacional em MFC/Saúde Comunitária e atenção hospitalar SUS",
     "Maior rede hospitalar 100% SUS do Sul do país (Hospitais Conceição, Cristo Redentor, Fêmina e Criança Conceição), vinculada ao Ministério da Saúde.",
     "Atenção Primária (Serviço de Saúde Comunitária referência histórica), trauma (Cristo Redentor), mulher/neonatologia (Fêmina) e clínica.",
     "COREME GHC — Portal: ghc.com.br · ensinoepesquisa.ghc.com.br (Porto Alegre/RS).",
     "ALERTA PÚBLICO: Notícias locais e sindicatos médicos já registraram superlotação crônica da emergência do Hospital Conceição e mobilizações trabalhistas do grupo."),

    ("inst_rs_esprs", "Escola de Saúde Pública do Rio Grande do Sul (ESP-RS / SES-RS)", "Porto Alegre", "RS", "estadual", "amrigs", "fundatec", "AMRIGS / Edital SES-RS",
     "Séries completas isoladas: N/D oficial consolidado",
     "Coordena residências médicas estaduais em Porto Alegre (Hospital Sanatório Partenon, Psiquiátrico São Pedro) e rede estadual.",
     "Saúde mental/psiquiatria, dermatologia sanitária, tuberculose e saúde pública.",
     "ESP-RS / SES-RS — Portal: esp.rs.gov.br (Porto Alegre/RS).",
     "ALERTA PÚBLICO: Imprensa gaúcha relatou restrições estruturais antigas em hospitais estaduais próprios (ex.: São Pedro e Partenon) e danos climáticos regionais em 2024."),

    ("inst_rs_hmipv", "Hospital Materno Infantil Presidente Vargas (HMIPV — SMS Porto Alegre)", "Porto Alegre", "RS", "municipal", "amrigs", "fundatec", "AMRIGS (Rede Municipal POA)",
     "AMRIGS ~8–15 c/v em Pediatria, GO e Neonatologia",
     "Hospital público municipal referência de Porto Alegre em saúde da mulher, gestação de alto risco, violência sexual e pediatria.",
     "Ginecologia e obstetrícia, neonatologia, pediatria e psiquiatria da infância.",
     "HMIPV / SMS-POA — Portal: prefeitura.poa.br (Porto Alegre/RS).",
     "Notícias municipais documentaram debates sobre falta pontual de pediatras em plantões e pressão da rede após enchentes de 2024."),

    ("inst_sc_ufsc", "Universidade Federal de Santa Catarina (UFSC — HU-UFSC)", "Florianópolis", "SC", "federal", "enare_enamed", "inep_enamed", "Adesão Plena ENARE (após ACM/SES-SC)",
     "ENARE ~11,83 c/v (2026); HU-UFSC altamente procurado no Sul",
     "Hospital Universitário Prof. Polydoro Ernani de São Thiago (HU-UFSC/EBSERH) na Trindade, referência terciária em Santa Catarina.",
     "Pneumologia, endocrinologia, nefrologia, gastroenterologia, cirurgia e pediatria.",
     "COREME HU-UFSC/EBSERH — Portal: hu.ufsc.br · enare.ebserh.gov.br (Florianópolis/SC).",
     "ALERTA PÚBLICO: Participação na greve EBSERH de 2024 e relatos periódicos da mídia local sobre restrição temporária de leitos de emergência."),

    ("inst_sc_sessc", "Secretaria de Estado da Saúde de Santa Catarina (SES-SC / ACM)", "Florianópolis", "SC", "estadual", "amrigs", "fundatec", "Prova Unificada ACM / SES-SC",
     "Geral ~8–16 c/v; hospitais estaduais na Grande Florianópolis (HGCR, HR São José, HIJG, Carmela Dutra)",
     "Coordena os principais hospitais estaduais catarinenses (Celso Ramos, Regional de São José, Infantil Joana de Gusmão, Nereu Ramos, Maternidade Carmela Dutra).",
     "Trauma, cardiologia (ICSC), pneumologia (Nereu Ramos), pediatria (HIJG) e cirurgia.",
     "SES-SC / ACM — Portal: saude.sc.gov.br · acm.org.br (Florianópolis/SC).",
     "ALERTA PÚBLICO: Notícias catarinenses e SIMESC registraram superlotação em emergências estaduais (Regional de São José e Celso Ramos) e déficit de leitos cirúrgicos."),

    ("inst_sc_smsflorianopolis", "Secretaria Municipal de Saúde de Florianópolis (SMS-Florianópolis)", "Florianópolis", "SC", "municipal", "sms_florianopolis", "fundatec", "ACM / Edital Municipal (Referência APS)",
     "MFC com alta disputa relativa em comparação à média nacional",
     "Um dos programas de Medicina de Família e Comunidade mais estruturados e premiados do Brasil, alinhado à cobertura ampla de Atenção Primária na capital.",
     "Atenção Primária à Saúde, MFC, protocolos de enfermagem/equipe e epidemiologia clínica.",
     "SMS Florianópolis / ESP — Portal: pmf.sc.gov.br/saude (Florianópolis/SC).",
     "Referência positiva em MFC com baixa ociosidade na capital e forte integração ensino-serviço."),

    ("inst_sc_smsjoinville", "Hospital Municipal São José / SMS-Joinville (HMSJ)", "Joinville", "SC", "municipal", "hmsj_joinville", "fundatec", "ACM / Edital Próprio HMSJ",
     "Geral ~7–14 c/v; referência do Norte Catarinense",
     "Hospital público municipal centenário (1906) em Joinville, principal polo de alta complexidade em neurologia/AVC, trauma e oncologia do norte de SC.",
     "Neurologia (linha de cuidado em AVC premiada internacionalmente), trauma, ortopedia, clínica médica e MFC.",
     "HMSJ / SMS Joinville — Portal: joinville.sc.gov.br (Joinville/SC).",
     "Forte reconhecimento internacional em linha de AVC; notícias locais acompanham pressão assistencial do pronto-socorro porta aberta."),

    ("inst_sc_blumenau", "Prefeitura Municipal de Blumenau (Residência em MFC)", "Blumenau", "SC", "municipal", "comunitarias_sc", "fundatec", "Edital Municipal / ACM",
     "Séries anuais detalhadas: N/D oficial consolidado",
     "Programa municipal de Medicina de Família e Comunidade integrado à Secretaria de Promoção da Saúde de Blumenau e parceiros acadêmicos.",
     "Atenção Primária à Saúde e medicina comunitária no Vale do Itajaí.",
     "SMS Blumenau — Portal: blumenau.sc.gov.br (Blumenau/SC).",
     "Acompanha tendência nacional de chamadas complementares em MFC conforme adesão de médicos formados."),

    ("inst_sc_chapeco", "Rede Pública Regional de Saúde de Chapecó (HRO / SMS-Chapecó)", "Chapecó", "SC", "municipal", "comunitarias_sc", "fundatec", "ACM / Edital Regional Oeste SC",
     "Séries anuais isoladas: N/D oficial",
     "Hospitais regionais do Oeste catarinense (Hospital Regional do Oeste — HRO e rede municipal de Chapecó) vinculados à formação de residentes.",
     "Trauma, clínica médica, pediatria, cirurgia geral e MFC.",
     "HRO / SMS Chapecó — Portal: chapeco.sc.gov.br · hro.org.br (Chapecó/SC).",
     "Notícias do Oeste de SC já citaram alta demanda macrorregional e necessidade de ampliação de leitos de terapia intensiva."),
]

# --- LISTA B: IES PRIVADAS & FILANTRÓPICAS (TODAS AS UFs LISTADAS + PRINCIPAIS HOSPITAIS PRIVADOS/FILANTRÓPICOS) ---
PRIVATE_INSTITUTIONS = [
    ("inst_priv_ac_riobranco", "Rio Branco — Processos Privados / Levantamento Nacional (AC)", "Rio Branco", "AC", "privado", "enare_enamed", "inep_enamed", "Levantamento Nacional (confirmar PRM vigente)",
     "N/D oficial (processos de graduação privados no levantamento; PRM próprio sob confirmação CNRM)",
     "Instituições privadas identificadas em Rio Branco no levantamento nacional (ex.: Uninorte/Afya Acre), com atuação em graduação e campos de internato.",
     "Pesquisa regional amazônica e campos conveniados à SESACRE.",
     "Portais acadêmicos locais / e-MEC / CNRM (Rio Branco/AC).",
     "OBSERVAÇÃO OBRIGATÓRIA: Confirmar junto ao e-MEC/CNRM se há programa autônomo de Residência Médica ativo na unidade privada ou convênio via ENARE."),

    ("inst_priv_am_itacoatiara", "Estácio / IDOMED — Polo Itacoatiara (AM)", "Itacoatiara", "AM", "privado", "idomed_estacio_rede", "fcc_comvest_iades", "IES Privada IDOMED (Rede Nacional)",
     "N/D oficial para PRM próprio isolado (graduação vestibular/ENEM; verificar PRM hospitalar vinculado)",
     "Polo do grupo IDOMED/Estácio implantado no interior do Amazonas (Médio Amazonas) dentro da expansão de cursos médicos.",
     "Atenção primária amazônica e clínica médica regional.",
     "Portal IDOMED — idomed.com.br (Itacoatiara/AM).",
     "OBSERVAÇÃO: Instituição majoritariamente voltada à graduação médica recente; residência médica vinculada depende de hospitais regionais credenciados na CNRM."),

    ("inst_priv_am_manacapuru", "Estácio / IDOMED — Polo Manacapuru (AM)", "Manacapuru", "AM", "privado", "idomed_estacio_rede", "fcc_comvest_iades", "IES Privada IDOMED",
     "N/D oficial para PRM próprio (confirmar convênio municipal/CNRM)",
     "Unidade médica do grupo IDOMED na Região Metropolitana de Manaus (Manacapuru).",
     "Saúde coletiva ribeirinha e medicina interna.",
     "Portal IDOMED — idomed.com.br (Manacapuru/AM).",
     "Sem publicação aberta de candidato/vaga de residência médica própria (2020–2026); processo identificado no levantamento nacional de IES médicas."),

    ("inst_priv_pa_castanhal", "Estácio / IDOMED — Polo Castanhal (PA)", "Castanhal", "PA", "privado", "idomed_estacio_rede", "fcc_comvest_iades", "IES Privada IDOMED",
     "N/D oficial para PRM próprio isolado (verificar editais parceiros no PA)",
     "Campus de medicina privada no nordeste paraense pertencente ao ecossistema IDOMED.",
     "Clínica médica e saúde da família regional.",
     "Portal IDOMED — idomed.com.br (Castanhal/PA).",
     "Foco primário em graduação médica; eventual oferta de vagas de residência vincula-se a consórcios públicos ou ENARE."),

    ("inst_priv_pa_abaetetuba", "Afya — Polo Abaetetuba (PA)", "Abaetetuba", "PA", "privado", "afya_rede_nacional", "fcc_comvest_iades", "IES Privada Rede Afya",
     "N/D oficial para PRM próprio isolado",
     "Unidade médica da rede Afya no Baixo Tocantins (Pará) com foco em interiorização da formação médica.",
     "Atenção primária e medicina regional do Pará.",
     "Portal Afya — afya.com.br (Abaetetuba/PA).",
     "Sem histórico publicado de edital de residência médica próprio 2020–2026; conferir convênios CNRM locais."),

    ("inst_priv_pa_braganca", "Afya — Polo Bragança (PA)", "Bragança", "PA", "privado", "afya_rede_nacional", "fcc_comvest_iades", "IES Privada Rede Afya",
     "N/D oficial para PRM próprio isolado",
     "Faculdade privada do grupo Afya instalada na microrregião bragantina do Pará.",
     "Saúde rural, atenção básica e clínica médica regional.",
     "Portal Afya — afya.com.br (Bragança/PA).",
     "Avaliação regular de campos hospitalares no nordeste paraense recomenda atenção à disponibilidade de leitos-escola terciários."),

    ("inst_priv_ro_unijipa", "Estácio UNIJIPA (Ji-Paraná / RO)", "Ji-Paraná", "RO", "privado", "idomed_estacio_rede", "fcc_comvest_iades", "IES Privada IDOMED / UNIJIPA",
     "N/D oficial para PRM próprio isolado",
     "Centro Universitário Estácio UNIJIPA, polo médico privado da região central de Rondônia.",
     "Clínica médica e saúde coletiva na Amazônia Ocidental.",
     "Portal Estácio / UNIJIPA — idomed.com.br (Ji-Paraná/RO).",
     "Processo privado de ensino superior identificado no levantamento; programas de residência no estado operam principalmente via SESAU-RO/ENARE."),

    ("inst_priv_ro_famejipa", "FAMEJIPA — Faculdade de Medicina de Ji-Paraná (RO)", "Ji-Paraná", "RO", "privado", "idomed_estacio_rede", "fcc_comvest_iades", "IES Privada RO",
     "N/D oficial para PRM próprio isolado",
     "Instituição privada dedicada ao curso de Medicina em Ji-Paraná (eixo BR-364, Rondônia).",
     "Clínica médica e atenções regionalizadas.",
     "Portal institucional FAMEJIPA (Ji-Paraná/RO).",
     "Confirmar credenciamento CNRM caso haja abertura de vagas próprias de residência municipal/hospitalar."),

    ("inst_priv_ro_cacoal", "UNINASSAU — Cacoal (FACIMED / Ser Educacional — RO)", "Cacoal", "RO", "privado", "uninassau_asces_ne", "fcc_comvest_iades", "IES Privada Grupo Ser Educacional",
     "N/D oficial para PRM próprio isolado (histórico de convênios regionais em Cacoal)",
     "Polo médico tradicional do interior de Rondônia incorporado ao grupo UNINASSAU/Ser Educacional.",
     "Clínica médica, cirurgia geral e pediatria no Hospital Regional de Cacoal (parceria pública).",
     "Portal UNINASSAU Cacoal — uninassau.edu.br (Cacoal/RO).",
     "Campos hospitalares em Cacoal dependem do Hospital Regional Heuro estadual."),

    ("inst_priv_to_afya_palmas", "Afya Faculdade de Ciências Médicas (Palmas / TO — ITPAC)", "Palmas", "TO", "privado", "afya_rede_nacional", "fcc_comvest_iades", "IES Privada Afya",
     "N/D oficial PRM próprio separado (vagas regionais integram rede estadual/municipal ou ENARE)",
     "Antiga ITPAC Palmas integrada ao ecossistema Afya na capital do Tocantins.",
     "Clínica médica, MFC e pediatria em rede conveniada.",
     "Portal Afya Palmas — afya.com.br (Palmas/TO).",
     "Referência privada na capital tocantinense; residência médica formal segue protocolos CNRM nos hospitais parceiros."),

    ("inst_priv_to_afya_araguaina", "Afya Centro Universitário (Araguaína / TO — ITPAC)", "Araguaína", "TO", "privado", "afya_rede_nacional", "fcc_comvest_iades", "IES Privada Afya",
     "N/D oficial PRM próprio isolado (residências ligadas ao Hospital Regional e HDT/UFNT)",
     "Uma das escolas médicas privadas mais antigas do Tocantins (ITPAC Araguaína), hoje sob gestão Afya.",
     "Medicina interna, cirurgia e saúde do norte tocantinense.",
     "Portal Afya Araguaína — afya.com.br (Araguaína/TO).",
     "Atuação clínica apoiada nos hospitais públicos regionais de Araguaína."),

    ("inst_priv_to_unirg", "Universidade de Gurupi — UnirG (Gurupi / TO)", "Gurupi", "TO", "municipal", "unirg_gurupi_to", "fcc_comvest_iades", "Autarquia Municipal / Edital Próprio UnirG",
     "Edital UnirG (MFC/Clínica/Cirurgia/Ped); séries completas anuais: N/D oficial consolidado",
     "Instituição municipal pública com financiamento via mensalidades/autarquia e tradição médica no sul do Tocantins, atuando no Hospital Regional de Gurupi.",
     "Clínica médica, medicina de família e saúde regional do sul tocantinense.",
     "UnirG / COREME Gurupi — Portal: unirg.edu.br (Gurupi/TO).",
     "Notícias estaduais já apontaram pressões sobre o Hospital Regional de Gurupi (estadual) e mobilizações trabalhistas locais."),

    ("inst_priv_al_maceio", "Santa Casa de Misericórdia de Maceió & Levantamento AL", "Maceió", "AL", "privado", "santa_casa_maceio_al", "fcc_comvest_iades", "Edital Próprio Filantrópico SCMM",
     "Geral ~8–16 c/v na Santa Casa de Maceió; outras unidades privadas de AL: confirmar edital CNRM",
     "Principal hospital filantrópico de Alagoas em termos de residência médica própria (Clínica, Cirurgia, Cardiologia, Oncologia, Pediatria e Ortopedia).",
     "Oncologia, cardiologia, cirurgia geral, terapia intensiva e medicina interna.",
     "COREME Santa Casa de Maceió — Portal: santacasademaceio.com.br (Maceió/AL).",
     "Boa estrutura hospitalar privada/filantrópica em Alagoas; demais IES privadas do estado operam majoritariamente graduação."),

    ("inst_priv_ba_bahiana", "Escola Bahiana de Medicina e Saúde Pública (Bahiana — Salvador)", "Salvador", "BA", "privado", "bahiana_salvador_ba", "strix_ba", "SUS-BA / Edital Próprio Bahiana",
     "Associada ao SUS-BA / hospitais filantrópicos (HSR/Aristides Maltez/Irmã Dulce); alta procura",
     "Tradicional fundação sem fins lucrativos baiana (1952) com forte tradição científica e clínica em Salvador.",
     "Infectologia/HTLV, cardiologia, saúde mental, nefrologia e reabilitação.",
     "Portal Bahiana — bahiana.edu.br (Salvador/BA).",
     "Reconhecida qualidade acadêmica no Nordeste com parcerias hospitalares de excelência."),

    ("inst_priv_ba_zarns", "Faculdade Zarns Salvador (antiga FTC — BA)", "Salvador", "BA", "privado", "imepac_zarns_rede", "strix_ba", "IES Privada Rede Zarns / Parceiros",
     "N/D oficial para PRM próprio separado (confirmar convênios hospitalares)",
     "Curso de medicina privado em Salvador pertencente ao grupo Zarns (ex-FTC), com campos em hospitais conveniados da capital baiana.",
     "Atenção primária e clínica médica.",
     "Portal Zarns Salvador — zarns.com.br (Salvador/BA).",
     "Atenção regulatória para diferenciar vestibular privado de ingresso em residência médica CNRM."),

    ("inst_priv_ba_unesulbahia", "UNESULBAHIA — Faculdades Integradas do Extremo Sul da Bahia", "Eunápolis", "BA", "privado", "uninassau_asces_ne", "strix_ba", "IES Privada Extremo Sul BA",
     "N/D oficial para PRM próprio separado",
     "Instituição privada com graduação em Medicina em Eunápolis, atendendo a Costa do Descobrimento.",
     "Clínica médica e MFC regional.",
     "Portal UNESULBAHIA — unesulbahia.edu.br (Eunápolis/BA).",
     "Sem histórico aberto de PRM próprio independente no levantamento 2020–2026."),

    ("inst_priv_ba_idomed_juazeiro", "Estácio / IDOMED — Polo Juazeiro (BA)", "Juazeiro", "BA", "privado", "idomed_estacio_rede", "strix_ba", "IES Privada IDOMED",
     "N/D oficial para PRM próprio separado",
     "Polo médico do Vale do São Francisco baiano com ingresso privado e convênios no SUS regional.",
     "Saúde coletiva do semiárido e clínica médica.",
     "Portal IDOMED Juazeiro — idomed.com.br (Juazeiro/BA).",
     "Residências médicas do polo concentram-se na rede pública SUS-BA e HU-UNIVASF (Petrolina)."),

    ("inst_priv_ba_idomed_alagoinhas", "Estácio / IDOMED — Polo Alagoinhas (BA)", "Alagoinhas", "BA", "privado", "idomed_estacio_rede", "strix_ba", "IES Privada IDOMED",
     "N/D oficial para PRM próprio separado",
     "Campus privado de Medicina instalado em Alagoinhas (litoral norte/agreste baiano).",
     "Atenção primária e medicina interna regional.",
     "Portal IDOMED Alagoinhas — idomed.com.br (Alagoinhas/BA).",
     "Sem edital de residência próprio divulgado em séries históricas; vinculação potencial ao SUS-BA."),

    ("inst_priv_ba_afya_itabuna", "Afya Faculdade de Ciências Médicas — Itabuna (BA)", "Itabuna", "BA", "privado", "afya_rede_nacional", "strix_ba", "IES Privada Rede Afya",
     "N/D oficial para PRM próprio separado",
     "Unidade médica privada no Sul da Bahia atuando em sinergia com a Santa Casa de Itabuna e Hospital Regional Costa do Cacau.",
     "Clínica médica e cardiologia/cirurgia no eixo Ilhéus-Itabuna.",
     "Portal Afya Itabuna — afya.com.br (Itabuna/BA).",
     "Campos hospitalares vinculados à Santa Casa local (que possui tradição em SUS-BA)."),

    ("inst_priv_ba_uninassau_barreiras", "UNINASSAU — Barreiras (BA)", "Barreiras", "BA", "privado", "uninassau_asces_ne", "strix_ba", "IES Privada Ser Educacional",
     "N/D oficial para PRM próprio separado",
     "Polo médico privado do Oeste baiano em Barreiras, região atendida pelo Hospital do Oeste (SUS-BA).",
     "Saúde regional do Oeste da Bahia e atenção primária.",
     "Portal UNINASSAU Barreiras — uninassau.edu.br (Barreiras/BA).",
     "Residências da cidade vinculam-se prioritariamente ao Hospital do Oeste via SUS-BA."),

    ("inst_priv_ba_unifaahf", "UNIFAAHF — Luís Eduardo Magalhães (BA)", "Luís Eduardo Magalhães", "BA", "privado", "uninassau_asces_ne", "strix_ba", "IES Privada Oeste BA",
     "N/D oficial para PRM próprio separado",
     "Instituição privada no polo agroindustrial do Oeste baiano identificada no levantamento nacional.",
     "Atenção primária e clínica médica.",
     "Portal UNIFAAHF — unifaahf.edu.br (Luís Eduardo Magalhães/BA).",
     "Sem edital próprio de residência CNRM publicado; acompanhar credenciamentos locais."),

    ("inst_priv_ce_unifametro", "UNIFAMETRO — Fortaleza (CE)", "Fortaleza", "CE", "privado", "uninassau_asces_ne", "inep_enamed", "IES Privada CE",
     "N/D oficial para PRM próprio separado (confirmar convênios hospitalares em Fortaleza)",
     "Centro universitário privado sediado em Fortaleza com graduação em Medicina e parcerias hospitalares na capital cearense.",
     "Clínica médica, saúde coletiva e atenção primária.",
     "Portal UNIFAMETRO — unifametro.edu.br (Fortaleza/CE).",
     "Residências médicas em Fortaleza concentram-se no ENARE (ex-SURCE) e hospitais filantrópicos credenciados."),

    ("inst_priv_ce_idomed_caninde", "Estácio / IDOMED — Polo Canindé (CE)", "Canindé", "CE", "privado", "idomed_estacio_rede", "inep_enamed", "IES Privada IDOMED",
     "N/D oficial para PRM próprio separado",
     "Unidade médica privada no sertão central cearense pertencente ao programa Mais Médicos / IDOMED.",
     "Atenção primária à saúde no sertão.",
     "Portal IDOMED Canindé — idomed.com.br (Canindé/CE).",
     "Sem edital próprio de residência médica divulgado até 2026."),

    ("inst_priv_ce_idomed_juazeironorte", "Estácio / IDOMED — FMJ Juazeiro do Norte (CE)", "Juazeiro do Norte", "CE", "privado", "idomed_estacio_rede", "inep_enamed", "IES Privada IDOMED (Cariri)",
     "Parceria com hospitais do Cariri / ENARE; séries isoladas PRM: N/D oficial",
     "Antiga Faculdade de Medicina Estácio de Juazeiro do Norte (FMJ), pioneira privada do interior do Nordeste (2000), hoje IDOMED.",
     "Clínica médica, medicina de família e saúde do Cariri.",
     "Portal IDOMED Juazeiro do Norte — idomed.com.br (Juazeiro do Norte/CE).",
     "Tradição acadêmica no Cariri cearense; vagas de residência na região passam majoritariamente pelo ENARE/Hospital Regional do Cariri."),

    ("inst_priv_ce_idomed_quixada", "Estácio / IDOMED — Polo Quixadá (CE)", "Quixadá", "CE", "privado", "idomed_estacio_rede", "inep_enamed", "IES Privada IDOMED",
     "N/D oficial para PRM próprio separado",
     "Polo privado no Sertão Central do Ceará em articulação com o Hospital Regional do Sertão Central.",
     "Saúde rural e medicina interna.",
     "Portal IDOMED Quixadá — idomed.com.br (Quixadá/CE).",
     "Sem seleção de residência própria desvinculada da rede pública."),

    ("inst_priv_ce_idomed_iguatu", "Estácio / IDOMED — Polo Iguatu (CE)", "Iguatu", "CE", "privado", "idomed_estacio_rede", "inep_enamed", "IES Privada IDOMED",
     "N/D oficial para PRM próprio separado",
     "Campus privado de Medicina instalado no Centro-Sul cearense (Iguatu).",
     "Atenção primária e saúde regional.",
     "Portal IDOMED Iguatu — idomed.com.br (Iguatu/CE).",
     "Foco de graduação médica; confirmar habilitações CNRM na rede municipal."),

    ("inst_priv_ma_idomed_slz1", "Faculdade de Ciências e Saúde São Luís — IDOMED (MA)", "São Luís", "MA", "privado", "idomed_estacio_rede", "inep_enamed", "IES Privada IDOMED",
     "N/D oficial para PRM próprio separado",
     "Instituição privada do grupo IDOMED na capital maranhense com campos ambulatoriais e hospitalares conveniados.",
     "Clínica médica e saúde coletiva.",
     "Portal IDOMED São Luís — idomed.com.br (São Luís/MA).",
     "Confirmar no CNRM se a oferta de residência na capital ocorre via hospitais conveniados no ENARE."),

    ("inst_priv_ma_idomed_slz2", "Faculdade de Tecnologia e Administração São Luís — IDOMED (MA)", "São Luís", "MA", "privado", "idomed_estacio_rede", "inep_enamed", "IES Privada IDOMED",
     "N/D oficial para PRM próprio separado",
     "Segunda unidade do ecossistema IDOMED vinculada à expansão médica em São Luís (MA).",
     "Atenção básica e educação médica.",
     "Portal IDOMED — idomed.com.br (São Luís/MA).",
     "Processo privado de graduação sem edital independente de residência médica registrado 2020–2026."),

    ("inst_priv_ma_fameac", "FAMEAC / IDOMED — Açailândia (MA)", "Açailândia", "MA", "privado", "idomed_estacio_rede", "inep_enamed", "IES Privada IDOMED",
     "N/D oficial para PRM próprio separado",
     "Faculdade de Medicina de Açailândia (FAMEAC/IDOMED) no oeste maranhense.",
     "Medicina de família e clínica médica regional.",
     "Portal IDOMED Açailândia — idomed.com.br (Açailândia/MA).",
     "Unidade jovem no interior do Maranhão sem edital próprio de residência médica."),

    ("inst_priv_ma_unifacema", "UniFacema — Caxias (MA)", "Caxias", "MA", "privado", "uninassau_asces_ne", "inep_enamed", "IES Privada Leste MA",
     "N/D oficial para PRM próprio separado",
     "Centro Universitário de Ciências e Tecnologia do Maranhão em Caxias, polo educacional do leste maranhense.",
     "Saúde coletiva e clínica médica.",
     "Portal UniFacema — unifacema.edu.br (Caxias/MA).",
     "Foco em graduação; residências médicas da cidade vinculam-se à rede pública regional/ENARE."),

    ("inst_priv_pb_famene", "FAMENE — Faculdade de Medicina Nova Esperança (João Pessoa / PB)", "João Pessoa", "PB", "privado", "famene_pb", "inep_enamed", "Processo Próprio / Integração COREME JP",
     "Edital próprio / convênios hospitalares em João Pessoa; séries completas anuais: N/D oficial consolidado",
     "Tradicional escola médica privada da Paraíba (2001) com hospital-escola/ambulatórios próprios e atuação em MFC, Clínica Médica e especialidades em João Pessoa.",
     "Clínica médica, ginecologia/obstetrícia, cardiologia e atenção primária.",
     "FAMENE — Portal: famene.com.br (João Pessoa/PB).",
     "Presença consolidada na Paraíba; acompanhar anualmente edital próprio ou parceria CNRM."),

    ("inst_priv_pb_unifacisa", "UNIFACISA / Fundação Pedro Américo / Hospital HELP (Campina Grande / PB)", "Campina Grande", "PB", "privado", "unifacisa_pedro_americo_pb", "inep_enamed", "Processo Próprio Hospital HELP / Pedro Américo",
     "Abertura/consolidação de PRM no Hospital HELP (2023–2026); série longa completa: N/D oficial",
     "Ecossistema privado-filantrópico de destaque em Campina Grande unindo a UNIFACISA, a Fundação Pedro Américo e o moderno Hospital de Ensino e Laboratórios de Pesquisa (HELP).",
     "Clínica médica, cirurgia geral, terapia intensiva, obstetrícia, anestesiologia e inovação tecnológica.",
     "UNIFACISA / Hospital HELP / Fundação Pedro Américo — Portal: unifacisa.edu.br · hospitalhelp.com.br (Campina Grande/PB).",
     "Hospital HELP trouxe estrutura moderna de alto padrão ao Agreste paraibano, reduzindo dependência exclusiva dos hospitais públicos municipais."),

    ("inst_priv_pb_laureano", "Hospital Napoleão Laureano (Fundação Napoleão Laureano — João Pessoa / PB)", "João Pessoa", "PB", "privado", "hosp_napoleao_laureano_pb", "inep_enamed", "Edital Próprio Filantrópico / COREME",
     "Referência oncológica na PB (Cancerologia Clínica/Cirúrgica/Mastologia/Radioterapia); séries isoladas: N/D oficial",
     "Hospital filantrópico referência estadual em oncologia na Paraíba desde 1962, formando especialistas em cancerologia.",
     "Oncologia clínica, cirurgia oncológica, mastologia, patologia e radioterapia.",
     "COREME Hospital Napoleão Laureano — Portal: hlaureano.org.br (João Pessoa/PB).",
     "Notícias paraibanas já destacaram negociações financeiras recorrentes da fundação filantrópica junto ao SUS para custeio de procedimentos oncológicos."),

    ("inst_priv_pe_afya_recife", "Afya Faculdade de Ciências Médicas (Recife / Jaboatão dos Guararapes — PE)", "Recife / Jaboatão dos Guararapes", "PE", "privado", "afya_rede_nacional", "amp_iaupe", "IES Privada Afya (ex-FITS/FPS parceiros)",
     "N/D oficial para PRM próprio separado (confirmar convênios hospitalares em PE)",
     "Unidade médica do grupo Afya na Região Metropolitana do Recife (Jaboatão dos Guararapes).",
     "Atenção primária e clínica médica metropolitana.",
     "Portal Afya Jaboatão/Recife — afya.com.br (PE).",
     "Residências médicas metropolitanas ocorrem majoritariamente via SES-PE, IMIP e ENARE."),

    ("inst_priv_pe_asces", "ASCES-UNITA — Centro Universitário Tabosa de Almeida (Caruaru / PE)", "Caruaru", "PE", "privado", "uninassau_asces_ne", "amp_iaupe", "IES Privada / Filantrópica Agreste PE",
     "N/D oficial para PRM próprio isolado (residências regionais via SES-PE no Hospital Mestre Vitalino / Regional do Agreste)",
     "Instituição tradicional do Agreste pernambucano sediada em Caruaru com atuação integrada à rede de saúde regional.",
     "Saúde coletiva, ginecologia e clínica médica.",
     "Portal ASCES-UNITA — asces-unita.edu.br (Caruaru/PE).",
     "Atua em região onde o Hospital Regional do Agreste (SES-PE) sofre forte demanda traumatológica."),

    ("inst_priv_pe_uninassau_caruaru", "UNINASSAU — Caruaru (PE)", "Caruaru", "PE", "privado", "uninassau_asces_ne", "amp_iaupe", "IES Privada Ser Educacional",
     "N/D oficial para PRM próprio isolado",
     "Polo privado do grupo Ser Educacional no Agreste pernambucano (Caruaru).",
     "Atenção básica e clínica regional.",
     "Portal UNINASSAU Caruaru — uninassau.edu.br (Caruaru/PE).",
     "Sem edital de residência próprio publicado em 2020–2026."),

    ("inst_priv_pe_afya_garanhuns", "Afya Faculdade de Ciências Médicas — Garanhuns (PE)", "Garanhuns", "PE", "privado", "afya_rede_nacional", "amp_iaupe", "IES Privada Rede Afya",
     "N/D oficial para PRM próprio isolado",
     "Unidade médica do grupo Afya instalada em Garanhuns (Agreste Meridional de Pernambuco).",
     "Saúde do agreste e clínica médica.",
     "Portal Afya Garanhuns — afya.com.br (Garanhuns/PE).",
     "Sem histórico próprio de edital CNRM isolado; verificar vagas SES-PE na região."),

    ("inst_priv_pe_mandic_arcoverde", "Faculdade de Medicina do Sertão — Grupo Mandic (Arcoverde / PE)", "Arcoverde", "PE", "privado", "slmandic_sp_pe", "amp_iaupe", "IES Privada Grupo Mandic",
     "N/D oficial para PRM próprio isolado",
     "Unidade médica privada no Sertão do Moxotó pertencente ao grupo educacional São Leopoldo Mandic.",
     "Medicina interna e atenção primária no Sertão pernambucano.",
     "Portal Mandic / Arcoverde — slmandic.edu.br (Arcoverde/PE).",
     "Unidade de graduação recente no Sertão; residências no interior de PE seguem SES-PE/ENARE."),

    ("inst_priv_pe_unit_goiana", "UNIT — Faculdade Tiradentes Goiana (PE)", "Goiana", "PE", "privado", "unit_se_pe", "amp_iaupe", "IES Privada Grupo Tiradentes",
     "N/D oficial para PRM próprio isolado",
     "Campus de Medicina na Zona da Mata Norte pernambucana (Goiana) com parceria no Hospital Belarmino Correia.",
     "Clínica médica e medicina regional.",
     "Portal UNIT Pernambuco — pe.unit.br (Goiana/PE).",
     "Processo identificado em graduação privada; verificar credenciamentos futuros de residência."),

    ("inst_priv_pe_imip", "IMIP — Instituto de Medicina Integral Prof. Fernando Figueira (Recife / PE)", "Recife", "PE", "privado", "imip_recife", "amp_iaupe", "SES-PE / Edital Filantrópico Referência",
     "Mais de 300 vagas/ano entre as maiores ofertas filantrópicas do país; alta procura no NE",
     "Complexo filantrópico de referência nacional em Recife fundado em 1960 por Fernando Figueira, 100% SUS em assistência e ensino.",
     "Pediatria, neonatologia, ginecologia/obstetrícia, transplantes renais/hepáticos, clínica médica e terapia intensiva.",
     "COREME IMIP — Portal: imip.org.br · upenet.com.br (Recife/PE).",
     "Reconhecido nacionalmente; notícias pernambucanas já relataram pressões financeiras de repasse SUS em entidades filantrópicas de grande porte."),

    ("inst_priv_pi_unifacid", "UniFacid Wyden / IDOMED — Teresina (PI)", "Teresina", "PI", "privado", "idomed_estacio_rede", "inep_enamed", "IES Privada IDOMED / Wyden",
     "N/D oficial para PRM próprio separado (confirmar convênios em Teresina)",
     "Instituição privada tradicional na formação médica em Teresina integrante do ecossistema Wyden/IDOMED.",
     "Clínica médica, pediatria e saúde coletiva piauiense.",
     "Portal UniFacid / IDOMED — idomed.com.br (Teresina/PI).",
     "Campos hospitalares articulados em Teresina junto a hospitais parceiros e rede SUS."),

    ("inst_priv_rn_liga", "Liga Contra o Câncer (LNRCC — Natal / RN)", "Natal", "RN", "privado", "liga_cancer_rn", "inep_enamed", "Edital Próprio Filantrópico / ENARE",
     "Referência em Cancerologia Clínica, Cirúrgica, Radioterapia e Patologia no RN; séries completas: N/D oficial",
     "Principal instituição filantrópica oncológica do Rio Grande do Norte (Hospital Dr. Luiz Antônio / CECAN), fundada em 1949.",
     "Oncologia clínica, cirurgia oncológica, cirurgia de cabeça e pescoço, mastologia e medicina paliativa.",
     "COREME Liga Contra o Câncer — Portal: ligacontraocancer.com.br (Natal/RN).",
     "Estrutura moderna em Natal; demais IES privadas potiguares concentram-se na graduação."),

    ("inst_priv_se_unit_aracaju", "UNIT — Universidade Tiradentes (Aracaju / SE)", "Aracaju", "SE", "privado", "unit_se_pe", "inep_enamed", "IES Privada / Parcerias Hospitalares SE",
     "Parcerias hospitalares (Hospital Primavera / Cirurgia / rede estadual); séries PRM isoladas: N/D oficial",
     "Maior universidade privada de Sergipe em Aracaju com hospital simulado e convênios clínicos na capital.",
     "Clínica médica, cirurgia e atenção primária.",
     "Portal UNIT Sergipe — unit.br (Aracaju/SE).",
     "Confirmar no edital anual quais vagas de residência em Aracaju têm vínculo hospitalar direto vs. ENARE."),

    ("inst_priv_se_unit_estancia", "UNIT — Campus Estância (SE)", "Estância", "SE", "privado", "unit_se_pe", "inep_enamed", "IES Privada Interior SE",
     "N/D oficial para PRM próprio separado",
     "Campus da Universidade Tiradentes no sul de Sergipe atuando no Hospital Regional Amparo de Maria.",
     "Medicina regional e atenção básica.",
     "Portal UNIT Estância — unit.br (Estância/SE).",
     "Unidade focada em graduação; residência vinculada depende de credenciamentos regionais CNRM."),

    ("inst_priv_df_uniceub", "UniCEUB — Centro Universitário de Brasília (DF)", "Brasília", "DF", "privado", "uniceub_faciso_co", "fcc_comvest_iades", "IES Privada DF",
     "N/D oficial para PRM próprio separado (residências privadas do DF concentradas em Sírio-Libanês DF, D'Or e Santa Lúcia)",
     "Tradicional instituição privada de ensino superior de Brasília com curso de Medicina e convênios em hospitais privados e rede SES-DF.",
     "Clínica médica, bioética e medicina ambulatorial.",
     "Portal UniCEUB — uniceub.br (Brasília/DF).",
     "Não substitui a preparação para SES-DF ou ENARE na oferta de residências médicas credenciadas CNRM."),

    ("inst_priv_go_imepac_catalao", "IMEPAC — Polo Catalão (GO)", "Catalão", "GO", "privado", "imepac_zarns_rede", "aremg_tri", "IES Privada GO",
     "N/D oficial para PRM próprio separado",
     "Unidade privada do grupo IMEPAC no sudeste goiano (Catalão).",
     "Clínica médica e saúde coletiva regional.",
     "Portal IMEPAC — imepac.edu.br (Catalão/GO).",
     "Sem histórico consolidado de edital PRM próprio no período 2020–2026."),

    ("inst_priv_go_zarns_itumbiara", "Zarns — Itumbiara (GO)", "Itumbiara", "GO", "privado", "imepac_zarns_rede", "aremg_tri", "IES Privada Rede Zarns",
     "N/D oficial para PRM próprio separado",
     "Campus privado de Medicina instalado no sul de Goiás (Itumbiara).",
     "Atenção primária e medicina interna.",
     "Portal Zarns Itumbiara — zarns.com.br (Itumbiara/GO).",
     "Processo identificado no levantamento de IES médicas; confirmar eventuais credenciamentos CNRM."),

    ("inst_priv_go_unimais_inhumas", "UNIMAIS — Inhumas (GO)", "Inhumas", "GO", "privado", "imepac_zarns_rede", "aremg_tri", "IES Privada GO",
     "N/D oficial para PRM próprio separado",
     "Instituição privada situada na região metropolitana de Goiânia (Inhumas).",
     "Saúde coletiva e clínica ambulatorial.",
     "Portal UNIMAIS — unimais.edu.br (Inhumas/GO).",
     "Sem histórico de residência médica própria credenciada publicado."),

    ("inst_priv_mt_faciso_sinop", "FACISO / FASIPE — Sinop (MT)", "Sinop", "MT", "privado", "uniceub_faciso_co", "inep_enamed", "IES Privada Norte MT",
     "N/D oficial para PRM próprio separado",
     "Instituição privada com oferta de Medicina no polo de Sinop (Norte de Mato Grosso).",
     "Clínica médica e atenção primária regional.",
     "Portal FACISO/FASIPE Sinop (Sinop/MT).",
     "Residências da cidade concentram-se na SMS-Sinop e rede regional pública."),

    ("inst_priv_mt_unipantanal", "Centro Universitário Estácio do Pantanal — UNIPANTANAL (Cuiabá / MT)", "Cuiabá", "MT", "privado", "idomed_estacio_rede", "inep_enamed", "IES Privada IDOMED/Estácio MT",
     "N/D oficial para PRM próprio separado",
     "Unidade privada integrada ao grupo Estácio/IDOMED na Baixada Cuiabana.",
     "Clínica médica e MFC regional.",
     "Portal UNIPANTANAL / Estácio (Cuiabá/MT).",
     "Residências em Cuiabá são ofertadas pela UFMT (HUJM/ENARE), SES-MT e Santa Casa/Hospital de Câncer."),

    ("inst_priv_ms_santacasacg", "Santa Casa de Campo Grande (Associação Beneficente — MS)", "Campo Grande", "MS", "privado", "santa_casa_cg_ms", "fundatec", "Edital Próprio Filantrópico / AMRIGS-CEREM",
     "Geral ~8–16 c/v; maior hospital filantrópico de Mato Grosso do Sul",
     "Principal complexo hospitalar terciário e de trauma de Mato Grosso do Sul, mantendo residência em múltiplas especialidades.",
     "Trauma, neurocirurgia, cardiologia, cirurgia geral, nefrologia e ortopedia.",
     "COREME Santa Casa CG — Portal: santacasacg.org.br (Campo Grande/MS).",
     "ALERTA PÚBLICO: Reportagens locais registraram crises financeiras recorrentes e ameaças de paralisação por atrasos de repasses SUS ao hospital filantrópico."),

    ("inst_priv_es_emescam", "EMESCAM / Hospital Santa Casa de Misericórdia de Vitória (ES)", "Vitória", "ES", "privado", "emescam_vitoria_es", "inep_enamed", "Edital Próprio EMESCAM / ENARE-ES",
     "Geral ~10–18 c/v; único destaque privado/filantrópico consolidado em PRM no ES (sem vestibular/ENEM privado extra identificado na lista)",
     "Escola Superior de Ciências da Santa Casa de Misericórdia de Vitória (1968), instituição filantrópica de referência no Espírito Santo.",
     "Cardiologia, clínica médica, ginecologia/obstetrícia, cirurgia e terapia intensiva.",
     "COREME EMESCAM / Santa Casa Vitória — Portal: emescam.br (Vitória/ES).",
     "OBSERVAÇÃO ES: Levantamento não identificou outra IES privada ingressante por vestibular fora das já consolidadas; EMESCAM mantém forte credibilidade formativa."),

    ("inst_priv_mg_imepac_araguari", "IMEPAC — Centro Universitário (Araguari / MG)", "Araguari", "MG", "privado", "imepac_zarns_rede", "aremg_tri", "IES Privada / PSU-MG Parceiros",
     "N/D oficial para PRM próprio isolado (residências ligadas à Santa Casa/Hospital São Sebastião via PSU-MG)",
     "Tradicional centro universitário médico privado do Triângulo Mineiro (Araguari).",
     "Clínica médica, cardiologia e atenção primária.",
     "Portal IMEPAC — imepac.edu.br (Araguari/MG).",
     "Boa estrutura ambulatorial e simulação; acompanhar PSU-MG para vagas de residência hospitalar."),

    ("inst_priv_mg_zarns_pousoalegre", "Zarns — Pouso Alegre (MG)", "Pouso Alegre", "MG", "privado", "imepac_zarns_rede", "aremg_tri", "IES Privada Sul de Minas",
     "N/D oficial para PRM próprio separado",
     "Unidade privada no Sul de Minas; residências médicas da cidade operam principalmente pelo Hospital das Clínicas Samuel Libânio (UNIVÁS/PSU-MG).",
     "Medicina interna e saúde coletiva.",
     "Portal Zarns Pouso Alegre — zarns.com.br (Pouso Alegre/MG).",
     "Distinguir a unidade Zarns das vagas históricas do Hospital Samuel Libânio no PSU-MG."),

    ("inst_priv_mg_extrema_unifaj", "Extrema (MG) — Local de Prova UniFAJ (Curso em Jaguariúna/SP)", "Extrema", "MG", "privado", "unifaj_unifadra_sp", "vunesp", "Local de Prova / Graduação UniFAJ",
     "N/D oficial PRM em Extrema (sede acadêmica em Jaguariúna/SP)",
     "Cidade do extremo sul mineiro utilizada como polo logístico de aplicação de prova da UniFAJ (cujo curso médico fica em Jaguariúna/SP).",
     "Vínculo acadêmico com a UniFAJ/Grupo UniEduK.",
     "Portal UniFAJ — unifaj.edu.br (Extrema/MG · Jaguariúna/SP).",
     "ATENÇÃO: Não há faculdade/PRM autônomo em Extrema nesta ficha; trata-se do local de exame vinculado a Jaguariúna/SP."),

    ("inst_priv_mg_santacasabh", "Santa Casa de Belo Horizonte (SCBH — MG)", "Belo Horizonte", "MG", "privado", "santa_casa_bh", "aremg_tri", "PSU-MG (AREMG) — Filantrópica de Alta Complexidade",
     "Alta concorrência no PSU-MG (~12–35+ c/v conforme especialidade); maior hospital 100% SUS de MG",
     "Centenária instituição filantrópica de Belo Horizonte formando grande contingente de especialistas clínicos e cirúrgicos.",
     "Nefrologia, endocrinologia, cardiologia, hematologia, cirurgia e terapia intensiva.",
     "COREME Santa Casa BH — Portal: santacasabh.org.br · aremg.org.br (Belo Horizonte/MG).",
     "Referência assistencial e de ensino em MG, embora notícias registrem pressões financeiras recorrentes do teto SUS sobre hospitais filantrópicos."),

    ("inst_priv_rj_idomed_carioca", "Estácio / IDOMED — Vista Carioca & Città (Rio de Janeiro / RJ)", "Rio de Janeiro", "RJ", "privado", "idomed_estacio_rede", "fcc_comvest_iades", "IES Privada IDOMED + Hospitais Parceiros",
     "Concorrência variável por hospital parceiro (Città/Vista Carioca); séries consolidadas 2020–2026: N/D oficial único",
     "Principais polos cariocas da Estácio/IDOMED (Centro/Vista Carioca e Barra/Città), com forte investimento em centros de simulação realística.",
     "Clínica médica, ginecologia e educação baseada em simulação.",
     "Portal IDOMED RJ — idomed.com.br (Rio de Janeiro/RJ).",
     "Programas práticos dependem de convênios em hospitais privados/públicos do Rio de Janeiro."),

    ("inst_priv_rj_idomed_angra", "Estácio / IDOMED — Angra dos Reis (RJ)", "Angra dos Reis", "RJ", "privado", "idomed_estacio_rede", "fcc_comvest_iades", "IES Privada IDOMED Costa Verde",
     "N/D oficial para PRM próprio isolado",
     "Polo privado na Costa Verde fluminense atuando no Hospital Municipal da Japuíba (HMJ).",
     "Medicina de Família e Comunidade e urgências regionais.",
     "Portal IDOMED Angra — idomed.com.br (Angra dos Reis/RJ).",
     "Notícias regionais já destacaram limitações orçamentárias na rede municipal da Costa Verde."),

    ("inst_priv_rj_rededor", "Rede D'Or São Luiz / IDOR (Rio de Janeiro, SP, PE, DF, BA, MA)", "Rio de Janeiro", "RJ", "privado", "rede_dor_idor", "vunesp", "Processo Unificado Próprio Rede D'Or / VUNESP",
     "Geral ~12–28+ c/v nos hospitais de ponta (Copa Star, Barra D'Or, Quinta D'Or, São Luiz SP)",
     "Maior rede hospitalar privada do Brasil aliada ao Instituto D'Or de Pesquisa e Ensino (IDOR), com rápida expansão de residências médicas acreditadas.",
     "Cardiologia, terapia intensiva, radiologia, anestesiologia, clínica médica e cirurgia.",
     "IDOR / Rede D'Or — Portal: idor.org · rededorsaoluiz.com.br (RJ/SP/DF/PE/BA/MA).",
     "Infraestrutura tecnológica de ponta e bolsa competitiva; alta exigência em prova objetiva + análise curricular."),

    ("inst_priv_sp_mandic", "São Leopoldo Mandic (Campinas, Araras e Limeira / SP)", "Campinas, Araras e Limeira", "SP", "privado", "slmandic_sp_pe", "vunesp", "IES Privada / Editais Regionais Parceiros",
     "N/D oficial para PRM unificado próprio 2020–2026 (confirmar hospitais parceiros como Vera Cruz / Santa Casa Limeira)",
     "Tradicional instituição privada paulista de saúde (Campinas, Araras e Limeira) com infraestrutura laboratorial moderna.",
     "Clínica médica, patologia, cardiologia e inovação em saúde.",
     "Portal São Leopoldo Mandic — slmandic.edu.br (Campinas/Araras/Limeira — SP).",
     "Hospitais parceiros de Araras e Limeira possuem histórico variado de custeio SUS; verificar edital específico de residência."),

    ("inst_priv_sp_idomed_rp", "Estácio / IDOMED — Ribeirão Preto (SP)", "Ribeirão Preto", "SP", "privado", "idomed_estacio_rede", "vunesp", "IES Privada IDOMED SP",
     "N/D oficial para PRM próprio separado",
     "Unidade do grupo IDOMED em Ribeirão Preto utilizando campos hospitalares privados/filantrópicos conveniados na região.",
     "Clínica médica e medicina ambulatorial.",
     "Portal IDOMED Ribeirão Preto — idomed.com.br (Ribeirão Preto/SP).",
     "Na cidade de Ribeirão Preto, a referência máxima em residência pública segue sendo a USP-RP (HCFMRP)."),

    ("inst_priv_sp_unimes", "UNIMES — Universidade Metropolitana de Santos (Santos / SP)", "Santos", "SP", "privado", "unimes_santos_sp", "vunesp", "Edital Próprio UNIMES / Rede Baixada Santista",
     "Séries anuais consolidadas por especialidade: N/D oficial aberto",
     "Faculdade de Medicina privada tradicional de Santos, atuando em convênio com a Beneficência Portuguesa de Santos, Hospital Guilherme Álvaro e Santa Casa.",
     "Clínica médica, cirurgia, dermatologia e saúde portuária/coletiva.",
     "Portal UNIMES — unimes.br (Santos/SP).",
     "Campos assistenciais da Baixada Santista divididos entre rede filantrópica e estadual (HGA/SUS-SP)."),

    ("inst_priv_sp_unisa", "UNISA — Universidade Santo Amaro (Hospital Geral do Grajaú — SP)", "São Paulo", "SP", "privado", "unisa_sp", "vunesp", "Processo Próprio UNISA / VUNESP-Consesp",
     "Geral ~8–16 c/v; forte atuação na Zona Sul de São Paulo",
     "Tradicional escola médica privada da Zona Sul paulistana (1969), gerindo historicamente o Hospital Geral do Grajaú (HGG/OSS) e Hospital Escola Wladimir Arruda.",
     "Ginecologia/obstetrícia, pediatria, clínica médica, terapia intensiva e cirurgia.",
     "COREME UNISA — Portal: unisa.br (São Paulo/SP).",
     "Notícias paulistanas já acompanharam pressões assistenciais na periferia da Zona Sul (Grajaú) por alta densidade demográfica."),

    ("inst_priv_sp_saocamilo", "Centro Universitário São Camilo (Rede de Hospitais São Camilo — SP)", "São Paulo", "SP", "privado", "sao_camilo_sp", "vunesp", "Processo Próprio São Camilo / VUNESP",
     "Geral ~12–25+ c/v (Pompeia, Santana e Ipiranga)",
     "Rede católica filantrópica e educacional com 3 hospitais próprios de alta complexidade na capital paulista e forte centro de simulação.",
     "Clínica médica, cardiologia, cirurgia geral, terapia intensiva, ortopedia e bioética.",
     "COREME São Camilo — Portal: saocamilo-sp.br · hospitalsaocamilosp.org.br (São Paulo/SP).",
     "Reconhecida organização assistencial privada/filantrópica e baixa taxa de evasão."),

    ("inst_priv_sp_bp", "Faculdade BP / Hospital BP — A Beneficência Portuguesa de São Paulo", "São Paulo", "SP", "privado", "bp_beneficencia", "vunesp", "Processo Próprio BP / VUNESP (Não ENARE)",
     "Geral ~20–35+ c/v; altíssima procura em Cardiologia, Neurocirurgia e Oncologia",
     "Um dos maiores polos privados e filantrópicos de alta complexidade da América Latina (BP Paulista, BP Mirante e Faculdade BP).",
     "Cardiologia intervencionista/clínica, neurocirurgia, oncologia e terapia intensiva.",
     "BP Educação e Pesquisa — Portal: bp.org.br (São Paulo/SP).",
     "Infraestrutura de referência internacional; exige preparo técnico avançado para prova objetiva e curricular."),

    ("inst_priv_sp_unifaj", "UniFAJ — Centro Universitário de Jaguariúna (SP)", "Jaguariúna", "SP", "privado", "unifaj_unifadra_sp", "vunesp", "IES Privada Circuito das Águas / Campinas",
     "N/D oficial para PRM próprio separado (confirmar convênios hospitalares regionais)",
     "Centro universitário privado em Jaguariúna (com aplicação de prova também em Extrema-MG) e Hospital Municipal Walter Ferrari parceiro.",
     "Atenção primária e clínica regional.",
     "Portal UniFAJ — unifaj.edu.br (Jaguariúna/SP).",
     "Foco principal em graduação médica; acompanhar possíveis credenciamentos CNRM na microrregião."),

    ("inst_priv_sp_unifadra", "Unifadra — Faculdades de Dracena (SP)", "Dracena", "SP", "privado", "unifaj_unifadra_sp", "vunesp", "IES Privada Alta Paulista",
     "N/D oficial para PRM próprio separado",
     "Mantida pela Fundec em Dracena (Oeste Paulista), formando médicos em convênio com a Santa Casa de Dracena e rede regional.",
     "Clínica médica, MFC e saúde interiorana.",
     "Portal Unifadra — fundec.edu.br/unifadra (Dracena/SP).",
     "Sem seleção de residência própria desvinculada da rede regional SUS."),

    ("inst_priv_sp_einstein", "Hospital Israelita Albert Einstein (HIAE — São Paulo / SP)", "São Paulo", "SP", "privado", "albert_einstein", "vunesp", "Processo Próprio HIAE (1ª Fase + OSCE)",
     "Geral >42 c/v; Cirurgia Geral >130 c/v; Clínica Médica ~55–60 c/v (2024–2026)",
     "Hospital privado/filantrópico de excelência mundial no Morumbi com ensino médico próprio (FICSAE) e intensa pesquisa clínica.",
     "Terapia intensiva, cardiologia, oncologia, neurociências, cirurgia robótica e nefrologia.",
     "Ensino Einstein — Portal: ensino.einstein.br (São Paulo/SP).",
     "Nota máxima de estrutura e preceptoria; seleção exigente em prova prática OSCE na 2ª fase."),

    ("inst_priv_sp_sirio", "Hospital Sírio-Libanês (HSL — São Paulo/SP e Brasília/DF)", "São Paulo", "SP", "privado", "sirio_libanes", "fcc_comvest_iades", "Processo Próprio HSL / FCC-VUNESP",
     "Clínica Médica ~104 c/v (2025); vagas altamente concentradas em SP e DF",
     "Centenário hospital filantrópico paulistano com campus também em Brasília e instituto próprio de ensino e pesquisa.",
     "Oncologia, cardiologia, clínica médica, nefrologia, terapia intensiva e cuidados paliativos.",
     "Ensino Sírio-Libanês — Portal: ensino.hospitalsiriolibanes.org.br (SP/DF).",
     "Uma das maiores concorrências do país em Clínica Médica (~104 c/v); altíssima retenção."),

    ("inst_priv_sp_santacasa", "Santa Casa de São Paulo (ISCMSP / FCMSCSP)", "São Paulo", "SP", "privado", "santa_casa_sp", "vunesp", "Processo Próprio SCMSP",
     "Geral ~15–28 c/v; tradição cirúrgica e clínica centenária no Centro de SP",
     "Hospital Central da Irmandade da Santa Casa de Misericórdia de São Paulo (século XVI / ensino médico 1963), referência SUS filantrópica no centro paulistano.",
     "Ortopedia, otorrinolaringologia, oftalmologia, cirurgia geral, nefrologia e pediatria.",
     "FCMSCSP / COREME Santa Casa SP — Portal: fcmsantacasasp.edu.br (São Paulo/SP).",
     "ALERTA PÚBLICO: Notícias paulistas acompanharam historicamente crises financeiras graves da Irmandade (2014–2022) e debates sobre remuneração/insumos, embora mantenha grande força formativa."),

    ("inst_priv_sp_accamargo", "A.C.Camargo Cancer Center (Fundação Antônio Prudente — SP)", "São Paulo", "SP", "privado", "accamargo", "vunesp", "Processo Próprio A.C.Camargo",
     "Referência nacional oncológica; altíssima procura em Cirurgia Oncológica e Oncologia Clínica",
     "Primeiro Cancer Center integrado do Brasil (1953) na Liberdade/SP com foco total em assistência, ensino e pesquisa translacional em câncer.",
     "Oncologia clínica, cirurgia oncológica, radioterapia, patologia oncológica e genética.",
     "A.C.Camargo Ensino — Portal: accamargo.org.br (São Paulo/SP).",
     "Baixa evasão e forte internacionalização científica em PubMed."),

    ("inst_priv_sp_haoc", "Hospital Alemão Oswaldo Cruz (HAOC — São Paulo / SP)", "São Paulo", "SP", "privado", "haoc_sp", "vunesp", "Processo Próprio HAOC",
     "Geral ~18–35 c/v; seletivo em Clínica, Cirurgia e Cardiologia",
     "Instituição privada/filantrópica centenária na Bela Vista (Paraíso/SP) atuante no PROADI-SUS.",
     "Clínica médica, cirurgia do aparelho digestivo, cardiologia e nefrologia.",
     "Educação HAOC — Portal: hospitaloswaldocruz.org.br (São Paulo/SP).",
     "Excelente infraestrutura e relação preceptor-residente reduzida."),

    ("inst_priv_sp_hcor", "HCor — Hospital do Coração (Associação Beneficente Síria — SP)", "São Paulo", "SP", "privado", "hcor_sp", "vunesp", "Processo Próprio HCor",
     "Alta seletividade em Cardiologia, Clínica Médica, Cirurgia Cardiovascular e UTI",
     "Centro cardiovascular e multidisciplinar de referência nacional localizado no Paraíso (SP), com intensa produção em ensaios clínicos.",
     "Cardiologia clínica e intervencionista, terapia intensiva, pneumologia e pesquisa clínica.",
     "Instituto de Ensino HCor — Portal: hcor.com.br (São Paulo/SP).",
     "Participação relevante em diretrizes da SBC e ensaios multicêntricos publicados no NEJM/Lancet."),

    ("inst_priv_sp_santamarcelina", "Casa de Saúde Santa Marcelina (Itaquera — Zona Leste / SP)", "São Paulo", "SP", "privado", "santa_marcelina", "vunesp", "Processo Próprio Santa Marcelina",
     "Geral ~10–18 c/v; maior porta SUS filantrópica da Zona Leste de SP",
     "Complexo filantrópico católico atendendo milhões de habitantes na Zona Leste paulistana desde 1961.",
     "Emergência clínica, cardiologia, nefrologia, neurologia, cirurgia e MFC.",
     "COREME Santa Marcelina — Portal: santamarcelina.org (São Paulo/SP).",
     "ALERTA PÚBLICO: Notícias locais registram intensa sobrecarga no pronto-socorro de Itaquera devido à gigantesca área populacional atendida."),

    ("inst_priv_sp_barretos", "Hospital de Amor (Fundação Pio XII — Barretos / SP)", "Barretos", "SP", "privado", "hospital_amor_barretos", "vunesp", "Processo Próprio Hospital de Amor",
     "Alta procura nacional em Oncologia Clínica, Cirurgia Oncológica e Mastologia (100% SUS filantrópico)",
     "Referência mundial no tratamento humanizado do câncer 100% gratuito via SUS em Barretos (interior de SP).",
     "Oncologia clínica, cirurgia oncológica, cuidados paliativos e prevenção/rastreamento do câncer.",
     "Ensino Hospital de Amor — Portal: hospitaldeamor.com.br (Barretos/SP).",
     "Excelente avaliação de estrutura e pesquisa oncológica, sem crises trabalhistas crônicas."),

    ("inst_priv_sp_puccamp", "PUC-Campinas (Hospital PUC-Campinas / HMCP — SP)", "Campinas", "SP", "privado", "puc_campinas_sp", "vunesp", "Processo Próprio PUC-Campinas",
     "Geral ~10–18 c/v; tradição em Clínica, Pediatria, GO e Cirurgia em Campinas",
     "Hospital universitário católico em Campinas atendendo amplamente ao SUS municipal e estadual.",
     "Cardiologia, clínica médica, neonatologia, ginecologia e cirurgia.",
     "COREME PUC-Campinas — Portal: puc-campinas.edu.br (Campinas/SP).",
     "Notícias locais já destacaram pressões de custeio SUS sobre leitos filantrópicos em Campinas."),

    ("inst_priv_sp_fmabc", "Centro Universitário FMABC (Santo André & São Bernardo — SP)", "Santo André / SBC", "SP", "privado", "fmabc_sbc", "vunesp", "Processo Próprio FMABC / VUNESP",
     "Geral ~12–22 c/v; atuação no Hospital Estadual Mário Covas e hospitais do ABC",
     "Fundação do ABC / Faculdade de Medicina do ABC, pilar formador histórico da Região Metropolitana do Grande ABC.",
     "Dermatologia, oftalmologia, cardiologia, nefrologia, ortopedia e clínica médica.",
     "COREME FMABC — Portal: fmabc.br (Santo André/SP).",
     "Notícias do ABC acompanham periodicamente transições de contratos OS entre municípios da região e a Fundação do ABC."),

    ("inst_priv_pr_pucpr", "PUC-PR (Hospitais Cajuru, Marcelino Champagnat & Santa Casa — Curitiba / PR)", "Curitiba", "PR", "privado", "pucpr_curitiba_pr", "amp_iaupe", "Edital Próprio / AMP-PR",
     "Geral ~12–22 c/v; referência em trauma no Cajuru e alta complexidade privada no Champagnat",
     "Rede acadêmica da Pontifícia Universidade Católica do Paraná em Curitiba integrando o HUC (trauma SUS) e Hospital Marcelino Champagnat.",
     "Trauma e emergência (Cajuru), cardiologia, neurologia e cirurgia geral.",
     "COREME PUC-PR — Portal: pucpr.br · amp.org.br (Curitiba/PR).",
     "Grande volume de casos no Hospital Universitário Cajuru."),

    ("inst_priv_pr_pequenoprincipe", "Hospital Pequeno Príncipe (HPP — Curitiba / PR)", "Curitiba", "PR", "privado", "pequeno_principe", "amp_iaupe", "Processo Próprio HPP",
     "Maior hospital exclusivamente pediátrico do Brasil; altíssima seletividade em Pediatria",
     "Hospital filantrópico centenário em Curitiba, referência nacional em alta complexidade pediátrica e transplantes infantis.",
     "Pediatria clínica, cardiologia pediátrica, nefrologia pediátrica, oncologia e UTI pediátrica.",
     "Ensino Pequeno Príncipe — Portal: pequenoprincipe.org.br (Curitiba/PR).",
     "Excelência assistencial; como entidade filantrópica 60%+ SUS, notícias locais abordam o desafio perene de equilíbrio financeiro pela tabela SUS."),

    ("inst_priv_rs_pucrs", "PUCRS — Hospital São Lucas (HSL — Porto Alegre / RS)", "Porto Alegre", "RS", "privado", "pucrs_hsl_rs", "fundatec", "Processo Próprio / AMRIGS",
     "Geral ~10–18 c/v; tradição em Geriatria, Neurologia, Nefrologia e Clínica",
     "Hospital universitário privado/filantrópico da Pontifícia Universidade Católica do Rio Grande do Sul em Porto Alegre.",
     "Geriatria, neurociências/epilepsia, cardiologia, nefrologia e pneumologia.",
     "COREME HSL-PUCRS — Portal: pucrs.br · hospitalsaolucas.pucrs.br (Porto Alegre/RS).",
     "Reconhecida produção científica; notícias no RS registram readequação de leitos SUS/privados pós-crises hospitalares e enchentes de 2024."),

    ("inst_priv_rs_passo_upf_atitus", "Passo Fundo — Atitus Educação, UPF & Hospital São Vicente de Paulo (HSVP / RS)", "Passo Fundo", "RS", "privado", "passo_fundo_upf_hsvp_rs", "fundatec", "AMRIGS / Editais Regionais Passo Fundo",
     "Geral ~8–16 c/v via AMRIGS no maior polo médico do interior gaúcho",
     "Polo médico universitário do Norte do RS reunindo a UPF, a Atitus Educação (ex-IMED) e os grandes hospitais HSVP e HCPF.",
     "Ortopedia, cardiologia, neurocirurgia, oncologia, clínica médica e MFC.",
     "UPF / Atitus / HSVP — Portal: upf.br · atitus.edu.br · hsvp.com.br (Passo Fundo/RS).",
     "Forte densidade de preceptoria no Planalto Médio; atrai candidatos de todo o Sul."),

    ("inst_priv_rs_moinhos", "Hospital Moinhos de Vento (HMV — Porto Alegre / RS)", "Porto Alegre", "RS", "privado", "moinhos_de_vento", "fundatec", "Processo Próprio HMV",
     "Alta concorrência (~15–30+ c/v); afiliado à Johns Hopkins Medicine International",
     "Hospital privado de excelência no Sul do Brasil integrante do programa PROADI-SUS em Porto Alegre.",
     "Cardiologia, oncologia, neurologia, clínica médica, terapia intensiva e pesquisa clínica.",
     "Faculdade & Ensino HMV — Portal: hospitalmoinhos.org.br (Porto Alegre/RS).",
     "Infraestrutura de ponta; atuou fortemente na coordenação assistencial durante as enchentes do RS em 2024."),

    ("inst_priv_sc_idomed_jaragua", "Estácio / IDOMED — Jaraguá do Sul (SC)", "Jaraguá do Sul", "SC", "privado", "idomed_estacio_rede", "fundatec", "IES Privada IDOMED SC",
     "N/D oficial para PRM próprio separado (confirmar convênios hospitalares em Jaraguá do Sul)",
     "Polo privado do grupo IDOMED no norte catarinense atuando em convênio com o Hospital São José e Hospital Jaraguá.",
     "Clínica médica e medicina comunitária.",
     "Portal IDOMED Jaraguá do Sul — idomed.com.br (Jaraguá do Sul/SC).",
     "Unidade jovem em SC focada em graduação; residências locais operam via credenciamentos hospitalares ACM."),

    ("inst_priv_sc_univali", "UNIVALI — Universidade do Vale do Itajaí (Itajaí / SC)", "Itajaí", "SC", "privado", "comunitarias_sc", "fundatec", "Comunitária SC / ACM (Hosp. Marieta Konder Bornhausen)",
     "Séries completas via ACM/hospitais conveniados: N/D oficial consolidado",
     "Tradicional universidade comunitária catarinense atuando no Hospital e Maternidade Marieta Konder Bornhausen e Hospital Pequeno Anjo.",
     "Clínica médica, pediatria, obstetrícia e medicina comunitária.",
     "Portal UNIVALI — univali.br · acm.org.br (Itajaí/SC).",
     "Hospitais comunitários/filantrópicos conveniados no Vale do Itajaí já relataram pressões financeiras pela tabela SUS."),

    ("inst_priv_sc_unochapeco", "UNOCHAPECÓ — Universidade Comunitária da Região de Chapecó (SC)", "Chapecó", "SC", "privado", "comunitarias_sc", "fundatec", "Comunitária SC / ACM (Oeste SC)",
     "Séries isoladas por área: N/D oficial aberto",
     "Universidade comunitária do Oeste catarinense integrada aos campos práticos do Hospital Regional do Oeste (HRO) e rede APS de Chapecó.",
     "Clínica médica, MFC e pediatria regional.",
     "Portal UNOCHAPECÓ — unochapeco.edu.br (Chapecó/SC).",
     "Integração estreita com a rede pública regional do Oeste de Santa Catarina."),

    ("inst_priv_sc_unesc", "UNESC — Universidade do Extremo Sul Catarinense (Criciúma / SC)", "Criciúma", "SC", "privado", "comunitarias_sc", "fundatec", "Comunitária SC / ACM (Hospital São José Criciúma)",
     "Séries isoladas por área: N/D oficial consolidado",
     "Universidade comunitária de referência no Sul de Santa Catarina ligada ao Hospital São José (HSJosé) e Hospital Materno Infantil Santa Catarina.",
     "Clínica médica, cardiologia, oncologia e saúde do trabalhador/respiratória (região carbonífera).",
     "Portal UNESC — unesc.net (Criciúma/SC).",
     "Tradicional polo do sul catarinense com produção científica em doenças pulmonares ocupacionais e clínica."),

    ("inst_priv_sc_univille", "UNIVILLE — Universidade da Região de Joinville (SC)", "Joinville", "SC", "privado", "comunitarias_sc", "fundatec", "Comunitária SC / ACM & Parceria HMSJ",
     "Séries anuais via ACM/parceiros: N/D oficial isolado",
     "Instituição comunitária de Joinville com atuação integrada ao Hospital Municipal São José, Maternidade Darcy Vargas e Hospital Infantil Dr. Jeser Amarante Faria.",
     "Pediatria, cirurgia, neurologia clínica e medicina de família.",
     "Portal UNIVILLE — univille.br (Joinville/SC).",
     "Excelente integração com os grandes hospitais públicos de referência em Joinville."),

    # --- FORÇAS ARMADAS & SOCIEDADES / AMB ---
    ("inst_fa_exercito", "Exército Brasileiro — EsFCEx / Hospitais Militares (HCE-RJ, HMAB-DF, HGe)", "Rio de Janeiro", "BR", "forcas_armadas", "forcas_armadas", "fcc_comvest_iades", "Forças Armadas (Edital Próprio Exército)",
     "Vagas restritas ao quadro militar/PRM autorizado; séries anuais: N/D oficial unificado",
     "Hospital Central do Exército (HCE — Benfica/RJ) fundado no século XVIII (1769) e Hospitais Militares de Área (Brasília, São Paulo, Porto Alegre, Manaus, Recife, Belém).",
     "Trauma militar, medicina interna, cirurgia geral, ortopedia e medicina operativa.",
     "EsFCEx / Diretoria de Saúde do Exército — Portal: esfcex.eb.mil.br · dsau.eb.mil.br (BR).",
     "Regime disciplinar e exame de aptidão física obrigatórios além da prova médica; não utiliza ENARE."),

    ("inst_fa_marinha", "Marinha do Brasil — HNMD (Hospital Naval Marcílio Dias — RJ)", "Rio de Janeiro", "BR", "forcas_armadas", "forcas_armadas", "fcc_comvest_iades", "Forças Armadas (Edital Próprio Marinha)",
     "Editais próprios anuais HNMD/SSPM (RJ); séries longas civis: N/D oficial",
     "Hospital Naval Marcílio Dias no Lins de Vasconcelos (RJ), principal centro terciário da Marinha do Brasil desde 1934 com tradição em clínica e cirurgia.",
     "Medicina hiperbárica e submarina, cardiologia, nefrologia, terapia intensiva e cirurgia.",
     "COREME HNMD / SSPM — Portal: marinha.mil.br/hnmd (Rio de Janeiro/BR).",
     "Estrutura organizada com vagas específicas conforme edital militar/civil publicado anualmente."),

    ("inst_fa_aeronautica", "Força Aérea Brasileira — Aeronáutica (HCA / HFAG / HFASP / DIRSA)", "Rio de Janeiro / São Paulo", "BR", "forcas_armadas", "forcas_armadas", "fcc_comvest_iades", "Forças Armadas (Edital Próprio FAB)",
     "Editais anuais DIRSA/EAOAR; séries detalhadas: N/D oficial consolidado",
     "Hospitais de Força Aérea (HFAG-Galeão, HCA-Tijuca, HFASP-São Paulo, HABE-Brasília) vinculados à Diretoria de Saúde da Aeronáutica.",
     "Medicina aeroespacial, oftalmologia, otorrinolaringologia, cirurgia plástica, cardiologia e clínica médica.",
     "DIRSA / FAB — Portal: fab.mil.br (BR).",
     "Seleção altamente normatizada com inspeção de saúde rígida (INSPSAU) para aptidão militar."),

    ("inst_soc_amb_cnrm", "Sociedades de Especialidade, AMB & Regulação CNRM/MEC (Provas de Título)", "Nacional (AMB / Brasília)", "BR", "sociedade_amb", "sociedades_amb_cnrm", "fuvest", "Provas de Título de Especialista (AMB / Sociedades)",
     "Exames certificadores de RQE por nota mínima (>=60–70% conforme edital); sem vagas limitadas tipo R1",
     "Engloba AMB e Sociedades Médicas (SBC, SBPT, SBEM, SBN, SBP, Febrasgo, CBC, AMIB) mais a regulação nacional da CNRM/MEC sobre todos os PRMs do Brasil.",
     "Produção e atualização periódica das Diretrizes Brasileiras de Clínica Médica, Cardiologia, Pneumologia, Endocrinologia e Nefrologia.",
     "Portal AMB: amb.org.br · Portal CNRM/MEC: gov.br/mec/pt-br/residencia-medica (BR).",
     "ALERTAS CNRM (2023–2025): Publicações oficiais no DOU registraram descredenciamento e suspensão cautelar de programas por ociosidade contínua (2+ anos) ou deficiência grave de preceptoria/estrutura."),

    ("inst_to_sesto", "Secretaria de Estado da Saúde do Tocantins (SES-TO / Hospital Geral de Palmas)", "Palmas", "TO", "estadual", "enare_enamed", "inep_enamed", "SES-TO / Integração ENARE",
     "ENARE ~11,83 c/v (2026); séries estaduais isoladas: N/D oficial",
     "Coordena os programas estaduais do Tocantins no Hospital Geral de Palmas (HGP) e hospitais regionais de Araguaína e Gurupi.",
     "Urgência e emergência clínica, trauma, obstetrícia de alto risco e terapia intensiva.",
     "SES-TO / ETSUS — Portal: to.gov.br/saude (Palmas/TO).",
     "ALERTA PÚBLICO: Reportagens estaduais no Tocantins e notas do SIMED-TO registraram periodicamente superlotação no pronto-socorro do HGP e mobilizações de médicos residentes/servidores estaduais por condições estruturais."),

    ("inst_mg_odilon_behrens", "Hospital Metropolitano Odilon Behrens (HOB — Prefeitura de BH)", "Belo Horizonte", "MG", "municipal", "odilon_behrens", "aremg_tri", "Edital Municipal HOB / PSU-MG",
     "Geral ~8–16 c/v no certame municipal de Belo Horizonte",
     "Autarquia hospitalar municipal centenária de Belo Horizonte (Lagoinha), principal porta municipal de trauma, emergência clínica e saúde materno-infantil.",
     "Clínica médica, cirurgia do trauma, ginecologia/obstetrícia, neurologia/AVC e medicina de emergência.",
     "COREME HOB — Portal: prefeitura.pbh.gov.br/odilon-behrens (Belo Horizonte/MG).",
     "ALERTA PÚBLICO: Notícias de Belo Horizonte e sindicatos médicos apontam pressão assistencial constante na porta de urgência metropolitana e reivindicações recorrentes por reforço de equipes e leitos de retaguarda."),

    ("inst_pb_unifip_patos", "UNIFIP / SMS-Patos (Centro Universitário de Patos & Rede Municipal — PB)", "Patos", "PB", "municipal", "unifip_sms_patos_pb", "inep_enamed", "Edital Próprio UNIFIP / SMS-Patos",
     "54 vagas integradas no Sertão da Paraíba; séries por área: N/D oficial completo",
     "Consórcio municipal e acadêmico no Sertão paraibano integrando a UNIFIP, a Secretaria Municipal de Saúde de Patos e o Complexo Hospitalar Regional Deputado Janduhy Carneiro.",
     "Medicina de Família e Comunidade, clínica médica, pediatria e ginecologia/obstetrícia.",
     "UNIFIP / SMS Patos — Portal: unifip.edu.br · patos.pb.gov.br (Patos/PB).",
     "Notícias locais e fiscalizações do CRM-PB no Sertão paraibano destacam a importância do programa para fixação médica no interior, ao lado de desafios estruturais e de retaguarda no Hospital Regional de Patos."),

    ("inst_df_sirio_libanes", "Hospital Sírio-Libanês — Unidade Brasília (DF)", "Brasília", "DF", "privado", "sirio_libanes", "fcc_comvest_iades", "Processo Próprio HSL (SP e DF)",
     "Alta seletividade em Oncologia, Clínica Médica e subespecialidades em Brasília",
     "Unidade brasiliense do Hospital Sírio-Libanês (Asa Sul), integrando assistência oncológica/cardiológica e residência médica sob coordenação de Ensino HSL.",
     "Oncologia clínica, cardiologia, terapia intensiva e medicina interna.",
     "Ensino Sírio-Libanês Brasília — Portal: ensino.hospitalsiriolibanes.org.br (Brasília/DF).",
     "Estrutura privada acreditada em Brasília com preceptoria dedicada e baixa rotatividade; sem histórico de crises assistenciais públicas."),

    ("inst_sp_puc_sorocaba", "PUC-SP — Faculdade de Ciências Médicas e da Saúde (Conjunto Hospitalar de Sorocaba)", "Sorocaba", "SP", "privado", "puc_campinas_sp", "vunesp", "Edital PUC-SP / VUNESP (Sorocaba)",
     "Geral ~10–18 c/v em Sorocaba; tradição clínica e cirúrgica no interior paulista",
     "Primeira faculdade de medicina privada do interior paulista (1950), historicamente ligada ao Conjunto Hospitalar de Sorocaba (CHS) e rede SUS local.",
     "Clínica médica, cirurgia geral, ortopedia, dermatologia, nefrologia e obstetrícia.",
     "COREME PUC-SP Sorocaba — Portal: pucsp.br · vunesp.com.br (Sorocaba/SP).",
     "Notícias da região de Sorocaba acompanharam transições administrativas do Conjunto Hospitalar de Sorocaba (OSS/Seconci) e pressões assistenciais no pronto-socorro regional."),

    ("inst_sp_mandic_araras", "São Leopoldo Mandic — Campus Araras (SP)", "Araras", "SP", "privado", "slmandic_sp_pe", "vunesp", "IES Privada / Hospitais Parceiros Araras",
     "N/D oficial para PRM próprio separado (confirmar convênios hospitalares em Araras)",
     "Unidade do grupo São Leopoldo Mandic em Araras (interior paulista) com campos em rede municipal e Santa Casa local.",
     "Clínica médica e medicina de família regional.",
     "Portal São Leopoldo Mandic Araras — slmandic.edu.br (Araras/SP).",
     "Unidade focada em graduação médica em Araras; eventuais vagas de residência médica locais dependem de credenciamento CNRM junto à Santa Casa e SMS Araras."),

    ("inst_sp_mandic_limeira", "São Leopoldo Mandic — Campus Limeira (SP)", "Limeira", "SP", "privado", "slmandic_sp_pe", "vunesp", "IES Privada / Hospitais Parceiros Limeira",
     "N/D oficial para PRM próprio separado (confirmar Santa Casa de Limeira)",
     "Campus médico privado em Limeira atuando em parceria com a rede municipal de saúde e serviços hospitalares locais.",
     "Medicina ambulatorial e atenção primária.",
     "Portal São Leopoldo Mandic Limeira — slmandic.edu.br (Limeira/SP).",
     "Notícias regionais em Limeira acompanharam historicamente pressões financeiras de santas casas conveniadas ao SUS; confirmar edital específico de residência."),

    ("inst_ba_osid_santaizabel", "Obras Sociais Irmã Dulce (OSID) & Hospital Santa Izabel (Salvador / BA)", "Salvador", "BA", "privado", "osid_santa_izabel_ba", "strix_ba", "SUS-BA / Editais Filantrópicos Salvador",
     "Alta procura na Bahia em Clínica Médica, Cardiologia, Cirurgia e Pediatria",
     "Duas instituições filantrópicas centenárias e emblemáticas de Salvador (Hospital Santo Antônio / OSID e Santa Casa da Bahia / Hospital Santa Izabel), com fortíssima atuação SUS.",
     "Cardiologia (Santa Izabel), pneumologia, geriatria, pediatria e clínica médica (OSID).",
     "DEP OSID / Hospital Santa Izabel — Portal: irmadulce.org.br · hospitalsantaizabel.org.br (Salvador/BA).",
     "Notícias baianas registraram periodicamente alertas financeiros sobre o equilíbrio do teto SUS para manutenção dos atendimentos gratuitos da OSID, mantendo sólida avaliação acadêmica."),

    ("inst_rs_santacasa_poa", "Santa Casa de Misericórdia de Porto Alegre (ISCMPA)", "Porto Alegre", "RS", "privado", "santa_casa_poa", "fundatec", "Processo Próprio ISCMPA/UFCSPA & AMRIGS",
     "Geral ~14–24 c/v; referência nacional em transplantes e pneumologia",
     "Complexo hospitalar filantrópico mais antigo do Rio Grande do Sul (1803), composto por 9 hospitais integrados em Porto Alegre.",
     "Pneumologia (Pavilhão Pereira Filho), transplantes de órgãos (Hospital Dom Vicente Scherer), cardiologia, oncologia e clínica médica.",
     "COREME ISCMPA — Portal: santacasa.org.br (Porto Alegre/RS).",
     "Durante as enchentes históricas do RS em maio de 2024, a Santa Casa de Porto Alegre assumiu papel central de retaguarda assistencial; notícias locais relatam pressões de custeio filantrópico SUS."),

    ("inst_rs_amrigs", "AMRIGS — Associação Médica do Rio Grande do Sul (Exame Unificado)", "Porto Alegre", "RS", "privado", "amrigs", "fundatec", "Exame Unificado AMRIGS (FUNDATEC)",
     "Geral ~6–18 c/v entre dezenas de instituições no RS, SC, MS e RO",
     "Tradicional exame médico unificado da Região Sul organizado pela AMRIGS/FUNDATEC, utilizado por dezenas de hospitais filantrópicos, públicos e universitários.",
     "Abrange todas as grandes áreas clínicas, cirúrgicas e pediátricas dos hospitais conveniados.",
     "Portal AMRIGS — amrigs.org.br · fundatec.org.br (Porto Alegre/RS).",
     "Mudanças de participação hospitalar ano a ano exigem conferência do caderno de instituições no edital vigente; após as enchentes de 2024 no RS houve ajustes operacionais pontuais."),
]


def make_entry(item):
    (inst_id, name, city, uf, sphere, linked_proc_id, board_key, enare_status,
     comp_summary, history, research, contact, quality_news) = item
    region = UF_REGION.get(uf, "Nacional")
    sphere_label = SPHERE_LABELS.get(sphere, sphere)

    if sphere == "federal":
        occ_note = (
            "1) Taxa de ocupação na rede federal (" + city + "/" + uf + "): hospitais universitários federais de capitais alcançam ~95–100% nas especialidades clínicas e cirúrgicas principais; na média nacional do R1 CNRM (2024), a ociosidade caiu para 19,2% (vs. 22,3% em 2023).\n\n"
            "2) Abandono e remanejamento: a maior ociosidade concentra-se em Medicina de Família e Comunidade (~44–50% no país) e em polos interioranos. As desistências decorrem principalmente de reopções em chamadas paralelas e evasão precoce pela defasagem da bolsa nacional (R$ 4.106,09)."
        )
        sphere_context = "Acompanhamento institucional da rede federal (" + name + "): monitorar editais anuais de chamadas complementares e relatórios de preceptoria/EBSERH ou autarquia federal."
        curiosity = "Integra a rede pública federal com atuação universitária (EBSERH/MEC ou Ministério da Saúde) e forte vínculo com pesquisa."
        highlights = "Preceptoria acadêmica estruturada, ambulatórios de subespecialidades e maior transparência de chamadas via ENARE/COREME."
    elif sphere == "estadual":
        occ_note = (
            "1) Taxa de ocupação na rede estadual (" + city + "/" + uf + "): ocupação elevada (>90–98%) nos grandes hospitais de emergência e referência das capitais, variando de ~70% a 88% em polos do interior.\n\n"
            "2) Desistência em cascata: as listas rodam intensamente nas primeiras 4 semanas porque aprovados simultâneos em certames maiores (USP, ENARE, capitais) desistem da vaga estadual após a matrícula inicial."
        )
        sphere_context = "Acompanhamento institucional da rede estadual (" + name + "): verificar junto à COREME local e à Secretaria Estadual de Saúde a regularidade de escalas, insumos e preceptoria no serviço."
        curiosity = "Porta assistencial estratégica do SUS estadual, frequentemente concentrando os maiores volumes de trauma, urgência e internação da UF."
        highlights = "Alto volume de procedimentos e casos agudos graves desde o primeiro ano de residência."
    elif sphere == "municipal":
        occ_note = (
            "1) Ocupação municipal (" + city + "/" + uf + "): programas hospitalares municipais mantêm ocupação de ~85–95%.\n\n"
            "2) Fator de permanência em MFC: vagas de Medicina de Família e Comunidade dependem de complementação municipal de bolsa e estrutura de preceptoria nas UBS/Clínicas da Família para evitar ociosidade de ~30–50%."
        )
        sphere_context = "Acompanhamento institucional da rede municipal (" + name + "): observar condições das unidades de urgência/APS e vigência de bolsas complementares da prefeitura."
        curiosity = "Gestão municipal direta ou por autarquia/fundação pública, aproximando o residente da Atenção Primária e das portas de urgência territoriais."
        highlights = "Imersão real nas redes de atenção do município e possibilidade de complementação financeira em editais de MFC."
    elif sphere == "forcas_armadas":
        occ_note = (
            "1) Ocupação militar (" + city + "/" + uf + "): condicionada não apenas à prova teórica, mas também à aprovação em inspeção de saúde (INSPSAU) e exame de aptidão física.\n\n"
            "2) Vagas remanescentes: algumas vagas militares específicas ficam ociosas quando não há candidatos habilitados nos critérios estatutários da respectiva Força."
        )
        sphere_context = "Acompanhamento militar (" + name + "): conferir anualmente o edital específico da Força Armada (Exército, Marinha, Aeronáutica ou HFA) quanto à natureza militar ou civil das vagas."
        curiosity = "Hospitais militares mantêm carreira própria com tradições centenárias e áreas exclusivas (aeroespacial, hiperbárica, medicina operativa)."
        highlights = "Ambiente organizado, hierarquia estável e foco em medicina operacional e clínica/cirúrgica hospitalar."
    elif sphere == "sociedade_amb":
        occ_note = (
            "1) Natureza certificadora: os exames de Título de Especialista da AMB/Sociedades não possuem limite fixo de vagas R1; a aprovação ocorre por nota mínima de corte e análise curricular.\n\n"
            "2) Regulação CNRM: desde 2023, a Comissão Nacional de Residência Médica intensificou auditorias e suspendeu programas cronicamente ociosos por 2 anos ou sem preceptoria mínima."
        )
        sphere_context = "Acompanhamento regulatório (" + name + "): acompanhar publicações da CNRM no Diário Oficial da União e atualizações das diretrizes científicas das Sociedades Médicas."
        curiosity = "A CNRM fiscaliza ativamente os programas e tem cancelado credenciamentos com baixa qualidade assistencial ou ociosidade crônica."
        highlights = "Concede o Título de Especialista oficial com RQE e consolida as diretrizes cobradas nas provas."
    else:
        occ_note = (
            "1) Ocupação privada/filantrópica (" + city + "/" + uf + "): hospitais filantrópicos e privados de alta complexidade (Einstein, Sírio, Santa Casa, IMIP, HELP, HPP) atingem ~96–100% de ocupação.\n\n"
            "2) IES de graduação vs. PRM próprio: faculdades privadas voltadas prioritariamente à graduação médica não publicam série própria de Residência Médica (constam como N/D oficial até credenciamento CNRM autônomo)."
        )
        sphere_context = "Acompanhamento privado/filantrópico (" + name + "): conferir no sistema CNRM/MEC se a unidade possui PRM próprio ativo ou atua em convênio com hospitais parceiros."
        curiosity = "Ecossistema privado/filantrópico varia desde grandes centros PROADI-SUS até faculdades regionais voltadas primordialmente à graduação."
        highlights = "Verificar rigorosamente se a instituição oferece PRM próprio credenciado pela CNRM ou se atua apenas como IES de graduação."

    formatted_news = name + " (" + city + "/" + uf + "):\n\n" + quality_news + "\n\n" + sphere_context

    return {
        "id": inst_id,
        "name": name,
        "city": city,
        "uf": uf,
        "region": region,
        "sphere": sphere,
        "sphereLabel": sphere_label,
        "linkedProcessId": linked_proc_id,
        "boardKey": board_key,
        "enareStatus": enare_status,
        "generalCompetitionSummary": comp_summary,
        "vacancyOccupancyNote": occ_note,
        "profile": {
            "history": history,
            "curiosities": curiosity,
            "scientificProduction": research,
            "contact": contact,
            "highlights": highlights,
            "serviceQualityNews": formatted_news,
        },
    }


def main():
    seen = set()
    catalog = []
    for raw in PUBLIC_INSTITUTIONS + PRIVATE_INSTITUTIONS:
        entry = make_entry(raw)
        if entry["id"] in seen:
            raise ValueError("Duplicate institution id: " + entry["id"])
        seen.add(entry["id"])
        catalog.append(entry)

    header = (
        "/**\n"
        " * instituicoes_publicas_nacionais_2020_2026.js\n"
        " * Catálogo nacional integral de instituições públicas (federais, estaduais e municipais nas 27 UFs),\n"
        " * instituições privadas/filantrópicas nas 27 UFs, Forças Armadas e Sociedades Médicas/AMB.\n"
        " *\n"
        " * Gerado automaticamente por scripts/11_build_institutions_catalog.py\n"
        " * Compatível estritamente com ES2017 (Safari iOS 12+ / macOS WebKit).\n"
        " */\n"
        "(function (global) {\n"
        "  \"use strict\";\n"
        "  var R = global.StudyRoadmap;\n"
        "  if (!R || typeof R.registerResidencyObservatory !== \"function\") return;\n"
        "  var institutionsCatalog = "
    )
    footer = (
        ";\n"
        "  R.registerResidencyObservatory({\n"
        "    institutionsCatalog: institutionsCatalog\n"
        "  });\n"
        "})(window);\n"
    )
    js_body = json.dumps(catalog, ensure_ascii=False, indent=2)
    OUT_PATH.write_text(header + js_body + footer, encoding="utf-8")
    print(f"Generated {OUT_PATH} with {len(catalog)} institutions across {len(set(x['uf'] for x in catalog))} UF/BR groups.")


if __name__ == "__main__":
    main()
