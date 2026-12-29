#!/usr/bin/env bash
# Falla si algo que usan las apps ha cambiado desde la última versión y el número sigue igual.
# Sin este aviso, el cambio se quedaría en Luna Kit y no llegaría a ninguna app.
set -euo pipefail

version=$(node -p "require('./package.json').version")
if ! [[ $version =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
  echo "::error::La versión «$version» de package.json no tiene la forma 1.2.3."
  exit 1
fi
if ! git rev-parse -q --verify "refs/tags/v$version" >/dev/null; then
  echo "Versión nueva: $version"
  exit 0
fi
cambios=$(git diff --name-only "v$version" HEAD -- src tokens scripts/build-tokens.mjs scripts/copy-css.mjs ':!src/stories' ':!*.stories.tsx' ':!*.mdx')
if [[ -n $cambios ]]; then
  echo "::error::Hay cambios que no están en la versión $version. Sube «version» en package.json para que lleguen a las apps."
  echo "$cambios"
  exit 1
fi
echo "Sin cambios para las apps desde la versión $version"
