import { escapeHtml as e } from './matematikk.js';

export const FAG_REKKEFOLGE = ['1T', '1P', '2P', '1P-Y HO', '1P-Y Elektro', 'Statistikk', 'Økonomi', 'R1', 'R2'];

export const FAG_KONFIG = [
  { fag: '1P', side: '1p.html', modul: './pfag/1p.js', yrkesfag: false },
  { fag: '2P', side: '2p.html', modul: './pfag/2p.js', yrkesfag: false },
  { fag: '1P-Y HO', side: '1py-ho.html', modul: './pfag/1py-ho.js', yrkesfag: true },
  { fag: '1P-Y Elektro', side: '1py-elektro.html', modul: './pfag/1py-elektro.js', yrkesfag: true },
  { fag: 'Statistikk', side: 'statistikk.html', modul: './pfag/statistikk.js', yrkesfag: false },
  { fag: 'Økonomi', side: 'okonomi.html', modul: './pfag/okonomi.js', yrkesfag: false },
  { fag: 'R1', side: 'r1.html', modul: './pfag/r1.js', yrkesfag: false },
  { fag: 'R2', side: 'r2.html', modul: './pfag/r2.js', yrkesfag: false }
];

const FAG_LAB_NAVN = {
  '1P': 'Prislaboratorium – sammenlikn to priser',
  '2P': 'Datalaboratorium – undersøk et datasett',
  '1P-Y HO': 'Budsjettlaboratorium',
  '1P-Y Elektro': 'Trigonometrilaboratorium',
  Statistikk: 'Undersøk fordeling og datasett (MAT11-01)',
  'Økonomi': 'Pris-, rente- og profittmodell (MAT12-01)',
  R1: 'Laboratorium – deriverbar i knekkpunktet?',
  R2: 'Laboratorium – integral, areal og akkumulering'
};

const FAG_RANG = new Map(FAG_REKKEFOLGE.map((fag, indeks) => [fag, indeks]));

function normaliser(tekst) {
  return String(tekst ?? '').trim().toLocaleLowerCase('nb');
}

function tilTekstListe(verdi) {
  if (Array.isArray(verdi)) return verdi.filter(Boolean).map(String);
  return verdi ? [String(verdi)] : [];
}

export function finnAktivSide(pathname = '') {
  const ren = String(pathname || '').replace(/\/+$/, '');
  if (!ren || ren === '/' || ren.endsWith('/index.html')) return '';
  if (ren.endsWith('/pfag/programmering') || ren.endsWith('/pfag/programmering.html')) {
    return 'pfag/programmering.html';
  }
  const siste = ren.split('/').pop() || '';
  if (!siste || siste === 'index' || siste === 'index.html') return '';
  return siste.endsWith('.html') ? siste : `${siste}.html`;
}

export function byggResultatLenke(treff, { aktivSide = '', rootPrefix = '.' } = {}) {
  const hash = treff.hash || '';
  const side = treff.side || '';
  if (hash && side === aktivSide) {
    return hash;
  }
  const prefiks = rootPrefix.endsWith('/') ? rootPrefix : `${rootPrefix}/`;
  return `${prefiks}${side}${hash}`;
}

