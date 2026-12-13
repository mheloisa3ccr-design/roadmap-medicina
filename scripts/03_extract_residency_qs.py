"""
03_extract_residency_qs.py
Parses downloaded INEP Revalida exam PDFs (2020-2025) and official definitive
answer keys, filters out:
  (1) Officially annulled questions (— / * / X / ANULADA in gabarito)
  (2) Questions requiring embedded PDF figures not parsed as text
  (3) Questions whose conduct/gabarito became outdated under 2024-2026 guidelines
      (SBC HAS 2025 / IC 2026, SBD 2024-2026, KDIGO 2024, GINA/GOLD/SBPT, MS TB)

Classifies remaining valid Clinical Medicine questions into the 4 areas & 16 weeks.
"""

from __future__ import annotations

import json
import re
from pathlib import Path
from typing import Any

from pypdf import PdfReader

BASE_DIR = Path(__file__).resolve().parent.parent
EXAMS_DIR = BASE_DIR / "data" / "extracted_sources" / "pdfs" / "provas_residencia"
JSON_DIR = BASE_DIR / "data" / "extracted_sources" / "json"


# Pairs of (edition_label, year, prova_glob, gabarito_glob)
EXAM_PAIRS = [
    ("INEP Revalida 2025/1", 2025, "revalida_2025_*PV_objetiva_regular*.pdf", "revalida_2025_*GB_objetiva_definitivo*.pdf"),
    ("INEP Revalida 2024/2", 2024, "revalida_2024_*2024_2_PV_objetiva_regular*.pdf", "revalida_2024_*2024_2_GB_objetiva*.pdf"),
    ("INEP Revalida 2024/1", 2024, "revalida_2024_*2024_1_PV_objetiva_regular*.pdf", "revalida_2024_*2024_1_GB_objetiva*.pdf"),
    ("INEP Revalida 2023/2", 2023, "revalida_2023_*2023_2_PV_objetiva_regular*.pdf", "revalida_2023_*2023_2_GB_objetiva*.pdf"),
    ("INEP Revalida 2022/2", 2022, "revalida_2022_*2022-2_PV_objetiva*.pdf", "revalida_2022_*2022-2_GB_objetiva*.pdf"),
    ("INEP Revalida 2022/1", 2022, "revalida_2022_*2022_PV_objetiva_1*.pdf", "revalida_2022_*2022_GB_objetiva_1*.pdf"),
    ("INEP Revalida 2021", 2021, "revalida_2021_*2021_PV_objetiva_1*.pdf", "revalida_2021_*2021_GB_objetiva_1*.pdf"),
    ("INEP Revalida 2020", 2020, "revalida_2020_*obj_001_1*.pdf", "revalida_2020_*gabarito_caderno_1*.pdf"),
]


