# FEMÓNOE

Plataforma de alerta temprana de la Fundación Sherman Kent para los 33 Estados de
América Latina y el Caribe, en tres ejes: gobernabilidad, seguridad y entorno
informativo.

**Este depósito es público desde el 29 de diciembre de 2026**, y el programa es
libre bajo AGPL-3.0: el pie del tablero remite acá desde siempre y hasta hoy
devolvía un 404. El archivo de mensajes del buzón **no está acá y no va a
estar**: guarda lo que personas reenviaron, de modo que vive aparte, en un
depósito privado, por protección de fuente. Lo demás —colectores, umbrales,
técnicas y la historia entera— está completo.

Gobierno y decisiones: `ClaudeGral/direccion/ideas/I-08-alerta-temprana.md` y
`I-08-umbrales.md`. **Este depósito no lee ni escribe nada de SIWA.**

## Cómo funciona

1. **Colectores** (`colectores/`) traen cada día una serie por país: OONI, IODA,
   ACLED, GDELT y, como contexto, GDACS y USGS.
2. **Detector** (`detector.py`) compara cada serie con lo habitual de ese mismo
   país según `umbrales.json` y deja en `senales/` lo que pasó el umbral.
3. **Una persona** decide si una señal se convierte en alerta. La máquina nunca
   alerta sola.
4. **Alertas** (`alerta.py`) lleva el ciclo de vida de cada una y hace cumplir
   los candados: borrador → dictamen del décimo hombre → curaduría de la
   dirección → publicada → vencida.
5. **Calendario** (`colectores/calendario.py`, una vez por semana) trae las
   elecciones y fechas institucionales de los 33 desde Wikidata y desde
   `calendario_base.json`, que es lo confirmado a mano contra la autoridad
   electoral. De ahí sale el multiplicador que baja el umbral en la ventana de
   21 días.
6. **Motor de automejora** (`mejoras.py`, semanal) mide el pulso de las señales,
   la salud de cada fuente, la cobertura de los 33 y la calibración por banda de
   Kent, y **propone** correcciones. Nunca aplica.
7. **Aprendiz de curaduría** (`aprendiz.py`, semanal) aprende de lo que la
   dirección corrige al curar y propone convertir en regla la corrección que se
   repite. **Una regla sólo se aplica si la dirección la aprueba**, y queda
   escrita en la alerta.
8. **Tablero** (`tablero.py`) arma `tablero/index.html`: el mosaico de los 33,
   las alertas con su disenso, el marcador y el calendario. Una sola página,
   sin servidor, que se abre con doble clic.

## El ciclo de una alerta

    python alerta.py abrir 2026-09-20 1   abre el borrador de la señal n.º 1
    python alerta.py tablero              en qué anda cada alerta
    python alerta.py revisar <id>         qué le falta para pasar de estado
    python alerta.py curar <id>           la dirección la aprueba
    python alerta.py publicar <id>        sale al tablero
    python alerta.py vencer <id> ocurrio|no_ocurrio|sin_evidencia
    python alerta.py marcador             aciertos sobre alertas vencidas

Las firma el **Equipo de Análisis · Fundación Sherman Kent**, sin nombres
propios. Ninguna se publica sin el dictamen del décimo hombre al lado ni sin la
curaduría de la dirección: `publicar` se niega si falta cualquiera de los dos.
Paso a paso para la dirección en
`ClaudeGral/direccion/instructivos/femonoe-alertas-curaduria.md`.

Lo que falló y por qué se anota en **`LECCIONES.md`**, el registro propio del
frente. Numera **F-nn** para no confundirse con las **L-nn** de la casa, que
están en `ClaudeGral/fuentes/lecciones.md` y se escriben en abstracto. Una
lección del frente sin un cambio concreto al lado no entra.

## Secretos que necesita (los carga la dirección)

`ACLED_USUARIO` · `ACLED_CLAVE` — la misma cuenta de la Fundación que usa SIWA,
copiada acá.

`GROQ_CLAVE` — **opcional**, copia propia de la clave gratuita de Groq. Sólo la
usa el motor de automejora para proponer fuentes nuevas en los Estados peor
cubiertos. Sin ella el motor corre igual y lo declara en su informe.

## Ensayo contra la historia

Correr la acción a mano con «Traer la historia larga» y después
`python detector.py --ensayo 90`.

## Licencia

**GNU Affero General Public License v3.0** (`LICENSE`).
Copyright © 2026 Fundación Sherman Kent.

Decisión de la dirección del 25/9/2026. Cualquiera puede usar, estudiar y
modificar este programa. **Quien lo ofrezca a terceros por internet está obligado
a publicar su versión del código**, que es lo que impide que alguien cierre lo
que esta casa abre. La Fundación, como titular, no queda alcanzada por esa
obligación respecto de sí misma.

**Consecuencia que hay que cumplir antes de la Beta:** el artículo 13 de la AGPL
exige ofrecer el código a quien use el servicio. Mientras FEMÓNOE es de uso
interno no aplica; **el día que el tablero sea público, este depósito tiene que
ser público** y la página tiene que enlazarlo.

**Lo que la licencia no toca:** los datos y las alertas son gratis y públicos por
decisión de la dirección, y lo que la Fundación cobra —anticipación, alcance,
profundidad, juicio aplicado y atención— no depende del código.

**Material de terceros:** las banderas son de flag-icons (MIT) y los contornos
del mapa, de Natural Earth (dominio público); cada carpeta lleva su nota.
