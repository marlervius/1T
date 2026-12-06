// Tverrfaglig kunnskapsgraf (Cross-Course Knowledge Graph) på tvers av alle VGS-fag
// i Matematikkverkstedet (1T, 1P, 2P, 1P-Y HO, 1P-Y Elektro, Statistikk, Økonomi, R1, R2) + ungdomstrinnsgrunnlag.
// Støtter tverrfaglig rotårsaksdiagnose («bro-øving») og implisitt repetisjon (implicit review).

import { beregnMestring, DAG_MS } from './mestring.js';
import { escapeHtml as e } from './matematikk.js';

export const FAG_SIDE = {
  '1T': '',
  '1P': '1p.html',
  '2P': '2p.html',
  '1P-Y HO': '1py-ho.html',
  '1P-Y Elektro': '1py-elektro.html',
  Statistikk: 'statistikk.html',
  'Økonomi': 'okonomi.html',
  'R1': 'r1.html',
  'R2': 'r2.html'
};

export const FAG_LAGRINGSNOKLER = {
  '1T': 'matematikkverksted-1t-oving-v1',
  '1P': 'matematikkverksted-1p-practice-v1',
  '2P': 'matematikkverksted-2p-practice-v1',
  '1P-Y HO': 'matematikkverksted-1pyho-practice-v1',
  '1P-Y Elektro': 'matematikkverksted-1pyelektro-practice-v1',
  Statistikk: 'matematikkverksted-statistikk-practice-v1',
  'Økonomi': 'matematikkverksted-okonomi-practice-v1',
  'R1': 'matematikkverksted-r1-practice-v1',
  'R2': 'matematikkverksted-r2-practice-v1'
};

export const NODE_ETIKETTER = {
  '1T:grunnlag/1': 'Fortegn, regnerekkefølge og brøk (8.–10. trinn)',
  '1T:grunnlag/2': 'Parenteser og bokstavregning (8.–10. trinn)',
  '1T:grunnlag/3': 'Felles faktor og forkorting (8.–10. trinn)',
  '1T:grunnlag/4': 'Koordinatsystem og stigningstall (8.–10. trinn)',
  '1T:algebra/1': 'Potenser og røtter (1T)',
  '1T:algebra/2': 'Uttrykk, identiteter og funksjoner (1T)',
  '1T:algebra/3': 'Kvadratsetningene og faktorisering (1T)',
  '1T:likninger/1': 'Lineære likninger og formler (1T)',
  '1T:likninger/2': 'Likningssystemer (1T)',
  '1T:likninger/3': 'Ulikheter og fortegn (1T)',
  '1T:andregrad/1': 'Andregradslikninger (1T)',
  '1T:andregrad/2': 'Parabler og ekstremalpunkt (1T)',
  '1T:andregrad/3': 'Andregradsulikheter (1T)',
  '1T:funksjoner/1': 'Lineære funksjoner (1T)',
  '1T:funksjoner/2': 'Rasjonale funksjoner og asymptoter (1T)',
  '1T:funksjoner/3': 'Eksponential- og potensfunksjoner (1T)',
  '1T:polynomdivisjon/1': 'Polynomdivisjon (1T)',
  '1T:polynomdivisjon/2': 'Faktorisering og nullpunkter (1T)',
  '1T:polynomdivisjon/3': 'Rasjonale uttrykk og drøfting (1T)',
  '1T:derivasjon/1': 'Gjennomsnittlig og momentan vekstfart (1T)',
  '1T:derivasjon/2': 'Den deriverte og derivasjonsregler (1T)',
  '1T:derivasjon/3': 'Drøfting og optimering (1T)',
  '1T:trigonometri/1': 'Sinus, cosinus og tangens (1T)',
  '1T:trigonometri/2': 'Areal-, sinus- og cosinussetningen (1T)',
  '1T:trigonometri/3': 'Sammensatte trekantproblemer (1T)',
  '1T:modellering/1': 'Lineær modellering (1T)',
  '1T:modellering/2': 'Eksponential- og potensmodeller (1T)',
  '1T:modellering/3': 'Algoritmer og problemløsing (1T)',
  '1P:prosent': 'Prosentregning (1P)',
  '1P:vekstfaktor': 'Vekstfaktor (1P)',
  '1P:formler': 'Formler og omskriving (1P)',
  '1P:funksjoner': 'Lineære modeller (1P)',
  'R1:grenser': 'Grenseverdier og kontinuitet (R1)',
  'R1:derivert': 'Derivasjonsregler og kjerneregel (R1)',
  'R1:analyse': 'Funksjonsanalyse og vendepunkter (R1)',
  'R1:logaritmer': 'Logaritmer og eksponentiallikninger (R1)',
  'R1:vektorer': 'Vektorer i planet (R1)',
  'R1:parameter': 'Parameterframstilling i planet (R1)',
  'Statistikk:data': 'Data, sentralmål og spredning (Statistikk)',
  'Statistikk:sannsynlighet': 'Stokastiske forsøk og sannsynlighet (Statistikk)',
  'Statistikk:variabler': 'Stokastiske variabler og modeller (Statistikk)',
  'Statistikk:normalfordeling': 'Normalfordeling og sentralgrensesetningen (Statistikk)',
  'Økonomi:renter': 'Rente på rente, inflasjon og effektiv rente (Økonomi)',
  'Økonomi:naaverdi': 'Nåverdi, framtidsverdi og sparing (Økonomi)',
  'Økonomi:funksjoner': 'Potens-, eksponential- og logaritmefunksjoner (Økonomi)',
  'Økonomi:marginal': 'Vekstfart, derivasjon og profittoptimering (Økonomi)'
};

