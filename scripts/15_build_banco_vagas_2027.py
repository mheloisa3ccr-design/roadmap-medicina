#!/usr/bin/env python3
"""
15_build_banco_vagas_2027.py
Consolida o Banco de Dados Estruturado de Vagas, Editais e Comparativos 2020–2027:
  1) Diretório oficial dos portais 2027 (6 nacionais/unificados + 27 UFs públicas + 6 links diretos c/v).
  2) Tabela histórica comparativa 2020–2027 (vagas, delta 2026->2027, retificações como SUS-SP 1.405 vs 1.385).
  3) Distribuição regional das vagas divulgadas 2027 + status dos portais.
  4) Banco estruturado de 13 colunas (incluindo levantamento nacional público de Neurocirurgia 2027).
  5) Exportação CSV UTF-8 BOM de Neurocirurgia Pública 2027.

Todas as URLs são limpas (sem parâmetros de rastreamento utm_source/sck).
Dados não publicados oficialmente são sinalizados como "N/D oficial" / "Aguardando publicação".
Saída JS estritamente compatível com ES2017 (Safari iOS 12+ / macOS WebKit).
"""

from __future__ import annotations

import csv
import datetime as dt
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LIVE_JSON = ROOT / "data" / "weekly_audits" / "residency_editais_live.json"
OUT_JS = ROOT / "data" / "modules" / "banco_vagas_editais_2027.js"
OUT_JSON = ROOT / "data" / "extracted" / "banco_vagas_editais_2027.json"
OUT_CSV_NEURO = ROOT / "data" / "extracted" / "neurocirurgia_publicas_2027.csv"


def load_live_portals_map() -> tuple[str, dict[str, dict]]:
    if not LIVE_JSON.exists():
        return dt.datetime.now().strftime("%Y-%m-%d"), {}
    data = json.loads(LIVE_JSON.read_text(encoding="utf-8"))
    by_id = {}
    for p in data.get("portals", []):
        if isinstance(p, dict) and p.get("id"):
            by_id[p["id"]] = p
    return str(data.get("lastCheckedDate", dt.datetime.now().strftime("%Y-%m-%d"))), by_id


