# Evaluación preparada · 2026-11-25-COL-S

**Colombia · seguridad · venció el 16/12/2026 · recolección del 20/12/2026.**

> **ESTO NO ES EL VEREDICTO.** Es el expediente que lo sostiene. Lo firma la
> dirección, con `python alerta.py vencer 2026-11-25-COL-S <valor>`. Se
> automatiza el proceso, nunca el juicio.

## El hecho anunciado

Que el Gobierno Nacional radicara ante el Congreso, entre el 28/11 y el
16/12/2026 inclusive, el proyecto de Estatuto Antiterrorista —estatutario u
ordinario—, suscrito por al menos un ministro del despacho.

Banda: **improbable**. Confianza: **media**.

A diferencia de la alerta venezolana, este criterio **no lleva cláusula de
silencio**: la ausencia de constancia en los seis canales, al 16/12 a las 23:59
de Bogotá, resuelve por sí sola.

## (a) La constancia de radicación

**No hallada en ninguno de los seis canales.** Ningún número de proyecto, ninguna
fecha dentro de la ventana, ninguna firma ministerial asociada a un estatuto
antiterrorista.

| Canal | Qué devolvió |
|---|---|
| 1 · Senado | Buscador: un solo resultado, de 2020, ajeno. Agenda legislativa del 14 al 18/12 leída entera: trece proyectos en trámite, ninguno sobre terrorismo. Noticias al 19/12: ninguna menciona la radicación. |
| 2 · Cámara | Registro barrido por título (“terror”, “antiterror”), por tipo estatutario y por autor ministerial. El único proyecto vivo de la legislatura con “terrorismo” en el título es el PL 306/2026C, radicado el 1/9/2026, de siete representantes y **sin firma de ministro**. |
| 3 · Gaceta del Congreso | El portal lista las gacetas del período pero **no indexa su texto**. No se pudo buscar por contenido. |
| 4 · Presidencia | La única pieza oficial es del 12/10/2026: el presidente dijo que el proyecto “será radicado”. Es anuncio, no constancia. |
| 5 · Ministerio del Interior | El sitio no respondió. Consultado sólo por índice: nada sobre la radicación. |
| 6 · Ministerio de Justicia | Sala de prensa caída. Hay material que describe la iniciativa, **sin fecha ni número de proyecto**. |

**Verificación propia, hecha el 20/12/2026 sobre el registro de la Cámara.** El
barrido de arriba va por título y por autor, de modo que un proyecto titulado sin
la raíz “terror” podría escapársele. Se cerró por fecha, que no depende de
ninguna de las dos cosas: se recorrió el registro desde el proyecto de numeración
más alta —**552/2026C**— hasta el **504/2026C**, y se comprobó en su propia ficha
que el 504 **se radicó el 11/11/2026**, antes de que abra la ventana. Es decir
que ese tramo contiene **todo lo radicado en la Cámara desde el 11 de noviembre
en adelante**, la ventana íntegra incluida. Dentro de él hay **un solo proyecto
con firma ministerial**: el 537/2026C, “Homenaje a Tunja y a la Virgen del
Milagro”. Ninguno con título de seguridad, orden público o conmoción.

## (b) La corroboración de prensa

El criterio pide dos medios nacionales de emisores distintos que informen la
radicación con su fecha. **No hay ninguno.** Hay diez piezas que dicen lo
contrario, de octubre a diciembre:

- **El Espectador**, 17/10: “todavía no ha sido radicado en el Congreso”.
- **El Nuevo Siglo**, 1/11: “La iniciativa no ha sido radicada por el Gobierno”.
- **El Tiempo**, 10/11: “todavía debe ser radicada formalmente por el Gobierno”.
- **El Nuevo Siglo**, 23/11 —cinco días antes de que abra la ventana, y es el
  último estado confirmado—: el ministro de Justicia Iván Cancino dice que
  “estamos analizando el momento propicio para presentarlo”.
- **El Tiempo**, 13/12, sobre la agenda represada en la recta final: **no lo
  menciona**.
- **El Colombiano**, 15-16/12, balance de la legislatura (827 proyectos
  radicados entre el 20/7 y el 3/12): **no lo menciona**.

Y el dato que cierra el calendario: el **decreto 1948 del 15/12/2026**, firmado
por el ministro del Interior, convoca sesiones extraordinarias del 17 al 21/12
**limitadas a dos asuntos** —la Ley de Rescate Económico y la autonomía
presupuestal del CNE—. El estatuto no está. Si se hubiera radicado en la ventana,
era la pieza insignia del Gobierno y estaría.

## Dos titulares que dicen “radicado” y no lo son

Queda consignado por la lección L-02, porque es la trampa con que se cierra mal
este expediente:

- **El Meridiano**, 14/10: “Estatuto Antiterrorista fue radicado ante el
  Congreso”. El cuerpo describe **la Ley de Acogimiento**, y no menciona el
  estatuto en ninguna parte.
- **El Universal**, 13/10: “Ley de Sometimiento: así es el estatuto
  antiterrorismo radicado por el Gobierno”. Misma confusión.

Esa radicación es del **13/10/2026**, anterior a la ventana, y es de otro
proyecto: hoy Ley 2640 de 2026, que el propio criterio excluye por nombre.

## Lo que no se pudo leer, y hay que decirlo

| Sitio | Falla |
|---|---|
| `secretariasenado.gov.co` | tiempo de espera agotado en todos los intentos |
| `mininterior.gov.co` | el servidor cortó la conexión; sólo se alcanzó por índice |
| Gaceta del Congreso, búsqueda por contenido | el portal no indexa el texto de las gacetas |
| `minjusticia.gov.co`, sala de prensa | error de SharePoint en el servidor |
| Congreso Visible (Uniandes), control cruzado | caído: devuelve cero registros sin filtros |

**El margen que queda, dicho con precisión.** La verificación por fecha cubre los
proyectos **numerados en la Cámara**. Un proyecto radicado en el Senado dentro de
la ventana recibe número de Cámara recién al pasar a esa corporación, de modo que
podría no figurar todavía en ese registro. Contra eso juegan el buscador del
Senado, su agenda legislativa del 14 al 18/12 y la nota de la propia Cámara del
17/10, que dice que el proyecto “empezaría su tránsito legislativo por la
Comisión Primera de la Cámara”. No lo cierra del todo, y por eso se escribe.

## Lo que esto deja servido

Falta la constancia de (a) y falta por completo la corroboración de (b), y el
criterio resuelve sin cláusula de silencio. El camino que abre es `no_ocurrio`,
y la banda del juicio era **improbable**.

No se da el otro supuesto que el criterio contempla —proyecto radicado con fecha
anterior al 28/11, que obligaría a consignar la alerta como nacida sobre un
supuesto falso—: no hay radicación en ninguna fecha.

Firma la dirección.