export function byggKatalog({ kapitler1T = [], fagKurs = [] } = {}) {
  const poster = [];

  for (const [indeks, kap] of kapitler1T.entries()) {
    poster.push({
      id: `1T:kapittel:${kap.id}`,
      fag: '1T',
      type: 'Kapittel',
      navn: kap.tittel,
      beskrivelse: kap.kort || '',
      soketekst: [
        '1T',
        `Kapittel ${indeks + 1}`,
        kap.tittel,
        kap.kort,
        ...(kap.leksjoner || []).map(l => l.tittel)
      ].filter(Boolean).join(' '),
      side: '',
      hash: `#kapittel/${kap.id}`
    });

    for (const [leksjonIndeks, les] of (kap.leksjoner || []).entries()) {
      const nummer = `${indeks + 1}.${leksjonIndeks + 1}`;
      const lesNokkel = les.nokkel || `${kap.id}/${leksjonIndeks + 1}`;
      poster.push({
        id: `1T:leksjon:${lesNokkel}`,
        fag: '1T',
        type: `Leksjon ${nummer}`,
        navn: les.tittel,
        beskrivelse: les.mål || kap.tittel,
        soketekst: [
          '1T',
          nummer,
          les.tittel,
          kap.tittel,
          les.mål,
          ...tilTekstListe(les.teori)
        ].filter(Boolean).join(' '),
        side: '',
        hash: `#leksjon/${lesNokkel}`
      });
    }
  }

  poster.push(
    {
      id: '1T:verktoy:andregrad',
      fag: '1T',
      type: 'Forløp',
      navn: 'Andregradsulikheter',
      beskrivelse: 'Faktorisering, nullpunkter, graf og tilpasset øving i andregradsulikheter.',
      soketekst: '1T andregradsulikheter faktorisering nullpunkter fortegn intervall graf',
      side: 'andregrad.html',
      hash: ''
    },
    {
      id: '1T:verktoy:kartlegging',
      fag: '1T',
      type: 'Verktøy',
      navn: 'Kartlegging 1T',
      beskrivelse: 'Finn et startpunkt med fem spørsmål før du starter øvingen.',
      soketekst: '1T kartlegging startpunkt diagnostikk nivå øving',
      side: '',
      hash: '#kartlegging'
    },
    {
      id: '1T:verktoy:oppgaver',
      fag: '1T',
      type: 'Verktøy',
      navn: 'Oppgavebank 1T',
      beskrivelse: 'Filtrer oppgaver etter kapittel og nivå, eller tren med nye tall.',
      soketekst: '1T oppgavebank oppgaver trening generator nivå',
      side: '',
      hash: '#oppgaver'
    },
    {
      id: '1T:verktoy:laerer',
      fag: '1T',
      type: 'Lærerrom',
      navn: 'Lærerrom 1T',
      beskrivelse: 'Arbeidsark, elevoppdrag, differensiering, læreplan og utskrift.',
      soketekst: '1T lærerrom arbeidsark elevoppdrag utskrift læreplan',
      side: '',
      hash: '#laerer'
    },
    {
      id: '1T:verktoy:klasse',
      fag: '1T',
      type: 'Oversikt',
      navn: 'Klasseoversikt 1T',
      beskrivelse: 'Samle frivillig delte elevrapporter og se ferdigheter i klassen.',
      soketekst: '1T klasseoversikt elevrapporter ferdigheter lærer',
      side: 'klasse.html',
      hash: ''
    },
    {
      id: '1T:verktoy:mine-data',
      fag: '1T',
      type: 'Oversikt',
      navn: 'Mine data 1T',
      beskrivelse: 'Del en elevrapport eller flytt progresjon til en annen enhet.',
      soketekst: '1T mine data progresjon sikkerhetskopi elevrapport eksport',
      side: 'mine-data.html',
      hash: ''
    }
  );

  for (const { fag, side, course, yrkesfag } of fagKurs) {
    if (!course) continue;
    for (const ch of course.chapters || []) {
      poster.push({
        id: `${fag}:tema:${ch.id}`,
        fag,
        type: 'Kapittel',
        navn: ch.title,
        beskrivelse: ch.summary || '',
        soketekst: [
          fag,
          ch.title,
          ch.summary,
          ...tilTekstListe(ch.theory),
          ...tilTekstListe(ch.goals)
        ].filter(Boolean).join(' '),
        side,
        hash: `#tema/${ch.id}`
      });
    }

    poster.push(
      {
        id: `${fag}:verktoy:lab`,
        fag,
        type: 'Laboratorium',
        navn: FAG_LAB_NAVN[fag] || `Laboratorium ${fag}`,
        beskrivelse: `Utforsk sentrale sammenhenger interaktivt i ${fag}.`,
        soketekst: `${fag} laboratorium utforsk graf simulering ${FAG_LAB_NAVN[fag] || ''}`,
        side,
        hash: '#lab'
      },
      {
        id: `${fag}:verktoy:laerer`,
        fag,
        type: 'Lærerrom',
        navn: `Lærerrom ${fag}`,
        beskrivelse: `Øktplan, undervisningsnotater og kompetansemål for ${fag}.`,
        soketekst: `${fag} lærerrom undervisningsnotater kompetansemål læreplan økt`,
        side,
        hash: '#laerer'
      }
    );

    if (yrkesfag) {
      poster.push({
        id: `${fag}:verktoy:prove`,
        fag,
        type: 'Prøve',
        navn: `Årsprøve ${fag}`,
        beskrivelse: `Tre oppgaver fra hvert kapittel i ${fag} uten hjelp.`,
        soketekst: `${fag} årsprøve prøve repetisjon kapittel`,
        side,
        hash: '#prove'
      });
    }

    if (fag === 'R2') {
      poster.push({
        id: 'R2:verktoy:programmering',
        fag: 'R2',
        type: 'Verksted',
        navn: 'Programmeringsverksted R2',
        beskrivelse: 'Skriv, kjør og test kode for rekursive følger og trapesmetoden.',
        soketekst: 'R2 programmeringsverksted kode rekursive følger trapesmetoden algoritme numerisk integrasjon',
        side: 'pfag/programmering.html',
        hash: ''
      });
    }
  }

  return poster;
}

