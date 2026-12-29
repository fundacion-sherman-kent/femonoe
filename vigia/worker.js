// FEMÓNOE · vigía de organismos — Cloudflare Workers, plan gratuito.
//
// POR QUÉ EXISTE. La Oficina midió el 2/10/2026 que de las veinticuatro
// autoridades electorales de la región **ninguna publica RSS**, y que quince
// tienen sitio alcanzable. Hasta hoy nadie las miraba: la casa decía que
// vigilaba y no vigilaba. Este Worker las mira cada pocos minutos.
//
// QUÉ ES Y QUÉ NO ES. Es un **alambre de trampa**, no un juez. Dice «algo se
// movió en el sitio del Tribunal Supremo de Elecciones», y nada más. No dice
// qué se movió ni si importa: eso lo decide `colectores/vigia.py`, que lee el
// texto y lo compara. La división no es prolijidad —es el límite del plan
// gratuito: el Worker tiene **10 ms de CPU por corrida**, que alcanzan para
// pedir y resumir, no para leer. Y es también la regla de la casa: se
// automatiza el proceso, nunca el juicio.
//
// CÓMO CABE EN EL PLAN GRATUITO. Los números son de la documentación de
// Cloudflare, leída el 2/10/2026:
//
//   100.000 pedidos por día ...... el barrido usa 720 corridas × 1 sitio = 720
//   50 subpedidos por corrida .... usa 1
//   10 ms de CPU por corrida ..... de ahí que vaya UN sitio por corrida y no
//                                  tres: la huella de titulares pasa dos
//                                  expresiones regulares sobre hasta 300 kB, y
//                                  es lo más caro que hace el Worker. Con un
//                                  sitio por corrida cada dos minutos, el
//                                  padrón de quince queda barrido entero cada
//                                  media hora.
//   1.000 escrituras KV por día .. el sello de barrido se escribe una corrida
//                                  de cada cinco (144 por día) y un sitio sólo
//                                  CUANDO CAMBIA. En régimen normal eso es un
//                                  puñado. Si algún día aprieta, lo que se
//                                  achica es la frecuencia, nunca el estándar.
//
// SI UNA CORRIDA SE PASA DE CPU, Cloudflare la mata. No se puede atrapar, y por
// eso el estado se escribe **después** de calcular: una corrida muerta no
// corrompe nada, pierde su turno y el barrido siguiente lo repite. Para que el
// defecto no quede invisible, `/estado` muestra cuándo se miró cada organismo
// por última vez: si uno nunca se actualiza, es que su huella no entra en el
// presupuesto, y se lo pasa a la revisión diaria.
//
// Pasar de un límite no cobra: la operación falla con error. Por eso esta capa
// no necesita medio de pago, que es la condición que la dirección fijó el
// 24/9/2026.
//
// EL RUIDO, QUE ERA EL PROBLEMA REAL, Y CÓMO SE RESOLVIÓ MIDIENDO. El primer
// diseño resumía el cuerpo crudo. Medido el 2/10/2026 con tres pasadas
// separadas un minuto (`ensayo_huella.py`), eso falla: **sólo 3 de 15** sitios
// tienen el cuerpo quieto. Los otros doce mueven un byte en cada carga —la
// hora, un contador, un testigo de sesión— y el alambre habría sonado todo el
// día. Se ensayaron cuatro huellas y ganó la que mide lo único que importa:
//
//   cuerpo crudo ............ quieto en  3 de 15
//   cuerpo sin dígitos ...... quieto en  6 de 15
//   destinos de los enlaces .. quieto en 11 de 15
//   TITULARES ............... quieto en 13 de 15   ← la elegida
//
// «Titulares» es el conjunto ordenado de los títulos y de los textos de los
// enlaces. Un contador que sube no mueve ningún titular; una resolución nueva
// publicada, sí. El resultado no es una intuición: está en
// `vigia/ensayo-huella.json`.
//
// Quedan dos defensas más:
//   1. Se pide con If-None-Match / If-Modified-Since. Un 304 cuesta cero CPU y
//      cero escrituras, y es la respuesta normal de un sitio quieto. Tres
//      organismos dan cabecera y dos cortan en 304 —Bolivia entre ellos, que
//      con huella de contenido sale ruidoso y por cabecera sale limpio—.
//   2. Si un sitio cambia cuatro barridos seguidos, se lo declara RUIDOSO y
//      pasa a la revisión diaria de Python. Hoy el único candidato es la
//      República Dominicana, cuyo sitio alterna entre la portada y una
//      pantalla intermedia de protección: desde acá no es vigilable, y así
//      queda declarado.
//
// LO QUE ESTA CAPA NO PRUEBA. Que la huella *detecte* una publicación real: el
// ensayo probó lo contrario, que no se dispara sin motivo. La sensibilidad se
// mide contra una publicación conocida y hasta entonces es un vacío declarado.
//
// SE RETIRA EN DOS PASOS, a propósito. /novedades entrega y NO borra; /visto
// borra lo que el consumidor confirmó haber guardado. El buzón de WhatsApp
// retira y borra en un solo paso, y ahí una corrida caída pierde el mensaje.
// Acá no se repite.
//
// Secretos del Worker (se cargan en Cloudflare, nunca en el código):
//   ROBOT_CLAVE   clave con la que el robot de FEMÓNOE retira las novedades
// Almacenamiento: espacio KV llamado VIGIA, con una entrada por ORGANISMO y no
// por Estado: México lleva el INE y el instituto de Chihuahua, que comparten
// `iso3` y se distinguen por `clave`.

