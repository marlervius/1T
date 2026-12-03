// Generert automatisk av verktoy/koble_verksted.py fra kapitler/ og pdf/.
// Ikke rediger manuelt – kjør `python3 verktoy/koble_verksted.py` etter endringer i LaTeX-læreverket.

export const LAEREVERK_SEKSJONER = [
  {
    "nr": "1.1",
    "kapittelMappe": "01-tall-og-algebra",
    "mappe": "kapitler/01-tall-og-algebra/1.1-potenser",
    "tittel": "Potenser",
    "undertittel": "Bruk reglene. Forstå hvorfor de virker.",
    "maal": "Regne med potensreglene, null og negative eksponenter og standardform",
    "km": [
      9
    ],
    "ferdigheter": [
      "algebra/1"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "skrive produkter og brøker av potenser som én potens"
      },
      {
        "del": 1,
        "tekst": "forklare hvorfor $a^m \\cdot a^n = a^{m+n}$"
      },
      {
        "del": 1,
        "tekst": "se forskjell på $(-2)^4$ og $-2^4$"
      },
      {
        "del": 2,
        "tekst": "forklare hvorfor $a^0 = 1$ og $a^{-n} = \\frac{1}{a^n}$"
      },
      {
        "del": 2,
        "tekst": "forenkle uttrykk med negative eksponenter"
      },
      {
        "del": 2,
        "tekst": "skrive og regne med tall i standardform"
      }
    ],
    "ordliste": [
      {
        "ord": "grunntall",
        "forklaring": "Tallet som ganges med seg selv. I $2^5$ er grunntallet 2."
      },
      {
        "ord": "eksponent",
        "forklaring": "Hvor mange ganger grunntallet er faktor. I $2^5$ er eksponenten 5."
      },
      {
        "ord": "potens",
        "forklaring": "Et uttrykk på formen $a^n$."
      },
      {
        "ord": "negativ eksponent",
        "forklaring": "En eksponent mindre enn null, for eksempel $5^{-2}$."
      },
      {
        "ord": "tierpotens",
        "forklaring": "En potens med grunntall 10, for eksempel $10^{-3}$."
      },
      {
        "ord": "standardform",
        "forklaring": "Et tall skrevet som $k \\cdot 10^n$, der $1 \\le k < 10$ og $n$ er et helt tall."
      }
    ],
    "vanligeFeil": [
      "$a^3 \\cdot a^4 = a^{12}$ gjelder ikke generelt. Med $a=2$ er $2^7=128$, men $2^{12}=4096$. Riktig: $a^7$.",
      "$(2a)^3 = 2a^3$ gjelder ikke generelt: $a=1$ gir $8\\neq2$. Begge faktorene opphøyes: $(2a)^3 = 8a^3$.",
      "$-2^4 = 16$ er feil. Potensen regnes først: $-2^4 = -16$, men $(-2)^4 = 16$.",
      "$(a+b)^2 = a^2 + b^2$ gjelder ikke generelt: $a=b=1$ gir $4\\neq2$. Reglene gjelder produkter, ikke summer.",
      "$2^{-3} = -8$ er feil. En negativ eksponent gir en brøk: $2^{-3} = \\frac{1}{8}$.",
      "$5^0 = 0$ er feil. $5^0 = 1$."
    ],
    "pdf": {
      "teori": "pdf/01-tall-og-algebra/1.1 Potenser - Teori og oppgaver.pdf",
      "utfordring": "pdf/01-tall-og-algebra/1.1 Potenser - Ekstra utfordring.pdf",
      "fasit": "pdf/01-tall-og-algebra/1.1 Potenser - Fasit.pdf"
    }
  },
  {
    "nr": "1.2",
    "kapittelMappe": "01-tall-og-algebra",
    "mappe": "kapitler/01-tall-og-algebra/1.2-kvadratsetningene",
    "tittel": "Kvadratsetningene og faktorisering",
    "undertittel": "Gang ut, faktoriser og bruk mønstrene baklengs.",
    "maal": "Gange ut med kvadratsetningene, faktorisere og kontrollere",
    "km": [
      6
    ],
    "ferdigheter": [
      "algebra/3"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "gange ut $(a+b)^2$, $(a-b)^2$ og $(a+b)(a-b)$"
      },
      {
        "del": 1,
        "tekst": "forklare med en figur hvorfor $(a+b)^2 = a^2 + 2ab + b^2$"
      },
      {
        "del": 1,
        "tekst": "bruke kvadratsetningene til hoderegning"
      },
      {
        "del": 2,
        "tekst": "trekke ut felles faktor"
      },
      {
        "del": 2,
        "tekst": "faktorisere med kvadratsetningene baklengs"
      },
      {
        "del": 2,
        "tekst": "kontrollere en faktorisering ved å gange ut"
      }
    ],
    "ordliste": [
      {
        "ord": "kvadratsetning",
        "forklaring": "En regel for å gange ut et kvadrat eller et produkt av en sum og en differanse."
      },
      {
        "ord": "kvadrat",
        "forklaring": "Et tall eller uttrykk ganget med seg selv, for eksempel $(a+b)^2$."
      },
      {
        "ord": "konjugatsetningen",
        "forklaring": "Den tredje kvadratsetningen: $(a+b)(a-b) = a^2 - b^2$."
      },
      {
        "ord": "gange ut",
        "forklaring": "Fjerne parentesene ved å gange hvert ledd med hvert ledd."
      },
      {
        "ord": "faktorisere",
        "forklaring": "Skrive et uttrykk som et produkt av faktorer."
      },
      {
        "ord": "felles faktor",
        "forklaring": "En faktor som står i alle ledd, for eksempel $2x$ i $2x^3 - 18x$."
      },
      {
        "ord": "faktor",
        "forklaring": "Et av tallene eller uttrykkene i et produkt. I $3(x+1)$ er faktorene $3$ og $x+1$."
      },
      {
        "ord": "fullstendig faktorisert",
        "forklaring": "Ingen av faktorene kan faktoriseres videre."
      }
    ],
    "vanligeFeil": [
      "$(a+b)^2 = a^2 + b^2$ gjelder ikke generelt. Med $a = b = 1$ er $(a+b)^2 = 4$, men $a^2 + b^2 = 2$. Du glemmer det dobbelte produktet: $(a+b)^2 = a^2 + 2ab + b^2$.",
      "$(2x+1)^2 = 2x^2 + 4x + 1$ gjelder ikke generelt. Med $x = 1$ er venstresiden $9$ og høyresiden $7$. Hele $2x$ skal kvadreres: $(2x+1)^2 = 4x^2 + 4x + 1$.",
      "$(a+b)(a-b) = a^2 + b^2$ gjelder ikke generelt. Med $a = 2$ og $b = 1$ er venstresiden $3$ og høyresiden $5$. Fortegnet på $b^2$ er minus: $(a+b)(a-b) = a^2 - b^2$.",
      "$x^2 + 9 = (x+3)(x-3)$ er feil. $(x+3)(x-3) = x^2 - 9$. En sum av to kvadrater kan ikke faktoriseres slik.",
      "$4x^2 + 8x = 4(x^2 + 2x)$ er ikke fullstendig. Faktoren $x$ står i begge ledd. Riktig: $4x(x+2)$.",
      "$x^2 - 6x + 9 = (x+3)^2$ gjelder ikke generelt. Med $x = 1$ er venstresiden $4$ og høyresiden $16$. Fortegnet må være minus: $x^2 - 6x + 9 = (x-3)^2$."
    ],
    "pdf": {
      "teori": "pdf/01-tall-og-algebra/1.2 Kvadratsetningene og faktorisering - Teori og oppgaver.pdf",
      "utfordring": "pdf/01-tall-og-algebra/1.2 Kvadratsetningene og faktorisering - Ekstra utfordring.pdf",
      "fasit": "pdf/01-tall-og-algebra/1.2 Kvadratsetningene og faktorisering - Fasit.pdf"
    }
  },
  {
    "nr": "1.3",
    "kapittelMappe": "01-tall-og-algebra",
    "mappe": "kapitler/01-tall-og-algebra/1.3-rotuttrykk",
    "tittel": "Rotuttrykk og brøkeksponenter",
    "undertittel": "Forenkle røtter. Se at en rot er en potens.",
    "maal": "Forenkle rotuttrykk og regne med brøkeksponenter",
    "km": [
      9
    ],
    "ferdigheter": [
      "algebra/1"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "forenkle kvadratrøtter som $\\sqrt{12} = 2\\sqrt{3}$"
      },
      {
        "del": 1,
        "tekst": "trekke sammen like rotledd"
      },
      {
        "del": 1,
        "tekst": "gjøre nevneren rasjonal"
      },
      {
        "del": 2,
        "tekst": "forklare hvorfor $a^{\\tfrac{1}{2}} = \\sqrt{a}$"
      },
      {
        "del": 2,
        "tekst": "regne ut potenser som $8^{\\tfrac{2}{3}}$ uten hjelpemidler"
      },
      {
        "del": 2,
        "tekst": "skrive rotuttrykk som én potens og forenkle med potensreglene"
      }
    ],
    "ordliste": [
      {
        "ord": "kvadratrot",
        "forklaring": "Tallet $\\sqrt{a}$ er det tallet som er $\\ge 0$ og som ganget med seg selv gir $a$."
      },
      {
        "ord": "$n$-te rot",
        "forklaring": "Tallet $\\sqrt[n]{a}$ er det tallet som opphøyd i $n$ gir $a$. For partall $n$: tallet $\\ge 0$. Eksempel: $\\sqrt[3]{8} = 2$."
      },
      {
        "ord": "rotuttrykk",
        "forklaring": "Et uttrykk med rottegn, for eksempel $3\\sqrt{2} + 1$."
      },
      {
        "ord": "irrasjonalt tall",
        "forklaring": "Et tall som ikke kan skrives som en brøk av heltall. $\\sqrt{2}$ er irrasjonalt."
      },
      {
        "ord": "rasjonal nevner",
        "forklaring": "En nevner uten rottegn. Å gjøre nevneren rasjonal betyr å fjerne roten fra nevneren."
      },
      {
        "ord": "brøkeksponent",
        "forklaring": "En eksponent som er en brøk, for eksempel $9^{\\tfrac{1}{2}}$ eller $8^{\\tfrac{2}{3}}$."
      },
      {
        "ord": "positivt grunntall",
        "forklaring": "Brøkeksponenter bruker vi bare når grunntallet $a$ er større enn 0."
      },
      {
        "ord": "omskrive",
        "forklaring": "Å skrive det samme tallet på en annen form, for eksempel en rot som en potens."
      }
    ],
    "vanligeFeil": [
      "$\\sqrt{a+b} = \\sqrt{a} + \\sqrt{b}$ er feil. Sjekk: $\\sqrt{9+16} = 5$, men $3 + 4 = 7$.",
      "$\\sqrt{8} + \\sqrt{2} = \\sqrt{10}$ er feil. Forenkle først: $2\\sqrt{2} + \\sqrt{2} = 3\\sqrt{2}$.",
      "$2\\sqrt{3} = \\sqrt{6}$ er feil. Tallet 2 går under roten som $2^2$: $2\\sqrt{3} = \\sqrt{4\\cdot 3} = \\sqrt{12}$.",
      "$a^{\\tfrac12} = \\frac{a}{2}$ er feil. Eksponenten $\\frac12$ betyr kvadratrot: $a^{\\tfrac12} = \\sqrt{a}$.",
      "$8^{\\tfrac23} = \\frac{8^2}{3}$ er feil. Nevneren 3 er rotens tall: $8^{\\tfrac23} = (\\sqrt[3]{8})^2 = 4$.",
      "$a^{-\\tfrac12} = -\\sqrt{a}$ er feil. Negativ eksponent gir brøk, som i 1.1: $a^{-\\tfrac12} = \\frac{1}{\\sqrt{a}}$."
    ],
    "pdf": {
      "teori": "pdf/01-tall-og-algebra/1.3 Rotuttrykk og brøkeksponenter - Teori og oppgaver.pdf",
      "utfordring": "pdf/01-tall-og-algebra/1.3 Rotuttrykk og brøkeksponenter - Ekstra utfordring.pdf",
      "fasit": "pdf/01-tall-og-algebra/1.3 Rotuttrykk og brøkeksponenter - Fasit.pdf"
    }
  },
  {
    "nr": "1.4",
    "kapittelMappe": "01-tall-og-algebra",
    "mappe": "kapitler/01-tall-og-algebra/1.4-rasjonale-uttrykk",
    "tittel": "Rasjonale uttrykk",
    "undertittel": "Brøker med bokstaver. Faktoriser først, forkort etterpå.",
    "maal": "Forkorte, gange, dele, addere og subtrahere rasjonale uttrykk og skrive vilkår",
    "km": [
      4,
      11
    ],
    "ferdigheter": [
      "funksjoner/2",
      "algebra/2"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "forklare hva et rasjonalt uttrykk er, og når det ikke er definert"
      },
      {
        "del": 1,
        "tekst": "faktorisere teller og nevner og forkorte brøken"
      },
      {
        "del": 1,
        "tekst": "skrive vilkår for at nevneren ikke er null"
      },
      {
        "del": 2,
        "tekst": "gange og dele rasjonale uttrykk"
      },
      {
        "del": 2,
        "tekst": "finne minste fellesnevner ved å faktorisere nevnerne"
      },
      {
        "del": 2,
        "tekst": "addere og subtrahere rasjonale uttrykk"
      },
      {
        "del": 2,
        "tekst": "regne riktig med minus foran en brøk"
      }
    ],
    "ordliste": [
      {
        "ord": "rasjonalt uttrykk",
        "forklaring": "En brøk med polynom i teller og nevner, for eksempel $\\frac{x+7}{x-4}$."
      },
      {
        "ord": "forkorte",
        "forklaring": "Dele teller og nevner på den samme faktoren."
      },
      {
        "ord": "vilkår",
        "forklaring": "Det som må gjelde for at uttrykket er definert, for eksempel $x \\neq 2$."
      },
      {
        "ord": "faktor",
        "forklaring": "Et tall eller uttrykk som ganges med noe annet."
      },
      {
        "ord": "ikke definert",
        "forklaring": "Vi kan ikke dele på 0. Da har uttrykket ingen verdi."
      },
      {
        "ord": "fellesnevner",
        "forklaring": "En nevner som alle brøkene kan skrives med."
      },
      {
        "ord": "minste fellesnevner",
        "forklaring": "Den enkleste fellesnevneren. Den har hver faktor så mange ganger som den står i én av nevnerne."
      },
      {
        "ord": "utvide",
        "forklaring": "Gange teller og nevner med den samme faktoren."
      },
      {
        "ord": "trekke sammen",
        "forklaring": "Skrive flere ledd som én brøk eller ett ledd."
      }
    ],
    "vanligeFeil": [
      "$\\frac{x+2}{x} = 2$ er feil. $x$ er ikke en faktor i telleren. Du kan ikke forkorte ledd.",
      "$\\frac{x+3}{x+5} = \\frac{3}{5}$ er feil. Prøv $x = 1$: $\\frac{4}{6} \\neq \\frac{3}{5}$.",
      "$\\frac{x-3}{3-x} = 1$ er feil. Det riktige er $-1$, fordi $3-x = -(x-3)$.",
      "Å glemme vilkåret etter forkorting. $\\frac{x-3}{x}$ er bare lik det opprinnelige uttrykket når $x \\neq 0$ og $x \\neq -3$.",
      "$\\frac{a}{b} + \\frac{c}{d} = \\frac{a+c}{b+d}$ er feil. Prøv: $\\frac{1}{2}+\\frac{1}{3} = \\frac{5}{6}$, ikke $\\frac{2}{5}$.",
      "$\\frac{2}{x} - \\frac{x-1}{x} = \\frac{2-x-1}{x}$ er feil. Minuset gjelder hele telleren: $\\frac{2-x+1}{x}$."
    ],
    "pdf": {
      "teori": "pdf/01-tall-og-algebra/1.4 Rasjonale uttrykk - Teori og oppgaver.pdf",
      "utfordring": "pdf/01-tall-og-algebra/1.4 Rasjonale uttrykk - Ekstra utfordring.pdf",
      "fasit": "pdf/01-tall-og-algebra/1.4 Rasjonale uttrykk - Fasit.pdf"
    }
  },
  {
    "nr": "2.1",
    "kapittelMappe": "02-likninger-og-ulikheter",
    "mappe": "kapitler/02-likninger-og-ulikheter/2.1-likninger-og-formler",
    "tittel": "Likninger og formler",
    "undertittel": "Uttrykk, likning, identitet og funksjon. Løs, sett opp og snu.",
    "maal": "Skille mellom uttrykk, likning, identitet og funksjon, løse likninger med brøk og sette opp og snu formler",
    "km": [
      5,
      3,
      4
    ],
    "ferdigheter": [
      "algebra/2",
      "likninger/1"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "forklare forskjellen på uttrykk, likning, identitet og funksjon"
      },
      {
        "del": 1,
        "tekst": "vise at noe ikke er en identitet med ett moteksempel"
      },
      {
        "del": 1,
        "tekst": "tolke $0 = 0$ og $0 = 7$ når jeg løser en likning"
      },
      {
        "del": 2,
        "tekst": "løse likninger med brøk og kontrollere svaret"
      },
      {
        "del": 2,
        "tekst": "sette opp en formel ut fra en situasjon"
      },
      {
        "del": 2,
        "tekst": "løse en formel med hensyn på en annen variabel"
      }
    ],
    "ordliste": [
      {
        "ord": "algebraisk uttrykk",
        "forklaring": "Tall og bokstaver knyttet sammen med regneartene. Har ikke likhetstegn."
      },
      {
        "ord": "likning",
        "forklaring": "To uttrykk med likhetstegn mellom. Vi finner de verdiene av $x$ som gjør den sann. Det kan være én, flere, ingen eller alle."
      },
      {
        "ord": "identitet",
        "forklaring": "En likning som er sann for alle tillatte verdier av $x$."
      },
      {
        "ord": "funksjon",
        "forklaring": "En regel som gir nøyaktig én verdi ut for hver verdi av $x$."
      },
      {
        "ord": "moteksempel",
        "forklaring": "Én verdi som viser at en påstand ikke alltid stemmer."
      },
      {
        "ord": "fellesnevner",
        "forklaring": "Et tall alle nevnerne går opp i. Vi bruker den minste."
      },
      {
        "ord": "formel",
        "forklaring": "En likning som viser sammenhengen mellom størrelser, for eksempel $A = g \\cdot h$."
      },
      {
        "ord": "variabel",
        "forklaring": "En størrelse som kan ha ulike verdier, for eksempel tiden $t$."
      },
      {
        "ord": "konstant",
        "forklaring": "En størrelse som har samme verdi hele tiden, for eksempel prisen per kilo i $P = 40k$."
      },
      {
        "ord": "snu en formel",
        "forklaring": "Løse formelen med hensyn på en annen variabel."
      }
    ],
    "vanligeFeil": [
      "«$0 = 0$, så $x = 0$» er feil. Likningen $2(x+3) = 2x + 6$ gir $0 = 0$, og alle tall er løsninger.",
      "«$0 = 5$, så $x = 5$» er feil. Likningen $2(x+3) = 2x + 11$ gir $0 = 5$, og har ingen løsning.",
      "«Det stemmer for to tall jeg prøvde, så det er en identitet» er feil. Noen få tall beviser ingenting.",
      "$12\\left(\\frac{x-1}{3} - \\frac{x+2}{4}\\right) = 4(x-1) - \\frac{x+2}{4}$ er feil. Alle ledd skal ganges: $4(x-1) - 3(x+2)$.",
      "$12\\cdot\\frac{x+2}{4} = 3x + 2$ er feil. Det mangler parentes: $3(x+2) = 3x + 6$.",
      "$b = \\frac{2A}{h} + a$ er feil. Du må trekke fra $a$: $b = \\frac{2A}{h} - a$."
    ],
    "pdf": {
      "teori": "pdf/02-likninger-og-ulikheter/2.1 Likninger og formler - Teori og oppgaver.pdf",
      "utfordring": "pdf/02-likninger-og-ulikheter/2.1 Likninger og formler - Ekstra utfordring.pdf",
      "fasit": "pdf/02-likninger-og-ulikheter/2.1 Likninger og formler - Fasit.pdf"
    }
  },
  {
    "nr": "2.2",
    "kapittelMappe": "02-likninger-og-ulikheter",
    "mappe": "kapitler/02-likninger-og-ulikheter/2.2-likningssystemer",
    "tittel": "Likningssystemer",
    "undertittel": "To ukjente, to likninger. Regn det ut og se det på grafen.",
    "maal": "Løse likningssystemer med to ukjente ved regning og grafisk, og avgjøre hvor mange løsninger de har",
    "km": [
      4
    ],
    "ferdigheter": [
      "likninger/2"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "løse et likningssystem med innsettingsmetoden"
      },
      {
        "del": 1,
        "tekst": "løse et likningssystem med addisjonsmetoden"
      },
      {
        "del": 2,
        "tekst": "velge metode og begrunne valget"
      },
      {
        "del": 2,
        "tekst": "kontrollere svaret i begge likningene"
      },
      {
        "del": 1,
        "tekst": "forklare hvorfor løsningen er skjæringspunktet mellom to linjer"
      },
      {
        "del": 2,
        "tekst": "avgjøre om systemet har én, ingen eller uendelig mange løsninger"
      },
      {
        "del": 2,
        "tekst": "tolke $0 = 0$ og en usann påstand når jeg legger sammen likninger"
      }
    ],
    "ordliste": [
      {
        "ord": "likningssystem",
        "forklaring": "To eller flere likninger som skal være sanne samtidig."
      },
      {
        "ord": "ukjent",
        "forklaring": "Et tall vi ikke kjenner, skrevet som en bokstav, for eksempel $x$ og $y$."
      },
      {
        "ord": "koeffisient",
        "forklaring": "Tallet foran en ukjent. I $5x - 3y$ er koeffisientene 5 og $-3$."
      },
      {
        "ord": "innsettingsmetoden",
        "forklaring": "Løs én likning for én ukjent. Sett uttrykket inn i den andre likningen."
      },
      {
        "ord": "addisjonsmetoden",
        "forklaring": "Gang likningene slik at en ukjent får motsatte koeffisienter. Legg likningene sammen."
      },
      {
        "ord": "skjæringspunkt",
        "forklaring": "Punktet der to linjer krysser hverandre."
      },
      {
        "ord": "parallelle linjer",
        "forklaring": "Linjer med samme stigningstall som aldri krysser."
      },
      {
        "ord": "sammenfallende linjer",
        "forklaring": "To likninger som gir nøyaktig samme linje."
      },
      {
        "ord": "stigningstall",
        "forklaring": "Tallet $a$ i $y = ax + b$. Sier hvor mye $y$ øker når $x$ øker med 1."
      },
      {
        "ord": "konstantledd",
        "forklaring": "Tallet $b$ i $y = ax + b$. Der linjen krysser $y$-aksen."
      }
    ],
    "vanligeFeil": [
      "Du ganger bare ett ledd: $2(x + 3y) = 2x + 3y$ er feil. Alle ledd ganges: $2(x + 3y) = 2x + 6y$.",
      "Fortegnsfeil ved subtraksjon: $(4x + 3y) - (2x - y) = 2x + 2y$ er feil. Riktig er $2x + 3y + y = 2x + 4y$.",
      "«$x = 6$, ferdig» er feil. Et system med to ukjente har et tallpar som svar. Finn også $y$.",
      "Kontroll i bare én likning er ikke nok. Paret $(4, 1)$ passer i $x + y = 5$, men ikke i $x - y = 1$.",
      "«$0 = 0$, så $x = 0$ og $y = 0$» er feil. For $\\begin{cases} 2x + y = 6\\\\ 4x + 2y = 12 \\end{cases}$ gir addisjon $0 = 0$, og linjene faller sammen.",
      "«$0 = 12$, så jeg har regnet feil» er ikke alltid riktig. Er regningen riktig, betyr det ingen løsning."
    ],
    "pdf": {
      "teori": "pdf/02-likninger-og-ulikheter/2.2 Likningssystemer - Teori og oppgaver.pdf",
      "utfordring": "pdf/02-likninger-og-ulikheter/2.2 Likningssystemer - Ekstra utfordring.pdf",
      "fasit": "pdf/02-likninger-og-ulikheter/2.2 Likningssystemer - Fasit.pdf"
    }
  },
  {
    "nr": "2.3",
    "kapittelMappe": "02-likninger-og-ulikheter",
    "mappe": "kapitler/02-likninger-og-ulikheter/2.3-andregradslikninger",
    "tittel": "Andregradslikninger",
    "undertittel": "Faktoriser eller bruk abc-formelen. Velg metoden etter at du har sett på likningen.",
    "maal": "Løse andregradslikninger ved faktorisering og med abc-formelen, og avgjøre hvor mange løsninger de har",
    "km": [
      6,
      4
    ],
    "ferdigheter": [
      "andregrad/1"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "løse en likning med nullproduktregelen"
      },
      {
        "del": 1,
        "tekst": "velge mellom felles faktor, kvadratrot, kvadratsetning og sum--produkt"
      },
      {
        "del": 2,
        "tekst": "forklare hvorfor vi ikke deler på $x$ når $x$ kan være 0"
      },
      {
        "del": 2,
        "tekst": "forklare hvorfor nullproduktregelen bare gjelder for 0"
      },
      {
        "del": 1,
        "tekst": "løse en andregradslikning med abc-formelen"
      },
      {
        "del": 2,
        "tekst": "bruke diskriminanten til å finne antall løsninger"
      },
      {
        "del": 2,
        "tekst": "forklare sammenhengen mellom løsninger, nullpunkter og faktorisering"
      }
    ],
    "ordliste": [
      {
        "ord": "andregradslikning",
        "forklaring": "En likning der den høyeste potensen av $x$ er $x^2$. Eksempel: $x^2 - 4x + 3 = 0$."
      },
      {
        "ord": "nullproduktregelen",
        "forklaring": "Hvis $a \\cdot b = 0$, er $a = 0$ eller $b = 0$."
      },
      {
        "ord": "sum--produkt",
        "forklaring": "Metode: finn to tall med gitt produkt og gitt sum, og faktoriser $x^2 + bx + c$."
      },
      {
        "ord": "løsning",
        "forklaring": "En verdi av $x$ som gjør likningen sann. En andregradslikning har 0, 1 eller 2 løsninger."
      },
      {
        "ord": "abc-formelen",
        "forklaring": "En formel som løser alle andregradslikninger $ax^2 + bx + c = 0$."
      },
      {
        "ord": "diskriminant",
        "forklaring": "Tallet $D = b^2 - 4ac$. Det sier hvor mange løsninger likningen har."
      },
      {
        "ord": "fullstendig kvadrat",
        "forklaring": "Et uttrykk som kan skrives som $(x + d)^2$, for eksempel $x^2 + 6x + 9$."
      },
      {
        "ord": "nullpunkt",
        "forklaring": "En $x$-verdi der funksjonsverdien er 0. Der treffer grafen $x$-aksen."
      }
    ],
    "vanligeFeil": [
      "$x^2 = 5x \\;\\Rightarrow\\; x = 5$ er feil. Når du deler på $x$, mister du $x = 0$. Riktig: $x(x - 5) = 0$, så $x = 0$ eller $x = 5$.",
      "$x^2 = 9 \\;\\Rightarrow\\; x = 3$ er feil. Også $(-3)^2 = 9$. Riktig: $x = 3$ eller $x = -3$.",
      "$(x+1)(x+2) = 12 \\;\\Rightarrow\\; x + 1 = 12$ eller $x + 2 = 12$ er feil. Regelen gjelder bare for 0. Riktig: gang ut til $x^2 + 3x - 10 = 0$, så $(x+5)(x-2) = 0$ og $x = -5$ eller $x = 2$.",
      "$b = -3$ gir $-b^2 = -9$. Det er feil. Det er $b^2 = (-3)^2 = 9$ under rottegnet, og $-b = 3$ foran.",
      "$x = -b \\pm \\dfrac{\\sqrt{D}}{2a}$ er feil. Hele telleren deles på $2a$: $x = \\dfrac{-b \\pm \\sqrt{D}}{2a}$.",
      "I $x^2 + 2x = 8$ er $c$ ikke 8. Flytt først: $x^2 + 2x - 8 = 0$ gir $c = -8$."
    ],
    "pdf": {
      "teori": "pdf/02-likninger-og-ulikheter/2.3 Andregradslikninger - Teori og oppgaver.pdf",
      "utfordring": "pdf/02-likninger-og-ulikheter/2.3 Andregradslikninger - Ekstra utfordring.pdf",
      "fasit": "pdf/02-likninger-og-ulikheter/2.3 Andregradslikninger - Fasit.pdf"
    }
  },
  {
    "nr": "2.4",
    "kapittelMappe": "02-likninger-og-ulikheter",
    "mappe": "kapitler/02-likninger-og-ulikheter/2.4-ulikheter",
    "tittel": "Ulikheter",
    "undertittel": "Løs ulikheter, snu tegnet riktig og les svaret av en fortegnslinje.",
    "maal": "Løse lineære ulikheter og andregradsulikheter og knytte dem til grafen",
    "km": [
      4,
      6
    ],
    "ferdigheter": [
      "likninger/3",
      "andregrad/3"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "løse lineære ulikheter og snu tegnet ved negativt tall"
      },
      {
        "del": 1,
        "tekst": "skrive svaret som ulikhet, på tallinje og som intervall"
      },
      {
        "del": 1,
        "tekst": "løse en dobbel ulikhet"
      },
      {
        "del": 2,
        "tekst": "løse andregradsulikheter med fortegnslinje"
      },
      {
        "del": 2,
        "tekst": "forklare sammenhengen mellom ulikheten og grafen til en parabel"
      },
      {
        "del": 2,
        "tekst": "avgjøre når en andregradsulikhet gjelder for alle $x$ eller aldri"
      }
    ],
    "ordliste": [
      {
        "ord": "ulikhet",
        "forklaring": "To uttrykk med et ulikhetstegn mellom. Løsningen er ofte mange tall."
      },
      {
        "ord": "ulikhetstegn",
        "forklaring": "Tegnene $<$, $>$, $\\le$ og $\\ge$."
      },
      {
        "ord": "tallinje",
        "forklaring": "En linje der hvert tall har sin plass. Vi viser løsningen på den."
      },
      {
        "ord": "intervall",
        "forklaring": "Alle tallene mellom to endepunkter, for eksempel $\\langle 1, 4]$."
      },
      {
        "ord": "åpent og lukket intervall",
        "forklaring": "Åpent: endepunktet er ikke med ($\\langle$ eller $\\rangle$). Lukket: endepunktet er med ($[$ eller $]$)."
      },
      {
        "ord": "fortegnslinje",
        "forklaring": "Figur som viser hvor et uttrykk er positivt (heltrukket) og negativt (stiplet)."
      },
      {
        "ord": "faktor",
        "forklaring": "Et uttrykk som ganges med noe annet. I $(x+1)(x-3)$ er $x+1$ og $x-3$ faktorer."
      },
      {
        "ord": "nullpunkt",
        "forklaring": "En verdi av $x$ som gjør uttrykket lik 0."
      },
      {
        "ord": "andregradsulikhet",
        "forklaring": "En ulikhet der den høyeste potensen av $x$ er 2."
      },
      {
        "ord": "union",
        "forklaring": "$A \\cup B$ betyr «A eller B»: tallene som er med i minst ett av intervallene."
      }
    ],
    "vanligeFeil": [
      "$-3x < 12$, så $x < -4$ er feil. Vi deler på $-3$, og da snur tegnet: $x > -4$.",
      "$x \\ge 4$ skrevet som $\\langle 4, \\rightarrow\\rangle$ er feil. 4 er med, så det må være $[4, \\rightarrow\\rangle$.",
      "$4 < x + 2 \\le 9$ gir $4 < x \\le 9$ er feil. Du må trekke fra 2 i alle tre deler: $2 < x \\le 7$.",
      "$x^2 > 4$, så $x > 2$ er feil. Også $x = -3$ virker. Riktig er $x < -2$ eller $x > 2$. Og $x^2 < 4$ gir $-2 < x < 2$.",
      "«$(x+1)(x-3) < 0$ betyr $x + 1 < 0$ eller $x - 3 < 0$» er feil. For $x = -2$ er begge faktorene negative, men produktet er $(-1)(-5) = 5 > 0$. Bruk fortegnslinje.",
      "$x^2 \\ge 5x$, del på $x$, $x \\ge 5$ er feil. Vi mister $x \\le 0$. Riktig er $x(x - 5) \\ge 0$, som gir $x \\le 0$ eller $x \\ge 5$."
    ],
    "pdf": {
      "teori": "pdf/02-likninger-og-ulikheter/2.4 Ulikheter - Teori og oppgaver.pdf",
      "utfordring": "pdf/02-likninger-og-ulikheter/2.4 Ulikheter - Ekstra utfordring.pdf",
      "fasit": "pdf/02-likninger-og-ulikheter/2.4 Ulikheter - Fasit.pdf"
    }
  },
  {
    "nr": "3.1",
    "kapittelMappe": "03-funksjoner",
    "mappe": "kapitler/03-funksjoner/3.1-funksjonsbegrepet",
    "tittel": "Funksjonsbegrepet og lineære funksjoner",
    "undertittel": "En regel, én verdi ut. Fra funksjonsverdi til rett linje.",
    "maal": "Forklare hva en funksjon er, finne definisjons- og verdimengde, og sette opp og tolke lineære funksjoner",
    "km": [
      5,
      3
    ],
    "ferdigheter": [
      "funksjoner/1"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "regne ut funksjonsverdier, også av uttrykk som $f(a+1)$"
      },
      {
        "del": 1,
        "tekst": "forklare hva en funksjon er, og avgjøre om en sammenheng er en funksjon"
      },
      {
        "del": 2,
        "tekst": "finne definisjonsmengden når $x$ står i nevner eller under rottegn"
      },
      {
        "del": 2,
        "tekst": "forklare forskjellen på et uttrykk, en likning og en funksjon"
      },
      {
        "del": 1,
        "tekst": "finne stigningstallet gjennom to punkt"
      },
      {
        "del": 2,
        "tekst": "finne funksjonsuttrykket til en linje gjennom to punkt"
      },
      {
        "del": 2,
        "tekst": "tolke stigningstall og konstantledd med enhet"
      },
      {
        "del": 2,
        "tekst": "forklare hvorfor en lineær funksjon gir en rett linje"
      }
    ],
    "ordliste": [
      {
        "ord": "funksjon",
        "forklaring": "En regel som gir nøyaktig én verdi ut for hver tillatte verdi av $x$."
      },
      {
        "ord": "funksjonsverdi",
        "forklaring": "Verdien $f(x)$ du får når du setter inn en bestemt $x$."
      },
      {
        "ord": "definisjonsmengde",
        "forklaring": "Alle $x$-verdiene vi får lov å sette inn. Skrives $D_f$."
      },
      {
        "ord": "verdimengde",
        "forklaring": "Alle verdiene $f(x)$ kan få. Skrives $V_f$."
      },
      {
        "ord": "graf",
        "forklaring": "Alle punkt $(x, f(x))$ tegnet i et koordinatsystem."
      },
      {
        "ord": "lineær funksjon",
        "forklaring": "En funksjon på formen $f(x) = ax + b$. Grafen er en rett linje."
      },
      {
        "ord": "stigningstall",
        "forklaring": "Tallet $a$. Hvor mye $f(x)$ endres når $x$ øker med 1."
      },
      {
        "ord": "konstantledd",
        "forklaring": "Tallet $b$. Verdien $f(0)$, der linjen skjærer $y$-aksen."
      },
      {
        "ord": "proporsjonal funksjon",
        "forklaring": "En lineær funksjon med $b = 0$, altså $f(x) = ax$."
      }
    ],
    "vanligeFeil": [
      "$f(x+1) = f(x) + 1$ gjelder ikke generelt. Moteksempel: for $f(x) = x^2$ er $f(2+1) = 9$, men $f(2) + 1 = 5$.",
      "$f(2x) = 2f(x)$ gjelder ikke generelt. Moteksempel: for $f(x) = x^2$ er $f(2x) = 4x^2$, men $2f(x) = 2x^2$.",
      "Verdimengden er ikke $x$-verdiene. $V_f$ er verdiene $f(x)$. For $f(x) = x^2$ er $V_f = [0, \\rightarrow\\rangle$.",
      "Ikke enhver kurve er en funksjon. Sirkelen $x^2 + y^2 = 1$ gir både $y = 1$ og $y = -1$ for $x = 0$.",
      "$a = (y_2 - y_1)/(x_1 - x_2)$ er feil. Differansene må tas i samme rekkefølge. Punktene $(1, 2)$ og $(3, 6)$ gir $a = (6-2)/(3-1) = 2$, ikke $-2$.",
      "$a = \\Delta x/\\Delta y$ er feil. Stigningstallet er endring i $y$ delt på endring i $x$. For punktene over er $a = 2$, ikke $0{,}5$."
    ],
    "pdf": {
      "teori": "pdf/03-funksjoner/3.1 Funksjonsbegrepet og lineære funksjoner - Teori og oppgaver.pdf",
      "utfordring": "pdf/03-funksjoner/3.1 Funksjonsbegrepet og lineære funksjoner - Ekstra utfordring.pdf",
      "fasit": "pdf/03-funksjoner/3.1 Funksjonsbegrepet og lineære funksjoner - Fasit.pdf"
    }
  },
  {
    "nr": "3.2",
    "kapittelMappe": "03-funksjoner",
    "mappe": "kapitler/03-funksjoner/3.2-andregradsfunksjoner",
    "tittel": "Andregradsfunksjoner",
    "undertittel": "Parabelen, symmetrilinjen og toppunktet.",
    "maal": "Finne nullpunkter, symmetrilinje og ekstremalpunkt til andregradsfunksjoner, og bruke fullstendige kvadraters metode i problemløsing",
    "km": [
      6,
      9
    ],
    "ferdigheter": [
      "andregrad/2"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "avgjøre om parabelen vender opp eller ned, og finne skjæringen med $y$-aksen"
      },
      {
        "del": 1,
        "tekst": "finne nullpunkter og symmetrilinjen til $f(x) = ax^2 + bx + c$"
      },
      {
        "del": 2,
        "tekst": "finne bunnpunkt eller toppunkt ved å sette symmetrilinjen inn i $f$"
      },
      {
        "del": 2,
        "tekst": "forklare hvorfor symmetrilinjen er $x = -\\frac{b}{2a}$"
      },
      {
        "del": 1,
        "tekst": "skrive $x^2 + bx + c$ på formen $(x - p)^2 + q$"
      },
      {
        "del": 2,
        "tekst": "skrive $ax^2 + bx + c$ på toppunktform $a(x - p)^2 + q$"
      },
      {
        "del": 2,
        "tekst": "lese av ekstremalpunkt og verdimengde fra toppunktformen"
      },
      {
        "del": 2,
        "tekst": "finne største og minste verdi i praktiske problemer"
      }
    ],
    "ordliste": [
      {
        "ord": "andregradsfunksjon",
        "forklaring": "En funksjon $f(x) = ax^2 + bx + c$ med $a \\neq 0$."
      },
      {
        "ord": "parabel",
        "forklaring": "Grafen til en andregradsfunksjon."
      },
      {
        "ord": "symmetrilinje",
        "forklaring": "Den loddrette linjen som deler parabelen i to like deler."
      },
      {
        "ord": "bunnpunkt og toppunkt",
        "forklaring": "Det laveste punktet (parabel opp) eller det høyeste punktet (parabel ned)."
      },
      {
        "ord": "ekstremalpunkt",
        "forklaring": "Fellesnavn på bunnpunkt og toppunkt."
      },
      {
        "ord": "fullstendig kvadrat",
        "forklaring": "Et uttrykk på formen $(x + s)^2$. Gange ut gir $x^2 + 2sx + s^2$."
      },
      {
        "ord": "toppunktform",
        "forklaring": "Funksjonen skrevet som $f(x) = a(x - p)^2 + q$. Ekstremalpunktet er $(p, q)$."
      },
      {
        "ord": "verdimengde",
        "forklaring": "Alle verdiene $f(x)$ kan få. Skrives $V_f$."
      },
      {
        "ord": "maksimum og minimum",
        "forklaring": "Den største og den minste verdien funksjonen har."
      }
    ],
    "vanligeFeil": [
      "«Symmetrilinjen er $x = \\frac{b}{2a}$» gjelder ikke generelt (bare når $b = 0$). Riktig er $x = -\\frac{b}{2a}$. For $f(x) = x^2 + 6x$ er $x = -\\frac{6}{2} = -3$, ikke $3$.",
      "«$c$ er $y$-verdien til bunnpunktet» gjelder ikke generelt (bare når $b = 0$). $c$ er skjæringen med $y$-aksen. For $x^2 - 4x + 7$ er $c = 7$, men bunnpunktet er $(2, 3)$.",
      "«Toppunkt når $a > 0$» er feil. Parabelen vender opp, så ekstremalpunktet er et bunnpunkt.",
      "$f(x) = 2(x + 3)^2 - 1$ har bunnpunkt $(3, -1)$ er feil. Faktoren er $x - (-3)$, så bunnpunktet er $(-3, -1)$.",
      "For $2(x + 3)^2 - 1$ er $V_f = [-1, \\rightarrow\\rangle$, ikke $\\langle -1, \\rightarrow\\rangle$. Verdien $-1$ er med, fordi $f(-3) = -1$.",
      "$2x^2 + 8x + 3 = 2(x + 2)^2 - 4 + 3$ er feil. Faktoren 2 må også ganges med $-4$: det gir $2(x + 2)^2 - 8 + 3$."
    ],
    "pdf": {
      "teori": "pdf/03-funksjoner/3.2 Andregradsfunksjoner - Teori og oppgaver.pdf",
      "utfordring": "pdf/03-funksjoner/3.2 Andregradsfunksjoner - Ekstra utfordring.pdf",
      "fasit": "pdf/03-funksjoner/3.2 Andregradsfunksjoner - Fasit.pdf"
    }
  },
  {
    "nr": "3.3",
    "kapittelMappe": "03-funksjoner",
    "mappe": "kapitler/03-funksjoner/3.3-polynomfunksjoner",
    "tittel": "Polynomfunksjoner",
    "undertittel": "Polynomdivisjon, faktorisering og grafer.",
    "maal": "Forklare og utføre polynomdivisjon, faktorisere polynomer og løse likninger og ulikheter av grad tre",
    "km": [
      11,
      9
    ],
    "ferdigheter": [
      "polynomdivisjon/1",
      "polynomdivisjon/2"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "utføre polynomdivisjon og kontrollere svaret"
      },
      {
        "del": 1,
        "tekst": "bruke faktorsetningen til å avgjøre om $(x - a)$ er en faktor"
      },
      {
        "del": 2,
        "tekst": "faktorisere et tredjegradspolynom fullstendig"
      },
      {
        "del": 2,
        "tekst": "forklare hvorfor resten ved divisjon med $(x - a)$ er $P(a)$"
      },
      {
        "del": 1,
        "tekst": "finne grad, ledende ledd og nullpunkter til en polynomfunksjon"
      },
      {
        "del": 2,
        "tekst": "skissere grafen ut fra nullpunkter og ledende ledd"
      },
      {
        "del": 2,
        "tekst": "løse likninger og ulikheter av grad tre med faktorisering og fortegnslinje"
      },
      {
        "del": 2,
        "tekst": "forklare hva et dobbelt nullpunkt betyr for grafen"
      }
    ],
    "ordliste": [
      {
        "ord": "polynom",
        "forklaring": "Et uttrykk av typen $x^3 - 2x^2 + 5$, med ledd som er potenser av $x$ ganget med tall."
      },
      {
        "ord": "grad",
        "forklaring": "Den høyeste eksponenten i polynomet. $x^3 - 2x^2 + 5$ har grad 3."
      },
      {
        "ord": "polynomdivisjon",
        "forklaring": "Å dele ett polynom på et annet. Svaret er en kvotient og en rest."
      },
      {
        "ord": "divisor og kvotient",
        "forklaring": "I $P : D = Q$ er $D$ divisoren og $Q$ kvotienten."
      },
      {
        "ord": "rest",
        "forklaring": "Det som blir til overs. Resten har lavere grad enn divisoren."
      },
      {
        "ord": "faktorsetningen",
        "forklaring": "$(x - a)$ er en faktor i $P(x)$ nøyaktig når $P(a) = 0$."
      },
      {
        "ord": "polynomfunksjon",
        "forklaring": "En funksjon $f(x) = a_nx^n + \\ldots + a_1x + a_0$ med $a_n \\neq 0$. Graden er $n$."
      },
      {
        "ord": "ledende ledd",
        "forklaring": "Leddet med høyest grad, $a_nx^n$."
      },
      {
        "ord": "forløp",
        "forklaring": "Hvordan grafen oppfører seg langt til venstre og langt til høyre."
      },
      {
        "ord": "nullpunkt",
        "forklaring": "En $x$-verdi der $f(x) = 0$. Grafen skjærer eller berører $x$-aksen."
      },
      {
        "ord": "dobbelt nullpunkt",
        "forklaring": "Et nullpunkt der faktoren $(x - p)$ står i andre potens."
      }
    ],
    "vanligeFeil": [
      "Å hoppe over leddet $0x^2$ i $x^3 - 7x + 6$ er feil. Sett av en tom kolonne til det (tenk $x^3 + 0x^2 - 7x + 6$), ellers havner leddene i feil kolonne.",
      "«$P(2) = 0$ gir faktoren $(x + 2)$» er feil. $P(2) = 0$ betyr at $(x - 2)$ er en faktor, ikke $(x+2)$. For $P(x) = x^3 - 2x^2 - x + 2$ er $P(2) = 0$, men $P(-2) = -12$.",
      "Fortegnsfeil når produktet legges til. Produktet $x^2 - x$ skrives som $-x^2 + x$, ikke $-x^2 - x$. Da blir $(x^2 + 3x) + (-x^2 + x) = 4x$, ikke $2x$.",
      "«Et tredjegradspolynom har alltid tre nullpunkter» gjelder ikke generelt. $x^3 + x = x(x^2 + 1)$ har bare nullpunktet $x = 0$. Grad 3 betyr høyst tre.",
      "Å dele begge sider på $x$ i $x^3 = 4x$ gir $x^2 = 4$ og mister løsningen $x = 0$. Flytt over og faktoriser: $x(x-2)(x+2) = 0$ gir tre løsninger.",
      "$(x - 2)^2(x + 1)$ skifter fortegn ved $x = 2$ er feil. For $x = 1$ er verdien $2$, og for $x = 3$ er den $4$. Begge er positive."
    ],
    "pdf": {
      "teori": "pdf/03-funksjoner/3.3 Polynomfunksjoner - Teori og oppgaver.pdf",
      "utfordring": "pdf/03-funksjoner/3.3 Polynomfunksjoner - Ekstra utfordring.pdf",
      "fasit": "pdf/03-funksjoner/3.3 Polynomfunksjoner - Fasit.pdf"
    }
  },
  {
    "nr": "3.4",
    "kapittelMappe": "03-funksjoner",
    "mappe": "kapitler/03-funksjoner/3.4-rasjonale-funksjoner",
    "tittel": "Rasjonale funksjoner",
    "undertittel": "Finn asymptotene. Løs likninger og ulikheter med brøk.",
    "maal": "Finne asymptoter og hull i grafen til rasjonale funksjoner, og løse rasjonale likninger og ulikheter",
    "km": [
      9,
      11,
      4
    ],
    "ferdigheter": [
      "funksjoner/2",
      "polynomdivisjon/3"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "finne vertikal og horisontal asymptote til en brøk med $x$ i teller og nevner"
      },
      {
        "del": 1,
        "tekst": "bruke polynomdivisjon til å forklare asymptotene"
      },
      {
        "del": 1,
        "tekst": "se når en graf har et hull i stedet for en asymptote"
      },
      {
        "del": 2,
        "tekst": "løse likninger med brøk og kontrollere svaret mot vilkåret"
      },
      {
        "del": 2,
        "tekst": "løse ulikheter med brøk ved hjelp av fortegnslinje"
      },
      {
        "del": 2,
        "tekst": "forklare hvorfor vi ikke ganger ulikheter med et uttrykk med $x$"
      }
    ],
    "ordliste": [
      {
        "ord": "rasjonal funksjon",
        "forklaring": "En funksjon som er en brøk av to polynomer, for eksempel $f(x) = \\frac{2x+1}{x-1}$."
      },
      {
        "ord": "vertikal asymptote",
        "forklaring": "En loddrett linje $x = k$ som grafen nærmer seg uten å nå."
      },
      {
        "ord": "horisontal asymptote",
        "forklaring": "En vannrett linje $y = k$ som grafen nærmer seg når $x$ blir stor positiv eller stor negativ."
      },
      {
        "ord": "hull i grafen",
        "forklaring": "Et enkelt punkt som mangler i grafen. Tegnes som en åpen ring."
      },
      {
        "ord": "rasjonal likning",
        "forklaring": "En likning med $x$ i nevneren, for eksempel $\\frac{2x+1}{x-1} = 3$."
      },
      {
        "ord": "rasjonal ulikhet",
        "forklaring": "En ulikhet med $x$ i nevneren, for eksempel $\\frac{x+3}{x-2} \\le 1$."
      },
      {
        "ord": "vilkår",
        "forklaring": "Det som må gjelde for at uttrykket er definert. Nevneren er ikke 0."
      },
      {
        "ord": "fortegnslinje",
        "forklaring": "Figur som viser hvor et uttrykk er positivt (heltrukket) og negativt (stiplet)."
      }
    ],
    "vanligeFeil": [
      "«$f(x) = \\frac{x-3}{x+1}$ har vertikal asymptote $x = 3$» er feil. $x = 3$ gjør telleren 0 og er et nullpunkt. Asymptoten er $x = -1$.",
      "«Horisontal asymptote er $y = \\frac{b}{d}$» er feil. For $\\frac{5x+1}{x+2}$ er $y = 5$, ikke $\\frac{1}{2}$. Tallene foran $x$ avgjør: $y = \\frac{a}{c}$.",
      "«$\\frac{x^2-9}{x-3}$ har vertikal asymptote $x = 3$» er feil. Uttrykket forkortes til $x + 3$. Grafen har et hull i $(3, 6)$.",
      "Å gange en ulikhet med nevneren gjelder ikke generelt. «$\\frac{1}{x-3} < 1$ gir $1 < x - 3$, altså $x > 4$» glemmer $x = 0$: $\\frac{1}{-3} < 1$ er sant. Riktig svar er $x < 3$ eller $x > 4$.",
      "Å glemme kontrollen er feil. $\\frac{x}{x-3} = \\frac{3}{x-3}$ gir $x = 3$, men $x = 3$ er forbudt. Likningen har ingen løsning.",
      "Å ta med nevnerens nullpunkt er feil. $\\frac{x-1}{x+4} \\le 0$ har løsning $\\langle -4, 1]$, ikke $[-4, 1]$."
    ],
    "pdf": {
      "teori": "pdf/03-funksjoner/3.4 Rasjonale funksjoner - Teori og oppgaver.pdf",
      "utfordring": "pdf/03-funksjoner/3.4 Rasjonale funksjoner - Ekstra utfordring.pdf",
      "fasit": "pdf/03-funksjoner/3.4 Rasjonale funksjoner - Fasit.pdf"
    }
  },
  {
    "nr": "3.5",
    "kapittelMappe": "03-funksjoner",
    "mappe": "kapitler/03-funksjoner/3.5-eksponential-og-potensfunksjoner",
    "tittel": "Eksponential- og potensfunksjoner",
    "undertittel": "Faste faktorer gir vekst. Se forskjellen på $2^x$ og $x^2$.",
    "maal": "Bruke og tolke eksponentialfunksjoner og potensfunksjoner, og skille dem fra lineære funksjoner",
    "km": [
      9,
      7
    ],
    "ferdigheter": [
      "funksjoner/3"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "finne vekstfaktoren når veksten er oppgitt i prosent"
      },
      {
        "del": 1,
        "tekst": "tolke $a$ og $b$ i $f(x) = a \\cdot b^x$"
      },
      {
        "del": 2,
        "tekst": "finne en eksponentialfunksjon gjennom to punkter"
      },
      {
        "del": 2,
        "tekst": "forklare forskjellen på lineær og eksponentiell vekst"
      },
      {
        "del": 1,
        "tekst": "se forskjell på $2^x$ og $x^2$"
      },
      {
        "del": 2,
        "tekst": "si hva som skjer med $f(x) = a \\cdot x^b$ når $x$ dobles"
      },
      {
        "del": 2,
        "tekst": "avgjøre om en tabell er lineær, eksponentiell eller en potensfunksjon"
      },
      {
        "del": 2,
        "tekst": "forklare hvorfor $x^{\\tfrac12}$, $x$ og $x^2$ bytter rekkefølge ved $x = 1$"
      }
    ],
    "ordliste": [
      {
        "ord": "eksponential\\-funksjon",
        "forklaring": "En funksjon $f(x) = a \\cdot b^x$ med $a > 0$ og $b > 0$."
      },
      {
        "ord": "startverdi",
        "forklaring": "Tallet $a$. Det er verdien når $x = 0$, fordi $f(0) = a$."
      },
      {
        "ord": "vekstfaktor",
        "forklaring": "Tallet $b$. Verdien ganges med $b$ for hver gang $x$ øker med 1."
      },
      {
        "ord": "doblingstid",
        "forklaring": "Tiden det tar før verdien er doblet."
      },
      {
        "ord": "halveringstid",
        "forklaring": "Tiden det tar før verdien er halvert."
      },
      {
        "ord": "potensfunksjon",
        "forklaring": "En funksjon $f(x) = a \\cdot x^k$. Variabelen $x$ står i grunntallet."
      },
      {
        "ord": "eksponent",
        "forklaring": "Tallet $k$ i $x^k$. Det sier hvor mange ganger $x$ er faktor."
      },
      {
        "ord": "proporsjonal",
        "forklaring": "To størrelser der den ene dobles når den andre dobles: $y = a \\cdot x$."
      },
      {
        "ord": "modell",
        "forklaring": "En funksjon som beskriver en virkelig situasjon omtrent, ikke nøyaktig."
      }
    ],
    "vanligeFeil": [
      "«5 % vekst gir $b = 0{,}05$ eller $b = 1{,}5$» er feil. Riktig er $b = 1 + \\frac{5}{100} = 1{,}05$.",
      "«20 % nedgang gir $b = 0{,}2$» er feil. Riktig er $b = 1 - \\frac{20}{100} = 0{,}8$.",
      "«5 % per år i 10 år er 50 %» er feil. Det blir $1{,}05^{10} \\approx 1{,}63$, altså omtrent 63 % vekst.",
      "$a \\cdot b^x = (ab)^x$ gjelder ikke generelt. For $2 \\cdot 5^x$ og $x = 2$ er $2 \\cdot 5^2 = 50$, men $(2 \\cdot 5)^2 = 100$.",
      "$2^x$ og $x^2$ er ikke samme funksjon. For $x = 3$ er $2^3 = 8$ og $3^2 = 9$. I $2^x$ er $x$ eksponent, i $x^2$ er $x$ grunntall.",
      "$x^{\\tfrac12} = \\frac{x}{2}$ gjelder ikke generelt. Det er kvadratroten, og for $x = 9$ er $9^{\\tfrac12} = 3$, men $\\frac{9}{2} = 4{,}5$."
    ],
    "pdf": {
      "teori": "pdf/03-funksjoner/3.5 Eksponential- og potensfunksjoner - Teori og oppgaver.pdf",
      "utfordring": "pdf/03-funksjoner/3.5 Eksponential- og potensfunksjoner - Ekstra utfordring.pdf",
      "fasit": "pdf/03-funksjoner/3.5 Eksponential- og potensfunksjoner - Fasit.pdf"
    }
  },
  {
    "nr": "3.6",
    "kapittelMappe": "03-funksjoner",
    "mappe": "kapitler/03-funksjoner/3.6-modellering",
    "tittel": "Modellering",
    "undertittel": "Fra tall til modell. Og hvor langt kan vi stole på den?",
    "maal": "Lage modeller med regresjon, tolke dem og vurdere om de gir mening",
    "km": [
      7,
      8,
      3
    ],
    "ferdigheter": [
      "modellering/1",
      "modellering/2",
      "modellering/3"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "velge modelltype ut fra en tabell og situasjonen"
      },
      {
        "del": 1,
        "tekst": "bruke regresjon i et digitalt verktøy"
      },
      {
        "del": 2,
        "tekst": "tolke konstantene i en modell med enhet"
      },
      {
        "del": 2,
        "tekst": "forklare hvorfor $x$ bør være «år etter» og ikke årstallet"
      },
      {
        "del": 1,
        "tekst": "si hvor en modell gir mening (gyldighetsområde)"
      },
      {
        "del": 2,
        "tekst": "hente ut tall fra en kort tekst og vurdere en påstand"
      },
      {
        "del": 2,
        "tekst": "forklare hvorfor høy forklaringsgrad ikke er nok"
      },
      {
        "del": 2,
        "tekst": "skrive «ifølge modellen» og nevne forbehold"
      }
    ],
    "ordliste": [
      {
        "ord": "modell",
        "forklaring": "En funksjon som beskriver en situasjon omtrentlig."
      },
      {
        "ord": "regresjon",
        "forklaring": "Å la et digitalt verktøy finne kurven av valgt type som ligger nærmest punktene."
      },
      {
        "ord": "variabel",
        "forklaring": "En størrelse som kan endre seg, for eksempel tid $x$ og antall $y$."
      },
      {
        "ord": "modelltype",
        "forklaring": "Lineær, eksponentiell, potens eller andregrad."
      },
      {
        "ord": "gyldighetsområde",
        "forklaring": "De verdiene av $x$ der modellen gir mening."
      },
      {
        "ord": "prognose",
        "forklaring": "Et anslag om fremtiden regnet ut med en modell."
      },
      {
        "ord": "forklaringsgrad",
        "forklaring": "Tallet $R^2$ mellom 0 og 1. Nær 1 betyr at kurven ligger tett inntil punktene."
      },
      {
        "ord": "vurdere",
        "forklaring": "Å sjekke om modellen og svarene gir mening i situasjonen."
      }
    ],
    "vanligeFeil": [
      "«Bruk årstallet som $x$» gir store, meningsløse konstanter, som $-33 958$ i eksempel 2. Bruk år etter startåret.",
      "«$b = 1{,}44$ betyr 1,44 brukere» er feil. Riktig: antallet ganges med $1{,}44$ per måned. Skriv alltid enhet.",
      "«Alt som øker, er eksponentielt» gjelder ikke generelt. Tabellen $4, 7, 10, 13$ øker, men med like store tillegg ($+3$). Den er lineær.",
      "«Modellen viser at det blir 69 000 besøkende» er for sterkt. Skriv «ifølge modellen» og si hva som må være sant.",
      "«$R^2 = 1$, så modellen er riktig» gjelder ikke generelt. En rett linje gjennom to punkter med ulik $y$ har alltid $R^2 = 1$, men to punkter sier lite.",
      "«$N(x) = -3x + 45$ gir $N(20) = -15$ brukere» er en modell brukt utenfor gyldighetsområdet. Antall kan ikke være negativt."
    ],
    "pdf": {
      "teori": "pdf/03-funksjoner/3.6 Modellering - Teori og oppgaver.pdf",
      "utfordring": "pdf/03-funksjoner/3.6 Modellering - Ekstra utfordring.pdf",
      "fasit": "pdf/03-funksjoner/3.6 Modellering - Fasit.pdf"
    }
  },
  {
    "nr": "4.1",
    "kapittelMappe": "04-derivasjon",
    "mappe": "kapitler/04-derivasjon/4.1-vekstfart",
    "tittel": "Gjennomsnittlig og momentan vekstfart",
    "undertittel": "Hvor fort endrer det seg? Fra to punkt til ett.",
    "maal": "Regne ut og tolke gjennomsnittlig vekstfart og anslå momentan vekstfart",
    "km": [
      10
    ],
    "ferdigheter": [
      "derivasjon/1"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "regne ut gjennomsnittlig vekstfart fra formel, tabell og graf"
      },
      {
        "del": 1,
        "tekst": "tolke svaret med riktig enhet"
      },
      {
        "del": 1,
        "tekst": "forklare at gjennomsnittlig vekstfart er stigningstallet til en sekant"
      },
      {
        "del": 2,
        "tekst": "forklare hva momentan vekstfart er, og se forskjell på den og gjennomsnittlig vekstfart"
      },
      {
        "del": 2,
        "tekst": "anslå momentan vekstfart ved å regne på stadig mindre intervaller"
      },
      {
        "del": 2,
        "tekst": "lese av stigningstallet til en tangent og vurdere hvor nøyaktig avlesningen er"
      }
    ],
    "ordliste": [
      {
        "ord": "vekstfart",
        "forklaring": "Hvor fort en størrelse endrer seg, målt per enhet på $x$-aksen."
      },
      {
        "ord": "gjennomsnittlig vekstfart",
        "forklaring": "Hvor mye $f(x)$ endrer seg i snitt per enhet $x$ på et intervall."
      },
      {
        "ord": "sekant",
        "forklaring": "En rett linje gjennom to punkt på en graf."
      },
      {
        "ord": "intervall",
        "forklaring": "Alle tall mellom to grenser, for eksempel $[a, b]$."
      },
      {
        "ord": "momentan vekstfart",
        "forklaring": "Vekstfarten i ett bestemt punkt, altså akkurat der."
      },
      {
        "ord": "tangent",
        "forklaring": "En rett linje som så vidt berører grafen i ett punkt."
      },
      {
        "ord": "tilnærming",
        "forklaring": "Et tall som er nær det riktige tallet, men ikke helt likt."
      },
      {
        "ord": "nærme seg",
        "forklaring": "Komme stadig nærmere et bestemt tall uten å trenge å bli lik det."
      }
    ],
    "vanligeFeil": [
      "$\\dfrac{f(a) + f(b)}{2}$ er feil. Det er gjennomsnittet av to funksjonsverdier. For $f(x) = x^2 - 2x$ på $[1, 4]$ gir det $3,5$, men riktig vekstfart er $3$.",
      "$\\dfrac{f(a) - f(b)}{b - a}$ er feil. Teller og nevner må regnes i samme retning. Her får vi $-3$ i stedet for $3$.",
      "Svaret «$3$» uten enhet er ikke ferdig. I en kontekst skriver du enheten, for eksempel $1,5\\ {}^\\circ$C per time. Ikke «timer per $^\\circ$C».",
      "Gjennomsnittlig vekstfart $0$ betyr ikke at $f$ er konstant. Moteksempel: $f(x) = x^2$ på $[-2, 2]$ gir $0$, men $f(0) = 0$ og $f(2) = 4$.",
      "Momentan vekstfart er ikke funksjonsverdien. For $f(x) = x^2$ er $f(3) = 9$, men vekstfarten i $x = 3$ er $6$. $f(3)$ sier hvor høyt grafen er. Vekstfarten sier hvor bratt den er.",
      "At sekanten med $h = 1$ gir den momentane vekstfarten, gjelder ikke generelt. For en rett linje stemmer det alltid. Moteksempel: for $f(x) = x^2$ i $x = 3$ gir $h = 1$ tallet $7$, ikke $6$."
    ],
    "pdf": {
      "teori": "pdf/04-derivasjon/4.1 Gjennomsnittlig og momentan vekstfart - Teori og oppgaver.pdf",
      "utfordring": "pdf/04-derivasjon/4.1 Gjennomsnittlig og momentan vekstfart - Ekstra utfordring.pdf",
      "fasit": "pdf/04-derivasjon/4.1 Gjennomsnittlig og momentan vekstfart - Fasit.pdf"
    }
  },
  {
    "nr": "4.2",
    "kapittelMappe": "04-derivasjon",
    "mappe": "kapitler/04-derivasjon/4.2-den-deriverte",
    "tittel": "Den deriverte",
    "undertittel": "Fra tabell med mindre og mindre $h$ til en eksakt verdi.",
    "maal": "Gjøre rede for den deriverte og utlede de første derivasjonsreglene fra definisjonen",
    "km": [
      10,
      2
    ],
    "ferdigheter": [
      "derivasjon/2"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "forklare hva en grenseverdi er, og hvorfor vi ikke kan sette $h = 0$ med en gang"
      },
      {
        "del": 1,
        "tekst": "regne ut $f'(a)$ og $f'(x)$ fra definisjonen"
      },
      {
        "del": 1,
        "tekst": "forklare forskjellen på $f(a)$ og $f'(a)$"
      },
      {
        "del": 2,
        "tekst": "utlede at $(x^2)' = 2x$ og $(x^3)' = 3x^2$ fra definisjonen"
      },
      {
        "del": 2,
        "tekst": "forklare hvorfor $(f + g)' = f' + g'$"
      },
      {
        "del": 2,
        "tekst": "bruke mønsteret $(x^n)' = nx^{n-1}$ og si hva som ikke er bevist"
      }
    ],
    "ordliste": [
      {
        "ord": "grenseverdi",
        "forklaring": "Tallet et uttrykk kommer så nær vi vil når $h$ er nær nok 0. Skrives $\\lim_{h \\to 0}$."
      },
      {
        "ord": "den deriverte",
        "forklaring": "Grenseverdien av sekantenes stigningstall. Den er vekstfarten i ett punkt."
      },
      {
        "ord": "derivere",
        "forklaring": "Finne den deriverte til en funksjon."
      },
      {
        "ord": "definisjon",
        "forklaring": "En presis forklaring av hva et begrep betyr. Alt annet bygger på den."
      },
      {
        "ord": "tangent",
        "forklaring": "En rett linje som så vidt berører grafen i ett punkt. Stigningstallet er $f'(a)$."
      },
      {
        "ord": "derivasjonsregel",
        "forklaring": "En regel som gir den deriverte uten at vi må regne fra definisjonen hver gang."
      },
      {
        "ord": "utlede",
        "forklaring": "Vise hvor en regel kommer fra, steg for steg fra noe vi allerede vet."
      },
      {
        "ord": "mønster",
        "forklaring": "Noe som gjentar seg, slik at vi kan gjette hva som skjer videre."
      },
      {
        "ord": "bevis",
        "forklaring": "En begrunnelse som viser at noe stemmer i alle tilfeller, ikke bare i noen."
      }
    ],
    "vanligeFeil": [
      "Å sette $h = 0$ først og svare $0$ er feil. Du får $\\frac{0}{0}$, som ikke er 0. Forenkle og forkort $h$ først.",
      "$(x + h)^2 = x^2 + h^2$ er feil. Riktig er $x^2 + 2xh + h^2$. Med $x = 2$ og $h = 1$ får vi $9$, ikke $5$.",
      "Å blande $f(a)$ og $f'(a)$ er feil. For $f(x) = x^2 - 4x$ er $f(1) = -3$ (høyden), men $f'(1) = -2$ (stigningstallet).",
      "Å la $h$ stå igjen i svaret er feil. For $f(x) = x^2$ i $x = 2$ er kvotienten $4 + h$, men $f'(2) = 4$.",
      "$(x + h)^3 = x^3 + h^3$ er feil. Med $x = 1$ og $h = 1$ får vi $8$, ikke $2$. Det mangler leddene $3x^2h + 3xh^2$.",
      "$(x^4)' = 4x^4$ er feil. Eksponenten minker med én: $(x^4)' = 4x^3$."
    ],
    "pdf": {
      "teori": "pdf/04-derivasjon/4.2 Den deriverte - Teori og oppgaver.pdf",
      "utfordring": "pdf/04-derivasjon/4.2 Den deriverte - Ekstra utfordring.pdf",
      "fasit": "pdf/04-derivasjon/4.2 Den deriverte - Fasit.pdf"
    }
  },
  {
    "nr": "4.3",
    "kapittelMappe": "04-derivasjon",
    "mappe": "kapitler/04-derivasjon/4.3-derivasjonsregler",
    "tittel": "Derivasjonsregler for polynom",
    "undertittel": "Deriver raskt. Finn tangenten.",
    "maal": "Derivere polynomer, tolke den deriverte i kontekst og finne tangentlikninger",
    "km": [
      10
    ],
    "ferdigheter": [
      "derivasjon/2"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "derivere polynomer med reglene, også etter å ha gangt ut eller forkortet"
      },
      {
        "del": 1,
        "tekst": "regne ut $f'(a)$ og tolke tallet som stigningstall og fart"
      },
      {
        "del": 1,
        "tekst": "forklare hvorfor vi ikke deriverer et produkt faktor for faktor"
      },
      {
        "del": 2,
        "tekst": "finne tangentlikningen i et punkt på formen $y = mx + c$"
      },
      {
        "del": 2,
        "tekst": "finne punkter der tangenten har et gitt stigningstall"
      },
      {
        "del": 2,
        "tekst": "forklare hvorfor tangentlikningen bruker tallet $f'(a)$"
      }
    ],
    "ordliste": [
      {
        "ord": "derivasjonsregel",
        "forklaring": "En regel som gir den deriverte uten å gå via grenseverdi."
      },
      {
        "ord": "polynom",
        "forklaring": "En sum av ledd på formen $ax^n$, for eksempel $2x^3 - 5x + 4$."
      },
      {
        "ord": "fart",
        "forklaring": "Hvor fort posisjonen endrer seg. Farten er den deriverte av strekningen."
      },
      {
        "ord": "momentan vekstfart",
        "forklaring": "Vekstfarten i ett bestemt punkt. Det er $f'(a)$."
      },
      {
        "ord": "tangentlikning",
        "forklaring": "Likningen $y = mx + c$ til tangenten i et punkt på grafen."
      },
      {
        "ord": "ettpunktsformelen",
        "forklaring": "Likningen $y - y_1 = m(x - x_1)$ for en linje med stigningstall $m$ gjennom $(x_1, y_1)$."
      },
      {
        "ord": "parallell",
        "forklaring": "To linjer er parallelle hvis de har samme stigningstall."
      },
      {
        "ord": "vannrett tangent",
        "forklaring": "En tangent med stigningstall $0$. Den har likningen $y = $ et tall."
      }
    ],
    "vanligeFeil": [
      "$(x^3)' = 3x^3$ eller $3x^4$ er feil. Eksponenten ganges ned og blir én mindre: $(x^3)' = 3x^2$.",
      "$(5)' = 5$ og $(5x)' = 5x$ er feil. En konstant gir $0$, og $(5x)' = 5$.",
      "Den deriverte av et produkt er ikke produktet av de deriverte. Det gjelder ikke generelt: $(x^2\\cdot x)' = (x^3)' = 3x^2$, men $(x^2)'\\cdot(x)' = 2x\\cdot 1 = 2x$.",
      "$s'(3)$ er ikke strekningen etter 3 sekunder. Strekningen er $s(3)$. Tallet $s'(3)$ er farten etter 3 sekunder.",
      "$y - f(a) = f'(x)(x - a)$ er feil. Stigningstallet må være tallet $f'(a)$. Med $f'(x) = 2x - 3$ får du en parabel, ikke en linje.",
      "Å bruke $f(a)$ som stigningstall er feil. For $f(x) = x^2 - 3x$ i $x = 1$ er $f(1) = -2$, men stigningstallet er $f'(1) = -1$."
    ],
    "pdf": {
      "teori": "pdf/04-derivasjon/4.3 Derivasjonsregler for polynom - Teori og oppgaver.pdf",
      "utfordring": "pdf/04-derivasjon/4.3 Derivasjonsregler for polynom - Ekstra utfordring.pdf",
      "fasit": "pdf/04-derivasjon/4.3 Derivasjonsregler for polynom - Fasit.pdf"
    }
  },
  {
    "nr": "4.4",
    "kapittelMappe": "04-derivasjon",
    "mappe": "kapitler/04-derivasjon/4.4-drofting",
    "tittel": "Drøfting av funksjoner",
    "undertittel": "Les grafen av den deriverte. Finn størst og minst.",
    "maal": "Drøfte polynomfunksjoner med fortegnslinje for den deriverte, og finne største og minste verdi i praktiske problemer",
    "km": [
      11,
      10
    ],
    "ferdigheter": [
      "derivasjon/3"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "lage fortegnslinje for $f'$ og lese av hvor $f$ er voksende og avtagende"
      },
      {
        "del": 1,
        "tekst": "finne topp-, bunn- og terrassepunkter og oppgi dem som koordinater"
      },
      {
        "del": 1,
        "tekst": "forklare hvorfor $f'(x) = 0$ ikke alltid gir et topp- eller bunnpunkt"
      },
      {
        "del": 1,
        "tekst": "drøfte et polynom, med nullpunkter fra polynomdivisjon, og skissere grafen"
      },
      {
        "del": 2,
        "tekst": "finne største og minste verdi på et lukket intervall"
      },
      {
        "del": 2,
        "tekst": "løse optimeringsoppgaver i fire steg"
      },
      {
        "del": 2,
        "tekst": "svare med en hel setning og enhet"
      },
      {
        "del": 2,
        "tekst": "forklare hvorfor endepunktene må sjekkes"
      }
    ],
    "ordliste": [
      {
        "ord": "voksende",
        "forklaring": "$f$ er voksende på et intervall når grafen stiger fra venstre mot høyre."
      },
      {
        "ord": "avtagende",
        "forklaring": "$f$ er avtagende på et intervall når grafen synker fra venstre mot høyre."
      },
      {
        "ord": "ekstremalpunkt",
        "forklaring": "Et topp- eller bunnpunkt. Oppgis som koordinater $(x, f(x))$."
      },
      {
        "ord": "terrassepunkt",
        "forklaring": "Et punkt med $f'(a) = 0$ der $f'$ ikke skifter fortegn. Grafen flater ut og fortsetter samme vei."
      },
      {
        "ord": "drøfte",
        "forklaring": "Finne ut hvordan en funksjon oppfører seg: nullpunkter, voksende og avtagende, ekstremalpunkter."
      },
      {
        "ord": "største verdi",
        "forklaring": "Det høyeste $y$-tallet grafen har på intervallet."
      },
      {
        "ord": "minste verdi",
        "forklaring": "Det laveste $y$-tallet grafen har på intervallet."
      },
      {
        "ord": "endepunkt",
        "forklaring": "Intervallets ytterpunkter. På $[a, b]$ er $a$ og $b$ endepunkter."
      },
      {
        "ord": "optimering",
        "forklaring": "Å finne den beste verdien, for eksempel størst volum eller minst kostnad."
      }
    ],
    "vanligeFeil": [
      "«$f'(a) = 0$ gir alltid topp eller bunn» gjelder ikke generelt. For $g(x) = x^3 - 6x^2 + 12x$ er $g'(2) = 0$, men $g'$ er positiv på begge sider, så det er et terrassepunkt.",
      "Fortegnslinje for $f$ i stedet for $f'$ er feil. Fortegnene til $f'(x) = 3x(x-2)$ gir $+, -, +$. Det sier hvilken vei $f$ går, ikke om $f$ er positiv.",
      "«Toppunktet er $x = 0$» er ikke ferdig. Et punkt har to koordinater: $(0, f(0)) = (0, 0)$ for $f(x) = x^3 - 3x^2$.",
      "Å sette $x$-verdien inn i $f'$ for å finne $y$ er feil. Bruk $f$: $y = f(2)$, ikke $f'(2)$.",
      "«Største verdi er alltid i et toppunkt» gjelder ikke generelt. Et toppunkt er bare lokalt størst. Grafen i boksen over har toppunkt $(1, 4)$, men største verdi $20$ på $[0, 5]$.",
      "Å glemme endepunktene er feil. For $f(x) = x^2$ på $[1, 3]$ gir $f'(x) = 0$ bare $x = 0$, utenfor intervallet. Største verdi $f(3) = 9$ finnes bare ved å sjekke endepunktet."
    ],
    "pdf": {
      "teori": "pdf/04-derivasjon/4.4 Drøfting av funksjoner - Teori og oppgaver.pdf",
      "utfordring": "pdf/04-derivasjon/4.4 Drøfting av funksjoner - Ekstra utfordring.pdf",
      "fasit": "pdf/04-derivasjon/4.4 Drøfting av funksjoner - Fasit.pdf"
    }
  },
  {
    "nr": "5.1",
    "kapittelMappe": "05-trigonometri",
    "mappe": "kapitler/05-trigonometri/5.1-sinus-cosinus-tangens",
    "tittel": "Sinus, cosinus og tangens",
    "undertittel": "Forholdet mellom sidene i en rettvinklet trekant, og videre til stumpe vinkler.",
    "maal": "Bruke sinus, cosinus og tangens til å finne sider og vinkler, og regne med eksakte verdier og enhetssirkelen",
    "km": [
      12
    ],
    "ferdigheter": [
      "trigonometri/1"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "skrive definisjonene av sinus, cosinus og tangens ut fra sidene i en rettvinklet trekant"
      },
      {
        "del": 1,
        "tekst": "forklare hvorfor forholdene bare avhenger av vinkelen"
      },
      {
        "del": 1,
        "tekst": "finne sider og vinkler med kalkulator"
      },
      {
        "del": 2,
        "tekst": "bruke eksakte verdier for $30^\\circ$, $45^\\circ$ og $60^\\circ$"
      },
      {
        "del": 2,
        "tekst": "forklare enhetssirkelen og finne sinus og cosinus til stumpe vinkler"
      },
      {
        "del": 2,
        "tekst": "finne begge vinklene mellom $0^\\circ$ og $180^\\circ$ når sinus er gitt"
      }
    ],
    "ordliste": [
      {
        "ord": "hypotenus",
        "forklaring": "Den lengste siden i en rettvinklet trekant. Den ligger rett overfor den rette vinkelen."
      },
      {
        "ord": "motstående katet",
        "forklaring": "Kateten som ligger rett overfor vinkelen $v$."
      },
      {
        "ord": "hosliggende katet",
        "forklaring": "Kateten som ligger inntil vinkelen $v$ (ved siden av den)."
      },
      {
        "ord": "sinus, cosinus, tangens",
        "forklaring": "Tre forhold mellom sidene i en rettvinklet trekant. De skrives $\\sin v$, $\\cos v$ og $\\tan v$."
      },
      {
        "ord": "eksakt verdi",
        "forklaring": "Svaret skrevet med rottegn og brøk, uten avrunding. For eksempel $\\frac{\\sqrt2}{2}$."
      },
      {
        "ord": "enhetssirkel",
        "forklaring": "Sirkelen med sentrum i origo og radius 1."
      },
      {
        "ord": "spiss vinkel",
        "forklaring": "En vinkel mellom $0^\\circ$ og $90^\\circ$."
      },
      {
        "ord": "stump vinkel",
        "forklaring": "En vinkel mellom $90^\\circ$ og $180^\\circ$."
      }
    ],
    "vanligeFeil": [
      "$\\cos v = \\frac{\\text{hypotenus}}{\\text{hosliggende}}$ er feil. Hypotenusen står alltid nederst for $\\sin v$ og $\\cos v$: $\\cos v = \\frac{\\text{hosliggende}}{\\text{hypotenus}}$.",
      "Kalkulatoren står i RAD. Da gir $\\sin 30$ svaret $-0,988$ og ikke $0,5$. Sjekk at det står DEG.",
      "$\\sin^{-1} x = \\frac{1}{\\sin x}$ er feil. $\\sin^{-1}$ finner vinkelen: $\\sin^{-1}(0,5) = 30^\\circ$, mens $\\frac{1}{\\sin 30^\\circ} = 2$.",
      "Definisjonene gjelder ikke generelt uten rett vinkel. I en trekant med sidene $3$, $4$, $6$ er $v \\approx 36,3^\\circ$ overfor siden $4$. Da er $\\sin v \\approx 0,59$, men $\\frac{4}{6} \\approx 0,67$.",
      "$\\sin(2v) = 2\\sin v$ gjelder ikke generelt. For $v = 30^\\circ$ er $\\sin 60^\\circ = \\frac{\\sqrt3}{2}$, men $2 \\sin 30^\\circ = 1$.",
      "$\\sin v = 0,5$ har bare løsningen $30^\\circ$ er feil. Mellom $0^\\circ$ og $180^\\circ$ er både $30^\\circ$ og $150^\\circ$ løsninger."
    ],
    "pdf": {
      "teori": "pdf/05-trigonometri/5.1 Sinus, cosinus og tangens - Teori og oppgaver.pdf",
      "utfordring": "pdf/05-trigonometri/5.1 Sinus, cosinus og tangens - Ekstra utfordring.pdf",
      "fasit": "pdf/05-trigonometri/5.1 Sinus, cosinus og tangens - Fasit.pdf"
    }
  },
  {
    "nr": "5.2",
    "kapittelMappe": "05-trigonometri",
    "mappe": "kapitler/05-trigonometri/5.2-arealsetningen",
    "tittel": "Arealsetningen",
    "undertittel": "Areal av en vilkårlig trekant ut fra to sider og vinkelen mellom dem.",
    "maal": "Begrunne og bruke arealsetningen til å finne areal, sider og vinkler i trekanter",
    "km": [
      13,
      12
    ],
    "ferdigheter": [
      "trigonometri/2"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "finne arealet av en trekant når to sider og vinkelen mellom dem er gitt"
      },
      {
        "del": 1,
        "tekst": "begrunne arealsetningen for både spisse og stumpe vinkler"
      },
      {
        "del": 1,
        "tekst": "bruke arealsetningen også når vinkelen er $90^\\circ$ eller større"
      },
      {
        "del": 2,
        "tekst": "finne en side når arealet og de andre målene er kjent"
      },
      {
        "del": 2,
        "tekst": "finne begge mulige vinkler når arealet er kjent"
      },
      {
        "del": 2,
        "tekst": "finne arealet av en firkant ved å dele den i trekanter"
      }
    ],
    "ordliste": [
      {
        "ord": "arealsetningen",
        "forklaring": "Formelen $T = \\frac12 ab\\sin C$ for arealet av en trekant."
      },
      {
        "ord": "høyde",
        "forklaring": "Det vinkelrette linjestykket fra et hjørne ned til den motstående siden, eller til forlengelsen av den."
      },
      {
        "ord": "spiss vinkel",
        "forklaring": "En vinkel mellom $0^\\circ$ og $90^\\circ$."
      },
      {
        "ord": "stump vinkel",
        "forklaring": "En vinkel mellom $90^\\circ$ og $180^\\circ$."
      },
      {
        "ord": "mellomliggende vinkel",
        "forklaring": "Vinkelen mellom to gitte sider. I arealsetningen er det $C$ mellom $a$ og $b$."
      },
      {
        "ord": "to løsninger",
        "forklaring": "Likningen $\\sin v = k$ har to løsninger mellom $0^\\circ$ og $180^\\circ$ når $0 < k < 1$: en spiss og en stump."
      },
      {
        "ord": "supplementvinkel",
        "forklaring": "Vinkelen $180^\\circ - v$. Den har samme sinus som $v$."
      }
    ],
    "vanligeFeil": [
      "$T = \\frac12 ab\\sin A$ gjelder ikke generelt. Vinkelen må ligge mellom de to sidene: $\\frac12 ab\\sin C$, $\\frac12 bc\\sin A$ eller $\\frac12 ac\\sin B$. Formelen med $A$ gir bare riktig svar i spesialtilfeller, for eksempel når $a = c$.",
      "$T = ab\\sin C$ er feil. Du glemmer $\\frac12$. Rett vinkel gir $T = \\frac12 ab$, ikke $ab$.",
      "«Formelen gjelder bare for spisse vinkler» er feil. For stump $C$ er $\\sin C = \\sin(180^\\circ - C)$, og beviset over virker like godt.",
      "$\\sin C = \\frac12$ gir bare $C = 30^\\circ$ er feil. Også $C = 150^\\circ$ har sinus $\\frac12$, og kan gi en trekant med samme areal.",
      "$\\sin C = \\frac{T}{ab}$ er feil. Det mangler en faktor 2: fra $T = \\frac12 ab\\sin C$ får vi $\\sin C = \\frac{2T}{ab}$.",
      "«Det finnes alltid to vinkler» gjelder ikke generelt. Er $\\sin C = 1$, finnes bare $90^\\circ$. Er $\\frac{2T}{ab} > 1$, finnes ingen trekant."
    ],
    "pdf": {
      "teori": "pdf/05-trigonometri/5.2 Arealsetningen - Teori og oppgaver.pdf",
      "utfordring": "pdf/05-trigonometri/5.2 Arealsetningen - Ekstra utfordring.pdf",
      "fasit": "pdf/05-trigonometri/5.2 Arealsetningen - Fasit.pdf"
    }
  },
  {
    "nr": "5.3",
    "kapittelMappe": "05-trigonometri",
    "mappe": "kapitler/05-trigonometri/5.3-sinussetningen",
    "tittel": "Sinussetningen",
    "undertittel": "Finn sider og vinkler i vilkårlige trekanter, og se når det finnes to løsninger.",
    "maal": "Begrunne og bruke sinussetningen, også når to trekanter passer med opplysningene",
    "km": [
      13,
      12
    ],
    "ferdigheter": [
      "trigonometri/2"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "forklare hvorfor $\\frac{\\sin A}{a} = \\frac{\\sin B}{b} = \\frac{\\sin C}{c}$ ut fra arealsetningen"
      },
      {
        "del": 1,
        "tekst": "finne tredje vinkel med vinkelsummen"
      },
      {
        "del": 1,
        "tekst": "finne ukjente sider når to vinkler og én side er kjent"
      },
      {
        "del": 2,
        "tekst": "finne vinkel $B$ når to sider og en vinkel som ikke ligger mellom dem er kjent"
      },
      {
        "del": 2,
        "tekst": "avgjøre om det finnes ingen, én eller to trekanter, og sjekke vinkelsummen"
      },
      {
        "del": 2,
        "tekst": "forklare det tvetydige tilfellet med en svingarm"
      }
    ],
    "ordliste": [
      {
        "ord": "sinussetningen",
        "forklaring": "Sammenhengen $\\frac{\\sin A}{a} = \\frac{\\sin B}{b} = \\frac{\\sin C}{c}$ i en trekant."
      },
      {
        "ord": "motstående side",
        "forklaring": "Siden som ligger rett overfor en vinkel. Side $a$ er motstående til vinkel $A$."
      },
      {
        "ord": "vinkelsum",
        "forklaring": "Summen av de tre vinklene i en trekant. Den er alltid $180^\\circ$."
      },
      {
        "ord": "SSV",
        "forklaring": "To sider og en vinkel som ikke ligger mellom dem. Vi kjenner for eksempel $A$, $a$ og $b$."
      },
      {
        "ord": "tvetydig",
        "forklaring": "Kan tolkes på to måter. Her: opplysningene passer med to ulike trekanter."
      },
      {
        "ord": "svingarm",
        "forklaring": "Siden $a$ tenkt som en arm som festes i $C$ og svinger ned mot grunnlinja."
      }
    ],
    "vanligeFeil": [
      "$\\frac{\\sin A}{b} = \\frac{\\sin B}{a}$ er feil. Vinkelen må stå sammen med siden overfor: $\\frac{\\sin A}{a} = \\frac{\\sin B}{b}$.",
      "$C = 90^\\circ - A - B$ er feil. Vinkelsummen er $180^\\circ$, så $C = 180^\\circ - A - B$.",
      "Sinussetningen trenger et kjent par av vinkel og motstående side. Er bare de tre sidene kjent, har vi ikke noe slikt par. Da trengs cosinussetningen (5.4).",
      "Å regne ut bare $B = \\sin^{-1}(k)$ er feil når $a < b$. Kalkulatoren gir bare den spisse vinkelen. Den stumpe er $180^\\circ - B$.",
      "Å godta begge vinklene uten å sjekke er feil. Er $a \\ge b$, blir $A + (180^\\circ - B) \\ge 180^\\circ$, og da finnes bare én trekant.",
      "$\\sin B > 1$ betyr ikke at du har regnet feil. Det betyr at det ikke finnes noen trekant."
    ],
    "pdf": {
      "teori": "pdf/05-trigonometri/5.3 Sinussetningen - Teori og oppgaver.pdf",
      "utfordring": "pdf/05-trigonometri/5.3 Sinussetningen - Ekstra utfordring.pdf",
      "fasit": "pdf/05-trigonometri/5.3 Sinussetningen - Fasit.pdf"
    }
  },
  {
    "nr": "5.4",
    "kapittelMappe": "05-trigonometri",
    "mappe": "kapitler/05-trigonometri/5.4-cosinussetningen",
    "tittel": "Cosinussetningen",
    "undertittel": "Finn sider og vinkler når sinussetningen ikke holder. Velg riktig setning.",
    "maal": "Begrunne og bruke cosinussetningen, og velge riktig setning for en trekant",
    "km": [
      13,
      12
    ],
    "ferdigheter": [
      "trigonometri/2"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "finne den tredje siden når to sider og vinkelen mellom dem er gitt"
      },
      {
        "del": 1,
        "tekst": "finne en vinkel når alle tre sidene er gitt"
      },
      {
        "del": 1,
        "tekst": "begrunne cosinussetningen for både spisse og stumpe vinkler"
      },
      {
        "del": 2,
        "tekst": "velge mellom sinussetningen og cosinussetningen ut fra det som er kjent"
      },
      {
        "del": 2,
        "tekst": "løse SSV-tilfellet med cosinussetningen og en andregradslikning"
      },
      {
        "del": 2,
        "tekst": "kontrollere svaret med vinkelsum og største side mot største vinkel"
      }
    ],
    "ordliste": [
      {
        "ord": "cosinussetningen",
        "forklaring": "Formelen $a^2 = b^2 + c^2 - 2bc\\cos A$ for en vilkårlig trekant."
      },
      {
        "ord": "generalisering",
        "forklaring": "En regel som inneholder en kjent regel som spesialtilfelle. Pytagoras er et spesialtilfelle av cosinussetningen."
      },
      {
        "ord": "mellomliggende vinkel",
        "forklaring": "Vinkelen som ligger mellom to kjente sider. I formelen over ligger $A$ mellom $b$ og $c$."
      },
      {
        "ord": "SSS",
        "forklaring": "Tre sider er kjent."
      },
      {
        "ord": "SVS",
        "forklaring": "To sider og vinkelen mellom dem er kjent."
      },
      {
        "ord": "SVV",
        "forklaring": "En side og to vinkler er kjent."
      },
      {
        "ord": "SSV",
        "forklaring": "To sider og en vinkel som ikke ligger mellom dem er kjent."
      },
      {
        "ord": "strategi",
        "forklaring": "En fast rekkefølge å løse oppgaven i: tegn, velg, regn, kontroller."
      }
    ],
    "vanligeFeil": [
      "$a^2 = (b^2 + c^2 - 2bc)\\cos A$ er feil. Cosinus står bare i siste ledd: $a^2 = b^2 + c^2 - 2bc\\cos A$.",
      "Å svare $a^2 = 49$ som lengde er feil. Ta kvadratroten til slutt: $a = 7$.",
      "For stump $A$ er $\\cos A < 0$. Da blir $-2bc\\cos A$ positivt. For $A = 120^\\circ$ er $a^2 = b^2 + c^2 + bc$, ikke $b^2 + c^2 - bc$.",
      "«Cosinussetningen gjelder bare for spisse vinkler» er feil. Beviset over viser den også for stump $A$, og for $A = 90^\\circ$ gir den Pytagoras.",
      "Å sette opp $\\frac{\\sin A}{a} = \\frac{\\sin B}{b}$ når du bare kjenner tre sider, fører ikke frem. Begge vinklene er ukjente. Start med cosinussetningen.",
      "Å godta en negativ løsning for $c$ er feil. En lengde er positiv, og en negativ rot gir ingen trekant."
    ],
    "pdf": {
      "teori": "pdf/05-trigonometri/5.4 Cosinussetningen - Teori og oppgaver.pdf",
      "utfordring": "pdf/05-trigonometri/5.4 Cosinussetningen - Ekstra utfordring.pdf",
      "fasit": "pdf/05-trigonometri/5.4 Cosinussetningen - Fasit.pdf"
    }
  },
  {
    "nr": "5.5",
    "kapittelMappe": "05-trigonometri",
    "mappe": "kapitler/05-trigonometri/5.5-sammensatte-problemer",
    "tittel": "Sammensatte problemer",
    "undertittel": "Flere trekanter, én strategi. Bruk alle setningene sammen.",
    "maal": "Løse problemer med flere trekanter og vurdere nøyaktigheten",
    "km": [
      14
    ],
    "ferdigheter": [
      "trigonometri/3"
    ],
    "hvaKanJeg": [
      {
        "del": 1,
        "tekst": "tegne og merke en figur med flere trekanter"
      },
      {
        "del": 1,
        "tekst": "velge riktig setning i hver trekant"
      },
      {
        "del": 2,
        "tekst": "løse problemer med firkanter og mangekanter med eksakte svar"
      },
      {
        "del": 2,
        "tekst": "forklare hvorfor vi regner videre med en felles side eller vinkel"
      },
      {
        "del": 1,
        "tekst": "tegne og bruke kurs målt fra nord"
      },
      {
        "del": 2,
        "tekst": "finne høyde og bredde ved oppmåling fra to punkter"
      },
      {
        "del": 2,
        "tekst": "vurdere hvor mye svaret endres når en måling er usikker"
      }
    ],
    "ordliste": [
      {
        "ord": "diagonal",
        "forklaring": "En rett linje mellom to hjørner i en mangekant som ikke er naboer."
      },
      {
        "ord": "regulær mangekant",
        "forklaring": "En mangekant der alle sidene er like lange og alle vinklene er like store."
      },
      {
        "ord": "sentralvinkel",
        "forklaring": "Vinkelen ved sentrum $O$ mellom to nabohjørner i en regulær mangekant."
      },
      {
        "ord": "strategi",
        "forklaring": "En plan i flere steg som du kan bruke på mange oppgaver."
      },
      {
        "ord": "eksakt svar",
        "forklaring": "Et svar uten avrunding, for eksempel $4\\sqrt3 + 6$."
      },
      {
        "ord": "kurs",
        "forklaring": "Retningen vi beveger oss i, målt i grader fra nord og med klokka."
      },
      {
        "ord": "oppmåling",
        "forklaring": "Å finne lengder og høyder ved å måle noen vinkler og avstander."
      },
      {
        "ord": "høydevinkel",
        "forklaring": "Vinkelen mellom vannrett og siktelinja opp til målet."
      },
      {
        "ord": "usikkerhet",
        "forklaring": "Hvor mye en målt verdi kan avvike fra den riktige."
      }
    ],
    "vanligeFeil": [
      "$\\sin v = \\frac{\\text{motstående}}{\\text{hypotenus}}$ gjelder ikke generelt i en trekant uten rett vinkel. I en likesidet trekant er alle sider like, så brøken ville blitt $1$, men $\\sin 60^\\circ = \\frac{\\sqrt3}{2}$.",
      "Du bruker en vinkel fra feil trekant. Ligger $D$ på $BC$ og $\\angle ADB = 70^\\circ$, er $\\angle ADC = 180^\\circ - 70^\\circ = 110^\\circ$, ikke $70^\\circ$.",
      "Sinussetningen virker ikke på en trekant med to sider og vinkelen mellom (SVS): du har ingen vinkel med siden overfor. Bruk cosinussetningen.",
      "Du tegner kurs $40^\\circ$ som $40^\\circ$ fra $x$-aksen. Det er feil. Kurs måles fra nord med klokka, så kurs $40^\\circ$ er $90^\\circ - 40^\\circ = 50^\\circ$ fra øst-aksen.",
      "Du bruker høydevinkelen $41^\\circ$ som vinkel inni trekanten $PQT$. Det er feil. Vinkelen i trekanten er $180^\\circ - 41^\\circ = 139^\\circ$.",
      "Du avrunder underveis. Rundes sinusverdiene i eksempel 1 til to desimaler, blir svaret ca. $42,3$ m i stedet for $41,1$ m."
    ],
    "pdf": {
      "teori": "pdf/05-trigonometri/5.5 Sammensatte problemer - Teori og oppgaver.pdf",
      "utfordring": "pdf/05-trigonometri/5.5 Sammensatte problemer - Ekstra utfordring.pdf",
      "fasit": "pdf/05-trigonometri/5.5 Sammensatte problemer - Fasit.pdf"
    }
  }
];

