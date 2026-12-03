// Prøve- og arbeidsarkgenerator med parallelle versjoner (A, B, C ...),
// poengfordeling, kompetansemåloversikt, utskrifts-HTML og LaTeX-eksport (stil/laereverk.sty).

import { escapeHtml as e, mathHtml as m } from './matematikk.js';

const VERSJON_BOKSTAVER = 'ABCDEFGH';
const POENG_PER_NIVAA = [2, 3, 4];
const NIVAA_NAVN = ['Nivå 1 (Ekstra støtte)', 'Nivå 2 (Ordinær)', 'Nivå 3 (Utfordring)'];

function deterministiskFrø(basis, versjonIndeks, ferdighetIndeks, steg) {
  return Math.abs((basis * 7919 + (versjonIndeks + 1) * 104729 + (ferdighetIndeks + 1) * 3571 + steg * 17) % 99999999) + 1;
}

export function byggProve({
  tittel = 'Prøve i Matematikk 1T',
  fag = '1T',
  varighetMin = 60,
  ferdigheter = [],
  valgteIder = [],
  antallPerFerdighet = 2,
  nivaaFordeling = [0, 1, 2],
  versjoner = 2,
  basisSeed = 101
} = {}) {
  const perId = new Map(ferdigheter.map(f => [f.id, f]));
  const gyldigeIder = [...new Set(valgteIder)].filter(id => perId.has(id));
  if (!gyldigeIder.length) {
    throw new Error('Velg minst én ferdighet for å generere en prøve.');
  }
  const antallVersjoner = Math.max(1, Math.min(VERSJON_BOKSTAVER.length, Number(versjoner) || 1));
  const perFerdighet = Math.max(1, Math.min(5, Number(antallPerFerdighet) || 2));
  const nivaaer = (Array.isArray(nivaaFordeling) && nivaaFordeling.length ? nivaaFordeling : [1])
    .filter(n => [0, 1, 2].includes(n));
  if (!nivaaer.length) nivaaer.push(1);

  const maalSett = new Set();
  const genererteVersjoner = [];

  for (let v = 0; v < antallVersjoner; v++) {
    const bokstav = VERSJON_BOKSTAVER[v];
    const oppgaver = [];
    let nr = 1;

    for (let fi = 0; fi < gyldigeIder.length; fi++) {
      const f = perId.get(gyldigeIder[fi]);
      for (const km of f.maal || []) maalSett.add(km);
      const brukteVarianter = new Set();

      for (let k = 0; k < perFerdighet; k++) {
        const nivaa = nivaaer[(fi + k) % nivaaer.length];
        let valgt = null;
        for (let forsok = 0; forsok < 50; forsok++) {
          const seed = deterministiskFrø(basisSeed, v, fi, k * 60 + forsok);
          const kandidat = f.lag(nivaa, seed);
          const varId = String(kandidat.variant ?? kandidat.sporsmal);
          if (!brukteVarianter.has(varId)) {
            brukteVarianter.add(varId);
            valgt = { ...kandidat, seed };
            break;
          }
        }
        if (!valgt) {
          const seed = deterministiskFrø(basisSeed, v, fi, k);
          valgt = { ...f.lag(nivaa, seed), seed };
        }
        const del = nivaa === 2 || f.id.startsWith('modellering/') ? 2 : 1;
        oppgaver.push({
          nr: nr++,
          del,
          ferdighetId: f.id,
          ferdighetNavn: f.kort,
          nivaa,
          poeng: POENG_PER_NIVAA[nivaa],
          maal: f.maal || [],
          sporsmal: valgt.sporsmal,
          valg: valgt.type === 'valg' ? (valgt.valg || []) : null,
          losning: valgt.losning,
          svar: valgt.svar,
          seed: valgt.seed
        });
      }
    }

    const del1 = oppgaver.filter(o => o.del === 1);
    const del2 = oppgaver.filter(o => o.del === 2);
    const totalPoeng = oppgaver.reduce((sum, o) => sum + o.poeng, 0);

    genererteVersjoner.push({
      bokstav,
      oppgaver,
      del1,
      del2,
      totalPoeng
    });
  }

  return {
    tittel: String(tittel).trim() || 'Prøve i Matematikk 1T',
    fag,
    varighetMin: Math.max(15, Math.min(300, Number(varighetMin) || 60)),
    basisSeed: Number(basisSeed) || 101,
    kompetansemaal: [...maalSett].sort((a, b) => a - b),
    versjoner: genererteVersjoner
  };
}

