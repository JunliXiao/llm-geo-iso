# 跨語言表徵幾何對齊報告 — `Llama-3.1-8B-Instruct`

- **Run ID**: `run_20261203_230801`
- **模型架構**: `num_layers=32`, `d_model=4096`
- **語料題目數**: `parallel=12`, `debiased=12`

## 核心摘要指標

| 語料變體 | Best CKA Layer | Relative Depth | Max Linear CKA | Min Procrustes Disparity |
| :--- | :---: | :---: | :---: | :---: |
| `parallel` | L30 | 0.968 | 0.9537 | 0.1578 |
| `debiased` | L10 | 0.323 | 0.8561 | 0.2830 |

- **平均命名依賴度 (`mean(raw_cka - deb_cka)`)**: `+0.0430`
