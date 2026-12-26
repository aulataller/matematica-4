// Capítulo 4. No editar acá: se arma con fuentes/armar.sh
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
CAPS[4] = conMat({
  num: 4, titulo: 'Funciones polinómicas: gráfico, raíces y signo', corto: 'funciones polinómicas', neg: true,
  mapa: [['potencias'], ['cubica', 'lejos'], ['signos'], ['aproximar']],
  fuera: 'Queda afuera la prueba de que el volumen de la caja de alambre no pasa de 64 cm³ (sección 5.1, página 60): si entra, estudiala del libro.',
  previo: 'Este capítulo usa trasladar gráficos y la función cuadrática, de Matemática 3.',
  pregunta: '¿cómo se corta una hoja para armar la caja más grande?',

  temas: [
    {
      id: 'potencias', t: 'Funciones pares e impares', sec: 'Sección 1', pag: '51 y 52', antes: [],
      meta: 'Saber qué le pasa a la salida cuando la entrada cambia de signo.',
      esencial: [
        ['Con exponente par, los opuestos dan lo mismo.', '{(−2)^4 = 16} y {2^4 = 16}.'],
        ['Con exponente impar, dan opuestos.', '{(−2)^3 = −8} y {2^3 = 8}.'],
        ['Una función es par si {f(−x) = f(x)}.', 'El gráfico es simétrico respecto del eje vertical.'],
        ['Es impar si {f(−x) = −f(x)}.', 'El gráfico es simétrico respecto del origen.'],
        ['Muchas no son ni pares ni impares.', 'Para descartar alcanza una entrada.']
      ],
      fig: () => graf({ x: [-2, 2], y: [-4, 4, 2], fun: [[t => t * t], [t => t ** 3, '']], pts: [[-1, 1], [1, 1], [-1, -1]], textos: [[-1.35, 3.2, 'x²'], [1.25, 3.4, 'x³'], [-1.1, -3, 'x³']], alto: 210, rot: 'El gráfico de x al cuadrado se dobla por el eje; el de x al cubo da media vuelta' }),
      ejemplo: {
        t: '¿{f(x) = x^3 − 4x} es par, impar o ninguna?',
        pasos: [['{f(−x) = (−x)^3 − 4 · (−x)}', 'Cambiamos {x} por {−x}.'], ['{= −x^3 + 4x}', 'El cubo cambia de signo y {4x} también.'], ['{= −(x^3 − 4x)}', 'Es la original con todos los signos cambiados.'], ['{f(−x) = −f(x)}', 'Es impar.']]
      },
      cuidado: '"Impar" no quiere decir "no par". {x^2 + x} no es par, y tampoco es impar: en 1 da 2 y en −1 da 0.',
      videos: [['par-o-impar', 'Doblar o dar media vuelta']],
      ej: [
        { tipo: 'num', ini: [3, 3], rnd: () => { const b = azar(2, 5); return [b, b < 4 ? azar(2, 5) : azar(2, 3)]; }, make: (b, k) => ({
          q: `¿Cuánto es {(−${b})^${k}}?`, r: (-b) ** k, pistas: ['¿Cuántos signos menos se multiplican?', `Son ${k}: una cantidad ${k % 2 ? 'impar' : 'par'}.`],
          err: errs((-b) ** k, [-((-b) ** k), `${k} signos menos ${k % 2 ? 'dejan uno' : 'se compensan de a pares'}.`], [-b * k, 'Multiplicaste por el exponente.']), por: `Son ${k} factores negativos: el resultado es ${k % 2 ? 'negativo' : 'positivo'}.` }) },
        { tipo: 'op', ini: [3, 5], rnd: () => [azar(2, 9), azar(1, 9)], make: (a, b) => ({
          q: `¿Cómo es la función {f(x) = ${a}x^4 + ${b}x^2}?`, ok: 0, ops: ['Par', 'Impar', 'Ninguna de las dos'],
          pistas: ['Mirá los exponentes.', 'Compará {f(1)} con {f(−1)}.'], err: [[1, `{f(1)} y {f(−1)} dan lo mismo, ${a + b}: no son opuestos.`], [2, 'Los dos exponentes son pares: al cambiar el signo de {x} no cambia nada.']], por: '{(−x)^4 = x^4} y {(−x)^2 = x^2}.' }) },
        { tipo: 'num', ini: [3, 8], rnd: () => [azar(2, 9), azar(2, 20) * elegir(1, -1)], make: (a, b) => ({
          q: `Una función impar cumple {f(${a}) = ${n(b)}}. ¿Cuánto vale {f(−${a})}?`, r: -b, pistas: ['En una función impar, entradas opuestas dan salidas opuestas.', `¿Cuál es el opuesto de ${n(b)}?`],
          err: errs(-b, [b, 'Eso pasa en una función par.'], [a, 'Esa es la entrada.']), por: `{f(−${a}) = −f(${a}) = ${n(-b)}}.` }) },
        { tipo: 'op', ini: [0.6], rnd: () => [elegir(0.2, 0.3, 0.6, 0.7, 0.9)], make: a => ({
          q: `Ordená de menor a mayor: {${n(a)}^2}, {${n(a)}^5}, {1,5^2}.`, ok: 1, ops: [`{${n(a)}^2}, {${n(a)}^5}, {1,5^2}`, `{${n(a)}^5}, {${n(a)}^2}, {1,5^2}`, `{1,5^2}, {${n(a)}^5}, {${n(a)}^2}`],
          pistas: ['Multiplicar por un número menor que 1, ¿agranda o achica?', `{1,5^2} es mayor que 1. ¿Y las potencias de ${n(a)}?`], err: [[0, `Entre 0 y 1, con más factores el resultado es menor.`], [2, '{1,5^2 = 2,25}: es la mayor.']], por: `Cada factor ${n(a)} achica el resultado.` }) },
        { tipo: 'txt', q: '¿{f(x) = x^3 + 2} es impar? Justificá con una entrada y su opuesta.', modelo: 'No. f(1) = 3 y f(−1) = 1. Para ser impar tendría que dar −3. Tampoco es par, porque 3 y 1 no son iguales. El 2 no cambia de signo cuando cambia x.', mirar: ['Calcula dos salidas.', 'Descarta las dos posibilidades.'] }
      ]
    },
    {
      id: 'cubica', t: 'La función cúbica y sus traslaciones', sec: 'Sección 2', pag: '53 y 54', antes: ['potencias'],
      meta: 'Leer el centro y el crecimiento, y despejar con raíz cúbica.',
      esencial: [
        ['{x^3} crece siempre.', 'El número mayor tiene el cubo mayor, también entre negativos.'],
        ['{y = a(x − h)^3 + k} es {ax^3} trasladada.', 'Su centro de simetría es ({h; k}).'],
        ['Crece si {a > 0} y decrece si {a < 0}.', 'No tiene un punto más alto ni uno más bajo.'],
        ['La ecuación tiene siempre una única solución.', 'Los negativos también tienen raíz cúbica.']
      ],
      fig: () => graf({ x: [-3, 4], y: [-6, 8, 2], fun: [[t => t ** 3, 'eje'], [t => (t - 1) ** 3 + 2]], pts: [[0, 0], [1, 2, '(1; 2)', 8, 14]], alto: 220, rot: 'La cúbica con centro en el origen, punteada, y la trasladada con centro en (1; 2)' }),
      ejemplo: {
        t: '¿Dónde corta al eje horizontal {y = 3(x − 2)^3 + 81}?',
        pasos: [['{3(x − 2)^3 + 81 = 0}', 'En el eje horizontal, la salida es 0.'], ['{(x − 2)^3 = −27}', 'Restamos 81 y dividimos por 3.'], ['{x − 2 = −3}', 'La raíz cúbica de −27 es −3.'], ['{x = −1}', 'Sumamos 2. Es la única solución.']]
      },
      cuidado: 'En {(x + 4)^3 − 1}, el centro es (−4; −1), no (4; −1). Es la entrada que hace 0 al paréntesis.',
      videos: [['cubo-y-placas', 'Lo que un cubo le saca a otro']],
      ej: [
        { tipo: 'num', ini: [2, 3, -5], rnd: () => [elegir(-3, -2, 2, 3, 4), azar(-7, 7) || 2, azar(-9, 9) || 4], make: (a, h, k) => ({
          q: `¿Cuál es el centro de simetría de {y = ${a}${fac(h)}^3 + ${k}}?`, r: [h, k], rot: ['Primera coordenada', 'Segunda coordenada'],
          pistas: ['¿Qué entrada hace 0 al paréntesis?', 'Con esa entrada, ¿cuánto vale la salida?'], err: [[[-h, k], 'Revisá el signo: es la entrada que hace 0 al paréntesis.'], [[k, h], 'Están al revés: primero la entrada.']], por: `Con {x = ${h}} el paréntesis vale 0 y la salida es ${n(k)}.` }) },
        { tipo: 'num', ini: [2, 1, 3, 5], rnd: () => [azar(2, 5), azar(-4, 5) || 1, elegir(-3, -2, 2, 3, 4), azar(-6, 9) || 5], make: (a, h, d, k) => ({
          q: `Resolvé {${a}${fac(h)}^3 + ${k} = ${a * d ** 3 + k}}.`, r: h + d,
          pistas: ['Dejá solo el cubo.', `{${fac(h)}^3 = ${d ** 3}}.`], err: errs(h + d, [d, 'Ese es el valor del paréntesis. Falta despejar {x}.'], [d - h, 'Revisá el signo al despejar.'], [h - d, 'Revisá el signo de la raíz cúbica.']), por: `{x + ${-h} = ${d}}, así que {x = ${h + d}}.` }) },
        { tipo: 'op', ini: [4, 2, 7], rnd: () => [azar(2, 6), azar(1, 6), azar(1, 9)], make: (a, h, k) => ({
          q: `¿Qué pasa con {y = −${a}(x + ${h})^3 + ${k}}?`, ok: 2, ops: ['Crece siempre', `Crece hasta {x = −${h}} y después decrece`, 'Decrece siempre'],
          pistas: ['Mirá el signo del número que multiplica al cubo.', 'Probá con dos entradas, una a cada lado del centro.'], err: [[0, 'El factor es negativo: da vuelta el crecimiento de {x^3}.'], [1, 'Eso hace una parábola. La cúbica no tiene máximo.']], por: `{x^3} crece siempre, y al multiplicar por −${a} cambia el orden.` }) },
        { tipo: 'num', ini: [1, 4, 2, 28], rnd: () => { const h = azar(-3, 3), k = azar(-5, 5), a = elegir(-3, -2, 2, 3, 5), d = elegir(1, 2); return [h, k, d, a * d ** 3 + k]; }, make: (h, k, d, z) => { const a = (z - k) / d ** 3; return {
          q: `Una cúbica movida tiene centro ({${h}; ${k}}) y pasa por ({${h + d}; ${z}}). ¿Cuánto vale {a} en {y = a(x − h)^3 + k}?`, r: a,
          pistas: ['Reemplazá el centro y después el punto.', `Queda {a · ${d}^3 + ${k} = ${z}}.`], err: errs(a, [z - k, `Falta dividir por {${d}^3 = ${d ** 3}}.`], [z, `Falta restar ${n(k)}.`]), por: `{a = [${z - k}/${d ** 3}] = ${a}}.` }; } },
        { tipo: 'txt', q: '¿Por qué {x^2 = −8} no tiene solución y {x^3 = −8} sí?', modelo: 'Un cuadrado nunca es negativo: menos por menos da más. En cambio, tres factores negativos dan un negativo. −2 al cubo es −8, así que la solución es −2.', mirar: ['Compara la cantidad de signos menos.', 'Da la solución de la segunda.'] }
      ]
    },
    {
      id: 'lejos', t: 'Grado y qué pasa lejos', sec: 'Sección 3', pag: '55 a 57', antes: ['potencias'],
      meta: 'Saber de qué lado empieza y termina un gráfico sin dibujarlo.',
      esencial: [
        ['El grado es el mayor exponente. Su coeficiente se llama principal.', 'En {5 − 2x^3 + x}: grado 3, principal −2.'],
        ['Al multiplicar polinomios, los grados se suman.', ''],
        ['Lejos del 0 manda el término principal.', 'Los demás son muy chicos al lado de él.'],
        ['Grado par: los dos extremos van para el mismo lado.', 'Arriba si el principal es positivo; abajo si es negativo.'],
        ['Grado impar: van para lados opuestos.', 'Con principal positivo, de abajo hacia arriba.']
      ],
      fig: () => { let s = ''; [['par, +', 'M8 10Q22 60 38 40T70 10'], ['par, −', 'M8 60Q22 10 38 30T70 60'], ['impar, +', 'M8 62Q24 -6 38 36T70 8'], ['impar, −', 'M8 8Q24 78 38 34T70 62']].forEach(([t, d], i) => s += `<path class="nada gr" transform="translate(${i * 86 + 2} 4)" d="${d}"/>` + T(i * 86 + 41, 92, t, 'f')); return svg(346, 100, s, 'Cuatro formas según el grado y el signo del coeficiente principal'); },
      ejemplo: {
        t: '¿Qué hace {f(x) = (1 − 2x)(x^2 + 5)} lejos del 0?',
        pasos: [['{−2x · x^2 = −2x^3}', 'El término principal sale de los dos principales.'], ['grado 3, principal −2', 'Impar y negativo.'], ['empieza arriba y termina abajo', 'Como {−2x^3}.']]
      },
      cuidado: 'El principal no es el que está escrito primero. En {7 + x^2 − 3x^5} es −3.',
      videos: [['curva-desde-lejos', 'Visto desde lejos']],
      ej: [
        { tipo: 'num', ini: [2, 3, 1], rnd: () => [azar(1, 3), azar(1, 3), azar(1, 3)], make: (a, b, c) => ({
          q: `¿Qué grado tiene {(x + 1)^${a} · (x^2 + 3)^${b} · x^${c}}?`.replace(/\^1(?=[ }])/g, ''), r: a + 2 * b + c, pistas: ['Al multiplicar, los grados se suman.', `{(x^2 + 3)^${b}} tiene grado ${2 * b}.`],
          err: errs(a + 2 * b + c, [a + b + c, `{x^2 + 3} ya tiene grado 2.`], [Math.max(a, 2 * b, c), 'Tomaste el mayor. En un producto, los grados se suman.']), por: `{${a} + ${2 * b} + ${c} = ${a + 2 * b + c}}.` }) },
        { tipo: 'num', ini: [4, 6, 3], rnd: () => [azar(2, 9), azar(2, 9), azar(2, 9)], make: (a, b, c) => ({
          q: `¿Cuál es el coeficiente principal de {${a}x − ${b}x^4 + ${c}x^3}?`, r: -b, pistas: ['Buscá el mayor exponente.', 'El signo va con el coeficiente.'], err: errs(-b, [b, 'Falta el signo.'], [a, 'Ese está escrito primero, pero no tiene el mayor exponente.'], [4, 'Ese es el grado.']), por: `El término de mayor grado es {−${b}x^4}.` }) },
        { tipo: 'op', ini: [5, 9, 2], rnd: () => [azar(2, 6), azar(2, 9), azar(1, 9)], make: (a, b, c) => ({
          q: `¿Cómo se ve lejos del 0 el gráfico de {${b}x^2 − ${a}x^3 + ${c}}?`, ok: 1, ops: ['Empieza abajo y termina arriba', 'Empieza arriba y termina abajo', 'Baja de los dos lados'], pistas: ['¿Cuál es el término principal?', `Es {−${a}x^3}. Pensá en {x = 100} y en {x = −100}.`],
          err: [[0, 'Eso pasa con principal positivo. Acá es negativo.'], [2, 'Eso pasa con grado par.']], por: `En −100 es positivo y en 100, negativo.` }) },
        { tipo: 'op', ini: [0], rnd: null, make: () => ({ q: '¿Cuál de estas funciones no es polinómica?', ok: 2, ops: ['{(x − 1)(x + 1)^2}', '8', '{x^2 + [3/x]}'], pistas: ['Los exponentes tienen que ser naturales o 0.', '¿Qué exponente tiene {[1/x]}?'], err: [[0, 'Al multiplicar queda una suma de potencias naturales.'], [1, 'Es una constante: grado 0.']], por: '{[1/x] = x^{−1}}, y −1 no es natural.' }) },
        { tipo: 'txt', q: 'Un gráfico polinómico empieza abajo y termina abajo. ¿Qué podés decir del grado y del coeficiente principal?', modelo: 'El grado es par, porque los dos extremos van para el mismo lado, y el coeficiente principal es negativo, porque van hacia abajo. No se sabe qué pasa en el medio ni cuál es el grado exacto.', mirar: ['Dice par y negativo.', 'Aclara qué no se puede saber.'] }
      ]
    },
    {
      id: 'signos', t: 'Raíces, signo y fórmula', sec: 'Sección 4', pag: '57 a 59', antes: ['cubica', 'lejos'],
      meta: 'Dibujar un boceto con los factores y encontrar la fórmula con las raíces.',
      esencial: [
        ['Cada factor {x − r} da una raíz {r}.', 'Un producto es 0 solo si algún factor es 0.'],
        ['Entre dos raíces seguidas el signo no cambia.', 'El gráfico no tiene saltos: para cambiar de signo tiene que pasar por 0.'],
        ['Para saber el signo, mirá cada factor.', 'O probá con una entrada del intervalo.'],
        ['Las raíces no alcanzan para saber la fórmula.', 'Falta el factor {a}, que sale de otro punto.']
      ],
      fig: () => graf({ x: [-3, 5], y: [-10, 12, 5], fun: [[t => (t + 2) * (t - 1) * (t - 4)]], pts: [[-2, 0], [1, 0], [4, 0], [0, 8, '8', 8, 0]], alto: 210, rot: 'Gráfico que corta al eje en −2, 1 y 4, y al eje vertical en 8' }),
      ejemplo: {
        t: 'La polinómica de grado 3 con raíces −1, 2 y 4 que pasa por (0; 24)',
        pasos: [['{f(x) = a(x + 1)(x − 2)(x − 4)}', 'Un factor por raíz.'], ['{a · 1 · (−2) · (−4) = 24}', 'Usamos el punto (0; 24).'], ['{a = 3}', 'Dividimos por 8.'], ['{f(x) = 3(x + 1)(x − 2)(x − 4)}', 'Es positiva entre −1 y 2, y después de 4.']]
      },
      cuidado: 'La raíz −1 trae el factor {x + 1}, no {x − 1}. El factor tiene que dar 0 en la raíz.',
      videos: [['signos-por-factores', 'Un signo por vez']],
      ej: [
        { tipo: 'num', ini: [2, -3, 1, 4], rnd: () => { const l = mezclar([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]).slice(0, 3).sort((a, b) => a - b); return [elegir(-2, 2, 3), ...l]; }, make: (a, u, v, w) => ({
          q: `¿En qué altura corta al eje vertical {f(x) = ${a}${fac(u)}${fac(v)}${fac(w)}}?`, r: -a * u * v * w,
          pistas: ['En el eje vertical, {x = 0}.', `{${a} · ${p(-u)} · ${p(-v)} · ${p(-w)}}.`], err: errs(-a * u * v * w, [a * u * v * w, 'Multiplicaste las raíces. En 0 cada factor vale lo opuesto de la raíz.'], [-u * v * w, `Falta el ${n(a)}.`]), por: `{${a} · ${p(-u)} · ${p(-v)} · ${p(-w)} = ${-a * u * v * w}}.` }) },
        { tipo: 'op', ini: [-2, 1, 5], rnd: () => { const u = azar(-6, -1), v = azar(0, 2), w = azar(4, 8); return [u, v, w]; }, make: (u, v, w) => ({
          q: `¿Dónde es positiva {f(x) = ${v === 0 ? 'x' : ''}${fac(u)}${v === 0 ? '' : fac(v)}${fac(w)}}?`, ok: 0, ops: [`Entre ${n(u)} y ${v}, y después de ${w}`, `Antes de ${n(u)}, y entre ${v} y ${w}`, `Solo después de ${w}`],
          pistas: [`Después de ${w} los tres factores son positivos.`, 'Al pasar por cada raíz cambia un solo signo.'], err: [[1, 'Es al revés: ahí es negativa.'], [2, `Entre ${n(u)} y ${v} hay dos factores negativos: el producto es positivo.`]], por: `De derecha a izquierda los signos son +, −, +, −.` }) },
        { tipo: 'num', ini: [-2, 1, 3, 12], rnd: () => { const [u, v, w] = elegir([-2, 1, 3], [-1, 2, 5], [-3, -1, 2], [1, 2, 4], [-4, 1, 2]), a = elegir(-3, -2, 2, 3, 4); return [u, v, w, -a * u * v * w]; }, make: (u, v, w, z) => { const a = z / (-u * v * w); return {
          q: `Una polinómica de grado 3 tiene raíces ${n(u)}, ${n(v)} y ${w}, y pasa por (0; ${n(z)}). ¿Cuál es el coeficiente principal?`, r: a,
          pistas: [`Escribí {a${fac(u)}${fac(v)}${fac(w)}} y reemplazá {x} por 0.`, `{a · ${p(-u * v * w)} = ${z}}.`], err: errs(a, [-a, 'Revisá los signos de los factores en 0.'], [z, 'Esa es la salida en 0.']), por: `{a = [${z}/${-u * v * w}] = ${a}}.` }; } },
        { tipo: 'op', ini: [2, 6], rnd: () => { const u = azar(-5, 1); return [u, u + azar(2, 6)]; }, make: (u, w) => ({
          q: `¿Cuál es la solución de {${fac(u)}${fac(w)} · (x^2 + 1) < 0}?`, ok: 1, ops: [`{x < ${u}} o {x > ${w}}`, `Entre ${n(u)} y ${n(w)}`, 'No tiene solución'],
          pistas: ['{x^2 + 1} es siempre positivo: no cambia ningún signo.', `Probá con una entrada entre ${n(u)} y ${n(w)}.`], err: [[0, 'Ahí los dos factores tienen igual signo: el producto es positivo.'], [2, `Entre las raíces, un factor es positivo y el otro, negativo.`]], por: 'Entre las raíces los dos primeros factores tienen signos distintos.' }) },
        { tipo: 'txt', q: 'Alguien dice que hay una sola polinómica con raíces −1 y 4. Mostrale que hay más.', modelo: '(x + 1)(x − 4) sirve, pero también 5(x + 1)(x − 4), porque multiplicar por 5 no cambia dónde vale 0. Y (x + 1)(x − 4)(x − 7) tiene esas dos raíces y una más.', mirar: ['Da al menos dos fórmulas distintas.', 'Explica por qué conservan las raíces.'] }
      ]
    },
    {
      id: 'aproximar', t: 'Aproximación de raíces y de máximos', sec: 'Sección 5', pag: '59 a 61', antes: ['signos'],
      meta: 'Encerrar una raíz o un máximo con una tabla que se afina.',
      esencial: [
        ['Si cambia de signo entre dos entradas, en el medio hay una raíz.', 'Vale porque el gráfico no tiene saltos.'],
        ['Probá en el punto medio y quedate con la mitad donde cambia.', 'En cada paso el intervalo mide la mitad.'],
        ['Para un máximo, hacé una tabla y afiná alrededor del mayor.', 'Primero de a 1, después de a 0,1.'],
        ['La tabla sugiere el máximo, no lo prueba.', '']
      ],
      ejemplo: {
        t: 'Encerrar la raíz de {f(x) = x^3 + 2x − 6}',
        pasos: [['{f(1) = −3; f(2) = 6}', 'Cambia de signo: hay una raíz entre 1 y 2.'], ['{f(1,5) = 0,375}', 'Positivo: está entre 1 y 1,5.'], ['{f(1,25)} ≈ −1,55', 'Negativo: está entre 1,25 y 1,5.'], ['{f(1,375)} ≈ −0,65', 'Negativo: está entre 1,375 y 1,5.']],
        fin: 'Con tres pasos, el intervalo mide 0,125.'
      },
      cuidado: 'Si no cambia de signo, no se puede asegurar nada. Puede haber dos raíces en el medio, o ninguna.',
      videos: [['mitad-por-mitad', 'Partir por la mitad'], ['caja-de-alambre', '48 cm de alambre']],
      ej: [
        { tipo: 'num', ini: [1, 10], rnd: () => { let b, c, k; do { b = azar(1, 6); k = azar(1, 3); c = azar(k ** 3 + b * k + 1, (k + 1) ** 3 + b * (k + 1) - 1); } while (0); return [b, c]; }, make: (b, c) => { let k = 0; while ((k + 1) ** 3 + b * (k + 1) < c) k++; return {
          q: `{f(x) = x^3 + ${b}x − ${c}} tiene una raíz entre dos naturales consecutivos. ¿Cuál es el menor?`, r: k,
          pistas: ['Calculá {f} en 0, 1, 2, 3… y mirá el signo.', `{f(1) = ${1 + b - c}} y {f(2) = ${8 + 2 * b - c}}.`], err: errs(k, [k + 1, 'Ese es el mayor de los dos.'], [k - 1, 'Ahí todavía no cambió el signo.']), por: `{f(${k}) = ${k ** 3 + b * k - c}} y {f(${k + 1}) = ${(k + 1) ** 3 + b * (k + 1) - c}}: cambia de signo.` }; } },
        { tipo: 'op', ini: [3, 4], rnd: () => { const a = azar(1, 8); return [a, a + 1]; }, make: (a, b) => ({
          q: `{f(${a})} es negativo, {f(${b})} es positivo y {f(${n(a + .5)})} es negativo. ¿Dónde está seguro la raíz?`, ok: 2, ops: [`Entre ${a} y ${n(a + .5)}`, `En ${n(a + .5)}`, `Entre ${n(a + .5)} y ${b}`], pistas: ['¿En qué mitad cambia el signo?', `En ${a} y en ${n(a + .5)} tiene el mismo signo.`],
          err: [[0, 'Ahí empieza y termina negativa: no se puede asegurar una raíz.'], [1, 'Ahí es negativo, no 0.']], por: `De ${n(a + .5)} a ${b} pasa de negativo a positivo.` }) },
        { tipo: 'num', ini: [2, 3], rnd: () => [elegir(1, 2, 4), azar(3, 4)], make: (w, k) => ({
          q: `Una raíz está en un intervalo de largo ${w}. ¿Cuánto mide el intervalo después de ${k} pasos de bisección?`, r: w / 2 ** k, pistas: ['En cada paso mide la mitad.', `Se divide por 2, ${k} veces.`], err: errs(w / 2 ** k, [red(w / (2 * k), 4), `Dividiste por ${2 * k}. Cada paso divide por 2 lo que quedaba.`], [w / 2, 'Eso es después de un solo paso.']), por: `{[${w}/2^${k}] = ${n(w / 2 ** k)}}.` }) },
        { tipo: 'num', ini: [18], rnd: () => [6 * azar(2, 6)], make: L => { const f = t => t * t * (L - t) , b = 2 * L / 3; return {
          q: `Un volumen se calcula con {V(x) = x^2(${L} − x)}, para {x} entre 0 y ${L}. ¿Con qué {x} entero es mayor?`, r: b, pistas: ['Hacé una tabla. Empezá de a 2.', `Mirá entre {x = ${b - 2}} y {x = ${b + 2}}.`], err: errs(b, [L / 2, `Ahí da ${n(f(L / 2))}. Probá un poco más a la derecha.`], [b - 1, `Da ${n(f(b - 1))}. Hay uno mejor.`], [b + 1, `Da ${n(f(b + 1))}. Hay uno mejor.`], [f(b), 'Ese es el volumen. Se pide {x}.']), por: `{V(${b - 1}) = ${n(f(b - 1))}}, {V(${b}) = ${n(f(b))}} y {V(${b + 1}) = ${n(f(b + 1))}}.` }; } },
        { tipo: 'txt', q: 'En una tabla con pasos de 1, el mayor volumen aparece en {x = 6}. ¿Podés asegurar que el máximo está justo en 6?', modelo: 'No. Puede estar en un valor intermedio, como 5,8 o 6,3. Hay que afinar la tabla entre 5 y 7 con pasos de 0,1. Y aun así la tabla solo lo sugiere: no prueba todos los valores.', mirar: ['Dice que hay que mirar entre 5 y 7.', 'Distingue sugerir de probar.'] }
      ]
    }
  ],

  diag: [
    { t: 'potencias', q: '¿Cuánto es {(−2)^5}?', ok: 2, ops: ['32', '−10', '−32'], err: { 0: 'Cinco signos menos dejan uno.', 1: 'Multiplicaste por 5. Son cinco factores −2.' } },
    { t: 'potencias', q: 'Una función par cumple {f(3) = 8}. ¿Cuánto vale {f(−3)}?', ok: 0, ops: ['8', '−8', 'No se puede saber'], err: { 1: 'Eso pasaría si fuera impar.', 2: 'En una función par, entradas opuestas dan lo mismo.' } },
    { t: 'cubica', q: '¿Cuál es el centro de {y = 2(x + 5)^3 − 1}?', ok: 1, ops: ['(5; −1)', '(−5; −1)', '(2; −1)'], err: { 0: 'Con 5 el paréntesis vale 10. Se hace 0 con −5.', 2: 'El 2 estira el gráfico, no mueve el centro.' } },
    { t: 'cubica', q: 'Resolvé {(x − 1)^3 = −8}.', ok: 0, ops: ['−1', 'No tiene solución', '3'], err: { 1: 'Los negativos sí tienen raíz cúbica.', 2: 'La raíz cúbica de −8 es −2, no 2.' } },
    { t: 'lejos', q: '¿Qué grado tiene {(x^2 + 1)(x^3 − x)}?', ok: 2, ops: ['6', '3', '5'], err: { 0: 'Los grados se suman, no se multiplican.', 1: 'Ese es el de uno de los factores.' } },
    { t: 'lejos', q: '¿Qué hace {f(x) = −x^4 + 50x^3} lejos del 0?', ok: 1, ops: ['Sube de los dos lados', 'Baja de los dos lados', 'Empieza abajo y termina arriba'], err: { 0: 'El principal es −1: baja.', 2: 'El que manda es {−x^4}, aunque el 50 parezca más grande.' } },
    { t: 'signos', q: '¿Cuáles son las raíces de {f(x) = 3(x − 2)(x + 6)}?', ok: 0, ops: ['2 y −6', '−2 y 6', '3, 2 y −6'], err: { 1: 'Son los números que hacen 0 a cada paréntesis.', 2: 'El 3 es un factor que nunca vale 0.' } },
    { t: 'signos', q: '¿Qué signo tiene {(x + 1)(x − 3)(x − 7)} en {x = 5}?', ok: 2, ops: ['Positivo', 'Vale 0', 'Negativo'], err: { 0: 'Los factores son 6, 2 y −2: hay un solo negativo.', 1: 'El 5 no es raíz.' } },
    { t: 'aproximar', q: '{f(2) = −4} y {f(3) = 5}, y {f} es polinómica. ¿Qué se puede asegurar?', ok: 1, ops: ['Que la raíz es 2,5', 'Que hay una raíz entre 2 y 3', 'Nada'], err: { 0: 'Está entre 2 y 3, pero no se sabe dónde.', 2: 'El gráfico no tiene saltos: para cambiar de signo pasa por 0.' } },
    { t: 'aproximar', q: 'Un intervalo mide 1. ¿Cuánto mide después de dos pasos de bisección?', ok: 0, ops: ['0,25', '0,5', '0,2'], err: { 1: 'Eso es después de un solo paso.', 2: 'En cada paso se divide por 2.' } }
  ],

  examen: [
    { temas: ['potencias'], q: ['', ['Decidí si {f(x) = 2x^4 − 7} es par, impar o ninguna.', 'Hacé lo mismo con {g(x) = x^5 + 3x} y con {h(x) = x^3 + x^2}.', 'Una función impar pasa por (−2; 9). ¿Por qué otro punto pasa?']],
      res: ['<b>a)</b> Par: {f(−x) = 2x^4 − 7 = f(x)}.', '<b>b)</b> {g} es impar: {g(−x) = −x^5 − 3x}. {h} no es ninguna: {h(1) = 2} y {h(−1) = 0}.', '<b>c)</b> Por (2; −9).'], si: 'Justifica con {f(−x)} o con un ejemplo que descarta.', no: 'Decir que {h} es impar porque "no es par".' },
    { temas: ['cubica'], q: ['La función es {y = −2(x + 1)^3 + 16}.', ['¿Cuál es su centro? ¿Crece o decrece?', '¿Dónde corta al eje vertical?', '¿Dónde corta al eje horizontal?']],
      res: ['<b>a)</b> Centro (−1; 16). Decrece, porque −2 es negativo.', '<b>b)</b> {−2 · 1 + 16 = 14}: en (0; 14).', '<b>c)</b> {(x + 1)^3 = 8}: {x = 1}. En (1; 0).'], si: 'Despeja el cubo antes de sacar la raíz.', no: 'Desarrollar el cubo y no poder seguir.' },
    { temas: ['lejos'], q: ['La función es {f(x) = (3 − x)(x^2 + 1)(x + 2)}.', ['¿Qué grado tiene? ¿Cuál es el coeficiente principal?', '¿Qué hace el gráfico lejos del 0?']],
      res: ['<b>a)</b> {−x · x^2 · x = −x^4}: grado 4, principal −1.', '<b>b)</b> Baja de los dos lados, como {−x^4}.'], si: 'Multiplica solo los términos principales.', no: 'Decir que el principal es 3.' },
    { temas: ['signos'], q: ['La función es {f(x) = (x + 4)(x − 1)(x − 3)}.', ['¿Dónde corta a cada eje?', '¿Dónde es positiva y dónde negativa?', 'Hacé el boceto.']],
      res: ['<b>a)</b> Al horizontal en −4, 1 y 3. Al vertical en {4 · (−1) · (−3) = 12}.', '<b>b)</b> Negativa antes de −4 y entre 1 y 3. Positiva entre −4 y 1, y después de 3.', '<b>c)</b> Empieza abajo, sube cortando en −4, pasa por (0; 12), baja en 1, vuelve a subir en 3.'], si: 'El boceto coincide con los signos.', no: 'Marcar las raíces con el signo cambiado.' },
    { temas: ['signos'], q: ['Una polinómica de grado 3 tiene raíces −2, 1 y 6 y pasa por (2; −32).', ['Encontrá la fórmula.', '¿Cuánto vale en 0?']],
      res: ['<b>a)</b> {a · 4 · 1 · (−4) = −32} da {a = 2}: {f(x) = 2(x + 2)(x − 1)(x − 6)}.', '<b>b)</b> {2 · 2 · (−1) · (−6) = 24}.'], si: 'Agrega el factor {a} y lo calcula con el punto.', no: 'Dejar la fórmula sin {a}.' },
    { temas: ['aproximar'], q: ['Una caja sin tapa se arma con una hoja cuadrada de 18 cm de lado. Se cortan cuadrados de lado {x} en las esquinas.', ['Escribí el volumen en función de {x}. ¿Qué valores tienen sentido?', 'Hacé una tabla con {x} = 1, 2, 3, 4 y 5. ¿Cuál da más?', '¿Qué harías para estar más seguro de que es el mejor?']],
      res: ['<b>a)</b> {V(x) = x(18 − 2x)^2}, con {x} entre 0 y 9.', '<b>b)</b> 256; 392; 432; 400; 320. El mayor es con {x = 3}.', '<b>c)</b> Probar entre 2 y 4 con pasos de 0,1: 2,9 da 431,64 y 3,1 da 431,64. La tabla lo sugiere, no lo prueba.'], si: 'Explica qué muestra y qué no muestra la tabla.', no: 'Restar {x} una sola vez a cada lado.' }
  ]
});

