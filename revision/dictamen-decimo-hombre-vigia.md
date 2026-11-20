# Dictamen del décimo hombre · enganchar `vigia_titulares_nuevos` como serie que ABRE

**Departamento de disenso · Fundación Sherman Kent**
**20 de noviembre de 2026**

**Objeto.** La Oficina propone incorporar `vigia_titulares_nuevos` a
`umbrales.json["diarias"]` con `abre: true` y familia `oficial`, de modo que un
salto en lo que publican los organismos del propio Estado pueda **abrir** una
alerta (`revision/propuesta-vigia-abre.md`, 20/11/2026). El motivo declarado es
que cinco Estados —Antigua y Barbuda, Bahamas, Guyana, San Cristóbal y Nieves y
Santa Lucía— no pueden producir una señal nunca. Este dictamen sostiene la
posición contraria y la construye completa.

**Marco declarado.** Departamento de disenso institucional —*ipcha mistabra*,
«lo contrario es lo probable»—, según la oficina de abogado del diablo creada en
AMAN tras el fallo de advertencia de 1973. Técnica: décimo hombre
(`doctrina/tecnicas/decimo-hombre.md`), con auditoría de la lista de hipótesis
al modo del análisis de hipótesis en competencia, y con reconstrucción del
instrumento antes que del razonamiento. El décimo hombre **no habla por la
Fundación**: consigna una posición, y la Oficina le responde objeción por
objeción.

**Fecha de corte.** 20 de noviembre de 2026. Leído en el depósito:
`detector.py`, `colectores/vigia.py`, `colectores/vocabulario.py`,
`colectores/comun.py`, `umbrales.json` v1.4, `autoridades.json`,
`datos/cobertura.json` (medido 19/11/2026), `datos/frescura.json`,
`datos/series/vigia_titulares_nuevos.csv`, `datos/series/eventos_violencia.csv`
(filas de Guyana, 461 jornadas), `vigia/instantaneas/*.json` (14 archivos),
`alertas/*.json` (12 piezas) y los informes de revisión del 7/10, 16/11 y
17/11/2026.

**Lo que este dictamen NO impugna.** Ni que los cinco Estados sean un agujero
real del mandato del 100 %, ni que la familia `oficial` sea la familia correcta
para un Estado de pocos hechos, ni el valor del vigía como instrumento de
recolección. Lo que se impugna es una sola cosa: que **la serie de volumen del
vigía** pase a ser disparador.

---

## Dictamen

*(cuerpo al techo de 200 palabras; toda la evidencia, en los anexos A–H)*

**Tesis.** El cambio no debe hacerse: `vigia_titulares_nuevos` no mide al Estado,
mide al vigía —cuándo miró, a cuántos organismos alcanzó y si era la primera
vez—, y enganchada como serie que abre convertiría la puesta en marcha de una
fuente y las caídas del robot en advertencias sobre los cinco Estados que menos
pueden corroborarlas.

**R-1 · El 83 % de lo que midió son dos días, y los dos son primeras miradas.**
La serie suma 173 en toda su historia; 144 salen de México el 9/10 y Belice el
17/10, que son los días en que esos Estados aparecen por primera vez. El código
cuenta la primera instantánea en la serie mientras declara, en la misma función,
que no juzga «cambio contra la nada» (A).

**R-2 · El criterio de aceptación no puede fallar.** Corrida hacia atrás, la
serie no produce **ningún** cruce para ningún Estado y ningún piso, y no tiene
una sola fila de Cuba ni de Colombia. La casa escribió hace cuatro días que un
criterio que no tiene con qué fallar no acredita nada (C).

**R-3 · La puerta que se quiere abrir ya está abierta y nunca se probó.** G-8 y
S-9 abren con una publicación; en 46 días declararon cero, con 12 de 14
organismos vigilados bajo vocabulario electoral (E).

**Veredicto.** NO SE ENGANCHA (anexo H).

---

## 1 · Antecedente de la casa

Se consultaron `fuentes/lecciones.md`, el registro de cambios de
`umbrales.json`, los dos dictámenes previos de este puesto y los informes de
revisión. **Seis antecedentes alcanzan a este caso y se nombran.**

| Antecedente | Qué dice | Cómo alcanza a esta propuesta |
|---|---|---|
| **Lección del 16/11/2026**, concedida por la Oficina en `revision/respuesta-oficina-uno-solo-abre.md`, fila 6 | «Un criterio que no tiene con qué fallar no acredita nada» | El criterio de aceptación de la casa —conservar Cuba 19-25/9 y Colombia 14-15/10— **no puede fallar** para este cambio: la serie no tiene filas de esos dos Estados y no produce cruces hacia atrás (C) |
| **L-04** | Una escala cuyo mejor estado es inalcanzable no mide: decide. Antes de aplicarla hay que escribir qué evidencia concreta cae en cada casilla | Aplicada la verificación previa, la casilla «cruza» está **vacía hasta el 6/12/2026 por construcción** y a partir de ahí se llena con publicación rutinaria (C y D) |
| **L-05** | La columna que falta decide cómo se lee el cuadro | El cuadro de la propuesta tiene columna de Estados cubiertos y no tiene columna de **qué mide el número**. Agregada, se ve que mide al recolector (A) |
| **L-07** | Un instrumento que mide una parte y se lee como si midiera el todo | La serie se escribe **sólo para los organismos que el vigía alcanzó ese día**: la ausencia de fila no se distingue del cero, y no hay denominador (B) |
| **L-02** | Suponer que el instrumento observado es el único disponible, con el supuesto sin declarar | La propuesta enumera dos salidas por regla y trata la lista como completa. Hay al menos una tercera, y la hipótesis que la sostiene nunca estuvo en la lista (F) |
| **Dictamen del 25/10/2026**, §4.2 y rec. C | «La rama es el domicilio del síntoma, no su causa»; el remedio de un dispositivo de selección es un piso mejor, no un modelo nuevo | Lo que bloquea a Guyana no es la falta de una serie: es la geometría de la compuerta sobre conteos chicos (F.1) |

