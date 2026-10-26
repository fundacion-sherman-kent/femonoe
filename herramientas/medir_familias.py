# -*- coding: utf-8 -*-
"""Cuánto cruza cada familia, y por qué rama del detector.

**La pregunta que vino a contestar.** La familia `redes` madura el 19/11/2026 y
a partir de ahí **cuenta como segunda fuente**. Medido a ojo el 25/10, cruzaba
unas veintitrés veces por día contra seis de todas las familias maduras juntas:
si entra así, casi cualquier señal va a tener «dos familias» y **el rótulo de
fuente única deja de significar algo**, que es la defensa central del método.

Hay dos explicaciones posibles y llevan a decisiones opuestas:

  *arranque*     La familia nació el 20/9 y su volumen creció. Su línea de base
                 está contaminada por su propia rampa, la mediana va por detrás
                 del nivel actual, y el exceso se corrige solo o recalculando la
                 base. **Se arregla.**
  *intrínseco*   La serie es de conteo agrupado y siempre va a parecer anómala.
                 Entonces `redes` sirve como evidencia pero **nunca** como
                 familia que corrobora. **Se cambia su papel.**

**Cómo se distingue.** La regla del detector tiene dos ramas, y ahí está la
clave. Con mediana mayor que cero exige múltiplo Y z robusto, que son pruebas
exigentes. Con **mediana cero** no puede usar ninguna de las dos y cae en una
cola de Poisson contra la media de la base — y una serie que pasa de ceros a
decenas da p≈0 **siempre**. Si los cruces de `redes` salen casi todos por la
rama de Poisson, el problema es de línea de base; si salen por la del múltiplo,
es real.

Este programa replica la regla del detector **exactamente**, incluida la
persistencia de dos días, y no escribe nada.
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


def _serie(nombre):
    d = {}
    f = RAIZ / "datos" / "series" / f"{nombre}.csv"
    if not f.exists():
        return d
    for r in csv.DictReader(io.open(f, encoding="utf-8")):
        d.setdefault(r["iso3"], {})[r["fecha"]] = float(r["valor"])
    return d


def _mediana_mad(base):
    med = statistics.median(base)
    return med, statistics.median([abs(x - med) for x in base])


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
    """La regla del detector, tal cual. Devuelve por qué rama cruzó, o None."""
    v = s.get(dia.isoformat())
    base = [s[(dia - timedelta(days=k)).isoformat()]
            for k in range(1, C["dias_base"] + 1)
            if (dia - timedelta(days=k)).isoformat() in s]
    if v is None or len(base) < C["dias_base"] // 2 or v < reglas["piso"]:
        return None
    med, mad = _mediana_mad(base)
    if med == 0:
        p = _poisson_cola(v, statistics.mean(base))
        return "poisson" if p < C["poisson_p"] else None
    z = (v - med) / (1.4826 * mad) if mad else float("inf")
    if v >= reglas["veces_mediana"] * med and z >= reglas.get("z_robusto", 3):
        return "multiplo"
    return None


def main(dias=30):
    series = {n: (_serie(n), u) for n, u in (CONF.get("diarias") or {}).items()}
    ultimo = max((f for s, _ in series.values() for v in s.values() for f in v),
                 default=None)
    if not ultimo:
        raise SystemExit("no hay series")
    fin = date.fromisoformat(ultimo)

    print(f"  Regla del detector: base de {C['dias_base']} días, persistencia de "
          f"{C['persistencia_corridas']} corridas, Poisson p < {C['poisson_p']}")
    print(f"  Ventana medida: los {dias} días que cierran el {fin}\n")

    por_familia = {}
    for nombre, (s, u) in series.items():
        fam = u.get("familia", "?")
        ficha = por_familia.setdefault(fam, {"cruces": 0, "poisson": 0, "multiplo": 0,
                                             "series": set()})
        ficha["series"].add(nombre)
        for k in range(dias):
            d = fin - timedelta(days=k)
            for iso, serie_iso in s.items():
                hoy = _cruza(serie_iso, d, u)
                if not hoy:
                    continue
                if not _cruza(serie_iso, d - timedelta(days=1), u):
                    continue          # sin persistencia no es cruce
                ficha["cruces"] += 1
                ficha[hoy] += 1

    print(f"  {'familia':16s} {'series':>6s} {'cruces':>7s} {'por día':>8s} "
          f"{'múltiplo':>9s} {'Poisson':>8s}")
    print("  " + "-" * 60)
    for fam, f in sorted(por_familia.items(), key=lambda x: -x[1]["cruces"]):
        print(f"  {fam:16s} {len(f['series']):6d} {f['cruces']:7d} "
              f"{f['cruces'] / dias:8.1f} {f['multiplo']:9d} {f['poisson']:8d}")

    maduras = sum(f["cruces"] for fam, f in por_familia.items() if fam != "redes")
    redes = por_familia.get("redes", {}).get("cruces", 0)
    print(f"\n  `redes` cruza {redes} veces; TODAS las demás juntas, {maduras}.")
    if maduras:
        print(f"  Razón: {redes / maduras:.1f} a 1.")
    pr = por_familia.get("redes", {})
    if pr.get("cruces"):
        print(f"  De los cruces de `redes`, {pr['poisson'] / pr['cruces'] * 100:.0f} % "
              f"salen por la rama de Poisson (mediana cero).")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    raise SystemExit(main())
