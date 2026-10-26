# Por qué no hay alertas en la mayoría de los Estados ni en las fronteras

**Para la dirección · 26 de octubre de 2026**
**Medido con la regla exacta del detector, corrida hacia atrás sobre 436 días.**

---

## La respuesta corta

**El detector no está ciego, y la premisa de la pregunta no se sostiene.** De los
33 Estados, **28 señalarían con regularidad**. Lo que falla no es detectar: es
**convertir lo detectado en alertas**.

Pero hay cinco Estados y dos fronteras que **no pueden señalar nunca**, y eso sí
hay que resolverlo o declararlo antes de salir de la beta.

---

## 1 · Lo que el detector haría si el mundo se repitiera

El registro vivo tiene 37 días, que es poco para juzgar un sistema que busca
rarezas. Corriendo la regla completa —piso, múltiplo, z robusto, Poisson con
mediana cero y la persistencia de dos corridas— sobre los 436 días de serie:

| Estado | Señales por año | | Estado | Señales por año |
|---|---|---|---|---|
| Cuba | 60,3 | | México | 21,8 |
| Colombia | 41,9 | | Ecuador | 15,9 |
| Venezuela | 32,6 | | Haití | 15,1 |
| **Argentina** | **12,6** | | Brasil | 12,6 |

**En total, unas 302 señales por año: seis por semana.**

Argentina lleva 37 días muda y señalaría doce veces al año. Guatemala cinco,
Costa Rica cuatro. **Ver doce Estados distintos en 37 días es exactamente lo
esperable** con esas frecuencias; no es una falla.

---

## 2 · Los que SÍ están mudos por construcción

| Qué | Cuántos | Cuáles | Por qué |
|---|---|---|---|
| Estados | **5** | GUY, BHS, ATG, KNA, LCA | piso regional y persistencia |
| Fronteras | **2** | Esequibo, Haití–R. Dominicana | prueba de reparto |

**Bahamas** no llega al piso de ninguna señal: su máximo histórico de violencia
es **0** contra un piso de 8. No es que no cruce: no tiene con qué.

**Guyana** cruzó **22 días** y nunca dos seguidos: la persistencia lo descarta
entero.

**Esequibo y Haití–República Dominicana** cruzan —82 y 52 veces— pero **nunca
pasan la prueba de reparto**: un país aporta siempre más de tres cuartos del
total. La prueba existe para que un país no se disfrace de zona, y en una
frontera asimétrica eso es permanente.

En las diez zonas, la prueba de reparto descarta **el 90 %** de lo que sobrevive
a la persistencia: de 312 cruces quedan 30, unos 25 al año.

---

## 3 · Los arreglos candidatos, probados contra el criterio de aceptación

Fijado **antes** de medir, como manda la casa desde el 26/10: todo candidato se
corre hacia atrás y debe conservar Cuba 19–25/9 y Colombia 14–15/10.

| Candidato | Señales/año | Estados mudos | ¿Pasa el criterio? |
|---|---|---|---|
| Hoy | 302 | 5 | — |
| Persistencia flexible (dos cruces en cuatro días) | 397 (+95) | 4 | **sí** |
| Piso propio de cada Estado (cuantil 90, nunca más alto que el regional) | 337 (+35) | 4 | **sí** |
| Los dos juntos | 455 (+153) | 4 | **sí** |

**Los tres pasan el criterio y los tres fracasan en lo que importa.** Rescatan
un solo Estado —Antigua— y dejan mudos a Guyana, Bahamas, San Cristóbal y Santa
Lucía igual. Guyana no se salva ni con la persistencia flexible: sus cruces
están separados por más de cuatro días.

**Y el costo es peor que el beneficio.** Subir a 455 señales por año es nueve
por semana, cuando la casa tiene un tope de cinco alertas nuevas semanales y en
la práctica abrió diez en dos meses. **Más sensibilidad no da más alertas: da
más señales que nadie procesa.**

Por eso la Oficina **no propone aplicar ninguno de los tres**.

---

## 4 · Dónde está el cuello de botella de verdad

| | |
|---|---|
| Señales registradas | **27** en 22 días |
| Alertas abiertas | **10** |
| Conversión | **37 %** |
| De esas diez: publicadas | 3 |
| descartadas | 5 |

**Seis pares de Estado y eje señalaron y nunca tuvieron alerta:** Venezuela
(entorno informativo), El Salvador (seguridad), Jamaica, República Dominicana,
Panamá y Chile.

El detector entrega seis señales por semana. La casa convierte una de cada tres,
y de las que convierte descarta la mitad. **El límite no es el instrumento: es
cuánto juicio puede producir la Oficina por semana**, que es lo que la doctrina
quiso que fuera — se automatiza el proceso, nunca el juicio.

---

## 5 · Lo que la Oficina recomienda para salir de la beta

**No tocar la sensibilidad del detector.** Está medida y alcanza.

**Declarar la cobertura, que es doctrina y además es la verdad.** La plataforma
dice «los 33 Estados, todos los días». Medido: **cinco Estados y dos fronteras
no pueden producir una señal**. Decirlo en la página de método —con el motivo de
cada uno— es la regla 4 de la casa aplicada a la plataforma y no sólo a las
alertas. Una beta que sale sin declarar eso sale con un vacío sin declarar.

**Resolver los dos casos que sí tienen arreglo propio:**

- **Guyana** cruza 22 veces y la persistencia se la come entera. Merece una
  medición propia antes de proponer nada: puede ser que su serie tenga huecos de
  recolección y no episodios aislados.
- **Las dos fronteras asimétricas.** La prueba de reparto podría medirse sobre
  **el aporte al desvío** y no sobre el nivel: en una frontera donde un país es
  diez veces más grande, lo que importa no es quién aporta más volumen sino
  quién aporta el movimiento. Es un cambio de doctrina y va con disenso.

**Y lo que de verdad mueve la aguja: aumentar la conversión.** Seis países
señalaron sin que nadie abriera una alerta. Ahí hay seis alertas posibles con el
instrumento que ya existe y sin tocar una línea de código.

---

## Cómo se midió

- `herramientas/medir_cobertura.py` — la regla completa, Estado por Estado,
  sobre toda la serie. Clasifica cada mudo por su causa.
- `herramientas/probar_candidatos.py` — cada arreglo candidato contra el
  criterio de aceptación, fijado antes de medir.

Ninguno escribe nada ni toca el detector.