Y el antecedente que más pesa, porque es la decisión que esta propuesta
revierte sin decirlo: **el informe del 7/10/2026** que fundó la familia
`oficial` (`revision/familia-para-bahamas-y-san-cristobal-2026-10-07.md`)
escribió, sobre estos mismos Estados, dos oraciones que hoy habría que leer en
voz alta:

> «Para un Estado de pocos hechos no sirve otra serie diaria: sirve una fuente
> que **avise cuando algo ocurre**.»
> «Fabricarle una familia que produzca números todos los días sería fabricar
> señal.»

La propuesta del 20/11 hace exactamente lo que ese informe descartó: le pide a
la familia `oficial` que sea **otra serie diaria medida por desvío**. El cambio
de criterio es legítimo, pero sería un cambio de criterio, y la propuesta no lo
declara como tal.

---

## 2 · La concepción impugnada

> **Si un Estado no señala, lo que falta es una puerta; y la serie que ya se
> recolecta sobre él puede ser esa puerta con sólo cambiarle el papel en el
> detector.**

Nadie la escribió porque parece evidente. Está, sin embargo, en la forma misma
de la propuesta: el problema se enuncia como «cinco Estados no pueden producir
una señal», las dos salidas medidas son dos variantes de la **regla**, y la
pregunta al disenso es «desde cuándo, con qué piso, y por Estado o único» —es
decir, el instrumento ya está dado por bueno y sólo se discute su calibración.

**Origen.** La concepción no se heredó de un error: se heredó de un éxito. El
7/10/2026 la casa resolvió el problema de Bahamas y San Cristóbal **sumando una
familia**, y funcionó como diagnóstico. De ahí quedó la forma mental «al Estado
mudo se le agrega un instrumento», y con ella la de que el instrumento
disponible es el que ya se recolecta. Lo que no se verificó nunca es qué mide
ese instrumento: `vigia_titulares_nuevos` entró al depósito el 2/10/2026 y en
siete informes consecutivos del motor de automejora figura como «muerta» o
«nueva · está arrancando, no se puede comparar» (`mejoras/2026-10-02.md` a
`mejoras/2026-11-17.md`). Nunca pasó por calificación.

### Asumida falsa

La serie no mide actividad institucional del Estado. Mide **tres cosas del
recolector a la vez**: si el vigía llegó al organismo ese día, cuántos
organismos de ese Estado alcanzó, y si era la primera vez que los miraba. El
Estado aparece, como mucho, en cuarto lugar. Si eso es así, enganchar la serie
como serie que abre no agrega una puerta: agrega una puerta **cuya llave está
del lado de la casa**, y la casa es quien hoy está moviendo las fuentes.

Los anexos A y B muestran que es así, con el código y con la serie.

---

## A · Qué mide el número, medido

### A.1 · La primera mirada entra en la serie

`colectores/vigia.py`, función `_juzgar`, en este orden exacto:

```
nuevos = [t for t in ahora if t.lower() not in previos]
guardar_instantanea(clave_org, ahora, cuando)
acum["por_pais"][iso3] = acum["por_pais"].get(iso3, 0) + len(nuevos)
if not previos:
    print(f"  {clave_org}: primera instantánea, {len(ahora)} titulares. "
          f"No se declara cambio contra la nada.")
    return True
```

La suma a `por_pais` —que es lo único que `guardar_serie` escribe en
`vigia_titulares_nuevos`— ocurre **antes** del regreso temprano. De modo que
cuando un organismo se mira por primera vez, `previos` está vacío, **todos** sus
titulares son «nuevos» y la portada entera entra en la serie. El colector
declara en la línea siguiente que no juzga un cambio contra la nada, y es
verdad: no produce **hechos**. Pero el número ya se escribió.

**Es el único lugar del vigía donde la regla propia del colector no se aplica**,
y es justo el número que la propuesta quiere convertir en disparador.

### A.2 · Las dos cifras grandes de la historia son dos primeras miradas

Suma de todos los valores de `vigia_titulares_nuevos` en sus 32 jornadas:
**173**, repartidos en 22 filas no nulas de 244 (`datos/frescura.json`,
19/11/2026: `filas: 244`, `no_nulas: 22`).

| Fila | Valor | Parte del total | Primera aparición de ese Estado en la serie |
|---|---|---|---|
| MEX · 9/10/2026 | **77** | 44,5 % | **sí** |
| BLZ · 17/10/2026 | **67** | 38,7 % | **sí** |
| las otras 20 filas no nulas | 29 | 16,8 % | — |

Las dos juntas son el **83,2 %** de todo lo que este instrumento midió en su
vida. Las otras veinte filas valen 1 o 2, salvo Dominicana el 17/11 con 5.

**El contraste que lo cierra.** Las instantáneas vivas de esos dos organismos,
leídas hoy, tienen **90 titulares** (MEX, Instituto Nacional Electoral) y **70**
(BLZ, Elections and Boundaries Department). Los valores de la serie el día de su
primera aparición fueron 77 y 67. La diferencia es del orden de la rotación
normal de una portada entre dos lecturas.

