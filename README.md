[English](README.md) | [繁體中文](README.zh-TW.md)

<p align="center">
  <img src="sketch/residual.svg" width="96" alt="Residual Stream Emblem" />
</p>

# LLM Geometric Isomorphism (`llm-geo-iso`)

Experiment data, analysis artifacts, and an interactive presentation exploring cross-lingual geometric isomorphism (Python 3.13 vs. Java 8) and activation steering in LLMs.

- **Project Page**: *Coming Soon* (a concise illustrated write-up serving as the primary research narrative)
- **Live Interactive Presentation (GitHub Pages)**: [https://junlixiao.github.io/llm-geo-iso/presentation/index.html?lang=en](https://junlixiao.github.io/llm-geo-iso/presentation/index.html?lang=en)
- **Experiment Runner Repo**: [JunliXiao/mech-interp-manifold](https://github.com/JunliXiao/mech-interp-manifold)

## Key Findings

- **H1 · Cross-Lingual Geometric Isomorphism**: On parameter-free 1-NN retrieval across 12 debiased Python 3.13 vs. Java 8 algorithms (chance `8.3%`), `Mistral-24B` Base and Instruct reach **100%**, `Qwen3-4B-Instruct-2507` and `Qwen2.5-Coder-14B` hit **91.7%**, while zh-TW tuned `TAIDE-12B` reaches only **29.2%**, versus `79.2%` for `gemma-3-12b-it` built on the same base.
- **H2 · Cross-Lingual Causal Steering**: A direction vector extracted solely from Python loop vs. functional pairs, injected into the Java residual stream on neutral Java prompts, induces `.stream()` rewrites; among positively steered samples that turned functional and compiled with `javac`, **95.7% (45 / 47)** also passed runtime unit tests. For 14B–24B models the effective injection depth falls in the mid layers (**0.41–0.51**), and `Qwen2.5-Coder-14B` at L21 can also steer back to `for` loops.

## Documentation

> **Note**: Detailed lab notes and the cross-repo data contract under `docs/` are maintained in **Traditional Chinese** only to avoid bilingual doc drift while keeping active notes accurate.

- [`docs/MANIFOLD_EXPERIMENT_SPEC.md`](docs/MANIFOLD_EXPERIMENT_SPEC.md) — Theoretical hypotheses and experiment specification *(in Traditional Chinese)*
- [`docs/METHODOLOGY_GUIDE.md`](docs/METHODOLOGY_GUIDE.md) — Methodology and geometric intuition guide *(in Traditional Chinese)*
- [`docs/EMPIRICAL_FINDINGS.md`](docs/EMPIRICAL_FINDINGS.md) — Cross-model empirical findings and mechanistic case studies *(in Traditional Chinese)*
- [`docs/OUTPUT_CONTRACT.md`](docs/OUTPUT_CONTRACT.md) — Cross-repo output data contract (`schema_version 1.0`) *(in Traditional Chinese)*

## Directory Structure

| Directory | Description |
| :--- | :--- |
| [`presentation/`](presentation/README.md) | Zero-build interactive slide deck (supports direct `file://` access and static hosting) |
| `corpus/` | H1 (`parallel/`, `debiased/`) and H2 (`steering/`) corpora; **Source of Truth in `mech-interp-manifold/corpus/`**, synced one-way via `tools/SyncSharedAssets.java` |
| `docs/` | Detailed lab notes & data contract *(in Traditional Chinese)*; **Source of Truth in this repo** (`docs/private/` is git-ignored) |
| `data/` | Raw experiment batch outputs, manually copied from `mech-interp-manifold/outputs/` (`run_*`, **Single Source of Truth**); supports contract `schema_version 1.0` (`manifest.json`) with legacy fallback |
| `tools/` | Java 25 single-file tools: zero-copy indexers (`tools/slice-and-scan/Index*.java`) and cross-repo sync (`tools/SyncSharedAssets.java`) |
| `view/` | Visual gallery viewer `viewer.html` and zero-copy index (`view_index.js`, `view_metadata.csv`) linking directly to `data/` images and interactive HTML plots |
| `stats/` | H2 steering viewer `steering_viewer.html` and index / slimmed cache (`stats_metadata.csv`, `steering_data.js`) without duplicating raw files |
| `sketch/` | Early visual prototypes and 3D Residual Stream experiments |

> **Requirements**: `presentation/` and both local viewers (`view/viewer.html`, `stats/steering_viewer.html`) are zero-build, dependency-free static web apps that open directly in a browser (see [`presentation/README.md`](presentation/README.md)); only the indexing and sync utilities under `tools/` require **JDK 25+** (run directly as single-file Java source).

## Cross-Repo Data Contract & Indexing / Sync

This repository (Consumer) and `mech-interp-manifold` (Producer) follow [`docs/OUTPUT_CONTRACT.md`](docs/OUTPUT_CONTRACT.md) (`schema_version` + `manifest.json`). Shared assets follow Single Source of Truth ownership: edit public top-level `docs/*.md` here, edit `corpus/` in `mech-interp-manifold`, and copy new `outputs/run_*` batches into `data/` before rebuilding the zero-copy indexes:

```bash
# Check or sync docs/ (llm-geo-iso -> mech-interp-manifold) and corpus/ (mech-interp-manifold -> llm-geo-iso)
java tools/SyncSharedAssets.java --check
java tools/SyncSharedAssets.java

# Rebuild view/ and stats/ indexes from data/ (zero-copy; prefers manifest.json, backward-compatible with legacy batches)
java tools/slice-and-scan/IndexViewArtifacts.java
java tools/slice-and-scan/IndexSteeringStats.java
```

## Credits

Regulus Technologies
