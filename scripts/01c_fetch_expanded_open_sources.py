"""
01c_fetch_expanded_open_sources.py
Additive OCP collector that expands data/extracted_sources/json/fetch_manifest.json
with trustworthy open-access PDFs, guidelines, and CC/PD medical diagrams for
every week (1-4) across Cardiologia, Pneumologia, Endocrinologia, and Nefrologia.
"""

from __future__ import annotations

import hashlib
import io
import json
import re
import time
from pathlib import Path
from typing import Any
from urllib.parse import urljoin, urlparse

import requests
from bs4 import BeautifulSoup
from PIL import Image

BASE_DIR = Path(__file__).resolve().parent.parent
SRC_DIR = BASE_DIR / "data" / "extracted_sources"
PDF_DIR = SRC_DIR / "pdfs"
HTML_DIR = SRC_DIR / "htmls"
DIAG_DIR = BASE_DIR / "assets" / "images" / "open_diagrams"
JSON_DIR = SRC_DIR / "json"

for d in (PDF_DIR, HTML_DIR, DIAG_DIR, JSON_DIR):
    d.mkdir(parents=True, exist_ok=True)

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.8",
}
WIKI_HEADERS = {
    "User-Agent": "ClinMedStudyRoadmap/1.1 (academic-open-education) python-requests",
}

SESSION = requests.Session()
SESSION.headers.update(HEADERS)

ALLOWED_WIKI_LICENSES = ("cc", "public domain", "pd", "gfdl", "mit", "gpl")


