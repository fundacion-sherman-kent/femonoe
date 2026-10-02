# -*- coding: utf-8 -*-
"""El horizonte: qué viene y qué hay que mirar, más allá del plazo de una alerta.

**Qué es, y qué no.** Una alerta anuncia un hecho con probabilidad y fecha, y se
resuelve sola contra un criterio mecánico. El horizonte no anuncia nada: dice
**qué está por venir**, **cómo viene cada eje** y **qué habría que mirar para
saber si cambia**. Son dos productos distintos y conviene que no se confundan,
porque se juzgan de maneras distintas: la alerta acierta o no, el horizonte
sirve o no sirve.

**La regla que lo gobierna.** Todo lo que dice sale de una serie o del
calendario institucional. **No hay escenarios escritos acá.** Un escenario es un
juicio, y los juicios de la casa salen del panel ciego con disenso: cuando los
haya, entran por ese camino y no por éste. Mientras tanto el horizonte hace lo
que sí puede hacer con honestidad: describir la trayectoria y nombrar el
indicador.

**Por qué la tendencia se declara y no se proyecta.** Decir «la violencia subió
un 40 % respecto del semestre anterior» es describir lo que pasó. Decir «va a
seguir subiendo» es pronosticar, y un pronóstico de la casa necesita banda,
plazo, criterio y disenso. Acá no hay ninguno de los cuatro, así que no hay
pronóstico.
"""
import csv
import json
from datetime import date, timedelta
from pathlib import Path

RAIZ = Path(__file__).resolve().parent
SERIES = RAIZ / "datos" / "series"

# Los tres ejes, con la serie que mejor los describe a lo largo del tiempo.
EJES = [("gobernabilidad", "eventos_protesta"),
        ("seguridad", "eventos_violencia"),
        ("entorno informativo", "ooni_tasa")]

VENTANA = 90          # días de cada mitad que se comparan
MINIMO_PARA_HABLAR = 5   # por debajo de esto la serie no dice nada


def _serie(nombre):
    por_pais = {}
    f = SERIES / f"{nombre}.csv"
    if not f.exists():
        return por_pais
    with f.open(encoding="utf-8") as fh:
        for r in csv.DictReader(fh):
            try:
                por_pais.setdefault(r["iso3"], {})[r["fecha"]] = float(r["valor"] or 0)
            except ValueError:
                continue
    return por_pais


def _mediana(xs):
    xs = sorted(xs)
    if not xs:
        return 0.0
    m = len(xs) // 2
    return xs[m] if len(xs) % 2 else (xs[m - 1] + xs[m]) / 2


def tendencia(serie_pais, hoy=None):
    """Compara los últimos 90 días con los 90 anteriores, por mediana.

    Mediana y no promedio: un solo día excepcional no debe mover la lectura de
    un semestre. Y se exige un mínimo de actividad en alguna de las dos mitades,
    porque el salto de 0 a 1 es del 100 % y no significa nada."""
    hoy = hoy or date.today()
    def tramo(desde, hasta):
        return [v for d, v in serie_pais.items() if desde <= d < hasta]
    reciente = tramo((hoy - timedelta(days=VENTANA)).isoformat(), hoy.isoformat())
    previo = tramo((hoy - timedelta(days=VENTANA * 2)).isoformat(),
                   (hoy - timedelta(days=VENTANA)).isoformat())
    if len(reciente) < VENTANA // 3 or len(previo) < VENTANA // 3:
        return {"lectura": "sin historia suficiente", "cambio": None}
    a, b = _mediana(previo), _mediana(reciente)
    if max(a, b) < MINIMO_PARA_HABLAR:
        return {"lectura": "actividad baja en los dos períodos", "cambio": None,
                "antes": a, "ahora": b}
    if a == 0:
        return {"lectura": "aparece actividad donde no había", "cambio": None,
                "antes": a, "ahora": b}
    cambio = (b - a) / a
    # **Contra el largo plazo también**, y éste es el arreglo que importa.
    # Comparar sólo contra los 90 días previos deja que un tramo anormalmente
    # bajo infle la lectura. Pasó el 2/10/2026 con Haití: el tramo previo tenía
    # mediana 6 —el más bajo de toda la serie— y el horizonte informó +100 %.
    # Contra la mediana de todo lo medido, el alza es de +33 %. El dato que
    # abrió una alerta estaba inflado por su denominador.
    largo = _mediana(list(serie_pais.values()))
    cambio_largo = (b - largo) / largo if largo else None
    base_extrema = bool(largo) and (a <= largo * 0.75 or a >= largo * 1.33)
    if abs(cambio) < 0.15:
        lectura = "estable"
    elif cambio > 0:
        lectura = "en alza"
    else:
        lectura = "en baja"
    return {"lectura": lectura, "cambio": cambio, "antes": a, "ahora": b,
            "mediana_larga": largo, "cambio_contra_largo": cambio_largo,
            "base_extrema": base_extrema,
            "aviso": ("el período previo era atípico, así que el porcentaje contra "
                      "él exagera el movimiento: mirar el de largo plazo")
                     if base_extrema else ""}


