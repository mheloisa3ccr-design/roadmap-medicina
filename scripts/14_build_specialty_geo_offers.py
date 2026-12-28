#!/usr/bin/env python3
"""
14_build_specialty_geo_offers.py
Gera o módulo OCP `data/modules/ofertas_geograficas_especialidades.js` com:
  1) Painel oficial CNRM/MEC por UF (27 estados + DF): programas, vagas autorizadas,
     vagas ocupadas (matriculados somando todas as residências do estado) e taxa de ocupação.
  2) Mapa geográfico de ofertas por especialidade (63 áreas: 55 CFM + 8 Áreas Pediátricas R+)
     vinculado diretamente aos pins do Mapa Interativo BR, indicando explicitamente:
     - vagas do edital vigente (2026/2027), OU
     - referência do edital anterior (2025/2026) quando o ciclo novo ainda não foi aberto, OU
     - "N/D oficial" quando o programa é credenciado mas não divulga quadro isolado aberto.
  3) Análise proporcional pré-calculada por especialidade:
     - processos mais concorridos vs menos concorridos (entre séries oficiais publicadas),
     - soma de vagas por UF (processos somados separadamente),
     - proporção de vagas da área na UF vs matriculados CNRM da UF vs especialistas CFM 2026.

Compatível estritamente com ES2017 (Safari iOS 12+ / macOS WebKit).
"""

import importlib.util
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MAP_JS_PATH = ROOT / "data" / "modules" / "mapa_brasil_editais_residencia.js"
CFM_JSON_PATH = ROOT / "data" / "extracted" / "cfm_demografia_2026.json"
BUILD_SPEC_PATH = ROOT / "scripts" / "12_build_specialty_profiles.py"
OUT_PATH = ROOT / "data" / "modules" / "ofertas_geograficas_especialidades.js"

# Dados oficiais consolidados do Painel CNRM/MEC (80.803 autorizadas / 58.545 ocupadas = 72,5%)
CNRM_UF_RAW = [
    ("AC", "Acre", "Norte", 19, 212, 140, 66.0, 5),
    ("AL", "Alagoas", "Nordeste", 136, 887, 620, 69.9, 23),
    ("AM", "Amazonas", "Norte", 80, 734, 517, 70.4, 20),
    ("AP", "Amapá", "Norte", 17, 146, 79, 54.1, 3),
    ("BA", "Bahia", "Nordeste", 381, 3962, 2665, 67.3, 82),
    ("CE", "Ceará", "Nordeste", 282, 2710, 1870, 69.0, 37),
    ("DF", "Distrito Federal", "Centro-Oeste", 234, 2309, 1886, 81.7, 28),
    ("ES", "Espírito Santo", "Sudeste", 205, 1813, 1043, 57.5, 31),
    ("GO", "Goiás", "Centro-Oeste", 241, 1833, 1381, 75.3, 51),
    ("MA", "Maranhão", "Nordeste", 85, 767, 460, 60.0, 20),
    ("MG", "Minas Gerais", "Sudeste", 1041, 8829, 6546, 74.1, 153),
    ("MS", "Mato Grosso do Sul", "Centro-Oeste", 93, 900, 689, 76.6, 16),
    ("MT", "Mato Grosso", "Centro-Oeste", 108, 835, 493, 59.0, 29),
    ("PA", "Pará", "Norte", 142, 1235, 851, 68.9, 22),
    ("PB", "Paraíba", "Nordeste", 139, 1331, 1002, 75.3, 24),
    ("PE", "Pernambuco", "Nordeste", 373, 3465, 2606, 75.2, 54),
    ("PI", "Piauí", "Nordeste", 74, 551, 397, 72.1, 16),
    ("PR", "Paraná", "Sul", 633, 5696, 3958, 69.5, 92),
    ("RJ", "Rio de Janeiro", "Sudeste", 896, 8011, 6206, 77.5, 124),
    ("RN", "Rio Grande do Norte", "Nordeste", 72, 722, 537, 74.4, 16),
    ("RO", "Rondônia", "Norte", 37, 308, 221, 71.8, 14),
    ("RR", "Roraima", "Norte", 13, 120, 73, 60.8, 3),
    ("RS", "Rio Grande do Sul", "Sul", 618, 5307, 3913, 73.7, 61),
    ("SC", "Santa Catarina", "Sul", 309, 2776, 1845, 66.5, 61),
    ("SE", "Sergipe", "Nordeste", 61, 556, 441, 79.3, 9),
    ("SP", "São Paulo", "Sudeste", 2066, 24386, 17856, 73.2, 234),
    ("TO", "Tocantins", "Norte", 57, 402, 250, 62.2, 11),
]

# Mapeamento de chave de processo (PROCESS_METRICS) -> pin principal do mapa
PROC_KEY_TO_PIN = {
    "fuvest": "pin_usp_sp",
    "sus_sp": "pin_sus_sp",
    "unicamp": "pin_unicamp",
    "unifesp": "pin_unifesp",
    "usp_rp": "pin_usp_rp",
    "einstein": "pin_einstein",
    "sirio": "pin_sirio_sp",
    "uerj": "pin_uerj",
    "hcpa": "pin_hcpa",
}

