// Capítulo 12. No editar acá: se arma con fuentes/armar.sh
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
const bino = (N, k, p) => comb(N, k) * p ** k * (1 - p) ** (N - k);
// Tres situaciones: la primera cumple las condiciones y va en el lugar que toque
const sit = [['Tirar un dado 6 veces y contar los números pares'], ['Sacar 4 bolillas sin devolverlas y contar las rojas', 'Al no devolver, lo que salió cambia lo que sigue.'], ['Tirar una moneda hasta que salga cara y contar los tiros', 'La cantidad de tiros no está fijada.']];
const orden3 = c => c === 0 ? [0, 1, 2] : c === 1 ? [1, 0, 2] : [1, 2, 0], mezcla3 = c => orden3(c).map(i => sit[i][0]), porque3 = (c, z) => sit[orden3(c)[z]][1];
CAPS[12] = conMat({
  num: 12, titulo: 'Probabilidad total y pruebas repetidas', corto: 'probabilidad total y pruebas repetidas',
  mapa: [['total', 'exactos'], ['vuelta', 'almenos'], ['azar', 'esperanza']],
  fuera: 'Queda afuera el problema de los cumpleaños (sección 4, página 158): si entra, estudialo del libro.',
  previo: 'Este capítulo usa árboles y probabilidad condicional, de Matemática 3, y <a href="#3">logaritmos</a> (capítulo 3).',
  pregunta: '¿se puede aprobar un examen contestando al azar?',

  temas: [
    {
      id: 'total', t: 'Probabilidad total', sec: 'Sección 1', pag: '153 a 155', antes: [],
      meta: 'Calcular una probabilidad sumando las ramas que sirven.',
      esencial: [
        ['Separá en casos que no se superpongan y cubran todo.', ''],
        ['A lo largo de una rama se multiplica.', 'Probabilidad del caso por probabilidad del suceso en ese caso.'],
        ['Después se suman las ramas que terminan en el suceso.', 'Es la probabilidad total.'],
        ['No es el promedio de los porcentajes.', 'Cada uno pesa según la parte que le toca.']
      ],
      fig: () => { let s = L(30, 90, 120, 45) + L(30, 90, 120, 135) + T(68, 58, '0,8') + T(68, 134, '0,2') + T(146, 49, 'A', 'f') + T(146, 139, 'B', 'f'); [[45, '0,1', '0,9', '0,08'], [135, '0,4', '0,6', '0,08']].forEach(([y, a, b, r]) => s += L(162, y, 236, y - 20) + L(162, y, 236, y + 20) + T(196, y - 18, a) + T(196, y + 27, b) + T(244, y - 16, 'tarde ' + r, 'f izq') + T(244, y + 25, 'a tiempo', 'izq')); return svg(340, 180, s, 'Árbol con dos ramas, A con 0,8 y B con 0,2. En A llega tarde el 0,1 y en B, el 0,4'); },
      ejemplo: {
        t: 'El 80 % de los pedidos va por la empresa A y el 20 %, por la B. Llegan tarde el 10 % de los de A y el 40 % de los de B. ¿Qué parte llega tarde?',
        pasos: [['{0,8 · 0,1 = 0,08}', 'Va por A y llega tarde.'], ['{0,2 · 0,4 = 0,08}', 'Va por B y llega tarde.'], ['{0,08 + 0,08 = 0,16}', 'Las dos ramas no se superponen: se suman.'], ['16 %', 'No es 25 %, el promedio: A lleva muchos más.']]
      },
      cuidado: 'Promediar 10 % y 40 % solo sirve si las dos empresas llevan la misma cantidad.',
      videos: [['emparejar-barras', 'Emparejar las barras']],
      ej: [
        { tipo: 'num', ini: [0.7, 0.2, 0.5], rnd: () => [elegir(0.6, 0.7, 0.8, 0.9), azar(1, 5) / 10, azar(5, 9) / 10], make: (a, u, v) => { const r = red(a * u + (1 - a) * v, 4), b = red(1 - a, 2); return {
          q: `Llueve con probabilidad ${n(b)}. Si llueve, el partido se suspende con probabilidad ${n(v)}; si no llueve, con ${n(u)}. ¿Qué probabilidad hay de que se suspenda?`, r, pistas: ['Hay dos maneras de que se suspenda.', `Con lluvia: {${n(b)} · ${n(v)} = ${n(red(b * v, 4))}}.`], err: errs(r, [red((u + v) / 2, 4), 'Promediaste. Los dos casos no pesan lo mismo.'], [red(u + v, 4), 'Falta multiplicar cada una por la probabilidad de su caso.'], [red(b * v, 4), 'Falta la otra rama.']), por: `{${n(b)} · ${n(v)} + ${n(a)} · ${n(u)} = ${n(r)}}.` }; } },
        { tipo: 'num', ini: [2, 3], rnd: () => [azar(2, 6), azar(2, 6)], make: (r, a) => ({
          q: `Una bolsa tiene ${r} fichas rojas y ${a} verdes. Se saca una, no se devuelve, y se saca otra. ¿Qué probabilidad tiene la segunda de ser roja?`, r: F(r, r + a), pistas: ['Separá según el color de la primera.', `{[${r}/${r + a}] · [${r - 1}/${r + a - 1}] + [${a}/${r + a}] · [${r}/${r + a - 1}]}.`], err: [[F(r - 1, r + a - 1), 'Eso es si la primera fue roja.'], [F(r, r + a - 1), 'Eso es si la primera fue verde.']], por: `Da igual que para la primera: {[${r}/${r + a}]}.` }) },
        { tipo: 'num', ini: [0.5, 0.3, 4, 6, 9], rnd: () => { const [a, b] = elegir([0.5, 0.3], [0.4, 0.4], [0.6, 0.3], [0.2, 0.5]); return [a, b, azar(1, 9), azar(1, 9), azar(1, 9)]; }, make: (a, b, x, y, z) => { const c = red(1 - a - b, 2), r = red(a * x + b * y + c * z, 4); return {
          q: `Tres imprentas hacen el ${100 * a} %, el ${100 * b} % y el ${n(red(100 * c))} % de los cuadernos. Salen con fallas el ${x} %, el ${y} % y el ${z} %, en ese orden. ¿Qué porcentaje del total sale con fallas?`, r, u: '%', pistas: ['Cada porcentaje pesa según la parte que hace esa imprenta.', `{${n(a)} · ${x} = ${n(red(a * x, 4))}} aporta la primera.`], err: errs(r, [red((x + y + z) / 3, 4), 'Promediaste. No hacen la misma cantidad.'], [x + y + z, 'Falta multiplicar por la parte de cada una.']), por: `{${n(red(a * x, 4))} + ${n(red(b * y, 4))} + ${n(red(c * z, 4))} = ${n(r)}}.` }; } },
        { tipo: 'op', ini: [4, 20], rnd: () => { const x = azar(2, 8); return [x, x + 2 * azar(5, 10)]; }, make: (x, y) => ({
          q: `En una sucursal falla el ${x} % de las ventas y en otra, el ${y} %. En total falla el ${(x + y) / 2} %. ¿Qué se puede decir?`, ok: 1, ops: ['Que la primera vende más', 'Que las dos venden lo mismo', 'Nada'], pistas: [`¿Dónde está ${(x + y) / 2} entre ${x} y ${y}?`, '¿Qué pasa si una vende más que la otra?'], err: [[0, `Entonces el total estaría más cerca de ${x}.`], [2, 'El lugar del total entre los dos dice cuánto pesa cada una.']], por: 'El total está justo en el medio: pesan igual.' }) },
        { tipo: 'txt', q: 'En una empresa, el 5 % de las mujeres y el 15 % de los varones llega en bicicleta. ¿Puede ser que en total llegue el 7 %?', modelo: 'Sí, si hay más mujeres que varones. El total siempre está entre 5 % y 15 %, y se acerca al porcentaje del grupo más numeroso. Con 80 % de mujeres da 0,8 · 5 + 0,2 · 15 = 7.', mirar: ['Dice que depende de cuántos hay en cada grupo.'] }
      ]
    },
    {
      id: 'vuelta', t: 'Teorema de Bayes', sec: 'Sección 2', pag: '155 y 156', antes: ['total'],
      meta: 'Ir del resultado a la causa.',
      esencial: [
        ['"Tarde dado B" y "B dado tarde" son dos preguntas distintas.', 'Cambia el total que se mira.'],
        ['Pensá en 1.000 casos y armá una tabla.', ''],
        ['Quedate solo con los que cumplen la condición.', 'Ese es el nuevo total.'],
        ['Con probabilidades: la rama que interesa, dividida por la suma de las que sirven.', 'Es el teorema de Bayes.']
      ],
      fig: () => tabla(['Empresa', 'Pedidos', 'Tarde'], [['A', '800', '80'], ['B', '200', '80'], ['Total', '1.000', '160']]),
      ejemplo: {
        t: 'Un pedido llegó tarde. ¿Qué probabilidad hay de que haya ido por B? Seguimos con las empresas A y B',
        pasos: [['de 1.000, van 800 por A y 200 por B', 'El 80 % y el 20 %.'], ['tarde: 80 de A y 80 de B', 'El 10 % de 800 y el 40 % de 200.'], ['{80 + 80 = 160}', 'El nuevo total: solo los que llegaron tarde.'], ['{[80/160] = 0,5}', 'La mitad de los que llegan tarde son de B.']]
      },
      cuidado: 'Un pedido de B llega tarde con probabilidad 0,4. Un pedido que llegó tarde es de B con probabilidad 0,5. No son lo mismo.',
      videos: [['dar-vuelta-la-pregunta', 'Dar vuelta la pregunta']],
      ej: [
        { tipo: 'op', ini: [90], rnd: () => [elegir(70, 80, 90)], make: q => ({
          q: `El ${q} % de los que tienen gripe tiene fiebre. ¿Qué dice eso?`, ok: 0, ops: [`De cada 100 con gripe, ${q} tienen fiebre`, `De cada 100 con fiebre, ${q} tienen gripe`, `El ${q} % de la gente tiene gripe y fiebre`], pistas: ['¿Cuál es el total: los que tienen gripe o los que tienen fiebre?', 'La condición es "tener gripe".'], err: [[1, 'Diste vuelta la condición: hay fiebre por muchas otras causas.'], [2, 'El total no es toda la gente, sino los que tienen gripe.']], por: 'La condición marca el total: los que tienen gripe.' }) },
        { tipo: 'num', ini: [30, 90], rnd: () => { const a = 10 * azar(1, 8); return [a, a + 10 * azar(1, 9)]; }, make: (a, t) => ({
          q: `De ${t} celulares con la pantalla rota, ${a} son de la marca X. Se elige uno con la pantalla rota. ¿Qué probabilidad hay de que sea X?`, r: F(a, t), pistas: ['¿Cuál es el total, con esa condición?', `Son ${a} de ${t}.`], err: [[F(t - a, t), 'Esos son los de otras marcas.'], [F(a, t - a), 'El total son todos los rotos, también los X.']], por: `{[${a}/${t}]}.` }) },
        { tipo: 'num', ini: [0.4, 0.5, 0.2], rnd: () => elegir([0.4, 0.5, 0.2], [0.2, 0.6, 0.1], [0.3, 0.8, 0.2], [0.1, 0.9, 0.1], [0.5, 0.3, 0.1], [0.25, 0.6, 0.2]).slice(), make: (a, u, v) => { const N = 1000, x = Math.round(N * a * u), y = Math.round(N * (1 - a) * v); return {
          q: `El ${100 * a} % de los mensajes es de trabajo. Tiene adjuntos el ${100 * u} % de los de trabajo y el ${100 * v} % de los demás. Llega uno con adjunto. ¿Qué probabilidad hay de que sea de trabajo?`, r: F(x, x + y), pistas: ['Pensá en 1.000 mensajes.', `Con adjunto: ${x} de trabajo y ${y} de los demás.`], err: [[F(Math.round(100 * u), 100), 'Esa es "adjunto dado trabajo". Está dada vuelta.'], [F(x, N), 'El total son los que tienen adjunto, no los 1.000.']], por: `{[${x}/${x} + ${y}] = [${x}/${x + y}]}.` }; } },
        { tipo: 'num', ini: [2, 98], rnd: () => [elegir(1, 2, 5), elegir(90, 95, 98)], make: (e, s) => { const x = e * s * 10 / 100 * 10 / 10, tot = 10000, en = tot * e / 100, pos = en * s / 100, fp = (tot - en) * 5 / 100; return {
          q: `Una falla aparece en el ${e} % de las máquinas. Una prueba la detecta el ${s} % de las veces, y da alarma por error en el 5 % de las sanas. De 10.000 máquinas, ¿cuántas dan alarma en total?`, r: pos + fp, pistas: [`Tienen la falla ${n(en)} y están sanas ${n(tot - en)}.`, `Alarmas de las que fallan: ${n(pos)}. ¿Y de las sanas?`], err: errs(pos + fp, [pos, 'Faltan las alarmas por error.'], [fp, 'Faltan las que sí tienen la falla.']), por: `{${pos} + ${fp} = ${pos + fp}}. De esas, solo ${n(pos)} tienen la falla.` }; } },
        { tipo: 'txt', q: 'El 95 % de los que ganaron la lotería jugaba todas las semanas. Alguien concluye que jugar todas las semanas da casi seguro el premio. ¿Qué le corregirías?', modelo: 'Se dio vuelta la condición. El 95 % habla de los que ganaron: de ellos, casi todos jugaban siempre. Para saber si conviene hay que mirar a todos los que juegan siempre, y de esos gana una parte mínima.', mirar: ['Distingue los dos totales.', 'Dice cuál es la condición.'] }
      ]
    },
    {
      id: 'exactos', t: 'Pruebas repetidas: cantidad exacta de éxitos', sec: 'Sección 3', pag: '156 y 157', antes: [],
      meta: 'Calcular la probabilidad de tener exactamente {k} éxitos en {n} pruebas.',
      esencial: [
        ['Primero, una lista con {k} éxitos.', 'Su probabilidad es {p^k · (1 − p)^{n − k}}.'],
        ['Después, cuántas listas hay.', '{(n|k)}: los lugares de los éxitos.'],
        ['Se multiplica, porque todas tienen la misma probabilidad.', '{(n|k) · p^k · (1 − p)^{n − k}}'],
        ['Hacen falta tres condiciones.', 'Cantidad de pruebas fija, misma probabilidad en todas y pruebas independientes.'],
        ['Las probabilidades de 0 a {n} éxitos suman 1.', '']
      ],
      fig: () => { let s = ''; for (let i = 0; i < 6; i++) { const l = ['1100', '1010', '1001', '0110', '0101', '0011'][i], x0 = 20 + (i % 3) * 110, y = 22 + Math.floor(i / 3) * 34; [...l].forEach((c, j) => s += C(x0 + j * 20, y, 7, c === '1' ? 'n' : 'b')); } return svg(340, 78, s, 'Las seis listas de cuatro pruebas con dos éxitos'); },
      ejemplo: {
        t: 'Un semáforo está en verde con probabilidad 0,6. En 4 pasadas independientes, ¿qué probabilidad hay de encontrarlo en verde exactamente 2 veces?',
        pasos: [['{0,6^2 · 0,4^2 = 0,0576}', 'Una lista con dos verdes y dos que no.'], ['{(4|2) = 6}', 'Las listas con dos verdes.'], ['{6 · 0,0576 = 0,3456}', 'Todas valen lo mismo y no se superponen.']],
        fin: 'Casi 35 %.'
      },
      cuidado: 'No te olvides de los que no son éxito: {0,6^2} solo no alcanza.',
      videos: [['diez-listas', 'Diez listas iguales']],
      ej: [
        { tipo: 'num', ini: [5, 2], rnd: () => { const N = azar(3, 8); return [N, azar(1, N - 1)]; }, make: (N, k) => ({
          q: `¿Cuántas listas de ${N} intentos tienen exactamente ${k} ${k === 1 ? 'acierto' : 'aciertos'}?`, r: comb(N, k), pistas: ['Elegí los lugares de los aciertos.', `{(${N}|${k})}.`], err: errs(comb(N, k), [2 ** N, 'Esas son todas las listas.'], [N * k, 'Es un número combinatorio.']), por: `{(${N}|${k}) = ${comb(N, k)}}.` }) },
        { tipo: 'num', ini: [3, 2, 0.8], rnd: () => { const N = elegir(3, 4); return [N, azar(1, N - 1), elegir(0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9)]; }, make: (N, k, pr) => { const q = red(1 - pr, 2), r = red(bino(N, k, pr), 4); return {
          q: `Un arquero ataja cada penal con probabilidad ${n(pr)}, en forma independiente. ¿Qué probabilidad hay de que ataje exactamente ${k} de ${N}?`, r, pistas: [`Una lista: ${k} ${k === 1 ? 'factor' : 'factores'} ${n(pr)} y ${N - k} ${N - k === 1 ? 'factor' : 'factores'} ${n(q)}.`, `Hay {(${N}|${k}) = ${comb(N, k)}} listas.`], err: errs(r, [red(pr ** k * q ** (N - k), 4), `Esa es la de una sola lista. Hay ${comb(N, k)}.`], [red(comb(N, k) * pr ** k, 4), 'Faltan los penales que no ataja.'], [red(pr ** k, 4), 'Faltan los que no ataja y la cantidad de listas.']), por: `{${comb(N, k)} · ${n(pr)}${k > 1 ? "^" + k : ""} · ${n(q)}${N - k > 1 ? "^" + (N - k) : ""} = ${n(r)}}.` }; } },
        { tipo: 'op', ini: [1], rnd: () => [azar(0, 2)], make: c => ({
          q: '¿En cuál se puede usar la cuenta de los éxitos repetidos?', ok: c, ops: mezcla3(c), pistas: ['Revisá las tres condiciones: cantidad fija, misma probabilidad, independencia.', 'En dos de ellas falla una condición.'], err: [0, 1, 2].filter(z => z !== c).map(z => [z, porque3(c, z)]), por: 'Son 6 tiros, con la misma probabilidad, y uno no cambia al otro.' }) },
        { tipo: 'num', ini: [4], rnd: () => [azar(3, 8)], make: N => ({
          q: `Se tira una moneda ${N} veces. ¿Qué probabilidad hay de que salga exactamente una cara? Escribila como fracción.`, r: F(N, 2 ** N), pistas: ['¿En cuántas listas hay una sola cara?', `En total hay {2^${N} = ${2 ** N}} listas.`], err: [[F(1, 2 ** N), `Esa es la de una sola lista. La cara puede estar en ${N} lugares.`], [F(1, N), `Las listas son {2^${N}}, no ${N}.`]], por: `{[${N}/${2 ** N}]}.` }) },
        { tipo: 'txt', q: 'Se sacan 3 cartas de un mazo sin devolverlas y se cuentan los ases. ¿Por qué no sirve la cuenta de pruebas repetidas?', modelo: 'Porque las pruebas no son independientes. Al no devolver la carta, cambia lo que queda en el mazo y también la probabilidad de sacar un as en la siguiente.', mirar: ['Nombra la independencia.', 'Dice qué cambia de una carta a otra.'] }
      ]
    },
    {
      id: 'almenos', t: 'Probabilidad de al menos un éxito', sec: 'Sección 4', pag: '157 y 158', antes: ['exactos'],
      meta: 'Calcular la probabilidad de al menos un éxito y despejar cuántas pruebas hacen falta.',
      esencial: [
        ['Lo contrario de "al menos uno" es "ninguno".', ''],
        ['Ninguno en {n} pruebas: {(1 − p)^n}.', 'Todas tienen que salir sin éxito.'],
        ['Al menos uno: {1 − (1 − p)^n}.', ''],
        ['Para saber cuántas pruebas hacen falta, despejá el exponente con logaritmos.', 'O probá con la calculadora.'],
        ['Nunca llega a 1, y no hay memoria.', 'Haber fallado antes no cambia la próxima.']
      ],
      ejemplo: {
        t: 'Una máquina de peluches da premio con probabilidad 0,2. ¿Cuántas veces hay que jugar para tener 0,9 o más de sacar alguno?',
        pasos: [['{0,8^n ≤ 0,1}', 'La probabilidad de no sacar ninguno.'], ['{n ≥ [log 0,1/log 0,8]}', 'Al dividir por {log 0,8}, que es negativo, la desigualdad se da vuelta.'], ['{n ≥} 10,3…', 'Lo que da la calculadora.'], ['11 veces', 'Con 10 no alcanza: {0,8^10} ≈ 0,107.']]
      },
      cuidado: 'Con probabilidad 0,2, jugar 5 veces no asegura un premio. La probabilidad es {1 − 0,8^5} ≈ 0,67.',
      videos: [['al-menos-un-seis', 'Al menos un 6']],
      ej: [
        { tipo: 'num', ini: [0.3, 2], rnd: () => [elegir(0.1, 0.2, 0.3, 0.4, 0.5, 0.6), azar(2, 4)], make: (pr, k) => { const q = red(1 - pr, 2), r = red(1 - q ** k, 4); return {
          q: `Una semilla germina con probabilidad ${n(pr)}. Se plantan ${k}, independientes. ¿Qué probabilidad hay de que germine al menos una?`, r, pistas: ['Calculá la probabilidad de que no germine ninguna.', `{${n(q)}^${k} = ${n(red(q ** k, 4))}}.`], err: errs(r, [red(q ** k, 4), 'Esa es la de que no germine ninguna.'], [red(k * pr, 4), 'No se suman: pueden germinar varias a la vez.'], [red(pr ** k, 4), 'Esa es la de que germinen todas.']), por: `{1 − ${n(red(q ** k, 4))} = ${n(r)}}.` }; } },
        { tipo: 'num', ini: [0.5, 0.9], rnd: () => [elegir(0.1, 0.2, 0.25, 0.3, 0.4, 0.5), elegir(0.8, 0.9, 0.99)], make: (pr, m) => { const q = red(1 - pr, 2), k = Math.ceil(Math.log(1 - m) / Math.log(q) - 1e-9); return {
          q: `Un botón responde con probabilidad ${n(pr)} cada vez que se aprieta. ¿Cuántas veces hay que apretarlo, como mínimo, para que responda alguna con probabilidad ${n(m)} o más?`, r: k, pistas: [`Hace falta que {${n(q)}^n ≤ ${n(red(1 - m, 2))}}.`, `Dividí {log ${n(red(1 - m, 2))}} por {log ${n(q)}} y redondeá hacia arriba.`], err: errs(k, [k - 1, 'Con esas no llega. Hay que redondear hacia arriba.'], [Math.ceil(m / pr), 'Las probabilidades no se suman.'], [k + 1, 'Alcanza con una menos.']), por: `{${n(q)}^${k}} ≈ ${n(red(q ** k, 3))}, y con ${k - 1} todavía da ${n(red(q ** (k - 1), 3))}.` }; } },
        { tipo: 'op', ini: [8], rnd: () => [azar(6, 15)], make: k => ({
          q: `Una moneda equilibrada salió ceca ${k} veces seguidas. ¿Qué probabilidad tiene de salir cara en el próximo tiro?`, ok: 1, ops: ['Más de 0,5, porque ya le toca', '0,5', `{0,5^{${k + 1}}}`], pistas: ['¿La moneda recuerda lo que pasó?', 'Los tiros son independientes.'], err: [[0, 'No hay memoria: lo que salió antes no cambia el próximo tiro.'], [2, `Esa es la de una lista fija de ${k + 1} tiros, antes de empezar.`]], por: 'Cada tiro es independiente de los anteriores.' }) },
        { tipo: 'num', ini: [0.36], rnd: () => [elegir(0.19, 0.36, 0.51, 0.64, 0.75, 0.84, 0.91, 0.96)], make: r => { const q = red(Math.sqrt(1 - r), 4); return {
          q: `Con dos intentos independientes, la probabilidad de lograrlo al menos una vez es ${n(r)}. ¿Cuál es la probabilidad en cada intento?`, r: red(1 - q, 4), pistas: [`No lograrlo en ninguno de los dos: {1 − ${n(r)} = ${n(red(1 - r, 4))}}.`, `¿Qué número al cuadrado da ${n(red(1 - r, 4))}?`], err: errs(red(1 - q, 4), [q, 'Esa es la de no lograrlo.'], [r / 2, 'No es la mitad: las probabilidades no se suman.'], [red(Math.sqrt(r), 4), 'Esa sería si hubiera que lograrlo las dos veces.']), por: `{√(${n(red(1 - r, 4))}) = ${n(q)}} es la de no lograrlo.` }; } },
        { tipo: 'txt', q: 'Una rifa tiene un premio cada 10 números. Alguien compra un número en 10 rifas distintas y dice que va a ganar seguro. ¿Qué le dirías?', modelo: 'Que no es seguro. En cada rifa pierde con probabilidad 0,9, y las diez las pierde con 0,9 a la 10, casi 0,35. Entonces gana alguna con probabilidad 0,65, más o menos.', mirar: ['Calcula la probabilidad de no ganar ninguna.', 'Dice que no es seguro.'] }
      ]
    },
    {
      id: 'azar', t: 'Decisiones con probabilidad', sec: 'Sección 5', pag: '159 y 160', antes: ['almenos'],
      meta: 'Medir qué tan raro sería un resultado si solo actuara el azar.',
      esencial: [
        ['Suponé que todo pasó por azar.', ''],
        ['Calculá la probabilidad de un resultado así o más extremo.', 'Si acertó 5, se suman 5, 6, 7…'],
        ['Si es muy chica, el azar cuesta de creer.', 'Raro no es imposible.'],
        ['Con muchos intentos, el mismo porcentaje convence más.', ''],
        ['Si prueban muchas personas, alguna acierta por azar.', '']
      ],
      fig: () => { const v = [1, 6, 15, 20, 15, 6, 1]; let s = L(20, 130, 326, 130); v.forEach((h, i) => s += R(28 + i * 42, 130 - h * 5, 32, h * 5, i >= 5 ? 'n' : 'cl') + T(44 + i * 42, 146, i) + T(44 + i * 42, 124 - h * 5, h)); return svg(340, 156, s, 'Cantidad de listas con 0 a 6 aciertos: 1, 6, 15, 20, 15, 6 y 1, sobre 64. Están marcadas las de 5 y 6'); },
      ejemplo: {
        t: 'Alguien dice que adivina caras y cecas. Acierta 5 de 6. ¿Pudo ser azar?',
        pasos: [['{2^6 = 64} listas iguales de probables', 'Si adivina al azar, cada acierto tiene probabilidad 0,5.'], ['{(6|5) = 6} y {(6|6) = 1}', 'Listas con 5 aciertos y con 6.'], ['{[6 + 1/64]} ≈ 0,11', '5 o más: también cuenta el resultado más extremo.'], ['pudo ser azar', 'Pasaría 11 de cada 100 veces. No es raro.']]
      },
      cuidado: 'El número no es la probabilidad de que adivine. Es la probabilidad de un resultado así si solo actuara el azar.',
      videos: [['pudo-ser-azar', '¿Pudo ser azar?']],
      ej: [
        { tipo: 'num', ini: [5], rnd: () => [azar(3, 9)], make: N => ({
          q: `¿Qué probabilidad hay de acertar por azar los ${N} de ${N} resultados de cara o ceca? Escribila como fracción.`, r: F(1, 2 ** N), pistas: ['¿Cuántas listas de resultados hay?', '¿Cuántas de esas son la correcta?'], err: [[F(1, 2 * N), 'Las opciones se multiplican entre sí.'], [F(N, 2 ** N), 'Hay una sola lista con todos los aciertos.']], por: `{[1/2^${N}] = [1/${2 ** N}]}.` }) },
        { tipo: 'num', ini: [7], rnd: () => [azar(4, 9)], make: N => ({
          q: `Contestando con una moneda ${N} preguntas de verdadero o falso, ¿qué probabilidad hay de acertar ${N - 1} o más? Escribila como fracción.`, r: F(N + 1, 2 ** N), pistas: [`Sumá las listas con ${N - 1} aciertos y con ${N}.`, `Con ${N - 1} aciertos hay ${N} listas.`], err: [[F(N, 2 ** N), `Falta sumar la de ${N} aciertos.`], [F(1, 2 ** N), `Esa es solo la de ${N} aciertos.`]], por: `{[${N} + 1/${2 ** N}] = [${N + 1}/${2 ** N}]}.` }) },
        { tipo: 'op', ini: [6, 8], rnd: () => { const k = elegir(3, 6, 9); return [k, k / 3 * 4]; }, make: (a, N) => ({
          q: `Lola acertó ${a} de ${N} y Teo, ${10 * a} de ${10 * N}, contestando sí o no. ¿Qué resultado es más difícil de explicar por azar?`, ok: 2, ops: ['El de Lola', 'Los dos igual, porque es el mismo porcentaje', 'El de Teo'], pistas: ['¿En cuál es más fácil tener un golpe de suerte?', 'Con muchos intentos, el porcentaje se acerca al 50 % si es azar.'], err: [[0, 'Con pocos intentos es más fácil lejos del 50 %.'], [1, 'El porcentaje es el mismo, pero la cantidad de intentos cambia todo.']], por: 'Con más intentos, el azar rara vez se aleja tanto del 50 %.' }) },
        { tipo: 'num', ini: [0.02, 300], rnd: () => [elegir(0.01, 0.02, 0.03, 0.05), 100 * azar(2, 10)], make: (pr, N) => ({
          q: `Un resultado tiene probabilidad ${n(pr)} por azar. Si ${n(N)} personas hacen la prueba contestando al azar, ¿cuántas esperarías que lo logren?`, r: red(pr * N, 4), pistas: [`De cada 100 lo logran ${n(red(100 * pr))}.`, `{${n(pr)} · ${N}}.`], err: errs(red(pr * N, 4), [red(100 * pr, 4), 'Eso es de cada 100.'], [0, 'Es raro para una persona, pero son muchas.']), por: `{${n(pr)} · ${N} = ${n(red(pr * N, 4))}}: con tanta gente no sorprende.` }) },
        { tipo: 'txt', q: '¿Por qué, si alguien acertó 7 de 8, se suma también la probabilidad de acertar 8?', modelo: 'Porque acertar 8 nos habría sorprendido todavía más. La pregunta es qué tan seguido el azar da un resultado que sorprenda al menos tanto como el que vimos.', mirar: ['Habla de resultados más extremos.'] }
      ]
    },
    {
      id: 'esperanza', t: 'Valor esperado de un juego', sec: 'Sección 5', pag: '159 y 160', antes: ['almenos'], neg: true,
      meta: 'Calcular cuánto se gana o se pierde en promedio y decidir si un juego conviene.',
      esencial: [
        ['El valor esperado es el promedio al que se acerca un resultado cuando se repite muchas veces.', 'También se llama esperanza.'],
        ['Multiplicá cada valor por su probabilidad y sumá.', 'Las probabilidades tienen que sumar 1.'],
        ['Para saber si conviene, restá lo que cuesta jugar.', 'Negativo: a la larga se pierde.'],
        ['No es lo que sale en una jugada.', 'Puede ser un número que nunca sale.']
      ],
      fig: () => { let s = ''; [5, 1, 1, 1, 0, 0, 0, 0, 0, 0].forEach((v, i) => s += C(26 + i * 32, 26, 14, v === 5 ? 'g' : v ? 'cl' : 'b') + T(26 + i * 32, 31, v || 0, 'f')); return svg(340, 66, s + T(170, 60, 'lo que paga cada bolita, en miles de pesos'), 'Diez bolitas: una paga 5, tres pagan 1 y seis pagan 0'); },
      ejemplo: {
        t: 'De 10 bolitas, 1 paga $5.000, 3 pagan $1.000 y 6 no pagan. Jugar cuesta $1.000. ¿Conviene?',
        pasos: [['0,1; 0,3 y 0,6', 'Las probabilidades. Suman 1.'], ['{5.000 · 0,1 + 1.000 · 0,3}', 'Cada premio por su probabilidad. Los de 0 no suman.'], ['{500 + 300 = 800}', 'Se cobran $800 por jugada, en promedio.'], ['{800 − 1.000 = −200}', 'A la larga se pierden $200 por jugada.']]
      },
      cuidado: 'No promedies los premios sin mirar cuántas veces sale cada uno. {[5.000 + 1.000 + 0/3] = 2.000} no sirve: el premio grande sale poco.',
      videos: [['conviene-jugar', '¿Conviene jugar?']],
      ej: [
        { tipo: 'num', ini: [2, 3, 4000, 1000], rnd: () => { let l; do l = [azar(1, 3), azar(2, 4), azar(3, 9) * 1000, azar(1, 2) * 1000]; while (l[0] === 1 && l[1] === 3 && l[2] === 5000); return l; }, make: (a, b, A_, B_) => { const r = (a * A_ + b * B_) / 10; return {
          q: `De 10 tarjetas, ${a} ${a > 1 ? 'dan' : 'da'} $${n(A_)}, ${b} dan $${n(B_)} y el resto, nada. Se saca una al azar. ¿Cuál es el valor esperado?`, r, u: 'pesos', pistas: ['¿Qué probabilidad tiene cada premio?', `{${n(A_)} · ${n(a / 10)} + ${n(B_)} · ${n(b / 10)}}.`], err: errs(r, [A_ + B_, 'Cada premio se multiplica por su probabilidad.'], [a * A_ + b * B_, 'Eso se cobra con las 10 tarjetas juntas. Falta dividir por 10.']), por: `{${n(A_ * a / 10)} + ${n(B_ * b / 10)} = ${n(r)}}.` }; } },
        { tipo: 'num', ini: [500, 100000, 300], rnd: () => { let l; do l = [elegir(50, 200, 250, 500), azar(4, 12) * 10000, azar(2, 9) * 100]; while (l[1] / l[0] === l[2]); return l; }, make: (N_, P_, c) => { const r = P_ / N_ - c; return {
          q: `Una rifa tiene ${N_} números a $${n(c)} cada uno y un solo premio de $${n(P_)}. ¿Cuánto gana en promedio quien compra un número? Si pierde, poné el signo menos.`, r, u: 'pesos', pistas: ['¿Cuánto cobra en promedio?', `{[${n(P_)}/${N_}] = ${n(P_ / N_)}}. Restale el precio.`], err: errs(r, [P_ / N_, 'Eso es lo que cobra. Falta restar lo que pagó.'], [P_ - c, 'Eso gana si sale su número. Falta promediar con las otras veces.']), por: `{${n(P_ / N_)} − ${n(c)} = ${n(r)}}.` }; } },
        { tipo: 'num', ini: [0.2, 6000], rnd: () => { let l; do l = [elegir(.1, .2, .25, .4, .5), azar(2, 12) * 1000]; while (l[0] * l[1] % 100); return l; }, make: (q, A_) => ({
          q: `En un juego se cobran $${n(A_)} con probabilidad ${n(q)} y nada en los otros casos. ¿Cuánto tendría que costar para que fuera justo?`, r: q * A_, u: 'pesos', pistas: ['Justo quiere decir que en promedio no se gana ni se pierde.', 'El precio justo es el valor esperado de lo que se cobra.'], err: errs(q * A_, [A_, 'Eso se cobra solo cuando se gana.'], [A_ / 2, 'Usá la probabilidad: no siempre es la mitad de las veces.']), por: `{${n(A_)} · ${n(q)} = ${n(q * A_)}}.` }) },
        { tipo: 'op', ini: [-150], rnd: () => [elegir(-300, -200, -150, -80, 0, 50, 120, 250)], make: v => { const ok = v < 0 ? 2 : v ? 0 : 1; return {
          q: `La ganancia esperada de un juego es {${n(v)}} pesos por jugada. ¿Qué quiere decir?`, ok, ops: ['A la larga se gana', 'A la larga queda parejo', 'A la larga se pierde'], pistas: ['Es un promedio de muchas jugadas.', '¿Qué signo tiene?'], err: [0, 1, 2].filter(i => i !== ok).map(i => [i, `El promedio es ${v < 0 ? 'negativo: se pierde' : v ? 'positivo: se gana' : '0: no se gana ni se pierde'}.`]), por: v ? `En 1.000 jugadas es de esperar ${v < 0 ? 'perder' : 'ganar'} cerca de $${n(Math.abs(v) * 1000)}.` : 'Es un juego justo.' }; } },
        { tipo: 'txt', q: 'Un juego tiene ganancia esperada de −$100. Una persona jugó una vez y ganó $3.000. ¿Eso contradice la cuenta?', modelo: 'No. El valor esperado es un promedio de muchas jugadas, no lo que sale en una. En una sola se puede ganar. Si juega cientos de veces, lo esperable es que pierda cerca de $100 por jugada.', mirar: ['Distingue una jugada del promedio.', 'Dice qué pasa con muchas repeticiones.'] }
      ]
    }
  ],

  diag: [
    { t: 'total', q: 'El 90 % va en colectivo y el 10 %, en auto. Llega tarde el 20 % de los primeros y el 10 % de los segundos. ¿Cuántos llegan tarde en total?', ok: 1, ops: ['15 %', '19 %', '30 %'], err: { 0: 'Promediaste. Van muchos más en colectivo.', 2: 'Falta multiplicar por la parte de cada grupo.' } },
    { t: 'total', q: 'En un árbol, ¿qué se hace a lo largo de una rama?', ok: 0, ops: ['Se multiplica', 'Se suma', 'Se promedia'], err: { 1: 'Se suman las ramas distintas que sirven.', 2: 'En un árbol no se promedia.' } },
    { t: 'vuelta', q: 'De 40 alarmas, 10 fueron por robos. ¿Qué probabilidad hay de que una alarma sea por un robo?', ok: 2, ops: ['{[10/30]}', '{[30/40]}', '{[10/40]}'], err: { 0: 'El total son las 40 alarmas.', 1: 'Esas no fueron por robos.' } },
    { t: 'vuelta', q: 'El 80 % de los perros de un refugio son mestizos. ¿Se puede asegurar que el 80 % de los mestizos son del refugio?', ok: 1, ops: ['Sí, es lo mismo', 'No, se dio vuelta la condición', 'Sí, si el refugio es grande'], err: { 0: 'El total cambia: antes eran los del refugio y ahora, los mestizos.', 2: 'El tamaño no cambia que son dos preguntas distintas.' } },
    { t: 'exactos', q: 'Se tira una moneda 3 veces. ¿Qué probabilidad hay de exactamente 2 caras?', ok: 0, ops: ['{[3/8]}', '{[2/3]}', '{[1/8]}'], err: { 1: 'Hay 8 listas, y 3 tienen dos caras.', 2: 'Esa es la de una sola lista. Hay 3.' } },
    { t: 'exactos', q: '¿Qué cuenta el número combinatorio en las pruebas repetidas?', ok: 2, ops: ['La probabilidad de cada lista', 'La cantidad de pruebas', 'Cuántas listas tienen esa cantidad de éxitos'], err: { 0: 'Eso sale de multiplicar las probabilidades.', 1: 'Esa es {n}.' } },
    { t: 'almenos', q: 'Una lámpara falla con probabilidad 0,1. De dos independientes, ¿qué probabilidad hay de que falle al menos una?', ok: 1, ops: ['0,2', '0,19', '0,01'], err: { 0: 'No se suman: pueden fallar las dos.', 2: 'Esa es la de que fallen las dos.' } },
    { t: 'almenos', q: 'Se repite muchas veces una prueba con probabilidad 0,3. ¿La de tener al menos un éxito llega a 1?', ok: 0, ops: ['Se acerca, pero no llega', 'Sí, a la cuarta', 'Sí, a la décima'], err: { 1: 'Las probabilidades no se suman.', 2: 'Siempre queda alguna probabilidad de no lograrlo.' } },
    { t: 'azar', q: 'Alguien acierta 9 de 10. ¿Qué probabilidad se calcula para decidir si pudo ser azar?', ok: 2, ops: ['La de acertar exactamente 9', 'La de acertar 9 o menos', 'La de acertar 9 o más'], err: { 0: 'También cuentan los resultados más extremos.', 1: 'Esos no sorprenden tanto como el que pasó.' } },
    { t: 'azar', q: 'Un resultado tiene probabilidad 0,001 por azar. ¿Qué se puede decir?', ok: 1, ops: ['Que no fue azar', 'Que por azar sería muy raro', 'Que fue azar'], err: { 0: 'Raro no es imposible.', 2: 'Es posible, pero no se puede asegurar.' } },
    { t: 'esperanza', q: 'Se cobran $1.000 con probabilidad 0,3 y nada en los otros casos. ¿Cuál es el valor esperado?', ok: 1, ops: ['$1.000', '$300', '$500'], err: { 0: 'Eso se cobra solo 3 de cada 10 veces.', 2: 'Las dos posibilidades no tienen la misma probabilidad.' } },
    { t: 'esperanza', q: 'El valor esperado de un juego es de $700. ¿Qué quiere decir?', ok: 0, ops: ['Que en muchas jugadas se cobran cerca de $700 por jugada', 'Que en cada jugada se cobran $700', 'Que lo más probable es cobrar $700'], err: { 1: 'Es un promedio. En una jugada puede salir otra cosa.', 2: 'Puede ser que nunca se cobre justo $700.' } }
  ],

  examen: [
    { temas: ['total', 'vuelta'], q: ['Una verdulería compra el 70 % de los tomates a un productor y el 30 % a otro. Llegan golpeados el 4 % de los del primero y el 12 % de los del segundo.', ['¿Qué porcentaje llega golpeado?', 'Un tomate está golpeado. ¿Qué probabilidad hay de que sea del segundo?']],
      res: ['<b>a)</b> {0,7 · 0,04 + 0,3 · 0,12 = 0,028 + 0,036 = 0,064}: 6,4 %.', '<b>b)</b> De 1.000, llegan golpeados 28 y 36: {[36/64] = 0,5625}.'], si: 'Cambia el total en la segunda pregunta.', no: 'Contestar 8 % y 12 %.' },
    { temas: ['vuelta'], q: ['De cada 1.000 personas, 50 tienen una alergia. Un análisis la detecta en 45 de esas 50, y da positivo por error en 95 de las otras 950.', ['¿Cuántos análisis dan positivo?', '¿Qué probabilidad hay de tener la alergia si dio positivo?', '¿Es lo mismo que la probabilidad de dar positivo si se tiene?']],
      res: ['<b>a)</b> {45 + 95 = 140}.', '<b>b)</b> {[45/140]} ≈ 0,32.', '<b>c)</b> No. Esa es {[45/50] = 0,9}.'], si: 'Distingue los dos totales.', no: 'Contestar 0,9 en b.' },
    { temas: ['exactos'], q: ['Una app reconoce una voz con probabilidad 0,9. Se prueba 4 veces, en forma independiente.', ['¿Qué probabilidad hay de que la reconozca las 4 veces?', '¿Y exactamente 3?', '¿Qué suponés al usar esta cuenta?']],
      res: ['<b>a)</b> {0,9^4 = 0,6561}.', '<b>b)</b> {(4|3) · 0,9^3 · 0,1 = 4 · 0,0729 = 0,2916}.', '<b>c)</b> Que la probabilidad es la misma cada vez y que una prueba no cambia la otra.'], si: 'Cuenta las 4 listas y el factor 0,1.', no: 'Dar {0,9^3} como respuesta de b.' },
    { temas: ['almenos'], q: ['Una vacante recibe respuesta con probabilidad 0,15 por cada currículum enviado. Suponé independencia.', ['¿Qué probabilidad hay de recibir alguna respuesta con 5 envíos?', '¿Cuántos envíos hacen falta para que sea de 0,9 o más?']],
      res: ['<b>a)</b> {1 − 0,85^5} ≈ 0,56.', '<b>b)</b> {0,85^n ≤ 0,1}: {[log 0,1/log 0,85]} ≈ 14,2. Hacen falta 15.'], si: 'Redondea hacia arriba y lo comprueba.', no: 'Multiplicar {5 · 0,15}.' },
    { temas: ['exactos', 'almenos'], q: ['Se tira un dado 3 veces.', ['¿Qué probabilidad hay de que no salga ningún 5?', '¿De que salga exactamente uno?', '¿De que salga al menos uno?']],
      res: ['<b>a)</b> {([5/6])^3 = [125/216]}.', '<b>b)</b> {3 · [1/6] · [25/36] = [75/216]}.', '<b>c)</b> {1 − [125/216] = [91/216]}.'], si: 'Diferencia "exactamente" de "al menos".', no: 'Contestar {[3/6]}.' },
    { temas: ['azar'], q: ['Alguien dice que reconoce si un café tiene azúcar o edulcorante. Acierta 8 de 9.', ['¿Qué probabilidad hay de acertar 8 o más por azar?', '¿Le creerías?', 'Si 200 personas hicieran la prueba al azar, ¿cuántas lo lograrían, más o menos?']],
      res: ['<b>a)</b> {[9 + 1/512]} ≈ 0,02.', '<b>b)</b> Por azar es raro: 2 de cada 100. Conviene repetir la prueba.', '<b>c)</b> Unas 4: {200 · [10/512]} ≈ 3,9.'], si: 'Suma el caso de 9 aciertos e interpreta.', no: 'Decir que está probado que lo reconoce.' }
  ]
});

