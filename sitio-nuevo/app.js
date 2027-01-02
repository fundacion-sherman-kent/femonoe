/* Base: datos, utilidades, mapa, series y ficha del Estado. */
const S = JSON.parse(document.getElementById('datos').textContent);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const norm = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const nf = (v, d = 0) => v == null ? 's/d' : (+v).toLocaleString('es-AR', {minimumFractionDigits: d, maximumFractionDigits: d});
const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const MESL = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const fecha = s => s ? `${+s.slice(8, 10)} ${MES[+s.slice(5, 7) - 1]} ${s.slice(0, 4)}` : 's/d';
const corta = s => s ? `${+s.slice(8, 10)} ${MES[+s.slice(5, 7) - 1]}` : 's/d';
const dia = s => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 864e5;
const isoDe = n => new Date(n * 864e5).toISOString().slice(0, 10);
const HOY = dia(S.generado);
const movil = () => matchMedia('(max-width:760px)').matches;
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;

const P = Object.fromEntries(S.padron.map(p => [p.iso, p]));
const EJES = [['Gob', 'gobernabilidad', 'hechos de protesta registrados'], ['Seg', 'seguridad', 'hechos de violencia registrados'], ['Info', 'entorno informativo', 'bloqueos de sitios medidos']];
const SIGLA = {gobernabilidad: 'Gob', seguridad: 'Seg', 'entorno informativo': 'Info'};
const porPais = iso => S.alertas.filter(a => a.iso === iso);
const vigentes = () => S.alertas.filter(a => ['publicada', 'curada'].includes(a.estado) && !a.vencida);
const esperan = () => S.alertas.filter(a => a.vencida);
const resueltas = () => S.alertas.filter(a => a.estado === 'vencida');

// **LA COMPARACION CONTRA LA REFERENCIA SE CALCULA; NUNCA SE ESCRIBE A MANO.**
// El 29/12/2026 tres frases de esta pagina afirmaban "hoy es peor que la
// referencia" con el numero al lado diciendo lo contrario: Brier 0,159 contra
// una base de 0,204, que en Brier -donde mas bajo es mejor- es MEJOR. Se
// habian escrito cuando los numeros eran otros y quedaron congeladas. Una
// afirmacion escrita a mano sobre un dato que se mueve envejece sin avisar.
//
// El motor del sitio viejo ya lo resolvia, y ademas traia un resguardo que
// aca no existia: `comparable`. La frecuencia base se calcula SOBRE LA MISMA
// MUESTRA que se puntua, de modo que mientras las alertas puntuadas caigan
// todas del mismo lado la referencia no es un rival: es el mismo dato
// mirandose al espejo. El 9/10/2026 eso hizo imprimir "peor que la frecuencia
// base", aritmeticamente cierto y falso como afirmacion.
//
// `vale:false` NO esconde el numero -esconderlo seria mentir por omision, que
// es justo lo que este marcador no hace-: lo publica sin veredicto al lado.
function brierContra() {
  const m = S.marcador;
  if (!m || m.brier == null || m.brier_base == null) return null;
  if (!m.comparable) {
    const falta = m.ocurrieron ? 'uno cuyo hecho no ocurra' : 'uno cuyo hecho ocurra';
    return {vale: false, rel: '', frase: 'todavía sin comparar contra la referencia: '
            + 'las alertas puntuadas cayeron todas del mismo lado y falta ' + falta};
  }
  const d = m.brier - m.brier_base;
  const rel = Math.abs(d) < 1e-9 ? 'igual que' : d < 0 ? 'mejor que' : 'peor que';
  return {vale: true, rel, frase: 'hoy es ' + rel + ' la referencia'};
}
const brierFrase = () => (brierContra() || {}).frase || 'sin comparación posible';
const bandera = (iso, cls = '') => `<img class="bandera ${cls}" src="${S.banderas[iso] || ''}" alt="">`;

