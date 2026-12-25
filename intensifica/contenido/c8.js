// Capítulo 8. No editar acá: se arma con fuentes/armar.sh
{
// ---------- Ayudas de Matemática 4 (cabecera.js; armar.sh la pone al comienzo de cada capítulo) ----------
// Escritura entre llaves en todo el capítulo: {[a/b]} fracción, {x^2}, {2^{x + 1}}, {a_n}, {a_{n + 1}}, {√(a)}. Dentro de las llaves, "1x" queda "x" y "+ -3", "− 3".
const formulaM4 = t => { const et = [], s = t.replace(/<\/?[a-z][^<>]*>/g, e => `\x04${et.push(e) - 1}\x05`); return armarM4(s).replace(/\x04(\d+)\x05/g, (_, i) => et[i]); };
const armarM4 = s => m(s.replace(/(?<![\d,.])\d{4,}/g, x => x.replace(/\B(?=(\d{3})+$)/g, '.')).replace(/-/g, '−').replace(/\+ −/g, '− ').replace(/− −/g, '+ ').replace(/(?<![\d,.])1(?=[a-zα](?![a-z]))/g, '')
  .replace(/[A-Za-zÁÉÍÓÚáéíóúñΔ]+/g, (w, i) => w.length > 2 || /^(cm|dm|mm|km|mL|no|kg|al|tg|si|de|en|pH|dB|mg|ln)$/.test(w) || /^[yo]$/.test(w) && / $/.test(s.slice(0, i)) && w === 'o' || (/^[mLgs]$/.test(w) && /\d $/.test(s.slice(0, i))) ? w : [...w].map(l => `\x01${l}\x02`).join(''))
  .replace(/</g, '&lt;').replace(/\^\{((?:[^{}]|\{[^{}]*\})*)\}/g, '<sup>$1\x03sup>').replace(/\^(\x01.\x02|\d+)/g, '<sup>$1\x03sup>').replace(/_\{([^}]*)\}/g, '<sub>$1\x03sub>').replace(/_(\x01.\x02|\d+)/g, '<sub>$1\x03sub>')
  .replace(/√\(((?:[^()]|\([^()]*\))*)\)/g, (_, a) => raiz(a)).replace(/<\/span>/g, '\x03span>').replace(/(−?)\[([^\[\]/]*)\/([^\[\]/]*)\]/g, (_, g, a, b) => junto(g, fr(a, b)))
  .replace(/\(([^()|]*)\|([^()|]*)\)/g, (_, a, b) => combinatorio(a, b)).replace(/\x03/g, '</').replace(/(−?)\[([^\[\]/]*)\/([^\[\]/]*)\]/g, (_, g, a, b) => junto(g, fr(a, b))).replace(/\x01/g, '<i>').replace(/\x02/g, '</i>'));
// Número combinatorio: {(7|2)} se escribe 7 sobre 2 entre paréntesis; comb lo calcula
const par = c => `<span style="display:inline-block;transform:scaleY(1.9)">${c}\x03span>`;
const combinatorio = (a, b) => `<span style="white-space:nowrap" aria-label="${a.replace(/[\x01\x02]/g, '')} sobre ${b.replace(/[\x01\x02]/g, '')}">${par('(')}<span style="display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.1;margin:0 2px"><span>${a}\x03span><span>${b}\x03span>\x03span>${par(')')}\x03span>`;
const comb = (a, b) => { let r = 1; for (let i = 1; i <= b; i++) r = r * (a - b + i) / i; return Math.round(r); };
const junto = (g, f) => g ? `<span style="white-space:nowrap">${g}${f}\x03span>` : f; // el signo no se separa de la fracción
const matM4 = s => s.replace(/\{((?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*)\}/g, (_, a) => formulaM4(a));
const conMat = o => typeof o === 'string' ? matM4(o) : Array.isArray(o) ? o.map(conMat) : o && typeof o === 'object'
  ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, k === 'make' ? (...a) => conMat(v(...a)) : k === 'id' || k === 'videos' || k === 'mapa' || k === 'antes' ? v : conMat(v)])) : o;
// En el resumen, lo que el motor no sabe escribir (combinatorios y tangente) se arma acá
const resumenM4 = o => typeof o === 'string' ? o.replace(/\{(?:[^{}]|\{[^{}]*\})*\}/g, f => /\||\btg\b/.test(f) ? matM4(f) : f) : Array.isArray(o) ? o.map(resumenM4) : Object.fromEntries(Object.entries(o).map(([k, v]) => [k, resumenM4(v)]));
const media = l => l.reduce((a, b) => a + b, 0) / l.length, varianza = l => media(l.map(v => (v - media(l)) ** 2));
// Número redondeado
const red = (v, d = 2) => +(Math.round(v * 10 ** d + (v < 0 ? -1e-7 : 1e-7)) / 10 ** d).toFixed(d) + 0;
// Los errores previstos solo valen si no coinciden con la respuesta
const errs = (r, ...l) => l.filter(([v], i) => v !== r && Number.isFinite(v) && l.findIndex(z => z[0] === v) === i);
// Polinomio desde sus coeficientes, del mayor grado al menor; factor de una raíz; valor en una entrada
const pol = (cs, v = 'x') => cs.map((c, i) => [c, cs.length - 1 - i]).filter(([c]) => c).map(([c, g]) => g ? `${n(c)}${v}${g > 1 ? '^' + g : ''}` : n(c)).join(' + ') || '0';
const fac = (r, v = 'x') => r ? `(${v} ${r < 0 ? '+' : '−'} ${n(Math.abs(r))})` : v;
const val = (cs, x) => cs.reduce((a, c) => a * x + c, 0);
const por = (p, q) => { const r = Array(p.length + q.length - 1).fill(0); p.forEach((a, i) => q.forEach((b, j) => r[i + j] += a * b)); return r; };
// Ejes con los cuatro cuadrantes. x, y: [desde, hasta, paso de los números]; fun: [función, clase, desde, hasta]; asin: { v: [], h: [] }; pts: [x, y, rótulo, dx, dy, hueco]; textos: [x, y, texto]
function graf({ x: [a, b, px = 1], y: [c, d, py = 1], fun = [], asin = {}, pts = [], segs = [], textos = [], alto = 210, rot = '', nx = 'x', ny = 'y' }) {
  const W = 340, izq = a > -(b - a) * .06 ? 40 : 14, X = v => izq + (v - a) * (W - 22 - izq) / (b - a), Y = v => alto + 6 - (v - c) * (alto - 14) / (d - c), r = v => v.toFixed(1), x0 = X(Math.max(a, Math.min(0, b))), y0 = Y(Math.max(c, Math.min(0, d)));
  let s = '';
  for (let v = Math.ceil(a / px) * px; v <= b + 1e-9; v += px) s += L(r(X(v)), r(Y(c)), r(X(v)), r(Y(d)), 'cua');
  for (let v = Math.ceil(c / py) * py; v <= d + 1e-9; v += py) s += L(r(X(a)), r(Y(v)), r(X(b)), r(Y(v)), 'cua');
  s += `<line x1="${r(X(a) - 4)}" y1="${r(y0)}" x2="${W - 10}" y2="${r(y0)}" ${PUNTA}/><line x1="${r(x0)}" y1="${r(Y(c) + 4)}" x2="${r(x0)}" y2="3" ${PUNTA}/>`;
  (asin.v || []).forEach(v => s += L(r(X(v)), r(Y(c)), r(X(v)), r(Y(d)), 'eje')); (asin.h || []).forEach(v => s += L(r(X(a)), r(Y(v)), r(X(b)), r(Y(v)), 'eje'));
  fun.forEach(([f, cl = 'gr', u = a, w = b]) => {
    let tr = []; const cerrar = () => { if (tr.length > 1) s += `<polyline class="nada ${cl}" points="${tr.join(' ')}"/>`; tr = []; };
    for (let i = 0; i <= 240; i++) { const t = u + (w - u) * i / 240, v = f(t); if (Number.isFinite(v) && v >= c - 1e-9 && v <= d + 1e-9) tr.push(r(X(t)) + ',' + r(Y(v))); else cerrar(); } cerrar();
  });
  segs.forEach(([u, v, w, z, cl = 'eje']) => s += L(r(X(u)), r(Y(v)), r(X(w)), r(Y(z)), cl));
  for (let v = Math.ceil(a / px) * px; v <= b + 1e-9; v += px) if (Math.abs(v) > 1e-9) s += T(r(X(v)), r(y0 + 15), n(v));
  for (let v = Math.ceil(c / py) * py; v <= d + 1e-9; v += py) if (Math.abs(v) > 1e-9) s += T(r(x0 - 5), r(Y(v) + 4), n(v), 'der');
  s += T(W - 8, r(y0 - 7), nx, 'der') + T(r(x0 + 8), 11, ny, 'izq');
  pts.forEach(([u, v, t, dx = 8, dy = -7, hueco]) => s += C(r(X(u)), r(Y(v)), 4.2, hueco ? 'b' : 'n') + (t ? T(r(X(u) + dx), r(Y(v) + dy), t, 'f ' + (dx < 0 ? 'der' : 'izq')) : ''));
  textos.forEach(([u, v, t]) => s += T(r(X(u)), r(Y(v)), t, 'f'));
  return svg(W, alto + 24, s, rot);
}

