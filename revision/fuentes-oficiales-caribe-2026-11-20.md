# Fuentes oficiales primarias — 12 Estados del Caribe
Fecha de verificación: 2026-11-20. Corte: mismo día. Marco: Protocolo de Berkeley (trazabilidad de cada URL y fecha).
Antecedentes consultados: ninguno de la casa (no se leyeron lecciones.md ni juicios.md; se declara). Descartados por el pedido y no repetidos: police.gov.ag, ab.gov.ag, www.govt.lc / govt.lc, stlucia.gov.lc, electoral.gov.lc, rslpf.org. Incorporados: dpi.gov.gy, sknis.gov.kn.

LIMITACIÓN DE MÉTODO (leer): la herramienta de lectura no expone el código HTTP cuando el pedido sale bien. "Cargó" = contenido devuelto (se asume 200, NO confirmado). Los códigos que figuran (403, 404, 500, 302) y los errores TLS/DNS son los devueltos textualmente. El número de entradas de feed y su pubDate vienen del XML leído. No se pudo medir con curl.
Umbral: última publicación de hace más de 3 meses (antes del 2026-08-20) = NO SIRVE.

## Resumen de los que SIRVEN
| Estado | Fuente | URL | Última publicación | Feed |
|---|---|---|---|---|
| ATG | ONDCP (prensa; seguridad/AML) | https://ondcp.gov.ag/ | 2026-09-30 (51 días; listado sin fechas por ítem, fecha tomada de portada) | sin feed visible |
| BHS | Oficina del Primer Ministro | https://opm.gov.bs/ | 2026-11-19 | https://opm.gov.bs/category/press-office/press-release/feed/ (5 entradas) |
| BRB | Parlamento — Official Gazette | https://www.barbadosparliament.com/gazette | 2026-11-16 (Gaceta Nº 133) | sin feed (/feed 404) |
| BRB | Government Printery — gaceta en línea | https://governmentprintery.gov.bb/the-online-gazette | 2026-11-16 | sin feed |
| DMA | Gobierno (noticias) | https://dominica.gov.dm/ | 2026-11-11 noticia; aviso 2026-11-17 | sin feed (/feed 404) |
| DMA | Government Printery — Gazette | https://printery.dominica.gov.dm/Gazettes | 2026-11-12 (Gazette Nº 62/2026) | sin feed visible |
| GRD | Gazettes | https://gazettes.gov.gd/ | 2026-11-13 (Nº 58/2026) | sin feed visible |
| GUY | Parlamento | https://parliament.gov.gy/ | 2026-10-09 (42 días) | /feed 404 |
| GUY | Ministerio de Asuntos Internos | https://moha.gov.gy/ | 2026-11-15 | sin feed visible |
| JAM | JIS (servicio de información) | https://www.jis.gov.jm/ | 2026-11-20 | https://www.jis.gov.jm/feed/ (10 entradas; pubDate 2026-11-20 02:20 UTC) |
| JAM | Oficina del Primer Ministro | https://opm.gov.jm/ | 2026-11-15 | sin feed visible |
| JAM | Ministerio de Seguridad Nacional | https://mns.gov.jm/ | 2026-09-29 (Latest News; 52 días) | sin feed visible |
| KNA | Asamblea Nacional vía SKNIS (ya incorporado) | https://www.sknis.gov.kn/category/parliament | 2026-11-19 | https://sknis.gov.kn/feed/ (10 entradas; pubDate 2026-11-19 19:01 UTC) |
| LCA | Gaceta (National Printing Corp.) | https://npc.govt.lc/gazettes/2026 | CONDICIONAL: la lista de 2026 llega a agosto (último 2026-08-17); ver sección | sin feed |
| VCT | Gobierno (centro de medios) | https://www.gov.vc/index.php/media-center | 2026-11-20 | sin feed visible |
| SUR | Gobierno | https://www.gov.sr/ | 2026-11-20 | https://www.gov.sr/feed/ (RSS 2.0, 10 entradas; pubDate 2026-11-20 14:19 UTC) |
| SUR | Asamblea Nacional (DNA) | https://www.dna.sr/nieuws/ | 2026-11-18 | sin feed visible |
| TTO | Parlamento | https://www.ttparliament.org/ | 2026-11-07 | https://www.ttparliament.org/feed (10 entradas; pubDate 2026-11-07 01:38 UTC) |
| TTO | Government Printery e-Gazette | https://www.printery.gov.tt/e-gazette/2026/ | carpeta Gazette modificada 2026-11-19 19:46 (fecha de modificación de directorio, NO de un número); último número visto en búsqueda: Nº 130, 2026-08-04 | índice de directorio |