const PER_NR = new Map(LAEREVERK_SEKSJONER.map(s => [s.nr, s]));

export function seksjonForNr(nr) {
  return PER_NR.get(String(nr || '').trim()) || null;
}

export function seksjonerForFerdighet(ferdighetId) {
  const id = String(ferdighetId || '').trim();
  if (!id) return [];
  return LAEREVERK_SEKSJONER.filter(s => s.ferdigheter.includes(id));
}

export function ordlisteForFerdighet(ferdighetId) {
  const sett = new Set();
  const ut = [];
  for (const s of seksjonerForFerdighet(ferdighetId)) {
    for (const post of s.ordliste || []) {
      const nokkel = post.ord.toLowerCase();
      if (!sett.has(nokkel)) {
        sett.add(nokkel);
        ut.push({ ...post, seksjon: s.nr });
      }
    }
  }
  return ut;
}

export function vanligeFeilForFerdighet(ferdighetId) {
  const ut = [];
  for (const s of seksjonerForFerdighet(ferdighetId)) {
    for (const feil of s.vanligeFeil || []) {
      ut.push({ seksjon: s.nr, tittel: s.tittel, tekst: feil });
    }
  }
  return ut;
}

export function pdfLenke(relativSti, baseUrl = '..') {
  if (!relativSti) return '';
  const renBase = String(baseUrl || '..').replace(/\/+$/, '');
  const kodet = relativSti.split('/').map(encodeURIComponent).join('/');
  return `${renBase}/${kodet}`;
}
