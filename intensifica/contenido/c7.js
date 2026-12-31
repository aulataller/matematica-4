// Capítulo 7. No editar acá: se arma con fuentes/armar.sh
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
CAPS[7] = conMat({
  num: 7, titulo: 'Seno y coseno de cualquier ángulo', corto: 'seno y coseno', neg: true,
  mapa: [['giros'], ['circulo'], ['simetrias', 'tangente'], ['buscar'], ['onda']],
  fuera: 'Queda afuera el ángulo entre dos rectas (sección 4, página 102): si entra, estudialo del libro.',
  previo: 'Este capítulo usa seno, coseno y tangente en un triángulo rectángulo, de Matemática 3.',
  pregunta: '¿a qué altura está tu cabina a los 2 minutos?',

  temas: [
    {
      id: 'giros', t: 'Ángulos orientados de cualquier medida', sec: 'Sección 1', pag: '95 y 96', antes: [],
      meta: 'Saber dónde termina un giro de cualquier medida.',
      esencial: [
        ['Se mide desde la parte positiva del eje horizontal.', 'Al revés que las agujas del reloj es positivo; en el mismo sentido, negativo.'],
        ['Una vuelta son 360°.', 'Los giros que se diferencian en vueltas enteras terminan en el mismo lugar.'],
        ['Para reducir un giro grande, sacá las vueltas.', '800 = 2 · 360 + 80: termina donde 80°.'],
        ['Los cuadrantes se numeran en sentido positivo.', 'De 0° a 90°, de 90° a 180°, de 180° a 270° y de 270° a 360°.']
      ],
      fig: () => circ({ pts: [[0], [140, '140° o −220°', 1]], arcos: [[140, '', .32], [-220, '', .5]], rot: 'Un giro de 140° y otro de −220° terminan en el mismo punto' }),
      ejemplo: {
        t: '¿Dónde termina un giro de −1.150°?',
        pasos: [['{1.150 = 3 · 360 + 70}', 'Tres vueltas y 70° más.'], ['termina donde −70°', 'Las vueltas enteras no cambian el lugar.'], ['{−70 + 360 = 290}', 'Le sumamos una vuelta.'], ['290°', 'Está en el cuarto cuadrante.']]
      },
      cuidado: '−70° y 70° no terminan en el mismo lugar. Son giros en sentidos contrarios.',
      videos: [['mas-de-una-vuelta', 'Girar más de una vuelta']],
      ej: [
        { tipo: 'num', ini: [2, 130], rnd: () => [azar(1, 5), azar(2, 34) * 10 + 5], make: (k, a) => ({
          q: `¿Qué ángulo entre 0° y 360° termina donde un giro de ${n(360 * k + a)}°?`, r: a, u: '°', pistas: ['¿Cuántas vueltas enteras entran?', `${k === 1 ? 'Una vuelta es' : k + ' vueltas son'} ${n(360 * k)}°.`], err: errs(a, [k, 'Esa es la cantidad de vueltas. Se pide lo que sobra.'], [360 - a, 'Ese termina en otro lado: giraste al revés.']), por: `{${360 * k + a} = ${k} · 360 + ${a}}.` }) },
        { tipo: 'num', ini: [110], rnd: () => [azar(1, 34) * 10 + elegir(0, 5)], make: a => ({
          q: `¿Qué ángulo entre 0° y 360° termina donde −${a}°?`, r: 360 - a, u: '°', pistas: ['Sumá una vuelta entera.', `{−${a} + 360}.`], err: errs(360 - a, [a, 'Ese gira hacia el otro lado.'], [red(180 - a), 'Una vuelta entera son 360°.']), por: `{−${a} + 360 = ${360 - a}}.` }) },
        { tipo: 'op', ini: [1, 215], rnd: () => [azar(1, 4), elegir(20, 40, 65, 110, 125, 160, 195, 215, 250, 280, 310, 345)], make: (k, a) => ({
          q: `¿En qué cuadrante termina un giro de ${n(360 * k + a)}°?`, ok: Math.floor(a / 90), ops: ['Primero', 'Segundo', 'Tercero', 'Cuarto'], pistas: ['Sacá las vueltas enteras.', `Termina donde ${a}°.`], err: [0, 1, 2, 3].filter(z => z !== Math.floor(a / 90)).map(z => [z, `Ese va de ${z * 90}° a ${z * 90 + 90}°, y el giro termina donde ${a}°.`]), por: `${a}° está entre ${Math.floor(a / 90) * 90}° y ${Math.floor(a / 90) * 90 + 90}°.` }) },
        { tipo: 'num', ini: [40, 3], rnd: () => [elegir(10, 20, 25, 40, 50), elegir(2, 4, 5)], make: (v, s) => ({
          q: `Una calesita da ${v} vueltas por hora. ¿Cuántos grados gira en ${s} minutos?`, r: v * 360 * s / 60, u: '°', pistas: ['¿Cuántos grados gira en una hora?', `En un minuto gira {[${v} · 360/60]}.`], err: errs(v * 360 * s / 60, [v * 360, 'Eso gira en una hora.'], [v * 6, 'Eso gira en un minuto.']), por: `Por minuto gira ${v * 6}°, y {${v * 6} · ${s} = ${v * 6 * s}}.` }) },
        { tipo: 'txt', q: '¿Los giros de 95° y −265° terminan en el mismo lugar? Explicá.', modelo: 'Sí. Entre −265° y 95° hay 360° de diferencia, una vuelta entera. Uno gira 95° al revés del reloj y el otro gira 265° en el sentido del reloj: se encuentran en el mismo punto.', mirar: ['Calcula la diferencia.', 'La compara con una vuelta.'] }
      ]
    },
    {
      id: 'circulo', t: 'La circunferencia trigonométrica', sec: 'Sección 2', pag: '96 a 98', antes: ['giros'],
      meta: 'Leer el seno y el coseno como coordenadas, con su signo.',
      esencial: [
        ['El punto que está a {α} es {(cos α; sen α)}.', 'Primero el coseno, que es horizontal. Después el seno, que es vertical.'],
        ['Están siempre entre −1 y 1.', 'La circunferencia tiene radio 1.'],
        ['El cuadrante decide los signos.', 'Seno positivo arriba. Coseno positivo a la derecha.'],
        ['{cos^2 α + sen^2 α = 1}', 'Es la distancia del punto al centro.'],
        ['Con radio {r}, las dos coordenadas se multiplican por {r}.', '']
      ],
      fig: () => circ({ pts: [[145, 'P', 1]], segs: [[cosg(145), 0, cosg(145), sen(145)], [0, sen(145), cosg(145), sen(145)]], arcos: [[145, '', .28]], textos: [[-.42, -.17, 'cos α'], [.27, .6, 'sen α'], [.36, .2, 'α']], rot: 'Un punto P en el segundo cuadrante. Su coseno es negativo y su seno, positivo' }),
      ejemplo: {
        t: 'Si {sen α = −0,8} y {α} está en el tercer cuadrante, ¿cuánto es {cos α}?',
        pasos: [['{cos^2 α + 0,64 = 1}', 'La relación entre los dos.'], ['{cos^2 α = 0,36}', 'Restamos 0,64.'], ['0,6 o −0,6', 'Los dos tienen ese cuadrado.'], ['{cos α = −0,6}', 'En el tercer cuadrante el punto está a la izquierda.']]
      },
      cuidado: 'La primera coordenada es el coseno, no el seno.',
      videos: [['punto-que-gira', 'Seno y coseno, sin triángulo']],
      ej: [
        { tipo: 'op', ini: [130], rnd: () => [elegir(110, 130, 155, 205, 230, 260, 275, 290, 325)], make: a => { const q = Math.floor(a / 90) - 1; return {
          q: `¿Qué signos tienen el seno y el coseno de ${a}°?`, ok: q, ops: ['Seno positivo y coseno negativo', 'Los dos negativos', 'Seno negativo y coseno positivo'], pistas: ['¿En qué cuadrante está?', 'Seno: arriba o abajo. Coseno: derecha o izquierda.'], err: [0, 1, 2].filter(z => z !== q).map(z => [z, `Eso pasa en el ${['segundo', 'tercer', 'cuarto'][z]} cuadrante.`]), por: `${a}° está en el ${['segundo', 'tercer', 'cuarto'][q]} cuadrante.` }; } },
        { tipo: 'num', ini: [90], rnd: () => [elegir(0, 90, 180, 270)], make: a => ({
          q: `¿Cuáles son el coseno y el seno de ${a}°? Sin calculadora.`, r: [Math.round(cosg(a)) + 0, Math.round(sen(a)) + 0], rot: ['Coseno', 'Seno'], pistas: ['Ubicá el punto en la circunferencia de radio 1.', '¿Está arriba, abajo, a la derecha o a la izquierda del centro?'], err: [[[Math.round(sen(a)) + 0, Math.round(cosg(a)) + 0], 'Están al revés: el coseno es la coordenada horizontal.']], por: `El punto es (${n(Math.round(cosg(a)) + 0)}; ${n(Math.round(sen(a)) + 0)}).` }) },
        { tipo: 'num', ini: [0.96, 2], rnd: () => [elegir(0.6, 0.8, 0.96), elegir(1, 2)], make: (s, q) => { const c = -red(Math.sqrt(1 - s * s), 2); return {
          q: q === 1 ? `Si {sen α = −${n(s)}} y {α} está en el tercer cuadrante, ¿cuánto es {cos α}?` : `Si {sen α = ${n(s)}} y {α} está en el segundo cuadrante, ¿cuánto es {cos α}?`, r: c, pistas: ['Usá {cos^2 α + sen^2 α = 1}.', `{cos^2 α = ${n(red(1 - s * s, 4))}}. ¿Con qué signo?`], err: errs(c, [-c, 'En ese cuadrante el punto está a la izquierda.'], [red(1 - s, 4), 'La relación es entre los cuadrados.'], [red(1 - s * s, 4), 'Ese es el cuadrado del coseno.']), por: `El coseno es negativo a la izquierda: ${n(c)}.` }; } },
        { tipo: 'op', ini: [0.5, 0.5], rnd: () => [elegir(0.3, 0.4, 0.5, 0.7), elegir(0.4, 0.5, 0.6)], make: (s, c) => ({
          q: `¿Hay un ángulo con seno ${n(s)} y coseno ${n(c)}?`, ok: 1, ops: ['Sí, porque los dos están entre −1 y 1', 'No, porque sus cuadrados no suman 1', 'Sí, y está en el primer cuadrante'], pistas: ['¿El punto está en la circunferencia de radio 1?', `Calculá {${n(s)}^2 + ${n(c)}^2}.`], err: [[0, 'Hace falta algo más: que el punto esté en la circunferencia.'], [2, `{${n(s)}^2 + ${n(c)}^2 = ${n(red(s * s + c * c, 4))}}: el punto no está en la circunferencia.`]], por: `{${n(s)}^2 + ${n(c)}^2 = ${n(red(s * s + c * c, 4))}}, que no es 1.` }) },
        { tipo: 'txt', q: '¿Por qué el seno de un ángulo nunca puede ser 1,3?', modelo: 'Porque el seno es la altura de un punto de la circunferencia de radio 1. El punto más alto está a altura 1 y el más bajo, a −1. No hay ninguno a 1,3.', mirar: ['Dice que el seno es una altura.', 'Usa que el radio es 1.'] }
      ]
    },
    {
      id: 'simetrias', t: 'Reducción al primer cuadrante', sec: 'Sección 3', pag: '99 a 101', antes: ['circulo'],
      meta: 'Calcular seno y coseno con el ángulo agudo relacionado.',
      esencial: [
        ['Desde 180°: {180° − α} o {180° + α}.', 'Desde 360°: {360° − α}, que termina donde {−α}.'],
        ['El seno y el coseno valen lo mismo que los del agudo, salvo el signo.', ''],
        ['El signo lo da el cuadrante.', ''],
        ['{180° − α} tiene el mismo seno. {−α} tiene el mismo coseno.', ''],
        ['{sen(90° − α) = cos α} y {cos(90° − α) = sen α}.', 'Se intercambian.']
      ],
      fig: () => circ({ pts: [[35, '35°', 1], [145, '145°', 1], [215, '215°', 1], [325, '325°', 1]], segs: [[cosg(35), sen(35), cosg(145), sen(35)], [cosg(35), -sen(35), cosg(145), -sen(35)], [cosg(35), sen(35), cosg(35), -sen(35)], [cosg(145), sen(35), cosg(145), -sen(35)]], rot: 'Los puntos de 35°, 145°, 215° y 325° son los vértices de un rectángulo' }),
      ejemplo: {
        t: 'Valor exacto de {cos 225°} y de {sen 300°}',
        pasos: [['{225 = 180 + 45}', 'El agudo relacionado es 45°.'], ['{cos 225° = −cos 45° = −[√(2)/2]}', 'Tercer cuadrante: coseno negativo.'], ['{300 = 360 − 60}', 'El agudo relacionado es 60°.'], ['{sen 300° = −sen 60° = −[√(3)/2]}', 'Cuarto cuadrante: seno negativo.']]
      },
      cuidado: 'El agudo relacionado se mide desde el eje horizontal, no desde el vertical. El de 120° es 60°, no 30°.',
      videos: [['cuatro-angulos', 'Cuatro ángulos parientes']],
      ej: [
        { tipo: 'num', ini: [155], rnd: () => [elegir(100, 115, 140, 155, 170, 190, 200, 235, 255, 280, 295, 320, 345)], make: a => { const g = a < 180 ? 180 - a : a < 270 ? a - 180 : 360 - a; return {
          q: `¿Cuál es el ángulo agudo relacionado con ${a}°?`, r: g, u: '°', pistas: ['Es el que forma su radio con el eje horizontal.', `Compará ${a} con ${a < 270 ? 180 : 360}.`], err: errs(g, [90 - g, 'Ese es con el eje vertical.'], [Math.abs(a - 90), 'Ese es con el eje vertical.'], [360 - a, 'Está más cerca de 180° que de 360°.']), por: a < 180 ? `{180 − ${a} = ${g}}.` : a < 270 ? `{${a} − 180 = ${g}}.` : `{360 − ${a} = ${g}}.` }; } },
        { tipo: 'op', ini: [150], rnd: () => [elegir(120, 135, 150, 210, 225, 240, 300, 315, 330)], make: a => { const v = exacto(a), w = v[0] === '−' ? v.slice(1) : '−' + v, z = exacto(a) === exactoCos(a) || exacto(a) === '−' + exactoCos(a) || '−' + exacto(a) === exactoCos(a) ? '[√(3)/2]' : (v[0] === '−' ? '−' : '') + exactoCos(a).replace('−', ''); return {
          q: `¿Cuánto es {sen ${a}°}?`, ok: 2, ops: [`{${w}}`, `{${z}}`, `{${v}}`], pistas: ['¿Cuál es el agudo relacionado?', '¿El punto está arriba o abajo del eje horizontal?'], err: [[0, 'Revisá el signo con el cuadrante.'], [1, 'Revisá el agudo relacionado: se mide desde el eje horizontal.']], por: `El agudo relacionado es ${a < 180 ? 180 - a : a < 270 ? a - 180 : 360 - a}°, y el punto está ${a < 180 ? 'arriba' : 'abajo'}.` }; } },
        { tipo: 'num', ini: [20, 2], rnd: () => [elegir(10, 20, 35, 40, 50, 65, 70), azar(1, 3)], make: (a, k) => { const s = red(sen(a)), c = red(cosg(a)), b = [180 - a, 180 + a, 360 - a][k - 1], R = [[-c, s], [-c, -s], [c, -s]][k - 1]; return {
          q: `{sen ${a}°} ≈ ${n(s)} y {cos ${a}°} ≈ ${n(c)}. ¿Cuánto valen, aproximados, el coseno y el seno de ${b}°?`, r: R, rot: ['Coseno', 'Seno'], pistas: [`Escribí ${b}° desde ${k === 3 ? 360 : 180}°.`, 'Decidí los signos con el cuadrante.'], err: [[[R[1], R[0]], 'Están al revés.'], [[c, s], 'Los números son esos. Faltan los signos.']], por: `${b}° está en el ${['segundo', 'tercer', 'cuarto'][k - 1]} cuadrante.` }; } },
        { tipo: 'num', ini: [25], rnd: () => [azar(3, 17) * 5].map(v => v === 45 ? 40 : v), make: a => ({
          q: `{sen ${a}°} es igual al coseno de un ángulo agudo. ¿De cuál?`, r: 90 - a, u: '°', pistas: ['Pensá en los dos agudos de un triángulo rectángulo.', '¿Cuánto suman?'], err: errs(90 - a, [180 - a, 'Ese tiene el mismo seno. Se pide el coseno.'], [a, 'El seno y el coseno de ese ángulo son distintos.']), por: `{sen ${a}° = cos(90° − ${a}°) = cos ${90 - a}°}.` }) },
        { tipo: 'txt', q: '¿Por qué 70° y 110° tienen el mismo seno y cosenos opuestos?', modelo: 'Porque 110° = 180° − 70°. Sus puntos son simétricos respecto del eje vertical: están a la misma altura, así que tienen el mismo seno, y uno está a la derecha y el otro a la izquierda a la misma distancia, así que los cosenos son opuestos.', mirar: ['Nombra la simetría.', 'Relaciona altura con seno.'] }
      ]
    },
    {
      id: 'tangente', t: 'La tangente y la pendiente de una recta', sec: 'Sección 4', pag: '101 a 103', antes: ['circulo'],
      meta: 'Usar la tangente como pendiente de una recta.',
      esencial: [
        ['{tg α = [sen α/cos α]}', 'No existe donde el coseno es 0: 90° y 270°.'],
        ['Es la pendiente de la recta que forma {α} con el eje horizontal.', 'Ese ángulo se llama inclinación y va de 0° a 180°, sin llegar.'],
        ['Es positiva en el primer cuadrante y en el tercero.', 'Ahí seno y coseno tienen el mismo signo.'],
        ['Se repite cada 180°.', 'Los dos puntos están en la misma recta.']
      ],
      ejemplo: {
        t: 'Inclinación de la recta que pasa por (−2; 5) y (4; 2)',
        pasos: [['{[2 − 5/4 − (−2)] = −0,5}', 'La pendiente.'], ['{tg^{−1}(−0,5)} ≈ −26,6°', 'Lo que da la calculadora.'], ['{180 − 26,6 = 153,4}', 'La tangente se repite cada 180°.'], ['153,4°', 'La recta baja: la inclinación es obtusa.']]
      },
      cuidado: 'Si la pendiente se duplica, la inclinación no se duplica. Se duplica la tangente.',
      videos: [['tangente-que-sube', 'La tangente se escapa']],
      ej: [
        { tipo: 'num', ini: [0.6, 0.8], rnd: () => elegir([0.6, 0.8], [-0.6, 0.8], [0.8, -0.6], [-0.8, -0.6], [0.96, 0.28], [-0.96, 0.28]).slice(), make: (s, c) => { const g = (x) => Math.round(Math.abs(x) * 100), d = mcd(g(s), g(c)), a = g(s) / d * Math.sign(s * c), b = g(c) / d; return {
          q: `Si {sen α = ${n(s)}} y {cos α = ${n(c)}}, ¿cuánto es {tg α}?`, r: F(a, b), pistas: ['Es seno dividido por coseno.', '¿Qué signo tiene ese cociente?'], err: [[F(-a, b), 'Revisá el signo del cociente.'], [F(b * Math.sign(a), Math.abs(a)), 'Dividiste al revés: va el seno arriba.']], por: `{[${n(s)}/${n(c)}] = [${a}/${b}]}.` }; } },
        { tipo: 'num', ini: [15], rnd: () => [elegir(4, 6, 10, 12, 15, 20, 25)], make: p => ({
          q: `Un camino sube ${p} m por cada 100 m horizontales. ¿Qué ángulo forma con la horizontal? Redondeá a un decimal.`, r: red(artan(p / 100), 1), u: '°', pistas: [`La pendiente es {[${p}/100]}.`, 'Buscá el ángulo que tiene esa tangente.'], err: errs(red(artan(p / 100), 1), [p, 'Ese es el porcentaje, no el ángulo.'], [red(p / 100), 'Esa es la pendiente.'], [red(arsen(p / 100), 1), 'Usaste el seno. Los 100 m son horizontales: es la tangente.']), por: `{tg^{−1}(${n(p / 100)})} ≈ ${n(red(artan(p / 100), 1))}°.` }) },
        { tipo: 'num', ini: [-2], rnd: () => [-elegir(0.5, 1, 1.5, 2, 3, 4)], make: m => ({
          q: `¿Cuál es la inclinación de {y = ${n(m)}x + 5}? Entre 0° y 180°, con un decimal.`, r: red(180 + artan(m), 1), u: '°', pistas: ['La pendiente es la tangente de la inclinación.', `La calculadora da ${n(red(artan(m), 1))}°. La tangente se repite cada 180°.`], err: errs(red(180 + artan(m), 1), [red(artan(m), 1), 'Falta llevarlo entre 0° y 180°.'], [-red(artan(m), 1), 'Esa recta sube. Esta baja.']), por: `{180 − ${n(-red(artan(m), 1))} = ${n(red(180 + artan(m), 1))}}.` }) },
        { tipo: 'op', ini: [40], rnd: () => [elegir(20, 25, 35, 40, 55, 70)], make: a => ({
          q: `¿Cuál tiene la misma tangente que ${a}°?`, ok: 1, ops: [`${180 - a}°`, `${180 + a}°`, `${360 - a}°`], pistas: ['¿Cada cuántos grados se repite la tangente?', 'Buscá el punto opuesto en la misma recta.'], err: [[0, 'Ese tiene la tangente opuesta: el coseno cambia de signo.'], [2, 'Ese tiene la tangente opuesta: el seno cambia de signo.']], por: 'Seno y coseno cambian los dos de signo, y el cociente queda igual.' }) },
        { tipo: 'txt', q: '¿Por qué no existe la tangente de 90°?', modelo: 'Porque el coseno de 90° es 0 y no se puede dividir por 0. En el dibujo, la recta de inclinación 90° es vertical, y una recta vertical no tiene pendiente.', mirar: ['Usa el coseno o la recta vertical.'] }
      ]
    },
    {
      id: 'buscar', t: 'Ecuaciones trigonométricas', sec: 'Sección 5', pag: '103 y 104', antes: ['simetrias'],
      meta: 'Encontrar los dos ángulos de una vuelta que tienen un seno o un coseno dado.',
      esencial: [
        ['La calculadora da un solo ángulo.', 'En una vuelta suele haber dos.'],
        ['Con seno: {α} y {180° − α}.', 'Son los dos puntos que están a esa altura.'],
        ['Con coseno: {α} y {360° − α}.', 'Son los dos puntos de esa vertical.'],
        ['Si sale un ángulo negativo, sumá 360°.', ''],
        ['Si el valor es mayor que 1 o menor que −1, no hay ninguno.', '']
      ],
      fig: () => circ({ pts: [[30, '30°', 1], [150, '150°', 1]], segs: [[-.86, .5, .86, .5]], textos: [[.14, .57, '0,5']], rot: 'La recta horizontal a la altura 0,5 corta a la circunferencia en 30° y en 150°' }),
      ejemplo: {
        t: 'Resolver {5 cos α + 4 = 1} en una vuelta',
        pasos: [['{cos α = −0,6}', 'Restamos 4 y dividimos por 5.'], ['{α} ≈ 126,9°', 'Lo que da la calculadora.'], ['{360 − 126,9 = 233,1}', 'El otro punto de la misma vertical.'], ['126,9° y 233,1°', 'Las dos soluciones de una vuelta.']]
      },
      cuidado: 'Con el seno se usa {180° − α}; con el coseno, {360° − α}. Dibujá la circunferencia para no confundirlos.',
      videos: [['angulos-con-igual-seno', '¿Cuántos ángulos tienen ese seno?']],
      ej: [
        { tipo: 'num', ini: [50], rnd: () => [elegir(12, 25, 38, 50, 64, 71)], make: a => ({
          q: `¿Qué otro ángulo entre 0° y 360° tiene el mismo seno que ${a}°?`, r: 180 - a, u: '°', pistas: ['Buscá el punto a la misma altura.', 'Es su simétrico respecto del eje vertical.'], err: errs(180 - a, [360 - a, 'Ese tiene el mismo coseno.'], [180 + a, 'Ese tiene el seno opuesto.']), por: `{180 − ${a} = ${180 - a}}.` }) },
        { tipo: 'num', ini: [0.2], rnd: () => [elegir(0.2, 0.35, 0.6, 0.75, 0.9, -0.2, -0.4, -0.75)], make: c => { const a = red(arcos(c), 1), b = red(360 - a, 1); return {
          q: `Encontrá los dos ángulos entre 0° y 360° con {cos α = ${n(c)}}. Con un decimal.`, r: [a, b], rot: ['Menor', 'Mayor'], pistas: ['El primero lo da la calculadora.', 'El otro está en la misma vertical: restá de 360°.'], err: [[[a, red(180 - a, 1)], 'Eso sirve para el seno. Acá, la misma vertical.'], [[b, a], 'Son esos. Va primero el menor.']], por: `{360 − ${n(a)} = ${n(b)}}.` }; } },
        { tipo: 'num', ini: [30], rnd: () => [elegir(30, 45, 60)], make: g => { const v = exacto(g); return {
          q: `Encontrá los dos ángulos entre 0° y 360° con {sen α = −${v}}. Sin calculadora.`, r: [180 + g, 360 - g], rot: ['Menor', 'Mayor'], pistas: [`¿Qué agudo tiene seno {${v}}?`, 'Con seno negativo, los puntos están abajo.'], err: [[[g, 180 - g], 'Esos tienen seno positivo.'], [[180 - g, 180 + g], 'Uno de esos está arriba del eje.']], por: `{180 + ${g} = ${180 + g}} y {360 − ${g} = ${360 - g}}.` }; } },
        { tipo: 'op', ini: [2, 5, 1], rnd: () => { const a = azar(2, 4); return [a, azar(3, 5), azar(-3, 1)].map((v, i, l) => i === 2 ? l[1] - a - azar(1, 3) : v); }, make: (a, b, c) => ({
          q: `¿Cuántas soluciones por vuelta tiene {${a} sen α + ${b} = ${c}}?`, ok: 0, ops: ['Ninguna', 'Una', 'Dos'], pistas: ['Despejá el seno.', `{sen α = [${c - b}/${a}]}. ¿Puede ser?`], err: [[1, 'Una sola hay cuando el seno vale 1 o −1.'], [2, 'Dos hay cuando el seno está entre −1 y 1.']], por: `{[${c - b}/${a}]} es menor que −1.` }) },
        { tipo: 'txt', q: '¿Cuántos ángulos por vuelta tienen coseno 1? ¿Y coseno 0? Explicá con la circunferencia.', modelo: 'Coseno 1 tiene uno solo, 0°, porque la vertical de 1 toca a la circunferencia en un punto. Coseno 0 tiene dos, 90° y 270°, porque el eje vertical la corta arriba y abajo.', mirar: ['Usa rectas verticales.', 'Cuenta los puntos de corte.'] }
      ]
    },
    {
      id: 'onda', t: 'Un movimiento periódico', sec: 'Sección 5.1', pag: '104 y 105', antes: ['buscar'],
      meta: 'Escribir y usar la altura de un punto que da vueltas.',
      esencial: [
        ['Altura = centro + radio · seno del ángulo girado.', 'Vale si empieza a la altura del centro y sube.'],
        ['Ángulo girado = grados por unidad de tiempo · tiempo.', 'Si tarda 8 minutos por vuelta, gira {[360/8] = 45} grados por minuto.'],
        ['La mayor altura es centro + radio; la menor, centro − radio.', ''],
        ['Cada altura intermedia se alcanza dos veces por vuelta.', 'Una subiendo y otra bajando.']
      ],
      fig: () => graf({ x: [0, 12, 2], y: [0, 10, 2], fun: [[t => 5 + 4 * sen(45 * t)]], segs: [[0, 5, 12, 5]], pts: [[2, 9], [6, 1]], alto: 170, rot: 'Una onda entre 1 y 9 metros que se repite cada 8 minutos', nx: 'min', ny: 'm' }),
      ejemplo: {
        t: 'Una rueda de 4 m de radio tiene el centro a 5 m y tarda 8 minutos por vuelta. ¿Cuándo está una cabina a 7 m?',
        pasos: [['{h(t) = 5 + 4 · sen(45° · t)}', 'Gira 45° por minuto y empieza a la altura del centro.'], ['{sen(45° · t) = 0,5}', 'Igualamos a 7 y despejamos.'], ['{45 · t = 30} o {45 · t = 150}', 'Los dos ángulos de la primera vuelta.'], ['{t} ≈ 0,7 y {t} ≈ 3,3', 'Minutos: primero subiendo, después bajando.']]
      },
      cuidado: 'El seno se calcula del ángulo, no del tiempo. Primero multiplicá por los grados.',
      videos: [['rueda-y-onda', 'La rueda dibuja una onda']],
      ej: [
        { tipo: 'num', ini: [12], rnd: () => [elegir(4, 5, 8, 9, 10, 12, 15, 20)], make: p => ({
          q: `Una rueda tarda ${p} minutos en dar una vuelta. ¿Cuántos grados gira por minuto?`, r: 360 / p, u: '°', pistas: ['¿Cuántos grados tiene una vuelta?', `Repartí 360° en ${p} minutos.`], err: errs(360 / p, [360 * p, 'Multiplicaste. Hay que repartir.'], [red(180 / p, 4), 'Una vuelta son 360°.']), por: `{[360/${p}] = ${360 / p}}.` }) },
        { tipo: 'num', ini: [9, 7], rnd: () => { const r = azar(3, 12); return [r + azar(1, 4), r]; }, make: (c, r) => ({
          q: `La altura, en metros, es {h(t) = ${c} + ${r} · sen(20° · t)}. ¿Cuáles son la menor y la mayor?`, r: [c - r, c + r], rot: ['Menor', 'Mayor'], u: 'm', pistas: ['¿Entre qué valores está el seno?', `Con seno 1 da {${c} + ${r}}.`], err: [[[c, c + r], 'El seno también llega a −1.'], [[0, c + r], 'Con seno −1 no da 0.'], [[-r, r], `Falta sumar ${c}.`]].filter(z => z[0].join() !== [c - r, c + r].join()), por: `{${c} − ${r} = ${c - r}} y {${c} + ${r} = ${c + r}}.` }) },
        { tipo: 'num', ini: [6, 4, 30, 5], rnd: () => { const r = 2 * azar(2, 6), w = elegir(15, 30), t = elegir(...(w === 30 ? [1, 3, 5, 7, 9, 11] : [2, 6, 10, 14, 18, 22])); return [r + azar(1, 3), r, w, t]; }, make: (c, r, w, t) => { const h = red(c + r * sen(w * t), 4); return {
          q: `La altura, en metros, es {h(t) = ${c} + ${r} · sen(${w}° · t)}, con {t} en minutos. ¿Cuál es a los ${t} minutos? Sin calculadora.`, r: h, u: 'm', pistas: ['Primero calculá el ángulo girado.', `{sen ${w * t}°} es {${exacto(w * t)}}.`], err: errs(h, [red(c - r * sen(w * t), 4), 'Revisá el signo del seno con el cuadrante.'], [red(r * sen(w * t), 4), `Falta sumar ${c}.`]), por: `{${c} + ${p(red(r * sen(w * t), 4))} = ${n(h)}}.` }; } },
        { tipo: 'num', ini: [10, 6, 12], rnd: () => { const r = 2 * azar(2, 7); return [r + azar(1, 5), r, elegir(6, 12, 24)]; }, make: (c, r, P0) => ({
          q: `La altura, en metros, es {h(t) = ${c} + ${r} · sen(${360 / P0}° · t)}, con {t} en minutos. ¿Cuáles son los dos primeros momentos en que vale ${c + r / 2} m?`, r: [P0 / 12, 5 * P0 / 12], rot: ['Primero', 'Segundo'], u: 'min', pistas: ['Despejá el seno.', 'Seno 0,5: el ángulo girado es 30° o 150°.'], err: [[[P0 / 12, 11 * P0 / 12], 'Con el seno, el segundo ángulo es {180° − 30°}.'], [[30, 150], 'Esos son los ángulos. Falta pasar a minutos.']], por: `{[30/${360 / P0}] = ${n(P0 / 12)}} y {[150/${360 / P0}] = ${n(5 * P0 / 12)}}.` }) },
        { tipo: 'txt', q: 'En {h(t) = 8 + 5 · sen(36° · t)}, ¿qué significan el 8, el 5 y el 36?', modelo: 'El 8 es la altura del centro. El 5 es el radio: lo que se aparta hacia arriba y hacia abajo. El 36 son los grados que gira por unidad de tiempo, así que tarda 10 unidades en dar una vuelta.', mirar: ['Reconoce centro y radio.', 'Explica el 36 como velocidad de giro.'] }
      ]
    }
  ],

  diag: [
    { t: 'giros', q: '¿Dónde termina un giro de 500°?', ok: 1, ops: ['Donde 220°', 'Donde 140°', 'Donde 50°'], err: { 0: 'Una vuelta son 360°: {500 − 360 = 140}.', 2: 'Hay que restar vueltas de 360°.' } },
    { t: 'giros', q: '¿Qué ángulo termina en el mismo lugar que −40°?', ok: 2, ops: ['40°', '140°', '320°'], err: { 0: 'Gira hacia el otro lado.', 1: 'Hay que sumar 360°, no 180°.' } },
    { t: 'circulo', q: 'Un punto de la circunferencia de radio 1 está a 200°. ¿Cuáles son sus coordenadas?', ok: 0, ops: ['{(cos 200°; sen 200°)}', '{(sen 200°; cos 200°)}', '(200; 1)'], err: { 1: 'La primera coordenada es el coseno.', 2: '200° es el giro, no una coordenada.' } },
    { t: 'circulo', q: '¿Qué signo tiene {cos 160°}?', ok: 1, ops: ['Positivo', 'Negativo', 'Vale 0'], err: { 0: '160° está a la izquierda del eje vertical.', 2: 'El coseno es 0 en 90° y en 270°.' } },
    { t: 'simetrias', q: '¿A cuál es igual {sen 130°}?', ok: 2, ops: ['{−sen 50°}', '{sen 40°}', '{sen 50°}'], err: { 0: '130° está arriba: su seno es positivo.', 1: 'El agudo relacionado es {180° − 130°}.' } },
    { t: 'simetrias', q: '¿Cuánto es {cos 240°}?', ok: 0, ops: ['{−[1/2]}', '{[1/2]}', '{−[√(3)/2]}'], err: { 1: '240° está a la izquierda: es negativo.', 2: 'El agudo relacionado es 60°, y {cos 60° = [1/2]}.' } },
    { t: 'tangente', q: 'Una recta tiene inclinación de 45°. ¿Cuál es su pendiente?', ok: 1, ops: ['45', '1', '{[√(2)/2]}'], err: { 0: 'Ese es el ángulo. La pendiente es su tangente.', 2: 'Ese es el seno de 45°.' } },
    { t: 'tangente', q: '¿En qué cuadrantes es positiva la tangente?', ok: 2, ops: ['Primero y segundo', 'Primero y cuarto', 'Primero y tercero'], err: { 0: 'Ahí es positivo el seno.', 1: 'Ahí es positivo el coseno.' } },
    { t: 'buscar', q: 'La calculadora dice que {sen 20°} ≈ 0,34. ¿Qué otro ángulo tiene ese seno?', ok: 0, ops: ['160°', '200°', '340°'], err: { 1: 'Está abajo: su seno es negativo.', 2: 'Tiene el mismo coseno, no el mismo seno.' } },
    { t: 'buscar', q: '¿Cuántos ángulos por vuelta tienen {cos α = 1,4}?', ok: 2, ops: ['Dos', 'Uno', 'Ninguno'], err: { 0: 'El coseno está siempre entre −1 y 1.', 1: 'El coseno está siempre entre −1 y 1.' } },
    { t: 'onda', q: '{h(t) = 10 + 6 · sen(30° · t)}. ¿Cuál es la mayor altura?', ok: 1, ops: ['10', '16', '36'], err: { 0: 'Esa es la altura del centro.', 2: 'El mayor valor del seno es 1, no 30.' } },
    { t: 'onda', q: 'Una rueda gira 24° por segundo. ¿Cuánto tarda en dar una vuelta?', ok: 0, ops: ['15 segundos', '24 segundos', '7,5 segundos'], err: { 1: 'Eso es lo que gira en un segundo.', 2: 'Una vuelta son 360°, no 180°.' } }
  ],

  examen: [
    { temas: ['giros'], q: ['', ['¿Qué ángulo entre 0° y 360° termina donde 1.390°?', '¿Y donde −830°?', '¿En qué cuadrante está cada uno?']],
      res: ['<b>a)</b> {1.390 = 3 · 360 + 310}: 310°.', '<b>b)</b> {830 = 2 · 360 + 110}: donde −110°, o sea 250°.', '<b>c)</b> 310° en el cuarto y 250° en el tercero.'], si: 'Saca las vueltas y respeta el sentido.', no: 'Decir que −110° es 110°.' },
    { temas: ['circulo', 'tangente'], q: ['{cos α = 0,28} y {α} está en el cuarto cuadrante.', ['Calculá {sen α}.', 'Calculá {tg α}.', 'En una circunferencia de radio 25 y centro en el origen, ¿qué coordenadas tiene el punto de {α}?']],
      res: ['<b>a)</b> {sen^2 α = 1 − 0,0784 = 0,9216}. En el cuarto cuadrante es negativo: −0,96.', '<b>b)</b> {[−0,96/0,28] = −[24/7]}.', '<b>c)</b> (7; −24).'], si: 'Elige el signo con el cuadrante.', no: 'Escribir {sen α = 0,72}.' },
    { temas: ['simetrias'], q: ['Sin calculadora, calculá los valores exactos.', ['{sen 135°}', '{cos 330°}', '{sen 210° + cos 300°}']],
      res: ['<b>a)</b> {sen 45° = [√(2)/2]}.', '<b>b)</b> {cos 30° = [√(3)/2]}.', '<b>c)</b> {−[1/2] + [1/2] = 0}.'], si: 'Muestra el agudo relacionado y el signo.', no: 'Tomar el agudo desde el eje vertical.' },
    { temas: ['tangente'], q: ['Una recta pasa por (1; 7) y (5; 1).', ['¿Cuál es su pendiente?', '¿Cuál es su inclinación?']],
      res: ['<b>a)</b> {[1 − 7/5 − 1] = −1,5}.', '<b>b)</b> {tg^{−1}(−1,5)} ≈ −56,3°. Entre 0° y 180°: {180 − 56,3 = 123,7}, unos 123,7°.'], si: 'Da un ángulo obtuso, porque la recta baja.', no: 'Contestar 56,3°.' },
    { temas: ['buscar'], q: ['Encontrá todas las soluciones entre 0° y 360°.', ['{2 sen α = −1}', '{4 cos α − 1 = 2}', '{3 sen α + 5 = 1}']],
      res: ['<b>a)</b> {sen α = −0,5}: 210° y 330°.', '<b>b)</b> {cos α = 0,75}: unos 41,4° y 318,6°.', '<b>c)</b> {sen α = −[4/3]}: no hay solución.'], si: 'Da los dos ángulos en a y en b.', no: 'Dar solo el ángulo de la calculadora.' },
    { temas: ['onda'], q: ['Un juego gira con radio 6 m. Su centro está a 7 m del piso y da una vuelta cada 40 segundos. Un asiento empieza a la altura del centro, subiendo.', ['Escribí la altura en función del tiempo.', '¿A qué altura está a los 10 segundos? ¿Y a los 30?', '¿Cuándo está a 10 m por primera vez?']],
      res: ['<b>a)</b> Gira 9° por segundo: {h(t) = 7 + 6 · sen(9° · t)}.', '<b>b)</b> {7 + 6 · sen 90° = 13} m. {7 + 6 · sen 270° = 1} m.', '<b>c)</b> {sen(9° · t) = 0,5}: {9 · t = 30}, unos 3,3 segundos.'], si: 'Reconoce centro, radio y velocidad de giro.', no: 'Calcular {sen 10°} en lugar de {sen 90°}.' }
  ]
});

