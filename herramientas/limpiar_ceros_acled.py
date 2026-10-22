# -*- coding: utf-8 -*-
"""Saca de las series de ACLED los ceros que nadie midio.

**Que saca, exactamente.** Las filas cuya semana empieza DESPUES del muro de la
licencia. Para esas fechas la cuenta de la Fundacion no puede ver nada todavia,
asi que el cero que hay escrito no es una lectura: es el relleno que ponia el
colector cuando la API contestaba `count: 0, success: true`.

**Que NO toca.** Todo lo que esta detras del muro, que es dato real y es la
razon de ser de esta fuente: la tasa base historica de cada Estado.

**Por que importa y no es cosmetico.** Los umbrales de estas cuatro senales se
calculan contra la mediana de las ultimas semanas (`semanas_base: 12`). Con
cincuenta y tres semanas de ceros inventados, la mediana de toda serie de ACLED
es cero y el minimo historico tambien: cualquier calculo de lo normal queda
corrido. Los pisos (5 y 10) tapan parte del dano, no todo.

Se corre con `--aplicar`; sin eso solo informa.
"""
import csv
import io
import json
import sys
from datetime import date, timedelta
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SERIES = RAIZ / "datos" / "series"
MURO = RAIZ / "datos" / "acled_muro.json"
ARCHIVOS = ("acled_protesta", "acled_violencia", "acled_muertes")


def main(aplicar: bool) -> int:
    if not MURO.exists():
        print("No esta datos/acled_muro.json: corre primero el colector, que lo escribe.")
        return 1
    muro = date.fromisoformat(json.loads(MURO.read_text(encoding="utf-8"))["muro"])
    print(f"  muro de la licencia: {muro}\n")
    for nombre in ARCHIVOS:
        f = SERIES / f"{nombre}.csv"
        filas = list(csv.DictReader(io.open(f, encoding="utf-8")))
        quedan, fuera = [], []
        for r in filas:
            # Una semana cuenta como medible si TERMINA antes del muro.
            try:
                fin = date.fromisoformat(r["fecha"]) + timedelta(days=6)
            except ValueError:
                quedan.append(r); continue
            (quedan if fin <= muro else fuera).append(r)
        no_nulas_fuera = sum(1 for r in fuera if float(r["valor"] or 0) != 0)
        semanas = sorted({r["fecha"] for r in fuera})
        print(f"  {nombre}")
        print(f"     quedan {len(quedan)} filas · se sacan {len(fuera)} "
              f"({len(semanas)} semanas, de {semanas[0] if semanas else '-'} "
              f"a {semanas[-1] if semanas else '-'})")
        print(f"     de las que se sacan, con valor distinto de cero: {no_nulas_fuera}"
              + ("  ← ALTO: habria dato real ahi, no se aplica" if no_nulas_fuera else ""))
        if no_nulas_fuera:
            print("\n  No se aplica nada: una de las series tiene datos reales del lado "
                  "que se iba a borrar. Revisar a mano.")
            return 1
        if aplicar:
            with f.open("w", encoding="utf-8", newline="") as s:
                w = csv.writer(s)
                w.writerow(["fecha", "iso3", "valor"])
                for r in sorted(quedan, key=lambda r: (r["fecha"], r["iso3"])):
                    w.writerow([r["fecha"], r["iso3"], r["valor"]])
            print("     aplicado")
    print("\n  " + ("Listo." if aplicar
                    else "Solo informe. Para aplicarlo: --aplicar"))
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    raise SystemExit(main("--aplicar" in sys.argv))
