// Capítulo 3. No editar acá: se arma con fuentes/armar.sh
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
CAPS[3] = conMat({
  num: 3, titulo: 'Logaritmos: propiedades y ecuaciones', corto: 'logaritmos', neg: true,
  mapa: [['definicion'], ['propiedades', 'funcion'], ['exponente', 'adentro'], ['escalas', 'inecuaciones']],
  fuera: 'Quedan afuera el cálculo aproximado de un logaritmo (sección 3.2, página 41) y las ecuaciones con dos potencias (sección 4.1, página 42): si entran, estudialos del libro.',
  previo: 'Este capítulo usa <a href="#2/funcion">la función exponencial</a> (capítulo 2).',
  pregunta: '¿en cuántos años se duplica algo que crece siempre el mismo porcentaje?',

  temas: [
    {
      id: 'definicion', t: 'Definición de logaritmo', sec: 'Sección 1', pag: '36 y 37', antes: [],
      meta: 'Calcular logaritmos y saber entre qué enteros están.',
      esencial: [
        ['Un logaritmo es un exponente.', '{log_2 8 = 3} porque {2^3 = 8}.'],
        ['{log_a b = x} quiere decir {a^x = b}.', 'La base sigue siendo la base.'],
        ['Si no se escribe la base, es 10.', 'Es la tecla log de la calculadora.'],
        ['Solo hay logaritmo de números positivos.', 'Ninguna potencia de base positiva da 0 ni un negativo.'],
        ['Si no da justo, encerralo.', '{4^2 = 16} y {4^3 = 64}: {log_4 30} está entre 2 y 3.']
      ],
      ejemplo: {
        t: 'Calcular {log_5 125}, {log_2 [1/8]} y {log_9 27}',
        pasos: [['{5^3 = 125}', 'El exponente es 3: {log_5 125 = 3}.'], ['{2^{−3} = [1/8]}', 'El exponente es −3.'], ['{9^x = 27}', 'Buscamos el exponente.'], ['{3^{2x} = 3^3}', '9 y 27 son potencias de 3.'], ['{x = [3/2]}', '{log_9 27 = 1,5}.']]
      },
      cuidado: '{log_5 125} no es {125 ÷ 5}. No se pregunta cuántas veces entra, sino a qué exponente hay que elevar 5.',
      videos: [['buscar-el-exponente', 'El exponente que falta']],
      ej: [
        { tipo: 'num', ini: [3, 4], rnd: () => { const a = elegir(2, 3, 4, 5, 6, 10); return [a, azar(2, a < 4 ? 5 : 3)]; }, make: (a, k) => ({
          q: `¿Cuánto es {log_{${a}} ${n(a ** k)}}?`, r: k,
          pistas: [`¿A qué exponente hay que elevar ${a} para obtener ${n(a ** k)}?`, `Probá con {${a}^2}, {${a}^3}…`],
          err: errs(k, [a ** k / a, `Dividiste. Buscá un exponente.`]), por: `{${a}^${k} = ${n(a ** k)}}.` }) },
        { tipo: 'num', ini: [4, 2], rnd: () => { const a = elegir(2, 3, 4, 5, 7, 10); return [a, azar(1, a < 4 ? 4 : 2)]; }, make: (a, k) => ({
          q: `¿Cuánto es {log_{${a}} [1/${n(a ** k)}]}?`, r: -k,
          pistas: ['Un inverso es una potencia de exponente negativo.', `{${n(a ** k)} = ${a}^${k}}.`],
          err: errs(-k, [k, `Ese es el logaritmo de ${n(a ** k)}. Falta el signo.`]), por: `{${a}^{−${k}} = [1/${n(a ** k)}]}.` }) },
        { tipo: 'num', ini: [3, 40], rnd: () => { const a = elegir(2, 3, 4, 5, 10), k = azar(1, 3); return [a, azar(a ** k + 1, a ** (k + 1) - 1)]; }, make: (a, b) => { const k = Math.floor(Math.log(b) / Math.log(a) + 1e-9); return {
          q: `{log_{${a}} ${n(b)}} está entre dos enteros consecutivos. ¿Cuál es el menor?`, r: k,
          pistas: [`Escribí las potencias de ${a}.`, `¿Entre qué dos queda ${n(b)}?`],
          err: errs(k, [k + 1, 'Ese es el mayor de los dos.'], [a ** k, 'Esa es la potencia. Se pide el exponente.']), por: `{${a}^${k} = ${n(a ** k)}} y {${a}^${k + 1} = ${n(a ** (k + 1))}}.` }; } },
        { tipo: 'num', ini: [5, 2], rnd: () => { const k = azar(2, 3); return [k === 2 ? azar(3, 12) : azar(2, 5), k]; }, make: (a, k) => ({
          q: `Si {log_a ${n(a ** k)} = ${k}}, ¿cuánto vale {a}?`, r: a,
          pistas: ['Pasalo a potencia.', `{a^${k} = ${n(a ** k)}}.`], err: errs(a, [a ** k / k, `Dividiste por ${k}. Hace falta una raíz.`], [-a, 'La base es positiva.']), por: `{${a}^${k} = ${n(a ** k)}}.` }) },
        { tipo: 'op', ini: [0], rnd: null, make: () => ({ q: '¿Cuál de estos logaritmos no existe?', ok: 2, ops: ['{log_2 0,3}', '{log_7 1}', '{log_3 (−9)}'], pistas: ['¿Qué signo tienen las potencias de base positiva?', 'Buscá el que pide un resultado imposible.'],
          err: [[0, 'Existe y es negativo: {2^{−2} = 0,25}.'], [1, 'Vale 0, porque {7^0 = 1}.']], por: 'Ninguna potencia de 3 da un número negativo.' }) },
        { tipo: 'txt', q: '¿Por qué {log_2 20} no es 4,25, si 20 está a un cuarto del camino entre 16 y 32?', modelo: 'Porque las potencias no crecen parejo. Entre 4 y 5 el exponente avanza y el resultado crece primero despacio y después más rápido. 2 elevado a 4,25 es cerca de 19, menos que 20. El logaritmo es un poco mayor: 4,32.', mirar: ['Dice que la exponencial no crece siempre lo mismo.', 'Lo comprueba con una potencia.'] }
      ]
    },
    {
      id: 'propiedades', t: 'Propiedades de los logaritmos', sec: 'Sección 2', pag: '37 a 40', antes: ['definicion'],
      meta: 'Juntar, separar y cambiar de base.',
      esencial: [
        ['El logaritmo de un producto es una suma.', '{log_a (b · c) = log_a b + log_a c}'],
        ['El de un cociente es una resta.', '{log_a [b/c] = log_a b − log_a c}'],
        ['En una potencia, el exponente pasa a multiplicar.', '{log_a b^r = r · log_a b}'],
        ['Para cambiar de base, dividí.', '{log_a b = [log b/log a]}'],
        ['El logaritmo de una suma no se separa.', '']
      ],
      ejemplo: {
        t: 'Con {log 2} ≈ 0,301 y {log 7} ≈ 0,845, calcular {log 56} y {log 3,5}',
        pasos: [['{56 = 2^3 · 7}', 'Descomponemos.'], ['{log 56 = 3 · log 2 + log 7}', 'Producto y potencia.'], ['0,903 + 0,845 = 1,748', 'Reemplazamos.'], ['{log 3,5 = log 7 − log 2}', '3,5 es 7 dividido 2.'], ['0,845 − 0,301 = 0,544', 'Reemplazamos.']]
      },
      cuidado: '{[log 8/log 2]} no es {log 4}. Dividir logaritmos cambia de base: da {log_2 8 = 3}. El que da {log 4} es {log 8 − log 2}.',
      videos: [['regla-de-calculo', 'Una regla que multiplica']],
      ej: [
        { tipo: 'num', ini: [6, 2, 18, 2], rnd: () => elegir([6, 4, 9, 2], [6, 12, 3, 2], [10, 4, 25, 2], [12, 8, 18, 2], [10, 40, 25, 3], [6, 24, 9, 3], [15, 9, 25, 2]).slice(), make: (a, b, c, r) => ({
          q: `¿Cuánto es {log_{${a}} ${b} + log_{${a}} ${c}}?`, r,
          pistas: ['Escribilo como un solo logaritmo.', `{${b} · ${c} = ${n(b * c)}}.`], err: errs(r, [b * c, 'Ese es el producto. Falta el logaritmo.'], [b + c, 'Sumaste los números. La suma de logaritmos es el logaritmo del producto.']), por: `{log_{${a}} ${n(b * c)} = ${r}}, porque {${a}^${r} = ${n(b * c)}}.` }) },
        { tipo: 'num', ini: [4, 3, 2], rnd: () => [azar(2, 7), azar(-4, 5) || 1, azar(2, 4)], make: (u, v, r) => ({
          q: `Si {log_a b = ${u}} y {log_a c = ${n(v)}}, ¿cuánto es {log_a (b^${r} · c)}?`, r: r * u + v,
          pistas: ['Separá el producto en una suma.', `{log_a b^${r} = ${r} · ${u}}.`], err: errs(r * u + v, [u ** r + v, `Elevaste el logaritmo. El exponente multiplica.`], [r * u * v, 'Multiplicaste los logaritmos. Un producto se separa en suma.'], [r * (u + v), `El exponente ${r} es solo de {b}.`]), por: `{${r} · ${u} + ${p(v)} = ${n(r * u + v)}}.`.replace('+ (−', '− ').replace(/− (\d+)\)/, '− $1') }) },
        { tipo: 'num', ini: [7, 90], rnd: () => [azar(3, 9), azar(11, 200)], make: (a, b) => { const r = red(Math.log(b) / Math.log(a)); return {
          q: `Con la calculadora, ¿cuánto es {log_{${a}} ${b}}? Redondeá a dos decimales.`, r,
          pistas: ['La tecla log usa base 10. Hay que cambiar de base.', `Calculá {[log ${b}/log ${a}]}.`], err: errs(r, [red(Math.log10(b / a)), `Calculaste {log ([${b}/${a}])}. Se dividen los logaritmos, no los números.`], [red(Math.log(a) / Math.log(b)), 'Dividiste al revés.'], [red(Math.log10(b)), 'Ese es el logaritmo decimal.']), por: `{[log ${b}/log ${a}]} ≈ ${n(r)}. Comprobalo elevando ${a} a ese número.` }; } },
        { tipo: 'op', ini: [5, 3], rnd: () => [elegir(5, 7, 11), azar(3, 5)], make: (b, c) => ({
          q: `¿Qué es igual a {log ${b} + ${c} · log 2}?`, ok: 1, ops: [`{log ${b + 2 ** c}}`, `{log ${b * 2 ** c}}`, `{log ${b * 2 * c}}`],
          pistas: [`{${c} · log 2} es el logaritmo de una potencia de 2.`, `{${c} · log 2 = log ${2 ** c}}.`], err: [[0, 'La suma de logaritmos es el logaritmo del producto.'], [2, `El ${c} es un exponente: {2^${c} = ${2 ** c}}.`]], por: `{log ${b} + log ${2 ** c} = log ${b * 2 ** c}}.` }) },
        { tipo: 'txt', q: 'Mostrá con números que {log (10 + 10)} no es {log 10 + log 10}.', modelo: 'log 10 vale 1, así que el segundo miembro da 2. El primero es log 20, que está entre 1 y 2, porque 20 está entre 10 y 100. No son iguales. 2 es el logaritmo de 10 · 10 = 100.', mirar: ['Calcula o encierra los dos miembros.', 'Dice que la suma de logaritmos corresponde al producto.'] }
      ]
    },
    {
      id: 'funcion', t: 'La función logarítmica', sec: 'Sección 3', pag: '40 a 42', antes: ['definicion'],
      meta: 'Leer dominio, cero y asíntota, también si el gráfico se mueve.',
      esencial: [
        ['Es la inversa de la exponencial.', 'Intercambia entradas y salidas: si {2^3 = 8}, entonces {log_2 8 = 3}.'],
        ['Los dos gráficos son simétricos respecto de {y = x}.', '(3; 8) está en uno y (8; 3), en el otro.'],
        ['El dominio son los positivos.', 'La recta {x = 0} es asíntota vertical.'],
        ['Vale 0 cuando lo de adentro vale 1.', '{log_a 1 = 0}'],
        ['Si {a > 1}, crece, pero muy despacio.', '']
      ],
      fig: () => graf({ x: [-2, 8], y: [-2, 8, 2], px: 2, fun: [[t => Math.log2(t), 'gr', .01], [t => 2 ** t, ''], [t => t, 'eje']], pts: [[3, 8, '', 0, 0], [8, 3, '', 0, 0], [1, 0], [0, 1]], textos: [[2.1, 6.6, '2ˣ'], [6.4, 1.7, 'log₂ x']], alto: 250, rot: 'La exponencial de base 2 y el logaritmo de base 2, simétricos respecto de la recta y = x' }),
      ejemplo: {
        t: 'Dominio, asíntota y cero de {f(x) = log_3 (x + 4)}',
        pasos: [['{x + 4 > 0}', 'Lo de adentro tiene que ser positivo.'], ['{x > −4}', 'Dominio: ({−4; +∞}).'], ['{x = −4}', 'La asíntota se corrió 4 a la izquierda.'], ['{x + 4 = 1}', 'El logaritmo vale 0 cuando adentro hay 1.'], ['{x = −3}', 'El cero. Entre −4 y −3 es negativa; después, positiva.']]
      },
      cuidado: 'El logaritmo puede dar negativo; lo que no puede ser negativo es lo de adentro. {log_2 0,5 = −1}.',
      videos: [['espejo-del-logaritmo', 'Doblar el plano por la diagonal']],
      ej: [
        { tipo: 'num', ini: [2, 7], rnd: () => [azar(2, 9), azar(-9, 9) || 6], make: (a, h) => ({
          q: `¿Cuál es el cero de {f(x) = log_{${a}} (x + ${n(-h)})}?`.replace('+ −', '− '), r: h + 1,
          pistas: ['¿Cuándo vale 0 un logaritmo?', 'Lo de adentro tiene que valer 1.'], err: errs(h + 1, [h, 'Ahí lo de adentro vale 0: es la asíntota.'], [a + h, 'Ahí el logaritmo vale 1.'], [-h + 1, 'Revisá el signo al despejar.']), por: `{x + ${-h} = 1}, así que {x = ${h + 1}}.` }) },
        { tipo: 'op', ini: [5], rnd: () => [azar(2, 12)], make: h => ({
          q: `¿Cuál es el dominio de {f(x) = log_2 (x − ${h})}?`, ok: 0, ops: [`({${h}; +∞})`, '({0; +∞})', `({−∞; ${h}})`],
          pistas: ['Lo de adentro tiene que ser positivo.', `Resolvé {x − ${h} > 0}.`], err: [[1, `Con {x = ${h - 1}} quedaría {log_2 (−1)}, que no existe.`], [2, `Para números menores que ${h}, lo de adentro es negativo.`]], por: `{x − ${h} > 0} si {x > ${h}}.` }) },
        { tipo: 'num', ini: [3, 2], rnd: () => [elegir(2, 3, 5), azar(2, 3)], make: (a, k) => ({
          q: `El punto (${k}; ${a ** k}) está en el gráfico de {y = ${a}^x}. ¿Qué punto del gráfico de {y = log_{${a}} x} le corresponde?`, r: [a ** k, k], rot: ['Primera coordenada', 'Segunda coordenada'],
          pistas: ['La inversa intercambia entradas y salidas.', `El logaritmo recibe ${a ** k}.`], err: [[[k, a ** k], 'Ese es el punto de la exponencial. Hay que intercambiar.'], [[-k, a ** k], 'La simetría es respecto de la recta {y = x}, no del eje.']], por: `{log_{${a}} ${a ** k} = ${k}}.` }) },
        { tipo: 'op', ini: [0], rnd: null, make: () => ({ q: '¿Qué pasa con {log_4 x} cuando {x} está entre 0 y 1?', ok: 1, ops: ['No existe', 'Es negativo', 'Está entre 0 y 1'], pistas: ['Probá con {x = [1/4]}.', '{4^{−1} = [1/4]}.'], err: [[0, 'Existe para todos los positivos, también los menores que 1.'], [2, 'Entre 0 y 1 están las entradas. Las salidas son exponentes negativos.']], por: 'La función crece y vale 0 en 1: antes de 1 es negativa.' }) },
        { tipo: 'txt', q: '¿Por qué el gráfico de {y = log_5 x} no corta al eje vertical?', modelo: 'Cortar al eje vertical sería tener una salida para x = 0. Pero log en base 5 de 0 pide un exponente que dé 0, y ninguna potencia de 5 vale 0. El eje es una asíntota.', mirar: ['Dice que el 0 no está en el dominio.', 'Lo explica con las potencias de 5.'] }
      ]
    },
    {
      id: 'exponente', t: 'Ecuaciones exponenciales', sec: 'Sección 4.1', pag: '42 y 43', antes: ['propiedades'],
      meta: 'Despejar un exponente, con o sin logaritmos.',
      esencial: [
        ['Si los dos miembros son potencias de la misma base, igualá los exponentes.', '{3^{x − 1} = 81 = 3^4}: {x − 1 = 4}.'],
        ['Si no, primero dejá sola la potencia.', 'Dividí por el número que la multiplica.'],
        ['Después tomá logaritmo en los dos miembros.', 'El exponente pasa a multiplicar y se despeja.'],
        ['Si la potencia tiene que dar 0 o un negativo, no hay solución.', '']
      ],
      ejemplo: {
        t: 'Un pueblo de 6.000 habitantes crece 5 % por año. ¿Cuándo llega a 9.000?',
        pasos: [['{6.000 · 1,05^n = 9.000}', 'La población después de {n} años.'], ['{1,05^n = 1,5}', 'Dividimos por 6.000.'], ['{n · log 1,05 = log 1,5}', 'Tomamos logaritmo.'], ['{n = [log 1,5/log 1,05]} ≈ 8,3', 'Dividimos por {log 1,05}.']],
        fin: 'Pasan un poco más de 8 años.'
      },
      cuidado: 'No calcules {6.000 · 1,05 = 6.300} para elevar después. El exponente es solo del 1,05.',
      videos: [['incognita-arriba', 'La incógnita está arriba']],
      ej: [
        { tipo: 'num', ini: [3, 2, 4], rnd: () => [elegir(2, 3, 5), azar(1, 6), azar(2, 4)], make: (a, h, k) => ({
          q: `Resolvé {${a}^{x + ${h}} = ${n(a ** k)}}.`, r: k - h,
          pistas: [`Escribí ${n(a ** k)} como potencia de ${a}.`, `{${a}^{x + ${h}} = ${a}^${k}}.`], err: errs(k - h, [k, `Ese es el exponente entero. Falta restar ${h}.`], [k + h, 'Revisá el signo al despejar.']), por: `{x + ${h} = ${k}}, así que {x = ${k - h}}.` }) },
        { tipo: 'num', ini: [2, 30], rnd: () => [azar(2, 9), azar(11, 90)], make: (a, b) => { const r = red(Math.log(b) / Math.log(a)); return {
          q: `Resolvé {${a}^x = ${b}}. Redondeá a dos decimales.`, r,
          pistas: ['Tomá logaritmo en los dos miembros.', `{x · log ${a} = log ${b}}.`], err: errs(r, [red(b / a), `Dividiste ${b} por ${a}. La incógnita es un exponente.`], [red(Math.log10(b) - Math.log10(a)), 'Restaste los logaritmos. Hay que dividirlos.']), por: `{x = [log ${b}/log ${a}]} ≈ ${n(r)}.` }; } },
        { tipo: 'num', ini: [4, 3], rnd: () => [elegir(3, 5, 6, 7), elegir(1.1, 1.2, 1.5, 2)], make: (k, a) => { const c = k * (k + 4), r = red(Math.log(c / k) / Math.log(a), 1); return {
          q: `Resolvé {${k} · ${n(a)}^x = ${c}}. Redondeá a un decimal.`, r,
          pistas: ['Primero dejá sola la potencia.', `{${n(a)}^x = ${c / k}}.`], err: errs(r, [red(Math.log(c) / Math.log(a), 1), `Falta dividir antes por ${k}.`], [red(Math.log(c) / Math.log(k * a), 1), `El exponente es solo de ${n(a)}: no se puede multiplicar por ${k} primero.`]), por: `{x = [log ${c / k}/log ${n(a)}]} ≈ ${n(r)}.` }; } },
        { tipo: 'num', ini: [20], rnd: () => [elegir(10, 15, 20, 25, 30, 40)], make: t => { const f = 1 + t / 100, r = Math.ceil(Math.log(2) / Math.log(f)); return {
          q: `Una cantidad crece ${t} % por año. ¿Después de cuántos años completos ya es más del doble?`, r,
          pistas: ['La cantidad inicial no importa: escribí {k · a^n = 2k}.', `Resolvé {${n(f)}^n = 2}.`], err: errs(r, [r - 1, `Con ${r - 1} todavía no llega: {${n(f)}^${r - 1}} ≈ ${n(red(f ** (r - 1)))}.`], [Math.round(100 / t), `Repartiste el 100 % en partes de ${t} %. Los porcentajes no se suman.`]), por: `{n = [log 2/log ${n(f)}]} ≈ ${n(red(Math.log(2) / Math.log(f)))}: hacen falta ${r}.` }; } },
        { tipo: 'txt', q: '¿Por qué {5^x = −25} no tiene solución, si {5^2 = 25}?', modelo: 'Porque las potencias de base positiva son siempre positivas. Con exponente −2 da 1 sobre 25, no −25. Ningún exponente da un número negativo.', mirar: ['Dice que las salidas son siempre positivas.', 'No confunde exponente negativo con resultado negativo.'] }
      ]
    },
    {
      id: 'adentro', t: 'Ecuaciones logarítmicas', sec: 'Sección 4.2', pag: '43 y 44', antes: ['propiedades', 'funcion'],
      meta: 'Resolver y descartar las candidatas que no sirven.',
      esencial: [
        ['Antes de operar, anotá el dominio.', 'Todo lo que está adentro de un logaritmo tiene que ser positivo.'],
        ['Juntá los logaritmos en uno solo.', 'Con la propiedad del producto o la del cociente.'],
        ['Usá la definición.', '{log_2 (…) = 5} quiere decir que adentro hay {2^5 = 32}.'],
        ['Descartá las candidatas que no estén en el dominio.', 'No vienen de un error: aparecen al juntar.']
      ],
      ejemplo: {
        t: 'Resolver {log_3 x + log_3 (x − 6) = 3}',
        pasos: [['{x > 6}', 'Los dos tienen que ser positivos.'], ['{log_3 (x(x − 6)) = 3}', 'Logaritmo de un producto.'], ['{x(x − 6) = 27}', '{3^3 = 27}.'], ['{x^2 − 6x − 27 = 0}', 'Restamos 27.'], ['{x = 9} o {x = −3}', 'Suman 6 y su producto es −27.'], ['{x = 9}', 'El −3 no cumple {x > 6}.']]
      },
      cuidado: 'No se puede "sacar" el logaritmo de un solo lado. {log_3 (…) = 3} no da 3, da {3^3}.',
      videos: [['una-candidata-sobra', 'Una candidata que no sirve']],
      ej: [
        { tipo: 'num', ini: [2, 5, 4], rnd: () => { const a = elegir(2, 3, 5), k = azar(2, a === 2 ? 5 : 3); return [a, azar(1, 9), k]; }, make: (a, h, k) => ({
          q: `Resolvé {log_{${a}} (x + ${h}) = ${k}}.`, r: a ** k - h,
          pistas: ['Escribilo como potencia.', `{x + ${h} = ${a}^${k}}.`], err: errs(a ** k - h, [a * k - h, `{${a}^${k}} es ${a ** k}, no ${a * k}.`], [k - h, 'Falta usar la base.'], [a ** k, `Falta restar ${h}.`]), por: `{x = ${a ** k} − ${h} = ${a ** k - h}}, y adentro queda ${a ** k}, que es positivo.` }) },
        { tipo: 'num', ini: [2, 4, 2], rnd: () => elegir([2, 4, 2], [2, 8, 4], [2, 8, 6], [3, 9, 6], [3, 3, 2], [10, 5, 3], [6, 9, 5], [6, 4, 3], [12, 16, 7]).slice(), make: (a, x1, d) => { const pr = x1 * (x1 - d), k = Math.round(Math.log(pr) / Math.log(a)), f = `log_{${a}} x + log_{${a}} (x − ${d})`; return {
          q: `Resolvé {${f} = ${k}}.`, r: x1,
          pistas: [`Dominio: {x > ${d}}. Después juntá los dos logaritmos.`, `{x(x − ${d}) = ${pr}}.`], err: errs(x1, [d - x1, `Esa candidata no está en el dominio: {x} tiene que ser mayor que ${d}.`], [(k + d) / 2, 'Sumaste lo de adentro. Una suma de logaritmos es el logaritmo del producto.']), por: `Las candidatas son ${x1} y ${n(d - x1)}. Solo ${x1} cumple {x > ${d}}.` }; } },
        { tipo: 'num', ini: [2, 3, 1], rnd: () => { const a = elegir(2, 3, 4, 5); return [a, 1, (a - 1) * azar(1, 6)]; }, make: (a, k, d) => { const c = a - 1, xx = d / c; return {
          q: `Resolvé {log_{${a}} (x + ${d}) − log_{${a}} x = 1}.`, r: red(xx, 4),
          pistas: ['Una resta de logaritmos es el logaritmo de un cociente.', `{[x + ${d}/x] = ${a}}.`], err: errs(red(xx, 4), [d / a, `{x + ${d} = ${a}x}: al restar {x} quedan {${c === 1 ? '' : c}x}.`], [d * a, 'Revisá cómo despejaste.']), por: `{x + ${d} = ${a}x}, así que {${c}x = ${d}} y {x = ${n(red(xx, 4))}}.` }; } },
        { tipo: 'op', ini: [4], rnd: () => [azar(2, 9)], make: d => ({
          q: `Al resolver una ecuación con {log x} y {log (x − ${d})} quedan las candidatas ${d + 3} y −3. ¿Cuáles sirven?`, ok: 0, ops: [`Solo ${d + 3}`, 'Las dos', 'Solo −3'],
          pistas: ['Reemplazá cada una adentro de los logaritmos.', 'Lo de adentro tiene que ser positivo.'], err: [[1, 'Con −3 quedaría {log (−3)}, que no existe.'], [2, 'Con −3 quedaría {log (−3)}, que no existe.']], por: `El dominio es {x > ${d}}.` }) },
        { tipo: 'txt', q: 'Alguien resuelve {log_2 x + log_2 (x − 2) = 3} y contesta 4 y −2. ¿Qué le falta?', modelo: 'Revisar el dominio. Los dos logaritmos piden x > 2. Con −2, los dos números de adentro son negativos y esos logaritmos no existen. El −2 aparece porque el producto de dos negativos es positivo. La única solución es 4.', mirar: ['Descarta el −2 mirando el dominio.', 'Explica por qué apareció.'] }
      ]
    },
    {
      id: 'escalas', t: 'Escalas logarítmicas', sec: 'Sección 5', pag: '45 y 46', antes: ['exponente'],
      meta: 'Leer una escala logarítmica y el pH.',
      esencial: [
        ['En una escala logarítmica, avanzar lo mismo multiplica por lo mismo.', 'De 1 a 10 hay la misma distancia que de 10 a 100.'],
        ['Cada número va en el lugar de su logaritmo.', '500 va en 2,7, porque {log 500} ≈ 2,7.'],
        ['{pH = −log H}', '{H} es la concentración de iones hidrógeno, en moles por litro.'],
        ['Una unidad menos de pH es 10 veces más concentración.', 'Dos unidades menos, 100 veces más.']
      ],
      fig: () => { let s = L(14, 40, 326, 40); [1, 10, 100, 1000].forEach((v, i) => { const X = 30 + i * 90; s += L(X, 35, X, 45) + T(X, 62, n(v), 'f') + T(X, 82, 'log: ' + i); if (i < 3) s += `<path class="nada" d="M${X + 4} 34Q${X + 45} 6 ${X + 86} 33" ${PUNTA}/>` + T(X + 45, 14, '× 10'); }); return svg(340, 90, s, 'Los números 1, 10, 100 y 1.000 a distancias iguales'); },
      ejemplo: {
        t: 'Una gaseosa tiene pH 3 y una leche, pH 6,5. ¿Cuántas veces mayor es la concentración de la gaseosa?',
        pasos: [['{H = 10^{−3}}', 'Gaseosa: el pH es el exponente, con el signo cambiado.'], ['{H = 10^{−6,5}}', 'Leche.'], ['{[10^{−3}/10^{−6,5}] = 10^{3,5}}', 'Los exponentes se restan.'], ['≈ 3.162', 'Unas 3.160 veces mayor.']]
      },
      cuidado: 'Un pH más bajo es más ácido, no menos. Y pasar de 6 a 3 no es "la mitad": la concentración se multiplica por 1.000.',
      videos: [['escala-que-multiplica', 'Una escala que multiplica']],
      ej: [
        { tipo: 'num', ini: [3], rnd: () => [azar(1, 12)], make: k => ({
          q: `Una solución tiene {H = 10^{−${k}}} moles por litro. ¿Cuál es su pH?`, r: k, pistas: ['¿Cuál es el logaritmo decimal de esa concentración?', 'Al logaritmo se le cambia el signo.'], err: errs(k, [-k, 'Ese es el logaritmo. Al pH le cambia el signo.']), por: `{−log 10^{−${k}} = ${k}}.` }) },
        { tipo: 'num', ini: [4, 7], rnd: () => { const u = azar(2, 6); return [u, u + azar(1, 5)]; }, make: (u, v) => ({
          q: `Una solución tiene pH ${u} y otra, pH ${v}. ¿Cuántas veces mayor es la concentración de iones hidrógeno de la primera?`, r: 10 ** (v - u),
          pistas: ['¿Cuántas unidades de pH las separan?', 'Cada unidad multiplica por 10.'], err: errs(10 ** (v - u), [v - u, 'Esa es la diferencia de pH. Cada unidad multiplica por 10.'], [10 * (v - u), 'Las unidades no se suman: cada una multiplica por 10.']), por: `{10^{${v - u}} = ${n(10 ** (v - u))}}.` }) },
        { tipo: 'num', ini: [1, 100], rnd: () => { const a = elegir(1, 2, 3, 5), k = azar(2, 9); return [a, a * k * k]; }, make: (a, b) => ({
          q: `En una escala logarítmica, ¿qué número está justo en el medio entre ${a} y ${b}?`, r: Math.sqrt(a * b),
          pistas: ['Avanzar la mitad multiplica dos veces por el mismo número.', `¿Qué factor, aplicado dos veces, lleva de ${a} a ${b}?`], err: errs(Math.sqrt(a * b), [(a + b) / 2, 'Ese es el medio en una escala común.'], [Math.sqrt(b / a), `Ese es el factor. Falta aplicarlo a ${a}.`]), por: `{${a} · ${Math.sqrt(b / a)} = ${Math.sqrt(a * b)}} y {${Math.sqrt(a * b)} · ${Math.sqrt(b / a)} = ${b}}.` }) },
        { tipo: 'op', ini: [0], rnd: null, make: () => ({ q: 'En una escala logarítmica de base 10, ¿qué distancia es mayor?', ok: 2, ops: ['De 1 a 10', 'De 900 a 1.000', 'De 5 a 100'], pistas: ['No restes: dividí el mayor por el menor.', 'El cociente más grande da la distancia más larga.'], err: [[0, 'Multiplica por 10. Hay otra que multiplica por más.'], [1, 'Multiplica apenas por 1,1: es muy corta.']], por: 'De 5 a 100 se multiplica por 20.' }) },
        { tipo: 'txt', q: '¿Para qué sirve una escala logarítmica si hay que ubicar 2, 300 y 1.000.000 en la misma recta?', modelo: 'En una escala común, el 2 y el 300 quedarían pegados al 0. En una logarítmica van en 0,3, 2,5 y 6, así que se distinguen. Sirve para comparar cantidades de tamaños muy distintos.', mirar: ['Dice qué pasa en una escala común.', 'Usa los logaritmos para ubicarlos.'] }
      ]
    },
    {
      id: 'inecuaciones', t: 'Inecuaciones exponenciales y logarítmicas', sec: 'Subsección 4.3', pag: '44 y 45', antes: ['exponente', 'adentro'],
      meta: 'Encontrar todos los valores que cumplen una desigualdad con la incógnita en el exponente o dentro de un logaritmo.',
      esencial: [
        ['El logaritmo decimal es creciente: conserva el orden.', 'Se puede aplicar a los dos miembros si son positivos.'],
        ['Si la base es mayor que 1, su logaritmo es positivo.', 'Al dividir por él, el sentido no cambia.'],
        ['Si la base está entre 0 y 1, su logaritmo es negativo.', 'Al dividir por él, el sentido se da vuelta.'],
        ['En una con logaritmos hay dos condiciones.', 'La desigualdad y el dominio: lo de adentro tiene que ser positivo.']
      ],
      fig: () => graf({ x: [0, 9], y: [0, 1, 0.2], fun: [[t => .7 ** t]], segs: [[0, .2, 9, .2], [4.51, 0, 4.51, .2]], pts: [[4.51, .2, 'corte en 4,5', 8, -8]], alto: 180, rot: 'La curva 0,7 elevado a x decrece y corta a la altura 0,2 en 4,5. Desde ahí queda por debajo' }),
      ejemplo: {
        t: '¿Para qué {x} vale {0,7^x < 0,2}?',
        pasos: [['{log 0,7^x < log 0,2}', 'El logaritmo conserva el orden.'], ['{x · log 0,7 < log 0,2}', 'Logaritmo de una potencia.'], ['{x > [log 0,2/log 0,7]}', '{log 0,7} es negativo: el sentido se da vuelta.'], ['{x > 4,51}', 'Redondeado. En 5 vale 0,168; en 4, 0,240.']]
      },
      cuidado: 'Controlá con un número. Si {x = 10}, {0,7^10} es casi 0: cumple. La solución tiene que incluir los números grandes.',
      videos: [['sentido-que-se-da-vuelta', '¿Cuándo baja de un décimo?']],
      ej: [
        { tipo: 'op', ini: [0.6, 0.3], rnd: () => [elegir(.4, .5, .6, .9, 1.2, 1.5, 2, 3), elegir(.1, .2, .3)], make: (b, c) => { const v = b > 1 ? n(c * 100) : n(c), ok = b > 1 ? 0 : 1; return {
          q: `En {${n(b)}^x < ${v}}, después de tomar logaritmos queda {x · log ${n(b)} < log ${v}}. Al dividir por {log ${n(b)}}, ¿qué pasa con el sentido?`, ok, ops: ['Sigue igual', 'Se da vuelta', 'Pasa a ser un igual'], pistas: [`¿{log ${n(b)}} es positivo o negativo?`, `¿${n(b)} es mayor o menor que 1?`], err: [[1 - ok, `${n(b)} es ${b > 1 ? 'mayor' : 'menor'} que 1: su logaritmo es ${b > 1 ? 'positivo' : 'negativo'}.`], [2, 'Sigue siendo una desigualdad: se buscan muchos valores.']], por: `{log ${n(b)}} es ${b > 1 ? 'positivo: el sentido se conserva' : 'negativo: el sentido se da vuelta'}.` }; } },
        { tipo: 'num', ini: [0.9, 0.5], rnd: () => { let b, c; do { b = elegir(.5, .6, .75, .85, .9, .95); c = elegir(.5, .3, .25, .15, .05); } while (Math.log(c) / Math.log(b) % 1 < .04 || Math.log(c) / Math.log(b) % 1 > .96); return [b, c]; }, make: (b, c) => { const v = Math.log(c) / Math.log(b), r = Math.ceil(v); return {
          q: `Cada lavado deja ${n(b)} de la mancha que había. ¿Cuántos lavados hacen falta para que quede menos de ${n(c)}?`, r, pistas: [`Resolvé {${n(b)}^x < ${n(c)}}.`, `El corte está en {[log ${n(c)}/log ${n(b)}]}. ¿Qué entero sirve?`], err: errs(r, [r - 1, `Con ${r - 1} todavía queda ${n(red(b ** (r - 1), 3))}.`], [red(v, 1), 'Los lavados son enteros. Buscá el primero que cumple.']), por: `{x > ${n(red(v, 2))}}: el primer entero es ${r}.` }; } },
        { tipo: 'num', ini: [2, 5, 4], rnd: () => { let l; do l = [elegir(2, 3), azar(2, 9), azar(2, 5)]; while ((l[0] === 2 && l[2] === 4 && l[1] === 3) || (l[0] === 3 && l[2] > 3)); return l; }, make: (b, a, k) => ({
          q: `La solución de {log_${b}(x − ${a}) < ${k}} es un intervalo. ¿Cuáles son sus extremos?`, r: [a, a + b ** k], rot: ['Desde', 'Hasta'], pistas: ['¿Qué tiene que cumplir lo de adentro del logaritmo?', `Además, {x − ${a} < ${b}^${k}}.`], err: [[[0, a + b ** k], `Lo de adentro es {x − ${a}}: tiene que ser positivo.`], [[a, b ** k], `Falta sumar ${a}.`]], por: `{x − ${a} > 0} y {x − ${a} < ${b ** k}}: entre ${a} y ${a + b ** k}.` }) },
        { tipo: 'num', ini: [500, 5, 1200], rnd: () => { let l; do l = [azar(2, 9) * 100, elegir(5, 8, 10, 20), azar(10, 30) * 100]; while (Math.log(l[2] / l[0]) / Math.log(1 + l[1] / 100) % 1 < .04 || Math.log(l[2] / l[0]) / Math.log(1 + l[1] / 100) % 1 > .96); return l; }, make: (C, i, M) => { const b = 1 + i / 100, v = Math.log(M / C) / Math.log(b), r = Math.ceil(v); return {
          q: `Una página tiene ${C} lectores y crece un ${i} % por semana. ¿Después de cuántas semanas enteras pasa de ${n(M)}?`, r, pistas: [`Resolvé {${C} · ${n(b)}^x > ${n(M)}}.`, `Dividí por ${C} antes de tomar logaritmos.`], err: errs(r, [r - 1, 'Con una semana menos no llega.'], [Math.ceil((M - C) / (C * i / 100)), 'Eso sería sumando siempre lo mismo. Acá crece por multiplicación.']), por: `{x > [log ${n(red(M / C, 3))}/log ${n(b)}] ≈ ${n(red(v, 2))}}. La primera es ${r}.` }; } },
        { tipo: 'txt', q: 'Alguien resuelve {0,5^x > 8} y contesta {x > −3}. Probá con {x = 0}. ¿Qué pasó?', modelo: 'Con 0 da 1, que no es mayor que 8. El corte está bien, porque 0,5 a la −3 es 8, pero el sentido está al revés: el logaritmo de 0,5 es negativo y al dividir se da vuelta. La solución es x < −3.', mirar: ['Controla con un número.', 'Dice que el logaritmo de 0,5 es negativo.'] }
      ]
    }
  ],

  diag: [
    { t: 'definicion', q: '¿Cuánto es {log_4 64}?', ok: 1, ops: ['16', '3', '60'], err: { 0: 'Dividiste 64 por 4. Se busca un exponente.', 2: 'Restaste. Se busca a qué exponente elevar 4.' } },
    { t: 'definicion', q: '¿Entre qué enteros está {log 350}?', ok: 2, ops: ['3 y 4', '34 y 36', '2 y 3'], err: { 0: '{10^3 = 1.000} ya se pasa de 350.', 1: 'Dividiste por 10. La base es 10 y se busca el exponente.' } },
    { t: 'propiedades', q: '¿Qué es igual a {log 3 + log 5}?', ok: 0, ops: ['{log 15}', '{log 8}', '{log 3 · log 5}'], err: { 1: 'La suma de logaritmos corresponde al producto.', 2: 'Se multiplican los números, no los logaritmos.' } },
    { t: 'propiedades', q: '¿Cómo se calcula {log_6 20} con la tecla log?', ok: 2, ops: ['{log 20 − log 6}', '{log [20/6]}', '{[log 20/log 6]}'], err: { 0: 'Eso da el logaritmo decimal de {[20/6]}.', 1: 'Se dividen los logaritmos, no los números.' } },
    { t: 'funcion', q: '¿Cuál es el dominio de {y = log_2 (x − 8)}?', ok: 1, ops: ['Todos los reales', '{x > 8}', '{x > 0}'], err: { 0: 'Lo de adentro no puede ser 0 ni negativo.', 2: 'Con {x = 3} quedaría {log_2 (−5)}.' } },
    { t: 'funcion', q: 'El gráfico de {y = 4^x} pasa por (2; 16). ¿Qué punto está en el de {y = log_4 x}?', ok: 0, ops: ['(16; 2)', '(2; −16)', '(−2; 16)'], err: { 1: 'La inversa intercambia las coordenadas, no cambia signos.', 2: 'La inversa intercambia las coordenadas, no cambia signos.' } },
    { t: 'exponente', q: 'Resolvé {2^{x − 3} = 16}.', ok: 2, ops: ['4', '11', '7'], err: { 0: 'Ese es el exponente entero: {x − 3 = 4}.', 1: '16 es {2^4}, no {2 · 8}.' } },
    { t: 'exponente', q: '¿Cuál es la solución de {5 · 3^x = 40}?', ok: 1, ops: ['{[log 40/log 15]}', '{[log 8/log 3]}', '{[8/3]}'], err: { 0: 'El exponente es solo del 3: no se puede multiplicar por 5 primero.', 2: 'Falta tomar logaritmos.' } },
    { t: 'adentro', q: 'Resolvé {log_2 (x + 1) = 5}.', ok: 0, ops: ['31', '9', '4'], err: { 1: '{2^5} es 32, no 10.', 2: 'Falta usar la base 2.' } },
    { t: 'adentro', q: 'En {log x + log (x − 3) = 1} las candidatas son 5 y −2. ¿Cuál es la solución?', ok: 2, ops: ['5 y −2', '−2', '5'], err: { 0: 'Con −2 los logaritmos no existen.', 1: 'Con −2 los logaritmos no existen.' } },
    { t: 'escalas', q: 'El pH baja de 8 a 6. ¿Qué pasa con la concentración de iones hidrógeno?', ok: 1, ops: ['Baja 2 unidades', 'Se multiplica por 100', 'Se multiplica por 2'], err: { 0: 'Al bajar el pH, la concentración sube.', 2: 'Cada unidad multiplica por 10.' } },
    { t: 'escalas', q: 'En una escala logarítmica, ¿qué número está en el medio entre 10 y 1.000?', ok: 0, ops: ['100', '505', '500'], err: { 1: 'Ese es el promedio: vale en una escala común.', 2: 'Avanzar la mitad multiplica dos veces por el mismo número.' } },
    { t: 'inecuaciones', q: '¿Para qué {x} vale {0,5^x < 0,25}?', ok: 2, ops: ['{x < 2}', '{x = 2}', '{x > 2}'], err: { 0: 'Con 1 da 0,5, que no es menor que 0,25. La función decrece.', 1: 'En 2 da justo 0,25. Se piden los que dan menos.' } },
    { t: 'inecuaciones', q: 'En {log_2(x − 7) < 3}, además de {x < 15}, ¿qué hay que pedir?', ok: 0, ops: ['{x > 7}', '{x > 0}', 'Nada más'], err: { 1: 'Lo que tiene que ser positivo es lo de adentro, {x − 7}.', 2: 'Con {x = 1} lo de adentro es −6, y ese logaritmo no existe.' } }
  ],

  examen: [
    { temas: ['definicion'], q: ['', ['Calculá {log_3 81}, {log_5 [1/25]} y {log_8 4}.', '¿Entre qué enteros está {log_2 100}?', '¿Existe {log_2 (−4)}? ¿Por qué?']],
      res: ['<b>a)</b> 4, −2 y {[2/3]}, porque {8^{[2/3]} = 4}.', '<b>b)</b> Entre 6 y 7: {2^6 = 64} y {2^7 = 128}.', '<b>c)</b> No. Ninguna potencia de 2 da un negativo.'], si: 'Justifica cada valor con una potencia.', no: 'Dividir el número por la base.' },
    { temas: ['propiedades'], q: ['Usá {log 2} ≈ 0,301 y {log 5} ≈ 0,699.', ['Calculá {log 40}.', 'Calculá {log 2,5}.', 'Calculá {log_2 5} con dos decimales.']],
      res: ['<b>a)</b> {40 = 2^3 · 5}: 0,903 + 0,699 = 1,602.', '<b>b)</b> {log 5 − log 2}: 0,699 − 0,301 = 0,398.', '<b>c)</b> {[log 5/log 2]} ≈ 2,32.'], si: 'Escribe la propiedad que usa.', no: 'Separar {log 40} como {log 20 + log 20}.' },
    { temas: ['funcion'], q: ['La función es {f(x) = log_2 (x + 3)}.', ['Da el dominio y la asíntota.', 'Encontrá el cero.', '¿Dónde es negativa?', '¿Cuánto vale {f(5)}?']],
      res: ['<b>a)</b> Dominio ({−3; +∞}); asíntota {x = −3}.', '<b>b)</b> {x + 3 = 1}: {x = −2}.', '<b>c)</b> Entre −3 y −2.', '<b>d)</b> {log_2 8 = 3}.'], si: 'Tiene en cuenta el dominio al decir dónde es negativa.', no: 'Decir que es negativa para todo {x < −2}.' },
    { temas: ['exponente'], q: ['Una inversión de $300.000 rinde 4 % por mes.', ['Escribí cuánto hay después de {n} meses.', '¿Cuándo llega a $450.000?', '¿Cuánto tardaría en llegar al triple? ¿Depende de lo que se invirtió?']],
      res: ['<b>a)</b> {300.000 · 1,04^n}.', '<b>b)</b> {1,04^n = 1,5}: {n = [log 1,5/log 1,04]} ≈ 10,3. Si se paga a fin de mes, a los 11 meses.', '<b>c)</b> {[log 3/log 1,04]} ≈ 28,01: a los 29 meses. No depende: la cantidad inicial se simplifica.'], si: 'Divide por el capital antes de tomar logaritmos.', no: 'Resolver {0,04 · n = 0,5}.' },
    { temas: ['adentro'], q: ['', ['Resolvé {log_5 (2x − 3) = 2}.', 'Resolvé {log_2 x + log_2 (x + 4) = 5}. Anotá el dominio.']],
      res: ['<b>a)</b> {2x − 3 = 25}: {x = 14}.', '<b>b)</b> Dominio {x > 0}. {x(x + 4) = 32}, o sea {x^2 + 4x − 32 = 0}: 4 o −8. Solo 4 está en el dominio.'], si: 'Descarta −8 y dice por qué.', no: 'Dejar las dos candidatas.' },
    { temas: ['escalas'], q: ['El vinagre tiene pH 2,5 y el agua de mar, pH 8.', ['¿Cuál es la concentración de iones hidrógeno de cada uno?', '¿Cuántas veces mayor es la del vinagre?', 'Si una solución tiene 50 veces la concentración del agua de mar, ¿cuál es su pH?']],
      res: ['<b>a)</b> {10^{−2,5}} y {10^{−8}} moles por litro.', '<b>b)</b> {10^{5,5}} ≈ 316.000 veces.', '<b>c)</b> {8 − log 50} ≈ 6,3.'], si: 'Trabaja con exponentes.', no: 'Dividir 8 por 2,5.' }
  ]
});

