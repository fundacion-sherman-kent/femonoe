# Corrección del criterio de la alerta de Cuba · para autorizar

**Alerta:** `2026-09-25-CUB-I` — publicada el 27/9/2026, vence el 18/10, se
resuelve el 19/10.

**Qué se propone:** cambiar **una palabra** del criterio de resolución. Nada más.

**Por qué ahora y no el 19:** porque corregir un criterio *después* de ver el
resultado no vale, y el 19 ya vamos a tener el dato. Hoy todavía no está
resuelto, así que la corrección es honesta.

---

## 1 · El defecto

El criterio, tal como se publicó, dice esto:

> Se cierra **NO OCURRIDA** —es decir, el episodio terminó— si alguna ventana
> arroja una tasa menor que 2 % con un mínimo de 700 mediciones en la ventana.
> Se cierra **ACERTADA** —el episodio se sostuvo— si ninguna ventana lo logra.

**Mezcla dos vocabularios en la misma oración.** «No ocurrida» habla del *hecho*:
dice si pasó o no pasó. «Acertada» habla del *puntaje*: dice si la Fundación tuvo
razón. No son lo mismo, y poner una al lado de la otra como si fueran simétricas
es el error.

**Y acá se ve por qué importa.** El juicio de esta alerta es «posibilidades
parejas», o sea 40-60 %. Llamar «acertado» a un resultado cuando se anunció que
era una moneda al aire **no significa nada**. El puntaje de esta alerta no lo
decide una palabra en el criterio: lo decide el Brier, que compara el 50 %
anunciado con lo que efectivamente pasó.

**Es el mismo defecto que nos mordió con Perú el 9 de octubre**, y por el mismo
motivo: el criterio se escribió con un vocabulario y la banda quedó en otro, y
nadie volvió a leer el criterio completo. Ahí los rótulos estaban directamente
invertidos. Acá el paréntesis —«el episodio se sostuvo»— salva el sentido, así
que **nadie va a resolver mal**. Lo que no salva es la confusión de un lector.

---

## 2 · La corrección, palabra por palabra

**Lo único que cambia:**

| | |
|---|---|
| Dice | Se cierra **ACERTADA** —el episodio se sostuvo— si ninguna ventana lo logra |
| Diría | Se cierra **OCURRIÓ** —el episodio se sostuvo— si ninguna ventana lo logra |

Y por simetría, para que las dos ramas hablen igual:

| | |
|---|---|
| Dice | Se cierra **NO OCURRIDA** —es decir, el episodio terminó— |
| Diría | Se cierra **NO OCURRIÓ** —es decir, el episodio terminó— |

**Nada más.** No cambian los umbrales —2 % y 700 mediciones—, ni las fechas, ni
los parámetros de la consulta a OONI, ni la regla de no resoluble, ni el hecho
anunciado, ni la banda, ni la confianza, ni el plazo.

---

## 3 · La prueba de que no cambia ningún resultado

Es la parte que importa de una corrección sobre algo publicado: **hay que poder
demostrar que no mueve el resultado.**

Las dos redacciones mandan lo mismo: *si alguna ventana de siete días baja del
2 % con 700 mediciones, el episodio terminó; si ninguna lo logra, se sostuvo.*
La condición es idéntica carácter por carácter. Lo único que cambia es **cómo se
llama** cada una de las dos salidas.

Medido sobre la serie al 14/10/2026, las siete ventanas completas del período:

| Ventana | Tasa | ¿Baja de 2 % con 700 mediciones? |
|---|---|---|
| 28/9 – 5/10 | 19,62 % | no |
| 29/9 – 7/10 | 23,51 % | no |
| 30/9 – 8/10 | 23,11 % | no |
| 2/10 – 9/10 | 22,57 % | no |
| 3/10 – 10/10 | 20,65 % | no |
| 4/10 – 11/10 | 19,50 % | no |
| 5/10 – 12/10 | 18,58 % | no |

Con la redacción vieja: ninguna lo logra → «ACERTADA». Con la nueva: ninguna lo
logra → «OCURRIÓ». **Es la misma rama, con el nombre correcto.** El resultado que
se asiente el 19 será el mismo con una redacción o con la otra.

---

## 4 · Lo que esto no arregla, y conviene decirlo

**El puntaje de esta alerta va a ser malo, y no por el criterio.** Si el episodio
se sostiene, el Brier de esta entrada es **0,25** — exactamente el de tirar una
moneda. Es lo que se gana una banda de «posibilidades parejas», y el propio
tablero advierte que esa banda «suele indicar análisis flojo». La corrección de
la palabra no lo mejora ni pretende mejorarlo.

**Lo que sí mejora, y es un efecto colateral bueno:** Perú cerró como *no
ocurrida* y Cuba cerraría como *ocurrida*. Con una de cada lado, **la comparación
del marcador contra la frecuencia base se vuelve posible por primera vez** — hoy
el tablero dice, con razón, que todavía no puede compararse.

**Y un riesgo que sigue abierto:** el criterio pide 14 días de 21 con al menos
cincuenta mediciones. Al 14/10 hay **13 días cargados** y faltan seis por venir.
Debería alcanzar, pero si no alcanza la alerta cierra **sin evidencia
suficiente** y queda fuera del puntaje. Eso no se puede forzar y no se va a
forzar.

---

## 5 · Qué hace falta decidir

**Una sola cosa: si se autoriza el cambio de esa palabra en un documento ya
publicado.**

- **Si se autoriza:** la Oficina lo aplica, declara la corrección dentro del
  propio expediente —con fecha y motivo, como se hizo con el umbral I-1 el 5/10—
  y el 19 resuelve contra el criterio corregido.
- **Si no se autoriza:** la alerta se resuelve igual el 19, con el mismo
  resultado, porque el paréntesis salva el sentido. Queda la palabra rara en el
  registro público y la lección anotada para los criterios que vengan.

**La Oficina recomienda autorizarlo**, por una razón que no es de prolijidad: es
la segunda vez que aparece el mismo defecto en un mes, y la primera vez estuvo a
punto de publicar un acierto como un error. Dejarlo pasar dos veces lo vuelve
costumbre.
