# Lecciones de FEMÓNOE — qué falló en el frente, y por qué

Registro propio del frente. Se carga cuando algo de FEMÓNOE falla de un modo que
va a volver a pasar: una alerta mal resuelta, una cuenta mal leída, un control
que no vio lo que existía para ver.

**Por qué existe este archivo y no basta el de la casa.** El registro de la
Fundación —`fuentes/lecciones.md` en el depósito de gobierno, que va por L-16—
anota las lecciones en abstracto, para que valgan en cualquier línea de
producción, y no nombra a FEMÓNOE ni una vez. Está bien que sea así. Pero el
frente produce fallas que solo tienen sentido con el motor a la vista: el nombre
de un archivo del corpus, la geometría de una ventana, el campo que dos programas
escriben. Esas se perdían, o se diluían al generalizarlas. Acá quedan con el
detalle que hace falta para no repetirlas.

**Numeración.** Las de acá son **F-nn**; las de la casa son **L-nn**. Nunca se
mezclan, de modo que una referencia cruzada no pueda confundirse. Cuando una
lección del frente es el caso particular de una de la casa, se dice y se enlaza.

**Qué entra.** Lo que costó algo y se puede nombrar. No entra una impresión, ni
una mejora que se nos ocurrió: entra lo que falló, con la fecha, lo que costó y
lo que cambió para que no vuelva a pasar. Una lección sin un cambio concreto al
lado es una anotación de culpa, y la culpa no corrige nada.

---

## F-01 · Mirar el índice no es mirar la fuente

**De dónde sale.** 30/12/2026, tres veces en una jornada, y las tres decidieron
algo.

Para leer las ocho pruebas de criterio del panel ciego, la Oficina escribió un
extractor propio que imprimía las primeras cuatro frases coincidentes de cada
documento, y después **contó lo que el extractor imprimió en vez de leer la
prueba**. En `2026-12-11-BLZ-S` el motivo de la elección dijo «cuatro
aplicaciones» donde el documento decía **seis**; en `2026-12-11-COL-S` dijo «tres
de cuatro» donde el documento decía **3 de 9, y 1 de 6 desde 2010**. El «cuatro»
de los dos motivos no era un dato: era el límite del corte del extractor.

La tercera vez fue distinta en la forma y la misma en el fondo. El décimo hombre
de `2026-12-09-BRA-S` objetó que al corpus le faltaban el 27 y el 28 de
diciembre. La Oficina lo aceptó **mirando el listado de la carpeta**. Al ir a
reponer esos días descubrió que no faltaba nada: las 4.167 piezas publicadas
estaban guardadas adentro de otro archivo (ver [[F-02]]).

**Lo que costó.** La primera cambió **cuál formulación gobierna una alerta**: la
Oficina eligió la prueba más delgada creyendo que elegía la mejor probada, e
invocó al hacerlo la lección que `2026-11-11-BLZ-S` había pagado. La segunda
convirtió una comparación de 75 % contra 5,9 % en una de 33 % contra 5,9 %: la
elección se sostuvo, pero con un margen mucho menor del que la Oficina creyó
tener. La tercera hizo que la Oficina asumiera por escrito una obligación que no
existía. El décimo hombre de Colombia lo anotó como «la tercera cuenta decisiva
errada de la Oficina en seis semanas».

**LA CUARTA, Y LA PEOR, AÑADIDA EL MISMO DÍA.** Al responder el dictamen de
`2026-12-12-PRY-I`, horas después de escribir esta lección, apareció una cuarta.
En el motivo con que la Oficina eligió la formulación de esa alerta escribió que
el comunicado del regulador del 22/12/2026 «no cita resolución, no nombra
operadora y no fija plazo». El décimo hombre verificó el comunicado: **sí nombra
una operadora**. La Oficina había tomado la frase del fundamento del analista en
vez de leer el documento.

Es la peor de las cuatro por una razón que no es el tamaño del error. Las tres
primeras erraron **contra** el expediente: contaron de menos y debilitaron la
posición propia. Ésta erró **en favor de la propia elección**, porque hizo
parecer el criterio más exigente de lo que era, justo en la frase donde la
Oficina decía estar reconociendo algo en su contra. Una concesión escrita sobre
un dato equivocado no es una concesión: es la apariencia de una.

