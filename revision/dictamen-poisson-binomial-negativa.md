# Dictamen del décimo hombre · la cola binomial negativa en la rama de mediana cero

**Departamento de disenso · Fundación Sherman Kent**
**25 de octubre de 2026**

**Objeto.** La Oficina propone reemplazar, en la rama de mediana cero del
detector de FEMÓNOE, la cola de Poisson por una cola binomial negativa
(`revision/la-familia-redes-antes-del-19-de-noviembre.md`, punto 2, tercer
camino). Este dictamen sostiene la posición contraria y la construye completa.

**Marco declarado.** Departamento de disenso institucional —*ipcha mistabra*,
«lo contrario es lo probable»—, según la oficina de abogado del diablo creada en
AMAN tras el fallo de advertencia de 1973. Técnica: décimo hombre
(`doctrina/tecnicas/decimo-hombre.md`), con auditoría de la lista de hipótesis
al modo del análisis de hipótesis en competencia. El décimo hombre no habla por
la Fundación: consigna una posición y la Oficina le responde objeción por
objeción.

**Fecha de corte.** 25 de octubre de 2026. Series del depósito al 24 de octubre
de 2026. Registro de señales de `senales/` del 19 de septiembre al 25 de octubre
de 2026. Registro de alertas completo a la fecha, nueve piezas. Estado del arte
en estimación del parámetro de dispersión verificado el 25 de octubre de 2026
con una sola búsqueda, sin revisión sistemática: se declara como tal más abajo.

**Lo que este dictamen NO impugna.** El paliativo ya aplicado —que una familia
en puesta en marcha no cruce por la rama de mediana cero— no es objeto de este
dictamen. Se considera correcto y conservador.

---

## 1 · Antecedente de la casa

Se consultaron `fuentes/lecciones.md`, el registro de cambios de `umbrales.json`
y los ocho dictámenes del registro de alertas. **Cinco lecciones alcanzan a este
caso y se nombran.**

| Lección | Qué dice | Cómo alcanza a esta propuesta |
|---|---|---|
| **L-06** | El filtro por palabra clave no es un censo: un porcentaje calculado sobre una muestra sesgada es una cifra falsa con apariencia de precisión | El índice de dispersión que la propuesta invoca está calculado sobre el agregado de los 33 Estados. El detector evalúa Estado por Estado. **No es la dispersión que la rama enfrenta** (§3) |
| **L-04** | Una escala cuyo mejor estado es inalcanzable no mide: decide. Antes de aplicar una escala nueva hay que escribir qué evidencia concreta cae en cada casilla | Aplicada la verificación previa que L-04 exige, la casilla «cruza» de la cola binomial negativa resulta casi inalcanzable: el máximo anual de Colombia no la alcanza (§5) |
| **L-05** | La columna que falta decide cómo se lee el cuadro; los datos ya estaban en el expediente y nadie los había sumado | El cuadro de la Oficina tiene columna de «cruces» y no tiene columna de **qué hizo la casa con esos cruces**. Agregada esa columna, el cuadro se invierte (§6). El dato estaba en `senales/` desde el primer día |
| **L-03** | Escrutinio asimétrico: la hostilidad se aplicó sólo del lado que la dirección esperaba. Cuando el resultado le da la razón al comitente, hay que dudar más | La hostilidad se aplicó a la rama que producía el recuento incómodo y no a la medición propia que lo explicaba. El hallazgo «el modelo está mal» confirmaba la dirección ya buscada |
| **L-02** | Suponer que el instrumento observado es el único disponible; supuesto no declarado | La propuesta enumera tres remedios y trata la lista como completa. Hay un cuarto, y la hipótesis que lo sostiene nunca estuvo en la lista (§4 y §8) |

**Y una regularidad contable del propio registro.** `umbrales.json` acumula
**once correcciones declaradas** entre la versión 0.2 y la 1.2, más dos notas de
definición. Movieron pisos, definiciones de hecho duro, reglas de línea de base,
el papel de una familia y la lista de fuentes. **Ninguna cambió el modelo de
probabilidad.** Los dos casos que la casa documenta con más detalle —I-1, el
corte de internet que exigía tres parpadeos y pasó a exigir una crítica
sostenida; y `ooni_definicion`, que reemplazó recuento y tasa por un panel fijo
de dominios— son los dos más parecidos a este, y en los dos el remedio fue
**comparar lo comparable**, no cambiar de distribución.

---

## 2 · La concepción impugnada

> **La rama de mediana cero es una prueba estadística; por lo tanto su defecto
> es de especificación del modelo y su remedio es un modelo mejor.**

Nadie la escribió porque parece obvia. Está, sin embargo, en el lenguaje mismo
de la propuesta: «Poisson supone varianza igual a la media», «es el modelo que
corresponde a un conteo agrupado», «es lo correcto». El razonamiento tiene la
forma de una corrección de especificación, y esa forma presupone que lo que la
rama hace es contrastar una hipótesis nula.

**Origen.** La concepción no se verificó: se heredó del vocabulario. El valor se
llama `p_poisson`, se compara contra `poisson_p: 0.001` y el umbral tiene la
forma de un nivel de significación. Una vez que un número se llama *p* y se
compara contra 0,001, discutirlo se vuelve automáticamente una discusión sobre
qué distribución lo genera.