let katalogLøfte = null;

export async function hentGlobalKatalog() {
  if (!katalogLøfte) {
    katalogLøfte = Promise.all([
      import('./innhold.js'),
      ...FAG_KONFIG.map(async info => {
        const modul = await import(info.modul);
        return { ...info, course: modul.course };
      })
    ]).then(([innhold1T, ...fagKurs]) =>
      byggKatalog({ kapitler1T: innhold1T.kapitler, fagKurs })
    ).catch(feil => {
      katalogLøfte = null;
      throw feil;
    });
  }
  return katalogLøfte;
}

export function lagUtdrag(tekst, maksLengde = 115) {
  const linje = String(tekst || '').split('. ')[0].trim();
  if (linje.length <= maksLengde) return linje;

  const deler = linje.split('$');
  let utdrag = '';
  for (const [indeks, del] of deler.entries()) {
    const igjen = maksLengde - 1 - utdrag.length;
    if (igjen <= 0) break;
    if (indeks % 2 === 1) {
      if (del.length + 2 > igjen) break;
      utdrag += `$${del}$`;
    } else {
      utdrag += del.slice(0, igjen);
      if (del.length > igjen) break;
    }
  }
  return `${utdrag.trimEnd()}…`;
}

function rensEnkelTex(tekst) {
  return String(tekst || '')
    .replace(/\$([^$]+)\$/g, (_, uttrykk) =>
      uttrykk
        .replace(/\\cdot/g, '·')
        .replace(/\\ne/g, '≠')
        .replace(/\\le/g, '≤')
        .replace(/\\ge/g, '≥')
        .replace(/\\pm/g, '±')
        .replace(/\\infty/g, '∞')
        .replace(/\\lvert\s*([^\\]+?)\s*\\rvert/g, '|$1|')
        .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
        .replace(/\\t?frac\{([^}]+)\}\{([^}]+)\}/g, '($1)/($2)')
        .replace(/\\,|\\;/g, ' ')
        .replace(/[{}]/g, '')
    );
}

export function formaterUtdragHtml(tekst) {
  const utdrag = lagUtdrag(tekst);
  const katex = globalThis.katex;
  if (!katex || !utdrag.includes('$')) {
    return e(rensEnkelTex(utdrag));
  }
  return utdrag.split('$').map((del, indeks) => {
    if (indeks % 2 === 0) return e(del);
    return katex.renderToString(del, {
      displayMode: false,
      output: 'htmlAndMathml',
      throwOnError: false,
      trust: false
    });
  }).join('');
}

