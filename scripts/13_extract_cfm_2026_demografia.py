#!/usr/bin/env python3
"""
13_extract_cfm_2026_demografia.py
Extrai e valida matematicamente TODOS os dados oficiais do PDF:
  "Demografia Médica CFM 2026 — Perfil dos médicos brasileiros"
  (Gestão em Saúde, Trabalho e Ensino Médico — Edição 30 — 15 de dezembro de 2026)

Saída:
  roadmap_medicina/data/extracted/cfm_demografia_2026.json
"""

import json
import re
import unicodedata
from pathlib import Path
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[1]
PDF_PATH = Path(
    r"C:\Users\mhelo\.gemini\antigravity\brain\e887cb27-da16-48ec-8b3c-4db5f4d55882"
    r"\browser_sandbox\downloads\issue-2012202612_-_b718bd98925a847431578cd1880ec8ad_1.pdf"
)
OUT_PATH = ROOT / "data" / "extracted" / "cfm_demografia_2026.json"

AGE_LABELS = [
    "<=29 anos",
    "30 - 34 anos",
    "35 - 39 anos",
    "40 - 44 anos",
    "45 - 49 anos",
    "50 - 54 anos",
    "55 - 59 anos",
    "60 - 64 anos",
    "65 - 69 anos",
    "70 - 74 anos",
    ">=75 anos",
]

UF_META = {
    "ACRE": ("AC", "Acre", "Norte"),
    "ALAGOAS": ("AL", "Alagoas", "Nordeste"),
    "AMAPA": ("AP", "Amapá", "Norte"),
    "AMAZONAS": ("AM", "Amazonas", "Norte"),
    "BAHIA": ("BA", "Bahia", "Nordeste"),
    "CEARA": ("CE", "Ceará", "Nordeste"),
    "DISTRITO FEDERAL": ("DF", "Distrito Federal", "Centro-Oeste"),
    "ESPIRITO SANTO": ("ES", "Espírito Santo", "Sudeste"),
    "GOIAS": ("GO", "Goiás", "Centro-Oeste"),
    "MARANHAO": ("MA", "Maranhão", "Nordeste"),
    "MATO GROSSO": ("MT", "Mato Grosso", "Centro-Oeste"),
    "MATO GROSSO DO SUL": ("MS", "Mato Grosso do Sul", "Centro-Oeste"),
    "MINAS GERAIS": ("MG", "Minas Gerais", "Sudeste"),
    "PARA": ("PA", "Pará", "Norte"),
    "PARAIBA": ("PB", "Paraíba", "Nordeste"),
    "PARANA": ("PR", "Paraná", "Sul"),
    "PERNAMBUCO": ("PE", "Pernambuco", "Nordeste"),
    "PIAUI": ("PI", "Piauí", "Nordeste"),
    "RIO DE JANEIRO": ("RJ", "Rio de Janeiro", "Sudeste"),
    "RIO GRANDE DO NORTE": ("RN", "Rio Grande do Norte", "Nordeste"),
    "RIO GRANDE DO SUL": ("RS", "Rio Grande do Sul", "Sul"),
    "RONDONIA": ("RO", "Rondônia", "Norte"),
    "RORAIMA": ("RR", "Roraima", "Norte"),
    "SANTA CATARINA": ("SC", "Santa Catarina", "Sul"),
    "SAO PAULO": ("SP", "São Paulo", "Sudeste"),
    "SERGIPE": ("SE", "Sergipe", "Nordeste"),
    "TOCANTINS": ("TO", "Tocantins", "Norte"),
}

