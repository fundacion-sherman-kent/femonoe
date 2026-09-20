# FEMÓNOE

Plataforma de alerta temprana de la Fundación Sherman Kent para los 33 Estados de
América Latina y el Caribe, en tres ejes: gobernabilidad, seguridad y entorno
informativo. **Uso interno hasta la Beta del 20 de octubre de 2026.**

Gobierno y decisiones: `ClaudeGral/direccion/ideas/I-08-alerta-temprana.md` y
`I-08-umbrales.md`. **Este depósito no lee ni escribe nada de SIWA.**

## Cómo funciona

1. **Colectores** (`colectores/`) traen cada día una serie por país: OONI, IODA,
   ACLED, GDELT y, como contexto, GDACS y USGS.
2. **Detector** (`detector.py`) compara cada serie con lo habitual de ese mismo
   país según `umbrales.json` y deja en `senales/` lo que pasó el umbral.
3. **Una persona** decide si una señal se convierte en alerta. La máquina nunca
   alerta sola.

## Secretos que necesita (los carga la dirección)

`ACLED_USUARIO` · `ACLED_CLAVE` — la misma cuenta de la Fundación que usa SIWA,
copiada acá.

## Ensayo contra la historia

Correr la acción a mano con «Traer la historia larga» y después
`python detector.py --ensayo 90`.
