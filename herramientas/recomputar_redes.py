# -*- coding: utf-8 -*-
"""Rehace las series de `redes` desde los mensajes guardados. Mide antes de escribir.

**Por qué hace falta.** El 17/11/2026 se halló que `colectores/redes.py`
escribía una fila por Estado para **cada fecha de publicación** que apareciera
en su ventana de ocho días, y un feed arrastra material viejo: 491 de 500
fechas eran anteriores a la ventana, algunas de 2009. Como `guardar_serie`
reemplaza, **cada corrida reescribía casi año y medio de serie con casi cero**.
Medido: en octubre la serie decía 0 a 4 por día mientras los mensajes decían
500 a 750. La causa quedó arreglada; esto repara el daño.

**La materia prima está entera.** `datos/mensajes/AAAA-MM-DD.jsonl` guarda cada
mensaje con su clasificación tal como se hizo al ingresarlo, y está versionado
desde el 21/9/2026. Recontar desde ahí no inventa nada: aplica la misma cuenta
del colector sobre los mismos mensajes.

**Lo que este programa NO da por bueno.**

1. **Los días anteriores al 21/9/2026 no se tocan.** De ellos sólo tendríamos lo
   que un feed arrastró después, que es una muestra sesgada, no el día.
2. **Los días pegados a una caída del robot quedan marcados y no se escriben.**
   Faltan seis archivos de ingesta —3 y 4 de octubre, y del 28 al 31— porque el
   robot estuvo caído. Un mensaje publicado el 3/10 que se iba a leer el 3/10 no
   está en ningún lado, así que esos días están incompletos y escribirlos sería
   cambiar un número malo por otro.
3. **No escribe hasta pasar el criterio de aceptación de la casa**, fijado el
   26/10 antes de medir: todo candidato se corre hacia atrás y debe conservar
   Cuba 19–25/9 y Colombia 14–15/10, o se rechaza.

Uso:
    python herramientas/recomputar_redes.py              mide y no escribe
    python herramientas/recomputar_redes.py --escribir   escribe si pasa
"""
import csv
import io
import json
import math
import statistics
import sys
from collections import defaultdict
from datetime import date, timedelta
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RAIZ / "colectores"))
MENSAJES = RAIZ / "datos" / "mensajes"
SERIES = RAIZ / "datos" / "series"
CONF = json.loads((RAIZ / "umbrales.json").read_text(encoding="utf-8"))
C = CONF["comun"]
PADRON = json.loads((RAIZ / "padron.json").read_text(encoding="utf-8"))["estados"]
ISO = [p["iso3"] for p in PADRON]

DESDE = date(2026, 9, 21)          # primer día con mensajes guardados
EJES = ("gobernabilidad", "seguridad", "informativo")
DEBE_CONSERVAR = [("CUB", "entorno informativo", date(2026, 9, 19), date(2026, 9, 25)),
                  ("COL", "gobernabilidad", date(2026, 10, 14), date(2026, 10, 15))]


def _dias_de_ingesta():
    return {f.stem for f in MENSAJES.glob("*.jsonl")}


def _recontar():
    """{eje: {(dia, iso): n}}, contado como lo cuenta el colector."""
    cuenta = {e: defaultdict(int) for e in EJES}
    vistos = set()
    for f in sorted(MENSAJES.glob("*.jsonl")):
        for linea in io.open(f, encoding="utf-8"):
            try:
                m = json.loads(linea)
            except ValueError:
                continue
            enlace = m.get("enlace")
            if not enlace or enlace in vistos:
                continue      # el colector deduplica por enlace; acá también
            vistos.add(enlace)
            dia = str(m.get("fecha") or "")[:10]
            if len(dia) != 10 or not dia.startswith("20"):
                continue
            for iso in m.get("paises") or []:
                for eje in m.get("ejes") or []:
                    if eje in cuenta:
                        cuenta[eje][(dia, iso)] += 1
    return cuenta


def _dias_confiables(ingesta):
    """Los días de publicación que podemos afirmar enteros.

    Un día es confiable si está desde el 21/9, si no es hoy —que sigue
    abierto— y si **él y el día siguiente** tienen archivo de ingesta: un
    mensaje publicado un día se lee ese día o el siguiente, así que si falta
    cualquiera de los dos el día quedó incompleto y no se escribe.
    """
    hoy = date.today()
    buenos, dudosos = [], []
    d = DESDE
    while d < hoy:
        s = d.isoformat()
        if s in ingesta and (d + timedelta(days=1)).isoformat() in ingesta:
            buenos.append(s)
        else:
            dudosos.append(s)
        d += timedelta(days=1)
    return buenos, dudosos


