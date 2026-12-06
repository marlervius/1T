function result(q, answer, unit, hint, solution, wrong, feedback) {
  const rounded = v => Math.round(v * 100) / 100;
  const target = rounded(answer);
  return { q, answer: target, unit, hint, solution, wrong: rounded(wrong) === target ? null : rounded(wrong), feedback };
}
const n = (s, mod, offset = 0) => Math.abs(Math.trunc(s)) % mod + offset;

export const course = {
  title: 'Økonomi',
  intro: 'Matematikk for økonomi (MAT12-01) kobler renter, inflasjon, nåverdi, annuitetslån, lineær optimering og derivasjon av økonomiske funksjoner. Sammenlikn alternativer over tid og begrunn valg med tall og modeller.',
  source: 'https://www.udir.no/lk20/MAT12-01',
  chapters: [
    {
      id: 'renter',
      title: 'Rente på rente, inflasjon og effektiv rente',
      summary: 'Forklar rente på rente, prisindeks, kroneverdi og forskjellen på nominell, effektiv og kontinuerlig rente.',
      theory: [
        'Med årlig rente $r$ vokser et innskudd $K_0$ etter $n$ år til $K_n = K_0(1 + r)^n$. Ved $m$ renteterminer i året med nominell rente $r$ er årlig effektiv rente $\\left(1 + \\frac{r}{m}\\right)^m - 1$, og ved kontinuerlig rente blir vekstfaktoren $e^r$.',
        'Inflasjon reduserer kjøpekraften. Hvis prisindeksen øker fra $I_0$ til $I_1$, tilsvarer et beløp $B_0$ i gammel kroneverdi $B_1 = B_0 \\cdot \\frac{I_1}{I_0}$ i nye kroner.'
      ],
      example: [
        'Nominell rente $6\\%$ fordelt på 2 halvårlige terminer gir effektiv rente $(1 + 0{,}03)^2 - 1 = 0{,}0609$, altså $6{,}09\\%$.',
        'Ved kontinuerlig forrentning på $6\\%$ blir effektiv årlig rente $e^{0{,}06} - 1 \\approx 6{,}18\\%$.'
      ],
      activity: 'Sammenlikn 100 000 kr satt inn til 6 % nominell rente over 10 år med årlig, månedlig og kontinuerlig forrentning. Undersøk deretter hva realverdien blir dersom årlig inflasjon er 3 %.',
      criteria: ['Beregner nominell, effektiv og kontinuerlig rente korrekt.', 'Skiller mellom nominell beløpsvekst og reell kjøpekraft.', 'Forklarer hvorfor hyppigere renteterminer gir høyere effektiv rente.'],
      model: 'Etter 10 år: årlig $179\\,085$ kr, månedlig $181\\,940$ kr, kontinuerlig $182\\,212$ kr. Med $3\\%$ inflasjon må beløpet deles på $1{,}03^{10} \\approx 1{,}344$ for å finne realverdien i dagens kroner.',
      teacher: 'La elevene utforske grensen $\\lim_{m\\to\\infty} (1 + r/m)^m = e^r$ i regneark eller Python.',
      goals: [
        'Bruke prosentregning til å forklare og utforske hvordan rente på rente påvirker innskudd og hvordan inflasjon påvirker kroneverdi og prisindeks.',
        'Utforske kontinuerlig rente ved hjelp av digitale verktøy og forklare forskjellen på nominell, effektiv og kontinuerlig rente.'
      ],
      task(level, seed) {
        const k0 = n(seed, 5, 2) * 1000;
        if (level === 0) return result(`Et innskudd på $${k0}$ kr får $10\\%$ rente per år. Hva er saldoen etter 2 år med rente på rente?`, k0 * 1.21, 'kr', 'Bruk vekstfaktor $1{,}10^2 = 1{,}21$.', `$${k0} \\cdot 1{,}10^2 = ${k0 * 1.21}$ kr.`, k0 * 1.2, 'Husk at du får rente også på første års rente (rente på rente).');
        if (level === 1) return result(`Prisindeksen øker fra $100$ til $125$. Hvor mye koster en vare som tidligere kostet $${k0 / 10}$ kr hvis prisen følger indeksen?`, (k0 / 10) * 1.25, 'kr', 'Multipliser prisen med $\\frac{125}{100} = 1{,}25$.', `$${k0 / 10} \\cdot 1{,}25 = ${(k0 / 10) * 1.25}$ kr.`, (k0 / 10) + 25, 'Bruk forholdstallet $125/100$, ikke $+25$ kr.');
        return result(`En nominell årsrente på $20\\%$ forrentes halvårlig ($10\\%$ per halvår). Hva blir den effektive årsrenten i prosent?`, 21, '%', 'Regn ut $((1 + 0{,}10)^2 - 1) \\cdot 100$.', `$1{,}10^2 - 1 = 0{,}21$, altså $21\\%$.`, 20, 'Halvårlig forrentning gir rente på rente i andre halvår.');
      }
    },
    {
      id: 'naaverdi',
      title: 'Nåverdi, framtidsverdi og sparing',
      summary: 'Modellere sparing, utbetalinger og økonomiske alternativer over tid med nåverdi og framtidsverdi.',
      theory: [
        'En krone i dag er verdt mer enn en krone om noen år fordi den kan forrentes. Framtidsverdien etter $n$ år er $FV = NV \\cdot (1 + r)^n$.',
        'Nåverdien av en framtidig utbetaling $FV$ om $n$ år ved kalkulasjonsrente $r$ er $NV = \\frac{FV}{(1 + r)^n}$. For å sammenlikne betalingsstrømmer over tid regner vi alle beløp om til samme tidspunkt.'
      ],
      example: [
        'Hva er nåverdien av $12\\,100$ kr om 2 år når kalkulasjonsrenten er $10\\%$?',
        '$NV = \\frac{12\\,100}{1{,}10^2} = \\frac{12\\,100}{1{,}21} = 10\\,000$ kr.'
      ],
      activity: 'Du kan velge mellom 50 000 kr i dag eller 28 000 kr om 1 år pluss 28 000 kr om 2 år. Beregn nåverdien av begge alternativene ved 4 % og ved 8 % rente, og avgjør ved hvilken rente alternativene er likeverdige.',
      criteria: ['Diskonterer hvert beløp med riktig eksponent.', 'Sammenlikner alternativer på felles tidspunkt.', 'Drøfter hvordan rentenivået endrer beslutningen.'],
      model: 'Ved $4\\%$: $NV = 28000/1{,}04 + 28000/1{,}04^2 \\approx 52\\,811$ kr (utbetaling over 2 år lønner seg). Ved $8\\%$: $NV \\approx 49\\,931$ kr (50 000 kr i dag lønner seg).',
      teacher: 'Tegn alltid en tidslinje med år $0, 1, 2, \\dots$ før elevene setter opp diskonteringene.',
      goals: ['Bruke nåverdi og framtidsverdi til å modellere sparing, lån og avbetaling og sammenlikne økonomiske alternativ over tid ved hjelp av digitale verktøy.'],
      task(level, seed) {
        const nv = n(seed, 5, 2) * 1000;
        if (level === 0) return result(`Du setter inn $${nv}$ kr til $5\\%$ rente i 1 år. Hva er framtidsverdien?`, nv * 1.05, 'kr', 'Multipliser med vekstfaktoren $1{,}05$.', `$${nv} \\cdot 1{,}05 = ${nv * 1.05}$ kr.`, nv * 0.05, 'Ta med både startbeløpet og renten.');
        if (level === 1) return result(`Hva er nåverdien av $${nv * 1.21}$ kr som utbetales om 2 år ved $10\\%$ rente?`, nv, 'kr', 'Del på $1{,}10^2 = 1{,}21$.', `$\\frac{${nv * 1.21}}{1{,}21} = ${nv}$ kr.`, nv * 1.21 * 0.8, 'Diskontering innebærer å dele på $(1 + r)^2$.');
        return result(`Du får $${nv * 1.1}$ kr om 1 år og $${nv * 1.21}$ kr om 2 år. Finn samlet nåverdi ved $10\\%$ rente.`, 2 * nv, 'kr', 'Finn nåverdien av hvert beløp for seg og legg sammen.', `$\\frac{${nv * 1.1}}{1{,}1} + \\frac{${nv * 1.21}}{1{,}21} = ${nv} + ${nv} = ${2 * nv}$ kr.`, nv * 2.31, 'Beløp på ulike tidspunkter må diskonteres før de legges sammen.');
      }
    },
    {
      id: 'rekker',
      title: 'Geometriske rekker og annuitetslån',
      summary: 'Bruk geometriske rekker til å finne terminbeløp i annuitetslån og beregne effektiv rente med gebyr.',
      theory: [
        'Summen av en geometrisk rekke med første ledd $a_1$ og kvotient $k \\ne 1$ er $S_n = a_1 \\cdot \\frac{k^n - 1}{k - 1}$.',
        'I et annuitetslån betales samme terminbeløp $T$ hver termin. Lånebeløpet $L$ er lik summen av nåverdiene til alle terminbeløpene: $L = \\sum_{i=1}^{n} \\frac{T}{(1 + r)^i} = T \\cdot \\frac{1 - (1 + r)^{-n}}{r}$. Gebyrer øker den effektive renten fordi du betaler mer per termin enn det rene lånet tilsier.'
      ],
      example: [
        'Et fast sparebeløp på $1000$ kr i 4 år med vekstfaktor $k = 1{,}05$ (satt inn i starten av hvert år) gir $S_4 = 1050 \\cdot \\frac{1{,}05^4 - 1}{0{,}05} \\approx 4526$ kr.',
        'I et annuitetslån finnes $T$ ved å løse $L = T \\cdot \\frac{1 - (1 + r)^{-n}}{r}$ for $T$.'
      ],
      activity: 'Et lån på 150 000 kr betales tilbake som annuitetslån over 5 årlige terminer med 6 % nominell rente og 1 500 kr i etableringsgebyr. Bruk geometrisk rekke til å finne terminbeløpet og bruk digitalt verktøy til å bestemme den effektive renten inkludert gebyr.',
      criteria: ['Setter opp geometrisk rekke for nåverdien av terminbeløpene.', 'Beregner terminbeløpet korrekt.', 'Finner og tolker effektiv rente med gebyr digitalt.'],
      model: 'Terminbeløp $T = 150000 \\cdot 0{,}06 / (1 - 1{,}06^{-5}) \\approx 35\\,609$ kr. Med $1500$ kr gebyr mottar låntaker netto $148\\,500$ kr, som gir effektiv rente ca. $6{,}38\\%$.',
      teacher: 'Vis hvordan nåverdien av terminbeløpene danner en geometrisk rekke med kvotient $k = (1 + r)^{-1}$.',
      goals: ['Bruke formelen for geometriske rekker til å bestemme terminbeløpet i et annuitetslån og til å beregne årlig effektiv rente ved hjelp av digitale verktøy når lånet har gebyr.'],
      task(level, seed) {
        const a1 = n(seed, 5, 2) * 100;
        if (level === 0) return result(`En geometrisk rekke har $a_1 = ${a1}$ og kvotient $k = 2$. Finn summen av de 3 første leddene $S_3$.`, a1 * 7, '', 'Bruk $S_3 = a_1 \\cdot \\frac{2^3 - 1}{2 - 1}$ eller legg sammen $a_1 + 2a_1 + 4a_1$.', `$${a1} \\cdot (1 + 2 + 4) = ${a1 * 7}$.`, a1 * 6, 'De tre leddene er $a_1$, $2a_1$ og $4a_1$.');
        if (level === 1) return result(`En geometrisk rekke har $a_1 = ${a1}$ og $k = 2$. Finn $S_4$.`, a1 * 15, '', 'Bruk $S_4 = a_1 \\cdot \\frac{2^4 - 1}{2 - 1}$.', `$${a1} \\cdot 15 = ${a1 * 15}$.`, a1 * 16, 'Husk $-1$ i $k^n - 1$.');
        const T = n(seed, 4, 2) * 1210;
        const L = T / 1.1 + T / 1.21;
        return result(`Et 2-årig annuitetslån med $10\\%$ rente har årlig terminbeløp $T = ${T}$ kr. Hva var lånebeløpet $L$ (sum av nåverdiene)?`, L, 'kr', 'Bruk $L = \\frac{T}{1{,}1} + \\frac{T}{1{,}1^2}$.', `$\\frac{${T}}{1{,}1} + \\frac{${T}}{1{,}21} = ${L}$ kr.`, 2 * T, 'Hvert terminbeløp må neddiskonteres til tidspunkt 0.');
      }
    },
    {
      id: 'funksjoner',
      title: 'Potens-, eksponential- og logaritmefunksjoner i økonomi',
      summary: 'Løs rente- og vekstproblemer med eksponentialfunksjoner, potensfunksjoner og naturlige logaritmer.',
      theory: [
        'Den naturlige logaritmen $\\ln(x)$ er den omvendte funksjonen til $e^x$, slik at $\\ln(e^x) = x$ og $\\ln(a^t) = t\\ln(a)$ for $a > 0$.',
        'Når vi kjenner startkapital og rente og ønsker å finne hvor lang tid det tar før beløpet når et mål, bruker vi logaritmer til å løse for eksponenten $t$. Potensfunksjoner $f(x) = ax^b$ brukes blant annet til å beskrive skalafordeler og etterspørsel med konstant elastisitet.'
      ],
      example: [
        'Hvor mange år tar det før et innskudd dobler seg ved $5\\%$ kontinuerlig rente ($e^{0{,}05t} = 2$)?',
        'Ta $\\ln$ på begge sider: $0{,}05t = \\ln 2 \\implies t = \\frac{\\ln 2}{0{,}05} \\approx 13{,}86$ år.'
      ],
      activity: 'Utled formelen for doblingstid $t = \\frac{\\ln 2}{r}$ ved kontinuerlig rente og sammenlikn den med tommelfingerregelen $70 / p$ (der $p$ er renten i prosent) for rentesatser fra 1 % til 12 %.',
      criteria: ['Bruker regnereglene for $\\ln$ korrekt.', 'Løser eksponentiallikninger knyttet til renteregning.', 'Vurderer nøyaktigheten til tilnærmingen $70/p$.'],
      model: 'Siden $\\ln 2 \\approx 0{,}693$, er $t = 69{,}3 / p$ eksakt ved kontinuerlig rente; ved årlig rente passer $70/p$ til $72/p$ svært godt for lave renter.',
      teacher: 'Knytt $\\ln(e^r) = r$ direkte tilbake til kapittelet om kontinuerlig rente.',
      goals: ['Bruke egenskapene til potensfunksjoner, eksponentialfunksjoner og naturlige logaritmefunksjoner til å utforske og løse problemer knyttet til renteregning.'],
      task(level, seed) {
        const k = n(seed, 5, 2), a = n(seed, 4, 2);
        if (level === 0) return result(`Forenkle uttrykket $\\ln(e^{${k}})$.`, k, '', '$\\ln$ og $e^x$ er hverandres omvendte funksjoner.', `$\\ln(e^{${k}}) = ${k}$.`, Math.exp(k), 'Bruk identiteten $\\ln(e^k) = k$.');
        if (level === 1) return result(`Løs likningen ${a}^t = ${a ** k}. Finn $t$.`, k, '', 'Skriv begge sider med samme grunntall, eller bruk $\\ln$.', `${a}^{${k}} = ${a ** k}$ gir $t = ${k}$.`, a, 'Du skal finne tiden (eksponenten) $t$.');
        return result(`Etterspørselen følger potensfunksjonen $Q(p) = ${a * 100} \\cdot p^{-2}$. Hvor mange prosent av $Q(1)$ er $Q(2)$?`, 25, '%', 'Sammenlikn $2^{-2} = \\frac{1}{4}$ med $1^{-2} = 1$.', `$\\frac{Q(2)}{Q(1)} = 2^{-2} = 0{,}25 = 25\\%$.`, 50, 'Eksponenten er $-2$, så dobling av pris deler mengden på $2^2 = 4$.');
      }
    },
    {
      id: 'optimering',
      title: 'Lineære budsjettvilkår og lineær optimering',
      summary: 'Skisser mulighetsområder fra budsjettvilkår og finn maksimum og minimum for lineære funksjoner.',
      theory: [
        'Et lineært budsjettvilkår på formen $p_1 x + p_2 y \\le B$ (med $x \\ge 0, y \\ge 0$) avgrenser et lukket mulighetsområde (polygon) i første kvadrant.',
        'I lineær optimering oppnår en lineær målfunksjon $Z(x, y) = c_1 x + c_2 y$ sitt maksimum og minimum i minst ett av hjørnepunktene til mulighetsområdet.'
      ],
      example: [
        'En bedrift produserer $x$ bord og $y$ stoler med vilkårene $x \\ge 0$, $y \\ge 0$, $x + y \\le 10$ og $2x + y \\le 14$, og profitt $P = 300x + 200y$.',
        'Hjørnepunktene er $(0,0)$, $(7,0)$, $(4,6)$ og $(0,10)$. Høyest profitt gir $(4,6)$ med $P = 300\\cdot 4 + 200\\cdot 6 = 2400$ kr.'
      ],
      activity: 'Et bakeri lager to kakeslag med begrenset tid i ovn og begrenset mengde mel. Sett opp de lineære ulikhetene, tegn mulighetsområdet, finn alle hjørnepunktene og bestem produksjonsplanen som gir høyest dekningsbidrag.',
      criteria: ['Oversetter tekstlige begrensninger til riktige ulikheter.', 'Skisserer mulighetsområdet og finner skjæringspunktene algebraisk.', 'Evaluerer målfunksjonen i alle hjørnepunkter og begrunner optimal løsning.'],
      model: 'Skjæringspunktet mellom to begrensningslinjer finnes som et likningssystem med to ukjente. Sammenlikning av målfunksjonen i alle hjørnepunkter garanterer globalt maksimum.',
      teacher: 'Bruk nivålinjer $c_1 x + c_2 y = k$ for å vise visuelt hvorfor løsningen alltid treffer et hjørne.',
      goals: [
        'Bruke og forklare lineære budsjettvilkår og skissere områder i planet som er avgrenset av koordinataksene og ett eller flere budsjettvilkår.',
        'Bruke lineær optimering til å bestemme maksimum og minimum for lineære funksjoner over områder i planet som er avgrenset av rette linjer, og bruke løsningene til å analysere økonomiske og samfunnsfaglige problemstillinger.'
      ],
      task(level, seed) {
        const b = n(seed, 4, 3) * 100;
        const p1 = 20, p2 = 25;
        if (level === 0) return result(`Et budsjett på $${b}$ kr brukes på vare A til $20$ kr og vare B til $25$ kr ($20x + 25y \\le ${b}$). Hvor mange av vare A har du maksimalt råd til når $y = 0$?`, b / p1, 'stk', 'Sett $y = 0$ og del budsjettet på $20$.', `$x \\le ${b} / 20 = ${b / p1}$.`, b / p2, 'Del på prisen til vare A ($20$ kr).');
        const c1 = n(seed, 3, 2) * 10, c2 = n(seed, 3, 1) * 10;
        const z1 = c1 * 6, z2 = c1 * 4 + c2 * 5, z3 = c2 * 8;
        const maks = Math.max(z1, z2, z3);
        if (level === 1) return result(`Et mulighetsområde har hjørnepunktene $(0,0)$, $(6,0)$, $(4,5)$ og $(0,8)$. Finn maksimal verdi for $Z(x,y) = ${c1}x + ${c2}y$.`, maks, '', 'Regn ut $Z$ i hvert av hjørnepunktene og velg den største.', `Hjørnene gir $0$, $${z1}$, $${z2}$ og $${z3}$; maksimum er $${maks}$.`, Math.min(z1, z2, z3), 'Velg den største verdien blant hjørnepunktene.');
        return result(`To begrensningslinjer er $x + y = 12$ og $2x + y = 18$. Finn $x$-koordinaten til skjæringspunktet.`, 6, '', 'Trekk første likning fra andre likning.', `$(2x + y) - (x + y) = 18 - 12$ gir $x = 6$ (og $y = 6$).`, 12, 'Løs likningssystemet ved å eliminere $y$.');
      }
    },
    {
      id: 'marginal',
      title: 'Vekstfart, derivasjon og profittoptimering',
      summary: 'Tolk gjennomsnittlig og momentan vekstfart i kostnad, inntekt, etterspørsel og profitt.',
      theory: [
        'Gjennomsnittlig endring i kostnad per enhet fra $x_1$ til $x_2$ er $\\frac{K(x_2) - K(x_1)}{x_2 - x_1}$. Den momentane vekstfarten $K\'(x)$ kalles grensekostnaden og tilnærmer kostnaden ved å produsere én ekstra enhet.',
        'Profitten (overskuddet) er $O(x) = I(x) - K(x)$. Størst profitt oppstår der $O\'(x) = 0$, altså når grenseinntekten er lik grensekostnaden: $I\'(x) = K\'(x)$.'
      ],
      example: [
        'Gitt $I(x) = 200x - x^2$ og $K(x) = 40x + 1200$. Da er $I\'(x) = 200 - 2x$ og $K\'(x) = 40$.',
        '$I\'(x) = K\'(x)$ gir $200 - 2x = 40 \\implies x = 80$ enheter, med maksimal profitt $O(80) = 5200$ kr.'
      ],
      activity: 'En bedrift har kostnadsfunksjon $K(x) = 0{,}5x^2 + 30x + 1800$ og inntektsfunksjon $I(x) = 150x - 0{,}5x^2$. Finn enhetskostnadens bunnpunkt (kostnadsoptimum) og profittens toppunkt, og forklar hvorfor disse to ligger ved ulike produksjonsmengder.',
      criteria: ['Tolker $K\'(x)$ og $I\'(x)$ økonomisk med riktig enhet.', 'Bruker derivasjon til å finne både kostnadsoptimum og maksimal profitt.', 'Forklarer hvorfor lavest enhetskostnad ikke nødvendigvis gir høyest profitt.'],
      model: 'Profitt $O(x) = -x^2 + 120x - 1800$ har toppunkt ved $O\'(x) = 0 \\implies x = 60$. Enhetskostnad $E(x) = 0{,}5x + 30 + 1800/x$ har bunnpunkt der $0{,}5 = 1800/x^2 \\implies x = 60$ i dette spesialtilfellet, men generelt avhenger profittoptimum også av etterspørselen.',
      teacher: 'La elevene sammenlikne faktisk ekstrakostnad $K(x+1) - K(x)$ med grensekostnaden $K\'(x)$.',
      goals: [
        'Bruke gjennomsnittlig og momentan vekstfart til å beskrive endring i økonomiske modeller og tolke vekstfart som endring i for eksempel kostnad, inntekt, etterspørsel eller profitt.',
        'Bruke derivasjon og digitale verktøy til å bestemme og utforske økonomiske funksjoner og optimalisering av disse.'
      ],
      task(level, seed) {
        const p = n(seed, 5, 4) * 20, c = n(seed, 3, 1) * 20;
        const opt = (p - c) / 2;
        if (level === 0) return result(`Kostnadsfunksjonen er $K(x) = ${c}x + 2400$. Hva er grensekostnaden $K\'(x)$?`, c, 'kr/enhet', 'Deriver $K(x)$ med hensyn på $x$.', `$K\'(x) = ${c}$ kr/enhet.`, 2400, 'Den faste kostnaden har derivert lik $0$.');
        if (level === 1) return result(`Gitt $I(x) = ${p}x - x^2$ og $K(x) = ${c}x + 600$. Finn produksjonsmengden $x$ som maksimerer profitten.`, opt, 'enheter', 'Sett $I\'(x) = K\'(x)$.', `$${p} - 2x = ${c}$ gir $x = ${opt}$.`, p - c, 'Husk faktoren $2$ når du deriverer $x^2$.');
        const profitt = opt * opt - 600;
        return result(`For $I(x) = ${p}x - x^2$ og $K(x) = ${c}x + 600$, finn den maksimale profitten i kr.`, profitt, 'kr', 'Finn først $x$ der $O\'(x) = 0$, og sett inn i $O(x) = I(x) - K(x)$.', `$x = ${opt}$ gir $O(${opt}) = ${profitt}$ kr.`, opt * opt, 'Husk å trekke fra de faste kostnadene på $600$ kr.');
      }
    }
  ]
};
