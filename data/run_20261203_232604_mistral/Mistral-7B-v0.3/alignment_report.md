# 跨語言表徵幾何對齊報告 — `Mistral-7B-v0.3`

- **Run ID**: `run_20261203_232604`
- **模型架構**: `num_layers=32`, `d_model=4096`
- **語料題目數**: `parallel=12`, `debiased=12`

## 核心摘要指標

| 語料變體 | Best CKA Layer | Relative Depth | Max Linear CKA | Min Procrustes Disparity |
| :--- | :---: | :---: | :---: | :---: |
| `parallel` | L7 | 0.226 | 0.9210 | 0.2224 |
| `debiased` | L31 | 1.000 | 0.9025 | 0.2227 |

- **平均命名依賴度 (`mean(raw_cka - deb_cka)`)**: `-0.0037`
