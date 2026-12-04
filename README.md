# LLM Geometric Isomorphism (`llm-geo-iso`)

探討大型語言模型（LLM）跨程式語言表徵幾何同構性（Python 3.13 vs. Java 8）與 Activation Steering 的實驗資料、分析產物與互動式簡報庫。

## 目錄結構

| 目錄 | 說明 |
| :--- | :--- |
| [`presentation/`](presentation/index.html) | 零建置互動式技術簡報（支援 `file://` 直接開啟與靜態託管） |
| `corpus/` | H1（`parallel/`、`debiased/`）與 H2（`steering/`）實驗語料；與實驗程式 repo 共用 |
| [`docs/`](docs/EMPIRICAL_FINDINGS.md) | 研究設計、方法論與實證發現文件；與實驗程式 repo 共用 |
| `data/` | 手動同步的各批次實驗原始輸出（`run_*`） |
| `tools/` | 實驗產物彙整與同步腳本（`tools/slice-and-scan/`） |
| [`view/`](view/viewer.html) | 表徵對齊與流形視覺化產物與靜態檢視器 |
| [`stats/`](stats/steering_viewer.html) | H2 Steering 統計紀錄與靜態檢視器 |
| `sketch/` | 簡報初期視覺與 3D Residual Stream 原型 |

## 快速入口

- **互動式簡報**：開啟 [`presentation/index.html`](presentation/index.html)
- **實證與設計文件**：
  - [`docs/EMPIRICAL_FINDINGS.md`](docs/EMPIRICAL_FINDINGS.md) — 跨模型 CKA、1-NN 與 Steering 實證結果
  - [`docs/METHODOLOGY_GUIDE.md`](docs/METHODOLOGY_GUIDE.md) — 實驗指標與分析方法指南
  - [`docs/MANIFOLD_EXPERIMENT_SPEC.md`](docs/MANIFOLD_EXPERIMENT_SPEC.md) — H1 / H2 研究規格
- **實驗結果檢視器**：[`view/viewer.html`](view/viewer.html)、[`stats/steering_viewer.html`](stats/steering_viewer.html)