De ahí la regla que esta cuarta agrega: **la cifra o el hecho que la Oficina usa
para conceder algo se coteja con el mismo rigor que la que usa para afirmarlo.**
La autocrítica no exime de verificar; al contrario, es donde menos se revisa,
porque un error que va en contra de uno mismo suena a honestidad.

**Por qué no alcanza con «prestar más atención».** El extractor no mintió:
imprimió exactamente lo que se le pidió, cuatro frases. El error fue tratar su
salida como si fuera el documento. Y es un error que se siente igual que acertar,
porque la cifra sale de una herramienta propia y llega con la autoridad de lo
calculado. Por eso no se corrige con cuidado sino con una regla.

**Cómo se aplica.** Una cifra que decide algo —una elección, una banda, un
veredicto— se coteja contra la fuente entera antes de escribirla, y no contra el
resumen, el extracto, el listado o la salida de una herramienta propia. Si el
documento es largo, se lee el apartado completo del que sale la cifra. Y si una
herramienta propia trunca, el truncamiento se nombra en el lugar donde su
resultado se usa, no solo en el código.

**Relación con la casa.** Es el caso particular de [[L-12]] —que la cadena
funcione no dice nada sobre qué está mirando— aplicado a la lectura y no a la
máquina: acá el que miraba mal era el analista, con una herramienta que andaba
bien.

---

## F-02 · El nombre del archivo del corpus es el día de la corrida, no la fecha del dato

**De dónde sale.** 30/12/2026. `datos/mensajes/` no tenía archivo para el 27 ni
para el 28 de diciembre, y los dos caían dentro de la ventana de una alerta viva.
Verificado el contenido, el material estaba completo: **513 piezas fechadas el 27
y 3.654 fechadas el 28**, guardadas adentro de `datos/mensajes/2026-12-29.jsonl`.
`colectores/redes.py` escribe en el archivo del día en que corre y la corrida del
29 levantó el atraso que había dejado la mudanza del archivo de mensajes al
depósito privado.

**Las dos cosas que la carpeta no distingue, y que no son lo mismo:**

| | |
|---|---|
| **recuperado** | no corrió el colector ese día, pero una corrida posterior guardó las piezas con esa fecha |
| **hueco** | no corrió y nadie guardó piezas con esa fecha: el día **no se leyó** |

Confundirlos corta para los dos lados. Tomar un día recuperado por un hueco hace
asumir deudas que no existen —es lo que pasó—; tomar un hueco por un día normal
hace cerrar NO OCURRIDO sobre un día que nadie miró, que es lo que mató a
`2026-11-11-BLZ-S`.

**Lo que costó, y lo que todavía no se sabe qué costó.** El hueco del 27 y el 28
lo abrió la mudanza del 29/12, y se descubrió **tres semanas después, de
casualidad, en un dictamen**. Aparte, el mismo dictamen encontró que el ataque a
un vereador en Barra, Bahía, del 30/11/2026 —que cumple el criterio de la alerta
en todos sus términos— **no está en el corpus**, y cae dentro del período sobre
el que el panel midió su tasa base. No se midió cuántos casos más de esa clase
faltan: el corpus ve lo que publican las cabeceras de alcance nacional, y Brasil
tiene 5.570 municipios.

**Cómo se aplica.** La cobertura del corpus se mide por la **fecha de la pieza** y
nunca por el nombre del archivo. Está hecho: `control_corpus.py` clasifica cada
día en completo, recuperado, hueco o mudo, corre en la diaria y avisa el día que
el hueco pasa; y `alerta.py` no deja cerrar NO OCURRIDO sobre una ventana con
días sin leer, salvo declarando por escrito qué se leyó —que es lo que el propio
criterio pide cuando dice que el silencio no prueba nada «salvo que las vías
hayan sido efectivamente leídas y la lectura quede fechada en el acta de
cierre»—.

**Relación con la casa.** Es [[L-15]] aplicada al paso que trae el archivo de
mensajes, que es `continue-on-error` a propósito y con razón: perder OONI, IODA,
ACLED y Cloudflare por un tropiezo de red sería peor. Esa decisión no se toca.
Lo que faltaba era quien contara los días en que ese permiso se cobró.

