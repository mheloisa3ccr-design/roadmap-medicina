"""
08_build_brazil_map_module.py
Baixa a malha GeoJSON oficial simplificada das 27 UFs do Brasil via API do IBGE v3,
projeta os polígonos e os marcadores geográficos por cidade/esfera (Federal, Estadual, Privado)
no mesmo sistema de coordenadas SVG (viewBox 0 0 680 680) e gera o módulo OCP ES2017:
  data/modules/mapa_brasil_editais_residencia.js
"""

from __future__ import annotations

import json
import math
import ssl
import urllib.request
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
GEO_CACHE = BASE_DIR / "data" / "extracted_sources" / "json" / "ibge_br_uf_min.geojson"
OUT_JS = BASE_DIR / "data" / "modules" / "mapa_brasil_editais_residencia.js"

IBGE_URL = (
    "https://servicodados.ibge.gov.br/api/v3/malhas/paises/BR"
    "?intrarregiao=UF&qualidade=minima&formato=application/vnd.geo+json"
)

IBGE_TO_UF = {
    "11": ("RO", "Rondônia", "Norte"),
    "12": ("AC", "Acre", "Norte"),
    "13": ("AM", "Amazonas", "Norte"),
    "14": ("RR", "Roraima", "Norte"),
    "15": ("PA", "Pará", "Norte"),
    "16": ("AP", "Amapá", "Norte"),
    "17": ("TO", "Tocantins", "Norte"),
    "21": ("MA", "Maranhão", "Nordeste"),
    "22": ("PI", "Piauí", "Nordeste"),
    "23": ("CE", "Ceará", "Nordeste"),
    "24": ("RN", "Rio Grande do Norte", "Nordeste"),
    "25": ("PB", "Paraíba", "Nordeste"),
    "26": ("PE", "Pernambuco", "Nordeste"),
    "27": ("AL", "Alagoas", "Nordeste"),
    "28": ("SE", "Sergipe", "Nordeste"),
    "29": ("BA", "Bahia", "Nordeste"),
    "31": ("MG", "Minas Gerais", "Sudeste"),
    "32": ("ES", "Espírito Santo", "Sudeste"),
    "33": ("RJ", "Rio de Janeiro", "Sudeste"),
    "35": ("SP", "São Paulo", "Sudeste"),
    "41": ("PR", "Paraná", "Sul"),
    "42": ("SC", "Santa Catarina", "Sul"),
    "43": ("RS", "Rio Grande do Sul", "Sul"),
    "50": ("MS", "Mato Grosso do Sul", "Centro-Oeste"),
    "51": ("MT", "Mato Grosso", "Centro-Oeste"),
    "52": ("GO", "Goiás", "Centro-Oeste"),
    "53": ("DF", "Distrito Federal", "Centro-Oeste"),
}

