#!/usr/bin/env bash
set -euo pipefail

if [ "$#" -lt 1 ]; then
  echo "Usage: npm run shadcn:add -- <component> [<component>...]"
  echo "       npm run shadcn:add -- --all"
  exit 1
fi

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
UI_DIR="$ROOT/src/components/ui"
HOOKS_DIR="$ROOT/src/lib/hooks/shared"

cd "$ROOT"

echo "→ Running shadcn add: $*"
npx shadcn@latest add "$@" -y -o

echo "→ Moving any flat ui/*.tsx into folders"
shopt -s nullglob
for f in "$UI_DIR"/*.tsx; do
  filename="$(basename "$f")"
  base="${filename%.tsx}"
  mkdir -p "$UI_DIR/$base"
  mv -f "$f" "$UI_DIR/$base/$filename"
  printf "export * from './%s';\n" "$base" > "$UI_DIR/$base/index.ts"
  echo "   • $base/"
done
shopt -u nullglob

if [ -f "$ROOT/src/hooks/use-mobile.ts" ]; then
  echo "→ Relocating use-mobile hook"
  if [ -f "$HOOKS_DIR/useMobile.ts" ]; then
    rm "$ROOT/src/hooks/use-mobile.ts"
    echo "   • dropped duplicate (kept existing $HOOKS_DIR/useMobile.ts)"
  else
    mv "$ROOT/src/hooks/use-mobile.ts" "$HOOKS_DIR/useMobile.ts"
    echo "   • moved to $HOOKS_DIR/useMobile.ts"
  fi
  rmdir "$ROOT/src/hooks" 2>/dev/null || true
fi

echo "→ Rewriting imports across ui/"
find "$UI_DIR" -name "*.tsx" -exec sed -i '' \
  -e 's|@/lib/utils/index|@utils|g' \
  -e 's|@/lib/utils|@utils|g' \
  -e 's|@/components/|@components/|g' \
  -e 's|@/hooks/use-mobile|@hooks/shared/useMobile|g' \
  {} \;

echo "→ Regenerating ui/index.ts"
{
  for d in "$UI_DIR"/*/; do
    name="$(basename "$d")"
    printf "export * from './%s';\n" "$name"
  done
} | sort > "$UI_DIR/index.ts"

echo
echo "Done. Review src/components/ui/<component>/<component>.tsx for any hardcoded colors"
echo "(text-slate-*, bg-white, etc.) and swap to theme tokens (text-foreground, bg-background)."
