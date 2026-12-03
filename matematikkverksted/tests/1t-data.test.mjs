import test from 'node:test';
import assert from 'node:assert/strict';
import {
  byggElevrapport,
  validerElevrapport,
  oppdaterKlasse,
  byggKopi,
  validerKopi,
  oppsummerKopi,
  gjenopprettKopi,
  ferdigheter,
  nokler,
  fagPracticeNokler,
  klasseNokkel
} from '../dist/1t-data.mjs';

function storage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    get length() { return data.size; },
    key: index => [...data.keys()][index] ?? null,
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: key => data.delete(key)
  };
}

const id = 'andregrad/3';
const row = (ref, variant, patch = {}) => ({
  id, ref, variant, nivaa: 1, riktig: true, hint: 0, forsok: 1, tid: 1000,
  raw: 'privat elevtekst', feil: 'privat tilbakemelding', ...patch
});

const pfagEksempel = {
  chapters: {
    prosent: {
      level: 1,
      history: [{
        seed: 42, level: 1, variant: '1/Prosentoppgave', time: 1000,
        tries: 1, correct: true, hint: false, example: false, solution: false, review: false
      }],
      active: {
        seed: 7, level: 1, variant: '1/Neste', tries: 0,
        hint: false, example: false, solution: false, complete: false, message: '', raw: '25'
      }
    }
  },
  resume: 'prosent',
  diagnostic: null
};

test('eksport begrenses til summerte øvingsdata per ferdighet', () => {
  const logg = [
    row('a', 'første'), row('b', 'andre', {hint: 2}), row('c', 'tredje', {forsok: 2}),
    row('d', 'fjerde', {forsok: 0, hint: 3, riktig: false}), row('e', 'femte', {forsok: 1, riktig: false}),
    row('e', 'femte', {forsok: 1, riktig: true, tid: 1500}),
    row('f', 'sjette', {tid: 2500}), row('g', 'sjuende', {id: 'ukjent'})
  ];
  const data = storage({
    [nokler.oving]: JSON.stringify({logg, active: {raw: 'privat utkast'}}),
    [nokler.lesing]: JSON.stringify({notes: {'andregrad/1/1': 'privat notat'}})
  });
  const resultat = byggElevrapport(data, ' 1t-b ', 'Falk_7', 2000);
  assert.equal(resultat.klassekode, '1T-B');
  assert.deepEqual(resultat.ferdigheter, [{id, antall: 5, selvstendig: 2, medStotte: 1, nyeForsok: 1, ulost: 1, varianter: 5, trinn: 1, repetisjon: false}]);
  assert.doesNotMatch(JSON.stringify(resultat), /privat|første/);
  assert.deepEqual(validerElevrapport(resultat), resultat);
});

test('nyere elevrapport erstatter tidligere rapport i samme klasse', () => {
  const data = storage();
  const original = byggElevrapport(data, '1T-A', 'Falk', 1);
  const ny = byggElevrapport(data, '1T-A', 'falk', 2);
  const annen = byggElevrapport(data, '1T-B', 'Falk', 3);
  const lagtTil = oppdaterKlasse([annen], original, '1T-A');
  assert.equal(lagtTil.endring, 'Lagt til');
  const oppdatert = oppdaterKlasse(lagtTil.rapporter, ny, '1T-A');
  assert.deepEqual(oppdatert.rapporter, [annen, ny]);
  assert.strictEqual(oppdaterKlasse(oppdatert.rapporter, original, '1T-A').rapporter, oppdatert.rapporter);
  assert.strictEqual(oppdaterKlasse(oppdatert.rapporter, ny, '1T-A').rapporter, oppdatert.rapporter);
  assert.throws(() => oppdaterKlasse(oppdatert.rapporter, annen, '1T-A'), /annen klassekode/);
  assert.throws(() => validerElevrapport({...ny, kallenavn: 'Fullt Navn'}), /kallenavn/);
});

