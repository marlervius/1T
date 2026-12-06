// Live klasseromsøkt uten elevkontoer.
// Fungerer både i lokal/offline klasseromsmodus (BroadcastChannel mellom faner) og mot skolens Supabase.

const ROMKODE_ALFABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const GYLDIGE_FAG = ['1T', '1P', '2P', '1P-Y HO', '1P-Y Elektro', 'Statistikk', 'Økonomi', 'R1', 'R2'];
export const GYLDIGE_STATUSER = ['underveis', 'fast', 'ferdig'];

export function lagRomkode(tilfeldig = null) {
  const bytes = tilfeldig || crypto.getRandomValues(new Uint8Array(6));
  let kode = '';
  for (let i = 0; i < 6; i++) {
    kode += ROMKODE_ALFABET[bytes[i] % ROMKODE_ALFABET.length];
  }
  return kode;
}

export function validerRomkode(kode) {
  const ren = String(kode ?? '').trim().toUpperCase();
  if (!/^[A-HJ-NP-Z2-9]{6}$/.test(ren)) {
    throw new Error('Romkoden må bestå av 6 tegn (bokstaver og tall uten 0, 1, I og O).');
  }
  return ren;
}

export function validerKallenavn(navn) {
  const ren = String(navn ?? '').normalize('NFKC').trim();
  if (!/^[\p{L}\p{N}_-]{2,24}$/u.test(ren)) {
    throw new Error('Kallenavnet må være 2–24 tegn uten mellomrom.');
  }
  return ren;
}

export function opprettLiveOkt({
  romkode = lagRomkode(),
  fag = '1T',
  tittel = 'Felles oppdrag',
  tekst = '',
  now = () => Date.now()
} = {}) {
  const kode = validerRomkode(romkode);
  if (!GYLDIGE_FAG.includes(fag)) throw new Error('Ugyldig fag for live-økt.');
  const renTittel = String(tittel || '').trim();
  const renTekst = String(tekst || '').trim();
  if (!renTittel || !renTekst) throw new Error('Oppdraget må ha både tittel og oppgavetekst.');

  const tilstand = {
    romkode: kode,
    fag,
    tittel: renTittel,
    tekst: renTekst,
    pauset: false,
    aktiv: true,
    opprettet: now(),
    svar: new Map()
  };

  return {
    hentTilstand() {
      return {
        romkode: tilstand.romkode,
        fag: tilstand.fag,
        tittel: tilstand.tittel,
        tekst: tilstand.tekst,
        pauset: tilstand.pauset,
        aktiv: tilstand.aktiv,
        antallSvar: tilstand.svar.size,
        antallFast: [...tilstand.svar.values()].filter(s => s.status === 'fast').length,
        svar: [...tilstand.svar.values()].sort((a, b) => a.oppdatert - b.oppdatert)
      };
    },
    settPauset(pa) {
      tilstand.pauset = Boolean(pa);
      return tilstand.pauset;
    },
    avslutt() {
      tilstand.aktiv = false;
    },
    sendSvar(kallenavn, svarTekst, status = 'underveis') {
      if (!tilstand.aktiv) throw new Error('Økten er avsluttet.');
      if (tilstand.pauset) return { godtatt: false, grunn: 'Læreren har satt alle skjermer på pause.' };
      const navn = validerKallenavn(kallenavn);
      const renSvar = String(svarTekst ?? '').trim();
      if (!renSvar || renSvar.length > 2000) throw new Error('Svaret må være mellom 1 og 2000 tegn.');
      if (!GYLDIGE_STATUSER.includes(status)) throw new Error('Ugyldig status.');
      const eks = tilstand.svar.get(navn);
      tilstand.svar.set(navn, {
        kallenavn: navn,
        svar: renSvar,
        status,
        paTavle: eks?.paTavle || false,
        oppdatert: now()
      });
      return { godtatt: true };
    },
    velgTilTavle(kallenavn, vis = true) {
      const post = tilstand.svar.get(kallenavn);
      if (!post) return false;
      post.paTavle = Boolean(vis);
      return true;
    },
    // Anonymisert tavlevisning for prosjektor: inneholder ALDRI kallenavn!
    hentTavlevisning() {
      const utvalgte = [...tilstand.svar.values()]
        .filter(s => s.paTavle)
        .sort((a, b) => a.oppdatert - b.oppdatert)
        .map((s, indeks) => ({
          etikett: `Løsning ${String.fromCharCode(65 + indeks)}`,
          svar: s.svar
        }));
      return {
        romkode: tilstand.romkode,
        fag: tilstand.fag,
        tittel: tilstand.tittel,
        tekst: tilstand.tekst,
        pauset: tilstand.pauset,
        utvalgte
      };
    }
  };
}