---

## F-03 · El máximo de una serie no obliga al actor

**De dónde sale.** 30/12/2026, en el dictamen de `2026-12-11-COL-S`. El máximo
absoluto de la serie colombiana —161, el 22 de agosto de 2025— coincide con la
decisión **expresa** del Gobierno de no decretar la conmoción interior y de
instalar en su lugar un Puesto de Mando Unificado. Con la serie cuatro veces más
alta que el día de la señal, el actor resolvió no usar el instrumento.

**Por qué es una lección y no un dato de contexto.** Es la respuesta a la
pregunta que la alerta estaba haciendo. Una alerta que se dispara porque una
serie sube está suponiendo que el nivel de la serie empuja al actor hacia el
instrumento; el 22/8/2025 muestra que en este Estado no lo empuja. Eso no
debilita un poco el juicio: lo contradice en su mecanismo.

**Lo que costó.** La Oficina había dejado el hallazgo «en el expediente para el
décimo hombre», que fue una forma de no decidir. Si la alerta se publicaba, salía
sin el único dato que explicaba por qué su propia señal no advertía.

**Cómo se aplica.** Cuando una alerta nace de que una serie alcanzó un valor, el
expediente tiene que decir **qué hizo el actor la vez que la serie estuvo más
alta**. Si la respuesta es «nada», eso es evidencia contra la alerta y va en el
cuerpo, no en el anexo. Y el dato sobrevive al expediente: por eso está acá y no
solo en una alerta archivada.

---

## F-04 · Un umbral absoluto sobre una serie que derivó no define la misma clase dos veces

**De dónde sale.** 30/12/2026, en el dictamen de `2026-12-11-BLZ-S`. La clase de
comparación del criterio era «toda jornada con recuento de 9 o más». El mismo
expediente sostenía dos cosas sobre ese contador: que 145 de 492 jornadas —el
29,5 %— alcanzan ese valor, y que la media mensual **cayó de 16,74 en octubre de
2025 a entre 3,8 y 5,5 desde agosto de 2026**, mientras los homicidios del país
subían. En el tramo de prueba solo 12 de 81 jornadas —el 14,8 %— llegaban al
valor.

Un 9 de octubre de 2025 y un 9 de diciembre de 2026 no son el mismo hecho. El
umbral no se movió; lo que mide debajo, sí.

**Lo que costó.** No afecta solo a esa alerta: afecta a **cualquier clase de
comparación definida por un umbral absoluto sobre esa serie, en cualquier
Estado**, y por lo tanto a las tasas base calculadas sobre ella. El analista que
lo usó había rotulado la deriva y pedido que la pieza saliera con ese rótulo: el
mérito es suyo y la falla es del instrumento.

**Cómo se aplica.** Un criterio que define su clase por un valor absoluto de una
serie declara, al lado, la media del período de prueba y la del período de la
ventana. Si difieren en más de un orden de magnitud, el umbral se expresa en
relación a la base del propio período —un múltiplo de la mediana móvil, no un
número— o el criterio dice por escrito que compara contra una escala que cambió.

**Pendiente que esta lección deja planteado.** El **solapamiento de ventanas** en
una prueba de criterio no lo mira ningún control de la casa. Dos dictámenes lo
encontraron —`2026-12-01-PAN-S` y `2026-12-11-BLZ-S`— y la segunda vez decidió
una elección (ver [[F-01]]). Doce jornadas solapadas no son doce ensayos: en
ventanas disjuntas son tres.

---

## F-05 · Medir una jornada no es leerla

**De dónde sale.** 31/12/2026, del tercer dictamen de `2026-12-11-BLZ-S`, y la
frase es suya. El analista de contexto había declarado tres días sin cobertura
del eje —19 al 21 de diciembre de 2026— en el tramo que él mismo llamó el más
sensible de la ventana, y el juicio se fijó igual. El segundo dictamen midió que
el 19/12 marcaba 11 en la serie de la casa y usó ese número para mostrar que la
jornada que disparó la alerta era la más baja de diez. **No preguntó qué había
pasado ese día.** La Oficina leyó ese dictamen, verificó esa cuenta contra el
archivo y tampoco preguntó.

