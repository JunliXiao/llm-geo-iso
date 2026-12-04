# 跨語言中心化檢索與幾何對齊報告 — `Gemma-3-TAIDE-12b-Chat-2602`

- **Run ID**: `run_20261204_165030_phaseB_v2`
- **模型架構**: `num_layers=48`, `d_model=3840`
- **語料題目數**: `parallel=12`, `debiased=12`

## 下游關鍵錨點層（`alignment_anchors.json`）

| 錨點角色 | Layer | Relative Depth | 狀態 / 備註 |
| :--- | :---: | :---: | :--- |
| `crossover_layer` | L37 | 0.787 | `has_crossover=False` (`Δ_struct=-1.0344`) |
| `peak_alignment_layer` | L37 | 0.787 | `deb_top1=0.2917`, `deb_top3=0.5000`, `Δ_struct=-1.0344` |
| `late_control_layer` | L43 | 0.915 | 深層對照組 (`int(L * 0.90)`) |

## 核心摘要指標（中心化檢索 + 傳統 CKA/Procrustes）

| 語料變體 | Max Top-1 Acc | Max Top-3 Acc | Max Δ_struct (Q2-Q3) | Max Linear CKA | Min Disparity |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `parallel` | 0.5833 | 1.0000 | -0.5243 | 0.9044 | 0.2398 |
| `debiased` | 0.2917 | 0.6250 | -0.5775 | 0.8065 | 0.3211 |

- **平均 CKA 命名依賴度 (`mean(raw_cka - deb_cka)`)**: `+0.0936`
