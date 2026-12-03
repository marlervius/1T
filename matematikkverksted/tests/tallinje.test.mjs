import test from 'node:test';
import assert from 'node:assert/strict';
import {
  beregnSkala,
  erLikeIntervaller,
  formaterIntervall,
  sammenlignIntervallTekst,
  tallinjeMarkup,
  tolkIntervall
} from '../dist/tallinje.js';

test('tolkIntervall støtter åpne, lukkede, halvåpne, uendelige og ulikhetsformer', () => {
  assert.deepEqual(tolkIntervall('[2; 3]'), { lo: 2, hi: 3, lc: true, hc: true });
  assert.deepEqual(tolkIntervall('[2;3)'), { lo: 2, hi: 3, lc: true, hc: false });
  assert.deepEqual(tolkIntervall('(−2,5; 5/2]'), { lo: -2.5, hi: 2.5, lc: false, hc: true });
  assert.deepEqual(tolkIntervall('⟨-1; 4⟩'), { lo: -1, hi: 4, lc: false, hc: false });
  assert.deepEqual(tolkIntervall('(-inf; 4]'), { lo: -Infinity, hi: 4, lc: false, hc: true });
  assert.deepEqual(tolkIntervall('(2; ∞)'), { lo: 2, hi: Infinity, lc: false, hc: false });
  assert.deepEqual(tolkIntervall('ℝ'), { lo: -Infinity, hi: Infinity, lc: false, hc: false });
  assert.deepEqual(tolkIntervall('-2 < x ≤ 3'), { lo: -2, hi: 3, lc: false, hc: true });
  assert.deepEqual(tolkIntervall('x <= 4'), { lo: -Infinity, hi: 4, lc: false, hc: true });
  assert.deepEqual(tolkIntervall('x > 2'), { lo: 2, hi: Infinity, lc: false, hc: false });
  assert.deepEqual(tolkIntervall({ lo: null, hi: 4, lc: false, hc: true }), { lo: -Infinity, hi: 4, lc: false, hc: true });

  // Ugyldige intervaller avvises trygt
  assert.equal(tolkIntervall('[-inf; 4]'), null);
  assert.equal(tolkIntervall('[5; 2]'), null);
  assert.equal(tolkIntervall('(3; 3)'), null);
  assert.equal(tolkIntervall('hei'), null);
  assert.equal(tolkIntervall(''), null);
});

test('tallinjeMarkup sammenlikner [2;3] mot [2;3) med fylte og åpne sirkler og avviksmarkering', () => {
  const html = tallinjeMarkup({ elev: '[2;3]', fasit: { lo: 2, hi: 3, lc: true, hc: false } });
  assert.match(html, /class="tallinje-figur"/);
  assert.match(html, /class="tallinje-svg"/);
  assert.match(html, /data-intervall="\[2; 3\]"/);
  assert.match(html, /data-intervall="\[2; 3\)"/);

  // Elevsvar [2;3] har to fylte sirkler; fasit [2;3) har fylt ved 2 og åpen ved 3
  const elevSpor = html.match(/<g class="tl-spor tl-elev"[\s\S]*?<\/g>/)?.[0] || '';
  const fasitSpor = html.match(/<g class="tl-spor tl-fasit"[\s\S]*?<\/g>/)?.[0] || '';
  assert.equal((elevSpor.match(/tl-lukket/g) || []).length, 2);
  assert.equal((elevSpor.match(/tl-aapen/g) || []).length, 0);
  assert.match(elevSpor, /class="tl-avvik"/);

  assert.equal((fasitSpor.match(/tl-lukket/g) || []).length, 1);
  assert.equal((fasitSpor.match(/tl-aapen/g) || []).length, 1);
  assert.match(fasitSpor, /data-endepunkt="ekskludert" data-verdi="3"/);

  // Forklarende norsk tekst om ulikt endepunkt
  assert.match(html, /Samme grenser, men ulikt endepunkt/);
  assert.match(html, /3 skal være ekskludert/);
});

