# 跨語言表徵幾何對齊報告 — `Qwen3-4B`

- **Run ID**: `run_20261203_212035`
- **模型架構**: `num_layers=36`, `d_model=2560`
- **語料題目數**: `parallel=12`, `debiased=12`

## 核心摘要指標

| 語料變體 | Best CKA Layer | Relative Depth | Max Linear CKA | Min Procrustes Disparity |
| :--- | :---: | :---: | :---: | :---: |
| `parallel` | L10 | 0.286 | 0.9387 | 0.1954 |
| `debiased` | L34 | 0.971 | 0.8836 | 0.2580 |

- **平均命名依賴度 (`mean(raw_cka - deb_cka)`)**: `+0.1307`