# Marcadores geográficos reais (cidade, UF, lat, lon, esfera, processId)
RAW_PINS = [
    # São Paulo (Capital & Interior)
    ("pin_usp_sp", "USP-SP (FUVEST)", "USP-SP", "São Paulo", "SP", -23.555, -46.669, "estadual", "usp_sp", "inst_sp_uspsp"),
    ("pin_sus_sp", "SUS-SP (SES-SP)", "SUS-SP", "São Paulo", "SP", -23.550, -46.633, "estadual", "sus_sp", "inst_sp_sessp"),
    ("pin_iamspe", "IAMSPE (HSPE)", "IAMSPE", "São Paulo", "SP", -23.597, -46.654, "estadual", "iamspe", "inst_sp_iamspe"),
    ("pin_unifesp", "UNIFESP (EPM / Hosp. São Paulo)", "UNIFESP", "São Paulo", "SP", -23.598, -46.644, "federal", "unifesp", "inst_sp_unifesp"),
    ("pin_einstein", "Hospital Israelita Albert Einstein", "Einstein", "São Paulo", "SP", -23.600, -46.715, "privado", "albert_einstein", "inst_priv_sp_einstein"),
    ("pin_sirio_sp", "Hospital Sírio-Libanês (Bela Vista)", "Sírio-Libanês", "São Paulo", "SP", -23.556, -46.653, "privado", "sirio_libanes", "inst_priv_sp_sirio"),
    ("pin_santacasa_sp", "Santa Casa de São Paulo", "Santa Casa SP", "São Paulo", "SP", -23.543, -46.649, "privado", "santa_casa_sp", "inst_priv_sp_santacasa"),
    ("pin_bp", "BP — Beneficência Portuguesa de SP", "BP São Paulo", "São Paulo", "SP", -23.568, -46.642, "privado", "bp_beneficencia", "inst_priv_sp_bp"),
    ("pin_accamargo", "A.C.Camargo Cancer Center", "A.C.Camargo", "São Paulo", "SP", -23.569, -46.638, "privado", "accamargo", "inst_priv_sp_accamargo"),
    ("pin_unicamp", "UNICAMP (FCM / HC)", "UNICAMP", "Campinas", "SP", -22.830, -47.062, "estadual", "unicamp", "inst_sp_unicamp"),
    ("pin_usp_rp", "USP-RP (HCFMRP)", "USP-RP", "Ribeirão Preto", "SP", -21.164, -47.850, "estadual", "usp_rp", "inst_sp_usprp"),
    ("pin_unesp", "UNESP (FMB)", "UNESP", "Botucatu", "SP", -22.889, -48.496, "estadual", "unesp", "inst_sp_unesp"),
    ("pin_famerp", "FAMERP (Hospital de Base)", "FAMERP", "São José do Rio Preto", "SP", -20.828, -49.397, "estadual", "famerp", "inst_sp_famerp"),
    ("pin_famema", "FAMEMA (HC Marília)", "FAMEMA", "Marília", "SP", -22.223, -49.946, "estadual", "famema", "inst_sp_famema"),
    # Rio de Janeiro
    ("pin_ufrj", "UFRJ / UFF / UNIRIO (via ENARE)", "UFRJ (ENARE)", "Rio de Janeiro", "RJ", -22.842, -43.235, "federal", "ufrj", "inst_rj_ufrj"),
    ("pin_uerj", "UERJ (HUPE — CEPUERJ)", "UERJ", "Rio de Janeiro", "RJ", -22.915, -43.241, "estadual", "uerj", "inst_rj_uerj"),
    ("pin_ses_rj", "SES-RJ (FUNDATEC)", "SES-RJ", "Rio de Janeiro", "RJ", -22.906, -43.173, "estadual", "ses_rj", "inst_rj_sesrj"),
    ("pin_rededor_rj", "Rede D'Or / IDOR (Sede Nacional)", "Rede D'Or/IDOR", "Rio de Janeiro", "RJ", -22.952, -43.184, "privado", "rede_dor_idor", "inst_priv_rj_rededor"),
    ("pin_ffaa_rj", "Forças Armadas (HCE / HNMD / HFAG)", "Forças Armadas", "Rio de Janeiro", "RJ", -22.889, -43.229, "federal", "forcas_armadas", "inst_fa_exercito"),
    # Minas Gerais & Espírito Santo
    ("pin_psumg_bh", "PSU-MG (AREMG — Hospitais MG)", "PSU-MG", "Belo Horizonte", "MG", -19.924, -43.935, "estadual", "psu_mg", "inst_mg_psumg"),
    ("pin_enare_ufmg", "HC-UFMG (EBSERH / ENARE)", "HC-UFMG", "Belo Horizonte", "MG", -19.924, -43.929, "federal", "enare_enamed", "inst_mg_ufmg"),
    ("pin_enare_jf", "HU-UFJF (ENARE Interior MG)", "HU-UFJF", "Juiz de Fora", "MG", -21.776, -43.368, "federal", "enare_enamed", "inst_mg_ufjf"),
    ("pin_hucam_es", "HUCAM-UFES (ENARE)", "HUCAM-UFES", "Vitória", "ES", -20.298, -40.319, "federal", "enare_enamed", "inst_es_ufes"),
    ("pin_sesa_es", "SESA-ES / ICEPi", "SESA-ES", "Vitória", "ES", -20.315, -40.312, "estadual", "enare_enamed", "inst_es_sesa"),
    # Sul (RS, PR, SC)
    ("pin_hcpa", "HCPA (Hospital de Clínicas de POA / UFRGS)", "HCPA", "Porto Alegre", "RS", -30.038, -51.206, "federal", "hcpa_ufrgs", "inst_rs_ufrgs_hcpa"),
    ("pin_amrigs_poa", "AMRIGS / FUNDATEC (RS & Parceiros)", "AMRIGS", "Porto Alegre", "RS", -30.056, -51.175, "privado", "amrigs", "inst_rs_amrigs"),
    ("pin_hmv", "Hospital Moinhos de Vento", "Moinhos de Vento", "Porto Alegre", "RS", -30.025, -51.208, "privado", "moinhos_de_vento", "inst_priv_rs_moinhos"),
    ("pin_ufsm_rs", "HUSM-UFSM / HE-UFPel (ENARE)", "HUSM-UFSM", "Santa Maria", "RS", -29.713, -53.716, "federal", "enare_enamed", "inst_rs_ufsm"),
    ("pin_amp_pr", "AMP / UCAMP (42 Instituições PR)", "AMP-PR", "Curitiba", "PR", -25.430, -49.271, "privado", "amp_pr", "inst_pr_amp"),
    ("pin_chc_ufpr", "CHC-UFPR (EBSERH / ENARE)", "CHC-UFPR", "Curitiba", "PR", -25.424, -49.261, "federal", "enare_enamed", "inst_pr_ufpr"),
    ("pin_ses_sc", "SES-SC / ACM (ACAFE & AMRIGS)", "SES-SC/ACM", "Florianópolis", "SC", -27.595, -48.548, "estadual", "amrigs", "inst_sc_sessc"),
    ("pin_hu_ufsc", "HU-UFSC (EBSERH / ENARE)", "HU-UFSC", "Florianópolis", "SC", -27.599, -48.518, "federal", "enare_enamed", "inst_sc_ufsc"),
    # Centro-Oeste (DF, GO, MT, MS)
    ("pin_ses_df", "SES-DF (IADES — Rede GDF)", "SES-DF", "Brasília", "DF", -15.784, -47.882, "estadual", "ses_df", "inst_df_sesdf"),
    ("pin_hub_unb", "ENARE / ENAMED & HUB-UnB (Coord. Nacional)", "ENARE/HUB-UnB", "Brasília", "DF", -15.772, -47.873, "federal", "enare_enamed", "inst_df_unb"),
    ("pin_hsl_df", "Hospital Sírio-Libanês (Unidade Brasília)", "HSL-DF", "Brasília", "DF", -15.814, -47.916, "privado", "sirio_libanes", "inst_df_sirio_libanes"),
    ("pin_psugo", "PSU-GO (AREMG — HC-UFG & Santa Casa)", "PSU-GO", "Goiânia", "GO", -16.678, -49.242, "estadual", "psu_go", "inst_go_psugo"),
    ("pin_hujm_mt", "HUJM-UFMT / SES-MT (ENARE)", "HUJM-UFMT", "Cuiabá", "MT", -15.586, -56.082, "federal", "enare_enamed", "inst_mt_ufmt"),
    ("pin_ufms_ms", "HUMAP-UFMS / AMRIGS-AMMS", "HUMAP-UFMS", "Campo Grande", "MS", -20.501, -54.613, "federal", "amrigs", "inst_ms_ufms"),
    # Nordeste
    ("pin_sus_ba", "SUS-BA / PSU-BA (Strix Educação)", "SUS-BA", "Salvador", "BA", -12.952, -38.458, "estadual", "sus_ba", "inst_ba_sesab"),
    ("pin_hupes_ba", "HUPES-UFBA (EBSERH / ENARE)", "HUPES-UFBA", "Salvador", "BA", -12.990, -38.521, "federal", "enare_enamed", "inst_ba_ufba"),
    ("pin_ses_pe", "SES-PE / SUS-PE (IAUPE/UPE)", "SES-PE", "Recife", "PE", -8.048, -34.896, "estadual", "ses_pe", "inst_pe_sespe"),
    ("pin_surce_ce", "SURCE → ENARE (HUWC / HGF / ESP-CE)", "SURCE/ENARE", "Fortaleza", "CE", -3.748, -38.551, "federal", "surce_ce", "inst_ce_ufc"),
    ("pin_ufal_al", "PSU-AL & HUPAA-UFAL (ENARE)", "PSU-AL/UFAL", "Maceió", "AL", -9.555, -35.776, "estadual", "enare_enamed", "inst_al_ufal"),
    ("pin_huufma_ma", "HU-UFMA (ENARE) & Hosp. São Domingos", "HU-UFMA", "São Luís", "MA", -2.530, -44.303, "federal", "enare_enamed", "inst_ma_huufma"),
    ("pin_ufpb_pb", "HULW-UFPB (ENARE — João Pessoa)", "HULW-UFPB", "João Pessoa", "PB", -7.139, -34.844, "federal", "enare_enamed", "inst_pb_ufpb"),
    ("pin_ufpi_pi", "HU-UFPI (ENARE) & SESAPI", "HU-UFPI", "Teresina", "PI", -5.089, -42.801, "federal", "enare_enamed", "inst_pi_huufpi"),
    ("pin_ufrn_rn", "HUOL-UFRN (ENARE) & FUNCITERN", "HUOL-UFRN", "Natal", "RN", -5.785, -35.199, "federal", "enare_enamed", "inst_rn_ufrn"),
    ("pin_ufs_se", "HU-UFS (ENARE) & Rede D'Or SE", "HU-UFS", "Aracaju", "SE", -10.916, -37.071, "federal", "enare_enamed", "inst_se_ufs"),
    # Norte
    ("pin_ufpa_pa", "PSU UEPA & Complexo UFPA (ENARE)", "UEPA/UFPA", "Belém", "PA", -1.448, -48.468, "estadual", "enare_enamed", "inst_pa_ufpa"),
    ("pin_cermam_am", "CERMAM (UEA) & HUGV-UFAM (ENARE)", "CERMAM/UFAM", "Manaus", "AM", -3.118, -60.015, "estadual", "enare_enamed", "inst_am_cermam"),
    ("pin_sesacre_ac", "SESACRE / Fundhacre (ENARE)", "SESACRE", "Rio Branco", "AC", -9.975, -67.824, "estadual", "enare_enamed", "inst_ac_sesacre"),
    ("pin_unifap_ap", "UNIFAP / SESA-AP (ENARE)", "UNIFAP/AP", "Macapá", "AP", 0.006, -51.084, "federal", "enare_enamed", "inst_ap_unifap"),
    ("pin_sesau_ro", "SESAU-RO / AMRIGS-ENARE", "SESAU-RO", "Porto Velho", "RO", -8.761, -63.903, "estadual", "amrigs", "inst_ro_sesauro"),
    ("pin_sesau_rr", "SESAU-RR / UFRR (ENARE)", "SESAU-RR", "Boa Vista", "RR", 2.823, -60.675, "estadual", "enare_enamed", "inst_rr_cerem"),
    ("pin_sesto_to", "SES-TO / HDT-UFT (ENARE)", "SES-TO/UFT", "Palmas", "TO", -10.184, -48.333, "estadual", "enare_enamed", "inst_to_sesto"),
    # Municipais (SMS / Prefeituras — 10 pins geográficos)
    ("pin_sms_sp", "SMS-SP (Rede Municipal de São Paulo)", "SMS-SP", "São Paulo", "SP", -23.548, -46.638, "municipal", "sms_sp", "inst_sp_smssp"),
    ("pin_sms_rj", "SMS-RJ (Clínicas da Família / HMs RJ)", "SMS-RJ", "Rio de Janeiro", "RJ", -22.912, -43.205, "municipal", "sms_rj", "inst_rj_smsrio"),
    ("pin_mario_gatti", "Hosp. Municipal Dr. Mário Gatti", "Mário Gatti", "Campinas", "SP", -22.921, -47.068, "municipal", "mario_gatti", "inst_sp_smscampinas"),
    ("pin_fmabc_sbc", "FMABC / SMS-SBC & Santo André", "FMABC/ABC", "Santo André", "SP", -23.660, -46.533, "municipal", "fmabc_sbc", "inst_priv_sp_fmabc"),
    ("pin_feas_curitiba", "FEAS / SMS-Curitiba (Municipal)", "FEAS Curitiba", "Curitiba", "PR", -25.458, -49.286, "municipal", "feas_curitiba", "inst_pr_feascuritiba"),
    ("pin_odilon_behrens", "Hosp. Metropolitano Odilon Behrens (BH)", "Odilon Behrens", "Belo Horizonte", "MG", -19.898, -43.944, "municipal", "odilon_behrens", "inst_mg_odilon_behrens"),
    ("pin_hmsj_joinville", "Hosp. Municipal São José (Joinville)", "HMSJ Joinville", "Joinville", "SC", -26.304, -48.846, "municipal", "hmsj_joinville", "inst_sc_smsjoinville"),
    ("pin_sms_florianopolis", "SMS-Florianópolis (MFC / APS Municipal)", "SMS-Floripa", "Florianópolis", "SC", -27.593, -48.554, "municipal", "sms_florianopolis", "inst_sc_smsflorianopolis"),
    ("pin_sms_palmas", "SMS-Palmas / FESP (Pró-Residência TO)", "FESP Palmas", "Palmas", "TO", -10.188, -48.326, "municipal", "sms_palmas", "inst_to_smspalmas"),
    ("pin_fmj_jundiai", "FMJ — Fac. Medicina de Jundiaí", "FMJ Jundiaí", "Jundiaí", "SP", -23.195, -46.885, "municipal", "fmj_jundiai", "inst_sp_fmj"),
    # Filantrópicos & Beneficentes (11 pins geográficos por cidade)
    ("pin_santa_casa_bh", "Santa Casa de Belo Horizonte (IBGP)", "Santa Casa BH", "Belo Horizonte", "MG", -19.924, -43.922, "privado", "santa_casa_bh", "inst_priv_mg_santacasabh"),
    ("pin_santa_casa_poa", "Santa Casa de Porto Alegre / UFCSPA", "Santa Casa POA", "Porto Alegre", "RS", -30.029, -51.221, "privado", "santa_casa_poa", "inst_rs_santacasa_poa"),
    ("pin_pequeno_principe", "Hospital Pequeno Príncipe (HPP/FPP)", "Peq. Príncipe", "Curitiba", "PR", -25.439, -49.283, "privado", "pequeno_principe", "inst_priv_pr_pequenoprincipe"),
    ("pin_santa_marcelina", "Casa de Saúde Santa Marcelina (Zona Leste)", "Sta Marcelina", "São Paulo", "SP", -23.553, -46.462, "privado", "santa_marcelina", "inst_priv_sp_santamarcelina"),
    ("pin_haoc_sp", "Hospital Alemão Oswaldo Cruz (HAOC)", "Oswaldo Cruz", "São Paulo", "SP", -23.569, -46.643, "privado", "haoc_sp", "inst_priv_sp_haoc"),
    ("pin_hcor_sp", "HCor (Assoc. Beneficente Síria)", "HCor SP", "São Paulo", "SP", -23.571, -46.643, "privado", "hcor_sp", "inst_priv_sp_hcor"),
    ("pin_hosp_amor", "Hospital de Amor (Fundação Pio XII)", "Hosp. de Amor", "Barretos", "SP", -20.583, -48.572, "privado", "hospital_amor_barretos", "inst_priv_sp_barretos"),
    ("pin_puc_campinas", "PUC-Campinas (Hosp. Celso Pierro)", "PUC-Campinas", "Campinas", "SP", -22.922, -47.120, "privado", "puc_campinas_sp", "inst_priv_sp_puccamp"),
    ("pin_puc_sorocaba", "PUC-SP (Conjunto Hospitalar Sorocaba)", "PUC-SP", "Sorocaba", "SP", -23.508, -47.460, "privado", "puc_campinas_sp", "inst_sp_puc_sorocaba"),
    ("pin_imip_recife", "IMIP (Inst. Med. Integral Fernando Figueira)", "IMIP Recife", "Recife", "PE", -8.065, -34.892, "privado", "imip_recife", "inst_priv_pe_imip"),
    ("pin_osid_ba", "Obras Sociais Irmã Dulce & Santa Izabel", "OSID / Sta Izabel", "Salvador", "BA", -12.930, -38.497, "privado", "osid_santa_izabel_ba", "inst_ba_osid_santaizabel"),
    # Paraíba (PB) — Editais Privados, Filantrópicos, Municipais, Estaduais e Federais
    ("pin_famene_pb", "FAMENE — Fac. Medicina Nova Esperança", "FAMENE (JP)", "João Pessoa", "PB", -7.207, -34.862, "privado", "famene_pb", "inst_priv_pb_famene"),
    ("pin_unifacisa_fpa_pb", "UNIFACISA / Fund. Pedro Américo (Hospital HELP)", "UNIFACISA / HELP", "Campina Grande", "PB", -7.248, -35.870, "privado", "unifacisa_pedro_americo_pb", "inst_priv_pb_unifacisa"),
    ("pin_sms_jp_pb", "SMS-João Pessoa (Rede Municipal — 52 vagas)", "SMS-João Pessoa", "João Pessoa", "PB", -7.120, -34.873, "municipal", "sms_jp_pb", "inst_pb_smsjp"),
    ("pin_unifip_patos_pb", "UNIFIP / SMS-Patos (Sertão PB — 54 vagas)", "UNIFIP / Patos", "Patos", "PB", -7.024, -37.280, "municipal", "unifip_sms_patos_pb", "inst_pb_unifip_patos"),
    ("pin_hnl_pb", "Hospital Napoleão Laureano (Oncologia PB)", "Hosp. Laureano", "João Pessoa", "PB", -7.131, -34.868, "privado", "hosp_napoleao_laureano_pb", "inst_priv_pb_laureano"),
    ("pin_ses_pb", "SES-PB / ESP-PB (Rede Estadual da Paraíba)", "SES-PB / ESP-PB", "João Pessoa", "PB", -7.125, -34.855, "estadual", "ses_pb_esp", "inst_pb_esppb"),
    ("pin_huac_pb", "HUAC-UFCG (ENARE — Campina Grande)", "HUAC-UFCG", "Campina Grande", "PB", -7.226, -35.891, "federal", "enare_enamed", "inst_pb_ufcg_cg"),
    ("pin_hujb_pb", "HUJB-UFCG (ENARE — Cajazeiras)", "HUJB-UFCG", "Cajazeiras", "PB", -6.889, -38.556, "federal", "enare_enamed", "inst_pb_ufcg_cajazeiras"),
    # Expansão Nacional: IES Privadas, Redes Educacionais, Comunitárias e Hospitais-Escola (5 Regiões)
    # Norte (10)
    ("pin_idomed_itacoatiara_am", "Estácio / IDOMED — Itacoatiara (AM)", "IDOMED Itacoatiara", "Itacoatiara", "AM", -3.143, -58.444, "privado", "idomed_estacio_rede", "inst_priv_am_itacoatiara"),
    ("pin_idomed_manacapuru_am", "Estácio / IDOMED — Manacapuru (AM)", "IDOMED Manacapuru", "Manacapuru", "AM", -3.299, -60.621, "privado", "idomed_estacio_rede", "inst_priv_am_manacapuru"),
    ("pin_idomed_castanhal_pa", "Estácio / IDOMED — Castanhal (PA)", "IDOMED Castanhal", "Castanhal", "PA", -1.297, -47.922, "privado", "idomed_estacio_rede", "inst_priv_pa_castanhal"),
    ("pin_afya_abaetetuba_pa", "Afya Fac. Ciências Médicas — Abaetetuba (PA)", "Afya Abaetetuba", "Abaetetuba", "PA", -1.721, -48.882, "privado", "afya_rede_nacional", "inst_priv_pa_abaetetuba"),
    ("pin_afya_braganca_pa", "Afya Fac. Ciências Médicas — Bragança (PA)", "Afya Bragança", "Bragança", "PA", -1.061, -46.773, "privado", "afya_rede_nacional", "inst_priv_pa_braganca"),
    ("pin_unijipa_ro", "Estácio UNIJIPA & FAMEJIPA — Ji-Paraná (RO)", "UNIJIPA/FAMEJIPA", "Ji-Paraná", "RO", -10.885, -61.951, "privado", "idomed_estacio_rede", "inst_priv_ro_unijipa"),
    ("pin_uninassau_cacoal_ro", "UNINASSAU — Cacoal (RO)", "UNINASSAU Cacoal", "Cacoal", "RO", -11.438, -61.447, "privado", "uninassau_asces_ne", "inst_priv_ro_cacoal"),
    ("pin_afya_palmas_to", "Afya Fac. Ciências Médicas — Palmas (TO)", "Afya Palmas", "Palmas", "TO", -10.212, -48.348, "privado", "afya_rede_nacional", "inst_priv_to_afya_palmas"),
    ("pin_afya_araguaina_to", "Afya Centro Universitário — Araguaína (TO)", "Afya Araguaína", "Araguaína", "TO", -7.191, -48.207, "privado", "afya_rede_nacional", "inst_priv_to_afya_araguaina"),
    ("pin_unirg_gurupi_to", "Universidade de Gurupi (UnirG / SMS-Gurupi)", "UnirG Gurupi", "Gurupi", "TO", -11.729, -49.068, "municipal", "unirg_gurupi_to", "inst_priv_to_unirg"),
    # Nordeste (26)
    ("pin_santacasa_maceio_al", "Santa Casa de Maceió (CONSESP — AL)", "Sta Casa Maceió", "Maceió", "AL", -9.665, -35.735, "privado", "santa_casa_maceio_al", "inst_priv_al_maceio"),
    ("pin_bahiana_ba", "Escola Bahiana de Medicina (EBMSP — SUS-BA)", "Bahiana Salvador", "Salvador", "BA", -12.985, -38.498, "privado", "bahiana_salvador_ba", "inst_priv_ba_bahiana"),
    ("pin_zarns_salvador_ba", "Zarns — Salvador (BA)", "Zarns Salvador", "Salvador", "BA", -12.942, -38.442, "privado", "imepac_zarns_rede", "inst_priv_ba_zarns"),
    ("pin_unesulbahia_ba", "UNESULBAHIA — Eunápolis (BA)", "UNESULBAHIA", "Eunápolis", "BA", -16.371, -39.580, "privado", "uninassau_asces_ne", "inst_priv_ba_unesulbahia"),
    ("pin_idomed_juazeiro_ba", "Estácio / IDOMED — Juazeiro (BA)", "IDOMED Juazeiro-BA", "Juazeiro", "BA", -9.416, -40.503, "privado", "idomed_estacio_rede", "inst_priv_ba_idomed_juazeiro"),
    ("pin_idomed_alagoinhas_ba", "Estácio / IDOMED — Alagoinhas (BA)", "IDOMED Alagoinhas", "Alagoinhas", "BA", -12.135, -38.419, "privado", "idomed_estacio_rede", "inst_priv_ba_idomed_alagoinhas"),
    ("pin_afya_itabuna_ba", "Afya — Itabuna (BA)", "Afya Itabuna", "Itabuna", "BA", -14.787, -39.278, "privado", "afya_rede_nacional", "inst_priv_ba_afya_itabuna"),
    ("pin_uninassau_barreiras_ba", "UNINASSAU — Barreiras (BA)", "UNINASSAU Barreiras", "Barreiras", "BA", -12.148, -44.996, "privado", "uninassau_asces_ne", "inst_priv_ba_uninassau_barreiras"),
    ("pin_unifaahf_lem_ba", "UNIFAAHF — Luís Eduardo Magalhães (BA)", "UNIFAAHF LEM", "Luís Eduardo Magalhães", "BA", -12.096, -45.786, "privado", "uninassau_asces_ne", "inst_priv_ba_unifaahf"),
    ("pin_unifametro_ce", "UNIFAMETRO — Fortaleza (CE)", "UNIFAMETRO", "Fortaleza", "CE", -3.729, -38.526, "privado", "uninassau_asces_ne", "inst_priv_ce_unifametro"),
    ("pin_idomed_caninde_ce", "Estácio / IDOMED — Canindé (CE)", "IDOMED Canindé", "Canindé", "CE", -4.358, -39.313, "privado", "idomed_estacio_rede", "inst_priv_ce_idomed_caninde"),
    ("pin_idomed_juazeiro_ce", "Estácio / IDOMED — Juazeiro do Norte (CE)", "IDOMED Juazeiro-CE", "Juazeiro do Norte", "CE", -7.213, -39.315, "privado", "idomed_estacio_rede", "inst_priv_ce_idomed_juazeironorte"),
    ("pin_idomed_quixada_ce", "Estácio / IDOMED — Quixadá (CE)", "IDOMED Quixadá", "Quixadá", "CE", -4.971, -39.015, "privado", "idomed_estacio_rede", "inst_priv_ce_idomed_quixada"),
    ("pin_idomed_iguatu_ce", "Estácio / IDOMED — Iguatu (CE)", "IDOMED Iguatu", "Iguatu", "CE", -6.359, -39.298, "privado", "idomed_estacio_rede", "inst_priv_ce_idomed_iguatu"),
    ("pin_idomed_saoluis_ma", "Fac. Ciências e Saúde / Tec. Adm. São Luís (IDOMED)", "IDOMED São Luís", "São Luís", "MA", -2.515, -44.275, "privado", "idomed_estacio_rede", "inst_priv_ma_idomed_slz1"),
    ("pin_fameac_ma", "FAMEAC / IDOMED — Açailândia (MA)", "FAMEAC/IDOMED", "Açailândia", "MA", -4.947, -47.504, "privado", "idomed_estacio_rede", "inst_priv_ma_fameac"),
    ("pin_unifacema_ma", "UniFacema — Caxias (MA)", "UniFacema Caxias", "Caxias", "MA", -4.859, -43.356, "privado", "uninassau_asces_ne", "inst_priv_ma_unifacema"),
    ("pin_afya_jaboatao_pe", "Afya — Recife / Jaboatão dos Guararapes (PE)", "Afya Recife/Jaboatão", "Jaboatão dos Guararapes", "PE", -8.163, -34.918, "privado", "afya_rede_nacional", "inst_priv_pe_afya_recife"),
    ("pin_asces_uninassau_caruaru_pe", "ASCES-UNITA & UNINASSAU — Caruaru (PE)", "ASCES/UNINASSAU", "Caruaru", "PE", -8.282, -35.976, "privado", "uninassau_asces_ne", "inst_priv_pe_asces"),
    ("pin_afya_garanhuns_pe", "Afya — Garanhuns (PE)", "Afya Garanhuns", "Garanhuns", "PE", -8.890, -36.496, "privado", "afya_rede_nacional", "inst_priv_pe_afya_garanhuns"),
    ("pin_fms_arcoverde_pe", "Fac. Medicina do Sertão (Grupo Mandic — Arcoverde/PE)", "FMS Mandic Arcoverde", "Arcoverde", "PE", -8.419, -37.053, "privado", "slmandic_sp_pe", "inst_priv_pe_mandic_arcoverde"),
    ("pin_unit_goiana_pe", "UNIT — Goiana (PE)", "UNIT Goiana", "Goiana", "PE", -7.560, -35.002, "privado", "unit_se_pe", "inst_priv_pe_unit_goiana"),
    ("pin_unifacid_pi", "UniFacid Wyden / IDOMED — Teresina (PI)", "UniFacid/IDOMED", "Teresina", "PI", -5.068, -42.785, "privado", "idomed_estacio_rede", "inst_priv_pi_unifacid"),
    ("pin_liga_cancer_rn", "Liga Contra o Câncer (FUNCITERN — Natal/RN)", "Liga Câncer RN", "Natal", "RN", -5.814, -35.206, "privado", "liga_cancer_rn", "inst_priv_rn_liga"),
    ("pin_unit_aracaju_se", "UNIT — Universidade Tiradentes (Aracaju/SE)", "UNIT Aracaju", "Aracaju", "SE", -10.971, -37.058, "privado", "unit_se_pe", "inst_priv_se_unit_aracaju"),
    ("pin_unit_estancia_se", "UNIT — Estância (SE)", "UNIT Estância", "Estância", "SE", -11.268, -37.438, "privado", "unit_se_pe", "inst_priv_se_unit_estancia"),
    # Centro-Oeste (7)
    ("pin_uniceub_df", "UniCEUB — Brasília (DF)", "UniCEUB", "Brasília", "DF", -15.767, -47.893, "privado", "uniceub_faciso_co", "inst_priv_df_uniceub"),
    ("pin_imepac_catalao_go", "IMEPAC — Catalão (GO)", "IMEPAC Catalão", "Catalão", "GO", -18.165, -47.944, "privado", "imepac_zarns_rede", "inst_priv_go_imepac_catalao"),
    ("pin_zarns_itumbiara_go", "Zarns — Itumbiara (GO)", "Zarns Itumbiara", "Itumbiara", "GO", -18.419, -49.215, "privado", "imepac_zarns_rede", "inst_priv_go_zarns_itumbiara"),
    ("pin_unimais_inhumas_go", "UNIMAIS — Inhumas (GO)", "UNIMAIS Inhumas", "Inhumas", "GO", -16.358, -49.496, "privado", "imepac_zarns_rede", "inst_priv_go_unimais_inhumas"),
    ("pin_faciso_sinop_mt", "FACISO — Sinop (MT)", "FACISO Sinop", "Sinop", "MT", -11.864, -55.502, "privado", "uniceub_faciso_co", "inst_priv_mt_faciso_sinop"),
    ("pin_unipantanal_mt", "Estácio do Pantanal (UNIPANTANAL — Cuiabá/MT)", "UNIPANTANAL/Estácio", "Cuiabá", "MT", -15.605, -56.096, "privado", "idomed_estacio_rede", "inst_priv_mt_unipantanal"),
    ("pin_santacasa_cg_ms", "Santa Casa de Campo Grande (CONSESP — MS)", "Sta Casa CG", "Campo Grande", "MS", -20.463, -54.611, "privado", "santa_casa_cg_ms", "inst_priv_ms_santacasacg"),
    # Sudeste (15)
    ("pin_emescam_es", "EMESCAM / Santa Casa de Vitória (ES)", "EMESCAM/HSCMV", "Vitória", "ES", -20.307, -40.308, "privado", "emescam_vitoria_es", "inst_priv_es_emescam"),
    ("pin_imepac_araguari_mg", "IMEPAC / HUSF — Araguari (MG)", "IMEPAC Araguari", "Araguari", "MG", -18.647, -48.187, "privado", "imepac_zarns_rede", "inst_priv_mg_imepac_araguari"),
    ("pin_zarns_pouso_alegre_mg", "Zarns — Pouso Alegre (MG)", "Zarns Pouso Alegre", "Pouso Alegre", "MG", -22.228, -45.936, "privado", "imepac_zarns_rede", "inst_priv_mg_zarns_pousoalegre"),
    ("pin_unifaj_extrema_mg", "Extrema — Local de Prova UniFAJ (curso Jaguariúna/SP)", "Extrema (Prova UniFAJ)", "Extrema", "MG", -22.854, -46.318, "privado", "unifaj_unifadra_sp", "inst_priv_mg_extrema_unifaj"),
    ("pin_idomed_rj", "Estácio / IDOMED — Vista Carioca & Città (RJ)", "IDOMED Rio", "Rio de Janeiro", "RJ", -22.903, -43.188, "privado", "idomed_estacio_rede", "inst_priv_rj_idomed_carioca"),
    ("pin_idomed_angra_rj", "Estácio / IDOMED — Angra dos Reis (RJ)", "IDOMED Angra", "Angra dos Reis", "RJ", -23.006, -44.318, "privado", "idomed_estacio_rede", "inst_priv_rj_idomed_angra"),
    ("pin_slmandic_campinas_sp", "São Leopoldo Mandic — Campinas (SP)", "Mandic Campinas", "Campinas", "SP", -22.915, -47.056, "privado", "slmandic_sp_pe", "inst_priv_sp_mandic"),
    ("pin_slmandic_araras_sp", "São Leopoldo Mandic — Araras (SP)", "Mandic Araras", "Araras", "SP", -22.357, -47.384, "privado", "slmandic_sp_pe", "inst_sp_mandic_araras"),
    ("pin_slmandic_limeira_sp", "São Leopoldo Mandic — Limeira (SP)", "Mandic Limeira", "Limeira", "SP", -22.564, -47.401, "privado", "slmandic_sp_pe", "inst_sp_mandic_limeira"),
    ("pin_idomed_rp_sp", "Estácio / IDOMED — Ribeirão Preto (SP)", "IDOMED Rib. Preto", "Ribeirão Preto", "SP", -21.202, -47.786, "privado", "idomed_estacio_rede", "inst_priv_sp_idomed_rp"),
    ("pin_unimes_santos_sp", "UNIMES — Univ. Metropolitana de Santos (SP)", "UNIMES Santos", "Santos", "SP", -23.959, -46.332, "privado", "unimes_santos_sp", "inst_priv_sp_unimes"),
    ("pin_unisa_sp", "UNISA — Univ. Santo Amaro / Grajaú (SP)", "UNISA São Paulo", "São Paulo", "SP", -23.679, -46.706, "privado", "unisa_sp", "inst_priv_sp_unisa"),
    ("pin_sao_camilo_sp", "Centro Univ. São Camilo (São Paulo/SP)", "São Camilo SP", "São Paulo", "SP", -23.591, -46.605, "privado", "sao_camilo_sp", "inst_priv_sp_saocamilo"),
    ("pin_unifaj_jaguariuna_sp", "UniFAJ — Sede do Curso (Jaguariúna/SP)", "UniFAJ Jaguariúna", "Jaguariúna", "SP", -22.704, -46.985, "privado", "unifaj_unifadra_sp", "inst_priv_sp_unifaj"),
    ("pin_unifadra_dracena_sp", "Unifadra — Dracena (SP)", "Unifadra Dracena", "Dracena", "SP", -21.482, -51.533, "privado", "unifaj_unifadra_sp", "inst_priv_sp_unifadra"),
    # Sul (8)
    ("pin_pucpr_curitiba_pr", "PUC-PR / Cajuru & Santa Casa (AMP — PR)", "PUC-PR Curitiba", "Curitiba", "PR", -25.451, -49.251, "privado", "pucpr_curitiba_pr", "inst_priv_pr_pucpr"),
    ("pin_pucrs_hsl_rs", "PUCRS — Hospital São Lucas (AMRIGS — Porto Alegre/RS)", "PUCRS / HSL", "Porto Alegre", "RS", -30.055, -51.174, "privado", "pucrs_hsl_rs", "inst_priv_rs_pucrs"),
    ("pin_upf_hsvp_atitus_rs", "Atitus / UPF / HSVP — Passo Fundo (RS)", "Passo Fundo (HSVP/Atitus)", "Passo Fundo", "RS", -28.262, -52.406, "privado", "passo_fundo_upf_hsvp_rs", "inst_priv_rs_passo_upf_atitus"),
    ("pin_idomed_jaragua_sc", "Estácio / IDOMED — Jaraguá do Sul (SC)", "IDOMED Jaraguá", "Jaraguá do Sul", "SC", -26.486, -49.067, "privado", "idomed_estacio_rede", "inst_priv_sc_idomed_jaragua"),
    ("pin_univali_itajai_sc", "UNIVALI — Itajaí (SC)", "UNIVALI Itajaí", "Itajaí", "SC", -26.915, -48.665, "privado", "comunitarias_sc", "inst_priv_sc_univali"),
    ("pin_unochapeco_sc", "UNOCHAPECÓ — Chapecó (SC)", "UNOCHAPECÓ", "Chapecó", "SC", -27.092, -52.665, "privado", "comunitarias_sc", "inst_priv_sc_unochapeco"),
    ("pin_unesc_criciuma_sc", "UNESC — Criciúma (SC)", "UNESC Criciúma", "Criciúma", "SC", -28.702, -49.406, "privado", "comunitarias_sc", "inst_priv_sc_unesc"),
    ("pin_univille_joinville_sc", "UNIVILLE — Joinville (SC)", "UNIVILLE Joinville", "Joinville", "SC", -26.254, -48.855, "privado", "comunitarias_sc", "inst_priv_sc_univille"),
    # Expansão Completa Rede Pública (Federais, Estaduais, Municipais & Forças Armadas nas 27 UFs)
    ("pin_fundhacre_ac", "FUNDHACRE — Fundação Hospital Estadual do Acre", "FUNDHACRE", "Rio Branco", "AC", -9.957, -67.856, "estadual", "enare_enamed", "inst_ac_fundhacre"),
    ("pin_ufam_hugv_am", "UFAM — Hosp. Univ. Getúlio Vargas (HUGV)", "HUGV-UFAM", "Manaus", "AM", -3.128, -60.011, "federal", "enare_enamed", "inst_am_ufam"),
    ("pin_uepa_pa", "UEPA — Univ. do Estado do Pará (Belém)", "UEPA Belém", "Belém", "PA", -1.437, -48.465, "estadual", "enare_enamed", "inst_pa_uepa"),
    ("pin_psupa_maraba_pa", "PSU-PA — Polo Regional Marabá (PA)", "PSU-PA Marabá", "Marabá", "PA", -5.368, -49.118, "estadual", "enare_enamed", "inst_pa_psupa"),
    ("pin_psupa_santarem_pa", "PSU-PA — Polo Regional Santarém (PA)", "PSU-PA Santarém", "Santarém", "PA", -2.443, -54.708, "estadual", "enare_enamed", "inst_pa_psupa"),
    ("pin_arypinheiro_ro", "Hospital de Base Dr. Ary Pinheiro (RO)", "HB Ary Pinheiro", "Porto Velho", "RO", -8.782, -63.881, "estadual", "enare_enamed", "inst_ro_arypinheiro"),
    ("pin_ufrr_rr", "UFRR — Univ. Federal de Roraima (Boa Vista)", "UFRR", "Boa Vista", "RR", 2.833, -60.694, "federal", "enare_enamed", "inst_rr_ufrr"),
    ("pin_uft_palmas_to", "UFT — Univ. Federal do Tocantins (Palmas)", "UFT Palmas", "Palmas", "TO", -10.178, -48.361, "federal", "enare_enamed", "inst_to_uft"),
    ("pin_ufnt_araguaina_to", "UFNT — HDT Univ. Fed. Norte do Tocantins", "UFNT / HDT", "Araguaína", "TO", -7.194, -48.221, "federal", "enare_enamed", "inst_to_ufnt"),
    ("pin_uncisal_al", "UNCISAL — Univ. Estadual Ciências da Saúde AL", "UNCISAL", "Maceió", "AL", -9.677, -35.756, "estadual", "enare_enamed", "inst_al_uncisal"),
    ("pin_susba_feira_ba", "SUS-BA — Polo Feira de Santana (HGCA)", "SUS-BA Feira", "Feira de Santana", "BA", -12.266, -38.966, "estadual", "sus_ba", "inst_ba_susba"),
    ("pin_susba_conquista_ba", "SUS-BA — Polo Vitória da Conquista (HGVC)", "SUS-BA Conquista", "Vitória da Conquista", "BA", -14.866, -40.839, "estadual", "sus_ba", "inst_ba_susba"),
    ("pin_susba_jequie_ba", "SUS-BA — Polo Jequié (HGPV)", "SUS-BA Jequié", "Jequié", "BA", -13.858, -40.083, "estadual", "sus_ba", "inst_ba_susba"),
    ("pin_ufca_barbalha_ce", "UFCA — Univ. Federal do Cariri (Barbalha)", "UFCA Barbalha", "Barbalha", "CE", -7.305, -39.304, "federal", "surce_ce", "inst_ce_ufca"),
    ("pin_ufc_sobral_ce", "UFC — Campus Sobral (ENARE)", "UFC Sobral", "Sobral", "CE", -3.688, -40.349, "federal", "surce_ce", "inst_ce_ufc"),
    ("pin_uema_ma", "UEMA — Univ. Estadual do Maranhão (São Luís)", "UEMA São Luís", "São Luís", "MA", -2.578, -44.209, "estadual", "enare_enamed", "inst_ma_uema"),
    ("pin_sesma_imperatriz_ma", "SES-MA — Hosp. Macrorregional de Imperatriz", "SES-MA Imperatriz", "Imperatriz", "MA", -5.526, -47.491, "estadual", "enare_enamed", "inst_ma_imperatriz"),
    ("pin_smscg_pb", "SMS-Campina Grande (Rede Municipal PB)", "SMS Campina Grande", "Campina Grande", "PB", -7.230, -35.881, "municipal", "ses_pb_esp", "inst_pb_smscg"),
    ("pin_ufpe_recife_pe", "UFPE — HC-UFPE (Recife)", "HC-UFPE", "Recife", "PE", -8.046, -34.946, "federal", "ses_pe", "inst_pe_ufpe"),
    ("pin_univasf_petrolina_pe", "UNIVASF — HU-UNIVASF (Petrolina)", "HU-UNIVASF", "Petrolina", "PE", -9.389, -40.502, "federal", "enare_enamed", "inst_pe_univasf"),
    ("pin_upe_garanhuns_pe", "UPE — Campus Garanhuns (SES-PE)", "UPE Garanhuns", "Garanhuns", "PE", -8.882, -36.492, "estadual", "ses_pe", "inst_pe_upe_garanhuns"),
    ("pin_upe_serratalhada_pe", "UPE — Campus Serra Talhada (SES-PE)", "UPE Serra Talhada", "Serra Talhada", "PE", -7.991, -38.296, "estadual", "ses_pe", "inst_pe_upe_serratalhada"),
    ("pin_uespi_pi", "UESPI — Hosp. Getúlio Vargas (Teresina)", "UESPI / HGV", "Teresina", "PI", -5.092, -42.801, "estadual", "enare_enamed", "inst_pi_uespi"),
    ("pin_emcm_caico_rn", "EMCM-UFRN — Multicampi Caicó (RN)", "EMCM Caicó", "Caicó", "RN", -6.458, -37.097, "federal", "enare_enamed", "inst_rn_emcm_caico"),
    ("pin_uern_ufersa_rn", "UERN & UFERSA — Mossoró (RN)", "UERN/UFERSA", "Mossoró", "RN", -5.188, -37.344, "estadual", "enare_enamed", "inst_rn_uern"),
    ("pin_hfa_df", "HFA — Hospital das Forças Armadas (DF)", "HFA Brasília", "Brasília", "DF", -15.799, -47.935, "federal", "forcas_armadas", "inst_df_hfa"),
    ("pin_hcufg_go", "UFG / HC-UFG (EBSERH — Goiânia)", "HC-UFG", "Goiânia", "GO", -16.679, -49.243, "federal", "enare_enamed", "inst_go_hcufg"),
    ("pin_unemat_caceres_mt", "UNEMAT — Cáceres (MT)", "UNEMAT Cáceres", "Cáceres", "MT", -16.071, -57.678, "estadual", "enare_enamed", "inst_mt_unemat"),
    ("pin_ufr_rondonopolis_mt", "UFR — Univ. Federal de Rondonópolis (MT)", "UFR Rondonópolis", "Rondonópolis", "MT", -16.470, -54.635, "federal", "enare_enamed", "inst_mt_ufr"),
    ("pin_sms_sinop_mt", "SMS-Sinop — Rede Municipal (MT)", "SMS Sinop", "Sinop", "MT", -11.855, -55.515, "municipal", "enare_enamed", "inst_mt_smssinop"),
    ("pin_ufgd_dourados_ms", "UFGD — HU-UFGD (Dourados / MS)", "HU-UFGD", "Dourados", "MS", -22.221, -54.806, "federal", "enare_enamed", "inst_ms_ufgd"),
    ("pin_icepi_es", "ICEPi / SESA-ES (Vitória / ES)", "ICEPi ES", "Vitória", "ES", -20.315, -40.312, "estadual", "enare_enamed", "inst_es_icepi"),
    ("pin_smsbh_mg", "SMS-BH — Rede Municipal Belo Horizonte", "SMS-BH", "Belo Horizonte", "MG", -19.918, -43.938, "municipal", "psu_mg", "inst_mg_smsbh"),
    ("pin_ufla_mg", "UFLA — Univ. Federal de Lavras (MG)", "UFLA Lavras", "Lavras", "MG", -21.245, -45.000, "federal", "enare_enamed", "inst_mg_ufla"),
    ("pin_ufop_mg", "UFOP — Univ. Federal de Ouro Preto (MG)", "UFOP", "Ouro Preto", "MG", -20.385, -43.503, "federal", "enare_enamed", "inst_mg_ufop"),
    ("pin_uftm_uberaba_mg", "UFTM — HC-UFTM (Uberaba / MG)", "HC-UFTM", "Uberaba", "MG", -19.756, -47.932, "federal", "enare_enamed", "inst_mg_uftm"),
    ("pin_ufu_uberlandia_mg", "UFU — HC-UFU (Uberlândia / MG)", "HC-UFU", "Uberlândia", "MG", -18.886, -48.261, "federal", "enare_enamed", "inst_mg_ufu"),
    ("pin_unimontes_mg", "UNIMONTES — HUCF (Montes Claros / MG)", "UNIMONTES", "Montes Claros", "MG", -16.728, -43.861, "estadual", "psu_mg", "inst_mg_unimontes"),
    ("pin_ufvjm_diamantina_mg", "UFVJM — Diamantina & Teófilo Otoni (MG)", "UFVJM", "Diamantina", "MG", -18.245, -43.600, "federal", "enare_enamed", "inst_mg_ufvjm"),
    ("pin_unifal_alfenas_mg", "UNIFAL-MG — Alfenas (MG)", "UNIFAL-MG", "Alfenas", "MG", -21.426, -45.947, "federal", "enare_enamed", "inst_mg_unifal"),
    ("pin_hmgv_gv_mg", "Hospital Municipal de Governador Valadares", "HMGV Valadares", "Governador Valadares", "MG", -18.854, -41.949, "municipal", "psu_mg", "inst_mg_hmgv"),
    ("pin_uff_niteroi_rj", "UFF — Hosp. Univ. Antônio Pedro (HUAP)", "HUAP-UFF", "Niterói", "RJ", -22.897, -43.116, "federal", "enare_enamed", "inst_rj_uff"),
    ("pin_fiocruz_rj", "Fiocruz (INI / IFF) & INCA / INTO (RJ)", "Fiocruz/INCA", "Rio de Janeiro", "RJ", -22.875, -43.245, "federal", "enare_enamed", "inst_rj_fiocruz"),
    ("pin_sms_macae_rj", "SMS-Macaé — HPM Macaé (RJ)", "SMS Macaé", "Macaé", "RJ", -22.371, -41.786, "municipal", "ses_rj", "inst_rj_smsmacae"),
    ("pin_usp_bauru_sp", "USP / FMBRU — HC Bauru (SP)", "USP Bauru", "Bauru", "SP", -22.324, -49.087, "estadual", "usp_rp", "inst_sp_uspbauru"),
    ("pin_ufscar_saocarlos_sp", "UFSCar — HU-UFSCar (São Carlos / SP)", "HU-UFSCar", "São Carlos", "SP", -21.996, -47.882, "federal", "enare_enamed", "inst_sp_ufscar"),
    ("pin_uel_londrina_pr", "UEL — HU-UEL (Londrina / PR)", "HU-UEL", "Londrina", "PR", -23.321, -51.132, "estadual", "amp_pr", "inst_pr_uel"),
    ("pin_uem_maringa_pr", "UEM — HUM (Maringá / PR)", "HUM-UEM", "Maringá", "PR", -23.404, -51.939, "estadual", "amp_pr", "inst_pr_uem"),
    ("pin_uepg_pontagrossa_pr", "UEPG — HU-UEPG (Ponta Grossa / PR)", "HU-UEPG", "Ponta Grossa", "PR", -25.091, -50.161, "estadual", "amp_pr", "inst_pr_uepg"),
    ("pin_unicentro_guarapuava_pr", "UNICENTRO — Guarapuava (PR)", "UNICENTRO", "Guarapuava", "PR", -25.390, -51.462, "estadual", "amp_pr", "inst_pr_unicentro"),
    ("pin_unioeste_cascavel_pr", "UNIOESTE — HUOP (Cascavel / PR)", "HUOP Cascavel", "Cascavel", "PR", -24.955, -53.455, "estadual", "amp_pr", "inst_pr_unioeste"),
    ("pin_sms_foz_pr", "SMS Foz do Iguaçu — Hosp. Germano Lauck", "SMS Foz", "Foz do Iguaçu", "PR", -25.547, -54.588, "municipal", "amp_pr", "inst_pr_smsfoz"),
    ("pin_ufpel_rs", "UFPel — HE-UFPel (Pelotas / RS)", "HE-UFPel", "Pelotas", "RS", -31.765, -52.342, "federal", "enare_enamed", "inst_rs_ufpel"),
    ("pin_furg_rs", "FURG — HU-FURG (Rio Grande / RS)", "HU-FURG", "Rio Grande", "RS", -32.035, -52.098, "federal", "enare_enamed", "inst_rs_furg"),
    ("pin_unipampa_bage_rs", "UNIPAMPA — Bagé & Fronteira Oeste (RS)", "UNIPAMPA", "Bagé", "RS", -31.328, -54.106, "federal", "enare_enamed", "inst_rs_unipampa"),
    ("pin_ghc_poa_rs", "GHC — Grupo Hospitalar Conceição (POA/RS)", "GHC POA", "Porto Alegre", "RS", -30.014, -51.157, "federal", "amrigs", "inst_rs_ghc"),
    ("pin_blumenau_mfc_sc", "Prefeitura de Blumenau — MFC (SC)", "SMS Blumenau", "Blumenau", "SC", -26.919, -49.066, "municipal", "comunitarias_sc", "inst_sc_blumenau"),
    ("pin_hro_chapeco_sc", "Rede Pública Regional de Chapecó (HRO/SC)", "HRO Chapecó", "Chapecó", "SC", -27.101, -52.615, "municipal", "comunitarias_sc", "inst_sc_chapeco"),
]