import { PADRON } from "./padron.js";

const POR_BARRIDO = 1;          // sitios por corrida — lo fija el techo de CPU
const TOPE_CUERPO = 300 * 1024; // se lee hasta acá, no el cuerpo entero
const TTL_NOVEDAD = 21 * 24 * 3600;
const CAMBIOS_PARA_RUIDOSA = 4;
const SELLO_CADA = 5;           // una corrida de cada cinco deja sello
const VENTANA_RAFAGA = 2 * 3600 * 1000;   // dos horas: lo que cuenta como racha
const MINIMO_TITULAR = 8;       // menos que esto no es un titular
const UA = "FEMONOE-vigia/0.1 (Fundacion Sherman Kent; +https://fundacionkent.org)";

const TOPE_PIEZA = 400;         // un titular mas largo que esto no es un titular
// Ni una expresión regular en el camino caliente: compilar la primera cuesta
// milisegundos que el plan gratuito no tiene (ver `limpiar`).

// La huella de titulares: el conjunto ordenado de los títulos y de los textos
// de los enlaces. Elegida por medición, no por intuición (ver cabecera).
//
// La huella del Worker **no tiene que coincidir** con ninguna que calcule
// Python: el Worker es el único que la produce y sólo la compara contra sí
// misma. Esa independencia evita toda una clase de defectos —la de las dos
// huellas que se creen iguales y no lo son, que ya costó una medición falsa en
// la señal de coordinación el 27/9/2026—.
// Saca las etiquetas y junta los espacios en UN solo recorrido. Con dos
// `replace` de expresión regular el peor organismo costaba 9,4 ms en frío
// —medido el 2/10/2026— contra un techo de 10. Así cuesta una fracción.
function limpiar(pieza) {
  let fuera = "";
  let dentro = false;        // dentro de una etiqueta
  let espacio = true;        // el último que se escribió fue un espacio
  for (let i = 0; i < pieza.length; i++) {
    const c = pieza.charCodeAt(i);
    if (c === 60) { dentro = true; continue; }          // <
    if (c === 62) { dentro = false; c2(); continue; }   // >
    if (dentro) continue;
    if (c === 32 || c === 9 || c === 10 || c === 13 || c === 160) { c2(); continue; }
    fuera += pieza[i];
    espacio = false;
  }
  function c2() { if (!espacio) { fuera += " "; espacio = true; } }
  return fuera.trim();
}

