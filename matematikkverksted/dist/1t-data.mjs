import {ferdigheterA} from './oving-a.js';
import {ferdigheterB} from './oving-b.js';
import {grunnlag} from './grunnlag.js';
import {statusFor} from './motor.js';
import {migrerLesing} from './innhold-migrasjon.js';

const rapportFormat = 'matematikkverksted-1t-elevrapport';
const kopiFormatV1 = 'matematikkverksted-1t-sikkerhetskopi';
const kopiFormatV2 = 'matematikkverksted-sikkerhetskopi';

export const klasseNokkel = 'matematikkverksted-1t-klasse-v1';
export const nokler = {
  lesing: 'matematikkverksted-1t-v1',
  oving: 'matematikkverksted-1t-oving-v1',
  pilot: 'matematikkverksted-1t-andregrad-v1'
};
export const fagPracticeNokler = {
  '1p': 'matematikkverksted-1p-practice-v1',
  '2p': 'matematikkverksted-2p-practice-v1',
  '1pyho': 'matematikkverksted-1pyho-practice-v1',
  '1pyelektro': 'matematikkverksted-1pyelektro-practice-v1',
  'statistikk': 'matematikkverksted-statistikk-practice-v1',
  'okonomi': 'matematikkverksted-okonomi-practice-v1',
  'r1': 'matematikkverksted-r1-practice-v1',
  'r2': 'matematikkverksted-r2-practice-v1'
};
export const fagNavn = {
  '1p': '1P',
  '2p': '2P',
  '1pyho': '1P-Y HO',
  '1pyelektro': '1P-Y Elektro',
  'statistikk': 'Statistikk',
  'okonomi': 'Økonomi',
  'r1': 'R1',
  'r2': 'R2'
};
export const programmeringNokler = [
  'rekursjon-kode',
  'rekursjon-notater',
  'trapes-kode',
  'trapes-notater',
  'trapes-eksakt'
];
const utkastPattern = /^matverk-(?:1P|2P|1P-Y HO|1P-Y Elektro|Statistikk|Økonomi|R1|R2)-utkast-[a-z0-9-]{1,60}$/;

export function erGyldigUtkastNokkel(key) {
  return typeof key === 'string' && utkastPattern.test(key);
}

export const ferdigheter = [...grunnlag, ...ferdigheterA, ...ferdigheterB];
const skillIds = new Set(ferdigheter.map(f => f.id));
const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const count = value => Number.isSafeInteger(value) && value >= 0;
const level = value => [0, 1, 2].includes(value);
const isBoolean = value => typeof value === 'boolean';
const string = value => typeof value === 'string';
const read = (storage, key) => JSON.parse(storage.getItem(key) ?? 'null');

function hentEksisterendeUtkastNokler(storage) {
  const funnet = [];
  if (!storage || typeof storage.length !== 'number' || typeof storage.key !== 'function') {
    return funnet;
  }
  for (let i = 0; i < storage.length; i++) {
    const k = storage.key(i);
    if (erGyldigUtkastNokkel(k)) funnet.push(k);
  }
  return funnet.sort();
}

export function normaliserKode(value) {
  const code = string(value) ? value.trim().toUpperCase() : '';
  if (!/^[A-Z0-9-]{2,24}$/.test(code)) throw new Error('Bruk 2–24 tegn i klassekoden. Du kan bruke A–Z, tall og bindestrek.');
  return code;
}

function normaliserNavn(value) {
  const name = string(value) ? value.normalize('NFKC').trim() : '';
  if (!/^[\p{L}\p{N}_-]{2,24}$/u.test(name)) throw new Error('Bruk et kort, avtalt kallenavn på 2–24 tegn uten mellomrom.');
  return name;
}

function gyldigObservasjon(row) {
  return record(row) && skillIds.has(row.id) && string(row.ref) && row.ref.length > 0 &&
    string(row.variant) && row.variant.length > 0 && level(row.nivaa) &&
    isBoolean(row.riktig) && count(row.hint) && count(row.forsok) && count(row.tid);
}

