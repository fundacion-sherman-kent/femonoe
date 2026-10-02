# -*- coding: utf-8 -*-
"""Vigía de organismos · el juez del alambre de trampa (señal G-7).

**El reparto.** El Worker de Cloudflare (`vigia/worker.js`) mira las autoridades
electorales cada dos minutos y dice únicamente «algo se movió». No puede decir
más: el plan gratuito le da 10 ms de procesador por corrida. Este programa es el
que lee, compara y decide si lo que se movió importa. La división no es
prolijidad: es la regla de la casa. **Se automatiza el proceso, nunca el
juicio.**

**Qué hace, en orden.**
  1. Retira del vigía las novedades pendientes. No las borra todavía.
  2. De cada organismo que se movió, trae la portada y saca sus titulares.
  3. Los compara con la instantánea guardada y queda con **los titulares
     nuevos**, textuales.
  4. Un titular nuevo que menciona vocabulario de calendario electoral
     —convocatoria, cronograma, postergación, segunda vuelta— sale como hecho
     con fuente y hora. Los demás quedan registrados como movimiento sin señal,
     que también es dato: un organismo que publica y no publica fechas es un
     organismo que no publicó la fecha.
  5. Recién entonces confirma al vigía que lo guardó, y el vigía lo borra.

**Lo que este colector NO hace.** No interpreta. Un titular que dice
«Resolución 1234/2026» entra como lo que es: un titular publicado por el
organismo tal día. Qué significa lo decide la Oficina, y si decide algo, lo
decide con una técnica declarada.

**Lo que todavía no está medido.** La *sensibilidad*: que el vigía dispare ante
una publicación real. Lo que se midió el 2/10/2026 es lo contrario —que no
dispara sin motivo, 13 de 15 organismos quietos en tres pasadas—. Hasta que
pase la primera publicación verificada, la sensibilidad es un vacío declarado.

**Si el vigía no está desplegado**, este programa no falla: avisa y se va. La
corrida diaria no se pone en rojo por una capa que la dirección todavía no
autorizó.
"""
import json
import os
import re
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

from comun import UA, guardar_eventos, guardar_serie, pedir

RAIZ = Path(__file__).resolve().parent.parent
VIGIA = RAIZ / "vigia"
INSTANTANEAS = VIGIA / "instantaneas"
TOPE_CUERPO = 300 * 1024
TOPE_PIEZA = 400
MINIMO_TITULAR = 8

# Vocabulario de calendario electoral. No es una lista de temas de interés: es
# la lista de palabras con las que un organismo electoral anuncia o mueve una
# fecha. Se mantiene corta a propósito —cada palabra de más es un falso
# positivo— y se escribe sin tildes porque la comparación va sin tildes.
CALENDARIO = (
    "convocatoria", "convoca", "cronograma", "calendario electoral",
    "fecha de la eleccion", "fecha de las elecciones", "dia de la eleccion",
    "postergacion", "posterga", "aplazamiento", "aplaza", "suspension de",
    "segunda vuelta", "balotaje", "ballotage", "eleccion extraordinaria",
    "elecciones generales", "elecciones nacionales", "comicios",
    "inscripcion de candidat", "cierre de listas", "padron electoral",
)

ETIQUETA = re.compile(r"<[^>]+>")
ESPACIOS = re.compile(r"\s+")
TITULO = re.compile(r"<h[1-4][^>]*>(.{1,%d}?)</h[1-4]>" % TOPE_PIEZA, re.I | re.S)
ENLACE = re.compile(r"<a\b[^>]*>(.{1,%d}?)</a>" % TOPE_PIEZA, re.I | re.S)
SIN_TILDE = str.maketrans("áéíóúüñÁÉÍÓÚÜÑ", "aeiouunAEIOUUN")


def titulares(html: str) -> list:
    """Los titulares de una portada, textuales y sin repetir.

    No tiene que coincidir con la huella del Worker, y a propósito: el Worker
    compara su huella sólo contra sí misma. Dos huellas que se creen iguales y
    no lo son ya costaron una medición falsa en la señal de coordinación el
    27/9/2026, y ese defecto no se repite por no necesitarlo.
    """
    vistos, salida = set(), []
    for patron in (TITULO, ENLACE):
        for cruda in patron.findall(html):
            t = ESPACIOS.sub(" ", ETIQUETA.sub(" ", cruda)).strip()
            if len(t) > MINIMO_TITULAR and t.lower() not in vistos:
                vistos.add(t.lower())
                salida.append(t)
    return salida


