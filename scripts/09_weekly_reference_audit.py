#!/usr/bin/env python3
"""
09_weekly_reference_audit.py
Auditoria semanal automatizada das referências médicas (PubMed, Europe PMC Open Access,
SciELO/OpenAlex Brasil, Ministério da Saúde / CONITEC / DATASUS e cabeçalhos públicos do UpToDate).

Não utiliza Sci-Hub e não contorna paywalls.
Gera:
  - roadmap_medicina/data/weekly_audits/latest_scan.json
  - roadmap_medicina/data/weekly_audits/YYYY-MM-DD.md (relatório Antes vs. Depois)
  - roadmap_medicina/data/modules/changelog_atualizacoes_semanais.js (módulo ES2017 para o site)
"""

from __future__ import annotations

import argparse
import concurrent.futures
import datetime as dt
import html
import json
import re
import ssl
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
AUDIT_DIR = BASE_DIR / "data" / "weekly_audits"
CHANGELOG_JSON = AUDIT_DIR / "changelog_data.json"
LATEST_SCAN_JSON = AUDIT_DIR / "latest_scan.json"
RESIDENCY_LIVE_JSON = AUDIT_DIR / "residency_editais_live.json"
REFS_MODULE = BASE_DIR / "data" / "modules" / "referencias_bases_atualizadas.js"
OUT_JS_MODULE = BASE_DIR / "data" / "modules" / "changelog_atualizacoes_semanais.js"
OUT_RESIDENCY_LIVE_JS = BASE_DIR / "data" / "modules" / "editais_residencia_live_updates.js"

USER_AGENT = "RoadmapMedicinaAudit/1.0 (+https://mheloisa3ccr-design.github.io/roadmap-medicina/)"

PUBMED_QUERIES = [
    ("cardiologia", '("hypertension"[Title] OR "heart failure"[Title] OR "acute coronary"[Title]) AND ("guideline"[Publication Type] OR "practice guideline"[Publication Type] OR "consensus"[Title]) AND ("2024/01/01"[PDAT] : "3000"[PDAT])'),
    ("pneumologia", '("asthma"[Title] OR "chronic obstructive pulmonary disease"[Title] OR "community-acquired pneumonia"[Title] OR "tuberculosis"[Title]) AND ("guideline"[Publication Type] OR "practice guideline"[Publication Type] OR "report"[Title]) AND ("2024/01/01"[PDAT] : "3000"[PDAT])'),
    ("endocrinologia", '("diabetes"[Title] OR "diabetic ketoacidosis"[Title] OR "thyroid"[Title] OR "obesity"[Title]) AND ("guideline"[Publication Type] OR "standards of care"[Title] OR "consensus"[Title]) AND ("2024/01/01"[PDAT] : "3000"[PDAT])'),
    ("nefrologia", '("chronic kidney disease"[Title] OR "acute kidney injury"[Title] OR "hyponatremia"[Title] OR "hemodialysis"[Title]) AND ("guideline"[Publication Type] OR "practice guideline"[Publication Type] OR "KDIGO"[Title]) AND ("2024/01/01"[PDAT] : "3000"[PDAT])'),
]

EUROPE_PMC_QUERIES = [
    ("cardiologia", '(TITLE:"heart failure" OR TITLE:"hypertension" OR TITLE:"coronary syndrome") AND (TITLE:"guideline" OR TITLE:"consensus") AND OPEN_ACCESS:y AND PUB_YEAR:[2024 TO 2026]'),
    ("pneumologia", '(TITLE:"asthma" OR TITLE:"COPD" OR TITLE:"pneumonia" OR TITLE:"tuberculosis") AND (TITLE:"guideline" OR TITLE:"GINA" OR TITLE:"GOLD") AND OPEN_ACCESS:y AND PUB_YEAR:[2024 TO 2026]'),
    ("endocrinologia", '(TITLE:"diabetes" OR TITLE:"thyroid" OR TITLE:"obesity") AND (TITLE:"guideline" OR TITLE:"consensus" OR TITLE:"standards of care") AND OPEN_ACCESS:y AND PUB_YEAR:[2024 TO 2026]'),
    ("nefrologia", '(TITLE:"chronic kidney disease" OR TITLE:"acute kidney injury" OR TITLE:"hyponatremia") AND (TITLE:"guideline" OR TITLE:"KDIGO") AND OPEN_ACCESS:y AND PUB_YEAR:[2024 TO 2026]'),
]

OPENALEX_SCIELO_QUERIES = [
    ("cardiologia", "arquivos brasileiros de cardiologia guideline hipertensao insuficiencia cardiaca"),
    ("pneumologia", "jornal brasileiro de pneumologia asma dpoc pneumonia tuberculose"),
    ("endocrinologia", "archives of endocrinology and metabolism diabetes tireoide obesidade"),
    ("nefrologia", "brazilian journal of nephrology doenca renal cronica lesao renal aguda"),
]

MS_DATASUS_URLS = [
    ("MS / CONITEC PCDTs", "https://www.gov.br/conitec/pt-br/assuntos/avaliacao-de-tecnologias-em-saude/protocolos-clinicos-e-diretrizes-terapeuticas"),
    ("MS / Vigitel", "https://www.gov.br/saude/pt-br/composicao/svsa/inqueritos-de-saude/vigitel"),
    ("DATASUS TABNET", "https://datasus.saude.gov.br/informacoes-de-saude-tabnet/"),
]

UPTODATE_WHATS_NEW_URLS = [
    ("cardiologia", "https://www.uptodate.com/contents/whats-new-in-cardiovascular-medicine"),
    ("pneumologia", "https://www.uptodate.com/contents/whats-new-in-pulmonary-and-critical-care-medicine"),
    ("endocrinologia", "https://www.uptodate.com/contents/whats-new-in-endocrinology-and-diabetes-mellitus"),
    ("nefrologia", "https://www.uptodate.com/contents/whats-new-in-nephrology-and-hypertension"),
]

