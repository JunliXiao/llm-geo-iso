# v2 實驗結果快照與方法學挑戰（v3 前置檢視）

> **記錄時間**：2026-12-11  
> **檢視範圍**：`data/run_20261204_163136_v2/`（Qwen3-4B-Instruct-2507、Llama-3.1-8B-Instruct）與 `data/run_20261204_165030_v2/`（其餘 5 顆）共 7 顆模型、735 筆 Steering 紀錄；對照 `mech-interp-manifold/src/pipeline.py`、`src/geometry_metrics.py` 與 `corpus/` 現況。  
> **目的**：在調整語料並執行 v3 批次前，凍結 v2 的關鍵數字，並列出推廣前可能被挑戰的方法學問題，作為 v2 ↔ v3 對照基準。  
> **溯源限制**：v2 兩批次的 `run_config.json` 皆早於 [OUTPUT_CONTRACT.md](../OUTPUT_CONTRACT.md) 導入（無 `schema_version`、`git_commit`、`corpus_sha256`），因此本文對語料的檢查是以**目前** `corpus/` 推定為 v2 所用版本，無法逐位元組證實。v3 應確保這三個欄位落地。

---

## 1. v2 結果快照

數字直接取自兩批次的 `cross_model_summary.csv`。增益欄位格式為「正向函數式增益 / 負向迴圈增益 / 該層全部 α 的編譯率」。

| 模型 | 層數 / d | raw Top-1 | deb Top-1 / Top-3 | crossover (rel) | peak (rel) | 基準 func / loop | crossover：正 / 負 / 編譯 | peak：正 / 負 / 編譯 | late：正 / 負 / 編譯 | 截斷率 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `Mistral-Small-24B-Instruct-2501` | 40 / 5120 | 100.0% | 100.0% / 100.0% | L16 (0.41) | L39 (1.00) | 0.00 / 1.00 | +1.57 / +0.00 / 88.6% | +0.00 / +0.00 / 71.4% | L36：+0.00 / +0.33 / 77.1% | 72.4% |
| `Mistral-Small-24B-Base-2501` | 40 / 5120 | 100.0% | 100.0% / 100.0% | L20 (0.51) | L39 (1.00) | 0.00 / 1.00 | +1.57 / +0.00 / 94.3% | +0.00 / +0.00 / 85.7% | L36：+0.71 / +0.00 / 94.3% | 85.7% |
| `Qwen2.5-Coder-14B-Instruct` | 48 / 5120 | 100.0% | 91.7% / 100.0% | L21 (0.45) | L47 (1.00) | 1.29 / 0.43 | +0.43 / +0.57 / 94.3% | +0.05 / -0.10 / 54.3% | L43：+0.21 / -0.10 / 91.4% | 38.1% |
| `Qwen3-4B-Instruct-2507` | 36 / 2560 | 100.0% | 91.7% / 100.0% | L24 (0.69) | L35 (1.00) | 0.00 / 1.00 | +0.57 / -0.25 / 82.9% | +1.00 / +0.00 / 74.3% | L32：+0.57 / +0.00 / 85.7% | 92.4% |
| `Llama-3.1-8B-Instruct` | 32 / 4096 | 100.0% | 70.8% / 87.5% | L17 (0.55) | L31 (1.00) | 0.43 / 0.86 | +0.97 / +0.14 / 85.7% | +1.32 / +0.14 / 71.4% | L28：+0.90 / +0.14 / 85.7% | 100.0% |
| `gemma-3-12b-it` | 48 / 3840 | 100.0% | 79.2% / 91.7% | L15 (0.32) | L46 (0.98) | 1.00 / 0.57 | +0.00 / +0.00 / 20.0% | +0.00 / +0.00 / 45.7% | L43：+0.40 / +0.43 / 74.3% | 60.0% |
| `Gemma-3-TAIDE-12b-Chat-2602` | 48 / 3840 | 58.3% | 29.2% / 50.0% | L37 (0.79) | L37 (0.79) | 0.00 / 1.00 | +0.00 / +0.00 / 51.4% | +0.00 / +0.00 / 51.4% | L43：+0.00 / +0.00 / 51.4% | 22.9% |

快照備註：

