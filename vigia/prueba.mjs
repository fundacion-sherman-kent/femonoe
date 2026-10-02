// Prueba del vigía fuera de Cloudflare.
//
// POR QUÉ. El plan gratuito da **10 ms de CPU por corrida** y Cloudflare mata
// la corrida que se pase, sin aviso que se pueda atrapar. No hay forma de
// comprobar ese techo desde el Worker: se comprueba antes, acá, en Node, que
// usa el mismo motor de expresiones regulares (V8). La medición de Node no es
// la de Cloudflare, pero sí dice el orden de magnitud: si acá un sitio tarda
// 40 ms, allá no entra.
//
// También comprueba lo segundo que no se puede suponer: que la huella de
// titulares que calcula ESTE código —no la de Python— queda quieta entre
// pasadas.
//
//   node prueba.mjs            una pasada: mide el costo de cada organismo
//   node prueba.mjs --quieta   dos pasadas: comprueba que la huella no se mueve

import { titulares, resumen, TOPE_CUERPO } from "./worker.js";
import { PADRON } from "./padron.js";

const UA = "FEMONOE-vigia/0.1 (Fundacion Sherman Kent; +https://fundacionkent.org)";
const TECHO_CPU = 10;   // ms, plan gratuito
const ESPERA = 60_000;

async function traer(url) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), 45_000);
  try {
    const r = await fetch(url, { headers: { "User-Agent": UA }, signal: c.signal });
    if (!r.ok) return { error: "HTTP " + r.status };
    const buf = new Uint8Array(await r.arrayBuffer());
    const corte = buf.subarray(0, Math.min(buf.length, TOPE_CUERPO));
    return { texto: new TextDecoder("utf-8", { fatal: false }).decode(corte), bytes: corte.length };
  } catch (e) {
    return { error: e.name };
  } finally {
    clearTimeout(t);
  }
}

async function pasada(etiqueta) {
  const salida = {};
  console.log("\n--- " + etiqueta);
  for (const s of PADRON) {
    const r = await traer(s.sitio);
    if (r.error) {
      console.log(`  ${s.iso3}  ${r.error}`);
      continue;
    }
    // Se mide SÓLO el trabajo que hace el Worker con CPU: la red no cuenta
    // contra el techo de Cloudflare, que mide tiempo de procesador.
    const t0 = process.hrtime.bigint();
    const t = titulares(r.texto);
    const h = await resumen(t.texto);
    const ms = Number(process.hrtime.bigint() - t0) / 1e6;
    salida[s.iso3] = { huella: h, titulares: t.cuantos, ms, kb: Math.round(r.bytes / 1024) };
    const veredicto = ms > TECHO_CPU ? "NO ENTRA" : (ms > TECHO_CPU * 0.5 ? "ajustado" : "entra");
    console.log(`  ${s.iso3}  ${String(salida[s.iso3].kb).padStart(4)} kB · `
      + `${String(t.cuantos).padStart(3)} titulares · ${ms.toFixed(2).padStart(6)} ms  ${veredicto}`);
  }
  return salida;
}

const una = await pasada("pasada 1 · costo de CPU por organismo");
const costos = Object.values(una).map(v => v.ms).sort((a, b) => a - b);
if (costos.length) {
  const peor = costos[costos.length - 1];
  const mediana = costos[Math.floor(costos.length / 2)];
  console.log("\n" + "=".repeat(62));
  console.log(`  Organismos medidos ......... ${costos.length} de ${PADRON.length}`);
  console.log(`  CPU mediana ................ ${mediana.toFixed(2)} ms`);
  console.log(`  CPU del peor caso .......... ${peor.toFixed(2)} ms`);
  console.log(`  Techo del plan gratuito .... ${TECHO_CPU} ms por corrida`);
  const fuera = Object.entries(una).filter(([, v]) => v.ms > TECHO_CPU).map(([k]) => k);
  console.log(fuera.length
    ? `  NO ENTRAN en el techo: ${fuera.join(", ")} — pasan a la revisión diaria.`
    : `  Todos entran en el techo, con un sitio por corrida.`);
  console.log("=".repeat(62));
}

if (process.argv.includes("--quieta")) {
  console.log(`\nEsperando ${ESPERA / 1000} s para la segunda pasada...`);
  await new Promise(r => setTimeout(r, ESPERA));
  const dos = await pasada("pasada 2 · ¿se movió la huella?");
  let quietas = 0, movidas = [];
  for (const k of Object.keys(una)) {
    if (!dos[k]) continue;
    if (dos[k].huella === una[k].huella) quietas++;
    else movidas.push(k);
  }
  console.log("\n" + "=".repeat(62));
  console.log(`  Huella quieta en ${quietas} de ${quietas + movidas.length} comparables`);
  if (movidas.length) console.log(`  Se movió sin publicar nada: ${movidas.join(", ")}`);
  console.log("=".repeat(62));
}
