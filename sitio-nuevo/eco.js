/* Franja, ecosistema, menú, buscador, guía y recorrido. */
const SIWA = 'https://siwa.fundacionkent.org/sitio/', YSYRY = 'https://ysyry.fundacionkent.org/sitio/', FEMONOE = 'https://femonoe.fundacionkent.org/', FUSK_WEB = 'https://fundacionkent.org/';
const slug = n => n.normalize('NFD').replace(/[^\x00-\x7F]/g, '').toLowerCase().replace(/ /g, '-');
const siwaPais = iso => SIWA + 'pais/' + slug(P[iso].nombre) + '.html';   // el mismo enlace que usa el sitio publicado
const CUENCA = ['ARG', 'BOL', 'BRA', 'PRY', 'URY'];
const fuera = (href, cuerpo, cls = '') => `<a ${cls ? `class="${cls}"` : ''} href="${href}" target="_blank" rel="noopener">${cuerpo}</a>`;

/* los tres símbolos, como en fundacionkent.org/plataformas */
const ISO_SIWA = '<svg viewBox="-5 -20 25 40" aria-hidden="true"><g transform="rotate(-15)"><circle r="3.2" fill="#FB6500"/><path d="M0 -8A8 8 0 0 1 0 8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M0 -13A13 13 0 0 1 0 13" fill="none" stroke="#C6C6C5" stroke-width="2" stroke-linecap="round"/><path d="M0 -18A18 18 0 0 1 0 18" fill="none" stroke="#667B89" stroke-width="2" stroke-linecap="round"/></g></svg>';
const ISO_FEM = '<svg viewBox="0 0 48 48" aria-hidden="true"><line x1="4" y1="29" x2="44" y2="29" stroke="#667B89" stroke-width="1.6" stroke-dasharray="3 3"/><polyline points="6,35 14,34 22,36 29,31 38,15" fill="none" stroke="#BA66EC" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="38" cy="15" r="5" fill="#BA66EC"/><circle cx="38" cy="15" r="8.5" fill="none" stroke="#BA66EC" stroke-width="1.4"/></svg>';
const ISO_YSY = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 8L23 23M6 33L23 23" fill="none" stroke="#667B89" stroke-width="2.6" stroke-linecap="round"/><path d="M23 23C31 27 34 33 43 38" fill="none" stroke="#667B89" stroke-width="3.4" stroke-linecap="round"/><circle cx="23" cy="23" r="4.6" fill="#667B89"/><circle cx="23" cy="23" r="8.2" fill="none" stroke="#667B89" stroke-width="1.3" opacity=".55"/></svg>';

const PLATAFORMAS = [['SIWA', 'Reporte de situación', SIWA, ISO_SIWA, false], ['FEMÓNOE', 'Alerta temprana', '#/inicio', ISO_FEM, true], ['Ysyry', 'Hidrovía Paraguay-Paraná', YSYRY, ISO_YSY, false]];
const INSTITUCION = [['Análisis', 'articulos/'], ['Libros', 'libros/'], ['Formación', 'formacion/'], ['Membresías', 'membresias/'], ['Contacto', 'contacto/']];
$('#eco').innerHTML = `${fuera(FUSK_WEB + 'plataformas/', 'Ecosistema de información', 'rot')}${PLATAFORMAS.map(([n, d, href, svg, aca]) => aca ? `<a class="pf" href="${href}" aria-current="true" title="${d} · usted está acá">${svg}<b>${n}</b><small>${d}</small></a>` : fuera(href, `${svg}<b>${n}</b><small>${d}</small>`, 'pf')).join('')}<span class="der">${INSTITUCION.map(([n, r]) => fuera(FUSK_WEB + r, n)).join('')}</span>`;