# Ofertas verificadas por especialidade (editais 2026/2027 e ref. edital anterior 2025/2026)
# Tupla: (pin_id, vagas_int_or_None, edital_ref, is_prior_year_ref, concorrencia_str, conc_num_or_None, inscritos_or_None, note)
CURATED_OFFERS = {
    "neurocirurgia": [
        ("pin_usp_sp", 6, "Edital 2026/2027", False, "47,50 c/v (2027) · 50,50 c/v (2026)", 47.5, 285, "HC-FMUSP · 6 vagas anuais no Acesso Direto"),
        ("pin_sus_sp", 8, "Ref. edital anterior (2025/2026)", True, "46,11–56+ c/v (ref. 2025/2026)", 46.11, 372, "Rede estadual paulista (Mandaqui, Heliópolis, Sorocaba e polos SUS-SP)"),
        ("pin_unifesp", 3, "Ref. edital anterior (2025/2026)", True, "68–72,3 c/v (ref. 2025/2026)", 71.0, 213, "Escola Paulista de Medicina / Hospital São Paulo"),
        ("pin_unicamp", 3, "Edital 2026", False, "56,00 c/v (2026) · 48,33 c/v (2025)", 56.0, 168, "FCM-UNICAMP · maior c/v isolada do processo em 2026"),
        ("pin_usp_rp", 3, "Edital 2026", False, "45,67 c/v (2026)", 45.67, 137, "HCFMRP-USP · 137 inscritos para 3 vagas em 2026"),
        ("pin_iamspe", 2, "Ref. edital anterior (2025/2026)", True, ">100 c/v (ref. 2025/2026)", 100.0, None, "HSPE São Paulo · entre as maiores c/v do país"),
        ("pin_unesp", 2, "Ref. edital anterior (2025/2026)", True, ">87 c/v (ref. 2025/2026)", 87.0, None, "FMB-UNESP Botucatu · altíssima disputa no interior paulista"),
        ("pin_famerp", 3, "Ref. edital anterior (2025/2026)", True, "~30 c/v (ref. 2025/2026)", 30.0, None, "Hospital de Base de São José do Rio Preto"),
        ("pin_santacasa_sp", 3, "Ref. edital anterior (2025/2026)", True, "Alta disputa (N/D c/v aberto)", None, None, "Irmandade da Santa Casa de Misericórdia de São Paulo"),
        ("pin_psumg_bh", 8, "Ref. edital anterior (2025/2026)", True, "Multiescolha por hospital (BH/interior)", None, None, "Consórcio PSU-MG / AREMG (BH, Pouso Alegre e polos mineiros)"),
        ("pin_enare_ufmg", None, "Ref. CNRM/ENARE (vagas no pool nacional)", True, "~30,5–32,4 c/v (pool ENARE)", None, None, "HC-UFMG via ENARE (37 vagas nacionais no pool ENARE)"),
        ("pin_amp_pr", 8, "Ref. edital anterior (2025/2026)", True, "~36 c/v (ref. 2025/2026)", 36.0, None, "Consórcio AMP-PR reunindo hospitais de Curitiba e interior paranaense"),
        ("pin_chc_ufpr", None, "Ref. CNRM/ENARE (vagas no pool nacional)", True, "~30,5–32,4 c/v (pool ENARE)", None, None, "CHC-UFPR Curitiba via seleção unificada nacional ENARE"),
        ("pin_sus_ba", 4, "Ref. edital anterior (2025/2026)", True, "Unificado SUS-BA / ENARE (N/D isolado)", None, None, "Salvador: HGRS, Hospital São Rafael e Hospital do Subúrbio (~6v no estado)"),
        ("pin_susba_feira_ba", 1, "Ref. edital anterior (2025/2026)", True, "Unificado SUS-BA / ENARE (N/D isolado)", None, None, "Hospital Geral Clériston Andrade (HGCA) — Feira de Santana"),
        ("pin_susba_conquista_ba", 1, "Ref. edital anterior (2025/2026)", True, "Unificado SUS-BA / ENARE (N/D isolado)", None, None, "Complexo Hospitalar de Vitória da Conquista"),
        ("pin_ses_pe", 5, "Ref. edital anterior (2025/2026)", True, "~14–15 c/v (ref. 2025/2026)", 14.5, None, "Hospital da Restauração (HR) e rede SES-PE/IAUPE em Recife"),
        ("pin_ufpe_recife_pe", None, "Ref. CNRM/ENARE (vagas N/D isolado)", True, "Consultar edital vigente", None, None, "HC-UFPE / rede universitária do Recife"),
        ("pin_surce_ce", 4, "Ref. edital anterior (2025/2026)", True, "~30,5–32,4 c/v (via ENARE/ESP-CE)", None, None, "HGF e Instituto Dr. José Frota (IJF) em Fortaleza (4–5 vagas ref.)"),
        ("pin_ses_df", 3, "Ref. edital anterior (2025/2026)", True, "~24 c/v (ref. 2025/2026)", 24.0, None, "Rede pública SES-DF / Hospital de Base do DF (IADES)"),
        ("pin_uerj", 2, "Ref. edital anterior (2025/2026)", True, "47–84 c/v (ref. 2025/2026)", 55.0, None, "HUPE-UERJ / CEPUERJ no Rio de Janeiro"),
        ("pin_ufrj", 1, "Ref. edital anterior (2025/2026)", True, "Alta seletividade (corte >92%)", None, None, "HUCFF-UFRJ — 1 vaga anual de Acesso Direto"),
        ("pin_hcpa", 1, "Ref. edital anterior (2025/2026)", True, "50–57 c/v (ref. 2025/2026)", 53.5, None, "Hospital de Clínicas de Porto Alegre (FundMed)"),
        ("pin_ufrn_rn", 1, "Ref. edital anterior (2025/2026)", True, "~30,5–32,4 c/v (ENARE)", None, None, "HUOL-UFRN Natal — referência neurocirúrgica do RN"),
        ("pin_ufpb_pb", None, "Ref. CNRM/edital (vagas N/D oficial)", True, "Consultar edital HULW/SMS-JP", None, None, "João Pessoa — rede HULW-UFPB / SMS-JP"),
        ("pin_hcufg_go", None, "Ref. CNRM/ENARE (vagas no pool nacional)", True, "~30,5–32,4 c/v (ENARE)", None, None, "HC-UFG Goiânia — polo de referência do Centro-Oeste"),
        ("pin_ufpa_pa", None, "Ref. CNRM/ENARE (vagas no pool nacional)", True, "~30,5–32,4 c/v (ENARE)", None, None, "Belém — polo universitário/estadual do Pará"),
        ("pin_cermam_am", None, "Ref. CNRM/edital (vagas N/D oficial)", True, "Consultar edital CERMAM/HUGV", None, None, "Manaus — referência neurocirúrgica da Região Norte"),
    ],
    "clinica_medica": [
        ("pin_usp_sp", 57, "Edital 2026", False, "20,91 c/v (2026) · 19,81 c/v (2025)", 20.91, 1192, "HC-FMUSP · principal porta clínica de SP"),
        ("pin_sus_sp", 300, "Ref. edital anterior (2025/2026)", True, "~12–14 c/v (ref. 2026)", 13.0, None, "Maior oferta estadual conjunta de Clínica Médica (~300+ vagas)"),
        ("pin_unifesp", 52, "Edital 2026", False, "17,40 c/v (2026) · 18,54 c/v (2025)", 17.4, 905, "EPM/UNIFESP · 905 inscritos para 52 vagas em 2026"),
        ("pin_unicamp", 37, "Edital 2026", False, "15,54 c/v (2026) · 18,11 c/v (2025)", 15.54, 575, "FCM-UNICAMP Campinas · ampliação para 37 vagas"),
        ("pin_usp_rp", 34, "Edital 2026", False, "15,00 c/v (2026) · 14,36 c/v (2025)", 15.0, 510, "HCFMRP-USP Ribeirão Preto"),
        ("pin_einstein", None, "Ref. edital anterior (2025/2026)", True, "~55–60+ c/v (ref. 2025/2026)", 57.5, None, "Hospital Israelita Albert Einstein (1ª fase + OSCE)"),
        ("pin_uerj", None, "Ref. edital anterior (2025/2026)", True, "~30+ c/v (ref. 2025/2026)", 30.0, None, "HUPE-UERJ · maior procura pública do RJ"),
        ("pin_hcpa", None, "Ref. edital anterior (2025/2026)", True, "~16–18 c/v (ref. 2025/2026)", 17.0, None, "HCPA/UFRGS Porto Alegre"),
    ],
    "otorrinolaringologia": [
        ("pin_usp_sp", 6, "Edital 2026/2027", False, "55,17 c/v (2027) · 70,75 c/v (2026)", 55.17, 331, "HC-FMUSP · pico histórico de 70,75 c/v em 2026"),
        ("pin_sus_sp", 14, "Ref. edital anterior (2025/2026)", True, "61,64 c/v (2026) · 57,93 c/v (2025)", 61.64, 811, "Especialidade mais concorrida do SUS-SP"),
        ("pin_unicamp", 5, "Edital 2026", False, "52,00 c/v (2026) · 40,50 c/v (2025)", 52.0, 260, "FCM-UNICAMP Campinas"),
        ("pin_unifesp", 6, "Edital 2026", False, "43,30 c/v (2026)", 43.3, 260, "EPM/UNIFESP São Paulo"),
    ],
    "dermatologia": [
        ("pin_usp_sp", 12, "Edital 2026/2027", False, "46,25 c/v (2027) · 48,60 c/v (2026)", 46.25, 555, "HC-FMUSP · acima de 45 c/v em todos os ciclos recentes"),
        ("pin_unicamp", 5, "Edital 2026", False, "48,80 c/v (2026) · 54,20 c/v (2025)", 48.8, 244, "FCM-UNICAMP · lidera disputa clínica na instituição"),
        ("pin_unifesp", 8, "Edital 2026", False, "46,25 c/v (2026) · 47,50 c/v (2025)", 46.25, 370, "EPM/UNIFESP São Paulo"),
        ("pin_usp_rp", 6, "Edital 2026", False, "34,67 c/v (2026) · 34,17 c/v (2025)", 34.67, 208, "HCFMRP-USP Ribeirão Preto"),
    ],
    "oftalmologia": [
        ("pin_usp_sp", 14, "Edital 2026/2027", False, "36,21 c/v (2027) · 37,08 c/v (2026)", 36.21, 507, "HC-FMUSP São Paulo"),
        ("pin_sus_sp", 20, "Ref. edital anterior (2025/2026)", True, "49,95 c/v (2026) · 48,05 c/v (2025)", 49.95, 961, "2ª maior disputa do SUS-SP em 2026"),
        ("pin_unicamp", 10, "Edital 2026", False, "31,50 c/v (2026) · 25,00 c/v (2025)", 31.5, 315, "FCM-UNICAMP Campinas"),
        ("pin_unifesp", None, "Ref. edital anterior (2025/2026)", True, "~36–37 c/v (ref. 2026)", 36.5, None, "EPM/UNIFESP · referência nacional em oftalmologia"),
    ],
    "psiquiatria": [
        ("pin_usp_sp", 20, "Edital 2026/2027", False, "36,25 c/v (2027) · 40,61 c/v (2026)", 36.25, 725, "IPq-FMUSP São Paulo"),
        ("pin_sus_sp", 48, "Ref. edital anterior (2025/2026)", True, "42,67 c/v (2026) · 35,29 c/v (2025)", 42.67, 1694, "Forte salto de procura na rede estadual SP"),
        ("pin_unicamp", 8, "Edital 2026", False, "36,50 c/v (2026)", 36.5, 292, "FCM-UNICAMP Campinas"),
        ("pin_unifesp", 14, "Edital 2026", False, "36,07 c/v (2026) · 33,21 c/v (2025)", 36.07, 505, "EPM/UNIFESP São Paulo"),
        ("pin_usp_rp", 12, "Edital 2026", False, "25,42 c/v (2026)", 25.42, 305, "HCFMRP-USP Ribeirão Preto"),
    ],
    "cirurgia_geral": [
        ("pin_usp_sp", 23, "Edital 2026/2027", False, "44,43 c/v (2027) · 42,32 c/v (2026)", 44.43, 1022, "HC-FMUSP · ultrapassou 1.000 inscritos em 2027"),
        ("pin_sus_sp", 140, "Ref. edital anterior (2025/2026)", True, "~28–32 c/v (ref. 2026)", 30.0, None, "Amplo bloco estadual de hospitais cirúrgicos SP"),
        ("pin_unicamp", 18, "Edital 2026", False, "34,00 c/v (2026) · 29,44 c/v (2025)", 34.0, 612, "FCM-UNICAMP Campinas"),
        ("pin_unifesp", 22, "Edital 2026", False, "31,27 c/v (2026) · 33,64 c/v (2025)", 31.27, 688, "EPM/UNIFESP São Paulo"),
        ("pin_usp_rp", 16, "Edital 2026", False, "27,63 c/v (2026) · 25,13 c/v (2025)", 27.63, 442, "HCFMRP-USP Ribeirão Preto"),
        ("pin_uerj", None, "Ref. edital anterior (2025/2026)", True, "~35+ c/v (ref. 2026)", 35.0, None, "HUPE-UERJ Rio de Janeiro"),
        ("pin_hcpa", None, "Ref. edital anterior (2025/2026)", True, "~26–28 c/v (ref. 2026)", 27.0, None, "HCPA/UFRGS Porto Alegre"),
    ],
    "ortopedia": [
        ("pin_usp_sp", 16, "Edital 2026/2027", False, "34,44 c/v (2027) · 24,61 c/v (2026)", 34.44, 551, "IOT-FMUSP · salto acentuado em 2027"),
        ("pin_unicamp", 10, "Edital 2026", False, "22,40 c/v (2026)", 22.4, 224, "FCM-UNICAMP Campinas"),
        ("pin_unifesp", 14, "Edital 2026", False, "20,00 c/v (2026)", 20.0, 280, "EPM/UNIFESP São Paulo"),
        ("pin_usp_rp", 10, "Edital 2026", False, "18,50 c/v (2026)", 18.5, 185, "HCFMRP-USP Ribeirão Preto"),
    ],
    "anestesiologia": [
        ("pin_usp_sp", 35, "Edital 2026/2027", False, "17,91 c/v (2027) · 20,91 c/v (2026)", 17.91, 627, "HC-FMUSP · grande oferta cirúrgica"),
        ("pin_sus_sp", 51, "Ref. edital anterior (2025/2026)", True, "38,47 c/v (2026) · 34,37 c/v (2025)", 38.47, 1753, "Forte concorrência na rede estadual SP"),
        ("pin_unicamp", 15, "Edital 2026", False, "24,20 c/v (2026)", 24.2, 363, "FCM-UNICAMP Campinas"),
        ("pin_unifesp", 14, "Edital 2026", False, "27,14 c/v (2026)", 27.14, 380, "EPM/UNIFESP São Paulo"),
        ("pin_usp_rp", 12, "Edital 2026", False, "21,17 c/v (2026)", 21.17, 254, "HCFMRP-USP Ribeirão Preto"),
    ],
    "go": [
        ("pin_usp_sp", 18, "Edital 2026/2027", False, "37,22 c/v (2027) · 38,38 c/v (2026)", 37.22, 670, "HC-FMUSP São Paulo"),
        ("pin_unicamp", 14, "Edital 2026", False, "27,14 c/v (2026)", 27.14, 380, "CAISM / FCM-UNICAMP Campinas"),
        ("pin_unifesp", 18, "Edital 2026", False, "22,78 c/v (2026)", 22.78, 410, "EPM/UNIFESP São Paulo"),
        ("pin_usp_rp", 16, "Edital 2026", False, "18,38 c/v (2026)", 18.38, 294, "HCFMRP-USP Ribeirão Preto"),
    ],
    "pediatria": [
        ("pin_usp_sp", 39, "Edital 2026/2027", False, "14,62 c/v (2027) · 13,40 c/v (2026)", 14.62, 570, "ICr-FMUSP São Paulo"),
        ("pin_sus_sp", 160, "Ref. edital anterior (2025/2026)", True, "~12–13 c/v (ref. 2026)", 12.5, None, "Rede estadual pediátrica paulista"),
        ("pin_unicamp", 22, "Edital 2026", False, "11,55 c/v (2026)", 11.55, 254, "FCM-UNICAMP Campinas"),
        ("pin_unifesp", 24, "Edital 2026", False, "12,92 c/v (2026)", 12.92, 310, "EPM/UNIFESP São Paulo"),
        ("pin_usp_rp", 22, "Edital 2026", False, "10,64 c/v (2026)", 10.64, 234, "HCFMRP-USP Ribeirão Preto"),
        ("pin_pequeno_principe", None, "Ref. edital anterior (2025/2026)", True, "Referência pediátrica Sul (N/D isolado)", None, None, "Hospital Pequeno Príncipe — Curitiba/PR"),
        ("pin_imip_recife", None, "Ref. edital anterior (2025/2026)", True, "Referência pediátrica NE (N/D isolado)", None, None, "IMIP Recife/PE — forte formação materno-infantil"),
    ],
    "mfc": [
        ("pin_usp_sp", 10, "Edital 2026", False, "11,50 c/v (2026) · 8,90 c/v (2025)", 11.5, 115, "FMUSP · alta ocupação frente à média nacional"),
        ("pin_sms_rj", None, "Ref. edital anterior (2025/2026)", True, "Maior programa municipal MFC do Brasil", None, None, "SMS-Rio · bolsa complementar municipal"),
        ("pin_sms_florianopolis", None, "Ref. edital anterior (2025/2026)", True, "Referência nacional APS (N/D isolado)", None, None, "SMS Florianópolis/SC"),
        ("pin_sms_palmas", None, "Ref. edital anterior (2025/2026)", True, "Incentivo regional MFC (N/D isolado)", None, None, "SMS Palmas/TO"),
    ],
    "cirurgia_plastica": [
        ("pin_usp_sp", 7, "Edital 2026/2027", False, "32,86 c/v (2027) · ~28,57 c/v (2026)", 32.86, 230, "HC-FMUSP · R+ mais disputada da FUVEST"),
        ("pin_unifesp", None, "Ref. edital anterior (2025/2026)", True, "~28–35 c/v (ref. 2026)", 31.5, None, "EPM/UNIFESP · tradicional centro de cirurgia plástica"),
        ("pin_unicamp", None, "Ref. edital anterior (2025/2026)", True, "~22–28 c/v (ref. 2026)", 25.0, None, "FCM-UNICAMP Campinas"),
    ],
}

