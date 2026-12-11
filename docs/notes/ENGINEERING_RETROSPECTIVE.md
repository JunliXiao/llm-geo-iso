# 實驗工程與工作流後記（Engineering Retrospective）

> **記錄時間**：2026-12-07  
> **背景**：本文件為「LLM 跨程式語言幾何同構（Python 3.13 vs. Java 8）與 Activation Steering」實驗收尾後的個人工程復盤，涵蓋 Repo 拓樸、實驗執行管線、資料介面契約、資料管理與資料庫取捨、人工檢閱工具建置、以及文件與簡報架構。供未來啟動下一個 Mechanistic Interpretability（機制可解釋性）或個人多模型實證研究時作為起手參考。

---

## 1. 緣起：這套架構是怎麼「長」出來的

這次實驗最初並沒有預先設計完整的雙 Repo 架構，而是隨著硬體環境與工作情境自然演變：

1. **遠端公用算力環境（NVIDIA DGX Spark）**：為了跑 1.7B–24B 的多模型殘差流抽取與干預，一開始直接建立實驗程式庫 `mech-interp-manifold`，在無頭（headless）Linux ARM64 環境下與其他 AI Agent 協作開發。
2. **本機分析與發表需求**：DGX 沒有螢幕環境，且屬於公司公用資產，不適合長期存放大量視覺化圖表與個人簡報草稿；因此把 `outputs/run_*` 複製回本機筆電，另開 `llm-geo-iso` 負責跨批次彙整、肉眼檢閱工具與 GitHub Pages 互動簡報。
3. **收尾階段的耦合暴露**：實驗接近尾聲時，兩個 Repo 之間浮現了三個典型問題——**隱性資料格式耦合**（下游工具靠檔名 Regex 猜欄位）、**靜態資產雙邊漂移**（`docs/`、`corpus/` 靠人工複製，且 `corpus/debiased/` 被忽略）、以及**資料重複複製導致的體積膨脹**（`view/` 與 `stats/` 複製了 `data/` 約 55 MB 的檔案）。

以下復盤每一層的真實取捨，以及「如果重來一次，第一天該怎麼做」。

---

## 2. Repo 拓樸：Monorepo vs. Multi-Repo

| 維度 | Monorepo（單一 Repo） | Multi-Repo（程式 / 分析分離） |
| :--- | :--- | :--- |
| **共用資產同步** | 零成本；改實驗程式、改語料、改規格可在同一個 commit 完成，不會出現 `docs/` 或 `corpus/` drift。 | 必須明確界定每個共用目錄的 **Single Source of Truth**，並維護單向同步工具，否則多台機器與多個 AI Agent 很容易讀到過期版本。 |
| **環境與依賴隔離** | 重型 GPU 實驗程式（PyTorch / Transformers / CUDA）與輕量靜態簡報混在同一份歷史中，遠端機 clone 時會連帶拉下簡報與歷史產物。 | 職責極乾淨：算力機只放實驗程式、本機與 GitHub Pages 只放資料與展示，互不干擾。 |
| **權限與部署** | 若有公用機／私人機邊界，或只希望公開簡報與資料而非草稿，權限切分較麻煩。 | 可獨立控制發布節奏與 GitHub Pages 部署。 |

### 實務建議
- **探索與快速迭代期（Day 1）**：只要沒有硬性的權限或公用機隔離需求，**優先採用 Monorepo**（例如 `experiments/`、`analysis/`、`corpus/`、`docs/`、`presentation/`），把精力留在假說驗證而不是跨庫同步。
- **若因公用 GPU 機或發布需求必須拆分**：**開工第一天就要立好規則**——哪個 Repo 擁有 `corpus/`、哪個 Repo 擁有 `docs/`，並寫好一支單向同步腳本（附 `--check` 檢查 drift）。同時特別注意**衍生態語料（如 `corpus/debiased/`）**：若體積不大（數十個小文字檔），直接納入版控遠比「`.gitignore` 忽略 + 靠執行時動態重建」安全，否則跨機器 pull 後同步時極易出現「`parallel/` 已更新、`debiased/` 仍停在舊版」的假同步陷阱。

---

## 3. 執行流程：單次探索（Notebook）vs. 批次實驗（CLI）

這次在 `mech-interp-manifold` 採用的「**雙入口共用單一核心管線（`src/pipeline.py`）**」非常成功，值得未來直接沿用：