def build_portals_directory(live_map: dict[str, dict]) -> list[dict]:
    # Tuplas: (id, group, region, uf, city, institution, processName, isPublic, isMixed, hasCv,
    #          vagas2027, vagas2027Label, editalRef, deadlineOrStatus, editalUrl, concorrenciaUrl, resultadoUrl)
    raw = [
        # --- 6 PROCESSOS NACIONAIS & UNIFICADOS ---
        (
            "portal_enare_2026_fgv", "nacional_unificado", "Nacional", "BR", "Brasil (multiestado)",
            "ENARE / EBSERH (FGV)", "ENARE 2026/2027", True, True, False,
            None, "~8.287 (ref. 2026 · mapa FGV 2027)", "Editais AD & Pré-requisito",
            "Consultar mapa de instituições e vagas (filtrar públicas)",
            "https://enare2026.conhecimento.fgv.br/",
            "https://enare2026.conhecimento.fgv.br/",
            "https://enare2026.conhecimento.fgv.br/",
        ),
        (
            "portal_aremg", "nacional_unificado", "Sudeste", "MG", "Belo Horizonte e polos MG",
            "AREMG / PSU-MG", "PSU-MG 2027", True, True, False,
            1425, "1.425 vagas divulgadas", "Processo Unificado 2027",
            "Editais, retificações, instituições e convocações",
            "https://www.aremg.org.br/processos-atuais",
            "",
            "https://www.aremg.org.br/processos-atuais",
        ),
        (
            "portal_psu_go_2027", "nacional_unificado", "Centro-Oeste", "GO", "Goiânia e polos GO",
            "Instituto Verbena / UFG · SES-GO", "PSU-GO 2027", True, False, False,
            219, "219 vagas SES-GO", "Edital COREME-SES 2027",
            "Inscrições, cronograma e resultados no portal",
            "https://sistemas.institutoverbena.ufg.br/2027/coreme-ses/",
            "",
            "https://sistemas.institutoverbena.ufg.br/2027/coreme-ses/",
        ),
        (
            "portal_iaupe", "nacional_unificado", "Nordeste", "PE", "Recife e interior PE",
            "UPENET / IAUPE · SES-PE", "SUS-PE 2027", True, True, True,
            995, "995 vagas", "Edital SUS-PE 2027",
            "Concorrência geral, inscritos, provas e gabaritos publicados",
            "https://www.upenet.com.br/concursos/2027/27_RED_MED/",
            "https://www.upenet.com.br/concursos/2027/27_RED_MED/",
            "https://www.upenet.com.br/concursos/2027/27_RED_MED/",
        ),
        (
            "portal_psu_pa_2027", "nacional_unificado", "Norte", "PA", "Belém, Santarém e Marabá",
            "PROSEL / UEPA (6 inst. públicas/SMS)", "PSU-PA 2027", True, False, False,
            None, "Aguardando quadro consolidado", "Edital nº 148/2026",
            "UEPA, Ophir Loyola, Santa Casa PA, Gaspar Vianna, Metropolitano e SMS Belém",
            "https://prosel.uepa.br/rm2027/",
            "",
            "https://prosel.uepa.br/rm2027/",
        ),
        (
            "portal_psu_al_2027", "nacional_unificado", "Nordeste", "AL", "Maceió e polos AL",
            "Strix Educação / ALAEM · H. Metropolitano", "PSU-AL 2027", True, True, False,
            10, "10 vagas confirmadas (H. Metropolitano AL)", "PSU-AL 2027",
            "Inscrições até 06/01/2027 (comunicado 26/12/2026)",
            "https://strixeducacao.com.br/evento/alaem-processo-seletivo-unificado-de-residencia-medica-alagoas-2027/",
            "",
            "",
        ),
        # --- NORTE ---
        ("portal_enare_ac", "estadual_publico", "Norte", "AC", "Rio Branco", "UFAC / Rede estadual AC", "ENARE 2026/2027 (AC)", True, True, False, None, "Pool ENARE (filtrar UFAC/AC)", "ENARE / Editais próprios", "Acompanhar anexos FGV", "https://enare2026.conhecimento.fgv.br/", "", ""),
        ("portal_enare_am", "estadual_publico", "Norte", "AM", "Manaus", "UFAM / HUGV e rede AM", "ENARE 2026/2027 (AM)", True, True, False, None, "Pool ENARE (filtrar UFAM)", "ENARE 2026/2027", "Acompanhar anexos FGV", "https://enare2026.conhecimento.fgv.br/", "", ""),
        ("portal_enare_ap", "estadual_publico", "Norte", "AP", "Macapá", "UNIFAP", "ENARE 2026/2027 (AP)", True, True, False, None, "Pool ENARE (filtrar UNIFAP)", "ENARE 2026/2027", "Acompanhar mapa de vagas FGV", "https://enare2026.conhecimento.fgv.br/", "", ""),
        ("portal_enare_ro", "estadual_publico", "Norte", "RO", "Porto Velho", "UNIR / Rede estadual RO", "ENARE 2026/2027 (RO)", True, True, False, None, "Pool ENARE (filtrar UNIR)", "ENARE 2026/2027", "Acompanhar publicações FGV", "https://enare2026.conhecimento.fgv.br/", "", ""),
        ("portal_enare_rr", "estadual_publico", "Norte", "RR", "Boa Vista", "UFRR", "ENARE 2026/2027 (RR)", True, True, False, None, "Pool ENARE (filtrar UFRR)", "ENARE 2026/2027", "Acompanhar mapa de vagas FGV", "https://enare2026.conhecimento.fgv.br/", "", ""),
        (
            "portal_palmas_mfc_2027", "estadual_publico", "Norte", "TO", "Palmas",
            "SMS Palmas / ESP Palmas", "Seleção MFC Palmas 2027", True, False, False,
            20, "20 vagas (MFC)", "Edital MFC 2027",
            "Inscrições: 07/12/2026 a 04/01/2027",
            "https://portal.palmas.to.gov.br/core/noticias/saude-abre-selecao-com-20-vagas-para-residencia-medica-em-medicina-de-familia-e-comunidade/",
            "",
            "",
        ),
        # --- NORDESTE ---
        ("portal_sesab_ba", "estadual_publico", "Nordeste", "BA", "Salvador e polos BA", "SESAB / Rede Estadual BA", "SUS-BA / SESAB 2027", True, False, False, None, "Acompanhar edital SESAB/ENARE", "Editais SESAB", "Portal oficial SESAB + ENARE", "https://www.saude.ba.gov.br/", "", ""),
        ("portal_esp_ce", "estadual_publico", "Nordeste", "CE", "Fortaleza, Sobral e Barbalha", "ESP-CE / UFC / UFCA", "SURCE / ESP-CE / ENARE", True, True, False, None, "Pool ENARE / ESP-CE", "Editais ESP-CE", "Consultar anexos públicos", "https://www.esp.ce.gov.br/", "", ""),
        ("portal_enare_ma", "estadual_publico", "Nordeste", "MA", "São Luís, Imperatriz e Pinheiro", "UFMA / HU-UFMA", "ENARE 2026/2027 (MA)", True, True, False, None, "Pool ENARE (filtrar UFMA)", "ENARE 2026/2027", "Acompanhar FGV", "https://enare2026.conhecimento.fgv.br/", "", ""),
        ("portal_ufpb_coreme", "estadual_publico", "Nordeste", "PB", "João Pessoa", "COREME / UFPB (HULW)", "UFPB / ENARE 2027", True, False, False, None, "Acompanhar COREME/UFPB", "Portal COREME/UFPB", "Editais próprios + ENARE", "https://www.ccm.ufpb.br/residencia/", "", ""),
        ("portal_ufcg_pb", "estadual_publico", "Nordeste", "PB", "Campina Grande e Cajazeiras", "UFCG", "UFCG / Editais próprios", True, False, False, None, "Acompanhar portal UFCG", "Editais UFCG", "Acompanhar publicações", "https://www.ufcg.edu.br/", "", ""),
        ("portal_ufpe_coreme", "estadual_publico", "Nordeste", "PE", "Recife", "COREME / UFPE (HC-UFPE)", "UFPE Residências", True, False, False, None, "Consultar portal UFPE", "Programas UFPE", "Integrado a editais federais", "https://agencia.ufpe.br/cursos/residencias", "", ""),
        ("portal_upe_pe", "estadual_publico", "Nordeste", "PE", "Recife, Caruaru, Garanhuns", "UPE", "UPE / SUS-PE 2027", True, False, True, None, "Integrado ao SUS-PE (995v)", "SUS-PE 2027", "Ver concorrência na UPENET", "https://www.upe.br/", "https://www.upenet.com.br/concursos/2027/27_RED_MED/", ""),
        ("portal_ufpi_pi", "estadual_publico", "Nordeste", "PI", "Teresina e Parnaíba", "UFPI / UFDPar", "ENARE / UFPI 2027", True, True, False, None, "Pool ENARE (filtrar UFPI)", "ENARE 2026/2027", "Acompanhar UFPI e FGV", "https://www.ufpi.br/", "", ""),
        (
            "portal_funcitern_uern_2027", "estadual_publico", "Nordeste", "RN", "Mossoró",
            "COREME / UERN (FUNCITERN)", "UERN 2027", True, False, True,
            None, "Consultar edital FUNCITERN", "Editais COREME/UERN 2027",
            "Editais, homologados, ensalamento e gabaritos publicados",
            "https://www.funcitern.org.br/selecaocoreme",
            "https://www.funcitern.org.br/selecaocoreme",
            "https://www.funcitern.org.br/selecaocoreme",
        ),
        ("portal_ufrn_rn", "estadual_publico", "Nordeste", "RN", "Natal", "UFRN (HUOL)", "UFRN / ENARE 2027", True, True, False, None, "Pool ENARE / UFRN", "Portal UFRN", "Acompanhar editais institucionais", "https://www.ufrn.br/", "", ""),
        ("portal_ufs_se", "estadual_publico", "Nordeste", "SE", "Aracaju e Lagarto", "UFS", "UFS / ENARE 2027", True, True, False, None, "Pool ENARE (filtrar UFS)", "ENARE 2026/2027", "Acompanhar UFS e FGV", "https://www.ufs.br/", "", ""),
        # --- CENTRO-OESTE ---
        ("portal_ses_df", "estadual_publico", "Centro-Oeste", "DF", "Brasília", "SES-DF / UnB", "SES-DF / ENARE 2027", True, False, False, None, "Acompanhar portal SES-DF", "Processos SES-DF", "Consultar editais vigentes", "https://www.saude.df.gov.br/", "", ""),
        ("portal_ufmt_mt", "estadual_publico", "Centro-Oeste", "MT", "Cuiabá, Sinop e Rondonópolis", "UFMT / UFR", "UFMT / ENARE 2027", True, True, False, None, "Pool ENARE (filtrar UFMT/UFR)", "ENARE 2026/2027", "Acompanhar UFMT e FGV", "https://www.ufmt.br/", "", ""),
        ("portal_ufms_ms", "estadual_publico", "Centro-Oeste", "MS", "Campo Grande e Dourados", "UFMS / UFGD", "UFMS / ENARE 2027", True, True, False, None, "Pool ENARE (filtrar UFMS/UFGD)", "ENARE 2026/2027", "Acompanhar UFMS e FGV", "https://www.ufms.br/", "", ""),
        # --- SUDESTE ---
        ("portal_sesa_es", "estadual_publico", "Sudeste", "ES", "Vitória", "SESA-ES / UFES", "SESA-ES / ENARE 2027", True, True, False, None, "Pool ENARE / SESA-ES", "Portal SESA-ES", "Acompanhar publicações", "https://saude.es.gov.br/", "", ""),
        ("portal_santacasa_jf_2027", "estadual_publico", "Sudeste", "MG", "Juiz de Fora", "Santa Casa de Juiz de Fora", "PSU-MG 2027 (Santa Casa JF)", False, True, False, None, "Integrado ao PSU-MG (1.425v)", "Edital PSU 2027", "Filtrar anexo PSU-MG/AREMG", "https://www.santacasajf.org.br/edital-psu-2027-programas-de-residencia-medica/", "", ""),
        ("portal_risoleta_mg_2027", "estadual_publico", "Sudeste", "MG", "Belo Horizonte", "Hospital Risoleta Tolentino Neves", "HRTN / PSU-MG 2027", True, False, False, None, "Integrado ao PSU-MG (1.425v)", "Edital 2027 HRTN", "Oportunidade residência 2027", "https://www.hrtn.fundep.ufmg.br/detalhe-da-materia/info/26312/oportunidade-faca-sua-residencia-medica-no-risoleta-em-2027/", "", ""),
        ("portal_uerj_2027", "estadual_publico", "Sudeste", "RJ", "Rio de Janeiro", "UERJ (HUPE)", "UERJ 2027", True, False, False, None, "Consultar Edital nº 15/2026 (PDF)", "Edital 15/2026 (Acesso Direto)", "PDF oficial disponível", "https://www.residenciamedica.com.br/wp-content/uploads/editais/2027/uerj-2027-edital-152026-acesso-direto-41627dc9.pdf", "", ""),
        ("portal_ufrj_rj", "estadual_publico", "Sudeste", "RJ", "Rio de Janeiro", "UFRJ (HUCFF)", "UFRJ Residência Médica", True, False, False, None, "Consultar portal UFRJ", "Portal COREME/UFRJ", "Acompanhar editais e resultados", "https://residencia.ufrj.br/", "", ""),
        (
            "portal_vunesp", "estadual_publico", "Sudeste", "SP", "São Paulo e interior SP",
            "VUNESP / SES-SP", "SUS-SP 2027", True, True, True,
            1405, "1.405 VUNESP (1.385 no edital DOE inicial)", "SESA2601 (2027)",
            "Conferir retificações entre 1.385 (DOE) e 1.405 (VUNESP)",
            "https://www.vunesp.com.br/SESA2601",
            "https://www.vunesp.com.br/SESA2601",
            "https://www.vunesp.com.br/SESA2601",
        ),
        ("portal_fmusp_2027", "estadual_publico", "Sudeste", "SP", "São Paulo", "USP / FMUSP (HCFMUSP)", "USP-SP 2027", True, False, False, None, "Consultar edital FMUSP 2027", "Processo Seletivo 2027", "Atualizações publicadas na COREME", "https://www.fm.usp.br/coreme/residencia/processo-seletivo", "", "https://fm.usp.br/coreme/destaques/atualizacoes-processo-seletivo-de-residencia-medica-2027"),
        ("portal_iamspe_2027", "estadual_publico", "Sudeste", "SP", "São Paulo", "IAMSPE (HSPE)", "IAMSPE 2027", True, False, False, None, "Consultar Edital CEDEP 02/2026", "CEDEP nº 02/2026 (DOE-SP)", "Publicado no Diário Oficial SP", "https://www.doe.sp.gov.br/executivo/secretaria-de-gestao-e-governo-digital/edital-de-abertura-de-inscricoes-cedep-n-02-2026-processo-seletivo-para-preenchimento-de-vagas-do-programa-de-residencia-medica-2027-2026100213271462179095", "", ""),
        ("portal_unifesp", "estadual_publico", "Sudeste", "SP", "São Paulo", "UNIFESP / EPM", "UNIFESP 2027", True, False, False, None, "Consultar COREME UNIFESP", "Portal COREME UNIFESP", "Monitorado semanalmente", "https://coreme.unifesp.br/", "", ""),
        ("portal_unicamp", "estadual_publico", "Sudeste", "SP", "Campinas", "UNICAMP / FCM", "UNICAMP 2027", True, False, False, None, "Consultar COREME UNICAMP", "Portal FCM UNICAMP", "Monitorado semanalmente", "https://www.fcm.unicamp.br/ensino-extensao/residencias-em-saude/residencia-medica", "", ""),
        # --- SUL ---
        ("portal_ufpr_nc_2027", "estadual_publico", "Sul", "PR", "Curitiba", "UFPR / H. do Trabalhador (NC)", "UFPR 2026/2027", True, False, False, None, "Consultar Núcleo de Concursos", "Residências 2027 NC/UFPR", "Acompanhar publicações", "https://app.nc.ufpr.br/concursos_institucionais/residencias/2027/curriculum_entrada.php", "", ""),
        (
            "portal_uepg_2027", "estadual_publico", "Sul", "PR", "Ponta Grossa",
            "UEPG (HU-UEPG)", "UEPG / AMP 2027", True, False, True,
            None, "Candidato-Vaga 2026–2027 publicado", "Editais DAC/UEPG",
            "Documento Candidato-Vaga Exame 2026-2027 disponível",
            "https://hu.uepg.br/editais-dac/",
            "https://hu.uepg.br/editais-dac/",
            "https://hu.uepg.br/editais-dac/",
        ),
        ("portal_amp", "estadual_publico", "Sul", "PR", "Curitiba e polos PR", "AMP-PR (UCAMP)", "AMP 2027", True, True, True, None, "Consórcio misto (filtrar públicas)", "AMP Residência Médica", "Candidato/vaga e resultados no portal", "https://ucamp.org.br/web/residencia-medica", "https://ucamp.org.br/web/residencia-medica", "https://ucamp.org.br/web/residencia-medica"),
        (
            "portal_amrigs", "estadual_publico", "Sul", "RS", "Porto Alegre e polos RS/SC",
            "AMRIGS (Associação Médica RS)", "AMRIGS 2027", True, True, True,
            None, "Consórcio misto (filtrar públicas)", "AMRIGS 2027",
            "Tabela de instituições participantes, vagas e editais",
            "https://www.amrigs.org.br/prova/",
            "https://www.amrigs.org.br/prova/",
            "https://www.amrigs.org.br/prova/",
        ),
        ("portal_uffs_2027", "estadual_publico", "Sul", "RS", "Passo Fundo / Chapecó", "UFFS (via AMRIGS)", "UFFS 2027", True, False, False, None, "Integrado à AMRIGS", "Edital UFFS 2027/AMRIGS", "Acompanhar anexos públicos UFFS", "https://site-prod.uffs.edu.br/uffs/processo-seletivo-2027/amrigs", "", ""),
        ("portal_hcpa", "estadual_publico", "Sul", "RS", "Porto Alegre", "HCPA / UFRGS", "HCPA 2027", True, False, False, None, "Consultar HCPA", "Portal HCPA Ensino", "Monitorado semanalmente", "https://www.hcpa.edu.br/ensino/residencias/residencia-medica", "", ""),
        (
            "portal_ufsc_2027", "estadual_publico", "Sul", "SC", "Florianópolis",
            "UFSC (HU-UFSC)", "UFSC 2027", True, False, True,
            None, "Classificação preliminar 28/12/2026", "Edital UFSC 2027",
            "Classificação preliminar por especialidade publicada em 28/12/2026",
            "https://residenciamedica.ufsc.br/",
            "https://residenciamedica.ufsc.br/",
            "https://residenciamedica.ufsc.br/",
        ),
    ]

    out = []
    for row in raw:
        (
            pid, grp, reg, uf, city, inst, pname, is_pub, is_mix, has_cv,
            v27, v27_lbl, eref, status_txt, eurl, curl, rurl
        ) = row
        live = live_map.get(pid) or {}
        http_code = int(live.get("httpStatus") or 0)
        live_lbl = str(live.get("portalStatus") or "Monitorado")
        out.append({
            "id": pid,
            "group": grp,
            "region": reg,
            "uf": uf,
            "city": city,
            "institution": inst,
            "processName": pname,
            "isPublic": is_pub,
            "isMixedPublicPrivate": is_mix,
            "hasConcorrenciaLink": has_cv,
            "vagas2027": v27,
            "vagas2027Label": v27_lbl,
            "editalRef": eref,
            "deadlineOrStatus": status_txt,
            "editalUrl": eurl,
            "concorrenciaUrl": curl,
            "resultadoUrl": rurl,
            "liveHttpStatus": http_code,
            "liveStatusLabel": live_lbl,
        })
    return out


