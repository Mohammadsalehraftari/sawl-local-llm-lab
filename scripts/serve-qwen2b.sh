#!/usr/bin/env bash
set -euo pipefail

LLAMA_DIR="${LLAMA_DIR:-$HOME/AI-tools/llama.cpp}"
MODEL="${MODEL:-/mnt/d/AI/models/general/qwen-3.5-2b/qwen3.5-2b-Q4_K_M.gguf}"
HOST="${HOST:-127.0.0.1}"
PORT="${PORT:-8080}"

if [[ ! -x "$LLAMA_DIR/build/bin/llama-server" ]]; then
  echo "Error: llama-server not found at $LLAMA_DIR/build/bin/llama-server" >&2
  exit 1
fi
if [[ ! -s "$MODEL" ]]; then
  echo "Error: model file not found: $MODEL" >&2
  exit 1
fi

exec "$LLAMA_DIR/build/bin/llama-server" \
  -m "$MODEL" \
  -c 2048 \
  -t 4 \
  -ngl 0 \
  -rea off \
  --host "$HOST" \
  --port "$PORT" \
  --alias qwen-local
