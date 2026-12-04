(function () {
  'use strict';

  // Pure structural & camera preset definitions (language-agnostic)
  window.DECK_SLIDES = [
    // --- Opening (2 min) ---
    {
      id: 's01-cover',
      chapterKey: 'opening',
      canvasMode: 'stage',
      camera: { zoom: 1.00, panX: 0, panY: 0, screenOffsetX: 0, screenOffsetY: 0.03 },
      layout: 'cover',
      steps: 1
    },
    {
      id: 's02-origin',
      chapterKey: 'opening',
      canvasMode: 'stage',
      camera: { zoom: 1.06, panX: 0, panY: 0, screenOffsetX: -0.21, screenOffsetY: 0 },
      layout: 'side-modal',
      steps: 1
    },

    // --- Chapter 1: Transformer Anatomy (6 min) ---
    {
      id: 's03-bus',
      chapterKey: 'ch1',
      canvasMode: 'stage',
      camera: { zoom: 1.30, panX: 0, panY: 0, screenOffsetX: -0.21, screenOffsetY: 0 },
      layout: 'side-modal',
      diagram: 'busReadWrite',
      steps: 1
    },
    {
      id: 's04-attn',
      chapterKey: 'ch1',
      canvasMode: 'stage',
      camera: { zoom: 1.94, panX: -31, panY: 22, screenOffsetX: -0.21, screenOffsetY: 0 },
      layout: 'side-modal',
      diagram: 'ropeAttn',
      steps: 1
    },
    {
      id: 's05-mlp',
      chapterKey: 'ch1',
      canvasMode: 'stage',
      camera: { zoom: 1.94, panX: 31, panY: -22, screenOffsetX: -0.21, screenOffsetY: 0 },
      layout: 'side-modal',
      diagram: 'mlpSwiglu',
      steps: 1
    },
    {
      id: 's06-bridge-q',
      chapterKey: 'ch1',
      canvasMode: 'stage',
      camera: { zoom: 1.02, panX: 0, panY: 0, screenOffsetX: 0, screenOffsetY: 0 },
      layout: 'center-card',
      steps: 1
    },

    // --- Chapter 2: Theory & Empirical Lab Log (15 min) ---
    {
      id: 's07-theory',
      chapterKey: 'ch2',
      canvasMode: 'hidden',
      camera: { zoom: 1.00, panX: 0, panY: 0, screenOffsetX: 0, screenOffsetY: 0 },
      layout: 'theory-grid',
      steps: 3
    },
    {
      id: 's08-design',
      chapterKey: 'ch2',
      canvasMode: 'hidden',
      camera: { zoom: 1.00, panX: 0, panY: 0, screenOffsetX: 0, screenOffsetY: 0 },
      layout: 'split-cards',
      steps: 2
    },
    {
      id: 's08b-corpus',
      chapterKey: 'ch2',
      canvasMode: 'hidden',
      camera: { zoom: 1.00, panX: 0, panY: 0, screenOffsetX: 0, screenOffsetY: 0 },
      layout: 'corpus-viewer',
      steps: 1
    },
    {
      id: 's10-1nn',
      chapterKey: 'ch2',
      canvasMode: 'hidden',
      camera: { zoom: 1.00, panX: 0, panY: 0, screenOffsetX: 0, screenOffsetY: 0 },
      layout: 'diagram-split',
      diagram: 'nearestNeighbor1NN',
      steps: 3
    },
    {
      id: 's11-h1-results',
      chapterKey: 'ch2',
      canvasMode: 'hidden',
      camera: { zoom: 1.00, panX: 0, panY: 0, screenOffsetX: 0, screenOffsetY: 0 },
      layout: 'h1-dual-chart',
      steps: 1
    },
    {
      id: 's12-h1-topics',
      chapterKey: 'ch2',
      canvasMode: 'hidden',
      camera: { zoom: 1.00, panX: 0, panY: 0, screenOffsetX: 0, screenOffsetY: 0 },
      layout: 'diagram-split',
      diagram: 'topicDifficultyBars',
      diagramLeft: true,
      steps: 3
    },
    {
      id: 's13a-h2-corpus',
      chapterKey: 'ch2',
      canvasMode: 'hidden',
      camera: { zoom: 1.00, panX: 0, panY: 0, screenOffsetX: 0, screenOffsetY: 0 },
      layout: 'h2-corpus-viewer',
      steps: 1
    },
    {
      id: 's13-h2-steering',
      chapterKey: 'ch2',
      canvasMode: 'hidden',
      camera: { zoom: 1.00, panX: 0, panY: 0, screenOffsetX: 0, screenOffsetY: 0 },
      layout: 'code-diff',
      steps: 1
    },
    {
      id: 's14-failures',
      chapterKey: 'ch2',
      canvasMode: 'hidden',
      camera: { zoom: 1.00, panX: 0, panY: 0, screenOffsetX: 0, screenOffsetY: 0 },
      layout: 'failure-pair',
      steps: 2
    },
    {
      id: 's09-debug',
      chapterKey: 'ch2',
      canvasMode: 'hidden',
      camera: { zoom: 1.00, panX: 0, panY: 0, screenOffsetX: 0, screenOffsetY: 0 },
      layout: 'debug-cards',
      steps: 2
    },

    // --- Chapter 3: Tool Map, Fundamental Limits & Reflection (6 min) ---
    {
      id: 's15-tool-map',
      chapterKey: 'ch3',
      canvasMode: 'annotated',
      camera: { zoom: 1.18, panX: 42, panY: 0, screenOffsetX: 0, screenOffsetY: -0.07 },
      layout: 'annotated',
      steps: 3
    },
    {
      id: 's16-limits',
      chapterKey: 'ch3',
      canvasMode: 'hidden',
      camera: { zoom: 1.00, panX: 0, panY: 0, screenOffsetX: 0, screenOffsetY: 0 },
      layout: 'diagram-split',
      diagram: 'granularitySpectrum',
      steps: 3
    },
    {
      id: 's17-safety',
      chapterKey: 'ch3',
      canvasMode: 'soft',
      camera: { zoom: 1.00, panX: 0, panY: 0, screenOffsetX: 0, screenOffsetY: 0 },
      layout: 'center-card',
      steps: 2
    },
    {
      id: 's18-closing',
      chapterKey: 'closing',
      canvasMode: 'stage',
      camera: { zoom: 1.00, panX: 0, panY: 0, screenOffsetX: 0, screenOffsetY: 0.03 },
      layout: 'closing',
      steps: 1
    }
  ];
})();
