# 跨語言表徵幾何對齊報告 — `Qwen2.5-Coder-7B-Instruct`

- **Run ID**: `run_20261204_142634`
- **模型架構**: `num_layers=28`, `d_model=3584`
- **語料題目數**: `parallel=12`, `debiased=12`

## 核心摘要指標

| 語料變體 | Best CKA Layer | Relative Depth | Max Linear CKA | Min Procrustes Disparity |
| :--- | :---: | :---: | :---: | :---: |
| `parallel` | L27 | 1.000 | 0.9643 | 0.1380 |
| `debiased` | L26 | 0.963 | 0.8724 | 0.2622 |

- **平均命名依賴度 (`mean(raw_cka - deb_cka)`)**: `+0.1136`
