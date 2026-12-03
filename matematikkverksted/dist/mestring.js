// Felles sannsynlighetsbasert mestrings- og repetisjonskjerne for alle sju fag i Matematikkverkstedet.
// Kombinerer Bayesiansk kompetanseoppdatering (med nivåvekting og støttegrad) og en
// FSRS-inspirert glemselskurve med dynamisk økende repetisjonsstabilitet.
// Hver observasjon gjelder én konkret oppgave på formen:
// { variant: string, tid: number, nivaa: 0|1|2, riktig: boolean, stotte: boolean, forsok: number }

export const DAG_MS = 86_400_000;
export const UKE_MS = 7 * DAG_MS;
const MAKS_STABILITET_MS = 120 * DAG_MS;
const START_PRIOR = 0.25;
const KOMPETANSE_GULV = 0.08;

export const TRINN_NAVN_1T = [
  'Ikke prøvd',
  'Under øving',
  'På vei mot sikker mestring',
  'Bekreftet ved repetisjon'
];

export const TRINN_NAVN_PFAG = [
  'Ikke prøvd',
  'Under øving',
  'Klar for repetisjon',
  'Bekreftet ved repetisjon'
];

export function erSelvstendig(obs) {
  return Boolean(obs && obs.riktig && !obs.stotte && obs.forsok === 1);
}

export function erSelvkorrigert(obs) {
  return Boolean(obs && obs.riktig && !obs.stotte && obs.forsok === 2);
}

// FSRS-inspirert potenslov for gjenhentingssannsynlighet.
// Når dtMs === stabilitetMs er gjenhentingsgraden nøyaktig 0,90 (90 %), som markerer tidspunktet for repetisjon.
export function beregnGjenhenting(dtMs, stabilitetMs) {
  if (!Number.isFinite(stabilitetMs) || stabilitetMs <= 0) return 0;
  const dt = Math.max(0, Number(dtMs) || 0);
  return 1 / (1 + dt / (9 * stabilitetMs));
}

function klem(verdi, min, maks) {
  return Math.max(min, Math.min(maks, verdi));
}

function avrund(verdi) {
  return Math.round(verdi * 1000) / 1000;
}

function bayesOppdatering(prior, likelihoodRatio, laeringsSteg = 0) {
  const p = klem(prior, 0.01, 0.99);
  const odds = (p / (1 - p)) * likelihoodRatio;
  const posterior = odds / (1 + odds);
  return posterior + (1 - posterior) * laeringsSteg;
}

