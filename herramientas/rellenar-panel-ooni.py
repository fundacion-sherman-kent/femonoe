# -*- coding: utf-8 -*-
"""Relleno de ooni_panel con historia real de OONI, no estimada.

Para cada mes se arma el panel con la referencia que le corresponde —lo medido
entre 60 y 15 dias antes de ese mes— y se calculan sus dias. Es la misma regla
del colector, corrida hacia atras."""
import sys
from collections import defaultdict
from datetime import date, timedelta
sys.path.insert(0, "colectores")
from comun import guardar_serie, padron
from ooni_panel import _pedir, MEDICIONES_PARA_ENTRAR, MINIMO_DIARIO

TRAMOS = [(date(2026, 6, 1), date(2026, 7, 1)), (date(2026, 7, 1), date(2026, 8, 1)),
          (date(2026, 8, 1), date(2026, 9, 1)), (date(2026, 9, 1), date(2026, 9, 13))]
filas, hechos = [], 0
for p in padron():
    cc, i3 = p["iso2"], p["iso3"]
    for ini, fin in TRAMOS:
        try:
            ref = _pedir(cc, ini - timedelta(days=60), ini - timedelta(days=15),
                         "&axis_x=domain")
            panel = {x["domain"] for x in ref if x.get("domain")
                     and x.get("measurement_count", 0) >= MEDICIONES_PARA_ENTRAR}
            if len(panel) < 20:
                continue
            dia = defaultdict(lambda: [0, 0])
            for x in _pedir(cc, ini, fin, "&axis_x=measurement_start_day&axis_y=domain"):
                if x.get("domain") not in panel:
                    continue
                d = str(x.get("measurement_start_day"))[:10]
                dia[d][0] += x.get("measurement_count", 0)
                dia[d][1] += x.get("confirmed_count", 0)
            for d, (m, c) in dia.items():
                filas.append((d, i3, round(1000 * c / m) if m >= MINIMO_DIARIO else 0))
            hechos += 1
        except Exception as e:
            print(f"   {i3} {ini}: {type(e).__name__}")
guardar_serie("ooni_panel", filas)
print(f"Relleno: {len(filas)} filas nuevas, {hechos} tramos pais-mes resueltos.")
