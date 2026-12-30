#!/usr/bin/env python3
"""
18_deep_crawl_official_cursinhos_wayback.py — Extração profunda (HTML + 1-hop + pypdf + Cursinhos + Wayback CDX)
para todos os 78 processos seletivos de Residência Médica do Observatório Nacional.

Emite:
  - roadmap_medicina/data/modules/conteudo_extraido_editais_wayback.js (ES2017 estrito, OCP)
  - roadmap_medicina/data/bug_audits/deep_crawl_audit.json
"""
import concurrent.futures
import datetime
import io
import json
import pathlib
import re
import subprocess
import urllib.parse
import warnings

import requests
import urllib3
from bs4 import BeautifulSoup
from pypdf import PdfReader

urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)
warnings.filterwarnings("ignore")

SCRIPT_DIR = pathlib.Path(__file__).resolve().parent
ROOT = SCRIPT_DIR.parent
OUT_JS = ROOT / "data" / "modules" / "conteudo_extraido_editais_wayback.js"
OUT_AUDIT = ROOT / "data" / "bug_audits" / "deep_crawl_audit.json"

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/132.0.0.0 Safari/537.36"
HEADERS = {"User-Agent": UA, "Accept": "text/html,application/xhtml+xml,application/pdf,*/*;q=0.8", "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.7"}

# Padrões CDX inteligentes para descobrir editais e páginas antigas (2020–2026) mesmo quando a URL 2027 é nova
SPECIAL_CDX = {
    "enare_enamed": ("enare.ebserh.gov.br/*", ""),
    "ses_pe": ("upenet.com.br/concursos/*", ".*RED_MED.*"),
    "sus_sp": ("vunesp.com.br/SESA*", ""),
    "usp_sp": ("fuvest.br/residencia*", ""),
    "usp_rp": ("hcrp.usp.br/sitecoreme/*", ""),
    "unicamp": ("fcm.unicamp.br/ensino-extensao/residencia*", ""),
    "unifesp": ("coreme.unifesp.br/*", ""),
    "psu_mg": ("aremg.org.br/*", ".*(edital|resid|processo|vaga|nota|sele).*"),
    "psu_go": ("sistemas.institutoverbena.ufg.br/*", ".*(coreme|resid|ses|202).*"),
    "amrigs": ("amrigs.org.br/*", ".*(prova|edital|resid|vaga|gabarit).*"),
    "amp_pr": ("ucamp.org.br/*", ".*(resid|edital|vaga|nota|conc).*"),
    "sus_ba": ("strixeducacao.com.br/*", ".*(sus|ba|resid|edital|vaga).*"),
    "surce_ce": ("esp.ce.gov.br/*", ".*(resid|surce|edital|sele).*"),
    "uerj": ("cepuerj.uerj.br/*", ".*(resid|med|edital|hupe).*"),
    "ufrj": ("residencia.ufrj.br/*", ""),
    "santa_casa_sp": ("fcmsantacasasp.edu.br/*", ".*(resid|edital|coreme|vaga).*"),
    "iamspe": ("iamspe.sp.gov.br/*", ".*(resid|edital|coreme|prova).*"),
    "albert_einstein": ("ensino.einstein.br/*", ".*(resid|edital|med).*"),
    "sirio_libanes": ("ensino.hospitalsiriolibanes.org.br/*", ".*(resid|edital|med).*"),
    "forcas_armadas": ("esfcex.eb.mil.br/*", ".*(edital|concurs|saud|med|cfo).*"),
}

EDIT_RE = re.compile(r"(edital|retifica|errata|anexo|comunicado|nota\s*informativa|abertura|cronograma|aditivo)", re.I)
VAGA_RE = re.compile(r"(vaga|concorr|inscrit|homolog|demanda|candidato|quadro|relacao)", re.I)
PROV_RE = re.compile(r"(prova|gabarito|recurso|resultado|classifica|convoca|matricul|chamada|final|preliminar|nota)", re.I)
SUBLINK_RE = re.compile(r"(resid[eê]ncia|coreme|processo[-_ ]?seletivo|edita(l|is)|concurs|sele[cç][aã]o|p[oó]s[-_ ]?grad)", re.I)
SKIP_TEXT_RE = re.compile(r"^(home|in[ií]cio|voltar|contato|menu|entrar|login|sobre|fale conosco|saiba mais|ver mais|leia mais|clique aqui|pol[ií]tica|privacidade|cookies|instagram|facebook|youtube|linkedin|twitter|whatsapp)$", re.I)


