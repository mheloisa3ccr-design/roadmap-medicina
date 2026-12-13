# Roadmap Modular de Clínica Médica (SOLID Open-Closed)

Plataforma interativa de estudos em **Clínica Médica** organizada semana a semana nas 4 áreas temáticas:
- **Bloco 1:** Cardiologia + Pneumologia (Semanas 1–4)
- **Bloco 2:** Endocrinologia + Nefrologia (Semanas 1–4)

## Como Abrir e Usar
Você pode abrir diretamente `index.html` no navegador (suporte nativo a `file://` sem erros de CORS) ou iniciar um servidor local:
```powershell
python -m http.server 8080 -d roadmap_medicina
```

## Arquitetura SOLID Open-Closed (OCP)
O núcleo da aplicação é **fechado para modificação** e **aberto para extensão**:
- **Núcleo fechado:** `index.html`, `assets/css/app.css`, `assets/js/core/registry.js`, `state.js`, `quiz_engine.js`, `engine.js`.
- **Extensão sem editar o núcleo:**
  1. **No navegador (aba `+ Expandir (OCP)`):** importe novos tópicos, semanas, flashcards, questões ou novas especialidades em JSON (salvos no `localStorage`, com backup/exportação `.json`).
  2. **Módulos JS em `data/modules/` ou `data/custom/`:** crie um arquivo chamando `StudyRoadmap.registerArea(...)`, `StudyRoadmap.registerWeek(...)`, `StudyRoadmap.registerFlashcards(...)`, `StudyRoadmap.registerExamQuestions(...)` e rode `scripts/04_build_roadmap_modules.py` para atualizar `data/manifest.js`.
  3. **Plugins de interface em `assets/js/plugins/`:** adicione novas abas ou widgets (como `clinical_calculators_plugin.js`) usando `StudyRoadmap.registerTabPlugin(...)` ou `registerWeekDecorator(...)`.

## Scripts de Coleta, Extração e Build (Python)
1. `scripts/01_fetch_open_sources.py` e `scripts/01b_fetch_revalida_and_ms.py`: baixa diretrizes open-access (SBC, SBPT, SBD, KDIGO, BJN/SciELO), diagramas Wikimedia Commons e provas/gabaritos oficiais INEP Revalida (2020–2025).
2. `scripts/02_extract_pdfs_and_html.py`: extrai textos e figuras dos PDFs e páginas HTML com `pypdf`, `beautifulsoup4` e `Pillow`.
3. `scripts/03_extract_residency_qs.py`: extrai questões e gabaritos oficiais do Revalida, filtra questões anuladas e desatualizadas por novas diretrizes (2024–2026) e classifica por área/semana.
4. `scripts/04_build_roadmap_modules.py`: gera os overlays OCP (`extracted_guidelines_overlay.js`, `revalida_extracted_module.js`, `data/manifest.js`).
5. `scripts/05_validate_build.py`: valida integridade dos módulos, imagens e serviço HTTP.