CAPS[4].resumen = {
  potencias: [
    ['Entradas opuestas, misma salida', 'Con exponente par, los signos menos se compensan. El gráfico se dobla por el eje vertical.', '{(−2)^4 = 2^4 = 16}', 'Función par: {f(−x) = f(x)}', 'Por ejemplo, {x^2} o {x^4 + 3x^2}.'],
    ['Entradas opuestas, salidas opuestas', 'Con exponente impar queda un signo menos. El gráfico da media vuelta alrededor del origen.', '{(−2)^3 = −8} y {2^3 = 8}', 'Función impar: {f(−x) = −f(x)}', 'Muchas funciones no son ni pares ni impares.']
  ],
  cubica: [
    ['Dónde está el centro', 'Es la entrada que hace 0 al paréntesis, con su salida. Ahí el gráfico tiene su centro de simetría.', '{(x − 1)^3 + 2} tiene centro (1; 2).', '{y = a(x − h)^3 + k} tiene centro {(h; k)}', 'Crece si {a} es positivo y decrece si es negativo.'],
    ['Despejar un cubo', 'Dejás solo el cubo y sacás la raíz cúbica. Siempre hay una única solución.', '{(x − 2)^3 = −27}: {x − 2 = −3} y {x = −1}.', '', 'Los negativos tienen raíz cúbica.']
  ],
  lejos: [
    ['El que manda', 'Lejos del 0, el término de mayor exponente es tan grande que los demás casi no cuentan.', '{50x^3 − x^4} baja de los dos lados, como {−x^4}.', '', 'Se llama término principal y su exponente es el grado.'],
    ['Los dos extremos', 'Con grado par van para el mismo lado. Con grado impar, uno sube y el otro baja.', '{−2x^3} empieza arriba y termina abajo.', '', 'No dice nada de lo que pasa en el medio.'],
    ['El grado de un producto', 'Los grados se suman.', '{(x^2 + 1)(x^3 − x)} tiene grado {2 + 3 = 5}.', '{a^m · a^n = a^{m + n}}', '']
  ],
  signos: [
    ['Leer las raíces', 'El producto vale 0 donde algún factor vale 0.', '{(x + 2)(x − 1)(x − 4)} vale 0 en −2, 1 y 4.', '', 'El signo cambia: {x + 2} da la raíz −2.'],
    ['Leer el signo', 'Entre dos raíces seguidas el signo es siempre el mismo. Probá con una entrada de cada intervalo.', 'En {x = 0}: {2 · (−1) · (−4) = 8}, positivo. Vale para todo el tramo de −2 a 1.', '', ''],
    ['La fórmula con las raíces', 'Un factor por cada raíz y un número adelante, que se calcula con otro punto.', 'Raíces −1, 2 y 4 y punto (0; 24): {a · 8 = 24} y {a = 3}.', '', 'Con las mismas raíces hay infinitas funciones.']
  ],
  aproximar: [
    ['Encerrar una raíz', 'Si en una punta es negativa y en la otra positiva, hay una raíz en el medio. Partís por la mitad y elegís la parte donde cambia el signo.', '{f(1) = −3}, {f(2) = 6} y {f(1,5) = 0,375}: está entre 1 y 1,5.', '', 'Se llama bisección.'],
    ['Buscar un máximo', 'Hacés una tabla y la afinás alrededor del mayor valor.', 'De a 1 gana 3. De a 0,1 se compara 2,9, 3 y 3,1.', '', 'La tabla lo sugiere, no lo prueba.']
  ]
};
CAPS[4].figs = { potencias: 0, cubica: 0, lejos: 1, signos: 0 };
}
mover(4, 'signos', 'raiz', 'Arrastrar una raíz');
