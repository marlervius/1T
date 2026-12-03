import assert from 'node:assert/strict';
import test from 'node:test';
import {vurder, statusFor, profilFor, anbefal, nesteKartlegging} from '../dist/motor.js';
import {ferdigheterA} from '../dist/oving-a.js';
import {ferdigheterB} from '../dist/oving-b.js';
import {grunnlag} from '../dist/grunnlag.js';

const sjekk = (type, svar, input) => vurder({type,svar}, input);
test('desimalkomma, fortegn, prioritet og eksakt brøkregning', () => {
  for (const [svar,input] of [[0.3,'0,1+0,2'],[1/3,'1/3'],[9,'(−3)²'],[-9,'−3²'],[0.25,'2⁻²'],[3,'6÷2'],[512,'2^3^2'],[1e6,'1 000 000'],[0,'10000000000000001-10000000000000001'],[0.001,'1e-3']]) {
    assert.equal(sjekk('tall',svar,input).riktig,true,input);
  }
  assert.equal(sjekk('tall',1,'1+1/100000000000000000000').riktig,false);
});
test('grenser, syntaks og udefinerte operasjoner', () => {
  for(const s of ['','0/0','1/(2-2)','0⁰','2^1,2','2 3','2^999999','2+','(3','1,2,3','alert(12)','1e999','∀','1234567890'.repeat(30)]){
    assert.equal(sjekk('tall',0,s).gyldig,false,s);
  }
  assert.equal(sjekk('tall',3,'1+1').gyldig,true);
});
test('en riktig verdi godtas og forkorting vises for en uforkortet brøk', () => {
  for (const [svar,input,fasit] of [
    [-3/2,'−9/6',String.raw`-\frac{3}{2}`],
    [-3/2,'9 ÷ −6',String.raw`-\frac{3}{2}`],
    [3,'9/3','3'],[0,'0/7','0']
  ]) {
    const check=sjekk('tall',svar,input);
    assert.equal(check.riktig,true);
    assert.match(check.melding,/Forkort brøken/);
    assert.ok(check.melding.includes('$'+fasit+'$'));
  }
  assert.doesNotMatch(sjekk('tall',-3/2,'−3/2').melding,/Forkort/);
  assert.doesNotMatch(sjekk('tall',-3/2,'−9/12').melding,/Riktig verdi/);
});
test('polynomlikhet, distribusjon, hull og domene', () => {
  for(const s of ['(x+1)(x-1)','x²−1','(2x^2-2)/2','x*x+2-3'])
    assert.equal(sjekk('polynom',[-1,0,1],s).riktig,true,s);
  assert.equal(sjekk('polynom',[2,1],'(x^2-4)/(x-2)').gyldig,false);
  assert.match(sjekk('polynom',[1],'x/x').melding,/definisjonsmengden/);
  assert.equal(sjekk('polynom',[1],'(x-1)^-1').gyldig,false);
  assert.equal(sjekk('polynom',[0,0,1],'x').riktig,false);
  assert.equal(sjekk('polynom',[0,0,0],'x-x').riktig,true);
});
test('mengder er uordnede, gjentakelser har ingen betydning', () => {
  for(const s of ['{4; -2; 4}','-2 og 4','x = 4 eller x = -2','{4, -2}'])
    assert.equal(sjekk('mengde',[-2,4],s).riktig,true,s);
  assert.equal(sjekk('mengde',[0.5,-0.25],'{1/2; -0,25}').riktig,true);
  assert.equal(sjekk('mengde',[0.5],'{0,5}').riktig,true);
  assert.equal(sjekk('mengde',[1,2],'{1; 2; 3}').riktig,false);
  assert.equal(sjekk('mengde',[],'∅').riktig,true);
  assert.equal(sjekk('mengde',[0],'{}').riktig,false);
});
test('intervaller, norske klammer, åpne og lukkede grenser', () => {
  const v={lo:-1,hi:2.5,lc:false,hc:true};
  for(const s of ['(-1; 2,5]',']-1; 5/2]','−1 < x ≤ 2,5','2,5>=x>−1','x∈⟨−1;2,5]'])
    assert.equal(sjekk('intervall',v,s).riktig,true,s);
  assert.equal(sjekk('intervall',v,'[-1;2,5]').riktig,false);
  assert.equal(sjekk('intervall',{lo:0,hi:Infinity,lc:true,hc:false},'x>=0').riktig,true);
  assert.equal(sjekk('intervall',{lo:-Infinity,hi:3,lc:false,hc:false},']-∞;3[').riktig,true);
  assert.equal(sjekk('intervall',v,'[-∞;3]').gyldig,false);
  assert.equal(sjekk('intervall',v,'3 < x < 1').gyldig,false);
});
test('spesifikk feiltilbakemelding på matematisk ekvivalente feilsvar', () => {
  const o={type:'polynom',svar:[9,6,1],feil:[{verdi:[9,0,1],tekst:'Hva skjer med kryssleddene?'}]};
  assert.deepEqual(vurder(o,'x*x+3²'),{riktig:false,gyldig:true,melding:'Hva skjer med kryssleddene?'});
  assert.equal(vurder({type:'valg',svar:'A',valg:['A','B']},'C').gyldig,false);
  assert.equal(vurder({type:'valg',svar:'A',valg:['A','B']},'B').gyldig,true);
});