// Seno, coseno y tangente en grados, y ángulo entre 0 y 180 desde el coseno
const sen = g => Math.sin(g * Math.PI / 180), cosg = g => Math.cos(g * Math.PI / 180), tang = g => Math.tan(g * Math.PI / 180), arcos = v => Math.acos(v) * 180 / Math.PI, arsen = v => Math.asin(v) * 180 / Math.PI, artan = v => Math.atan(v) * 180 / Math.PI;
// Valores exactos: seno de un múltiplo de 30 o de 45, escrito con raíz
const exacto = g => { const v = sen(g), s = v < -1e-9 ? '−' : '', q = Math.round(Math.abs(v) * 1000); return s + { 0: '0', 500: '[1/2]', 707: '[√(2)/2]', 866: '[√(3)/2]', 1000: '1' }[q]; };
const exactoCos = g => exacto(90 - g);
// Circunferencia de radio 1. pts: [grados, rótulo, clase]; radios y proyecciones a pedido
function circ({ pts = [], segs = [], textos = [], arcos: ar = [], rot = '', r = 78 }) {
  const cx = 150, cy = r + 30, X = v => (cx + r * v).toFixed(1), Y = v => (cy - r * v).toFixed(1);
  let s = `<line x1="${cx - r - 22}" y1="${cy}" x2="${cx + r + 26}" y2="${cy}" ${PUNTA}/><line x1="${cx}" y1="${cy + r + 18}" x2="${cx}" y2="${cy - r - 24}" ${PUNTA}/>` + C(cx, cy, r, 'nada');
  segs.forEach(([a, b, c, d, k = 'eje']) => s += L(X(a), Y(b), X(c), Y(d), k));
  ar.forEach(([g, t, ra = .3]) => { s += `<path class="nada gr" d="M${X(ra)} ${cy}A${r * ra} ${r * ra} 0 ${Math.abs(g) > 180 ? 1 : 0} ${g > 0 ? 0 : 1} ${X(ra * cosg(g))} ${Y(ra * sen(g))}"/>`; if (t) s += T(X((ra + .2) * cosg(g / 2)), (+Y((ra + .2) * sen(g / 2)) + 4).toFixed(1), t, 'f'); });
  pts.forEach(([g, t, radio]) => { if (radio) s += L(cx, cy, X(cosg(g)), Y(sen(g)), ''); s += C(X(cosg(g)), Y(sen(g)), 4.2, 'n'); if (t) s += T(X(1.12 * cosg(g)), (+Y(1.12 * sen(g)) + 4).toFixed(1), t, 'f ' + (cosg(g) < -.2 ? 'der' : cosg(g) > .2 ? 'izq' : '')); });
  textos.forEach(([a, b, t]) => s += T(X(a), Y(b), t, 'f'));
  return svg(300, 2 * r + 60, s, rot);
}
// Triángulo ABC con el ángulo A abajo a la izquierda. b = AC, c = AB, ángulo A en grados; rótulos de lados y ángulos
const trian = (A, b, c, { la = 'a', lb = 'b', lc = 'c', aA = '', aB = '', aC = '', alto = false, rot = '' } = {}) => {
  const w = b * cosg(A), h = b * sen(A), izq = Math.min(0, w), anc = Math.max(c, w) - izq, k = Math.min(240 / anc, 130 / h), X = v => +(50 + (v - izq) * k).toFixed(1), Y = v => +(24 + (h - v) * k).toFixed(1), y0 = Y(0);
  const a = [X(0), y0], q = [X(c), y0], t = [X(w), Y(h)];
  const s = P([a, q, t], 'cl') + (alto ? L(t[0], t[1], t[0], y0, 'eje') : '') + (alto ? recto(t[0], y0) : '') + T(a[0] - 12, y0 + 5, 'A', 'f') + T(q[0] + 12, y0 + 5, 'B', 'f') + T(t[0], t[1] - 8, 'C', 'f')
    + T((a[0] + q[0]) / 2, y0 + 18, lc) + T((a[0] + t[0]) / 2 - (w < 0 ? 12 : 8), (a[1] + t[1]) / 2 + (w < 0 ? 12 : -4), lb, 'der') + T((q[0] + t[0]) / 2 + 8, (q[1] + t[1]) / 2 - 4, la, 'izq')
    + (aA ? T(a[0] + 26, y0 - 7, aA, 'izq') : '') + (aB ? T(q[0] - 26, y0 - 7, aB, 'der') : '') + (aC ? T(t[0], t[1] + 32, aC) : '');
  return svg(340, y0 + 28, s, rot);
};
const lado3 = (a, b, g) => Math.sqrt(a * a + b * b - 2 * a * b * cosg(g)), angulo3 = (a, b, c) => arcos((a * a + b * b - c * c) / (2 * a * b));
CAPS[8] = conMat({
  num: 8, titulo: 'Teoremas del seno y del coseno: resolución de triángulos', corto: 'teoremas del seno y del coseno',
  mapa: [['seno'], ['coseno'], ['angulos', 'elegir'], ['medir']],
  fuera: 'Quedan afuera el área con el radio (sección 1, página 107) y el error de las mediciones (sección 4, páginas 114 y 115): si entran, estudialos del libro.',
  previo: 'Este capítulo usa seno y coseno de <a href="#7/simetrias">ángulos obtusos</a> (capítulo 7) y triángulos rectángulos, de Matemática 3.',
  pregunta: '¿qué ancho tiene el río?',

  temas: [
    {
      id: 'seno', t: 'El teorema del seno', sec: 'Sección 1', pag: '106 a 108', antes: [],
      meta: 'Encontrar un lado con dos ángulos y otro lado.',
      esencial: [
        ['Cada lado lleva la letra del ángulo de enfrente.', 'El lado {a} es el opuesto al ángulo {A}.'],
        ['{[a/sen A] = [b/sen B] = [c/sen C]}', 'Vale en cualquier triángulo.'],
        ['Hace falta una pareja: un lado y su ángulo opuesto.', 'Y un dato más.'],
        ['Los tres ángulos suman 180°.', 'Con dos, tenés el tercero.'],
        ['El cociente es el diámetro de la circunferencia que pasa por los tres vértices.', '']
      ],
      fig: () => trian(50, 6, 8, { la: 'a', lb: 'b', lc: 'c', alto: true, rot: 'Triángulo ABC con el lado a opuesto al ángulo A, el b opuesto a B, el c opuesto a C, y la altura desde C' }),
      ejemplo: {
        t: 'En un triángulo, {A = 40°}, {B = 80°} y {a = 9} cm. ¿Cuánto miden {b} y {c}?',
        pasos: [['{[9/sen 40°] = [b/sen 80°]}', 'La pareja es {a} con {A}.'], ['{b = [9 · sen 80°/sen 40°]} ≈ 13,8', 'Multiplicamos por {sen 80°}.'], ['{C = 180° − 40° − 80° = 60°}', 'Los tres suman 180°.'], ['{c = [9 · sen 60°/sen 40°]} ≈ 12,1', 'Con la misma pareja.']],
        fin: 'Al mayor ángulo se opone el mayor lado.'
      },
      cuidado: 'Los lados no son proporcionales a los ángulos, sino a sus senos. Un ángulo del doble no tiene enfrente un lado del doble.',
      videos: [['una-altura-dos-cuentas', 'Una altura, dos cuentas'], ['seno-y-diametro', '¿Cuánto vale ese cociente?']],
      ej: [
        { tipo: 'num', ini: [40, 75], rnd: () => [azar(6, 14) * 5, azar(5, 17) * 5 + 1], make: (a, b) => ({
          q: `Dos ángulos de un triángulo miden ${a}° y ${b}°. ¿Cuánto mide el tercero?`, r: 180 - a - b, u: '°', pistas: ['¿Cuánto suman los tres?', `Los dos juntos suman ${a + b}°.`], err: errs(180 - a - b, [a + b, 'Esa es la suma de los dos.'], [360 - a - b, 'En un triángulo suman 180°.']), por: `{180 − ${a} − ${b} = ${180 - a - b}}.` }) },
        { tipo: 'num', ini: [15, 35, 70], rnd: () => { const A = azar(6, 13) * 5 + 2, B = azar(5, 15) * 5 + 1; return A + B < 165 && A !== B ? [azar(6, 25), A, B] : [15, 35, 70]; }, make: (a, A, B) => { const r = red(a * sen(B) / sen(A), 1); return {
          q: `En un triángulo, {A = ${A}°}, {B = ${B}°} y {a = ${a}} cm. ¿Cuánto mide {b}? Con un decimal.`, r, u: 'cm', pistas: ['¿Cuál es la pareja de lado y ángulo opuesto?', `{[${a}/sen ${A}°] = [b/sen ${B}°]}.`], err: errs(r, [red(a * sen(A) / sen(B), 1), 'Dividiste al revés: revisá quién es opuesto a quién.'], [red(a * B / A, 1), 'Los lados no son proporcionales a los ángulos. Usá los senos.']), por: `{[${a} · sen ${B}°/sen ${A}°]} ≈ ${n(r)}.` }; } },
        { tipo: 'num', ini: [10, 30], rnd: () => [azar(3, 20), elegir(30, 150)], make: (a, A) => ({
          q: `Un lado mide ${a} cm y su ángulo opuesto, ${A}°. ¿Cuánto mide el radio de la circunferencia que pasa por los tres vértices?`, r: a, u: 'cm', pistas: ['El cociente entre el lado y el seno es el diámetro.', `{sen ${A}° = 0,5}.`], err: errs(a, [2 * a, 'Ese es el diámetro.'], [a / 2, `{${a} : 0,5} no es la mitad de ${a}.`]), por: `{[${a}/0,5] = ${2 * a}} es el diámetro. El radio es ${a}.` }) },
        { tipo: 'op', ini: [38, 64], rnd: () => { const A = azar(25, 50), B = A + azar(8, 25); return [A, B]; }, make: (A, B) => { const C = 180 - A - B, mayor = C > B ? 2 : 1; return {
          q: `En un triángulo, {A = ${A}°} y {B = ${B}°}. ¿Cuál es el lado más largo?`, ok: mayor, ops: ['{a}', '{b}', '{c}'], pistas: ['Calculá el tercer ángulo.', 'El lado mayor está enfrente del ángulo mayor.'], err: [0, 1, 2].filter(z => z !== mayor).map(z => [z, `Es opuesto a ${n([A, B, C][z])}°, que no es el mayor.`]), por: `{C = ${C}°}. El mayor ángulo es {${'ABC'[mayor]}}.` }; } },
        { tipo: 'txt', q: 'Alguien dice: "Si un ángulo mide 30° y otro 60°, el lado opuesto al segundo es el doble". ¿Es cierto?', modelo: 'No. Los lados son proporcionales a los senos, no a los ángulos. sen 30° = 0,5 y sen 60° ≈ 0,87: el segundo lado es unas 1,7 veces el primero.', mirar: ['Usa los senos.', 'Compara con números.'] }
      ]
    },
    {
      id: 'coseno', t: 'El teorema del coseno', sec: 'Sección 2', pag: '108 a 110', antes: ['seno'],
      meta: 'Encontrar el tercer lado con dos lados y el ángulo que forman.',
      esencial: [
        ['{c^2 = a^2 + b^2 − 2ab cos C}', '{C} es el ángulo entre {a} y {b}; {c} es el lado de enfrente.'],
        ['Si {C} es recto, queda Pitágoras.', '{cos 90° = 0}.'],
        ['Si {C} es agudo, {c} es más corto que en Pitágoras.', ''],
        ['Si {C} es obtuso, es más largo.', 'El coseno es negativo y el último término suma.'],
        ['Al final, sacá la raíz.', '']
      ],
      fig: () => trian(120, 5, 8, { la: '?', lb: '5', lc: '8', aA: '120°', rot: 'Triángulo con lados de 5 y 8 que forman un ángulo de 120°' }),
      ejemplo: {
        t: 'Dos lados miden 5 y 8 cm y forman 120°. ¿Cuánto mide el tercero?',
        pasos: [['{x^2 = 5^2 + 8^2 − 2 · 5 · 8 · cos 120°}', '{x} es el lado opuesto al ángulo de 120°.'], ['{x^2 = 25 + 64 − 80 · (−0,5)}', '{cos 120° = −0,5}.'], ['{x^2 = 89 + 40 = 129}', 'Menos por menos: suma.'], ['{x = √(129)} ≈ 11,4', 'Más largo que en Pitágoras: el ángulo es obtuso.']]
      },
      cuidado: '{25 + 64 − 80 · cos C} no es {9 · cos C}. Primero se multiplica 80 por el coseno.',
      videos: [['pitagoras-y-rectangulos', 'Pitágoras, menos dos rectángulos']],
      ej: [
        { tipo: 'num', ini: [3, 8, 60], rnd: () => elegir([3, 8, 60], [5, 8, 60], [7, 15, 60], [3, 5, 120], [7, 8, 120], [5, 21, 60], [8, 15, 60], [5, 16, 120]).slice(), make: (a, b, g) => { const r = red(lado3(a, b, g), 1); return {
          q: `Dos lados miden ${a} y ${b} cm y forman ${g}°. ¿Cuánto mide el tercero?`, r, u: 'cm', pistas: ['Conocés dos lados y el ángulo que forman.', `{x^2 = ${a}^2 + ${b}^2 − 2 · ${a} · ${b} · ${p(g === 60 ? .5 : -.5)}}.`], err: errs(r, [r * r, 'Falta sacar la raíz.'], [red(lado3(a, b, 180 - g), 1), 'Revisá el signo del último término.'], [red(Math.sqrt(a * a + b * b), 1), 'Eso es Pitágoras: vale solo con 90°.']), por: `{x^2 = ${a * a} + ${b * b} ${g === 60 ? '−' : '+'} ${a * b} = ${r * r}}.` }; } },
        { tipo: 'num', ini: [12, 9, 35], rnd: () => [azar(5, 16), azar(5, 16), elegir(25, 35, 48, 55, 72, 100, 115, 130)], make: (a, b, g) => { const r = red(lado3(a, b, g), 1); return {
          q: `En un triángulo, {a = ${a}} cm, {b = ${b}} cm y {C = ${g}°}. ¿Cuánto mide {c}? Con un decimal.`, r, u: 'cm', pistas: ['Usá el teorema del coseno.', `{2 · ${a} · ${b} = ${2 * a * b}}. Multiplicalo por {cos ${g}°} antes de restar.`], err: errs(r, [red(Math.sqrt(Math.abs((a * a + b * b - 2 * a * b) * cosg(g))), 1), 'Primero se multiplica por el coseno y después se resta.'], [red(Math.sqrt(a * a + b * b), 1), 'Falta el último término.'], [red(r * r, 1), 'Falta sacar la raíz.']), por: `{c^2 = ${a * a} + ${b * b} − ${2 * a * b} · cos ${g}°}.` }; } },
        { tipo: 'op', ini: [6, 8], rnd: () => elegir([6, 8], [5, 12], [8, 15], [9, 12]).slice(), make: (a, b) => { const h = Math.sqrt(a * a + b * b); return {
          q: `Dos lados miden ${a} y ${b} y forman 110°. ¿Cómo es el tercero?`, ok: 2, ops: [`Menor que ${h}`, `Igual a ${h}`, `Mayor que ${h}`], pistas: ['¿Cuánto mediría con 90°?', 'Al abrir el ángulo, ¿el tercer lado crece o decrece?'], err: [[0, 'Eso pasa con un ángulo agudo.'], [1, 'Eso pasa con 90°.']], por: `Con 90° mide ${h}. Con 110° se resta un número negativo.` }; } },
        { tipo: 'num', ini: [6, 10, 60], rnd: () => [azar(4, 12), azar(4, 12), 60], make: (a, b) => { const r = red(lado3(a, b, 120), 1); return {
          q: `Un paralelogramo tiene lados de ${a} y ${b} cm y un ángulo de 60°. ¿Cuánto mide su diagonal más larga? Con un decimal.`, r, u: 'cm', pistas: ['Los ángulos vecinos suman 180°.', 'La diagonal más larga está enfrente del ángulo de 120°.'], err: errs(r, [red(lado3(a, b, 60), 1), 'Esa es la diagonal más corta.'], [a + b, 'Tiene que ser menor que la suma de los lados.']), por: `{d^2 = ${a * a} + ${b * b} + ${a * b} = ${a * a + b * b + a * b}}.` }; } },
        { tipo: 'txt', q: '¿Por qué el teorema de Pitágoras es un caso particular del teorema del coseno?', modelo: 'Porque si el ángulo mide 90°, su coseno es 0 y el término 2ab cos C desaparece. Queda c² = a² + b², que es Pitágoras.', mirar: ['Usa cos 90° = 0.'] }
      ]
    },
    {
      id: 'angulos', t: 'Cálculo de los ángulos a partir de los lados', sec: 'Sección 2.2', pag: '110 y 111', antes: ['coseno'],
      meta: 'Calcular un ángulo con los tres lados.',
      esencial: [
        ['Con tres lados, despejá el coseno.', '{cos C = [a^2 + b^2 − c^2/2ab]}'],
        ['El lado que se resta es el opuesto al ángulo buscado.', ''],
        ['Coseno negativo: ángulo obtuso.', 'Coseno 0: recto. Positivo: agudo.'],
        ['Entre 0° y 180°, cada coseno corresponde a un solo ángulo.', 'No hay dudas.'],
        ['Para saber cómo es el triángulo, mirá el lado mayor.', 'Compará su cuadrado con la suma de los otros dos.']
      ],
      ejemplo: {
        t: 'Un triángulo tiene lados de 4, 5 y 8 cm. ¿Cuánto mide su ángulo mayor?',
        pasos: [['{64 = 16 + 25 − 2 · 4 · 5 · cos C}', 'El ángulo mayor está enfrente del 8.'], ['{40 · cos C = 41 − 64}', 'Pasamos de miembro.'], ['{cos C = −0,575}', 'Dividimos por 40.'], ['{C} ≈ 125,1°', 'Es obtuso.']]
      },
      cuidado: 'Tres medidas forman un triángulo solo si la mayor es menor que la suma de las otras dos. Si no, el coseno da un número imposible.',
      videos: [['abrir-el-angulo', 'Tres lados deciden el ángulo']],
      ej: [
        { tipo: 'op', ini: [6, 9, 11], rnd: () => elegir([6, 9, 11], [5, 7, 9], [4, 7, 8], [9, 12, 15], [8, 15, 17], [4, 5, 7], [5, 8, 11], [7, 8, 9]).slice(), make: (a, b, c) => { const d = a * a + b * b - c * c, ok = d > 0 ? 0 : d ? 2 : 1; return {
          q: `Los lados miden ${a}, ${b} y ${c} cm. ¿Cómo es el triángulo?`, ok, ops: ['Acutángulo', 'Rectángulo', 'Obtusángulo'], pistas: ['Compará el cuadrado del mayor con la suma de los otros dos cuadrados.', `{${a}^2 + ${b}^2 = ${a * a + b * b}} y {${c}^2 = ${c * c}}.`], err: [0, 1, 2].filter(z => z !== ok).map(z => [z, ['Para eso, el cuadrado del mayor tiene que ser menor que la suma.', 'Para eso tienen que ser iguales.', 'Para eso, el cuadrado del mayor tiene que ser mayor que la suma.'][z]]), por: `${c * c} es ${ok === 1 ? 'igual a' : ok ? 'mayor que' : 'menor que'} ${a * a + b * b}.` }; } },
        { tipo: 'num', ini: [5, 8, 7], rnd: () => elegir([5, 8, 7, 60], [3, 8, 7, 60], [3, 5, 7, 120], [7, 8, 13, 120], [7, 15, 13, 60], [5, 16, 19, 120], [8, 15, 13, 60]).slice(0, 3), make: (a, b, c) => { const g = Math.round(angulo3(a, b, c)); return {
          q: `Los lados miden ${a}, ${b} y ${c} cm. ¿Cuánto mide el ángulo opuesto al de ${c}?`, r: g, u: '°', pistas: [`{${c}^2 = ${a}^2 + ${b}^2 − 2 · ${a} · ${b} · cos C}.`, `{cos C = [${a * a + b * b - c * c}/${2 * a * b}]}.`], err: errs(g, [180 - g, 'Revisá el signo del coseno.'], [g === 60 ? .5 : -.5, 'Ese es el coseno. Falta el ángulo.']), por: `{cos C = ${n((a * a + b * b - c * c) / (2 * a * b))}}.` }; } },
        { tipo: 'num', ini: [7, 9, 12], rnd: () => { const a = azar(5, 10), b = azar(5, 12); return [a, b, azar(Math.max(a, b) + 1, a + b - 2)]; }, make: (a, b, c) => { const r = red(angulo3(a, b, c), 1); return {
          q: `Los lados miden ${a}, ${b} y ${c} cm. ¿Cuánto mide el ángulo mayor? Con un decimal.`, r, u: '°', pistas: ['El ángulo mayor está enfrente del lado mayor.', `{cos C = [${a * a} + ${b * b} − ${c * c}/${2 * a * b}]}.`], err: errs(r, [red(180 - r, 1), 'Revisá el signo del coseno.'], [red(angulo3(a, c, b), 1), `Ese es opuesto al lado de ${b}.`], [red(angulo3(b, c, a), 1), `Ese es opuesto al lado de ${a}.`]), por: `{cos C = [${a * a + b * b - c * c}/${2 * a * b}]}.` }; } },
        { tipo: 'op', ini: [4, 5], rnd: () => [azar(3, 8), azar(3, 8)], make: (a, b) => ({
          q: `Al buscar un ángulo con lados ${a}, ${b} y ${a + b + 2}, el coseno da menor que −1. ¿Qué quiere decir?`, ok: 1, ops: ['El ángulo es obtuso', 'No existe ese triángulo', 'El ángulo mide 180°'], pistas: ['¿Entre qué números está el coseno?', `Compará ${a + b + 2} con {${a} + ${b}}.`], err: [[0, 'Un ángulo obtuso tiene coseno entre −1 y 0.'], [2, 'El coseno de 180° es −1, no menor.']], por: `${a + b + 2} es mayor que {${a} + ${b} = ${a + b}}: los otros dos lados no llegan a juntarse.` }) },
        { tipo: 'txt', q: '¿Cómo podés saber si un triángulo de lados 6, 10 y 13 es obtusángulo sin calcular ningún ángulo?', modelo: 'Se compara el cuadrado del lado mayor con la suma de los otros dos: 169 es mayor que 36 + 100 = 136. Entonces el coseno del ángulo opuesto a 13 es negativo y ese ángulo es obtuso.', mirar: ['Usa el lado mayor.', 'Compara cuadrados.'] }
      ]
    },
    {
      id: 'elegir', t: 'Resolución de triángulos: qué teorema usar', sec: 'Sección 3', pag: '111 a 113', antes: ['coseno'],
      meta: 'Elegir el teorema según los datos y reconocer el caso con dos triángulos.',
      esencial: [
        ['¿Conocés un lado y su ángulo opuesto? Teorema del seno.', ''],
        ['¿Dos lados y el ángulo que forman, o los tres lados? Coseno.', ''],
        ['Con dos lados y el ángulo opuesto a uno, puede haber dos triángulos.', 'Un seno menor que 1 corresponde a un ángulo agudo y a uno obtuso.'],
        ['Probá los dos candidatos: {B} y {180° − B}.', 'Sirven los que, sumados al ángulo dado, dan menos de 180°.'],
        ['Si el seno da mayor que 1, no hay triángulo.', 'El lado no llega.']
      ],
      fig: () => { const A = 35, b = 9, a = 6, k = 24, h = b * sen(A), w = b * cosg(A), d = Math.sqrt(a * a - h * h), X = v => +(30 + v * k).toFixed(1), Y = v => +(24 + (h - v) * k).toFixed(1); return svg(340, Y(0) + 26, L(X(0), Y(0), 325, Y(0)) + L(X(0), Y(0), X(w), Y(h)) + L(X(w), Y(h), X(w - d), Y(0), 'gr') + L(X(w), Y(h), X(w + d), Y(0), 'gr') + T(18, Y(0) + 5, 'A', 'f') + T(X(w), 16, 'C', 'f') + T(X(w - d), Y(0) + 18, 'B₁', 'f') + T(X(w + d), Y(0) + 18, 'B₂', 'f') + T(X(w / 2) - 6, Y(h / 2) - 6, 'b', 'der') + T(X(w - d / 2) + 9, Y(h / 2) + 14, 'a', 'izq') + T(X(w + d / 2) + 7, Y(h / 2), 'a', 'izq'), 'Con el mismo ángulo A y los mismos lados a y b se forman dos triángulos'); },
      ejemplo: {
        t: '{A = 30°}, {b = 10} cm y {a = 7} cm. ¿Cuántos triángulos hay?',
        pasos: [['{[7/sen 30°] = [10/sen B]}', 'La pareja es {a} con {A}: teorema del seno.'], ['{sen B = [10 · 0,5/7]} ≈ 0,714', 'Es menor que 1.'], ['{B} ≈ 45,6° o {B} ≈ 134,4°', 'Los dos tienen ese seno.'], ['{30 + 134,4 = 164,4}', 'Es menor que 180: el obtuso también sirve.'], ['dos triángulos', 'El tercer ángulo mide 104,4° o 15,6°.']]
      },
      cuidado: 'La calculadora muestra solo el ángulo agudo. El obtuso hay que probarlo aparte.',
      videos: [['cuantos-triangulos', '¿Cuántos triángulos salen?']],
      ej: [
        { tipo: 'op', ini: [6, 9, 40, 0], rnd: () => [azar(5, 12), azar(5, 12), elegir(35, 40, 65, 80), azar(0, 2)], make: (a, b, g, k) => ({
          q: [`Conocés {a = ${a}}, {b = ${b}} y {C = ${g}°}. ¿Por dónde empezás?`, `Conocés {A = ${g}°}, {B = 60°} y {a = ${a}}. ¿Por dónde empezás para calcular {b}?`, `Conocés {a = ${a}}, {b = ${b}} y {A = ${g}°}. ¿Por dónde empezás para calcular {B}?`][k], ok: k ? 0 : 1, ops: ['Teorema del seno', 'Teorema del coseno', 'Teorema de Pitágoras'], pistas: ['¿Hay un lado con su ángulo opuesto?', k ? '{a} y {A} son una pareja.' : 'El ángulo está entre los dos lados.'], err: [[k ? 1 : 0, k ? 'Hay una pareja completa: {a} con {A}. Sale directo con el del seno.' : 'No hay ninguna pareja completa de lado y ángulo opuesto.'], [2, 'No sabemos si hay un ángulo recto.']], por: k ? 'Hay una pareja: {a} y {A}.' : 'Son dos lados y el ángulo que forman.' }) },
        { tipo: 'num', ini: [65], rnd: () => [azar(20, 80)], make: B => ({
          q: `La calculadora da {B = ${B}°} al buscar un ángulo por su seno. ¿Cuál es el otro candidato?`, r: 180 - B, u: '°', pistas: ['¿Qué otro ángulo de un triángulo tiene el mismo seno?', 'Los dos suman 180°.'], err: errs(180 - B, [90 - B, 'Ese no tiene el mismo seno.'], [360 - B, 'Ese no puede ser ángulo de un triángulo.']), por: `{180 − ${B} = ${180 - B}}.` }) },
        { tipo: 'op', ini: [30, 10, 4], rnd: () => { const b = 2 * azar(4, 10); return [30, b, elegir(b / 2 - 1, b / 2, azar(b / 2 + 1, b - 1), b + azar(1, 5))]; }, make: (A, b, a) => { const h = b / 2, ok = a < h ? 0 : a === h || a >= b ? 1 : 2; return {
          q: `{A = 30°}, {b = ${b}} cm y {a = ${a}} cm. ¿Cuántos triángulos hay?`, ok, ops: ['Ninguno', 'Uno', 'Dos'], pistas: [`La altura desde {C} mide {${b} · sen 30° = ${h}}.`, `Compará ${a} con ${h} y con ${b}.`], err: [0, 1, 2].filter(z => z !== ok).map(z => [z, [`Para eso, {a} tiene que ser menor que ${h}.`, `Para eso, {a} tiene que ser ${h}, o ${b} o más.`, `Para eso, {a} tiene que estar entre ${h} y ${b}.`][z]]), por: a < h ? `${a} es menor que ${h}: el lado no llega.` : a === h ? `${a} es justo la altura: un triángulo rectángulo.` : a >= b ? `${a} no es menor que ${b}: el obtuso no entra.` : `${a} está entre ${h} y ${b}.` }; } },
        { tipo: 'num', ini: [70, 12, 15], rnd: () => { const A = elegir(55, 65, 70, 100, 110), b = azar(6, 12); return [A, b, b + azar(1, 6)]; }, make: (A, b, a) => { a = a <= b ? b + 1 : a; const B = red(arsen(b * sen(A) / a), 1); return {
          q: `{A = ${A}°}, {b = ${b}} cm y {a = ${a}} cm. Hay un solo triángulo. ¿Cuánto mide {B}? Con un decimal.`, r: B, u: '°', pistas: ['Teorema del seno: la pareja es {a} con {A}.', `{sen B = [${b} · sen ${A}°/${a}]}.`], err: errs(B, [red(180 - B, 1), `Sumado a ${A}° da 180° o más: no entra.`], [red(b * A / a, 1), 'Los lados son proporcionales a los senos, no a los ángulos.']), por: `{sen B} ≈ ${n(red(b * sen(A) / a, 3))}. El candidato obtuso no entra.` }; } },
        { tipo: 'txt', q: 'Con {A = 25°}, {a = 6} y {b = 9}, alguien calcula {B} ≈ 39,3° y termina. ¿Qué le falta?', modelo: 'Falta probar el otro ángulo con el mismo seno: 180° − 39,3° = 140,7°. Como 25° + 140,7° = 165,7° es menor que 180°, también sirve. Hay dos triángulos.', mirar: ['Calcula el candidato obtuso.', 'Comprueba que la suma sea menor que 180°.'] }
      ]
    },
    {
      id: 'medir', t: 'Distancias y alturas inaccesibles', sec: 'Sección 4', pag: '113 a 115', antes: ['angulos', 'elegir'],
      meta: 'Armar el triángulo de una situación y resolverlo.',
      esencial: [
        ['Hacé un dibujo con los datos.', 'Una distancia y dos ángulos alcanzan.'],
        ['Elevación es mirar hacia arriba; depresión, hacia abajo.', 'Los dos se miden desde la horizontal.'],
        ['Buscá primero un triángulo con tres datos.', 'Después usá ese resultado en otro.'],
        ['El ángulo exterior es la suma de los dos interiores que no lo tocan.', 'Sirve para el ángulo de la punta.'],
        ['Guardá los decimales hasta el final.', '']
      ],
      fig: () => { const k = 1.7, X = v => +(30 + v * k).toFixed(1), h = 80, xB = 85, xT = xB + h, Y = v => +(20 + (h - v) * k * .92).toFixed(1); return svg(340, Y(0) + 28, L(X(0), Y(0), X(xT), Y(0)) + L(X(xT), Y(0), X(xT), Y(h), 'gr') + L(X(0), Y(0), X(xT), Y(h), 'eje') + L(X(xB), Y(0), X(xT), Y(h), 'eje') + T(X(0) - 12, Y(0) + 5, 'A', 'f') + T(X(xB), Y(0) + 18, 'B', 'f') + T(X(xT) + 12, 18, 'P', 'f') + T(X(xT) + 12, Y(0) + 5, 'T', 'f') + T(X(26), Y(0) - 6, '26°', 'izq') + T(X(xB) + 20, Y(0) - 6, '48°', 'izq') + T(X(xB / 2), Y(0) + 18, '50 m') + T(X(xT) + 8, Y(h / 2), 'h', 'izq'), 'Una torre vista desde dos puntos, A y B, separados 50 metros, con ángulos de 26° y 48°'); },
      ejemplo: {
        t: 'Desde {A} se ve la punta de una torre a 26°. Desde {B}, 50 m más cerca, a 48°. ¿Cuánto mide la torre?',
        pasos: [['{48° − 26° = 22°}', 'El ángulo en la punta del triángulo {ABP}.'], ['{BP = [50 · sen 26°/sen 22°]} ≈ 58,5', 'Teorema del seno.'], ['{h = 58,5 · sen 48°} ≈ 43,5', 'Triángulo rectángulo {BTP}.'], ['unos 43,5 m', 'La altura de la torre.']]
      },
      cuidado: 'El ángulo de 48° queda afuera del triángulo {ABP}. El de adentro mide {180° − 48° = 132°}.',
      videos: [['desde-donde-medir', 'Desde dónde medir']],
      ej: [
        { tipo: 'num', ini: [120, 55, 70], rnd: () => [azar(6, 30) * 10, azar(10, 15) * 5 + 1, azar(9, 14) * 5], make: (d, A, B) => { const C = 180 - A - B, r = red(d * sen(B) / sen(C), 1); return {
          q: `Entre los puntos {A} y {B} hay ${d} m. Un árbol {C} se ve desde {A} a ${A}° de la línea {AB}, y desde {B}, a ${B}°. ¿A qué distancia está de {A}? Con un decimal.`, r, u: 'm', pistas: ['Calculá el ángulo en {C}.', `La pareja es ${d} m con ${C}°.`], err: errs(r, [red(d * sen(A) / sen(C), 1), 'Esa es la distancia desde {B}.'], [red(d * sen(B) / sen(A), 1), `Los ${d} m son opuestos al ángulo en {C}.`]), por: `{[${d} · sen ${B}°/sen ${C}°]} ≈ ${n(r)}.` }; } },
        { tipo: 'num', ini: [25, 47], rnd: () => { const a = azar(15, 35); return [a, a + azar(8, 30)]; }, make: (a, b) => ({
          q: `La punta de un mástil se ve a ${a}° desde {A} y a ${b}° desde {B}, que está más cerca y en la misma línea. ¿Cuánto mide el ángulo {APB}, en la punta?`, r: b - a, u: '°', pistas: [`El ángulo de ${b}° es exterior al triángulo {ABP}.`, `En {B}, el ángulo de adentro mide {180° − ${b}°}.`], err: errs(b - a, [180 - a - b, `En {B}, el ángulo de adentro no es ${b}°.`], [a + b, 'Es la resta: el exterior es la suma de los otros dos.']), por: `{${b} − ${a} = ${b - a}}.` }) },
        { tipo: 'num', ini: [40, 25, 60], rnd: () => [azar(2, 9) * 10, azar(2, 9) * 10 + 5, elegir(40, 50, 65, 70)], make: (a, b, g) => { const r = red(lado3(a, b, 180 - g), 1); return {
          q: `Un barco navega ${a} km, dobla ${g}° y navega ${b} km más. ¿A qué distancia quedó del punto de partida? Con un decimal.`, r, u: 'km', pistas: ['El ángulo del triángulo no es el que dobló.', `Entre los dos tramos quedan {180° − ${g}°}.`], err: errs(r, [red(lado3(a, b, g), 1), `Si dobla ${g}°, el ángulo entre los tramos es ${180 - g}°.`], [a + b, 'Eso es lo que navegó.']), por: `{d^2 = ${a * a} + ${b * b} − ${2 * a * b} · cos ${180 - g}°}.` }; } },
        { tipo: 'num', ini: [30, 40, 30], rnd: () => [2 * azar(8, 30), 2 * azar(8, 30), elegir(30, 150)], make: (a, b, g) => ({
          q: `Dos lados de un terreno triangular miden ${a} y ${b} m y forman ${g}°. ¿Qué área tiene?`, r: a * b / 4, u: 'm²', pistas: ['El área es la mitad del producto de los dos lados por el seno.', `{sen ${g}° = 0,5}.`], err: errs(a * b / 4, [a * b / 2, 'Falta multiplicar por el seno.'], [a * b, 'Falta la mitad y el seno.']), por: `{[${a} · ${b} · 0,5/2] = ${a * b / 4}}.` }) },
        { tipo: 'txt', q: '¿Por qué no alcanza con un solo ángulo para saber la altura de un edificio al que no podés acercarte?', modelo: 'Porque con el mismo ángulo se ven un edificio chico cercano y uno grande lejano. Falta una distancia. Se puede medir el ángulo desde dos puntos y la distancia entre ellos.', mirar: ['Dice que falta una longitud.', 'Propone qué medir.'] }
      ]
    }
  ],

  diag: [
    { t: 'seno', q: 'En un triángulo, {A = 30°}, {a = 5} y {B = 90°}. ¿Cuánto mide {b}?', ok: 2, ops: ['15', '2,5', '10'], err: { 0: 'Los lados son proporcionales a los senos, no a los ángulos.', 1: 'Al mayor ángulo se opone el mayor lado.' } },
    { t: 'seno', q: '¿Con qué datos podés empezar con el teorema del seno?', ok: 0, ops: ['{a}, {A} y {B}', '{a}, {b} y {C}', '{a}, {b} y {c}'], err: { 1: 'No hay ningún lado con su ángulo opuesto.', 2: 'Falta algún ángulo.' } },
    { t: 'coseno', q: 'Dos lados miden 4 y 6 y forman 60°. ¿Cuánto es el cuadrado del tercero?', ok: 1, ops: ['52', '28', '76'], err: { 0: 'Falta restar {2 · 4 · 6 · 0,5 = 24}.', 2: 'Con un ángulo agudo se resta.' } },
    { t: 'coseno', q: 'Si el ángulo entre dos lados fijos se abre, ¿qué pasa con el tercero?', ok: 0, ops: ['Crece', 'Decrece', 'No cambia'], err: { 1: 'Pensá en un compás que se abre.', 2: 'Depende del ángulo.' } },
    { t: 'angulos', q: '{cos C = −0,3}. ¿Cómo es el ángulo {C} de un triángulo?', ok: 2, ops: ['Agudo', 'No existe', 'Obtuso'], err: { 0: 'Un agudo tiene coseno positivo.', 1: 'Está entre −1 y 1: existe.' } },
    { t: 'angulos', q: 'Los lados miden 5, 6 y 9. ¿Cómo es el triángulo?', ok: 1, ops: ['Acutángulo', 'Obtusángulo', 'Rectángulo'], err: { 0: '81 es mayor que {25 + 36}.', 2: '81 no es igual a {25 + 36}.' } },
    { t: 'elegir', q: 'Conocés los tres lados. ¿Qué teorema usás para un ángulo?', ok: 0, ops: ['Coseno', 'Seno', 'Pitágoras'], err: { 1: 'Para el del seno hace falta algún ángulo.', 2: 'Solo sirve si es rectángulo.' } },
    { t: 'elegir', q: 'En un triángulo, {sen B = 0,5}. ¿Cuánto puede medir {B}?', ok: 1, ops: ['Solo 30°', '30° o 150°', '30° o 330°'], err: { 0: 'Hay un obtuso con el mismo seno.', 2: 'En un triángulo los ángulos miden menos de 180°.' } },
    { t: 'medir', q: 'Desde un balcón mirás hacia abajo un auto. ¿Desde dónde se mide el ángulo de depresión?', ok: 2, ops: ['Desde la pared', 'Desde el piso', 'Desde la horizontal'], err: { 0: 'Ese es el complemento.', 1: 'Se mide en el ojo, desde la horizontal.' } },
    { t: 'medir', q: 'Un avión vuela derecho y dobla 30°. ¿Qué ángulo forman los dos tramos del recorrido?', ok: 1, ops: ['30°', '150°', '60°'], err: { 0: 'Lo que dobla es el ángulo de afuera.', 2: 'Los dos ángulos suman 180°.' } }
  ],

  examen: [
    { temas: ['seno'], q: ['En un triángulo, {A = 45°}, {B = 72°} y {b = 16} cm.', ['¿Cuánto mide {C}?', 'Calculá {a} y {c}.', '¿Cuánto mide el radio de la circunferencia que pasa por los vértices?']],
      res: ['<b>a)</b> 63°.', '<b>b)</b> {a = [16 · sen 45°/sen 72°]} ≈ 11,9 cm y {c = [16 · sen 63°/sen 72°]} ≈ 15,0 cm.', '<b>c)</b> {[16/sen 72°]} ≈ 16,8 es el diámetro: unos 8,4 cm de radio.'], si: 'Usa la pareja {b} y {B}.', no: 'Hacer regla de tres con los ángulos.' },
    { temas: ['coseno'], q: ['Dos caminos rectos salen de un cruce y forman 105°. Un puesto está a 7 km por uno y otro, a 4 km por el otro.', ['Hacé el dibujo.', '¿Qué distancia hay entre los puestos en línea recta?']],
      res: ['<b>a)</b> Un triángulo con lados de 7 y 4 y el ángulo de 105° entre ellos.', '<b>b)</b> {d^2 = 49 + 16 − 56 · cos 105°} ≈ 79,5: unos 8,9 km.'], si: 'El último término suma, porque el coseno es negativo.', no: 'Usar Pitágoras.' },
    { temas: ['angulos'], q: ['Un triángulo tiene lados de 6, 7 y 11 cm.', ['Sin calcular ángulos, ¿es obtusángulo?', '¿Cuánto mide el ángulo mayor?']],
      res: ['<b>a)</b> Sí: 121 es mayor que {36 + 49 = 85}.', '<b>b)</b> {cos C = [36 + 49 − 121/84] = −[36/84]} ≈ −0,429: unos 115,4°.'], si: 'Busca el ángulo opuesto al 11.', no: 'Dar 64,6° por perder el signo.' },
    { temas: ['elegir'], q: ['{A = 40°} y {b = 14} cm. Decidí cuántos triángulos hay en cada caso.', ['{a = 8} cm', '{a = 10} cm', '{a = 15} cm']],
      res: ['<b>a)</b> Ninguno: la altura desde {C} mide {14 · sen 40°} ≈ 9,0 cm y 8 no llega.', '<b>b)</b> Dos: 10 está entre 9,0 y 14.', '<b>c)</b> Uno: 15 es mayor que 14.'], si: 'Compara {a} con la altura y con {b}.', no: 'Contestar uno siempre que la calculadora dé un ángulo.' },
    { temas: ['medir'], q: ['Desde un punto del piso se ve la punta de una antena a 32°. Al acercarse 25 m, se ve a 55°.', ['¿Cuánto mide el ángulo en la punta, entre las dos visuales?', '¿Qué distancia hay del segundo punto a la punta?', '¿Cuánto mide la antena?']],
      res: ['<b>a)</b> {55 − 32 = 23}: 23°.', '<b>b)</b> {[25 · sen 32°/sen 23°]} ≈ 33,9 m.', '<b>c)</b> {33,9 · sen 55°} ≈ 27,8 m.'], si: 'Hace el dibujo y usa dos triángulos.', no: 'Poner 55° adentro del primer triángulo.' },
    { temas: ['elegir', 'medir'], q: ['Un terreno triangular tiene dos lados de 30 y 50 m, que forman 65°.', ['¿Cuántos metros de alambre hacen falta para rodearlo?', '¿Qué área tiene?']],
      res: ['<b>a)</b> {x^2 = 900 + 2.500 − 3.000 · cos 65°} ≈ 2.132,1: {x} ≈ 46,2 m. En total, unos 126,2 m.', '<b>b)</b> {[30 · 50 · sen 65°/2]} ≈ 679,7 m².'], si: 'Elige coseno para el lado y seno para el área.', no: 'Dar solo el tercer lado.' }
  ]
});

