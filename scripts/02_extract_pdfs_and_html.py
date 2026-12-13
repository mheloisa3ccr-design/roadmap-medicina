"""
02_extract_pdfs_and_html.py
Extracts structured text excerpts AND embedded educational images from the
downloaded open-access PDFs and HTML guidelines using pypdf, BeautifulSoup4, and Pillow.
"""

from __future__ import annotations

import hashlib
import io
import json
import re
from pathlib import Path
from typing import Any

from bs4 import BeautifulSoup
from PIL import Image
from pypdf import PdfReader

BASE_DIR = Path(__file__).resolve().parent.parent
SRC_DIR = BASE_DIR / "data" / "extracted_sources"
PDF_DIR = SRC_DIR / "pdfs"
HTML_DIR = SRC_DIR / "htmls"
JSON_DIR = SRC_DIR / "json"
EXTRACTED_IMG_DIR = BASE_DIR / "assets" / "images" / "extracted"

EXTRACTED_IMG_DIR.mkdir(parents=True, exist_ok=True)


def clean_text(txt: str) -> str:
    txt = re.sub(r"\s+", " ", txt or "").strip()
    return txt


NOISE_MARKERS = (
    "autores da diretriz", "conselho de normatizações", "correspondência",
    "universidade federal", "universidade estadual", "hospital universitário",
    "hospital das clínicas", "faculdade de medicina", "realização: departamento",
    "abstract", "conflicts of interest", "conflitos de interesse",
    "author contributions", "funding", "acknowledgments",
)

CLINICAL_BOOST_WORDS = (
    "recomend", "meta", "classifica", "diagnóst", "diagnost", "tratament",
    "critéri", "criter", "dose", "mmhg", "mg/dl", "meq/l", "ml/min",
    "curb", "kdigo", "gina", "gold", "tabela", "quadro", "escore",
    "estágio", "estagio", "indicaç", "contraindic", "conduta", "algoritmo",
    "fármaco", "medicament", "terapêut", "manejo", "alvo",
)

SBD_LOGIN_NOISE = (
    "Informe seu e-mail para receber o código de acesso.",
    "Enviamos um código de acesso para o seu e-mail.",
    "Esse nome aparecerá no topo quando você estiver logado.",
)


def score_clinical_page(text_low: str, area_kws: list[str]) -> float:
    """Score a PDF page higher when rich in clinical recommendations and lower on front-matter/references/abbreviations."""
    if len(text_low) < 260:
        return -50.0
    score = 0.0
    for kw in area_kws:
        if kw in text_low:
            score += 3.0
    for cw in CLINICAL_BOOST_WORDS:
        if cw in text_low:
            score += 2.2
    for nw in NOISE_MARKERS:
        if nw in text_low:
            score -= 6.0
    # Penalize reference-heavy pages, abbreviation tables, or Italian translations
    numbered_refs = len(re.findall(r"\b\d{1,3}\.\s+[a-z]{2,}", text_low))
    if text_low.count("et al.") >= 3 or text_low.count("doi:") >= 2 or text_low.count(";") >= 6 or numbered_refs >= 3:
        score -= 18.0
    if "referências" in text_low[:260] or "references" in text_low[:260] or "abbreviations" in text_low[:260]:
        score -= 20.0
    if "fornisce un " in text_low or "degli studi" in text_low or "l'approccio" in text_low:
        score -= 40.0
    return score


def clean_html_boilerplate(txt: str) -> str:
    for noise in SBD_LOGIN_NOISE:
        txt = txt.replace(noise, "")
    return re.sub(r"\n{2,}", "\n", txt).strip()