CORE_REGIONAL_HUBS = [
    ("pin_usp_sp", "HC-FMUSP"),
    ("pin_sus_sp", "SUS-SP"),
    ("pin_unicamp", "FCM-UNICAMP"),
    ("pin_unifesp", "EPM/UNIFESP"),
    ("pin_usp_rp", "HCFMRP-USP"),
    ("pin_psumg_bh", "PSU-MG / AREMG"),
    ("pin_enare_ufmg", "HC-UFMG (ENARE)"),
    ("pin_uerj", "HUPE-UERJ"),
    ("pin_ufrj", "HUCFF-UFRJ"),
    ("pin_hcpa", "HCPA/UFRGS"),
    ("pin_amp_pr", "AMP-PR"),
    ("pin_chc_ufpr", "CHC-UFPR (ENARE)"),
    ("pin_hu_ufsc", "HU-UFSC (ENARE)"),
    ("pin_ses_df", "SES-DF"),
    ("pin_hub_unb", "HUB-UnB (ENARE)"),
    ("pin_hcufg_go", "HC-UFG (ENARE)"),
    ("pin_ses_pe", "SES-PE / IAUPE"),
    ("pin_sus_ba", "SUS-BA"),
    ("pin_hupes_ba", "HUPES-UFBA (ENARE)"),
    ("pin_surce_ce", "ESP-CE / ENARE"),
    ("pin_ufpb_pb", "HULW-UFPB (ENARE)"),
    ("pin_ufrn_rn", "HUOL-UFRN (ENARE)"),
    ("pin_ufpa_pa", "UFPA / UEPA (ENARE)"),
    ("pin_cermam_am", "CERMAM / UFAM"),
]

