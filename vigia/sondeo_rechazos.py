# -*- coding: utf-8 -*-
"""Qué camino queda cuando el organismo le cierra la puerta al vigía.

**El problema medido el 2/10/2026.** De los dieciséis organismos del padrón,
seis rechazan al vigía: Argentina (522) y Bolivia (520) —errores de la red de
Cloudflare al llegar al origen—, y Costa Rica, Ecuador y Honduras (403) y la
República Dominicana (405), que son rechazos del propio sitio.

**La restricción que no se negocia.** `colectores/comun.py` lo dice desde el
principio: *«se identifica con su nombre real: la casa no se disfraza de
navegador»*. Así que acá **no se prueba ningún disfraz**. Lo que se prueba son
caminos legítimos:

  robots.txt     ¿el sitio autoriza a los robots, y declara un mapa?
  sitemap.xml    el camino hecho PARA máquinas. Trae `lastmod`, que es
                 exactamente lo que el vigía necesita: la fecha de la última
                 modificación, declarada por el propio organismo. Es mejor
                 señal que cualquier huella de portada, y más barata.
  cabeceras      `Accept` y `Accept-Language` son cortesía del protocolo, no
                 disfraz: dicen qué se sabe recibir y en qué idioma. Un robot
                 que no las manda es un robot maleducado, no uno honesto.
  sin www        y con www: a veces una de las dos variantes está detrás de un
                 cortafuegos y la otra no.

El sondeo corre desde esta máquina. **Lo que funcione acá todavía hay que
comprobarlo desde Cloudflare**, que es otra red y la que de verdad importa: por
eso el resultado se guarda y el vigía lo usa como candidato, no como certeza.
"""
import json
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

AQUI = Path(__file__).resolve().parent
UA = "FEMONOE-vigia/0.1 (Fundacion Sherman Kent; +https://fundacionkent.org)"
CORTESIA = {
    "User-Agent": UA,
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "es-AR,es;q=0.9,en;q=0.6",
}
RECHAZAN = ["ARG", "BOL", "CRI", "DOM", "ECU", "HND"]


def _pedir(url, cabeceras, segundos=30):
    req = urllib.request.Request(url, headers=cabeceras)
    try:
        with urllib.request.urlopen(req, timeout=segundos) as r:
            return r.status, r.read(400_000), dict(r.headers), r.url
    except urllib.error.HTTPError as e:
        return e.code, b"", dict(e.headers or {}), url
    except (urllib.error.URLError, TimeoutError, OSError) as e:
        return 0, b"", {}, type(e).__name__


def _variantes(sitio):
    p = urllib.parse.urlsplit(sitio)
    host = p.netloc
    otro = host[4:] if host.startswith("www.") else "www." + host
    return [sitio, urllib.parse.urlunsplit((p.scheme, otro, p.path, "", ""))]


def sondear(iso, sitio):
    salida = {"iso3": iso, "sitio": sitio, "intentos": []}
    for base in _variantes(sitio):
        for etiqueta, url in (("portada", base),
                              ("robots.txt", base.rstrip("/") + "/robots.txt"),
                              ("sitemap.xml", base.rstrip("/") + "/sitemap.xml")):
            for comop, cab in (("nombre propio", {"User-Agent": UA}),
                               ("con cortesía", CORTESIA)):
                codigo, cuerpo, cabs, fin = _pedir(url, cab)
                lastmod = cuerpo.count(b"<lastmod>") if etiqueta == "sitemap.xml" else 0
                salida["intentos"].append({
                    "camino": etiqueta, "url": url, "cabeceras": comop,
                    "codigo": codigo, "bytes": len(cuerpo),
                    "lastmod": lastmod,
                    "tipo": (cabs.get("Content-Type") or "")[:40],
                })
                marca = "OK " if codigo == 200 else "   "
                extra = f" · {lastmod} <lastmod>" if lastmod else ""
                print(f"  {marca}{etiqueta:<12}{comop:<15}{codigo:>4}  "
                      f"{len(cuerpo):>7} b{extra}")
                if etiqueta == "portada" and codigo == 200 and comop == "nombre propio":
                    break
    return salida


def main():
    d = json.loads((AQUI.parent / "autoridades.json").read_text(encoding="utf-8"))
    por_iso = {}
    for a in d.get("autoridades", []):
        por_iso.setdefault(a["iso3"], a)
    pedidos = sys.argv[1].split(",") if len(sys.argv) > 1 else RECHAZAN
    todo = []
    for iso in pedidos:
        a = por_iso.get(iso)
        if not a:
            print(f"{iso}: no está en el padrón")
            continue
        print(f"\n=== {iso} · {a['nombre']} · {a['sitio']}")
        todo.append(sondear(iso, a["sitio"]))

    print("\n" + "=" * 70)
    for s in todo:
        buenos = [i for i in s["intentos"] if i["codigo"] == 200]
        con_lastmod = [i for i in buenos if i["lastmod"]]
        if con_lastmod:
            mejor = max(con_lastmod, key=lambda i: i["lastmod"])
            print(f"  {s['iso3']}: SITEMAP con {mejor['lastmod']} fechas · {mejor['url']}")
        elif buenos:
            print(f"  {s['iso3']}: responde a {buenos[0]['camino']} ({buenos[0]['cabeceras']}) · {buenos[0]['url']}")
        else:
            print(f"  {s['iso3']}: ningún camino respondió desde esta máquina")
    print("=" * 70)
    (AQUI / "sondeo-rechazos.json").write_text(
        json.dumps(todo, ensure_ascii=False, indent=1), encoding="utf-8")
    print("\nGuardado en vigia/sondeo-rechazos.json")


if __name__ == "__main__":
    main()
