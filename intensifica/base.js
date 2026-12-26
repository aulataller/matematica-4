// Lo que comparten todos los capítulos: escritura de números, cuentas y dibujos con el estilo del libro (una tinta).
const CAPS = {};

// ---------- Escritura ----------
// Número como en el libro: punto de miles, coma decimal y signo menos.
const abs = x => { const [e, d] = String(+Math.abs(x).toFixed(8)).split('.'); return e.replace(/\B(?=(\d{3})+$)/g, '.') + (d ? ',' + d : ''); };
const n = x => (x < 0 ? '−' : '') + abs(x);                                  // −3   4.058   0,35
const p = x => x < 0 ? `(${n(x)})` : n(x);                                   // (−3)
const m = s => `<span class="m">${s}</span>`;                                // cuenta que no se corta
const fr = (a, b) => `<span class="fr"><span>${typeof a === 'number' ? n(a) : a}</span><span>${typeof b === 'number' ? n(b) : b}</span></span>`;
const x = '<i>x</i>', N = '<i>n</i>', A = '<i>a</i>', B = '<i>b</i>';
const pot = (a, k) => `${typeof a === 'number' ? p(a) : a}<sup>${k}</sup>`;  // 2³
const raiz = s => `<span class="rz">√<span>${typeof s === 'number' ? n(s) : s}</span></span>`;

// ---------- Cuentas ----------
const azar = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const elegir = (...l) => l[azar(0, l.length - 1)];
const mcd = (a, b) => b ? mcd(b, a % b) : a;
const mcm = (a, b) => a * b / mcd(a, b);
const F = (a, b, irr) => ({ a, b, irr });                                    // respuesta en forma de fracción
const simple = (a, b) => { const d = mcd(a, b); return b / d === 1 ? n(a / d) : fr(a / d, b / d); };
const primo = k => { if (k < 2) return false; for (let d = 2; d * d <= k; d++) if (k % d === 0) return false; return true; };
const divisores = k => Array.from({ length: k }, (_, i) => i + 1).filter(d => k % d === 0);
const mezclar = l => l.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);

const pasos = f => `<div class="pasos">${f.map(([c, r]) => `<div class="m"><span>${c}</span></div><div><span>${r}</span></div>`).join('')}</div>`;
const tabla = (cab, filas, clase = '') => `<div class="tb"><table class="${clase}">${cab ? `<tr>${cab.map(c => `<th>${c}</th>`).join('')}</tr>` : ''}${filas.map(f => `<tr>${f.map((c, i) => i || cab === null || /llana/.test(clase) ? `<td>${typeof c === 'number' ? n(c) : c}</td>` : `<th>${typeof c === 'number' ? n(c) : c}</th>`).join('')}</tr>`).join('')}</table></div>`;