## Por Estado

### ATG — Antigua y Barbuda
| URL | Resultado | Última publicación | Feed |
|---|---|---|---|
| https://ondcp.gov.ag/ | cargó | 2026-09-30 "Antigua and Barbuda Begins Final Year of Preparation for Fifth-Round Mutual Evaluation" (alerta más reciente con fecha: 2026-02-13) | no visible |
| https://ondcp.gov.ag/press-releases | cargó | listado sin fechas por ítem; orden presunto de más reciente a menos | no visible |
| https://antiguanewsroom.com/ | HTTP 403 | fecha no establecida; titularidad no establecida (la búsqueda lo muestra publicando "Cabinet Notes", pero no se pudo confirmar si es gubernamental) | — |
Sin resultado: Parlamento propio, gaceta oficial, Ministerio de Seguridad, Oficina del PM. Búsquedas: "Antigua and Barbuda Parliament official website Hansard", "Antigua Official Gazette 2026 Statutory Instrument" — no devolvieron sitio oficial. Solo ONDCP sirve, y es órgano de control de drogas/lavado, no gaceta ni legislativo: cobertura débil de actos de excepción.

### BHS — Bahamas
| URL | Resultado | Última publicación | Feed |
|---|---|---|---|
| https://opm.gov.bs/ | cargó | 2026-11-19 "Prime Minister to Attend World Governments Summit Dialogue in the Dominican Republic" | https://opm.gov.bs/category/press-office/press-release/feed/ — 5 entradas, pubDate 2026-11-19 19:54 UTC |
| https://www.bahamas.gov.bs/ | HTTP 403 (www.bahamas.gov.bs, primer intento); otro intento cargó, sin fechas | fecha no establecida | no visible |
| https://www.royalbahamaspolice.org/ | cargó el segundo intento, 403 en el primero; sin fechas | fecha no establecida | no visible |
| https://www.parliament.bs/ | DNS no resuelve (ENOTFOUND) | — | — |
Nota: los dos primeros resultados de bahamas.gov.bs/royalbahamaspolice.org se confundieron en el registro de la sesión; ambos dominios quedan "fecha no establecida". Sin gaceta ni parlamento hallados. Solo OPM sirve.

### BRB — Barbados
| URL | Resultado | Última publicación | Feed |
|---|---|---|---|
| https://www.barbadosparliament.com/gazette | cargó | 2026-11-16 Part B & C, CLXI Nº 133 | no |
| https://governmentprintery.gov.bb/the-online-gazette | cargó | 2026-11-16 Nº 133 | no |
| https://www.barbadosparliament.com/ | cargó | 2026-05-06 (resolución del Senado; avisos sin fecha) — portada de noticias vieja | /feed 404 |
| https://www.gisbarbados.gov.bb/ y /feed/ | HTTP 403 | no establecida | — |
| https://pmo.gov.bb/ | error TLS SSLV3_ALERT_HANDSHAKE_FAILURE | — | — |
| https://www.barbadospoliceservice.com/ | cargó vacío (sin contenido) | no establecida | — |
Sirve la gaceta (dos espejos). El servicio de información (GIS) y la OPM no se pudieron leer.

### DMA — Dominica
| URL | Resultado | Última publicación | Feed |
|---|---|---|---|
| https://dominica.gov.dm/ | cargó | noticia 2026-11-11 "Parliament approves bridge pension..."; aviso 2026-11-17 | /feed 404 |
| https://printery.dominica.gov.dm/Gazettes | cargó | Gazette Nº 62/2026 de 2026-11-12 (anomalía: Nº 54 con fecha de cabecera 2026-10-01 y fecha de publicación "2026/12/10"; Nº 55 rotulado "of 2016") | no |
| https://www.dominica.gov.dm/news | 404 | — | — |
| https://www.police.gov.dm/ | DNS no resuelve | — | — |
Sin parlamento ni policía hallados.