// Katalog over tverrfaglige forutsetninger (nøkkel: "<FAG>:<kapittelId>")
export const TVERRFAG_BROER = {
  // 1P -> Ungdomstrinnsgrunnlag
  '1P:prosent': [{ til: '1T:grunnlag/1', grunn: 'Prosent er brøk med nevner 100 og bygger på sikker brøk- og desimalregning.' }],
  '1P:vekstfaktor': [{ til: '1P:prosent', grunn: 'Vekstfaktor oversetter prosentvis endring til multiplikasjon.' }],
  '1P:formler': [{ til: '1T:grunnlag/2', grunn: 'Å snu en formel krever trygg håndtering av parenteser og motsatte regneoperasjoner.' }],
  '1P:funksjoner': [{ til: '1T:grunnlag/4', grunn: 'Lineære modeller leses av fra stigningstall og skjæring med y-aksen.' }],
  '1P:potenser': [{ til: '1T:algebra/1', grunn: 'Potensregler og standardform bygger på eksponentregning.' }],

  // 1P-Y -> Grunnlag og 1T-broer
  '1P-Y HO:prosent': [{ til: '1T:grunnlag/1', grunn: 'Dosering og prosentregning krever trygg brøk- og desimalregning.' }],
  '1P-Y HO:formler': [{ til: '1T:likninger/1', grunn: 'Omskriving av praksisformler bruker samme balansering som lineære likninger.' }],
  '1P-Y Elektro:formler': [{ til: '1T:likninger/1', grunn: 'Ohms lov og effektformler krever at du isolerer ønsket variabel.' }],
  '1P-Y Elektro:likninger': [{ til: '1T:likninger/1', grunn: 'Likningsløsing med parenteser og brøker gir grunnlaget for kretsberegninger.' }],
  '1P-Y Elektro:trigonometri': [{ til: '1T:trigonometri/1', grunn: 'Vinkler og faseforhold i elektro bygger på sinus, cosinus og tangens i rettvinklet trekant.' }],

  // 2P -> 1P og 1T
  '2P:prosent': [{ til: '1P:vekstfaktor', grunn: 'Gjentatt prosentendring og rentesregning bygger direkte på vekstfaktor.' }],
  '2P:indeks': [{ til: '1P:prosent', grunn: 'Konsumprisindeks og reallønn bruker forholdstall og prosentvis endring.' }],
  '2P:algebra': [{ til: '1T:likninger/1', grunn: 'Praktisk algebra og ulikheter bygger på lineær likningsløsing.' }],
  '2P:okonomi': [{ til: '1P:vekstfaktor', grunn: 'Lån og sparing bygger på eksponentiell vekst med vekstfaktor.' }],

  // Statistikk (MAT11-01) -> 1T, 2P og grunnlag
  'Statistikk:data': [
    { til: '2P:statistikk', grunn: 'Sentralmål, spredningsmål og grafiske framstillinger utvider statistikken fra 2P.' },
    { til: '1T:grunnlag/1', grunn: 'Trygg brøk-, prosent- og desimalregning er grunnlaget for frekvenser og spredningsmål.' }
  ],
  'Statistikk:regresjon': [
    { til: '1T:modellering/1', grunn: 'Lineær regresjon og residualer bygger på lineær modellering fra 1T.' },
    { til: '1T:funksjoner/1', grunn: 'Stigningstall og konstantledd tolkes direkte i regresjonslinjen.' }
  ],
  'Statistikk:sannsynlighet': [
    { til: '1T:grunnlag/1', grunn: 'Sannsynlighet, betinget sannsynlighet og total sannsynlighet bygger på eksakt brøkregning.' }
  ],
  'Statistikk:variabler': [
    { til: 'Statistikk:sannsynlighet', grunn: 'Sannsynlighetsfordelinger og stokastiske variabler bygger på utfallsrom og sannsynlighetsregler.' }
  ],
  'Statistikk:normalfordeling': [
    { til: 'Statistikk:variabler', grunn: 'Normalfordeling og sentralgrensesetningen bygger på forventningsverdi og standardavvik.' }
  ],
  'Statistikk:slutning': [
    { til: 'Statistikk:normalfordeling', grunn: 'Konfidensintervall og hypotesetesting bruker normalfordelingen og standardfeilen $\\sigma/\\sqrt{n}$.' }
  ],

  // Matematikk for økonomi (MAT12-01) -> 1P, 1T og intern progresjon
  'Økonomi:renter': [
    { til: '1P:vekstfaktor', grunn: 'Rente på rente, prisindeks og effektiv rente bygger direkte på prosentregning og vekstfaktor.' },
    { til: '1T:funksjoner/3', grunn: 'Kontinuerlig rente $e^{rt}$ og eksponentiell vekst bygger på eksponentialfunksjoner.' }
  ],
  'Økonomi:naaverdi': [
    { til: 'Økonomi:renter', grunn: 'Diskontering og nåverdi er den omvendte operasjonen til rente på rente.' },
    { til: '1T:algebra/1', grunn: 'Negative eksponenter $(1+r)^{-n}$ brukes til å regne om framtidige beløp til nåverdi.' }
  ],
  'Økonomi:rekker': [
    { til: 'Økonomi:naaverdi', grunn: 'Terminbeløpet i et annuitetslån finnes ved å summere nåverdiene som en geometrisk rekke.' },
    { til: '1T:funksjoner/3', grunn: 'Geometriske rekker har fast vekstfaktor mellom påfølgende ledd.' }
  ],
  'Økonomi:funksjoner': [
    { til: '1T:algebra/1', grunn: 'Naturlige logaritmer er den omvendte operasjonen til eksponentialfunksjoner og bygger på potensregler.' },
    { til: 'Økonomi:renter', grunn: 'Logaritmer brukes til å løse rente- og doblingstidsproblemer.' }
  ],
  'Økonomi:optimering': [
    { til: '1T:likninger/2', grunn: 'Hjørnepunktene i mulighetsområdet finnes ved å løse lineære likningssystemer.' },
    { til: '1T:likninger/3', grunn: 'Lineære budsjettvilkår beskrives med ulikheter i planet.' }
  ],
  'Økonomi:marginal': [
    { til: '1T:derivasjon/2', grunn: 'Grensekostnad og grenseinntekt er den deriverte av kostnads- og inntektsfunksjonen.' },
    { til: '1T:derivasjon/3', grunn: 'Profittoptimering bygger på drøfting og ekstremalpunkter med den deriverte.' }
  ],

  // R1 -> 1T
  'R1:grenser': [
    { til: '1T:funksjoner/2', grunn: 'Hull og asymptoter ved rasjonale funksjoner er grunnlaget for grenseverdier.' },
    { til: '1T:polynomdivisjon/2', grunn: 'Faktorisering av polynomer trengs for å løse 0/0-uttrykk.' }
  ],
  'R1:derivert': [
    { til: '1T:derivasjon/2', grunn: 'Produkt-, kvotient- og kjerneregelen bygger direkte på derivasjonsreglene fra 1T.' },
    { til: '1T:algebra/1', grunn: 'Røtter og brøkeksponenter må skrives om til potenser før derivasjon.' }
  ],
  'R1:analyse': [
    { til: 'R1:derivert', grunn: 'Andrederivert og krumning krever at du deriverer sikkert to ganger.' },
    { til: '1T:derivasjon/3', grunn: 'Fortegnslinje og drøfting av ekstremalpunkter bygger på 1T.' }
  ],
  'R1:logaritmer': [
    { til: '1T:algebra/1', grunn: 'Logaritmesetningene er speilbildet av potensreglene.' },
    { til: '1T:funksjoner/3', grunn: 'Logaritmer brukes til å løse eksponentiallikninger.' }
  ],
  'R1:invers': [
    { til: '1T:likninger/1', grunn: 'Å finne omvendt funksjon handler om å isolere variabelen i en formel.' },
    { til: 'R1:logaritmer', grunn: 'Logaritme- og eksponentialfunksjoner er hverandres omvendte.' }
  ],
  'R1:vekstmodeller': [
    { til: '1T:funksjoner/3', grunn: 'Logistisk og eksponentiell vekst bygger på vekstfaktor.' },
    { til: 'R1:derivert', grunn: 'Vekstfarten til en modell finnes ved derivasjon.' }
  ],
  'R1:vektorer': [
    { til: '1T:trigonometri/1', grunn: 'Skalarproduktet og vinkel mellom vektorer bygger på cosinus og Pytagoras.' },
    { til: '1T:grunnlag/4', grunn: 'Vektorkoordinater bygger på forskyvninger i koordinatsystemet.' }
  ],
  'R1:parameter': [
    { til: 'R1:vektorer', grunn: 'Parameterframstilling beskriver posisjonsvektoren til et punkt i bevegelse.' },
    { til: '1T:trigonometri/1', grunn: 'Sirkelbevegelse bruker cosinus og sinus som koordinatfunksjoner.' }
  ],

  // R2 -> R1 og 1T
  'R2:rekker': [
    { til: '1T:funksjoner/3', grunn: 'Geometriske rekker har fast kvotient, på samme måte som eksponentialfunksjoner.' },
    { til: 'R1:grenser', grunn: 'Konvergens av uendelige rekker avgjøres med grenseverdier.' }
  ],
  'R2:rekursjon': [
    { til: '1T:modellering/3', grunn: 'Rekursive følger utforskes med løkker og algoritmer.' },
    { til: 'R2:rekker', grunn: 'Sammenhengen mellom eksplisitt og rekursiv formel bygger på følger og rekker.' }
  ],
  'R2:integral': [
    { til: 'R1:derivert', grunn: 'Ubestemt integral er å gå baklengs fra derivasjonsreglene (inkludert kjerneregelen).' },
    { til: '1T:derivasjon/2', grunn: 'Antiderivasjon av polynomer bygger på potensregelen for derivasjon.' }
  ],
  'R2:fundamentalteorem': [
    { til: 'R2:integral', grunn: 'Analysens fundamentalteorem knytter bestemt integral til en antiderivert.' },
    { til: 'R1:analyse', grunn: 'Nullpunkter og fortegn avgjør forskjellen på netto integral og geometrisk areal.' }
  ],
  'R2:numerisk': [
    { til: 'R2:fundamentalteorem', grunn: 'Trapesmetoden og rektangelsummer tilnærmer det bestemte integralet.' },
    { til: '1T:modellering/3', grunn: 'Numerisk integrasjon bygger på algoritmisk summering i løkker.' }
  ],
  'R2:modeller': [
    { til: 'R2:fundamentalteorem', grunn: 'Samlet endring finnes ved å integrere vekstfarten over et tidsintervall.' },
    { til: 'R1:vekstmodeller', grunn: 'Vekstmodeller fra R1 danner grunnlaget for akkumuleringsproblemer.' }
  ],
  'R2:modellendring': [
    { til: 'R2:modeller', grunn: 'Parameterendringer undersøkes ved å sammenlikne integraler og vekstkurver.' }
  ],
  'R2:omdreining': [
    { til: 'R2:fundamentalteorem', grunn: 'Omdreiningsvolum beregnes som et bestemt integral av tverrsnittsareal.' },
    { til: '1T:algebra/3', grunn: 'Kvadrering av funksjonsuttrykket i $\\pi\\int (f(x))^2\\,dx$ bruker kvadratsetningene.' }
  ],
  'R2:parameter': [
    { til: 'R1:parameter', grunn: 'Kurver i rommet utvider parameterframstilling i planet med en tredje koordinat.' }
  ],
  'R2:romvektorer': [
    { til: 'R1:vektorer', grunn: 'Skalarprodukt, lengde og vinkler i 3D generaliserer vektorregning i planet.' }
  ],
  'R2:trigonometri': [
    { til: '1T:trigonometri/1', grunn: 'Harmoniske svingninger og radianer bygger på enhetssirkelen og trigonometri fra 1T.' },
    { til: 'R1:derivert', grunn: 'Derivasjon og integrasjon av sinus og cosinus bruker kjerneregelen.' }
  ],
  'R2:bevis': [
    { til: '1T:algebra/3', grunn: 'Algebraiske og induksjonsbevis krever sikker omforming av uttrykk.' },
    { til: 'R2:rekker', grunn: 'Induksjonsbevis brukes ofte på summeformler for følger og rekker.' }
  ]
};

