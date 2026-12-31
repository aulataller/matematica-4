// Capítulo 2. No editar acá: se arma con fuentes/armar.sh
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
CAPS[2] = conMat({
  num: 2, titulo: 'Función exponencial: crecimiento y decrecimiento', corto: 'función exponencial', neg: true,
  mapa: [['entre'], ['funcion'], ['mover', 'encontrar'], ['comparar', 'interes']],
  fuera: 'Quedan afuera los exponentes irracionales (sección 1, página 23) y las pruebas de la sección 2.2 (página 25) y de la 5 (páginas 32 y 33): si entran, estudialos del libro.',
  previo: 'Este capítulo usa <a href="#1/geometrica">sucesiones geométricas</a> (capítulo 1).',
  pregunta: '¿cuánto medicamento queda a mitad de camino entre dos mediciones?',

  temas: [
    {
      id: 'entre', t: 'Potencias de exponente real', sec: 'Sección 1', pag: '22 y 23', antes: [],
      meta: 'Calcular el factor de medio período, o de un tercio.',
      esencial: [
        ['En tiempos iguales se multiplica siempre por el mismo factor.', 'También en medias horas o en tercios de hora.'],
        ['El factor de media hora, multiplicado por sí mismo, da el de una hora.', 'Si en una hora se multiplica por 9, en media hora se multiplica por {√(9) = 3}.'],
        ['Una raíz es un exponente fraccionario.', '{√(a) = a^{[1/2]}}. Un tercio de hora es {a^{[1/3]}}.'],
        ['Con eso hay fórmula para todo instante.', 'Cantidad inicial por factor elevado al tiempo: {k · a^t}.']
      ],
      fig: () => graf({ x: [0, 2.2], y: [0, 90, 30], fun: [[t => 5 * 4 ** t]], pts: [[0, 5], [0.5, 10, '10', -6, -8], [1, 20, '20', -6, -8], [1.5, 40, '40', -6, -8], [2, 80, '80', -8, 0]], nx: 'horas', ny: 'gramos', alto: 180, rot: 'De 5 a 20 en una hora; a la media hora hay 10' }),
      ejemplo: {
        t: 'Un cultivo pesa 5 g y se cuadruplica cada hora. ¿Cuánto pesa a la media hora?',
        pasos: [['{r · r = 4}', 'Dos medias horas hacen una hora.'], ['{r = √(4) = 2}', 'El factor es positivo.'], ['{5 · 2 = 10}', 'A la media hora pesa 10 g.'], ['{5 · 4^{0,5} = 10}', 'Lo mismo, con la fórmula {5 · 4^t}.']]
      },
      cuidado: 'A la media hora no está el promedio. Entre 5 y 20 el promedio es 12,5, pero hay 10: primero crece menos y después más.',
      videos: [['media-hora', 'Entre una hora y la siguiente']],
      ej: [
        { tipo: 'num', ini: [9, 40], rnd: () => [elegir(4, 9, 16, 25), 10 * azar(2, 12)], make: (a, k) => ({
          q: `Una colonia de ${k} insectos se multiplica por ${a} cada semana. ¿Cuántos hay a la media semana?`, r: k * Math.sqrt(a),
          pistas: ['Llamá {r} al factor de media semana. ¿Cuánto da {r · r}?', `{r = √(${a})}.`],
          err: errs(k * Math.sqrt(a), [k * a / 2, `Dividiste el factor por 2. Aplicado dos veces, ${n(a / 2)} da ${n(a * a / 4)}, no ${a}.`], [k * (1 + a) / 2, 'Hiciste el promedio. No crece siempre lo mismo.'], [Math.sqrt(a), 'Ese es el factor. Falta multiplicar por la cantidad inicial.']),
          por: `{${k} · √(${a}) = ${k} · ${Math.sqrt(a)} = ${k * Math.sqrt(a)}}.` }) },
        { tipo: 'num', ini: [2, 3], rnd: () => [azar(2, 5), azar(2, 3)], make: (r, k) => ({
          q: `Una cantidad se multiplica por ${r ** k} cada ${k} días. ¿Por cuánto se multiplica cada día?`, r,
          pistas: [`El factor de un día, aplicado ${k} veces, da ${r ** k}.`, `Buscá el número que elevado a la ${k} da ${r ** k}.`],
          err: errs(r, [r ** k / k, `Dividiste por ${k}. Los factores se multiplican, no se suman.`]), por: `{${r}^${k} = ${r ** k}}.` }) },
        { tipo: 'num', ini: [3, 8, 3], rnd: () => { const [b, d] = elegir([8, 3], [27, 3], [4, 2], [9, 2], [16, 4], [64, 3]); return [azar(2, 9), b, d]; }, make: (k, b, d) => { const f = Math.round(b ** (1 / d)); return {
          q: `La fórmula {P(t) = ${k} · ${b}^t} da un peso en gramos, con {t} en horas. ¿Cuánto vale {P} en {t = [${d + 1}/${d}]}?`, r: k * f ** (d + 1),
          pistas: ['El denominador del exponente es el índice de la raíz.', `La raíz de índice ${d} de ${b} es ${f}.`],
          err: errs(k * f ** (d + 1), [k * f, 'Falta elevar al numerador.'], [f ** (d + 1), `Falta multiplicar por ${k}.`]), por: `{${b}^{[${d + 1}/${d}]} = ${f}^${d + 1} = ${f ** (d + 1)}} y {${k} · ${f ** (d + 1)} = ${k * f ** (d + 1)}}.` }; } },
        { tipo: 'op', ini: [6], rnd: () => [elegir(3, 5, 6, 7, 8)], make: a => ({
          q: `Una cantidad se multiplica por ${a} cada año. ¿Cuál es el factor de un mes?`, ok: 2, ops: [`{[${a}/12]}`, `{${a}^{12}}`, `{${a}^{[1/12]}}`],
          pistas: ['¿Cuántas veces se aplica el factor de un mes en un año?', `Aplicado 12 veces tiene que dar ${a}.`],
          err: [[0, 'Dividir no sirve: los factores se multiplican entre sí.'], [1, 'Eso es lo que pasa en 12 años.']], por: `{(${a}^{[1/12]})^{12} = ${a}}.` }) },
        { tipo: 'txt', q: 'Una cantidad pasa de 10 a 90 en una hora, multiplicándose siempre igual en tiempos iguales. ¿Por qué a la media hora no hay 50?', modelo: 'El factor de una hora es 9. El de media hora, aplicado dos veces, tiene que dar 9: es 3. Entonces a la media hora hay 30. Si hubiera 50, la primera media hora multiplicaría por 5 y la segunda por 1,8: no sería siempre el mismo factor.', mirar: ['Encuentra el factor 3.', 'Dice que las dos medias horas tienen que multiplicar por lo mismo.'] }
      ]
    },
    {
      id: 'funcion', t: 'La función exponencial y su gráfico', sec: 'Sección 2', pag: '23 a 26', antes: ['entre'],
      meta: 'Reconocer si crece o decrece y a qué se acerca.',
      esencial: [
        ['{f(x) = a^x}, con {a} positivo y distinto de 1.', 'La incógnita está en el exponente. Se puede usar cualquier real.'],
        ['Las salidas son siempre positivas.', 'Nunca dan 0 ni un negativo.'],
        ['Crece si {a > 1} y decrece si {a} está entre 0 y 1.', ''],
        ['Pasa siempre por (0; 1).', 'Porque {a^0 = 1}.'],
        ['El eje horizontal es una asíntota.', 'El gráfico se acerca tanto como se quiera, sin llegar.']
      ],
      fig: () => graf({ x: [-3, 3], y: [0, 8, 2], fun: [[t => 2 ** t], [t => .5 ** t, 'eje']], pts: [[0, 1, '(0; 1)', 9, 14]], textos: [[2.1, 7.2, '2ˣ'], [-2.1, 7.2, '0,5ˣ']], alto: 200, rot: 'Una exponencial creciente de base 2 y una decreciente de base 0,5' }),
      ejemplo: {
        t: '¿Cuál es mayor: {0,4^2} o {0,4^5}? ¿Y {3^{−2}} o {3^{−1}}?',
        pasos: [['base 0,4', 'Está entre 0 y 1: la función decrece.'], ['{0,4^2 > 0,4^5}', 'A mayor exponente, menor salida.'], ['base 3', 'Es mayor que 1: la función crece.'], ['{3^{−2} < 3^{−1}}', '−2 es menor que −1. Son {[1/9]} y {[1/3]}.']]
      },
      cuidado: '{3^{−2}} no es negativo. Es {[1/3^2] = [1/9]}: chico, pero positivo.',
      videos: [['escalones-de-una-potencia', 'Una base apenas mayor que 1']],
      ej: [
        { tipo: 'num', ini: [5, 2], rnd: () => [elegir(2, 3, 4, 5, 10), azar(1, 3)], make: (a, k) => ({
          q: `¿Cuánto es {${a}^{−${k}}}? Escribilo como fracción.`, r: F(1, a ** k),
          pistas: ['Un exponente negativo indica el inverso.', `Es 1 dividido {${a}^${k}}.`],
          err: [[F(-(a ** k), 1), 'El signo del exponente no cambia el signo del resultado.'], [F(-1, a ** k), 'Las potencias de base positiva son positivas.'], [F(a ** k, 1), 'Falta tomar el inverso.']], por: `{${a}^{−${k}} = [1/${a}^${k}] = [1/${n(a ** k)}]}.` }) },
        { tipo: 'num', ini: [3, 2], rnd: () => [elegir(1.5, 2.5, 3, 4, 5, 7, 0.5, 0.2), 2], make: (a, k) => ({
          q: `El gráfico de {y = a^x} pasa por ({${k}; ${n(red(a ** k, 4))}}). ¿Cuánto vale {a}?`, r: a,
          pistas: ['Reemplazá la entrada y la salida en la fórmula.', `{a^${k} = ${n(red(a ** k, 4))}}, con {a} positivo.`],
          err: errs(a, [red(a ** k / k, 4), `Dividiste por ${k}. Hay que buscar una raíz.`], [-a, 'La base de una exponencial es positiva.']), por: `{${n(a)}^${k} = ${n(red(a ** k, 4))}}.` }) },
        { tipo: 'op', ini: [0.8, 3, 7], rnd: () => [elegir(0.2, 0.3, 0.6, 0.8, 0.9), azar(2, 5), azar(6, 9)], make: (a, u, v) => ({
          q: `¿Cuál es mayor: {${n(a)}^${u}} o {${n(a)}^${v}}?`, ok: 0, ops: [`{${n(a)}^${u}}`, `{${n(a)}^${v}}`, 'Son iguales'],
          pistas: ['Mirá si la base es mayor o menor que 1.', `Cada vez que se multiplica por ${n(a)}, el resultado se achica.`],
          err: [[1, `La base es menor que 1: con más factores, el resultado es menor.`], [2, 'Entradas distintas dan salidas distintas.']], por: 'La función decrece: el exponente menor da el resultado mayor.' }) },
        { tipo: 'op', ini: [0], rnd: null, make: () => ({
          q: '¿Qué vale para el gráfico de {y = 6^x}?', ok: 1, ops: ['Corta al eje horizontal en un punto', 'Se acerca al eje horizontal hacia la izquierda, sin tocarlo', 'Pasa por (0; 0)'],
          pistas: ['¿Hay algún exponente que haga que {6^x} valga 0?', 'Probá con −1, −2 y −5.'],
          err: [[0, 'Una potencia de base positiva nunca vale 0.'], [2, '{6^0 = 1}: pasa por (0; 1).']], por: '{6^{−5}} ya es menor que 0,001, pero sigue siendo positivo.' }) },
        { tipo: 'txt', q: '¿Por qué {4^x} no puede dar 0, para ningún {x}?', modelo: 'Porque 4 elevado a x, multiplicado por 4 elevado a −x, da 1. Si uno de los dos fuera 0, el producto sería 0 y no 1.', mirar: ['Usa el producto con el exponente opuesto.', 'Dice que un producto con un factor 0 da 0.'] }
      ]
    },
    {
      id: 'mover', t: 'Transformaciones del gráfico', sec: 'Sección 3', pag: '26 a 28', antes: ['funcion'],
      meta: 'Leer la asíntota, el corte vertical y el crecimiento en la fórmula.',
      esencial: [
        ['{y = k · a^x + c}', 'Se estira con {k} y se sube con {c}.'],
        ['La asíntota es {y = c}.', 'Sube o baja con todo el gráfico.'],
        ['Corta al eje vertical en {k + c}.', 'Porque {a^0 = 1}.'],
        ['Si {k > 0} queda por encima de la asíntota; si {k < 0}, por debajo.', 'Con {k} negativo se da vuelta el crecimiento.'],
        ['Una temperatura se acerca a la del ambiente.', 'Lo que se multiplica es la diferencia con el ambiente.']
      ],
      fig: () => graf({ x: [-3, 4], y: [0, 10, 2], fun: [[t => 4 * .5 ** t + 3]], asin: { h: [3] }, pts: [[0, 7, '(0; 7)']], textos: [[-2.2, 2.2, 'y = 3']], alto: 200, rot: 'Exponencial decreciente que se acerca a la recta y = 3 y corta al eje vertical en 7' }),
      ejemplo: {
        t: 'Una sopa a 75 °C está en una cocina a 15 °C. La diferencia se multiplica por 0,8 cada 5 minutos. ¿Qué temperatura tiene a los 10 minutos?',
        pasos: [['{75 − 15 = 60}', 'Lo que le sobra al principio.'], ['{60 · 0,8^2 = 38,4}', '10 minutos son dos veces 5.'], ['{38,4 + 15 = 53,4}', 'Le sumamos la del ambiente.'], ['{60 · 0,8^x + 15}', 'La fórmula, con {x} períodos de 5 minutos.']],
        fin: 'La asíntota es {y = 15}: la sopa se acerca a la temperatura de la cocina.'
      },
      cuidado: 'No multipliques los 75 °C por 0,8. Así terminaría cerca de 0 °C, más fría que la cocina.',
      videos: [['cafe-que-se-enfria', 'Lo que le sobra al café']],
      ej: [
        { tipo: 'num', ini: [5, 2, -4], rnd: () => [elegir(-6, -3, -2, 2, 3, 5, 7), elegir(2, 3, 0.5), azar(1, 9) * elegir(1, -1)], make: (k, a, c) => ({
          q: `¿En qué altura corta al eje vertical el gráfico de {y = ${k} · ${n(a)}^x + ${c}}?`, r: k + c,
          pistas: ['En el eje vertical, {x = 0}.', `{${n(a)}^0 = 1}.`],
          err: errs(k + c, [c, 'Esa es la altura de la asíntota.'], [k * a + c, 'Usaste {x = 1}.'], [k, 'Falta sumar el término que mueve el gráfico.']), por: `{${k} · 1 + ${c} = ${n(k + c)}}.` }) },
        { tipo: 'op', ini: [3, 2, 6], rnd: () => [azar(2, 6), azar(2, 5), azar(7, 12)], make: (k, a, c) => ({
          q: `¿Cuál es la asíntota de {y = ${k} · ${a}^x − ${c}}?`, ok: 1, ops: ['{y = 0}', `{y = −${c}}`, `{y = ${k - c}}`],
          pistas: [`¿A qué se acerca {${a}^x} hacia la izquierda?`, `Si {${k} · ${a}^x} es casi 0, ¿qué queda?`],
          err: [[0, `Esa es la de {${a}^x}. Al restar ${c}, baja.`], [2, 'Ahí corta al eje vertical.']], por: `{${k} · ${a}^x} se acerca a 0 y queda −${c}.` }) },
        { tipo: 'num', ini: [90, 20, 3], rnd: () => { const am = 5 * azar(1, 5); return [am + 40 * azar(1, 2), am, azar(1, 3)]; }, make: (t, am, k) => ({
          q: `Un té a ${t} °C queda en un ambiente a ${am} °C. Cada 20 minutos, la diferencia se reduce a la mitad. ¿Qué temperatura tiene a los ${20 * k} minutos?`, r: (t - am) / 2 ** k + am, u: '°C',
          pistas: [`Al principio, la diferencia es ${t - am}.`, `Se divide por 2 ${k === 1 ? 'una vez' : k + ' veces'}. Después sumá la del ambiente.`],
          err: errs((t - am) / 2 ** k + am, [t / 2 ** k, 'Redujiste a la mitad la temperatura. Lo que se reduce es la diferencia con el ambiente.'], [(t - am) / 2 ** k, 'Esa es la diferencia. Falta sumar la temperatura del ambiente.']),
          por: `{${t - am} · 0,5^${k} + ${am} = ${n((t - am) / 2 ** k + am)}}.` }) },
        { tipo: 'op', ini: [2, 3, 5], rnd: () => [azar(2, 6), azar(2, 5), azar(1, 9)], make: (k, a, c) => ({
          q: `¿Cuál es la imagen de {y = −${k} · ${a}^x + ${c}}?`, ok: 2, ops: [`({${c}; +∞})`, '({−∞; 0})', `({−∞; ${c}})`],
          pistas: [`{−${k} · ${a}^x} es siempre negativo.`, `A ${c} se le resta siempre algo positivo.`],
          err: [[0, `El factor −${k} deja al gráfico por debajo de la asíntota.`], [1, `Falta subirlo ${c}.`]], por: `Queda por debajo de la asíntota {y = ${c}}.` }) },
        { tipo: 'txt', q: 'Alguien dice: "La base de {y = −5 · 3^x} es mayor que 1, entonces la función crece". ¿Está bien?', modelo: 'No. 3 elevado a x crece, pero al multiplicar por −5 se da vuelta el orden. En 0 vale −5 y en 1 vale −15: baja. La función decrece.', mirar: ['Dice que el factor negativo cambia el orden.', 'Lo comprueba con dos entradas.'] }
      ]
    },
    {
      id: 'encontrar', t: 'La fórmula a partir de dos datos', sec: 'Sección 4', pag: '28 a 31', antes: ['funcion'],
      meta: 'Pasar de dos datos o de un porcentaje a la fórmula.',
      esencial: [
        ['Crecer 5 % es multiplicar por 1,05. Bajar 5 %, por 0,95.', 'La base es {1 + [p/100]} o {1 − [p/100]}.'],
        ['Los porcentajes seguidos no se suman.', 'Dos aumentos del 10 % son {1,1 · 1,1 = 1,21}: 21 %.'],
        ['Con dos datos, dividí una igualdad por la otra.', '{k} se simplifica y queda una potencia de {a}.'],
        ['En el tiempo de mitad queda la mitad.', 'No depende de cuánto haya al empezar.']
      ],
      ejemplo: {
        t: 'Una exponencial {k · a^x} pasa por (2; 36) y (5; 972). ¿Cuál es?',
        pasos: [['{k · a^2 = 36}<br>{k · a^5 = 972}', 'Los dos datos.'], ['{a^3 = [972/36] = 27}', 'Dividimos: {k} se simplifica y los exponentes se restan.'], ['{a = 3}', 'Raíz cúbica.'], ['{k = [36/3^2] = 4}', 'Reemplazamos en el primer dato.'], ['{y = 4 · 3^x}', 'Comprobamos: {4 · 3^5 = 972}.']]
      },
      cuidado: 'Los 27 son el factor de tres pasos. Dividir por 3 no da el factor de uno: hace falta la raíz cúbica.',
      videos: [['tiempo-de-mitad', 'Siempre tarda lo mismo']],
      ej: [
        { tipo: 'num', ini: [12], rnd: () => [elegir(3, 4, 8, 12, 15, 25, 35, 60)], make: t => ({
          q: `Una cantidad baja ${t} % por mes. ¿Por cuánto se multiplica cada mes?`, r: red(1 - t / 100),
          pistas: ['¿Qué porcentaje queda?', `Queda el ${100 - t} %.`],
          err: errs(red(1 - t / 100), [t / 100, 'Esa es la parte que se va. Hace falta la que queda.'], [red(1 + t / 100), 'Así aumentaría.'], [100 - t, `Escribí el ${100 - t} % como decimal.`]), por: `{1 − ${n(t / 100)} = ${n(red(1 - t / 100))}}.` }) },
        { tipo: 'num', ini: [2, 5, 3], rnd: () => [azar(2, 5), azar(2, 9), azar(1, 3)], make: (a, k, u) => ({
          q: `La función {k · a^x} pasa por ({${u}; ${n(k * a ** u)}}) y ({${u + 2}; ${n(k * a ** (u + 2))}}). ¿Cuánto vale {a}?`, r: a,
          pistas: ['Dividí la segunda salida por la primera.', `{a^2 = ${a * a}}.`],
          err: errs(a, [a * a, `Ese es el factor de dos pasos.`], [a * a / 2, 'Dividiste por 2. Hay que sacar la raíz cuadrada.'], [k, 'Ese es {k}.']), por: `{a^2 = [${k * a ** (u + 2)}/${k * a ** u}] = ${a * a}}, y la base es positiva.` }) },
        { tipo: 'num', ini: [20, 30], rnd: () => [elegir(10, 20, 30, 40, 50), elegir(10, 20, 30, 50)], make: (u, v) => ({
          q: `Un precio aumenta ${u} % y después ${v} %. ¿Qué porcentaje aumentó en total?`, r: red((1 + u / 100) * (1 + v / 100) * 100 - 100), u: '%',
          pistas: ['Escribí cada aumento como un factor.', `Calculá {${n(1 + u / 100)} · ${n(1 + v / 100)}}.`],
          err: errs(red((1 + u / 100) * (1 + v / 100) * 100 - 100), [u + v, 'Los sumaste. El segundo se calcula sobre un precio mayor.'], [red((1 + u / 100) * (1 + v / 100) * 100), 'Ese porcentaje incluye el precio inicial. Restale 100.']),
          por: `{${n(1 + u / 100)} · ${n(1 + v / 100)} = ${n(red((1 + u / 100) * (1 + v / 100)))}}.` }) },
        { tipo: 'num', ini: [6, 3, 80], rnd: () => [azar(2, 12), azar(2, 4), 80 * azar(1, 5)], make: (h, k, c) => ({
          q: `Una sustancia tiene un tiempo de mitad de ${h} días. Hay ${c} mg. ¿Cuántos quedan a los ${h * k} días?`, r: c / 2 ** k, u: 'mg',
          pistas: ['¿Cuántos tiempos de mitad pasaron?', `Pasaron ${k}: se divide por 2, ${k} veces.`],
          err: errs(c / 2 ** k, [red(c / (2 * k)), 'Dividiste una sola vez. Cada período reduce a la mitad lo que queda.'], [c / 2, 'Eso queda después de un solo período.'], [c - c / 2 ** k, 'Eso es lo que se desintegró.']), por: `{${c} · 0,5^${k} = ${n(c / 2 ** k)}}.` }) },
        { tipo: 'txt', q: 'Un precio sube 25 % y después baja 25 %. ¿Vuelve al valor original? Mostralo con factores.', modelo: 'No. Se multiplica por 1,25 y después por 0,75: 1,25 · 0,75 = 0,9375. Queda un 6,25 % por debajo. La baja se calcula sobre un precio más alto que el del comienzo.', mirar: ['Multiplica 1,25 por 0,75.', 'Dice que la baja se calcula sobre otro precio.'] }
      ]
    },
    {
      id: 'comparar', t: 'Crecimiento lineal, cuadrático y exponencial', sec: 'Sección 5', pag: '32 y 33', antes: ['encontrar'],
      meta: 'Reconocer en una tabla si es lineal, cuadrática o exponencial.',
      esencial: [
        ['Miralas con entradas a pasos iguales.', 'Si no, las restas y los cocientes engañan.'],
        ['Lineal: las diferencias son iguales.', '7, 10, 13, 16'],
        ['Cuadrática: las diferencias de las diferencias son iguales.', '1, 4, 9, 16: suma 3, 5, 7.'],
        ['Exponencial: los cocientes son iguales.', '5, 10, 20, 40'],
        ['Una exponencial creciente termina pasando a cualquier potencia.', 'Aunque al principio esté por debajo.']
      ],
      fig: () => tabla(['x', 'Lineal', 'Cuadrática', 'Exponencial'], [[0, 7, 1, 5], [1, 10, 4, 10], [2, 13, 9, 20], [3, 16, 16, 40]], 'llana'),
      ejemplo: {
        t: 'Para {x} = 0, 1, 2, 3 una función da 3, 12, 48, 192. ¿Qué modelo le va?',
        pasos: [['{9; 36; 144}', 'Las diferencias no son iguales.'], ['{27; 108}', 'Las segundas, tampoco.'], ['{[12/3] = 4; [48/12] = 4; [192/48] = 4}', 'Los cocientes sí.'], ['{y = 3 · 4^x}', 'Empieza en 3 y se multiplica por 4.']]
      },
      cuidado: 'Que crezca cada vez más rápido no alcanza para decir que es exponencial. Una cuadrática también lo hace.',
      videos: [['exponencial-contra-cubo', 'Atrás, pero no por mucho']],
      ej: [
        { tipo: 'op', ini: [6, 2], rnd: () => [azar(2, 9), azar(2, 4)], make: (k, d) => ({
          q: `Para {x} = 0, 1, 2, 3 una función da ${k}, ${k + d}, ${k + 4 * d}, ${k + 9 * d}. ¿Qué modelo le va?`, ok: 1, ops: ['Lineal', 'Cuadrática', 'Exponencial'],
          pistas: ['Calculá las diferencias.', `Son ${d}, ${3 * d} y ${5 * d}. ¿Cuánto cambian?`],
          err: [[0, 'Las diferencias no son iguales.'], [2, `Los cocientes no se repiten.`]], por: `Las segundas diferencias son siempre ${2 * d}.` }) },
        { tipo: 'num', ini: [7, 3], rnd: () => [azar(2, 9), azar(2, 5)], make: (k, a) => ({
          q: `Una exponencial da ${k} en {x = 0} y ${k * a} en {x = 1}. ¿Cuánto da en {x = 4}?`, r: k * a ** 4,
          pistas: ['¿Por cuánto se multiplica en cada paso?', `La fórmula es {${k} · ${a}^x}.`],
          err: errs(k * a ** 4, [k + 4 * (k * a - k), 'Sumaste siempre lo mismo: eso es lineal.'], [k * a ** 3, 'Ese es el valor en {x = 3}.'], [k * a * 4, 'Multiplicaste por 4. El 4 es un exponente.']), por: `{${k} · ${a}^4 = ${n(k * a ** 4)}}.` }) },
        { tipo: 'op', ini: [100, 60], rnd: () => { const a = 20 * azar(4, 9); return [a, a / 2]; }, make: (a, b) => ({
          q: `Una tabla empieza así: {x = 0}, ${a}; {x = 1}, ${b}. Si es exponencial, ¿qué da en {x = 2}?`, ok: 2, ops: ['0', `${b}`, `${n(b * b / a)}`],
          pistas: ['Dividí la segunda salida por la primera.', 'Se multiplica por 0,5.'],
          err: [[0, `Restaste ${a - b} otra vez: eso es lineal.`], [1, 'Se sigue multiplicando por el mismo factor.']], por: `{${b} · 0,5 = ${n(b / 2)}}.` }) },
        { tipo: 'num', ini: [4], rnd: () => [elegir(4, 5, 6, 7, 8)], make: c => { let k = 1; while (2 ** k <= c * k) k++; return {
          q: `¿Cuál es el primer natural {n}, a partir de 1, con {2^n > ${c}n}?`, r: k,
          pistas: ['Armá una tabla con las dos salidas.', `Probá desde {n = 3}.`],
          err: errs(k, [k - 1, `Con ${k - 1}, {2^{${k - 1}} = ${2 ** (k - 1)}} y {${c} · ${k - 1} = ${c * (k - 1)}}.`], [k + 1, 'Hay uno anterior que ya cumple.']), por: `{2^${k} = ${2 ** k}} y {${c} · ${k} = ${c * k}}.` }; } },
        { tipo: 'txt', q: 'Una planta mide 2 cm y crece 2 cm por semana. Otra mide 2 cm y duplica su altura cada semana. A la semana miden lo mismo. ¿Siguen igual? Explicá.', modelo: 'No. A la semana las dos miden 4 cm. A las dos semanas, la primera mide 6 y la segunda 8; a las tres, 8 y 16. Una suma siempre 2 y la otra suma cada vez lo que ya tenía.', mirar: ['Calcula por lo menos dos semanas más.', 'Distingue sumar lo mismo de multiplicar por lo mismo.'] }
      ]
    },
    {
      id: 'interes', t: 'Interés compuesto e inflación', sec: 'Subsección 4.3', pag: '30 y 31', antes: ['encontrar'],
      meta: 'Calcular aumentos seguidos y saber si alcanza para comprar más o menos que antes.',
      esencial: [
        ['Cada aumento es una multiplicación.', 'Sumar un 5 % es multiplicar por 1,05.'],
        ['En el interés compuesto, el interés se suma al capital y también da interés.', 'Con {n} períodos se multiplica {n} veces: {C · (1 + i)^n}.'],
        ['La inflación funciona igual con los precios.', 'Un 5 % por mes no es un 60 % por año: es más.'],
        ['Para saber cuánto podés comprar, dividí.', 'Lo que se multiplicó la plata sobre lo que se multiplicaron los precios.'],
        ['Si el cociente es mayor que 1, alcanza para más.', 'Si es menor que 1, alcanza para menos, aunque haya más pesos.']
      ],
      ejemplo: {
        t: 'Se ahorran $80.000 al 5 % mensual durante 3 meses. Los precios suben un 20 % en ese tiempo. ¿Alcanza para más?',
        pasos: [['{80.000 · 1,05^3 = 92.610}', 'Tres veces por 1,05. Hay $92.610.'], ['{1,05^3 ≈ 1,158}', 'Por eso se multiplicó la plata.'], ['1,20', 'Por eso se multiplicaron los precios.'], ['{[1,158/1,20] ≈ 0,965}', 'Lo que se puede comprar, comparado con el principio.'], ['un 3,5 % menos', 'Hay más pesos, pero alcanzan para menos.']]
      },
      cuidado: 'Los porcentajes seguidos no se suman. Dos aumentos del 10 % son {1,1 · 1,1 = 1,21}: un 21 %.',
      videos: [['plata-y-precios', 'Más pesos, ¿más compras?']],
      ej: [
        { tipo: 'num', ini: [30000, 10, 3], rnd: () => { let l; do l = [azar(1, 9) * 10000, elegir(5, 10, 20), azar(2, 3)]; while (l[0] === 80000 && l[1] === 5 && l[2] === 3); return l; }, make: (C, i, k) => { const r = Math.round(C * (1 + i / 100) ** k * 100) / 100; return {
          q: `Se depositan $${n(C)} al ${i} % mensual y el interés se capitaliza cada mes. ¿Cuánto hay a los ${k} meses?`, r, u: 'pesos', pistas: [`¿Por qué número se multiplica cada mes?`, `{${n(C)} · ${n(1 + i / 100)}^${k}}.`], err: errs(r, [C * (1 + i * k / 100), 'Sumaste siempre el mismo interés. Cada mes se calcula sobre lo que ya hay.'], [C * (1 + i / 100), 'Eso es después de un solo mes.']), por: `{${n(C)} · ${n(1 + i / 100)}^${k} = ${n(r)}}.` }; } },
        { tipo: 'num', ini: [10, 20], rnd: () => [elegir(5, 10, 20, 30), elegir(10, 15, 25, 40, 50)], make: (a, b) => { const r = red((1 + a / 100) * (1 + b / 100) * 100 - 100, 2); return {
          q: `Un alquiler sube un ${a} % y meses después, un ${b} %. ¿Qué porcentaje subió en total?`, r, u: '%', pistas: ['Escribí cada suba como una multiplicación.', `{${n(1 + a / 100)} · ${n(1 + b / 100)}}. ¿Cuánto pasa de 1?`], err: errs(r, [a + b, 'La segunda suba se calcula sobre el precio que ya había subido.'], [red((1 + a / 100) * (1 + b / 100), 4), 'Por ese número se multiplica. ¿Qué porcentaje de aumento es?']), por: `{${n(1 + a / 100)} · ${n(1 + b / 100)} = ${n(red(1 + r / 100, 4))}}: un ${n(r)} % más.` }; } },
        { tipo: 'op', ini: [30, 25], rnd: () => { const a = 5 * azar(2, 12); return [a, a + 5 * elegir(-3, -2, -1, 1, 2, 3)]; }, make: (s, q) => { const ok = s > q ? 2 : 0; return {
          q: `En un año un sueldo subió un ${s} % y los precios, un ${q} %. ¿Qué pasó con lo que se puede comprar?`, ok, ops: ['Alcanza para menos', 'Alcanza para lo mismo', 'Alcanza para más'], pistas: ['Compará los dos aumentos.', `{[${n(1 + s / 100)}/${n(1 + q / 100)}]}: ¿es mayor o menor que 1?`], err: [[ok ? 0 : 2, ok ? 'El sueldo subió más que los precios.' : 'Hay más pesos, pero los precios subieron más.'], [1, 'Para eso tendrían que haber subido lo mismo.']], por: `{[${n(1 + s / 100)}/${n(1 + q / 100)}]} es ${ok ? 'mayor' : 'menor'} que 1.` }; } },
        { tipo: 'num', ini: [800, 1000], rnd: () => { const [a, b] = elegir([800, 1000], [500, 1000], [600, 750], [900, 1200], [1200, 1500], [400, 1000], [1200, 1600]); return [a, b]; }, make: (a, b) => { const r = red((1 - a / b) * 100, 2); return {
          q: `Un kilo de yerba pasa de $${n(a * 10)} a $${n(b * 10)}. Con la misma plata, ¿qué porcentaje menos de yerba se compra?`, r, u: '%', pistas: ['La cantidad que se compra es la plata dividida por el precio.', `Queda multiplicada por {[${n(a * 10)}/${n(b * 10)}] = ${n(a / b)}}.`], err: errs(r, [red((b / a - 1) * 100, 2), 'Ese es el aumento del precio. La cantidad baja en otro porcentaje.'], [red(a / b * 100, 2), 'Ese porcentaje es lo que se sigue comprando.']), por: `Se compra ${n(a / b)} de lo de antes: un ${n(r)} % menos.` }; } },
        { tipo: 'txt', q: 'Un banco ofrece un 60 % anual o un 5 % mensual capitalizado cada mes. Alguien dice que es lo mismo, porque 5 por 12 es 60. ¿Qué conviene?', modelo: 'Conviene el 5 % mensual. Cada mes el interés se calcula también sobre los intereses anteriores: en un año se multiplica por 1,05 a la 12, que es cerca de 1,80. Es un 80 %, más que un 60 %.', mirar: ['Usa una potencia, no una suma.', 'Dice que el interés también da interés.'] }
      ]
    }
  ],

  diag: [
    { t: 'entre', q: 'Una cantidad se multiplica por 25 en una hora. ¿Por cuánto se multiplica en media hora?', ok: 0, ops: ['5', '12,5', '13'], err: { 1: 'Dividiste por 2. Aplicado dos veces, 12,5 da 156,25.', 2: 'Hiciste el promedio entre 1 y 25.' } },
    { t: 'entre', q: '¿Cuánto es {27^{[2/3]}}?', ok: 2, ops: ['18', '27', '9'], err: { 0: 'Multiplicaste 27 por dos tercios. Es la raíz cúbica, al cuadrado.', 1: 'La raíz cúbica de 27 es 3, y al cuadrado, 9.' } },
    { t: 'funcion', q: '¿Cuál de estas funciones decrece?', ok: 1, ops: ['{y = 1,02^x}', '{y = 0,9^x}', '{y = 5^x}'], err: { 0: 'La base supera a 1, aunque sea por poco: crece.', 2: 'La base es mayor que 1: crece.' } },
    { t: 'funcion', q: '¿Cuánto es {2^{−3}}?', ok: 0, ops: ['{[1/8]}', '−8', '−6'], err: { 1: 'El exponente negativo indica el inverso, no un resultado negativo.', 2: 'Multiplicaste. Es 1 dividido {2^3}.' } },
    { t: 'mover', q: '¿A qué recta se acerca el gráfico de {y = 3 · 0,5^x + 8}?', ok: 2, ops: ['{y = 0}', '{y = 11}', '{y = 8}'], err: { 0: 'Al sumar 8, la asíntota sube con el gráfico.', 1: 'Ahí corta al eje vertical.' } },
    { t: 'mover', q: 'Un horno a 200 °C se apaga en un lugar a 20 °C. ¿Qué cantidad se va multiplicando por un factor fijo?', ok: 1, ops: ['200', 'La diferencia: 180', 'La suma: 220'], err: { 0: 'Así terminaría cerca de 0 °C.', 2: 'Lo que baja es lo que le sobra respecto del ambiente.' } },
    { t: 'encontrar', q: 'Algo crece 7 % por año. ¿Cuál es la fórmula después de {x} años?', ok: 0, ops: ['{k · 1,07^x}', '{k · 0,07^x}', '{k · 7^x}'], err: { 1: 'Con 0,07 queda solo el aumento. Falta lo que ya había.', 2: 'Eso sería multiplicarse por 7 cada año.' } },
    { t: 'encontrar', q: 'Una exponencial da 6 en {x = 1} y 48 en {x = 4}. ¿Cuál es la base?', ok: 1, ops: ['8', '2', '14'], err: { 0: 'Ese es el factor de tres pasos.', 2: 'Repartiste la diferencia: eso es lineal.' } },
    { t: 'comparar', q: '¿Cuál de estas listas es exponencial?', ok: 2, ops: ['2, 5, 8, 11', '2, 5, 10, 17', '2, 6, 18, 54'], err: { 0: 'Suma siempre 3: es lineal.', 1: 'Suma 3, 5, 7: es cuadrática.' } },
    { t: 'comparar', q: 'Para {x} = 0, 1, 2, 3 salen 0, 3, 12, 27. ¿Qué es siempre igual?', ok: 0, ops: ['Las segundas diferencias', 'Las diferencias', 'Los cocientes'], err: { 1: 'Son 3, 9 y 15.', 2: 'De 3 a 12 es 4 y de 12 a 27, 2,25.' } },
    { t: 'interes', q: 'Un precio sube un 10 % por mes durante dos meses. ¿Cuánto subió en total?', ok: 1, ops: ['20 %', '21 %', '100 %'], err: { 0: 'El segundo aumento se calcula sobre un precio más alto.', 2: 'Se multiplica 1,1 por 1,1, no 10 por 10.' } },
    { t: 'interes', q: 'Un ahorro creció un 8 % y los precios, un 12 %. ¿Para qué alcanza?', ok: 0, ops: ['Para comprar menos que antes', 'Para comprar un 8 % más', 'Para comprar un 4 % más'], err: { 1: 'Hay un 8 % más de pesos, pero todo cuesta más.', 2: 'Los precios subieron más que el ahorro.' } }
  ],

  examen: [
    { temas: ['entre'], q: ['Un cultivo tiene 200 bacterias y se multiplica por 16 cada 2 horas.', ['¿Por cuánto se multiplica en una hora? ¿Y en media hora?', '¿Cuántas hay a las 3 horas?', 'Escribí la fórmula con {t} en horas.']],
      res: ['<b>a)</b> En una hora, {√(16) = 4}. En media hora, {√(4) = 2}.', '<b>b)</b> {200 · 4^3 = 12.800}.', '<b>c)</b> {200 · 4^t}.'], si: 'Usa raíces para partir el período.', no: 'Dividir 16 por 2 para una hora.' },
    { temas: ['funcion'], q: ['Pensá en {f(x) = 4^x} y {g(x) = 0,25^x}.', ['¿Cuál crece y cuál decrece? ¿Por qué?', 'Calculá {f(−2)} y {g(2)}. ¿Qué relación hay?', '¿Alguna de las dos corta al eje horizontal?']],
      res: ['<b>a)</b> {f} crece, porque 4 es mayor que 1. {g} decrece, porque 0,25 está entre 0 y 1.', '<b>b)</b> Las dos dan {[1/16]}. Como {0,25 = 4^{−1}}, los gráficos son simétricos respecto del eje vertical.', '<b>c)</b> No. Las salidas son siempre positivas.'], si: 'Justifica con la base y con el signo de las salidas.', no: 'Decir que {4^{−2}} es negativo.' },
    { temas: ['mover'], q: ['La función es {y = −6 · 2^x + 9}.', ['¿Cuál es la asíntota?', '¿Dónde corta al eje vertical?', '¿Crece o decrece? ¿Cuál es la imagen?']],
      res: ['<b>a)</b> {y = 9}.', '<b>b)</b> {−6 + 9 = 3}: en (0; 3).', '<b>c)</b> Decrece, porque el factor es negativo y la base, mayor que 1. La imagen es ({−∞; 9}).'], si: 'Tiene en cuenta el signo del factor.', no: 'Contestar que crece porque la base es 2.' },
    { temas: ['mover'], q: ['Una jarra de agua a 2 °C se saca a un patio a 34 °C. Cada 15 minutos, la diferencia de temperatura se multiplica por 0,75.', ['¿Cuál es la diferencia al principio?', '¿Qué temperatura tiene el agua a los 30 minutos?', 'Escribí la fórmula, con {x} períodos de 15 minutos.']],
      res: ['<b>a)</b> 32 °C.', '<b>b)</b> {32 · 0,75^2 = 18}: le faltan 18 °C. Está a {34 − 18 = 16} °C.', '<b>c)</b> {34 − 32 · 0,75^x}.'], si: 'Resta la diferencia, porque el agua está más fría que el ambiente.', no: 'Multiplicar 2 °C por 0,75.' },
    { temas: ['encontrar'], q: ['Una exponencial {k · a^x} pasa por (1; 20) y (3; 5).', ['Encontrá {a} y {k}.', '¿Qué porcentaje pierde en cada paso?', '¿Cuánto da en {x = 0}?']],
      res: ['<b>a)</b> {a^2 = [5/20] = 0,25}, así que {a = 0,5}. Y {k = [20/0,5] = 40}.', '<b>b)</b> Queda el 50 %: pierde el 50 %.', '<b>c)</b> 40, que es {k}.'], si: 'Divide las dos igualdades.', no: 'Tomar {a = 0,25}.' },
    { temas: ['comparar', 'encontrar'], q: ['Se registraron tres cantidades para {x} = 0, 1, 2, 3. A: 50, 65, 80, 95. B: 50, 60, 72, 86,4. C: 50, 52, 58, 68.', ['¿Qué modelo le va a cada una? Justificá.', 'Escribí la fórmula de A y la de B.', '¿Cuál es mayor en {x = 10}, A o B?']],
      res: ['<b>a)</b> A es lineal: suma siempre 15. B es exponencial: los cocientes son 1,2. C es cuadrática: las diferencias son 2, 6, 10 y cambian siempre 4.', '<b>b)</b> A: {15x + 50}. B: {50 · 1,2^x}.', '<b>c)</b> A da 200 y B, {50 · 1,2^{10}} ≈ 309,6. Es mayor B.'], si: 'Muestra diferencias y cocientes.', no: 'Decidir solo porque "crece rápido".' }
  ]
});

