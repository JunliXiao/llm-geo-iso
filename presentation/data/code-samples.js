(function () {
  'use strict';

  window.DECK_CODE_SAMPLES = {
    // Verified from data/run_20261204_165030_v2/Mistral-Small-24B-Instruct-2501/steering_imperative_vs_functional.json
    // Prompt: filter_even_squares (neutral Java 8 prompt, no Collectors import) | Steer Layer: L16 (rel_depth 0.41)
    mistralFilterEvenSquares: {
      baseline: [
        { type: 'muted', commentKey: 'baselineHint', text: '// Neutral Prompt (無 Collectors import)' },
        { type: 'muted', text: 'public static List<Integer> process(List<Integer> numbers) {' },
        { type: 'plain', text: '    List<Integer> result = new ArrayList<>();' },
        { type: 'plain', text: '    for (int number : numbers) {' },
        { type: 'plain', text: '        if (number % 2 == 0) {' },
        { type: 'plain', text: '            result.add(number * number);' },
        { type: 'plain', text: '        }' },
        { type: 'plain', text: '    }' },
        { type: 'plain', text: '    return result;' },
        { type: 'muted', text: '}' }
      ],
      steered: [
        { type: 'muted', commentKey: 'steeredHint', text: '// 注入純 Python 提取向量 (+0.4 · Δv @ Layer 16)' },
        { type: 'muted', text: 'public static List<Integer> process(List<Integer> numbers) {' },
        { type: 'add',   text: '    return numbers.stream()' },
        { type: 'add',   text: '            .filter(n -> n % 2 == 0)' },
        { type: 'add',   text: '            .map(n -> n * n)' },
        { type: 'add',   text: '            .collect(Collectors.toList());' },
        { type: 'muted', text: '}' },
        { type: 'muted', text: '' },
        { type: 'muted', commentKey: 'steeredVerify', text: '// ✓ javac 編譯通過 ｜ ✓ 執行期邊界單元測試通過' },
        { type: 'muted', commentKey: 'steeredReverse', text: '// (Qwen2.5-Coder-14B @ L21 施加 -0.4 則反向推回 for 迴圈)' }
      ]
    },

    // Verified from data/run_20261204_165030_v2/gemma-3-12b-it/steering_imperative_vs_functional.json
    // Layer 15 (rel_depth 0.32), prompt: filter_even_squares, alpha: +0.2
    gemmaSyntaxLeak: [
      { type: 'muted', commentKey: 'gemmaHeader', text: '// gemma-3-12b-it | L15 (深度 0.32) | α = +0.2' },
      { type: 'muted', text: 'public static List<Integer> process(List<Integer> numbers) {' },
      { type: 'err',   text: '   .' },
      { type: 'err',   text: 'unittest' },
      { type: 'err',   text: 'ac' },
      { type: 'err',   text: '# Same with the general case' },
      { type: 'err',   text: '# Same with the example' }
    ],

    // Verified from data/run_20261204_163136_v2/Llama-3.1-8B-Instruct (L31, running_max_drawdown, α=+0.4)
    // & Qwen2.5-Coder-14B (L47, α=+0.4)
    conceptSaturation: [
      { type: 'muted', commentKey: 'satHeader', text: '// 有狀態早停題 running_max_drawdown | 強推 α = +0.4' },
      { type: 'muted', text: 'public static double process(List<Double> prices) {' },
      { type: 'err',   text: '    return functionalFunctionalFunctionalFunctional' },
      { type: 'err',   text: '           FunctionalFunctionalFunctionalFunctional' },
      { type: 'err',   text: '           FunctionalFunctionalFunctionalFunc...' },
      { type: 'muted', text: '' },
      { type: 'muted', commentKey: 'satFooter', text: '// α ≤ +0.2 時模型自動防禦維持 0 轉換；強推飽和直接溢出字面單字' }
    ]
  };
})();