def load_data_via_node():
    js_code = (
        "const fs=require('fs'),vm=require('vm'),path=require('path');"
        "const ROOT=" + json.dumps(str(ROOT)) + ";"
        "const ctx={window:{},console};ctx.window=ctx;"
        "for(const f of ["
        "'assets/js/core/registry.js',"
        "'data/modules/observatorio_residencia_2020_2026.js',"
        "'data/modules/editais_municipais_filantropia_2020_2026.js',"
        "'data/modules/ies_privadas_expansao_nacional_2020_2026.js',"
        "'data/modules/instituicoes_publicas_nacionais_2020_2026.js',"
        "'data/modules/banco_vagas_editais_2027.js',"
        "'data/modules/links_oficiais_radar_editais.js'"
        "]){vm.runInNewContext(fs.readFileSync(path.join(ROOT,f),'utf8'),ctx);}"
        "const obs=ctx.window.StudyRoadmap.getResidencyObservatory();"
        "console.log(JSON.stringify({processes:obs.processes||[],links:obs.officialLinksAndRadar||{}}));"
    )
    out = subprocess.check_output(["node", "-e", js_code], text=True, encoding="utf-8")
    return json.loads(out)


def clean_text(val, max_len=165):
    s = re.sub(r"\s+", " ", str(val or "")).strip()
    if len(s) > max_len:
        s = s[: max_len - 1].rstrip() + "…"
    return s


def decode_smart(content_bytes):
    if not content_bytes:
        return ""
    try:
        txt = content_bytes.decode("utf-8")
        if txt.count("\ufffd") <= 2:
            return txt
    except UnicodeDecodeError:
        pass
    for enc in ("cp1252", "latin-1"):
        try:
            return content_bytes.decode(enc, errors="ignore")
        except Exception:
            pass
    return content_bytes.decode("utf-8", errors="ignore")


def same_domain(url_a, url_b):
    ha = urllib.parse.urlparse(url_a).netloc.lower().lstrip("www.")
    hb = urllib.parse.urlparse(url_b).netloc.lower().lstrip("www.")
    return bool(ha and hb and (ha == hb or ha.endswith("." + hb) or hb.endswith("." + ha)))


def fetch_page(url, timeout=8):
    try:
        resp = requests.get(url, headers=HEADERS, timeout=timeout, verify=False, allow_redirects=True)
        ctype = (resp.headers.get("Content-Type") or "").lower()
        return {"ok": 200 <= resp.status_code < 400, "status": resp.status_code, "url": resp.url, "ctype": ctype, "content": resp.content[:1_500_000]}
    except Exception:
        return {"ok": False, "status": 0, "url": url, "ctype": "", "content": b""}


def extract_pdf_snippet(url, max_pages=2):
    try:
        resp = requests.get(url, headers=HEADERS, timeout=10, verify=False, allow_redirects=True)
        if not (200 <= resp.status_code < 400) or len(resp.content) > 6_000_000:
            return ""
        reader = PdfReader(io.BytesIO(resp.content))
        parts = []
        for idx in range(min(max_pages, len(reader.pages))):
            t = reader.pages[idx].extract_text() or ""
            if t.strip():
                parts.append(t)
        raw = re.sub(r"\s+", " ", " ".join(parts)).strip()
        return clean_text(raw, 360) if len(raw) >= 30 else ""
    except Exception:
        return ""


