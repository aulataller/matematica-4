// Matemática 4, capítulo 9, sección 3: D recorre la recta; P está en la mediatriz de FD y en la perpendicular por D.
const PARABOLA = (() => {
  const TOPE = 7, alturaP = (f, d) => (d * d + f * f) / (2 * f), limite = f => Math.min(4.8, Math.floor(Math.sqrt(2 * f * TOPE - f * f) * 10) / 10);
  const P = e => ({ x: e.d, y: alturaP(e.f, e.d) });
  const curva = (g, f, c) => g.curva(x => alturaP(f, x), -limite(f), limite(f), c);
  return {
    libro: 4, cap: 9, bloque: 3, titulo: 'Una parábola con rastro', ruta: '9/parabola', alto: 284, k: 33, ox: 180, oy: 250,
    inicio(e) { e.f = 3; e.d = 3; e.m = []; },
    entra(e, paso) { e.m = []; e.f = 3; e.d = paso === 1 ? 2.6 : 3; },
    asas: {
      D: { nombre: 'Punto D de la recta', salto: .2, en: e => ({ x: e.d, y: 0 }),
        mover(e, p) {
          const a = e.d, l = limite(e.f); e.d = Math.round(entre(p.x, -l, l) * 10) / 10 + 0;
          // El rastro no deja huecos aunque el dedo vaya rápido.
          for (let i = Math.round(Math.min(a, e.d) * 5); i <= Math.round(Math.max(a, e.d) * 5); i++) if (!e.m.includes(i)) e.m.push(i);
        } },
      F: { nombre: 'Foco F', pasos: [2], salto: .5, en: e => ({ x: 0, y: e.f }), mover(e, p) { e.f = Math.round(entre(p.y, 1, 5) * 2) / 2; e.d = entre(e.d, -limite(e.f), limite(e.f)); } }
    },
    dibujo(e, g, paso, ya) {
      const F = { x: 0, y: e.f }, D = { x: e.d, y: 0 }, p = P(e), M = { x: e.d / 2, y: e.f / 2 }, l = Math.hypot(e.d, e.f), u = { x: e.f / l, y: -e.d / l }, w = { x: -u.y, y: u.x };
      const s = Math.sign(u.y) || 1;
      return g.seg({ x: -5.3, y: 0 }, { x: 5.3, y: 0 }) + (paso >= 2 ? curva(g, 3, 'gris') + curva(g, e.f, 'lc') : ya ? curva(g, 3, 'lc') : e.m.filter(i => Math.abs(i / 5) <= limite(e.f)).map(i => g.pto({ x: i / 5, y: alturaP(e.f, i / 5) }, 'pc', 3)).join(''))
        + g.seg(F, D, 'fino guion') + g.seg({ x: M.x - 12 * u.x, y: M.y - 12 * u.y }, { x: M.x + 12 * u.x, y: M.y + 12 * u.y }, 'fino') + g.recto(M, u, w, 7)
        + g.seg(p, F, 'la') + g.seg(p, D, 'lb') + (e.d ? g.recto(D, { x: -Math.sign(e.d), y: 0 }, { x: 0, y: 1 }) : '') + g.pto(F) + g.pto(p, 'fijo', 6)
        + g.txt(F, 'F', e.d > 0 ? -17 : 17, 0) + g.txt(p, 'P', e.d < 0 ? -16 : 16, -10) + g.txt(D, 'D', 0, 22);
    },
    datos(e) { const v = P(e).y; return barra('PF', [[v / TOPE, 'fa']], num(v)) + barra('PD', [[v / TOPE, 'fb']], num(v)); },
    pasos: [
      { q: 'Mové D por toda la recta. ¿Qué curva va marcando P?', cortas: true, ops: ['Recta', 'Parábola', 'Elipse'], ok: 1,
        no: { 0: 'Llevá D de una punta a la otra y mirá las marcas.', 2: 'Llevá D de una punta a la otra: ¿la curva se cierra?' },
        si: 'Sí. F es su foco y la recta por donde va D, su directriz.' },
      { q: 'PF y PD miden siempre lo mismo. ¿Por qué?', ops: ['D está en la recta', 'P está en la mediatriz de FD', 'PD es perpendicular a la recta'], ok: 1,
        no: { 0: 'Eso no dice nada de la distancia a F.', 2: 'Eso hace que PD sea la distancia a la recta. ¿Y PF?' },
        si: 'Sí. Todo punto de la mediatriz está a igual distancia de F y de D. Y PD es la distancia de P a la recta.' },
      { q: 'Acercá F a la recta. ¿Cómo queda la parábola?', cortas: true, ops: ['Más abierta', 'Más cerrada', 'Igual'], ok: 1,
        no: { 0: 'Comparala con la gris, que es la del principio.', 2: 'Comparala con la gris, que es la del principio.' },
        si: 'Sí. Y si F se aleja de la recta, la parábola se abre.' }
    ],
    cierre: '¡Muy bien! Ahora buscá en la hoja un punto de la parábola solo con regla y compás.'
  };
})();
