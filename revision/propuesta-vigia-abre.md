# Propuesta sometida a disenso · Enganchar el vigía como serie que abre alerta

**Fecha:** 20/11/2026 · **Objeto:** cambio del detector, alcanza a los 33 Estados.

## La propuesta, en una línea

Incorporar `vigia_titulares_nuevos` a `umbrales.json["diarias"]` con `abre: true`,
familia `oficial`, con un piso a determinar — de modo que un salto en lo que
publican los organismos del propio Estado pueda **abrir** una alerta, y no sólo
acompañarla.

Hoy esa serie se recolecta y **no figura en `umbrales.json`**: ni abre ni mide
desvío. Sólo cinco series pueden abrir: `eventos_protesta`, `eventos_violencia`,
`cloudflare_cortes`, `cloudflare_deliberados` y `ooni_panel`.

## Por qué se propone

Cinco Estados no pueden producir una señal **nunca**. Corrida la regla exacta
del detector hacia atrás sobre 461 días, no fallan por lo mismo:

| Estado | Días que cruzan el piso | Días que pasan la regla entera | Pares de días seguidos |
|---|---|---|---|
| Guyana | 103 | 18 | **0** |
| Antigua y Barbuda | 2 | 2 | 0 |
| Santa Lucía | 2 | 0 | 0 |
| Bahamas | **0** | 0 | 0 |
| San Cristóbal y Nieves | **0** | 0 | 0 |

Guyana no es un Estado sin hechos: sus hechos son picos de un solo día, y el
detector exige persistencia de dos días **en la misma serie**. Bahamas y San
Cristóbal no registran un solo día sobre el piso en 461: GDELT no los ve.

## Dos salidas por regla, medidas y descartadas

1. **Ampliar la persistencia a «dos días dentro de 3».** Suma un Estado
   (Antigua, 0,8 señales/año) y sube el volumen **20 %** en los que ya señalan
   (ARG 11→16, BRA 13→18, BOL 9→13). No destraba Guyana.
2. **Exigir corroboración de otra familia el mismo día en vez de persistencia.**
   Baja de **27 Estados que señalan a 14**, y de 3,8 a 0,7 señales por semana.

## El estado real del instrumento que se propone enganchar

Esto es lo que hay que mirar, y no favorece a la propuesta:

- La serie **arranca el 2/10/2026**: 32 días distintos de historia.
- Tiene fila en **12 de los 33 Estados**; sólo **7** registraron alguna vez un
  valor mayor que cero.
- De los cinco Estados que motivan el cambio: **Bahamas** tiene 6 días con valor
  (máximo 2); **Guyana** tiene 11 días, **todos en cero** (su fuente se incorporó
  hoy); **San Cristóbal, Antigua y Santa Lucía no tienen ninguna fila**.
- Los valores son heterogéneos de un modo que importa: Bahamas llega a 2 y
  México a 77, Belice a 67. El mismo piso no significa lo mismo en los dos.
- La familia `oficial` se declaró el 7/10/2026 y **madura el 6/12/2026**. Hasta
  esa fecha no corrobora, por la regla de los 60 días.
- Antigua y Santa Lucía fueron buscadas hoy y **no tienen fuente legible por
  robot**: la policía de Antigua dejó de publicar el 25/3/2025; Santa Lucía
  devuelve 307 sin `Location` a todo pedido automático, aunque abre bien en un
  navegador.

## El criterio de aceptación que cualquier cambio del detector debe pasar

Corrido hacia atrás, **tiene que conservar** las dos señales que la casa ya
acreditó: **Cuba del 19 al 25/9/2026** y **Colombia del 14 al 15/10/2026**.

## La pregunta al disenso

¿Debe engancharse esta serie como serie que abre? Si la respuesta es sí, ¿desde
cuándo, con qué piso, y por Estado o único? Si es no, ¿qué instrumento cubre a
los cinco Estados, o se declara que no hay ninguno y el 100 % no es alcanzable
con lo que hay?
