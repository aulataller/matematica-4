// Capítulo 5. No editar acá: se arma con fuentes/armar.sh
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
// Esquema de la disposición corta: coeficientes, número y resultados
const ruffini = (cs, a) => { const b = [cs[0]]; for (let i = 1; i < cs.length; i++) b.push(cs[i] + a * b[i - 1]); return { b, h: tabla(null, [['', ...cs.map(c => `<b>${n(c)}</b>`)], [n(a), '', ...b.slice(0, -1).map(v => n(a * v))], ['', ...b.map((v, i) => i === b.length - 1 ? `<b>${n(v)}</b>` : n(v))]]) }; };
CAPS[5] = conMat({
  num: 5, titulo: 'Polinomios: división, raíces y factorización', corto: 'polinomios', neg: true,
  mapa: [['dividir'], ['resto'], ['raices', 'repetidas'], ['ecuaciones', 'boceto']],
  fuera: 'Quedan afuera la división por un polinomio de grado 2 (sección 1, página 66) y las pruebas de unicidad y de las raíces fraccionarias (páginas 67 y 70): si entran, estudialas del libro.',
  previo: 'Este capítulo usa <a href="#4/signos">raíces y signo</a> (capítulo 4) y la fórmula resolvente, de Matemática 3.',
  pregunta: '¿qué medidas puede tener una caja si se conoce su volumen?',

  temas: [
    {
      id: 'dividir', t: 'División de polinomios', sec: 'Sección 1', pag: '65 a 68', antes: [],
      meta: 'Dividir por {x − a} y controlar el resultado.',
      esencial: [
        ['Dividendo = divisor · cociente + resto.', 'Igual que con los naturales. El resto es 0 o tiene menor grado que el divisor.'],
        ['Para dividir por {x − a} alcanzan los coeficientes.', 'Se llama regla de Ruffini.'],
        ['Bajá el primero. Después, multiplicá por {a} y sumá.', 'El último número es el resto.'],
        ['Si falta una potencia, poné un 0.', '{x^3 − 5} es 1, 0, 0, −5.']
      ],
      fig: () => ruffini([2, -7, 4, 5], 3).h,
      ejemplo: {
        t: 'Dividir {2x^3 − 7x^2 + 4x + 5} por {x − 3}',
        pasos: [['2, −7, 4, 5', 'Los coeficientes. Dividir por {x − 3}: {a = 3}.'], ['2', 'Baja el primero.'], ['{−7 + 3 · 2 = −1}', 'Multiplicamos por 3 y sumamos.'], ['{4 + 3 · (−1) = 1}', 'Otra vez.'], ['{5 + 3 · 1 = 8}', 'El último es el resto.'], ['{2x^2 − x + 1}, resto 8', 'El cociente tiene un grado menos.']]
      },
      cuidado: 'Si el divisor es {x + 2}, se usa {a = −2}: el número que lo hace 0.',
      videos: [['rectangulo-y-resto', 'Dividir es armar un rectángulo'], ['regla-de-ruffini', 'Bajar, multiplicar, sumar']],
      ej: [
        { tipo: 'num', ini: [3, 1, -4, 2], rnd: () => [azar(1, 4), azar(-6, 6), azar(-9, 9), elegir(-3, -2, 2, 3, 4)], make: (b, c, d, a) => { const r = val([b, c, d], a); return {
          q: `¿Cuál es el resto de dividir {${pol([b, c, d])}} por {${fac(a).slice(1, -1)}}?`, r, pistas: [`¿Qué número hace 0 al divisor?`, `Bajá ${b}. Después, {${c} + ${p(a)} · ${b} = ${c + a * b}}.`],
          err: errs(r, [val([b, c, d], -a), `Usaste ${n(-a)}. El número es el que hace 0 al divisor.`], [c + a * b, 'Ese es un coeficiente del cociente. Falta un paso.']), por: `Los resultados son ${b}, ${n(c + a * b)} y ${n(r)}. El último es el resto.` }; } },
        { tipo: 'num', ini: [2, -3, 0, 5, 2], rnd: () => [azar(1, 3), azar(-5, 5), elegir(0, azar(-5, 5)), azar(-9, 9), elegir(-2, -1, 2, 3)], make: (b, c, d, e, a) => { const { b: R } = ruffini([b, c, d, e], a); return {
          q: `Dividí {${pol([b, c, d, e])}} por {${fac(a).slice(1, -1)}}. Escribí el cociente {mx^2 + tx + s} y el resto.`, r: R, rot: ['m', 't', 's', 'Resto'],
          pistas: [`Los coeficientes son ${[b, c, d, e].map(n).join(', ')}. Fijate si falta alguna potencia.`, `Se baja ${b} y sigue {${c} + ${p(a)} · ${b} = ${R[1]}}.`], err: [[ruffini([b, c, d, e], -a).b, `Usaste ${n(-a)} en lugar de ${n(a)}.`]].filter(z => z[0].join() !== R.join()), por: `Queda ${R.map(n).join(', ')}.` }; } },
        { tipo: 'op', ini: [4, 9], rnd: () => [azar(2, 7), azar(1, 9)], make: (c, e) => ({
          q: `¿Qué coeficientes se escriben para dividir {x^4 − ${c}x^2 + ${e}} por {x − 1}?`, ok: 2, ops: [`1, −${c}, ${e}`, `4, −${2 * c}, ${e}`, `1, 0, −${c}, 0, ${e}`], pistas: ['¿Qué potencias faltan?', 'De grado 4 a 0 hay cinco lugares.'], err: [[0, 'Faltan los 0 de {x^3} y de {x}.'], [1, 'Los exponentes no se multiplican por los coeficientes.']], por: 'No hay término en {x^3} ni en {x}: van con 0.' }) },
        { tipo: 'num', ini: [2, 5, 3], rnd: () => [azar(1, 6), azar(1, 8), azar(1, 9)], make: (a, c, r) => ({
          q: `Al dividir un polinomio por {x − ${a}}, el cociente es {x + ${c}} y el resto, ${r}. ¿Cuál es el término independiente del polinomio?`, r: r - a * c, pistas: ['Escribí dividendo = divisor · cociente + resto.', `En {(x − ${a})(x + ${c}) + ${r}}, ¿qué queda sin {x}?`], err: errs(r - a * c, [-a * c, 'Falta sumar el resto.'], [r + a * c, `{−${a} · ${c}} es negativo.`]), por: `{−${a} · ${c} + ${r} = ${r - a * c}}.` }) },
        { tipo: 'txt', q: 'Es cierto que {x^2 + 6x + 11 = (x + 2)(x + 5) + (1 − x)}. ¿Por qué eso no es una división?', modelo: 'Porque el resto, 1 − x, tiene grado 1, igual que el divisor. Tiene que ser 0 o de grado menor. Todavía se puede seguir: el cociente correcto es x + 4 y el resto, 3.', mirar: ['Compara el grado del resto con el del divisor.', 'Dice que se puede seguir dividiendo.'] }
      ]
    },
    {
      id: 'resto', t: 'Teorema del resto y factorización', sec: 'Sección 2', pag: '68 y 69', antes: ['dividir'],
      meta: 'Saber el resto sin dividir y reconocer un factor.',
      esencial: [
        ['El resto de dividir {P} por {x − a} es {P(a)}.', 'Porque en {a} el divisor vale 0 y solo queda el resto.'],
        ['Si {P(a) = 0}, entonces {x − a} es factor.', 'La división es exacta. Y al revés también.'],
        ['Cada raíz permite bajar un grado.', 'Las demás raíces quedan en el cociente.'],
        ['Un polinomio de grado {n} tiene, a lo sumo, {n} raíces distintas.', 'Puede tener menos.']
      ],
      ejemplo: {
        t: '¿{x + 2} es factor de {P(x) = x^3 + 3x^2 − 4}?',
        pasos: [['{x + 2 = x − (−2)}', 'Hay que mirar {P(−2)}.'], ['{P(−2) = −8 + 12 − 4 = 0}', 'El resto es 0: es factor.'], ['{P(x) = (x + 2)(x^2 + x − 2)}', 'Dividimos con 1, 3, 0, −4 y {a = −2}.'], ['{= (x + 2)(x + 2)(x − 1)}', 'La cuadrática también se factoriza.']]
      },
      cuidado: 'Para el factor {x + 2} se reemplaza por −2, no por 2.',
      videos: [['resto-en-el-grafico', 'El resto, sin dividir']],
      ej: [
        { tipo: 'num', ini: [1, -4, 0, 7, 3], rnd: () => [azar(1, 2), azar(-5, 5), azar(-6, 6), azar(-9, 9), elegir(-3, -2, -1, 2, 3)], make: (b, c, d, e, a) => { const P = [b, c, d, e], r = val(P, a); return {
          q: `Sin dividir, ¿cuál es el resto de {${pol(P)}} por {${fac(a).slice(1, -1)}}?`, r, pistas: ['¿Qué número hace 0 al divisor?', `Calculá el valor del polinomio en ${n(a)}.`], err: errs(r, [val(P, -a), `Reemplazaste por ${n(-a)}.`], [e, 'Ese es el valor en 0.']), por: `{P(${a}) = ${r}}.` }; } },
        { tipo: 'num', ini: [2, 3], rnd: () => { const a = elegir(-3, -2, -1, 2, 3); return [a, azar(-6, 6) || 1]; }, make: (a, k) => { const e = -(a ** 3 + k * a); return {
          q: `¿Para qué valor de {k} es {${fac(a).slice(1, -1)}} factor de {x^3 + kx + ${e}}?`, r: k, pistas: [`Si es factor, el valor en ${n(a)} es 0.`, `{${p(a)}^3 + ${p(a)}k + ${e} = 0}.`], err: errs(k, [-k, 'Revisá los signos al despejar.'], [k * a, `Falta dividir por ${n(a)}.`]), por: `{${a}k = ${-(a ** 3) - e}}, así que {k = ${k}}.` }; } },
        { tipo: 'op', ini: [4, 1], rnd: () => [azar(2, 7), 1], make: a => ({
          q: `Un polinomio cumple {P(${a}) = 0}. ¿Qué es seguro?`, ok: 0, ops: [`{x − ${a}} es factor de {P}`, `{x + ${a}} es factor de {P}`, `${a} es el resto de dividir {P} por {x}`], pistas: [`¿Cuál es el resto de dividir {P} por {x − ${a}}?`, 'Si el resto es 0, la división es exacta.'], err: [[1, `Ese factor vale 0 en −${a}, no en ${a}.`], [2, `El resto de dividir por {x} es {P(0)}.`]], por: `El resto de dividir por {x − ${a}} es {P(${a}) = 0}.` }) },
        { tipo: 'num', ini: [100, 3], rnd: () => [elegir(20, 41, 50, 99, 100), azar(2, 9)], make: (k, c) => ({
          q: `¿Cuál es el resto de dividir {x^{${k}} + ${c}x} por {x + 1}?`, r: (k % 2 ? -1 : 1) - c, pistas: ['Reemplazá {x} por −1.', `{(−1)^{${k}} = ${k % 2 ? -1 : 1}}.`], err: errs((k % 2 ? -1 : 1) - c, [1 + c, 'Reemplazaste por 1.'], [(k % 2 ? 1 : -1) - c, `Revisá el signo de {(−1)^{${k}}}.`]), por: `{${k % 2 ? -1 : 1} − ${c} = ${(k % 2 ? -1 : 1) - c}}.` }) },
        { tipo: 'txt', q: '¿Puede un polinomio de grado 3 valer 0 en 1, 2, 5 y 8? Explicá.', modelo: 'No, si no es el polinomio 0. Cada raíz trae un factor de grado 1. Con cuatro raíces distintas habría cuatro factores y el producto tendría grado 4 o más.', mirar: ['Relaciona cada raíz con un factor.', 'Compara la cantidad de factores con el grado.'] }
      ]
    },
    {
      id: 'raices', t: 'Raíces enteras y racionales', sec: 'Sección 3', pag: '70 a 72', antes: ['resto'],
      meta: 'Armar la lista de candidatas y factorizar por completo.',
      esencial: [
        ['Si los coeficientes son enteros, una raíz entera divide al término independiente.', 'En {x^3 − 4x^2 + x + 6} se prueban 1, 2, 3, 6 y sus opuestos.'],
        ['Una raíz fraccionaria {[p/q]} cumple dos condiciones.', '{p} divide al término independiente y {q}, al coeficiente principal.'],
        ['Son candidatas, no raíces seguras.', 'Hay que probarlas.'],
        ['Con una raíz, dividí. Queda un grado menos.', 'Cuando llegás a grado 2, usá la fórmula resolvente.'],
        ['No te olvides del coeficiente principal.', '']
      ],
      ejemplo: {
        t: 'Factorizar {P(x) = 2x^3 + x^2 − 13x + 6}',
        pasos: [['±1, ±2, ±3, ±6, ±{[1/2]}, ±{[3/2]}', 'Divisores de 6, y sus mitades porque el principal es 2.'], ['{P(1) = −4; P(2) = 0}', '2 es raíz.'], ['{(x − 2)(2x^2 + 5x − 3)}', 'Dividimos por {x − 2}.'], ['{x = [−5 ± 7/4]}', 'Fórmula resolvente: {[1/2]} y −3.'], ['{2(x − 2)(x − [1/2])(x + 3)}', 'El 2 es el coeficiente principal.'], ['{(x − 2)(2x − 1)(x + 3)}', 'Metimos el 2 en un paréntesis.']]
      },
      cuidado: 'Que un número divida al término independiente no lo hace raíz. En el ejemplo, 1 y 3 no lo son.',
      videos: [['que-numeros-probar', 'Qué números probar']],
      ej: [
        { tipo: 'op', ini: [6], rnd: () => [elegir(6, 10, 14, 15, 21)], make: e => ({
          q: `¿Cuál de estos números no puede ser raíz de {x^3 + 2x^2 − 7x + ${e}}?`, ok: 1, ops: ['−1', '4', `−${e}`], pistas: ['¿A qué término tiene que dividir una raíz entera?', `Buscá el que no divide a ${e}.`], err: [[0, `−1 divide a ${e}: es candidata, aunque después no resulte.`], [2, `−${e} divide a ${e}: es candidata.`]], por: `4 no es divisor de ${e}.` }) },
        { tipo: 'num', ini: [1, 2, 5], rnd: () => { const l = mezclar([-5, -4, -3, -2, 2, 3, 4, 5]).slice(0, 2); return [elegir(1, -1), ...l.sort((a, b) => a - b)]; }, make: (u, v, w) => { const P = por(por([1, -u], [1, -v]), [1, -w]); return {
          q: `${n(u)} es raíz de {${pol(P)}}. ¿Cuáles son las otras dos? Escribí primero la menor.`, r: [v, w], rot: ['Menor', 'Mayor'], pistas: [`Dividí por {${fac(u).slice(1, -1)}}.`, `Queda {${pol(por([1, -v], [1, -w]))} = 0}.`],
          err: [[[-w, -v], 'Esos son los números de los factores. Las raíces tienen el signo contrario.'], [[w, v], 'Son esas, pero va primero la menor.']].filter(z => z[0].join() !== [v, w].join()), por: `Se factoriza {${fac(u)}${fac(v)}${fac(w)}}.` }; } },
        { tipo: 'num', ini: [2, 1, 3], rnd: () => elegir([2, 1, 3], [2, 1, -2], [3, 1, 2], [3, 2, -1], [2, 3, 1], [2, 5, -1], [5, 2, 1]).slice(), make: (q, r, v) => { const P = por(por([q, -r], [1, -v]), [1, 1]); return v === -1 ? { ...{
          q: `La única raíz no entera de {${pol(P)}} es una fracción positiva. ¿Cuál es?`, r: F(r, q, true), pistas: ['El numerador divide al término independiente y el denominador, al principal.', `El denominador es ${q}.`], err: [[F(q, r), 'Está al revés.'], [F(-r, q), 'Revisá el signo.']], por: `{(${q}x − ${r})} es factor.` } } : {
          q: `La única raíz no entera de {${pol(P)}} es una fracción positiva. ¿Cuál es?`, r: F(r, q, true), pistas: ['El numerador divide al término independiente y el denominador, al principal.', `−1 es raíz. Dividí por {x + 1} y seguí.`], err: [[F(q, r), 'Está al revés: el denominador divide al coeficiente principal.'], [F(-r, q), 'Revisá el signo.']], por: `Se factoriza {(x + 1)${fac(v)}(${q}x − ${r})}.` }; } },
        { tipo: 'op', ini: [3, 1, -2], rnd: () => [azar(2, 5), azar(1, 4), azar(-5, -1)], make: (a, u, v) => ({
          q: `Una cuadrática tiene coeficiente principal ${a} y raíces ${u} y ${n(v)}. ¿Cómo se factoriza?`, ok: 2, ops: [`{${fac(u)}${fac(v)}}`, `{${a}(x + ${u})(x − ${-v})}`, `{${a}${fac(u)}${fac(v)}}`], pistas: ['¿Qué término en {x^2} sale de cada opción?', 'Cada factor vale 0 en su raíz.'], err: [[0, `Falta el coeficiente principal: el término en {x^2} sería {x^2}.`], [1, 'Los signos están al revés: cada factor vale 0 en su raíz.']], por: `El término principal es {${a}x^2} y vale 0 en ${u} y en ${n(v)}.` }) },
        { tipo: 'txt', q: 'Probaste todas las candidatas enteras de {x^3 + x + 1} y ninguna sirve. ¿Podés decir que no tiene raíces reales?', modelo: 'No. Se probó que no tiene raíces enteras, y como el principal es 1, tampoco fraccionarias. Pero puede tener una irracional. En −1 vale −1 y en 0 vale 1: cambia de signo, así que hay una raíz entre −1 y 0.', mirar: ['Distingue raíces racionales de reales.', 'Usa el cambio de signo.'] }
      ]
    },
    {
      id: 'repetidas', t: 'Multiplicidad de una raíz', sec: 'Sección 4', pag: '72 a 75', antes: ['resto'],
      meta: 'Saber si el gráfico cruza el eje o solo lo toca.',
      esencial: [
        ['La multiplicidad es cuántas veces aparece el factor.', 'En {(x − 2)^3(x + 1)^2}, el 2 tiene multiplicidad 3 y el −1, 2.'],
        ['Multiplicidad impar: cruza.', 'El factor cambia de signo al pasar por la raíz.'],
        ['Multiplicidad par: toca y vuelve.', 'Una potencia par no cambia de signo.'],
        ['De cerca, una raíz doble parece una parábola.', 'Una triple, una cúbica.']
      ],
      fig: () => graf({ x: [-3, 4], y: [-5, 9, 2], fun: [[t => .5 * (t + 2) ** 2 * (t - 1) * (t - 3) * .5]], pts: [[-2, 0, 'toca', 14, 30], [1, 0, 'cruza', 8, -8], [3, 0, 'cruza', -8, -8]], alto: 210, rot: 'El gráfico toca el eje en −2 y lo cruza en 1 y en 3' }),
      ejemplo: {
        t: 'Boceto de {f(x) = −(x + 1)(x − 2)^2}',
        pasos: [['{−x · x^2 = −x^3}', 'Lejos del 0: empieza arriba y termina abajo.'], ['cruza en −1', 'Multiplicidad 1.'], ['toca en 2', 'Multiplicidad 2: no cambia de signo.'], ['{f(0) = −1 · 4 = −4}', 'Corta al eje vertical en −4.']],
        fin: 'Baja, cruza en −1, pasa por (0; −4), sube hasta tocar el eje en 2 y vuelve a bajar.'
      },
      cuidado: 'Tocar no es cambiar de signo. En una raíz doble, la función tiene el mismo signo antes y después.',
      videos: [['cruzar-o-tocar', 'Cruzar o tocar'], ['lupa-en-una-raiz', 'Una raíz bajo la lupa'], ['maximo-y-raiz-doble', 'El máximo, donde dos cortes se juntan']],
      ej: [
        { tipo: 'op', ini: [3, 4, 1], rnd: () => [azar(1, 6), elegir(2, 3, 4), azar(1, 6)], make: (a, k, b) => ({
          q: `¿Qué hace el gráfico de {(x − ${a})^${k}(x + ${b})} en {x = ${a}}?`, ok: k % 2, ops: ['Toca el eje y vuelve', 'Cruza el eje'].concat('No llega al eje'), pistas: ['¿Cuál es la multiplicidad de esa raíz?', `Una potencia de exponente ${k}, ¿cambia de signo?`], err: [[1 - k % 2, k % 2 ? 'El exponente es impar: el factor cambia de signo.' : 'El exponente es par: el factor no cambia de signo.'], [2, 'Es una raíz: ahí la salida vale 0.']], por: `La multiplicidad es ${k}: ${k % 2 ? 'impar, cruza' : 'par, toca'}.` }) },
        { tipo: 'num', ini: [2, 1, 3], rnd: () => [azar(1, 4), azar(1, 3), azar(1, 4)], make: (a, b, c) => ({
          q: `¿Cuántas veces cruza el eje horizontal el gráfico de {(x − 1)^${a} · (x + 2)^${b} · (x − 5)^${c}}?`.replace(/\^1(?=[ }])/g, ''), r: a % 2 + b % 2 + c % 2, pistas: ['Mirá qué exponentes son impares.', 'Donde el exponente es par, toca pero no cruza.'], err: errs(a % 2 + b % 2 + c % 2, [3, 'Hay tres raíces, pero en las de exponente par solo toca.'], [a + b + c, 'Ese es el grado.']), por: `Las multiplicidades son ${a}, ${b} y ${c}. Cruza donde son impares.` }) },
        { tipo: 'num', ini: [-1, 3, 18], rnd: () => { const u = elegir(-3, -2, -1, 1, 2), v = elegir(3, 4), a = elegir(-2, -1, 2, 3); return [u, v, a * u * u * v * v]; }, make: (u, v, z) => { const a = z / (u * u * v * v); return {
          q: `Una polinómica de grado 4 toca al eje en ${n(u)} y en ${v} sin cruzarlo, y vale ${n(z)} en 0. ¿Cuál es el coeficiente principal?`, r: a, pistas: ['Si toca en dos puntos y el grado es 4, las dos raíces son dobles.', `{a · ${p(-u)}^2 · ${p(-v)}^2 = ${z}}.`], err: errs(a, [z / (u * v), 'Las raíces son dobles: los factores van al cuadrado.'], [-a, 'Revisá los signos: los cuadrados son positivos.']), por: `{a = [${z}/${u * u * v * v}] = ${a}}.` }; } },
        { tipo: 'op', ini: [2, 5], rnd: () => { const a = azar(1, 4); return [a, a + azar(2, 5)]; }, make: (a, b) => ({
          q: `¿Dónde es negativa {f(x) = (x − ${a})^2(x − ${b})}?`, ok: 0, ops: [`Para {x < ${b}}, salvo en ${a}`, `Entre ${a} y ${b}`, `Para {x < ${a}}`], pistas: ['El cuadrado no cambia el signo.', `El signo lo decide {x − ${b}}.`], err: [[1, `Antes de ${a} también es negativa: ahí no cambia de signo.`], [2, `Entre ${a} y ${b} también es negativa.`]], por: `En ${a} vale 0. En las demás entradas menores que ${b} es negativa.` }) },
        { tipo: 'txt', q: '¿Por qué el gráfico de {(x − 3)^2(x + 1)} no cruza el eje en 3?', modelo: 'Cerca de 3, x + 1 vale casi 4: es positivo de los dos lados. Y (x − 3) al cuadrado es positivo antes y después de 3. El producto no cambia de signo: el gráfico toca el eje y sigue arriba.', mirar: ['Dice que el cuadrado no cambia de signo.', 'Tiene en cuenta el otro factor.'] }
      ]
    },
    {
      id: 'ecuaciones', t: 'Ecuaciones e inecuaciones polinómicas', sec: 'Sección 5', pag: '75 y 76', antes: ['raices', 'repetidas'],
      meta: 'Resolver sin perder soluciones.',
      esencial: [
        ['Llevá todo a un miembro y factorizá.', 'Un producto es 0 solo si algún factor es 0.'],
        ['No dividas por algo que puede valer 0.', 'En {x^3 = 9x}, al dividir por {x} se pierde la solución 0.'],
        ['En una inecuación, mirá el signo del producto.', 'Marcá las raíces y estudiá cada intervalo.'],
        ['Los extremos entran solo si la desigualdad acepta el igual.', '']
      ],
      ejemplo: {
        t: 'Resolver {x^3 ≤ 5x^2 − 4x}',
        pasos: [['{x^3 − 5x^2 + 4x ≤ 0}', 'Todo a un miembro.'], ['{x(x^2 − 5x + 4) ≤ 0}', 'Factor común {x}.'], ['{x(x − 1)(x − 4) ≤ 0}', 'Raíces 0, 1 y 4.'], ['−, +, −, +', 'Los signos, de izquierda a derecha.'], ['({−∞; 0}] ∪ [1; 4]', 'Donde es negativo o 0.']]
      },
      cuidado: 'Que {x(x − 2) = 3} no quiere decir que {x = 3} o {x − 2 = 3}. Eso vale solo si el producto es 0.',
      videos: [['signo-de-cada-tramo', 'Primero, todo a un miembro']],
      ej: [
        { tipo: 'num', ini: [3], rnd: () => [azar(2, 12)], make: a => ({
          q: `¿Cuáles son las tres soluciones de {x^3 = ${a * a}x}? Escribilas de menor a mayor.`, r: [-a, 0, a], rot: ['Menor', 'Del medio', 'Mayor'], pistas: ['No dividas por {x}: llevá todo a un miembro.', `{x(x^2 − ${a * a}) = 0}.`], err: [[[a, 0, -a], 'Son esas. Va primero la menor.']], por: `{x(x + ${a})(x − ${a}) = 0}.` }) },
        { tipo: 'num', ini: [2, 7], rnd: () => { const u = azar(1, 6); return [u, u + azar(1, 6)]; }, make: (u, v) => ({
          q: `Una de las soluciones de {x^3 + ${u * v}x = ${u + v}x^2} es 0. ¿Cuáles son las otras dos?`, r: [u, v], rot: ['Menor', 'Mayor'], pistas: ['Llevá todo a un miembro y sacá factor común {x}.', `{x^2 − ${u + v}x + ${u * v} = 0}.`], err: [[[-v, -u], 'Revisá los signos: suman un número positivo.'], [[v, u], 'Son esas. Va primero la menor.']], por: `{x(x − ${u})(x − ${v}) = 0}.` }) },
        { tipo: 'op', ini: [2, 6], rnd: () => { const u = azar(1, 5); return [u, u + azar(2, 5)]; }, make: (u, v) => ({
          q: `¿Cuál es la solución de {x(x − ${u})(x − ${v}) > 0}?`, ok: 1, ops: [`(${u}; ${v})`, `(0; ${u}) ∪ ({${v}; +∞})`, `({−∞; 0}) ∪ (${u}; ${v})`], pistas: ['Marcá 0 y las otras dos raíces en una recta.', `Después de ${v} los tres factores son positivos.`], err: [[0, `Entre ${u} y ${v} hay un solo factor negativo.`], [2, 'Esos son los intervalos donde es negativo.']], por: 'Los signos son −, +, −, +.' }) },
        { tipo: 'num', ini: [3, 2], rnd: () => [azar(2, 7), azar(1, 4)], make: (a, h) => ({
          q: `Un prisma tiene base cuadrada y su altura es ${h} cm mayor que el lado de la base. El volumen es ${a * a * (a + h)} cm³. ¿Cuánto mide el lado?`, r: a, u: 'cm', pistas: [`La ecuación es {x^2(x + ${h}) = ${a * a * (a + h)}}.`, `Buscá una raíz entera entre los divisores de ${a * a * (a + h)}.`], err: errs(a, [a + h, 'Esa es la altura.'], [a * a, 'Esa es el área de la base.']), por: `{${a}^2 · ${a + h} = ${a * a * (a + h)}}. Un lado mayor daría más volumen y uno menor, menos: es el único.` }) },
        { tipo: 'txt', q: 'Alguien resuelve {x^3 = 4x^2} dividiendo por {x^2} y contesta {x = 4}. ¿Qué perdió?', modelo: 'Perdió la solución x = 0. Dividir por x al cuadrado solo vale si x no es 0. Conviene pasar todo a un miembro: x² (x − 4) = 0, que da 0 y 4.', mirar: ['Encuentra la solución 0.', 'Dice por qué no se puede dividir.'] }
      ]
    },
    {
      id: 'boceto', t: 'De la fórmula al gráfico', sec: 'Subsección 4.3', pag: '74 y 75', antes: ['raices', 'repetidas'],
      meta: 'Factorizar un polinomio y dibujar su gráfico sin una tabla larga.',
      esencial: [
        ['Primero, factorizá.', 'Buscá una raíz entre los divisores del término independiente y dividí.'],
        ['Con cada raíz, mirá su multiplicidad.', 'Impar: el gráfico cruza. Par: toca y vuelve.'],
        ['El término principal dice qué pasa lejos.', 'Grado par: los dos lados iguales. Grado impar: uno arriba y otro abajo.'],
        ['El valor en 0 da el corte vertical.', 'Es el término independiente.'],
        ['El signo por tramos controla el dibujo.', 'Cambia solo al pasar por una raíz de multiplicidad impar.']
      ],
      fig: () => graf({ x: [-4, 3], y: [-4, 12, 4], fun: [[t => (t - 1) ** 2 * (t + 3)]], pts: [[-3, 0, 'cruza', -8, -8], [1, 0, 'toca', 6, -10], [0, 3, '3', 9, -4]], alto: 210, rot: 'Una cúbica que cruza el eje en −3, sube, baja hasta tocarlo en 1 y vuelve a subir. Corta al eje vertical en 3' }),
      ejemplo: {
        t: 'Dibujar {f(x) = x^3 + x^2 − 5x + 3}',
        pasos: [['{f(1) = 1 + 1 − 5 + 3 = 0}', 'Probamos con los divisores de 3. El 1 es raíz.'], ['{(x − 1)(x^2 + 2x − 3)}', 'Dividimos por {x − 1}.'], ['{(x − 1)^2(x + 3)}', 'El trinomio también tiene un factor {x − 1}.'], ['1 doble, −3 simple', 'En 1 toca. En −3 cruza.'], ['{x^3}', 'Es el término principal: viene de abajo y termina arriba.'], ['{f(0) = 3}', 'El corte vertical. Con eso alcanza para el boceto.']]
      },
      cuidado: 'Que un número sea raíz no dice si el gráfico cruza. Fijate cuántas veces aparece su factor.',
      videos: [['boceto-con-dos-raices', 'Un gráfico con pocos datos']],
      ej: [
        { tipo: 'num', ini: [2, 1, 3], rnd: () => { let l; do l = [elegir(-3, -2, -1, 1, 2, 3), azar(1, 3), azar(1, 5)]; while (l[0] === -l[2]); return l; }, make: (a, k, b) => { const r = (-a) ** k * b; return {
          q: `¿En qué altura corta al eje vertical el gráfico de {${fac(a)}${k > 1 ? `^${k}` : ''}(x + ${b})}?`, r, pistas: ['¿Qué entrada tienen los puntos de ese eje?', `Reemplazá {x} por 0: {(${n(-a)})${k > 1 ? `^${k}` : ''} · ${b}}.`], err: errs(r, [-r, 'Revisá el signo de la potencia.'], [-a * b, 'Falta la multiplicidad: ese factor está elevado.'], [a, 'Esa es una raíz: ahí corta al eje horizontal.']), por: `{(${n(-a)})${k > 1 ? `^${k}` : ''} · ${b} = ${n(r)}}.` }; } },
        { tipo: 'op', ini: [3, 1, 4, 2], rnd: () => { const k = [1, 2, 3, 4]; let a, b; do { a = azar(-5, 5); b = azar(1, 6); } while (!a || a === -b); return [a, elegir(...k), b, azar(1, 2)]; }, make: (a, k, b, j) => ({
          q: `¿Qué hace el gráfico de {${fac(a)}${k > 1 ? `^${k}` : ''}(x + ${b})${j > 1 ? `^${j}` : ''}} en {x = ${n(a)}}?`, ok: k % 2 ? 0 : 1, ops: ['Cruza el eje', 'Toca el eje y vuelve', 'No llega al eje'], pistas: [`¿Cuántas veces aparece el factor {${fac(a).slice(1, -1)}}?`, `Multiplicidad ${k}: ¿par o impar?`], err: [[k % 2, `La multiplicidad de ${n(a)} es ${k}, que es ${k % 2 ? 'impar' : 'par'}.`], [2, `${n(a)} es raíz: ahí vale 0.`]], por: `Multiplicidad ${k}, ${k % 2 ? 'impar: cambia de signo y cruza' : 'par: no cambia de signo'}.` }) },
        { tipo: 'num', ini: [3, -2], rnd: () => { let a, b; do { a = azar(-3, 4); b = azar(-6, 6); } while (!a || (a === 2 && b === -4) || !b || a === b || (a === 1 && b === -3) || (a === 2 && b === -1)); return [a, b]; }, make: (a, b) => ({
          q: `{${pol(por(por([1, -a], [1, -a]), [1, -b]))}} tiene una raíz doble en ${n(a)}. ¿Cuál es la otra raíz?`, r: b, pistas: [`Dividí dos veces por {${fac(a).slice(1, -1)}}.`, `También podés mirar el término independiente: es {−(${n(a)})^2} por la otra raíz.`], err: errs(b, [-b, 'Revisá el signo: el factor es {x} menos la raíz.'], [-a * a * b, 'Ese es el término independiente.']), por: `Queda {${fac(a)}^2${fac(b)}}.` }) },
        { tipo: 'op', ini: [1], rnd: () => [azar(0, 3)], make: k => { const l = [['x^4 − 9x^2', 0], ['−2x^4 + 5x^3', 1], ['3x^5 − x^4', 2], ['x^3 − 20x^2', 2]][k]; return {
          q: `Lejos del 0, ¿cómo termina el gráfico de {${l[0]}}?`, ok: l[1], ops: ['Sube de los dos lados', 'Baja de los dos lados', 'Baja a la izquierda y sube a la derecha'], pistas: ['Lejos manda el término de mayor grado.', '¿El grado es par o impar? ¿El coeficiente es positivo?'], err: [0, 1, 2].filter(i => i !== l[1]).map(i => [i, 'Mirá solo el término de mayor grado, con su signo.']), por: `Manda {${l[0].split(' ')[0]}}.` }; } },
        { tipo: 'txt', q: 'Una polinómica tiene término principal {x^4} y raíces −2 y 3. En −2 cruza el eje. ¿Qué tiene que hacer en 3, si no hay otras raíces? Hacé el boceto.', modelo: 'También cruza. Lejos es positiva de los dos lados. Si en −2 cambia de signo, tiene que volver a cambiar para terminar positiva, y solo puede hacerlo en 3. Las dos multiplicidades son impares y suman 4 o menos: por ejemplo, 1 y 3.', mirar: ['Usa el signo a los dos lados.', 'Concluye que en 3 también cambia de signo.'] }
      ]
    }
  ],

  diag: [
    { t: 'dividir', q: 'Para dividir por {x + 4} con la disposición corta, ¿qué número se usa?', ok: 1, ops: ['4', '−4', '1'], err: { 0: 'Es el número que hace 0 al divisor.', 2: 'Ese es el coeficiente de {x}.' } },
    { t: 'dividir', q: '¿Cuál es el cociente de dividir {x^2 + 5x + 9} por {x + 2}?', ok: 0, ops: ['{x + 3}', '{x + 7}', '{x + 5}'], err: { 1: 'Se usa −2: {5 − 2 = 3}.', 2: 'El 5 hay que sumarlo con {−2 · 1}.' } },
    { t: 'resto', q: '¿Cuál es el resto de dividir {x^3 − 2x + 1} por {x − 2}?', ok: 2, ops: ['−3', '0', '5'], err: { 0: 'Reemplazaste por −2.', 1: 'En 2 vale {8 − 4 + 1}.' } },
    { t: 'resto', q: 'Si {P(−3) = 0}, ¿qué factor tiene {P}?', ok: 0, ops: ['{x + 3}', '{x − 3}', '{3x}'], err: { 1: 'Ese vale 0 en 3, no en −3.', 2: 'Ese vale 0 en 0.' } },
    { t: 'raices', q: '¿Qué enteros pueden ser raíces de {x^3 − 2x^2 + 5}?', ok: 2, ops: ['1, 2 y sus opuestos', 'Cualquiera', '1, 5 y sus opuestos'], err: { 0: 'Tienen que dividir al término independiente, 5.', 1: 'Una raíz entera divide al término independiente.' } },
    { t: 'raices', q: '2 es raíz de {x^3 − 6x^2 + 11x − 6}. Al dividir queda {x^2 − 4x + 3}. ¿Cuáles son las otras raíces?', ok: 1, ops: ['−1 y −3', '1 y 3', '4 y 3'], err: { 0: 'Suman 4 y su producto es 3: son positivas.', 2: 'Esos son coeficientes, no raíces.' } },
    { t: 'repetidas', q: '¿Qué hace el gráfico de {(x − 5)^2(x + 1)} en 5?', ok: 0, ops: ['Toca el eje y vuelve', 'Cruza el eje', 'No llega al eje'], err: { 1: 'El exponente 2 es par: no cambia de signo.', 2: '5 es raíz: ahí vale 0.' } },
    { t: 'repetidas', q: '¿Qué multiplicidad tiene la raíz 0 en {x^3(x − 1)}?', ok: 2, ops: ['0', '1', '3'], err: { 0: 'Ese es el valor de la raíz.', 1: 'Esa es la de la raíz 1.' } },
    { t: 'ecuaciones', q: '¿Cuántas soluciones tiene {x^3 = 16x}?', ok: 1, ops: ['1', '3', '2'], err: { 0: 'Son 0, 4 y −4.', 2: 'Falta alguna: {x(x + 4)(x − 4) = 0}.' } },
    { t: 'ecuaciones', q: '¿Dónde es {(x − 1)(x − 6) < 0}?', ok: 0, ops: ['Entre 1 y 6', 'Antes de 1 y después de 6', 'Antes de 6'], err: { 1: 'Ahí los dos factores tienen el mismo signo: el producto es positivo.', 2: 'Antes de 1 los dos son negativos: el producto es positivo.' } },
    { t: 'boceto', q: '¿Cuántas veces cruza el eje el gráfico de {(x − 4)^2(x + 1)}?', ok: 0, ops: ['Una', 'Dos', 'Tres'], err: { 1: 'En 4 la raíz es doble: toca y vuelve.', 2: 'El grado es 3, pero en 4 no cruza.' } },
    { t: 'boceto', q: 'Para dibujar un polinomio sin una tabla larga, ¿qué conviene hacer primero?', ok: 1, ops: ['Calcular diez puntos', 'Factorizarlo', 'Dibujar una parábola'], err: { 0: 'Con pocos datos bien elegidos alcanza: raíces, signo y corte vertical.', 2: 'Solo los de grado 2 son parábolas.' } }
  ],

  examen: [
    { temas: ['dividir'], q: ['', ['Dividí {3x^3 + 4x^2 − 6} por {x + 2}.', 'Comprobá el resultado.', '¿Puede dar resto {x + 1} una división por {x + 2}?']],
      res: ['<b>a)</b> Con 3, 4, 0, −6 y −2 queda 3, −2, 4, −14. Cociente {3x^2 − 2x + 4}, resto −14.', '<b>b)</b> {(x + 2)(3x^2 − 2x + 4) − 14 = 3x^3 + 4x^2 + 0x + 8 − 14}, que es el dividendo.', '<b>c)</b> No. El resto tiene que tener menor grado que el divisor: es un número.'], si: 'Pone el 0 del término que falta y usa −2.', no: 'Escribir 3, 4, −6.' },
    { temas: ['resto'], q: ['Sea {P(x) = x^3 + kx − 10}.', ['¿Para qué {k} es {x − 2} factor de {P}?', 'Con ese {k}, ¿cuál es el resto de dividir {P} por {x + 1}?']],
      res: ['<b>a)</b> {8 + 2k − 10 = 0}: {k = 1}.', '<b>b)</b> {P(−1) = −1 − 1 − 10 = −12}.'], si: 'Usa {P(2) = 0} y {P(−1)}.', no: 'Reemplazar por −2 para el factor {x − 2}.' },
    { temas: ['raices'], q: ['Sea {P(x) = 3x^3 − 2x^2 − 7x − 2}.', ['Escribí las candidatas a raíces racionales.', 'Encontrá todas las raíces.', 'Escribilo factorizado.']],
      res: ['<b>a)</b> ±1, ±2, ±{[1/3]}, ±{[2/3]}.', '<b>b)</b> {P(−1) = 0}. Al dividir queda {3x^2 − 5x − 2}, con raíces 2 y {−[1/3]}.', '<b>c)</b> {(x + 1)(x − 2)(3x + 1)}.'], si: 'Conserva el coeficiente principal.', no: 'Escribir {(x + 1)(x − 2)(x + [1/3])}.' },
    { temas: ['repetidas'], q: ['La función es {f(x) = (x + 3)^2(x − 1)(x − 4)}.', ['¿Cuáles son las raíces y sus multiplicidades?', '¿Dónde cruza y dónde toca?', '¿Dónde es negativa?', 'Hacé el boceto.']],
      res: ['<b>a)</b> −3, doble; 1 y 4, simples.', '<b>b)</b> Toca en −3; cruza en 1 y en 4.', '<b>c)</b> Entre 1 y 4.', '<b>d)</b> Baja desde arriba, toca en −3, sube, corta al eje vertical en 36, cruza en 1 hacia abajo y en 4 hacia arriba.'], si: 'El boceto respeta que en −3 no cambia el signo.', no: 'Cruzar el eje en −3.' },
    { temas: ['ecuaciones'], q: ['', ['Resolvé {x^3 = 2x^2 + 15x}.', 'Resolvé {x^3 > 2x^2 + 15x}.']],
      res: ['<b>a)</b> {x(x^2 − 2x − 15) = x(x − 5)(x + 3) = 0}: −3, 0 y 5.', '<b>b)</b> Los signos son −, +, −, +: (−3; 0) ∪ ({5; +∞}).'], si: 'Conserva la solución 0 y estudia los signos.', no: 'Dividir por {x}.' },
    { temas: ['raices', 'ecuaciones'], q: ['Una pileta con forma de prisma tiene 2 m más de largo que de ancho y 1 m menos de profundidad que de ancho. Entran 30 m³ de agua.', ['Escribí la ecuación con el ancho {x}.', 'Encontrá las medidas.', '¿Hay otra pileta posible? Justificá.']],
      res: ['<b>a)</b> {x(x + 2)(x − 1) = 30}, o {x^3 + x^2 − 2x − 30 = 0}, con {x > 1}.', '<b>b)</b> {x = 3}: 3 m de ancho, 5 m de largo y 2 m de profundidad.', '<b>c)</b> No. Al dividir por {x − 3} queda {x^2 + 4x + 10}, que no tiene raíces reales.'], si: 'Contesta con las tres medidas y revisa el cociente.', no: 'Dar solo {x = 3}, sin volver al problema.' }
  ]
});