def menciona_calendario(titular: str) -> str | None:
    plano = titular.translate(SIN_TILDE).lower()
    for palabra in CALENDARIO:
        if palabra in plano:
            return palabra
    return None


def _llamar(url: str, ruta: str, clave: str, cuerpo: dict | None = None):
    datos = json.dumps(cuerpo or {}).encode("utf-8")
    req = urllib.request.Request(url.rstrip("/") + ruta, data=datos, method="POST",
                                 headers={"Authorization": f"Bearer {clave}",
                                          "Content-Type": "application/json",
                                          "User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode("utf-8", "replace"))


def instantanea(clave: str) -> dict:
    a = INSTANTANEAS / f"{clave}.json"
    return json.loads(a.read_text(encoding="utf-8")) if a.exists() else {}


def guardar_instantanea(clave: str, titulares_: list, cuando: str) -> None:
    INSTANTANEAS.mkdir(parents=True, exist_ok=True)
    (INSTANTANEAS / f"{clave}.json").write_text(json.dumps(
        {"clave": clave, "visto": cuando, "titulares": titulares_},
        ensure_ascii=False, indent=1), encoding="utf-8")


def configuracion():
    archivo = VIGIA / "url.txt"
    clave = os.environ.get("WA_ROBOT_CLAVE", "")
    if not archivo.exists():
        print("Vigía: no está desplegado (falta vigia/url.txt). "
              "Se despliega con el flujo «desplegar el vigía de organismos».")
        return None, None
    if not clave:
        print("Vigía: falta la clave WA_ROBOT_CLAVE en el entorno. No se retira nada.")
        return None, None
    return archivo.read_text(encoding="utf-8").strip(), clave


def estado():
    url, clave = configuracion()
    if not url:
        return
    d = _llamar(url, "/estado", clave)
    ub = d.get("ultimo_barrido") or {}
    print(f"Último sello de barrido: {ub.get('cuando') or 'ninguno'} · "
          f"pendientes de retirar: {d.get('pendientes')}")
    # El sello se escribe una corrida de cada cinco, pero lleva el resultado de
    # las que miró. Se imprime, porque es la única prueba directa de que el
    # disparador corrió y de qué le contestó cada organismo.
    for m in ub.get("mirados", []):
        detalle = f" · {m.get('detalle')}" if m.get("detalle") else ""
        print(f"  en ese barrido · {m.get('clave')}: {m.get('estado')}{detalle}")
    padron = d.get("padron", [])
    print(f"\n{'organismo':<10}{'último visto':<26}{'qué contestó':<36}nombre")
    for p in padron:
        # 26 de ancho porque una marca de tiempo ISO mide 24: con 22 la columna
        # se comía la siguiente y el informe salía ilegible.
        res = p.get("resultado") or "—"
        if p.get("ruidosa"):
            res += " · RUIDOSA"
        print(f"{(p.get('clave') or p['iso3']):<10}{(p.get('visto') or '—'):<26}"
              f"{res:<36}{p.get('organismo', '')}")

    def _clave(p):
        return p.get("clave") or p["iso3"]

    nunca = [_clave(p) for p in padron if not p.get("visto")]
    fallan = [_clave(p) for p in padron if p.get("visto")
              and str(p.get("resultado") or "").startswith(("HTTP", "no respondió",
                                                            "vino sin titulares", "ruidosa"))]
    vigilados = [_clave(p) for p in padron if p.get("titulares")]
    print(f"\nVigilados con huella propia: {len(vigilados)} de {len(padron)}")
    if fallan:
        print(f"Le cierran la puerta al vigía: {', '.join(fallan)}. **Mirados y "
              f"rechazados, no ausentes**: varios de estos sitios abren "
              f"normalmente en un navegador y sólo rechazan a la máquina. Pasan "
              f"a la revisión diaria.")
    if nunca:
        print(f"Sin mirar todavía: {', '.join(nunca)}. El padrón entero tarda "
              f"media hora en barrerse; si alguno sigue así después de una hora, "
              f"su huella no entra en los 10 ms.")


def main():
    url, clave = configuracion()
    if not url:
        return
    try:
        pendientes = _llamar(url, "/novedades", clave).get("novedades", [])
    except (urllib.error.HTTPError, urllib.error.URLError, TimeoutError, OSError) as e:
        print(f"Vigía: no se pudo retirar ({type(e).__name__}). No se toca nada.")
        return
    if not pendientes:
        print("Vigía: sin novedades. El padrón quedó quieto desde la última corrida.")
        return

    hoy = datetime.now(timezone.utc).date().isoformat()
    eventos, por_pais, confirmadas, sin_senal = [], {}, [], []
    for n in pendientes:
        iso3 = n.get("iso3")
        # `clave` identifica al organismo; `iso3`, al Estado al que se le
        # atribuye el hecho. México tiene dos organismos y un solo iso3.
        clave_org = n.get("clave") or iso3
        try:
            html = pedir(n["sitio"], segundos=60)[:TOPE_CUERPO].decode("utf-8", "replace")
        except Exception as e:  # noqa: BLE001 — un organismo que falla no tumba la corrida
            print(f"  {clave_org}: se movió pero no respondió al leerlo ({type(e).__name__}). "
                  f"Queda pendiente para la próxima.")
            continue

        ahora = titulares(html)
        if not ahora:
            print(f"  {clave_org}: se movió y la portada vino sin titulares. No se juzga.")
            confirmadas.append(n["llave"])
            continue

        previos = {t.lower() for t in instantanea(clave_org).get("titulares", [])}
        nuevos = [t for t in ahora if t.lower() not in previos]
        guardar_instantanea(clave_org, ahora, n.get("cuando", hoy))
        confirmadas.append(n["llave"])
        # La serie va por Estado: dos organismos del mismo Estado suman.
        por_pais[iso3] = por_pais.get(iso3, 0) + len(nuevos)

        if not previos:
            print(f"  {clave_org}: primera instantánea, {len(ahora)} titulares. "
                  f"No se declara cambio contra la nada.")
            continue

        for t in nuevos:
            palabra = menciona_calendario(t)
            if not palabra:
                sin_senal.append((iso3, t))
                continue
            eventos.append({
                # El identificador lleva la hora del vigía, no la de la corrida:
                # así dos corridas que vean lo mismo no lo cuentan dos veces.
                "id": f"vigia-{clave_org}-{n.get('cuando', hoy)}-{abs(hash(t.lower())) % 10**10}",
                "fecha": str(n.get("cuando", hoy))[:10],
                "iso3": iso3, "senal": "vigia_organismo",
                "detalle": f"«{t[:220]}» — publicado por {n.get('organismo', 'el organismo')}; "
                           f"coincide con «{palabra}»",
                "fuente": n.get("organismo", "autoridad electoral"),
                "url": n.get("sitio", "")})
        print(f"  {clave_org}: {len(nuevos)} titulares nuevos, "
              f"{sum(1 for e in eventos if e['iso3'] == iso3)} con vocabulario de calendario")

    guardar_serie("vigia_titulares_nuevos", [(hoy, iso3, n) for iso3, n in por_pais.items()])
    guardar_eventos("vigia_organismo", eventos)

    # Se confirma recién ahora. Si la corrida se cayó antes de esta línea, las
    # novedades siguen en el vigía y la corrida siguiente las vuelve a tomar.
    if confirmadas:
        try:
            borradas = _llamar(url, "/visto", clave, {"llaves": confirmadas}).get("borradas")
            print(f"Confirmadas y borradas del vigía: {borradas}")
        except (urllib.error.HTTPError, urllib.error.URLError, TimeoutError, OSError) as e:
            print(f"Vigía: se procesó todo pero no se pudo confirmar ({type(e).__name__}). "
                  f"La próxima corrida lo verá de nuevo; los hechos no se duplican "
                  f"porque el identificador lleva la hora del vigía.")

    print(f"Vigía: {len(pendientes)} organismos se movieron · "
          f"{len(eventos)} hechos de calendario · "
          f"{len(sin_senal)} titulares nuevos sin vocabulario de calendario")
    for iso3, t in sin_senal[:10]:
        print(f"    sin señal · {iso3} · {t[:110]}")


if __name__ == "__main__":
    if "--estado" in sys.argv:
        estado()
    else:
        main()