def parse_html_extract(base_url, html_text):
    soup = BeautifulSoup(html_text, "lxml")
    title = clean_text(soup.title.string if soup.title and soup.title.string else "", 120)

    # Remove noise tags
    for tag in soup(["script", "style", "noscript", "svg"]):
        tag.decompose()

    headings = []
    seen_h = set()
    for h in soup.find_all(["h1", "h2", "h3"]):
        t = clean_text(h.get_text(" "), 120)
        if len(t) >= 5 and t.lower() not in seen_h and not SKIP_TEXT_RE.match(t):
            seen_h.add(t.lower())
            headings.append(t)
            if len(headings) >= 6:
                break

    tables = []
    for tbl in soup.find_all("table"):
        rows = []
        for tr in tbl.find_all("tr"):
            cells = [clean_text(td.get_text(" "), 80) for td in tr.find_all(["th", "td"])]
            cells = [c for c in cells if c]
            if len(cells) >= 2:
                rows.append(cells[:5])
            if len(rows) >= 6:
                break
        if len(rows) >= 2:
            tables.append(rows)
            if len(tables) >= 2:
                break

    editais = []
    vagas = []
    provas = []
    sublinks = []
    seen_doc = set()
    seen_sub = set()

    for a in soup.find_all("a", href=True):
        href = a["href"].strip()
        if not href or href.startswith(("#", "javascript:", "mailto:", "tel:")):
            continue
        full_url = urllib.parse.urljoin(base_url, href)
        if not full_url.startswith(("http://", "https://")):
            continue
        txt = clean_text(a.get_text(" "), 150)
        is_pdf = ".pdf" in full_url.lower()
        if not txt:
            if is_pdf:
                txt = clean_text(urllib.parse.unquote(pathlib.PurePosixPath(urllib.parse.urlparse(full_url).path).name), 130)
            else:
                continue
        if len(txt) < 4 or SKIP_TEXT_RE.match(txt):
            continue

        date_m = re.search(r"\b(\d{2}/\d{2}/20\d{2})\b", txt)
        date_str = date_m.group(1) if date_m else ""
        doc_item = {"title": txt, "url": full_url, "date": date_str, "type": "PDF" if is_pdf else "HTML"}

        blob = txt + " " + urllib.parse.unquote(full_url)
        key = full_url.lower()
        if key not in seen_doc:
            if VAGA_RE.search(blob):
                seen_doc.add(key)
                if len(vagas) < 8:
                    vagas.append(doc_item)
            elif PROV_RE.search(blob) and (is_pdf or len(txt) >= 10):
                seen_doc.add(key)
                if len(provas) < 8:
                    provas.append(doc_item)
            elif EDIT_RE.search(blob) and (is_pdf or len(txt) >= 10):
                seen_doc.add(key)
                if len(editais) < 8:
                    editais.append(doc_item)
            elif is_pdf:
                seen_doc.add(key)
                if len(editais) < 8:
                    editais.append(doc_item)

        if (not is_pdf) and same_domain(base_url, full_url) and SUBLINK_RE.search(blob) and full_url != base_url:
            if key not in seen_sub:
                seen_sub.add(key)
                score = 0
                if "resid" in blob.lower():
                    score += 3
                if "coreme" in blob.lower():
                    score += 3
                if "edita" in blob.lower():
                    score += 2
                sublinks.append((score, full_url))

    sublinks.sort(key=lambda x: x[0], reverse=True)
    return {
        "title": title,
        "headings": headings,
        "tables": tables,
        "editais": editais,
        "vagasConcorrencia": vagas,
        "provasResultados": provas,
        "sublinks": [u for _, u in sublinks[:2]],
    }


def merge_docs(target, extra):
    for cat in ("editais", "vagasConcorrencia", "provasResultados"):
        seen = {it["url"].lower() for it in target[cat]}
        for it in extra[cat]:
            if it["url"].lower() not in seen and len(target[cat]) < 8:
                seen.add(it["url"].lower())
                target[cat].append(it)
    for h in extra["headings"]:
        if h not in target["headings"] and len(target["headings"]) < 6:
            target["headings"].append(h)
    for tb in extra["tables"]:
        if len(target["tables"]) < 2:
            target["tables"].append(tb)