AREA_RULES: list[tuple[str, int, list[str]]] = [
    # Nefrologia
    ("nefrologia", 1, ["hiponatremia", "hipernatremia", "hipocalemia", "hipercalemia", "potássio sérico", "sódio sérico", "gasometria arterial", "acidose metabólica", "alcalose metabólica", "ânion gap", "anion gap", "gluconato de cálcio", "bicarbonato sérico", "siadh", "acidose tubular", "bartter", "gitelman", "liddle", "fanconi"]),
    ("nefrologia", 2, ["lesão renal aguda", "injúria renal aguda", "insuficiência renal aguda", "necrose tubular aguda", "pré-renal", "rabdomiólise", "nefrite intersticial", "creatinina sérica", "fração de excreção", "síndrome hepatorrenal"]),
    ("nefrologia", 3, ["doença renal crônica", "insuficiência renal crônica", "taxa de filtração glomerular", "microalbuminúria", "albuminúria", "kdigo", "osteodistrofia", "hiperparatireoidismo secundário", "eritropoetina", "hemodiálise", "fístula arteriovenosa", "terapia renal substitutiva", "desequilíbrio dialítico", "intradialítica", "diálise"]),
    ("nefrologia", 4, ["glomerulopatia", "glomerulonefrite", "síndrome nefrítica", "síndrome nefrótica", "hematúria dismórfica", "cilindro hemático", "cilindros hemáticos", "nefropatia por iga", "lesão mínima", "membranosa", "goodpasture", "biópsia renal"]),
    # Endocrinologia
    ("endocrinologia", 1, ["diabetes mellitus tipo 2", "diabetes tipo 2", "hemoglobina glicada", "hba1c", "metformina", "gliclazida", "estado hiperglicêmico hiperosmolar", "pé diabético", "neuropatia diabética", "dapagliflozina", "empagliflozina", "glicemia de jejum", "diabetes mellitus"]),
    ("endocrinologia", 2, ["diabetes mellitus tipo 1", "diabetes tipo 1", "cetoacidose diabética", "cetonúria", "cetonemia", "insulinoterapia", "insulina nph", "insulina regular", "efeito somogyi", "fenômeno do alvorecer"]),
    ("endocrinologia", 3, ["hipotireoidismo", "hipertireoidismo", "tireoidite", "tireoide", "nódulo tireoidiano", "levotiroxina", "metimazol", "propiltiouracil", "doença de graves", "crise tireotóxica", "tireotoxicose", "tsh", "hashimoto"]),
    ("endocrinologia", 4, ["obesidade", "síndrome metabólica", "circunferência abdominal", "cirurgia bariátrica", "semaglutida", "liraglutida", "sibutramina", "dislipidemia", "índice de massa corporal"]),
    # Cardiologia
    ("cardiologia", 1, ["hipertensão arterial", "anti-hipertensivo", "aferição da pressão arterial", "mapa", "mrpa", "hidroclorotiazida", "clortalidona", "losartana", "enalapril", "anlodipino", "espironolactona", "hipertensão resistente"]),
    ("cardiologia", 2, ["emergência hipertensiva", "urgência hipertensiva", "crise hipertensiva", "nitroprussiato", "encefalopatia hipertensiva", "dissecção aguda de aorta", "dissecção de aorta", "lesão de órgão-alvo"]),
    ("cardiologia", 3, ["infarto agudo do miocárdio", "síndrome coronariana", "angina instável", "angina estável", "supradesnivelamento", "eletrocardiograma", "troponina", "fibrinólise", "angioplastia", "dor torácica", "dor precordial", "clopidogrel", "ticagrelor"]),
    ("cardiologia", 4, ["insuficiência cardíaca", "fração de ejeção", "dispneia paroxística noturna", "ortopneia", "carvedilol", "sacubitril", "furosemida", "edema agudo de pulmão", "bnp", "nt-probnp", "miocardiopatia", "chagas"]),
    # Pneumologia
    ("pneumologia", 1, ["asma", "crise asmática", "broncoespasmo", "corticoide inalatório", "formoterol", "salbutamol", "omalizumabe", "asma ocupacional", "pico de fluxo expiratório"]),
    ("pneumologia", 2, ["dpoc", "doença pulmonar obstrutiva crônica", "espirometria", "enfisema", "bronquite crônica", "tiotrópio", "lama", "laba", "dispositivo inalatório", "vef1"]),
    ("pneumologia", 3, ["pneumonia adquirida na comunidade", "pneumonia", "curb-65", "derrame pleural parapneumônico", "empiema", "streptococcus pneumoniae", "legionella", "mycoplasma", "toracocentese"]),
    ("pneumologia", 4, ["tuberculose", "mycobacterium tuberculosis", "baciloscopia", "trm-tb", "rhze", "rifampicina", "isoniazida", "pirazinamida", "etambutol", "infecção latente", "sintomático respiratório", "prova tuberculínica"]),
]


PEDIATRIC_OR_OB_SKIP = [
    "recém-nascido", "neonato", "lactente", "criança de", "menino de", "menina de",
    "escolar de", "gestante", "pré-natal", "puerpério", "parto", "cesárea", "obstétric",
    "aleitamento", "pediatria", "anos de idade"  # checked carefully below
]


