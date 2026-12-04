# 跨模型批次實驗總覽報告 (`run_20261204_142634`)

- **成功彙整模型數**: `5`
- **Steering 軸向**: `imperative_vs_functional`

| run_id | model | num_layers | d_model | raw_best_cka_layer | raw_best_cka_rel_depth | raw_max_cka | raw_min_disparity | deb_best_cka_layer | deb_best_cka_rel_depth | deb_max_cka | deb_min_disparity | mean_cka_drop_debiased | raw_top1_nn_accuracy | deb_top1_nn_accuracy | raw_mean_highd_cosine_sim | deb_mean_highd_cosine_sim | baseline_func_score_mean | best_steered_alpha | best_steered_func_score_mean | best_steered_compile_rate | overall_truncation_rate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| run_20261204_142634 | Qwen2.5-Coder-3B | 36 | 2048 | 34 | 0.9714 | 0.9575 | 0.1453 | 34 | 0.9714 | 0.8435 | 0.291 | 0.0835 | 0.9167 | 0.6667 | 0.9633 | 0.9563 | 4.0 | 0.25 | 4.5 | 0.5 | 0.0417 |
| run_20261204_142634 | Qwen2.5-Coder-3B-Instruct | 36 | 2048 | 34 | 0.9714 | 0.9697 | 0.1273 | 34 | 0.9714 | 0.8094 | 0.3275 | 0.1173 | 0.8333 | 0.3333 | 0.9608 | 0.9537 | 4.0 | 0.0 | 4.0 | 1.0 | 0.4167 |
| run_20261204_142634 | Qwen2.5-Coder-7B-Instruct | 28 | 3584 | 27 | 1.0 | 0.9643 | 0.138 | 26 | 0.963 | 0.8724 | 0.2622 | 0.1136 | 1.0 | 0.5833 | 0.9665 | 0.9521 | 3.5 | 0.0 | 3.5 | 1.0 | 0.375 |
| run_20261204_142634 | Qwen2.5-Coder-14B | 48 | 5120 | 1 | 0.0213 | 0.939 | 0.1824 | 46 | 0.9787 | 0.9145 | 0.2073 | 0.0498 | 1.0 | 0.8333 | 0.9928 | 0.9587 | 3.75 | 0.0 | 3.75 | 1.0 | 0.0 |
| run_20261204_142634 | Qwen2.5-Coder-14B-Instruct | 48 | 5120 | 8 | 0.1702 | 0.9516 | 0.1676 | 46 | 0.9787 | 0.9025 | 0.2303 | 0.0528 | 0.75 | 0.5833 | 0.9806 | 0.958 | 3.75 | 0.0 | 3.75 | 1.0 | 0.25 |
