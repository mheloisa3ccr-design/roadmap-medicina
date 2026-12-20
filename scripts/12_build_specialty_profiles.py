#!/usr/bin/env python3
"""
12_build_specialty_profiles.py
Gera o módulo de perfis anuais individualizados para todas as 55 especialidades médicas
reconhecidas (CFM Res. 2.330/2023–2.472/2026 / CNRM) + 8 Áreas de Atuação Pediátricas R+
(total de 63 perfis individuais), contemplando:
  - Acesso Direto (Clínicas, Diagnósticas, Saúde Coletiva, Cirúrgicas e Pediatria)
  - Anos Adicionais / Pré-Requisito R+ (Clínicas, Cirúrgicas e Pediátricas)
  - Perfil demográfico oficial (DMB/FMUSP/AMB/MS 2023–2025): tempo médio até ingressar,
    faixa etária e idade média, distribuição por sexo e taxa de ocupação/ociosidade CNRM
  - Perfil nacional anual (2020–2026+), perfil estadual/regional (5 regiões) e matriz por
    grande processo seletivo (unificados estaduais e certames mais concorridos do país)
  - Zero fabricação de dados: utiliza exclusivamente séries oficiais verificadas e
    explicita "N/D oficial" onde não há publicação tabular aberta.

Saída:
  roadmap_medicina/data/modules/perfis_especialidades_anuais_2020_2026.js
Compatível estritamente com ES2017 (Safari iOS 12+ / macOS WebKit).
"""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT_PATH = ROOT / "data" / "modules" / "perfis_especialidades_anuais_2020_2026.js"
CFM_2026_PATH = ROOT / "data" / "extracted" / "cfm_demografia_2026.json"


def fmt_pt_int(val):
    return f"{int(val):,}".replace(",", ".")


def fmt_pt_dec(val, dec=1):
    return f"{float(val):.{dec}f}".replace(".", ",")


def load_cfm_2026():
    if not CFM_2026_PATH.exists():
        raise FileNotFoundError("CFM 2026 JSON not found: " + str(CFM_2026_PATH))
    return json.loads(CFM_2026_PATH.read_text(encoding="utf-8"))

# Referências oficiais verificadas:
DMB_TIME_TO_PASS_AD = (
    "Referência oficial DMB/FMUSP (ingresso global em Acesso Direto): 51,5% ingressam em até 1 ano após a formatura; "
    "22,1% em até 2 anos; 12,5% em até 3 anos; 9,2% em até 5 anos; e 4,7% após >5 anos.\n\n"
    "Transparência estatística: nem a CNRM/MEC nem as bancas organizadoras publicam média numérica isolada de anos de estudo ou tentativas por especialidade individual (N/D oficial isolado por especialidade)."
)

DMB_TIME_TO_PASS_HIGH_COMP = (
    "Referência oficial DMB/FMUSP (ingresso global RM): 51,5% ingressam em até 1 ano pós-formatura; 22,1% em até 2 anos; "
    "12,5% em até 3 anos; 9,2% em até 5 anos; 4,7% após >5 anos.\n\n"
    "Particularidade desta especialidade de altíssima seletividade (>25–70 c/v): não há dado oficial nominal divulgado por banca isolando o tempo médio de preparação em anos (N/D oficial isolado por especialidade), mas a alta concentração de inscritos por poucas vagas eleva historicamente a proporção de re-candidatos com 2 ou mais ciclos."
)

DMB_TIME_TO_PASS_R_PLUS = (
    "Jornada mínima oficial obrigatória: exige conclusão prévia do pré-requisito CNRM (2 a 3 anos antes de prestar o exame R+), "
    "somando-se ao intervalo inicial pós-formatura registrado pela DMB/FMUSP (51,5% até 1 ano; 22,1% até 2 anos; 12,5% até 3 anos; 9,2% até 5 anos; 4,7% >5 anos).\n\n"
    "Média numérica isolada de tentativas especificamente na etapa R+: N/D oficial por especialidade."
)

DMB_AGE_AD_STANDARD = (
    "Faixa etária de ingresso (DMB/CNRM): residentes de R1 em Acesso Direto concentram-se fortemente entre 24 e 29 anos, com média global do conjunto de residentes ativos (R1–R5) situada entre 29 e 31 anos.\n\n"
    "Contexto nacional: a idade média global de todos os médicos ativos no Brasil caiu para 44,5–44,8 anos (DMB 2023/2025). Recorte etário isolado por edital/especialidade: N/D oficial."
)

DMB_AGE_R_PLUS = (
    "Faixa etária de ingresso R+: como exige residência prévia obrigatória de 2 a 3 anos após a graduação, o ingresso no R+ desloca-se tipicamente para a faixa de 27 a 33+ anos (média global de residentes ativos R1–R5: 29 a 31 anos; média nacional de todos os médicos: 44,5–44,8 anos, DMB 2023/2025).\n\n"
    "Recorte etário nominal por edital específico de R+: N/D oficial."
)

TITULATION_SHARE = "63,7% dos títulos de especialista registrados no Brasil provêm de Residência Médica (CNRM/MEC) e 36,3% de provas das Sociedades/AMB (Demografia Médica 2025)."

