# H1／H2 嚴謹實驗方法與統計原理彙整
**Experimental Rigor & Statistical Foundations for Cross-Lingual Isomorphism (H1) and Activation Steering (H2)**

> **記錄時間**：2026-12-11  
> **定位**：本文件是本實驗的「方法學工具箱」：要讓 H1、H2 的結論經得起檢驗，需要哪些實驗設計與統計觀念，以及在本實驗中具體怎麼做。  
> - 指標的白話直覺見 [METHODOLOGY_GUIDE.md](../METHODOLOGY_GUIDE.md)。  
> - v2 的具體問題清單見 [V2_SNAPSHOT_AND_CHALLENGES.md](V2_SNAPSHOT_AND_CHALLENGES.md)。  
>
> **依據**：`mech-interp-manifold/src/`（`pipeline.py`、`geometry_metrics.py`、`hooks.py`）、`corpus/`、`data/run_20261204_*_v2/` 與 `docs/` 現況。文中標示「以 v2 為例」的數字，都可以從 `data/` 或 `corpus/` 重算。  
> **讀法**：第 1 章是總體框架；第 2 章是兩個假說共用的統計基本功；第 3、4 章分別是 H1、H2 的專屬方法；第 5 章是預先登記、報告與可重現性。附錄 A 是速查表，附錄 B 是參考文獻。

---

## 目錄