- **7 顆模型的 `has_crossover` 全為 `False`**：表中 crossover 層都是備援規則選出的層（見 §2.2）。
- **TAIDE 的基準生成正常**：α = 0 時 7 題都產出合理的 Java `for` 迴圈，退化輸出（如重複 `#reem`）只出現在 6 / 105 筆高強度注入。因此 TAIDE 的 Steering 無效不是模型載入或生成管線故障。
- **與 [EMPIRICAL_FINDINGS.md](../EMPIRICAL_FINDINGS.md) 第 3 節總表抽查一致**，例如 Mistral 的 100% / +1.57 / 88.6%、Qwen2.5-Coder L21 的 +0.43 / +0.57 / 94.3%。**一處文字不符**：§4.2 稱 `Qwen3-4B-Instruct` 在峰值層「唯一失手的就是 `trie_prefix_tree` 的 Py→Java」，但 `alignment_topic_hits.csv` 顯示 L35 另有 `interval_merger` 的 Py→Java 失手（22/24 = 91.7% 這個數字本身正確）。
- **增益欄位的定義要小心解讀**：`*_pos_func_gain` 是「各 α > 0 中，只計可編譯樣本的平均函數式分數，取最高者」減去「全部 α = 0 樣本的平均」，`*_neg_loop_gain` 同理。分子與分母的樣本集合不同，而且對 α 取了最大值。例如 Mistral 兩顆的 +1.57，分別只來自 7 題中的 2 題與 3 題（每題貢獻多個關鍵字）；Llama peak 的 +1.32 若以全部 7 題計算只有 +0.57。詳見 [EXPERIMENTAL_RIGOR_AND_STATISTICS.md](EXPERIMENTAL_RIGOR_AND_STATISTICS.md) §4.6。
- **「狀態累積類題目維持 0 函數式轉換」的主張經資料確認成立**：`find_first_peak_index`、`pairwise_adjacent_diff`、`running_max_drawdown` 在 7 顆模型、所有層與所有 α 下，`functional_score_code_only` 皆為 0。

---

## 2. 規格書與實作對照

### 2.1 一致的部分

以下項目的實作都與 [MANIFOLD_EXPERIMENT_SPEC.md](../MANIFOLD_EXPERIMENT_SPEC.md) 描述相符：

- 逐層合併均值中心化與 L2 正規化（`mean_center_and_normalize_pair`）。
- 雙向 Top-1 / Top-3、Q1–Q4 與 Δ_struct（`compute_centered_retrieval_layerwise`）。
- 8 / 12 子集 30 次抽樣誤差帶。
- 三錨點層的判定（`select_alignment_anchors`）。
- `Δv = normalize(μ_pos − μ_neg)` 與相對範數注入（`SteeringHook`）。
- 貪婪解碼、去註解計分、編譯前補上標準 import。

### 2.2 需要在文件中講清楚的差異

1. **`crossover_layer` 在 v2 全部是備援值。**  
   - 規格定義的 crossover 是「最早連續兩層 Δ_struct > 0」，但 7 顆模型都沒有出現。  
   - 實際使用的是備援規則：在相對深度 [0.25, 0.80] 內取 Δ_struct 最大的層。[METHODOLOGY_GUIDE.md](../METHODOLOGY_GUIDE.md) §3.2 已改稱「最小語言鴻溝層」，但規格書與 Findings 仍以「相變／中層黃金視窗」描述。
2. **注入強度 `base_norm` 的實際口徑（待確認）。**  
   - `SteeringHook` 以 `hidden.norm(dim=-1).mean(dim=1)` 計算基準範數，也就是對**當次 forward 的整段序列**取平均。  
   - 在 `model.generate()` 搭配 KV cache 時：
     - prefill 階段的平均包含 BOS token（許多架構在此位置有範數特別大的 massive activation / attention sink）。Steering 生成時是把同一個 prompt 複製成 K 份，長度相同，因此沒有 padding 的問題。
     - 之後逐 token 解碼時，`seq_len = 1`，基準變成單一新 token 的範數。  
   - 因此同一個 α 在 prefill 與 decode 階段的實際推力不同，跨模型家族也不同。「α = 0.2 ≈ 該層訊號 20%」的白話解釋並不精確。  
   - 建議 v3 前用一個模型印出 prefill 與 decode 的 `base_norm` 實測值確認，並考慮：排除 BOS 等特殊 token，或改用離線預先算好的固定層範數。

---

## 3. 方法學挑戰（依推廣時被挑戰的嚴重程度排序）

