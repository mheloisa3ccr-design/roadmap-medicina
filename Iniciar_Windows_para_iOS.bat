@echo off
cd /d "%~dp0"
if exist "..\.venv\Scripts\python.exe" (
  "..\.venv\Scripts\python.exe" serve_apple.py
) else (
  where python >nul 2>nul
  if %errorlevel%==0 (
    python serve_apple.py
  ) else (
    node serve_apple.js
  )
)
pause
