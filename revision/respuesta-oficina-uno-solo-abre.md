# Respuesta de la Oficina al dictamen «uno solo abre»

**16 de noviembre de 2026 · va al lado del dictamen, no adentro**
Dictamen: `revision/dictamen-uno-solo-abre.md` · veredicto **RECHAZAR SALVO QUE**

---

## La Oficina retira su propuesta

**No se responde pidiendo las seis condiciones: se retira.** El dictamen no
encontró un defecto de implementación sino uno de **fundamento**: la razón por
la que la casa adoptó esta familia el 1/10/2026 fue que *«mide con
infraestructura propia, distinta de la de IODA y de la de OONI, así que
corrobora de verdad y no por parentesco»*. Eso es cierto de la **caída**. No es
cierto de la **causa**: la causa la lee Cloudflare de información ya publicada.
La independencia que justificó la adopción **no se traslada** al campo con que
la Oficina quería disparar, y sin esa independencia el cambio pone el primer
hecho duro del eje informativo en una lectura de prensa de un tercero.

Y hay algo peor que la Oficina no había visto: **la única verificación que la
casa hizo de ese campo queda contradicha por su propia medición.** El comentario
del 1/10 en `radar.py` afirma que leer `eventType` como causa «daba cero cortes
deliberados en una serie donde los hay». El registro de hoy tiene **cero en 29**.
No había ninguno. Eso no estaba declarado en ninguna parte.

---

## Objeción por objeción, como manda la regla 14

Las cinco afirmaciones que sostienen el dictamen **se verificaron en el
depósito** antes de responder, porque un dictamen tampoco se toma de palabra.

| N.º | Objeción del décimo hombre | Verificado | Respuesta de la Oficina |
|---|---|---|---|
| 1 | La atribución de causa no es medición propia de Cloudflare, sino lectura de lo ya publicado; `outageCause` es `string` sin enumeración | **sí** | **Se concede, y es la que decide.** Funda el retiro |
| 2 | `alcance` llega nulo en todas las anotaciones, y el colector escribe fila por Estado sin escala: una anotación provincial abriría alerta nacional | **sí — 0 de 29 con alcance** | **Se concede.** Reintroduce el defecto que la prueba de reparto del 1/10 vino a sacar |
| 3 | No existe orden de retractación: `alerta.py` tiene `descartar` sólo antes de publicar y `vencer`, que entra al marcador | **sí — cero coincidencias de «retractar»** | **Se concede.** Un disparador que la fuente puede revisar exige una salida que la casa no tiene |
| 4 | `DELIBERADO` empareja por subcadena con `any(x in causa …)` sobre un campo sin enumeración: un valor nuevo con «GOVERNMENT» abre, y un cambio de nombre no abre nunca, los dos en silencio | **sí — línea 51 y 148** | **Se concede, y se separa:** es un defecto **de hoy**, no del cambio propuesto. Entra como corrección propia |
| 5 | El colector descarta `linkedUrl`, el enlace a la nota en que la fuente basa la atribución: un hecho duro sin enlace a su origen no es trazable | **sí — cero menciones en `radar.py`** | **Se concede.** Entra como corrección propia, sirva o no para disparar |
| 6 | Con cero eventos en ventana, el criterio de aceptación del 26/10 **se aprueba vacío** | **sí** | **Se concede.** La Oficina lo corrió y lo informó como «pasa»; pasar sin casos no es pasar. **Queda como lección: un criterio que no tiene con qué fallar no acredita nada** |
| 7 | La dicotomía de la ventana no estaba declarada: lectura del día → con atraso editorial no dispara nunca; ventana de siete días → un solo hecho ajeno puede llenar el tope de cinco alertas | **no medido** | **Se concede como vacío.** El atraso de aparición de las anotaciones **no existe en el depósito** y era la medición decisiva |

**No se impugna nada del dictamen.** Las siete objeciones se conceden.

---

## Lo que la Oficina toma, y lo que pide

**Entra como corrección propia, sin esperar nada:** guardar `outageType`,
`scope`, `asns` y **`linkedUrl`** en el expediente. Es puro agregado — ningún
programa los lee todavía, así que no cambia qué dispara—, y hoy el colector
tira el enlace a su propia fuente, que es lo que haría trazable cualquier cosa
que se construya mañana sobre este campo.

**NO entra sola la lista cerrada de causas, y es a propósito.** Emparejar por
subcadena está mal, pero **cambiar a una lista cerrada cambia qué podría
disparar** —un valor nuevo que hoy contendría «GOVERNMENT» dejaría de abrir—, y
la regla de la casa es que un error descubierto no se corrige de oficio: va con
corrección probada y visto bueno. No hay urgencia, porque el campo lleva **0 de
29**: no tiene efecto hoy. Queda propuesto.

**Se adopta la alternativa de fondo del dictamen, y es mejor que la propuesta.**
La puerta que la Oficina quería abrir **ya está abierta y es primaria**: la
familia `oficial` abre con **una** publicación y madura el **6/12/2026**. En el
único precedente regional —Panamá, Bocas del Toro, junio de 2025— el apagón lo
anunció **el propio regulador, antes de empezar**. Verificado: **no hay un solo
regulador de telecomunicaciones en el padrón del vigía**. Sumar los de los 33
Estados da el mismo hecho duro con fuente primaria, enlace citable y sin
depender del juicio editorial de nadie.

**Eso es lo único que la Oficina pide autorizar**, porque incorporar al padrón
es acto humano: que el motor de automejora proponga los reguladores de
telecomunicaciones de los 33 Estados, en rama aparte y con modelo gratuito, para
que la dirección califique e incorpore.

---

## Lo que queda abierto y hay que medir antes de volver sobre el tema

- **El atraso de aparición** de las anotaciones de Cloudflare. Sin eso no se
  puede elegir la ventana, y sin ventana no hay regla.
- **29 contra 30.** El registro trae 29 anotaciones y la medición del 5/11 dijo
  30. No se verificó cuál salió por el extremo viejo de la ventana.
- **Qué pierde la casa si el cambio no se hace.** El dictamen lo declara como
  vacío propio, y la Oficina tampoco lo cuantificó.