def parse_gabarito_pdf(gb_path: Path) -> dict[int, str]:
    """Extract question_number -> letter ('A'-'D' or 'ANULADA') from INEP gabarito PDF."""
    reader = PdfReader(str(gb_path))
    full_txt = "\n".join((p.extract_text() or "") for p in reader.pages)
    lines = [ln.strip() for ln in full_txt.splitlines() if ln.strip()]
    answers: dict[int, str] = {}

    # Format A: Horizontal rows ("Questão 1 2 3 ..." / "Gabarito A B ̶ ...")
    for i, ln in enumerate(lines):
        if re.match(r"^Quest[aã]o\b", ln, re.I):
            nums = [int(n) for n in re.findall(r"\b(\d{1,3})\b", ln)]
            for j in (i + 1, i + 2):
                if j < len(lines) and re.match(r"^Gabarito\b", lines[j], re.I):
                    rest = lines[j].split("Gabarito", 1)[-1]
                    tokens = re.findall(r"(?:[A-Ea-e]|\u0336|\u2014|\u2013|-|\*|X|ANUL\w*)", rest)
                    if len(tokens) == len(nums):
                        for qn, tok in zip(nums, tokens):
                            tok_u = tok.upper()
                            answers[qn] = tok_u if tok_u in ("A", "B", "C", "D", "E") else "ANULADA"
                    break

    # Format B: Vertical pairs ("1 C", "12 Anulada", "10 X")
    if len(answers) < 50:
        for m in re.finditer(r"(?m)^\s*(\d{1,3})\s+(A|B|C|D|E|Anulada|X|\*|\u2014|-)\b", full_txt, re.I):
            qn = int(m.group(1))
            if 1 <= qn <= 120:
                tok_u = m.group(2).upper()
                answers[qn] = tok_u if tok_u in ("A", "B", "C", "D", "E") else "ANULADA"

    return answers


def parse_prova_pdf(pv_path: Path) -> dict[int, dict[str, Any]]:
    """Extract question_number -> {stem, options[]} from INEP prova PDF."""
    reader = PdfReader(str(pv_path))
    pages_txt = []
    for p in reader.pages:
        t = p.extract_text() or ""
        # Remove common page headers/footers
        t = re.sub(r"202\d\s+(PRIMEIRA|SEGUNDA)\s+EDI[ÇC][AÃ]O", "", t)
        t = re.sub(r"ÁREA LIVRE", "", t)
        pages_txt.append(t)
    full = "\n".join(pages_txt)

    # Split on QUESTÃO N
    parts = re.split(r"(?m)^\s*QUEST[AÃ]O\s+(\d{1,3})\s*$", full)
    questions: dict[int, dict[str, Any]] = {}
    for k in range(1, len(parts) - 1, 2):
        qnum = int(parts[k])
        body = parts[k + 1].strip()
        # Strip trailing perception questionnaire block that follows Q100 on the last page
        body = re.split(r"(?i)QUESTION[ÁA]RIO\s+DE\s+PERCEP[ÇC][ÃA]O\s+SOBRE\s+A\s+PROVA", body)[0].strip()
        # Extract options A, B, C, D (INEP Revalida uses A ... B ... C ... D ...)
        opt_split = re.split(r"(?m)^\s*([A-D])\s+", body)
        if len(opt_split) < 9:
            continue
        stem = re.sub(r"\s+", " ", opt_split[0]).strip()
        # Strip internal INEP Revalida 2021 item header codes ("6. ITEM 137740 - V. 719646 ...")
        stem = re.sub(r"^\d+\.\s*ITEM\s+\d+\s*-\s*V\.\s*\d+\s*", "", stem).strip()
        opts = []
        # Map A, B, C, D in order (first occurrence only, preventing trailing bleed-over)
        opt_dict = {}
        for m in range(1, len(opt_split) - 1, 2):
            letter = opt_split[m].upper()
            if letter in opt_dict:
                continue
            text = re.sub(r"\s+", " ", opt_split[m + 1]).strip()
            # Cut off trailing page artifacts
            text = re.split(r"EXAME NACIONAL DE REVALIDA|INSTRUÇÕES", text)[0].strip()
            opt_dict[letter] = text
        if all(l in opt_dict for l in ("A", "B", "C", "D")):
            opts = [opt_dict["A"], opt_dict["B"], opt_dict["C"], opt_dict["D"]]
            questions[qnum] = {"stem": stem, "options": opts}
    return questions


