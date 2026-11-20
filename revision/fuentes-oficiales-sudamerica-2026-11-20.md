# Fuentes oficiales primarias — 10 Estados sudamericanos
Fecha de ejecución: 2026-11-20. Corte de verificación: 2026-11-20.

## Limitación del instrumento (leer primero)
Esta recolección se hizo con una herramienta de lectura web (WebFetch) que NO expone el código HTTP cuando la página carga: devuelve el contenido renderizado. El código solo aparece cuando falla (403, 404, 418, 301, error de conexión). Por eso, en la columna HTTP:
- "carga (sin código expuesto)" = la página devolvió contenido; no se midió el código numérico. NO se afirma "200".
- Un código numérico = el que la herramienta informó.
El código 200 exacto debe confirmarse con curl desde la PC de la dirección. Las fechas son las visibles en el contenido; cuando se infieren de URLs o nombres de archivo se marca "inferida".
No se rastreó nada de prensa. No se evaluó si cada organismo publicó efectivamente un acto de excepción: se midió canal vivo y fecha de lo último.
Criterio de vigencia: última publicación dentro de 3 meses (desde 2026-08-20).

## ARGENTINA
| # | Tipo | URL | HTTP | Feed | Última publicación | Veredicto |
|---|---|---|---|---|---|---|
| 1 | Boletín Oficial | https://www.boletinoficial.gob.ar/seccion/primera | carga (sin código expuesto) | ninguno hallado | edición 20/11/2026 (visible) | SIRVE. Ojo: la portada https://www.boletinoficial.gob.ar/ solo mostraba avisos con fecha inferida de URL de 07/09/2026; usar /seccion/primera |
| 2 | Legislativo | https://www.hcdn.gob.ar/ (https://www.diputados.gov.ar/ da 301 a hcdn) | carga tras 301 | ninguno | 19/11/2026 (inferida de nombres de imagen; la página no muestra fechas) | SIRVE, fecha inferida |
| 2b | Senado | https://www.senado.gob.ar/ | carga | ninguno | 20/11/2026 (visible) | SIRVE |
| 3 | Seguridad | https://www.argentina.gob.ar/seguridad/noticias | carga | ninguno | 19/11/2026 (visible) | SIRVE |
| 4 | Presidencia | https://www.casarosada.gob.ar/informacion/actividad-oficial | carga | ninguno | 20/11/2026 (visible) | SIRVE |
Extra: https://www.argentina.gob.ar/noticias, última 20/11/2026.

## BOLIVIA
| # | Tipo | URL | HTTP | Feed | Última | Veredicto |
|---|---|---|---|---|---|---|
| 1 | Gaceta Oficial | https://www.gacetaoficialdebolivia.gob.bo/normas/listadonor/11 | carga | ninguno | DS 5780 del 19/11/2026 (visible). Anomalía: fechas de publicación anteriores a las del decreto en varias filas; fecha de publicación poco fiable. La portada no muestra fecha | SIRVE con reserva |
| 2 | Diputados | https://diputados.gob.bo/ (https://www.diputados.bo/ da 301) | carga tras 301 | ninguno | 19/11/2026 (visible) | SIRVE. Secciones con contenido de 2022 |
| 2b | Senado | https://www.senado.gob.bo/ | carga | ninguno | fecha no establecida (sin fechas en la portada) | NO SIRVE por falta de fecha |
| 3 | Ministerio de Gobierno | https://www.mingobierno.gob.bo/ | carga | /feed no probado | 19/11/2026 (inferida de rutas de imagen) | SIRVE, fecha inferida |
| 4 | Presidencia | https://www.presidencia.gob.bo/ | carga | https://www.presidencia.gob.bo/feed/ = 404 | 19/11/2026 (visible) | SIRVE |

## BRASIL
| # | Tipo | URL | HTTP | Feed | Última | Veredicto |
|---|---|---|---|---|---|---|
| 1 | Diário Oficial da União | https://www.in.gov.br/ , /web/dou , /leiturajornal | "socket hang up" en las tres | no verificado | fecha no establecida | NO VERIFICADO: el servidor cortó la conexión desde esta herramienta. No se sabe si abre en navegador |
| 2 | Câmara | https://www.camara.leg.br/noticias/ | carga | https://www.camara.leg.br/noticias/rss/ultimas-noticias : 20 entradas | 19/11/2026 22:40 GMT (pubDate) | SIRVE. Índice de feeds: https://www.camara.leg.br/noticias/rss |
| 3 | Ministério da Justiça | https://www.gov.br/mj/pt-br/assuntos/noticias | carga | /RSS = 404 | 19/11/2026 (visible) | SIRVE |
| 4 | Planalto | https://www.gov.br/planalto/pt-br/acompanhe-o-planalto/noticias | carga una página de verificación humana (captcha), sin contenido | no | fecha no establecida | BLOQUEADO a pedidos automáticos (desafío de imagen). Probablemente abre en navegador |

