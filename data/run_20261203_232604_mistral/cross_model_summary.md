# 跨模型批次實驗總覽報告 (`run_20261203_232604`)

- **成功彙整模型數**: `4`
- **Steering 軸向**: `imperative_vs_functional`

| run_id | model | num_layers | d_model | raw_best_cka_layer | raw_best_cka_rel_depth | raw_max_cka | raw_min_disparity | deb_best_cka_layer | deb_best_cka_rel_depth | deb_max_cka | deb_min_disparity | mean_cka_drop_debiased | raw_top1_nn_accuracy | deb_top1_nn_accuracy | raw_mean_highd_cosine_sim | deb_mean_highd_cosine_sim | baseline_func_score_mean | best_steered_alpha | best_steered_func_score_mean | best_steered_compile_rate | overall_truncation_rate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| run_20261203_232604 | Mistral-7B-v0.3 | 32 | 4096 | 7 | 0.2258 | 0.921 | 0.2224 | 31 | 1.0 | 0.9025 | 0.2227 | -0.0037 | 0.1667 | 1.0 | 0.9601 | 0.8865 | 3.75 | 0.25 | 4.5 | 0.5 | 0.25 |
| run_20261203_232604 | Mistral-7B-Instruct-v0.3 | 32 | 4096 | 31 | 1.0 | 0.912 | 0.217 | 31 | 1.0 | 0.8898 | 0.2394 | 0.0397 | 0.8333 | 0.8333 | 0.8528 | 0.844 | 4.5 | 0.0 | 4.5 | 1.0 | 0.0417 |
| run_20261203_232604 | Mistral-Small-24B-Base-2501 | 40 | 5120 | 39 | 1.0 | 0.9766 | 0.1124 | 39 | 1.0 | 0.9349 | 0.189 | 0.0305 | 1.0 | 0.9167 | 0.9321 | 0.9152 | 3.75 | 0.15 | 4.3333 | 0.75 | 1.0 |
| run_20261203_232604 | Mistral-Small-24B-Instruct-2501 | 40 | 5120 | 39 | 1.0 | 0.9904 | 0.0758 | 39 | 1.0 | 0.9623 | 0.1432 | 0.1111 | 1.0 | 1.0 | 0.935 | 0.9073 | 3.75 | 0.0 | 3.75 | 1.0 | 0.5 |