export function proveTilHtml(prove, { versjonIndeks = 0, medFasit = false } = {}) {
  const ver = prove.versjoner[versjonIndeks] || prove.versjoner[0];
  if (!ver) return '';

  const gjengiListe = liste => liste.map(o => {
    const valgHtml = o.valg?.length ? `<ul>${o.valg.map(v => `<li>${m(v)}</li>`).join('')}</ul>` : '';
    const fasitHtml = medFasit ? `<div class="prove-fasit"><strong>Løsningsforslag:</strong> ${m(o.losning)}</div>` : '';
    return `<li class="prove-oppgave">
      <div class="prove-oppgave-hode"><strong>Oppgave ${o.nr}</strong> <span>${e(o.ferdighetNavn)} · ${o.poeng} p · ${e(NIVAA_NAVN[o.nivaa])}</span></div>
      <p>${m(o.sporsmal)}</p>${valgHtml}${fasitHtml}
      ${medFasit ? '' : '<div class="lp-answer-space" aria-hidden="true"></div>'}
    </li>`;
  }).join('');

  return `<article class="lp-elev lp-print-area prove-dokument" data-versjon="${e(ver.bokstav)}">
    <header class="page-head">
      <span class="eyebrow">${e(prove.fag)} · Versjon ${e(ver.bokstav)} · ${prove.varighetMin} min · ${ver.totalPoeng} poeng</span>
      <h1>${e(prove.tittel)} (Versjon ${e(ver.bokstav)})</h1>
      <p>Navn: ___________________________ &nbsp; Dato: _______________ &nbsp; Kompetansemål: ${prove.kompetansemaal.map(k => `KM${k}`).join(', ') || '—'}</p>
    </header>
    ${ver.del1.length ? `<section class="pane"><h2>Del 1 – Uten hjelpemidler</h2><ol class="lp-steps lp-sheet">${gjengiListe(ver.del1)}</ol></section>` : ''}
    ${ver.del2.length ? `<section class="pane"><h2>Del 2 – Med hjelpemidler</h2><ol class="lp-steps lp-sheet" start="${ver.del1.length + 1}">${gjengiListe(ver.del2)}</ol></section>` : ''}
  </article>`;
}

function ryddeLatex(tekst) {
  return String(tekst ?? '')
    .replace(/−/g, '-')
    .replace(/·/g, '\\cdot ')
    .replace(/≤/g, '\\le ')
    .replace(/≥/g, '\\ge ')
    .replace(/≠/g, '\\ne ')
    .replace(/∞/g, '\\infty ');
}

export function proveTilLatex(prove, { versjonIndeks = 0, medFasit = false } = {}) {
  const ver = prove.versjoner[versjonIndeks] || prove.versjoner[0];
  if (!ver) return '';

  const kmListe = prove.kompetansemaal.join(',');
  const linjer = [
    `% Generert av Matematikkverkstedet Prøvegenerator (${prove.fag}, Versjon ${ver.bokstav}, frø ${prove.basisSeed})`,
    `\\documentclass[11pt,a4paper]{article}`,
    `\\usepackage{laereverk}`,
    `\\input{oppsett}`,
    `\\seksjon{Prøve ${ver.bokstav}}{${ryddeLatex(prove.tittel)}}`,
    `\\undertittel{${prove.varighetMin} minutter · ${ver.totalPoeng} poeng · Versjon ${ver.bokstav}}`,
    `\\maal{Kompetansemål: ${prove.kompetansemaal.map(k => `KM${k}`).join(', ') || '1T'}}`,
    kmListe ? `\\kompetansemaal{${kmListe}}` : '',
    `\\begin{document}`,
    `\\section*{${ryddeLatex(prove.tittel)} — Versjon ${ver.bokstav}}`,
    `Navn: \\underline{\\hspace{7cm}} \\hfill Dato: \\underline{\\hspace{3cm}} \\hfill Tid: ${prove.varighetMin} min (${ver.totalPoeng} poeng)`,
    ''
  ];

  const leggTilDel = (overskrift, oppgaver, merke) => {
    if (!oppgaver.length) return;
    linjer.push(`\\del{${merke === '\\uh' ? 1 : 2}}{${overskrift}}`);
    for (const o of oppgaver) {
      linjer.push(`\\oppg{${o.nr}}{${o.nivaa + 1}}{${merke}}`);
      linjer.push(`${ryddeLatex(o.sporsmal)} \\hfill (${o.poeng} poeng)`);
      if (o.valg?.length) {
        linjer.push(`\\begin{itemize}`);
        for (const v of o.valg) linjer.push(`  \\item ${ryddeLatex(v)}`);
        linjer.push(`\\end{itemize}`);
      }
      if (medFasit) {
        linjer.push(`\\par\\textit{Fasit:} ${ryddeLatex(o.losning)}`);
      }
      linjer.push('');
    }
  };

  leggTilDel('Del 1 — Uten hjelpemidler', ver.del1, '\\uh');
  leggTilDel('Del 2 — Med hjelpemidler', ver.del2, '\\mh');
  linjer.push('\\end{document}', '');

  return linjer.filter(l => l !== null).join('\n');
}
