function result(q, answer, unit, hint, solution, wrong, feedback) {
  const rounded = v => Math.round(v * 100) / 100;
  const target = rounded(answer);
  return { q, answer: target, unit, hint, solution, wrong: rounded(wrong) === target ? null : rounded(wrong), feedback };
}
const n = (s, mod, offset = 0) => Math.abs(Math.trunc(s)) % mod + offset;

export const course = {
  title: 'Statistikk',
  intro: 'Statistikk (MAT11-01) utforsker data, korrelasjon, regresjon, stokastiske forsøk, sannsynlighetsmodeller, normalfordeling og statistisk slutning. Vurder alltid datakilder, representativitet og usikkerhet.',
  source: 'https://www.udir.no/lk20/MAT11-01',
  chapters: [
    {
      id: 'data',
      title: 'Data, sentralmål og spredning',
      summary: 'Systematiser data, velg riktige sentral- og spredningsmål og vurder hva grafer viser og skjuler.',
      theory: [
        'Gjennomsnitt, median og typetall beskriver sentrum i et datamateriale på ulike måter. Ved skjeve fordelinger eller ekstremverdier er median og kvartilbredde mer robuste enn gjennomsnitt og standardavvik.',
        'Valg av grafisk framstilling — som histogram, boksplott eller søylediagram — påvirker hva som kommer fram. Kuttet y-akse eller grov klasseinndeling kan skjule variasjon eller overdrive små forskjeller.'
      ],
      example: [
        'Målingene $4, 6, 6, 8, 26$ har gjennomsnitt $\\frac{50}{5} = 10$, mens medianen er $6$.',
        'Ekstremverdien $26$ trekker gjennomsnittet kraftig opp; medianen gir derfor et mer representativt bilde av typisk verdi.'
      ],
      activity: 'Hent et reelt datasett (f.eks. lønn eller boligpriser fra SSB). Lag både histogram og boksplott, beregn gjennomsnitt, median, kvartilbredde og standardavvik, og drøft hva de ulike representasjonene viser og skjuler.',
      criteria: ['Beregner og tolker sentralmål og spredningsmål korrekt.', 'Begrunner valg av mål ut fra fordelingens form.', 'Vurderer kritisk hva grafiske framstillinger viser og skjuler.'],
      model: 'Skjeve fordelinger som inntekt har typisk høyere gjennomsnitt enn median. Boksplott viser median, kvartiler og uteliggere tydelig, mens histogram viser formen og eventuelle topper i fordelingen.',
      teacher: 'La elevene lage to grafer av samme datasett — én ryddig og én misvisende — og la medelever avsløre grepet.',
      goals: [
        'Systematisere data fra relevante kilder for å beregne, tolke og begrunne hensiktsmessige sentralmål og spredningsmål.',
        'Lage, velge og tolke hensiktsmessige grafiske representasjoner av data og vurdere hva framstillingene viser og skjuler.'
      ],
      task(level, seed) {
        const a = n(seed, 5, 2) * 2;
        if (level === 0) return result(`Finn gjennomsnittet av tallene $${a}$, $${a + 2}$, $${a + 4}$ og $${a + 6}$.`, a + 3, '', 'Summer alle fire tall og del på 4.', `$(${a} + ${a + 2} + ${a + 4} + ${a + 6}) / 4 = ${a + 3}$.`, 4 * (a + 3), 'Husk å dele summen på antall observasjoner (4).');
        if (level === 1) return result(`Finn medianen til de sorterte observasjonene $${a}, ${a + 1}, ${a + 3}, ${a + 5}, ${a + 30}$.`, a + 3, '', 'Medianen er den midterste verdien i et sortert datasett.', `Midterste av fem tall er nummer 3, altså $${a + 3}$.`, (5 * a + 39) / 5, 'Det er gjennomsnittet, ikke medianen.');
        return result(`Et datasett har første kvartil $Q_1 = ${a + 10}$ og tredje kvartil $Q_3 = ${a + 24}$. Finn kvartilbredden.`, 14, '', 'Kvartilbredden er $Q_3 - Q_1$.', `$${a + 24} - ${a + 10} = 14$.`, a + 17, 'Trekk $Q_1$ fra $Q_3$ i stedet for å ta gjennomsnittet.');
      }
    },
    {
      id: 'regresjon',
      title: 'Korrelasjon, regresjon og datakilder',
      summary: 'Utforsk sammenhenger med korrelasjon og lineær regresjon, og vurder utvalgsmetoder og feilkilder.',
      theory: [
        'Korrelasjonskoeffisienten $r \\in [-1, 1]$ måler styrken og retningen på en lineær sammenheng. Lineær regresjon $\\hat{y} = ax + b$ minimerer summen av kvadrerte residualer $\\sum (y_i - \\hat{y}_i)^2$.',
        'Statistiske konklusjoner avhenger av utvalgsmetode og representativitet. Skjevhet i utvalget, frafall eller bakenforliggende variabler kan føre til feilslutninger selv ved høy korrelasjon.'
      ],
      example: [
        'En regresjonslinje er $\\hat{y} = 3x + 12$. Ved $x = 5$ predikerer modellen $\\hat{y} = 27$.',
        'Hvis den faktiske observasjonen er $y = 30$, er residualen $y - \\hat{y} = 3$.'
      ],
      activity: 'Undersøk en statistisk påstand fra nyhetene. Vurder datakilde, utvalgsstørrelse, frafall og mulige bakenforliggende variabler, og sjekk om en lineær regresjonsmodell gir et systematisk residualmønster.',
      criteria: ['Beregner og tolker stigningstall, prediksjon og residualer.', 'Skiller tydelig mellom korrelasjon og årsakssammenheng.', 'Drøfter utvalgsmetode, representativitet og feilkilder.'],
      model: 'Selvvalgte nettundersøkelser er sjelden representative. Residualer som danner en bue viser at en lineær modell ikke fanger sammenhengen godt.',
      teacher: 'Bruk et eksempel der en tredje variabel forklarer sterk korrelasjon mellom to størrelser.',
      goals: [
        'Utforske sammenhenger i data ved hjelp av korrelasjon og lineær regresjon.',
        'Vurdere datakilder, utvalgsmetoder, representativitet og feilkilder og drøfte hvordan dette påvirker statistiske konklusjoner.'
      ],
      task(level, seed) {
        const a = n(seed, 4, 2), b = n(seed, 6, 4), x = n(seed, 5, 2);
        const yHat = a * x + b;
        if (level === 0) return result(`En regresjonslinje er $\\hat{y} = ${a}x + ${b}$. Finn prediksjonen $\\hat{y}$ når $x = ${x}$.`, yHat, '', 'Sett $x$ inn i likningen.', `$\\hat{y} = ${a} \\cdot ${x} + ${b} = ${yHat}$.`, a * x, 'Husk konstantleddet $b$.');
        if (level === 1) return result(`For $\\hat{y} = ${a}x + ${b}$ observeres $y = ${yHat + 4}$ ved $x = ${x}$. Finn residualen $y - \\hat{y}$.`, 4, '', 'Beregn $\\hat{y}$ først, og trekk den fra observert $y$.', `$${yHat + 4} - ${yHat} = 4$.`, -4, 'Residualen er observert minus predikert ($y - \\hat{y}$).');
        return result(`En lineær regresjon har korrelasjonskoeffisient $r = -0{,}8$. Hva er forklaringsgraden $R^2$?`, 0.64, '', 'Kvadrer $r$; $R^2$ er alltid ikke-negativ.', `$(-0{,}8)^2 = 0{,}64$ (64 %).`, -0.64, 'Kvadratet av et negativt tall er positivt.');
      }
    },
    {
      id: 'sannsynlighet',
      title: 'Stokastiske forsøk og sannsynlighet',
      summary: 'Bruk utfallsrom, snitt, union, komplement, venndiagram, krysstabeller og addisjonssetningen.',
      theory: [
        'I et stokastisk forsøk er utfallsrommet $U$ mengden av alle mulige utfall. For to hendelser $A$ og $B$ gjelder den generelle addisjonssetningen: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$, og for komplementet gjelder $P(\\bar{A}) = 1 - P(A)$.',
        'Venndiagram, krysstabeller og kombinatorikk gjør det oversiktlig å beregne betinget sannsynlighet $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$ og bruke loven om total sannsynlighet: $P(A) = P(A \\mid B)P(B) + P(A \\mid \\bar{B})P(\\bar{B})$.'
      ],
      example: [
        'Hvis $P(A) = 0{,}5$, $P(B) = 0{,}4$ og $P(A \\cap B) = 0{,}15$, er $P(A \\cup B) = 0{,}5 + 0{,}4 - 0{,}15 = 0{,}75$.',
        'Sannsynligheten for at ingen av dem inntreffer er $P(\\overline{A \\cup B}) = 1 - 0{,}75 = 0{,}25$.'
      ],
      activity: 'Lag en krysstabell og et venndiagram for en tenkt screeningtest med to prosent forekomst, 95 % sensitivitet og 5 % falske positive. Bruk loven om total sannsynlighet til å finne $P(\\text{positiv test})$ og deretter $P(\\text{syk} \\mid \\text{positiv test})$.',
      criteria: ['Bruker snitt, union og komplement presist.', 'Anvender addisjonssetningen og loven om total sannsynlighet.', 'Bruker venndiagram eller krysstabell til å kontrollere svaret.'],
      model: '$P(+) = 0{,}95 \\cdot 0{,}02 + 0{,}05 \\cdot 0{,}98 = 0{,}019 + 0{,}049 = 0{,}068$. Da blir $P(\\text{syk} \\mid +) = 0{,}019 / 0{,}068 \\approx 27{,}9\\%$.',
      teacher: 'La elevene alltid skissere venndiagram eller krysstabell før de velger formel.',
      goals: [
        'Utføre enkle stokastiske forsøk og bruke sannsynlighet til å beskrive og analysere utfallene.',
        'Forklare og bruke begrepene utfall, utfallsrom, snitt, union og komplement innenfor stokastiske forsøk.',
        'Bruke den generelle addisjonssetningen for sannsynlighet og loven om total sannsynlighet i problemløsning.',
        'Bruke og forklare venndiagram, krysstabeller og kombinatorikk til å analysere og løse sannsynlighetsproblemer.'
      ],
      task(level, seed) {
        const pA = [0.4, 0.5, 0.6][n(seed, 3, 0)];
        const pB = 0.3;
        const snitt = 0.1;
        if (level === 0) return result(`En hendelse $A$ har $P(A) = ${String(pA).replace('.', ',')}$. Finn $P(\\bar{A})$.`, 1 - pA, '', 'Bruk komplementregelen $P(\\bar{A}) = 1 - P(A)$.', `$1 - ${String(pA).replace('.', ',')} = ${String(1 - pA).replace('.', ',')}$.`, pA, 'Trekk $P(A)$ fra $1$.');
        if (level === 1) return result(`Gitt $P(A) = ${String(pA).replace('.', ',')}$, $P(B) = 0{,}3$ og $P(A \\cap B) = 0{,}1$. Finn $P(A \\cup B)$.`, pA + pB - snitt, '', 'Bruk den generelle addisjonssetningen $P(A) + P(B) - P(A \\cap B)$.', `$${String(pA).replace('.', ',')} + 0{,}3 - 0{,}1 = ${String(pA + pB - snitt).replace('.', ',')}$.`, pA + pB, 'Husk å trekke fra snittet $P(A \\cap B)$ slik at det ikke telles dobbelt.');
        const k = n(seed, 4, 5);
        return result(`Hvor mange uordnede utvalg på 2 personer kan trekkes fra en gruppe på ${k} personer?`, (k * (k - 1)) / 2, '', 'Bruk binomialkoeffisienten $\\binom{n}{2} = \\frac{n(n-1)}{2}$.', `$\\binom{${k}}{2} = \\frac{${k} \\cdot ${k - 1}}{2} = ${(k * (k - 1)) / 2}$.`, k * (k - 1), 'Rekkefølgen teller ikke, så del på $2$.');
      }
    },
    {
      id: 'variabler',
      title: 'Stokastiske variabler og sannsynlighetsmodeller',
      summary: 'Bruk diskrete og kontinuerlige modeller og beregn forventningsverdi, varians og standardavvik.',
      theory: [
        'En stokastisk variabel $X$ tilordner hvert utfall i et forsøk et tall. For en diskret variabel er forventningsverdien $E(X) = \\sum x_i P(X = x_i)$ og variansen $\\text{Var}(X) = \\sum (x_i - \\mu)^2 P(X = x_i)$.',
        'I en binomisk modell med $n$ uavhengige forsøk og sannsynlighet $p$ er $E(X) = np$ og $\\text{Var}(X) = np(1 - p)$. For kontinuerlige variabler beregnes sannsynligheter som areal under tetthetskurven.'
      ],
      example: [
        'En binomisk variabel har $n = 40$ og $p = 0{,}25$.',
        'Da er $E(X) = 40 \\cdot 0{,}25 = 10$, $\\text{Var}(X) = 10 \\cdot 0{,}75 = 7{,}5$ og $\\text{SD}(X) = \\sqrt{7{,}5} \\approx 2{,}74$.'
      ],
      activity: 'Simuler 500 serier av 20 myntkast i Python eller regneark. Sammenlikn empirisk gjennomsnitt og standardavvik med de teoretiske verdiene $E(X) = 10$ og $\\text{SD}(X) = \\sqrt{5} \\approx 2{,}24$.',
      criteria: ['Forklarer hva en stokastisk variabel og en sannsynlighetsmodell er.', 'Beregner forventningsverdi, varians og standardavvik korrekt.', 'Sammenlikner teoretisk modell med simulerte data.'],
      model: 'Med mange simuleringer nærmer empirisk snitt og standardavvik seg henholdsvis $10$ og $2{,}24$, i samsvar med store talls lov.',
      teacher: 'Skill tydelig mellom utvalgsgjennomsnitt $\\bar{x}$ fra data og forventningsverdi $E(X)$ i en modell.',
      goals: [
        'Forklare begrepene usikkerhet, tilfeldighet og stokastiske variabler.',
        'Forklare hva en sannsynlighetsmodell er, og bruke diskrete og kontinuerlige sannsynlighetsmodeller til å undersøke og tolke statistiske problemstillinger.',
        'Forklare og bruke begrepene forventningsverdi, varians og standardavvik som egenskaper ved stokastiske variabler og sannsynlighetsfordelinger.'
      ],
      task(level, seed) {
        const trials = n(seed, 5, 4) * 10;
        const p = [0.2, 0.25, 0.5][n(seed, 3, 0)];
        if (level === 0) return result(`En binomisk variabel $X$ har $n = ${trials}$ og $p = ${String(p).replace('.', ',')}$. Finn forventningsverdien $E(X)$.`, trials * p, '', 'Bruk $E(X) = n \\cdot p$.', `$E(X) = ${trials} \\cdot ${String(p).replace('.', ',')} = ${trials * p}$.`, trials, 'Multipliser antall forsøk $n$ med sannsynligheten $p$.');
        if (level === 1) return result(`En binomisk variabel $X$ har $n = ${trials}$ og $p = 0{,}5$. Finn variansen $\\text{Var}(X)$.`, trials * 0.25, '', 'Bruk $\\text{Var}(X) = np(1 - p)$.', `$\\text{Var}(X) = ${trials} \\cdot 0{,}5 \\cdot 0{,}5 = ${trials * 0.25}$.`, trials * 0.5, 'Husk faktoren $(1 - p)$ i variansformelen.');
        return result(`En variabel $X$ har varians $\\text{Var}(X) = ${(n(seed, 4, 2) * 2) ** 2}$. Hva er standardavviket $\\text{SD}(X)$?`, n(seed, 4, 2) * 2, '', 'Standardavviket er kvadratroten av variansen.', `$\\sqrt{${(n(seed, 4, 2) * 2) ** 2}} = ${n(seed, 4, 2) * 2}$.`, (n(seed, 4, 2) * 2) ** 2, 'Ta kvadratroten av variansen.');
      }
    },
    {
      id: 'normalfordeling',
      title: 'Normalfordeling og sentralgrensesetningen',
      summary: 'Standardiser observasjoner og forklar hvorfor gjennomsnitt av utvalg blir tilnærmet normalfordelt.',
      theory: [
        'For $X \\sim N(\\mu, \\sigma)$ gir standardiseringen $Z = \\frac{X - \\mu}{\\sigma}$ en standard normalfordeling $N(0, 1)$. Omtrent 68 % av sannsynlighetsmassen ligger i $\\mu \\pm \\sigma$ og 95 % i $\\mu \\pm 2\\sigma$.',
        'Sentralgrensesetningen sier at gjennomsnittet $\\bar{X}$ av $n$ uavhengige observasjoner med forventning $\\mu$ og standardavvik $\\sigma$ er tilnærmet normalfordelt med forventning $\\mu$ og standardavvik $\\frac{\\sigma}{\\sqrt{n}}$ når $n$ er stor nok.'
      ],
      example: [
        'Hvis $X \\sim N(100, 12)$, har $x = 124$ standardisert verdi $z = \\frac{124 - 100}{12} = 2$.',
        'For et utvalg på $n = 36$ har gjennomsnittet $\\bar{X}$ standardavvik $\\frac{12}{\\sqrt{36}} = 2$.'
      ],
      activity: 'Kast en terning $n = 1$, $n = 5$ og $n = 30$ ganger mange ganger i et simuleringsskript og tegn histogram for gjennomsnittet. Forklar hvordan resultatet illustrerer sentralgrensesetningen.',
      criteria: ['Standardiserer observasjoner korrekt.', 'Skiller mellom $\\sigma$ og standardfeilen $\\sigma / \\sqrt{n}$.', 'Forklarer sentralgrensesetningens betydning for statistisk slutning.'],
      model: 'Enkeltkast er uniformt fordelt, men gjennomsnittet av 30 kast danner en tydelig klokkeform med mye smalere spredning ($\\sigma / \\sqrt{30}$).',
      teacher: 'La elevene oppdage at utvalgsstørrelsen må firedobles for å halvere usikkerheten i gjennomsnittet.',
      goals: ['Bruke sentralgrensesetningen til å forklare normalfordelingens rolle i statistisk slutning og til å løse oppgaver knyttet til estimering og hypotesetesting.'],
      task(level, seed) {
        const mu = n(seed, 5, 5) * 10, sd = n(seed, 4, 2) * 2;
        if (level === 0) return result(`La $X \\sim N(${mu}, ${sd})$. Finn $z$-verdien for $x = ${mu + 2 * sd}$.`, 2, '', 'Bruk $z = \\frac{x - \\mu}{\\sigma}$.', `$z = \\frac{${mu + 2 * sd} - ${mu}}{${sd}} = 2$.`, 2 * sd, 'Del avviket på standardavviket $\\sigma$.');
        if (level === 1) return result(`En populasjon har $\\sigma = ${sd * 2}$. Finn standardavviket til gjennomsnittet $\\bar{X}$ ved utvalgsstørrelse $n = 16$.`, (sd * 2) / 4, '', 'Bruk $\\sigma_{\\bar{X}} = \\frac{\\sigma}{\\sqrt{n}}$.', `$\\frac{${sd * 2}}{\\sqrt{16}} = ${(sd * 2) / 4}$.`, (sd * 2) / 16, 'Del på $\\sqrt{n} = 4$, ikke på $n = 16$.');
        return result(`Hvor stort utvalg $n$ må du ha for at standardavviket til $\\bar{X}$ skal bli en femtedel av $\\sigma$?`, 25, '', 'Løs $\\frac{1}{\\sqrt{n}} = \\frac{1}{5}$.', `$\\sqrt{n} = 5$ gir $n = 25$.`, 5, 'Husk at $n$ står under kvadratroten.');
      }
    },
    {
      id: 'slutning',
      title: 'Estimering og hypotesetesting',
      summary: 'Lag konfidensintervall, test hypoteser med p-verdi og drøft usikkerhet i konklusjoner.',
      theory: [
        'Et omtrentlig 95 %-konfidensintervall for en forventningsverdi er $\\bar{x} \\pm 1{,}96 \\cdot \\frac{s}{\\sqrt{n}}$. Økt utvalgsstørrelse gjør intervallet smalere.',
        'I en hypotesetest formuleres en nullhypotese $H_0$ og en alternativhypotese $H_1$. p-verdien er sannsynligheten for å observere et minst like ekstremt resultat dersom $H_0$ er sann. Vi forkaster $H_0$ når $p < \\alpha$.'
      ],
      example: [
        'Med $\\bar{x} = 50$, standardfeil $SE = 2$ og $z = 1{,}96$ blir 95 %-konfidensintervallet $[46{,}08;\\, 53{,}92]$.',
        'Ved $p = 0{,}018$ og signifikansnivå $\\alpha = 0{,}05$ forkaster vi $H_0$, men vi vet at det fortsatt finnes en risiko for type 1-feil.'
      ],
      activity: 'I en undersøkelse blant 100 tilfeldige elever oppgir 58 at de reiser kollektivt til skolen. Lag et 95 %-konfidensintervall for andelen og test $H_0: p = 0{,}50$ mot $H_1: p > 0{,}50$ ved $\\alpha = 0{,}05$.',
      criteria: ['Beregner standardfeil og testobservator korrekt.', 'Tolker konfidensintervall og p-verdi uten vanlige feilformuleringer.', 'Drøfter mulige feilkilder og feiltyper.'],
      model: 'Under $H_0$ er $SE = \\sqrt{0{,}5\\cdot 0{,}5 / 100} = 0{,}05$, $z = (0{,}58 - 0{,}50)/0{,}05 = 1{,}60$, ensidig $p \\approx 0{,}055 > 0{,}05$. Ikke tilstrekkelig grunnlag for å forkaste $H_0$ ved 5 %-nivå.',
      teacher: 'Understrek at p-verdien aldri er sannsynligheten for at $H_0$ er sann.',
      goals: [
        'Bruke sentralgrensesetningen til å forklare normalfordelingens rolle i statistisk slutning og til å løse oppgaver knyttet til estimering og hypotesetesting.',
        'Vurdere datakilder, utvalgsmetoder, representativitet og feilkilder og drøfte hvordan dette påvirker statistiske konklusjoner.'
      ],
      task(level, seed) {
        const obs = 50 + n(seed, 3, 2) * 5;
        const z = (obs / 100 - 0.5) / 0.05;
        if (level === 0) return result(`En hypotesetest har signifikansnivå $\\alpha = 5\\%$. Skriv $\\alpha$ som desimaltall.`, 0.05, '', 'Del prosenttallet på 100.', `$5\\% = 0{,}05$.`, 0.5, '$5\\% = 5/100 = 0{,}05$, ikke $0{,}5$.');
        if (level === 1) return result(`Under $H_0: p = 0{,}5$ med utvalg $n = 100$, finn standardfeilen $\\sqrt{\\frac{p(1-p)}{n}}$.`, 0.05, '', 'Sett $p = 0{,}5$ og $n = 100$ inn i formelen.', `$\\sqrt{0{,}25 / 100} = 0{,}05$.`, 0.25, 'Husk både divisjon med $100$ og kvadratrot.');
        return result(`Under $H_0: p = 0{,}5$ ($n = 100$, standardfeil $0{,}05$) observeres $\\hat{p} = ${(obs / 100).toFixed(2).replace('.', ',')}$. Finn testobservatoren $z$.`, z, '', 'Bruk $z = \\frac{\\hat{p} - p_0}{SE}$.', `$z = \\frac{${(obs / 100).toFixed(2)} - 0{,}50}{0{,}05} = ${z}$.`, obs - 50, 'Del differansen på standardfeilen $0{,}05$.');
      }
    }
  ]
};