**Declaración honesta de alcance.** El mecanismo está **acreditado en el código**
(A.1). Que el 9/10 haya sido la primera mirada de México y el 17/10 la de Belice
es **muy probable** —coinciden con su primera fila en la serie y con la firma
exacta del mecanismo: un valor del tamaño de la portada seguido de valores de 0
y 1—, pero **no se pudo verificar contra la bitácora de corridas, porque el
depósito no guarda bitácora**. Se declara así y no se afirma más.

### A.3 · Y el caso de Bahamas muestra que el artefacto cae donde cae por accidente operativo

Bahamas se probó el 7/10/2026 con 68 titulares en la policía y 35 en la Oficina
del Primer Ministro (informe del 7/10). Su primera fila en la serie es del 8/10
y vale **1**: la primera mirada se consumió en la prueba, fuera de la serie. Si
la prueba se hubiera corrido un día después, Bahamas tendría hoy un 103 en su
historia y una línea de base distinta.

**Que el artefacto entre o no en la serie no depende del Estado: depende de qué
día se probó la fuente.** Un instrumento cuya magnitud depende de eso no puede
ser disparador.

---

## B · La serie no tiene denominador, y su ausencia no se distingue del cero

`guardar_serie` recibe `[(hoy, iso3, n) for iso3, n in acum["por_pais"].items()]`:
**sólo los Estados cuyos organismos se miraron ese día**. No se escribe cero
para los demás. Consecuencias medidas:

1. **Doce Estados de 33 tienen alguna fila**; siete registraron alguna vez un
   valor mayor que cero: Bahamas, Bolivia, Costa Rica, Dominicana, México,
   Belice y Uruguay. **Ninguno de los cinco que motivan el cambio, salvo
   Bahamas.**
2. **Las jornadas faltan en bloque.** La serie tiene 32 fechas distintas: del
   2 al 27 de octubre, y del 12 al 17 de noviembre. Entre el 28/10 y el 11/11
   hay **quince jornadas consecutivas sin una sola fila**, las mismas en que
   `umbrales.json` declara las caídas del robot para la familia `redes`.
3. **Y hoy la serie está atrasada tres días** —última fila el 17/11— mientras
   las otras cinco familias cerraron el 19/11 con atraso cero
   (`datos/cobertura.json`).
4. **El atraso es acumulativo en el valor, no sólo en la fecha.** «Nuevo»
   significa «no estaba en la última instantánea», sin importar de cuándo sea
   esa instantánea. La instantánea de Bolivia es del 22/10 y tiene 195
   titulares: el día que el vigía vuelva a mirar el Órgano Electoral
   Plurinacional, **veintinueve días de publicación van a entrar como un solo
   día**. Lo mismo, en menor escala, con Chihuahua (16/11) y México (19/11).

Es la lección L-07 en su forma más literal: el número mide una parte —los
organismos alcanzados— y se leería como si midiera el todo. Y es también el
defecto que el propio dictamen del 25/10 llamó *base rancia*: la base y el día
evaluado pertenecerían a dos instrumentos distintos.

---

## C · El criterio de aceptación no puede fallar, y eso es el hallazgo

La casa exige que todo cambio del detector, corrido hacia atrás, conserve las
dos señales acreditadas: Cuba 19-25/9/2026 y Colombia 14-15/10/2026. **Para este
cambio, ese criterio se aprueba vacío por tres caminos independientes.**

**C.1 · La serie no tiene una sola fila de Cuba ni de Colombia.** Verificado
sobre el archivo completo: los códigos CUB y COL no aparecen. Agregar la serie no
puede alterar esas dos señales ni en principio.

**C.2 · Y no produce ningún cruce hacia atrás, para ningún Estado y ningún
piso.** `_desvio_diario` exige `len(base) >= C["dias_base"] // 2`, es decir **14
jornadas presentes** en los 28 días previos. Aritmética sobre las fechas de la
serie:

| Jornada evaluada | Fechas de la serie dentro de su ventana de 28 días | Máximo posible de base |
|---|---|---|
| 12/11 a 17/11/2026 | 8 a 13 de octubre + 5 a 6 de noviembre | **13** |
| cualquier jornada de noviembre | — | **13** |

Trece es el techo para **cualquier** Estado, aunque tuviera fila todos los días,
porque el hueco de quince jornadas se come la ventana. Trece es menor que
catorce: `cruza` devuelve `None`. **Ninguna jornada de noviembre puede cruzar.**

Para las jornadas del 16 al 27 de octubre la base sí llega a catorce, pero ahí
interviene la segunda compuerta: la mediana de la base. **Ningún Estado tiene más
de siete jornadas con valor mayor que cero en toda la historia de la serie**
—México 6, Dominicana 5, Bahamas 6—, de modo que la mediana de cualquier ventana
de 28 días es **cero** para los 33. Con mediana cero, `_desvio_diario` cae en la
rama de Poisson, y `_admite_mediana_cero` la cierra para toda familia que no
esté madura: `oficial` madura el **6/12/2026**.

**Resultado: cero cruces en toda la historia del instrumento, con cualquier piso
mayor o igual a 1.**

**C.3 · Por lo tanto el criterio informaría «pasa» sin haber mirado nada.** Es,
palabra por palabra, la lección que la Oficina concedió el 16/11/2026 —«pasar sin
casos no es pasar; un criterio que no tiene con qué fallar no acredita nada»— y
que se escribió a propósito de otra propuesta de este mismo puesto. Cuatro días
después, el único control que la casa le exige a un cambio del detector volvería
a aprobarse vacío.

