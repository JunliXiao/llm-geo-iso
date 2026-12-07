<p align="center">
  <img src="assets/residual.svg" width="96" alt="Residual Stream Emblem" />
</p>

# Presentation — 走進黑箱：從幾何同構檢驗 LLM 如何思考程式碼

零建置（Zero-build）互動式技術簡報，採用純 HTML / CSS / Vanilla JS 與傳統 `<script>` 載入順序，可直接以 `file://` 開啟，也適合部署至 GitHub Pages 或任何靜態網頁伺服器。

## 開啟與操作

- **本機瀏覽**：直接用瀏覽器雙擊開啟 [`index.html`](index.html)，或以任一靜態伺服器啟動（例如 `python -m http.server`）。
- **行動裝置**：支援窄螢幕 RWD、左右滑動換頁，以及底部 HUD 的 `‹` / `›` 觸控按鈕。
- **圖表與語料互動**：點擊圖表／SVG 可全螢幕放大檢視（Lightbox）；H1／H2 語料頁支援切換 `Parallel` / `Debiased` 與主題上下切換。

### 常用快捷鍵（簡報內按 `?` 可隨時檢視）

| 快捷鍵 | 功能 |
| :--- | :--- |
| `→` / `Space` / `PgDn`、`←` / `PgUp` | 下一步驟或換頁 ／ 上一步驟或換頁 |
| `Home` / `End`、`Shift + ←` / `→` | 跳至第 1 頁 ／ 末頁 |
| `0` | 切換「第 0 頁」純舞台待機模式（再按或按 `→` 進入首頁） |
| `1` / `2` / `3` | 快速跳至 Chapter 1 / 2 / 3 首頁 |
| `P` | 暫停 ／ 恢復背景 Residual Stream 動畫 |
| `T` | 於 H1 實證頁切換 3D 流形與逐層曲線分頁 |
| `F` / `Esc` | 切換全螢幕 ／ 關閉彈出視窗與圖片放大檢視 |

## 目錄結構

| 路徑 | 說明 |
| :--- | :--- |
| [`index.html`](index.html) | 簡報主入口（Stage Canvas、HUD、快捷鍵視窗與 Lightbox） |
| `css/` | [`tokens.css`](css/tokens.css)（色彩與字型變數）、[`layout.css`](css/layout.css)（排版、Side Modal、RWD 樣式） |
| `js/` | [`stage-canvas.js`](js/stage-canvas.js)（3D Residual Stream 舞台）、[`svg-diagrams.js`](js/svg-diagrams.js)（SVG 圖表）、[`renderer.js`](js/renderer.js)（頁面與語料檢視器渲染）、[`deck-app.js`](js/deck-app.js)（鍵盤／觸控與狀態管理） |
| `data/` | [`slides.js`](data/slides.js)（20 頁結構）、[`code-samples.js`](data/code-samples.js)（Steering 對照樣本）、[`corpus-data.js`](data/corpus-data.js)（H1 / H2 語料庫） |
| `i18n/` | [`zh-TW.js`](i18n/zh-TW.js)、[`en.js`](i18n/en.js)（繁體中文與英文文案及介面字典） |
| `assets/` | `residual.svg`、`mistral_pca3d_debiased_L39.png`、`mistral_alignment_curves.png` |

---

## English — Inside the Black Box: Concept Space in LLMs

Zero-build interactive slide deck built with HTML, CSS, Vanilla JS, and classic `<script>` loading. Open directly via `file://`, or deploy to GitHub Pages and static web servers.

### Usage & Controls

- **Local view**: Open [`index.html`](index.html) directly in a browser, or serve via any static server (e.g., `python -m http.server`).
- **Mobile**: Responsive layout for narrow screens, horizontal swipe navigation, and `‹` / `›` touch controls in the bottom HUD.
- **Interactive panels**: Click charts or SVGs to open the fullscreen lightbox; H1/H2 corpus slides support toggling `Parallel` / `Debiased` and stepping through topics.

#### Keyboard Shortcuts (press `?` in the deck)

| Shortcut | Action |
| :--- | :--- |
| `→` / `Space` / `PgDn`, `←` / `PgUp` | Advance step or slide / Step back or previous slide |
| `Home` / `End`, `Shift + ←` / `→` | Jump to Slide 1 / final slide |
| `0` | Toggle Slide 0 stage standby (press again or `→` to enter Slide 1) |
| `1` / `2` / `3` | Jump to Chapter 1 / 2 / 3 |
| `P` | Pause / resume background Residual Stream animation |
| `T` | Toggle 3D manifold and layer-curve tabs on H1 results |
| `F` / `Esc` | Toggle fullscreen / close modal or lightbox |

### Directory Structure

| Path | Description |
| :--- | :--- |
| [`index.html`](index.html) | Deck entry point (Stage Canvas, HUD, shortcut modal, lightbox) |
| `css/` | [`tokens.css`](css/tokens.css) (theme tokens), [`layout.css`](css/layout.css) (layouts, side modal, responsive styles) |
| `js/` | [`stage-canvas.js`](js/stage-canvas.js) (3D Residual Stream stage), [`svg-diagrams.js`](js/svg-diagrams.js) (SVG diagrams), [`renderer.js`](js/renderer.js) (slide & corpus renderer), [`deck-app.js`](js/deck-app.js) (navigation, touch, shortcuts, state) |
| `data/` | [`slides.js`](data/slides.js) (20-slide schema), [`code-samples.js`](data/code-samples.js) (steering diffs), [`corpus-data.js`](data/corpus-data.js) (H1 / H2 corpora) |
| `i18n/` | [`zh-TW.js`](i18n/zh-TW.js), [`en.js`](i18n/en.js) (Traditional Chinese and English copy dictionaries) |
| `assets/` | `residual.svg`, `mistral_pca3d_debiased_L39.png`, `mistral_alignment_curves.png` |
