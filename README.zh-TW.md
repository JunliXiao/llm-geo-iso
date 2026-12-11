[English](README.md) | [繁體中文](README.zh-TW.md)

<p align="center">
  <img src="sketch/residual.svg" width="96" alt="Residual Stream Emblem" />
</p>

# LLM Geometric Isomorphism (`llm-geo-iso`)

探討大型語言模型（LLM）跨程式語言表徵幾何同構性（Python 3.13 vs. Java 8）與 Activation Steering 的實驗資料、分析產物與互動式簡報庫。

- **研究短文（Project Page）**：*即將推出*（規劃為單頁圖文短文，作為主要對外研究敘事入口）
- **線上互動簡報（GitHub Pages）**：[https://junlixiao.github.io/llm-geo-iso/presentation/index.html?lang=zh-TW](https://junlixiao.github.io/llm-geo-iso/presentation/index.html?lang=zh-TW)
- **實驗程式庫**：[JunliXiao/mech-interp-manifold](https://github.com/JunliXiao/mech-interp-manifold)

## 核心實證發現（Key Findings）

- **H1 · 跨語言幾何同構**：在 12 道去識別化（Debiased）Python 3.13 vs. Java 8 演算法的無參數 1-NN 檢索中（瞎猜基準 `8.3%`），`Mistral-24B` Base 與 Instruct 皆達 **100%**，`Qwen3-4B-Instruct-2507` 與 `Qwen2.5-Coder-14B` 達 **91.7%**；繁中微調模型 `TAIDE-12B` 僅 **29.2%**，同底座的 `gemma-3-12b-it` 則為 `79.2%`。
- **H2 · 跨語言因果干預**：僅從純 Python 迴圈／函數式對照樣本提取方向向量，在中性 Java 題幹上注入 Java 殘差流，可誘發 `.stream()` 改寫；在正向干預後轉為函數式寫法且通過 `javac` 編譯的樣本中，**95.7%（45 / 47）** 亦通過執行期單元測試。14B–24B 模型的黃金干預深度集中在 **0.41–0.51** 中層（`Qwen2.5-Coder-14B` @ L21 亦可雙向推回 `for` 迴圈）。

## 研究筆記與規格文件（`docs/`）

- [`docs/MANIFOLD_EXPERIMENT_SPEC.md`](docs/MANIFOLD_EXPERIMENT_SPEC.md) — 機制同構性理論假說與實驗規格書
- [`docs/METHODOLOGY_GUIDE.md`](docs/METHODOLOGY_GUIDE.md) — 實驗方法論與高維幾何直覺白話指南
- [`docs/EMPIRICAL_FINDINGS.md`](docs/EMPIRICAL_FINDINGS.md) — 跨模型實證發現與機制案例分析報告
- [`docs/OUTPUT_CONTRACT.md`](docs/OUTPUT_CONTRACT.md) — 雙 Repo 實驗產物資料介面契約（`schema_version 1.0`）

## 目錄結構

| 目錄 | 說明 |
| :--- | :--- |
| [`presentation/`](presentation/README.md) | 互動式技術簡報（支援 `file://` 直接開啟與靜態託管） |
| `corpus/` | H1（`parallel/`、`debiased/`）與 H2（`steering/`）實驗語料；**Source of Truth 在 `mech-interp-manifold/corpus/`**，透過 `tools/SyncSharedAssets.java` 單向同步 |
| `docs/` | 研究設計、方法論、實證發現與介面契約 [`OUTPUT_CONTRACT.md`](docs/OUTPUT_CONTRACT.md)（**Source of Truth 在本庫**；`docs/private/` 不納入版控） |
| `data/` | 實驗批次原始輸出，由 `mech-interp-manifold/outputs/` 手動複製（`run_*`，**唯一資料來源 Single Source of Truth**）；支援契約 `schema_version 1.0`（`manifest.json`）並向下相容歷史無 manifest 批次 |
| `tools/` | Java 25 單檔工具：索引建置器（`tools/slice-and-scan/Index*.java`）與雙 Repo 單向同步（`tools/SyncSharedAssets.java`） |
| `view/` | 表徵對齊與流形圖庫檢視器 `viewer.html` 與零複製索引（`view_index.js`、`view_metadata.csv`，直讀 `data/` 原圖與互動 HTML） |
| `stats/` | H2 Steering 檢視器 `steering_viewer.html` 與索引／瘦身快取（`stats_metadata.csv`、`steering_data.js`，不重複複製原始檔） |
| `sketch/` | 簡報初期視覺與 3D Residual Stream 原型 |

> **執行環境需求**：`presentation/` 互動簡報與兩個本地檢視器（`view/viewer.html`、`stats/steering_viewer.html`）皆為零建置、無外部依賴的純靜態網頁，直接以瀏覽器開啟即可（詳見 [`presentation/README.md`](presentation/README.md)）；僅 `tools/` 底下的索引與同步工具需要 **JDK 25+**（單檔原始碼直接執行）。

## 雙 Repo 介面契約與索引／同步指令

本庫（Consumer）與實驗程式庫 `mech-interp-manifold`（Producer）之間依 [`docs/OUTPUT_CONTRACT.md`](docs/OUTPUT_CONTRACT.md) 約定 `schema_version` 與 `manifest.json`。共用資產以單一真實來源（Source of Truth）管理：`docs/` 頂層公開文件僅於本庫編輯、`corpus/` 僅於 `mech-interp-manifold` 編輯；新批次 `outputs/run_*` 複製至本庫 `data/` 後，執行零複製索引建置器更新 `view/` 與 `stats/` 索引：

```bash
# 檢查或執行 docs/ (llm-geo-iso -> mech-interp-manifold) 與 corpus/ (mech-interp-manifold -> llm-geo-iso) 單向同步
java tools/SyncSharedAssets.java --check
java tools/SyncSharedAssets.java

# 以 data/ 為唯一來源重建 view/ 與 stats/ 索引（零複製，優先讀取 manifest.json 並自動相容歷史批次）
java tools/slice-and-scan/IndexViewArtifacts.java
java tools/slice-and-scan/IndexSteeringStats.java
```

## Credits

銳力科技股份有限公司