**La propia casa ya la había negado, por escrito y en un producto publicado.**
En la alerta `2026-10-15-COL-G`, el puesto de indicadores escribió sobre este
mismo cálculo: «se reprodujo el cálculo y da 1,11 por 10 a la menos 16 el 14 de
octubre y 5,22 por 10 a la menos 10 el 15. **Ese número no debe leerse como una
probabilidad.**» Y acto seguido lo sustituyó por un enunciado empírico sin
modelo: «11 o más ocurre en el 2,7 % de las jornadas y 23 es el máximo del año».

De modo que la concepción impugnada **ya está refutada en el expediente de la
casa**, y la propuesta de la Oficina se escribió sin recoger esa refutación.

### Asumida falsa

La rama de mediana cero no es una prueba. Es un **dispositivo de selección con
piso**: decide qué día-Estado le llega a una persona. Si no es una prueba, «el
modelo está mal» no es un defecto de la rama: es un error de categoría sobre lo
que la rama hace. Y el remedio correcto para un dispositivo de selección que
selecciona demasiado no es una verosimilitud mejor —es un piso mejor, una línea
de base mejor y una regla de corroboración mejor. Las tres existen ya en el
detector, y ninguna de las tres es un modelo.

---

## 3 · La premisa de la propuesta es, en su mayor parte, un artefacto

La propuesta descansa en tres cifras: dispersión 32 en `redes_seguridad`, 25 en
`redes_gobernabilidad` y 22 en `eventos_violencia`, contra el 1 que Poisson
supone.

**Medición propia · con qué y sobre qué.** No se dispuso de intérprete en esta
corrida: las cifras que siguen se obtuvieron por lectura directa de
`datos/series/*.csv` y aritmética sobre los valores transcritos, no corriendo
`herramientas/medir_familias.py`. Ventanas: `eventos_violencia` del 11 al 24 de
octubre de 2026 (14 días × 33 Estados = 462 día-Estado); `redes_seguridad` del
18 al 24 de octubre de 2026 (7 días × 33 Estados = 231 día-Estado), que es el
tramo estable completo disponible. Varianza muestral, divisor n−1.

### 3.1 · La cifra de la Oficina está calculada sobre el agregado de los 33 Estados

Agregando los 462 día-Estado de `eventos_violencia` en una sola serie, este
puesto obtiene **media 7,07 · varianza 144,48 · índice de dispersión 20,44**.
La Oficina informa **media 6,63 · varianza 146,33 · dispersión 22** sobre 60
días. Misma magnitud en las tres cifras.

Esa coincidencia identifica el procedimiento: **la cifra está calculada sobre el
agregado de los 33 Estados.** Y el detector no evalúa nunca el agregado: evalúa
la serie de cada Estado contra su propia línea de base de 28 días.

### 3.2 · Descompuesta, dos terceras partes de esa dispersión son heterogeneidad entre Estados

| Componente de la varianza agregada de `eventos_violencia` | Valor | Parte |
|---|---|---|
| Media de las varianzas dentro de cada Estado | 54,94 | 37 % |
| Varianza de las medias entre Estados | 93,15 | 63 % |
| Suma (contra 144,48 medido en agregado) | 148,09 | — |

México promedia 47,6 hechos por día y Bahamas, Dominica, San Cristóbal y
Paraguay promedian cero. Agregar 33 Estados de niveles tan distintos infla la
varianza aunque cada Estado fuera Poisson exacto. **El 63 % del exceso que la
propuesta atribuye al agrupamiento de los conteos es el padrón de la región.**

### 3.3 · Medida Estado por Estado, la dispersión es otra cosa

**`eventos_violencia`, 11–24/10, por Estado.** Mediana del índice de dispersión:
**4,27** (29 Estados con estimación definida). Mínimo 0,90 (Trinidad y Tobago,
**por debajo de 1**, más apretada que Poisson). Máximo 30,31 (Venezuela) y
15,87 (Haití). Cuatro Estados —Bahamas, Dominica, San Cristóbal y Paraguay—
tienen catorce ceros y **no admiten estimación alguna**.

**`redes_seguridad`, 18–24/10, por Estado.** Mediana del índice de dispersión:
**1,50**. Agregando los mismos 231 día-Estado en una sola serie: **19,3**.

Esa última línea es el resultado central de este apartado y conviene leerla
despacio. **Sobre un tramo sin tendencia, el solo hecho de agregar los 33
Estados lleva la dispersión de 1,50 a 19,3.** La cifra 32 de la propuesta se
descompone, entonces, en dos artefactos acumulados —la agregación y el cruce del
escalón del colector— y no en una propiedad de los conteos.

**Y seis Estados están por debajo de 1 en ese mismo tramo:** Venezuela 0,33,
Surinam 0,67, Santa Lucía 0,71, Guatemala 0,76, Trinidad y Tobago 0,76 y Guyana
0,78. En esos seis, la varianza muestral es **menor** que la media: el estimador
de momentos del parámetro de dispersión de la binomial negativa es negativo, es
decir inadmisible. **En 6 de los 33 Estados el modelo propuesto no tiene
estimación posible sobre el tramo donde mejor debería portarse.**

