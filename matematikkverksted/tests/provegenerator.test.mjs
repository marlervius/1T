import test from 'node:test';
import assert from 'node:assert/strict';
import { byggProve, proveTilHtml, proveTilLatex } from '../dist/provegenerator.js';
import { ferdigheterA } from '../dist/oving-a.js';
import { ferdigheterB } from '../dist/oving-b.js';

const alleFerdigheter = [...ferdigheterA, ...ferdigheterB];

test('byggProve lager deterministiske parallelle A/B/C-versjoner med ulike oppgaver og samlede kompetansemål', () => {
  const prove = byggProve({
    tittel: 'Halvårsprøve 1T',
    varighetMin: 90,
    ferdigheter: alleFerdigheter,
    valgteIder: ['algebra/1', 'likninger/1', 'andregrad/1'],
    antallPerFerdighet: 2,
    nivaaFordeling: [0, 1, 2],
    versjoner: 3,
    basisSeed: 42
  });

  assert.equal(prove.versjoner.length, 3);
  assert.deepEqual(prove.versjoner.map(v => v.bokstav), ['A', 'B', 'C']);
  assert.equal(prove.versjoner[0].oppgaver.length, 6);
  assert.ok(prove.kompetansemaal.length > 0);
  assert.ok(prove.versjoner[0].totalPoeng >= 12);

  // Versjon A og B skal ha ulike frø og oppgavetekster
  const teksterA = prove.versjoner[0].oppgaver.map(o => o.sporsmal).join('|');
  const teksterB = prove.versjoner[1].oppgaver.map(o => o.sporsmal).join('|');
  assert.notEqual(teksterA, teksterB);

  // Deterministisk: samme parametre gir identisk prøve
  const prove2 = byggProve({
    tittel: 'Halvårsprøve 1T',
    varighetMin: 90,
    ferdigheter: alleFerdigheter,
    valgteIder: ['algebra/1', 'likninger/1', 'andregrad/1'],
    antallPerFerdighet: 2,
    nivaaFordeling: [0, 1, 2],
    versjoner: 3,
    basisSeed: 42
  });
  assert.deepEqual(prove, prove2);
});

test('proveTilHtml og proveTilLatex produserer utskriftsklar elevprøve og gyldig LaTeX med fasit', () => {
  const prove = byggProve({
    tittel: 'Kapittelprøve 2',
    ferdigheter: alleFerdigheter,
    valgteIder: ['likninger/1', 'andregrad/1'],
    antallPerFerdighet: 1,
    nivaaFordeling: [1, 2],
    versjoner: 2
  });

  const elevHtml = proveTilHtml(prove, { versjonIndeks: 0, medFasit: false });
  const fasitHtml = proveTilHtml(prove, { versjonIndeks: 0, medFasit: true });
  assert.match(elevHtml, /Kapittelprøve 2 \(Versjon A\)/);
  assert.doesNotMatch(elevHtml, /Løsningsforslag:/);
  assert.match(fasitHtml, /Løsningsforslag:/);

  const tex = proveTilLatex(prove, { versjonIndeks: 1, medFasit: true });
  assert.match(tex, /\\usepackage\{laereverk\}/);
  assert.match(tex, /Versjon B/);
  assert.match(tex, /\\oppg\{1\}/);
  assert.match(tex, /\\textit\{Fasit:\}/);
});