export function byggElevrapport(storage, klassekode, kallenavn, now = Date.now()) {
  klassekode = normaliserKode(klassekode);
  kallenavn = normaliserNavn(kallenavn);
  const data = read(storage, nokler.oving);
  const logg = new Map();
  for (const row of Array.isArray(data?.logg) ? data.logg : []) {
    if (gyldigObservasjon(row) && row.tid <= now &&
      (row.forsok > 0 || (!row.riktig && row.hint > 0)) &&
      (!logg.has(row.ref) || logg.get(row.ref).tid <= row.tid)) logg.set(row.ref, row);
  }
  const grupper = new Map();
  for (const row of logg.values()) {
    if (!grupper.has(row.id)) grupper.set(row.id, []);
    grupper.get(row.id).push(row);
  }
  const resultat = [];
  for (const [id, funn] of grupper) {
    const status = statusFor(id, funn, now);
    const oppsummering = {
      id, antall: status.antall, selvstendig: 0, medStotte: 0, nyeForsok: 0, ulost: 0,
      varianter: new Set(funn.map(row => row.variant)).size,
      trinn: status.trinn, repetisjon: status.forfalt
    };
    for (const row of funn) {
      if (!row.riktig) oppsummering.ulost++;
      else if (row.hint > 0) oppsummering.medStotte++;
      else if (row.forsok === 1) oppsummering.selvstendig++;
      else oppsummering.nyeForsok++;
    }
    resultat.push(oppsummering);
  }
  return {format: rapportFormat, version: 1, klassekode, kallenavn, tid: now, ferdigheter: resultat};
}

export function validerElevrapport(value) {
  if (!record(value) || value.format !== rapportFormat || value.version !== 1 || !count(value.tid) ||
    value.tid > Date.now() + 86400000 || !Array.isArray(value.ferdigheter) || value.ferdigheter.length > skillIds.size) {
    throw new Error('Velg en gyldig 1T-elevrapport.');
  }
  const ids = new Set();
  const resultat = value.ferdigheter.map(row => {
    if (!record(row)) throw new Error('Rapporten har ugyldige ferdighetsdata.');
    const {id, antall, selvstendig, medStotte, nyeForsok, ulost, varianter, trinn, repetisjon} = row;
    if (!skillIds.has(id) || ids.has(id) || ![antall, selvstendig, medStotte, nyeForsok, ulost, varianter].every(count) ||
      antall < 1 || antall !== selvstendig + medStotte + nyeForsok + ulost || varianter < 1 || varianter > antall ||
      ![1, 2, 3].includes(trinn) || !isBoolean(repetisjon) || (trinn === 1 && repetisjon) ||
      (trinn > 1 && (varianter < trinn || selvstendig < trinn))) {
      throw new Error('Rapporten har ugyldige ferdighetsdata.');
    }
    ids.add(id);
    return {id, antall, selvstendig, medStotte, nyeForsok, ulost, varianter, trinn, repetisjon};
  });
  return {format: rapportFormat, version: 1, klassekode: normaliserKode(value.klassekode),
    kallenavn: normaliserNavn(value.kallenavn), tid: value.tid, ferdigheter: resultat};
}

export function oppdaterKlasse(rapporter, value, kode) {
  const ny = validerElevrapport(value);
  if (ny.klassekode !== normaliserKode(kode)) throw new Error('Rapporten har en annen klassekode.');
  const index = rapporter.findIndex(r => r.klassekode === ny.klassekode && r.kallenavn.toLowerCase() === ny.kallenavn.toLowerCase());
  if (index < 0) return {rapporter: [...rapporter, ny], endring: 'Lagt til'};
  if (rapporter[index].tid >= ny.tid) return {rapporter, endring: 'Allerede importert eller eldre'};
  return {rapporter: rapporter.map((r, i) => i === index ? ny : r), endring: 'Oppdatert'};
}

function gyldigKart(value, check) {
  return record(value) && Object.entries(value).every(([key, item]) => /^[a-z0-9-]+\/[a-z0-9-]+(?:\/[a-z0-9-]+)?$/.test(key) && check(item));
}

function gyldigAktiv(data) {
  if (!record(data)) return false;
  const {opp} = data;
  return skillIds.has(data.id) && level(data.nivaa) && count(data.hint) && count(data.forsok) &&
    isBoolean(data.ferdig) && [data.ref, data.grunn, data.variant, data.raw, data.feedback].every(string) &&
    record(opp) && ['tall', 'polynom', 'mengde', 'intervall', 'valg'].includes(opp.type) &&
    string(opp.sporsmal) && string(opp.losning) && Array.isArray(opp.hint) && opp.hint.every(string) &&
    (opp.format === undefined || string(opp.format)) && (opp.feil === undefined ||
      (Array.isArray(opp.feil) && opp.feil.every(row => record(row) && string(row.tekst)))) &&
    (opp.type !== 'valg' || Array.isArray(opp.valg) && opp.valg.every(string));
}

