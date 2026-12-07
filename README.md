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
| [`presentation/`](presentation/README.md) | 零建置互動式技術簡報（支援 `file://` 直接開啟與靜態託管） |
| `corpus/` | H1（`parallel/`、`debiased/`）與 H2（`steering/`）實驗語料；與實驗程式 repo 共用 |
| `docs/` | 研究設計、方法論與實證發現文件（`docs/private/` 不納入版控）；與實驗程式 repo 共用 |
| `data/` | 手動同步的各批次實驗原始輸出（`run_*`） |
| `tools/` | 實驗產物彙整與同步腳本（`tools/slice-and-scan/`） |
| `view/` | 表徵對齊與流形視覺化產物，附本地靜態檢視器 `viewer.html` |
| `stats/` | H2 Steering 統計紀錄，附本地靜態檢視器 `steering_viewer.html` |
| `sketch/` | 簡報初期視覺與 3D Residual Stream 原型 |

> **註**：`view/viewer.html` 與 `stats/steering_viewer.html` 皆為本地分析使用，直接讀取本機檔案產物；互動式簡報請參閱 [`presentation/README.md`](presentation/README.md)。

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
| `corpus/` | H1 (`parallel/`, `debiased/`) and H2 (`steering/`) corpora; shared with the experiment runner repo |
| `docs/` | Study design, methodology, and empirical findings (`docs/private/` is git-ignored); shared with the experiment runner repo |
| `data/` | Manually synced raw experiment batch outputs (`run_*`) |
| `tools/` | Artifact aggregation and sync scripts (`tools/slice-and-scan/`) |
| `view/` | Representation alignment and manifold plots with local viewer `viewer.html` |
| `stats/` | H2 steering statistics logs with local viewer `steering_viewer.html` |
| `sketch/` | Early visual prototypes and 3D Residual Stream experiments |

> **Note**: `view/viewer.html` and `stats/steering_viewer.html` run locally and read local output files directly. See [`presentation/README.md`](presentation/README.md) for presentation details.
