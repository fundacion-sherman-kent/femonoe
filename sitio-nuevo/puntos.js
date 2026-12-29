/* Motor de puntos de FEMÓNOE. Cada punto es algo real: un día de un país, una señal o una alerta.
   Lo usan la plataforma (vivo.js) y las piezas de redes (viva/femonoe), con los mismos datos y el mismo dibujo.
   El punto de una alerta es siempre igual: lleno si ocurrió, hueco si no, naranja si no hubo evidencia, punteado si espera. */
const FEM = (() => {
  const dia = s => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 864e5;
  const iso8 = n => new Date(n * 864e5).toISOString().slice(0, 10);
  const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const corta = n => { const s = typeof n === 'number' ? iso8(n) : n; return `${+s.slice(8, 10)} ${MES[+s.slice(5, 7) - 1]}`; };
  const miles = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const azar = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  const tope = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const suave = q => q < .5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2;
  const UNID = {Gob: 'hechos de protesta', Seg: 'hechos de violencia', Info: 'bloqueos de sitios'};
  const N = 90;

  function datos(S) {
    const HOY = dia(S.generado), nombre = Object.fromEntries(S.padron.map(p => [p.iso, p.nombre]));
    const dias = [];
    for (const iso in S.series) for (const eje in S.series[iso]) {
      const o = S.series[iso][eje], v = o.v.slice(-N), corre = N - v.length;
      v.forEach((x, i) => { if (x > 0) dias.push({iso, eje, d: i + corre, v: x, med: o.mediana || 0, r: x / Math.max(o.mediana || 0, 1), alto: x > (o.mediana || 0)}); });
    }
    dias.sort((a, b) => a.d - b.d || (a.eje < b.eje ? -1 : a.eje > b.eje ? 1 : 0) || a.v - b.v);
    const senales = Object.entries(S.senales).flatMap(([iso, l]) => l.map(x => ({iso, eje: x.eje, detalle: x.detalle, d: dia(x.fecha)}))).sort((a, b) => a.d - b.d || (a.iso < b.iso ? -1 : 1));
    const alertas = S.alertas.map(a => ({id: a.id, iso: a.iso, pais: a.pais, eje: a.eje, prob: a.prob, p: S.puntos[a.prob], n: dia(a.nace), f: dia(a.vence), grupo: a.estado === 'vencida' ? a.resultado : 'esperan', unica: a.fuente_unica})).sort((a, b) => a.n - b.n || a.f - b.f);
    const cuenta = g => alertas.filter(a => a.grupo === g).length;
    return {HOY, N, nombre, dias, senales, alertas, marcador: S.marcador,
      altos: dias.filter(x => x.alto).length, paisesSenal: new Set(senales.map(x => x.iso)).size,
      si: cuenta('ocurrio'), no: cuenta('no_ocurrio'), sinEv: cuenta('sin_evidencia'), esperan: cuenta('esperan'),
      desde: alertas.length ? alertas[0].n : HOY - N};
  }

  const PALETA = {
    claro: {fondo: '#F9F9F7', tinta: '#00121E', suave: '#606060', linea: '#C6C6C5', v: '#8C00E0', c: '#BA66EC', p: '#460070', gris: '#C6C6C5', nar: '#FB6500'},
    oscuro: {fondo: '#00121E', tinta: '#F9F9F7', suave: '#C6C6C5', linea: '#667B89', v: '#BA66EC', c: '#8C00E0', p: '#F9F9F7', gris: '#667B89', nar: '#FB6500'}};

  /* El punto de una alerta, igual en la plataforma, en los videos y en las imágenes. */
  function punto(ctx, x, y, r, a, o = {}) {
    const P = o.paleta || PALETA.claro, g = a.grupo;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832);
    if (g === 'ocurrio' || g === 'sin_evidencia') { ctx.fillStyle = g === 'ocurrio' ? P.v : P.nar; ctx.fill(); }
    else { ctx.fillStyle = o.hueco || P.fondo; ctx.fill(); ctx.beginPath(); ctx.arc(x, y, r * .9, 0, 6.2832); ctx.strokeStyle = P.v; ctx.lineWidth = r * .18; ctx.setLineDash(g === 'esperan' ? [r * .34, r * .3] : []); ctx.stroke(); ctx.setLineDash([]); }
    if (o.rotulo !== false) { ctx.font = `700 ${r * .62}px Inter, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = g === 'ocurrio' ? (P === PALETA.oscuro ? '#00121E' : '#FFFFFF') : g === 'sin_evidencia' ? '#00121E' : P.tinta; ctx.fillText(o.texto || a.iso, x, y + r * .03); ctx.textBaseline = 'alphabetic'; }
  }

  /* La escena: cada paso es una manera de ordenar los mismos puntos. */
  function escena(D) {
    const M = D.dias.length, NS = D.senales.length, NA = D.alertas.length, T = M + NS + NA;
    const porDia = Array.from({length: D.N}, () => []);
    D.dias.forEach((x, i) => porDia[x.d].push(i));
    const maxDia = Math.max(...porDia.map(l => l.length));
    const rmax = Math.max(...D.dias.map(x => x.r));
    let W = 0, H = 0, u = 1, cache = {};

    function medir(w, h, escala = 1) { if (w !== W || h !== H || escala !== u) { W = w; H = h; u = escala; cache = {}; } }

    /* paso: 0 antes de entrar · 1 registro · 2 lo que se sale · 3 señales · 4 alertas · 5 resultado.
       Cada punto: x, y, radio, opacidad, color. */
    function forma(paso) {
      if (cache[paso]) return cache[paso];
      const A = new Float32Array(T * 4), C = new Array(T), pon = (i, x, y, r, a, c) => { A[i * 4] = x; A[i * 4 + 1] = y; A[i * 4 + 2] = r; A[i * 4 + 3] = a; C[i] = c; };
      const m = 10 * u, ancho = W - 2 * m, cw = ancho / D.N, xd = d => m + (d + .5) * cw;
      const colorEje = e => e === 'Seg' ? 'v' : e === 'Gob' ? 'c' : 'p';
      /* el registro: una columna de puntos por día */
      /* los puntos llenan el alto disponible: una o más columnas por día, según el tamaño de la pantalla */
      let pX = cw, pY = cw, k_ = 1, mejor = 0;
      for (let k = 1; k <= 6; k++) { const x = cw / k, y = Math.min((H - 46 * u) / Math.ceil(maxDia / k), x * 2.5), v = Math.min(x, y) * (y * Math.ceil(maxDia / k)); if (v > mejor) { mejor = v; pX = x; pY = y; k_ = k; } }
      const piso = H - 24 * u, rBase = Math.min(pX, pY) * .47, altoPila = pY * Math.ceil(maxDia / k_);
      const lugar = [];
      porDia.forEach((l, d) => l.forEach((i, n) => { lugar[i] = [xd(d) + ((n % k_) - (k_ - 1) / 2) * pX, piso - (Math.floor(n / k_) + .5) * pY]; }));
      /* lo que se sale de lo habitual: la línea es la mediana de cada país */
      const linea = H * .70, arriba = 30 * u, lr = Math.log2(Math.max(2, rmax));
      const rAlto = Math.max(1.3 * u, Math.min(rBase * 1.15, 3.4 * u));
      const alto = i => { const x = D.dias[i], jx = (azar(i) - .5) * cw * 1.7;
        if (x.alto) return [xd(x.d) + jx, linea - 6 * u - Math.pow(tope(Math.log2(Math.max(1, x.r)) / lr), .7) * (linea - arriba - 22 * u) - azar(i + 7) * 20 * u];
        return [xd(x.d) + jx, linea + 8 * u + tope(1 - x.r) * (H - linea - 42 * u) + azar(i + 3) * 12 * u]; };
      /* alertas en el calendario */
      const t0 = D.desde - 2, t1 = D.HOY + 1, xt = t => m + (t - t0) / (t1 - t0) * ancho;
      const filaH = (H - 46 * u) / Math.max(1, NA), yf = k => 8 * u + (k + .62) * filaH;
      const columnas = W / u < 520 ? 2 : 4, cgw = ancho / columnas, cgh = (H - 16 * u) / Math.ceil(4 / columnas);
      const radio = Math.min(cgw * .2, cgh * (columnas === 2 ? .12 : .08), 36 * u);
      const G = {m, ancho, cw, xd, piso, linea, xt, t0, t1, yf, filaH, columnas, cgw, cgh, radio};

      D.dias.forEach((x, i) => {
        const [bx, by] = lugar[i], c = colorEje(x.eje);
        if (paso === 0) return pon(i, W + 30 * u + azar(i) * W * .4, by + (azar(i + 1) - .5) * H * .5, rBase, 0, c);
        if (paso === 1) return pon(i, bx, by, rBase, 1, c);
        const [ax, ay] = alto(i);
        if (paso === 2) return pon(i, ax, ay, rAlto, 1, x.alto ? 'v' : 'gris');
        if (paso === 3) return pon(i, ax, H - 12 * u - azar(i + 5) * 22 * u, rAlto * .75, .5, 'gris');
        if (paso === 4) return pon(i, xt(D.HOY - (D.N - 1) + x.d), H - 24 * u - azar(i + 5) * 8 * u, rAlto * .6, .3, 'gris');
        return pon(i, ax, H + 30 * u, rAlto, 0, 'gris');
      });

      const cols = W / u < 520 ? 4 : Math.ceil(NS / 2), filas = Math.ceil(NS / cols), cel = Math.min(ancho / cols, (H - 70 * u) / filas);
      D.senales.forEach((s, k) => {
        const i = M + k, d = D.N - 1 - (D.HOY - s.d), bx = xd(tope(d, 0, D.N - 1)), by = piso - altoPila * .5;
        if (paso < 3) return pon(i, bx, paso === 2 ? linea - (30 + azar(k) * 70) * u : by, rBase, 0, 'v');
        if (paso === 3) return pon(i, W / 2 + ((k % cols) - (cols - 1) / 2) * cel, (H - 40 * u) / 2 + (Math.floor(k / cols) - (filas - 1) / 2) * cel, cel * .22, 1, 'v');
        pon(i, xt(s.d), paso === 4 ? H - 28 * u : H + 30 * u, 3 * u, 0, 'v');
      });

      const grupos = ['ocurrio', 'no_ocurrio', 'sin_evidencia', 'esperan'];
      D.alertas.forEach((a, k) => {
        const i = M + NS + k, col = a.grupo === 'sin_evidencia' ? 'nar' : 'v';
        if (paso < 4) return pon(i, W / 2, paso < 3 ? -30 * u : H + 40 * u, 4 * u, 0, col);
        if (paso === 4) return pon(i, xt(a.n), yf(k) + 3 * u, Math.min(9 * u, filaH * .24), 1, col);
        const g = grupos.indexOf(a.grupo), dentro = D.alertas.slice(0, k).filter(b => b.grupo === a.grupo).length;
        const total = D.alertas.filter(b => b.grupo === a.grupo).length, enFila = Math.min(2, total);
        const x = m + (g % columnas + .5) * cgw + ((dentro % 2) - (enFila - 1) / 2) * radio * 2.3;
        const y = Math.floor(g / columnas) * cgh + Math.max(cgh * (columnas === 2 ? .6 : .5), (columnas === 2 ? 70 : 112) * u + radio + 14 * u) + Math.floor(dentro / 2) * radio * 2.3;
        pon(i, x, y, radio, 1, col);
      });
      return cache[paso] = {A, C, G};
    }

    const pos = new Float32Array(T * 4), color = new Array(T);
    /* de un paso a otro: k de 0 a 1; t en segundos para que los puntos respiren. */
    function calcular(de, a, k, t, vivo) {
      const X = forma(de), Y = forma(a), entra = de === 0 && a === 1;
      for (let i = 0; i < T; i++) {
        const esDia = i < M, retraso = entra && esDia ? D.dias[i].d / D.N * .64 + azar(i) * .06 : azar(i) * .34;
        const q = suave(tope((k - retraso) / (entra ? .3 : .66)));
        const j = i * 4;
        let x = X.A[j] + (Y.A[j] - X.A[j]) * q, y = X.A[j + 1] + (Y.A[j + 1] - X.A[j + 1]) * q;
        if (!entra && a !== de) y += Math.sin(q * Math.PI) * (azar(i + 9) - .5) * 44 * u;
        if (vivo && !(i >= M + NS)) { const amp = (a === 3 && i >= M ? 3 : a === 2 ? 1.5 : .5) * u; x += Math.sin(t * 1.25 + i * 1.3) * amp; y += Math.cos(t * 1.05 + i * 2.1) * amp; }
        pos[j] = x; pos[j + 1] = y;
        pos[j + 2] = X.A[j + 2] + (Y.A[j + 2] - X.A[j + 2]) * q;
        pos[j + 3] = X.A[j + 3] + (Y.A[j + 3] - X.A[j + 3]) * q;
        color[i] = q > .5 ? Y.C[i] : X.C[i];
      }
      return Y.G;
    }

    function dibujar(ctx, de, a, k, t, o = {}) {
      const P = o.paleta || PALETA.claro, vivo = o.vivo !== false, fz = o.fuente || 12;
      const g = calcular(de, a, k, t, vivo), peso = s => (de === a ? (a === s ? 1 : 0) : (de === s ? 1 - tope(k * 2.2) : 0) + (a === s ? tope((k - .45) * 1.9) : 0));
      const txt = (s, x, y, c = P.suave, al = 'left', w = 500, f = fz) => { ctx.font = `${w} ${f * u}px Inter, sans-serif`; ctx.fillStyle = c; ctx.textAlign = al; ctx.fillText(s, x, y); };
      const raya = (x1, y1, x2, y2, c, w = 1, d) => { ctx.strokeStyle = c; ctx.lineWidth = w * u; ctx.setLineDash(d ? d.map(v => v * u) : []); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); };
      let w;
      if ((w = peso(1)) > 0) { ctx.globalAlpha = w; raya(g.m, g.piso + 3 * u, W - g.m, g.piso + 3 * u, P.linea);
        [0, 30, 60].forEach(d => txt(corta(D.HOY - 89 + d), g.xd(d), H - 6 * u)); txt('hoy, ' + corta(D.HOY), W - g.m, H - 6 * u, P.tinta, 'right', 700); }
      if ((w = peso(2)) > 0) { ctx.globalAlpha = w; raya(g.m, g.linea + 1 * u, W - g.m, g.linea + 1 * u, P.tinta, 2.5);
        txt(corta(D.HOY - 89), g.m, H - 6 * u); txt('hoy, ' + corta(D.HOY), W - g.m, H - 6 * u, P.suave, 'right'); }
      if ((w = peso(4)) > 0) { ctx.globalAlpha = w;
        for (let d = Math.ceil(g.t0); d <= g.t1; d++) if (iso8(d).slice(8) === '01') { raya(g.xt(d), 4 * u, g.xt(d), H - 20 * u, P.linea, 1, [2, 4]); txt(MES[+iso8(d).slice(5, 7) - 1] + ' ' + iso8(d).slice(0, 4), g.xt(d), H - 6 * u); }
        raya(g.xt(D.HOY), 4 * u, g.xt(D.HOY), H - 20 * u, P.v, 1.5); txt('hoy', g.xt(D.HOY) - 4 * u, H - 6 * u, P.v, 'right', 700);
        const crece = de === a ? 1 : tope((k - .55) * 2.3);
        D.alertas.forEach((al, n) => {
          const y = g.yf(n) + 3 * u, x1 = g.xt(al.n), x2 = x1 + (g.xt(al.f) - x1) * crece, c = al.grupo === 'sin_evidencia' ? P.nar : P.v;
          ctx.lineCap = 'round'; raya(x1, y, x2, y, c, Math.min(6, g.filaH / u * .14), al.grupo === 'esperan' ? [2, 9] : null); ctx.lineCap = 'butt';
          const der = x1 > W * .56, f = Math.min(fz, Math.max(9, g.filaH / u * .4)), et = `${W / u < 520 ? al.iso : D.nombre[al.iso]} · ${al.prob}`;
          txt(et, der ? g.xt(al.f) : x1 - 7 * u, y - Math.min(10 * u, g.filaH * .28), P.tinta, der ? 'right' : 'left', 700, f);
        }); }
      ctx.globalAlpha = 1;
      /* los puntos, agrupados por color y opacidad para dibujar rápido */
      const lotes = {};
      for (let i = 0; i < M + NS; i++) { const al = pos[i * 4 + 3]; if (al < .03) continue; const c = color[i], q = Math.max(1, Math.round(al * 10)); (lotes[c + q] = lotes[c + q] || {c, q, l: []}).l.push(i); }
      for (const key in lotes) { const {c, q, l} = lotes[key]; ctx.globalAlpha = q / 10; ctx.fillStyle = P[c]; ctx.beginPath();
        for (const i of l) { const x = pos[i * 4], y = pos[i * 4 + 1], r = pos[i * 4 + 2]; ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 6.2832); }
        ctx.fill(); }
      ctx.globalAlpha = 1;
      /* los rótulos de la línea van encima de los puntos, con su fondo */
      if ((w = peso(2)) > 0) { ctx.globalAlpha = w; const chapa = (s, y, col, f) => { ctx.font = `700 ${f * u}px Inter, sans-serif`; const l = ctx.measureText(s).width; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(g.m, y - f * u * 1.15, l + f * u * 1.4, f * u * 1.75, f * u); ctx.fill(); txt(s, g.m + f * u * .7, y + f * u * .08, col === P.fondo ? P.tinta : (P === PALETA.oscuro ? '#00121E' : '#FFFFFF'), 'left', 700, f); };
        chapa('Por encima de lo habitual', 18 * u, P.v, fz * 1.05); chapa('La línea: lo habitual de cada país', g.linea + 2 * u + fz * .5 * u, P.tinta === '#00121E' ? '#00121E' : '#460070', fz); ctx.globalAlpha = 1; }
      /* señales: anillo que late y su rótulo */
      if ((w = peso(3)) > 0) D.senales.forEach((s, n) => { const j = (M + n) * 4, x = pos[j], y = pos[j + 1], r = pos[j + 2], f = vivo ? (t * .55 + n / NS) % 1 : .3;
        ctx.globalAlpha = w * (1 - f); ctx.strokeStyle = P.v; ctx.lineWidth = 2 * u; ctx.beginPath(); ctx.arc(x, y, r * (1.15 + f * .9), 0, 6.2832); ctx.stroke();
        ctx.globalAlpha = w; txt(s.iso, x, y + r * .26, P === PALETA.oscuro ? '#00121E' : '#FFFFFF', 'center', 700, r / u * .75);
        txt(corta(s.d), x, y + r * 1.3 + fz * u, P.tinta, 'center', 500); });
      /* alertas: el mismo punto en todas partes */
      D.alertas.forEach((al, n) => {
        const j = (M + NS + n) * 4, x = pos[j], y = pos[j + 1], r = pos[j + 2], op = pos[j + 3];
        if (op < .03) return; ctx.globalAlpha = op;
        const fin = a === 5 && k > .5 || de === 5 && a === 4 && k < .5;
        if (fin) punto(ctx, x, y, r, al, {paleta: P});
        else { ctx.fillStyle = P[color[M + NS + n]]; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }
      });
      if ((w = peso(5)) > 0) { ctx.globalAlpha = w; const chico = g.columnas === 2;
        [['Ocurrió', D.si, P.v], ['No ocurrió', D.no, P.tinta], ['Sin evidencia', D.sinEv, P.tinta], ['Esperan veredicto', D.esperan, P.tinta]].forEach(([n, c, col], q) => {
          const x = g.m + (q % g.columnas + .5) * g.cgw, y = Math.floor(q / g.columnas) * g.cgh;
          txt(String(c), x, y + (chico ? 48 : 84) * u, col, 'center', 700, chico ? 50 : 88);
          txt(n, x, y + (chico ? 70 : 112) * u, P.tinta, 'center', 700, fz + 2);
          if (q === 2) raya(x - 22 * u, y + (chico ? 81 : 126) * u, x + 22 * u, y + (chico ? 81 : 126) * u, P.nar, 4);
        }); }
      ctx.globalAlpha = 1;
    }

    /* qué hay debajo del dedo */
    function tocar(x, y, paso) {
      const info = i => {
        if (i < M) { const p = D.dias[i]; return {tipo: 'dia', iso: p.iso, texto: `${D.nombre[p.iso]} · ${corta(D.HOY - D.N + 1 + p.d)}\n${miles(p.v)} ${UNID[p.eje]}\nhabitual: ${miles(p.med)}`}; }
        if (i < M + NS) { const s = D.senales[i - M]; return {tipo: 'senal', iso: s.iso, texto: `${D.nombre[s.iso]} · ${corta(s.d)}\nseñal en ${s.eje}\n${s.detalle}`}; }
        const al = D.alertas[i - M - NS];
        return {tipo: 'alerta', id: al.id, iso: al.iso, texto: `${al.pais} · ${al.eje}\nanunciada ${corta(al.n)}, vence ${corta(al.f)}\n${al.prob}`};
      };
      if (paso === 4) { const g = forma(4).G, n = Math.floor((y - 8 * u) / g.filaH); return n >= 0 && n < NA ? info(M + NS + n) : null; }
      let mejor = null, dist = 14 * u;
      for (let i = 0; i < T; i++) {
        if (pos[i * 4 + 3] < .4) continue;
        const d = Math.hypot(pos[i * 4] - x, pos[i * 4 + 1] - y) - pos[i * 4 + 2];
        if (d < dist) { dist = d; mejor = i; }
      }
      return mejor == null ? null : info(mejor);
    }

    return {medir, dibujar, tocar, total: T, forma};
  }

  /* Campo de probabilidad: cien puntos en movimiento; los llenos son las veces que se espera que ocurra. */
  function campo(ctx, W, H, p, t, o = {}) {
    const P = o.paleta || PALETA.claro, n = o.n || 100, llenos = Math.round(p * n), vivo = o.vivo !== false;
    const cols = o.cols || Math.max(1, Math.round(Math.sqrt(n * W / H))), filas = Math.ceil(n / cols), cx = W / cols, cy = H / filas, r = Math.min(cx, cy) * (o.radio || .32);
    const sube = o.sube == null ? 1 : o.sube, x0 = o.x || 0, y0 = o.y || 0;
    for (let i = 0; i < n; i++) {
      /* el orden en que se llenan salta por todo el campo: no es una barra */
      const orden = (i * 37 + 11) % n, on = orden < llenos * sube;
      const amp = Math.min(cx, cy) * (on ? .15 : .08);
      /* hueco para un punto clave: se omiten enteros los que lo tocarían, así no queda ninguno cortado */
      if (o.hueco && Math.hypot(x0 + (i % cols + .5) * cx - o.hueco.x, y0 + (Math.floor(i / cols) + .5) * cy - o.hueco.y) < o.hueco.r + r + amp) continue;
      const x = x0 + (i % cols + .5) * cx + (vivo ? Math.sin(t * (on ? 2.1 : .8) + i * 2.3) * amp : 0);
      const y = y0 + (Math.floor(i / cols) + .5) * cy + (vivo ? Math.cos(t * (on ? 1.7 : .7) + i * 1.7) * amp : 0);
      ctx.beginPath(); ctx.arc(x, y, on ? r : r * .7, 0, 6.2832);
      if (on) { ctx.fillStyle = o.color || P.v; ctx.fill(); } else { ctx.strokeStyle = P.gris; ctx.lineWidth = Math.max(1, r * .28); ctx.stroke(); }
    }
    return llenos;
  }

  return {datos, escena, campo, punto, PALETA, corta, dia, iso8, miles, azar, tope, suave};
})();
