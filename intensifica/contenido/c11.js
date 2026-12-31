// Capítulo 11. No editar acá: se arma con fuentes/armar.sh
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
// Fila de puntos y barras: '**|*|**'
const fila = (t, y = 22) => [...t].map((c, i) => c === '*' ? C(20 + i * 26, y, 7, 'n') : L(20 + i * 26, y - 14, 20 + i * 26, y + 14, 'gr')).join('');
CAPS[11] = conMat({
  num: 11, titulo: 'Combinatoria: conteo con repetición', corto: 'combinatoria',
  mapa: [['listas'], ['almenos', 'subconjuntos', 'barras'], ['minimos'], ['elegir']],
  fuera: 'Quedan afuera las regiones del círculo (sección 5, páginas 153 y 154): si entran, estudialas del libro.',
  previo: 'Este capítulo usa el principio multiplicativo y el número combinatorio, de Matemática 2 y 3.',
  pregunta: '¿cuántas docenas distintas de facturas se pueden armar?',

  temas: [
    {
      id: 'listas', t: 'Variaciones con repetición', sec: 'Sección 1', pag: '147', antes: [],
      meta: 'Decidir qué va en la base y qué en el exponente.',
      esencial: [
        ['Una lista tiene lugares. Cada lugar se llena con una opción.', 'Si las opciones se pueden repetir, son variaciones con repetición.'],
        ['Si se puede repetir, en cada lugar hay siempre {n} opciones.', 'Con {k} lugares, hay {n^k} listas.'],
        ['El exponente cuenta los lugares; la base, las opciones.', 'Primero preguntate cuántas decisiones se toman.'],
        ['Si un lugar tiene otra cantidad de opciones, multiplicá por esa.', 'Por ejemplo, si el primero no puede ser 0.']
      ],
      fig: () => { let s = ''; ['4', '4', '4'].forEach((t, i) => s += R(50 + i * 84, 14, 60, 40, 'cl') + T(80 + i * 84, 40, t, 'f') + T(80 + i * 84, 74, (i + 1) + '.ª letra') + (i < 2 ? T(122 + i * 84, 40, '·', 'f') : '')); return svg(330, 84, s, 'Tres lugares con 4 opciones en cada uno'); },
      ejemplo: {
        t: 'Con las letras A, E, L y S se arman claves de 3 letras. ¿Cuántas hay? ¿Cuántas sin letras repetidas?',
        pasos: [['3 lugares, 4 opciones', 'Se decide qué letra va en cada lugar.'], ['{4 · 4 · 4 = 4^3 = 64}', 'Se puede repetir: siempre hay 4.'], ['{4 · 3 · 2 = 24}', 'Sin repetir, cada letra usada se descarta.'], ['{64 − 24 = 40}', 'Las que tienen alguna letra repetida.']]
      },
      cuidado: 'No es lo mismo {4^3} que {3^4}. Cada lugar elige una letra; no es cada letra la que elige un lugar.',
      videos: [['que-lugar-elige', 'Cada lugar elige']],
      ej: [
        { tipo: 'num', ini: [5, 3], rnd: () => [azar(3, 9), azar(2, 4)], make: (a, k) => ({
          q: `Una clave tiene ${k} símbolos. Cada uno se elige entre ${a}, y se pueden repetir. ¿Cuántas claves hay?`, r: a ** k, pistas: ['¿Cuántas decisiones se toman? ¿Cuántas opciones hay en cada una?', `${Array(k).fill(a).join(' · ')}.`], err: errs(a ** k, [k ** a, 'Está al revés: el exponente cuenta los lugares.'], [a * k, 'Las opciones de cada lugar se multiplican entre sí.'], [Array(k).fill(0).reduce((x, _, i) => x * (a - i), 1), 'Eso es sin repetir.']), por: `{${a}^${k} = ${a ** k}}.` }) },
        { tipo: 'op', ini: [6, 4], rnd: () => { const a = azar(3, 8); let b = azar(3, 8); return [a, b === a ? a + 1 : b]; }, make: (c, h) => ({
          q: `Se reparten ${c} cartas distintas entre ${h} hermanos. Alguno puede no recibir ninguna. ¿Cuántos repartos hay?`, ok: 1, ops: [`{${c}^${h}}`, `{${h}^${c}}`, `{${c} · ${h}}`], pistas: ['¿Quién elige: cada carta o cada hermano?', 'Cada carta va a un solo hermano. ¿Cuántas opciones tiene?'], err: [[0, 'Así cada hermano elegiría una sola carta, y podrían elegir la misma.'], [2, 'Las opciones de cada carta se multiplican entre sí.']], por: `Cada una de las ${c} cartas tiene ${h} opciones.` }) },
        { tipo: 'num', ini: [3], rnd: () => [elegir(2, 3, 4)], make: k => ({
          q: `¿Cuántos números de ${k} cifras hay? El primero no puede ser 0.`, r: 9 * 10 ** (k - 1), pistas: ['¿Cuántas opciones tiene la primera cifra? ¿Y las demás?', `${['9', ...Array(k - 1).fill('10')].join(' · ')}.`], err: errs(9 * 10 ** (k - 1), [10 ** k, 'La primera cifra no puede ser 0.'], [9 ** k, 'Las otras cifras sí pueden ser 0.']), por: 'La primera tiene 9 opciones y las demás, 10.' }) },
        { tipo: 'num', ini: [2, 100], rnd: () => elegir([2, 100, 7], [3, 50, 4], [3, 200, 5], [2, 30, 5], [4, 60, 3], [5, 100, 3], [2, 1000, 10]).slice(0, 2), make: (a, N) => { const k = Math.ceil(Math.log(N) / Math.log(a) - 1e-9); return {
          q: `Con ${a} colores se pintan tiras de casilleros. ¿Cuántos casilleros hacen falta, como mínimo, para tener ${n(N)} tiras distintas o más?`, r: k, pistas: ['Cada casillero agrega un factor.', `Buscá la primera potencia de ${a} que llega a ${n(N)}.`], err: errs(k, [k - 1, `{${a}^${k - 1} = ${a ** (k - 1)}}: no alcanza.`], [k + 1, 'Alcanza con uno menos.'], [N / a, 'Las tiras crecen multiplicando.']), por: `{${a}^${k - 1} = ${a ** (k - 1)}} no alcanza y {${a}^${k} = ${a ** k}} sí.` }; } },
        { tipo: 'txt', q: 'Una prueba tiene 4 preguntas con 3 opciones cada una. ¿Son {4^3} o {3^4} maneras de contestarla? Explicá.', modelo: 'Son 3⁴ = 81. Se toman 4 decisiones, una por pregunta, y en cada una hay 3 opciones: 3 · 3 · 3 · 3. El exponente cuenta las preguntas.', mirar: ['Dice cuántas decisiones hay.', 'Dice cuántas opciones hay en cada una.'] }
      ]
    },
    {
      id: 'almenos', t: 'Conteo por el complemento', sec: 'Sección 1.1', pag: '148', antes: ['listas'],
      meta: 'Contar lo que no sirve y restar.',
      esencial: [
        ['"Al menos uno" quiere decir uno o más.', ''],
        ['Lo contrario es "ninguno".', 'Es el complemento: un solo caso, mucho más fácil de contar.'],
        ['Con al menos uno = todas − las que no tienen ninguno.', ''],
        ['"Exactamente uno" es otra cosa.', 'No incluye las que tienen dos o más.']
      ],
      fig: () => svg(340, 92, R(14, 20, 200, 50) + R(214, 20, 112, 50, 'cl') + T(114, 42, 'sin ninguna A') + T(114, 60, '27', 'f') + T(270, 42, 'con alguna A') + T(270, 60, '37', 'f') + T(170, 88, '64 claves'), 'Las 64 claves separadas en 27 sin ninguna A y 37 con al menos una'),
      ejemplo: {
        t: 'De las claves de 3 letras con A, E, L y S, ¿cuántas tienen al menos una A?',
        pasos: [['{4^3 = 64}', 'Todas.'], ['{3^3 = 27}', 'Sin ninguna A: quedan 3 opciones por lugar.'], ['{64 − 27 = 37}', 'Con al menos una A.']]
      },
      cuidado: 'Elegir primero dónde va una A y llenar el resto con cualquier letra cuenta algunas claves más de una vez.',
      videos: [['contar-lo-contrario', 'Contar lo contrario']],
      ej: [
        { tipo: 'op', ini: [4], rnd: () => [azar(3, 8)], make: k => ({
          q: `Se tira una moneda ${k} veces. ¿Qué es lo contrario de "sale al menos una cara"?`, ok: 2, ops: ['Sale exactamente una cara', 'Sale al menos una ceca', 'No sale ninguna cara'], pistas: ['¿Qué tiene que pasar para que no se cumpla?', '"Al menos una" es una, dos, tres o más.'], err: [[0, 'Con exactamente una cara, se cumple "al menos una".'], [1, 'Pueden salir caras y cecas: se cumplirían las dos.']], por: `Lo contrario es que salgan ${k} cecas.` }) },
        { tipo: 'num', ini: [5, 3], rnd: () => [azar(3, 7), azar(2, 4)], make: (a, k) => ({
          q: `Con ${a} letras, una de ellas la M, se arman claves de ${k} letras que se pueden repetir. ¿Cuántas tienen al menos una M?`, r: a ** k - (a - 1) ** k, pistas: ['Contá las que no tienen ninguna M.', `Son {${a}^${k} − ${a - 1}^${k}}.`], err: errs(a ** k - (a - 1) ** k, [(a - 1) ** k, 'Esas son las que no tienen M.'], [a ** k, 'Esas son todas.'], [k * a ** (k - 1), 'Así contás más de una vez las que tienen varias M.'], [k * (a - 1) ** (k - 1), 'Esas tienen exactamente una M.']), por: `{${a ** k} − ${(a - 1) ** k} = ${a ** k - (a - 1) ** k}}.` }) },
        { tipo: 'num', ini: [3], rnd: () => [elegir(2, 3, 4, 5)], make: k => ({
          q: `Se tira un dado ${k} veces y se anotan los números en orden. ¿En cuántas listas sale al menos un 1?`, r: 6 ** k - 5 ** k, pistas: [`En total hay {6^${k} = ${6 ** k}} listas.`, '¿Cuántas opciones hay en cada tiro si no sale ningún 1?'], err: errs(6 ** k - 5 ** k, [5 ** k, 'Esas son las que no tienen ningún 1.'], [6 ** k, 'Esas son todas.'], [6 ** (k - 1), 'Eso cuenta las que tienen el 1 en un lugar fijo.']), por: `{${6 ** k} − ${5 ** k} = ${6 ** k - 5 ** k}}.` }) },
        { tipo: 'num', ini: [5, 4, 3], rnd: () => { const v = azar(3, 6), m = azar(3, 6); return [v, m, 3]; }, make: (v, m, k) => ({
          q: `De un grupo de ${v} docentes y ${m} estudiantes se elige una comisión de ${k}. ¿En cuántas hay al menos un docente?`, r: comb(v + m, k) - comb(m, k), pistas: ['No importa el orden y nadie se repite: es un número combinatorio.', `Todas son {(${v + m}|${k}) = ${comb(v + m, k)}}. ¿Cuántas tienen solo estudiantes?`], err: errs(comb(v + m, k) - comb(m, k), [comb(m, k), 'Esas son las que no tienen docentes.'], [v * comb(v + m - 1, k - 1), 'Así contás más de una vez las que tienen varios docentes.'], [v * comb(m, k - 1), 'Esas tienen exactamente uno.']), por: `{${comb(v + m, k)} − ${comb(m, k)} = ${comb(v + m, k) - comb(m, k)}}.` }) },
        { tipo: 'txt', q: '¿Por qué conviene contar "ninguno" cuando se pide "al menos uno"?', modelo: 'Porque "al menos uno" junta varios casos: uno, dos, tres… Habría que contar cada uno y sumarlos. "Ninguno" es un solo caso. Al total se le resta ese y queda lo que se pide.', mirar: ['Dice que "al menos uno" son varios casos.', 'Explica la resta.'] }
      ]
    },
    {
      id: 'subconjuntos', t: 'Va o no va', sec: 'Sección 1.2', pag: '148 y 149', antes: ['listas'],
      meta: 'Contar todos los subconjuntos.',
      esencial: [
        ['Cada elemento es una pregunta con dos respuestas: va o no va.', ''],
        ['Con {n} elementos hay {2^n} subconjuntos.', 'Cuentan el vacío y el que tiene todos.'],
        ['Con cada elemento nuevo, la cantidad se duplica.', 'Cada subconjunto anterior da dos: sin él y con él.'],
        ['También se cuentan por cantidad de elementos.', 'Son los números de la fila {n} del triángulo de Pascal, que suman {2^n}.']
      ],
      fig: () => tabla(['Elementos', 0, 1, 2, 3, 4].map(String), [['Subconjuntos', 1, 4, 6, 4, 1].map(String)]),
      ejemplo: {
        t: 'Una ensalada puede llevar tomate, zanahoria, huevo y palta, en cualquier combinación. ¿Cuántas ensaladas hay?',
        pasos: [['{2 · 2 · 2 · 2 = 2^4 = 16}', 'Cada ingrediente va o no va.'], ['{1 + 4 + 6 + 4 + 1 = 16}', 'Según lleven 0, 1, 2, 3 o 4.'], ['{16 − 1 = 15}', 'Si tiene que llevar al menos uno, se descarta la vacía.'], ['{6 + 4 + 1 = 11}', 'Las que llevan dos o más.']]
      },
      cuidado: 'No son {4^2}. La base es 2, porque cada ingrediente tiene dos respuestas.',
      videos: [['va-o-no-va', 'Va o no va']],
      ej: [
        { tipo: 'num', ini: [6], rnd: () => [azar(3, 10)], make: n0 => ({
          q: `Una app tiene ${n0} avisos y cada uno se puede activar o no. ¿Cuántas configuraciones hay?`, r: 2 ** n0, pistas: ['¿Cuántas respuestas tiene cada aviso?', `Se multiplica 2 por sí mismo, ${n0} veces.`], err: errs(2 ** n0, [n0 * n0, 'La base es 2: activado o no.'], [2 * n0, 'Las respuestas se multiplican entre sí.']), por: `{2^${n0} = ${2 ** n0}}.` }) },
        { tipo: 'num', ini: [7], rnd: () => [azar(4, 9)], make: n0 => ({
          q: `¿Cuántos subconjuntos con dos elementos o más tiene un conjunto de ${n0}?`, r: 2 ** n0 - n0 - 1, pistas: ['Contá todos y descartá los que no sirven.', `Hay uno vacío y ${n0} de un solo elemento.`], err: errs(2 ** n0 - n0 - 1, [2 ** n0 - 1, 'Falta descartar los de un solo elemento.'], [2 ** n0 - n0, 'Falta descartar el vacío.'], [comb(n0, 2), 'Esos tienen exactamente dos.']), por: `{${2 ** n0} − 1 − ${n0} = ${2 ** n0 - n0 - 1}}.` }) },
        { tipo: 'num', ini: [128], rnd: () => [2 ** azar(4, 10)], make: N => ({
          q: `Un conjunto tiene ${n(N)} subconjuntos. ¿Cuántos elementos tiene?`, r: Math.log2(N), pistas: ['¿Qué potencia de 2 es ese número?', 'Dividí por 2 hasta llegar a 1 y contá los pasos.'], err: errs(Math.log2(N), [N / 2, 'Es un exponente de 2, no la mitad.'], [Math.log2(N) - 1, 'Falta un factor 2.']), por: `{2^${Math.log2(N)} = ${N}}.` }) },
        { tipo: 'num', ini: [5], rnd: () => [azar(3, 8)], make: n0 => ({
          q: `¿Cuánto suman los números de la fila ${n0} del triángulo de Pascal? La primera es la fila 0.`, r: 2 ** n0, pistas: [`Cuentan los subconjuntos de un conjunto de ${n0} elementos.`, '¿Cuántos son en total?'], err: errs(2 ** n0, [2 ** (n0 - 1), 'Esa es la suma de la fila anterior.'], [2 * n0, 'Es una potencia de 2.']), por: `{2^${n0} = ${2 ** n0}}.` }) },
        { tipo: 'txt', q: 'Un conjunto de 5 elementos tiene 32 subconjuntos. ¿Por qué al agregar un elemento tiene 64?', modelo: 'Porque cada uno de los 32 anteriores da dos: uno igual, sin el nuevo, y otro con el nuevo agregado. Se duplica la cantidad: 32 · 2 = 64.', mirar: ['Explica por qué se duplica.'] }
      ]
    },
    {
      id: 'barras', t: 'Puntos y barras', sec: 'Sección 2', pag: '149 a 151', antes: ['listas'],
      meta: 'Contar grupos cuando se puede repetir y no importa el orden.',
      esencial: [
        ['Lo que distingue un grupo de otro es cuántos hay de cada tipo.', ''],
        ['Un punto por cada elemento. Barras para separar los tipos.', 'Con {n} tipos hacen falta {n − 1} barras.'],
        ['Cada grupo es una fila, y cada fila es un grupo.', ''],
        ['Contar es elegir los lugares de las barras.', '{(k + n − 1|n − 1)}, con {k} puntos.'],
        ['{(a|2) = [a · (a − 1)/2]} y {(a|3) = [a · (a − 1) · (a − 2)/6]}', 'Las dos cuentas más usadas.']
      ],
      fig: () => svg(200, 44, fila('***||*'), 'Tres puntos, barra, barra, un punto: 3 del primer tipo, 0 del segundo y 1 del tercero'),
      ejemplo: {
        t: 'Un paquete lleva 4 galletitas y hay 3 sabores. ¿Cuántos paquetes distintos hay?',
        pasos: [['4 puntos y 2 barras', 'Un punto por galletita. Dos barras separan 3 sabores.'], ['fila de 6 lugares', 'En el dibujo: 3 del primero, 0 del segundo y 1 del tercero.'], ['{(6|2) = [6 · 5/2] = 15}', 'Elegimos los lugares de las barras.']]
      },
      cuidado: 'No son {3^4}: así contarías muchas veces el mismo paquete, porque el orden no importa.',
      videos: [['puntos-y-barras', 'Puntos y barras']],
      ej: [
        { tipo: 'num', ini: [4], rnd: () => [azar(3, 8)], make: t => ({
          q: `Vas a separar ${t} tipos con barras. ¿Cuántas barras hacen falta?`, r: t - 1, pistas: ['¿Cuántas barras separan 2 tipos?', 'Las barras van entre un tipo y el siguiente.'], err: errs(t - 1, [t, 'No hace falta una después del último.'], [t + 1, 'No van barras en los extremos.']), por: `Entre ${t} tipos hay ${t - 1} separaciones.` }) },
        { tipo: 'op', ini: [2, 0, 3], rnd: () => { const a = azar(1, 4), b = azar(0, 2), c = azar(1, 4); return [a, b, c === a ? c + 1 : c]; }, make: (a, b, c) => { const d = z => svg(20 + 26 * (z.length + 0.4), 44, fila(z), 'Fila de puntos y barras'), f = (x, y, z) => '*'.repeat(x) + '|' + '*'.repeat(y) + '|' + '*'.repeat(z); return {
          q: `Una fila de puntos y barras es: ${d(f(a, b, c))} ¿Qué cantidades representa?`, ok: 1, ops: [`${c}, ${b} y ${a}`, `${a}, ${b} y ${c}`, `${a} y ${c}, nada más`], pistas: ['Contá los puntos antes de la primera barra.', 'Entre dos barras puede no haber puntos.'], err: [[0, 'Se lee de izquierda a derecha.'], [2, 'Dos barras separan tres tipos.']], por: `${a} antes, ${b} en el medio y ${c} después.` }; } },
        { tipo: 'num', ini: [7, 3], rnd: () => [azar(3, 12), 3], make: (k, t) => ({
          q: `Una bandeja lleva ${k} sándwiches y hay ${t} clases. Se pueden repetir. ¿Cuántas bandejas distintas hay?`, r: comb(k + t - 1, t - 1), pistas: [`Dibujá ${k} puntos y ${t - 1} barras.`, `{(${k + t - 1}|${t - 1})}.`], err: errs(comb(k + t - 1, t - 1), [t ** k, 'El orden no importa: así contás la misma bandeja muchas veces.'], [comb(k + t, t), `Son ${t - 1} barras, no ${t}.`], [comb(k, t - 1), `La fila tiene ${k + t - 1} lugares.`]), por: `{(${k + t - 1}|${t - 1}) = [${k + t - 1} · ${k + t - 2}/2] = ${comb(k + t - 1, t - 1)}}.` }) },
        { tipo: 'num', ini: [5, 4], rnd: () => [azar(3, 9), 4], make: (k, t) => ({
          q: `Se reparten ${k} fichas iguales entre ${t} jugadores. Alguno puede no recibir. ¿De cuántas maneras?`, r: comb(k + 3, 3), pistas: [`Son ${k} puntos y 3 barras.`, `{(${k + 3}|3) = [${k + 3} · ${k + 2} · ${k + 1}/6]}.`], err: errs(comb(k + 3, 3), [t ** k, 'Las fichas son iguales: importa cuántas recibe cada uno, no cuáles.'], [comb(k + 4, 4), 'Con 4 jugadores van 3 barras.']), por: `{(${k + 3}|3) = ${comb(k + 3, 3)}}.` }) },
        { tipo: 'txt', q: '¿Por qué 6 caramelos iguales y 6 caramelos distintos no se reparten de la misma cantidad de maneras?', modelo: 'Con caramelos iguales solo importa cuántos recibe cada uno: se cuenta con puntos y barras. Con caramelos distintos también importa cuáles, así que cada caramelo elige a quién va, y hay muchas más maneras.', mirar: ['Distingue "cuántos" de "cuáles".'] }
      ]
    },
    {
      id: 'minimos', t: 'Repartos con un mínimo', sec: 'Sección 3', pag: '151 y 152', antes: ['barras'],
      meta: 'Contar soluciones enteras, con mínimos y sin ellos.',
      esencial: [
        ['{x + y + z = 7} con enteros mayores o iguales que 0 es un reparto.', '7 puntos en 3 zonas: 2 barras.'],
        ['El orden de las incógnitas importa.', '{x = 1} e {y = 2} no es lo mismo que {x = 2} e {y = 1}.'],
        ['Si hay mínimos, entregá primero lo obligatorio.', ''],
        ['Después repartí lo que queda, sin mínimos.', 'Las barras no cambian.']
      ],
      fig: () => { let s = T(8, 14, 'Primero, 2 para cada uno', 'f izq'); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) s += C(24 + i * 74 + j * 20, 36, 7, 'n'); s += T(8, 74, 'Después, los 3 que quedan', 'f izq') + `<g transform="translate(4 74)">${fila('**||*')}</g>`; return svg(300, 118, s, 'Seis puntos apartados, dos para cada uno, y los tres restantes repartidos con dos barras'); },
      ejemplo: {
        t: '¿De cuántas maneras se reparten 9 libros iguales entre 3 aulas, con al menos 2 para cada una?',
        pasos: [['{9 − 3 · 2 = 3}', 'Se entregan 2 a cada aula y quedan 3.'], ['3 puntos y 2 barras', 'Los 3 que quedan se reparten sin mínimo.'], ['{(5|2) = [5 · 4/2] = 10}', 'Hay 10 repartos.']]
      },
      cuidado: 'Al restar los mínimos cambian los puntos, no las barras. Siguen siendo 3 aulas.',
      videos: [['primero-lo-obligatorio', 'Primero, lo obligatorio']],
      ej: [
        { tipo: 'num', ini: [8], rnd: () => [azar(3, 13)], make: s => ({
          q: `¿Cuántas soluciones con enteros mayores o iguales que 0 tiene {x + y + z = ${s}}?`, r: comb(s + 2, 2), pistas: [`Repartí ${s} puntos en 3 zonas.`, `Una fila de ${s + 2} lugares con 2 barras.`], err: errs(comb(s + 2, 2), [comb(s + 3, 3), 'Para 3 incógnitas van 2 barras.'], [comb(s, 2), `La fila tiene ${s + 2} lugares: también cuentan las barras.`], [3 ** s, 'Los puntos son iguales entre sí.']), por: `{(${s + 2}|2) = ${comb(s + 2, 2)}}.` }) },
        { tipo: 'num', ini: [13, 3, 2], rnd: () => { const t = 3, mn = azar(1, 3); return [t * mn + azar(2, 8), t, mn]; }, make: (N, t, mn) => { const q = N - t * mn; return {
          q: `Se reparten ${N} entradas iguales entre ${t} cursos, con al menos ${mn} para cada uno. ¿De cuántas maneras?`, r: comb(q + 2, 2), pistas: ['Entregá primero lo obligatorio.', `Quedan ${q} entradas y 2 barras.`], err: errs(comb(q + 2, 2), [comb(N + 2, 2), 'Eso es sin mínimos.'], [comb(q, 2), `La fila tiene ${q + 2} lugares.`]), por: `{(${q + 2}|2) = ${comb(q + 2, 2)}}.` }; } },
        { tipo: 'num', ini: [11, 4, 1], rnd: () => { const a = azar(1, 5), b = azar(1, 4); return [a + b + azar(2, 7), a, b]; }, make: (N, a, b) => { const q = N - a - b; return {
          q: `¿Cuántas soluciones enteras tiene {x + y + z = ${N}} si {x} vale al menos ${a}, {y} al menos ${b} y {z} puede ser 0?`, r: comb(q + 2, 2), pistas: ['Restá los dos mínimos.', `Queda repartir ${q} entre las tres.`], err: errs(comb(q + 2, 2), [comb(N + 2, 2), 'Falta restar los mínimos.'], [comb(q + 1, 1), 'Siguen siendo 3 incógnitas: 2 barras.']), por: `{${N} − ${a} − ${b} = ${q}} y {(${q + 2}|2) = ${comb(q + 2, 2)}}.` }; } },
        { tipo: 'op', ini: [6], rnd: () => [azar(4, 12)], make: s => ({
          q: `¿Cuántas soluciones tiene {x + y = ${s}} con enteros mayores o iguales que 0?`, ok: 2, ops: [String(s), String(s / 2 + 1).replace('.', ','), String(s + 1)], pistas: ['Escribilas en orden, desde {x = 0}.', `{x} va de 0 a ${s}.`], err: [[0, 'También cuenta la que tiene {x = 0}.'], [1, 'El orden de las incógnitas importa: cambiar {x} por {y} da otra solución.']], por: `{x} puede ser 0, 1, 2… hasta ${s}.` }) },
        { tipo: 'txt', q: '¿Por qué al entregar primero lo obligatorio no se pierde ni se repite ningún reparto?', modelo: 'Porque en todos los repartos permitidos cada uno tiene su mínimo. Al sacarlo queda un reparto de lo que sobra, sin mínimo. Y al revés: a cualquier reparto del sobrante se le agrega el mínimo y da uno permitido. Van de a uno.', mirar: ['Dice que todos los repartos tienen el mínimo.', 'Explica el camino de vuelta.'] }
      ]
    },
    {
      id: 'elegir', t: 'Elección del método de conteo', sec: 'Sección 4', pag: '152 y 153', antes: ['minimos'],
      meta: 'Decidir qué cuenta corresponde a cada situación.',
      esencial: [
        ['Escribí dos resultados posibles antes de contar.', ''],
        ['¿Cambiar el orden da otro resultado?', ''],
        ['¿Se puede repetir?', ''],
        ['Las etapas se multiplican, si lo elegido en una no cambia cuántas opciones hay en la otra. Los casos separados se suman.', '"Al menos uno" se cuenta por lo contrario.']
      ],
      fig: () => tabla(['', 'Importa el orden', 'No importa'], [['No se repite', formulaM4('n · (n − 1) · …'), formulaM4('(n|k)')], ['Se repite', formulaM4('n^k'), formulaM4('(k + n − 1|n − 1)')]]),
      ejemplo: {
        t: 'Un equipo de 4 lleva 2 personas de Lengua, entre 5, y 2 de Ciencias, entre 7. ¿Cuántos equipos hay?',
        pasos: [['no importa el orden, no se repite', 'Un equipo es un grupo de personas distintas.'], ['{(5|2) = 10} y {(7|2) = 21}', 'Dos etapas: primero Lengua, después Ciencias.'], ['{10 · 21 = 210}', 'Las etapas se multiplican.']]
      },
      cuidado: 'Un podio y un equipo no son lo mismo. En el podio importa quién salió primero.',
      videos: [['dos-preguntas', 'Dos preguntas antes de contar']],
      ej: [
        { tipo: 'op', ini: [6, 3, 1], rnd: () => [azar(5, 9), 3, azar(0, 3)], make: (a, k, c) => ({
          q: [`De ${a} fotos se eligen ${k} para un sobre. ¿Cuántas elecciones hay?`, `${a} personas compiten y se entregan medallas de oro, plata y bronce. ¿Cuántos resultados hay?`, `Una clave tiene ${k} letras, elegidas entre ${a}, y se pueden repetir. ¿Cuántas hay?`, `Se compran ${k} alfajores y hay ${a} sabores. Se pueden repetir. ¿Cuántas compras distintas hay?`][c], ok: c, ops: [`{(${a}|${k})}`, `{${a} · ${a - 1} · ${a - 2}}`, `{${a}^${k}}`, `{(${k + a - 1}|${a - 1})}`], pistas: ['¿Cambiar el orden da otro resultado?', '¿Se puede repetir?'], err: [0, 1, 2, 3].filter(z => z !== c).map(z => [z, ['Eso es sin orden y sin repetir.', 'Eso es con orden y sin repetir.', 'Eso es con orden y repitiendo.', 'Eso es sin orden y repitiendo.'][z]]), por: ['No importa el orden y no se repite.', 'Importa el orden y nadie se repite.', 'Importa el orden y se puede repetir.', 'No importa el orden y se puede repetir.'][c] }) },
        { tipo: 'num', ini: [4, 6], rnd: () => [azar(3, 7), azar(3, 8)], make: (a, b) => ({
          q: `Una comisión lleva 2 docentes, entre ${a}, y 2 estudiantes, entre ${b}. ¿Cuántas comisiones hay?`, r: comb(a, 2) * comb(b, 2), pistas: ['Son dos etapas.', `{(${a}|2) = ${comb(a, 2)}} y {(${b}|2) = ${comb(b, 2)}}.`], err: errs(comb(a, 2) * comb(b, 2), [comb(a, 2) + comb(b, 2), 'Las etapas se multiplican.'], [comb(a + b, 4), 'Eso no pide 2 de cada grupo.'], [a * (a - 1) * b * (b - 1), 'No importa el orden dentro de cada grupo.']), por: `{${comb(a, 2)} · ${comb(b, 2)} = ${comb(a, 2) * comb(b, 2)}}.` }) },
        { tipo: 'num', ini: [3, 4], rnd: () => [azar(2, 5), azar(2, 5)], make: (e, u) => ({
          q: `¿Cuántos caminos de ${e + u} cuadras hay para ir ${e} al este y ${u} al sur?`, r: comb(e + u, e), pistas: [`Un camino es una fila de ${e + u} pasos: E o S.`, `Elegí en qué lugares van los ${e} pasos al este.`], err: errs(comb(e + u, e), [2 ** (e + u), 'Así algunos caminos no terminan en el lugar pedido.'], [e * u, 'Hay que elegir los lugares de los pasos al este.']), por: `{(${e + u}|${e}) = ${comb(e + u, e)}}.` }) },
        { tipo: 'num', ini: [5, 4], rnd: () => [azar(3, 6), azar(3, 6)], make: (a, b) => ({
          q: `De ${a} novelas y ${b} cuentos se eligen 3 libros con más novelas que cuentos. ¿De cuántas maneras?`, r: comb(a, 2) * b + comb(a, 3), pistas: ['Hay dos casos: 2 novelas y 1 cuento, o 3 novelas.', `El primero: {(${a}|2) · ${b} = ${comb(a, 2) * b}}.`], err: errs(comb(a, 2) * b + comb(a, 3), [comb(a, 2) * b, 'Falta el caso de 3 novelas.'], [comb(a, 2) * b * comb(a, 3), 'Los casos separados se suman.']), por: `{${comb(a, 2) * b} + ${comb(a, 3)} = ${comb(a, 2) * b + comb(a, 3)}}.` }) },
        { tipo: 'txt', q: 'De 8 personas se eligen dos. ¿Por qué hay más maneras de elegir presidente y secretario que de elegir dos representantes?', modelo: 'Porque en el primer caso importa quién ocupa cada cargo: Ana presidenta y Leo secretario es distinto de Leo presidente y Ana secretaria. Son 8 · 7 = 56. Con dos representantes es la misma pareja, y son la mitad: 28.', mirar: ['Dice en qué caso importa el orden.', 'Compara las dos cantidades.'] }
      ]
    }
  ],

  diag: [
    { t: 'listas', q: 'Un timbre tiene una melodía de 5 notas, elegidas entre 7, que se pueden repetir. ¿Cuántas melodías hay?', ok: 0, ops: ['{7^5}', '{5^7}', '{7 · 5}'], err: { 1: 'El exponente cuenta los lugares: 5 notas.', 2: 'Las opciones de cada lugar se multiplican entre sí.' } },
    { t: 'listas', q: '¿Cuántas claves de 2 cifras hay, si se pueden repetir y pueden empezar con 0?', ok: 2, ops: ['20', '90', '100'], err: { 0: 'Son {10 · 10}.', 1: 'También valen las que empiezan con 0.' } },
    { t: 'almenos', q: '¿Cuál es lo contrario de "gana al menos un partido"?', ok: 1, ops: ['Gana un solo partido', 'No gana ninguno', 'Gana todos'], err: { 0: 'Con uno, ya ganó al menos uno.', 2: 'Si gana todos, ganó al menos uno.' } },
    { t: 'almenos', q: 'De 3 tiros de moneda salen 8 listas. ¿En cuántas hay al menos una cara?', ok: 2, ops: ['3', '1', '7'], err: { 0: 'Esas tienen exactamente una.', 1: 'Esa es la que no tiene ninguna.' } },
    { t: 'subconjuntos', q: '¿Cuántos subconjuntos tiene un conjunto de 3 elementos?', ok: 0, ops: ['8', '6', '9'], err: { 1: 'Es {2^3}: faltan el vacío y el completo.', 2: 'Es {2^3}, no {3^2}.' } },
    { t: 'subconjuntos', q: 'Un conjunto tiene 16 subconjuntos. Se agrega un elemento. ¿Cuántos tiene ahora?', ok: 1, ops: ['17', '32', '20'], err: { 0: 'Cada subconjunto anterior da dos.', 2: 'Con cada elemento, la cantidad se duplica.' } },
    { t: 'barras', q: 'Se eligen 6 frutas entre 4 clases. ¿Cuántos puntos y cuántas barras hay?', ok: 2, ops: ['4 puntos y 6 barras', '6 puntos y 4 barras', '6 puntos y 3 barras'], err: { 0: 'Los puntos son las frutas.', 1: 'Entre 4 clases hay 3 separaciones.' } },
    { t: 'barras', q: 'Dos bochas de helado, 4 gustos, se pueden repetir y no importa el orden. ¿Cuántos pedidos hay?', ok: 0, ops: ['10', '16', '6'], err: { 1: 'Así contás dos veces cada par de gustos distintos.', 2: 'Faltan los que tienen dos bochas iguales.' } },
    { t: 'minimos', q: 'Se reparten 8 lápices iguales entre 3 personas, con al menos 1 para cada una. ¿Cuántos quedan para repartir libremente?', ok: 1, ops: ['8', '5', '7'], err: { 0: 'Primero se entrega 1 a cada una.', 2: 'Son 3 personas: se entregan 3.' } },
    { t: 'minimos', q: '¿Cuántas soluciones tiene {x + y + z = 2} con enteros mayores o iguales que 0?', ok: 2, ops: ['3', '9', '6'], err: { 0: 'Faltan las que tienen dos unos.', 1: 'Son 2 puntos y 2 barras: {(4|2)}.' } },
    { t: 'elegir', q: '¿En cuál importa el orden?', ok: 0, ops: ['Una clave de 4 letras', 'Un equipo de 4 personas', 'Una compra de 4 frutas'], err: { 1: 'Con las mismas personas es el mismo equipo.', 2: 'Las mismas frutas son la misma compra.' } },
    { t: 'elegir', q: 'De 7 cuadros se eligen 2 para regalar a la misma persona. ¿Qué cuenta corresponde?', ok: 1, ops: ['{7 · 6}', '{(7|2)}', '{7^2}'], err: { 0: 'El orden no importa: hay que dividir por 2.', 2: 'No se puede elegir dos veces el mismo cuadro.' } }
  ],

  examen: [
    { temas: ['listas', 'almenos'], q: ['Un código tiene 2 letras, elegidas entre 26, y después 2 cifras. Se pueden repetir.', ['¿Cuántos códigos hay?', '¿Cuántos no tienen ninguna Z?', '¿Cuántos tienen al menos una Z?']],
      res: ['<b>a)</b> {26^2 · 10^2 = 67.600}.', '<b>b)</b> {25^2 · 10^2 = 62.500}.', '<b>c)</b> {67.600 − 62.500 = 5.100}.'], si: 'Usa lo contrario de "al menos una".', no: 'Contar {26 · 100 · 2}, que repite el caso ZZ.' },
    { temas: ['subconjuntos'], q: ['Un juego de mesa tiene 8 expansiones y se puede jugar con las que se quiera.', ['¿Cuántas maneras hay de elegirlas, contando no usar ninguna?', '¿Cuántas usan exactamente 2?', '¿Cuántas usan al menos una?']],
      res: ['<b>a)</b> {2^8 = 256}.', '<b>b)</b> {(8|2) = 28}.', '<b>c)</b> {256 − 1 = 255}.'], si: 'Reconoce que cada expansión va o no va.', no: 'Contestar {8^2}.' },
    { temas: ['barras'], q: ['Una rotisería tiene 4 clases de tartas y vende cajas de 5 porciones, que se pueden repetir.', ['Dibujá la caja con 2, 0, 1 y 2 porciones como puntos y barras.', '¿Cuántas cajas distintas hay?']],
      res: ['<b>a)</b> Dos puntos, barra, barra, un punto, barra, dos puntos.', '<b>b)</b> 5 puntos y 3 barras: {(8|3) = [8 · 7 · 6/6] = 56}.'], si: 'Usa 3 barras para 4 clases.', no: 'Contar {4^5}.' },
    { temas: ['minimos'], q: ['Se reparten 14 pelotas iguales entre 4 clubes.', ['¿De cuántas maneras, si alguno puede no recibir?', '¿Y si cada uno recibe al menos 2?']],
      res: ['<b>a)</b> {(17|3) = [17 · 16 · 15/6] = 680}.', '<b>b)</b> Quedan 6: {(9|3) = [9 · 8 · 7/6] = 84}.'], si: 'Resta lo obligatorio y mantiene 3 barras.', no: 'Dividir la primera respuesta.' },
    { temas: ['elegir'], q: ['En un taller hay 10 personas.', ['¿Cuántas parejas se pueden formar?', '¿Cuántas maneras hay de elegir una persona para abrir y otra para cerrar?', 'Cada una vota por un color entre 3. ¿Cuántas votaciones distintas hay, si importa quién votó qué?']],
      res: ['<b>a)</b> {(10|2) = 45}.', '<b>b)</b> {10 · 9 = 90}.', '<b>c)</b> {3^10 = 59.049}.'], si: 'Explica en cada caso si importa el orden y si se repite.', no: 'Usar la misma cuenta en los tres.' },
    { temas: ['elegir', 'almenos'], q: ['De 6 guitarristas y 5 cantantes se elige un grupo de 4.', ['¿Cuántos grupos hay?', '¿Cuántos tienen 2 y 2?', '¿Cuántos tienen al menos un cantante?']],
      res: ['<b>a)</b> {(11|4) = 330}.', '<b>b)</b> {(6|2) · (5|2) = 15 · 10 = 150}.', '<b>c)</b> {330 − (6|4) = 330 − 15 = 315}.'], si: 'Multiplica etapas y resta lo contrario.', no: 'Elegir un cantante y después 3 personas cualesquiera.' }
  ]
});

