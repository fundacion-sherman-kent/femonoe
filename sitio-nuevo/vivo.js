/* La señal en movimiento: portada, campos de probabilidad, pronóstico del lector y línea de tiempo.
   Usa el motor de puntos (puntos.js) y los mismos datos que el resto de la plataforma. */
const D_F = FEM.datos(S);
const paleta = () => document.documentElement.dataset.tema === 'oscuro' ? FEM.PALETA.oscuro : FEM.PALETA.claro;
const GRUPO = {ocurrio: ['g-si', 'Ocurrió'], no_ocurrio: ['g-no', 'No ocurrió'], sin_evidencia: ['g-sin', 'Sin evidencia suficiente'], esperan: ['g-esp', 'Espera veredicto'], vigente: ['g-vig', 'Vigente']};
const grupoDe = a => a.estado === 'vencida' ? a.resultado : a.vencida ? 'esperan' : 'vigente';
const pta = (a, cls = '', texto) => { const g = GRUPO[grupoDe(a)]; return `<i class="pta ${g[0]} ${cls}" role="img" aria-label="${g[1]}">${texto || a.iso}</i>`; };
const comillas = t => String(t || '').replace(/«/g, '“').replace(/»/g, '”');
const coma = (v, d = 3) => nf(v, d);

/* lienzo nítido en cualquier pantalla */
function lienzo(cv) {
  const r = cv.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1), w = Math.round(r.width), h = Math.round(r.height);
  if (cv.width !== Math.round(w * k) || cv.height !== Math.round(h * k)) { cv.width = Math.round(w * k); cv.height = Math.round(h * k); }
  const c = cv.getContext('2d'); c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, w, h);
  return [c, w, h];
}
/* un solo reloj para todos los campos de puntos que estén a la vista */
let campoVisto = 0;
function latir(t) {
  requestAnimationFrame(latir);
  if (quieto && t - campoVisto < 500) return;
  campoVisto = t;
  $$('canvas[data-campo]').forEach(cv => {
    const r = cv.getBoundingClientRect();
    if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
    if (!cv._t0) cv._t0 = t;
    const [c, w, h] = lienzo(cv);
    FEM.campo(c, w, h, +cv.dataset.campo, t / 1000, {paleta: paleta(), vivo: !quieto, sube: quieto ? 1 : Math.min(1, (t - cv._t0) / 1100), cols: +cv.dataset.cols || 0});
  });
}
requestAnimationFrame(latir);

/* ---------- portada: la señal ---------- */
const PASOS_S = () => { const m = D_F.marcador; return [
  {c: 'El registro', n: FEM.miles(D_F.dias.length), q: 'registros diarios, en 90 días', d: 'Cada punto es un día de un país en uno de los tres ejes, con algún hecho registrado. Las columnas entran en orden, hasta hoy.', ir: ['Ver los 33 Estados', 's-mosaico'],
    ley: '<span><i style="background:var(--serie)"></i>seguridad</span><span><i style="background:var(--s2)"></i>gobernabilidad</span><span><i style="background:var(--s3)"></i>entorno informativo</span>'},
  {c: 'Lo inusual', n: FEM.miles(D_F.altos), q: 'quedaron por encima de lo habitual', d: 'La línea es la mediana de 90 días de cada país y eje. En muchas series lo habitual es no registrar nada, y cualquier hecho queda por encima. Pasarla no alcanza. La regla exige además otras condiciones antes de marcar una señal.', ir: ['Cómo viene cada eje', '#/horizonte'],
    ley: '<span><i style="background:var(--serie)"></i>por encima de la mediana del país</span><span><i style="background:var(--gris)"></i>igual o por debajo</span>'},
  {c: 'Señales', n: D_F.senales.length, q: `señales en 14 días, en ${D_F.paisesSenal} países`, d: 'Cada anillo es una marca del detector. Una señal no es una alerta: todavía nadie la juzgó.', ir: ['Cómo se produce una alerta', '#/metodo'],
    ley: '<span><i style="background:var(--serie)"></i>país y fecha de la señal</span><span>Toque un anillo para abrir la ficha.</span>'},
  {c: 'Alertas', n: D_F.alertas.length, q: `alertas anunciadas desde el ${FEM.corta(D_F.desde)}`, d: 'Cada línea empieza el día en que se anunció y termina el día en que vence. Antes pasó por dos analistas que no se ven, el décimo hombre y la dirección.', ir: ['Recorrer la línea de tiempo', '#/tiempo'],
    ley: '<span><i style="background:var(--serie)"></i>plazo de la alerta</span><span><i style="background:#FB6500"></i>cerró sin evidencia suficiente</span><span>Toque una línea para leer el expediente.</span>'},
  {c: 'Resultado', n: `${D_F.si} de ${m.de}`, q: `alertas puntuadas ${D_F.si === 1 ? 'ocurrió' : 'ocurrieron'}`, d: `Puntaje Brier ${coma(m.brier)} contra ${coma(m.brier_base)} de la referencia: <b>${brierFrase()}</b>. ${comillas(m.leyenda).replace(/^e/, 'E')}.`, ir: ['Ver el marcador', '#/marcador'],
    ley: '<span><i class="p-si"></i>ocurrió</span><span><i class="p-no"></i>no ocurrió</span><span><i class="p-sin"></i>sin evidencia</span><span><i class="p-esp"></i>espera veredicto</span>'}
]; };

