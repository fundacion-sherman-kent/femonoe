# Verificación en vivo de fuentes candidatas · 18 de diciembre de 2026

**Por qué se hizo.** La medición de ese mismo día contra 3596 días de historia
descartó los dos cambios de regla propuestos: ninguno destraba a los Estados que
no pueden abrir una alerta. El tapón no es el umbral, son los datos. El informe
de mejoras del 15/12 ya había propuesto medios candidatos para esos Estados, con
la advertencia de la casa: **ninguna entra al padrón sin verificarla en vivo**.
Esto es esa verificación.

**Qué se verificó.** Once direcciones de feed, leídas el 18/12/2026. Se midió si
responden, si devuelven un feed de verdad, cuántas entradas traen y con qué
fechas. No se incorporó ninguna.

| Estado | Medio | Resultado | Entradas por día |
|---|---|---|---|
| Nicaragua | Confidencial | **feed válido** | ~7 |
| Nicaragua | La Prensa | 403, rechaza lectura automática | — |
| Bahamas | Tribune 242 | 404 | — |
| Bahamas | Eyewitness News | 403, rechaza lectura automática | — |
| Guyana | Guyana Chronicle | **feed válido** | 10 entradas en 2,5 h |
| Guyana | Stabroek News | 404 | — |
| Antigua y Barbuda | Antigua Observer | **feed válido** | ~10 |
| San Cristóbal y Nieves | St Kitts Nevis Observer | **feed válido** | ~9,3 |
| San Cristóbal y Nieves | ZIZ | feed válido, marcado sucio | ~1,2 |
| Santa Lucía | St Lucia Times | **feed válido** | ~5,8 |
| Santa Lucía | The Voice | feed válido, sin entradas nuevas hace 2 días | — |

## Lo que esto resuelve y lo que no

**Cinco de los seis Estados mudos tienen al menos un feed que funciona.** El que
no tiene es **Bahamas**, y es coherente con lo ya medido: cero en las cinco
series que abren alertas, y ahora las dos candidatas caídas. Bahamas sigue sin
camino.

**Un feed no es todavía una segunda familia.** Tres advertencias, y ninguna es
menor:

1. **La corroboración exige familia madura.** La casa pide 60 días de historia
   antes de que una familia cuente para corroborar. Una fuente incorporada hoy
   no corrobora nada hasta fines de febrero de 2027. No hay atajo: ese plazo
   existe porque sin línea de base no se sabe qué es un desvío.

2. **El feed de San Cristóbal es, en su mayoría, comunicados.** De 26 entradas,
   19 están categorizadas como *Press Releases* y una como *Paid Post*. Eso no
   es volumen de acontecimientos: es el boletín del gobierno y de las agencias.
   Contarlo como señal fabricaría alertas en lugar de detectarlas, que es
   exactamente el defecto ya conocido de `vigia_titulares_nuevos`. Si entra,
   entra filtrado por categoría, y el filtro se verifica antes.

3. **El tope de diez entradas falsea el ritmo.** Cinco de los feeds devuelven
   exactamente diez entradas. Es casi seguro un tope del propio feed, no el
   volumen real del medio. Las cifras de arriba son un **piso**, no una
   medición: Guyana con diez entradas en dos horas y media puede publicar mucho
   más. Medir el volumen de verdad exige leer la paginación del feed, y eso no
   se hizo.

## Lo que no se tocó

Nada se incorporó al padrón. Los umbrales siguen congelados durante la prueba.
Una fuente nueva no corrige por sí sola el marcador de aciertos, pero cambia la
base sobre la que se mide, así que la decisión es de la dirección y no del
robot.
