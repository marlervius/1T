import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  FAG_REKKEFOLGE,
  byggResultatLenke,
  finnAktivSide,
  formaterUtdragHtml,
  hentGlobalKatalog,
  lagUtdrag,
  sokIKatalog
} from '../dist/sok.js';

const distDir = resolve(fileURLToPath(new URL('../dist', import.meta.url)));

const ALLE_HTML_INNGANGER = [
  'index.html',
  '1p.html',
  '2p.html',
  '1py-ho.html',
  '1py-elektro.html',
  'statistikk.html',
  'okonomi.html',
  'r1.html',
  'r2.html',
  'andregrad.html',
  'klasse.html',
  'live.html',
  'mine-data.html',
  'klassesynk.html',
  'pfag/programmering.html'
];

test('global søkeindeks dekker alle ni fag fra innhold.js og pfag/*.js', async () => {
  const katalog = await hentGlobalKatalog();
  const fagIKatalog = new Set(katalog.map(post => post.fag));
  for (const fag of FAG_REKKEFOLGE) {
    assert.ok(fagIKatalog.has(fag), `Mangler fag i søkeindeksen: ${fag}`);
    const kapitler = katalog.filter(post => post.fag === fag && post.type === 'Kapittel');
    assert.ok(kapitler.length >= 6, `For få kapitler indeksert for ${fag}: ${kapitler.length}`);
  }
  const leksjoner1T = katalog.filter(post => post.fag === '1T' && post.type.startsWith('Leksjon'));
  assert.ok(leksjoner1T.length >= 20, `For få 1T-leksjoner indeksert: ${leksjoner1T.length}`);
});

test('globalt søk finner treff på tvers av fag og støtter fagfilter', async () => {
  const katalog = await hentGlobalKatalog();

  const prosentTreff = sokIKatalog(katalog, 'prosent');
  const prosentFag = new Set(prosentTreff.map(t => t.fag));
  assert.ok(prosentFag.has('1P'));
  assert.ok(prosentFag.has('2P'));
  assert.ok(prosentFag.has('1P-Y HO'));
  assert.ok(prosentFag.has('1P-Y Elektro'));

  const ulikhetTreff = sokIKatalog(katalog, 'ulikheter');
  const ulikhetFag = new Set(ulikhetTreff.map(t => t.fag));
  assert.ok(ulikhetFag.has('1T'));
  assert.ok(ulikhetFag.has('2P'));

  const vektorTreff = sokIKatalog(katalog, 'vektorer');
  assert.ok(vektorTreff.some(t => t.fag === 'R1'));

  const integralTreff = sokIKatalog(katalog, 'integral');
  assert.ok(integralTreff.some(t => t.fag === 'R2'));

  const trapesTreff = sokIKatalog(katalog, 'r2 trapes');
  assert.ok(trapesTreff.some(t => t.fag === 'R2'));

  const bareR1 = sokIKatalog(katalog, 'derivasjon', { fagFilter: 'R1' });
  assert.ok(bareR1.length > 0);
  assert.ok(bareR1.every(t => t.fag === 'R1'));

  const forslag = sokIKatalog(katalog, '', { aktivtFag: '1P' });
  assert.ok(forslag.some(t => t.fag === '1P'));
  assert.ok(new Set(forslag.map(t => t.fag)).size >= 5);
});

test('resultatlenker fungerer på rot, undersider og med cleanUrls', () => {
  assert.equal(finnAktivSide('/'), '');
  assert.equal(finnAktivSide('/index.html'), '');
  assert.equal(finnAktivSide('/1p'), '1p.html');
  assert.equal(finnAktivSide('/1p.html'), '1p.html');
  assert.equal(finnAktivSide('/pfag/programmering'), 'pfag/programmering.html');
  assert.equal(finnAktivSide('/pfag/programmering.html'), 'pfag/programmering.html');

  const kap1T = { side: '', hash: '#kapittel/algebra' };
  const temaR2 = { side: 'r2.html', hash: '#tema/integral' };
  const kodeR2 = { side: 'pfag/programmering.html', hash: '' };

  assert.equal(byggResultatLenke(kap1T, { aktivSide: '', rootPrefix: '.' }), '#kapittel/algebra');
  assert.equal(byggResultatLenke(kap1T, { aktivSide: '1p.html', rootPrefix: '.' }), './#kapittel/algebra');
  assert.equal(byggResultatLenke(temaR2, { aktivSide: 'r2.html', rootPrefix: '.' }), '#tema/integral');
  assert.equal(byggResultatLenke(temaR2, { aktivSide: '', rootPrefix: '.' }), './r2.html#tema/integral');
  assert.equal(byggResultatLenke(temaR2, { aktivSide: 'pfag/programmering.html', rootPrefix: '..' }), '../r2.html#tema/integral');
  assert.equal(byggResultatLenke(kodeR2, { aktivSide: '', rootPrefix: '.' }), './pfag/programmering.html');
});

test('utdrag deler ikke inne i matteuttrykk og unnslipper HTML trygt', () => {
  const tekst = 'For $a \\ne 0$ gir $\\frac{a^{m}}{a^{m}}= 1$ at $a^{0} = 1$, og dette gjelder for alle eksponenter i uttrykket som skal forkortes videre.';
  const kort = lagUtdrag(tekst, 55);
  const dollarTelling = (kort.match(/\$/g) || []).length;
  assert.equal(dollarTelling % 2, 0);

  const html = formaterUtdragHtml('Test <script>alert(1)</script> og $a \\cdot b$.');
  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /&lt;script&gt;/);
  assert.match(html, /a · b/);
});

test('alle 15 HTML-innganger har felles toppfelt, temavelger, søkeknapp og ingen eksterne CDN-er', () => {
  assert.equal(ALLE_HTML_INNGANGER.length, 15);
  for (const fil of ALLE_HTML_INNGANGER) {
    const html = readFileSync(resolve(distDir, fil), 'utf8');
    const erUnderkatalog = fil.includes('/');
    const prefiks = erUnderkatalog ? '../' : './';

    assert.match(html, new RegExp(`href="${prefiks.replace('.', '\\.')}felles\\.css"`), `${fil}: mangler felles.css`);
    assert.match(html, new RegExp(`src="${prefiks.replace('.', '\\.')}tema-init\\.js"`), `${fil}: mangler tema-init.js`);
    assert.match(html, new RegExp(`src="${prefiks.replace('.', '\\.')}skall\\.js"`), `${fil}: mangler skall.js`);
    assert.match(html, /class="top"/, `${fil}: mangler felles toppfelt`);
    assert.match(html, /class="fagvalg"/, `${fil}: mangler fagnavigasjon`);
    assert.match(html, /id="open-search"/, `${fil}: mangler søkeknapp`);
    assert.match(html, /id="theme-toggle"/, `${fil}: mangler temavelger`);

    for (const fag of FAG_REKKEFOLGE) {
      assert.ok(html.includes(`>${fag}</a>`), `${fil}: mangler lenke til ${fag}`);
    }

    assert.doesNotMatch(html, /https?:\/\/[^"']*(cdn|unpkg|jsdelivr|fonts\.googleapis)/i, `${fil}: skal ikke laste fra ekstern CDN`);
  }
});
