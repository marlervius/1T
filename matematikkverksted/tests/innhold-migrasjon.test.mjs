import test from 'node:test';
import assert from 'node:assert/strict';
import {
  gammelTilNyLeksjon,
  gammelTilNyOppgave,
  kapitler,
  leksjonPerFerdighet,
  leksjonPerNokkel,
  normaliserLeksjonNokkel,
  normaliserOppgaveNokkel
} from '../dist/innhold.js';
import { LESING_VERSJON, lesOgMigrerLesing, migrerLesing } from '../dist/innhold-migrasjon.js';
import { gjenopprettKopi, nokler } from '../dist/1t-data.mjs';

function lagLagring(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    get length() { return data.size; },
    key: i => [...data.keys()][i] ?? null,
    getItem: k => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, String(v)),
    removeItem: k => data.delete(k)
  };
}

test('alle leksjoner og faste oppgaver i innhold.js har unike stabile tekst-ID-er og komplett gammel-mapping', () => {
  const leksjonNokler = new Set();
  const oppgaveNokler = new Set();
  let antallLeksjoner = 0;
  let antallOppgaver = 0;

  for (const kap of kapitler) {
    for (const les of kap.leksjoner) {
      antallLeksjoner++;
      assert.match(les.id, /^[a-z0-9-]+$/, `Ugyldig leksjons-ID: ${les.id}`);
      assert.equal(les.nokkel, `${kap.id}/${les.id}`);
      assert.ok(!leksjonNokler.has(les.nokkel), `Duplikat leksjonsnøkkel: ${les.nokkel}`);
      leksjonNokler.add(les.nokkel);
      assert.equal(gammelTilNyLeksjon.get(les.gammelNokkel), les.nokkel);
      assert.equal(leksjonPerNokkel.get(les.nokkel), les);
      assert.equal(leksjonPerFerdighet.get(les.ferdighetId), les);

      for (const opp of les.oppgaver) {
        antallOppgaver++;
        assert.match(opp.id, /^[a-z0-9-]+$/, `Ugyldig oppgave-ID: ${opp.id}`);
        assert.equal(opp.nokkel, `${les.nokkel}/${opp.id}`);
        assert.ok(!oppgaveNokler.has(opp.nokkel), `Duplikat oppgavenøkkel: ${opp.nokkel}`);
        oppgaveNokler.add(opp.nokkel);
        assert.equal(gammelTilNyOppgave.get(opp.gammelNokkel), opp.nokkel);
      }
    }
  }

  assert.equal(antallLeksjoner, 24);
  assert.equal(antallOppgaver, 76);
  assert.equal(normaliserLeksjonNokkel('derivasjon/1'), 'derivasjon/vekstfart');
  assert.equal(normaliserOppgaveNokkel('derivasjon/1/1'), 'derivasjon/vekstfart/grunn');
  assert.equal(normaliserOppgaveNokkel('derivasjon/1/4'), 'derivasjon/vekstfart/tilpasset');
  assert.equal(normaliserLeksjonNokkel('derivasjon/vekstfart'), 'derivasjon/vekstfart');
});

test('migrerLesing oversetter gamle nøkler tapsfritt, håndterer kollisjoner og er idempotent', () => {
  const gammelTilstand = {
    done: {
      'derivasjon/1': true,
      'derivasjon/vekstfart': false,
      'algebra/2': false,
      'ukjent/ekstra': true
    },
    solved: {
      'derivasjon/1/1': true,
      'derivasjon/1/4': true,
      'derivasjon/vekstfart/grunn': false
    },
    notes: {
      'derivasjon/1/3': 'Gammelt elevnotat',
      'derivasjon/vekstfart/fordypning': 'Nytt elevnotat',
      'algebra/1/3': 'Kun gammelt notat'
    },
    last: 'derivasjon/1'
  };

  const forste = migrerLesing(gammelTilstand);
  assert.equal(forste.endret, true);
  assert.equal(forste.data.versjon, LESING_VERSJON);
  assert.equal(forste.data.done['derivasjon/vekstfart'], true);
  assert.equal(forste.data.done['algebra/uttrykk-identiteter'], false);
  assert.equal(forste.data.done['ukjent/ekstra'], true);
  assert.equal(forste.data.solved['derivasjon/vekstfart/grunn'], true);
  assert.equal(forste.data.solved['derivasjon/vekstfart/tilpasset'], true);
  assert.equal(forste.data.last, 'derivasjon/vekstfart');

  // Begge notatene ved kollisjon bevares uten datatap
  assert.match(forste.data.notes['derivasjon/vekstfart/fordypning'], /Nytt elevnotat/);
  assert.match(forste.data.notes['derivasjon/vekstfart/fordypning'], /Gammelt elevnotat/);
  assert.equal(forste.data.notes['algebra/potenser-rotter/fordypning'], 'Kun gammelt notat');

  // Idempotent: andre kjøring skal være en ren no-op
  const andre = migrerLesing(forste.data);
  assert.equal(andre.endret, false);
  assert.deepEqual(andre.data, forste.data);
});

test('lesOgMigrerLesing lagrer migrert tilstand første gang og hopper over skriving ved neste lasting', () => {
  let skrivinger = 0;
  const lager = lagLagring({
    [nokler.lesing]: JSON.stringify({
      done: { 'derivasjon/1': true },
      solved: { 'derivasjon/1/1': true },
      notes: { 'derivasjon/1/3': 'Notat om |x|' },
      last: 'derivasjon/1'
    })
  });
  const opprinneligSet = lager.setItem;
  lager.setItem = (k, v) => { skrivinger++; opprinneligSet(k, v); };

  const forste = lesOgMigrerLesing(lager, nokler.lesing);
  assert.equal(forste.endret, true);
  assert.equal(skrivinger, 1);
  assert.equal(forste.data.done['derivasjon/vekstfart'], true);
  assert.equal(forste.data.solved['derivasjon/vekstfart/grunn'], true);
  assert.equal(forste.data.notes['derivasjon/vekstfart/fordypning'], 'Notat om |x|');
  assert.equal(forste.data.last, 'derivasjon/vekstfart');

  const andre = lesOgMigrerLesing(lager, nokler.lesing);
  assert.equal(andre.endret, false);
  assert.equal(skrivinger, 1);
});

test('gjenopprettKopi migrerer eldre 1T-sikkerhetskopi automatisk til stabile nøkler', () => {
  const lager = lagLagring();
  gjenopprettKopi(lager, {
    format: 'matematikkverksted-1t-sikkerhetskopi',
    version: 1,
    tid: 1000,
    data: {
      lesing: {
        done: { 'derivasjon/1': true },
        solved: { 'derivasjon/1/1': true },
        notes: { 'derivasjon/1/3': 'Fra sikkerhetskopi' },
        last: 'derivasjon/1'
      },
      oving: null,
      pilot: null
    }
  });
  const lagret = JSON.parse(lager.getItem(nokler.lesing));
  assert.equal(lagret.versjon, LESING_VERSJON);
  assert.equal(lagret.done['derivasjon/vekstfart'], true);
  assert.equal(lagret.solved['derivasjon/vekstfart/grunn'], true);
  assert.equal(lagret.notes['derivasjon/vekstfart/fordypning'], 'Fra sikkerhetskopi');
  assert.equal(lagret.last, 'derivasjon/vekstfart');
});
