# -*- coding: utf-8 -*-
"""Incorpora las autoridades electorales de los 33 al padron de fuentes.

POR QUE. El cotejo del calendario institucional busca la fecha en el sitio del
organismo electoral del propio pais, y solo puede hacerlo con los que estan en
el padron. El 2/10/2026, de seis fechas por delante, el robot pudo revisar UNA:
las otras cinco hubo que cotejarlas a mano. Con las autoridades adentro, el
cotejo queda automatico para siempre.

Y son fuentes de calidad A por definicion: lo que publica un organismo
electoral sobre su propia eleccion es registro oficial.

COMO. No se adivinan direcciones de feed -se probo el 2/10 y no respondio
ninguna-: se le PREGUNTA a cada sitio cual es el suyo, que es como se declaran,
en el encabezado de la portada. Lo que no tiene feed queda anotado como que no
lo tiene, y no se inventa uno.
"""
import json
import sys
from datetime import date
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RAIZ))
from verificar import descubrir, verificar  # noqa: E402

# Organismo electoral de cada Estado, con el sitio que la casa conoce. Cada uno
# se prueba en vivo: lo que no responde no entra.
AUTORIDADES = [
    ("ARG", "Cámara Nacional Electoral", "https://www.electoral.gob.ar"),
    ("BOL", "Órgano Electoral Plurinacional", "https://www.oep.org.bo"),
    ("BRA", "Tribunal Superior Eleitoral", "https://www.tse.jus.br"),
    ("COL", "Registraduría Nacional del Estado Civil", "https://www.registraduria.gov.co"),
    ("CRI", "Tribunal Supremo de Elecciones", "https://www.tse.go.cr"),
    ("DOM", "Junta Central Electoral", "https://jce.gob.do"),
    ("ECU", "Consejo Nacional Electoral", "https://www.cne.gob.ec"),
    ("SLV", "Tribunal Supremo Electoral", "https://www.tse.gob.sv"),
    ("GTM", "Tribunal Supremo Electoral", "https://www.tse.org.gt"),
    ("HND", "Consejo Nacional Electoral", "https://www.cne.hn"),
    ("MEX", "Instituto Estatal Electoral de Chihuahua", "https://www.ieechihuahua.org.mx"),
    ("NIC", "Consejo Supremo Electoral", "https://www.cse.gob.ni"),
    ("PAN", "Tribunal Electoral", "https://www.tribunal-electoral.gob.pa"),
    ("PRY", "Tribunal Superior de Justicia Electoral", "https://tsje.gov.py"),
    ("PER", "Jurado Nacional de Elecciones", "https://portal.jne.gob.pe"),
    ("PER", "Oficina Nacional de Procesos Electorales", "https://www.onpe.gob.pe"),
    ("URY", "Corte Electoral", "https://www.corteelectoral.gub.uy"),
    ("VEN", "Consejo Nacional Electoral", "https://www.cne.gob.ve"),
    ("GUY", "Guyana Elections Commission", "https://www.gecom.org.gy"),
    ("JAM", "Electoral Commission of Jamaica", "https://ecj.com.jm"),
    ("BLZ", "Elections and Boundaries Department", "https://www.elections.gov.bz"),
    ("BHS", "Parliamentary Registration Department", "https://www.bahamas.gov.bs"),
    ("BRB", "Electoral and Boundaries Commission", "https://www.gov.bb"),
    ("HTI", "Conseil Électoral Provisoire", "https://www.cep.ht"),
]


def main():
    padron = json.loads((RAIZ / "redes.json").read_text(encoding="utf-8"))
    ya = {e.get("url_rss", "") for e in padron.get("rss", [])}
    hoy = date.today().isoformat()
    nuevas, sin_feed, caidas = [], [], []
    for iso, nombre, sitio in AUTORIDADES:
        try:
            candidatos = descubrir(sitio + "/")
        except Exception:                                    # noqa: BLE001
            candidatos = []
        if not candidatos:
            sin_feed.append((iso, nombre, sitio))
            continue
        puesta = None
        for url in candidatos[:4]:
            if url in ya:
                puesta = "ya estaba"
                break
            r = verificar({"url_rss": url})
            if r["estado"] == "viva":
                puesta = url
                break
        if puesta and puesta != "ya estaba":
            padron.setdefault("rss", []).append({
                "nombre": nombre, "iso3": iso, "tipo": "oficial", "url_rss": puesta,
                "activo": True, "calidad": "A",
                "calificada": {
                    "fecha": hoy, "por": "tabla de fiabilidad · autoridad electoral",
                    "fundamento": ("Organismo electoral del Estado: lo que publica "
                                   "sobre su propia elección es registro oficial. "
                                   "`doctrina/fuentes.md` §1."),
                    "reversible": "poner calidad en «sin calificar»"},
                "nota": f"Autoridad electoral, feed descubierto del propio sitio el {hoy}.",
            })
            nuevas.append((iso, nombre, puesta))
        elif puesta == "ya estaba":
            caidas.append((iso, nombre, "ya estaba en el padrón"))
        else:
            caidas.append((iso, nombre, "declara feed pero no responde"))
    if nuevas and "--aplicar" in sys.argv:
        (RAIZ / "redes.json").write_text(
            json.dumps(padron, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{len(nuevas)} autoridades con feed vivo:")
    for iso, nombre, url in nuevas:
        print(f"   {iso}  {nombre[:42]:42s} {url[:58]}")
    print(f"\n{len(sin_feed)} no declaran feed en su portada:")
    for iso, nombre, _ in sin_feed:
        print(f"   {iso}  {nombre[:52]}")
    for iso, nombre, por in caidas:
        print(f"   {iso}  {nombre[:34]:34s} {por}")
    print("\n" + ("Padrón escrito." if "--aplicar" in sys.argv
                  else "Nada escrito. Con --aplicar se incorporan."))


if __name__ == "__main__":
    main()
