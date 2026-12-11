(function () {
  'use strict';

  window.DECK_I18N = window.DECK_I18N || {};

  window.DECK_I18N['en'] = {
    meta: {
      code: 'en',
      label: '繁中',
      deckTitle: 'Inside the Black Box: Concept Space in LLMs'
    },

    chapters: {
      opening: '00 · Motivation',
      ch1:     '01 · Mental Model',
      ch2:     '02 · Isomorphism & Steering',
      ch3:     '03 · Tools & Limits',
      closing: 'Q&A'
    },

    hud: {
      fullscreen: 'Fullscreen',
      paused: 'Paused',
      helpTitle: 'Keyboard Shortcuts',
      stepPrefix: 'Step',
      zoomDiagram: 'Expand ⤢'
    },

    standbyBadge: 'Mechanistic Interpretability · Empirical Lab Notes',

    shortcutsModal: {
      eyebrow: 'Keyboard Controls',
      title: 'Navigation & Shortcuts',
      items: [
        { keys: ['→', 'Space', 'PgDn'], desc: 'Advance step or slide (enter Slide 1 from Slide 0)' },
        { keys: ['←', 'PgUp'],          desc: 'Step back or return to previous slide' },
        { keys: ['Home', 'End', 'Shift + ← / →'], desc: 'Jump to Slide 1 or final slide' },
        { keys: ['0'],                  desc: 'Toggle Slide 0 stage standby (press again or → to resume)' },
        { keys: ['1'],                  desc: 'Jump to Chapter 1' },
        { keys: ['2'],                  desc: 'Jump to Chapter 2' },
        { keys: ['3'],                  desc: 'Jump to Chapter 3' },
        { keys: ['P'],                  desc: 'Pause or resume residual stream animation' },
        { keys: ['T'],                  desc: 'Toggle 3D manifold and layer-curve tabs (H1 results)' },
        { keys: ['F'],                  desc: 'Toggle fullscreen' },
        { keys: ['?'],                  desc: 'Open or close shortcut reference' },
        { keys: ['Esc'],                desc: 'Close modal or lightbox' }
      ]
    },

    slides: {
      's01-cover': {
        badge: 'Mechanistic Interpretability · Empirical Lab Notes',
        eyebrow: 'Mechanistic Interpretability & Cross-Lingual Geometry',
        title: 'Inside the Black Box: Concept Space in LLMs',
        subtitle: 'Verifying structural alignment and causal steering across Python and Java in the residual stream.'
      },

      's02-origin': {
        eyebrow: '00 · Why This Talk',
        title: 'Origin',
        bullets: [
          '<strong>How I See Things</strong>: Track analogies and structural parallels',
          '<strong>Observation</strong>: Why are LLMs so good at analogical reasoning and thinking across domains?',
          '<strong>Does one algorithm in two programming languages form one geometry inside the model?</strong>'
        ],
        callout: '"The residual stream flows through high-dimensional valleys ..."'
      },

      's03-bus': {
        eyebrow: '01 · Transformer Anatomy',
        title: 'Residual Stream: Shared Bus',
        bullets: [
          '<strong>Scope</strong>: Omit tokenizer and sampling; trace the trunk across layers',
          '<strong>Shared Memory Bus</strong>: Each token carries a fixed-dimension vector forward',
          '<strong>Accumulate, not overwrite</strong>: <code>Attn</code> and <code>MLP</code> read the bus and add updates back'
        ],
        diagramLabels: {
          bus: 'Residual Stream (Read / Add Shared Bus)'
        }
      },

      's04-attn': {
        eyebrow: '01 · Cross-Token Routing',
        title: 'Attention & RoPE',
        bullets: [
          '<strong>Cross-token routing</strong>: The sole channel where tokens exchange state (Q · K · V)',
          '<strong>RoPE</strong>: Encode position as rotation; inner products measure <strong>relative distance</strong>',
          '<strong>Code context</strong>: Align variable declarations, bracket pairs, and control-flow scope'
        ],
        diagramLabels: {
          ropeTitle: 'RoPE: Position as Rotation',
          attnTitle: 'Attention: Cross-Token Routing'
        }
      },

      's05-mlp': {
        eyebrow: '01 · Per-Token Computation',
        title: 'MLP & SwiGLU',
        bullets: [
          '<strong>Per-token transform</strong>: Process each position without cross-token transfer',
          '<strong>Expand & gate</strong>: Project into wider space, filter via <strong>SwiGLU</strong>, and write back',
          '<strong>Key-Value memory</strong>: Match context patterns (Key) and write stored idioms (Value)'
        ],
        diagramLabels: {
          gateTitle: 'Up-Projection + SwiGLU Gating'
        }
      },

      's06-bridge-q': {
        eyebrow: 'Transition',
        title: 'What shape does a concept take in the residual stream?',
        lead: 'Strip syntax and rename every identifier. Do Python and Java implementations still align in geometry?'
      },

      's07-theory': {
        eyebrow: '02 · Theoretical Premise',
        title: 'Three-Step Theoretical Bridge',
        cards: [
          {
            num: '01',
            en: 'GEOMETRY',
            title: 'Manifold Hypothesis',
            body: 'Meaningful semantics lie on low-dimensional manifolds inside high-dimensional space.'
          },
          {
            num: '02',
            en: 'DIRECTION',
            title: 'Linear Representation',
            body: 'Atomic concepts map to linear directions, enabling probing and vector arithmetic.'
          },
          {
            num: '03',
            en: 'CAPACITY',
            title: 'Superposition',
            body: 'Models pack more concepts than dimensions via near-orthogonality, trading isolation for capacity.'
          }
        ],
        footnote: 'Platonic Representation Hypothesis: Do distinct languages converge toward isomorphic internal geometry?'
      },

      's08-design': {
        eyebrow: '02 · Experimental Design',
        title: 'Experiment Design: Python 3.13 vs. Java 8',
        lead: '5 model families: screen 21 models → test 7 core models in depth',
        cards: [
          {
            tag: 'H1 · Structural Isomorphism',
            title: '12 Classic Algorithms (Observation)',
            items: [
              '12 equivalent implementations: <code>Dijkstra</code>, <code>LRU</code>, <code>Merkle</code>, <code>Trie</code>, etc.',
              'Append one <strong>Anchor Token</strong> and extract residual coordinates at every layer',
              '<strong>Debiased control</strong>: Rename classes, functions, and variables to <code>fn_01</code> / <code>var_x</code>'
            ]
          },
          {
            tag: 'H2 · Cross-Lingual Causal Transfer',
            title: 'Python Style Vector → Inject into Java (Intervention)',
            items: [
              '<strong>Zero Java examples</strong>: Extract <code>Δv</code> by subtracting Python loop vs. functional pairs',
              'Inject into the residual stream on <strong>7 neutral Java prompts</strong> (4 stream + 3 stateful)',
              'Verify semantics with <strong><code>javac</code> compilation + runtime unit tests</strong>'
            ]
          }
        ]
      },

      's08b-corpus': {
        eyebrow: '02 · Experimental Corpus',
        title: 'Corpus: 12 Parallel Algorithms',
        modeParallel: 'Parallel · Original Names',
        modeDebiased: 'Debiased · Anonymized',
        pyTitle: 'Python 3.13',
        javaTitle: 'Java 8',
        linesUnit: 'lines'
      },

      's09-debug': {
        eyebrow: '02 · Methodological Rigor (v1 → v2)',
        title: 'Debug Log (v1 → v2): Eliminate Measurement Artifacts & Leakage',
        bugs: [
          {
            tag: 'BUG #1 · High-D Measurement Bias',
            title: 'Anisotropy Cone + Small-Sample CKA Inflation',
            symptomLabel: 'Symptom',
            symptom: 'Raw cosines cluster at 0.96+; Biased CKA on 12 samples inflates shallow layers in Llama and Qwen-Coder.',
            fixLabel: 'Fix',
            fix: 'Apply per-layer mean-centering and parameter-free cross-lingual Top-1 / Top-3 retrieval.',
            outcomeLabel: 'Result',
            outcome: 'Restores Llama-3.1-8B (70.8%) and Qwen2.5-Coder-14B (91.7%).'
          },
          {
            tag: 'BUG #2 · Prompt Leakage',
            title: 'Java Prompts Hint at Functional Style',
            symptomLabel: 'Symptom',
            symptom: 'v1 prompts included import stream.Collectors; models emitted .stream() without intervention.',
            fixLabel: 'Fix',
            fix: 'Strip prompt keywords, supply imports in the external javac harness, and add 3 stateful control tasks.',
            outcomeLabel: 'Result',
            outcome: 'Baselines revert to imperative loops, isolating vector-driven causality.'
          }
        ]
      },

      's10-1nn': {
        eyebrow: '02 · Metric Intuition',
        title: 'Metric: Parameter-Free 1-NN Cross-Lingual Retrieval',
        bullets: [
          '<strong>Step 1 · Dot Product</strong>: Score <code>py[i]</code> against all 12 unit-normalized Java vectors',
          '<strong>Step 2 · Rank Match</strong>: Rank #1 match counts as <strong>Top-1</strong>; within top 3 counts as <strong>Top-3</strong>',
          '<strong>Step 3 · Bidirectional</strong>: Evaluate <code>Py→Java</code> + <code>Java→Py</code> (24 queries); chance stays at <strong>8.3%</strong>'
        ],
        diagramLabels: {
          leftTitle: '1. Centered Unit Sphere: Dot Products',
          rightTitle: '2. Rank All 12 Java Candidates',
          top3Zone: 'Top-3 Zone (Chance 25%)',
          moreRanks: '⋮  (Candidates #4 – #11)',
          bottomNote: 'Zero parameters | 24 bidirectional queries | Chance Top-1 = 1/12 (8.3%)'
        },
        callout: 'Reading the curves: ① Red (Debiased) tracks deep convergence | ② Blue–Red gap measures identifier shortcut'
      },

      's11-h1-results': {
        eyebrow: '02 · H1 Empirical Results',
        title: 'H1 Results: Parallel Isomorphic Manifolds',
        takeaways: [
          '<strong>Pretraining suffices</strong>: Both <code>Mistral-24B</code> Base and Instruct reach <strong>100%</strong>',
          '<strong>Small model parity</strong>: <code>Qwen3-4B-Instruct-2507</code> hits <strong>91.7%</strong> (Top-3 100%), matching 14B Coder',
          '<strong>Fine-tuning drift</strong>: zh-TW tuned <code>TAIDE-12B</code> reaches only <strong>29.2%</strong>, vs. 79.2% for same-base <code>gemma-3-12b-it</code>'
        ],
        tabPca: '3D Manifold (L39)',
        tabCurves: 'Layer Curves (L0–L39)',
        zoomBtn: 'Expand ⤢',
        pcaCaption: 'Mistral-24B (L39, Debiased): Java on the left, Python on the right; 12 pairing lines run near-parallel.',
        curvesCaption: 'Mid-layer blue–red gap reflects naming cues; both converge to 100% at L39. Q3 > Q2 separates language planes.',
        diagramLabels: {
          chartTitle: 'Debiased Cross-Lingual Top-1 Peak Accuracy'
        }
      },

      's12-h1-topics': {
        eyebrow: '02 · Algorithmic Granularity',
        title: 'Difficulty Gap Across 12 Algorithms & Trie',
        bullets: [
          '<strong>High recall (42%–57%)</strong>: <code>JSON Tokenizer</code>, <code>Merkle</code>, and <code>LRU</code> align in early-to-mid layers',
          '<strong>Hardest task <code>trie_prefix_tree</code> (6.0%)</strong>: Dynamic <code>dict</code> diverges from <code>Map&lt;Character, Node&gt;</code>; only Tier-1 models match in deep layers',
          '<strong>Asymmetry (Hubness)</strong>: <code>Py→Java &gt; Java→Py</code> on 10/12 tasks as Java boilerplate forms tighter clusters'
        ],
        diagramLabels: {
          chartTitle: 'Mean Bidirectional Top-1 Across Layers (7,008 records)'
        }
      },

      's13a-h2-corpus': {
        eyebrow: '02 · H2 Steering Source Corpus',
        title: 'Vector Source Corpus: 8 Python Contrastive Pairs',
        negTitle: 'Negative (−) · Imperative Loop',
        posTitle: 'Positive (+) · Functional Pipeline',
        linesUnit: 'lines',
        callout: 'Δv = mean(Positive) − mean(Negative), unit-normalized | Zero Java code used in extraction'
      },

      's13-h2-steering': {
        eyebrow: '02 · H2 Cross-Lingual Steering',
        title: 'H2 Results: Python Vector Rewrites Java',
        kpis: [
          { val: '95.7%', desc: 'Of steered outputs that turned functional and compiled, 45 / 47 pass unit tests' },
          { val: '0.41–0.51', desc: 'Optimal mid-layer depth for 14B–24B models' },
          { val: 'Bidirectional', desc: 'Qwen2.5-Coder L21 shifts both to Stream and back to for' }
        ],
        leftHeader: 'Mistral-24B @ L16 | α = 0.0',
        leftBadge: 'Imperative (for)',
        rightHeader: 'Mistral-24B @ L16 | α = +0.4 (+Python Δv)',
        rightBadge: '✓ Javac + Unit Test',
        codeComments: {
          baselineHint: '// Neutral prompt (no Collectors import)',
          steeredHint: '// Inject Python-extracted vector (+0.4 · Δv @ Layer 16)',
          steeredVerify: '// ✓ Passes javac compilation | ✓ Passes runtime unit tests',
          steeredReverse: '// (Qwen2.5-Coder-14B @ L21 with -0.4 reverses output to a for-loop)'
        },
        callout: 'Peak retrieval depth (1.00) ≠ peak steering depth: large models commit at mid-layers; 4B models wait until 0.90+.'
      },

      's14-failures': {
        eyebrow: '02 · Failure Modes',
        title: 'Failure Modes: Mechanism Exposed',
        leftHeader: 'Case A | Coupled Syntax at Mid-Layer (gemma-3-12b-it, L15)',
        leftBadge: '0% Compile',
        leftExplain: 'Injecting at L15 emits Python <code>unittest</code> and <code>#</code> comments inside Java; L43 decouples syntax and restores 100% compilation.',
        rightHeader: 'Case B | Task Defense & Concept Saturation',
        rightBadge: 'α = +0.4 Saturation',
        rightExplain: 'Stateful tasks resist rewriting under moderate force; over-steering overflows into <code>functionalFunctional...</code>, confirming vector purity.',
        codeComments: {
          gemmaHeader: '// gemma-3-12b-it | L15 (depth 0.32) | α = +0.2',
          satHeader: '// Stateful task running_max_drawdown | Over-steer α = +0.4',
          satFooter: '// At α ≤ +0.2, task defense holds 0 rewrites; over-steering overflows literal tokens'
        }
      },

      's15-tool-map': {
        eyebrow: '03 · Surgical Map',
        title: 'Surgical Map of Mech Interp Tools',
        pins: [
          {
            tag: 'READ-ONLY · H1',
            title: 'Probing / Geometric Retrieval',
            body: 'Read activations to verify representation presence; does not prove causal use.'
          },
          {
            tag: 'WRITE / ADD · H2',
            title: 'Activation Steering',
            body: 'Inject α·Δv mid-inference to test causality without retraining; depends on layer depth.'
          },
          {
            tag: 'UNPACK · Extension',
            title: 'Sparse Autoencoders (SAE)',
            body: 'Attach a wider dictionary network to unpack superposition into monosemantic features.'
          }
        ]
      },

      's16-limits': {
        eyebrow: '03 · Fundamental Trade-offs',
        title: 'Scale & Superposition: Lower Bound of Granularity',
        bullets: [
          '<strong>Capacity couples noise</strong>: Packing excess concepts via near-orthogonality creates non-zero interference',
          '<strong>Wideband vs. narrowband</strong>: Tone, refusal, and code style tolerate noise; single-fact edits disturb neighbors',
          '<strong>Scale unlocks separation</strong>: Higher dimension and depth separate syntax from logic earlier'
        ],
        diagramLabels: {
          wideTitle: 'Wideband Global Traits (Tone / Refusal / Paradigm)',
          wideDesc: 'Broad signal distribution tolerates minor non-orthogonal interference',
          narrowTitle: 'Narrowband Single Fact / Fine-Grained Edit',
          narrowDesc: 'Tight superposition coupling (cos θ ≠ 0) perturbs neighboring features',
          targetVec: 'Target f₁',
          coupledVec: 'Coupled f₂, f₃'
        }
      },

      's17-safety': {
        eyebrow: '03 · Broader Perspective',
        title: 'AI Safety Role & Engineer Perspective',
        panels: [
          {
            tag: 'AI SAFETY',
            title: 'One Layer in Defense in Depth',
            body: 'Guardrails, sandboxing, and behavioral evals protect systems without opening weights; Mech Interp adds internal inspection as a second line.'
          },
          {
            tag: 'REFLECTION',
            title: 'Understanding Model Internals Pays Off',
            body: 'Regardless of compute or industry shifts, reducing a black box to measurable, controllable mechanisms preserves human agency.'
          }
        ]
      },

      's18-closing': {
        badge: 'Thank You · Q & A',
        eyebrow: 'End of Lab Notes',
        title: 'Thank You · Q & A',
        repoLinks: [
          {
            label: 'Experiment Code',
            name: 'JunliXiao/mech-interp-manifold',
            url: 'https://github.com/JunliXiao/mech-interp-manifold'
          },
          {
            label: 'Results, Analysis & Slides',
            name: 'JunliXiao/llm-geo-iso',
            url: 'https://github.com/JunliXiao/llm-geo-iso'
          }
        ]
      }
    }
  };
})();