/* ---------- el mismo país en las otras plataformas ---------- */
function enElEcosistema(iso) {
  return `<div class="chips">${fuera(siwaPais(iso), 'Situación en SIWA ↗', 'chip')}${CUENCA.includes(iso) ? fuera(YSYRY, 'La hidrovía en Ysyry ↗', 'chip') : ''}<button type="button" class="chip" data-copiar="${FEMONOE}#pais-${iso}">Copiar el enlace a esta ficha</button></div>`;
}
const E_SIWA = [SIWA, ISO_SIWA, 'SIWA · Reporte de situación', 'Cómo está hoy cada país de la región'];
const E_FLUJOS = [SIWA + 'flujos.html', ISO_SIWA, 'SIWA · Corredores de flujos', 'Los flujos ilícitos de toda la región'];
const E_YSY = [YSYRY, ISO_YSY, 'Ysyry · Hidrovía', 'La cuenca del Paraguay-Paraná y sus fronteras'];
const E_ANALISIS = [FUSK_WEB + 'articulos/', '', 'Análisis de la región', 'Los informes que explican lo que acá se anuncia'];
const E_FORMACION = [FUSK_WEB + 'formacion/', '', 'Formación', 'Cómo se analiza inteligencia estratégica'];
const E_MIEMBRO = [FUSK_WEB + 'membresias/', '', 'Membresías', 'Las alertas son gratuitas; la membresía sostiene el trabajo'];
const SEGUIR = {inicio: [E_SIWA, E_YSY, E_ANALISIS], alertas: [E_SIWA, E_ANALISIS, E_FORMACION], zonas: [E_FLUJOS, E_YSY, E_ANALISIS], horizonte: [E_SIWA, E_ANALISIS, E_FORMACION], marcador: [E_FORMACION, E_ANALISIS, E_MIEMBRO], metodo: [E_FORMACION, E_MIEMBRO, E_ANALISIS], tiempo: [E_SIWA, E_ANALISIS, E_FORMACION]};
const tarjetaEco = ([href, svg, n, d]) => fuera(href, `<div class="carta eco-c">${svg}<h3>${n} ↗</h3><p>${d}.</p></div>`);
const seguir = r => `<section class="sec"><h2>Siga en el ecosistema</h2><div class="rej auto">${(SEGUIR[r] || []).map(tarjetaEco).join('')}</div></section>`;
const bloqueEco = () => `<section class="sec"><h2>El mismo país, en las tres plataformas</h2><p class="sub">SIWA dice cómo está; FEMÓNOE, qué puede pasar y hasta cuándo; Ysyry mira la hidrovía y sus fronteras.</p>
  <div class="rej paises">${CUENCA.map(iso => `<div class="carta"><h3 style="display:flex;gap:9px;align-items:center;margin-bottom:8px;font-size:16px">${bandera(iso)}${esc(P[iso].nombre)}</h3><p class="plazo" data-fem="${iso}"></p><div class="chips" style="margin-top:10px"><button type="button" class="chip" data-pais="${iso}">Ficha</button>${fuera(siwaPais(iso), 'SIWA ↗', 'chip')}${fuera(YSYRY, 'Ysyry ↗', 'chip')}</div></div>`).join('')}</div></section>`;
function pintarFemonoe() {
  $$('[data-fem]').forEach(e => { const l = porPais(e.dataset.fem), v = l.filter(a => vigentes().includes(a)).length, w = l.filter(a => a.vencida).length;
    e.textContent = v ? v + ' alerta vigente' : w ? w + ' alerta esperando veredicto' : 'Sin alertas en curso'; });
}

