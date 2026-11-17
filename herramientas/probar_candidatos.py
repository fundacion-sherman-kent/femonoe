# -*- coding: utf-8 -*-
"""Qué pasaría con cada arreglo candidato, y si sobrevive al criterio.

**Para qué.** La dirección preguntó el 26/10/2026 por qué no hay alertas en la
mayoría de los Estados ni en las fronteras. Medida la cobertura, el detector no
está ciego —28 de 33 Estados señalarían con regularidad— pero quedan cinco
Estados y dos zonas que **no pueden señalar nunca**, por tres reglas distintas.

Acá se prueba cada arreglo posible **antes de proponerlo**, y contra el criterio
de aceptación que la casa adoptó el 26/10 a pedido del décimo hombre: *todo
candidato se corre hacia atrás y debe conservar Cuba 19–25/9 y Colombia
14–15/10, o se rechaza*. Es la misma disciplina que la casa aplica a las
alertas: el criterio se fija antes de saber el resultado.

No escribe nada. No cambia el detector.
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
sys.path.insert(0, str(RAIZ))
CONF = json.loads((RAIZ / "umbrales.json").read_text(encoding="utf-8"))
C = CONF["comun"]
PADRON = json.loads((RAIZ / "padron.json").read_text(encoding="utf-8"))["estados"]

# Lo que todo candidato tiene que conservar, fijado antes de probar nada.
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


def _poisson(k, lam):
    lam = max(lam, 0.1)
    t, a = math.exp(-lam), 0.0
    for i in range(int(k)):
        a += t
        t *= lam / (i + 1)
        if a >= 1:
            break
    return max(0.0, 1 - a)


def _cruza(s, dia, u, piso):
    v = s.get(dia.isoformat())
    base = [s[(dia - timedelta(days=k)).isoformat()]
            for k in range(1, C["dias_base"] + 1)
            if (dia - timedelta(days=k)).isoformat() in s]
    if v is None or len(base) < C["dias_base"] // 2 or v < piso:
        return False
    med = statistics.median(base)
    mad = statistics.median([abs(x - med) for x in base])
    if med == 0:
        return _poisson(v, statistics.mean(base)) < C["poisson_p"]
    z = (v - med) / (1.4826 * mad) if mad else float("inf")
    return v >= u["veces_mediana"] * med and z >= u.get("z_robusto", 3)


def _piso_por_estado(s_iso, u):
    """El piso como cuantil del propio Estado, con el regional como techo.

    Un piso regional constante le pide a San Cristóbal el mismo volumen que a
    México. El cuantil propio pregunta lo que corresponde: que el día esté
    entre los más altos **de ese Estado**. Nunca sube el piso: se queda en el
    menor de los dos, para que ningún Estado grande se vuelva más sensible.
    """
    vals = sorted(s_iso.values())
    if len(vals) < 30:
        return u["piso"]
    cuantil = vals[int(len(vals) * 0.90)]
    return max(1, min(u["piso"], math.ceil(cuantil)))


# Los Estados que la persistencia deja mudos, medidos con la regla completa el
# 17/11/2026 sobre 458 dias y con las series de `redes` ya reparadas. Guyana es
# el caso escandaloso: cruza el umbral 25 veces y NUNCA dos dias seguidos.
SOLO_LOS_MUDOS = ("GUY", "BHS", "ATG", "KNA", "LCA")


def correr(persistencia_flexible=False, piso_propio=False, solo_mudos=False):
    """Devuelve (señales por año y Estado, pares que sobreviven del criterio)."""
    series = {n: (_serie(n), u) for n, u in (CONF.get("diarias") or {}).items()
              if u.get("familia") != "redes"}
    dias = sorted({d for s, _ in series.values() for v in s.values() for d in v})
    total = (date.fromisoformat(dias[-1]) - date.fromisoformat(dias[0])).days or 1
    por_estado, conservados = {}, []
    for p in PADRON:
        iso = p["iso3"]
        n = 0
        for nombre, (s, u) in series.items():
            s_iso = s.get(iso) or {}
            if not s_iso:
                continue
            piso = _piso_por_estado(s_iso, u) if piso_propio else u["piso"]
            fechas = sorted(s_iso)
            for f in fechas:
                d = date.fromisoformat(f)
                if not _cruza(s_iso, d, u, piso):
                    continue
                flexible = persistencia_flexible and (
                    not solo_mudos or iso in SOLO_LOS_MUDOS)
                if _cruza(s_iso, d - timedelta(days=1), u, piso):
                    ok = True
                elif flexible and (
                        _cruza(s_iso, d - timedelta(days=2), u, piso)
                        or _cruza(s_iso, d - timedelta(days=3), u, piso)):
                    ok = True
                else:
                    ok = False
                if not ok:
                    continue
                n += 1
                for iso_c, eje_c, d1, d2 in DEBE_CONSERVAR:
                    if iso == iso_c and u["eje"] == eje_c and d1 <= d <= d2:
                        conservados.append((iso_c, eje_c))
        por_estado[iso] = n / total * 365
    return por_estado, set(conservados)


def main():
    casos = [("hoy, sin cambios", False, False, False),
             ("persistencia flexible SÓLO en los 5 mudos", True, False, True),
             ("persistencia flexible en los 33", True, False, False),
             ("piso propio de cada Estado", False, True, False)]
    base = None
    print(f"  Criterio de aceptación, fijado antes de medir: conservar "
          f"{' y '.join(f'{i} {e}' for i, e, _, _ in DEBE_CONSERVAR)}.\n")
    for nombre, pf, pp, sm in casos:
        por, cons = correr(pf, pp, sm)
        mudos = [k for k, v in por.items() if v == 0]
        tot = sum(por.values())
        falta = [f"{i}/{e}" for i, e, _, _ in DEBE_CONSERVAR if (i, e) not in cons]
        veredicto = "RECHAZADO: pierde " + ", ".join(falta) if falta else "pasa el criterio"
        extra = f" ({tot - base:+.0f}/año)" if base is not None else ""
        base = tot if base is None else base
        print(f"  {nombre}")
        print(f"     señales por año: {tot:.0f}{extra} · Estados mudos: {len(mudos)} "
              f"{'(' + ', '.join(mudos) + ')' if mudos else ''}")
        print(f"     {veredicto}\n")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    raise SystemExit(main())
