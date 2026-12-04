# 跨語言中心化檢索與幾何對齊報告 — `Qwen2.5-Coder-14B-Instruct`

- **Run ID**: `run_20261204_165030_phaseB_v2`
- **模型架構**: `num_layers=48`, `d_model=5120`
- **語料題目數**: `parallel=12`, `debiased=12`

## 下游關鍵錨點層（`alignment_anchors.json`）

| 錨點角色 | Layer | Relative Depth | 狀態 / 備註 |
| :--- | :---: | :---: | :--- |
| `crossover_layer` | L21 | 0.447 | `has_crossover=False` (`Δ_struct=-1.2430`) |
| `peak_alignment_layer` | L47 | 1.000 | `deb_top1=0.9167`, `deb_top3=1.0000`, `Δ_struct=-1.1039` |
| `late_control_layer` | L43 | 0.915 | 深層對照組 (`int(L * 0.90)`) |

## 核心摘要指標（中心化檢索 + 傳統 CKA/Procrustes）

| 語料變體 | Max Top-1 Acc | Max Top-3 Acc | Max Δ_struct (Q2-Q3) | Max Linear CKA | Min Disparity |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `parallel` | 1.0000 | 1.0000 | -0.3884 | 0.9516 | 0.1676 |
| `debiased` | 0.9167 | 1.0000 | -1.0463 | 0.9025 | 0.2303 |

- **平均 CKA 命名依賴度 (`mean(raw_cka - deb_cka)`)**: `+0.0528`