export function splittNodeId(nodeId) {
  const [fag, ...rest] = String(nodeId || '').split(':');
  return { fag, id: rest.join(':') };
}

export function nodeLenke(nodeId, rootPrefix = '.') {
  const { fag, id } = splittNodeId(nodeId);
  const side = FAG_SIDE[fag] ?? '';
  const prefiks = rootPrefix.endsWith('/') ? rootPrefix : `${rootPrefix}/`;
  if (fag === '1T') {
    return `${prefiks}${side}#tren/${id}`;
  }
  return `${prefiks}${side}#tema/${id}`;
}

export function forutsetningerFor(fag, kapittelId, { maksDybde = 3 } = {}) {
  const start = `${fag}:${kapittelId}`;
  const besokt = new Set([start]);
  const ko = [{ node: start, dybde: 0 }];
  const resultat = [];

  while (ko.length) {
    const { node, dybde } = ko.shift();
    if (dybde >= maksDybde) continue;
    for (const kant of TVERRFAG_BROER[node] || []) {
      if (besokt.has(kant.til)) continue;
      besokt.add(kant.til);
      const { fag: malFag, id: malId } = splittNodeId(kant.til);
      resultat.push({
        nodeId: kant.til,
        fag: malFag,
        id: malId,
        dybde: dybde + 1,
        navn: NODE_ETIKETTER[kant.til] || `${malId} (${malFag})`,
        grunn: kant.grunn,
        direkte: dybde === 0
      });
      ko.push({ node: kant.til, dybde: dybde + 1 });
    }
  }
  return resultat;
}