def _serie(nombre):
    d = {}
    f = SERIES / f"{nombre}.csv"
    if f.exists():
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


def _madura(familia, dia):
    fam = CONF.get("familias", {}).get(familia)
    if not isinstance(fam, dict) or not fam.get("desde"):
        return True
    try:
        desde = date.fromisoformat(fam["desde"])
    except ValueError:
        return True
    return (dia - desde).days >= CONF.get("familias", {}).get("dias_para_corroborar", 60)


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
        return _madura(u.get("familia", ""), dia) and \
            _poisson(v, statistics.mean(base)) < C["poisson_p"]
    z = (v - med) / (1.4826 * mad) if mad else float("inf")
    return v >= u["veces_mediana"] * med and z >= u.get("z_robusto", 3)


def _correr(reemplazo):
    """(señales, conservados). `reemplazo` pisa las series de redes."""
    senales, conservados = [], set()
    for n, u in (CONF.get("diarias") or {}).items():
        s = reemplazo.get(n) or _serie(n)
        for iso in ISO:
            s_i = s.get(iso) or {}
            for f in sorted(s_i):
                d = date.fromisoformat(f)
                if _cruza(s_i, d, u) and _cruza(s_i, d - timedelta(days=1), u):
                    senales.append((iso, n, f))
                    for i_c, e_c, d1, d2 in DEBE_CONSERVAR:
                        if iso == i_c and u["eje"] == e_c and d1 <= d <= d2:
                            conservados.add((i_c, e_c))
    return senales, conservados


def main():
    ingesta = _dias_de_ingesta()
    buenos, dudosos = _dias_confiables(ingesta)
    print(f"  Archivos de ingesta: {len(ingesta)} · días de publicación que se "
          f"pueden afirmar enteros: {len(buenos)} · incompletos, que NO se "
          f"escriben: {len(dudosos)}")
    if dudosos:
        print(f"     incompletos: {', '.join(dudosos)}")

    cuenta = _recontar()
    nuevas = {}
    for eje in EJES:
        nombre = f"redes_{eje}"
        vieja = _serie(nombre)
        nueva = {iso: dict(vieja.get(iso) or {}) for iso in ISO}
        for dia in buenos:
            for iso in ISO:
                nueva[iso][dia] = float(cuenta[eje].get((dia, iso), 0))
        nuevas[nombre] = nueva
        v = sum(vieja.get(i, {}).get(d, 0) for d in buenos for i in ISO)
        n = sum(nueva[i][d] for d in buenos for i in ISO)
        print(f"  {nombre:22s} en esos días: {v:8.0f} -> {n:8.0f} registros")

    print("\n  Criterio de aceptación, fijado el 26/10 antes de medir: conservar "
          + " y ".join(f"{i} {e}" for i, e, _, _ in DEBE_CONSERVAR) + ".")
    antes, cons_antes = _correr({})
    despues, cons_despues = _correr(nuevas)
    falta = [f"{i}/{e}" for i, e, _, _ in DEBE_CONSERVAR if (i, e) not in cons_despues]
    print(f"     señales hoy: {len(antes)} · con la serie reparada: {len(despues)}")
    agrega = sorted(set(despues) - set(antes))
    quita = sorted(set(antes) - set(despues))
    print(f"     agrega {len(agrega)} · quita {len(quita)}")
    for iso, n, f in agrega[:15]:
        print(f"        + {f}  {iso}  {n}")
    for iso, n, f in quita[:15]:
        print(f"        - {f}  {iso}  {n}")

    if falta:
        print(f"\n  RECHAZADO: pierde {', '.join(falta)}. No se escribe nada.")
        return 1
    print("\n  PASA EL CRITERIO.")
    if "--escribir" not in sys.argv:
        print("  (no se escribió: volvé a correrlo con --escribir)")
        return 0

    sys.path.insert(0, str(RAIZ / "colectores"))
    from comun import guardar_serie  # noqa: E402
    for nombre, serie in nuevas.items():
        filas = [(d, iso, serie[iso][d]) for d in buenos for iso in ISO]
        guardar_serie(nombre, filas)
        print(f"  escrito: {nombre} · {len(filas)} filas")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    raise SystemExit(main())
