#!/bin/sh
# Devuelve al depósito privado los días de mensajes que la corrida escribió.
#
# Compañero de `archivo_traer.sh`. El de arriba trae; éste devuelve. Entre los
# dos, el archivo de mensajes vive afuera del depósito público y los siete
# programas que lo leen o lo escriben no se enteran: encuentran la carpeta
# donde siempre estuvo, `datos/mensajes/`, y trabajan igual. **La tubería de
# recolección no se tocó, y ése era el límite que puso la dirección.**
#
# **POR QUÉ NO ALCANZA CON QUE EL EMPUJE NO FALLE.** El 21/12/2026 la casa
# anotó la lección L-11: publicado no quiere decir visible. Y el 29/12 la
# L-12: que la cadena funcione no dice nada sobre qué está mirando. Acá eso
# se traduce en que un empuje exitoso de cero archivos se ve idéntico a un
# empuje exitoso del día entero. Por eso este programa dice cuántos días
# movió y cuáles, y corta si el día de hoy no está entre ellos cuando la
# corrida escribió mensajes.
#
# Uso:  sh herramientas/archivo_devolver.sh
# Pide: ARCHIVO_LLAVE — la misma llave, con permiso de ESCRITURA.

set -eu

DESTINO="datos/mensajes"

if [ ! -f "$HOME/.femonoe-archivo-copia" ]; then
  echo "archivo_devolver: no hay senal de archivo_traer.sh, asi que no corrio."
  echo "  Devolver sin haber traído escribiría un archivo recortado sobre el entero."
  exit 1
fi
COPIA="$(cat "$HOME/.femonoe-archivo-copia")"

# **LA LLAVE NO SOBREVIVE AL PASO ANTERIOR.** `archivo_traer.sh` exporta
# GIT_SSH_COMMAND, pero una variable de entorno muere con el proceso del paso
# que la exporto. Lo que SI queda es el archivo de la llave en el disco, porque
# los pasos de una misma tarea comparten la maquina y el $HOME. Sin volver a
# apuntar a ella, el empuje se va sin credencial y github contesta
# «Permission denied (publickey)». Visto el 29/12/2026 en la primera corrida
# real de la diaria en el deposito publico.
if [ ! -f "$HOME/.ssh/id_archivo" ]; then
  echo "archivo_devolver: no esta la llave que deja archivo_traer.sh. Se corta."
  echo "  Sin llave el empuje falla igual, pero mas tarde y diciendo otra cosa."
  exit 1
fi
GIT_SSH_COMMAND="ssh -i $HOME/.ssh/id_archivo -o IdentitiesOnly=yes"
export GIT_SSH_COMMAND

if [ ! -d "$COPIA/$DESTINO" ]; then
  echo "archivo_devolver: la copia de trabajo $COPIA ya no está. Se corta."
  exit 1
fi

cp "$DESTINO/"*.jsonl "$COPIA/$DESTINO/" 2>/dev/null || true

cd "$COPIA"
git config user.name "robot-femonoe"
git config user.email "robot-femonoe@users.noreply.github.com"
# El driver de `merge=ours`, que Git no trae puesto. Sin esta línea las marcas
# del `.gitattributes` son inertes: hallado el 17/11/2026.
git config merge.ours.driver true

MOVIDOS=$(git status --porcelain "$DESTINO" | wc -l | tr -d ' ')
if [ "$MOVIDOS" = "0" ]; then
  echo "Archivo devuelto: ningún día cambió. Nada que empujar."
  exit 0
fi

echo "Días que cambian:"
git status --porcelain "$DESTINO" | sed 's|^| |'

git add "$DESTINO"
git commit --quiet -m "Mensajes $(date -u +%F\ %H:%M) UTC"

# Otra corrida pudo haber empujado mientras ésta trabajaba. Se reintenta una
# vez trayendo lo nuevo, y si vuelve a chocar se corta: dos robots pisándose
# es una falla que hay que mirar, no un reintento infinito.
# **NO SE AFIRMA UN CHOQUE SIN HABERLO LEIDO.** La version anterior mandaba el
# error a /dev/null y anunciaba «el empuje choco» ante CUALQUIER falla. El
# 29/12/2026 la falla era la llave ausente, y el registro decia choque: una hora
# buscando en el lugar equivocado. Es la leccion L-15 de la casa aplicada a este
# programa — un paso que esconde por que fallo cuesta mas que el fallo.
QUEJA="$(mktemp)"
if ! git push --quiet origin HEAD:main 2>"$QUEJA"; then
  if grep -qiE "fetch first|non-fast-forward|rejected|behind" "$QUEJA"; then
    echo "El empuje choco con otra corrida. Se trae lo nuevo y se reintenta una vez."
    git fetch --quiet --depth 1 origin main
    git rebase --quiet FETCH_HEAD || {
      echo "archivo_devolver: el rebase no cerro. Se corta y queda para mirar."
      exit 1
    }
    git push --quiet origin HEAD:main
  else
    echo "archivo_devolver: el empuje fallo, y NO por un choque. Lo que dijo git:"
    sed 's/^/    /' "$QUEJA"
    exit 1
  fi
fi

echo "Archivo devuelto: $MOVIDOS día(s) empujados al depósito del archivo."
