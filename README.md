# SAWL Local LLM Lab

> A bilingual, hands-on field guide to running local language models with `llama.cpp` on Ubuntu — from GGUF downloads to a local API, Python clients, embeddings, and RAG.

**Project name:** SAWL Local LLM Lab  
**Suggested repository:** `sawl-local-llm-lab`  
**Maintainer / author:** SAWL  
**Languages:** Persian (FA) and English (EN)  
**Stack:** HTML · CSS · Vanilla JavaScript · GitHub Pages  
**License:** MIT for this guide's original source and documentation; model weights remain under their respective upstream licenses.

## Overview

SAWL Local LLM Lab is a static, bilingual learning resource for building a small local-LLM environment with `llama.cpp`. It is written around a CPU-first Ubuntu setup and keeps large GGUF model files outside the Git repository.

The guide covers:

- Ubuntu setup and mounting a Windows NTFS data partition.
- Building `llama.cpp` for CPU inference.
- Downloading exact GGUF files with the Hugging Face CLI.
- Understanding quantization, context windows, and memory requirements.
- Running Qwen 3.5 2B interactively and with one-shot prompts.
- Starting `llama-server` and calling its OpenAI-compatible API.
- Connecting with Python's OpenAI client.
- Running BGE-M3 as an embedding service and understanding a RAG pipeline.
- Model switching, basic benchmarking, troubleshooting, and GitHub Pages deployment.

## Project structure

```text
sawl-local-llm-lab/
├── .github/
│   └── workflows/
│       └── pages.yml
├── assets/
│   ├── app.js
│   └── styles.css
├── .gitignore
├── .nojekyll
├── index.html
├── scripts/
│   ├── download-models.sh
│   ├── run-qwen2b.sh
│   └── serve-qwen2b.sh
├── LICENSE
├── PROJECT_METADATA.md
├── README.md
└── README.fa.md
```

## Run locally

No Node.js, package manager, bundler, or build step is required.

```bash
cd sawl-local-llm-lab
python3 -m http.server 8000
```

Open `http://127.0.0.1:8000` in a browser. You can also open `index.html` directly, although a local HTTP server is preferable for browser clipboard behavior.

## Deploy to GitHub Pages

This repository includes a GitHub Actions workflow at `.github/workflows/pages.yml`.

1. Create a GitHub repository named `sawl-local-llm-lab`.
2. Push the contents of this project to the `main` branch.
3. Open **Settings → Pages** and set the build/deployment source to **GitHub Actions**.
4. Open the **Actions** tab and confirm the `Deploy GitHub Pages` workflow succeeds.
5. GitHub will show the published URL in **Settings → Pages**.

The site is static and can also be deployed manually from the repository root or `/docs` branch folder, but the included workflow provides repeatable deployment.

## Helper scripts

After preparing the Hugging Face CLI and the `/mnt/d/AI/models` folders:

```bash
source ~/AI-tools/hf-env/bin/activate
./scripts/download-models.sh
```

The download script retrieves the five listed files sequentially. The Hugging Face CLI can reuse its local cache when a download is repeated. To use another model directory, set `MODEL_ROOT`, for example `MODEL_ROOT=/data/models ./scripts/download-models.sh`.

Run the tested Qwen 2B interactively:

```bash
./scripts/run-qwen2b.sh
```

Start its local API server:

```bash
./scripts/serve-qwen2b.sh
```

Both runner scripts accept `LLAMA_DIR` and `MODEL` environment overrides. The server script also accepts `HOST` and `PORT`; keep the host at `127.0.0.1` unless you have configured authentication and network security.

## Model storage and repository hygiene

The example machine stores GGUF files outside this repository at `/mnt/d/AI/models`. The `.gitignore` excludes common model-weight extensions and local environment files. Do not commit large model weights, API secrets, Hugging Face tokens, or private documents.

## Model lineup in the guide

The current guide links to the following upstream GGUF files. Sizes are approximate upstream file sizes and may change if a repository is updated.

| Model | Quantization | Approx. size | Role |
|---|---:|---:|---|
| Qwen 3.5 2B | Q4_K_M | 1.31 GB | General assistant; tested locally |
| Qwen 3.5 4B | Q4_K_M | 3.03 GB | Larger general model |
| Qwen2.5-Coder 3B Instruct | Q4_K_M | 1.93 GB | Code-focused assistant |
| DeepSeek-R1-Distill-Qwen 1.5B | Q4_K_M | 1.12 GB | Small reasoning-oriented model |
| BGE-M3 | Q4_K_M | 438 MB | Embeddings; not a chat model |

## Customization

- Edit `index.html` to change guide content, model paths, and upstream links.
- Edit `assets/styles.css` to customize the visual system.
- Edit `assets/app.js` to adjust language switching, theme persistence, search, copy buttons, or checklist behavior.
- Update `PROJECT_METADATA.md` when the public project description or repository details change.

## Important notes

- The current example uses Ubuntu 24.04, an Intel Core i5-3470, 12 GB RAM, and CPU-only inference. Performance will differ on other machines.
- The NVIDIA GT 610 is not used as an inference accelerator in this setup.
- Run one model at a time on this 12 GB system and monitor memory usage.
- Keep `llama-server` bound to `127.0.0.1` unless you have configured authentication and network security.
- Model quality, licenses, filenames, and file sizes are controlled by upstream repositories. Re-check them before downloading or redistributing.

## Upstream references

- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [llama.cpp server documentation](https://github.com/ggml-org/llama.cpp/tree/master/tools/server)
- [Hugging Face Hub CLI](https://huggingface.co/docs/huggingface_hub/guides/cli)
- [GitHub Pages](https://docs.github.com/en/pages)

## Author

**SAWL** — Built for learning, experimentation, and building.