export function lesAlleFagTilstander(storage, now = Date.now()) {
  const tilstand = {};
  if (!storage || typeof storage.getItem !== 'function') return tilstand;

  // 1T fra logg
  try {
    const raw1T = JSON.parse(storage.getItem(FAG_LAGRINGSNOKLER['1T']) || 'null');
    if (raw1T && Array.isArray(raw1T.logg)) {
      const perFerdighet = new Map();
      for (const rad of raw1T.logg) {
        if (!rad || typeof rad.id !== 'string') continue;
        if (!perFerdighet.has(rad.id)) perFerdighet.set(rad.id, []);
        perFerdighet.get(rad.id).push({
          variant: String(rad.variant || ''),
          tid: Number(rad.tid) || 0,
          nivaa: [0, 1, 2].includes(rad.nivaa) ? rad.nivaa : 1,
          riktig: Boolean(rad.riktig),
          stotte: Number(rad.hint) > 0,
          forsok: Number(rad.forsok) || 1
        });
      }
      for (const [id, obs] of perFerdighet) {
        const m = beregnMestring(obs, { now });
        const siste = obs.slice().sort((a, b) => a.tid - b.tid).at(-1);
        tilstand[`1T:${id}`] = {
          trinn: m.trinn,
          kompetanse: m.kompetanse,
          gjenhenting: m.gjenhenting,
          stabilitetMs: m.stabilitetMs,
          antall: m.antall,
          feilSiste: Boolean(siste && !siste.riktig)
        };
      }
    }
  } catch { /* ignorert ved blokkert lagring */ }

  // P-, S- og R-fag fra chapters-objekt
  for (const [fag, nokkel] of Object.entries(FAG_LAGRINGSNOKLER)) {
    if (fag === '1T') continue;
    try {
      const raw = JSON.parse(storage.getItem(nokkel) || 'null');
      const chapters = raw?.chapters;
      if (!chapters || typeof chapters !== 'object') continue;
      for (const [kapId, kapData] of Object.entries(chapters)) {
        const hist = Array.isArray(kapData?.history) ? kapData.history : [];
        const obs = hist.map(h => ({
          variant: String(h.variant || h.seed || ''),
          tid: Number(h.time) || 0,
          nivaa: [0, 1, 2].includes(h.level) ? h.level : 1,
          riktig: Boolean(h.correct),
          stotte: Boolean(h.hint || h.example || h.solution),
          forsok: Number(h.tries) || 1
        }));
        const m = beregnMestring(obs, { now });
        const siste = obs.slice().sort((a, b) => a.tid - b.tid).at(-1);
        tilstand[`${fag}:${kapId}`] = {
          trinn: m.trinn,
          kompetanse: m.kompetanse,
          gjenhenting: m.gjenhenting,
          stabilitetMs: m.stabilitetMs,
          antall: m.antall,
          feilSiste: Boolean(siste && !siste.riktig)
        };
      }
    } catch { /* ignorert */ }
  }

  return tilstand;
}