const ICO = {
  buscar: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5', menu: 'M4 7h16M4 12h16M4 17h16', inicio: 'M3 11 12 3l9 8M5 10v11h14V10',
  alerta: 'M12 4 2 20h20zM12 10v4M12 17v.5', horizonte: 'M3 20h18M5 20 10 9l4 6 6-11M17 4h3v3', marcador: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-5a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  zonas: 'M6 8a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zm12 0a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM12 21a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM8 7l3 9M16 7l-3 9M8.500 5.500h7',
  guia: 'M4 5h16v11H9l-5 4zM8 9h8M8 12h5'
};
const ico = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICO[n]}"/></svg>`;

/* ---------- series ---------- */
function trazoSvg(v, med) {
  const max = Math.max(1, ...v, med || 0), n = v.length;
  const pts = v.map((x, i) => `${(i / Math.max(1, n - 1) * 100).toFixed(2)},${(100 - x / max * 96 - 2).toFixed(2)}`).join(' ');
  return `<svg class="sline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polygon class="area" points="0,100 ${pts} 100,100"/>${med != null ? `<line class="med" x1="0" x2="100" y1="${100 - med / max * 96 - 2}" y2="${100 - med / max * 96 - 2}"/>` : ''}<polyline class="trazo" points="${pts}"/></svg>`;
}
const CH = [];                       // series con cursor
function grafico(v, med, unidad) {
  const i = CH.push({v, med, unidad}) - 1, max = Math.max(1, ...v);
  return `<div class="chart" data-ch="${i}" role="img" aria-label="${esc(unidad)}: ${v.length} días, máximo ${nf(Math.max(...v), max % 1 ? 1 : 0)}${med != null ? ', mediana ' + nf(med, med % 1 ? 1 : 0) : ''}">
    <span class="ey a">${nf(max, max % 1 ? 1 : 0)}</span><span class="ey b">0</span>${trazoSvg(v, med)}<i class="cursor"></i><i class="pto"></i></div>
    <div class="ex"><span>${corta(isoDe(HOY - v.length + 1))}</span><span>${med != null ? 'punteada: mediana ' + nf(med, med % 1 ? 1 : 0) : ''}</span><span>${corta(S.generado)}</span></div>`;
}

/* ---------- globo de ayuda ---------- */
function tip(e, t) { const d = $('#tip'); if (!t) { d.style.opacity = 0; return; } d.textContent = t; d.style.opacity = 1; d.style.left = Math.max(6, Math.min(e.clientX + 14, innerWidth - d.offsetWidth - 8)) + 'px'; d.style.top = Math.max(6, e.clientY - d.offsetHeight - 14) + 'px'; }
document.addEventListener('pointermove', e => {
  const c = e.target.closest && e.target.closest('.chart');
  $$('.chart .cursor,.chart .pto').forEach(x => { if (!c || x.parentNode !== c) x.style.opacity = 0; });
  if (c) {
    const s = CH[+c.dataset.ch], r = c.getBoundingClientRect(), n = s.v.length;
    const i = Math.max(0, Math.min(n - 1, Math.round((e.clientX - r.left) / r.width * (n - 1)))), max = Math.max(1, ...s.v, s.med || 0);
    const cur = $('.cursor', c), pto = $('.pto', c);
    cur.style.left = pto.style.left = i / (n - 1) * 100 + '%'; pto.style.top = (100 - s.v[i] / max * 96 - 2) + '%'; cur.style.opacity = .35; pto.style.opacity = 1;
    tip(e, `${fecha(isoDe(HOY - n + 1 + i))}\n${nf(s.v[i], s.v[i] % 1 ? 1 : 0)} · ${s.unidad}`); return;
  }
  const t = e.target.closest && e.target.closest('[data-tip]');
  tip(e, t ? t.dataset.tip : '');
});

