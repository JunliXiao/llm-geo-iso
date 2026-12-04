# 跨語言表徵幾何對齊報告 — `Mistral-Small-24B-Base-2501`

- **Run ID**: `run_20261203_232604`
- **模型架構**: `num_layers=40`, `d_model=5120`
- **語料題目數**: `parallel=12`, `debiased=12`

## 核心摘要指標

| 語料變體 | Best CKA Layer | Relative Depth | Max Linear CKA | Min Procrustes Disparity |
| :--- | :---: | :---: | :---: | :---: |
| `parallel` | L39 | 1.000 | 0.9766 | 0.1124 |
| `debiased` | L39 | 1.000 | 0.9349 | 0.1890 |

- **平均命名依賴度 (`mean(raw_cka - deb_cka)`)**: `+0.0305`