test('privat tverrfaglig sikkerhetskopi (v2) flytter alle sju fag og utkast, men ingen klasseoversikt', () => {
  const f = ferdigheter.find(item => item.id === id);
  const active = {
    id, nivaa: 1, ref: 'test', grunn: 'Anbefalt', opp: f.lag(1, 5), variant: 'a',
    hint: 1, forsok: 0, ferdig: false, raw: '[-2; 3]', feedback: ''
  };
  const data1T = {
    lesing: {versjon: 2, done: {'algebra/potenser-rotter': true}, solved: {'algebra/potenser-rotter/grunn': false}, notes: {'algebra/potenser-rotter/grunn': '<min private tekst>'}, last: 'algebra/potenser-rotter'},
    oving: {logg: [row('a', 'a')], active, veiledning: false},
    pilot: {stage: 'check', history: [{route: 'success'}], done: true}
  };
  const original = storage({
    [nokler.lesing]: JSON.stringify(data1T.lesing),
    [nokler.oving]: JSON.stringify(data1T.oving),
    [nokler.pilot]: JSON.stringify(data1T.pilot),
    [fagPracticeNokler['1p']]: JSON.stringify(pfagEksempel),
    [fagPracticeNokler['1pyho']]: JSON.stringify(pfagEksempel),
    [fagPracticeNokler['r2']]: JSON.stringify(pfagEksempel),
    'matverk-1P-utkast-prosent': 'Mitt 1P-utkast',
    'matverk-1P-Y HO-utkast-regneark': 'Mitt HO-utkast med $B$1',
    'matverk-R2-utkast-rekker': 'Mitt R2-utkast',
    'rekursjon-kode': 'a = 100\nskriv 0, a',
    [klasseNokkel]: '["eksempel"]',
    'matematikkverksted-tema-v1': 'dark'
  });

  const kopi = byggKopi(original, 1000);
  assert.equal(kopi.format, 'matematikkverksted-sikkerhetskopi');
  assert.equal(kopi.version, 2);
  assert.deepEqual(kopi.data.lesing, data1T.lesing);
  assert.deepEqual(kopi.data.fag['1p'], pfagEksempel);
  assert.deepEqual(kopi.data.fag['1pyho'], pfagEksempel);
  assert.equal(kopi.data.fag['2p'], null);
  assert.equal(kopi.data.utkast['matverk-1P-utkast-prosent'], 'Mitt 1P-utkast');
  assert.equal(kopi.data.utkast['matverk-1P-Y HO-utkast-regneark'], 'Mitt HO-utkast med $B$1');
  assert.equal(kopi.data.programmering['rekursjon-kode'], 'a = 100\nskriv 0, a');

  const info = oppsummerKopi(kopi);
  assert.deepEqual(info, {version: 2, fag: ['1T', '1P', '1P-Y HO', 'R2'], antallUtkast: 3});

  const dest = storage({
    [klasseNokkel]: '["behold"]',
    'matematikkverksted-tema-v1': 'light',
    'annet-fag': 'behold',
    'matverk-2P-utkast-indeks': 'gammelt utkast som skal ryddes'
  });
  gjenopprettKopi(dest, kopi);
  assert.deepEqual(byggKopi(dest, 1000), kopi);
  assert.equal(dest.getItem(klasseNokkel), '["behold"]');
  assert.equal(dest.getItem('matematikkverksted-tema-v1'), 'light');
  assert.equal(dest.getItem('annet-fag'), 'behold');
  assert.equal(dest.getItem('matverk-2P-utkast-indeks'), null);

  // Validering avviser ugyldige felt og nøkler
  assert.throws(() => validerKopi({
    ...kopi,
    data: {...kopi.data, pilot: {...kopi.data.pilot, diagFeedback: '<img src=x onerror=alert(1)>'}}
  }), /ugyldige/);
  assert.throws(() => validerKopi({
    ...kopi,
    data: {...kopi.data, utkast: {'matverk-UKJENT-utkast-prosent': 'nei'}}
  }), /ugyldige/);
  assert.throws(() => validerKopi({
    ...kopi,
    data: {...kopi.data, fag: {...kopi.data.fag, ukjent: pfagEksempel}}
  }), /ugyldige/);
  assert.throws(() => gjenopprettKopi(dest, byggElevrapport(original, '1T-A', 'Falk')), /privat/);

  // Tom sikkerhetskopi tømmer kun elevnøklene
  const tom = byggKopi(storage(), 2000);
  gjenopprettKopi(dest, tom);
  assert.equal(dest.getItem(nokler.lesing), null);
  assert.equal(dest.getItem(fagPracticeNokler['1p']), null);
  assert.equal(dest.getItem('matverk-1P-utkast-prosent'), null);
  assert.equal(dest.getItem('rekursjon-kode'), null);
  assert.equal(dest.getItem(klasseNokkel), '["behold"]');
});