// Implicit review på tvers av fag: mestring i et avansert emne gir gjenhentingskreditt til forutsetningene.
export function beregnImplisittVedlikehold(tilstand = {}) {
  const kreditt = new Map();

  for (const [nodeId, status] of Object.entries(tilstand)) {
    if (!status || status.trinn < 2) continue;
    const { fag, id } = splittNodeId(nodeId);
    const krav = forutsetningerFor(fag, id, { maksDybde: 2 });
    for (const k of krav) {
      const styrke = (status.trinn === 3 ? 0.85 : 0.6) * (k.direkte ? 1 : 0.55);
      const eks = kreditt.get(k.nodeId) || { kilder: [], bonusStabilitetDager: 0, maksStyrke: 0 };
      eks.kilder.push({ nodeId, trinn: status.trinn });
      eks.maksStyrke = Math.max(eks.maksStyrke, styrke);
      eks.bonusStabilitetDager = Math.min(45, Math.round(eks.bonusStabilitetDager + styrke * 14));
      kreditt.set(k.nodeId, eks);
    }
  }

  return Object.fromEntries(
    [...kreditt.entries()].map(([nodeId, info]) => {
      const grunn = tilstand[nodeId];
      const baseMs = grunn?.stabilitetMs || 0;
      return [nodeId, {
        ...info,
        effektivStabilitetMs: baseMs + info.bonusStabilitetDager * DAG_MS,
        implisittBekreftet: info.maksStyrke >= 0.6
      }];
    })
  );
}

