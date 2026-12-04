# 跨模型批次實驗總覽報告 (`run_20261204_163136_phaseA_v2`)

- **成功彙整模型數**: `2`
- **Steering 軸向**: `imperative_vs_functional`

| run_id | model | num_layers | d_model | has_crossover | crossover_layer | crossover_rel_depth | peak_alignment_layer | peak_alignment_rel_depth | raw_peak_top1_acc | deb_peak_top1_acc | deb_peak_top3_acc | deb_peak_delta_struct | raw_max_cka | deb_max_cka | raw_peak_mean_highd_cos | deb_peak_mean_highd_cos | baseline_func_score_mean | baseline_loop_count_mean | cross_pos_func_gain | cross_neg_loop_gain | cross_compile_rate | peak_pos_func_gain | peak_neg_loop_gain | peak_compile_rate | late_pos_func_gain | late_neg_loop_gain | late_compile_rate | overall_truncation_rate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| run_20261204_163136_phaseA_v2 | Qwen3-4B-Instruct-2507 | 36 | 2560 | False | 24 | 0.6857 | 35 | 1.0 | 1.0 | 0.9167 | 1.0 | -0.7373 | 0.9831 | 0.8707 | 0.1086 | -0.2575 | 0.0 | 1.0 | 0.5714 | -0.25 | 0.8286 | 1.0 | 0.0 | 0.7429 | 0.5714 | 0.0 | 0.8571 | 0.9238 |
| run_20261204_163136_phaseA_v2 | Llama-3.1-8B-Instruct | 32 | 4096 | False | 17 | 0.5484 | 31 | 1.0 | 1.0 | 0.7083 | 0.875 | -1.0577 | 0.9537 | 0.8561 | -0.0507 | -0.4698 | 0.4286 | 0.8571 | 0.9714 | 0.1429 | 0.8571 | 1.3214 | 0.1429 | 0.7143 | 0.9048 | 0.1429 | 0.8571 | 1.0 |
