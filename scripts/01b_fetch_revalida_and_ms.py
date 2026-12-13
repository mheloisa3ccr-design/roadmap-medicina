"""
01b_fetch_revalida_and_ms.py
Fetches INEP Revalida 2020-2025 year sub-pages (`.../provas-e-gabaritos/2024` etc.)
to download real Prova Objetiva PDFs & Gabaritos Definitivos, plus KDIGO 2024 CKD PDF,
MS Tuberculose Manual PDF, and MS PCDTs (Asma, DPOC, DM1, DM2, DRC, Obesidade).
"""

from __future__ import annotations

import hashlib
import json
import re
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
JSON_DIR = SRC_DIR / "json"

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.8",
}
SESSION = requests.Session()
SESSION.headers.update(HEADERS)


def download_file(url: str, dest: Path, expect_pdf: bool = False, timeout: int = 35) -> dict[str, Any]:
    if dest.exists() and dest.stat().st_size > 1000:
        return {"url": url, "path": str(dest.relative_to(BASE_DIR)).replace("\\", "/"), "status": "cached", "bytes": dest.stat().st_size}
    try:
        r = SESSION.get(url, timeout=timeout, allow_redirects=True)
        if r.status_code != 200:
            return {"url": url, "status": f"http_{r.status_code}", "bytes": 0}
        if expect_pdf and not (r.content[:5] == b"%PDF-" or "pdf" in r.headers.get("Content-Type", "").lower()):
            return {"url": url, "final_url": r.url, "status": "not_pdf", "bytes": len(r.content)}
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(r.content)
        return {
            "url": url,
            "final_url": r.url,
            "path": str(dest.relative_to(BASE_DIR)).replace("\\", "/"),
            "status": "downloaded",
            "bytes": len(r.content),
            "sha256": hashlib.sha256(r.content).hexdigest()[:16],
        }
    except Exception as exc:
        return {"url": url, "status": f"error:{type(exc).__name__}", "detail": str(exc)[:160]}


def fetch_revalida_years(manifest: dict[str, Any]) -> None:
    index_html = (HTML_DIR / "inep_revalida_provas.html").read_text(encoding="utf-8", errors="ignore")
    soup = BeautifulSoup(index_html, "lxml")
    tab_urls: list[tuple[str, str]] = []
    for div in soup.find_all("div", class_="tab-content"):
        y = div.get("data-id", "")
        u = div.get("data-url", "")
        if y and u and re.match(r"202[0-6]", y):
            tab_urls.append((y, u))

    print(f"Found {len(tab_urls)} Revalida year tabs:", [y for y, _ in tab_urls])
    for year, tab_url in tab_urls:
        sub_file = HTML_DIR / f"inep_revalida_{year}.html"
        meta = download_file(tab_url, sub_file, timeout=25)
        if not sub_file.exists():
            print(f"  - Revalida {year} tab failed: {meta.get('status')}")
            continue
        sub_soup = BeautifulSoup(sub_file.read_text(encoding="utf-8", errors="ignore"), "lxml")
        links = []
        for a in sub_soup.find_all("a", href=True):
            href = urljoin(tab_url, a["href"])
            txt = a.get_text(" ", strip=True)
            comb = f"{txt} {href}".lower()
            if ".pdf" not in href.lower():
                continue
            if any(skip in comb for skip in ("2a_etapa", "2ª", "habilidades", "discursiva", "padrao", "padrão", "preliminar")):
                continue
            is_gab = "gabarito" in comb
            is_prova = ("prova" in comb or "objetiva" in comb or "caderno" in comb) and not is_gab
            if not (is_gab or is_prova):
                continue
            kind = "gabarito" if is_gab else "prova"
            slug = re.sub(r"[^a-zA-Z0-9_-]", "_", Path(urlparse(href).path).name)[:60]
            if not slug.lower().endswith(".pdf"):
                slug += ".pdf"
            fname = f"revalida_{year}_{kind}_{slug}"
            links.append((kind, href, fname, txt))

        # Keep up to 4 files per year (e.g., .1 and .2 Prova + Gabarito)
        seen = set()
        kept = 0
        for kind, href, fname, txt in links:
            if href in seen:
                continue
            seen.add(href)
            res = download_file(href, EXAMS_DIR / fname, expect_pdf=True, timeout=45)
            manifest["exams"].append({
                "source": "INEP Revalida",
                "year": int(year),
                "kind": kind,
                "title": txt or fname,
                **res,
            })
            print(f"  - [{year}] {kind}: {res.get('status')} ({res.get('bytes', 0)} B) -> {fname}")
            kept += 1
            if kept >= 4:
                break