function titulares(texto) {
  // Barrido lineal, no expresión regular. **Medido el 2/10/2026**: con dos
  // expresiones regulares de cuantificador perezoso, el peor organismo del
  // padrón costaba **55 ms en proceso frío** contra un techo de 10. Tibio daba
  // 1 ms, y ahí estuvo la trampa: una corrida de cron casi siempre arranca en
  // frío, así que el caso frío ES el caso normal. El barrido con indexOf no
  // compila nada y no retrocede nunca.
  const t = texto.toLowerCase();   // así <A> y <a> son lo mismo, sin regex
  const crudas = new Set();
  const n = t.length;
  let i = 0;
  while (i < n) {
    const lt = t.indexOf("<", i);
    if (lt < 0) break;
    let cierre = null;
    const c = t.charCodeAt(lt + 1);
    if (c === 97) {                                   // la «a» de <a ...>
      const d = t.charCodeAt(lt + 2);
      if (d === 32 || d === 62 || d === 9 || d === 10 || d === 13) cierre = "</a";
    } else if (c === 104) {                           // la «h» de <h1>..<h4>
      const d = t.charCodeAt(lt + 2);
      if (d >= 49 && d <= 52) cierre = "</h" + t[lt + 2];
    }
    if (cierre === null) { i = lt + 1; continue; }
    const gt = t.indexOf(">", lt + 1);
    if (gt < 0) break;
    const cerrado = t.indexOf(cierre, gt + 1);
    if (cerrado < 0) { i = gt + 1; continue; }
    if (cerrado - gt <= TOPE_PIEZA) crudas.add(t.slice(gt + 1, cerrado));
    i = gt + 1;
  }
  const piezas = new Set();
  for (const pieza of crudas) {
    const limpia = limpiar(pieza);
    if (limpia.length > MINIMO_TITULAR) piezas.add(limpia);
  }
  return { texto: [...piezas].sort().join("\n"), cuantos: piezas.size };
}

async function resumen(cadena) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(cadena));
  return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
}

async function leerAcotado(respuesta) {
  const lector = respuesta.body.getReader();
  const trozos = [];
  let total = 0;
  while (total < TOPE_CUERPO) {
    const { done, value } = await lector.read();
    if (done) break;
    trozos.push(value);
    total += value.length;
  }
  try { await lector.cancel(); } catch (e) { /* ya cerrado */ }
  const todo = new Uint8Array(Math.min(total, TOPE_CUERPO));
  let i = 0;
  for (const t of trozos) {
    const n = Math.min(t.length, todo.length - i);
    if (n <= 0) break;
    todo.set(t.subarray(0, n), i);
    i += n;
  }
  // El corte en 300 kB es determinista, así que la huella queda estable: lo que
  // se pierde no es fiabilidad sino sensibilidad a lo que se publique por
  // debajo del corte. Hoy sólo dos organismos superan ese tamaño.
  return new TextDecoder("utf-8", { fatal: false }).decode(todo);
}

// Qué sitios toca esta corrida. Sale del reloj y no de un cursor guardado: así
// el barrido no gasta una escritura por corrida sólo para acordarse dónde iba.
function indice(ahora) {
  const tandas = Math.ceil(PADRON.length / POR_BARRIDO);
  return Math.floor(ahora / 120000) % tandas;      // 120000 ms = 2 minutos
}

function tanda(i) {
  return PADRON.slice(i * POR_BARRIDO, i * POR_BARRIDO + POR_BARRIDO);
}

