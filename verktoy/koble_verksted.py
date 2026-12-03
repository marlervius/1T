#!/usr/bin/env python3
"""Kobler LaTeX-læreverket (kapitler/ og pdf/) til Matematikkverkstedet (dist/).

Leser alle seksjoner under kapitler/, henter metadata, «Hva kan jeg?»-punkter,
«Mitt språk»-ordlister, vanlige feil og tilhørende OneNote-PDF-er i pdf/,
og genererer den statiske ES-modulen:

  matematikkverksted/dist/laereverk-katalog.js

Bruk:
  python3 verktoy/koble_verksted.py
  python3 verktoy/koble_verksted.py --sjekk   # feiler hvis katalogen er utdatert
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROT = Path(__file__).resolve().parent.parent
KAPITLER = ROT / "kapitler"
PDF = ROT / "pdf"
MAAL = ROT / "matematikkverksted" / "dist" / "laereverk-katalog.js"

# Kobling fra 1T-seksjonsnummer (LaTeX) til ferdighets-ID-er i Matematikkverkstedet 1T
SEKSJON_TIL_FERDIGHET = {
    "1.1": ["algebra/1"],
    "1.2": ["algebra/3"],
    "1.3": ["algebra/1"],
    "1.4": ["funksjoner/2", "algebra/2"],
    "2.1": ["algebra/2", "likninger/1"],
    "2.2": ["likninger/2"],
    "2.3": ["andregrad/1"],
    "2.4": ["likninger/3", "andregrad/3"],
    "3.1": ["funksjoner/1"],
    "3.2": ["andregrad/2"],
    "3.3": ["polynomdivisjon/1", "polynomdivisjon/2"],
    "3.4": ["funksjoner/2", "polynomdivisjon/3"],
    "3.5": ["funksjoner/3"],
    "3.6": ["modellering/1", "modellering/2", "modellering/3"],
    "4.1": ["derivasjon/1"],
    "4.2": ["derivasjon/2"],
    "4.3": ["derivasjon/2"],
    "4.4": ["derivasjon/3"],
    "5.1": ["trigonometri/1"],
    "5.2": ["trigonometri/2"],
    "5.3": ["trigonometri/2"],
    "5.4": ["trigonometri/2"],
    "5.5": ["trigonometri/3"],
}


def ren_latex_tekst(tekst: str) -> str:
    """Beholder $...$-matematikk for KaTeX, men rydder rene LaTeX-tekstmakroer."""
    t = tekst.strip()
    t = re.sub(r"\\textbf\{([^{}]*)\}", r"\1", t)
    t = re.sub(r"\\textit\{([^{}]*)\}", r"\1", t)
    t = re.sub(r"\\emph\{([^{}]*)\}", r"\1", t)
    t = t.replace(r"\%", "%").replace(r"\&", "&").replace("~", " ")
    t = re.sub(r"\\,", " ", t)
    t = re.sub(r"\s+", " ", t)
    return t.strip()


def ren_tittel(t: str) -> str:
    t = re.sub(r"\\[a-zA-Z]+", "", t)
    return re.sub(r"[${}\\/:]", "", t).strip()


def les_kommentarfri(path: Path) -> str:
    if not path.exists():
        return ""
    linjer = []
    for linje in path.read_text(encoding="utf-8").splitlines():
        linjer.append(re.sub(r"(?<!\\)%.*", "", linje))
    return "\n".join(linjer)


def hent_klammer(tekst: str, start_idx: int) -> tuple[str, int] | None:
    """Henter innholdet inne i balanserte {...} fra og med indeks start_idx."""
    if start_idx >= len(tekst) or tekst[start_idx] != "{":
        return None
    dybde = 0
    for i in range(start_idx, len(tekst)):
        ch = tekst[i]
        if ch == "\\" and i + 1 < len(tekst):
            continue
        if ch == "{" and (i == 0 or tekst[i - 1] != "\\"):
            dybde += 1
        elif ch == "}" and (i == 0 or tekst[i - 1] != "\\"):
            dybde -= 1
            if dybde == 0:
                return tekst[start_idx + 1 : i], i + 1
    return None


def finn_makro(tekst: str, navn: str) -> str:
    m = re.search(rf"\\{navn}\{{", tekst)
    if not m:
        return ""
    funn = hent_klammer(tekst, m.end() - 1)
    return ren_latex_tekst(funn[0]) if funn else ""


def les_hva_kan_jeg(meta: str) -> list[dict]:
    punkter = []
    for m in re.finditer(r"\\kan\{(\d+)\}\{", meta):
        del_nr = int(m.group(1))
        funn = hent_klammer(meta, m.end() - 1)
        if funn:
            punkter.append({"del": del_nr, "tekst": ren_latex_tekst(funn[0])})
    return punkter


def les_ordliste(tekst: str) -> list[dict]:
    ord_liste = []
    sett = set()
    for blokk in re.findall(r"\\begin\{ordliste\}(.*?)\\end\{ordliste\}", tekst, flags=re.S):
        for linje in blokk.splitlines():
            linje = linje.strip()
            if not linje or "&" not in linje:
                continue
            deler = linje.split("&")
            if len(deler) < 2:
                continue
            ord_navn = ren_latex_tekst(deler[0])
            forklaring = ren_latex_tekst(re.sub(r"\\\\\s*$", "", deler[1]))
            nokkel = ord_navn.lower()
            if ord_navn and forklaring and nokkel not in sett:
                sett.add(nokkel)
                ord_liste.append({"ord": ord_navn, "forklaring": forklaring})
    return ord_liste


def les_vanlige_feil(tekst: str) -> list[str]:
    feil = []
    for blokk in re.findall(r"\\begin\{vanligfeil\}(.*?)\\end\{vanligfeil\}", tekst, flags=re.S):
        for m in re.finditer(r"\\item\s+([^\n]+)", blokk):
            punkt = ren_latex_tekst(m.group(1))
            if punkt:
                feil.append(punkt)
    return feil[:6]


def finn_pdfer(kapittel_mappe: str, snr: str) -> dict:
    pdf_mappe = PDF / kapittel_mappe
    resultat = {"teori": "", "utfordring": "", "fasit": ""}
    if not pdf_mappe.exists():
        return resultat
    for fil in sorted(pdf_mappe.glob(f"{snr} *.pdf")):
        rel = fil.relative_to(ROT).as_posix()
        navn = fil.name
        if navn.endswith("- Teori og oppgaver.pdf"):
            resultat["teori"] = rel
        elif navn.endswith("- Ekstra utfordring.pdf"):
            resultat["utfordring"] = rel
        elif navn.endswith("- Fasit.pdf"):
            resultat["fasit"] = rel
    return resultat


def les_seksjon(mappe: Path) -> dict:
    meta = les_kommentarfri(mappe / "meta.tex")
    teori = les_kommentarfri(mappe / "teori-og-oppgaver.tex")

    m = re.search(r"\\seksjon\{([^}]*)\}\{([^}]*)\}", meta)
    if not m:
        raise ValueError(f"Fant ikke \\seksjon i {mappe / 'meta.tex'}")
    snr = m.group(1).strip()
    tittel = ren_tittel(m.group(2))

    km_raw = finn_makro(meta, "kompetansemaal")
    km = [int(x) for x in re.findall(r"\d+", km_raw)]

    hva_kan_jeg = les_hva_kan_jeg(meta)

    kapittel_mappe = mappe.parent.name
    return {
        "nr": snr,
        "kapittelMappe": kapittel_mappe,
        "mappe": mappe.relative_to(ROT).as_posix(),
        "tittel": tittel,
        "undertittel": finn_makro(meta, "undertittel"),
        "maal": finn_makro(meta, "maal"),
        "km": km,
        "ferdigheter": SEKSJON_TIL_FERDIGHET.get(snr, []),
        "hvaKanJeg": hva_kan_jeg,
        "ordliste": les_ordliste(teori),
        "vanligeFeil": les_vanlige_feil(teori),
        "pdf": finn_pdfer(kapittel_mappe, snr),
    }


def generer_modul() -> tuple[str, int]:
    seksjonsmapper = sorted(m.parent for m in KAPITLER.glob("*/*/meta.tex"))
    seksjoner = [les_seksjon(m) for m in seksjonsmapper]
    data_json = json.dumps(seksjoner, ensure_ascii=False, indent=2)

    kode = f"""// Generert automatisk av verktoy/koble_verksted.py fra kapitler/ og pdf/.