CAPS[7].resumen = resumenM4({
  giros: [
    ['Las vueltas no cuentan', 'Después de una vuelta entera estás en el mismo lugar.', '{500 = 360 + 140}: 500° termina donde 140°.', '{α} y {α + 360° · k} terminan en el mismo lugar, con {k} entero', 'Los giros negativos van en el sentido del reloj.']
  ],
  circulo: [
    ['Seno y coseno son coordenadas', 'En la circunferencia de radio 1, el coseno dice cuánto te corriste a la derecha y el seno, cuánto subiste.', 'A 145° estás a la izquierda y arriba: coseno negativo y seno positivo.', 'Punto a {α}: {(cos α; sen α)}', 'Por eso van de −1 a 1.'],
    ['Pasar de uno al otro', 'Los cuadrados del seno y del coseno suman 1.', '{0,6^2 + 0,8^2 = 0,36 + 0,64 = 1}', '{cos^2 α + sen^2 α = 1}', 'El signo lo elegís con el cuadrante.']
  ],
  simetrias: [
    ['Cuatro parientes', 'Por simetría, cuatro ángulos de la vuelta tienen el mismo seno y el mismo coseno, salvo el signo.', '{sen 35°}, {sen 145°}, {sen 215°} y {sen 325°} miden lo mismo; los dos últimos, con signo menos.', '{sen(180° − α) = sen α}; {cos(−α) = cos α}; {sen(180° + α) = −sen α}', 'El agudo relacionado se mide desde el eje horizontal.'],
    ['Seno y coseno se intercambian', 'En un triángulo rectángulo, el seno de un agudo es el coseno del otro.', '{sen 30° = cos 60° = [1/2]}', '{sen(90° − α) = cos α}', '']
  ],
  tangente: [
    ['La tangente es una pendiente', 'Es lo que sube la recta por cada unidad que avanza.', 'A 45° sube lo mismo que avanza: {tg 45° = 1}.', '{tg α = [sen α/cos α]}', 'A 90° no existe: la recta es vertical.'],
    ['Se repite cada media vuelta', 'Dos puntos opuestos están en la misma recta.', '{tg 225° = tg 45° = 1}', '{tg(α + 180°) = tg α}', '']
  ],
  buscar: [
    ['Buscar por el seno', 'Trazás una recta horizontal a esa altura. Los dos cortes son las soluciones.', '{sen α = 0,5}: 30° y 150°.', 'Si {α} sirve, {180° − α} también', ''],
    ['Buscar por el coseno', 'Trazás una recta vertical. Los dos cortes están uno arriba y otro abajo.', '{cos α = 0,5}: 60° y 300°.', 'Si {α} sirve, {360° − α} también', 'La calculadora muestra uno solo.']
  ],
  onda: [
    ['La altura en una rueda', 'Al centro le sumás el radio multiplicado por el seno de lo que giró.', 'Centro 5, radio 4 y 45° por minuto. A los 2 minutos: {5 + 4 · sen 90° = 9}.', '{h(t) = c + r · sen(w · t)}', '{w} son los grados por unidad de tiempo. Empieza a la altura del centro y sube.']
  ]
});
CAPS[7].figs = { giros: 0, circulo: 0, simetrias: 0, buscar: 0, onda: 0 };
}
