# 跨語言表徵幾何對齊報告 — `Qwen3-4B-Instruct-2507`

- **Run ID**: `run_20261203_212035`
- **模型架構**: `num_layers=36`, `d_model=2560`
- **語料題目數**: `parallel=12`, `debiased=12`

## 核心摘要指標

| 語料變體 | Best CKA Layer | Relative Depth | Max Linear CKA | Min Procrustes Disparity |
| :--- | :---: | :---: | :---: | :---: |
| `parallel` | L34 | 0.971 | 0.9831 | 0.0952 |
| `debiased` | L35 | 1.000 | 0.8707 | 0.2669 |

- **平均命名依賴度 (`mean(raw_cka - deb_cka)`)**: `+0.1211`