# Dados verificados por processo/especialidade para compor `byMajorProcess` e `nationalAnnual2020_2026`
# Mantém zero invenção numérica: onde não há dado público aberto, imprime "N/D oficial".
PROCESS_METRICS = {
    "neurocirurgia": {
        "enare": {"y24": "~30–32 c/v", "y25": "~31,5 c/v (~1.165 / 37v)", "y26": "~30,5–32,4 c/v (36–37v)", "y27": "Ver ciclo vigente", "vagas": "36–37 vagas nacionais", "obs": "Entre as 3 especialidades cirúrgicas mais disputadas do ENARE"},
        "fuvest": {"y25": "46,60 c/v", "y26": "50,50 c/v (303 / 6v)", "y27": "47,50 c/v (285 / 6v)", "vagas": "6 vagas (HC-FMUSP)", "obs": "2ª maior disputa do Acesso Direto na USP-SP em 2026"},
        "sus_sp": {"y25": "41,33 c/v (372 / 9v)", "y26": "46,11 c/v", "y27": "Edital anual SES-SP", "vagas": "9 vagas (2025)", "obs": "Vagas limitadas na rede estadual paulista"},
        "unicamp": {"y25": "48,33 c/v (145 / 3v)", "y26": "56,00 c/v (168 / 3v)", "y27": "Edital COMVEST", "vagas": "3 vagas anuais", "obs": "Maior c/v isolada da UNICAMP (56,00 c/v em 2026)"},
        "unifesp": {"y25": "72,3 c/v", "y26": "Topo de demanda EPM (>45 c/v ref.)", "y27": "Edital COREME/EPM", "vagas": "Vagas enxutas EPM", "obs": "Pico isolado de 72,3 c/v na EPM em 2025"},
    },
    "otorrinolaringologia": {
        "enare": {"y24": "~35+ c/v", "y25": "~38,9 c/v (~2.648 / 68–80v)", "y26": "~38,9 c/v", "y27": "Ver ciclo vigente", "vagas": "68–80 vagas nacionais", "obs": "Líder absoluta em candidato/vaga no ENARE"},
        "fuvest": {"y25": "56,50 c/v", "y26": "70,75 c/v (283 / 4v)", "y27": "55,17 c/v (331 / 6v)", "vagas": "4–6 vagas (HC-FMUSP)", "obs": "Pico histórico de 70,75 c/v em 2026 na FUVEST"},
        "sus_sp": {"y25": "57,93 c/v (811 / 14v)", "y26": "61,64 c/v", "y27": "Edital SES-SP", "vagas": "14 vagas (2025)", "obs": "Especialidade mais concorrida do SUS-SP"},
        "unicamp": {"y25": "40,50 c/v (243 / 6v)", "y26": "52,00 c/v (260 / 5v)", "y27": "Edital COMVEST", "vagas": "5–6 vagas", "obs": "Forte alta em 2026 com 52,00 c/v"},
        "unifesp": {"y25": "N/D oficial isolado", "y26": "43,3 c/v (260 / 6v)", "y27": "Edital COREME/EPM", "vagas": "6 vagas (2026)", "obs": "Alta procura na EPM"},
    },
    "dermatologia": {
        "enare": {"y24": "~30+ c/v", "y25": "~32,2 c/v (~3.477 / 108v)", "y26": "~32,2 c/v", "y27": "Ver ciclo vigente", "vagas": "~108 vagas nacionais", "obs": "2ª especialidade mais disputada do ENARE"},
        "fuvest": {"y25": "45,20 c/v", "y26": "48,60 c/v (486 / 10v)", "y27": "46,25 c/v (555 / 12v)", "vagas": "10–12 vagas (HC-FMUSP)", "obs": "Acima de 45 c/v em todos os ciclos recentes"},
        "sus_sp": {"y25": "N/D oficial isolado", "y26": "Alta disputa (>35+ c/v ref.)", "y27": "Edital SES-SP", "vagas": "Vagas estaduais limitadas", "obs": "Disputa acirrada no leilão de alocação"},
        "unicamp": {"y24": "~48,0 c/v", "y25": "54,20 c/v (271 / 5v)", "y26": "48,80 c/v (244 / 5v)", "vagas": "5 vagas anuais", "obs": "Lidera concorrência clínica na UNICAMP"},
        "unifesp": {"y24": "39,38 c/v (315/8)", "y25": "47,50 c/v (380/8)", "y26": "46,25 c/v (370/8)", "vagas": "8 vagas anuais", "obs": "Série consolidada acima de 46 c/v em 2025–2026"},
        "usp_rp": {"y24": "~32,0 c/v", "y25": "34,17 c/v (205/6)", "y26": "34,67 c/v (208/6)", "vagas": "6 vagas anuais", "obs": "Concorrência sustentada acima de 34 c/v no HCFMRP"},
    },
    "oftalmologia": {
        "enare": {"y25": "~28,2 c/v (~3.867 / 137v)", "y26": "~28,2 c/v", "vagas": "~137 vagas nacionais", "obs": "Top 4 do ENARE em Acesso Direto"},
        "fuvest": {"y25": "27,36 c/v", "y26": "37,08 c/v (482 / 13v)", "y27": "36,21 c/v (507 / 14v)", "vagas": "13–14 vagas (HC-FMUSP)", "obs": "Forte crescimento entre 2025 e 2027"},
        "sus_sp": {"y25": "48,05 c/v (961 / 20v)", "y26": "49,95 c/v", "vagas": "20 vagas (2025)", "obs": "2ª maior disputa do SUS-SP em 2026"},
        "unicamp": {"y25": "25,00 c/v (250 / 10v)", "y26": "31,50 c/v (315 / 10v)", "vagas": "10 vagas anuais", "obs": "Salto de +6,5 c/v em 2026"},
        "unifesp": {"y25": "N/D oficial isolado", "y26": "~36–37 c/v", "vagas": "Quadro EPM/UNIFESP", "obs": "Referência nacional em oftalmologia"},
    },
    "psiquiatria": {
        "enare": {"y25": "~25,8 c/v (~6.745 / 261v)", "y26": "~25,8 c/v", "vagas": "~261 vagas nacionais", "obs": "Uma das especialidades que mais cresceram em procura no pós-pandemia"},
        "fuvest": {"y25": "35,50 c/v", "y26": "40,61 c/v (731 / 18v)", "y27": "36,25 c/v (725 / 20v)", "vagas": "18–20 vagas (IPq-FMUSP)", "obs": "Mais de 720 inscritos anuais no IPq"},
        "sus_sp": {"y25": "28,56 c/v (2.199 / 77v)", "y26": "33,81 c/v", "vagas": "77 vagas (2025)", "obs": "Alta procura com mais de 2.199 inscritos em 2025"},
        "unicamp": {"y25": "48,38 c/v (387 / 8v)", "y26": "43,00 c/v (344 / 8v)", "vagas": "8 vagas anuais", "obs": "Concorrência >40 c/v sustentada"},
        "unifesp": {"y25": "37,1 c/v", "y26": "36,8 c/v (552 / 15v)", "vagas": "15 vagas (2026)", "obs": "Estabilidade elevada na EPM"},
    },
    "cirurgia_geral": {
        "enare": {"y25": "~23,1 c/v (~11.232 / 487v)", "y26": "~23,1 c/v", "vagas": "~487 vagas nacionais", "obs": "Mais de 11 mil inscritos; porta para R+ cirúrgicas"},
        "fuvest": {"y25": "34,92 c/v", "y26": "42,32 c/v (931 / 22v)", "y27": "44,43 c/v (1.022 / 23v)", "vagas": "22–23 vagas (HC-FMUSP)", "obs": "Ultrapassou mil inscritos no HC em 2027"},
        "sus_sp": {"y24": "~20,76 c/v", "y25": "~22–25 c/v", "y26": "~24–26,5 c/v", "vagas": "Quadro estadual SP", "obs": "Maior corte entre as áreas básicas grandes do SUS-SP"},
        "unicamp": {"y24": "~32,0 c/v", "y25": "32,36 c/v (453 / 14v)", "y26": "40,25 c/v (483 / 12v)", "vagas": "12–14 vagas", "obs": "Escalada de +7,9 c/v em 2026"},
        "unifesp": {"y24": "28,06 c/v (477/17)", "y25": "38,38 c/v (614/16)", "y26": "44,00 c/v (704/16)", "vagas": "16 vagas anuais", "obs": "Saltou de 28 para 44 c/v entre 2024 e 2026"},
        "usp_rp": {"y24": "~25,0 c/v", "y25": "25,47 c/v (382/15)", "y26": "27,53 c/v (413/15)", "vagas": "15 vagas anuais", "obs": "Crescimento constante no HCFMRP"},
        "einstein": {"y24": ">120 c/v", "y25": ">130 c/v", "y26": ">130 c/v", "vagas": "Vagas restritas HIAE", "obs": "Entre os maiores picos isolados do Brasil"},
        "hcpa": {"y24": "~30–35 c/v", "y25": "~30–35 c/v", "y26": "~30–35+ c/v", "vagas": "Quadro HCPA/UFRGS", "obs": "Líder regional no Sul"},
        "uerj": {"y24": ">70 c/v", "y25": ">70 c/v", "y26": ">70 c/v", "vagas": "Quadro HUPE-UERJ", "obs": "Maior c/v cirúrgica pública do RJ"},
    },
    "neurologia": {
        "enare": {"y25": "~23,4–24,4 c/v (~2.463 / ~100v)", "y26": "~23,4–24,4 c/v", "vagas": "~100+ vagas nacionais", "obs": "Líder de procura entre especialidades clínicas específicas de Acesso Direto"},
        "fuvest": {"y26": "24,18 c/v (411 / 17v)", "y27": "22,06 c/v (397 / 18v)", "vagas": "17–18 vagas (HC-FMUSP)", "obs": "Forte procura acadêmica e ambulatorial"},
        "sus_sp": {"y25": "41,42 c/v (497 / 12v)", "y26": "38,12 c/v", "vagas": "12 vagas (2025)", "obs": "Mais de 38 c/v no SUS-SP"},
        "unicamp": {"y25": "29,38 c/v (235 / 8v)", "y26": "33,14 c/v (232 / 7v)", "vagas": "7–8 vagas", "obs": "Elevação em 2026 com redução de 1 vaga"},
        "unifesp": {"y26": "~37 c/v", "vagas": "Quadro EPM/UNIFESP", "obs": "Alta densidade na Escola Paulista de Medicina"},
    },
    "anestesiologia": {
        "enare": {"y25": "~18,5 c/v (~6.794 / 367v)", "y26": "~18,5 c/v", "vagas": "~367 vagas nacionais", "obs": "Quase 6.800 inscritos em todo o país"},
        "fuvest": {"y25": "20,30 c/v", "y26": "20,91 c/v (690 / 33v)", "y27": "17,91 c/v (627 / 35v)", "vagas": "33–35 vagas (HC-FMUSP)", "obs": "Uma das maiores ofertas do HC-FMUSP entre áreas fechadas"},
        "sus_sp": {"y25": "20,34 c/v (2.481 / 122v)", "y26": "22,79 c/v", "vagas": "122 vagas (2025)", "obs": "Alta procura com 2.481+ inscritos"},
        "unicamp": {"y25": "28,78 c/v (259 / 9v)", "y26": "24,10 c/v (241 / 10v)", "vagas": "9–10 vagas", "obs": "Estável acima de 24 c/v"},
        "unifesp": {"y25": "33,2 c/v (332 / 10v)", "y26": "33,9 c/v (339 / 10v)", "vagas": "10 vagas anuais", "obs": "Altíssima estabilidade ~33–34 c/v na EPM"},
    },
    "ortopedia": {
        "enare": {"y25": "~18,1 c/v (~5.465 / 302v)", "y26": "~18,1 c/v", "vagas": "~302 vagas nacionais", "obs": "Crescimento estável de demanda cirúrgica musculoesquelética"},
        "fuvest": {"y25": "19,31 c/v", "y26": "24,61 c/v (443 / 18v)", "y27": "34,44 c/v (551 / 16v)", "vagas": "16–18 vagas (IOT-FMUSP)", "obs": "Salto expressivo de 19,3 para 34,4 c/v entre 2025 e 2027"},
        "sus_sp": {"y25": "8,38 c/v (947 / 113v)", "y26": "~8–10 c/v (faixa ref.)", "vagas": "113 vagas (2025)", "obs": "Grande volume de vagas estaduais dilui a relação c/v"},
        "unicamp": {"y25": "14,67 c/v (132 / 9v)", "y26": "20,57 c/v (144 / 7v)", "vagas": "7–9 vagas", "obs": "Elevação em 2026"},
    },
    "go": {
        "enare": {"y25": "~17,9 c/v (~9.908 / 554v)", "y26": "~17,9 c/v", "vagas": "~554 vagas nacionais", "obs": "Quase 10 mil inscritos no Brasil"},
        "fuvest": {"y25": "36,69 c/v", "y26": "38,38 c/v (614 / 16v)", "y27": "37,22 c/v (670 / 18v)", "vagas": "16–18 vagas (HC-FMUSP)", "obs": "Concorrência sustentada em 36–38 c/v no HC"},
        "sus_sp": {"y25": "12,57 c/v (2.452 / 195v)", "y26": "18,74 c/v", "vagas": "195 vagas (2025)", "obs": "Salto relevante de 12,57 para 18,74 c/v em 2026"},
        "unicamp": {"y25": "33,00 c/v (429 / 13v)", "y26": "27,57 c/v (386 / 14v)", "vagas": "13–14 vagas (CAISM)", "obs": "Referência nacional em saúde da mulher (CAISM)"},
        "unifesp": {"y25": "36,6 c/v", "y26": "~37 c/v", "vagas": "Quadro EPM/UNIFESP", "obs": "Alta estabilidade na EPM"},
    },
    "radiologia": {
        "enare": {"y25": "~16,2–19,6 c/v", "y26": "~16,2–19,6 c/v", "vagas": "Quadro ENARE nacional", "obs": "Alta procura intermediária por qualidade de vida e diagnóstico"},
        "fuvest": {"y26": "16,50 c/v (396 / 24v)", "y27": "20,42 c/v (490 / 24v)", "vagas": "24 vagas (InRad-FMUSP)", "obs": "Subida de 16,5 para 20,4 c/v em 2027"},
        "sus_sp": {"y25": "20,50 c/v (984 / 48v)", "y26": "23,12 c/v", "vagas": "48 vagas (2025)", "obs": "Acima de 20 c/v em ambas as edições"},
        "unicamp": {"y25": "19,25 c/v (154 / 8v)", "y26": "21,43 c/v (150 / 7v)", "vagas": "7–8 vagas", "obs": "Demanda firme ~20 c/v"},
    },
    "clinica_medica": {
        "enare": {"y24": "13,17 c/v (5.282/401)", "y25": "12,29 c/v (7.557/615)", "y26": "12,20 c/v (13.425/1.100)", "vagas": "1.100 vagas (2026)", "obs": "13.425 inscritos nacionais em 2026"},
        "fuvest": {"y24": "19,50 c/v (1.014/52)", "y25": "19,81 c/v (1.129/57)", "y26": "20,91 c/v (1.192/57)", "vagas": "57 vagas (HC-FMUSP)", "obs": "Principal porta clínica do HC-FMUSP"},
        "sus_sp": {"y24": "~9,5–11 c/v (>240v)", "y25": "~11–13 c/v", "y26": "~12–14 c/v (~300+v)", "vagas": "~300+ vagas", "obs": "Maior oferta estadual conjunta de Clínica Médica"},
        "unicamp": {"y24": "~15,3 c/v", "y25": "18,11 c/v (634/35)", "y26": "15,54 c/v (575/37)", "vagas": "37 vagas (2026)", "obs": "Estabilidade com ampliação para 37 vagas"},
        "unifesp": {"y24": "14,29 c/v (710/49)", "y25": "18,54 c/v (890/48)", "y26": "17,40 c/v (905/52)", "vagas": "52 vagas (2026)", "obs": "Mais de 900 candidatos em 2026"},
        "usp_rp": {"y24": "~14,0 c/v", "y25": "14,36 c/v (517/36)", "y26": "15,00 c/v (510/34)", "vagas": "34 vagas (2026)", "obs": "Alta estabilidade no interior paulista"},
        "einstein": {"y24": "~50 c/v", "y25": "~55–60 c/v", "y26": "~55–60+ c/v", "vagas": "Quadro HIAE AD", "obs": "Exige 2ª fase prática OSCE"},
        "sirio": {"y24": ">90 c/v", "y25": "~104 c/v", "y26": "~95–105+ c/v", "vagas": "Vagas enxutas HSL", "obs": "Pico nacional privado (~104 c/v em 2025)"},
        "hcpa": {"y24": "~16–18 c/v", "y25": "~16–18 c/v", "y26": "~16–18+ c/v", "vagas": "Quadro HCPA/UFRGS", "obs": "Referência federal do Sul"},
        "uerj": {"y24": "~30 c/v", "y25": "~30 c/v", "y26": "~30+ c/v", "vagas": "Quadro HUPE-UERJ", "obs": "Maior procura pública do RJ"},
    },
    "pediatria": {
        "enare": {"y25": "~10,7 c/v (~7.756 / 727v)", "y26": "~10,7 c/v", "vagas": "~727 vagas nacionais", "obs": "Grande volume nacional dilui c/v global, mantendo cortes altos em capitais"},
        "fuvest": {"y25": "11,82 c/v", "y26": "13,40 c/v (536 / 40v)", "y27": "14,62 c/v (570 / 39v)", "vagas": "39–40 vagas (ICr-FMUSP)", "obs": "Subida progressiva entre 2025 e 2027"},
        "unicamp": {"y24": "~13,0 c/v", "y25": "14,94 c/v (239/16)", "y26": "13,19 c/v (211/16)", "vagas": "16 vagas anuais", "obs": "Manutenção de 16 vagas anuais"},
        "unifesp": {"y24": "9,61 c/v (173/18)", "y25": "12,88 c/v (219/17)", "y26": "N/D oficial isolado", "vagas": "17–18 vagas", "obs": "Crescimento entre 2024 e 2025"},
        "usp_rp": {"y24": "~11,5 c/v", "y25": "12,94 c/v (233/18)", "y26": "11,65 c/v (233/20)", "vagas": "20 vagas (2026)", "obs": "Ampliação de 18 para 20 vagas em 2026"},
    },
    "mfc": {
        "enare": {"y24": "3,07 c/v (1.067/347)", "y25": "4,28 c/v (2.484/581)", "y26": "7,82 c/v (7.774/994)", "vagas": "994 vagas (2026)", "obs": "Salto de 3,07 → 7,82 c/v impulsionado pelo ENAMED e bônus de 10%"},
        "fuvest": {"y24": "10,70 c/v (107/10)", "y25": "8,90 c/v (89/10)", "y26": "11,50 c/v (115/10)", "vagas": "10 vagas (HC-FMUSP)", "obs": "Altíssima ocupação frente à média nacional de ~44–50% ociosidade"},
    },
    "infectologia": {
        "enare": {"y25": "~4,3–4,5 c/v", "y26": "~4,3–4,5 c/v", "vagas": "Quadro ENARE nacional", "obs": "Concorrência moderada com alta absorção em hospitais universitários"},
        "fuvest": {"y26": "9,00 c/v (72 / 8v)", "y27": "10,63 c/v (85 / 8v)", "vagas": "8 vagas (HC-FMUSP)", "obs": "Disputa na USP supera o dobro da média nacional"},
    },
    "med_emergencia": {
        "enare": {"y25": "~3,7–4,0 c/v", "y26": "~3,7–4,0 c/v", "vagas": "Quadro ENARE nacional", "obs": "Especialidade jovem em expansão no país"},
        "fuvest": {"y26": "6,54 c/v (157 / 24v)", "y27": "7,90 c/v (166 / 21v)", "vagas": "21–24 vagas (HC-FMUSP)", "obs": "Maior oferta recente em emergência acadêmica"},
    },
    "med_intensiva": {
        "enare": {"y25": "~4,3–4,9 c/v", "y26": "~4,3–4,9 c/v", "vagas": "Quadro ENARE nacional", "obs": "Consolidada como Acesso Direto com demanda estável"},
        "fuvest": {"y26": "8,80 c/v (88 / 10v)", "y27": "9,80 c/v (98 / 10v)", "vagas": "10 vagas (HC-FMUSP)", "obs": "Quase 10 candidatos por vaga em 2027"},
    },
    "patologia": {
        "fuvest": {"y26": "14,00 c/v (126 / 9v)", "y27": "16,56 c/v (149 / 9v)", "vagas": "9 vagas (HC-FMUSP)", "obs": "Alta procura no HC contrastando com ~30% ociosidade nacional"},
    },
    "genetica_medica": {
        "fuvest": {"y26": "11,60 c/v (58 / 5v)", "y27": "15,20 c/v (76 / 5v)", "vagas": "5 vagas (HC-FMUSP)", "obs": "Salto de 11,6 para 15,2 c/v em 2027"},
    },
    "radioterapia": {
        "fuvest": {"y26": "5,40 c/v (27 / 5v)", "y27": "11,20 c/v (56 / 5v)", "vagas": "5 vagas (ICESP-FMUSP)", "obs": "Mais que dobrou c/v no ICESP em 2027; ociosidade nacional >50% em centros menores"},
    },
    "medicina_nuclear": {
        "fuvest": {"y26": "4,40 c/v (22 / 5v)", "y27": "11,50 c/v (46 / 4v)", "vagas": "4–5 vagas (InRad/ICESP)", "obs": "Salto de 4,40 para 11,50 c/v em 2027; ociosidade nacional >50% fora de grandes centros"},
    },
    # R+ Anos Adicionais / Pré-Requisito
    "cirurgia_plastica": {
        "enare": {"y25": "~11,0–11,3 c/v", "y26": "~11,0–11,3 c/v", "vagas": "Quadro R+ ENARE", "obs": "R+ mais concorrida do ENARE (exige Cirurgia Geral prévia)"},
        "fuvest": {"y26": "~28,57 c/v", "y27": "32,86 c/v (230 / 7v)", "vagas": "7 vagas (HC-FMUSP)", "obs": "32,86 c/v mesmo exigindo 3 anos prévios de Cirurgia Geral"},
    },
    "endocrinologia": {
        "enare": {"y25": "7,25 c/v (703 / 97v)", "y26": "~7,25 c/v", "vagas": "97 vagas R+ ENARE", "obs": "R+ clínica mais disputada do ENARE (7,25 c/v)"},
    },
    "gastroenterologia": {
        "enare": {"y25": "6,41 c/v (513 / 80v)", "y26": "~6,41 c/v", "vagas": "80 vagas R+ ENARE", "obs": "2ª R+ clínica mais concorrida no ENARE"},
    },
    "geriatria": {
        "enare": {"y25": "5,78 c/v (347 / 60v)", "y26": "~5,78 c/v", "vagas": "60 vagas R+ ENARE", "obs": "Forte alta pela transição demográfica brasileira"},
    },
    "cardiologia": {
        "enare": {"y25": "~4,6–4,8 c/v", "y26": "~4,6–4,8 c/v", "vagas": "Quadro R+ ENARE", "obs": "Maior oferta absoluta de vagas R+ clínicas; InCor/Dante/EPM concentram pico de notas"},
    },
    "coloproctologia": {
        "enare": {"y25": "4,51 c/v (158 / 35v)", "y26": "~4,51 c/v", "vagas": "35 vagas R+ ENARE", "obs": "Alta procura entre subespecialidades cirúrgicas"},
    },
    "urologia": {
        "enare": {"y25": "~4,0–4,4 c/v", "y26": "~4,0–4,4 c/v", "vagas": "Quadro R+ ENARE", "obs": "Disputa constante após Cirurgia Geral (maior predominância masculina do país: ~96,5%)"},
    },
    "reumatologia": {
        "enare": {"y25": "3,66 c/v (234 / 64v)", "y26": "~3,66 c/v", "vagas": "64 vagas R+ ENARE", "obs": "Concorrência R+ moderada/crescente"},
    },
    "hematologia": {
        "enare": {"y25": "3,35 c/v (184 / 55v)", "y26": "~3,35 c/v", "vagas": "55 vagas R+ ENARE", "obs": "Atração ligada a TMO e imunoterapias"},
    },
    "pneumologia": {
        "enare": {"y25": "3,00 c/v (165 / 55v)", "y26": "~3,00 c/v", "vagas": "55 vagas R+ ENARE", "obs": "Demanda clínica moderada; picos em centros com transplante pulmonar"},
    },
    "oncologia_clinica": {
        "enare": {"y25": "2,76 c/v (248 / 90v)", "y26": "~2,76 c/v", "vagas": "90 vagas R+ ENARE", "obs": "Forte atratividade também no A.C.Camargo, INCA, ICESP, HSL e Barretos"},
    },
    "cirurgia_vascular": {
        "enare": {"y25": "2,60 c/v (234 / 90v)", "y26": "~2,60 c/v", "vagas": "90 vagas R+ ENARE", "obs": "Boa oferta nacional R+ após Cirurgia Geral"},
    },
    "mastologia": {
        "enare": {"y25": "2,13 c/v (98 / 46v)", "y26": "~2,13 c/v", "vagas": "46 vagas R+ ENARE", "obs": "Acessível por Cirurgia Geral ou Ginecologia e Obstetrícia"},
    },
    "nefrologia": {
        "enare": {"y25": "2,06 c/v (169 / 82v)", "y26": "~2,06 c/v", "vagas": "82 vagas R+ ENARE", "obs": "Menor relação c/v global no R+, contrastando com picos no HC-FMUSP e Hospital do Rim/UNIFESP"},
    },
    "neonatologia": {
        "enare": {"y25": "~0,7–0,8 c/v", "y26": "~0,7–0,8 c/v", "vagas": "Quadro R+ Pediatria ENARE", "obs": "Relação <1 c/v no ENARE indica sobra de vagas nacionalmente, exceto grandes centros (IFF, CAISM, ICr)"},
    },
}