CAPS[11].resumen = resumenM4({
  listas: [
    ['Lugares y opciones', 'En cada lugar se elige una opción. Si se puede repetir, siempre hay la misma cantidad.', 'Claves de 3 letras con 4 letras: {4 · 4 · 4 = 64}.', '{n^k}: {n} opciones en cada uno de {k} lugares', 'El exponente cuenta los lugares.']
  ],
  almenos: [
    ['Contar lo contrario', '"Al menos uno" son varios casos. "Ninguno" es uno solo: contalo y restalo del total.', 'Claves con alguna A: {64 − 27 = 37}.', 'Con al menos uno = todas − las que no tienen ninguno', '"Exactamente uno" es otra pregunta.']
  ],
  subconjuntos: [
    ['Va o no va', 'Cada elemento puede estar o no estar. Son dos respuestas por elemento.', 'Con 4 ingredientes: {2 · 2 · 2 · 2 = 16} ensaladas.', 'Un conjunto de {n} elementos tiene {2^n} subconjuntos', 'Cuentan el vacío y el completo.']
  ],
  barras: [
    ['Cuántos hay de cada tipo', 'Dibujás un punto por elemento y barras para separar los tipos. Contás de cuántas maneras se ubican las barras.', '4 galletitas y 3 sabores: 4 puntos y 2 barras, {(6|2) = 15}.', '{(k + n − 1|n − 1)}: {k} elementos de {n} tipos', 'Va una barra menos que la cantidad de tipos.']
  ],
  minimos: [
    ['Primero, lo obligatorio', 'Si cada uno tiene que recibir un mínimo, lo entregás antes y repartís el resto.', '9 libros, 3 aulas, 2 o más para cada una: quedan 3, y {(5|2) = 10}.', '', 'Las barras no cambian.']
  ],
  elegir: [
    ['Dos preguntas', '¿Importa el orden? ¿Se puede repetir? Las respuestas dicen qué cuenta usar.', 'Podio entre 8: {8 · 7 · 6 = 336}. Equipo de 3 entre 8: {(8|3) = 56}.', '', 'Escribí dos resultados y fijate si son distintos.'],
    ['Etapas y casos', 'Si hacés una cosa y después otra, multiplicás. Si es un caso u otro, sumás.', '2 de Lengua y 2 de Ciencias: {10 · 21 = 210}.', '', '']
  ]
});
CAPS[11].figs = { almenos: 0, barras: 0, minimos: 0, elegir: 0 };
}