### GRD — Granada
| URL | Resultado | Última publicación | Feed |
|---|---|---|---|
| https://gazettes.gov.gd/ | cargó | 2026-11-13 Nº 58/2026 (anteriores: 11-06 extraordinaria, 11-05, 11-04, 10-30) | no visible |
| https://gov.gd/ | cargó | fecha no establecida (sin noticias fechadas) | no |
| https://www.grenadaparliament.gd/ | cargó | 2024-09-10 única fecha visible: NO SIRVE (otros titulares sin fecha) | no |
| https://www.rgpf.gd/ | HTTP 500 | — | — |
Sirve solo la gaceta.

### GUY — Guyana
| URL | Resultado | Última publicación | Feed |
|---|---|---|---|
| https://parliament.gov.gy/ | cargó | 2026-10-09 "Guyana delegation congratulates new IPU President Milton Dick" | /feed/ 404 |
| https://moha.gov.gy/ | cargó | 2026-11-15 (Smart Patrol; inauguración puente Mackenzie-Wismar) | no visible |
| https://dpi.gov.gy/feed/ | ya incorporado; verificado | 2026-11-20 13:44 UTC | 5 entradas |
| https://www.guyanapolice.gy/ | DNS no resuelve | — | — |
Gaceta oficial no hallada (no se buscó dominio específico; vacío).

### JAM — Jamaica
| URL | Resultado | Última publicación | Feed |
|---|---|---|---|
| https://www.jis.gov.jm/ | cargó | 2026-11-19/20 "Jamaica, US Sign Customs Agreement to Boost Border Security" | https://www.jis.gov.jm/feed/ — 10 entradas, pubDate 2026-11-20 02:20 UTC |
| https://opm.gov.jm/ | cargó | 2026-11-15 | no visible |
| https://mns.gov.jm/ | cargó | 2026-09-29 "Project Management Strengthening Delivery Across Security Sector" | no visible |
| https://www.japarliament.gov.jm/ | cargó | 2025-01-27: NO SIRVE (congelado) | no |
| https://jcf.gov.jm/ | cargó pero el pie dice "A design preview — not the live site"; última noticia fechada 2026-05: NO SIRVE; apunta a https://jcf.gov.jm/jcfnews/ (no probado) | — | — |
Gaceta no hallada.

### KNA — San Cristóbal y Nieves
| URL | Resultado | Última publicación | Feed |
|---|---|---|---|
| https://www.sknis.gov.kn/category/parliament | cargó | 2026-11-19 (listado del archivo parlamentario: aviso de 2026-11-11) | https://sknis.gov.kn/feed/ — 10 entradas, pubDate 2026-11-19 19:01 UTC |
| https://police.kn/ | cargó (truncado) | fecha no establecida (tiempos relativos "5 days ago", sin año) | no visible |
| https://www.gov.kn/ | error de certificado: "Hostname/IP does not match certificate's altnames: DNS:*.sucuri.net, DNS:sucuri.net" | — | — |
Gaceta no hallada.

### LCA — Santa Lucía
| URL | Resultado | Última publicación | Feed |
|---|---|---|---|
| https://npc.govt.lc/gazettes/2026 | cargó | navegación: meses enero–agosto 2026; https://npc.govt.lc/gazettes/2026/8 lista 2026-08-03, 08-10, 08-17. Más de tres meses si no hay números posteriores: NO ESTABLECIDO que lo haya (puede ser menú sin actualizar) | no |
| https://npc.govt.lc/gazettesx (extraordinarias) | cargó | meses 2026: feb, mar, abr, jul | no |
| https://www.finance.gov.lc/pressReleases | cargó | último con fecha 2026-02-24; ítems sin fecha arriba (incendio mar-2026): NO SIRVE | no |
| https://pmd.govt.lc/links-to-media-releases/ | cargó | sin fechas | no |
| https://externalaffairs.gov.lc/ | /feed/ DNS no resuelve (ENOTFOUND) | — | — |
Conclusión: sin fuente confirmada. npc.govt.lc es la única alternativa a las descartadas, pero su último número visible es del 2026-08-17 (95 días): FALLA el umbral. Veredicto: SIN FUENTE UTILIZABLE (la gaceta quedaría "pendiente de re-sondeo": si publican números de sept–nov, serviría).