SPEC_CANON_TO_ID = {
    "ACUPUNTURA": "acupuntura",
    "ALERGIA E IMUNOLOGIA": "alergia_imunologia",
    "ANESTESIOLOGIA": "anestesiologia",
    "ANGIOLOGIA": "angiologia",
    "CARDIOLOGIA": "cardiologia",
    "CIRURGIA CARDIOVASCULAR": "cirurgia_cardiovascular",
    "CIRURGIA DA MAO": "cirurgia_mao",
    "CIRURGIA DE CABECA E PESCOCO": "cirurgia_cabeca_pescoco",
    "CIRURGIA DO APARELHO DIGESTIVO": "cir_ap_digestivo",
    "CIRURGIA GERAL": "cirurgia_geral",
    "CIRURGIA ONCOLOGICA": "cirurgia_oncologica",
    "CIRURGIA PEDIATRICA": "cirurgia_pediatrica",
    "CIRURGIA PLASTICA": "cirurgia_plastica",
    "CIRURGIA TORACICA": "cirurgia_toracica",
    "CIRURGIA VASCULAR": "cirurgia_vascular",
    "CLINICA MEDICA": "clinica_medica",
    "COLOPROCTOLOGIA": "coloproctologia",
    "DERMATOLOGIA": "dermatologia",
    "ENDOCRINOLOGIA E METABOLOGIA": "endocrinologia",
    "ENDOSCOPIA": "endoscopia",
    "GASTROENTEROLOGIA": "gastroenterologia",
    "GENETICA MEDICA": "genetica_medica",
    "GERIATRIA": "geriatria",
    "GINECOLOGIA E OBSTETRICIA": "go",
    "HEMATOLOGIA E HEMOTERAPIA": "hematologia",
    "HOMEOPATIA": "homeopatia",
    "INFECTOLOGIA": "infectologia",
    "MASTOLOGIA": "mastologia",
    "MEDICINA DE EMERGENCIA": "med_emergencia",
    "MEDICINA DE FAMILIA E COMUNIDADE": "mfc",
    "MEDICINA DO TRABALHO": "medicina_trabalho",
    "MEDICINA DO TRAFEGO": "medicina_trafego",
    "MEDICINA ESPORTIVA": "medicina_esportiva",
    "MEDICINA FISICA E REABILITACAO": "med_fisica_reab",
    "MEDICINA INTENSIVA": "med_intensiva",
    "MEDICINA LEGAL E PERICIA MEDICA": "medicina_legal",
    "MEDICINA NUCLEAR": "medicina_nuclear",
    "MEDICINA PREVENTIVA E SOCIAL": "medicina_preventiva",
    "NEFROLOGIA": "nefrologia",
    "NEUROCIRURGIA": "neurocirurgia",
    "NEUROLOGIA": "neurologia",
    "NUTROLOGIA": "nutrologia",
    "OFTALMOLOGIA": "oftalmologia",
    "ONCOLOGIA CLINICA": "oncologia_clinica",
    "ORTOPEDIA E TRAUMATOLOGIA": "ortopedia",
    "OTORRINOLARINGOLOGIA": "otorrinolaringologia",
    "PATOLOGIA": "patologia",
    "PATOLOGIA CLINICA/MEDICINA LABORATORIAL": "patologia_clinica",
    "PEDIATRIA": "pediatria",
    "PNEUMOLOGIA": "pneumologia",
    "PSIQUIATRIA": "psiquiatria",
    "RADIOLOGIA E DIAGNOSTICO POR IMAGEM": "radiologia",
    "RADIOTERAPIA": "radioterapia",
    "REUMATOLOGIA": "reumatologia",
    "UROLOGIA": "urologia",
}

TYPO_MAP = {
    "CIRURGIA TORACIA": "CIRURGIA TORACICA",
    "HEMATOLOGIA E MEMOTERAPIA": "HEMATOLOGIA E HEMOTERAPIA",
    "ORTOPEIDA E TRAUMATOLOGIA": "ORTOPEDIA E TRAUMATOLOGIA",
    "GENECOLOGIA E OBSTETRICIA": "GINECOLOGIA E OBSTETRICIA",
    "MED. DE FAMILIA E COMUNIDADE": "MEDICINA DE FAMILIA E COMUNIDADE",
    "PAT. CLINICA/MEDICINA LABORATORIAL": "PATOLOGIA CLINICA/MEDICINA LABORATORIAL",
    "RAD. E DIAGNOSTICO POR IMAGEM": "RADIOLOGIA E DIAGNOSTICO POR IMAGEM",
    "MEDICINA DO ESPORTE": "MEDICINA ESPORTIVA",
    "MEDICINA DO EXERCICIO E DO ESPORTE": "MEDICINA ESPORTIVA",
    "MEDICINA DE TRAFEGO": "MEDICINA DO TRAFEGO",
}