---

## D · Qué pasa el 6 de diciembre, que es cuando el cambio empieza a existir

Antes del 6/12 el cambio no hace nada (C.2). A partir del 6/12 la rama de mediana
cero se abre para `oficial`, y el guardián `_admite_mediana_cero` —que hoy es lo
único que contiene a una familia sin línea de base— **deja de protegerla
exactamente el día en que el riesgo empieza**.

Su propia docstring describe el mecanismo que se activaría:

> «Una serie que viene de ceros y hoy marca decenas da p≈0 siempre […] el 85 % de
> esos cruces salía por esta rama, porque su línea de base está contaminada por
> su propio arranque.»

Cuentas de la cola que corre el detector (`_poisson_cola`, con `lam = max(media,
0,1)` y `poisson_p = 0,001`), sobre una base de 28 jornadas en cero:

| Valor del día | p de Poisson contra base en cero | ¿cruza? |
|---|---|---|
| 1 | 0,095 | no |
| 2 | 0,0047 | no |
| **3** | **1,7 × 10⁻⁴** | **sí** |
| 5 | del orden de 10⁻⁷ | sí |

Con la persistencia de dos jornadas, el umbral efectivo de la serie a partir del
6/12 sería: **tres titulares nuevos dos días seguidos, en un Estado cuya base son
ceros.** Para un servicio de información de gobierno eso no es una anomalía: es
un martes. El Servicio de Información de San Cristóbal y Nieves devuelve diez
entradas por su canal; el Departamento de Información Pública de Guyana, cuatro;
la Junta Central Electoral dominicana tiene 126 titulares en su portada, de los
cuales buena parte son **elementos de menú** —«Servicios», «Observatorio»,
«Partidos Políticos», «Agendar cita para servicios»—, que el extractor cuenta
como titulares porque lee `<h1>`-`<h4>` y `<a>`.

De donde salen tres predicciones de forma, no de volumen:

1. **Un rediseño de portada** o un cambio de menú produciría decenas de
   «titulares nuevos» sin que el Estado haya hecho nada.
2. **Una portada que alterna** —la propia casa documentó que la Junta Central
   Electoral alterna entre su portada y una pantalla intermedia, 128 titulares
   contra 0 en la misma hora— produciría una onda cuadrada: cada ida y vuelta
   entre dos versiones devuelve como nuevo lo que ya se había visto.
3. **Una caída del robot** seguida de su recuperación produciría el pico más
   grande, en todos los Estados a la vez. Es la firma del 22/9/2026 y la del
   escalón de `redes`: la casa ya la pagó dos veces.

**Y el 6/12 la familia `oficial` también empieza a corroborar.** Sumado a lo
anterior, un cruce del vigía más un cruce de GDELT en el mismo Estado y eje se
leería como dos familias, cuando el objeto que mueve a las dos es el mismo: un
organismo que publicó y una prensa que lo cubrió. La casa ya rechazó esa clase de
suma por su nombre —«corroboración por parentesco», en el informe del 17/11, al
negarse a contar juntos a dos diarios guyaneses alineados con el gobierno—. El
rótulo de **fuente única**, que es la defensa central del método, perdería
sentido justamente en los Estados donde es lo único que hay.

---

## E · La puerta que ya está abierta, y por qué nunca se probó

La propuesta parte de que los cinco Estados no tienen puerta. **La tienen desde el
7/10/2026 y abre con una sola publicación.** G-8 y S-9 son hechos duros de la
familia `oficial`; `evaluar` filtra con `s.get("abre", True)` y los hechos duros
no llevan la clave `abre`: **abren**.

Lo que esa puerta produjo, medido:

| Medición | Valor | Fuente |
|---|---|---|
| Titulares nuevos leídos por el vigía en 46 días | **173** | suma de la serie, coincide con el comentario de `vigia.py` del 17/11 |
| Hechos de la familia `oficial` declarados | **0** | `datos/series/oficial_gobernabilidad.csv` y `oficial_seguridad.csv` **no existen** en el depósito |
| Archivo de descartes creado el 17/11 para auditar el vocabulario | **no existe** | `datos/vigia_descartados.jsonl` ausente |

**Y la causa del cero está medida, y no es que los Estados no publiquen actos de
excepción.** De los 21 organismos del padrón, **14 tienen instantánea propia**, y
de esos 14, **12 son autoridades electorales** —Argentina, Bolivia, Costa Rica,
Dominicana, Ecuador, El Salvador, Nicaragua, Uruguay, México, Chihuahua, Belice y
la comisión electoral de Guyana—, a las que `vocabulario.py` les aplica la tabla
**ELECTORAL**: «convocatoria», «cronograma», «segunda vuelta», «cierre de
listas». Sólo dos organismos del padrón vigilado llevan vocabulario de
gobernabilidad o de seguridad, y los dos son de Bahamas.

Dicho de frente: **la familia `oficial` lleva 46 días midiendo a doce autoridades
electorales en un año sin elecciones en esos doce países, con un vocabulario de
calendario electoral. Cero no es un resultado: es la predicción del diseño.**

**El agravante, que es independiente de esta propuesta y debería tratarse igual.**
`oficial` va a **madurar el 6/12/2026 sin haber producido un solo hecho**, y en
ese momento pasa a contar como segunda fuente. El control comprometido que la
casa le puso está declarado en un solo sentido —«si la familia se declara más de
una vez por semana en toda la región, el vocabulario es demasiado ancho»— y no
tiene el control recíproco: si declara **cero** en sus 60 días de maduración, el
vocabulario o el padrón están mal y la familia no debería madurar. Una familia
que adquiere el derecho a corroborar sin haber demostrado que puede producir un
hecho es, otra vez, un criterio que no puede fallar.

