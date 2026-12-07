<p align="center">
  <img src="sketch/residual.svg" width="96" alt="Residual Stream Emblem" />
</p>

# LLM Geometric Isomorphism (`llm-geo-iso`)

探討大型語言模型（LLM）跨程式語言表徵幾何同構性（Python 3.13 vs. Java 8）與 Activation Steering 的實驗資料、分析產物與互動式簡報庫。

- **線上簡報（GitHub Pages）**：[https://junlixiao.github.io/llm-geo-iso/presentation/index.html](https://junlixiao.github.io/llm-geo-iso/presentation/index.html)
- **實驗程式庫**：[JunliXiao/mech-interp-manifold](https://github.com/JunliXiao/mech-interp-manifold)

## 核心實證發現（Key Findings）

- **H1 · 跨語言幾何同構**：在 12 道去識別化（Debiased）Python 3.13 vs. Java 8 演算法的零參數 1-NN 檢索中（瞎猜基準 `8.3%`），`Mistral-24B` Base 與 Instruct 皆達 **100%**，`Qwen3-4B` 與 `Qwen2.5-Coder-14B` 達 **91.7%**；繁中微調模型 `TAIDE-12B` 則由原版 `79.2%` 退化至 **29.2%**。
- **H2 · 跨語言因果干預**：僅從純 Python 迴圈／函數式對照樣本提取方向向量並注入 Java 殘差流，在中性 Java 題幹上達成 **95.7%（45 / 47）** 的 `javac` 編譯與執行期單元測試通過率，且 14B–24B 模型的黃金干預深度集中在 **0.41–0.51** 中層（`Qwen2.5-Coder-14B` @ L21 亦可雙向推回 `for` 迴圈）。

## 目錄結構

| 目錄 | 說明 |
| :--- | :--- |
| [`presentation/`](presentation/README.md) | 互動式技術簡報（支援 `file://` 直接開啟與靜態託管） |
| `corpus/` | H1（`parallel/`、`debiased/`）與 H2（`steering/`）實驗語料；**Source of Truth 在 `mech-interp-manifold/corpus/`**，透過 `tools/SyncSharedAssets.java` 單向同步 |
| `docs/` | 研究設計、方法論、實證發現與介面契約 [`OUTPUT_CONTRACT.md`](docs/OUTPUT_CONTRACT.md)（**Source of Truth 在本庫**；`docs/private/` 不納入版控） |
| `data/` | 實驗批次原始輸出（`run_*`，**唯一資料來源 Single Source of Truth**）；支援契約 `schema_version 1.0`（`manifest.json`）並向下相容歷史無 manifest 批次 |
| `tools/` | Java 25 單檔工具：索引建置器（`tools/slice-and-scan/Index*.java`）與雙 Repo 單向同步（`tools/SyncSharedAssets.java`） |
| `view/` | 表徵對齊與流形圖庫檢視器 `viewer.html` 與零複製索引（`view_index.js`、`view_metadata.csv`，直讀 `data/` 原圖與互動 HTML） |
| `stats/` | H2 Steering 檢視器 `steering_viewer.html` 與索引／瘦身快取（`stats_metadata.csv`、`steering_data.js`，不重複複製原始檔） |
| `sketch/` | 簡報初期視覺與 3D Residual Stream 原型 |

> **執行環境需求**：`presentation/` 互動簡報與兩個本地檢視器（`view/viewer.html`、`stats/steering_viewer.html`）皆為零建置、無外部依賴的純靜態網頁，直接以瀏覽器開啟即可（詳見 [`presentation/README.md`](presentation/README.md)）；僅 `tools/` 底下的索引與同步工具需要 **JDK 25+**（單檔原始碼直接執行）。

### 雙 Repo 介面契約與索引／同步指令

本庫（Consumer）與實驗程式庫 `mech-interp-manifold`（Producer）之間依 [`docs/OUTPUT_CONTRACT.md`](docs/OUTPUT_CONTRACT.md) 約定 `schema_version` 與 `manifest.json`。共用資產以單一真實來源（Source of Truth）管理：`docs/`（排除 `docs/private/`）僅於本庫編輯、`corpus/` 僅於 `mech-interp-manifold` 編輯；新批次 `outputs/run_*` 複製至本庫 `data/` 後，執行零複製索引建置器更新 `view/` 與 `stats/` 索引：

```bash
# 檢查或執行 docs/ (llm-geo-iso -> mech-interp-manifold) 與 corpus/ (mech-interp-manifold -> llm-geo-iso) 單向同步
java tools/SyncSharedAssets.java --check
java tools/SyncSharedAssets.java

# 以 data/ 為唯一來源重建 view/ 與 stats/ 索引（零複製，優先讀取 manifest.json 並自動相容歷史批次）
java tools/slice-and-scan/IndexViewArtifacts.java
java tools/slice-and-scan/IndexSteeringStats.java
```

---

## English

Experiment data, analysis artifacts, and an interactive presentation exploring cross-lingual geometric isomorphism (Python 3.13 vs. Java 8) and activation steering in LLMs.

- **Live Presentation (GitHub Pages)**: [https://junlixiao.github.io/llm-geo-iso/presentation/index.html?lang=en](https://junlixiao.github.io/llm-geo-iso/presentation/index.html?lang=en)
- **Experiment Runner Repo**: [JunliXiao/mech-interp-manifold](https://github.com/JunliXiao/mech-interp-manifold)

### Key Findings

- **H1 · Cross-Lingual Geometric Isomorphism**: On zero-parameter 1-NN retrieval across 12 debiased Python 3.13 vs. Java 8 algorithms (chance `8.3%`), `Mistral-24B` Base and Instruct reach **100%**, `Qwen3-4B` and `Qwen2.5-Coder-14B` hit **91.7%**, while zh-TW tuned `TAIDE-12B` drops from `79.2%` to **29.2%**.
- **H2 · Cross-Lingual Causal Steering**: Injecting a direction vector extracted solely from Python loop vs. functional pairs into Java prompts yields **95.7% (45 / 47)** pass rate on `javac` compilation and runtime unit tests, peaking at mid-layer depths **0.41–0.51** for 14B–24B models (bidirectional at `Qwen2.5-Coder-14B` L21).

### Directory Structure

| Directory | Description |
| :--- | :--- |
| [`presentation/`](presentation/README.md) | Zero-build interactive slide deck (supports direct `file://` access and static hosting) |
| `corpus/` | H1 (`parallel/`, `debiased/`) and H2 (`steering/`) corpora; **Source of Truth in `mech-interp-manifold/corpus/`**, synced one-way via `tools/SyncSharedAssets.java` |
| `docs/` | Study design, methodology, empirical findings, and [`OUTPUT_CONTRACT.md`](docs/OUTPUT_CONTRACT.md) (**Source of Truth in this repo**; `docs/private/` is git-ignored) |
| `data/` | Synced raw experiment batch outputs (`run_*`, **Single Source of Truth**); supports contract `schema_version 1.0` (`manifest.json`) with legacy fallback |
| `tools/` | Java 25 single-file tools: zero-copy indexers (`tools/slice-and-scan/Index*.java`) and cross-repo sync (`tools/SyncSharedAssets.java`) |
| `view/` | Visual gallery viewer `viewer.html` and zero-copy index (`view_index.js`, `view_metadata.csv`) linking directly to `data/` images and interactive HTML plots |
| `stats/` | H2 steering viewer `steering_viewer.html` and index / slimmed cache (`stats_metadata.csv`, `steering_data.js`) without duplicating raw files |
| `sketch/` | Early visual prototypes and 3D Residual Stream experiments |

> **Requirements**: `presentation/` and both local viewers (`view/viewer.html`, `stats/steering_viewer.html`) are zero-build, dependency-free static web apps that open directly in a browser (see [`presentation/README.md`](presentation/README.md)); only the indexing and sync utilities under `tools/` require **JDK 25+** (run directly as single-file Java source).

### Cross-Repo Data Contract & Indexing / Sync

This repository (Consumer) and `mech-interp-manifold` (Producer) follow [`docs/OUTPUT_CONTRACT.md`](docs/OUTPUT_CONTRACT.md) (`schema_version` + `manifest.json`). Shared assets follow Single Source of Truth ownership: edit public `docs/` here, edit `corpus/` in `mech-interp-manifold`, and copy new `outputs/run_*` batches into `data/` before rebuilding the zero-copy indexes:

```bash
# Check or sync docs/ (llm-geo-iso -> mech-interp-manifold) and corpus/ (mech-interp-manifold -> llm-geo-iso)
java tools/SyncSharedAssets.java --check
java tools/SyncSharedAssets.java

# Rebuild view/ and stats/ indexes from data/ (zero-copy; prefers manifest.json, backward-compatible with legacy batches)
java tools/slice-and-scan/IndexViewArtifacts.java
java tools/slice-and-scan/IndexSteeringStats.java
```