def fetch_kdigo_and_ms_docs(manifest: dict[str, Any]) -> None:
    # 1. KDIGO CKD 2024 page -> find executive summary / full guideline PDF
    kdigo_page = HTML_DIR / "kdigo_ckd_2024.html"
    download_file("https://kdigo.org/guidelines/ckd-evaluation-and-management/", kdigo_page, timeout=25)
    if kdigo_page.exists():
        ksoup = BeautifulSoup(kdigo_page.read_text(encoding="utf-8", errors="ignore"), "lxml")
        for a in ksoup.find_all("a", href=True):
            href = a["href"]
            if ".pdf" in href.lower() and ("2024" in href or "ckd" in href.lower()):
                if any(k in href.lower() for k in ("executive", "guideline", "takeaways")):
                    fname = "nefro_kdigo_2024_" + re.sub(r"[^a-zA-Z0-9_-]", "_", Path(urlparse(href).path).name)[:50]
                    if not fname.endswith(".pdf"):
                        fname += ".pdf"
                    res = download_file(href, PDF_DIR / fname, expect_pdf=True)
                    manifest["pdfs"].append({"id": fname[:-4], "area": "nefrologia", "title": a.get_text(" ", strip=True) or "KDIGO 2024 CKD", **res})
                    print(f"  - KDIGO PDF: {res.get('status')} -> {fname}")
                    if res.get("status") in ("downloaded", "cached"):
                        break

    # 2. MS Tuberculose page -> find manual PDF
    tb_page = HTML_DIR / "ms_tb_pub.html"
    download_file("https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/t/tuberculose/publicacoes", tb_page, timeout=25)
    if tb_page.exists():
        tsoup = BeautifulSoup(tb_page.read_text(encoding="utf-8", errors="ignore"), "lxml")
        for a in tsoup.find_all("a", href=True):
            href = urljoin("https://www.gov.br", a["href"])
            txt = (a.get_text(" ", strip=True) + " " + href).lower()
            if ".pdf" in href.lower() and "manual" in txt and "tuberculose" in txt:
                res = download_file(href, PDF_DIR / "pneumo_ms_tuberculose.pdf", expect_pdf=True)
                manifest["pdfs"].append({"id": "ms_tuberculose_manual", "area": "pneumologia", "title": "Manual de Recomendações para o Controle da Tuberculose no Brasil (MS)", **res})
                print(f"  - MS TB Manual: {res.get('status')}")
                if res.get("status") in ("downloaded", "cached"):
                    break

    # 3. MS PCDT index page
    pcdt_url = "https://www.gov.br/saude/pt-br/assuntos/pcdt"
    pcdt_page = HTML_DIR / "ms_pcdt_index.html"
    download_file(pcdt_url, pcdt_page, timeout=25)
    if pcdt_page.exists():
        psoup = BeautifulSoup(pcdt_page.read_text(encoding="utf-8", errors="ignore"), "lxml")
        targets = {
            "asma": ("pneumologia", "pneumo_pcdt_asma.pdf"),
            "dpoc": ("pneumologia", "pneumo_pcdt_dpoc.pdf"),
            "pulmonar obstrutiva": ("pneumologia", "pneumo_pcdt_dpoc.pdf"),
            "diabete melito tipo 1": ("endocrinologia", "endo_pcdt_dm1.pdf"),
            "diabetes melito tipo 1": ("endocrinologia", "endo_pcdt_dm1.pdf"),
            "diabete melito tipo 2": ("endocrinologia", "endo_pcdt_dm2.pdf"),
            "diabetes melito tipo 2": ("endocrinologia", "endo_pcdt_dm2.pdf"),
            "doenca renal cronica": ("nefrologia", "nefro_pcdt_drc.pdf"),
            "doença renal crônica": ("nefrologia", "nefro_pcdt_drc.pdf"),
            "sobrepeso e obesidade": ("endocrinologia", "endo_pcdt_obesidade.pdf"),
        }
        seen_f = set()
        for a in psoup.find_all("a", href=True):
            href = urljoin(pcdt_url, a["href"])
            txt = (a.get_text(" ", strip=True) + " " + href).lower()
            for k, (area, fname) in targets.items():
                if fname in seen_f:
                    continue
                if k in txt and ".pdf" in href.lower():
                    seen_f.add(fname)
                    res = download_file(href, PDF_DIR / fname, expect_pdf=True)
                    manifest["pdfs"].append({"id": fname[:-4], "area": area, "title": a.get_text(" ", strip=True) or fname, **res})
                    print(f"  - PCDT {fname}: {res.get('status')}")


def main() -> None:
    mpath = JSON_DIR / "fetch_manifest.json"
    manifest = json.loads(mpath.read_text(encoding="utf-8")) if mpath.exists() else {"pdfs": [], "html_pages": [], "diagrams": [], "exams": []}
    print("[1/2] Fetching Revalida 2020-2025 PDFs & Gabaritos...")
    fetch_revalida_years(manifest)
    print("[2/2] Fetching KDIGO 2024, MS Tuberculose & MS PCDTs...")
    fetch_kdigo_and_ms_docs(manifest)
    mpath.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Updated manifest: {len(manifest['exams'])} exam entries, {len(manifest['pdfs'])} PDFs.")


if __name__ == "__main__":
    main()
