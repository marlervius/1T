function result(q, answer, unit, hint, solution, wrong, feedback) {
  const rounded = v => Math.round(v * 100) / 100;
  const target = rounded(answer);
  return { q, answer: target, unit, hint, solution, wrong: rounded(wrong) === target ? null : rounded(wrong), feedback };
}
const n = (s, mod, offset = 0) => Math.abs(Math.trunc(s)) % mod + offset;

export const course = {
  title: 'S1',
  intro: 'Matematikk S1 kobler algebra, funksjoner, derivasjon, samfunnsøkonomi og sannsynlighet. Tren på å tolke modeller, begrunne valg og vurdere usikkerhet.',
  source: 'https://www.udir.no/lk20/mat05-02/',
  chapters: [
    {
      id: 'algebra',
      title: 'Algebra, potenser og logaritmer',
      summary: 'Bruk potens- og logaritmeregler til å løse likninger og tolke vekst.',
      theory: [
        'For positive tall $a$ og $b$ gjelder $\\lg(ab) = \\lg a + \\lg b$, $\\lg(a/b) = \\lg a - \\lg b$ og $\\lg(a^r) = r\\lg a$. Logaritmen er kun definert for positive argumenter.',
        'Eksponentiallikninger som $a \\cdot b^x = c$ løses ved først å isolere potensen $b^x$ og deretter ta logaritmen på begge sider.'
      ],
      example: [
        'Løs $200 \\cdot 1{,}05^x = 400$. Del først på $200$: $1{,}05^x = 2$.',
        'Ta logaritmen: $x = \\frac{\\lg 2}{\\lg 1{,}05} \\approx 14{,}21$.'
      ],
      activity: 'Et beløp på 10 000 kr vokser med 4 % per år. Sammenlikn eksakt doblingstid funnet med logaritmer mot «70-regelen» ($70/p$). Begrunn når tommelfingerregelen treffer godt.',
      criteria: ['Isolerer potensen før logaritmen tas.', 'Kontrollerer løsningen ved innsetting.', 'Sammenlikner og drøfter avviket mot tommelfingerregelen.'],
      model: '$1{,}04^t = 2$ gir $t = \\lg 2 / \\lg 1{,}04 \\approx 17{,}67$ år. 70-regelen gir $70/4 = 17{,}5$ år, et avvik på omtrent $0{,}17$ år.',
      teacher: 'La elevene se hvorfor $\\lg(a + b)$ ikke er lik $\\lg a + \\lg b$ med et konkret tallpar.',
      goals: ['Utforske og bruke potens- og logaritmeregler til å løse eksponential- og logaritmelikninger.'],
      task(level, seed) {
        const a = n(seed, 5, 2), k = n(seed, 4, 2);
        if (level === 0) return result(`Regn ut $\\lg(10^{${k}})$.`, k, '', 'Hvilken eksponent med grunntall 10 gir $10^k$?', `$\\lg(10^{${k}}) = ${k}$.`, 10 ** k, 'Logaritmen gir eksponenten, ikke potensverdien.');
        if (level === 1) return result(`Løs ${a}^x = ${a ** k}. Finn $x$.`, k, '', 'Skriv høyre side som en potens med samme grunntall.', `${a}^{${k}} = ${a ** k}$, så $x = ${k}$.`, a, 'Du skal finne eksponenten, ikke grunntallet.');
        return result(`Løs $\\lg(x) + \\lg(2) = \\lg(${2 * a * k})$. Finn $x$.`, a * k, '', 'Slå sammen venstresiden med produktregelen $\\lg(2x)$.', `$2x = ${2 * a * k}$ gir $x = ${a * k}$.`, 2 * a * k, 'Husk å dele på faktoren $2$ etter at logaritmene er fjernet.');
      }
    },
    {
      id: 'funksjoner',
      title: 'Funksjoner og grenseverdier',
      summary: 'Analyser lineære, polynom-, rasjonale og eksponentielle modeller i samfunnsfag.',
      theory: [
        'En enhetskostnadsfunksjon $E(x) = \\frac{K(x)}{x}$ er en rasjonal funksjon. For store produksjonsmengder nærmer grafen seg en asymptote når de faste kostnadene fordeles på mange enheter.',
        'Grenseverdien $\\lim_{x\\to a} f(x)$ beskriver hva funksjonsverdien nærmer seg, uavhengig av om punktet $x = a$ ligger i definisjonsmengden.'
      ],
      example: [
        'Hvis $K(x) = 40x + 1200$, er enhetskostnaden $E(x) = 40 + \\frac{1200}{x}$.',
        'Når $x \\to \\infty$, går $\\frac{1200}{x} \\to 0$, så horisontal asymptote er $y = 40$ kr per enhet.'
      ],
      activity: 'En bedrift har faste kostnader 18 000 kr og variable kostnader 60 kr per enhet. Finn $E(x)$, beregn enhetskostnaden ved 100, 500 og 2000 enheter, og forklar den praktiske betydningen av asymptoten.',
      criteria: ['Setter opp riktig rasjonalt uttrykk.', 'Tolker horisontal asymptote i økonomisk kontekst.', 'Skiller mellom faste og variable kostnader.'],
      model: '$E(x) = 60 + 18000/x$. Ved 100, 500 og 2000 enheter er $E$ lik 240 kr, 96 kr og 69 kr. Asymptoten $y = 60$ viser den laveste mulige enhetskostnaden på lang sikt.',
      teacher: 'Knytt fast kostnad per enhet direkte til begrepet stordriftsfordeler.',
      goals: ['Utforske grenseverdier og asymptoter for funksjoner i samfunnsfaglige og økonomiske modeller.'],
      task(level, seed) {
        const v = n(seed, 6, 3) * 10, f = n(seed, 5, 2) * 100;
        if (level === 0) return result(`Enhetskostnaden er $E(x) = ${v} + \\frac{${f}}{x}$. Finn $E(10)$.`, v + f / 10, 'kr', 'Sett $x = 10$ inn i brøken.', `$${v} + ${f}/10 = ${v + f / 10}$ kr.`, v + f, 'Del den faste kostnaden på $x = 10$.');
        if (level === 1) return result(`Hva er den horisontale asymptoten $y$ for $E(x) = ${v} + \\frac{${f}}{x}$ når $x \\to \\infty$?`, v, 'kr', 'Hva skjer med $\\frac{f}{x}$ når $x$ blir svært stor?', `$\\frac{${f}}{x} \\to 0$, så $y = ${v}$.`, f, 'Det faste leddet delt på $x$ går mot $0$.');
        return result(`Finn $\\lim_{x\\to ${n(seed, 5, 2)}} \\frac{x^2 - ${n(seed, 5, 2) ** 2}}{x - ${n(seed, 5, 2)}}$.`, 2 * n(seed, 5, 2), '', 'Faktoriser telleren med konjugatsetningen.', `Uttrykket forkortes til $x + ${n(seed, 5, 2)}$, som går mot $${2 * n(seed, 5, 2)}$.`, n(seed, 5, 2), 'Husk å legge sammen begge leddene i $x + a$.');
      }
    },
    {
      id: 'derivasjon',
      title: 'Derivasjon og optimering',
      summary: 'Bruk derivasjonsregler og fortegnslinje til å finne største og minste verdi.',
      theory: [
        'Den deriverte $f\'(x)$ angir momentan vekstfart. For produkt og kvotient gjelder $(uv)\' = u\'v + uv\'$ og $\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}$.',
        'Toppunkt og bunnpunkt finnes der $f\'(x) = 0$ og $f\'(x)$ skifter fortegn, eller i endepunktene til et lukket intervall.'
      ],
      example: [
        'For $f(x) = -2x^2 + 24x - 10$ er $f\'(x) = -4x + 24$.',
        '$f\'(x) = 0$ gir $x = 6$. Fortegnet skifter fra $+$ til $-$, så $f(6) = 62$ er maksimum.'
      ],
      activity: 'En funksjon $f(x) = x^3 - 6x^2 + 9x + 2$ beskriver utviklingen i et indeksnivå på $[0, 4]$. Finn alle ekstremalpunkter og avgjør hvor funksjonen vokser raskest.',
      criteria: ['Deriverer korrekt og setter opp fortegnslinje.', 'Kontrollerer både stasjonære punkter og endepunkter.', 'Tolker resultatene tydelig.'],
      model: '$f\'(x) = 3x^2 - 12x + 9 = 3(x-1)(x-3)$. Toppunkt i $(1, 6)$, bunnpunkt i $(3, 2)$. Endepunkter: $f(0) = 2$, $f(4) = 6$.',
      teacher: 'Diskuter hvorfor $f\'(x) = 0$ ikke er nok alene uten fortegnsanalyse.',
      goals: ['Derivere funksjoner og bruke derivasjon til å drøfte og optimere praktiske modeller.'],
      task(level, seed) {
        const a = n(seed, 5, 2), b = n(seed, 6, 2);
        if (level === 0) return result(`La $f(x) = ${a}x^2 + ${b}x$. Finn $f\'(1)$.`, 2 * a + b, '', 'Deriver ledd for ledd og sett inn $x = 1$.', `$f\'(x) = ${2 * a}x + ${b}$, så $f\'(1) = ${2 * a + b}$.`, a + b, 'Husk å gange med eksponenten $2$ når du deriverer $x^2$.');
        if (level === 1) return result(`For hvilken $x$ har $f(x) = -x^2 + ${2 * b}x + 5$ sitt toppunkt?`, b, '', 'Sett $f\'(x) = 0$.', `$f\'(x) = -2x + ${2 * b} = 0$ gir $x = ${b}$.`, 2 * b, 'Del på $2$ når du løser $-2x + 2b = 0$.');
        return result(`La $f(x) = (2x + 1)^2$. Finn $f\'(${a})$.`, 4 * (2 * a + 1), '', 'Bruk kjerneregelen eller gang ut først.', `$f\'(x) = 2(2x+1)\\cdot 2 = 8x + 4$, så $f\'(${a}) = ${4 * (2 * a + 1)}$.`, 2 * (2 * a + 1), 'Husk den indre deriverte $2$.');
      }
    },
    {
      id: 'okonomi',
      title: 'Økonomiske modeller og marginalanalyse',
      summary: 'Koble grensekostnad, grenseinntekt og maksimalt overskudd.',
      theory: [
        'Overskuddet er $O(x) = I(x) - K(x)$. Grensekostnaden er $K\'(x)$ og grenseinntekten er $I\'(x)$.',
        'Maksimalt overskudd oppstår typisk der $O\'(x) = 0$, som tilsvarer $I\'(x) = K\'(x)$: den siste produserte enheten gir like stor ekstra inntekt som ekstra kostnad.'
      ],
      example: [
        'Gitt $I(x) = 180x - x^2$ og $K(x) = 60x + 800$. Da er $I\'(x) = 180 - 2x$ og $K\'(x) = 60$.',
        '$I\'(x) = K\'(x)$ gir $180 - 2x = 60$, altså $x = 60$ enheter og maksimalt overskudd $O(60) = 2800$ kr.'
      ],
      activity: 'Undersøk en liten bedrift med $I(x) = 220x - 0{,}5x^2$ og $K(x) = 80x + 2500$. Finn nullpunktene for overskuddet (dekningspunktene) og produksjonsmengden som gir størst overskudd.',
      criteria: ['Setter opp overskuddsfunksjonen korrekt.', 'Bruker $I\'(x) = K\'(x)$ eller $O\'(x) = 0$.', 'Tolker dekningspunkt og optimalt kvantum.'],
      model: '$O(x) = -0{,}5x^2 + 140x - 2500$. $O\'(x) = -x + 140 = 0$ gir $x = 140$ enheter og $O(140) = 7300$ kr.',
      teacher: 'La elevene forklare i ord hva det betyr økonomisk når $I\'(x) > K\'(x)$.',
      goals: ['Modellere kostnader, inntekter og overskudd og bruke marginalbetraktninger i optimering.'],
      task(level, seed) {
        const p = n(seed, 5, 4) * 20, c = n(seed, 3, 1) * 20;
        const opt = (p - c) / 2;
        if (level === 0) return result(`Kostnaden er $K(x) = ${c}x + 1500$. Hva er grensekostnaden $K\'(x)$?`, c, 'kr/enhet', 'Deriver $K(x)$.', `$K\'(x) = ${c}$ kr per enhet.`, 1500, 'Faste kostnader faller bort ved derivasjon.');
        if (level === 1) return result(`Gitt $I(x) = ${p}x - x^2$ og $K(x) = ${c}x + 500$. Finn $x$ som maksimerer overskuddet.`, opt, 'enheter', 'Sett $I\'(x) = K\'(x)$.', `$${p} - 2x = ${c}$ gir $x = ${opt}$.`, p - c, 'Husk faktoren $2$ fra derivasjonen av $x^2$.');
        const oMaks = opt * opt - 500;
        return result(`Med $I(x) = ${p}x - x^2$ og $K(x) = ${c}x + 500$, hva blir det maksimale overskuddet i kr?`, oMaks, 'kr', 'Finn først $x$ der $O\'(x) = 0$, og sett inn i $O(x) = I(x) - K(x)$.', `$x = ${opt}$ gir $O(${opt}) = ${oMaks}$ kr.`, opt * opt, 'Husk å trekke fra de faste kostnadene på $500$ kr.');
      }
    },
    {
      id: 'sannsynlighet',
      title: 'Kombinatorikk og betinget sannsynlighet',
      summary: 'Tell utfall systematisk og bruk Bayes’ setning i samfunnsproblemer.',
      theory: [
        'Antall uordnede utvalg av $k$ elementer blant $n$ er binomialkoeffisienten $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$.',
        'Betinget sannsynlighet er $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$. To hendelser er uavhengige når $P(A \\cap B) = P(A)\\cdot P(B)$.'
      ],
      example: [
        'Hvor mange ulike komiteer på 3 elever kan velges fra 8 elever?',
        '$\\binom{8}{3} = \\frac{8 \\cdot 7 \\cdot 6}{3 \\cdot 2 \\cdot 1} = 56$.'
      ],
      activity: 'En hurtigtest for en tilstand har 95 % sensitivitet og 5 % falske positive. Tilstanden forekommer hos 2 % av befolkningen. Lag et valgtre eller en krysstabell for 10 000 personer og finn $P(\\text{syk} \\mid \\text{positiv test})$.',
      criteria: ['Skiller mellom $P(A\\mid B)$ og $P(B\\mid A)$.', 'Setter opp fullstendig tabell eller valgtre.', 'Drøfter hvorfor lav forekomst gir mange falske positive.'],
      model: 'Blant 10 000 er 200 syke (190 positive) og 9800 friske (490 falske positive). $P(\\text{syk} \\mid +) = 190 / 680 \\approx 27{,}9\\%$.',
      teacher: 'Bruk absolutte frekvenser (f.eks. 10 000 personer) før formalisering med Bayes’ formel.',
      goals: ['Bruke kombinatorikk, betinget sannsynlighet og Bayes’ setning til å analysere praktiske situasjoner.'],
      task(level, seed) {
        const total = n(seed, 4, 5);
        const valg2 = (total * (total - 1)) / 2;
        if (level === 0) return result(`Hvor mange par (2 personer) kan velges ut fra en gruppe på ${total} personer?`, valg2, '', 'Bruk $\\binom{n}{2} = \\frac{n(n-1)}{2}$.', `$\\binom{${total}}{2} = \\frac{${total}\\cdot ${total - 1}}{2} = ${valg2}$.`, total * (total - 1), 'Rekkefølgen spiller ikke rolle, så del på $2$.');
        if (level === 1) return result(`I en klasse med 20 elever spiller 12 fotball og 6 spiller både fotball og håndball. Finn $P(\\text{håndball} \\mid \\text{fotball})$ som desimaltall.`, 0.5, '', 'Begrens utvalgsrommet til de 12 som spiller fotball.', `$\\frac{6}{12} = 0{,}5$.`, 0.3, 'Nevneren er de 12 som spiller fotball, ikke alle 20.');
        return result(`Hvor mange 3-bokstavers koder uten gjentakelse kan lages av ${total} ulike bokstaver?`, total * (total - 1) * (total - 2), '', 'Her teller rekkefølgen: multiplikasjonsprinsippet.', `$${total}\\cdot ${total - 1}\\cdot ${total - 2} = ${total * (total - 1) * (total - 2)}$.`, total ** 3, 'Uten gjentakelse minker antallet valg med én for hver posisjon.');
      }
    },
    {
      id: 'fordelinger',
      title: 'Binomiske og hypergeometriske fordelinger',
      summary: 'Velg riktig sannsynlighetsmodell med eller uten tilbakelegging.',
      theory: [
        'I en binomisk modell med $n$ uavhengige forsøk og sannsynlighet $p$ er forventningsverdien $E(X) = np$ og variansen $\\text{Var}(X) = np(1-p)$.',
        'Ved trekning uten tilbakelegging fra en liten populasjon brukes hypergeometrisk modell.'
      ],
      example: [
        'En elev gjetter på 20 flervalgsspørsmål med 4 alternativer ($p = 0{,}25$).',
        'Forventet antall riktige er $E(X) = 20 \\cdot 0{,}25 = 5$, og standardavviket er $\\sqrt{20\\cdot 0{,}25\\cdot 0{,}75} \\approx 1{,}94$.'
      ],
      activity: 'En kasse inneholder 12 varer hvorav 3 har feil. Du trekker 2 varer. Sammenlikn sannsynligheten for å få 2 feilvarer med og uten tilbakelegging, og forklar når binomisk tilnærming er forsvarlig.',
      criteria: ['Skiller mellom binomisk og hypergeometrisk situasjon.', 'Beregner begge sannsynlighetene korrekt.', 'Vurderer betydningen av utvalgsstørrelse mot populasjonsstørrelse.'],
      model: 'Med tilbakelegging: $(3/12)^2 = 1/16 = 6{,}25\\%$. Uten tilbakelegging: $(3/12)\\cdot(2/11) = 1/22 \\approx 4{,}55\\%$.',
      teacher: 'Spør alltid elevene: Er forsøkene uavhengige med konstant sannsynlighet?',
      goals: ['Gjøre rede for vilkårene for binomisk og hypergeometrisk fordeling og beregne forventningsverdi og standardavvik.'],
      task(level, seed) {
        const trials = n(seed, 5, 4) * 10;
        const p = [0.2, 0.25, 0.5][n(seed, 3, 0)];
        if (level === 0) return result(`$X$ er binomisk fordelt med $n = ${trials}$ og $p = ${String(p).replace('.', ',')}$. Finn forventningsverdien $E(X)$.`, trials * p, '', 'Bruk $E(X) = n \\cdot p$.', `$E(X) = ${trials} \\cdot ${String(p).replace('.', ',')} = ${trials * p}$.`, trials, 'Multipliser antall forsøk med sannsynligheten $p$.');
        if (level === 1) return result(`$X$ er binomisk fordelt med $n = ${trials}$ og $p = 0{,}5$. Finn variansen $\\text{Var}(X)$.`, trials * 0.25, '', 'Bruk $\\text{Var}(X) = np(1-p)$.', `$\\text{Var}(X) = ${trials} \\cdot 0{,}5 \\cdot 0{,}5 = ${trials * 0.25}$.`, trials * 0.5, 'Husk faktoren $(1 - p)$ i variansformelen.');
        return result(`Du kaster en rettferdig mynt 3 ganger. Hva er sannsynligheten for nøyaktig 2 kron (skriv som desimaltall)?`, 0.375, '', 'Bruk $\\binom{3}{2} \\cdot 0{,}5^3$.', `$3 \\cdot 0{,}125 = 0{,}375$.`, 0.125, 'Det er 3 ulike rekkefølger som gir to kron.');
      }
    }
  ]
};
