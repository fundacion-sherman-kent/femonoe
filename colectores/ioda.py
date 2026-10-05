# -*- coding: utf-8 -*-
"""IODA · cortes de conectividad por país (señal I-1).

IODA (Georgia Tech) compara el tráfico de cada país con su propio historial y
emite alertas con nivel —warning o critical— y la medición que la detectó. Un
corte no dice la causa: puede ser un apagón eléctrico, un huracán o un corte
deliberado. Eso lo decide una persona, no el robot. Sin clave."""
import time
from datetime import datetime, timedelta, timezone

from comun import dias_atras, guardar_eventos, guardar_serie, padron, pedir_json

HORAS_PARA_SOSTENIDA = 6

URL = ("https://api.ioda.inetintel.cc.gatech.edu/v2/outages/alerts"
       "?from={desde}&until={hasta}&entityType=country&entityCode={cc}")


def main():
    hasta = int(time.time())
    desde = hasta - dias_atras() * 86400
    hoy = datetime.now(timezone.utc).date()
    todas, criticas_dia, sostenidas, eventos, caidos = [], [], [], [], []
    for p in padron():
        try:
            d = pedir_json(URL.format(desde=desde, hasta=hasta, cc=p["iso2"]), segundos=60)
        except Exception as e:  # noqa: BLE001 — un país que falla no tumba la corrida
            caidos.append(f"{p['nombre']}: {type(e).__name__}")
            continue
        alertas = d.get("data") or []
        if isinstance(alertas, dict):
            alertas = alertas.get("alerts") or []

        # **Cuánto duró cada corte.** IODA emite una alerta cuando algo cae y
        # otra cuando se recupera, de la misma medición. Emparejarlas da la
        # duración, y la duración es lo que separa un corte de un parpadeo.
        #
        # Hizo falta el 5/10/2026. En Haití la medición `gtr` repite una crítica
        # que se recupera en pocas horas **31 veces en doce meses**, con mediana
        # de 3,5 h. Con el umbral viejo —tres críticas en el día, sin mirar nada
        # más— tres parpadeos bastaban para declarar un hecho duro. Medido sobre
        # los 33 Estados y 366 días: el umbral viejo dispara 75 veces, 1,43 por
        # semana. Exigiendo además que al menos una no se recupere en seis horas,
        # dispara 12, una cada mes en toda la región.
        #
        # Una crítica sin alerta de recuperación cuenta como sostenida: el corte
        # sigue abierto, que es lo más grave, no lo menos.
        criticas = sorted((x for x in alertas if x.get("level") == "critical"),
                          key=lambda x: x.get("time", 0))
        recuperaciones = sorted((x for x in alertas if x.get("level") != "critical"),
                                key=lambda x: x.get("time", 0))

        def _sostenida(c):
            for n in recuperaciones:
                if (n.get("datasource") == c.get("datasource")
                        and n.get("time", 0) > c.get("time", 0)):
                    return (n["time"] - c["time"]) / 3600 > HORAS_PARA_SOSTENIDA
            return True

        por_dia = {}
        for a in alertas:
            dia = datetime.fromtimestamp(int(a.get("time", 0)), timezone.utc).date().isoformat()
            c = por_dia.setdefault(dia, [0, 0, 0])
            c[0] += 1
            if a.get("level") == "critical":
                c[1] += 1
                if _sostenida(a):
                    c[2] += 1
                eventos.append({
                    "id": f"ioda-{p['iso3']}-{a.get('time')}-{a.get('datasource')}",
                    "fecha": dia, "iso3": p["iso3"], "senal": "ioda_corte",
                    "detalle": f"alerta crítica de {a.get('datasource')}",
                    "fuente": "IODA, Georgia Tech", "url": "https://ioda.inetintel.cc.gatech.edu/"})
        # los días sin alerta también son dato: cero, no vacío
        for k in range(dias_atras()):
            dia = (hoy - timedelta(days=k)).isoformat()
            n, c, sost = por_dia.get(dia, (0, 0, 0))
            todas.append((dia, p["iso3"], n))
            criticas_dia.append((dia, p["iso3"], c))
            sostenidas.append((dia, p["iso3"], sost))
        time.sleep(1)
    guardar_serie("ioda_alertas", todas)
    guardar_serie("ioda_criticas", criticas_dia)
    guardar_serie("ioda_sostenidas", sostenidas)
    guardar_eventos("ioda_corte", eventos)
    print(f"IODA: {len(eventos)} alertas críticas; sin respuesta: {caidos or 'ninguno'}")


if __name__ == "__main__":
    main()
