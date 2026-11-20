# IMPUGNACIÓN — enganchar el vigía como serie que abre (`propuesta-vigia-abre.md`)

**Célula roja · Fundación Sherman Kent · 20 de noviembre de 2026**

**Marco declarado.** Impugnación estructurada: verificación de supuestos clave,
premortem de Klein y análisis de hipótesis de baja probabilidad y alto impacto.
La célula roja **no sostiene la tesis contraria** —de eso se ocupa el décimo
hombre en paralelo—: ataca el razonamiento, los supuestos y el uso de la
evidencia, y devuelve vulnerabilidades.

**Antecedente consultado.** No se halló `fuentes/lecciones.md` ni
`fuentes/juicios.md` en este depósito; se declara el vacío. El antecedente
efectivo se tomó de `umbrales.json` (`cambios` 0.2 a 1.4),
`revision/por-que-no-hay-alertas-en-la-mayoria-de-los-estados.md` (26/10/2026),
`revision/dictamen-uno-solo-abre.md` (16/11/2026),
`revision/los-cinco-que-no-pueden-senalar.md` (17/11/2026),
`revision/tiempo-real-en-los-33-estados.md` (4/11/2026) y
`revision/vocabulario-del-vigia-2026-10-07.md`.

**Fecha de corte.** 20 de noviembre de 2026.

**Lo que esta impugnación NO pudo hacer, dicho antes de las conclusiones.** En
esta sesión **no hubo intérprete disponible**: no se corrió un solo programa. Las
cifras de abajo salen de lectura directa de los archivos y de aritmética hecha a
mano sobre los datos extraídos, archivo y línea citados en cada caso. Todo lo que
exige recorrer 461 días con medianas móviles —en particular el conteo de «días
que pasan la regla entera»— **no se pudo reproducir** y queda señalado como tal,
no insinuado como refutado.

---

## Veredicto

**NO SOSTIENE.** La propuesta mide con cuidado el estado del instrumento y **no
mide una sola vez el efecto del cambio**; el número que carga todo su argumento
—los cruces de Guyana— ha sido publicado por la propia casa como 22, 25 y 18 en
veinticinco días sin que nadie reconcilie las tres cifras; y la serie que
propone enganchar no es la serie de la familia `oficial`: es un recuento sin
filtro de vocabulario, contaminado por el arranque de cada organismo y por las
caídas del robot, que mide tanto a los Estados como la salud del recolector.

---

## Ataques por juicio

### J-1 · «Sólo cinco series pueden abrir: `eventos_protesta`, `eventos_violencia`, `cloudflare_cortes`, `cloudflare_deliberados` y `ooni_panel`» (líneas 13-14)

**Vector de ataque.** Es falso tal como está escrito, y el error no es
cosmético: sostiene el diagnóstico entero. En `detector.py:329` la prueba es
`abre = [s for s in del_eje if s.get("abre", True)]`. Las cinco reglas de
`hechos_duros` —`acled_hecho_grave` (S-3), `ioda_corte` (I-1), `ooni_bloqueo`
(I-2), `oficial_gobernabilidad` (G-8) y `oficial_seguridad` (S-9)— **no llevan
`abre` en `umbrales.json`**, de modo que entran por el valor por omisión y
**abren**. Son diez puertas, no cinco. Y las cinco de hechos duros **no exigen
persistencia**: `_hechos_duros` lee un solo día.

Esto desarma la frase que organiza la propuesta: «el detector exige persistencia
de dos días en la misma serie». Lo exige la vía del desvío, no el detector. La
casa ya construyó, el 7/10/2026 y para estos mismos Estados, una puerta que abre
con **una** publicación y sin persistencia.

**Fuerza del ataque: fatal.** El diagnóstico no es que falte una puerta: es que
la puerta que se construyó para Bahamas y San Cristóbal **no abrió nunca**, y la
propuesta no lo dice.

**Qué debería cambiar en el producto.** Reescribir la sección «Por qué se
propone» separando las dos vías, y declarar el estado de cada una de las diez
puertas para los cinco Estados.

---

### J-2 · «Hoy esa serie se recolecta y no figura en `umbrales.json`» (línea 12) · lo que la propuesta omite sobre la familia `oficial`

**Vector de ataque.** Verificado en el depósito, hoy:

| Verificación | Resultado |
|---|---|
| `datos/series/oficial_gobernabilidad.csv` | **no existe** |
| `datos/series/oficial_seguridad.csv` | **no existe** |
| `datos/series/oficial_entorno.csv` | **no existe** |
| `datos/eventos/vigia_organismo.json` | **`[]`** — vacío |
| `datos/vigia_descartados.jsonl` | **no existe** |

`colectores/comun.py:76-77` — `leer_serie` devuelve `{}` cuando el archivo no
existe. Por lo tanto **G-8 y S-9 no pueden declararse: leen una serie que no está
escrita**, y `colectores/vigia.py:370-375` sólo escribe esas tres series
`if filas`, es decir sólo cuando hubo un titular con vocabulario. El comentario
del propio colector, fechado el 17/11/2026 (`vigia.py:389-402`), lo dice sin
rodeos: «el vigía había leído **173 titulares nuevos de 19 organismos en 46 días
y producido CERO hechos de calendario**. Nadie lo notó porque no había dónde
mirarlo».

El agravante institucional: el 16/11/2026 la Oficina **retiró** la propuesta de
`cloudflare_deliberados` y adoptó la alternativa del décimo hombre, que es
exactamente esta familia (`mejoras.py:333-353`: «La puerta ya está abierta y es
primaria. La familia `oficial` abre con una sola publicación y madura el
6/12/2026»). Cuatro días después se propone cambiar el detector **sin informar
que la puerta adoptada tiene cero hechos en cuarenta y nueve días**.

**Fuerza del ataque: fatal.** La propuesta describe el estado del instrumento
con honestidad en siete renglones y deja afuera el único dato que decide: la
familia a la que se le quiere dar poder de apertura no ha producido nada, y su
serie sustantiva no existe en disco.

**Qué debería cambiar en el producto.** Declararlo en la primera línea de «El
estado real del instrumento», con las rutas de archivo. Y someter primero la
pregunta que corresponde: por qué 173 titulares no coincidieron con un
vocabulario de 60 términos en tres idiomas.