def calendario_por_delante(meses=12, hoy=None):
    hoy = hoy or date.today()
    tope = (hoy + timedelta(days=int(meses * 30.4))).isoformat()
    f = RAIZ / "calendario.json"
    if not f.exists():
        return []
    salida = []
    for e in json.loads(f.read_text(encoding="utf-8")):
        cuando = str(e.get("fecha", ""))[:10]
        if hoy.isoformat() <= cuando <= tope:
            salida.append({"fecha": cuando, "iso3": e.get("iso3"),
                           "titulo": e.get("titulo", ""),
                           "confirmado": bool(e.get("confirmado")),
                           "confirmacion": e.get("confirmacion"),
                           "se_busco": e.get("se_busco")})
    return sorted(salida, key=lambda x: x["fecha"])


def horizonte(hoy=None):
    """Lo que el horizonte sabe decir, Estado por Estado."""
    hoy = hoy or date.today()
    series = {eje: _serie(nombre) for eje, nombre in EJES}
    fechas = calendario_por_delante(hoy=hoy)
    por_pais = {}
    for eje, nombre in EJES:
        for iso, s in series[eje].items():
            por_pais.setdefault(iso, {"ejes": {}, "fechas": []})
            por_pais[iso]["ejes"][eje] = dict(tendencia(s, hoy), serie=nombre)
    for e in fechas:
        if e["iso3"] in por_pais:
            por_pais[e["iso3"]]["fechas"].append(e)
    return {"generado": hoy.isoformat(), "ventana_dias": VENTANA,
            "calendario": fechas, "estados": por_pais}


def _esc(s):
    return (str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))


PLANTILLA = """<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>El horizonte · FEMÓNOE</title>
<meta name="description" content="Qué viene en los próximos doce meses en América
  Latina y el Caribe, y cómo viene cada eje. No es un pronóstico: es qué mirar.">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap">
<link rel="stylesheet" href="estilos.css">
</head>
<body>

<div class="franja">
  <div class="marca">
    <a href="@@fundacion@@" target="_blank" rel="noopener"
       title="Ir a la web de la Fundación Sherman Kent">
      <img class="logo claro" src="marca/fusk-lockup-color.svg" alt="Fundación Sherman Kent">
      <img class="logo oscuro" src="marca/fusk-lockup-blanco.svg" alt="Fundación Sherman Kent"></a>
    <div class="sep"></div>
    <a class="nombre" href="index.html" title="Volver a la portada de FEMÓNOE">
      <img class="icono" src="marca/femonoe-marca.svg" alt="">
      <div><h1>FEMÓNOE</h1><small>Alerta temprana · América Latina y el Caribe</small></div>
    </a>
  </div>
  <div class="franja-derecha">
    <button type="button" id="tema" class="tema" aria-pressed="false">Fondo oscuro</button>
    <span class="interno" title="Nivel de diseminación. Este tablero no sale de la Fundación hasta la Beta del 20 de octubre de 2026: no es un botón ni lleva a ninguna parte, es el rótulo que dice hasta dónde llega este producto.">Uso interno</span>
  </div>
</div>

<main class="dictamen">
  <a class="volver" href="index.html">&larr; Los 33 Estados</a>

  <div class="hero">
    <h2>El <em>horizonte</em></h2>
    <p>Qué está por venir en los próximos doce meses, y cómo viene cada eje.
      <b>Esto no es un pronóstico.</b> Una alerta anuncia un hecho con
      probabilidad y fecha y se resuelve sola; el horizonte no anuncia nada:
      describe la trayectoria y nombra el indicador. Se juzgan de maneras
      distintas —la alerta acierta o no, el horizonte sirve o no sirve— y
      conviene que no se confundan.</p>
  </div>

  <h2>Lo que viene</h2>
  <p class="referencia">Fechas institucionales de los próximos doce meses. Las
    que figuran <b>sin confirmar</b> salen de fuentes públicas y todavía no se
    cotejaron contra la autoridad electoral del país: se muestran igual, porque
    omitir una fecha probable es peor que mostrarla rotulada.</p>
  <ul class="calendario">@@fechas@@</ul>

  <h2>Cómo viene cada eje</h2>
  <p class="referencia">Se compara contra <b>dos bases</b>, y conviene mirar la
    segunda: los @@ventana@@ días previos, y la mediana de todo lo medido. Si el
    período previo fue atípico, el porcentaje contra él exagera el movimiento.
    <b>Pasó el 2 de octubre de 2026 con Haití</b>, que marcaba +100 % contra un
    tramo que era el más bajo de toda su serie, y +33 % contra el largo plazo.
    Donde eso ocurre, se avisa. Mediana y no promedio: un solo día excepcional no
    debe mover la lectura de un semestre. Donde dice «actividad baja» es que la
    serie no da para hablar, y eso también se informa.</p>
  <ul class="bandas">@@movimientos@@</ul>

  <h2>Lo que el horizonte no hace</h2>
  <ul class="no-hace">
    <li><b>No escribe escenarios</b><p>Un escenario es un juicio, y los juicios
      de la casa salen del panel ciego con disenso. Cuando los haya, entran por
      ese camino y no por éste.</p></li>
    <li><b>No proyecta la tendencia</b><p>Decir que la violencia subió un 40 %
      describe lo que pasó. Decir que va a seguir subiendo es pronosticar, y un
      pronóstico necesita banda, plazo, criterio y disenso. Acá no hay ninguno
      de los cuatro.</p></li>
    <li><b>No cubre lo que no mide</b><p>De @@total@@ lecturas posibles, sólo
      @@dicen@@ dicen algo. El resto son Estados con poca actividad registrada
      en las series, y se declara en vez de rellenarse.</p></li>
  </ul>
</main>

<footer>
  <b>Equipo de Análisis · Fundación Sherman Kent.</b> Horizonte generado el @@hoy@@.
  Uso interno hasta la Beta del 20 de octubre de 2026.
  <p>Programa libre bajo <a href="https://www.gnu.org/licenses/agpl-3.0.html"
  target="_blank" rel="noopener">AGPL-3.0</a>.</p>
</footer>

<script>
  (function () {
    var raiz = document.documentElement, boton = document.getElementById("tema");
    function poner(modo) {
      raiz.setAttribute("data-tema", modo);
      boton.textContent = modo === "oscuro" ? "Fondo claro" : "Fondo oscuro";
      boton.setAttribute("aria-pressed", modo === "oscuro" ? "true" : "false");
    }
    var guardado = null;
    try { guardado = localStorage.getItem("femonoe-tema"); } catch (e) { guardado = null; }
    poner(guardado === "oscuro" ? "oscuro" : "claro");
    boton.onclick = function () {
      var nuevo = raiz.getAttribute("data-tema") === "oscuro" ? "claro" : "oscuro";
      poner(nuevo);
      try { localStorage.setItem("femonoe-tema", nuevo); } catch (e) { /* sin memoria */ }
    };
  })();
</script>
</body>
</html>
"""