RESIDENCY_OFFICIAL_PORTALS = [
    # --- 6 PROCESSOS NACIONAIS & UNIFICADOS (2026/2027) ---
    {
        "id": "portal_enare_2026_fgv",
        "name": "ENARE 2026/2027 (FGV)",
        "processId": "enare",
        "uf": "Nacional",
        "sphere": "federal",
        "url": "https://enare2026.conhecimento.fgv.br/",
        "fallbackUrl": "https://enare.ebserh.gov.br/",
    },
    {
        "id": "portal_cnrm_mec",
        "name": "CNRM / MEC",
        "processId": "enare",
        "uf": "Nacional",
        "sphere": "federal",
        "url": "https://www.gov.br/mec/pt-br/acesso-a-informacao/institucional/estrutura-organizacional/orgaos-especificos-singulares/secretaria-de-educacao-superior/residencia-medica",
    },
    {
        "id": "portal_aremg",
        "name": "PSU-MG 2027 (AREMG)",
        "processId": "psu_mg",
        "uf": "MG",
        "sphere": "estadual",
        "url": "https://www.aremg.org.br/processos-atuais",
        "fallbackUrl": "https://www.aremg.org.br/",
    },
    {
        "id": "portal_psu_go_2027",
        "name": "PSU-GO 2027 (Verbena/UFG)",
        "processId": "psu_go",
        "uf": "GO",
        "sphere": "estadual",
        "url": "https://sistemas.institutoverbena.ufg.br/2027/coreme-ses/",
    },
    {
        "id": "portal_iaupe",
        "name": "SUS-PE 2027 (UPENET/IAUPE)",
        "processId": "ses_pe",
        "uf": "PE",
        "sphere": "estadual",
        "url": "https://www.upenet.com.br/concursos/2027/27_RED_MED/",
        "fallbackUrl": "https://www.upenet.com.br/",
    },
    {
        "id": "portal_psu_pa_2027",
        "name": "PSU-PA 2027 (PROSEL/UEPA)",
        "processId": "psu_pa",
        "uf": "PA",
        "sphere": "estadual",
        "url": "https://prosel.uepa.br/rm2027/",
    },
    {
        "id": "portal_psu_al_2027",
        "name": "PSU-AL 2027 (Strix Educação)",
        "processId": "psu_al",
        "uf": "AL",
        "sphere": "estadual",
        "url": "https://strixeducacao.com.br/evento/alaem-processo-seletivo-unificado-de-residencia-medica-alagoas-2027/",
    },
    # --- REGIÃO NORTE ---
    {
        "id": "portal_palmas_mfc_2027",
        "name": "SMS Palmas-TO (MFC 2027)",
        "processId": "sms_palmas",
        "uf": "TO",
        "sphere": "municipal",
        "url": "https://portal.palmas.to.gov.br/core/noticias/saude-abre-selecao-com-20-vagas-para-residencia-medica-em-medicina-de-familia-e-comunidade/",
    },
    # --- REGIÃO NORDESTE ---
    {
        "id": "portal_sesab_ba",
        "name": "SESAB / SUS-BA",
        "processId": "sus_ba",
        "uf": "BA",
        "sphere": "estadual",
        "url": "https://www.saude.ba.gov.br/",
    },
    {
        "id": "portal_esp_ce",
        "name": "ESP-CE (Ceará)",
        "processId": "psu_ce",
        "uf": "CE",
        "sphere": "estadual",
        "url": "https://www.esp.ce.gov.br/",
    },
    {
        "id": "portal_surce",
        "name": "SURCE / UFC-CE",
        "processId": "psu_ce",
        "uf": "CE",
        "sphere": "estadual",
        "url": "https://www.resmedceara.ufc.br/",
    },
    {
        "id": "portal_ufpb_coreme",
        "name": "COREME / UFPB (PB)",
        "processId": "ufpb_pb",
        "uf": "PB",
        "sphere": "federal",
        "url": "https://www.ccm.ufpb.br/residencia/",
    },
    {
        "id": "portal_ufcg_pb",
        "name": "UFCG (PB)",
        "processId": "ufcg_pb",
        "uf": "PB",
        "sphere": "federal",
        "url": "https://www.ufcg.edu.br/",
    },
    {
        "id": "portal_ufpe_coreme",
        "name": "COREME / UFPE (PE)",
        "processId": "ufpe_pe",
        "uf": "PE",
        "sphere": "federal",
        "url": "https://agencia.ufpe.br/cursos/residencias",
    },
    {
        "id": "portal_upe_pe",
        "name": "UPE (PE)",
        "processId": "ses_pe",
        "uf": "PE",
        "sphere": "estadual",
        "url": "https://www.upe.br/",
    },
    {
        "id": "portal_ufpi_pi",
        "name": "UFPI (PI)",
        "processId": "ufpi_pi",
        "uf": "PI",
        "sphere": "federal",
        "url": "https://www.ufpi.br/",
    },
    {
        "id": "portal_funcitern_uern_2027",
        "name": "FUNCITERN / COREME UERN 2027",
        "processId": "uern_rn",
        "uf": "RN",
        "sphere": "estadual",
        "url": "https://www.funcitern.org.br/selecaocoreme",
    },
    {
        "id": "portal_ufrn_rn",
        "name": "UFRN (RN)",
        "processId": "ufrn_rn",
        "uf": "RN",
        "sphere": "federal",
        "url": "https://www.ufrn.br/",
    },
    {
        "id": "portal_ufs_se",
        "name": "UFS (SE)",
        "processId": "ufs_se",
        "uf": "SE",
        "sphere": "federal",
        "url": "https://www.ufs.br/",
    },
    # --- REGIÃO CENTRO-OESTE ---
    {
        "id": "portal_ses_df",
        "name": "SES-DF (Distrito Federal)",
        "processId": "ses_df",
        "uf": "DF",
        "sphere": "estadual",
        "url": "https://www.saude.df.gov.br/",
    },
    {
        "id": "portal_ufmt_mt",
        "name": "UFMT (MT)",
        "processId": "ufmt_mt",
        "uf": "MT",
        "sphere": "federal",
        "url": "https://www.ufmt.br/",
    },
    {
        "id": "portal_ufms_ms",
        "name": "UFMS (MS)",
        "processId": "ufms_ms",
        "uf": "MS",
        "sphere": "federal",
        "url": "https://www.ufms.br/",
    },
    # --- REGIÃO SUDESTE ---
    {
        "id": "portal_sesa_es",
        "name": "SESA-ES (Espírito Santo)",
        "processId": "sesa_es",
        "uf": "ES",
        "sphere": "estadual",
        "url": "https://saude.es.gov.br/",
    },
    {
        "id": "portal_santacasa_jf_2027",
        "name": "Santa Casa JF (PSU-MG 2027)",
        "processId": "psu_mg",
        "uf": "MG",
        "sphere": "privado",
        "url": "https://www.santacasajf.org.br/edital-psu-2027-programas-de-residencia-medica/",
    },
    {
        "id": "portal_risoleta_mg_2027",
        "name": "Hospital Risoleta Neves 2027",
        "processId": "psu_mg",
        "uf": "MG",
        "sphere": "estadual",
        "url": "https://www.hrtn.fundep.ufmg.br/detalhe-da-materia/info/26312/oportunidade-faca-sua-residencia-medica-no-risoleta-em-2027/",
    },
    {
        "id": "portal_uerj_2027",
        "name": "UERJ Edital 15/2026 (2027 PDF)",
        "processId": "uerj",
        "uf": "RJ",
        "sphere": "estadual",
        "url": "https://www.residenciamedica.com.br/wp-content/uploads/editais/2027/uerj-2027-edital-152026-acesso-direto-41627dc9.pdf",
    },
    {
        "id": "portal_ufrj_rj",
        "name": "UFRJ Residência Médica",
        "processId": "ufrj",
        "uf": "RJ",
        "sphere": "federal",
        "url": "https://residencia.ufrj.br/",
    },
    {
        "id": "portal_vunesp",
        "name": "SUS-SP 2027 (VUNESP SESA2601)",
        "processId": "sus_sp",
        "uf": "SP",
        "sphere": "estadual",
        "url": "https://www.vunesp.com.br/SESA2601",
        "fallbackUrl": "https://www.vunesp.com.br/",
    },
    {
        "id": "portal_fuvest_usp",
        "name": "FUVEST / USP-SP",
        "processId": "usp_sp",
        "uf": "SP",
        "sphere": "estadual",
        "url": "https://www.fuvest.br/residencia-medica/",
    },
    {
        "id": "portal_fmusp_2027",
        "name": "USP / FMUSP COREME 2027",
        "processId": "usp_sp",
        "uf": "SP",
        "sphere": "estadual",
        "url": "https://www.fm.usp.br/coreme/residencia/processo-seletivo",
    },
    {
        "id": "portal_fmusp_updates_2027",
        "name": "FMUSP Atualizações 2027",
        "processId": "usp_sp",
        "uf": "SP",
        "sphere": "estadual",
        "url": "https://fm.usp.br/coreme/destaques/atualizacoes-processo-seletivo-de-residencia-medica-2027",
    },
    {
        "id": "portal_iamspe_2027",
        "name": "IAMSPE 2027 (DOE-SP CEDEP 02/2026)",
        "processId": "iamspe",
        "uf": "SP",
        "sphere": "estadual",
        "url": "https://www.doe.sp.gov.br/executivo/secretaria-de-gestao-e-governo-digital/edital-de-abertura-de-inscricoes-cedep-n-02-2026-processo-seletivo-para-preenchimento-de-vagas-do-programa-de-residencia-medica-2027-2026100213271462179095",
    },
    {
        "id": "portal_unifesp",
        "name": "UNIFESP COREME",
        "processId": "unifesp",
        "uf": "SP",
        "sphere": "federal",
        "url": "https://coreme.unifesp.br/",
    },
    {
        "id": "portal_unicamp",
        "name": "UNICAMP COREME",
        "processId": "unicamp",
        "uf": "SP",
        "sphere": "estadual",
        "url": "https://www.fcm.unicamp.br/ensino-extensao/residencias-em-saude/residencia-medica",
    },
    {
        "id": "portal_einstein",
        "name": "Albert Einstein",
        "processId": "albert_einstein",
        "uf": "SP",
        "sphere": "privado",
        "url": "https://ensino.einstein.br/residencia-medica",
    },
    {
        "id": "portal_sirio",
        "name": "Sírio-Libanês",
        "processId": "sirio_libanes",
        "uf": "SP",
        "sphere": "privado",
        "url": "https://iep.hospitalsiriolibanes.org.br/",
    },
    {
        "id": "portal_sms_sp",
        "name": "SMS-SP / COREME",
        "processId": "sms_sp_sus",
        "uf": "SP",
        "sphere": "municipal",
        "url": "https://www.prefeitura.sp.gov.br/cidade/secretarias/saude/ems/",
    },
    # --- REGIÃO SUL ---
    {
        "id": "portal_ufpr_nc_2027",
        "name": "UFPR NC (Residências 2026/2027)",
        "processId": "ufpr_pr",
        "uf": "PR",
        "sphere": "federal",
        "url": "https://app.nc.ufpr.br/concursos_institucionais/residencias/2027/curriculum_entrada.php",
    },
    {
        "id": "portal_uepg_2027",
        "name": "UEPG 2027 (Editais & c/v)",
        "processId": "uepg_pr",
        "uf": "PR",
        "sphere": "estadual",
        "url": "https://hu.uepg.br/editais-dac/",
    },
    {
        "id": "portal_amp",
        "name": "AMP-PR 2027 (UCAMP/AMP)",
        "processId": "amp_pr",
        "uf": "PR",
        "sphere": "privado",
        "url": "https://ucamp.org.br/web/residencia-medica",
        "fallbackUrl": "https://www.amp.org.br/",
    },
    {
        "id": "portal_amrigs",
        "name": "AMRIGS 2027 (RS/SC/MS)",
        "processId": "amrigs",
        "uf": "RS",
        "sphere": "privado",
        "url": "https://www.amrigs.org.br/prova/",
        "fallbackUrl": "https://www.amrigs.org.br/",
    },
    {
        "id": "portal_uffs_2027",
        "name": "UFFS 2027 (via AMRIGS)",
        "processId": "uffs_rs",
        "uf": "RS",
        "sphere": "federal",
        "url": "https://site-prod.uffs.edu.br/uffs/processo-seletivo-2027/amrigs",
    },
    {
        "id": "portal_hcpa",
        "name": "HCPA / UFRGS",
        "processId": "hcpa_ufrgs",
        "uf": "RS",
        "sphere": "federal",
        "url": "https://www.hcpa.edu.br/ensino/residencias/residencia-medica",
    },
    {
        "id": "portal_ufsc_2027",
        "name": "UFSC 2027 (Classif. Preliminar)",
        "processId": "ufsc_sc",
        "uf": "SC",
        "sphere": "federal",
        "url": "https://residenciamedica.ufsc.br/",
    },
]

