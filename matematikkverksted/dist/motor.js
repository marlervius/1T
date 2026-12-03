// Svarretting i et avgrenset språk. Brøker og polynomkoeffisienter regnes eksakt.
import { DAG_MS, TRINN_NAVN_1T, beregnMestring, erSelvkorrigert, erSelvstendig } from './mestring.js';

const grense = 10n ** 150n;
const stopp = melding => { throw new Error(melding); };
const abs = x => x < 0n ? -x : x;

function brøk(t, n = 1n) {
  if (n === 0n) stopp('Divisjon med null er udefinert. Kontroller nevneren.');
  if (n < 0n) { t = -t; n = -n; }
  let a = abs(t), b = n;
  while (b) [a, b] = [b, a % b];
  t /= a; n /= a;
  if (abs(t) > grense || n > grense) stopp('Tallene i mellomregningen ble for store. Forenkle uttrykket først.');
  return [t, n];
}
const pluss = ([a, b], [c, d]) => brøk(a*d + b*c, b*d);
const ganger = ([a, b], [c, d]) => brøk(a*c, b*d);
const nullBrøk = [0n, 1n], en = [1n, 1n];

function desimal(literal) {
  const [mantisse, exp = '0'] = literal.toLowerCase().replace(',', '.').split('e');
  const [hel, des = ''] = mantisse.split('.');
  const skala = des.length - Number(exp);
  if (Math.abs(skala) > 150) stopp('Eksponenten er for stor for dette svarfeltet.');
  const heltall = BigInt(hel + des);
  return skala < 0 ? brøk(heltall * 10n ** BigInt(-skala)) : brøk(heltall, 10n ** BigInt(skala));
}
function trim(coeff) {
  while (coeff.length > 1 && coeff.at(-1)[0] === 0n) coeff.pop();
  return coeff;
}
function summer(p, q) {
  return trim(Array.from({length: Math.max(p.length, q.length)}, (_, i) =>
    pluss(p[i] || nullBrøk, q[i] || nullBrøk)));
}
function produkt(p, q) {
  if (p.length + q.length - 2 > 24) stopp('Dette feltet støtter polynomer til og med grad 24.');
  const r = Array(p.length + q.length - 1).fill(nullBrøk);
  p.forEach((a, i) => q.forEach((b, j) => { r[i+j] = pluss(r[i+j], ganger(a,b)); }));
  return trim(r);
}
function normaliser(s) {
  const opphøyd = {'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-'};
  return s.replace(/[−–]/g, '-').replace(/[·×]/g, '*').replace(/÷/g, '/').replace(/\*\*/g,'^')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, m => '^' + [...m].map(c => opphøyd[c]).join(''));
}
function polynom(raw, tillatX) {
  const input = normaliser(raw).trim().replace(/(?<=\d)[ \u00a0\u202f](?=\d{3}(?:[ \u00a0\u202f]\d{3})*(?:[^\d]|$))/g,'');
  if (input.length > 200) stopp('Uttrykket er for langt. Forenkle mellomregningene først.');
  const tokens = input.match(/(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:[eE][+-]?\d+)?|\S/gu) || [];
  let pos = 0, antallX = 0;
  const talltegn = s => typeof s === 'string' && /^[\d.,]/.test(s);
  function atom() {
    const t = tokens[pos++];
    if (t === 'x' && tillatX) { antallX++; return [nullBrøk, en]; }
    if (talltegn(t) && /\d/.test(t)) return [desimal(t)];
    if (t === '(') {
      const p = sum();
      if (tokens[pos++] !== ')') stopp('Kontroller at parentesene er lukket.');
      return p;
    }
    stopp(tillatX ? 'Bruk tall, x, parenteser og regnetegn i polynomet.' : 'Skriv et tall eller et regneuttrykk med tall.');
  }
  function potens() {
    const p = atom();
    if (tokens[pos] !== '^') return p;
    pos++;
    const før = antallX;
    const [eks] = fortegn();
    if (antallX !== før || eks[1] !== 1n || abs(eks[0]) > 24n)
      stopp('Her må eksponenten være et heltall fra −24 til 24.');
    if (eks[0] === 0n && p.length === 1 && p[0][0] === 0n) stopp('Uttrykket 0⁰ er ikke definert i dette feltet.');
    if (eks[0] < 0n && p.length > 1) stopp('En negativ eksponent på et x-uttrykk gir en nevner. Skriv svaret som polynom.');
    const base = eks[0] < 0n ? [brøk(p[0][1], p[0][0])] : p;
    let r = [en];
    for (let i = 0; i < Number(abs(eks[0])); i++) r = produkt(r, base);
    return r;
  }
  function fortegn() {
    if (!['-', '+'].includes(tokens[pos])) return potens();
    const tegn = tokens[pos++];
    const p = fortegn();
    return tegn === '-' ? p.map(([a,b]) => [-a,b]) : p;
  }
  function ledd() {
    let p = fortegn();
    for (;;) {
      let op = tokens[pos];
      if (op === '*' || op === '/') pos++;
      else if (op === '(' || op === 'x') op = '*';
      else break;
      const før = antallX;
      const q = fortegn();
      if (op === '/') {
        if (antallX !== før) stopp('En nevner med x kan endre definisjonsmengden. Dette feltet ber om et polynom som gjelder for alle reelle x.');
        p = produkt(p, [brøk(q[0][1], q[0][0])]);
      } else p = produkt(p, q);
    }
    return p;
  }
  function sum() {
    let p = ledd();
    while (['+', '-'].includes(tokens[pos])) {
      const tegn = tokens[pos++];
      const q = ledd();
      p = summer(p, tegn === '-' ? q.map(([a,b]) => [-a,b]) : q);
    }
    return p;
  }
  const p = sum();
  if (pos !== tokens.length) stopp('Kontroller regnetegnene mellom leddene.');
  return p;
}

