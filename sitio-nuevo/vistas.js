/* Las secciones del sitio. Los textos de portada, método y límites son los publicados. */
const SECCIONES = [['inicio', 'Los 33 Estados', 'inicio'], ['alertas', 'Alertas', 'alerta'], ['zonas', 'Zonas', 'zonas'], ['horizonte', 'El horizonte', 'horizonte'], ['marcador', 'Marcador', 'marcador'], ['metodo', 'Método', 'guia']];
const ARTICULOS = 'https://fundacionkent.org/articulos/?utm_source=femonoe&utm_medium=referral&utm_campaign=franja';
const cabecera = (miga, h1, p) => `<div class="titulo-v"><div class="in"><div class="miga">${miga}</div><h1>${h1}</h1><p>${p}</p></div></div>`;
const mediana = v => { const o = v.slice().sort((a, b) => a - b), n = o.length; return n % 2 ? o[(n - 1) / 2] : (o[n / 2 - 1] + o[n / 2]) / 2; };

/* ---------- piezas de alerta ---------- */
function kent(prob) {
  if (!prob) return '';
  const i = S.escala.indexOf(prob), p = S.puntos[prob];
  return `<div class="kent" role="img" aria-label="Probabilidad: ${esc(prob)}">${S.escala.map((e, k) => `<i class="${k === i ? 'on' : ''}" data-tip="${esc(e)}"></i>`).join('')}</div>
    <div class="kent-t"><span>menos probable</span><b>${esc(prob)}</b><span>más probable</span></div>
    ${p != null ? `<div class="diezp" role="img" aria-label="Se puntúa como ${nf(p * 100)} %"><p><b>${nf(p * 10, p * 10 % 1 ? 1 : 0)}</b><span>de cada 10</span></p>${campoHtml(p, '', 20)}</div>` : ''}`;
}
const disiente = t => t.replace(/^El décimo hombre\s*/i, '').replace(/^sostiene/i, 'Sostiene');
const responde = t => t.replace(/^La Oficina responde\s*/i, '');
const angosto = () => matchMedia('(max-width:560px)').matches;
function tarjetaAlerta(a) {
  return `<article class="carta alerta ${a.resultado === 'sin_evidencia' ? 'sin-ev' : ''}">
    <div class="cab-a">${pta(a)}${bandera(a.iso)}<b>${esc(a.pais)}</b><small>${esc(a.eje)}</small>${estadoBadge(a)}</div>
    <p class="hecho corto">${esc(a.hecho)}</p>
    <div>${kent(a.prob)}</div>
    <p class="plazo">${a.conf ? 'Confianza <b>' + esc(a.conf) + '</b> · ' : ''}${a.estado === 'vencida' ? 'plazo de ' + esc(a.plazo) + ' días · cerró el ' + fecha(a.vence) : cuentaPlazo(a)}${a.fuente_unica ? ' · <b>fuente única</b>' : ''}</p>
    ${a.serie ? `<figure>${a.serie}</figure>` : ''}
    ${a.leyenda ? `<p class="leyenda-r">${esc(comillas(a.leyenda))}</p>` : ''}
    ${a.voces.length ? `<details class="disenso" ${angosto() && a.estado === 'vencida' ? '' : 'open'}><summary>Ver el décimo hombre y la respuesta</summary><div class="voces"><div class="voz disiente"><b>El décimo hombre</b>${esc(disiente(a.voces[0]))}</div>${a.voces[1] ? `<div class="voz"><b>La Oficina responde</b>${esc(responde(a.voces[1]))}</div>` : ''}</div></details>` : ''}
    <div class="pie-a"><a class="btn" href="#/alerta/${a.id}">Leer el expediente</a><button type="button" class="chip" data-pais="${a.iso}">Ficha de ${esc(a.pais)}</button></div>
  </article>`;
}

