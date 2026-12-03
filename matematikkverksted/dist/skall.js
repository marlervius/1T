import { initTema } from './tema.js';
import { finnAktivSide, initGlobaltSok } from './sok.js';

const topp = document.querySelector('header.top');
const rootPrefix = topp?.dataset.root || '.';
const aktivtFag = document.documentElement.dataset.course || '1T';
const aktivSide = finnAktivSide(location.pathname);

initTema();
initGlobaltSok({ aktivtFag, aktivSide, rootPrefix });
