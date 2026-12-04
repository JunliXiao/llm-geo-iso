# 跨語言中心化檢索與幾何對齊報告 — `Mistral-Small-24B-Instruct-2501`

- **Run ID**: `run_20261204_165030_phaseB_v2`
- **模型架構**: `num_layers=40`, `d_model=5120`
- **語料題目數**: `parallel=12`, `debiased=12`

## 下游關鍵錨點層（`alignment_anchors.json`）

| 錨點角色 | Layer | Relative Depth | 狀態 / 備註 |
| :--- | :---: | :---: | :--- |
| `crossover_layer` | L16 | 0.410 | `has_crossover=False` (`Δ_struct=-1.2070`) |
| `peak_alignment_layer` | L39 | 1.000 | `deb_top1=1.0000`, `deb_top3=1.0000`, `Δ_struct=-0.8097` |
| `late_control_layer` | L36 | 0.923 | 深層對照組 (`int(L * 0.90)`) |

## 核心摘要指標（中心化檢索 + 傳統 CKA/Procrustes）

| 語料變體 | Max Top-1 Acc | Max Top-3 Acc | Max Δ_struct (Q2-Q3) | Max Linear CKA | Min Disparity |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `parallel` | 1.0000 | 1.0000 | +0.0023 | 0.9904 | 0.0758 |
| `debiased` | 1.0000 | 1.0000 | -0.8097 | 0.9623 | 0.1432 |

- **平均 CKA 命名依賴度 (`mean(raw_cka - deb_cka)`)**: `+0.1111`
