// Verifisert sokratisk veileder (0 % hallusinerte regnefeil).
// All matematisk sannhet og feildiagnostikk kommer fra motor.js / utregning.js.
// Språkmodellen (helt valgfri, opt-in bak skole-proxy) har kun som jobb å omformulere
// den verifiserte diagnosen til et godt sokratisk spørsmål – med automatisk lekkasjesjekk.

import { ordlisteForFerdighet } from './laereverk-katalog.js';

const FEILKODE_SOKRATISK = {
  glemt_kryssledd: [
    'Hva skjer hvis du skriver kvadratet som et produkt av to parenteser og ganger hvert ledd med hvert ledd?',
    'Prøv å sette inn $x = 1$ i både startuttrykket og svaret ditt. Hvor stort blir avviket, og hvilket ledd mangler?',
    'Bruk $(a + b)^2 = a^2 + 2ab + b^2$. Hva blir kryssleddet $2ab$ i denne oppgaven?'
  ],
  fortegn_kryssledd: [
    'Se nøye på fortegnet i midtleddet. Hva blir fortegnet når du ganger et positivt og et negativt ledd?',
    'Kontroller kryssleddet i kvadratsetningen: skal $x$-leddet ha pluss eller minus?'
  ],
  parentes_konstant: [
    'Hvilke ledd inne i parentesen skal ganges med tallet (eller minustegnet) foran?',
    'Sjekk konstantleddet etter at du løste opp parentesen. Ble fortegnet og faktoren med på det siste leddet også?'
  ],
  flytting_fortegn: [
    'Hvilken operasjon må du gjøre på begge sider av likhetstegnet for å fjerne dette leddet fra den ene siden?',
    'Hvis du legger til eller trekker fra det samme på begge sider, hvilket fortegn får leddet på den andre siden?'
  ],
  flytting_x_fortegn: [
    'Hvordan samler du alle $x$-ledd på én side ved å gjøre samme operasjon på begge sider?',
    'Trekk fra (eller legg til) det samme $x$-leddet på begge sider – kontroller fortegnet.'
  ],
  kun_en_side: [
    'En likning er som en skålvekt. Hva må du gjøre på høyre side når du deler eller ganger venstre side?',
    'Du endret koeffisienten foran den ukjente på venstre side. Gjør nøyaktig samme regneoperasjon på høyre side.'
  ],
  konstantfeil: [
    'Tallleddene dine stemmer ikke helt med linjen over. Prøv å regne ut bare tallleddene for seg selv.',
    'Sjekk fortegnet på hvert konstantledd før du legger dem sammen.'
  ],
  leddfeil: [
    'Sammenlikn koeffisienten på det avvikende leddet med linjen over. Hvor kom tallet fra?',
    'Prøv å sette inn et lite tall (for eksempel $x = 2$) i begge linjene for å oppdage hvor verdien endrer seg.'
  ]
};

function normaliserSvarStreng(verdi) {
  if (verdi === null || verdi === undefined) return '';
  return String(verdi).replace(/\s+/g, '').replace(',', '.').toLowerCase();
}

// Hindrer at en ekstern språkmodell ved et uhell røper den eksakte fasiten.
export function avslorerSvar(tekst, fasit) {
  if (fasit === null || fasit === undefined || fasit === '') return false;
  const renTekst = String(tekst ?? '').toLowerCase();
  if (typeof fasit === 'number' && Number.isFinite(fasit)) {
    const norsk = String(fasit).replace('.', ',');
    const engelsk = String(fasit);
    const monster = new RegExp(`(?:svaret\\s+er|fasiten\\s+er|blir\\s+lik|x\\s*=)\\s*(?:\\$)?(?:${norsk.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}|${engelsk.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?:\\$)?(?:\\b|[.,!?])`, 'i');
    return monster.test(renTekst);
  }
  const norm = normaliserSvarStreng(fasit);
  if (norm.length >= 3 && renTekst.replace(/\s+/g, '').replace(',', '.').includes(norm)) {
    return true;
  }
  return false;
}

