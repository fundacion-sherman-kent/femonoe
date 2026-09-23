# -*- coding: utf-8 -*-
"""Arma el tablero de FEMÓNOE: una sola página, sin servidor y sin tokens.

Lee lo que ya hay en el depósito —padrón, alertas, señales y calendario— y
escribe `tablero/index.html` con los datos adentro, para que abra con doble clic
y para que el robot la pueda regenerar todos los días.

Identidad: manual de la casa. Fondo oscuro —es pieza de análisis—, banda de
encabezado inset con el título en gris del manual, Inter, y el **naranja
reservado** a las alertas vencidas sin evidencia suficiente: señal, nunca
superficie.

  python tablero.py          escribe tablero/index.html
"""
import json
from datetime import date
from pathlib import Path

RAIZ = Path(__file__).resolve().parent
PADRON = json.loads((RAIZ / "padron.json").read_text(encoding="utf-8"))["estados"]
CONF = json.loads((RAIZ / "umbrales.json").read_text(encoding="utf-8"))
EJES = [("gobernabilidad", "G"), ("seguridad", "S"), ("entorno informativo", "I")]

AZUL, ELEVADA, GRIS_TIT = "#00121E", "#0A1620", "#C6C6C5"
VIOLETA_CLARO, ACERO, NARANJA = "#BA66EC", "#667B89", "#FB6500"
TEXTO, SECUNDARIO, TERCIARIO = "#DFE6EB", "#9FB0BC", "#8C9AA8"


def _alertas():
    carpeta = RAIZ / "alertas"
    if not carpeta.exists():
        return []
    return sorted((json.loads(f.read_text(encoding="utf-8")) for f in carpeta.glob("*.json")),
                  key=lambda a: a["nace"], reverse=True)


def _calendario(dias=120):
    f = RAIZ / "calendario.json"
    if not f.exists():
        return []
    hoy = date.today().isoformat()
    tope = (date.today().replace(year=date.today().year + 1)).isoformat()
    return [e for e in json.loads(f.read_text(encoding="utf-8"))
            if hoy <= e["fecha"] <= tope][:12]


def _ultima_corrida():
    señales = sorted((RAIZ / "senales").glob("2*.json"))
    return señales[-1].stem if señales else "sin corridas"


def _marcador(alertas):
    vencidas = [a for a in alertas if a["estado"] == "vencida"]
    if not vencidas:
        return None
    ocurrieron = sum(1 for a in vencidas if a["resultado"]["valor"] == "ocurrio")
    m = CONF.get("marcador", {})
    leyenda = m.get("leyenda", "en calibración") if len(vencidas) < 20 else ""
    return {"de": len(vencidas), "ocurrieron": ocurrieron, "leyenda": leyenda}


def _escapar(t):
    return (str(t).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))


def _celda(p, vigentes):
    ejes = {a["eje"] for a in vigentes}
    naranja = any(a["estado"] == "vencida" and a["resultado"]["valor"] == "sin_evidencia"
                  for a in vigentes)
    luces = "".join(
        f'<span class="eje {"viva" if nombre in ejes else ""}" title="{nombre}">{sigla}</span>'
        for nombre, sigla in EJES)
    aviso = '<span class="naranja" title="vencida sin evidencia suficiente"></span>' if naranja else ""
    clase = "celda viva" if ejes else "celda"
    return (f'<article class="{clase}">'
            f'<img src="https://flagcdn.com/w40/{p["iso2"].lower()}.png" alt="" loading="lazy">'
            f'<div><b>{_escapar(p["nombre"])}</b><small>{p["iso3"]} · {_escapar(p["bloque"])}</small></div>'
            f'<div class="luces">{luces}{aviso}</div></article>')


