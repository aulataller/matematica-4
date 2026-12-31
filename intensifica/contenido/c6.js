// Capítulo 6. No editar acá: se arma con fuentes/armar.sh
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
CAPS[6] = conMat({
  num: 6, titulo: 'Funciones racionales: asíntotas y ecuaciones', corto: 'funciones racionales', neg: true,
  mapa: [['hiperbola'], ['homografica', 'reciproca'], ['huecos'], ['ecuaciones', 'completo']],
  fuera: 'Queda afuera la condición general para que un cociente de dos lineales sea una hipérbola (sección 2, página 82): si entra, estudiala del libro.',
  previo: 'Este capítulo usa <a href="#5/dividir">dividir</a> y <a href="#5/raices">factorizar polinomios</a> (capítulo 5).',
  pregunta: '¿se puede llegar al 0 % agregando agua?',

  temas: [
    {
      id: 'hiperbola', t: 'Traslaciones de la hipérbola', sec: 'Sección 1', pag: '79 a 81', antes: [],
      meta: 'Leer las asíntotas en la fórmula y dibujar el gráfico.',
      esencial: [
        ['{y = [k/x − h] + v} es la hipérbola {[k/x]} trasladada.', 'Se corre {h} hacia la derecha y sube {v}.'],
        ['La recta {x = h} es asíntota vertical.', 'Cerca de {h} se divide por algo casi 0: la salida se hace enorme.'],
        ['La recta {y = v} es asíntota horizontal.', 'Lejos, la fracción es casi 0.'],
        ['El dominio son todos los reales menos {h}.', 'La imagen, todos menos {v}.'],
        ['Con {k} negativo, las ramas pasan a los otros dos cuadrantes.', '']
      ],
      fig: () => graf({ x: [-4, 6], y: [-4, 6, 2], fun: [[t => 2 / (t - 1) + 1]], asin: { v: [1], h: [1] }, pts: [[1, 1, '(1; 1)', 8, -6, 1]], alto: 220, rot: 'Hipérbola con asíntotas x = 1 e y = 1' }),
      ejemplo: {
        t: 'Graficar {f(x) = [8/x − 2] − 4}',
        pasos: [['{x = 2}', 'Anula el denominador: asíntota vertical.'], ['{y = −4}', 'Lo que se suma: asíntota horizontal.'], ['{f(0) = −4 − 4 = −8}', 'Corta al eje vertical en −8.'], ['{[8/x − 2] = 4}, {x = 4}', 'La salida es 0: corta al horizontal en 4.']],
        fin: 'Dibujamos las dos asíntotas y una rama a cada lado de {x = 2}.'
      },
      cuidado: 'En {[5/x + 3]} la asíntota vertical es {x = −3}, no {x = 3}. Es la entrada que hace 0 al denominador.',
      videos: [['mover-una-hiperbola', 'Mover una hipérbola']],
      ej: [
        { tipo: 'num', ini: [7, -2, 5], rnd: () => [azar(2, 9), azar(-7, 7) || 3, azar(-8, 8) || 4], make: (k, h, v) => ({
          q: `La función es {y = [${k}/${fac(h).slice(1, -1)}] + ${v}}. ¿Cuáles son sus asíntotas?`, r: [h, v], rot: ['Vertical, {x =}', 'Horizontal, {y =}'], pistas: ['¿Qué entrada hace 0 al denominador?', 'Lejos, la fracción es casi 0. ¿Qué queda?'],
          err: [[[-h, v], 'Revisá el signo: es la entrada que hace 0 al denominador.'], [[v, h], 'Están al revés.']].filter(z => z[0].join() !== [h, v].join()), por: `El denominador se anula en ${n(h)}. Lejos queda ${n(v)}.` }) },
        { tipo: 'num', ini: [2, 3, 1, 8], rnd: () => { const h = azar(-4, 4), v = azar(-5, 5), d = elegir(-2, -1, 2, 3), k = d * (azar(1, 4) * elegir(1, -1)); return [h, v, h + d, v + k / d]; }, make: (h, v, x, y) => ({
          q: `Una hipérbola {y = [k/x − h] + v} tiene asíntotas {x = ${h}} e {y = ${v}}, y pasa por (${n(x)}; ${n(y)}). ¿Cuánto vale {k}?`, r: (y - v) * (x - h), pistas: ['Reemplazá las asíntotas y el punto.', `{${y} = [k/${x - h}] + ${v}}.`], err: errs((y - v) * (x - h), [y - v, `Falta multiplicar por ${n(x - h)}.`], [-(y - v) * (x - h), 'Revisá los signos.'], [y * (x - h), `Falta restar ${n(v)}.`]), por: `{k = (${y} − ${p(v)}) · ${p(x - h)} = ${(y - v) * (x - h)}}.` }) },
        { tipo: 'num', ini: [6, 4, 3], rnd: () => { const v = elegir(-4, -3, -2, 2, 3, 4), d = elegir(-3, -2, 2, 3, 4), h = azar(-4, 4); return [-v * d, h, v]; }, make: (k, h, v) => { const x = h - k / v; return {
          q: `¿Dónde corta al eje horizontal {y = [${k}/${h ? fac(h).slice(1, -1) : 'x'}] + ${v}}?`, r: x, pistas: ['En el eje horizontal la salida es 0.', `La fracción tiene que valer ${n(-v)}.`], err: errs(x, [h + k / v, 'La fracción tiene que valer lo opuesto de lo que se suma.'], [h, 'Esa es la asíntota vertical.'], [-k / v, 'Ese es el valor del denominador. Falta despejar {x}.']), por: `El denominador vale {[${k}/${-v}] = ${-k / v}}, así que {x = ${x}}.` }; } },
        { tipo: 'num', ini: [300000, 2000, 2500], rnd: () => { const c = elegir(1000, 1200, 2000, 3000), d = elegir(250, 500, 750), q = elegir(200, 300, 400, 600); return [d * q, c, c + d]; }, make: (F0, c, t) => ({
          q: `Estampar remeras cuesta $${n(F0)} de preparación y $${n(c)} por remera. ¿Con cuántas remeras el costo de cada una es $${n(t)}?`, r: F0 / (t - c), pistas: ['La preparación se reparte entre todas las remeras.', `{[${F0}/x] + ${c} = ${t}}.`], err: errs(F0 / (t - c), [red(F0 / t, 4), `Falta descontar los $${n(c)} de cada remera.`], [t - c, 'Eso es lo que aporta cada una a la preparación.']), por: `{[${F0}/x] = ${t - c}}, así que {x = ${F0 / (t - c)}}.` }) },
        { tipo: 'txt', q: 'En {y = [3/x − 1] + 5}, ¿por qué la salida nunca es 5?', modelo: 'Para que dé 5, la fracción tendría que valer 0. Pero una fracción vale 0 solo si el numerador es 0, y acá es 3. La salida se acerca a 5 tanto como se quiera, sin llegar.', mirar: ['Habla del numerador.', 'Distingue acercarse de llegar.'] }
      ]
    },
    {
      id: 'homografica', t: 'Función homográfica', sec: 'Sección 2', pag: '81 a 84', antes: ['hiperbola'],
      meta: 'Llevar el cociente a la forma de una hipérbola movida.',
      esencial: [
        ['Dividí numerador por denominador.', 'Queda cociente + {[resto/divisor]}: una hipérbola movida.'],
        ['La asíntota vertical está donde se anula el denominador.', ''],
        ['La horizontal es el cociente de los coeficientes de {x}.', 'En {[6x + 1/2x − 5]} es {y = 3}.'],
        ['Corta al eje horizontal donde se anula el numerador.', ''],
        ['Se llama función homográfica.', 'Si se puede simplificar y queda una constante, no lo es.']
      ],
      ejemplo: {
        t: 'Llevar {[3x + 2/x − 4]} a la forma de hipérbola movida',
        pasos: [['{3x + 2 = 3(x − 4) + 14}', 'Dividendo = divisor · cociente + resto.'], ['{[3x + 2/x − 4] = 3 + [14/x − 4]}', 'Dividimos los dos miembros por {x − 4}.'], ['{x = 4; y = 3}', 'Las asíntotas.'], ['{f(0) = −[1/2]}', 'Corta al eje vertical en {−[1/2]} y al horizontal en {−[2/3]}.']]
      },
      cuidado: 'La asíntota horizontal sale de los coeficientes de {x}, no de los números sueltos.',
      videos: [['hiperbola-escondida', 'Una hipérbola escondida']],
      ej: [
        { tipo: 'num', ini: [5, 3, 2], rnd: () => [azar(2, 7), azar(-8, 8) || 1, azar(-6, 6) || 2], make: (a, b, h) => ({
          q: `Escribí {[${a}x + ${b}/${fac(h).slice(1, -1)}]} como {c + [k/${fac(h).slice(1, -1)}]}.`, r: [a, b + a * h], rot: ['c', 'k'], pistas: ['Dividí. {c} es el cociente.', `{${a}${fac(h)}} da {${a}x + ${-a * h}}. ¿Cuánto falta para {${a}x + ${b}}?`], err: [[[a, b], 'El {k} es el resto de la división.'], [[a, b - a * h], 'Revisá el signo del resto.']].filter(z => z[0].join() !== [a, b + a * h].join()), por: `{${a}x + ${b} = ${a}${fac(h)} + ${b + a * h}}.` }) },
        { tipo: 'num', ini: [2, 3, 10, 5], rnd: () => { const c = elegir(2, 4, 5), h = azar(-4, 4) || 1, q = azar(1, 4) * elegir(1, -1); return [c, h, q * c, azar(1, 9)]; }, make: (c, h, a, b) => ({
          q: `¿Cuáles son las asíntotas de {y = [${a}x + ${b}/${c}x + ${-c * h}]}?`, r: [h, a / c], rot: ['Vertical, {x =}', 'Horizontal, {y =}'], pistas: ['Vertical: igualá el denominador a 0.', `Horizontal: compará {${a}x} con {${c}x}.`], err: [[[-h, a / c], 'Revisá el signo de la vertical.'], [[c * h, a / c], `Falta dividir por ${c} en la vertical.`], [[h, a], `La horizontal es el cociente entre ${n(a)} y ${c}.`]].filter(z => z[0].join() !== [h, a / c].join()), por: `{${c}x + ${-c * h} = 0} da {x = ${h}}. Y {[${a}/${c}] = ${a / c}}.` }) },
        { tipo: 'op', ini: [2, 3], rnd: () => { const a = azar(2, 5), b = elegir(...[1, 3, 5, 7].filter(z => mcd(z, a) === 1)); return [a, b]; }, make: (a, b) => ({
          q: `¿Cuál de estas funciones es constante en su dominio?`, ok: 2, ops: [`{[${a}x + ${b}/x + 1]}`, `{[${3 * a}x + ${b}/${a}x + ${b}]}`, `{[${3 * a}x + ${3 * b}/${a}x + ${b}]}`], pistas: ['Fijate si el numerador es múltiplo del denominador.', 'Probá con dos entradas.'], err: [[0, 'En dos entradas da valores distintos.'], [1, `Solo se multiplicó por 3 una parte.`]], por: `El numerador es 3 veces el denominador: vale 3.` }) },
        { tipo: 'num', ini: [2, 4, 3], rnd: () => { const h = azar(1, 6), v = elegir(-3, -2, 2, 3, 4), z = azar(-6, 6); return [h, z === h ? z + 1 : z, v]; }, make: (h, z, v) => ({
          q: `Una homográfica {[ax + b/x − ${h}]} tiene asíntota horizontal {y = ${v}} y se anula en ${n(z)}. Encontrá {a} y {b}.`, r: [v, -v * z], rot: ['a', 'b'], pistas: ['La asíntota horizontal da {a}.', `El numerador vale 0 en ${n(z)}: {${v} · ${p(z)} + b = 0}.`], err: [[[v, v * z], 'Revisá el signo de {b}.'], [[v, -z], `Falta multiplicar por ${n(v)}.`]].filter(q => q[0].join() !== [v, -v * z].join()), por: `El numerador es {${v}(x − ${p(z)}) = ${v}x + ${-v * z}}.` }) },
        { tipo: 'txt', q: '¿Por qué {[4x + 1/x + 6]} se acerca a 4 cuando {x} es muy grande?', modelo: 'Al dividir queda 4 − 23/(x + 6). Cuando x es muy grande, 23 dividido por algo enorme es casi 0, y queda casi 4. También se ve que 1 y 6 casi no cuentan al lado de 4x y x.', mirar: ['Usa la división o los términos principales.', 'Explica qué parte se hace casi 0.'] }
      ]
    },
    {
      id: 'reciproca', t: 'El gráfico del recíproco de una función', sec: 'Sección 3', pag: '84 y 85', antes: ['hiperbola'],
      meta: 'Dibujar {[1/g]} mirando el gráfico de {g}.',
      esencial: [
        ['Donde {g} vale 0, {[1/g]} no existe.', 'Si {g} es un polinomio, ahí hay una asíntota vertical.'],
        ['{[1/g]} tiene el mismo signo que {g}.', ''],
        ['Donde {g} vale 1 o −1, {[1/g]} vale lo mismo.', 'Ahí se cruzan los gráficos.'],
        ['Donde {g} se hace enorme, {[1/g]} se acerca a 0.', ''],
        ['Si {g} crece sin cambiar de signo, {[1/g]} decrece.', 'Un mínimo de {g} pasa a ser un máximo.']
      ],
      fig: () => graf({ x: [-4, 4], y: [-3, 5, 1], fun: [[t => t * t - 1, 'eje'], [t => 1 / (t * t - 1)]], asin: { v: [-1, 1] }, pts: [[0, -1]], alto: 220, rot: 'La parábola x² − 1, punteada, y uno sobre ella, con asíntotas en −1 y en 1' }),
      ejemplo: {
        t: 'Dibujar {[1/g]} para {g(x) = x^2 − 2x − 3}',
        pasos: [['{g(x) = (x + 1)(x − 3)}', 'Se anula en −1 y en 3: dos asíntotas verticales.'], ['negativa entre −1 y 3; positiva afuera', '{[1/g]} tiene los mismos signos.'], ['{g(1) = −4}', 'Es el mínimo de {g}.'], ['{[1/g(1)] = −[1/4]}', 'Es el máximo de {[1/g]} en ese tramo.'], ['lejos, casi 0', 'La asíntota horizontal es {y = 0}.']]
      },
      cuidado: '{[1/g]} no es {−g}. Donde {g} vale 4, {[1/g]} vale {[1/4]}.',
      videos: [['uno-sobre-una-funcion', 'Uno sobre una función']],
      ej: [
        { tipo: 'num', ini: [1, 6], rnd: () => { const u = azar(-6, 3); return [u, u + azar(2, 7)]; }, make: (u, v) => ({
          q: `¿En qué entradas tiene asíntotas verticales {[1/x^2 + ${-(u + v)}x + ${u * v}]}? Primero la menor.`, r: [u, v], rot: ['Menor', 'Mayor'], pistas: ['¿Dónde se anula el denominador?', `Buscá dos números que sumen ${n(u + v)} y multiplicados den ${n(u * v)}.`], err: [[[-v, -u], 'Revisá los signos de las raíces.'], [[v, u], 'Son esas. Va primero la menor.']].filter(z => z[0].join() !== [u, v].join()), por: `El denominador es {${fac(u)}${fac(v)}}.` }) },
        { tipo: 'num', ini: [12, 4], rnd: () => { const c = azar(2, 6); return [c * azar(2, 5), c]; }, make: (k, c) => ({
          q: `¿Cuál es el mayor valor de {[${k}/x^2 + ${c}]}?`, r: k / c, pistas: ['La fracción es mayor cuando el denominador es menor.', `¿Cuál es el menor valor de {x^2 + ${c}}?`], err: errs(k / c, [k, `El denominador nunca es menor que ${c}.`], [0, 'Ahí el denominador es menor. Falta calcular la salida.'], [red(k / (c + 1), 4), 'Eso es en 1. Probá en 0.']), por: `En {x = 0} da {[${k}/${c}] = ${k / c}}.` }) },
        { tipo: 'op', ini: [3], rnd: () => [azar(2, 9)], make: a => ({
          q: `En un tramo, {g} crece de ${a} a ${a + 3}. ¿Qué hace {[1/g]}?`, ok: 1, ops: [`Crece de {[1/${a}]} a {[1/${a + 3}]}`, `Decrece de {[1/${a}]} a {[1/${a + 3}]}`, `Decrece de −${a} a −${a + 3}`], pistas: [`Compará {[1/${a}]} con {[1/${a + 3}]}.`, 'Si se divide por un número mayor, ¿el resultado es mayor o menor?'], err: [[0, `{[1/${a + 3}]} es menor que {[1/${a}]}.`], [2, 'Uno sobre un positivo es positivo.']], por: 'Entre positivos, el mayor tiene el menor inverso.' }) },
        { tipo: 'num', ini: [3, 40, 4], rnd: () => { const m = elegir(2, 3, 4, 5), d = azar(1, 4), I = elegir(5, 10, 20); return [d, I * m * m, m]; }, make: (d, I, m) => ({
          q: `La intensidad de un sonido es inversamente proporcional al cuadrado de la distancia. A ${d} m vale ${n(I)}. ¿Cuánto vale a ${d * m} m?`, r: I / m ** 2, pistas: [`La distancia se multiplica por ${m}.`, `El denominador se multiplica por {${m}^2}.`], err: errs(I / m ** 2, [red(I / m, 4), `Va con el cuadrado: se divide por {${m}^2}.`], [I * m ** 2, 'Más lejos, la intensidad es menor.']), por: `{[${I}/${m ** 2}] = ${n(I / m ** 2)}}.` }) },
        { tipo: 'txt', q: '¿Por qué {[1/x^2 + 5]} no tiene asíntotas verticales?', modelo: 'Porque x² + 5 nunca vale 0: x² es 0 o positivo, así que el denominador es siempre 5 o más. La función existe en todos los reales y su mayor valor es 1/5.', mirar: ['Dice que el denominador no se anula.', 'Explica por qué.'] }
      ]
    },
    {
      id: 'huecos', t: 'Asíntota o hueco', sec: 'Sección 4', pag: '85 a 88', antes: ['homografica', 'reciproca'],
      meta: 'Decidir qué pasa donde se anula el denominador y qué pasa lejos del 0.',
      esencial: [
        ['Factorizá y simplificá.', 'Se simplifican factores, no términos.'],
        ['Si el denominador sigue anulándose, hay asíntota vertical.', ''],
        ['Si ya no se anula, hay un hueco.', 'El número sigue afuera del dominio.'],
        ['Lejos del 0, compará los términos principales.', 'Numerador de menor grado: {y = 0}. Iguales: el cociente de los principales. Mayor: no hay asíntota horizontal.']
      ],
      fig: () => graf({ x: [-3, 6], y: [-3, 6, 1], fun: [[t => t + 1]], pts: [[2, 3, 'hueco en (2; 3)', 8, 16, 1]], alto: 210, rot: 'La recta y = x + 1 con un hueco en (2; 3)' }),
      ejemplo: {
        t: 'Estudiar {f(x) = [x^2 + 2x − 15/x^2 − 9]}',
        pasos: [['{[(x − 3)(x + 5)/(x − 3)(x + 3)]}', 'Factorizamos. No existe en 3 ni en −3.'], ['{[x + 5/x + 3]}, con {x ≠ 3}', 'Simplificamos el factor {x − 3}.'], ['hueco en 3', 'Con 3, lo que queda da {[8/6] = [4/3]}: está en (3; {[4/3]}).'], ['asíntota {x = −3}', 'El denominador sigue anulándose.'], ['asíntota {y = 1}', 'Los principales son {x^2} y {x^2}.']]
      },
      cuidado: 'En {[x + 5/x + 3]} no se puede tachar la {x}. Es un término, no un factor.',
      videos: [['asintota-o-hueco', 'Cuando una asíntota se cierra']],
      ej: [
        { tipo: 'op', ini: [5, 2], rnd: () => [azar(2, 8), azar(1, 5)], make: (a, b) => ({
          q: `¿Qué pasa en {x = ${a}} con {[x^2 − ${a * a}/x − ${a}]}?`, ok: 0, ops: ['Hay un hueco', 'Hay una asíntota vertical', `La función vale ${2 * a}`], pistas: ['Factorizá el numerador.', `{(x − ${a})(x + ${a})}. ¿Qué queda al simplificar?`], err: [[1, 'Después de simplificar, el denominador ya no se anula.'], [2, `Se acerca a ${2 * a}, pero en ${a} no existe.`]], por: `Queda {x + ${a}}, sin el punto (${a}; ${2 * a}).` }) },
        { tipo: 'num', ini: [2, 5, 1], rnd: () => { const h = azar(1, 6), b = azar(1, 6); return [h, b, elegir(...[1, 2, 3, -1, -2].filter(z => z !== h))]; }, make: (h, b, c) => ({
          q: `¿A qué altura está el hueco de {[(x − ${h})(x + ${b})/x − ${h}]}?`, r: h + b, pistas: ['Simplificá.', `Reemplazá {x} por ${h} en lo que queda.`], err: errs(h + b, [h, 'Esa es la entrada del hueco.'], [b, `Falta reemplazar {x} por ${h}.`], [0, 'La fracción original no existe ahí. Usá lo que queda al simplificar.']), por: `Queda {x + ${b}}, y {${h} + ${b} = ${h + b}}.` }) },
        { tipo: 'num', ini: [8, 2, 3, 7], rnd: () => { const c = azar(2, 5); return [c * azar(2, 5), c, azar(1, 9), azar(1, 9)]; }, make: (a, c, b, d) => ({
          q: `¿A qué número se acerca {[${a}x^2 + ${b}x/${c}x^2 − ${d}]} lejos del 0?`, r: a / c, pistas: ['Quedate con los términos de mayor grado.', `{[${a}x^2/${c}x^2]}.`], err: errs(a / c, [a, `Falta dividir por ${c}.`], [0, 'Eso pasa si el numerador tiene menor grado.']), por: `{[${a}/${c}] = ${a / c}}.` }) },
        { tipo: 'op', ini: [4], rnd: () => [azar(2, 9)], make: a => ({
          q: '¿Cuál de estas funciones no tiene asíntota horizontal?', ok: 1, ops: [`{[${a}x/x^2 + 1]}`, `{[x^3/x^2 + ${a}]}`, `{[x^2/${a}x^2 + 1]}`], pistas: ['Compará los grados de numerador y denominador.', '¿En cuál el numerador tiene mayor grado?'], err: [[0, 'El denominador tiene mayor grado: se acerca a 0.'], [2, `Tienen igual grado: se acerca a {[1/${a}]}.`]], por: 'Lejos se comporta como {[x^3/x^2] = x}, que crece sin tope.' }) },
        { tipo: 'txt', q: '{[x^2 − 6x/x]} y {x − 6}, ¿son la misma función?', modelo: 'No del todo. Al simplificar queda x − 6, así que dan lo mismo en casi todas las entradas. Pero la primera no existe en 0: su gráfico es la recta con un hueco en (0; −6).', mirar: ['Dice que la primera no existe en 0.', 'Ubica el hueco.'] }
      ]
    },
    {
      id: 'ecuaciones', t: 'Ecuaciones e inecuaciones racionales', sec: 'Sección 5', pag: '88 a 90', antes: ['huecos'],
      meta: 'Resolver con la incógnita en el denominador, sin aceptar soluciones falsas.',
      esencial: [
        ['Anotá primero las entradas prohibidas.', 'Son las que anulan un denominador.'],
        ['Multiplicá los dos miembros por los denominadores.', ''],
        ['Revisá las candidatas.', 'Si una está prohibida, no es solución.'],
        ['En una inecuación, no multipliques por el denominador.', 'No se sabe su signo.'],
        ['Juntá todo en una sola fracción y estudiá los signos.', 'Lo que anula el denominador nunca entra.']
      ],
      ejemplo: {
        t: 'Resolver {[x + 7/x − 2] ≥ 4}',
        pasos: [['{[x + 7/x − 2] − 4 ≥ 0}', 'Todo a un miembro.'], ['{[x + 7 − 4(x − 2)/x − 2] ≥ 0}', 'Denominador común.'], ['{[15 − 3x/x − 2] ≥ 0}', 'Ordenamos. Numerador 0 en 5, denominador 0 en 2.'], ['−, +, −', 'Signos antes de 2, entre 2 y 5, y después de 5.'], ['(2; 5]', 'El 5 entra, porque da 0. El 2 no.']]
      },
      cuidado: '{[6/x] > 2} no es lo mismo que {6 > 2x}. El −1 cumple la segunda, pero no la primera.',
      videos: [['denominador-con-signo', 'Un denominador sin signo conocido']],
      ej: [
        { tipo: 'num', ini: [4, 6, 3], rnd: () => { const a = azar(2, 6), k = azar(1, 3); return [a, a + k, k * azar(1, 4)]; }, make: (a, b, c) => { const g = a * c / (b - a); return {
          q: `Resolvé {[${a}/x] = [${b}/x + ${c}]}.`, r: F(a * c, b - a), pistas: ['Las entradas prohibidas son las que anulan los denominadores.', `{${a}(x + ${c}) = ${b}x}.`], err: errs(g, [c, 'Seguí despejando: juntá las {x} en un miembro.'], [-g, 'Revisá los signos al pasar.']).filter(e => e[0] !== g), por: `{${a * c} = ${b - a}x}. No es una entrada prohibida.` }; } },
        { tipo: 'op', ini: [5, 2], rnd: () => [azar(7, 12), azar(2, 6)], make: (a, m) => ({
          q: `¿Cuántas soluciones tiene {[x/x − ${a}] = [${a}/x − ${a}] + ${m}}?`, ok: 0, ops: ['Ninguna', `Una: ${a}`, `Una: ${m}`], pistas: [`Multiplicá por {x − ${a}}: {x = ${a} + ${m}(x − ${a})}.`, 'Revisá si la candidata está permitida.'], err: [[1, `${a} es la candidata, pero anula los denominadores.`], [2, 'Reemplazá y comprobá: no se cumple.']], por: `La única candidata es ${a}, que está prohibida.` }) },
        { tipo: 'num', ini: [100, 5, 1], rnd: () => { const [v, h] = elegir([20, 5], [30, 10], [20, 20], [15, 5], [40, 10], [12, 3]); const t = elegir(1, 2); return [v * (v + h) / h * t, h, t]; }, make: (D, h, t) => { t = t || 1; const v = (-h + Math.sqrt(h * h + 4 * D * h / t)) / 2; return {
          q: `Una lancha recorre ${n(D)} km. A ${h} km/h más, tardaría ${t === 1 ? '1 hora' : t + ' horas'} menos. ¿A qué velocidad va?`, r: red(v, 4), u: 'km/h', pistas: ['Tiempo es distancia sobre velocidad.', `{[${D}/x] − [${D}/x + ${h}] = ${t}}.`], err: errs(red(v, 4), [red(v + h, 4), 'Esa es la velocidad mayor.'], [red(D / v, 4), 'Ese es el tiempo.']), por: `Queda {x^2 + ${h}x − ${D * h / t} = 0}. La solución negativa no sirve.` }; } },
        { tipo: 'op', ini: [3, 4], rnd: () => { const h = azar(1, 5); return [h, h + azar(2, 5)]; }, make: (h, z) => ({
          q: `¿Cuál es la solución de {[x − ${z}/x − ${h}] ≤ 0}?`, ok: 2, ops: [`[${h}; ${z}]`, `{x ≤ ${z}}`, `(${h}; ${z}]`], pistas: [`¿Dónde tienen signos distintos {x − ${z}} y {x − ${h}}?`, '¿Qué extremo anula el denominador?'], err: [[0, `En ${h} la fracción no existe.`], [1, `Antes de ${h} los dos son negativos: el cociente es positivo.`]], por: `Entre ${h} y ${z} los signos son distintos. En ${z} vale 0.` }) },
        { tipo: 'txt', q: '¿Por qué hay que revisar las candidatas cuando la incógnita está en el denominador?', modelo: 'Porque al multiplicar por el denominador se puede estar multiplicando por 0. Con esa entrada la ecuación nueva se cumple, pero la original no existe. Esa candidata no es solución.', mirar: ['Habla de multiplicar por 0.', 'Dice que en la original no existe.'] }
      ]
    },
    {
      id: 'completo', t: 'Dibujar una función racional', sec: 'Subsección 4.2', pag: '87 y 88', antes: ['huecos'],
      meta: 'Reunir dominio, huecos, asíntotas, cortes y signo en un solo gráfico.',
      esencial: [
        ['Factorizá arriba y abajo.', 'Los ceros del denominador original quedan fuera del dominio.'],
        ['Simplificá: lo que se va deja un hueco.', 'Su altura se calcula en la fórmula simplificada.'],
        ['Lo que sigue anulando el denominador da una asíntota vertical.', ''],
        ['Lejos del 0, compará los términos principales.', 'Si los grados son iguales, la asíntota es el cociente.'],
        ['El signo cambia en los ceros y en las asíntotas verticales de multiplicidad impar.', 'En un hueco no cambia. Eso dice de qué lado va cada rama.']
      ],
      fig: () => graf({ x: [-6, 10, 2], y: [-6, 8, 2], fun: [[t => (t + 2) / (t - 3), 'gr', -6, 2.98], [t => (t + 2) / (t - 3), 'gr', 3.02, 10]], asin: { v: [3], h: [1] }, pts: [[1, -1.5, 'hueco', 8, 2, 1], [-2, 0, '−2', -6, -8]], alto: 220, rot: 'Una curva de dos ramas con asíntotas x = 3 e y = 1, un cero en −2 y un hueco en 1, a la altura −1,5' }),
      ejemplo: {
        t: 'Dibujar {f(x) = [x^2 + x − 2/x^2 − 4x + 3]}',
        pasos: [['{[(x − 1)(x + 2)/(x − 1)(x − 3)]}', 'Factorizamos. Dominio: los reales, salvo 1 y 3.'], ['{[x + 2/x − 3]}, con {x ≠ 1}', 'Se va {x − 1}: hueco en 1, a la altura {−[3/2] = −1,5}.'], ['{x = 3}', 'Asíntota vertical: el denominador sigue anulándose.'], ['{y = 1}', 'Grados iguales: {[x^2/x^2] = 1}.'], ['(−2; 0) y (0; {−[2/3]})', 'Los cortes con los ejes.'], ['+, −, +', 'Positiva antes de −2, negativa hasta 3 y positiva después.']]
      },
      cuidado: 'El hueco no está sobre el eje: calculá su altura con la fórmula simplificada.',
      videos: [['hueco-y-dos-asintotas', 'Dos ceros, dos destinos']],
      ej: [
        { tipo: 'num', ini: [2, 5, 4], rnd: () => { let a, b, c; do { a = azar(-4, 5); b = azar(1, 6); c = azar(1, 7); } while (!a || a + b === 0 || a === c || (a + b) % (a - c) || a === -b || b === -c); return [a, b, c]; }, make: (a, b, c) => { const r = (a + b) / (a - c); return {
          q: `{f(x) = [${fac(a)}(x + ${b})/${fac(a)}(x − ${c})]} tiene un hueco en {x = ${n(a)}}. ¿A qué altura está?`, r, pistas: ['Simplificá el factor que se repite.', `Reemplazá {x} por ${n(a)} en {[x + ${b}/x − ${c}]}.`], err: errs(r, [0, 'La fórmula original no existe ahí. Usá la simplificada.'], [a, 'Esa es la entrada del hueco.'], [-r, 'Revisá los signos.']), por: `{[${n(a + b)}/${n(a - c)}] = ${n(r)}}.` }; } },
        { tipo: 'num', ini: [3, 6, 2, 8], rnd: () => { let k, a, c; do { k = azar(2, 5); a = azar(1, 6); c = azar(1, 7); } while (a === c); return [k, a, c, 0]; }, make: (k, a, c) => ({
          q: `¿Cuáles son las asíntotas {x = h} e {y = v} de {[${k}x + ${k * a}/x − ${c}]}?`, r: [c, k], rot: ['{h}', '{v}'], pistas: ['La vertical está donde el denominador vale 0.', `Lejos del 0 queda {[${k}x/x]}.`], err: [[[-c, k], 'Revisá el signo: ¿con qué número se anula el denominador?'], [[k, c], 'Están cambiadas.']].filter(z => z[0].join() !== [c, k].join()), por: `El denominador se anula en ${c}. El cociente de los principales es ${k}.` }) },
        { tipo: 'num', ini: [4, 2], rnd: () => { let a, c; do { a = azar(-8, 8); c = azar(1, 8); } while (!a || a % c || a === c || a === -c || (a === -2 && c === 3)); return [a, c]; }, make: (a, c) => ({
          q: `¿Dónde corta a los ejes {[${fac(a).slice(1, -1)}/x + ${c}]}? Escribí la {x} del corte horizontal y la {y} del vertical.`, r: [a, -a / c], rot: ['{x}', '{y}'], pistas: ['La fracción vale 0 si el numerador vale 0.', `En {x = 0} queda {[${n(-a)}/${c}]}.`], err: [[[-c, -a / c], 'Ahí se anula el denominador: es la asíntota.'], [[a, a / c], 'Revisá el signo del segundo.']], por: `El numerador se anula en ${n(a)}. En 0 vale ${n(-a / c)}.` }) },
        { tipo: 'op', ini: [2, 5, 3], rnd: () => { const a = azar(1, 4), c = a + azar(2, 5); return [a, c, elegir(a - azar(1, 5), a + azar(1, c - a - 1), c + azar(1, 5))]; }, make: (a, c, v) => { const ok = (v - a) * (v - c) > 0 ? 0 : 1; return {
          q: `¿Qué signo tiene {[x − ${a}/x − ${c}]} en {x = ${n(v)}}?`, ok, ops: ['Positivo', 'Negativo', 'Vale 0'], pistas: ['Mirá el signo de arriba y el de abajo.', `Arriba, {${n(v)} − ${a}}. Abajo, {${n(v)} − ${c}}.`], err: [[1 - ok, `Arriba da ${n(v - a)} y abajo, ${n(v - c)}.`], [2, `Vale 0 solo en ${a}.`]], por: `Arriba ${n(v - a)} y abajo ${n(v - c)}: el cociente es ${ok ? 'negativo' : 'positivo'}.` }; } },
        { tipo: 'txt', q: '{[x^2 − 25/x − 5]} y {x + 5} dan lo mismo en casi todos los números. ¿Los gráficos son iguales?', modelo: 'Casi. Los dos son la recta y = x + 5, pero la primera no existe en 5: su gráfico tiene un hueco en (5; 10). La segunda pasa por ese punto.', mirar: ['Nombra el hueco y su lugar.', 'Dice que el dominio es distinto.'] }
      ]
    }
  ],

  diag: [
    { t: 'hiperbola', q: '¿Cuáles son las asíntotas de {y = [4/x + 6] − 1}?', ok: 1, ops: ['{x = 6} e {y = −1}', '{x = −6} e {y = −1}', '{x = −1} e {y = −6}'], err: { 0: 'El denominador se anula en −6.', 2: 'Están cambiadas.' } },
    { t: 'hiperbola', q: '¿Qué salida no se alcanza nunca en {y = [2/x − 5] + 3}?', ok: 2, ops: ['0', '5', '3'], err: { 0: 'Se alcanza cuando la fracción vale −3.', 1: '5 es la entrada que no existe.' } },
    { t: 'homografica', q: '¿Cuál es la asíntota horizontal de {[8x − 1/2x + 3]}?', ok: 0, ops: ['{y = 4}', '{y = 8}', '{y = −[1/3]}'], err: { 1: 'Falta dividir por el coeficiente de {x} de abajo.', 2: 'Dividiste los números sueltos: esa es la salida en 0.' } },
    { t: 'homografica', q: '{[x + 9/x + 2]} es igual a:', ok: 1, ops: ['{[9/2]}', '{1 + [7/x + 2]}', '{1 + [9/x + 2]}'], err: { 0: 'No se pueden tachar las {x}: son términos.', 2: 'El resto es {9 − 2}.' } },
    { t: 'reciproca', q: 'Si {g(3) = 0} y {g} es un polinomio, ¿qué pasa con {[1/g]} en 3?', ok: 2, ops: ['Vale 0', 'Vale 1', 'Hay una asíntota vertical'], err: { 0: 'Uno sobre 0 no existe.', 1: 'Vale 1 donde {g} vale 1.' } },
    { t: 'reciproca', q: '{g} es positiva y crece. ¿Qué hace {[1/g]}?', ok: 0, ops: ['Decrece', 'Crece', 'Se hace negativa'], err: { 1: 'Al dividir por un número mayor, el resultado es menor.', 2: 'Tiene el mismo signo que {g}.' } },
    { t: 'huecos', q: '¿Qué hay en {x = 2} en {[x^2 − 4/x − 2]}?', ok: 1, ops: ['Una asíntota vertical', 'Un hueco', 'Un corte con el eje'], err: { 0: 'El factor {x − 2} se simplifica.', 2: 'En 2 no existe.' } },
    { t: 'huecos', q: '¿A qué se acerca {[5x + 1/x^2 + 3]} lejos del 0?', ok: 2, ops: ['5', '{[1/3]}', '0'], err: { 0: 'Los grados son distintos: abajo es mayor.', 1: 'Ese es el valor en 0.' } },
    { t: 'ecuaciones', q: 'Resolviendo {[x^2 − 25/x − 5] = 10} se llega a {x = 5}. ¿Es solución?', ok: 0, ops: ['No, anula el denominador', 'Sí', 'Sí, y también −5'], err: { 1: 'Con 5, el denominador vale 0.', 2: 'Con −5 da 0, no 10.' } },
    { t: 'ecuaciones', q: '¿Cuál es la solución de {[4/x] > 1}?', ok: 1, ops: ['{x < 4}', '{0 < x < 4}', '{x > 4}'], err: { 0: 'Con −1 la fracción es negativa.', 2: 'Con 8 da {[1/2]}.' } },
    { t: 'completo', q: '{[(x − 2)(x + 4)/(x − 2)(x − 6)]}: ¿qué hay en 2 y qué hay en 6?', ok: 2, ops: ['Dos asíntotas verticales', 'Dos huecos', 'Un hueco y una asíntota vertical'], err: { 0: 'El factor {x − 2} se simplifica: en 2 no hay asíntota.', 1: 'En 6 el denominador se sigue anulando después de simplificar.' } },
    { t: 'completo', q: 'El gráfico de una función racional pasa de una rama a la otra en una asíntota vertical simple. ¿Qué pasa con el signo?', ok: 0, ops: ['Cambia', 'Queda igual', 'Vale 0'], err: { 1: 'El factor del denominador cambia de signo al pasar por ahí.', 2: 'En la asíntota la función no existe.' } }
  ],

  examen: [
    { temas: ['hiperbola'], q: ['La función es {f(x) = [10/x − 3] + 5}.', ['Dá dominio, imagen y asíntotas.', '¿Dónde corta a cada eje?', 'Hacé el gráfico.']],
      res: ['<b>a)</b> Dominio: reales distintos de 3. Imagen: reales distintos de 5. Asíntotas {x = 3} e {y = 5}.', '<b>b)</b> {[10/x − 3] = −5}: {x = 1}. {f(0) = 5 − [10/3] = [5/3]}.', '<b>c)</b> Una rama arriba a la derecha de las asíntotas y otra abajo a la izquierda.'], si: 'Las asíntotas están dibujadas y los cortes coinciden.', no: 'Hacer que el gráfico cruce {x = 3}.' },
    { temas: ['homografica'], q: ['La función es {f(x) = [4x − 1/x + 2]}.', ['Escribila como hipérbola movida.', '¿Cuáles son sus asíntotas?', 'Lejos hacia la derecha, ¿se acerca a la asíntota desde arriba o desde abajo?']],
      res: ['<b>a)</b> {4x − 1 = 4(x + 2) − 9}: {f(x) = 4 − [9/x + 2]}.', '<b>b)</b> {x = −2} e {y = 4}.', '<b>c)</b> Desde abajo: a 4 se le resta un número positivo casi 0.'], si: 'Usa el signo del resto para decidir.', no: 'Escribir {4 − [1/2]}.' },
    { temas: ['reciproca'], q: ['Sea {g(x) = x^2 − 9}.', ['¿Dónde tiene asíntotas {[1/g]}?', '¿Qué signo tiene en cada intervalo?', '¿Cuál es el mayor valor entre las asíntotas verticales?']],
      res: ['<b>a)</b> {x = −3}, {x = 3} e {y = 0}.', '<b>b)</b> Positiva antes de −3 y después de 3; negativa entre −3 y 3.', '<b>c)</b> El mínimo de {g} es −9, en 0. Entonces el máximo de {[1/g]} en ese tramo es {−[1/9]}.'], si: 'Relaciona mínimo de {g} con máximo de {[1/g]}.', no: 'Decir que el máximo es 9.' },
    { temas: ['huecos'], q: ['La función es {f(x) = [x^2 − x − 20/x^2 − 25]}.', ['¿Dónde no existe?', '¿Hay huecos? ¿A qué altura?', '¿Cuáles son las asíntotas?']],
      res: ['<b>a)</b> En 5 y en −5.', '<b>b)</b> {[(x − 5)(x + 4)/(x − 5)(x + 5)] = [x + 4/x + 5]}. Hueco en 5, a altura {[9/10]}.', '<b>c)</b> {x = −5} e {y = 1}.'], si: 'Conserva el 5 fuera del dominio.', no: 'Poner asíntota en 5.' },
    { temas: ['ecuaciones'], q: ['', ['Resolvé {[6/x] = [10/x + 2]}.', 'Resolvé {[2x + 1/x − 3] ≤ 1}.']],
      res: ['<b>a)</b> {6x + 12 = 10x}: {x = 3}, que está permitida.', '<b>b)</b> {[2x + 1 − (x − 3)/x − 3] = [x + 4/x − 3] ≤ 0}: [−4; 3).'], si: 'Junta todo en una fracción y deja afuera el 3.', no: 'Multiplicar por {x − 3} sin mirar su signo.' },
    { temas: ['ecuaciones'], q: ['Una pintora hace un trabajo en 12 horas. Con un ayudante tardan 8.', ['¿Qué parte del trabajo hace ella en una hora?', 'Escribí la ecuación para el tiempo {x} del ayudante solo.', 'Resolvela.']],
      res: ['<b>a)</b> {[1/12]}.', '<b>b)</b> {[1/12] + [1/x] = [1/8]}.', '<b>c)</b> {[1/x] = [1/24]}: {x = 24}. El ayudante solo tarda 24 horas.'], si: 'Suma partes por hora, no tiempos.', no: 'Restar {12 − 8}.' }
  ]
});