function sikkerPilot(value) {
  return record(value) && ['intro', 'diagnostic', 'explore', 'practice', 'challenge', 'check'].includes(value.stage) &&
    Array.isArray(value.history) && value.history.every(row => record(row) && string(row.route)) &&
    (value.raw === undefined || string(value.raw)) &&
    ['diagFeedback', 'probeFeedback', 'challengeFeedback'].every(key => value[key] === undefined ||
      (string(value[key]) && !/[<>]/.test(value[key])));
}

function gyldigPfagAktiv(a) {
  return record(a) && count(a.seed) && a.seed <= 1000 && level(a.level) && count(a.tries) &&
    isBoolean(a.hint) && isBoolean(a.example) && isBoolean(a.solution) && isBoolean(a.complete) &&
    (a.variant === undefined || string(a.variant)) &&
    (a.message === undefined || string(a.message)) &&
    (a.raw === undefined || string(a.raw));
}

function gyldigPfagHistorikkRad(row) {
  return record(row) && count(row.seed) && row.seed <= 1000 && level(row.level) && count(row.time) &&
    count(row.tries) && isBoolean(row.correct) && isBoolean(row.hint) && isBoolean(row.example) &&
    isBoolean(row.solution) && (row.variant === undefined || string(row.variant)) &&
    (row.review === undefined || isBoolean(row.review));
}

function gyldigPfagKapittel(ch) {
  return record(ch) && level(ch.level) && Array.isArray(ch.history) && ch.history.length <= 500 &&
    ch.history.every(gyldigPfagHistorikkRad) && (ch.active === null || ch.active === undefined || gyldigPfagAktiv(ch.active));
}

function gyldigPfagDiag(diag) {
  if (diag === null || diag === undefined) return true;
  return record(diag) && string(diag.id) && count(diag.index) && diag.index <= 10 &&
    isBoolean(diag.done) && Array.isArray(diag.results) && diag.results.length <= 10 &&
    diag.results.every(r => record(r) && count(r.seed) && level(r.level) && isBoolean(r.correct)) &&
    (diag.active === null || diag.active === undefined || gyldigPfagAktiv(diag.active));
}

function gyldigPfagData(value) {
  if (value === null) return true;
  if (!record(value) || !record(value.chapters) || !string(value.resume) || !gyldigPfagDiag(value.diagnostic)) {
    return false;
  }
  return Object.entries(value.chapters).every(([id, ch]) => /^[a-z0-9-]{1,60}$/.test(id) && gyldigPfagKapittel(ch));
}

function gyldigFagSamling(fag) {
  if (!record(fag)) return false;
  const tillatte = new Set(Object.keys(fagPracticeNokler));
  return Object.entries(fag).every(([slug, value]) => tillatte.has(slug) && gyldigPfagData(value));
}

function gyldigUtkast(utkast) {
  if (!record(utkast)) return false;
  return Object.entries(utkast).every(([key, value]) =>
    erGyldigUtkastNokkel(key) && string(value) && value.length <= 200_000
  );
}

function gyldigProgrammering(prog) {
  if (prog === undefined || prog === null) return true;
  if (!record(prog)) return false;
  const tillatte = new Set(programmeringNokler);
  return Object.entries(prog).every(([key, value]) =>
    tillatte.has(key) && string(value) && value.length <= 50_000
  );
}

function gyldig1tDel(lesing, oving, pilot) {
  return (lesing === null || (record(lesing) && (lesing.versjon === undefined || count(lesing.versjon)) &&
      gyldigKart(lesing.done, isBoolean) &&
      gyldigKart(lesing.solved, isBoolean) && gyldigKart(lesing.notes, string) &&
      string(lesing.last))) &&
    (oving === null || (record(oving) && Array.isArray(oving.logg) && oving.logg.every(gyldigObservasjon) &&
      (oving.active == null || gyldigAktiv(oving.active)))) &&
    (pilot === null || sikkerPilot(pilot));
}

export function validerKopi(value) {
  const {data} = value ?? {};
  const erV1 = record(value) && value.format === kopiFormatV1 && value.version === 1;
  const erV2 = record(value) && value.format === kopiFormatV2 && value.version === 2;
  if ((!erV1 && !erV2) || !count(value.tid) || value.tid > 8.64e15 || !record(data)) {
    throw new Error('Velg en gyldig privat sikkerhetskopi.');
  }
  const {lesing, oving, pilot} = data;
  if (!gyldig1tDel(lesing, oving, pilot)) {
    throw new Error('Sikkerhetskopien har ugyldige progresjonsdata.');
  }
  if (erV1) {
    return {format: kopiFormatV1, version: 1, tid: value.tid, data: {lesing, oving, pilot}};
  }
  const fag = data.fag ?? {};
  const utkast = data.utkast ?? {};
  const programmering = data.programmering ?? {};
  if (!gyldigFagSamling(fag) || !gyldigUtkast(utkast) || !gyldigProgrammering(programmering)) {
    throw new Error('Sikkerhetskopien har ugyldige progresjonsdata.');
  }
  const normalisertFag = Object.fromEntries(
    Object.keys(fagPracticeNokler).map(slug => [slug, fag[slug] ?? null])
  );
  return {
    format: kopiFormatV2,
    version: 2,
    tid: value.tid,
    data: {
      lesing,
      oving,
      pilot,
      fag: normalisertFag,
      utkast: {...utkast},
      programmering: {...programmering}
    }
  };
}