function sammeTall(r, fasit) {
  if (r === Infinity || r === -Infinity) return r === fasit;
  if (!Number.isFinite(fasit)) return false;
  const [a,b] = desimal(String(fasit));
  if (r[0]*b === a*r[1]) return true;
  // JS-genererte brøksvar kan være avrundet i innholdsfilen (f.eks. 1/3).
  // Heltall og endelige, korte desimalfasiter sammenlignes alltid eksakt.
  if (Number.isInteger(fasit) || !/\d{13}/.test(String(fasit).split('.')[1] || '')) return false;
  return Math.abs(Number(r[0])/Number(r[1]) - fasit) <= 2*Number.EPSILON*Math.abs(fasit);
}
function skalar(s) { return polynom(s, false)[0]; }
function mengde(input) {
  let s = input.trim().replace(/^\s*(?:[xX]\s*∈|[LlSs]\s*=)\s*/, '');
  if (/^(?:∅|\{\s*\}|tom(?: mengde)?|ingen(?: løsninger)?)$/i.test(s)) return [];
  if (s.startsWith('{') || s.endsWith('}')) {
    if (!s.startsWith('{') || !s.endsWith('}')) stopp('Lukk mengden med en krøllparentes.');
    s = s.slice(1,-1);
  }
  // Semikolon er entydig ved norsk desimalkomma. Også «1, 2» og «1 og 2» støttes.
  const deler = /;/.test(s) ? s.split(';') : s.split(/,\s+|\s+(?:og|eller)\s+/i);
  const svar = deler.map(x => skalar(x.trim().replace(/^x\s*=\s*/i, '')));
  return svar.filter(([a,b], i) => !svar.slice(0,i).some(([c,d]) => a*d === c*b));
}
function grenseverdi(s) {
  const t = s.trim().toLowerCase();
  if (/^[+]?(?:∞|inf(?:inity)?|infty|uendelig)$/.test(t)) return Infinity;
  if (/^-(?:∞|inf(?:inity)?|infty|uendelig)$/.test(t)) return -Infinity;
  return skalar(t);
}
function sammenlign(a,b) {
  if (a === b) return 0;
  if (a === -Infinity || b === Infinity) return -1;
  if (a === Infinity || b === -Infinity) return 1;
  const d = a[0]*b[1] - b[0]*a[1];
  return d < 0n ? -1 : d > 0n ? 1 : 0;
}
function intervall(input) {
  let s = normaliser(input).trim().replace(/^x\s*∈\s*/i, '').replace(/≤/g,'<=').replace(/≥/g,'>=');
  if (/^(?:ℝ|R)$/.test(s)) return {lo:-Infinity,hi:Infinity,lc:false,hc:false};
  let lo = -Infinity, hi = Infinity, lc = false, hc = false;
  if (s.includes('x')) {
    const deler = s.split(/(<=|>=|<|>)/).map(x=>x.trim());
    if (![3,5].includes(deler.length) || (deler.length===5 && deler[2]!=='x')) stopp('Skriv for eksempel −2 < x ≤ 4.');
    for (let i=0; i<deler.length-1; i+=2) {
      const [a,op,b] = deler.slice(i,i+3);
      if ((a==='x')===(b==='x')) stopp('Skriv en grense på hver side av x.');
      const øvre = a === 'x' ? op[0] === '<' : op[0] === '>';
      const n = grenseverdi(a === 'x' ? b : a);
      if (øvre && hi === Infinity) {hi=n; hc=op.includes('=');}
      else if (!øvre && lo === -Infinity) {lo=n; lc=op.includes('=');}
      else stopp('Skriv hvert endepunkt én gang.');
    }
  } else {
    const start = s[0], slutt = s.at(-1);
    if (!['[','(',']','⟨','<'].includes(start) || ![']',')','[','⟩','>'].includes(slutt))
      stopp('Skriv intervallet som [1; 3), eller bruk ulikheter med x.');
    lc = start === '['; hc = slutt === ']';
    s = s.slice(1,-1);
    const grenser = s.includes(';') ? s.split(';') : s.split(',');
    if (grenser.length !== 2) stopp('Skill endepunktene med semikolon, for eksempel [0,5; 2).');
    [lo,hi] = grenser.map(grenseverdi);
  }
  if ((lo === -Infinity && lc) || (hi === Infinity && hc))
    stopp('Uendelig er ingen tallverdi. Sett en åpen grense der intervallet fortsetter uten ende.');
  const orden = sammenlign(lo,hi);
  if (orden > 0 || (orden === 0 && (!lc || !hc))) stopp('Kontroller rekkefølgen på endepunktene. Intervallet her skal ha minst én verdi.');
  return {lo,hi,lc,hc};
}

function tallnøkkel(tall) {
  return Array.isArray(tall) ? tall.join('/') : String(tall);
}

function forkortetBrøksvar(s, [t, n]) {
  const deler = normaliser(s).match(/^([+-]?\s*\d+)\s*\/\s*([+-]?\s*\d+)$/);
  if (!deler) return '';
  const nevner = BigInt(deler[2].replace(/\s/g,''));
  const faktor = abs(nevner) / n;
  if (faktor < 2n) return '';
  const enkel = n===1n ? String(t) : `${t<0n?'-':''}\\frac{${abs(t)}}{${n}}`;
  return `Riktig verdi. Forkort brøken ved å dele teller og nevner på ${faktor}. Da får du $${enkel}$.`;
}

