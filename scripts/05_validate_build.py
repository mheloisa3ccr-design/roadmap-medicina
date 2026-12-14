"""
05_validate_build.py
Validates the built OCP roadmap:
  - Verifies every JS module listed in data/manifest.js exists and is non-empty
  - Verifies every referenced image path exists on disk
  - Summarizes counts of areas, weeks, flashcards, quiz questions, and residency exam questions
"""

from __future__ import annotations

import json
import re
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent


def main() -> None:
    manifest_raw = (BASE_DIR / "data" / "manifest.js").read_text(encoding="utf-8")
    m = re.search(r"window\.ROADMAP_MANIFEST\s*=\s*(\[[\s\S]*?\]);", manifest_raw)
    assert m, "Could not parse ROADMAP_MANIFEST"
    entries = json.loads(m.group(1))

    missing_scripts = [e for e in entries if not (BASE_DIR / e).exists()]
    print(f"Manifest entries: {len(entries)} | Missing scripts: {missing_scripts}")
    assert not missing_scripts, f"Missing scripts: {missing_scripts}"

    # Verify core files & Apple/PWA files
    core_files = [
        "index.html",
        "manifest.webmanifest",
        "sw.js",
        "assets/css/app.css",
        "assets/js/core/registry.js",
        "assets/js/core/state.js",
        "assets/js/core/formatters.js",
        "assets/js/core/quiz_engine.js",
        "assets/js/core/engine.js",
        "assets/js/core/boot.js",
        "assets/icons/apple-touch-icon-180.png",
        "assets/icons/icon-192.png",
        "assets/icons/icon-512.png",
        "assets/icons/favicon-32.png",
    ]
    missing_core = [c for c in core_files if not (BASE_DIR / c).exists()]
    assert not missing_core, f"Missing core files: {missing_core}"

    # Verify image references across all JS modules
    refs: set[str] = set()
    for e in entries:
        txt = (BASE_DIR / e).read_text(encoding="utf-8", errors="ignore")
        refs.update(re.findall(r"assets/images/[^\s\"'<>`]+", txt))

    missing_imgs = [r for r in sorted(refs) if not (BASE_DIR / r).exists()]
    print(f"Referenced images: {len(refs)} | Missing images: {missing_imgs}")
    assert not missing_imgs, f"Missing images: {missing_imgs}"

    # Check Revalida + Residencia counts
    rev = json.loads((BASE_DIR / "data" / "extracted_sources" / "json" / "revalida_extracted_qs.json").read_text(encoding="utf-8"))
    ext = json.loads((BASE_DIR / "data" / "extracted_sources" / "json" / "extracted_content.json").read_text(encoding="utf-8"))
    print(f"Extracted guidelines: {len(ext.get('pdfs', []))} PDFs, {len(ext.get('htmls', []))} HTMLs, {len(ext.get('diagrams', []))} diagrams")
    print(f"Revalida 2020-2025: {len(rev.get('valid', []))} valid Qs, {len(rev.get('discarded', []))} discarded Qs")
    # Local HTTP server 200 OK check for all HTML/CSS/JS/Image assets
    import functools
    import http.server
    import threading
    import urllib.request

    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(BASE_DIR))
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    port = srv.server_address[1]
    t = threading.Thread(target=srv.serve_forever, daemon=True)
    t.start()
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    try:
        all_paths = core_files + ["data/manifest.js"] + entries + sorted(refs)
        failures = []
        for p in all_paths:
            try:
                with opener.open(f"http://127.0.0.1:{port}/{p}", timeout=5) as resp:
                    if resp.status != 200 or len(resp.read()) == 0:
                        failures.append((p, resp.status))
            except Exception as exc:
                failures.append((p, str(exc)))
        print(f"HTTP 200 OK probe: {len(all_paths)} assets checked, failures={failures}")
        assert not failures, f"HTTP probe failures: {failures}"
    finally:
        srv.shutdown()

    print("ALL VALIDATION CHECKS PASSED!")


if __name__ == "__main__":
    main()
