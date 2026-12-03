function result(q, answer, unit, hint, solution, wrong, feedback) {
  const rounded = v => Math.round(v * 100) / 100;
  const target = rounded(answer);
  return { q, answer: target, unit, hint, solution, wrong: rounded(wrong) === target ? null : rounded(wrong), feedback };
}
const n = (s, mod, offset = 0) => Math.abs(Math.trunc(s)) % mod + offset;

export const course = {
  title: 'S2',
  intro: 'Matematikk S2 bygger videre på S1 med rekker, integrasjon, økonomisk overskudd, normalfordeling, hypotesetesting og statistisk modellering.',
  source: 'https://www.udir.no/lk20/mat06-02/',
  chapters: [
    {
      id: 'rekker',
      title: 'Følger, rekker og annuitetslån',
      summary: 'Bruk aritmetiske og geometriske rekker på sparing, nåverdi og lån.',
      theory: [
        'Summen av en aritmetisk rekke er $S_n = \\frac{n(a_1 + a_n)}{2}$. For en geometrisk rekke med kvotient $k \\ne 1$ er $S_n = a_1 \\frac{k^n - 1}{k - 1}$.',
        'En uendelig geometrisk rekke konvergerer mot $S = \\frac{a_1}{1 - k}$ når $|k| < 1$. Fast sparing og annuitetslån modelleres direkte som geometriske rekker.'
      ],
      example: [
        'En geometrisk rekke har $a_1 = 100$ og $k = 0{,}5$.',
        'Siden $|0{,}5| < 1$, er summen $S = \\frac{100}{1 - 0{,}5} = 200$.'
      ],
      activity: 'Sammenlikn et annuitetslån og et serielån på 200 000 kr over 5 år med 5 % årlig rente. Sett opp betalingsplan og begrunn hvorfor samlede rentekostnader blir ulike.',
      criteria: ['Setter opp geometrisk rekke for annuitet.', 'Beregner terminbeløp og renter korrekt.', 'Begrunner forskjellen i samlet rente.'],
      model: 'Serielån har raskere nedbetaling av hovedstol i starten og dermed lavere total rente enn annuitetslån ved lik løpetid og rentesats.',
      teacher: 'Vis hvordan hvert innskudd i en spareavtale vokser i ulikt antall terminer og danner leddene i en geometrisk rekke.',
      goals: ['Utforske og bruke aritmetiske og geometriske rekker til å løse praktiske problemer i sparing og lån.'],
      task(level, seed) {
        const a1 = n(seed, 5, 2) * 10;
        if (level === 0) return result(`En aritmetisk rekke har $a_1 = ${a1}$, $a_5 = ${a1 + 40}$ og $n = 5$. Finn summen $S_5$.`, 5 * (a1 + a1 + 40) / 2, '', 'Bruk $S_n = \\frac{n(a_1 + a_n)}{2}$.', `$S_5 = \\frac{5(${a1} + ${a1 + 40})}{2} = ${5 * (a1 + a1 + 40) / 2}$.`, 5 * a1, 'Bruk gjennomsnittet av første og siste ledd.');
        if (level === 1) return result(`En uendelig geometrisk rekke har $a_1 = ${a1}$ og $k = 0{,}5$. Finn summen $S$.`, a1 * 2, '', 'Bruk $S = \\frac{a_1}{1 - k}$.', `$S = \\frac{${a1}}{1 - 0{,}5} = ${a1 * 2}$.`, a1 / 2, 'Del på $1 - k = 0{,}5$, som dobler $a_1$.');
        return result(`En geometrisk rekke har $a_1 = ${a1}$ og $k = 2$. Finn summen av de 4 første leddene $S_4$.`, a1 * 15, '', 'Bruk $S_4 = a_1 \\cdot \\frac{2^4 - 1}{2 - 1}$.', `$S_4 = ${a1} \\cdot 15 = ${a1 * 15}$.`, a1 * 16, 'Husk $-1$ i telleren $k^n - 1$.');
      }
    },
    {
      id: 'integrasjon',
      title: 'Integrasjon og akkumulert endring',
      summary: 'Finn antideriverte og tolk bestemte integraler som samlet endring og areal.',
      theory: [
        'For $r \\ne -1$ er $\\int x^r\\,dx = \\frac{1}{r+1}x^{r+1} + C$. Analysens fundamentalteorem gir $\\int_a^b f(x)\\,dx = F(b) - F(a)$ der $F\'(x) = f(x)$.',
        'Når $f(t)$ angir en endringsrate (f.eks. produksjon per time), gir $\\int_a^b f(t)\\,dt$ den samlede mengden i tidsrommet $[a, b]$.'
      ],
      example: [
        'Regn ut $\\int_0^3 (2x + 1)\\,dx$. En antiderivert er $F(x) = x^2 + x$.',
        '$F(3) - F(0) = (9 + 3) - 0 = 12$.'
      ],
      activity: 'En strøm av besøkende følger raten $r(t) = 30t - 3t^2$ personer per time for $0 \\le t \\le 10$. Beregn samlet antall besøkende og finn når halvparten har ankommet.',
      criteria: ['Finner korrekt antiderivert.', 'Tolker integralet med riktig måleenhet.', 'Bruker symmetri eller likning for å finne tidspunktet for halvparten.'],
      model: '$\\int_0^{10} (30t - 3t^2)\\,dt = [15t^2 - t^3]_0^{10} = 1500 - 1000 = 500$ personer. Grafen er symmetrisk om $t = 5$, så halvparten har kommet ved $t = 5$ timer.',
      teacher: 'Knytt alltid integralets enhet til produktet av enhetene på $y$- og $x$-aksen.',
      goals: ['Beregne bestemte og ubestemte integraler og tolke dem som areal og samlet endring.'],
      task(level, seed) {
        const a = n(seed, 5, 1), b = n(seed, 4, 2);
        if (level === 0) return result(`Regn ut $\\int_0^{${b}} ${2 * a}x\\,dx$.`, a * b * b, '', 'En antiderivert til $2ax$ er $ax^2$.', `$[${a}x^2]_0^{${b}} = ${a * b * b}$.`, 2 * a * b, 'Antiderivert av $2ax$ er $ax^2$, ikke $2ax$.');
        if (level === 1) return result(`Regn ut $\\int_0^{${b}} (3x^2 + ${a})\\,dx$.`, b ** 3 + a * b, '', 'Antideriver hvert ledd: $x^3 + ax$.', `$[x^3 + ${a}x]_0^{${b}} = ${b ** 3 + a * b}$.`, 3 * b * b + a, 'Du må antiderivere før du setter inn grensene.');
        return result(`Finn $\\int_1^3 (2x + ${a})\\,dx$.`, (9 + 3 * a) - (1 + a), '', 'Bruk $F(3) - F(1)$ med $F(x) = x^2 + ax$.', `$(9 + ${3 * a}) - (1 + ${a}) = ${(9 + 3 * a) - (1 + a)}$.`, 9 + 3 * a, 'Husk å trekke fra $F(1)$ i nedre grense.');
      }
    },
    {
      id: 'okonomi',
      title: 'Konsument- og produsentoverskudd',
      summary: 'Bruk integrasjon til å analysere markedsvekt og samfunnsøkonomisk overskudd.',
      theory: [
        'I markedslikevekt skjærer etterspørselskurven $E(x)$ og tilbudskurven $T(x)$ hverandre i likevektspunktet $(x_0, p_0)$.',
        'Konsumentoverskuddet er $\\int_0^{x_0} (E(x) - p_0)\\,dx$, og produsentoverskuddet er $\\int_0^{x_0} (p_0 - T(x))\\,dx$.'
      ],
      example: [
        'La $E(x) = 100 - 2x$ og $T(x) = 20 + 2x$. Likevekt gir $100 - 2x = 20 + 2x \\implies x_0 = 20$, $p_0 = 60$.',
        'Konsumentoverskudd: $\\int_0^{20} (40 - 2x)\\,dx = 400$.'
      ],
      activity: 'Et marked har $E(x) = 120 - x$ og $T(x) = 30 + 2x$. Finn likevektspris, omsatt mengde og begge overskuddene. Hva skjer med totalt overskudd hvis det innføres en avgift på 15 kr per enhet?',
      criteria: ['Finner likevektspunktet algebraisk.', 'Beregner konsument- og produsentoverskudd med integraler.', 'Analyserer effektivitetstapet ved avgift.'],
      model: 'Før avgift: $x_0 = 30$, $p_0 = 90$. Konsumentoverskudd $450$, produsentoverskudd $900$. Med avgift 15 kr faller mengden til $x = 25$, og dødvektstapet blir $\\frac{1}{2}\\cdot 5\\cdot 15 = 37{,}5$.',
      teacher: 'Tegn trekantene i koordinatsystemet slik at elevene ser sammenhengen mellom integral og geometrisk areal.',
      goals: ['Bruke integrasjon og funksjonsanalyse til å beregne og drøfte konsument- og produsentoverskudd.'],
      task(level, seed) {
        const k = n(seed, 4, 1) * 10;
        const x0 = 20;
        const p0 = k + 2 * x0;
        const e0 = p0 + 2 * x0;
        if (level === 0) return result(`Etterspørselen er $E(x) = ${e0} - 2x$ og tilbudet $T(x) = ${k} + 2x$. Finn likevektsmengden $x_0$.`, x0, 'enheter', 'Sett $E(x) = T(x)$.', `$${e0} - 2x = ${k} + 2x$ gir $4x = ${e0 - k}$ og $x_0 = ${x0}$.`, p0, 'Du skal finne mengden $x_0$, ikke prisen.');
        if (level === 1) return result(`For samme marked ($E(x) = ${e0} - 2x$, $x_0 = ${x0}$, $p_0 = ${p0}$), finn konsumentoverskuddet.`, 0.5 * x0 * (e0 - p0), 'kr', 'Beregn $\\int_0^{x_0} (E(x) - p_0)\\,dx$ (areal av trekant).', `$\\frac{1}{2} \\cdot ${x0} \\cdot (${e0} - ${p0}) = ${0.5 * x0 * (e0 - p0)}$ kr.`, x0 * (e0 - p0), 'Husk faktoren $\\frac{1}{2}$ for trekantarealet.');
        return result(`For samme marked ($T(x) = ${k} + 2x$, $x_0 = ${x0}$, $p_0 = ${p0}$), finn samlet overskudd (konsument + produsent).`, x0 * (e0 - p0), 'kr', 'Summer arealene over og under $p_0$.', `Begge overskuddene er ${0.5 * x0 * (e0 - p0)} kr, samlet ${x0 * (e0 - p0)} kr.`, 0.5 * x0 * (e0 - p0), 'Samlet overskudd er summen av begge trekantene.');
      }
    },
    {
      id: 'normalfordeling',
      title: 'Normalfordeling og sentralgrenseteoremet',
      summary: 'Standardiser observasjoner og regn med gjennomsnitt av utvalg.',
      theory: [
        'En normalfordelt størrelse $X \\sim N(\\mu, \\sigma)$ standardiseres med $Z = \\frac{X - \\mu}{\\sigma} \\sim N(0, 1)$. Omtrent 68 % ligger innenfor $\\mu \\pm \\sigma$ og 95 % innenfor $\\mu \\pm 2\\sigma$.',
        'Sentralgrenseteoremet sier at gjennomsnittet $\\bar{X}$ av $n$ uavhengige observasjoner har standardavvik $\\frac{\\sigma}{\\sqrt{n}}$.'
      ],
      example: [
        'Hvis $X \\sim N(100, 15)$ og $x = 130$, er standardisert verdi $z = \\frac{130 - 100}{15} = 2$.',
        'For et utvalg på $n = 25$ har gjennomsnittet $\\bar{X}$ standardavvik $\\frac{15}{\\sqrt{25}} = 3$.'
      ],
      activity: 'En kaffemaskin fyller kopper med forventning 200 mL og standardavvik 8 mL. Undersøk forskjellen på spredningen for én enkelt kopp og gjennomsnittet av 16 kopper.',
      criteria: ['Beregner $z$-verdi korrekt.', 'Skiller mellom $\\sigma$ for én måling og $\\sigma/\\sqrt{n}$ for utvalgsgjennomsnitt.', 'Tolker resultatet i praktisk sammenheng.'],
      model: 'For én kopp er $\\sigma = 8$ mL; for snittet av 16 kopper er $\\sigma_{\\bar{X}} = 8/\\sqrt{16} = 2$ mL, altså fire ganger smalere spredning.',
      teacher: 'La elevene se hvorfor $n$ må firedobles for å halvere standardavviket til gjennomsnittet.',
      goals: ['Bruke normalfordeling og sentralgrenseteoremet til å beregne sannsynligheter og tolke spredning.'],
      task(level, seed) {
        const mu = n(seed, 5, 5) * 10, sd = n(seed, 4, 2) * 2;
        if (level === 0) return result(`La $X \\sim N(${mu}, ${sd})$. Finn den standardiserte verdien $z$ for $x = ${mu + 2 * sd}$.`, 2, '', 'Bruk $z = \\frac{x - \\mu}{\\sigma}$.', `$z = \\frac{${mu + 2 * sd} - ${mu}}{${sd}} = 2$.`, 2 * sd, 'Del avviket på standardavviket $\\sigma$.');
        if (level === 1) return result(`En populasjon har standardavvik $\\sigma = ${sd * 2}$. Hva er standardavviket til gjennomsnittet $\\bar{X}$ for et utvalg på $n = 16$?`, (sd * 2) / 4, '', 'Bruk $\\sigma_{\\bar{X}} = \\frac{\\sigma}{\\sqrt{n}}$.', `$\\frac{${sd * 2}}{\\sqrt{16}} = ${(sd * 2) / 4}$.`, (sd * 2) / 16, 'Del på $\\sqrt{n} = 4$, ikke på $n = 16$.');
        return result(`Hvor mange observasjoner $n$ trengs for at standardavviket til $\\bar{X}$ skal bli en femtedel av $\\sigma$?`, 25, '', 'Løs $\\frac{1}{\\sqrt{n}} = \\frac{1}{5}$.', `$\\sqrt{n} = 5$ gir $n = 25$.`, 5, 'Husk at $n$ står under kvadratroten.');
      }
    },
    {
      id: 'hypotesetest',
      title: 'Hypotesetesting og p-verdi',
      summary: 'Formuler nullhypotese, tolk p-verdier og vurder type 1- og type 2-feil.',
      theory: [
        'Nullhypotesen $H_0$ representerer ingen endring eller status quo. Alternativhypotesen $H_1$ angir påstanden vi undersøker.',
        'p-verdien er sannsynligheten for å få et minst like ekstremt resultat som det observerte, gitt at $H_0$ er sann. Vi forkaster $H_0$ når $p < \\alpha$ (signifikansnivået).'
      ],
      example: [
        'Ved signifikansnivå $\\alpha = 0{,}05$ og beregnet $p$-verdi $0{,}023$: Siden $0{,}023 < 0{,}05$, forkaster vi $H_0$.',
        'Forkastning beviser ikke $H_1$ med 100 % sikkerhet — det finnes en risiko for type 1-feil.'
      ],
      activity: 'En kommune hevder at minst 60 % av innbyggerne er fornøyde med kollektivtilbudet. I en undersøkelse blant 100 tilfeldige svarer 51 at de er fornøyde. Formuler $H_0$ og $H_1$, regn ut $z$-testobservator og drøft konklusjonen ved $\\alpha = 0{,}05$.',
      criteria: ['Formulerer riktige hypoteser med populasjonsparameter.', 'Beregner standardfeil under $H_0$.', 'Tolker p-verdi uten å si at $H_0$ er «bevist».'],
      model: '$H_0: p = 0{,}60$, $H_1: p < 0{,}60$. Standardfeil $\\sqrt{0{,}6\\cdot 0{,}4 / 100} \\approx 0{,}049$. $z = (0{,}51 - 0{,}60)/0{,}049 \\approx -1{,}84$, $p \\approx 0{,}033 < 0{,}05$. Vi har grunnlag for å forkaste $H_0$.',
      teacher: 'Bruk tid på den vanligste misoppfatningen: p-verdien er IKKE sannsynligheten for at $H_0$ er sann.',
      goals: ['Gjennomføre og kritisk vurdere hypotesetester og tolke signifikansnivå, p-verdi og feiltyper.'],
      task(level, seed) {
        const nObs = 100;
        const p0 = 0.5;
        const obs = 50 + n(seed, 3, 2) * 5;
        const z = (obs / 100 - p0) / 0.05;
        if (level === 0) return result(`En test har signifikansnivå $\\alpha = 5\\%$. Hva er $\\alpha$ skrevet som desimaltall?`, 0.05, '', 'Del prosenttallet på 100.', `$5\\% = 0{,}05$.`, 0.5, '$5\\% = 5/100 = 0{,}05$, ikke $0{,}5$.');
        if (level === 1) return result(`Under $H_0: p = 0{,}5$ med $n = ${nObs}$, hva er standardfeilen $\\sqrt{\\frac{p(1-p)}{n}}$?`, 0.05, '', 'Sett $p = 0{,}5$ og $n = 100$ inn under rottegnet.', `$\\sqrt{0{,}25 / 100} = 0{,}05$.`, 0.25, 'Husk både divisjon med $n$ og kvadratroten.');
        return result(`Under $H_0: p = 0{,}5$ ($n = 100$, standardfeil $0{,}05$) observeres $\\hat{p} = ${(obs / 100).toFixed(2).replace('.', ',')}$. Finn testobservatoren $z$.`, z, '', 'Bruk $z = \\frac{\\hat{p} - p_0}{SE}$.', `$z = \\frac{${(obs / 100).toFixed(2)} - 0{,}50}{0{,}05} = ${z}$.`, obs - 50, 'Del differansen på standardfeilen $0{,}05$.');
      }
    },
    {
      id: 'modellering',
      title: 'Statistisk modellering og regresjon',
      summary: 'Vurder sammenhenger i reelle data med regresjon og residualanalyse.',
      theory: [
        'I lineær regresjon $\\hat{y} = ax + b$ minimeres summen av kvadrerte residualer $\\sum (y_i - \\hat{y}_i)^2$.',
        'Forklaringsgraden $R^2$ viser hvor stor andel av variasjonen i $y$ som forklares av modellen, men høy $R^2$ alene beviser ikke årsakssammenheng.'
      ],
      example: [
        'En modell gir $\\hat{y} = 2{,}5x + 10$. For observasjonen $(4, 23)$ er prediksjonen $\\hat{y} = 20$.',
        'Residualen er $y - \\hat{y} = 23 - 20 = 3$.'
      ],
      activity: 'Bruk et reelt samfunnsøkonomisk datasett (f.eks. boligpris mot areal). Tilpass en lineær modell, beregn residualene og vurder om et systematisk mønster i residualplottet tyder på en ikke-lineær sammenheng.',
      criteria: ['Beregner prediksjoner og residualer korrekt.', 'Skiller mellom korrelasjon og kausalitet.', 'Vurderer modellens gyldighetsområde ved ekstrapolering.'],
      model: 'Et tilfeldig spredt residualplott rundt null støtter lineær modell; et buet mønster peker mot at en ikke-lineær modell passer bedre.',
      teacher: 'Vis et eksempel på høy korrelasjon uten årsakssammenheng (spuriøs sammenheng).',
      goals: ['Planlegge, gjennomføre og vurdere statistiske undersøkelser og regresjonsmodeller av reelle data.'],
      task(level, seed) {
        const a = n(seed, 4, 2), b = n(seed, 6, 4), x = n(seed, 5, 2);
        const yHat = a * x + b;
        const yObs = yHat + 3;
        if (level === 0) return result(`En regresjonslinje er $\\hat{y} = ${a}x + ${b}$. Finn prediksjonen $\\hat{y}$ når $x = ${x}$.`, yHat, '', 'Sett $x$ inn i formelen.', `$\\hat{y} = ${a}\\cdot ${x} + ${b} = ${yHat}$.`, a * x, 'Husk konstantleddet $b$.');
        if (level === 1) return result(`For $\\hat{y} = ${a}x + ${b}$ observeres $y = ${yObs}$ ved $x = ${x}$. Finn residualen $y - \\hat{y}$.`, 3, '', 'Regn først ut $\\hat{y}$, trekk deretter fra $y$.', `$\\hat{y} = ${yHat}$, så residualen er $${yObs} - ${yHat} = 3$.`, -3, 'Residualen er definert som observert minus predikert ($y - \\hat{y}$).');
        return result(`En lineær modell har korrelasjonskoeffisient $r = 0{,}8$. Hva er forklaringsgraden $R^2$?`, 0.64, '', 'Kvadrer $r$.', `$R^2 = 0{,}8^2 = 0{,}64$ (64 %).`, 0.8, 'Forklaringsgraden er kvadratet av korrelasjonen $r$.');
      }
    }
  ]
};
