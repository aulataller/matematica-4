// Matemática 4, capítulo 3, sección 3.2: resolver ecuaciones con los gráficos de 3ˣ y del logaritmo en base 3.
const CRUCE = (() => {
  const V = { x0: -3, x1: 6, y0: -3, y1: 6 }, log3 = x => Math.log(x) / Math.log(3), LOG = 'log<sub>3</sub>';
  // Escribe un valor con dos decimales y avisa si está redondeado.
  const valor = v => (Math.abs(v * 100 - Math.round(v * 100)) < 1e-7 ? '= ' : '≈ ') + neg(v, 2);
  // La otra solución de log₃ x = x − 2, por bisección; la primera es 3.
  const otra = (() => { let a = .01, b = 1; for (let i = 0; i < 50; i++) { const c = (a + b) / 2; if (log3(c) < c - 2) a = c; else b = c; } return a; })();
  const pot = t => `3<sup>${t}</sup>`;
  return {
    libro: 4, cap: 3, bloque: 1, titulo: 'Resolver mirando un cruce', ruta: '3/funcion', alto: 292, k: 31, ox: 124, oy: 197,
    inicio(e) { e.h = 3; e.p = 1; e.t = 5; },
    entra(e, paso) { if (paso === 1) e.h = 5; if (paso === 4) e.t = 5; },
    asas: {
      H: { nombre: 'Altura de la recta', pasos: [0, 1], salto: .5, en: e => ({ x: 4.5, y: e.h }), mover(e, p) { e.h = Math.round(entre(p.y, -2, 5.5) * 2) / 2; } },
      P: { nombre: 'Punto P de la exponencial', pasos: [2], salto: .25, en: e => ({ x: e.p, y: 3 ** e.p }),
        // Sigue la curva: el lugar más cercano, de a cuartos.
        mover(e, p, g, paso, tecla) { const xs = Array.from({ length: 15 }, (_, i) => -2 + i / 4); e.p = tecla ? entre(Math.round((e.p + Math.sign((p.x - e.p) + (p.y - 3 ** e.p)) / 4) * 4) / 4, -2, 1.5) : xs.sort((a, b) => dist(p, { x: a, y: 3 ** a }) - dist(p, { x: b, y: 3 ** b }))[0]; } },
      T: { nombre: 'Entrada x', pasos: [3, 4], salto: .5, en: e => ({ x: e.t, y: 0 }), mover(e, p) { e.t = Math.round(entre(p.x, .5, 5.5) * 2) / 2; } }
    },
    dibujo(e, g, paso) {
      const n = Math.min(paso, 4), ex = g.curva(x => 3 ** x, V.x0, 1.75, 'lc'), lo = g.curva(x => x > 0 ? log3(x) : NaN, .02, V.x1, 'lb');
      let s = g.ejes(V);
      if (n < 2) {
        s += ex + g.seg({ x: V.x0, y: e.h }, { x: V.x1, y: e.h }, 'la');
        if (e.h > 0) { const c = { x: log3(e.h), y: e.h }; s += g.seg(c, { x: c.x, y: 0 }, 'fino guion') + g.pto(c) + g.pto({ x: c.x, y: 0 }); }
      } else if (n === 2) {
        const p = { x: e.p, y: 3 ** e.p }, q = { x: p.y, y: p.x };
        s += g.seg({ x: V.x0, y: V.x0 }, { x: V.x1, y: V.x1 }, 'fino guion') + ex + lo + g.seg(p, q, 'fino') + g.pto(q, 'pb', 6.5) + g.txt(p, 'P', -18, -10) + g.txt(q, 'Q', 14, 17, 'pb');
      } else {
        s += lo + g.seg({ x: -1, y: -3 }, { x: 6, y: 4 }, 'la') + (n === 4 || paso > 4 ? g.seg({ x: e.t, y: -3 }, { x: e.t, y: 6 }, 'fino guion') + g.pto({ x: e.t, y: log3(e.t) }, 'pb', 6) + g.pto({ x: e.t, y: e.t - 2 }, 'pa', 6) : g.seg({ x: e.t, y: -3 }, { x: e.t, y: 6 }, 'fino guion'));
        if (paso > 4) s += g.pto({ x: 3, y: 1 }) + g.pto({ x: otra, y: otra - 2 });
      }
      return s;
    },
    datos(e, paso) {
      if (paso < 2) return `<p class="formula"><span class="tc">${Y_} = ${pot(X_)}</span> · <span class="ta">${Y_} = ${neg(e.h)}</span></p><p class="estado">${e.h > 0 ? `Se cortan en ${X_} ${valor(log3(e.h))}` : 'No se cortan'}</p>`;
      if (paso === 2) { const a = neg(e.p, 2), b = neg(3 ** e.p, 2), s = valor(3 ** e.p)[0]; return `<p class="formula"><span class="tc">${Y_} = ${pot(X_)}</span> · <span class="tb">${Y_} = ${LOG}${NB}${X_}</span></p><p class="estado"><span class="tc">P ${s} (${a};${NB}${b})</span> · <span class="tb">Q ${s} (${b};${NB}${a})</span></p>`; }
      return `<p class="formula"><span class="tb">${Y_} = ${LOG}${NB}${X_}</span> · <span class="ta">${Y_} = ${X_} − 2</span></p><p class="estado">Con ${X_} = ${neg(e.t)}: <span class="tb">${neg(log3(e.t), 2)}</span> y <span class="ta">${neg(e.t - 2)}</span></p>`;
    },
    pasos: [
      { q: `Llevá la recta a ${Y_} = 5. ¿Qué ecuación resuelve ese cruce?`, cortas: true, ops: [pot(X_) + ' = 5', X_ + '<sup>3</sup> = 5', pot('5') + ' = ' + X_], ok: 0,
        no: { 1: 'La curva es una potencia de 3. ¿Dónde va la entrada?', 2: `Ahí 5 sería la entrada. En la recta, ${Y_} vale 5.` },
        si: `Sí. La solución es ${LOG}${NB}5, cerca de 1,46: el exponente que hay que ponerle al 3 para que dé 5.` },
      { q: 'Bajá la recta. ¿Cuándo deja de cortar a la curva?', ops: ['Cuando su altura es menor que 1', 'Cuando su altura es 0 o negativa', 'Nunca deja de cortarla'], ok: 1,
        no: { 0: 'Probá con altura 0,5: todavía hay un cruce, a la izquierda.', 2: 'Bajala un poco más.' },
        si: `Sí. ${pot(X_)} es siempre positivo: por eso 0 y los negativos no tienen logaritmo.` },
      { q: 'Mové P por la exponencial. ¿Qué coordenadas tiene Q, su reflejo en el logaritmo?', ops: ['Las mismas que P', 'Las de P con el signo cambiado', 'Las de P cambiadas de lugar'], ok: 2,
        no: { 0: 'Llevá P a (1; 3) y leé Q.', 1: 'Llevá P a (1; 3) y leé Q.' },
        si: `Sí. Si 3<sup>1</sup> = 3, entonces ${LOG}${NB}3 = 1: el logaritmo deshace la potencia.` },
      { q: `Ahora ${LOG}${NB}${X_} = ${X_} − 2. ¿Cuántas soluciones tiene?`, cortas: true, ops: ['0', '1', '2'], ok: 2,
        no: { 0: 'Buscá dónde se cortan la recta y la curva.', 1: 'Mirá también cerca del eje vertical, abajo.' },
        si: 'Sí, dos: una por cada cruce. Una está muy cerca del eje vertical.' },
      { q: 'Una de las dos es un número entero. Llevá el punto hasta ella.', logro(e) { return e.t === 3 ? this.si : null; }, avance: e => e.t < 3 ? 'Ahí la curva va por arriba de la recta.' : 'Ahí la recta va por arriba de la curva.',
        si: `¡Es 3! ${LOG}${NB}3 = 1 y 3 − 2 = 1. La otra se lee en el gráfico: es cerca de ${neg(otra, 2)}.` }
    ],
    cierre: `¡Muy bien! Ahora pensá cuántas soluciones tiene ${LOG}${NB}${X_} = ${X_}.`
  };
})();
