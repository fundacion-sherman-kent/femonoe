# Fuentes de recolección diaria — ATG · KNA · LCA

Fecha de verificación: 17/11/2026. Corte del estado del arte: 17/11/2026.
Idiomas: inglés (idioma de los tres Estados). Marco: barrido de superficie para el eje de volumen de FEMÓNOE; no se emite juicio.

**Cómo leer los rótulos.**
- **Confirmada en vivo**: la dirección respondió el 17/11/2026 con contenido fechado ese día o el anterior.
- **Sin verificar**: no se pudo abrir, respondió con error, o la dirección sale solo de un buscador o de un listado.
- **Cómo se contó.** Las cifras de «piezas en 7 días» se tomaron del contenido de cada feed o portada. Un feed de WordPress suele entregar solo los últimos 10 ítems (50 en antigua.news). Si el feed llega al tope sin cubrir siete días, la cifra es **piso («≥»)** y no promedio.
- El conteo lo hizo la herramienta de lectura sobre el contenido recibido, no un parser propio. Antes de incorporar una fuente conviene bajar el feed y contar fechas con script.
- Varias piezas son comunicados de gobierno, deportes o cultura. Cuánto de ese volumen toca gobernabilidad, seguridad o entorno informativo lo decide el filtro del detector, no esta lista.

---

## ANTIGUA Y BARBUDA (ATG)

| Fuente | Qué publica | Dirección | RSS | Piezas en 7 días | Rótulo |
|---|---|---|---|---|---|
| Antigua News (antigua.news) | Diario digital general: política, policía, tribunales, economía, clima, deportes | https://antigua.news/feed/ | Sí, RSS 2.0, 50 ítems, sin `lastBuildDate` | **≥50** (50 ítems entre el 12/11 13:39 y el 17/11 12:22; unas 10 por día) | Confirmada en vivo |
| ABS TV/Radio (abstvradio.com) | Emisora pública. Noticias locales, deportes, comunicados policiales republicados | https://abstvradio.com/?feed=rss2 (portada: https://abstvradio.com/) | Sí. `/feed/` agotó el tiempo de espera; `?feed=rss2` respondió | ≥10 en el feed (del 13 al 17/11). La portada muestra unas 20 piezas entre el 12 y el 17/11 (3 a 4 por día) | Confirmada en vivo |
| Antigua Observer (antiguaobserver.com) | Diario digital (solo en línea desde 2018): política, economía, sociedad | https://antiguaobserver.com/feed/ | Sí, RSS 2.0, 10 ítems, `lastBuildDate` 17/11/2026 04:53 | ≥10 (todos entre el 16/11 01:15 y el 17/11 04:53; el feed se corta en 10). Se publica en tandas | Confirmada en vivo |
| Antigua Newsroom (antiguanewsroom.com) | Noticias generales. Republica comunicados policiales (STRATCOM) | https://antiguanewsroom.com/ y /feed/ | No se pudo probar | No medible | **Sin verificar**: el servidor devolvió HTTP 403 a la herramienta. No se intentó eludirlo. Aparece en buscadores con notas de 2025 y 2026 |
| Royal Police Force of Antigua and Barbuda | Comunicados | https://mpsl.gov.ag/departments/police/ (sección de prensa: https://mpsl.gov.ag/departments/police/media/press-releases/) | No se encontró | La página de prensa abrió pero sin comunicados («no alerts»). 0 medibles | Sección Policía: confirmada en vivo. Comunicados propios: no hallados. La URL de prensa sale del propio sitio |
| Policía, dominio propio | — | police.gov.ag | — | — | **No existe como sitio**: conexión rechazada. No usar |
| Gobierno (ab.gov.ag) | Portal institucional. Discurso del Trono y Presupuesto 2026 | https://ab.gov.ag/ | No hay | 0 noticias fechadas en portada | Confirmada en vivo, sin valor de volumen |
| Gaceta | Gaceta oficial, enlazada desde ab.gov.ag | http://gazette.laws.gov.ag/ | — | — | **Sin verificar**: en https dio error SSL; en http devolvió 404 |
| Comisión Electoral (ABEC) | Resultados «Decision 2026», registro, listas de noviembre 2026, centro de prensa | https://abec.gov.ag/ | Hay un ícono hacia `media/feed.php`. No se abrió ni se confirmó que sea RSS | No hay ítems fechados en portada | Confirmada en vivo (portada). Feed sin verificar |
| Telecomunicaciones | Ver nota abajo | — | — | — | Sin sitio hallado |

