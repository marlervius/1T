// Steg-for-steg algebra- og likningsmotor med eksakt BigInt-brøkregning og feildiagnostikk.
// Verifiserer ekvivalens mellom hver linje i en elevutregning uten flyttallsavrunding.

import { escapeHtml as e, mathHtml } from './matematikk.js';
import { genererSokratiskVeiledning } from './veileder.js';

const GRENSE = 10n ** 120n;
const abs = x => (x < 0n ? -x : x);

function stopp(melding) {
  throw new Error(melding);
}

function brok(t, n = 1n) {
  if (n === 0n) stopp('Divisjon med null er ikke definert.');
  if (n < 0n) { t = -t; n = -n; }
  let a = abs(t), b = n;
  while (b) [a, b] = [b, a % b];
  t /= a; n /= a;
  if (abs(t) > GRENSE || n > GRENSE) stopp('Tallene ble for store i mellomregningen.');
  return [t, n];
}

const NULL = [0n, 1n];
const EN = [1n, 1n];
const pluss = ([a, b], [c, d]) => brok(a * d + b * c, b * d);
const minus = ([a, b], [c, d]) => brok(a * d - b * c, b * d);
const ganger = ([a, b], [c, d]) => brok(a * c, b * d);
const del = ([a, b], [c, d]) => {
  if (c === 0n) stopp('Divisjon med null er ikke definert.');
  return brok(a * d, b * c);
};
const erNull = ([a]) => a === 0n;
const likBrok = ([a, b], [c, d]) => a * d === c * b;

function desimalTilBrok(literal) {
  const [mantisse, exp = '0'] = literal.toLowerCase().replace(',', '.').split('e');
  const [hel, des = ''] = mantisse.split('.');
  const skala = des.length - Number(exp);
  if (Math.abs(skala) > 100) stopp('Eksponenten er for stor.');
  const heltall = BigInt(hel + des);
  return skala < 0 ? brok(heltall * 10n ** BigInt(-skala)) : brok(heltall, 10n ** BigInt(skala));
}

function trim(p) {
  const ut = p.slice();
  while (ut.length > 1 && erNull(ut.at(-1))) ut.pop();
  return ut;
}

function summer(p, q) {
  const len = Math.max(p.length, q.length);
  return trim(Array.from({ length: len }, (_, i) => pluss(p[i] || NULL, q[i] || NULL)));
}

function differanse(p, q) {
  const len = Math.max(p.length, q.length);
  return trim(Array.from({ length: len }, (_, i) => minus(p[i] || NULL, q[i] || NULL)));
}

function produkt(p, q) {
  if (p.length + q.length - 2 > 16) stopp('Steg-for-steg-motoren støtter polynomer opp til grad 16.');
  const r = Array(p.length + q.length - 1).fill(NULL);
  for (let i = 0; i < p.length; i++) {
    for (let j = 0; j < q.length; j++) {
      r[i + j] = pluss(r[i + j], ganger(p[i], q[j]));
    }
  }
  return trim(r);
}

function normaliserTegn(s) {
  const opp = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };
  return String(s ?? '')
    .replace(/[−–—]/g, '-')
    .replace(/[·×]/g, '*')
    .replace(/÷/g, '/')
    .replace(/\*\*/g, '^')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, m => '^' + [...m].map(c => opp[c]).join(''));
}