const dag=86400000;
const opp=(variant,tid,nivaa=1,ekstra={})=>({id:'s',variant,tid,nivaa,riktig:true,hint:0,forsok:1,...ekstra});
test('nye varianter og senere selvstendig kontroll kreves', () => {
  const logg=[opp('A',100),opp('A',101)];
  assert.equal(statusFor('s',logg,200).trinn,1);
  logg.push(opp('B',200));
  assert.deepEqual(statusFor('s',logg,200),{navn:'På vei mot sikker mestring',trinn:2,forfalt:false,antall:3});
  logg.push(opp('C',dag+199));
  assert.equal(statusFor('s',logg,dag+200).forfalt,true);
  logg.push(opp('A',dag+201));
  assert.equal(statusFor('s',logg,dag+201).trinn,2);
  logg.push(opp('D',dag+202));
  assert.equal(statusFor('s',logg,dag+202).trinn,3);
  assert.equal(statusFor('s',logg,8*dag+202).forfalt,true);
  const vedlikehold=[...logg,opp('B',8*dag+202)];
  assert.equal(statusFor('s',vedlikehold,8*dag+202).forfalt,false);
  logg.push(opp('E',8*dag+202,1,{riktig:false}));
  assert.equal(statusFor('s',logg,8*dag+202).trinn,2);
  logg.push(opp('F',8*dag+203,1,{hint:1}));
  assert.equal(statusFor('s',logg,8*dag+203).trinn,1);
});
test('støtte og gjentatte forsøk teller som aktivitet, én fasit gir aldri mestring', () => {
  const logg=[opp('a',0,1,{hint:1}),opp('a',dag),opp('b',2*dag,1,{forsok:3}),opp('c',3*dag,0),opp('d',4*dag,0)];
  assert.equal(statusFor('s',logg,5*dag).trinn,1);
  assert.equal(statusFor('s',logg,5*dag).antall,5);
  assert.equal(statusFor('s',logg.reverse(),1).antall,1);
  const lest = opp('lest',10,1,{riktig:false,hint:3,forsok:0});
  assert.equal(statusFor('s',[lest],20).trinn,1);
  assert.equal(statusFor('s',[null,{},opp('q',90000)],100).trinn,0);
});
test('simulerte elever får hjelp, fri overstyring, fordypning og repetisjon', () => {
  const ferd=[{id:'grunnlag/1',kort:'Brøk',krav:[]},{id:'s',kort:'Rasjonale uttrykk',krav:['grunnlag/1']},{id:'n',kort:'Neste',krav:['s']}];
  assert.equal(anbefal(ferd,[],1).id,'s');
  const feil=[opp('A',1,1,{riktig:false})];
  assert.equal(anbefal(ferd,feil,2).id,'grunnlag/1');
  assert.equal(anbefal(ferd,feil,2).nivaa,0);
  assert.equal(anbefal(ferd,feil,2,'s').id,'s');
  assert.equal(anbefal(ferd,feil,2,'s').nivaa,0);
  const rep=[...feil,opp('B',2,0,{id:'grunnlag/1'}),opp('C',3,1,{id:'grunnlag/1'})];
  assert.equal(anbefal(ferd,rep,4).id,'s');
  assert.equal(anbefal(ferd,rep,4).nivaa,1);
  const annenFeil=[{...feil[0],feilKrav:'s'}];
  assert.equal(anbefal(ferd,annenFeil,2).id,'s');
  assert.equal(anbefal(ferd,[{...feil[0],feilKrav:'ukjent'}],2).id,'grunnlag/1');
  const dyktig=[opp('A',0),opp('B',100,2)];
  assert.equal(anbefal(ferd,dyktig,101,'s').nivaa,2);
  assert.equal(anbefal(ferd,dyktig,100+dag).id,'s');
  assert.equal(anbefal(ferd,dyktig,100+dag).nivaa,1);
  assert.equal(anbefal(ferd,dyktig,100+dag,'n').id,'n');
});

