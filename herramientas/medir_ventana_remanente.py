#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""Cuánta ventana le quedaba a cada alerta el día que la casa la publicó.

**POR QUÉ EXISTE.** El 30/12/2026 el décimo hombre pidió, en el dictamen de
`2026-12-09-HND-S`, que la casa fijara un mínimo de ventana remanente por debajo
del cual una pieza no se publica. La Oficina concedió la necesidad y **se negó a
inventar el número**: un umbral que no sale de medir lo que la casa hizo de
verdad es una cifra de autor, y la casa no emite juicios por criterio del
analista. El mismo día, el dictamen de `2026-12-12-PRY-I` mató una segunda pieza
con el mismo argumento —cuatro días hábiles de vigencia efectiva—, de modo que la
deuda pasó a ser la primera de la lista. Esto la salda del lado del dato.

**ESTO NO FIJA EL UMBRAL.** Mide y muestra. El número lo pone la dirección, que
es la que carga con lo que se publica y lo que no.

**QUÉ MIDE, Y POR QUÉ ASÍ.** Para cada alerta que llegó a publicarse, los días
que iban desde la publicación hasta el vencimiento del juicio. Dos cuentas, no
una:

    calendario   las fechas que quedaban, sin más
    hábiles      las que caen de lunes a viernes

La segunda está porque el 30/12/2026 la Oficina concedió, dos veces en el día,
que había contado fechas de calendario donde el hecho exigía días de despacho:
una alerta que se resuelve contra un acto administrativo no se juega los
domingos. **Lo que esta cuenta NO sabe son los feriados nacionales de cada
Estado**, y son treinta y tres calendarios distintos. Por eso la columna de
hábiles es un techo, nunca un piso: los días efectivos son esos o menos.

**DE DÓNDE SALE LA FECHA DE PUBLICACIÓN.** Del campo `publicada` cuando está, y
de `curaduria.fecha` cuando no —las dos primeras ediciones de diciembre se
curaron y publicaron en el mismo acto y sólo dejaron la segunda—. Cuando las dos
están y no coinciden, la herramienta lo dice y no elige por su cuenta: ese
desacuerdo es un hallazgo, no un detalle de carga.

