import test from 'node:test';
import assert from 'node:assert/strict';
import {
  lagRomkode,
  validerRomkode,
  validerKallenavn,
  opprettLiveOkt
} from '../dist/live.mjs';

test('lagRomkode og validerRomkode unngår forvekslingsbare tegn', () => {
  for (let i = 0; i < 20; i++) {
    const kode = lagRomkode();
    assert.equal(kode.length, 6);
    assert.doesNotMatch(kode, /[01IO]/);
    assert.equal(validerRomkode(kode.toLowerCase()), kode);
  }
  assert.throws(() => validerRomkode('ABC01O'));
  assert.throws(() => validerKallenavn('med mellomrom'));
  assert.equal(validerKallenavn('Elev_42'), 'Elev_42');
});

test('opprettLiveOkt støtter innsending, pause av skjermer og helt anonym tavlevisning', () => {
  let tid = 1000;
  const okt = opprettLiveOkt({
    romkode: 'MAT234',
    fag: '1T',
    tittel: 'Rektangelareal',
    tekst: 'Finn maksimalt areal for omkrets 24 m.',
    now: () => (tid += 100)
  });

  assert.equal(okt.sendSvar('Sol_1', 'A(x) = x(12-x), toppunkt ved x = 6.', 'ferdig').godtatt, true);
  assert.equal(okt.sendSvar('Nord_2', 'Usikker på hvordan jeg finner andre side.', 'fast').godtatt, true);

  const st = okt.hentTilstand();
  assert.equal(st.antallSvar, 2);
  assert.equal(st.antallFast, 1);

  // Pause avviser nye innsendinger
  okt.settPauset(true);
  const avvist = okt.sendSvar('Vest_3', 'Prøver å sende mens pauset.', 'underveis');
  assert.equal(avvist.godtatt, false);
  assert.match(avvist.grunn, /pause/);

  // Velg én løsning til tavlevisning — kallenavnet må ALDRI lekke til tavlen!
  assert.equal(okt.velgTilTavle('Sol_1', true), true);
  const tavle = okt.hentTavlevisning();
  assert.equal(tavle.utvalgte.length, 1);
  assert.equal(tavle.utvalgte[0].etikett, 'Løsning A');
  assert.match(tavle.utvalgte[0].svar, /toppunkt ved x = 6/);
  assert.equal(JSON.stringify(tavle).includes('Sol_1'), false);
});