export function sokIKatalog(
  katalog,
  sporsmal = '',
  { fagFilter = '', aktivtFag = '', grense = 20 } = {}
) {
  const filtrert = fagFilter
    ? katalog.filter(post => post.fag === fagFilter)
    : katalog;

  const sok = normaliser(sporsmal);
  if (!sok) {
    if (fagFilter) {
      return filtrert.filter(post => post.type === 'Kapittel').slice(0, Math.min(8, grense));
    }
    const forslag = [];
    const brukt = new Set();
    if (aktivtFag) {
      for (const post of filtrert) {
        if (post.fag === aktivtFag && post.type === 'Kapittel') {
          forslag.push(post);
          brukt.add(post.id);
          if (forslag.length >= 4) break;
        }
      }
    }
    for (const fag of FAG_REKKEFOLGE) {
      if (fag === aktivtFag) continue;
      const kapittel = filtrert.find(post => post.fag === fag && post.type === 'Kapittel' && !brukt.has(post.id));
      if (kapittel) {
        forslag.push(kapittel);
        brukt.add(kapittel.id);
      }
    }
    return forslag.slice(0, grense);
  }

  const ord = sok.split(/\s+/).filter(Boolean);
  const treff = [];

  for (const post of filtrert) {
    const navn = normaliser(post.navn);
    const fagTekst = normaliser(post.fag);
    const kropp = normaliser(`${post.navn} ${post.fag} ${post.type} ${post.beskrivelse} ${post.soketekst}`);
    if (!ord.every(bit => kropp.includes(bit))) continue;

    let poeng = 0;
    if (navn === sok) poeng += 12;
    else if (navn.startsWith(sok)) poeng += 8;
    else if (navn.includes(sok)) poeng += 5;

    for (const bit of ord) {
      if (navn.includes(bit)) poeng += 2.5;
      if (fagTekst === bit || fagTekst.includes(bit)) poeng += 3;
    }

    if (post.type === 'Kapittel' || post.type.startsWith('Leksjon')) poeng += 1;
    if (aktivtFag && post.fag === aktivtFag) poeng += 0.5;

    treff.push({ ...post, poeng });
  }

  treff.sort((a, b) => {
    if (b.poeng !== a.poeng) return b.poeng - a.poeng;
    const rangDiff = (FAG_RANG.get(a.fag) ?? 99) - (FAG_RANG.get(b.fag) ?? 99);
    if (rangDiff !== 0) return rangDiff;
    return a.navn.localeCompare(b.navn, 'nb');
  });

  return treff.slice(0, grense);
}

function opprettDialog(doc) {
  let dialog = doc.getElementById('search-dialog');
  if (!dialog) {
    dialog = doc.createElement('dialog');
    dialog.id = 'search-dialog';
    doc.body.append(dialog);
  }
  dialog.classList.add('mv-search-dialog');
  dialog.setAttribute('aria-labelledby', 'search-label');
  dialog.innerHTML = `
    <div class="dialog-head">
      <h2 id="search-label">Søk på tvers av alle fag</h2>
      <button class="icon-button" type="button" id="close-search" aria-label="Lukk søk">×</button>
    </div>
    <label class="visually-hidden" for="search">Emne, begrep, kapittel eller fag</label>
    <input id="search" type="search" placeholder="Søk etter tema, kapittel eller fag (f.eks. «ulikheter», «prosent», «integral»)" autocomplete="off">
    <div class="search-filters" role="group" aria-label="Filtrer på fag">
      <button type="button" class="search-chip" data-fag="" aria-pressed="true">Alle fag</button>
      ${FAG_REKKEFOLGE.map(fag => `<button type="button" class="search-chip" data-fag="${e(fag)}" aria-pressed="false">${e(fag)}</button>`).join('')}
    </div>
    <p id="search-meta" class="search-meta" role="status"></p>
    <div id="search-results"></div>
  `;
  return dialog;
}

