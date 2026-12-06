#!/bin/sh
# Usage: docs/design/assemble-screen.sh <PAGE_ID> <body.js> > run.js
# Builds a use_figma script: PAGE_ID + LEDGER literal + screen prelude + body, comments stripped,
# and syntax-checks it with node (wrapped in an async function).
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
OUT="$(mktemp)"
{
  echo "const PAGE_ID='$1';"
  printf "const LEDGER="; python3 -c "import json,sys;d=json.load(open('$DIR/figma-build-state.json'));print(json.dumps({k:d[k] for k in ['collections','colorModes','components','icons','categoryIcons','decor','illustrations']},ensure_ascii=False,separators=(',',':'))+';')"
  grep -v '^//' "$DIR/figma-screen-prelude.js"
  grep -v '^//' "$2"
} > "$OUT"
{ echo "(async()=>{"; cat "$OUT"; echo "})"; } > "$OUT.chk.js"
node --check "$OUT.chk.js" >&2
cat "$OUT"
rm -f "$OUT" "$OUT.chk.js"