export function genererSokratiskVeiledning({
  oppgave = {},
  elevsvar = '',
  vurdering = null,
  stegDiagnose = null,
  ferdighetId = '',
  nivaaStotte = 1
} = {}) {
  const trinn = Math.max(1, Math.min(3, Number(nivaaStotte) || 1));
  const begreper = ferdighetId ? ordlisteForFerdighet(ferdighetId).slice(0, 3) : [];
  const kode = stegDiagnose?.feilkode || stegDiagnose?.kode || vurdering?.feilkode || '';

  let sporsmal = 'Hvilket steg gjorde du først, og hvordan kan du kontrollere det med et enkelt tall?';
  let pekepinn = '';

  if (vurdering?.riktig) {
    return {
      sporsmal: 'Bra jobbet! Kan du forklare med egne ord hvorfor metoden din virker generelt?',
      pekepinn: 'Prøv å overføre samme fremgangsmåte til en ny variant med andre tall.',
      sjekkDegSelv: 'Hva ville endret seg hvis et av fortegnene i oppgaven var motsatt?',
      relevanteBegreper: begreper,
      avslorerFasit: false,
      kilde: 'deterministisk'
    };
  }

  if (kode && FEILKODE_SOKRATISK[kode]) {
    const maler = FEILKODE_SOKRATISK[kode];
    sporsmal = maler[Math.min(trinn - 1, maler.length - 1)];
    pekepinn = stegDiagnose?.melding || vurdering?.melding || '';
  } else if (vurdering?.melding) {
    sporsmal = trinn === 1
      ? 'Se på tilbakemeldingen fra regnemotoren. Hvilken del av uttrykket ditt tror du skaper avviket?'
      : 'Bruk tilbakemeldingen under og prøv å skrive om bare det ene steget før du regner videre.';
    pekepinn = vurdering.melding;
  } else if (Array.isArray(oppgave.hint) && oppgave.hint.length) {
    const hintIdx = Math.min(trinn - 1, oppgave.hint.length - 1);
    sporsmal = 'Hva er det første du legger merke til i oppgaveteksten?';
    pekepinn = oppgave.hint[hintIdx];
  }

  const sjekkDegSelv = elevsvar
    ? `Du skrev «${String(elevsvar).trim()}». Hva skjer hvis du setter resultatet tilbake i den opprinnelige oppgaven?`
    : 'Skriv ned ett lite delsteg først, og sjekk om det er ekvivalent med startuttrykket.';

  return {
    sporsmal,
    pekepinn,
    sjekkDegSelv,
    relevanteBegreper: begreper,
    avslorerFasit: false,
    kilde: 'deterministisk'
  };
}

export function byggVerifisertAIPrompt({
  oppgaveTekst = '',
  elevsvar = '',
  verifisertDiagnose = '',
  ferdighetId = '',
  spraak = 'nb'
} = {}) {
  const begreper = ferdighetId ? ordlisteForFerdighet(ferdighetId).slice(0, 4) : [];
  const ordTekst = begreper.map(b => `- ${b.ord}: ${b.forklaring}`).join('\n');

  return {
    system: [
      'Du er en sokratisk matematikkveileder for norsk videregående skole.',
      'Regler:',
      '1. Du skal ALDRI regne ut eller endre matematiske fakta selv – stol utelukkende på den verifiserte diagnosen.',
      '2. Du skal ALDRI røpe fasiten eller hele løsningen.',
      '3. Still nøyaktig ett kort, oppmuntrende og konkret oppfølgingsspørsmål.',
      `4. Svar på språk: ${spraak}.`
    ].join('\n'),
    bruker: [
      `Oppgave: ${oppgaveTekst}`,
      `Elevens forslag: ${elevsvar || '(tomt)'}`,
      `Verifisert diagnose fra regnemotor: ${verifisertDiagnose || 'Ingen spesifikk feilkode.'}`,
      ordTekst ? `Begreper fra læreverket:\n${ordTekst}` : ''
    ].filter(Boolean).join('\n\n')
  };
}

export async function veiledMedValgfriAI(kontekst, { endepunkt = '', foresporsel = fetch } = {}) {
  const lokal = genererSokratiskVeiledning(kontekst);
  if (!endepunkt) return lokal;

  try {
    const url = new URL(endepunkt);
    if (url.protocol !== 'https:') return lokal;
    const prompt = byggVerifisertAIPrompt({
      oppgaveTekst: kontekst.oppgave?.sporsmal || '',
      elevsvar: kontekst.elevsvar || '',
      verifisertDiagnose: kontekst.stegDiagnose?.melding || kontekst.vurdering?.melding || '',
      ferdighetId: kontekst.ferdighetId || '',
      spraak: kontekst.spraak || 'nb'
    });
    const res = await foresporsel(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(prompt),
      cache: 'no-store',
      credentials: 'omit'
    });
    if (!res.ok) return lokal;
    const data = await res.json();
    const tekst = String(data?.sporsmal || data?.tekst || '').trim();
    if (!tekst || avslorerSvar(tekst, kontekst.oppgave?.svar)) {
      return { ...lokal, fallbackGrunn: 'ai_filtrert' };
    }
    return {
      ...lokal,
      sporsmal: tekst,
      kilde: 'verifisert_ai'
    };
  } catch {
    return lokal;
  }
}
