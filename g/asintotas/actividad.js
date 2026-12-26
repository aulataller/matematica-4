// Matemática 4, capítulo 6, sección 2: y = 3/(x − h) + v contra y = (2x + 1)/(x − 1).
const ASINTOTAS = (() => {
  const V = { x0: -6, x1: 6, y0: -5, y1: 5 }, fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`, OTRA = fr(`2${X_} + 1`, `${X_} − 1`);
  const hip = (h, v) => x => x === h ? NaN : 3 / (x - h) + v;
  return {
    libro: 4, cap: 6, bloque: 2, titulo: 'Correr las asíntotas', ruta: '6/homografica', alto: 282, k: 27, ox: 180, oy: 141,
    inicio(e) { e.h = 0; e.v = 0; },
    entra(e, paso, g, ya) { if (paso === 1 && !ya) { e.h = -2; e.v = -1; } if (paso === 2) { e.h = 1; e.v = 2; } },
    asas: { C: { nombre: 'Cruce de las asíntotas', pasos: [0, 1], salto: 1, en: e => ({ x: e.h, y: e.v }), mover(e, p) { e.h = Math.round(entre(p.x, -4, 4)) + 0; e.v = Math.round(entre(p.y, -3, 3)) + 0; } } },
    dibujo: (e, g, paso) => g.ejes(V) + g.seg({ x: e.h, y: V.y0 }, { x: e.h, y: V.y1 }, 'la fina cortada') + g.seg({ x: V.x0, y: e.v }, { x: V.x1, y: e.v }, 'lb fina cortada')
      + (paso > 0 ? g.curva(hip(1, 2), V.x0, V.x1, 'gris grueso') : '') + g.curva(hip(e.h, e.v), V.x0, V.x1, 'lc'),
    datos: e => `<p class="formula">${Y_} = ${fr('3', menos(e.h))}${mas(e.v)}</p><p class="estado">Asíntotas: <span class="ta">${X_} = ${neg(e.h)}</span> e <span class="tb">${Y_} = ${neg(e.v)}</span></p>`,
    pasos: [
      { q: `En ${Y_} = ${fr('3', `${X_} − _h_`)} + _v_, mové el cruce de las asíntotas. ¿Cuál mueve _h_?`, cortas: true, ops: ['La vertical', 'La horizontal', 'Las dos'], ok: 0,
        no: { 1: 'Corré el punto solo hacia un costado y mirá qué número cambia.', 2: 'Corré el punto solo hacia arriba: ¿cambia _h_?' },
        si: `Sí. En ${X_} = _h_ el denominador vale 0. Y _v_ mueve la horizontal, porque la fracción se acerca a 0.` },
      { q: `En gris está ${Y_} = ${OTRA}. Mové tu hipérbola hasta que la tape.`, logro(e) { return e.h === 1 && e.v === 2 ? this.si : null; },
        avance: e => e.h === 1 ? 'La asíntota vertical coincide. Falta la horizontal.' : e.v === 2 ? 'La asíntota horizontal coincide. Falta la vertical.' : '¿Dónde se anula el denominador de la gris?',
        si: '¡Coinciden! Con _h_ = 1 y _v_ = 2 son la misma función, escrita de dos maneras.' },
      { q: `¿Qué da la división de 2${X_} + 1 por ${X_} − 1?`, ops: ['Cociente 3 y resto 2', 'Cociente 2 y resto 3', 'Cociente 2 y resto 1'], ok: 1,
        no: { 0: `Comprobalo: 3 · (${X_} − 1) + 2, ¿da 2${X_} + 1?`, 2: `Comprobalo: 2 · (${X_} − 1) + 1, ¿da 2${X_} + 1?` },
        si: `Sí. Por eso ${OTRA} = 2 + ${fr('3', `${X_} − 1`)}: el cociente es la asíntota horizontal y el resto queda sobre el divisor.` }
    ],
    cierre: `¡Muy bien! Ahora dividí 4${X_} − 5 por ${X_} − 2 y anticipá sus asíntotas.`
  };
})();
