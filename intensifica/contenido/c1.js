// Capítulo 1. No editar acá: se arma con fuentes/armar.sh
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
CAPS[1] = conMat({
  num: 1, titulo: 'Sucesiones: aritméticas y geométricas', corto: 'sucesiones', neg: true,
  mapa: [['regla', 'reales'], ['aritmetica', 'geometrica'], ['sumarit', 'sumgeo'], ['equilibrio']],
  fuera: 'Quedan afuera la sucesión de Fibonacci (sección 1, página 9) y el gráfico en escalera del equilibrio (sección 5.1, página 17): si entran, estudialos del libro.',
  previo: 'Este capítulo usa la función lineal, de Matemática 2. El libro la repasa en la página 10.',
  pregunta: '¿conviene cobrar siempre lo mismo o empezar con poco y duplicar?',

  temas: [
    {
      id: 'regla', t: 'Término general y recurrencia', sec: 'Sección 1', pag: '8 y 9', antes: [],
      meta: 'Calcular términos con las dos clases de regla.',
      esencial: [
        ['Una sucesión es una lista ordenada que sigue una regla.', 'Cada número es un término. {a_n} es el que ocupa el lugar {n}.'],
        ['El término general calcula cualquier lugar de una sola vez.', 'Con {a_n = 5n + 2}, el término 10 es {5 · 10 + 2 = 52}.'],
        ['La recurrencia dice cómo pasar de un término al siguiente.', '{a_1 = 7} y {a_{n + 1} = a_n + 5}: hay que ir de a uno.'],
        ['El gráfico son puntos sueltos.', 'No hay un lugar 2,5.'],
        ['Los primeros términos no fijan la regla.', 'Muchas reglas distintas empiezan igual.']
      ],
      fig: () => graf({ x: [0, 6], y: [0, 35, 5], pts: [[1, 7], [2, 12], [3, 17], [4, 22], [5, 27]], nx: 'n', ny: 'término', alto: 180, rot: 'Puntos sueltos: 7, 12, 17, 22 y 27' }),
      ejemplo: {
        t: '¿El 137 está en la sucesión {a_n = 5n + 2}?',
        pasos: [['{5n + 2 = 137}', 'Buscamos un lugar {n} que dé 137.'], ['{5n = 135}', 'Restamos 2 a los dos miembros.'], ['{n = 27}', 'Dividimos por 5. Es un natural.'], ['{a_{27} = 137}', 'Está, en el lugar 27.']],
        fin: 'Si {n} no diera un número natural, el número no estaría en la lista.'
      },
      cuidado: 'En {a_{n + 1}}, el {n + 1} es el lugar, no una suma. {a_{n + 1}} es el término siguiente; {a_n + 1} es el término más 1.',
      videos: [['lugar-y-siguiente', 'Dos maneras de dar la regla']],
      ej: [
        { tipo: 'num', ini: [3, 4, 6], rnd: () => [azar(2, 5), azar(1, 9), azar(5, 12)], make: (a, b, k) => ({
          q: `El término general de una sucesión es {a_n = ${a}n^2 − ${b}}. ¿Cuánto vale {a_{${k}}}?`, r: a * k * k - b,
          pistas: [`¿Qué número va en el lugar de {n}?`, `Primero el cuadrado: {${k}^2 = ${k * k}}.`],
          err: errs(a * k * k - b, [a * k * a * k - b, `Elevaste también el ${a}. El cuadrado es solo de {n}.`], [2 * a * k - b, `{${k}^2} es {${k} · ${k}}, no {${k} · 2}.`]),
          por: `{${a} · ${k * k} − ${b} = ${a * k * k - b}}.` }) },
        { tipo: 'num', ini: [4, 3, 5], rnd: () => [azar(3, 8), azar(2, 3), azar(1, 5)], make: (a, q, s) => { const t = [a]; for (let i = 0; i < 3; i++) t.push(t[i] * q - s); return {
          q: `Una sucesión cumple {a_1 = ${a}} y {a_{n + 1} = ${q}a_n − ${s}}. ¿Cuánto vale {a_4}?`, r: t[3],
          pistas: ['Con esta regla hay que pasar por {a_2} y {a_3}.', `{a_2 = ${q} · ${a} − ${s} = ${t[1]}}.`],
          err: errs(t[3], [t[2], 'Ese es {a_3}. Falta un paso.'], [t[3] * q - s, 'Ese es {a_5}: te pasaste un lugar.'], [q * 4 - s, 'Usaste el lugar 4 como si fuera el término anterior.']),
          por: `Los términos son ${t.map(n).join('; ')}.` }; } },
        { tipo: 'num', ini: [4, 3, 52], rnd: () => { const a = azar(3, 9), b = azar(1, 9), k = azar(12, 60); return [a, b, k]; }, make: (a, b, k) => ({
          q: `¿Qué lugar ocupa el ${n(a * k + b)} en la sucesión {a_n = ${a}n + ${b}}?`, r: k,
          pistas: ['Ahora el término es conocido y falta el lugar.', `Resolvé {${a}n + ${b} = ${n(a * k + b)}}.`],
          err: errs(k, [a * (a * k + b) + b, 'Reemplazaste {n} por el término. El número dado es el resultado.'], [a * k, 'Falta dividir.']),
          por: `{${a}n = ${n(a * k)}} y {n = ${k}}.` }) },
        { tipo: 'op', ini: [6], rnd: () => [azar(4, 9)], make: a => ({
          q: `¿Cuál es el término general de los múltiplos positivos de ${a}: ${a}, ${2 * a}, ${3 * a}…?`, ok: 2,
          ops: [`{a_n = n + ${a}}`, `{a_n = ${a}^n}`, `{a_n = ${a}n}`],
          pistas: ['Probá cada fórmula con {n = 1} y con {n = 2}.', `Con {n = 2} tiene que dar ${2 * a}.`],
          err: [[0, `Con {n = 1} da ${a + 1}.`], [1, `Con {n = 2} da ${a * a}: multiplica por ${a} en cada paso.`]], por: `El lugar por ${a}: {${a} · 1}, {${a} · 2}, {${a} · 3}…` }) },
        { tipo: 'txt', q: 'Una lista empieza 1, 3, 9. Alguien asegura que sigue con 27. ¿Tiene que ser así?', modelo: 'No. Si cada término se multiplica por 3, sigue 27. Pero también puede ser que primero se sume 2, después 6 y después 10, y entonces sigue 19. Con tres términos no queda fijada la regla.', mirar: ['Dice que hay más de una regla posible.', 'Muestra otra regla que empieza igual.'] }
      ]
    },
    {
      id: 'aritmetica', t: 'Sucesiones aritméticas', sec: 'Sección 2', pag: '9 a 11', antes: ['regla'],
      meta: 'Encontrar cualquier término cuando siempre se suma lo mismo.',
      esencial: [
        ['Es aritmética si se suma siempre el mismo número.', 'Ese número es la diferencia, {d}. Puede ser negativa.'],
        ['Hasta el lugar {n} hay {n − 1} saltos.', 'El primer término ya está: no hace falta saltar.'],
        ['{a_n = a_1 + (n − 1)d}', 'El comienzo más los saltos.'],
        ['Con dos términos alcanza.', 'La resta de los términos, dividida por los saltos que hay entre ellos, da {d}.']
      ],
      fig: () => { let s = L(14, 60, 326, 60); [5, 9, 13, 17, 21].forEach((v, i) => { const X = 34 + i * 68; s += C(X, 60, 4.5, 'n') + T(X, 82, v, 'f') + T(X, 100, 'lugar ' + (i + 1)); if (i < 4) s += `<path class="nada" d="M${X + 4} 53Q${X + 34} 14 ${X + 63} 52" ${PUNTA}/>` + T(X + 34, 26, '+ 4'); }); return svg(340, 108, s, 'De 5 a 21 hay cuatro saltos de 4 para llegar al lugar 5'); },
      ejemplo: {
        t: 'El término 3 es 20 y el término 8 es 55. ¿Cuál es el término 30?',
        pasos: [['{8 − 3 = 5} saltos', 'Del lugar 3 al 8.'], ['{5d = 55 − 20 = 35}', 'Los cinco saltos suman 35.'], ['{d = 7}', 'Dividimos por 5.'], ['{a_1 = 20 − 2 · 7 = 6}', 'Del lugar 3 al 1 se retroceden dos saltos.'], ['{a_{30} = 6 + 29 · 7 = 209}', 'Hasta el lugar 30 hay 29 saltos.']]
      },
      cuidado: 'En el lugar 30 hubo 29 saltos, no 30. Si la pregunta es "después de 30 pasos", ahí sí son 30.',
      videos: [['un-salto-menos', 'Un salto menos que el lugar']],
      ej: [
        { tipo: 'num', ini: [9, 6, 25], rnd: () => [azar(2, 15), azar(3, 9), azar(20, 60)], make: (a, d, k) => ({
          q: `La sucesión ${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}… suma siempre lo mismo. ¿Cuál es el término ${k}?`, r: a + (k - 1) * d,
          pistas: [`¿Cuántos saltos hay del lugar 1 al ${k}?`, `Son ${k - 1} saltos de ${d}.`],
          err: errs(a + (k - 1) * d, [a + k * d, `Contaste ${k} saltos. El primer término ya está: son ${k - 1}.`], [k * d, 'Falta el primer término.'], [(k - 1) * d, 'Falta sumar el primer término.']),
          por: `{${a} + ${k - 1} · ${d} = ${a + (k - 1) * d}}.` }) },
        { tipo: 'num', ini: [4, 9, 6, 11], rnd: () => { const u = azar(2, 6); return [u, u + azar(3, 7), azar(-7, 9) || 4, azar(5, 40)]; }, make: (u, v, d, a) => { const x = a + (u - 1) * d, y = a + (v - 1) * d; return {
          q: `En una sucesión aritmética, el término ${u} es ${n(x)} y el término ${v} es ${n(y)}. ¿Cuál es la diferencia?`, r: d,
          pistas: [`¿Cuántos saltos hay del lugar ${u} al ${v}?`, `En ${v - u} saltos cambia {${n(y)} − ${p(x)} = ${n(y - x)}}.`],
          err: errs(d, [y - x, `Eso es lo que cambia en ${v - u} saltos. Falta repartirlo.`], [-d, 'Revisá el orden de la resta: el último menos el primero.']),
          por: `{${fr(y - x, v - u)} = ${n(d)}}.` }; } },
        { tipo: 'num', ini: [340, 15, 12], rnd: () => [10 * azar(25, 60), azar(6, 18), azar(7, 13)], make: (a, d, k) => ({
          q: `Un rollo tiene ${a} m de cable y cada día se usan ${d} m. ¿Cuántos metros quedan después de ${k} días?`, r: a - k * d, u: 'm',
          pistas: [`¿Cuántas veces se descontaron ${d} m?`, `Después de ${k} días son ${k} descuentos: al comienzo todavía no se usó nada.`],
          err: errs(a - k * d, [a - (k - 1) * d, `Contaste ${k - 1} días. Acá los ${a} m son los del comienzo, antes del primer día.`], [k * d, 'Eso es lo que se usó.']),
          por: `{${a} − ${k} · ${d} = ${a - k * d}}.` }) },
        { tipo: 'op', ini: [3, 5], rnd: () => [azar(2, 8), azar(1, 9)], make: (a, b) => ({
          q: '¿Cuál de estas sucesiones es aritmética?', ok: 0, ops: [`{a_n = ${a}n + ${b}}`, `{a_n = n^2 + ${b}}`, `{a_n = ${a} · 2^n}`],
          pistas: ['Calculá los tres primeros términos de cada una.', 'Restá dos consecutivos y fijate si da siempre igual.'],
          err: [[1, `Empieza ${1 + b}, ${4 + b}, ${9 + b}: suma 3 y después 5.`], [2, `Empieza ${2 * a}, ${4 * a}, ${8 * a}: suma ${2 * a} y después ${4 * a}.`]], por: `De un lugar al siguiente aumenta siempre ${a}.` }) },
        { tipo: 'txt', q: '¿Por qué en {a_n = a_1 + (n − 1)d} aparece {n − 1} y no {n}? Explicalo con un ejemplo.', modelo: 'Porque el primer término ya está puesto. En 5, 9, 13, para llegar al lugar 3 se suma 4 dos veces: 5 + 2 · 4 = 13. Siempre hay un salto menos que el número del lugar.', mirar: ['Cuenta saltos y no términos.', 'Lo muestra con números.'] }
      ]
    },
    {
      id: 'geometrica', t: 'Sucesiones geométricas', sec: 'Sección 3', pag: '11 y 12', antes: ['regla'],
      meta: 'Encontrar cualquier término cuando siempre se multiplica por lo mismo.',
      esencial: [
        ['Es geométrica si se multiplica siempre por el mismo número.', 'Ese número es la razón, {q}.'],
        ['Para reconocerla, dividí cada término por el anterior.', 'El cociente tiene que ser siempre el mismo.'],
        ['{a_n = a_1 · q^{n − 1}}', 'El factor aparece una vez menos que el número del lugar.'],
        ['Si la razón está entre 0 y 1, los términos se achican.', 'Si es negativa, los signos se alternan.']
      ],
      fig: () => columnas([['1.º', 80], ['2.º', 40], ['3.º', 20], ['4.º', 10], ['5.º', 5]], { max: 100, paso: 20, titulo: 'Cada término es la mitad del anterior', rot: 'Barras de 80, 40, 20, 10 y 5' }),
      ejemplo: {
        t: 'Un televisor vale $600.000 y cada año pierde el 20 % de su valor. ¿Cuánto vale después de 3 años?',
        pasos: [['{1 − 0,2 = 0,8}', 'Si pierde el 20 %, queda el 80 %.'], ['{600.000 · 0,8 · 0,8 · 0,8}', 'Un factor 0,8 por cada año.'], ['{600.000 · 0,8^3}', 'Lo mismo, como potencia.'], ['{600.000 · 0,512 = 307.200}', 'Vale $307.200.']]
      },
      cuidado: 'Perder el 20 % tres veces no es perder el 60 %. Cada vez se calcula sobre lo que queda.',
      videos: [['siempre-por-lo-mismo', 'Multiplicar siempre por lo mismo']],
      ej: [
        { tipo: 'num', ini: [5, 3, 6], rnd: () => [azar(2, 9), azar(2, 4), azar(4, 6)], make: (a, q, k) => ({
          q: `La sucesión ${a}, ${a * q}, ${a * q * q}… multiplica siempre por lo mismo. ¿Cuál es el término ${k}?`, r: a * q ** (k - 1),
          pistas: ['¿Por cuánto se multiplica en cada paso?', `Hasta el lugar ${k} se multiplica ${k - 1} veces por ${q}.`],
          err: errs(a * q ** (k - 1), [a * q ** k, `Multiplicaste ${k} veces. El primer término ya está: son ${k - 1}.`], [a + (k - 1) * (a * q - a), 'Sumaste siempre lo mismo. Acá se repite el factor.'], [a * q * (k - 1), `Multiplicaste por ${k - 1}. Hay que elevar ${q} a la ${k - 1}.`]),
          por: `{${a} · ${q}^{${k - 1}} = ${a} · ${n(q ** (k - 1))} = ${n(a * q ** (k - 1))}}.` }) },
        { tipo: 'num', ini: [4, 5], rnd: () => [azar(2, 7), elegir(-3, -2, 2, 3, 4, 5)], make: (a, q) => ({
          q: `El segundo término de una geométrica es ${n(a * q)} y el tercero, ${n(a * q * q)}. ¿Cuál es el primero?`, r: a,
          pistas: ['¿Por cuánto se multiplica para pasar del segundo al tercero?', `La razón es ${n(q)}. Para volver atrás, se divide.`],
          err: errs(a, [q, 'Esa es la razón.'], [a * q - (a * q * q - a * q), 'Restaste la diferencia. En una geométrica se divide por la razón.']),
          por: `{q = ${fr(a * q * q, a * q)} = ${n(q)}} y {a_1 = ${fr(a * q, q)} = ${a}}.` }) },
        { tipo: 'num', ini: [2000, 10, 3], rnd: () => [1000 * azar(2, 9), elegir(10, 20, 50), azar(2, 3)], make: (c, t, k) => { const f = 1 + t / 100, r = Math.round(c * f ** k); return {
          q: `Una población de ${n(c)} insectos crece un ${t} % por semana. ¿Cuántos hay después de ${k} semanas?`, r,
          pistas: [`¿Por cuánto se multiplica para sumarle un ${t} %?`, `Por ${n(f)}, ${k} veces.`],
          err: errs(r, [c * (1 + k * t / 100), `Sumaste ${k * t} % de una vez. Cada semana el porcentaje se calcula sobre una cantidad mayor.`], [Math.round(c * f), 'Eso hay después de una semana.']),
          por: `{${n(c)} · ${n(f)}^${k} = ${n(r)}}.` }; } },
        { tipo: 'op', ini: [8, 12, 18], rnd: () => { const k = azar(1, 6); return [4 * k, 6 * k, 9 * k]; }, make: (a, b, c) => ({
          q: `¿Cómo puede ser una sucesión que empieza con ${a}, ${b}, ${c}?`, ok: 1, ops: ['Aritmética', 'Geométrica', 'Ni aritmética ni geométrica'],
          pistas: ['Mirá las restas y los cocientes.', `Calculá {${fr(b, a)}} y {${fr(c, b)}}.`],
          err: [[0, `Las diferencias son ${b - a} y ${c - b}: no se repiten.`], [2, `Los dos cocientes dan 1,5.`]], por: `{${fr(b, a)} = ${fr(c, b)} = 1,5}. Se repite el cociente.` }) },
        { tipo: 'txt', q: '¿Cómo distinguís una sucesión aritmética de una geométrica con una lista de términos?', modelo: 'Miro qué se repite de un término al siguiente. Si la resta es siempre la misma, es aritmética: 4, 7, 10. Si el cociente es siempre el mismo, es geométrica: 4, 12, 36. Si no se repite ninguno de los dos, no es de esas familias.', mirar: ['Nombra la resta y el cociente.', 'Dice que tiene que repetirse en todos los pasos.'] }
      ]
    },
    {
      id: 'sumarit', t: 'Suma de una sucesión aritmética', sec: 'Sección 4.1', pag: '13 y 14', antes: ['aritmetica'],
      meta: 'Sumar muchos términos sin sumarlos de a uno.',
      esencial: [
        ['El primero más el último da lo mismo que el segundo más el anteúltimo.', 'Al avanzar, uno sube {d} y el otro baja {d}.'],
        ['Dos copias de la suma forman {n} parejas iguales.', 'Por eso después se divide por 2.'],
        ['{S = [n(a_1 + a_n)/2]}', 'Cantidad de términos, por el primero más el último, dividido 2.'],
        ['Si falta el último término, calculalo antes.', '{a_n = a_1 + (n − 1)d}']
      ],
      fig: () => { let s = ''; const k = 13; for (let i = 0; i < 6; i++) { const h = 2 + 2 * i, X = 110 + i * 20; s += R(X, 6 + (14 - h) * k, 20, h * k, 'g') + R(X, 6, 20, (14 - h) * k, 'b'); } return svg(340, 218, s + T(170, 206, '6 columnas', 'f') + T(272, 100, 'alto: 2 + 12', 'f'), 'Una escalera de 2 a 12 y su copia girada forman un rectángulo de 6 por 14'); },
      ejemplo: {
        t: 'Sumar 2 + 4 + 6 + 8 + 10 + 12',
        pasos: [['{n = 6}', 'Hay seis términos.'], ['{2 + 12 = 14}', 'El primero más el último. También 4 + 10 y 6 + 8.'], ['{6 · 14 = 84}', 'El rectángulo del dibujo: dos veces la suma.'], ['{S = [84/2] = 42}', 'La escalera es la mitad.']]
      },
      cuidado: 'Con {n} contá términos, no saltos. De 2 a 12 hay cinco saltos de 2, pero seis números.',
      videos: [['dos-escaleras', 'Dos escaleras, un rectángulo']],
      ej: [
        { tipo: 'num', ini: [20, 5, 81], rnd: () => { const k = 2 * azar(5, 15), a = azar(2, 9); return [k, a, a + (k - 1) * azar(2, 6)]; }, make: (k, a, z) => ({
          q: `Una sucesión aritmética tiene ${k} términos. El primero es ${a} y el último, ${z}. ¿Cuánto suman?`, r: k * (a + z) / 2,
          pistas: ['¿Cuánto da el primero más el último?', `Son ${k} parejas de ${a + z}, contando cada término dos veces.`],
          err: errs(k * (a + z) / 2, [k * (a + z), 'Falta dividir por 2: contaste cada término dos veces.'], [(a + z) / 2, 'Eso es el promedio. Falta multiplicar por la cantidad de términos.']),
          por: `{${fr(`${k} · ${a + z}`, 2)} = ${n(k * (a + z) / 2)}}.` }) },
        { tipo: 'num', ini: [30, 4, 3], rnd: () => [10 * azar(1, 5), azar(1, 9), azar(2, 6)], make: (k, a, d) => { const z = a + (k - 1) * d; return {
          q: `Sumá los ${k} primeros términos de ${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}…, que suma siempre ${d}.`, r: k * (a + z) / 2,
          pistas: [`Primero buscá el término ${k}.`, `El último es {${a} + ${k - 1} · ${d} = ${z}}.`],
          err: errs(k * (a + z) / 2, [k * (a + z + d) / 2, `Usaste un último término con ${k} saltos. Son ${k - 1}.`], [z, `Ese es el término ${k}. Falta la suma.`], [k * (a + z), 'Falta dividir por 2.']),
          por: `{${fr(`${k} · (${a} + ${z})`, 2)} = ${n(k * (a + z) / 2)}}.` }; } },
        { tipo: 'num', ini: [15, 20, 5], rnd: () => [azar(4, 7) * 2 + 1, 5 * azar(3, 8), 5 * azar(1, 2)], make: (k, a, d) => { const z = a + (k - 1) * d; return {
          q: `Alguien camina ${a} minutos el primer día y cada día ${d} minutos más que el anterior. ¿Cuántos minutos camina en total en ${k} días?`, r: k * (a + z) / 2, u: 'min',
          pistas: [`¿Cuánto camina el día ${k}?`, `El último día camina ${z} minutos.`],
          err: errs(k * (a + z) / 2, [z, `Eso camina solo el día ${k}.`], [k * a, 'Eso sería si caminara siempre lo mismo.']),
          por: `{${fr(`${k} · (${a} + ${z})`, 2)} = ${n(k * (a + z) / 2)}} minutos.` }; } },
        { tipo: 'num', ini: [7, 43, 13], rnd: () => { const a = azar(2, 10), z = a + 2 * azar(10, 30), k = azar(8, 25); return [a, z, k]; }, make: (a, z, k) => ({
          q: `Una suma aritmética empieza en ${a}, termina en ${z} y vale ${n(k * (a + z) / 2)}. ¿Cuántos términos tiene?`, r: k,
          pistas: ['Escribí la fórmula de la suma con los datos. ¿Qué falta?', `Cada término vale, en promedio, {${fr(a + z, 2)} = ${n((a + z) / 2)}}.`],
          err: errs(k, [k / 2, 'Te faltó el 2 que divide en la fórmula.'], [z - a, 'Restaste los extremos.']),
          por: `{${n(k * (a + z) / 2)} = ${fr(`${a + z}n`, 2)}}, así que {n = ${k}}.` }) },
        { tipo: 'txt', q: '¿Por qué en la fórmula se divide por 2?', modelo: 'Porque se suma la lista dos veces, una al derecho y otra al revés. Así todas las parejas dan lo mismo y es fácil multiplicar. Pero ese resultado es el doble de lo que buscaba.', mirar: ['Habla de las dos copias de la suma.', 'Dice que todas las parejas dan lo mismo.'] }
      ]
    },
    {
      id: 'sumgeo', t: 'Suma de una sucesión geométrica', sec: 'Sección 4.2', pag: '14 a 16', antes: ['geometrica'],
      meta: 'Sumar términos que se multiplican siempre por lo mismo.',
      esencial: [
        ['Multiplicá toda la suma por la razón y restá.', 'Casi todos los términos se repiten y se anulan.'],
        ['{S = a_1 · [q^n − 1/q − 1]}', 'Vale si {q} no es 1.'],
        ['Acá el exponente es {n}, la cantidad de términos.', 'En el término general era {n − 1}.'],
        ['Si {q} está entre 0 y 1, la suma no pasa de un tope.', 'El tope es {[a_1/1 − q]}, si {a_1} es positivo.']
      ],
      ejemplo: {
        t: 'Sumar 2 + 8 + 32 + 128',
        pasos: [['{S = 2 + 8 + 32 + 128}', 'La razón es 4.'], ['{4S = 8 + 32 + 128 + 512}', 'Multiplicamos cada término por 4.'], ['{4S − S = 512 − 2}', 'Restamos: lo repetido se anula.'], ['{3S = 510}', 'Quedan tres veces la suma.'], ['{S = 170}', 'Con la fórmula: {2 · [4^4 − 1/4 − 1] = 2 · 85 = 170}.']]
      },
      cuidado: 'No sirve el truco del primero más el último: 2 + 128 y 8 + 32 no dan lo mismo.',
      videos: [['cortar-en-tres', 'Cortar en tres, una y otra vez'], ['suma-con-tope', 'Rebotes que no pasan de un tope']],
      ej: [
        { tipo: 'num', ini: [3, 2, 7], rnd: () => { const q = azar(2, 5); return [azar(2, 7), q, q === 2 ? azar(6, 9) : azar(4, 6)]; }, make: (a, q, k) => { const r = a * (q ** k - 1) / (q - 1); return {
          q: `¿Cuánto suman los ${k} primeros términos de ${a}, ${a * q}, ${a * q * q}…, que multiplica siempre por ${q}?`, r,
          pistas: ['¿Cuáles son {a_1}, {q} y {n}?', `{${q}^${k} = ${n(q ** k)}}.`],
          err: errs(r, [a * q ** (k - 1), `Ese es el término ${k}, no la suma.`], [a * (q ** k - 1), `Falta dividir por {q − 1}.`], [a * (q ** (k - 1) - 1) / (q - 1), `Sumaste ${k - 1} términos. En la suma el exponente es ${k}.`]),
          por: `{${a} · ${fr(`${n(q ** k)} − 1`, `${q} − 1`)} = ${n(r)}}.` }; } },
        { tipo: 'num', ini: [500, 5], rnd: () => [100 * azar(2, 9), azar(4, 7)], make: (a, k) => ({
          q: `Una persona ahorra $${n(a)} el primer mes y cada mes el triple que el anterior. ¿Cuántos pesos junta en ${k} meses?`, r: a * (3 ** k - 1) / 2,
          pistas: ['Se suma lo de todos los meses. ¿Cuál es la razón?', `{3^${k} = ${n(3 ** k)}}.`],
          err: errs(a * (3 ** k - 1) / 2, [a * 3 ** (k - 1), 'Eso ahorra solo el último mes.'], [a * (3 ** k - 1), 'Falta dividir por {3 − 1}.']),
          por: `{${n(a)} · ${fr(`${n(3 ** k)} − 1`, 2)} = ${n(a * (3 ** k - 1) / 2)}}.` }) },
        { tipo: 'num', ini: [60, 0.5], rnd: () => [elegir(12, 24, 36, 48, 60, 90), elegir(0.2, 0.5, 0.75, 0.8, 0.9)], make: (a, q) => ({
          q: `Una sucesión geométrica empieza en ${a} y tiene razón ${n(q)}. ¿Qué número no supera nunca la suma, por más términos que se agreguen?`, r: red(a / (1 - q)),
          pistas: ['Escribí la suma con {1 − q} abajo. ¿Qué se le resta a 1 arriba?', `El tope es ${a} dividido ${n(red(1 - q))}.`],
          err: errs(red(a / (1 - q)), [red(a / q), 'Dividiste por la razón. Se divide por {1 − q}.'], [red(a * (1 - q)), `Multiplicaste por ${n(red(1 - q))}. Hay que dividir.`], [a, 'Ese es solo el primer término.']),
          por: `{${fr(a, `1 − ${n(q)}`)} = ${n(red(a / (1 - q)))}}.` }) },
        { tipo: 'op', ini: [4, 10], rnd: () => [azar(2, 6), azar(8, 14)], make: (a, k) => ({
          q: `¿Cuál es la suma de los ${k} primeros términos de una geométrica que empieza en ${a} y tiene razón 2?`, ok: 2, ops: [`{${a} · 2^{${k - 1}}}`, `{${fr(`${k}(${a} + ${a} · 2^{${k - 1}})`, 2)}}`, `{${a} · (2^{${k}} − 1)}`],
          pistas: ['¿Cuánto vale {q − 1} si la razón es 2?', 'Probá las tres fórmulas con solo 3 términos.'],
          err: [[0, `Ese es el término ${k}.`], [1, 'Esa fórmula es para sumas aritméticas.']], por: 'Como {q − 1 = 1}, no queda nada dividiendo.' }) },
        { tipo: 'txt', q: 'Sumá 1 + 5 + 25 + 125 multiplicando por 5 y restando. Explicá qué se anula.', modelo: 'S = 1 + 5 + 25 + 125 y 5S = 5 + 25 + 125 + 625. Al restar, el 5, el 25 y el 125 están en las dos y se anulan. Queda 4S = 625 − 1 = 624, así que S = 156.', mirar: ['Escribe las dos sumas.', 'Dice qué términos se repiten y llega a 156.'] }
      ]
    },
    {
      id: 'equilibrio', t: 'Recurrencias lineales', sec: 'Sección 5', pag: '16 a 19', antes: ['sumgeo'],
      meta: 'Encontrar la cantidad que no cambia y ver si la sucesión se acerca a ella.',
      esencial: [
        ['La regla es {a_{n + 1} = q · a_n + s}.', 'En cada paso se multiplica y después se suma.'],
        ['El equilibrio es la cantidad que se mantiene igual.', 'Se encuentra con {x = qx + s}.'],
        ['La distancia al equilibrio se multiplica por {q} en cada paso.', ''],
        ['Si {q} está entre 0 y 1, la sucesión se acerca al equilibrio.', 'Si {q} es mayor que 1, se aleja.']
      ],
      fig: () => { const t = [20]; for (let i = 0; i < 7; i++) t.push(t[i] * .5 + 50); return graf({ x: [0, 8], y: [0, 120, 20], pts: t.map((v, i) => [i + 1, v]), asin: { h: [100] }, nx: 'n', ny: 'cantidad', alto: 180, rot: 'Puntos que suben desde 20 y se acercan a la línea del 100' }); },
      ejemplo: {
        t: 'Un depósito empieza con 20 cajas. Cada semana sale la mitad y entran 50. ¿A qué cantidad se acerca?',
        pasos: [['{a_{n + 1} = 0,5a_n + 50}', 'Queda la mitad y se suman 50.'], ['{x = 0,5x + 50}', 'Pedimos que no cambie.'], ['{0,5x = 50}', 'Restamos {0,5x} a los dos miembros.'], ['{x = 100}', 'Con 100 salen 50 y entran 50.'], ['{80; 40; 20; 10…}', 'Lo que falta para 100 se reduce a la mitad: se acerca.']]
      },
      cuidado: 'Si sale el 30 %, se multiplica por 0,7, no por 0,3. Interesa lo que queda.',
      videos: [['escalera-al-equilibrio', 'Una escalera hacia el equilibrio']],
      ej: [
        { tipo: 'num', ini: [0.75, 15], rnd: () => { const q = elegir(0.2, 0.5, 0.75, 0.8, 0.9); return [q, Math.round((1 - q) * 20) * azar(2, 9)]; }, make: (q, s) => ({
          q: `Una sucesión cumple {a_{n + 1} = ${n(q)}a_n + ${s}}. ¿Cuál es el valor de equilibrio?`, r: red(s / (1 - q)),
          pistas: ['Pedí que el término siguiente sea igual al anterior.', `Resolvé {x = ${n(q)}x + ${s}}.`],
          err: errs(red(s / (1 - q)), [red(s / q), `Dividiste por ${n(q)}. Al restar {${n(q)}x} queda {${n(red(1 - q))}x}.`], [red(s * (1 - q)), 'Multiplicaste. Falta dividir.']),
          por: `{${n(red(1 - q))}x = ${s}}, así que {x = ${n(red(s / (1 - q)))}}.` }) },
        { tipo: 'num', ini: [40, 200], rnd: () => { const t = elegir(10, 20, 25, 40, 50); return [t, t * azar(2, 12)]; }, make: (t, s) => ({
          q: `En una biblioteca, cada mes se presta el ${t} % de los libros que hay en un estante y después se agregan ${s}. ¿Con cuántos libros la cantidad se mantiene igual?`, r: s * 100 / t,
          pistas: ['En el equilibrio, lo que sale es igual a lo que entra.', `El ${t} % de esa cantidad tiene que ser ${s}.`],
          err: errs(s * 100 / t, [red(s * 100 / (100 - t)), `El ${100 - t} % es lo que queda. Lo que sale es el ${t} %.`], [s, 'Esos son los que se agregan.']),
          por: `{${n(t / 100)}x = ${s}}, así que {x = ${n(s * 100 / t)}}.` }) },
        { tipo: 'num', ini: [0.5, 60, 200], rnd: () => { const q = elegir(0.5, 0.8), s = 20 * azar(2, 6); return [q, s, 100 * azar(1, 9)]; }, make: (q, s, a) => { const b = red(q * a + s), c = red(q * b + s); return {
          q: `Una sucesión empieza en {a_1 = ${a}} y cumple {a_{n + 1} = ${n(q)}a_n + ${s}}. ¿Cuánto vale {a_3}?`, r: c,
          pistas: ['Primero buscá {a_2}.', `{a_2 = ${n(q)} · ${a} + ${s} = ${n(b)}}.`],
          err: errs(c, [b, 'Ese es {a_2}. Falta un paso.'], [red(q * (a + s)), 'Sumaste antes de multiplicar, y hay un solo paso.'], [red(q * q * a + s), `Sumaste ${s} una sola vez. Se suma en cada paso.`]),
          por: `{${n(q)} · ${n(b)} + ${s} = ${n(c)}}.` }; } },
        { tipo: 'op', ini: [1.2, 30], rnd: () => [elegir(1.2, 1.5, 2), elegir(30, 40, 60)], make: (q, s) => ({
          q: `La sucesión {a_{n + 1} = ${n(q)}a_n − ${s}} tiene equilibrio en ${n(red(s / (q - 1)))}. Si empieza un poco más arriba, ¿qué pasa?`, ok: 1, ops: ['Baja y se acerca al equilibrio', 'Se aleja cada vez más, hacia arriba', 'Se queda siempre a la misma distancia'],
          pistas: ['¿Por cuánto se multiplica en cada paso la distancia al equilibrio?', `Por ${n(q)}, que es mayor que 1.`],
          err: [[0, 'Eso pasa si la distancia se multiplica por un número entre 0 y 1.'], [2, `La distancia se multiplica por ${n(q)}: no queda igual.`]], por: `La distancia se multiplica por ${n(q)}: crece en cada paso.` }) },
        { tipo: 'txt', q: 'Dos sucesiones cumplen {a_{n + 1} = 0,8a_n + 20}. Una empieza en 10 y la otra en 300. ¿Terminan en lugares distintos? Explicá.', modelo: 'No, las dos se acercan a 100. El equilibrio sale de x = 0,8x + 20 y no depende del comienzo. A una le faltan 90 y a la otra le sobran 200, pero esas distancias se multiplican por 0,8 en cada paso y se achican: una sube y la otra baja.', mirar: ['Calcula el equilibrio, 100.', 'Dice que la distancia al equilibrio se achica en los dos casos.'] }
      ]
    },
    {
      id: 'reales', t: 'Números reales: aproximar y medir', sec: 'Antes de empezar', pag: '7', antes: [],
      meta: 'Ubicar raíces en la recta, truncar, redondear y leer distancias al 0.',
      esencial: [
        ['Una raíz como {√(20)} es un número, con un lugar exacto en la recta.', 'Es la diagonal de un rectángulo de 4 por 2, porque {4^2 + 2^2 = 20}.'],
        ['Truncar es cortar las cifras que siguen.', '4,4721… con dos decimales: 4,47.'],
        ['Redondear es elegir el más cercano.', 'Mirá la primera cifra que se va: con 5 o más, sube.'],
        ['Una medición da un intervalo.', 'Un instrumento más fino lo achica, pero no da un punto exacto.'],
        ['{|x|} es la distancia de {x} al 0.', '{|x| < 5} son los que están entre −5 y 5.']
      ],
      fig: () => { const u = 60, X = v => 24 + v * u, y = 146, d = Math.sqrt(20), h = 2 * u; let s = L(8, y, 330, y).replace('/>', ` ${PUNTA}/>`); [0, 1, 2, 3, 4].forEach(v => s += L(X(v), y - 4, X(v), y + 4) + T(X(v), y + 20, v)); s += P([[X(0), y], [X(4), y], [X(4), y - h], [X(0), y - h]], 'cl') + `<line x1="${X(0)}" y1="${y}" x2="${X(4)}" y2="${y - h}" class="gr"/><path class="eje" d="M${X(4)} ${y - h}A${d * u} ${d * u} 0 0 1 ${X(d)} ${y}"/>` + C(X(d), y, 4.5, 'n') + T(X(d) + 14, y + 20, '√20', 'f') + T(X(2) - 14, y - h / 2 - 12, '√20', 'f') + T(X(4) - 10, y - h / 2 + 24, 2); return svg(340, 174, s, 'Un rectángulo de 4 por 2 apoyado en la recta numérica. Su diagonal, llevada con el compás, marca la raíz de 20, casi en la mitad entre 4 y 5'); },
      ejemplo: {
        t: '¿Dónde está {√(29)}? Truncalo y redondealo a dos decimales',
        pasos: [['{5^2 + 2^2 = 29}', 'Es la diagonal de un rectángulo de 5 por 2.'], ['{5^2 < 29 < 6^2}', 'Está entre 5 y 6.'], ['5,38516…', 'La calculadora muestra las primeras cifras.'], ['5,38', 'Truncado: cortamos.'], ['5,39', 'Redondeado: sigue un 5, así que sube.']]
      },
      cuidado: '5,39 no es {√(29)}: es una aproximación. {5,39^2 = 29,0521}.',
      videos: [['una-raiz-en-la-recta', '¿Dónde está la raíz de veinte?']],
      ej: [
        { tipo: 'num', ini: [3.7468], rnd: () => { let v; do v = azar(11000, 99999) / 10000; while (v * 1e4 % 10 === 0 || v * 1e3 % 10 < 1); return [v]; }, make: v => { const c = Math.floor(v * 100 + 1e-7) / 100, r = Math.round(v * 100 + 1e-7) / 100; return {
          q: `Un número empieza con ${n(v)}… Truncalo y redondealo a dos decimales.`, r: [c, r], rot: ['Truncado', 'Redondeado'], pistas: ['Truncar es cortar. No mira lo que sigue.', 'Para redondear, mirá la tercera cifra después de la coma: ¿es 5 o más?'],
          err: [[[r, c], 'Están cambiados.'], [[c, +(c + .01).toFixed(2)], 'La tercera cifra es menor que 5: el más cercano no sube.']].filter(z => z[0].join() !== [c, r].join()), por: `Cortado queda ${n(c)}. La tercera cifra es ${Math.floor(v * 1000 + 1e-7) % 10}: el más cercano es ${n(r)}.` }; } },
        { tipo: 'num', ini: [55], rnd: () => { let k; do k = azar(11, 140); while (Number.isInteger(Math.sqrt(k)) || k === 50 || k === 90); return [k]; }, make: k => { const a = Math.floor(Math.sqrt(k)); return {
          q: `¿Entre qué enteros consecutivos está {√(${k})}?`, r: [a, a + 1], rot: ['Entre', 'y'], pistas: ['Buscá cuadrados cercanos.', `{${a}^2 = ${a * a}}. ¿Y el siguiente?`], err: [[[a - 1, a], `{${a}^2 = ${a * a}}, que todavía es menor que ${k}.`], [[a * a, (a + 1) ** 2], 'Esos son los cuadrados. Se piden los números.']], por: `{${a}^2 = ${a * a}} y {${a + 1}^2 = ${(a + 1) ** 2}}.` }; } },
        { tipo: 'num', ini: [4, 1], rnd: () => { let a, b; do { a = azar(2, 7); b = azar(1, a); } while (Number.isInteger(Math.sqrt(a * a + b * b)) || (a === 2 && b === 1)); return [a, b]; }, make: (a, b) => ({
          q: `La diagonal de un rectángulo de ${a} por ${b} se lleva a la recta con el compás, desde el 0. Marca {√(k)}. ¿Cuánto vale {k}?`, r: a * a + b * b, pistas: ['La diagonal es la hipotenusa de un triángulo rectángulo.', `{k = ${a}^2 + ${b}^2}.`], err: errs(a * a + b * b, [a + b, 'Se suman los cuadrados de los lados, no los lados.'], [a * a - b * b, 'La diagonal es la hipotenusa: los cuadrados se suman.']), por: `{${a}^2 + ${b}^2 = ${a * a + b * b}}.` }) },
        { tipo: 'op', ini: [4, 0], rnd: () => [azar(4, 15), azar(0, 1)], make: (a, k) => ({
          q: `¿Qué números cumplen {|x| ${k ? '>' : '<'} ${a}}?`, ok: k ? 2 : 1, ops: [`Solo los ${k ? 'mayores' : 'menores'} que ${a}`, `Los que están entre −${a} y ${a}`, `Los menores que −${a} y los mayores que ${a}`], pistas: ['{|x|} es la distancia al 0.', `¿Están a ${k ? 'más' : 'menos'} de ${a} del 0? Mirá los dos lados.`],
          err: [[0, k ? `También −${a + 1} está a más de ${a} del 0.` : `−${a + 5} es menor que ${a}, pero está lejos del 0.`], [k ? 1 : 2, k ? `Esos están a menos de ${a}.` : `Esos están a más de ${a}.`]], por: `Son los que están a ${k ? 'más' : 'menos'} de ${a} del 0, para los dos lados.` }) },
        { tipo: 'txt', q: 'Con una regla se mide un lado y da entre 4,3 y 4,4 cm. Alguien dice: "con una regla mejor sabríamos la medida exacta". ¿Qué le contestás?', modelo: 'Una regla mejor achica el intervalo: por ejemplo, entre 4,35 y 4,36. Pero toda medición da un intervalo, nunca un solo punto. La medida exacta se conoce con un razonamiento, no con un instrumento.', mirar: ['Dice que el intervalo se achica.', 'Dice que nunca llega a un solo número.'] }
      ]
    }
  ],

  diag: [
    { t: 'regla', q: 'Si {a_n = 4n − 1}, ¿cuánto vale {a_5}?', ok: 1, ops: ['15', '19', '16'], err: { 0: 'Ese es {a_4}: {4 · 4 − 1}.', 2: 'Restaste 1 antes de multiplicar: {4 · (5 − 1)}.' } },
    { t: 'regla', q: 'Una sucesión empieza en 3 y cumple {a_{n + 1} = 2a_n + 1}. ¿Cuál es el tercer término?', ok: 2, ops: ['7', '9', '15'], err: { 0: 'Ese es el segundo. Falta un paso más.', 1: 'Al 7 hay que multiplicarlo por 2 y sumarle 1.' } },
    { t: 'aritmetica', q: 'La sucesión 10, 13, 16, 19… suma siempre 3. ¿Cuál es el término 21?', ok: 0, ops: ['70', '73', '63'], err: { 1: 'Contaste 21 saltos. Hasta el lugar 21 hay 20.', 2: 'Falta el comienzo, y los saltos son 20.' } },
    { t: 'aritmetica', q: 'En una aritmética, el término 2 es 9 y el término 6 es 29. ¿Cuál es la diferencia?', ok: 1, ops: ['20', '5', '4'], err: { 0: 'Eso es lo que cambia en cuatro saltos.', 2: 'Esa es la cantidad de saltos.' } },
    { t: 'geometrica', q: '¿Cuál puede ser el comienzo de una sucesión geométrica?', ok: 2, ops: ['2, 6, 10', '1, 4, 9', '5, 10, 20'], err: { 0: 'Suma siempre 4: es aritmética.', 1: 'Los cocientes son 4 y 2,25: no se repiten.' } },
    { t: 'geometrica', q: 'Una geométrica empieza en 2 y tiene razón 5. ¿Cuál es el cuarto término?', ok: 0, ops: ['250', '1.250', '17'], err: { 1: 'Multiplicaste cuatro veces por 5. Son tres.', 2: 'Sumaste 5 en cada paso. Hay que multiplicar.' } },
    { t: 'sumarit', q: 'Una aritmética de 10 términos empieza en 4 y termina en 40. ¿Cuánto suman todos?', ok: 1, ops: ['440', '220', '44'], err: { 0: 'Falta dividir por 2.', 2: 'Ese es el primero más el último.' } },
    { t: 'sumarit', q: '¿Cuánto da 1 + 2 + 3 + … + 50?', ok: 2, ops: ['51', '2.550', '1.275'], err: { 0: 'Eso da cada pareja. Falta contar cuántas hay.', 1: 'Es el doble: contaste cada número dos veces.' } },
    { t: 'sumgeo', q: 'Si {S = 1 + 4 + 16 + 64}, ¿cuánto da {4S − S}?', ok: 0, ops: ['{256 − 1}', '{64 − 1}', '{4 · 85}'], err: { 1: 'En {4S} el último término es {4 · 64 = 256}.', 2: 'Eso es {4S}. Falta restar {S}.' } },
    { t: 'sumgeo', q: '¿Cuánto suman 3 + 6 + 12 + 24 + 48?', ok: 1, ops: ['48', '93', '127,5'], err: { 0: 'Ese es solo el último término.', 2: 'Usaste la fórmula de las aritméticas.' } },
    { t: 'equilibrio', q: '¿Qué ecuación da el equilibrio de {a_{n + 1} = 0,4a_n + 18}?', ok: 2, ops: ['{0,4x + 18 = 0}', '{0,4x = 18}', '{x = 0,4x + 18}'], err: { 0: 'Pediste que el término siguiente sea 0. Tiene que ser igual al anterior.', 1: 'Al restar {0,4x} queda {0,6x = 18}.' } },
    { t: 'equilibrio', q: 'Una sucesión con equilibrio 50 empieza en 90 y multiplica por 0,5 la distancia en cada paso. ¿Cuál es el segundo término?', ok: 0, ops: ['70', '45', '20'], err: { 1: 'Dividiste el 90. Se reduce a la mitad la distancia, que es 40.', 2: 'Esa es la distancia nueva. Falta sumarla al 50.' } },
    { t: 'reales', q: 'Redondeá 2,3476 a dos decimales.', ok: 1, ops: ['2,34', '2,35', '2,3'], err: { 0: 'Eso es truncar. La cifra que sigue es 7: el más cercano es mayor.', 2: 'Ese tiene un solo decimal.' } },
    { t: 'reales', q: '¿Qué es {√(20)}?', ok: 2, ops: ['4,47', 'Una cuenta sin resultado', 'Un número entre 4 y 5'], err: { 0: 'Es una aproximación: {4,47^2 = 19,9809}.', 1: 'Es un número real: tiene un lugar exacto en la recta.' } }
  ],

  examen: [
    { temas: ['regla', 'aritmetica'], q: ['En un mosaico, la figura 1 tiene 6 baldosas y cada figura tiene 4 más que la anterior.', ['Escribí la regla por recurrencia y el término general.', '¿Cuántas baldosas tiene la figura 35?', '¿Hay una figura con 100 baldosas? Justificá.']],
      res: ['<b>a)</b> {a_1 = 6}, {a_{n + 1} = a_n + 4}. Término general: {a_n = 6 + 4(n − 1)}, o {4n + 2}.', '<b>b)</b> {6 + 4 · 34 = 142}.', '<b>c)</b> {4n + 2 = 100} da {n = 24,5}. No es un natural: no hay.'], si: 'Escribe las dos reglas y en c busca el lugar.', no: 'Usar 35 saltos en lugar de 34.' },
    { temas: ['aritmetica'], q: ['Un estacionamiento cobra una entrada fija y siempre lo mismo por cada hora. Por 3 horas se pagan $5.500 y por 7 horas, $11.500.', ['¿Cuánto cuesta cada hora?', '¿Cuánto es la entrada fija?', '¿Cuánto se paga por 12 horas?']],
      res: ['<b>a)</b> En 4 horas aumenta {11.500 − 5.500 = 6.000}: cada hora cuesta $1.500.', '<b>b)</b> {5.500 − 3 · 1.500 = 1.000}. La entrada fija es $1.000.', '<b>c)</b> {1.000 + 12 · 1.500 = 19.000}: $19.000.'], si: 'Reparte la diferencia entre las 4 horas.', no: 'Dividir 11.500 por 7.' },
    { temas: ['geometrica'], q: ['Una foto se copia varias veces. Cada copia mide el 90 % del ancho de la anterior. La original mide 40 cm de ancho.', ['¿Cuánto mide la segunda copia?', 'Escribí el ancho después de {n} copias.', '¿Con cuántas copias mide menos de 25 cm por primera vez?']],
      res: ['<b>a)</b> {40 · 0,9^2 = 32,4} cm.', '<b>b)</b> {40 · 0,9^n}.', '<b>c)</b> Con 4 copias mide unos 26,2 cm y con 5, unos 23,6 cm. Hacen falta 5.'], si: 'Usa el factor 0,9 y prueba con potencias.', no: 'Restar 4 cm en cada copia.' },
    { temas: ['sumarit'], q: ['Un teatro tiene 18 filas. La primera tiene 14 asientos y cada fila, 2 más que la de adelante.', ['¿Cuántos asientos tiene la última fila?', '¿Cuántos asientos hay en total?']],
      res: ['<b>a)</b> {14 + 17 · 2 = 48}.', `<b>b)</b> {${fr('18 · (14 + 48)', 2)} = 558}.`], si: 'Calcula la última fila antes de sumar.', no: 'Multiplicar 18 por 14 o por 48.' },
    { temas: ['sumgeo'], q: ['Un ciclista recorre 10 km la primera semana y cada semana un 20 % más que la anterior.', ['¿Cuántos kilómetros recorre la cuarta semana?', '¿Cuántos recorre en total en 6 semanas? Redondeá a un decimal.', 'Otro empieza con 10 km y cada semana hace la mitad que la anterior. ¿Puede llegar a 25 km en total?']],
      res: ['<b>a)</b> {10 · 1,2^3 = 17,28} km.', `<b>b)</b> {10 · ${fr('1,2^6 − 1', '1,2 − 1')}} ≈ 99,3 km.`, `<b>c)</b> No. La suma no pasa de {${fr(10, '1 − 0,5')} = 20} km.`], si: 'Distingue el término de la suma.', no: 'En b, contestar con el término 6.' },
    { temas: ['equilibrio'], q: ['Un criadero tiene 400 peces. Cada mes se vende el 30 % y se agregan 90.', ['Escribí la regla que da la cantidad de un mes a partir del anterior.', '¿Cuál es la cantidad de equilibrio?', '¿La cantidad va a subir o a bajar? ¿Hasta dónde?']],
      res: ['<b>a)</b> {a_{n + 1} = 0,7a_n + 90}, con {a_1 = 400}.', '<b>b)</b> {x = 0,7x + 90}, así que {0,3x = 90} y {x = 300}.', '<b>c)</b> Baja. Sobran 100 respecto del equilibrio y esa distancia se multiplica por 0,7 cada mes: se acerca a 300.'], si: 'Usa 0,7 y explica con la distancia al equilibrio.', no: 'Multiplicar por 0,3.' }
  ]
});