EDITAL_KW_RE = re.compile(
    r"(edital|resid[eê]ncia|processo\s+seletivo|inscri[cç][aãõ]|convoca[cç][aãõ]|gabarito|resultado|enare|enamed|2026|2027)",
    re.I,
)


def http_get_text(url: str, timeout: int = 12) -> tuple[int, str]:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "application/json,text/html,*/*"})
    ctx = ssl.create_default_context()
    with urllib.request.urlopen(req, timeout=timeout, context=ctx) as resp:
        raw = resp.read(300000)
        charset = resp.headers.get_content_charset() or ""
        if not charset:
            m_cs = re.search(rb"charset\s*=\s*['\"]?([a-zA-Z0-9_-]+)", raw[:4096], re.I)
            if m_cs:
                charset = m_cs.group(1).decode("ascii", errors="ignore")
        if charset:
            try:
                return resp.status, raw.decode(charset, errors="replace")
            except LookupError:
                pass
        try:
            return resp.status, raw.decode("utf-8", errors="strict")
        except UnicodeDecodeError:
            return resp.status, raw.decode("cp1252", errors="replace")


def load_known_pmids() -> set[str]:
    if not REFS_MODULE.exists():
        return set()
    txt = REFS_MODULE.read_text(encoding="utf-8", errors="ignore")
    return set(re.findall(r"\bPMID:\s*(\d+)", txt))