/* ---------- mapa ---------- */
const M = S.mapa;
const enZona = {};
const CAPAS = [['sit', 'Alertas y señales'], ['Seg', 'Seguridad'], ['Gob', 'Gobernabilidad'], ['Info', 'Información'], ['cal', 'Fechas clave'], ['zonas', 'Zonas']];
const REGIONES = [['todo', 'Toda la región'], ['caribe', 'Caribe'], ['centro', 'México y Centroamérica'], ['sur', 'Sudamérica']];
const enRegion = (b, r) => r === 'caribe' ? /caribe/i.test(b) : r === 'centro' ? /m[eé]xico|centro/i.test(b) : !/caribe|m[eé]xico|centro/i.test(b);
const clase90 = l => !l || l.cambio == null ? 'nada' : l.lectura === 'en alza' ? 'alza' : l.lectura === 'en baja' ? 'baja' : 'estable';
/* SIN MEDICION NO ES CERO, Y NO ES LO MISMO QUE "SIN LECTURA".
   "Sin lectura" es un Estado medido cuya actividad no llega al minimo para
   comparar dos periodos: hay numeros, son pocos. "Sin medicion" es un Estado
   del que no existe UNA SOLA FILA en la ventana: nadie midio. Dibujar los dos
   igual -y peor, dibujar el segundo como un cero- afirma calma donde lo que
   hay es ausencia de instrumento. Al 28/12/2026 son ocho Estados caribenos en
   el eje de entorno informativo. */
const sinMedicion = (iso, sigla) => ((S.sin_medicion || {})[iso] || []).includes(sigla);
const VENTANA_SM = () => S.sin_medicion_dias || 90;
const TXT_SIN_MED = () => `No hay mediciones en los últimos ${VENTANA_SM()} días`;
const proximas = (iso, dias = 90) => S.calendario.filter(e => e.iso === iso && dia(e.fecha) - HOY <= dias && dia(e.fecha) >= HOY);