/* ---------- cabecera: contadores y lectura en vivo ---------- */
function contadores(vig, esp, ultimo, vivo) {
  // **DOS CEROS SEGUIDOS SON UNA PAGINA QUE PARECE APAGADA.** Sin alertas
  // abiertas esta franja -lo primero que se ve- decia "0 alertas vigentes, 0
  // esperan veredicto". Es cierto y es lo que hay que decir, pero asi leido no
  // distingue entre una casa que vigila y no encontro nada y una que no mira.
  // El cero se queda y se aclara que es de hoy; al lado va lo que si existe.
  const sinAbiertas = !vig && !esp;
  $('#c-vig').innerHTML = sinAbiertas
    ? `<b>0</b><span class="c-largo">alertas </span>abiertas hoy`
    : `<b>${vig}</b><span class="c-largo">alertas </span>vigentes`;
  $('#c-esp').innerHTML = sinAbiertas
    ? `<b>${S.marcador.de}</b><span class="c-largo">alertas </span>ya puntuadas`
    : `<b>${esp}</b>esperan veredicto`;
  $('#c-dia').innerHTML = `<span class="c-largo">Último día </span>evaluado <b>${corta(ultimo)}<span class="c-largo"> ${ultimo.slice(0, 4)}</span></b>`;
  const v = $('#c-vivo'); v.className = 'vivo' + (vivo ? '' : ' no');
  v.innerHTML = `<i></i>${vivo ? 'contadores leídos en vivo' : 'copia del ' + corta(S.generado)}`;
  $$('[data-cuenta=vig]').forEach(e => e.textContent = vig); $$('[data-cuenta=esp]').forEach(e => e.textContent = esp);
}
async function enVivo() {
  try {
    const d = await (await fetch(FEMONOE + 'alertas.json', {cache: 'no-store'})).json();
    if (![1, 2].includes(d.version) || !Array.isArray(d.alertas)) throw new Error('forma desconocida');
    contadores(d.vigentes_total, d.esperan_veredicto, S.ultimo, true);
    const nuevas = d.alertas.filter(a => !S.alertas.some(x => x.id === a.id));
    if (nuevas.length) $('#c-vivo').innerHTML = `<i></i>${nuevas.length} alerta nueva en el sitio publicado`;
  } catch (e) { /* queda la copia, ya rotulada */ }
}

/* ---------- menú, pie, tema ---------- */
function pintarMenu(r) {
  const actual = k => k === r ? 'aria-current="page"' : '';
  $('#menu').innerHTML = SECCIONES.map(([k, n]) => `<a href="#/${k}" ${actual(k)}>${n}</a>`).join('') + fuera(ARTICULOS, 'Análisis de la región ↗');
  $('#cajon').innerHTML = SECCIONES.map(([k, n]) => `<a href="#/${k}" ${actual(k)}>${n}</a>`).join('') + fuera(ARTICULOS, 'Análisis de la región ↗') + fuera(FUSK_WEB, 'Web de la Fundación ↗');
  $('#bajo').innerHTML = ['inicio', 'alertas', 'tiempo', 'marcador'].map(k => SECCIONES.find(s => s[0] === k)).map(([k, n, i]) => `<a href="#/${k}" ${actual(k)}>${ico(i)}${k === 'inicio' ? 'Estados' : n.replace('El horizonte', 'Horizonte').replace('Línea de tiempo', 'Tiempo')}</a>`).join('') + `<button type="button" id="mas">${ico('menu')}Más</button>`;
  $('#mas').onclick = abrirCajon;
}
const abrirCajon = () => { $('#cajon').classList.add('abierto'); $('#velo').classList.add('abierto'); };
function cerrarPaneles() { $('#cajon').classList.remove('abierto'); $('#velo').classList.remove('abierto'); $('#buscador').hidden = true; }
$('#pie').innerHTML = `<p><b>Equipo de Análisis · Fundación Sherman Kent.</b> Ninguna alerta se publica sin el dictamen del décimo hombre al lado ni sin la curaduría de la dirección. El naranja señala una sola cosa: alerta vencida sin evidencia suficiente para calificar.</p>
  <p><b>Sobre el mapa.</b> Las Islas Malvinas se dibujan como parte de la Argentina: la Fundación tiene sede en la Argentina y sigue la posición argentina. Natural Earth —la fuente de todos estos contornos— clasifica al archipiélago como territorio en disputa administrado por el Reino Unido, y las Naciones Unidas lo tienen inscripto como territorio no autónomo con una disputa de soberanía pendiente de negociación entre ambos Estados. Ningún mapa es neutral en un territorio en disputa: dibujarlo de un lado, del otro u omitirlo son tres posiciones. Esta es la que toma este registro, y queda dicha.</p>
  <p><b>El resto del trabajo de la Fundación.</b> FEMÓNOE anuncia hechos con probabilidad y plazo; el análisis que los explica se publica aparte: ${fuera(ARTICULOS, 'los informes sobre América Latina y el Caribe')}. Quien quiera sostener este trabajo puede hacerse ${fuera(FUSK_WEB + 'membresias/', 'socio de la Fundación')} — <b>las alertas y los datos de esta plataforma son libres y gratuitos, hoy y siempre</b>, y eso no depende de ninguna membresía.</p>
  <p>Programa libre bajo ${fuera('https://github.com/fundacion-sherman-kent/femonoe', 'AGPL-3.0')}. Copia de prueba del rediseño, con datos del ${fecha(S.generado)}: no está publicada.</p>`;