def build_historical_comparison() -> list[dict]:
    items = [
        ("ENARE / ENAMED (FGV/EBSERH)", "BR", "Mista (filtrar anexo)", "2.700–5.100", 7400, 7900, 8287, None, "Aguardando mapa FGV", "11,83 c/v (2026)", "N/D 2027", "Portal oficial FGV ativo; filtrar instituições públicas no mapa de vagas."),
        ("PSU-MG (AREMG)", "MG", "Mista (filtrar anexo)", "1.100–1.300", 1280, 1340, 1390, 1425, "+35", "Multiescolha", "Acompanhar AREMG", "Oferta divulgada de 1.425 vagas no processo unificado PSU-MG 2027."),
        ("SUS-SP (VUNESP SESA2601)", "SP", "Pública (+convênios)", "1.150–1.350", 1320, 1480, 1500, 1405, "-95 (vs 26) / +20 vs DOE", "~15,3 c/v (2026)", "Acompanhar VUNESP", "VUNESP anuncia 1.405 vagas; edital inicial DOE indicou 1.385. Conferir retificações."),
        ("SUS-PE (UPENET/IAUPE)", "PE", "Mista (filtrar anexo)", "880–960", 920, 950, 975, 995, "+20", "Variável por hosp.", "Publicada na UPENET", "995 vagas confirmadas em 2027 com concorrência geral, inscritos e provas publicados."),
        ("PSU-GO (Verbena/UFG · SES-GO)", "GO", "Pública (SES-GO)", "180–210", 195, 205, 210, 219, "+9", "N/D geral", "Acompanhar Verbena", "219 vagas da Secretaria Estadual de Saúde de Goiás no portal Verbena/UFG."),
        ("PSU-PA (PROSEL/UEPA)", "PA", "Pública / Rede PA", "N/D consolid.", None, None, None, None, "N/D", "N/D", "Edital 148/2026", "Belém, Santarém e Marabá: UEPA, Ophir Loyola, Santa Casa PA, Gaspar Vianna, Metropolitano e SMS Belém."),
        ("PSU-AL (Strix / H. Metrop.)", "AL", "Mista (filtrar anexo)", "N/D consolid.", None, None, None, 10, "Parcial (+10 conf.)", "N/D", "Inscr. até 06/01/2027", "Hospital Metropolitano de AL confirmou 10 vagas (comunicado 26/12/2026)."),
        ("SMS Palmas-TO (MFC 2027)", "TO", "Pública Municipal", "N/D", None, None, None, 20, "Novo recorte (20v)", "N/D", "Inscr. 07/12–04/01", "20 vagas em Medicina de Família e Comunidade na rede municipal de Palmas."),
        ("USP / FMUSP (HCFMUSP)", "SP", "Pública Estadual", "550–620", 590, 600, 610, None, "Aguardando quadro", "50,50 c/v Neurocir.", "47,50 c/v Neurocir.", "Portal COREME/FMUSP com atualizações oficiais do processo 2027."),
        ("IAMSPE (HSPE · CEDEP 02/2026)", "SP", "Pública Estadual", "190–230", None, None, None, None, "Aguardando quadro", ">100 c/v Neurocir.", "Edital DOE-SP", "Edital de abertura CEDEP nº 02/2026 publicado no Diário Oficial de SP."),
        ("UERJ (HUPE · Edital 15/2026)", "RJ", "Pública Estadual", "160–200", None, None, None, None, "Aguardando quadro", "47–84 c/v Neurocir.", "Edital PDF 2027", "Edital nº 15/2026 (Acesso Direto) publicado em PDF."),
        ("UEPG / AMP (Paraná)", "PR", "Mista (filtrar anexo)", "550–650", 580, 595, 600, None, "Aguardando soma", "~36 c/v Neurocir.", "Candidato-Vaga 26/27", "UEPG disponibiliza documento oficial Candidato-Vaga Exame 2026-2027."),
        ("AMRIGS (RS / SC / MS)", "RS", "Mista (filtrar anexo)", "1.000–1.150", 1080, 1100, 1124, None, "Aguardando anexo", "Variável", "Consultar AMRIGS", "Filtrar instituições públicas (ex.: UFFS) no anexo de instituições participantes."),
        ("UFSC (HU-UFSC)", "SC", "Pública Federal", "N/D consolid.", None, None, None, None, "Classif. 28/12/2026", "N/D", "Classif. preliminar", "Classificação preliminar por especialidade publicada em 28/12/2026."),
        ("COREME / UERN (FUNCITERN)", "RN", "Pública Estadual", "N/D consolid.", None, None, None, None, "Acompanhar quadro", "N/D", "Homologados pub.", "Portal FUNCITERN publica editais, homologados, ensalamento e gabaritos 2027."),
    ]
    out = []
    for (proc, uf, nat, y20_23, y24, y25, y26, y27, delta, c26, c27, obs) in items:
        delta_pct = None
        if isinstance(y26, int) and y26 > 0 and isinstance(y27, int) and y27 > 0:
            delta_pct = round(((y27 - y26) / y26) * 100.0, 1)
        out.append({
            "processo": proc,
            "uf": uf,
            "natureza": nat,
            "vagas2020_2023": y20_23,
            "vagas2024": y24,
            "vagas2025": y25,
            "vagas2026": y26,
            "vagas2027": y27,
            "delta2026to2027": delta,
            "deltaPct": delta_pct,
            "concorrencia2026": c26,
            "concorrencia2027": c27,
            "observacaoOficial": obs,
        })
    return out


