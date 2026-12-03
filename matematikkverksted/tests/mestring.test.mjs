import test from 'node:test';
import assert from 'node:assert/strict';
import { DAG_MS, UKE_MS, beregnGjenhenting, beregnMestring, erSelvkorrigert, erSelvstendig } from '../dist/mestring.js';
import { statusFor } from '../dist/motor.js';
import { progress } from '../dist/pfag/practice.js';

const obs = (variant, tid, nivaa = 1, ekstra = {}) => ({
  variant,
  tid,
  nivaa,
  riktig: true,
  stotte: false,
  forsok: 1,
  ...ekstra
});

test('beregnMestring krever to ulike selvstendige varianter, 24t bekreftelse og 7d forfall', () => {
  assert.equal(erSelvstendig(obs('A', 100)), true);
  assert.equal(erSelvstendig(obs('A', 100, 1, { stotte: true })), false);
  assert.equal(erSelvstendig(obs('A', 100, 1, { forsok: 2 })), false);
  assert.equal(erSelvstendig(obs('A', 100, 1, { riktig: false })), false);

  // Samme variant to ganger gir ikke trinn 2
  const samme = beregnMestring([obs('A', 100), obs('A', 200)], { now: 300 });
  assert.equal(samme.trinn, 1);
  assert.equal(samme.forfalt, false);

  // Bare støtte-nivå (nivaa 0) gir ikke trinn 2
  const bareNivaa0 = beregnMestring([obs('A', 100, 0), obs('B', 200, 0)], { now: 300 });
  assert.equal(bareNivaa0.trinn, 1);

  // To ulike selvstendige med minst én på nivaa >= 1 gir trinn 2
  const klar = beregnMestring([obs('A', 100, 0), obs('B', 200, 1)], { now: 300 });
  assert.equal(klar.trinn, 2);
  assert.equal(klar.forfalt, false);

  // Forfaller etter nøyaktig 24 timer
  assert.equal(beregnMestring([obs('A', 100, 0), obs('B', 200, 1)], { now: 200 + DAG_MS - 1 }).forfalt, false);
  assert.equal(beregnMestring([obs('A', 100, 0), obs('B', 200, 1)], { now: 200 + DAG_MS }).forfalt, true);

  // Ny selvstendig variant etter 24 timer gir bekreftelse (trinn 3)
  const bekreftet = beregnMestring(
    [obs('A', 100, 1), obs('B', 200, 1), obs('C', 200 + DAG_MS, 1)],
    { now: 200 + DAG_MS + 1000 }
  );
  assert.equal(bekreftet.trinn, 3);
  assert.equal(bekreftet.forfalt, false);

  // Forfaller etter 7 dager og kan vedlikeholdes ved gjenbruk av tidligere variant
  const etterUke = 200 + DAG_MS + UKE_MS;
  assert.equal(
    beregnMestring([obs('A', 100, 1), obs('B', 200, 1), obs('C', 200 + DAG_MS, 1)], { now: etterUke }).forfalt,
    true
  );
  const vedlikeholdt = beregnMestring(
    [obs('A', 100, 1), obs('B', 200, 1), obs('C', 200 + DAG_MS, 1), obs('A', etterUke, 1)],
    { now: etterUke }
  );
  assert.equal(vedlikeholdt.trinn, 3);
  assert.equal(vedlikeholdt.forfalt, false);
});

