# -*- coding: utf-8 -*-
"""Arma el tablero de FEMÓNOE: una sola página, sin servidor y sin tokens.

Lee lo que ya hay en el depósito —padrón, alertas, señales y calendario— y
escribe `tablero/index.html` con los datos adentro, para que abra con doble clic
y para que el robot la pueda regenerar todos los días.

Identidad: manual de la casa, sin un solo color de fuera.

- **Fondo claro por defecto** (`#F9F9F7`, el fondo de las 16 láminas del manual),
  superficies en blanco y texto en azul profundo `#00121E`.
- **Franja de arriba como la de SIWA**: blanca, con el logotipo de la Fundación
  enlazado a fundacionkent.org, el filete separador y el nombre.
- **El naranja está reservado** a la alerta vencida sin evidencia suficiente. En
  ningún otro lado: si aparece, significa eso.
- Banderas: copia propia de flag-icons (MIT), sin recolorear, como los logos
  ajenos.

  python tablero.py          escribe tablero/index.html
"""
import json
from datetime import date
from pathlib import Path

RAIZ = Path(__file__).resolve().parent
PADRON = json.loads((RAIZ / "padron.json").read_text(encoding="utf-8"))["estados"]
CONF = json.loads((RAIZ / "umbrales.json").read_text(encoding="utf-8"))
EJES = [("gobernabilidad", "G"), ("seguridad", "S"), ("entorno informativo", "I")]
FUNDACION = ("https://fundacionkent.org/?utm_source=femonoe&amp;utm_medium=referral"
             "&amp;utm_campaign=tablero")

# Paleta del manual. Ningún valor de fuera.
COLORES = {
    "azul": "#00121E",           # azul profundo · texto y titulares
    "fondo": "#F9F9F7",          # el fondo claro del sistema
    "superficie": "#FFFFFF",     # tarjetas y franja, como la web institucional
    "linea": "#DDE2E5",          # neutro de líneas
    "violeta": "#8C00E0",        # acento sobre claro (6,6:1)
    "violeta_claro": "#BA66EC",  # relleno y filetes, nunca texto chico
    "violeta_profundo": "#460070",
    "acero": "#667B89",          # filetes y texto grande
    "texto2": "#5A6E7B",         # texto chico sobre claro (5,3:1)
    "naranja": "#FB6500",        # RESERVADO: vencida sin evidencia suficiente
}


def _alertas():
    carpeta = RAIZ / "alertas"
    if not carpeta.exists():
        return []
    return sorted((json.loads(f.read_text(encoding="utf-8")) for f in carpeta.glob("*.json")),
                  key=lambda a: a["nace"], reverse=True)


def _calendario():
    f = RAIZ / "calendario.json"
    if not f.exists():
        return []
    hoy = date.today()
    tope = hoy.replace(year=hoy.year + 1).isoformat()
    return [e for e in json.loads(f.read_text(encoding="utf-8"))
            if hoy.isoformat() <= e["fecha"] <= tope][:12]


def _ultima_corrida():
    senales = sorted((RAIZ / "senales").glob("2*.json"))
    return senales[-1].stem if senales else "sin corridas"


def _marcador(alertas):
    vencidas = [a for a in alertas if a["estado"] == "vencida"]
    if not vencidas:
        return None
    ocurrieron = sum(1 for a in vencidas if a["resultado"]["valor"] == "ocurrio")
    m = CONF.get("marcador", {})
    leyenda = m.get("leyenda", "en calibración") if len(vencidas) < 20 else ""
    return {"de": len(vencidas), "ocurrieron": ocurrieron, "leyenda": leyenda}


