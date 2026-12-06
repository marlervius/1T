# Læreverk i Matematikk 1T & Matematikkverkstedet (Vg1–Vg3)

En samlet, åpen og matematisk etterprøvbar plattform for matematikk i norsk videregående skole (LK20) — som kobler **ferdige LaTeX/OneNote-PDF-er for 1T** med den **interaktive webapplikasjonen Matematikkverkstedet** for alle ni VGS-fag: **1T, 1P, 2P, 1P-Y HO, 1P-Y Elektro, Statistikk (MAT11-01), Matematikk for økonomi (MAT12-01), R1 og R2**.

---

## To sammenkoblede deler i samme repo

### 1. Læreverk i Matematikk 1T (LaTeX → OneNote-PDF)
Teori, oppgaver på tre nivå, ekstra utfordringsark og fasit for hele 1T (LK20, MAT09-02). **23 seksjoner, 69 PDF-er** i [`pdf/`](pdf/).

* **Kapittel 1 Tall og algebra:** 1.1 Potenser · 1.2 Kvadratsetningene og faktorisering · 1.3 Rotuttrykk og brøkeksponenter · 1.4 Rasjonale uttrykk
* **Kapittel 2 Likninger og ulikheter:** 2.1 Uttrykk, identiteter, likninger og formler · 2.2 Likningssystemer · 2.3 Andregradslikninger · 2.4 Ulikheter
* **Kapittel 3 Funksjoner:** 3.1 Funksjonsbegrepet og lineære funksjoner · 3.2 Andregradsfunksjoner · 3.3 Polynomfunksjoner og polynomdivisjon · 3.4 Rasjonale funksjoner · 3.5 Eksponential- og potensfunksjoner · 3.6 Modellering
* **Kapittel 4 Vekstfart og derivasjon:** 4.1 Gjennomsnittlig og momentan vekstfart · 4.2 Den deriverte · 4.3 Derivasjonsregler for polynom · 4.4 Drøfting av funksjoner
* **Kapittel 5 Trigonometri:** 5.1 Sinus, cosinus og tangens · 5.2 Arealsetningen · 5.3 Sinussetningen · 5.4 Cosinussetningen · 5.5 Sammensatte problemer

Alle svar og mellomsteg i fasitene er kontrollert automatisk med Python (`sympy`, rundt 3 500 kontroller) via `verktoy/sjekk.py`.

### 2. Matematikkverkstedet (`matematikkverksted/`)
Null-avhengighets statisk webapplikasjon (HTML, CSS, ES-moduler + lokalt bundlet KaTeX) som dekker **alle ni VGS-fag** (`1T`, `1P`, `2P`, `1P-Y HO`, `1P-Y Elektro`, `Statistikk (MAT11-01)`, `Matematikk for økonomi (MAT12-01)`, `R1`, `R2`):

* **Én felles sannhetskilde (`verktoy/koble_verksted.py` → `dist/laereverk-katalog.js`):** Hver 1T-leksjon viser automatisk tilhørende OneNote-PDF-hefter, «Hva kan jeg?»-sjekklister, «Mitt språk»-ordlister og vanlige feil direkte fra LaTeX-kildene i `kapitler/`.
* **Tverrfaglig kunnskapsgraf (`dist/tverrfag-graf.js` + `dist/mestring.js`):** Bayesiansk mestringsmodell + FSRS-inspirert glemselskurve, forutsetningsbroer på tvers av alle ni fag (f.eks. fra R2/R1/Statistikk/Økonomi tilbake til 1T, 1P/2P og ungdomstrinn) og *implicit review*.
* **Eksakt rettemotor & steg-for-steg-kontroll (`dist/motor.js` + `dist/utregning.js`):** `BigInt`-brøk- og polynommotor som vurderer hele utregninger linje for linje og diagnostiserer vanlige feil (glemt kryssledd, parentesfeil, fortegnsfeil ved flytting over likhetstegnet).
* **Prøvegenerator (Web + LaTeX) (`dist/provegenerator.js`, `verktoy/lag_prove.py`):** Lager parallelle A/B/C-versjoner med poengfordeling, kompetansemåloversikt, utskrifts-HTML og direkte eksport til `stil/laereverk.sty`.
* **Personvernvennlig klassesynk og Live klasserom (`dist/live.html`, `dist/live.mjs`, `supabase/migrations/`):** Lokal lagring som standard, ingen elevkontoer, valgfri skoleadministrert Supabase-synk for alle ni fag, pluss Live klasseromsøkt med 6-tegns romkode, skjermpause og anonym tavlevisning.
* **Verifisert sokratisk veileder (`dist/veileder.js`):** Deterministisk sokratisk veiledning drevet av regnemotorens verifiserte feildiagnose og «Mitt språk»-ordlister, med valgfritt opt-in AI-grensesnitt med automatisk fasitlekkasjefilter.

---

## Komme i gang

### Kjøre tester (Matematikkverkstedet)
```bash
node --test matematikkverksted/tests/*.test.mjs
```

### Starte Matematikkverkstedet lokalt
```bash
python3 -m http.server 8000 --directory matematikkverksted/dist
```

### Synkronisere LaTeX-læreverket til webappen
```bash
python3 verktoy/koble_verksted.py
```

### Bygge PDF-er eller lage LaTeX-prøve fra kommandolinjen
```bash
python3 verktoy/bygg.py --alle
python3 verktoy/lag_prove.py --seksjoner 1.1 2.3 3.2 --nivaa 1 2 --tittel "Kapittelprøve 1T"
```

### Legge PDF-ene i OneNote
1. Last ned PDF-en fra [`pdf/`](pdf/).
2. I OneNote: **Sett inn → Filutskrift** (*Insert → File Printout*).
3. Fasiten legges i lærerdelen eller låses til du vil dele den.
