# Dictamen del décimo hombre · «uno solo abre» para `cloudflare_deliberados`

**Departamento de disenso · Fundación Sherman Kent**
**16 de noviembre de 2026**

**Objeto.** La Oficina propone que `cloudflare_deliberados` —cortes que Cloudflare
Radar atribuye a una decisión de gobierno— salga de la vía del desvío estadístico
y pase a la vía de hechos duros del detector, de modo que **un solo corte
deliberado abra alerta**, sin desvío ni persistencia. El décimo hombre sostiene la
posición contraria y la construye completa.

**Marco declarado.** Departamento de disenso institucional —*ipcha mistabra*, «lo
contrario es lo probable»—, según la oficina de abogado del diablo creada en AMAN
tras el fallo de advertencia de 1973. Técnica: décimo hombre
(`doctrina/tecnicas/decimo-hombre.md`), con auditoría de la cadena probatoria del
disparador propuesto. El décimo hombre **no habla por la Fundación**: consigna una
posición, y la Oficina le responde objeción por objeción.

**Fecha de corte.** 16 de noviembre de 2026. Registro de cortes anotados:
`datos/cortes_anotados.json`, generado el 16/11/2026, 29 anotaciones del 16/10/2025
al 6/11/2026. Código leído: `colectores/radar.py`, `colectores/comun.py`,
`detector.py` (`_hechos_duros`, `_desvio_diario`), `alerta.py`, `umbrales.json`
v1.3 y `herramientas/probar_cloudflare_ceros.py`. Fuentes externas verificadas en
vivo el 16/11/2026: documentación de Radar, referencia de la API y resúmenes
trimestrales de la propia fuente (anexo A).

**Lo que este dictamen NO impugna.** Ni la intuición de la ficha —un apagón
dispuesto **es** noticia y el eje informativo necesita una puerta para él—, ni la
corrección de forma que ya escribe los días en cero, ni el valor de la familia
`cloudflare` como **discriminadora de causa** dentro del expediente. Lo que se
impugna es una sola cosa: que esa etiqueta ajena pase a ser **disparador de
publicación**.

---

## Dictamen

*(cuerpo al techo de 200 palabras; toda la evidencia, en los anexos A–F)*

**Tesis.** El cambio no debe hacerse: pondría el primer hecho duro del eje
informativo en manos de una atribución ajena que la casa no puede verificar ni
retractar.

**R-1 · No es medición.** Cloudflare llama a la causa *likely cause* y la deriva de
*publicly available information* (Radar, verificado 16/11/2026). La familia se
adoptó el 1/10/2026 porque mide con infraestructura propia: eso vale para la
caída, no para la causa.

**R-2 · No trae escala.** `alcance` llega nulo en las 29 anotaciones del registro
al 16/11/2026, y los textos nombran un operador o una provincia. Una anotación
subnacional abriría alerta nacional; una con varias locaciones, una por Estado.

**R-3 · No se puede probar ni deshacer.** Con cero eventos, el criterio de
aceptación del 26/10 se aprueba vacío. Y el colector reescribe cuatrocientos días
por corrida: una revisión del tercero borra en silencio la prueba de una alerta
publicada.

**Tasa base.** Cero de 29 cortes anotados en 432 días. El único precedente de la
región —Panamá, junio de 2025— fue provincial, lo anunció el regulador y queda
fuera de ventana. Con n = 0 no hay tasa medible, y así se declara (B).

**Qué daría por refutada esta posición.** Que Cloudflare publique su conjunto de
causas y su regla de atribución, que `alcance` y `linkedUrl` lleguen poblados y que
aparezca un caso en ventana.

**Veredicto.** RECHAZAR SALVO QUE (seis condiciones, anexo F).

---

## A · Qué significa la etiqueta, y con qué certeza la pone la fuente

Verificado en vivo el 16/11/2026. No se consultó la API —la llave vive en el
robot—: todo sale de la documentación pública de la fuente, de sus resúmenes
trimestrales y del registro que el robot ya escribió.

