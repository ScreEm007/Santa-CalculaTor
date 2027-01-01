// JavaScript: ya9ra el boutons w y3ayet lel code C
const bytes = Uint8Array.from(atob(WASM), c => c.charCodeAt(0));
const C = new WebAssembly.Instance(new WebAssembly.Module(bytes)).exports;

const $ = id => document.getElementById(id);
let a = null, op = '', cur = '', fini = false;
const signe = { '÷': '/', '×': '*', '−': '-', '+': '+' };
const show = () => $('out').textContent = ((a === null ? '' : a + ' ' + op + ' ') + cur) || '0';

function resultat() {
  const s = signe[op].charCodeAt(0), b = Number(cur);
  if (C.erreur(s, b)) return null;
  return String(parseFloat(C.calcul(Number(a), s, b).toPrecision(12)));
}

function gift(texte) {
  $('box').classList.remove('opened');
  $('res').textContent = texte;
  $('box').showModal();
  setTimeout(() => $('box').classList.add('opened'), 1300);
}

function press(k) {
  if (k === 'C') { a = null; op = cur = ''; }
  else if (k === '⌫') { if (cur) cur = cur.slice(0, -1); else if (op) { cur = a; a = null; op = ''; } }
  else if (k in signe) {
    if (a !== null && cur) { const r = resultat(); if (r === null) return gift('Ma najmouch 3la 0'); a = r; cur = ''; }
    else if (cur) { a = cur; cur = ''; }
    if (a !== null) op = k;
  }
  else if (k === '=') {
    if (a === null || !cur) return;
    const r = resultat();
    a = null; op = '';
    cur = r === null ? '' : r;
    fini = true;
    gift(r === null ? 'Ma najmouch 3la 0' : r);
    return show();
  }
  else {
    if (fini) cur = '';
    if (k === '.') { if (!cur.includes('.')) cur = (cur || '0') + '.'; }
    else if (cur === '0') cur = String(Number(k));
    else cur += cur ? k : String(Number(k));
  }
  fini = false;
  show();
}

['C','⌫','÷','×','7','8','9','−','4','5','6','+','1','2','3','.','0','00','='].forEach(k => {
  const b = document.createElement('button');
  b.textContent = k;
  if ('C⌫÷×−+'.includes(k)) b.className = 'op';
  if (k === '=') b.className = 'eq';
  b.onclick = () => press(k);
  $('pad').appendChild(b);
});
$('ok').onclick = () => $('box').close();

for (let i = 0; i < 50; i++) {
  const f = document.createElement('div');
  f.className = 'flake';
  const t = 4 + Math.random() * 7;
  f.style.cssText = `left:${Math.random() * 100}vw;width:${t}px;height:${t}px;animation-duration:${6 + Math.random() * 8}s;animation-delay:-${Math.random() * 12}s`;
  document.body.appendChild(f);
}