def extract_pdf_text_and_images(
    pdf_path: Path,
    doc_id: str,
    area: str,
    title: str,
    week: int | None = None,
) -> dict[str, Any]:
    """Extract clinically scored text excerpts and educational figures from a PDF."""
    result: dict[str, Any] = {
        "id": doc_id,
        "area": area,
        "title": title,
        "file": str(pdf_path.relative_to(BASE_DIR)).replace("\\", "/"),
        "pages": 0,
        "excerpts": [],
        "images": [],
        "status": "ok",
    }
    if week is not None:
        result["week"] = week

    try:
        reader = PdfReader(str(pdf_path))
        result["pages"] = len(reader.pages)
    except Exception as exc:
        result["status"] = f"pdf_error:{exc}"
        return result

    keywords_by_area = {
        "cardiologia": ["hipertens", "crise", "emergência", "coronari", "infarto", "insuficiência cardíaca", "fração de ejeção", "ecg", "eletrocardiogr"],
        "pneumologia": ["asma", "fenótipo", "corticoide", "dpoc", "espirometr", "vef1", "pneumonia", "curb", "tuberculose", "rifampicina", "baciloscop"],
        "nefrologia": ["renal", "kdigo", "tfg", "albuminúria", "creatinina", "diálise", "hemodiálise", "potássio", "sódio", "acidose", "glomerul"],
        "endocrinologia": ["diabetes", "hba1c", "glicemia", "insulina", "cetoacidose", "tireoide", "tsh", "obesidade", "síndrome metabólica", "ldl", "dislipidemia"],
    }
    kws = keywords_by_area.get(area, [])

    seen_hashes: set[str] = set()
    img_count = 0
    scored_pages: list[tuple[float, int, str]] = []

    total_pages = len(reader.pages)
    if total_pages <= 40:
        # Skip trailing bibliography/references pages in shorter journal articles
        scan_limit = max(3, int(total_pages * 0.78)) if total_pages >= 6 else total_pages
        page_indices = list(range(scan_limit))
    elif total_pages <= 65:
        page_indices = list(range(total_pages))
    else:
        step = max(1, total_pages // 65)
        page_indices = list(range(0, total_pages, step))[:65]

    for page_idx in page_indices:
        page = reader.pages[page_idx]
        try:
            raw_txt = page.extract_text() or ""
        except Exception:
            raw_txt = ""

        cleaned = clean_text(raw_txt)
        low = cleaned.lower()
        sc = score_clinical_page(low, kws)
        if sc > 1.5:
            scored_pages.append((sc, page_idx + 1, cleaned))

        # Extract meaningful embedded figures (skip tiny logos/icons)
        if img_count < 3:
            try:
                for img_file in page.images:
                    data = img_file.data
                    if len(data) < 12_000:
                        continue
                    im = Image.open(io.BytesIO(data))
                    w, h = im.size
                    if w < 280 or h < 200:
                        continue
                    ratio = max(w / max(1, h), h / max(1, w))
                    if ratio > 4.2:
                        continue
                    hsh = hashlib.sha256(data).hexdigest()[:12]
                    if hsh in seen_hashes:
                        continue
                    seen_hashes.add(hsh)

                    ext = ".png"
                    out_name = f"{doc_id}_p{page_idx + 1}_{img_count + 1}{ext}"
                    out_path = EXTRACTED_IMG_DIR / out_name
                    if im.mode in ("CMYK", "P", "RGBA"):
                        im = im.convert("RGB")
                    im.save(out_path, format="PNG", optimize=True)
                    img_count += 1
                    result["images"].append({
                        "src": f"assets/images/extracted/{out_name}",
                        "page": page_idx + 1,
                        "width": w,
                        "height": h,
                        "title": f"{title} (Figura p. {page_idx + 1})",
                    })
                    if img_count >= 3:
                        break
            except Exception:
                pass

    scored_pages.sort(key=lambda item: (-item[0], item[1]))
    for _, pg_num, txt in scored_pages[:4]:
        result["excerpts"].append({
            "page": pg_num,
            "snippet": txt[:1200] + ("..." if len(txt) > 1200 else ""),
        })

    # Fallback if strict score yielded nothing
    if not result["excerpts"] and total_pages > 0:
        for idx in range(min(3, total_pages)):
            try:
                c = clean_text(reader.pages[idx].extract_text() or "")
                if len(c) > 200:
                    result["excerpts"].append({"page": idx + 1, "snippet": c[:1100]})
                    if len(result["excerpts"]) >= 2:
                        break
            except Exception:
                pass

    return result


def extract_hypertensive_crisis_chapter(pdf_path: Path, parent_doc: dict[str, Any]) -> dict[str, Any] | None:
    """Extract hypertensive crisis (Urgência/Emergência) pages from HAS guidelines specifically for Cardio Week 2."""
    if not pdf_path.exists():
        return None
    try:
        reader = PdfReader(str(pdf_path))
    except Exception:
        return None

    hits: list[tuple[float, int, str]] = []
    crisis_kws = ("crise hipertensiva", "emergência hipertensiva", "urgência hipertensiva", "nitroprussiato", "lesão de órgão-alvo")
    for idx, page in enumerate(reader.pages):
        try:
            txt = clean_text(page.extract_text() or "")
        except Exception:
            continue
        low = txt.lower()
        cnt = sum(1 for k in crisis_kws if k in low)
        if cnt >= 2 and "referências" not in low[:200]:
            hits.append((cnt + score_clinical_page(low, list(crisis_kws)), idx + 1, txt))

    if not hits:
        return None
    hits.sort(key=lambda h: (-h[0], h[1]))
    return {
        "id": f"{parent_doc['id']}_crise_w2",
        "area": "cardiologia",
        "week": 2,
        "title": f"{parent_doc['title']} — Capítulo Crises Hipertensivas",
        "file": str(pdf_path.relative_to(BASE_DIR)).replace("\\", "/"),
        "pages": len(reader.pages),
        "excerpts": [
            {"page": pg, "snippet": tx[:1200] + ("..." if len(tx) > 1200 else "")}
            for _, pg, tx in hits[:3]
        ],
        "images": [],
        "status": "ok",
    }


def extract_html_guideline(
    html_path: Path,
    doc_id: str,
    area: str,
    title: str,
    week: int | None = None,
) -> dict[str, Any]:
    """Extract clean clinical recommendation text from SBD / guideline HTML files."""
    res: dict[str, Any] = {
        "id": doc_id,
        "area": area,
        "title": title,
        "file": str(html_path.relative_to(BASE_DIR)).replace("\\", "/"),
        "excerpts": [],
        "status": "ok",
    }
    if week is not None:
        res["week"] = week
    try:
        soup = BeautifulSoup(html_path.read_text(encoding="utf-8", errors="ignore"), "lxml")
        for tag in soup(["script", "style", "nav", "footer", "header"]):
            tag.decompose()
        main = soup.find("main") or soup.find("article") or soup.body
        if not main:
            return res

        blocks: list[str] = []
        for el in main.find_all(["h1", "h2", "h3", "p", "li"]):
            txt = clean_html_boilerplate(clean_text(el.get_text(" ", strip=True)))
            if len(txt) > 35 and not any(skip in txt.lower() for skip in ("cookies", "política de privacidade", "copyright", "menu", "código de acesso")):
                blocks.append(txt)
        joined = clean_html_boilerplate("\n".join(blocks[:32]))
        if joined:
            res["excerpts"].append({
                "page": 1,
                "snippet": joined[:1450] + ("..." if len(joined) > 1450 else ""),
            })
    except Exception as exc:
        res["status"] = f"html_error:{exc}"
    return res


def main() -> None:
    manifest_path = JSON_DIR / "fetch_manifest.json"
    if not manifest_path.exists():
        raise FileNotFoundError("Run 01_fetch_open_sources.py first!")

    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    extracted: dict[str, Any] = {"pdfs": [], "htmls": [], "diagrams": manifest.get("diagrams", [])}

    print("[1/2] Extracting text & images from guideline PDFs...")
    crisis_extracted = False
    for item in manifest.get("pdfs", []):
        rel_path = item.get("path")
        if not rel_path:
            continue
        pdf_path = BASE_DIR / rel_path
        if not pdf_path.exists():
            continue
        info = extract_pdf_text_and_images(
            pdf_path,
            item["id"],
            item.get("area", "geral"),
            item.get("title", item["id"]),
            week=item.get("week"),
        )
        extracted["pdfs"].append(info)
        print(f"  - {item['id']}: {info['pages']} pgs, {len(info['excerpts'])} excerpts, {len(info['images'])} imgs")
        if item["id"].startswith("sbc_has_") and not crisis_extracted:
            crisis_info = extract_hypertensive_crisis_chapter(pdf_path, item)
            if crisis_info:
                extracted["pdfs"].append(crisis_info)
                crisis_extracted = True
                print(f"  - {crisis_info['id']}: {len(crisis_info['excerpts'])} crisis excerpts (Cardio W2)")

    print("[2/2] Extracting text from HTML guidelines (SBD, etc.)...")
    for item in manifest.get("html_pages", []):
        rel_path = item.get("path")
        if not rel_path or item.get("id", "").startswith(("inep_", "conitec_", "ms_", "sbd_home")):
            continue
        html_path = BASE_DIR / rel_path
        if not html_path.exists():
            continue
        info = extract_html_guideline(
            html_path,
            item["id"],
            item.get("area", "endocrinologia"),
            item.get("title") or item["id"],
            week=item.get("week"),
        )
        extracted["htmls"].append(info)
        print(f"  - {item['id']}: {len(info['excerpts'])} excerpts")

    out_path = JSON_DIR / "extracted_content.json"
    out_path.write_text(json.dumps(extracted, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Extraction finished! Saved to {out_path}")


if __name__ == "__main__":
    main()
