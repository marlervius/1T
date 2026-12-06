import test from 'node:test';
import assert from 'node:assert/strict';
import { course as statistikk } from '../dist/pfag/statistikk.js';
import { course as okonomi } from '../dist/pfag/okonomi.js';
import { vurder } from '../dist/motor.js';

for (const [navn, kode, kurs] of [
  ['Statistikk', 'MAT11-01', statistikk],
  ['Økonomi', 'MAT12-01', okonomi]
]) {
  test(`${navn} (${kode}): komplett kapittelstruktur, Udir-mål og gyldige 3-nivås oppgavegeneratorer`, () => {
    assert.equal(kurs.title, navn);
    assert.ok(kurs.source.includes(kode), `Mangler Udir-kode ${kode} i kilde-URL`);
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