def sha256_short(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()[:16]


def download_file(
    url: str,
    dest: Path,
    *,
    headers: dict[str, str] | None = None,
    timeout: int = 35,
    min_bytes: int = 1200,
    expect_pdf: bool = False,
    expect_image: bool = False,
) -> dict[str, Any]:
    if dest.exists() and dest.stat().st_size >= min_bytes:
        raw = dest.read_bytes()
        return {
            "url": url,
            "path": str(dest.relative_to(BASE_DIR)).replace("\\", "/"),
            "status": "cached",
            "bytes": len(raw),
            "sha256": sha256_short(raw),
        }

    try:
        resp = SESSION.get(url, headers=headers or HEADERS, timeout=timeout, allow_redirects=True)
        if resp.status_code != 200:
            return {"url": url, "status": f"http_{resp.status_code}", "bytes": 0}
        raw = resp.content
        if len(raw) < min_bytes:
            return {"url": url, "status": "too_small", "bytes": len(raw)}
        ctype = (resp.headers.get("Content-Type") or "").lower()
        if expect_pdf and not (raw[:5] == b"%PDF-" or "application/pdf" in ctype):
            return {"url": url, "final_url": resp.url, "status": "not_pdf", "bytes": len(raw)}
        if expect_image:
            if dest.suffix.lower() == ".svg":
                txt = raw[:1024].decode("utf-8", errors="ignore").lower()
                if "<svg" not in txt:
                    return {"url": url, "status": "invalid_svg", "bytes": len(raw)}
            else:
                try:
                    im = Image.open(io.BytesIO(raw))
                    im.verify()
                except Exception:
                    return {"url": url, "status": "invalid_image", "bytes": len(raw)}

        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(raw)
        return {
            "url": url,
            "final_url": resp.url,
            "path": str(dest.relative_to(BASE_DIR)).replace("\\", "/"),
            "status": "downloaded",
            "bytes": len(raw),
            "sha256": sha256_short(raw),
        }
    except Exception as exc:
        return {"url": url, "status": f"error:{type(exc).__name__}", "detail": str(exc)[:160]}


def upsert_by_id(entries: list[dict[str, Any]], new_entry: dict[str, Any]) -> None:
    eid = new_entry.get("id")
    for idx, cur in enumerate(entries):
        if cur.get("id") == eid:
            entries[idx] = new_entry
            return
    entries.append(new_entry)


def fetch_direct_pdfs(manifest: dict[str, Any]) -> None:
    targets = [
        {
            "id": "ms_tuberculose_bvsms",
            "area": "pneumologia",
            "week": 4,
            "title": "Manual de Recomendações para o Controle da Tuberculose no Brasil (MS/BVSMS)",
            "url": "https://bvsms.saude.gov.br/bvs/publicacoes/manual_recomendacoes_controle_tuberculose_brasil_2_ed.pdf",
            "filename": "pneumo_ms_tuberculose_bvsms.pdf",
        },
        {
            "id": "sbc_has_2025_direct",
            "area": "cardiologia",
            "week": 1,
            "title": "Diretriz Brasileira de Hipertensão Arterial – 2025 (SBC/SBN/SBH)",
            "url": "https://abccardiol.org/wp-content/uploads/articles_xml/0066-782x-abc-122-09-e20250624/0066-782x-abc-122-09-e20250624.pdf",
            "filename": "cardio_sbc_has_2025.pdf",
        },
        {
            "id": "sbc_scc_2025_direct",
            "area": "cardiologia",
            "week": 3,
            "title": "Diretriz de Síndrome Coronariana Crônica – 2025 (SBC)",
            "url": "https://abccardiol.org/wp-content/uploads/articles_xml/0066-782x-abc-122-09-e20250619/0066-782x-abc-122-09-e20250619.pdf",
            "filename": "cardio_sbc_scc_2025.pdf",
        },
    ]
    for item in targets:
        res = download_file(item["url"], PDF_DIR / item["filename"], timeout=45, expect_pdf=True)
        print(f"  [direct] {item['id']}: {res.get('status')} ({res.get('bytes', 0)} B)")
        if res.get("status") in ("downloaded", "cached"):
            upsert_by_id(manifest["pdfs"], {
                "id": item["id"],
                "area": item["area"],
                "week": item["week"],
                "title": item["title"],
                **res,
            })


def scrape_scielo_abc_2025(manifest: dict[str, Any]) -> None:
    """Resolve DBHA 2025 & SCC 2025 PDFs from ABC Cardiol 2025 issue page on SciELO."""
    issue_url = "https://www.scielo.br/j/abc/i/2025.v122n9/"
    try:
        r = SESSION.get(issue_url, timeout=25)
        if r.status_code != 200:
            print(f"  [scielo-abc] HTTP {r.status_code}")
            return
        soup = BeautifulSoup(r.text, "lxml")
        for a in soup.find_all("a", href=True):
            href = urljoin(issue_url, a["href"])
            txt = a.get_text(" ", strip=True)
            low = f"{txt} {href}".lower()
            if "format=pdf" not in low and ".pdf" not in low:
                continue
            if "hipertens" in low or "hypertension" in low:
                res = download_file(href, PDF_DIR / "cardio_sbc_has_2025.pdf", timeout=40, expect_pdf=True)
                print(f"  [scielo-abc] sbc_has_2025: {res.get('status')} ({res.get('bytes', 0)} B)")
                if res.get("status") in ("downloaded", "cached"):
                    upsert_by_id(manifest["pdfs"], {
                        "id": "sbc_has_2025",
                        "area": "cardiologia",
                        "week": 1,
                        "title": "Diretriz Brasileira de Hipertensão Arterial – 2025 (SBC/SBN/SBH)",
                        **res,
                    })
                    break
    except Exception as exc:
        print(f"  [scielo-abc] error: {exc}")


FOREIGN_LANG_MARKERS = (
    "italian", "italiana", "_it.", "-it.", "_it_", "-it-",
    "spanish", "espanol", "french", "german", "chinese", "japanese",
    "russian", "turkish", "polish", "arabic", "korean", "translation",
)


def scrape_kdigo_pdfs(manifest: dict[str, Any]) -> None:
    """Locate official English KDIGO guideline PDFs directly from kdigo.org/guidelines/* pages."""
    pages = [
        ("nefro_kdigo_aki", "nefrologia", 2, "KDIGO Clinical Practice Guideline for Acute Kidney Injury", "https://kdigo.org/guidelines/acute-kidney-injury/", "nefro_kdigo_aki.pdf"),
        ("nefro_kdigo_ckd_2024", "nefrologia", 3, "KDIGO 2024 Clinical Practice Guideline for CKD", "https://kdigo.org/guidelines/ckd-evaluation-and-management/", "nefro_kdigo_ckd_2024.pdf"),
        ("nefro_kdigo_gn", "nefrologia", 4, "KDIGO Clinical Practice Guideline for Glomerular Diseases", "https://kdigo.org/guidelines/gd/", "nefro_kdigo_gn.pdf"),
    ]
    extracted_img_dir = BASE_DIR / "assets" / "images" / "extracted"
    for doc_id, area, wk, title, page_url, fname in pages:
        try:
            r = SESSION.get(page_url, timeout=25)
            if r.status_code != 200:
                print(f"  [kdigo] {doc_id}: HTTP {r.status_code}")
                continue
            soup = BeautifulSoup(r.text, "lxml")
            pdf_links: list[str] = []
            for a in soup.find_all("a", href=True):
                href = urljoin(page_url, a["href"])
                txt = a.get_text(" ", strip=True).lower()
                low = href.lower()
                if ".pdf" not in low or "wp-content/uploads" not in low or "draft" in low:
                    continue
                if any(m in low or m in txt for m in FOREIGN_LANG_MARKERS):
                    continue
                if "executive" in low or "guideline" in low or "summary" in low or "ckd" in low or "aki" in low or "gd" in low:
                    pdf_links.append(href)
            # Prefer official English full guideline / executive summary
            pdf_links.sort(key=lambda u: (0 if "guideline" in u.lower() else 1, 0 if "2012" in u.lower() or "2024" in u.lower() or "2021" in u.lower() else 1, len(u)))
            picked = pdf_links[0] if pdf_links else None
            dest = PDF_DIR / fname
            if doc_id == "nefro_kdigo_aki":
                # Replace prior Italian AKI PDF and its extracted images
                if dest.exists():
                    try:
                        dest.unlink()
                    except Exception:
                        pass
                for old_im in extracted_img_dir.glob("nefro_kdigo_aki_p*"):
                    try:
                        old_im.unlink()
                    except Exception:
                        pass
                manifest["pdfs"] = [p for p in manifest.get("pdfs", []) if p.get("id") != "nefro_kdigo_aki"]
            if not picked:
                print(f"  [kdigo] {doc_id}: no English PDF link found")
                continue
            res = download_file(picked, dest, timeout=45, expect_pdf=True)
            print(f"  [kdigo] {doc_id} ({picked}): {res.get('status')} ({res.get('bytes', 0)} B)")
            if res.get("status") in ("downloaded", "cached"):
                upsert_by_id(manifest["pdfs"], {
                    "id": doc_id,
                    "area": area,
                    "week": wk,
                    "title": title,
                    **res,
                })
        except Exception as exc:
            print(f"  [kdigo] {doc_id} error: {exc}")


def fetch_europepmc_society_articles(manifest: dict[str, Any]) -> None:
    """Query Europe PMC strictly with TITLE filters for relevant clinical guidelines & reviews."""
    # Remove any off-topic cached hits from prior loose query
    stale_ids = {
        "cardio_scc_epmc", "cardio_crise_epmc", "endo_sbem_hipo_epmc",
        "endo_sbem_nodulo_epmc", "endo_dislip_sbc_epmc", "nefro_sbn_hidroelet_epmc",
        "pneumo_sbpt_dpoc_epmc",
    }
    manifest["pdfs"] = [p for p in manifest.get("pdfs", []) if p.get("id") not in stale_ids]

    queries = [
        ("cardio_scc_epmc", "cardiologia", 3, 'JOURNAL:"Arq Bras Cardiol" AND TITLE:"Chronic Coronary" AND NOT TITLE:"Erratum"', "cardio_scc_epmc.pdf"),
        ("cardio_crise_epmc", "cardiologia", 2, 'TITLE:("hypertensive crisis" OR "hypertensive emergencies") AND (TITLE:management OR TITLE:review)', "cardio_crise_epmc.pdf"),
        ("endo_sbem_nodulo_epmc", "endocrinologia", 3, 'JOURNAL:"Arch Endocrinol Metab" AND TITLE:("thyroid nodule" OR "differentiated thyroid")', "endo_sbem_nodulo.pdf"),
        ("endo_dislip_sbc_epmc", "endocrinologia", 4, 'JOURNAL:"Arq Bras Cardiol" AND TITLE:("Dyslipidemia" OR "Dyslipidemias")', "endo_sbc_dislip.pdf"),
        ("nefro_sbn_hidroelet_epmc", "nefrologia", 1, 'TITLE:("hyponatremia" OR "hyperkalemia") AND (TITLE:diagnosis OR TITLE:management OR JOURNAL:"J Bras Nefrol")', "nefro_sbn_hidroelet.pdf"),
        ("pneumo_sbpt_dpoc_epmc", "pneumologia", 2, 'JOURNAL:"J Bras Pneumol" AND TITLE:("COPD" OR "chronic obstructive pulmonary disease") AND TITLE:("management" OR "guidelines" OR "spirometry")', "pneumo_sbpt_dpoc.pdf"),
    ]

    api_url = "https://www.ebi.ac.uk/europepmc/webservices/rest/search"
    for doc_id, area, wk, q, fname in queries:
        fpath = PDF_DIR / fname
        if fpath.exists():
            try:
                fpath.unlink()
            except Exception:
                pass
        try:
            r = SESSION.get(
                api_url,
                params={"query": f"({q}) AND OPEN_ACCESS:Y", "resultType": "core", "pageSize": 5, "format": "json"},
                timeout=20,
            )
            if r.status_code != 200:
                print(f"  [epmc] {doc_id}: HTTP {r.status_code}")
                continue
            results = (r.json().get("resultList") or {}).get("result") or []
            downloaded = False
            for rec in results:
                pmcid = rec.get("pmcid")
                urls = ((rec.get("fullTextUrlList") or {}).get("fullTextUrl")) or []
                cand_urls = [u.get("url") for u in urls if u.get("documentStyle") == "pdf" and u.get("url")]
                if pmcid:
                    cand_urls.append(f"https://europepmc.org/backend/ptpmcrender.fcgi?accid={pmcid}&blobtype=pdf")
                for purl in cand_urls:
                    res = download_file(purl, fpath, timeout=35, expect_pdf=True)
                    if res.get("status") in ("downloaded", "cached"):
                        title = f"{rec.get('title') or doc_id} ({rec.get('pubYear') or ''})".strip()
                        upsert_by_id(manifest["pdfs"], {
                            "id": doc_id,
                            "area": area,
                            "week": wk,
                            "title": title,
                            **res,
                        })
                        print(f"  [epmc] {doc_id}: {res.get('status')} ({res.get('bytes', 0)} B) -> {title[:58]}")
                        downloaded = True
                        break
                if downloaded:
                    break
            if not downloaded:
                print(f"  [epmc] {doc_id}: no PDF downloaded ({len(results)} records)")
            time.sleep(0.15)
        except Exception as exc:
            print(f"  [epmc] {doc_id} error: {exc}")


def fetch_expanded_wikimedia_diagrams(manifest: dict[str, Any]) -> None:
    """Search Wikimedia Commons File namespace and download verified English/neutral CC/PD diagrams per (area, week)."""
    targets = [
        ("raas_system", "cardiologia", 1, ["Renin-angiotensin system.png", "Renin-angiotensin-aldosterone system"]),
        ("heart_chambers_diagram", "cardiologia", 4, ["Heart diagram-en.svg", "Diagram of the human heart"]),
        ("asthma_airway", "pneumologia", 1, ["Asthma attack-illustration NIH.jpg", "Asthma normal airway"]),
        ("pneumonia_alveoli", "pneumologia", 3, ["Blausen 0740 Pneumonia.png", "Pneumonia alveoli"]),
        ("tuberculosis_lungs", "pneumologia", 4, ["Tuberculosis symptoms.svg", "Tuberculosis x-ray"]),
        ("pancreas_insulin", "endocrinologia", 1, ["Blausen 0698 PancreasTissue.png", "Glycemia regulation-en", "Blood sugar regulation"]),
        ("atherosclerosis_diagram", "endocrinologia", 4, ["Artery with atherosclerosis progression.png", "Blausen 0056 Atherosclerosis"]),
        ("hemodialysis_diagram", "nefrologia", 3, ["Blausen 0467 Hemodialysis.png", "Hemodialysis-en.svg"]),
        ("glomerulus_diagram", "nefrologia", 4, ["Kidney Glomerulus Cell Types.png", "Renal corpuscle"]),
    ]

    api_url = "https://commons.wikimedia.org/w/api.php"
    for img_id, area, wk, search_terms in targets:
        # Remove old wrong-language cached files for this img_id if replacing
        picked_info = None
        picked_title = ""
        for term in search_terms:
            try:
                is_exact_file = term.lower().endswith((".svg", ".png", ".jpg"))
                if is_exact_file:
                    titles_to_check = [f"File:{term}"]
                else:
                    r = SESSION.get(
                        api_url,
                        params={
                            "action": "query",
                            "list": "search",
                            "srsearch": f"{term} filetype:bitmap|drawing",
                            "srnamespace": 6,
                            "srlimit": 8,
                            "format": "json",
                        },
                        headers=WIKI_HEADERS,
                        timeout=20,
                    )
                    hits = (r.json().get("query") or {}).get("search") or []
                    titles_to_check = [h.get("title") or "" for h in hits]

                for title in titles_to_check:
                    low_t = title.lower()
                    if not (low_t.endswith(".svg") or low_t.endswith(".png") or low_t.endswith(".jpg")):
                        continue
                    # Skip non-PT/EN localized filename suffixes
                    if re.search(r"-(?:vi|tr|bg|ar|ru|zh|ja|ko|uk|he|fa|ta|hi|th)\.(?:svg|png|jpg)$", low_t) or " bg." in low_t:
                        continue
                    r2 = SESSION.get(
                        api_url,
                        params={
                            "action": "query",
                            "titles": title,
                            "prop": "imageinfo",
                            "iiprop": "url|extmetadata|mime",
                            "format": "json",
                        },
                        headers=WIKI_HEADERS,
                        timeout=20,
                    )
                    pages = (r2.json().get("query") or {}).get("pages") or {}
                    for page in pages.values():
                        infos = page.get("imageinfo") or []
                        if not infos:
                            continue
                        info = infos[0]
                        extmeta = info.get("extmetadata") or {}
                        lic = ((extmeta.get("LicenseShortName") or {}).get("value") or "").lower()
                        if any(k in lic for k in ALLOWED_WIKI_LICENSES):
                            picked_info = info
                            picked_title = title
                            break
                    if picked_info:
                        break
                if picked_info:
                    break
            except Exception:
                continue

        if not picked_info:
            print(f"  [wiki] {img_id}: no licensed diagram found")
            continue

        img_url = picked_info.get("url")
        if not img_url:
            continue
        ext = Path(urlparse(img_url).path).suffix.lower() or ".png"
        if ext not in (".svg", ".png", ".jpg", ".jpeg"):
            ext = ".png"
        dest = DIAG_DIR / f"{img_id}{ext}"
        # Remove any stale extension for this img_id before saving new file
        for old_f in DIAG_DIR.glob(f"{img_id}.*"):
            if old_f != dest:
                try:
                    old_f.unlink()
                except Exception:
                    pass
        if dest.exists():
            # Check if manifest already has exact same picked_title; if changed, overwrite!
            cur_entry = next((d for d in manifest.get("diagrams", []) if d.get("id") == img_id), None)
            if not cur_entry or cur_entry.get("title") != picked_title.replace("File:", ""):
                try:
                    dest.unlink()
                except Exception:
                    pass
        dl = download_file(img_url, dest, headers=WIKI_HEADERS, min_bytes=400, expect_image=True)
        print(f"  [wiki] {img_id} ({picked_title}): {dl.get('status')} ({dl.get('bytes', 0)} B)")
        if dl.get("status") in ("downloaded", "cached"):
            extmeta = picked_info.get("extmetadata") or {}
            lic_str = (extmeta.get("LicenseShortName") or {}).get("value", "Wikimedia Commons")
            artist = re.sub(r"<[^>]+>", "", (extmeta.get("Artist") or {}).get("value", "Wikimedia contributor")).strip()
            upsert_by_id(manifest["diagrams"], {
                "id": img_id,
                "area": area,
                "week": wk,
                "title": picked_title.replace("File:", ""),
                "license": lic_str,
                "attribution": artist[:120],
                **dl,
            })
        time.sleep(0.15)


def main() -> None:
    man_path = JSON_DIR / "fetch_manifest.json"
    if man_path.exists():
        manifest = json.loads(man_path.read_text(encoding="utf-8"))
    else:
        manifest = {"pdfs": [], "html_pages": [], "diagrams": [], "exams": []}

    manifest.setdefault("pdfs", [])
    manifest.setdefault("html_pages", [])
    manifest.setdefault("diagrams", [])
    manifest.setdefault("exams", [])

    print("[1/4] Fetching verified direct official PDFs...")
    fetch_direct_pdfs(manifest)

    print("[2/4] Resolving ABC Cardiol 2025 / KDIGO official guideline PDFs...")
    scrape_scielo_abc_2025(manifest)
    scrape_kdigo_pdfs(manifest)

    print("[3/4] Fetching Europe PMC Brazilian society articles (SBC, SBEM, SBN, SBPT)...")
    fetch_europepmc_society_articles(manifest)

    print("[4/4] Fetching Wikimedia Commons CC/PD diagrams for remaining weeks...")
    fetch_expanded_wikimedia_diagrams(manifest)

    man_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    valid_pdfs = sum(1 for p in manifest["pdfs"] if p.get("status") in ("downloaded", "cached"))
    valid_diags = sum(1 for d in manifest["diagrams"] if d.get("status") in ("downloaded", "cached"))
    print(f"Done! Manifest updated at {man_path} ({valid_pdfs} active PDFs, {valid_diags} active diagrams)")


if __name__ == "__main__":
    main()
