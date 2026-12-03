import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  LAEREVERK_SEKSJONER,
  seksjonForNr,
  seksjonerForFerdighet,
  ordlisteForFerdighet,
  vanligeFeilForFerdighet,
  pdfLenke
} from '../dist/laereverk-katalog.js';
import { kapitler } from '../dist/innhold.js';

const repoRot = resolve(fileURLToPath(new URL('../..', import.meta.url)));
const gyldige1TFerdigheter = new Set(kapitler.flatMap(k => k.leksjoner.map(l => l.ferdighetId)));

test('laereverk-katalog dekker alle 23 1T-seksjoner og alle 69 OneNote-PDF-er', () => {
  assert.equal(LAEREVERK_SEKSJONER.length, 23);
  let antallPdf = 0;
  for (const s of LAEREVERK_SEKSJONER) {
    assert.ok(s.nr && s.tittel, `Mangler nr/tittel på ${JSON.stringify(s)}`);
    assert.ok(s.km.length > 0, `Mangler kompetansemål på ${s.nr}`);
    assert.ok(s.ferdigheter.length > 0, `Mangler ferdighetskobling på ${s.nr}`);
    for (const fid of s.ferdigheter) {
      assert.ok(gyldige1TFerdigheter.has(fid), `Ugyldig ferdighet ${fid} i seksjon ${s.nr}`);
    }
    for (const type of ['teori', 'utfordring', 'fasit']) {
      assert.ok(s.pdf[type], `Mangler ${type}-PDF for seksjon ${s.nr}`);
      assert.ok(existsSync(resolve(repoRot, s.pdf[type])), `PDF mangler på disk: ${s.pdf[type]}`);
      antallPdf++;
    }
    assert.ok(s.hvaKanJeg.length >= 3, `For få «Hva kan jeg?»-punkter i ${s.nr}`);
    for (const k of s.hvaKanJeg) {
      const dollar = (k.tekst.match(/\$/g) || []).length;
      assert.equal(dollar % 2, 0, `Ubalansert matte i hvaKanJeg (${s.nr}): ${k.tekst}`);
    }
  }
  assert.equal(antallPdf, 69);
});

test('oppslag for ferdighet gir seksjoner, ordliste, vanlige feil og kodet PDF-lenke', () => {
  const s11 = seksjonForNr('1.1');
  assert.equal(s11.tittel, 'Potenser');

  const potensSeksjoner = seksjonerForFerdighet('algebra/1');
  assert.deepEqual(potensSeksjoner.map(s => s.nr), ['1.1', '1.3']);

  const ord = ordlisteForFerdighet('algebra/1');
  assert.ok(ord.length >= 4);
  assert.ok(ord.some(o => o.ord.toLowerCase().includes('potens')));

  const feil = vanligeFeilForFerdighet('algebra/1');
  assert.ok(feil.length >= 2);

  const lenke = pdfLenke(s11.pdf.teori, '..');
  assert.ok(lenke.startsWith('../pdf/01-tall-og-algebra/'));
  assert.ok(lenke.includes('%20'));
});