function estadoPais(iso, capa) {
  const a = porPais(iso);
  if (capa === 'sit' || capa === 'zonas') {
    if (capa === 'sit') {
      if (a.some(x => vigentes().includes(x))) return 'vig';
      if (a.some(x => x.vencida)) return 'esp';
      if (a.some(x => x.estado === 'vencida')) return 'res';
    }
    return '';
  }
  if (capa === 'cal') return proximas(iso).length ? 'marcado' : 'nada';
  if (sinMedicion(iso, capa)) return 'sinmed';
  return clase90((S.lecturas[iso] || {})[capa]);
}
function resumenPais(iso, capa) {
  const n = P[iso].nombre, a = porPais(iso), sen = (S.senales[iso] || []).length;
  if (capa === 'cal') { const f = proximas(iso); return `${n}\n${f.length ? f.length + (f.length === 1 ? ' fecha' : ' fechas') + ' en 90 días · próxima: ' + corta(f[0].fecha) : 'Sin fechas institucionales en 90 días'}`; }
  if (['Gob', 'Seg', 'Info'].includes(capa)) {
    if (sinMedicion(iso, capa)) return `${n}\n${TXT_SIN_MED()}`;
    const l = (S.lecturas[iso] || {})[capa];
    return `${n}\n${!l ? 'sin historia suficiente' : l.cambio == null ? l.lectura : l.lectura + ': mediana ' + nf(l.antes, l.antes % 1 ? 1 : 0) + ' → ' + nf(l.ahora, l.ahora % 1 ? 1 : 0)}`;
  }
  const v = a.filter(x => vigentes().includes(x)).length, e = a.filter(x => x.vencida).length, r = a.filter(x => x.estado === 'vencida').length;
  return `${n}\n${v ? v + ' alerta vigente' : e ? e + ' alerta esperando veredicto' : 'Sin alerta vigente'}${r ? ' · ' + r + ' resuelta' + (r > 1 ? 's' : '') : ''}${sen ? '\nSeñal sin juzgar en los últimos 14 días' : ''}`;
}
// El punto de cada zona se calcula: es el centro de los Estados que cruza, como dice la leyenda. Los datos no lo traen y el mapa
// escribía "undefined" en las coordenadas: no se veía ninguna de las zonas (auditoría del 2/1/2027).
S.zonas.forEach(z => {
  const c = z.estados.map(i => M.centros[i]).filter(Boolean);
  if (c.length) { z.x = c.reduce((a, p) => a + p[0], 0) / c.length; z.y = c.reduce((a, p) => a + p[1], 0) / c.length; }
});
function mapa(caja, {capa = 'sit', region = 'todo', zona = null, alElegir} = {}) {
  caja.innerHTML = `<svg class="mapa" viewBox="0 0 ${M.w} ${M.h}" role="group" aria-label="Mapa de los 33 Estados de América Latina y el Caribe"><defs><pattern id="rayado-sm" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path class="ray" d="M0 0V6"/></pattern></defs><g class="tierra">${M.paises.map(p => `<path class="p" data-iso="${p.iso}" tabindex="0" role="button" d="${p.d}"/>`).join('')}</g><g class="puntos">${M.paises.filter(p => p.chico).map(p => `<circle class="punto" data-iso="${p.iso}" cx="${M.centros[p.iso][0]}" cy="${M.centros[p.iso][1]}" r="7"/>`).join('')}</g><g class="arriba"></g></svg>`;
  const svg = $('svg', caja), arriba = $('.arriba', svg);
  let vb = [0, 0, M.w, M.h], esc_ = 1, anim;
  const escala = () => { const r = svg.getBoundingClientRect(); esc_ = Math.min(r.width / vb[2], r.height / vb[3]) || .5; svg.style.setProperty('--t', (11.5 / esc_) + 'px'); svg.style.setProperty('--tb', (3 / esc_) + 'px'); };
  function pintar() {
    escala();
    $$('[data-iso]', svg).forEach(e => { const iso = e.dataset.iso; if (!P[iso]) return; const c = estadoPais(iso, capa), base = e.tagName === 'circle' ? 'punto' : 'p'; e.setAttribute('class', `${base} ${c}${zona && zona.estados.includes(iso) ? ' marcado' : ''}`); e.setAttribute('aria-label', resumenPais(iso, capa).replace(/\n/g, '. ')); if (e.tagName === 'circle') e.setAttribute('r', Math.max(3, 4.2 / esc_)); });
    let h = '';
    const k = 1 / esc_, en = i => M.centros[i];
    const onda = (i, gris, r) => `<g><circle class="onda ${gris ? 'gris' : ''}" style="animation-delay:${(i.charCodeAt(0) + i.charCodeAt(2)) % 17 / 5}s" cx="${en(i)[0]}" cy="${en(i)[1]}" r="${r * k}"/><circle class="nucleo ${gris ? 'gris' : ''}" cx="${en(i)[0]}" cy="${en(i)[1]}" r="${r * k * .38}"/></g>`;
    const rotulo = (i, t, dy = -10) => `<text x="${en(i)[0]}" y="${en(i)[1] + dy * k}">${esc(t)}</text>`;
    if (capa === 'sit') {
      const vivas = [...new Set(vigentes().map(a => a.iso))], espera = [...new Set(esperan().map(a => a.iso))];
      h += Object.keys(S.senales).filter(i => en(i) && !vivas.includes(i) && !espera.includes(i)).map(i => onda(i, true, 7)).join('');
      h += [...vivas, ...espera].filter(en).map(i => onda(i, false, 11) + rotulo(i, P[i].nombre, -15)).join('');
    } else if (capa === 'cal') {
      h += S.padron.map(p => [p.iso, proximas(p.iso).length]).filter(x => x[1] && en(x[0])).map(([i, n]) => `<circle class="globo" cx="${en(i)[0]}" cy="${en(i)[1]}" r="${9 * k}"/><text x="${en(i)[0]}" y="${en(i)[1] + 4 * k}">${n}</text>`).join('');
    } else if (capa === 'zonas') {
      h += S.zonas.map((z, n) => z.estados.filter(en).map(i => `<line class="lazo" x1="${z.x}" y1="${z.y}" x2="${en(i)[0]}" y2="${en(i)[1]}"/>`).join('')).join('');
      h += S.zonas.map((z, n) => `<circle class="nodo" data-zona="${n}" data-tip="${esc(z.nombre + '\n' + z.estados.map(i => P[i].nombre).join(' · '))}" cx="${z.x}" cy="${z.y}" r="${(zona === z ? 9 : 6) * k}"/>${zona === z ? `<text x="${z.x}" y="${z.y - 14 * k}">${esc(z.nombre)}</text>` : ''}`).join('');
    } else {
      h += S.padron.filter(p => en(p.iso) && !['nada', 'sinmed'].includes(estadoPais(p.iso, capa))).map(p => { const c = estadoPais(p.iso, capa); return rotulo(p.iso, (c === 'alza' ? '▲ ' : c === 'baja' ? '▼ ' : '= ') + p.iso, 4); }).join('');
    }
    arriba.innerHTML = h;
  }
  function destino(r) {
    if (r === 'todo') return [0, 0, M.w, M.h];
    let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
    $$('path[data-iso]', svg).filter(e => P[e.dataset.iso] && enRegion(P[e.dataset.iso].bloque, r)).forEach(e => { const x = e.getBBox(); a = Math.min(a, x.x); b = Math.min(b, x.y); c = Math.max(c, x.x + x.width); d = Math.max(d, x.y + x.height); });
    const m = 24; return isFinite(a) ? [a - m, b - m, c - a + 2 * m, d - b + 2 * m] : [0, 0, M.w, M.h];
  }
  function irA(r, ya) {
    const fin = destino(r), ini = vb.slice(), t0 = performance.now();
    cancelAnimationFrame(anim);
    const paso = t => { const q = ya || quieto ? 1 : Math.min(1, (t - t0) / 650), e = 1 - Math.pow(1 - q, 3); vb = ini.map((v, i) => v + (fin[i] - v) * e); svg.setAttribute('viewBox', vb.join(' ')); if (q < 1) anim = requestAnimationFrame(paso); else pintar(); };
    paso(t0);
  }
  const elegir = e => { const z = e.target.closest('[data-zona]'); if (z) { alElegir && alElegir({zona: S.zonas[+z.dataset.zona]}); return; } const c = e.target.closest('[data-iso]'); if (c && P[c.dataset.iso]) alElegir && alElegir({iso: c.dataset.iso}); };
  svg.addEventListener('click', elegir);
  svg.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(e); } });
  svg.addEventListener('pointermove', e => { const c = e.target.closest('path[data-iso],circle[data-iso]'); if (c && P[c.dataset.iso]) c.dataset.tip = resumenPais(c.dataset.iso, capa); });
  pintar(); irA(region, true);
  new ResizeObserver(pintar).observe(caja);
  return {capa: c => { capa = c; pintar(); }, region: r => irA(r), zona: z => { zona = z; pintar(); }, pintar};
}