function automatiskFeilDiagnose(type, elevVerdi, fasit, passer, råstreng) {
  const tryggPasser = v => {
    try { return passer(v); } catch { return false; }
  };

  if (type === 'tall') {
    if (!Number.isFinite(fasit) || fasit === 0) return null;
    if (tryggPasser(-fasit)) {
      return {
        tekst: 'Tallstørrelsen stemmer, men fortegnet er motsatt. Kontroller minustegnene i utregningen.',
        krav: 'grunnlag/1'
      };
    }
    if (Math.abs(fasit) !== 1 && (tryggPasser(1 / fasit) || tryggPasser(-1 / fasit))) {
      return tryggPasser(1 / fasit)
        ? {
          tekst: 'Svaret er den omvendte verdien (teller og nevner er byttet om). Kontroller hvilken størrelse du deler på.',
          krav: 'grunnlag/1'
        }
        : {
          tekst: 'Svaret er den omvendte verdien og har motsatt fortegn. Kontroller både divisjonen og fortegnene.',
          krav: 'grunnlag/1'
        };
    }
    if ([10, 100, 0.1, 0.01].some(k => tryggPasser(fasit * k))) {
      return {
        tekst: 'Sifrene stemmer, men svaret er forskjøvet med en faktor på 10 eller 100. Sjekk desimalkomma, prosent eller enhet.'
      };
    }
    if (tryggPasser(fasit * 2) || tryggPasser(fasit / 2)) {
      return {
        tekst: 'Svaret er dobbelt så stort eller halvparten av riktig verdi. Sjekk om en faktor 2 mangler eller er regnet dobbelt.'
      };
    }
    const elevTall = Number(elevVerdi[0]) / Number(elevVerdi[1]);
    if (
      Number.isFinite(elevTall) &&
      !Number.isInteger(fasit) &&
      /[.,]/.test(råstreng) &&
      Math.abs(elevTall - fasit) <= 0.015 * Math.max(1, Math.abs(fasit))
    ) {
      return {
        tekst: 'Verdien ligger svært nær fasiten. Sjekk om du har avrundet underveis, eller skriv svaret som eksakt brøk der det passer.'
      };
    }
    return null;
  }

  if (type === 'polynom') {
    if (!Array.isArray(fasit)) return null;
    if (fasit.some(c => c !== 0) && tryggPasser(fasit.map(c => -c))) {
      return {
        tekst: 'Alle leddene har motsatt fortegn av fasiten. Kontroller fortegnet foran parentesen eller uttrykket.',
        krav: 'grunnlag/2'
      };
    }
    const len = Math.max(elevVerdi.length, fasit.length);
    const avvik = [];
    for (let i = 0; i < len; i++) {
      if (!sammeTall(elevVerdi[i] || nullBrøk, fasit[i] ?? 0)) avvik.push(i);
    }
    if (avvik.length === 1 && len >= 2) {
      const k = avvik[0];
      const fK = fasit[k] ?? 0;
      const eK = elevVerdi[k] || nullBrøk;
      if (k === 0) {
        return fK !== 0 && sammeTall(eK, -fK)
          ? { tekst: 'Leddene med x stemmer, men konstantleddet har feil fortegn.', krav: 'grunnlag/2' }
          : { tekst: 'Leddene med x er riktige! Kontroller bare utregningen av konstantleddet.' };
      }
      const leddNavn = k === 1 ? 'x-leddet' : `x^${k}-leddet`;
      if (fK !== 0 && eK[0] === 0n) {
        return {
          tekst: `De øvrige leddene stemmer, men ${leddNavn} mangler (sjekk kryssledd eller samling av like ledd).`,
          krav: 'grunnlag/2'
        };
      }
      if (fK !== 0 && sammeTall(eK, -fK)) {
        return { tekst: `Nesten riktig! Bare fortegnet foran ${leddNavn} avviker.`, krav: 'grunnlag/2' };
      }
      return { tekst: `De øvrige leddene stemmer — kontroller bare koeffisienten foran ${leddNavn}.` };
    }
    let top = -1;
    for (let i = fasit.length - 1; i >= 0; i--) {
      if (fasit[i] !== 0) { top = i; break; }
    }
    if (top >= 1 && elevVerdi.length === fasit.length && (elevVerdi[top]?.[0] ?? 0n) !== 0n) {
      const skala = (Number(elevVerdi[top][0]) / Number(elevVerdi[top][1])) / fasit[top];
      if (Number.isFinite(skala) && skala !== 0 && skala !== 1 && skala !== -1 && tryggPasser(fasit.map(c => c * skala))) {
        return { tekst: 'Uttrykket har riktig form og nullpunkter, men mangler eller har en ekstra tallfaktor foran.' };
      }
    }
    return null;
  }

  if (type === 'mengde') {
    if (!Array.isArray(fasit)) return null;
    const unik = [...new Set(fasit)];
    if (unik.length > 0 && unik.some(x => x !== 0) && tryggPasser(unik.map(x => -x))) {
      return {
        tekst: 'Størrelsen på løsningene stemmer, men fortegnene er motsatte. Kontroller hva som gjør hver faktor lik null.'
      };
    }
    if (elevVerdi.length > 0 && elevVerdi.length < unik.length && elevVerdi.every(r => unik.some(t => sammeTall(r, t)))) {
      return {
        tekst: 'Løsningen du fant stemmer, men likningen har flere løsninger. Sjekk om du har glemt en rot eller delt på et uttrykk som kan være null.'
      };
    }
    if (unik.length > 0 && elevVerdi.length > unik.length && unik.every(t => elevVerdi.some(r => sammeTall(r, t)))) {
      return {
        tekst: 'De gyldige løsningene er med, men du har også tatt med en verdi som ikke passer (sjekk f.eks. om nevneren blir null).',
        krav: 'grunnlag/3'
      };
    }
    return null;
  }

  if (type === 'intervall') {
    if (!fasit) return null;
    if (sammeTall(elevVerdi.lo, fasit.lo) && sammeTall(elevVerdi.hi, fasit.hi)) {
      return {
        tekst: 'Endepunktene er helt riktige! Kontroller bare om grensene skal være med eller utelukket (streng ulikhet eller null i nevneren).',
        krav: 'likninger/3'
      };
    }
    if (
      (elevVerdi.lo === -Infinity && fasit.hi === Infinity && sammeTall(elevVerdi.hi, fasit.lo)) ||
      (elevVerdi.hi === Infinity && fasit.lo === -Infinity && sammeTall(elevVerdi.lo, fasit.hi))
    ) {
      return {
        tekst: 'Grenseverdien stemmer, men intervallet peker til motsatt side på tallinja. Husk å snu ulikhetstegnet når du deler eller ganger med et negativt tall.',
        krav: 'grunnlag/1'
      };
    }
    if (
      Number.isFinite(fasit.lo) &&
      Number.isFinite(fasit.hi) &&
      (fasit.lo !== 0 || fasit.hi !== 0) &&
      sammeTall(elevVerdi.lo, -fasit.hi) &&
      sammeTall(elevVerdi.hi, -fasit.lo)
    ) {
      return {
        tekst: 'Endepunktene har motsatt fortegn av fasiten. Kontroller nullpunktene før du setter opp fortegnslinja.'
      };
    }
  }
  return null;
}

