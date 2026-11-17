# Fuentes de recolección diaria — Bahamas (BHS) y Guyana (GUY)

Fecha de la verificación: 17/11/2026. Método: pedido en vivo a cada dirección con la herramienta de lectura web; las cifras de «piezas en siete días» son lo que se pudo contar sobre portada o feed, y se aclara cuando es piso y no total. Todo lo marcado «confirmada en vivo» se abrió hoy; lo demás no.

Limitación de la herramienta: la lectura web resume las páginas y no siempre muestra fechas ni enlaces RSS escondidos en el código. «Sin RSS hallado» significa que no apareció, no que no exista. Verificar con `curl` desde la PC antes de cablear el robot.

---

## GUYANA (GUY)

| Fuente | Qué publica | Dirección | RSS | Piezas en 7 días | Rótulo |
|---|---|---|---|---|---|
| Kaieteur News | Diario nacional; política, crimen, petróleo, Esequibo | https://www.kaieteurnewsonline.com/ | Sí: `/feed/` (RSS 2.0, 25 ítems, todos del 17/11) | 25 en un solo día; el feed topa en 25, así que son cientos por semana | Confirmada en vivo |
| Guyana Chronicle | Diario estatal (línea del gobierno) | https://guyanachronicle.com/ | Sí: `/feed/` (RSS 2.0, 10 ítems en una hora del 17/11) | El feed topa en 10; no se pudo contar la semana. Piso: 10 | Confirmada en vivo |
| Guyana Times | Diario privado, cercano al oficialismo | https://guyanatimesgy.com/ | Sí: `/feed/` (RSS 2.0, 10 ítems en 35 min del 17/11) | El feed topa en 10; no se pudo contar la semana. Piso: 10 | Confirmada en vivo |
| News Room Guyana | Portal digital; crimen, política, petróleo | https://newsroom.gy/ | `/feed/` y `/feed` dan 404; `?feed=rss2` devuelve HTML. Sin RSS hallado | Aprox. 80 notas únicas en la portada del 11 al 17/11 (15, 21, 7, 12, 9, 11, 5 por día) | Confirmada en vivo (sin RSS) |
| Demerara Waves | Portal digital; política, justicia, seguridad | https://www.demerarawaves.com/ | Sí: `/feed/` (RSS 2.0, 10 ítems del 15 al 17/11) | Unas 4 por día; extrapolado, 25 a 30 por semana | Confirmada en vivo (solo el feed; la portada no se abrió) |
| Department of Public Information (DPI) | Comunicados del gobierno, Presidencia, ministerios, policía | https://dpi.gov.gy/ | Sí: `/feed/` (RSS 2.0, 4 ítems del 16/11) | La portada muestra unos 9 comunicados del 11 al 16/11. Estimado: 10 a 20 por semana | Confirmada en vivo |
| Guyana Police Force | Página institucional; secciones «News Release», «Wanted», «Missing» | https://guyanapoliceforce.gy/ | `/feed/` da 404. Sin RSS hallado | 0 confirmadas: las secciones de novedades llegaron vacías y sin fechas | Confirmada en vivo la página; **la cadencia no se pudo verificar** |
| Ministerio de Asuntos Internos (vía de los partes policiales) | Comunicados de seguridad | https://moha.gov.gy/press-releases/ | No probado | No contado | Sin verificar (apareció en búsqueda, no se abrió) |
| Telecommunications Agency (TA) | Regulador técnico de telecomunicaciones | https://www.telecoms.gov.gy/ | Sin RSS hallado | Prácticamente 0: la sección de avisos tiene un solo ítem, de 2021 | Confirmada en vivo |
| Public Utilities Commission (PUC) | Regulador de agua, electricidad y telecomunicaciones; tiene comunicados de telecom (agosto 2026: cables en postes) | https://puc.org.gy/ | Sin RSS hallado | 0 o 1 por semana (dos titulares sin fecha) | Confirmada en vivo |
| GECOM (Comisión Electoral de Guyana) | Comunicados, licitaciones, registros | https://gecom.org.gy/ | `/feed/` da 404. Sin RSS hallado | 2 en el mes (dos del 10/11, uno del 26/10); aviso de migración de datos en curso | Confirmada en vivo |
| Oficina del Presidente / OPM | Gobierno | https://opm.gov.gy/ | No probado | No contado | **No lo pude verificar** (error 500) |
| Official Gazette | Gaceta oficial | https://www.officialgazette.gov.gy/ | No probado | No contado | **No lo pude verificar** (redirección 307 que la herramienta no siguió) |

### Nombre real del regulador de telecomunicaciones de Guyana