test('tallinjeMarkup viser piler for uendelige grenser og riktig skala', () => {
  const html = tallinjeMarkup({ elev: '(-inf; 4]', fasit: { lo: 4, hi: Infinity, lc: false, hc: false } });
  assert.match(html, /tl-pil-venstre/);
  assert.match(html, /data-retning="venstre"/);
  assert.match(html, /tl-pil-hoyre/);
  assert.match(html, /data-retning="hoyre"/);
  assert.match(html, /data-intervall="\(−∞; 4\]"/);
  assert.match(html, /data-intervall="\(4; ∞\)"/);

  const hele = tallinjeMarkup({ fasit: 'ℝ' });
  assert.match(hele, /tl-pil-venstre/);
  assert.match(hele, /tl-pil-hoyre/);
  assert.doesNotMatch(hele, /class="tl-punkt/);

  const skala = beregnSkala([tolkIntervall('[2; 3)')]);
  assert.ok(skala.min < 2 && skala.max > 3);
  assert.deepEqual(skala.endepunkter, [2, 3]);
  assert.equal(erLikeIntervaller(tolkIntervall('[2;3)'), tolkIntervall('2 <= x < 3')), true);
  assert.equal(formaterIntervall(tolkIntervall('(-inf; 2,5]')), '(−∞; 2,5]');
  assert.match(sammenlignIntervallTekst(tolkIntervall('[2;3)'), tolkIntervall('[2;3)')), /stemmer med fasit/);
});

test('oving.js viser SVG-tallinje i tilbakemelding på likninger/3 nivå 2 ved feil endepunkt', async () => {
  const lager = new Map();
  const gammelStorageDesc = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const gammelWin = globalThis.window;
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    writable: true,
    value: {
      getItem: k => lager.get(k) ?? null,
      setItem: (k, v) => lager.set(k, String(v)),
      removeItem: k => lager.delete(k)
    }
  });
  globalThis.window = { addEventListener() {} };

  try {
    const oving = await import('../dist/oving.js?tallinje=' + Math.random());
    oving.seRute('tren', 'likninger/3', 2);
    const aktiv = JSON.parse(lager.get('matematikkverksted-1t-oving-v1')).active;
    const { lo, hi } = aktiv.opp.svar;
    assert.equal(aktiv.opp.type, 'intervall');
    assert.equal(aktiv.opp.svar.lc, true);
    assert.equal(aktiv.opp.svar.hc, false);

    const listeners = new Map();
    const input = { value: `[${lo}; ${hi}]`, addEventListener: (ev, fn) => listeners.set('#oving-svar' + ev, fn) };
    const root = {
      querySelector(sel) {
        if (sel === '#oving-svar') return input;
        return { addEventListener: (ev, fn) => listeners.set(sel + ev, fn), focus() {} };
      },
      querySelectorAll() { return []; }
    };
    const render = () => {
      listeners.clear();
      oving.bindOving(root, 'tren', 'likninger/3', 2, render);
    };
    render();
    listeners.get('#oving-svarinput')();
    listeners.get('#sjekk-ovingsubmit')({ preventDefault() {} });

    const html = oving.trenSide('likninger/3', 2);
    assert.match(html, /Høyre endepunkt gjør nevneren lik null/);
    assert.match(html, /class="tallinje-figur"/);
    assert.match(html, new RegExp(`data-intervall="\\[${lo}; ${hi}\\]"`));
    assert.match(html, new RegExp(`data-intervall="\\[${lo}; ${hi}\\)"`));
  } finally {
    if (gammelStorageDesc) Object.defineProperty(globalThis, 'localStorage', gammelStorageDesc);
    else delete globalThis.localStorage;
    if (gammelWin === undefined) delete globalThis.window;
    else globalThis.window = gammelWin;
  }
});