TERTIARY_HUBS = [
    ("pin_usp_sp", "HC-FMUSP / InCor / ICr"),
    ("pin_unicamp", "FCM-UNICAMP"),
    ("pin_unifesp", "EPM/UNIFESP"),
    ("pin_usp_rp", "HCFMRP-USP"),
    ("pin_enare_ufmg", "HC-UFMG (ENARE)"),
    ("pin_uerj", "HUPE-UERJ"),
    ("pin_ufrj", "HUCFF-UFRJ"),
    ("pin_hcpa", "HCPA/UFRGS"),
    ("pin_chc_ufpr", "CHC-UFPR (ENARE)"),
    ("pin_ses_df", "SES-DF / HUB-UnB"),
    ("pin_ses_pe", "SES-PE / IMIP / HC-UFPE"),
    ("pin_hupes_ba", "HUPES-UFBA / SUS-BA"),
    ("pin_surce_ce", "UFC / Messejana / HGF"),
]

PED_RPLUS_HUBS = [
    ("pin_usp_sp", "ICr-FMUSP"),
    ("pin_unifesp", "EPM/UNIFESP"),
    ("pin_unicamp", "FCM-UNICAMP"),
    ("pin_usp_rp", "HCFMRP-USP"),
    ("pin_pequeno_principe", "Hospital Pequeno Príncipe (PR)"),
    ("pin_hcpa", "HCPA/UFRGS"),
    ("pin_enare_ufmg", "HC-UFMG (ENARE)"),
    ("pin_fiocruz_rj", "IFF/Fiocruz (ENARE)"),
    ("pin_imip_recife", "IMIP Recife (PE)"),
    ("pin_ses_df", "HMIB / SES-DF"),
    ("pin_hupes_ba", "HUPES-UFBA / Martagão Gesteira"),
]