// Finner den viktigste tverrfaglige bro-anbefalingen for et gitt kapittel basert på elevens tilstand.
export function finnTverrfagligBro(fag, kapittelId, tilstand = {}) {
  const krav = forutsetningerFor(fag, kapittelId, { maksDybde: 2 });
  if (!krav.length) return null;

  const vedlikehold = beregnImplisittVedlikehold(tilstand);
  const kandidater = krav.map(k => {
    const st = tilstand[k.nodeId];
    const impl = vedlikehold[k.nodeId];
    const trinn = st?.trinn ?? 0;
    const kompetanse = st?.kompetanse ?? 0;
    const implisittTrygg = Boolean(impl?.implisittBekreftet && !st?.feilSiste);
    // Høyere poeng = viktigere å øve på som bro
    let prioritet = 0;
    if (st?.feilSiste) prioritet += 4;
    if (trinn < 2 && !implisittTrygg) prioritet += 3 - trinn;
    if (k.direkte) prioritet += 1.5;
    prioritet += (1 - kompetanse);
    return { ...k, trinn, kompetanse, implisittTrygg, prioritet };
  });

  const mangler = kandidater.filter(k => k.trinn < 2 && !k.implisittTrygg);
  if (!mangler.length) return null;
  mangler.sort((a, b) => b.prioritet - a.prioritet);
  const topp = mangler[0];
  return {
    ...topp,
    lenke: nodeLenke(topp.nodeId),
    alleKrav: kandidater
  };
}

