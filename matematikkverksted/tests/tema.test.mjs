import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TEMA_NOKKEL,
  brukTema,
  finnAktivtTema,
  initTema,
  lagreTema,
  lesLagretTema,
  nesteTema
} from '../dist/tema.js';

function lagLagring(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: key => (map.has(key) ? map.get(key) : null),
    setItem: (key, val) => map.set(key, String(val)),
    removeItem: key => map.delete(key),
    _map: map
  };
}

function lagMockDokument(themeColor = '#153e3c') {
  const attrs = new Map([['content', themeColor]]);
  const meta = {
    dataset: {},
    getAttribute: k => attrs.get(k) ?? null,
    setAttribute: (k, v) => attrs.set(k, String(v))
  };
  const label = { textContent: 'Mørk' };
  const btnAttrs = new Map();
  let clickHandler = null;
  const knapp = {
    dataset: {},
    setAttribute: (k, v) => btnAttrs.set(k, String(v)),
    getAttribute: k => btnAttrs.get(k) ?? null,
    querySelector: sel => (sel === '.theme-label' ? label : null),
    addEventListener: (ev, fn) => {
      if (ev === 'click') clickHandler = fn;
    },
    click: () => clickHandler?.()
  };
  const doc = {
    documentElement: { dataset: {} },
    querySelector: sel => (sel === 'meta[name="theme-color"]' ? meta : null),
    querySelectorAll: sel => (sel === '[data-theme-toggle]' ? [knapp] : [])
  };
  return { doc, meta, knapp, label };
}

test('respekterer prefers-color-scheme når ingen preferanse er lagret', () => {
  const storage = lagLagring();
  assert.equal(lesLagretTema(storage), null);
  assert.equal(finnAktivtTema(storage, false), 'light');
  assert.equal(finnAktivtTema(storage, true), 'dark');
});

test('lagret preferanse overstyrer prefers-color-scheme og ugyldige verdier ignoreres', () => {
  assert.equal(finnAktivtTema(lagLagring({ [TEMA_NOKKEL]: 'dark' }), false), 'dark');
  assert.equal(finnAktivtTema(lagLagring({ [TEMA_NOKKEL]: 'light' }), true), 'light');
  assert.equal(finnAktivtTema(lagLagring({ [TEMA_NOKKEL]: 'sepia' }), true), 'dark');
  assert.equal(nesteTema('light'), 'dark');
  assert.equal(nesteTema('dark'), 'light');
});

test('blokkert localStorage kaster ikke feil', () => {
  const blokkert = {
    getItem() { throw new Error('SecurityError'); },
    setItem() { throw new Error('QuotaExceededError'); }
  };
  assert.equal(lesLagretTema(blokkert), null);
  assert.equal(finnAktivtTema(blokkert, true), 'dark');
  assert.equal(lagreTema(blokkert, 'dark'), false);
});

test('initTema oppdaterer DOM, theme-color, knappetekst og lagring uten å røre elevdata', () => {
  const storage = lagLagring({ 'matematikkverksted-1t-v1': '{"done":{"algebra/1":true}}' });
  const { doc, meta, knapp, label } = lagMockDokument('#373165');
  let mediaListener = null;
  const matchMedia = () => ({
    matches: false,
    addEventListener: (ev, fn) => { if (ev === 'change') mediaListener = fn; }
  });

  const api = initTema({ doc, storage, matchMedia });
  assert.equal(api.hentTema(), 'light');
  assert.equal(doc.documentElement.dataset.theme, 'light');
  assert.equal(knapp.getAttribute('aria-pressed'), 'false');
  assert.equal(label.textContent, 'Mørk');
  assert.equal(meta.getAttribute('content'), '#373165');

  // Systemendring slår gjennom når brukeren ikke har valgt manuelt ennå
  mediaListener({ matches: true });
  assert.equal(api.hentTema(), 'dark');
  assert.equal(doc.documentElement.dataset.theme, 'dark');
  assert.equal(knapp.getAttribute('aria-pressed'), 'true');
  assert.equal(label.textContent, 'Lys');
  assert.equal(meta.getAttribute('content'), '#1b1e2b');
  assert.equal(lesLagretTema(storage), null);

  // Manuelt klikk lagrer valget og låser det mot senere systemendringer
  knapp.click();
  assert.equal(api.hentTema(), 'light');
  assert.equal(lesLagretTema(storage), 'light');
  assert.equal(meta.getAttribute('content'), '#373165');

  mediaListener({ matches: true });
  assert.equal(api.hentTema(), 'light');

  // Eksisterende elevdata er helt urørt
  assert.equal(storage.getItem('matematikkverksted-1t-v1'), '{"done":{"algebra/1":true}}');
});

test('brukTema kan kalles direkte for å veksle lys og mørk', () => {
  const { doc, knapp } = lagMockDokument('#f7f7f4');
  brukTema(doc, 'dark');
  assert.equal(doc.documentElement.dataset.theme, 'dark');
  assert.equal(knapp.getAttribute('aria-label'), 'Bytt til lys modus');
  brukTema(doc, 'light');
  assert.equal(doc.documentElement.dataset.theme, 'light');
  assert.equal(knapp.getAttribute('aria-label'), 'Bytt til mørk modus');
});