---

### J-3 · «Incorporar `vigia_titulares_nuevos` … familia `oficial`» · la sustitución que no se nombra

**Vector de ataque.** `vigia_titulares_nuevos` **no es** la serie de la familia
`oficial`. Son dos mediciones distintas, y el propio colector las separa a
propósito:

- `vigia_titulares_nuevos` (`vigia.py:366-367`) cuenta **todos** los titulares
  nuevos de **todos** los organismos del Estado, sin filtro de vocabulario y sin
  eje.
- `oficial_gobernabilidad` / `oficial_seguridad` / `oficial_entorno`
  (`vigia.py:370-375`) cuentan sólo los titulares que coinciden con el
  vocabulario, **por eje**.

La familia `oficial` se autorizó el 7/10/2026 sobre una proposición precisa, y
está escrita en el documento que la dirección aprobó antes de que midiera nada
(`vocabulario-del-vigia-2026-10-07.md`, §1): «**De un organismo oficial, la
señal no es el hecho: es la respuesta institucional excepcional al hecho.**» Y
el mismo documento explica por qué: «Una policía publica delitos porque ése es
su trabajo. Si el vocabulario incluye "homicidio", el vigía va a disparar todos
los días y la familia nueva nace siendo ruido».

Enganchar `vigia_titulares_nuevos` con `abre: true` hace **exactamente eso**,
sin la palabra «homicidio»: convierte «el organismo publicó algo» en una señal
que abre alerta. Cambia la proposición sin cambiar el nombre de la familia, y
hereda el privilegio que se le concedió a la otra proposición.

**Y el eje queda sin dueño.** `evaluar` agrupa la corroboración por `(iso3, eje)`
(`detector.py:317-331`). La serie suma organismos de materias distintas —en
Bahamas, la policía (`materia: seguridad`) y la Oficina del Primer Ministro
(`materia: gobernabilidad`), `autoridades.json`—, de modo que **cualquier eje que
se le asigne es falso para la mitad de sus organismos**, y desde el 6/12/2026
esa familia corrobora. Las tres series por eje existen justamente para que eso
no pase.

**Fuerza del ataque: fatal.** Es un cambio de objeto de medición presentado como
un cambio de configuración.

**Qué debería cambiar en el producto.** Si se quiere una serie que abra, tiene
que ser una de las tres por eje, no el recuento agregado. Y entonces el problema
vuelve a ser el vocabulario, que es donde estaba.

---

### J-4 · «Los valores son heterogéneos de un modo que importa: Bahamas llega a 2 y México a 77, Belice a 67» (líneas 51-52)

**Vector de ataque.** Esos dos valores son, con alta probabilidad, **el arranque
del colector y no una medida de escala**, y hay un defecto de código que lo
explica. En `vigia.py:171-186`:

```python
nuevos = [t for t in ahora if t.lower() not in previos]
guardar_instantanea(clave_org, ahora, cuando)
acum["por_pais"][iso3] = acum["por_pais"].get(iso3, 0) + len(nuevos)   # ← suma
if not previos:
    print(f"  {clave_org}: primera instantánea, {len(ahora)} titulares. "
          f"No se declara cambio contra la nada.")
    return True                                                         # ← recién acá corta
```

La suma a `por_pais` ocurre **antes** del guardián `if not previos`. Es decir:
la serie por eje excluye deliberadamente la primera instantánea —«no se declara
cambio contra la nada»— y `vigia_titulares_nuevos` **la incluye entera**. Un
organismo que entra al padrón vuelca toda su portada a la serie el primer día.

El orden de magnitud cierra: `autoridades.json` registra que BHS-POL se probó con
**68 titulares**, BHS-OPM con **35** y KNA-GOB con **71**. México tiene dos
entradas (INE y el Instituto Estatal Electoral de Chihuahua, agregado como
entrada subnacional al corregirse el padrón el 2/10/2026) y el valor 77 aparece
el 9/10. Belice marca 67 el 17/10, el mismo día en que entró el vocabulario en
inglés para BLZ, GUY y BRB.

**Esto es la reincidencia exacta del acta del 26/10.** Ese día la casa movió la
madurez de `redes` por un escalón de ×39 que **no existía**: era «un valor que el
propio colector había destruido» (`umbrales.json`, cambio 1.4, 17/11/2026 —
**tres días antes de esta propuesta**). La lección que quedó en pie fue: antes de
interpretar un salto, verificar que no lo produjo el recolector. Acá se
interpreta un salto de ×38 entre Estados sin esa verificación.

**Fuerza del ataque: serio.** No invalida la propuesta por sí solo, pero
invalida el único argumento que la propuesta da sobre el piso —el que la
dirección tiene que decidir.

**Qué debería cambiar en el producto.** Mover la suma a `por_pais` debajo del
`if not previos` —o restar `len(ahora)` en la primera instantánea— y recomputar
la serie antes de usarla para elegir un piso. Y declarar que el 20/11/2026
entraron al padrón **dos organismos nuevos**, GUY-DPI y KNA-SKNIS, ninguno con
instantánea: su primera lectura va a producir el mismo volcado, **en dos de los
cinco Estados que motivan el cambio**.

---

### J-5 · «La serie arranca el 2/10/2026: 32 días distintos de historia» (línea 45)

**Vector de ataque.** Los 32 días son correctos y están mal descritos. La serie
no tiene 32 días consecutivos: tiene **26 días (2 al 27/10) + 6 días (12 al
17/11), con un hueco de quince días del 28/10 al 11/11** —el que coincide con las
caídas del robot ya declaradas para `redes`— y **tres días de atraso** al día de
hoy. El hueco no está declarado, y es el dato que decide si la regla puede
evaluarse.

Rehecha la cuenta sobre `datos/series/vigia_titulares_nuevos.csv` para Bahamas,
el Estado que la propuesta pone como caso:

> Día a evaluar 2026-11-17. Ventana de base: 2026-10-20 a 2026-11-16. Días de
> BHS presentes en esa ventana: **11** (10-20, 10-22, 10-23, 10-24, 10-26,
> 10-27, 11-12, 11-13, 11-14, 11-15, 11-16).
> `detector.py:113` exige `len(base) >= C["dias_base"] // 2`, es decir **14**.
> **11 < 14 → `cruza()` devuelve `None`.**

**Aprobada hoy, la propuesta produce cero para Bahamas**, y no por falta de
hechos: por falta de filas. Lo mismo vale para cualquier Estado de la serie
mientras el hueco de quince días esté dentro de la ventana de 28, es decir hasta
el **9/12/2026** como mínimo.

**Y el problema es estructural, no del hueco.** La serie sólo recibe fila de los
organismos que el vigía reportó como movidos y que además se pudieron leer
(`vigia.py:340-361`). Un organismo que no se movió no deja fila; uno cuya portada
«vino sin titulares» tampoco (`vigia.py:172-174`); y una corrida cortada por el
presupuesto de 140 segundos deja fuera a los que no llegó a mirar
(`vigia.py:342-344`). **La ausencia de fila no es un cero y el cero no es un
cero comparable**: el denominador cambia todos los días. `_desvio_diario` supone
una serie diaria de denominador estable. No lo es.

**Fuerza del ataque: fatal.** Una serie cuyo valor depende de cuántos organismos
pudo mirar el robot ese día no puede ser una serie que abre alerta. Mide, en
parte, la salud del recolector.

**Qué debería cambiar en el producto.** Declarar el hueco y el atraso. Y antes
de enganchar nada, hacer que el colector escriba fila en cero para **todos** los
organismos del padrón que miró y para los que no pudo mirar escriba ausencia
explícita, de modo que el detector distinga «no publicó» de «no se pudo leer».

---

### J-6 · «El criterio de aceptación que cualquier cambio del detector debe pasar» (líneas 60-63)

**Vector de ataque.** El criterio se declara y **no se corre**. Y si se corriera,
no podría rechazar este cambio, por tres razones independientes:

1. **Es vacuo por construcción para un cambio aditivo.** El criterio exige
   *conservar* Cuba 19-25/9 y Colombia 14-15/10. Agregar una serie sólo puede
   **sumar** cruces; no puede borrar los existentes. `probar_candidatos.py:127-129`
   cuenta un acierto cuando encuentra el par (iso3, eje) en la ventana: agregar
   una serie nunca lo hace desaparecer. El criterio **tiene cero poder
   discriminante** sobre esta propuesta.
2. **Es vacuo por datos.** La serie arranca el 2/10/2026 y la ventana cubana es
   de septiembre: está vacía ahí. Es el mismo defecto que el décimo hombre nombró
   el 16/11 sobre `cloudflare_deliberados` —«con cero eventos, el criterio de
   aceptación del 26/10 se aprueba vacío»— **cuatro días antes, en este mismo
   expediente**.
3. **Se puede satisfacer con una serie que no abre.** `probar_candidatos.py:128`
   compara `u["eje"] == eje_c` sobre **todas** las `diarias` salvo `redes`,
   incluidas las que llevan `abre: false`. La conservación de «CUB · entorno
   informativo» la puede dar `ooni_confirmados` o `ioda_alertas`, que **no pueden
   abrir una alerta**. El criterio no verifica que la alerta siga naciendo:
   verifica que algún cruce del mismo eje siga existiendo.

**Fuerza del ataque: fatal para el uso que la propuesta hace del criterio, y
serio para el criterio mismo.** La casa viene aprobando cambios de regla contra
una prueba que no puede reprobarlos.

**Qué debería cambiar en el producto.** El criterio de aceptación de un cambio
**aditivo** tiene que ser un techo de volumen y una tasa de falsos, no una
conservación. Para esta propuesta: cuántas señales produce la serie corrida hacia
atrás, en qué Estados, cuántas sobreviven a la persistencia y cuántas quedan
rotuladas fuente única. Son cuatro números y la propuesta no da ninguno.

---

## Supuestos no declarados que encontré

Enumerados; el que no se sostiene va marcado.

| | Supuesto | ¿Se sostiene? |
|---|---|---|
| S-1 | La persistencia de dos días en la misma serie es lo que impide señalar a los cinco Estados | **Parcial.** Vale para GUY y ATG; para BHS y KNA no hay nada que persistir (no llegan al piso de ninguna serie que abra) y para LCA sólo hay dos días en 461 |
| S-2 | Sólo las series `diarias` con `abre` distinto de `false` pueden abrir | **NO.** Las cinco reglas de `hechos_duros` abren por omisión y sin persistencia (`detector.py:329`) |
| S-3 | `vigia_titulares_nuevos` es la serie de la familia `oficial` | **NO.** Es el recuento sin filtro de vocabulario y sin eje; la familia tiene tres series propias, que no existen en disco |
| S-4 | Los valores de la serie miden actividad del Estado | **NO.** Miden titulares nuevos de los organismos **que el robot alcanzó a leer ese día**, con la primera instantánea de cada organismo incluida entera |
| S-5 | Un piso, único o por Estado, basta para gobernar la serie | **NO.** Con mediana 0 —el caso de 25 de los 33— el piso no decide: decide la cola de Poisson, y ésa se habilita sola el 6/12 (`_admite_mediana_cero` → `_madura`) |
| S-6 | `_admite_mediana_cero` protege de las líneas de base contaminadas | **NO.** Es un guardián **de calendario**, no de calidad de base: devuelve `_madura(familia, dia)`. Supone que a los 60 días una familia tiene base usable. Para el vigía ese supuesto es falso, porque su base se destruye cada vez que entra un organismo o una portada se rediseña |
| S-7 | La familia `oficial` madura el 6/12/2026 con línea de base | **NO.** Madura con `vigia_organismo.json` en `[]` y sin las tres series por eje escritas |
| S-8 | El criterio de aceptación de la casa puede reprobar este cambio | **NO.** Es un criterio de conservación aplicado a un cambio aditivo (J-6) |
| S-9 | La serie está bajo control de frescura | **NO.** `datos/cobertura.json` (medido 19/11/2026) declara **cinco** familias —`hechos_gdelt`, `ooni`, `ioda`, `cloudflare`, `redes`—. `oficial` **no está**, porque `cobertura.py:78-79` arma las familias desde `CONF["diarias"]` y `oficial` sólo vive en `hechos_duros`. Una serie que abre y que ningún control de atraso mira |
| S-10 | Los cinco Estados no pueden producir ninguna señal | **No verificado, y más frágil de lo que parece.** El 18/11/2026 `ioda_criticas` marcó exactamente **3** en ATG, BHS, BLZ, BRB, DMA, GRD, GUY, KNA, LCA, SUR y VCT el mismo día. I-1 pide 3 críticas **y** una sostenida; `ioda_sostenidas` ese día dio 0 en los cinco (1 sólo en HTI y SLV). Los cinco quedaron **a un dato** de un hecho duro, dos días antes de escribirse la propuesta, y eso no figura |

