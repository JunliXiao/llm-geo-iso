(function () {
  'use strict';

  window.DECK_I18N = window.DECK_I18N || {};

  window.DECK_I18N['zh-TW'] = {
    meta: {
      code: 'zh-TW',
      label: 'EN',
      deckTitle: '走進黑箱：模型內部的概念空間'
    },

    chapters: {
      opening: '00 · 破題',
      ch1:     '01 · 心智模型',
      ch2:     '02 · 同構與干預',
      ch3:     '03 · 工具與邊界',
      closing: 'Q&A'
    },

    hud: {
      fullscreen: '全螢幕',
      paused: '動畫已暫停',
      helpTitle: '快捷鍵說明',
      stepPrefix: '步驟',
      zoomDiagram: '放大檢視 ⤢'
    },

    standbyBadge: 'Mechanistic Interpretability · Empirical Lab Notes',

    shortcutsModal: {
      eyebrow: 'Keyboard Controls',
      title: '簡報操控與快捷鍵',
      items: [
        { keys: ['→', 'Space', 'PgDn'], desc: '下一步驟 ／ 下一頁（第 0 頁時進入首頁）' },
        { keys: ['←', 'PgUp'],          desc: '上一步驟 ／ 上一頁' },
        { keys: ['Home', 'End', 'Shift + ← / →'], desc: '跳至首頁（第 1 頁） ／ 末頁' },
        { keys: ['0'],                  desc: '切換「第 0 頁」純舞台待機模式（再按或按 → 回首頁）' },
        { keys: ['1'],                  desc: '跳至 Chapter 1 首頁' },
        { keys: ['2'],                  desc: '跳至 Chapter 2 首頁' },
        { keys: ['3'],                  desc: '跳至 Chapter 3 首頁' },
        { keys: ['P'],                  desc: '暫停 ／ 恢復背景殘差流粒子動畫' },
        { keys: ['T'],                  desc: '切換 3D 流形與逐層曲線分頁（於 H1 實證頁）' },
        { keys: ['F'],                  desc: '切換全螢幕模式' },
        { keys: ['?'],                  desc: '開啟 ／ 關閉本快捷鍵視窗' },
        { keys: ['Esc'],                desc: '關閉彈出視窗或放大檢視' }
      ]
    },

    slides: {
      's01-cover': {
        badge: 'Mechanistic Interpretability · Empirical Lab Notes',
        eyebrow: 'Mechanistic Interpretability & Cross-Lingual Geometry',
        title: '走進黑箱：模型內部的概念空間',
        subtitle: '用 Python 與 Java 實證殘差流裡的結構對齊與因果干預。'
      },

      's02-origin': {
        eyebrow: '00 · Why This Talk',
        title: '起心動念',
        bullets: [
          '<strong>觀察視角</strong>：喜歡比喻，注意結構的相似',
          '<strong>日常經驗</strong>：為什麼 LLM 這麼擅長類比推理跟跨領域的聯想？',
          '<strong>不同程式語言背後的同一個演算法，在模型內部真的長同一個形狀嗎？</strong>'
        ],
        callout: '「殘差流流過高維的山谷地形 ...」'
      },

      's03-bus': {
        eyebrow: '01 · Transformer Anatomy',
        title: 'Residual Stream：共享匯流排',
        bullets: [
          '<strong>去頭去尾</strong>：省略 Tokenizer 與取樣，聚焦貫穿各層的主幹道',
          '<strong>Shared Memory Bus</strong>：每個 Token 帶著固定維度的向量往下傳遞',
          '<strong>只疊加、不覆寫</strong>：<code>Attn</code> 與 <code>MLP</code> 讀取匯流排，算完以加法（Add）寫回'
        ],
        diagramLabels: {
          bus: 'Residual Stream（讀寫累加的共享匯流排）'
        }
      },

      's04-attn': {
        eyebrow: '01 · Cross-Token Routing',
        title: 'Attention 與 RoPE',
        bullets: [
          '<strong>跨詞路由</strong>：唯一讓不同 Token 交換資訊的管道（Q · K · V）',
          '<strong>RoPE 旋轉編碼</strong>：位置即旋轉角，內積天然反映<strong>相對距離</strong>',
          '<strong>程式語境</strong>：變數宣告、括號配對與控制流範圍在此對齊'
        ],
        diagramLabels: {
          ropeTitle: 'RoPE：位置即旋轉角',
          attnTitle: 'Attention：跨 Token 路由'
        }
      },

      's05-mlp': {
        eyebrow: '01 · Per-Token Computation',
        title: 'MLP 與 SwiGLU',
        bullets: [
          '<strong>單詞加工</strong>：不跨位置搬資料，僅針對單一 Token 深度轉換',
          '<strong>升維與門控</strong>：展開至寬維度，經 <strong>SwiGLU</strong> 稀疏篩選後寫回',
          '<strong>Key-Value 記憶庫</strong>：匹配語境特徵（Key），寫入知識與慣用模式（Value）'
        ],
        diagramLabels: {
          gateTitle: '升維展開 + SwiGLU 門控篩選'
        }
      },

      's06-bridge-q': {
        eyebrow: 'Transition',
        title: '「概念」在殘差流裡長什麼樣子？',
        lead: '當語法外殼不同、連變數名稱都拔光時，Python 與 Java 的演算法幾何還對得起來嗎？'
      },

      's07-theory': {
        eyebrow: '02 · Theoretical Premise',
        title: '三步理論橋樑',
        cards: [
          {
            num: '01',
            en: 'Manifold Hypothesis',
            title: '流形假說',
            body: '有意義的語意集中在高維空間裡的低維結構曲面上。'
          },
          {
            num: '02',
            en: 'Linear Representation',
            title: '線性表徵假說',
            body: '原子概念在局部空間對應穩定的「直線方向」，支撐探針與向量加減。'
          },
          {
            num: '03',
            en: 'Superposition',
            title: '疊加態',
            body: '概念數遠大於維度，靠高維「幾乎正交」硬塞——換取容量，也埋下耦合副作用。'
          }
        ],
        footnote: 'Platonic Representation Hypothesis：不同語言的內部幾何，是否會收斂向同構表徵？'
      },

      's08-design': {
        eyebrow: '02 · Experimental Design',
        title: '實驗設計：Python 3.13 vs. Java 8',
        lead: '5 大模型家族：初篩 21 顆模型 → 精選 7 顆主力模型深度驗證',
        cards: [
          {
            tag: 'H1 · 結構幾何同構',
            title: '12 道經典演算法（被動觀測）',
            items: [
              '<code>Dijkstra</code>、<code>LRU</code>、<code>Merkle</code>、<code>Trie</code> 等 12 組等價實作',
              '結尾附加統一 <strong>Anchor Token</strong>，抽取各層殘差流座標',
              '<strong>Debiased 對照組</strong>：類別、函式、變數全替換為 <code>fn_01</code> / <code>var_x</code>'
            ]
          },
          {
            tag: 'H2 · 跨語言因果遷移',
            title: 'Python 風格向量 → 注入 Java（主動干預）',
            items: [
              '<strong>零 Java 範例</strong>：純從 Python「迴圈 vs. 函數式」相減抽出 <code>Δv</code>',
              '於 <strong>7 題中性 Java 題幹</strong>（4 串流 + 3 有狀態）推論中途注入殘差流',
              '通過真實 <strong><code>javac</code> 編譯 ＋ 執行期單元測試</strong> 驗收語意'
            ]
          }
        ]
      },

      's08b-corpus': {
        eyebrow: '02 · Experimental Corpus',
        title: '實測語料：12 道平行演算法',
        modeParallel: 'Parallel · 原始命名',
        modeDebiased: 'Debiased · 去識別化',
        pyTitle: 'Python 3.13',
        javaTitle: 'Java 8',
        linesUnit: '行'
      },

      's09-debug': {
        eyebrow: '02 · Methodological Rigor (v1 → v2)',
        title: '幕後除錯（v1 → v2）：排除測量假象與洩漏',
        bugs: [
          {
            tag: 'BUG #1 · 高維測量失真',
            title: '各向異性光束 ＋ 小樣本 CKA 假峰值',
            symptomLabel: '現象',
            symptom: '原始餘弦擠在 0.96+；12 題於高維算 Biased CKA 讓 Llama 與 Qwen-Coder 淺層虛高。',
            fixLabel: '修正',
            fix: '逐層均值中心化（Mean-Centering）＋ 無參數跨語言 Top-1 / Top-3 檢索。',
            outcomeLabel: '結果',
            outcome: '平反 Llama-3.1-8B（70.8%）與 Qwen2.5-Coder-14B（91.7%）。'
          },
          {
            tag: 'BUG #2 · 提示詞洩漏',
            title: 'Java 題幹暗示 Functional 風格',
            symptomLabel: '現象',
            symptom: 'v1 題幹頂部殘留 import stream.Collectors，模型未受干預即自動寫出 .stream()。',
            fixLabel: '修正',
            fix: '拔除題幹關鍵字，改由外部 javac 外殼補齊匯入，並加入 3 題有狀態防禦題。',
            outcomeLabel: '結果',
            outcome: '基準線回歸純淨命令式迴圈，確立純向量驅動的因果歸因。'
          }
        ]
      },

      's10-1nn': {
        eyebrow: '02 · Metric Intuition',
        title: '量尺：無參數 1-NN 跨語言連連看',
        bullets: [
          '<strong>Step 1 · 算內積</strong>：拿 <code>py[i]</code> 對全部 12 題 Java 單位向量算夾角內積',
          '<strong>Step 2 · 對答案</strong>：排第 1 名即同一題為 <strong>Top-1</strong>；前 3 名內為 <strong>Top-3</strong>',
          '<strong>Step 3 · 雙向互考</strong>：<code>Py→Java</code> + <code>Java→Py</code> 共 24 次，瞎猜基準鎖死 <strong>8.3%</strong>'
        ],
        diagramLabels: {
          leftTitle: '1. 中心化單位球面：比夾角內積',
          rightTitle: '2. 對全部 12 題 Java 排序對答案',
          bottomNote: '零訓練參數｜雙向 24 次互考｜瞎猜基準線永遠 = 1/12 (8.3%)'
        },
        callout: '折線判讀：① 紅線（Debiased）深層收斂趨勢 ｜ ② 藍紅落差 ＝ 命名偷吃步紅利'
      },

      's11-h1-results': {
        eyebrow: '02 · H1 Empirical Results',
        title: '實證 H1：平行同構流形',
        takeaways: [
          '<strong>預訓練即滿分</strong>：<code>Mistral-24B</code> Base 與 Instruct 皆達 <strong>100%</strong>',
          '<strong>小模型越級</strong>：<code>Qwen3-4B-Instruct-2507</code> 達 <strong>91.7%</strong>（Top-3 100%），追平 14B Coder',
          '<strong>領域微調漂移</strong>：繁中微調 <code>TAIDE-12B</code> 僅 <strong>29.2%</strong>，同底座 <code>gemma-3-12b-it</code> 為 79.2%'
        ],
        tabPca: '3D 流形快照 (L39)',
        tabCurves: '逐層對齊曲線 (L0–L39)',
        zoomBtn: '放大檢視 ⤢',
        pcaCaption: 'Mistral-24B (L39, Debiased)：左排 Java、右排 Python，12 條配對虛線近乎平行。',
        curvesCaption: '中段藍紅落差為命名紅利，L39 雙線合流達 100%；右圖 Q3 > Q2 顯示語言樓層分明。'
      },

      's12-h1-topics': {
        eyebrow: '02 · Algorithmic Granularity',
        title: '12 題難度落差與大魔王 Trie',
        bullets: [
          '<strong>高辨識度（42%–57%）</strong>：<code>JSON Tokenizer</code>、<code>Merkle</code>、<code>LRU</code> 結構獨特、早中層即對齊',
          '<strong>試金石 <code>trie_prefix_tree</code>（6.0%）</strong>：動態 <code>dict</code> 與 <code>Map&lt;Character, Node&gt;</code> 落差大，僅 T1 三強深層命中',
          '<strong>方向不對稱（Hubness）</strong>：10/12 題 <code>Py→Java &gt; Java→Py</code>，源於 Java 樣板碼點雲較緊密'
        ]
      },

      's13a-h2-corpus': {
        eyebrow: '02 · H2 Steering Source Corpus',
        title: '向量提取語料：8 組純 Python 正負樣本',
        negTitle: 'Negative (−) · 命令式迴圈',
        posTitle: 'Positive (+) · 函數式管線',
        linesUnit: '行',
        callout: 'Δv ＝ 正向組平均 − 負向組平均（正規化單位向量）｜全程零 Java 程式碼參與提取'
      },

      's13-h2-steering': {
        eyebrow: '02 · H2 Cross-Lingual Steering',
        title: '實證 H2：Python 向量無損改寫 Java',
        kpis: [
          { val: '95.7%', desc: '轉為函數式且可編譯的正向樣本中，45 / 47 通過單元測試' },
          { val: '0.41–0.51', desc: '14B–24B 黃金干預深度在中層' },
          { val: '雙向 S 曲線', desc: 'Qwen2.5-Coder L21 正推 Stream、負推回 for' }
        ],
        leftHeader: 'Mistral-24B @ L16 ｜ α = 0.0',
        leftBadge: 'Imperative (for)',
        rightHeader: 'Mistral-24B @ L16 ｜ α = +0.4 (+Python Δv)',
        rightBadge: '✓ Javac + Unit Test',
        codeComments: {
          baselineHint: '// Neutral Prompt (無 Collectors import)',
          steeredHint: '// 注入純 Python 提取向量 (+0.4 · Δv @ Layer 16)',
          steeredVerify: '// ✓ javac 編譯通過 ｜ ✓ 執行期邊界單元測試通過',
          steeredReverse: '// (Qwen2.5-Coder-14B @ L21 施加 -0.4 則反向推回 for 迴圈)'
        },
        callout: '檢索最高層（末層 1.00）≠ 最佳干預層：大模型中層已定案，4B 小模型延至 0.90+ 深層。'
      },

      's14-failures': {
        eyebrow: '02 · Failure Modes',
        title: '翻車現場：從失效看見內部機制',
        leftHeader: '案例 A｜中層語法未解耦（gemma-3-12b-it, L15）',
        leftBadge: '編譯率 0%',
        leftExplain: 'L15 注入向量竟在 Java 吐出 Python <code>unittest</code> 與 <code>#</code> 註解；深層 L43 解耦後恢復 100% 編譯。',
        rightHeader: '案例 B｜任務防禦與概念飽和溢出',
        rightBadge: 'α = +0.4 飽和',
        rightExplain: '有狀態題於合理推力下自動拒絕轉化；強推飽和直接溢出 <code>functionalFunctional...</code>，反證向量純度。',
        codeComments: {
          gemmaHeader: '// gemma-3-12b-it | L15 (深度 0.32) | α = +0.2',
          satHeader: '// 有狀態早停題 running_max_drawdown | 強推 α = +0.4',
          satFooter: '// α ≤ +0.2 時模型自動防禦維持 0 轉換；強推飽和直接溢出字面單字'
        }
      },

      's15-tool-map': {
        eyebrow: '03 · Surgical Map',
        title: 'Mech Interp 工具的手術地圖',
        pins: [
          {
            tag: 'READ-ONLY · H1',
            title: 'Probing / 幾何檢索',
            body: '切面唯讀觀測，驗證表徵存在，不保證因果使用。'
          },
          {
            tag: 'WRITE / ADD · H2',
            title: 'Activation Steering',
            body: '中途注入 α·Δv，免重訓驗證因果，高度仰賴層深。'
          },
          {
            tag: 'UNPACK · 延伸工具',
            title: 'SAE 稀疏自編碼器',
            body: '外掛寬網路解壓縮「疊加態」，拆解多義特徵。'
          }
        ]
      },

      's16-limits': {
        eyebrow: '03 · Fundamental Trade-offs',
        title: '規模與疊加態：干預粒度的下限',
        bullets: [
          '<strong>容量與雜訊綁定</strong>：高維「幾乎正交」塞入超額概念，代價是非零夾角干擾',
          '<strong>寬頻好調、窄頻耦合</strong>：語氣、拒答、程式範式容錯高；單一知識手術必波及鄰近概念',
          '<strong>規模決定解耦餘裕</strong>：維度與層數夠大，才能在中層提早拆開「語法外殼」與「抽象邏輯」'
        ],
        diagramLabels: {
          wideTitle: '寬頻全域傾向（語氣 / 拒答 / 程式範式）',
          wideDesc: '訊號分佈寬廣，對微幅非正交干擾具高容錯率',
          narrowTitle: '窄頻單一知識 / 細粒度概念（外科手術）',
          narrowDesc: '疊加態緊密耦合（cos θ ≠ 0），單點施力必然波及鄰近特徵'
        }
      },

      's17-safety': {
        eyebrow: '03 · Broader Perspective',
        title: 'AI Safety 定位與工程師自處',
        panels: [
          {
            tag: 'AI SAFETY',
            title: '多層防禦的其中一環',
            body: '外部護欄、權限隔離與行為評測不靠拆模型也能做好防護；Mech Interp 則提供「開蓋健檢」的第二防線。'
          },
          {
            tag: 'REFLECTION',
            title: '理解「AI 如何思考」利大於弊',
            body: '不論算力與產業如何變動，將黑箱還原為可測量、可介入的系統，是保持清醒與主動權的方式。'
          }
        ]
      },

      's18-closing': {
        badge: 'Thank You · Q & A',
        eyebrow: 'End of Lab Notes',
        title: '謝謝大家 · Q & A',
        repoLinks: [
          {
            label: '實驗程式',
            name: 'JunliXiao/mech-interp-manifold',
            url: 'https://github.com/JunliXiao/mech-interp-manifold'
          },
          {
            label: '實驗結果分析、簡報',
            name: 'JunliXiao/llm-geo-iso',
            url: 'https://github.com/JunliXiao/llm-geo-iso'
          }
        ]
      }
    }
  };
})();