def load_or_fetch_geojson() -> dict:
    if GEO_CACHE.exists():
        return json.loads(GEO_CACHE.read_text(encoding="utf-8"))
    GEO_CACHE.parent.mkdir(parents=True, exist_ok=True)
    ctx = ssl.create_default_context()
    req = urllib.request.Request(IBGE_URL, headers={"User-Agent": "RoadmapMedicina/1.0", "Accept": "application/vnd.geo+json"})
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}), urllib.request.HTTPSHandler(context=ctx))
    with opener.open(req, timeout=25) as resp:
        raw = resp.read().decode("utf-8")
    data = json.loads(raw)
    GEO_CACHE.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
    return data


def project_raw(lon: float, lat: float) -> tuple[float, float]:
    # Projeção equiretangular centrada no Brasil (-14° lat) para preservar proporções
    cos_lat = math.cos(math.radians(-14.0))
    return (lon * cos_lat, -lat)


def ring_area_centroid(ring: list[list[float]]) -> tuple[float, float, float]:
    if len(ring) < 3:
        return (0.0, 0.0, 0.0)
    pts = [project_raw(p[0], p[1]) for p in ring]
    area2 = 0.0
    cx = 0.0
    cy = 0.0
    for i in range(len(pts)):
        x0, y0 = pts[i]
        x1, y1 = pts[(i + 1) % len(pts)]
        cross = x0 * y1 - x1 * y0
        area2 += cross
        cx += (x0 + x1) * cross
        cy += (y0 + y1) * cross
    if abs(area2) < 1e-9:
        avg_x = sum(p[0] for p in pts) / len(pts)
        avg_y = sum(p[1] for p in pts) / len(pts)
        return (0.001, avg_x, avg_y)
    return (abs(area2) * 0.5, cx / (3.0 * area2), cy / (3.0 * area2))


