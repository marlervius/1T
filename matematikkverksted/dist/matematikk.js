export function escapeHtml(value) {
  const entities = {'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'};
  return String(value).replace(/[&<>"']/g, character => entities[character]);
}

function hentKatex() {
  return globalThis.window?.katex || globalThis.katex || null;
}

// Deler tekst i ren tekst og inline-matematikk ($...$).
// Bevarer vanlige dollartegn i valuta ($50, $10 og $20), unnsluppet \$ og regnearkreferanser ($B$1, =B2*$C$1).
export function delMatteTekst(text) {
  const str = String(text ?? '');
  const tokens = [];
  let buf = '';
  let i = 0;

  while (i < str.length) {
    if (str[i] === '\\' && str[i + 1] === '$') {
      buf += '$';
      i += 2;
      continue;
    }

    if (str[i] !== '$') {
      buf += str[i];
      i++;
      continue;
    }

    const neste = str[i + 1];
    if (!neste || neste === '$' || /\s/.test(neste)) {
      buf += '$';
      i++;
      continue;
    }

    let lukk = -1;
    for (let j = i + 1; j < str.length; j++) {
      if (str[j] === '\\' && str[j + 1] === '$') {
        j++;
        continue;
      }
      if (str[j] === '\n') break;
      if (str[j] === '$') {
        lukk = j;
        break;
      }
    }

    const harInnhold = lukk > i + 1;
    const avslutterRent = harInnhold && !/\s/.test(str[lukk - 1]);
    const etterLukk = lukk >= 0 ? (str[lukk + 1] || '') : '';
    const fulgtAvSiffer = /[0-9]/.test(etterLukk);

    if (harInnhold && avslutterRent && !fulgtAvSiffer) {
      if (buf) {
        tokens.push({ type: 'text', value: buf });
        buf = '';
      }
      tokens.push({ type: 'math', value: str.slice(i + 1, lukk) });
      i = lukk + 1;
    } else {
      buf += '$';
      i++;
    }
  }

  if (buf) {
    tokens.push({ type: 'text', value: buf });
  }
  return tokens;
}

export function harMatte(text) {
  return delMatteTekst(text).some(token => token.type === 'math');
}

// Content marks inline mathematical notation with dollar delimiters.
export function mathHtml(text, displayMode = false) {
  const katex = hentKatex();
  return delMatteTekst(text).map(token => {
    if (token.type !== 'math' || !katex) return escapeHtml(token.value);
    return katex.renderToString(token.value, {
      displayMode,
      output: 'htmlAndMathml',
      throwOnError: false,
      trust: false
    });
  }).join('');
}

export function texNumber(value) {
  return String(value).replaceAll(',', '{,}').replaceAll(/[\u00a0\u202f ]/g, '\\,');
}