CAPS[1].resumen = {
  regla: [
    ['Calcular un término de una sola vez', 'Reemplazás el lugar en la fórmula y hacés la cuenta.', 'Con {a_n = 5n + 2}, el término 10 es {5 · 10 + 2 = 52}.', '', 'Esa fórmula se llama término general.'],
    ['Pasar de un término al siguiente', 'Algunas reglas dicen qué hacerle a un término para obtener el que sigue. Hay que ir de a uno.', 'Empieza en 7 y suma 5: 7, 12, 17, 22…', '{a_1 = 7} y {a_{n + 1} = a_n + 5}', 'Se llama regla por recurrencia. {a_{n + 1}} es el término siguiente.'],
    ['Saber si un número está en la lista', 'Igualás la fórmula al número y buscás el lugar. Tiene que dar un natural.', '{5n + 2 = 137} da {n = 27}: está en el lugar 27.', '', 'Si da 4,5, por ejemplo, no está.']
  ],
  aritmetica: [
    ['Sumar siempre lo mismo', 'Para llegar a un lugar, partís del primero y das un salto menos que el número del lugar.', 'En 5, 9, 13, 17, 21, hasta el quinto hay cuatro saltos: {5 + 4 · 4 = 21}.', '{a_n = a_1 + (n − 1)d}', 'Se llama sucesión aritmética y {d} es la diferencia.'],
    ['Encontrar el salto con dos términos', 'Lo que cambió, repartido entre los saltos que hay de un lugar al otro.', 'El término 3 es 20 y el 8 es 55: {[55 − 20/8 − 3] = [35/5] = 7}.', '', 'Contá los saltos restando los lugares.']
  ],
  geometrica: [
    ['Multiplicar siempre por lo mismo', 'Partís del primero y multiplicás una vez menos que el número del lugar.', '80, 40, 20, 10, 5: el quinto es {80 · 0,5^4 = 5}.', '{a_n = a_1 · q^{n − 1}}', 'Se llama sucesión geométrica y {q} es la razón.'],
    ['Reconocerla', 'Dividís cada término por el anterior. El resultado tiene que repetirse.', '4, 12, 36: {[12/4] = 3} y {[36/12] = 3}.', '', 'Si lo que se repite es la resta, es aritmética.'],
    ['Un porcentaje que se repite', 'Perder el 20 % es quedarse con el 80 %: se multiplica por 0,8 cada vez.', 'Después de 3 veces: {600 · 0,8^3 = 307,2}.', '', 'Los porcentajes seguidos no se suman.']
  ],
  sumarit: [
    ['Sumar una lista que sube parejo', 'Sumás el primero y el último, multiplicás por la cantidad de términos y dividís por 2.', 'De 2 a 12 hay 6 términos: {[6 · (2 + 12)/2] = 42}.', '{S = [n · (a_1 + a_n)/2]}', 'Si no te dan el último término, calculalo primero.']
  ],
  sumgeo: [
    ['Sumar una lista que se multiplica', 'Multiplicás la suma por la razón y restás. Solo quedan dos términos.', '{S = 2 + 8 + 32 + 128}. Entonces {4S − S = 512 − 2} y {S = 170}.', '{S = a_1 · [q^n − 1/q − 1]}', 'Vale si {q} no es 1. El exponente es la cantidad de términos.'],
    ['Una suma con tope', 'Si cada término es una parte del anterior, la suma crece pero no pasa de un número.', '60 + 30 + 15 + 7,5 + … no pasa de {[60/1 − 0,5] = 120}.', 'El tope es {[a_1/1 − q]}', 'Vale si {q} está entre 0 y 1 y el primer término es positivo.']
  ],
  equilibrio: [
    ['La cantidad que no cambia', 'Es la cantidad en la que lo que sale es igual a lo que entra.', 'Sale la mitad y entran 50. Con 100 salen 50 y entran 50.', 'Con {a_{n + 1} = q · a_n + s}, se resuelve {x = q · x + s}', 'Se llama valor de equilibrio.'],
    ['¿Se acerca o se aleja?', 'En cada paso, la distancia al equilibrio se multiplica por la razón.', 'Con razón 0,5 falta 80, después 40, 20, 10: se acerca.', 'Si {0 < q < 1} se acerca. Si {q > 1} se aleja.', 'No depende de dónde empiece, salvo que empiece justo en el equilibrio.']
  ],
  reales: [
    ['Aproximar', 'Truncar es cortar. Redondear es elegir el más cercano.', '5,38516…: truncado, 5,38; redondeado, 5,39.', '', 'La aproximación no es el número: por eso se escribe ≈.'],
    ['Una raíz en la recta', 'La diagonal de un rectángulo se lleva a la recta con el compás.', '{4^2 + 2^2 = 20}: la diagonal de un rectángulo de 4 por 2 mide {√(20)}.', '', 'Está entre 4 y 5.']
  ]
};
CAPS[1].figs = { aritmetica: 0, geometrica: 0, sumarit: 0, equilibrio: 1, reales: 1 };
}
