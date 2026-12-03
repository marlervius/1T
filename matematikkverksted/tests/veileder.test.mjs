import test from 'node:test';
import assert from 'node:assert/strict';
import {
  avslorerSvar,
  genererSokratiskVeiledning,
  byggVerifisertAIPrompt,
  veiledMedValgfriAI
} from '../dist/veileder.js';

test('genererSokratiskVeiledning bruker verifisert feilkode og Mitt språk-ordliste uten å røpe fasit', () => {
  const v = genererSokratiskVeiledning({
    oppgave: { sporsmal: 'Forenkle $(x+3)^2$.', svar: 'x^2+6x+9' },
    elevsvar: 'x^2 + 9',
    stegDiagnose: { feilkode: 'glemt_kryssledd', melding: 'Det mangler et kryssledd i x-leddet.' },
    ferdighetId: 'algebra/3',
    nivaaStotte: 1
  });

  assert.equal(v.kilde, 'deterministisk');
  assert.equal(v.avslorerFasit, false);
  assert.match(v.sporsmal, /parenteser|kryssledd/);
  assert.ok(v.relevanteBegreper.length > 0);
  assert.equal(avslorerSvar(v.sporsmal, 'x^2+6x+9'), false);
});

test('avslorerSvar fanger utilsiktet fasitlekkasje og veiledMedValgfriAI faller trygt tilbake', async () => {
  assert.equal(avslorerSvar('Svaret er 7, bra forsøk!', 7), true);
  assert.equal(avslorerSvar('Prøv å sjekke fortegnet når du flytter 8 over likhetstegnet.', 7), false);

  const kontekst = {
    oppgave: { sporsmal: 'Løs 4(x-2) = 2x+6', svar: 7 },
    elevsvar: 'x = -1',
    stegDiagnose: { feilkode: 'flytting_fortegn', melding: 'Fortegnsfeil ved flytting.' },
    ferdighetId: 'likninger/1'
  };

  // Uten endepunkt: ren deterministisk veiledning
  const lokal = await veiledMedValgfriAI(kontekst);
  assert.equal(lokal.kilde, 'deterministisk');

  // Med AI-proxy som lekker svaret: filtreres bort og faller tilbake til deterministisk
  const lekker = await veiledMedValgfriAI(kontekst, {
    endepunkt: 'https://skole.example.no/api/veileder',
    foresporsel: async () => ({
      ok: true,
      json: async () => ({ sporsmal: 'Svaret er 7, men ser du hvorfor?' })
    })
  });
  assert.equal(lekker.kilde, 'deterministisk');
  assert.equal(lekker.fallbackGrunn, 'ai_filtrert');

  // Med AI-proxy som gir godt sokratisk spørsmål: brukes trygt
  const god = await veiledMedValgfriAI(kontekst, {
    endepunkt: 'https://skole.example.no/api/veileder',
    foresporsel: async () => ({
      ok: true,
      json: async () => ({ sporsmal: 'Hva skjer hvis du legger til 8 på begge sider?' })
    })
  });
  assert.equal(god.kilde, 'verifisert_ai');
  assert.match(god.sporsmal, /legger til 8/);

  const prompt = byggVerifisertAIPrompt({
    oppgaveTekst: 'Løs 4(x-2) = 2x+6',
    elevsvar: '2x = -2',
    verifisertDiagnose: 'Fortegnsfeil ved flytting.',
    ferdighetId: 'likninger/1'
  });
  assert.match(prompt.system, /ALDRI røpe fasiten/);
  assert.match(prompt.bruker, /Fortegnsfeil ved flytting/);
});
