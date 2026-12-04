# 跨語言表徵幾何對齊報告 — `Qwen3-1.7B`

- **Run ID**: `run_20261203_212035`
- **模型架構**: `num_layers=28`, `d_model=2048`
- **語料題目數**: `parallel=12`, `debiased=12`

## 核心摘要指標

| 語料變體 | Best CKA Layer | Relative Depth | Max Linear CKA | Min Procrustes Disparity |
| :--- | :---: | :---: | :---: | :---: |
| `parallel` | L26 | 0.963 | 0.9372 | 0.1878 |
| `debiased` | L6 | 0.222 | 0.8934 | 0.2699 |

- **平均命名依賴度 (`mean(raw_cka - deb_cka)`)**: `+0.0513`