**LO QUE QUEDA FUERA DE LA MEDICIÓN, Y SE DECLARA.** `juicio.vence` es el
vencimiento del juicio, que en varias piezas no es el fin de la ventana que el
criterio observa —`2026-12-12-PRY-I` rotula veintiún días sobre quince fechas de
observación, y está asentado en su propio expediente—. Donde las dos difieren,
esta cuenta mide la más larga de las dos, así que el remanente real es ése o
menos. Corregirlo exige que cada expediente registre la ventana observada en un
campo propio, y hasta hoy sólo esa pieza lo tiene.
"""

import datetime
import glob
import io
import json
import os
import statistics
import sys

ALERTAS = "alertas"
DERIVADOS = ("-contexto.json", "-dictamen.json", "-indicadores.json",
             "-dictamen-1.json", "-evaluacion.json")


def _fecha(x):
    try:
        return datetime.date.fromisoformat(str(x)[:10])
    except (TypeError, ValueError):
        return None


def _habiles(desde, hasta):
    """Fechas de lunes a viernes en (desde, hasta], sin contar el día de salida.

    No cuenta el día de la publicación: lo que se mide es el tiempo que la
    alerta tiene POR DELANTE, y el día en que sale ya se gastó en sacarla.
    """
    n = 0
    d = desde + datetime.timedelta(days=1)
    while d <= hasta:
        if d.weekday() < 5:
            n += 1
        d += datetime.timedelta(days=1)
    return n


def medir(raiz="."):
    filas, sin_fecha, discrepancias = [], [], []
    patron = os.path.join(raiz, ALERTAS, "*.json")
    for f in sorted(glob.glob(patron)):
        if f.endswith(DERIVADOS):
            continue
        try:
            d = json.loads(io.open(f, encoding="utf-8").read())
        except (json.JSONDecodeError, OSError):
            continue
        cur = d.get("curaduria") or {}
        if not isinstance(cur, dict) or not cur.get("fecha"):
            continue                      # nunca pasó por curaduría: no se publicó
        if d.get("estado") not in ("publicada", "vencida"):
            continue

        pub_campo = _fecha(d.get("publicada"))
        pub_cur = _fecha(cur.get("fecha"))
        if pub_campo and pub_cur and pub_campo != pub_cur:
            discrepancias.append((d.get("id"), str(pub_campo), str(pub_cur)))
        pub = pub_campo or pub_cur
        vence = _fecha((d.get("juicio") or {}).get("vence"))
        nace = _fecha(d.get("nace"))
        if not pub or not vence:
            sin_fecha.append(d.get("id"))
            continue

        total = (vence - nace).days if nace else None
        filas.append({
            "id": d.get("id"),
            "publicada": pub,
            "vence": vence,
            "calendario": (vence - pub).days,
            "habiles": _habiles(pub, vence),
            "ventana_total": total,
            "corrido_al_publicar": (pub - nace).days if nace else None,
            "resultado": ((d.get("resultado") or {}).get("valor")
                          if isinstance(d.get("resultado"), dict) else None),
        })
    return filas, sin_fecha, discrepancias


def informe(raiz="."):
    filas, sin_fecha, discrepancias = medir(raiz)
    print()
    print("  VENTANA REMANENTE DE LO PUBLICADO")
    print("  lo que le quedaba a cada pieza el día que salió")
    print()
    if not filas:
        print("    No hay ninguna alerta publicada que se pueda medir.")
        print("    Eso NO quiere decir que el remanente esté bien: quiere decir")
        print("    que no hay con qué fijar un umbral. No se inventa uno.")
        return 0

    print("    %-20s %10s %7s %7s   %-8s %s"
          % ("alerta", "publicada", "calend", "hábil", "de", "cerró"))
    for r in sorted(filas, key=lambda x: x["habiles"]):
        print("    %-20s %10s %7d %7d   %-8s %s"
              % (r["id"], r["publicada"], r["calendario"], r["habiles"],
                 ("%d/%d" % (r["corrido_al_publicar"], r["ventana_total"])
                  if r["ventana_total"] is not None else "?"),
                 r["resultado"] or "—"))

    cal = [r["calendario"] for r in filas]
    hab = [r["habiles"] for r in filas]
    print()
    print("    %d pieza(s) medida(s)" % len(filas))
    print("      calendario   piso %d · mediana %.1f · techo %d"
          % (min(cal), statistics.median(cal), max(cal)))
    print("      hábiles      piso %d · mediana %.1f · techo %d"
          % (min(hab), statistics.median(hab), max(hab)))
    print("      la columna «de» dice cuántos días de la ventana ya habían")
    print("      corrido al publicar, sobre el total de la ventana.")

    porres = {}
    for r in filas:
        porres.setdefault(r["resultado"] or "—", []).append(r["habiles"])
    print()
    print("    hábiles remanentes según cómo cerró:")
    for k in sorted(porres):
        v = porres[k]
        print("      %-14s %d pieza(s) · piso %d · mediana %.1f"
              % (k, len(v), min(v), statistics.median(v)))

    print()
    print("    LO QUE ESTA MEDICIÓN NO SABE, y hay que decirlo antes de que")
    print("    alguien use estos números como si fueran el umbral:")
    print("      · los feriados nacionales de cada Estado. La columna de hábiles")
    print("        es un TECHO: los días de despacho reales son esos o menos.")
    print("      · `vence` es el vencimiento del juicio y en varias piezas es más")
    print("        largo que la ventana que el criterio observa, así que el")
    print("        remanente real es el medido o menos, nunca más.")
    if sin_fecha:
        print("      · sin fecha utilizable: %s" % ", ".join(sorted(sin_fecha)))
    if discrepancias:
        print()
        print("    OJO · `publicada` y `curaduria.fecha` no coinciden:")
        for i, a, b in discrepancias:
            print("      %s: publicada %s · curaduría %s" % (i, a, b))
        print("    No se eligió por cuenta propia. Eso se resuelve mirando el")
        print("    libro de curaduría, no promediando dos fechas.")
    print()
    print("    EL UMBRAL NO SALE DE ACÁ. Esto es el dato; el mínimo lo fija la")
    print("    dirección, que es la que carga con lo que se publica y lo que no.")
    return 0


if __name__ == "__main__":
    raiz = sys.argv[1] if len(sys.argv) > 1 else "."
    sys.exit(informe(raiz))