## CHILE
| # | Tipo | URL | HTTP | Feed | Última | Veredicto |
|---|---|---|---|---|---|---|
| 1 | Diario Oficial | https://www.diariooficial.interior.gob.cl/ | carga | ninguno | edición Nº 44.604 del 20/11/2026 (visible) | SIRVE |
| 2 | Cámara | https://www.camara.cl/ y /prensa/noticias.aspx | 403 Forbidden | no | fecha no establecida | RECHAZA pedido automático (403) |
| 2b | Senado | https://www.senado.cl/ y /actualidad-legislativa | 403 Forbidden | no | fecha no establecida | RECHAZA pedido automático (403) |
| 3 | Interior | https://www.interior.gob.cl/ | carga | ninguno | 19/11/2026 (visible) | SIRVE |
| 3b | Seguridad | www.minseg.gob.cl y www.msp.gob.cl | ENOTFOUND (dominio no existe) | | | dominio correcto no identificado |
| 4 | Presidencia | https://www.gob.cl/noticias/ = 403; www.presidencia.cl = ENOTFOUND | | | | sin fuente alcanzable |
Nota: bcn.cl cargó sin contenido útil.

## COLOMBIA
| # | Tipo | URL | HTTP | Feed | Última | Veredicto |
|---|---|---|---|---|---|---|
| 1 | Diario Oficial (Imprenta Nacional) | https://www.imprenta.gov.co/ | carga | no | fecha no establecida (el listado de ediciones está en /diario-oficial y no se leyó) | PARCIAL |
| 1b | SUIN-Juriscol | https://www.suin-juriscol.gov.co/ | error "unable to verify the first certificate" | | | CERTIFICADO NO VERIFICABLE desde esta herramienta |
| 2 | Cámara | https://www.camara.gov.co/noticias | carga | https://www.camara.gov.co/feed/ = RSS 2.0, 10 entradas | 20/11/2026 13:23 +0000 (pubDate) | SIRVE |
| 2b | Senado | https://www.senado.gov.co/index.php/el-senado/noticias | carga | no | 19/11/2026 (visible) | SIRVE |
| 3 | Mininterior | https://www.mininterior.gov.co/ y /noticias/ | "socket hang up" | | | NO VERIFICADO |
| 3b | Mindefensa | https://www.mindefensa.gov.co/ | devolvió una imagen GIF mínima sin texto | | | NO VERIFICADO (probable barrera de verificación) |
| 4 | Presidencia | https://www.presidencia.gov.co/ , /prensa/Paginas/default.aspx , /prensa/comunicados | respuesta vacía | | | NO VERIFICADO |
Dato lateral: el texto del Senado menciona "paro nacional" y un terremoto con damnificados (19/11/2026); no se investigó.

## ECUADOR
| # | Tipo | URL | HTTP | Feed | Última | Veredicto |
|---|---|---|---|---|---|---|
| 1 | Registro Oficial | https://www.registroficial.gob.ec/ | carga | menciona "RSS" en el pie; URL de feed no hallada | fecha no establecida (la portada no muestra edición) | PARCIAL. El sitio pertenece a la Corte Constitucional |
| 2 | Asamblea | https://www.asambleanacional.gob.ec/ (/es/noticias = 404) | carga | ninguno | 10/11/2026 13:00 (visible) | SIRVE (10 días de antigüedad) |
| 3 | Ministerio de Gobierno | https://www.ministeriodegobierno.gob.ec/noticias/ | carga | ninguno | 19/11/2026 (visible) | SIRVE |
| 4 | Comunicación (Presidencia) | https://www.comunicacion.gob.ec/ | carga | ninguno | fecha no establecida (sin fechas; rutas de imagen sugieren noviembre 2026) | PARCIAL |

