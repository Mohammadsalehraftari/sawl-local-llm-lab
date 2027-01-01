#!/usr/bin/env bash
set -euo pipefail

MODEL_ROOT="${MODEL_ROOT:-/mnt/d/AI/models}"

if ! command -v hf >/dev/null 2>&1; then
  echo "Error: Hugging Face CLI ('hf') is not available." >&2
  echo "Activate it first: source ~/AI-tools/hf-env/bin/activate" >&2
  exit 1
fi

if [[ "$MODEL_ROOT" == /mnt/d/* ]] && ! mountpoint -q /mnt/d; then
  echo "Error: /mnt/d is not mounted. Mount and verify the D: partition first." >&2
  exit 1
fi

mkdir -p \
  "$MODEL_ROOT/general/qwen-3.5-2b" \
  "$MODEL_ROOT/general/qwen-3.5-4b" \
  "$MODEL_ROOT/coding/qwen-coder-3b" \
  "$MODEL_ROOT/reasoning/deepseek-r1-1.5b" \
  "$MODEL_ROOT/embedding/bge-m3"

download_one() {
  local repo="$1" filename="$2" destination="$3"
  echo "[download/check] $repo / $filename"
  # The Hub CLI can reuse its cache and validate an already-present local file.
  hf download "$repo" "$filename" --local-dir "$destination"
}

download_one \
  "gguf/Qwen3.5-2B-GGUF" \
  "qwen3.5-2b-Q4_K_M.gguf" \
  "$MODEL_ROOT/general/qwen-3.5-2b"

download_one \
  "ggml-org/Qwen3.5-4B-GGUF" \
  "Qwen3.5-4B-Q4_K_M.gguf" \
  "$MODEL_ROOT/general/qwen-3.5-4b"

download_one \
  "bartowski/Qwen2.5-Coder-3B-Instruct-GGUF" \
  "Qwen2.5-Coder-3B-Instruct-Q4_K_M.gguf" \
  "$MODEL_ROOT/coding/qwen-coder-3b"

download_one \
  "bartowski/DeepSeek-R1-Distill-Qwen-1.5B-GGUF" \
  "DeepSeek-R1-Distill-Qwen-1.5B-Q4_K_M.gguf" \
  "$MODEL_ROOT/reasoning/deepseek-r1-1.5b"

download_one \
  "groonga/bge-m3-Q4_K_M-GGUF" \
  "bge-m3-q4_k_m.gguf" \
  "$MODEL_ROOT/embedding/bge-m3"

echo
echo "All requested downloads completed or were verified from the local cache."
find "$MODEL_ROOT" -type f -name '*.gguf' -printf '%p\t%k KB\n'
