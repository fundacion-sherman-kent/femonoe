# La familia `redes` no puede madurar el 19 de noviembre

**Para la dirección · 25 de octubre de 2026**
**Medido con la regla exacta del detector, sobre los 30 días que cierran el 26/10.**

---

## Lo que se encontró

`redes` cruza **274 veces en treinta días**. Todas las familias maduras juntas
—GDELT, OONI, IODA y Cloudflare— cruzan **27**. Diez a uno.

| Familia | Series | Cruces en 30 días | Por día |
|---|---|---|---|
| **redes** | 4 | **274** | 9,1 |
| ooni | 3 | 14 | 0,5 |
| hechos_gdelt | 2 | 12 | 0,4 |
| ioda | 1 | 1 | 0,0 |
| cloudflare | 2 | 0 | 0,0 |

Hoy eso no hace daño, porque `redes` entra marcada «en puesta en marcha» y no
corrobora. **El 19 de noviembre madura.** A partir de ahí cuenta como segunda
fuente, y con esa frecuencia **casi cualquier señal va a tener «dos familias»**:
el rótulo de fuente única deja de significar algo, y es la defensa central del
método.

---

## Por qué cruza tanto: son dos defectos, no uno

### Primero · la rampa de arranque, que es brutal

El total regional diario de `redes_seguridad`:

| Fecha | Total del día |
|---|---|
| 10 de septiembre | 0 |
| 20 de septiembre | 3 |
| 30 de septiembre | 0 |
| 10 de octubre | 12 |
| 17 de octubre | **386** |
| 24 de octubre | **578** |

**La serie pasó de cero a casi seiscientos en dos semanas.** Eso no es un cambio
en América Latina: es el colector creciendo — más fuentes, y la corrección del
24/9 que había estado descartando en silencio la mayoría de los canales.

De modo que la línea de base de la familia está contaminada por su propio
crecimiento: **la mediana de los 28 días previos sigue en cero para 25 de los 33
Estados**, mientras el nivel de hoy es de decenas.

**Consecuencia para la fecha:** los sesenta días de maduración se cuentan desde
el 20 de septiembre, cuando la familia empezó a recolectar. Pero lo que la regla
quiere asegurar no es que haya pasado el tiempo, sino que **exista línea de
base**, y la línea de base no empezó a existir el 20 de septiembre. Contar desde
ahí mide la cosa equivocada.

### Segundo · la rama de Poisson es el modelo equivocado

La regla del detector tiene dos caminos. Con mediana mayor que cero exige
múltiplo **y** z robusto, que son pruebas exigentes. Con **mediana cero** no
puede usar ninguna de las dos y cae en una cola de Poisson contra la media.

**El 85 % de los cruces de `redes` salen por esa rama.** Y Poisson supone que la
varianza es igual a la media. Medido:

| Serie | Media | Varianza | Dispersión |
|---|---|---|---|
| `redes_seguridad` | 2,54 | 81,97 | **32** |
| `redes_gobernabilidad` | 1,55 | 37,85 | **25** |
| `eventos_violencia` | 6,63 | 146,33 | **22** |

Poisson supone dispersión **1**. Estas series están entre veintidós y treinta y
dos veces más dispersas: son conteos **agrupados** —los hechos vienen en
racimos, no de a uno al azar—. Aplicarles Poisson declara p≈0 para un racimo
perfectamente normal.

**Esto no es sólo de `redes`.** `eventos_violencia`, que es de una familia
madura, tiene dispersión 22. La rama le pega menos porque su mediana rara vez es
cero, pero el modelo está mal para todas.

### Cuánto pesa cada defecto, por separado

Si la rama de Poisson no existiera:

| | Cruces hoy | Sin la rama de Poisson | Se irían |
|---|---|---|---|
| `redes` | 274 | 42 | **232** |
| Familias maduras | 27 | 21 | 6 |

---

## Lo que la Oficina recomienda, y la dirección decide

**1 · `redes` no madura el 19 de noviembre.** La fecha se cuenta desde que la
familia tiene línea de base, no desde que empezó a recolectar. Hoy no la tiene:
su volumen todavía está creciendo. Se propone **medir la estabilidad del volumen
y recién entonces empezar a contar los sesenta días** — es medible y el propio
robot puede informarlo.

**2 · La rama de mediana cero necesita otra prueba.** Tres caminos posibles, de
menor a mayor trabajo:

- **No cruzar nunca con mediana cero mientras la familia esté en puesta en
  marcha.** Es una línea de código y quita 232 de los 274 cruces de `redes` sin
  tocar a las maduras.
- **Subir el piso** de las series de `redes` para que un racimo chico no cruce.
  Barato, pero es poner un número a dedo.
- **Cambiar Poisson por una cola binomial negativa**, que es el modelo que
  corresponde a un conteo agrupado. Es lo correcto y es el más trabajo; **afecta
  a todas las familias**, así que no se toca sin disenso.

La Oficina recomienda el **primero ahora** —es conservador, reversible y no
cambia cómo se juzga a ninguna familia madura— y el **tercero** como trabajo de
doctrina, con el décimo hombre, antes de que `redes` madure.

**3 · Lo que NO se propone.** Apagar `redes`. La familia aporta evidencia y es
la única que la casa recolecta por su cuenta; el problema es cuándo se le
permite **corroborar**, no que exista.

---

## Cómo se midió

`herramientas/medir_familias.py` replica la regla del detector exactamente
—ventana de 28 días, persistencia de dos corridas, Poisson con p < 0,001— y no
escribe nada. Se corre con `python herramientas/medir_familias.py`.