export function tverrfagBroMarkup(fag, kapittelId, storage, { rootPrefix = '.' } = {}) {
  const tilstand = lesAlleFagTilstander(storage);
  const krav = forutsetningerFor(fag, kapittelId, { maksDybde: 1 });
  if (!krav.length) return '';

  const bro = finnTverrfagligBro(fag, kapittelId, tilstand);
  const kort = krav.map(k => {
    const st = tilstand[k.nodeId];
    const statusTekst = st?.trinn >= 3 ? 'Bekreftet' : st?.trinn === 2 ? 'På vei' : st?.trinn === 1 ? 'Under øving' : 'Ikke prøvd';
    const merke = bro && bro.nodeId === k.nodeId ? ' <strong>(Anbefalt bro)</strong>' : '';
    return `<li><a href="${e(nodeLenke(k.nodeId, rootPrefix))}">${e(k.navn)}</a> <span class="bro-status">· ${e(statusTekst)}</span>${merke}<br><small>${e(k.grunn)}</small></li>`;
  }).join('');

  return `<aside class="panel bro-panel" aria-label="Forkunnskaper fra andre fag">
    <h3>Bygger på</h3>
    ${bro ? `<p>Trenger du en rask oppfriskning? Start med <a href="${e(nodeLenke(bro.nodeId, rootPrefix))}"><strong>${e(bro.navn)}</strong></a>.</p>` : '<p>Du har allerede god dekning på forkunnskapene til dette emnet.</p>'}
    <ul class="bro-liste">${kort}</ul>
  </aside>`;
}