---

## F · Auditoría de la lista de hipótesis sobre por qué los cinco están mudos

La propuesta plantea el problema como «falta una serie que abra» y mide dos
salidas de regla. El fracaso más grave no es elegir mal entre las hipótesis: es
que la correcta nunca esté en la lista.

| | Hipótesis sobre la mudez de los cinco | ¿Estaba? | Qué dice la evidencia |
|---|---|---|---|
| H1 | Falta volumen: no hay con qué comparar | Sí, implícita | Cierta para BHS y KNA; **falsa para Guyana** (F.1) |
| H2 | Falta una serie que abra | Sí, es la propuesta | Insuficiente: el instrumento que se ofrece no mide al Estado (A, B) |
| **H3** | **Lo que bloquea a Guyana es la geometría de la compuerta: múltiplo y z robusto juntos sobre conteos chicos** | **No** | **Sostenida por medición propia** (F.1) |
| **H4** | **Cuatro de los cinco no tienen ninguna serie que abra a su alcance, y por eso su única puerta posible es un hecho duro** | **No** | **Confirmada** (F.2) |
| **H5** | **La vía recomendada el 17/11 —sumar prensa a `redes`— tampoco cierra el mandato, porque las cuatro series de `redes` llevan `abre: false`** | **No** | **Confirmada** (F.3) |

### F.1 · Guyana no es un Estado de picos de un solo día: es un Estado al que la compuerta le pide un valor que alcanza seis veces por año

Medición propia sobre `eventos_violencia`, filas de Guyana, 461 jornadas del
17/8/2025 al 20/11/2026, por lectura directa y aritmética a mano:

| Medición | Este puesto | La Oficina |
|---|---|---|
| Jornadas con valor igual o mayor que el piso (8) | **≈ 98** | 103 |
| **Pares de jornadas consecutivas por encima del piso** | **≈ 34** | — |
| Jornadas con valor igual o mayor que 17 | **6** (22, 24, 18, 18, 20, 22) | — |
| Pares consecutivos de jornadas con valor igual o mayor que 17 | **0** | — |

La diferencia de cinco jornadas entre 98 y 103 **no se resolvió** y se declara:
el recuento de este puesto es manual y no se dispuso de intérprete. La
conclusión no depende de esos cinco.

Lo que la tabla muestra, y que la propuesta no dice: **Guyana cruza el piso en
pares consecutivos unas treinta y cuatro veces en 461 días.** No le falta
persistencia por encima del piso. Lo que no logra nunca es cumplir **las dos
compuertas juntas** dos días seguidos: con mediana de base del orden de 3 a 4 y
desviación absoluta mediana del orden de 2 a 3, el z robusto de 3 exige valores
del orden de 16 a 17, muy por encima del triple de la mediana. Guyana llega a 17
seis veces en 461 días, y nunca en jornadas consecutivas.

**Diagnóstico:** el obstáculo de Guyana es la compuerta del z robusto sobre
conteos chicos, no la ausencia de un instrumento. Es la misma familia de
problema que el dictamen del 25/10 ubicó en el piso y no en el modelo, y la que
el informe del 17/11 volvió a tocar al recomendar «piso propio de cada Estado».
**Una serie nueva de 32 jornadas no corrige una compuerta mal calibrada.**

### F.2 · Cuatro de los cinco no tienen ninguna serie que abra a su alcance

Cruzando `cobertura.json` (`series_maduras_al_alcance_por_estado`) con la clave
`abre` de `umbrales.json`:

| Estado | Series maduras a su alcance | ¿Alguna abre? | Observación |
|---|---|---|---|
| **BHS** | `ioda_alertas` | **ninguna** | `ioda_alertas` lleva `abre: false` |
| **KNA** | `ioda_alertas` | **ninguna** | ídem |
| **LCA** | `cloudflare_cortes`, `ioda_alertas` | una, **que no puede cruzar** | el máximo histórico de `cloudflare_cortes` es 1 por Estado y día; con mediana cero, p = 0,095 contra un umbral de 0,001 |
| **ATG** | `eventos_violencia`, `ioda_alertas` | una | 2 jornadas sobre el piso en 461, 0 pares |
| **GUY** | `eventos_protesta`, `eventos_violencia`, `cloudflare_cortes`, `ioda_alertas` | sí | bloqueada por F.1 |

**Para Bahamas y San Cristóbal el agujero no está en la sensibilidad de una
serie: no tienen ninguna serie que abra.** Su única puerta posible es un hecho
duro, y de los cinco hechos duros que el detector conoce, los que les son
alcanzables son dos: `ioda_corte` —tres alertas críticas con una sostenida— y
`oficial_*`. Es decir, **exactamente la puerta del anexo E**, la que nunca se
probó.

Esto invierte la lectura de la propuesta. El camino hacia el 100 % en los
micro-Estados del Caribe no pasa por una serie diaria con desvío; pasa por el
hecho duro de fuente primaria. Es, otra vez, lo que el informe del 7/10 había
escrito.

### F.3 · Y la vía recomendada el 17/11 tampoco cierra el mandato

El informe `revision/los-cinco-que-no-pueden-senalar.md` recomienda incorporar
prensa para Guyana, Antigua y San Cristóbal, con la advertencia correcta: «más
volumen no produce señales. Produce base». Verificado contra `umbrales.json`:
**las cuatro series de la familia `redes` llevan `abre: false`.** De modo que esa
vía, ejecutada entera y con éxito, le daría a esos tres Estados **corroboración**
y no **capacidad de apertura**. No está declarado en ninguna parte, y es
necesario para que la dirección entienda qué compra con cada camino.