async function mirar(sitio, env, ahora) {
  const clave = "est:" + sitio.clave;
  const previo = JSON.parse((await env.VIGIA.get(clave)) || "null") || {};
  const cab = { "User-Agent": UA };
  if (previo.etag) cab["If-None-Match"] = previo.etag;
  if (previo.modificado) cab["If-Modified-Since"] = previo.modificado;

  // Que el vigía MIRÓ y le cerraron la puerta se anota. Hasta el 2/10/2026 se
  // devolvía sin escribir nada, y entonces un organismo que rechaza al vigía se
  // veía en `/estado` exactamente igual que un organismo nunca mirado: ambos con
  // un guion. Eso no es una molestia de presentación —es no poder distinguir
  // «no vigilo» de «me cierran la puerta»—, y cuesta una escritura por barrido
  // sólo en los sitios que fallan, que en régimen normal son pocos.
  async function anotarFalla(resultado) {
    await env.VIGIA.put(clave, JSON.stringify({ ...previo, visto: ahora, resultado: resultado }));
    return { clave: sitio.clave, estado: resultado };
  }

  let r;
  try {
    r = await fetch(sitio.sitio, { headers: cab, redirect: "follow" });
  } catch (e) {
    return await anotarFalla("no respondió: " + String(e.name || e).slice(0, 40));
  }

  // 304: el propio organismo declara que no cambió. Cuesta cero y es la
  // respuesta esperada de un sitio quieto.
  if (r.status === 304) return { clave: sitio.clave, estado: "sin_cambio" };
  if (!r.ok) return await anotarFalla("HTTP " + r.status);

  const etag = r.headers.get("ETag") || "";
  const modificado = r.headers.get("Last-Modified") || "";

  // Si el organismo da cabecera de versión y coincide, no hace falta leer nada.
  if (etag && previo.etag && etag === previo.etag) return { clave: sitio.clave, estado: "sin_cambio" };
  if (!etag && modificado && previo.modificado && modificado === previo.modificado) {
    return { clave: sitio.clave, estado: "sin_cambio" };
  }

  // Un sitio declarado ruidoso ya no se resume: queda en vigilancia por
  // cabecera. Si no da cabeceras, no se lo mira más desde acá y lo toma la
  // revisión diaria de Python, que sí puede leer el texto.
  if (previo.ruidosa && !etag && !modificado) {
    return await anotarFalla("ruidosa y sin cabecera: no es vigilable desde acá");
  }

  let huella = previo.huella;
  let cuantos = previo.titulares;
  if (!previo.ruidosa) {
    const t = titulares(await leerAcotado(r));
    // Cero titulares no es «la portada quedó vacía»: es que no se pudo leer la
    // portada —una pantalla intermedia de protección, o una página que arma su
    // contenido con guiones en el navegador—. Vale SIEMPRE, no sólo cuando
    // antes había titulares: hasta el 2/10/2026 la primera mirada con cero
    // titulares guardaba una línea de base vacía, y entonces Paraguay y Perú
    // figuraban «vigilados» cuando su huella era el conjunto vacío y no iba a
    // cambiar nunca. **Ceguera disfrazada de vigilancia**, que es peor que no
    // vigilar, porque nadie va a ir a mirar lo que el tablero da por cubierto.
    if (t.cuantos === 0) {
      return await anotarFalla("sin titulares: desde acá no es vigilable");
    }
    huella = await resumen(t.texto);
    cuantos = t.cuantos;
    if (previo.huella && huella === previo.huella) {
      // El cuerpo es el mismo aunque la cabecera cambió: se guarda la cabecera
      // nueva para que el próximo barrido pueda cortar en el 304, y se informa
      // sin cambio. Es una escritura, y compra muchas.
      await env.VIGIA.put(clave, JSON.stringify({ ...previo, etag: etag, modificado: modificado, visto: ahora }));
      return { clave: sitio.clave, estado: "sin_cambio" };
    }
  }

  // «Cambios seguidos» cuenta ráfagas, no cambios de toda la vida. Un organismo
  // que publica una resolución por mes llegaría a cuatro en cuatro meses y
  // quedaría declarado ruidoso sin serlo. Así que el contador se reinicia si el
  // cambio anterior fue hace más de dos horas. Se resuelve con la marca de
  // tiempo que ya se guarda, y no con una escritura por barrido quieto: esas
  // serían 720 por día y el plan gratuito da 1.000.
  const encadena = previo.ultimo_cambio && (ahora - previo.ultimo_cambio) < VENTANA_RAFAGA;
  const seguidos = encadena ? (previo.cambios_seguidos || 0) + 1 : 1;
  const ruidosa = previo.ruidosa || seguidos >= CAMBIOS_PARA_RUIDOSA;
  const linea_de_base = !previo.huella && !previo.etag && !previo.modificado;
  await env.VIGIA.put(clave, JSON.stringify({
    etag: etag, modificado: modificado, huella: huella, titulares: cuantos,
    visto: ahora, resultado: linea_de_base ? "línea de base" : "cambió",
    cambios_seguidos: seguidos, ruidosa: ruidosa,
    ultimo_cambio: ahora, desde: previo.desde || ahora,
  }));

  // La primera mirada no es un cambio: es la línea de base.
  if (linea_de_base) return { clave: sitio.clave, estado: "linea_de_base" };
  // Un sitio ya declarado ruidoso no genera novedad: su cambio no dice nada.
  if (previo.ruidosa) return { clave: sitio.clave, estado: "cambio_en_ruidosa" };

  await env.VIGIA.put("nov:" + sitio.clave + ":" + new Date(ahora).toISOString(), JSON.stringify({
    clave: sitio.clave, iso3: sitio.iso3, organismo: sitio.nombre, sitio: sitio.sitio,
    cuando: new Date(ahora).toISOString(),
    // Para que Python sepa qué mirar y la Oficina qué declarar.
    motivo: (etag && previo.etag) ? "etag" : ((modificado && previo.modificado) ? "last-modified" : "cuerpo"),
    cambios_seguidos: seguidos,
    declarada_ruidosa: ruidosa && !previo.ruidosa,
  }), { expirationTtl: TTL_NOVEDAD });
  return { clave: sitio.clave, estado: "cambio", motivo: etag ? "etag" : "cuerpo" };
}

