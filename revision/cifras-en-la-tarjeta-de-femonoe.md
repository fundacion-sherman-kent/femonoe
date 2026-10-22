# Las cifras en vivo de la tarjeta de FEMÓNOE

**Para la dirección · 22 de octubre de 2026**

Esto va en el **mismo bloque de HTML personalizado** de la portada de
`fundacionkent.org` donde ya está el script que trae las cifras de SIWA. Son dos
cambios chicos y ninguno toca a SIWA ni a Ysyry.

> **Antes de pegar nada:** en ese bloque **no se escribe nunca el signo «y»
> comercial**. WordPress lo convierte al guardar y eso anula el script entero, y
> el síntoma aparece lejos de la causa. El texto de abajo ya está escrito sin él
> —las condiciones dobles van con `if` anidados, que hacen lo mismo—.

---

## Lo que ya está hecho de mi lado

FEMÓNOE publica sus tres cifras en un archivo de **369 bytes**:

`https://femonoe.fundacionkent.org/cifras.json`

Comprobado en vivo el 22/10/2026, leído **desde `fundacionkent.org`**: responde
200 y el permiso de origen cruzado está bien.

El robot lo reescribe en cada corrida, así que no envejece. Hoy dice:

| Cifra | Valor | Qué cuenta |
|---|---|---|
| `estados` | 33 | Los Estados del padrón que la plataforma vigila |
| `alertas` | 5 | Las que **salieron**: vigentes más ya resueltas |
| `fuentes` | 8 | Las familias de fuentes acreditadas en la página de método |

**Por qué 5 y no 10.** De las diez alertas abiertas hasta hoy, cinco se
descartaron y **nunca salieron**. Contarlas sería cierto en el papeleo y falso
para el lector, que entendería que la casa emitió diez juicios.

---

## Cambio 1 · La fila de cifras en la tarjeta

En la tarjeta de FEMÓNOE —la que tiene la clase `fk-eco__carta--fem`—, **justo
antes del botón «VER LAS ALERTAS»**, se agrega esto:

```html
<ul class="fk-eco__cifras">
  <li><b data-fem="estados">33</b><span>Estados</span></li>
  <li><b data-fem="alertas">5</b><span>alertas</span></li>
  <li><b data-fem="fuentes">8</b><span>fuentes</span></li>
</ul>
```

Es la misma estructura y la misma clase que usa SIWA, así que **hereda su estilo
y no hay que tocar nada de diseño**.

Los números escritos ahí adentro no son decorado: son el **respaldo**. Si el
archivo no se pudiera leer —una caída, un corte de red—, la tarjeta muestra esos
y no un hueco. Quedan viejos sólo en ese caso, y el caso es raro.

---

## Cambio 2 · Las ocho líneas que las traen

Al final del mismo script, después de lo de SIWA:

```javascript
/* Las cifras de FEMÓNOE salen de un archivo de 369 bytes, no de su portada.
   La portada pesa 419 KB y pedirla para leer tres números le cargaría ese
   peso a cada visitante de esta página. */
fetch("https://femonoe.fundacionkent.org/cifras.json", { cache: "no-store" })
  .then(function (r) { if (r.ok) { return r.json(); } return null; })
  .then(function (d) {
    if (!d) { return; }
    ["estados", "alertas", "fuentes"].forEach(function (k) {
      var e = document.querySelector('[data-fem="' + k + '"]');
      if (e) { if (typeof d[k] === "number") { e.textContent = d[k]; } }
    });
  })
  .catch(function () { /* si no se puede leer, quedan los números de respaldo */ });
```

**No rompe nada si falla.** Si el archivo no responde, el `catch` se come el
error en silencio y la tarjeta se queda con los números escritos a mano. No hay
forma de que esto deje la portada en blanco.

---

## Lo que deliberadamente NO va en la tarjeta

Dos cifras se evaluaron y se descartaron, y conviene que quede dicho por si
alguien las propone más adelante.

**Las «454 fuentes» del padrón de redes.** Son caños de noticias —RSS, Telegram,
Mastodon, Bluesky, YouTube— de los que **sólo 43 están calificados**, y todos
pertenecen a la familia `redes`, que la propia casa declara en puesta en marcha
y que no corrobora hasta el 19 de noviembre. Puestas al lado de las «92 fuentes»
de SIWA, que son fuentes calificadas de indicadores, el lector compara y
entiende que FEMÓNOE tiene cinco veces más. **Sería una cifra cierta que
comunica una falsedad.**

**El marcador de aciertos.** No es criterio de la Oficina: lo fija el acta del
23/9/2026 —durante la calibración se vende anticipación y alcance, **nunca
puntería**—. Y hay una razón aritmética encima: se resolvieron **dos** alertas.
Cualquier porcentaje sobre dos casos es ruido disfrazado de medida. La tarjeta
hoy dice «el marcador de aciertos es público», que es una promesa de
transparencia y está bien; un número no lo estaría.

---

## Cómo comprobar que quedó bien

1. Abrir `fundacionkent.org` y bajar hasta el bloque del ecosistema.
2. La tarjeta de FEMÓNOE tiene que mostrar la fila **33 · 5 · 8**, con la misma
   tipografía que la de SIWA.
3. Para ver que es en vivo y no el respaldo: cambiar a mano uno de los números
   de respaldo en el bloque, guardar, recargar, y comprobar que **vuelve** al
   valor del archivo. Después dejarlo como estaba.