**Telecomunicaciones de ATG.**
- Antigua y Barbuda **no es miembro de ECTEL** según fuentes de 2012 a 2016. Es participante-observador del Consejo de Ministros. No hallé fuente posterior que lo cambie.
- El organismo nacional se nombra en los resultados como **Antigua and Barbuda Telecommunications Division (ABTD)**, bajo el ministerio de telecomunicaciones. Una consultora lo cita para homologación de equipos.
- Hay un proyecto de reforma, con un proyecto de ley de 2016 para crear una comisión independiente. No pude confirmar si se sancionó.
- No hallé sitio web propio del ABTD. En ab.gov.ag no hay enlace a telecomunicaciones.
- **Rótulo: sin verificar** (la fuente de la membresía es un blog y un comentario de lectores de 2012; la del nombre, una sola consultora).

---

## SAN CRISTÓBAL Y NIEVES (KNA)

| Fuente | Qué publica | Dirección | RSS | Piezas en 7 días | Rótulo |
|---|---|---|---|---|---|
| Nevis Pages (nevispages.com) | Agregador de Nevis y SKN. Comunicados de gobierno, de la NIA (Nevis Island Administration), de empresas de servicios, clima, deportes | https://nevispages.com/feed/ | Sí, RSS 2.0, 15 ítems, `lastBuildDate` 17/11/2026 11:42 | **≥15 en unas 27 horas** (del 16/11 08:22 al 17/11 11:42). Ritmo de 10 a 15 por día | Confirmada en vivo |
| SKNIS (sknis.gov.kn) | Servicio de Información del Gobierno. Comunicados de la Oficina del Primer Ministro, ministerios y Asamblea | https://www.sknis.gov.kn/feed/ (también https://www.sknis.gov.kn/category/pmo-press-releases/) | Sí, RSS 2.0, 10 ítems, `lastBuildDate` 16/11 23:26 | ≥10 entre el 13 y el 16/11 (el feed se corta en 10). Unas 2 a 4 por día hábil | Confirmada en vivo. Es voz oficial |
| SKN Pulse (sknpulse.com) | Diario digital: seguridad (balaceras, NASPA), política, deportes | https://www.sknpulse.com/feed/ | Sí, RSS 2.0, 10 ítems, `lastBuildDate` 17/11 00:29 | ≥10 entre el 12 y el 17/11 (unas 2 por día, con cortes) | Confirmada en vivo |
| WINN FM 98.9 (WINN Media) | Radio. Notas locales, regionales e internacionales | https://www.winnmediaskn.com/feed/ (winnfm.com redirige acá) | Sí, RSS 2.0, 10 ítems | 10 en unas 20 horas, pero solo 2 a 3 son de SKN. El resto es mundial o regional | Confirmada en vivo. Mezcla temática |
| SKNVibes (sknvibes.com) | Noticias generales y policiales | https://www.sknvibes.com/ | No se halló | No medible: la portada no muestra fechas | Portada confirmada en vivo. Volumen y RSS sin verificar |
| Royal St Christopher and Nevis Police Force | Comunicados de prensa, desde sept. 2026 hasta hoy | https://police.kn/press-releases | **No tiene** (`/feed` devuelve 404; sin enlace RSS) | **2** (12/11 y 11/11). Antes: 5/11, 2/11 ×3, 25/10 y 19/10 ×5. Se puede leer la lista paginada | Confirmada en vivo |
| NTRC SKN (regulador de telecom) | Proyectos del Fondo de Servicio Universal, licitaciones, consultas | https://www.ntrc.kn/ y https://www.ntrc.kn/feed/ | Sí, pero sin uso: el último ítem es del 10/3/2026 | 0 | Confirmada en vivo. Volumen nulo |
| ECTEL (regional) | Reuniones de directorio, talleres, adquisiciones, podcast | https://www.ectel.int/feed/ | Sí, `lastBuildDate` 6/11/2026 | 10 ítems en cuatro meses | Confirmada en vivo. Volumen casi nulo |
| Gobierno (Primer Ministro) | Sección dentro de SKNIS | https://www.sknis.gov.kn/pmo/ | Sin RSS propio | Ver SKNIS | Confirmada en vivo |
| Gaceta | Gaceta oficial en línea según anuncio de 2023 | https://gazette.gov.kn/ | — | — | El sitio abre pero en **modo mantenimiento** («Site will be available soon») |
| Comisión Electoral | No tiene sitio propio. La Oficina Electoral cuelga del Procurador General | https://legal.gov.kn/electoral-office | No hay | Sin avisos electorales fechados. Última nota general: 1/7/2026 | Confirmada en vivo. Valor casi nulo |

**Telecomunicaciones de KNA.** SKN es miembro de ECTEL. Su regulador nacional es la **National Telecommunications Regulatory Commission (NTRC-SKN)**, en ntrc.kn, con oficina en Basseterre. Está respaldada por ECTEL, que tiene su sede en Santa Lucía. Hay una NTRC con el mismo nombre en San Vicente (ntrc.vc): **no es la de SKN**.

