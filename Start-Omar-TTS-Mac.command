#!/bin/zsh
cd -- "$(dirname -- "$0")" || exit 1
PY="data/runtimes/torch-cpu/python/bin/python"
if [[ ! -x "$PY" || ! -f data/runtimes/torch-cpu/READY ]]; then
  echo "Mac runtime is not prepared. See README-Mac.md."
  exit 1
fi
exec "$PY" app/main.py
