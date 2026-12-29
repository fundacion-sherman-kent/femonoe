/* Portada en tres dimensiones de FEMÓNOE: alertas, noventa días de registro, los países y el calendario. */
let TRAMA_F = null;
function escenaFemonoe() {
  const hero = document.querySelector('.hero'), caja = hero && hero.querySelector('.mapa-caja'); if (!caja) return;
  const sec = document.createElement('div'); sec.className = 'e3';
  sec.innerHTML = '<div class="e-barra"></div><div class="e-lienzo"><canvas role="img" aria-label="Gráficos de la región en tres dimensiones. Arrastre para girar; toque un país."></canvas><div class="e-rot" aria-hidden="true"></div><div class="e-tip" hidden></div><p class="e-pie" aria-live="polite"></p></div>';
  if (!TRAMA_F) TRAMA_F = tramar(GEO3, .46, 14);
  const n = TRAMA_F.puntos.length * 3, cv = sec.querySelector('canvas'), M = Motor3D(cv, n);
  if (!M) return;                                   /* sin tres dimensiones queda el mapa plano */
  caja.hidden = true; caja.after(sec);
  if (!document.getElementById('est3')) document.head.insertAdjacentHTML('beforeend', `<style id="est3">${ESTILO_ESCENA}</style>`);
  const lienzo = sec.querySelector('.e-lienzo'), tipx = sec.querySelector('.e-tip'), pie = sec.querySelector('.e-pie'), rot = Rotulos(sec.querySelector('.e-rot'), M);
  const [bx0, by0, bx1, by1] = TRAMA_F.caja, CX = (bx0+bx1)/2, CY = (by0+by1)/2, ANCHO = bx1-bx0, ALTO = by1-by0;
  const vivas = new Set(vigentes().map(a => a.iso)), espera = new Set(esperan().map(a => a.iso)), senal = new Set(Object.keys(S.senales));
  const angosto3 = () => cv.clientWidth < 560;
  const oscuro = () => document.documentElement.dataset.tema === 'oscuro';
  const pon = (o, x, y, z, c, s) => { o[0]=x; o[1]=y; o[2]=z; o[3]=c[0]; o[4]=c[1]; o[5]=c[2]; o[6]=c[3]; o[7]=s; };
  const fuera = (i, o) => pon(o, (i%101 - 50)*1.2, (i%89 - 44)*1.2, -30, rgba(FUSK.gris, 0), 0);
  const nombre = iso => (P[iso] || {}).nombre || iso;
  const conSerie = eje => S.padron.filter(p => S.series[p.iso] && S.series[p.iso][eje]);
  let escenaA = '', eje = 'Seg', filas = [];

  const FORMA = {
    alertas() {
      const alto = iso => vivas.has(iso) ? 13 : espera.has(iso) ? 8 : senal.has(iso) ? 3 : 0;
      M.poner((i,o) => { const q = TRAMA_F.puntos[Math.floor(i/3)], k = i % 3, iso = q[2], h = alto(iso);
        if (!h) return pon(o, q[0], q[1], 0, rgba(FUSK.gris, .55), k ? 0 : .42);
        if (!k) return pon(o, q[0], q[1], 0, rgba(FUSK.gris, .25), .4);
        const c = FUSK.violeta;
        pon(o, q[0], q[1], h - (2-k)*.6, rgba(c, k === 2 ? 1 : .55), .44); }, 1700, 2.4);
      M.camara({cx:CX, cy:CY, cz:3, ancho:ANCHO*(angosto3() ? .98 : 1.1), alto:ALTO*.86, pitch:.86, yaw:-.22, ox:0, oy:0});
      M.vivo = .14; M.vaiven = .2;
      rot.poner([...new Set([...vivas, ...espera])].filter(i => TRAMA_F.info[i]).map(i => ({t: nombre(i), x: TRAMA_F.info[i].centro[0], y: TRAMA_F.info[i].centro[1], z: alto(i) + 2.4})));
      pie.textContent = `Columna alta: alerta vigente (${vivas.size}). Media: espera veredicto (${espera.size}). Baja: señal sin juzgar.`;
    },
    registro() {
      const claves = [['Gob','Gobernabilidad',FUSK.violeta], ['Seg','Seguridad',FUSK.claro], ['Info','Información',FUSK.plata]].filter(c => S.regional[c[0]] && S.regional[c[0]].some(Boolean));
      const dias = 90, porEje = Math.floor(n/claves.length), porDia = Math.floor(porEje/dias), W = 64, paso = W/dias, sepY = angosto3() ? 17 : 13, H = 20;
      M.poner((i,o) => { const e = Math.floor(i/porEje), j = i % porEje, d = Math.floor(j/porDia), r = j % porDia;
        if (e >= claves.length || d >= dias) return fuera(i,o);
        const v = S.regional[claves[e][0]], max = Math.max(...v) || 1, val = v[v.length - dias + d] || 0, h = Math.max(.15, val/max*H);
        const capas = Math.floor(porDia/4), c = r % 4, z = Math.floor(r/4)/capas*h;
        pon(o, -W/2 + d*paso + (c%2)*paso*.42, (1-e)*sepY + Math.floor(c/2)*paso*.42, z, rgba(claves[e][2], .45 + .55*(z/h)), paso*.46); }, 1900, 2.6);
      M.camara({cx:0, cy:0, cz:5, ancho:W*(angosto3() ? 1.2 : 1.38), alto:44, pitch:1.05, yaw:-.42, ox:0, oy:0});
      M.vivo = .03; M.vaiven = .1;
      rot.poner(claves.map(([k,nom], e) => ({t: nom, x: -W/2, y: (1-e)*sepY, z: H*1.08, cl: 'der'})).concat([{t: 'hace 90 días', x: -W/2 + 4, y: -sepY - 4, cl: 'chico'}, {t: 'hoy', x: W/2 - 1, y: -sepY - 4, cl: 'chico'}]));
      pie.textContent = 'Lo que registró la región en 90 días. Cada eje a su propia escala.';
    },
    paises() {
      filas = conSerie(eje).map(p => ({p, v: S.series[p.iso][eje].v})).sort((a,b) => b.v.slice(-30).reduce((s,x) => s+x, 0) - a.v.slice(-30).reduce((s,x) => s+x, 0));
      const dias = 90, W = 58, paso = W/dias, sepY = 3.3, porFila = Math.floor(n/filas.length), porDia = Math.max(1, Math.floor(porFila/dias)), H = 11;
      M.poner((i,o) => { const f = Math.floor(i/porFila), j = i % porFila, d = Math.floor(j/porDia), r = j % porDia;
        if (f >= filas.length || d >= dias) return fuera(i,o);
        const s = filas[f].v, max = Math.max(1, ...s), val = s[s.length - dias + d] || 0, h = val/max*H, iso = filas[f].p.iso;
        const z = porDia > 1 ? h*r/(porDia-1) : h, cima = r === porDia-1;
        const c = cima && !vivas.has(iso) ? FUSK.claro : FUSK.violeta;
        pon(o, -W/2 + d*paso, (filas.length/2 - f)*sepY, z, rgba(c, cima ? 1 : (oscuro() ? .1 : .22)), cima ? paso*1.05 : paso*.34); }, 2000, 3);
      M.camara({cx:0, cy:0, cz:3, ancho:W*(angosto3() ? 1.12 : 1.2), alto:filas.length*sepY*.66, pitch:1.16, yaw:-.2, ox:0, oy:0});
      M.vivo = .02; M.vaiven = .08;
      rot.poner(filas.map((f,k) => ({t: f.p.iso, x: -W/2 - 1.6, y: (filas.length/2 - k)*sepY, cl: 'chico'})));
      pie.textContent = `${eje === 'Seg' ? 'Hechos de violencia' : 'Hechos de protesta'} registrados, país por país, 90 días. Cada país a su escala: muestra la forma, no compara tamaños.`;
    },
    fechas() {
      const meses = []; const fs = S.calendario.slice().sort((a,b) => a.fecha.localeCompare(b.fecha));
      fs.forEach(f => { const m = f.fecha.slice(0,7); if (!meses.includes(m)) meses.push(m); });
      const cols = angosto3() ? 3 : 6, sep = 14, pos = fs.map((f,k) => { const m = meses.indexOf(f.fecha.slice(0,7)), en = fs.slice(0,k).filter(g => g.fecha.slice(0,7) === f.fecha.slice(0,7)).length;
        return {f, x: (m%cols - (cols-1)/2)*sep + (en%3 - 1)*3.6, y: ((Math.ceil(meses.length/cols)-1)/2 - Math.floor(m/cols))*sep + 3 - Math.floor(en/3)*3.6, m}; });
      const por_ = Math.floor(n/fs.length);
      M.poner((i,o) => { const k = Math.floor(i/por_), j = i % por_; if (k >= pos.length) return fuera(i,o);
        const q = pos[k], y = 1 - 2*(j+.5)/por_, r = Math.sqrt(1-y*y), a = j*2.39996, R = 1.45;
        pon(o, q.x + Math.cos(a)*r*R, q.y + y*R, Math.sin(a)*r*R + 1.5, rgba(q.f.ok ? FUSK.claro : FUSK.gris, .9), .3); }, 1900, 3.2);
      M.camara({cx:0, cy:0, cz:0, ancho:cols*sep*1.05, alto:Math.ceil(meses.length/cols)*sep*1.08, pitch:.25, yaw:0, ox:0, oy:0});
      M.vivo = .25; M.vaiven = .14;
      rot.poner(meses.map((m,k) => ({t: MESL[+m.slice(5)-1] + ' ' + m.slice(0,4), x: (k%cols - (cols-1)/2)*sep, y: ((Math.ceil(meses.length/cols)-1)/2 - Math.floor(k/cols))*sep + 6.6})).concat(pos.map(q => ({t: q.f.iso, x: q.x, y: q.y - 1.9, z: 1.5, cl: 'chico'}))));
      pie.textContent = `${fs.length} fechas institucionales. Violeta: cotejada. Gris: sin cotejar.`;
    }
  };
  const G = Guion(sec.querySelector('.e-barra'), [['alertas','Las alertas',6500], ['registro','90 días',7000], ['paises','Los países',7500], ['fechas','El calendario',6500]], k => { escenaA = k; tipx.hidden = true; M.dyaw = 0; M.dpitch = 0; tono(!oscuro()); FORMA[k](); }, {quieto});
  const cual = (px, py) => {
    if (escenaA !== 'alertas') return null;
    for (const h of [13, 8, 3, 0]) { const [x,y] = M.suelo(px, py, h); for (const p of GEO3) { const de = vivas.has(p.i) ? 13 : espera.has(p.i) ? 8 : senal.has(p.i) ? 3 : 0; if (de === h && dentroDe(x, y, TRAMA_F.info[p.i].an)) return p.i; } }
    return null;
  };
  M.manos(lienzo, {
    mover: (x,y,e) => { if (e.pointerType !== 'mouse') return; const i = cual(x,y); if (!i || !P[i]) { tipx.hidden = true; cv.style.cursor = 'grab'; return; } cv.style.cursor = 'pointer'; tipx.hidden = false; tipx.textContent = resumenPais(i, 'sit'); tipx.style.left = Math.min(x+14, lienzo.clientWidth-220) + 'px'; tipx.style.top = (y+14) + 'px'; },
    salir: () => tipx.hidden = true,
    tocar: (x,y) => { const [wx,wy] = M.suelo(x,y); M.tocar(wx,wy); const i = cual(x,y); if (i && P[i]) { tipx.hidden = true; abrirFicha(i); } }
  });
  M.medir();
  M.sembrar((i,o) => { const a = i*2.39996, r = 20 + (i%613)/8; pon(o, CX + Math.cos(a)*r, CY + Math.sin(a)*r, (i%311)/6 - 20, rgba(FUSK.violeta, 0), .3); });
  M.camara({cx:CX, cy:CY, cz:0, ancho:ANCHO*1.2, alto:ALTO*1.1, pitch:0, yaw:0, ox:0, oy:0}, true);
  let listo = false, ancho = 0, eraOscuro = oscuro();
  M.correr(t => { if (!listo) { listo = true; M.t = t; ancho = cv.clientWidth; G.poner('alertas'); } if (Math.abs(cv.clientWidth - ancho) > 40 || eraOscuro !== oscuro()) { ancho = cv.clientWidth; eraOscuro = oscuro(); G.poner(escenaA); } G.tic(t); rot.tic(); });
  sec.motor = M; sec.escena = k => G.poner(k, true); sec.classList.add('escena');
}
VISTAS.inicio = [vistaInicio, () => { armarInicio(); escenaFemonoe(); }];
