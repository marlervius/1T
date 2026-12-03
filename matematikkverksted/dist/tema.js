export const TEMA_NOKKEL = 'matematikkverksted-tema-v1';

const MORK_TEMA_FARGE = '#1b1e2b';
const LYS_TEMA_FARGE = '#ffffff';

export function lesLagretTema(storage) {
  if (!storage || typeof storage.getItem !== 'function') return null;
  try {
    const verdi = storage.getItem(TEMA_NOKKEL);
    return verdi === 'dark' || verdi === 'light' ? verdi : null;
  } catch {
    return null;
  }
}

export function finnAktivtTema(storage, foretrekkerMork = false) {
  const lagret = lesLagretTema(storage);
  if (lagret) return lagret;
  return foretrekkerMork ? 'dark' : 'light';
}

export function lagreTema(storage, tema) {
  if ((tema !== 'dark' && tema !== 'light') || !storage || typeof storage.setItem !== 'function') {
    return false;
  }
  try {
    storage.setItem(TEMA_NOKKEL, tema);
    return true;
  } catch {
    return false;
  }
}

export function nesteTema(gjeldende) {
  return gjeldende === 'dark' ? 'light' : 'dark';
}

export function oppdaterTemaknapp(knapp, tema) {
  if (!knapp) return;
  const erMork = tema === 'dark';
  const tekst = erMork ? 'Bytt til lys modus' : 'Bytt til mørk modus';
  knapp.setAttribute('aria-pressed', String(erMork));
  knapp.setAttribute('aria-label', tekst);
  knapp.setAttribute('title', tekst);
  const etikett = knapp.querySelector?.('.theme-label');
  if (etikett) etikett.textContent = erMork ? 'Lys' : 'Mørk';
}

export function brukTema(doc, tema) {
  if (!doc || !doc.documentElement) return;
  const gyldig = tema === 'dark' ? 'dark' : 'light';
  doc.documentElement.dataset.theme = gyldig;

  const meta = doc.querySelector?.('meta[name="theme-color"]');
  if (meta) {
    if (!meta.dataset.lightColor) {
      meta.dataset.lightColor = meta.getAttribute('content') || LYS_TEMA_FARGE;
    }
    meta.setAttribute('content', gyldig === 'dark' ? MORK_TEMA_FARGE : meta.dataset.lightColor);
  }

  const knapper = doc.querySelectorAll?.('[data-theme-toggle]') || [];
  for (const knapp of knapper) {
    oppdaterTemaknapp(knapp, gyldig);
  }
}

export function initTema({
  doc = globalThis.document,
  storage = globalThis.localStorage,
  matchMedia = globalThis.matchMedia
} = {}) {
  if (!doc) return { hentTema: () => 'light', settTema: () => {} };

  const media = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null;
  let gjeldende = finnAktivtTema(storage, Boolean(media?.matches));
  brukTema(doc, gjeldende);

  function settTema(nytt, lagre = true) {
    gjeldende = nytt === 'dark' ? 'dark' : 'light';
    if (lagre) {
      lagreTema(storage, gjeldende);
      doc.documentElement.dataset.themeChoice = gjeldende;
    }
    brukTema(doc, gjeldende);
  }

  const knapper = doc.querySelectorAll?.('[data-theme-toggle]') || [];
  for (const knapp of knapper) {
    if (knapp.dataset.temaBundet === 'ja') continue;
    knapp.dataset.temaBundet = 'ja';
    knapp.addEventListener('click', () => {
      settTema(nesteTema(gjeldende), true);
    });
  }

  if (media && typeof media.addEventListener === 'function') {
    media.addEventListener('change', event => {
      if (lesLagretTema(storage) === null) {
        settTema(event.matches ? 'dark' : 'light', false);
      }
    });
  }

  return {
    hentTema: () => gjeldende,
    settTema
  };
}
