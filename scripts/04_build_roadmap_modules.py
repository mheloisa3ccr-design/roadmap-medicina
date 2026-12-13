"""
04_build_roadmap_modules.py
Builds the Open-Closed (OCP) JavaScript overlay bundles from the extracted
PDFs, HTMLs, extracted images, and parsed Revalida 2020-2025 questions, and
auto-generates data/manifest.js so the user can drop new modules into
data/modules/ or data/custom/ and re-run without modifying any core UI files.
"""

from __future__ import annotations

import json
import re
from pathlib import Path
from typing import Any

BASE_DIR = Path(__file__).resolve().parent.parent
JSON_DIR = BASE_DIR / "data" / "extracted_sources" / "json"
MOD_DIR = BASE_DIR / "data" / "modules"
SIM_DIR = BASE_DIR / "data" / "simulados"
CUSTOM_DIR = BASE_DIR / "data" / "custom"


STATIC_DIAGRAM_IDS = {
    "ecg_stemi_localisation", "ecg_precordial_leads", "ecg_12lead_normal",
    "spirometry_curves", "flow_volume_loop", "nephron_diagram", "thyroid_system",
}


def map_doc_to_week(area: str, doc_id: str, title: str, explicit_week: int | None = None) -> int:
    if isinstance(explicit_week, int) and 1 <= explicit_week <= 4:
        return explicit_week
    low = f"{doc_id} {title}".lower()
    if area == "cardiologia":
        if "crise" in low or "emerg" in low:
            return 2
        if "ecg" in low or "coronari" in low:
            return 3
        if "ic" in low or "insufici" in low:
            return 4
        if "has" in low or "hipertens" in low:
            return 1
        return 1
    if area == "pneumologia":
        if "asma" in low:
            return 1
        if "espirometr" in low or "dpoc" in low or "copd" in low:
            return 2
        if "pac" in low or "pneumon" in low:
            return 3
        if "tubercul" in low:
            return 4
        return 2
    if area == "endocrinologia":
        if "tipo-1" in low or "dm1" in low or "insulinoterapia" in low or "cetoacid" in low:
            return 2
        if any(k in low for k in ("tireoid", "thyroid", "hipotireoid", "hipertireoid", "nodul", "graves", "hashimoto", "metimazol", "methimazole")):
            return 3
        if "obesid" in low or "obesity" in low or "dislip" in low or "colesterol" in low or "ateroscler" in low or "metabolic" in low:
            return 4
        return 1
    if area == "nefrologia":
        if any(k in low for k in ("glomerul", "nefrotic", "nefritic", "iga", "dialis", "hemodial", "fistula")):
            return 4
        if "kdigo_ckd" in low or "drc" in low or "ckd" in low:
            return 3
        if "aguda" in low or "lra" in low or "aki" in low or "acute kidney" in low:
            return 2
        if "hidroelet" in low or "hiponatr" in low or "potass" in low or "sodium" in low or "acid" in low:
            return 1
        return 1
    return 1


def is_noisy_excerpt(text: str, area: str, wk: int) -> bool:
    low = (text or "").lower()
    if "lista de siglas" in low or "fa fibrilação atrial" in low:
        return True
    if "orcid.org" in low or "mailing address:" in low or "correspondence to:" in low:
        return True
    if (
        "http://ghdx.healt" in low
        or "doi: 10.1590/ s006" in low
        or "doi.org/10.1590/2175-" in low
        or "guidelines/blood-" in low
    ):
        return True
    if area == "cardiologia" and wk == 2 and (
        "casos pediátricos" in low or "12.10. terapêutica farmacológica" in low
    ):
        return True
    return False


def clean_pdf_title(title: str, excerpts: list[dict[str, Any]]) -> str:
    clean = str(title or "").replace("Reveiw", "Review")
    if " ()" in clean:
        combined = " ".join(str(ex.get("snippet", "")) for ex in excerpts)
        if "2026" in combined:
            clean = clean.replace(" ()", " (2026)")
        else:
            clean = clean.replace(" ()", "")
    return clean


def sanitize_excerpt_tail(text: str) -> str:
    cleaned = re.sub(r"\s*(?:Disponível em:|doi:)?\s*https?://[^\s]*$", "...", str(text or ""))
    return cleaned.strip()