def strip_accents(s: str) -> str:
    nfd = unicodedata.normalize("NFD", s)
    return "".join(c for c in nfd if unicodedata.category(c) != "Mn")


def norm_name(s: str) -> str:
    s = re.sub(r"\s+", " ", s.strip().upper())
    s = strip_accents(s)
    s = s.replace(" / ", "/")
    return TYPO_MAP.get(s, s)


def parse_pt_int(s: str) -> int:
    s = s.strip()
    if s in ("-", "", "—", "–"):
        return 0
    return int(s.replace(".", ""))


def parse_pt_float(s: str) -> float:
    return float(s.strip().replace(".", "").replace(",", "."))


def fmt_pt_float(val: float, dec: int = 1) -> str:
    return f"{val:.{dec}f}".replace(".", ",")


def fmt_pt_int(val: int) -> str:
    return f"{val:,}".replace(",", ".")


def parse_tabela_1(text: str):
    uf_rows = {}
    regions = {}
    brazil = None
    pat = re.compile(r"^(.+?)\s+([\d.]+)\s+([\d.]+)\s+(\d+)%$")
    for raw in text.splitlines():
        line = raw.strip()
        m = pat.match(line)
        if not m:
            continue
        label, tot_s, esp_s, pct_s = m.group(1).strip(), m.group(2), m.group(3), m.group(4)
        tot, esp, pct = parse_pt_int(tot_s), parse_pt_int(esp_s), int(pct_s)
        nlabel = norm_name(label)
        if nlabel == "BRASIL":
            brazil = {"totalMedicos": tot, "totalEspecialistas": esp, "pctEspecialistas": pct}
        elif nlabel.startswith("REGIAO "):
            regions[label.replace("Região ", "")] = {
                "totalMedicos": tot, "totalEspecialistas": esp, "pctEspecialistas": pct
            }
        elif nlabel in UF_META:
            uf_code, uf_name, uf_reg = UF_META[nlabel]
            uf_rows[uf_code] = {
                "uf": uf_code,
                "name": uf_name,
                "region": uf_reg,
                "totalMedicos": tot,
                "totalEspecialistas": esp,
                "pctEspecialistas": pct,
            }
    assert brazil is not None, "Brasil row missing in Tabela 1"
    assert len(uf_rows) == 27, f"Expected 27 UFs in Tabela 1, got {len(uf_rows)}"
    # Tabela 1 do PDF CFM 2026 soma 607.384 entre as 27 UFs (Sul: 96.171 vs 96.173 impresso) e 607.386 no Brasil
    assert abs(sum(u["totalMedicos"] for u in uf_rows.values()) - brazil["totalMedicos"]) <= 2
    assert sum(u["totalEspecialistas"] for u in uf_rows.values()) == brazil["totalEspecialistas"]
    return brazil, regions, uf_rows


def parse_tabela_5(text: str):
    out = {}
    total = None
    pat = re.compile(r"^(.+?)\s+(\d+)%\s+(\d+)%$")
    for raw in text.splitlines():
        m = pat.match(raw.strip())
        if not m:
            continue
        n = norm_name(m.group(1))
        f_pct, m_pct = int(m.group(2)), int(m.group(3))
        if n == "TOTAL GERAL":
            total = {"femalePct": f_pct, "malePct": m_pct}
        elif n in SPEC_CANON_TO_ID:
            out[SPEC_CANON_TO_ID[n]] = {"femalePct": f_pct, "malePct": m_pct}
    assert len(out) == 55, f"Tabela 5 expected 55, got {len(out)}"
    return out, total


def parse_tabela_6(text: str):
    out = {}
    total = None
    pat = re.compile(r"^(.+?)\s+(\d+)%\s+(\d+)%\s+(\d+)%$")
    for raw in text.splitlines():
        m = pat.match(raw.strip())
        if not m:
            continue
        n = norm_name(m.group(1))
        f_pct, m_pct, tot_pct = int(m.group(2)), int(m.group(3)), int(m.group(4))
        if n == "TOTAL GERAL":
            total = {"capitalsFemalePct": f_pct, "capitalsMalePct": m_pct, "capitalsTotalPct": tot_pct}
        elif n in SPEC_CANON_TO_ID:
            out[SPEC_CANON_TO_ID[n]] = {
                "capitalsFemalePct": f_pct,
                "capitalsMalePct": m_pct,
                "capitalsTotalPct": tot_pct,
            }
    assert len(out) == 55, f"Tabela 6 expected 55, got {len(out)}"
    return out, total