### 3.4 · Lo que se concede

Medida Estado por Estado, la dispersión de las series de GDELT **sí** excede 1:
mediana 4,27 en `eventos_violencia` según esta medición, y 6,0 en
`eventos_protesta` de Colombia sobre 365 días según el puesto de indicadores de
la alerta `2026-10-15-COL-G`. Dos mediciones independientes, mismo orden.

**Poisson está mal especificada para las series maduras, y la magnitud correcta
es 4 a 6, no 22 a 32.** Esta concesión es la razón por la cual la recomendación
de este dictamen no es «no cambiar nada».

Para `redes`, en cambio, la premisa **no sobrevive**: 1,50 de mediana por Estado
sobre el tramo estable. Y `redes` es el 85 % del problema que la propuesta
invoca.

---

## 4 · Auditoría de la lista de hipótesis

La propuesta plantea dos explicaciones y las trata como exhaustivas:
*arranque* —rampa que se corrige sola— e *intrínseco* —conteo agrupado que
siempre parecerá anómalo—. El fracaso más grave no es elegir mal entre las
hipótesis: es que la correcta nunca esté en la lista.

| | Hipótesis | ¿Estaba? | Qué dice la evidencia |
|---|---|---|---|
| H1 | Arranque: rampa de volumen que contamina su propia base | Sí | Parcial. No es rampa: es escalón (H3) |
| H2 | Intrínseco: conteos agrupados, Poisson mal especificada | Sí | Cierta en magnitud 4–6, no 22–32 (§3.4) |
| **H3** | **El colector cambió de escala en un día, no gradualmente** | **No** | **Confirmada** (§4.1) |
| **H4** | **La rama no es una prueba y no necesita modelo** | **No** | Sostenida por el propio expediente de la casa (§2) |
| **H5** | **El defecto está en el piso, no en la cola** | Mencionado y descartado por «poner un número a dedo» | **Confirmada** (§4.2) |

La distinción entre H1 y H3 no es cosmética. Una rampa se corrige sola a medida
que la base se llena, y eso es lo que la propuesta espera. **Un escalón no se
corrige solo: envenena la base durante exactamente 28 días y después se limpia
de golpe.** Y mientras dura, ningún modelo de cola ajustado sobre esa base
significa nada, porque la base y el día evaluado pertenecen a dos instrumentos
distintos.

### 4.1 · H3 · El escalón, medido

Total regional diario de `redes_seguridad`:

| Fecha | 10/10 | 11/10 | 12/10 | 13/10 | 14/10 | 15/10 | 16/10 | **17/10** | 24/10 |
|---|---|---|---|---|---|---|---|---|---|
| Total | 12 | 7 | 10 | 12 | 15 | 21 | 28 | **386** | 578 |

Del 16 al 17 de octubre el total se multiplica por catorce, **en un día y en los
33 Estados a la vez**. Antes del 17, casi todos los Estados están entre 0 y 3.
Después, veintitrés de los 33 promedian 5 o más por día. Eso no es una rampa y
no es América Latina: es un cambio de instrumento.

Y hay **al menos dos escalones distintos en la misma familia**: la alerta
`2026-10-15-COL-G` documenta que `redes_gobernabilidad` saltó el **14 de
octubre** —27 de los 33 Estados a la vez, con el total de las cuatro series de
la familia pasando de 14 el 1.º de octubre a 439 el 14 y 1.225 el 15—, mientras
que `redes_seguridad` salta el 17. Dos series de la misma familia, dos fechas de
quiebre, ninguna de las dos declarada en `umbrales.json`, que sigue fechando la
familia el 20 de septiembre.

### 4.2 · H5 · Lo que se rompió fue el piso

El detector tiene tres defensas sensibles a la escala: el **piso** (absoluta), la
rama de **mediana y MAD** (relativa) y la cola contra la **media de la base**
(absoluta). Un escalón de ×14 rompe las dos absolutas al mismo tiempo y en el
mismo sentido:

1. El piso de `redes_seguridad` es 5. Medido sobre el tramo estable 18–24/10,
   **23 de los 33 Estados promedian 5 o más por día**. Antes del 17 de octubre
   casi ningún día-Estado llegaba a 5. **El piso dejó de ser un piso.**
2. La media de la base de 28 días sigue reflejando el instrumento viejo, y la
   mediana sigue en cero. El día evaluado ya está en la escala nueva.

De la conjunción de 1 y 2 salen los 274 cruces. Las dos se limpian solas 28 días
después del escalón —hacia el 14 de noviembre para `seguridad`— y **ninguna de
las dos tiene relación con la forma de la cola**.

De ahí la tesis de este dictamen sobre el 85 %: que la mayoría de los cruces
salgan por la rama de Poisson no es evidencia de que Poisson sea la causa. Es
evidencia de que **una base rancia necesariamente aterriza ahí**, porque una
base rancia es justamente lo que hace que la mediana sea cero. *La rama es el
domicilio del síntoma, no su causa.*