**Lo que había adentro.** El tercer dictamen abrió el hueco: la detonación de una
granada en Belama a las 4.58 del 19/12, media hora después de allanamientos que
incautaron fusiles, munición, droga y otra granada sin detonar, con peritaje
militar que la atribuye a un modelo que la fuerza de defensa beliceña no usa, más
tres homicidios encadenados desde el 18/12. **El episodio más escalatorio del
trimestre, dentro de la ventana, en los días declarados sin cobertura.**

**Lo que costó.** El punto de la banda se fijó en el borde de la franja sobre
información que excluía el episodio de mayor peso, que es la peor combinación
posible: el borde es donde menos margen hay para lo que falta. Y el episodio
estaba disponible el 23/12, antes del corte del panel: no se lo debe a los ocho
días de ventaja del tercer dictamen. **Estaba y nadie lo buscó.**

**Diferencia con [[F-01]], que es la lección vecina.** En F-01 se lee el índice
en vez de la fuente: el dato existe en el resumen y se lo toma por el documento.
Acá el dato es correcto —el 19/12 marca 11, verificado— y aun así no dice lo que
se le hizo decir. **Un número que mide un día no es el relato de ese día.** La
serie informa cuánto, nunca qué, y cuando el qué decide, la serie no alcanza.
Es también la cara analítica de [[F-02]]: allá un archivo con la fecha del día
de la corrida se tomó por la cobertura de ese día.

**Cómo se aplica.** Un vacío declarado que intersecte la ventana obliga a dos
cosas, y las dos son trabajo: intentar cerrarlo por otra vía y **dejar constancia
fechada del intento**; y si no se cierra, ensanchar la franja en vez de fijar el
punto en un borde. No se adopta la versión que el dictamen propuso —suspender la
fijación hasta cerrar el hueco— porque la consolidación corre contra un reloj de
veintiún días que en dos días mató tres piezas: una regla que manda esperar sobre
un plazo que no espera fabrica el defecto que se acaba de pagar.

**Mecanizable, y por eso entra como encargo.** `control_criterio.py` ya lee los
vacíos declarados y ya lee la ventana. Le falta cruzarlos.
## F-06 · Una puerta que no resuelve en ninguna dirección

**Qué pasó.** El criterio de `2026-12-24-PAN-S` tenía tres puertas, y la tercera
exigía el acto publicado **en la Gaceta Oficial de Panamá**. La Gaceta no devuelve
texto: ni número de edición ni fecha. El panel lo comprobó el 30/12/2026 y lo
declaró; el décimo hombre lo volvió a comprobar el 31/12 y confirmó la exclusión.
Las dos lecturas trataron el asunto como un vacío de recolección. No lo era.

**Qué es en realidad.** Si el único canal de acreditación de una puerta es
ilegible, esa puerta no acredita OCURRIDO —el acto se publicaría donde nadie puede
leerlo— **y tampoco acredita NO OCURRIDO**, porque la ausencia no se comprueba en
un registro que no abre. Es una **puerta inerte**. Es peor que la puerta asimétrica
de [[F-05]] y de la objeción 1 de Belice: aquélla al menos resuelve en una
dirección, y su defecto es que las dos cuestan distinto. Ésta no resuelve en
ninguna, y su defecto no se paga en banda: se paga en el **marcador**. La alerta
puede cerrar NO OCURRIÓ con el hecho ocurrido, y la casa anotarse un acierto que no
tuvo.

**Dónde estuvo el error de la Oficina, que es el que importa.** No en escribir el
criterio: en leer el aviso. Las dos lecturas y la propia Oficina vieron «la Gaceta
no devuelve texto», lo anotaron como vacío y siguieron. Un registro ilegible que
está *dentro de un criterio* no es un vacío declarado: es una condición de
nacimiento incumplida. El vacío se declara y se vive; la puerta inerte no debería
haber nacido.

**Cómo se aplica.** Ninguna rama de un criterio puede apoyarse en un registro cuyo
índice no se haya leído con fecha. Si una rama no se puede interrogar, **no entra al
criterio** —y no se arregla después, porque el criterio se fija al nacer—. En la
pieza ya nacida se declara al lector que un NO OCURRIÓ no excluye el acto publicado
y no leído, que es lo que se hizo acá.