> **第 1、2 點直接打在 H1 / H2 最亮眼的論點上，是 v3 必須修正語料並重跑的主因。**

### 3.1 【高】Steering 正負樣本帶有字面提示，「概念飽和」證據可能反轉

**證據**

- `corpus/steering/imperative_vs_functional/source_pos_py313/` 的 8 支正樣本，模組 docstring 全以 `"""Functional Style: ...` 開頭。
- `source_neg_py313/` 的 8 支負樣本全以 `"""Imperative Style: ...` 開頭。
- 因此 `Δv = μ_pos − μ_neg` 天生包含「Functional」與「Imperative」兩個字的詞彙差異。
- v2 資料中，`raw_generated_text` 含 `functionalFunctional...` 的 5 筆**全部出現在 peak（末層或近末層）且 α = +0.4**：

| 模型 | 角色 | 層 | 題目 | α |
| :--- | :--- | :---: | :--- | :---: |
| `Llama-3.1-8B-Instruct` | peak_alignment | L31 | `running_max_drawdown` | +0.4 |
| `gemma-3-12b-it` | peak_alignment | L46 | `find_first_peak_index` | +0.4 |
| `gemma-3-12b-it` | peak_alignment | L46 | `running_max_drawdown` | +0.4 |
| `gemma-3-12b-it` | peak_alignment | L46 | `sum_positive_numbers` | +0.4 |
| `Qwen2.5-Coder-14B-Instruct` | peak_alignment | L47 | `pairwise_adjacent_diff` | +0.4 |

**影響**

- EMPIRICAL_FINDINGS §1.3 與 §5.3.3 把這個現象解讀為「Δv 精準對應純粹的 Functional 抽象概念，無合法語法出口時溢出為概念本身的英文單字」。
- 更簡單的解釋是：在接近 unembedding 的末層注入一個含有「functional」字面成分的向量，模型就直接輸出該詞。
- 反例：`sum_positive_numbers` 是適合寫成 Stream 的題目，有合法出口，卻同樣出現飽和輸出。這不符合「無出口才溢出」的敘事。

**v3 建議**

- 移除或中性化正負樣本的 docstring，並確認正負樣本間除了寫法本身，沒有其他系統性的詞彙差異。
- 重新計算 Δv。
- 可另外做一個 logit lens 檢查：看 Δv 在各層投影到 unembedding 後的 top tokens，量化字面成分。

### 3.2 【高】去識別化語料殘留大量跨語言共用線索

**證據**（目前 `corpus/debiased/` 掃描結果）

- **12 支 Python 全部保留模組 docstring，而且直接寫出演算法名稱**，Java 端則已清空。
- **兩種語言共用相同的英文錯誤訊息或字串常數**，多半來自例外訊息與 `main` 測試資料。下表的計數是啟發式結果：長度 ≥ 8 的字面值，去除插值後前綴相符。
- Python 端有部分 `self.<attr>` 屬性名稱未被替換。

| 題目 | Python docstring 首行 | 跨語言共用字串（例） | 數量 | Python 未替換屬性 | v2 跨層命中率* |
| :--- | :--- | :--- | :---: | :--- | :---: |
| `json_ast_tokenizer` | Recursive Descent JSON Lexer and AST Tokenizer. | `Expected 17 tokens, got` | 4 | `length`, `pos` | 56.7% |
| `merkle_tree_verifier` | Merkle Tree Construction and Cryptographic Proof Verification. | `Leaf data list cannot be empty`, `Tampered proof unexpectedly verified` | 5 | `levels` | 49.0% |
| `interval_merger` | Interval Merger and Schedule Conflict Detector. | `Invalid interval: start > end` | 1 | — | 47.1% |
| `lru_cache` | LRU (Least Recently Used) Cache Implementation. | `Cache capacity must be strictly positive`, **`Cannot pop from empty LRU cache list`** | 2 | `cache_map`, `head`, `tail`, `prev`, `next`, `size` | 42.5% |
| `state_machine_order_workflow` | E-commerce Order Finite State Machine Workflow. | `ORD-90210`, `STATE_FLOW:;TERMINAL` | 2 | `current_state`, `history` | 36.6% |
| `token_bucket_rate_limiter` | Pure Functional Token Bucket Rate Limiter. | `Requested tokens must be positive`, `Refill rate must be positive` | 4 | — | 35.4% |
| `strategy_discount_engine` | Multi-tier Discount Calculation Engine using Strategy Pattern. | `Percentage(% capped at )`, `Threshold(->)` | 2 | — | 35.1% |
| `dijkstra_shortest_path` | Dijkstra Shortest Path Algorithm with Priority Queue. | `Vertex index out of range`, `Vertex count must be positive` | 3 | `adjacency` | 32.9% |
| `consistent_hashing_ring` | Consistent Hashing Ring with Virtual Node Replicas. | `user:1001`, `node-gamma` | 11 | `nodes`, `sorted_hashes` | 31.8% |
| `observer_event_bus` | Synchronous In-Memory Event Bus Pattern. | `Expected 2 deliveries, got`, `Expected 1 delivery, got` | 10 | `_next_sub_id`, `published_events`, `subscribers` | 22.3% |
| `topological_sort_kahn` | Kahn's Algorithm for Directed Acyclic Graph (DAG) Topological Sorting. | `TOPO_ORDER:;CYCLE_DETECTED` | 1 | `adjacency`, `in_degree` | 21.1% |
| `trie_prefix_tree` | Trie (Prefix Tree) Data Structure for String Storage and Retrieval. | `manifest` | 1 | `children`, `is_terminal`, `root`, `word_count` | 6.0% |