export function parsePolynomEksakt(raw, variabel = 'x') {
  const v = String(variabel || 'x').toLowerCase();
  const input = normaliserTegn(raw).trim().replace(/(?<=\d)[ \u00a0\u202f](?=\d{3}(?:[ \u00a0\u202f]\d{3})*(?:[^\d]|$))/g, '');
  if (!input) stopp('Skriv et matematisk uttrykk på linjen.');
  if (input.length > 220) stopp('Uttrykket på linjen er for langt.');
  const tokens = input.match(/(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:[eE][+-]?\d+)?|\S/gu) || [];
  let pos = 0;
  let antallVar = 0;
  const erTall = s => typeof s === 'string' && /^[\d.,]/.test(s);

  function atom() {
    const t = tokens[pos++];
    if (t && t.toLowerCase() === v) { antallVar++; return [NULL, EN]; }
    if (erTall(t) && /\d/.test(t)) return [desimalTilBrok(t)];
    if (t === '(') {
      const p = sum();
      if (tokens[pos++] !== ')') stopp('Kontroller at parentesene er lukket.');
      return p;
    }
    stopp(`Uventet tegn «${t ?? ''}». Bruk tall, ${v}, parenteser og regnetegn.`);
  }

  function potens() {
    const p = atom();
    if (tokens[pos] !== '^') return p;
    pos++;
    const forAnt = antallVar;
    const [eks] = fortegn();
    if (antallVar !== forAnt || eks[1] !== 1n || abs(eks[0]) > 16n) {
      stopp('Eksponenten må være et heltall fra −16 til 16.');
    }
    if (eks[0] === 0n && p.length === 1 && erNull(p[0])) stopp('0⁰ er ikke definert.');
    if (eks[0] < 0n && p.length > 1) stopp(`Negativ eksponent på ${v} gir en rasjonal brøk og støttes ikke som polynomsteg.`);
    const base = eks[0] < 0n ? [del(EN, p[0])] : p;
    let r = [EN];
    for (let i = 0; i < Number(abs(eks[0])); i++) r = produkt(r, base);
    return r;
  }

  function fortegn() {
    if (!['-', '+'].includes(tokens[pos])) return potens();
    const tegn = tokens[pos++];
    const p = fortegn();
    return tegn === '-' ? p.map(([a, b]) => [-a, b]) : p;
  }

  function ledd() {
    let p = fortegn();
    for (;;) {
      let op = tokens[pos];
      if (op === '*' || op === '/') pos++;
      else if (op === '(' || (op && op.toLowerCase() === v)) op = '*';
      else break;
      const forAnt = antallVar;
      const q = fortegn();
      if (op === '/') {
        if (antallVar !== forAnt) stopp(`Kan ikke dele på et uttrykk med ${v} i polynommodus.`);
        p = produkt(p, [del(EN, q[0])]);
      } else {
        p = produkt(p, q);
      }
    }
    return p;
  }

  function sum() {
    let p = ledd();
    while (['+', '-'].includes(tokens[pos])) {
      const tegn = tokens[pos++];
      const q = ledd();
      p = tegn === '-' ? differanse(p, q) : summer(p, q);
    }
    return p;
  }

  const p = sum();
  if (pos !== tokens.length) stopp('Kontroller regnetegnene på linjen.');
  return p;
}

export function erLikePolynom(p, q) {
  if (p.length !== q.length) return false;
  return p.every((k, i) => likBrok(k, q[i]));
}

export function erEkvivalentUttrykk(a, b, variabel = 'x') {
  return erLikePolynom(parsePolynomEksakt(a, variabel), parsePolynomEksakt(b, variabel));
}

function normaliserLikning(p) {
  const t = trim(p);
  if (t.length === 1 && erNull(t[0])) return [NULL]; // 0 = 0 (identitet)
  const ledende = t.at(-1);
  return t.map(k => del(k, ledende));
}

export function parseLikningEksakt(raw, variabel = 'x') {
  const ren = String(raw ?? '').trim().replace(/^(?:⇔|<=>|=>|⇒)\s*/, '');
  const deler = ren.split('=');
  if (deler.length !== 2) stopp('En likningslinje må inneholde nøyaktig ett likhetstegn (=).');
  const venstre = parsePolynomEksakt(deler[0], variabel);
  const hoyre = parsePolynomEksakt(deler[1], variabel);
  const diff = differanse(venstre, hoyre);
  return { venstre, hoyre, diff, normalisert: normaliserLikning(diff) };
}

export function erEkvivalentLikning(a, b, variabel = 'x') {
  const la = parseLikningEksakt(a, variabel);
  const lb = parseLikningEksakt(b, variabel);
  const aUloselig = la.diff.length === 1 && !erNull(la.diff[0]);
  const bUloselig = lb.diff.length === 1 && !erNull(lb.diff[0]);
  if (aUloselig || bUloselig) return aUloselig && bUloselig;
  return erLikePolynom(la.normalisert, lb.normalisert);
}

