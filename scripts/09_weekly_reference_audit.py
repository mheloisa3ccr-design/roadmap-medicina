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
REFS_MODULE = BASE_DIR / "data" / "modules" / "referencias_bases_atualizadas.js"
OUT_JS_MODULE = BASE_DIR / "data" / "modules" / "changelog_atualizacoes_semanais.js"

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


def http_get_text(url: str, timeout: int = 12) -> tuple[int, str]:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "application/json,text/html,*/*"})
    ctx = ssl.create_default_context()
    with urllib.request.urlopen(req, timeout=timeout, context=ctx) as resp:
        raw = resp.read(300000)
        return resp.status, raw.decode("utf-8", errors="replace")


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


def write_outputs(changelog: dict, scan_result: dict, today_str: str, rebuild_only: bool) -> None:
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

    if args.rebuild_only:
        existing = json.loads(LATEST_SCAN_JSON.read_text(encoding="utf-8")) if LATEST_SCAN_JSON.exists() else {}
        scan_result = existing or {
            "generatedAtIso": now.isoformat(),
            "date": today_str,
            "sourcesStatus": [],
            "publicPages": [],
            "newCandidates": [],
        }
        write_outputs(changelog, scan_result, today_str, rebuild_only=True)
        print(json.dumps({"ok": True, "mode": "rebuild-only", "date": today_str, "changes": len(changelog.get("changes", []))}, ensure_ascii=False))
        return

    known_pmids = load_known_pmids()
    pm = scan_pubmed(known_pmids)
    epmc = scan_europe_pmc(known_pmids)
    scielo = scan_scielo_openalex()
    ms = scan_public_pages("Ministério da Saúde / CONITEC / DATASUS", MS_DATASUS_URLS)
    utd = scan_public_pages("UpToDate (What's New público)", UPTODATE_WHATS_NEW_URLS)

    all_candidates = pm["candidates"] + epmc["candidates"] + scielo["candidates"]
    sources_status = [pm["meta"], epmc["meta"], scielo["meta"], ms["meta"], utd["meta"]]
    new_only_count = sum(1 for c in all_candidates if not c.get("alreadyIndexed"))

    scan_result = {
        "generatedAtIso": now.isoformat(),
        "date": today_str,
        "knownPmidsCount": len(known_pmids),
        "sourcesStatus": sources_status,
        "publicPages": ms["pages"] + utd["pages"],
        "newCandidates": all_candidates,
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
        "summary": f"Varredura de {len(sources_status)} frentes oficiais: {len(all_candidates)} publicações analisadas ({new_only_count} novas candidatas).",
    })
    changelog["weeklyRuns"] = runs[:24]

    write_outputs(changelog, scan_result, today_str, rebuild_only=False)
    print(json.dumps({
        "ok": True,
        "mode": "live-scan",
        "date": today_str,
        "sourcesChecked": len(sources_status),
        "candidatesScanned": len(all_candidates),
        "newCandidatesCount": new_only_count,
        "changesCount": len(changelog.get("changes", [])),
    }, ensure_ascii=False))


if __name__ == "__main__":
    main()