---

## G · Asimetría de costos

**Si yerra este puesto y el cambio no se hace.** Los cinco Estados siguen sin
poder abrir una señal. Lo que se pierde está acotado y conviene cuantificarlo sin
adornos: hoy esos cinco producen, por el propio recuento de la casa, **cero
señales al año**, y el instrumento que la propuesta ofrece no produciría
ninguna hasta el 6/12/2026 (anexo C). Lo que se pierde, por lo tanto, no es
advertencia: es la posibilidad de **afirmar** cobertura de 33 sobre 33. Es un
costo real —toca el objetivo permanente 1, prestigio— y es un costo de
enunciado, no de ceguera: una ruptura institucional en esos Estados seguiría
siendo visible por `ioda_corte`, por `acled_hecho_grave` y por G-8/S-9 si el
Estado publica. El riesgo que esta posición acepta es el Estado chico cuya crisis
no corta internet, no deja diez muertos y no se anuncia: ahí, con esta posición,
FEMÓNOE no vería nada. **Se declara antes de la recomendación, no después.**

**Si yerra el consenso y el cambio se hace.** El costo no es tiempo de analista:
es la credibilidad del único instrumento cuantitativo que la casa está
construyendo.

1. **El marcador público.** Está visible desde el 20/10/2026 con la leyenda «en
   calibración» y se fija a las **20 alertas vencidas**. El registro tiene hoy 12
   alertas abiertas y **5 vencidas**: quedan quince lugares. Las primeras alertas
   de la historia sobre Antigua, Bahamas, San Cristóbal, Santa Lucía o Guyana
   serían, por lo medido en A y D, artefactos del propio recolector, y se
   resolverían «no ocurrió». **El marcador con que la Fundación va a ser juzgada
   se llenaría con ruido propio.**
2. **El tope de cinco alertas nuevas por semana** contra un total regional
   actual de 3,8 señales semanales: el margen es de una señal y pico. Una caída
   del robot que devuelva valores altos en varios Estados a la vez puede llenar
   el tope con un solo hecho —que además no es un hecho.
3. **El rótulo de fuente única deja de significar algo** a partir del 6/12
   (anexo D), y es la defensa central del método.
4. **El modo de falla es el ya fichado dos veces**: la familia que figura como
   segunda fuente tres días después de arrancar (22/9/2026) y el escalón de
   `redes` leído como hecho regional (26/10/2026, revertido el 17/11). Esta sería
   **la tercera vez que la casa confunde la puesta en marcha de un colector con
   un hecho de la región**, y la primera en que lo haría después de haber escrito
   la lección.

| | Si yerra el consenso | Si yerra este puesto |
|---|---|---|
| Qué se pierde | Credibilidad del marcador y sentido del rótulo de fuente única | Capacidad de afirmar 33 de 33 |
| Magnitud | Hasta quince de los veinte casilleros del marcador | Cero señales al año que hoy existan |
| Visibilidad | Baja: la alerta se publica y se vence como error de pronóstico, no como defecto de instrumento | Total: queda escrito como vacío declarado |
| Reversibilidad | Difícil: `alerta.py` no tiene orden de retractación | Completa: el cambio se puede hacer el día que se mida bien |
| Objetivo de la casa afectado | Prestigio (1) y marcar tendencia (4) | Prestigio (1), por omisión declarada |

**La asimetría no es categórica como en el dictamen del 25/10, y no se va a
presentar como si lo fuera.** Acá los dos errores tocan el mismo objetivo. Lo que
decide es la **reversibilidad**: un vacío declarado se cierra el día que aparezca
el instrumento; un marcador público llenado con artefactos no se vacía. Y la
regla de la casa para el empate está escrita: **un vacío declarado vale más que
un relleno plausible.**

---

## H · Veredicto y curso alternativo

### NO SE ENGANCHA.

`vigia_titulares_nuevos` no se incorpora a `umbrales.json["diarias"]` con
`abre: true`, ni con piso único ni con piso por Estado, ni ahora ni el 6/12/2026.
El instrumento mide la actividad del recolector y no la del Estado (A, B); su
único control hacia atrás no puede fallar (C); y su primera salida real, a
partir del 6/12, sería la puesta en marcha de las dos fuentes que la casa
incorporó hoy (D).

**Lo que sí se recomienda, en este orden.**

**A · Rotular la serie por lo que es y cerrarle la puerta por escrito.** Dejarla
fuera de `diarias` y declarar en `umbrales.json` que es **serie de instrumento**
—salud del vigía, como la lee hoy `frescura.json`— y **no serie de fenómeno**,
con la razón escrita. Lo que no está declarado se vuelve a proponer.

**B · Arreglar el contador antes de pedirle nada.** Tres correcciones, todas
chicas y todas probadas antes de aplicar: que la primera instantánea **no** sume
a la serie —mover el incremento de `por_pais` debajo del regreso temprano de
`_juzgar`—; que se escriba una fila por cada Estado del padrón en cada corrida,
con cero cuando corresponda, para que la ausencia de fila deje de confundirse con
el cero; y que se guarde, junto al numerador, **cuántos organismos se miraron y
desde cuándo no se miraba cada uno**. Sin denominador el numerador no se puede
interpretar, que es la lección L-07.