export function vurder(oppgave, råstreng, medSvarenøkkel = false) {
  const s = String(råstreng ?? '').trim();
  const type = oppgave.type || 'tall';
  try {
    if (!s || s.length>260) stopp(s ? 'Svaret er for langt. Skriv resultatet i kortere form.' : 'Skriv inn eller velg et svar først.');
    let passer, svarnøkkel, forkorting, elevVerdi;
    if (type === 'valg') {
      if (!oppgave.valg?.includes(s)) stopp('Velg ett av svaralternativene.');
      elevVerdi = s;
      passer = fasit => s === fasit;
      svarnøkkel = s;
    } else if (type === 'tall') {
      const tall = skalar(s);
      elevVerdi = tall;
      passer = fasit => sammeTall(tall, fasit);
      svarnøkkel = tallnøkkel(tall);
      forkorting = () => forkortetBrøksvar(s,tall);
    } else if (type === 'polynom') {
      const p = polynom(s, true);
      elevVerdi = p;
      passer = fasit => Array.isArray(fasit) && Array.from({length:Math.max(p.length,fasit.length)}, (_,i) =>
        sammeTall(p[i] || nullBrøk, fasit[i] ?? 0)).every(Boolean);
      svarnøkkel = p.map(tallnøkkel).join(';');
    } else if (type === 'mengde') {
      const m = mengde(s);
      elevVerdi = m;
      passer = fasit => Array.isArray(fasit) && new Set(fasit).size===m.length &&
        [...new Set(fasit)].every(t => m.some(r => sammeTall(r,t)));
      svarnøkkel = m.map(tallnøkkel).sort().join(';');
    } else if (type === 'intervall') {
      const v = intervall(s);
      elevVerdi = v;
      passer = f => f && v.lc===f.lc && v.hc===f.hc && sammeTall(v.lo,f.lo) && sammeTall(v.hi,f.hi);
      svarnøkkel = [tallnøkkel(v.lo),tallnøkkel(v.hi),v.lc,v.hc].join(';');
    } else stopp('Denne oppgaven må vurderes sammen med en lærer.');
    const riktig = passer(oppgave.svar);
    const kjent = riktig ? null : oppgave.feil?.find(f => passer(f.verdi));
    const autoDiagnose = !riktig && !kjent ? automatiskFeilDiagnose(type, elevVerdi, oppgave.svar, passer, s) : null;
    const feilKrav = kjent?.krav || autoDiagnose?.krav;
    return {riktig,gyldig:true,melding:riktig ? forkorting?.() || 'Riktig. Sammenlign gjerne fremgangsmåten din med løsningen.' :
      kjent?.tekst || autoDiagnose?.tekst || 'Svaret stemmer ikke ennå. Se på det første steget eller åpne et hint.',
      ...(medSvarenøkkel ? {svarnøkkel, ...(feilKrav ? {feilKrav} : {})} : {})};
  } catch (feil) {
    return {riktig:false,gyldig:false,melding:feil.message};
  }
}

// Hvert loggelement gjelder én konkret oppgave. Ingen inferens fra svartid eller egenavkryssing.
function observasjoner(id, logg, nå) {
  return logg.filter(o => o && o.id === id && typeof o.variant === 'string' && o.variant &&
    [0,1,2].includes(o.nivaa) && typeof o.riktig==='boolean' && Number.isInteger(o.hint) && o.hint>=0 &&
    Number.isInteger(o.forsok) && (o.forsok>=1 || (o.forsok===0 && o.hint>0 && !o.riktig)) &&
    Number.isFinite(o.tid) && o.tid<=nå)
    .sort((a,b)=>a.tid-b.tid);
}
const normaliser1T = o => ({
  variant: o.variant,
  tid: o.tid,
  nivaa: o.nivaa,
  riktig: o.riktig,
  stotte: o.hint > 0,
  forsok: o.forsok
});
const selvstendig = o => erSelvstendig(normaliser1T(o));
const selvkorrigert = o => erSelvkorrigert(normaliser1T(o));

function analyserFull(funn, nå) {
  const m = beregnMestring(funn.map(normaliser1T), { now: nå });
  return { navn: TRINN_NAVN_1T[m.trinn], ...m };
}

export function profilFor(id, logg, now = Date.now()) {
  return analyserFull(observasjoner(id, logg, now), now);
}

export function statusFor(id, logg, now = Date.now()) {
  const { navn, trinn, forfalt, antall } = profilFor(id, logg, now);
  return { navn, trinn, forfalt, antall };
}