---

## 5 · El costo en sensibilidad, calculado

Lo que sigue es el apartado decisivo. Se computó la cola binomial negativa
—parametrizada por momentos sobre la misma base de 28 días que usa el detector,
que es la única manera de estimarla con lo que la rama tiene— sobre el episodio
colombiano de octubre, y se comparó con la cola de Poisson que corre hoy.

### 5.1 · Colombia, `eventos_protesta`, octubre de 2026 · cálculo exacto

Serie observada: 11 el 13/10, **23 el 14/10** —máximo anual—, 17 el 15/10.
Piso 5. En los tres días la mediana de la base de 28 días es cero y su desviación
absoluta mediana también, de modo que las pruebas de múltiplo y de desvío
robusto quedan degeneradas y la rama de la cola es la única disponible.

| Día evaluado | Valor | Media de la base | Varianza de la base | Dispersión | r̂ por momentos | **p de Poisson** | **p binomial negativa** |
|---|---|---|---|---|---|---|---|
| 13/10 | 11 | 1,107 | 3,524 | 3,18 | 0,507 | 1,2 × 10⁻⁴ ✔ | **0,0044** ✘ |
| 14/10 | 23 | 1,500 | 6,821 | 4,55 | 0,423 | 1,11 × 10⁻¹⁶ ✔ | **0,00052** ✔ |
| 15/10 | 17 | 2,321 | 22,575 | 9,73 | 0,266 | 5,22 × 10⁻¹⁰ ✔ | **0,0245** ✘ |

(✔ cruza con p < 0,001 · ✘ no cruza. Las dos cifras de Poisson del 14 y el 15
son las que la propia alerta publica; la del 13 es de este puesto. Las tres colas
binomiales negativas se calcularon por recursión exacta sobre la razón
P(k+1)/P(k) = (k+r)·q/(k+1).)

**El detector exige persistencia de dos corridas.** Con la cola binomial
negativa, el 13 no cruza y el 15 no cruza; el 14 cruza pero le falta el 13.
**Resultado: ninguna señal el 13, el 14 ni el 15 de octubre.**

> **La alerta `2026-10-15-COL-G`, que la Fundación publicó el 22 de octubre de
> 2026 y curó la dirección ese mismo día, no existiría.** Su único dato que abre
> es `eventos_protesta` —`redes_gobernabilidad` lleva `abre: false`—, y ese dato
> cruzó por esta rama.

### 5.2 · El mecanismo de autoceguera

En la tabla hay algo peor que la pérdida de la alerta, y es la columna de r̂.

El estimador cae **0,507 → 0,423 → 0,266** en tres días: un 48 % menos. No
porque el país haya cambiado, sino porque **el episodio fue entrando en su
propia base**. Y como la cola se ensancha cuando r̂ baja, el resultado es
perverso y se ve en la última columna: **el 17 del 15 de octubre recibe un p
cuarenta y siete veces mayor que el 23 del 14**, aunque los dos pertenecen al
mismo episodio y los dos están en la cola extrema de la serie anual.

Dicho sin notación: **una cola binomial negativa cuyo parámetro de dispersión se
estima sobre la base convierte al episodio en la hipótesis nula.** Cuanto más se
consolida el hecho, menos anómalo lo declara el detector. Un dispositivo de
advertencia que pierde sensibilidad justamente cuando el hecho se afirma está
roto en la dirección que importa.

Y hay una incoherencia de diseño que conviene nombrar: la rama vecina del
detector usa **mediana y desviación absoluta mediana**, es decir, la casa ya
decidió que en estas series la robustez manda. Montar un estimador de momentos
—el menos robusto que existe, dominado por el cuadrado del valor extremo— sobre
la rama de al lado contradice esa decisión sin discutirla.

### 5.3 · Cuba, septiembre de 2026 · la alerta que la casa resolvió «ocurrió»

**Hecho acreditado, del registro propio.** De las nueve alertas del registro, una
sola tiene resultado resuelto: `2026-09-25-CUB-I`, **«ocurrió · cerrada el
2026-10-21»**. Su único dato disparador es `ooni_confirmados` con **valor 127
contra mediana 0,0**, es decir la rama que la propuesta quiere ensanchar, en la
familia madura `ooni`.

Es decir: **la única alerta que la Fundación resolvió como ocurrida fue detectada
por esta rama.** Uno de uno; el 100 % del registro resuelto.

Base de ese día: 25 jornadas presentes, media 80,96, varianza 25.202, dispersión
**311**, r̂ por momentos 0,261. Poisson dio 1 × 10⁻⁶. **La cola binomial negativa
con ese r̂ queda en el orden de 0,2 —doscientas veces el umbral—, y por lo tanto
no cruzaría.** Se declara que esta última cifra es una estimación de orden de
magnitud por aproximación geométrica de la cola y **no un número verificado**:
no se pudo hacer la recursión exacta de 127 términos sin intérprete. El sentido
del resultado no está en duda; su segundo dígito, sí.