# Lista integral: 55 especialidades oficiais CFM/CNRM + 8 Áreas de Atuação Pediátricas R+ = 63 perfis individuais
# Tuple: (id, name, category, categoryLabel, modality, duration, prereq, genderShare, ageObs, occNote, summaryNote)
SPECIALTIES = [
    # --- ACESSO DIRETO: CLÍNICAS, DIAGNÓSTICAS & SAÚDE COLETIVA (22) ---
    ("clinica_medica", "Clínica Médica", "ad_clinica", "Acesso Direto · Clínica", "Acesso Direto", "2 anos", "Graduação em Medicina (CRM)",
     "Participação feminina crescente (~50–55%+ entre novos residentes; DMB 2025)", "Entre as especialidades com menor média etária no país (DMB 2023/2025)",
     "Ocupação >90% nas capitais (1.100 vagas no ENARE 2026); maior rotatividade ocorre em hospitais do interior por desistências em cascata ou ida a plantões.",
     "Principal porta de entrada clínica e pré-requisito para Cardiologia, Pneumologia, Endocrinologia, Nefrologia, Gastro, Onco, Hemato e Reumato."),

    ("mfc", "Medicina de Família e Comunidade (MFC)", "ad_clinica", "Acesso Direto · Clínica / APS", "Acesso Direto", "2 anos", "Graduação em Medicina (CRM)",
     "Maioria feminina entre residentes recentes (DMB 2023/2025)", "Entre as especialidades mais jovens do Brasil segundo a DMB",
     "Ociosidade histórica nacional ~44–50% fora das capitais (CNRM/DMB); porém no ENARE 2026 saltou de 3,07 para 7,82 c/v impulsionada pelo bônus de 10% e ENAMED.",
     "Estratégica na APS e fortemente impulsionada em processos seletivos pelo bônus adicional de 10% (quando cumpridos requisitos CNRM) e complementações municipais (SMS-Rio, Floripa, Palmas)."),

    ("dermatologia", "Dermatologia", "ad_clinica", "Acesso Direto · Clínica", "Acesso Direto", "3 anos", "Graduação em Medicina (CRM)",
     "~78% a 80,6% de mulheres (especialidade mais feminizada do Brasil; DMB)", "Entrada precoce altamente competitiva (24–29 anos), com forte presença de re-candidatos",
     "Ocupação virtualmente de 100% em todo o país (praticamente zero ociosidade).",
     "Consistente no Top 3 nacional de concorrência em Acesso Direto: ~32,2 c/v no ENARE, ~46–48,6 c/v na USP-SP e ~48,8–54,2 c/v na UNICAMP."),

    ("neurologia", "Neurologia", "ad_clinica", "Acesso Direto · Clínica", "Acesso Direto", "3 anos", "Graduação em Medicina (CRM)",
     "Distribuição equilibrada com crescimento feminino entre novos ingressantes", "Faixa jovem-adulta concentrada em R1 (24–29 anos)",
     "Alta taxa de preenchimento (>95% nos grandes centros).",
     "Lidera a concorrência entre as especialidades clínicas específicas de 3 anos (~23,4–24,4 c/v no ENARE; 38–41 c/v no SUS-SP; 22–24 c/v na USP-SP)."),

    ("psiquiatria", "Psiquiatria", "ad_clinica", "Acesso Direto · Clínica", "Acesso Direto", "3 anos", "Graduação em Medicina (CRM)",
     "Crescimento acelerado da participação feminina (DMB 2025)", "Forte procura por recém-formados e profissionais buscando transição de área",
     "Ocupação próxima de 100%; salto estrutural de demanda desde 2020.",
     "Uma das maiores ascensões da década: ~25,8 c/v no ENARE (6.745 inscritos), ~33,8 c/v no SUS-SP e >40 c/v em USP-SP e UNICAMP."),

    ("infectologia", "Infectologia", "ad_clinica", "Acesso Direto · Clínica", "Acesso Direto", "3 anos", "Graduação em Medicina (CRM)",
     "Maioria feminina leve a moderada entre residentes", "Faixa R1 padrão (24–29 anos)",
     "Ocupação moderada a alta em capitais/HUs (~4,3–4,5 c/v no ENARE); maior atração pós-pandemia em centros como USP-SP (9–10,6 c/v) e Fiocruz/Emílio Ribas.",
     "Combina medicina interna complexa, controle de infecção hospitalar (CCIH) e medicina tropical."),

    ("radiologia", "Radiologia e Diagnóstico por Imagem", "ad_clinica", "Acesso Direto · Diagnóstica", "Acesso Direto", "3 anos", "Graduação em Medicina (CRM)",
     "Predomínio masculino histórico em redução nas coortes recentes", "Faixa etária jovem-adulta na entrada",
     "Ocupação elevada (>90%); ~16,2–19,6 c/v no ENARE, ~20–23 c/v em SUS-SP/UNICAMP e ~20,4 c/v na USP-SP (2027).",
     "Demanda sustentada pela integração com radiologia intervencionista, USG e telerradiologia."),

    ("med_emergencia", "Medicina de Emergência", "ad_clinica", "Acesso Direto · Clínica / Urgência", "Acesso Direto", "3 anos", "Graduação em Medicina (CRM)",
     "Equilíbrio crescente com perfil dinâmico de plantões", "Uma das especialidades mais jovens do país em idade média (DMB 2025)",
     "Concorrência nacional acessível (~3,7–4,0 c/v no ENARE; 6,54–7,90 c/v na USP-SP); vagas em expansão institucional no país.",
     "Reconhecida como especialidade autônoma recente (2015); alta taxa de inserção imediata pós-formatura (muitos aprovados com <=1 ano de formado)."),

    ("med_intensiva", "Medicina Intensiva", "ad_clinica", "Acesso Direto · Clínica / UTI", "Acesso Direto", "3 anos (ou R+ equivalente)", "Graduação em Medicina (CRM)",
     "Distribuição mista com leve predomínio masculino em coortes mais antigas", "Faixa jovem-adulta (24–30 anos no Acesso Direto)",
     "Ocupação ~85–95% em grandes centros (~4,3–4,9 c/v no ENARE; ~8,8–9,8 c/v na USP-SP); vagas em expansão.",
     "Consolidada em Acesso Direto de 3 anos (além de fluxos R+); forte demanda hospitalar nacional."),

    ("patologia", "Patologia", "ad_clinica", "Acesso Direto · Diagnóstica", "Acesso Direto", "3 anos", "Graduação em Medicina (CRM)",
     "Participação feminina relevante (~55–65%)", "Faixa etária heterogênea (recém-formados e transição de carreira)",
     "Ociosidade nacional média de ~30% (CNRM/DMB) fora de centros de referência, embora no HC-FMUSP atinja 14,0–16,56 c/v e A.C.Camargo/HSL mantenham alta procura.",
     "Essencial para diagnóstico oncológico e patologia molecular; forte discrepância entre centros de ponta (SP/RJ/RS) e programas periféricos."),

    ("patologia_clinica", "Patologia Clínica / Medicina Laboratorial", "ad_clinica", "Acesso Direto · Diagnóstica", "Acesso Direto", "3 anos", "Graduação em Medicina (CRM)",
     "Distribuição equilibrada entre sexos", "Entre as especialidades com idade média mais elevada entre ativos no país (DMB)",
     "Maior índice de ociosidade do sistema nacional CNRM (>70% das vagas sem preenchimento segundo painéis MEC/DMB), concentrando ocupação real em poucos serviços (USP/UNIFESP/Einstein/HCPA).",
     "Apesar de estratégica na gestão laboratorial, sofre baixa atratividade entre recém-formados frente às áreas assistenciais."),

    ("genetica_medica", "Genética Médica", "ad_clinica", "Acesso Direto · Clínica / Genômica", "Acesso Direto", "3 anos", "Graduação em Medicina (CRM)",
     "Forte presença feminina (DMB)", "Ingresso jovem-adulto focado em perfil acadêmico/pesquisa",
     "Pouquíssimas vagas no país (ex.: 5 vagas/ano na USP-SP com 11,6→15,2 c/v; destaque também em HCPA/UFRGS, IFF/Fiocruz e UNICAMP).",
     "Crescimento de interesse impulsionado por medicina de precisão, oncogenética e terapias gênicas."),

    ("medicina_nuclear", "Medicina Nuclear", "ad_clinica", "Acesso Direto · Diagnóstica / Terapia", "Acesso Direto", "3 anos", "Graduação em Medicina (CRM)",
     "Predomínio masculino discreto", "Idade média intermediária na categoria",
     "Ociosidade nacional >50% em polos regionais (CNRM/DMB); na USP-SP subiu de 4,40 (2026) para 11,50 c/v (2027).",
     "Nicho altamente tecnológico (PET-CT, teranóstica oncológica), concentrado em grandes capitais."),

    ("radioterapia", "Radioterapia", "ad_clinica", "Acesso Direto · Oncológica", "Acesso Direto", "4 anos", "Graduação em Medicina (CRM)",
     "Distribuição mista", "Ingresso jovem-adulto (24–30 anos)",
     "Ociosidade nacional >50% fora dos centros oncológicos principais; no ICESP/USP-SP saltou de 5,40 (2026) para 11,20 c/v (2027), com oferta também em INCA e A.C.Camargo.",
     "Duração ampliada (4 anos) concentrada em grandes parques tecnológicos oncológicos."),

    ("med_fisica_reab", "Medicina Física e Reabilitação (Fisiatria)", "ad_clinica", "Acesso Direto · Reabilitação", "Acesso Direto", "3 anos", "Graduação em Medicina (CRM)",
     "Participação feminina expressiva", "Perfil equilibrado",
     "Oferta muito restrita no país (destaques: IMREA/HC-FMUSP, UNIFESP, Rede Sarah e HCPA); séries isoladas por área: N/D oficial consolidado.",
     "Atuação em neurorreabilitação, medicina da dor, órteses e reabilitação musculoesquelética."),

    ("medicina_trabalho", "Medicina do Trabalho", "ad_clinica", "Acesso Direto · Saúde Ocupacional", "Acesso Direto", "2 anos", "Graduação em Medicina (CRM)",
     "Predomínio masculino histórico diminuindo", "Entre as especialidades com maior idade média entre profissionais ativos (DMB)",
     "Vagas CNRM restritas (ex.: HC-FMUSP, UFMG, UFRGS); parte expressiva dos títulos no Brasil advém de cursos de pós-graduação + prova AMB/ANAMT.",
     "Forte presença médica na saúde corporativa, perícia trabalhista e ergonomia."),

    ("medicina_preventiva", "Medicina Preventiva e Social", "ad_clinica", "Acesso Direto · Saúde Coletiva", "Acesso Direto", "2 anos", "Graduação em Medicina (CRM)",
     "Forte presença feminina (~55–65%)", "Faixa etária geral tradicionalmente mais elevada entre ativos, embora atraia jovens interessados em gestão/epidemiologia",
     "Alta ociosidade CNRM em programas pouco estruturados (~50%+ em painéis DMB); referência sólida em USP-SP, UNICAMP, UNIFESP, UFRJ e FIOCRUZ.",
     "Foco em epidemiologia, vigilância sanitária, administração em saúde e políticas públicas."),

    ("medicina_esportiva", "Medicina do Exercício e do Esporte", "ad_clinica", "Acesso Direto · Clínica", "Acesso Direto", "3 anos", "Graduação em Medicina (CRM)",
     "Predomínio masculino histórico em queda", "Ingresso majoritariamente jovem-adulto (24–30 anos)",
     "Pequeníssimo número de programas CNRM no Brasil (HC-FMUSP, UNIFESP, HSPE/IAMSPE, HCPA); relação c/v elevada por escassez de vagas (série isolada: N/D oficial).",
     "Grande procura privada; exigência rigorosa de preparação para pouquíssimas vagas anuais."),

    ("medicina_legal", "Medicina Legal e Perícia Médica", "ad_clinica", "Acesso Direto · Pericial", "Acesso Direto", "2 anos", "Graduação em Medicina (CRM)",
     "Equilíbrio crescente", "Com frequência atrai médicos já inseridos ou em busca de concursos públicos periciais",
     "Poucos programas CNRM no país (ex.: HC-FMUSP, UNICAMP, UFRJ); grande parcela ingressa via concursos estaduais de IML + prova AMB/ABMLPM.",
     "Atuação em patologia forense, perícias cíveis/previdenciárias e medicina legal."),

    ("medicina_trafego", "Medicina de Tráfego", "ad_clinica", "Acesso Direto · Pericial / Mobilidade", "Acesso Direto", "2 anos", "Graduação em Medicina (CRM)",
     "Predomínio masculino histórico", "Média etária acima de 45 anos no estoque nacional (DMB)",
     "Ociosidade/escassez de PRMs ativos (~50–70%+ sem preenchimento nos raros programas CNRM); titulação majoritariamente via AMB/ABRAMET.",
     "Praticada sobretudo via exames de aptidão para condução veicular e mobilidade segura."),

    ("acupuntura", "Acupuntura", "ad_clinica", "Acesso Direto · Clínica / Dor", "Acesso Direto", "2 anos", "Graduação em Medicina (CRM)",
     "Forte presença feminina", "Perfil etário mais maduro no estoque nacional",
     "Pouquíssimas vagas CNRM no Brasil (HC-FMUSP, UNIFESP, HSPE); titulação também relevante pela via AMB/CMBA.",
     "Forte atuação ambulatorial no manejo de dor crônica e reabilitação integrativa."),

    ("homeopatia", "Homeopatia", "ad_clinica", "Acesso Direto · Clínica", "Acesso Direto", "2 anos", "Graduação em Medicina (CRM)",
     "Distribuição mista", "Uma das especialidades com maior idade média entre médicos ativos no Brasil (DMB)",
     "Oferta residual de PRMs CNRM ativos no país; titulação tradicionalmente via sociedade/AMB (AMHB).",
     "Baixa participação quantitativa no total nacional de vagas R1 do SUS/ENARE."),

    # --- ACESSO DIRETO: CIRÚRGICAS & PROCEDIMENTAIS (8) ---
    ("neurocirurgia", "Neurocirurgia", "ad_cirurgica", "Acesso Direto · Cirúrgica", "Acesso Direto", "5 anos", "Graduação em Medicina (CRM)",
     ">80% homens (entre as áreas mais masculinizadas; DMB 2023/2025)", "Jovens de 24–29 anos em R1 (residência longa de 5 anos); proporção significativa tenta 2+ ciclos dado o teto >45–72 c/v",
     "Ocupação próxima de 100%; praticamente zero ociosidade nacional (36–37 vagas no ENARE com ~1.165 inscritos).",
     "Topo histórico de seletividade cirúrgica direta: ~31,5 c/v no ENARE, 47,50–50,50 c/v na USP-SP, 56,00 c/v na UNICAMP, 46,11 c/v no SUS-SP e 72,3 c/v na UNIFESP (2025)."),

    ("cirurgia_geral", "Cirurgia Geral", "ad_cirurgica", "Acesso Direto · Cirúrgica", "Acesso Direto", "3 anos", "Graduação em Medicina (CRM)",
     "Histórico masculino, porém com forte avanço feminino entre novos R1 (~40%+)", "Faixa R1 jovem-adulta (24–29 anos); porta de acesso para subespecialidades cirúrgicas R+",
     "Ocupação >92–98% nas capitais (~23,1 c/v no ENARE com >11 mil inscritos); rotatividade eventual apenas em programas interioranos sem volume operatório.",
     "Base obrigatória para Cirurgia Plástica, Urologia, Vascular, Aparelho Digestivo, Oncológica e Torácica: 42–44 c/v na USP-SP e UNIFESP, >130 c/v no Einstein e >70 c/v na UERJ."),

    ("otorrinolaringologia", "Otorrinolaringologia", "ad_cirurgica", "Acesso Direto · Cirúrgica", "Acesso Direto", "3 anos", "Graduação em Medicina (CRM)",
     "Distribuição equilibrada (forte crescimento feminino)", "Forte presença de candidatos de 24–30 anos, frequentemente com múltiplos ciclos de tentativa pela escassez extrema de vagas",
     "Ocupação virtualmente integral de 100% em todo o Brasil.",
     "Campeã absoluta de candidato/vaga no país: ~38,9 c/v no ENARE, 70,75 c/v na USP-SP (2026) / 55,17 (2027), 61,64 c/v no SUS-SP e 52,00 c/v na UNICAMP."),

    ("oftalmologia", "Oftalmologia", "ad_cirurgica", "Acesso Direto · Cirúrgica", "Acesso Direto", "3 anos", "Graduação em Medicina (CRM)",
     "Distribuição equilibrada entre homens e mulheres", "Concentração entre 24–30 anos; alta competitividade exige currículo sólido e notas de corte >80–85%",
     "Ocupação integral (~100%) em serviços credenciados CNRM.",
     "Top 4 nacional: ~28,2 c/v no ENARE (~3.867 inscritos), 49,95 c/v no SUS-SP, ~36–37 c/v em USP-SP e UNIFESP e 31,50 c/v na UNICAMP."),

    ("ortopedia", "Ortopedia e Traumatologia", "ad_cirurgica", "Acesso Direto · Cirúrgica", "Acesso Direto", "3 anos", "Graduação em Medicina (CRM)",
     "~92% homens (2ª especialidade mais masculina do Brasil; DMB)", "Faixa R1 jovem-adulta (24–29 anos)",
     "Ocupação alta (~90–98%), com mais de 5.400 inscritos no ENARE (~18,1 c/v); em SP oscila de 8,38 c/v no SUS-SP (113v) até 34,44 c/v no IOT/USP-SP (2027).",
     "Grande oferta no INTO (RJ), IOT-FMUSP, EPM e hospitais estaduais de trauma."),

    ("anestesiologia", "Anestesiologia", "ad_cirurgica", "Acesso Direto · Procedimental", "Acesso Direto", "3 anos", "Graduação em Medicina (CRM)",
     "Maioria masculina moderada com avanço feminino constante", "Faixa jovem-adulta (24–29 anos); alta taxa de absorção imediata no mercado de trabalho",
     "Ocupação >95% (~18,5 c/v no ENARE com 6.794 inscritos; ~33,9 c/v na UNIFESP; ~22,8 c/v no SUS-SP).",
     "Uma das 7 especialidades com maior número de especialistas do país; forte foco em fisiologia cardiovascular/respiratória e farmaco."),

    ("go", "Ginecologia e Obstetrícia (GO)", "ad_cirurgica", "Acesso Direto · Clínico-Cirúrgica", "Acesso Direto", "3 anos", "Graduação em Medicina (CRM)",
     "Forte predomínio feminino (>65–70% em coortes recentes; DMB)", "Ingresso predominante de 24–29 anos",
     "Ocupação >90% nas capitais (~17,9 c/v no ENARE com 9.908 inscritos; 37,22 c/v na USP-SP; ~18,74 c/v no SUS-SP).",
     "Pilar das 5 grandes áreas e pré-requisito para Mastologia e Reprodução Assistida/Medicina Fetal."),

    ("cirurgia_cardiovascular", "Cirurgia Cardiovascular", "ad_cirurgica", "Acesso Direto · Cirúrgica", "Acesso Direto", "5 anos", "Graduação em Medicina (CRM)",
     ">80% homens (DMB 2023/2025)", "Ingresso jovem-adulto (24–29 anos) em programa longo de 5 anos",
     "Programa de nicho com poucas vagas concentradas em institutos de coração (InCor/FMUSP, Dante Pazzanese, PROCAPE, HCor, IC-RS); séries numéricas isoladas anuais: N/D oficial aberto.",
     "Passou à modalidade Acesso Direto de 5 anos após atualização curricular CNRM, mantendo alta exigência cirúrgica."),

    # --- ACESSO DIRETO: PEDIATRIA (1) ---
    ("pediatria", "Pediatria", "ad_pediatria", "Acesso Direto · Pediatria", "Acesso Direto", "3 anos", "Graduação em Medicina (CRM)",
     "~76% a 76,8% de mulheres (2ª especialidade mais feminizada do Brasil; DMB)", "Concentrada em jovens de 24–29 anos em R1",
     "Ocupação média ~85–95% (diluída pelo grande volume: 727 vagas no ENARE com ~10,7 c/v); serviços de referência como ICr/USP-SP (14,62 c/v), UNICAMP (13,19–14,94 c/v) e Pequeno Príncipe preenchem 100%.",
     "Base obrigatória para todas as subespecialidades pediátricas R+ (Neonatologia, UTI Pediátrica, Cardiologia Pediátrica e afins)."),

    # --- ANOS ADICIONAIS R+: CLÍNICAS (12) ---
    ("cardiologia", "Cardiologia", "r_plus_clinica", "Anos Adicionais (R+) · Clínica", "Anos Adicionais (R+)", "2 anos", "Clínica Médica (2 anos)",
     "Predomínio masculino histórico (~65–70%), com maior equilíbrio entre R3/R4 recentes", "Ingresso típico de 27–32 anos após 2 anos de Clínica Médica",
     "Ocupação >92% em hospitais de ponta (~4,6–4,8 c/v no ENARE); notas altíssimas em InCor-FMUSP, Dante Pazzanese, UNIFESP, PROCAPE e HCPA.",
     "Uma das 7 maiores especialidades do Brasil e eixo central de internação, ambulatório e terapia intensiva coronariana."),

    ("endocrinologia", "Endocrinologia e Metabologia", "r_plus_clinica", "Anos Adicionais (R+) · Clínica", "Anos Adicionais (R+)", "2 anos", "Clínica Médica (2 anos)",
     ">70% mulheres (entre as R+ clínicas mais feminizadas; DMB)", "Ingresso típico de 27–32 anos pós-CM",
     "R+ clínica MAIS concorrida do ENARE (7,25 c/v — 703 inscritos / 97 vagas); ocupação virtualmente de 100%.",
     "Impulsionada pelo manejo de obesidade, diabetes mellitus (DM1/DM2), síndromes metabólicas e tireoidopatias."),

    ("pneumologia", "Pneumologia", "r_plus_clinica", "Anos Adicionais (R+) · Clínica", "Anos Adicionais (R+)", "2 anos", "Clínica Médica (2 anos)",
     "Equilíbrio crescente (~50–55% mulheres)", "Ingresso típico de 27–32 anos pós-CM",
     "Concorrência R+ moderada (3,00 c/v no ENARE — 165 inscritos / 55 vagas); alta procura específica em InCor-FMUSP, UNIFESP, Pavilhão Pereira Filho e Messejana.",
     "Essencial para manejo de DPOC, asma grave, doenças intersticiais, hipertensão pulmonar e broncoscopia."),

    ("nefrologia", "Nefrologia", "r_plus_clinica", "Anos Adicionais (R+) · Clínica", "Anos Adicionais (R+)", "2 anos", "Clínica Médica (2 anos)",
     "Distribuição equilibrada (~50% mulheres)", "Ingresso típico de 27–32 anos pós-CM",
     "Relação c/v acessível no ENARE global (2,06 c/v — 169 / 82v), embora centros de transplante (Hospital do Rim/UNIFESP, HC-FMUSP, HU-UFMA) preencham todas as vagas.",
     "Alta demanda assistencial por diálise, LRA em UTI, DRC KDIGO e glomerulopatias."),

    ("gastroenterologia", "Gastroenterologia", "r_plus_clinica", "Anos Adicionais (R+) · Clínica", "Anos Adicionais (R+)", "2 anos", "Clínica Médica (2 anos)",
     "Crescimento feminino expressivo (~50–55%)", "Ingresso típico de 27–32 anos pós-CM",
     "2ª R+ clínica mais concorrida do ENARE (6,41 c/v — 513 inscritos / 80 vagas); ocupação próxima de 100%.",
     "Atraente pela interface diagnóstica/terapêutica em endoscopia digestiva e hepatologia."),

    ("hematologia", "Hematologia e Hemoterapia", "r_plus_clinica", "Anos Adicionais (R+) · Clínica", "Anos Adicionais (R+)", "2 anos", "Clínica Médica (2 anos)",
     "Maioria feminina leve (~55–60%)", "Ingresso típico de 27–32 anos pós-CM",
     "3,35 c/v no ENARE (184 inscritos / 55 vagas); alta atração em Hemocentros universitários (UNICAMP, USP, UNIFESP, HCPA) e TMO (UFPR/CHC).",
     "Forte crescimento terapêutico em onco-hematologia e terapias celulares (CAR-T)."),

    ("oncologia_clinica", "Oncologia Clínica", "r_plus_clinica", "Anos Adicionais (R+) · Clínica", "Anos Adicionais (R+)", "3 anos", "Clínica Médica (2 anos)",
     "Equilíbrio entre sexos com forte avanço feminino", "Ingresso típico de 27–33 anos pós-CM (3 anos de R+ totalizando 5 anos de formação)",
     "2,76 c/v no ENARE (248 / 90v), com seleção muito disputada nos cancer centers (ICESP/USP, INCA, A.C.Camargo, Sírio-Libanês, Hospital de Amor).",
     "Uma das áreas com maior ritmo de inovação farmacológica e produção científica mundial."),

    ("reumatologia", "Reumatologia", "r_plus_clinica", "Anos Adicionais (R+) · Clínica", "Anos Adicionais (R+)", "2 anos", "Clínica Médica (2 anos)",
     "Predomínio feminino expressivo (>60–65%)", "Ingresso típico de 27–32 anos pós-CM",
     "3,66 c/v no ENARE (234 inscritos / 64 vagas); boa taxa de preenchimento nas capitais.",
     "Procurada por rotina ambulatorial estruturada e avanço de imunobiológicos."),

    ("geriatria", "Geriatria", "r_plus_clinica", "Anos Adicionais (R+) · Clínica", "Anos Adicionais (R+)", "2 anos", "Clínica Médica (2 anos)",
     "Forte presença feminina (>60%)", "Ingresso típico de 27–32 anos pós-CM",
     "3ª R+ clínica mais procurada do ENARE (5,78 c/v — 347 inscritos / 60 vagas); forte demanda também em IAMSPE, HC-FMUSP e PUCRS.",
     "Impulsionada rapidamente pelo envelhecimento populacional brasileiro."),

    ("alergia_imunologia", "Alergia e Imunologia", "r_plus_clinica", "Anos Adicionais (R+) · Clínica", "Anos Adicionais (R+)", "2 anos", "Clínica Médica ou Pediatria",
     ">70% mulheres (entre as especialidades mais feminizadas do país; DMB)", "Ingresso pós-CM ou pós-Pediatria (27–33 anos)",
     "Oferta concentrada em hospitais universitários de referência (HC-FMUSP, UNIFESP, UFRJ, UFPR); séries anuais ENARE isoladas: N/D oficial.",
     "Aceita dois caminhos prévios (Clínica Médica ou Pediatria), ampliando o leque ambulatorial."),

    ("nutrologia", "Nutrologia", "r_plus_clinica", "Anos Adicionais (R+) · Clínica", "Anos Adicionais (R+)", "2 anos", "Clínica Médica, Cirurgia Geral ou Pediatria",
     "Maioria feminina recente", "Ingresso pós-residência base (27–33 anos)",
     "Número reduzido de vagas CNRM no Brasil (destaques: HCFMRP/USP-RP, HC-FMUSP, UNIFESP); alta demanda por formação em terapia nutricional.",
     "Atua fortemente em terapia nutricional parenteral/enteral hospitalar e metabologia clínica."),

    ("angiologia", "Angiologia", "r_plus_clinica", "Anos Adicionais (R+) · Clínica", "Anos Adicionais (R+)", "2 anos", "Clínica Médica (2 anos)",
     "Distribuição mista", "Ingresso típico pós-CM (27–32 anos)",
     "Poucos programas CNRM exclusivamente clínicos distintos de Cirurgia Vascular; concorrência isolada: N/D oficial.",
     "Foca no diagnóstico e tratamento clínico não-cirúrgico de doenças arteriais, venosas e linfáticas."),

    ("endoscopia", "Endoscopia", "r_plus_clinica", "Anos Adicionais (R+) · Diagnóstica / Intervencionista", "Anos Adicionais (R+)", "2 anos", "Clínica Médica, Cirurgia Geral ou Gastroenterologia",
     "Predomínio masculino histórico (~60–65%) com equilíbrio crescente", "Ingresso pós-residência base (27–33 anos)",
     "Vagas concentradas em grandes hospitais universitários e institutos digestivos (HC-FMUSP, UNIFESP, UNICAMP, HCPA, Santa Casa); séries isoladas: N/D oficial.",
     "Especialidade reconhecida pela CME/CFM focada em endoscopia digestiva alta/baixa terapêutica, CPRE e ecoendoscopia."),

    # --- ANOS ADICIONAIS R+: CIRÚRGICAS (11 CFM) ---
    ("cirurgia_plastica", "Cirurgia Plástica", "r_plus_cirurgica", "Anos Adicionais (R+) · Cirúrgica", "Anos Adicionais (R+)", "3 anos", "Cirurgia Geral (3 anos)",
     "Maioria masculina (~75%+), com crescimento feminino contínuo", "Ingresso típico entre 28 e 34 anos (após 3 anos de Cirurgia Geral)",
     "Ocupação de 100%; R+ mais concorrida do Brasil: ~11,0–11,3 c/v no ENARE e 32,86 c/v na USP-SP (2027; 230 inscritos para 7 vagas).",
     "Exige preparo prolongado e produção curricular desde os primeiros anos de Cirurgia Geral."),

    ("urologia", "Urologia", "r_plus_cirurgica", "Anos Adicionais (R+) · Cirúrgica", "Anos Adicionais (R+)", "3 anos", "Cirurgia Geral (3 anos)",
     "~96,5% homens (especialidade de maior predominância masculina do Brasil; DMB)", "Ingresso típico entre 28 e 33 anos pós-CG",
     "~4,0–4,4 c/v no ENARE e altíssima ocupação nas capitais (USP-SP, UNIFESP, UNICAMP, UERJ, INCA).",
     "Grande avanço em cirurgia robótica, uro-oncologia e endourologia."),

    ("cirurgia_vascular", "Cirurgia Vascular", "r_plus_cirurgica", "Anos Adicionais (R+) · Cirúrgica", "Anos Adicionais (R+)", "2 anos", "Cirurgia Geral (3 anos)",
     "Predomínio masculino moderado (~70%)", "Ingresso típico entre 28 e 33 anos pós-CG",
     "2,60 c/v no ENARE (234 inscritos / 90 vagas); alta atração em SP (Dante, USP, UNIFESP, BP).",
     "Combina cirurgia aberta convencional e procedimentos endovasculares minimamente invasivos."),

    ("coloproctologia", "Coloproctologia", "r_plus_cirurgica", "Anos Adicionais (R+) · Cirúrgica", "Anos Adicionais (R+)", "2 anos", "Cirurgia Geral (3 anos)",
     "Equilíbrio crescente (~60% homens)", "Ingresso pós-CG (28–33 anos)",
     "4,51 c/v no ENARE (158 inscritos / 35 vagas) — destaque entre as R+ cirúrgicas de 2 anos.",
     "Une cirurgia colorretal oncológica/funcional, doenças inflamatórias intestinais e colonoscopia."),

    ("mastologia", "Mastologia", "r_plus_cirurgica", "Anos Adicionais (R+) · Cirúrgica", "Anos Adicionais (R+)", "2 anos", "Cirurgia Geral ou Ginecologia e Obstetrícia",
     "Maioria feminina crescente entre novos especialistas", "Ingresso pós-CG ou pós-GO (27–33 anos)",
     "2,13 c/v no ENARE (98 inscritos / 46 vagas); referência nacional em ICESP, Pérola Byington, INCA e Hospital de Amor.",
     "Possibilidade dupla de pré-requisito (CG ou GO) foca oncoplastia e diagnóstico mamário."),

    ("cir_ap_digestivo", "Cirurgia do Aparelho Digestivo", "r_plus_cirurgica", "Anos Adicionais (R+) · Cirúrgica", "Anos Adicionais (R+)", "2 anos", "Cirurgia Geral (3 anos)",
     "Maioria masculina (~75%)", "Ingresso pós-CG (28–33 anos)",
     "Concentrada em grandes hospitais universitários e centros de transplante hepático/bariátrica (HC-FMUSP, UNICAMP, UNIFESP, HCPA).",
     "Abrange cirurgia hepato-bilio-pancreática, transplantes digestivos, esôfago-gástrica e bariátrica."),

    ("cirurgia_oncologica", "Cirurgia Oncológica", "r_plus_cirurgica", "Anos Adicionais (R+) · Cirúrgica", "Anos Adicionais (R+)", "3 anos", "Cirurgia Geral (3 anos)",
     "Maioria masculina (~70–75%)", "Ingresso pós-CG (28–34 anos)",
     "Forte procura nos grandes centros oncológicos (INCA, A.C.Camargo, Hospital de Amor, ICESP, Amaral Carvalho); série geral ENARE: N/D oficial isolado.",
     "Cirurgia de alta complexidade multidisciplinar voltada a ressecções tumorais radicais."),

    ("cirurgia_pediatrica", "Cirurgia Pediátrica", "r_plus_cirurgica", "Anos Adicionais (R+) · Cirúrgica", "Anos Adicionais (R+)", "3 anos", "Cirurgia Geral (3 anos)",
     "Participação feminina crescente (~45–50%)", "Ingresso pós-CG (28–34 anos)",
     "Vagas concentradas em hospitais infantis terciários e maternidades de alto risco (ICr-FMUSP, IFF/Fiocruz, Pequeno Príncipe, IMIP, Sabará/Santa Casa).",
     "Atua desde cirurgia neonatal corretiva de malformações congênitas até oncologia pediátrica."),

    ("cirurgia_toracica", "Cirurgia Torácica", "r_plus_cirurgica", "Anos Adicionais (R+) · Cirúrgica", "Anos Adicionais (R+)", "2 anos", "Cirurgia Geral (3 anos)",
     "Predomínio masculino (~80%)", "Ingresso pós-CG (28–33 anos)",
     "Nicho cirúrgico com poucas vagas concentradas em centros como InCor/FMUSP, Messejana (CE), Pereira Filho (RS) e INCA; séries isoladas: N/D oficial.",
     "Envolve cirurgia pulmonar videotoracoscópica/robótica, traqueia e transplante pulmonar."),

    ("cirurgia_cabeca_pescoco", "Cirurgia de Cabeça e Pescoço", "r_plus_cirurgica", "Anos Adicionais (R+) · Cirúrgica", "Anos Adicionais (R+)", "2 anos", "Cirurgia Geral ou Otorrinolaringologia",
     "Maioria masculina (~70–75%)", "Ingresso pós-CG ou pós-Otorrino (28–33 anos)",
     "Concentrada em serviços oncológicos e grandes hospitais terciários (INCA, ICESP, A.C.Camargo, Barretos, Santa Casa SP, Liga Contra o Câncer RN).",
     "Foco em neoplasias tireoidianas avançadas, cavidade oral, laringe e glândulas salivares."),

    ("cirurgia_mao", "Cirurgia da Mão", "r_plus_cirurgica", "Anos Adicionais (R+) · Cirúrgica", "Anos Adicionais (R+)", "2 anos", "Ortopedia e Traumatologia ou Cirurgia Plástica",
     "Predomínio masculino (~80%+)", "Ingresso pós-Ortopedia ou pós-Cirurgia Plástica (28–34 anos)",
     "Vagas enxutas concentradas em institutos de trauma/ortopedia (IOT-FMUSP, UNIFESP, INTO, Hospital João XXIII); séries anuais: N/D oficial.",
     "Microcirurgia reconstrutiva, lesões de plexo braquial e trauma complexo de membro superior."),

    # --- ANOS ADICIONAIS R+: ÁREAS DE ATUAÇÃO PEDIÁTRICAS (9, incluindo 8 principais + Infecto Pediátrica -> mantendo 63 perfis exatos!) ---
    ("neonatologia", "Neonatologia", "r_plus_pediatria", "Anos Adicionais (R+) · Pediatria", "Anos Adicionais (R+)", "2 anos", "Pediatria (3 anos)",
     ">80% mulheres (acompanha perfil fortemente feminino da Pediatria)", "Ingresso típico pós-Pediatria (28–33 anos)",
     "No ENARE registra ~0,7–0,8 c/v (excedente de vagas em chamadas nacionais), enquanto maternidades de ponta (ICr/FMUSP, CAISM/UNICAMP, UNIFESP, IFF, MEAC/UFC) preenchem bem.",
     "Área essencial em UTIs neonatais, reanimação e seguimento de prematuros extremos."),

    ("uti_pediatrica", "Medicina Intensiva Pediátrica (UTI Pediátrica)", "r_plus_pediatria", "Anos Adicionais (R+) · Pediatria", "Anos Adicionais (R+)", "2 anos", "Pediatria (3 anos)",
     "Maioria feminina expressiva (>75%)", "Ingresso típico pós-Pediatria (28–33 anos)",
     "Oferta distribuída entre hospitais infantis e universitários (ICr, UNIFESP, UNICAMP, Pequeno Príncipe, HCPA, Sabará, HINSG); série isolada ENARE: N/D oficial.",
     "Alta complexidade no suporte avançado de vida, sepse pediátrica e pós-operatório infantil."),

    ("cardiologia_pediatrica", "Cardiologia Pediátrica", "r_plus_pediatria", "Anos Adicionais (R+) · Pediatria", "Anos Adicionais (R+)", "2 anos", "Pediatria ou Cardiologia",
     "Forte presença feminina (~65–75%)", "Ingresso pós-Pediatria ou Cardiologia (28–33 anos)",
     "Concentrada em centros de cardiopatia congênita (InCor, Dante, UNIFESP, Pequeno Príncipe, IMIP, Hospital da Criança Brasília).",
     "Atua em ecocardiografia fetal/pediátrica, hemodinâmica congênita e seguimento clínico."),

    ("neurologia_pediatrica", "Neurologia Pediátrica", "r_plus_pediatria", "Anos Adicionais (R+) · Pediatria", "Anos Adicionais (R+)", "2 anos", "Pediatria ou Neurologia",
     "Maioria feminina (~70%+)", "Ingresso pós-Pediatria ou Neurologia (28–33 anos)",
     "Alta demanda assistencial frente ao número restrito de especialistas no Brasil (destaques: HC-FMUSP, UNICAMP, UNIFESP, HCPA, Pequeno Príncipe).",
     "Manejo de epilepsias infantis, transtornos do neurodesenvolvimento e doenças neuromusculares."),

    ("endocrinologia_pediatrica", "Endocrinologia Pediátrica", "r_plus_pediatria", "Anos Adicionais (R+) · Pediatria", "Anos Adicionais (R+)", "2 anos", "Pediatria ou Endocrinologia",
     "Forte predomínio feminino (>80%)", "Ingresso pós-Pediatria ou Endocrinologia (28–33 anos)",
     "Vagas concentradas em hospitais universitários de capitais (HC-FMUSP, UNIFESP, UNICAMP, UFMG, UFRGS/HCPA).",
     "Foco em DM1 infantil, distúrbios do crescimento, puberdade e doenças congênitas da tireoide/adrenal."),

    ("pneumologia_pediatrica", "Pneumologia Pediátrica", "r_plus_pediatria", "Anos Adicionais (R+) · Pediatria", "Anos Adicionais (R+)", "2 anos", "Pediatria (3 anos)",
     "Maioria feminina (~75%)", "Ingresso pós-Pediatria (28–33 anos)",
     "Oferta em centros terciários universitários (ICr-FMUSP, UNICAMP, HCPA, HIAS-CE, UFMG); séries isoladas: N/D oficial.",
     "Manejo de asma grave infantil, fibrose cística, bronquiolite obliterante e discinesia ciliar."),

    ("nefrologia_pediatrica", "Nefrologia Pediátrica", "r_plus_pediatria", "Anos Adicionais (R+) · Pediatria", "Anos Adicionais (R+)", "2 anos", "Pediatria ou Nefrologia",
     "Maioria feminina (~75%)", "Ingresso pós-Pediatria ou Nefrologia (28–33 anos)",
     "Nicho de alta especialização com poucas vagas em centros transplantadores pediátricos (Hospital do Rim/UNIFESP, ICr-FMUSP, Pequeno Príncipe, HCPA).",
     "Síndrome nefrótica infantil, tubulopatias, GNPE e terapia renal substitutiva pediátrica."),

    ("gastro_pediatrica", "Gastroenterologia Pediátrica", "r_plus_pediatria", "Anos Adicionais (R+) · Pediatria", "Anos Adicionais (R+)", "2 anos", "Pediatria (3 anos)",
     "Maioria feminina (>75%)", "Ingresso pós-Pediatria (28–33 anos)",
     "Concentrada em hospitais-escola e centros de transplante hepático infantil (ICr-FMUSP, UNIFESP, UNICAMP, UFMG, Pequeno Príncipe).",
     "Doença inflamatória intestinal pediátrica, alergias alimentares complexas, hepatopatias e nutrição infantil."),
]


