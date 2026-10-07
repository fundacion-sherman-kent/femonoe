# Una segunda familia para Bahamas y San Cristóbal · 7 de octubre de 2026

**El encargo.** La dirección pidió buscar otra familia de fuentes para los dos
Estados que quedaban con una sola. La casa exige **dos familias independientes**
para no descender la credibilidad de un dato, y sin eso ninguna alerta sobre
esos Estados puede sostener confianza media.

---

## Primero: el problema se achicó solo

El relleno de historia que corrió la dirección ese mismo día devolvió a GDELT
los Estados que estaban en cero por el error de nombres. Medido después:

| Eje | Antes del relleno | Después |
|---|---|---|
| gobernabilidad | 5 Estados con una familia | **2** — Bahamas y San Cristóbal |
| seguridad | 5 Estados con una familia | **1** — Bahamas |

Trinidad y Tobago, San Vicente y Antigua quedaron cubiertos: 2.331, 512 y 261
hechos de violencia en el año, que antes se tiraban.

## Segundo: el caso de Bahamas no es un agujero de cobertura

Es lo que más importa de este relevamiento y corrige la premisa del encargo.

- **GDELT: cero hechos en 365 días.** No es el error de nombres —ése ya está
  corregido y San Cristóbal, con el mismo arreglo, aparece con 42—. GDELT
  simplemente no geolocaliza nada en Bahamas.
- **ACLED sí lo consulta**, y lo que encuentra es poco de verdad: **2 protestas
  y 1 hecho de violencia en catorce meses**. Hay 61 filas de serie por país, o
  sea que el país está en la consulta; lo que falta son hechos, no cobertura.

**Bahamas no es un Estado que no podamos ver: es un Estado donde pasa poco.**
Fabricarle una familia que produzca números todos los días sería fabricar señal.

## Tercero: la familia que sí corresponde

Para un Estado de pocos hechos no sirve otra serie diaria: sirve una fuente que
**avise cuando algo ocurre**. Eso es exactamente lo que ya hace el vigía con las
autoridades electorales, y es una familia independiente tanto de la prensa como
de los conjuntos globales: **la publicación de un organismo oficial**.

Probado en vivo el 7/10/2026:

| Estado | Organismo | Respuesta | Titulares | RSS |
|---|---|---|---|---|
| BHS | Royal Bahamas Police Force | OK, 78 kB | **68** | no |
| BHS | Oficina del Primer Ministro | OK, 97 kB | **35** | **sí** |
| BHS | Gobierno (bahamas.gov.bs) | HTTP 403 | — | — |
| BHS | Parlamento | HTTP 403 | — | — |
| KNA | Asamblea Nacional / gov.kn | OK, 299 kB | **71** | **sí** |
| KNA | Boletín SKNIS | OK, 60 kB | 0 | no |
| KNA | Policía (police.kn) | no respondió | — | — |

**Cuatro organismos vigilables, dos de ellos con feed propio.**

---

## Lo que haría falta construir, y por qué no se hizo solo

Registrar estos sitios como RSS en `redes.json` **no serviría**: el colector los
contaría dentro de la familia `redes`, que es la que ya tienen. El problema no se
arregla con otra fuente de la misma familia.

Lo que hace falta son tres cosas, y las tres tocan el método:

1. **Dar de alta la familia `oficial`** en `umbrales.json`, con su fecha de
   arranque, como se hizo con `redes` el 20/9.
2. **Ampliar el padrón del vigía** más allá de las autoridades electorales, con
   el ámbito de cada organismo declarado.
3. **Darle al vigía un vocabulario por eje.** Hoy sólo reconoce palabras de
   calendario electoral. Para una policía o un gobierno harían falta las de
   seguridad y gobernabilidad, y ese vocabulario decide qué entra: escribirlo
   mal es sesgar la medición desde el primer día.

**Nada de esto se hizo.** Cambia el modelo de familias, que es gobierno de la
casa y no una decisión de la Oficina.

## Lo que se descartó, y por qué

- **ReliefWeb (OCHA):** su API devuelve 410 y 403. No está disponible.
- **GDACS:** funciona —86 eventos, con RSS— pero mide **desastres**:
  terremotos, ciclones, inundaciones. Sería una familia nueva para un eje que
  FEMÓNOE no tiene. Meter un huracán en «gobernabilidad» sería acomodar el dato
  al casillero.
