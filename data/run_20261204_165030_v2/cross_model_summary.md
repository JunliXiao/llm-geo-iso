# 跨模型批次實驗總覽報告 (`run_20261204_165030_phaseB_v2`)

- **成功彙整模型數**: `5`
- **Steering 軸向**: `imperative_vs_functional`

| run_id | model | num_layers | d_model | has_crossover | crossover_layer | crossover_rel_depth | peak_alignment_layer | peak_alignment_rel_depth | raw_peak_top1_acc | deb_peak_top1_acc | deb_peak_top3_acc | deb_peak_delta_struct | raw_max_cka | deb_max_cka | raw_peak_mean_highd_cos | deb_peak_mean_highd_cos | baseline_func_score_mean | baseline_loop_count_mean | cross_pos_func_gain | cross_neg_loop_gain | cross_compile_rate | peak_pos_func_gain | peak_neg_loop_gain | peak_compile_rate | late_pos_func_gain | late_neg_loop_gain | late_compile_rate | overall_truncation_rate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| run_20261204_165030_phaseB_v2 | Mistral-Small-24B-Instruct-2501 | 40 | 5120 | False | 16 | 0.4103 | 39 | 1.0 | 1.0 | 1.0 | 1.0 | -0.8097 | 0.9904 | 0.9623 | 0.2658 | -0.2726 | 0.0 | 1.0 | 1.5714 | 0.0 | 0.8857 | 0.0 | 0.0 | 0.7143 | 0.0 | 0.3333 | 0.7714 | 0.7238 |
| run_20261204_165030_phaseB_v2 | Qwen2.5-Coder-14B-Instruct | 48 | 5120 | False | 21 | 0.4468 | 47 | 1.0 | 1.0 | 0.9167 | 1.0 | -1.1039 | 0.9516 | 0.9025 | -0.0192 | -0.4869 | 1.2857 | 0.4286 | 0.4286 | 0.5714 | 0.9429 | 0.0476 | -0.0952 | 0.5429 | 0.2143 | -0.0952 | 0.9143 | 0.381 |
| run_20261204_165030_phaseB_v2 | gemma-3-12b-it | 48 | 3840 | False | 15 | 0.3191 | 46 | 0.9787 | 1.0 | 0.7917 | 0.9167 | -0.6963 | 0.8826 | 0.8856 | -0.0107 | -0.2834 | 1.0 | 0.5714 | 0.0 | 0.0 | 0.2 | 0.0 | 0.0 | 0.4571 | 0.4 | 0.4286 | 0.7429 | 0.6 |
| run_20261204_165030_phaseB_v2 | Gemma-3-TAIDE-12b-Chat-2602 | 48 | 3840 | False | 37 | 0.7872 | 37 | 0.7872 | 0.5833 | 0.2917 | 0.5 | -1.0344 | 0.9044 | 0.8065 | -0.5642 | -0.5027 | 0.0 | 1.0 | 0.0 | 0.0 | 0.5143 | 0.0 | 0.0 | 0.5143 | 0.0 | 0.0 | 0.5143 | 0.2286 |
| run_20261204_165030_phaseB_v2 | Mistral-Small-24B-Base-2501 | 40 | 5120 | False | 20 | 0.5128 | 39 | 1.0 | 1.0 | 1.0 | 1.0 | -0.5441 | 0.9766 | 0.9349 | 0.4324 | -0.1318 | 0.0 | 1.0 | 1.5714 | 0.0 | 0.9429 | 0.0 | 0.0 | 0.8571 | 0.7143 | 0.0 | 0.9429 | 0.8571 |
