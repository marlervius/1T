import { escapeHtml as e } from './matematikk.js';

const formatNb = new Intl.NumberFormat('nb-NO', { maximumFractionDigits: 4 });
const EPS = 1e-9;

function normaliserTekst(s) {
  return String(s ?? '')
    .replace(/[−–]/g, '-')
    .replace(/[·×]/g, '*')
    .replace(/÷/g, '/')
    .replace(/≤/g, '<=')
    .replace(/≥/g, '>=');
}

function tilTall(verdi) {
  if (verdi === Infinity || verdi === -Infinity) return verdi;
  if (typeof verdi === 'number') return Number.isFinite(verdi) ? verdi : NaN;
  if (Array.isArray(verdi) && verdi.length === 2) {
    const t = Number(verdi[0]);
    const n = Number(verdi[1]);
    return n !== 0 && Number.isFinite(t) && Number.isFinite(n) ? t / n : NaN;
  }
  const s = normaliserTekst(verdi).trim().toLowerCase();
  if (!s) return NaN;
  if (/^[+]?(?:∞|inf(?:inity)?|infty|uendelig)$/.test(s)) return Infinity;
  if (/^-(?:∞|inf(?:inity)?|infty|uendelig)$/.test(s)) return -Infinity;
  const ren = s
    .replaceAll(',', '.')
    .replaceAll(/[\u00a0\u202f]/g, ' ')
    .replace(/(?<=\d) (?=\d{3}(?:\D|$))/g, '');
  const deler = ren.split('/').map(d => d.trim());
  if (deler.length > 2) return NaN;
  if (deler.some(d => !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(d))) return NaN;
  const teller = Number(deler[0]);
  if (deler.length === 1) return teller;
  const nevner = Number(deler[1]);
  return nevner === 0 ? NaN : teller / nevner;
}

export function tolkIntervall(input) {
  if (input == null) return null;
  if (typeof input === 'object' && ('lo' in input || 'hi' in input)) {
    const lo = input.lo === null ? -Infinity : tilTall(input.lo);
    const hi = input.hi === null ? Infinity : tilTall(input.hi);
    const lc = Boolean(input.lc);
    const hc = Boolean(input.hc);
    if (Number.isNaN(lo) || Number.isNaN(hi)) return null;
    if ((lo === -Infinity && lc) || (hi === Infinity && hc)) return null;
    if (lo > hi + EPS || (Math.abs(lo - hi) <= EPS && (!lc || !hc))) return null;
    return { lo, hi, lc, hc };
  }

  let s = normaliserTekst(input).trim().replace(/^x\s*∈\s*/i, '');
  if (!s) return null;
  if (/^(?:ℝ|R)$/.test(s)) return { lo: -Infinity, hi: Infinity, lc: false, hc: false };

  let lo = -Infinity;
  let hi = Infinity;
  let lc = false;
  let hc = false;

  if (/[xX]/.test(s)) {
    const deler = s.replace(/X/g, 'x').split(/(<=|>=|<|>)/).map(d => d.trim());
    if (![3, 5].includes(deler.length) || (deler.length === 5 && deler[2] !== 'x')) return null;
    for (let i = 0; i < deler.length - 1; i += 2) {
      const [a, op, b] = deler.slice(i, i + 3);
      if ((a === 'x') === (b === 'x')) return null;
      const ovre = a === 'x' ? op[0] === '<' : op[0] === '>';
      const tall = tilTall(a === 'x' ? b : a);
      if (Number.isNaN(tall)) return null;
      if (ovre && hi === Infinity) {
        hi = tall;
        hc = op.includes('=');
      } else if (!ovre && lo === -Infinity) {
        lo = tall;
        lc = op.includes('=');
      } else {
        return null;
      }
    }
  } else {
    const start = s[0];
    const slutt = s.at(-1);
    if (!['[', '(', ']', '⟨', '<'].includes(start) || ![']', ')', '[', '⟩', '>'].includes(slutt)) {
      return null;
    }
    lc = start === '[';
    hc = slutt === ']';
    const indre = s.slice(1, -1);
    const grenser = indre.includes(';') ? indre.split(';') : indre.split(',');
    if (grenser.length !== 2) return null;
    lo = tilTall(grenser[0]);
    hi = tilTall(grenser[1]);
    if (Number.isNaN(lo) || Number.isNaN(hi)) return null;
  }

  if ((lo === -Infinity && lc) || (hi === Infinity && hc)) return null;
  if (lo > hi + EPS || (Math.abs(lo - hi) <= EPS && (!lc || !hc))) return null;
  return { lo, hi, lc, hc };
}