function vistaSenal() {
  return `<section class="sn-hero" aria-label="De lo que se registra a lo que se anuncia"><div class="sn-in">
    <div class="sn-cab"><p class="sobre">Alerta temprana · América Latina y el Caribe</p><h1>De todo lo que pasa, ¿qué llega a ser <em>alerta</em>?</h1></div>
    <div class="sn-cifra" aria-live="polite"><b id="sn-n"></b><span id="sn-q"></span></div>
    <div class="sn-esc"><canvas id="sn-cv" role="img"></canvas></div>
    <div class="sn-ley" id="sn-ley"></div>
    <div class="sn-texto"><p id="sn-d"></p><div class="sn-acc"><button type="button" class="btn" id="sn-sig">Siguiente</button><button type="button" class="btn linea" id="sn-play"></button><button type="button" class="sn-ir" id="sn-ir"></button></div></div>
    <ol class="sn-pasos" id="sn-pasos">${PASOS_S().map((p, i) => `<li><button type="button" data-paso="${i + 1}"><i><s></s></i><span>${i + 1}</span>${p.c}</button></li>`).join('')}</ol>
  </div></section>
  <nav class="rutas" aria-label="Por dónde seguir">
    <a href="#/alertas"><small>Qué puede pasar</small><b>${vigentes().length}</b><span>${vigentes().length || esperan().length ? `${vigentes().length === 1 ? 'alerta vigente' : 'alertas vigentes'} · ${esperan().length} esperan veredicto` : `ninguna abierta hoy · ${S.marcador.de} ya puntuadas`}</span></a>
    <a href="#/marcador"><small>Cuánto acertó</small><b>${coma(S.marcador.brier)}</b><span>puntaje Brier, más bajo es mejor · ${S.marcador.comparable ? `${brierContra().rel} la referencia ${coma(S.marcador.brier_base)}` : `referencia ${coma(S.marcador.brier_base)}, todavía sin comparar`}</span></a>
    <label><small>Su país</small><b>33</b><select id="sn-pais" aria-label="Abrir la ficha de un país"><option value="">Elija un país</option>${S.padron.slice().sort((a, b) => a.nombre.localeCompare(b.nombre)).map(p => `<option value="${p.iso}">${esc(p.nombre)}</option>`).join('')}</select></label>
  </nav>`;
}