El mecanismo es el mismo de §5.2 y acá es más brutal: el 18 de septiembre marcó
226 y ese solo valor queda dentro de la base del 19 en adelante. **Veinticuatro
observaciones menores o iguales a 6 y una de 226 hacen estallar el estimador de
momentos**, y a partir de ahí el episodio es su propia explicación.

**Y la cuenta de la ventaja.** El primer cruce del episodio cubano es del 19 de
septiembre, por esta rama. La serie que hoy abre en ese eje —`ooni_panel`, tras
la corrección del 27/9— cruzó por primera vez el 28 de septiembre, y por la rama
del múltiplo. **La rama de mediana cero compró nueve días de anticipación sobre
el caso que la casa resolvió «ocurrió».**

---

## 6 · La columna que falta · el remedio no hace falta

Aplicada L-05 al cuadro de la propuesta: tiene columna de «cruces hoy» y de
«cruces sin la rama de Poisson», y **no tiene columna de qué hizo la casa con
esos cruces**. El dato estaba en `senales/*.json` desde el primer día. Agregada:

| Cruces por la rama de mediana cero, 19/9 al 25/10, que llegaron al registro de señales | |
|---|---|
| Total de cruces registrados | 22 |
| De familias **maduras** | 11 |
| Episodios distintos que representan esos 11 | **3** |
| · Cuba, `ooni_confirmados` y `ooni_tasa`, 19–28/9 (8 cruces) | **publicada · resuelta «ocurrió»** |
| · Colombia, `eventos_protesta`, 14–15/10 (2 cruces) | **publicada** |
| · Jamaica, `eventos_protesta`, 24/9 (1 cruce) | nunca se abrió |

**De los tres episodios que esta rama produjo en treinta y siete días desde
familias maduras, la casa actuó sobre dos y los dos llegaron a producto. El
tercero murió sin costo.** Y ni siquiera el tercero está acreditado como falso
positivo: la serie de Jamaica hizo 9, 7, 4 el 23, 24 y 25 de septiembre sobre
una base de ceros, que es un episodio de tres días y no un artefacto.

El balance medido de la propuesta es, entonces: **removería como máximo un
episodio en el que la casa no gastó nada, y removería los dos sobre los que
publicó.**

### 6.1 · Las tres defensas ya existentes alcanzan, y hay registro

El detector filtra antes de que intervenga una persona por **piso**, por
**persistencia de dos corridas**, por la **regla de dos familias maduras** —con
el rótulo de fuente única cuando no hay dos— y por el **tope de cinco alertas
nuevas por semana**. Después de eso filtra el panel ciego, el décimo hombre y la
dirección. El resultado medido:

- Nueve alertas abiertas. **Cinco descartadas**, tres publicadas, dos vencidas.
- Los ocho dictámenes del registro dieron: `no_publicar`, `criterio_defectuoso`
  (dos veces), `probabilidad_menor` (dos), `probabilidad_subestimada` (dos) y
  `no_deberia_nacer`.
- **Ninguno de los ocho atribuyó el defecto a la cola de probabilidad.** Lo que
  mató a las alertas fue el criterio de resolución, el hecho anunciado y la
  banda: defectos de formulación, no de detección.

El cuello de botella de la casa no está en el detector: está en el juicio, y ahí
el filtro funciona y es humano. Cambiar el modelo de cola no mejora ninguna de
las cinco decisiones de descarte, porque ninguna se tomó por esa razón.

---

## 7 · Estado del arte, y por qué agrava en vez de ayudar

Verificado el 25/10/2026, una sola búsqueda, sin revisión sistemática. El
hallazgo más reciente es de 2022.

- **Lloyd-Smith (2007, PLoS ONE).** La estimación por máxima verosimilitud del
  parámetro de dispersión tiene **sesgo al alza en muestras chicas** y sus
  intervalos de confianza asintóticos **subcubren**. El trabajo está dirigido
  justamente al régimen de alta sobredispersión.
- **Robinson y Smyth (2008, *Biostatistics*).** Tuvieron que construir un
  estimador condicional ajustado por cuantiles **porque los estimadores
  ordinarios fallan en muestras muy chicas**, y derivaron una prueba exacta
  porque las asintóticas no sirven en ese régimen.
- **Kenne Pagui, Salvan y Sartori (2022, *Statistics in Medicine*).** Con
  muestras chicas a moderadas el estimador de máxima verosimilitud del parámetro
  de dispersión **tiene sesgo significativo**, y ese sesgo contamina la
  inferencia sobre la media; proponen ajustes de la función score.

Ninguna de las tres ofrece una regla de cuántas observaciones hacen falta. Lo
que las tres establecen es suficiente para este dictamen, y el punto es más
fuerte de lo que parece:

El estimador de momentos que se puede calcular con 28 días sesga la dispersión
**al alza** —cola demasiado ancha, que es lo medido en §5—; la máxima
verosimilitud sesga el parámetro de forma al alza, es decir la dispersión **a la
baja** —cola demasiado angosta—. **De modo que la propuesta reemplaza un modelo
equivocado en dirección conocida y constante por un modelo equivocado en
dirección desconocida y dependiente de la muestra.**

