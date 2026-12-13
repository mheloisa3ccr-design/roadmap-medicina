"""
01_fetch_open_sources.py
Downloads open-access official medical guidelines (PDF/HTML), open-license Wikimedia
diagrams, and public Brazilian medical residency / Revalida exam PDFs + official
definitive answer keys (2020+) for extraction and curation.

All sources are open-access, government public domain (gov.br / INEP / MS),
open-access scientific societies (SBC, SBPT, SBD, KDIGO, SBN/BJN), or CC-licensed
Wikimedia Commons educational diagrams.
"""

from __future__ import annotations

import hashlib
import json
import os
import re
import time
from pathlib import Path
from typing import Any
from urllib.parse import urljoin, urlparse

import requests
from bs4 import BeautifulSoup

BASE_DIR = Path(__file__).resolve().parent.parent
SRC_DIR = BASE_DIR / "data" / "extracted_sources"
PDF_DIR = SRC_DIR / "pdfs"
HTML_DIR = SRC_DIR / "htmls"
EXAMS_DIR = PDF_DIR / "provas_residencia"
DIAG_DIR = BASE_DIR / "assets" / "images" / "open_diagrams"
JSON_DIR = SRC_DIR / "json"

for d in (PDF_DIR, HTML_DIR, EXAMS_DIR, DIAG_DIR, JSON_DIR):
    d.mkdir(parents=True, exist_ok=True)

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.8",
}

WIKI_HEADERS = {
    "User-Agent": "ClinMedStudyRoadmap/1.0 (https://github.com/open-medical-education; academic-study) python-requests",
}

SESSION = requests.Session()
SESSION.headers.update(HEADERS)


def sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()[:16]


def download_resource(
    url: str,
    dest_path: Path,
    *,
    headers: dict[str, str] | None = None,
    timeout: int = 30,
    min_bytes: int = 500,
    expect_pdf: bool = False,
) -> dict[str, Any]:
    """Download a URL to dest_path safely with provenance metadata."""
    if dest_path.exists() and dest_path.stat().st_size >= min_bytes:
        raw = dest_path.read_bytes()
        return {
            "url": url,
            "path": str(dest_path.relative_to(BASE_DIR)).replace("\\", "/"),
            "status": "cached",
            "bytes": len(raw),
            "sha256": sha256_bytes(raw),
        }

    try:
        resp = SESSION.get(url, headers=headers or HEADERS, timeout=timeout, allow_redirects=True)
        if resp.status_code != 200:
            return {"url": url, "status": f"http_{resp.status_code}", "bytes": 0}
        content = resp.content
        if len(content) < min_bytes:
            return {"url": url, "status": "too_small", "bytes": len(content)}
        if expect_pdf and not (content[:5] == b"%PDF-" or "pdf" in resp.headers.get("Content-Type", "").lower()):
            return {"url": url, "final_url": resp.url, "status": "not_pdf", "bytes": len(content)}

        dest_path.parent.mkdir(parents=True, exist_ok=True)
        dest_path.write_bytes(content)
        return {
            "url": url,
            "final_url": resp.url,
            "path": str(dest_path.relative_to(BASE_DIR)).replace("\\", "/"),
            "status": "downloaded",
            "bytes": len(content),
            "sha256": sha2024_hash(content),
        }
    except Exception as exc:
        return {"url": url, "status": f"error:{type(exc).__name__}", "detail": str(exc)[:180]}


