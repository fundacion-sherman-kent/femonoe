# -*- coding: utf-8 -*-
"""Sondeo de ACLED: qué contesta la API y hasta qué fecha deja ver.

**Por qué existe.** El 22/10/2026 se descubrió que las tres series de ACLED
—protesta, violencia y muertes— no tienen un solo valor distinto de cero desde
el 15 de septiembre de 2025, en los 25 Estados a la vez, mientras el colector
informaba «66 semanas-país» como éxito. Un cero es una lectura: el detector lo
compara contra una mediana de ceros, nunca marca nada, y una ola de protesta
real se lee como calma.

**Qué mide.** Cuatro ventanas y dos valores de `limit`, con `with_total` para
que conteste el total y no haga falta contar filas. Si la cuenta tiene embargo,
las ventanas recientes vuelven en cero y las viejas con datos; si el problema
fuera `limit=0`, volverían vacías las dos.

No escribe nada. Se corre a mano y se lee la salida.
"""
import json
import os
import sys
import urllib.parse
import urllib.request

TOKEN_URL = "https://acleddata.com/oauth/token"
READ_URL = "https://acleddata.com/api/acled/read"
UA = "FEMONOE/1.0 (Fundacion Sherman Kent; sondeo de diagnostico)"

# Brasil, que es el Estado con más hechos de la región: si acá no hay datos,
# no es que no haya pasado nada.
ISO_NUM = 76

VENTANAS = [
    ("2025-08-16|2025-09-15", "lo último que SÍ entró a las series"),
    ("2025-09-16|2025-10-15", "el mes siguiente, que entró en cero"),
    ("2025-10-16|2025-12-31", "fin de 2025"),
    ("2026-06-01|2026-06-30", "mitad de 2026"),
    ("2026-10-01|2026-10-20", "la ventana que pide la corrida diaria"),
]


def token():
    usuario, clave = os.environ.get("ACLED_USUARIO"), os.environ.get("ACLED_CLAVE")
    if not usuario or not clave:
        raise SystemExit("faltan ACLED_USUARIO y ACLED_CLAVE")
    body = urllib.parse.urlencode({"username": usuario, "password": clave,
                                   "grant_type": "password", "client_id": "acled",
                                   "scope": "authenticated"}).encode()
    req = urllib.request.Request(TOKEN_URL, data=body, headers={
        "Content-Type": "application/x-www-form-urlencoded", "User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        d = json.load(r)
    print(f"token: obtenido · vence en {d.get('expires_in')} s · "
          f"alcance {d.get('scope')!r}")
    return d["access_token"]


def pedir(tk, ventana, limite):
    params = {"iso": ISO_NUM, "event_date": ventana,
              "event_date_where": "BETWEEN", "limit": limite,
              "with_total": "true",
              "fields": "event_id_cnty|event_date|event_type|fatalities"}
    url = READ_URL + "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={
        "Authorization": "Bearer " + tk, "User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            crudo = r.read().decode("utf-8", "replace")
            estado = r.status
    except urllib.error.HTTPError as e:
        cuerpo = e.read().decode("utf-8", "replace")[:300]
        return f"HTTP {e.code} · {cuerpo}"
    except Exception as e:  # noqa: BLE001
        return f"{type(e).__name__}: {e}"
    try:
        d = json.loads(crudo)
    except ValueError:
        return f"HTTP {estado} · respuesta no es JSON · {crudo[:200]}"
    filas = d.get("data") or []
    fechas = sorted(f.get("event_date", "") for f in filas)
    # Todas las llaves de la respuesta: ahí viene el total, el error o el aviso
    # de licencia, y es justo lo que el colector tira a la basura.
    otras = {k: v for k, v in d.items() if k != "data"}
    return (f"HTTP {estado} · {len(filas)} filas"
            + (f" · de {fechas[0]} a {fechas[-1]}" if fechas else "")
            + f"\n        resto de la respuesta: {json.dumps(otras, ensure_ascii=False)[:400]}")


def main():
    tk = token()
    for limite in (0, 5000):
        print(f"\n═══ limit={limite} ═══")
        for ventana, que_es in VENTANAS:
            print(f"  {ventana}  ({que_es})")
            print(f"        {pedir(tk, ventana, limite)}")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    main()