**Nota de contexto detectada en los feeds.** El 17/11/2026 SKN Pulse publicó «New Cabinet of Ministers appointed following historic re-election of NDC-led administration». Es un hecho político reciente en el Estado. Lo anoto sin ponderarlo.

---

## SANTA LUCÍA (LCA)

| Fuente | Qué publica | Dirección | RSS | Piezas en 7 días | Rótulo |
|---|---|---|---|---|---|
| The Voice (thevoiceslu.com) | Diario nacional: política, policiales, opinión, comunicados de ministerios | https://www.thevoiceslu.com/ y https://www.thevoiceslu.com/feed/ | Sí, RSS 2.0, 10 ítems. Todos del 14/11 (carga en lote), `lastBuildDate` 16/11 15:53 | Portada: unas 26 piezas fechadas entre el 11 y el 16/11 (piso). Muy irregular: días con 9 o 10 y días con 0. Parte es opinión o contenido patrocinado | Confirmada en vivo. **Ojo:** sin `www` la conexión fue rechazada |
| Saint Lucia Times (stluciatimes.com) | Diario digital: política, salud, deportes, CBI, policiales | https://stluciatimes.com/ (portada) | `https://www.stluciatimes.com/feed/` existe pero devolvió **un solo ítem**. No sirve como fuente de volumen | Portada: unas 15 entre el 11 y el 17/11 (≈2 por día) | Portada confirmada en vivo (leída vía la herramienta, que no pudo comprobar la conexión por sí misma). Feed: confirmado pero truncado. `www.stluciatimes.com/` agotó el tiempo |
| Saint Lucia Star (stluciastar.com) | Opinión y comunicados | https://stluciastar.com/feed/ | Sí | 0. Último ítem el 28/10/2026, 15 ítems en diez meses | Confirmada en vivo. Volumen nulo |
| Saint Lucia News Online (saintlucianewsonline.net) | Noticias generales | https://www.saintlucianewsonline.net/ | No se halló | La portada devuelve fechas hasta el 22/10/2026. Puede ser caché o sitio detenido | Confirmada en vivo, pero **dudosa** |
| RCI Saint Lucia (rcistlucia.com) | Radio | https://rcistlucia.com/ | — | — | Sin verificar: solo salió en buscador, con mucho archivo de 2020-2021 |
| Royal Saint Lucia Police Force | Se mencionó el sitio rslpf.com | http://www.rslpf.com/ | — | — | **Sin verificar**: la dirección sale de un listado archivado del gobierno. No se abrió. Los comunicados policiales aparecen republicados en prensa |
| Gobierno de Santa Lucía (govt.lc) | Portal de noticias del gobierno | https://www.govt.lc/news (también publicservice.govt.lc, homeaffairs.govt.lc) | — | — | **Sin verificar**: tres intentos con «conexión rechazada». Los buscadores lo muestran activo |
| Oficina del Primer Ministro / PMD | Departamento de Monitoreo de Paraestatales | https://pmd.govt.lc/feed/ | Sí | Casi 0: 10 ítems en 14 meses | Confirmada en vivo. Volumen nulo |
| Gaceta (National Printing Corporation) | Gaceta oficial en PDF | https://npc.govt.lc/gazettes (extraordinarias: `/gazettes` y `/gazettesx` `https://npc.govt.lc/gazettesx`) | No hay | Semanal, con PDFs por fecha (ej. 4/5/2026) | Portal confirmado en vivo. El listado por fecha no se leyó |
| Departamento Electoral | Voz electoral, resultados 1951-2026, búsqueda de padrón, comunicados | https://www.sluelectoral.com/ | El ícono RSS apunta a un dominio externo (messagingservice.com/feed/). **No confiar** | Casi 0: noticias fechadas de 2021 a 2023. Hay avisos sin fecha | Confirmada en vivo. Poco volumen |
| NTRC Santa Lucía | Consultas del regulador (ej. tasas de telecom, 2025) | https://www.ntrcslu.lc/ y https://www.ntrcslu.lc/feed/ | Sí, pero **sin ítems**; última construcción 12/5/2026 | 0 | Confirmada en vivo. Volumen nulo |

**Telecomunicaciones de LCA.** Santa Lucía es miembro de ECTEL. Su regulador nacional es la **National Telecommunications Regulatory Commission (NTRC Saint Lucia)**, en ntrcslu.lc. Es una NTRC nacional propia, con respaldo técnico de ECTEL (ectel.int). ECTEL tiene una oficina para Santa Lucía.

---

## LO QUE NO ENCONTRÉ

Declarado, con los términos y direcciones probados.

