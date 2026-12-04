<p align="center">
  <img src="sketch/residual.svg" width="96" alt="Residual Stream Emblem" />
</p>

# LLM Geometric Isomorphism (`llm-geo-iso`)

探討大型語言模型（LLM）跨程式語言表徵幾何同構性（Python 3.13 vs. Java 8）與 Activation Steering 的實驗資料、分析產物與互動式簡報庫。

- **線上簡報（GitHub Pages）**：https://junlixiao.github.io/llm-geo-iso/presentation/index.html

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
