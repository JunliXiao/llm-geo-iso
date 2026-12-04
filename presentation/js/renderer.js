(function () {
  'use strict';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function formatCorpusSource(rawCode, isDebiased) {
    const lines = String(rawCode || '').split('\n');
    return lines
      .map((line, i) => {
        let html = escapeHtml(line);
        if (isDebiased) {
          html = html.replace(/\b(Struct_\d+|fn_\d+|var_\d+)\b/g, '<span class="tok-anon">$1</span>');
        }
        if (html.includes('[END_LOGIC_BLOCK]')) {
          html = `<span class="tok-anchor">${html}</span>`;
        }
        const num = String(i + 1).padStart(3, ' ');
        return `<span class="ln-num">${num}</span>${html}`;
      })
      .join('\n');
  }

  function renderCorpusInner(copy, state) {
    const list = window.DECK_CORPUS_H1 || [];
    if (!list.length) return '';
    const idx = ((state.corpusIdx || 0) % list.length + list.length) % list.length;
    const mode = state.corpusMode === 'debiased' ? 'debiased' : 'parallel';
    const isDeb = mode === 'debiased';
    const entry = list[idx];
    const pair = entry[mode] || { py: '', java: '' };

    const pyLines = pair.py.split('\n').length;
    const javaLines = pair.java.split('\n').length;
    const idxStr = `${String(idx + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')} · ${entry.id}`;

    return `
      <div class="corpus-top-row">
        <div>
          <div class="eyebrow">${copy.eyebrow || ''}</div>
          <h2>${copy.title || ''}</h2>
        </div>
        <div class="corpus-controls">
          <div class="tab-group" role="tablist">
            <button type="button" class="tab-btn ${!isDeb ? 'active' : ''}" data-corpus-mode="parallel">${copy.modeParallel || 'Parallel'}</button>
            <button type="button" class="tab-btn ${isDeb ? 'active' : ''}" data-corpus-mode="debiased">${copy.modeDebiased || 'Debiased'}</button>
          </div>
          <div class="corpus-stepper">
            <button type="button" class="stepper-btn" data-corpus-step="-1" aria-label="Previous Algorithm">▲</button>
            <span class="stepper-topic">${escapeHtml(idxStr)}</span>
            <button type="button" class="stepper-btn" data-corpus-step="1" aria-label="Next Algorithm">▼</button>
          </div>
        </div>
      </div>
      <div class="corpus-grid">
        <div class="corpus-pane ${isDeb ? 'debiased-active' : ''}">
          <div class="corpus-pane-header">
            <span><span class="corpus-lang-tag">${copy.pyTitle || 'Python 3.13'}</span> · ${escapeHtml(entry.id)}.py</span>
            <span class="status-pill ${isDeb ? 'pass' : ''}">${pyLines} ${copy.linesUnit || 'lines'}</span>
          </div>
          <pre class="corpus-code" data-corpus-pane="py">${formatCorpusSource(pair.py, isDeb)}</pre>
        </div>
        <div class="corpus-pane ${isDeb ? 'debiased-active' : ''}">
          <div class="corpus-pane-header">
            <span><span class="corpus-lang-tag">${copy.javaTitle || 'Java 8'}</span> · ${escapeHtml(entry.id)}.java</span>
            <span class="status-pill ${isDeb ? 'pass' : ''}">${javaLines} ${copy.linesUnit || 'lines'}</span>
          </div>
          <pre class="corpus-code" data-corpus-pane="java">${formatCorpusSource(pair.java, isDeb)}</pre>
        </div>
      </div>
    `;
  }

  function formatH2Source(rawCode, isPositive) {
    const lines = String(rawCode || '').split('\n');
    return lines
      .map((line, i) => {
        let html = escapeHtml(line);
        if (isPositive) {
          html = html.replace(/\b(map|filter|reduce|lambda)\b/g, '<span class="tok-anon">$1</span>');
        }
        const num = String(i + 1).padStart(2, ' ');
        return `<span class="ln-num">${num}</span>${html}`;
      })
      .join('\n');
  }

  function renderH2CorpusInner(copy, state) {
    const list = window.DECK_CORPUS_H2 || [];
    if (!list.length) return '';
    const idx = ((state.h2CorpusIdx || 0) % list.length + list.length) % list.length;
    const entry = list[idx];
    const negLines = entry.neg.split('\n').length;
    const posLines = entry.pos.split('\n').length;
    const idxStr = `${String(idx + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')} · ${entry.id}`;

    return `
      <div class="corpus-top-row">
        <div>
          <div class="eyebrow">${copy.eyebrow || ''}</div>
          <h2>${copy.title || ''}</h2>
        </div>
        <div class="corpus-controls">
          <div class="corpus-stepper">
            <button type="button" class="stepper-btn" data-h2-corpus-step="-1" aria-label="Previous Sample">▲</button>
            <span class="stepper-topic">${escapeHtml(idxStr)}</span>
            <button type="button" class="stepper-btn" data-h2-corpus-step="1" aria-label="Next Sample">▼</button>
          </div>
        </div>
      </div>
      <div class="corpus-grid">
        <div class="corpus-pane">
          <div class="corpus-pane-header">
            <span><span class="corpus-lang-tag">${copy.negTitle || 'Negative'}</span> · ${escapeHtml(entry.id)}.py</span>
            <span class="status-pill">${negLines} ${copy.linesUnit || 'lines'}</span>
          </div>
          <pre class="corpus-code compact-h2">${formatH2Source(entry.neg, false)}</pre>
        </div>
        <div class="corpus-pane debiased-active">
          <div class="corpus-pane-header">
            <span><span class="corpus-lang-tag">${copy.posTitle || 'Positive'}</span> · ${escapeHtml(entry.id)}.py</span>
            <span class="status-pill pass">${posLines} ${copy.linesUnit || 'lines'}</span>
          </div>
          <pre class="corpus-code compact-h2">${formatH2Source(entry.pos, true)}</pre>
        </div>
      </div>
      ${copy.callout ? `<div class="callout-strip">${copy.callout}</div>` : ''}
    `;
  }

  function renderCodeLines(lines) {
    return lines
      .map((ln) => {
        const text = escapeHtml(ln.text);
        if (ln.type === 'add') return `<span class="hl-add">${text}</span>`;
        if (ln.type === 'err') return `<span class="hl-err">${text}</span>`;
        if (ln.type === 'muted') return `<span class="hl-muted">${text}</span>`;
        return text;
      })
      .join('\n');
  }

  function buildSlideInner(slide, copy, samples, state, hudCopy) {
    const D = window.SvgDiagrams;
    const zoomDiagramLabel = (hudCopy && hudCopy.zoomDiagram) || '放大檢視 ⤢';

    switch (slide.layout) {
      // -------------------------------------------------------
      // 1. Cover & Closing (Zero exposed key hints)
      // -------------------------------------------------------
      case 'cover':
      case 'closing': {
        return `
          <div class="cover-top">
            <img src="assets/residual.svg" alt="Residual Stream Emblem" class="brand-mark" />
            <span class="mono" style="font-size:0.82rem;color:var(--muted);">${copy.badge || ''}</span>
          </div>
          <div class="cover-card">
            <div class="eyebrow">${copy.eyebrow}</div>
            <h1>${copy.title}</h1>
            ${copy.subtitle ? `<p class="lead">${copy.subtitle}</p>` : ''}
          </div>
        `;
      }

      // -------------------------------------------------------
      // 2. Side Modal Card (Stage Canvas visible on Left)
      // -------------------------------------------------------
      case 'side-modal': {
        const diagramHtml = slide.diagram && D[slide.diagram]
          ? `<div class="mini-diagram">
               <div class="mini-diagram-bar">
                 <button type="button" class="zoom-hint-btn" data-open-svg-slide="${slide.id}">${escapeHtml(zoomDiagramLabel)}</button>
               </div>
               <div class="mini-diagram-canvas" data-open-svg-slide="${slide.id}">
                 ${D[slide.diagram](copy.diagramLabels)}
               </div>
               ${copy.diagramCaption ? `<div class="mini-caption">${copy.diagramCaption}</div>` : ''}
             </div>`
          : '';
        const bulletsHtml = (copy.bullets || [])
          .map((b) => `<li>${b}</li>`)
          .join('');
        return `
          <aside class="side-modal">
            <div class="eyebrow">${copy.eyebrow}</div>
            <h2>${copy.title}</h2>
            <ul class="clean-list">${bulletsHtml}</ul>
            ${diagramHtml}
            ${copy.callout ? `<div class="callout-strip">${copy.callout}</div>` : ''}
          </aside>
        `;
      }

      // -------------------------------------------------------
      // 3. Center Focus / Transition / Safety Valve
      // -------------------------------------------------------
      case 'center-card': {
        const panelsHtml = (copy.panels || []).length
          ? `<div class="focus-grid-2">
               ${copy.panels
                 .map(
                   (p, idx) => `
                 <div class="sub-panel step-item" data-step="${idx + 1}">
                   <div class="card-tag ${idx === 1 ? 'secondary' : ''}">${p.tag}</div>
                   <h3>${p.title}</h3>
                   <p>${p.body}</p>
                 </div>`
                 )
                 .join('')}
             </div>`
          : '';
        return `
          <div class="focus-card">
            <div class="eyebrow">${copy.eyebrow}</div>
            <h2>${copy.title}</h2>
            ${copy.lead ? `<p class="lead">${copy.lead}</p>` : ''}
            ${panelsHtml}
            ${copy.callout ? `<div class="callout-strip">${copy.callout}</div>` : ''}
          </div>
        `;
      }

      // -------------------------------------------------------
      // 4. Three-Column Theory Bridge (S07)
      // -------------------------------------------------------
      case 'theory-grid': {
        const diagKeys = ['manifoldSurface', 'linearDirection', 'superpositionPentagon'];
        const cardsHtml = (copy.cards || [])
          .map(
            (c, idx) => `
            <div class="card step-item" data-step="${idx + 1}">
              <div class="card-tag">${c.num} · ${c.en}</div>
              <h3>${c.title}</h3>
              <p>${c.body}</p>
              <div class="card-svg-wrap">${D[diagKeys[idx]] ? D[diagKeys[idx]]() : ''}</div>
            </div>`
          )
          .join('');
        return `
          <div class="slide-header">
            <div class="eyebrow">${copy.eyebrow}</div>
            <h2>${copy.title}</h2>
            ${copy.lead ? `<p class="lead">${copy.lead}</p>` : ''}
          </div>
          <div class="grid-3">${cardsHtml}</div>
          ${copy.footnote ? `<div class="callout-strip">${copy.footnote}</div>` : ''}
        `;
      }

      // -------------------------------------------------------
      // 5. Two-Column Split Cards (S08 Experiment Design)
      // -------------------------------------------------------
      case 'split-cards': {
        const cardsHtml = (copy.cards || [])
          .map(
            (c, idx) => `
            <div class="card step-item" data-step="${idx + 1}">
              <div class="card-tag ${idx === 1 ? 'secondary' : ''}">${c.tag}</div>
              <h3>${c.title}</h3>
              <ul class="clean-list">
                ${(c.items || []).map((it) => `<li>${it}</li>`).join('')}
              </ul>
            </div>`
          )
          .join('');
        return `
          <div class="slide-header">
            <div class="eyebrow">${copy.eyebrow}</div>
            <h2>${copy.title}</h2>
            ${copy.lead ? `<p class="lead">${copy.lead}</p>` : ''}
          </div>
          <div class="grid-2">${cardsHtml}</div>
          ${copy.callout ? `<div class="callout-strip">${copy.callout}</div>` : ''}
        `;
      }

      // -------------------------------------------------------
      // 6. Engineering Debug Cards (S09 v1 -> v2)
      // -------------------------------------------------------
      case 'debug-cards': {
        const cardsHtml = (copy.bugs || [])
          .map(
            (b, idx) => `
            <div class="card step-item" data-step="${idx + 1}">
              <div class="card-tag warn">${b.tag}</div>
              <h3>${b.title}</h3>
              <div class="debug-flow">
                <div class="debug-step symptom"><span class="debug-label" style="color:var(--warn);">${b.symptomLabel}</span>${b.symptom}</div>
                <div class="debug-step fix"><span class="debug-label" style="color:var(--secondary);">${b.fixLabel}</span>${b.fix}</div>
                <div class="debug-step outcome"><span class="debug-label" style="color:var(--accent);">${b.outcomeLabel}</span>${b.outcome}</div>
              </div>
            </div>`
          )
          .join('');
        return `
          <div class="slide-header">
            <div class="eyebrow">${copy.eyebrow}</div>
            <h2>${copy.title}</h2>
            ${copy.lead ? `<p class="lead">${copy.lead}</p>` : ''}
          </div>
          <div class="grid-2">${cardsHtml}</div>
        `;
      }

      // -------------------------------------------------------
      // 7. Split Diagram + Explanation (S10 1-NN, S12 Topics, S16 Limits)
      // -------------------------------------------------------
      case 'diagram-split': {
        const svgHtml = slide.diagram && D[slide.diagram]
          ? D[slide.diagram](copy.diagramLabels)
          : '';
        const bulletsHtml = (copy.bullets || [])
          .map((b, idx) => `<li class="step-item" data-step="${idx + 1}">${b}</li>`)
          .join('');
        const textCol = `
          <div>
            <div class="eyebrow">${copy.eyebrow}</div>
            <h2>${copy.title}</h2>
            ${copy.lead ? `<p class="lead" style="margin-bottom:0.65rem;">${copy.lead}</p>` : ''}
            <ul class="clean-list">${bulletsHtml}</ul>
            ${copy.callout ? `<div class="callout-strip">${copy.callout}</div>` : ''}
          </div>
        `;
        const diagCol = `
          <div class="visual-panel">
            ${svgHtml}
            ${copy.caption ? `<div class="mini-caption">${copy.caption}</div>` : ''}
          </div>
        `;
        return `<div class="split-asym">${slide.diagramLeft ? diagCol + textCol : textCol + diagCol}</div>`;
      }

      // -------------------------------------------------------
      // 8. H1 Spectrum + Dual Real Chart Toggle (S11)
      // -------------------------------------------------------
      case 'h1-dual-chart': {
        const activeTab = state.h1Tab || 'pca';
        const imgSrc = activeTab === 'pca'
          ? 'assets/mistral_pca3d_debiased_L39.png'
          : 'assets/mistral_alignment_curves.png';
        const imgCaption = activeTab === 'pca'
          ? copy.pcaCaption
          : copy.curvesCaption;

        const takeawaysHtml = (copy.takeaways || [])
          .map((t) => `<li>${t}</li>`)
          .join('');

        return `
          <div class="slide-header">
            <div class="eyebrow">${copy.eyebrow}</div>
            <h2>${copy.title}</h2>
          </div>
          <div class="split-asym">
            <div style="display:flex;flex-direction:column;gap:0.85rem;">
              <div class="visual-panel" style="padding:0.9rem 1.1rem;">
                ${D.h1ModelBars()}
              </div>
              <ul class="clean-list" style="gap:0.45rem;">${takeawaysHtml}</ul>
            </div>

            <div class="visual-panel">
              <div class="tab-bar">
                <div class="tab-group" role="tablist">
                  <button type="button" class="tab-btn ${activeTab === 'pca' ? 'active' : ''}" data-h1-tab="pca">${copy.tabPca}</button>
                  <button type="button" class="tab-btn ${activeTab === 'curves' ? 'active' : ''}" data-h1-tab="curves">${copy.tabCurves}</button>
                </div>
                <button type="button" class="zoom-hint-btn" data-open-lightbox="${imgSrc}" data-lightbox-caption="${escapeHtml(imgCaption)}">${copy.zoomBtn}</button>
              </div>
              <div class="chart-img-box" data-open-lightbox="${imgSrc}" data-lightbox-caption="${escapeHtml(imgCaption)}">
                <img src="${imgSrc}" alt="${escapeHtml(imgCaption)}" />
              </div>
              <div class="mini-caption">${imgCaption}</div>
            </div>
          </div>
        `;
      }

      // -------------------------------------------------------
      // 9. H2 Real Code Diff + KPIs (S13)
      // -------------------------------------------------------
      case 'code-diff': {
        const diff = samples.mistralFilterEvenSquares;
        const kpisHtml = (copy.kpis || [])
          .map(
            (k, idx) => `
            <div class="kpi-pill ${idx === 2 ? 'secondary' : ''}">
              <span class="kpi-val">${k.val}</span>
              <span class="kpi-desc">${k.desc}</span>
            </div>`
          )
          .join('');

        return `
          <div class="slide-header">
            <div class="eyebrow">${copy.eyebrow}</div>
            <h2>${copy.title}</h2>
          </div>
          <div class="kpi-row">${kpisHtml}</div>
          <div class="grid-2">
            <div class="code-card">
              <div class="code-header">
                <span>${copy.leftHeader}</span>
                <span class="status-pill">${copy.leftBadge}</span>
              </div>
              <pre class="code-block">${renderCodeLines(diff.baseline)}</pre>
            </div>
            <div class="code-card steered">
              <div class="code-header">
                <span>${copy.rightHeader}</span>
                <span class="status-pill pass">${copy.rightBadge}</span>
              </div>
              <pre class="code-block">${renderCodeLines(diff.steered)}</pre>
            </div>
          </div>
          ${copy.callout ? `<div class="callout-strip">${copy.callout}</div>` : ''}
        `;
      }

      // -------------------------------------------------------
      // 10. Failure Modes Pair (S14)
      // -------------------------------------------------------
      case 'failure-pair': {
        const f1 = samples.gemmaSyntaxLeak;
        const f2 = samples.conceptSaturation;
        return `
          <div class="slide-header">
            <div class="eyebrow">${copy.eyebrow}</div>
            <h2>${copy.title}</h2>
            ${copy.lead ? `<p class="lead">${copy.lead}</p>` : ''}
          </div>
          <div class="grid-2">
            <div class="code-card failure step-item" data-step="1">
              <div class="code-header">
                <span>${copy.leftHeader}</span>
                <span class="status-pill fail">${copy.leftBadge}</span>
              </div>
              <pre class="code-block">${renderCodeLines(f1)}</pre>
              <div style="padding:0.75rem 1rem;border-top:1px solid var(--border);">
                <p style="font-size:0.86rem;">${copy.leftExplain}</p>
              </div>
            </div>

            <div class="code-card failure step-item" data-step="2">
              <div class="code-header">
                <span>${copy.rightHeader}</span>
                <span class="status-pill fail">${copy.rightBadge}</span>
              </div>
              <pre class="code-block">${renderCodeLines(f2)}</pre>
              <div style="padding:0.75rem 1rem;border-top:1px solid var(--border);">
                <p style="font-size:0.86rem;">${copy.rightExplain}</p>
              </div>
            </div>
          </div>
        `;
      }

      // -------------------------------------------------------
      // 11. Ch.3 Annotated 3D Surgical Map (S15)
      // -------------------------------------------------------
      case 'annotated': {
        const pins = copy.pins || [];
        const pinClasses = ['', 'secondary', 'muted-pin'];
        const pinIds = ['probing', 'steering', 'sae'];

        const cardsHtml = pins
          .map(
            (p, idx) => `
            <div class="pin-card ${pinClasses[idx]} step-item" data-step="${idx + 1}" data-pin-target="${pinIds[idx]}">
              <div class="card-tag ${idx === 1 ? 'secondary' : ''}">${p.tag}</div>
              <h3>${p.title}</h3>
              <p>${p.body}</p>
            </div>`
          )
          .join('');

        return `
          <div class="annotated-top">
            <div class="eyebrow">${copy.eyebrow}</div>
            <h2>${copy.title}</h2>
            ${copy.lead ? `<p>${copy.lead}</p>` : ''}
          </div>
          <div class="annotation-cards-row">${cardsHtml}</div>
        `;
      }

      // -------------------------------------------------------
      // 12. Interactive Parallel / Debiased Corpus Viewer (S08b)
      // -------------------------------------------------------
      case 'corpus-viewer': {
        return renderCorpusInner(copy, state);
      }

      // -------------------------------------------------------
      // 13. Interactive H2 Python Contrastive Corpus Viewer (S13a)
      // -------------------------------------------------------
      case 'h2-corpus-viewer': {
        return renderH2CorpusInner(copy, state);
      }

      default:
        return `<div class="slide-header"><h2>${copy.title || slide.id}</h2></div>`;
    }
  }

  function renderDeck(container, slides, dict, samples, state) {
    container.innerHTML = slides
      .map((s, idx) => {
        const copy = (dict.slides && dict.slides[s.id]) || {};
        return `
          <section class="slide layout-${s.layout}" data-index="${idx}" data-id="${s.id}">
            ${buildSlideInner(s, copy, samples, state, dict.hud)}
          </section>
        `;
      })
      .join('');
  }

  // Draw crisp SVG leader lines from projected 3D Residual Stream points to the 3 bottom cards
  function updateAnnotationLines(svgEl, activeSlideEl, anchors, visible) {
    if (!visible || !activeSlideEl || !anchors) {
      if (svgEl.innerHTML !== '') svgEl.innerHTML = '';
      return;
    }

    const pinMeta = [
      { key: 'probing',  stroke: '#3A9D96' },
      { key: 'steering', stroke: '#5F8AA8' },
      { key: 'sae',      stroke: '#64748B' }
    ];

    let paths = '';
    for (const m of pinMeta) {
      const card = activeSlideEl.querySelector(`[data-pin-target="${m.key}"]`);
      const pt = anchors[m.key];
      if (!card || !pt) continue;

      const isHidden = card.classList.contains('step-hidden');
      const opacity = isHidden ? 0.16 : 0.78;

      const rect = card.getBoundingClientRect();
      const tx = rect.left + rect.width * 0.5;
      const ty = rect.top;

      const midY = (pt.sy + ty) * 0.52;
      paths += `
        <path d="M ${pt.sx.toFixed(1)} ${pt.sy.toFixed(1)} C ${pt.sx.toFixed(1)} ${midY.toFixed(1)}, ${tx.toFixed(1)} ${midY.toFixed(1)}, ${tx.toFixed(1)} ${ty.toFixed(1)}"
              fill="none" stroke="${m.stroke}" stroke-width="1.8" stroke-dasharray="5 4" opacity="${opacity}" />
        <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="3.5" fill="${m.stroke}" opacity="${opacity}" />
      `;
    }

    svgEl.innerHTML = paths;
  }

  function renderHelpModal(container, modalCopy) {
    if (!container || !modalCopy) return;
    const rowsHtml = (modalCopy.items || [])
      .map((item) => {
        const keysHtml = (item.keys || [])
          .map((k) => `<span class="key-chip">${escapeHtml(k)}</span>`)
          .join('');
        return `
          <div class="shortcut-row">
            <div class="shortcut-keys">${keysHtml}</div>
            <div class="shortcut-desc">${escapeHtml(item.desc)}</div>
          </div>
        `;
      })
      .join('');

    container.innerHTML = `
      <div class="help-dialog-top">
        <div>
          <div class="eyebrow" style="margin-bottom:0.2rem;">${escapeHtml(modalCopy.eyebrow || '')}</div>
          <h3>${escapeHtml(modalCopy.title || '')}</h3>
        </div>
        <button type="button" class="help-close-btn" data-close-help="true" aria-label="Close">×</button>
      </div>
      <div class="shortcut-list">${rowsHtml}</div>
    `;
  }

  window.DeckRenderer = {
    renderDeck,
    renderCorpusInner,
    renderH2CorpusInner,
    renderHelpModal,
    updateAnnotationLines
  };
})();