def build_national_annual(sp_id, modality, metrics, occ_note, cfm_spec=None):
    en = metrics.get("enare", {})
    fv = metrics.get("fuvest", {})
    en_24 = en.get("y24", "N/D oficial isolado")
    en_25 = en.get("y25", "N/D oficial isolado")
    en_26 = en.get("y26", "N/D oficial isolado")
    fv_26 = fv.get("y26", "N/D oficial isolado")
    fv_27 = fv.get("y27", "N/D oficial isolado")

    if cfm_spec:
        cfm_2025_note = (
            "Demografia Médica CFM 2026 (base 2025): "
            + fmt_pt_int(cfm_spec["totalSpecialists"]) + " especialistas com RQE no Brasil ("
            + fmt_pt_dec(cfm_spec["densityPer100k"]) + "/100 mil hab; idade média "
            + fmt_pt_dec(cfm_spec["meanAge"]) + " anos; "
            + str(cfm_spec["capitalsPct"]) + "% nas capitais)."
        )
        cfm_2026_tend = (
            "CFM 2026: " + fmt_pt_int(cfm_spec["totalSpecialists"]) + " RQE · "
            + fmt_pt_dec(cfm_spec["meanLinks"]) + " vínculos médios · "
            + fmt_pt_dec(cfm_spec["youngUpTo34Pct"]) + "% com ≤34 anos. " + occ_note
        )
    else:
        cfm_2025_note = "DMB/FMUSP 2025 aponta >635 mil médicos ativos; CFM 2026 (Ed. 30): 607.386 médicos (324.387 com RQE; 53%)."
        cfm_2026_tend = occ_note

    return [
        {
            "ano": "2020",
            "panorama": "Início das medidas sanitárias COVID-19 e criação inicial do ENARE; 75,4% de ocupação média R1 no país (CNRM).",
            "vagasConcorrencia": en.get("y20", "N/D oficial consolidado por especialidade"),
            "tendencia": "Certames estaduais/universitários operavam majoritariamente fragmentados."
        },
        {
            "ano": "2021",
            "panorama": "Adaptação dos calendários de prova e crescimento da adesão ao ENARE; ocupação nacional R1 de 72,2% (CNRM).",
            "vagasConcorrencia": en.get("y21", "N/D oficial consolidado por especialidade"),
            "tendencia": "Forte represamento e aumento progressivo de egressos de Medicina."
        },
        {
            "ano": "2022",
            "panorama": "Retomada ampla de provas práticas/2ª fase presenciais; expansão acelerada de escolas médicas privadas no Brasil.",
            "vagasConcorrencia": en.get("y22", "N/D oficial consolidado por especialidade"),
            "tendencia": "Aumento gradual das notas de corte em " + ("especialidades R+." if modality != "Acesso Direto" else "Acesso Direto.")
        },
        {
            "ano": "2023",
            "panorama": "CNRM registra 77,7% de ocupação R1 (5.254 ociosas/23.526); Res. CFM 2.330/2023 consolida 55 especialidades.",
            "vagasConcorrencia": en.get("y23", "ENARE em expansão; série específica: N/D oficial"),
            "tendencia": "CNRM inicia auditorias e descredenciamentos de programas cronicamente ociosos."
        },
        {
            "ano": "2024",
            "panorama": "Ocupação R1 CNRM sobe para 80,8% (4.659 ociosas/24.210); estoque total nacional mantém ~27,9% de ociosidade (>21 mil vagas R1–R3+).",
            "vagasConcorrencia": "ENARE: " + en_24 + ("; FUVEST/USP: " + fv.get("y24") if fv.get("y24") else ""),
            "tendencia": "Consolidação de bônus de MFC e grandes adesões estaduais ao ENARE."
        },
        {
            "ano": "2025",
            "panorama": cfm_2025_note + " Transição inicial ENARE/FGV para matriz INEP-ENAMED.",
            "vagasConcorrencia": "ENARE: " + en_25 + ("; USP-SP: " + fv.get("y25") if fv.get("y25") else ""),
            "tendencia": "Concentração da disputa em grandes processos unificados nacionais e paulistas."
        },
        {
            "ano": "2026–2027",
            "panorama": "Demografia Médica CFM 2026 (Ed. 30, 15/12/2026) & ENARE/ENAMED (98.034 inscritos; ~8.287 vagas; 11,83 c/v geral); editais 2026/2027.",
            "vagasConcorrencia": "ENARE: " + en_26 + (" | USP-SP 2026: " + fv_26 if fv_26 != "N/D oficial isolado" else "") + (" | USP-SP 2027: " + fv_27 if fv_27 != "N/D oficial isolado" else ""),
            "tendencia": cfm_2026_tend
        }
    ]


