# 跨語言表徵幾何對齊報告 — `Qwen2.5-Coder-3B-Instruct`

- **Run ID**: `run_20261204_142634`
- **模型架構**: `num_layers=36`, `d_model=2048`
- **語料題目數**: `parallel=12`, `debiased=12`

## 核心摘要指標

| 語料變體 | Best CKA Layer | Relative Depth | Max Linear CKA | Min Procrustes Disparity |
| :--- | :---: | :---: | :---: | :---: |
| `parallel` | L34 | 0.971 | 0.9697 | 0.1273 |
| `debiased` | L34 | 0.971 | 0.8094 | 0.3275 |

- **平均命名依賴度 (`mean(raw_cka - deb_cka)`)**: `+0.1173`
