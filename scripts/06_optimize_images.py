"""
06_optimize_images.py
Compresses large PNG diagrams and extracted guideline figures (> 120 KB)
in-place under assets/images/extracted and assets/images/open_diagrams,
preserving transparency and visual sharpness while keeping identical filenames.
"""

from __future__ import annotations

import io
import re
import xml.etree.ElementTree as ET
from pathlib import Path
from PIL import Image

BASE_DIR = Path(__file__).resolve().parent.parent
IMG_DIRS = [
    BASE_DIR / "assets" / "images" / "extracted",
    BASE_DIR / "assets" / "images" / "open_diagrams",
]
MIN_SIZE_BYTES = 120 * 1024
MAX_WIDTH = 1400


def optimize_png(path: Path) -> tuple[int, int, str]:
    orig_bytes = path.stat().st_size
    if orig_bytes <= MIN_SIZE_BYTES:
        return orig_bytes, orig_bytes, "skip (<=120 KB)"

    with Image.open(path) as im:
        im.load()
        working = im.copy()

    if working.width > MAX_WIDTH:
        ratio = MAX_WIDTH / working.width
        new_h = max(1, int(round(working.height * ratio)))
        working = working.resize((MAX_WIDTH, new_h), Image.Resampling.LANCZOS)

    # Test palette quantization (FASTOCTREE supports both RGB and RGBA cleanly)
    candidates: list[tuple[bytes, str]] = []

    buf_direct = io.BytesIO()
    working.save(buf_direct, format="PNG", optimize=True, compress_level=9)
    candidates.append((buf_direct.getvalue(), "lossless-opt"))

    if working.mode in ("RGB", "RGBA"):
        q_src = working
        q = q_src.quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
        buf_q = io.BytesIO()
        q.save(buf_q, format="PNG", optimize=True, compress_level=9)
        candidates.append((buf_q.getvalue(), "palette-256"))

    best_data, best_mode = min(candidates, key=lambda c: len(c[0]))
    if len(best_data) >= orig_bytes:
        return orig_bytes, orig_bytes, "kept-original"

    # Integrity verification before overwriting
    with Image.open(io.BytesIO(best_data)) as check_im:
        check_im.verify()

    path.write_bytes(best_data)
    return orig_bytes, len(best_data), best_mode


def optimize_svg(path: Path) -> tuple[int, int, str]:
    orig_bytes = path.stat().st_size
    raw = path.read_text(encoding="utf-8", errors="ignore")
    cleaned = re.sub(r"<!--[\s\S]*?-->", "", raw)
    cleaned = re.sub(r"<metadata\b[^>]*>[\s\S]*?</metadata>", "", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"<sodipodi:namedview\b[^>]*(?:/>|>[\s\S]*?</sodipodi:namedview>)", "", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"\s+(?:inkscape|sodipodi):[a-zA-Z0-9_-]+=\"[^\"]*\"", "", cleaned)
    cleaned = re.sub(r">\s+<", "><", cleaned)
    cleaned = cleaned.strip()

    new_bytes = cleaned.encode("utf-8")
    if len(new_bytes) >= orig_bytes:
        return orig_bytes, orig_bytes, "kept-original"

    # Rigorous XML well-formedness check before overwriting
    ET.fromstring(new_bytes)
    path.write_bytes(new_bytes)
    return orig_bytes, len(new_bytes), "svg-clean"


def main() -> None:
    total_before = 0
    total_after = 0
    optimized_count = 0

    for folder in IMG_DIRS:
        if not folder.exists():
            continue
        for img_path in sorted(folder.glob("*.png")):
            before, after, status = optimize_png(img_path)
            total_before += before
            total_after += after
            if after < before:
                optimized_count += 1
                pct = (1 - after / before) * 100
                print(f"[OPT] {img_path.relative_to(BASE_DIR)}: {before/1024:.1f} KB -> {after/1024:.1f} KB (-{pct:.1f}%, {status})")
            else:
                print(f"[KEEP] {img_path.relative_to(BASE_DIR)}: {before/1024:.1f} KB ({status})")

        for svg_path in sorted(folder.glob("*.svg")):
            before, after, status = optimize_svg(svg_path)
            total_before += before
            total_after += after
            if after < before:
                optimized_count += 1
                pct = (1 - after / before) * 100
                print(f"[OPT] {svg_path.relative_to(BASE_DIR)}: {before/1024:.1f} KB -> {after/1024:.1f} KB (-{pct:.1f}%, {status})")
            else:
                print(f"[KEEP] {svg_path.relative_to(BASE_DIR)}: {before/1024:.1f} KB ({status})")

    saved_kb = (total_before - total_after) / 1024
    total_pct = ((1 - total_after / total_before) * 100) if total_before else 0.0
    print(
        f"\nDone: optimized {optimized_count} image(s). Total PNG+SVG weight: "
        f"{total_before/1024:.1f} KB -> {total_after/1024:.1f} KB (-{saved_kb:.1f} KB / -{total_pct:.1f}%)"
    )


if __name__ == "__main__":
    main()
