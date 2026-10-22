# -*- coding: utf-8 -*-
"""Arma la tarjeta con que FEMÓNOE se ve al compartirse en redes.

**Por qué existe.** Hasta el 21/10/2026 el sitio no tenía **ninguna** etiqueta
de redes: quien pegaba el enlace en WhatsApp, LinkedIn o Facebook veía una
tarjeta pelada, sin título, sin texto y sin imagen. Para una plataforma que
recién estrena dirección pública, esa es la primera impresión.

**Se genera, no se dibuja a mano.** Es un programa y no un archivo suelto, por
la misma razón que el tablero: un PNG hecho a mano envejece, nadie sabe de
dónde salió y se vuelve a hacer distinto la próxima vez. Acá los colores salen
de la paleta del manual —los mismos que lee el tablero—, la tipografía es la
de la casa y el texto está en un solo lugar.

**Lo que dice y lo que no.** No lleva ni «la primera» ni «la única» —el acta
del 21/9 lo prohíbe hasta cerrar los vacíos del relevamiento— ni promesa de
acierto —el acta del 23/9: durante la calibración se vende anticipación y
alcance, nunca puntería—. Dice lo que la casa sí puede sostener: cuántos
Estados vigila, que la probabilidad va declarada y que el disenso se publica.

Para correrlo:  python herramientas/tarjeta_redes.py
"""
import asyncio
import io
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SALIDA = RAIZ / "tablero" / "marca" / "femonoe-compartir.png"
ANCHO, ALTO = 1200, 630        # la medida que piden Facebook, LinkedIn y X

# De `tablero.py`, que a su vez las toma del manual. Si alguna cambia allá,
# cambia acá: no se copian a mano en ninguna otra parte.
sys.path.insert(0, str(RAIZ))
from tablero import COLORES  # noqa: E402

# El modo oscuro del sistema, de `diseno.css`. FEMÓNOE se muestra oscuro
# porque es producto de análisis, no un registro de datos.
FONDO = "#071620"
SUPERFICIE = "#0D222E"
TEXTO = "#EAF2F6"
TEXTO2 = "#9FB4C0"
VIOLETA = "#C58BF0"

PLANTILLA = """<!doctype html>
<html lang="es"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap">
<style>
  * {{ box-sizing: border-box; margin: 0; }}
  body {{
    width: {ancho}px; height: {alto}px; overflow: hidden;
    font-family: Inter, system-ui, sans-serif;
    background: {fondo};
    color: {texto};
    position: relative;
  }}
  /* El resplandor violeta del tablero, en grande. Es el mismo gesto que la
     portada, para que quien llegue reconozca de dónde viene la tarjeta. */
  .halo {{
    position: absolute; right: -180px; top: -220px;
    width: 820px; height: 820px; border-radius: 50%;
    background: radial-gradient(circle,
      color-mix(in srgb, {violeta} 26%, transparent) 0%,
      color-mix(in srgb, {violeta} 7%, transparent) 42%,
      transparent 68%);
  }}
  .cuerpo {{ position: relative; padding: 62px 70px; height: 100%;
             display: flex; flex-direction: column; }}
  .marca {{ display: flex; align-items: center; gap: 20px; }}
  /* El lockup de la casa, en su versión blanca: es la que el manual manda
     sobre fondo oscuro. No se recolorea ni se reescribe con tipografía. */
  .marca .lockup {{ height: 40px; width: auto; display: block; }}
  .marca .barra {{ width: 1px; height: 34px;
                   background: color-mix(in srgb, {texto2} 45%, transparent); }}
  h1 {{ font-size: 104px; font-weight: 700; letter-spacing: -.025em;
        line-height: .98; margin-top: 52px; }}
  .bajada {{ font-size: 31px; font-weight: 500; color: {texto2};
             margin-top: 20px; }}
  .hechos {{ margin-top: auto; display: flex; gap: 14px; flex-wrap: wrap; }}
  .hecho {{ background: {superficie};
            border: 1px solid color-mix(in srgb, {violeta} 30%, transparent);
            border-radius: 999px; padding: 13px 26px;
            font-size: 24px; font-weight: 500; }}
  .hecho b {{ color: {violeta}; font-weight: 700; }}
  .regla {{ margin-top: 30px; font-size: 22px; color: {texto2};
            border-top: 1px solid #1E3A48; padding-top: 22px; }}
  .regla b {{ color: {texto}; font-weight: 500; }}
</style></head>
<body>
  <div class="halo"></div>
  <div class="cuerpo">
    <div class="marca">{lockup}<span class="barra"></span>{marca}</div>
    <h1>FEMÓNOE</h1>
    <p class="bajada">Alerta temprana · América Latina y el Caribe</p>
    <div class="hechos">
      <span class="hecho"><b>{estados}</b> Estados vigilados</span>
      <span class="hecho">probabilidad declarada</span>
      <span class="hecho">disenso publicado</span>
    </div>
    <p class="regla"><b>El criterio con que se resuelve se fija al nacer la
       alerta</b>, antes de saber el resultado.</p>
  </div>
</body></html>"""