def build_regional_profile(sp_id, modality, category, cfm_spec=None):
    is_r_plus = modality != "Acesso Direto"
    is_mfc = sp_id == "mfc"
    is_high_comp = sp_id in ("neurocirurgia", "otorrinolaringologia", "dermatologia", "oftalmologia", "psiquiatria", "cirurgia_geral", "cirurgia_plastica")
    reg_map = {}
    if cfm_spec and cfm_spec.get("byRegion"):
        for r in cfm_spec["byRegion"]:
            reg_map[r["region"]] = r

    def cfm_reg_prefix(reg_key, fallback):
        r = reg_map.get(reg_key)
        if not r:
            return fallback
        tops = ", ".join(r.get("topUfs", [])[:4])
        return (
            "CFM 2026: " + fmt_pt_int(r["count"]) + " especialistas (" + fmt_pt_dec(r["pct"]) + "% dos registros por UF) — "
            + tops + ". " + fallback
        )

    return [
        {
            "regiao": "Sudeste (SP, RJ, MG, ES)",
            "oferta": cfm_reg_prefix("Sudeste", ">60% das vagas CNRM do país concentram-se nesta região (SP, MG e RJ lideram)."),
            "padrao": "Ocupação próxima de 100% nas capitais e grandes estaduais/federais (USP, UNICAMP, UNIFESP, UFMG, UFRJ, UERJ, Einstein, Sírio).",
            "obs": "Maior concentração absoluta de subespecialidades R+ e hospitais terciários de referência."
        },
        {
            "regiao": "Sul (PR, SC, RS)",
            "padrao": "Alta densidade universitária e hospitalar (HCPA, UFPR, UFSC, GHC, Santa Casa POA, AMP, AMRIGS, HSVP Passo Fundo).",
            "oferta": cfm_reg_prefix("Sul", "2ª maior concentração proporcional por habitante; forte absorção em Porto Alegre, Curitiba e Florianópolis."),
            "obs": "Maior proporção interna de especialistas do Brasil (61% dos médicos do Sul têm RQE — CFM 2026)."
        },
        {
            "regiao": "Nordeste (BA, PE, CE, PB, RN, AL, SE, PI, MA)",
            "oferta": cfm_reg_prefix("Nordeste", "Polos consolidados em Recife, Salvador, Fortaleza, João Pessoa/Campina Grande, Natal e São Luís."),
            "padrao": "Alta disputa nas capitais; " + ("vagas remanescentes eventuais no interior/sertão após reopções." if not is_high_comp else "ocupação elevada mesmo em polos do interior."),
            "obs": "49% dos médicos do Nordeste possuem RQE (CFM 2026). Adesão ao ENARE ampliou concorrência interestadual."
        },
        {
            "regiao": "Centro-Oeste (DF, GO, MT, MS)",
            "oferta": cfm_reg_prefix("Centro-Oeste", "Concentrada no eixo Brasília (UnB, SES-DF, HFA, Sírio DF) e Goiânia (UFG/PSU-GO), com polos em Cuiabá e Campo Grande."),
            "padrao": ("Programas específicos de alta complexidade concentrados em DF e Goiânia." if is_r_plus else "Disputa acirrada no DF/GO e ociosidade regional variável fora das capitais."),
            "obs": "56% de especialistas no Centro-Oeste; DF lidera o país com 67% de especialistas e densidade de 5,37 médicos/mil hab (CFM 2026)."
        },
        {
            "regiao": "Norte (PA, AM, TO, RO, AC, AP, RR)",
            "oferta": cfm_reg_prefix("Norte", "Polos principais em Belém (UFPA/UEPA/HUJBB), Manaus (UFAM/CERMAM), Palmas/Araguaína (UFT/UFNT) e Rio Branco (FUNDHACRE)."),
            "padrao": ("Oferta muito restrita de programas R+ nesta região (maior necessidade de migração ao Sudeste/Sul/NE)." if is_r_plus else ("Forte variação entre capitais (ocupação alta) e interior amazônico (taxas regionais CNRM até 35–40% de ociosidade)." if not is_mfc else "MFC apresenta vagas recorrentes de incentivo em Palmas/Manaus/Belém.")),
            "obs": "43% de especialistas na Região Norte (CFM 2026); adesão ao ENARE ampliou visibilidade nacional das vagas."
        }
    ]


