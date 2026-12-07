(function () {
  'use strict';

  const SHARED_DEFS = `
    <defs>
      <marker id="arr-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
      </marker>
      <marker id="arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#3A9D96" />
      </marker>
      <marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#5F8AA8" />
      </marker>
      <marker id="arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#C24152" />
      </marker>
    </defs>
  `;

  // 1. S03 Mini Bus Read/Add Diagram
  function busReadWrite(labels) {
    const l = labels || {};
    return `
      <svg viewBox="0 0 460 155" aria-label="Residual Stream Read and Add">
        ${SHARED_DEFS}
        <line x1="20" y1="102" x2="438" y2="102" stroke="#3A9D96" stroke-width="3.5" marker-end="url(#arr-teal)" />
        <text x="230" y="132" text-anchor="middle" font-size="11.5" font-weight="600" fill="#3A9D96">${l.bus || 'Residual Stream (Shared Vector Bus)'}</text>

        <path d="M 95 102 L 95 42 L 128 42" fill="none" stroke="#94A3B8" stroke-width="1.8" />
        <rect x="128" y="22" width="84" height="40" rx="8" fill="#E8F5F4" stroke="#3A9D96" stroke-width="1.6" />
        <text x="170" y="47" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1E293B">Attn</text>
        <path d="M 212 42 L 242 42 L 242 88" fill="none" stroke="#3A9D96" stroke-width="1.8" marker-end="url(#arr-teal)" />
        <circle cx="242" cy="102" r="9.5" fill="#FFFFFF" stroke="#3A9D96" stroke-width="1.8" />
        <text x="242" y="106.5" text-anchor="middle" font-size="13" font-weight="700" fill="#3A9D96">+</text>

        <path d="M 278 102 L 278 42 L 306 42" fill="none" stroke="#94A3B8" stroke-width="1.8" />
        <rect x="306" y="22" width="76" height="40" rx="8" fill="#EEF4F8" stroke="#5F8AA8" stroke-width="1.6" />
        <text x="344" y="47" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1E293B">MLP</text>
        <path d="M 382 42 L 408 42 L 408 88" fill="none" stroke="#5F8AA8" stroke-width="1.8" marker-end="url(#arr-blue)" />
        <circle cx="408" cy="102" r="9.5" fill="#FFFFFF" stroke="#5F8AA8" stroke-width="1.8" />
        <text x="408" y="106.5" text-anchor="middle" font-size="13" font-weight="700" fill="#5F8AA8">+</text>

        <text x="82" y="72" text-anchor="end" font-size="10.5" fill="#64748B">Read</text>
        <text x="256" y="72" font-size="10.5" fill="#3A9D96">Add</text>
      </svg>
    `;
  }

  // 2. S04 RoPE Rotation & Cross-Token Attention
  function ropeAttn(labels) {
    const l = labels || {};
    return `
      <svg viewBox="0 0 460 190" aria-label="RoPE Rotation and Attention">
        ${SHARED_DEFS}
        <text x="108" y="22" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1E293B">${l.ropeTitle || 'RoPE：位置即旋轉角'}</text>
        <circle cx="108" cy="112" r="58" fill="#F8FAFB" stroke="#CBD5E1" stroke-width="1.3" stroke-dasharray="4 3" />
        <line x1="42" y1="112" x2="174" y2="112" stroke="#E2E8F0" stroke-width="1.2" />
        <line x1="108" y1="46" x2="108" y2="178" stroke="#E2E8F0" stroke-width="1.2" />

        <line x1="108" y1="112" x2="158" y2="98" stroke="#94A3B8" stroke-width="2.2" marker-end="url(#arr-slate)" />
        <text x="164" y="96" font-size="10.5" fill="#64748B" class="mono">pos n</text>

        <line x1="108" y1="112" x2="136" y2="62" stroke="#3A9D96" stroke-width="2.6" marker-end="url(#arr-teal)" />
        <text x="142" y="60" font-size="10.5" font-weight="600" fill="#3A9D96" class="mono">pos m</text>

        <path d="M 140 103 A 33 33 0 0 0 124 83" fill="none" stroke="#3A9D96" stroke-width="1.6" />
        <text x="145" y="86" font-size="10.5" font-weight="600" fill="#3A9D96" class="mono">(m-n)θ</text>

        <line x1="216" y1="20" x2="216" y2="172" stroke="#E2E8F0" stroke-width="1.2" />

        <text x="338" y="22" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1E293B">${l.attnTitle || 'Attention：跨 Token 路由'}</text>
        <rect x="236" y="138" width="56" height="30" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.4" />
        <text x="264" y="157" text-anchor="middle" font-size="11" fill="#64748B" class="mono">for</text>

        <rect x="310" y="138" width="56" height="30" rx="6" fill="#E8F5F4" stroke="#3A9D96" stroke-width="1.6" />
        <text x="338" y="157" text-anchor="middle" font-size="11" font-weight="600" fill="#1E293B" class="mono">item</text>

        <rect x="384" y="138" width="56" height="30" rx="6" fill="#FFFFFF" stroke="#3A9D96" stroke-width="1.6" />
        <text x="412" y="157" text-anchor="middle" font-size="11" font-weight="600" fill="#1E293B" class="mono">add()</text>

        <path d="M 264 138 Q 338 58 412 134" fill="none" stroke="#CBD5E1" stroke-width="1.6" />
        <path d="M 338 138 Q 375 78 412 134" fill="none" stroke="#3A9D96" stroke-width="3.2" marker-end="url(#arr-teal)" />
        <text x="376" y="92" text-anchor="middle" font-size="10.5" font-weight="600" fill="#3A9D96">Q·K → Copy V</text>
      </svg>
    `;
  }

  // 3. S05 MLP Expand + SwiGLU Gate + Project Back
  function mlpSwiglu(labels) {
    const l = labels || {};
    return `
      <svg viewBox="0 0 460 185" aria-label="MLP SwiGLU Sparse Memory">
        <text x="64" y="24" text-anchor="middle" font-size="11" fill="#64748B">Token (d)</text>
        <rect x="48" y="52" width="32" height="92" rx="7" fill="#FFFFFF" stroke="#64748B" stroke-width="1.6" />

        <text x="230" y="22" text-anchor="middle" font-size="11.5" font-weight="600" fill="#5F8AA8">${l.gateTitle || '升維展開 + SwiGLU 門控篩選'}</text>

        <g stroke="#E2E8F0" stroke-width="1.1">
          <line x1="80" y1="75" x2="210" y2="45" />
          <line x1="80" y1="98" x2="210" y2="100" />
          <line x1="80" y1="122" x2="210" y2="155" />
          <line x1="250" y1="45" x2="380" y2="75" />
          <line x1="250" y1="100" x2="380" y2="98" />
          <line x1="250" y1="155" x2="380" y2="122" />
        </g>

        <g stroke="#5F8AA8" stroke-width="2.1">
          <line x1="80" y1="88" x2="210" y2="72" />
          <line x1="80" y1="108" x2="210" y2="128" />
          <line x1="250" y1="72" x2="380" y2="92" />
          <line x1="250" y1="128" x2="380" y2="106" />
        </g>

        <circle cx="230" cy="45" r="9.5" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.4" />
        <circle cx="230" cy="72" r="10" fill="#5F8AA8" />
        <circle cx="230" cy="100" r="9.5" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.4" />
        <circle cx="230" cy="128" r="10" fill="#5F8AA8" />
        <circle cx="230" cy="155" r="9.5" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.4" />

        <text x="396" y="24" text-anchor="middle" font-size="11" fill="#5F8AA8" font-weight="600">Write (d)</text>
        <rect x="380" y="52" width="32" height="92" rx="7" fill="#EEF4F8" stroke="#5F8AA8" stroke-width="1.6" />

        <text x="142" y="174" text-anchor="middle" font-size="10.5" fill="#64748B" class="mono">Key Match</text>
        <text x="318" y="174" text-anchor="middle" font-size="10.5" fill="#5F8AA8" class="mono">Value Writeback</text>
      </svg>
    `;
  }

  // 4. S07-1 Manifold Hypothesis Surface
  function manifoldSurface() {
    return `
      <svg viewBox="0 0 340 185" aria-label="Low-Dimensional Manifold">
        <line x1="42" y1="158" x2="42" y2="22" stroke="#CBD5E1" stroke-width="1.4" />
        <line x1="42" y1="158" x2="305" y2="158" stroke="#CBD5E1" stroke-width="1.4" />
        <line x1="42" y1="158" x2="102" y2="118" stroke="#CBD5E1" stroke-width="1.4" stroke-dasharray="4 3" />
        <path d="M 72 132 C 128 58, 208 142, 278 62 L 302 98 C 232 174, 150 92, 95 152 Z"
              fill="#E8F5F4" stroke="#3A9D96" stroke-width="1.8" />
        <path d="M 106 112 C 152 78, 206 130, 256 84" fill="none" stroke="#7BC4BE" stroke-width="1.2" stroke-dasharray="3 3" />
        <circle cx="132" cy="112" r="4.2" fill="#3A9D96" />
        <circle cx="188" cy="106" r="4.2" fill="#3A9D96" />
        <circle cx="244" cy="92" r="4.2" fill="#3A9D96" />
      </svg>
    `;
  }

  // 5. S07-2 Linear Representation Hypothesis
  function linearDirection() {
    return `
      <svg viewBox="0 0 340 185" aria-label="Linear Concept Direction">
        ${SHARED_DEFS}
        <rect x="28" y="24" width="284" height="138" rx="12" fill="#F8FAFB" stroke="#E2E8F0" stroke-width="1.3" />
        <circle cx="88" cy="126" r="5" fill="#64748B" />
        <text x="88" y="146" text-anchor="middle" font-size="11" fill="#64748B" class="mono">for-loop</text>

        <circle cx="236" cy="58" r="5.5" fill="#3A9D96" />
        <text x="236" y="44" text-anchor="middle" font-size="11" font-weight="600" fill="#3A9D96" class="mono">stream()</text>

        <line x1="96" y1="122" x2="226" y2="63" stroke="#3A9D96" stroke-width="2.8" marker-end="url(#arr-teal)" />
        <text x="172" y="108" font-size="11.5" font-weight="600" fill="#1E293B" class="mono">+ Δv (Functional)</text>
      </svg>
    `;
  }

  // 6. S07-3 Superposition Pentagon in 2D
  function superpositionPentagon() {
    return `
      <svg viewBox="0 0 340 185" aria-label="Superposition 5 features in 2D">
        ${SHARED_DEFS}
        <line x1="55" y1="96" x2="285" y2="96" stroke="#CBD5E1" stroke-width="1.3" />
        <line x1="170" y1="16" x2="170" y2="174" stroke="#CBD5E1" stroke-width="1.3" />
        <circle cx="170" cy="96" r="64" fill="none" stroke="#E2E8F0" stroke-width="1.3" stroke-dasharray="4 3" />

        <line x1="170" y1="96" x2="170" y2="34" stroke="#3A9D96" stroke-width="2.5" marker-end="url(#arr-teal)" />
        <line x1="170" y1="96" x2="229" y2="77" stroke="#3A9D96" stroke-width="2.5" marker-end="url(#arr-teal)" />
        <line x1="170" y1="96" x2="206" y2="147" stroke="#3A9D96" stroke-width="2.5" marker-end="url(#arr-teal)" />
        <line x1="170" y1="96" x2="134" y2="147" stroke="#3A9D96" stroke-width="2.5" marker-end="url(#arr-teal)" />
        <line x1="170" y1="96" x2="111" y2="77" stroke="#3A9D96" stroke-width="2.5" marker-end="url(#arr-teal)" />

        <text x="182" y="34" font-size="10.5" font-weight="600" fill="#3A9D96" class="mono">f₁</text>
        <text x="238" y="79" font-size="10.5" font-weight="600" fill="#3A9D96" class="mono">f₂</text>
        <text x="214" y="158" font-size="10.5" font-weight="600" fill="#3A9D96" class="mono">f₃</text>
        <text x="120" y="158" font-size="10.5" font-weight="600" fill="#3A9D96" class="mono">f₄</text>
        <text x="95" y="79" font-size="10.5" font-weight="600" fill="#3A9D96" class="mono">f₅</text>
        <circle cx="170" cy="96" r="3.5" fill="#1E293B" />
      </svg>
    `;
  }

  // 7. S10 NEW: Cross-Lingual 1-NN Inner-Product Ranking Diagram
  function nearestNeighbor1NN(labels) {
    const l = labels || {};
    return `
      <svg viewBox="0 0 580 340" aria-label="1-NN Cross-Lingual Dot-Product Retrieval">
        ${SHARED_DEFS}
        <!-- Left Panel: Unit Circle Cosine / Dot-Product Geometry -->
        <text x="132" y="24" text-anchor="middle" font-size="12" font-weight="600" fill="#1E293B">${l.leftTitle || '1. 中心化單位球面：算夾角內積'}</text>

        <circle cx="132" cy="172" r="102" fill="#F8FAFB" stroke="#CBD5E1" stroke-width="1.4" stroke-dasharray="4 4" />
        <line x1="20" y1="172" x2="244" y2="172" stroke="#E2E8F0" stroke-width="1.2" />
        <line x1="132" y1="60" x2="132" y2="284" stroke="#E2E8F0" stroke-width="1.2" />

        <!-- Distractor Java Vectors -->
        <line x1="132" y1="172" x2="206" y2="112" stroke="#CBD5E1" stroke-width="1.8" marker-end="url(#arr-slate)" />
        <text x="212" y="110" font-size="10" fill="#64748B" class="mono">java[8]</text>

        <line x1="132" y1="172" x2="225" y2="152" stroke="#CBD5E1" stroke-width="1.8" marker-end="url(#arr-slate)" />
        <text x="229" y="150" font-size="10" fill="#64748B" class="mono">java[2]</text>

        <line x1="132" y1="172" x2="188" y2="252" stroke="#CBD5E1" stroke-width="1.6" marker-end="url(#arr-slate)" />
        <text x="193" y="262" font-size="10" fill="#94A3B8" class="mono">java[0]</text>

        <line x1="132" y1="172" x2="54" y2="236" stroke="#CBD5E1" stroke-width="1.6" marker-end="url(#arr-slate)" />
        <text x="40" y="250" font-size="10" fill="#94A3B8" class="mono">java[11]</text>

        <!-- Query Python Vector py[3] -->
        <line x1="132" y1="172" x2="146" y2="73" stroke="#5F8AA8" stroke-width="3.2" marker-end="url(#arr-blue)" />
        <rect x="70" y="42" width="112" height="22" rx="5" fill="#EEF4F8" stroke="#5F8AA8" stroke-width="1.2" />
        <text x="126" y="57" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1E293B" class="mono">Query: py[3] (LRU)</text>

        <!-- Matching Java Vector java[3] (Smallest Angle!) -->
        <line x1="132" y1="172" x2="174" y2="80" stroke="#3A9D96" stroke-width="3.2" marker-end="url(#arr-teal)" />
        <text x="182" y="79" font-size="10.5" font-weight="700" fill="#3A9D96" class="mono">java[3] (LRU)</text>

        <!-- Small Angle Highlight Arc -->
        <path d="M 139 122 A 50 50 0 0 1 153 126" fill="none" stroke="#3A9D96" stroke-width="2.2" />
        <text x="162" y="120" font-size="10" font-weight="600" fill="#3A9D96" class="mono">max dot!</text>

        <circle cx="132" cy="172" r="4" fill="#1E293B" />
        <text x="124" y="188" text-anchor="end" font-size="10" fill="#64748B" class="mono">μ_layer</text>

        <!-- Divider -->
        <line x1="268" y1="22" x2="268" y2="292" stroke="#E2E8F0" stroke-width="1.4" />

        <!-- Right Panel: 12-Candidate Ranked Leaderboard -->
        <text x="424" y="24" text-anchor="middle" font-size="12" font-weight="600" fill="#1E293B">${l.rightTitle || '2. 對全部 12 題 Java 排序對答案'}</text>

        <!-- Rank 1 (HIT!) -->
        <rect x="284" y="46" width="280" height="36" rx="7" fill="#E8F5F4" stroke="#3A9D96" stroke-width="1.8" />
        <text x="296" y="68" font-size="11" font-weight="700" fill="#3A9D96" class="mono">#1</text>
        <text x="322" y="68" font-size="11" font-weight="600" fill="#1E293B" class="mono">java[3] lru_cache</text>
        <rect x="448" y="57" width="54" height="12" rx="3" fill="#3A9D96" />
        <text x="510" y="68" font-size="10.5" font-weight="700" fill="#3A9D96" class="mono">+0.84 ✓</text>

        <!-- Rank 2 -->
        <rect x="284" y="90" width="256" height="30" rx="6" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.2" />
        <text x="296" y="109" font-size="10.5" fill="#64748B" class="mono">#2</text>
        <text x="322" y="109" font-size="10.5" fill="#64748B" class="mono">java[8] dijkstra</text>
        <rect x="448" y="99" width="24" height="10" rx="3" fill="#94A3B8" />
        <text x="480" y="109" font-size="10" fill="#64748B" class="mono">+0.31</text>

        <!-- Rank 3 -->
        <rect x="284" y="126" width="256" height="30" rx="6" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.2" />
        <text x="296" y="145" font-size="10.5" fill="#64748B" class="mono">#3</text>
        <text x="322" y="145" font-size="10.5" fill="#64748B" class="mono">java[2] interval</text>
        <rect x="448" y="135" width="15" height="10" rx="3" fill="#CBD5E1" />
        <text x="471" y="145" font-size="10" fill="#64748B" class="mono">+0.19</text>

        <!-- Top-3 Bracket Indicator -->
        <path d="M 568 48 L 574 48 L 574 154 L 568 154" fill="none" stroke="#5F8AA8" stroke-width="1.6" />
        <text x="572" y="170" text-anchor="end" font-size="9.8" font-weight="600" fill="#5F8AA8" class="mono">${l.top3Zone || 'Top-3 命中區 (瞎猜 25%)'}</text>

        <!-- Dots -->
        <text x="412" y="188" text-anchor="middle" font-size="13" fill="#94A3B8" class="mono">${l.moreRanks || '⋮  （其餘題目 #4 – #11）'}</text>

        <!-- Rank 12 -->
        <rect x="284" y="204" width="256" height="30" rx="6" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.2" />
        <text x="293" y="223" font-size="10.5" fill="#94A3B8" class="mono">#12</text>
        <text x="322" y="223" font-size="10.5" fill="#94A3B8" class="mono">java[11] trie_tree</text>
        <text x="480" y="223" font-size="10" fill="#94A3B8" class="mono">-0.52</text>

        <!-- Bottom Summary Strip -->
        <rect x="24" y="298" width="536" height="32" rx="7" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.1" />
        <text x="292" y="318" text-anchor="middle" font-size="11" font-weight="500" fill="#1E293B">
          ${l.bottomNote || '零訓練參數（Zero-shot）｜Py→Java 考 12 題 + Java→Py 考 12 題 = 雙向 24 次｜瞎猜 Top-1 永遠 = 1/12 (8.3%)'}
        </text>
      </svg>
    `;
  }

  // 8. S11 H1 Cross-Model Debiased Top-1 Spectrum
  function h1ModelBars(labels) {
    const l = labels || {};
    const rows = [
      { tier: 'T1', name: 'Mistral-24B-Base',     val: 100.0, color: '#3A9D96', note: '預訓練即滿分' },
      { tier: 'T1', name: 'Mistral-24B-Instruct', val: 100.0, color: '#3A9D96', note: '100%' },
      { tier: 'T1', name: 'Qwen2.5-Coder-14B',    val: 91.7,  color: '#3A9D96', note: 'Top-3 100%' },
      { tier: 'T2', name: 'Qwen3-4B-Instruct',    val: 91.7,  color: '#5F8AA8', note: '4B 越級黑馬' },
      { tier: 'T3', name: 'gemma-3-12b-it',       val: 79.2,  color: '#64748B', note: '原版底座' },
      { tier: 'T2', name: 'Llama-3.1-8B-Inst',    val: 70.8,  color: '#5F8AA8', note: 'v2 中心化平反' },
      { tier: 'T4', name: 'Gemma-3-TAIDE-12b',    val: 29.2,  color: '#C24152', note: '繁中微調漂移 ↓' }
    ];

    const x0 = 166;
    const maxW = 228;
    const chanceX = x0 + (8.33 / 100) * maxW;

    let barsSvg = '';
    rows.forEach((r, idx) => {
      const y = 42 + idx * 36;
      const w = (r.val / 100) * maxW;
      barsSvg += `
        <text x="12" y="${y + 15}" font-size="10" font-weight="700" fill="${r.color}" class="mono">${r.tier}</text>
        <text x="36" y="${y + 15}" font-size="11" font-weight="500" fill="#1E293B" class="mono">${r.name}</text>
        <rect x="${x0}" y="${y + 2}" width="${maxW}" height="18" rx="4" fill="#F1F5F9" />
        <rect x="${x0}" y="${y + 2}" width="${w.toFixed(1)}" height="18" rx="4" fill="${r.color}" opacity="0.9" />
        <text x="${x0 + w + 7}" y="${y + 15}" font-size="10.8" font-weight="700" fill="${r.color}" class="mono">${r.val.toFixed(1)}%</text>
      `;
    });

    return `
      <svg viewBox="0 0 475 312" aria-label="7 Models Debiased Top-1 Accuracy">
        <text x="12" y="22" font-size="11.5" font-weight="600" fill="#1E293B">${l.chartTitle || '去識別化（Debiased）跨語言 Top-1 檢索峰值'}</text>
        ${barsSvg}
        <line x1="${chanceX.toFixed(1)}" y1="34" x2="${chanceX.toFixed(1)}" y2="290" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="4 3" />
        <text x="${(chanceX + 4).toFixed(1)}" y="304" font-size="9.8" fill="#64748B" class="mono">Chance 8.3% (1/12)</text>
      </svg>
    `;
  }

  // 9. S12 12 Classic Algorithms Convergence Difficulty Ranking
  function topicDifficultyBars(labels) {
    const l = labels || {};
    const items = [
      { rank: '#1',  name: 'json_ast_tokenizer',    val: 56.7, p2j: '51%', j2p: '62%', color: '#3A9D96' },
      { rank: '#2',  name: 'merkle_tree_verifier',  val: 49.0, p2j: '75%', j2p: '23%', color: '#3A9D96' },
      { rank: '#3',  name: 'interval_merger',       val: 47.1, p2j: '57%', j2p: '38%', color: '#3A9D96' },
      { rank: '#4',  name: 'lru_cache',             val: 42.5, p2j: '36%', j2p: '49%', color: '#5F8AA8' },
      { rank: '#8',  name: 'dijkstra_shortest_path',val: 32.9, p2j: '43%', j2p: '23%', color: '#64748B' },
      { rank: '#11', name: 'topological_sort_kahn', val: 21.1, p2j: '26%', j2p: '16%', color: '#94A3B8' },
      { rank: '#12', name: 'trie_prefix_tree',      val: 6.0,  p2j: '6.2%',j2p: '5.8%',color: '#C24152' }
    ];

    const x0 = 188;
    const maxW = 205;
    let rows = '';
    items.forEach((it, idx) => {
      const y = 40 + idx * 36;
      const w = (it.val / 65) * maxW;
      const isBoss = it.rank === '#12';
      rows += `
        ${isBoss ? `<rect x="6" y="${y - 3}" width="462" height="28" rx="6" fill="#FDF2F4" stroke="#F2C6CD" stroke-width="1" />` : ''}
        <text x="14" y="${y + 15}" font-size="10.2" font-weight="600" fill="${it.color}" class="mono">${it.rank}</text>
        <text x="44" y="${y + 15}" font-size="10.8" font-weight="${isBoss ? '700' : '500'}" fill="${isBoss ? '#C24152' : '#1E293B'}" class="mono">${it.name}</text>
        <rect x="${x0}" y="${y + 3}" width="${maxW}" height="15" rx="4" fill="#F1F5F9" />
        <rect x="${x0}" y="${y + 3}" width="${w.toFixed(1)}" height="15" rx="4" fill="${it.color}" />
        <text x="${x0 + w + 7}" y="${y + 15}" font-size="10.5" font-weight="700" fill="${it.color}" class="mono">${it.val.toFixed(1)}%</text>
      `;
    });

    return `
      <svg viewBox="0 0 475 304" aria-label="Algorithm Convergence Ranking">
        <text x="12" y="22" font-size="11.5" font-weight="600" fill="#1E293B">${l.chartTitle || '12 道演算法跨層平均雙向命中率（7,008 筆紀錄）'}</text>
        ${rows}
      </svg>
    `;
  }

  // 10. S16 Granularity Lower Bound & Superposition Interference
  function granularitySpectrum(labels) {
    const l = labels || {};
    return `
      <svg viewBox="0 0 460 270" aria-label="Intervention Granularity Floor">
        ${SHARED_DEFS}
        <!-- Top Half: Wideband Global Trait -->
        <rect x="18" y="18" width="424" height="106" rx="10" fill="#E8F5F4" stroke="#7BC4BE" stroke-width="1.4" />
        <text x="34" y="42" font-size="12" font-weight="700" fill="#1E293B">${l.wideTitle || '寬頻全域特徵（語氣 / 拒答 / 程式範式）'}</text>
        <text x="34" y="62" font-size="10.5" fill="#64748B">${l.wideDesc || '跨越多層與大量特徵子空間，微幅正交雜訊不影響大方向'}</text>
        <line x1="42" y1="94" x2="365" y2="94" stroke="#3A9D96" stroke-width="4" marker-end="url(#arr-teal)" />
        <text x="380" y="98" font-size="11" font-weight="700" fill="#3A9D96" class="mono">Clean Steer</text>

        <!-- Bottom Half: Surgical Single Concept in Superposition -->
        <rect x="18" y="142" width="424" height="112" rx="10" fill="#FDF2F4" stroke="#F2C6CD" stroke-width="1.4" />
        <text x="34" y="166" font-size="12" font-weight="700" fill="#1E293B">${l.narrowTitle || '窄頻單一知識 / 局部概念（外科手術式修改）'}</text>
        <text x="34" y="186" font-size="10.5" fill="#64748B">${l.narrowDesc || '疊加態下鄰近概念非零耦合（cos θ ≠ 0），推單一向量必牽動鄰居'}</text>

        <circle cx="90" cy="226" r="4" fill="#1E293B" />
        <!-- Target vector -->
        <line x1="90" y1="226" x2="215" y2="206" stroke="#3A9D96" stroke-width="2.6" marker-end="url(#arr-teal)" />
        <text x="222" y="208" font-size="10" font-weight="600" fill="#3A9D96" class="mono">${l.targetVec || '目標概念 f₁'}</text>
        <!-- Coupled neighbors -->
        <line x1="90" y1="226" x2="204" y2="232" stroke="#C24152" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#arr-danger)" />
        <text x="212" y="236" font-size="10" font-weight="600" fill="#C24152" class="mono">${l.coupledVec || '耦合副作用 f₂, f₃'}</text>
      </svg>
    `;
  }

  window.SvgDiagrams = {
    busReadWrite,
    ropeAttn,
    mlpSwiglu,
    manifoldSurface,
    linearDirection,
    superpositionPentagon,
    nearestNeighbor1NN,
    h1ModelBars,
    topicDifficultyBars,
    granularitySpectrum
  };
})();