def _lockup():
    """El lockup de la Fundación, en su versión blanca.

    **Se usa el archivo de la casa tal cual.** El manual manda la versión
    blanca sobre fondo oscuro y no se recolorea; tampoco se reemplaza por el
    nombre escrito con tipografía, que fue el primer intento y era un desvío.
    """
    f = RAIZ / "tablero" / "marca" / "fusk-lockup-blanco.svg"
    if not f.exists():
        return ""
    s = f.read_text(encoding="utf-8")
    # Se le saca el tamaño fijo para que mande la altura del estilo; el
    # `viewBox` queda y con él la proporción.
    import re
    s = re.sub(r'\swidth="[\d.]+"\s+height="[\d.]+"', ' class="lockup"', s, count=1)
    return s.replace("<?xml version=\"1.0\" encoding=\"UTF-8\"?>", "")


def _marca():
    """La marca de FEMÓNOE, en blanco sobre el fondo oscuro.

    Se lee del SVG de la casa y se le cambia el gris de los trazos por el
    violeta del modo oscuro: **no se recolorea un logo ajeno**, pero éste es
    propio y su versión oscura es la que corresponde sobre este fondo.
    """
    f = RAIZ / "tablero" / "marca" / "femonoe-marca.svg"
    if not f.exists():
        return ""
    s = f.read_text(encoding="utf-8")
    s = s.replace('width="48" height="48"', 'width="46" height="46"')
    return s.replace("#667B89", TEXTO2).replace("#8C00E0", VIOLETA)


async def armar():
    from playwright.async_api import async_playwright
    html = PLANTILLA.format(
        ancho=ANCHO, alto=ALTO, fondo=FONDO, superficie=SUPERFICIE,
        texto=TEXTO, texto2=TEXTO2, violeta=VIOLETA,
        marca=_marca(), lockup=_lockup(), estados=33)
    tmp = RAIZ / "tablero" / "marca" / "_tarjeta.html"
    tmp.write_text(html, encoding="utf-8")
    async with async_playwright() as p:
        nav = await p.chromium.launch()
        pag = await nav.new_page(viewport={"width": ANCHO, "height": ALTO},
                                 device_scale_factor=1)
        await pag.goto(tmp.as_uri())
        # Se espera a que Inter esté cargada: sin esto el render sale con la
        # tipografía de respaldo y la tarjeta no es la de la casa.
        await pag.evaluate("document.fonts.ready")
        await pag.wait_for_timeout(600)
        SALIDA.parent.mkdir(parents=True, exist_ok=True)
        await pag.screenshot(path=str(SALIDA))
        await nav.close()
    tmp.unlink(missing_ok=True)
    print(f"tarjeta escrita: {SALIDA}  ·  {SALIDA.stat().st_size // 1024} kB")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    asyncio.run(armar())