**Mecanizable.** El control tiene que correr al nacer, no al cerrar: por cada canal
que el criterio nombre, exigir una lectura fechada del índice. Si el canal no
devuelve índice, la alerta no nace con esa rama.
## F-07 · Una carpeta llena no es un archivo traído

**Qué pasó.** El 31/12/2026 `control_corpus.py` dio **ALTO sobre cuatro alertas
vivas** —Brasil, Belice, Paraguay y Panamá— por un día sin leer que no faltaba.
Estaba leyendo la copia local de `datos/mensajes`, que desde la mudanza del
29/12 ya no se escribe: quedó congelada ese mediodía. El archivo verdadero vive
en el depósito privado y lo trae `herramientas/archivo_traer.sh` al empezar cada
flujo que lo necesita; la copia que queda en disco al terminar no se borra.

**Por qué es peor que un hueco.** Este control existe para una sola cosa:
impedir que una alerta resuelva NO OCURRIDO sobre un día que nadie miró. Una
alarma que suena todos los días por una razón falsa no se desactiva sola —se
desactiva en quien la lee—, y el día que avise de un hueco verdadero ya no va a
ser creída. El falso positivo no le resta valor al control: se lo quita entero.

**Las dos maneras obvias de detectarlo no servían, y conviene dejar escrito por
qué.** Contar no distingue: la copia congelada tenía **los 92 días completos**,
igual que el archivo vivo. Y mirar la fecha del último día tampoco, porque
confunde «no se trajo» con «se trajo y la recolección está atrasada», que son
estados opuestos: el segundo es un hueco real, y hacerlo callar habría apagado
justamente la alarma que el archivo existe para dar. Una heurística que para
evitar un falso positivo produce un falso negativo no es una mejora, es un
cambio de víctima.

**Cómo se arregló.** La constancia se deja, no se deduce. El traer escribe
`datos/mensajes/.traido` con la hora UTC y la cantidad de días, y el control la
exige: sin sello, o con sello de otra corrida, **no informa ningún día sin
leer** y dice en voz alta que no está en condiciones de saberlo. Con sello
fresco mide como siempre y la alarma real sigue sonando —se probó en los tres
estados—. `.traido` no es `.jsonl`, así que `archivo_devolver.sh` no lo empuja
al depósito del archivo.

**La forma general, que es la que hay que recordar.** Un control que lee una
carpeta que otro proceso tiene la obligación de llenar debe verificar **que fue
llenada en esta corrida**, no que parezca llena. Es [[F-06]] un piso más arriba:
allá un registro ilegible adentro de un criterio, acá una ruta sin garantía
adentro de un control. Y es la versión de esta casa de la lección L-12 de la
Fundación: que la cadena funcione no dice nada sobre qué está mirando.
## F-08 · Seis lecturas ciegas, cinco defectos y ninguno del análisis

**Qué pasó.** El 31/12/2026 la casa corrió el panel sobre tres borradores a la vez:
seis puestos, ciegos entre sí, sobre Cuba gobernabilidad, Cuba infraestructura y
Venezuela gobernabilidad. Los seis entregaron juicio. Y **los cinco defectos que
encontraron entre todos son del instrumento, no del análisis**. Ninguno discutió
con el dato: cada uno descubrió que el dato decía otra cosa de la que parecía.

**Los cinco, con lo que los acredita.**

1. **La serie se reescribe hacia atrás.** `ooni_panel` para Cuba el 29/12 valía
   **155** en el commit de ese día y hoy vale **139**; `redes_informativo` pasó de
   **17** a **22**. Verificado contra el historial, no tomado del informe. La
   consecuencia es peor que la prohibición que la dirección ya tenía puesta sobre
   `datos/series/`: **una alerta nace sobre un número que después cambia**. La que
   disparó con 155 hoy no podría justificar su propio nacimiento con el archivo en
   la mano. Lo mismo del otro lado: un expediente nació con 435 eventos de protesta
   y el archivo del 31 da **501**.