def construir(salida, fundacion, nombres):
    h = horizonte()
    fechas = "".join(
        f'<li><time>{e["fecha"]}</time>'
        f'<span class="pais">{_esc(e["iso3"])}</span>'
        f'<span class="que">{_esc(e["titulo"])[:92]}</span>'
        f'<span class="sello {"ok" if e["confirmado"] else "porconf"}">'
        f'{"confirmada" if e["confirmado"] else "sin confirmar"}</span>'
        + (f'<span class="nota-fecha">{_esc((e.get("confirmacion") or {}).get("organismo", ""))} · '
           f'<a href="{_esc((e.get("confirmacion") or {}).get("donde", ""))}" target="_blank" '
           f'rel="noopener">verificado el '
           f'{(e.get("confirmacion") or {}).get("fecha", "")}</a></span>'
           if (e.get("confirmacion") or {}).get("organismo") else
           f'<span class="nota-fecha">{_esc(e["se_busco"]["resultado"])[:220]}</span>'
           if e.get("se_busco") else "")
        + '</li>'
        for e in h["calendario"]) or '<li class="vacio">Sin fechas en los próximos doce meses.</li>'
    movs = []
    for iso, e in h["estados"].items():
        for eje, v in e["ejes"].items():
            if v["cambio"] is None:
                continue
            pct = v["cambio"] * 100
            ancho = min(abs(pct), 100)
            movs.append((abs(pct), iso, eje, v, pct, ancho))
    movs.sort(reverse=True)
    filas = "".join(
        f'<li><span class="banda">{_esc(nombres.get(iso, iso))} · {eje}</span>'
        f'<span class="riel"><span class="lleno ocurrio" '
        f'style="width:{ancho:.0f}%"></span></span>'
        f'<span class="cuenta">{v["lectura"]} · {pct:+.0f} % contra el período '
        f'previo' + (f' · <b>{v["cambio_contra_largo"] * 100:+.0f} % contra todo lo '
        f'medido</b>' if v.get("cambio_contra_largo") is not None else "")
        + f' (mediana {v["antes"]:.0f} a {v["ahora"]:.0f})</span>'
        + (f'<span class="nota-fecha">{_esc(v["aviso"])}</span>'
           if v.get("aviso") else "") + '</li>'
        for _, iso, eje, v, pct, ancho in movs)
    total = sum(len(e["ejes"]) for e in h["estados"].values())
    html = PLANTILLA
    for clave, valor in {"fundacion": fundacion, "fechas": fechas,
                         "movimientos": filas or '<li class="vacio">Ningún eje se '
                         'movió lo suficiente como para informarlo.</li>',
                         "ventana": str(h["ventana_dias"]), "hoy": h["generado"],
                         "total": str(total), "dicen": str(len(movs))}.items():
        html = html.replace("@@" + clave + "@@", valor)
    (salida / "horizonte.html").write_text(html, encoding="utf-8")
    return {"fechas": len(h["calendario"]), "movimientos": len(movs), "total": total}
