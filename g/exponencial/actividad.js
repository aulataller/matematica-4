// Matemática 4, capítulo 2, sección 3: y = k · aˣ + c. En la última pregunta, cada cuadrito vertical vale 20.
const EXPONENCIAL = (() => {
  const VISTAS = [{ V: { x0: -5, x1: 5, y0: -4, y1: 4 }, u: 1, ox: 180, oy: 136, xc: -4 }, { V: { x0: 0, x1: 9, y0: 0, y1: 6 }, u: 20, ox: 42, oy: 226, xc: 8 }];
  const vista = e => VISTAS[e.v];
  // Redondea a medios cuadritos, sin salirse de la ventana.
  const medio = (y, e, k = 0) => { const { V, u } = vista(e), m = V.y0 < 0 ? V.y0 + .5 : 0; return Math.round(entre(y, Math.max(m, m - k / u), Math.min(V.y1 - .5, V.y1 - .5 - k / u)) * 2) / 2 * u; };
  const O = {
    libro: 4, cap: 2, bloque: 1, titulo: 'Mover una exponencial', ruta: '2/mover', alto: 272, k: 33, ox: 180, oy: 136,
    inicio(e) { e.v = 0; e.k = 1; e.a = 2; e.c = 0; },
    entra(e, paso) {
      const v = paso === 3 ? 1 : 0;
      if (v !== e.v) { e.v = v; [e.k, e.a, e.c] = v ? [40, 2, 0] : [1, 2, 0]; }
      if (paso === 2) { e.k = 1; e.a = 2; e.c = 0; }
      O.ox = vista(e).ox; O.oy = vista(e).oy;
    },
    controles: [{ id: 'a', nombre: 'Base a', rotulo: v => `<i class="v">a</i> = ${neg(v, 2)}`, valores: [.5, .8, 1.25, 2, 3] }],
    asas: {
      K: { nombre: 'Corte con el eje vertical, que cambia k', salto: .5, en: e => ({ x: 0, y: (e.k + e.c) / vista(e).u }),
        mover(e, p) { const k = medio(p.y, e) - e.c; if (k) e.k = k; } }, // con k = 0 no hay exponencial
      C: { nombre: 'Asíntota, que cambia c', salto: .5, en: e => ({ x: vista(e).xc, y: e.c / vista(e).u }),
        mover(e, p) { e.c = medio(p.y, e, e.k); } }
    },
    dibujo(e, g) {
      const { V, u } = vista(e), c = e.c / u;
      return g.ejes({ ...V, ry: v => neg(v * u) }) + (e.v ? g.txt({ x: 0, y: 0 }, '0', -9, 11, 'nu') : '')
        + g.seg({ x: V.x0, y: c }, { x: V.x1, y: c }, 'lb fina cortada') + g.curva(x => (e.k * e.a ** x + e.c) / u, V.x0, V.x1, 'lc');
    },
    datos: e => `<p class="formula">${Y_} = ${veces(e.k)}${Math.abs(e.k) === 1 ? '' : ' · '}${neg(e.a, 2)}<sup>${X_}</sup>${mas(e.c)}</p><p class="estado">Corte vertical: ${neg(e.k + e.c)} · <span class="tb">Asíntota: ${Y_} = ${neg(e.c)}</span></p>`,
    pasos: [
      { q: 'Mové los dos puntos y cambiá _a_. ¿Qué número mueve la asíntota?', cortas: true, ops: ['_k_', '_a_', '_c_'], ok: 2,
        no: { 0: 'Mové solo el punto del eje vertical y mirá la recta punteada.', 1: 'Cambiá solo _a_ y mirá la recta punteada.' },
        si: 'Sí. La potencia se acerca a 0, y _c_ sube o baja todo el gráfico, con su asíntota.' },
      { q: '¿Cuándo queda el gráfico por debajo de la asíntota?', cortas: true, ops: ['Si _k_ < 0', 'Si _a_ < 1', 'Si _c_ < 0'], ok: 0,
        no: { 1: 'Elegí _a_ = 0,5 y mirá de qué lado queda.', 2: 'Bajá la asíntota: el gráfico baja con ella.' },
        si: 'Sí. La potencia es siempre positiva: el signo de _k_ decide de qué lado queda.' },
      { q: 'Cambiá _a_ de 2 a 0,5. ¿Qué le pasa al gráfico?', ops: ['Baja 1,5', 'Se refleja en el eje vertical', 'Se refleja en el eje horizontal'], ok: 1,
        no: { 0: 'Mirá el corte con el eje vertical: ¿se movió?', 2: 'Mirá si queda arriba o abajo del eje horizontal.' },
        si: `Sí. Como 0,5 es el inverso de 2, 0,5<sup>${X_}</sup> = 2<sup>−${X_}</sup>: lo que pasaba a la derecha ahora pasa a la izquierda.` },
      { q: 'Un café empieza en 80 °C y se acerca a los 20 °C del ambiente. Buscá su gráfico.', logro(e) { return e.k + e.c === 80 && e.c === 20 && e.a < 1 ? this.si : null; },
        avance: e => e.c !== 20 ? '¿A qué altura va la asíntota?' : e.k + e.c !== 80 ? 'La asíntota está bien. ¿Dónde empieza el gráfico?' : 'Empieza en 80. Ahora elegí una base para que se enfríe.',
        si: '¡Eso! _c_ = 20 es la temperatura del ambiente y _k_ = 60, los grados que le sobran al café al principio.' }
    ],
    cierre: '¡Muy bien! Ahora escribí la fórmula de una bebida que sale de la heladera a 5 °C y se acerca a los 25 °C del ambiente.'
  };
  return O;
})();
