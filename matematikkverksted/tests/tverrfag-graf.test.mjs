import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TVERRFAG_BROER,
  forutsetningerFor,
  finnTverrfagligBro,
  beregnImplisittVedlikehold,
  lesAlleFagTilstander,
  nodeLenke,
  tverrfagBroMarkup
} from '../dist/tverrfag-graf.js';

function fakeStorage(obj = {}) {
  const m = new Map(Object.entries(obj));
  return {
    getItem: k => m.get(k) ?? null,
    setItem: (k, v) => m.set(k, String(v))
  };
}

test('forutsetningerFor sporer tverrfaglige forutsetninger fra R2 ned til R1 og 1T', () => {
  const krav = forutsetningerFor('R2', 'integral', { maksDybde: 2 });
  const ider = krav.map(k => k.nodeId);
  assert.ok(ider.includes('R1:derivert'));
  assert.ok(ider.includes('1T:derivasjon/2'));
  assert.ok(ider.includes('1T:algebra/1'));
  assert.ok(krav.find(k => k.nodeId === 'R1:derivert').direkte);
  assert.equal(krav.find(k => k.nodeId === '1T:algebra/1').direkte, false);
});

test('finnTverrfagligBro prioriterer uavklart forkunnskap med nylig feil og genererer riktig lenke', () => {
  const tilstand = {
    '1T:derivasjon/2': { trinn: 1, kompetanse: 0.35, feilSiste: true },
    '1T:algebra/1': { trinn: 3, kompetanse: 0.92, feilSiste: false }
  };
  const bro = finnTverrfagligBro('R1', 'derivert', tilstand);
  assert.ok(bro);
  assert.equal(bro.nodeId, '1T:derivasjon/2');
  assert.equal(bro.lenke, './#tren/derivasjon/2');
  assert.equal(nodeLenke('R1:derivert', '.'), './r1.html#tema/derivert');
});

test('beregnImplisittVedlikehold gir repetisjonskreditt til 1T når høyere emne i R2 mestres', () => {
  const tilstand = {
    'R2:integral': { trinn: 3, kompetanse: 0.95, stabilitetMs: 20 * 86_400_000 },
    '1T:derivasjon/2': { trinn: 1, kompetanse: 0.45, stabilitetMs: 2 * 86_400_000, feilSiste: false }
  };
  const vedlikehold = beregnImplisittVedlikehold(tilstand);
  assert.ok(vedlikehold['R1:derivert']);
  assert.ok(vedlikehold['1T:derivasjon/2']);
  assert.equal(vedlikehold['1T:derivasjon/2'].implisittBekreftet, true);
  assert.ok(vedlikehold['1T:derivasjon/2'].bonusStabilitetDager >= 10);

  // Når både R1:derivert og 1T:derivasjon/2 er implisitt dekket av mestret R2:integral,
  // skal R2:fundamentalteorem ikke mase om allerede dekket 1T-bro.
  const bro = finnTverrfagligBro('R2', 'integral', tilstand);
  assert.notEqual(bro?.nodeId, '1T:derivasjon/2');
});

test('lesAlleFagTilstander og tverrfagBroMarkup fungerer på tvers av 1T og P/R-fag', () => {
  const now = 1_700_000_000_000;
  const st = fakeStorage({
    'matematikkverksted-1t-oving-v1': JSON.stringify({
      logg: [
        { id: 'algebra/1', variant: 'v1', nivaa: 1, riktig: true, hint: 0, forsok: 1, tid: now - 10_000 },
        { id: 'algebra/1', variant: 'v2', nivaa: 1, riktig: true, hint: 0, forsok: 1, tid: now - 5_000 }
      ]
    }),
    'matematikkverksted-r1-practice-v1': JSON.stringify({
      chapters: {
        derivert: {
          history: [
            { seed: 1, level: 1, variant: 'a', time: now - 1000, tries: 1, correct: false }
          ]
        }
      }
    })
  });
  const tilstand = lesAlleFagTilstander(st, now);
  assert.equal(tilstand['1T:algebra/1'].trinn, 2);
  assert.equal(tilstand['R1:derivert'].feilSiste, true);

  const html = tverrfagBroMarkup('R1', 'derivert', st);
  assert.match(html, /Bygger på/);
  assert.match(html, /#tren\/derivasjon\/2/);
  assert.ok(Object.keys(TVERRFAG_BROER).length >= 30);
});