// El reloj dice **cada hora** y no se vuelve a tocar. La cadencia la decide el
// calendario, abajo.
//
// Antes decía "7 */2 * * *" y traía escrito «vuelve a `7 * * * *` el 1.º de
// noviembre, **y hay que cambiarlo también en `wrangler.toml`**». Eso es un
// paso manual con fecha, y un paso manual con fecha es un paso que alguien se
// olvida —y si los dos archivos no dicen exactamente lo mismo, Cloudflare
// despierta al Worker, el Worker no reconoce el reloj y no despierta a nadie,
// sin que nada se ponga en rojo—. Ahora el reloj es fijo y lo que cambia es la
// decisión de actuar, que vive en un solo lugar.
const CRON_DESPERTADOR = "7 * * * *";

// **Cada cuántas horas se despierta al robot. Ésta es la perilla, y está sola.**
//
// La dirección resolvió el 22/10/2026 quedarse en cada dos horas, sin fecha de
// vuelta. La razón está medida: del 16 al 20 de octubre, corriendo cada hora,
// la casa consumió 73 a 76 minutos de GitHub por día —unos 2.300 al mes contra
// una cuota gratuita de 2.000—, y cuando los minutos se acaban no se degrada
// nada: se para todo, la edición diaria y el buzón incluidos.
//
// Lo que se pierde es menos de lo que parece: **el detector evalúa siempre el
// día de ayer**, así que correr veinticuatro veces es re-evaluar lo mismo. Lo
// que cambia es cuánto tarda en verse una alerta nueva.
//
// Para cambiar la cadencia se cambia este número y nada más. El reloj de
// `wrangler.toml` dice «cada hora» y **no se toca**: antes la cadencia vivía en
// los dos archivos a la vez y había que acordarse de cambiar los dos, y si no
// decían exactamente lo mismo Cloudflare despertaba al Worker, el Worker no
// reconocía el reloj y no despertaba a nadie, sin que nada se pusiera en rojo.
// Pasa de 2 a 4 el 3/11/2026, por resolución de la dirección. La razón está
// medida y costó una caída: la cuota de 2.000 minutos es de la CUENTA, y en
// octubre la casa cerró en 1.989 —el 99,4 %— entre FEMÓNOE (1.440) y los
// otros dos depósitos con robots propios (549). Del 28 al 31 de octubre
// GitHub dejó de correr los trabajos y la plataforma estuvo caída cuatro
// días. A cada dos horas, noviembre proyectaba 2.438 minutos: 122 %.
const CADA_CUANTAS_HORAS = 4;

function tocaDespertar(cuando) {
  if (CADA_CUANTAS_HORAS <= 1) return true;
  return new Date(cuando).getUTCHours() % CADA_CUANTAS_HORAS === 0;
}

// La diaria, a las 09:11 UTC —las 6:11 en la Argentina—. El minuto 11 es
// impar a propósito: el barrido corre en los minutos pares y así los dos
// relojes no caen nunca en la misma corrida. Y va después de las 09:10 que
// pedía el reloj de GitHub, para no cambiarle la hora a nadie: SIWA corre
// entre las 5:40 y las 7:50 UTC y la diaria lee lo que SIWA dejó.
const CRON_DIARIA = "11 9 * * *";