**El supuesto más peligroso es S-6**, porque es invisible y tiene fecha. El
guardián que hoy hace que la propuesta parezca inocua se levanta solo el
6/12/2026.

---

## Mediciones rehechas · mi número al lado del suyo

Todas sobre los archivos del depósito, con la ruta y el criterio a la vista.

### M-1 · «Guyana · 103 días que cruzan el piso»

| | Cifra |
|---|---|
| Propuesta (línea 23) | **103 días** |
| `autoridades.json`, ficha GUY-DPI (escrita hoy) | «cruza el piso de **eventos_violencia 103 dias** de 461» |
| **Mi conteo** | **103 pares (día, serie)** · **100 días distintos** · **93 para `eventos_violencia` sola** |

Reproducción, serie por serie, sobre `datos/series/`:

| Serie | Piso | Filas de GUY ≥ piso | Evaluables (base ≥ 14 días) |
|---|---|---|---|
| `eventos_violencia` | 8 | **98** | **93** (quedan fuera 19, 26, 27, 28 y 29/8/2025: la serie arranca el 17/8/2025 y el primer día con 14 días de base es el 31/8) |
| `eventos_protesta` | 5 | **9** | **8** (queda fuera 29/8/2025) |
| `cloudflare_cortes` | 1 | **2** (23/9 y 30/10/2026) | **2** |
| `cloudflare_deliberados` | 1 | 0 | 0 |
| `ooni_panel` | 20 | sin panel utilizable en GUY (`umbrales.json`, `ooni_definicion.cobertura`) | — |
| | | **109** | **103** |

El 103 se reproduce **exactamente**, y es la suma de tres series. Días
calendarios distintos: 100 (hay tres coincidencias — 4/1/2026 y 15/11/2026 entre
protesta y violencia, 30/10/2026 entre cloudflare y violencia).

**Dos consecuencias.** Primera: la columna se titula «Días» y cuenta
día × serie; la tercera columna —pares de días seguidos— **sí** se cuenta por
serie. La tabla mezcla las dos unidades, que es la familia del error ya corregido
en este expediente. Segunda: la ficha de GUY-DPI, cargada hoy al padrón,
atribuye los 103 a `eventos_violencia` sola. **Ese número es 93.** El renglón
que justifica la incorporación de una fuente nueva lleva una cifra que pertenece
a tres series.

### M-2 · Los cruces de Guyana: tres cifras de la casa para la misma cosa

| Documento | Fecha | Ventana | Cruces de Guyana |
|---|---|---|---|
| `por-que-no-hay-alertas-en-la-mayoria-de-los-estados.md` | 26/10/2026 | 436 días | «cruzó **22** días y nunca dos seguidos» |
| `herramientas/probar_candidatos.py`, línea 90 | 17/11/2026 | 458 días | «cruza el umbral **25** veces y NUNCA dos dias seguidos» |
| `propuesta-vigia-abre.md` | 20/11/2026 | 461 días | «**18** días que pasan la regla entera» |

La ventana crece en los tres y el conteo no es monótono. Con la misma regla y la
misma serie eso es imposible: o cambió la serie bajo la medición, o cambió el
conjunto de series contadas, o una de las tres está mal. **La propuesta usa la
más baja de las tres y no menciona las otras dos.** No pude reproducir ninguna
—exige medianas móviles sobre 461 días y no hubo intérprete—, así que **no digo
cuál es la correcta: digo que la dirección no puede apoyarse en ninguna.**

La causa más probable, que la casa puede verificar en una corrida:
`medir_cobertura.py:98-110` y `probar_candidatos.py:104-126` acumulan
`sueltos`/`n` **sobre todas las `diarias` salvo `redes`**, incluidas las que
llevan `abre: false` (`ioda_alertas`, `ooni_confirmados`, `ooni_tasa`). El 18
parece ser el mismo conteo restringido a las series que abren. Si es así, las
tres cifras miden tres cosas y ninguna de las tres documentos lo dice.

### M-3 · La línea de base de volumen

| | Cifra |
|---|---|
| Propuesta (línea 39) | «de **3,8** a 0,7 señales por semana» |
| `por-que-no-hay-alertas…` 26/10 | 302/año = **5,8**/semana |
| **`datos/cobertura.json`, medido 19/11/2026** | suma de `senales_por_ano_por_estado` = **316,3/año = 6,1/semana** (mi suma de los 28 valores publicados) |

Tres valores para el mismo denominador, con un día de diferencia entre el
canónico y la propuesta. Y en los Estados que la propuesta nombra:

| Estado | Propuesta (línea 36) | `cobertura.json` 19/11 |
|---|---|---|
| ARG | 11 | **12,8** |
| BRA | 13 | 13,0 |
| BOL | 9 | **7,2** |

Bolivia difiere en un 25 %. Ninguna de las dos cifras es trazable a un programa
nombrado, porque **la propuesta no tiene sección «Cómo se midió»** —a diferencia
de los tres documentos anteriores del mismo expediente, que sí la tienen.

### M-4 · Las dos series de hechos de la familia `oficial`

| | Cifra |
|---|---|
| Propuesta | la familia «madura el 6/12/2026» (línea 53), sin más |
| **Mi verificación** | `oficial_gobernabilidad.csv`, `oficial_seguridad.csv` y `oficial_entorno.csv` **no existen**; `datos/eventos/vigia_organismo.json` = `[]`; **cero hechos en 49 días** (7/10 a 20/11) |

