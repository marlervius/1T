import { statusFor } from './motor.js';
import { escapeHtml as e } from './matematikk.js';

const GRUPPE_ETIKETT = {
  grunnlag: 'Grunnlag',
  algebra: 'Algebra',
  likninger: 'Likninger',
  andregrad: 'Andregrad',
  funksjoner: 'Funksjoner',
  polynomdivisjon: 'Polynomdiv.',
  derivasjon: 'Derivasjon',
  trigonometri: 'Trig.',
  modellering: 'Modellering'
};

const GRUPPE_REKKEFOLGE = Object.keys(GRUPPE_ETIKETT);

const TRINN_NAVN = [
  'Ikke prøvd',
  'Under øving',
  'På vei mot sikker mestring',
  'Bekreftet ved repetisjon'
];

let grafTeller = 0;

function delLinjer(tekst, maksTegn = 20) {
  const ord = String(tekst || '').trim().split(/\s+/).filter(Boolean);
  if (!ord.length) return [''];
  const linjer = [];
  let gjeldende = '';
  for (const w of ord) {
    const neste = gjeldende ? `${gjeldende} ${w}` : w;
    if (neste.length <= maksTegn || !gjeldende) {
      gjeldende = neste;
    } else {
      linjer.push(gjeldende);
      gjeldende = w;
    }
  }
  if (gjeldende) linjer.push(gjeldende);
  if (linjer.length <= 2) return linjer;
  const andre = linjer.slice(1).join(' ');
  return [linjer[0], andre.length > maksTegn ? `${andre.slice(0, maksTegn - 1).trimEnd()}…` : andre];
}