/* ---------- ficha del Estado ---------- */
let volver = null;
function estadoBadge(a) {
  if (a.estado === 'vencida') return a.resultado === 'ocurrio' ? '<span class="est si">✓ Ocurrió</span>' : a.resultado === 'no_ocurrio' ? '<span class="est no">✕ No ocurrió</span>' : '<span class="est nada">? Sin evidencia suficiente</span>';
  return a.vencida ? '<span class="est esp">⧖ Espera veredicto</span>' : '<span class="est vig">● Vigente</span>';
}
const cuentaPlazo = a => {
  if (!a.vence) return '';
  const d = dia(a.vence) - HOY;
  return d > 0 ? `vence en <b>${d} ${d === 1 ? 'día' : 'días'}</b> (${fecha(a.vence)})` : d === 0 ? '<b>vence hoy</b>' : `venció hace <b>${-d} ${d === -1 ? 'día' : 'días'}</b> (${fecha(a.vence)})`;
};
function lecturaTxt(l) {
  if (!l) return 'sin historia suficiente';
  if (l.cambio == null) return l.lectura;
  const s = v => (v >= 0 ? '+' : '') + nf(v * 100) + ' %';
  const c = clase90(l);
  return `<b class="${c}">${c === 'alza' ? '▲' : c === 'baja' ? '▼' : '='} ${l.lectura}</b> · ${s(l.cambio)} contra los 90 días previos${l.cambio_contra_largo != null ? ' · ' + s(l.cambio_contra_largo) + ' contra todo lo medido' : ''}`;
}
function abrirFicha(iso) {
  const p = P[iso]; if (!p) return;
  const al = porPais(iso), se = S.senales[iso] || [], fe = S.calendario.filter(e => e.iso === iso).slice(0, 4), series = S.series[iso] || {}, lec = S.lecturas[iso] || {};
  $('#f-cue').innerHTML = `<h2>${bandera(iso)}${esc(p.nombre)}</h2><p class="bloque">${esc(p.bloque)} · ${esc(iso)}</p>
    ${enElEcosistema(iso)}
    <h3>Cómo viene · últimos 90 días</h3>
    ${EJES.map(([s, n, u]) => series[s] ? `<div class="bloque-serie"><h4>${n[0].toUpperCase() + n.slice(1)} <span>${u}</span></h4><p class="plazo">${lecturaTxt(lec[s])}</p>${grafico(series[s].v, series[s].mediana, u)}</div>` : `<div class="bloque-serie sin-med"><h4>${n[0].toUpperCase() + n.slice(1)} <span>${sinMedicion(iso, s) ? 'sin medición' : 'sin registros en ' + VENTANA_SM() + ' días'}</span></h4><p class="sin-med-t" title="${TXT_SIN_MED()}">${sinMedicion(iso, s) ? TXT_SIN_MED() : 'La serie existe y no registró hechos en la ventana.'}</p></div>`).join('')}
    <h3>Alertas</h3>
    ${al.length ? al.map(a => `<a class="fila-a" href="#/alerta/${a.id}">${estadoBadge(a)} <b style="margin-left:6px">${esc(a.eje)}</b><span class="corto">${esc(a.hecho)}</span></a>`).join('') : '<p class="plazo">No se anunció ningún hecho sobre este Estado. No quiere decir que no pase nada: quiere decir que no hay una alerta.</p>'}
    ${se.length ? `<h3>Señales sin juzgar · 14 días</h3><p class="plazo" style="margin-bottom:8px">Una señal no es una alerta: es materia prima.</p>${se.slice(0, 5).map(x => `<div class="senal"><b>${fecha(x.fecha)} · ${esc(x.eje)}</b>${esc(x.detalle)}</div>`).join('')}` : ''}
    <h3>Próximas fechas</h3>
    ${fe.length ? fe.map(e => `<div class="senal"><b>${fecha(e.fecha)}</b>${esc(e.titulo)} <small>· ${e.ok ? 'fecha cotejada' : 'fecha sin cotejar'}</small></div>`).join('') : '<p class="plazo">Sin fechas cargadas.</p>'}`;
  if (!$('#ficha').classList.contains('abierto')) volver = document.activeElement;
  $('#ficha').classList.add('abierto'); $('#f-cue').scrollTop = 0; $('#ficha .cerrar').focus({preventScroll: true});
  history.replaceState(null, '', '#pais-' + iso);
}
function cerrarFicha(restaurar = true) {
  if (!$('#ficha').classList.contains('abierto')) return;
  $('#ficha').classList.remove('abierto');
  if (restaurar && location.hash.startsWith('#pais-')) history.replaceState(null, '', '#/' + (VISTA || 'inicio'));
  volver && volver.focus && volver.focus({preventScroll: true});
}
let VISTA = '';
