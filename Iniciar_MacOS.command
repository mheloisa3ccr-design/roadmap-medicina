#!/usr/bin/env bash
cd "$(dirname "$0")" || exit 1

if command -v python3 >/dev/null 2>&1; then
  exec python3 serve_apple.py
elif command -v node >/dev/null 2>&1; then
  exec node serve_apple.js
else
  echo "Python 3 e Node.js não encontrados. Abrindo index.html diretamente no Safari..."
  open -a Safari index.html
fi