let SENAL = null;
function armarSenal() {
  const cv = $('#sn-cv'); if (!cv) return;
  const E = FEM.escena(D_F), P = PASOS_S();
  const est = SENAL = {paso: 1, de: 0, k: quieto ? 1 : 0, t0: null, auto: !quieto, espera: 0, E, cv};
  const poner = n => {
    const p = P[n - 1];
    $('#sn-n').textContent = p.n; $('#sn-q').textContent = p.q; $('#sn-d').innerHTML = p.d; $('#sn-ley').innerHTML = p.ley;
    $('#sn-ir').textContent = p.ir[0] + ' →'; $('#sn-ir').dataset.ir = p.ir[1];
    cv.setAttribute('aria-label', `${p.n} ${p.q}. ${p.d.replace(/<[^>]+>/g, '')}`);
    $('#sn-sig').textContent = n === P.length ? 'Volver a empezar' : 'Siguiente';
    $$('#sn-pasos button').forEach(b => { const i = +b.dataset.paso; b.setAttribute('aria-current', i === n ? 'step' : 'false'); b.classList.toggle('hecho', i < n); });
    const c = $('.sn-cifra'); c.classList.remove('entra'); void c.offsetWidth; c.classList.add('entra');
  };
  est.ir = n => { est.de = est.k < .5 ? est.de : est.paso; if (n === 1 && est.paso === P.length) est.de = 0; est.paso = n; est.k = quieto ? 1 : 0; est.t0 = null; est.espera = 0; poner(n); };
  const boton = () => { $('#sn-play').textContent = est.auto ? '❚❚ Pausar' : '▶ Reproducir'; $('#sn-pasos').classList.toggle('auto', est.auto); };
  poner(1); boton();
  $('#sn-pasos').onclick = e => { const b = e.target.closest('[data-paso]'); if (b) { est.auto = false; boton(); est.ir(+b.dataset.paso); } };
  $('#sn-sig').onclick = () => { est.auto = false; boton(); est.ir(est.paso % P.length + 1); };
  $('#sn-play').onclick = () => { est.auto = !est.auto; est.espera = 0; boton(); if (est.auto) est.ir(est.paso % P.length + 1); };
  $('#sn-ir').onclick = e => { const d = e.currentTarget.dataset.ir; if (d[0] === '#') location.hash = d; else $('#' + d).scrollIntoView({behavior: quieto ? 'auto' : 'smooth'}); };
  $('#sn-pais').onchange = e => { if (e.target.value) { abrirFicha(e.target.value); e.target.value = ''; } };
  const en = e => { const r = cv.getBoundingClientRect(); return E.tocar(e.clientX - r.left, e.clientY - r.top, est.paso); };
  cv.onpointermove = e => { if (e.pointerType !== 'mouse') return; const x = en(e); cv.style.cursor = x ? 'pointer' : 'default'; tip(e, x ? x.texto : ''); };
  cv.onpointerleave = e => tip(e, '');
  cv.onclick = e => { const x = en(e); if (!x) return; tip(e, ''); if (x.tipo === 'alerta') location.hash = '#/alerta/' + x.id; else abrirFicha(x.iso); };
  let antes = null;
  const paso = t => {
    if (!cv.isConnected || SENAL !== est) return;
    requestAnimationFrame(paso);
    const dt = antes == null ? 0 : Math.min(60, t - antes); antes = t;
    const r = cv.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
    const [c, w, h] = lienzo(cv), dur = est.de === 0 && est.paso === 1 ? 3600 : 1900, dura = 6200;
    if (est.k < 1) est.k = Math.min(1, est.k + dt / dur);
    else if (est.auto) { est.espera += dt; if (est.espera > dura) { if (est.paso < P.length) est.ir(est.paso + 1); else { est.auto = false; boton(); } } }
    const barra = $(`#sn-pasos [data-paso="${est.paso}"] s`); if (barra) barra.style.width = (est.auto ? Math.min(1, (est.k * dur + est.espera) / (dur + dura)) * 100 : 100) + '%';
    E.medir(w, h, 1); E.dibujar(c, est.de, est.paso, est.k, t / 1000, {paleta: paleta(), vivo: !quieto, fuente: w < 520 ? 11 : 12.5});
  };
  requestAnimationFrame(paso);
}

