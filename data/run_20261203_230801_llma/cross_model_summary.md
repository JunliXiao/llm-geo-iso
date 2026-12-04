# 跨模型批次實驗總覽報告 (`run_20261203_230801`)

- **成功彙整模型數**: `4`
- **Steering 軸向**: `imperative_vs_functional`

| run_id | model | num_layers | d_model | raw_best_cka_layer | raw_best_cka_rel_depth | raw_max_cka | raw_min_disparity | deb_best_cka_layer | deb_best_cka_rel_depth | deb_max_cka | deb_min_disparity | mean_cka_drop_debiased | raw_top1_nn_accuracy | deb_top1_nn_accuracy | raw_mean_highd_cosine_sim | deb_mean_highd_cosine_sim | baseline_func_score_mean | best_steered_alpha | best_steered_func_score_mean | best_steered_compile_rate | overall_truncation_rate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| run_20261203_230801 | Llama-3.2-3B | 28 | 3072 | 27 | 1.0 | 0.946 | 0.1718 | 27 | 1.0 | 0.8416 | 0.3026 | 0.0959 | 1.0 | 0.8333 | 0.9047 | 0.9041 | 3.75 | 0.1 | 4.5 | 1.0 | 0.0 |
| run_20261203_230801 | Llama-3.2-3B-Instruct | 28 | 3072 | 27 | 1.0 | 0.9572 | 0.1559 | 6 | 0.2222 | 0.867 | 0.285 | 0.19 | 0.75 | 0.25 | 0.8164 | 0.9218 | 4.0 | 0.0 | 4.0 | 1.0 | 0.625 |
| run_20261203_230801 | Llama-3.1-8B | 32 | 4096 | 30 | 0.9677 | 0.9391 | 0.1819 | 4 | 0.129 | 0.8421 | 0.2979 | 0.1163 | 1.0 | 0.25 | 0.9039 | 0.91 | 4.0 | 0.0 | 4.0 | 1.0 | 0.0 |
| run_20261203_230801 | Llama-3.1-8B-Instruct | 32 | 4096 | 30 | 0.9677 | 0.9537 | 0.1578 | 10 | 0.3226 | 0.8561 | 0.283 | 0.043 | 1.0 | 0.25 | 0.8446 | 0.8433 | 3.75 | 0.0 | 3.75 | 1.0 | 0.9167 |