def crawl_official_process(proc, link_meta):
    pid = proc["id"]
    urls = []
    for k in ("officialPortal", "vagasUrl", "editalUrl"):
        u = link_meta.get(k) or ""
        if u.startswith("http") and u not in urls:
            urls.append(u)

    agg = {
        "portalTitle": "",
        "crawledUrls": [],
        "headings": [],
        "tables": [],
        "editais": [],
        "vagasConcorrencia": [],
        "provasResultados": [],
        "pdfExtracts": [],
    }
    sub_candidates = []
    for u in urls[:2]:
        res = fetch_page(u, timeout=8)
        if not res["ok"]:
            continue
        agg["crawledUrls"].append(res["url"])
        if "pdf" in res["ctype"] or res["url"].lower().endswith(".pdf"):
            continue
        parsed = parse_html_extract(res["url"], decode_smart(res["content"]))
        if not agg["portalTitle"] and parsed["title"]:
            agg["portalTitle"] = parsed["title"]
        merge_docs(agg, parsed)
        for s in parsed["sublinks"]:
            if s not in sub_candidates and s not in urls:
                sub_candidates.append(s)

    # 1-hop: seguir até 2 sublinks de COREME/Residência se poucos documentos na raiz
    total_docs = len(agg["editais"]) + len(agg["vagasConcorrencia"]) + len(agg["provasResultados"])
    if total_docs < 4 and sub_candidates:
        for su in sub_candidates[:2]:
            res = fetch_page(su, timeout=8)
            if not res["ok"] or "html" not in res["ctype"]:
                continue
            agg["crawledUrls"].append(res["url"])
            parsed = parse_html_extract(res["url"], decode_smart(res["content"]))
            merge_docs(agg, parsed)

    # Extrair até 1 PDF oficial de maior relevância nos principais certames
    priority_pids = {"ses_pe", "sus_sp", "usp_sp", "psu_mg", "psu_go", "amp_pr", "amrigs", "sus_ba", "enare_enamed", "uerj", "sms_palmas", "santa_casa_sp", "unicamp", "unifesp", "usp_rp", "iamspe"}
    if pid in priority_pids:
        pdf_cands = [d for d in (agg["vagasConcorrencia"] + agg["editais"] + agg["provasResultados"]) if d.get("type") == "PDF"]
        for pd in pdf_cands[:1]:
            snip = extract_pdf_snippet(pd["url"], max_pages=2)
            if snip:
                agg["pdfExtracts"].append({"title": pd["title"], "url": pd["url"], "snippet": snip})

    return pid, agg


def cdx_query(pattern, filter_regex="", limit=28):
    params = [
        ("url", pattern),
        ("filter", "statuscode:200"),
        ("from", "2020"),
        ("to", "2026"),
        ("output", "json"),
        ("fl", "timestamp,original,mimetype"),
        ("collapse", "urlkey"),
        ("limit", str(limit)),
    ]
    if filter_regex:
        params.append(("filter", "original:" + filter_regex))
    api = "https://web.archive.org/cdx/search/cdx?" + urllib.parse.urlencode(params)
    try:
        resp = requests.get(api, headers={"User-Agent": UA}, timeout=12)
        if resp.status_code != 200:
            return []
        rows = resp.json()
        if not isinstance(rows, list) or len(rows) <= 1:
            return []
        return rows[1:]
    except Exception:
        return []


def nice_title_from_url(orig_url, mimetype):
    parsed = urllib.parse.urlparse(orig_url)
    path_str = urllib.parse.unquote(parsed.path or "").strip("/")
    if not path_str:
        return "Página principal arquivada"
    name = path_str.split("/")[-1]
    name = re.sub(r"\.(pdf|html?|php|aspx|jsp)$", "", name, flags=re.I)
    name = re.sub(r"[%20_+\-]+", " ", name)
    name = re.sub(r"\s+", " ", name).strip()
    if len(name) < 4 and "/" in path_str:
        name = path_str.replace("/", " · ")
    prefix = "[PDF] " if "pdf" in (mimetype or "").lower() else ""
    return clean_text(prefix + (name or "Página arquivada"), 120)


