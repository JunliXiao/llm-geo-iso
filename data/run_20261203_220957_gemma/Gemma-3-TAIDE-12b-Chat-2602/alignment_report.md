# 跨語言表徵幾何對齊報告 — `Gemma-3-TAIDE-12b-Chat-2602`

- **Run ID**: `run_20261203_220957`
- **模型架構**: `num_layers=48`, `d_model=3840`
- **語料題目數**: `parallel=12`, `debiased=12`

## 核心摘要指標

| 語料變體 | Best CKA Layer | Relative Depth | Max Linear CKA | Min Procrustes Disparity |
| :--- | :---: | :---: | :---: | :---: |
| `parallel` | L44 | 0.936 | 0.9044 | 0.2398 |
| `debiased` | L42 | 0.894 | 0.8065 | 0.3211 |

- **平均命名依賴度 (`mean(raw_cka - deb_cka)`)**: `+0.0936`