CAPS[12].resumen = resumenM4({
  total: [
    ['Sumar las ramas que sirven', 'Separás en casos. En cada uno multiplicás su parte por lo que pasa ahí, y sumás.', '80 % por A con 10 % tarde y 20 % por B con 40 % tarde: {0,08 + 0,08 = 0,16}.', '{P(S) = P(A) · P(S dado A) + P(B) · P(S dado B)}', 'Los casos no se superponen y cubren todo. No es un promedio común.']
  ],
  vuelta: [
    ['Cambia el total', 'Si ya sabés el resultado, el total son solo los que lo cumplen.', 'De 160 pedidos tarde, 80 son de B: {[80/160] = 0,5}.', '{P(A dado S) = [P(A) · P(S dado A)/P(S)]}', 'Pensar en 1.000 casos ayuda.']
  ],
  exactos: [
    ['Una lista por la cantidad de listas', 'Calculás la probabilidad de una lista con esos éxitos y la multiplicás por cuántas listas hay.', '2 de 4 con 0,6: {6 · 0,6^2 · 0,4^2 = 0,3456}.', '{(n|k) · p^k · (1 − p)^{n − k}}', 'Cantidad fija, misma probabilidad y pruebas independientes.']
  ],
  almenos: [
    ['Uno menos ninguno', 'Calculás la probabilidad de que no pase nunca y la restás de 1.', 'Dos lámparas que fallan con 0,1: {1 − 0,9^2 = 0,19}.', '{1 − (1 − p)^n}', 'No llega a 1, por más que se repita.']
  ],
  azar: [
    ['Qué tan raro sería', 'Suponés que fue azar y calculás la probabilidad de un resultado así o más extremo.', '5 o más de 6 con una moneda: {[6 + 1/64]} ≈ 0,11. No es raro.', '', 'Si es muy chica, el azar cuesta de creer, pero no es imposible.']
  ],
  esperanza: [
    ['Valor esperado', 'Cada valor por su probabilidad, y se suma. Es el promedio a la larga.', '$5.000 con 0,1 y $1.000 con 0,3: {500 + 300 = 800}.', '', 'No es lo que sale en una jugada.'],
    ['¿Conviene jugar?', 'Restá lo que cuesta. Si da negativo, a la larga se pierde.', 'Cobrar $800 y pagar $1.000: {800 − 1.000 = −200} por jugada.', '', 'Si da 0, el juego es justo.']
  ]
});
CAPS[12].figs = { total: 0, vuelta: 0, exactos: 0, azar: 0, esperanza: 0 };
}