$$('[data-img]').forEach(i => i.src = S[i.dataset.img]);
$('#buscar-b').innerHTML = ico('buscar'); $('#abrir-menu').innerHTML = ico('menu');
$('#abrir-menu').onclick = abrirCajon;
$('#velo').onclick = cerrarPaneles;
$('#ficha .cerrar').onclick = () => cerrarFicha();
const tema = o => { document.documentElement.dataset.tema = o ? 'oscuro' : ''; $('#tema').textContent = o ? 'Fondo claro' : 'Fondo oscuro'; try { localStorage.setItem('fem-tema', o ? 'o' : 'c'); } catch (e) {} };
$('#tema').onclick = () => tema(document.documentElement.dataset.tema !== 'oscuro');
try { if (localStorage.getItem('fem-tema') === 'o') tema(true); } catch (e) {}

document.addEventListener('click', e => {
  const p = e.target.closest('[data-pais]');
  if (p) { abrirFicha(p.dataset.pais); return; }
  const c = e.target.closest('[data-copiar]');
  if (c) { navigator.clipboard && navigator.clipboard.writeText(c.dataset.copiar).then(() => c.textContent = 'Enlace copiado', () => c.textContent = c.dataset.copiar); return; }
  if (e.target.closest('.ficha a[href^="#/"]')) cerrarFicha(false);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { cerrarFicha(); cerrarPaneles(); $('#guia').classList.remove('abierto'); $('#guia-b').setAttribute('aria-expanded', 'false'); $('#ruta').classList.remove('abierto'); } });

/* ---------- buscador ---------- */
function resultados(q) {
  const n = norm(q).trim();
  if (n.length < 2) return [];
  const r = [];
  S.padron.filter(p => norm(p.nombre + ' ' + p.iso).includes(n)).forEach(p => r.push(`<button type="button" data-pais="${p.iso}">${bandera(p.iso)}<span><b>${esc(p.nombre)}</b> · ficha del Estado</span></button>`));
  S.alertas.filter(a => norm(a.hecho + ' ' + a.pais + ' ' + a.eje).includes(n)).forEach(a => r.push(`<a href="#/alerta/${a.id}">${bandera(a.iso)}<span><b>Alerta · ${esc(a.pais)}</b> — ${esc(a.hecho.slice(0, 110))}…</span></a>`));
  S.zonas.filter(z => norm(z.nombre).includes(n)).forEach(z => r.push(`<a href="#/zonas/${z.codigo}"><span><b>Zona</b> — ${esc(z.nombre)}</span></a>`));
  S.calendario.filter(e => norm(e.titulo).includes(n)).slice(0, 5).forEach(e => r.push(`<button type="button" data-pais="${e.iso}">${bandera(e.iso)}<span><b>${fecha(e.fecha)}</b> — ${esc(e.titulo)}</span></button>`));
  SECCIONES.filter(s => norm(s[1]).includes(n)).forEach(s => r.push(`<a href="#/${s[0]}"><span><b>Sección</b> — ${s[1]}</span></a>`));
  return r.slice(0, 20);
}
$('#buscar-b').onclick = () => { const b = $('#buscador'); b.hidden = !b.hidden; if (!b.hidden) $('#q').focus(); };
$('#q').oninput = () => { const v = $('#q').value, l = resultados(v); $('#q-res').innerHTML = l.join('') || (v.trim().length > 1 ? '<p class="sub" style="padding:10px">No encontré nada con esas palabras.</p>' : ''); };
$('#q-res').addEventListener('click', () => { $('#buscador').hidden = true; });

