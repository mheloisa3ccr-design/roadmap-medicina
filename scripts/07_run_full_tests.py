"""
07_run_full_tests.py
Suíte permanente de testes automatizados do projeto roadmap_medicina:
  1. XML estrito + auditoria geométrica de overflow nos 20 SVGs didáticos;
  2. Scan de compatibilidade ES2017 (Safari iOS 12+ / macOS WebKit) em todos os .js;
  3. Verificação de sintaxe via node --check em todos os .js;
  4. Consistência entre data/manifest.js, sw.js (CORE_ASSETS) e manifest.webmanifest;
  5. Balanço de chaves CSS e varredura ortográfica/typos nos módulos OCP.
"""

from __future__ import annotations

import json
import re
import shutil
import subprocess
import xml.etree.ElementTree as ET
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent


def find_node_binary() -> str | None:
    on_path = shutil.which("node")
    if on_path:
        return on_path
    win_default = Path(r"C:\Program Files\nodejs\node.exe")
    return str(win_default) if win_default.exists() else None


def check_svg_geometry(svg_paths: list[Path]) -> list[str]:
    ns = {"svg": "http://www.w3.org/2000/svg"}
    errs: list[str] = []
    for p in svg_paths:
        try:
            tree = ET.parse(p)
        except ET.ParseError as exc:
            errs.append(f"SVG_XML_ERROR {p.name}: {exc}")
            continue
        svg = tree.getroot()
        vb = svg.attrib.get("viewBox", "0 0 860 460").split()
        vw, vh = float(vb[2]), float(vb[3])

        rects = []
        for r in svg.findall(".//svg:rect", ns):
            try:
                rx = float(r.attrib.get("x", 0))
                ry = float(r.attrib.get("y", 0))
                rw = float(r.attrib.get("width", 0))
                rh = float(r.attrib.get("height", 0))
                if rw < vw - 10 and rh < vh - 10:
                    rects.append((rx, ry, rw, rh))
            except ValueError:
                pass

        for t in svg.findall(".//svg:text", ns):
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
                errs.append(f"SVG_VIEWBOX_X_OVERFLOW {p.name}: '{txt[:40]}'")
            if ty > vh - 2:
                errs.append(f"SVG_VIEWBOX_Y_OVERFLOW {p.name}: '{txt[:40]}'")

            containers = [r for r in rects if r[0] <= tx <= r[0] + r[2] and r[1] <= ty <= r[1] + r[3] + 6]
            if containers:
                containers.sort(key=lambda r: r[2] * r[3])
                rx, ry, rw, rh = containers[0]
                if x_right > rx + rw + 4:
                    errs.append(f"SVG_CARD_X_OVERFLOW {p.name}: '{txt[:40]}'")
                if ty > ry + rh - 2:
                    errs.append(f"SVG_CARD_Y_OVERFLOW {p.name}: '{txt[:40]}'")
    return errs


def check_es2017_and_syntax(js_files: list[Path], node_bin: str | None) -> list[str]:
    errs: list[str] = []
    es_re = re.compile(r"\?\.|\?\?|\.flatMap\(|catch\s*\{")
    for p in js_files:
        txt = p.read_text(encoding="utf-8")
        if es_re.search(txt):
            errs.append(f"ES2017_VIOLATION: {p.relative_to(BASE_DIR)}")
        if node_bin:
            res = subprocess.run([node_bin, "--check", str(p)], capture_output=True, text=True)
            if res.returncode != 0:
                errs.append(f"JS_SYNTAX_ERROR {p.relative_to(BASE_DIR)}: {res.stderr.strip()}")
    return errs


def check_manifest_and_sw() -> list[str]:
    errs: list[str] = []
    man_txt = (BASE_DIR / "data" / "manifest.js").read_text(encoding="utf-8")
    m = re.search(r"window\.ROADMAP_MANIFEST\s*=\s*(\[[\s\S]*?\]);", man_txt)
    if not m:
        return ["MANIFEST_PARSE_ERROR: ROADMAP_MANIFEST not found"]
    manifest_entries = json.loads(m.group(1))

    sw_txt = (BASE_DIR / "sw.js").read_text(encoding="utf-8")
    sw_assets = set(re.findall(r'"(\./[^"]+)"', sw_txt))
    for entry in manifest_entries:
        if not (BASE_DIR / entry).exists():
            errs.append(f"MANIFEST_MISSING_FILE: {entry}")
        if f"./{entry}" not in sw_assets:
            errs.append(f"SW_MISSING_MANIFEST_ENTRY: ./{entry}")

    for asset in sw_assets:
        if asset == "./":
            continue
        rel = asset[2:]
        if not (BASE_DIR / rel).exists():
            errs.append(f"SW_DANGLING_ASSET: {asset}")

    webman = json.loads((BASE_DIR / "manifest.webmanifest").read_text(encoding="utf-8"))
    for ic in webman.get("icons", []):
        if not (BASE_DIR / ic["src"]).exists():
            errs.append(f"WEBMANIFEST_MISSING_ICON: {ic['src']}")
    return errs


def check_css_and_typos() -> list[str]:
    errs: list[str] = []
    css = (BASE_DIR / "assets" / "css" / "app.css").read_text(encoding="utf-8")
    if css.count("{") != css.count("}"):
        errs.append(f"CSS_BRACE_MISMATCH: {{={css.count('{')} }}={css.count('}')}")

    typo_rules = [
        ("paradoxically", "English word in Portuguese text"),
        ("Coinfeccção", "Typo Coinfeccção"),
        ("diástolico", "Typo diástolico"),
        ("Sintese ", "Missing accent Síntese"),
        ("ICFER", "Inconsistent casing ICFER"),
    ]
    scan_paths = sorted((BASE_DIR / "data" / "modules").glob("*.js")) + sorted(
        (BASE_DIR / "assets" / "js").rglob("*.js")
    ) + [BASE_DIR / "scripts" / "06_generate_textbook_diagrams.py"]
    for p in scan_paths:
        if not p.exists():
            continue
        txt = p.read_text(encoding="utf-8")
        for pat, label in typo_rules:
            if pat in txt:
                errs.append(f"TYPO_FOUND {p.relative_to(BASE_DIR)} ({label})")
    return errs


def main() -> None:
    svg_paths = sorted((BASE_DIR / "assets" / "images" / "textbook_diagrams").glob("*.svg")) + sorted(
        (BASE_DIR / "assets" / "images" / "open_diagrams").glob("dm*.svg")
    )
    js_files = sorted(BASE_DIR.rglob("*.js"))
    node_bin = find_node_binary()

    all_errors: list[str] = []
    all_errors.extend(check_svg_geometry(svg_paths))
    all_errors.extend(check_es2017_and_syntax(js_files, node_bin))
    all_errors.extend(check_manifest_and_sw())
    all_errors.extend(check_css_and_typos())

    summary = {
        "svgChecked": len(svg_paths),
        "jsChecked": len(js_files),
        "nodeSyntaxVerified": bool(node_bin),
        "errorsCount": len(all_errors),
        "errors": all_errors,
    }
    print(json.dumps(summary, indent=2, ensure_ascii=False))
    if all_errors:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