function gradNavn(grad, v) {
  if (grad === 0) return 'konstantleddet';
  if (grad === 1) return `${v}-leddet`;
  return `${v}^${grad}-leddet`;
}

function formaterBrok([t, n]) {
  return n === 1n ? String(t) : `${t}/${n}`;
}

// Diagnostiserer den mest sannsynlige årsaken til at to påfølgende steg ikke er ekvivalente.
export function diagnostiserStegFeil(forrigeRaw, nesteRaw, modus = 'uttrykk', variabel = 'x') {
  const v = String(variabel || 'x').toLowerCase();

  if (modus === 'uttrykk') {
    const p = parsePolynomEksakt(forrigeRaw, v);
    const q = parsePolynomEksakt(nesteRaw, v);
    const d = differanse(p, q);
    const avvikGrader = d.map((k, i) => (!erNull(k) ? i : -1)).filter(i => i >= 0);

    // 1. Glemt kryssledd i kvadratsetning (p har x^2 og x-ledd, q mangler x-ledd)
    if (p.length >= 3 && avvikGrader.length === 1 && avvikGrader[0] === 1 && erNull(q[1] || NULL)) {
      return {
        kode: 'glemt_kryssledd',
        melding: `Det mangler et kryssledd i ${v}-leddet. Husk at $(a \\pm b)^2 = a^2 \\pm 2ab + b^2$.`
      };
    }

    // 2. Fortegnsfeil på kryssledd (q har motsatt fortegn på x-ledd)
    if (p.length >= 3 && avvikGrader.length === 1 && avvikGrader[0] === 1 && q[1] && likBrok(p[1], [-q[1][0], q[1][1]])) {
      return {
        kode: 'fortegn_kryssledd',
        melding: `Fortegnet foran ${v}-leddet er feil. Kontroller om det skal være pluss eller minus i midtleddet.`
      };
    }

    // 3. Glemt å gange inn i parentes eller fortegnsfeil på konstantledd
    if (avvikGrader.length === 1 && avvikGrader[0] === 0) {
      if (/\(/.test(forrigeRaw)) {
        return {
          kode: 'parentes_konstant',
          melding: `Konstantleddet stemmer ikke med linjen over. Kontroller om du ganget riktig inn i parentesen og passet på fortegnene.`
        };
      }
      return {
        kode: 'konstantfeil',
        melding: `Konstantleddet endret seg (avvik på ${formaterBrok(d[0])}). Sjekk addisjon og fortegn.`
      };
    }

    // 4. Feil i én spesifikk grad
    if (avvikGrader.length === 1) {
      return {
        kode: 'leddfeil',
        melding: `Koeffisienten i ${gradNavn(avvikGrader[0], v)} stemmer ikke med forrige linje.`
      };
    }

    return {
      kode: 'ikke_ekvivalent',
      melding: `Uttrykket er ikke ekvivalent med forrige linje (avvik i ${avvikGrader.map(g => gradNavn(g, v)).join(' og ')}).`
    };
  }

  // Likningsmodus
  const la = parseLikningEksakt(forrigeRaw, v);
  const lb = parseLikningEksakt(nesteRaw, v);

  // Sjekk fortegnsfeil ved flytting av konstantledd over likhetstegnet:
  // Hvis koeffisienten foran x (grad >= 1) er proporsjonal, men konstantleddet har feil fortegn
  if (la.diff.length === 2 && lb.diff.length === 2 && !erNull(la.diff[1]) && !erNull(lb.diff[1])) {
    const skala = del(lb.diff[1], la.diff[1]);
    const forventetKonst = ganger(la.diff[0], skala);
    const faktiskKonst = lb.diff[0];
    // Hvis et konstantledd ble flyttet uten å bytte fortegn, vil avviket ofte matche 2 * et av leddene på forrige linje
    const flyttKonstA = la.venstre[0] || NULL;
    const flyttKonstB = la.hoyre[0] || NULL;
    const avvik = minus(faktiskKonst, forventetKonst);
    const dobbelA = ganger([2n, 1n], ganger(flyttKonstA, skala));
    const dobbelB = ganger([2n, 1n], ganger(flyttKonstB, skala));
    if (likBrok(absBrok(avvik), absBrok(dobbelA)) || likBrok(absBrok(avvik), absBrok(dobbelB))) {
      return {
        kode: 'flytting_fortegn',
        melding: 'Det ser ut som et tall ble flyttet over likhetstegnet uten å skifte fortegn. Gjør samme operasjon på begge sider.'
      };
    }
    // Sjekk glemt deling/ganging på ene siden (f.eks. 2x = 6 -> x = 6)
    if (likBrok(lb.hoyre[0] || NULL, la.hoyre[0] || NULL) && !likBrok(skala, EN)) {
      return {
        kode: 'kun_en_side',
        melding: 'Du endret venstre side uten å gjøre samme operasjon på høyre side.'
      };
    }
    return {
      kode: 'konstant_likning',
      melding: `Likningen har ikke samme løsning som linjen over. Kontroller tallleddene når du samler ${v} på én side.`
    };
  }

  // Sjekk fortegnsfeil ved flytting av x-ledd over likhetstegnet
  if (la.diff.length === 2 && lb.diff.length === 2) {
    const aX = la.venstre[1] || NULL;
    const bX = la.hoyre[1] || NULL;
    if (likBrok(absBrok(lb.diff[1]), absBrok(pluss(aX, bX))) && !erNull(aX) && !erNull(bX)) {
      return {
        kode: 'flytting_x_fortegn',
        melding: `Det ser ut som du la sammen ${v}-leddene i stedet for å trekke fra da du flyttet over likhetstegnet.`
      };
    }
  }

  return {
    kode: 'likning_ikke_ekvivalent',
    melding: 'Denne likningen er ikke ekvivalent med forrige linje. Kontroller at du har utført samme operasjon på begge sider.'
  };
}

function absBrok([t, n]) {
  return [abs(t), n];
}

function erIsolertLosning(eq, variabel = 'x') {
  const v = String(variabel || 'x').toLowerCase();
  const venstreErX = eq.venstre.length === 2 && erNull(eq.venstre[0]) && likBrok(eq.venstre[1], EN) && eq.hoyre.length === 1;
  const hoyreErX = eq.hoyre.length === 2 && erNull(eq.hoyre[0]) && likBrok(eq.hoyre[1], EN) && eq.venstre.length === 1;
  return venstreErX || hoyreErX;
}

export function vurderUtregning({ modus = 'uttrykk', start, maal = '', linjer = [], variabel = 'x' } = {}) {
  const reneLinjer = (Array.isArray(linjer) ? linjer : String(linjer || '').split(/\r?\n/))
    .map(l => l.trim())
    .filter(Boolean);

  if (!start || !String(start).trim()) {
    return { gyldig: false, fullfort: false, steg: [], oppsummering: 'Mangler startuttrykk.' };
  }
  if (!reneLinjer.length) {
    return { gyldig: false, fullfort: false, steg: [], oppsummering: 'Skriv minst ett mellomregningssteg.' };
  }

  const steg = [];
  let forrige = String(start).trim();
  let alleGyldige = true;

  for (let i = 0; i < reneLinjer.length; i++) {
    const linje = reneLinjer[i];
    try {
      if (modus === 'likning') {
        parseLikningEksakt(forrige, variabel);
        parseLikningEksakt(linje, variabel);
        const identiskTekst = normaliserTegn(forrige).replace(/\s+/g, '') === normaliserTegn(linje).replace(/\s+/g, '');
        if (identiskTekst) {
          steg.push({ indeks: i, linje, status: 'identisk', feilkode: 'identisk', melding: 'Samme likning som forrige linje – prøv å forenkle videre.' });
        } else if (erEkvivalentLikning(forrige, linje, variabel)) {
          steg.push({ indeks: i, linje, status: 'ok', feilkode: '', melding: 'Ekvivalent steg.' });
          forrige = linje;
        } else {
          const diag = diagnostiserStegFeil(forrige, linje, 'likning', variabel);
          steg.push({ indeks: i, linje, status: 'feil', feilkode: diag.kode, melding: diag.melding });
          alleGyldige = false;
        }
      } else {
        const pForrige = parsePolynomEksakt(forrige, variabel);
        const pDenne = parsePolynomEksakt(linje, variabel);
        if (erLikePolynom(pForrige, pDenne)) {
          const identiskTekst = normaliserTegn(forrige).replace(/\s+/g, '') === normaliserTegn(linje).replace(/\s+/g, '');
          if (identiskTekst) {
            steg.push({ indeks: i, linje, status: 'identisk', feilkode: 'identisk', melding: 'Linjen er uendret fra forrige steg.' });
          } else {
            steg.push({ indeks: i, linje, status: 'ok', feilkode: '', melding: 'Ekvivalent omforming.' });
            forrige = linje;
          }
        } else {
          const diag = diagnostiserStegFeil(forrige, linje, 'uttrykk', variabel);
          steg.push({ indeks: i, linje, status: 'feil', feilkode: diag.kode, melding: diag.melding });
          alleGyldige = false;
        }
      }
    } catch (err) {
      steg.push({ indeks: i, linje, status: 'ugyldig', feilkode: 'syntaks', melding: err.message });
      alleGyldige = false;
    }
  }

  let fullfort = false;
  if (alleGyldige) {
    const siste = reneLinjer.at(-1);
    if (modus === 'likning') {
      const lSiste = parseLikningEksakt(siste, variabel);
      const isolert = erIsolertLosning(lSiste, variabel);
      fullfort = isolert && (!maal || erEkvivalentLikning(siste, maal, variabel));
    } else if (maal) {
      const utenParenteser = !siste.includes('(');
      fullfort = erEkvivalentUttrykk(siste, maal, variabel) && utenParenteser;
    } else {
      fullfort = steg.some(s => s.status === 'ok');
    }
  }

  const forsteFeil = steg.find(s => s.status === 'feil' || s.status === 'ugyldig');
  const oppsummering = fullfort
    ? 'Flott! Hvert steg er matematisk ekvivalent, og du har nådd riktig sluttform.'
    : forsteFeil
      ? `Feil på linje ${forsteFeil.indeks + 1}: ${forsteFeil.melding}`
      : modus === 'likning'
        ? `Alle stegene så langt stemmer! Fortsett til du har ${variabel} alene på én side.`
        : 'Alle stegene så langt stemmer! Forenkle helt ut (uten parenteser) for å fullføre.';

  return {
    gyldig: alleGyldige,
    fullfort,
    steg,
    forsteFeil: forsteFeil || null,
    oppsummering
  };
}

// Innebygde øvingsoppgaver for det interaktive steg-for-steg-verkstedet i 1T
export const STEG_OPPGAVER = [
  {
    id: 'kvadrat-1',
    tittel: 'Gang ut og trekk sammen',
    modus: 'uttrykk',
    oppgave: 'Forenkle $(x + 3)^2 - 9$ steg for steg.',
    start: '(x + 3)^2 - 9',
    maal: 'x^2 + 6x',
    eksempel: 'x^2 + 6x + 9 - 9\nx^2 + 6x'
  },
  {
    id: 'parentes-1',
    tittel: 'Negativ parentes',
    modus: 'uttrykk',
    oppgave: 'Forenkle $3(2x - 1) - (x - 5)$ steg for steg.',
    start: '3(2x - 1) - (x - 5)',
    maal: '5x + 2',
    eksempel: '6x - 3 - x + 5\n5x + 2'
  },
  {
    id: 'likning-1',
    tittel: 'Lineær likning med parentes',
    modus: 'likning',
    oppgave: 'Løs likningen $4(x - 2) = 2x + 6$ linje for linje.',
    start: '4(x - 2) = 2x + 6',
    maal: 'x = 7',
    eksempel: '4x - 8 = 2x + 6\n2x = 14\nx = 7'
  },
  {
    id: 'likning-2',
    tittel: 'Likning med brøk',
    modus: 'likning',
    oppgave: 'Løs likningen $\\frac{2x - 1}{3} = x - 2$ linje for linje.',
    start: '(2x - 1)/3 = x - 2',
    maal: 'x = 5',
    eksempel: '2x - 1 = 3x - 6\n5 = x\nx = 5'
  }
];

export function utregningSide() {
  const valg = STEG_OPPGAVER.map((o, i) => `<option value="${e(o.id)}"${i === 0 ? ' selected' : ''}>${e(o.tittel)} (${o.modus === 'likning' ? 'likning' : 'uttrykk'})</option>`).join('');
  const forste = STEG_OPPGAVER[0];
  return `<nav class="breadcrumb" aria-label="Sti"><a href="#oversikt">Oversikt</a><span aria-hidden="true">/</span>Steg-for-steg</nav>
    <header class="page-head"><span class="eyebrow">Eksakt algebra-kontroll</span><h1>Regn steg for steg</h1><p>Skriv én mellomregning per linje. Motoren kontrollerer ekvivalens eksakt mellom hvert steg og peker ut hvor en eventuell feil oppstod.</p></header>
    <div class="stack">
      <section class="pane" data-utregning-rot>
        <label>Velg oppgave <select data-utregning-valg>${valg}</select></label>
        <p class="utregning-oppgave" data-utregning-tekst>${mathHtml(forste.oppgave)}</p>
        <p class="track">Startlinje: <code data-utregning-start>${e(forste.start)}</code></p>
        <label for="utregning-linjer">Dine mellomregninger (én linje per steg)</label>
        <textarea id="utregning-linjer" rows="5" placeholder="Skriv første steg her …" data-utregning-input></textarea>
        <div class="actions">
          <button type="button" class="button solid" data-utregning-sjekk>Kontroller alle steg</button>
          <button type="button" class="button outline" data-utregning-eksempel>Fyll inn eksempelutregning</button>
        </div>
        <div class="utregning-resultat" aria-live="polite" data-utregning-ut></div>
      </section>
    </div>`;
}

export function monterUtregning(root) {
  const box = root.querySelector('[data-utregning-rot]');
  if (!box) return;
  const valg = box.querySelector('[data-utregning-valg]');
  const tekst = box.querySelector('[data-utregning-tekst]');
  const startEl = box.querySelector('[data-utregning-start]');
  const input = box.querySelector('[data-utregning-input]');
  const ut = box.querySelector('[data-utregning-ut]');

  const aktiv = () => STEG_OPPGAVER.find(o => o.id === valg.value) || STEG_OPPGAVER[0];

  valg.addEventListener('change', () => {
    const o = aktiv();
    tekst.innerHTML = mathHtml(o.oppgave);
    startEl.textContent = o.start;
    input.value = '';
    ut.innerHTML = '';
  });

  box.querySelector('[data-utregning-eksempel]').addEventListener('click', () => {
    input.value = aktiv().eksempel;
  });

  box.querySelector('[data-utregning-sjekk]').addEventListener('click', () => {
    const o = aktiv();
    const res = vurderUtregning({ modus: o.modus, start: o.start, maal: o.maal, linjer: input.value });
    const rader = res.steg.map(s => {
      const ikon = s.status === 'ok' ? '✓' : s.status === 'identisk' ? '•' : '✗';
      return `<li class="steg-${e(s.status)}"><strong>${ikon} Linje ${s.indeks + 1}:</strong> <code>${e(s.linje)}</code> — ${mathHtml(s.melding)}</li>`;
    }).join('');
    const sokratisk = res.forsteFeil
      ? genererSokratiskVeiledning({
          oppgave: { sporsmal: o.oppgave },
          elevsvar: res.forsteFeil.linje,
          stegDiagnose: res.forsteFeil,
          ferdighetId: o.modus === 'likning' ? 'likninger/1' : 'algebra/3'
        })
      : null;
    const veiledningHtml = sokratisk
      ? `<div class="pane sokratisk-boks"><strong>Tenk videre:</strong> ${mathHtml(sokratisk.sporsmal)}</div>`
      : '';
    ut.innerHTML = `<p class="feedback" data-state="${res.fullfort ? 'ok' : res.gyldig ? 'info' : 'error'}">${mathHtml(res.oppsummering)}</p>${veiledningHtml}<ol class="steg-liste">${rader}</ol>`;
  });
}
