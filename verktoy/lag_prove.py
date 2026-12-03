#!/usr/bin/env python3
"""Genererer en ferdig LaTeX-prøve + fasit fra eksisterende 1T-seksjoner i kapitler/.

Bruk:
  python3 verktoy/lag_prove.py --seksjoner 1.1 2.3 3.2 --nivaa 1 2 --tittel "Kapittelprøve 1T"
  python3 verktoy/lag_prove.py --seksjoner 1.1 1.2 --ut build/prover/prove1
"""
from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

ROT = Path(__file__).resolve().parent.parent
KAPITLER = ROT / "kapitler"


def finn_seksjonsmappe(nr: str) -> Path | None:
    for meta in sorted(KAPITLER.glob("*/*/meta.tex")):
        tekst = meta.read_text(encoding="utf-8")
        m = re.search(r"\\seksjon\{([^}]*)\}", tekst)
        if m and m.group(1).strip() == nr.strip():
            return meta.parent
    return None


def trekk_oppgaver(teori_tekst: str, tillatte_nivaa: set[int]) -> list[dict]:
    treff = list(re.finditer(r"\\oppg\{([^}]*)\}\{(\d)\}\{\\(uh|mh|prog|uk|mk)\}", teori_tekst))
    oppgaver = []
    for i, m in enumerate(treff):
        slutt = treff[i + 1].start() if i + 1 < len(treff) else len(teori_tekst)
        kropp = teori_tekst[m.end():slutt]
        # Kutt før eventuelle nye \del, \nivaahode eller \begin{sjekk}
        kutt = re.search(r"\\(?:del|nivaahode)\{|\\begin\{(?:sjekk|ordliste|mustkunne)\}", kropp)
        if kutt:
            kropp = kropp[:kutt.start()]
        nivaa = int(m.group(2))
        if nivaa in tillatte_nivaa:
            oppgaver.append({
                "nr": m.group(1),
                "nivaa": nivaa,
                "merke": m.group(3),
                "kropp": kropp.strip(),
            })
    return oppgaver


def trekk_fasit(fasit_tekst: str) -> dict[str, str]:
    resultat = {}
    treff = list(re.finditer(r"\\fasitoppg\{([^}]*)\}", fasit_tekst))
    for i, m in enumerate(treff):
        slutt = treff[i + 1].start() if i + 1 < len(treff) else len(fasit_tekst)
        kropp = fasit_tekst[m.end():slutt]
        kutt = re.search(r"\\fasitdel\{|\\begin\{", kropp)
        if kutt:
            kropp = kropp[:kutt.start()]
        resultat[m.group(1).strip()] = kropp.strip()
    return resultat


def bygg_prove_tex(seksjoner: list[str], nivaaer: list[int], tittel: str, maks_per_seksjon: int) -> tuple[str, str]:
    tillatte = set(nivaaer)
    valgte = []
    for snr in seksjoner:
        mappe = finn_seksjonsmappe(snr)
        if not mappe:
            sys.exit(f"Fant ikke seksjon {snr} under kapitler/")
        teori = (mappe / "teori-og-oppgaver.tex").read_text(encoding="utf-8")
        fasit = trekk_fasit((mappe / "fasit.tex").read_text(encoding="utf-8"))
        oppg = trekk_oppgaver(teori, tillatte)[:maks_per_seksjon]
        for o in oppg:
            valgte.append((snr, o, fasit.get(o["nr"], "Se seksjonsfasit.")))

    elev_linjer = [
        r"\documentclass[11pt,a4paper]{article}",
        r"\usepackage{laereverk}",
        r"\input{oppsett}",
        rf"\seksjon{{Prøve}}{{{tittel}}}",
        rf"\undertittel{{Seksjoner: {', '.join(seksjoner)} · Nivå {', '.join(map(str, nivaaer))}}}",
        r"\begin{document}",
        rf"\section*{{{tittel}}}",
        r"Navn: \underline{\hspace{7cm}} \hfill Dato: \underline{\hspace{3.5cm}}",
        "",
    ]
    fasit_linjer = [
        r"\documentclass[11pt,a4paper]{article}",
        r"\usepackage{laereverk}",
        r"\input{oppsett}",
        rf"\seksjon{{Fasit}}{{{tittel}}}",
        r"\begin{document}",
        rf"\section*{{Fasit — {tittel}}}",
        "",
    ]

    for idx, (snr, o, ftekst) in enumerate(valgte, 1):
        elev_linjer.append(rf"\oppg{{{idx}}}{{{o['nivaa']}}}{{\{o['merke']}}}")
        elev_linjer.append(f"% Kilde: seksjon {snr} oppgave {o['nr']}")
        elev_linjer.append(o["kropp"])
        elev_linjer.append("")

        fasit_linjer.append(rf"\fasitoppg{{{idx}}} % (seksjon {snr}, oppgave {o['nr']})")
        fasit_linjer.append(ftekst)
        fasit_linjer.append("")

    elev_linjer.append(r"\end{document}")
    fasit_linjer.append(r"\end{document}")
    return "\n".join(elev_linjer) + "\n", "\n".join(fasit_linjer) + "\n"


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--seksjoner", nargs="+", required=True, help="Seksjonsnumre, f.eks. 1.1 2.3")
    p.add_argument("--nivaa", nargs="+", type=int, default=[1, 2], choices=[1, 2, 3])
    p.add_argument("--maks", type=int, default=3, help="Maks antall oppgaver per seksjon")
    p.add_argument("--tittel", default="Prøve i Matematikk 1T")
    p.add_argument("--ut", default=str(ROT / "build" / "prover" / "prove"))
    args = p.parse_args()

    elev_tex, fasit_tex = bygg_prove_tex(args.seksjoner, args.nivaa, args.tittel, args.maks)
    ut_base = Path(args.ut)
    ut_base.parent.mkdir(parents=True, exist_ok=True)
    elev_fil = ut_base.with_name(ut_base.name + "-elev.tex")
    fasit_fil = ut_base.with_name(ut_base.name + "-fasit.tex")
    elev_fil.write_text(elev_tex, encoding="utf-8")
    fasit_fil.write_text(fasit_tex, encoding="utf-8")
    print(f"OK: Skrev {elev_fil} og {fasit_fil}")


if __name__ == "__main__":
    main()