test('grafpropagering, rotårsaksdiagnose, gradvis nivåtilpasning og glemselsbasert repetisjonsprioritet', () => {
  const ferd = [
    { id: 'grunnlag/1', kort: 'Brøk', krav: [] },
    { id: 'grunnlag/2', kort: 'Parenteser', krav: ['grunnlag/1'] },
    { id: 's', kort: 'Rasjonale uttrykk', krav: ['grunnlag/1', 'grunnlag/2'] },
    { id: 'n', kort: 'Neste', krav: ['s'] }
  ];

  // 1. Implisitt mestring oppover i grafen: sterk elev som mestrer 's' dras ikke bakover til uprøvd grunnlag, men går frem til 'n'
  const sterkLogg = [opp('A', 100, 1), opp('B', 200, 2)];
  const fremover = anbefal(ferd, sterkLogg, 300);
  assert.equal(fremover.id, 'n');
  assert.equal(fremover.nivaa, 1);

  // 2. Gradvis ZPD-tilpasning: bom på nivå 2 (utfordring) i allerede konsolidert ferdighet senker til nivå 1 (ikke 0) og kaster ikke eleven ut til forkunnskap
  const utfordringsBom = [...sterkLogg, opp('C', 400, 2, { riktig: false })];
  const etterBom = anbefal(ferd, utfordringsBom, 500);
  assert.equal(etterBom.id, 's');
  assert.equal(etterBom.nivaa, 1);

  // 3. Selvkorrigering på 2. forsøk uten hint beholder ferdighet og nivå i stedet for å sende ned til støtte/forkunnskap
  const selvkorrigertLogg = [opp('A', 100, 1, { forsok: 2 })];
  const etterSelvkorr = anbefal(ferd, selvkorrigertLogg, 200);
  assert.equal(etterSelvkorr.id, 's');
  assert.equal(etterSelvkorr.nivaa, 1);

  // 4. Rotårsaksdiagnose velger forkunnskap med høyere historisk feiltrykk fremfor tilfeldig rekkefølge i krav-listen
  const medFeilhistorikk = [
    { id: 'n', variant: 'N1', tid: 10, nivaa: 1, riktig: false, hint: 0, forsok: 1, feilKrav: 'grunnlag/2' },
    { id: 's', variant: 'S1', tid: 20, nivaa: 1, riktig: false, hint: 1, forsok: 1 }
  ];
  assert.equal(anbefal(ferd, medFeilhistorikk, 30).id, 'grunnlag/2');

  // 5. Dypere rotsporing: dersom 'grunnlag/2' er valgt, men 'grunnlag/1' selv er prøvd og feilet hardt, spores det helt ned til roten 'grunnlag/1'
  const dypSvikt = [
    { id: 'grunnlag/1', variant: 'G1', tid: 5, nivaa: 0, riktig: false, hint: 2, forsok: 2 },
    ...medFeilhistorikk
  ];
  assert.equal(anbefal(ferd, dypSvikt, 30).id, 'grunnlag/1');

  // 6. Repetisjonsprioritet: ferdigheten med størst glemsel / tyngde prioriteres først
  const beggeForfalt = [
    { id: 'grunnlag/1', variant: 'G1', tid: 100, nivaa: 1, riktig: true, hint: 0, forsok: 1 },
    { id: 'grunnlag/1', variant: 'G2', tid: 200, nivaa: 1, riktig: true, hint: 0, forsok: 1 },
    { id: 'n', variant: 'N1', tid: 10 * dag, nivaa: 1, riktig: true, hint: 0, forsok: 1 },
    { id: 'n', variant: 'N2', tid: 10 * dag + 100, nivaa: 1, riktig: true, hint: 0, forsok: 1 }
  ];
  // Ved t = 12 * dag har 'grunnlag/1' ligget ubesvart i 12 døgn (lav gjenhenting + høy graf-tyngde), mens 'n' har ligget 2 døgn
  assert.ok(profilFor('grunnlag/1', beggeForfalt, 12 * dag).gjenhenting < profilFor('n', beggeForfalt, 12 * dag).gjenhenting);
  assert.equal(anbefal(ferd, beggeForfalt, 12 * dag).id, 'grunnlag/1');
});

