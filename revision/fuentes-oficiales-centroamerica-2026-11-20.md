# Fuentes oficiales primarias, 11 Estados — sondeo en vivo 2026-11-20

Método y límites del sondeo: se usó WebFetch (sin shell ni curl). La herramienta NO devuelve el código HTTP de las respuestas exitosas: sólo lo informa cuando es un error (403, 404). Donde dice "200 inferido" significa que cargó contenido, pero el código no fue observado. Las fechas son las visibles en la página o el feed al momento del sondeo. Un 403 puede ser bloqueo a robots o geobloqueo, no caída del sitio: no está probado que el sitio esté muerto. Cada sitio fue consultado una sola vez; no se rastrearon archivos internos. Cuenta límite: no se consultaron cámaras/ministerios cuyo dominio no se pudo adivinar; el vacío figura abajo.

Criterio de utilidad: última publicación dentro de 3 meses (corte 2026-08-20).

## NICARAGUA (prioridad)
| Rol | URL | Resultado | Feed | Última publicación |
|---|---|---|---|---|
| Gaceta | https://www.lagaceta.gob.ni/ | carga (200 inferido) | sumario.xml probado: 404; sin feed visible | La Gaceta No. 214, 20/11/2026 (No. 213 el 19/11, No. 212 el 18/11). SIRVE |
| Asamblea | https://www.asamblea.gob.ni/ | HTTP 403 | no establecido | fecha no establecida |
| Policía Nacional | https://www.policia.gob.ni/ | ECONNRESET | no establecido | fecha no establecida |
| Presidencia | https://www.presidencia.gob.ni/ | DNS ENOTFOUND | — | — |
| Min. del Interior (ex Gobernación) | https://www.mininter.gob.ni/ | DNS ENOTFOUND | — | — |
| el19digital (medio oficialista, no organismo) | https://www.el19digital.com/ | HTTP 403 | — | no establecida |

Nota: la Gaceta es utilizable como fuente de decretos, pero sin feed: habría que raspar la portada. El Ministerio de Gobernación pasó a llamarse Ministerio del Interior (ley 2023, según búsqueda); dominio vigente NO encontrado. Probados: migob.gob.ni no probado en vivo, mininter.gob.ni no existe en DNS.

## HAITÍ (prioridad)
| Rol | URL | Resultado | Feed | Última publicación |
|---|---|---|---|---|
| Le Moniteur | https://lejournal.gouv.ht/ | DNS ENOTFOUND | — | — (no se halló otro dominio en vivo) |
| Primature | https://primature.gouv.ht/ | carga (200 inferido) | https://primature.gouv.ht/feed/ RSS 2.0, 10 entradas | 10/02/2025 (feed y portada). NO SIRVE: ~21 meses. La portada mostró un video con título del 19/11/2026, pero las fechas del sitio son inconsistentes y hay texto spam inyectado ("mega888"): indicio de sitio comprometido |
| PNH | https://www.pnh.ht/ | DNS EAI_AGAIN (fallo transitorio, reintentar) | — | — |
| CPT | https://www.cpt.ht/ | DNS ENOTFOUND | — | — |

Antecedente por búsqueda (prensa, no oficial): decreto de libertad de expresión adoptado 18/12/2025 y publicado en Le Moniteur el 31/12/2025 (CPJ); estado de emergencia de tres meses en agosto de 2025. Haití queda SIN FUENTE UTILIZABLE verificada.

## MÉXICO
| Rol | URL | Resultado | Feed | Última |
|---|---|---|---|---|
| DOF | https://www.diariooficial.gob.mx/ | carga | https://www.diariooficial.gob.mx/sumario.xml: 16 ítems, sin pubDate, campo valueDate | edición matutina 20/11/2026. SIRVE |
| SSPC | https://www.gob.mx/sspc | carga | sin RSS visible | comunicado 20/11/2026. SIRVE |
| Segob prensa | https://www.gob.mx/segob/prensa | HTTP 404 | — | — |
| Presidencia | https://www.gob.mx/presidencia/prensa | HTTP 404 | — | — |
| Senado | https://comunicacion.senado.gob.mx/ | HTTP 403 | — | no establecida |
| Cámara de Diputados | https://www.diputados.gob.mx/ | ECONNREFUSED 201.147.98.82:443 (también /rss.xml) | — | — |

## GUATEMALA
| Rol | URL | Resultado | Feed | Última |
|---|---|---|---|---|
| Diario de C.A. | https://www.diariodecentroamerica.gob.gt/ ; https://www.diariooficial.gob.gt/ ; https://dca.gob.gt/ | DNS ENOTFOUND (los dos primeros); dca.gob.gt HTTP 403 | — | no establecida |
| Congreso | https://www.congreso.gob.gt/ | respuesta vacía de la herramienta, no concluyente | — | no establecida |
| Mingob | https://www.mingob.gob.gt/ | carga | sin RSS visible | 19/11/2026 (tres notas). SIRVE |

