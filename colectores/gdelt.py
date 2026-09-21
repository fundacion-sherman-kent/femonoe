# -*- coding: utf-8 -*-
"""GDELT · volumen diario de notas por país sobre tres temas (G-2, S-4, I-4).

Advertencia heredada de SIWA: GDELT limita la tasa y puede devolver series
distintas en dos corridas iguales. Por eso en FEMÓNOE **nunca abre una señal
sola**: corrobora. Se consulta con el nombre del país en inglés porque GDELT
traduce al inglés lo que lee en 65 idiomas. Sin clave."""
import time
import urllib.parse

from comun import dias_atras, guardar_serie, padron, pedir_json

TEMAS = {
    "gdelt_crisis": ('("state of emergency" OR curfew OR impeachment OR "martial law" '
                     'OR coup OR "postponed election" OR "dissolved congress" OR "president resigns")'),
    "gdelt_violencia": ('(massacre OR "armed clash" OR "prison riot" OR ambush OR '
                        '"gang violence" OR "car bomb" OR "killed in attack")'),
    "gdelt_desinfo": ('(disinformation OR "fake news" OR "internet shutdown" OR censorship '
                      'OR "journalist attacked" OR "journalist killed" OR "influence operation")'),
}
URL = ("https://api.gdeltproject.org/api/v2/doc/doc?query={q}&mode=timelinevolraw"
       "&timespan={span}&format=json")


MINUTOS = 90  # presupuesto de tiempo: GDELT obliga a ir despacio y el robot tiene tope


def main():
    span = "3months" if dias_atras() > 30 else "10days"
    arranque = time.time()
    caidas = sin_tiempo = 0
    for senal, tema in TEMAS.items():
        filas = []
        for n, p in enumerate(padron(), 1):
            if time.time() - arranque > MINUTOS * 60:
                sin_tiempo += 1
                continue
            q = urllib.parse.quote(f'"{p["nombre_en"]}" {tema}')
            try:
                d = pedir_json(URL.format(q=q, span=span), segundos=90, intentos=3, espera=25)
                serie = (d.get("timeline") or [{}])[0].get("data") or []
            except Exception:  # noqa: BLE001
                caidas += 1
                serie = []
            for punto in serie:
                f = str(punto.get("date", ""))
                filas.append((f"{f[:4]}-{f[4:6]}-{f[6:8]}", p["iso3"], punto.get("value", 0)))
            if n % 5 == 0 and filas:  # se guarda de a poco: un corte no se lleva todo
                guardar_serie(senal, filas)
                filas = []
            time.sleep(6)
        guardar_serie(senal, filas)
        print(f"GDELT {senal}: listo")
    print(f"GDELT: {caidas} consultas sin respuesta, {sin_tiempo} sin tiempo, de {len(TEMAS) * 33}")


if __name__ == "__main__":
    main()
