# -*- coding: utf-8 -*-
"""Genera el padrón que lleva el vigía, y lo mide antes de confiar en él.

**La fuente única sigue siendo `autoridades.json`.** Este programa no decide a
quién se vigila: traslada a JavaScript lo que ese padrón ya dice, para que el
Worker no lleve una copia escrita a mano que se desincronice.

**Por qué además mide.** El vigía se apoya en dos supuestos que no son gratis:
que los organismos devuelven cabecera de versión (`ETag` o `Last-Modified`), y
que su cuerpo está quieto cuando no publican nada. Si los dos fallan, el
alambre de trampa suena todo el día y no sirve. Así que se mide antes: dos
pasadas separadas, y se cuenta qué sitio da cabecera y qué sitio cambia de
cuerpo sin haber publicado nada.

    python padron.py              genera padron.js
    python padron.py --medir      mide los quince y no genera nada
"""
import hashlib
import json
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

AQUI = Path(__file__).resolve().parent
AUTORIDADES = AQUI.parent / "autoridades.json"
SALIDA = AQUI / "padron.js"
UA = "FEMONOE-vigia/0.1 (Fundacion Sherman Kent; +https://fundacionkent.org)"
TOPE = 300 * 1024
ESPERA_ENTRE_PASADAS = 90          # segundos


def padron():
    d = json.loads(AUTORIDADES.read_text(encoding="utf-8"))
    # `clave` identifica al organismo y `iso3` al Estado: un mismo Estado puede
    # tener dos organismos —México tiene el INE y el de Chihuahua— y entonces
    # comparten `iso3` y llevan claves distintas.
    return [{"clave": a.get("clave") or a["iso3"], "iso3": a["iso3"],
             "nombre": a["nombre"], "sitio": a["sitio"]}
            for a in d.get("autoridades", []) if a.get("sitio")]


def generar():
    filas = padron()
    cuerpo = ",\n".join(
        "  " + json.dumps(f, ensure_ascii=False, sort_keys=True) for f in filas)
    SALIDA.write_text(
        "// Generado por padron.py desde autoridades.json. No se edita a mano:\n"
        "// la fuente única del padrón es autoridades.json.\n"
        "export const PADRON = [\n" + cuerpo + ",\n];\n",
        encoding="utf-8")
    print(f"padron.js escrito con {len(filas)} organismos")


def _pedir(url, previo=None):
    cab = {"User-Agent": UA}
    if previo:
        if previo.get("etag"):
            cab["If-None-Match"] = previo["etag"]
        if previo.get("modificado"):
            cab["If-Modified-Since"] = previo["modificado"]
    req = urllib.request.Request(url, headers=cab)
    try:
        with urllib.request.urlopen(req, timeout=45) as r:
            datos = r.read(TOPE)
            return {"codigo": r.status, "etag": r.headers.get("ETag") or "",
                    "modificado": r.headers.get("Last-Modified") or "",
                    "huella": hashlib.sha256(datos).hexdigest()[:32],
                    "bytes": len(datos)}
    except urllib.error.HTTPError as e:
        if e.code == 304:
            return {"codigo": 304, "etag": previo.get("etag", ""),
                    "modificado": previo.get("modificado", ""),
                    "huella": previo.get("huella", ""), "bytes": 0}
        return {"codigo": e.code, "error": f"HTTP {e.code}"}
    except (urllib.error.URLError, TimeoutError, OSError) as e:
        return {"codigo": 0, "error": type(e).__name__}


def medir():
    filas = padron()
    print(f"Primera pasada sobre {len(filas)} organismos\n")
    uno = {}
    for f in filas:
        uno[f["iso3"]] = _pedir(f["sitio"])
        r = uno[f["iso3"]]
        marca = "cabecera" if (r.get("etag") or r.get("modificado")) else "sin cabecera"
        print(f"  {f['iso3']}  {r.get('codigo'):>3}  {marca:<13} "
              f"{r.get('bytes', 0) // 1024:>4} kB  {r.get('error', '')}")

    print(f"\nEsperando {ESPERA_ENTRE_PASADAS} s para la segunda pasada...\n")
    time.sleep(ESPERA_ENTRE_PASADAS)

    con_cabecera = corta_en_304 = cuerpo_quieto = cuerpo_inquieto = caidos = 0
    detalle = []
    for f in filas:
        p = uno[f["iso3"]]
        if p.get("codigo", 0) not in (200, 304):
            caidos += 1
            detalle.append({"iso3": f["iso3"], "veredicto": "no respondió",
                            "nota": p.get("error", f"HTTP {p.get('codigo')}")})
            continue
        if p.get("etag") or p.get("modificado"):
            con_cabecera += 1
        dos = _pedir(f["sitio"], p)
        if dos.get("codigo") == 304:
            corta_en_304 += 1
            v = "304 · el organismo declara que no cambió"
        elif dos.get("codigo") != 200:
            v = f"segunda pasada {dos.get('codigo')} {dos.get('error', '')}"
        elif dos.get("huella") == p.get("huella"):
            cuerpo_quieto += 1
            v = "cuerpo idéntico"
        else:
            cuerpo_inquieto += 1
            v = "cuerpo cambió sin publicar nada · RUIDOSO"
        print(f"  {f['iso3']}  {v}")
        detalle.append({"iso3": f["iso3"], "veredicto": v,
                        "etag": bool(p.get("etag")), "lm": bool(p.get("modificado"))})

    vivos = len(filas) - caidos
    print("\n" + "=" * 62)
    print(f"  Organismos del padrón ................ {len(filas)}")
    print(f"  Respondieron ......................... {vivos}")
    print(f"  Dan cabecera de versión .............. {con_cabecera}")
    print(f"  Cortan en 304 (el mejor caso) ........ {corta_en_304}")
    print(f"  Cuerpo quieto entre pasadas .......... {cuerpo_quieto}")
    print(f"  Cuerpo inquieto (ruido) .............. {cuerpo_inquieto}")
    print("=" * 62)
    detectables = corta_en_304 + cuerpo_quieto
    print(f"\n  Vigilables sin ruido: {detectables} de {len(filas)}.")
    if cuerpo_inquieto:
        print(f"  Los {cuerpo_inquieto} ruidosos el vigía los declara ruidosos solo "
              f"al cuarto cambio seguido y los pasa a la revisión diaria.")
    (AQUI / "medicion.json").write_text(json.dumps(
        {"medido": time.strftime("%Y-%m-%d"), "padron": len(filas), "vivos": vivos,
         "con_cabecera": con_cabecera, "corta_en_304": corta_en_304,
         "cuerpo_quieto": cuerpo_quieto, "cuerpo_inquieto": cuerpo_inquieto,
         "detalle": detalle}, ensure_ascii=False, indent=1), encoding="utf-8")
    print("\n  Medición guardada en vigia/medicion.json")


if __name__ == "__main__":
    if "--medir" in sys.argv:
        medir()
    else:
        generar()
