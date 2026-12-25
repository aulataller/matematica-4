// Capítulo 10. No editar acá: se arma con fuentes/armar.sh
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
// Recta con datos como puntos apilados, la media con un triángulo y una franja de un desvío
const puntosEn = (l, a, b, paso, { m, s, rot = '', y = 0, t = '' } = {}) => {
  const X = v => +(24 + (v - a) * 292 / (b - a)).toFixed(1), y0 = 62 + y, vistos = {};
  let r = (s ? R(X(m - s), y0 - 38, X(m + s) - X(m - s), 38, 'cl') : '') + L(16, y0, 324, y0);
  for (let v = a; v <= b + 1e-9; v += paso) r += L(X(v), y0 - 3, X(v), y0 + 3) + T(X(v), y0 + 18, n(v));
  l.forEach(v => { vistos[v] = (vistos[v] || 0) + 1; r += C(X(v), y0 + 3 - 12 * vistos[v], 5, 'n'); });
  if (m !== undefined) r += P([[X(m), y0 + 22], [X(m) - 6, y0 + 32], [X(m) + 6, y0 + 32]], 'n');
  return r + (t ? T(16, y0 - 48, t, 'f izq') : '');
};
const listas = [[-3, -1, 0, 1, 3], [-4, 1, 1, 1, 1], [-1, -1, -1, -1, 4], [-6, -2, 0, 2, 6], [-7, -1, 1, 7], [-5, -5, 5, 5], [-2, -2, -2, -2, 8], [-2, -2, 2, 2]];
const listaCon = m => mezclar(elegir(...listas)).map(v => v + m);
CAPS[10] = conMat({
  num: 10, titulo: 'Varianza y desvío estándar: medidas de dispersión', corto: 'varianza y desvío estándar', neg: true,
  mapa: [['cuadrados'], ['calcular'], ['frecuencias', 'cambio'], ['estandar'], ['lejos']],
  fuera: 'Quedan afuera las pruebas con letras (secciones 1.1, 2.1, 3 y 4, páginas 133 a 140): si entran, estudialas del libro.',
  previo: 'Este capítulo usa la media y el desvío medio, de Matemática 2.',
  pregunta: '¿da lo mismo cuál máquina comprar?',

  temas: [
    {
      id: 'cuadrados', t: 'Definición de varianza y desvío estándar', sec: 'Sección 1', pag: '133 a 135', antes: [],
      meta: 'Explicar qué ve la varianza que el desvío medio no ve.',
      esencial: [
        ['La varianza es la media de los cuadrados de las diferencias con la media.', ''],
        ['El desvío estándar es su raíz cuadrada.', 'Se escribe {σ} y vuelve a la unidad de los datos.'],
        ['Al elevar al cuadrado, las distancias grandes pesan más.', '6 pasa a 36, y dos veces 3 pasa a 18.'],
        ['La media es el mejor centro.', 'Medida desde ella, la suma de los cuadrados es la menor posible.'],
        ['Si la varianza es 0, todos los datos son iguales.', 'Nunca es negativa.']
      ],
      fig: () => svg(340, 200, puntosEn([7, 7, 13, 13], 2, 18, 2, { m: 10, t: 'Lista 1' }) + puntosEn([4, 10, 10, 16], 2, 18, 2, { m: 10, t: 'Lista 2', y: 100 }), 'Dos listas con media 10. En la primera los datos están en 7 y 13. En la segunda, en 4, 10, 10 y 16'),
      ejemplo: {
        t: 'Comparar 7, 7, 13, 13 con 4, 10, 10, 16',
        pasos: [['media 10 y media 10', 'Las dos listas suman 40.'], ['3, 3, 3, 3 y 6, 0, 0, 6', 'Las distancias a la media.'], ['desvío medio 3 y 3', 'Con las distancias no se distinguen.'], ['{[36/4] = 9} y {[72/4] = 18}', 'Las varianzas: cuadrados de las distancias, promediados.'], ['3 y ≈ 4,2', 'Los desvíos estándar.']],
        fin: 'La segunda varía más: tiene datos muy lejos.'
      },
      cuidado: 'La varianza no está en la unidad de los datos. Si miden en gramos, está en gramos cuadrados.',
      videos: [['elevar-al-cuadrado', 'Por qué elevar al cuadrado'], ['mejor-centro', 'El mejor centro']],
      ej: [
        { tipo: 'num', ini: [81], rnd: () => [azar(2, 15) ** 2], make: v => ({
          q: `La varianza de una lista es ${v}. ¿Cuánto es el desvío estándar?`, r: Math.sqrt(v), pistas: ['¿Qué relación hay entre los dos?', `¿Qué número al cuadrado da ${v}?`], err: errs(Math.sqrt(v), [v / 2, 'Es la raíz cuadrada, no la mitad.'], [v * v, 'Es al revés: la varianza es el cuadrado del desvío.']), por: `{√(${v}) = ${Math.sqrt(v)}}.` }) },
        { tipo: 'op', ini: [20, 5], rnd: () => [azar(10, 40), azar(2, 6)], make: (m, d) => ({
          q: `Las dos listas tienen media ${m}. ¿Cuál tiene mayor varianza? <br>Lista 1: ${m - d}, ${m - d}, ${m + d}, ${m + d}. <br>Lista 2: ${m - 2 * d}, ${m}, ${m}, ${m + 2 * d}.`, ok: 1, ops: ['La lista 1', 'La lista 2', 'Son iguales'], pistas: ['Escribí las distancias a la media.', 'Elevalas al cuadrado antes de promediar.'], err: [[0, 'Sus distancias son todas iguales y ninguna es muy grande.'], [2, 'Iguales son los desvíos medios. Al elevar al cuadrado, se distinguen.']], por: `Las varianzas son ${d * d} y ${2 * d * d}.` }) },
        { tipo: 'num', ini: [3, 8, 13], rnd: () => { const a = azar(1, 9), b = a + azar(1, 6), k = azar(1, 5); return [a, b, 3 * (b + k) - a - b]; }, make: (a, b, c) => ({
          q: `¿Desde qué número hay que medir para que la suma de los cuadrados de las diferencias de ${a}, ${b} y ${c} sea la menor?`, r: (a + b + c) / 3, pistas: ['¿Cuál es el mejor centro para los cuadrados?', `Los tres suman ${a + b + c}.`], err: errs((a + b + c) / 3, [b, 'Ese es el dato del medio. Sirve para las distancias sin elevar.'], [(a + c) / 2, 'Ese es el punto medio entre los extremos.']), por: `Desde la media: {[${a + b + c}/3] = ${(a + b + c) / 3}}.` }) },
        { tipo: 'op', ini: [6], rnd: () => [azar(3, 30)], make: a => ({
          q: `Una lista tiene varianza 0 y uno de sus datos es ${a}. ¿Cómo son los demás?`, ok: 0, ops: [`Todos son ${a}`, 'Todos son 0', 'No se puede saber'], pistas: ['¿Puede haber alguna diferencia con la media que no sea 0?', 'Los cuadrados no son negativos: si suman 0, son todos 0.'], err: [[1, `Las diferencias son 0, no los datos. Uno de ellos es ${a}.`], [2, 'Si uno fuera distinto de la media, la varianza no sería 0.']], por: `Todos son iguales a la media, que es ${a}.` }) },
        { tipo: 'txt', q: 'Dos repartidores llegan, en promedio, a la hora justa. El desvío estándar de uno es 2 minutos y el del otro, 12. ¿A cuál elegirías? ¿Por qué?', modelo: 'Al primero. Los dos tienen la misma media, pero el primero casi siempre llega cerca de la hora. El segundo a veces llega mucho antes o mucho después.', mirar: ['Usa el desvío, no la media.', 'Lo traduce a la situación.'] }
      ]
    },
    {
      id: 'calcular', t: 'Cálculo de la varianza y el desvío estándar', sec: 'Sección 2', pag: '135 y 136', antes: ['cuadrados'],
      meta: 'Hacer la cuenta paso a paso, con un control en el medio.',
      esencial: [
        ['Primero, la media.', 'Suma dividida por la cantidad de datos.'],
        ['Después, la diferencia de cada dato con la media.', 'Control: tienen que sumar 0.'],
        ['Elevá cada diferencia al cuadrado y promediá.', 'Es la varianza.'],
        ['Al final, la raíz.', 'Es el desvío estándar.']
      ],
      fig: () => svg(340, 100, puntosEn([5, 8, 9, 10, 13], 4, 14, 1, { m: 9, s: Math.sqrt(6.8) }), 'Los datos 5, 8, 9, 10 y 13 en una recta, con la media 9 y una franja de un desvío a cada lado'),
      ejemplo: {
        t: 'Desvío estándar de 5, 8, 9, 10 y 13',
        pasos: [['{[45/5] = 9}', 'La media.'], ['−4, −1, 0, 1, 4', 'Las diferencias. Suman 0.'], ['16, 1, 0, 1, 16', 'Los cuadrados. Suman 34.'], ['{[34/5] = 6,8}', 'La varianza.'], ['{√(6,8)} ≈ 2,6', 'El desvío estándar.']]
      },
      cuidado: 'Muchas calculadoras tienen dos desvíos. El de este capítulo divide por la cantidad de datos, no por uno menos.',
      videos: [['del-promedio-al-desvio', 'Del promedio al desvío']],
      ej: [
        { tipo: 'num', ini: [12, 17, 14, 9], rnd: () => { const m = azar(8, 30), a = azar(-6, 6), b = azar(-6, 6), c = azar(-6, 6); return [m + a, m + b, m + c, m - a - b - c]; }, make: (a, b, c, d) => { const m = media([a, b, c, d]); return {
          q: `Los datos son ${a}, ${b}, ${c} y ${d}. ¿Cuánto es la media?`, r: m, pistas: ['Sumá y repartí.', `Suman ${a + b + c + d}.`], err: errs(m, [a + b + c + d, 'Falta dividir por la cantidad de datos.']), por: `{[${a + b + c + d}/4] = ${m}}.` }; } },
        { tipo: 'num', ini: [23, 19, 20, 21, 17], rnd: () => listaCon(azar(12, 40)), make: (...l) => { const m = media(l), s = varianza(l); return {
          q: `Los datos son ${l.slice(0, -1).join(', ')} y ${l[l.length - 1]}. ¿Cuánto es la varianza?`, r: s, pistas: [`La media es ${m}.`, `Las diferencias son ${l.map(v => n(v - m)).join(', ')}.`], err: errs(s, [s * l.length, 'Esa es la suma de los cuadrados. Falta promediar.'], [Math.sqrt(s), 'Ese es el desvío estándar.'], [red(media(l.map(v => Math.abs(v - m)))), 'Falta elevar al cuadrado.']), por: `Los cuadrados suman ${s * l.length}, y {[${s * l.length}/${l.length}] = ${s}}.` }; } },
        { tipo: 'num', ini: [30, 30, 40, 40], rnd: () => listaCon(azar(12, 60)), make: (...l) => { const m = media(l), s = varianza(l); return {
          q: `Los datos son ${l.slice(0, -1).join(', ')} y ${l[l.length - 1]}. ¿Cuánto es el desvío estándar?`, r: Math.sqrt(s), pistas: [`La media es ${m}. Escribí las diferencias.`, `Los cuadrados suman ${s * l.length}.`], err: errs(Math.sqrt(s), [s, 'Esa es la varianza. Falta la raíz.'], [red(media(l.map(v => Math.abs(v - m)))), 'Ese es el desvío medio.'], [red(Math.sqrt(s * l.length)), 'Falta dividir antes de sacar la raíz.']), por: `La varianza es {[${s * l.length}/${l.length}] = ${s}}, y su raíz, ${Math.sqrt(s)}.` }; } },
        { tipo: 'num', ini: [-6, 2, 3], rnd: () => { let a, b, c; do { a = azar(-7, 7); b = azar(-7, 7); c = azar(-7, 7); } while (!(a + b + c)); return [a, b, c]; }, make: (a, b, c) => ({
          q: `Cuatro datos tienen estas diferencias con la media: ${n(a)}, ${n(b)}, ${n(c)} y una que se borró. ¿Cuál es?`, r: -a - b - c, pistas: ['¿Cuánto suman todas las diferencias?', `Las tres suman ${n(a + b + c)}.`], err: errs(-a - b - c, [a + b + c, 'Esa es la suma de las otras tres. Tiene que compensarla.'], [0, 'La suma de las cuatro es 0, no la que falta.']), por: 'Las diferencias con la media siempre suman 0.' }) },
        { tipo: 'txt', q: 'Alguien calcula las diferencias con la media y le dan −3, −1, 2 y 4. ¿Cómo sabés que hay un error?', modelo: 'Porque suman 2 y tendrían que sumar 0. La media es el punto de equilibrio: lo que falta de un lado se compensa con lo que sobra del otro. Hay que revisar la media o las restas.', mirar: ['Suma las diferencias.', 'Dice que tienen que dar 0.'] }
      ]
    },
    {
      id: 'frecuencias', t: 'Datos repetidos y un atajo', sec: 'Secciones 2 y 2.1', pag: '135 a 137', antes: ['calcular'],
      meta: 'Calcular la varianza con frecuencias, con clases y con la segunda fórmula.',
      esencial: [
        ['Con frecuencias, multiplicá cada cuadrado por su frecuencia.', 'Y dividí por el total de datos.'],
        ['El total es la suma de las frecuencias.', 'No la cantidad de filas.'],
        ['Con clases, usá el punto medio.', 'La clase de 20 a 30 se representa con 25. El resultado es aproximado.'],
        ['Atajo: media de los cuadrados menos cuadrado de la media.', 'Da la varianza sin restar dato por dato.']
      ],
      fig: () => tabla(['Dato', 'Frecuencia', 'Cuadrado', 'Producto'], [['1', 1, 4, 4], ['2', 2, 1, 2], ['3', 4, 0, 0], ['4', 2, 1, 2], ['5', 1, 4, 4], ['Total', 10, '', 12]].map(f => f.map(String))),
      ejemplo: {
        t: 'Varianza de los datos de la tabla con el atajo. La media es 3',
        pasos: [['{1 · 1 + 4 · 2 + 9 · 4 + 16 · 2 + 25 · 1 = 102}', 'Cada dato al cuadrado, por su frecuencia.'], ['{[102/10] = 10,2}', 'La media de los cuadrados.'], ['{10,2 − 3^2 = 1,2}', 'Menos el cuadrado de la media. Coincide con {[12/10]}, de la tabla.'], ['{√(1,2)} ≈ 1,1', 'El desvío estándar.']]
      },
      cuidado: 'No es lo mismo la media de los cuadrados que el cuadrado de la media. La primera es siempre mayor o igual.',
      videos: [['datos-que-se-repiten', 'Datos que se repiten']],
      ej: [
        { tipo: 'num', ini: [2, 1, 4, 1, 2], rnd: () => elegir([1, 2, 4, 2, 1], [2, 1, 4, 1, 2], [2, 2, 2, 2, 2], [3, 0, 4, 0, 3], [1, 4, 0, 4, 1], [0, 5, 0, 5, 0], [4, 0, 2, 0, 4]).slice(), make: (...f) => { const s = 4 * f[0] + f[1] + f[3] + 4 * f[4]; return {
          q: `En 10 casas se contaron las bicicletas. La media es 2. ¿Cuánto es la varianza? ${tabla(null, [['Bicicletas', 0, 1, 2, 3, 4], ['Casas', ...f]])}`, r: s / 10, pistas: ['Los cuadrados de las diferencias son 4, 1, 0, 1 y 4.', 'Multiplicá cada uno por la cantidad de casas.'], err: errs(s / 10, [s, 'Falta dividir por el total de casas.'], [2, 'Dividiste la suma de los cuadrados, 10, por 5 filas. Faltan las frecuencias.'], [s / 5, 'Se divide por 10 casas, no por 5 filas.']), por: `{[${4 * f[0]} + ${f[1]} + 0 + ${f[3]} + ${4 * f[4]}/10] = ${n(s / 10)}}.` }; } },
        { tipo: 'num', ini: [5, 29], rnd: () => { const m = azar(3, 12); return [m, m * m + azar(1, 20)]; }, make: (m, c) => ({
          q: `La media de una lista es ${m} y la media de los cuadrados, ${c}. ¿Cuánto es la varianza?`, r: c - m * m, pistas: ['Usá el atajo.', `{${c} − ${m}^2}.`], err: errs(c - m * m, [c - m, 'Falta elevar la media al cuadrado.'], [c + m * m, 'Se resta, no se suma.']), por: `{${c} − ${m * m} = ${c - m * m}}.` }) },
        { tipo: 'num', ini: [40, 60], rnd: () => { const a = 10 * azar(1, 9); return [a, a + elegir(10, 20, 30)]; }, make: (a, b) => ({
          q: `Los datos están agrupados. ¿Con qué número se representa la clase de ${a} a ${b}?`, r: (a + b) / 2, pistas: ['Es el que está en el medio.', `Promediá ${a} y ${b}.`], err: errs((a + b) / 2, [b - a, 'Ese es el ancho de la clase.'], [(b - a) / 2, `Falta sumar ${a}.`]), por: `{[${a} + ${b}/2] = ${(a + b) / 2}}.` }) },
        { tipo: 'num', ini: [5, 35, 265], rnd: () => { const k = elegir(4, 5, 10), m = azar(3, 9), v = elegir(1, 4, 9); return [k, k * m, k * (m * m + v)]; }, make: (k, s, t) => { const m = s / k, v = t / k - m * m; return {
          q: `${k} datos suman ${s} y sus cuadrados suman ${n(t)}. ¿Cuánto es el desvío estándar?`, r: red(Math.sqrt(v), 4), pistas: [`La media es {[${s}/${k}] = ${m}}.`, `La media de los cuadrados es {[${t}/${k}] = ${n(t / k)}}.`], err: errs(red(Math.sqrt(v), 4), [v, 'Esa es la varianza. Falta la raíz.'], [t / k, 'Esa es la media de los cuadrados.']), por: `{${n(t / k)} − ${m * m} = ${n(v)}}, y su raíz es ${n(red(Math.sqrt(v), 4))}.` }; } },
        { tipo: 'txt', q: '¿Por qué con datos agrupados en clases el desvío es solo aproximado?', modelo: 'Porque no se conoce cada dato. Se hace la cuenta como si todos los de una clase estuvieran en el punto medio, y en realidad pueden estar en cualquier lugar de la clase.', mirar: ['Dice que se reemplazan los datos por el punto medio.'] }
      ]
    },
    {
      id: 'cambio', t: 'Sumar o multiplicar todos los datos', sec: 'Sección 3', pag: '137 a 139', antes: ['calcular'],
      meta: 'Anticipar la media y el desvío nuevos sin volver a calcular.',
      esencial: [
        ['Sumar un número corre toda la lista.', 'La media cambia; el desvío, no.'],
        ['Multiplicar estira las diferencias.', 'La media y el desvío se multiplican por ese número.'],
        ['Si cada dato pasa a {ax + b}, con {a} positivo:', 'La media nueva es {a} por la anterior, más {b}. El desvío nuevo es {a} por el anterior.'],
        ['La varianza se multiplica por {a^2}.', '']
      ],
      fig: () => svg(340, 300, puntosEn([1, 2, 4, 5], 0, 12, 1, { m: 3, t: 'Datos' }) + puntosEn([6, 7, 9, 10], 0, 12, 1, { m: 8, t: 'Más 5: la misma separación', y: 102 }) + puntosEn([2, 4, 8, 10], 0, 12, 1, { m: 6, t: 'Por 2: el doble de separación', y: 204 }), 'Tres rectas: los datos 1, 2, 4 y 5; los mismos más 5; y los mismos por 2'),
      ejemplo: {
        t: 'Los sueldos tienen media $900.000 y desvío $120.000. Aumentan 10 % y se agrega un bono de $50.000',
        pasos: [['{1,1x + 50.000}', 'Aumentar 10 % es multiplicar por 1,1.'], ['{1,1 · 900.000 + 50.000 = 1.040.000}', 'La media nueva, en pesos.'], ['{1,1 · 120.000 = 132.000}', 'El desvío nuevo. El bono no lo cambia.']]
      },
      cuidado: 'Al sumar lo mismo a todos, el desvío no cambia. Las diferencias son las mismas.',
      videos: [['correr-y-estirar', 'Correr y estirar una lista']],
      ej: [
        { tipo: 'num', ini: [18, 3, 7], rnd: () => [azar(10, 60), azar(2, 9), azar(3, 20)], make: (m, s, b) => ({
          q: `Una lista tiene media ${m} y desvío ${s}. A todos los datos se les suma ${b}. ¿Cuáles son la media y el desvío nuevos?`, r: [m + b, s], rot: ['Media', 'Desvío'], pistas: ['La lista entera se corre.', '¿Cambian las diferencias con la media?'], err: [[[m + b, s + b], 'Las diferencias no cambian, y el desvío tampoco.'], [[m, s], 'La media se corre con los datos.']], por: 'Se corren los datos y la media; la separación es la misma.' }) },
        { tipo: 'num', ini: [15, 4, 3, 2], rnd: () => [azar(10, 40), azar(2, 9), azar(2, 6), azar(1, 15)], make: (m, s, a, b) => ({
          q: `Una lista tiene media ${m} y desvío ${s}. Cada dato {x} pasa a ser {${a}x + ${b}}. ¿Cuáles son la media y el desvío nuevos?`, r: [a * m + b, a * s], rot: ['Media', 'Desvío'], pistas: ['A la media le pasa lo mismo que a cada dato.', `Sumar ${b} no cambia el desvío. ¿Y multiplicar por ${a}?`], err: [[[a * m + b, a * s + b], `Sumar ${b} no cambia el desvío.`], [[a * m + b, s], `Multiplicar por ${a} estira las diferencias.`]], por: `{${a} · ${m} + ${b} = ${a * m + b}} y {${a} · ${s} = ${a * s}}.` }) },
        { tipo: 'num', ini: [1.7, 0.08], rnd: () => [azar(3, 40) / 10, azar(2, 30) / 100], make: (m, s) => ({
          q: `Unas medidas tienen media ${n(m)} m y desvío ${n(s)} m. ¿Cuál es el desvío en centímetros?`, r: red(100 * s, 4), u: 'cm', pistas: ['¿Por cuánto se multiplica para pasar de metros a centímetros?', 'El desvío se multiplica por el mismo número.'], err: errs(red(100 * s, 4), [red(10 * s, 4), 'Un metro son 100 centímetros.'], [red(10000 * s, 4), 'Eso le pasa a la varianza.'], [red(100 * m, 4), 'Esa es la media.']), por: `{${n(s)} · 100 = ${n(red(100 * s, 4))}}.` }) },
        { tipo: 'num', ini: [5, 3], rnd: () => [azar(2, 12), azar(2, 6)], make: (v, a) => ({
          q: `La varianza de una lista es ${v}. Si todos los datos se multiplican por ${a}, ¿cuánto es la varianza nueva?`, r: v * a * a, pistas: [`Las diferencias se multiplican por ${a}. ¿Y sus cuadrados?`, `Cada cuadrado se multiplica por {${a}^2}.`], err: errs(v * a * a, [v * a, 'Eso le pasa al desvío. La varianza usa cuadrados.'], [v, 'Eso pasa al sumar, no al multiplicar.']), por: `{${v} · ${a * a} = ${v * a * a}}.` }) },
        { tipo: 'txt', q: 'Todos los precios de un kiosco aumentan $300. ¿Qué pasa con el desvío estándar? ¿Y si aumentan 20 %?', modelo: 'Al sumar $300 a todos, el desvío no cambia: las diferencias son las mismas. Al aumentar 20 % se multiplica todo por 1,2 y el desvío también se multiplica por 1,2.', mirar: ['Distingue sumar de multiplicar.', 'Habla de las diferencias.'] }
      ]
    },
    {
      id: 'estandar', t: 'Valor estandarizado', sec: 'Sección 3.1', pag: '138 y 139', antes: ['cambio'],
      meta: 'Comparar valores de grupos distintos.',
      esencial: [
        ['El valor estandarizado dice a cuántos desvíos de la media está un dato.', '{z = [x − media/σ]}'],
        ['Positivo: por encima de la media. Negativo: por debajo.', ''],
        ['No tiene unidad.', 'Por eso sirve para comparar cosas distintas.'],
        ['Para volver al dato: media + {z} · desvío.', '']
      ],
      fig: () => { const X = v => 170 + v * 48; let s = L(14, 40, 326, 40); for (let i = -3; i <= 3; i++) s += L(X(i), 35, X(i), 45) + T(X(i), 62, 50 + 10 * i) + T(X(i), 84, n(i), 'f'); return svg(340, 96, s + C(X(1.5), 40, 5, 'n') + T(X(1.5), 26, '65', 'f') + T(8, 84, 'z', 'f izq'), 'Recta con media 50 y desvío 10. El dato 65 está a 1,5 desvíos por encima'); },
      ejemplo: {
        t: 'Sofi corre 100 m en 14 s; su grupo tiene media 16 y desvío 0,8. Salta 4,5 m; su grupo tiene media 3,9 y desvío 0,4. ¿En qué se destaca más?',
        pasos: [['{[14 − 16/0,8] = −2,5}', '2,5 desvíos por debajo de la media.'], ['{[4,5 − 3,9/0,4] = 1,5}', '1,5 desvíos por encima.'], ['en la carrera', 'Tardar menos es mejor: se aparta 2,5 desvíos para el lado bueno.']]
      },
      cuidado: 'En una carrera, un valor negativo es bueno: tardó menos que la media. Pensá qué conviene antes de comparar.',
      videos: [['cual-se-destaca', '¿Cuál se destaca más?']],
      ej: [
        { tipo: 'num', ini: [62, 50, 8], rnd: () => { const s = azar(2, 10), z = elegir(-2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 2.5), m = azar(30, 80); return [m + s * z, m, s]; }, make: (x, m, s) => ({
          q: `Una lista tiene media ${m} y desvío ${s}. ¿Cuál es el valor estandarizado de ${n(x)}?`, r: (x - m) / s, pistas: ['¿Cuánto se aparta de la media?', `Se aparta ${n(x - m)}. ¿Cuántos desvíos de ${s} son?`], err: errs((x - m) / s, [x - m, 'Falta dividir por el desvío.'], [(m - x) / s, 'Revisá el signo: es el dato menos la media.']), por: `{[${n(x)} − ${m}/${s}] = ${n((x - m) / s)}}.` }) },
        { tipo: 'num', ini: [40, 6, 1.5], rnd: () => [azar(20, 90), 2 * azar(1, 6), elegir(-2.5, -1.5, -1, -0.5, 0.5, 1.5, 2.5)], make: (m, s, z) => ({
          q: `Una lista tiene media ${m} y desvío ${s}. ¿Qué dato tiene valor estandarizado ${n(z)}?`, r: m + z * s, pistas: [`Está a ${n(Math.abs(z))} desvíos, ${z < 0 ? 'por debajo' : 'por encima'} de la media.`, `Cada desvío son ${s}.`], err: errs(m + z * s, [m - z * s, 'Revisá para qué lado.'], [m + z, `Falta multiplicar por ${s}.`], [z * s, 'Eso es lo que se aparta. Falta la media.']), por: `{${m} + ${p(z)} · ${s} = ${n(m + z * s)}}.` }) },
        { tipo: 'op', ini: [75, 60, 10, 9, 7, 0.8], rnd: () => { const s = elegir(5, 10), t = elegir(0.5, 1), z = elegir(1, 1.5, 2), w = z + elegir(-.5, .5, 1); return [60 + z * s, 60, s, 6 + w * t, 6, t]; }, make: (x, m, s, y, k, t) => { const z = red((x - m) / s), w = red((y - k) / t), ok = z > w ? 0 : 1; return {
          q: `En Lengua sacó ${n(x)}; el curso tuvo media ${m} y desvío ${s}. En Historia sacó ${n(y)}; el curso tuvo media ${k} y desvío ${n(t)}. ¿Dónde se destacó más?`, ok, ops: ['En Lengua', 'En Historia', 'Igual en las dos'], pistas: ['Estandarizá las dos notas.', `En Lengua: {[${n(x)} − ${m}/${s}] = ${n(z)}}.`], err: [[1 - ok, `Los valores estandarizados son ${n(z)} y ${n(w)}.`], [2, `Los valores estandarizados son ${n(z)} y ${n(w)}.`]], por: `${n(z)} desvíos en Lengua y ${n(w)} en Historia.` }; } },
        { tipo: 'num', ini: [84, 1.5, 72], rnd: () => { const s = azar(2, 10), z = elegir(1.5, 2, 2.5, 0.5), m = 2 * azar(20, 40); return [m + s * z, z, m]; }, make: (x, z, m) => ({
          q: `El dato ${n(x)} tiene valor estandarizado ${n(z)} en una lista de media ${m}. ¿Cuánto es el desvío?`, r: (x - m) / z, pistas: ['¿Cuánto se aparta el dato de la media?', `${n(x - m)} son ${n(z)} desvíos.`], err: errs((x - m) / z, [x - m, `Eso son ${n(z)} desvíos, no uno.`], [(x - m) * z, 'Hay que dividir, no multiplicar.']), por: `{[${n(x - m)}/${n(z)}] = ${n((x - m) / z)}}.` }) },
        { tipo: 'txt', q: '¿Qué quiere decir que una temperatura tenga valor estandarizado 0?', modelo: 'Que es justo igual a la media: está a 0 desvíos de ella. No quiere decir que la temperatura sea de 0 grados.', mirar: ['Dice que es igual a la media.', 'No lo confunde con 0 grados.'] }
      ]
    },
    {
      id: 'lejos', t: 'Desigualdad de Chebyshev', sec: 'Sección 4', pag: '139 y 140', antes: ['estandar'],
      meta: 'Acotar qué parte de los datos puede estar lejos de la media.',
      esencial: [
        ['A {k} desvíos o más hay, a lo sumo, {[1/k^2]} de los datos.', 'Vale para {k > 1}. Es la desigualdad de Chebyshev.'],
        ['A 2 desvíos o más: a lo sumo {[1/4]}.', 'Entonces, por lo menos {[3/4]} están a menos de 2.'],
        ['A 3 desvíos o más: a lo sumo {[1/9]}.', ''],
        ['Vale para cualquier lista.', 'Es un tope: casi siempre hay menos.']
      ],
      fig: () => { const X = v => 170 + v * 45; let s = R(X(-2), 26, X(2) - X(-2), 24, 'cl') + L(14, 50, 326, 50); for (let i = -3; i <= 3; i++) s += L(X(i), 45, X(i), 55) + T(X(i), 72, i ? n(i) + 'σ' : 'media'); return svg(340, 84, s + T(170, 43, '75 % o más', 'f'), 'Entre dos desvíos para cada lado de la media está el 75 % de los datos, o más'); },
      ejemplo: {
        t: 'Unas lamparitas duran 1.200 horas de media, con desvío 50. ¿Qué parte puede durar 1.000 horas o menos?',
        pasos: [['{1.200 − 1.000 = 200}', 'Se aparta 200 horas.'], ['{[200/50] = 4}', 'Son 4 desvíos.'], ['{[1/4^2] = [1/16]}', 'A 4 desvíos o más hay, a lo sumo, esa parte.'], ['a lo sumo 6,25 %', 'Contando también las que duran 1.400 o más.']]
      },
      cuidado: 'La desigualdad no dice cuántos hay, sino cuántos puede haber como máximo.',
      videos: [['presupuesto-de-cuadrados', 'Un presupuesto de cuadrados']],
      ej: [
        { tipo: 'num', ini: [5], rnd: () => [elegir(2, 4, 5, 10)], make: k => ({
          q: `¿Qué porcentaje de los datos puede estar, como máximo, a ${k} desvíos o más de la media?`, r: 100 / k ** 2, u: '%', pistas: ['El tope es {[1/k^2]}.', `{[1/${k * k}]}, en porcentaje.`], err: errs(100 / k ** 2, [100 / k, 'Falta elevar al cuadrado.'], [100 - 100 / k ** 2, 'Eso es lo que hay, por lo menos, más cerca.']), por: `{[1/${k * k}] = ${n(1 / k ** 2)}}.` }) },
        { tipo: 'num', ini: [70, 5, 3], rnd: () => [azar(4, 20) * 10, azar(2, 9), azar(2, 4)], make: (m, s, k) => ({
          q: `Una lista tiene media ${m} y desvío ${s}. ¿Entre qué valores está a menos de ${k} desvíos de la media?`, r: [m - k * s, m + k * s], rot: ['Desde', 'Hasta'], pistas: [`${k} desvíos son ${k * s}.`, 'Restá y sumá eso a la media.'], err: [[[m - s, m + s], 'Eso es a un solo desvío.'], [[m - k, m + k], `Falta multiplicar por ${s}.`]].filter(z => z[0].join() !== [m - k * s, m + k * s].join()), por: `{${m} − ${k * s} = ${m - k * s}} y {${m} + ${k * s} = ${m + k * s}}.` }) },
        { tipo: 'num', ini: [200, 5], rnd: () => { const k = elegir(2, 4, 5); return [k * k * azar(4, 20), k]; }, make: (N, k) => ({
          q: `Una lista tiene ${N} datos. ¿Cuántos pueden estar, como máximo, a ${k} desvíos o más de la media?`, r: N / k ** 2, pistas: [`¿Qué parte puede estar a ${k} desvíos o más?`, `{[1/${k * k}]} de ${N}.`], err: errs(N / k ** 2, [N / k, 'La parte es {[1/k^2]}: falta elevar al cuadrado.'], [N - N / k ** 2, 'Esos son los que están más cerca, por lo menos.']), por: `{[${N}/${k * k}] = ${N / k ** 2}}.` }) },
        { tipo: 'op', ini: [80, 6, 60], rnd: () => { const s = azar(3, 9), m = azar(8, 15) * 10; return [m, s, azar(30, 60)]; }, make: (m, s, q) => ({
          q: `Una lista tiene media ${m} y desvío ${s}. Alguien dice que el ${q} % de los datos es mayor que ${m + 2 * s}. ¿Puede ser?`, ok: 1, ops: ['Sí, puede ser', 'No, es imposible', 'Depende de la lista'], pistas: [`¿A cuántos desvíos está ${m + 2 * s}?`, '¿Qué parte puede estar a 2 desvíos o más?'], err: [[0, 'A 2 desvíos o más hay, como máximo, un 25 %.'], [2, 'La desigualdad vale para cualquier lista.']], por: `Está a 2 desvíos. El máximo es 25 %, y ${q} % es más.` }) },
        { tipo: 'txt', q: '¿Por qué no puede haber muchos datos muy lejos de la media si el desvío es chico?', modelo: 'Porque cada dato lejano aporta un cuadrado enorme a la varianza. Si hubiera muchos, la varianza sería grande y el desvío también. Con un desvío chico, solo alcanza para unos pocos.', mirar: ['Habla del cuadrado de la distancia.', 'Lo relaciona con el desvío.'] }
      ]
    }
  ],

  diag: [
    { t: 'cuadrados', q: '¿Qué es el desvío estándar?', ok: 1, ops: ['El cuadrado de la varianza', 'La raíz de la varianza', 'La mitad de la varianza'], err: { 0: 'Es al revés: la varianza es el cuadrado del desvío.', 2: 'Se saca la raíz, no la mitad.' } },
    { t: 'cuadrados', q: '¿Cuál de estas listas tiene mayor varianza?', ok: 2, ops: ['5, 5, 5, 5', '4, 4, 6, 6', '1, 5, 5, 9'], err: { 0: 'Todos son iguales: la varianza es 0.', 1: 'Todos están a 1 de la media.' } },
    { t: 'calcular', q: '¿Cuánto es la varianza de 2, 4 y 6?', ok: 1, ops: ['4', '{[8/3]}', '8'], err: { 0: 'Esa es la media.', 2: 'Esa es la suma de los cuadrados. Falta dividir por 3.' } },
    { t: 'calcular', q: '¿Cuánto suman las diferencias de todos los datos con la media?', ok: 0, ops: ['0', 'La varianza', 'Depende de la lista'], err: { 1: 'Para la varianza hay que elevarlas al cuadrado.', 2: 'En cualquier lista se compensan.' } },
    { t: 'frecuencias', q: 'El 3 aparece 4 veces y el 5 aparece 6 veces. ¿Por cuánto se divide para calcular la varianza?', ok: 2, ops: ['2', '8', '10'], err: { 0: 'Hay 2 valores distintos, pero 10 datos.', 1: 'Se suman las frecuencias, no los datos.' } },
    { t: 'frecuencias', q: 'La media es 6 y la media de los cuadrados, 40. ¿Cuánto es la varianza?', ok: 0, ops: ['4', '34', '2'], err: { 1: 'Falta elevar la media al cuadrado.', 2: 'Ese es el desvío estándar.' } },
    { t: 'cambio', q: 'A todas las notas se les suma 1. ¿Qué pasa con el desvío?', ok: 1, ops: ['Aumenta 1', 'No cambia', 'Se duplica'], err: { 0: 'Eso le pasa a la media.', 2: 'La separación entre las notas es la misma.' } },
    { t: 'cambio', q: 'El desvío de una lista es 5. Todos los datos se multiplican por 4. ¿Cuál es el desvío nuevo?', ok: 2, ops: ['5', '80', '20'], err: { 0: 'Multiplicar estira las diferencias.', 1: 'Eso sería multiplicar por {4^2}. Le pasa a la varianza.' } },
    { t: 'estandar', q: 'Media 30 y desvío 4. ¿Cuál es el valor estandarizado de 22?', ok: 0, ops: ['−2', '2', '−8'], err: { 1: '22 está por debajo de la media.', 2: 'Falta dividir por el desvío.' } },
    { t: 'estandar', q: '¿Qué quiere decir un valor estandarizado de 1,5?', ok: 1, ops: ['Que el dato es 1,5', 'Que está 1,5 desvíos por encima de la media', 'Que es 1,5 veces la media'], err: { 0: 'Es una distancia medida en desvíos.', 2: 'No se compara con la media multiplicando.' } },
    { t: 'lejos', q: '¿Qué parte de los datos puede estar, como máximo, a 2 desvíos o más?', ok: 2, ops: ['La mitad', 'Un quinto', 'Un cuarto'], err: { 0: 'Es {[1/k^2]}, no {[1/k]}.', 1: 'Es {[1/2^2]}.' } },
    { t: 'lejos', q: 'Media 100 y desvío 10. ¿Dónde está, por lo menos, el 75 % de los datos?', ok: 0, ops: ['Entre 80 y 120', 'Entre 90 y 110', 'Entre 25 y 175'], err: { 1: 'Eso es a un desvío: la desigualdad no asegura nada.', 2: 'El 75 % corresponde a 2 desvíos.' } }
  ],

  examen: [
    { temas: ['calcular'], q: ['Una panadería vendió 34, 28, 31, 37 y 30 kilos de pan en cinco días.', ['Calculá la media.', 'Calculá la varianza y el desvío estándar.', '¿Qué control podés hacer en el medio?']],
      res: ['<b>a)</b> {[160/5] = 32} kilos.', '<b>b)</b> Los cuadrados son 4, 16, 1, 25 y 4: suman 50. Varianza 10 y desvío ≈ 3,2 kilos.', '<b>c)</b> Las diferencias 2, −4, −1, 5 y −2 suman 0.'], si: 'Promedia los cuadrados y da la unidad.', no: 'Dar 50 como varianza.' },
    { temas: ['cuadrados'], q: ['Dos aplicaciones estiman el tiempo de viaje. En cuatro viajes, los errores de una fueron −4, −4, 4 y 4 minutos. Los de la otra, −8, 0, 0 y 8.', ['Calculá el desvío medio de los errores de cada una.', 'Calculá las varianzas.', '¿Cuál elegirías si llegar muy tarde es grave?']],
      res: ['<b>a)</b> 4 minutos en las dos.', '<b>b)</b> 16 y 32.', '<b>c)</b> La primera: no tiene errores de 8 minutos. La varianza muestra esa diferencia.'], si: 'Relaciona la varianza con los errores grandes.', no: 'Decir que da lo mismo.' },
    { temas: ['frecuencias'], q: [`Se contaron los libros que leyeron 20 estudiantes. ${tabla(null, [['Libros', 0, 1, 2, 3], ['Estudiantes', 5, 6, 3, 6]])}`, ['Calculá la media.', 'Calculá la varianza con el atajo.', 'Calculá el desvío estándar.']],
      res: ['<b>a)</b> {[0 + 6 + 6 + 18/20] = 1,5}.', '<b>b)</b> Media de los cuadrados: {[0 + 6 + 12 + 54/20] = 3,6}. Varianza: {3,6 − 1,5^2 = 1,35}.', '<b>c)</b> {√(1,35)} ≈ 1,2 libros.'], si: 'Usa las frecuencias y divide por 20.', no: 'Dividir por 4.' },
    { temas: ['cambio'], q: ['Los precios de una librería tienen media $6.000 y desvío $1.500.', ['¿Cómo quedan si todos bajan $400?', '¿Cómo quedan si todos aumentan 30 %?']],
      res: ['<b>a)</b> Media $5.600 y desvío $1.500.', '<b>b)</b> {1,3 · 6.000 = 7.800} y {1,3 · 1500 = 1950}: media $7.800 y desvío $1.950.'], si: 'El desvío cambia solo al multiplicar.', no: 'Restar 400 al desvío.' },
    { temas: ['estandar'], q: ['Una sandía pesa 9,2 kg; las de su especie tienen media 8 y desvío 0,6. Un melón pesa 2,4 kg; los de la suya, media 1,8 y desvío 0,2.', ['¿Cuál es más grande para su especie?', '¿Cuánto pesaría una sandía tan destacada como el melón?']],
      res: ['<b>a)</b> {[9,2 − 8/0,6] = 2} y {[2,4 − 1,8/0,2] = 3}: el melón.', '<b>b)</b> {8 + 3 · 0,6 = 9,8} kg.'], si: 'Compara en desvíos y sabe volver al dato.', no: 'Comparar 1,2 kg con 0,6 kg.' },
    { temas: ['lejos'], q: ['Una máquina corta varillas con media 250 cm y desvío 0,5 cm. Sirven las que miden entre 248 y 252.', ['¿A cuántos desvíos están esos límites?', '¿Qué porcentaje puede no servir, como máximo?', 'De 800 varillas, ¿cuántas sirven, por lo menos?']],
      res: ['<b>a)</b> {[2/0,5] = 4} desvíos.', '<b>b)</b> {[1/16]}: 6,25 %.', '<b>c)</b> {800 − 50 = 750}.'], si: 'Dice "a lo sumo" y "por lo menos".', no: 'Asegurar que fallan justo 50.' }
  ]
});