def scan_pubmed(known_pmids: set[str]) -> dict:
    source_status = {"source": "PubMed / MEDLINE", "status": "ok", "checkedQueries": 0, "itemsFound": 0, "error": ""}
    candidates = []
    seen_pmids = set()
    for area_id, term in PUBMED_QUERIES:
        try:
            esearch = (
                "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?"
                + urllib.parse.urlencode({"db": "pubmed", "term": term, "retmax": "4", "sort": "pub date", "retmode": "json"})
            )
            _, body = http_get_text(esearch, timeout=12)
            data = json.loads(body)
            id_list = data.get("esearchresult", {}).get("idlist", [])
            source_status["checkedQueries"] += 1
            if not id_list:
                continue
            esummary = (
                "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?"
                + urllib.parse.urlencode({"db": "pubmed", "id": ",".join(id_list), "retmode": "json"})
            )
            _, sum_body = http_get_text(esummary, timeout=12)
            sum_data = json.loads(sum_body).get("result", {})
            for pmid in id_list:
                rec = sum_data.get(str(pmid))
                if not isinstance(rec, dict) or str(pmid) in seen_pmids:
                    continue
                seen_pmids.add(str(pmid))
                source_status["itemsFound"] += 1
                candidates.append({
                    "source": "PubMed",
                    "areaId": area_id,
                    "id": f"PMID:{pmid}",
                    "alreadyIndexed": str(pmid) in known_pmids,
                    "title": html.unescape(str(rec.get("title", "")).strip()),
                    "journal": str(rec.get("source", "")).strip(),
                    "pubDate": str(rec.get("pubdate", "")).strip(),
                    "url": f"https://pubmed.ncbi.nlm.nih.gov/{pmid}/",
                })
        except Exception as exc:
            source_status["status"] = "partial"
            source_status["error"] = str(exc)[:180]
    return {"meta": source_status, "candidates": candidates}


def scan_europe_pmc(known_pmids: set[str]) -> dict:
    source_status = {"source": "Europe PMC (Open Access)", "status": "ok", "checkedQueries": 0, "itemsFound": 0, "error": ""}
    candidates = []
    seen = set()
    for area_id, q in EUROPE_PMC_QUERIES:
        try:
            url = (
                "https://www.ebi.ac.uk/europepmc/webservices/rest/search?"
                + urllib.parse.urlencode({"query": q, "resultType": "lite", "pageSize": "3", "sort": "P_PDATE_D desc", "format": "json"})
            )
            _, body = http_get_text(url, timeout=12)
            results = json.loads(body).get("resultList", {}).get("result", [])
            source_status["checkedQueries"] += 1
            for item in results:
                pmid = str(item.get("pmid", "")).strip()
                pmcid = str(item.get("pmcid", "")).strip()
                key = pmid or pmcid or str(item.get("id", ""))
                if not key or key in seen:
                    continue
                seen.add(key)
                source_status["itemsFound"] += 1
                ref_url = f"https://europepmc.org/article/MED/{pmid}" if pmid else (f"https://europepmc.org/article/PMC/{pmcid}" if pmcid else "https://europepmc.org/")
                candidates.append({
                    "source": "Europe PMC (Open Access)",
                    "areaId": area_id,
                    "id": f"PMCID:{pmcid}" if pmcid else (f"PMID:{pmid}" if pmid else key),
                    "alreadyIndexed": bool(pmid and pmid in known_pmids),
                    "title": html.unescape(str(item.get("title", "")).strip()),
                    "journal": str(item.get("journalTitle", "")).strip(),
                    "pubDate": str(item.get("firstPublicationDate", item.get("pubYear", ""))).strip(),
                    "url": ref_url,
                })
        except Exception as exc:
            source_status["status"] = "partial"
            source_status["error"] = str(exc)[:180]
    return {"meta": source_status, "candidates": candidates}


def scan_scielo_openalex() -> dict:
    source_status = {"source": "SciELO / OpenAlex (Periódicos BR)", "status": "ok", "checkedQueries": 0, "itemsFound": 0, "error": ""}
    candidates = []
    seen = set()
    for area_id, q in OPENALEX_SCIELO_QUERIES:
        try:
            url = (
                "https://api.openalex.org/works?"
                + urllib.parse.urlencode({
                    "search": q,
                    "filter": "is_oa:true,publication_year:2024-2026",
                    "sort": "publication_date:desc",
                    "per-page": "3",
                })
            )
            _, body = http_get_text(url, timeout=12)
            works = json.loads(body).get("results", [])
            source_status["checkedQueries"] += 1
            for w in works:
                wid = str(w.get("doi") or w.get("id") or "").strip()
                if not wid or wid in seen:
                    continue
                seen.add(wid)
                source_status["itemsFound"] += 1
                primary_loc = w.get("primary_location") or {}
                src = (primary_loc.get("source") or {}).get("display_name", "Periódico Open Access")
                candidates.append({
                    "source": "SciELO / OpenAlex",
                    "areaId": area_id,
                    "id": wid.replace("https://doi.org/", "DOI:"),
                    "alreadyIndexed": False,
                    "title": str(w.get("title", "")).strip(),
                    "journal": str(src),
                    "pubDate": str(w.get("publication_date", w.get("publication_year", ""))).strip(),
                    "url": str(primary_loc.get("landing_page_url") or w.get("doi") or w.get("id") or ""),
                })
        except Exception as exc:
            source_status["status"] = "partial"
            source_status["error"] = str(exc)[:180]
    return {"meta": source_status, "candidates": candidates}


def scan_public_pages(label: str, pairs: list[tuple[str, str]]) -> dict:
    meta = {"source": label, "status": "ok", "checkedQueries": 0, "itemsFound": 0, "error": ""}
    notes = []
    for key, url in pairs:
        meta["checkedQueries"] += 1
        try:
            status, body = http_get_text(url, timeout=10)
            m_title = re.search(r"<title[^>]*>([\s\S]*?)</title>", body, re.I)
            title = html.unescape(re.sub(r"\s+", " ", m_title.group(1)).strip()) if m_title else "Página acessível"
            meta["itemsFound"] += 1
            notes.append({"label": key, "httpStatus": status, "title": title[:140], "url": url})
        except urllib.error.HTTPError as herr:
            if herr.code in (401, 403):
                meta["status"] = "public_limited"
                meta["error"] = f"HTTP {herr.code} (acesso restrito/público limitado, sem contorno)"
            else:
                meta["status"] = "partial"
                meta["error"] = f"HTTP {herr.code}"
            notes.append({"label": key, "httpStatus": herr.code, "title": "Acesso público limitado/protegido", "url": url})
        except Exception as exc:
            meta["status"] = "partial"
            meta["error"] = str(exc)[:140]
            notes.append({"label": key, "httpStatus": 0, "title": str(exc)[:100], "url": url})
    return {"meta": meta, "pages": notes}


def extract_edital_notices(html_body: str, limit: int = 4) -> list[str]:
    notices: list[str] = []
    seen: set[str] = set()
    # Look inside headings and anchor texts
    for m in re.finditer(r"<(?:a|h[1-4]|li|strong)[^>]*>([\s\S]{10,240}?)</(?:a|h[1-4]|li|strong)>", html_body, re.I):
        clean = html.unescape(re.sub(r"<[^>]+>", " ", m.group(1)))
        clean = re.sub(r"\s+", " ", clean).strip()
        if len(clean) < 12 or len(clean) > 160:
            continue
        if EDITAL_KW_RE.search(clean):
            key = clean.lower()
            if key not in seen:
                seen.add(key)
                notices.append(clean)
                if len(notices) >= limit:
                    break
    return notices


