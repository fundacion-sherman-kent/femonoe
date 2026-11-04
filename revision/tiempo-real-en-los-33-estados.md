# Tiempo real en cada uno de los 33 Estados

**Para la dirección · 4 de noviembre de 2026**
**Medido sobre lo publicado, no sobre la copia local: se bajó el vivo antes de contar.**

---

## La respuesta corta

**Dos de los cinco atrasos eran nuestros y quedaron resueltos hoy.** Uno es de
una licencia y está declarado. Uno es un hueco de cobertura que ninguna
cadencia arregla.

**Y el que queda es el único que importa: los colectores corren una vez por
día.** La capa horaria juzga y publica cada cuatro horas, pero no recolecta.
Así que «tiempo real» hoy significa, como máximo, *al día, medido a las 09:11
UTC*. Multiplicar las pasadas en el robot de GitHub **no entra en la cuota**, y
la aritmética está abajo.

---

## 1 · Dónde estaba cada familia esta mañana

| Familia | Eje | Atraso | Estados con lectura |
|---|---|---|---|
| `redes` | los tres | 0 días | 33 |
| `ioda` | informativo | 0 | 33 |
| `ooni` | informativo | 0–1 | **21** |
| `hechos_gdelt` | gobernabilidad y seguridad | 1 → **0** | 33 |
| `cloudflare` | informativo | 3 → **0** | 33 |
| `acled` | tasa base | **380** | 33 |

---

## 2 · Lo que se arregló hoy

**GDELT, de un día a la hora en curso.** El colector leía sólo los archivos
diarios, que aparecen cuando el día cerró, y por eso arrancaba por ayer: un
piso de un día de atraso en los dos ejes que abren casi todas las alertas.
GDELT publica además una porción cada quince minutos, y ahora el día en curso
se arma sumándolas.

> **El criterio de aceptación se fijó antes de medir**, como manda la casa: las
> porciones tienen que estar en la misma escala que el archivo diario, o el
> detector compararía un parcial contra una base de días enteros. Se sumaron
> **las 96 porciones del 2/11** contra el archivo diario del mismo día:
> **3.333 hechos de la región contra 3.333, protesta 14 contra 14, violencia
> 219 contra 219**, ninguna porción faltante. El archivo diario *es* la unión
> de sus porciones.

La trampa que hubo que medir y no recordar: el archivo de quince minutos trae
**61 columnas** y el diario **58**, y el nombre del lugar cae en la 52 y no en
la 50. Leerlo con el índice viejo no falla: toma el código de una provincia
como nombre de país, no empareja con ninguno y **descarta todos los hechos en
silencio**. Es el mismo modo de falla que se pagó con Trinidad y Tobago.

Probado en vivo hoy: 47 porciones contadas hasta las 11:30 UTC, 9 protestas y
83 hechos de violencia en la región, 17 Estados con actividad.

**Cloudflare, de tres días a la hora en curso — y dos de esos tres días eran
nuestros.** El colector pedía la ventana «hasta ayer a las 00:00», que es
pedir hasta el día *anterior* a ayer. La fuente sólo rechaza el futuro. Ahora
se pide hasta hace un minuto.

En los dos casos el parcial del día es seguro, y por el mismo motivo doble:
`guardar_serie` **reemplaza** la fecha repetida, así que cada corrida deja el
día más completo que la anterior; y el detector evalúa **ayer**, de modo que el
parcial de hoy no entra en ningún juicio ni en la ventana de 28 días que le
sirve de base.

---

## 3 · Lo que no se puede, y hay que declararlo

**ACLED: 380 días, y no es nuestro.** La licencia de la Fundación tiene un muro
móvil de doce meses, declarado por la propia interfaz. ACLED da la tasa base
histórica; no puede corroborar una señal de la semana. Ya está declarado y el
control de frescura lo exime por escrito.

**OONI: doce Estados sin lectura, y no es cadencia.** OONI son mediciones de
voluntarios, y en esos doce Estados no hay sondas. Correr el colector cada hora
no hace aparecer un voluntario. IODA ya cubre los 33 con infraestructura
académica, así que el eje informativo no queda ciego — pero **la segunda
fuente falta en esos doce**, y eso limita la confianza, no la frescura.

---

## 4 · El techo que queda, y la aritmética que lo decide

Los colectores viven en la corrida **diaria**. La corrida horaria —cada cuatro
horas desde ayer— juzga, avisa y publica, pero no recolecta. Llevar la
recolección a la capa horaria cuesta:

| | |
|---|---|
| Una pasada de colectores, medida | **10,1 minutos** (505 min / 50 corridas, octubre) |
| Seis pasadas diarias | 60 min/día = **1.800 min/mes**, FEMÓNOE sola |
| Cuota | **2.000 min/mes de la CUENTA**, compartida con la vigilancia y Ysyry |
| Noviembre, proyección de hoy 09:15 | **2.389 de 2.000** |

**No entra, y noviembre ya está proyectado por encima incluso después del
recorte a cuatro horas.** Tiempo real por multiplicación de pasadas en GitHub
Actions es aritméticamente imposible.

### Las tres salidas, para que la dirección elija

1. **Una pasada liviana, en su propio trabajo.** No todos los colectores
   cuestan igual: Cloudflare 1 s, IODA 13 s, las porciones de GDELT 1,48 s
   cada una. Un trabajo aparte con sólo esos tres, cada cuatro horas, se
   factura en **1 minuto por corrida → unos 180 min/mes**, y pone cuatro de
   las seis familias en tiempo real. Lo caro es `ooni_panel`, que hace dos
   consultas por Estado y se queda en la diaria.
2. **Mover la recolección al Worker de Cloudflare**, que es gratis y ya está en
   la casa. Sirve para lo que es JSON chico; no para parsear un archivo de
   7 MB, porque el plan gratuito da 10 ms de CPU por corrida.
3. **Correrla en la máquina de la casa**, que es lo que ya dice la regla para
   lo pesado.

**La Oficina recomienda la 1**, que es medida y acotada, y advierte que **no
cabe en noviembre**: 180 minutos sobre una proyección que ya excede la cuota
exige que algo más ceda. Esa es la decisión, y no es de la Oficina.

---

## Cómo se midió

- `herramientas/mirar_gdelt_15min.py` — las 96 porciones de un día cerrado
  contra su archivo diario, con la regla exacta del colector. No escribe nada.
- `datos/minutos.json` — el libro de minutos del robot, por flujo y por mes.
- Las series, leídas después de bajar el vivo: la copia local estaba cinco
  corridas atrás y daba un día más de atraso del real.