| Fuente | Fecha | Qué dice |
|---|---|---|
| Documentación de Radar, página de cortes | 16/11/2026 | El Outage Center registra ubicación, ASN, tipo, alcance, **«insight into the likely cause»** y horarios; la causa se basa en **«publicly available information»**. Categorías en prosa: apagones dispuestos por gobiernos, clima y desastres, infraestructura —cortes de cable, energía— y **filtrado o bloqueo**, que es categoría aparte. El ejemplo trae `POWER_OUTAGE`, `WEATHER`, `outageType: REGIONAL` y un **`linkedUrl` a una nota de prensa** |
| Referencia de la API | 16/11/2026 | `outageCause` y `outageType` están documentados **sólo como `string`**. No hay enumeración publicada, ni definición de cada valor, ni regla de atribución |
| Resumen del 3.er trimestre de 2026 | publicado 27/10/2026 | **19** apagones dispuestos por gobiernos en el mundo, **18 de ellos por exámenes en Irak**. La propia fuente declara sus límites: «Radar data alone cannot determine whether the cable damage was related to the elections»; atribuye a terceros lo que no mide —Internet Society Pulse para Irak, el operador para los cortes de fibra— |
| Resumen del 2.º trimestre de 2025 | — | La suspensión de Bocas del Toro figura bajo «Government-directed shutdowns», y el dato sustantivo sale de los avisos del propio regulador y de una organización civil; Cloudflare aporta la caída de tráfico. En el mismo resumen hay cuatro episodios **sin causa publicada** y uno en el que anota parecido con apagones de gobierno previos y aclara que no hay otro indicio de intención |

**Conclusión de este anexo, y es el eje del dictamen.** Lo que Cloudflare mide con
infraestructura propia es **la caída**. La causa la **lee de lo que ya se
publicó**, la califica de *probable* y no publica la regla con que la asigna. La
familia se adoptó el 1/10/2026 para ser la segunda fuente del eje informativo
«porque mide con infraestructura propia, distinta de la académica de IODA y de la
de voluntarios de OONI, así que corrobora de verdad y no por parentesco»
(`colectores/radar.py`). Esa independencia es cierta para `cloudflare_cortes` y
**no se traslada** a `cloudflare_deliberados`: la etiqueta deliberada depende de
la prensa y de los anuncios oficiales, es decir de la misma capa de la que ya
viven las otras señales. Promoverla a hecho duro no agrega una segunda fuente:
agrega **una inferencia de prensa con apariencia de medición propia**.

**Y el nombre del valor es frágil.** `radar.py` decide con
`DELIBERADO = ("GOVERNMENT_DIRECTED", "SHUTDOWN", "GOVERNMENT")` y coincidencia de
**subcadena** (`any(x in causa for x in DELIBERADO)`, l. 148) contra un campo sin
enumeración publicada. Dos modos de falla, los dos silenciosos:

1. un valor nuevo que contenga «GOVERNMENT» o «SHUTDOWN» —por caso, un bloqueo
   ordenado, que la propia fuente clasifica en otra categoría— **abre** alerta;
2. un cambio de nombre del valor y el disparador **no abre nunca**.

La casa ya se equivocó una vez sobre este campo: hasta el 1/10/2026 leía
`eventType` como causa (comentario en `radar.py`, l. 134-138). Y ese mismo
comentario afirma que leerlo mal «daba cero cortes deliberados en una serie donde
los hay». **El registro de hoy tiene cero deliberados en 29 anotaciones.** La
única verificación semántica que la casa hizo de este campo no se sostiene contra
la medición de hoy, y eso **no está declarado en ninguna parte**.

---

## B · Tasa base

**La pregunta.** De las veces que la región mostró esta señal, ¿cuántas terminaron
en el hecho anunciado?

**Lo que hay.** `datos/cortes_anotados.json`, generado el 16/11/2026, 29
anotaciones de los 33 Estados:

| Causa declarada por la fuente | Anotaciones |
|---|---|
| `POWER_OUTAGE` | 15 |
| `CABLE_CUT` | 7 |
| `NATURAL_DISASTER` | 3 |
| `WEATHER` | 2 |
| `TECHNICAL_PROBLEM` | 2 |
| **Atribuida a decisión de gobierno** | **0** |

Y del propio depósito: `cloudflare_deliberados` registró **cero** en 432 días;
`cloudflare_cortes` registró 30 cortes, todos de uno solo, con máximo histórico de
**1** por Estado y día (`colectores/radar.py`, l. 153-170, y
`herramientas/probar_cloudflare_ceros.py`). El motor de automejora del 9/11/2026
clasifica la serie como **«muerta · nunca trajo dato»** y propone revisarla o
reemplazarla.