## PARAGUAY
| # | Tipo | URL | HTTP | Feed | Última | Veredicto |
|---|---|---|---|---|---|---|
| 1 | Gaceta Oficial | https://www.gacetaoficial.gov.py/ | ECONNREFUSED 168.90.177.175:443 | | fecha no establecida | NO CARGA (conexión rechazada) |
| 2 | Senado | https://www.senado.gov.py/ | carga | ninguno | 19/11/2026 (visible) | SIRVE |
| 3 | Ministerio del Interior | https://www.mdi.gov.py/ | carga | https://www.mdi.gov.py/feed/ = RSS 2.0, 10 entradas | pubDate 17/11/2026 11:05 +0000 | SIRVE |
| 4 | Presidencia | https://www.presidencia.gov.py/ | ECONNREFUSED 168.90.177.175:443 | | | NO CARGA (misma IP que la Gaceta) |

## PERÚ
| # | Tipo | URL | HTTP | Feed | Última | Veredicto |
|---|---|---|---|---|---|---|
| 1 | El Peruano / normas legales | https://diariooficial.elperuano.pe/Normas | carga, pero la lista dice "No se encontro información" y "Cargando Normas Legales..." (carga dinámica) | ninguno | encabezado: viernes 20/11/2026; ninguna norma visible | PARCIAL: la fecha es la del encabezado, no de una norma. https://www.elperuano.pe/ sin ítems fechados |
| 2 | Congreso | https://comunicaciones.congreso.gob.pe/ | carga | ninguno | 19/11/2026 18:27 (visible) | SIRVE |
| 3 | Mininter (gob.pe) | https://www.gob.pe/institucion/mininter/noticias | 418 "I'm a Teapot" | | | RECHAZA pedido automático (418) |
| 4 | Presidencia (gob.pe) | https://www.gob.pe/presidencia | 418 | | | RECHAZA pedido automático (418) |
Nota: https://www.congreso.gob.pe/ carga sin noticias fechadas.

## URUGUAY
| # | Tipo | URL | HTTP | Feed | Última | Veredicto |
|---|---|---|---|---|---|---|
| 1 | IMPO Diario Oficial | https://www.impo.com.uy/ carga; /diariooficial/ = 404; /diariooficial/2026/11/20 carga con campo "Fecha" en blanco y texto de depuración visible | | ninguno | fecha no establecida | NO SIRVE como fuente fechada. Portada con aviso del 8 de mayo (obsoleto) |
| 2 | Parlamento | https://parlamento.gub.uy/prensa/noticias y /www.parlamento.gub.uy/ | 403 Forbidden | | | RECHAZA pedido automático (403) |
| 3 | Ministerio del Interior | https://www.gub.uy/ministerio-interior/comunicacion/noticias | carga | ninguno | 20/11/2026 (visible) | SIRVE |
| 4 | Presidencia | https://www.gub.uy/presidencia/comunicacion/noticias | carga | ninguno | 20/11/2026 (visible) | SIRVE |

## VENEZUELA
| # | Tipo | URL | HTTP | Feed | Última | Veredicto |
|---|---|---|---|---|---|---|
| 1 | Gaceta Oficial (TSJ) | https://www.tsj.gob.ve/gaceta-oficial | ECONNREFUSED 201.249.134.129:443 | | | NO CARGA |
| 2 | Asamblea Nacional | https://www.asambleanacional.gob.ve/noticias | carga | ninguno | 20/11/2026 (visible) | SIRVE |
| 3 | Ministerio de Interior (mpprijp) | http://www.mpprijp.gob.ve/ | carga (http) | ninguno | 19/11/2026 (visible; todos los ítems con la misma fecha, orden no confirmable) | SIRVE |
| 4 | Presidencia | https://www.presidencia.gob.ve/ | respuesta sin contenido | | | NO VERIFICADO |

## Estados sin fuente oficial viable para los cuatro tipos
- Ningún Estado quedó sin ninguna fuente. Sin boletín/diario oficial utilizable: Brasil (no verificado), Colombia (parcial), Ecuador (parcial), Paraguay, Perú (parcial), Uruguay, Venezuela. Con boletín fechado en vivo: Argentina, Bolivia (con reserva), Chile.
- Sin presidencia utilizable: Brasil (captcha), Chile, Colombia, Paraguay, Perú, Venezuela.

## Pendientes y filones
- Confirmar con curl el código numérico de cada "carga".
- Probar desde navegador/otra IP: Planalto, Cámara y Senado de Chile, gob.pe, Parlamento de Uruguay, DOU, Mininterior y Presidencia de Colombia.
- Feeds RSS reales confirmados: solo camara.leg.br (20), camara.gov.co (10), mdi.gov.py (10).
- Sin banderas de manipulación detectadas (ningún texto dirigido al agente). El Planalto mostró un captcha de verificación humana, no se intentó resolver.