- El organismo vigente es la **Telecommunications Agency (TA)**, sitio `telecoms.gov.gy`. La propia página lo rotula así en cabecera y pie. La premisa del pedido («tampoco es una Telecommunications Agency») **no coincide con lo hallado**: sí existe con ese nombre. Lo que no existe es una «Guyana National Telecommunications Authority»: solo la menciona una enciclopedia generada por IA, y no debe usarse.
- La **PUC** es un regulador distinto que también tiene competencia en telecom (tarifas y consumidores). Para volumen, ninguno de los dos sirve.

### Contexto relevante hallado de paso (no solicitado)

- **Stabroek News cerró.** Anunció el cierre el 13/2/2026 y salió por última vez el 14 o 15/3/2026 (las fuentes difieren). Su dominio sigue respondiendo con la portada congelada en marzo de 2026. Si alguna lista vieja lo incluye, hay que sacarlo. Fuentes: https://www.clickorlando.com/news/2026/03/15/a-blow-to-caribbean-democracy-as-stabroek-news-and-newsday-papers-fold-after-social-media-shift/ ; https://kaieteurnewsonline.com/2026/03/15/a-sad-day-for-guyana/
- Hay un hecho vivo para el eje de gobernabilidad que aparece en el feed de Demerara Waves del 15 al 17/11: audiencia de extradición del líder de la oposición (Mohamed) y pedido de que participe en sesiones parlamentarias desde prisión. No se profundizó.
- El 17/11 hubo noticias del hundimiento del MV Barima y de la quinta unidad flotante de petróleo (FPSO); sirven de prueba de que las tres familias de prensa mueven volumen real.

---

## BAHAMAS (BHS)

| Fuente | Qué publica | Dirección | RSS | Piezas en 7 días | Rótulo |
|---|---|---|---|---|---|
| The Tribune | Diario nacional; crimen, política, economía | https://www.tribune242.com/ | `/feed/` y `/rss/` dan 404. Sin RSS hallado (la portada ofrece alertas por correo) | 20 notas únicas del 11 al 17/11 en la portada (piso; hay más detrás) | Confirmada en vivo (sin RSS) |
| The Nassau Guardian | Diario nacional | https://thenassauguardian.com/ | `/feed/` y `/feed`: error 429 (límite de pedidos) en todos los intentos. **No lo pude verificar** | La portada cargó, sin fechas; no se pudo contar | Portada confirmada en vivo; RSS **sin verificar** |
| Our News (ournews.bs) | Portal de noticias; mezcla notas locales y de agencia regional (aparecen notas de Jamaica) | https://ournews.bs/ | Sí: `/feed/` (RSS 2.0, 10 ítems del 16 al 17/11) | 37 notas únicas del 11 al 17/11 en portada, algunas no bahameñas | Confirmada en vivo (portada y feed devolvieron resultados distintos en pedidos separados; el segundo pedido de portada dio error 500) |
| Magnetic Media | Portal; sociedad, cultura, salud, comunicados | https://magneticmediatv.com/ | Sí: `/feed/` (RSS 2.0, 10 ítems del 31/10 al 13/11) | Unas 5 por semana | Confirmada en vivo |
| Eyewitness News (ewnews.com) | Portal de noticias | https://ewnews.com/ | `/feed` da 403; la portada también da 403 | No contado | **No lo pude verificar** (bloquea el acceso automatizado) |
| Oficina del Primer Ministro (OPM) | Comunicados del gobierno, relaciones exteriores | https://opm.gov.bs/ | Sí: `/feed/` (RSS 2.0, 5 ítems del 14 al 17/11) y `/category/press-office/press-release/feed/` (apareció en búsqueda, no se abrió) | Unas 5 a 8 por semana en esta racha | Confirmada en vivo (feed principal) |
| Bahamas Information Services / portal del gobierno | Servicio de información del gobierno | https://www.bahamas.gov.bs/ | No probado | No contado | **No lo pude verificar** (error 403) |
| Royal Bahamas Police Force | Parte de crimen diario, comunicados, personas buscadas y desaparecidas | https://www.royalbahamaspolice.org/ | Sin RSS hallado | La portada cargó con dos ítems sin fecha (reclutas y Día del Recuerdo); la página de noticias `/news/policenews/` da 403. **Cadencia no verificada.** Según el sitio, el parte de crimen se publica a diario entre las 6 y las 8 | Portada confirmada en vivo; cadencia **sin verificar** |
| URCA — Utilities Regulation and Competition Authority | Regulador de comunicaciones electrónicas y electricidad | https://urcabahamas.bs/ | Sin RSS hallado | Prácticamente 0 a 1 por semana | Confirmada en vivo (el dominio `urcabahamas.com` es el viejo y no cargó) |
| Parliamentary Registration Department (PRD) | Autoridad electoral de hecho (no hay comisión independiente; los observadores de CARICOM y la Commonwealth recomendaron crearla) | Sin dirección hallada | — | — | **Falta encontrarla**: ninguna búsqueda devolvió el dominio oficial |
| Gaceta oficial de Bahamas | Gaceta | Sin dirección hallada | — | — | **Falta encontrarla** |