export function byggGrafLayout(ferdigheter = [], logg = [], { now = Date.now(), leksjonsAktivitet = new Set() } = {}) {
  const perId = new Map(ferdigheter.map(f => [f.id, f]));
  const dybdeKart = new Map();

  function beregnDybde(id, besokt = new Set()) {
    if (dybdeKart.has(id)) return dybdeKart.get(id);
    if (besokt.has(id)) return 0;
    besokt.add(id);
    const f = perId.get(id);
    const krav = (f?.krav || []).filter(k => perId.has(k));
    const d = krav.length ? 1 + Math.max(...krav.map(k => beregnDybde(k, besokt))) : 0;
    dybdeKart.set(id, d);
    return d;
  }

  for (const f of ferdigheter) beregnDybde(f.id);

  const kolonner = new Map();
  for (const f of ferdigheter) {
    const d = dybdeKart.get(f.id) ?? 0;
    if (!kolonner.has(d)) kolonner.set(d, []);
    kolonner.get(d).push(f);
  }

  const kolonneIndekser = [...kolonner.keys()].sort((a, b) => a - b);
  const maksRader = Math.max(1, ...kolonneIndekser.map(d => kolonner.get(d).length));

  const nodeW = 148;
  const nodeH = 52;
  const colGap = 36;
  const rowGap = 12;
  const padX = 16;
  const padTop = 36;
  const padBottom = 18;
  const innholdHoyde = maksRader * nodeH + (maksRader - 1) * rowGap;
  const bredde = padX * 2 + kolonneIndekser.length * nodeW + Math.max(0, kolonneIndekser.length - 1) * colGap;
  const hoyde = padTop + innholdHoyde + padBottom;

  const noder = [];
  const nodePerId = new Map();

  for (const [colPos, d] of kolonneIndekser.entries()) {
    const liste = kolonner.get(d).slice().sort((a, b) => {
      const ga = GRUPPE_REKKEFOLGE.indexOf(a.id.split('/')[0]);
      const gb = GRUPPE_REKKEFOLGE.indexOf(b.id.split('/')[0]);
      if (ga !== gb) return ga - gb;
      return a.id.localeCompare(b.id, 'nb');
    });

    const kolHoyde = liste.length * nodeH + (liste.length - 1) * rowGap;
    const startY = padTop + (innholdHoyde - kolHoyde) / 2;
    const x = padX + colPos * (nodeW + colGap);

    for (const [rad, f] of liste.entries()) {
      const y = startY + rad * (nodeH + rowGap);
      const st = statusFor(f.id, logg, now);
      const gruppe = f.id.split('/')[0];
      const node = {
        id: f.id,
        kort: f.kort,
        gruppe,
        gruppeNavn: GRUPPE_ETIKETT[gruppe] || gruppe,
        krav: (f.krav || []).filter(k => perId.has(k)),
        kravGrunn: f.kravGrunn || {},
        dybde: d,
        x,
        y,
        w: nodeW,
        h: nodeH,
        trinn: st.trinn,
        statusNavn: st.navn,
        forfalt: st.forfalt,
        antall: st.antall,
        leksjonAktiv: leksjonsAktivitet instanceof Set ? leksjonsAktivitet.has(f.id) : false
      };
      noder.push(node);
      nodePerId.set(node.id, node);
    }
  }

  const kanter = [];
  const viderePerId = new Map(noder.map(n => [n.id, []]));
  for (const mal of noder) {
    for (const fraId of mal.krav) {
      const kilde = nodePerId.get(fraId);
      if (!kilde) continue;
      viderePerId.get(fraId).push(mal.id);
      const x1 = kilde.x + kilde.w;
      const y1 = kilde.y + kilde.h / 2;
      const x2 = mal.x - 4;
      const y2 = mal.y + mal.h / 2;
      const dx = Math.max(24, (x2 - x1) * 0.48);
      kanter.push({
        fra: fraId,
        til: mal.id,
        d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + dx).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - dx).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`
      });
    }
  }

  for (const node of noder) {
    node.videre = viderePerId.get(node.id) || [];
    node.klar = node.trinn < 2 && node.krav.every(k => (nodePerId.get(k)?.trinn ?? 0) >= 2);
  }

  const telling = [0, 0, 0, 0];
  let forfalte = 0;
  for (const node of noder) {
    telling[node.trinn] = (telling[node.trinn] || 0) + 1;
    if (node.forfalt) forfalte++;
  }

  return { noder, kanter, bredde, hoyde, telling, forfalte, antallKolonner: kolonneIndekser.length, nodeW, colGap, padX };
}

function lagKolonneTitler(layout) {
  const etiketter = ['Grunnlag', 'Byggestein', 'Kjerne', 'Sammenheng', 'Anvendelse', 'Videre', 'Fordypning'];
  return Array.from({ length: layout.antallKolonner }, (_, i) => {
    const x = layout.padX + i * (layout.nodeW + layout.colGap) + layout.nodeW / 2;
    return `<text class="fk-koltittel" x="${x.toFixed(1)}" y="20" text-anchor="middle">${e(etiketter[i] || `Steg ${i + 1}`)}</text>`;
  }).join('');
}

export function ferdighetskartMarkup(
  ferdigheter,
  logg = [],
  { kompakt = false, leksjonsAktivitet = new Set(), tittel = 'Visuelt ferdighetskart' } = {}
) {
  const layout = byggGrafLayout(ferdigheter, logg, { leksjonsAktivitet });
  const uid = ++grafTeller;
  const pilId = `fk-pil-${uid}`;
  const pilAktivId = `fk-pil-aktiv-${uid}`;

  const kanterSvg = layout.kanter.map(k =>
    `<path class="fk-kant" data-fra="${e(k.fra)}" data-til="${e(k.til)}" d="${k.d}" marker-end="url(#${pilId})"/>`
  ).join('');

  const noderSvg = layout.noder.map(n => {
    const linjer = delLinjer(n.kort, 19);
    const merke = n.forfalt ? '↻' : n.trinn === 3 ? '✓' : String(n.trinn);
    const kravNavn = n.krav.map(id => layout.noder.find(x => x.id === id)?.kort || id);
    const aria = [
      `${n.kort} (${n.gruppeNavn})`,
      `Adaptiv status: trinn ${n.trinn}, ${n.forfalt ? 'tid for repetisjon' : n.statusNavn.toLowerCase()}`,
      n.leksjonAktiv && n.trinn === 0 ? 'Leksjon eller faste oppgaver er påbegynt' : '',
      kravNavn.length ? `Bygger på ${kravNavn.join(', ')}` : 'Grunnferdighet uten forkunnskapskrav',
      'Åpne adaptiv øving'
    ].filter(Boolean).join('. ');

    const tekstY = linjer.length === 1 ? n.y + 34 : n.y + 29;
    const tittelSvg = linjer.length === 1
      ? `<text class="fk-tittel" x="${n.x + 10}" y="${tekstY}">${e(linjer[0])}</text>`
      : `<text class="fk-tittel" x="${n.x + 10}" y="${tekstY}">${e(linjer[0])}<tspan x="${n.x + 10}" dy="13">${e(linjer[1])}</tspan></text>`;

    return `<a class="fk-node fk-trinn-${n.trinn}${n.forfalt ? ' fk-forfalt' : ''}${n.klar ? ' fk-klar' : ''}" ` +
      `href="#tren/${e(n.id)}" data-skill="${e(n.id)}" data-trinn="${n.trinn}" data-gruppe="${e(n.gruppe)}" ` +
      `data-forfalt="${n.forfalt ? '1' : '0'}" data-klar="${n.klar ? '1' : '0'}" ` +
      `data-leksjon-aktiv="${n.leksjonAktiv ? '1' : '0'}" ` +
      `data-kort="${e(n.kort)}" data-status="${e(n.forfalt ? 'Tid for repetisjon' : n.statusNavn)}" ` +
      `data-krav="${e(n.krav.join(','))}" data-videre="${e(n.videre.join(','))}" ` +
      `aria-label="${e(aria)}">` +
      `<rect class="fk-boks" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="9" ry="9"/>` +
      `<text class="fk-gruppe" x="${n.x + 10}" y="${n.y + 15}">${e(n.gruppeNavn)}</text>` +
      `<circle class="fk-merke-bg" cx="${n.x + n.w - 15}" cy="${n.y + 13}" r="8.5"/>` +
      `<text class="fk-merke-tekst" x="${n.x + n.w - 15}" y="${n.y + 16.5}" text-anchor="middle">${merke}</text>` +
      `${n.leksjonAktiv && n.trinn === 0 ? `<circle class="fk-leksjon-prikk" cx="${n.x + n.w - 30}" cy="${n.y + 13}" r="3.5"><title>Leksjonsoppgaver påbegynt</title></circle>` : ''}` +
      `${tittelSvg}` +
      `</a>`;
  }).join('');

  return `<section class="pane fk-seksjon${kompakt ? ' fk-kompakt' : ''}" data-ferdighetskart data-pil-id="${pilId}" data-pil-aktiv-id="${pilAktivId}" aria-labelledby="fk-tittel-${uid}">` +
    `<div class="fk-topp">` +
      `<div>` +
        `<h2 id="fk-tittel-${uid}">${e(tittel)}</h2>` +
        `<p class="track">Fargene viser status fra <strong>adaptiv øving</strong> i Min øving (trinn 0–3). Piler viser hvilke forkunnskaper en ferdighet bygger på. Klikk på en node for å starte øving.</p>` +
      `</div>` +
      `${kompakt ? '<a class="button outline" href="#progresjon">Full progresjon →</a>' : ''}` +
    `</div>` +
    `<div class="fk-forklaring" aria-label="Tegnforklaring for mestringstrinn">` +
      `${TRINN_NAVN.map((navn, trinn) => `<span class="fk-legend-item fk-trinn-${trinn}"><i aria-hidden="true"></i>Trinn ${trinn}: ${e(navn)} (${layout.telling[trinn]})</span>`).join('')}` +
      `${layout.forfalte ? `<span class="fk-legend-item fk-forfalt"><i aria-hidden="true"></i>Tid for repetisjon (${layout.forfalte})</span>` : ''}` +
      `<span class="fk-legend-item fk-legend-pil"><span aria-hidden="true">→</span> Forkunnskapskrav</span>` +
    `</div>` +
    `<div class="fk-filter" role="group" aria-label="Framhev ferdigheter i kartet">` +
      `<button type="button" class="fk-filter-knapp" data-fk-filter="alle" aria-pressed="true">Alle (${layout.noder.length})</button>` +
      `<button type="button" class="fk-filter-knapp" data-fk-filter="grunnlag" aria-pressed="false">Forkunnskaper (4)</button>` +
      `<button type="button" class="fk-filter-knapp" data-fk-filter="klar" aria-pressed="false">Klar til å øve</button>` +
      `<button type="button" class="fk-filter-knapp" data-fk-filter="aktiv" aria-pressed="false">Påbegynt / repetisjon</button>` +
    `</div>` +
    `<div class="fk-scroll" tabindex="0" role="region" aria-label="Interaktivt ferdighetskart for 1T">` +
      `<svg class="fk-svg" viewBox="0 0 ${layout.bredde} ${layout.hoyde}" role="group" aria-label="Forkunnskapsgraf med ${layout.noder.length} ferdigheter og ${layout.kanter.length} sammenhenger">` +
        `<defs>` +
          `<marker id="${pilId}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">` +
            `<path class="fk-pilspiss" d="M 1 1.5 L 9 5 L 1 8.5 z"/>` +
          `</marker>` +
          `<marker id="${pilAktivId}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">` +
            `<path class="fk-pilspiss-aktiv" d="M 1 1.5 L 9 5 L 1 8.5 z"/>` +
          `</marker>` +
        `</defs>` +
        `<g class="fk-koltitler">${lagKolonneTitler(layout)}</g>` +
        `<g class="fk-kanter">${kanterSvg}</g>` +
        `<g class="fk-noder">${noderSvg}</g>` +
      `</svg>` +
    `</div>` +
    `<p class="fk-detalj" role="status" aria-live="polite">Hold musepekeren over eller naviger med tastatur til en ferdighet for å se forkunnskaper og hva den åpner for.</p>` +
  `</section>`;
}

export function monterFerdighetskart(root) {
  if (!root) return;
  const seksjoner = root.querySelectorAll('[data-ferdighetskart]');
  for (const seksjon of seksjoner) {
    const noder = [...seksjon.querySelectorAll('.fk-node')];
    const kanter = [...seksjon.querySelectorAll('.fk-kant')];
    const detalj = seksjon.querySelector('.fk-detalj');
    const filterKnapper = [...seksjon.querySelectorAll('[data-fk-filter]')];
    const pilId = seksjon.dataset.pilId;
    const pilAktivId = seksjon.dataset.pilAktivId;
    const standardDetalj = detalj?.textContent || '';
    const navnPerId = new Map(noder.map(n => [n.dataset.skill, n.dataset.kort || n.dataset.skill]));
    let aktivtFilter = 'alle';

    function brukFilter() {
      for (const node of noder) {
        const gruppe = node.dataset.gruppe;
        const trinn = Number(node.dataset.trinn);
        const klar = node.dataset.klar === '1';
        const forfalt = node.dataset.forfalt === '1';
        const passer = aktivtFilter === 'alle'
          || (aktivtFilter === 'grunnlag' && gruppe === 'grunnlag')
          || (aktivtFilter === 'klar' && klar)
          || (aktivtFilter === 'aktiv' && (trinn > 0 || forfalt));
        node.classList.toggle('fk-skjult-filter', !passer);
      }
      for (const kant of kanter) {
        const fra = noder.find(n => n.dataset.skill === kant.dataset.fra);
        const til = noder.find(n => n.dataset.skill === kant.dataset.til);
        const demp = aktivtFilter !== 'alle' && fra?.classList.contains('fk-skjult-filter') && til?.classList.contains('fk-skjult-filter');
        kant.classList.toggle('fk-skjult-filter', Boolean(demp));
      }
    }

    function framhev(node) {
      if (!node) {
        for (const n of noder) n.classList.remove('is-fokus', 'is-krav', 'is-videre', 'is-dempet');
        for (const k of kanter) {
          k.classList.remove('is-krav', 'is-videre', 'is-dempet');
          k.setAttribute('marker-end', `url(#${pilId})`);
        }
        if (detalj) detalj.textContent = standardDetalj;
        return;
      }

      const id = node.dataset.skill;
      const kravSet = new Set((node.dataset.krav || '').split(',').filter(Boolean));
      const videreSet = new Set((node.dataset.videre || '').split(',').filter(Boolean));

      for (const n of noder) {
        const nid = n.dataset.skill;
        const erFokus = nid === id;
        const erKrav = kravSet.has(nid);
        const erVidere = videreSet.has(nid);
        n.classList.toggle('is-fokus', erFokus);
        n.classList.toggle('is-krav', erKrav);
        n.classList.toggle('is-videre', erVidere);
        n.classList.toggle('is-dempet', !erFokus && !erKrav && !erVidere);
      }

      for (const k of kanter) {
        const erInn = k.dataset.til === id;
        const erUt = k.dataset.fra === id;
        k.classList.toggle('is-krav', erInn);
        k.classList.toggle('is-videre', erUt);
        k.classList.toggle('is-dempet', !erInn && !erUt);
        k.setAttribute('marker-end', erInn || erUt ? `url(#${pilAktivId})` : `url(#${pilId})`);
      }

      if (detalj) {
        const kravTekst = [...kravSet].map(k => navnPerId.get(k) || k).join(', ');
        const videreTekst = [...videreSet].map(k => navnPerId.get(k) || k).join(', ');
        const leksjonMerknad = node.dataset.leksjonAktiv === '1' && node.dataset.trinn === '0'
          ? ' · Leksjon/faste oppgaver påbegynt (ikke prøvd i adaptiv øving ennå).'
          : '';
        const deler = [
          `${node.dataset.kort} — Trinn ${node.dataset.trinn}: ${node.dataset.status}${leksjonMerknad}`,
          kravTekst ? `Bygger på: ${kravTekst}.` : 'Grunnferdighet uten forkunnskapskrav.',
          videreTekst ? `Åpner for: ${videreTekst}.` : ''
        ].filter(Boolean);
        detalj.textContent = deler.join(' ');
      }
    }

    for (const node of noder) {
      node.addEventListener('pointerenter', () => framhev(node));
      node.addEventListener('focus', () => framhev(node));
    }

    seksjon.addEventListener('pointerleave', () => framhev(null));
    seksjon.addEventListener('focusout', event => {
      if (!seksjon.contains(event.relatedTarget)) framhev(null);
    });

    for (const knapp of filterKnapper) {
      knapp.addEventListener('click', () => {
        aktivtFilter = knapp.dataset.fkFilter || 'alle';
        for (const k of filterKnapper) {
          k.setAttribute('aria-pressed', String(k === knapp));
        }
        brukFilter();
      });
    }
  }
}