**El único precedente de la región.** Panamá, provincia de Bocas del Toro: el
regulador de telecomunicaciones anunció el 21/6/2025 la suspensión de telefonía
móvil e internet residencial en cumplimiento del Decreto de Gabinete n.º 27 del
20/6/2025 y de una instrucción del Ministerio de Gobierno, y luego la extendió al
29/6; el tráfico de un operador cae cerca de las 03:30 UTC del 21/6 y recupera
cerca de las 06:00 UTC del 30/6 (resumen trimestral de la fuente). **Fue
provincial, no nacional, y lo anunció el propio Estado antes de empezar.** Cae
fuera de los 432 días de la serie, lo que explica el cero.

**En el mundo.** Un apagón dispuesto en todo el planeta en el 4.º trimestre de
2025; diecinueve en el 3.º de 2026, de los cuales dieciocho son exámenes escolares
en un solo país. Es decir: **un caso no vinculado a exámenes en el trimestre
mejor medido.**

**Lectura.** El disparador apunta a una clase de hecho que en América Latina y el
Caribe ocurre del orden de **una vez cada dos años** y que, cuando ocurrió, fue
**subnacional y anunciado por el propio Estado**. Con n = 0 en ventana, **la tasa
de aciertos del disparador propuesto no se puede medir**: no hay un solo caso
sobre el cual correr el criterio de aceptación de la casa. Este dictamen no la
calcula ni la insinúa.

**Lo que esto NO prueba.** No prueba que no vaya a ocurrir. Un apagón dispuesto en
la región es hecho posible y grave, y la casa necesita una puerta para él. La
objeción no es la rareza del hecho: es la calidad del disparador.

---

## C · La explicación aburrida, y el problema de escala

**C-1 · El 86 % del registro es el mundo físico.** Veinticinco de 29 anotaciones
son red eléctrica, cable o clima. Y en el mundo, 18 de los 19 casos deliberados
del último trimestre medido son **exámenes escolares**: una medida administrativa
anunciada, estacional y recurrente. Si el primer hecho duro de la historia del eje
informativo lo dispara una medida de esa clase, la casa publica una alerta por un
acto programado y publicado de antemano.

**C-2 · La escala no llega, y los textos dicen que importa.** `alcance` llega
**nulo en 29 de 29**. Pero las descripciones de la propia fuente nombran alcance
parcial en al menos nueve casos: Piura; Demerara y Berbice; el este de Uruguay por
la red de un operador; un solo operador en Haití; un solo operador en Guyana; un
solo operador en Santa Lucía; Buenos Aires; un solo operador en Dominicana; de
Camagüey a Pinar del Río. Y el colector escribe **una fila por Estado nombrado,
sin escala**: `por_dia[(inicio, iso3)] += 1` (`radar.py`, l. 144-145).

Un hecho duro **nacional** construido sobre una anotación **provincial o de un
solo operador** es exactamente el error que la casa ya corrigió dos veces: con la
prueba de reparto de las zonas —«si un hecho de frontera no se ve de los dos
lados, es un hecho nacional con nombre prestado», 1/10/2026— y con I-1, donde tres
parpadeos de pocas horas bastaban para declarar corte y pasaron a exigir una
crítica sostenida (umbrales 1.1). **La propuesta reintroduce el defecto que esas
dos correcciones sacaron.**

**C-3 · En el único caso que la casa resolvió «ocurrió», el disparador habría
aportado cero.** La alerta `2026-09-25-CUB-I` es la única del registro resuelta
«ocurrió». La anotación de Cloudflare del 18/9/2026 para ese Estado dice
`POWER_OUTAGE`, `deliberado: false`. Siete de las 29 anotaciones son de Cuba y las
siete son red eléctrica. El valor de la familia ahí es real pero **inverso al que
la propuesta quiere**: sirvió, o serviría, para **descartar** causa deliberada, no
para abrir.

---

## D · Una alerta sin persistencia, y sin retractación

**D-1 · No hay instrumento de retractación.** `alerta.py` ofrece `descartar`
—sólo antes de publicar, con motivo— y `vencer <id> ocurrio|no_ocurrio|sin_evidencia`,
que exige estado «publicada» y escribe un resultado que entra al marcador. **No
existe `retractar`.** Si la atribución se cae después de publicar, lo más parecido
a retractarse es dejar correr la alerta y cerrarla, con nota, dentro del marcador
público.

**D-2 · Y no habría segundo día que la desmienta antes de nacer.** `_desvio_diario`
exige cruce hoy **y** ayer (l. 128-129). `_hechos_duros` lee un solo día. Quitar
la vía del desvío es quitar, precisamente, el único filtro que hoy obliga a que el
hecho se repita antes de llegar a una persona.