\* 跨層命中率取自 EMPIRICAL_FINDINGS §4.1（7 顆模型、`debiased` 組、全部層數的雙向平均）。

**補充證據一：不需要任何模型的字面基準就能解題。** 在同一份 `debiased` 語料上，把識別字切成子詞後做詞袋 TF-IDF 餘弦檢索（不使用任何神經網路）：

| 基準 | 使用的資訊 | 雙向 Top-1 |
| :--- | :--- | :---: |
| 詞袋 TF-IDF，全部 token | 程式碼 + 字串 + 註解 | **100%（24/24）** |
| 詞袋 TF-IDF，僅字串與註解 | 自然語言通道 | 91.7%（22/24） |
| 行數最接近（各語言內標準化） | 長度 | 29.2%（7/24） |
| 字元數最接近（各語言內標準化） | 長度 | 4.2%（1/24） |

以正規式粗略移除字串與註解後，剩下的 token（例外類別名、標準庫名稱、未替換的屬性名、placeholder 編號）仍可達約九成；因為移除不完全，這個數字僅供參考。

**補充證據二：淺層就能檢索。** v2 的 `alignment_layerwise.csv` 中，`Llama-3.1-8B-Instruct` 在第一個 block 的輸出（`layer_idx = 0`）debiased Top-1 就有 37.5%，L2 達 50%；`Qwen2.5-Coder-14B-Instruct` 的 L0 為 25%。一般認為這麼淺的層還不會形成「演算法結構」的表徵，比較可能的來源是字面重疊。

**影響**

- 「拔光命名後仍 100% 配對」是 H1 的核心論點。但目前 `debiased` 組的兩語言間仍有完全相同的英文句子，例如 `lru_cache` 兩邊都有含 `LRU` 字樣的例外訊息，模型可以靠這些字面重疊配對。
- 字面基準達到 100%，代表**這份測驗不需要任何結構理解就能拿到滿分**。這不證明模型實際依賴字面線索，但代表目前的資料無法區辨「結構理解」與「字面比對」。
- 最難收斂的 `trie_prefix_tree` 恰好只有 1 條共用字串。但 `observer_event_bus` 有 10 條卻也很難收斂，所以共用字串數與命中率沒有乾淨的相關性。目前資料無法分辨同構訊號有多少來自結構、多少來自字面。
- 錨點 `[END_LOGIC_BLOCK]` 已寫在語料檔尾，屬設計內的共同 token，不算洩漏。

**v3 建議**

- `build_debiased_corpus.py` 增加以下處理：
  - 剝除 Python 模組、類別與函式 docstring。
  - 將字串字面值替換為中性占位（如 `"S_01"`），或整段移除 `main` 測試資料與例外訊息。
  - 補齊 `self.<attr>` 屬性名稱的替換。
- 加入自動檢查：兩語言 `debiased` 檔案的跨語言共用 token（字面值、識別字）清單必須為空或僅含語言關鍵字與標準庫 API。

### 3.3 【中】95.7%（45 / 47）中約一半不是由 Steering 誘發

**證據**：以 v2 資料重算，分母 47 正確（α > 0、`functional_score_code_only > 0`、`compilable = True`），但其中 **23 筆在同模型、同層、同題的 α = 0 基準就已經是函數式寫法**。