**C · Probar la puerta que ya existe, que es la de fuente primaria.** Asignar
`materia` correcta a cada organismo del padrón —hoy 12 de 14 vigilados llevan
vocabulario electoral—; sumar los canales donde un Estado publica actos de
excepción, que son la gaceta o boletín oficial y el órgano legislativo, no sólo
el Ejecutivo (es la regla **L-08** de la casa, pagada el 17/11 con la alerta
haitiana); y auditar el vocabulario contra los descartes **cuando el archivo
exista**, porque hoy `datos/vigia_descartados.jsonl` no tiene un solo registro.

**D · Poner el control recíproco a la familia `oficial`, antes del 6/12.** Si una
familia declara **cero** hechos en sus 60 días de maduración, no madura: se
revisa el vocabulario y el padrón. Hoy el control está escrito sólo contra el
exceso. Esto no es parte de la propuesta y hay que tratarlo igual, porque el
6/12 es dentro de dieciséis días.

**E · Para los cinco, tres medidas distintas, porque son tres problemas
distintos.**

- **Guyana** · medir la tercera salida que la propuesta no enumeró: la
  corroboración de otra familia **el mismo día en lugar de la persistencia**,
  aplicada **sólo a los Estados que no pueden señalar**. La Oficina la midió
  global y la descartó global —de 27 Estados que señalan a 14—, pero no la midió
  restringida, y restringida no le quita sensibilidad a nadie. La medición es
  barata y está al alcance hoy: de las 18 jornadas en que Guyana pasa la regla
  entera, ¿cuántas tuvieron otra familia madura cruzando el mismo día y eje? Si
  la respuesta fuera una o dos por año, **Guyana queda con puerta sin una sola
  fuente nueva y sin tocar la regla de los otros 28**.
- **Bahamas y San Cristóbal** · no tienen ninguna serie que abra (F.2) y no la
  van a tener: su puerta es el hecho duro de fuente primaria. Es el camino C, y
  Bahamas es el único Estado donde el padrón del vigía ya funciona.
- **Santa Lucía y Antigua** · se declara lo que hay, y es poco: la policía de
  Antigua no publica desde el 25/3/2025, su portal de gobierno no fecha las
  piezas, el portal de Santa Lucía devuelve 307 a todo pedido automático, y los
  reguladores de telecomunicaciones del área —que este puesto recomendó el
  16/11— resultaron con canales casi muertos según la medición del 17/11. Se
  consigna además que la recomendación del 16/11 de este puesto **no sobrevivió
  a la medición**, y se retira.

**F · Y la declaración que corresponde hacer, porque el mandato lo exige.**

> **El mandato del 100 % no es alcanzable hoy para Antigua y Barbuda y para Santa
> Lucía con los instrumentos disponibles.** Ninguno de los dos tiene fuente
> oficial legible por robot, ninguno tiene panel de OONI, ninguno alcanza el piso
> de una serie madura que abra, y la vía de prensa les daría base pero no
> capacidad de apertura (F.3). Declararlo es el producto: es la regla 4 y la regla
> 8 de la casa. Fabricarles una serie que produzca números todos los días sería
> fabricar señal, que es lo que el informe del 7/10/2026 ya había prohibido.

**G · Si la dirección adopta el cambio igualmente**, este puesto sostiene que
sólo con las seis condiciones juntas:

1. **Después de B**, nunca antes: con el contador corregido y con denominador.
2. **Noventa jornadas de serie continua sin hueco mayor de dos días** antes de
   habilitar la rama, y recuento de jornadas presentes exigido en la propia
   regla, no sólo las catorce de `dias_base`.
3. **Piso por Estado**, fijado como cuantil declarado de la historia propia de
   ese Estado y de ese organismo, nunca piso único: Bahamas llega a 2 y México a
   77, y el mismo número no significa lo mismo.
4. **Que no abra sola.** Que exija corroboración de otra familia madura el mismo
   día y eje. Un cruce de esta serie entra al expediente como **actividad del
   organismo**, citada como tal; el disparo lo da otra medición.
5. **Eje declarado por organismo y no por Estado.** La serie suma hoy policía y
   autoridad electoral en un solo número, de modo que no tiene eje: el colector
   ya produce las tres series por eje, y son ésas las que podrían discutirse.
6. **Criterio de aceptación con casos.** No alcanza conservar Cuba y Colombia,
   que es imposible de perder (C). El criterio tiene que correrse sobre las
   jornadas en que la serie **sí** tuvo valores —9/10 México, 17/10 Belice, 17/11
   Dominicana— y exigir que la regla **no** las declare.

---

## Indicadores que confirmarían esta posición, con ventana

Todos medibles sobre el depósito, sin fuentes nuevas.

| | Indicador | Ventana | Umbral que confirma |
|---|---|---|---|
| I-1 | Primera lectura del Departamento de Información Pública de Guyana —incorporado hoy, sin instantánea— | primera corrida lograda, antes del 30/11/2026 | `vigia_titulares_nuevos` registra para GUY un valor **igual o mayor que 20**, contra sus once jornadas en cero |
| I-2 | Primera lectura del Servicio de Información de San Cristóbal y Nieves, incorporado hoy | ídem | KNA aparece por primera vez en la serie con un valor **igual o mayor que 10** |
| I-3 | Primera lectura del Órgano Electoral de Bolivia, sin mirar desde el 22/10 (195 titulares en su instantánea) | primera corrida lograda | valor de BOL **mayor que 10**, contra su máximo histórico de 1 |
| I-4 | Jornada en que el robot vuelve de una caída de más de tres días | próxima caída | tres o más Estados con valor por encima de su máximo histórico **el mismo día** |
| I-5 | Hechos de la familia `oficial` entre hoy y su maduración | 20/11 al 6/12/2026 | **cero**: `oficial_gobernabilidad.csv` y `oficial_seguridad.csv` siguen sin existir |