- **Notebook 負責「單模型深度探索」**：模型在 Cell 1 載入一次後常駐記憶體，方便反覆微調單一實驗步驟（例如測試不同層、調整 `alpha` 範圍、即時旋轉 Plotly 3D 流形圖）。但**切忌把正式實驗邏輯長期留在 Notebook Cell 裡**，否則難以版控與批次重跑。
- **CLI 批次腳本負責「多模型規模化對照」**：一旦流程定型，立刻抽進 `src/pipeline.py`，由 `scripts/run_batch_experiments.py` 驅動，並確保四件工程護欄：
  1. **顯存徹底回收**：單模型結束無論成功或失敗，必在 `finally` 區塊解除模型與張量參照、`gc.collect()`、`torch.cuda.empty_cache()`，避免多模型連跑時 OOM。
  2. **錯誤隔離**：單一模型失敗時將完整 traceback 寫入 `<model>/error.log` 並標記 `status_by_model[m] = "failed"`，不中斷整批其餘模型。
  3. **無頭環境繪圖後備**：在無頭 Linux ARM64 上，Plotly + Kaleido/Chromium 匯出靜態 PNG 經常失敗；保留互動 `.html`（使用 `include_plotlyjs="cdn"` 讓單檔維持在 ~15 KB）並內建 Matplotlib `Agg` 作為 PNG 後備繪製，能避免整批實驗卡死在繪圖步驟。
  4. **後處理驗證務必落地**：這次最大的遺漏之一是 `eval_steering_correctness.py`（以真實 `javac` + `java` 跑單元測試驗證意圖正確率）早期只把結果 `print` 到終端機，未寫入檔案。未來任何會被引用進報告或簡報的指標，都應該直接寫回該批次的結構化產物（如回寫 `steering_*.{json,csv}` 並產出 `correctness_summary.{json,csv}`）。

---

## 4. 實驗資料規格：Day-1 的 Data Contract 與 Provenance

多模型實驗中，Producer 與 Consumer 之間最隱蔽的脆弱點不在程式碼 import，而在**「靠檔名與目錄結構的默契」**。當下游工具必須用 Regex 去猜 `_L(\d+)`、`_debiased`、`run_\d{8}_\d{6}` 時，上游只要改個命名規則，下游就會靜默漏抓。

### 最小可行資料契約（Minimum Viable Contract）
每個 `outputs/run_YYYYMMDD_HHMMSS[_<tag>]/` 從第一批實驗就該具備三個檔案／欄位：

1. **`schema_version`（語意版本）**：放進 `run_config.json` 與 `manifest.json`。下游讀取時先驗版本——major 版本不符（例如 `2.0`）直接 fail-fast 報錯，絕不靜默解析錯誤；舊批次若無版本號則明確走 `legacy` 相容路徑。
2. **`manifest.json`（產物清單）**：由 Producer 在批次結束時自動生成，顯性列出每個檔案的 `model`、`category`（`visual` / `steering` / `data` / `report` / `log`）、`experiment_item`、`layer`、`is_debiased`、`axis_name`、`rel_path`。下游分析工具只讀 manifest，檔名怎麼調整都不會弄壞下游。
3. **Provenance（可追溯性中繼資料）**：在 `run_config.json` 自動寫入 `git_commit`、`git_dirty` 與 `corpus_sha256`。跨機器搬運結果時，**務必保持原始 `run_id` 資料夾名稱不改動**，避免資料夾名與 `run_config.json` 內的 `run_id` 脫節。

> **契約文件形式**：對個人或小團隊研究而言，一份精簡的 Markdown（如 `OUTPUT_CONTRACT.md`）往往比完整的 JSON Schema 更實用——人類十秒就能掃完確認，AI Agent 也能直接依表格寫出精準的 Producer／Consumer 程式，且不需同時維護 `.md` 與 `.schema.json` 雙份規格。

---

## 5. 實驗資料管理：Write Layout vs. Read Index，以及資料庫取捨

### 本質認知：為什麼索引層是必要的？
- **寫入端（`data/run_*/<model>/`）是 Write-Optimized Layout**：GPU 推論一次只能把一個模型權重載入 VRAM，因此產物天然按 `批次 → 模型 → 各項實驗` 組織。
- **分析端是 Read-Optimized Multi-Dimensional Slice**：研究者想看的是「固定某個實驗項目（例如 `manifold_pca3d_debiased`）橫跨 10 個模型對比」，或「固定某題 `prompt_id` 與 `α = +0.2` 比較不同批次與模型」。

