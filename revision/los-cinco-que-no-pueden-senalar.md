# Los cinco Estados que no pueden señalar: qué se encontró y qué se recomienda

**Para la dirección · 17 de noviembre de 2026**
Informes de recolección: `revision/fuentes-ATG-KNA-LCA.md` y `revision/fuentes-BHS-GUY.md`
Todo verificado en vivo; lo que no se pudo abrir está rotulado como tal.

---

## La respuesta corta

**Tres de los cinco se resuelven con fuentes nuevas. Dos no.**

La búsqueda sirvió, pero no como se esperaba: **el problema nunca fue que
faltaran medios, sino que FEMÓNOE no los estaba leyendo.** Antigua tiene un
diario que publica diez notas por día y la plataforma recibía menos de una.

---

## 1 · El número que decide, medido sobre los 28 días previos

Piezas por día que recibe hoy la familia `redes`, contra las que recibiría con
las fuentes que los recolectores confirmaron en vivo:

| Estado | Hoy | Con las fuentes nuevas | Referencia |
|---|---|---|---|
| **Guyana** | 3,7 | **≈ 30** | Colombia: 28 |
| **Antigua y Barbuda** | 0,8 | **≈ 18** | Argentina: 15 |
| **San Cristóbal y Nieves** | 0,6 | **≈ 15** | Argentina: 15 |
| Santa Lucía | 0,4 | ≈ 6 | Trinidad: 2,4 |
| Bahamas | 0,7 | ≈ 7 | Barbados: 1,5 |

**Lo que esto significa, dicho con precisión:** más volumen **no produce
señales**. Produce **base**, que es lo que estos Estados no tienen. Con menos de
una pieza por día no hay con qué comparar el día de hoy, y por eso la regla
nunca puede dispararse. A quince o treinta por día sí hay con qué, y entonces un
día anómalo se puede distinguir de un día normal. **Deja de estar ciego; no
promete que vea.**

**Y los dos últimos quedan en la banda de Trinidad y Barbados, que tampoco
señalan.** Para ellos la vía de la fuente **no alcanza**, y hay que decirlo.

---

## 2 · Lo que se recomienda incorporar, por Estado

Todas confirmadas en vivo, con RSS probado.

| Estado | Fuentes | Por día |
|---|---|---|
| **GUY** | Kaieteur News · Demerara Waves · **uno solo** de Chronicle o Guyana Times | ≈ 30 |
| **ATG** | antigua.news · ABS TV/Radio · Antigua Observer | ≈ 18 |
| **KNA** | Nevis Pages · SKNIS · SKN Pulse · `police.kn` por raspado | ≈ 15 |
| **LCA** | The Voice (con `www`, sin él rechaza) | ≈ 4 |
| **BHS** | Our News · OPM Bahamas · Magnetic Media | ≈ 7 |

**Chronicle y Guyana Times entran de a uno, no los dos:** están alineados con el
gobierno, y contarlos juntos sería corroboración por parentesco, que la casa no
acepta.

---

## 3 · Las trampas que la búsqueda destapó, y valen más que la lista

**Un diario muerto cuyo dominio sigue contestando.** *Stabroek News* cerró en
marzo de 2026 y su sitio responde con la portada congelada. Una lista vieja lo
daría por vivo, y un colector lo leería sin error visible. **Es el modo de falla
más peligroso que apareció:** no devuelve un error, devuelve lo mismo todos los
días.

**Las fuentes que servirían son justo las que bloquean.** En Bahamas, el crimen
diario está en The Tribune, el Nassau Guardian y la policía: el feed del Tribune
da 404, el Guardian devolvió 429 y la policía y el portal del gobierno, 403. **No
falta buscar más: falta acceso.**

**Dos premisas de la Oficina estaban mal, y se corrigen.** El regulador de
Guyana **sí** se llama Telecommunications Agency (`telecoms.gov.gy`) — lo que
estaba mal era la dirección que había inventado el modelo gratuito, no el
organismo. Y el de Bahamas es **URCA**, no la «Telecommunications Authority» de
las listas viejas.

**Los reguladores no sirven para esto.** Se los buscó porque el dictamen del
décimo hombre los propuso para el apagón dispuesto, y para eso sirven. Pero sus
feeds están casi muertos: el último ítem de la NTRC de San Cristóbal es del
10/3/2026, y los de Santa Lucía y ECTEL no tienen ítems. **Para dar volumen no
aportan nada.**

---

## 4 · Lo que la Oficina recomienda

**Incorporar las fuentes de los tres que se resuelven** —Guyana, Antigua y San
Cristóbal—, calificándolas una por una como cualquier fuente de la casa. Eso
cierra tres de los cinco con trabajo de recolección y sin tocar ninguna regla.

**Para Santa Lucía y Bahamas, la Oficina vuelve sobre algo que descartó el
26/10 y ahora recomienda, porque cambió el motivo.** Ese día se midió el
candidato «piso propio de cada Estado, nunca más alto que el regional»: pasaba
el criterio de aceptación y la Oficina **no lo propuso**, porque subía el total
a 337 señales por año y la casa no puede procesar más. **Aplicado sólo a los
Estados que no pueden señalar, el argumento se cae:** no hay más sensibilidad
global, hay dos Estados que dejan de estar mudos.

**Va con criterio de aceptación corrido y con disenso**, como manda la casa para
un cambio de regla. No se aplica de oficio.

**Y queda una cosa que necesita a la dirección y no al robot:** `govt.lc`
—el portal del gobierno de Santa Lucía— rechazó la conexión tres veces, y el
sitio de la policía de Santa Lucía no se pudo abrir. Conviene probarlos desde el
navegador de la dirección antes de darlos por inaccesibles.

---

## Vacíos declarados

- Las cifras por día de los informes son **pisos**: los feeds entregan de a diez
  ítems y los recolectores contaron sobre lo que vieron, no con un parser. Antes
  de incorporar conviene contarlas con un programa.
- **Antigua no es miembro de ECTEL**, y eso surge de fuentes de 2012 a 2016: no
  se halló nada posterior que lo confirme. Su organismo nacional sería la
  Telecommunications Division, sin sitio propio encontrado.
- Antigua Newsroom devolvió 403 y quedó sin verificar. No se eludió el bloqueo.
- Sin encontrar: Pointe Xpress, Observer Radio, Loop News Saint Lucia, HTS y
  Times Caribbean. `pointexpress.com` es un dominio en venta, no el medio.
- `gazette.gov.kn` está en mantenimiento.