**Lo que daría por refutada esta posición, y se escribe ahora para que no se
invoque después.** Si I-1 e I-2 fallan —si la primera lectura de las dos fuentes
nuevas devuelve valores menores que 5—, entonces el mecanismo de la primera
instantánea es débil, y la objeción central de los anexos A y D pierde su pata
empírica. **No** la movería que la serie se quede quieta: una serie que no se
mueve no es una puerta. Y **no** la movería que el criterio de aceptación
«pase»: eso ya está demostrado imposible de fallar (C), y por eso no informa.

---

## Juicios, con su banda

Léxico de Kent. Ningún juicio de los ejes de gobernabilidad y seguridad va a
confianza alta: los dos tienen hoy una sola familia madura con base usable.

| | Juicio | Probabilidad | Confianza |
|---|---|---|---|
| J-1 | El colector suma la primera instantánea de un organismo a `vigia_titulares_nuevos`, mientras declara en la misma función que no juzga cambio contra la nada | *hecho acreditado* (`vigia.py`, `_juzgar`) | — |
| J-2 | Dos filas de la serie —México 9/10 y Belice 17/10— son el 83,2 % de todo lo que el instrumento midió, y las dos coinciden con la primera aparición de ese Estado | *hecho acreditado* (serie y `frescura.json`); su atribución a la primera mirada, *muy probable* | media (no hay bitácora de corridas) |
| J-3 | Corrida hacia atrás, la serie no produce ningún cruce para ningún Estado y ningún piso, de modo que el criterio de aceptación de la casa se aprobaría vacío | *casi con certeza* | media (aritmética propia a mano, sin intérprete) |
| J-4 | A partir del 6/12/2026, el umbral efectivo de la serie sería del orden de tres titulares nuevos dos jornadas seguidas sobre base en cero | *muy probable* | media |
| J-5 | La familia `oficial` madurará el 6/12/2026 sin haber declarado un solo hecho en 60 días | *muy probable* | media |
| J-6 | El obstáculo de Guyana es la exigencia conjunta de múltiplo y z robusto sobre conteos chicos, y no la falta de un instrumento | *probable* | media (recuento manual; la cifra de 103 de la Oficina no se reprodujo exactamente) |
| J-7 | Bahamas y San Cristóbal no tienen hoy ninguna serie que abra a su alcance, de modo que su única puerta posible es un hecho duro | *hecho acreditado* (cruce de `cobertura.json` con `umbrales.json`) | — |
| J-8 | La vía de prensa recomendada el 17/11 daría base y no capacidad de apertura, porque las cuatro series de `redes` llevan `abre: false` | *hecho acreditado* | — |

---

## Vacíos declarados

1. **No se dispuso de intérprete en esta corrida.** No se corrió `detector.py`,
   ni `--ensayo`, ni ninguna herramienta: el entorno de este puesto no tenía
   ejecución disponible. Todo salió de lectura directa de los archivos y
   aritmética a mano. **Las mediciones de los anexos A, C y F.1 deberían
   rehacerse con programa antes de que la dirección decida.**
2. **El recuento de Guyana difiere del de la Oficina en cinco jornadas** —98
   contra 103 por encima del piso— y no se resolvió cuál es correcto. La
   conclusión de F.1 no depende de esas cinco.
3. **No se verificó contra bitácora** que el 9/10 fuera la primera mirada de
   México y el 17/10 la de Belice: **el depósito no guarda bitácora de
   corridas**. La atribución descansa en la coincidencia con la primera fila, en
   el tamaño de la instantánea actual y en el mecanismo del código.
4. **No se midió qué produciría la serie después del 6/12/2026.** Las cuentas de
   Poisson del anexo D son del comportamiento de la regla sobre bases
   hipotéticas en cero, no una simulación sobre datos futuros, que no existen.
5. **No se midió el indicador que decide el curso alternativo de Guyana** —de sus
   18 jornadas que pasan la regla entera, cuántas tenían otra familia madura
   cruzando el mismo día y eje—. Es una medición de un rato con intérprete y es
   la que convertiría la recomendación E en una propuesta con número.
6. **No se leyeron en vivo los sitios de las dos fuentes incorporadas hoy.** Se
   toman las fichas de `autoridades.json` del 20/11/2026 tal como están escritas.
7. **No se auditó el vocabulario del vigía contra los titulares descartados**,
   porque el archivo que los guarda no existe todavía. Que los 173 titulares no
   trajeran vocabulario de excepción se toma del comentario de `vigia.py` del
   17/11 y **no se verificó de forma independiente**.
8. **No se midió el costo de no hacer el cambio en términos de episodios
   perdidos.** Con cero señales al año en los cinco Estados no hay nada que
   contar hacia atrás, pero el día que uno de ellos viva una ruptura que no corte
   internet ni deje diez muertos, esta posición paga un costo que hoy no está
   cuantificado. Se declara en el anexo G y se repite acá.

---

**Nota de recepción.** Este dictamen se incorpora al expediente y se publica **al
lado** de la propuesta, no adentro. Si la Oficina lo desestima, está obligada a
escribir por qué, **objeción por objeción**. Un disenso silenciado no cumple
ninguna función y sólo genera la ilusión de haber hecho control de calidad.

Departamento de disenso · Fundación Sherman Kent
Fecha de corte: 20 de noviembre de 2026