因此，**分析端一定需要一層「跨批次、跨模型的次級索引（Secondary Index / Read Model）」**——但這層索引**絕對不應該實體複製原始大檔**。這次重構把 `view/` 與 `stats/` 改為純索引層、刪除重複的模型資料夾後：
- `view/` 從 **47.2 MB → 207.7 KB**（-99.6%），直讀 `data/` 內唯一的 PNG 與互動 HTML。
- `stats/` 從 **9.8 MB → 1.73 MB**（-82.4%），移除重複 JSON/CSV，並將打包快取瘦身。

### 關於資料瘦身的實測教訓：先量測，不要猜
在剖析原本 5.3 MB 的 `stats/steering_data.js` 前，直覺以為體積來自生成程式碼（`generated_text`）；實際量測後才發現：
- 所有 1,239 筆 `generated_text` 加起來僅 **0.40 MB**。
- 真正吃掉 **2.96 MB（56%）** 的元兇，竟然是數十筆編譯失敗時 `javac` 吐出的超大錯誤堆疊（單筆高達 **133 KB**）！
- 加上重複的零值 `kw:*: 0` 與與 `generated_text` 相同的 `raw_generated_text`，只要做「非零關鍵字壓縮 + 原文去重 + `compile_message` 截斷 2 KB（附原始檔路徑）」，不用改架構就能直接砍掉近 70% 體積。

### 是否該引進資料庫工具？Client-Server 還是 Embedded？

| 方案 | 適用規模與情境 | 優缺點評估 |
| :--- | :--- | :--- |
| **純檔案 + 輕量索引腳本**（本次做法） | **< 20 批次、數千筆紀錄**；需要 Git 版控、離線 `file://` 開啟與 GitHub Pages 展示。 | 零依賴、跨機器複製即用、Git diff 透明；缺點是無法直接寫 ad-hoc SQL 做複雜聚合。 |
| **Embedded DB（DuckDB / SQLite）** | **數十批次以上、數萬筆生成紀錄或大量逐層／逐 token 張量統計表**。 | **強烈推薦作為升級首選**。無須架設伺服器、單檔可搬運；尤其是 **DuckDB**，可以直接對 `data/run_*/**/*.{csv,parquet,json}` 下 SQL 查詢而無需先匯入，完美符合「`data/` 唯一真源 + 唯讀分析層」的哲學。 |
| **Client-Server DB（PostgreSQL / MySQL）** | 多人同時寫入、需要網路存取控制或線上服務後端。 | **個人 Mech-Interp 研究幾乎不需要**。維護資料庫服務、備份、跨工作機／私人機同步的成本遠大於收益。 |

**結論**：下次若實驗規模明顯擴大（例如測 30 個模型 × 50 題 × 多組 Steering 軸向），**寫入端維持檔案樹（結構化大表改存 Parquet 以節省空間），分析端引進 Embedded DuckDB 做跨批次 SQL 探索**，同時保留極輕量的前端索引匯出給檢視器使用。

---

## 6. 手工檢閱資料的效率提升與小工具建置

Mech-Interp 實驗極度依賴「**結合定量指標與定性肉眼檢閱**」——單看平均 CKA 可能被表面命名偏誤騙過，單看 `javac` 編譯率可能漏掉模型只輸出空殼或改寫題意。面對上百張圖表與上千段生成碼，手動開資料夾點檔案效率極低，投資幾小時打造專屬檢視工具的回報率極高：

1. **多維聯動篩選（Faceted Filtering）**：任一維度篩選後，其餘下拉選單即時重算剩餘筆數並停用無資料選項，避免不斷選到空結果。
2. **Baseline 並排對照（Side-by-Side Diff）**：檢視 Activation Steering 時，自動將 `α ≠ 0` 與同模型、同層、同題目的 `α = 0.0` 並排並高亮差異行，一眼即可判斷干預是否真正改變演算法結構而非隨機雜訊。
3. **靜態縮圖牆 × 互動圖聯動**：圖庫頁面用 PNG + `loading="lazy"` 快速掃描跨模型趨勢；看到異常案例時，點擊卡片或 Lightbox 的「互動圖 ↗」直接開啟 `data/` 內對應的 Plotly 3D HTML 旋轉確認分群細節。
4. **前端效能底線**：表格超過數百筆就加分頁（如 100 筆／頁）並支援鍵盤 `↑`/`↓` 快速切換列，避免 DOM 膨脹卡頓並大幅減少人工檢閱疲勞。
5. **本機工具鏈一致化**：GPU 實驗端必然使用 Python 生態；但本機分析與索引工具可選擇自己最順手、零建置的工具（例如本次全數統一為 **JDK 25 單檔原始碼直跑**，無需 Maven/Gradle 或虛擬環境）。若未來希望連同 `steering_data.js` 這個瘦身快取都省掉、徹底純 `fetch("../data/...")`，也可以直接用 JDK 內建的 `jwebserver` 一行啟動本機靜態伺服器。