test('automatisk feildiagnostikk i vurder() fanger fortegn, omvendt brøk, manglende ledd, røtter og intervallgrenser', () => {
  // Tall: fortegn, omvendt brøk, faktor 10/100, faktor 2 og avrundet brøk
  const fortegn = vurder({ type: 'tall', svar: -6 }, '6', true);
  assert.equal(fortegn.riktig, false);
  assert.match(fortegn.melding, /fortegnet er motsatt/i);
  assert.equal(fortegn.feilKrav, 'grunnlag/1');

  assert.match(vurder({ type: 'tall', svar: 1.5 }, '2/3').melding, /omvendte verdien/i);
  assert.match(vurder({ type: 'tall', svar: 0.25 }, '25').melding, /faktor på 10 eller 100/i);
  assert.match(vurder({ type: 'tall', svar: 14 }, '7').melding, /dobbelt så stort eller halvparten/i);
  assert.match(vurder({ type: 'tall', svar: 1 / 3 }, '0,33').melding, /eksakt brøk/i);

  // Forhåndsskrevne oppgave.feil går alltid foran automatisk diagnose
  assert.equal(
    vurder({ type: 'tall', svar: -6, feil: [{ verdi: 6, tekst: 'Egen melding' }] }, '6').melding,
    'Egen melding'
  );

  // Polynom: motsatt fortegn, manglende kryssledd, fortegn på enkeltledd og skalert uttrykk
  assert.match(vurder({ type: 'polynom', svar: [4, -4, 1] }, '-x^2 + 4x - 4').melding, /motsatt fortegn/i);
  assert.match(vurder({ type: 'polynom', svar: [9, 6, 1] }, 'x^2 + 9').melding, /x-leddet mangler/i);
  assert.match(vurder({ type: 'polynom', svar: [9, -6, 1] }, 'x^2 + 6x + 9').melding, /fortegnet foran x-leddet/i);
  assert.match(vurder({ type: 'polynom', svar: [-2, 1, 1] }, '2(x-1)(x+2)').melding, /ekstra tallfaktor/i);

  // Mengde: motsatte fortegn, delmengde (glemt rot) og overmengde (falsk rot)
  assert.match(vurder({ type: 'mengde', svar: [-2, 5] }, '{2; -5}').melding, /fortegnene er motsatte/i);
  assert.match(vurder({ type: 'mengde', svar: [0, 3] }, '{3}').melding, /flere løsninger/i);
  const falskRot = vurder({ type: 'mengde', svar: [-3] }, '{2; -3}', true);
  assert.match(falskRot.melding, /ikke passer/i);
  assert.equal(falskRot.feilKrav, 'grunnlag/3');

  // Intervall: åpne/lukkede grenser og snudd ulikhetstegn
  assert.match(
    vurder({ type: 'intervall', svar: { lo: -1, hi: 3, lc: true, hc: false } }, '[-1; 3]').melding,
    /Endepunktene er helt riktige/i
  );
  const snudd = vurder({ type: 'intervall', svar: { lo: -Infinity, hi: 4, lc: false, hc: true } }, 'x >= 4', true);
  assert.match(snudd.melding, /snu ulikhetstegnet/i);
  assert.equal(snudd.feilKrav, 'grunnlag/1');
});