function byggKunnskapsgraf(ferdigheter, logg, now) {
  const profiler = new Map(ferdigheter.map(f => {
    const funn = observasjoner(f.id, logg, now);
    const m = analyserFull(funn, now);
    const s = { navn: m.navn, trinn: m.trinn, forfalt: m.forfalt, antall: m.antall };
    return [f.id, {
      f,
      funn,
      m,
      s,
      sist: funn.at(-1),
      krav: [],
      avhengige: [],
      tyngde: 0,
      feilTrykk: 0,
      implisittKompetanse: 0,
      grafKompetanse: m.effektivKompetanse
    }];
  }));

  for (const p of profiler.values()) {
    p.krav = (p.f.krav || []).filter(id => profiler.has(id));
    for (const kravId of p.krav) {
      profiler.get(kravId).avhengige.push(p.f.id);
    }
  }

  // Nedstrøms tyngde: hvor mange ferdigheter som direkte eller indirekte bygger på denne noden
  const etterkommereCache = new Map();
  function finnEtterkommere(id, besokt = new Set()) {
    if (etterkommereCache.has(id)) return etterkommereCache.get(id);
    if (besokt.has(id)) return new Set();
    const nesteBesokt = new Set(besokt);
    nesteBesokt.add(id);
    const samlet = new Set();
    const node = profiler.get(id);
    for (const avhId of node?.avhengige || []) {
      samlet.add(avhId);
      for (const videre of finnEtterkommere(avhId, nesteBesokt)) samlet.add(videre);
    }
    etterkommereCache.set(id, samlet);
    return samlet;
  }
  for (const p of profiler.values()) {
    p.tyngde = finnEtterkommere(p.f.id).size;
  }

  // Akkumuler historisk feiltrykk fra diagnostiske feil (nedvektet over tid og dersom utbedret i etterkant)
  for (const kilde of profiler.values()) {
    for (const o of kilde.funn) {
      if (selvstendig(o) || !o.feilKrav || !profiler.has(o.feilKrav)) continue;
      const mal = profiler.get(o.feilKrav);
      const alderDogn = Math.min(30, Math.max(0, now - o.tid) / DAG_MS);
      const utbedretEtterpaa = mal.funn.some(x => x.tid > o.tid && selvstendig(x));
      mal.feilTrykk += Math.pow(0.85, alderDogn) * (utbedretEtterpaa ? 0.25 : 1.0);
    }
  }

  // Oppover-propagering: sikker mestring i avanserte ferdigheter gir implisitt evidens for forkunnskaper
  const implisittCache = new Map();
  function implisittStyrke(id, besokt = new Set()) {
    if (implisittCache.has(id)) return implisittCache.get(id);
    if (besokt.has(id)) return 0;
    const nesteBesokt = new Set(besokt);
    nesteBesokt.add(id);
    const p = profiler.get(id);
    if (!p) return 0;
    const direkte = p.m.antall > 0 && (!p.sist || p.sist.riktig) ? p.m.effektivKompetanse : 0;
    let fraAvhengige = 0;
    for (const avhId of p.avhengige) {
      fraAvhengige = Math.max(fraAvhengige, 0.82 * implisittStyrke(avhId, nesteBesokt));
    }
    p.implisittKompetanse = fraAvhengige;
    const kombinert = Math.max(direkte, fraAvhengige);
    implisittCache.set(id, kombinert);
    return kombinert;
  }

  for (const p of profiler.values()) {
    implisittStyrke(p.f.id);
    if (p.m.antall === 0) {
      p.grafKompetanse = Math.max(0.25, p.implisittKompetanse);
    } else if (p.sist && !selvstendig(p.sist) && !selvkorrigert(p.sist)) {
      p.grafKompetanse = p.m.effektivKompetanse;
    } else {
      const implisittVekt = 0.30 * p.m.usikkerhet;
      p.grafKompetanse = (1 - implisittVekt) * p.m.effektivKompetanse +
        implisittVekt * Math.max(p.m.effektivKompetanse, p.implisittKompetanse);
    }
  }

  return profiler;
}