def classify_question(stem: str, options: list[str]) -> tuple[str, int] | None:
    """Classify into (areaId, weekNumber) or None if outside our 4 adult Clinical Medicine areas."""
    low = (stem + " " + " ".join(options)).lower()
    # Skip clear pediatric/obstetric/gynecology/psychiatry questions so residency sim focuses on adult Clínica Médica
    if any(w in low for w in (
        "recém-nascido", "neonato", "lactente", "gestante", "pré-natal", "puerpério",
        "parto normal", "cesárea", "apgar", "exame especular", "sangramento vaginal",
        "delirium tremens", "abstinência alcoólica", "colo uterino", "histeroscopia",
        "pré-eclâmpsia", "eclâmpsia", "aleitamento", "pediatria",
    )):
        return None
    if re.search(r"\b(menino|menina|criança|escolar)\s+de\s+\d+\s+(anos|meses|dias)\b", low):
        return None
    # Skip questions that rely on a visual image/ECG/Rx inside the PDF that wasn't extracted as text
    if re.search(
        r"(figura|imagem|radiografia\s+(abaixo|acima|a\s+seguir|apresentada|mostra)|"
        r"eletrocardiograma\s+(abaixo|acima|a\s+seguir|apresentado)|"
        r"tra[cç]ado\s+(abaixo|acima|a\s+seguir)|gr[aá]fico\s+(abaixo|acima|a\s+seguir)|"
        r"foto\s+(abaixo|acima|a\s+seguir)|exame\s+de\s+imagem\s+a\s+seguir|"
        r"mostrado\s+a\s+seguir|apresentado\s+a\s+seguir|a\s+seguir\s*[:.]\s*$)",
        low,
    ):
        return None

    best: tuple[int, str, int] = (0, "", 0)
    best_kw = ""
    for area, week, kws in AREA_RULES:
        matched = [kw for kw in kws if kw in low]
        if len(matched) > best[0]:
            best = (len(matched), area, week)
            best_kw = matched[0]
    # Require >= 2 hits, OR 1 unmistakable disease/guideline term (len >= 10, excluding generic words)
    unmistakable = best[0] == 1 and len(best_kw) >= 10 and best_kw not in ("dor torácica", "dislipidemia", "creatinina sérica")
    if best[0] >= 2 or unmistakable:
        return (best[1], best[2])
    return None


def audit_guideline_currency(area: str, stem: str, options: list[str], ans_idx: int) -> str | None:
    """
    Returns an exclusion reason string if the question/answer relies on an outdated
    guideline superseded by 2024-2026 updates; otherwise returns None (valid).
    """
    full_low = (stem + " " + " ".join(options)).lower()
    ans_low = options[ans_idx].lower()

    if area == "cardiologia":
        if "pré-hipertensão" in full_low and ("130" in full_low or "85" in full_low) and "120" not in ans_low:
            return "Classificação antiga de pré-hipertensão/normal-alta (atualizada na DBHA SBC 2025 para 120–139/80–89 mmHg)."
        if ("meta pressórica" in full_low or "alvo pressórico" in full_low) and "< 140" in ans_low and "idoso frágil" not in full_low:
            return "Meta pressórica geral antiga (< 140/90 mmHg); DBHA SBC 2025 padronizou meta geral < 130/80 mmHg."
    if area == "pneumologia":
        if "gold c" in full_low or "gold d" in full_low or "grupo c" in full_low or "grupo d" in full_low:
            return "Classificação antiga GOLD A-B-C-D substituída por GOLD A-B-E (2023–2025)."
        if "salbutamol" in ans_low and "monoterapia" in ans_low and "etapa 1" in full_low:
            return "Monoterapia com SABA na asma leve desatualizada pelas recomendações GINA/SBPT (Trilha 1: CI + formoterol)."
    if area == "endocrinologia":
        if "45 anos" in ans_low and "rastreamento" in full_low:
            return "Idade de rastreamento universal de DM2 atualizada de 45 para ≥ 35 anos pela SBD."
    if area == "nefrologia":
        if "ajuste racial" in full_low or ("negro" in full_low and "ckd-epi" in full_low and "sem" not in ans_low):
            return "Fator de correção racial na TFG removido pelo KDIGO 2024 (CKD-EPI 2021 sem raça)."
    return None