export function formaterTall(verdi) {
  if (verdi === Infinity) return '∞';
  if (verdi === -Infinity) return '−∞';
  const avrundet = Math.abs(verdi) < EPS ? 0 : Math.round(verdi * 10000) / 10000;
  const tekst = formatNb.format(Math.abs(avrundet));
  return avrundet < 0 ? `−${tekst}` : tekst;
}

export function formaterIntervall(iv) {
  if (!iv) return '';
  const venstre = iv.lc ? '[' : '(';
  const hoyre = iv.hc ? ']' : ')';
  return `${venstre}${formaterTall(iv.lo)}; ${formaterTall(iv.hi)}${hoyre}`;
}

function likeTall(a, b) {
  if (a === b) return true;
  if (!Number.isFinite(a) || !Number.isFinite(b)) return false;
  return Math.abs(a - b) <= 1e-8 * Math.max(1, Math.abs(a), Math.abs(b));
}

export function erLikeIntervaller(a, b) {
  if (!a || !b) return false;
  return a.lc === b.lc && a.hc === b.hc && likeTall(a.lo, b.lo) && likeTall(a.hi, b.hi);
}

export function beregnSkala(intervaller = []) {
  const endepunkter = [];
  for (const iv of intervaller) {
    if (!iv) continue;
    if (Number.isFinite(iv.lo)) endepunkter.push(iv.lo);
    if (Number.isFinite(iv.hi)) endepunkter.push(iv.hi);
  }

  if (!endepunkter.length) {
    return { min: -4, max: 4, merker: [-3, -2, -1, 0, 1, 2, 3], endepunkter: [] };
  }

  const minFin = Math.min(...endepunkter);
  const maxFin = Math.max(...endepunkter);
  const spenn = maxFin - minFin;
  const luft = spenn < 1e-6 ? 3 : Math.max(1.5, spenn * 0.38);
  const min = Math.floor(minFin - luft);
  const max = Math.ceil(maxFin + luft);
  const total = Math.max(1, max - min);

  let steg = 1;
  if (total > 28) steg = 5;
  else if (total > 14) steg = 2;

  const merker = [];
  const start = Math.ceil(min / steg) * steg;
  for (let x = start; x <= max; x += steg) {
    merker.push(x);
  }

  const unikeEndepunkter = [];
  for (const p of endepunkter) {
    if (!unikeEndepunkter.some(u => likeTall(u, p))) {
      unikeEndepunkter.push(p);
    }
  }
  unikeEndepunkter.sort((a, b) => a - b);

  return { min, max, merker, endepunkter: unikeEndepunkter };
}