def discover_wayback_for_process(proc, link_meta):
    pid = proc["id"]
    portal = link_meta.get("officialPortal") or ""
    if pid in SPECIAL_CDX:
        pat, filt = SPECIAL_CDX[pid]
        rows = cdx_query(pat, filt, limit=28)
        if not rows and filt:
            rows = cdx_query(pat, "", limit=18)
    else:
        parsed = urllib.parse.urlparse(portal)
        host = parsed.netloc.lower().lstrip("www.")
        if not host:
            return pid, {"totalFound": 0, "patternUsed": "", "byYear": {}, "archivedHighlights": []}
        rows = cdx_query(host + "/*", ".*(resid|coreme|edital|concurs|selecao|sele%C3%A7|vaga|medicin).*", limit=24)
        if not rows:
            rows = cdx_query(host + "/*", "", limit=12)

    by_year = {}
    for row in rows:
        if not isinstance(row, list) or len(row) < 3:
            continue
        ts, orig, mime = str(row[0]), str(row[1]), str(row[2])
        if len(ts) < 4:
            continue
        yr = ts[:4]
        if yr not in {"2020", "2021", "2022", "2023", "2024", "2025", "2026"}:
            continue
        fmt_date = f"{ts[0:4]}-{ts[4:6]}-{ts[6:8]}" if len(ts) >= 8 else yr
        is_pdf = "pdf" in mime.lower() or orig.lower().endswith(".pdf")
        item = {
            "title": nice_title_from_url(orig, mime),
            "date": fmt_date,
            "type": "PDF" if is_pdf else "HTML",
            "archiveUrl": f"https://web.archive.org/web/{ts}/{orig}",
            "originalUrl": orig,
        }
        lst = by_year.setdefault(yr, [])
        if len(lst) < 6:
            lst.append(item)

    total_found = sum(len(v) for v in by_year.values())
    archived_highlights = []
    # Se portal estiver offline ou WAF, tenta abrir 1 captura HTML do Wayback para trazer o título real
    if link_meta.get("verificationStatus") != "verificado_online":
        for yr in sorted(by_year.keys(), reverse=True):
            html_cands = [it for it in by_year[yr] if it["type"] == "HTML"]
            if html_cands:
                it = html_cands[0]
                raw_url = it["archiveUrl"].replace(f"/web/{it['date'].replace('-', '')}", "/web/")
                m = re.search(r"/web/(\d+)/(https?://.+)$", it["archiveUrl"])
                if m:
                    id_url = f"https://web.archive.org/web/{m.group(1)}id_/{m.group(2)}"
                    r = fetch_page(id_url, timeout=8)
                    if r["ok"]:
                        p_wb = parse_html_extract(m.group(2), decode_smart(r["content"]))
                        if p_wb["title"]:
                            archived_highlights.append(f"Arquivo {yr} ({it['date']}): {p_wb['title']}")
                        for hd in p_wb["headings"][:2]:
                            archived_highlights.append(f"{yr} · {hd}")
                break

    return pid, {
        "totalFound": total_found,
        "byYear": by_year,
        "archivedHighlights": archived_highlights[:4],
    }


def compute_area_weights(pid, proc):
    text = (pid + " " + (proc.get("name") or "") + " " + (proc.get("especialidadesTop") or "")).lower()
    if "pequeno_principe" in pid:
        return [
            {"area": "Pediatria", "pct": 40},
            {"area": "Clínica Médica", "pct": 20},
            {"area": "Cirurgia Geral", "pct": 15},
            {"area": "Ginecologia e Obstetrícia", "pct": 15},
            {"area": "Medicina Preventiva", "pct": 10},
        ]
    if "accamargo" in pid or "liga_cancer" in pid or "laureano" in pid or "hospital_amor" in pid:
        return [
            {"area": "Clínica Médica", "pct": 30},
            {"area": "Cirurgia Geral", "pct": 28},
            {"area": "Ginecologia e Obstetrícia", "pct": 16},
            {"area": "Pediatria", "pct": 14},
            {"area": "Medicina Preventiva", "pct": 12},
        ]
    if "sms_palmas" in pid or "sms_florianopolis" in pid or "sms_jp" in pid or "unifip" in pid:
        return [
            {"area": "Medicina Preventiva / MFC", "pct": 32},
            {"area": "Clínica Médica", "pct": 24},
            {"area": "Pediatria", "pct": 18},
            {"area": "Ginecologia e Obstetrícia", "pct": 16},
            {"area": "Cirurgia Geral", "pct": 10},
        ]
    if "hcor" in pid:
        return [
            {"area": "Clínica Médica", "pct": 38},
            {"area": "Cirurgia Geral", "pct": 24},
            {"area": "Pediatria", "pct": 14},
            {"area": "Ginecologia e Obstetrícia", "pct": 12},
            {"area": "Medicina Preventiva", "pct": 12},
        ]
    if "uerj" in pid or "sus_ba" in pid or "enare" in pid:
        return [
            {"area": "Clínica Médica", "pct": 22},
            {"area": "Cirurgia Geral", "pct": 20},
            {"area": "Pediatria", "pct": 20},
            {"area": "Ginecologia e Obstetrícia", "pct": 18},
            {"area": "Medicina Preventiva", "pct": 20},
        ]
    if "imip" in pid or "materno" in text:
        return [
            {"area": "Pediatria", "pct": 26},
            {"area": "Ginecologia e Obstetrícia", "pct": 24},
            {"area": "Clínica Médica", "pct": 20},
            {"area": "Cirurgia Geral", "pct": 15},
            {"area": "Medicina Preventiva", "pct": 15},
        ]
    return [
        {"area": "Clínica Médica", "pct": 20},
        {"area": "Cirurgia Geral", "pct": 20},
        {"area": "Pediatria", "pct": 20},
        {"area": "Ginecologia e Obstetrícia", "pct": 20},
        {"area": "Medicina Preventiva", "pct": 20},
    ]


