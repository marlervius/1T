import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { delMatteTekst, escapeHtml, harMatte, mathHtml } from '../dist/matematikk.js';
import { mountPractice } from '../dist/pfag/practice.js';
import { course as course1p } from '../dist/pfag/1p.js';
import { course as course2p } from '../dist/pfag/2p.js';
import { course as courseHo } from '../dist/pfag/1py-ho.js';
import { course as courseElektro } from '../dist/pfag/1py-elektro.js';

const distDir = resolve(fileURLToPath(new URL('../dist', import.meta.url)));

function medMockKatex(fn) {
  const opprinnelig = globalThis.katex;
  const kall = [];
  globalThis.katex = {
    renderToString(tex, opts) {
      kall.push({ tex, opts });
      return `<span class="katex" data-tex="${escapeHtml(tex)}">${escapeHtml(tex)}</span>`;
    }
  };
  try {
    return fn(kall);
  } finally {
    if (opprinnelig === undefined) delete globalThis.katex;
    else globalThis.katex = opprinnelig;
  }
}

test('alle fire P-fag laster lokal KaTeX CSS og JS før pfag/app.js uten ekstern CDN', () => {
  for (const fil of ['1p.html', '2p.html', '1py-ho.html', '1py-elektro.html']) {
    const html = readFileSync(resolve(distDir, fil), 'utf8');
    assert.match(html, /href="\.\/vendor\/katex\/katex\.min\.css"/, `${fil}: mangler lokal KaTeX CSS`);
    assert.match(html, /<script defer src="\.\/vendor\/katex\/katex\.min\.js"><\/script>/, `${fil}: mangler lokal KaTeX JS`);
    const katexPos = html.indexOf('./vendor/katex/katex.min.js');
    const appPos = html.indexOf('./pfag/app.js');
    assert.ok(katexPos > 0 && katexPos < appPos, `${fil}: KaTeX må lastes før pfag/app.js`);
    assert.doesNotMatch(html, /https?:\/\/[^"']*(katex|cdn|unpkg|jsdelivr)/i, `${fil}: skal ikke bruke ekstern CDN`);
  }
});

test('mathHtml og delMatteTekst rendrer matematikk mellom dollartegn og unnslipper HTML trygt', () => {
  medMockKatex(kall => {
    const html = mathHtml('Løs $2x + 3 = 11$ for <b>x</b> og sjekk $\\frac{8}{2} = 4$.');
    assert.equal(kall.length, 2);
    assert.equal(kall[0].tex, '2x + 3 = 11');
    assert.equal(kall[0].opts.trust, false);
    assert.equal(kall[0].opts.throwOnError, false);
    assert.equal(kall[1].tex, '\\frac{8}{2} = 4');
    assert.match(html, /&lt;b&gt;x&lt;\/b&gt;/);
    assert.doesNotMatch(html, /<b>/);
    assert.match(html, /class="katex"/);
  });

  // Uten KaTeX lastet faller mathHtml trygt tilbake på HTML-escaping
  const utenKatex = mathHtml('Regn ut $<script>$ og $x^2$.');
  assert.doesNotMatch(utenKatex, /<script>/);
  assert.match(utenKatex, /&lt;script&gt;/);
});

test('vanlig norsk tekst med tall, prosent, promille, valuta og regnearkreferanser ødelegges ikke', () => {
  medMockKatex(kall => {
    const eksempler = [
      'En pris på 800 kr øker med 15 %: 0,15 · 800 = 120 kr. Feilandel: 3 ‰.',
      'Formelen =B2*$C$1 kan kopieres nedover.',
      'En absolutt cellereferanse, for eksempel $B$1, holder en felles sats.',
      'Prisen er $50, eller $10 og $20 med 25 % rabatt.',
      'Unnsluppet dollartegn \\$100 beholdes.'
    ];

    for (const tekst of eksempler) {
      assert.equal(harMatte(tekst), false, `Skal ikke tolkes som matematikk: ${tekst}`);
      const ut = mathHtml(tekst);
      assert.doesNotMatch(ut, /class="katex"/, `Skal ikke kalle KaTeX på: ${tekst}`);
    }
    assert.equal(kall.length, 0);
    assert.equal(mathHtml('Formelen =B2*$C$1 kan kopieres nedover.'), 'Formelen =B2*$C$1 kan kopieres nedover.');
    assert.equal(mathHtml('Referanse $B$1 i regneark.'), 'Referanse $B$1 i regneark.');
    assert.equal(mathHtml('Pris $10 og $20.'), 'Pris $10 og $20.');

    // Blanding av valuta og ekte matematikk i samme avsnitt
    const blanding = mathHtml('Prisen er $50. Regn ut $x^2 + 1$ ved 10 % rabatt.');
    assert.equal(kall.length, 1);
    assert.equal(kall[0].tex, 'x^2 + 1');
    assert.match(blanding, /^Prisen er \$50\. Regn ut <span class="katex"/);
    assert.match(blanding, /ved 10 % rabatt\.$/);
  });
});

test('eksisterende innhold i 1P, 2P, 1P-Y HO og 1P-Y Elektro bevarer regnearkreferanser, kr og prosent', () => {
  medMockKatex(() => {
    for (const fag of [course1p, course2p, courseHo, courseElektro]) {
      for (const ch of fag.chapters) {
        const tekster = [
          ch.summary,
          ...(Array.isArray(ch.theory) ? ch.theory : [ch.theory]),
          ...(Array.isArray(ch.example) ? ch.example : [ch.example]),
          ...(Array.isArray(ch.activity) ? ch.activity : [ch.activity]),
          ...(Array.isArray(ch.model) ? ch.model : [ch.model]),
          ...(Array.isArray(ch.teacher) ? ch.teacher : [ch.teacher]),
          ...(ch.goals || [])
        ];
        for (const t of tekster) {
          const rendret = mathHtml(t);
          if (String(t).includes('$C$1')) assert.match(rendret, /=B2\*\$C\$1/);
          if (String(t).includes('$B$1')) assert.match(rendret, /\$B\$1/);
        }
        for (let level = 0; level < 3; level++) {
          const oppg = ch.task(level, 7);
          for (const felt of [oppg.q, oppg.hint, oppg.solution, oppg.feedback]) {
            const rendret = mathHtml(felt);
            assert.equal(typeof rendret, 'string');
            assert.ok(rendret.length > 0);
          }
        }
      }
    }
  });
});

test('pfag/practice.js rendrer oppgaver, hint, løsning og eksempler med KaTeX uten å skade valuta/prosent', () => {
  class MockEl {
    constructor(tag) { this.tag = tag; this.children = []; this.events = {}; this.value = ''; this.innerHTML = ''; this.textContent = ''; }
    append(child) { this.children.push(child); }
    replaceChildren(...children) { this.children = children; }
    addEventListener(name, fn) { this.events[name] = fn; }
    setAttribute(name, value) { this[name] = value; }
    focus() {}
    querySelector(sel) { return this.find(n => n.tag === sel); }
    find(pred) {
      if (pred(this)) return this;
      for (const c of this.children) { const hit = c.find(pred); if (hit) return hit; }
    }
    all(pred, acc = []) {
      if (pred(this)) acc.push(this);
      for (const c of this.children) c.all(pred, acc);
      return acc;
    }
  }

  const gammelDoc = globalThis.document;
  const gammelStorageDesc = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const lager = new Map();
  globalThis.document = { createElement: tag => new MockEl(tag) };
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
    medMockKatex(() => {
      const kap = {
        id: 'vekst',
        title: 'Vekst',
        example: ['Vekstfaktor: $1 + \\frac{15}{100} = 1{,}15$ og cellereferanse =B2*$C$1.'],
        task() {
          return {
            q: 'Finn ny pris når 200 kr øker med $15\\,\\%$ (faktor $1{,}15$).',
            answer: 230,
            unit: 'kr',
            hint: 'Regn ut $200 \\cdot 1{,}15$ med 15 % økning.',
            solution: '$200 \\cdot 1{,}15 = 230$ kr.',
            wrong: 30,
            feedback: '30 kr er økningen (15 %), ikke sluttprisen.'
          };
        }
      };
      const root = new MockEl('div');
      mountPractice(root, { title: '1P', chapters: [kap] }, kap, false);

      const overskrift = root.find(n => n.tag === 'h3');
      assert.match(overskrift.innerHTML, /class="katex"/);
      assert.match(overskrift.innerHTML, /200 kr/);

      const hintKnapp = root.find(n => n.tag === 'button' && n.textContent === 'Vis hint');
      hintKnapp.events.click();
      const hintEl = root.all(n => n.tag === 'p' && n.className === 'feedback').find(n => n.innerHTML.includes('katex'));
      assert.ok(hintEl, 'Hint med matematikk skal rendres med KaTeX');
      assert.match(hintEl.innerHTML, /15 % økning/);

      const eksempelEl = root.find(n => n.tag === 'li');
      assert.match(eksempelEl.innerHTML, /class="katex"/);
      assert.match(eksempelEl.innerHTML, /=B2\*\$C\$1/);
    });
  } finally {
    globalThis.document = gammelDoc;
    if (gammelStorageDesc) Object.defineProperty(globalThis, 'localStorage', gammelStorageDesc);
    else delete globalThis.localStorage;
  }
});
