import test from 'node:test';
import assert from 'node:assert/strict';
import { byggGrafLayout, ferdighetskartMarkup } from '../dist/ferdighetskart.js';
import { ferdigheterA } from '../dist/oving-a.js';
import { ferdigheterB } from '../dist/oving-b.js';
import { grunnlag } from '../dist/grunnlag.js';

const alleFerdigheter = [...ferdigheterA, ...ferdigheterB, ...grunnlag];

test('byggGrafLayout plasserer alle 28 ferdigheter med forkunnskapspiler fra venstre mot høyre', () => {
  const layout = byggGrafLayout(alleFerdigheter, []);
  assert.equal(layout.noder.length, 28);
  assert.ok(layout.kanter.length >= 30);

  const perId = new Map(layout.noder.map(n => [n.id, n]));
  for (const id of ['grunnlag/1', 'grunnlag/2', 'grunnlag/3', 'grunnlag/4', 'likninger/3', 'andregrad/3', 'polynomdivisjon/3']) {
    assert.ok(perId.has(id), `Mangler node ${id}`);
  }

  for (const kant of layout.kanter) {
    const fra = perId.get(kant.fra);
    const til = perId.get(kant.til);
    assert.ok(fra && til);
    assert.ok(fra.x < til.x, `Kant ${kant.fra} -> ${kant.til} må gå fra venstre til høyre`);
  }
});

test('ferdighetskartMarkup fargekoder mestringstrinn 0–3, lenker til #tren/<id> og skiller leksjonsaktivitet', () => {
  const dag = 86400000;
  const na = 10 * dag;
  const logg = [
    // grunnlag/1 -> trinn 3 (to ulike selvstendige + ny kontroll neste dag)
    { id: 'grunnlag/1', variant: 'v1', nivaa: 1, riktig: true, hint: 0, forsok: 1, tid: 1 * dag },
    { id: 'grunnlag/1', variant: 'v2', nivaa: 1, riktig: true, hint: 0, forsok: 1, tid: 1 * dag + 1000 },
    { id: 'grunnlag/1', variant: 'v3', nivaa: 1, riktig: true, hint: 0, forsok: 1, tid: 2 * dag + 2000 },
    // grunnlag/2 -> trinn 2 (klar, ikke repetert neste dag)
    { id: 'grunnlag/2', variant: 'v1', nivaa: 1, riktig: true, hint: 0, forsok: 1, tid: na - 2000 },
    { id: 'grunnlag/2', variant: 'v2', nivaa: 1, riktig: true, hint: 0, forsok: 1, tid: na - 1000 },
    // algebra/1 -> trinn 1 (under øving)
    { id: 'algebra/1', variant: 'v1', nivaa: 1, riktig: false, hint: 1, forsok: 1, tid: na - 500 }
  ];

  const layout = byggGrafLayout(alleFerdigheter, logg, {
    now: na,
    leksjonsAktivitet: new Set(['algebra/2'])
  });
  const perId = new Map(layout.noder.map(n => [n.id, n]));
  assert.equal(perId.get('grunnlag/1').trinn, 3);
  assert.equal(perId.get('grunnlag/1').forfalt, true);
  assert.equal(perId.get('grunnlag/2').trinn, 2);
  assert.equal(perId.get('algebra/1').trinn, 1);
  assert.equal(perId.get('algebra/2').trinn, 0);
  assert.equal(perId.get('algebra/2').leksjonAktiv, true);

  const html = ferdighetskartMarkup(alleFerdigheter, logg, {
    leksjonsAktivitet: new Set(['algebra/2'])
  });
  assert.match(html, /href="#tren\/grunnlag\/1"/);
  assert.match(html, /href="#tren\/likninger\/3"/);
  assert.match(html, /fk-trinn-3/);
  assert.match(html, /fk-trinn-2/);
  assert.match(html, /fk-trinn-1/);
  assert.match(html, /fk-trinn-0/);
  assert.match(html, /data-skill="algebra\/2"[^>]*data-leksjon-aktiv="1"/);
  assert.match(html, /<marker id="fk-pil-/);
});