test('1T (motor.js) og P/R-fag (pfag/practice.js) gir samme bekreftelse og forfall fra felles kjerne', () => {
  const t0 = 10_000;
  const t1 = t0 + 1000;
  const tBekreft = t1 + DAG_MS;
  const tUke = tBekreft + UKE_MS;

  const logg1T = [
    { id: 'algebra/1', variant: 'v1', tid: t0, nivaa: 1, riktig: true, hint: 0, forsok: 1 },
    { id: 'algebra/1', variant: 'v2', tid: t1, nivaa: 1, riktig: true, hint: 0, forsok: 1 },
    { id: 'algebra/1', variant: 'v3', tid: tBekreft, nivaa: 1, riktig: true, hint: 0, forsok: 1 }
  ];

  const status1T = statusFor('algebra/1', logg1T, tBekreft + 500);
  assert.equal(status1T.trinn, 3);
  assert.equal(status1T.forfalt, false);
  assert.equal(statusFor('algebra/1', logg1T, tUke).forfalt, true);

  const gammelStorageDesc = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const lager = new Map();
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    writable: true,
    value: {
      getItem: k => lager.get(k) ?? null,
      setItem: (k, v) => lager.set(k, String(v)),
      removeItem: k => lager.delete(k)
    }
  });

  try {
    const kurs = { title: 'R1', chapters: [{ id: 'grenser', title: 'Grenser' }] };
    const naa = Date.now();
    const klarTid = naa - 2 * DAG_MS;
    const bekreftTid = naa - DAG_MS;
    lager.set('matematikkverksted-r1-practice-v1', JSON.stringify({
      resume: 'grenser',
      diagnostic: null,
      chapters: {
        grenser: {
          level: 1,
          active: null,
          history: [
            { seed: 1, level: 1, variant: 'v1', time: klarTid - 1000, tries: 1, correct: true, hint: false, example: false, solution: false, review: false },
            { seed: 2, level: 1, variant: 'v2', time: klarTid, tries: 1, correct: true, hint: false, example: false, solution: false, review: false },
            { seed: 3, level: 1, variant: 'v3', time: bekreftTid, tries: 1, correct: true, hint: false, example: false, solution: false, review: true }
          ]
        }
      }
    }));

    const r1Status = progress(kurs)[0];
    assert.equal(r1Status.trinn, 3);
    assert.equal(r1Status.status, 'Bekreftet ved repetisjon');
    assert.equal(r1Status.due, false);

    // Etter 8 dager uten ny kontroll forfaller også R1 via samme felles kjerne
    lager.set('matematikkverksted-r1-practice-v1', JSON.stringify({
      resume: 'grenser',
      diagnostic: null,
      chapters: {
        grenser: {
          level: 1,
          active: null,
          history: [
            { seed: 1, level: 1, variant: 'v1', time: naa - 10 * DAG_MS, tries: 1, correct: true, hint: false, example: false, solution: false, review: false },
            { seed: 2, level: 1, variant: 'v2', time: naa - 9 * DAG_MS, tries: 1, correct: true, hint: false, example: false, solution: false, review: false },
            { seed: 3, level: 1, variant: 'v3', time: naa - 8 * DAG_MS, tries: 1, correct: true, hint: false, example: false, solution: false, review: true }
          ]
        }
      }
    }));
    const r1Forfalt = progress(kurs)[0];
    assert.equal(r1Forfalt.trinn, 3);
    assert.equal(r1Forfalt.due, true);
  } finally {
    if (gammelStorageDesc) Object.defineProperty(globalThis, 'localStorage', gammelStorageDesc);
    else delete globalThis.localStorage;
  }
});

test('glemselskurve og økende repetisjonsintervall (FSRS-stabilitet) motvirker pugging på kort tid', () => {
  // Ved t = stabilitet er gjenhenting nøyaktig 0,90 (90 %)
  assert.ok(Math.abs(beregnGjenhenting(UKE_MS, UKE_MS) - 0.9) < 1e-9);

  // Pugging av mange varianter på få minutter øker ikke langtidsstabiliteten utover 1 døgn før bekreftelse
  const pugging = ['v1', 'v2', 'v3', 'v4', 'v5'].map((v, i) => obs(v, 1000 + i * 60_000, 1));
  const puggeStatus = beregnMestring(pugging, { now: 1000 + 5 * 60_000 });
  assert.equal(puggeStatus.trinn, 2);
  assert.equal(puggeStatus.stabilitetMs, DAG_MS);

  // Gjentatt fordelt repetisjon øker intervallet dynamisk: 1d -> 7d -> >14d -> >30d
  const t0 = 1000;
  const historikk = [
    obs('v1', t0, 1),
    obs('v2', t0 + 5000, 1),
    obs('v3', t0 + DAG_MS + 5000, 1)
  ];
  const bekreft1 = beregnMestring(historikk, { now: t0 + DAG_MS + 6000 });
  assert.equal(bekreft1.trinn, 3);
  assert.equal(bekreft1.stabilitetMs, UKE_MS);

  const tRep2 = t0 + DAG_MS + 5000 + UKE_MS;
  historikk.push(obs('v1', tRep2, 1));
  const bekreft2 = beregnMestring(historikk, { now: tRep2 + 1000 });
  assert.equal(bekreft2.trinn, 3);
  assert.equal(bekreft2.forfalt, false);
  assert.ok(bekreft2.stabilitetMs > 14 * DAG_MS, `Forventet >14d stabilitet, fikk ${bekreft2.stabilitetMs / DAG_MS}d`);
  // Ikke forfalt etter bare 8 nye dager når stabiliteten har vokst
  assert.equal(beregnMestring(historikk, { now: tRep2 + 8 * DAG_MS }).forfalt, false);

  const tRep3 = tRep2 + bekreft2.stabilitetMs;
  historikk.push(obs('v2', tRep3, 2));
  const bekreft3 = beregnMestring(historikk, { now: tRep3 + 1000 });
  assert.ok(bekreft3.stabilitetMs > 30 * DAG_MS, `Forventet >30d stabilitet, fikk ${bekreft3.stabilitetMs / DAG_MS}d`);
});