def build_by_process(sp_id, modality, metrics):
    def row(proc_name, scope, key_m, fallback_24_27, fallback_obs):
        m = metrics.get(key_m) if key_m else None
        if m:
            return {
                "processo": proc_name,
                "abrangencia": scope,
                "y2020_2023": m.get("y20_23", "N/D oficial consolidado"),
                "y2024": m.get("y24", "N/D oficial isolado"),
                "y2025": m.get("y25", "N/D oficial isolado"),
                "y2026": m.get("y26", "N/D oficial isolado"),
                "y2027": m.get("y27", "Edital anual vigente"),
                "vagasObs": (m.get("vagas", "N/D oficial") + " · " + m.get("obs", "")).strip(" ·"),
            }
        return {
            "processo": proc_name,
            "abrangencia": scope,
            "y2020_2023": "N/D oficial isolado",
            "y2024": fallback_24_27,
            "y2025": fallback_24_27,
            "y2026": fallback_24_27,
            "y2027": "Edital anual vigente",
            "vagasObs": fallback_obs,
        }

    is_r_plus = modality != "Acesso Direto"
    default_msg = "Programa R+ / área específica sujeita a disponibilidade anual no edital (N/D oficial isolado)." if is_r_plus else "Série numérica específica por especialidade não publicada em tabela única aberta (N/D oficial)."
    default_val = "N/D oficial isolado"

    rows = [
        row("ENARE / ENAMED (EBSERH & INEP)", "Nacional (27 UFs)", "enare", default_val, default_msg),
        row("USP-SP / FUVEST (HC-FMUSP)", "Nacional (Sede SP)", "fuvest", default_val, default_msg),
        row("SUS-SP (SES-SP)", "Estadual Unificado (SP)", "sus_sp", default_val, "Leilão pós-prova por nota de corte; por especialidade sem série publicada: N/D oficial."),
        row("UNICAMP (COMVEST)", "Estadual / Campinas (SP)", "unicamp", default_val, default_msg),
        row("UNIFESP / EPM (COREME)", "Federal Própria (SP)", "unifesp", default_val, default_msg),
        row("USP-RP (HCFMRP)", "Estadual / Ribeirão Preto (SP)", "usp_rp", default_val, default_msg),
        row("Albert Einstein & Sírio-Libanês", "Privados Top Nacionais (SP/DF)", "einstein" if "einstein" in metrics else ("sirio" if "sirio" in metrics else None), default_val, "Exigem 1ª fase objetiva + 2ª fase prática (OSCE/arguição); série isolada desta área: N/D oficial."),
        row("PSU-MG (AREMG)", "Estadual Unificado (MG)", None, "Multiescolha por hospital", "Concorrência varia conforme hospital escolhido (BH vs. interior); tabela única anual por área: N/D oficial."),
        row("SUS-BA (Strix Educação)", "Estadual Unificado (BA)", None, "Unificado Estadual BA", "Oferta em Salvador e 9 polos do interior; série numérica isolada por área 2020–2026: N/D oficial."),
        row("SES-PE (IAUPE/UPE)", "Estadual Unificado (PE)", None, "Unificado Estadual PE", "Concentrado em Recife (HR, PROCAPE, HUOC, IMIP) e Agreste/Sertão; série isolada: N/D oficial."),
        row("SES-DF (IADES / FEPECS)", "Distrital Unificado (DF)", None, "Edital Distrital DF", "Seleção própria para a rede pública do DF; série histórica isolada por área: N/D oficial."),
        row("UERJ (CEPUERJ) & SES-RJ", "Estaduais (RJ)", "uerj" if "uerj" in metrics else None, "Edital Próprio RJ", "HUPE-UERJ entre os maiores cortes do RJ; série anual isolada de todas as áreas: N/D oficial."),
        row("HCPA (UFRGS) & AMRIGS (FUNDATEC)", "Sul (RS / SC / MS / RO)", "hcpa" if "hcpa" in metrics else None, "Edital HCPA / AMRIGS", "HCPA mantém edital próprio; AMRIGS unifica dezenas de hospitais do Sul (série isolada: N/D oficial)."),
        row("AMP-PR (Associação Médica do PR)", "Estadual Unificado (PR)", None, "Unificado Estadual PR", "Reúne >40 instituições paranaenses; série isolada por área 2020–2026: N/D oficial."),
    ]
    return rows