def crawl_cursinho_hubs(hub_urls):
    out = {}
    for key, u in hub_urls.items():
        if not u:
            continue
        res = fetch_page(u, timeout=8)
        if not res["ok"] or "html" not in res["ctype"]:
            out[key] = {"url": u, "ok": False, "title": "", "headings": []}
            continue
        p = parse_html_extract(res["url"], decode_smart(res["content"]))
        out[key] = {"url": res["url"], "ok": True, "title": p["title"], "headings": p["headings"][:5], "tables": p["tables"][:1]}
    return out


def main():
    data = load_data_via_node()
    procs = data["processes"]
    links_mod = data["links"]
    by_id_links = links_mod.get("byProcessId") or {}
    hub_urls = (links_mod.get("meta") or {}).get("cursinhoHubs") or {}
    print(f"Loaded {len(procs)} processes. Starting deep extraction...")

    # Stage A: Crawl official portals + 1-hop + pypdf
    official_map = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as ex:
        futs = [ex.submit(crawl_official_process, p, by_id_links.get(p["id"], {})) for p in procs]
        for fut in concurrent.futures.as_completed(futs):
            pid, agg = fut.result()
            official_map[pid] = agg

    total_docs = sum(len(v["editais"]) + len(v["vagasConcorrencia"]) + len(v["provasResultados"]) for v in official_map.values())
    total_pdfs_parsed = sum(len(v["pdfExtracts"]) for v in official_map.values())
    print(f"Stage A done: {total_docs} official documents extracted across {sum(1 for v in official_map.values() if v['crawledUrls'])} live portals; {total_pdfs_parsed} PDF snippets parsed.")

    # Stage B: Crawl cursinho hubs
    cur_hubs_data = crawl_cursinho_hubs(hub_urls)
    # Also fetch verified direct Medway guides/radars
    direct_mw = {}
    mw_targets = {}
    for pid, meta in by_id_links.items():
        cur = meta.get("cursinhos") or {}
        if cur.get("medwayGuiaIsDirect"):
            mw_targets[pid + "_g"] = cur["medwayGuia"]
        if cur.get("medwayRadarIsDirect"):
            mw_targets[pid + "_r"] = cur["medwayRadar"]
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
        futs = {ex.submit(fetch_page, u, 8): k for k, u in mw_targets.items()}
        for fut in concurrent.futures.as_completed(futs):
            k = futs[fut]
            res = fut.result()
            if res["ok"] and "html" in res["ctype"]:
                p = parse_html_extract(res["url"], decode_smart(res["content"]))
                direct_mw[k] = {"title": p["title"], "headings": p["headings"][:4], "tables": p["tables"][:1]}
    print(f"Stage B done: {sum(1 for v in cur_hubs_data.values() if v.get('ok'))}/{len(cur_hubs_data)} cursinho hubs + {len(direct_mw)} direct Medway pages extracted.")

    # Stage C: Wayback CDX 2020–2026 discovery (polite concurrency=4)
    wb_map = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
        futs = [ex.submit(discover_wayback_for_process, p, by_id_links.get(p["id"], {})) for p in procs]
        for fut in concurrent.futures.as_completed(futs):
            pid, wb = fut.result()
            wb_map[pid] = wb

    wb_total_items = sum(v["totalFound"] for v in wb_map.values())
    wb_procs_with_hits = sum(1 for v in wb_map.values() if v["totalFound"] > 0)
    print(f"Stage C done: {wb_total_items} historical Wayback CDX items discovered across {wb_procs_with_hits}/{len(procs)} processes.")

    today = datetime.date.today().isoformat()
    by_proc_out = {}
    for p in procs:
        pid = p["id"]
        off = official_map.get(pid, {})
        wb = wb_map.get(pid, {"totalFound": 0, "byYear": {}, "archivedHighlights": []})
        lm = by_id_links.get(pid, {})
        gr = lm.get("guiaResumo") or {}
        cur_highlights = []
        if pid + "_g" in direct_mw and direct_mw[pid + "_g"]["headings"]:
            cur_highlights.append("Medway Guia: " + " · ".join(direct_mw[pid + "_g"]["headings"][:2]))
        if pid + "_r" in direct_mw and direct_mw[pid + "_r"]["headings"]:
            cur_highlights.append("Medway Radar: " + " · ".join(direct_mw[pid + "_r"]["headings"][:2]))
        if cur_hubs_data.get("estrategiaMed", {}).get("headings"):
            cur_highlights.append("Estratégia MED: " + cur_hubs_data["estrategiaMed"]["headings"][0])
        if cur_hubs_data.get("medcof", {}).get("headings"):
            cur_highlights.append("MedCofHub: " + cur_hubs_data["medcof"]["headings"][0])
        if cur_hubs_data.get("setimoAno", {}).get("headings"):
            cur_highlights.append("Sétimo Ano: " + cur_hubs_data["setimoAno"]["headings"][0])
        if p.get("tendenciaQuestoes"):
            cur_highlights.append("Síntese da Banca: " + clean_text(p["tendenciaQuestoes"], 180))

        cur_tables = []
        for tk in (pid + "_g", pid + "_r"):
            if tk in direct_mw and direct_mw[tk].get("tables"):
                cur_tables.extend(direct_mw[tk]["tables"][:1])

        quick_specs = [
            {"label": "Banca Atual", "value": clean_text(p.get("bancaAtual") or "COREME / Oficial", 90)},
            {"label": "Vagas Recentes", "value": clean_text(p.get("vagasRecentes") or "N/D", 80)},
            {"label": "Concorrência", "value": clean_text(p.get("concorrenciaRecente") or "N/D", 80)},
            {"label": "Ocupação", "value": clean_text(p.get("ocupacaoResumo") or "N/D", 90)},
            {"label": "Formato 1ª Fase", "value": clean_text(p.get("modeloProva") or "Objetiva", 95)},
            {"label": "Pesos / 2ª Fase", "value": clean_text(gr.get("pesosFases") or p.get("segundaFase") or "Conforme edital", 95)},
        ]

        by_proc_out[pid] = {
            "processId": pid,
            "officialPortalTitle": off.get("portalTitle") or "",
            "crawledUrlsCount": len(off.get("crawledUrls") or []),
            "officialHeadings": off.get("headings") or [],
            "officialTables": off.get("tables") or [],
            "officialDocs": {
                "editais": off.get("editais") or [],
                "vagasConcorrencia": off.get("vagasConcorrencia") or [],
                "provasResultados": off.get("provasResultados") or [],
            },
            "pdfExtracts": off.get("pdfExtracts") or [],
            "cursinhoSynthesis": {
                "areaWeights": compute_area_weights(pid, p),
                "quickSpecs": quick_specs,
                "highlights": cur_highlights[:6],
                "tables": cur_tables[:1],
            },
            "waybackCdx": wb,
        }

    payload = {
        "meta": {
            "generatedDate": today,
            "totalProcesses": len(by_proc_out),
            "portalsCrawledLive": sum(1 for v in official_map.values() if v.get("crawledUrls")),
            "totalOfficialDocsExtracted": total_docs,
            "totalPdfSnippetsParsed": total_pdfs_parsed,
            "totalWaybackItemsFound": wb_total_items,
            "processesWithWaybackCdx": wb_procs_with_hits,
            "directMedwayPagesExtracted": len(direct_mw),
        },
        "byProcessId": by_proc_out,
    }

    OUT_AUDIT.parent.mkdir(parents=True, exist_ok=True)
    OUT_AUDIT.write_text(json.dumps({"meta": payload["meta"], "cursinhoHubs": cur_hubs_data}, ensure_ascii=False, indent=2), encoding="utf-8")

    js_lines = [
        "// Auto-generated by scripts/18_deep_crawl_official_cursinhos_wayback.py (ES2017 strict)",
        "(function (global) {",
        '  "use strict";',
        "  var R = global.StudyRoadmap;",
        '  if (!R || typeof R.registerResidencyObservatory !== "function") return;',
        "  R.registerResidencyObservatory({ extractedOfficialContent: " + json.dumps(payload, ensure_ascii=False, indent=2) + " });",
        "})(window);",
        "",
    ]
    OUT_JS.write_text("\n".join(js_lines), encoding="utf-8")
    print(f"Wrote {OUT_JS} ({OUT_JS.stat().st_size} bytes)")
    print(json.dumps(payload["meta"], ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