CAPS[6].resumen = {
  hiperbola: [
    ['Las dos rectas a las que se acerca', 'La vertical está donde el denominador vale 0. La horizontal, a la altura de lo que se suma.', '{[2/x − 1] + 1}: {x = 1} e {y = 1}.', '{y = [k/x − h] + v}: asíntotas {x = h} e {y = v}', 'Vale si {k} no es 0.'],
    ['Por qué se hace enorme', 'Cerca de la asíntota vertical se divide por un número casi 0.', '{[2/0,01] = 200} y {[2/0,001] = 2.000}', '', 'De un lado es positivo y del otro, negativo.']
  ],
  homografica: [
    ['Una hipérbola escondida', 'Al dividir numerador por denominador queda un número más una fracción: es una hipérbola movida.', '{[x + 9/x + 2] = 1 + [7/x + 2]}', '', 'Se llama función homográfica.'],
    ['La asíntota horizontal', 'Dividís los coeficientes de {x}. Lejos, los números sueltos casi no cuentan.', '{[8x − 1/2x + 3]} se acerca a {[8/2] = 4}.', '{[ax + b/cx + d]} se acerca a {[a/c]}', '']
  ],
  reciproca: [
    ['Dibujar uno sobre {g}', 'Tiene el mismo signo que {g}. Donde {g} es 0 no existe, y donde {g} es enorme, es casi 0.', '{x^2 − 1} vale −1 en 0 y {[1/x^2 − 1]} también. En 1 y en −1 no existe.', '', 'Donde {g} vale 1 o −1, los dos gráficos se cruzan.'],
    ['Crece uno, decrece el otro', 'Al dividir por un número mayor, el resultado es menor.', 'De 2 a 5 crece. De {[1/2]} a {[1/5]} decrece.', '', 'Vale mientras {g} no cambie de signo.']
  ],
  huecos: [
    ['¿Asíntota o hueco?', 'Factorizás y simplificás. Si el denominador todavía se anula, hay asíntota. Si no, falta un solo punto.', '{[(x − 2)(x + 1)/x − 2] = x + 1}: hueco en (2; 3).', '', 'El 2 sigue afuera del dominio.'],
    ['Qué pasa lejos', 'Se comparan los términos de mayor grado.', '{[6x^2 − x/2x^2 + 5]} se acerca a {[6/2] = 3}. {[5x/x^2 + 3]}, a 0.', '', 'Si el de arriba tiene mayor grado, no hay asíntota horizontal.']
  ],
  ecuaciones: [
    ['Soluciones que no sirven', 'Anotás qué entradas anulan un denominador. Si al final te da una de esas, no es solución.', '{[x^2 − 25/x − 5] = 10} da {x = 5}, pero ahí el denominador es 0.', '', ''],
    ['Inecuaciones con fracciones', 'Pasás todo a un miembro, armás una sola fracción y mirás los signos.', '{[4/x] > 1}: {[4 − x/x] > 0}, entre 0 y 4.', '', 'No multipliques por {x}: puede ser negativo.']
  ],
  completo: [
    ['Todo en un gráfico', 'Factorizá, simplificá y anotá: huecos, asíntotas, cortes y signo.', '{[x^2 + x − 2/x^2 − 4x + 3]}: hueco en 1, asíntotas {x = 3} e {y = 1}, cero en −2.', '', 'El signo cambia en el cero y en la asíntota, no en el hueco.']
  ]
};
CAPS[6].figs = { hiperbola: 0, reciproca: 0, huecos: 0, completo: 0 };
}
mover(6, 'homografica', 'asintotas', 'Correr las asíntotas');