### M-5 · Qué dice el motor de automejora de la serie que se quiere enganchar

Aplicando a mano la regla de `mejoras.py:141-173` con `hoy = 2026-11-20` sobre
`vigia_titulares_nuevos.csv`:

- último día con valor > 0: 17/11 → atraso 3 días (< 14, no es «muerta»);
- días con valor en el mes previo (21/9 a 20/10): 10 → no entra como «nueva»;
- suma del mes previo (`previa`): **158** (de los cuales 77 son MEX el 9/10 y 67
  BLZ el 17/10 — los dos valores de arranque de J-4);
- suma de los últimos 30 días (`ventana`): **15**;
- 15 < 158 × 0,4 → **estado «encogiendo», «15 contra 158 el mes previo»**.

El motor de automejora de la casa clasificaría hoy esta serie como **encogida un
90 %**, y la clasificaría así por un artefacto de arranque y una caída del robot.
La propuesta no reporta el estado que su propio motor le asigna. *(Aritmética
mía sobre el CSV; no se pudo correr `mejoras.py`.)*

### M-6 · Las dos cifras de la propuesta que **sí** se reproducen

Se dicen porque la impugnación tiene que ser simétrica.

- **Antigua y Barbuda: 2 días sobre el piso.** `eventos_violencia` ATG ≥ 8:
  18/7/2026 (8) y 20/7/2026 (9). Son dos y son los únicos. Y están **a dos días
  uno del otro**, lo que hace correcta la afirmación de que «dos días dentro de
  3» rescata a Antigua con 1 señal en 461 días = **0,79/año**, publicado como
  0,8. Cuadra.
- **Santa Lucía: 2 días sobre el piso.** `cloudflare_cortes` LCA ≥ 1: 21/6/2026
  y 16/7/2026. Dos, y ninguna otra serie que abra llega al piso en LCA
  (consistente con `cobertura.json`, `series_al_alcance_por_estado.LCA`).
- **El estado del instrumento.** 32 días distintos, fila en 12 de 33 Estados, 7
  con algún valor mayor que cero, Bahamas con 6 días y máximo 2, Guyana con 11
  días todos en cero, ATG/KNA/LCA sin ninguna fila. **Las seis cifras se
  reproducen exactamente.** La propuesta es escrupulosa describiendo el
  instrumento; falla midiendo el efecto.

---

## Hipótesis descartadas sin medir

### H-1 · «El vocabulario es demasiado angosto» · descartada por ausencia de evidencia que todavía no existe

Es la hipótesis competidora directa y la más barata. El colector mismo la deja
planteada el 17/11 y construye el instrumento para contestarla: guardar en disco
los titulares descartados «para que la próxima vez la pregunta "¿el filtro está
muy angosto?" se contesta mirando y no suponiendo» (`vigia.py:389-402`).

**`datos/vigia_descartados.jsonl` no existe todavía.** El instrumento se
construyó hace tres días y no produjo su primer dato. La propuesta no lo nombra,
no espera su primer dato y **propone en su lugar eliminar el filtro**, que es la
conclusión que ese instrumento podría haber justificado o descartado en una
semana.

Esto es descartar por ausencia de evidencia cuando la evidencia **debería haber
sido visible y todavía no pudo serlo**. Es el único movimiento de este expediente
que la casa podría haber hecho esperando siete días y sin tocar el detector.

### H-2 · «El piso propio de cada Estado, sólo en los cinco» · recomendada por la Oficina hace tres días y ausente de la propuesta

`los-cinco-que-no-pueden-senalar.md` (17/11/2026), §4: «Para Santa Lucía y
Bahamas, la Oficina vuelve sobre algo que descartó el 26/10 y **ahora
recomienda**». `probar_candidatos.py` ya tiene el código (`_piso_por_estado`,
`SOLO_LOS_MUDOS`). La propuesta de hoy enumera «**dos** salidas por regla,
medidas y descartadas» y **ésta no es ninguna de las dos**, aunque sea la
recomendación vigente de la casa sobre los mismos Estados.

Agravante: el 26/10 se midió que ese candidato «deja mudos a Guyana, Bahamas,
San Cristóbal y Santa Lucía igual», y el 17/11 se recomienda para Bahamas y
Santa Lucía. **Las dos mediciones son de la casa y se contradicen**, y la
propuesta no las reconcilia: las omite.

### H-3 · «Guyana puede señalar como zona» · nunca medida

`zonas.json` pone a Guyana en **ZES, Esequibo (GUY + VEN)**, y `_desvio_zona`
existe precisamente para recuperar Estados «estructuralmente subrepresentados»
(`zonas.py:7-9`). El 26/10 se midió que Esequibo cruza **82 veces** y nunca pasa
la prueba de reparto, porque Venezuela aporta más de tres cuartos.

La pregunta que sigue nunca se hizo: **¿el que bloquea a Guyana es el piso, la
persistencia, o el 0,75 de concentración?** El propio documento del 26/10 propuso
la salida —medir el reparto «sobre el aporte al desvío y no sobre el nivel»— y la
dejó pendiente de disenso. Está pendiente desde entonces y no figura entre las
salidas evaluadas. Es la única que atacaría a Guyana sin sumar una fuente ni
tocar un piso.

### H-4 · «`ioda_alertas` con `abre: true`» · nunca planteada

El 18/11/2026 once Estados pequeños marcaron **exactamente 3** en
`ioda_criticas` el mismo día, incluidos los cinco. `ioda_alertas` tiene piso 3 y
`abre: false`. Es la única serie diaria cuyo piso los cinco Estados alcanzan de
hecho. No se evaluó —puede que con razón, por la tasa base de parpadeos que se
pagó en I-1—, pero **no se midió ni se descartó por escrito**. Y el valor
idéntico de 3 en once Estados el mismo día merece una verificación propia antes
de usarse para nada: o es un hecho de red regional, o es un artefacto del
colector.

---

## Uso indebido de evidencia