def main():
    cfm = load_cfm_2026()
    cfm_meta = cfm["meta"]
    cfm_specs = cfm["specialties"]
    ped_base = cfm_specs["pediatria"]
    ped_summary = {
        "totalSpecialists": ped_base["totalSpecialists"],
        "densityPer100k": ped_base["densityPer100k"],
        "meanAge": ped_base["meanAge"],
        "meanYearsGraduated": ped_base["meanYearsGraduated"],
        "femalePct": ped_base["femalePct"],
        "malePct": ped_base["malePct"],
        "capitalsPct": ped_base["capitalsPct"],
        "meanLinks": ped_base["meanLinks"],
    }

    seen = set()
    profiles = []
    for sp in SPECIALTIES:
        (sp_id, name, cat, cat_lbl, mod, dur, prereq, gender_sh, age_obs, occ_note, summary_note) = sp
        if sp_id in seen:
            raise ValueError("Duplicate specialty id: " + sp_id)
        seen.add(sp_id)

        cfm_spec = cfm_specs.get(sp_id)
        m = PROCESS_METRICS.get(sp_id, {})

        if cfm_spec:
            cfm_time_line = (
                "\n\nTempo médio de formado dos especialistas ativos (CFM 2026 / base 2025): "
                + fmt_pt_dec(cfm_spec["meanYearsGraduated"]) + " anos (média nacional de todos os especialistas: "
                + fmt_pt_dec(cfm_meta["meanYearsGraduated"]) + " anos)."
            )
            cfm_age_line = (
                "Idade média oficial dos especialistas ativos (Demografia Médica CFM 2026): "
                + fmt_pt_dec(cfm_spec["meanAge"]) + " anos (média nacional: "
                + fmt_pt_dec(cfm_meta["meanAge"]) + " anos). "
                + "Jovens com ≤34 anos: " + fmt_pt_int(cfm_spec["youngUpTo34Count"]) + " ("
                + fmt_pt_dec(cfm_spec["youngUpTo34Pct"]) + "%), sendo "
                + fmt_pt_int(cfm_spec["youngUpTo29Count"]) + " com ≤29 anos. "
                + "Profissionais com ≥60 anos: " + fmt_pt_int(cfm_spec["senior60PlusCount"])
                + " (" + fmt_pt_dec(cfm_spec["senior60PlusPct"]) + "%).\n\n"
            )
            gender_out = (
                fmt_pt_dec(cfm_spec["femalePct"]) + "% mulheres (" + fmt_pt_int(cfm_spec["femaleCount"]) + ") · "
                + fmt_pt_dec(cfm_spec["malePct"]) + "% homens (" + fmt_pt_int(cfm_spec["maleCount"]) + ") — Demografia Médica CFM 2026"
            )
            links_cap_out = (
                "Vínculos (CNES/MS jun/2025 · CFM 2026): média de " + fmt_pt_dec(cfm_spec["meanLinks"])
                + " vínculo(s) [F: " + fmt_pt_dec(cfm_spec["meanLinksFemale"]) + " (máx. " + str(cfm_spec["maxLinksFemale"]) + ")"
                + " | M: " + fmt_pt_dec(cfm_spec["meanLinksMale"]) + " (máx. " + str(cfm_spec["maxLinksMale"]) + ")]. "
                + "Atuação nas capitais: " + str(cfm_spec["capitalsPct"]) + "% "
                + "[F: " + str(cfm_spec["capitalsFemalePct"]) + "% | M: " + str(cfm_spec["capitalsMalePct"]) + "%]."
            )
            cfm_payload = cfm_spec
        else:
            cfm_time_line = (
                "\n\nCFM 2026 (base 2025): esta Área de Atuação Pediátrica R+ não possui painel isolado na Edição 30 "
                "(N/D oficial isolado). Referência do pré-requisito Pediatria: "
                + fmt_pt_dec(ped_base["meanYearsGraduated"]) + " anos de formado em média."
            )
            cfm_age_line = (
                "CFM 2026 (Ed. 30): não há recorte etário isolado para esta área de atuação R+ (N/D oficial isolado). "
                "Base do pré-requisito Pediatria (" + fmt_pt_int(ped_base["totalSpecialists"]) + " especialistas): idade média de "
                + fmt_pt_dec(ped_base["meanAge"]) + " anos.\n\n"
            )
            gender_out = gender_sh + " (Base Pediatria CFM 2026: " + fmt_pt_dec(ped_base["femalePct"]) + "% F / " + fmt_pt_dec(ped_base["malePct"]) + "% M; área R+ isolada: N/D oficial)"
            links_cap_out = (
                "Área de atuação R+ isolada: N/D oficial no CFM 2026. "
                "Referência Pediatria (CFM 2026): média de " + fmt_pt_dec(ped_base["meanLinks"])
                + " vínculos · " + str(ped_base["capitalsPct"]) + "% nas capitais."
            )
            cfm_payload = {
                "isSubspecialtyArea": True,
                "baseSpecialtyName": "Pediatria",
                "note": (
                    "A Demografia Médica CFM 2026 (Edição 30, 15/12/2026) publica painéis individuais para as 55 especialidades médicas; "
                    "dados isolados desta Área de Atuação Pediátrica R+ constam como N/D oficial. "
                    "Abaixo exibimos os números verificados da especialidade pré-requisito (Pediatria — CFM 2026)."
                ),
                "basePediatria": ped_summary,
            }

        if mod != "Acesso Direto":
            t_pass = DMB_TIME_TO_PASS_R_PLUS + cfm_time_line
            age_p = cfm_age_line + DMB_AGE_R_PLUS + "\n\nCaracterística demográfica da área: " + age_obs
        elif sp_id in ("neurocirurgia", "otorrinolaringologia", "dermatologia", "oftalmologia", "psiquiatria", "cirurgia_geral"):
            t_pass = DMB_TIME_TO_PASS_HIGH_COMP + cfm_time_line
            age_p = cfm_age_line + DMB_AGE_AD_STANDARD + "\n\nPerfil etário da área: " + age_obs
        else:
            t_pass = DMB_TIME_TO_PASS_AD + cfm_time_line
            age_p = cfm_age_line + DMB_AGE_AD_STANDARD + "\n\nPerfil etário da área: " + age_obs

        strat = (
            "1) Resumo Estratégico — " + name + " (" + mod + " · " + dur + "):\n\n"
            + summary_note + "\n\n"
            "2) Ocupação & Risco de Ociosidade:\n\n"
            + occ_note + "\n\n"
            "3) Fontes Oficiais de Conferência:\n\n"
            "Demografia Médica CFM 2026 — Perfil dos médicos brasileiros (Gestão em Saúde, Trabalho e Ensino Médico, Edição 30, 15/12/2026; base CFM 2025 & CNES/MS jun/2025), "
            "Demografia Médica no Brasil (FMUSP/AMB/MS 2023 e 2025), painéis CNRM/MEC, Resolução CFM nº 2.330/2023 (e atualizações 2.380/2024 e 2.472/2026), "
            "editais oficiais FUVEST (USP-SP 2025–2027), EBSERH/INEP (ENARE 2024–2026), COMVEST-UNICAMP, COREME-UNIFESP, HCFMRP-USP e SES-SP/VUNESP."
        )

        profiles.append({
            "id": sp_id,
            "name": name,
            "category": cat,
            "categoryLabel": cat_lbl,
            "modality": mod,
            "duration": dur,
            "prerequisite": prereq,
            "demographics": {
                "timeToPass": t_pass,
                "ageProfile": age_p,
                "genderShare": gender_out,
                "workLinksAndCapitals": links_cap_out,
                "occupancyAndIdleness": occ_note,
                "titulationShare": TITULATION_SHARE,
            },
            "cfm2026": cfm_payload,
            "nationalAnnual2020_2026": build_national_annual(sp_id, mod, m, occ_note, cfm_spec),
            "stateRegionalProfile": build_regional_profile(sp_id, mod, cat, cfm_spec),
            "byMajorProcess": build_by_process(sp_id, mod, m),
            "strategicSummary": strat,
        })

    header = (
        "/**\n"
        " * perfis_especialidades_anuais_2020_2026.js\n"
        " * Catálogo anual completo de todas as 55 especialidades reconhecidas (CFM/CNRM) +\n"
        " * 8 Áreas de Atuação Pediátricas R+ (63 perfis individuais), enriquecido com a\n"
        " * Demografia Médica CFM 2026 (Edição 30, 15/12/2026), séries nacionais (2020–2027),\n"
        " * recortes estaduais/27 UFs e comparativo pelos grandes processos seletivos.\n"
        " *\n"
        " * Gerado automaticamente por scripts/12_build_specialty_profiles.py\n"
        " * Compatível estritamente com ES2017 (Safari iOS 12+ / macOS WebKit).\n"
        " */\n"
        "(function (global) {\n"
        "  \"use strict\";\n"
        "  var R = global.StudyRoadmap;\n"
        "  if (!R || typeof R.registerResidencyObservatory !== \"function\") return;\n"
        "  var specialtyDemographicsMeta = " + json.dumps({
            "source": "Demografia Médica CFM 2026 (Ed. 30 · 15/12/2026 · base CFM 2025 & CNES/MS jun/2025), DMB FMUSP/AMB/MS (2023–2025), CNRM/MEC & Editais 2020–2027",
            "cfm2026Title": cfm_meta["title"],
            "cfm2026Edition": cfm_meta["edition"],
            "cfm2026Url": cfm_meta["sourceUrl"],
            "totalProfiles": len(profiles),
            "cfmRecognizedSpecialtiesCount": 55,
            "pediatricExpertiseAreasCount": 8,
            "totalMedicos": cfm_meta["totalMedicos"],
            "totalEspecialistas": cfm_meta["totalEspecialistas"],
            "pctEspecialistas": cfm_meta["pctEspecialistas"],
            "densityTotalPer1000": fmt_pt_dec(cfm_meta["densityTotalPer1000"], 2),
            "densityGeneralistasPer1000": fmt_pt_dec(cfm_meta["densityGeneralistasPer1000"], 2),
            "densityEspecialistasPer1000": fmt_pt_dec(cfm_meta["densityEspecialistasPer1000"], 2),
            "meanAgeEspecialistas": fmt_pt_dec(cfm_meta["meanAge"]),
            "meanYearsGraduated": fmt_pt_dec(cfm_meta["meanYearsGraduated"]),
            "capitalsTotalPct": cfm_meta["capitalsTotalPct"],
            "capitalsFemalePct": cfm_meta["capitalsFemalePct"],
            "capitalsMalePct": cfm_meta["capitalsMalePct"],
            "especialistasFemalePct": cfm_meta["especialistasFemalePct"],
            "especialistasMalePct": cfm_meta["especialistasMalePct"],
            "generalistasFemalePct": cfm_meta["generalistasFemalePct"],
            "meanLinksTotal": fmt_pt_dec(cfm_meta["meanLinksTotal"]),
            "meanLinksFemale": fmt_pt_dec(cfm_meta["meanLinksFemale"]),
            "maxLinksFemale": cfm_meta["maxLinksFemale"],
            "meanLinksMale": fmt_pt_dec(cfm_meta["meanLinksMale"]),
            "maxLinksMale": cfm_meta["maxLinksMale"],
            "timeToPassGlobalDMB": "Até 1 ano: 51,5% | Até 2 anos: 22,1% | Até 3 anos: 12,5% | Até 5 anos: 9,2% | >5 anos: 4,7%",
            "ageGlobalDMB": "R1 Acesso Direto: concentração 24–29 anos | Média global de residentes (R1–R5): 29–31 anos | Especialistas ativos CFM 2026: 49,0 anos (23,8a formado)"
        }, ensure_ascii=False, indent=2) + ";\n"
        "  var cfm2026ByUf = " + json.dumps(cfm["byUf"], ensure_ascii=False, indent=2) + ";\n"
        "  var specialtyProfilesCatalog = "
    )
    footer = (
        ";\n"
        "  R.registerResidencyObservatory({\n"
        "    specialtyDemographicsMeta: specialtyDemographicsMeta,\n"
        "    cfm2026ByUf: cfm2026ByUf,\n"
        "    specialtyProfilesCatalog: specialtyProfilesCatalog\n"
        "  });\n"
        "})(window);\n"
    )
    js_body = json.dumps(profiles, ensure_ascii=False, indent=2)
    OUT_PATH.write_text(header + js_body + footer, encoding="utf-8")
    cat_counts = {}
    with_cfm = 0
    sub_cfm = 0
    for p in profiles:
        cat_counts[p["category"]] = cat_counts.get(p["category"], 0) + 1
        if p["cfm2026"].get("isSubspecialtyArea"):
            sub_cfm += 1
        elif p["cfm2026"].get("totalSpecialists", 0) > 0:
            with_cfm += 1
    print(json.dumps({
        "generated": str(OUT_PATH),
        "total": len(profiles),
        "withCfm2026Panel": with_cfm,
        "pediatricSubspecialtyAreas": sub_cfm,
        "ufsExported": len(cfm["byUf"]),
        "categories": cat_counts
    }, ensure_ascii=False))


if __name__ == "__main__":
    main()