// ---------- Dibujos ----------
const PUNTA = 'marker-end="url(#pf)"';
const svg = (w, h, s, rot = '') => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${rot}">${s}</svg>`;
const L = (x1, y1, x2, y2, c = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}"/>`;
const P = (pts, c = '') => `<polygon points="${pts.map(q => q.join(',')).join(' ')}" class="${c}"/>`;
const R = (x, y, w, h, c = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${c}"/>`;
const C = (x, y, r, c = '') => `<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
const T = (x, y, t, c = '') => `<text x="${x}" y="${y}" class="${c}">${t}</text>`;

// Recta de enteros, con puntos, flechas de cambio, saltos y transformaciones
function recta({ a, b, puntos = [], flechas = [], arcos = [], escuadra, eje, rot = '' }) {
  const W = 340, x = v => 18 + (v - a) * (W - 44) / (b - a), largo = b - a;
  const alto = flechas.length * 26 || (arcos.length ? 48 : 0) || (escuadra ? 44 : 10);
  const y = alto + 14;
  let s = '';
  for (let v = a; v <= b; v++) {
    const marcado = puntos.includes(v);
    s += `<line x1="${x(v)}" x2="${x(v)}" y1="${y - 3.5}" y2="${y + 3.5}"/>`;
    if (largo <= 13 || marcado || v === 0) s += `<text x="${x(v)}" y="${y + 19}" ${marcado ? 'class="f"' : ''}>${n(v)}</text>`;
  }
  flechas.forEach(([p, q, t], i) => {
    const h = y - 12 - (flechas.length - 1 - i) * 26;
    s += `<line class="g" x1="${x(p)}" x2="${x(q) - Math.sign(q - p) * 3}" y1="${h}" y2="${h}" ${PUNTA}/><text class="f" x="${(x(p) + x(q)) / 2}" y="${h - 5}">${t}</text>`;
  });
  arcos.forEach(([p, q, t]) => {
    const c = (x(p) + x(q)) / 2;
    s += `<path class="g" d="M${x(p)} ${y - 4}Q${c} ${y - 46} ${x(q)} ${y - 6}" ${PUNTA}/><text class="f" x="${c}" y="${y - 32}">${t}</text>`;
  });
  if (eje) s += `<line class="eje" x1="${x(0)}" x2="${x(0)}" y1="4" y2="${y + 5}"/>`;
  if (escuadra) {
    const [p, q, t] = escuadra;
    s += `<path class="g" d="M${x(p)} ${y - 5}V${y - 28}H${x(q)}V${y - 7}" ${PUNTA}/><text class="f" x="${(x(p) + x(q)) / 2}" y="${y - 34}">${t}</text>`;
  }
  puntos.forEach(v => s += `<circle cx="${x(v)}" cy="${y}" r="4.5"/>`);
  return `<svg class="recta" viewBox="0 0 ${W} ${y + 26}" role="img" aria-label="${rot}"><line x1="4" x2="${W - 10}" y1="${y}" y2="${y}" ${PUNTA}/>${s}</svg>`;
}

// Fracción dentro de un dibujo, centrada en x
const frs = (x, y, a, b) => T(x, y, a) + L(x - 4 - String(a > b ? a : b).length * 3, y + 4.5, x + 4 + String(a > b ? a : b).length * 3, y + 4.5) + T(x, y + 18, b);

// Recta con cualquier graduación. marcas: [valor, texto o [num, den]]; puntos: [valor, texto arriba]
function graduada({ a = 0, b, paso, marcas = [], puntos = [], rot = '' }) {
  const W = 340, X = v => 20 + (v - a) * (W - 52) / (b - a), y = puntos.some(q => q[1]) ? 32 : 14;
  let s = L(6, y, W - 8, y).replace('/>', ` ${PUNTA}/>`), hayFr = false;
  for (let i = 0; a + i * paso <= b + 1e-9; i++) s += L(X(a + i * paso), y - 4, X(a + i * paso), y + 4);
  marcas.forEach(([v, t]) => { if (Array.isArray(t)) { hayFr = true; s += frs(X(v), y + 20, ...t); } else s += T(X(v), y + 20, t); });
  puntos.forEach(([v, t]) => { s += C(X(v), y, 4.5, 'n') + (t ? T(X(v), y - 13, t, 'f') : ''); });
  return svg(W, y + (hayFr ? 44 : 28), s, rot);
}

// Barras partidas: filas de [partes, tomadas, texto]
function barras(filas, rot = '') {
  const W = 340, w = 270; let s = '';
  filas.forEach(([d, k, t], i) => {
    const y = 6 + i * 40;
    for (let j = 0; j < d; j++) s += R(4 + j * w / d, y, w / d, 28, j < k ? 'g' : 'b');
    s += R(4, y, w, 28, 'nada'); if (t) s += Array.isArray(t) ? frs(308, y + 11, ...t) : T(308, y + 19, t, 'f');
  });
  return svg(W, filas.length * 40 + 2, s, rot);
}

// Cuadrícula de f filas por c columnas; gris(i, j) dice qué casilleros van sombreados
function cuadricula(f, c, { gris = () => 0, lado = 0, izq = '', abajo = '', corte = 0, rot = '' } = {}) {
  const k = lado || Math.min(26, 280 / c), x0 = 170 - c * k / 2 + (izq ? 12 : 0); let s = '';
  for (let i = 0; i < f; i++) for (let j = 0; j < c; j++) s += R(x0 + j * k + (corte && j >= corte ? 8 : 0), 4 + i * k, k, k, gris(i, j) ? 'g' : 'b');
  if (izq) s += T(x0 - 10 - 4 * izq.length, 8 + f * k / 2, izq, 'f');
  if (Array.isArray(abajo)) s += T(x0 + corte * k / 2, f * k + 22, abajo[0], 'f') + T(x0 + 8 + (corte + c) * k / 2, f * k + 22, abajo[1], 'f');
  else if (abajo) s += T(x0 + c * k / 2, f * k + 22, abajo, 'f');
  return svg(340, f * k + (abajo ? 30 : 8), s, rot);
}

// Ejes cartesianos. ex, ey: [hasta, paso, nombre]; trazos: [[puntos], clase]; puntos: [x, y, rótulo, dx, dy]
function plano({ ex, ey, trazos = [], puntos = [], guias = [], desde = 0, alto = 200, rot = '' }) {
  const W = 340, x0 = 40, y0 = alto + 22, an = W - x0 - 26;
  const X = v => x0 + v * an / ex[0], Y = v => y0 - (v - desde) * alto / (ey[0] - desde);
  let s = '';
  for (let v = ex[1]; v <= ex[0] + 1e-9; v += ex[1]) s += L(X(v), y0, X(v), Y(ey[0]), 'cua') + T(X(v), y0 + 16, n(v));
  for (let v = desde; v <= ey[0] + 1e-9; v += ey[1]) s += (v > desde ? L(x0, Y(v), X(ex[0]), Y(v), 'cua') : '') + T(x0 - 7, Y(v) + 4, n(v), 'der');
  s += T(x0, y0 + 16, 0);
  s += `<line x1="${x0}" y1="${y0}" x2="${W - 14}" y2="${y0}" ${PUNTA}/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="12" ${PUNTA}/>`;
  if (ex[2]) s += T(W - 14, y0 + 33, ex[2], 'der');
  if (ey[2]) s += T(x0 + 8, 13, ey[2], 'izq');
  guias.forEach(([u, v]) => s += `<path class="eje" d="M${X(u)} ${y0}V${Y(v)}H${x0}"/>`);
  trazos.forEach(([pts, c = 'gr']) => s += `<polyline class="nada ${c}" points="${pts.map(([u, v]) => X(u) + ',' + Y(v)).join(' ')}"/>`);
  puntos.forEach(([u, v, t, dx = 9, dy = -8]) => s += C(X(u), Y(v), 4.2, 'n') + (t ? T(X(u) + dx, Y(v) + dy, t, 'f ' + (dx < 0 ? 'der' : 'izq')) : ''));
  return svg(W, y0 + (ex[2] ? 40 : 24), s, rot);
}

// Gráfico de barras: datos [[nombre, valor]]
function columnas(datos, { max, paso, desde = 0, titulo = '', rot = '', valores = true, alto = 130 }) {
  const W = 340, x0 = 36, an = (W - x0 - 8) / datos.length, y0 = alto + 20, Y = v => y0 - (v - desde) * alto / (max - desde);
  let s = titulo ? T(x0, 11, titulo, 'izq') : '';
  for (let v = desde; v <= max + 1e-9; v += paso) s += L(x0, Y(v), W - 6, Y(v), v === desde ? '' : 'cua') + T(x0 - 6, Y(v) + 4, n(v), 'der');
  datos.forEach(([t, v], i) => { const w = Math.min(46, an * .62), c = x0 + an * (i + .5); s += R(c - w / 2, Y(v), w, y0 - Y(v), 'g') + T(c, y0 + 17, t) + (valores ? T(c, Y(v) - 5, n(v), 'f') : ''); });
  return svg(W, y0 + 26, s, rot);
}

// Fichas en filas y columnas
const fichas = (f, c, rot = `${f} filas de ${c} fichas`) => { const k = Math.min(24, 300 / c), x0 = 170 - c * k / 2 + k / 2; let s = ''; for (let i = 0; i < f; i++) for (let j = 0; j < c; j++) s += C(x0 + j * k, k / 2 + 2 + i * k, k * .33, 'n'); return svg(340, f * k + 4, s, rot); };

// Ángulo: arco con vértice en (x, y), entre dos direcciones en grados (0 = derecha, 90 = arriba), y su rótulo
function ang(x, y, d1, d2, r, t = '', dr = 13) {
  const q = (g, k) => [x + k * Math.cos(g * Math.PI / 180), y - k * Math.sin(g * Math.PI / 180)], u = q(d1, r), v = q(d2, r), w = q((d1 + d2) / 2, r + dr);
  return `<path class="nada" d="M${u}A${r} ${r} 0 ${d2 - d1 > 180 ? 1 : 0} 0 ${v}"/>` + (t ? T(w[0], w[1] + 5, t) : '');
}
const recto = (x, y, k = 9, sx = 1, sy = -1) => `<path class="nada" d="M${x + sx * k} ${y}V${y + sy * k}H${x}"/>`;

// Botón a una actividad de /g/ debajo de la figura del tema (en el resumen va solo la figura)
const mover = (cap, tema, slug, texto) => {
  const t = CAPS[cap].temas.find(t => t.id === tema), fig = t.fig || (() => '');
  t.fig = () => fig() + (/resumen/.test(globalThis.location?.hash) ? '' : `<a class="btn sec" style="margin:4px 0 18px" href="../g/${slug}/">${texto}</a>`);
};