def _check_single_residency_portal(spec: dict, today_str: str) -> tuple[dict, dict | None, bool]:
    target_url = spec["url"]
    http_status = 0
    page_title = ""
    notices: list[str] = []
    err_msg = ""
    is_ok = False

    urls_to_try = [target_url]
    if spec.get("fallbackUrl"):
        urls_to_try.append(spec["fallbackUrl"])

    for u in urls_to_try:
        try:
            if u.lower().split("?", 1)[0].endswith(".pdf"):
                req = urllib.request.Request(u, headers={"User-Agent": USER_AGENT}, method="HEAD")
                ctx = ssl.create_default_context()
                try:
                    with urllib.request.urlopen(req, timeout=8, context=ctx) as resp:
                        http_status = resp.status
                except urllib.error.HTTPError as he:
                    if he.code in (405, 403):
                        req2 = urllib.request.Request(u, headers={"User-Agent": USER_AGENT, "Range": "bytes=0-1023"})
                        with urllib.request.urlopen(req2, timeout=8, context=ctx) as resp2:
                            http_status = resp2.status
                    else:
                        raise
                target_url = u
                page_title = "Edital PDF oficial 2027"
                notices = ["Documento PDF oficial disponível para consulta"]
                err_msg = ""
                is_ok = True
                break
            st_code, body = http_get_text(u, timeout=8)
            http_status = st_code
            target_url = u
            m_t = re.search(r"<title[^>]*>([\s\S]*?)</title>", body, re.I)
            page_title = html.unescape(re.sub(r"\s+", " ", m_t.group(1)).strip()) if m_t else spec["name"]
            notices = extract_edital_notices(body, limit=3)
            err_msg = ""
            is_ok = True
            break
        except urllib.error.HTTPError as herr:
            http_status = herr.code
            err_msg = f"HTTP {herr.code}"
        except Exception as exc:
            err_msg = str(exc)[:110]

    portal_status = (
        f"Verificado (HTTP {http_status})"
        if 200 <= http_status < 400
        else (f"Protegido ({err_msg})" if http_status in (401, 403) else f"Instável ({err_msg or 'timeout'})")
    )
    row = {
        "id": spec["id"],
        "name": spec["name"],
        "processId": spec["processId"],
        "uf": spec["uf"],
        "sphere": spec["sphere"],
        "url": target_url,
        "httpStatus": http_status,
        "portalStatus": portal_status,
        "pageTitle": page_title[:120] if page_title else spec["name"],
        "notices": notices,
        "lastCheckedDate": today_str,
    }
    det = None
    if notices:
        det = {
            "processId": spec["processId"],
            "institution": spec["name"],
            "uf": spec["uf"],
            "sphere": spec["sphere"],
            "cycle": "2026/2027",
            "headline": notices[0],
            "portalStatus": portal_status,
            "url": target_url,
            "detectedAt": today_str,
        }
    return row, det, is_ok


def scan_residency_official_portals(today_str: str) -> dict:
    meta = {
        "source": "Portais Oficiais de Residência Médica (Editais & Bancas BR)",
        "status": "ok",
        "checkedQueries": len(RESIDENCY_OFFICIAL_PORTALS),
        "itemsFound": 0,
        "error": "",
    }
    portal_rows: list[dict] = []
    detected_open: list[dict] = []
    ok_count = 0

    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        results = list(pool.map(lambda s: _check_single_residency_portal(s, today_str), RESIDENCY_OFFICIAL_PORTALS))

    for row, det, is_ok in results:
        portal_rows.append(row)
        if is_ok:
            ok_count += 1
        if det:
            meta["itemsFound"] += 1
            detected_open.append(det)

    if ok_count == 0:
        meta["status"] = "partial"
        meta["error"] = "Sem resposta HTTP 200 direta dos portais nesta execução"
    elif ok_count < len(RESIDENCY_OFFICIAL_PORTALS):
        meta["status"] = "partial"
        meta["error"] = f"{ok_count}/{len(RESIDENCY_OFFICIAL_PORTALS)} portais responderam HTTP 2xx/3xx"
    return {"meta": meta, "portals": portal_rows, "detectedOpen": detected_open}


def default_residency_live_state(today_str: str) -> dict:
    return {
        "schemaVersion": 1,
        "scheduleLabel": "Domingos às 21:00 (America/Sao_Paulo)",
        "lastCheckedIso": "",
        "lastCheckedDate": today_str,
        "portals": [],
        "openEditaisCatalog": [
            {
                "processId": "enare",
                "institution": "ENARE / ENAMED (EBSERH + INEP)",
                "uf": "Nacional",
                "sphere": "federal",
                "cycle": "2026/2027",
                "headline": "Ciclo 2026/2027 integrado ao ENAMED (TRI): ~8.287 vagas e 98.034 inscritos; acompanhar retificações e chamadas em enare.ebserh.gov.br",
                "portalStatus": "Monitorado semanalmente",
                "url": "https://enare.ebserh.gov.br/",
                "detectedAt": today_str,
            },
            {
                "processId": "usp_sp",
                "institution": "USP-SP (FUVEST)",
                "uf": "SP",
                "sphere": "estadual",
                "cycle": "2026/2027",
                "headline": "FUVEST Residência Médica HCFMUSP: acompanhar cronograma de convocações 2026 e pré-edital 2027",
                "portalStatus": "Monitorado semanalmente",
                "url": "https://www.fuvest.br/residencia-medica/",
                "detectedAt": today_str,
            },
            {
                "processId": "sus_sp",
                "institution": "SUS-SP (VUNESP / SES-SP)",
                "uf": "SP",
                "sphere": "estadual",
                "cycle": "2026/2027",
                "headline": "SES-SP / VUNESP: 1.500+ vagas (~22.899 inscritos); monitorar editais de vagas remanescentes e leilão de vagas",
                "portalStatus": "Monitorado semanalmente",
                "url": "https://www.vunesp.com.br/",
                "detectedAt": today_str,
            },
            {
                "processId": "psu_mg",
                "institution": "PSU-MG (AREMG)",
                "uf": "MG",
                "sphere": "estadual",
                "cycle": "2026/2027",
                "headline": "AREMG PSU-MG: >80 instituições mineiras; acompanhar reaberturas, convocações e calendário unificado",
                "portalStatus": "Monitorado semanalmente",
                "url": "https://www.aremg.org.br/",
                "detectedAt": today_str,
            },
            {
                "processId": "amrigs",
                "institution": "AMRIGS (RS / SC / MS)",
                "uf": "RS",
                "sphere": "privado",
                "cycle": "2026/2027",
                "headline": "Exame AMRIGS: ~1.124 vagas; acompanhar lista de hospitais aderentes ao ciclo vigente",
                "portalStatus": "Monitorado semanalmente",
                "url": "https://www.amrigs.org.br/",
                "detectedAt": today_str,
            },
            {
                "processId": "amp_pr",
                "institution": "AMP-PR (Paraná)",
                "uf": "PR",
                "sphere": "privado",
                "cycle": "2026/2027",
                "headline": "Associação Médica do Paraná: certame multi-institucional (~600 vagas); monitorar editais e erratas",
                "portalStatus": "Monitorado semanalmente",
                "url": "https://www.amp.org.br/",
                "detectedAt": today_str,
            },
        ],
        "addedProcesses": [],
        "timelineUpdates": [],
        "nationalSeriesUpdates": [],
    }