Esa es la diferencia que decide. El error de Poisson es uniforme: la compuerta
es demasiado laxa, siempre, en la misma dirección, en todos los Estados y todos
los días; es auditable y se compensa con piso, persistencia y personas —que es
lo que la casa hace—. El error de la binomial negativa estimada sobre 28 días
**se mueve con el Estado, con el día y con si el episodio ya entró en la base**.
Contra un sesgo constante se calibra. Contra un sesgo que se mueve con la señal,
no.

Y la propuesta, tal como está escrita, **no nombra estimador alguno** —ni
momentos, ni máxima verosimilitud, ni ninguno de los ajustados que la literatura
construyó para este régimen—. Eso es un vacío de la propuesta, no de este
dictamen.

---

## 8 · El análisis alternativo

**Tesis contraria.** Los 274 cruces de `redes` no los produce la forma de la
cola: los produce un **cambio de escala no declarado del colector** —el 17 de
octubre en `redes_seguridad`, el 14 en `redes_gobernabilidad`— que rompió al
mismo tiempo las dos defensas absolutas del detector, el piso y la media de la
base. La rama de mediana cero es donde ese defecto aterriza, no de dónde sale.
Reemplazar la cola de Poisson por una binomial negativa ataca el domicilio del
síntoma, deja intacta la causa y paga el intento con la pérdida de las dos
únicas señales que la casa convirtió en producto.

**Mecanismo causal, en cinco pasos.**

1. El colector de `redes` multiplica su volumen por catorce en un día, en los 33
   Estados simultáneamente (§4.1).
2. El piso —5, calibrado contra el instrumento viejo— queda por debajo del nivel
   ordinario en 23 de los 33 Estados y deja de filtrar (§4.2).
3. La base de 28 días conserva el instrumento viejo: la mediana sigue en cero y
   la media, baja. El día evaluado ya está en la escala nueva.
4. Con mediana cero, el múltiplo y el z robusto quedan degenerados y **todo**
   cruce cae por la única rama disponible. De ahí el 85 %, que es aritmética de
   la estructura del código y no diagnóstico del modelo.
5. Veintiocho días después del escalón, el paso 3 se limpia solo y el paso 2
   queda como único defecto vivo —y es un número en un archivo de configuración.

**Indicadores que la confirmarían, con ventana y con programa.** Todos se miden
con `herramientas/medir_familias.py`, que replica la regla exacta y no escribe
nada.

| | Indicador | Ventana | Umbral que confirma |
|---|---|---|---|
| I-1 | Cruces de `redes` **sin tocar el modelo**, a medida que la base pasa el escalón | 30 días que cierran el 14/11/2026, y 30 que cierran el 30/11/2026 | Por debajo de 80, y después por debajo de 40, desde 274 |
| I-2 | Índice de dispersión de `redes_seguridad` **por Estado**, en cualquier tramo de 14 días íntegramente posterior al 17/10 | a partir del 31/10/2026 | Mediana por debajo de 2 |
| I-3 | Piso de las cuatro series de `redes` fijado al percentil 90 de la historia propia de cada Estado | corrida de ensayo sobre 30 días | Cruces de `redes` por debajo de 60 **y** cruces de familias maduras sin cambio, en 27 |
| I-4 | Cola binomial negativa corrida hacia atrás sobre `senales/` | 19/9 al 25/10/2026 | Pierde los cruces de Cuba del 19 al 25/9 y los de Colombia del 14 y 15/10 |

**Lo que daría por refutada esta posición, y se escribe ahora para que no se
invoque después.** Si I-1 falla —si con el escalón veintiocho días atrás los
cruces de `redes` se mantienen por encima de 150 en treinta días—, entonces la
explicación por base rancia es falsa, hay algo intrínseco operando y este puesto
retira la posición sin reservas. **No** la movería que la cola binomial negativa
reduzca los cruces de `redes`: con seguridad los reduce. La objeción nunca fue
que no corte. Es qué se corta junto.

---

## 9 · Asimetría de costos

**Si el consenso se equivoca y se adopta la binomial negativa.** La casa pierde
la detección de exactamente la clase de episodio que FEMÓNOE existe para
atrapar: el escalón desde una línea de base casi nula. Está computado: Colombia,
publicada, desaparece entera (§5.1, cálculo exacto); Cuba, la única resuelta
«ocurrió», pierde al menos los nueve días de anticipación y probablemente el
episodio (§5.3, estimado). Y el modo de falla es **silencioso**: el detector no
avisa que se volvió insensible, escribe «Sin señales. Ningún país de los 33 se
salió de lo habitual». Es la ausencia leída como tranquilidad, que es el patrón
exacto del fallo de advertencia de 1973 y la razón por la cual existe este
puesto. No queda registro de lo que no se vio, de modo que el error **no es
recuperable por evaluación posterior**: la casa no puede aprender de él. Y
FEMÓNOE es producto público de la Fundación: un episodio que la región vivió y
el tablero no marcó cuesta prestigio institucional —objetivo permanente 1— sin
posibilidad de corrección.