2. **El filtro de prensa dijo que el país estaba callado y no lo estaba.** El
   expediente de Venezuela informó «sin titulares del país que crucen el eje»; la
   lectura en vivo halló cobertura nacional del eje fechada el 28, el 29 y el 30.
   Lo mudo fue el filtro. En Cuba pasó igual: el órgano oficial publicó al menos
   cinco piezas del eje en esos tres días.
3. **El contador no distingue una protesta contra el gobierno de un acto convocado
   por el gobierno.** `eventos_protesta` es el código raíz 14 de CAMEO, ciego a la
   dirección política, y —esto es lo que duele— **el propio colector ya lo dice en
   su encabezado**: «un hecho acá es una nota de prensa codificada, no un hecho
   verificado en el terreno». El defecto estaba escrito en la recolección y se
   olvidó en el análisis.
4. **La puerta oficial de Cuba estuvo ciega el día decisivo.** El 28/12, jornada en
   que el Estado cubano convocó la movilización, los tres canales oficiales
   fallaron: Granma y Presidencia sin responder, Cubadebate apagada por 403 desde
   hacía siete semanas. `oficial_gobernabilidad` escribió cero del 19 al 30 de
   diciembre. Con los canales caídos, el vocabulario no pudo siquiera intervenir.
5. **Un expediente no se armó y nadie avisó.** `2026-12-29-CUB-I` no tiene
   expediente; sus tres hermanas de la misma corrida sí. Los dos puestos de esa
   alerta reconstruyeron serie, tasa base y antecedentes desde cero, cada uno por su
   lado, sin saber que el otro hacía lo mismo.

**Lo que hay que sacar de acá, y no es «revisar el instrumento».** Cuando seis
lectores independientes encuentran, cada uno por su cuenta, que el aparato informa
algo distinto de lo que parece informar, el problema ya no es de los lectores ni de
los avisos que se les dan. El panel ciego se montó para producir disenso analítico
y lo que produjo fue **una auditoría del instrumento**: seis muestras, cinco fallas,
cero desacuerdos sobre el dato en sí. Esa es la información más valiosa de la tanda
y no estaba entre los objetivos.

**Mecanizable, y por eso entra como encargo.** Dos controles que no existen:
**(a)** uno que compare el valor con que una alerta nació contra el valor que la
serie tiene hoy, y grite cuando difieran —hoy nada lo mira—; y **(b)** uno que
verifique que cada alerta nacida tenga su expediente antes de que el panel salga a
trabajar. Y una regla: el apartado de prensa del expediente **no acredita silencio**;
si dice que no hay titulares, el analista va al canal del actor igual.

Es [[F-07]] multiplicado por seis: allá un control leía una carpeta congelada que
parecía entera; acá el instrumento entero resultó ser eso.


## F-09 · Cambió el nombre de una clave y el lector dejó de ver los vacíos

**Qué pasó.** Al consolidar Venezuela el 1/1/2027 la alerta mostró **cero vacíos**
y el puesto había declarado doce. La página no los lee del juicio adoptado sino de
los dos puestos, y ahí buscaba las claves `vacios` y `lo_que_no_se_hallo`. Los
puestos escriben `vacios_declarados` desde el 3 de octubre, que es la que pide el
encargo hoy.

**Lo que costó, medido.** Treinta y nueve archivos de panel guardan sus vacíos con
la clave nueva, y la página no veía ninguno. En lo ya publicado: **las cuatro
últimas ediciones salieron con cero vacíos a la vista** —Colombia del 25/11,
Venezuela del 27/11, Panamá del 1/12 y Guatemala del 2/12— con **cincuenta y cinco
brechas declaradas por los analistas que el lector nunca vio**. Es la regla 4
incumplida en la página: *un informe sin brechas declaradas se rechaza*, y cuatro
se publicaron.

**Por qué nadie lo vio, y es lo único que hay que aprender de acá.** Las ediciones
anteriores **seguían mostrando sus vacíos**, porque fueron escritas con la clave
vieja. De modo que la función no estaba rota a la vista: estaba rota *hacia
adelante*. Quien mirara una alerta de octubre la veía completa. El daño empezaba
en la edición siguiente a la última que alguien había revisado, que es el único
lugar donde nadie mira.

