{
  const $ = s => document.querySelector(s), app = $('#app');
  const seguro = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const LETRAS = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce'];
  const enLetras = k => LETRAS[k] || k;

  // Cada bloque del libro tiene su color (estilo.css)
  const bloque = N => LIBRO.bloques.findIndex(b => b[2].includes(N)) % 4 + 1;
  // El nombre viejo se conserva para no perder el avance de quien ya empezó
  const CLAVE = 'recupera-m' + LIBRO.n;

  // Lo que hizo cada estudiante queda solo en su navegador.
  const leerGuardado = k => { try { return JSON.parse(localStorage.getItem(k) || '{}'); } catch { return {}; } };
  const grabar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
  const clave = N => CLAVE + '-c' + N;
  const vacio = () => ({ diag: {}, paso: 0, ej: {}, txt: {}, ex: {}, exVista: {} });
  let CAP, T = [], S = vacio();                                                 // capítulo abierto

  const guardar = () => {
    // Un resumen chico para mostrar el avance en la portada sin cargar el capítulo
    S.av = [T.filter(practicado).length, T.length, diagHecho() ? pendientes().length : -1];
    grabar(clave(CAP.num), S);
  };
  const cargar = N => CAPS[N] ? Promise.resolve() : new Promise((si, no) => {
    const s = document.createElement('script'); s.src = `contenido/c${N}.js`; s.onload = si; s.onerror = no; document.head.append(s);
  });
  const abrir = N => { CAP = CAPS[N]; T = CAP.temas; S = { ...vacio(), ...leerGuardado(clave(N)) }; };

  // Estado de cada tema
  const tema = id => T.find(t => t.id === id);
  const diagHecho = () => CAP.diag.every((_, i) => S.diag[i] !== undefined);
  const fallas = id => CAP.diag.map((d, i) => ({ d, i })).filter(({ d, i }) => d.t === id && S.diag[i] !== d.ok);
  const idEj = (t, i) => t.id + '-' + i;
  const listo = (t, i) => t.ej[i].tipo === 'txt' ? !!S.txt[idEj(t, i)]?.vista : S.ej[idEj(t, i)]?.e === 'ok';
  const hechos = t => t.ej.filter((_, i) => listo(t, i)).length;
  const practicado = t => hechos(t) === t.ej.length;
  const pendientes = () => diagHecho() ? T.filter(t => fallas(t.id).length) : T;
  const siguiente = () => pendientes().find(t => !practicado(t));
  const ir = r => `#${CAP.num}${r ? '/' + r : ''}`;
  const conejo = (pose, c = '') => `<img class="conejo ${c}" src="img/${pose}.png" alt="">`;

  // Matemática de los resúmenes: {…} no se corta; [a/b] es una fracción; ^ y _ son exponente y subíndice; las letras sueltas van en cursiva
  const PALABRA = /^(cm|dm|mm|km|mL|no|kg|al)$/;
  const formula = s => m(s.replace(/[A-Za-zÁÉÍÓÚáéíóúñΩ]+/g, (w, i) => w.length > 2 || PALABRA.test(w) || w === 'o' || (/^[mL]$/.test(w) && /\d $/.test(s.slice(0, i))) ? w : `\x01${w}\x02`)
    .replace(/</g, '&lt;').replace(/\^\{([^}]*)\}/g, '<sup>$1\x03sup>').replace(/\^(\x01.\x02|\d+)/g, '<sup>$1\x03sup>').replace(/_\{([^}]*)\}/g, '<sub>$1\x03sub>').replace(/_(\x01.\x02|\d)/g, '<sub>$1\x03sub>')
    .replace(/√\(((?:[^()]|\([^()]*\))*)\)/g, (_, a) => raiz(a)).replace(/<\/span>/g, '\x03span>').replace(/\[([^\[\]/]*)\/([^\[\]/]*)\]/g, (_, a, b) => fr(a, b))
    .replace(/\x03/g, '</').replace(/\x01/g, '<i>').replace(/\x02/g, '</i>'));
  const mat = s => s.replace(/\{((?:[^{}]|\{[^{}]*\})*)\}/g, (_, a) => formula(a));

  const reng = s => s.split('<br>').map(l => `<p>${mat(l)}</p>`).join('');

  // Los cuatro pasos: en todas las pantallas llevan el mismo nombre, el mismo dibujo y la misma frase
  const IC = {
    diagnostico: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M8 10.5l2 2 3.5-4"/>',
    ruta: '<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H16a3.5 3.5 0 0 0 0-7H8a3.5 3.5 0 0 1 0-7h7.5"/>',
    resumen: '<path d="M12 6.5C10 4.8 7 4.5 3 4.5v14c4 0 7 .3 9 2 2-1.7 5-2 9-2v-14c-4 0-7 .3-9 2zM12 6.500v14"/>',
    examen: '<path d="M4 20l1-4.500L16.5 4a2.1 2.1 0 0 1 3 0l.5.5a2.1 2.1 0 0 1 0 3L8.5 19zM14 6.500l3.5 3.5"/>',
    casa: '<path d="M3.5 11L12 4l8.5 7M6 9.500V20h12V9.5"/>'
  };
  const ic = k => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
  const PASOS = [['diagnostico', 'Diagnóstico', 'Descubrí cuánto ya sabés.', 'piensa'], ['ruta', 'Mi ruta', 'Avanzá tema por tema.', 'arma'], ['resumen', 'Resumen', 'Repasá con ejemplos.', 'lee'], ['examen', 'Examen', 'Comprobá cuánto avanzaste.', 'escribe']];
  const cab = (k, titulo) => { const p = PASOS.find(p => p[0] === k); return `<header class="cab"><div><h1>${titulo || p[1]}</h1><p>${p[2]}</p></div>${conejo(p[3])}</header>`; };

  // ---------- Portada con los 14 capítulos ----------
  const avance = N => {
    const s = leerGuardado(clave(N)), a = s.av;
    if (a && a[0] === a[1]) return 'Completo';
    if (a && a[0]) return `${a[0]} de ${a[1]} temas`;
    if (a && a[2] > 0) return `${a[2]} para practicar`;
    if (a && a[2] === 0) return 'Diagnóstico: todo bien';
    return s.paso ? 'Empezado' : '';
  };
  const portada = () => {
    return `<header class="tapa"><div><p>Intensificá ${LIBRO.titulo}</p><h1>Retomá desde lo que ya sabés</h1></div>${conejo('magia')}</header>
    <p class="lema">Preguntale a tu docente qué contenidos entran.</p>
    <h2>Elegí un capítulo</h2>
    ${LIBRO.bloques.map(([b, t, l], i) => `<section class="bl" data-b="${i % 4 + 1}"><h3 class="bloque">${t}</h3><ul class="caps">${l.map(N => `<li><a href="#${N}"><i>${N}</i><b>${LIBRO.caps[N][0]}</b>${LIBRO.caps[N][2] ? `<em>${LIBRO.caps[N][2]}</em>` : ''}<small>${avance(N)}</small></a></li>`).join('')}</ul></section>`).join('')}
    <footer>Tus respuestas quedan solo en este navegador.</footer>`;
  };

  // ---------- Modelos de examen: un ejercicio por pantalla ----------
  let exN = 0;
  const puntos = (k, act, hecho, dato) => `<div class="puntos">${Array.from({ length: k }, (_, i) => `<button data-${dato}="${i}" aria-label="Ejercicio ${i + 1}" ${i === act ? 'aria-current="true"' : ''} class="${hecho(i)}">${i + 1}</button>`).join('')}</div>`;
  const ejerExamen = (x, i, st, id) => `<section class="ex" id="ex${id}">
    ${x.q[0] ? `<div class="par">${x.q[0]}</div>` : ''}${x.q[1] ? `<ol type="a">${x.q[1].map(q => `<li>${q}</li>`).join('')}</ol>` : ''}
    ${st.exVista[id] ? `<div class="res"><h3>Una resolución posible</h3>${x.res.map(r => `<div class="par">${r}</div>`).join('')}</div>
      <details class="mas"><summary>¿Cuándo alcanza?</summary><p class="si"><b>Alcanza.</b> ${x.si}</p><p class="no"><b>Para revisar.</b> ${x.no}</p></details>
      <h3>¿Cómo te fue?</h3>
      <div class="tres">${['Me salió', 'A medias', 'Lo practico'].map((o, k) => `<button data-ex="${id}" data-v="${k}" aria-pressed="${st.ex[id] === k}">${o}</button>`).join('')}</div>`
      : `<button class="btn" data-ver="${id}">Ver la resolución</button>`}</section>`;
  const examenVista = (l, st, repaso) => {
    const marc = l.filter(e => st.ex[e.id] !== undefined).length; exN = Math.min(exN, l.length - 1); const e = l[exN];
    return `<p class="guia">Resolvé en tu hoja y después compará.</p>${puntos(l.length, exN, i => st.ex[l[i].id] === undefined ? '' : st.ex[l[i].id] ? 'medio' : 'ok', 'exir')}
    ${ejerExamen(e.x, e.i, st, e.id)}
    <div class="pie">${exN ? `<button class="btn sec" data-exir="${exN - 1}">Anterior</button>` : ''}${exN < l.length - 1 ? `<button class="btn sec" data-exir="${exN + 1}">Siguiente</button>` : ''}</div>
    ${marc < l.length ? '' : `<h2>${repaso ? 'Antes del examen, repasá' : 'Te salieron todos'}</h2>${repaso}`}
    ${marc ? '<p><button class="lk" data-reex>Empezar de nuevo</button></p>' : ''}`;
  };

  // ---------- Un capítulo ----------
  const vistas = {
    inicio() {
      const f = diagHecho() ? pendientes().length : 0, h = [diagHecho() ? 'Hecho' : '', diagHecho() ? (f ? temas(f) : 'Todo bien') : '', '', Object.keys(S.ex).length ? `${Object.keys(S.ex).length} de ${CAP.examen.length}` : ''];
      const act = !diagHecho() ? 0 : siguiente() ? 1 : 3;
      return `<header class="tapa cap"><b class="numero">${CAP.num}</b><div><h1>${LIBRO.caps[CAP.num][0]}</h1>${LIBRO.caps[CAP.num][2] ? `<p>${LIBRO.caps[CAP.num][2]}</p>` : ''}</div></header>
      <ol class="pasos4">${PASOS.map(([k, t, q, p], i) => `<li class="${i === act ? 'act' : ''} ${i === 0 && diagHecho() ? 'hecho' : ''}"><a href="${ir(k)}">${i === act ? conejo(p) : ''}<span class="dib">${ic(k)}</span><b>${t}</b><span>${q}</span>${i === act ? `<em>${i ? 'Seguir' : Object.keys(S.diag).length ? 'Seguir' : 'Empezar'}</em>` : h[i] ? `<small>${h[i]}</small>` : ''}</a></li>`).join('')}</ol>
      <details class="mas"><summary>¿Qué entra en tu examen?</summary><p>Preguntale a tu docente. ${CAP.fuera || ''}</p>${CAP.previo ? `<p>${CAP.previo}</p>` : ''}</details>
      <footer>${borrar()}</footer>`;
    },

    diagnostico() {
      const i = S.paso, N = CAP.diag.length;
      if (i >= N && diagHecho()) return resultado();
      const d = CAP.diag[i], e = S.diag[i];
      return `${i ? '' : cab('diagnostico')}<p class="prog"><progress max="${N}" value="${i + 1}" aria-label="Avance"></progress><span>${i + 1} de ${N}</span></p>
      <div class="preg">${d.q}</div>
      <div class="ops">${d.ops.map((o, k) => `<button data-d="${k}" aria-pressed="${e === k}">${o}</button>`).join('')}
      <button data-d="-1" class="nose" aria-pressed="${e === -1}">Lo quiero aprender</button></div>
      ${i ? '<button class="lk" data-ir="-1">Pregunta anterior</button>' : ''}`;
    },

    ruta() {
      const pend = pendientes(), sig = siguiente();
      return `${cab('ruta')}
      ${mapa(pend)}
      <a class="btn" href="${ir(sig ? sig.id : 'examen')}">${sig ? (hechos(sig) ? 'Seguir con ' : 'Empezar por ') + sig.t.toLowerCase() : 'Ir al examen'}</a>
      ${diagHecho() ? '' : `<p class="guia"><a href="${ir('diagnostico')}">Hacé el diagnóstico</a> y te armamos la ruta.</p>`}`;
    },

    resumen() {
      return `${cab('resumen')}<nav class="chips" aria-label="Temas">${T.map(t => `<button data-a="${t.id}">${t.t}</button>`).join('')}</nav>
      ${T.map(t => `<section class="tarj" id="r-${t.id}"><h2>${t.t}</h2>${CAP.resumen[t.id].map(([q, idea, ej, gral, nota], k) => `<div class="prop"><h3>${mat(q)}</h3>${reng(idea)}${CAP.figs?.[t.id] === k ? t.fig() : ''}${ej ? `<div class="ejm"><b>Por ejemplo</b>${reng(ej)}</div>` : ''}${gral ? `<div class="gral"><b>En general</b>${reng(gral)}</div>` : ''}${nota ? `<p class="nota">${mat(nota)}</p>` : ''}</div>`).join('')}</section>`).join('')}
      <a class="btn" href="${ir('examen')}">Ir al examen</a>`;
    },

    examen() {
      const flojos = [...new Set(CAP.examen.flatMap((x, i) => S.ex[i] > 0 ? x.temas : []))].map(tema);
      return cab('examen') + examenVista(CAP.examen.map((x, i) => ({ i, id: i, x })), S, flojos.length ? `<ul class="lista">${flojos.map(t => `<li><a href="${ir(t.id)}"><b>${t.t}</b></a></li>`).join('')}</ul>` : '');
    }
  };
  const temas = k => k === 1 ? 'Un tema' : `${k} temas`;
  const borrar = () => `<p id="borrar"><button class="lk" data-borrar>Borrar lo que hice acá</button></p>`;
  const ideas = t => `<div class="ideas">${t.esencial.map(([a, b], i) => b ? `<details ${!i ? 'open' : ''}><summary><span>${a}</span></summary><p>${b}</p></details>` : `<p class="sola">${a}</p>`).join('')}</div>`;

  // Qué tema hace falta para cuál. CAP.mapa: filas de uno o dos temas, de arriba hacia abajo.
  const mapa = pend => {
    const sig = siguiente();
    const c = id => { const t = tema(id), ok = practicado(t) || !pend.includes(t), e = practicado(t) ? 'Practicado' : ok ? 'Ya lo sabés' : hechos(t) ? `${hechos(t)} de ${t.ej.length}` : ''; return `<a href="${ir(id)}" class="${ok ? 'ok' : ''} ${t === sig ? 'sig' : ''}"><b>${t.t}</b>${e ? `<span>${e}</span>` : ''}</a>`; };
    const cx = (f, i) => f.length === 1 ? 150 : 75 + 150 * i;
    return `<nav class="mapa" aria-label="Qué tema ayuda a cuál">${CAP.mapa.map((f, k) => {
      const ant = CAP.mapa[k - 1], fl = ant ? f.flatMap((id, i) => ant.flatMap((a, j) => tema(id).antes.includes(a) ? [[cx(ant, j), cx(f, i)]] : [])) : [];
      return `${ant ? `<svg viewBox="0 0 300 26" aria-hidden="true">${fl.map(([u, v]) => `<path d="M${u + (v - u) * .27} 0L${v - (v - u) * .04} 21" ${PUNTA}/>`).join('')}</svg>` : ''}<div class="f${f.length}">${f.map(c).join('')}</div>`;
    }).join('')}</nav>`;
  };

  const resultado = () => {
    const pend = pendientes();
    return `<header class="cab"><div><h1>${pend.length ? (pend.length < T.length ? `Ya sabés ${T.length - pend.length} de ${T.length} temas` : 'Tu ruta está lista') : 'Ya sabés todo esto'}</h1><p>${pend.length ? 'Seguí con estos temas.' : 'Pasá al examen.'}</p></div>${conejo(pend.length ? 'arma' : 'magia')}</header>
    <ul class="diag">${T.map(t => { const f = fallas(t.id); return `<li class="${f.length ? 'falta' : 'bien'}">${f.length ? `<details><summary><b>${t.t}</b><span>En tu ruta</span></summary>
      ${f.map(({ d, i }) => `<div><div class="gris">${d.q}</div><p>${S.diag[i] < 0 ? 'Lo vas a ver en este tema.' : `Elegiste: ${d.ops[S.diag[i]].replace(/\.$/, '')}. ${d.err[S.diag[i]]}`}</p></div>`).join('')}</details>` : `<p><b>${t.t}</b><span>Ya lo sabés</span></p>`}</li>`; }).join('')}</ul>
    <a class="btn" href="${ir(pend.length ? 'ruta' : 'examen')}">${pend.length ? 'Ver mi ruta' : 'Ir al examen'}</a><p><button class="lk" data-rediag>Repetir el diagnóstico</button></p>`;
  };

  // Un tema se estudia en partes cortas: idea, ejemplo, video y práctica
  const partes = t => [['idea', 'La idea'], ['ejemplo', 'Ejemplo'], ...(t.videos?.length ? [['video', 'Video']] : []), ['practica', 'Práctica']];
  let ejN = 0, ejDe = '';
  const ficha = (t, parte) => {
    const P = partes(t); let k = P.findIndex(p => p[0] === parte); if (k < 0) k = 0; const sig = P[k + 1];
    if (ejDe !== CAP.num + t.id) { ejDe = CAP.num + t.id; ejN = Math.max(0, t.ej.findIndex((_, i) => !listo(t, i))); }
    const prox = pendientes().find(x => !practicado(x) && x !== t);
    const cuerpo = {
      idea: () => `<p class="lema">${t.meta}</p>${t.fig ? t.fig() : ''}${ideas(t)}
        ${t.signos ? `<div class="signos">${['+++', '+−−', '−+−', '−−+'].map(s => `<span>(${s[0]}) ${t.signos} (${s[1]}) = (${s[2]})</span>`).join('')}</div>` : ''}<p class="gris">En el libro: página${/ /.test(t.pag) ? 's' : ''} ${t.pag}.</p>`,
      ejemplo: () => `<h2 class="cen">${t.ejemplo.t}</h2>${t.ejemplo.fig ? t.ejemplo.fig() : ''}${pasos(t.ejemplo.pasos)}${t.ejemplo.fin ? `<p>${t.ejemplo.fin}</p>` : ''}<aside class="ojo"><b>Cuidado.</b> ${t.cuidado}</aside>`,
      video: () => `<div class="videos">${t.videos.map(([s, n]) => `<figure><video src="videos/${s}.mp4" poster="posters/${s}.jpg" controls playsinline preload="none"></video><figcaption>${n}</figcaption></figure>`).join('')}</div>`,
      practica: () => `${puntos(t.ej.length, ejN, i => listo(t, i) ? 'ok' : '', 'ejir')}<section class="ej" id="${idEj(t, ejN)}">${ejercicio(t, ejN)}</section><div id="cierre">${cierre(t)}</div>`
    }[P[k][0]]();
    return `<header class="ficha"><h1>${t.t}</h1></header>
    <nav class="partes" aria-label="Partes del tema">${P.map(([id, n], i) => `<a href="${ir(t.id + '/' + id)}" ${i === k ? 'aria-current="step"' : ''}>${n}</a>`).join('')}</nav>
    <div class="cuerpo">${cuerpo}</div>
    ${sig ? `<div class="pie"><a class="btn" href="${ir(t.id + '/' + sig[0])}">${{ ejemplo: 'Ver un ejemplo', video: 'Ver el video', practica: 'Practicar' }[sig[0]]}</a></div>` : ''}`;
  };
  const cierre = t => {
    const prox = pendientes().find(x => !practicado(x) && x !== t), l = listo(t, ejN), falta = t.ej.findIndex((_, i) => !listo(t, i));
    return `<div class="pie">${practicado(t) ? `<p class="logro"><b>Tema completo.</b></p><a class="btn" href="${ir(prox ? prox.id : 'examen')}">${prox ? 'Seguir con ' + prox.t.toLowerCase() : 'Ir al examen'}</a>`
      : l ? `<button class="btn" data-ejir="${falta}">Siguiente ejercicio</button>` : ''}</div>`;
  };

  // ---------- Respuestas: un número, una fracción o varios números ----------
  const iguales = (u, v) => Array.isArray(v) ? v.every((z, i) => iguales(u[i], z))
    : Math.abs((u.b ? u.a / u.b : u) - (v.b ? v.a / v.b : v)) < 1e-9;
  const mostrar = (r, d) => Array.isArray(r) ? r.map((v, i) => `${d.rot[i]}: ${n(v)}`).join('; ') : (r.b ? simple(r.a, r.b) : n(r)) + (d.u ? (d.u === '°' ? '' : ' ') + d.u : '');
  const leer = v => {
    let s = v.replace(/\s/g, '').replace(/[−–]/g, '-').replace(/^\+/, '');
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, '');
    s = s.replace(',', '.');
    return /^-?(\d+\.?\d*|\.\d+)$/.test(s) ? Number(s) + 0 : null;
  };

  const armar = (t, i) => { const e = t.ej[i], s = S.ej[idEj(t, i)]; return e.make(...(s?.args || e.ini)); };
  const casillas = (d, id, i, s, neg) => {
    const v = s.v || [], c = (k, et) => `<input id="n-${id}${k ? '-' + k : ''}" aria-label="${et}" inputmode="decimal" autocomplete="off" value="${seguro(v[k] || '')}">`;
    const cuerpo = Array.isArray(d.r) ? `<div class="varias">${d.r.map((_, k) => `<label>${d.rot[k]}${c(k, d.rot[k])}</label>`).join('')}</div>`
      : d.r.b ? `${neg ? '<button type="button" data-signo aria-label="Cambiar el signo">+/−</button>' : ''}<div class="fraccion">${c(0, 'Numerador')}${c(1, 'Denominador')}</div>`
        : `${neg ? '<button type="button" data-signo aria-label="Cambiar el signo">+/−</button>' : ''}${c(0, 'Tu respuesta')}${d.u ? `<span class="u">${d.u}</span>` : ''}`;
    return `<form data-i="${i}"><span class="rotulo">${d.r.b ? 'Tu fracción' : 'Tu respuesta'}</span><div class="num">${cuerpo}<button class="btn">Comprobar</button></div></form>`;
  };
  const ejercicio = (t, i) => {
    const e = t.ej[i], id = idEj(t, i), cab = `<h3><i>${i + 1}</i>${listo(t, i) ? '<em>Resuelto</em>' : ''}</h3>`;
    if (e.tipo === 'txt') {
      const s = S.txt[id] || {};
      return `${cab}<div class="par">${e.q}</div><label for="t-${id}">Tu explicación</label><textarea id="t-${id}" rows="4" data-txt="${id}">${seguro(s.v || '')}</textarea>
      ${s.vista ? `<div class="res"><h4>Una respuesta posible</h4><p>${e.modelo}</p><h4>Fijate si la tuya...</h4><ul>${e.mirar.map(x => `<li>${x}</li>`).join('')}</ul></div>`
          : `<button class="btn sec" data-modelo="${i}">Comparar</button>`}<div class="msj" role="status"></div>`;
    }
    const s = S.ej[id] || {}, d = armar(t, i), fin = s.e === 'ok' || s.e === 'vista', k = s.p || 0;
    const res = d.r !== undefined ? mostrar(d.r, d) : d.ops[d.ok];
    return `${cab}<div class="par">${d.q}</div>
    ${fin ? `<div class="res${s.e === 'ok' ? ' bien' : ''}" tabindex="-1"><p><b>${s.e === 'ok' ? 'Bien.' : 'Se resuelve así.'}</b> Respuesta: ${res.replace(/\.$/, '')}.</p><div>${d.por}</div></div>
      ${e.rnd ? `${s.e === 'vista' ? '<p>Ahora probá con otros números, sin mirar la respuesta.</p>' : ''}<button class="btn sec" data-otra="${i}">Otro parecido</button>` : s.e === 'vista' ? `<button class="btn sec" data-denuevo="${i}">Intentarlo otra vez</button>` : ''}`
        : `${d.ops ? `<div class="ops">${d.ops.map((o, j) => `<button data-op="${j}" data-i="${i}">${o}</button>`).join('')}</div>` : casillas(d, id, i, s, t.neg || CAP.neg)}
      <div class="msj" role="status" tabindex="-1">${s.m || ''}</div>
      ${d.pistas.slice(0, k).map((x, j) => `<div class="pista"><b>Pista ${j + 1}.</b> ${x}</div>`).join('')}
      ${k < d.pistas.length ? `<button class="lk" data-pista="${i}">${k ? 'Otra pista' : 'Dame una pista'}</button>` : `<button class="lk" data-verej="${i}">Ver cómo se resuelve</button>`}`}`;
  };

  // Que una cuenta escrita dentro de una frase no se corte al final del renglón
  const juntar = c => {
    const w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) if (!w.currentNode.parentElement.closest('textarea')) {
      const a = w.currentNode.data, b = a.replace(/(?<=[\d)\]]) ([×÷+−=<>·]) (?=[\d(\[−])/g, '\u00a0$1\u00a0').replace(/(\([−\d,]+;) (?=[−\d,]+\))/g, '$1\u00a0').replace(/(?<=\d) (?=(cm|m|km|mm|L|kg|g|h|min|s|%|°C|u\.m\.)(?![a-záéíóú]))/g, '\u00a0');
      if (a !== b) w.currentNode.data = b;
    }
    // Una cuenta más larga que el renglón se corta antes de un signo igual; si no alcanza, donde se pueda
    const textos = (e, f) => { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); while (w.nextNode()) w.currentNode.data = f(w.currentNode.data); };
    const cortar = (e, cabe) => {
      if (/[=<]/.test(e.textContent)) { textos(e, s => s.replace(/ /g, '\u00a0').replace(/\u00a0(?=[=≈<])/g, ' ')); if (cabe()) return; }
      textos(e, s => s.replace(/\u00a0/g, ' '));
    };
    c.querySelectorAll('.m').forEach(e => {
      const q = e.closest('.par,.res,li,p,div');
      if (e === q) { const s = e.firstElementChild; if (s && e.closest('.pasos')) cortar(s, () => s.scrollWidth <= s.offsetWidth + 1); }
      else if (q && e.offsetWidth > q.clientWidth - 24) { e.classList.add('larga'); cortar(e, () => e.offsetWidth <= q.clientWidth - 24); }
    });
  };

  const actual = () => { const [N, r, p] = location.hash.slice(1).split('/'); return { N: LIBRO.caps[N] ? +N : 0, r: LIBRO.caps[N] && r || 'inicio', p }; };
  let turno = 0, lugar = [0, 0, 0];
  // Paso suave: hacia adelante entra por la derecha; hacia atrás, por la izquierda; al abrir un capítulo, se acerca.
  const suave = (hacer, dir) => {
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion:reduce)').matches) return hacer();
    document.documentElement.dataset.dir = dir; const v = document.startViewTransition(hacer);
    for (const k of ['ready', 'finished', 'updateCallbackDone']) v[k].catch(() => { });
    return v.updateCallbackDone.catch(() => { });
  };
  const ORDEN = ['inicio', 'diagnostico', 'ruta', 'resumen', 'examen'];
  const dibujar = async (arriba, dir) => {
    const yo = ++turno, { N, r, p } = actual();
    try { if (N) await cargar(N); }
    catch { app.innerHTML = '<h1>No se pudo abrir</h1><p>Fijate si tenés conexión y volvé a cargar la página.</p>'; return; }
    if (yo !== turno) return;
    if (N) abrir(N); else CAP = null;
    const t = N && tema(r), o = [N ? 1 : 0, t ? 2.5 + T.indexOf(t) / 100 : ORDEN.indexOf(r), t ? Math.max(0, partes(t).findIndex(z => z[0] === p)) : 0];
    const d = dir || (o[0] !== lugar[0] ? (o[0] > lugar[0] ? 'entra' : 'sale') : (o[1] - lugar[1] || o[2] - lugar[2]) < 0 ? 'atras' : 'adelante'); lugar = o;
    const pintar = () => {
      document.body.dataset.b = N ? bloque(N) : ''; document.body.dataset.v = t ? 'tema' : N ? r : 'portada';
      app.innerHTML = N ? (t ? ficha(t, p) : (vistas[r] || vistas.inicio)()) : portada();
      const sel = t ? 'ruta' : r, nav = $('#nav');
      nav.hidden = !N; $('#arriba').hidden = !N;
      $('#arriba').innerHTML = N ? `<a href="${t ? ir('ruta') : r === 'inicio' ? '#' : ir('')}">${t ? 'Mi ruta' : r === 'inicio' ? 'Capítulos' : `Capítulo ${N}`}</a><span>${r === 'inicio' ? '' : LIBRO.caps[N][0]}</span>` : '';
      nav.innerHTML = !N ? '' : [['', 'Inicio', 'casa'], ...PASOS.map(z => [z[0], z[1], z[0]])].map(([d, x, i]) => `<a href="${ir(d)}" ${(sel === 'inicio' ? '' : sel) === d ? 'aria-current="page"' : ''}>${ic(i)}<span>${x}</span></a>`).join('');
      document.title = (N ? (t ? t.t : LIBRO.caps[N][0]) + ' · ' : '') + 'Intensificá ' + LIBRO.titulo;
      juntar(app); if (arriba) scrollTo(0, 0);
    };
    if (arriba) await suave(pintar, d); else pintar();
  };
  const redibujarEj = (t, i, foco) => {
    const c = $('#' + idEj(t, i)); c.innerHTML = ejercicio(t, i); $('#cierre').innerHTML = cierre(t); const pt = document.querySelectorAll('.puntos button')[i]; if (pt) pt.className = listo(t, i) ? 'ok' : '';
    juntar(c); if (foco) c.querySelector(foco)?.focus();
  };

  // Un solo lugar para revisar una respuesta
  const revisar = (t, i, valor, texto) => {
    const id = idEj(t, i), d = armar(t, i), s = S.ej[id] = { ...(S.ej[id] || {}), v: texto };
    const eq = (u, v) => d.ops ? u === v : iguales(u, v), bien = eq(valor, d.ops ? d.ok : d.r);
    const sinSimplificar = bien && d.r?.irr && valor.b !== d.r.b;
    if (bien && !sinSimplificar) { s.e = 'ok'; s.m = ''; }
    else s.m = sinSimplificar ? 'El valor está bien. Ahora escribilo con la fracción que no se puede simplificar más.' : 'Probá otra vez. ' + ((d.err.find(([x]) => eq(valor, x)) || [])[1] || 'Revisá los pasos en tu hoja o abrí una pista.');
    guardar(); redibujarEj(t, i, s.e === 'ok' ? '.res' : '.msj');
  };

  app.addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    const D = b.dataset, t = CAP && tema(actual().r);
    if (D.d !== undefined) { S.diag[S.paso] = +D.d; S.paso++; while (S.paso < CAP.diag.length && diagHecho()) S.paso++; guardar(); b.setAttribute('aria-pressed', 'true'); dibujar(true, 'adelante'); }
    else if (D.a) $('#r-' + D.a).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    else if (D.ejir) { const k = +D.ejir, d = k < ejN ? 'atras' : 'adelante'; ejN = k; dibujar(true, d); }
    else if (D.exir) { const k = +D.exir, d = k < exN ? 'atras' : 'adelante'; exN = k; dibujar(true, d); }
    else if (D.ir) { S.paso--; guardar(); dibujar(true, 'atras'); }
    else if ('rediag' in D) { S.diag = {}; S.paso = 0; guardar(); dibujar(true); }
    else if ('signo' in D) { const c = b.parentNode.querySelector('input'); c.value = /^\s*[-−]/.test(c.value) ? c.value.replace(/^\s*[-−]/, '') : '−' + c.value.replace(/^\s*\+/, ''); c.focus(); }
    else if (D.op) revisar(t, +D.i, +D.op);
    else if (D.pista) { const id = idEj(t, +D.pista), cs = $('#' + id).querySelectorAll('form input'); S.ej[id] = { ...(S.ej[id] || {}), p: (S.ej[id]?.p || 0) + 1 }; if (cs.length) S.ej[id].v = [...cs].map(c => c.value); guardar(); redibujarEj(t, +D.pista, '.lk'); }
    else if (D.verej) { const id = idEj(t, +D.verej); S.ej[id].e = 'vista'; guardar(); redibujarEj(t, +D.verej, '.res'); }
    else if (D.denuevo) { S.ej[idEj(t, +D.denuevo)] = {}; guardar(); redibujarEj(t, +D.denuevo, 'input,[data-op]'); }
    else if (D.otra) {
      const id = idEj(t, +D.otra), e = t.ej[+D.otra], antes = JSON.stringify(S.ej[id].args || e.ini); let args, k = 0;
      do args = e.rnd(); while (JSON.stringify(args) === antes && ++k < 50);
      S.ej[id] = { args }; guardar(); redibujarEj(t, +D.otra, 'input,[data-op]');
    }
    else if (D.modelo) {
      const id = idEj(t, +D.modelo), v = $('#t-' + id).value;
      if (v.trim().length < 8) { $('#' + id + ' .msj').textContent = 'Escribí primero tu explicación, aunque te queden dudas. Así vas a poder comparar.'; return; }
      S.txt[id] = { v, vista: 1 }; guardar(); redibujarEj(t, +D.modelo);
    }
    else if (D.ver) { S.exVista[D.ver] = 1; guardar(); dibujar(); }
    else if (D.ex) { S.ex[D.ex] = +D.v; guardar(); dibujar().then(() => $(`[data-ex="${D.ex}"][data-v="${D.v}"]`).focus({ preventScroll: true })); }
    else if ('reex' in D) { S.ex = {}; S.exVista = {}; exN = 0; guardar(); dibujar(true, 'atras'); }
    else if ('borrar' in D) $('#borrar').innerHTML = '¿Borrar todo lo de este capítulo? <button class="lk" data-si>Sí, borrar</button> <button class="lk" data-no>No</button>';
    else if ('si' in D) { try { localStorage.removeItem(clave(CAP.num)); } catch { } dibujar(true); }
    else if ('no' in D) $('#borrar').outerHTML = borrar();
  });
  app.addEventListener('submit', ev => {
    ev.preventDefault();
    const f = ev.target, cs = [...f.querySelectorAll('input')], vs = cs.map(c => leer(c.value)), i = +f.dataset.i, t = tema(actual().r), d = armar(t, i);
    const mal = d.r.b && vs[1] === null && vs[0] !== null && !cs[1].value.trim() ? (vs[1] = 1, -1) : vs.findIndex(v => v === null);
    if (mal >= 0 || (d.r.b && vs[1] === 0)) { f.parentNode.querySelector('.msj').textContent = mal >= 0 ? 'Escribí solo números. Si hay coma, por ejemplo: 3,5.' : 'El denominador no puede ser 0.'; cs[Math.max(mal, 0)].focus(); return; }
    revisar(t, i, Array.isArray(d.r) ? vs : d.r.b ? { a: vs[0], b: vs[1] } : vs[0], cs.map(c => c.value));
  });
  app.addEventListener('input', ev => { const id = ev.target.dataset.txt; if (id) { S.txt[id] = { ...(S.txt[id] || {}), v: ev.target.value }; guardar(); } });
  // Un video a la vez
  app.addEventListener('play', ev => document.querySelectorAll('video').forEach(v => v !== ev.target && v.pause()), true);
  addEventListener('hashchange', () => dibujar(true));
  dibujar();
}
