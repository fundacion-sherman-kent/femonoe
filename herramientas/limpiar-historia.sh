#!/usr/bin/env bash
# FEMÓNOE · saca los datos personales de TODA la historia del depósito.
#
# POR QUÉ. El depósito va a ser público —lo exige GitHub Pages para servir gratis
# y lo exige el artículo 13 de la AGPL—, y abrir un depósito **abre también su
# historia**. Dos archivos guardan números de teléfono: la lista de remitentes
# autorizados del buzón y los mensajes de remitentes desconocidos. Es protección
# de fuente: quien reenvía desde un canal en Venezuela, Cuba o Nicaragua no puede
# quedar con su número en algo que cualquiera clona.
#
# QUÉ NO HACE. No recorta la recolección ni borra un solo dato recolectado. Lo
# medido el 25/9/2026: 31.605 mensajes guardados, **ninguno** con remitente
# adentro; lo que sale son 1.174 bytes en 7 de los 82 commits.
#
# ESTO REESCRIBE EL HISTORIAL. Se ejecuta una sola vez, con el robot detenido y
# con la copia de seguridad hecha. No se corre sin visto bueno de la dirección.

set -euo pipefail
cd "$(dirname "$0")/.."

ARCHIVOS=("buzon.json" "datos/buzon_pendientes.jsonl" "datos/buzon_estado.json")
RESPALDO="../femonoe-respaldo-$(date +%Y%m%d-%H%M)"

echo "== 1 · Copia de seguridad completa en $RESPALDO"
cp -r . "$RESPALDO"
echo "   hecha. Si algo sale mal, se restaura desde ahí."

echo "== 2 · Los valores se guardan antes de sacarlos"
if [ -f buzon.json ]; then
  echo "   buzon.json actual (cargalo como secreto BUZON_REMITENTES antes de seguir):"
  cat buzon.json
fi

echo "== 3 · Se saca de toda la historia"
for f in "${ARCHIVOS[@]}"; do
  echo "   $f"
done
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch buzon.json datos/buzon_pendientes.jsonl datos/buzon_estado.json" \
  --prune-empty --tag-name-filter cat -- --all

echo "== 4 · Se borran las referencias viejas y se compacta"
rm -rf .git/refs/original
git reflog expire --expire=now --all
git gc --prune=now --aggressive

echo "== 5 · Comprobación: los archivos no deben aparecer en ninguna parte"
if git log --oneline --all -- "${ARCHIVOS[@]}" | grep -q .; then
  echo "   FALLÓ: todavía aparecen. NO publicar el depósito." >&2
  exit 1
fi
echo "   limpio."

echo
echo "== 6 · Falta un paso, y es manual"
echo "   git push --force --all && git push --force --tags"
echo
echo "   Antes de ese empujón:"
echo "   · el robot tiene que estar detenido (ninguna acción corriendo);"
echo "   · el secreto BUZON_REMITENTES tiene que estar cargado;"
echo "   · la copia de seguridad está en $RESPALDO."
