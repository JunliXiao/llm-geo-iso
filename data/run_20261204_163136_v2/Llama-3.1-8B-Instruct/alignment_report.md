# 跨語言中心化檢索與幾何對齊報告 — `Llama-3.1-8B-Instruct`

- **Run ID**: `run_20261204_163136_phaseA_v2`
- **模型架構**: `num_layers=32`, `d_model=4096`
- **語料題目數**: `parallel=12`, `debiased=12`

## 下游關鍵錨點層（`alignment_anchors.json`）

| 錨點角色 | Layer | Relative Depth | 狀態 / 備註 |
| :--- | :---: | :---: | :--- |
| `crossover_layer` | L17 | 0.548 | `has_crossover=False` (`Δ_struct=-1.3296`) |
| `peak_alignment_layer` | L31 | 1.000 | `deb_top1=0.7083`, `deb_top3=0.8750`, `Δ_struct=-1.0577` |
| `late_control_layer` | L28 | 0.903 | 深層對照組 (`int(L * 0.90)`) |

## 核心摘要指標（中心化檢索 + 傳統 CKA/Procrustes）

| 語料變體 | Max Top-1 Acc | Max Top-3 Acc | Max Δ_struct (Q2-Q3) | Max Linear CKA | Min Disparity |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `parallel` | 1.0000 | 1.0000 | -0.4449 | 0.9537 | 0.1578 |
| `debiased` | 0.7083 | 0.9583 | -1.0577 | 0.8561 | 0.2830 |

- **平均 CKA 命名依賴度 (`mean(raw_cka - deb_cka)`)**: `+0.0430`
