// Matemática 4, capítulo 4, sección 4.1: y = a(x − p)(x − q)(x − r). Las raíces se mueven de a décimos.
const RAIZ = (() => {
  const V = { x0: -5, x1: 5, y0: -15, y1: 15 };
  // Raíces distintas con su multiplicidad, de menor a mayor.
  const raices = e => [...new Set(e.r)].sort((a, b) => a - b).map(v => ({ v, n: e.r.filter(x => x === v).length }));
  const factor = ({ v, n }) => (v === 0 ? X_ : `(${menos(v)})`) + (n > 1 ? `<sup>${n}</sup>` : '');
  const punto = i => ({
    nombre: 'Raíz ' + (i + 1), salto: .1, en: e => ({ x: e.r[i], y: 0 }),
    // Cerca de otra raíz, se junta con ella.
    mover(e, p, g, paso, tecla) { let x = entre(p.x, -4.5, 4.5); const o = tecla ? undefined : e.r.find((v, j) => j !== i && Math.abs(v - x) < .16); e.r[i] = o === undefined ? Math.round(x * 10) / 10 + 0 : o; }
  });
  return {
    libro: 4, cap: 4, bloque: 2, titulo: 'Arrastrar una raíz', ruta: '4/signos', alto: 272, k: 33, ky: 8.4, ox: 180, oy: 136,
    inicio(e) { e.a = 1; e.r = [-3, 1, 2]; },
    entra(e, paso) { if (paso === 0) { e.a = 1; e.r = [-3, 1, 2]; } },
    controles: [{ id: 'a', nombre: 'Número a', rotulo: v => `<i class="v">a</i> = ${neg(v)}`, valores: [-2, -1, -.5, .5, 1, 2] }],
    asas: { P: punto(0), Q: punto(1), R: punto(2) },
    dibujo: (e, g) => g.ejes({ ...V, py: 5 }) + g.curva(x => e.r.reduce((s, r) => s * (x - r), e.a), V.x0, V.x1, 'lc'),
    datos: e => `<p class="formula">${Y_} = ${veces(e.a)}${raices(e).sort((s, t) => (t.v === 0) - (s.v === 0)).map(factor).join('')}</p><p class="estado">Raíces: ${raices(e).map(({ v, n }) => neg(v) + ['', '', ' (doble)', ' (triple)'][n]).join(' · ')}</p>`,
    pasos: [
      { q: 'Llevá de a poco la raíz 2 hasta el 1. ¿Qué hace el gráfico cuando se juntan?', ops: ['Cruza el eje', 'Toca el eje y vuelve', 'Deja de tocar el eje'], ok: 1,
        no: { 0: 'Mirá de qué lado del eje está antes y después del 1.', 2: 'Miralo justo en el 1.' },
        si: `Sí. El factor (${X_} − 1)<sup>2</sup> no es negativo de ningún lado del 1: ahí el signo no cambia.` },
      { q: 'Cambiá el signo de _a_. ¿Qué queda en su lugar?', ops: ['Las raíces', 'El corte con el eje vertical', 'La parte que está arriba del eje'], ok: 0,
        no: { 1: 'Mirá ese corte con _a_ = 1 y con _a_ = −1.', 2: 'Pasá de _a_ = 1 a _a_ = −1 y mirá qué partes quedan arriba.' },
        si: 'Sí. Donde un factor vale 0, el producto vale 0 con cualquier _a_. Lo demás cambia de signo.' },
      { q: 'Ahora juntá las tres raíces. ¿Cuántas veces cruza el eje el gráfico?', cortas: true, ops: ['1', '2', '3'], ok: 0,
        no: { 1: 'Mirá si las tres quedaron en el mismo punto.', 2: 'Eso pasa con tres raíces separadas.' },
        si: 'Sí, una. El factor está tres veces y al pasar por la raíz cambia de signo: es una cúbica corrida.' }
    ],
    cierre: '¡Muy bien! Ahora escribí una función de grado 3 que toque el eje en −2 y lo cruce en 4.'
  };
})();