export function byggKopi(storage, now = Date.now()) {
  const lesing = read(storage, nokler.lesing);
  const oving = read(storage, nokler.oving);
  const pilot = read(storage, nokler.pilot);
  const fag = Object.fromEntries(
    Object.entries(fagPracticeNokler).map(([slug, key]) => [slug, read(storage, key)])
  );
  const utkast = {};
  for (const key of hentEksisterendeUtkastNokler(storage)) {
    const verdi = storage.getItem(key);
    if (string(verdi)) utkast[key] = verdi;
  }
  const programmering = {};
  for (const key of programmeringNokler) {
    const verdi = storage.getItem(key);
    if (string(verdi)) programmering[key] = verdi;
  }
  return validerKopi({
    format: kopiFormatV2,
    version: 2,
    tid: now,
    data: {lesing, oving, pilot, fag, utkast, programmering}
  });
}

export function oppsummerKopi(value) {
  const gyldig = validerKopi(value);
  const {data} = gyldig;
  const fagListe = [];
  if (data.lesing || data.oving || data.pilot) fagListe.push('1T');
  if (gyldig.version === 2) {
    for (const [slug, navn] of Object.entries(fagNavn)) {
      const harOving = Boolean(data.fag[slug]);
      const harUtkast = Object.keys(data.utkast).some(k => k.startsWith(`matverk-${navn}-utkast-`));
      const harKode = slug === 'r2' && Object.keys(data.programmering).length > 0;
      if (harOving || harUtkast || harKode) fagListe.push(navn);
    }
  }
  const antallUtkast = gyldig.version === 2 ? Object.keys(data.utkast).length : 0;
  return {version: gyldig.version, fag: fagListe, antallUtkast};
}

export function gjenopprettKopi(storage, value) {
  const gyldig = validerKopi(value);
  const {data} = gyldig;
  const lesingData = data.lesing === null ? null : migrerLesing(data.lesing).data;
  const operasjoner = Object.entries(nokler).map(([type, key]) => ({
    key,
    forrige: storage.getItem(key),
    neste: type === 'lesing'
      ? (lesingData === null ? null : JSON.stringify(lesingData))
      : (data[type] === null ? null : JSON.stringify(data[type]))
  }));

  if (gyldig.version === 2) {
    for (const [slug, key] of Object.entries(fagPracticeNokler)) {
      operasjoner.push({
        key,
        forrige: storage.getItem(key),
        neste: data.fag[slug] === null ? null : JSON.stringify(data.fag[slug])
      });
    }
    const utkastNokler = new Set([
      ...hentEksisterendeUtkastNokler(storage),
      ...Object.keys(data.utkast)
    ]);
    for (const key of utkastNokler) {
      operasjoner.push({
        key,
        forrige: storage.getItem(key),
        neste: Object.prototype.hasOwnProperty.call(data.utkast, key) ? data.utkast[key] : null
      });
    }
    for (const key of programmeringNokler) {
      operasjoner.push({
        key,
        forrige: storage.getItem(key),
        neste: Object.prototype.hasOwnProperty.call(data.programmering, key) ? data.programmering[key] : null
      });
    }
  }

  const skriv = (key, v) => v === null ? storage.removeItem(key) : storage.setItem(key, v);
  const utfort = [];
  try {
    for (const {key, forrige, neste} of operasjoner) {
      skriv(key, neste);
      utfort.push({key, forrige});
    }
  } catch {
    let komplett = true;
    for (const {key, forrige} of utfort.reverse()) {
      try { skriv(key, forrige); } catch { komplett = false; }
    }
    throw new Error(komplett ? 'Nettleseren kunne ikke gjenopprette kopien. Eksisterende data ble beholdt.' :
      'Nettleseren avbrøt gjenopprettingen. Behold sikkerhetskopien og prøv på nytt.');
  }
}