def _tarjeta(a):
    j, d = a["juicio"], a.get("dictamen")
    falta = "COMPLETAR"
    hecho = j["hecho_anunciado"] if not str(j["hecho_anunciado"]).startswith(falta) \
        else "<i>borrador: el juicio todavía no está escrito</i>"
    disenso = ("<p class='disenso'><b>Décimo hombre.</b> Sostiene que "
               f"{_escapar(d['tesis'])} · veredicto: {_escapar(d.get('veredicto'))}</p>"
               if d else "<p class='disenso pendiente'>Sin dictamen del décimo hombre: "
                         "esta alerta no puede publicarse.</p>")
    prob = j["probabilidad"] if not str(j["probabilidad"]).startswith(falta) else "—"
    plazo = j["plazo_dias"] if not str(j["plazo_dias"]).startswith(falta) else "—"
    return (f'<article class="alerta"><header><b>{_escapar(a["pais"])}</b>'
            f'<span>{_escapar(a["eje"])}</span></header>'
            f'<p class="hecho">{hecho}</p>'
            f'<p class="meta">Probabilidad: <b>{_escapar(prob)}</b> · plazo {_escapar(plazo)} días · '
            f'estado: {_escapar(a["estado"])}</p>{disenso}</article>')


def construir():
    alertas = _alertas()
    vigentes = [a for a in alertas if a["estado"] in ("publicada", "curada")]
    por_pais = {}
    for a in alertas:
        if a["estado"] in ("publicada", "curada", "vencida"):
            por_pais.setdefault(a["iso3"], []).append(a)
    marcador = _marcador(alertas)
    celdas = "".join(_celda(p, por_pais.get(p["iso3"], [])) for p in PADRON)
    tarjetas = "".join(_tarjeta(a) for a in alertas[:6]) or \
        "<p class='vacio'>Ninguna alerta abierta. Cuando el robot marque una señal y el "\
        "equipo de análisis escriba el juicio, aparece acá.</p>"
    fechas = "".join(
        f'<li><b>{e["fecha"]}</b> · {e["iso3"]} · {_escapar(e["titulo"])[:70]}'
        f'<span class="{"ok" if e.get("confirmado") else "porconf"}">'
        f'{"confirmada" if e.get("confirmado") else "sin confirmar"}</span></li>'
        for e in _calendario()) or "<li class='vacio'>Calendario sin fechas cargadas.</li>"
    marca = (f'{marcador["ocurrieron"]} de {marcador["de"]} alertas vencidas ocurrieron'
             + (f' · <i>{marcador["leyenda"]}</i>' if marcador["leyenda"] else "")
             ) if marcador else "Todavía no venció ninguna alerta."

    html = PLANTILLA.format(
        azul=AZUL, elevada=ELEVADA, gris_tit=GRIS_TIT, violeta=VIOLETA_CLARO,
        acero=ACERO, naranja=NARANJA, texto=TEXTO, secundario=SECUNDARIO,
        terciario=TERCIARIO,
        celdas=celdas, tarjetas=tarjetas, fechas=fechas, marca=marca,
        vigentes=len(vigentes), corrida=_ultima_corrida(),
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
<title>FEMÓNOE · alerta temprana</title>
<style>
  :root {{
    --azul: {azul}; --elevada: {elevada}; --gris-tit: {gris_tit};
    --violeta: {violeta}; --acero: {acero}; --naranja: {naranja};
    --texto: {texto}; --secundario: {secundario}; --terciario: {terciario};
  }}
  * {{ box-sizing: border-box; }}
  body {{
    margin: 0; background: var(--azul); color: var(--texto);
    font-family: Inter, "Segoe UI", system-ui, sans-serif; font-weight: 500;
    line-height: 1.5; padding: 0 16px 48px;
  }}
  .banda {{
    background: var(--elevada); border: 1px solid rgba(198,198,197,.18);
    margin: 20px auto 0; max-width: 1180px; padding: 18px 24px; text-align: center;
  }}
  .banda h1 {{
    color: var(--gris-tit); font-weight: 700; letter-spacing: .14em;
    font-size: 1.1rem; margin: 0; text-transform: uppercase;
  }}
  .banda p {{ color: var(--secundario); margin: 8px 0 0; font-size: .9rem; }}
  main {{ max-width: 1180px; margin: 0 auto; }}
  .estado {{
    display: flex; flex-wrap: wrap; gap: 8px 28px; padding: 18px 0 8px;
    color: var(--secundario); font-size: .86rem;
  }}
  .estado b {{ color: var(--texto); }}
  h2 {{
    font-weight: 700; font-size: .78rem; letter-spacing: .16em; text-transform: uppercase;
    color: var(--secundario); border-left: 3px solid var(--violeta);
    padding-left: 10px; margin: 34px 0 14px;
  }}
  .mosaico {{ display: grid; gap: 8px; grid-template-columns: repeat(auto-fill, minmax(196px, 1fr)); }}
  .celda {{
    display: flex; align-items: center; gap: 10px; background: var(--elevada);
    border: 1px solid rgba(198,198,197,.12); padding: 10px 12px; min-height: 64px;
  }}
  .celda.viva {{ border-color: var(--violeta); }}
  .celda img {{ width: 28px; height: auto; flex: none; }}
  .celda div {{ min-width: 0; }}
  .celda b {{ display: block; font-size: .9rem; }}
  .celda small {{ color: var(--terciario); font-size: .72rem; }}
  .luces {{ margin-left: auto; display: flex; gap: 4px; align-items: center; }}
  .eje {{
    width: 20px; height: 20px; display: grid; place-items: center; font-size: .66rem;
    font-weight: 700; color: var(--acero); border: 1px solid rgba(102,123,137,.4);
  }}
  .eje.viva {{ color: var(--azul); background: var(--violeta); border-color: var(--violeta); }}
  .naranja {{ width: 8px; height: 8px; background: var(--naranja); border-radius: 50%; }}
  .alertas {{ display: grid; gap: 10px; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }}
  .alerta {{ background: var(--elevada); border: 1px solid rgba(198,198,197,.12); padding: 14px 16px; }}
  .alerta header {{ display: flex; justify-content: space-between; gap: 10px; font-size: .8rem; }}
  .alerta header span {{ color: var(--terciario); }}
  .hecho {{ margin: 10px 0 6px; }}
  .meta {{ color: var(--secundario); font-size: .82rem; margin: 0 0 10px; }}
  .disenso {{
    border-left: 3px solid var(--violeta); padding-left: 10px; margin: 0;
    font-size: .82rem; color: var(--secundario);
  }}
  .disenso.pendiente {{ border-left-color: var(--acero); }}
  ul.calendario {{ list-style: none; margin: 0; padding: 0; font-size: .86rem; }}
  ul.calendario li {{
    display: flex; gap: 10px; align-items: baseline; padding: 7px 0;
    border-bottom: 1px solid rgba(198,198,197,.1);
  }}
  ul.calendario span {{ margin-left: auto; font-size: .72rem; }}
  .ok {{ color: var(--violeta); }}
  .porconf {{ color: var(--terciario); }}
  .vacio {{ color: var(--terciario); }}
  footer {{
    max-width: 1180px; margin: 40px auto 0; padding-top: 16px; font-size: .78rem;
    color: var(--acero); border-top: 1px solid rgba(198,198,197,.14);
  }}
  @media (max-width: 480px) {{ .banda {{ padding: 14px; }} }}
</style>
</head>
<body>
<div class="banda">
  <h1>FEMÓNOE</h1>
  <p>Alerta temprana para los 33 Estados de América Latina y el Caribe, con probabilidad
     declarada, disenso publicado y registro público de aciertos.</p>
</div>
<main>
  <div class="estado">
    <span><b>{vigentes}</b> alertas vigentes · tope de {tope} nuevas por semana</span>
    <span>Marcador: {marca}</span>
    <span>Última corrida del robot: <b>{corrida}</b></span>
    <span>Umbrales v{version}</span>
  </div>

  <h2>Los 33 Estados</h2>
  <div class="mosaico">{celdas}</div>

  <h2>Alertas</h2>
  <div class="alertas">{tarjetas}</div>

  <h2>Calendario institucional</h2>
  <ul class="calendario">{fechas}</ul>
</main>
<footer>
  Equipo de Análisis · Fundación Sherman Kent — página generada el {hoy}.
  Uso interno hasta la Beta del 20 de octubre de 2026. Ninguna alerta se publica
  sin el dictamen del décimo hombre al lado ni sin la curaduría de la dirección.
</footer>
</body>
</html>
"""


if __name__ == "__main__":
    construir()