export function sammenlignIntervallTekst(elev, fasit) {
  if (elev && fasit) {
    if (erLikeIntervaller(elev, fasit)) {
      return `Ditt svar stemmer med fasit: ${formaterIntervall(fasit)}.`;
    }
    if (likeTall(elev.lo, fasit.lo) && likeTall(elev.hi, fasit.hi)) {
      const avvik = [];
      if (Number.isFinite(fasit.lo) && elev.lc !== fasit.lc) {
        avvik.push(`${formaterTall(fasit.lo)} skal være ${fasit.lc ? 'inkludert (fylt sirkel)' : 'ekskludert (åpen sirkel)'}`);
      }
      if (Number.isFinite(fasit.hi) && elev.hc !== fasit.hc) {
        avvik.push(`${formaterTall(fasit.hi)} skal være ${fasit.hc ? 'inkludert (fylt sirkel)' : 'ekskludert (åpen sirkel)'}`);
      }
      const detalj = avvik.length ? ` ${avvik.join(', og ')}.` : '';
      return `Samme grenser, men ulikt endepunkt: ditt svar er ${formaterIntervall(elev)}, mens fasit er ${formaterIntervall(fasit)}.${detalj}`;
    }
    return `Ditt svar er ${formaterIntervall(elev)}, mens fasit er ${formaterIntervall(fasit)}.`;
  }
  if (fasit) return `Fasit på tallinja: ${formaterIntervall(fasit)}.`;
  if (elev) return `Ditt svar på tallinja: ${formaterIntervall(elev)}.`;
  return '';
}

function lagSporSvg(iv, y, klasse, etikett, xPos, xVenstre, xHoyre, avvikVenstre, avvikHoyre) {
  const startX = Number.isFinite(iv.lo) ? xPos(iv.lo) : xVenstre + 8;
  const sluttX = Number.isFinite(iv.hi) ? xPos(iv.hi) : xHoyre - 8;
  const deler = [];

  deler.push(`<text class="tl-radetikett" x="12" y="${y + 4}">${e(etikett)}</text>`);

  if (Math.abs(sluttX - startX) > 0.5) {
    deler.push(`<line class="tl-strek ${klasse}" x1="${startX.toFixed(1)}" y1="${y}" x2="${sluttX.toFixed(1)}" y2="${y}"/>`);
  }

  if (iv.lo === -Infinity) {
    deler.push(
      `<polygon class="tl-pil tl-pil-venstre ${klasse}" data-retning="venstre" points="${xVenstre},${y} ${xVenstre + 11},${y - 5.5} ${xVenstre + 11},${y + 5.5}"/>`
    );
  } else {
    const cx = startX.toFixed(1);
    if (avvikVenstre) {
      deler.push(`<circle class="tl-avvik" cx="${cx}" cy="${y}" r="10"/>`);
    }
    deler.push(
      `<circle class="tl-punkt ${klasse} ${iv.lc ? 'tl-lukket' : 'tl-aapen'}" data-endepunkt="${iv.lc ? 'inkludert' : 'ekskludert'}" data-verdi="${e(formaterTall(iv.lo))}" cx="${cx}" cy="${y}" r="5.5"/>`
    );
  }

  if (iv.hi === Infinity) {
    deler.push(
      `<polygon class="tl-pil tl-pil-hoyre ${klasse}" data-retning="hoyre" points="${xHoyre},${y} ${xHoyre - 11},${y - 5.5} ${xHoyre - 11},${y + 5.5}"/>`
    );
  } else if (!likeTall(iv.lo, iv.hi)) {
    const cx = sluttX.toFixed(1);
    if (avvikHoyre) {
      deler.push(`<circle class="tl-avvik" cx="${cx}" cy="${y}" r="10"/>`);
    }
    deler.push(
      `<circle class="tl-punkt ${klasse} ${iv.hc ? 'tl-lukket' : 'tl-aapen'}" data-endepunkt="${iv.hc ? 'inkludert' : 'ekskludert'}" data-verdi="${e(formaterTall(iv.hi))}" cx="${cx}" cy="${y}" r="5.5"/>`
    );
  }

  return `<g class="tl-spor ${klasse}" data-intervall="${e(formaterIntervall(iv))}">${deler.join('')}</g>`;
}

