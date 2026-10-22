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

**Por qué está centrada, que no es una decisión estética.** WhatsApp no
muestra la tarjeta ancha: **la recorta a un cuadrado por el centro**. Medido el
21/10/2026 sobre la primera versión, que tenía el texto alineado a la
izquierda: de los 1200 px de ancho, WhatsApp se queda con los de 285 a 915 y
**descarta el 48 %**. El título arrancaba en x≈70, así que en el teléfono se
leía «ÓNOE». Por eso **todo lo que importa vive en una columna de 620 px al
medio**: así funciona entera en LinkedIn, Facebook y X, y funciona recortada en
WhatsApp.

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
  /* El resplandor violeta del tablero, centrado como el resto. */
  .halo {{
    position: absolute; left: 50%; top: -340px; transform: translateX(-50%);
    width: 1000px; height: 1000px; border-radius: 50%;
    background: radial-gradient(circle,
      color-mix(in srgb, {violeta} 22%, transparent) 0%,
      color-mix(in srgb, {violeta} 6%, transparent) 44%,
      transparent 68%);
  }}
  /* **La columna de 620 px.** Es la medida del recorte cuadrado de WhatsApp
     menos un margen: todo lo que esté acá adentro sobrevive al recorte. */
  .cuerpo {{
    position: relative; height: 100%; width: 620px; margin: 0 auto;
    display: flex; flex-direction: column; align-items: center;
    justify-content: center; text-align: center; gap: 0;
  }}
  .marca {{ display: flex; align-items: center; justify-content: center;
            gap: 18px; }}
  .marca .lockup {{ height: 34px; width: auto; display: block; }}
  .marca .barra {{ width: 1px; height: 30px;
                   background: color-mix(in srgb, {texto2} 45%, transparent); }}
  h1 {{ font-size: 92px; font-weight: 700; letter-spacing: -.025em;
        line-height: 1; margin-top: 34px; }}
  .bajada {{ font-size: 26px; font-weight: 500; color: {texto2};
             margin-top: 16px; }}
  .hechos {{ margin-top: 36px; font-size: 21px; font-weight: 500;
             color: {texto}; line-height: 1.9; }}
  .hechos b {{ color: {violeta}; font-weight: 700; }}
  .hechos .sep {{ color: color-mix(in srgb, {texto2} 60%, transparent);
                  margin: 0 10px; }}
  .regla {{ margin-top: 34px; font-size: 19px; color: {texto2};
            line-height: 1.5; border-top: 1px solid #1E3A48;
            padding-top: 20px; width: 100%; }}
  .regla b {{ color: {texto}; font-weight: 500; }}
</style></head>
<body>
  <div class="halo"></div>
  <div class="cuerpo">
    <div class="marca">{lockup}<span class="barra"></span>{marca}</div>
    <h1>FEMÓNOE</h1>
    <p class="bajada">Alerta temprana · América Latina y el Caribe</p>
    <p class="hechos"><b>{estados}</b> Estados vigilados<span class="sep">·</span>probabilidad declarada<br>disenso publicado<span class="sep">·</span>marcador público de aciertos</p>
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
    _control_del_recorte()


def _control_del_recorte():
    """Guarda el cuadrado del centro, que es lo único que muestra WhatsApp.

    **No es un extra: es el control.** La primera versión de esta tarjeta se
    veía bien en el escritorio y en el teléfono decía «ÓNOE», porque nadie
    había mirado el recorte. Esta copia se guarda al lado para poder mirarlo
    siempre, y **no se publica**: el paso de publicación la deja afuera por el
    nombre.
    """
    try:
        from PIL import Image
    except ImportError:
        print("  (sin Pillow: no se pudo guardar el recorte de control)")
        return
    im = Image.open(SALIDA)
    a, h = im.size
    lado = min(a, h)
    x0 = (a - lado) // 2
    recorte = RAIZ / "tablero" / "marca" / "_control-recorte-whatsapp.png"
    im.crop((x0, 0, x0 + lado, lado)).save(recorte)
    print(f"control del recorte: {recorte.name}  ·  {lado}×{lado} "
          f"(WhatsApp descarta {x0} px por lado)")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    asyncio.run(armar())
