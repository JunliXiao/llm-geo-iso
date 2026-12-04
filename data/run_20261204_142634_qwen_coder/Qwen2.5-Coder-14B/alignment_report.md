# 跨語言表徵幾何對齊報告 — `Qwen2.5-Coder-14B`

- **Run ID**: `run_20261204_142634`
- **模型架構**: `num_layers=48`, `d_model=5120`
- **語料題目數**: `parallel=12`, `debiased=12`

## 核心摘要指標

| 語料變體 | Best CKA Layer | Relative Depth | Max Linear CKA | Min Procrustes Disparity |
| :--- | :---: | :---: | :---: | :---: |
| `parallel` | L1 | 0.021 | 0.9390 | 0.1824 |
| `debiased` | L46 | 0.979 | 0.9145 | 0.2073 |

- **平均命名依賴度 (`mean(raw_cka - deb_cka)`)**: `+0.0498`