function autorizado(request, env) {
  return request.headers.get("Authorization") === "Bearer " + env.ROBOT_CLAVE;
}

// ───────────────────────────────────────────────────────────────────────────
// EL SEGUNDO OFICIO DEL VIGÍA: DESPERTAR AL ROBOT DE GITHUB.
//
// POR QUÉ ESTÁ ACÁ. El reloj programado de GitHub en plan gratuito no entrega.
// Medido el 7/10/2026 sobre las corridas reales: GitHub crea entre siete y diez
// corridas programadas por día en el depósito **y no más, se le pida una por
// hora o seis por hora**. Las que faltan no llegan tarde: no se crean. Peor
// todavía, pedir más seguido le saca el turno al buzón, que es lo que responde
// a una persona que escribe.
//
// Este disparador, en cambio, entrega. Un pedido que un programa manda a mano
// —`workflow_dispatch`— no pasa por ese reparto: se atiende siempre. Y el reloj
// de Cloudflare sí cumple, que es lo mismo que ya hace cada dos minutos con el
// barrido.
//
// LO QUE NO HACE. No decide nada y no toca ningún dato: dice «corré». El juicio
// sigue donde estaba, en `detector.py` y en el panel. Se automatiza el proceso,
// nunca el juicio.
//
// SIN LLAVE NO ES UN ERROR. Mientras la dirección no cree la llave, `GH_TOKEN`
// no existe y esto no hace nada, en silencio y sin ensuciar el barrido. El
// vigía se despliega igual. Instructivo:
// `direccion/instructivos/llave-github-para-el-vigia.md`.
// **EL NOMBRE NO ES EL PROYECTO: ES DONDE CORREN LOS FLUJOS.** El 29/12/2026 el
// depósito se partió en dos y el motor terminó mudándose al público `femonoe`,
// donde las corridas no se cobran. En `femonoe-mensajes` quedan el archivo de
// mensajes, el buzón que lo escribe y el despliegue de los Workers.
//
// Durante unas horas esta línea apuntó al privado, y el día que se partió quedó
// pidiéndole a un depósito con Actions apagado: **el pedido daba 403 y la
// corrida no existía, en silencio.** De ahí la regla: el despertador apunta por
// nombre, así que **si un flujo se muda, esta línea se muda con él, antes** —
// nunca después, o queda una ventana donde nadie despierta a nadie.
//
// Lo que este despertador llama (horaria.yml, femonoe.yml) vive en el público.
// El buzón NO se despierta desde acá: tiene reloj propio en el privado.
const DESPERTAR_A = (flujo) =>
  "https://api.github.com/repos/fundacion-sherman-kent/femonoe"
  + "/actions/workflows/" + flujo + "/dispatches";

async function despertar(env, flujo) {
  if (!env.GH_TOKEN) {
    await env.VIGIA.put("diag:ultimo_despertar:" + flujo, JSON.stringify({
      cuando: new Date().toISOString(), estado: 0,
      detalle: "Sin llave de GitHub: el despertador está apagado.",
    }));
    return;
  }
  let estado = 0, detalle = "";
  try {
    const r = await fetch(DESPERTAR_A(flujo), {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + env.GH_TOKEN,
        "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        // GitHub rechaza el pedido sin esto, y el error que devuelve no lo dice.
        "User-Agent": "femonoe-vigia",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ref: "main" }),
    });
    estado = r.status;                       // 204 es el éxito, y no trae cuerpo.
    if (!r.ok) detalle = (await r.text()).slice(0, 200);
  } catch (e) {
    detalle = String(e).slice(0, 200);
  }
  // Se anota salga como salga. Un despertador que falla en silencio es
  // exactamente el defecto que esta capa vino a corregir.
  await env.VIGIA.put("diag:ultimo_despertar:" + flujo, JSON.stringify({
    cuando: new Date().toISOString(), estado, detalle, flujo,
  }));
}