| 模型 | 符合條件樣本 | 其中基準已是函數式 | Steering 誘發轉換 |
| :--- | :---: | :---: | :---: |
| `Qwen2.5-Coder-14B-Instruct` | 18 | 12 | 6 |
| `Llama-3.1-8B-Instruct` | 9 | 5 | 4 |
| `gemma-3-12b-it` | 6 | 6 | 0 |
| `Qwen3-4B-Instruct-2507` | 6 | 0 | 6 |
| `Mistral-Small-24B-Base-2501` | 5 | 0 | 5 |
| `Mistral-Small-24B-Instruct-2501` | 3 | 0 | 3 |
| **合計** | **47** | **23** | **24** |

**影響**

- `gemma-3-12b-it` 的「100% 通過」全部來自基準本來就是函數式的樣本，不能當作 Steering 語意保真的證據。
- `tests_passed` 與 `correctness_summary.{csv,json}` **未存在於 `data/`**，外部讀者無法從公開資料重現 45 / 47，也無法拆出「Steering 誘發的 24 筆中有幾筆通過」。

**v3 建議**

- 執行 `eval_steering_correctness.py` 時回寫結果並納入 `data/`。
- 報告改為分兩欄呈現：基準已是函數式、Steering 誘發。

### 3.4 【中】「最佳干預深度隨規模往淺層前移」缺乏支撐

- 每顆模型只測了 3 層：crossover 為備援規則選層，peak 幾乎都是末層，late 固定在 90%。
- 只有 7 顆模型，而且家族不同，規模與家族混在一起。
- `gemma-3-12b-it` 的中層位在 0.32，比 14B–24B 更淺，與「越大越淺」相反；Findings 以「尚未解耦」事後解釋。
- 比較穩妥的敘述是「在所測試的中層，14B–24B 模型可無損推動」。若要主張深度規律，v3 需要對至少 1–2 顆模型做**全層掃描**（每層或每隔 2 層）。

### 3.5 【中】缺少兩個控制組

1. **Steering 隨機方向對照**：用與 Δv 同範數的隨機單位向量，以相同 α 注入，確認函數式增益來自 Δv 的方向，不是任何擾動都會有的效果。
2. **檢索的置換檢定虛無分布**：Findings 取的是「所有層中的最高 Top-1」。對 L 層取最大值會讓虛無分布上移，8.3% 只適用於單一預先指定的層。
   - 100% 這類結果幾乎不受影響。
   - 70.8%（Llama）、29.2%（TAIDE）這類中間值需要以「打亂 Java 題目標籤 → 重算全部層 → 取最大值」的置換分布評估顯著性。

### 3.6 【低】生成截斷率偏高

- `max_new_tokens = 160` 下，各模型截斷率為 22.9%–100%（Llama 100%、Qwen3-4B 92.4%、Mistral-Base 85.7%）。
- 由於有 `truncate_at_class_close` 截取到類別結尾，結果大致可用，但應在文件中交代。
- 可沿用「簡報與實驗管線檢視交接清單」（未納入版控）的建議，加入大括號層級歸零的 `StoppingCriteria`。

---

## 4. v3 執行前檢查清單

- [ ] **語料**：debiased 剝除 docstring、字串字面值、殘留屬性名，並加入跨語言共用 token 自動檢查（§3.2）；上機前確認詞袋 TF-IDF 等非神經基準的檢索率已降到接近機率。
- [ ] **語料**：Steering 正負樣本移除 `Functional Style:` / `Imperative Style:` docstring（§3.1）。
- [ ] **管線**：確認 `base_norm` 在 prefill 與 decode 階段的實測差異，決定是否排除 BOS / padding 或改用固定層範數（§2.2）。
- [ ] **控制組**：隨機方向 Steering、檢索置換檢定（§3.5）。
- [ ] **深度**：至少 1–2 顆模型的全層 Steering 掃描（§3.4）。
- [ ] **產物**：`run_config.json` 含 `schema_version`、`git_commit`、`corpus_sha256`；`tests_passed` 與 `correctness_summary` 納入 `data/`（§3.3）。
- [ ] **對照**：v3 完成後，以本文 §1 快照逐欄比較 v2 ↔ v3，特別是 `debiased` Top-1 與 crossover 正向增益是否維持。