def parse_tabela_7(text: str):
    out = {}
    total = None
    pat = re.compile(r"^(.+?)\s+(\d+,\d+)\s+(\d+)\s+(\d+,\d+)\s+(\d+)\s+(\d+,\d+)$")
    for raw in text.splitlines():
        m = pat.match(raw.strip())
        if not m:
            continue
        n = norm_name(m.group(1))
        row = {
            "meanLinksFemale": parse_pt_float(m.group(2)),
            "maxLinksFemale": int(m.group(3)),
            "meanLinksMale": parse_pt_float(m.group(4)),
            "maxLinksMale": int(m.group(5)),
            "meanLinksTotal": parse_pt_float(m.group(6)),
        }
        if n == "TOTAL GERAL":
            total = row
        elif n in SPEC_CANON_TO_ID:
            out[SPEC_CANON_TO_ID[n]] = row
    assert len(out) == 55, f"Tabela 7 expected 55, got {len(out)}"
    return out, total


def parse_tabela_8(text: str):
    out = {}
    total = None
    pat = re.compile(r"^(.+?)\s+(\d+,\d+)\s+(\d+,\d+)$")
    for raw in text.splitlines():
        m = pat.match(raw.strip())
        if not m:
            continue
        n = norm_name(m.group(1))
        row = {
            "meanAge": parse_pt_float(m.group(2)),
            "meanYearsGraduated": parse_pt_float(m.group(3)),
        }
        if n == "TOTAL GERAL":
            total = row
        elif n in SPEC_CANON_TO_ID:
            out[SPEC_CANON_TO_ID[n]] = row
    assert len(out) == 55, f"Tabela 8 expected 55, got {len(out)}"
    return out, total


def parse_pyramid_and_pcts(lines):
    # Find the pair of percentages (e.g. "46,0%54,0%" or two adjacent lines "71,6%" / "28,4%")
    pct_pair = None
    pct_end_idx = None
    for idx, line in enumerate(lines):
        m2 = re.fullmatch(r"(\d+,\d+)%\s*(\d+,\d+)%", line)
        if m2:
            pct_pair = (parse_pt_float(m2.group(1)), parse_pt_float(m2.group(2)))
            pct_end_idx = idx + 1
            break
        m1 = re.fullmatch(r"(\d+,\d+)%", line)
        if m1 and idx + 1 < len(lines):
            m1b = re.fullmatch(r"(\d+,\d+)%", lines[idx + 1])
            if m1b:
                pct_pair = (parse_pt_float(m1.group(1)), parse_pt_float(m1b.group(1)))
                pct_end_idx = idx + 2
                break
    assert pct_pair is not None, f"Could not find percentage pair in lines: {lines[:10]}"

    nums = []
    i = pct_end_idx
    while i < len(lines) and len(nums) < 22:
        if re.fullmatch(r"[\d.]+", lines[i]):
            nums.append(parse_pt_int(lines[i]))
            i += 1
        else:
            break
    assert len(nums) == 22, f"Expected 22 pyramid numbers, got {len(nums)} at idx {pct_end_idx}: {lines[pct_end_idx:pct_end_idx+26]}"
    return pct_pair, nums[:11], nums[11:22]