export function initGlobaltSok({
  doc = globalThis.document,
  aktivtFag = '',
  aktivSide = '',
  rootPrefix = '.'
} = {}) {
  if (!doc || !doc.body) return null;

  const dialog = opprettDialog(doc);
  const felt = dialog.querySelector('#search');
  const lukk = dialog.querySelector('#close-search');
  const resultatBoks = dialog.querySelector('#search-results');
  const meta = dialog.querySelector('#search-meta');
  const filtre = [...dialog.querySelectorAll('.search-chip')];

  let katalog = null;
  let valgtFag = '';
  let sistUtloser = null;
  let svelgSkraastrek = false;

  function oppdaterFilterKnapper() {
    for (const knapp of filtre) {
      knapp.setAttribute('aria-pressed', String((knapp.dataset.fag || '') === valgtFag));
    }
  }

  function tegnTreff() {
    if (!katalog) {
      meta.textContent = 'Laster søkeindeks for alle sju fag …';
      resultatBoks.innerHTML = '';
      return;
    }

    const sporsmal = felt.value.trim();
    const treff = sokIKatalog(katalog, sporsmal, {
      fagFilter: valgtFag,
      aktivtFag,
      grense: 20
    });

    if (!sporsmal) {
      meta.textContent = valgtFag
        ? `Kapitler i ${valgtFag}`
        : 'Hurtigvalg på tvers av fag – skriv for å søke i alle sju fag';
    } else {
      const antallFag = new Set(treff.map(t => t.fag)).size;
      meta.textContent = treff.length
        ? `${treff.length} treff${valgtFag ? ` i ${valgtFag}` : ` i ${antallFag} fag`}`
        : 'Ingen treff';
    }

    if (!treff.length) {
      resultatBoks.innerHTML = '<p class="search-empty">Ingen treff. Prøv et annet begrep eller velg «Alle fag».</p>';
      return;
    }

    resultatBoks.innerHTML = treff.map(post => {
      const href = byggResultatLenke(post, { aktivSide, rootPrefix });
      return `<a class="search-result" href="${e(href)}"><span class="search-result-head"><strong>${e(post.navn)}</strong><span class="search-badge">${e(post.fag)} · ${e(post.type)}</span></span><small>${formaterUtdragHtml(post.beskrivelse)}</small></a>`;
    }).join('');
  }

  async function apneSok(utloser = null, { fraHurtigtast = false } = {}) {
    sistUtloser = utloser || doc.activeElement;
    felt.value = '';
    valgtFag = '';
    svelgSkraastrek = fraHurtigtast;
    oppdaterFilterKnapper();
    if (!dialog.open && typeof dialog.showModal === 'function') {
      dialog.showModal();
    }
    tegnTreff();
    felt.focus();

    if (!katalog) {
      try {
        katalog = await hentGlobalKatalog();
        tegnTreff();
      } catch {
        meta.textContent = 'Kunne ikke laste søkeindeksen.';
        resultatBoks.innerHTML = '<p class="search-empty">Last siden på nytt og prøv igjen.</p>';
      }
    }
  }

  function lukkSok() {
    svelgSkraastrek = false;
    if (dialog.open) dialog.close();
    if (sistUtloser && typeof sistUtloser.focus === 'function') {
      sistUtloser.focus();
    }
  }

  const apneKnapper = doc.querySelectorAll('[data-open-search], #open-search');
  for (const knapp of apneKnapper) {
    if (knapp.dataset.sokBundet === 'ja') continue;
    knapp.dataset.sokBundet = 'ja';
    knapp.addEventListener('click', () => apneSok(knapp));
  }

  lukk.addEventListener('click', lukkSok);
  felt.addEventListener('beforeinput', event => {
    if (svelgSkraastrek && event.data === '/') {
      event.preventDefault();
      svelgSkraastrek = false;
    } else if (svelgSkraastrek && event.data && event.data !== '/') {
      svelgSkraastrek = false;
    }
  });
  felt.addEventListener('input', () => {
    if (svelgSkraastrek && felt.value.startsWith('/')) {
      felt.value = felt.value.slice(1);
      svelgSkraastrek = false;
    } else if (svelgSkraastrek && felt.value.length > 0) {
      svelgSkraastrek = false;
    }
    tegnTreff();
  });
  doc.addEventListener('keyup', event => {
    if (event.key === '/' && svelgSkraastrek) {
      if (felt.value === '/') {
        felt.value = '';
        tegnTreff();
      }
      svelgSkraastrek = false;
    }
  });

  for (const knapp of filtre) {
    knapp.addEventListener('click', () => {
      valgtFag = knapp.dataset.fag || '';
      oppdaterFilterKnapper();
      tegnTreff();
      felt.focus();
    });
  }

  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      lukkSok();
      return;
    }
    if (event.target.closest('a')) {
      dialog.close();
    }
  });

  dialog.addEventListener('keydown', event => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    const lenker = [...resultatBoks.querySelectorAll('a.search-result')];
    if (!lenker.length) return;
    event.preventDefault();
    const aktivIndeks = lenker.indexOf(doc.activeElement);
    if (event.key === 'ArrowDown') {
      const neste = aktivIndeks < 0 ? 0 : (aktivIndeks + 1) % lenker.length;
      lenker[neste].focus();
    } else {
      const forrige = aktivIndeks <= 0 ? lenker.length - 1 : aktivIndeks - 1;
      lenker[forrige].focus();
    }
  });

  doc.addEventListener('keydown', event => {
    if (
      event.key === '/' &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey &&
      !dialog.open &&
      !event.target?.closest?.('input, textarea, select, [contenteditable]')
    ) {
      event.preventDefault();
      apneSok(doc.querySelector('#open-search'), { fraHurtigtast: true });
    }
  });

  return { apneSok, lukkSok };
}