def build_extracted_overlay() -> None:
    ext_path = JSON_DIR / "extracted_content.json"
    man_path = JSON_DIR / "fetch_manifest.json"
    if not ext_path.exists():
        print("No extracted_content.json found; skipping overlay.")
        return

    extracted = json.loads(ext_path.read_text(encoding="utf-8"))
    manifest = json.loads(man_path.read_text(encoding="utf-8")) if man_path.exists() else {}

    week_buckets: dict[tuple[str, int], dict[str, Any]] = {}
    sources_catalog: list[dict[str, Any]] = []

    def bucket(area: str, wk: int) -> dict[str, Any]:
        key = (area, wk)
        if key not in week_buckets:
            week_buckets[key] = {
                "areaId": area,
                "weekNumber": wk,
                "extractedExcerpts": [],
                "images": [],
            }
        return week_buckets[key]

    for pdf in extracted.get("pdfs", []):
        area = pdf.get("area", "geral")
        wk = map_doc_to_week(area, pdf.get("id", ""), pdf.get("title", ""), pdf.get("week"))
        b = bucket(area, wk)
        raw_excerpts = pdf.get("excerpts", [])
        clean_title = clean_pdf_title(pdf["title"], raw_excerpts)
        filtered = [ex for ex in raw_excerpts if not is_noisy_excerpt(ex.get("snippet", ""), area, wk)]
        chosen_excerpts = filtered[:2] if filtered else raw_excerpts[:1]
        for ex in chosen_excerpts:
            txt = ex["snippet"] if filtered else sanitize_excerpt_tail(ex["snippet"])
            b["extractedExcerpts"].append({
                "sourceTitle": clean_title,
                "section": f"PDF p. {ex['page']}",
                "text": txt,
            })
        seen_srcs = {im["src"] for im in b["images"]}
        for im in pdf.get("images", [])[:2]:
            if im["src"] not in seen_srcs:
                seen_srcs.add(im["src"])
                b["images"].append({
                    "src": im["src"],
                    "title": im["title"],
                    "caption": f"Figura extraída diretamente do PDF oficial ({clean_title}, p. {im['page']}).",
                    "license": "Open Access (Sociedade Médica / SciELO)",
                })
        sources_catalog.append({
            "area": area,
            "title": clean_title,
            "status": f"PDF extraído ({pdf.get('pages', 0)} págs)",
            "ok": pdf.get("pages", 0) > 0,
            "detail": f"{len(raw_excerpts)} trechos e {len(pdf.get('images', []))} figuras extraídas",
        })

    for html_doc in extracted.get("htmls", []):
        area = html_doc.get("area", "endocrinologia")
        wk = map_doc_to_week(area, html_doc.get("id", ""), html_doc.get("title", ""), html_doc.get("week"))
        b = bucket(area, wk)
        for ex in html_doc.get("excerpts", [])[:1]:
            b["extractedExcerpts"].append({
                "sourceTitle": f"Diretriz SBD — {html_doc['title']}",
                "section": "Texto HTML oficial (diretriz.diabetes.org.br)",
                "text": ex["snippet"],
            })
        sources_catalog.append({
            "area": area,
            "title": f"Diretriz SBD: {html_doc['title']}",
            "status": "HTML extraído",
            "ok": len(html_doc.get("excerpts", [])) > 0,
            "detail": html_doc.get("file", ""),
        })

    for diag in manifest.get("diagrams", []):
        if diag.get("status") in ("downloaded", "cached"):
            if diag.get("id") not in STATIC_DIAGRAM_IDS and diag.get("path"):
                area = diag.get("area", "geral")
                wk = map_doc_to_week(area, diag.get("id", ""), diag.get("title", ""), diag.get("week"))
                b = bucket(area, wk)
                if not any(im.get("src") == diag["path"] for im in b["images"]):
                    b["images"].append({
                        "src": diag["path"],
                        "title": f"Diagrama: {diag.get('title')}",
                        "caption": f"Diagrama educacional open-license ({diag.get('license')}).",
                        "license": f"{diag.get('license')} — {diag.get('attribution')}",
                    })
            sources_catalog.append({
                "area": diag.get("area", "geral"),
                "title": f"Diagrama Wikimedia: {diag.get('title')}",
                "status": "Imagem baixada",
                "ok": True,
                "detail": f"Licença: {diag.get('license')} — {diag.get('attribution')}",
            })

    for ex in manifest.get("exams", []):
        if ex.get("status") in ("downloaded", "cached"):
            sources_catalog.append({
                "area": "simulados",
                "title": f"{ex.get('source')} {ex.get('year')} — {ex.get('title')}",
                "status": "PDF Prova/Gabarito",
                "ok": True,
                "detail": ex.get("path", ""),
            })

    js_lines = [
        "/**",
        " * extracted_guidelines_overlay.js — Extensão OCP gerada automaticamente",
        " * Injeta trechos extraídos de PDFs/HTMLs e figuras extraídas sem alterar os módulos base.",
        " */",
        "(function (global) {",
        '  "use strict";',
        "  const R = global.StudyRoadmap;",
        "  if (!R) return;",
        "",
        "  R.registerBlock({",
        '    id: "bloco_cardio_pneumo",',
        '    title: "Bloco 1: Cardiologia + Pneumologia",',
        '    subtitle: "Semanas 1 a 4 — Integração cardiorrespiratória, ECG, espirometria e emergências",',
        '    areaIds: ["cardiologia", "pneumologia"],',
        "  });",
        "",
        "  R.registerBlock({",
        '    id: "bloco_endo_nefro",',
        '    title: "Bloco 2: Endocrinologia + Nefrologia",',
        '    subtitle: "Semanas 1 a 4 — Eixo metabólico-renal, equilíbrio hidroeletrolítico e terapia dialítica",',
        '    areaIds: ["endocrinologia", "nefrologia"],',
        "  });",
        "",
    ]

    for (_, _), wb in sorted(week_buckets.items()):
        js_lines.append(f"  R.registerWeek({json.dumps(wb, ensure_ascii=False)});")

    js_lines.append("")
    js_lines.append(f"  R.registerSources({json.dumps(sources_catalog, ensure_ascii=False)});")
    js_lines.append("})(window);")

    out_overlay = MOD_DIR / "extracted_guidelines_overlay.js"
    out_overlay.write_text("\n".join(js_lines), encoding="utf-8")
    print(f"Wrote {out_overlay} ({len(week_buckets)} week overlays, {len(sources_catalog)} sources)")