def sha2024_hash(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()[:16]


# 1. Official Open-Access Guidelines (PDFs)
GUIDELINE_PDFS: list[dict[str, str]] = [
    # Cardiologia (SBC + CONITEC)
    {
        "id": "sbc_ic_2026",
        "area": "cardiologia",
        "title": "Diretriz Brasileira de Insuficiência Cardíaca – 2026 (SBC)",
        "url": "https://abccardiol.org/wp-content/uploads/articles_xml/0066-782x-abc-123-10-e20260830/0066-782x-abc-123-10-e20260830.pdf",
        "filename": "cardio_sbc_ic_2026.pdf",
    },
    {
        "id": "sbc_has_2020",
        "area": "cardiologia",
        "title": "Diretrizes Brasileiras de Hipertensão Arterial – 2020 (SBC)",
        "url": "https://abccardiol.org/wp-content/uploads/articles_xml/0066-782X-abc-116-03-0516/0066-782X-abc-116-03-0516.pdf",
        "filename": "cardio_sbc_has_2020.pdf",
    },
    {
        "id": "sbc_ecg_2022",
        "area": "cardiologia",
        "title": "Diretriz da SBC sobre Análise e Emissão de Laudos Eletrocardiográficos – 2022",
        "url": "https://abccardiol.org/wp-content/uploads/articles_xml/0066-782X-abc-119-04-0638/0066-782X-abc-119-04-0638.pdf",
        "filename": "cardio_sbc_ecg_2022.pdf",
    },
    {
        "id": "conitec_icfer_2021",
        "area": "cardiologia",
        "title": "Diretrizes Brasileiras para Diagnóstico e Tratamento da ICFER (CONITEC/MS)",
        "url": "https://www.gov.br/conitec/pt-br/midias/relatorios/portaria/2020/20210825_portaria-conjunta-17_diretrizes-brasileiras-icfer.pdf",
        "filename": "cardio_conitec_icfer.pdf",
    },
    # Pneumologia (SBPT + MS)
    {
        "id": "sbpt_asma_2020",
        "area": "pneumologia",
        "title": "Recomendações para o Manejo da Asma da SBPT – 2020",
        "url": "https://www.scielo.br/j/jbpneu/a/jbyyhBv98bWq3WksvBqnDBn/?lang=pt&format=pdf",
        "filename": "pneumo_sbpt_asma_2020.pdf",
    },
    {
        "id": "sbpt_asma_grave_2021",
        "area": "pneumologia",
        "title": "Recomendações para o Manejo da Asma Grave da SBPT – 2021",
        "url": "https://www.jornaldepneumologia.com.br/export-pdf/3594/2030_1_1_3594_portugues.pdf",
        "filename": "pneumo_sbpt_asma_grave_2021.pdf",
    },
    {
        "id": "sbpt_espirometria_2024",
        "area": "pneumologia",
        "title": "Novas Recomendações de Espirometria da SBPT – Atualização 2024",
        "url": "https://www.jornaldepneumologia.com.br/export-pdf/4061/2024_50_6_4061_portugues.pdf",
        "filename": "pneumo_sbpt_espirometria_2024.pdf",
    },
    {
        "id": "sbpt_pac_2018",
        "area": "pneumologia",
        "title": "Recomendações para o Manejo da Pneumonia Adquirida na Comunidade (SBPT)",
        "url": "https://www.scielo.br/pdf/jbpneu/v44n5/1806-3713-jbpneu-44-05-00405.pdf",
        "filename": "pneumo_sbpt_pac.pdf",
    },
    {
        "id": "ms_tuberculose_manual",
        "area": "pneumologia",
        "title": "Manual de Recomendações e Controle da Tuberculose no Brasil (MS)",
        "url": "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/t/tuberculose/publicacoes/manual-de-recomendacoes-e-controle-da-tuberculose-no-brasil-2a-ed.pdf",
        "filename": "pneumo_ms_tuberculose.pdf",
    },
    # Nefrologia (KDIGO + SBN/BJN)
    {
        "id": "kdigo_ckd_2024_exec",
        "area": "nefrologia",
        "title": "KDIGO 2024 CKD Guideline Executive Summary",
        "url": "https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline-Executive-Summary.pdf",
        "filename": "nefro_kdigo_ckd_2024_exec.pdf",
    },
    {
        "id": "jbn_drc_brasil_2026",
        "area": "nefrologia",
        "title": "Brazil between guidelines and reality: CKD care (BJN/SciELO)",
        "url": "https://www.scielo.br/j/jbn/a/f3nfCJtzzB9PfzKRwWCX4dN/?lang=en&format=pdf",
        "filename": "nefro_jbn_drc_2026.pdf",
    },
]


# 2. DOI resolvers for 2025 SBC Guidelines (Hipertensão 2025 & Síndrome Coronariana Crônica 2025)
DOI_HTML_TARGETS = [
    {"id": "sbc_has_2025", "area": "cardiologia", "doi": "10.36660/abc.20250624i"},
    {"id": "sbc_scc_2025", "area": "cardiologia", "doi": "10.36660/abc.20250619i"},
]


def fetch_conitec_pcdts(manifest: dict[str, Any]) -> None:
    """Scrape CONITEC/MS PCDT page to locate current PDFs for Asthma, COPD, DM1, DM2, CKD, Obesity."""
    index_url = "https://www.gov.br/conitec/pt-br/assuntos/protocolos-clinicos-e-diretrizes-terapeuticas-pcdt"
    resp_meta = download_resource(index_url, HTML_DIR / "conitec_pcdt_index.html")
    manifest["html_pages"].append({"id": "conitec_index", **resp_meta})
    index_path = HTML_DIR / "conitec_pcdt_index.html"
    if not index_path.exists():
        return

    soup = BeautifulSoup(index_path.read_text(encoding="utf-8", errors="ignore"), "lxml")
    keywords = {
        "asma": ("pneumologia", "pneumo_pcdt_asma.pdf"),
        "doenca-pulmonar-obstrutiva-cronica": ("pneumologia", "pneumo_pcdt_dpoc.pdf"),
        "dpoc": ("pneumologia", "pneumo_pcdt_dpoc.pdf"),
        "diabete-melito-tipo-1": ("endocrinologia", "endo_pcdt_dm1.pdf"),
        "diabetes-melito-tipo-1": ("endocrinologia", "endo_pcdt_dm1.pdf"),
        "diabete-melito-tipo-2": ("endocrinologia", "endo_pcdt_dm2.pdf"),
        "diabetes-melito-tipo-2": ("endocrinologia", "endo_pcdt_dm2.pdf"),
        "doenca-renal-cronica": ("nefrologia", "nefro_pcdt_drc.pdf"),
        "sobrepeso-e-obesidade": ("endocrinologia", "endo_pcdt_obesidade.pdf"),
        "sindrome-coronariana-aguda": ("cardiologia", "cardio_pcdt_sca.pdf"),
    }

    seen_files: set[str] = set()
    for a in soup.find_all("a", href=True):
        href = a["href"]
        text_norm = (a.get_text(" ", strip=True) + " " + href).lower()
        for key, (area, fname) in keywords.items():
            if fname in seen_files:
                continue
            if key in href.lower() or key.replace("-", " ") in text_norm:
                full_url = urljoin(index_url, href)
                if full_url.lower().endswith(".pdf"):
                    seen_files.add(fname)
                    res = download_resource(full_url, PDF_DIR / fname, expect_pdf=True)
                    manifest["pdfs"].append({"id": fname[:-4], "area": area, "title": f"PCDT MS - {fname}", **res})


def fetch_sbd_guidelines(manifest: dict[str, Any]) -> None:
    """Fetch SBD Diretrizes HTML portal & key chapters (DM1, DM2, CAD, Insulinoterapia)."""
    base_url = "https://diretriz.diabetes.org.br/"
    home_file = HTML_DIR / "sbd_home.html"
    meta = download_resource(base_url, home_file)
    manifest["html_pages"].append({"id": "sbd_home", "area": "endocrinologia", **meta})
    if not home_file.exists():
        return

    soup = BeautifulSoup(home_file.read_text(encoding="utf-8", errors="ignore"), "lxml")
    target_terms = [
        "diagnostico", "tipo-2", "tipo-1", "cetoacidose", "insulinoterapia",
        "rastreamento", "metas", "hiperglicemia", "obesidade", "nefropatia", "doenca-renal"
    ]
    fetched = 0
    seen_urls: set[str] = set()
    for a in soup.find_all("a", href=True):
        href = urljoin(base_url, a["href"])
        if "diretriz.diabetes.org.br" not in href or href in seen_urls:
            continue
        slug = urlparse(href).path.strip("/").replace("/", "_")
        if not slug or any(ext in slug for ext in (".png", ".jpg", ".css", ".js")):
            continue
        if any(t in slug.lower() for t in target_terms):
            seen_urls.add(href)
            safe_slug = re.sub(r"[^a-zA-Z0-9_-]", "_", slug)[:70]
            res = download_resource(href, HTML_DIR / f"sbd_{safe_slug}.html", timeout=20)
            manifest["html_pages"].append({"id": f"sbd_{safe_slug}", "area": "endocrinologia", "title": a.get_text(" ", strip=True), **res})
            fetched += 1
            time.sleep(0.25)
            if fetched >= 16:
                break


def fetch_wikimedia_diagrams(manifest: dict[str, Any]) -> None:
    """Download open-license medical educational diagrams via Wikimedia Commons API."""
    targets = [
        ("ecg_stemi_localisation", "cardiologia", "File:Localisation of the occlusion in STEMI.svg"),
        ("ecg_precordial_leads", "cardiologia", "File:Precordial leads in ECG.png"),
        ("ecg_12lead_normal", "cardiologia", "File:12leadECG.jpg"),
        ("spirometry_curves", "pneumologia", "File:Spirometry.png"),
        ("flow_volume_loop", "pneumologia", "File:Flow-volume-loop.svg"),
        ("nephron_diagram", "nefrologia", "File:Nephron simple.svg"),
        ("thyroid_system", "endocrinologia", "File:Thyroid system.svg"),
        ("thyroid_anatomy", "endocrinologia", "File:Thyroid gland.svg"),
    ]

    api_url = "https://commons.wikimedia.org/w/api.php"
    for img_id, area, file_title in targets:
        try:
            r = SESSION.get(
                api_url,
                params={
                    "action": "query",
                    "titles": file_title,
                    "prop": "imageinfo",
                    "iiprop": "url|extmetadata|mime",
                    "format": "json",
                },
                headers=WIKI_HEADERS,
                timeout=20,
            )
            data = r.json()
            pages = data.get("query", {}).get("pages", {})
            for page in pages.values():
                infos = page.get("imageinfo") or []
                if not infos:
                    continue
                info = infos[0]
                img_url = info.get("url")
                if not img_url:
                    continue
                ext = Path(urlparse(img_url).path).suffix.lower() or ".png"
                if ext not in (".svg", ".png", ".jpg", ".jpeg"):
                    ext = ".png"
                dest = DIAG_DIR / f"{img_id}{ext}"
                dl = download_resource(img_url, dest, headers=WIKI_HEADERS, min_bytes=300)
                extmeta = info.get("extmetadata") or {}
                license_short = (extmeta.get("LicenseShortName") or {}).get("value", "Wikimedia Commons")
                artist = re.sub(r"<[^>]+>", "", (extmeta.get("Artist") or {}).get("value", "Wikimedia contributor")).strip()
                manifest["diagrams"].append({
                    "id": img_id,
                    "area": area,
                    "title": file_title.replace("File:", ""),
                    "license": license_short,
                    "attribution": artist[:120],
                    **dl,
                })
                time.sleep(0.25)
        except Exception as exc:
            manifest["diagrams"].append({"id": img_id, "area": area, "status": f"error:{exc}"})


def fetch_inep_revalida_exams(manifest: dict[str, Any]) -> None:
    """
    Scrape official INEP Revalida 'Provas e Gabaritos' page and download
    1ª Etapa Objetiva PDFs + Gabaritos Definitivos for 2020-2025.
    """
    url = "https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/revalida/provas-e-gabaritos"
    index_file = HTML_DIR / "inep_revalida_provas.html"
    meta = download_resource(url, index_file, timeout=30)
    manifest["html_pages"].append({"id": "inep_revalida_index", **meta})
    if not index_file.exists():
        return

    soup = BeautifulSoup(index_file.read_text(encoding="utf-8", errors="ignore"), "lxml")
    candidates: list[tuple[str, str, str]] = []
    for a in soup.find_all("a", href=True):
        href = urljoin(url, a["href"])
        txt = a.get_text(" ", strip=True)
        combined = f"{txt} {href}".lower()
        if ".pdf" not in href.lower():
            continue
        # Match years 2020..2026
        yr_match = re.search(r"202[0-6]", combined)
        if not yr_match:
            continue
        year = yr_match.group(0)
        # Focus on 1ª etapa objetiva & gabarito definitivo (skip 2ª etapa / discursiva / pecl)
        if any(skip in combined for skip in ("2a_etapa", "2ª", "habilidades", "discursiva", "padrao_de_resposta")):
            continue
        is_gab = "gabarito" in combined
        is_prova = ("prova" in combined or "caderno" in combined or "objetiva" in combined) and not is_gab
        if not (is_gab or is_prova):
            continue
        # Prefer definitive answer keys over preliminary
        if is_gab and "preliminar" in combined:
            continue
        kind = "gabarito" if is_gab else "prova"
        slug = re.sub(r"[^a-zA-Z0-9_-]", "_", Path(urlparse(href).path).name)[:60]
        fname = f"revalida_{year}_{kind}_{slug}"
        if not fname.lower().endswith(".pdf"):
            fname += ".pdf"
        candidates.append((year, kind, href + "||" + fname))

    # Deduplicate and download up to 16 PDFs (covering 2020-2025 exams + keys)
    seen_hrefs: set[str] = set()
    for year, kind, packed in candidates:
        href, fname = packed.split("||", 1)
        if href in seen_hrefs:
            continue
        seen_hrefs.add(href)
        res = download_resource(href, EXAMS_DIR / fname, timeout=40, expect_pdf=True)
        manifest["exams"].append({
            "source": "INEP Revalida",
            "year": int(year),
            "kind": kind,
            **res,
        })
        if len(manifest["exams"]) >= 20:
            break


def fetch_openalex_brazilian_supplements(manifest: dict[str, Any]) -> None:
    """Fetch open-access Brazilian nephrology, endocrinology, and pneumonia/COPD articles via OpenAlex."""
    queries = [
        ("nefrologia", "lesao renal aguda criterios KDIGO tratamento"),
        ("nefrologia", "disturbios hidroeletroliticos hiponatremia hipercalemia"),
        ("nefrologia", "hemodialise complicacoes terapia renal substitutiva"),
        ("endocrinologia", "nodulos tireoide hipotireoidismo hipertireoidismo consenso"),
        ("endocrinologia", "obesidade sindrome metabolica tratamento farmacologico Brasil"),
        ("pneumologia", "doenca pulmonar obstrutiva cronica espirometria tratamento"),
        ("cardiologia", "crise hipertensiva emergencia hipertensiva manejo"),
    ]
    articles_meta: list[dict[str, Any]] = []
    for area, q in queries:
        try:
            r = SESSION.get(
                "https://api.openalex.org/works",
                params={"search": q, "filter": "is_oa:true,publication_year:2020-2026", "per-page": 4},
                timeout=15,
            )
            if r.status_code != 200:
                continue
            for w in r.json().get("results", []):
                loc = w.get("best_oa_location") or {}
                pdf_url = loc.get("pdf_url")
                articles_meta.append({
                    "area": area,
                    "year": w.get("publication_year"),
                    "title": w.get("title"),
                    "doi": w.get("doi"),
                    "pdf_url": pdf_url,
                    "landing_url": loc.get("landing_page_url"),
                })
                # Download up to 1 open PDF per query if available
                if pdf_url:
                    safe = re.sub(r"[^a-zA-Z0-9]+", "_", (w.get("title") or "artigo")[:40]).strip("_")
                    fname = f"{area}_{w.get('publication_year')}_{safe}.pdf"
                    dl = download_resource(pdf_url, PDF_DIR / fname, timeout=25, expect_pdf=True)
                    manifest["pdfs"].append({"id": fname[:-4], "area": area, "title": w.get("title"), **dl})
                    if dl.get("status") in ("downloaded", "cached"):
                        break
        except Exception:
            continue
    (JSON_DIR / "openalex_supplements.json").write_text(
        json.dumps(articles_meta, ensure_ascii=False, indent=2), encoding="utf-8"
    )


def main() -> None:
    manifest: dict[str, Any] = {
        "pdfs": [],
        "html_pages": [],
        "diagrams": [],
        "exams": [],
    }

    print("[1/5] Downloading core society guideline PDFs...")
    for item in GUIDELINE_PDFS:
        res = download_resource(item["url"], PDF_DIR / item["filename"], timeout=40, expect_pdf=True)
        manifest["pdfs"].append({"id": item["id"], "area": item["area"], "title": item["title"], **res})
        print(f"  - {item['id']}: {res.get('status')} ({res.get('bytes', 0)} bytes)")

    print("[2/5] Fetching SBC 2025 DOI HTML/PDF pages...")
    for item in DOI_HTML_TARGETS:
        doi_url = f"https://doi.org/{item['doi']}"
        res = download_resource(doi_url, HTML_DIR / f"{item['id']}.html", timeout=25)
        manifest["html_pages"].append({"id": item["id"], "area": item["area"], **res})
        print(f"  - {item['id']}: {res.get('status')}")

    print("[3/5] Fetching CONITEC/MS PCDTs & SBD Diretrizes...")
    fetch_conitec_pcdts(manifest)
    fetch_sbd_guidelines(manifest)

    print("[4/5] Fetching Wikimedia Commons open-license medical diagrams...")
    fetch_wikimedia_diagrams(manifest)

    print("[5/5] Fetching INEP Revalida exams (2020+) & OpenAlex supplements...")
    fetch_inep_revalida_exams(manifest)
    fetch_openalex_brazilian_supplements(manifest)

    out_manifest = JSON_DIR / "fetch_manifest.json"
    out_manifest.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Done! Manifest saved to {out_manifest}")
    print(
        f"Summary: {len(manifest['pdfs'])} PDFs, {len(manifest['html_pages'])} HTMLs, "
        f"{len(manifest['diagrams'])} Diagrams, {len(manifest['exams'])} Exam files."
    )


if __name__ == "__main__":
    main()
