# -*- coding: utf-8 -*-
"""Qué pasaría si Cloudflare escribiera también los días sin cortes.

**Para qué.** Verificando la primera corrida de la pasada liviana, el 5/11/2026,
apareció que `radar.py` escribe fila **sólo los días en que empezó un corte**:
un día sin cortes no queda en cero, no queda. Medido: 30 fechas en 433 días de
calendario, contra 445 de 445 de IODA. Corrida la regla del detector, que pide
al menos 14 de los 28 días previos presentes, la familia tiene **0 de 990
días-Estado con base usable**. La familia que se adoptó el 1/10 para ser la
segunda fuente del eje informativo nunca pudo producir una señal.

**El criterio de aceptación es el de la casa, fijado antes de medir**: todo
candidato se corre hacia atrás y debe **conservar Cuba 19–25/9 y Colombia
14–15/10**, o se rechaza. Y además se cuenta cuántas señales nuevas agrega por
año, porque la casa tiene un tope de cinco alertas nuevas por semana y una
sensibilidad que nadie puede procesar no es una mejora.

Corre la regla COMPLETA: piso, múltiplo, z robusto, cola de Poisson con mediana
cero —con la compuerta de madurez de la familia—, y la persistencia de dos
corridas seguidas.

No escribe nada. No toca el colector ni el detector.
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
FAM = CONF.get("familias", {})
PADRON = json.loads((RAIZ / "padron.json").read_text(encoding="utf-8"))["estados"]

DEBE_CONSERVAR = [("CUB", "entorno informativo", date(2026, 9, 19), date(2026, 9, 25)),
                  ("COL", "gobernabilidad", date(2026, 10, 14), date(2026, 10, 15))]


def _serie(nombre):
    d = {}
    f = RAIZ / "datos" / "series" / f"{nombre}.csv"
    if not f.exists():
        return d
    for r in csv.DictReader(io.open(f, encoding="utf-8")):
        d.setdefault(r["iso3"], {})[r["fecha"]] = float(r["valor"])
    return d


def _con_ceros(serie):
    """Lo que escribiría el colector arreglado: fila para TODOS los días.

    La ventana es la que ya cubre la serie, del primer día al último. Fuera de
    ese tramo no se inventa nada: un día que la fuente no contestó no es un
    cero, y ése fue el reparo que enseñó ACLED.
    """
    dias = sorted({f for v in serie.values() for f in v})
    if not dias:
        return serie
    a, b = date.fromisoformat(dias[0]), date.fromisoformat(dias[-1])
    todos = [(a + timedelta(days=k)).isoformat() for k in range((b - a).days + 1)]
    return {p["iso3"]: {f: (serie.get(p["iso3"]) or {}).get(f, 0.0) for f in todos}
            for p in PADRON}


def _madura(familia, dia):
    ficha = FAM.get(familia)
    if not isinstance(ficha, dict) or not ficha.get("desde"):
        return True
    try:
        desde = date.fromisoformat(ficha["desde"])
    except ValueError:
        return True
    return (dia - desde).days >= FAM.get("dias_para_corroborar", 60)


def _poisson(k, lam):
    lam = max(lam, 0.1)
    t, a = math.exp(-lam), 0.0
    for i in range(int(k)):
        a += t
        t *= lam / (i + 1)
        if a >= 1:
            break
    return max(0.0, 1 - a)


def _cruza(s, dia, u):
    v = s.get(dia.isoformat())
    base = [s[(dia - timedelta(days=k)).isoformat()]
            for k in range(1, C["dias_base"] + 1)
            if (dia - timedelta(days=k)).isoformat() in s]
    if v is None or len(base) < C["dias_base"] // 2 or v < u["piso"]:
        return False
    med = statistics.median(base)
    mad = statistics.median([abs(x - med) for x in base])
    if med == 0:
        if not _madura(u.get("familia", ""), dia):
            return False
        return _poisson(v, statistics.mean(base)) < C["poisson_p"]
    z = (v - med) / (1.4826 * mad) if mad else float("inf")
    return v >= u["veces_mediana"] * med and z >= u.get("z_robusto", 3)


def correr(con_ceros):
    series = {}
    for n, u in (CONF.get("diarias") or {}).items():
        s = _serie(n)
        if con_ceros and u.get("familia") == "cloudflare":
            s = _con_ceros(s)
        series[n] = (s, u)
    # EL DENOMINADOR ES EL TRAMO DE CADA SERIE, NO EL DE TODAS JUNTAS.
    #
    # Las series de `redes` traen fechas hasta 2017 —el colector fecha por la
    # fecha de la nota que publica el feed, y hay feeds que arrastran material
    # viejo—, así que el tramo común da 3.553 días y achica ocho veces la tasa
    # de todas las demás. Cada serie se mide contra los días que ella cubre.
    senales, conservados, por_serie = [], set(), {}
    tramos = {}
    for n, (s, u) in series.items():
        dias = sorted({d for v in s.values() for d in v})
        tramos[n] = ((date.fromisoformat(dias[-1]) - date.fromisoformat(dias[0])).days
                     or 1) if dias else 1
    total = max(tramos.values())
    for n, (s, u) in series.items():
        cuantas = 0
        for p in PADRON:
            s_iso = s.get(p["iso3"]) or {}
            for f in sorted(s_iso):
                d = date.fromisoformat(f)
                if not (_cruza(s_iso, d, u) and _cruza(s_iso, d - timedelta(days=1), u)):
                    continue
                cuantas += 1
                senales.append((p["iso3"], n, f))
                for iso_c, eje_c, d1, d2 in DEBE_CONSERVAR:
                    if p["iso3"] == iso_c and u["eje"] == eje_c and d1 <= d <= d2:
                        conservados.add((iso_c, eje_c))
        por_serie[n] = cuantas / tramos[n] * 365
    return senales, conservados, por_serie, tramos


def main():
    print("  Criterio de aceptación, fijado antes de medir: conservar "
          + " y ".join(f"{i} {e}" for i, e, _, _ in DEBE_CONSERVAR) + ".\n")
    base = None
    for nombre, ceros in (("hoy: Cloudflare escribe sólo los días con corte", False),
                          ("arreglado: Cloudflare escribe todos los días", True)):
        sen, cons, por, tramos = correr(ceros)
        falta = [f"{i}/{e}" for i, e, _, _ in DEBE_CONSERVAR if (i, e) not in cons]
        print(f"  {nombre}")
        print(f"     señales por año, todas las series: {sum(por.values()):.0f}")
        for n in sorted(por, key=lambda x: -por[x]):
            if por[n] or n.startswith("cloudflare"):
                print(f"        {n:24s} {por[n]:6.1f}")
        print(f"     {'RECHAZADO: pierde ' + ', '.join(falta) if falta else 'pasa el criterio'}")
        if base is not None:
            nuevas = sorted(set(sen) - set(base))
            dias_cf = tramos.get("cloudflare_cortes", 1)
            print(f"     señales que agrega el cambio: {len(nuevas)} "
                  f"en los {dias_cf} días que cubre Cloudflare "
                  f"= {len(nuevas) / dias_cf * 365:.1f} por año")
            for iso, n, f in nuevas[:12]:
                print(f"        {f}  {iso}  {n}")
        base = sen
        print()
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    raise SystemExit(main())