/* ---------- guía ---------- */
const VACIAS = new Set('que como cual cuales cuando donde quien para por con los las del una uno unos sobre esta este esto hay son fue ser mas muy sus'.split(' '));
function responder(q) {
  const n = norm(q).replace(/[^a-z0-9 ]/g, ' ');
  const p = S.padron.find(p => (' ' + n + ' ').includes(' ' + norm(p.nombre) + ' '));
  if (p) { const l = porPais(p.iso), v = l.filter(a => vigentes().includes(a)).length, w = l.filter(a => a.vencida).length, se = (S.senales[p.iso] || []).length;
    return [`${p.nombre}: ${v ? v + ' alerta vigente' : w ? w + ' alerta esperando veredicto' : 'sin alertas en curso'}${l.length ? ', ' + l.length + ' en total' : ''}${se ? '. Tiene señales sin juzgar de los últimos 14 días' : ''}.`, [['Abrir la ficha', () => abrirFicha(p.iso)], ['SIWA ↗', () => open(siwaPais(p.iso), '_blank', 'noopener')]]]; }
  if (/(hay|cuant).*alerta|alerta.*(hoy|vigente)/.test(n)) return [`Hoy hay ${vigentes().length} alertas vigentes y ${esperan().length} esperando veredicto (datos del ${fecha(S.generado)}).`, [['Ver las alertas', () => location.hash = '#/alertas']]];
  if (/veredicto|vencid/.test(n)) return ['Son las alertas cuyo plazo se cumplió y que la Oficina todavía no dictaminó.', [['Verlas', () => location.hash = '#/alertas/esperan']]];
  if (/acert|marcador|brier|acierto/.test(n)) return [`El marcador lleva ${S.marcador.de} alertas puntuadas; Brier ${nf(S.marcador.brier, 3)} (más bajo es mejor).`, [['Ver el marcador', () => location.hash = '#/marcador']]];
  if (/probab|escala|kent|probable/.test(n)) return ['La escala tiene siete palabras, desde “casi con certeza no” hasta “casi con certeza”. Cada una equivale a una cantidad de veces de cada diez.', [['Verla explicada', () => location.hash = '#/metodo']]];
  if (/fecha|eleccion|calendario|horizonte/.test(n)) return ['Las fechas institucionales de los próximos doce meses están en el horizonte.', [['Ir al horizonte', () => location.hash = '#/horizonte']]];
  if (/frontera|zona|triple|darien/.test(n)) return ['Hay diez zonas transfronterizas que se miden sumando sus Estados.', [['Ver las zonas', () => location.hash = '#/zonas']]];
  if (/siwa|ysyry|ecosistema|plataforma[s ]/.test(n) && !/femonoe/.test(n)) return ['La Fundación tiene tres plataformas: SIWA (situación), FEMÓNOE (alerta temprana) e Ysyry (hidrovía).', [['SIWA ↗', () => open(SIWA, '_blank', 'noopener')], ['Ysyry ↗', () => open(YSYRY, '_blank', 'noopener')]]];
  const t = n.split(' ').filter(w => w.length > 2 && !VACIAS.has(w));
  const mejor = S.faq.map(f => [t.filter(w => (' ' + norm(f.q) + ' ').includes(' ' + w)).length, f]).sort((a, b) => b[0] - a[0])[0];
  if (mejor && mejor[0] > 0) return [mejor[1].r, []];
  return ['No tengo una respuesta escrita para eso. Pruebe con el nombre de un país o use el buscador.', [['Buscar', () => { $('#buscar-b').click(); $('#q').value = q; $('#q').oninput(); }]]];
}
function decir(txt, acciones = [], yo = false) {
  const m = document.createElement('div'); m.className = 'msg' + (yo ? ' yo' : ''); m.textContent = txt;
  if (acciones.length) { const c = document.createElement('div'); c.className = 'chips'; acciones.forEach(([n, f]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = n; b.onclick = () => { if (movil()) { $('#guia').classList.remove('abierto'); } f(); }; c.appendChild(b); }); m.appendChild(c); }
  $('#hilo').appendChild(m); $('#hilo').scrollTop = 9e9;
}
$('#guia-b').innerHTML = `${ico('guia')}<span>¿Busca algo?</span>`;
$('#guia-b').setAttribute('aria-label', 'Abrir la guía de navegación');
$('#guia-b').onclick = () => {
  const a = !$('#guia').classList.contains('abierto'); $('#guia').classList.toggle('abierto', a); $('#guia-b').setAttribute('aria-expanded', a);
  if (a && !$('#hilo').children.length) decir('Puedo llevarlo a un país, una alerta o una sección, y explicarle cómo se lee.', [
    ['¿Hay alertas hoy?', () => preguntar('¿Hay alertas hoy?')], ['¿Qué es FEMÓNOE?', () => preguntar('¿Qué es FEMÓNOE?')], ['¿Cómo leo la escala?', () => preguntar('¿Cómo leo la escala de probabilidad?')], ['Hacer un recorrido', recorrido]]);
  if (a && !movil()) $('#guia-q').focus();
};
$('#guia-x').onclick = () => { $('#guia').classList.remove('abierto'); $('#guia-b').setAttribute('aria-expanded', 'false'); };
function preguntar(q) { decir(q, [], true); const [r, a] = responder(q); decir(r, a); }
$('#guia-f').onsubmit = e => { e.preventDefault(); const q = $('#guia-q').value.trim(); if (!q) return; $('#guia-q').value = ''; preguntar(q); };