CAPS[5].resumen = {
  dividir: [
    ['Qué quiere decir dividir', 'Es escribir el polinomio como divisor por cociente, más un resto de menor grado.', '{x^2 + 5x + 9 = (x + 2)(x + 3) + 3}', '{P(x) = D(x) · C(x) + R(x)}', 'Igual que con los números: 17 = 5 · 3 + 2.'],
    ['Bajar, multiplicar, sumar', 'Para dividir por {x − a} alcanzan los coeficientes. Bajás el primero, lo multiplicás por {a} y sumás el que sigue.', '2, −7, 4, 5 con 3 da 2, −1, 1, 8. El último, 8, es el resto.', '', 'Si falta una potencia va un 0. Es la regla de Ruffini.']
  ],
  resto: [
    ['El resto sin dividir', 'Reemplazás {x} por el número que hace 0 al divisor.', 'El resto de {x^3 − 2x + 1} por {x − 2} es {8 − 4 + 1 = 5}.', 'Resto de dividir {P} por {x − a}: {P(a)}', 'Se llama teorema del resto.'],
    ['Raíz y factor van juntos', 'Si en un número el polinomio vale 0, la división es exacta. Y al revés.', '{x^2 − 5x + 6} vale 0 en 2: {(x − 2)(x − 3)}.', '{P(a) = 0} si y solo si {x − a} es factor', 'Por eso un polinomio de grado {n} tiene, a lo sumo, {n} raíces.']
  ],
  raices: [
    ['Qué números probar', 'Si los coeficientes son enteros, una raíz entera divide al término sin {x}.', 'En {x^3 − 2x^2 + 5} solo se prueban 1, 5 y sus opuestos.', '', 'Son candidatas: hay que probarlas.'],
    ['Las raíces con fracción', 'El numerador divide al término sin {x} y el denominador, al coeficiente principal.', '{2x − 1} vale 0 en {[1/2]}: el 1 sale del final y el 2, del principio.', 'Si {[p/q]} es raíz, {p} divide a {a_0} y {q} divide a {a_n}', 'La fracción tiene que estar simplificada.'],
    ['Factorizar paso a paso', 'Encontrás una raíz, dividís y seguís con el cociente.', '{x^3 − 6x^2 + 11x − 6 = (x − 2)(x^2 − 4x + 3) = (x − 2)(x − 1)(x − 3)}', '', 'El coeficiente principal queda como factor.']
  ],
  repetidas: [
    ['Cruza o toca', 'Si el factor aparece una cantidad impar de veces, el gráfico cruza el eje. Si aparece una cantidad par, lo toca y vuelve.', '{0,25(x + 2)^2(x − 1)(x − 3)} toca en −2 y cruza en 1 y en 3.', '', 'Esa cantidad se llama multiplicidad.']
  ],
  ecuaciones: [
    ['Producto igual a 0', 'Pasás todo a un miembro y factorizás. Cada factor da sus soluciones.', '{x^3 = 9x}: {x(x − 3)(x + 3) = 0} da 0, 3 y −3.', '{A · B = 0} solo si {A = 0} o {B = 0}', 'Dividir por {x} hace perder la solución 0.'],
    ['Inecuaciones', 'Con todo en un miembro, buscás dónde el producto es positivo o negativo.', '{(x − 1)(x − 6) < 0} entre 1 y 6: ahí un factor es positivo y el otro, negativo.', '', 'Los extremos entran si la desigualdad acepta el igual.']
  ],
  boceto: [
    ['Dibujar un polinomio', 'Se factoriza, se mira cada raíz, qué pasa lejos y cuánto vale en 0.', '{x^3 + x^2 − 5x + 3 = (x − 1)^2(x + 3)}: cruza en −3, toca en 1 y pasa por la altura 3.', '', 'Multiplicidad impar, cruza. Par, toca.']
  ]
};
CAPS[5].figs = { repetidas: 0, boceto: 0 };
}