export function anbefal(ferdigheter, logg, now = Date.now(), onsketId = '') {
  if (!ferdigheter.length) return { id: '', nivaa: 1, grunn: 'Ingen ferdigheter er tilgjengelige.' };
  const profiler = byggKunnskapsgraf(ferdigheter, logg, now);
  const alle = [...profiler.values()];
  const valgt = profiler.get(onsketId);
  const siste = alle.filter(p => p.sist).sort((a, b) => b.sist.tid - a.sist.tid)[0];

  const klarFor = p => p.krav.every(id => {
    const k = profiler.get(id);
    return k ? (k.s.trinn >= 2 || (k.m.antall === 0 && k.implisittKompetanse >= 0.68)) : true;
  });

  const harSviktendeKrav = p => p.krav.some(id => {
    const k = profiler.get(id);
    return Boolean(k && k.m.antall > 0 && k.m.kompetanse < 0.35 && k.sist && !selvstendig(k.sist));
  });

  const forutsetningsStyrke = p => p.krav.length
    ? Math.min(...p.krav.map(id => profiler.get(id)?.grafKompetanse ?? 0.25))
    : 0.85;

  const kravVei = (p, nivaa, grunn, kilde = siste) => {
    const forklaring = kilde?.f.kravGrunn?.[p.f.id];
    return { id: p.f.id, nivaa, grunn: forklaring ? `${grunn} ${forklaring}` : grunn };
  };

  const vei = (p, grunn, tvungenValg = false) => {
    let nivaa = p.m.anbefaltNivaa;
    if (p.s.antall === 0) {
      if (tvungenValg && harSviktendeKrav(p)) nivaa = 0;
      else if (p.implisittKompetanse >= 0.82) nivaa = 2;
      else nivaa = 1;
    }

    if (grunn) return { id: p.f.id, nivaa, grunn };

    const sistSelvkorr = Boolean(p.sist && selvkorrigert(p.sist));
    const nedFraUtfordring = Boolean(p.sist && !selvstendig(p.sist) && p.sist.nivaa === 2 && nivaa === 1);
    const trengerStotte = Boolean(p.sist && !selvstendig(p.sist) && nivaa === 0);

    const forklaring = p.s.forfalt
      ? 'Det har gått tid. Løs en kontrolloppgave uten hint for å styrke langtidsminnet.'
      : sistSelvkorr
        ? 'Du rettet feilen selv på andre forsøk. Bekreft metoden på første forsøk i en ny variant.'
        : nedFraUtfordring
          ? 'Utfordringsoppgaven krevde litt mer arbeid. Vi sikrer kjernemetoden i ordinær vei først.'
          : trengerStotte
            ? 'Forrige forsøk trengte støtte. Prøv et kortere steg i samme tema.'
            : p.s.trinn >= 2 && nivaa === 2
              ? 'Du har løst ulike oppgaver selv. Utforsk en mer sammensatt variant.'
              : p.s.trinn === 1
                ? 'Prøv en ny variant, slik at du får brukt metoden på egen hånd.'
                : nivaa === 0
                  ? 'Vi starter med et støttesteg mens forkunnskapene bygges opp.'
                  : nivaa === 2
                    ? 'Du har vist sterk mestring i beslektede emner. Prøv en sammensatt variant direkte.'
                    : 'Start med en oppgave i den ordinære læringsveien. Du kan velge mer støtte underveis.';

    return { id: p.f.id, nivaa, grunn: forklaring };
  };

  if (valgt) return vei(valgt, '', true);

  if (!siste) {
    const startNode = alle.find(p => !p.f.id.startsWith('grunnlag/') && p.krav.every(k => k.startsWith('grunnlag/')))
      || alle.find(p => !p.f.id.startsWith('grunnlag/'))
      || alle[0];
    return vei(startNode);
  }

  // 1. Direkte diagnostisert misoppfatning fra forrige svar (med mindre eleven rettet den selv uten hint)
  if (siste.sist && !selvstendig(siste.sist) && !selvkorrigert(siste.sist) && siste.sist.feilKrav) {
    const øving = profiler.get(siste.sist.feilKrav);
    if (øving) {
      if (øving === siste) return vei(øving);
      const alleredeSolid = øving.s.trinn >= 2 && !øving.s.forfalt;
      // Når forkunnskapen allerede er mestret og eleven løste oppgaven med støtte, avbryter vi ikke flyten for én glipp
      if (!(alleredeSolid && siste.sist.riktig && øving.feilTrykk < 1.5)) {
        const nivaa = øving.s.trinn >= 2 || øving.m.kompetanse >= 0.68 ? 1 : 0;
        return kravVei(øving, nivaa, `Med utgangspunkt i svaret fra «${siste.f.kort}» får du øve på «${øving.f.kort}».`);
      }
    }
  }

  // 2. Fordelt repetisjon prioritert etter glemselskurvens hastegrad og ferdighetens betydning i grafen
  const forfalt = alle
    .filter(p => p.s.forfalt)
    .sort((a, b) => {
      const hasteA = (1 - a.m.gjenhenting) + 0.015 * a.tyngde;
      const hasteB = (1 - b.m.gjenhenting) + 0.015 * b.tyngde;
      if (Math.abs(hasteB - hasteA) > 0.02) return hasteB - hasteA;
      return a.sist.tid - b.sist.tid;
    })[0];
  if (forfalt) return vei(forfalt);

  // 3. Rotårsaksdiagnose ved svikt i uavklart ferdighet (men ikke ved selvkorrigering eller ren utfordringsstrekk)
  if (siste.sist && !selvstendig(siste.sist)) {
    const bareUtfordringsStrekk = siste.s.trinn >= 2 && siste.sist.nivaa === 2;
    if (!selvkorrigert(siste.sist) && !bareUtfordringsStrekk) {
      const kandidatKrav = siste.krav
        .map(id => profiler.get(id))
        .filter(k => k && k.s.trinn < 2 && k.implisittKompetanse < 0.72)
        .sort((a, b) => {
          const skaarA = a.feilTrykk * 0.5 + (1 - a.grafKompetanse) + 0.02 * a.tyngde;
          const skaarB = b.feilTrykk * 0.5 + (1 - b.grafKompetanse) + 0.02 * b.tyngde;
          return skaarB - skaarA;
        });

      let valgtKrav = kandidatKrav[0];
      let kildeNode = siste;
      // Spor ett ledd dypere dersom forkunnskapen selv bygger på en enda svakere, påbegynt rotferdighet
      if (valgtKrav) {
        const dypereRot = valgtKrav.krav
          .map(id => profiler.get(id))
          .filter(r => r && r.m.antall > 0 && r.s.trinn < 2 && r.m.kompetanse + 0.08 < valgtKrav.grafKompetanse)
          .sort((a, b) => a.m.kompetanse - b.m.kompetanse)[0];
        if (dypereRot) {
          kildeNode = valgtKrav;
          valgtKrav = dypereRot;
        }
        const nivaa = valgtKrav.m.kompetanse >= 0.55 ? 1 : 0;
        return kravVei(
          valgtKrav,
          nivaa,
          `Etter øving på «${siste.f.kort}» får du trene på forkunnskapen «${valgtKrav.f.kort}».`,
          kildeNode
        );
      }
    }
    return vei(siste);
  }

  // 4. Behold flyten i pågående ferdighet til den er konsolidert
  if (siste.s.trinn === 1) return vei(siste);

  // 5. Bro tilbake til målferdigheten når forkunnskapen nå er mestret
  if (siste.s.trinn >= 2) {
    const tilbake = alle
      .filter(p => p !== siste && p.sist && !selvstendig(p.sist) &&
        (p.sist.feilKrav === siste.f.id || p.krav.includes(siste.f.id)))
      .sort((a, b) => b.sist.tid - a.sist.tid)[0];
    if (tilbake) {
      const nivaa = tilbake.m.kompetanse >= 0.40 || klarFor(tilbake) ? 1 : 0;
      return {
        id: tilbake.f.id,
        nivaa,
        grunn: `Du har nå brukt «${siste.f.kort}» selvstendig. Prøv en ny oppgave i «${tilbake.f.kort}».`
      };
    }
  }

  // 6. Velg neste ferdighet i elevens nærmeste utviklingssone (ZPD-fronten)
  const erGrunnlag = p => p.f.id.startsWith('grunnlag/');
  const uavklarteFag = alle.filter(p => p.s.trinn < 2 && (!erGrunnlag(p) || p.s.antall > 0));
  const kandidater = uavklarteFag.length ? uavklarteFag : alle.filter(p => p.s.trinn < 2);

  if (kandidater.length) {
    const klare = kandidater.filter(klarFor);
    const utvalg = klare.length ? klare : kandidater;
    const neste = utvalg.slice().sort((a, b) => {
      const nytteA = (a.s.antall > 0 ? 2.0 : 0) - 1.2 * a.implisittKompetanse + 0.35 * forutsetningsStyrke(a) + 0.04 * a.tyngde;
      const nytteB = (b.s.antall > 0 ? 2.0 : 0) - 1.2 * b.implisittKompetanse + 0.35 * forutsetningsStyrke(b) + 0.04 * b.tyngde;
      return nytteB - nytteA;
    })[0];
    return vei(neste);
  }

  // 7. Vedlikehold når hele kurset er mestret: velg ferdigheten med lavest gjenhentingssannsynlighet
  const vedlikehold = alle.slice().sort((a, b) => {
    if (Math.abs(a.m.gjenhenting - b.m.gjenhenting) > 0.02) return a.m.gjenhenting - b.m.gjenhenting;
    return (a.sist?.tid ?? 0) - (b.sist?.tid ?? 0);
  })[0];
  return vei(vedlikehold);
}

