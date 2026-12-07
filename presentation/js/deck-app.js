(function () {
  'use strict';

  const ZERO_CAMERA = { zoom: 1.00, panX: 0, panY: 0, screenOffsetX: 0, screenOffsetY: 0 };

  function init() {
    const slides = window.DECK_SLIDES || [];
    const i18nMap = window.DECK_I18N || {};
    const samples = window.DECK_CODE_SAMPLES || {};
    const locales = Object.keys(i18nMap);

    if (!slides.length || !locales.length) return;

    const canvasEl = document.getElementById('stageCanvas');
    const standbyLabel = document.getElementById('standbyLabel');
    const deckEl = document.getElementById('deck');
    const annotSvgEl = document.getElementById('annotationLayer');
    const progressBar = document.getElementById('progressBar');
    const hudChapter = document.getElementById('hudChapter');
    const hudSlideId = document.getElementById('hudSlideId');
    const hudStepBadge = document.getElementById('hudStepBadge');
    const hudPauseBadge = document.getElementById('hudPauseBadge');
    const hudCounter = document.getElementById('hudCounter');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const helpBtn = document.getElementById('helpBtn');
    const langBtn = document.getElementById('langBtn');
    const fsBtn = document.getElementById('fsBtn');
    const helpModal = document.getElementById('helpModal');
    const helpDialogContent = document.getElementById('helpDialogContent');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxSvgStage = document.getElementById('lightboxSvgStage');
    const lightboxCaption = document.getElementById('lightboxCaption');

    const stage = window.StageCanvas.create(canvasEl);

    // Precompute first slide index for each chapter (Ctrl + 1 / 2 / 3)
    const chapterStartMap = {
      1: Math.max(0, slides.findIndex((s) => s.chapterKey === 'ch1')),
      2: Math.max(0, slides.findIndex((s) => s.chapterKey === 'ch2')),
      3: Math.max(0, slides.findIndex((s) => s.chapterKey === 'ch3'))
    };

    function detectInitialLocale() {
      // 1. Explicit URL query parameter (?lang=en or ?lang=zh-TW / ?lang=zh)
      try {
        const params = new URLSearchParams(window.location.search);
        const param = (params.get('lang') || '').trim();
        if (param) {
          if (i18nMap[param]) return param;
          const lower = param.toLowerCase();
          if (lower.startsWith('zh') && i18nMap['zh-TW']) return 'zh-TW';
          if (lower.startsWith('en') && i18nMap['en']) return 'en';
        }
      } catch (_) {}

      // 2. Browser preferred language list
      const langs = (navigator.languages && navigator.languages.length)
        ? navigator.languages
        : [navigator.language || ''];
      for (const l of langs) {
        const lower = String(l || '').toLowerCase();
        if (!lower) continue;
        if (lower.startsWith('zh') && i18nMap['zh-TW']) return 'zh-TW';
        if (lower.startsWith('en') && i18nMap['en']) return 'en';
      }

      // 3. Fallback: English for other non-Chinese browsers, else first loaded dictionary
      if (langs.some(Boolean) && i18nMap['en']) return 'en';
      return locales[0];
    }

    const state = {
      locale: detectInitialLocale(),
      zeroState: false,
      slideIndex: 0,
      stepIndex: 1,
      h1Tab: 'pca',
      corpusMode: 'parallel',
      corpusIdx: 0,
      h2CorpusIdx: 0,
      helpOpen: false,
      lightboxOpen: false
    };

    function currentDict() {
      return i18nMap[state.locale] || i18nMap[locales[0]];
    }

    function clampSlide(idx) {
      return Math.max(0, Math.min(slides.length - 1, idx));
    }

    function parseHash() {
      const m = window.location.hash.match(/^#(\d+)$/);
      if (!m) return { zero: false, index: 0 };
      const num = parseInt(m[1], 10);
      if (num === 0) return { zero: true, index: 0 };
      return { zero: false, index: clampSlide(num - 1) };
    }

    function rebuildDom() {
      const dict = currentDict();
      document.title = (dict.meta && dict.meta.deckTitle) || 'Presentation';
      document.documentElement.lang = state.locale;

      if (standbyLabel) {
        standbyLabel.textContent = dict.standbyBadge || 'Mechanistic Interpretability';
      }

      window.DeckRenderer.renderDeck(deckEl, slides, dict, samples, state);
      window.DeckRenderer.renderHelpModal(helpDialogContent, dict.shortcutsModal);

      // Clean HUD labels (zero exposed key hints)
      helpBtn.title = (dict.hud && dict.hud.helpTitle) || 'Shortcuts';
      langBtn.textContent = (dict.meta && dict.meta.label) || state.locale;
      langBtn.title = locales.length > 1
        ? `${locales.join(' / ')}`
        : `${state.locale}`;
      fsBtn.textContent = (dict.hud && dict.hud.fullscreen) || '全螢幕';

      applyState(false);
    }

    function applyStepVisibility(activeSlideEl, totalSteps) {
      if (!activeSlideEl) return;
      const stepNodes = activeSlideEl.querySelectorAll('.step-item');
      stepNodes.forEach((node) => {
        const s = parseInt(node.getAttribute('data-step') || '1', 10);
        const hidden = totalSteps > 1 && s > state.stepIndex;
        const isCurrent = totalSteps > 1 && s === state.stepIndex;
        node.classList.toggle('step-hidden', hidden);
        node.classList.toggle('step-current', isCurrent);
      });
    }

    function applyState(updateHash = true) {
      const dict = currentDict();

      // Handle Slide 0 (Zero State / Standby Mode)
      if (state.zeroState) {
        document.body.setAttribute('data-zero-state', 'true');
        document.body.setAttribute('data-canvas-mode', 'stage');
        stage.setSceneState('stage', ZERO_CAMERA);
        window.DeckRenderer.updateAnnotationLines(annotSvgEl, null, null, false);

        if (updateHash && window.location.hash !== '#0') {
          history.replaceState(null, '', '#0');
        }
        return;
      }

      document.body.setAttribute('data-zero-state', 'false');

      const slide = slides[state.slideIndex];
      const totalSteps = slide.steps || 1;
      state.stepIndex = Math.max(1, Math.min(totalSteps, state.stepIndex));

      // 1. Toggle active slide
      const slideNodes = deckEl.querySelectorAll('.slide');
      slideNodes.forEach((el, idx) => {
        el.classList.toggle('active', idx === state.slideIndex);
      });

      const activeSlideEl = slideNodes[state.slideIndex];
      if (updateHash && activeSlideEl) {
        activeSlideEl.scrollTop = 0;
      }
      applyStepVisibility(activeSlideEl, totalSteps);

      // 2. Sync Canvas Mode & Camera Preset
      document.body.setAttribute('data-canvas-mode', slide.canvasMode);
      stage.setSceneState(slide.canvasMode, slide.camera);

      if (slide.layout !== 'annotated') {
        window.DeckRenderer.updateAnnotationLines(annotSvgEl, null, null, false);
      }

      // 3. Update Progress Bar & Bottom HUD
      const pct = slides.length > 1 ? (state.slideIndex / (slides.length - 1)) * 100 : 100;
      progressBar.style.width = `${pct}%`;

      const chapterText = (dict.chapters && dict.chapters[slide.chapterKey]) || slide.chapterKey;
      hudChapter.textContent = chapterText;
      hudSlideId.textContent = slide.id.toUpperCase();

      if (totalSteps > 1) {
        const prefix = (dict.hud && dict.hud.stepPrefix) || 'Step';
        hudStepBadge.textContent = `${prefix} ${state.stepIndex}/${totalSteps}`;
        hudStepBadge.style.display = 'inline-block';
      } else {
        hudStepBadge.style.display = 'none';
      }

      const curStr = String(state.slideIndex + 1).padStart(2, '0');
      const totStr = String(slides.length).padStart(2, '0');
      hudCounter.textContent = `${curStr} / ${totStr}`;

      if (prevBtn) {
        prevBtn.disabled = state.slideIndex === 0 && state.stepIndex === 1;
      }
      if (nextBtn) {
        const lastTotalSteps = slides[slides.length - 1].steps || 1;
        nextBtn.disabled = state.slideIndex === slides.length - 1 && state.stepIndex === lastTotalSteps;
      }

      if (updateHash) {
        const targetHash = `#${state.slideIndex + 1}`;
        if (window.location.hash !== targetHash) {
          history.replaceState(null, '', targetHash);
        }
      }
    }

    function toggleZeroState() {
      closeHelp();
      closeLightbox();
      if (!state.zeroState) {
        state.zeroState = true;
        applyState(true);
      } else {
        // Return directly to Slide 1 (Cover with Title)
        state.zeroState = false;
        state.slideIndex = 0;
        state.stepIndex = 1;
        applyState(true);
      }
    }

    function stepForward() {
      if (state.helpOpen) {
        closeHelp();
        return;
      }
      if (state.lightboxOpen) {
        closeLightbox();
        return;
      }
      // Pressing -> from Slide 0 enters Slide 1 (Cover)
      if (state.zeroState) {
        state.zeroState = false;
        state.slideIndex = 0;
        state.stepIndex = 1;
        applyState(true);
        return;
      }

      const slide = slides[state.slideIndex];
      const totalSteps = slide.steps || 1;
      if (state.stepIndex < totalSteps) {
        state.stepIndex += 1;
        applyState(false);
      } else if (state.slideIndex < slides.length - 1) {
        state.slideIndex += 1;
        state.stepIndex = 1;
        applyState(true);
      }
    }

    function stepBackward() {
      if (state.helpOpen) {
        closeHelp();
        return;
      }
      if (state.lightboxOpen) {
        closeLightbox();
        return;
      }
      if (state.zeroState) {
        return;
      }
      if (state.stepIndex > 1) {
        state.stepIndex -= 1;
        applyState(false);
      } else if (state.slideIndex > 0) {
        state.slideIndex -= 1;
        state.stepIndex = slides[state.slideIndex].steps || 1;
        applyState(true);
      }
    }

    function jumpToSlide(idx) {
      closeHelp();
      closeLightbox();
      state.zeroState = false;
      state.slideIndex = clampSlide(idx);
      state.stepIndex = 1;
      applyState(true);
    }

    function toggleFullscreen() {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    }

    function togglePause() {
      const paused = stage.togglePause();
      const dict = currentDict();
      if (paused) {
        hudPauseBadge.textContent = (dict.hud && dict.hud.paused) || 'PAUSED';
        hudPauseBadge.style.display = 'inline-block';
      } else {
        hudPauseBadge.style.display = 'none';
      }
    }

    function cycleLocale() {
      if (locales.length <= 1) return;
      const nextIdx = (locales.indexOf(state.locale) + 1) % locales.length;
      state.locale = locales[nextIdx];
      rebuildDom();
    }

    function setLocale(code) {
      if (!i18nMap[code]) return;
      state.locale = code;
      rebuildDom();
    }

    function toggleHelp() {
      if (state.helpOpen) closeHelp();
      else openHelp();
    }

    function openHelp() {
      closeLightbox();
      helpModal.classList.add('open');
      state.helpOpen = true;
    }

    function closeHelp() {
      if (!state.helpOpen) return;
      helpModal.classList.remove('open');
      state.helpOpen = false;
    }

    function openLightbox(src, caption) {
      closeHelp();
      if (lightboxSvgStage) {
        lightboxSvgStage.style.display = 'none';
        lightboxSvgStage.innerHTML = '';
      }
      lightboxImg.style.display = 'block';
      lightboxImg.src = src;
      lightboxCaption.textContent = caption || '';
      lightbox.classList.add('open');
      state.lightboxOpen = true;
    }

    function openSvgLightbox(slideId) {
      const targetSlide = slides.find((s) => s.id === slideId);
      if (!targetSlide || !targetSlide.diagram) return;
      const D = window.SvgDiagrams || {};
      if (typeof D[targetSlide.diagram] !== 'function') return;

      const dict = currentDict();
      const copy = (dict.slides && dict.slides[slideId]) || {};
      closeHelp();
      lightboxImg.style.display = 'none';
      lightboxImg.src = '';
      if (lightboxSvgStage) {
        lightboxSvgStage.innerHTML = D[targetSlide.diagram](copy.diagramLabels);
        lightboxSvgStage.style.display = 'block';
      }
      lightboxCaption.textContent = copy.title || '';
      lightbox.classList.add('open');
      state.lightboxOpen = true;
    }

    function closeLightbox() {
      if (!state.lightboxOpen) return;
      lightbox.classList.remove('open');
      state.lightboxOpen = false;
    }

    function refreshActiveCorpusSlide(preserveScroll) {
      const slide = slides[state.slideIndex];
      if (!slide || slide.layout !== 'corpus-viewer') return;
      const activeEl = deckEl.querySelectorAll('.slide')[state.slideIndex];
      if (!activeEl) return;

      let pyScroll = 0;
      let javaScroll = 0;
      if (preserveScroll) {
        const pyPane = activeEl.querySelector('[data-corpus-pane="py"]');
        const jvPane = activeEl.querySelector('[data-corpus-pane="java"]');
        if (pyPane) pyScroll = pyPane.scrollTop;
        if (jvPane) javaScroll = jvPane.scrollTop;
      }

      const dict = currentDict();
      const copy = (dict.slides && dict.slides[slide.id]) || {};
      activeEl.innerHTML = window.DeckRenderer.renderCorpusInner(copy, state);

      if (preserveScroll) {
        const pyPaneNew = activeEl.querySelector('[data-corpus-pane="py"]');
        const jvPaneNew = activeEl.querySelector('[data-corpus-pane="java"]');
        if (pyPaneNew) pyPaneNew.scrollTop = pyScroll;
        if (jvPaneNew) jvPaneNew.scrollTop = javaScroll;
      }
    }

    // Delegated clicks inside deck (Corpus switcher + H1 chart tabs + Lightbox)
    deckEl.addEventListener('click', (e) => {
      const corpusModeBtn = e.target.closest('[data-corpus-mode]');
      if (corpusModeBtn) {
        const nextMode = corpusModeBtn.getAttribute('data-corpus-mode');
        if (nextMode && nextMode !== state.corpusMode) {
          state.corpusMode = nextMode;
          refreshActiveCorpusSlide(true);
        }
        return;
      }

      const corpusStepBtn = e.target.closest('[data-corpus-step]');
      if (corpusStepBtn) {
        const delta = parseInt(corpusStepBtn.getAttribute('data-corpus-step') || '0', 10);
        const totalTopics = (window.DECK_CORPUS_H1 || []).length || 12;
        state.corpusIdx = ((state.corpusIdx + delta) % totalTopics + totalTopics) % totalTopics;
        refreshActiveCorpusSlide(false);
        return;
      }

      const h2StepBtn = e.target.closest('[data-h2-corpus-step]');
      if (h2StepBtn) {
        const delta = parseInt(h2StepBtn.getAttribute('data-h2-corpus-step') || '0', 10);
        const totalH2 = (window.DECK_CORPUS_H2 || []).length || 8;
        state.h2CorpusIdx = ((state.h2CorpusIdx + delta) % totalH2 + totalH2) % totalH2;
        const slide = slides[state.slideIndex];
        if (slide && slide.layout === 'h2-corpus-viewer') {
          const activeEl = deckEl.querySelectorAll('.slide')[state.slideIndex];
          const dict = currentDict();
          const copy = (dict.slides && dict.slides[slide.id]) || {};
          if (activeEl) activeEl.innerHTML = window.DeckRenderer.renderH2CorpusInner(copy, state);
        }
        return;
      }

      const tabBtn = e.target.closest('[data-h1-tab]');
      if (tabBtn) {
        const nextTab = tabBtn.getAttribute('data-h1-tab');
        if (nextTab && nextTab !== state.h1Tab) {
          state.h1Tab = nextTab;
          rebuildDom();
        }
        return;
      }

      const svgZoomTarget = e.target.closest('[data-open-svg-slide]');
      if (svgZoomTarget) {
        openSvgLightbox(svgZoomTarget.getAttribute('data-open-svg-slide'));
        return;
      }

      const zoomTarget = e.target.closest('[data-open-lightbox]');
      if (zoomTarget) {
        openLightbox(
          zoomTarget.getAttribute('data-open-lightbox'),
          zoomTarget.getAttribute('data-lightbox-caption')
        );
      }
    });

    // Help Modal clicks (close on backdrop or × button)
    helpModal.addEventListener('click', (e) => {
      if (e.target === helpModal || e.target.closest('[data-close-help]')) {
        closeHelp();
      }
    });

    lightbox.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', stepBackward);
    if (nextBtn) nextBtn.addEventListener('click', stepForward);
    helpBtn.addEventListener('click', toggleHelp);

    if (!document.documentElement.requestFullscreen) {
      fsBtn.style.display = 'none';
    } else {
      fsBtn.addEventListener('click', toggleFullscreen);
    }
    langBtn.addEventListener('click', cycleLocale);

    // Touch swipe navigation for mobile / tablet (ignores horizontal code scroll panes)
    let touchStartX = 0;
    let touchStartY = 0;
    let touchBlockedByScroll = false;

    deckEl.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1 || state.helpOpen || state.lightboxOpen) {
        touchBlockedByScroll = true;
        return;
      }
      const scrollPane = e.target.closest('.corpus-code, pre.code-block');
      touchBlockedByScroll = !!(scrollPane && scrollPane.scrollWidth > scrollPane.clientWidth + 2);
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    deckEl.addEventListener('touchend', (e) => {
      if (touchBlockedByScroll || e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        if (dx < 0) stepForward();
        else stepBackward();
      }
    }, { passive: true });

    // Sync Ch.3 3D annotation leader lines every frame when active (desktop/tablet only)
    stage.setFrameListener((frame) => {
      if (state.zeroState) return;
      const slide = slides[state.slideIndex];
      if (slide && slide.layout === 'annotated') {
        const activeSlideEl = deckEl.querySelectorAll('.slide')[state.slideIndex];
        const showLines = window.innerWidth > 900;
        window.DeckRenderer.updateAnnotationLines(annotSvgEl, activeSlideEl, frame.anchors, showLines);
      }
    });

    // Non-intrusive, IME-Safe Keyboard Controls
    window.addEventListener('keydown', (e) => {
      if (e.isComposing || e.keyCode === 229) return;

      const active = document.activeElement;
      if (
        active &&
        (active.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(active.tagName))
      ) {
        return;
      }

      if (e.ctrlKey || e.metaKey || e.altKey) return;

      // 1. Single-key Chapter & Zero-State Shortcuts (0 / 1 / 2 / 3)
      if (!e.shiftKey) {
        if (e.key === '0') {
          e.preventDefault();
          toggleZeroState();
          return;
        }
        if (e.key === '1') {
          e.preventDefault();
          jumpToSlide(chapterStartMap[1]);
          return;
        }
        if (e.key === '2') {
          e.preventDefault();
          jumpToSlide(chapterStartMap[2]);
          return;
        }
        if (e.key === '3') {
          e.preventDefault();
          jumpToSlide(chapterStartMap[3]);
          return;
        }
      }

      // 2. '?' Shortcut Modal (Shift + /)
      if (e.key === '?' || (e.code === 'Slash' && e.shiftKey)) {
        e.preventDefault();
        toggleHelp();
        return;
      }

      // 3. Standard Navigation & Actions (match e.key for nav keys so Windows NumPad / Fn Home & End also work)
      if (e.key === 'Escape') {
        if (state.helpOpen) {
          e.preventDefault();
          closeHelp();
        } else if (state.lightboxOpen) {
          e.preventDefault();
          closeLightbox();
        }
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.code === 'Space') {
        e.preventDefault();
        if (e.shiftKey && e.key === 'ArrowRight') {
          jumpToSlide(slides.length - 1);
        } else {
          stepForward();
        }
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        if (e.shiftKey && e.key === 'ArrowLeft') {
          jumpToSlide(0);
        } else {
          stepBackward();
        }
        return;
      }
      if (e.key === 'Home') {
        e.preventDefault();
        jumpToSlide(0);
        return;
      }
      if (e.key === 'End') {
        e.preventDefault();
        jumpToSlide(slides.length - 1);
        return;
      }

      switch (e.code) {
        case 'KeyF':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 'KeyP':
          e.preventDefault();
          togglePause();
          break;
        case 'KeyT':
          if (!state.zeroState && slides[state.slideIndex] && slides[state.slideIndex].layout === 'h1-dual-chart') {
            e.preventDefault();
            state.h1Tab = state.h1Tab === 'pca' ? 'curves' : 'pca';
            rebuildDom();
          }
          break;
        case 'KeyL':
          if (locales.length > 1) {
            e.preventDefault();
            cycleLocale();
          }
          break;
      }
    });

    window.addEventListener('hashchange', () => {
      const parsed = parseHash();
      if (parsed.zero !== state.zeroState || parsed.index !== state.slideIndex) {
        state.zeroState = parsed.zero;
        state.slideIndex = parsed.index;
        state.stepIndex = 1;
        applyState(false);
      }
    });

    // Boot from URL hash (#0 -> Zero State, #1..#18 -> Slide)
    const initial = parseHash();
    state.zeroState = initial.zero;
    state.slideIndex = initial.index;
    state.stepIndex = 1;
    rebuildDom();

    window.DeckApp = {
      jumpToSlide,
      toggleZeroState,
      setLocale,
      getState: () => ({ ...state })
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