def build_regional_distribution(portals: list[dict]) -> list[dict]:
    order = ["Nacional", "Sudeste", "Nordeste", "Sul", "Centro-Oeste", "Norte"]
    agg = {r: {"region": r, "vagas2027Confirmed": 0, "portalsCount": 0, "withCvCount": 0, "publicCount": 0} for r in order}
    for p in portals:
        r = p["region"]
        if r not in agg:
            agg[r] = {"region": r, "vagas2027Confirmed": 0, "portalsCount": 0, "withCvCount": 0, "publicCount": 0}
        agg[r]["portalsCount"] += 1
        if p["hasConcorrenciaLink"]:
            agg[r]["withCvCount"] += 1
        if p["isPublic"]:
            agg[r]["publicCount"] += 1
        if isinstance(p["vagas2027"], int) and p["vagas2027"] > 0:
            agg[r]["vagas2027Confirmed"] += p["vagas2027"]
    return [agg[r] for r in order]


def build_structured_records() -> list[dict]:
    # Schema de 13 campos solicitados (mais metadados para filtro/comparativo)
    # (id, uf, cidade, regiao, inst, natureza, procBanca, esp, mod, v27, v27lbl, v26, hom27, cv, corte, dataProva, eUrl, cUrl, rUrl, statusCv, obs)
    raw = [
        # --- PROCESSOS UNIFICADOS / MULTIESPECIALIDADE 2027 ---
        ("rec_enare_27", "BR", "Brasil", "Nacional", "ENARE / EBSERH (filtrar públicas)", "Mista (Pública + Privada)", "ENARE 2026/2027 · FGV", "Todas (AD e R+)", "Acesso Direto", None, "~8.287 (ref. 2026)", 8287, None, "11,83 c/v (geral 2026)", "TRI / ENAMED", "Acompanhar FGV", "https://enare2026.conhecimento.fgv.br/", "https://enare2026.conhecimento.fgv.br/", "https://enare2026.conhecimento.fgv.br/", "edital_aberto", "Filtrar instituições públicas no mapa de vagas FGV."),
        ("rec_psumg_27", "MG", "Belo Horizonte e polos", "Sudeste", "AREMG / Consórcio PSU-MG", "Mista (Pública + Privada)", "PSU-MG 2027 · AREMG", "Todas (AD e R+)", "Acesso Direto", 1425, "1.425 vagas", 1390, None, "Acompanhar AREMG", "N/D oficial", "Acompanhar AREMG", "https://www.aremg.org.br/processos-atuais", "", "https://www.aremg.org.br/processos-atuais", "edital_aberto", "Oferta unificada divulgada de 1.425 vagas; filtrar hospitais públicos no anexo."),
        ("rec_sussp_27", "SP", "São Paulo e interior", "Sudeste", "SES-SP / Hospitais Estaduais e Conveniados", "Pública", "SUS-SP 2027 · VUNESP (SESA2601)", "Todas (AD e R+)", "Acesso Direto", 1405, "1.405 VUNESP (1.385 DOE)", 1500, None, "Acompanhar VUNESP", "N/D oficial", "Acompanhar VUNESP", "https://www.vunesp.com.br/SESA2601", "https://www.vunesp.com.br/SESA2601", "https://www.vunesp.com.br/SESA2601", "publicada", "Conferir retificações entre 1.385 (edital inicial DOE) e 1.405 (página VUNESP)."),
        ("rec_suspe_27", "PE", "Recife e interior", "Nordeste", "SES-PE / Rede Estadual e Conveniada", "Mista (Pública + Privada)", "SUS-PE 2027 · UPENET/IAUPE", "Todas (AD e R+)", "Acesso Direto", 995, "995 vagas", 975, None, "Publicada na UPENET", "N/D oficial", "Ver edital UPENET", "https://www.upenet.com.br/concursos/2027/27_RED_MED/", "https://www.upenet.com.br/concursos/2027/27_RED_MED/", "https://www.upenet.com.br/concursos/2027/27_RED_MED/", "publicada", "Concorrência geral, lista de inscritos, provas e gabaritos disponíveis."),
        ("rec_psugo_27", "GO", "Goiânia e polos", "Centro-Oeste", "SES-GO (Hospitais Estaduais)", "Pública", "PSU-GO 2027 · Instituto Verbena/UFG", "Todas (AD e R+)", "Acesso Direto", 219, "219 vagas", 210, None, "Acompanhar Verbena", "N/D oficial", "Ver cronograma UFG", "https://sistemas.institutoverbena.ufg.br/2027/coreme-ses/", "", "https://sistemas.institutoverbena.ufg.br/2027/coreme-ses/", "edital_aberto", "Seleção estadual SES-GO com 219 vagas em 2027."),
        ("rec_psupa_27", "PA", "Belém, Santarém e Marabá", "Norte", "UEPA, Ophir Loyola, Santa Casa PA, Gaspar Vianna, Metropolitano e SMS Belém", "Pública", "PSU-PA 2027 · PROSEL/UEPA", "Todas (AD e R+)", "Acesso Direto", None, "Edital nº 148/2026", None, None, "Acompanhar PROSEL", "N/D oficial", "Ver edital 148/2026", "https://prosel.uepa.br/rm2027/", "", "https://prosel.uepa.br/rm2027/", "edital_aberto", "Acompanhar erratas e termos aditivos no PROSEL/UEPA."),
        ("rec_psual_27", "AL", "Maceió", "Nordeste", "Hospital Metropolitano de AL (e rede PSU-AL)", "Mista (Pública + Privada)", "PSU-AL 2027 · Strix Educação", "Todas (AD e R+)", "Acesso Direto", 10, "10 vagas confirmadas (HMA)", None, None, "Inscrições abertas", "N/D oficial", "Inscr. até 06/01/2027", "https://strixeducacao.com.br/evento/alaem-processo-seletivo-unificado-de-residencia-medica-alagoas-2027/", "", "", "edital_aberto", "HMA confirmou participação com 10 vagas (comunicado 26/12/2026)."),
        ("rec_palmas_mfc_27", "TO", "Palmas", "Norte", "SMS Palmas / ESP Palmas", "Pública", "Edital MFC Palmas 2027", "Medicina de Família e Comunidade", "Acesso Direto", 20, "20 vagas", None, None, "Inscrições abertas", "N/D oficial", "Inscr. 07/12–04/01/2027", "https://portal.palmas.to.gov.br/core/noticias/saude-abre-selecao-com-20-vagas-para-residencia-medica-em-medicina-de-familia-e-comunidade/", "", "", "edital_aberto", "Vagas dedicadas à rede municipal de Palmas-TO."),
        ("rec_uepg_27", "PR", "Ponta Grossa", "Sul", "HU-UEPG", "Pública", "UEPG / AMP 2027 · DAC", "Todas (AD e R+)", "Acesso Direto", None, "Ver quadro DAC", None, None, "Doc. Candidato-Vaga 26/27", "N/D oficial", "Ver edital DAC", "https://hu.uepg.br/editais-dac/", "https://hu.uepg.br/editais-dac/", "https://hu.uepg.br/editais-dac/", "publicada", "Documento Candidato-Vaga Exame 2026-2027 publicado."),
        ("rec_uern_27", "RN", "Mossoró", "Nordeste", "COREME / UERN", "Pública", "UERN 2027 · FUNCITERN", "Todas (AD e R+)", "Acesso Direto", None, "Ver edital FUNCITERN", None, None, "Homologados publicados", "N/D oficial", "Ver ensalamento", "https://www.funcitern.org.br/selecaocoreme", "https://www.funcitern.org.br/selecaocoreme", "https://www.funcitern.org.br/selecaocoreme", "publicada", "Editais, inscrições homologadas, ensalamento e gabaritos publicados."),
        ("rec_ufsc_27", "SC", "Florianópolis", "Sul", "HU-UFSC / EBSERH", "Pública", "UFSC 2027", "Todas (AD e R+)", "Acesso Direto", None, "Classif. 28/12/2026", None, None, "Classificação publicada", "Ver classif. prelim.", "Concluída", "https://residenciamedica.ufsc.br/", "https://residenciamedica.ufsc.br/", "https://residenciamedica.ufsc.br/", "publicada", "Classificação preliminar por especialidade publicada em 28/12/2026."),
        ("rec_uffs_27", "RS", "Passo Fundo", "Sul", "UFFS (via AMRIGS)", "Pública", "UFFS 2027 · AMRIGS", "Todas (AD e R+)", "Acesso Direto", None, "Ver anexo AMRIGS", None, None, "Consultar AMRIGS", "N/D oficial", "Ver AMRIGS", "https://site-prod.uffs.edu.br/uffs/processo-seletivo-2027/amrigs", "https://www.amrigs.org.br/prova/", "", "acompanhar", "Filtrar vagas públicas UFFS dentro da tabela AMRIGS."),
        ("rec_ufpr_27", "PR", "Curitiba", "Sul", "UFPR / Hospital do Trabalhador", "Pública", "UFPR 2026/2027 · NC/UFPR", "Todas (AD e R+)", "Acesso Direto", None, "Ver NC/UFPR", None, None, "Acompanhar NC", "N/D oficial", "Ver NC/UFPR", "https://app.nc.ufpr.br/concursos_institucionais/residencias/2027/curriculum_entrada.php", "", "https://app.nc.ufpr.br/concursos_institucionais/residencias/2027/curriculum_entrada.php", "edital_aberto", "Acompanhar editais e convocações no Núcleo de Concursos UFPR."),
        ("rec_cm_usp_26", "SP", "São Paulo", "Sudeste", "HC-FMUSP", "Pública", "USP-SP · FUVEST / FMUSP", "Clínica Médica", "Acesso Direto", None, "57 (ref. 2026)", 57, None, "20,91 c/v (2026 · 1.192/57)", "N/D oficial", "Ver FMUSP 2027", "https://www.fm.usp.br/coreme/residencia/processo-seletivo", "", "https://fm.usp.br/coreme/destaques/atualizacoes-processo-seletivo-de-residencia-medica-2027", "acompanhar", "Referência 2026 auditada: 1.192 inscritos / 57 vagas."),
        ("rec_cm_unicamp_26", "SP", "Campinas", "Sudeste", "FCM-UNICAMP", "Pública", "UNICAMP COREME", "Clínica Médica", "Acesso Direto", None, "37 (ref. 2026)", 37, None, "15,54 c/v (2026 · 575/37)", "N/D oficial", "Ver COREME", "https://www.fcm.unicamp.br/ensino-extensao/residencias-em-saude/residencia-medica", "", "", "acompanhar", "Referência 2026 auditada: 575 inscritos / 37 vagas."),
        ("rec_cm_unifesp_26", "SP", "São Paulo", "Sudeste", "EPM / Hospital São Paulo (UNIFESP)", "Pública", "UNIFESP COREME", "Clínica Médica", "Acesso Direto", None, "52 (ref. 2026)", 52, None, "17,40 c/v (2026 · 905/52)", "N/D oficial", "Ver COREME", "https://coreme.unifesp.br/", "", "", "acompanhar", "Referência 2026 auditada: 905 inscritos / 52 vagas."),
        ("rec_cardio_usp_26", "SP", "São Paulo", "Sudeste", "InCor / HC-FMUSP", "Pública", "USP-SP · FUVEST / FMUSP", "Cardiologia", "Pré-requisito (R+)", None, "Ref. edital FMUSP", None, None, "Consultar FMUSP", "N/D oficial", "Ver FMUSP 2027", "https://www.fm.usp.br/coreme/residencia/processo-seletivo", "", "", "acompanhar", "Acompanhar quadro R+ Clínica Médica / Cardiologia."),

        # --- LEVANTAMENTO NACIONAL: NEUROCIRURGIA PÚBLICA (2027 / REF. 2026) ---
        ("nc_usp_sp", "SP", "São Paulo", "Sudeste", "HC-FMUSP (USP-SP)", "Pública", "USP-SP 2027 · FUVEST/FMUSP", "Neurocirurgia", "Acesso Direto", 6, "6 vagas", 6, 285, "47,50 c/v (2027) · 50,50 (2026)", "N/D oficial", "Ver FMUSP 2027", "https://www.fm.usp.br/coreme/residencia/processo-seletivo", "", "https://fm.usp.br/coreme/destaques/atualizacoes-processo-seletivo-de-residencia-medica-2027", "publicada", "Principal série pública com c/v 2026 e 2027 divulgadas."),
        ("nc_sus_sp", "SP", "São Paulo e polos SP", "Sudeste", "Rede SUS-SP (Mandaqui, Heliópolis, Sorocaba etc.)", "Pública", "SUS-SP 2027 · VUNESP (SESA2601)", "Neurocirurgia", "Acesso Direto", None, "8 (ref. 2025/2026)", 8, None, "46,11–56+ c/v (ref. 25/26)", "N/D oficial", "Ver VUNESP", "https://www.vunesp.com.br/SESA2601", "https://www.vunesp.com.br/SESA2601", "https://www.vunesp.com.br/SESA2601", "publicada", "Confirmar vagas exatas de Neurocirurgia na retificação VUNESP 2027."),
        ("nc_unifesp", "SP", "São Paulo", "Sudeste", "EPM / Hospital São Paulo (UNIFESP)", "Pública", "UNIFESP COREME", "Neurocirurgia", "Acesso Direto", None, "3 (ref. 2025/2026)", 3, None, "68–72,3 c/v (ref. 25/26)", "N/D oficial", "Ver COREME", "https://coreme.unifesp.br/", "", "", "acompanhar", "Acompanhar homologados 2027 no portal COREME/UNIFESP."),
        ("nc_unicamp", "SP", "Campinas", "Sudeste", "HC / FCM-UNICAMP", "Pública", "UNICAMP COREME", "Neurocirurgia", "Acesso Direto", None, "3 (ref. 2026)", 3, None, "56,00 c/v (2026) · 48,33 (2025)", "N/D oficial", "Ver COREME", "https://www.fcm.unicamp.br/ensino-extensao/residencias-em-saude/residencia-medica", "", "", "acompanhar", "Maior c/v isolada do processo UNICAMP em 2026."),
        ("nc_usp_rp", "SP", "Ribeirão Preto", "Sudeste", "HCFMRP-USP", "Pública", "USP-RP / FUVEST", "Neurocirurgia", "Acesso Direto", None, "3 (ref. 2026)", 3, None, "45,67 c/v (2026 · 137/3)", "N/D oficial", "Ver FUVEST", "https://www.fuvest.br/residencia-medica/", "", "", "acompanhar", "137 inscritos para 3 vagas no ciclo 2026."),
        ("nc_iamspe", "SP", "São Paulo", "Sudeste", "IAMSPE / HSPE", "Pública", "IAMSPE 2027 · CEDEP 02/2026", "Neurocirurgia", "Acesso Direto", None, "2 (ref. 2025/2026)", 2, None, ">100 c/v (ref. 25/26)", "N/D oficial", "Ver DOE-SP", "https://www.doe.sp.gov.br/executivo/secretaria-de-gestao-e-governo-digital/edital-de-abertura-de-inscricoes-cedep-n-02-2026-processo-seletivo-para-preenchimento-de-vagas-do-programa-de-residencia-medica-2027-2026100213271462179095", "", "", "edital_aberto", "Entre as maiores relações c/v do país; confirmar quadro CEDEP 02/2026."),
        ("nc_unesp", "SP", "Botucatu", "Sudeste", "HC / FMB-UNESP", "Pública", "UNESP / VUNESP", "Neurocirurgia", "Acesso Direto", None, "2 (ref. 2025/2026)", 2, None, ">87 c/v (ref. 25/26)", "N/D oficial", "Ver VUNESP", "https://www.vunesp.com.br/", "", "", "acompanhar", "Altíssima disputa no interior paulista."),
        ("nc_famerp", "SP", "São José do Rio Preto", "Sudeste", "HB / FAMERP", "Pública", "FAMERP", "Neurocirurgia", "Acesso Direto", None, "3 (ref. 2025/2026)", 3, None, "~30 c/v (ref. 25/26)", "N/D oficial", "Acompanhar FAMERP", "https://www.famerp.br/", "", "", "acompanhar", "Confirmar quadro de vagas do ciclo 2027."),
        ("nc_uerj", "RJ", "Rio de Janeiro", "Sudeste", "HUPE-UERJ", "Pública", "UERJ 2027 · Edital 15/2026", "Neurocirurgia", "Acesso Direto", None, "2 (ref. 2025/2026)", 2, None, "47–84 c/v (ref. 25/26)", "N/D oficial", "Ver Edital 15/2026", "https://www.residenciamedica.com.br/wp-content/uploads/editais/2027/uerj-2027-edital-152026-acesso-direto-41627dc9.pdf", "", "", "edital_aberto", "Conferir quadro de Neurocirurgia no Edital PDF 15/2026."),
        ("nc_ufrj", "RJ", "Rio de Janeiro", "Sudeste", "HUCFF-UFRJ", "Pública", "UFRJ COREME", "Neurocirurgia", "Acesso Direto", None, "1 (ref. 2025/2026)", 1, None, "Alta seletividade", "N/D oficial", "Ver UFRJ", "https://residencia.ufrj.br/", "", "", "acompanhar", "1 vaga anual de Acesso Direto no HUCFF."),
        ("nc_ufmg_enare", "MG", "Belo Horizonte", "Sudeste", "HC-UFMG (EBSERH)", "Pública", "ENARE 2026/2027 · FGV", "Neurocirurgia", "Acesso Direto", None, "Pool ENARE (37v BR ref.)", None, None, "~30,5–32,4 c/v (pool)", "TRI / ENAMED", "Ver FGV", "https://enare2026.conhecimento.fgv.br/", "", "", "acompanhar", "Filtrar HC-UFMG no mapa de vagas FGV."),
        ("nc_psumg", "MG", "Belo Horizonte / interior", "Sudeste", "Rede pública PSU-MG (ex.: HRTN, FHEMIG)", "Pública", "PSU-MG 2027 · AREMG", "Neurocirurgia", "Acesso Direto", None, "8 (ref. 25/26 consórcio)", 8, None, "Multiescolha AREMG", "N/D oficial", "Ver AREMG", "https://www.aremg.org.br/processos-atuais", "", "", "edital_aberto", "Separar hospitais públicos vs privados no anexo PSU-MG 2027."),
        ("nc_sespe", "PE", "Recife", "Nordeste", "Hospital da Restauração (HR) / Rede SES-PE", "Pública", "SUS-PE 2027 · UPENET/IAUPE", "Neurocirurgia", "Acesso Direto", None, "5 (ref. 2025/2026)", 5, None, "~14–15 c/v (ref. 25/26) · ver 2027", "N/D oficial", "Ver UPENET", "https://www.upenet.com.br/concursos/2027/27_RED_MED/", "https://www.upenet.com.br/concursos/2027/27_RED_MED/", "https://www.upenet.com.br/concursos/2027/27_RED_MED/", "publicada", "Abrir documento de concorrência geral 2027 na UPENET."),
        ("nc_ufpe", "PE", "Recife", "Nordeste", "HC-UFPE (EBSERH)", "Pública", "ENARE / UFPE", "Neurocirurgia", "Acesso Direto", None, "Consultar edital vigente", None, None, "Acompanhar FGV/UFPE", "N/D oficial", "Ver UFPE", "https://agencia.ufpe.br/cursos/residencias", "", "", "acompanhar", "Confirmar participação via ENARE ou edital próprio."),
        ("nc_susba", "BA", "Salvador / Feira / Conquista", "Nordeste", "HGRS, HGCA e Complexo V. Conquista", "Pública", "SUS-BA / SESAB / ENARE", "Neurocirurgia", "Acesso Direto", None, "6 (ref. 2025/2026)", 6, None, "Acompanhar SESAB", "N/D oficial", "Ver SESAB", "https://www.saude.ba.gov.br/", "", "", "acompanhar", "Soma estadual de referência ~6 vagas públicas."),
        ("nc_ce_esp", "CE", "Fortaleza", "Nordeste", "HGF / IJF (ESP-CE)", "Pública", "ESP-CE / SURCE / ENARE", "Neurocirurgia", "Acesso Direto", None, "4 (ref. 2025/2026)", 4, None, "~30,5–32,4 c/v (pool)", "N/D oficial", "Ver ESP-CE", "https://www.esp.ce.gov.br/", "", "", "acompanhar", "Polos públicos de referência neurocirúrgica no Ceará."),
        ("nc_ufrn", "RN", "Natal", "Nordeste", "HUOL-UFRN (EBSERH)", "Pública", "ENARE 2026/2027 · FGV", "Neurocirurgia", "Acesso Direto", None, "1 (ref. 2025/2026)", 1, None, "~30,5–32,4 c/v (pool)", "N/D oficial", "Ver FGV/UFRN", "https://enare2026.conhecimento.fgv.br/", "", "", "acompanhar", "Filtrar HUOL-UFRN no mapa de vagas FGV."),
        ("nc_ufpb", "PB", "João Pessoa", "Nordeste", "HULW-UFPB / Rede JP", "Pública", "COREME/UFPB · ENARE", "Neurocirurgia", "Acesso Direto", None, "N/D oficial isolado", None, None, "Acompanhar UFPB", "N/D oficial", "Ver COREME", "https://www.ccm.ufpb.br/residencia/", "", "", "acompanhar", "Confirmar abertura específica no anexo vigente."),
        ("nc_sesdf", "DF", "Brasília", "Centro-Oeste", "Hospital de Base do DF / SES-DF", "Pública", "SES-DF", "Neurocirurgia", "Acesso Direto", None, "3 (ref. 2025/2026)", 3, None, "~24 c/v (ref. 25/26)", "N/D oficial", "Ver SES-DF", "https://www.saude.df.gov.br/", "", "", "acompanhar", "Confirmar vagas 2027 no portal SES-DF."),
        ("nc_hcufg", "GO", "Goiânia", "Centro-Oeste", "HC-UFG (EBSERH)", "Pública", "ENARE 2026/2027 · FGV", "Neurocirurgia", "Acesso Direto", None, "Pool ENARE (filtrar)", None, None, "~30,5–32,4 c/v (pool)", "N/D oficial", "Ver FGV", "https://enare2026.conhecimento.fgv.br/", "", "", "acompanhar", "Principal polo federal neurocirúrgico de GO."),
        ("nc_ufpr", "PR", "Curitiba", "Sul", "CHC-UFPR (EBSERH)", "Pública", "ENARE / NC-UFPR", "Neurocirurgia", "Acesso Direto", None, "Pool ENARE / NC-UFPR", None, None, "Acompanhar FGV/NC", "N/D oficial", "Ver NC/UFPR", "https://app.nc.ufpr.br/concursos_institucionais/residencias/2027/curriculum_entrada.php", "", "", "acompanhar", "Conferir tanto ENARE quanto edital institucional NC/UFPR."),
        ("nc_amp_pr", "PR", "Curitiba e interior", "Sul", "Consórcio AMP-PR (filtrar públicas)", "Mista (Pública + Privada)", "AMP 2027 · UCAMP/UEPG", "Neurocirurgia", "Acesso Direto", None, "8 (ref. 25/26 consórcio)", 8, None, "~36 c/v (ref. 25/26)", "N/D oficial", "Ver UEPG/AMP", "https://ucamp.org.br/web/residencia-medica", "https://hu.uepg.br/editais-dac/", "", "publicada", "Verificar doc. Candidato-Vaga 2026-2027 em UEPG/AMP."),
        ("nc_hcpa", "RS", "Porto Alegre", "Sul", "HCPA / UFRGS", "Pública", "HCPA 2027", "Neurocirurgia", "Acesso Direto", None, "1 (ref. 2025/2026)", 1, None, "50–57 c/v (ref. 25/26)", "N/D oficial", "Ver HCPA", "https://www.hcpa.edu.br/ensino/residencias/residencia-medica", "", "", "acompanhar", "1 vaga anual de altíssima seletividade no Sul."),
        ("nc_ufsc", "SC", "Florianópolis", "Sul", "HU-UFSC (EBSERH)", "Pública", "UFSC 2027", "Neurocirurgia", "Acesso Direto", None, "Ver classif. 28/12/2026", None, None, "Classificação publicada", "Ver classif. prelim.", "Concluída", "https://residenciamedica.ufsc.br/", "https://residenciamedica.ufsc.br/", "https://residenciamedica.ufsc.br/", "publicada", "Consultar lista preliminar por especialidade publicada em 28/12/2026."),
        ("nc_ufpa", "PA", "Belém", "Norte", "UFPA / H. Ophir Loyola / Rede PA", "Pública", "PSU-PA 2027 · PROSEL/UEPA", "Neurocirurgia", "Acesso Direto", None, "Ver Edital 148/2026", None, None, "Acompanhar PROSEL", "N/D oficial", "Ver PROSEL", "https://prosel.uepa.br/rm2027/", "", "", "edital_aberto", "Confirmar quadro de Neurocirurgia no Edital nº 148/2026."),
        ("nc_ufam", "AM", "Manaus", "Norte", "HUGV-UFAM (EBSERH)", "Pública", "ENARE / CERMAM", "Neurocirurgia", "Acesso Direto", None, "N/D oficial isolado", None, None, "Acompanhar FGV/CERMAM", "N/D oficial", "Ver FGV", "https://enare2026.conhecimento.fgv.br/", "", "", "acompanhar", "Referência neurocirúrgica da Região Norte."),
    ]

    out = []
    for row in raw:
        (
            rid, uf, city, reg, inst, nat, proc_banca, esp, mod,
            v27, v27_lbl, v26, hom27, cv, corte, dprova, eurl, curl, rurl, st_cv, obs
        ) = row
        out.append({
            "id": rid,
            "uf": uf,
            "cidade": city,
            "regiao": reg,
            "instituicaoHospital": inst,
            "natureza": nat,
            "processoBanca": proc_banca,
            "especialidade": esp,
            "modalidade": mod,
            "vagas2027": v27,
            "vagas2027Label": v27_lbl,
            "vagas2026": v26,
            "homologados2027": hom27,
            "candidatoVaga": cv,
            "notaCorteClassificacao": corte,
            "dataProva": dprova,
            "linkEdital": eurl,
            "linkConcorrencia": curl,
            "linkResultado": rurl,
            "statusConcorrencia": st_cv,
            "observacao": obs,
        })
    return out


