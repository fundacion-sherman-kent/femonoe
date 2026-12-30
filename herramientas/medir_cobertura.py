# -*- coding: utf-8 -*-
"""Cuántas veces señalaría cada Estado, y por qué los mudos están mudos.

**La pregunta que vino a contestar.** La dirección preguntó el 26/10/2026 cómo
puede ser que no haya alertas en la mayoría de los Estados ni en las fronteras.
Medido ese día sobre el registro: **21 de 33 Estados nunca habían señalado** en
37 días, y las zonas transfronterizas **no habían señalado ni una vez**.

**Las dos cifras son de ese día y una de ellas ya venció.** El 19/11/2026 la
Frontera Haití–República Dominicana señaló por primera vez. Hasta el 29/12/2026
sigue siendo la única: una señal de zona en 98 días de registro, de 74 señales
en total, y ninguna alerta salió todavía de una zona. La cuenta viva no se
escribe acá —se cuenta en cada corrida, en `metodo.py`, función
`_zonas_declaradas()`, y la publican la página del método y la portada—.
Este encabezado narra la medición de octubre; no es el estado de hoy.

**Qué distingue este programa de mirar el registro.** El registro dice lo que
pasó en 37 días, que es poco para juzgar un sistema que busca rarezas. Acá se
corre la regla exacta del detector —piso, múltiplo, z robusto, Poisson con
mediana cero, y la persistencia de dos corridas— **hacia atrás sobre toda la
serie**, Estado por Estado. Eso contesta otra cosa: no cuántas veces señaló,
sino **cuántas veces señalaría por año si el mundo se repitiera**.

Un Estado puede estar mudo por tres razones distintas y sólo una es un defecto:

  *no alcanza*   Su máximo histórico no llega al piso o al múltiplo. La regla le
                 es inalcanzable: está mudo por construcción. **Es defecto.**
  *no persiste*  Cruza un día y al siguiente no. La persistencia lo descarta.
                 Puede ser correcto —un pico de un día suele ser ruido— o puede
                 estar tapando episodios cortos reales.
  *no pasó nada* Podría cruzar y no tuvo ocasión. **No es defecto.**

No escribe nada.
"""
import csv
import io
import json
import math
import statistics
import sys
from datetime import date, timedelta
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
CONF = json.loads((RAIZ / "umbrales.json").read_text(encoding="utf-8"))
C = CONF["comun"]
PADRON = json.loads((RAIZ / "padron.json").read_text(encoding="utf-8"))["estados"]


def _serie(nombre):
    d = {}
    f = RAIZ / "datos" / "series" / f"{nombre}.csv"
    if not f.exists():
        return d
    for r in csv.DictReader(io.open(f, encoding="utf-8")):
        d.setdefault(r["iso3"], {})[r["fecha"]] = float(r["valor"])
    return d


def _poisson_cola(k, lam):
    lam = max(lam, 0.1)
    termino, acumulado = math.exp(-lam), 0.0
    for i in range(int(k)):
        acumulado += termino
        termino *= lam / (i + 1)
        if acumulado >= 1:
            break
    return max(0.0, 1 - acumulado)


def _cruza(s, dia, reglas):
    v = s.get(dia.isoformat())
    base = [s[(dia - timedelta(days=k)).isoformat()]
            for k in range(1, C["dias_base"] + 1)
            if (dia - timedelta(days=k)).isoformat() in s]
    if v is None or len(base) < C["dias_base"] // 2 or v < reglas["piso"]:
        return False
    med = statistics.median(base)
    mad = statistics.median([abs(x - med) for x in base])
    if med == 0:
        return _poisson_cola(v, statistics.mean(base)) < C["poisson_p"]
    z = (v - med) / (1.4826 * mad) if mad else float("inf")
    return v >= reglas["veces_mediana"] * med and z >= reglas.get("z_robusto", 3)


def main():
    series = {n: (_serie(n), u) for n, u in (CONF.get("diarias") or {}).items()
              if u.get("familia") != "redes"}
    dias = sorted({d for s, _ in series.values() for v in s.values() for d in v})
    if not dias:
        raise SystemExit("no hay series")
    desde, hasta = date.fromisoformat(dias[0]), date.fromisoformat(dias[-1])
    total_dias = (hasta - desde).days or 1

    print(f"  Regla completa del detector, corrida hacia atrás sobre "
          f"{total_dias} días ({desde} a {hasta}).")
    print("  Excluida la familia `redes`, que todavía no corrobora.\n")
    print(f"  {'Estado':7s} {'cruza':>6s} {'persiste':>9s} {'por año':>8s}  diagnóstico")
    print("  " + "-" * 64)

    resumen = {"inalcanzable": [], "sin_persistir": [], "sin_ocasion": [], "vivo": []}
    for p in PADRON:
        iso = p["iso3"]
        sueltos = persistentes = 0
        alcanzable = False
        for nombre, (s, u) in series.items():
            serie_iso = s.get(iso) or {}
            if not serie_iso:
                continue
            if max(serie_iso.values(), default=0) >= u["piso"]:
                alcanzable = True
            fechas = sorted(serie_iso)
            for f in fechas:
                d = date.fromisoformat(f)
                if not _cruza(serie_iso, d, u):
                    continue
                sueltos += 1
                if _cruza(serie_iso, d - timedelta(days=1), u):
                    persistentes += 1
        por_anio = persistentes / total_dias * 365
        if not alcanzable:
            cual, nota = "inalcanzable", "no llega ni al piso: mudo por construcción"
        elif sueltos and not persistentes:
            cual, nota = "sin_persistir", f"cruzó {sueltos} día(s) suelto(s), nunca dos seguidos"
        elif not sueltos:
            cual, nota = "sin_ocasion", "podría cruzar y nunca tuvo ocasión"
        else:
            cual, nota = "vivo", "señalaría con regularidad"
        resumen[cual].append(iso)
        print(f"  {iso:7s} {sueltos:6d} {persistentes:9d} {por_anio:8.1f}  {nota}")

    print()
    for k, q in (("inalcanzable", "MUDOS POR CONSTRUCCIÓN (defecto)"),
                 ("sin_persistir", "los frena la persistencia de dos días"),
                 ("sin_ocasion", "podrían y no tuvieron ocasión"),
                 ("vivo", "señalan con regularidad")):
        v = resumen[k]
        print(f"  {q}: {len(v)}")
        if v:
            print(f"     {', '.join(v)}")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    raise SystemExit(main())