test('nyansert kompetansemodell: selvkorrigering, ufarlig utfordringsstrekk og raskere gjenlæring for veteraner', () => {
  assert.equal(erSelvkorrigert(obs('A', 100, 1, { forsok: 2 })), true);
  assert.equal(erSelvkorrigert(obs('A', 100, 1, { forsok: 2, stotte: true })), false);

  // Nivåvekting: utfordringsoppgaver gir sterkere kompetanseevidens enn støttenivå
  const kompStotte = beregnMestring([obs('A', 100, 0)], { now: 200 }).kompetanse;
  const kompOrdinaer = beregnMestring([obs('A', 100, 1)], { now: 200 }).kompetanse;
  const kompUtfordring = beregnMestring([obs('A', 100, 2)], { now: 200 }).kompetanse;
  assert.ok(kompStotte < kompOrdinaer && kompOrdinaer < kompUtfordring);

  // Etablert elev mister ikke bekreftet mestring av én selvkorrigert glipp på 2. forsøk eller ett bom på utfordring (nivå 2)
  const etablert = [
    obs('v1', 0, 1),
    obs('v2', 1000, 1),
    obs('v3', 2 * DAG_MS, 2),
    obs('v4', 11 * DAG_MS, 2),
    obs('v5', 30 * DAG_MS, 2)
  ];
  const etterSelvkorr = beregnMestring(
    [...etablert, obs('v6', 31 * DAG_MS, 1, { forsok: 2 })],
    { now: 31 * DAG_MS + 100 }
  );
  assert.equal(etterSelvkorr.trinn, 3);
  assert.equal(etterSelvkorr.anbefaltNivaa, 1);

  const etterUtfordringsBom = beregnMestring(
    [...etablert, obs('v6', 31 * DAG_MS, 2, { riktig: false })],
    { now: 31 * DAG_MS + 100 }
  );
  assert.equal(etterUtfordringsBom.trinn, 3);
  assert.equal(etterUtfordringsBom.anbefaltNivaa, 1);

  // Ebbinghaus gjenlæringsgevinst: veteran som glipper på kjerneoppgave og bekrefter neste dag får lengre stabilitet enn nybegynner
  const gjenlaertVeteran = beregnMestring(
    [...etablert, obs('v6', 31 * DAG_MS, 1, { riktig: false }), obs('v7', 32 * DAG_MS + 1000, 1)],
    { now: 32 * DAG_MS + 2000 }
  );
  assert.equal(gjenlaertVeteran.trinn, 3);
  assert.ok(gjenlaertVeteran.stabilitetMs > 12 * DAG_MS);

  // Pugging rett etter første bekreftelse skal ikke blåse opp bekreftelser eller skyve ankeret frem
  const bekreftTid = DAG_MS + 1000;
  const puggingEtterBekreft = [
    obs('v1', 0, 1),
    obs('v2', 1000, 1),
    obs('v3', bekreftTid, 1),
    obs('v4', bekreftTid + 2000, 1),
    obs('v5', bekreftTid + 4000, 1),
    obs('v6', bekreftTid + 6000, 1)
  ];
  const etterPugg = beregnMestring(puggingEtterBekreft, { now: bekreftTid + 10_000 });
  assert.equal(etterPugg.trinn, 3);
  assert.equal(etterPugg.bekreftelser, 1);
  assert.equal(etterPugg.bekreftetTid, bekreftTid);
  assert.equal(etterPugg.stabilitetMs, UKE_MS);

  // Etter reell tidsavstand (>= 0,5 * stabilitet siden bekreftelse) teller neste kontroll som bekreftelse nr. 2
  const etterReellRep = beregnMestring(
    [...puggingEtterBekreft, obs('v7', bekreftTid + UKE_MS, 1)],
    { now: bekreftTid + UKE_MS + 1000 }
  );
  assert.equal(etterReellRep.bekreftelser, 2);
  assert.ok(etterReellRep.stabilitetMs > 14 * DAG_MS);
});
