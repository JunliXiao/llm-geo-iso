# 跨語言表徵幾何對齊報告 — `Llama-3.2-3B-Instruct`

- **Run ID**: `run_20261203_230801`
- **模型架構**: `num_layers=28`, `d_model=3072`
- **語料題目數**: `parallel=12`, `debiased=12`

## 核心摘要指標

| 語料變體 | Best CKA Layer | Relative Depth | Max Linear CKA | Min Procrustes Disparity |
| :--- | :---: | :---: | :---: | :---: |
| `parallel` | L27 | 1.000 | 0.9572 | 0.1559 |
| `debiased` | L6 | 0.222 | 0.8670 | 0.2850 |

- **平均命名依賴度 (`mean(raw_cka - deb_cka)`)**: `+0.1900`
