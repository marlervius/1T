import test from 'node:test';
import assert from 'node:assert/strict';
import { course as s1 } from '../dist/pfag/s1.js';
import { course as s2 } from '../dist/pfag/s2.js';
import { vurder } from '../dist/motor.js';

for (const [navn, kurs] of [['S1', s1], ['S2', s2]]) {
  test(`${navn}: komplett kapittelstruktur, LK20-mål og gyldige 3-nivås oppgavegeneratorer`, () => {
    assert.equal(kurs.title, navn);
    assert.equal(kurs.chapters.length, 6);
    for (const ch of kurs.chapters) {
      assert.ok(ch.id && ch.title && ch.summary, `${navn}: mangler metadata i ${ch.id}`);
      assert.ok(ch.theory.length >= 2, `${navn}/${ch.id}: mangler teori`);
      assert.ok(ch.example.length >= 2, `${navn}/${ch.id}: mangler eksempel`);
      assert.ok(ch.goals.length >= 1, `${navn}/${ch.id}: mangler kompetansemål`);
      assert.ok(ch.criteria.length >= 2, `${navn}/${ch.id}: mangler vurderingskriterier`);

      for (const level of [0, 1, 2]) {
        for (const seed of [1, 7, 19, 42]) {
          const t = ch.task(level, seed);
          assert.ok(t.q && Number.isFinite(t.answer), `${navn}/${ch.id} L${level} S${seed}`);
          const ok = vurder({ type: 'tall', svar: t.answer }, String(t.answer).replace('.', ','));
          assert.equal(ok.riktig, true, `${navn}/${ch.id} L${level} S${seed}: fasit godtas ikke`);
          if (t.wrong !== null && t.wrong !== undefined) {
            assert.notEqual(t.wrong, t.answer, `${navn}/${ch.id} L${level} S${seed}: feilsvar lik fasit`);
          }
        }
      }
    }
  });
}
