#!/bin/sh
# Trae el archivo de mensajes al árbol de trabajo, desde el depósito privado
# que lo guarda.
#
# POR QUÉ EXISTE. Hasta el 29/12/2026 `datos/mensajes/` vivía versionado acá
# adentro: 547.511 mensajes de 1.833 cuentas identificables, 275 MB, en 106
# commits. Eso obligaba a que el depósito fuera privado, y un depósito privado
# paga los minutos de Actions: diciembre proyectaba 1.974 de los 2.000 de la
# cuota. Sacando el archivo afuera, el depósito entero puede ser público y
# gratuito, y el archivo sigue privado, que es donde tiene que estar.
#
# **LO QUE ESTE PROGRAMA NO HACE: fallar en silencio.** `calificar.py` y
# `sindicacion.py` leen el archivo ENTERO con `glob("*.jsonl")`. Si la carpeta
# llega vacía, no se rompe nada: cuentan cero y escriben cero, y la serie queda
# plana sin que nadie se entere. Es exactamente el defecto del 17/11/2026, que
# reescribió casi año y medio de serie con casi cero y se halló por casualidad.
# Por eso acá todo error corta la corrida, y por eso al final cuenta los días
# que trajo y los compara con lo que el depósito dice tener.
#
# Uso:  sh herramientas/archivo_traer.sh
# Pide: ARCHIVO_LLAVE  — llave de despliegue con lectura sobre el depósito del
#                        archivo. Sin ella no sigue.
#       ARCHIVO_DEPOSITO — opcional, para probar contra otra copia.

set -eu

DEPOSITO="${ARCHIVO_DEPOSITO:-git@github.com:fundacion-sherman-kent/femonoe-mensajes.git}"
DESTINO="datos/mensajes"

# La llave primero: sin llave no hay archivo, y sin archivo no hay corrida.
# No se degrada a "seguimos con lo que haya", porque lo que hay es cero.
if [ "${ARCHIVO_LLAVE:-}" = "" ]; then
  echo "archivo_traer: falta ARCHIVO_LLAVE. No se trae el archivo y la corrida se corta."
  echo "  Un archivo ausente se lee como archivo vacío, y un archivo vacío escribe ceros."
  exit 1
fi

mkdir -p "$HOME/.ssh"
printf '%s\n' "$ARCHIVO_LLAVE" > "$HOME/.ssh/id_archivo"
chmod 600 "$HOME/.ssh/id_archivo"
ssh-keyscan github.com >> "$HOME/.ssh/known_hosts" 2>/dev/null
GIT_SSH_COMMAND="ssh -i $HOME/.ssh/id_archivo -o IdentitiesOnly=yes"
export GIT_SSH_COMMAND

# Una carpeta nueva por corrida: no se borra nada, no se pisa nada.
COPIA="$(mktemp -d)/archivo"

# `--filter=blob:none` y `--sparse`: no baja los 275 MB de toda la historia,
# baja sólo los archivos del último commit de la carpeta que pedimos.
git clone --quiet --depth 1 --filter=blob:none --sparse "$DEPOSITO" "$COPIA"
git -C "$COPIA" sparse-checkout set datos/mensajes
git -C "$COPIA" checkout --quiet

if [ ! -d "$COPIA/$DESTINO" ]; then
  echo "archivo_traer: el depósito del archivo no tiene $DESTINO. Se corta."
  exit 1
fi

mkdir -p "$DESTINO"
cp "$COPIA/$DESTINO/"*.jsonl "$DESTINO/" 2>/dev/null || true

# LA CUENTA QUE PRUEBA QUE LLEGÓ. Comparar contra lo que el depósito dice
# tener, no contra una expectativa escrita a mano que envejece.
HAY=$(ls -1 "$COPIA/$DESTINO/"*.jsonl 2>/dev/null | wc -l | tr -d ' ')
TRAJO=$(ls -1 "$DESTINO/"*.jsonl 2>/dev/null | wc -l | tr -d ' ')

if [ "$HAY" = "0" ]; then
  echo "archivo_traer: el depósito del archivo vino sin un solo día. Se corta."
  exit 1
fi
if [ "$TRAJO" != "$HAY" ]; then
  echo "archivo_traer: el depósito tiene $HAY días y sólo llegaron $TRAJO. Se corta."
  exit 1
fi

echo "Archivo traído: $TRAJO días, del $(ls -1 "$DESTINO" | head -1 | sed 's/\.jsonl//') al $(ls -1 "$DESTINO" | tail -1 | sed 's/\.jsonl//')."
# LA MARCA QUE DEJA CONSTANCIA DE QUE EL ARCHIVO SE TRAJO, Y POR QUE HACE FALTA.
#
# El 31/12/2026 `control_corpus.py` dio ALTO sobre CUATRO alertas vivas -Brasil,
# Belice, Paraguay y Panama- por un dia sin leer que no faltaba. Leia la copia
# local de `datos/mensajes`, que desde la mudanza del 29/12 ya no se escribe:
# quedo congelada ese mediodia. Y no se podia descubrir contandola, porque la
# copia congelada tiene LOS 92 DIAS COMPLETOS. Por fecha tampoco, porque un
# archivo traido y una recoleccion atrasada se ven igual desde afuera, y
# confundirlos haria callar justo la alarma que ese control existe para dar.
#
# Por eso la constancia se deja, no se deduce. `.traido` no es `.jsonl`, asi que
# `archivo_devolver.sh` no la empuja al deposito del archivo, y `datos/mensajes`
# entero ya esta en `.gitignore`.
printf '%s\n' "traido=$(date -u +%FT%TZ) dias=$TRAJO" > "$DESTINO/.traido"
printf '%s\n' "$COPIA" > "$HOME/.femonoe-archivo-copia"
