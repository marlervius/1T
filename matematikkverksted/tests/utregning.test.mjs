import test from 'node:test';
import assert from 'node:assert/strict';
import {
  erEkvivalentUttrykk,
  erEkvivalentLikning,
  diagnostiserStegFeil,
  vurderUtregning,
  STEG_OPPGAVER
} from '../dist/utregning.js';

test('eksakt uttrykksekvivalens med brøker, parenteser og potenser', () => {
  assert.equal(erEkvivalentUttrykk('(x + 3)^2 - 9', 'x^2 + 6x'), true);
  assert.equal(erEkvivalentUttrykk('3(2x - 1) - (x - 5)', '5x + 2'), true);
  assert.equal(erEkvivalentUttrykk('(x + 3)^2', 'x^2 + 9'), false);
  assert.equal(erEkvivalentUttrykk('0,5x + 1/2', '(x + 1)/2'), true);
});

test('eksakt likningsekvivalens uavhengig av side og skalering', () => {
  assert.equal(erEkvivalentLikning('4(x - 2) = 2x + 6', '4x - 8 = 2x + 6'), true);
  assert.equal(erEkvivalentLikning('4x - 8 = 2x + 6', '2x = 14'), true);
  assert.equal(erEkvivalentLikning('2x = 14', 'x = 7'), true);
  assert.equal(erEkvivalentLikning('2x = 14', '7 = x'), true);
  assert.equal(erEkvivalentLikning('4x - 8 = 2x + 6', '2x = -2'), false);
});

test('feildiagnostikk gjenkjenner glemt kryssledd, parentesfeil og fortegnsfeil ved flytting', () => {
  const kryss = diagnostiserStegFeil('(x + 3)^2', 'x^2 + 9', 'uttrykk');
  assert.equal(kryss.kode, 'glemt_kryssledd');

  const fortegnKryss = diagnostiserStegFeil('(x - 4)^2', 'x^2 + 8x + 16', 'uttrykk');
  assert.equal(fortegnKryss.kode, 'fortegn_kryssledd');

  const parentes = diagnostiserStegFeil('3(x + 2)', '3x + 2', 'uttrykk');
  assert.equal(parentes.kode, 'parentes_konstant');

  const flytting = diagnostiserStegFeil('4x - 8 = 2x + 6', '2x = -2', 'likning');
  assert.equal(flytting.kode, 'flytting_fortegn');

  const enSide = diagnostiserStegFeil('2x = 14', 'x = 14', 'likning');
  assert.equal(enSide.kode, 'kun_en_side');
});

test('vurderUtregning godkjenner riktige flerlinjers løsninger og peker ut nøyaktig feillinje', () => {
  for (const opp of STEG_OPPGAVER) {
    const ok = vurderUtregning({
      modus: opp.modus,
      start: opp.start,
      maal: opp.maal,
      linjer: opp.eksempel
    });
    assert.equal(ok.gyldig, true, opp.id);
    assert.equal(ok.fullfort, true, opp.id);
    assert.equal(ok.forsteFeil, null, opp.id);
  }

  const medFeil = vurderUtregning({
    modus: 'likning',
    start: '4(x - 2) = 2x + 6',
    maal: 'x = 7',
    linjer: ['4x - 8 = 2x + 6', '2x = -2', 'x = -1']
  });
  assert.equal(medFeil.gyldig, false);
  assert.equal(medFeil.fullfort, false);
  assert.equal(medFeil.steg[0].status, 'ok');
  assert.equal(medFeil.steg[1].status, 'feil');
  assert.equal(medFeil.steg[1].feilkode, 'flytting_fortegn');
  assert.equal(medFeil.forsteFeil.indeks, 1);
});