test('adaptiv startkartlegging (nesteKartlegging / CAT) hopper oppover ved mestring og nedover ved svikt', () => {
  const graf = [
    { id: 'grunnlag/1', kort: 'Brøk', krav: [] },
    { id: 'grunnlag/2', kort: 'Parenteser', krav: ['grunnlag/1'] },
    { id: 'algebra/2', kort: 'Uttrykk', krav: ['grunnlag/2'] },
    { id: 'likninger/1', kort: 'Likninger', krav: ['grunnlag/1', 'algebra/2'] },
    { id: 'andregrad/1', kort: 'Andregrad', krav: ['likninger/1'] },
    { id: 'derivasjon/1', kort: 'Vekstfart', krav: ['algebra/2'] },
    { id: 'derivasjon/2', kort: 'Derivert', krav: ['derivasjon/1', 'andregrad/1'] }
  ];

  // Første spørsmål velges sentralt i grafen på ordinært nivå (nivå 1), ikke på bunnen (grunnlag)
  const forste = nesteKartlegging(graf, [], 5);
  assert.equal(forste.ferdig, false);
  assert.ok(!forste.id.startsWith('grunnlag/'));
  assert.equal(forste.nivaa, 1);

  // Sterk elev som svarer alt riktig løftes oppover til utfordringsnivå (nivå 2) og får et avansert startpunkt
  const sterkSvar = [];
  let steg = forste;
  while (!steg.ferdig) {
    sterkSvar.push({ id: steg.id, nivaa: steg.nivaa, riktig: true, skipped: false });
    steg = nesteKartlegging(graf, sterkSvar, 5);
  }
  assert.ok(sterkSvar.some(s => s.nivaa === 2), 'Sterk elev skal møte nivå 2 underveis i CAT');
  assert.equal(steg.nivaa, 2);

  // Elev som bommer/hopper over sendes nedover mot grunnlag på støttenivå (nivå 0)
  const svakSvar = [];
  let svakSteg = forste;
  while (!svakSteg.ferdig) {
    svakSvar.push({ id: svakSteg.id, nivaa: svakSteg.nivaa, riktig: false, skipped: false });
    svakSteg = nesteKartlegging(graf, svakSvar, 5);
  }
  assert.ok(svakSteg.id.startsWith('grunnlag/'));
  assert.equal(svakSteg.nivaa, 0);
});

