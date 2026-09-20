# -*- coding: utf-8 -*-
"""OONI · bloqueos y anomalías de sitios web, por país y por día (señal I-2).

OONI son mediciones de voluntarios que prueban si un sitio responde. Distingue
*anomalía* (algo raro, puede ser falla técnica) de *bloqueo confirmado*. Una
sola consulta trae todos los países agrupados por día. Sin clave."""
from datetime import date, timedelta

from comun import dias_atras, guardar_serie, padron, pedir_json

URL = ("https://api.ooni.io/api/v1/aggregation?since={desde}&until={hasta}"
       "&test_name=web_connectivity&axis_x=measurement_start_day&axis_y=probe_cc")


def main():
    iso = {p["iso2"]: p["iso3"] for p in padron()}
    hasta = date.today()
    desde = hasta - timedelta(days=dias_atras())
    filas = pedir_json(URL.format(desde=desde, hasta=hasta), segundos=180).get("result") or []
    conf, anom, med = [], [], []
    for f in filas:
        i3 = iso.get(f.get("probe_cc"))
        if not i3:
            continue
        dia = str(f.get("measurement_start_day"))[:10]
        conf.append((dia, i3, f.get("confirmed_count", 0)))
        anom.append((dia, i3, f.get("anomaly_count", 0)))
        med.append((dia, i3, f.get("measurement_count", 0)))
    guardar_serie("ooni_confirmados", conf)
    guardar_serie("ooni_anomalias", anom)
    guardar_serie("ooni_mediciones", med)
    print(f"OONI: {len(conf)} filas país-día, {len({x[1] for x in conf})} Estados con medición")


if __name__ == "__main__":
    main()