Y la ironía queda escrita en el propio código: el párrafo que explica por qué esa
función existe festeja haber arreglado, el 26/10/2026, exactamente esto —que los
vacíos se quedaban en el expediente y *«el lector veía un juicio sin saber qué no
se pudo mirar»*—. Se arregló una vez, se volvió a romper por un cambio de nombre,
y la explicación del arreglo siguió ahí diciendo que estaba resuelto.

**Forma general.** Un lector que busca un campo por su nombre y no lo encuentra
**no informa nada**: devuelve vacío, que es indistinguible de no haber nada que
mostrar. Cuando el que escribe y el que lee acuerdan el nombre de un campo sin que
nada verifique el acuerdo, el día que uno de los dos lo cambie el otro se calla.
Es [[F-07]] en otra capa —allá una carpeta llena que no se había traído, acá una
clave que no existe— y la regla es la misma: **donde un cero pueda significar
«nada que decir» o «no supe leer», hay que distinguirlos en el código, no en la
cabeza de quien lo lea después.**

**Mecanizable, y va como encargo.** Un control que compare las claves que los
puestos escriben contra las que los lectores buscan, y grite cuando un campo
declarado por un analista no tenga quien lo lea. Hoy no existe y este se encontró
de casualidad, consolidando otra cosa.

## F-10 · Se decidió esconder algo, y lo que estaba mal era cómo estaba escrito

**1 de enero de 2027.** El 4 de diciembre de 2026 la dirección entró al sitio,
vio las páginas de las alertas descartadas y las mandó sacar: *no los muestres,
a los usuarios les interesa la información final*. La orden se cumplió el mismo
día y el motivo quedó escrito en el código, con honestidad: la página de una
descartada eran unos 2.500 caracteres de motivo interno, redactado para la casa
y no para un lector. El taller, no el producto.

Veintiocho días después la dirección ordenó lo contrario: mostrar las dieciséis.

**Ninguna de las dos órdenes estuvo mal.** Las dos miraron la misma pantalla y
las dos acertaron sobre lo que tenían delante. Lo que nunca se separó son dos
preguntas distintas que se habían fundido en una sola:

1. ¿Un descarte es información pública?
2. ¿El texto que hay escrito sirve para que alguien lo lea?

El 4 de diciembre se midió la segunda y se resolvió la primera. Durante
veintiocho días la casa se condujo como si hubiera decidido que el disenso es
asunto interno, cuando lo único que había comprobado es que su prosa estaba
escrita para otro destinatario.

**Lo que costó.** Dieciséis descartes invisibles, y con ellos la única prueba
pública de que el disenso frena alertas de verdad. Desde afuera la plataforma
mostraba diez alertas en cuatro meses. Había detectado veintiséis y frenado
dieciséis, y eso —que es el activo— no se veía en ninguna parte.

**Cómo se arregló, y por qué no fue dar vuelta el interruptor.** Dar vuelta el
interruptor habría republicado exactamente lo que se rechazó. Cada descarte
lleva ahora `descarte.para_el_lector`: dos o tres oraciones en el idioma del
lector, de 212 a 380 caracteres, que dicen qué se detectó y por qué no se
anunció. El motivo interno no sale a la página ni como respaldo, y una
descartada sin texto para el lector **no llega al sitio**: `_publicable` la deja
adentro. La objeción de diciembre no se revirtió; se convirtió en una guarda.

**Forma general.** Cuando algo se baja del público porque está mal escrito, hay
que anotar cuál de las dos cosas se decidió: que no corresponde mostrarlo, o
que el texto disponible no sirve. Son decisiones de vida distinta —la primera
rige hasta que alguien la cambie, la segunda vence en cuanto se escriba el texto
bueno— y confundirlas deja una orden que se sigue obedeciendo por el motivo
equivocado. Un registro con el motivo mal puesto es peor que ninguno: el
registro correcto frena lo que hay que frenar y libera lo que hay que liberar,
y éste frenaba las dos cosas. Emparenta con [[F-09]]: allá un lector se quedó
callado porque buscaba una clave con otro nombre; acá el registro se quedó
callado sobre cuál de dos cosas se había resuelto.