export function beregnMestring(observasjoner = [], { now = Date.now() } = {}) {
  const funn = Array.isArray(observasjoner)
    ? observasjoner
      .filter(o => o && typeof o.variant === 'string' && o.variant && Number.isFinite(o.tid) && o.tid <= now)
      .slice()
      .sort((a, b) => a.tid - b.tid)
    : [];

  if (!funn.length) {
    return {
      trinn: 0,
      forfalt: false,
      antall: 0,
      selvstendigeVarianter: 0,
      klarTid: null,
      bekreftetTid: null,
      kompetanse: 0,
      gjenhenting: 0,
      effektivKompetanse: 0,
      stabilitetMs: 0,
      nesteRepetisjonTid: null,
      usikkerhet: 1,
      anbefaltNivaa: 1,
      bekreftelser: 0
    };
  }

  let p = START_PRIOR;
  let stabilitet = 0.5 * DAG_MS;
  let minneStabilitet = 0;
  let informasjon = 0;
  let forrigeTid = null;

  const sistSett = new Map();
  const sikre = new Set();
  let alleSelvstendige = 0;
  let ordinaer = false;
  let klar = null;
  let bekreftet = null;
  let bekreftelser = 0;
  let sistKontrollert = '';

  for (const o of funn) {
    const nivaa = [0, 1, 2].includes(o.nivaa) ? o.nivaa : 1;
    let dt = 0;
    let R = 1;
    if (forrigeTid !== null && o.tid > forrigeTid) {
      dt = o.tid - forrigeTid;
      R = beregnGjenhenting(dt, stabilitet);
      // Konseptuell forståelse svekkes langsommere enn ren gjenhenting
      p = START_PRIOR + (p - START_PRIOR) * (0.70 + 0.30 * R);
      informasjon *= 0.65 + 0.35 * R;
    }

    const forrigeVariantTid = sistSett.get(o.variant);
    const ny = forrigeVariantTid === undefined;
    // Etter første bekreftelse kan en tidligere variant brukes til reell fordelt repetisjon etter minst 7 døgn
    const fordeltRepetisjon = Boolean(
      sistKontrollert && sistKontrollert !== o.variant && forrigeVariantTid !== undefined && o.tid - forrigeVariantTid >= UKE_MS
    );
    sistSett.set(o.variant, o.tid);

    const selvstendig = erSelvstendig(o);
    const selvkorrigert = erSelvkorrigert(o);
    const flereForsok = Boolean(o.riktig && !o.stotte && o.forsok >= 3);
    const medStotte = Boolean(o.riktig && o.stotte);
    const kortGap = forrigeTid !== null && dt < 0.25 * DAG_MS;

    let vekt = 1;
    let pMal = p;

    if (selvstendig) {
      alleSelvstendige++;
      if (!ny && !fordeltRepetisjon) {
        vekt = 0.06;
      } else if (kortGap && sikre.size >= 2 && p >= 0.72) {
        // Mange oppgaver på kort tid gir avtakende ekstra sikkerhet uten tidsavstand
        vekt = 0.35;
      }
      const lr = [2.2, 3.6, 5.2][nivaa];
      const laering = [0.12, 0.24, 0.30][nivaa];
      pMal = bayesOppdatering(p, lr, laering);
    } else if (selvkorrigert) {
      // Eleven fant og rettet feilen selv på 2. forsøk uten hint
      vekt = ny ? 0.80 : 0.25;
      const takSelvkorr = [0.62, 0.78, 0.88][nivaa];
      if (p < takSelvkorr) {
        const lr = [1.15, 1.45, 2.0][nivaa];
        const laering = [0.05, 0.08, 0.12][nivaa];
        pMal = Math.min(takSelvkorr, bayesOppdatering(p, lr, laering));
      } else {
        pMal = p - 0.04 * (p - takSelvkorr + 0.10);
      }
    } else if (flereForsok) {
      vekt = 0.90;
      const lr = [0.55, 0.72, 1.02][nivaa];
      const laering = [0.03, 0.05, 0.07][nivaa];
      pMal = bayesOppdatering(p, lr, laering);
    } else if (medStotte) {
      const lr = [0.28, 0.36, 0.68][nivaa];
      const laering = [0.04, 0.05, 0.06][nivaa];
      pMal = bayesOppdatering(p, lr, laering);
    } else {
      // Uløst eller fasit åpnet: lavere nivå gir sterkere evidens for kompetansehull enn utfordringsnivå
      const lr = [0.18, 0.30, 0.58][nivaa];
      pMal = bayesOppdatering(p, lr, 0);
    }

    p = p + vekt * (pMal - p);
    informasjon += vekt * (selvstendig ? 1.0 : 0.75);

    const harOrdinaerBevis = ordinaer || (selvstendig && (ny || fordeltRepetisjon) && nivaa >= 1);
    const kompetanseTak = !harOrdinaerBevis
      ? 0.62
      : bekreftelser === 0
        ? 0.84
        : Math.min(0.96, 0.88 + 0.025 * bekreftelser);
    p = klem(p, KOMPETANSE_GULV, kompetanseTak);

    if (selvstendig && (ny || fordeltRepetisjon)) {
      sikre.add(o.variant);
      if (nivaa >= 1) ordinaer = true;

      if (klar === null && sikre.size >= 2 && ordinaer && p >= 0.68) {
        klar = o.tid;
        stabilitet = DAG_MS;
      } else if (klar !== null && nivaa >= 1 && o.tid - klar >= DAG_MS && p >= 0.74) {
        if (bekreftelser === 0) {
          // Første bekreftelse: minst 7 døgn, eller raskere gjenoppbygging hvis ferdigheten har vært bekreftet før
          const gjenlaertBasis = Math.max(UKE_MS, 0.38 * minneStabilitet);
          stabilitet = Math.min(MAKS_STABILITET_MS, gjenlaertBasis * (nivaa === 2 ? 1.15 : 1.0));
          minneStabilitet = Math.max(minneStabilitet, stabilitet);
          bekreftelser = 1;
          bekreftet = o.tid;
          sistKontrollert = o.variant;
        } else if (bekreftet !== null && o.tid - bekreftet >= 0.5 * stabilitet) {
          // Økende repetisjonsintervall (desirable difficulty): teller kun som ny bekreftelse etter reell tidsavstand
          const rBekreft = beregnGjenhenting(o.tid - bekreftet, stabilitet);
          const vekst = (1.55 + 0.35 * (nivaa - 1) + 0.35 * p) * (1.15 - 0.5 * rBekreft);
          stabilitet = klem(stabilitet * (1 + vekst), UKE_MS, MAKS_STABILITET_MS);
          minneStabilitet = Math.max(minneStabilitet, stabilitet);
          bekreftelser++;
          bekreftet = o.tid;
          sistKontrollert = o.variant;
        }
      }
    } else if (!selvstendig) {
      if (selvkorrigert && nivaa >= 1) {
        // Selvkorrigert glipp uten støtte bevarer bekreftet status, men korter inn stabiliteten litt
        stabilitet = Math.max(klar !== null ? DAG_MS : 0.4 * DAG_MS, stabilitet * 0.88);
      } else if (nivaa === 2 && p >= 0.72) {
        // Å prøve seg på ekstra utfordring straffer ikke bekreftet kjernemestring
        stabilitet = Math.max(klar !== null ? DAG_MS : 0.5 * DAG_MS, stabilitet * 0.85);
      } else {
        bekreftet = null;
        if (klar !== null) {
          if (p >= 0.50) {
            klar = o.tid;
            bekreftelser = 0;
            stabilitet = DAG_MS;
          } else {
            klar = null;
            sistKontrollert = '';
            bekreftelser = 0;
            stabilitet = 0.5 * DAG_MS;
          }
        }
      }
    }

    forrigeTid = o.tid;
  }

  const dtNaa = Math.max(0, now - forrigeTid);
  const gjenhenting = beregnGjenhenting(dtNaa, stabilitet);
  const effektivKompetanse = p * (0.35 + 0.65 * gjenhenting);
  const antallVarianter = sistSett.size;

  const trinn = bekreftet !== null && p >= 0.74 && antallVarianter >= 3 && alleSelvstendige >= 3
    ? 3
    : klar !== null && p >= 0.50 && antallVarianter >= 2 && alleSelvstendige >= 2
      ? 2
      : 1;

  const ankerTid = trinn === 3 ? bekreftet : trinn === 2 ? klar : null;
  const forfalt = ankerTid !== null && now - ankerTid >= stabilitet;
  const nesteRepetisjonTid = ankerTid !== null ? Math.round(ankerTid + stabilitet) : null;

  const usikkerhet = klem(1 / (1 + 0.6 * informasjon), 0.05, 1);

  const sist = funn.at(-1);
  const sistNivaa = [0, 1, 2].includes(sist.nivaa) ? sist.nivaa : 1;
  let anbefaltNivaa = 1;
  if (forfalt) {
    anbefaltNivaa = 1;
  } else if (!erSelvstendig(sist)) {
    if (erSelvkorrigert(sist) && p >= 0.32) {
      anbefaltNivaa = sistNivaa;
    } else if (sistNivaa === 2 && p >= 0.52) {
      anbefaltNivaa = 1;
    } else if (sist.riktig && !sist.stotte && sist.forsok >= 3 && sistNivaa === 1 && p >= 0.62) {
      anbefaltNivaa = 1;
    } else {
      anbefaltNivaa = 0;
    }
  } else if (trinn >= 2) {
    anbefaltNivaa = 2;
  } else if (sistNivaa === 0 && p < 0.27) {
    anbefaltNivaa = 0;
  } else {
    anbefaltNivaa = 1;
  }

  return {
    trinn,
    forfalt,
    antall: funn.length,
    selvstendigeVarianter: sikre.size,
    klarTid: klar,
    bekreftetTid: bekreftet,
    kompetanse: avrund(p),
    gjenhenting: avrund(gjenhenting),
    effektivKompetanse: avrund(effektivKompetanse),
    stabilitetMs: Math.round(stabilitet),
    nesteRepetisjonTid,
    usikkerhet: avrund(usikkerhet),
    anbefaltNivaa,
    bekreftelser
  };
}
