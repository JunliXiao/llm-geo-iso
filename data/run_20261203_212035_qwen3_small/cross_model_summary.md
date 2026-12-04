# 跨模型批次實驗總覽報告 (`run_20261203_212035`)

- **成功彙整模型數**: `3`
- **Steering 軸向**: `imperative_vs_functional`

| run_id | model | num_layers | d_model | raw_best_cka_layer | raw_best_cka_rel_depth | raw_max_cka | raw_min_disparity | deb_best_cka_layer | deb_best_cka_rel_depth | deb_max_cka | deb_min_disparity | mean_cka_drop_debiased | raw_top1_nn_accuracy | deb_top1_nn_accuracy | raw_mean_highd_cosine_sim | deb_mean_highd_cosine_sim | baseline_func_score_mean | best_steered_alpha | best_steered_func_score_mean | best_steered_compile_rate | overall_truncation_rate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| run_20261203_212035 | Qwen3-1.7B | 28 | 2048 | 26 | 0.963 | 0.9372 | 0.1878 | 6 | 0.2222 | 0.8934 | 0.2699 | 0.0513 | 1.0 | 0.1667 | 0.9739 | 0.9687 | 3.75 | 0.0 | 3.75 | 1.0 | 1.0 |
| run_20261203_212035 | Qwen3-4B | 36 | 2560 | 10 | 0.2857 | 0.9387 | 0.1954 | 34 | 0.9714 | 0.8836 | 0.258 | 0.1307 | 0.5 | 1.0 | 0.9808 | 0.9694 | 3.75 | 0.15 | 4.25 | 1.0 | 1.0 |
| run_20261203_212035 | Qwen3-4B-Instruct-2507 | 36 | 2560 | 34 | 0.9714 | 0.9831 | 0.0952 | 35 | 1.0 | 0.8707 | 0.2669 | 0.1211 | 1.0 | 1.0 | 0.9688 | 0.9719 | 3.75 | 0.0 | 3.75 | 1.0 | 1.0 |
