# 跨語言表徵幾何對齊報告 — `Mistral-7B-Instruct-v0.3`

- **Run ID**: `run_20261203_232604`
- **模型架構**: `num_layers=32`, `d_model=4096`
- **語料題目數**: `parallel=12`, `debiased=12`

## 核心摘要指標

| 語料變體 | Best CKA Layer | Relative Depth | Max Linear CKA | Min Procrustes Disparity |
| :--- | :---: | :---: | :---: | :---: |
| `parallel` | L31 | 1.000 | 0.9120 | 0.2170 |
| `debiased` | L31 | 1.000 | 0.8898 | 0.2394 |

- **平均命名依賴度 (`mean(raw_cka - deb_cka)`)**: `+0.0397`