def parse_uf_panel(text: str, page_idx: int, t1_by_uf: dict):
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    # Extract specialty counts before the percentage line
    spec_counts = {}
    spec_names_sorted = sorted(SPEC_CANON_TO_ID.keys(), key=len, reverse=True)
    header_done = False
    for line in lines:
        if line.startswith("ESPECIALIDADES M"):
            header_done = True
            continue
        if re.match(r"^\d+,\d+%", line):
            break
        if not header_done:
            continue
        # Two columns can be joined on a single line: "<Spec1> <Num1> <Spec2> <Num2>"
        # Use regex matching pairs of (non-digit name)(space)(number or '-')
        matches = list(re.finditer(r"([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ./ ]+?)\s+([\d.]+|-)(?=\s|$)", line))
        for m in matches:
            raw_sp = m.group(1).strip()
            raw_val = m.group(2).strip()
            ns = norm_name(raw_sp)
            if ns in SPEC_CANON_TO_ID:
                spec_counts[SPEC_CANON_TO_ID[ns]] = parse_pt_int(raw_val)
            else:
                # Try substring fallback against canonical list
                matched = False
                for cname in spec_names_sorted:
                    if ns == cname or ns.endswith(" " + cname):
                        spec_counts[SPEC_CANON_TO_ID[cname]] = parse_pt_int(raw_val)
                        matched = True
                        break
                if not matched:
                    raise ValueError(f"Unmatched specialty on UF idx {page_idx}: '{raw_sp}' -> '{ns}' (line: {line})")

    assert len(spec_counts) == 55, f"UF idx {page_idx}: expected 55 spec counts, got {len(spec_counts)}"

    pct_pair, pyr_a, pyr_b = parse_pyramid_and_pcts(lines)

    # Extract header KPIs anchored by labels
    def val_before(label_substr: str):
        for idx, l in enumerate(lines):
            if label_substr in l and idx > 0:
                return lines[idx - 1]
        raise ValueError(f"Missing label '{label_substr}' on UF idx {page_idx}")

    esp_idx = next(i for i, l in enumerate(lines) if l == "Especialistas")
    uf_title = norm_name(lines[esp_idx - 2])
    assert uf_title in UF_META, f"Unknown UF title '{uf_title}' on idx {page_idx}"
    uf_code, uf_name, uf_region = UF_META[uf_title]

    tot_spec = parse_pt_int(lines[esp_idx - 1])
    assert tot_spec == t1_by_uf[uf_code]["totalEspecialistas"], (
        f"UF {uf_code} totalEspecialistas mismatch: panel={tot_spec}, T1={t1_by_uf[uf_code]['totalEspecialistas']}"
    )

    density_100k = parse_pt_float(val_before("Dens. 100 mil hab"))
    mean_links = parse_pt_float(val_before("Média de vínculos"))
    capitals_pct = int(val_before("Estão na").replace("%", "").strip())
    mean_age = parse_pt_float(val_before("Média de idade").replace("anos", "").strip())
    mean_years = parse_pt_float(val_before("Tempo de formado").replace("anos", "").strip())

    # After "Tempo de formado", next two "<N> / Especialistas" are maleCount then femaleCount
    tf_idx = next(i for i, l in enumerate(lines) if "Tempo de formado" in l)
    tail_esp_vals = []
    for i in range(tf_idx + 1, len(lines)):
        if lines[i] == "Especialistas" and i > 0 and re.fullmatch(r"[\d.]+", lines[i - 1]):
            tail_esp_vals.append(parse_pt_int(lines[i - 1]))
    assert len(tail_esp_vals) >= 2, f"UF {uf_code}: expected >=2 sex counts after Tempo de formado"
    male_count, female_count = tail_esp_vals[0], tail_esp_vals[1]
    assert male_count + female_count == tot_spec, f"UF {uf_code}: {male_count}+{female_count}!={tot_spec}"

    # Verify pyramid order (pyr_a vs pyr_b) against female_count / male_count
    sum_a, sum_b = sum(pyr_a), sum(pyr_b)
    if sum_a == female_count and sum_b == male_count:
        f_pyr, m_pyr = pyr_a, pyr_b
    elif sum_a == male_count and sum_b == female_count:
        f_pyr, m_pyr = pyr_b, pyr_a
    else:
        raise AssertionError(
            f"UF {uf_code}: pyramid sums ({sum_a}, {sum_b}) don't match F={female_count}, M={male_count}"
        )

    f_pct = round(female_count / tot_spec * 100.0, 1)
    m_pct = round(male_count / tot_spec * 100.0, 1)
    assert abs(f_pct - pct_pair[0]) <= 0.2 or abs(f_pct - pct_pair[1]) <= 0.2, (
        f"UF {uf_code}: f_pct={f_pct} doesn't match pair {pct_pair}"
    )

    spec_sum = sum(spec_counts.values())
    # Note: physicians may hold more than one RQE, so spec_sum >= tot_spec normally
    assert spec_sum >= tot_spec, f"UF {uf_code}: sum(spec_counts)={spec_sum} < tot_spec={tot_spec}"

    age_brackets = [
        {"label": AGE_LABELS[k], "female": f_pyr[k], "male": m_pyr[k], "total": f_pyr[k] + m_pyr[k]}
        for k in range(11)
    ]

    return {
        "uf": uf_code,
        "name": uf_name,
        "region": uf_region,
        "totalMedicos": t1_by_uf[uf_code]["totalMedicos"],
        "totalEspecialistas": tot_spec,
        "pctEspecialistas": t1_by_uf[uf_code]["pctEspecialistas"],
        "densityPer100k": density_100k,
        "meanLinks": mean_links,
        "capitalsPct": capitals_pct,
        "meanAge": mean_age,
        "meanYearsGraduated": mean_years,
        "femaleCount": female_count,
        "maleCount": male_count,
        "femalePct": f_pct,
        "malePct": m_pct,
        "ageBrackets": age_brackets,
        "specialtyCounts": spec_counts,
        "sumSpecialtyRegistrations": spec_sum,
    }