CAPS[10].resumen = {
  cuadrados: [
    ['Qué mide', 'Cuánto se apartan los datos de la media. Elevar al cuadrado hace pesar más a los que están lejos.', '7, 7, 13, 13 tiene varianza 9. 4, 10, 10, 16 tiene 18. Las dos tienen media 10.', '', 'La varianza está en unidades cuadradas. El desvío, su raíz, en la unidad de los datos.'],
    ['El mejor centro', 'Si medís desde la media, los cuadrados suman lo menos posible.', 'Con 2, 3 y 7, desde 4 suman {4 + 1 + 9 = 14}. Desde 5, {9 + 4 + 4 = 17}.', '', '']
  ],
  calcular: [
    ['La cuenta, en orden', 'Media, diferencias, cuadrados, promedio, raíz.', '2, 4 y 6: media 4; cuadrados 4, 0 y 4; varianza {[8/3]}; desvío ≈ 1,6.', '', 'Control: las diferencias suman 0.']
  ],
  frecuencias: [
    ['Datos repetidos', 'Cada cuadrado se multiplica por las veces que aparece el dato. Se divide por el total de datos.', '3 aparece 4 veces y 5 aparece 6 veces: hay 10 datos.', '', 'Con clases se usa el punto medio.'],
    ['Un atajo', 'La media de los cuadrados menos el cuadrado de la media.', '2, 4 y 6: {[4 + 16 + 36/3] − 4^2 = [8/3]}.', '', 'Da la misma varianza.']
  ],
  cambio: [
    ['Correr y estirar', 'Sumar lo mismo a todos corre la lista: el desvío no cambia. Multiplicar la estira: el desvío se multiplica igual.', '1, 2, 4, 5 por 2 da 2, 4, 8, 10: el doble de separación.', 'Con {ax + b}, el desvío nuevo es {a · σ}', 'Vale con {a} positivo. La media nueva es {a} por la anterior, más {b}.']
  ],
  estandar: [
    ['A cuántos desvíos está', 'Restás la media y dividís por el desvío. Así se comparan datos de grupos distintos.', 'Media 50, desvío 10, dato 65: {[65 − 50/10] = 1,5}.', '{z = [x − media/σ]}', 'Negativo quiere decir por debajo de la media.']
  ],
  lejos: [
    ['Cuántos puede haber lejos', 'A 2 desvíos o más, como máximo un cuarto. A 3 o más, un noveno.', 'Media 100 y desvío 10: por lo menos el 75 % está entre 80 y 120.', 'A {k} desvíos o más: a lo sumo {[1/k^2]}', 'Vale para cualquier lista, con {k > 1}.']
  ]
};
CAPS[10].figs = { cambio: 0, estandar: 0, lejos: 0 };
}