/* ---------- portada ---------- */
function vistaInicio() {
  const v = vigentes(), e = esperan();
  const orden = S.padron.slice();
  return `<section class="hero" id="s-mapa"><div class="in">
    <div>
      <p class="sobre">El mapa de la región</p>
      <h2>Los <em>33 Estados</em>, vigilados todos los días en <em>tres ejes</em>.</h2>
      <div class="vm" id="vm" role="group" aria-label="Cómo ver el mapa"><button type="button" data-vm="plano" aria-pressed="true">Mapa, con capas</button><button type="button" data-vm="relieve" aria-pressed="false">Gráficos en relieve</button></div>
      <p class="bajada">Gobernabilidad, seguridad y entorno informativo. Cada alerta dice qué anuncia, con qué probabilidad y hasta cuándo. <b>El criterio con que se va a resolver se fija al nacer, antes de saber el resultado.</b></p>
      <div class="marcadores">
        <a href="#/alertas"><b data-cuenta="vig">${v.length}</b><span>${v.length === 1 ? 'alerta vigente' : 'alertas vigentes'}</span></a>
        <a href="#/alertas/esperan"><b data-cuenta="esp">${e.length}</b><span>esperan veredicto</span></a>
        <a href="#/marcador"><b>${S.marcador.de}</b><span>alertas puntuadas en el marcador</span></a>
      </div>
      <div class="acciones"><a class="btn" href="#/metodo">Cómo se produce una alerta</a><a class="btn linea" href="#/horizonte">El horizonte</a></div>
      <div class="pulso"><small>Cuánto registra la región · 90 días</small>${EJES.map(([s, n, u]) => { const d = S.regional[s]; return d && d.some(Boolean) ? `<div class="fila"><b>${n}</b><div class="chart" style="height:28px;margin:0" data-ch="${CH.push({v: d, med: null, unidad: u}) - 1}">${trazoSvg(d, null)}<i class="cursor"></i><i class="pto"></i></div><span class="num">${nf(d[d.length - 1])} hoy · máx ${nf(Math.max(...d))}</span></div>` : ''; }).join('')}</div>
    </div>
    <div class="mapa-caja">
      <div class="capas" id="capas">${CAPAS.map(([k, n], i) => `<button type="button" data-capa="${k}" aria-pressed="${!i}">${n}</button>`).join('')}</div>
      <div class="capas zoom" id="regiones">${REGIONES.map(([k, n], i) => `<button type="button" data-region="${k}" aria-pressed="${!i}">${n}</button>`).join('')}</div>
      <div class="lienzo"><div class="radar"></div><div id="mapa" style="position:absolute;inset:0"></div></div>
      <div class="leyenda" id="ley"></div>
    </div>
  </div></section>
  ${vistaSenal()}
  <div class="env">
    ${e.length ? `<section class="sec" id="s-esperan"><h2>Lo que espera veredicto</h2><p class="sub">El plazo se cumplió y la Oficina todavía no dictaminó si el hecho ocurrió. Hasta entonces no entran al marcador.</p><div class="rej r2">${e.map(tarjetaAlerta).join('')}</div></section>` : ''}
    ${v.length ? `<section class="sec"><h2>Vigentes</h2><div class="rej r2">${v.map(tarjetaAlerta).join('')}</div></section>` : ''}
    <section class="sec" id="s-mosaico"><h2>Los 33 Estados</h2><p class="sub">Los tres gráficos de cada tarjeta son los últimos 90 días, cada uno a la escala de su país: sirven para ver la forma del movimiento, no para comparar un país con otro. Toque un Estado para abrir su ficha.</p>
      <div class="filtros"><input type="search" id="f-txt" placeholder="Buscar un Estado" aria-label="Buscar un Estado"><div class="chips" id="f-blo">${['Todos', ...new Set(orden.map(p => p.bloque))].map((b, i) => `<button type="button" class="chip" data-b="${i ? esc(b) : ''}" aria-pressed="${!i}">${esc(b)}</button>`).join('')}</div></div>
      <div class="mosaico" id="mosaico"></div></section>
    <section class="sec" id="s-hechos"><h2>Hechos acreditados</h2><p class="sub"><b>Esto no son alertas y no anuncian nada.</b> Son hechos ocurridos en los últimos siete días, medidos por instrumentos independientes y publicados sin juicio de esta casa. No llevan probabilidad ni plazo porque no hay nada que predecir.</p>${bloqueHechos()}${S.hechos.length > 4 ? `<button type="button" class="chip mas" id="mas-hechos">Ver los ${S.hechos.length} hechos</button>` : ''}</section>
    ${vistaJuego()}
    ${bloqueEco()}
    ${seguir('inicio')}
  </div>`;
}
function celda(p) {
  const a = porPais(p.iso), se = S.series[p.iso] || {}, v = a.filter(x => vigentes().includes(x)), e = a.filter(x => x.vencida), sen = S.senales[p.iso];
  const vivos = [...v, ...e].map(x => SIGLA[x.eje]);
  return `<button type="button" class="celda ${v.length ? 'vig' : e.length ? 'esp' : ''}" data-pais="${p.iso}">
    <span class="q">${bandera(p.iso)}<span><b>${esc(p.nombre)}</b><small>${esc(p.bloque)}</small></span></span>
    <span class="tres">${EJES.map(([s]) => `<span class="mini ${vivos.includes(s) ? 'on' : ''}${sinMedicion(p.iso, s) ? ' sinmed' : ''}"><span>${s}</span>${se[s] ? `<div>${trazoSvg(se[s].v, se[s].mediana)}</div>` : sinMedicion(p.iso, s) ? `<em class="sm" title="${TXT_SIN_MED()}">sin medición</em>` : '<em></em>'}</span>`).join('')}</span>
    <span class="nota-c ${v.length || e.length ? '' : 'gris'}">${v.length ? '● alerta vigente' : e.length ? '⧖ espera veredicto' : sen ? 'señal sin juzgar · ' + corta(sen[0].fecha) : a.length ? a.length + (a.length > 1 ? ' alertas resueltas' : ' alerta resuelta') : 'sin alertas'}</span>
  </button>`;
}
function bloqueHechos() {
  if (!S.hechos.length) return '<div class="vacio">Sin hechos acreditados en los últimos siete días.</div>';
  const dias = {};
  S.hechos.forEach(h => (dias[h.fecha] = dias[h.fecha] || []).push(h));
  return Object.entries(dias).sort().reverse().map(([f, l]) => `<div class="dia"><b>${fecha(f)}</b><div class="lista">${l.map(h => `<button type="button" class="hc" data-pais="${h.iso3}"><b>${bandera(h.iso3)}${esc(h.pais)} · ${esc(h.clase)}</b><small>${esc(h.detalle)}</small></button>`).join('')}</div></div>`).join('');
}
const LEYENDAS = {
  sit: '<span><i style="background:#8C00E0"></i>alerta vigente</span><span><i style="background:#460070;border:1px dashed #BA66EC"></i>espera veredicto</span><span><i style="background:#606060"></i>alerta ya resuelta</span><span><i style="border:1.5px solid #667B89;border-radius:50%"></i>señal sin juzgar (14 días)</span><span class="g">Las Islas Malvinas se dibujan como parte de la Argentina, según la posición que sigue la Fundación.</span>',
  cal: '<span><i style="background:#460070"></i>con fechas institucionales en los próximos 90 días (el número dice cuántas)</span>',
  zonas: '<span><i style="background:#8C00E0;border-radius:50%"></i>zona transfronteriza</span><span class="g">El punto está en el centro de los Estados que la zona cruza: no es el lugar exacto.</span>',
  eje: '<span><i style="background:#FB6500"></i>▲ en alza (empeora)</span><span><i style="background:#8C00E0"></i>▼ en baja</span><span><i style="background:#606060"></i>= estable</span><span><i style="background:#00233B;border:1px solid #606060"></i>sin lectura: poca actividad registrada</span><span><i class="i-sinmed"></i>sin medición: no hay una sola medición en la ventana</span><span class="g">Últimos 90 días contra los 90 anteriores. Describe lo que pasó: no es un pronóstico.</span>'
};
function armarInicio() {
  let MP;
  const ley = c => $('#ley').innerHTML = LEYENDAS[c] || LEYENDAS.eje;
  MP = mapa($('#mapa'), {alElegir: x => x.zona ? location.hash = '#/zonas/' + x.zona.codigo : abrirFicha(x.iso)});
  ley('sit');
  $('#capas').onclick = e => { const b = e.target.closest('[data-capa]'); if (!b) return; $$('#capas button').forEach(x => x.setAttribute('aria-pressed', x === b)); MP.capa(b.dataset.capa); ley(b.dataset.capa); };
  $('#regiones').onclick = e => { const b = e.target.closest('[data-region]'); if (!b) return; $$('#regiones button').forEach(x => x.setAttribute('aria-pressed', x === b)); MP.region(b.dataset.region); };
  let blo = '';
  const pintar = () => { const q = norm($('#f-txt').value), l = S.padron.filter(p => (!blo || p.bloque === blo) && (!q || norm(p.nombre + ' ' + p.iso).includes(q))); $('#mosaico').innerHTML = l.length ? l.map(celda).join('') : '<div class="vacio">Ningún Estado coincide.</div>'; };
  const mas = $('#mas-hechos'); if (mas) mas.onclick = () => { $('#s-hechos').classList.add('todo'); mas.remove(); };
  $('#f-txt').oninput = pintar;
  $('#f-blo').onclick = e => { const b = e.target.closest('[data-b]'); if (!b) return; blo = b.dataset.b; $$('#f-blo .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); pintar(); };
  pintar();
}

/* ---------- alertas ---------- */
const FILTROS = [['todas', 'Todas', () => S.alertas], ['vigentes', 'Vigentes', vigentes], ['esperan', 'Esperan veredicto', esperan], ['resueltas', 'Resueltas', resueltas]];
function vistaAlertas(f = 'todas') {
  const fil = FILTROS.find(x => x[0] === f) || FILTROS[0], l = fil[2]();
  return cabecera('Alertas', 'Las alertas, con el disenso al lado', 'Cada una dice qué anuncia, con qué probabilidad y hasta cuándo. Ninguna sale sin el dictamen del décimo hombre ni sin la curaduría de la dirección.') +
    `<div class="env"><div class="filtros chips">${FILTROS.map(([k, n, q]) => `<a class="chip" href="#/alertas/${k}" ${k === fil[0] ? 'aria-pressed="true" style="background:var(--violeta);border-color:var(--violeta);color:#fff"' : ''}>${n} · ${q().length}</a>`).join('')}</div>
    ${l.length ? `<div class="rej r2">${l.map(tarjetaAlerta).join('')}</div>` : `<div class="vacio">${f === 'vigentes' ? '<b>Hoy no hay ninguna alerta vigente.</b> La plataforma sigue midiendo los 33 Estados; las que ya pasaron por el método están en “Resueltas”.' : 'No hay alertas en este grupo.'}</div>`}
    ${seguir('alertas')}</div>`;
}
function limpiar(h) { return String(h || '').replace(/href="(?!https?:|#|mailto:)(?:\.\.\/)?([^"]*)"/g, 'href="https://femonoe.fundacionkent.org/$1" target="_blank" rel="noopener"'); }
function vistaAlerta(id) {
  const a = S.alertas.find(x => x.id === id);
  if (!a) return vistaAlertas();
  return cabecera(`Expediente ${esc(a.id)} · nació el ${fecha(a.nace)}`, `${esc(a.pais)} · ${esc(a.eje)}`, 'Firma: Equipo de Análisis · Fundación Sherman Kent.') +
    `<div class="env"><div class="lectura"><div>
      ${campoGrande(a)}<div class="carta resumen-m">${estadoBadge(a)}<p class="plazo">${a.conf ? 'Confianza <b>' + esc(a.conf) + '</b> · ' : ''}plazo de ${esc(a.plazo)} días · ${a.estado === 'vencida' ? 'cerró el ' + fecha(a.vence) : cuentaPlazo(a)}</p>${a.leyenda ? `<p class="leyenda-r">${esc(comillas(a.leyenda))}</p>` : ''}</div>
      <p class="hecho" style="font-size:clamp(17px,2vw,22px);margin-bottom:18px">${esc(a.hecho)}</p>
      <div class="tabs" role="tablist" id="tabs">${[['fundamento', 'Por qué'], ['criterio', 'Cómo se resuelve'], ['anexo', 'El décimo hombre'], ['vacios', 'Lo que no se pudo cerrar']].filter(t => a[t[0]]).map((t, i) => `<button type="button" role="tab" data-t="${t[0]}" aria-selected="${!i}">${t[1]}</button>`).join('')}</div>
      <div class="texto" id="texto"></div>
    </div>
    <aside>
      <div class="carta estado-a">${estadoBadge(a)}${kent(a.prob)}<p class="plazo">${a.conf ? 'Confianza <b>' + esc(a.conf) + '</b><br>' : ''}Plazo de ${esc(a.plazo)} días · ${a.estado === 'vencida' ? 'cerró el ' + fecha(a.vence) : cuentaPlazo(a)}</p>${a.leyenda ? `<p class="leyenda-r" style="margin-top:10px">${esc(comillas(a.leyenda))}</p>` : ''}</div>
      ${a.serie ? `<div class="carta"><figure>${a.serie}</figure></div>` : ''}
      <div class="carta"><button type="button" class="chip" data-pais="${a.iso}">Ficha de ${esc(a.pais)}</button> <a class="chip" href="${a.url}" target="_blank" rel="noopener">Ver la publicada ↗</a></div>
    </aside></div>${seguir('alertas')}</div>`;
}
function armarAlerta(id) {
  const a = S.alertas.find(x => x.id === id);
  if (!a) return;
  const poner = t => { $('#texto').innerHTML = limpiar(a[t]); $$('#texto [id]').forEach(e => e.removeAttribute('id')); $$('#texto p').forEach(respirar); };
  const primera = $('#tabs button'); if (primera) poner(primera.dataset.t);
  $('#tabs').onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; $$('#tabs button').forEach(x => x.setAttribute('aria-selected', x === b)); poner(b.dataset.t); };
}

/* parte en párrafos los bloques muy largos, sin tocar una palabra */
function respirar(p) {
  if (p.children.length || p.textContent.length < 800) return;
  const fr = p.textContent.split(/(?<=[a-záéíóúñ\d)”"%]{2}\.)\s+(?=[A-ZÁÉÍÓÚÑ¿])/), bloques = [''];
  const par = (t, a, b) => t.split(a).length === t.split(b).length, cerrado = t => (t.split('"').length % 2) === 1 && par(t, '“', '”') && par(t, '(', ')');
  fr.forEach(f => { const u = bloques[bloques.length - 1]; if (u.length > 420 && cerrado(u)) bloques.push(''); bloques[bloques.length - 1] += (bloques[bloques.length - 1] ? ' ' : '') + f; });
  p.replaceWith(...bloques.map(t => { const n = document.createElement('p'); n.className = p.className; n.textContent = t; return n; }));
}

/* ---------- zonas ---------- */
function vistaZonas(cod) {
  return cabecera('Zonas transfronterizas', 'Lo que pasa en la frontera se mide junto', `${S.zonas.length} zonas que cruzan la frontera de dos o más Estados. Un hecho repartido entre tres países no pasa ningún umbral por separado y sí lo pasa junto, porque es un solo hecho. Para que cuente como zona, ningún Estado puede aportar más de tres cuartos del total.`) +
    `<div class="env"><div class="rej r2" style="align-items:start">
      <div class="hero" style="border-radius:18px"><div class="lienzo" style="min-height:560px"><div id="mapa-z" style="position:absolute;inset:8px"></div></div></div>
      <div class="rej">${S.zonas.map(z => `<button type="button" class="celda" data-zona-c="${z.codigo}"><span class="q">${z.estados.map(i => bandera(i)).join('')}<span><b>${esc(z.nombre)}</b><small>${z.estados.map(i => esc(P[i].nombre)).join(' · ')}</small></span></span></button>`).join('')}</div>
    </div><section class="sec" id="zona-det"></section>
    <p class="sub" style="margin-top:20px">La frontera norte de México queda afuera porque su otro lado no está entre los 33: es un hueco declarado, no un olvido.</p>${seguir('zonas')}</div>`;
}
const miles = v => 'USD ' + nf(v / 1e6, 1) + ' M';
function detalleZona(z) {
  return `<div class="carta"><h2 style="font-size:22px">${esc(z.nombre)}</h2><p class="sub" style="margin:6px 0 12px">${esc(z.que)}</p>
    <div class="chips">${z.estados.map(i => `<button type="button" class="chip" data-pais="${i}">${bandera(i)} ${esc(P[i].nombre)}</button>`).join('')}</div>
    <div class="rej r3" style="margin-top:8px">${EJES.map(([s, n, u]) => `<div class="bloque-serie"><h4>${n[0].toUpperCase() + n.slice(1)} <span>suma de la zona</span></h4>${z.pulso[s] && z.pulso[s].v.some(Boolean) ? grafico(z.pulso[s].v, z.pulso[s].mediana, u) : '<p class="plazo">Sin registros en 90 días.</p>'}</div>`).join('')}</div>
    ${z.corredores.length ? `<h4 style="margin-top:22px;font-size:14px">Comercio declarado entre sus Estados</h4><p class="plazo">Lo que declara quien exporta contra lo que declara quien importa. Una diferencia no prueba nada por sí sola.</p>
      <div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:13px;margin-top:8px"><tr style="text-align:left;color:var(--suave)"><th>De → a</th><th>Exportador declara</th><th>Importador declara</th><th>Diferencia</th></tr>${z.corredores.map(c => `<tr style="border-top:1px solid var(--linea)"><td style="padding:6px 8px 6px 0">${esc(c.pais_origen)} → ${esc(c.pais_destino)}</td><td>${miles(c.exportador_declara)}</td><td>${miles(c.importador_declara)}</td><td>${nf(c.brecha_pct, 1)} % · ${esc(c.sentido)}</td></tr>`).join('')}</table></div>
      ${S.fuente_corredores ? `<p class="plazo" style="margin-top:8px">Fuente: ${esc(S.fuente_corredores.nombre)} · ${esc(S.fuente_corredores.licencia)}</p>` : ''}` : ''}</div>`;
}
function armarZonas(cod) {
  let z = S.zonas.find(x => x.codigo === cod) || S.zonas[0], MP;
  const poner = (nueva, ir) => { z = nueva; MP.zona(z); $('#zona-det').innerHTML = detalleZona(z); $$('[data-zona-c]').forEach(b => b.classList.toggle('vig', b.dataset.zonaC === z.codigo)); if (ir) $('#zona-det').scrollIntoView({behavior: quieto ? 'auto' : 'smooth', block: 'start'}); };
  MP = mapa($('#mapa-z'), {capa: 'zonas', zona: z, alElegir: x => x.zona ? poner(x.zona, angosto()) : abrirFicha(x.iso)});
  $$('[data-zona-c]').forEach(b => b.onclick = () => poner(S.zonas.find(x => x.codigo === b.dataset.zonaC), true));
  poner(z, false);
}

/* ---------- el horizonte ---------- */
function mancuernas(sigla) {
  const con = S.padron.map(p => [p, (S.lecturas[p.iso] || {})[sigla]]).filter(x => x[1] && x[1].cambio != null).sort((a, b) => b[1].cambio - a[1].cambio);
  /* TRES GRUPOS, NO DOS. Hasta aca los que no entraban al ranking iban todos
     a la misma bolsa, "no dan lectura". Pero un Estado medido cuya actividad
     no alcanza el minimo para comparar dos periodos y un Estado del que no
     existe una sola medicion no son el mismo caso, y mezclarlos esconde el
     segundo, que es el que habria que ir a resolver. Ninguno de los dos entra
     al ranking ni al promedio: por eso el encabezado dice sobre cuantos
     Estados se calculo. */
  const fuera = S.padron.filter(p => !con.some(x => x[0].iso === p.iso));
  const sinMed = fuera.filter(p => sinMedicion(p.iso, sigla));
  const sin = fuera.filter(p => !sinMedicion(p.iso, sigla));
  const vals = con.flatMap(x => [x[1].cambio, x[1].cambio_contra_largo || 0]);
  const min = Math.min(0, ...vals) * 1.08 - .02, max = Math.max(0, ...vals) * 1.08 + .02, x = v => (v - min) / (max - min) * 100;
  const uno = v => nf(v, v % 1 ? 1 : 0), s = v => (v >= 0 ? '+' : '') + nf(v * 100) + ' %';
  return (con.length ? '<div class="ley-h"><span><i class="b"></i>cambio contra los 90 días previos</span><span><i class="m"></i>cambio contra todo lo medido</span><span>línea gris: sin cambio</span></div>' + con.map(([p, l]) => { const c = clase90(l), a = x(0), b = x(l.cambio);
    return `<button type="button" class="mancuerna" data-pais="${p.iso}"><span class="n">${bandera(p.iso)}${esc(p.nombre)}</span>
      <span class="cambio ${c}" role="img" aria-label="${s(l.cambio)} contra los 90 días previos${l.cambio_contra_largo != null ? ', ' + s(l.cambio_contra_largo) + ' contra todo lo medido' : ''}"><span class="cero" style="left:${a}%"></span><span class="barra ${l.cambio < 0 ? 'neg' : ''}" style="left:${Math.min(a, b)}%;width:${Math.abs(b - a)}%"></span>${l.cambio_contra_largo != null ? `<span class="marca" style="left:${x(l.cambio_contra_largo)}%"></span>` : ''}</span>
      <span class="t"><b class="${c}">${c === 'alza' ? '▲' : c === 'baja' ? '▼' : '='} ${l.lectura} · ${s(l.cambio)}</b><small>mediana ${uno(l.antes)} → ${uno(l.ahora)}${l.cambio_contra_largo != null ? ' · ' + s(l.cambio_contra_largo) + ' contra todo lo medido' : ''}${l.base_extrema ? ' · el período previo era atípico: mirar el largo plazo' : ''}</small></span></button>`; }).join('') : '<div class="vacio">Ningún Estado llega al mínimo para leer este eje.</div>') +
    `<p class="sub base-n">Calculado sobre ${con.length} de ${S.padron.length} Estados. Los demás no entran en el orden ni en los promedios.</p>` +
    (sin.length ? `<details style="margin-top:12px"><summary class="sub" style="cursor:pointer">${sin.length} Estados medidos que no dan lectura en este eje</summary><p class="sub" style="margin-top:8px">Hay registros, pero la actividad no llega al mínimo para comparar los dos períodos.<br>${sin.map(p => esc(p.nombre)).join(' · ')}</p></details>` : '') +
    (sinMed.length ? `<details class="d-sinmed" style="margin-top:8px"><summary class="sub" style="cursor:pointer"><b>${sinMed.length} Estados sin medición en este eje</b></summary><p class="sub" style="margin-top:8px">${TXT_SIN_MED()}. No es calma: es ausencia de instrumento, y por eso no se dibujan en cero.<br>${sinMed.map(p => esc(p.nombre)).join(' · ')}</p></details>` : '');
}
function vistaHorizonte() {
  return cabecera('El horizonte', 'Lo que viene y cómo viene', 'Qué está por venir en los próximos doce meses, y cómo viene cada eje. <b>Esto no es un pronóstico.</b> Una alerta anuncia un hecho con probabilidad y fecha y se resuelve sola; el horizonte no anuncia nada: describe la trayectoria y nombra el indicador.') +
    `<div class="env">
    <section class="sec"><h2>Cómo viene cada eje</h2><p class="sub">Compara la mediana de los últimos 90 días contra dos bases: los 90 anteriores y todo lo medido. Hacia la derecha (sube) es deterioro: las tres series miden hechos adversos.</p>
      <div class="tabs" id="h-tabs">${EJES.map(([s, n]) => `<button type="button" data-s="${s}" aria-selected="${s === 'Seg'}">${n[0].toUpperCase() + n.slice(1)} · ${S.padron.filter(p => ((S.lecturas[p.iso] || {})[s] || {}).cambio != null).length}</button>`).join('')}</div>
      <div class="carta" id="h-man"></div></section>
    <section class="sec" id="s-cal"><h2>Lo que viene</h2><p class="sub">Fechas institucionales de los próximos doce meses. Las que figuran <b>sin cotejar</b> salen de fuentes públicas y todavía no se compararon contra la autoridad del país: se muestran igual, rotuladas.</p>
      <div class="filtros"><select id="c-pais" aria-label="Filtrar por Estado"><option value="">Los 33 Estados</option>${S.padron.filter(p => S.calendario.some(e => e.iso === p.iso)).sort((a, b) => a.nombre.localeCompare(b.nombre)).map(p => `<option value="${p.iso}">${esc(p.nombre)}</option>`).join('')}</select>
        <button type="button" class="chip" id="c-ok" aria-pressed="false">Sólo cotejadas</button><span class="sub" id="c-n"></span></div>
      <div class="meses" id="meses"></div></section>
    <section class="sec"><h2>Lo que el horizonte no hace</h2><ul class="no-hace">
      <li><b>No escribe escenarios</b><p>Un escenario es un juicio, y los juicios de la Oficina salen del panel ciego con disenso. Cuando los haya, entran por ese camino y no por éste.</p></li>
      <li><b>No proyecta la tendencia</b><p>Decir que la violencia subió un 40 % describe lo que pasó. Decir que va a seguir subiendo es pronosticar, y un pronóstico necesita banda, plazo, criterio y disenso. Acá no hay ninguno de los cuatro.</p></li>
      <li><b>No cubre lo que no mide</b><p>De ${33 * 3} lecturas posibles, sólo ${Object.values(S.lecturas).reduce((n, d) => n + Object.values(d).filter(l => l.cambio != null).length, 0)} dicen algo. El resto son Estados con poca actividad registrada en las series, y se declara en vez de rellenarse.</p></li></ul></section>
    ${seguir('horizonte')}</div>`;
}
function armarHorizonte() {
  const man = s => $('#h-man').innerHTML = mancuernas(s);
  man('Seg');
  $('#h-tabs').onclick = e => { const b = e.target.closest('[data-s]'); if (!b) return; $$('#h-tabs button').forEach(x => x.setAttribute('aria-selected', x === b)); man(b.dataset.s); };
  let ok = false;
  const pintar = () => {
    const iso = $('#c-pais').value, l = S.calendario.filter(e => (!iso || e.iso === iso) && (!ok || e.ok)), m = {};
    l.forEach(e => (m[e.fecha.slice(0, 7)] = m[e.fecha.slice(0, 7)] || []).push(e));
    $('#c-n').textContent = l.length + (l.length === 1 ? ' fecha' : ' fechas');
    $('#meses').innerHTML = l.length ? Object.entries(m).map(([k, es], i) => `<div class="carta mes ${angosto() && !iso && i > 1 ? 'plegado' : ''}"><h3><button type="button" class="mes-b" aria-expanded="${!(angosto() && !iso && i > 1)}">${MESL[+k.slice(5) - 1]} ${k.slice(0, 4)}<span>${es.length}</span></button></h3>${es.map(e => `<details class="ev-c ${e.ok ? 'ok' : ''}"><summary><b>${+e.fecha.slice(8)}</b>${bandera(e.iso)}<span>${esc(e.titulo)}</span><i data-tip="${e.ok ? 'Fecha cotejada' : 'Fecha sin cotejar'}"></i></summary>
      <p>${esc((P[e.iso] || {}).nombre || e.iso)} · ${e.ok ? 'fecha cotejada' + (e.donde ? ' con ' + esc(e.donde) : '') + (e.cotejada ? ' el ' + fecha(e.cotejada) : '') : 'fecha sin cotejar'}${/^https?:/.test(e.url) ? ` · <a href="${esc(e.url)}" target="_blank" rel="noopener">fuente ↗</a>` : e.fuente ? ' · ' + esc(e.fuente) : ''}</p></details>`).join('')}</div>`).join('') : '<div class="vacio">No hay fechas con ese filtro.</div>';
  };
  $('#meses').onclick = e => { const b = e.target.closest('.mes-b'); if (!b || !angosto()) return; b.setAttribute('aria-expanded', !b.closest('.mes').classList.toggle('plegado')); };
  $('#c-pais').onchange = pintar;
  $('#c-ok').onclick = () => { ok = !ok; $('#c-ok').setAttribute('aria-pressed', ok); pintar(); };
  pintar();
}

/* ---------- marcador ---------- */
function vistaMarcador() {
  const m = S.marcador, tope = .30, x = v => Math.min(100, v / tope * 100);
  return cabecera('Marcador de aciertos', 'Cuánto acertamos, a la vista', 'Cada alerta se resuelve contra el criterio que se le fijó al nacer, antes de saber el resultado. El número que salga entra al marcador, acierte o no.') +
    `<div class="env">${m.brier == null ? '<div class="vacio">Todavía no hay ninguna alerta puntuada.</div>' : `
    ${vistaRegla()}<section class="sec carta"><div class="grande">${nf(m.brier, 3)}</div><h2 style="font-size:19px;margin-top:6px">Puntaje Brier sobre ${m.de} alertas · ${esc(m.leyenda)}</h2>
      <p class="sub">Mide la distancia entre la probabilidad anunciada y lo que pasó. <b>0 es perfecto y cuanto más bajo, mejor.</b> ${m.comparable ? `Hoy es ${brierContra().rel} haber anunciado siempre la frecuencia con que las cosas ocurrieron (${nf(m.brier_base, 3)})` : `Todavía no se compara contra la frecuencia con que las cosas ocurrieron (${nf(m.brier_base, 3)}): las alertas puntuadas cayeron todas del mismo lado`}, y ${m.brier < .25 ? 'mejor' : 'peor'} que decir siempre “mitad y mitad” (0,250). Con ${m.de} alertas todavía es muy poco para sacar conclusiones.</p>
      <div class="brier" role="img" aria-label="Brier ${nf(m.brier, 3)}; frecuencia base ${nf(m.brier_base, 3)}; anunciar siempre 50 por ciento, 0,250"><div class="barra"></div>
        <div class="m abajo" style="left:${x(0)}%"><span style="transform:none">0 · perfecto</span></div>
        <div class="m arriba" style="left:${x(m.brier_base)}%"><span style="transform:translateX(-85%)">frecuencia base ${nf(m.brier_base, 3)}</span></div>
        <div class="m nuestro abajo" style="left:${x(m.brier)}%"><span>FEMÓNOE ${nf(m.brier, 3)}</span></div>
        <div class="m arriba" style="left:${x(.25)}%"><span style="transform:translateX(-30%)">mitad y mitad 0,250</span></div></div></section>
    <section class="sec"><h2>Lo anunciado contra lo que ocurrió</h2><p class="sub">Barra clara: la probabilidad que se anunció. Barra oscura: cuántas veces ocurrió de verdad. Cuanto más parecidas, mejor calibrado el juicio.</p>
      <div class="carta">${m.bandas.map(b => `<div class="calib"><span><b>${esc(b.banda)}</b></span><span class="dos"><i class="an" style="width:${b.anunciado}%" data-tip="Anunciado: ${nf(b.anunciado)} %"></i><i class="oc" style="width:${b.observado}%" data-tip="Ocurrió: ${nf(b.observado)} %"></i></span><small>anunciado ${nf(b.anunciado)} % · ocurrió ${nf(b.observado)} %<br>${b.ocurrieron} de ${b.de}</small></div>`).join('')}</div></section>`}
    <section class="sec"><h2>Las resueltas, una por una</h2><p class="sub">${m.sin_calificar} cerraron sin evidencia suficiente y quedan <b>fuera del puntaje</b>: puntuarlas sería inventar un resultado que no hubo.</p>
      <div class="rej">${resueltas().map(a => `<a class="carta alerta ${a.resultado === 'sin_evidencia' ? 'sin-ev' : ''}" href="#/alerta/${a.id}" style="text-decoration:none;color:inherit"><div class="cab-a">${bandera(a.iso)}<b>${esc(a.pais)}</b><small>${esc(a.eje)} · cerró el ${fecha(a.vence)}</small>${estadoBadge(a)}</div><p class="hecho corto" style="-webkit-line-clamp:2">${esc(a.hecho)}</p><p class="plazo">Se había anunciado como <b>${esc(a.prob)}</b>.</p></a>`).join('')}</div></section>
    ${vistaJuego()}${seguir('marcador')}</div>`;
}

/* ---------- método ---------- */
function vistaMetodo() {
  return cabecera('Método', 'Cómo se produce una alerta', 'FEMÓNOE no publica una opinión con fecha. Publica un juicio con probabilidad, plazo y criterio de resolución fijado al nacer, y después dice si acertó.') +
    `<div class="env"><section class="sec"><h2>La escala de probabilidad, en criollo</h2><p class="sub">Son las siete palabras de Sherman Kent que usa la Fundación. Toque una para ver cuántas veces de cada diez significa.</p>
      <div class="escala" id="escala">${S.escala.map(e => `<button type="button" data-e="${esc(e)}" aria-pressed="${e === 'probable'}"><i style="height:${S.puntos[e] * 90}px"></i>${esc(e)}</button>`).join('')}</div>
      <div class="carta" style="margin-top:12px" id="escala-det"></div></section>
    <div class="metodo">${limpiar(S.metodo)}</div>${seguir('metodo')}</div>`;
}
function armarMetodo() {
  const poner = e => { const p = S.puntos[e], n = Math.round(p * 10); $('#escala-det').innerHTML = `<b style="color:var(--serie);font-size:18px">“${esc(e)}”</b><div class="diez" aria-hidden="true">${Array.from({length: 10}, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div><p>Se puntúa como <b>${nf(p * 100)} %</b>: de cada 10 alertas anunciadas así, se espera que ocurran cerca de ${nf(p * 10, p * 10 % 1 ? 1 : 0)}. Nunca se escribe 100 % ni 0 %.</p>`; };
  poner('probable');
  $('#escala').onclick = e => { const b = e.target.closest('[data-e]'); if (!b) return; $$('#escala button').forEach(x => x.setAttribute('aria-pressed', x === b)); poner(b.dataset.e); };
  $$('.metodo [id]').forEach(e => e.removeAttribute('id'));
  if (angosto()) $$('.metodo > h2').forEach((h, i) => {
    const d = document.createElement('details'), s = document.createElement('summary');
    d.className = 'pliegue'; d.open = !i; s.appendChild(h.cloneNode(true)); d.appendChild(s);
    while (h.nextElementSibling && h.nextElementSibling.tagName !== 'H2') d.appendChild(h.nextElementSibling);
    h.replaceWith(d);
  });
}

/* ---------- navegación ---------- */
const VISTAS = {inicio: [vistaInicio, armarInicio], alertas: [vistaAlertas], alerta: [vistaAlerta, armarAlerta], zonas: [vistaZonas, armarZonas], horizonte: [vistaHorizonte, armarHorizonte], marcador: [vistaMarcador], metodo: [vistaMetodo, armarMetodo]};
const VIEJOS = {mosaico: ['inicio', '#s-mosaico'], hechos: ['inicio', '#s-hechos'], alertas: ['alertas'], zonas: ['zonas'], marcador: ['marcador'], calendario: ['horizonte', '#s-cal']};
let DIBUJADA = null;
function dibujar(vista, arg, ancla) {
  const clave = vista + '/' + (arg || '');
  VISTA = vista === 'inicio' ? 'inicio' : vista + (arg ? '/' + arg : '');
  if (DIBUJADA !== clave) {
    DIBUJADA = clave; CH.length = 0;
    const [ver, armar] = VISTAS[vista];
    $('#vista').innerHTML = `<div class="vista">${ver(arg)}</div>`;
    armar && armar(arg);
    pintarFemonoe(); pintarMenu(vista === 'alerta' ? 'alertas' : vista);
    if (!ancla) scrollTo({top: 0, behavior: 'instant'});
  }
  if (ancla) requestAnimationFrame(() => { const e = $(ancla); e && e.scrollIntoView({behavior: 'instant', block: 'start'}); });
}
function navegar() {
  const h = decodeURIComponent(location.hash.slice(1));
  cerrarPaneles();
  const p = /^pais-([A-Z]{3})$/.exec(h);
  if (p) { if (!DIBUJADA) dibujar('inicio'); abrirFicha(p[1]); return; }
  cerrarFicha(false);
  if (h.startsWith('/')) { const [, v, arg] = h.split('/'); return dibujar(VISTAS[v] ? v : 'inicio', arg); }
  if (VIEJOS[h]) return dibujar(VIEJOS[h][0], undefined, VIEJOS[h][1]);
  dibujar('inicio');
}