CAPS[8].resumen = {
  seno: [
    ['Lados y senos van juntos', 'Al dividir cada lado por el seno del ángulo de enfrente da siempre lo mismo.', 'Si {A = 30°}, {a = 5} y {B = 90°}: {[5/0,5] = 10}, y {b = 10 · 1 = 10}.', '{[a/sen A] = [b/sen B] = [c/sen C]}', 'Se llama teorema del seno. Hace falta un lado con su ángulo opuesto.'],
    ['Cuánto vale ese cociente', 'Es el diámetro de la circunferencia que pasa por los tres vértices.', 'Con un lado de 5 enfrente de 30°, el diámetro es 10 y el radio, 5.', '{[a/sen A] = 2R}', '']
  ],
  coseno: [
    ['Pitágoras, con una corrección', 'Se suman los cuadrados de los dos lados y se resta un término que depende del ángulo que forman.', 'Lados 5 y 8 con 120°: {25 + 64 + 40 = 129}, y {√(129)} ≈ 11,4.', '{c^2 = a^2 + b^2 − 2ab cos C}', 'Con 90° el término es 0. Si el ángulo es obtuso, suma.']
  ],
  angulos: [
    ['Un ángulo con los tres lados', 'Despejás el coseno. El lado que se resta es el de enfrente.', 'Lados 4, 5 y 8: {[16 + 25 − 64/40] = −0,575}, unos 125,1°.', '{cos C = [a^2 + b^2 − c^2/2ab]}', 'Coseno negativo quiere decir ángulo obtuso.'],
    ['Clasificar sin calcular ángulos', 'Compará el cuadrado del lado mayor con la suma de los otros dos cuadrados.', '5, 6 y 9: 81 es mayor que 61, así que es obtusángulo.', '', 'Menor: acutángulo. Igual: rectángulo.']
  ],
  elegir: [
    ['Seno o coseno', 'Si tenés un lado con su ángulo de enfrente, usá el del seno. Si no, el del coseno.', 'Con {a}, {b} y {C} no hay pareja: coseno.', '', ''],
    ['Cuando salen dos triángulos', 'Un ángulo agudo y uno obtuso pueden tener el mismo seno. Hay que probar los dos.', '{A = 30°}, {b = 10} y {a = 7}: {B} puede ser 45,6° o 134,4°.', 'Candidatos: {B} y {180° − B}', 'El obtuso sirve si sumado a {A} da menos de 180°.']
  ],
  medir: [
    ['Medir a distancia', 'Con una distancia y dos ángulos armás un triángulo y calculás el resto.', 'Con 50 m entre {A} y {B}, 26° y 48°, el ángulo en la punta es {48 − 26 = 22}.', '', 'El ángulo que se mide más cerca queda afuera del triángulo.']
  ]
};
CAPS[8].figs = { seno: 0, coseno: 0, elegir: 1, medir: 0 };
}