def parse_first_int(text):
    if not text:
        return None
    s = str(text)
    if "N/D" in s:
        return None
    m = re.search(r"(\d+(?:\.\d+)*)", s)
    if not m:
        return None
    val = int(m.group(1).replace(".", ""))
    return val if val > 0 else None


def parse_conc_num(text):
    if not text:
        return None
    s = str(text)
    if "N/D" in s or "Consultar" in s or "Multiescolha" in s or "Unificado" in s:
        return None
    m = re.search(r"(\d+(?:,\d+)?)\s*(?:–|-)?\s*(\d+(?:,\d+)?)?\s*\+?\s*c/v", s)
    if not m:
        return None
    a = float(m.group(1).replace(",", "."))
    if m.group(2):
        b = float(m.group(2).replace(",", "."))
        return round((a + b) / 2.0, 2)
    return round(a, 2)


def parse_inscritos(text):
    if not text:
        return None
    m = re.search(r"\(~?([\d.]+)\s*/\s*([\d.]+)", str(text))
    if not m:
        return None
    return int(m.group(1).replace(".", ""))


def fmt_pt_dec(val, dec=1):
    return f"{float(val):.{dec}f}".replace(".", ",")


def fmt_pt_int(val):
    return f"{int(val):,}".replace(",", ".")