def build_revalida_simulado_module() -> None:
    rev_path = JSON_DIR / "revalida_extracted_qs.json"
    if not rev_path.exists():
        print("No revalida_extracted_qs.json found; skipping.")
        return

    data = json.loads(rev_path.read_text(encoding="utf-8"))
    valid = data.get("valid", [])
    discarded = data.get("discarded", [])

    js = (
        "/**\n"
        " * revalida_extracted_module.js — Questões oficiais INEP Revalida (2020-2025)\n"
        " * Extraídas automaticamente dos cadernos PDF e gabaritos definitivos oficiais.\n"
        " * Questões anuladas no gabarito oficial ou desatualizadas foram filtradas.\n"
        " */\n"
        "(function (global) {\n"
        '  "use strict";\n'
        "  const R = global.StudyRoadmap;\n"
        "  if (!R) return;\n"
        f"  R.registerExamQuestions({json.dumps(valid, ensure_ascii=False)});\n"
        f"  R.registerDiscardedLog({json.dumps(discarded, ensure_ascii=False)});\n"
        "})(window);\n"
    )
    out = SIM_DIR / "revalida_extracted_module.js"
    out.write_text(js, encoding="utf-8")
    print(f"Wrote {out} ({len(valid)} valid Revalida Qs, {len(discarded)} discarded Qs)")


def build_manifest() -> None:
    entries: list[str] = []
    # Core 4 specialty modules first
    for name in ("nefrologia.js", "endocrinologia.js", "cardiologia.js", "pneumologia.js"):
        if (MOD_DIR / name).exists():
            entries.append(f"data/modules/{name}")
    # Auto-discover any extra modules dropped into data/modules/ preserving observatory base-before-extensions order
    obs_priority = (
        "observatorio_residencia_2020_2026.js",
        "editais_municipais_filantropia_2020_2026.js",
        "ies_privadas_expansao_nacional_2020_2026.js",
        "mapa_brasil_editais_residencia.js",
        "varredura_estados_editais_anulacoes_2020_2026.js",
    )
    obs_rank = {name: idx for idx, name in enumerate(obs_priority)}
    # Keep alphabetical order while guaranteeing observatorio base precedes its extensions
    alpha_mods = [p for p in sorted(MOD_DIR.glob("*.js")) if p.name not in obs_rank]
    ordered_mods: list[Path] = []
    inserted_obs = False
    for p in alpha_mods:
        if not inserted_obs and p.name > "observatorio_residencia_2020_2026.js":
            for oname in obs_priority:
                if (MOD_DIR / oname).exists():
                    ordered_mods.append(MOD_DIR / oname)
            inserted_obs = True
        ordered_mods.append(p)
    if not inserted_obs:
        for oname in obs_priority:
            if (MOD_DIR / oname).exists():
                ordered_mods.append(MOD_DIR / oname)
    for p in ordered_mods:
        rel = f"data/modules/{p.name}"
        if rel not in entries:
            entries.append(rel)
    # Simulados
    for p in sorted(SIM_DIR.glob("*.js")):
        entries.append(f"data/simulados/{p.name}")
    # User custom extensions
    for p in sorted(CUSTOM_DIR.glob("*.js")):
        entries.append(f"data/custom/{p.name}")
    # Plugins
    plug_dir = BASE_DIR / "assets" / "js" / "plugins"
    for p in sorted(plug_dir.glob("*.js")):
        entries.append(f"assets/js/plugins/{p.name}")

    manifest_js = (
        "// Auto-generated OCP module manifest (edit or re-run scripts/04_build_roadmap_modules.py)\n"
        f"window.ROADMAP_MANIFEST = {json.dumps(entries, indent=2)};\n"
    )
    (BASE_DIR / "data" / "manifest.js").write_text(manifest_js, encoding="utf-8")
    print(f"Wrote data/manifest.js with {len(entries)} registered modules/plugins.")


def main() -> None:
    build_extracted_overlay()
    build_revalida_simulado_module()
    build_manifest()


if __name__ == "__main__":
    main()