test('nesteKartlegging og feilKrav oppfører seg presist på den ekte 28-noders 1T-grafen', () => {
  const basiskrav = {
    'algebra/1': ['grunnlag/1'],
    'algebra/2': ['grunnlag/2'],
    'likninger/1': ['grunnlag/1', 'grunnlag/2'],
    'funksjoner/1': ['grunnlag/4'],
    'funksjoner/2': ['grunnlag/3']
  };
  const ekteFerd = [...ferdigheterA, ...ferdigheterB, ...grunnlag].map(f => ({
    ...f,
    krav: [...new Set([...(basiskrav[f.id] || []), ...f.krav])]
  }));

  // 1. Første spørsmål i 1T-grafen er aldri en grunnlagsnode
  const start = nesteKartlegging(ekteFerd, [], 6);
  assert.equal(start.ferdig, false);
  assert.ok(!start.id.startsWith('grunnlag/'), `Forventet 1T-fagferdighet først, fikk ${start.id}`);
  assert.equal(start.nivaa, 1);

  // 2. Sterk elev (alt rett) møter nivå 2 underveis og anbefales nivå 2 på et viderekommende emne
  const sterkSvar = [];
  let sterkSteg = start;
  while (!sterkSteg.ferdig) {
    sterkSvar.push({ id: sterkSteg.id, nivaa: sterkSteg.nivaa, riktig: true, skipped: false });
    sterkSteg = nesteKartlegging(ekteFerd, sterkSvar, 6);
  }
  assert.ok(sterkSvar.some(s => s.nivaa === 2), 'Sterk elev skal møte utfordringsnivå (2) på ekte 1T-graf');
  assert.equal(sterkSteg.nivaa, 2);

  // 3. Svak elev (alt feil) sendes til rot-forkunnskapen grunnlag/1, ikke grunnlag/2 som krever grunnlag/1
  const svakSvar = [];
  let svakSteg = start;
  while (!svakSteg.ferdig) {
    svakSvar.push({ id: svakSteg.id, nivaa: svakSteg.nivaa, riktig: false, skipped: false });
    svakSteg = nesteKartlegging(ekteFerd, svakSvar, 6);
  }
  assert.equal(svakSteg.id, 'grunnlag/1');
  assert.equal(svakSteg.nivaa, 0);

  // 4. Allerede mestret grunnlag/1 avbryter ikke flyten ved én fortegnsglipp der oppgaven ble løst med hint
  const t0 = 10_000;
  const solidGrunnlagLogg = [
    { id: 'grunnlag/1', variant: 'G1', tid: t0, nivaa: 1, riktig: true, hint: 0, forsok: 1 },
    { id: 'grunnlag/1', variant: 'G2', tid: t0 + 1000, nivaa: 1, riktig: true, hint: 0, forsok: 1 },
    { id: 'funksjoner/1', variant: 'F1', tid: t0 + 2000, nivaa: 1, riktig: true, hint: 0, forsok: 1 },
    { id: 'funksjoner/1', variant: 'F2', tid: t0 + 3000, nivaa: 1, riktig: true, hint: 0, forsok: 1 },
    { id: 'derivasjon/1', variant: 'D1', tid: t0 + 4000, nivaa: 1, riktig: true, hint: 0, forsok: 1 },
    { id: 'derivasjon/1', variant: 'D2', tid: t0 + 5000, nivaa: 1, riktig: true, hint: 0, forsok: 1 },
    { id: 'algebra/1', variant: 'A1', tid: t0 + 6000, nivaa: 1, riktig: true, hint: 0, forsok: 1 },
    { id: 'algebra/1', variant: 'A2', tid: t0 + 7000, nivaa: 1, riktig: true, hint: 0, forsok: 1 },
    { id: 'derivasjon/2', variant: 'D2-1', tid: t0 + 8000, nivaa: 1, riktig: true, hint: 1, forsok: 2, feilKrav: 'grunnlag/1' }
  ];
  assert.equal(anbefal(ekteFerd, solidGrunnlagLogg, t0 + 9000).id, 'derivasjon/2');

  // Men hvis oppgaven forble uløst (riktig: false), rutes det fortsatt til feilKrav
  const ulostLogg = [
    ...solidGrunnlagLogg.slice(0, -1),
    { id: 'derivasjon/2', variant: 'D2-1', tid: t0 + 8000, nivaa: 1, riktig: false, hint: 2, forsok: 2, feilKrav: 'grunnlag/1' }
  ];
  assert.equal(anbefal(ekteFerd, ulostLogg, t0 + 9000).id, 'grunnlag/1');
});
