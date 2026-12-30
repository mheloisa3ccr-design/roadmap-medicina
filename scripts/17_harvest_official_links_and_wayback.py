#!/usr/bin/env python3
"""
17_harvest_official_links_and_wayback.py — Colheita e verificação real de links oficiais,
guias de cursinhos (Medway, Estratégia MED, MedCof, Sétimo Ano) e capturas do Wayback Machine
para 100% dos 78 processos seletivos de Residência Médica do Observatório Nacional.

Emite:
  - roadmap_medicina/data/modules/links_oficiais_radar_editais.js (ES2017 estrito, OCP)
  - roadmap_medicina/data/bug_audits/official_links_audit.json
"""
import concurrent.futures
import datetime
import json
import os
import pathlib
import ssl
import subprocess
import urllib.error
import urllib.parse
import urllib.request

SCRIPT_DIR = pathlib.Path(__file__).resolve().parent
ROOT = SCRIPT_DIR.parent
OUT_JS = ROOT / "data" / "modules" / "links_oficiais_radar_editais.js"
OUT_AUDIT = ROOT / "data" / "bug_audits" / "official_links_audit.json"

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/132.0.0.0 Safari/537.36"

HUBS = {
    "medway_guia_hub": "https://www.medway.com.br/conteudo/editais-de-residencia-medica/",
    "medway_radar_hub": "https://www.medway.com.br/radar-concursos-e-editais/",
    "medway_home": "https://www.medway.com.br/",
    "estrategia_hub": "https://med.estrategia.com/portal/calendario-de-residencia-medica/",
    "estrategia_portal": "https://med.estrategia.com/portal/residencia-medica/",
    "medcof_hub": "https://www.medcofhub.com.br/",
    "medcof_blog": "https://www.grupomedcof.com.br/blog/",
    "setimo_ano_hub": "https://setimoano.com.br/",
    "enare_vagas": "https://enare2026.conhecimento.fgv.br/vagas/",
    "enare_home": "https://enare2026.conhecimento.fgv.br/",
}

