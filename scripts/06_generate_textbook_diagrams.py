"""
06_generate_textbook_diagrams.py
Gera 14 diagramas vetoriais didáticos originais (SVG) em português sintetizando
fisiopatologia, fluxogramas, curvas e tabelas clínicas a partir das 19 referências
bibliográficas (livros-texto e diretrizes), além de atualizar os 2 SVGs de Diabetes
e validar o XML estrito de todos os 16 arquivos.
"""

from __future__ import annotations

import html
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "assets" / "images" / "textbook_diagrams"
OPEN_DIR = ROOT / "assets" / "images" / "open_diagrams"

FONT = "system-ui, -apple-system, 'Segoe UI', sans-serif"

PALETTES = {
    "slate": ("#f8fafc", "#cbd5e1", "#0f172a", "#334155"),
    "white": ("#ffffff", "#cbd5e1", "#0f172a", "#334155"),
    "blue": ("#e0f2fe", "#0284c7", "#0c4a6e", "#1e3a8a"),
    "indigo": ("#ede9fe", "#6366f1", "#3730a3", "#312e81"),
    "green": ("#dcfce7", "#059669", "#064e3b", "#065f46"),
    "amber": ("#fef3c7", "#d97706", "#92400e", "#78350f"),
    "red": ("#fee2e2", "#dc2626", "#991b1b", "#7f1d1d"),
}


def e(txt: str) -> str:
    return html.escape(str(txt), quote=True)


def fit_font_size(txt: str, base_size: float, max_width: float, is_bold: bool = False) -> float:
    if not txt or max_width <= 0:
        return base_size
    coef = 0.58 if is_bold else 0.54
    est = len(txt) * base_size * coef
    if est <= max_width:
        return round(base_size, 2)
    scaled = base_size * (max_width / est)
    return round(max(7.4, scaled), 2)


def svg_wrap(title: str, body: str, source_footer: str, w: int = 860, h: int = 460) -> str:
    slug = "".join(c if c.isalnum() else "-" for c in title[:24].lower()).strip("-") or "fig"
    title_fs = fit_font_size(title, 17, w - 48, True)
    footer_txt = f"Fontes: {source_footer}"
    footer_fs = fit_font_size(footer_txt, 10.5, w - 68, True)
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
        f'role="img" aria-labelledby="t-{slug}">\n'
        f'  <title id="t-{slug}">{e(title)}</title>\n'
        f'  <defs>\n'
        f'    <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">\n'
        f'      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />\n'
        f'    </marker>\n'
        f'  </defs>\n'
        f'  <rect width="{w}" height="{h}" fill="#ffffff" rx="12" />\n'
        f'  <text x="{w // 2}" y="32" text-anchor="middle" font-family="{FONT}" font-size="{title_fs}" font-weight="700" fill="#0f172a">{e(title)}</text>\n'
        f'{body}\n'
        f'  <rect x="24" y="{h - 34}" width="{w - 48}" height="24" rx="6" fill="#f1f5f9" stroke="#cbd5e1" />\n'
        f'  <text x="{w // 2}" y="{h - 18}" text-anchor="middle" font-family="{FONT}" font-size="{footer_fs}" font-weight="600" fill="#334155">{e(footer_txt)}</text>\n'
        f'</svg>\n'
    )


def panel(x: int, y: int, w: int, h: int, heading: str, tone: str = "slate") -> str:
    bg, brd, hdr_c, _ = PALETTES[tone]
    hdr_fs = fit_font_size(heading, 13.5, w - 24, True)
    return (
        f'  <rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="{bg}" stroke="{brd}" stroke-width="1.5" />\n'
        f'  <text x="{x + w // 2}" y="{y + 24}" text-anchor="middle" font-family="{FONT}" font-size="{hdr_fs}" font-weight="700" fill="{hdr_c}">{e(heading)}</text>\n'
    )


