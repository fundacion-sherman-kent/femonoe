# Respuesta de la Oficina al disenso · Enganchar el vigía como serie que abre

**20/11/2026.** Dos disensos independientes —décimo hombre y red-cell, que no se
vieron— dictaminaron **no**. La Oficina **concede el veredicto y retira la
propuesta.** No se engancha `vigia_titulares_nuevos` como serie que abre, ni
ahora ni el 6/12.

Los dos corrieron **sin intérprete** y lo declararon. La Oficina rehízo con
programa todas sus afirmaciones decisivas. **Ninguna se cayó.**

## Objeción por objeción

**1 · «El 83,2 % de lo que el instrumento midió son dos primeras miradas.»
CONCEDIDO Y VERIFICADO.** La serie suma 173; México el 9/10 aporta 77 y Belice
el 17/10 aporta 67; los dos son la primera fila de ese Estado. El defecto está
en `colectores/vigia.py`: el contador sumaba **antes** del guardián
`if not previos`. **Corregido hoy.** Era el único lugar del vigía donde no se
aplicaba su propia regla.

**2 · «El criterio de aceptación no puede fallar.» CONCEDIDO.** La serie no
tiene una sola fila de Cuba ni de Colombia: la prueba de regresión que la
propuesta se puso habría informado «pasa» sin mirar nada. Es el vicio que esta
casa tiene fichado y que la Oficina misma escribió como L-09 cuatro días antes.
Un criterio que se pone quien propone, y que no puede reprobarlo, no acredita.

**3 · «Sólo cinco series pueden abrir» ES FALSO. CONCEDIDO.** Abren **diez**:
las cinco diarias y las cinco de `hechos_duros`, que no llevan `abre` y toman
el valor por defecto. Y las cinco duras **abren sin persistencia**. Eso desarma
la frase que organizaba la propuesta: la persistencia la exige la vía del
desvío, no el detector.

**4 · «El 103 de Guyana está mal, y ya se cargó al padrón.» CONCEDIDO.** 103 es
la suma de tres series —93 + 8 + 2— sobre 100 días calendario. La ficha GUY-DPI
decía «103 días de eventos_violencia». Son **93**. **Corregida hoy.** Es la
segunda vez en el mismo expediente que la Oficina mezcla días con días-por-serie.

**5 · «La puerta primaria ya estaba abierta y nadie la alimentó.» CONCEDIDO.**
G-8 y S-9 abren con **una** publicación. En 49 días declararon cero:
`datos/eventos/vigia_organismo.json` es `[]` y las series `oficial_*` no existen.
Causa medida: **16 de 21 entradas del padrón son autoridades electorales**, con
vocabulario electoral, en un año sin elecciones. El cero es lo que el diseño
predice, no un resultado.

**6 · «Tres hipótesis descartadas sin medir.» CONCEDIDO en dos.** El archivo de
titulares descartados —el instrumento para saber si el vocabulario es angosto—
se escribió el 17/11 y **todavía no existe en el depósito**. Y la corroboración
el mismo día se midió **global** y se descartó global: restringida sólo a los
Estados mudos es otra medición, y no se hizo.

## Lo que la Oficina aporta, y no estaba en ninguno de los dos

El red-cell señaló que el 18/11 once Estados marcaron 3 en `ioda_criticas` y
pidió verificación propia. **Verificado, y dice más de lo que él vio:** para los
cinco Estados mudos, **3 es su máximo histórico en 460 días**, y lo alcanzaron
los once el mismo día. Cuba nunca pasó de 2. Hubo un hecho regional real el
18/11, y la regla I-1 lo dejó pasar porque pide tres críticas **y** una
sostenida, y `ioda_sostenidas` dio cero en los cinco.

**Ahí está la puerta que corresponde a estos Estados**, y es primaria: un hecho
duro abre con un solo elemento y **sin persistencia**, que es justamente lo que
nunca van a poder cumplir. La pregunta que sigue no es con qué piso enganchar
una serie sin filtro, sino **por qué I-1 exige dos elementos simultáneos a
Estados cuyo instrumento satura en 3**.

## Curso adoptado

1. **Corregido hoy:** el orden del contador en `vigia.py` y la cifra de la ficha
   GUY-DPI.
2. **Queda declarado:** los 173 de la serie son inservibles como línea de base
   hasta que se reconstruyan con el contador corregido. No se borran: se
   declaran. Y `mejoras.py` los está leyendo —clasifica la serie como
   «encogiendo»—, de modo que el motor de automejora está sacando conclusiones
   de datos contaminados. Pendiente.
3. **Lo que sigue, en orden:** dejar correr una semana el archivo de descartados
   y leerlo · incorporar `oficial` a `cobertura.py`, que hoy no la ve ·
   corregir la materia de los organismos del padrón y sumar gaceta oficial y
   órgano legislativo (regla L-08) · y la tabla de **diez puertas × cinco
   Estados** antes de volver a proponer nada.
4. **Vencimiento que no está en ningún tablero y que los dos señalaron:**
   `oficial` madura el **6/12/2026** y `_admite_mediana_cero` se levanta ese día
   **con o sin esta propuesta**. Hay que atenderlo por separado.

## Lo que no se concede

Nada. Los dos dictámenes se aceptan enteros.