---

## 7. 文件架構與技術簡報的形式

### 三層研究文件分工（極建議沿用）
這次將公開文件拆成三層，加上一層本機私有區，讓不同目的的讀者與 AI Agent 都能快速對焦：
- **實驗規格書（`MANIFOLD_EXPERIMENT_SPEC.md`）**：嚴謹定義假說、數學公式、對照組與評估口徑（給寫程式與技術評審看）。
- **方法論白話指南（`METHODOLOGY_GUIDE.md`）**：用直覺與幾何類比解釋核心概念（給跨領域讀者與半年後的自己看）。
- **實證發現報告（`EMPIRICAL_FINDINGS.md`）**：以實際數據表與代表性案例串起結論，直接作為簡報與文章的內容骨幹。
- **私有草稿區（`docs/private/`，納入 `.gitignore`）**：存放口語筆記、講稿、討論草稿，保持公開版控乾淨。

### 技術簡報形式：零建置互動網頁（Pure HTML / CSS / Vanilla JS）
這次捨棄 PowerPoint / Slidev / Reveal.js 建置鏈，改用純 HTML/CSS/Vanilla JS 搭配傳統 `<script>` 載入數據與多語字典，實戰下來的得失非常鮮明：

- **最大優勢是「耐久度與零摩擦」**：
  - `file://` 雙擊即可離線演講（完全不怕會場網路異常或權限鎖定）。
  - 直接推上 GitHub Pages 即可公開分享，無需 GitHub Actions build pipeline。
  - 沒有 `node_modules` 與前端框架版本腐朽問題，五年、十年後打開依然能完整運作。
  - 可自由嵌入客製化視覺元素（如 3D Residual Stream Canvas、互動語料切換器、圖片 Lightbox、中英文即時切換）。
- **必須清楚的邊界**：簡報底下的資料檔（如 `presentation/data/corpus-data.js`、`presentation/assets/*.png`）本質上是「**發表當下的凍結快照（Frozen Snapshot）**」，刻意與 `data/` 解耦。這在定稿後反而是優點——未來就算新增或重跑實驗，也不會意外破壞既有的簡報敘事與頁碼對應；但若在實驗中期就開始做簡報，要意識到簡報裡的數字與圖表不會隨 `data/` 自動更新。

---

## 8. 下次啟動新 Mech-Interp 專案的 Day-1 Checklist

1. **先決架構**：無公用機隔離需求就用 Monorepo；若拆分雙 Repo，第一天就寫好 `SyncSharedAssets` 並明定 Source of Truth。
2. **管線分離**：Notebook 只做單模型探索；多模型批次一律走共用 `pipeline.py` + CLI（含顯存釋放、錯誤隔離、無頭繪圖後備）。
3. **契約先行**：第一批實驗就輸出 `run_config.json`（含 `schema_version`、`git_commit`、`git_dirty`、`corpus_sha256`）與 `manifest.json`。
4. **評估落地**：所有編譯、單元測試或 LLM-as-a-Judge 驗證結果一律存檔並納入 manifest，不依賴終端機輸出。
5. **零複製索引**：原始產物只留一份在 `data/`；分析與檢視器靠輕量索引（小規模用靜態 JS/CSV，大規模用 Embedded DuckDB + Parquet）驅動，絕不複製大檔。
6. **語料與 `.gitignore`**：小型去識別化語料直接納版控；`.gitignore` 一開始就封死 `.ipynb_checkpoints/`、`__pycache__/`、`*.class` 與大型權重檔。
7. **檢視器優先於簡報**：先做出支援多維篩選與 Baseline Diff 的離線 Viewer 加速洞察，等核心發現定案後，再以零建置靜態網頁凍結快照製作簡報。