# Registro curado de TODOS os 78 processos seletivos
# Campos: officialPortal, editalUrl (opc), vagasUrl (opc), medwaySlug (opc), medwayRadarSlug (opc),
#         radarStatus (edital_aberto|em_andamento|via_enare|previsto_2027|historico_2026),
#         modalidades (lista), notaCorteRef (opc), pesosFases (opc)
CURATED = {
    "enare_enamed": {
        "officialPortal": "https://enare2026.conhecimento.fgv.br/",
        "vagasUrl": "https://enare2026.conhecimento.fgv.br/vagas/",
        "editalUrl": "https://enare2026.conhecimento.fgv.br/",
        "medwayGuia": "https://www.medway.com.br/conteudos/residencia-medica-enare/",
        "medwayRadar": "https://www.medway.com.br/radar-concursos-e-editais/instituicao/enare",
        "radarStatus": "via_enare",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
        "pesosFases": "ENAMED / Prova Objetiva (90% ou 100% conforme edital) + Análise Curricular (até 10%)",
        "notaCorteRef": "Clínica Médica: 76–82 pts · Dermatologia/Otorrino/Oftalmo: 84–91 pts · MFC: 58–68 pts",
    },
    "sus_sp": {
        "officialPortal": "https://www.vunesp.com.br/SESA2601",
        "vagasUrl": "https://www.vunesp.com.br/SESA2601",
        "editalUrl": "https://www.vunesp.com.br/SESA2601",
        "medwayGuia": "https://www.medway.com.br/conteudos/residencia-medica-sus-sp/",
        "medwayRadar": "https://www.medway.com.br/radar-concursos-e-editais/instituicao/sus-sp",
        "radarStatus": "edital_aberto",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
        "pesosFases": "Fase única: 100% Prova Objetiva (100 questões — AD; 50 questões — R+)",
        "notaCorteRef": "1.385–1.405 vagas divulgadas · Corte varia por hospital no leilão de vagas",
    },
    "usp_sp": {
        "officialPortal": "https://www.fm.usp.br/coreme/residencia/processo-seletivo",
        "vagasUrl": "https://www.fuvest.br/residencia-medica/",
        "editalUrl": "https://www.fuvest.br/residencia-medica/",
        "medwayGuia": "https://www.medway.com.br/conteudos/residencia-medica-usp-sp/",
        "medwayRadar": "https://www.medway.com.br/radar-concursos-e-editais/instituicao/usp-sp",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
        "pesosFases": "1ª Fase Objetiva (90%) + Análise Curricular (10%)",
        "notaCorteRef": "Altamente disputada · Neurocirurgia/Dermato/Oftalmo frequentemente > 85% na 1ª fase",
    },
    "unicamp": {
        "officialPortal": "https://www.fcm.unicamp.br/ensino-extensao/residencia-medica",
        "editalUrl": "https://www.fcm.unicamp.br/ensino-extensao/residencia-medica",
        "medwayGuia": "https://www.medway.com.br/conteudos/residencia-medica-unicamp/",
        "medwayRadar": "https://www.medway.com.br/radar-concursos-e-editais/instituicao/unicamp",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
        "pesosFases": "1ª Fase Dissertativa (50%) + 2ª Fase Prática/OSCE (40%) + Currículo (10%)",
        "notaCorteRef": "Perfil dissertativo exige justificativa clínica objetiva e domínio de diretrizes brasileiras",
    },
    "unifesp": {
        "officialPortal": "https://coreme.unifesp.br/",
        "editalUrl": "https://coreme.unifesp.br/",
        "medwayGuia": "https://www.medway.com.br/conteudos/residencia-medica-unifesp/",
        "medwayRadar": "https://www.medway.com.br/radar-concursos-e-editais/instituicao/unifesp",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
        "pesosFases": "1ª Fase Objetiva (50%–60%) + 2ª Fase Prática / Entrevista & Currículo (40%–50%)",
        "notaCorteRef": "Forte tradição em especialidades clínicas, cirúrgicas e pediatria terciária",
    },
    "usp_rp": {
        "officialPortal": "https://www.hcrp.usp.br/sitecoreme/",
        "editalUrl": "https://www.hcrp.usp.br/sitecoreme/",
        "medwayGuia": "https://www.medway.com.br/conteudos/residencia-medica-usp-rp/",
        "medwayRadar": "https://www.medway.com.br/radar-concursos-e-editais/instituicao/usp-rp",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
        "pesosFases": "1ª Fase Objetiva (50%) + 2ª Fase Prática / Multimídia (40%) + Currículo (10%)",
        "notaCorteRef": "Referência em casos clínicos longos e prova prática multimídia",
    },
    "unesp": {
        "officialPortal": "https://www.fmb.unesp.br/",
        "editalUrl": "https://www.vunesp.com.br/",
        "medwayGuia": "https://www.medway.com.br/conteudos/residencia-medica-unesp/",
        "medwayRadar": "https://www.medway.com.br/radar-concursos-e-editais/instituicao/unesp",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
        "pesosFases": "1ª Fase Objetiva VUNESP (50%–90%) + Currículo / 2ª Fase (conforme edital)",
        "notaCorteRef": "Forte cobrança em clínica, emergência e pediatria baseada em casos",
    },
    "iamspe": {
        "officialPortal": "https://www.iamspe.sp.gov.br/",
        "editalUrl": "https://www.doe.sp.gov.br/",
        "medwayGuia": "https://www.medway.com.br/conteudos/residencia-medica-iamspe/",
        "medwayRadar": "https://www.medway.com.br/radar-concursos-e-editais/instituicao/iamspe",
        "radarStatus": "edital_aberto",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
        "pesosFases": "Prova Objetiva (80%–90%) + Análise Curricular (10%–20%)",
        "notaCorteRef": "Publicação oficial também acompanhada via Diário Oficial do Estado (DOE-SP)",
    },
    "santa_casa_sp": {
        "officialPortal": "https://fcmsantacasasp.edu.br/residencia-medica/",
        "editalUrl": "https://fcmsantacasasp.edu.br/residencia-medica/",
        "medwayGuia": "https://www.medway.com.br/conteudos/residencia-medica-santa-casa-sp/",
        "medwayRadar": "https://www.medway.com.br/radar-concursos-e-editais/instituicao/santa-casa-sp",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
        "pesosFases": "1ª Fase Objetiva (50%–60%) + 2ª Fase Prática / Currículo (40%–50%)",
        "notaCorteRef": "Uma das provas filantrópicas mais concorridas de São Paulo",
    },
    "famerp": {
        "officialPortal": "https://www.famerp.br/",
        "editalUrl": "https://www.vunesp.com.br/",
        "medwayGuia": "https://www.medway.com.br/conteudos/residencia-medica-famerp/",
        "medwayRadar": "https://www.medway.com.br/radar-concursos-e-editais/instituicao/famerp",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
        "pesosFases": "Prova Objetiva (80%–90%) + Análise Curricular (10%–20%)",
    },
    "famema": {
        "officialPortal": "https://www.famema.br/",
        "editalUrl": "https://www.vunesp.com.br/",
        "medwayGuia": "https://www.medway.com.br/conteudos/residencia-medica-famema/",
        "medwayRadar": "https://www.medway.com.br/radar-concursos-e-editais/instituicao/famema",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
        "pesosFases": "Prova Objetiva VUNESP + Análise Curricular",
    },
    "albert_einstein": {
        "officialPortal": "https://ensino.einstein.br/",
        "editalUrl": "https://www.vunesp.com.br/",
        "medwayGuia": "https://www.medway.com.br/conteudos/residencia-medica-albert-einstein/",
        "medwayRadar": "https://www.medway.com.br/radar-concursos-e-editais/instituicao/einstein",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
        "pesosFases": "1ª Fase Objetiva VUNESP + 2ª Fase Prática/OSCE + Entrevista/Currículo",
    },
    "sirio_libanes": {
        "officialPortal": "https://ensino.hospitalsiriolibanes.org.br/",
        "editalUrl": "https://www.vunesp.com.br/",
        "medwayGuia": "https://www.medway.com.br/conteudos/residencia-medica-sirio-libanes/",
        "medwayRadar": "https://www.medway.com.br/radar-concursos-e-editais/instituicao/sirio-libanes",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
        "pesosFases": "1ª Fase Objetiva + 2ª Fase Prática + Entrevista / Currículo",
    },
    "rede_dor_idor": {
        "officialPortal": "https://www.idor.org/",
        "editalUrl": "https://www.idor.org/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
        "pesosFases": "Prova Objetiva Econrio/IDOR + Análise Curricular / Entrevista",
    },
    "bp_beneficencia": {
        "officialPortal": "https://www.bp.org.br/",
        "radarStatus": "previsto_2027",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "accamargo": {
        "officialPortal": "https://www.accamargo.org.br/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "moinhos_de_vento": {
        "officialPortal": "https://iep.hospitalmoinhos.org.br/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "psu_mg": {
        "officialPortal": "https://www.aremg.org.br/processos-atuais",
        "vagasUrl": "https://www.aremg.org.br/processos-atuais",
        "editalUrl": "https://www.aremg.org.br/processos-atuais",
        "medwayGuia": "https://www.medway.com.br/conteudos/residencia-medica-psu-mg/",
        "medwayRadar": "https://www.medway.com.br/radar-concursos-e-editais/instituicao/psu-mg",
        "radarStatus": "edital_aberto",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
        "pesosFases": "Prova Objetiva AREMG/TRI (90%) + Análise Curricular Padronizada (10%)",
        "notaCorteRef": "1.425 vagas divulgadas no processo unificado MG (filtrar públicas no anexo)",
    },
    "amrigs": {
        "officialPortal": "https://www.amrigs.org.br/prova/",
        "vagasUrl": "https://www.amrigs.org.br/prova/",
        "editalUrl": "https://www.amrigs.org.br/prova/",
        "medwayGuia": "https://www.medway.com.br/conteudos/residencia-medica-amrigs/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
        "pesosFases": "Prova Objetiva FUNDATEC (90%) + Análise Curricular institucional (10%)",
    },
    "amp_pr": {
        "officialPortal": "https://ucamp.org.br/web/residencia-medica",
        "vagasUrl": "https://hu.uepg.br/editais-dac/",
        "editalUrl": "https://ucamp.org.br/web/residencia-medica",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
        "pesosFases": "1ª Fase Unificada AMP/UCAMP (90%) + 2ª Fase / Currículo por instituição (10%)",
    },
    "sus_ba": {
        "officialPortal": "https://www.strixeducacao.com.br/",
        "editalUrl": "https://www.saude.ba.gov.br/",
        "medwayGuia": "https://www.medway.com.br/conteudos/residencia-medica-sus-ba/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
        "pesosFases": "Prova Objetiva / Casos Clínicos Strix (90%–100%) + Currículo conforme edital",
    },
    "surce_ce": {
        "officialPortal": "https://www.esp.ce.gov.br/",
        "vagasUrl": "https://enare2026.conhecimento.fgv.br/vagas/",
        "radarStatus": "via_enare",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
        "pesosFases": "Grande parte das instituições migrou ao ENARE/ENAMED; acompanhar ESP-CE",
    },
    "ses_pe": {
        "officialPortal": "https://www.upenet.com.br/concursos/2027/27_RED_MED/",
        "vagasUrl": "https://www.upenet.com.br/concursos/2027/27_RED_MED/",
        "editalUrl": "https://www.upenet.com.br/concursos/2027/27_RED_MED/",
        "radarStatus": "edital_aberto",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
        "pesosFases": "Prova Objetiva UPENET/IAUPE (90%) + Análise Curricular (10%)",
        "notaCorteRef": "995 vagas com concorrência geral e inscritos publicados no portal UPENET",
    },
    "psu_go": {
        "officialPortal": "https://sistemas.institutoverbena.ufg.br/2027/coreme-ses/",
        "vagasUrl": "https://sistemas.institutoverbena.ufg.br/2027/coreme-ses/",
        "editalUrl": "https://sistemas.institutoverbena.ufg.br/2027/coreme-ses/",
        "radarStatus": "edital_aberto",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
        "notaCorteRef": "219 vagas da SES-GO divulgadas no Instituto Verbena/UFG",
    },
    "ses_df": {
        "officialPortal": "https://www.saude.df.gov.br/",
        "vagasUrl": "https://enare2026.conhecimento.fgv.br/vagas/",
        "radarStatus": "via_enare",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "uerj": {
        "officialPortal": "https://www.cepuerj.uerj.br/",
        "editalUrl": "https://www.residenciamedica.com.br/",
        "medwayGuia": "https://www.medway.com.br/conteudos/residencia-medica-uerj/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
        "pesosFases": "Prova Objetiva CEPUERJ (100 questões — casos clínicos e saúde coletiva)",
    },
    "ses_rj": {
        "officialPortal": "https://www.saude.rj.gov.br/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "ufrj": {
        "officialPortal": "https://residencia.ufrj.br/",
        "vagasUrl": "https://enare2026.conhecimento.fgv.br/vagas/",
        "radarStatus": "via_enare",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "hcpa_ufrgs": {
        "officialPortal": "https://www.hcpa.edu.br/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "forcas_armadas": {
        "officialPortal": "https://www.esfcex.eb.mil.br/",
        "editalUrl": "https://www.marinha.mil.br/sspm/",
        "radarStatus": "previsto_2027",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "sociedades_amb_cnrm": {
        "officialPortal": "https://amb.org.br/",
        "editalUrl": "https://www.gov.br/mec/pt-br/acesso-a-informacao/institucional/estrutura-organizacional/orgaos-singulares/secretaria-de-educacao-superior/residencia-medica",
        "radarStatus": "via_enare",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "sms_sp": {
        "officialPortal": "https://www.prefeitura.sp.gov.br/cidade/secretarias/saude/",
        "vagasUrl": "https://www.vunesp.com.br/SESA2601",
        "radarStatus": "edital_aberto",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "sms_rj": {
        "officialPortal": "https://www.rio.rj.gov.br/web/sms",
        "radarStatus": "previsto_2027",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "mario_gatti": {
        "officialPortal": "https://redemariogatti.campinas.sp.gov.br/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "fmabc_sbc": {
        "officialPortal": "https://www.fmabc.br/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "feas_curitiba": {
        "officialPortal": "https://www.feas.curitiba.pr.gov.br/",
        "radarStatus": "previsto_2027",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "odilon_behrens": {
        "officialPortal": "https://prefeitura.pbh.gov.br/hospital-metropolitano-odilon-behrens",
        "vagasUrl": "https://www.aremg.org.br/processos-atuais",
        "radarStatus": "edital_aberto",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "hmsj_joinville": {
        "officialPortal": "https://www.joinville.sc.gov.br/",
        "vagasUrl": "https://www.amrigs.org.br/prova/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "sms_florianopolis": {
        "officialPortal": "https://www.pmf.sc.gov.br/entidades/saude/",
        "radarStatus": "previsto_2027",
        "modalidades": ["Acesso Direto"],
    },
    "sms_palmas": {
        "officialPortal": "https://portal.palmas.to.gov.br/core/noticias/saude-abre-selecao-com-20-vagas-para-residencia-medica-em-medicina-de-familia-e-comunidade/",
        "vagasUrl": "https://portal.palmas.to.gov.br/",
        "radarStatus": "edital_aberto",
        "modalidades": ["Acesso Direto"],
        "notaCorteRef": "20 vagas em Medicina de Família e Comunidade (SMS/FESP Palmas)",
    },
    "fmj_jundiai": {
        "officialPortal": "https://fmj.br/",
        "editalUrl": "https://www.vunesp.com.br/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "santa_casa_bh": {
        "officialPortal": "https://santacasabh.org.br/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "santa_casa_poa": {
        "officialPortal": "https://www.santacasa.org.br/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "pequeno_principe": {
        "officialPortal": "https://pequenoprincipe.org.br/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "santa_marcelina": {
        "officialPortal": "https://santamarcelina.org/",
        "vagasUrl": "https://www.vunesp.com.br/SESA2601",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "haoc_sp": {
        "officialPortal": "https://www.hospitaloswaldocruz.org.br/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "hcor_sp": {
        "officialPortal": "https://www.hcor.com.br/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "hospital_amor_barretos": {
        "officialPortal": "https://hospitaldeamor.com.br/",
        "vagasUrl": "https://enare2026.conhecimento.fgv.br/vagas/",
        "radarStatus": "via_enare",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "puc_campinas_sp": {
        "officialPortal": "https://www.puc-campinas.edu.br/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "imip_recife": {
        "officialPortal": "https://www.imip.org.br/",
        "vagasUrl": "https://www.upenet.com.br/concursos/2027/27_RED_MED/",
        "radarStatus": "edital_aberto",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "osid_santa_izabel_ba": {
        "officialPortal": "https://www.irmadulce.org.br/",
        "vagasUrl": "https://www.strixeducacao.com.br/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "famene_pb": {
        "officialPortal": "https://www.famene.com.br/",
        "radarStatus": "previsto_2027",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "unifacisa_pedro_americo_pb": {
        "officialPortal": "https://www.unifacisa.edu.br/",
        "vagasUrl": "https://enare2026.conhecimento.fgv.br/vagas/",
        "radarStatus": "via_enare",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "sms_jp_pb": {
        "officialPortal": "https://www.joaopessoa.pb.gov.br/",
        "radarStatus": "previsto_2027",
        "modalidades": ["Acesso Direto"],
    },
    "unifip_sms_patos_pb": {
        "officialPortal": "https://www.unifip.edu.br/",
        "radarStatus": "previsto_2027",
        "modalidades": ["Acesso Direto"],
    },
    "hosp_napoleao_laureano_pb": {
        "officialPortal": "https://www.hlaureano.org.br/",
        "radarStatus": "previsto_2027",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "ses_pb_esp": {
        "officialPortal": "https://paraiba.pb.gov.br/diretas/saude",
        "vagasUrl": "https://enare2026.conhecimento.fgv.br/vagas/",
        "radarStatus": "via_enare",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "idomed_estacio_rede": {
        "officialPortal": "https://www.idomed.com.br/",
        "radarStatus": "previsto_2027",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "afya_rede_nacional": {
        "officialPortal": "https://www.afya.com.br/",
        "radarStatus": "previsto_2027",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "slmandic_sp_pe": {
        "officialPortal": "https://www.slmandic.edu.br/",
        "vagasUrl": "https://enare2026.conhecimento.fgv.br/vagas/",
        "radarStatus": "via_enare",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "pucrs_hsl_rs": {
        "officialPortal": "https://www.pucrs.br/",
        "vagasUrl": "https://www.amrigs.org.br/prova/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "passo_fundo_upf_hsvp_rs": {
        "officialPortal": "https://www.upf.br/",
        "vagasUrl": "https://www.amrigs.org.br/prova/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "unisa_sp": {
        "officialPortal": "https://www.unisa.br/",
        "radarStatus": "previsto_2027",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "sao_camilo_sp": {
        "officialPortal": "https://saocamilo-sp.br/",
        "radarStatus": "previsto_2027",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "unimes_santos_sp": {
        "officialPortal": "https://www.unimes.br/",
        "radarStatus": "previsto_2027",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "unifaj_unifadra_sp": {
        "officialPortal": "https://www.unifaj.edu.br/",
        "radarStatus": "previsto_2027",
        "modalidades": ["Acesso Direto"],
    },
    "bahiana_salvador_ba": {
        "officialPortal": "https://www.bahiana.edu.br/",
        "vagasUrl": "https://www.strixeducacao.com.br/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "imepac_zarns_rede": {
        "officialPortal": "https://imepac.edu.br/",
        "radarStatus": "previsto_2027",
        "modalidades": ["Acesso Direto"],
    },
    "uninassau_asces_ne": {
        "officialPortal": "https://www.uninassau.edu.br/",
        "radarStatus": "previsto_2027",
        "modalidades": ["Acesso Direto"],
    },
    "unit_se_pe": {
        "officialPortal": "https://www.unit.br/",
        "vagasUrl": "https://enare2026.conhecimento.fgv.br/vagas/",
        "radarStatus": "via_enare",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "unirg_gurupi_to": {
        "officialPortal": "https://www.unirg.edu.br/",
        "radarStatus": "previsto_2027",
        "modalidades": ["Acesso Direto"],
    },
    "comunitarias_sc": {
        "officialPortal": "https://www.unesc.net/",
        "vagasUrl": "https://www.amrigs.org.br/prova/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "uniceub_faciso_co": {
        "officialPortal": "https://www.uniceub.br/",
        "vagasUrl": "https://enare2026.conhecimento.fgv.br/vagas/",
        "radarStatus": "via_enare",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "santa_casa_maceio_al": {
        "officialPortal": "https://santacasademaceio.com.br/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "emescam_vitoria_es": {
        "officialPortal": "https://emescam.br/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "santa_casa_cg_ms": {
        "officialPortal": "https://www.santacasacg.org.br/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "liga_cancer_rn": {
        "officialPortal": "https://ligacontraocancer.com.br/",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
    "pucpr_curitiba_pr": {
        "officialPortal": "https://www.pucpr.br/",
        "vagasUrl": "https://ucamp.org.br/web/residencia-medica",
        "radarStatus": "em_andamento",
        "modalidades": ["Acesso Direto", "Pré-requisito (R+)"],
    },
}

STATUS_LABELS = {
    "edital_aberto": "Edital Aberto / 2027",
    "em_andamento": "Ciclo 2026/2027 em Andamento",
    "via_enare": "Adesão / Via ENARE",
    "previsto_2027": "Acompanhar Edital 2027",
    "historico_2026": "Histórico Consolidado 2020–2026",
}


def load_processes_via_node():
    js_code = (
        "const fs=require('fs'),vm=require('vm'),path=require('path');"
        "const ROOT=" + json.dumps(str(ROOT)) + ";"
        "const ctx={window:{},console};ctx.window=ctx;"
        "for(const f of ["
        "'assets/js/core/registry.js',"
        "'data/modules/observatorio_residencia_2020_2026.js',"
        "'data/modules/editais_municipais_filantropia_2020_2026.js',"
        "'data/modules/ies_privadas_expansao_nacional_2020_2026.js',"
        "'data/modules/instituicoes_publicas_nacionais_2020_2026.js'"
        "]){vm.runInNewContext(fs.readFileSync(path.join(ROOT,f),'utf8'),ctx);}"
        "const obs=ctx.window.StudyRoadmap.getResidencyObservatory();"
        "console.log(JSON.stringify(obs.processes||[]));"
    )
    out = subprocess.check_output(["node", "-e", js_code], text=True, encoding="utf-8")
    return json.loads(out)


def probe_url(url):
    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "text/html,application/xhtml+xml,*/*;q=0.8"})
    try:
        with urllib.request.urlopen(req, timeout=8, context=ctx) as resp:
            return {"url": url, "status": int(resp.status), "finalUrl": str(resp.geturl()), "ok": 200 <= int(resp.status) < 400}
    except urllib.error.HTTPError as exc:
        code = int(exc.code)
        return {"url": url, "status": code, "finalUrl": url, "ok": False}
    except Exception as exc:
        return {"url": url, "status": 0, "error": str(exc)[:90], "finalUrl": url, "ok": False}


def query_wayback(url):
    api = "https://archive.org/wayback/available?url=" + urllib.parse.quote(url, safe="")
    req = urllib.request.Request(api, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=8) as resp:
            data = json.loads(resp.read().decode("utf-8", errors="ignore"))
            closest = (data.get("archived_snapshots") or {}).get("closest") or {}
            if closest.get("available") and closest.get("url"):
                ts = str(closest.get("timestamp") or "")
                fmt_ts = ""
                if len(ts) >= 8:
                    fmt_ts = f"{ts[0:4]}-{ts[4:6]}-{ts[6:8]}"
                return {
                    "url": url,
                    "available": True,
                    "snapshotUrl": str(closest["url"]).replace("http://", "https://"),
                    "timestamp": fmt_ts,
                }
    except Exception:
        pass
    return {"url": url, "available": False, "snapshotUrl": "", "timestamp": ""}


def build_cronograma(status_key):
    if status_key == "edital_aberto":
        return [
            {"step": "Edital", "state": "done", "desc": "Publicado / Retificações"},
            {"step": "Inscrições", "state": "active", "desc": "Janela aberta / recente"},
            {"step": "1ª Fase", "state": "next", "desc": "Prova objetiva"},
            {"step": "2ª Fase", "state": "next", "desc": "Currículo / Prática"},
            {"step": "Resultado", "state": "next", "desc": "Notas e recursos"},
            {"step": "Matrícula", "state": "next", "desc": "Convocação oficial"},
        ]
    if status_key == "em_andamento":
        return [
            {"step": "Edital", "state": "done", "desc": "Publicado 2026/2027"},
            {"step": "Inscrições", "state": "done", "desc": "Concluídas no ciclo"},
            {"step": "1ª Fase", "state": "done", "desc": "Realizada / Gabarito"},
            {"step": "2ª Fase", "state": "active", "desc": "Currículo / Prática / Recursos"},
            {"step": "Resultado", "state": "next", "desc": "Classificação final"},
            {"step": "Matrícula", "state": "next", "desc": "1ª e 2ª chamadas"},
        ]
    if status_key == "via_enare":
        return [
            {"step": "Adesão", "state": "done", "desc": "Mapa ENARE / FGV"},
            {"step": "Inscrições", "state": "done", "desc": "Portal nacional"},
            {"step": "Prova", "state": "done", "desc": "ENAMED / FGV"},
            {"step": "Escolha", "state": "active", "desc": "Análise / Alocação"},
            {"step": "Resultado", "state": "next", "desc": "Listas por instituição"},
            {"step": "Matrícula", "state": "next", "desc": "Na COREME local"},
        ]
    return [
        {"step": "Edital", "state": "active", "desc": "Monitorar publicação"},
        {"step": "Inscrições", "state": "next", "desc": "Confirmar no portal"},
        {"step": "1ª Fase", "state": "next", "desc": "Data a confirmar"},
        {"step": "2ª Fase", "state": "next", "desc": "Conforme edital"},
        {"step": "Resultado", "state": "next", "desc": "Diário Oficial / Site"},
        {"step": "Matrícula", "state": "next", "desc": "Entrega COREME"},
    ]


def main():
    procs = load_processes_via_node()
    print(f"Loaded {len(procs)} processes.")

    missing = [p["id"] for p in procs if p["id"] not in CURATED]
    if missing:
        raise RuntimeError(f"Missing CURATED entries for process IDs: {missing}")

    # Collect unique URLs to probe
    unique_urls = set()
    for pid, meta in CURATED.items():
        for k in ("officialPortal", "vagasUrl", "editalUrl", "medwayGuia", "medwayRadar"):
            u = meta.get(k)
            if u:
                unique_urls.add(u)
    for u in HUBS.values():
        unique_urls.add(u)

    print(f"Probing {len(unique_urls)} unique URLs live...")
    probe_results = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=12) as ex:
        fut_map = {ex.submit(probe_url, u): u for u in sorted(unique_urls)}
        for fut in concurrent.futures.as_completed(fut_map):
            res = fut.result()
            probe_results[res["url"]] = res

    online_count = sum(1 for r in probe_results.values() if r["ok"])
    waf_count = sum(1 for r in probe_results.values() if r["status"] in (401, 403, 405, 429))
    dead_count = sum(1 for r in probe_results.values() if not r["ok"] and r["status"] not in (401, 403, 405, 429))
    print(f"HTTP probe done: {online_count} OK, {waf_count} WAF/403, {dead_count} offline/404/timeout")

    # Determine verified fallback hubs for cursinhos
    def best_hub(*cands):
        for c in cands:
            if probe_results.get(c, {}).get("ok"):
                return c
        return cands[-1]

    medway_guia_fallback = best_hub(HUBS["medway_guia_hub"], HUBS["medway_home"])
    medway_radar_fallback = best_hub(HUBS["medway_radar_hub"], HUBS["medway_home"])
    estrategia_fallback = best_hub(HUBS["estrategia_hub"], HUBS["estrategia_portal"])
    medcof_fallback = best_hub(HUBS["medcof_hub"], HUBS["medcof_blog"])
    setimo_fallback = best_hub(HUBS["setimo_ano_hub"])

    # Query Wayback Machine Availability API for official portals (polite concurrency)
    official_urls = sorted({CURATED[pid]["officialPortal"] for pid in CURATED})
    print(f"Querying Wayback Machine API for {len(official_urls)} official portals...")
    wb_results = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
        fut_map = {ex.submit(query_wayback, u): u for u in official_urls}
        for fut in concurrent.futures.as_completed(fut_map):
            res = fut.result()
            wb_results[res["url"]] = res

    wb_hits = sum(1 for r in wb_results.values() if r["available"])
    print(f"Wayback hits: {wb_hits}/{len(official_urls)} official portals have archived snapshots")

    by_process = {}
    today = datetime.date.today().isoformat()
    verified_online_procs = 0
    waf_procs = 0
    wayback_needed_procs = 0

    for p in procs:
        pid = p["id"]
        meta = CURATED[pid]
        portal = meta["officialPortal"]
        p_res = probe_results.get(portal, {"status": 0, "ok": False})
        status_code = p_res.get("status", 0)
        if p_res.get("ok"):
            v_status = "verificado_online"
            verified_online_procs += 1
        elif status_code in (401, 403, 405, 429):
            v_status = "protegido_waf"
            waf_procs += 1
        else:
            v_status = "indisponivel_usar_wayback"
            wayback_needed_procs += 1

        vagas_url = meta.get("vagasUrl") or (HUBS["enare_vagas"] if meta["radarStatus"] == "via_enare" else portal)
        edital_url = meta.get("editalUrl") or portal

        mw_guia_cand = meta.get("medwayGuia")
        mw_guia_ok = bool(mw_guia_cand and probe_results.get(mw_guia_cand, {}).get("ok"))
        mw_guia = mw_guia_cand if mw_guia_ok else medway_guia_fallback

        mw_radar_cand = meta.get("medwayRadar")
        mw_radar_ok = bool(mw_radar_cand and probe_results.get(mw_radar_cand, {}).get("ok"))
        mw_radar = mw_radar_cand if mw_radar_ok else medway_radar_fallback

        wb = wb_results.get(portal, {"available": False, "snapshotUrl": "", "timestamp": ""})
        wb_timeline = "https://web.archive.org/web/*/" + portal
        wb_years = {}
        for yr in range(2020, 2027):
            wb_years[str(yr)] = f"https://web.archive.org/web/{yr}*/{portal}"

        r_status = meta["radarStatus"]
        by_process[pid] = {
            "processId": pid,
            "officialPortal": portal,
            "vagasUrl": vagas_url,
            "editalUrl": edital_url,
            "httpStatus": status_code,
            "verificationStatus": v_status,
            "lastChecked": today,
            "waybackSnapshotUrl": wb["snapshotUrl"],
            "waybackTimestamp": wb["timestamp"],
            "waybackTimelineUrl": wb_timeline,
            "waybackYears": wb_years,
            "cursinhos": {
                "medwayGuia": mw_guia,
                "medwayGuiaIsDirect": mw_guia_ok,
                "medwayRadar": mw_radar,
                "medwayRadarIsDirect": mw_radar_ok,
                "estrategiaMed": estrategia_fallback,
                "medcof": medcof_fallback,
                "setimoAno": setimo_fallback,
            },
            "radarStatus": r_status,
            "radarStatusLabel": STATUS_LABELS.get(r_status, "Acompanhar Edital"),
            "radarCronograma": build_cronograma(r_status),
            "modalidades": meta.get("modalidades") or ["Acesso Direto", "Pré-requisito (R+)"],
            "guiaResumo": {
                "comoFunciona": f"{p.get('modeloProva', 'Prova objetiva conforme edital oficial.')} 2ª fase: {p.get('segundaFase', 'Conforme edital vigente.')}",
                "pesosFases": meta.get("pesosFases") or f"Banca atual: {p.get('bancaAtual', 'COREME / Banca oficial')}. Confira pesos exatos de 1ª fase, prova prática e currículo no anexo do edital.",
                "notaCorteRef": meta.get("notaCorteRef") or f"Última referência: {p.get('vagasRecentes', 'N/D')} · Concorrência: {p.get('concorrenciaRecente', 'N/D')} · Ocupação: {p.get('ocupacaoResumo', 'N/D')}.",
                "estrategiaProva": p.get("tendenciaQuestoes") or "Priorize provas antigas (2020–2026) da banca e diretrizes brasileiras atualizadas (SBC, SBPT, SBD, KDIGO, MS).",
            },
        }

    payload = {
        "meta": {
            "generatedDate": today,
            "totalProcesses": len(by_process),
            "verifiedOnlineCount": verified_online_procs,
            "wafProtectedCount": waf_procs,
            "waybackFallbackCount": wayback_needed_procs,
            "waybackSnapshotsFound": wb_hits,
            "enareUnifiedMapUrl": HUBS["enare_vagas"],
            "cursinhoHubs": {
                "medwayGuia": medway_guia_fallback,
                "medwayRadar": medway_radar_fallback,
                "estrategiaMed": estrategia_fallback,
                "medcof": medcof_fallback,
                "setimoAno": setimo_fallback,
            },
        },
        "byProcessId": by_process,
    }

    OUT_AUDIT.parent.mkdir(parents=True, exist_ok=True)
    OUT_AUDIT.write_text(json.dumps({"meta": payload["meta"], "probes": probe_results, "waybackHits": wb_hits}, ensure_ascii=False, indent=2), encoding="utf-8")

    js_lines = [
        "// Auto-generated by scripts/17_harvest_official_links_and_wayback.py (ES2017 strict)",
        "(function (global) {",
        '  "use strict";',
        "  var R = global.StudyRoadmap;",
        '  if (!R || typeof R.registerResidencyObservatory !== "function") return;',
        "  R.registerResidencyObservatory({ officialLinksAndRadar: " + json.dumps(payload, ensure_ascii=False, indent=2) + " });",
        "})(window);",
        "",
    ]
    OUT_JS.write_text("\n".join(js_lines), encoding="utf-8")
    print(f"Wrote {OUT_JS} ({OUT_JS.stat().st_size} bytes) and {OUT_AUDIT}")
    print(json.dumps(payload["meta"], ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
