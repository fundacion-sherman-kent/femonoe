# -*- coding: utf-8 -*-
"""Ensayo: qué huella distingue una publicación nueva de la respiración del sitio.

**Por qué se ensaya.** Medido el 2/10/2026, diez de los quince organismos
cambian el cuerpo crudo de su portada en noventa segundos sin haber publicado
nada. Con huella del cuerpo crudo, el vigía sonaría todo el día en dos tercios
del padrón. Antes de resignar esos diez a la revisión diaria se prueban huellas
más finas, y se elige por medición y no por intuición.

**Las candidatas.**

  cruda       el cuerpo tal cual. La línea de base: se sabe que falla.
  sin_numeros el cuerpo sin dígitos ni cadenas largas de hexadecimal. Apunta a
              los relojes, los contadores y los testigos de sesión.
  enlaces     el conjunto ordenado de destinos de los enlaces, sin la parte de
              consulta. Apunta a lo único que importa: **una publicación nueva
              es un enlace nuevo**. Un contador que sube no mueve ningún enlace.
  titulares   el conjunto ordenado del texto de los títulos y de los enlaces.
              Más sensible que `enlaces`: detecta que cambió el nombre de algo
              ya publicado.

**Lo que este ensayo NO prueba.** Que la huella elegida *detecte* una
publicación real. Prueba lo contrario: que no se dispare sin motivo. La
sensibilidad se mide después, contra una publicación conocida, y hasta
entonces queda declarada como vacío.
"""
import hashlib
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

AQUI = Path(__file__).resolve().parent
UA = "FEMONOE-vigia/0.1 (Fundacion Sherman Kent; +https://fundacionkent.org)"
TOPE = 300 * 1024
PASADAS = 3
ESPERA = 60

HEX_LARGO = re.compile(rb"[0-9a-fA-F]{8,}")
DIGITOS = re.compile(rb"\d+")
HREF = re.compile(rb"""(?:href|src)\s*=\s*["']([^"'>\s]{1,300})["']""", re.I)
TITULO = re.compile(rb"<h[1-4][^>]*>(.{1,300}?)</h[1-4]>", re.I | re.S)
TEXTO_ENLACE = re.compile(rb"<a\b[^>]*>(.{1,200}?)</a>", re.I | re.S)
ETIQUETA = re.compile(rb"<[^>]+>")
ESPACIOS = re.compile(rb"\s+")


def _h(b):
    return hashlib.sha256(b).hexdigest()[:16]


def cruda(cuerpo):
    return _h(cuerpo)


def sin_numeros(cuerpo):
    return _h(DIGITOS.sub(b"", HEX_LARGO.sub(b"", cuerpo)))


def _destino(u):
    # Se tira la parte de consulta: ahí viven los rompe-cachés con la hora.
    u = urllib.parse.urlsplit(u.decode("utf-8", "replace"))
    return (u.netloc + u.path).rstrip("/")


def enlaces(cuerpo):
    d = sorted({_destino(u) for u in HREF.findall(cuerpo)})
    return _h("\n".join(d).encode("utf-8")), len(d)


def titulares(cuerpo):
    piezas = set()
    for m in TITULO.findall(cuerpo) + TEXTO_ENLACE.findall(cuerpo):
        t = ESPACIOS.sub(b" ", ETIQUETA.sub(b" ", m)).strip()
        if len(t) > 8:
            piezas.add(t)
    return _h("\n".join(sorted(x.decode("utf-8", "replace") for x in piezas)).encode("utf-8")), len(piezas)


def traer(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=45) as r:
            return r.read(TOPE)
    except (urllib.error.HTTPError, urllib.error.URLError, TimeoutError, OSError):
        return None


def main():
    padron = json.loads((AQUI.parent / "autoridades.json").read_text(encoding="utf-8"))
    filas = [a for a in padron.get("autoridades", []) if a.get("sitio")]
    if len(sys.argv) > 1 and sys.argv[1] == "--solo":
        pedidos = set(sys.argv[2].split(","))
        filas = [f for f in filas if f["iso3"] in pedidos]

    visto = {f["iso3"]: [] for f in filas}
    for p in range(PASADAS):
        print(f"\n--- pasada {p + 1} de {PASADAS}")
        for f in filas:
            cuerpo = traer(f["sitio"])
            if cuerpo is None:
                visto[f["iso3"]].append(None)
                print(f"  {f['iso3']}  no respondió")
                continue
            he, ne = enlaces(cuerpo)
            ht, nt = titulares(cuerpo)
            visto[f["iso3"]].append({"cruda": cruda(cuerpo), "sin_numeros": sin_numeros(cuerpo),
                                     "enlaces": he, "titulares": ht})
            print(f"  {f['iso3']}  {len(cuerpo) // 1024:>4} kB · {ne:>3} enlaces · {nt:>3} titulares")
        if p < PASADAS - 1:
            print(f"  esperando {ESPERA} s...")
            time.sleep(ESPERA)

    cuentas = {k: 0 for k in ("cruda", "sin_numeros", "enlaces", "titulares")}
    utiles = 0
    tabla = []
    for f in filas:
        serie = [v for v in visto[f["iso3"]] if v]
        if len(serie) < 2:
            tabla.append((f["iso3"], "no se pudo medir", {}))
            continue
        utiles += 1
        fila = {}
        for k in cuentas:
            quieta = all(s[k] == serie[0][k] for s in serie)
            fila[k] = quieta
            if quieta:
                cuentas[k] += 1
        tabla.append((f["iso3"], "", fila))

    print("\n" + "=" * 68)
    print(f"  {'':<6}{'cruda':>10}{'sin_numeros':>14}{'enlaces':>10}{'titulares':>12}")
    for iso, nota, fila in tabla:
        if nota:
            print(f"  {iso:<6}{nota}")
            continue
        print(f"  {iso:<6}" + "".join(
            f"{('quieta' if fila[k] else 'RUIDO'):>{w}}"
            for k, w in (("cruda", 10), ("sin_numeros", 14), ("enlaces", 10), ("titulares", 12))))
    print("-" * 68)
    print(f"  Quietas sobre {utiles} medibles, en {PASADAS} pasadas separadas {ESPERA} s:")
    for k, v in sorted(cuentas.items(), key=lambda x: -x[1]):
        print(f"    {k:<14} {v:>3} de {utiles}")
    print("=" * 68)
    (AQUI / "ensayo-huella.json").write_text(json.dumps(
        {"ensayado": time.strftime("%Y-%m-%d"), "pasadas": PASADAS, "espera_s": ESPERA,
         "medibles": utiles, "quietas": cuentas,
         "por_organismo": {iso: fila for iso, nota, fila in tabla if not nota}},
        ensure_ascii=False, indent=1), encoding="utf-8")
    print("\n  Guardado en vigia/ensayo-huella.json")


if __name__ == "__main__":
    main()