def write_residency_live_outputs(live_data: dict, today_str: str) -> None:
    AUDIT_DIR.mkdir(parents=True, exist_ok=True)
    RESIDENCY_LIVE_JSON.write_text(json.dumps(live_data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    js_lines = [
        "// Auto-generated by scripts/09_weekly_reference_audit.py (ES2017 strict)",
        "(function (global) {",
        '  "use strict";',
        "  var payload = " + json.dumps(live_data, ensure_ascii=False, indent=2) + ";",
        "  global.ROADMAP_RESIDENCY_LIVE_UPDATES = payload;",
        "  var R = global.StudyRoadmap;",
        '  if (!R || typeof R.getResidencyObservatory !== "function" || typeof R.registerResidencyObservatory !== "function") return;',
        "  if (Array.isArray(payload.addedProcesses) && payload.addedProcesses.length) {",
        "    R.registerResidencyObservatory({ processes: payload.addedProcesses });",
        "  }",
        "  var obs = R.getResidencyObservatory();",
        "  if (!obs) return;",
        "  if (Array.isArray(payload.nationalSeriesUpdates) && payload.nationalSeriesUpdates.length && Array.isArray(obs.nationalSeries)) {",
        "    for (var i = 0; i < payload.nationalSeriesUpdates.length; i++) {",
        "      var ns = payload.nationalSeriesUpdates[i];",
        "      if (!ns || !ns.year) continue;",
        "      var foundNs = false;",
        "      for (var j = 0; j < obs.nationalSeries.length; j++) {",
        "        if (obs.nationalSeries[j] && Number(obs.nationalSeries[j].year) === Number(ns.year)) {",
        "          obs.nationalSeries[j] = Object.assign({}, obs.nationalSeries[j], ns);",
        "          foundNs = true; break;",
        "        }",
        "      }",
        "      if (!foundNs) obs.nationalSeries.push(ns);",
        "    }",
        "  }",
        "  if (Array.isArray(payload.timelineUpdates) && payload.timelineUpdates.length && Array.isArray(obs.processes)) {",
        "    for (var t = 0; t < payload.timelineUpdates.length; t++) {",
        "      var upd = payload.timelineUpdates[t];",
        "      if (!upd || !upd.processId || !upd.row || !upd.row.ano) continue;",
        "      for (var p = 0; p < obs.processes.length; p++) {",
        "        var proc = obs.processes[p];",
        "        if (!proc || proc.id !== upd.processId) continue;",
        "        if (!Array.isArray(proc.timeline2020_2026)) proc.timeline2020_2026 = [];",
        "        var replaced = false;",
        "        for (var r = 0; r < proc.timeline2020_2026.length; r++) {",
        "          if (proc.timeline2020_2026[r] && String(proc.timeline2020_2026[r].ano) === String(upd.row.ano)) {",
        "            proc.timeline2020_2026[r] = Object.assign({}, proc.timeline2020_2026[r], upd.row);",
        "            replaced = true; break;",
        "          }",
        "        }",
        "        if (!replaced) proc.timeline2020_2026.push(upd.row);",
        "        if (upd.vagasRecentes) proc.vagasRecentes = upd.vagasRecentes;",
        "        if (upd.concorrenciaRecente) proc.concorrenciaRecente = upd.concorrenciaRecente;",
        "        if (upd.bancaAtual) proc.bancaAtual = upd.bancaAtual;",
        "      }",
        "    }",
        "  }",
        "})(window);",
        "",
    ]
    OUT_RESIDENCY_LIVE_JS.write_text("\n".join(js_lines), encoding="utf-8")


def write_outputs(changelog: dict, scan_result: dict, residency_live: dict, today_str: str, rebuild_only: bool) -> None:
    AUDIT_DIR.mkdir(parents=True, exist_ok=True)
    LATEST_SCAN_JSON.write_text(json.dumps(scan_result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # Build Markdown dated report ("Antes vs. Depois")
    md_lines = [
        f"# Avaliação Semanal de Referências Médicas — {today_str}",
        "",
        f"- **Agendamento:** {changelog.get('scheduleLabel', 'Domingos às 21:00 (America/Sao_Paulo)')}",
        f"- **Modo desta execução:** {'Rebuild offline a partir do changelog' if rebuild_only else 'Varredura ativa em fontes abertas e portais oficiais'}",
        f"- **Fontes monitoradas:** PubMed/MEDLINE & PMC, Europe PMC Open Access, SciELO / OpenAlex BR, Ministério da Saúde / CONITEC / DATASUS, Sociedades Médicas Oficiais e cabeçalho público UpToDate (sem Sci-Hub e sem contorno de paywall).",
        "",
        "## 1. Comparativo Antes vs. Depois (Diretrizes, Condutas & Farmacoterapia)",
        "",
    ]

    for ch in changelog.get("changes", []):
        md_lines.extend([
            f"### [{ch.get('areaId', '').upper()} · Sem {ch.get('week', '')}] {ch.get('title', '')} ({ch.get('category', '')})",
            f"- **Antes:** {ch.get('before', '')}",
            f"- **Depois:** {ch.get('after', '')}",
            f"- **Impacto clínico/prova:** {ch.get('practicalImpact', '')}",
            f"- **Fonte verificada:** {ch.get('source', '')} *(Atualizado em {ch.get('date', '')})*",
            "",
        ])

    md_lines.extend([
        "## 2. Status da Varredura Automática nas Fontes",
        "",
        "| Fonte | Status | Consultas | Itens | Observação |",
        "| :--- | :--- | :---: | :---: | :--- |",
    ])
    for src in scan_result.get("sourcesStatus", []):
        obs = src.get("error") or "OK"
        md_lines.append(
            f"| {src.get('source', '')} | `{src.get('status', '')}` | {src.get('checkedQueries', 0)} | {src.get('itemsFound', 0)} | {obs} |"
        )

    candidates = scan_result.get("newCandidates", [])
    md_lines.extend(["", f"## 3. Candidatos Recentes Detectados para Curadoria ({len(candidates)} encontrados)", ""])
    if not candidates:
        md_lines.append("_Nenhum candidato novo nesta execução offline ou filtros sem novos resultados._")
    else:
        for c in candidates[:30]:
            tag = "Já indexado" if c.get("alreadyIndexed") else "Novo candidato"
            md_lines.append(
                f"- **[{c.get('areaId', '').upper()}]** `{tag}` — **{c.get('title', '')}** ({c.get('journal', '')}, {c.get('pubDate', '')}) · `{c.get('id', '')}` · {c.get('url', '')}"
            )

    res_portals = residency_live.get("portals", [])
    res_open = residency_live.get("openEditaisCatalog", [])
    md_lines.extend([
        "",
        f"## 4. Monitoramento Semanal de Editais de Residência Médica ({len(res_portals)} portais oficiais)",
        "",
        "| Instituição / Portal | Esfera | UF | Status HTTP | Últimos Avisos / Editais | Link Oficial |",
        "| :--- | :--- | :---: | :---: | :--- | :--- |",
    ])
    for rp in res_portals:
        n_txt = "; ".join(rp.get("notices") or []) or rp.get("pageTitle", "-")
        md_lines.append(
            f"| {rp.get('name', '')} | {rp.get('sphere', '')} | {rp.get('uf', '')} | `{rp.get('httpStatus', 0)}` | {n_txt[:110]} | {rp.get('url', '')} |"
        )
    if res_open:
        md_lines.extend(["", f"### Editais Acompanhados / Detectados ({len(res_open)})", ""])
        for oe in res_open[:25]:
            md_lines.append(
                f"- **[{oe.get('uf', '')}] {oe.get('institution', '')}** ({oe.get('cycle', '2026/2027')}): {oe.get('headline', '')} · {oe.get('url', '')}"
            )

    report_path = AUDIT_DIR / f"{today_str}.md"
    report_path.write_text("\n".join(md_lines) + "\n", encoding="utf-8")

    CHANGELOG_JSON.write_text(json.dumps(changelog, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # Emit ES2017-compatible JS module loaded via manifest.js
    payload = {
        "schemaVersion": changelog.get("schemaVersion", 1),
        "title": changelog.get("title", ""),
        "subtitle": changelog.get("subtitle", ""),
        "scheduleLabel": changelog.get("scheduleLabel", ""),
        "lastAuditIso": scan_result.get("generatedAtIso", ""),
        "lastAuditDate": today_str,
        "latestReportPath": f"data/weekly_audits/{today_str}.md",
        "sources": changelog.get("sources", []),
        "changes": changelog.get("changes", []),
        "weeklyRuns": changelog.get("weeklyRuns", []),
        "latestSourcesStatus": scan_result.get("sourcesStatus", []),
        "latestCandidates": scan_result.get("newCandidates", [])[:24],
        "residencyPortalsStatus": res_portals,
        "residencyOpenEditais": res_open,
    }
    js_txt = (
        "// Auto-generated by scripts/09_weekly_reference_audit.py (ES2017 strict)\n"
        "(function (global) {\n"
        '  "use strict";\n'
        "  global.ROADMAP_WEEKLY_CHANGELOG = "
        + json.dumps(payload, ensure_ascii=False, indent=2)
        + ";\n"
        "})(window);\n"
    )
    OUT_JS_MODULE.write_text(js_txt, encoding="utf-8")


def main() -> None:
    parser = argparse.ArgumentParser(description="Auditoria semanal de referências médicas")
    parser.add_argument("--rebuild-only", action="store_true", help="Apenas regenera JS e relatório sem chamadas HTTP")
    args = parser.parse_args()

    changelog = json.loads(CHANGELOG_JSON.read_text(encoding="utf-8"))
    now = dt.datetime.now(dt.timezone(dt.timedelta(hours=-3)))
    today_str = now.strftime("%Y-%m-%d")

    if RESIDENCY_LIVE_JSON.exists():
        try:
            residency_live = json.loads(RESIDENCY_LIVE_JSON.read_text(encoding="utf-8"))
        except Exception:
            residency_live = default_residency_live_state(today_str)
    else:
        residency_live = default_residency_live_state(today_str)

    if args.rebuild_only:
        existing = json.loads(LATEST_SCAN_JSON.read_text(encoding="utf-8")) if LATEST_SCAN_JSON.exists() else {}
        scan_result = existing or {
            "generatedAtIso": now.isoformat(),
            "date": today_str,
            "sourcesStatus": [],
            "publicPages": [],
            "newCandidates": [],
        }
        write_residency_live_outputs(residency_live, today_str)
        write_outputs(changelog, scan_result, residency_live, today_str, rebuild_only=True)
        print(json.dumps({"ok": True, "mode": "rebuild-only", "date": today_str, "changes": len(changelog.get("changes", [])), "residencyPortals": len(residency_live.get("portals", []))}, ensure_ascii=False))
        return

    known_pmids = load_known_pmids()
    pm = scan_pubmed(known_pmids)
    epmc = scan_europe_pmc(known_pmids)
    scielo = scan_scielo_openalex()
    ms = scan_public_pages("Ministério da Saúde / CONITEC / DATASUS", MS_DATASUS_URLS)
    utd = scan_public_pages("UpToDate (What's New público)", UPTODATE_WHATS_NEW_URLS)
    res_scan = scan_residency_official_portals(today_str)

    # Merge newly detected residency notices with curated open editais ledger without duplicates
    curated_2027 = [
        {
            "processId": "enare",
            "institution": "ENARE 2026/2027 (FGV / EBSERH)",
            "uf": "Nacional",
            "sphere": "federal",
            "cycle": "2026/2027",
            "headline": "Portal FGV oficial com editais de acesso direto/pré-requisito, mapa de instituições e vagas, provas, gabaritos e matrículas.",
            "portalStatus": "Portal oficial 2026/2027",
            "url": "https://enare2026.conhecimento.fgv.br/",
            "detectedAt": today_str,
        },
        {
            "processId": "psu_mg",
            "institution": "PSU-MG 2027 (AREMG)",
            "uf": "MG",
            "sphere": "estadual",
            "cycle": "2027",
            "headline": "1.425 vagas divulgadas no processo unificado mineiro (editais, retificações, instituições participantes e convocações).",
            "portalStatus": "Edital 2027 divulgado",
            "url": "https://www.aremg.org.br/processos-atuais",
            "detectedAt": today_str,
        },
        {
            "processId": "psu_go",
            "institution": "PSU-GO 2027 (Instituto Verbena/UFG · SES-GO)",
            "uf": "GO",
            "sphere": "estadual",
            "cycle": "2027",
            "headline": "219 vagas de residência médica ofertadas pela Secretaria Estadual de Saúde de Goiás.",
            "portalStatus": "Edital 2027 divulgado",
            "url": "https://sistemas.institutoverbena.ufg.br/2027/coreme-ses/",
            "detectedAt": today_str,
        },
        {
            "processId": "ses_pe",
            "institution": "SUS-PE 2027 (UPENET/IAUPE)",
            "uf": "PE",
            "sphere": "estadual",
            "cycle": "2027",
            "headline": "995 vagas com concorrência geral, lista de inscritos, provas e gabaritos já publicados.",
            "portalStatus": "Concorrência publicada",
            "url": "https://www.upenet.com.br/concursos/2027/27_RED_MED/",
            "detectedAt": today_str,
        },
        {
            "processId": "psu_pa",
            "institution": "PSU-PA 2027 (PROSEL/UEPA)",
            "uf": "PA",
            "sphere": "estadual",
            "cycle": "2027",
            "headline": "Edital nº 148/2026 (Belém, Santarém e Marabá): UEPA, Ophir Loyola, Santa Casa PA, Gaspar Vianna, H. Metropolitano e SMS Belém.",
            "portalStatus": "Edital 148/2026 publicado",
            "url": "https://prosel.uepa.br/rm2027/",
            "detectedAt": today_str,
        },
        {
            "processId": "psu_al",
            "institution": "PSU-AL 2027 (Strix Educação)",
            "uf": "AL",
            "sphere": "estadual",
            "cycle": "2027",
            "headline": "Hospital Metropolitano de Alagoas confirmou 10 vagas; inscrições até 06/01/2027.",
            "portalStatus": "Inscrições abertas",
            "url": "https://strixeducacao.com.br/evento/alaem-processo-seletivo-unificado-de-residencia-medica-alagoas-2027/",
            "detectedAt": today_str,
        },
        {
            "processId": "sus_sp",
            "institution": "SUS-SP 2027 (VUNESP SESA2601)",
            "uf": "SP",
            "sphere": "estadual",
            "cycle": "2027",
            "headline": "1.405 vagas anunciadas na VUNESP vs 1.385 no edital inicial publicado no DOE-SP (conferir retificações).",
            "portalStatus": "Acompanhar retificações",
            "url": "https://www.vunesp.com.br/SESA2601",
            "detectedAt": today_str,
        },
        {
            "processId": "sms_palmas",
            "institution": "SMS Palmas-TO (MFC 2027)",
            "uf": "TO",
            "sphere": "municipal",
            "cycle": "2027",
            "headline": "20 vagas para Medicina de Família e Comunidade; inscrições de 07/12/2026 a 04/01/2027.",
            "portalStatus": "Inscrições abertas",
            "url": "https://portal.palmas.to.gov.br/core/noticias/saude-abre-selecao-com-20-vagas-para-residencia-medica-em-medicina-de-familia-e-comunidade/",
            "detectedAt": today_str,
        },
        {
            "processId": "ufsc_sc",
            "institution": "UFSC 2027 (SC)",
            "uf": "SC",
            "sphere": "federal",
            "cycle": "2027",
            "headline": "Classificação preliminar por especialidade publicada em 28/12/2026, junto ao edital e retificações.",
            "portalStatus": "Classificação publicada",
            "url": "https://residenciamedica.ufsc.br/",
            "detectedAt": today_str,
        },
        {
            "processId": "uepg_pr",
            "institution": "UEPG / AMP 2027 (PR)",
            "uf": "PR",
            "sphere": "estadual",
            "cycle": "2027",
            "headline": "Documento Candidato-Vaga Exame 2026-2027, editais e resultados disponíveis no portal DAC/UEPG.",
            "portalStatus": "Concorrência publicada",
            "url": "https://hu.uepg.br/editais-dac/",
            "detectedAt": today_str,
        },
        {
            "processId": "uern_rn",
            "institution": "COREME / UERN 2027 (FUNCITERN)",
            "uf": "RN",
            "sphere": "estadual",
            "cycle": "2027",
            "headline": "Editais, inscrições homologadas, ensalamento e gabaritos disponíveis em funcitern.org.br.",
            "portalStatus": "Inscrições homologadas",
            "url": "https://www.funcitern.org.br/selecaocoreme",
            "detectedAt": today_str,
        },
        {
            "processId": "iamspe",
            "institution": "IAMSPE 2027 (Edital CEDEP nº 02/2026)",
            "uf": "SP",
            "sphere": "estadual",
            "cycle": "2027",
            "headline": "Edital de abertura de inscrições publicado no Diário Oficial do Estado de São Paulo (DOE-SP).",
            "portalStatus": "Edital publicado DOE",
            "url": "https://www.doe.sp.gov.br/executivo/secretaria-de-gestao-e-governo-digital/edital-de-abertura-de-inscricoes-cedep-n-02-2026-processo-seletivo-para-preenchimento-de-vagas-do-programa-de-residencia-medica-2027-2026100213271462179095",
            "detectedAt": today_str,
        },
        {
            "processId": "uerj",
            "institution": "UERJ 2027 (Edital nº 15/2026)",
            "uf": "RJ",
            "sphere": "estadual",
            "cycle": "2027",
            "headline": "Edital oficial de Residência Médica 2027 (Acesso Direto) disponível em PDF.",
            "portalStatus": "Edital PDF publicado",
            "url": "https://www.residenciamedica.com.br/wp-content/uploads/editais/2027/uerj-2027-edital-152026-acesso-direto-41627dc9.pdf",
            "detectedAt": today_str,
        },
    ]
    existing_catalog = [c for c in residency_live.get("openEditaisCatalog", []) if isinstance(c, dict)]
    cat_by_key = {(c.get("processId", ""), c.get("headline", "")): c for c in curated_2027}
    for det in res_scan["detectedOpen"]:
        k = (det.get("processId", ""), det.get("headline", ""))
        if k not in cat_by_key:
            cat_by_key[k] = det
    for c in existing_catalog:
        k = (c.get("processId", ""), c.get("headline", ""))
        if k not in cat_by_key:
            cat_by_key[k] = c
    # Keep curated 2027 headlines first, followed by live detected notices
    merged_catalog = list(cat_by_key.values())[:60]

    residency_live["lastCheckedIso"] = now.isoformat()
    residency_live["lastCheckedDate"] = today_str
    residency_live["scheduleLabel"] = changelog.get("scheduleLabel", "Domingos às 21:00 (America/Sao_Paulo)")
    residency_live["portals"] = res_scan["portals"]
    residency_live["openEditaisCatalog"] = merged_catalog

    all_candidates = pm["candidates"] + epmc["candidates"] + scielo["candidates"]
    sources_status = [pm["meta"], epmc["meta"], scielo["meta"], ms["meta"], utd["meta"], res_scan["meta"]]
    new_only_count = sum(1 for c in all_candidates if not c.get("alreadyIndexed"))

    scan_result = {
        "generatedAtIso": now.isoformat(),
        "date": today_str,
        "knownPmidsCount": len(known_pmids),
        "sourcesStatus": sources_status,
        "publicPages": ms["pages"] + utd["pages"],
        "newCandidates": all_candidates,
        "residencyPortals": res_scan["portals"],
    }

    runs = list(changelog.get("weeklyRuns", []))
    runs = [r for r in runs if r.get("date") != today_str]
    runs.insert(0, {
        "date": today_str,
        "ranAtIso": now.isoformat(),
        "sourcesChecked": len(sources_status),
        "candidatesScanned": len(all_candidates),
        "newCandidatesCount": new_only_count,
        "changesLoggedCount": len(changelog.get("changes", [])),
        "residencyPortalsChecked": len(res_scan["portals"]),
        "summary": f"Varredura de {len(sources_status)} frentes oficiais: {len(all_candidates)} publicações ({new_only_count} novas) e {len(res_scan['portals'])} portais de Residência Médica verificados.",
    })
    changelog["weeklyRuns"] = runs[:24]

    write_residency_live_outputs(residency_live, today_str)
    write_outputs(changelog, scan_result, residency_live, today_str, rebuild_only=False)
    print(json.dumps({
        "ok": True,
        "mode": "live-scan",
        "date": today_str,
        "sourcesChecked": len(sources_status),
        "candidatesScanned": len(all_candidates),
        "newCandidatesCount": new_only_count,
        "residencyPortalsChecked": len(res_scan["portals"]),
        "changesCount": len(changelog.get("changes", [])),
    }, ensure_ascii=False))


if __name__ == "__main__":
    main()
