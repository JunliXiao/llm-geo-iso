# 跨語言表徵幾何對齊報告 — `gemma-3-12b-it`

- **Run ID**: `run_20261203_220957`
- **模型架構**: `num_layers=48`, `d_model=3840`
- **語料題目數**: `parallel=12`, `debiased=12`

## 核心摘要指標

| 語料變體 | Best CKA Layer | Relative Depth | Max Linear CKA | Min Procrustes Disparity |
| :--- | :---: | :---: | :---: | :---: |
| `parallel` | L47 | 1.000 | 0.8826 | 0.2375 |
| `debiased` | L46 | 0.979 | 0.8856 | 0.2553 |

- **平均命名依賴度 (`mean(raw_cka - deb_cka)`)**: `+0.0914`