def _escapar(t):
    return str(t).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def _celda(p, suyas):
    ejes = {a["eje"] for a in suyas if a["estado"] in ("publicada", "curada")}
    naranja = any(a["estado"] == "vencida" and a["resultado"]["valor"] == "sin_evidencia"
                  for a in suyas)
    luces = "".join(
        f'<span class="eje{" viva" if nombre in ejes else ""}" title="{nombre}">{sigla}</span>'
        for nombre, sigla in EJES)
    aviso = ('<span class="naranja" title="alerta vencida sin evidencia suficiente '
             'para calificar"></span>') if naranja else ""
    return (f'<article class="celda{" viva" if ejes else ""}">'
            f'<img src="banderas/{p["iso3"]}.png" alt="" width="30" height="22" loading="lazy">'
            f'<div class="quien"><b>{_escapar(p["nombre"])}</b>'
            f'<small>{p["iso3"]} · {_escapar(p["bloque"])}</small></div>'
            f'<div class="luces">{luces}{aviso}</div></article>')


def _tarjeta(a):
    j, d = a["juicio"], a.get("dictamen")
    falta = "COMPLETAR"
    hecho = (_escapar(j["hecho_anunciado"]) if not str(j["hecho_anunciado"]).startswith(falta)
             else '<i class="pendiente">Borrador: el juicio todavía no está escrito.</i>')
    if d:
        disenso = ('<p class="disenso"><b>El décimo hombre</b> sostiene que '
                   f'{_escapar(d["tesis"])} · veredicto: {_escapar(d.get("veredicto"))}</p>')
    else:
        disenso = ('<p class="disenso falta">Sin dictamen del décimo hombre: '
                   'esta alerta no puede publicarse.</p>')
    prob = j["probabilidad"] if not str(j["probabilidad"]).startswith(falta) else "—"
    plazo = j["plazo_dias"] if not str(j["plazo_dias"]).startswith(falta) else "—"
    return (f'<article class="alerta"><header><b>{_escapar(a["pais"])}</b>'
            f'<span>{_escapar(a["eje"])}</span></header>'
            f'<p class="hecho">{hecho}</p>'
            f'<p class="meta">Probabilidad <b>{_escapar(prob)}</b> · plazo {_escapar(plazo)} días '
            f'· {_escapar(a["estado"])}</p>{disenso}</article>')


def construir():
    alertas = _alertas()
    vigentes = [a for a in alertas if a["estado"] in ("publicada", "curada")]
    por_pais = {}
    for a in alertas:
        por_pais.setdefault(a["iso3"], []).append(a)
    marcador = _marcador(alertas)

    celdas = "".join(_celda(p, por_pais.get(p["iso3"], [])) for p in PADRON)
    tarjetas = "".join(_tarjeta(a) for a in alertas[:6]) or (
        '<p class="vacio">Ninguna alerta abierta. Cuando el robot marque una señal y el '
        'equipo de análisis escriba el juicio, aparece acá.</p>')
    fechas = "".join(
        f'<li><b>{e["fecha"]}</b><span class="pais">{e["iso3"]}</span>'
        f'<span class="que">{_escapar(e["titulo"])[:78]}</span>'
        f'<span class="sello {"ok" if e.get("confirmado") else "porconf"}">'
        f'{"confirmada" if e.get("confirmado") else "sin confirmar"}</span></li>'
        for e in _calendario()) or '<li class="vacio">Calendario sin fechas cargadas.</li>'
    marca = ((f'{marcador["ocurrieron"]} de {marcador["de"]} alertas vencidas ocurrieron'
              + (f' · <i>{marcador["leyenda"]}</i>' if marcador["leyenda"] else ""))
             if marcador else "Todavía no venció ninguna alerta")

    html = PLANTILLA.format(
        **COLORES, fundacion=FUNDACION, celdas=celdas, tarjetas=tarjetas,
        fechas=fechas, marca=marca, vigentes=len(vigentes), corrida=_ultima_corrida(),
        version=CONF["version"], hoy=date.today().isoformat(),
        tope=CONF.get("tope_semanal", 5))
    salida = RAIZ / "tablero"
    salida.mkdir(exist_ok=True)
    (salida / "index.html").write_text(html, encoding="utf-8")
    print(f"Tablero escrito: {salida / 'index.html'} · {len(PADRON)} Estados · "
          f"{len(vigentes)} alertas vigentes")