**D-3 · La prueba es volátil, y eso es lo más grave de este anexo.** `radar.py`
pide 400 días **en cada corrida** y `guardar_serie` «reemplaza las fechas
repetidas» (`comun.py`, l. 53-69). Las anotaciones de la fuente son editoriales y
se corrigen. Por lo tanto: **si Cloudflare revisa la causa, la serie de la casa
vuelve a cero sin dejar rastro**, y queda una alerta publicada cuyo dato
disparador ya no existe en el depósito. `cortes_anotados.json` se reescribe
entero, sin versión anterior.

**D-4 · Y no se guarda el origen.** La fuente expone `linkedUrl` —el enlace a la
nota o al aviso en que se basa la atribución—; el colector toma `description` o
`title` y **descarta el enlace**. Un hecho duro cuya única evidencia es una frase
de un tercero, sin enlace a su origen, no satisface la regla de trazabilidad de la
casa.

---

## E · El tope de cinco, y la ventana que la propuesta no declara

**Por volumen, el riesgo es remoto:** cero eventos en 432 días (anexo B). **Por
forma, no está medido.** La propuesta no dice cómo leería el hecho duro, y las dos
variantes que el código ya ofrece fallan de maneras opuestas:

| Variante | Precedente en el código | Qué pasaría |
|---|---|---|
| **Lectura del día** | `ioda_corte`, `ooni_bloqueo`, `oficial_*`: leen `dia.isoformat()` | La serie se escribe con la **fecha de inicio del corte**. Si la anotación aparece con atraso editorial —y la fuente la redacta a partir de lo ya publicado—, ese día ya no es «ayer» y el hecho duro **no dispara nunca**. La casa tendría una regla que parece cobertura y es silencio |
| **Ventana de siete días** | `acled_hecho_grave`: `desde = dia - 7` | El mismo corte vuelve a señalar hasta **siete días seguidos**. Y como una anotación con varias locaciones escribe una fila por Estado nombrado, seis locaciones del Caribe en una anotación dan **seis señales el mismo día**, con el tope de cinco alcanzado por un solo hecho ajeno (`alerta.py`, l. 127-130) |

**La medición que falta y que decide:** el atraso entre el `startDate` de la
anotación y el momento en que la anotación aparece en la respuesta de la API. No
está en el depósito, **y no se puede deducir de la serie**, porque el colector no
guarda cuándo vio cada anotación por primera vez. Sin ese número, la propuesta no
sabe si lo que está aprobando es una regla ruidosa o una regla muda.

---

## F · Las seis condiciones, y la puerta que ya existe

**Si la dirección adopta el cambio igualmente**, el décimo hombre sostiene que
sólo con las seis juntas:

1. **Que la etiqueta no abra sola.** Que el hecho duro exija, además, una caída
   **medida por la casa** el mismo día en el mismo Estado —`ioda_criticas` con
   `ioda_sostenidas`, o `cloudflare_cortes`—. La atribución entra al expediente
   como **causa**, citada como juicio de la fuente; el disparo lo da la medición.
2. **Escala declarada.** Guardar `outageType`, `scope`, `asns` y `linkedUrl`. Una
   anotación subnacional o de un solo operador **no abre** hecho duro nacional.
3. **Lista de valores cerrada.** Enumerar en `umbrales.json` los valores exactos
   que cuentan, sin coincidencia por subcadena, y declarar en la corrida cuando la
   fuente traiga un valor desconocido.
4. **Atraso medido antes de elegir la vía** (anexo E). Si la vía es ventana,
   deduplicar por evento y no por día-Estado.
5. **Control comprometido**, al modo del que la casa le puso a la familia
   `oficial`: si el hecho duro se declara más de una vez por trimestre en toda la
   región, la regla se revisa.
6. **Retractación antes de la primera alerta.** Que exista una orden de
   retractación en `alerta.py` y que `cortes_anotados.json` conserve versiones,
   para que una corrección del tercero quede registrada en vez de desaparecer.

**Y la puerta que ya existe, que es la recomendación de fondo.** La familia
`oficial` abre con **una** publicación (G-8 y S-9, umbrales 1.2) y es **fuente
primaria**: «un organismo del Estado publicó una medida de excepción de su propia
materia». En el único precedente de la región, el apagón **lo anunció el propio
regulador antes de empezar**. Sumar los reguladores de telecomunicaciones de los 33
al padrón del vigía da el mismo hecho duro con fuente primaria, verificable,
citable y sin intermediario — y esa familia madura el 6/12/2026. Verificado el
16/11/2026: no hay mención alguna de reguladores de telecomunicaciones en el
padrón del vigía (búsqueda de «asep», «telecom» y «regulador» en el depósito).