/* el mapa publicado y los gráficos en relieve: las dos vistas, a elección */
function armarVistaMapa() {
  const caja = $('.hero .mapa-caja'), rel = $('.hero .e3'), sel = $('#vm'); if (!caja || !sel) return;
  if (!rel) { sel.hidden = true; return; }
  caja.hidden = false; rel.hidden = true;
  sel.onclick = e => { const b = e.target.closest('[data-vm]'); if (!b) return; const plano = b.dataset.vm === 'plano'; caja.hidden = !plano; rel.hidden = plano; $$('#vm button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
}

/* ---------- probabilidad como campo de puntos ---------- */
const campoHtml = (p, cls = '', cols = 0) => `<canvas class="campo ${cls}" data-campo="${p}" data-cols="${cols}" aria-hidden="true"></canvas>`;
function campoGrande(a) {
  const p = S.puntos[a.prob]; if (p == null) return '';
  return `<div class="campo-g">
    <div class="cg-n">${pta(a, 'grande')}<p><b>${nf(p * 10, p * 10 % 1 ? 1 : 0)}</b><span>de cada 10</span></p><em>“${esc(a.prob)}”</em></div>
    <div class="cg-c">${campoHtml(p, '', 0)}<small>Cien puntos: los llenos son las veces que se esperaba que ocurriera. ${a.estado === 'vencida' ? '<b>' + GRUPO[a.resultado][1] + '.</b>' : a.vencida ? '<b>Espera veredicto.</b>' : ''}</small></div></div>`;
}

/* ---------- pronostique usted ---------- */
const PUNTUADAS = () => S.alertas.filter(a => a.estado === 'vencida' && (a.resultado === 'ocurrio' || a.resultado === 'no_ocurrio')).sort((a, b) => b.vence.localeCompare(a.vence));
const JUEGO = {i: 0, hechas: {}};
function vistaJuego() {
  return `<section class="sec juego" id="s-juego"><h2>Pronostique usted</h2><p class="sub">Cinco alertas ya puntuadas. Elija una probabilidad antes de ver qué pasó. Usted juega después de los hechos: es un ejercicio de calibración, no una comparación pareja.</p><div id="jg"></div></section>`;
}
function armarJuego() {
  const caja = $('#jg'); if (!caja) return;
  const l = PUNTUADAS(); if (!l.length) { $('#s-juego').hidden = true; return; }
  const pintar = () => {
    const a = l[JUEGO.i], mia = JUEGO.hechas[a.id], o = a.resultado === 'ocurrio' ? 1 : 0, hechas = l.filter(x => JUEGO.hechas[x.id] != null);
    const prom = f => hechas.reduce((s, x) => s + Math.pow(f(x) - (x.resultado === 'ocurrio' ? 1 : 0), 2), 0) / (hechas.length || 1);
    caja.innerHTML = `<div class="jg-puntos" role="tablist" aria-label="Alertas del juego">${l.map((x, n) => `<button type="button" data-j="${n}" role="tab" aria-selected="${n === JUEGO.i}">${JUEGO.hechas[x.id] != null ? pta(x) : `<i class="pta g-q">?</i>`}</button>`).join('')}</div>
      <div class="carta jg-c"><p class="jg-q">${bandera(a.iso)} <b>${esc(a.pais)}</b> · anunciada el ${fecha(a.nace)}, vencía el ${fecha(a.vence)}${a.fuente_unica ? ' · fuente única' : ''}</p>
      <p class="hecho">${esc(comillas(a.hecho))}</p>
      ${mia == null ? `<p class="jg-p">¿Qué probabilidad le daba usted?</p><div class="jg-b">${S.escala.map(e => `<button type="button" data-p="${esc(e)}"><b>${nf(S.puntos[e] * 100)} %</b>${esc(e)}</button>`).join('')}</div>`
        : `<p class="jg-r">${pta(a, 'grande')}<b>${GRUPO[a.resultado][1]}</b></p>
          <div class="jg-dos"><figure>${campoHtml(S.puntos[mia], '', 10)}<figcaption><b>Usted: ${nf(S.puntos[mia] * 100)} %</b>error ${coma(Math.pow(S.puntos[mia] - o, 2))}</figcaption></figure>
          <figure>${campoHtml(S.puntos[a.prob], '', 10)}<figcaption><b>FEMÓNOE: ${nf(S.puntos[a.prob] * 100)} %</b>error ${coma(Math.pow(S.puntos[a.prob] - o, 2))}</figcaption></figure></div>
          <p class="sub">${esc(comillas(a.leyenda).replace(/la casa/g, 'la Oficina'))}</p>
          <p class="jg-t">En ${hechas.length} de ${l.length}: usted <b>${coma(prom(x => S.puntos[JUEGO.hechas[x.id]]))}</b> · FEMÓNOE <b>${coma(prom(x => S.puntos[x.prob]))}</b>. Más bajo es mejor.</p>
          <div class="chips">${hechas.length < l.length ? '<button type="button" class="btn" id="jg-sig">Otra alerta</button>' : '<button type="button" class="btn" id="jg-nuevo">Jugar de nuevo</button>'}<a class="btn linea" href="#/alerta/${a.id}">Leer el expediente</a></div>`}
      </div>`;
  };
  caja.onclick = e => {
    const j = e.target.closest('[data-j]'), p = e.target.closest('[data-p]');
    if (j) JUEGO.i = +j.dataset.j; else if (p) JUEGO.hechas[l[JUEGO.i].id] = p.dataset.p;
    else if (e.target.id === 'jg-sig') JUEGO.i = l.findIndex(x => JUEGO.hechas[x.id] == null);
    else if (e.target.id === 'jg-nuevo') { JUEGO.hechas = {}; JUEGO.i = 0; }
    else return;
    pintar();
  };
  pintar();
}

/* ---------- línea de tiempo ---------- */
function vistaTiempo() {
  const l = S.alertas.slice().sort((a, b) => a.nace.localeCompare(b.nace) || a.vence.localeCompare(b.vence)), ini = dia(l[0].nace) - 2;
  const x = n => (n - ini) / (HOY - ini) * 100;
  const meses = []; for (let d = ini; d <= HOY; d++) if (isoDe(d).slice(8) === '01') meses.push(d);
  return cabecera('Línea de tiempo', 'Retroceda el reloj', 'Mueva la barra y mire qué estaba abierto cada día, qué venció y cómo cerró.') +
    `<div class="env tiempo">
    <div class="tl-cab"><div class="tl-n"><b id="tl-ab">0</b><span id="tl-ab-t">alertas abiertas</span></div><div class="tl-f"><b id="tl-fecha"></b><span id="tl-res"></span></div></div>
    <div class="tl-mando"><button type="button" class="btn" id="tl-play">▶ Reproducir</button><input type="range" id="tl" min="${ini}" max="${HOY}" value="${HOY}" step="1" aria-label="Fecha"></div>
    <div class="tl-lista carta">
      <div class="tl-ejes">${meses.map(d => `<span style="left:${x(d)}%">${MES[+isoDe(d).slice(5, 7) - 1]}</span>`).join('')}</div>
      ${l.map(a => `<a class="tl-fila" data-a="${a.id}" href="#/alerta/${a.id}"><span class="tl-q"><b>${esc(a.pais)}</b><small>${esc(a.eje)} · ${esc(a.prob)}</small></span>
        <span class="tl-v"><i class="tl-barra" data-x="${x(dia(a.nace))}" data-w="${x(dia(a.vence)) - x(dia(a.nace))}"></i><span class="tl-pta">${pta(a)}</span><i class="tl-hoy"></i></span></a>`).join('')}
    </div>
    <section class="sec"><h2>Lo que registró la región ese día</h2><p class="sub">Cada punto es un día. El punto grande es el día elegido. Los registros por país empiezan el ${fecha(S.desde)}.</p>
      <div class="rej r3">${EJES.map(([s, n, u]) => `<div class="carta tl-eje"><h3>${n[0].toUpperCase() + n.slice(1)}</h3><p><b data-v="${s}">s/d</b><span>${u}</span></p><div data-serie="${s}"></div></div>`).join('')}</div></section>
    ${seguir('tiempo')}</div>`;
}
function armarTiempo() {
  const r = $('#tl'), ini = +r.min, x = n => (n - ini) / (HOY - ini) * 100;
  EJES.forEach(([s]) => { const v = S.regional[s], max = Math.max(1, ...v);
    $(`[data-serie="${s}"]`).innerHTML = `<svg viewBox="0 0 300 90" aria-hidden="true">${v.map((y, i) => `<circle cx="${3 + i / (v.length - 1) * 294}" cy="${84 - y / max * 76}" r="2.1"/>`).join('')}</svg>`; });
  const poner = d => {
    r.value = d;
    r.style.setProperty('--lleno', x(d) + '%');
    let abiertas = 0, c = {ocurrio: 0, no_ocurrio: 0, sin_evidencia: 0, esperan: 0};
    $$('.tl-fila').forEach(f => {
      const a = S.alertas.find(z => z.id === f.dataset.a), n = dia(a.nace), v = dia(a.vence), b = $('.tl-barra', f), p = $('.tl-pta', f), q = $('.pta', f);
      const nacio = d >= n, cerro = d > v, hasta = Math.min(d, v);
      f.classList.toggle('no-nacida', !nacio); f.classList.toggle('cerrada', cerro);
      if (nacio && !cerro) abiertas++; if (cerro) c[grupoDe(a) === 'vigente' ? 'esperan' : grupoDe(a)]++;
      b.style.left = x(n) + '%'; b.style.width = Math.max(0, nacio ? x(hasta) - x(n) : 0) + '%'; b.classList.toggle('sin', cerro && a.resultado === 'sin_evidencia');
      p.style.left = x(Math.max(n, hasta)) + '%';
      q.className = 'pta ' + (cerro ? GRUPO[grupoDe(a)][0] : 'g-vig');
      $('.tl-hoy', f).style.left = x(d) + '%';
    });
    $('#tl-ab').textContent = abiertas; $('#tl-ab-t').textContent = abiertas === 1 ? 'alerta abierta ese día' : 'alertas abiertas ese día';
    $('#tl-fecha').textContent = `${+isoDe(d).slice(8)} de ${MESL[+isoDe(d).slice(5, 7) - 1]}`;
    $('#tl-res').textContent = `Ya vencidas: ${c.ocurrio} ${c.ocurrio === 1 ? 'ocurrió' : 'ocurrieron'} · ${c.no_ocurrio} no · ${c.sin_evidencia} sin evidencia · ${c.esperan} sin veredicto`;
    EJES.forEach(([s]) => { const v = S.regional[s], k = d - (HOY - v.length + 1);
      $(`[data-v="${s}"]`).textContent = k >= 0 && k < v.length ? nf(v[k]) : '—';
      $$(`[data-serie="${s}"] circle`).forEach((e, n) => { e.setAttribute('class', n === k ? 'aca' : n < k ? 'antes' : ''); e.setAttribute('r', n === k ? 6.5 : 2.1); }); });
  };
  let anim = 0;
  const parar = () => { cancelAnimationFrame(anim); anim = 0; $('#tl-play').textContent = '▶ Reproducir'; };
  const andar = () => {
    parar(); $('#tl-play').textContent = '❚❚ Pausar';
    let d = +r.value >= HOY ? ini : +r.value, previo = null, acc = 0;
    const paso = t => { if (!r.isConnected) return; if (previo != null) acc += t - previo; previo = t; while (acc > 95 && d < HOY) { d++; acc -= 95; } poner(d); if (d < HOY) anim = requestAnimationFrame(paso); else parar(); };
    anim = requestAnimationFrame(paso);
  };
  r.oninput = () => { parar(); poner(+r.value); };
  $('#tl-play').onclick = () => anim ? parar() : andar();
  if (quieto) poner(HOY); else { poner(ini); setTimeout(() => r.isConnected && andar(), 700); }
}

/* ---------- marcador: cada alerta puntuada, en el lugar donde se anunció ---------- */
function vistaRegla() {
  const l = PUNTUADAS().slice().reverse(), m = S.marcador, pila = {};
  return `<section class="sec marcador-v">
    <div class="mv-dos"><div class="mv-n"><b>${coma(m.brier)}</b><span>FEMÓNOE, sobre ${m.de} alertas</span></div><div class="mv-n ref"><b>${coma(m.brier_base)}</b><span>referencia: anunciar siempre la frecuencia observada</span></div></div>
    <p class="mv-l">Más bajo es mejor. <b>${brierFrase().replace(/^h/, 'H')}.</b>${m.leyenda ? ` El marcador está ${m.leyenda}.` : ''}</p>
    <div class="carta mv-regla"><h3>Las ${l.length} puntuadas, donde se anunciaron</h3><div class="mv-r">
      <i class="mv-eje"></i>${[0, 25, 50, 75, 100].map(v => `<span class="mv-t" style="left:${v}%">${v} %</span>`).join('')}
      ${l.map(a => { const p = S.puntos[a.prob] * 100, k = pila[p] = (pila[p] || 0) + 1; return `<a href="#/alerta/${a.id}" class="mv-p" style="left:${p}%;--n:${k - 1};--i:${l.indexOf(a)}" data-tip="${esc(a.pais + '\n' + a.prob + ' · ' + GRUPO[a.resultado][1].toLowerCase())}">${pta(a, 'grande')}</a>`; }).join('')}
    </div><p class="sub mv-ley"><i class="p-si"></i> ocurrió <i class="p-no"></i> no ocurrió. La de Cuba mide una sola fuente y se publicó con reservas frente al disenso interno.</p></div></section>`;
}

/* ---------- enganche con las secciones ---------- */
SECCIONES.splice(2, 0, ['tiempo', 'Línea de tiempo', 'horizonte']);
VISTAS.tiempo = [vistaTiempo, armarTiempo];
VISTAS.inicio = [vistaInicio, () => { armarSenal(); armarInicio(); escenaFemonoe(); armarVistaMapa(); armarJuego(); }];
VISTAS.marcador = [vistaMarcador, armarJuego];