CAPS[3].resumen = {
  definicion: [
    ['¿Qué pregunta un logaritmo?', 'A qué exponente hay que elevar la base para llegar al número.', '{log_5 125 = 3}, porque {5^3 = 125}.', '{log_a b = x} quiere decir {a^x = b}', 'La base es positiva y distinta de 1, y {b} es positivo.'],
    ['Cuando no da justo', 'Buscás dos potencias seguidas que encierren al número.', '{4^2 = 16} y {4^3 = 64}: {log_4 30} está entre 2 y 3.', '', 'Si no se escribe la base, es 10.']
  ],
  propiedades: [
    ['De un producto a una suma', 'Al multiplicar potencias se suman los exponentes, y un logaritmo es un exponente.', '{log_2 (8 · 4) = 3 + 2 = 5}', '{log_a (b · c) = log_a b + log_a c}', 'El logaritmo de una suma no se separa.'],
    ['De un cociente a una resta', 'Al dividir potencias se restan los exponentes.', '{log_2 [32/4] = 5 − 2 = 3}', '{log_a [b/c] = log_a b − log_a c}', ''],
    ['El exponente pasa a multiplicar', 'Elevar repite el factor, y el logaritmo se suma esa cantidad de veces.', '{log_2 8^2 = 2 · 3 = 6}', '{log_a b^r = r · log_a b}', ''],
    ['Cambiar de base', 'Con la tecla log se calcula cualquiera: el del número, dividido el de la base.', '{log_2 8 = [log 8/log 2] = 3}', '{log_a b = [log b/log a]}', 'Dividir logaritmos no es lo mismo que restarlos.']
  ],
  funcion: [
    ['La vuelta de la exponencial', 'Una recibe el exponente y da el resultado. La otra recibe el resultado y devuelve el exponente.', '(3; 8) está en {y = 2^x} y (8; 3), en {y = log_2 x}.', '{log_a (a^x) = x}', 'Los gráficos son simétricos respecto de la recta {y = x}.'],
    ['Dominio, asíntota y cero', 'Lo de adentro tiene que ser positivo. Si vale 1, el logaritmo vale 0.', 'En {log_3 (x + 4)}: dominio {x > −4}, asíntota {x = −4}, cero en −3.', '', 'El logaritmo puede dar negativo; lo de adentro, no.']
  ],
  exponente: [
    ['Con la misma base', 'Si las dos potencias tienen igual base, los exponentes son iguales.', '{3^{x − 1} = 3^4}: {x − 1 = 4} y {x = 5}.', '', ''],
    ['Con logaritmos', 'Dejás sola la potencia, tomás logaritmo en los dos miembros y despejás.', '{1,05^n = 1,5}: {n = [log 1,5/log 1,05]}, unos 8,3.', 'Si {a^x = b}, entonces {x = [log b/log a]}', 'Si {b} es 0 o negativo, no hay solución.']
  ],
  adentro: [
    ['Resolver y revisar', 'Anotás el dominio, juntás los logaritmos en uno, pasás a potencia, resolvés y descartás lo que no está en el dominio.', '{log_3 x + log_3 (x − 6) = 3} da {x(x − 6) = 27}: 9 o −3. Sirve el 9.', '', 'La candidata que sobra aparece al juntar: el producto de dos negativos es positivo.']
  ],
  escalas: [
    ['Distancias que multiplican', 'Avanzar lo mismo multiplica siempre por lo mismo.', 'De 1 a 10 hay la misma distancia que de 100 a 1.000: en las dos se multiplica por 10.', '', 'Cada número va en el lugar de su logaritmo.'],
    ['El pH', 'Es el exponente de la concentración, con el signo cambiado. Una unidad menos es 10 veces más.', 'Con {H = 10^{−3}}, el pH es 3. Con pH 1 hay 100 veces más iones.', '{pH = −log H}', 'Cuanto más bajo, más ácido.']
  ],
  inecuaciones: [
    ['La incógnita en el exponente', 'Se toman logaritmos. Si la base es menor que 1, al dividir se da vuelta el sentido.', '{0,7^x < 0,2} da {x > 4,51}.', '', 'Controlá con un número grande.'],
    ['Dentro de un logaritmo', 'Son dos condiciones: la desigualdad y que lo de adentro sea positivo.', '{x − 7 < 8} y {x − 7 > 0}: entre 7 y 15.', '', '']
  ]
};
CAPS[3].figs = { funcion: 0, escalas: 0, inecuaciones: 0 };
}
mover(3, 'funcion', 'cruce', 'Mover el cruce');
