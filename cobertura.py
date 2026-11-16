# -*- coding: utf-8 -*-
"""Cuánto de los 33 Estados cubre cada familia, calculado por el robot.

**Por qué existe.** La dirección fijó el 16/11/2026 que FEMÓNOE debe llegar a
cubrir **el 100 % de los 33 Estados**, y en la misma orden que **el trabajo lo
hagan los robots o las IA libres, no los tokens de la casa**. Hasta ese día la
cobertura se medía a mano cada vez que alguien preguntaba: tres veces en doce
días, con el mismo programa escrito de nuevo cada vez. Eso es exactamente lo
que la regla vino a prohibir.

**Qué deja escrito.** `datos/cobertura.json`, con el atraso de cada familia, los
Estados con lectura, los Estados que nunca registraron un valor, y la lista
nominal de los que faltan — para que el tablero, el aviso y cualquiera que
pregunte **lean** en vez de medir.

**Lo que NO hace.** No juzga, no publica y no decide. Tampoco deduce por qué un
Estado falta: un Estado sin sondas de OONI y un Estado al que el colector no
llega se ven igual desde acá, y confundirlos sería inventar. Dice qué falta; el
por qué va en el acta, escrito por quien lo midió.
"""
import csv
import io
import json
import sys
from datetime import date, timedelta
from pathlib import Path

RAIZ = Path(__file__).resolve().parent
CONF = json.loads((RAIZ / "umbrales.json").read_text(encoding="utf-8"))
PADRON = json.loads((RAIZ / "padron.json").read_text(encoding="utf-8"))["estados"]
ISO = [p["iso3"] for p in PADRON]
NOMBRE = {p["iso3"]: p["nombre"] for p in PADRON}


def _serie(nombre):
    d = {}
    f = RAIZ / "datos" / "series" / f"{nombre}.csv"
    if not f.exists():
        return d
    for r in csv.DictReader(io.open(f, encoding="utf-8")):
        d.setdefault(r["iso3"], {})[r["fecha"]] = float(r["valor"])
    return d


def medir(hoy=None):
    hoy = hoy or date.today()
    por_familia = {}
    series_de = {}
    for n, u in (CONF.get("diarias") or {}).items():
        series_de.setdefault(u["familia"], []).append((n, u))

    for familia, lista in series_de.items():
        cargadas = {n: _serie(n) for n, _ in lista}
        fechas = sorted({f for s in cargadas.values() for v in s.values() for f in v})
        if not fechas:
            por_familia[familia] = {"vacia": True}
            continue
        ultima = fechas[-1]
        con_fila = [i for i in ISO
                    if any(ultima in (s.get(i) or {}) for s in cargadas.values())]
        con_valor = [i for i in ISO
                     if any(v > 0 for s in cargadas.values() for v in (s.get(i) or {}).values())]
        por_familia[familia] = {
            "ultima_fila": ultima,
            "atraso_dias": (hoy - date.fromisoformat(ultima)).days,
            "estados_con_lectura": len(con_fila),
            "estados_sin_lectura": sorted(set(ISO) - set(con_fila)),
            "estados_con_algun_valor": len(con_valor),
            "estados_sin_ningun_valor": sorted(set(ISO) - set(con_valor)),
            "eje": sorted({u["eje"] for _, u in lista}),
            "series": sorted(n for n, _ in lista),
        }

    # UNA FAMILIA CUENTA SI ADEMÁS ESTÁ AL DÍA.
    #
    # Contar la última fila sin mirar su fecha infla la cobertura: el 16/11/2026
    # `cloudflare` leía los 33 Estados **en una fila de diez días antes**, y así
    # contada daba cobertura plena para un eje que en los últimos diez días no
    # dijo nada. Una familia cuenta cuando su última fila es de hoy o de ayer;
    # la otra cuenta también se deja escrita, rotulada, porque la diferencia
    # entre «nunca lo leyó» y «lo leyó y está atrasada» es la que decide si hace
    # falta una fuente nueva o arreglar un colector.
    AL_DIA = 2

    def _lee(d, i):
        return not d.get("vacia") and i not in d.get("estados_sin_lectura", ISO)

    frescas = [d for d in por_familia.values()
               if not d.get("vacia") and d["atraso_dias"] <= AL_DIA]
    cubiertos = [i for i in ISO if any(_lee(d, i) for d in frescas)]

    def cuantas(i):
        return sum(1 for d in frescas if _lee(d, i))

    return {
        "medido": hoy.isoformat(),
        "estados_del_padron": len(ISO),
        "familias_al_dia": len(frescas),
        "estados_con_alguna_lectura_al_dia": len(cubiertos),
        "estados_sin_ninguna_lectura": sorted(
            {i: NOMBRE[i] for i in ISO if i not in cubiertos}.items()),
        "estados_con_una_sola_familia_al_dia": sorted(
            (i, NOMBRE[i]) for i in ISO if cuantas(i) == 1),
        "familias_por_estado_al_dia": {i: cuantas(i) for i in ISO},
        "familias": por_familia,
        "que_cuenta": {
            "atraso_dias": "días entre hoy y la última fila que escribió la familia.",
            "estados_con_lectura": "Estados que tienen fila en esa última fecha.",
            "estados_con_algun_valor": "Estados que alguna vez registraron un "
                                       "valor mayor que cero. Un Estado con "
                                       "filas siempre en cero está medido, no "
                                       "ciego: la diferencia importa.",
            "estados_con_una_sola_familia_al_dia": "No pueden sostener un juicio de "
                                            "confianza alta: la regla 10 de la "
                                            "casa pide dos fuentes.",
        },
    }


def main():
    d = medir()
    salida = RAIZ / "datos" / "cobertura.json"
    salida.write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"Cobertura: {d['estados_con_alguna_lectura_al_dia']} de "
          f"{d['estados_del_padron']} Estados leídos por alguna familia AL DÍA "
          f"({d['familias_al_dia']} de {len(d['familias'])} familias al día) · "
          f"{len(d['estados_con_una_sola_familia_al_dia'])} con una sola")
    for f, x in sorted(d["familias"].items()):
        if x.get("vacia"):
            print(f"   {f:14s} VACÍA")
            continue
        print(f"   {f:14s} atraso {x['atraso_dias']:3d} d · "
              f"{x['estados_con_lectura']:2d}/33 con lectura · "
              f"{x['estados_con_algun_valor']:2d}/33 con algún valor")
    faltan = d["estados_sin_ninguna_lectura"]
    print(f"   sin ninguna lectura: {', '.join(i for i, _ in faltan) if faltan else 'ninguno'}")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    raise SystemExit(main())