1. **La evidencia decisiva es la que no está.** Los siete renglones de «El estado
   real del instrumento» son todos sobre la *forma* de la serie (cuántos días,
   cuántos Estados, qué valores). Ninguno es sobre su *producto*. La pregunta
   «¿cuántas señales habría producido esta serie corrida hacia atrás?» tiene una
   respuesta computable con el código que ya existe y no se computó.

2. **Escrutinio asimétrico, y con el signo invertido.** Las dos salidas
   rechazadas van con cifras (+20 %, 11→16, 13→18, 9→13; 27 Estados → 14; 3,8 →
   0,7 por semana). La salida propuesta va con **cero cifras de efecto**. Se le
   exigió más a las hipótesis contrarias que a la propia. Que la propuesta sea
   autocrítica en la *descripción* no compensa que sea muda en la *medición*: lo
   primero cuesta párrafos, lo segundo cuesta una corrida.

3. **Un número de la casa se reusa fuera de su unidad.** El 103 se escribió hoy
   en `autoridades.json` como si fuera de `eventos_violencia` sola (es 93).
   Una cifra cargada al padrón es dato permanente, no borrador: queda citada en
   la ficha de la fuente y sobrevive a este expediente.

4. **Tres cifras incompatibles sobre el mismo hecho, ninguna reconciliada** (M-2
   y M-3). Con la regla 1 de la casa: un hecho lleva fuente, y acá el mismo hecho
   tiene tres fuentes de la casa que no coinciden.

5. **Falta el anexo de método.** No hay «Cómo se midió» ni fecha de corte ni
   vacíos declarados, en un documento que pide un cambio de regla para los 33
   Estados. Los tres documentos previos del expediente los tienen. Por la regla 4
   y la regla 9 de la casa, eso es motivo de rechazo con independencia del fondo.

---

## Sesgos localizados

**Sesgo de confirmación en la elección de la serie.** El 16/11 la Oficina retiró
`cloudflare_deliberados` y adoptó la familia `oficial` como la puerta buena. El
20/11, con la familia sin producir nada, la propuesta no revisa la adopción: le
busca otra serie. Pasaje: «Hoy esa serie se recolecta y **no figura en
`umbrales.json`**: ni abre ni mide desvío» (línea 12). La frase presenta la
ausencia como un olvido administrativo. No lo es: la serie que la familia escribe
es otra, y está vacía.

**Anclaje en el 103.** El número aparece en el primer renglón de la tabla y
domina la lectura entera: funda «Guyana no es un Estado sin hechos: sus hechos
son picos de un solo día» (línea 29). Pero el 103 es de día × serie y el 18 —que
es el que sostiene «picos de un solo día»— es la tercera versión de una cifra que
fue 22 y 25. El ancla es la cifra grande y verificable; el juicio descansa en la
chica y disputada.

**Sesgo de continuidad sobre el guardián.** Pasaje: «La familia `oficial` se
declaró el 7/10/2026 y **madura el 6/12/2026**. Hasta esa fecha no corrobora, por
la regla de los 60 días» (líneas 53-54). Se proyecta el presente —la familia no
corrobora, así que el riesgo es acotado— sin buscar la discontinuidad, que está a
dieciséis días y es doble: el 6/12 la familia **empieza a corroborar** y, por
`_admite_mediana_cero`, **se habilita la cola de Poisson** sobre una serie cuya
mediana es cero en casi todos los Estados. El texto nombra la primera mitad del
cambio y no la segunda, que es la peligrosa.

**Mirror-imaging institucional.** Pasaje: «un salto en lo que publican los
organismos del propio Estado pueda abrir una alerta» (líneas 9-10). Se le
atribuye al organismo una cadencia editorial estable, de la que un salto sería
informativo. Los organismos del padrón no la tienen: la Junta Central Electoral
dominicana «**alterna** entre su portada y una pantalla intermedia de protección»
(`vigia.py:265-272`), `gov.kn` dejó de resolver por certificado el 20/11
(`autoridades.json`), la policía de Antigua congelada desde el 25/3/2025, `govt.lc`
devuelve 307 sin `Location` al robot y abre bien en un navegador. República
Dominicana es, además, el Estado con el valor más alto reciente de la serie (5 el
17/11). Un salto en esa serie es, con más frecuencia, un cambio del sitio o de la
red desde la que se pregunta.

**Sesgo del comitente, en versión interna.** El mandato de la dirección del
16/11/2026 es **cubrir el 100 % de los 33 Estados** (`cobertura.py:4-6`). Una
propuesta que hace señalar a los cinco Estados que faltan converge exactamente
con lo que el comitente quiere oír. Y es el único de los tres documentos del
expediente que no declara vacíos ni método. La convergencia con el mandato y la
desaparición del aparato de control aparecen en el mismo documento.

---

## Escenario de ruptura no contemplado

**«El 6 de diciembre a la medianoche», baja probabilidad y alto impacto.**

Qué tendría que pasar, en orden:

1. **Hoy, 20/11.** Se aprueba el enganche con un piso bajo —1 o 2, que es lo que
   sugieren los valores de Bahamas— y se incorporan las fuentes recomendadas el
   17/11 (GUY-DPI y KNA-SKNIS ya entraron al padrón hoy; faltan ATG, LCA y el
   resto de BHS). Nada pasa. Las ventanas de base tienen menos de 14 días por el
   hueco del 28/10 al 11/11 y `cruza()` devuelve `None` en casi todos los
   Estados. **El silencio se lee como prueba de que el cambio es inocuo.**
2. **Entre el 21/11 y el 5/12.** Cada organismo nuevo deja su primera
   instantánea: por el orden de `vigia.py:171-186`, su portada entera entra a
   `vigia_titulares_nuevos`. Guyana pasa de once días en cero a un valor de dos
   dígitos; San Cristóbal, lo mismo. La mediana de los 28 días previos sigue en
   **0** en esos Estados, porque el hueco y los ceros la fijan ahí.
3. **El 6/12.** `_madura("oficial", dia)` se vuelve verdadero. Dos cosas a la vez,
   sin que nadie toque un archivo:
   - `_admite_mediana_cero` deja de bloquear la rama de mediana cero, y
     `_poisson_cola(v, mean(base))` con base casi toda en cero da **p ≈ 0 para
     cualquier valor de dos dígitos**;
   - `oficial` pasa a contar como familia que corrobora.