PLANTILLA = """<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>FEMÓNOE · alerta temprana para América Latina y el Caribe</title>
<style>
  :root {{
    --azul: {azul}; --fondo: {fondo}; --superficie: {superficie}; --linea: {linea};
    --violeta: {violeta}; --violeta-claro: {violeta_claro};
    --violeta-profundo: {violeta_profundo}; --acero: {acero}; --texto2: {texto2};
    --naranja: {naranja};
  }}
  * {{ box-sizing: border-box; }}
  body {{
    margin: 0; background: var(--fondo); color: var(--azul);
    font-family: Inter, "Segoe UI", system-ui, sans-serif; font-weight: 500;
    line-height: 1.5;
  }}

  /* Franja institucional, como la de SIWA: blanca, con el logotipo enlazado. */
  .franja {{
    display: flex; align-items: center; justify-content: space-between;
    flex-wrap: wrap; gap: 16px; padding: 12px 20px;
    background: var(--superficie); border-bottom: 1px solid var(--linea);
  }}
  .marca {{ display: flex; align-items: center; gap: 18px; }}
  .marca a {{ display: block; line-height: 0; }}
  .marca .logo {{ height: 54px; width: auto; }}
  .sep {{ width: 1px; height: 44px; background: rgba(0,18,30,.22); }}
  .nombre {{ display: flex; align-items: center; gap: 10px; }}
  .nombre .icono {{ width: 34px; height: 34px; }}
  .franja h1 {{
    font-size: 17px; margin: 0; font-weight: 700; letter-spacing: 2px; color: var(--azul);
  }}
  .franja small {{
    display: block; color: var(--texto2); font-size: 10.5px; font-weight: 500;
    letter-spacing: .6px; text-transform: uppercase;
  }}
  .franja-derecha {{
    display: flex; align-items: center; gap: 18px; font-size: .8rem; color: var(--texto2);
  }}
  .franja-derecha b {{ color: var(--azul); }}
  .interno {{
    border: 1px solid var(--linea); padding: 4px 10px; letter-spacing: .06em;
    text-transform: uppercase; font-size: .66rem;
  }}

  main {{ max-width: 1180px; margin: 0 auto; padding: 0 16px 56px; }}
  .bajada {{
    font-size: 1.02rem; max-width: 62ch; margin: 26px 0 0;
    border-left: 3px solid var(--violeta); padding-left: 14px;
  }}
  .estado {{
    display: flex; flex-wrap: wrap; gap: 6px 26px; margin: 18px 0 0;
    color: var(--texto2); font-size: .84rem;
  }}
  .estado b {{ color: var(--azul); }}
  h2 {{
    font-weight: 700; font-size: .74rem; letter-spacing: .16em; text-transform: uppercase;
    color: var(--texto2); margin: 36px 0 14px;
  }}

  .mosaico {{ display: grid; gap: 8px; grid-template-columns: repeat(auto-fill, minmax(222px, 1fr)); }}
  .celda {{
    display: flex; align-items: center; gap: 10px; min-height: 64px;
    background: var(--superficie); border: 1px solid var(--linea); padding: 10px 12px;
  }}
  .celda.viva {{ border-color: var(--violeta); }}
  .celda img {{ flex: none; border: 1px solid var(--linea); object-fit: cover; }}
  .quien {{ min-width: 0; }}
  .quien b {{ display: block; font-size: .9rem; line-height: 1.25; }}
  /* El bloque nunca parte la celda en tres líneas: se recorta. */
  .quien small {{
    display: block; color: var(--texto2); font-size: .72rem;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }}
  .luces {{ margin-left: auto; display: flex; gap: 4px; align-items: center; }}
  .eje {{
    width: 20px; height: 20px; display: grid; place-items: center; font-size: .66rem;
    font-weight: 700; color: var(--texto2); border: 1px solid var(--linea);
  }}
  .eje.viva {{ color: #fff; background: var(--violeta); border-color: var(--violeta); }}
  .naranja {{
    width: 9px; height: 9px; border-radius: 50%; background: var(--naranja); margin-left: 3px;
  }}

  .alertas {{ display: grid; gap: 10px; grid-template-columns: repeat(auto-fit, minmax(310px, 1fr)); }}
  .alerta {{ background: var(--superficie); border: 1px solid var(--linea); padding: 14px 16px; }}
  .alerta header {{ display: flex; justify-content: space-between; gap: 12px; font-size: .82rem; }}
  .alerta header span {{ color: var(--texto2); }}
  .hecho {{ margin: 10px 0 6px; }}
  .pendiente {{ color: var(--texto2); }}
  .meta {{ color: var(--texto2); font-size: .82rem; margin: 0 0 10px; }}
  .disenso {{
    border-left: 3px solid var(--violeta-claro); padding-left: 10px; margin: 0;
    font-size: .82rem; color: var(--texto2);
  }}
  .disenso.falta {{ border-left-color: var(--linea); }}

  ul.calendario {{ list-style: none; margin: 0; padding: 0; font-size: .86rem; }}
  ul.calendario li {{
    display: flex; gap: 12px; align-items: baseline; padding: 8px 0;
    border-bottom: 1px solid var(--linea);
  }}
  ul.calendario .pais {{ color: var(--violeta); font-weight: 700; font-size: .78rem; }}
  ul.calendario .que {{ color: var(--texto2); }}
  .sello {{ margin-left: auto; font-size: .7rem; text-transform: uppercase; letter-spacing: .06em; }}
  .sello.ok {{ color: var(--violeta); }}
  .sello.porconf {{ color: var(--texto2); }}
  .vacio {{ color: var(--texto2); }}

  footer {{
    max-width: 1180px; margin: 0 auto; padding: 18px 16px 48px; font-size: .78rem;
    color: var(--texto2); border-top: 1px solid var(--linea);
  }}
  footer a {{ color: var(--violeta); }}
  @media (max-width: 560px) {{
    .marca .logo {{ height: 40px; }}
    .sep {{ display: none; }}
    .franja {{ padding: 10px 14px; gap: 10px; }}
  }}
</style>
</head>
<body>

<div class="franja">
  <div class="marca">
    <a href="{fundacion}" target="_blank" rel="noopener"
       title="Ir a la web de la Fundación Sherman Kent">
      <img class="logo" src="marca/fusk-lockup-color.svg"
           alt="Fundación Sherman Kent"></a>
    <div class="sep"></div>
    <div class="nombre">
      <img class="icono" src="marca/femonoe-marca.svg" alt="">
      <div>
        <h1>FEMÓNOE</h1>
        <small>Alerta temprana · América Latina y el Caribe</small>
      </div>
    </div>
  </div>
  <div class="franja-derecha">
    <span><b>{vigentes}</b> alertas vigentes</span>
    <span>Última corrida <b>{corrida}</b></span>
    <span class="interno">Uso interno</span>
  </div>
</div>

<main>
  <p class="bajada">Alerta temprana para los 33 Estados de América Latina y el Caribe,
     con probabilidad declarada, disenso publicado y registro público de aciertos.</p>

  <div class="estado">
    <span>Tope de <b>{tope}</b> alertas nuevas por semana</span>
    <span>Marcador: {marca}</span>
    <span>Umbrales <b>v{version}</b></span>
  </div>

  <h2>Los 33 Estados</h2>
  <div class="mosaico">{celdas}</div>

  <h2>Alertas</h2>
  <div class="alertas">{tarjetas}</div>

  <h2>Calendario institucional</h2>
  <ul class="calendario">{fechas}</ul>
</main>

<footer>
  <b>Equipo de Análisis · Fundación Sherman Kent.</b>
  Página generada el {hoy}. Uso interno hasta la Beta del 20 de octubre de 2026.
  Ninguna alerta se publica sin el dictamen del décimo hombre al lado ni sin la
  curaduría de la dirección. El naranja señala una sola cosa: alerta vencida sin
  evidencia suficiente para calificar.
  <a href="{fundacion}" target="_blank" rel="noopener">fundacionkent.org</a>
</footer>
</body>
</html>
"""


if __name__ == "__main__":
    construir()