**Si se equivoca este puesto y Poisson se queda.** La casa convive con once
cruces de familias maduras por esta rama cada treinta y siete días, agrupados en
tres episodios, de los cuales descartó cero —dos llegaron a producto y uno murió
solo—. El costo se paga en atención de analista sobre, como máximo, un episodio
por mes, y está **acotado por arriba por cuatro topes que ya corren**: el piso,
la persistencia de dos corridas, la regla de dos familias maduras con rótulo de
fuente única, y el tope de cinco alertas nuevas por semana. Es visible, es
medible y es reversible el día que se mida que molesta.

**El cuadro.**

| | Si yerra el consenso | Si yerra este puesto |
|---|---|---|
| Qué se pierde | Episodios reales de arranque desde cero | Tiempo de analista |
| Magnitud | Dos de dos productos del registro | Un episodio por mes, acotado por cuatro topes |
| Visibilidad | **Nula**: el detector informa «sin señales» | Total: el cruce queda escrito en `senales/` |
| Reversibilidad | Ninguna: no hay registro de lo no visto | Completa |
| Objetivo de la casa afectado | Prestigio institucional (1) | Automatización (5), parcialmente |

**La asimetría es categórica**: costo acotado, visible y pagado en atención,
contra costo no acotado, invisible y pagado en la razón de existir del producto.
Manda el primero aun si la tesis de este dictamen fuera la menos probable de las
dos. Y la casa ya tiene la regla escrita para este caso: **se automatiza el
proceso, nunca el juicio.** Trasladar al modelo de cola un filtrado que hoy hacen
el piso, la base y las personas es automatizar el juicio.

---

## 10 · Juicios, con su banda

Léxico de Kent. Se respeta la restricción de la casa: ningún juicio de los ejes
de gobernabilidad y seguridad va a confianza alta, porque hoy tienen una sola
familia madura.

| | Juicio | Probabilidad | Confianza |
|---|---|---|---|
| J-1 | Las cifras de dispersión 32, 25 y 22 **están** calculadas sobre el agregado de los 33 Estados y no sobre la serie que el detector evalúa | *hecho acreditado por reproducción* (§3.1) | — |
| J-2 | La alerta `2026-10-15-COL-G` **no habría nacido** con la cola binomial negativa estimada por momentos sobre la base de 28 días | *casi con certeza* | media (eje gobernabilidad, una familia madura) |
| J-3 | La alerta `2026-09-25-CUB-I`, única del registro resuelta «ocurrió», **fue disparada** por la rama de mediana cero de una familia madura | *hecho acreditado* (registro propio) | — |
| J-4 | El episodio cubano perdería al menos los nueve días de anticipación con la cola binomial negativa | *probable* | baja (cifra estimada, no verificada) |
| J-5 | La dispersión de `redes_seguridad` medida por Estado sobre tramo estable no sostendría la premisa de la propuesta | *muy probable* | media |
| J-6 | Poisson **sí** está mal especificada por Estado en las series de GDELT, con dispersión del orden de 4 a 6 | *probable* | media (dos mediciones independientes, ventanas cortas) |
| J-7 | Los cruces de `redes` caerían por sí solos al pasar la base el escalón del 17/10, sin cambio de modelo | *probable* | media (predicción, I-1 la resuelve) |

---

## 11 · Vacíos declarados

Lo que este puesto no pudo cerrar, dicho antes de la recomendación.

1. **No se dispuso de intérprete en esta corrida.** Nada se obtuvo corriendo
   `detector.py` ni `herramientas/medir_familias.py`: todo salió de lectura
   directa de los CSV y aritmética sobre los valores transcritos. Las bases de
   Colombia y de Cuba se computaron exactas; la cola binomial negativa de
   Colombia se computó por recursión exacta; **la de Cuba es una estimación de
   orden de magnitud y no un número verificado.** Las cuatro mediciones de este
   dictamen deberían rehacerse con programa antes de que la dirección decida.
2. **La dispersión por Estado de `redes_seguridad` se midió sobre siete días**
   —18 al 24/10—, que es el tramo estable completo que existe. Siete puntos dan
   un índice de dispersión con error de muestreo amplio. La mediana de 33 de esas
   estimaciones es más firme que cualquiera de ellas, pero **no es la cifra de 60
   días y no puede serlo**: el tramo estable no tiene 60 días todavía.
3. **`eventos_violencia` se midió sobre 14 días, no sobre los 60 de la Oficina.**
   La reproducción del agregado coincidió, que es lo que el argumento necesita;
   las cifras por Estado se moverían sobre 60 días.
4. **Sólo Colombia se computó de forma exacta.** La afirmación de que la
   propuesta cuesta sensibilidad en general descansa en un caso exacto, un caso
   estimado y un mecanismo. **No se computó qué haría la binomial negativa en los
   otros 31 Estados ni en las otras doce series.**
5. **No se midió si la binomial negativa entrega la reducción que la Oficina
   busca.** Con probabilidad alta la entrega. Este dictamen no lo niega: objeta
   lo que se corta junto, no que corte.
6. **El estado del arte se verificó con una sola búsqueda**, el 25/10/2026, sin
   revisión sistemática; el trabajo más reciente hallado es de 2022. No se
   descarta que exista un estimador posterior construido para muestras de este
   tamaño y que este puesto no halló.