export default {
  async scheduled(evento, env, ctx) {
    // Dos relojes, dos oficios. El de la hora en punto despierta al robot de
    // GitHub; el de cada dos minutos barre el padrón. Van separados porque son
    // trabajos distintos y porque así uno no puede comerse el CPU del otro.
    if (evento.cron === CRON_DESPERTADOR) {
      // `scheduledTime` y no el reloj del Worker: es la hora que Cloudflare dice
      // que tocaba, así que una invocación que arranque tarde no cambia de hora
      // ni se saltea su turno.
      const cuando = evento.scheduledTime || Date.now();
      if (!tocaDespertar(cuando)) return;
      return despertar(env, "horaria.yml");
    }
    if (evento.cron === CRON_DIARIA) return despertar(env, "femonoe.yml");

    const ahora = Date.now();
    const i = indice(ahora);
    const sitios = tanda(i);
    const hechos = [];
    for (const s of sitios) {
      try { hechos.push(await mirar(s, env, ahora)); }
      catch (e) { hechos.push({ clave: s.clave, estado: "error", detalle: String(e).slice(0, 120) }); }
    }
    // El sello del barrido. Sin esto la casa no puede PROBAR que vigila, y una
    // vigilancia que no se puede probar no se declara.
    if (i % SELLO_CADA === 0) {
      await env.VIGIA.put("diag:ultimo_barrido", JSON.stringify({
        cuando: new Date(ahora).toISOString(), mirados: hechos,
        padron: PADRON.length, tanda: i,
      }));
    }
  },

  async fetch(request, env) {
    const url = new URL(request.url);

    // Lo pendiente. Entrega y NO borra: el borrado es un segundo paso.
    if (request.method === "POST" && url.pathname === "/novedades") {
      if (!autorizado(request, env)) return new Response("no", { status: 403 });
      const lista = await env.VIGIA.list({ prefix: "nov:" });
      const salida = [];
      for (const k of lista.keys) {
        const v = await env.VIGIA.get(k.name);
        if (v) salida.push(Object.assign({ llave: k.name }, JSON.parse(v)));
      }
      return Response.json({ novedades: salida });
    }

    // Lo que el consumidor confirma haber guardado, se borra. Nada más.
    if (request.method === "POST" && url.pathname === "/visto") {
      if (!autorizado(request, env)) return new Response("no", { status: 403 });
      const cuerpo = await request.json();
      let borradas = 0;
      for (const l of (cuerpo.llaves || [])) {
        if (typeof l === "string" && l.startsWith("nov:")) { await env.VIGIA.delete(l); borradas++; }
      }
      return Response.json({ borradas: borradas });
    }

    // Estado, para que la Oficina pueda mirar la vigilancia y no creerle.
    if (request.method === "POST" && url.pathname === "/estado") {
      if (!autorizado(request, env)) return new Response("no", { status: 403 });
      const estados = [];
      for (const s of PADRON) {
        const v = JSON.parse((await env.VIGIA.get("est:" + s.clave)) || "null");
        estados.push({
          clave: s.clave, iso3: s.iso3, organismo: s.nombre,
          visto: (v && v.visto) ? new Date(v.visto).toISOString() : null,
          resultado: (v && v.resultado) || null, titulares: (v && v.titulares) || 0,
          ruidosa: !!(v && v.ruidosa), cambios_seguidos: (v && v.cambios_seguidos) || 0,
        });
      }
      return Response.json({
        ultimo_barrido: JSON.parse((await env.VIGIA.get("diag:ultimo_barrido")) || "null"),
        ultimo_despertar: {
          horaria: JSON.parse((await env.VIGIA.get("diag:ultimo_despertar:horaria.yml")) || "null"),
          diaria: JSON.parse((await env.VIGIA.get("diag:ultimo_despertar:femonoe.yml")) || "null"),
        },
        pendientes: (await env.VIGIA.list({ prefix: "nov:" })).keys.length,
        padron: estados,
      });
    }

    return new Response("FEMÓNOE · vigía de organismos", { status: 404 });
  },
};

// Se exportan para poder MEDIRLAS fuera del Worker (ver prueba.mjs). El límite
// de 10 ms de CPU no se puede comprobar desde Cloudflare sin desplegar, así que
// se mide antes, en Node, que usa el mismo motor de expresiones regulares.
export { titulares, resumen, indice, tanda, TOPE_CUERPO };