4. **El 7 o el 8/12.** Un organismo rediseña su portada, o el `TOPE_CUERPO` de
   300 kB corta el HTML en otro punto, o la portada alterna entre dos versiones
   —todo documentado en el propio colector—. El valor alto se repite **dos días
   seguidos**. Se cumple la persistencia.
5. **La señal nace, y nace fuerte.** `_corroborar_por_presencia` le agrega
   `redes`, que **madura hoy, 20/11/2026**. Resultado:
   `familias_que_corroboran = ["oficial", "redes"]` → `fuente_unica = False`.
   La señal **no lleva el rótulo de fuente única**, que es la defensa central del
   método, y aparece en el eje que se le haya asignado a la serie —falso para la
   mitad de sus organismos—, en un Estado del que la casa no tiene ninguna otra
   lectura.
6. **Y es el escenario bueno.** El malo es que seis organismos del Caribe
   rediseñen en la misma semana y la casa reciba cinco o seis señales nuevas de
   los Estados que llevaba catorce meses sin ver: el **tope de cinco alertas
   semanales** consumido por el arranque de un recolector, y una Oficina que
   convierte una de cada tres señales mirando al lugar equivocado.

**Qué lo haría visible temprano, y hoy no existe.** Ninguna de las tres cosas:
(a) `oficial` **no está** en `datos/cobertura.json`, así que su atraso y sus
huecos no los mira el control de frescura; (b) el motor de automejora clasifica
la serie como «encogiendo» por el mismo artefacto, de modo que su aviso apunta al
revés; (c) `alerta.py` **no tiene orden de retractación** —lo dictaminó el décimo
hombre el 16/11—, así que una alerta publicada sobre un volcado de arranque se
cierra en el marcador público, no se retira.

**El control comprometido no alcanza.** El que la casa le puso a la familia
`oficial` en `umbrales.json` 1.2 es «si la familia se declara más de una vez por
semana en toda la región, el vocabulario es demasiado ancho». Ese control vigila
**el vocabulario**, es decir las series por eje. La serie que la propuesta quiere
enganchar **no pasa por el vocabulario**: el control está escrito para otra
puerta y no ve ésta.

---

## Crónica del fracaso · el titular adverso a doce meses

> **Noviembre de 2027.** «FEMÓNOE alertó cuatro veces sobre Guyana y San
> Cristóbal entre diciembre y febrero. Las cuatro veces lo que había cambiado era
> su propio programa.»
>
> La secuencia que reconstruye la auditoría es corta y toda está escrita en el
> depósito desde el 20 de noviembre de 2026. Ese día la casa aprobó que el
> recuento de titulares nuevos de los organismos oficiales abriera alerta, con un
> piso bajo, sobre una serie de treinta y dos días con un hueco de quince, y sin
> haber corrido una sola vez la regla hacia atrás para ver qué producía. El
> criterio de aceptación se citó y se cumplió, porque un criterio que exige
> *conservar* no puede reprobar un cambio que sólo *agrega*. La propuesta decía
> con todas las letras que el instrumento era joven y desparejo, y la dirección
> aprobó entendiendo que el riesgo era que la serie **no viera nada**. El riesgo
> era el contrario.
>
> El 6 de diciembre la familia cumplió sesenta días. Nadie hizo nada ese día:
> `_admite_mediana_cero` dejó de bloquear la rama de mediana cero porque su
> prueba es el calendario y no la calidad de la base, y la familia pasó a contar
> como segunda fuente. Entre el 11 y el 14 de diciembre tres portadas del Caribe
> cambiaron de plantilla. El detector vio tres Estados que llevaban catorce meses
> en silencio salirse de lo normal dos días seguidos, con dos familias que
> corroboraban. Las señales subieron a la cabeza de la lista por la regla de
> prioridad: `hecho_duro`, `dos_ejes`, cantidad de familias.
>
> Las cuatro alertas se publicaron sin el rótulo de fuente única. No lo llevaban
> porque `redes` había madurado el 20 de noviembre y confirmaba por presencia;
> es decir: la alerta tenía dos familias y ninguna había medido nada.
>
> Lo que la casa no pudo hacer fue retractarse. `alerta.py` no tiene la orden; se
> vencieron en el marcador público como «sin evidencia», y las cuatro entraron en
> la cuenta de las veinte que la dirección había fijado para quitar la leyenda
> «en calibración». La plataforma salió de beta con una tasa de aciertos que no
> medía a la región: medía a tres plantillas web.
>
> Y la parte que más costó explicar es que la casa **ya tenía la lección por
> escrito, tres días antes**. El 17 de noviembre había revertido un cambio de la
> familia `redes` porque el salto que lo motivó «no existía»: era un valor que el
> propio colector había destruido. El 16 de noviembre el décimo hombre había
> escrito, sobre otra propuesta del mismo expediente, que «con cero eventos, el
> criterio de aceptación se aprueba vacío». Las dos frases estaban en el depósito
> el día en que se aprobó esto.

**Esa crónica es fácil de escribir y cada eslabón está verificado en el código de
hoy. El juicio no está listo.**

---

## La pregunta que debió hacerse y no se hizo

La propuesta pregunta: *¿debe engancharse esta serie como serie que abre, desde
cuándo y con qué piso?* Es la pregunta de un cambio de configuración, y lo que
hay sobre la mesa no es eso.

**La pregunta que decide es:** *¿por qué el vigía leyó 173 titulares nuevos de 19
organismos en 46 días y no produjo un solo hecho?*

Tiene exactamente tres respuestas posibles, y cada una manda a un lado distinto:

1. **El vocabulario es angosto.** Se arregla el vocabulario, con la corrección
   declarada que exige `umbrales.json`. No se toca el detector. *Comprobable
   leyendo `datos/vigia_descartados.jsonl` —instrumentado el 17/11, sin un solo
   dato todavía—.*
2. **En esos 46 días no hubo ninguna medida de excepción en los 19 Estados
   mirados.** Entonces la familia funciona, el piso de «una publicación» es
   correcto, y la cobertura de los cinco Estados es un problema de **padrón de
   organismos**, no de regla. *Comprobable con el mismo archivo.*
