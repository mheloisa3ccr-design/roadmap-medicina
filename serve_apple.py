#!/usr/bin/env python3
"""
serve_apple.py — Servidor HTTP leve com compressão Gzip em memória para macOS e iOS (Wi-Fi).
Usa apenas a biblioteca padrão do Python 3. Escuta em 0.0.0.0:8080 (ou próxima porta livre).
"""

from __future__ import annotations

import functools
import gzip
import http.server
import io
import mimetypes
import shutil
import socket
import sys
import threading
import webbrowser
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent
DEFAULT_PORT = 8080
COMPRESSIBLE_EXTS = {".html", ".css", ".js", ".json", ".webmanifest", ".svg"}

# Cache em memória para respostas gzip: path -> (mtime_ns, compressed_bytes)
_GZIP_CACHE: dict[str, tuple[int, bytes]] = {}
_GZIP_LOCK = threading.Lock()

# Garante MIME types corretos no Safari (macOS e iOS)
mimetypes.add_type("application/manifest+json", ".webmanifest")
mimetypes.add_type("application/javascript", ".js")
mimetypes.add_type("image/svg+xml", ".svg")


def detect_lan_ip() -> str:
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("8.8.8.8", 80))
        return s.getsockname()[0]
    except Exception:
        return "127.0.0.1"
    finally:
        s.close()


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".webmanifest": "application/manifest+json; charset=utf-8",
        ".js": "application/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".html": "text/html; charset=utf-8",
        ".svg": "image/svg+xml",
        ".png": "image/png",
    }

    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def _get_gzip_payload(self, fs_path: Path) -> bytes | None:
        try:
            st = fs_path.stat()
            if st.st_size < 1024:
                return None
            key = str(fs_path)
            with _GZIP_LOCK:
                cached = _GZIP_CACHE.get(key)
                if cached and cached[0] == st.st_mtime_ns:
                    return cached[1]
            raw = fs_path.read_bytes()
            gz = gzip.compress(raw, compresslevel=6)
            if len(gz) >= len(raw):
                return None
            with _GZIP_LOCK:
                _GZIP_CACHE[key] = (st.st_mtime_ns, gz)
            return gz
        except OSError:
            return None

    def send_head(self):  # type: ignore[override]
        path_str = self.translate_path(self.path)
        fs_path = Path(path_str)
        if fs_path.is_dir():
            for index_name in ("index.html", "index.htm"):
                candidate = fs_path / index_name
                if candidate.exists():
                    fs_path = candidate
                    break

        accept_enc = (self.headers.get("Accept-Encoding") or "").lower()
        if (
            fs_path.is_file()
            and fs_path.suffix.lower() in COMPRESSIBLE_EXTS
            and "gzip" in accept_enc
        ):
            gz = self._get_gzip_payload(fs_path)
            if gz is not None:
                ctype = self.guess_type(str(fs_path))
                self.send_response(200)
                self.send_header("Content-Type", ctype)
                self.send_header("Content-Encoding", "gzip")
                self.send_header("Vary", "Accept-Encoding")
                self.send_header("Content-Length", str(len(gz)))
                self.send_header("Last-Modified", self.date_time_string(fs_path.stat().st_mtime))
                self.end_headers()
                return io.BytesIO(gz)

        return super().send_head()

    def copyfile(self, source, outputfile) -> None:  # type: ignore[override]
        shutil.copyfileobj(source, outputfile)


def main() -> None:
    port = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_PORT
    handler = functools.partial(QuietHandler, directory=str(ROOT_DIR))

    server = None
    for candidate in range(port, port + 15):
        try:
            server = http.server.ThreadingHTTPServer(("0.0.0.0", candidate), handler)
            port = candidate
            break
        except OSError:
            continue

    if server is None:
        print("Erro: não foi possível abrir nenhuma porta a partir de", port)
        sys.exit(1)

    lan_ip = detect_lan_ip()
    local_url = f"http://localhost:{port}/"
    lan_url = f"http://{lan_ip}:{port}/"

    print("=" * 64)
    print("  Clínica Médica — Servidor Apple (macOS & iOS • Gzip Ativo)")
    print("=" * 64)
    print(f"  MacBook / Local:   {local_url}")
    print(f"  iPhone / iPad WiFi:{lan_url}")
    print("  Pressione Ctrl+C para encerrar.")
    print("=" * 64)

    threading.Timer(0.6, lambda: webbrowser.open(local_url)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor encerrado.")
        server.shutdown()


if __name__ == "__main__":
    main()