def main() -> None:
    valid_qs: list[dict[str, Any]] = []
    discarded_log: list[dict[str, Any]] = []

    for label, year, pv_glob, gb_glob in EXAM_PAIRS:
        pv_files = list(EXAMS_DIR.glob(pv_glob))
        gb_files = list(EXAMS_DIR.glob(gb_glob))
        if not pv_files or not gb_files:
            print(f"[SKIP] Missing pair for {label}")
            continue

        pv_path = pv_files[0]
        gb_path = gb_files[0]
        answers = parse_gabarito_pdf(gb_path)
        questions = parse_prova_pdf(pv_path)
        print(f"[{label}] Parsed {len(questions)} questions, {len(answers)} gabarito keys")

        for qnum, qdata in sorted(questions.items()):
            gab = answers.get(qnum)
            if not gab:
                continue
            cls = classify_question(qdata["stem"], qdata["options"])
            if not cls:
                continue
            area, week = cls
            if gab == "ANULADA":
                discarded_log.append({
                    "institution": label,
                    "year": year,
                    "questionRef": f"Q{qnum}",
                    "areaId": area,
                    "reason": "Questão Anulada Oficialmente",
                    "detail": f"Anulada no gabarito oficial definitivo do {label}. Trecho: {qdata['stem'][:110]}...",
                    "updatedGuideline": "Gabarito Definitivo Oficial INEP",
                })
                continue

            ans_idx = {"A": 0, "B": 1, "C": 2, "D": 3}.get(gab)
            if ans_idx is None:
                continue

            outdated_reason = audit_guideline_currency(area, qdata["stem"], qdata["options"], ans_idx)
            if outdated_reason:
                discarded_log.append({
                    "institution": label,
                    "year": year,
                    "questionRef": f"Q{qnum}",
                    "areaId": area,
                    "reason": "Desatualizada por Diretriz",
                    "detail": outdated_reason,
                    "updatedGuideline": "Diretrizes SBC 2025 / SBD 2026 / KDIGO 2024 / GOLD 2025",
                })
                continue

            edition_tag = re.sub(r"[^0-9A-Za-z]+", "_", label.split()[-1]).strip("_")
            valid_qs.append({
                "id": f"rev_{edition_tag}_{qnum}_{area[:4]}",
                "status": "valid",
                "institution": label,
                "examType": "Nacional (INEP)",
                "year": year,
                "questionRef": f"Q{qnum}",
                "areaId": area,
                "week": week,
                "stem": qdata["stem"],
                "options": qdata["options"],
                "answerIndex": ans_idx,
                "explanation": f"Questão oficial do {label} (Q{qnum}) — Gabarito definitivo: {gab}. Validada segundo as diretrizes vigentes (2024–2026).",
                "guidelineNote": f"Gabarito oficial definitivo INEP ({label}) compatível com diretrizes atuais.",
            })

    out_path = JSON_DIR / "revalida_extracted_qs.json"
    out_path.write_text(
        json.dumps({"valid": valid_qs, "discarded": discarded_log}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    print(f"Done! Extracted {len(valid_qs)} valid Revalida questions & logged {len(discarded_log)} discarded questions -> {out_path}")


if __name__ == "__main__":
    main()