// Ikke rediger manuelt – kjør `python3 verktoy/koble_verksted.py` etter endringer i LaTeX-læreverket.

export const LAEREVERK_SEKSJONER = {data_json};

const PER_NR = new Map(LAEREVERK_SEKSJONER.map(s => [s.nr, s]));

export function seksjonForNr(nr) {{
  return PER_NR.get(String(nr || '').trim()) || null;
}}

export function seksjonerForFerdighet(ferdighetId) {{
  const id = String(ferdighetId || '').trim();
  if (!id) return [];
  return LAEREVERK_SEKSJONER.filter(s => s.ferdigheter.includes(id));
}}

export function ordlisteForFerdighet(ferdighetId) {{
  const sett = new Set();
  const ut = [];
  for (const s of seksjonerForFerdighet(ferdighetId)) {{
    for (const post of s.ordliste || []) {{
      const nokkel = post.ord.toLowerCase();
      if (!sett.has(nokkel)) {{
        sett.add(nokkel);
        ut.push({{ ...post, seksjon: s.nr }});
      }}
    }}
  }}
  return ut;
}}

export function vanligeFeilForFerdighet(ferdighetId) {{
  const ut = [];
  for (const s of seksjonerForFerdighet(ferdighetId)) {{
    for (const feil of s.vanligeFeil || []) {{
      ut.push({{ seksjon: s.nr, tittel: s.tittel, tekst: feil }});
    }}
  }}
  return ut;
}}

export function pdfLenke(relativSti, baseUrl = '..') {{
  if (!relativSti) return '';
  const renBase = String(baseUrl || '..').replace(/\\/+$/, '');
  const kodet = relativSti.split('/').map(encodeURIComponent).join('/');
  return `${{renBase}}/${{kodet}}`;
}}
"""
    return kode, len(seksjoner)


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--sjekk", action="store_true", help="Kontroller at katalogen er oppdatert uten å skrive.")
    args = p.parse_args()

    innhold, antall = generer_modul()
    if args.sjekk:
        eksisterende = MAAL.read_text(encoding="utf-8") if MAAL.exists() else ""
        if eksisterende != innhold:
            sys.exit("FEIL: matematikkverksted/dist/laereverk-katalog.js er utdatert. Kjør python3 verktoy/koble_verksted.py")
        print(f"OK: {MAAL.relative_to(ROT)} er oppdatert ({antall} seksjoner).")
        return

    MAAL.write_text(innhold, encoding="utf-8")
    print(f"OK: Skrev {MAAL.relative_to(ROT)} med {antall} seksjoner.")


if __name__ == "__main__":
    main()