export function tallinjeMarkup({ elev = null, fasit = null } = {}) {
  const elevIv = tolkIntervall(elev);
  const fasitIv = tolkIntervall(fasit);
  if (!elevIv && !fasitIv) return '';

  const skala = beregnSkala([elevIv, fasitIv]);
  const bredde = 560;
  const xVenstre = 96;
  const xHoyre = 536;
  const xPos = v => xVenstre + ((v - skala.min) / (skala.max - skala.min)) * (xHoyre - xVenstre);

  const begge = Boolean(elevIv && fasitIv);
  const yElev = 32;
  const yFasit = begge ? 66 : 36;
  const yAkse = begge ? 100 : 72;
  const hoyde = begge ? 132 : 104;

  const beskrivelser = sammenlignIntervallTekst(elevIv, fasitIv);
  const guideLinjer = skala.endepunkter.map(p => {
    const x = xPos(p).toFixed(1);
    return `<line class="tl-guide" x1="${x}" y1="16" x2="${x}" y2="${yAkse}"/>`;
  }).join('');

  // Kombiner aksemerker med eksakte endepunkter, men unngå overlappende tekstetiketter
  const alleMerker = [];
  for (const p of skala.endepunkter) {
    alleMerker.push({ verdi: p, erEndepunkt: true });
  }
  for (const m of skala.merker) {
    if (!alleMerker.some(x => Math.abs(xPos(x.verdi) - xPos(m)) < 22)) {
      alleMerker.push({ verdi: m, erEndepunkt: false });
    }
  }
  alleMerker.sort((a, b) => a.verdi - b.verdi);

  const akseMerker = alleMerker.map(({ verdi, erEndepunkt }) => {
    const x = xPos(verdi).toFixed(1);
    return `<g class="tl-merke${erEndepunkt ? ' tl-merke-fokus' : ''}">` +
      `<line x1="${x}" y1="${yAkse - 5}" x2="${x}" y2="${yAkse + 5}"/>` +
      `<text x="${x}" y="${yAkse + 20}" text-anchor="middle">${e(formaterTall(verdi))}</text>` +
      `</g>`;
  }).join('');

  const avvikVenstre = Boolean(
    elevIv && fasitIv && Number.isFinite(elevIv.lo) && likeTall(elevIv.lo, fasitIv.lo) && elevIv.lc !== fasitIv.lc
  );
  const avvikHoyre = Boolean(
    elevIv && fasitIv && Number.isFinite(elevIv.hi) && likeTall(elevIv.hi, fasitIv.hi) && elevIv.hc !== fasitIv.hc
  );

  const spor = [];
  if (elevIv) {
    spor.push(lagSporSvg(elevIv, yElev, 'tl-elev', 'Ditt svar', xPos, xVenstre, xHoyre, avvikVenstre, avvikHoyre));
  }
  if (fasitIv) {
    spor.push(lagSporSvg(fasitIv, yFasit, 'tl-fasit', 'Fasit', xPos, xVenstre, xHoyre, false, false));
  }

  return `<figure class="tallinje-figur">` +
    `<svg class="tallinje-svg" viewBox="0 0 ${bredde} ${hoyde}" role="img" aria-label="${e(beskrivelser)}">` +
    `<g class="tl-guider">${guideLinjer}</g>` +
    `<g class="tl-akse">` +
    `<line x1="${xVenstre - 6}" y1="${yAkse}" x2="${xHoyre + 6}" y2="${yAkse}"/>` +
    `<polygon points="${xVenstre - 10},${yAkse} ${xVenstre - 3},${yAkse - 3.5} ${xVenstre - 3},${yAkse + 3.5}"/>` +
    `<polygon points="${xHoyre + 10},${yAkse} ${xHoyre + 3},${yAkse - 3.5} ${xHoyre + 3},${yAkse + 3.5}"/>` +
    `${akseMerker}` +
    `</g>` +
    `${spor.join('')}` +
    `</svg>` +
    `<figcaption class="tallinje-tekst">` +
    `<span class="tl-oppsummering">${e(beskrivelser)}</span>` +
    `<span class="tl-forklaring" aria-hidden="true"><span>● inkludert</span><span>○ ekskludert</span><span>←/→ uendelig</span></span>` +
    `</figcaption>` +
    `</figure>`;
}
