# 跨語言表徵幾何對齊報告 — `gemma-3-4b-pt`

- **Run ID**: `run_20261203_220957`
- **模型架構**: `num_layers=34`, `d_model=2560`
- **語料題目數**: `parallel=12`, `debiased=12`

## 核心摘要指標

| 語料變體 | Best CKA Layer | Relative Depth | Max Linear CKA | Min Procrustes Disparity |
| :--- | :---: | :---: | :---: | :---: |
| `parallel` | L31 | 0.939 | 0.9192 | 0.1994 |
| `debiased` | L8 | 0.242 | 0.6071 | 0.4911 |

- **平均命名依賴度 (`mean(raw_cka - deb_cka)`)**: `+0.1778`