### VCT — San Vicente y las Granadinas
| URL | Resultado | Última publicación | Feed |
|---|---|---|---|
| https://www.gov.vc/ | cargó | 2026-11-20 "SVG Inter Primary School Road Relay 2026" (nota: la fecha de 2026-11-18 que figura en el centro de medios es la del evento) | no visible |
| https://www.gov.vc/index.php/media-center | cargó | 2026-11-16 notas sobre salvaguardias nucleares | no visible |
| https://www.parliament.gov.vc/ | DNS no resuelve | — | — |
Policía: la búsqueda indica rsvgpf.gov.vc (lanzado en 2017), no probado. Gaceta y asamblea no halladas. Sirve solo el portal de gobierno, que es contenido de relaciones públicas, no actos de excepción.

### SUR — Surinam
| URL | Resultado | Última publicación | Feed |
|---|---|---|---|
| https://www.gov.sr/ | cargó | 2026-11-20 "Belastingdienst zet in op klantgerichte dienstverlening..." | https://www.gov.sr/feed/ — RSS 2.0, 10 entradas, pubDate 2026-11-20 14:19:53 UTC |
| https://www.dna.sr/nieuws/ | cargó | 2026-11-18 (DNA y NAMLAC; Suriname y Portugal) | no visible |
| https://www.nationalassembly.sr/ | DNS no resuelve | — | — |
Gaceta (Staatsblad) y policía no probados. Idioma: neerlandés.

### TTO — Trinidad y Tobago
| URL | Resultado | Última publicación | Feed |
|---|---|---|---|
| https://www.ttparliament.org/ | cargó | 2026-11-06/07 "Training session for a delegation from the Tobago House of Assembly" | https://www.ttparliament.org/feed — 10 entradas, pubDate 2026-11-07 01:38 UTC |
| https://www.printery.gov.tt/e-gazette/2026/ | cargó | índice de directorio; carpeta Gazette modificada 2026-11-19 19:46. Último número identificado: Nº 130 de 2026 (2026-08-04) por búsqueda, no por lectura directa | índice |
| https://www.ttps.gov.tt/ y /media-releases/ | cargó | 2026-03-10 blog; único comunicado "Test-Media-Release" 2026-11-06 (aparente prueba): NO SIRVE | no |
| https://news.gov.tt/ | error de certificado: "Host: news.gov.tt. is not in the cert's altnames: DNS:moc.gov.tt, DNS:www.moc.gov.tt" | — | — |
| https://www.gov.tt/ | 302 a https://ttconnect.gov.tt/ | — | — |
| https://ttconnect.gov.tt/ | cargó | fecha no establecida | no |
Observación: los resultados de búsqueda muestran que la gaceta 2026 contiene el Emergency Powers Regulations, 2026 (LN 40/2026) y órdenes de detención (Gazette Nº 83): es exactamente el tipo de acto buscado.

## Estados SIN fuente utilizable (resultado declarado)
- Santa Lucía (LCA): npc.govt.lc con último visible 2026-08-17; finance.gov.lc 2026-02; las otras, descartadas o caídas.
- Antigua y Barbuda (ATG): solo ONDCP sirve y no cubre gaceta ni legislativo; sin gaceta, parlamento ni OPM.

## Filones pendientes (no obtenidos)
- npc.govt.lc/gazettes/2026 abrir mes a mes (sept–nov) para confirmar si hay números nuevos.
- printery.gov.tt/e-gazette/2026/Gazette/ listar archivos (última mod. 2026-11-19).
- jcf.gov.jm/jcfnews/, rsvgpf.gov.vc, Gaceta de Guyana y de Jamaica, Staatsblad de Surinam: no sondeados.
- antiguanewsroom.com (403): titularidad por verificar.

## Banderas de manipulación
Ninguna página contenía texto dirigido al agente.