// Adaptiv startkartlegging (Computerized Adaptive Testing – CAT) over kunnskapsgrafen.
// Velger neste spørsmål ved å maksimere forventet entropireduksjon på tvers av forfedre og etterkommere i DAG-en.
export function nesteKartlegging(ferdigheter = [], svar = [], maksSporsmal = 6) {
  if (!ferdigheter.length) {
    return { ferdig: true, id: '', nivaa: 1, grunn: 'Ingen ferdigheter tilgjengelige.', antallPlanlagt: 0 };
  }

  const perId = new Map(ferdigheter.map(f => [f.id, f]));
  const kravKart = new Map();
  const avhengigeKart = new Map(ferdigheter.map(f => [f.id, []]));

  for (const f of ferdigheter) {
    const gyldigeKrav = (f.krav || []).filter(k => perId.has(k));
    kravKart.set(f.id, gyldigeKrav);
    for (const k of gyldigeKrav) avhengigeKart.get(k).push(f.id);
  }

  // Korteste avstand til alle forfedre og etterkommere via BFS
  function relasjoner(startId, naboKart) {
    const avstand = new Map();
    const ko = [[startId, 0]];
    while (ko.length) {
      const [id, d] = ko.shift();
      for (const nabo of naboKart.get(id) || []) {
        if (!avstand.has(nabo)) {
          avstand.set(nabo, d + 1);
          ko.push([nabo, d + 1]);
        }
      }
    }
    return avstand;
  }

  const forfedre = new Map(ferdigheter.map(f => [f.id, relasjoner(f.id, kravKart)]));
  const etterkommere = new Map(ferdigheter.map(f => [f.id, relasjoner(f.id, avhengigeKart)]));
  const pKart = new Map(ferdigheter.map(f => [f.id, 0.50]));

  const oppdaterOdds = (id, lr) => {
    const p = Math.max(0.03, Math.min(0.97, pKart.get(id) ?? 0.5));
    const odds = (p / (1 - p)) * lr;
    pKart.set(id, Math.max(0.04, Math.min(0.96, odds / (1 + odds))));
  };

  const gyldigeSvar = Array.isArray(svar) ? svar.filter(r => r && perId.has(r.id)) : [];
  for (const r of gyldigeSvar) {
    const nivaa = [0, 1, 2].includes(r.nivaa) ? r.nivaa : 1;
    if (r.riktig && !r.skipped) {
      oppdaterOdds(r.id, [2.6, 4.2, 6.5][nivaa]);
      for (const [ancId, dist] of forfedre.get(r.id)) {
        const styrke = [1.6, 2.8, 4.0][nivaa] * Math.pow(0.75, dist - 1);
        oppdaterOdds(ancId, 1 + styrke);
      }
      for (const barnId of avhengigeKart.get(r.id) || []) {
        oppdaterOdds(barnId, 1.25);
      }
    } else {
      const basisLr = r.skipped ? 0.28 : [0.16, 0.25, 0.48][nivaa];
      oppdaterOdds(r.id, basisLr);
      if (nivaa <= 1 || r.skipped) {
        for (const [descId, dist] of etterkommere.get(r.id)) {
          const brems = (nivaa === 0 ? 3.2 : 2.3) * Math.pow(0.78, dist - 1);
          oppdaterOdds(descId, 1 / (1 + brems));
        }
      }
      for (const kravId of kravKart.get(r.id) || []) {
        oppdaterOdds(kravId, 0.72);
      }
    }
  }

  const entropi = p => 4 * p * (1 - p);
  const besvart = new Set(gyldigeSvar.map(r => r.id));
  const gjenstaaende = ferdigheter.filter(f => !besvart.has(f.id));
  const snittEntropi = ferdigheter.reduce((s, f) => s + entropi(pKart.get(f.id)), 0) / ferdigheter.length;

  const ferdig = gyldigeSvar.length >= maksSporsmal || !gjenstaaende.length || (gyldigeSvar.length >= 4 && snittEntropi < 0.36);

  if (!ferdig) {
    // Første spørsmål tas alltid fra en sentral 1T-fagferdighet (ikke bunnen i grunnlag) når fagferdigheter finnes
    const fagGjenstaaende = gyldigeSvar.length === 0
      ? gjenstaaende.filter(f => !f.id.startsWith('grunnlag/'))
      : [];
    const valgKandidater = fagGjenstaaende.length ? fagGjenstaaende : gjenstaaende;

    // Velg spørsmålet som gir høyest forventet informasjonsgevinst over hele kunnskapsgrafen
    const beste = valgKandidater.slice().sort((a, b) => {
      const info = f => {
        const p = pKart.get(f.id);
        let vedRett = entropi(p);
        for (const [ancId, dist] of forfedre.get(f.id)) {
          vedRett += entropi(pKart.get(ancId)) * Math.pow(0.85, dist);
        }
        let vedFeil = entropi(p);
        for (const [descId, dist] of etterkommere.get(f.id)) {
          vedFeil += entropi(pKart.get(descId)) * Math.pow(0.85, dist);
        }
        return p * vedRett + (1 - p) * vedFeil;
      };
      return info(b) - info(a);
    })[0];

    const pBeste = pKart.get(beste.id);
    const forrige = gyldigeSvar.at(-1);
    const sisteToRett = gyldigeSvar.length >= 2 &&
      gyldigeSvar.slice(-2).every(r => r.riktig && !r.skipped && (r.nivaa ?? 1) >= 1);
    let nivaa = 1;
    if (gyldigeSvar.length === 0) {
      nivaa = 1;
    } else if (forrige?.riktig && !forrige?.skipped && (forrige.nivaa ?? 1) >= 1 && (pBeste >= 0.72 || sisteToRett)) {
      nivaa = 2;
    } else if (pBeste <= 0.38 || (beste.id.startsWith('grunnlag/') && forrige && (!forrige.riktig || forrige.skipped))) {
      nivaa = 0;
    }

    return {
      ferdig: false,
      id: beste.id,
      nivaa,
      antallPlanlagt: maksSporsmal
    };
  }

  // Kartlegging fullført: finn elevens kompetansefront i grafen
  const feiledeGrunnlag = ferdigheter
    .filter(f => f.id.startsWith('grunnlag/') && pKart.get(f.id) < 0.42 &&
      (besvart.has(f.id) || (avhengigeKart.get(f.id) || []).some(d => besvart.has(d) && pKart.get(d) < 0.35)));
  const feiletGrunnlagSet = new Set(feiledeGrunnlag.map(f => f.id));
  feiledeGrunnlag.sort((a, b) => {
    const aHarFeiletKrav = (kravKart.get(a.id) || []).some(k => feiletGrunnlagSet.has(k));
    const bHarFeiletKrav = (kravKart.get(b.id) || []).some(k => feiletGrunnlagSet.has(k));
    if (aHarFeiletKrav !== bHarFeiletKrav) return aHarFeiletKrav ? 1 : -1;
    const dybdeDiff = forfedre.get(a.id).size - forfedre.get(b.id).size;
    if (dybdeDiff !== 0) return dybdeDiff;
    return pKart.get(a.id) - pKart.get(b.id);
  });

  if (feiledeGrunnlag.length) {
    const start = feiledeGrunnlag[0];
    return {
      ferdig: true,
      id: start.id,
      nivaa: 0,
      antallPlanlagt: maksSporsmal,
      grunn: `Kartleggingen peker på at det lønner seg å trygge forkunnskapen «${start.kort}» med ekstra støtte først.`
    };
  }

  const fagFerdigheter = ferdigheter.filter(f => !f.id.startsWith('grunnlag/'));
  const altRettMedUtfordring = gyldigeSvar.length >= 4 &&
    gyldigeSvar.every(r => r.riktig && !r.skipped) &&
    gyldigeSvar.some(r => (r.nivaa ?? 1) === 2);

  if (!altRettMedUtfordring) {
    const kravOppfylt = f => (kravKart.get(f.id) || []).every(k => pKart.get(k) >= 0.55);
    const front = fagFerdigheter
      .filter(f => pKart.get(f.id) < 0.72 && kravOppfylt(f))
      .sort((a, b) => {
        const skaar = f => etterkommere.get(f.id).size * 0.15 + entropi(pKart.get(f.id));
        return skaar(b) - skaar(a);
      });

    if (front.length) {
      const start = front[0];
      const pStart = pKart.get(start.id);
      const nivaa = pStart < 0.36 ? 0 : 1;
      return {
        ferdig: true,
        id: start.id,
        nivaa,
        antallPlanlagt: maksSporsmal,
        grunn: `Basert på svarene dine passer det best å starte ved kompetansefronten «${start.kort}».`
      };
    }
  }

  // Dersom eleven mestret alt som ble testet, løft rett til et sentralt viderekommende emne på utfordringsnivå
  const avansert = fagFerdigheter
    .filter(f => !besvart.has(f.id))
    .sort((a, b) => forfedre.get(b.id).size - forfedre.get(a.id).size)[0] || fagFerdigheter.at(-1) || ferdigheter[0];

  return {
    ferdig: true,
    id: avansert.id,
    nivaa: 2,
    antallPlanlagt: maksSporsmal,
    grunn: `Du løste kartleggingsoppgavene sikkert! Du kan gå rett på utfordringsnivå i «${avansert.kort}».`
  };
}