def parse_specialty_panel(text: str, page_idx: int, t5: dict, t6: dict, t7: dict, t8: dict):
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    pct_pair, pyr_a, pyr_b = parse_pyramid_and_pcts(lines)

    esp_idx = next(i for i, l in enumerate(lines) if l == "Especialistas")
    raw_title = lines[esp_idx - 2]
    nt = norm_name(raw_title)
    assert nt in SPEC_CANON_TO_ID, f"Spec panel idx {page_idx}: unknown title '{raw_title}' -> '{nt}'"
    sp_id = SPEC_CANON_TO_ID[nt]

    tot_spec = parse_pt_int(lines[esp_idx - 1])

    def val_before(label_substr: str):
        for idx, l in enumerate(lines):
            if label_substr in l and idx > 0:
                return lines[idx - 1]
        raise ValueError(f"Spec {sp_id}: missing label '{label_substr}'")

    density_100k = parse_pt_float(val_before("Dens. 100 mil hab"))
    mean_links = parse_pt_float(val_before("Média de vínculos"))
    capitals_pct = int(val_before("Estão nas capitais").replace("%", "").strip())
    mean_age = parse_pt_float(val_before("Média de idade").replace("anos", "").strip())
    mean_years = parse_pt_float(val_before("Tempo de formado").replace("anos", "").strip())

    tf_idx = next(i for i, l in enumerate(lines) if "Tempo de formado" in l)
    tail_esp_vals = []
    for i in range(tf_idx + 1, len(lines)):
        if lines[i] == "Especialistas" and i > 0 and re.fullmatch(r"[\d.]+", lines[i - 1]):
            tail_esp_vals.append(parse_pt_int(lines[i - 1]))
    assert len(tail_esp_vals) >= 2, f"Spec {sp_id}: expected >=2 sex counts"
    male_count, female_count = tail_esp_vals[0], tail_esp_vals[1]
    assert male_count + female_count == tot_spec, f"Spec {sp_id}: {male_count}+{female_count}!={tot_spec}"

    # Verify against Tabela 5 (within 1.0% rounding)
    f_pct = round(female_count / tot_spec * 100.0, 1)
    m_pct = round(male_count / tot_spec * 100.0, 1)
    assert abs(f_pct - t5[sp_id]["femalePct"]) <= 1.0, (
        f"Spec {sp_id}: F% mismatch panel={f_pct} vs T5={t5[sp_id]['femalePct']}"
    )

    sum_a, sum_b = sum(pyr_a), sum(pyr_b)
    if sum_a == female_count and sum_b == male_count:
        f_pyr, m_pyr = pyr_a, pyr_b
    elif sum_a == male_count and sum_b == female_count:
        f_pyr, m_pyr = pyr_b, pyr_a
    else:
        raise AssertionError(
            f"Spec {sp_id}: pyramid sums ({sum_a}, {sum_b}) != F={female_count}, M={male_count}"
        )

    # Verify age and links against Tables 6, 7, 8
    assert abs(mean_age - t8[sp_id]["meanAge"]) <= 0.2, f"Spec {sp_id}: age mismatch {mean_age} vs {t8[sp_id]['meanAge']}"
    assert abs(mean_years - t8[sp_id]["meanYearsGraduated"]) <= 0.2, f"Spec {sp_id}: yrs mismatch"
    assert abs(mean_links - t7[sp_id]["meanLinksTotal"]) <= 0.2, f"Spec {sp_id}: links mismatch"
    assert abs(capitals_pct - t6[sp_id]["capitalsTotalPct"]) <= 1, f"Spec {sp_id}: capitals mismatch"

    age_brackets = []
    for k in range(11):
        btot = f_pyr[k] + m_pyr[k]
        age_brackets.append({
            "label": AGE_LABELS[k],
            "female": f_pyr[k],
            "male": m_pyr[k],
            "total": btot,
            "pct": round(btot / tot_spec * 100.0, 1),
        })

    young29 = age_brackets[0]["total"]
    young34 = age_brackets[0]["total"] + age_brackets[1]["total"]
    senior60 = sum(b["total"] for b in age_brackets[7:])

    return sp_id, {
        "nameCfm": raw_title.title(),
        "totalSpecialists": tot_spec,
        "densityPer100k": density_100k,
        "meanAge": t8[sp_id]["meanAge"],
        "meanYearsGraduated": t8[sp_id]["meanYearsGraduated"],
        "femaleCount": female_count,
        "maleCount": male_count,
        "femalePct": f_pct,
        "malePct": m_pct,
        "capitalsPct": t6[sp_id]["capitalsTotalPct"],
        "capitalsFemalePct": t6[sp_id]["capitalsFemalePct"],
        "capitalsMalePct": t6[sp_id]["capitalsMalePct"],
        "meanLinks": t7[sp_id]["meanLinksTotal"],
        "meanLinksFemale": t7[sp_id]["meanLinksFemale"],
        "maxLinksFemale": t7[sp_id]["maxLinksFemale"],
        "meanLinksMale": t7[sp_id]["meanLinksMale"],
        "maxLinksMale": t7[sp_id]["maxLinksMale"],
        "youngUpTo29Count": young29,
        "youngUpTo34Count": young34,
        "youngUpTo34Pct": round(young34 / tot_spec * 100.0, 1),
        "senior60PlusCount": senior60,
        "senior60PlusPct": round(senior60 / tot_spec * 100.0, 1),
        "ageBrackets": age_brackets,
    }