**No es mecanizable, y por eso la guarda es otra.** Ningún control juzga si una
prosa sirve para un lector. Lo que sí se puede exigir es que el texto exista, y
eso es lo que quedó montado: el día que alguien descarte una alerta sin
escribirle la línea pública, la alerta se queda adentro en lugar de salir
volcando el expediente.

## F-11 · Un campo que nadie definió, y cinco analistas lo llenaron de cinco maneras

**1 de enero de 2027.** Tres alertas curadas por orden de la dirección no se
podían publicar: `publicar` se negaba porque el plazo declarado y el
vencimiento no cerraban. Antes de tocar nada se midió, y el resultado es la
lección.

De las siete alertas cuyo criterio escribe su ventana —*entre el A y el B*—, el
vencimiento coincide con el cierre de esa ventana en **siete de siete**. El
`plazo_dias` coincide con el largo de la misma ventana en **dos de siete**.

| Alerta | ventana declarada | días reales | `plazo_dias` |
|---|---|---|---|
| Brasil 9/12 | 24/12 → 6/1 | 14 | 14 |
| Belice 11/12 | 23/12 → 12/1 | 21 | 21 |
| Colombia 11/12 | 23/12 → 1/1 | 10 | 20 |
| Paraguay 12/12 | 23/12 → 6/1 | 15 | 21 |
| Panamá 24/12 | 31/12 → 15/1 | 16 | 15 |
| Cuba 29/12 | 31/12 → 19/1 | 20 | 21 |
| Venezuela 29/12 | 29/12 → 19/1 | 22 | 21 |

**No son errores de los analistas.** `plazo_dias` nunca tuvo definición en la
casa: unos contaban desde el nacimiento de la alerta, otros desde el primer día
de su propia ventana, unos incluyendo las dos puntas y otros no. La prueba más
limpia está en Panamá del 24/12, donde los dos puestos escribieron el **mismo
vencimiento** para la **misma ventana** y uno puso 16 días y el otro 15.

**Y la compuerta pasaba o frenaba por azar.** A falta de origen declarado,
`publicar` contaba desde el día en que el panel quedó asentado, que es una fecha
de trámite que el lector no ve. Panamá se publicó el 31/12 porque ese día
coincidió con el primero de su ventana. Las otras tres se frenaron por no tener
esa suerte. Un control que acierta por coincidencia no es un control.

**Había además un defecto más chico y más tonto debajo.** Las dos puertas de
consolidación hacen lo mismo y sólo una escribía el campo que dice desde cuándo
se cuenta: `panel` sí, `elegir` no. Las cuatro alertas del 30 y 31 de diciembre
salieron por `elegir`, así que ninguna lo traía.

**Cómo se resolvió.** `plazo_dias` dejó de ser una afirmación y pasó a ser una
cuenta: donde el criterio escribe su ventana, el plazo es el largo de esa
ventana contando las dos puntas, que es lo único que un lector puede verificar
—cuenta los días entre las dos fechas del enunciado y le tienen que dar—. Así no
puede contradecir al vencimiento, porque los dos salen del mismo lugar. **El
vencimiento no se tocó en ninguna de las siete:** ése sí es el juicio, lo
escribió el analista con el criterio y se fija al nacer.

**Forma general.** Un campo con dos o más escritores y ninguna definición escrita
**no mide nada**, y lo peor es que parece que mide: se muestra al lector, se
compara en un control y se cita en una discusión. La señal de alarma es barata de
buscar y estaba a la vista desde el 24 de diciembre: dos analistas ciegos
llenando el mismo campo con números distintos sobre los mismos hechos. Emparenta
con [[F-09]] —allá dos partes del sistema no compartían el nombre de una clave,
acá no compartían el significado de un número— y la salida es la misma:
**derivarlo de algo que el lector pueda verificar, en vez de pedirle a cada
escritor que lo afirme.**

**Mecanizable, y va como encargo.** Que el puesto del panel declare la apertura
de su ventana como campo, y no sólo adentro de la prosa. Hoy hay que leerla del
criterio con una expresión regular, que funciona desde el 9/12/2026 —cuando la
casa empezó a escribir la ventana así— y calla en las catorce alertas
anteriores.