1. [總體框架：從「看到現象」到「可以宣稱」](#1-總體框架從看到現象到可以宣稱)
2. [統計推論基本功（H1、H2 共用）](#2-統計推論基本功h1h2-共用)
3. [H1 方法學：跨語言幾何同構](#3-h1-方法學跨語言幾何同構)
4. [H2 方法學：跨語言 Activation Steering](#4-h2-方法學跨語言-activation-steering)
5. [預先登記、報告與可重現性](#5-預先登記報告與可重現性)
6. [附錄 A：速查表](#附錄-a速查表)
7. [附錄 B：參考文獻](#附錄-b參考文獻)

---

## 1. 總體框架：從「看到現象」到「可以宣稱」

### 1.1 宣稱的階梯

| 層級 | 宣稱的形式（以本實驗為例） | 需要的證據 |
| :--- | :--- | :--- |
| **描述** | 「在這 12 題、這 7 顆模型上，debiased 檢索達 100%」 | 計算正確、可重現 |
| **統計推論** | 「這不是機率造成的，而且可以推廣到同類題目」 | 機率基準、信賴區間、多重比較校正（第 2 章） |
| **構念** | 「高檢索率反映的是演算法結構，而不是字面重疊」 | 排除替代解釋的對照組（第 3 章） |
| **因果** | 「在第 l 層加入 Δv 會改變 Java 的寫法」 | 受控介入加上對照方向（第 4 章） |
| **機制** | 「Δv 對應一個跨語言共享的『函數式』概念，而且模型自然生成時確實使用它」 | 特異性、必要性、劑量反應，以及多種介入結果一致（第 4 章進階） |

每往上一層，要排除的替代解釋就更多。目前 Findings 裡不少句子（例如「證實」「精準對應純粹的概念」）屬於最上層的宣稱，但 v2 的證據大多停在前兩層，部分觸及第三層。

### 1.2 四種效度（Shadish, Cook & Campbell, 2002）

| 效度 | 要問的問題 | 本實驗的主要威脅 |
| :--- | :--- | :--- |
| **構念效度**（construct validity） | 指標量到的，是我們想量的東西嗎？ | debiased 語料殘留字面線索（H1）；Steering 對比樣本含 `Functional Style:` 字樣（H2）；函數式分數是關鍵字計數 |
| **內部效度**（internal validity） | 觀察到的差異，確實是由操弄造成的嗎？ | 基準本來就是函數式寫法（H2）；聯合中心化帶入語言偏移（H1）；注入強度在 prefill 與 decode 階段不一致（H2） |
| **統計結論效度**（statistical conclusion validity） | 統計推論做得對嗎？ | N = 12 題、7 個 prompt；取所有層的最大值；多模型 × 多層 × 多 α 的多重比較；把相依的紀錄當成獨立樣本 |
| **外部效度**（external validity） | 結論能推廣到哪裡？ | 12 道手選演算法、單一語言對、單一風格軸、7 顆模型 |

### 1.3 探索性分析 vs. 驗證性分析

- **探索**（exploratory）：看資料、換指標、找現象。v1 → v2 把主要指標從 CKA 換成中心化檢索、改了錨點層的選法，這些都是正當的探索。但這也代表 v2 的結論是在「看過資料之後」形成的。
- **分岔小徑花園**（garden of forking paths；Gelman & Loken, 2013）：即使沒有刻意操弄 p 值，只要分析選擇（指標、層、α、題目子集、模型如何分梯隊）是看過結果才決定的，名目上的顯著性就會被高估。Simmons 等人（2011）稱之為「研究者自由度」（researcher degrees of freedom）。
- **驗證**（confirmatory）：在看結果之前，先凍結假說、指標、分析程序與判準，再用**新資料**檢驗。v3 正好可以扮演這個角色：v2 是探索集，v3 是驗證集（做法見第 5 章）。
- **原則**：同一份資料，不能同時用來「產生假說」又「檢驗假說」。

---

## 2. 統計推論基本功（H1、H2 共用）

### 2.1 分析單位與偽重複（unit of analysis & pseudoreplication）

統計推論的「樣本數」是**可以獨立重新抽樣的單位數**，而不是資料的列數。

- **H1 的獨立單位是題目**（12 題）。
  - 同一題的 P2J 與 J2P 兩次查詢共用同一對向量，高度相關，所以 24 次查詢不等於 24 個獨立樣本。
  - 相鄰層的表徵幾乎相同；把每一層當成一個樣本，會嚴重高估證據量。
  - Findings §4 的「7,008 筆逐題命中紀錄」是 292 個「模型 × 層」× 12 題 × 2 個方向。有效資訊量接近 12 題（再乘上 7 顆模型，而模型之間也相關）。題目難度排行是描述統計，不是由 7,008 個樣本支撐的推論。
- **H2 的獨立單位是目標 prompt**（7 題，其中適合改寫成 Stream 的只有 4 題）。
  - 735 筆紀錄 = 7 模型 × 3 層 × 7 題 × 5 個 α（其中 TAIDE 有同層重複）。同一題在不同 α、不同層是**重複測量**（repeated measures）。
- **偽重複**（Hurlbert, 1984）：把不獨立的觀測當成獨立樣本，p 值與信賴區間都會過度樂觀。
- **做法**：先把資料聚合到獨立單位（每題一個分數），或使用能處理相依結構的模型（§2.11）。

### 2.2 本實驗的「隨機性」從哪裡來？

- 貪婪解碼（greedy decoding）在固定軟硬體下是確定性的，同一條件重跑會得到相同輸出。所以「α = +0.2 時 7 題全部可編譯」並不是一個帶有抽樣誤差的機率估計，而是**關於這 7 題的確定事實**。
- 推論的不確定性來自三個地方：
  1. 題目與 prompt 是從「同類題目母體」裡抽出的少數樣本。
  2. Steering 對比樣本只有 8 對，Δv 本身帶有估計誤差。
  3. 模型也只是少數樣本。
- 因此，要讓結論能推廣，就得增加題目、prompt、對比樣本與模型。**增加 α 的檔位或層數，並不會增加這方面的樣本數。**
- **可選**：加入取樣解碼（temperature > 0，每個條件跑多個 seed），把每題的結果變成「轉換機率」，提高解析度。但 seed 巢套在 prompt 之下，不能把 seed 當成獨立的 prompt。
- **數值細節**：bf16、batch 組成（例如 left-padding 長度不同）、GPU kernel 的選擇，都可能讓貪婪解碼在極少數 token 上翻轉。應記錄 `torch`／`transformers` 版本、dtype、batch size 與 GPU 型號，並抽查重跑是否一致。

### 2.3 機率基準（chance baselines）

- 單一查詢的 Top-k 隨機命中率是 k/N。N = 12 時，Top-1 為 8.3%，Top-3 為 25%。
- 這個期望值與相似度矩陣的結構無關：任何固定的檢索結果，在題目標籤被隨機打亂時，期望命中數都是 k。
- 不同 N 的結果不能直接比較，可以改用機率校正後的準確率：$\kappa = \dfrac{\text{acc} - k/N}{1 - k/N}$。
- **子集抽樣的基準不同**：`top1_sub8_mean` 是在 8 個候選中檢索，基準是 1/8 = 12.5%。它的標準差反映的是「換一組候選之後結果穩不穩定」，不是 12 題準確率的標準誤。畫圖時應標上對應的基準線。
- 如果報告的是「所有層裡最高的那一層」，基準就不再是 8.3%（見 §2.5）。

### 2.4 比例的信賴區間

小樣本、或比例接近 0% 或 100% 時，常態近似（Wald）區間會失準，甚至超出 [0, 1]。建議改用 Wilson score 區間，或 Clopper–Pearson 精確區間（Brown, Cai & DasGupta, 2001）：

$$\tilde p = \frac{\hat p + \frac{z^2}{2n}}{1 + \frac{z^2}{n}}, \qquad
h = \frac{z}{1 + \frac{z^2}{n}} \sqrt{\frac{\hat p(1-\hat p)}{n} + \frac{z^2}{4n^2}}, \qquad
\text{CI} = [\tilde p - h,\ \tilde p + h]$$

```python
import math

def wilson(x, n, z=1.96):
    p = x / n
    denom = 1 + z**2 / n
    center = (p + z**2 / (2 * n)) / denom
    half = z / denom * math.sqrt(p * (1 - p) / n + z**2 / (4 * n**2))
    return center - half, center + half
```

**以 v2 為例**（95% Wilson 區間；H1 以「雙向皆命中的題數」為單位）：

| 觀察 | 點估計 | 95% 信賴區間 |
| :--- | :---: | :---: |
| Mistral-24B-Instruct：12/12 題雙向皆中 | 100% | [75.8%, 100%] |
| Qwen3-4B-Instruct-2507：10/12 題雙向皆中（peak 層 L35） | 83.3% | [55.2%, 95.3%] |
| 單元測試：45/47 通過 | 95.7% | [85.8%, 98.8%] |

- **解讀**：即使 12 題全中，對「同類題目母體」而言，真實準確率的 95% 下界也只有約 76%。
- **兩顆模型在相同題目上比較，要用配對檢定**（McNemar；以題目為單位，只看兩者結果不同的題目）。Mistral 12/12 對 Qwen3-4B 10/12，只有 2 個不一致的題目，而且都偏向 Mistral：精確雙尾 p = 2 × 0.5² = 0.5。
- 所以「100% 對 91.7%」在 12 題下**無法區分**。Findings 若以這個差距劃分 T1／T2 梯隊，需要更多題目才站得住。

### 2.5 置換檢定與「取最大值」的校正

**原理**：在虛無假說「Python 與 Java 表徵之間沒有題目對應」之下，Java 端的題目標籤可以任意交換。隨機打亂標籤 B 次，每次重算統計量，就得到虛無分布：

$$p = \frac{1 + \#\{b : T_b \ge T_{\text{obs}}\}}{B + 1}$$

- **優點**：不需要分布假設；P2J 與 J2P 的相依、hubness 等結構會被自動保留；任何統計量都適用（Top-1、Top-3、margin、CKA、RSA 相關係數）。
- **精確值**：如果某一層 P2J 的最近鄰映射剛好是一對一，那麼 12 題全中在虛無假說下的機率是 1/12! ≈ 2.1 × 10⁻⁹，所以 100% 的顯著性沒有問題。問題出在**中間值**。

**取最大值的問題**：v2 報告的是「debiased Top-1 最高的那一層」。在 L 層中挑出最高者，虛無分布會整體右移，這叫勝者詛咒（winner's curse）。正確做法是**最大統計量置換檢定**（max-statistic permutation test；Westfall & Young, 1993；Nichols & Holmes, 2002）：

1. 每一次置換，都用**同一組**標籤打亂套用到所有層，以保留層與層之間的相關。
2. 記錄該次置換下所有層的最大值 $T_b^{\max} = \max_l T_b(l)$。
3. 第 l 層經家族錯誤率（FWER）校正後的 p 值為：

$$p_l^{\text{FWER}} = \frac{1 + \#\{b : T_b^{\max} \ge T_{\text{obs}}(l)\}}{B + 1}$$

```python
import numpy as np

# S_layers[l]：第 l 層的 N×N 跨語言相似度矩陣（列 = Python 查詢，行 = Java 候選，對角線 = 正解）
def bidir_top1(S):
    n = S.shape[0]
    p2j = (S.argmax(axis=1) == np.arange(n)).mean()
    j2p = (S.argmax(axis=0) == np.arange(n)).mean()
    return (p2j + j2p) / 2

def max_stat_permutation(S_layers, B=10_000, seed=0):
    rng = np.random.default_rng(seed)
    n = S_layers[0].shape[0]
    obs = np.array([bidir_top1(S) for S in S_layers])
    null_max = np.empty(B)
    for b in range(B):
        perm = rng.permutation(n)  # 同一組打亂套用到所有層
        null_max[b] = max(bidir_top1(S[:, perm]) for S in S_layers)
    p_fwer = (1 + (null_max[None, :] >= obs[:, None]).sum(axis=1)) / (B + 1)
    return obs, p_fwer
```

**以 v2 為例**（示意：用 20 萬個獨立隨機的 12×12 相似度矩陣模擬虛無分布）：

| 雙向命中數（/24） | 單層 P(≥) | 若在 32 個獨立層中取最大 | 若在 48 個獨立層中取最大 |
| :--- | :---: | :---: | :---: |
| 5（20.8%） | 0.082 | 0.94 | 0.98 |
| 7（29.2%） | 0.013 | 0.34 | 0.47 |
| 10（41.7%） | 0.00046 | 0.014 | 0.022 |
| 17（70.8%） | < 10⁻⁵ | ≈ 0 | ≈ 0 |

- 真實的層與層之間高度相關，所以實際校正後的 p 值，會落在「單層」與「獨立層」兩欄之間。
- 因此 TAIDE 的 29.2%（48 層中取最高）**無法確定高於機率**；Llama 的 70.8% 則不受影響。
- **另一種做法**：預先指定一個摘要統計量（例如「後 1/3 層的平均命中率」）當作主要指標，就完全避開了「取最大值」的問題。
- **前提**：要做這類檢定，必須保存每一層的 N×N 相似度矩陣或原始激活。目前 `data/` 只存了命中的布林值，無法離線做置換。

### 2.6 多重比較（multiple comparisons）

- **家族錯誤率**（FWER）：至少出現一個假陽性的機率。可用 Bonferroni（α/m），或更有檢定力的 Holm 逐步法（Holm, 1979）。
- **偽發現率**（FDR）：顯著結果中假陽性所占的比例，可用 Benjamini–Hochberg 程序（1995）。探索性的大量比較（例如各模型 × 各層 × 各 α）適合用 FDR。
- **本實驗的比較家族**：
  - H1：模型 × 語料變體 × 層 × 指標。
  - H2：模型 × 層角色 × α × 方向 × 指標。光是 v2 的「7 模型 × 3 層 × 2 方向」，就已經有 42 個「有沒有效」的比較。
- **實務做法**：事先指定**少數主要比較**（primary）並加以校正；其餘列為次要或探索性，報告時明確標示。也可以用**階層式檢定**（gatekeeping／fixed-sequence）：主要比較顯著了，才依序檢定次要比較。

### 2.7 雙重使用資料（double dipping）與選擇偏誤

**循環分析**（circular analysis；Kriegeskorte et al., 2009）：用某個準則挑出一部分資料，再用同一份資料去檢驗「挑出來的那部分很特別」。本實驗中有三個例子：

1. 用 debiased Top-1 最高來挑 peak 層，再報告該層的 Top-1 → 樂觀偏誤（§2.5）。
2. `crossover_layer` 被定義為「相對深度 [0.25, 0.80] 內 Δ_struct 最大的層」，再據此敘述「Δ_struct 在中段最接近交叉」→ 這是定義的結果，不是發現。「黃金視窗在 0.41–0.51」也有一部分來自搜尋範圍本身就被限制在中段。
3. `*_pos_func_gain` 對 α 取最佳值 → 同樣是取最大值（§4.6）。

**正確做法是把「選擇」與「評估」分開：**

- 方案 (a)：用 v2 選層、選 α，用 v3 評估。
- 方案 (b)：**留一題交叉驗證**（leave-one-topic-out）。對每一題 t，用其餘 11 題的命中率選出層 $l^*_{-t}$，再記錄題 t 在 $l^*_{-t}$ 的命中；所有題目的平均，就是「資料驅動選層」的近似無偏估計。

```python
# hits[l, t]：第 l 層、第 t 題的雙向命中分數（0、0.5、1），在完整 12 候選下計算
def loto_selected_accuracy(hits):
    L, N = hits.shape
    scores = []
    for t in range(N):
        others = np.delete(hits, t, axis=1).mean(axis=1)  # 其餘 11 題的逐層準確率
        l_star = int(np.argmax(others))
        scores.append(hits[l_star, t])
    return float(np.mean(scores))
```

**值得保留的好設計**：v2 的 Steering 錨點層是由 H1 的檢索曲線選出來的，**與 Steering 的結果無關**，所以對 H2 而言沒有雙重使用資料的問題。

### 2.8 統計檢定力與樣本數規劃（power & sample size）

檢定力是「效應確實存在時，能偵測到它的機率」。樣本太小不只是區間變寬，有時根本**不可能**得到顯著結果。

**以 v2 為例：配對符號檢定**（sign test）在 n 個 prompt 全部同向改變時，最小的雙尾 p 值是 2 × 0.5ⁿ：

| prompt 數 | 全部同向時的最小雙尾 p |
| :---: | :---: |
| 4（可改寫成 Stream 的題數） | 0.125：**即使 4 題全部成功轉換，也不可能達到 p < 0.05** |
| 6 | 0.031：至少要 6 題同向，才可能 p < 0.05 |
| 7 | 0.016 |

**樣本數試算**（假設：各題獨立、每題有 50% 機率被成功誘發轉換、沒有反向轉換）：

- 單一比較（雙尾 α = 0.05），要達 80% 檢定力：約 15 題。
- 若對 42 個比較做 Bonferroni 校正（α ≈ 0.0012）：約 26 題（常態近似）。
- → v3 每個題型分層（「可串流化」與「狀態累積」）建議各 **≥ 30 題**。

H1 方面，12 題時 100% 與 91.7% 無法區分（§2.4）；要區分頂尖模型，需要更多題目，以及更難的干擾項（§3.6）。

**通用做法：用模擬做檢定力分析**。設定預期的效應大小，模擬資料，套用預定的檢定，計算拒絕虛無假說的比例。

### 2.9 「不顯著」不等於「證明沒有差異」：等價與非劣性檢定

- 不顯著只代表證據不足，不代表效應為零（absence of evidence is not evidence of absence）。樣本小的時候尤其如此。
- **本實驗中屬於「宣稱沒有差異」的句子**：「語意無損」、「末層推不動（+0.00）」、「狀態累積題目維持 0 轉換」、「模型拒絕硬轉」。最後一句還帶有擬人化的解讀；另一種同樣合理的解釋是「推力不夠大」，可以用加大 α 直到轉換或崩壞來區分（§4.5）。
- **正確的工具**：
  - **等價檢定 TOST**（two one-sided tests；Schuirmann, 1987；Lakens, 2017）：事先設定一個可以忽略的差距 ε，只有在 90% 信賴區間完全落在 (−ε, +ε) 之內時，才宣稱兩者等價。
  - **非劣性檢定**（non-inferiority）：只關心「不會差超過 ε」。例如「Steering 後的單元測試通過率，不低於基準超過 ε = 10 個百分點」，判準是單尾 95% 信賴下界 > −ε。
- **以「語意無損」為例**：主要比較應該是**同一個 prompt 在 α = 0 與 α > 0 下的通過率差**（配對比較），而不是在「已轉換且可編譯」的子集合裡算通過率（見 §4.6）。

### 2.10 效果量要與不確定性一起報告

- p 值只回答「這可能是機率造成的嗎」，不回答「效應有多大」（Wasserstein & Lazar, 2016）。
- 每個主要結果都應報告：**效果量 + 95% 信賴區間 + 樣本數**（以獨立單位計）。
- **常用效果量**：
  - 比例差、勝算比（odds ratio）。
  - 配對設計下的轉換率差。
  - 順序資料用 Cliff's δ 或 rank-biserial 相關。
  - 檢索已經碰到天花板時，改用連續指標（§3.5）。
- **天花板效應**（ceiling effect）：多數模型都是 100% 時，Top-1 已無法區分好壞，必須換用更有解析度的指標或更難的任務。

### 2.11 階層結構與混合效應模型（mixed-effects models）

- 本實驗的資料是巢套的：生成結果 ⊂ α ⊂ 層 ⊂ prompt × 模型。混合效應模型把「prompt」「題目」視為**隨機效應**，結論才能推廣到同類的 prompt 與題目。
- **把題目當固定效應的謬誤**（language-as-fixed-effect fallacy；Clark, 1973）：只用少數題目，卻把結論推廣到「這一類演算法」。如果每一類特性（例如「樹狀結構」）只有 1 題（例如 trie），就無法區分「這一題本身的特殊性」與「這一類的共同特性」。
- **H2 的模型範例**（Y = 誘發轉換且可編譯；p 為 prompt，m 為模型）：

$$\operatorname{logit} P(Y_{pm\alpha} = 1) = \beta_0 + \beta_\alpha\,\alpha + \beta_{\text{role}} + \beta_m + u_p, \qquad u_p \sim \mathcal N(0, \sigma_p^2)$$

  只有 7 顆模型時，模型隨機效應的變異數估不準，建議把模型當**固定效應**（也就是逐模型宣稱）。
- 不想用參數模型時，以 prompt 為單位的**符號翻轉置換**（sign-flip permutation）或 **prompt bootstrap** 也可以。

---

## 3. H1 方法學：跨語言幾何同構

### 3.1 先把宣稱說精確

H1 其實包含三個強度不同的命題：

| 命題 | 意義 | 對應的測量 |
| :--- | :--- | :--- |
| **H1a 一階對應**（first-order） | 同一題的 Python 與 Java 表徵互為最近鄰 | 雙向 Top-k 檢索、margin、AUC 型指標 |
| **H1b 二階同構**（second-order isomorphism） | Python 12 題彼此之間的相對距離結構，約等於 Java 12 題彼此之間的相對距離結構（「平面圖相同」） | RSA 加上 Mantel 置換檢定 |
| **H1c 結構來源** | 上述對應來自演算法結構，而不是字面重疊、長度或格式 | 對照組與消融階梯（§3.3） |

METHODOLOGY_GUIDE §3.2 的「兩層樓平面圖」比喻，描述的其實是 **H1b**，但 v2 只直接測了 **H1a**。二階同構只比較各語言**內部**的距離，不受兩語言中心偏移的影響，是最直接對應「平行同構流形」的檢驗。

### 3.2 語料就是測量工具：控制變因的設計原則

**原則：除了要測的那個因素（演算法結構），同一題的兩個語言版本之間，不應該共享任何其他可以被利用的資訊。**

需要逐一稽核的洩漏通道（leakage channels）：

| 通道 | v2 狀況 |
| :--- | :--- |
| 自訂識別字（類別、函式、變數） | 已替換為 `Struct_NN`／`fn_NN`／`var_NN` |
| placeholder 的編號範圍 | 變數越多的題目編號越大，兩語言同題的編號範圍相近，可能透露題目規模 |
| 屬性名稱 | Python 的 `self.<attr>` 有部分沒有替換 |
| 註解與 docstring | Python 模組 docstring 全部保留，而且直接寫出演算法名稱 |
| 字串字面值（例外訊息、測試資料、狀態轉移表的鍵） | 兩語言大量共用相同的英文句子 |
| 例外類別與標準庫 API | 屬於語言本身，保留是合理的，但要知道它們也帶有語意（例如 `IndexError` 與 `IndexOutOfBoundsException`） |
| 測試 harness（`main` 與測資） | 位於錨點之前，會被錨點表徵一併吸收 |
| 長度、行數、縮排結構 | 與題目規模相關；兩語言的長度 Spearman 相關約 0.64–0.71 |

### 3.3 對照組與「語料驗收測試」

#### 非神經基準（trivial baselines）

在同一份語料上，用不需要任何模型的簡單方法做相同的檢索。如果簡單方法就能解，代表這份語料**無法區辨**「結構理解」與「字面比對」。這不證明模型用了字面線索，但代表這個測驗失去了區辨力。

**以 v2 為例**（`corpus/debiased/`，雙向 Top-1；識別字先切成子詞，再算 TF-IDF 餘弦）：

| 基準 | 使用的資訊 | 雙向 Top-1 |
| :--- | :--- | :---: |
| 詞袋 TF-IDF，全部 token | 程式碼 + 字串 + 註解 | **100%** |
| 詞袋 TF-IDF，僅字串與註解 | 自然語言通道 | 91.7% |
| 行數最接近（各語言內標準化） | 長度 | 29.2% |
| 字元數最接近（各語言內標準化） | 長度 | 4.2% |

目前的 debiased 測驗，用一個完全不懂程式的詞袋模型，就能拿到與最強 LLM 相同的分數。

#### 淺層診斷

一般認為第一、二個 block 還不會形成「演算法結構」的表徵。如果這些層的檢索就明顯高於機率，比較可能是字面重疊造成的。以 v2 為例：`Llama-3.1-8B-Instruct` 在 `layer_idx = 0` 的 debiased Top-1 就有 37.5%，L2 達 50%。

#### 語料驗收測試（acceptance test）

建議把以下條件寫進 `verify_corpus.py`，v3 語料必須全部通過才能上機：

1. 同一題的兩語言檔案之間，共用 token 清單（排除語言關鍵字、標準庫 API 白名單與錨點）為空，或接近空。
2. 詞袋 TF-IDF、字元 n-gram、長度等基準的雙向 Top-1，經置換檢定**不顯著高於機率**。
3. 去識別化後的語料，仍然通過原本的編譯與等價測試（去識別化不能改變程式語意）。

#### 消融階梯（ablation ladder）

與其只有 parallel 與 debiased 兩個點，不如逐步移除資訊，觀察模型檢索率怎麼變：

> 原始 → 移除識別字 → 再移除註解與 docstring → 再移除字串字面值 → 再移除測試 harness →（可選）統一長度

- 如果字面線索逐步消失、簡單基準降到機率，**模型檢索率卻仍然維持**，才是 H1c 的有力證據。
- 如果模型與簡單基準**同步下降**，代表模型的分數主要來自字面。

#### 負對照與正對照

**負對照**（negative controls）是「應該失敗」的情況：

| 負對照 | 做法 | 如果沒失敗，代表什麼 |
| :--- | :--- | :--- |
| 標籤置換 | §2.5 | 統計程序有問題 |
| 詞序打亂（token shuffle） | 把檔案內的 token 順序打亂：破壞結構，但保留詞彙 | 依賴的是詞彙，而不是結構 |
| 隨機初始化模型 | 同架構、未經訓練的權重 | 靠的是 token 本身，而不是學到的表徵（類似 Hewitt & Liang, 2019 的控制任務精神） |
| 淺層 | 第一、二個 block 的輸出 | 錨點表徵在極淺層就吸收了字面內容 |

**正對照**（positive controls）是「應該成功」的情況：Q1（同語言的 parallel 對 debiased）、同一個檔案只改空白與縮排的版本。如果正對照失敗，代表管線本身有問題。

### 3.4 表徵前處理：中心化的方式會改變結論

規格書的加法模型是 $h_{\text{lang},\,\text{topic}} \approx \mu_{\text{lang}} + v_{\text{topic}}$。設每個語言內 $\sum_i v_i^{\text{Py}} = 0$、$\sum_j v_j^{\text{J}} = 0$，語言偏移為 $\delta = (\mu_{\text{Py}} - \mu_{\text{J}})/2$。

v2 使用的是**聯合中心化**（`mean_center_and_normalize_pair`），扣掉的是兩種語言的共同平均，結果是：

$$x_i = \delta + v_i^{\text{Py}}, \qquad y_j = -\delta + v_j^{\text{J}}$$

$$\langle x_i, x_k\rangle = \lVert\delta\rVert^2 + \langle\delta,\, v_i^{\text{Py}} + v_k^{\text{Py}}\rangle + \langle v_i^{\text{Py}}, v_k^{\text{Py}}\rangle$$

$$\langle x_i, y_j\rangle = -\lVert\delta\rVert^2 + \langle\delta,\, v_j^{\text{J}} - v_i^{\text{Py}}\rangle + \langle v_i^{\text{Py}}, v_j^{\text{J}}\rangle$$

這會帶來三個後果：

1. **同語言內積被加上 ‖δ‖²，跨語言內積被減去 ‖δ‖²。** 只要語言偏移大於題目之間的差異，Q3 > Q2 就幾乎是必然的。
   - 以 v2 為例：7 顆模型在末層的 debiased **Q2 全為負值**（−0.49 至 −0.13），Q3 全為正值（0.41 至 0.62）；但 **Q2 − Q4 全為正值**（+0.06 至 +0.36），代表跨語言矩陣內確實有題目訊號。
   - 換句話說，「七顆模型全部 `has_crossover = False`」有一部分是前處理造成的，不完全是模型的性質。
2. **產生 hubness。** 對一個固定的 Python 查詢 i，候選 j 的分數裡有些項只跟 j 有關（$\langle\delta, v_j^{\text{J}}\rangle$ 與正規化分母 $\lVert y_j\rVert$），而且對每一個查詢都一樣。結果某些 Java 點會對所有查詢都偏高，這正是 hubness 與 P2J／J2P 不對稱的一個來源。
3. **「中心化消除了錨點造成的各向異性」只對共同成分成立**，語言專屬的成分仍然留著。

**建議的處理方式：**

- **逐語言中心化**（per-language centering）：每個語言各自扣掉自己的平均，得到 $x_i = v_i^{\text{Py}}$、$y_j = v_j^{\text{J}}$，直接對應規格書想檢驗的 $v_{\text{topic}}$。
  - 建議 v3 兩種中心化都報告，並以逐語言中心化作為 H1a 的主要分析，或至少作為穩健性分析。
  - 中心化只用到語言標籤，沒有用到題目標籤，所以不構成資料洩漏。
  - 注意：逐語言中心化後，同語言不同題的平均餘弦會被迫接近 −1/(N−1) ≈ −0.09，因此 Δ_struct 應改用 **Q2 − Q4**（跨語言同題 vs. 跨語言不同題）。這個量不受語言偏移影響，也與檢索 margin 直接相關。
- **Hubness 校正**（Radovanović et al., 2010）：使用 CSLS（Conneau et al., 2018）

$$\text{CSLS}(x, y) = 2\cos(x, y) - r_{\text{J}}(x) - r_{\text{Py}}(y)$$

  其中 $r_{\text{J}}(x)$ 是 x 與它 k 個最近 Java 鄰居的平均餘弦（N = 12 時，k 取 2–3）。也可以用 inverted softmax（Smith et al., 2017）。

```python
def csls(S, k=3):
    # S：N×N 跨語言餘弦矩陣（列 = Python，行 = Java）
    r_py = np.sort(S, axis=1)[:, -k:].mean(axis=1)  # 每個 Python 與其 k 個最近 Java 的平均相似度
    r_j = np.sort(S, axis=0)[-k:, :].mean(axis=0)   # 每個 Java 與其 k 個最近 Python 的平均相似度
    return 2 * S - r_py[:, None] - r_j[None, :]
```

- **異常維度**（rogue dimensions／massive activations）：少數數值極大的維度會主導餘弦（Timkey & van Schijndel, 2021；Sun et al., 2024）。
  - 穩健性檢查：用**外部參考集**（例如數百個無關的程式檔）估計每一維的平均與標準差再做標準化，或移除前幾個主成分（all-but-the-top；Mu & Viswanath, 2018）。
  - 不要只用這 24 個點來估計：秩最多 23，而且等於拿測試資料來擬合前處理。

### 3.5 指標的選擇與解析度

| 指標 | 性質 | 適用時機 |
| :--- | :--- | :--- |
| Top-1／Top-3 | 直觀，但離散、容易飽和 | 主要報告，但單獨使用不夠 |
| Margin $m_i = \cos(x_i, y_i) - \max_{j\ne i}\cos(x_i, y_j)$ | 連續；> 0 代表答對而且有餘裕 | 天花板時用來區分模型 |
| MRR、平均名次 | 利用完整的排名資訊 | 補充 |
| 成對區辨率（AUC 型）：$P[\cos(x_i, y_i) > \cos(x_i, y_j)]$，用全部 132 個 (i, j≠i) 組合 | 解析度高 | 天花板，或比較細微差異 |
| RSA：兩語言 12×12 距離矩陣上三角（66 對）的 Spearman 相關，加上 Mantel 置換 | 二階同構；不受語言偏移影響 | 檢驗 H1b |
| Linear CKA、Procrustes | 全域相似度；d ≫ N 時有正偏誤 | 只作輔助，而且必須搭配置換基準 |

**RSA 與 Mantel 置換檢定**（Kriegeskorte et al., 2008；Mantel, 1967）：置換時必須打亂**題目**（同時打亂距離矩陣的列與行），不能打亂 66 個配對，因為這些配對彼此相依。

```python
from scipy.spatial.distance import pdist, squareform
from scipy.stats import spearmanr

def rsa_mantel(Xp, Xj, B=10_000, seed=0):
    # Xp、Xj：N×d，同一層、同題順序；先逐語言中心化，讓語言內距離與語言偏移無關
    Dp = squareform(pdist(Xp - Xp.mean(0), "cosine"))
    Dj = squareform(pdist(Xj - Xj.mean(0), "cosine"))
    iu = np.triu_indices(len(Xp), k=1)
    obs = spearmanr(Dp[iu], Dj[iu]).correlation
    rng = np.random.default_rng(seed)
    null = np.empty(B)
    for b in range(B):
        perm = rng.permutation(len(Xj))
        null[b] = spearmanr(Dp[iu], Dj[np.ix_(perm, perm)][iu]).correlation
    return obs, (1 + (null >= obs).sum()) / (B + 1)
```

**CKA 與 Procrustes 在 d ≫ N 時會失準**：隨機點也會得到很高的 CKA、很低的 disparity（METHODOLOGY_GUIDE §2 已經觀察到這點）。若要保留這兩個指標：

1. 改用無偏 HSIC 估計量算出的 debiased CKA（Song et al., 2012；Nguyen et al., 2021）。其中 $\tilde K$、$\tilde L$ 是把對角線設為 0 的 Gram 矩陣：

$$\text{HSIC}_1(K, L) = \frac{1}{n(n-3)}\left[\operatorname{tr}(\tilde K\tilde L) + \frac{\mathbf 1^\top\tilde K\mathbf 1\;\mathbf 1^\top\tilde L\mathbf 1}{(n-1)(n-2)} - \frac{2}{n-2}\,\mathbf 1^\top\tilde K\tilde L\mathbf 1\right]$$

2. 一律與「打亂配對」的置換分布比較，而不是與 0 或 1 比較。

**不確定性的估計**：以「每題分數」為單位做 bootstrap，每題分數要在完整 12 個候選之下計算。不要直接重抽題目後重算檢索：被重複抽到的題目，會讓候選集合裡出現完全相同的雙胞胎。

### 3.6 題目設計：讓測驗有區辨力、也能推廣

- **每類多題**：若要宣稱「某一類結構（樹、圖、狀態機）比較難對齊」，每一類至少要有好幾題（§2.11）。v2 對 trie 的解讀，是單題的敘事。
- **困難干擾項**（hard negatives）：加入結構相近但不同的題目，例如 Dijkstra／Prim／BFS、Kahn／DFS 拓撲排序、LRU／LFU。讓 100% 不再那麼容易達到，才能區分頂尖模型。
- **每題多個實作變體**：每題每個語言準備 2–3 種寫法（不同的控制流、不同的資料結構選擇）。這樣可以：
  - 估計題目內部的變異。
  - 檢驗「跨語言同一題」是否比「同語言同一題的不同寫法」更近，或至少相當。
  - 支援跨語言探針遷移：在 Python 上訓練題目分類器，在 Java 上測試，並搭配控制任務。
- **增加題數**：N 越大，機率基準越低、解析度越高，置換檢定與信賴區間也越精確。建議 ≥ 30 題。
- **外部效度**：加入第二個語言對（例如 Python vs. Go／Rust／JavaScript），就是一次概念重複（conceptual replication）。

### 3.7 讀出位置（readout）的穩健性

- v2 讀的是錨點 `[END_LOGIC_BLOCK]` 最後一個 token 的殘差流。這個位置會吸收它前面的所有內容，包括測試 harness 和其中的共用字串。
- **建議**：
  1. 把錨點放在演算法本體之後、測試之前；或在用來抽表徵的語料中移除測試。
  2. 同時報告其他讀出方式（例如對程式碼 token 做平均池化），確認結論不依賴單一讀出位置。
- **長度與位置**：殘差流會編碼位置與長度資訊。應同時報告「長度基準」，或先把 log 長度迴歸掉再檢索。

### 3.8 規模、訓練階段與微調的比較

- **「同構源自預訓練」**目前只有 Mistral-24B 一組 Base／Instruct 對比。v1 其實有多組（Qwen2.5-Coder、Llama、Gemma pt／it），可以做**跨家族的配對比較**：先算每個家族內 Base 與 Instruct 的差，再檢驗這些差是否一致。
- **「規模效應」**：跨家族比較會把規模與家族（架構、訓練資料、tokenizer）混在一起。要分離規模，得用**同一家族的規模序列**（例如 Qwen2.5-Coder 3B／7B／14B、Gemma-3 4B／12B）。
- **TAIDE vs. `gemma-3-12b-it`**：這是單一配對，需要先排除幾個可能的混淆：
  - tokenizer 是否相同：如果擴充了詞彙表，程式碼的切分方式就會不同。
  - TAIDE 是經過持續預訓練，還是只有指令微調。
  - 兩者的輸入格式是否一致。

---

## 4. H2 方法學：跨語言 Activation Steering

### 4.1 因果框架：介入證明了什麼、沒證明什麼

Steering 是一種**受控介入**：$\operatorname{do}(h_l \leftarrow h_l + \alpha\, s\, \hat{\Delta v})$。介入由實驗者指定、與其他因素無關，所以「加入 Δv 之後輸出改變了」這個因果關係本身是乾淨的，相當於隨機分派實驗。

但「Δv 代表什麼」並沒有因此被確認：

- **充分性 vs. 必要性**：加入 Δv 能推動寫法（充分性），不代表模型自然寫出 Stream 時有**用到**這個方向（必要性）。
  - 必要性可以用**方向消融**（directional ablation；Arditi et al., 2024）來檢驗：在基準本來就是函數式寫法的 prompt 上，把殘差流在 Δv̂ 方向的分量移除，$h' = h - (h \cdot \hat v)\,\hat v$，看函數式寫法是否減少。
- **多重成分的介入**（fat-handed intervention）：Δv 可能同時帶有「風格」「`Functional` 這個字」「長度差異」等多個成分。一次介入同時改變多個變因，就無法把效果歸因到其中任何一個。
- **特異性**（specificity）：好的方向只改變目標屬性，不改變演算法、變數命名或其他行為。

### 4.2 對比樣本（contrast set）的設計

- **最小差異對**（minimal pairs）：正負樣本除了寫法本身，其他一律相同：相同的題目、函式簽名、docstring（或兩邊都沒有）、變數名稱，長度也盡量接近。
- **v2 的三個問題**：
  1. 正負樣本的 docstring 分別以 `Functional Style:` 與 `Imperative Style:` 開頭，所以 Δv 帶有這兩個詞的差異，必須移除。
  2. **長度系統性不同**：正樣本平均 341 字元，負樣本平均 407 字元，8 對中有 6 對是正樣本較短。函數式寫法本來就比較精簡，這一點不可能完全避免，但 Δv 可能因此混入「檔案較短」的成分。可以用長度配對（例如補上中性內容），或把長度方向從 Δv 中投影掉，再比較效果。
  3. **抽取位置與注入位置不一致**：Δv 是在 Python 檔尾的錨點抽取的（整份檔案的摘要位置），卻在 Java 生成的每一個位置注入。可以改成在迴圈或管線區塊內的 token 抽取，或對程式碼 token 平均，再比較效果。
- **稽核方式**：對每一對樣本做 token 層級的 diff，確認差異只出現在迴圈或管線本身。
- **跨語言的字面通道**：Python 正樣本用的是 `filter(`、`map(`、`reduce(`，而 Java 計分關鍵字也包含 `.filter(`、`.map(`、`.reduce(`。兩種語言共用這些英文詞，所以「跨語言遷移」有一部分可能只是**詞彙促發**（lexical priming）。建議把結果拆成兩組來看：
  - **與 Python 來源同名的 API**：`.map(`、`.filter(`、`.reduce(`、`.forEach(`。
  - **Java 專屬的標記**：`.stream()`、`.collect(`、`Collectors.`、`Stream.of(`、`IntStream` 等。

  如果 Java 專屬的標記也穩定增加，才是「翻譯成目標語言慣用寫法」的較強證據。
- **樣本數**：8 對太少，Δv 的估計誤差很大。CAA 等方法通常使用數百對（Rimsky et al., 2024）。建議 ≥ 32–64 對，並報告 Δv 的穩定度（§4.3）。

### 4.3 Δv 的信度，以及「共享方向」的直接檢驗

**信度**（reliability）：

- **折半**（split-half）：把對比樣本隨機分成兩半，各算一個 Δv，計算兩者的餘弦；重複多次取平均。
- **Bootstrap**：重抽對比樣本，看重算的 Δv 與全樣本 Δv 的餘弦分布。
- **參考值**：d 維空間中兩個隨機單位向量的餘弦，近似 $\mathcal N(0, 1/d)$。d = 5120 時，標準差約 0.014。

**共享方向的直接檢驗**：另外用 **Java** 的正負樣本算出 $\Delta v_{\text{J}}$，逐層計算 $\cos(\Delta v_{\text{Py}}, \Delta v_{\text{J}})$。

- 先與隨機基準比較：是否明顯大於 0。
- 再與**雜訊上限**（noise ceiling；Nili et al., 2014）比較：如果 Python 自己的折半餘弦只有 0.6，那麼跨語言餘弦達到 0.5，就已經接近上限。
- 這是 H2 的前提「風格方向獨立於語言」最直接的幾何證據，v2 沒有測。

**遷移比**（transfer ratio）：在相同的 Java prompt 上，比較 $\Delta v_{\text{Py}}$ 與 $\Delta v_{\text{J}}$ 的效果。兩者效果的比值，量化了「跨語言」打了幾折。

### 4.4 必要的對照介入

| 對照 | 做法 | 排除的替代解釋 |
| :--- | :--- | :--- |
| 隨機方向 | 與 Δv 同範數的隨機單位向量，多次抽樣（≥ 20 個），使用相同的 α 與層 | 「任何擾動都會改變寫法」 |
| 無關方向（sham） | 用與風格無關的 Python 對比算出的方向，例如 snake_case vs. camelCase、有無型別註記 | 「任何有意義的方向都會改變寫法」 |
| 語言內方向 | 把 $\Delta v_{\text{J}}$ 注入 Java | 提供上限參考，用來計算遷移比 |
| 反向（−α） | v2 已有 | 檢驗雙向可控性；但前提是基準不在地板（§4.5） |
| 移除字面成分 | 把「`Functional` 字面方向」從 Δv 投影掉後再注入；或直接使用清理過的語料 | 「效果來自字面詞彙」 |

- **判準**：Δv 的效果應**超過隨機方向分布的第 95 百分位**，而且明顯大於 sham 方向。
- **成本考量**：隨機方向對照可以只在主要比較上做（例如 crossover 層、α = +0.2），控制 GPU 時間。

### 4.5 劑量反應與起點設計

- **劑量反應**（dose–response）：α 越大，效果應該單調變化。這比單一 α 的結果更有說服力。
  - 檢定方式：區組設計下的有序對立假說，可以用 Page's L 檢定（區組 = prompt，處理 = 依序排列的 α；Page, 1963）；或在混合效應模型中把 α 當連續變數。
- **地板與天花板**：Mistral 的基準是 func = 0、loop = 1，所以負向 α 不可能再「推回」迴圈。「負向增益 0.00」不代表推不動，而是**沒有可以推的空間**。要檢驗雙向可控性，需要基準落在中間的 prompt。
- **目標 prompt 的設計**：讓每顆模型的基準大約一半是函數式、一半是命令式（例如加入天然傾向 Stream 的題目），正負兩個方向才都測得到。
- **α 網格**：v2 只有 ±0.2、±0.4。建議改用更細的間隔（例如 0.05），並一路延伸到崩壞點，同時記錄每個 α 的編譯率與副作用，畫出「效果 vs. 損傷」曲線。這也能回答 §2.9 的問題：狀態累積題目到底是「拒絕硬轉」，還是「推力不夠」。

### 4.6 結果變數的定義，與「條件於處理後變數」的偏誤

**主要結果建議用二元變數**：方法本體是否包含 Stream 管線、而且不含 for／while 迴圈。最好以 Java AST 判斷，而不是字串計數。關鍵字計數只作次要指標，因為它受冗長程度影響很大：一條長管線就能貢獻 5–6 分。

**結果階層**：每一個生成結果都歸入一個互斥類別，並逐 α 報告完整分布：

> {截斷未閉合、編譯失敗、可編譯但測試失敗、可編譯且測試通過} × {已轉換、未轉換}

**條件於處理後變數**（conditioning on post-treatment variables）：「可編譯」與「已轉換」本身都是介入的結果。只在這些子集合裡計算指標，會讓不同 α 之間的比較基礎（哪些 prompt 被留下來）不一樣，產生選擇偏誤，也就是倖存者偏誤。

**以 v2 為例**：`cross_model_summary` 的 `*_pos_func_gain` 等於「各 α > 0 中，只計可編譯樣本的平均函數式分數，取最高者」減去「全部 α = 0 樣本的平均」。分子與分母的樣本集合不同，而且對 α 取了最大值：

| 模型／層 | 報告值（只計可編譯） | 以全部 7 題計算 | 該 α 下「函數式且可編譯」的題數 |
| :--- | :---: | :---: | :---: |
| `Llama-3.1-8B-Instruct`／peak | +1.32 | +0.57 | 2/7 |
| `gemma-3-12b-it`／late | +0.40 | +0.00 | 2/7 |
| `Mistral-Small-24B-Base-2501`／crossover | +1.57 | +1.57 | 2/7 |
| `Mistral-Small-24B-Instruct-2501`／crossover | +1.57 | +1.57 | 3/7 |

- Mistral 的 +1.57，其實來自 7 題中的 2–3 題，每題貢獻了好幾個關鍵字。
- 95.7%（45/47）也是同樣的結構：分母是「已轉換且可編譯」的子集合，而其中 23 筆在基準時就已經是函數式（見 V2 文件 §3.3）。

**正確的比較方式**：以 prompt 為單位，在**全部嘗試**上計算「誘發轉換且通過測試」的比例，並與 α = 0 做配對比較。語意保真則用非劣性檢定，比較 α = 0 與 α > 0 的通過率（§2.9）。

**人工檢閱與自動指標的效度**：

- 隨機抽一批生成結果，在**隱藏 α 與層別**的情況下人工標註（盲化），再用 Cohen's κ 計算人工標註與自動指標的一致度，以驗證自動指標。
- 如果改用 LLM 當評審，同樣要先與人工標註比對。

### 4.7 注入強度的定義

- v2 的 `SteeringHook` 以當次 forward 的序列平均範數為基準：
  - prefill 時，是整段 prompt（含 BOS）的平均。
  - 逐 token 解碼時，是單一新 token 的範數。
- 許多模型在 BOS／attention sink 位置的範數特別大（Xiao et al., 2024；Sun et al., 2024），所以同一個 α 在兩個階段、在不同模型家族之間，實際推力都不同。
- **建議**：使用**離線預先計算的固定尺度** $s_l$。例如在一份參考程式碼語料上，排除 BOS 與特殊 token 後，取該層 token 範數的中位數；注入時用 $h' = h + \alpha\, s_l\, \hat{\Delta v}$，並在報告中寫出 $s_l$ 的實際數值。這樣 α 才有一致、可以跨層比較的意義。
- **注入位置**：v2 對所有位置（包含 prompt）都注入。也可以比較「只注入生成位置」與「只注入 prompt 末端」，兩者的效果與副作用可能不同。

### 4.8 關於層深度的宣稱

- 每顆模型只測 3 層時，「最佳深度」只能說「這三層中哪一層最好」。要描述深度規律，需要**全層（或每隔 1–2 層）掃描**：畫出效果與損傷隨深度變化的曲線，再報告曲線特徵，例如峰值位置及其 bootstrap 信賴區間。
- 「深度隨規模前移」這類跨模型宣稱，需要同家族的規模序列（§3.8）和足夠多的模型。7 顆跨家族模型、而且其中一顆（gemma 的 0.32）還是反例，只能列為探索性觀察。

### 4.9 副作用與特異性

編譯率是很粗的損傷指標。更細的指標有：

- **中性文字上的 KL 散度**：在無關的程式碼上做 teacher forcing，比較注入前後的逐 token 預測分布。平均 KL 越小，附帶損傷越小。
  - `geometry_metrics.py` 有 `kl_divergence_from_logits`，但 `kl_divergence_from_texts` 目前是回傳 NaN 的佔位函式，v2 實際上沒有計算 KL。
- **編輯範圍**：注入後的輸出與基準相比，除了迴圈／管線區塊之外，還改了多少（變數名、演算法、回傳值）。
- **單元測試通過率**（v2 已有）。

應報告「效果 vs. 副作用」的權衡曲線，而不是只報告效果最大的那個 α。

### 4.10 Logit lens：檢查 Δv 的字面成分

- 把 Δv（乘上最後一層 norm 的權重之後）投影到 unembedding 矩陣，看排名最高的 token 是哪些（logit lens，nostalgebraist, 2020；更精確的版本是 tuned lens，Belrose et al., 2023）。
- 如果 `functional`、`Functional`、`imperative` 名列前茅，代表 Δv 帶有字面成分。那麼在末層注入時，模型直接輸出這些詞也就不令人意外：v2 的 `functionalFunctional...` 全部出現在末層、α = +0.4。
- 這是診斷工具，不是證明：中間層的 logit lens 讀數不一定可靠。

### 4.11 進階（可選）：更強的機制證據

- **Activation patching／交換介入**（interchange intervention）：把「函數式 Java 情境」某一層的激活，換進「命令式 Java 情境」，觀察輸出是否改變。跨語言版本則是把 Python 情境的激活換進 Java（需要處理位置對齊）。參考 Meng et al.（2022），以及 Zhang & Nanda（2024）整理的最佳實務。
- **分散式對齊搜尋**（Distributed Alignment Search, DAS；Geiger et al., 2024）：學出一個子空間，使得在該子空間做交換介入能可靠地改變風格。比單一的差均值方向更有原則。
- **方向消融**：見 §4.1 的必要性檢驗。

---

## 5. 預先登記、報告與可重現性

### 5.1 v3 分析計畫範本（建議上機前凍結並 commit）

| 項目 | 內容（範例，請依實際情況決定） |
| :--- | :--- |
| **假說** | **H1a**：在預先指定的選層規則下，清理後 debiased 語料的雙向 Top-1 高於機率（最大統計量置換檢定，FWER 0.05，逐模型檢定）。**H1b**：Python 與 Java 的距離矩陣呈正相關（Spearman，Mantel 置換）。**H2a**：在 crossover 層、α = +0.2 時，「誘發轉換且可編譯」的比例高於 α = 0（配對，以 prompt 為單位），而且高於隨機方向分布的第 95 百分位。**H2b**：單元測試通過率非劣於 α = 0（ε = 10 個百分點）。**H2c**：$\cos(\Delta v_{\text{Py}}, \Delta v_{\text{J}})$ 高於隨機基準。 |
| **主要指標** | 明確定義，例如 Y = 以 AST 判定為 Stream 管線、不含迴圈、而且可編譯 |
| **主要分析** | 檢定方法、單尾或雙尾、α 水準、多重比較的校正方式 |
| **次要與探索分析** | 全層掃描、規模趨勢、題目難度、逐關鍵字分析等，明確標為探索 |
| **樣本** | 題數、prompt 數、對比樣本數、模型清單（附選擇理由） |
| **排除準則** | 例如：模型無法載入就排除並記錄；語料沒通過驗收測試就不得上機 |
| **判讀規則** | 什麼結果算支持、什麼算不支持；不支持時要怎麼報告 |
| **凍結** | 分析程式的 commit、語料的 `corpus_sha256`、上機前的日期 |

### 5.2 報告原則

- **報告所有跑過的模型與條件**，包括失敗與不顯著的結果，避免抽屜效應（file-drawer effect）。v1 中 TAIDE 的 `error.log` 也是結果的一部分。
- **主要結果與探索結果分節呈現**；探索結果用「提示」「與……一致」等措辭。
- **每個數字都附上**：以獨立單位計的 n、效果量、信賴區間，以及是否經過多重比較校正。
- **多重宇宙分析／規格曲線分析**（multiverse／specification curve；Steegen et al., 2016；Simonsohn et al., 2020）：把所有合理的分析選擇（中心化方式、相似度、讀出位置、選層規則）都跑一遍，報告結論在多少種選擇下成立。
- **讓宣稱強度與證據對齊**：

| 證據狀態 | 建議措辭 |
| :--- | :--- |
| 探索性、單一批次、小樣本 | 「觀察到」「提示」 |
| 預先登記，並通過檢定 | 「支持」 |
| 在多個批次、語料、模型上重複成立 | 「一致地支持」 |
| 排除了主要的替代解釋，而且必要性與充分性都有證據 | 才接近「證實」 |

### 5.3 重新分析所需的資料產物

v2 的 `data/` 無法支援本文建議的大部分離線分析。v3 建議額外保存：

- **每層的錨點激活**，或至少每層的 N×N 相似度矩陣（兩種中心化各一份）。有了這些，置換檢定、RSA、CSLS 與各種穩健性分析都不必重跑 GPU。交接清單估計 24B 模型約需 37.5 MiB。
- **每層的 Δv**、對比樣本的激活，以及注入尺度 $s_l$ 的實際數值。
- **`tests_passed` 與 `correctness_summary`**（目前沒有進到 `data/`）。
- **隨機方向的 seed 與結果。**
- **`run_config.json` 的溯源欄位**：`schema_version`、`git_commit`、`git_dirty`、`corpus_sha256`，以及 `torch`／`transformers` 版本與 GPU 型號。

---

## 附錄 A：速查表

| 主題 | v2 現況 | v3 建議 | 章節 |
| :--- | :--- | :--- | :---: |
| 分析單位 | 以紀錄數敘述 | 以題目／prompt 為單位 | 2.1 |
| 機率基準 | 單層 8.3% | 最大統計量置換檢定，或預先指定摘要統計量 | 2.3、2.5 |
| 信賴區間 | 無 | Wilson／Clopper–Pearson；以題目分數做 bootstrap | 2.4、3.5 |
| 多重比較 | 未校正 | 預先指定主要比較，加上 Holm／BH 或階層式檢定 | 2.6 |
| 選層 | 用同一份資料選擇與評估 | 留一題交叉驗證，或 v2 選、v3 評估 | 2.7 |
| 樣本數 | 12 題、7 個 prompt、8 對 | ≥ 30 題；每個題型 ≥ 30 個 prompt；≥ 32 對 | 2.8 |
| 「沒有差異」的宣稱 | 直接宣稱 | TOST／非劣性檢定 | 2.9 |
| 語料洩漏 | 詞袋基準達 100% | 驗收測試：簡單基準降到機率 | 3.2、3.3 |
| 中心化 | 聯合中心化 | 加報逐語言中心化、Q2 − Q4、CSLS | 3.4 |
| 二階同構 | 未測 | RSA + Mantel | 3.1、3.5 |
| CKA | biased 估計量 | debiased 估計量 + 置換基準 | 3.5 |
| 對比樣本 | 含風格字樣、長度不均、8 對 | 最小差異對、≥ 32 對、報告信度 | 4.2、4.3 |
| 共享方向 | 未測 | $\cos(\Delta v_{\text{Py}}, \Delta v_{\text{J}})$ 與雜訊上限 | 4.3 |
| 對照介入 | 無 | 隨機方向、sham、語言內方向 | 4.4 |
| 基準落點 | 多數在地板 | 設計 prompt 讓基準落在中間 | 4.5 |
| 結果變數 | 關鍵字計數、只計可編譯樣本 | AST 二元結果，以全部嘗試為分母 | 4.6 |
| 注入尺度 | 序列平均範數（含 BOS） | 離線固定尺度 $s_l$ | 4.7 |
| 層深度 | 3 層 | 全層掃描、同家族規模序列 | 4.8、3.8 |
| 副作用 | 只看編譯率 | 中性文字上的 KL、編輯範圍 | 4.9 |
| 必要性 | 未測 | 方向消融 | 4.1 |

---

## 附錄 B：參考文獻

### 研究設計與分析流程

- Shadish, W. R., Cook, T. D., & Campbell, D. T. (2002). *Experimental and Quasi-Experimental Designs for Generalized Causal Inference*. Houghton Mifflin.
- Hurlbert, S. H. (1984). Pseudoreplication and the design of ecological field experiments. *Ecological Monographs*, 54(2), 187–211.
- Clark, H. H. (1973). The language-as-fixed-effect fallacy. *Journal of Verbal Learning and Verbal Behavior*, 12(4), 335–359.
- Kriegeskorte, N., Simmons, W. K., Bellgowan, P. S. F., & Baker, C. I. (2009). Circular analysis in systems neuroscience: The dangers of double dipping. *Nature Neuroscience*, 12(5), 535–540.
- Gelman, A., & Loken, E. (2013). The garden of forking paths. Unpublished manuscript, Columbia University.
- Simmons, J. P., Nelson, L. D., & Simonsohn, U. (2011). False-positive psychology. *Psychological Science*, 22(11), 1359–1366.
- Nosek, B. A., Ebersole, C. R., DeHaven, A. C., & Mellor, D. T. (2018). The preregistration revolution. *PNAS*, 115(11), 2600–2606.
- Steegen, S., Tuerlinckx, F., Gelman, A., & Vanpaemel, W. (2016). Increasing transparency through a multiverse analysis. *Perspectives on Psychological Science*, 11(5), 702–712.
- Simonsohn, U., Simmons, J. P., & Nelson, L. D. (2020). Specification curve analysis. *Nature Human Behaviour*, 4, 1208–1214.

### 統計方法

- Wilson, E. B. (1927). Probable inference, the law of succession, and statistical inference. *JASA*, 22(158), 209–212.
- Clopper, C. J., & Pearson, E. S. (1934). The use of confidence or fiducial limits illustrated in the case of the binomial. *Biometrika*, 26(4), 404–413.
- Brown, L. D., Cai, T. T., & DasGupta, A. (2001). Interval estimation for a binomial proportion. *Statistical Science*, 16(2), 101–133.
- McNemar, Q. (1947). Note on the sampling error of the difference between correlated proportions or percentages. *Psychometrika*, 12(2), 153–157.
- Page, E. B. (1963). Ordered hypotheses for multiple treatments: A significance test for linear ranks. *JASA*, 58(301), 216–230.
- Holm, S. (1979). A simple sequentially rejective multiple test procedure. *Scandinavian Journal of Statistics*, 6(2), 65–70.
- Benjamini, Y., & Hochberg, Y. (1995). Controlling the false discovery rate. *JRSS B*, 57(1), 289–300.
- Westfall, P. H., & Young, S. S. (1993). *Resampling-Based Multiple Testing*. Wiley.
- Nichols, T. E., & Holmes, A. P. (2002). Nonparametric permutation tests for functional neuroimaging: A primer with examples. *Human Brain Mapping*, 15(1), 1–25.
- Efron, B., & Tibshirani, R. J. (1993). *An Introduction to the Bootstrap*. Chapman & Hall.
- Schuirmann, D. J. (1987). A comparison of the two one-sided tests procedure and the power approach for assessing the equivalence of average bioavailability. *Journal of Pharmacokinetics and Biopharmaceutics*, 15(6), 657–680.
- Lakens, D. (2017). Equivalence tests: A practical primer for t tests, correlations, and meta-analyses. *Social Psychological and Personality Science*, 8(4), 355–362.
- Wasserstein, R. L., & Lazar, N. A. (2016). The ASA statement on p-values: Context, process, and purpose. *The American Statistician*, 70(2), 129–133.
- Cohen, J. (1960). A coefficient of agreement for nominal scales. *Educational and Psychological Measurement*, 20(1), 37–46.

### 表徵相似度與高維幾何

- Radovanović, M., Nanopoulos, A., & Ivanović, M. (2010). Hubs in space: Popular nearest neighbors in high-dimensional data. *JMLR*, 11, 2487–2531.
- Conneau, A., Lample, G., Ranzato, M., Denoyer, L., & Jégou, H. (2018). Word translation without parallel data. *ICLR*.
- Smith, S. L., Turban, D. H. P., Hamblin, S., & Hammerla, N. Y. (2017). Offline bilingual word vectors, orthogonal transformations and the inverted softmax. *ICLR*.
- Kornblith, S., Norouzi, M., Lee, H., & Hinton, G. (2019). Similarity of neural network representations revisited. *ICML*.
- Song, L., Smola, A., Gretton, A., Bedo, J., & Borgwardt, K. (2012). Feature selection via dependence maximization. *JMLR*, 13, 1393–1434.
- Nguyen, T., Raghu, M., & Kornblith, S. (2021). Do wide and deep networks learn the same things? *ICLR*.
- Kriegeskorte, N., Mur, M., & Bandettini, P. (2008). Representational similarity analysis: Connecting the branches of systems neuroscience. *Frontiers in Systems Neuroscience*, 2, 4.
- Nili, H., Wingfield, C., Walther, A., Su, L., Marslen-Wilson, W., & Kriegeskorte, N. (2014). A toolbox for representational similarity analysis. *PLoS Computational Biology*, 10(4), e1003553.
- Mantel, N. (1967). The detection of disease clustering and a generalized regression approach. *Cancer Research*, 27(2), 209–220.
- Ethayarajh, K. (2019). How contextual are contextualized word representations? *EMNLP-IJCNLP*.
- Timkey, W., & van Schijndel, M. (2021). All bark and no bite: Rogue dimensions in transformer language models obscure representational quality. *EMNLP*.
- Mu, J., & Viswanath, P. (2018). All-but-the-top: Simple and effective postprocessing for word representations. *ICLR*.
- Sun, M., Chen, X., Kolter, J. Z., & Liu, Z. (2024). Massive activations in large language models.
- Xiao, G., Tian, Y., Chen, B., Han, S., & Lewis, M. (2024). Efficient streaming language models with attention sinks. *ICLR*.
- Hewitt, J., & Liang, P. (2019). Designing and interpreting probes with control tasks. *EMNLP-IJCNLP*.

### Steering、因果介入與可解釋性工具

- Elhage, N., et al. (2021). A mathematical framework for transformer circuits. *Transformer Circuits Thread*.
- Turner, A. M., et al. (2023). Steering language models with activation engineering (Activation Addition). arXiv.
- Rimsky, N., Gabrieli, N., Schulz, J., Tong, M., Hubinger, E., & Turner, A. M. (2024). Steering Llama 2 via contrastive activation addition. *ACL*.
- Zou, A., et al. (2023). Representation engineering: A top-down approach to AI transparency. arXiv.
- Li, K., Patel, O., Viégas, F., Pfister, H., & Wattenberg, M. (2023). Inference-time intervention: Eliciting truthful answers from a language model. *NeurIPS*.
- Marks, S., & Tegmark, M. (2024). The geometry of truth: Emergent linear structure in large language model representations of true/false datasets. *COLM*.
- Park, K., Choe, Y. J., & Veitch, V. (2024). The linear representation hypothesis and the geometry of large language models. *ICML*.
- Arditi, A., Obeso, O., Syed, A., Paleka, D., Panickssery, N., Gurnee, W., & Nanda, N. (2024). Refusal in language models is mediated by a single direction. *NeurIPS*.
- Meng, K., Bau, D., Andonian, A., & Belinkov, Y. (2022). Locating and editing factual associations in GPT. *NeurIPS*.
- Zhang, F., & Nanda, N. (2024). Towards best practices of activation patching in language models: Metrics and methods. *ICLR*.
- Geiger, A., Wu, Z., Potts, C., Icard, T., & Goodman, N. (2024). Finding alignments between interpretable causal variables and distributed neural representations. *CLeaR*.
- nostalgebraist. (2020). interpreting GPT: the logit lens. *LessWrong*.
- Belrose, N., et al. (2023). Eliciting latent predictions from transformers with the tuned lens. arXiv.

### 同類主題的參考研究

- Wendler, C., Veselovsky, V., Monea, G., & West, R. (2024). Do Llamas work in English? On the latent language of multilingual transformers. *ACL*.
- Wu, Z., Yu, X. V., Yogatama, D., Lu, J., & Kim, Y. (2025). The semantic hub hypothesis: Language models share semantic representations across languages and modalities. *ICLR*.