### Nombre real del regulador de telecomunicaciones de Bahamas

- **Utilities Regulation and Competition Authority (URCA)**, sitio `urcabahamas.bs`. Confirmado: la «Telecommunications Authority» de las listas viejas no es el organismo vigente. Su alcance incluye electricidad desde 2015 y gas natural desde 2024.

### Contexto de paso

- Elecciones generales del 12/5/2026 (registro cerrado el 8/4; escrutinio criticado por falta de preparación del PRD según el informe de observadores de CARICOM del 6/8/2026). Fuente: https://canadacaribbeaninstitute.org/2026/08/27/caricom-election-observers-recommend-campaign-finance-independent-prd/
- El 17/11/2026 la OPM y The Tribune informan un acuerdo de límite marítimo entre Bahamas y las Islas Turcas y Caicos.

---

## Lo que NO encontré

- **Guyana:** feed de News Room Guyana (probé `/feed/`, `/feed`, `?feed=rss2`); feed de la Guyana Police Force y de GECOM (404); ninguna cadencia verificable de la policía (la sección de novedades llegó vacía); la OPM de Guyana y la Gaceta Oficial no abrieron; no probé Newsource, Village Voice ni los hilos de Facebook de la policía. Newsource (`newssourcegy.com`) dio error 500 en el feed.
- **Bahamas:** el RSS del Nassau Guardian (429), la portada y el feed de Eyewitness News (403), el portal del gobierno (403) y la página de noticias de la policía (403); el dominio de la Parliamentary Registration Department; la gaceta; los partes de crimen diario de la RBPF como serie con fechas.
- **No pude contar a ojo con fechas ciertas** las portadas de Tribune y Nassau Guardian: la herramienta devolvió fechas inferidas de las direcciones. Las cifras son piso.
- **Redes sociales de la policía** (la RBPF remite a Facebook): no se evaluaron, fuera de alcance de la lectura.
- Cualquier fecha o cifra de este archivo viene de una lectura resumida; no la tomé como definitiva sin una segunda lectura con `curl`.

## Recomendación: qué incorporar primero

**Guyana (ordenadas)**
1. **Kaieteur News** `/feed/` — volumen alto, RSS limpio, cubre crimen y Esequibo. Sirve como continuidad diaria.
2. **Demerara Waves** `/feed/` — cadencia moderada, perfil político y de seguridad, voz independiente del oficialismo.
3. **Guyana Chronicle** o **Guyana Times** `/feed/` — alto volumen, pero ambos están alineados con el gobierno; sumar solo uno y rotularlo para no sesgar el eje de gobernabilidad. News Room Guyana tiene el mayor volumen (unas 80 notas en la semana) pero no tiene RSS: queda como candidata a rasqueo de portada, no a feed.
   - Descartar Stabroek News (cerrado) y las páginas de GECOM, PUC y TA (volumen casi nulo).

**Bahamas (ordenadas)**
1. **Our News** `/feed/` — es la que más volumen mostró (37 notas en la semana); con la salvedad de que mezcla notas regionales y habría que filtrar por Bahamas.
2. **OPM Bahamas** `/feed/` — comunicados oficiales de gobierno con RSS limpio y buen ritmo reciente.
3. **Magnetic Media** `/feed/` — RSS limpio pero flojo (unas 5 por semana); sumar solo si se necesita más variedad.
   - **The Tribune** tiene 20 o más notas por semana pero sin RSS: candidata a rasqueo de portada. Es la mejor fuente real de crimen en Bahamas; sin ella, el problema del máximo histórico en 0 no se resuelve con estas fuentes.

**Advertencia de fondo:** para Bahamas, lo que se encontró con RSS suma unas 40 a 50 piezas por semana y mucha es ajena a violencia. Es poco probable que eso, por sí solo, saque la serie de violencia del piso de 8. El cuello de botella real es **crimen diario de la Tribune, el Nassau Guardian y la policía**, que no pude abrir como feed. Eso es lo que hay que resolver desde la PC con `curl`.