test('eldre 1T-sikkerhetskopi (v1) importeres tapsfritt og lar andre fag stå urørt', () => {
  const gammelV1 = {
    format: 'matematikkverksted-1t-sikkerhetskopi',
    version: 1,
    tid: 5000,
    data: {
      lesing: {done: {'algebra/1': true}, solved: {'algebra/1/1': true}, notes: {}, last: 'algebra/1'},
      oving: {logg: [row('a', 'a')], active: null, veiledning: true},
      pilot: null
    }
  };
  assert.deepEqual(validerKopi(gammelV1), gammelV1);
  assert.deepEqual(oppsummerKopi(gammelV1), {version: 1, fag: ['1T'], antallUtkast: 0});

  const dest = storage({
    [fagPracticeNokler['1p']]: JSON.stringify(pfagEksempel),
    'matverk-R1-utkast-grenser': 'R1-utkast som må bestå',
    'rekursjon-kode': 'a = 50',
    [klasseNokkel]: '["behold"]'
  });

  gjenopprettKopi(dest, gammelV1);
  assert.deepEqual(JSON.parse(dest.getItem(nokler.lesing)), {
    versjon: 2,
    done: {'algebra/potenser-rotter': true},
    solved: {'algebra/potenser-rotter/grunn': true},
    notes: {},
    last: 'algebra/potenser-rotter'
  });
  assert.deepEqual(JSON.parse(dest.getItem(nokler.oving)), gammelV1.data.oving);
  assert.equal(dest.getItem(nokler.pilot), null);
  // Øvrige fag og utkast er 100 % urørt
  assert.deepEqual(JSON.parse(dest.getItem(fagPracticeNokler['1p'])), pfagEksempel);
  assert.equal(dest.getItem('matverk-R1-utkast-grenser'), 'R1-utkast som må bestå');
  assert.equal(dest.getItem('rekursjon-kode'), 'a = 50');
  assert.equal(dest.getItem(klasseNokkel), '["behold"]');
});

test('bekrefter at alle generatortyper kan ligge i en sikkerhetskopi', () => {
  for (const f of ferdigheter) {
    for (const nivaa of [0, 1, 2]) {
      const opp = f.lag(nivaa, 111);
      const active = {id: f.id, nivaa, opp, ref: 'test', grunn: 'Anbefalt', variant: 'a', hint: 0, forsok: 0, ferdig: false, raw: '', feedback: ''};
      assert.doesNotThrow(() => byggKopi(storage({[nokler.oving]: JSON.stringify({logg: [], active})})), f.id);
    }
  }
});

test('gjenoppretting ruller tilbake alle fag og utkast ved avbrutt lagring', () => {
  const opprinnelig1T = {done: {'algebra/1': true}, solved: {}, notes: {}, last: 'algebra/1'};
  const dest = storage({
    [nokler.lesing]: JSON.stringify(opprinnelig1T),
    [fagPracticeNokler['1p']]: JSON.stringify(pfagEksempel),
    'matverk-1P-utkast-prosent': 'Opprinnelig utkast'
  });
  const save = dest.setItem;
  dest.setItem = (key, val) => {
    if (key === 'matverk-R2-utkast-rekker') throw new Error('QuotaExceededError');
    save(key, val);
  };

  const nyKopi = byggKopi(storage({
    [nokler.lesing]: JSON.stringify({done: {}, solved: {}, notes: {}, last: ''}),
    [fagPracticeNokler['2p']]: JSON.stringify(pfagEksempel),
    'matverk-R2-utkast-rekker': 'Nytt R2-utkast'
  }), 9000);

  assert.throws(() => gjenopprettKopi(dest, nyKopi), /beholdt/);
  assert.deepEqual(JSON.parse(dest.getItem(nokler.lesing)), opprinnelig1T);
  assert.deepEqual(JSON.parse(dest.getItem(fagPracticeNokler['1p'])), pfagEksempel);
  assert.equal(dest.getItem(fagPracticeNokler['2p']), null);
  assert.equal(dest.getItem('matverk-1P-utkast-prosent'), 'Opprinnelig utkast');
  assert.equal(dest.getItem('matverk-R2-utkast-rekker'), null);
});