def main() -> None:
    checked_date, live_map = load_live_portals_map()
    portals = build_portals_directory(live_map)
    historical = build_historical_comparison()
    regional = build_regional_distribution(portals)
    records = build_structured_records()
    neuro_list = [r for r in records if r["especialidade"] == "Neurocirurgia"]

    payload = {
        "meta": {
            "updatedDate": checked_date,
            "totalPortalsMonitored": len(portals),
            "totalUnifiedPortals": sum(1 for p in portals if p["group"] == "nacional_unificado"),
            "totalConcorrenciaHubs": sum(1 for p in portals if p["hasConcorrenciaLink"]),
            "totalStatesCovered": 27,
            "publicOnlyFilterNote": "ENARE, AMRIGS, AMP, PSU-MG e processos estaduais unificados podem reunir instituições públicas e privadas. Filtre cada instituição participante no anexo oficial em vez de somar todas as vagas como públicas.",
            "formulaNote": "Candidato/vaga = Inscrições homologadas / Vagas disponíveis. Não confundir inscritos totais com candidatos homologados nem misturar ampla concorrência com vagas reservadas.",
            "exampleNote": "Exemplo hipotético: 240 candidatos homologados em Neurocirurgia ÷ 6 vagas = 40,00 candidatos/vaga.",
        },
        "portalsDirectory2027": portals,
        "historicalComparison2020_2027": historical,
        "regionalDistribution2027": regional,
        "structuredRecords13Cols": records,
        "neurocirurgiaPublic2027": neuro_list,
    }

    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    OUT_JSON.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # Export CSV UTF-8 BOM for Neurocirurgia Pública 2027
    csv_cols = [
        ("uf", "UF"),
        ("cidade", "Cidade"),
        ("instituicaoHospital", "Instituição / Hospital"),
        ("natureza", "Natureza"),
        ("processoBanca", "Processo / Banca"),
        ("modalidade", "Modalidade"),
        ("vagas2027Label", "Vagas 2027 / Ref."),
        ("vagas2026", "Vagas 2026 (Ref.)"),
        ("homologados2027", "Homologados 2027"),
        ("candidatoVaga", "Candidato/Vaga"),
        ("notaCorteClassificacao", "Nota de Corte / Classificação"),
        ("linkEdital", "Link Edital"),
        ("linkConcorrencia", "Link Concorrência"),
        ("observacao", "Observação Oficial"),
    ]
    with OUT_CSV_NEURO.open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.writer(f, delimiter=";")
        writer.writerow([label for _, label in csv_cols])
        for nr in neuro_list:
            writer.writerow(["" if nr.get(k) is None else nr.get(k) for k, _ in csv_cols])

    js_txt = (
        "// Auto-generated by scripts/15_build_banco_vagas_2027.py (ES2017 strict)\n"
        "(function (global) {\n"
        '  "use strict";\n'
        "  var R = global.StudyRoadmap;\n"
        '  if (!R || typeof R.registerResidencyObservatory !== "function") return;\n'
        "  R.registerResidencyObservatory({ vacancyDatabase2027: "
        + json.dumps(payload, ensure_ascii=False, indent=2)
        + " });\n"
        "})(window);\n"
    )
    OUT_JS.write_text(js_txt, encoding="utf-8")

    print(json.dumps({
        "ok": True,
        "updatedDate": checked_date,
        "portalsDirectory2027": len(portals),
        "historicalComparison2020_2027": len(historical),
        "structuredRecords13Cols": len(records),
        "neurocirurgiaPublic2027": len(neuro_list),
    }, ensure_ascii=False))


if __name__ == "__main__":
    main()