---

## Juicios, con su banda

Léxico de Kent. Ningún juicio va a confianza alta: el eje informativo tiene hoy
una sola familia madura con base usable.

| | Juicio | Probabilidad | Confianza |
|---|---|---|---|
| J-1 | La etiqueta deliberada de la fuente **es** una inferencia editorial sobre información pública, declarada como «causa probable», y no una medición de infraestructura | *hecho acreditado* por la documentación de la fuente (16/11/2026) | — |
| J-2 | En 432 días, **cero** de los cortes anotados en la región fue atribuido a decisión de gobierno | *hecho acreditado* (registro propio) | — |
| J-3 | Adoptada con lectura del día, si el atraso de aparición de la anotación fuera de dos días o más, la regla **no dispararía nunca** | *muy probable* | media |
| J-4 | El primer disparo de esta regla en la región correspondería a un hecho subnacional o de un solo operador | *probable* | baja (un solo precedente) |
| J-5 | Adoptada sin condiciones, la regla haría que la primera alerta de hecho duro del eje informativo descanse en fuente única no verificable por la casa | *casi con certeza* | media |
| J-6 | La misma familia, usada como **discriminadora de causa** y no como disparador, mejora el eje informativo | *probable* | media (este dictamen no lo niega) |

---

## Vacíos declarados

1. **No se corrió ningún programa.** Todo salió de lectura directa de
   `datos/cortes_anotados.json` (generado 16/11/2026), `colectores/radar.py`,
   `colectores/comun.py`, `detector.py`, `alerta.py`, `umbrales.json` y
   `herramientas/probar_cloudflare_ceros.py`. Las cifras de 432 días, 30 cortes y
   0 de 990 días-Estado con base usable **se toman del depósito y no se
   reprodujeron**.
2. **El registro trae 29 anotaciones y el comentario del 5/11/2026 dice 30.** La
   ventana de 400 días corre; no se verificó cuál salió por el extremo viejo.
3. **No se midió el atraso de aparición de las anotaciones** (anexo E). Es la
   medición que más pesa en este expediente y no está.
4. **No se halló el enunciado metodológico completo del Outage Center.** La
   documentación pública dice «causa probable» y «información públicamente
   disponible», y **no publica** ni el conjunto de valores ni la regla de
   atribución. Lo que no se halló, no se supone.
5. **No se consultó la API en vivo**: la llave vive en el robot.
6. **El precedente de Panamá se toma del resumen trimestral de la fuente**, no del
   decreto ni de los avisos del regulador leídos en su origen. Es fuente de
   terceros, no oficial.
7. **No se midió qué pierde la casa si el cambio no se hace.** Con cero eventos en
   ventana no hay nada que medir, pero el día que ocurra un apagón dispuesto
   subnacional que la medición propia no vea, esta posición paga un costo que hoy
   no está cuantificado. Se declara antes de la recomendación, no después.

---

## Posición

### RECHAZAR SALVO QUE se cumplan las seis condiciones del anexo F.

No se rechaza la intuición de la ficha: un apagón dispuesto es noticia y el eje
informativo necesita una puerta para él. Se rechaza **este disparador**, porque
pondría el primer hecho duro de la historia del eje en manos de una atribución que
la casa no mide, no puede auditar —la fuente no publica ni los valores ni la regla—,
no puede calibrar —cero casos en ventana— y no puede retractar si el tercero la
corrige, mientras el propio colector borra la prueba en la corrida siguiente.

La puerta correcta ya está abierta y es de fuente primaria: la familia `oficial`,
con los reguladores de telecomunicaciones de los 33 sumados al padrón del vigía.
En el único precedente que la región tiene, ese camino habría dado el hecho duro
**el mismo día, por boca del Estado y con enlace citable**.

---

**Nota de recepción.** Este dictamen se incorpora al expediente y se publica **al
lado** de la propuesta, no adentro. Si la Oficina lo desestima, está obligada a
escribir por qué, **objeción por objeción**. Un disenso silenciado no cumple
ninguna función y sólo genera la ilusión de haber hecho control de calidad.

Departamento de disenso · Fundación Sherman Kent
Fecha de corte: 16 de noviembre de 2026