7. **El escalón del 14/10 en `redes_gobernabilidad` se toma de la alerta
   `2026-10-15-COL-G`**, no se verificó de forma independiente sobre el CSV. El
   del 17/10 en `redes_seguridad` sí se midió acá.
8. **No se midió si `_madura` debería contarse desde el escalón.** Se concede a
   la Oficina sobre su propia medición, sin verificación propia.
9. **No se midió la tasa base que de verdad decide**: de las veces que esta rama
   cruzó, cuántas correspondieron a un hecho que después ocurrió. El registro
   tiene **un solo** caso resuelto. Con n igual a uno no hay tasa, y este
   dictamen no la calcula ni la insinúa. El argumento de §6 es de recuento de
   episodios y de uso, no de acierto.

---

## 12 · Recomendación

**CAMBIAR, PERO POR OTRA COSA DISTINTA DE LA BINOMIAL NEGATIVA.**

No se recomienda «no cambiar nada»: Poisson está efectivamente mal especificada
por Estado, con dispersión del orden de 4 a 6, y eso se concede (§3.4). Se
recomienda no cambiarla **por una cola binomial negativa estimada sobre la base
de 28 días**, porque el remedio destruye las dos señales que la casa convirtió en
producto, no tiene estimación admisible en 6 de los 33 Estados, y falla en una
dirección que se mueve con la propia señal.

En este orden:

**A · Declarar los quiebres de instrumento, y contar desde ahí.** Anotar en
`umbrales.json` el escalón del 17/10/2026 de `redes_seguridad` y el del 14/10 de
`redes_gobernabilidad`, y contar desde el quiebre tanto `familias.redes.desde`
como la línea de base, no desde el 20 de septiembre. **Esto concede el punto 1
del informe de la Oficina, que es correcto y es la mayor parte del remedio.**
Ningún modelo de cola significa nada mientras la base y el día evaluado
pertenezcan a instrumentos distintos.

**B · Reemplazar el valor *p* por una regla empírica sobre historia propia
larga.** En la rama de mediana cero, cruzar cuando el valor supere el percentil
99 de la historia propia de ese Estado y esa serie sobre una ventana declarada de
365 días —o esté entre los diez valores más altos—, con el piso siguiendo
vigente. Sin parámetro de estorbo, robusta, auditable en un número por Estado y
por serie, imposible de sobornar por el episodio si la ventana es larga, y
funciona en los Estados de todo cero del Caribe, donde quien gobierna es el piso.
**Es el dispositivo que el propio analista de la casa ya usó en letra impresa**
cuando se negó a leer el *p* de Poisson como probabilidad y lo sustituyó por «11
o más ocurre en el 2,7 % de las jornadas y 23 es el máximo del año»
(`2026-10-15-COL-G`). La casa ya confía en esa regla lo suficiente para
publicarla.

**C · Hacer que el piso siga la escala del instrumento.** Fijar el `piso` de cada
serie como un cuantil declarado de la historia propia de cada Estado, recalculado
con cadencia declarada, en vez de una constante regional única. Es lo que
realmente se rompió (§4.2), y por diseño es la defensa sensible a la escala. La
Oficina descartó «subir el piso» por ser «poner un número a dedo»: fijado como
cuantil **no es a dedo**, y es menos arbitrario que elegir una familia de
distribuciones.

**D · Criterio de aceptación, previo y vinculante.** Todo candidato —el de B, el
de la Oficina o cualquier otro— se corre hacia atrás sobre `senales/` desde el
19/9/2026 y **debe conservar los cruces de Cuba del 19 al 25 de septiembre y los
de Colombia del 14 y 15 de octubre**. El candidato que pierda cualquiera de los
dos se rechaza sin más discusión. Esto es la verificación previa que L-04 exige
—escribir qué evidencia concreta cae en cada casilla **antes** de aplicar la
escala— y es lo que la propuesta de la Oficina no tiene.

**E · Si la dirección quiere igualmente la binomial negativa**, entonces sólo
con las cuatro condiciones juntas: estimador nombrado y no de momentos; mínimo
declarado de jornadas no nulas en la base antes de habilitar la rama; cota
inferior sobre r̂ para que el episodio no pueda ensanchar su propia cola; y
criterio D superado. **Este puesto sostiene que con una base de 28 días la
condición D no se va a cumplir**, y deja el pronóstico escrito para que se lo
pueda contrastar.

**F · Lo que no se recomienda, para que no se invoque.** No se recomienda apagar
la rama de mediana cero, ni para familias maduras ni para `redes`. Es la rama que
detectó el único caso que la casa resolvió «ocurrió», y la clase de hecho que
detecta —el escalón desde cero— no tiene ninguna otra puerta en el detector.

---

**Nota de recepción.** Este dictamen se incorpora al producto. Si el analista
jefe o la Oficina lo desestiman, están obligados a escribir por qué, objeción
por objeción, en el producto final. Un disenso silenciado no cumple ninguna
función y sólo genera la ilusión de haber hecho control de calidad.

Departamento de disenso · Fundación Sherman Kent
Fecha de corte: 25 de octubre de 2026