def load_map_pins():
    raw = MAP_JS_PATH.read_text(encoding="utf-8")
    m = re.search(r"brazilMap:\s*(\{.*?\})\s*\n\s*\}\);", raw, re.S)
    assert m, "Could not parse brazilMap JSON from mapa_brasil_editais_residencia.js"
    data = json.loads(m.group(1))
    pins_by_id = {}
    for pn in data["pins"]:
        pins_by_id[pn["id"]] = pn
    return pins_by_id


def load_spec_builder():
    spec = importlib.util.spec_from_file_location("spec_builder", str(BUILD_SPEC_PATH))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def main():
    pins_by_id = load_map_pins()
    cfm = json.loads(CFM_JSON_PATH.read_text(encoding="utf-8"))
    cfm_specs = cfm["specialties"]
    builder = load_spec_builder()

    tot_auth = sum(x[4] for x in CNRM_UF_RAW)
    tot_occ = sum(x[5] for x in CNRM_UF_RAW)
    assert tot_auth == 80803, f"CNRM authorized sum mismatch: {tot_auth}"
    assert tot_occ == 58545, f"CNRM occupied sum mismatch: {tot_occ}"

    cnrm_by_uf = {}
    cnrm_list = []
    for uf, name, region, progs, auth, occ, occ_pct, insts in CNRM_UF_RAW:
        entry = {
            "uf": uf,
            "name": name,
            "region": region,
            "programs": progs,
            "authorizedSlots": auth,
            "occupiedSlots": occ,
            "idleSlots": auth - occ,
            "occupancyPct": occ_pct,
            "institutions": insts,
            "shareNationalAuthorizedPct": round(auth / tot_auth * 100.0, 2),
            "shareNationalOccupiedPct": round(occ / tot_occ * 100.0, 2),
        }
        cnrm_by_uf[uf] = entry
        cnrm_list.append(entry)

    offers_index = {}
    for sp in builder.SPECIALTIES:
        sp_id, sp_name, sp_cat, sp_cat_lbl, sp_mod, sp_dur = sp[0], sp[1], sp[2], sp[3], sp[4], sp[5]
        metrics = builder.PROCESS_METRICS.get(sp_id, {})
        cfm_sp = cfm_specs.get(sp_id)

        enare_m = metrics.get("enare", {})
        enare_pool_vagas = parse_first_int(enare_m.get("vagas"))
        enare_pool_conc_str = enare_m.get("y26") or enare_m.get("y25") or enare_m.get("y24") or ""
        enare_pool_conc_num = parse_conc_num(enare_pool_conc_str)
        enare_national_pool = None
        if enare_pool_vagas or enare_pool_conc_str:
            enare_national_pool = {
                "vagas": enare_pool_vagas,
                "vagasLabel": enare_m.get("vagas") or "Pool nacional ENARE",
                "concorrencia": enare_pool_conc_str or "N/D oficial",
                "concNum": enare_pool_conc_num,
                "note": enare_m.get("obs") or "Distribuição nacional unificada entre instituições aderidas ao ENARE/ENAMED",
            }

        offers = []
        used_pins = set()

        def add_offer(pin_id, vagas, edital_ref, is_prior, conc_str, conc_num, inscritos, note):
            assert pin_id in pins_by_id, f"Invalid pin_id {pin_id} for {sp_id}"
            if pin_id in used_pins:
                return
            used_pins.add(pin_id)
            pn = pins_by_id[pin_id]
            uf = pn["uf"]
            reg = cnrm_by_uf[uf]["region"] if uf in cnrm_by_uf else "Brasil"
            vagas_lbl = (f"{fmt_pt_int(vagas)} vaga" + ("s" if vagas != 1 else "")) if vagas is not None else "N/D oficial"
            offers.append({
                "pinId": pin_id,
                "processId": pn["processId"],
                "label": pn["shortLabel"] or pn["label"],
                "fullLabel": pn["label"],
                "city": pn["city"],
                "uf": uf,
                "region": reg,
                "sphere": pn["sphere"],
                "vagas": vagas,
                "vagasLabel": vagas_lbl,
                "editalRef": edital_ref,
                "isPriorYearRef": bool(is_prior),
                "concorrencia": conc_str or "N/D oficial",
                "concNum": conc_num,
                "inscritos": inscritos,
                "note": note,
            })

        for tup in CURATED_OFFERS.get(sp_id, []):
            add_offer(*tup)

        for pkey, pdata in metrics.items():
            if pkey not in PROC_KEY_TO_PIN:
                continue
            pin_id = PROC_KEY_TO_PIN[pkey]
            if pin_id in used_pins:
                continue
            v_int = parse_first_int(pdata.get("vagas"))
            c_str = pdata.get("y27") if parse_conc_num(pdata.get("y27")) else (pdata.get("y26") or pdata.get("y25") or pdata.get("y24") or "N/D oficial")
            c_num = parse_conc_num(c_str)
            insc = parse_inscritos(pdata.get("y27") or pdata.get("y26") or pdata.get("y25") or "")
            has_27 = bool(parse_conc_num(pdata.get("y27")))
            has_26 = bool(parse_conc_num(pdata.get("y26")))
            ed_ref = "Edital 2026/2027" if (has_27 or has_26) else "Ref. edital anterior (2025/2026)"
            is_prior = not (has_27 or has_26)
            add_offer(pin_id, v_int, ed_ref, is_prior, c_str, c_num, insc, pdata.get("obs") or pdata.get("vagas") or "Série verificada do edital")

        if sp_cat == "r_plus_pediatria":
            hubs = PED_RPLUS_HUBS
        elif sp_mod != "Acesso Direto" or sp_id in (
            "genetica_medica", "medicina_nuclear", "radioterapia", "cirurgia_cardiovascular",
            "med_fisica_reab", "medicina_esportiva", "medicina_legal", "medicina_trafego",
            "acupuntura", "homeopatia", "patologia_clinica", "medicina_trabalho", "medicina_preventiva"
        ):
            hubs = TERTIARY_HUBS
        else:
            hubs = CORE_REGIONAL_HUBS

        for pin_id, hub_desc in hubs:
            if pin_id in used_pins:
                continue
            pn = pins_by_id[pin_id]
            is_enare_pin = pn["processId"] == "enare_enamed"
            if is_enare_pin and enare_national_pool:
                c_str = enare_national_pool["concorrencia"] + " (pool ENARE)"
                c_num = None
                ed_ref = "Ref. edital anterior (2025/2026 · ENARE)"
                note = hub_desc + " · participação via ENARE/ENAMED (vaga isolada por hospital: N/D oficial)"
            else:
                c_str = "N/D oficial"
                c_num = None
                ed_ref = "Ref. CNRM/edital (vagas N/D oficial)"
                note = hub_desc + " · polo credenciado/edital regional (consultar quadro vigente da COREME)"
            add_offer(pin_id, None, ed_ref, True, c_str, c_num, None, note)

        ranked_conc = [o for o in offers if o["concNum"] is not None]
        if enare_national_pool and enare_national_pool["concNum"] is not None:
            ranked_conc_with_enare = ranked_conc + [{
                "label": "ENARE / ENAMED (Nacional)",
                "city": "27 UFs",
                "uf": "BR",
                "vagas": enare_national_pool["vagas"],
                "vagasLabel": enare_national_pool["vagasLabel"],
                "concorrencia": enare_national_pool["concorrencia"],
                "concNum": enare_national_pool["concNum"],
                "editalRef": "Edital 2025/2026",
            }]
        else:
            ranked_conc_with_enare = list(ranked_conc)

        most_comp = sorted(ranked_conc_with_enare, key=lambda x: (-x["concNum"], x["label"]))[:5]
        least_comp = sorted(ranked_conc_with_enare, key=lambda x: (x["concNum"], x["label"]))[:5]

        def compact_rank_item(x):
            return {
                "label": x["label"],
                "uf": x["uf"],
                "city": x["city"],
                "vagasLabel": x["vagasLabel"],
                "concorrencia": x["concorrencia"],
                "concNum": x["concNum"],
                "editalRef": x["editalRef"],
            }

        total_mapped_vagas = sum(o["vagas"] for o in offers if o["vagas"] is not None)
        prior_ref_vagas_count = sum(1 for o in offers if o["vagas"] is not None and o["isPriorYearRef"])
        current_ref_vagas_count = sum(1 for o in offers if o["vagas"] is not None and not o["isPriorYearRef"])

        uf_offers_map = {}
        for o in offers:
            uf_offers_map.setdefault(o["uf"], []).append(o)

        cfm_uf_map = {}
        if cfm_sp and cfm_sp.get("byUf"):
            for u in cfm_sp["byUf"]:
                cfm_uf_map[u["uf"]] = u

        by_state = []
        for uf, cnrm_u in cnrm_by_uf.items():
            olist = uf_offers_map.get(uf, [])
            cfm_u = cfm_uf_map.get(uf)
            if not olist and (not cfm_u or cfm_u["count"] == 0):
                continue
            uf_vagas = sum(o["vagas"] for o in olist if o["vagas"] is not None)
            has_num_vagas = any(o["vagas"] is not None for o in olist)
            has_prior = any(o["vagas"] is not None and o["isPriorYearRef"] for o in olist)
            has_curr = any(o["vagas"] is not None and not o["isPriorYearRef"] for o in olist)
            if has_curr and has_prior:
                ref_tag = "2026/27 + ref. 2025/26"
            elif has_curr:
                ref_tag = "Edital 2026/27"
            elif has_prior:
                ref_tag = "Ref. edital 2025/26"
            elif olist:
                ref_tag = "Polos CNRM (N/D isolado)"
            else:
                ref_tag = "Sem edital mapeado isolado"

            concs = [o["concNum"] for o in olist if o["concNum"] is not None]
            min_c = min(concs) if concs else None
            max_c = max(concs) if concs else None
            if min_c is not None and max_c is not None:
                conc_range = (
                    f"{fmt_pt_dec(min_c, 1)} c/v" if abs(min_c - max_c) < 0.1
                    else f"{fmt_pt_dec(min_c, 1)} a {fmt_pt_dec(max_c, 1)} c/v"
                )
            else:
                conc_range = "N/D oficial"

            share_vagas = round(uf_vagas / total_mapped_vagas * 100.0, 1) if (total_mapped_vagas > 0 and has_num_vagas) else None
            cfm_cnt = cfm_u["count"] if cfm_u else None
            cfm_share = cfm_u["pct"] if cfm_u else None

            parts = []
            if share_vagas is not None:
                parts.append(f"{fmt_pt_dec(share_vagas)}% das vagas mapeadas da área")
            if cfm_share is not None:
                parts.append(f"{fmt_pt_dec(cfm_share)}% dos especialistas CFM 2026 ({fmt_pt_int(cfm_cnt)})")
            parts.append(f"{fmt_pt_dec(cnrm_u['shareNationalOccupiedPct'])}% dos matriculados CNRM no Brasil ({fmt_pt_dec(cnrm_u['occupancyPct'])}% ocupação)")
            if min_c is not None and least_comp and min_c <= least_comp[0]["concNum"] + 5:
                parts.append("entre as menores concorrências oficiais publicadas")
            elif max_c is not None and most_comp and max_c >= most_comp[0]["concNum"] - 10:
                parts.append("pico de concorrência nacional")

            by_state.append({
                "uf": uf,
                "name": cnrm_u["name"],
                "region": cnrm_u["region"],
                "mappedProcessCount": len(olist),
                "processLabels": [o["label"] + (f" ({o['vagas']}v)" if o["vagas"] is not None else "") for o in olist],
                "mappedVagas": uf_vagas if has_num_vagas else None,
                "shareMappedVagasPct": share_vagas,
                "editalRefTag": ref_tag,
                "concRange": conc_range,
                "minConc": min_c,
                "maxConc": max_c,
                "cnrmAuthorized": cnrm_u["authorizedSlots"],
                "cnrmOccupied": cnrm_u["occupiedSlots"],
                "cnrmOccupancyPct": cnrm_u["occupancyPct"],
                "cnrmShareBrazilPct": cnrm_u["shareNationalOccupiedPct"],
                "cfmSpecialistsInUf": cfm_cnt,
                "cfmShareBrazilPct": cfm_share,
                "proportionalInsight": " · ".join(parts),
            })

        by_state.sort(key=lambda x: (
            -(x["mappedVagas"] if x["mappedVagas"] is not None else -1),
            -x["mappedProcessCount"],
            -(x["cfmSpecialistsInUf"] if x["cfmSpecialistsInUf"] is not None else -1),
            -x["cnrmOccupied"],
            x["uf"],
        ))

        top_vagas_uf = next((s for s in by_state if s["mappedVagas"] is not None and s["mappedVagas"] > 0), None)

        offers_index[sp_id] = {
            "id": sp_id,
            "name": sp_name,
            "category": sp_cat,
            "categoryLabel": sp_cat_lbl,
            "modality": sp_mod,
            "duration": sp_dur,
            "enareNationalPool": enare_national_pool,
            "offers": offers,
            "analytics": {
                "mappedOffersCount": len(offers),
                "ufsWithOffersCount": len(uf_offers_map),
                "totalMappedVagas": total_mapped_vagas,
                "currentEditalCount": current_ref_vagas_count,
                "priorYearRefCount": prior_ref_vagas_count,
                "topVagasState": {
                    "uf": top_vagas_uf["uf"],
                    "name": top_vagas_uf["name"],
                    "vagas": top_vagas_uf["mappedVagas"],
                    "processCount": top_vagas_uf["mappedProcessCount"],
                    "sharePct": top_vagas_uf["shareMappedVagasPct"],
                } if top_vagas_uf else None,
                "mostCompetitive": [compact_rank_item(x) for x in most_comp],
                "leastCompetitive": [compact_rank_item(x) for x in least_comp],
                "byStateProportional": by_state,
            },
        }

    header = (
        "/**\n"
        " * ofertas_geograficas_especialidades.js\n"
        " * Mapa geográfico de ofertas de residência por especialidade (63 áreas: 55 CFM + 8 R+ Ped.),\n"
        " * painel oficial CNRM/MEC por UF (80.803 vagas autorizadas / 58.545 matriculados = 72,5%)\n"
        " * e análise proporcional por estado (vagas somadas x concorrência x matriculados x CFM 2026).\n"
        " *\n"
        " * Gerado automaticamente por scripts/14_build_specialty_geo_offers.py\n"
        " * Compatível estritamente com ES2017 (Safari iOS 12+ / macOS WebKit).\n"
        " */\n"
        "(function (global) {\n"
        "  \"use strict\";\n"
        "  var R = global.StudyRoadmap;\n"
        "  if (!R || typeof R.registerResidencyObservatory !== \"function\") return;\n"
        "  var cnrmNationalSummary = " + json.dumps({
            "source": "Painel Oficial CNRM/MEC (Comissão Nacional de Residência Médica)",
            "totalAuthorized": tot_auth,
            "totalOccupied": tot_occ,
            "totalIdle": tot_auth - tot_occ,
            "nationalOccupancyPct": round(tot_occ / tot_auth * 100.0, 1),
            "ufsCount": len(cnrm_list),
        }, ensure_ascii=False, indent=2) + ";\n"
        "  var cnrmSlotsByUf = " + json.dumps(cnrm_list, ensure_ascii=False, indent=2) + ";\n"
        "  var specialtyOffersIndex = "
    )
    footer = (
        ";\n"
        "  R.registerResidencyObservatory({\n"
        "    cnrmNationalSummary: cnrmNationalSummary,\n"
        "    cnrmSlotsByUf: cnrmSlotsByUf,\n"
        "    specialtyOffersIndex: specialtyOffersIndex\n"
        "  });\n"
        "})(window);\n"
    )
    OUT_PATH.write_text(header + json.dumps(offers_index, ensure_ascii=False, indent=2) + footer, encoding="utf-8")

    neuro = offers_index["neurocirurgia"]
    print(json.dumps({
        "generated": str(OUT_PATH),
        "cnrmUfs": len(cnrm_list),
        "cnrmAuthorized": tot_auth,
        "cnrmOccupied": tot_occ,
        "specialtiesIndexed": len(offers_index),
        "neurocirurgia": {
            "offersCount": neuro["analytics"]["mappedOffersCount"],
            "ufsWithOffers": neuro["analytics"]["ufsWithOffersCount"],
            "totalMappedVagas": neuro["analytics"]["totalMappedVagas"],
            "topVagasState": neuro["analytics"]["topVagasState"],
            "mostCompetitiveTop2": neuro["analytics"]["mostCompetitive"][:2],
            "leastCompetitiveTop2": neuro["analytics"]["leastCompetitive"][:2],
        }
    }, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
