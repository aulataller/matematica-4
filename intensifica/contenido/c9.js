// Capítulo 9. No editar acá: se arma con fuentes/armar.sh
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
CAPS[9] = conMat({
  num: 9, titulo: 'Lugares geométricos: circunferencia y parábola', corto: 'lugares geométricos', neg: true,
  mapa: [['mediatriz'], ['circunferencia', 'parabola'], ['foco'], ['zonas']],
  fuera: 'Queda afuera la prueba de que todas las parábolas tienen la misma forma (sección 3.1, página 124): si entra, estudiala del libro.',
  previo: 'Este capítulo usa la distancia entre dos puntos, de Matemática 3, y la mediatriz, de Matemática 2.',
  pregunta: '¿qué forma tiene la ciclovía?',

  temas: [
    {
      id: 'mediatriz', t: 'A igual distancia de dos puntos', sec: 'Sección 1', pag: '118 y 119', antes: [],
      meta: 'Pasar de una condición con distancias a una ecuación.',
      esencial: [
        ['Un lugar geométrico es el conjunto de todos los puntos que cumplen una condición, y solo ellos.', ''],
        ['El cuadrado de la distancia de {(x; y)} a {(a; b)} es {(x − a)^2 + (y − b)^2}.', 'Es Pitágoras.'],
        ['Distancias iguales, cuadrados iguales.', 'Al desarrollar, {x^2} e {y^2} se cancelan.'],
        ['Queda siempre una recta: la mediatriz.', 'Pasa por el punto medio y es perpendicular al segmento.']
      ],
      fig: () => graf({ x: [-1, 7], y: [-1, 6], fun: [[t => -t + 6]], segs: [[1, 1, 5, 5], [2, 4, 1, 1, ''], [2, 4, 5, 5, '']], pts: [[1, 1, 'A', 8, 12], [5, 5, 'B', 8, 12], [2, 4, 'P', 4, -9], [3, 3]], alto: 250, rot: 'Los puntos A (1; 1) y B (5; 5), y la recta y = −x + 6, con un punto P a igual distancia de los dos' }),
      ejemplo: {
        t: '¿Qué puntos están a igual distancia de (1; 1) y de (5; 5)?',
        pasos: [['{(x − 1)^2 + (y − 1)^2 = (x − 5)^2 + (y − 5)^2}', 'Los cuadrados de las dos distancias.'], ['{−2x − 2y + 2 = −10x − 10y + 50}', 'Desarrollamos. {x^2} e {y^2} se cancelan.'], ['{8x + 8y = 48}', 'Ordenamos.'], ['{y = −x + 6}', 'Dividimos por 8 y despejamos.']],
        fin: 'El punto medio, (3; 3), cumple: {3 = −3 + 6}.'
      },
      cuidado: 'Que un punto cumpla no alcanza. Tienen que estar todos los que cumplen y ninguno de más.',
      videos: [['igual-distancia', 'Todos los puntos que cumplen']],
      ej: [
        { tipo: 'num', ini: [1, 2, 7, 5], rnd: () => { const a = azar(-5, 5), b = azar(-5, 5); return [a, b, a + 2 * azar(1, 4), b + 2 * azar(-3, 3)]; }, make: (a, b, c, d) => ({
          q: `¿Por qué punto medio pasa la mediatriz del segmento de extremos (${n(a)}; ${n(b)}) y (${n(c)}; ${n(d)})?`, r: [(a + c) / 2, (b + d) / 2], rot: ['Primera coordenada', 'Segunda coordenada'], pistas: ['El punto medio promedia las coordenadas.', `Primera: la mitad de {${a} + ${c}}.`], err: [[[a + c, b + d], 'Falta dividir por 2.'], [[(c - a) / 2, (d - b) / 2], 'Restaste. Para promediar se suma.']].filter(z => z[0].join() !== [(a + c) / 2, (b + d) / 2].join()), por: `{[${a} + ${c}/2] = ${n((a + c) / 2)}} y {[${b} + ${d}/2] = ${n((b + d) / 2)}}.` }) },
        { tipo: 'op', ini: [2, 1, 8], rnd: () => { const a = azar(-4, 4), b = azar(-5, 3); return [a, b, b + 2 * azar(1, 5)]; }, make: (a, b, c) => ({
          q: `¿Qué puntos están a igual distancia de (${n(a)}; ${n(b)}) y de (${n(a)}; ${n(c)})?`, ok: 1, ops: [`Los de {x = ${a}}`, `Los de {y = ${n((b + c) / 2)}}`, `Solo (${n(a)}; ${n((b + c) / 2)})`], pistas: ['El segmento es vertical. ¿Cómo es su mediatriz?', `El punto medio está a altura ${n((b + c) / 2)}.`], err: [[0, 'Esa recta pasa por los dos puntos: es la del segmento.'], [2, 'Ese cumple, pero hay más.']], por: 'La mediatriz es horizontal y pasa por el punto medio.' }) },
        { tipo: 'op', ini: [0, 0, 4, 2, 3, -1], rnd: () => { const h = azar(1, 3), k = azar(1, 3), t = elegir(1, 2); return [0, 0, 2 * h, 2 * k, h + t * k, k - t * h]; }, make: (a, b, c, d, x, y) => ({
          q: `¿Está (${n(x)}; ${n(y)}) a igual distancia de (0; 0) y de (${c}; ${d})?`, ok: 0, ops: ['Sí', 'No, está más cerca de (0; 0)', `No, está más cerca de (${c}; ${d})`], pistas: ['Calculá el cuadrado de cada distancia.', `A (0; 0): {${p(x)}^2 + ${p(y)}^2 = ${x * x + y * y}}.`], err: [[1, 'Calculá también la distancia al otro punto.'], [2, 'Revisá los signos al restar.']], por: `Los dos cuadrados dan ${x * x + y * y}.` }) },
        { tipo: 'num', ini: [8, 4], rnd: () => { const a = 2 * azar(1, 5), b = 2 * azar(1, 5); return (a * a + b * b) % (2 * b) ? [8, 4] : [a, b]; }, make: (a, b) => ({
          q: `¿Qué punto del eje vertical está a igual distancia de (0; 0) y de (${a}; ${b})? Escribí su segunda coordenada.`, r: (a * a + b * b) / (2 * b), pistas: ['En el eje vertical, {x = 0}. Llamá {y} a la altura.', `{y^2 = ${a}^2 + (y − ${b})^2}.`], err: errs((a * a + b * b) / (2 * b), [b / 2, `El punto medio está a altura ${b / 2}, pero no en el eje vertical.`], [(a * a + b * b) / b, 'Falta dividir por 2.']), por: `{0 = ${a * a} − ${2 * b}y + ${b * b}}, así que {y = [${a * a + b * b}/${2 * b}]}.` }) },
        { tipo: 'txt', q: '¿Cómo podés comprobar, sin dibujar, que (2; 5) está en la mediatriz del segmento de extremos (0; 1) y (6; 3)?', modelo: 'Se calcula el cuadrado de la distancia a cada extremo. A (0; 1): 4 + 16 = 20. A (6; 3): 16 + 4 = 20. Son iguales, así que está en la mediatriz.', mirar: ['Calcula las dos distancias.', 'Las compara.'] }
      ]
    },
    {
      id: 'circunferencia', t: 'Ecuación de la circunferencia', sec: 'Sección 2', pag: '119 a 121', antes: ['mediatriz'],
      meta: 'Escribir y leer la ecuación de una circunferencia.',
      esencial: [
        ['Son los puntos que están a distancia {r} del centro.', ''],
        ['{(x − h)^2 + (y − k)^2 = r^2}', 'Centro {(h; k)} y radio {r}.'],
        ['Para saber dónde está un punto, calculá el primer miembro.', 'Menor que {r^2}: adentro. Igual: sobre ella. Mayor: afuera.'],
        ['Los puntos desde los que un segmento se ve con un ángulo recto forman una circunferencia.', 'El segmento es el diámetro. Los extremos no entran.']
      ],
      fig: () => { const X = v => 150 + v * 26, Y = v => 122 - v * 26; return svg(300, 210, `<line x1="50" y1="${Y(0)}" x2="286" y2="${Y(0)}" ${PUNTA}/><line x1="${X(0)}" y1="204" x2="${X(0)}" y2="6" ${PUNTA}/>` + C(X(1), Y(1), 65, 'nada gr') + L(X(1), Y(1), X(3), Y(2.5), 'eje') + C(X(1), Y(1), 4, 'n') + C(X(3), Y(2.5), 4, 'n') + T(X(1) - 6, Y(1) + 18, '(h; k)', 'f') + T(X(3) + 8, Y(2.5) - 4, '(x; y)', 'f izq') + T(X(1.8), Y(2) - 2, 'r', 'f'), 'Circunferencia de centro (h; k) y radio r, con un punto (x; y)'); },
      ejemplo: {
        t: 'Circunferencia de centro (−2; 3) que pasa por (4; 11)',
        pasos: [['{r^2 = (4 + 2)^2 + (11 − 3)^2}', 'El radio es la distancia del centro al punto.'], ['{r^2 = 36 + 64 = 100}', 'El radio es 10.'], ['{(x + 2)^2 + (y − 3)^2 = 100}', 'La ecuación.'], ['{(5 + 2)^2 + (9 − 3)^2 = 85}', '¿Dónde está (5; 9)? 85 es menor que 100: adentro.']]
      },
      cuidado: 'En {(x + 2)^2} el centro tiene primera coordenada −2. Y el segundo miembro es el cuadrado del radio, no el radio.',
      videos: [['angulo-recto-y-circulo', 'El ángulo recto dibuja una curva']],
      ej: [
        { tipo: 'num', ini: [3, -5, 7], rnd: () => [azar(-8, 8) || 3, azar(-8, 8) || -5, azar(2, 12)], make: (h, k, r) => ({
          q: `¿Cuál es el centro y cuál el radio de {${fac(h)}^2 + ${fac(k, 'y')}^2 = ${r * r}}?`, r: [h, k, r], rot: ['Primera del centro', 'Segunda del centro', 'Radio'], pistas: ['¿Qué números hacen 0 a cada paréntesis?', `¿Qué número al cuadrado da ${r * r}?`], err: [[[-h, -k, r], 'Revisá los signos del centro.'], [[h, k, r * r], 'Ese es el cuadrado del radio.']], por: `Centro (${n(h)}; ${n(k)}) y {${r}^2 = ${r * r}}.` }) },
        { tipo: 'op', ini: [2, 1, 6, 5, 4], rnd: () => { const h = azar(-3, 3), k = azar(-3, 3), u = azar(1, 5), v = azar(1, 5); return [h, k, azar(3, 6), h + u, k + v]; }, make: (h, k, r, x, y) => { const d = (x - h) ** 2 + (y - k) ** 2, ok = d < r * r ? 0 : d === r * r ? 1 : 2; return {
          q: `La circunferencia tiene centro (${n(h)}; ${n(k)}) y radio ${r}. ¿Dónde está (${n(x)}; ${n(y)})?`, ok, ops: ['Adentro', 'Sobre la circunferencia', 'Afuera'], pistas: ['Calculá el cuadrado de la distancia al centro.', `Compará {${x - h}^2 + ${y - k}^2} con ${r * r}.`], err: [0, 1, 2].filter(z => z !== ok).map(z => [z, `El cuadrado de la distancia es ${d} y el del radio, ${r * r}.`]), por: `${d} es ${['menor que', 'igual a', 'mayor que'][ok]} ${r * r}.` }; } },
        { tipo: 'num', ini: [2, 4, 5, 12], rnd: () => { const [u, v] = elegir([3, 4], [5, 12], [8, 6], [8, 15], [9, 12]); return [azar(-4, 4), azar(-4, 4), u, v]; }, make: (h, k, u, v) => { const r = Math.sqrt(u * u + v * v); return {
          q: `¿Qué radio tiene la circunferencia de centro (${n(h)}; ${n(k)}) que pasa por (${n(h + u)}; ${n(k - v)})?`, r, pistas: ['El radio es la distancia del centro al punto.', `En horizontal hay ${u} y en vertical, ${v}.`], err: errs(r, [r * r, 'Falta sacar la raíz.'], [u + v, 'No se suman: es Pitágoras.']), por: `{${u}^2 + ${v}^2 = ${r * r}}, y su raíz es ${r}.` }; } },
        { tipo: 'num', ini: [2, 3, 5], rnd: () => { const [r, k] = elegir([5, 3], [5, 4], [10, 6], [10, 8], [13, 5]); return [azar(-3, 6), k, r]; }, make: (h, k, r) => { const d = Math.sqrt(r * r - k * k); return {
          q: `¿En qué puntos corta al eje horizontal la circunferencia de centro (${n(h)}; ${k}) y radio ${r}? Escribí las primeras coordenadas, la menor primero.`, r: [h - d, h + d], rot: ['Menor', 'Mayor'], pistas: ['En el eje horizontal, {y = 0}.', `{(x − ${p(h)})^2 + ${k * k} = ${r * r}}.`], err: [[[h - r, h + r], `Esos están a la altura del centro, no en el eje.`], [[-d, d], `Falta sumar ${n(h)}.`]].filter(z => z[0].join() !== [h - d, h + d].join()), por: `{(x − ${p(h)})^2 = ${d * d}}: a ${d} de ${n(h)}, para cada lado.` }; } },
        { tipo: 'txt', q: '¿Por qué una circunferencia no es el gráfico de una función?', modelo: 'Porque a una misma entrada le corresponden dos salidas: la vertical corta a la circunferencia arriba y abajo. En una función, cada entrada tiene una sola salida.', mirar: ['Habla de dos salidas para una entrada.'] }
      ]
    },
    {
      id: 'parabola', t: 'La parábola: foco y directriz', sec: 'Sección 3', pag: '121 a 124', antes: ['mediatriz'],
      meta: 'Encontrar la ecuación con el foco y la directriz.',
      esencial: [
        ['Es el conjunto de puntos a igual distancia de un punto y de una recta.', 'El punto es el foco. La recta es la directriz.'],
        ['El vértice está justo en el medio de los dos.', ''],
        ['La distancia a una recta horizontal se mide en vertical.', 'De {(x; y)} a {y = −3} hay {y + 3}.'],
        ['Con foco {(0; p)} y directriz {y = −p}, queda {y = [1/4p] x^2}.', ''],
        ['Cuanto más lejos está el foco del vértice, más abierta es.', '']
      ],
      fig: () => graf({ x: [-6, 6], y: [-3, 6], fun: [[t => t * t / 8]], segs: [[-6, -2, 6, -2, ''], [4, 2, 0, 2], [4, 2, 4, -2]], pts: [[0, 2, 'F', 8, -7], [4, 2, 'P', 8, 0], [0, 0], [4, -2]], textos: [[-3.4, -1.75, 'directriz']], alto: 230, rot: 'Parábola con foco F (0; 2) y directriz y = −2. Un punto P está a 4 del foco y a 4 de la directriz' }),
      ejemplo: {
        t: 'Parábola de foco (0; 2) y directriz {y = −2}',
        pasos: [['{x^2 + (y − 2)^2 = (y + 2)^2}', 'Cuadrados de las distancias al foco y a la recta.'], ['{x^2 + y^2 − 4y + 4 = y^2 + 4y + 4}', 'Desarrollamos.'], ['{x^2 = 8y}', 'Cancelamos y ordenamos.'], ['{y = [1/8] x^2}', 'Coincide con {4p = 4 · 2 = 8}.']],
        fin: 'El punto (4; 2) cumple: está a 4 del foco y a 4 de la recta.'
      },
      cuidado: 'La directriz no es el eje de la parábola ni la toca. Está del otro lado del vértice.',
      videos: [['doblar-una-hoja', 'Una curva hecha de dobleces']],
      ej: [
        { tipo: 'num', ini: [6, -2], rnd: () => { const k = azar(-6, 4); return [k + 2 * azar(1, 5), k]; }, make: (f, d) => ({
          q: `El foco es (0; ${n(f)}) y la directriz, {y = ${d}}. ¿A qué altura está el vértice?`, r: (f + d) / 2, pistas: ['El vértice está a igual distancia de los dos.', `¿Qué número está a mitad de camino entre ${n(d)} y ${n(f)}?`], err: errs((f + d) / 2, [f - d, 'Esa es la distancia del foco a la directriz.'], [(f - d) / 2, 'Esa es la distancia del vértice al foco.'], [0, 'El vértice no siempre está en el origen.']), por: `{[${f} + ${p(d)}/2] = ${n((f + d) / 2)}}.` }) },
        { tipo: 'num', ini: [5], rnd: () => [elegir(4, 5, 6, 7, 10, 0.5, 2.5)], make: P0 => ({
          q: `La parábola de foco (0; ${n(P0)}) y directriz {y = −${n(P0)}} es {y = [1/d] x^2}. ¿Cuánto vale {d}?`, r: 4 * P0, pistas: [`{x^2 + (y − ${n(P0)})^2 = (y + ${n(P0)})^2}.`, `Al desarrollar queda {x^2 = 4 · ${n(P0)} · y}.`], err: errs(4 * P0, [P0, 'Falta multiplicar por 4.'], [2 * P0, 'Los dos dobles productos se suman: son 4 veces.'], [P0 * P0, 'Los cuadrados se cancelan.']), por: `{x^2 = ${n(4 * P0)}y}.` }) },
        { tipo: 'op', ini: [6, 3, 5, 12], rnd: () => { const [x, q] = elegir([4, 2], [6, 3], [8, 4], [4, 1], [8, 2]); return [x, q]; }, make: (x, q) => { const y = x * x / (4 * q); return {
          q: `¿Está (${x}; ${n(y)}) en la parábola de foco (0; ${q}) y directriz {y = −${q}}?`, ok: 0, ops: ['Sí', 'No, está más cerca del foco', 'No, está más cerca de la directriz'], pistas: ['Calculá las dos distancias.', `A la directriz hay {${n(y)} + ${q} = ${n(y + q)}}.`], err: [[1, 'Calculá el cuadrado de la distancia al foco.'], [2, 'La distancia a la directriz se mide en vertical.']], por: `Al foco: {${x}^2 + ${p(y - q)}^2 = ${(y + q) ** 2}}, y su raíz es ${n(y + q)}.` }; } },
        { tipo: 'num', ini: [7], rnd: () => [azar(3, 20)], make: d => ({
          q: `Un punto de una parábola está a ${d} cm del foco. ¿A cuántos centímetros está de la directriz?`, r: d, u: 'cm', pistas: ['¿Qué condición cumplen todos los puntos de la parábola?'].concat('Las dos distancias son iguales.'), err: errs(d, [2 * d, 'Las dos distancias son iguales, no el doble.'], [d / 2, 'Las dos distancias son iguales.']), por: 'Es la definición: igual distancia al foco y a la directriz.' }) },
        { tipo: 'txt', q: '¿Por qué el vértice está siempre justo en el medio entre el foco y la directriz?', modelo: 'Porque el vértice es un punto de la parábola: está a igual distancia del foco y de la directriz. Como está en la perpendicular que va del foco a la recta, tiene que ser el punto medio.', mirar: ['Usa la igualdad de distancias.'] }
      ]
    },
    {
      id: 'foco', t: 'El foco de una cuadrática', sec: 'Secciones 3 y 4', pag: '122 a 127', antes: ['parabola'],
      meta: 'Encontrar el foco con la fórmula y saber para qué sirve en una antena.',
      esencial: [
        ['En {y = ax^2}, el foco es {(0; [1/4a])}.', 'La directriz es {y = −[1/4a]}.'],
        ['Si el vértice se traslada, el foco y la directriz también.', ''],
        ['Con {a} negativo, el foco queda abajo del vértice.', 'Siempre está adentro de la curva.'],
        ['Lo que entra paralelo al eje se refleja hacia el foco.', 'Por eso ahí va el receptor de una antena.'],
        ['Todas las señales recorren el mismo camino y llegan juntas.', '']
      ],
      ejemplo: {
        t: 'Una antena tiene 80 cm de ancho y 10 cm de profundidad. ¿Dónde va el receptor?',
        pasos: [['vértice en (0; 0)', 'Ponemos el fondo en el origen.'], ['pasa por (40; 10)', 'La mitad del ancho y la profundidad.'], ['{10 = a · 1.600}, {a = [1/160]}', 'Despejamos en {y = ax^2}.'], ['{[1/4a] = [160/4] = 40}', 'La distancia al foco.'], ['a 40 cm del fondo', 'Ahí va el receptor.']]
      },
      cuidado: 'Para usar el ancho, tomá la mitad: el eje está en el medio.',
      videos: [['una-sola-parabola', 'Todas las parábolas son la misma'], ['antena-parabolica', 'Todas juntas al foco']],
      ej: [
        { tipo: 'num', ini: [12], rnd: () => [4 * azar(3, 12)], make: d => ({
          q: `¿A qué distancia del vértice está el foco de {y = [1/${d}] x^2}?`, r: d / 4, pistas: ['Es {[1/4a]}.', `{4a = [4/${d}]}. ¿Cuánto es uno sobre eso?`], err: errs(d / 4, [d, 'Falta dividir por 4.'], [4 * d, 'Dividí por 4 en lugar de multiplicar.']), por: `{[${d}/4] = ${d / 4}}.` }) },
        { tipo: 'num', ini: [0.5, 2, 3], rnd: () => [elegir(0.5, 0.25, 1, 2, 0.125), azar(-5, 5), azar(-4, 6)], make: (a, h, k) => ({
          q: `¿Cuáles son las coordenadas del foco de {y = ${a === 1 ? '' : n(a)}${fac(h)}^2 + ${k}}?`.replace(/ \+ 0(?=\})/, ''), r: [h, k + 1 / (4 * a)], rot: ['Primera', 'Segunda'], pistas: ['El vértice se lee en la fórmula.', `El foco está {[1/4 · ${n(a)}] = ${n(1 / (4 * a))}} arriba del vértice.`], err: [[[h, k], 'Ese es el vértice.'], [[h, k - 1 / (4 * a)], 'Por ahí pasa la directriz. El foco está arriba, porque {a} es positivo.'], [[-h, k + 1 / (4 * a)], 'Revisá el signo de la primera coordenada.']].filter(z => z[0].join() !== [h, k + 1 / (4 * a)].join()), por: `Vértice (${n(h)}; ${n(k)}) y {${k} + ${n(1 / (4 * a))} = ${n(k + 1 / (4 * a))}}.` }) },
        { tipo: 'op', ini: [3], rnd: () => [azar(2, 9)], make: a => ({
          q: `¿Dónde están el foco y la directriz de {y = −${a}x^2}?`, ok: 2, ops: ['Los dos arriba del vértice', 'El foco arriba y la directriz abajo', 'El foco abajo y la directriz arriba'], pistas: ['¿Para dónde se abre la parábola?', 'El foco está del lado de adentro.'], err: [[0, 'El vértice está siempre entre los dos.'], [1, 'Eso pasa con {a} positivo.']], por: 'Se abre hacia abajo, y el foco está adentro.' }) },
        { tipo: 'num', ini: [60, 9], rnd: () => elegir([60, 9], [40, 5], [48, 8], [40, 10], [72, 12], [56, 7], [100, 25], [96, 16]).slice(), make: (w, h) => { const f = (w / 2) ** 2 / (4 * h); return {
          q: `Un reflector parabólico tiene ${w} cm de ancho y ${h} cm de profundidad. ¿A cuántos centímetros del fondo está el foco?`, r: f, u: 'cm', pistas: ['Con el vértice en el origen, ¿por qué punto del borde pasa?', `Pasa por (${w / 2}; ${h}): {${h} = a · ${(w / 2) ** 2}}.`], err: errs(f, [w * w / (4 * h), 'Tomá la mitad del ancho.'], [(w / 2) ** 2 / h, 'Falta dividir por 4.'], [h, 'Esa es la profundidad.']), por: `{a = [${h}/${(w / 2) ** 2}]} y {[1/4a] = [${(w / 2) ** 2}/${4 * h}] = ${n(f)}}.` }; } },
        { tipo: 'txt', q: '¿Por qué el receptor de una antena parabólica se pone en el foco?', modelo: 'Porque las señales que llegan de muy lejos son paralelas al eje, y todas rebotan hacia el foco. Ahí se juntan y además llegan al mismo tiempo, porque todos los recorridos miden lo mismo.', mirar: ['Dice que llegan paralelas.', 'Dice que rebotan hacia el foco.'] }
      ]
    },
    {
      id: 'zonas', t: 'Intersección de lugares geométricos', sec: 'Sección 5', pag: '127 a 129', antes: ['foco'],
      meta: 'Dibujar la zona que cumple varias condiciones a la vez.',
      esencial: [
        ['Escribí cada condición con coordenadas.', '"A no más de 4 de (0; 0)": {x^2 + y^2 ≤ 16}.'],
        ['La zona es la intersección.', 'Los puntos que cumplen todas a la vez.'],
        ['El borde entra con {≤} o {≥}. No entra con {<} o {>}.', 'Si no entra, se dibuja punteado.'],
        ['Los puntos donde se cruzan dos bordes cumplen las dos ecuaciones.', '']
      ],
      fig: () => { const X = v => 108 + v * 19, Y = v => 110 - v * 19; return svg(300, 222, `<path class="cl" d="M${X(3)} ${Y(4)}A95 95 0 0 1 ${X(3)} ${Y(-4)}Z"/>` + `<line x1="4" y1="${Y(0)}" x2="292" y2="${Y(0)}" ${PUNTA}/>` + C(X(0), Y(0), 95, 'nada') + L(X(3), 6, X(3), 216, 'eje') + C(X(0), Y(0), 4, 'n') + C(X(6), Y(0), 4, 'n') + C(X(3), Y(4), 3.6, 'b') + C(X(3), Y(-4), 3.6, 'b') + T(X(0) - 4, Y(0) - 9, 'A', 'f') + T(X(6), Y(0) - 9, 'B', 'f') + T(X(3) + 7, Y(4) - 2, '(3; 4)', 'izq') + T(X(3) + 7, Y(-4) + 12, '(3; −4)', 'izq'), 'Círculo de centro A y radio 5, recta punteada x = 3 y la zona del círculo que queda del lado de B'); },
      ejemplo: {
        t: 'Puntos a no más de 5 de {A} (0; 0) y más cerca de {B} (6; 0) que de {A}',
        pasos: [['{x^2 + y^2 ≤ 25}', 'A no más de 5 de {A}. El borde entra.'], ['{x > 3}', 'La mediatriz de {AB} es {x = 3}. Más cerca de {B}: a la derecha.'], ['{9 + y^2 = 25}', 'Los bordes se cruzan con {x = 3}.'], ['(3; 4) y (3; −4)', 'La zona es la parte del círculo a la derecha de la recta.']]
      },
      cuidado: '"Más cerca de" no incluye la igualdad: la mediatriz va punteada. "A no más de" sí la incluye.',
      videos: [['cumplir-las-dos', 'Cumplir las dos a la vez']],
      ej: [
        { tipo: 'op', ini: [6, 2, -1], rnd: () => [azar(2, 9), azar(1, 6), -azar(1, 6)], make: (r, h, k) => ({
          q: `¿Cómo se escribe "a más de ${r} de (${h}; ${n(k)})"?`, ok: 1, ops: [`{(x − ${h})^2 + (y + ${-k})^2 > ${r}}`, `{(x − ${h})^2 + (y + ${-k})^2 > ${r * r}}`, `{(x − ${h})^2 + (y + ${-k})^2 ≥ ${r * r}}`], pistas: ['El primer miembro es el cuadrado de la distancia.', '¿"Más de" incluye la igualdad?'], err: [[0, `Falta elevar ${r} al cuadrado.`], [2, `"Más de" no incluye los que están justo a ${r}.`]], por: `Distancia mayor que ${r}: su cuadrado es mayor que ${r * r}.` }) },
        { tipo: 'op', ini: [10], rnd: () => [2 * azar(2, 9)], make: b => ({
          q: `{A} es (0; 0) y {B} es (${b}; 0). ¿Qué puntos están más cerca de {A} que de {B}?`, ok: 0, ops: [`{x < ${b / 2}}`, `{x > ${b / 2}}`, `{x ≤ ${b / 2}}`], pistas: ['¿Dónde están los que quedan a igual distancia?', `La mediatriz es {x = ${b / 2}}.`], err: [[1, 'Esos están más cerca de {B}.'], [2, `Los de {x = ${b / 2}} están a igual distancia.`]], por: `Los que están a la izquierda de {x = ${b / 2}}.` }) },
        { tipo: 'num', ini: [13, 5], rnd: () => elegir([13, 5], [10, 6], [10, 8], [17, 8], [15, 9], [13, 12]).slice(), make: (r, x) => ({
          q: `¿A qué altura, positiva, se cruzan {x^2 + y^2 = ${r * r}} y {x = ${x}}?`, r: Math.sqrt(r * r - x * x), pistas: [`Reemplazá {x} por ${x}.`, `{y^2 = ${r * r} − ${x * x}}.`], err: errs(Math.sqrt(r * r - x * x), [r * r - x * x, 'Falta sacar la raíz.'], [r - x, 'Se restan los cuadrados, no los números.']), por: `{y^2 = ${r * r - x * x}}: en (${x}; ${Math.sqrt(r * r - x * x)}).` }) },
        { tipo: 'num', ini: [3, 5], rnd: () => { const a = azar(1, 6); return [a, a + azar(1, 4)]; }, make: (a, b) => ({
          q: `La zona de puntos a más de ${a} cm y a menos de ${b} cm de un punto es un anillo. Su área es un número por {π}. ¿Cuál es ese número?`, r: b * b - a * a, pistas: ['Es el círculo grande menos el chico.', `{π · ${b}^2 − π · ${a}^2}.`], err: errs(b * b - a * a, [(b - a) ** 2, 'Se restan las áreas, no los radios.'], [b * b + a * a, 'El círculo chico se resta.'], [b * b, 'Falta restar el círculo chico.']), por: `{${b * b} − ${a * a} = ${b * b - a * a}}.` }) },
        { tipo: 'txt', q: 'Un farol alumbra hasta 9 m a su alrededor. Está a 7 m de un paredón largo y recto. ¿Cómo describirías la zona alumbrada?', modelo: 'Son los puntos que cumplen dos condiciones a la vez: estar a 9 m o menos del farol y del mismo lado del paredón. Es un círculo de radio 9 al que el paredón le corta una parte. Los bordes entran.', mirar: ['Nombra las dos condiciones.', 'Dice que tienen que cumplirse a la vez.'] }
      ]
    }
  ],

  diag: [
    { t: 'mediatriz', q: '¿Qué forman los puntos a igual distancia de otros dos?', ok: 1, ops: ['Un punto', 'Una recta', 'Una circunferencia'], err: { 0: 'El punto medio cumple, pero hay más.', 2: 'Eso pasa con igual distancia a uno solo.' } },
    { t: 'mediatriz', q: '¿Cuál está a igual distancia de (0; 0) y de (12; 0)?', ok: 2, ops: ['(12; 4)', '(0; 4)', '(6; 9)'], err: { 0: 'Está justo arriba del segundo.', 1: 'Está justo arriba del primero.' } },
    { t: 'circunferencia', q: '¿Cuál es el centro de {(x − 1)^2 + (y + 7)^2 = 9}?', ok: 0, ops: ['(1; −7)', '(−1; 7)', '(1; 7)'], err: { 1: 'Los signos están al revés.', 2: '{y + 7} vale 0 en −7.' } },
    { t: 'circunferencia', q: 'La circunferencia es {x^2 + y^2 = 100}. ¿Dónde está (7; 7)?', ok: 0, ops: ['Adentro', 'Sobre ella', 'Afuera'], err: { 1: '{49 + 49 = 98}, no 100.', 2: '98 es menor que 100.' } },
    { t: 'parabola', q: 'Un punto de una parábola está a 6 del foco. ¿A cuánto está de la directriz?', ok: 1, ops: ['3', '6', '12'], err: { 0: 'Las dos distancias son iguales.', 2: 'Las dos distancias son iguales.' } },
    { t: 'parabola', q: 'El foco es (0; 7) y la directriz, {y = 1}. ¿Cuál es el vértice?', ok: 2, ops: ['(0; 0)', '(0; 3)', '(0; 4)'], err: { 0: 'El vértice no siempre es el origen.', 1: '3 es la distancia al foco. Falta sumarle 1.' } },
    { t: 'foco', q: '¿Cuál es el foco de {y = [1/4] x^2}?', ok: 0, ops: ['(0; 1)', '(0; 4)', '(0; {[1/4]})'], err: { 1: 'Es {[1/4a]}: uno sobre 1.', 2: 'Ese es el valor de {a}.' } },
    { t: 'foco', q: 'Una señal entra paralela al eje de una antena parabólica. ¿Hacia dónde rebota?', ok: 1, ops: ['Hacia el vértice', 'Hacia el foco', 'Vuelve por donde vino'], err: { 0: 'El vértice es el fondo de la antena.', 2: 'Eso pasa solo con la que llega justo al vértice.' } },
    { t: 'zonas', q: '¿Cómo se escribe "a 3 o menos de (0; 0)"?', ok: 2, ops: ['{x^2 + y^2 < 9}', '{x^2 + y^2 ≤ 3}', '{x^2 + y^2 ≤ 9}'], err: { 0: 'Los que están justo a 3 también entran.', 1: 'Falta elevar 3 al cuadrado.' } },
    { t: 'zonas', q: 'Una zona pide {x > 1} e {y > 2}. ¿Cuál está en la zona?', ok: 0, ops: ['(4; 3)', '(4; 1)', '(1; 5)'], err: { 1: 'No cumple la segunda condición.', 2: '1 no es mayor que 1.' } }
  ],

  examen: [
    { temas: ['mediatriz'], q: ['{A} es (−1; 4) y {B} es (3; −2).', ['Encontrá la ecuación de los puntos a igual distancia de los dos.', 'Comprobá que pasa por el punto medio.', '¿Está (4; 3) en esa recta?']],
      res: ['<b>a)</b> {(x + 1)^2 + (y − 4)^2 = (x − 3)^2 + (y + 2)^2}. Queda {8x − 12y = −4}, o {y = [2/3] x + [1/3]}.', '<b>b)</b> El punto medio es (1; 1): {[2/3] + [1/3] = 1}.', '<b>c)</b> Sí: {[8/3] + [1/3] = 3}.'], si: 'Desarrolla bien los cuadrados.', no: 'Dar solo el punto medio.' },
    { temas: ['circunferencia'], q: ['Una circunferencia tiene un diámetro de extremos (−3; 2) y (9; 18).', ['¿Cuáles son el centro y el radio?', 'Escribí la ecuación.', '¿Se ve ese diámetro con un ángulo recto desde (11; 4)?']],
      res: ['<b>a)</b> Centro (3; 10). {r^2 = 6^2 + 8^2 = 100}: radio 10.', '<b>b)</b> {(x − 3)^2 + (y − 10)^2 = 100}.', '<b>c)</b> {8^2 + (−6)^2 = 100}: está en la circunferencia y no es un extremo. Sí.'], si: 'Relaciona el ángulo recto con la circunferencia.', no: 'Tomar el diámetro como radio.' },
    { temas: ['parabola'], q: ['El foco es (0; 5) y la directriz, {y = −5}.', ['Encontrá la ecuación con las distancias.', '¿A qué altura está el punto con {x = 10}?', 'Comprobá que está a igual distancia del foco y de la directriz.']],
      res: ['<b>a)</b> {x^2 + (y − 5)^2 = (y + 5)^2}: {x^2 = 20y}, o {y = [1/20] x^2}.', '<b>b)</b> {[100/20] = 5}.', '<b>c)</b> De (10; 5) al foco hay 10. A la directriz, {5 + 5 = 10}.'], si: 'Parte de la igualdad de distancias.', no: 'Dar la fórmula sin poder comprobarla.' },
    { temas: ['foco'], q: ['La función es {y = [1/12] (x − 4)^2 − 1}.', ['¿Cuál es el vértice?', '¿Cuál es el foco?', '¿Cuál es la directriz?']],
      res: ['<b>a)</b> (4; −1).', '<b>b)</b> {[1/4a] = [12/4] = 3}: el foco es (4; 2).', '<b>c)</b> {y = −4}.'], si: 'Traslada el foco y la directriz con el vértice.', no: 'Dar (0; 3).' },
    { temas: ['foco'], q: ['Una cocina solar tiene un espejo parabólico de 160 cm de ancho y 32 cm de profundidad.', ['Ubicá los ejes y encontrá la fórmula del perfil.', '¿A qué distancia del fondo hay que poner la olla? ¿Por qué?']],
      res: ['<b>a)</b> Con el vértice en el origen pasa por (80; 32): {a = [32/6.400] = [1/200]}.', '<b>b)</b> {[200/4] = 50}: a 50 cm. Los rayos llegan paralelos al eje y rebotan hacia el foco.'], si: 'Usa la mitad del ancho y explica el rebote.', no: 'Reemplazar con {x = 160}.' },
    { temas: ['zonas'], q: ['Dos antenas de celular están en (0; 0) y (12; 0), en kilómetros. Un celular se conecta a la más cercana, si está a 10 km o menos.', ['Escribí las condiciones para conectarse a la primera.', '¿Dónde se cruzan los bordes?', 'Dibujá la zona.']],
      res: ['<b>a)</b> {x^2 + y^2 ≤ 100} y {x < 6}.', '<b>b)</b> {36 + y^2 = 100}: (6; 8) y (6; −8).', '<b>c)</b> El círculo de radio 10, sin la parte que queda a la derecha de {x = 6}. La recta va punteada.'], si: 'Distingue qué borde entra y cuál no.', no: 'Escribir {x^2 + y^2 ≤ 10}.' }
  ]
});