def main() -> None:
    geo = load_or_fetch_geojson()
    features = geo.get("features", [])
    assert len(features) >= 27, f"Expected 27 UF features, got {len(features)}"

    # Calcular bounding box global em coordenadas projetadas
    min_x, max_x = float("inf"), float("-inf")
    min_y, max_y = float("inf"), float("-inf")

    parsed_feats = []
    for feat in features:
        props = feat.get("properties", {})
        cod = str(props.get("codarea") or props.get("CD_UF") or props.get("id") or "")
        if cod not in IBGE_TO_UF:
            continue
        uf, name, region = IBGE_TO_UF[cod]
        geom = feat.get("geometry", {})
        gtype = geom.get("type")
        coords = geom.get("coordinates", [])
        polygons = [coords] if gtype == "Polygon" else (coords if gtype == "MultiPolygon" else [])

        best_area = -1.0
        best_cx, best_cy = 0.0, 0.0
        for poly in polygons:
            for ring in poly:
                for pt in ring:
                    px, py = project_raw(pt[0], pt[1])
                    min_x = min(min_x, px)
                    max_x = max(max_x, px)
                    min_y = min(min_y, py)
                    max_y = max(max_y, py)
            if poly:
                ar, cx, cy = ring_area_centroid(poly[0])
                if ar > best_area:
                    best_area, best_cx, best_cy = ar, cx, cy

        parsed_feats.append((cod, uf, name, region, polygons, best_cx, best_cy))

    assert len(parsed_feats) == 27, f"Expected 27 mapped UFs, got {len(parsed_feats)}"

    vw, vh = 680.0, 680.0
    pad = 26.0
    span_x = max_x - min_x
    span_y = max_y - min_y
    scale = min((vw - 2 * pad) / span_x, (vh - 2 * pad) / span_y)
    off_x = (vw - span_x * scale) * 0.5 - min_x * scale
    off_y = (vh - span_y * scale) * 0.5 - min_y * scale

    def to_svg(lon: float, lat: float) -> tuple[float, float]:
        px, py = project_raw(lon, lat)
        return (round(px * scale + off_x, 1), round(py * scale + off_y, 1))

    states_out = []
    for cod, uf, name, region, polygons, cx_raw, cy_raw in sorted(parsed_feats, key=lambda r: r[1]):
        d_parts = []
        uf_min_x, uf_max_x = float("inf"), float("-inf")
        uf_min_y, uf_max_y = float("inf"), float("-inf")
        for poly in polygons:
            for ring in poly:
                pts = [to_svg(p[0], p[1]) for p in ring]
                if not pts:
                    continue
                for sx_pt, sy_pt in pts:
                    uf_min_x = min(uf_min_x, sx_pt)
                    uf_max_x = max(uf_max_x, sx_pt)
                    uf_min_y = min(uf_min_y, sy_pt)
                    uf_max_y = max(uf_max_y, sy_pt)
                cmds = [f"M{pts[0][0]},{pts[0][1]}"]
                for x, y in pts[1:]:
                    cmds.append(f"L{x},{y}")
                cmds.append("Z")
                d_parts.append("".join(cmds))
        states_out.append({
            "uf": uf,
            "name": name,
            "region": region,
            "d": " ".join(d_parts),
            "lx": round(cx_raw * scale + off_x, 1),
            "ly": round(cy_raw * scale + off_y, 1),
            "bbox": [round(uf_min_x, 1), round(uf_min_y, 1), round(uf_max_x, 1), round(uf_max_y, 1)],
        })

    # Projetar pins e aplicar micro-dispersão determinística quando pins estão muito próximos (< 9px)
    placed_coords: list[tuple[float, float]] = []
    pins_out = []
    for idx, row in enumerate(RAW_PINS):
        pid, label, short_lbl, city, uf, lat, lon, sphere, proc_id = row[:9]
        inst_id = row[9] if len(row) > 9 else ""
        sx, sy = to_svg(lon, lat)
        # Se houver sobreposição próxima (< 8.5 px), deslocar em espiral leve ao redor da cidade real
        orig_x, orig_y = sx, sy
        attempt = 0
        while any((sx - ox) ** 2 + (sy - oy) ** 2 < 60.0 for ox, oy in placed_coords) and attempt < 40:
            attempt += 1
            ang = attempt * 0.92 + (idx % 3) * 0.25
            rad = 7.7 + (attempt // 6) * 5.8
            sx = round(orig_x + math.cos(ang) * rad, 1)
            sy = round(orig_y + math.sin(ang) * rad, 1)
        placed_coords.append((sx, sy))
        pin_obj = {
            "id": pid,
            "label": label,
            "shortLabel": short_lbl,
            "city": city,
            "uf": uf,
            "sphere": sphere,
            "processId": proc_id,
            "x": sx,
            "y": sy,
        }
        if inst_id:
            pin_obj["institutionId"] = inst_id
        pins_out.append(pin_obj)

    payload = {
        "viewBox": "0 0 680 680",
        "sourceLabel": "Malha Territorial IBGE v3 (27 UFs) + Coordenadas Municipais",
        "states": states_out,
        "pins": pins_out,
    }

    js_txt = (
        "/**\n"
        " * mapa_brasil_editais_residencia.js — Malha Vetorial IBGE (27 UFs) & Pins Geográficos (Gerado automaticamente)\n"
        " * Compatível estritamente com ES2017 e 100% offline.\n"
        " */\n"
        "(function (global) {\n"
        '  "use strict";\n\n'
        "  var R = global.StudyRoadmap;\n"
        '  if (!R || typeof R.registerResidencyObservatory !== "function") return;\n\n'
        "  R.registerResidencyObservatory({\n"
        "    brazilMap: " + json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + "\n"
        "  });\n"
        "})(window);\n"
    )
    OUT_JS.write_text(js_txt, encoding="utf-8")
    print(json.dumps({
        "states": len(states_out),
        "pins": len(pins_out),
        "outBytes": len(js_txt.encode("utf-8")),
        "geoCacheUsed": GEO_CACHE.exists(),
    }))


if __name__ == "__main__":
    main()