3. **El vigía mira los organismos equivocados.** De 24 entradas de
   `autoridades.json`, 14 son autoridades electorales que publican por
   temporada. Es la hipótesis que la propia ficha de GUY-DPI escribe hoy: «El
   padron solo tenia la comision electoral, que publica por temporada». *Se
   arregla sumando organismos, que es acto humano y no cambia ninguna regla.*

**Ninguna de las tres se contesta enganchando la serie sin filtro.** Las tres se
contestan con el archivo que el colector empezó a escribir hace tres días y que
todavía está vacío.

Y una segunda pregunta, subordinada pero igual de concreta: **¿qué puerta de las
diez que abren está realmente abierta para cada uno de los cinco Estados, hoy?**
La propuesta cuenta cinco puertas y hay diez. Hasta que esa tabla exista —diez
reglas por cinco Estados, con el dato que falta en cada celda— no se sabe qué se
está arreglando.

---

## Lo que esta impugnación concede

No se impugna la intuición. Cinco Estados que no pueden producir una señal es un
vacío real, está bien medido desde el 26/10, está bien declarado, y la familia
`oficial` es el instrumento correcto para cubrirlo: es fuente primaria,
independiente de la prensa y de los conjuntos globales de eventos, y abrir con
una publicación es defendible para un acto de autoridad raro.

Lo que se impugna es **esta serie, hoy, con este expediente de medición**: un
recuento sin filtro de vocabulario, sin eje propio, con la primera instantánea de
cada organismo sumada adentro, con un hueco de quince días en una historia de
treinta y dos, fuera del control de frescura de la casa, y presentada sin un
solo número sobre lo que produciría.

---

## Vacíos declarados de esta impugnación

1. **No se corrió ningún programa.** No hubo intérprete en esta sesión. Todo
   salió de lectura de archivos y aritmética a mano. Queda sin reproducir, y es
   lo que más pesa: los conteos de «días que pasan la regla entera» (18, 22, 25),
   el total de señales por año, y el efecto real del enganche corrido hacia
   atrás. **La casa tiene que correrlos antes de decidir.**
2. **Lo que sí se verificó a mano y se expone con su cuenta:** las 98 filas de
   `eventos_violencia` GUY sobre el piso y la reconstrucción del 103; las 9 de
   `eventos_protesta` y las 2 de `cloudflare_cortes`; los 11 días de base de BHS
   al 17/11; las dos fechas de ATG y las dos de LCA; la aritmética de `mejoras.py`
   sobre la serie del vigía; la ausencia de los tres archivos `oficial_*.csv`;
   `vigia_organismo.json` vacío; la inexistencia de `vigia_descartados.jsonl`;
   `ioda_criticas` e `ioda_sostenidas` del 18/11 en los 33.
3. **Dos cálculos puntuales de la regla completa se hicieron a mano y se dan como
   ejemplo, no como censo:** GUY 2025-09-08 (v = 24, mediana 7, MAD 3, z = 3,8)
   pasa la regla; su día siguiente (v = 8) no. GUY 2026-10-29 (v = 13, mediana 5)
   y 2026-10-30 (v = 10, mediana 5) no pasan el múltiplo. Sirven para mostrar que
   el cuello de botella en Guyana es el **z robusto** y no el piso; no sirven para
   decidir si el conteo correcto es 18, 22 o 25.
4. **No se verificó si MEX 77 y BLZ 67 son primeras instantáneas.** El defecto de
   orden en `vigia.py:171-186` está verificado en el código y explica el fenómeno;
   la atribución de esos dos valores concretos es **probable, no acreditada**, y
   se resuelve mirando la fecha de creación de las instantáneas en el historial
   del depósito. Se declara como hipótesis con mecanismo, no como hecho.
5. **No se midió qué pierde la casa si el cambio no se hace.** Si en los próximos
   tres meses hay un toque de queda en Bahamas o una medida de excepción en San
   Cristóbal, esta impugnación paga un costo que no está cuantificado. Se declara
   antes de la posición, no después. El argumento no es que el hecho sea
   improbable: es que esta serie no lo vería tampoco, porque la mide sin el
   vocabulario que distingue el toque de queda del boletín de prensa.
6. **No se evaluó el riesgo de no decidir.** La familia madura el 6/12 con o sin
   esta propuesta, y el guardián `_admite_mediana_cero` se levanta ese día
   igual. **Eso no es un argumento a favor de aprobar: es un vencimiento que hay
   que atender por separado, y hoy no está en ningún tablero.**

---

## Posición

### NO SOSTIENE, por tres defectos independientes y cualquiera de ellos suficiente

1. La propuesta **no mide el efecto del cambio que propone**, y cita un criterio
   de aceptación que para un cambio aditivo **no tiene poder de rechazo**.
2. La serie que propone enganchar **no es la de la familia cuyo privilegio
   hereda**: no pasa por el vocabulario que fundó ese privilegio, no tiene eje,
   incluye el arranque de cada organismo y mide en parte la salud del robot.
3. El número que carga el argumento **está publicado por la casa en tres
   versiones incompatibles en veinticinco días**, y una cuarta versión ya se
   cargó hoy al padrón con la unidad equivocada (103 por 93).

**Lo que la célula roja sostiene que hay que hacer primero, en este orden y
ninguno cuesta tocar el detector:** dejar correr una semana el archivo de
titulares descartados y leerlo; corregir el orden de la suma en `vigia.py` y
recomputar la serie; incorporar `oficial` a `cobertura.py` para que el control de
frescura la vea; y recién entonces volver con la tabla de diez puertas por cinco
Estados y con los cuatro números que hoy faltan.

---

**Nota de recepción.** Esta impugnación se incorpora al expediente y se publica
**al lado** de la propuesta, no adentro. No sustituye al décimo hombre, que corre
en paralelo y construye la posición contraria completa. Si la Oficina desestima
estos ataques, está obligada a responder **objeción por objeción**: una
impugnación silenciada no cumple ninguna función y sólo genera la ilusión de
haber hecho control de calidad.

Célula roja · Fundación Sherman Kent
Fecha de corte: 20 de noviembre de 2026
