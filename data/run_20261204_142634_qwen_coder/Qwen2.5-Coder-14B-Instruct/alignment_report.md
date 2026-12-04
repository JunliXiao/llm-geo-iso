# 跨語言表徵幾何對齊報告 — `Qwen2.5-Coder-14B-Instruct`

- **Run ID**: `run_20261204_142634`
- **模型架構**: `num_layers=48`, `d_model=5120`
- **語料題目數**: `parallel=12`, `debiased=12`

## 核心摘要指標

| 語料變體 | Best CKA Layer | Relative Depth | Max Linear CKA | Min Procrustes Disparity |
| :--- | :---: | :---: | :---: | :---: |
| `parallel` | L8 | 0.170 | 0.9516 | 0.1676 |
| `debiased` | L46 | 0.979 | 0.9025 | 0.2303 |

- **平均命名依賴度 (`mean(raw_cka - deb_cka)`)**: `+0.0528`
