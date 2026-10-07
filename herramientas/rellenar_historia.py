# -*- coding: utf-8 -*-
"""Rellena la historia de hechos de GDELT en esta máquina, sin gastar nada.

**Por qué existe.** Hasta el 7/10/2026 el colector emparejaba el país por el
nombre que escribe GDELT, letra por letra. GDELT escribe «Trinidad And Tobago»
con A mayúscula y el padrón decía «Trinidad and Tobago»: no emparejaban, y todos
los hechos de cuatro Estados se tiraban sin dejar rastro. El emparejamiento ya
está corregido, pero **la historia anterior quedó vacía para esos cuatro**, y la
historia es lo que el detector usa como línea de base.

**Por qué acá y no en el robot.** Medido el 7/10/2026: un día de historia cuesta
3,7 segundos en esta máquina y unos 66 en el robot de GitHub. Un año entero son
**23 minutos acá** contra unos 400 allá, y el robot tiene 2.000 minutos por mes
en total. La regla de la casa es que lo pesado corre en la PC. No se gasta un
token: esto es un programa, no una conversación.

**Qué toca.** Vuelve a calcular las dos series de hechos —protestas y violencia—
para los 33 Estados y los días que se le pidan. Para los Estados que ya estaban
bien, el valor recalculado es el mismo. No toca ninguna otra serie, ni las
alertas, ni el tablero.

    python rellenar_historia.py            un año (365 días)
    python rellenar_historia.py 180        medio año
    python rellenar_historia.py 365 --subir   además lo sube al depósito
"""
import io
import csv
import subprocess
import sys
import time
import zipfile
from datetime import date, timedelta
from pathlib import Path

try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
except (AttributeError, ValueError):
    pass

RAIZ = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RAIZ / "colectores"))
from comun import guardar_serie, padron, pedir  # noqa: E402
import eventos  # noqa: E402


def barra(hecho, total, arranque):
    ancho = 34
    lleno = int(ancho * hecho / total)
    pasado = time.time() - arranque
    falta = (pasado / hecho * (total - hecho)) if hecho else 0
    return (f"\r  [{'█' * lleno}{'·' * (ancho - lleno)}] {hecho:>3}/{total}"
            f"  faltan {falta / 60:4.1f} min ")


def main():
    dias = 365
    for a in sys.argv[1:]:
        if a.isdigit():
            dias = int(a)
    subir = "--subir" in sys.argv

    nombres = {eventos._clave(p["nombre_en"]): p["iso3"] for p in padron()}
    hoy = date.today()
    # El archivo del día en curso todavía no está cerrado: se empieza por ayer.
    fechas = [hoy - timedelta(days=k) for k in range(1, dias + 1)]

    print(f"\nRelleno de la historia de hechos · {dias} días\n")
    print(f"  Son unos {dias * 3.7 / 60:.0f} minutos y {dias * 5.3 / 1000:.1f} GB de descarga.")
    print("  Se puede cortar con Ctrl+C: lo que ya se bajó queda guardado.\n")

    prot, viol = [], []
    fallados = 0
    arranque = time.time()
    for n, dia in enumerate(fechas, 1):
        try:
            crudo = pedir(eventos.URL.format(fecha=dia.strftime("%Y%m%d")),
                          segundos=180, intentos=2, espera=10)
            z = zipfile.ZipFile(io.BytesIO(crudo))
            texto = io.TextIOWrapper(z.open(z.namelist()[0]), encoding="utf-8",
                                     errors="replace")
            p, v = {}, {}
            for f in csv.reader(texto, delimiter="\t"):
                if len(f) < 56:
                    continue
                iso = nombres.get(eventos._clave((f[50] or "").split(", ")[-1]))
                if not iso:
                    continue
                raiz = (f[28] or "")[:2]
                if raiz in eventos.PROTESTA:
                    p[iso] = p.get(iso, 0) + 1
                elif raiz in eventos.VIOLENCIA:
                    v[iso] = v.get(iso, 0) + 1
            d = dia.isoformat()
            for e in padron():
                prot.append((d, e["iso3"], p.get(e["iso3"], 0)))
                viol.append((d, e["iso3"], v.get(e["iso3"], 0)))
        except KeyboardInterrupt:
            print("\n\n  Cortado a mano. Se guarda lo que ya se bajó.")
            break
        except Exception as e:  # noqa: BLE001 — un día que falla no tumba el relleno
            fallados += 1
            print(f"\r  {dia}: no se pudo ({type(e).__name__}). Se sigue.          ")
        sys.stdout.write(barra(n, len(fechas), arranque))
        sys.stdout.flush()

    print("\n")
    if not prot:
        print("  No se bajó ningún día. No se escribe nada.")
        return 1
    guardar_serie("eventos_protesta", prot)
    guardar_serie("eventos_violencia", viol)
    dias_ok = len({f for f, _, _ in prot})
    print(f"  Guardado: {dias_ok} días de historia, {fallados} día(s) sin archivo.")

    # Lo que cambió para los cuatro que estaban ciegos, que es el punto de todo
    # esto. Se muestra para que se vea el efecto y no haya que creerlo.
    print("\n  Lo que aparece en los Estados que estaban en cero:")
    for iso in ("TTO", "VCT", "ATG", "KNA", "BHS"):
        pv = sum(x for _, i, x in viol if i == iso)
        pp = sum(x for _, i, x in prot if i == iso)
        print(f"    {iso}: {pp} protestas · {pv} hechos de violencia")

    if subir:
        print("\n  Subiendo al depósito…")
        for orden in (["git", "add", "datos/series/eventos_protesta.csv",
                       "datos/series/eventos_violencia.csv"],
                      ["git", "commit", "-m", f"Historia de hechos rellenada: {dias_ok} dias"],
                      ["git", "pull", "--rebase"], ["git", "push"]):
            r = subprocess.run(orden, cwd=RAIZ, capture_output=True, text=True)
            if r.returncode and "nothing to commit" not in (r.stdout + r.stderr):
                print(f"    se detuvo en «{' '.join(orden[:2])}»: "
                      f"{(r.stderr or r.stdout).strip()[:200]}")
                return 1
        print("    Subido.")
    else:
        print("\n  No se subió nada: los archivos quedaron en esta máquina.")
        print("  Para subirlos, volvé a correrlo con  --subir")
    return 0


if __name__ == "__main__":
    sys.exit(main())
