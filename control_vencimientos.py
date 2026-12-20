# -*- coding: utf-8 -*-
"""Control de vencimientos: ninguna alerta vence sin que alguien la juzgue.

**POR QUÉ EXISTE.** El 20/12/2026 la dirección pidió las alertas vigentes para
difusión y aparecieron dos que ya habían vencido sin evaluar: Colombia el 18 y
Venezuela el 19. La portada seguía anunciando «4 alertas vigentes» cuando había
dos. Nadie avisó: el plazo se cumplió y no pasó nada. Lo encontró una persona
preguntando por otra cosa, dos días tarde.

**POR QUÉ ES LO MÁS GRAVE QUE PUEDE FALLAR ACÁ.** Una plataforma de alerta
temprana no vale por lo que anuncia sino por su marcador, y el marcador sólo
existe si los plazos se cierran. Una alerta que vence y nadie juzga no es una
tarea pendiente: es un juicio que la casa evitó. Y mientras tanto la página dice
que sigue abierta, que es afirmar algo falso.

**QUÉ NO AUTOMATIZA.** El veredicto. `ocurrió`, `no ocurrió` y `sin evidencia`
los decide una persona contra el criterio de resolución, y así queda: se
automatiza el proceso, nunca el juicio. Esto avisa, arma el expediente y lo deja
a mano; firmar es de la dirección.

**EL ROJO QUIERE DECIR ALGO.** Un control que frena la corrida por algo ya
sabido deja la plataforma sin salir todos los días y a los quince nadie lo mira.
Así que hay dos tiempos, y están declarados:

  *gracia*   hasta TOLERANCIA días después de vencer. Avisa fuerte y no frena:
             el criterio suele apoyarse en un boletín oficial que se publica
             con un día de atraso, y juzgar antes sería juzgar sin la fuente.
  *rojo*     pasada la gracia. Ahí ya no es un trámite demorado, es un juicio
             abandonado, y corresponde parar.
"""
import json
import sys
from datetime import date
from pathlib import Path

RAIZ = Path(__file__).resolve().parent
ALERTAS = RAIZ / "alertas"
TOLERANCIA = 3


def vencidas_sin_juzgar(hoy=None):
    """Las publicadas cuyo plazo ya pasó y que no tienen resultado."""
    hoy = hoy or date.today()
    fuera = []
    for f in sorted(ALERTAS.glob("*.json")):
        if f.name.endswith("-dictamen.json"):
            continue
        a = json.loads(f.read_text(encoding="utf-8"))
        if a.get("estado") != "publicada" or a.get("resultado"):
            continue
        vence = (a.get("juicio") or {}).get("vence")
        if not vence or str(vence).startswith("COMPLETAR"):
            # Una alerta publicada sin fecha de vencimiento no puede cerrarse
            # nunca, así que es el mismo defecto por otra puerta y se informa.
            fuera.append((a, None))
            continue
        atraso = (hoy - date.fromisoformat(vence)).days
        if atraso > 0:
            fuera.append((a, atraso))
    return fuera


def main():
    fuera = vencidas_sin_juzgar()
    if not fuera:
        print("Control de vencimientos: ninguna alerta venció sin juzgar.")
        return 0
    graves = [x for x in fuera if x[1] is None or x[1] > TOLERANCIA]
    print(f"Control de vencimientos: {len(fuera)} "
          f"{'alerta venció' if len(fuera) == 1 else 'alertas vencieron'} sin juzgar.\n")
    for a, atraso in fuera:
        j = a.get("juicio") or {}
        cuando = ("SIN FECHA DE VENCIMIENTO, no puede cerrarse nunca"
                  if atraso is None else
                  f"venció hace {atraso} día{'s' if atraso != 1 else ''} "
                  f"({j.get('vence')})")
        print(f"  {a['id']} · {a['pais']} · {a['eje']}")
        print(f"      {cuando}")
        print(f"      anunció: {str(j.get('hecho_anunciado'))[:120]}…")
        print(f"      banda: {j.get('probabilidad')} · confianza {j.get('confianza')}")
        print(f"      para cerrarla:  python alerta.py vencer {a['id']} "
              f"<ocurrio|no_ocurrio|sin_evidencia>")
        print("")
    if graves:
        print(f"  EN ROJO: {', '.join(x[0]['id'] for x in graves)}.")
        print(f"  Pasados {TOLERANCIA} días no es un trámite demorado: es un juicio")
        print("  abandonado, y la página sigue diciendo que esas alertas están abiertas.")
        return 1
    print(f"  Dentro de la gracia de {TOLERANCIA} días: no frena la corrida.")
    print("  El criterio suele apoyarse en un boletín oficial que sale con atraso,")
    print("  y juzgar antes de que la fuente publique es juzgar sin la fuente.")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    raise SystemExit(main())