**Antigua y Barbuda**
- Sitio web propio de la Royal Police Force con comunicados. Probé `police.gov.ag` (inexistente) y la sección de prensa de `mpsl.gov.ag`, que estaba vacía. No hay comunicado policial propio a la fecha. Los comunicados se leen republicados por ABS, Antigua News y Antigua Newsroom.
- Sitio del regulador de telecomunicaciones (ABTD). Probé «Telecommunications Division», «ABTD», «regulator website ab.gov.ag». No hay. Tampoco hallé confirmación actual de que el país siga fuera de ECTEL ni de que la reforma haya pasado.
- Gaceta oficial en línea que abra. `gazette.laws.gov.ag` dio error SSL y 404.
- Feed de ABEC: el enlace `media/feed.php` no se abrió.
- Antigua Newsroom: no pude verificarlo (403). No se eludió el bloqueo.
- Radios con portal de noticias propio (Pointe FM / Pointe Xpress, Observer Radio, ZDK, Hitz): probé el nombre en buscador y solo hay directorios de streaming. `pointexpress.com` redirige a una página de venta de dominio y **no** es el medio. Queda **por encontrar la dirección** del portal de Pointe Xpress y de Observer Radio.

**San Cristóbal y Nevis**
- RSS de la policía (`police.kn/feed` devuelve 404).
- Comisión Electoral con sitio propio. No existe; solo hay una página dentro de legal.gov.kn. El dominio `newelectoralframework.gov.kn` aparece en material antiguo y no lo abrí.
- Gaceta oficial: `gazette.gov.kn` está en mantenimiento.
- Times Caribbean: lo nombró el pedido; no lo pude ubicar ni verificar. No inventé una dirección.
- Medida de volumen de SKNVibes: no hay fechas en la portada.

**Santa Lucía**
- Sitio oficial verificado de la Royal Saint Lucia Police Force. `rslpf.com` sale de un listado archivado; no pude abrirlo.
- `govt.lc` y sus subdominios, por conexión rechazada en tres intentos.
- Feed útil de Saint Lucia Times (da un solo ítem).
- Loop News Saint Lucia, HTS, Helen TV, Choice Radio: los probé como nombres de búsqueda y no obtuve una dirección verificable. Queda **por encontrar la dirección**.

**Para los tres.**
- Las páginas de Facebook de las policías (la de ATG se lanzó en abril de 2025) son otra familia de fuente y quedan fuera de esta lista.
- No hay evidencia de manipulación ni texto dirigido a mí en ninguna de las páginas leídas.

---

## RECOMENDACIÓN: qué incorporar primero

El criterio es volumen sostenido por día y feed legible.

**Antigua y Barbuda**
1. **antigua.news** (`/feed/`): unas 10 piezas por día, 50 ítems en el feed. Es de lejos la mejor.
2. **ABS TV/Radio** (`?feed=rss2`): 3 a 4 por día. Es medio público, con comunicados policiales y de gobierno.
3. **Antigua Observer** (`/feed/`): ≥10 cada dos días. Complementa; tiene tandas de carga. Dejar Antigua Newsroom para cuando se resuelva el bloqueo 403.

**San Cristóbal y Nevis**
1. **Nevis Pages** (`/feed/`): 10 a 15 por día. Ojo: arrastra mucho comunicado oficial y de servicios, y mezcla con SKNIS.
2. **SKNIS** (`/feed/`): voz oficial, 2 a 4 por día hábil.
3. **SKN Pulse** (`/feed/`): unas 2 por día, con más notas de seguridad.
- Aparte, **police.kn/press-releases** como raspado de página y sin RSS: bajo volumen (2 en la última semana) pero alta señal de seguridad. No suma volumen; suma contenido de seguridad.

**Santa Lucía**
1. **The Voice** (`https://www.thevoiceslu.com/feed/`, con `www`): unas 26 piezas en la semana, irregular. Es la que más vale.
2. **Saint Lucia Times**: ≈2 por día en portada, pero el feed está truncado. Requiere raspar la portada o buscar su `sitemap`. No incorporar por feed.
- Santa Lucía queda con **una sola fuente utilizable por RSS**. Sumar una tercera exige encontrar la dirección de Loop, HTS o `govt.lc` (hoy inalcanzable desde acá).

**Advertencia de fondo.** Con las dos o tres fuentes por Estado listadas, ATG y KNA pasan a unas 10 o más piezas por día. LCA queda en unas 4 por día en promedio, con ráfagas. Con ese nivel, LCA seguirá cerca del umbral de lo que el detector necesita; la medición tras incorporar es la que decide.

---

**Corrección de la Oficina, 17/11/2026.** El recolector declaró al entregar que
la ruta `/gazettes2/` de la Gaceta de Santa Lucía **era un error suyo y no
existe**, y que no tenía herramienta para corregirlo. Se corrigió acá: las
únicas rutas efectivamente leídas son `https://npc.govt.lc/gazettes` y
`https://npc.govt.lc/gazettesx`. **Se deja asentado que el error lo declaró
quien lo cometió**, que es lo que la casa pide y lo que hace usable un informe.
