// FEMÓNOE · buzón de WhatsApp — receptor en Cloudflare Workers (plan gratuito).
//
// Por qué existe: la API oficial de WhatsApp (Cloud API) entrega los mensajes que
// recibe el número de la Fundación a una dirección web (webhook). El robot de
// GitHub no puede recibir nada por sí mismo: sólo sale a buscar. Este receptor
// guarda cada mensaje unos días y el robot los retira cada cuatro horas.
//
// Qué recibe: sólo lo que las personas reenvían al número del buzón. No lee
// ningún canal ni ningún chat: es la vía oficial y permitida.
//
// Seguridad:
//  - Meta firma cada envío con el secreto de la app: se comprueba la firma y lo
//    que no está firmado se descarta.
//  - El robot retira los mensajes con una clave propia (ROBOT_CLAVE).
//  - Los mensajes caducan solos a los 7 días aunque nadie los retire.
//
// Secretos del Worker (se cargan en Cloudflare, nunca en el código):
//   VERIFY_TOKEN  frase que se pone igual en Meta al dar de alta el webhook
//   APP_SECRET    secreto de la app de Meta
//   ROBOT_CLAVE   clave con la que el robot de FEMÓNOE retira los mensajes
// Almacenamiento: espacio KV llamado BUZON.

const SIETE_DIAS = 7 * 24 * 3600;

async function firmaValida(request, cuerpo, secreto) {
  const firma = request.headers.get("X-Hub-Signature-256") || "";
  const clave = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secreto), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = await crypto.subtle.sign("HMAC", clave, new TextEncoder().encode(cuerpo));
  const esperada = "sha256=" + [...new Uint8Array(mac)].map(b => b.toString(16).padStart(2, "0")).join("");
  return firma.length === esperada.length && firma === esperada;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 1 · Alta del webhook: Meta pregunta y el receptor responde con el desafío.
    if (request.method === "GET" && url.pathname === "/webhook") {
      const ok = url.searchParams.get("hub.mode") === "subscribe" &&
                 url.searchParams.get("hub.verify_token") === env.VERIFY_TOKEN;
      return ok ? new Response(url.searchParams.get("hub.challenge"))
                : new Response("no", { status: 403 });
    }

    // 2 · Llega un mensaje: se comprueba la firma y se guarda.
    if (request.method === "POST" && url.pathname === "/webhook") {
      const cuerpo = await request.text();
      // diagnóstico: se anota cada llegada, sin guardar el contenido rechazado
      const firmaOk = await firmaValida(request, cuerpo, env.APP_SECRET);
      await env.BUZON.put("diag:ultima_llegada", JSON.stringify({
        hora: new Date().toISOString(), firma_valida: firmaOk, bytes: cuerpo.length,
        campo: (() => { try { return JSON.parse(cuerpo).entry[0].changes[0].field; } catch (e) { return null; } })(),
      }), { expirationTtl: SIETE_DIAS });
      if (!firmaOk) {
        return new Response("firma inválida", { status: 401 });
      }
      const datos = JSON.parse(cuerpo);
      for (const entrada of datos.entry || []) {
        for (const cambio of entrada.changes || []) {
          for (const m of (cambio.value && cambio.value.messages) || []) {
            await env.BUZON.put(`msg:${m.id}`, JSON.stringify({
              id: m.id,
              remitente: m.from,
              fecha: m.timestamp,
              tipo: m.type,
              reenviado: !!(m.context && (m.context.forwarded || m.context.frequently_forwarded)),
              texto: (m.text && m.text.body) || (m.image && m.image.caption) || (m.video && m.video.caption) || "",
              contexto: m.context || null,   // para la prueba: ver si conserva el canal de origen
            }), { expirationTtl: SIETE_DIAS });
          }
        }
      }
      return new Response("ok");   // Meta exige responder rápido con 200
    }

    // 3 · El robot retira lo pendiente y lo borra.
    if (request.method === "POST" && url.pathname === "/retirar") {
      if (request.headers.get("Authorization") !== `Bearer ${env.ROBOT_CLAVE}`) {
        return new Response("no", { status: 403 });
      }
      const lista = await env.BUZON.list({ prefix: "msg:" });
      const salida = [];
      for (const k of lista.keys) {
        const v = await env.BUZON.get(k.name);
        if (v) salida.push(JSON.parse(v));
        await env.BUZON.delete(k.name);
      }
      return Response.json({ mensajes: salida });
    }

    // 4 · Diagnóstico para la Oficina: cuándo llegó lo último y si la firma era válida.
    if (request.method === "POST" && url.pathname === "/estado") {
      if (request.headers.get("Authorization") !== `Bearer ${env.ROBOT_CLAVE}`) {
        return new Response("no", { status: 403 });
      }
      const pendientes = (await env.BUZON.list({ prefix: "msg:" })).keys.length;
      return Response.json({ ultima_llegada: JSON.parse((await env.BUZON.get("diag:ultima_llegada")) || "null"), pendientes });
    }

    return new Response("FEMÓNOE · buzón", { status: 404 });
  },
};
