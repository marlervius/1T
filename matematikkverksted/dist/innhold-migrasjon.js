import { normaliserLeksjonNokkel, normaliserOppgaveNokkel } from './innhold.js';

export const LESING_VERSJON = 2;

const erObjekt = verdi => verdi !== null && typeof verdi === 'object' && !Array.isArray(verdi);

function migrerBoolskKart(kilde, oversett) {
  const ut = {};
  let endret = false;
  if (!erObjekt(kilde)) return { kart: ut, endret: false };

  for (const [nokkel, verdi] of Object.entries(kilde)) {
    const nyNokkel = oversett(nokkel);
    if (nyNokkel !== nokkel) endret = true;
    const bool = Boolean(verdi);
    if (Object.prototype.hasOwnProperty.call(ut, nyNokkel)) {
      ut[nyNokkel] = Boolean(ut[nyNokkel] || bool);
      endret = true;
    } else {
      ut[nyNokkel] = bool;
    }
  }
  return { kart: ut, endret };
}

function slaaSammenNotat(eksisterende, innkommende) {
  const a = String(eksisterende || '');
  const b = String(innkommende || '');
  if (!a.trim()) return b;
  if (!b.trim() || a.trim() === b.trim()) return a;
  if (a.includes(b.trim())) return a;
  if (b.includes(a.trim())) return b;
  return `${a}\n\n${b}`;
}

function migrerNotatKart(kilde) {
  const ut = {};
  let endret = false;
  if (!erObjekt(kilde)) return { kart: ut, endret: false };

  // Behandle eventuelle allerede nye nøkler først slik at de får forrang øverst ved sammenslåing.
  const oppforinger = Object.entries(kilde).sort(([a], [b]) => {
    const aErGammel = normaliserOppgaveNokkel(a) !== a ? 1 : 0;
    const bErGammel = normaliserOppgaveNokkel(b) !== b ? 1 : 0;
    return aErGammel - bErGammel;
  });

  for (const [nokkel, verdi] of oppforinger) {
    if (typeof verdi !== 'string') continue;
    const nyNokkel = normaliserOppgaveNokkel(nokkel);
    if (nyNokkel !== nokkel) endret = true;
    if (Object.prototype.hasOwnProperty.call(ut, nyNokkel)) {
      ut[nyNokkel] = slaaSammenNotat(ut[nyNokkel], verdi);
      endret = true;
    } else {
      ut[nyNokkel] = verdi;
    }
  }
  return { kart: ut, endret };
}

export function migrerLesing(saved) {
  if (!erObjekt(saved)) {
    return {
      data: { versjon: LESING_VERSJON, done: {}, solved: {}, notes: {}, last: '' },
      endret: false
    };
  }

  const doneRes = migrerBoolskKart(saved.done, normaliserLeksjonNokkel);
  const solvedRes = migrerBoolskKart(saved.solved, normaliserOppgaveNokkel);
  const notesRes = migrerNotatKart(saved.notes);
  const gammelLast = typeof saved.last === 'string' ? saved.last : '';
  const nyLast = normaliserLeksjonNokkel(gammelLast);
  const lastEndret = nyLast !== gammelLast;
  const versjonEndret = saved.versjon !== LESING_VERSJON;

  return {
    data: {
      versjon: LESING_VERSJON,
      done: doneRes.kart,
      solved: solvedRes.kart,
      notes: notesRes.kart,
      last: nyLast
    },
    endret: Boolean(doneRes.endret || solvedRes.endret || notesRes.endret || lastEndret || versjonEndret)
  };
}

export function lesOgMigrerLesing(storage, nokkel = 'matematikkverksted-1t-v1') {
  let lagringTilgjengelig = true;
  let raa = null;
  try {
    raa = JSON.parse(storage.getItem(nokkel) || 'null');
  } catch {
    return {
      data: { versjon: LESING_VERSJON, done: {}, solved: {}, notes: {}, last: '' },
      endret: false,
      lagringTilgjengelig: false
    };
  }

  if (!raa) {
    return {
      data: { versjon: LESING_VERSJON, done: {}, solved: {}, notes: {}, last: '' },
      endret: false,
      lagringTilgjengelig
    };
  }

  const resultat = migrerLesing(raa);
  if (resultat.endret) {
    try {
      storage.setItem(nokkel, JSON.stringify(resultat.data));
    } catch {
      lagringTilgjengelig = false;
    }
  }
  return { ...resultat, lagringTilgjengelig };
}