/* ---------- recorrido guiado ---------- */
const PASOS = [
  ['inicio', '.sn-pasos', 'La señal', 'Cinco pasos: del registro diario a las alertas y su resultado. Cada punto es algo real y se puede tocar.'],
  ['inicio', '#s-mapa', 'El mapa', 'Cada país se puede tocar. Se ve en relieve o plano; en el plano se cambian las capas: alertas, tendencias, fechas o zonas.'],
  ['inicio', '#s-mosaico', 'Los 33 Estados', 'Cada tarjeta muestra los últimos 90 días de los tres ejes. Se filtra por región o por nombre.'],
  ['alertas', '#vista .alerta', 'Las alertas', 'Qué se anuncia, con qué probabilidad, hasta cuándo, y qué le objeta el décimo hombre.'],
  ['horizonte', '#h-man', 'El horizonte', 'Cómo viene cada eje y qué fechas se acercan. No es un pronóstico.'],
  ['marcador', '#vista .sec', 'El marcador', 'Cuánto acertó la Oficina. Se publica también cuando no conviene.']
];
function recorrido() {
  $('#guia').classList.remove('abierto'); $('#guia-b').setAttribute('aria-expanded', 'false');
  let i = 0;
  const paso = () => {
    const [v, sel, t, d] = PASOS[i];
    if (location.hash !== '#/' + v) history.replaceState(null, '', '#/' + v);
    dibujar(v);
    $('#ruta').innerHTML = `<b>${i + 1} de ${PASOS.length} · ${t}</b><p>${d}</p><div class="acciones"><button type="button" class="btn" id="r-sig">${i === PASOS.length - 1 ? 'Terminar' : 'Siguiente'}</button><button type="button" class="btn linea" id="r-fin">Salir</button></div>`;
    $('#ruta').classList.add('abierto');
    requestAnimationFrame(() => { const e = $(sel); if (e) { e.scrollIntoView({behavior: quieto ? 'auto' : 'smooth', block: 'center'}); e.classList.add('resaltado'); setTimeout(() => e.classList.remove('resaltado'), 3300); } });
    $('#r-sig').onclick = () => { if (++i >= PASOS.length) $('#ruta').classList.remove('abierto'); else paso(); };
    $('#r-fin').onclick = () => $('#ruta').classList.remove('abierto');
  };
  paso();
}

addEventListener('scroll', () => $('#guia-b').classList.toggle('compacta', scrollY > 260), {passive: true});
contadores(vigentes().length, esperan().length, S.ultimo, false);
addEventListener('hashchange', navegar);
navegar();
enVivo();
