# 跨模型批次實驗總覽報告 (`run_20261203_220957`)

- **成功彙整模型數**: `5`
- **Steering 軸向**: `imperative_vs_functional`

| run_id | model | num_layers | d_model | raw_best_cka_layer | raw_best_cka_rel_depth | raw_max_cka | raw_min_disparity | deb_best_cka_layer | deb_best_cka_rel_depth | deb_max_cka | deb_min_disparity | mean_cka_drop_debiased | raw_top1_nn_accuracy | deb_top1_nn_accuracy | raw_mean_highd_cosine_sim | deb_mean_highd_cosine_sim | baseline_func_score_mean | best_steered_alpha | best_steered_func_score_mean | best_steered_compile_rate | overall_truncation_rate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| run_20261203_220957 | gemma-3-4b-pt | 34 | 2560 | 31 | 0.9394 | 0.9192 | 0.1994 | 8 | 0.2424 | 0.6071 | 0.4911 | 0.1778 | 0.9167 | 0.1667 | 0.9944 | 0.9997 | 3.5 | 0.05 | 3.75 | 1.0 | 0.0 |
| run_20261203_220957 | gemma-3-4b-it | 34 | 2560 | 31 | 0.9394 | 0.8874 | 0.2521 | 6 | 0.1818 | 0.7188 | 0.4293 | 0.1499 | 0.25 | 0.1667 | 0.9875 | 0.9993 | 4.0 | 0.0 | 4.0 | 1.0 | 0.9167 |
| run_20261203_220957 | gemma-3-12b-pt | 48 | 3840 | 45 | 0.9574 | 0.8676 | 0.2474 | 46 | 0.9787 | 0.8936 | 0.2292 | 0.0973 | 1.0 | 1.0 | 0.9965 | 0.9959 | 4.5 | 0.0 | 4.5 | 1.0 | 0.1667 |
| run_20261203_220957 | gemma-3-12b-it | 48 | 3840 | 47 | 1.0 | 0.8826 | 0.2375 | 46 | 0.9787 | 0.8856 | 0.2553 | 0.0914 | 1.0 | 0.9167 | 0.9943 | 0.9931 | 3.75 | 0.0 | 3.75 | 1.0 | 0.0 |
| run_20261203_220957 | Gemma-3-TAIDE-12b-Chat-2602 | 48 | 3840 | 44 | 0.9362 | 0.9044 | 0.2398 | 42 | 0.8936 | 0.8065 | 0.3211 | 0.0936 | 0.3333 | 0.1667 | 0.9818 | 0.9707 | 4.5 | 0.25 | 4.6667 | 0.75 | 0.0 |