## BELICE
| Rol | URL | Resultado | Feed | Última |
|---|---|---|---|---|
| Press Office | https://www.pressoffice.gov.bz/ | carga | sin RSS visible | Cabinet Release 19/11/2026. SIRVE |
| National Assembly | https://www.belizenationalassembly.gov.bz/ | DNS ENOTFOUND | — | — |
| Gaceta (Belize Gazette), Ministerio de Seguridad Nacional | no probados | — | — | VACÍO: no se intentó |

## EL SALVADOR
| Rol | URL | Resultado |
|---|---|---|
| Diario Oficial | https://www.diariooficial.gob.sv/ | error de certificado: "unable to verify the first certificate" |
| Asamblea | https://www.asamblea.gob.sv/ | HTTP 403 |
| PNC | https://www.pnc.gob.sv/ | HTTP 403 |
| Presidencia | https://www.presidencia.gob.sv/ | HTTP 403 |
Sin fecha establecida en ninguno. Resultado: sin fuente verificada en vivo (los 403 pueden ser bloqueo a la herramienta).

## HONDURAS
| Rol | URL | Resultado |
|---|---|---|
| Congreso | https://www.congresonacional.hn/ | error de certificado: el host con "www." no figura en el certificado (sólo congresonacional.hn sin www; no reprobado en vivo) |
| Presidencia | https://presidencia.gob.hn/ | HTTP 403 |
| Diario oficial | https://www.diariooficial.gob.hn/ | DNS ENOTFOUND |
| Seguridad | https://www.sbs.gob.hn/ | DNS ENOTFOUND (dominio correcto no hallado) |
| La Gaceta | https://www.lagaceta.hn/ | carga, pero NO se pudo establecer que sea el organismo oficial; muestra noticias del 17/11/2026 y la local más reciente del 5/10/2026. Identidad dudosa: no cuenta |
| La Tribuna | https://www.latribuna.hn/ | HTTP 403 (es prensa, probado por error) |
Sin fuente utilizable verificada.

## COSTA RICA
| Rol | URL | Resultado | Feed | Última |
|---|---|---|---|---|
| Imprenta Nacional (La Gaceta) | https://www.imprentanacional.go.cr/ | carga, sección de noticias sin renderizar | sin RSS | pie dice "última modificación del portal 20/11/2026"; fecha de la última Gaceta no establecida |
| Presidencia | https://www.presidencia.go.cr/ | carga | sin RSS | noticias sin fecha visible; fecha no establecida (sólo inferencia por nombre de archivos, no vale) |
| Asamblea | https://www.asamblea.go.cr/ | ECONNREFUSED 196.40.23.181:443 | — | — |
| Min. Seguridad Pública | no probado | — | — | VACÍO |
Sin fuente que cumpla la regla de fecha.

## PANAMÁ
| Rol | URL | Resultado | Feed | Última |
|---|---|---|---|---|
| Asamblea | https://www.asamblea.gob.pa/ | carga | sin RSS visible | 19/11/2026 15:29. SIRVE |
| Minseg | https://minseg.gob.pa/ | carga | sin RSS visible | 12/11/2026. SIRVE |
| Gaceta Oficial | https://www.gacetaoficial.gob.pa/ | respuesta vacía, no concluyente | — | no establecida |
| Presidencia | https://www.presidencia.gob.pa/ | respuesta vacía, no concluyente | — | no establecida |

## CUBA
| Rol | URL | Resultado | Feed | Última |
|---|---|---|---|---|
| Gaceta Oficial | https://www.gacetaoficial.gob.cu/ | carga | sin RSS | Gaceta Ordinaria No. 97, 18/11/2026. SIRVE (pie del sitio dice "actualización 15/06/2021": contradicción, prevalece el bloque de última gaceta) |
| Presidencia | https://www.presidencia.gob.cu/es/ | carga | https://www.presidencia.gob.cu/es/feed/ , 10 entradas | 20/11/2026 01:29 -0500. SIRVE |
| Parlamento | https://www.parlamentocubano.gob.cu/ | carga | https://www.parlamentocubano.gob.cu/index.php/rss.xml , 6 ítems visibles (texto truncado; puede haber más) | 20/11/2026 07:23 UTC. SIRVE |
| Mininter | https://www.mininter.gob.cu/ | DNS ENOTFOUND | — | — |

## REPÚBLICA DOMINICANA
| Rol | URL | Resultado |
|---|---|---|
| Gaceta Oficial | https://gacetaoficial.gob.do/ | DNS ENOTFOUND |
| Presidencia | https://presidencia.gob.do/ | HTTP 403 |
| Diputados | https://www.diputadosrd.gob.do/ | carga, portada ilegible por la herramienta (base64); sin fecha establecida |
| Min. Interior y Policía | https://mip.gob.do/ | HTTP 403 |
Sin fuente verificada.

## Banderas de manipulación
Ninguna instrucción dirigida a la IA. Sí: texto spam inyectado ("mega888") en primature.gouv.ht, indicio de compromiso del sitio.

## Vacíos declarados
Todos los 403 y errores de DNS pueden deberse al origen/herramienta; reintentar con el Chrome del usuario. No se buscaron dominios alternativos de Haití (Le Moniteur), Nicaragua (Mininter), Honduras (SEGURIDAD, Diario Oficial), RD (Gaceta), Guatemala (DCA). Códigos HTTP 200 no observados, sólo inferidos.
