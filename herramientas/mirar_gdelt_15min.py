# -*- coding: utf-8 -*-
"""¿El flujo de 15 minutos de GDELT es comparable con el archivo diario?

**Para qué.** La dirección fijó el 4/11/2026 que FEMÓNOE debe llegar a tiempo
real en cada uno de los 33 Estados. El colector de hechos lee los archivos
DIARIOS de GDELT y arranca por ayer, porque el archivo del día en curso no está
cerrado: eso le pone un piso de un día de atraso a gobernabilidad y seguridad,
que son los ejes que abren la mayoría de las alertas.

GDELT publica además un archivo cada 15 minutos. Antes de cambiar el colector
hay que contestar dos cosas que no se pueden suponer:

  1. **¿Están las columnas en el mismo lugar?** El colector saca el código raíz
     de la columna 28 y el país del nombre del lugar en la 50. Si el formato de
     15 minutos corrió las columnas, leerlo con los índices viejos no falla:
     escribe números equivocados, que es peor que no escribir.

  2. **¿Suman lo mismo?** Si el día en curso se arma sumando sus porciones de 15
     minutos y el histórico viene del archivo diario, las dos cosas tienen que
     estar en la misma escala. Si no lo están, el detector compararía la
     porción de hoy contra una base de días enteros, y eso **inventa desvíos o
     los tapa**. Es el criterio de aceptación del cambio, y se fija acá antes
     de medirlo.

No escribe nada en las series. Sólo mira y cuenta.
"""
import csv
import io
import re
import sys
import unicodedata
import zipfile
from datetime import date, datetime, timedelta
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RAIZ / "colectores"))
from comun import padron, pedir  # noqa: E402

MANIFIESTO = "http://data.gdeltproject.org/gdeltv2/lastupdate.txt"
PORCION = "http://data.gdeltproject.org/gdeltv2/{sello}.export.CSV.zip"
DIARIO = "http://data.gdeltproject.org/events/{fecha}.export.CSV.zip"
PROTESTA = ("14",)
VIOLENCIA = ("18", "19", "20")

# Dónde está cada cosa en cada formato. Medido, no recordado: el archivo de 15
# minutos trae 61 columnas y el diario 58, porque en el de 61 cada bloque
# geográfico lleva un campo más (el código ADM2). El código raíz cae en la 28
# en los dos; el nombre del lugar de la acción, en la 52 y en la 50.
COLUMNAS = {61: {"raiz": 28, "lugar": 52}, 58: {"raiz": 28, "lugar": 50}}


def _clave(nombre):
    t = unicodedata.normalize("NFD", nombre or "").lower()
    t = "".join(c for c in t if unicodedata.category(c) != "Mn")
    t = re.sub(r"[^a-z ]", " ", t)
    t = re.sub(r"\s+", " ", t).strip()
    return t[4:] if t.startswith("the ") else t


def _contar(url, nombres, blando=False):
    """(protestas, violencias, hechos, ancho). Devuelve None si el archivo falta."""
    try:
        crudo = pedir(url, segundos=120, intentos=2, espera=10)
    except Exception:  # noqa: BLE001
        if blando:
            return None
        raise
    z = zipfile.ZipFile(io.BytesIO(crudo))
    texto = io.TextIOWrapper(z.open(z.namelist()[0]), encoding="utf-8", errors="replace")
    prot = viol = total = 0
    ancho = 0
    for f in csv.reader(texto, delimiter="\t"):
        ancho = max(ancho, len(f))
        col = COLUMNAS.get(len(f))
        if not col:
            continue
        iso = nombres.get(_clave((f[col["lugar"]] or "").split(", ")[-1]))
        if not iso:
            continue
        total += 1
        raiz = (f[col["raiz"]] or "")[:2]
        if raiz in PROTESTA:
            prot += 1
        elif raiz in VIOLENCIA:
            viol += 1
    return prot, viol, total, ancho


def main():
    nombres = {_clave(p["nombre_en"]): p["iso3"] for p in padron()}
    dia = date.fromisoformat(sys.argv[1]) if len(sys.argv) > 1 else date.today() - timedelta(days=2)

    print(f"  Día cerrado que se compara: {dia}\n")
    d = _contar(DIARIO.format(fecha=dia.strftime("%Y%m%d")), nombres)
    print(f"  archivo DIARIO ({d[3]} columnas): {d[2]} hechos de la región "
          f"— protesta {d[0]}, violencia {d[1]}")

    sellos = [f"{dia.strftime('%Y%m%d')}{h:02d}{m:02d}00"
              for h in range(24) for m in (0, 15, 30, 45)]
    prot = viol = total = faltan = 0
    anchos = set()
    for i, s in enumerate(sellos, 1):
        r = _contar(PORCION.format(sello=s), nombres, blando=True)
        if r is None:
            faltan += 1
            continue
        prot += r[0]
        viol += r[1]
        total += r[2]
        anchos.add(r[3])
        if i % 24 == 0:
            print(f"     ... {i}/96 porciones, {total} hechos hasta ahora")
    print(f"\n  suma de las 96 PORCIONES ({sorted(anchos)} columnas): {total} hechos "
          f"— protesta {prot}, violencia {viol}")
    print(f"  porciones que faltaban en el servidor: {faltan}")

    if d[2]:
        print(f"\n  razón porciones/diario: total {total / d[2]:.2f} · "
              f"protesta {prot / d[0]:.2f} · violencia {viol / d[1]:.2f}"
              if d[0] and d[1] else "")
    print("\n  CRITERIO: para que el día en curso se pueda armar con porciones y\n"
          "  compararse contra el histórico diario, la razón tiene que dar ~1,00.\n"
          "  Si no da, el flujo de 15 minutos sirve para avisar pero NO para\n"
          "  alimentar la serie que juzga el detector.")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    raise SystemExit(main())