def card(
    x: int,
    y: int,
    w: int,
    h: int,
    heading: str,
    lines: list[str],
    tone: str = "white",
    heading_size: float = 12.5,
    body_size: float = 11.2,
    line_gap: int = 16,
) -> str:
    bg, brd, hdr_c, txt_c = PALETTES[tone]
    avail_w = w - 20
    hdr_fs = fit_font_size(heading, heading_size, avail_w, True)
    start_y = 38 if len(lines) >= 6 else 40
    eff_gap = line_gap
    if len(lines) > 1 and start_y + (len(lines) - 1) * eff_gap > h - 8:
        eff_gap = max(11, (h - 8 - start_y) // (len(lines) - 1))
    out = [
        f'  <rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" fill="{bg}" stroke="{brd}" stroke-width="1.4" />',
        f'  <text x="{x + 10}" y="{y + 21}" font-family="{FONT}" font-size="{hdr_fs}" font-weight="700" fill="{hdr_c}">{e(heading)}</text>',
    ]
    for idx, ln in enumerate(lines):
        ly = y + start_y + idx * eff_gap
        ln_fs = fit_font_size(ln, body_size, avail_w, False)
        out.append(
            f'  <text x="{x + 10}" y="{ly}" font-family="{FONT}" font-size="{ln_fs}" fill="{txt_c}">{e(ln)}</text>'
        )
    return "\n".join(out) + "\n"


def pill(x: int, y: int, w: int, h: int, title_txt: str, sub_txt: str = "", tone: str = "amber") -> str:
    bg, brd, hdr_c, txt_c = PALETTES[tone]
    avail_w = w - 24
    t_fs = fit_font_size(title_txt, 13, avail_w, True)
    out = [
        f'  <rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{min(24, h // 2)}" fill="{bg}" stroke="{brd}" stroke-width="1.8" />',
        f'  <text x="{x + w // 2}" y="{y + (20 if sub_txt else h // 2 + 5)}" text-anchor="middle" font-family="{FONT}" font-size="{t_fs}" font-weight="700" fill="{hdr_c}">{e(title_txt)}</text>',
    ]
    if sub_txt:
        s_fs = fit_font_size(sub_txt, 11, avail_w, False)
        out.append(
            f'  <text x="{x + w // 2}" y="{y + 38}" text-anchor="middle" font-family="{FONT}" font-size="{s_fs}" fill="{txt_c}">{e(sub_txt)}</text>'
        )
    return "\n".join(out) + "\n"


def arrow(x1: int, y1: int, x2: int, y2: int) -> str:
    return f'  <line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="#475569" stroke-width="1.8" marker-end="url(#arr)" />\n'


def build_all() -> dict[str, str]:
    files: dict[str, str] = {}

    # 1. CARDIOLOGIA S1 — HAS, SRAA & Técnica PA
    files["cardio_s1_has_sraa_pa.svg"] = svg_wrap(
        "HAS: Regulação Pressórica (PA = DC × RVP), SRAA e Técnica de Aferição",
        panel(24, 48, 420, 366, "Fisiopatologia Hemodinâmica & SRAA", "slate")
        + card(40, 82, 184, 86, "1. Rim / Ap. Justaglomerular", ["↓ Perfusão renal / ↑ Simpático", "Secreção de Renina", "Angiotensinogênio → Ang I"], "blue", 12, 11)
        + card(244, 82, 184, 86, "2. Pulmão / Endotélio (ECA)", ["Converte Ang I → Ang II", "Alvo: iECA (captopril/enalapril)", "ou BRA (bloqueia receptor AT1)"], "indigo", 12, 11)
        + arrow(224, 125, 244, 125)
        + arrow(336, 168, 336, 188)
        + arrow(132, 168, 132, 188)
        + card(40, 188, 184, 92, "Retenção Na⁺ e H₂O", ["Aldosterona no túbulo coletor", "↑ Volemia e Retorno Venoso", "↑ Débito Cardíaco (DC)"], "amber", 12, 11)
        + card(244, 188, 184, 92, "Vasoconstrição Arteriolar", ["Contração de arteríolas (AT1)", "Remodelamento vascular crônico", "↑ Resistência Vasc. Periférica"], "red", 12, 11)
        + arrow(180, 280, 200, 304)
        + arrow(288, 280, 268, 304)
        + pill(44, 306, 380, 92, "PA = DC × RVP · Meta DBHA SBC 2025: < 130/80 mmHg", "Pré-HAS: 120–139 / 80–89 · HAS: ≥ 140/90 mmHg · Terapia dupla inicial", "green")
        + panel(458, 48, 378, 366, "Semiologia da PA & Conduta Clínica", "slate")
        + card(474, 82, 346, 98, "7 Passos Técnicos (Porto & Porto)", [
            "• Repouso 5 min · bexiga vazia · sem café/fumo 30 min",
            "• Costas e braço apoiados no nível do coração",
            "• Manguito: largura = 40% e compr. ≥ 80% da circ.",
            "• Palpar pulso radial antes para estimar PAS (Osler)",
        ], "white", 12, 10.8, 15)
        + card(474, 190, 346, 102, "Estágios e Exames (DBHA SBC 2025)", [
            "• Normal < 120/80 · Pré-HAS 120–139 / 80–89 mmHg",
            "• Estágio 1: 140–159/90–99 · E2: 160–179 · E3: ≥180",
            "• MAPA 24h HAS ≥ 130/80 · Vigília / MRPA ≥ 130/80",
            "• Rotina LOA: ECG, Cr/TFGe, RAC, K⁺, glicemia, lípides",
        ], "blue", 12, 10.8, 15)
        + card(474, 302, 346, 98, "Associações e Regra de Ouro", [
            "• Preferencial: iECA ou BRA + BCC (anlodipino) / tiazídico",
            "• Nunca associar iECA + BRA (risco renal/hiperK⁺)",
            "• Resistente (≥ 3 classes c/ tiazídico): 4º = Espironolactona",
            "• Pseudocrise/Osler: artéria enrijecida palpável no idoso",
        ], "amber", 12, 10.8, 15),
        "Braunwald 13ª ed. (2025/2026) · Guyton & Hall 15ª ed. (2025) · Porto & Porto 9ª ed. (2025) · Diretrizes SBC (2025)",
    )

    # 2. CARDIOLOGIA S2 — Crises Hipertensivas
    files["cardio_s2_crise_hipertensiva.svg"] = svg_wrap(
        "Crises Hipertensivas: Emergência vs Urgência vs Pseudocrise & Terapia EV",
        panel(24, 48, 812, 152, "1. Triagem Clínica Imediata diante de Elevação Importante da PA (PAS ≥ 180 e/ou PAD ≥ 120 mmHg)", "slate")
        + card(40, 82, 250, 104, "Emergência Hipertensiva", [
            "• COM Lesão Aguda de Órgão-Alvo",
            "  (IAM, Dissecção, EAP, AVC, Encefalopatia)",
            "• UTI + monitorização invasiva/contínua",
            "• Anti-hipertensivo ENDOVENOSO imediato",
        ], "red", 12.2, 10.8, 15)
        + card(305, 82, 250, 104, "Urgência Hipertensiva", [
            "• Elevação acentuada SEM LAOA aguda",
            "• Assintomático ou sintomas leves",
            "• Redução gradual em 24–48h via ORAL",
            "• Contraindicado nifedipino sublingual!",
        ], "amber", 12.2, 10.8, 15)
        + card(570, 82, 250, 104, "Pseudocrise Hipertensiva", [
            "• Dor aguda, ansiedade, pânico, cólica",
            "• Ausência de LAOA aguda no exame/exames",
            "• Tratar causa-base (analgesia/ansiolítico)",
            "• Não reduzir PA bruscamente no PS",
        ], "green", 12.2, 10.8, 15)
        + panel(24, 214, 812, 200, "2. Metas de Redução Pressórica e Fármacos Endovenosos na Emergência (Regra Geral: ↓ PAM ≤ 25% na 1ª hora)", "slate")
        + card(40, 248, 184, 152, "Dissecção Aórtica Aguda", [
            "Meta IMEDIATA (5–20 min):",
            "PAS 100–120 mmHg",
            "FC < 60 bpm primeiro!",
            "1º Betabloqueador EV",
            "(Esmolol / Metoprolol)",
            "2º Nitroprussiato EV",
        ], "red", 11.8, 10.8, 16)
        + card(238, 248, 184, 152, "EAP Hipertensivo / SCA", [
            "EAP: Nitroglicerina EV",
            "+ Furosemida EV + VNI",
            "SCA: Nitroglicerina EV",
            "(melhora fluxo coronário)",
            "Evitar Nitroprussiato na",
            "SCA ativa (roubo fluxo)",
        ], "blue", 11.8, 10.8, 16)
        + card(436, 248, 184, 152, "Encefalopatia / Eclâmpsia", [
            "Encefalopatia (RNM PRES):",
            "Nitroprussiato / Labetalol",
            "↓ PAM 20–25% em 1h",
            "Pré-eclâmpsia/Eclâmpsia:",
            "Hidralazina EV + MgSO4",
            "(evitar iECA/BRA/Nitropruss.)",
        ], "indigo", 11.8, 10.8, 16)
        + card(634, 248, 186, 152, "AVC Isquêmico / Hemorrágico", [
            "AVCi candidato trombólise:",
            "manter PA < 185/110 mmHg",
            "AVCi sem trombólise:",
            "só tratar se PA ≥ 220/120",
            "AVCh: meta PAS 140 mmHg",
            "Fundo de olho obrigatório!",
        ], "amber", 11.8, 10.8, 16),
        "Braunwald 13ª ed. (2025/2026) · Tratado de Cardiologia SOCESP 4ª ed. · Cecil 27ª ed. (2023) · Diretrizes SBC (2025)",
    )

    # 3. CARDIOLOGIA S3 — ECG Paredes & SCA
    files["cardio_s3_ecg_paredes_sca.svg"] = svg_wrap(
        "Doença Coronariana & ECG: Topografia das Paredes e Fluxo na SCA",
        panel(24, 48, 430, 366, "Topografia ECG (12 Derivações) × Artéria Culpada", "slate")
        + card(40, 82, 192, 92, "Parede Septal / Anterior", ["V1–V2 (Septal) · V3–V4 (Anterior)", "V1–V6 (Anterior Extensa)", "Artéria: Descendente Anterior (DA)", "Maior risco de choque e IC"], "red", 12, 10.8, 15)
        + card(246, 82, 192, 92, "Parede Lateral", ["DI, aVL (Lateral Alta)", "V5, V6 (Lateral Baixa)", "Artéria: Circunflexa (CX) / Diag.", "Atenção ao espelho em DIII"], "blue", 12, 10.8, 15)
        + card(40, 186, 192, 98, "Parede Inferior", ["DII, DIII, aVF (Supra ST)", "Artéria: Coronária Direita (80%)", "Se supra DIII > DII → sugere CD", "OBRIGATÓRIO fazer V3R, V4R, V7–V9"], "amber", 12, 10.8, 15)
        + card(246, 186, 192, 98, "Ventrículo Direito & Posterior", ["VD: supra em V3R, V4R e V1", "NÃO dar Nitratos/Morfina no IAM VD!", "Tratar com volume + reperfusão", "Posterior: infra V1–V3 / supra V7–V9"], "indigo", 12, 10.8, 15)
        + card(40, 296, 398, 104, "Critérios de Supra de ST Isquêmico (SBC / Hampton)", [
            "• Novo supra no ponto J em ≥ 2 derivações contíguas:",
            "  V2–V3: ≥ 2,0 mm (H ≥ 40a), ≥ 2,5 mm (H < 40a), ≥ 1,5 mm (M)",
            "  Demais derivações: ≥ 1,0 mm · V3R/V4R e V7–V9: ≥ 0,5 mm",
            "• Porta-ECG ≤ 10 min · Critérios de Sgarbossa no BRE",
        ], "white", 12, 10.6, 15)
        + panel(468, 48, 368, 366, "Espectro da SCA & Conduta Imediata", "slate")
        + pill(486, 82, 332, 54, "Dor Torácica → ECG em ≤ 10 min + Troponina hs", "MONABCH adaptado (O₂ só se SatO₂ < 90% · Morfina só se dor refratária)", "amber")
        + arrow(568, 136, 568, 158)
        + arrow(734, 136, 734, 158)
        + card(484, 158, 162, 140, "IAMCSST", [
            "Oclusão transmural",
            "Reperfusão IMEDIATA:",
            "• ICP 1ª porta-balão ≤ 90'",
            "• Ou Fibrinólise ≤ 30'",
            "  (Tenecteplase/Alteplase)",
            "  se transf. > 120 min",
            "• AAS + P2Y12 + Heparina",
        ], "red", 12, 10.6, 15)
        + card(658, 158, 162, 140, "SCASSST (IAMSSST / AI)", [
            "• IAMSSST: ↑ Troponina",
            "• AI: Troponina normal",
            "• Estratificar risco",
            "  (TIMI / GRACE)",
            "• Alto risco: CATE < 24h",
            "• Muito alto risco: < 2h",
            "• DAPT + Anticoagulação",
        ], "blue", 12, 10.6, 15)
        + card(484, 310, 336, 90, "Prevenção Secundária Pós-SCA / SCC", [
            "• Estatina de alta potência (LDL < 50 mg/dL na SBC 2025)",
            "• AAS contínuo + P2Y12 (12 meses padrão após SCA)",
            "• Betabloqueador (especialmente se FEVE reduzida)",
            "• iECA/BRA + controle rigoroso de PA, DM2 e tabagismo",
        ], "green", 12, 10.6, 15),
        "ECG Fácil — John Hampton 10ª ed. (2025) · Braunwald 13ª ed. (2025/2026) · Harrison 22ª ed. (2025) · Diretrizes SBC (2022/2025)",
    )

    # 4. CARDIOLOGIA S4 — IC Perfis & 4 Pilares
    files["cardio_s4_ic_hemodinamica_4pilares.svg"] = svg_wrap(
        "Insuficiência Cardíaca: Perfis de Stevenson, Fenótipos e 4 Pilares Terapêuticos",
        panel(24, 48, 398, 366, "Perfis Clínico-Hemodinâmicos (IC Descompensada)", "slate")
        + card(40, 82, 178, 118, "A · Quente e Seco", [
            "Sem congestão",
            "Sem hipoperfusão",
            "• Paciente compensado",
            "• Manter / otimizar os",
            "  4 pilares ambulatoriais",
        ], "green", 12, 10.8, 15)
        + card(228, 82, 178, 118, "B · Quente e Úmido (Mais comum)", [
            "Congestão + Boa perfusão",
            "(estertores, B3, TJP, edema)",
            "• Furosemida EV",
            "• Vasodilatador se PA alta",
            "  (Nitroglicerina/Nitropruss.)",
        ], "blue", 12, 10.8, 15)
        + card(40, 212, 178, 118, "L · Frio e Seco", [
            "Hipoperfusão sem congestão",
            "(PA baixa, extrem. frias)",
            "• Prova volêmica cautelosa",
            "• Avaliar inotrópico se",
            "  refratário ao volume",
        ], "amber", 12, 10.8, 15)
        + card(228, 212, 178, 118, "C · Frio e Úmido (Pior progn.)", [
            "Congestão + Hipoperfusão",
            "(choque cardiogênico)",
            "• Inotrópico (Dobutamina)",
            "• Vasopressor se hipotensão",
            "• Diurético após perfundir",
        ], "red", 12, 10.8, 15)
        + pill(40, 342, 366, 56, "Critérios Diagnósticos: Clínica + BNP/NT-proBNP + Ecocardiograma", "ICFEr ≤ 40% · ICFElr 41–49% · ICFEp ≥ 50% (H₂FPEF)", "indigo")
        + panel(436, 48, 400, 366, "Terapia Modificadora de Mortalidade (ICFEr — SBC 2026)", "slate")
        + card(452, 82, 180, 96, "1. ARNI (ou iECA / BRA)", ["Sacubitril-valsartana é 1ª", "linha preferencial (ou iECA)", "Aguardar 36h de washout", "iECA ↔ ARNI (angioedema)"], "blue", 11.8, 10.6, 15)
        + card(640, 82, 180, 96, "2. Betabloqueador (BB)", ["Apenas 3 reduzem mortalidade:", "Carvedilol, Bisoprolol,", "Succinato de Metoprolol", "Iniciar estável/euvolêmico"], "indigo", 11.8, 10.6, 15)
        + card(452, 190, 180, 96, "3. Antag. Mineralocorticoide", ["Espironolactona / Eplerenona", "Reduz morte súbita e fibrose", "Monitorar K⁺ (< 5,0) e", "função renal (TFGe ≥ 30)"], "amber", 11.8, 10.6, 15)
        + card(640, 190, 180, 96, "4. Inibidor de SGLT2", ["Dapagliflozina / Empagliflozina", "Benefício em TODAS as FEVEs", "(ICFEr, ICFElr e ICFEp)!", "Independe de diabetes"], "green", 11.8, 10.6, 15)
        + card(452, 298, 368, 102, "Integração HAS ↔ IC e Segunda Linha", [
            "• Bloqueadores de canal de cálcio (verapamil/diltiazem) são",
            "  CONTRAINDICADOS na ICFEr; anlodipino pode tratar HAS residual.",
            "• Hidralazina + Dinitrato de isossorbida: alternativa na DRC/intolerância",
            "  a iECA/BRA/ARNI ou classe III–IV em pacientes autodeclarados negros.",
        ], "white", 11.8, 10.6, 15),
        "Braunwald 13ª ed. (2025/2026) · Tratado SOCESP 4ª ed. · Diretrizes Brasileiras de IC — SBC (2026)",
    )

    # 5. PNEUMOLOGIA S1 — Asma Fenótipos & MART
    files["pneumo_s1_asma_fenotipos_gina.svg"] = svg_wrap(
        "Asma: Fenótipos Inflamatórios, Estratégia MART e Manejo da Crise",
        panel(24, 48, 390, 366, "Fisiopatologia & Fenótipos (Além da Poeira Ambiental)", "slate")
        + card(40, 82, 358, 96, "Endótipo T2-High (Eosinofílica / Alérgica — ~80%)", [
            "• Mediadores: Th2, ILC2, IL-4, IL-5, IL-13 e IgE",
            "• Biomarcadores: Eosinófilos ≥ 150–300/µL, FeNO elevado, IgE",
            "• Alta resposta ao Corticoide Inalatório (CI) e imunobiológicos",
        ], "blue", 11.8, 10.8, 15)
        + card(40, 188, 358, 90, "Endótipo T2-Low (Neutrofílica / Paucigranulocítica)", [
            "• Associada a tabagismo, obesidade, poluição e asma ocupacional",
            "• Menor resposta a CI isolado · considerar macrolídeos/LAMA",
        ], "amber", 11.8, 10.8, 15)
        + card(40, 288, 358, 112, "Diagnóstico Funcional & Controle (GINA / SBPT)", [
            "• Espirometria obstrutiva (VEF₁/CVF < LIN ou < 0,75–0,80)",
            "• Resposta ao BD: ↑ VEF₁ ≥ 12% e ≥ 200 mL (ou 10% do previsto)",
            "• Avaliar nas últimas 4 semanas: sintomas diurnos > 2×/sem,",
            "  despertar noturno, resgate > 2×/sem, limitação de atividades",
        ], "white", 11.8, 10.6, 15)
        + panel(428, 48, 408, 366, "Via Preferencial GINA (Trilha 1) & Crise Aguda", "slate")
        + card(444, 82, 376, 126, "Trilha 1 Preferencial: CI + Formoterol (Sem SABA Isolado!)", [
            "• Etapas 1–2: Formoterol + Budesonida sob demanda",
            "• Etapas 3–4 (MART): manutenção E alívio com o mesmo inalador",
            "• Por quê? Formoterol é LABA com início rápido (1–3 min)",
            "  e SABA isolado aumenta hiper-responsividade e mortalidade",
            "• Etapa 5: Associar LAMA (tiotrópio) e avaliar imunobiológico",
        ], "green", 11.8, 10.8, 15)
        + card(444, 218, 184, 182, "Imunobiológicos (Etapa 5)", [
            "• Omalizumabe: anti-IgE",
            "  (asma alérgica grave)",
            "• Mepolizumabe / Benral.:",
            "  anti-IL-5 / anti-IL-5R",
            "• Dupilumabe: anti-IL-4Rα",
            "  (eosinófilos / FeNO alto)",
            "• Tezepelumabe: anti-TSLP",
        ], "indigo", 11.5, 10.6, 15)
        + card(636, 218, 184, 182, "Manejo da Crise (PS)", [
            "• SABA inalatório (4–10 jatos",
            "  c/ espaçador a cada 20 min)",
            "• Corticoide sistêmico precoce",
            "  (Prednisona 40–50 mg VO)",
            "• Brometo de ipratrópio",
            "• O₂ alvo: SatO₂ 93–95%",
            "• MgSO₄ EV se crise grave",
        ], "red", 11.5, 10.6, 15),
        "West 10ª ed. (2023) · Murray & Nadel 7ª ed. (2021) · Diretrizes SBPT (2020–2025) & GINA 2025",
    )

    # 6. PNEUMOLOGIA S2 — Espirometria, DPOC & Dispositivos
    files["pneumo_s2_espirometria_dpoc.svg"] = svg_wrap(
        "DPOC & Espirometria: Curvas Diagnósticas, GOLD ABE e Dispositivos",
        panel(24, 48, 412, 366, "Interpretação da Espirometria & Alça Fluxo-Volume", "slate")
        + '  <line x1="68" y1="224" x2="404" y2="224" stroke="#64748b" stroke-width="1.5" />\n'
        + '  <line x1="68" y1="86" x2="68" y2="256" stroke="#64748b" stroke-width="1.5" />\n'
        + f'  <text x="54" y="155" text-anchor="middle" transform="rotate(-90 54 155)" font-family="{FONT}" font-size="10.5" fill="#475569">Fluxo (L/s)</text>\n'
        + f'  <text x="366" y="240" font-family="{FONT}" font-size="10.5" fill="#475569">Volume</text>\n'
        # Normal loop
        + '  <path d="M 68 224 L 116 96 Q 230 138 386 224" fill="none" stroke="#059669" stroke-width="2.8" />\n'
        + '  <path d="M 386 224 Q 230 264 68 224" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="4 3" />\n'
        # Obstructive (DPOC concave spoon)
        + '  <path d="M 68 224 L 106 146 Q 170 212 364 224" fill="none" stroke="#dc2626" stroke-width="3" />\n'
        # Restrictive
        + '  <path d="M 68 224 L 102 132 Q 175 168 258 224" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="6 4" />\n'
        + card(40, 266, 380, 134, "Critérios Espirométricos (West / SBPT 2024)", [
            "● Verde (Normal): pico expiratório agudo · VEF₁/CVF ≥ 0,70",
            "● Vermelho (DPOC / Obstrução): concavidade em 'colher' (colapso de",
            "   vias aéreas distais). VEF₁/CVF pós-BD < 0,70 sem normalizar",
            "● Azul (Restrição): morfologia preservada com ↓ CVF e VEF₁/CVF normal/alto",
            "• DPOC vs Asma: tabagismo ≥ 10–20 maços-ano, início > 40a, dispneia prog.",
        ], "white", 11.8, 10.6, 15)
        + panel(450, 48, 386, 366, "Classificação GOLD ABE & Técnica Inalatória", "slate")
        + card(466, 82, 174, 102, "Grupo E (≥ 2 mod. ou ≥ 1 hosp.)", [
            "Exacerbador frequente",
            "Inicial: LABA + LAMA",
            "Se Eosinófilos ≥ 300:",
            "Considerar LABA+LAMA+CI",
        ], "red", 11.2, 10.5, 15)
        + card(648, 82, 174, 102, "Grupos A e B (0–1 exac. mod.)", [
            "A (mMRC 0–1 / CAT < 10):",
            "1 broncodilatador",
            "B (mMRC ≥ 2 / CAT ≥ 10):",
            "LABA + LAMA inicial!",
        ], "blue", 11.2, 10.5, 15)
        + card(466, 194, 356, 102, "Medidas que Reduzem Mortalidade na DPOC", [
            "1. Cessação do Tabagismo (intervenção de maior impacto)",
            "2. Oxigenoterapia domiciliar (≥ 15h/dia) se PaO₂ ≤ 55 mmHg",
            "   (ou ≤ 59 mmHg com cor pulmonale / policitemia Ht > 55%)",
            "3. Reabilitação pulmonar e Vacinação (Influenza, Pneumo, VSR)",
        ], "green", 11.6, 10.6, 15)
        + card(466, 306, 356, 94, "Uso Correto das 'Bombinhas' (SBPT)", [
            "• pMDI (Spray): agitar, expirar fundo, disparo + inspiração LENTA",
            "  e profunda (3–5s) + pausa inspiratória de 10s (usar espaçador)",
            "• DPI (Pó seco — Turbuhaler/Ellipta): inspiração RÁPIDA e vigorosa",
        ], "amber", 11.6, 10.6, 15),
        "West 10ª ed. (2023) · Murray & Nadel 7ª ed. (2021) · Porto & Porto 9ª ed. (2025) · Diretrizes SBPT (2024–2025) & GOLD",
    )

    # 7. PNEUMOLOGIA S3 — Pneumonias & CURB-65
    files["pneumo_s3_pac_curb65_atb.svg"] = svg_wrap(
        "Pneumonia Adquirida na Comunidade: Síndromes, CURB-65 e Antibioticoterapia",
        panel(24, 48, 390, 366, "Diferenciação Clínica & Radiológica", "slate")
        + card(40, 82, 358, 96, "Pneumonia Bacteriana Típica (S. pneumoniae #1)", [
            "• Início súbito: febre alta, calafrios, tosse produtiva purulenta",
            "• Dor torácica pleurítica + consolidação lobar com broncograma aéreo",
            "• Exame (Porto): macicez, FTV aumentado, crepitações e sopro tubário",
        ], "blue", 11.8, 10.6, 15)
        + card(40, 188, 358, 96, "Pneumonia Atípica (Mycoplasma, Chlamydophila, Legionella)", [
            "• Início subagudo: febre baixa, tosse seca, mialgia, cefaleia",
            "• Dissociação clínico-radiológica (infiltrado intersticial difuso)",
            "• Atenção Legionella: diarreia, hiponatremia, alteração TGO/TGP",
        ], "indigo", 11.8, 10.6, 15)
        + card(40, 294, 358, 106, "Pneumonias Virais (Influenza, SARS-CoV-2, VSR)", [
            "• Padrão em vidro fosco bilateral periférico na TC de tórax",
            "• Oseltamivir se Influenza grave/risco (idealmente ≤ 48h)",
            "• Dexametasona 6 mg/dia na COVID-19 se hipoxemia (SatO₂ < 94%)",
        ], "white", 11.8, 10.6, 15)
        + panel(428, 48, 408, 366, "Escore CURB-65 (Local de Tratamento) & Antimicrobianos", "slate")
        + card(444, 82, 376, 98, "CURB-65 (1 ponto por critério presente)", [
            "• C: Confusão mental (desorientação recente / AMTS ≤ 8)",
            "• U: Ureia > 50 mg/dL   ·   R: Frequência Respiratória ≥ 30 irpm",
            "• B: PA sistólica < 90 ou diastólica ≤ 60 mmHg   ·   65: Idade ≥ 65 anos",
            "• Sempre avaliar contexto social, tolerância VO e SatO₂ (< 90%)",
        ], "amber", 11.8, 10.6, 15)
        + card(444, 190, 184, 102, "0–1 ponto → Ambulatorial", [
            "Sem comorbidades:",
            "Amoxicilina (ou Macrolídeo)",
            "Com comorbidade / ATB 90d:",
            "Amoxi-Clav + Macrolídeo",
            "ou Quinolona respiratória",
        ], "green", 11.4, 10.5, 15)
        + card(636, 190, 184, 102, "≥ 2 pontos → Hospitalar", [
            "2 pts: Enfermaria (avaliar)",
            "≥ 3 pts: Internação / UTI",
            "Enfermaria: Ceftriaxona +",
            "Azitromicina (ou Quinolona)",
            "UTI: Beta-lactâmico + Macrol./Q.",
        ], "red", 11.4, 10.5, 15)
        + card(444, 302, 376, 98, "Critérios Menores de Gravidade & Seguimento", [
            "• Complicações: Derrame parapneumônico (toracocentese se > 1 cm em",
            "  decúbito lateral) · empiema (pH < 7,2 / glicose < 40 / pus → drenar)",
            "• Troca para VO ao atingir estabilidade clínica (afebril 24–48h)",
        ], "white", 11.8, 10.6, 15),
        "Murray & Nadel 7ª ed. (2021) · Harrison 22ª ed. (2025) · Cecil 27ª ed. (2023) · Diretrizes SBPT (PAC)",
    )

    # 8. PNEUMOLOGIA S4 — Tuberculose Fluxograma & RIPE
    files["pneumo_s4_tb_patogenese_ripez.svg"] = svg_wrap(
        "Tuberculose: Transmissão, Investigação Diagnóstica, RIPE e Contatos",
        panel(24, 48, 392, 366, "Patogênese, Clínica & Investigação Diagnóstica", "slate")
        + card(40, 82, 360, 88, "Transmissão & Busca de Sintomático Respiratório", [
            "• Via aérea exclusiva por aerossóis (núcleos goticulares)",
            "• Tosse ≥ 3 semanas (≥ 2 sem em grupos de alto risco / HIV)",
            "• Febre vespertina, sudorese noturna, emagrecimento + RX ápices",
        ], "amber", 11.8, 10.6, 15)
        + card(40, 180, 360, 114, "Algoritmo Diagnóstico (MS / SBPT)", [
            "• 1ª escolha: TRM-TB (GeneXpert) em 1 amostra de escarro",
            "  (detecta M. tuberculosis em ~2h + resistência à Rifampicina)",
            "• Baciloscopia (Ziehl-Neelsen): 2 amostras (se TRM indisponível)",
            "• Cultura + Teste de Sensibilidade: sempre se TRM-R ou retratamento",
        ], "blue", 11.8, 10.6, 15)
        + card(40, 304, 360, 96, "Controle de Transmissão & Coinfecção HIV", [
            "• Precaução para AEROSSÓIS (máscara N95/PFF2 + quarto isolado)",
            "• Paciente usa máscara cirúrgica · Infectividade cai ~2 sem de tto",
            "• Testagem para HIV obrigatória para todo caso diagnosticado",
        ], "indigo", 11.8, 10.6, 15)
        + panel(430, 48, 406, 366, "Esquema Básico (2RHZE / 4RH) & Rastreamento de Contatos", "slate")
        + card(446, 82, 374, 108, "Esquema Básico (≥ 10 anos): 6 meses", [
            "• Fase Intensiva (2 meses): RHZE (Rifampicina + Isoniazida +",
            "  Pirazinamida + Etambutol) · TDO (Tratamento Diretamente Observado)",
            "• Fase Manutenção (4 meses): RH (Rifampicina + Isoniazida)",
            "• Meningite/Osteoarticular: manter RH por 10 meses (total 12m + CE)",
        ], "green", 11.8, 10.6, 15)
        + card(446, 200, 374, 100, "Efeitos Adversos Principais (Vigiar Hepatotoxicidade)", [
            "• R: urina alaranjada, intolerância gástrica, indução P450",
            "• H: neuropatia periférica (prevenir c/ Piridoxina B6), hepatite",
            "• Z: hiperuricemia/gota, hepatite · E: neurite óptica (cores/acuidade)",
        ], "red", 11.8, 10.6, 15)
        + card(446, 310, 374, 90, "Avaliação de Contatos & Tratamento da ILTB", [
            "• Contatos sintomáticos: investigar TB ativa (TRM-TB + RX)",
            "• Assintomáticos: PT (≥ 5 mm positivo no contato) ou IGRA",
            "• Descartada TB ativa → Tratar ILTB (3HP semanal ou 6H/9H ou 4R)",
        ], "white", 11.8, 10.6, 15),
        "Harrison 22ª ed. (2025) · Murray & Nadel 7ª ed. (2021) · Diretrizes SBPT & Manual MS",
    )

    # 9. ENDOCRINOLOGIA S3 — Eixo Tireoide & Nódulos
    files["endo_s3_eixo_tireoide_nodulos.svg"] = svg_wrap(
        "Tireoide: Eixo HHT, Diagnóstico Diferencial e Abordagem de Nódulos",
        panel(24, 48, 402, 366, "Eixo Hipotálamo–Hipófise–Tireoide & Semiologia", "slate")
        + pill(115, 78, 220, 42, "Hipotálamo → TRH", "", "blue")
        + arrow(225, 120, 225, 138)
        + pill(115, 138, 220, 42, "Hipófise Anterior → TSH", "", "indigo")
        + arrow(225, 180, 225, 198)
        + pill(95, 198, 260, 46, "Tireoide → T4 Livre (pró-horm.) + T3", "Feedback negativo de T3/T4L sobre TRH e TSH", "green")
        + card(40, 256, 370, 144, "Padrões Laboratoriais & Palpação (Porto & Porto)", [
            "• Hipo 1º (Hashimoto #1): ↑ TSH + ↓ T4L · Subclínico: ↑ TSH + T4L N",
            "• Hiper 1º (Graves #1): ↓ TSH + ↑ T4L/T3 · Subclínico: ↓ TSH + T4L N",
            "• Doença Central (rara): TSH normal/baixo com T4L baixo",
            "• Tireoidite Subaguda (De Quervain): dor cervical, ↑ VHS, ↓ captação",
            "• Exame físico: palpação por abordagem posterior na deglutição",
        ], "white", 11.6, 10.6, 15)
        + panel(440, 48, 396, 366, "Investigação de Nódulo Tireoidiano & Tratamento", "slate")
        + pill(458, 82, 360, 44, "Nódulo palpável / incidental → Dosar TSH + USG Cervical", "", "amber")
        + arrow(548, 126, 548, 148)
        + arrow(728, 126, 728, 148)
        + card(456, 148, 174, 126, "TSH Suprimido (↓)", [
            "Cintilografia c/ Iodo/Tc",
            "• Nódulo QUENTE",
            "  (hipercaptante):",
            "  rarissimamente maligno",
            "  (NÃO fazer PAAF!)",
            "• Nódulo frio → PAAF",
        ], "blue", 11.5, 10.5, 15)
        + card(640, 148, 180, 126, "TSH Normal ou Alto", [
            "PAAF guiada por USG",
            "conforme risco (TI-RADS",
            "e tamanho ≥ 1,0–2,5 cm)",
            "Sistema Bethesda (I–VI):",
            "• II: Benigno (seguimento)",
            "• V/VI: Cirurgia (Ca papil. #1)",
        ], "indigo", 11.5, 10.5, 15)
        + card(456, 286, 364, 114, "Conduta nas Disfunções (Lúcio Vilar / Williams / SBEM)", [
            "• Hipotireoidismo: Levotiroxina em jejum (dose plena 1,6 mcg/kg;",
            "  iniciar 12,5–25 mcg em idosos/coronariopatas)",
            "• Hipertireoidismo Graves: Metimazol (1ª linha; PTU no 1º trim. gest.)",
            "  + Betabloqueador · Temp. tireoidiana: PTU + Lugol (1h após) + CE",
        ], "green", 11.5, 10.6, 15),
        "Lúcio Vilar 8ª ed. (2025) · Williams 15ª ed. (2025) · Porto & Porto 9ª ed. (2025) · Cecil 27ª ed. (2023) · Diretrizes SBEM",
    )

    # 10. ENDOCRINOLOGIA S4 — Obesidade & Síndrome Metabólica
    files["endo_s4_obesidade_sm_terapia.svg"] = svg_wrap(
        "Obesidade e Síndrome Metabólica: Fisiopatologia, Diagnóstico e Terapia",
        panel(24, 48, 404, 366, "Eixo Neuro-Hormonal, Adipopatia & Síndrome Metabólica", "slate")
        + card(40, 82, 372, 114, "Regulação Central do Apetite (Núcleo Arqueado — Hipotálamo)", [
            "• Via Anorexígena (POMC/CART): ativada por Leptina, Insulina e GLP-1",
            "• Via Orexígena (NPY/AgRP): ativada por Grelina (gástrica pré-prandial)",
            "• Na Obesidade: resistência hipotalâmica à leptina + inflamação crônica",
            "  do tecido adiposo visceral (↑ TNF-α, IL-6, PAI-1; ↓ adiponectina)",
        ], "indigo", 11.6, 10.6, 15)
        + card(40, 206, 372, 114, "Critérios de Síndrome Metabólica (Harmonizados — ≥ 3 de 5)", [
            "1. Circunferência abdominal aumentada (sul-am.: ≥ 90 H / ≥ 80 M cm)",
            "2. Triglicerídeos ≥ 150 mg/dL (ou em tratamento específico)",
            "3. HDL-c < 40 mg/dL (H) ou < 50 mg/dL (M)",
            "4. PA ≥ 130/85 mmHg   ·   5. Glicemia jejum ≥ 100 mg/dL",
        ], "amber", 11.6, 10.6, 15)
        + card(40, 330, 372, 70, "Investigação Secundária & Comorbidades", [
            "• Excluir hipotireoidismo, Cushing e fármacos; rastrear MASLD,",
            "  SAHOS, osteoartrite, DM2, HAS e risco CV (metas lipídicas SBC)",
        ], "white", 11.6, 10.6, 15)
        + panel(442, 48, 394, 366, "Escalonamento Terapêutico (SBD / SBEM / ABESO 2025)", "slate")
        + card(458, 82, 362, 74, "1. Base Universal: Tratamento Não Farmacológico", [
            "• Déficit calórico sustentável + treino aeróbico e resistido",
            "• Meta clínica inicial: perda ≥ 5–10% já reduz esteatose e risco DM2",
        ], "green", 11.6, 10.6, 15)
        + card(458, 166, 362, 134, "2. Farmacoterapia (IMC ≥ 30 ou ≥ 27 com comorbidades)", [
            "• Agonistas GLP-1 / Duplos GIP-GLP-1 (Semaglutida 2,4 mg;",
            "  Tirzepatida): perda ~15–22% + proteção CV (SELECT)",
            "• Liraglutida 3,0 mg · Sibutramina (evitar em DCV/HAS descontr.)",
            "• Orlistate (inibe lipase; esteatorreia) · Naltrexona + Bupropiona",
            "  (reduz fissura/compulsão; cuidado em HAS e epilepsia)",
        ], "blue", 11.6, 10.6, 15)
        + card(458, 310, 362, 90, "3. Cirurgia Bariátrica (Bypass em Y de Roux / Sleeve)", [
            "• IMC ≥ 40 kg/m² ou ≥ 35 c/ comorbidades (ou ≥ 30 se DM2 refrat.)",
            "• Suplementação vitalícia pós-op (B12, Fe, Ca/Vit D, tiamina B1)",
        ], "red", 11.6, 10.6, 15),
        "Lúcio Vilar 8ª ed. (2025) · Williams 15ª ed. (2025) · Diretrizes SBEM & SBD (2025/2026)",
    )

    # 11. NEFROLOGIA S1 — Néfron, Eletrólitos & Gasometria
    files["nefro_s1_nefron_eletrolitos_ab.svg"] = svg_wrap(
        "Fisiologia Tubular do Néfron, Eletrólitos e Interpretação da Gasometria",
        panel(24, 48, 412, 366, "Segmentos do Néfron, Diuréticos & Sódio / Potássio", "slate")
        + card(40, 82, 184, 92, "Túbulo Proximal (TCP)", [
            "Reabsorve ~65% Na⁺/H₂O,",
            "100% glicose/aa, 85% HCO₃⁻",
            "Alvo: Acetazolamida (AC)",
            "e iSGLT2 · Fanconi = disfunção",
        ], "blue", 11.6, 10.5, 15)
        + card(236, 82, 184, 92, "Alça de Henle (NKCC2)", [
            "Ramo espesso ascendente",
            "Gera gradiente medular",
            "Alvo: Furosemida (alça)",
            "Bartter · Hipercalciúria",
        ], "indigo", 11.6, 10.5, 15)
        + card(40, 184, 184, 92, "Túbulo Distal (NCC)", [
            "Reabsorve ~5–8% NaCl",
            "Alvo: Tiazídicos (HCTZ)",
            "Aumenta reabsorção Ca²⁺",
            "Gitelman · Risco hipoNa⁺/K⁺",
        ], "amber", 11.6, 10.5, 15)
        + card(236, 184, 184, 92, "Túbulo Coletor (ENaC / H⁺)", [
            "Cél. principal: ENaC (K⁺ sai)",
            "Aldosterona e ADH (AQP2)",
            "Alvo: Espironolactona/Amilor.",
            "Liddle · ATR tipo 1 e 4",
        ], "green", 11.6, 10.5, 15)
        + card(40, 286, 380, 114, "Regra de Ouro: Hiponatremia & Hipercalemia (Riella / SBN)", [
            "• Hiponatremia: NaCl 3% em bolus SE sintomas graves (convulsão/coma)",
            "  Limite máximo de elevação: ≤ 8 mEq/L em 24h (evitar mielinólise pontina!)",
            "• Hipercalemia c/ alteração ECG (onda T apiculada, QRS largo):",
            "  1º Gluconato de Cálcio 10% (estabiliza) → 2º Glicoinsulinoterapia / β₂",
        ], "red", 11.5, 10.5, 15)
        + panel(450, 48, 386, 366, "Algoritmo de Interpretação da Gasometria Arterial", "slate")
        + card(466, 82, 354, 72, "Passo 1 — pH (Normal: 7,35–7,45)", [
            "• pH < 7,35 → Acidemia  |  pH > 7,45 → Alcalemia",
            "• PaCO₂ (35–45 mmHg) = Respiratório  |  HCO₃⁻ (22–26) = Metabólico",
        ], "white", 11.8, 10.6, 15)
        + card(466, 164, 354, 88, "Passo 2 — Compensação (Winter & R. Expectadas)", [
            "• Acidose metabólica: PaCO₂ esp = 1,5 × HCO₃⁻ + 8 (± 2)",
            "• PaCO₂ real > esperada → Acidose respiratória associada (misto)",
            "• Alcalose metab.: ΔPaCO₂ ≈ 0,7 × ΔHCO₃⁻ (limite ~55 mmHg)",
        ], "blue", 11.8, 10.6, 15)
        + card(466, 262, 354, 138, "Passo 3 — Ânion Gap & Delta-Delta na Acidose Metab.", [
            "• AG = Na⁺ − (Cl⁻ + HCO₃⁻) · Normal: 8–12 mEq/L (corrigir p/ album.)",
            "• AG Aumentado (GOLDMARK): Cetoacidose, Lactato, Uremia, Tox.",
            "• AG Normal (Hiperclorêmica): Diarreia, ATRs, uso excessivo de SF 0,9%",
            "• ΔAG / ΔHCO₃⁻: < 1 (hiperclorêmica assoc.) · > 2 (alcalose assoc.)",
        ], "amber", 11.8, 10.6, 15),
        "Guyton & Hall 15ª ed. (2025) · Riella 7ª ed. (2024) · Brenner & Rector 12ª ed. (2026) · Harrison 22ª ed. (2025) · SBN",
    )

    # 12. NEFROLOGIA S2 — LRA KDIGO, Etiologias & Urgência Dialítica
    files["nefro_s2_lra_kdigo_etiologia.svg"] = svg_wrap(
        "Lesão Renal Aguda (LRA): Estadiamento KDIGO, Etiologias e Urgência Dialítica",
        panel(24, 48, 812, 136, "1. Critérios Diagnósticos e Estadiamento KDIGO da LRA", "slate")
        + card(40, 80, 248, 90, "Estágio 1", [
            "• Cr ↑ 1,5–1,9× basal (em 7 dias)",
            "  OU ↑ ≥ 0,3 mg/dL em 48 horas",
            "• Diurese < 0,5 mL/kg/h por 6–12h",
        ], "amber", 12, 10.8, 15)
        + card(306, 80, 248, 90, "Estágio 2", [
            "• Cr ↑ 2,0–2,9× basal",
            "• Diurese < 0,5 mL/kg/h por ≥ 12h",
            "• Suspender nefrotóxicos/ajuste dose",
        ], "indigo", 12, 10.8, 15)
        + card(572, 80, 248, 90, "Estágio 3", [
            "• Cr ↑ ≥ 3,0× basal OU Cr ≥ 4,0 mg/dL",
            "  OU início de TRS",
            "• Diurese < 0,3 mL/kg/h ≥ 24h / anúria",
        ], "red", 12, 10.8, 15)
        + panel(24, 198, 468, 216, "2. Diagnóstico Diferencial Etiológico", "slate")
        + card(40, 232, 140, 168, "Pré-Renal (~55%)", [
            "Hipovolemia / choque",
            "FENa < 1%",
            "FEUreia < 35%",
            "(útil com diurético)",
            "Na⁺u < 20 mEq/L",
            "OsmU > 500 mOsm",
            "EAS: cilindros hialinos",
        ], "blue", 11.4, 10.4, 15)
        + card(188, 232, 146, 168, "Renal / NTA (~40%)", [
            "Isquemia / nefrotóxicos",
            "FENa > 2%",
            "FEUreia > 50%",
            "Na⁺u > 40 mEq/L",
            "OsmU < 350 mOsm",
            "EAS: cilindros granulosos",
            "pigmentados ('lamacentos')",
        ], "amber", 11.4, 10.4, 15)
        + card(342, 232, 136, 168, "Pós-Renal (~5%)", [
            "Obstrução (HPB, cálculo,",
            "neoplasia pélvica)",
            "1º Passo: USG renal",
            "(hidronefrose) + SVD",
            "para desobstrução",
            "Vigiar poliúria",
            "pós-obstrutiva!",
        ], "green", 11.4, 10.4, 15)
        + panel(506, 198, 330, 216, "3. Indicações de Hemodiálise de Urgência (AEIOU)", "slate")
        + card(522, 232, 298, 168, "Refratariedade às Medidas Clínicas:", [
            "• A — Acidose metabólica grave refratária (pH < 7,1)",
            "• E — Eletrólitos: Hipercalemia refratária (> 6,5 ou ECG)",
            "• I — Intoxicações dialisáveis (lítio, metanol, etilenoglicol)",
            "• O — Overload (hipervolemia / EAP refratário a diurético)",
            "• U — Uremia franca: encefalopatia, pericardite, sangramento",
            "• Sempre corrigir causa reversível e ajustar ATB!",
        ], "red", 11.6, 10.7, 16),
        "Brenner & Rector 12ª ed. (2026) · Riella 7ª ed. (2024) · Harrison 22ª ed. (2025) · KDIGO & Diretrizes SBN (2026)",
    )

    # 13. NEFROLOGIA S3 — DRC Estadiamento CGA, Nefroproteção & Complicações
    files["nefro_s3_drc_cga_complicacoes.svg"] = svg_wrap(
        "Doença Renal Crônica (DRC): Estadiamento CGA, Nefroproteção e Complicações",
        panel(24, 48, 396, 366, "Classificação CGA (KDIGO 2024) & Causas Principais", "slate")
        + card(40, 82, 364, 96, "Critério Diagnóstico (Duração > 3 meses)", [
            "• TFGe (CKD-EPI 2021 sem raça) < 60 mL/min/1,73 m²",
            "• OU Marcador de lesão renal (RAC ≥ 30 mg/g, hematúria,",
            "  anormalidade estrutural) — Causas #1: DM2 e HAS",
        ], "blue", 11.6, 10.6, 15)
        + card(40, 188, 176, 114, "Categorias de TFGe (G)", [
            "• G1: ≥ 90 (Normal/alta)",
            "• G2: 60–89 (Lev. reduz.)",
            "• G3a: 45–59 · G3b: 30–44",
            "• G4: 15–29 (Preparo TRS)",
            "• G5: < 15 (Falência renal)",
        ], "indigo", 11.5, 10.5, 15)
        + card(224, 188, 180, 114, "Albuminúria (RAC mg/g)", [
            "• A1: < 30 (Normal)",
            "• A2: 30–300 (Mod. aum.)",
            "• A3: > 300 (Acentuada)",
            "• Risco CV cresce já em G3",
            "  mesmo sem diálise!",
        ], "amber", 11.5, 10.5, 15)
        + card(40, 312, 364, 88, "4 Pilares de Nefroproteção (KDIGO 2024 / SBN 2026)", [
            "1. iECA ou BRA (dose máx. tolerada) · 2. iSGLT2 (até TFGe ≥ 20)",
            "3. Finerenona (ARM não esteroidal na DM2 c/ albuminúria)",
            "4. Agonista GLP-1 + controle PA + estatina + evitar AINEs",
        ], "green", 11.5, 10.5, 15)
        + panel(434, 48, 402, 366, "Complicações Sistêmicas da DRC (Anemia, DMO e Acidose)", "slate")
        + card(450, 82, 370, 108, "Anemia da DRC (Normocítica Normocrômica)", [
            "• Causa: ↓ Eritropoietina (EPO) + ↑ Hepcidina (ferropenia funcional)",
            "• 1º Corrigir estoques de ferro (alvo Ferritina > 100–200 e TSAT > 20%)",
            "• 2º Eritropoietina (AEE) se Hb < 10 g/dL · Alvo Hb: 10–11,5 g/dL",
            "  (NÃO normalizar > 13 g/dL pelo risco de trombose/AVC/morte)",
        ], "red", 11.6, 10.5, 15)
        + card(450, 200, 370, 114, "Distúrbio Mineral e Ósseo (DMO-DRC)", [
            "• ↑ Fósforo + ↓ 1,25-(OH)₂-Vit D → ↓ Cálcio → Hiperparatireoidismo 2º",
            "• Conduta: dieta hipofosfatêmica + quelante de P (sevelâmer/CaCO₃)",
            "  + Vitamina D ativa (calcitriol) / calcimimético (cinacalcete)",
            "• Osteíte fibrosa cística (↑↑ PTH) vs Doença óssea adinâmica (↓↓ PTH)",
        ], "amber", 11.6, 10.5, 15)
        + card(450, 324, 370, 76, "Acidose Metabólica & Preparo Dialítico", [
            "• Bicarbonato de sódio VO se HCO₃⁻ < 18–22 mEq/L (protege osso/músculo)",
            "• Encaminhar para confecção de FAV precoce quando TFGe < 20–25",
        ], "white", 11.6, 10.5, 15),
        "KDIGO CKD (2024) · Riella 7ª ed. (2024) · Brenner & Rector 12ª ed. (2026) · Diretrizes SBN (2026)",
    )

    # 14. NEFROLOGIA S4 — Hemodiálise & Glomerulopatias
    files["nefro_s4_hemodialise_glomerulo.svg"] = svg_wrap(
        "Hemodiálise (Princípios e Complicações) & Síndromes Glomerulares",
        panel(24, 48, 412, 366, "Terapia Renal Substitutiva: Hemodiálise na Prática", "slate")
        + card(40, 82, 380, 96, "Princípios Físico-Químicos do Dialisador", [
            "• Difusão: transporte por gradiente de concentração (ureia, K⁺)",
            "• Ultrafiltração (UF): gradiente de pressão hidrostática (remove H₂O)",
            "• Fluxo em CONTRACORRENTE (sangue ↔ dialisato) mantém eficácia",
            "• Meta de adequação: Kt/V ≥ 1,2 por sessão (3×/sem · ~4h)",
        ], "blue", 11.6, 10.6, 15)
        + card(40, 188, 380, 100, "Acesso Vascular & Acompanhamento Ambulatorial", [
            "• 1ª escolha: Fístula Arteriovenosa (FAV) — menor infecção/trombose",
            "  (preservar veias do membro não dominante; aguardar maturação 4–8 sem)",
            "• Cateter Duplo Lúmen (CDL): ponte urgente (maior risco de bacteremia)",
            "• Avaliar peso seco, TJP, edema e frêmito/sopro da FAV à beira-leito",
        ], "green", 11.6, 10.6, 15)
        + card(40, 298, 380, 102, "Complicações Intradialíticas Mais Frequentes", [
            "• Hipotensão intradialítica (#1): excesso de UF rápida → reduzir UF / Trendel.",
            "• Síndrome do Desequilíbrio: edema cerebral (1ª sessão / ureia muito alta)",
            "• Cãibras, reação ao dialisador, embolia gasosa e infecção de cateter",
        ], "red", 11.6, 10.6, 15)
        + panel(450, 48, 386, 366, "Barreira Glomerular: Síndrome Nefrítica vs Nefrótica", "slate")
        + card(466, 82, 354, 134, "Síndrome Nefrítica (Inflamação Endotelial / Mesangial)", [
            "• Clínica: Hematúria dismórfica (acantócitos) + cilindros hemáticos",
            "  + Hipertensão + Edema + Oligúria + Proteinúria subnefrótica",
            "• GNPE (consome C3, anti-DNase B/ASLO; biópsia só se atípica)",
            "• Nefropatia por IgA (sinfaringítica, complemento NORMAL)",
            "• GNRP: crescentes → Pulso Metilprednisolona + Ciclofosfamida",
        ], "amber", 11.6, 10.5, 15)
        + card(466, 226, 354, 174, "Síndrome Nefrótica (Lesão Podocitária / MBG)", [
            "• Tétrade: Proteinúria ≥ 3,5 g/24h (ou ≥ 50 mg/kg) + Hipoalbuminemia",
            "  (< 3,0) + Edema generalizado + Hiperlipidemia / Lipidúria",
            "• Complicações: Trombose (veia renal — ↓ antitrombina III), PBE/infec.",
            "• Criança: Lesões Mínimas (#1 · corticoide sensível)",
            "• Adulto: GESF (#1 geral) · Membranosa (#1 idoso · anti-PLA2R)",
            "• Suporte: iECA/BRA + estatina + diurético + avaliar anticoagulação",
        ], "indigo", 11.6, 10.5, 15),
        "Riella 7ª ed. (2024) · Brenner & Rector 12ª ed. (2026) · Cecil 27ª ed. (2023) · Porto & Porto 9ª ed. (2025) · KDIGO & SBN",
    )

    # 15. CURSO ECG S1 — Potencial de Ação, Dipolo e Einthoven
    files["ecg_curso_s1_potencial_acao_dipolo.svg"] = svg_wrap(
        "Curso ECG Módulo I: Potencial de Ação Cardíaco, Teoria do Dipolo e Derivações",
        panel(24, 48, 412, 366, "Potencial de Ação Rápido (Miócito) vs Lento (Nó SA)", "slate")
        + '  <line x1="60" y1="214" x2="412" y2="214" stroke="#64748b" stroke-width="1.3" />\n'
        + '  <line x1="60" y1="84" x2="60" y2="232" stroke="#64748b" stroke-width="1.3" />\n'
        # Fast AP curve (Phase 4 -> 0 -> 1 -> 2 -> 3 -> 4)
        + '  <path d="M 62 204 L 96 204 L 104 102 L 116 116 L 194 122 Q 222 156 236 204 L 386 204" fill="none" stroke="#0284c7" stroke-width="3" />\n'
        # Slow AP curve (SA Node)
        + '  <path d="M 88 186 Q 134 170 154 128 Q 186 154 214 186 Q 258 170 278 128 Q 312 154 342 186" fill="none" stroke="#d97706" stroke-width="2.5" stroke-dasharray="5 3" />\n'
        + f'  <text x="104" y="94" font-family="{FONT}" font-size="10.5" font-weight="700" fill="#0369a1">0 (INa)</text>\n'
        + f'  <text x="155" y="114" font-family="{FONT}" font-size="10.5" font-weight="700" fill="#0369a1">2 Platô (ICaL/IK)</text>\n'
        + f'  <text x="236" y="170" font-family="{FONT}" font-size="10.5" font-weight="700" fill="#0369a1">3 Repol. (IKr)</text>\n'
        + f'  <text x="304" y="118" font-family="{FONT}" font-size="10.5" font-weight="700" fill="#b45309">Nó SA (If + ICaL)</text>\n'
        + card(40, 240, 380, 160, "Correntes Iônicas e Período Refratário", [
            "• Fase 4 (-90 mV): bomba Na⁺/K⁺ e canal IK1 mantêm repouso",
            "• Fase 0 (INa rápido): entrada súbita de Na⁺ → origina o QRS",
            "• Fase 2 (Platô): equilíbrio Ca²⁺ entrando (ICaL) × K⁺ saindo",
            "• Fase 3 (IKr/IKs): efluxo de K⁺ repolariza → origina a onda T",
            "• Nó SA (-60 mV): canal Funny (If) gera despolarização diastólica",
            "• PRA (até ~-50 mV) impede tetania; PRR permite reentrada se extra-est.",
        ], "white", 11.6, 10.4, 15)
        + panel(450, 48, 386, 366, "Teoria do Dipolo, Triângulo de Einthoven e Papel", "slate")
        + card(466, 82, 354, 102, "Regra Fundamental do Vetor / Dipolo Elétrico", [
            "• Despolarização indo AO ENCONTRO do polo (+) → deflexão POSITIVA",
            "• Despolarização se AFASTANDO do polo (+) → deflexão NEGATIVA",
            "• Vetor PERPENDICULAR ao eixo da derivação → padrão isodifásico",
            "• Gradiente transmural: endocárdio despol. 1º, epicárdio repol. 1º → T (+)",
        ], "blue", 11.5, 10.5, 15)
        + card(466, 194, 354, 102, "As 12 Derivações: Plano Frontal × Horizontal", [
            "• Bipolares (Einthoven): DI (BD→BE), DII (BD→PE), DIII (BE→PE) | II=I+III",
            "• Aumentadas (Goldberger): aVR (-150°), aVL (-30°), aVF (+90°)",
            "• Precordiais (Wilson): V1–V2 (septo/VD), V3–V4 (ant.), V5–V6 (lat. baixa)",
            "• Calibração padrão: 25 mm/s (1 mm = 0,04 s) e 10 mm/mV (1 mm = 0,1 mV)",
        ], "indigo", 11.5, 10.5, 15)
        + card(466, 306, 354, 94, "Cálculo de Frequência Cardíaca (Papel 25 mm/s)", [
            "• Ritmo regular: 1500 / nº de quadradinhos (mm) entre ondas R",
            "  ou sequência prática dos quadradões: 300 - 150 - 100 - 75 - 60 - 50",
            "• Ritmo irregular: contar complexos em 6 seg (30 quadradões) × 10",
        ], "green", 11.5, 10.5, 15),
        "Guyton & Hall 15ª ed. (2025) · Braunwald 13ª ed. (2025/2026) · ECG Fácil — John Hampton 10ª ed. (2025)",
    )

    # 16. CURSO ECG S2 — Ondas, Vetores, Hexaxial e Sobrecargas
    files["ecg_curso_s2_ondas_vetores_hexaxial.svg"] = svg_wrap(
        "Curso ECG Módulo II: Gênese das Ondas, Sistema Hexaxial e Sobrecargas",
        panel(24, 48, 412, 366, "Anatomia Fisiológica das Ondas e Segmentos", "slate")
        + '  <path d="M 48 168 L 76 168 Q 92 142 108 168 L 138 168 L 148 182 L 164 88 L 178 196 L 190 168 L 244 168 Q 276 126 308 168 L 396 168" fill="none" stroke="#0f172a" stroke-width="2.6" />\n'
        + f'  <text x="92" y="138" text-anchor="middle" font-family="{FONT}" font-size="11" font-weight="700" fill="#0369a1">Onda P</text>\n'
        + f'  <text x="164" y="80" text-anchor="middle" font-family="{FONT}" font-size="11" font-weight="700" fill="#dc2626">QRS</text>\n'
        + f'  <text x="276" y="122" text-anchor="middle" font-family="{FONT}" font-size="11" font-weight="700" fill="#059669">Onda T</text>\n'
        + f'  <text x="216" y="188" text-anchor="middle" font-family="{FONT}" font-size="10" fill="#475569">Seg. ST</text>\n'
        + card(40, 206, 380, 194, "Correlação Fisiológica & Valores Normais (SBC 2022/2025)", [
            "• Onda P: despol. atrial (AD 1º → AE depois) · < 120 ms e < 2,5 mm; (+) DI/DII",
            "• Intervalo PR (120–200 ms): reflete retardo fisiológico no Nó AV (enchimento vent.)",
            "• Complexo QRS (< 120 ms): Vetor 1 (septo esq→dir: r V1 / q V6),",
            "  Vetor 2 (paredes livres → S V1 / R V5–V6), Vetor 3 (base póstero-superior)",
            "• Progressão de R em V1–V6: R cresce de V1→V5 com zona de transição V3–V4",
            "• QT corrigido (Bazett = QT / √RR): reflete despol.+repol.; normal ≤450♂ / ≤470♀ ms",
        ], "white", 11.5, 10.4, 15)
        + panel(450, 48, 386, 366, "Sistema Hexaxial de Bailey (Eixo) & Sobrecargas", "slate")
        + card(466, 82, 354, 104, "Determinação Rápida do Eixo Elétrico (SÂQRS)", [
            "• Eixo normal em adultos: -30° a +90° (apontando para baixo e esquerda)",
            "• Regra de DI e aVF: DI (+) e aVF (+) → quadrante normal (0° a +90°)",
            "• Se DI (+) e aVF (-): olhar DII → DII (+) = normal (-30° a 0°);",
            "  se DII (-) → Desvio Esquerdo (< -30°: pensar em BDAS / HVE)",
            "• DI (-) e aVF (+) → Desvio Direito (> +90°: pensar em HVD / TEP / BDPI)",
        ], "blue", 11.5, 10.5, 15)
        + card(466, 196, 354, 96, "Sobrecargas Atriais (Onda P)", [
            "• SAD (Sobrecarga Atrial Direita): P apiculada > 2,5 mm em DII ('P pulmonale')",
            "• SAE: P alargada ≥ 120 ms c/ entalhe DII ('P mitrale') + Morris V1",
            "  (porção negativa terminal de P em V1 ≥ 1 mm prof. × 1 mm larg.)",
        ], "amber", 11.5, 10.5, 15)
        + card(466, 302, 354, 98, "Hipertrofia Ventricular & Padrão Strain", [
            "• HVE: Sokolow-Lyon (S V1 + R V5/V6 ≥ 35 mm) ou Cornell",
            "  (R aVL + S V3 > 28 mm H / > 20 mm M)",
            "• Strain: infra de ST assimétrico + T invertida assimétrica em V5–V6/aVL",
        ], "indigo", 11.5, 10.5, 15),
        "ECG Fácil — John Hampton 10ª ed. (2025) · Guyton & Hall 15ª ed. (2025) · Diretriz SBC de Laudos ECG (2022/2025)",
    )

    # 17. CURSO ECG S3 — Isquemia, Corrente de Lesão e Bloqueios
    files["ecg_curso_s3_isquemia_lesao_bloqueios.svg"] = svg_wrap(
        "Curso ECG Módulo III: Isquemia, Corrente de Lesão, Bloqueios de Ramo e BAVs",
        panel(24, 48, 404, 366, "Biofísica da Isquemia, Lesão e Necrose (IAM)", "slate")
        + card(40, 82, 372, 102, "1. Isquemia (Onda T) — Abertura dos Canais K-ATP", [
            "• Subendocárdica (fase inicial): retarda/alonga potencial no endocárdio →",
            "  Onda T apiculada e simétrica ('T hiperaguda')",
            "• Subepicárdica / Transmural: inverte sentido da repolarização →",
            "  Onda T invertida SIMÉTRICA (diferente do strain assimétrico)",
        ], "blue", 11.5, 10.4, 15)
        + card(40, 194, 372, 108, "2. Corrente de Lesão (Segmento ST) — Diastólica & Sistólica", [
            "• Célula lesada despolariza parcialmente (-60 mV) → fluxo na diástole",
            "  (deprime linha de base) e na sístole (rep. precoce) → SUPRA de ST",
            "• Supra transmural aponta para o eletrodo sobre o infarto; eletrodos",
            "  opostos registram INFRA recíproco ('imagem em espelho', ex.: DIII/aVL)",
        ], "red", 11.5, 10.4, 15)
        + card(40, 312, 372, 88, "3. Necrose ('Janela Elétrica') & Evolução Cronológica", [
            "• Tecido necrótico eletricamente inerte deixa captar vetor oposto → Onda Q patol.",
            "• Cronologia: T hiperaguda (min) → Supra ST (h) → Q + T inv. (dias)",
        ], "amber", 11.5, 10.4, 15)
        + panel(442, 48, 394, 366, "Distúrbios da Condução: Ramos & Nó Atrioventricular", "slate")
        + card(458, 82, 362, 114, "Bloqueios de Ramo (QRS ≥ 120 ms — Assincronia)", [
            "• BRD: atraso no VD → padrão rSR' ('orelha de coelho') em V1–V2 +",
            "  onda S empastada em DI/V5–V6 (c/ T inv. secundária em V1–V2)",
            "• BRE: septo ativa da dir.→esq. → R monofásica larga entalhada em",
            "  DI/aVL/V5–V6 (sem q septais!) + rS/QS em V1 (usar Sgarbossa no IAM)",
        ], "indigo", 11.5, 10.4, 15)
        + card(458, 206, 362, 82, "Hemibloqueios (QRS < 120 ms — Desvio de Eixo)", [
            "• BDAS: desvio acentuado para esquerda (< -45°) com qR em DI/aVL e rS II/III",
            "• BDPI: desvio para direita (> +90°) com rS em DI/aVL e qR em II/III/aVF",
        ], "white", 11.5, 10.4, 15)
        + card(458, 298, 362, 102, "Bloqueios Atrioventriculares (Nodal vs Infra-Hissiano)", [
            "• 1º Grau: PR fixo > 200 ms (todo P conduz) — geralmente nodal benigno",
            "• 2º Grau Mobitz I (Wenckebach): alargamento progressivo do PR até falhar",
            "• 2º Grau Mobitz II: PR fixo + bloqueio súbito (infra-His → marcapasso)",
            "• 3º Grau (BAVT): dissociação AV completa (onda P sem relação com QRS)",
        ], "red", 11.5, 10.4, 15),
        "Braunwald 13ª ed. (2025/2026) · ECG Fácil — John Hampton 10ª ed. (2025) · Tratado SOCESP 4ª ed. · Diretrizes SBC",
    )

    # 18. CURSO ECG S4 — Arritmias, Reentrada, Eletrólitos e Método 10 Passos
    files["ecg_curso_s4_reentrada_arritmias_eletrolitos.svg"] = svg_wrap(
        "Curso ECG Módulo IV: Mecanismos de Arritmia, Eletrólitos e Laudo Sistemático",
        panel(24, 48, 412, 366, "Mecanismos Eletrofisiológicos das Arritmias", "slate")
        + card(40, 82, 380, 114, "Três Mecanismos Celulares Fundamentais", [
            "1. Automaticidade Anormal: aceleração da fase 4 em células não marca-passo",
            "   (isquemia, catecolaminas, hipocalemia) → taquicardia atrial / RIVA",
            "2. Atividade Deflagrada: pós-potenciais precoces (EAD na fase 2/3 se QT longo",
            "   → Torsades) ou tardios (DAD na fase 4 por sobrecarga Ca²⁺ → intox. digitálica)",
            "3. REENTRADA (#1): 2 vias + bloqueio unidirecional + condução lenta",
        ], "indigo", 11.5, 10.4, 15)
        + card(40, 206, 184, 106, "Taqui Supra (QRS estreito)", [
            "• FA: sem P, ondas f,",
            "  RR totalmente irregular",
            "• Flutter: ondas F 'serra'",
            "• TRN: pseudo-r' V1 / S II",
            "• WPW: PR < 120 ms + onda δ",
        ], "blue", 11.3, 10.4, 15)
        + card(236, 206, 184, 106, "Taqui Ventricular (QRS largo)", [
            "• Critérios Brugada/Vereckei",
            "• Dissociação AV",
            "• Batimentos de fusão",
            "  e captura confirmam TV",
            "• Torsades: QT longo prévio",
        ], "red", 11.3, 10.4, 15)
        + card(40, 322, 380, 78, "Integração na Insuficiência Cardíaca (Semana 4)", [
            "• BRE (QRS ≥ 150 ms) + FEVE ≤ 35% + NYHA II–IV → Ressincronização (TRC)",
            "• FA na IC: piora enchimento ventricular → anticoagular (CHA₂DS₂-VASc) + controlar FC",
        ], "green", 11.5, 10.4, 15)
        + panel(450, 48, 386, 366, "Eletrólitos no ECG & Método Sistemático em 10 Passos", "slate")
        + card(466, 82, 354, 118, "Assinatura Eletrocardiográfica dos Eletrólitos", [
            "• Hipercalemia: T apiculada 'em tenda' → ↓ P / PR longo → QRS largo →",
            "  padrão sinusoidal → FV/assistolia (1º passo: Gluconato Ca²⁺ estabiliza)",
            "• Hipocalemia: achatamento de T + depressão ST + onda U proeminente + ↑ QT",
            "• Cálcio: HiperCa²⁺ ENCURTA segmento ST/QTc · HipoCa²⁺ PROLONGA ST/QTc",
            "• Digoxina: infra em 'colher de pedreiro' (ação) vs bigeminismo (intoxicação)",
        ], "amber", 11.5, 10.4, 15)
        + card(466, 210, 354, 190, "Checklist de Laudo ECG em 10 Passos (ECG Fácil / SBC)", [
            "1. Identificação, velocidade (25 mm/s) e calibração (10 mm/mV)",
            "2. Ritmo (sinusal? P (+) em DI/DII/aVF e (-) em aVR antes de cada QRS?)",
            "3. Frequência cardíaca atrial e ventricular",
            "4. Onda P (morfologia, duração < 120 ms, amplitude < 2,5 mm — SAD/SAE)",
            "5. Intervalo PR (120–200 ms; fixo ou variável — BAVs / pré-excitação)",
            "6. Eixo elétrico do QRS (-30° a +90° pelo Sistema Hexaxial)",
            "7. Morfologia/duração do QRS (< 120 ms; BRD/BRE/HVE/onda Q patol.)",
            "8. Segmento ST (supra/infra em ≥ 2 derivações contíguas; espelho)",
            "9. Onda T (polaridade, simetria) e onda U",
            "10. Intervalo QTc (Bazett) e síntese clínica integrada",
        ], "white", 11.4, 10.1, 14),
        "Braunwald 13ª ed. (2025/2026) · Guyton & Hall 15ª ed. (2025) · Riella 7ª ed. (2024) · Harrison 22ª ed. (2025)",
    )

    return files


def update_diabetes_svgs() -> None:
    dm2_path = OPEN_DIR / "dm2_fisiopatologia_sbd.svg"
    if dm2_path.exists():
        txt = dm2_path.read_text(encoding="utf-8")
        if "Fontes:" not in txt:
            txt = txt.replace('viewBox="0 0 860 440" width="860" height="440"', 'viewBox="0 0 860 468" width="860" height="468"')
            txt = txt.replace('<rect width="860" height="440"', '<rect width="860" height="468"')
            footer_svg = (
                f'  <rect x="28" y="430" width="804" height="24" rx="6" fill="#f1f5f9" stroke="#cbd5e1" />\n'
                f'  <text x="430" y="446" text-anchor="middle" font-family="{FONT}" font-size="10.5" font-weight="600" fill="#334155">'
                f'Fontes: Lúcio Vilar 8ª ed. (2025) · Williams 15ª ed. (2025) · Diretrizes SBD (2026) · Diretrizes SBEM</text>\n'
                f'</svg>'
            )
            txt = txt.replace("</svg>", footer_svg)
            dm2_path.write_text(txt, encoding="utf-8")

    dm1_path = OPEN_DIR / "dm1_insulinas_cad.svg"
    if dm1_path.exists():
        txt = dm1_path.read_text(encoding="utf-8")
        if "Fontes:" not in txt:
            txt = txt.replace('viewBox="0 0 860 440" width="860" height="440"', 'viewBox="0 0 860 468" width="860" height="468"')
            txt = txt.replace('<rect width="860" height="440"', '<rect width="860" height="468"')
            footer_svg = (
                f'  <rect x="28" y="430" width="804" height="24" rx="6" fill="#f1f5f9" stroke="#cbd5e1" />\n'
                f'  <text x="430" y="446" text-anchor="middle" font-family="{FONT}" font-size="10.5" font-weight="600" fill="#334155">'
                f'Fontes: Lúcio Vilar 8ª ed. (2025) · Williams 15ª ed. (2025) · Diretrizes SBD (2026) · Porto &amp; Porto 9ª ed. (2025)</text>\n'
                f'</svg>'
            )
            txt = txt.replace("</svg>", footer_svg)
            dm1_path.write_text(txt, encoding="utf-8")


def audit_svg_geometry(svg_path: Path) -> list[str]:
    NS = {"svg": "http://www.w3.org/2000/svg"}
    tree = ET.parse(svg_path)
    svg = tree.getroot()
    vb = svg.attrib.get("viewBox", "0 0 860 460").split()
    vw, vh = float(vb[2]), float(vb[3])
    errs: list[str] = []

    rects = []
    for r in svg.findall(".//svg:rect", NS):
        try:
            rx = float(r.attrib.get("x", 0))
            ry = float(r.attrib.get("y", 0))
            rw = float(r.attrib.get("width", 0))
            rh = float(r.attrib.get("height", 0))
            if rw < vw - 10 and rh < vh - 10:
                rects.append((rx, ry, rw, rh))
        except ValueError:
            pass

    for t in svg.findall(".//svg:text", NS):
        txt = "".join(t.itertext()).strip()
        if not txt or "rotate" in t.attrib.get("transform", ""):
            continue
        tx = float(t.attrib.get("x", 0))
        ty = float(t.attrib.get("y", 0))
        fs = float(t.attrib.get("font-size", 12))
        anchor = t.attrib.get("text-anchor", "start")
        is_bold = t.attrib.get("font-weight", "") in ("700", "bold", "600")
        est_w = len(txt) * fs * (0.56 if is_bold else 0.52)
        if anchor == "middle":
            x_left, x_right = tx - est_w / 2, tx + est_w / 2
        elif anchor == "end":
            x_left, x_right = tx - est_w, tx
        else:
            x_left, x_right = tx, tx + est_w

        if x_left < 2 or x_right > vw - 2:
            errs.append(f"{svg_path.name}: VIEWBOX_X_OVERFLOW '{txt[:40]}' ({x_left:.0f}..{x_right:.0f})")
        if ty > vh - 2:
            errs.append(f"{svg_path.name}: VIEWBOX_Y_OVERFLOW '{txt[:40]}' y={ty:.0f}")

        containers = [r for r in rects if r[0] <= tx <= r[0] + r[2] and r[1] <= ty <= r[1] + r[3] + 6]
        if containers:
            containers.sort(key=lambda r: r[2] * r[3])
            rx, ry, rw, rh = containers[0]
            if x_right > rx + rw + 4:
                errs.append(f"{svg_path.name}: CARD_X_OVERFLOW '{txt[:40]}' right={x_right:.0f} > {rx+rw:.0f}")
            if ty > ry + rh - 2:
                errs.append(f"{svg_path.name}: CARD_Y_OVERFLOW '{txt[:40]}' y={ty:.0f} > {ry+rh:.0f}")
    return errs


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    files = build_all()
    for name, content in files.items():
        ET.fromstring(content)
        (OUT_DIR / name).write_text(content, encoding="utf-8")

    update_diabetes_svgs()
    all_svgs = sorted(OUT_DIR.glob("*.svg")) + sorted(OPEN_DIR.glob("dm*.svg"))
    geom_errors: list[str] = []
    for p in all_svgs:
        ET.fromstring(p.read_text(encoding="utf-8"))
        geom_errors.extend(audit_svg_geometry(p))

    if geom_errors:
        print("GEOMETRY ERRORS:")
        for ge in geom_errors:
            print(" -", ge)
        raise SystemExit(1)

    print(f"Generated {len(files)} textbook SVG diagrams + validated {len(all_svgs)}/{len(all_svgs)} SVG XML & geometry files (0 overflows).")


if __name__ == "__main__":
    main()