def main():
    assert PDF_PATH.exists(), f"PDF not found at {PDF_PATH}"
    reader = PdfReader(str(PDF_PATH))
    assert len(reader.pages) == 131, f"Expected 131 pages, got {len(reader.pages)}"

    brazil_t1, regions_t1, uf_t1 = parse_tabela_1(reader.pages[15].extract_text() or "")
    t5, t5_tot = parse_tabela_5(reader.pages[25].extract_text() or "")
    t6, t6_tot = parse_tabela_6(reader.pages[27].extract_text() or "")
    t7, t7_tot = parse_tabela_7(reader.pages[29].extract_text() or "")
    t8, t8_tot = parse_tabela_8(reader.pages[31].extract_text() or "")

    uf_panels = []
    for idx in range(44, 71):
        uf_panels.append(parse_uf_panel(reader.pages[idx].extract_text() or "", idx, uf_t1))
    assert len(uf_panels) == 27
    uf_panels.sort(key=lambda u: u["uf"])

    specialties = {}
    for idx in range(72, 127):
        sp_id, data = parse_specialty_panel(reader.pages[idx].extract_text() or "", idx, t5, t6, t7, t8)
        specialties[sp_id] = data
    assert len(specialties) == 55

    # Cross-check specialty UF distribution against national specialty total
    region_order = ["Sudeste", "Sul", "Nordeste", "Centro-Oeste", "Norte"]
    mismatches = []
    for sp_id, sp_data in specialties.items():
        by_uf = []
        reg_agg = {r: {"count": 0, "ufs": []} for r in region_order}
        uf_sum = 0
        for u in uf_panels:
            cnt = u["specialtyCounts"][sp_id]
            uf_sum += cnt
            by_uf.append({
                "uf": u["uf"],
                "name": u["name"],
                "region": u["region"],
                "count": cnt,
                "pct": round(cnt / sp_data["totalSpecialists"] * 100.0, 1) if sp_data["totalSpecialists"] else 0.0,
            })
            reg_agg[u["region"]]["count"] += cnt
            reg_agg[u["region"]]["ufs"].append((u["uf"], cnt))

        by_uf.sort(key=lambda x: (-x["count"], x["uf"]))
        # Remember: a doctor can appear in >1 CRM/UF (secondary registration), so uf_sum >= totalSpecialists
        if uf_sum < sp_data["totalSpecialists"]:
            mismatches.append((sp_id, uf_sum, sp_data["totalSpecialists"]))

        by_region = []
        for reg in region_order:
            rcnt = reg_agg[reg]["count"]
            top_ufs = sorted(reg_agg[reg]["ufs"], key=lambda x: (-x[1], x[0]))
            by_region.append({
                "region": reg,
                "count": rcnt,
                "pct": round(rcnt / uf_sum * 100.0, 1) if uf_sum else 0.0,
                "topUfs": [f"{uf} ({fmt_pt_int(c)})" for uf, c in top_ufs[:4]],
            })
        sp_data["ufRegistrationsTotal"] = uf_sum
        sp_data["byRegion"] = by_region
        sp_data["byUf"] = by_uf

    assert not mismatches, f"UF sum < national total for: {mismatches}"

    # Strip specialtyCounts dict from uf_panels export so JSON/JS stays compact
    uf_summary = []
    for u in uf_panels:
        uf_summary.append({k: v for k, v in u.items() if k not in ("specialtyCounts", "ageBrackets")})

    payload = {
        "meta": {
            "title": "Demografia Médica CFM 2026 — Perfil dos médicos brasileiros",
            "edition": "Gestão em Saúde, Trabalho e Ensino Médico — Edição 30 — 15 de dezembro de 2026",
            "sourceUrl": "https://www.flip3d.com.br/neoflip/pub/cfm/leitor?index=10&ed=b718bd98925a847431578cd1880ec8ad",
            "dataBase": "CFM (dados de 2025) & CNES/MS (junho/2025)",
            "totalMedicos": brazil_t1["totalMedicos"],
            "totalEspecialistas": brazil_t1["totalEspecialistas"],
            "pctEspecialistas": brazil_t1["pctEspecialistas"],
            "densityTotalPer1000": 2.85,
            "densityGeneralistasPer1000": 1.33,
            "densityEspecialistasPer1000": 1.52,
            "generalistasFemalePct": 54,
            "especialistasFemalePct": t5_tot["femalePct"],
            "especialistasMalePct": t5_tot["malePct"],
            "capitalsTotalPct": t6_tot["capitalsTotalPct"],
            "capitalsFemalePct": t6_tot["capitalsFemalePct"],
            "capitalsMalePct": t6_tot["capitalsMalePct"],
            "meanLinksTotal": t7_tot["meanLinksTotal"],
            "meanLinksFemale": t7_tot["meanLinksFemale"],
            "maxLinksFemale": t7_tot["maxLinksFemale"],
            "meanLinksMale": t7_tot["meanLinksMale"],
            "maxLinksMale": t7_tot["maxLinksMale"],
            "meanAge": t8_tot["meanAge"],
            "meanYearsGraduated": t8_tot["meanYearsGraduated"],
        },
        "regions": regions_t1,
        "byUf": uf_summary,
        "specialties": specialties,
    }

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps({
        "output": str(OUT_PATH),
        "totalMedicos": payload["meta"]["totalMedicos"],
        "totalEspecialistas": payload["meta"]["totalEspecialistas"],
        "ufsExtracted": len(uf_summary),
        "specialtiesExtracted": len(specialties),
        "neurocirurgia": {
            "total": specialties["neurocirurgia"]["totalSpecialists"],
            "meanAge": specialties["neurocirurgia"]["meanAge"],
            "meanYearsGraduated": specialties["neurocirurgia"]["meanYearsGraduated"],
            "femalePct": specialties["neurocirurgia"]["femalePct"],
            "meanLinks": specialties["neurocirurgia"]["meanLinks"],
            "capitalsPct": specialties["neurocirurgia"]["capitalsPct"],
            "youngUpTo34Pct": specialties["neurocirurgia"]["youngUpTo34Pct"],
        }
    }, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