CAPS[9].resumen = {
  mediatriz: [
    ['Todos los que cumplen, y solo ellos', 'Un lugar geométrico es el conjunto completo de puntos que cumplen una condición.', 'A 3 cm de un punto: una circunferencia entera, no un solo punto.', '', ''],
    ['A igual distancia de dos puntos', 'Queda una recta: la mediatriz. Pasa por el medio y es perpendicular al segmento.', 'De (1; 1) y (5; 5): {y = −x + 6}. Pasa por (3; 3).', '', 'Se escriben los cuadrados de las distancias y se igualan.']
  ],
  circunferencia: [
    ['Siempre a la misma distancia', 'La ecuación dice que el cuadrado de la distancia al centro es el cuadrado del radio.', '{(x − 1)^2 + (y + 7)^2 = 9}: centro (1; −7) y radio 3.', '{(x − h)^2 + (y − k)^2 = r^2}', 'Si da menos que {r^2}, el punto está adentro; si da más, afuera.'],
    ['Ver un segmento con un ángulo recto', 'Los puntos desde donde se ve así forman la circunferencia que lo tiene como diámetro.', 'De (−5; 0) a (5; 0): desde (3; 4) el ángulo es recto, porque {9 + 16 = 25}.', '', 'Los dos extremos no entran.']
  ],
  parabola: [
    ['Entre un punto y una recta', 'Cada punto de la parábola está a igual distancia del foco y de la directriz.', 'Foco (0; 2) y directriz {y = −2}: (4; 2) está a 4 de los dos.', 'Foco {(0; p)} y directriz {y = −p}: {y = [1/4p] x^2}', 'El vértice queda justo en el medio.']
  ],
  foco: [
    ['Dónde está el foco', 'Se calcula con el coeficiente de {x^2}. Cuanto más abierta es la parábola, más lejos está.', '{y = [1/12] x^2}: {[12/4] = 3}. Foco (0; 3).', '{y = ax^2}: foco {(0; [1/4a])}', 'Si la parábola se traslada, el foco va con ella.'],
    ['Para qué sirve', 'Todo lo que entra paralelo al eje rebota hacia el foco.', 'Una antena con el foco a 40 cm lleva el receptor a 40 cm del fondo.', '', '']
  ],
  zonas: [
    ['Cumplir todo a la vez', 'Dibujás cada condición y te quedás con la parte común.', 'A 5 o menos de (0; 0) y con {x > 3}: una parte del círculo.', '', 'El borde entra con {≤} y {≥}. Con {<} y {>} va punteado.']
  ]
};
CAPS[9].figs = { mediatriz: 1, circunferencia: 0, parabola: 0, zonas: 0 };
}
mover(9, 'parabola', 'parabola', 'Mover la parábola');