CAPS[2].resumen = {
  entre: [
    ['La mitad del tiempo', 'El factor de medio período, aplicado dos veces, da el del período entero. Por eso es una raíz cuadrada.', 'Si en una hora se multiplica por 4, en media hora se multiplica por {√(4) = 2}. De 5 g se pasa a 10 g y después a 20 g.', '{a^{[1/2]} = √(a)}', 'No es el promedio.'],
    ['Cualquier instante', 'La cantidad inicial, por el factor elevado al tiempo que pasó.', '{5 · 4^{1,5} = 40}', '{P(t) = k · a^t}', 'Supone que en tiempos iguales el factor es siempre el mismo.']
  ],
  funcion: [
    ['¿Crece o decrece?', 'Mirá la base. Multiplicar por más de 1 agranda; por menos de 1, achica.', '{2^3 > 2^1}, pero {0,5^3 < 0,5^1}.', 'Crece si {a > 1}. Decrece si {0 < a < 1}.', ''],
    ['Exponente negativo', 'Es uno sobre la potencia. Da un número positivo.', '{2^{−3} = [1/2^3] = [1/8]}', '{a^{−x} = [1/a^x]}', ''],
    ['Nunca llega a 0', 'Las salidas se achican tanto como se quiera, pero siempre son positivas.', '{2^{−10} = [1/1.024]}', 'La asíntota de {y = a^x} es {y = 0}', 'Asíntota es la recta a la que el gráfico se acerca.']
  ],
  mover: [
    ['Leer la fórmula', 'El número que se suma dice a qué altura está la asíntota. En 0, la potencia vale 1.', '{y = 4 · 0,5^x + 3} se acerca a 3 y corta al eje vertical en {4 + 3 = 7}.', 'En {y = k · a^x + c}, la asíntota es {y = c} y el corte está en {k + c}', 'Si {k} es negativo, el gráfico queda por debajo de la asíntota.'],
    ['Enfriarse o calentarse', 'Lo que se multiplica es la diferencia con el ambiente. Al final se suma la temperatura del ambiente.', 'De 75 °C en una cocina a 15 °C: {60 · 0,8^2 + 15 = 53,4}.', '', '']
  ],
  encontrar: [
    ['Porcentaje y factor', 'Crecer 5 % es quedarse con todo y sumar un poco: 1,05. Bajar 5 % deja 0,95.', 'Dos aumentos de 10 %: {1,1 · 1,1 = 1,21}. Es 21 %, no 20.', 'Crecer {p} % es multiplicar por {1 + [p/100]}', ''],
    ['La fórmula con dos puntos', 'Dividí las salidas: eso es lo que se multiplicó en los pasos que hay entre las entradas.', 'De (2; 36) a (5; 972): {[972/36] = 27} en tres pasos. En uno, 3.', '{[k · a^5/k · a^2] = a^3}', 'Después, con uno de los puntos, se encuentra {k}.'],
    ['Tiempo de mitad', 'Cada vez que pasa ese tiempo, queda la mitad de lo que había.', 'De 80 mg: 40, 20, 10…', '', 'No depende de la cantidad inicial.']
  ],
  comparar: [
    ['¿Qué se repite en la tabla?', 'Con entradas a pasos iguales, mirá primero las diferencias, después las diferencias de las diferencias y por último los cocientes.', '7, 10, 13: suma 3. Lineal.<br>1, 4, 9, 16: suma 3, 5, 7. Cuadrática.<br>5, 10, 20: multiplica por 2. Exponencial.', '', '']
  ],
  interes: [
    ['Aumentos seguidos', 'Cada aumento multiplica lo que ya hay. Por eso se multiplican, no se suman.', '$80.000 al 5 % durante 3 meses: {80.000 · 1,05^3 = 92.610}.', '{C · (1 + i)^n}, con {i} escrito como decimal.', 'Dos aumentos del 10 % son un 21 %.'],
    ['¿Alcanza para más?', 'Se divide lo que creció la plata por lo que crecieron los precios.', 'Plata por 1,3 y precios por 1,25: {[1,3/1,25] = 1,04}, un 4 % más.', '', 'Si da menos que 1, alcanza para menos.']
  ]
};
CAPS[2].figs = { entre: 0, funcion: 0, mover: 0, comparar: 0 };
}
mover(2, 'mover', 'exponencial', 'Mover la exponencial');
