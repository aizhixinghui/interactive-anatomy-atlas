#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const { optimize } = require('svgo');

const ROOT = __dirname;
const SVG_DIR = path.join(ROOT, 'node_modules/@ebi-gene-expression-group/anatomogram/lib/svg');

function loadAndOptimizeSvg(filename, svgClass) {
  const fullPath = path.join(SVG_DIR, filename);
  const raw = fs.readFileSync(fullPath, 'utf8');

  const origOntologyIds = [...raw.matchAll(/\bid="((?:UBERON|CL)_[^"]+)"/g)].map((m) => m[1]);

  const result = optimize(raw, {
    multipass: true,
    plugins: [
      {
        name: 'preset-default',
        params: {
          overrides: {
            cleanupIds: false,
            removeHiddenElems: false,
            collapseGroups: false
          }
        }
      }
    ]
  });

  const optOntologyIds = [...result.data.matchAll(/\bid="((?:UBERON|CL)_[^"]+)"/g)].map((m) => m[1]);
  const missing = origOntologyIds.filter((id) => !optOntologyIds.includes(id));
  if (missing.length > 0) {
    throw new Error(`SVGO dropped ontology IDs in ${filename}: ${missing.join(', ')}`);
  }

  // Strip XML declaration if present and add semantic class + role
  const cleanSvg = result.data
    .replace(/^<\?xml[^>]*>\s*/i, '')
    .replace(/<svg\b/, `<svg class="${svgClass}" role="img" aria-label="${filename}"`);

  console.log(
    `[build] ${filename}: ${(raw.length / 1024).toFixed(1)} KB -> ${(cleanSvg.length / 1024).toFixed(1)} KB | Ontology IDs preserved: ${optOntologyIds.length}/${origOntologyIds.length}`
  );
  return cleanSvg;
}

function readSrc(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

function build() {
  const maleSvg = loadAndOptimizeSvg('homo_sapiens.male.svg', 'anatomogram-svg svg-male');
  const femaleSvg = loadAndOptimizeSvg('homo_sapiens.female.svg', 'anatomogram-svg svg-female');
  const brainSvg = loadAndOptimizeSvg('homo_sapiens.brain.svg', 'anatomogram-svg svg-brain');

  const css = readSrc('src/styles.css');
  const i18nJs = readSrc('src/i18n.js');
  const audioJs = readSrc('src/audio/tactile-audio.js');
  const brainDataJs = readSrc('src/data/anatomy-brain.js');
  const brainNeuroMetaJs = readSrc('src/data/brain-neuro-meta.js');
  const maleVisceraJs = readSrc('src/data/anatomy-male-viscera.js');
  const maleSystemsJs = readSrc('src/data/anatomy-male-systems.js');
  const femaleDataJs = readSrc('src/data/anatomy-female.js');
  const muscularMetaJs = readSrc('src/data/muscular-meta.js');
  const quizBankJs = readSrc('src/data/quiz-bank.js');
  const enBrainJs = readSrc('src/data/en-brain.js');
  const enMaleVisceraJs = readSrc('src/data/en-male-viscera.js');
  const enMaleSystemsJs = readSrc('src/data/en-male-systems.js');
  const enFmqJs = readSrc('src/data/en-female-muscular-quiz.js');
  const appJs = readSrc('src/app.js');

  const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>Atlas Anatomicus · 交互式人体解剖学参考图谱</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Noto+Serif+SC:wght@500;600;700&display=swap" rel="stylesheet" />
  <style>
${css}
  </style>
</head>
<body>
  <div class="app-shell" id="app-shell" data-mobile-view="plate">
    <header class="masthead">
      <div class="masthead-brand">
        <h1 class="brand-title">Atlas Anatomicus</h1>
        <span class="brand-subtitle">UBERON Ontology · EBI Anatomogram Reference</span>
      </div>

      <nav class="plate-switcher" aria-label="解剖图版切换">
        <button type="button" class="plate-btn active" data-plate="male">
          <span class="plate-num">PLATE I</span>
          <span>男性解剖 · Male</span>
        </button>
        <button type="button" class="plate-btn" data-plate="female">
          <span class="plate-num">PLATE II</span>
          <span>女性解剖 · Female</span>
        </button>
        <button type="button" class="plate-btn" data-plate="brain">
          <span class="plate-num">PLATE III</span>
          <span>脑部解剖 · Brain</span>
        </button>
      </nav>

      <div class="masthead-controls">
        <div class="lang-switcher" role="group" aria-label="Language / 语言切换">
          <button type="button" class="lang-btn" data-lang="zh">中文</button>
          <button type="button" class="lang-btn" data-lang="en">EN</button>
        </div>
        <button type="button" class="control-chip" id="btn-sound" title="切换物理触感音效 (快捷键 M)">
          <span class="sound-dot" aria-hidden="true"></span>
          <span id="sound-label">音效</span>
        </button>
      </div>
    </header>

    <main class="workspace">
      <!-- Left Rail: Searchable Ontology Index -->
      <aside class="index-rail" aria-label="解剖结构索引">
        <div class="rail-header">
          <div class="rail-kicker">
            <span>INDEX ANATOMICUS</span>
            <span id="index-count">0 / 0</span>
          </div>
          <div class="search-wrap">
            <input
              type="text"
              id="search-input"
              class="search-input"
              placeholder="检索中文、英文或 UBERON ID"
              autocomplete="off"
              spellcheck="false"
            />
            <button type="button" id="search-clear" class="search-clear" aria-label="清除搜索">×</button>
          </div>
        </div>
        <div class="system-filters" id="system-filters" aria-label="按解剖系统筛选"></div>
        <div class="structure-list" id="structure-list"></div>
      </aside>

      <!-- Center Stage: Embedded Anatomogram Plates -->
      <section class="plate-canvas-area" aria-label="交互式解剖图版">
        <div class="plate-header-bar">
          <div class="plate-folio-meta">
            <span class="plate-folio-tag" id="plate-tag">PLATE I · CORPUS HUMANUM</span>
            <h2 class="plate-folio-title" id="plate-title">Homo sapiens — 全身系统解剖图版</h2>
          </div>
          <div class="plate-stats">
            <span id="plate-count">82 个本体标注</span>
            <div class="plate-tools">
              <button type="button" class="plate-tool-btn active" id="btn-tint" title="切换系统图谱着色 (快捷键 C)">系统着色</button>
              <button type="button" class="plate-tool-btn" id="btn-labels" title="切换解剖结构标注 (快捷键 L)">解剖标注</button>
            </div>
          </div>
        </div>

        <div class="brain-plane-bar" id="brain-plane-bar" aria-label="脑部四切面快速聚焦">
          <span class="plane-bar-label">NEUROANATOMICAL PLANES</span>
          <div class="plane-chips">
            <button type="button" class="plane-chip active" data-plane="all">全览四切面</button>
            <button type="button" class="plane-chip" data-plane="ventral">I. 腹侧面</button>
            <button type="button" class="plane-chip" data-plane="axial">II. 水平切面</button>
            <button type="button" class="plane-chip" data-plane="sagittal">III. 正中矢状面</button>
            <button type="button" class="plane-chip" data-plane="lateral">IV. 背外侧面</button>
          </div>
        </div>

        <div class="locate-banner" id="locate-banner">
          <span id="locate-prompt"></span>
          <div class="locate-banner-actions">
            <button type="button" class="btn-secondary" id="locate-skip">换一题</button>
            <button type="button" class="btn-secondary" id="locate-exit">退出</button>
          </div>
        </div>

        <div class="viewport" id="viewport">
          <div class="pan-zoom-layer" id="pan-zoom-layer">
            <div class="plate-stage active" data-plate="male">
${maleSvg}
            </div>
            <div class="plate-stage" data-plate="female">
${femaleSvg}
            </div>
            <div class="plate-stage" data-plate="brain">
${brainSvg}
            </div>
          </div>
        </div>

        <div class="mobile-selection-bar" id="mobile-selection-bar">
          <div class="mobile-sel-info">
            <span class="mobile-sel-name" id="mobile-sel-name">心脏</span>
            <span class="mobile-sel-meta" id="mobile-sel-meta">心血管系统 · UBERON_0000948</span>
          </div>
          <button type="button" class="mobile-sel-btn" id="mobile-sel-open">查看详情 →</button>
        </div>

        <div class="plate-footer-bar">
          <div class="plate-footer-meta">
            <span id="plate-caption">左键点选器官 · 滚轮缩放 · 拖拽平移</span>
            <span class="plate-credit-sep" aria-hidden="true">·</span>
            <span class="plate-credit">SVGs: <a href="https://www.npmjs.com/package/@ebi-gene-expression-group/anatomogram" target="_blank" rel="noopener noreferrer">EMBL-EBI Anatomogram</a> (adapted, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>)</span>
          </div>
          <div class="zoom-controls" aria-label="图版缩放控制">
            <button type="button" class="zoom-btn" id="zoom-out" title="缩小">−</button>
            <span class="zoom-readout" id="zoom-readout">100%</span>
            <button type="button" class="zoom-btn" id="zoom-in" title="放大">+</button>
            <button type="button" class="zoom-btn" id="zoom-reset" title="重置视图 (快捷键 0)">重置</button>
          </div>
        </div>
      </section>

      <!-- Right Rail: Tabbed Medical Reference Panel -->
      <aside class="inspector-rail" aria-label="医学参考详情面板">
        <div class="specimen-header">
          <div class="specimen-kicker">
            <span class="ontology-badge" id="spec-id">UBERON_0000948</span>
            <span class="system-tag" id="spec-sys">心血管系统</span>
          </div>
          <h2 class="specimen-title-zh" id="spec-zh">心脏</h2>
          <div class="specimen-title-sub">
            <span id="spec-en">Heart</span>
            <span>·</span>
            <span class="specimen-latin" id="spec-latin">Cor</span>
          </div>
        </div>

        <div class="panel-tabs" role="tablist">
          <button type="button" class="tab-btn active" role="tab" data-tab="overview">概述</button>
          <button type="button" class="tab-btn" role="tab" data-tab="physiology">生理与通路</button>
          <button type="button" class="tab-btn" role="tab" data-tab="clinical">临床关联</button>
          <button type="button" class="tab-btn" role="tab" data-tab="quiz">自测</button>
        </div>

        <div class="panel-body" id="panel-body"></div>
      </aside>
    </main>

    <nav class="mobile-nav" id="mobile-nav" aria-label="移动端视图切换">
      <button type="button" class="mobile-nav-btn active" data-mview="plate">
        <span class="mobile-nav-kicker">PLATE</span>
        <span class="mobile-nav-label" id="mnav-plate">图版</span>
      </button>
      <button type="button" class="mobile-nav-btn" data-mview="index">
        <span class="mobile-nav-kicker">INDEX</span>
        <span class="mobile-nav-label" id="mnav-index">索引</span>
      </button>
      <button type="button" class="mobile-nav-btn" data-mview="inspector">
        <span class="mobile-nav-kicker">REF</span>
        <span class="mobile-nav-label" id="mnav-inspector">详情</span>
      </button>
    </nav>
  </div>

  <!-- Pointer Hover Callout -->
  <div class="hover-callout" id="hover-callout" aria-hidden="true">
    <div class="callout-zh" id="callout-zh"></div>
    <div class="callout-en" id="callout-en"></div>
    <div class="callout-meta">
      <span id="callout-id"></span>
      <span class="callout-sys" id="callout-sys"></span>
    </div>
  </div>

  <script>
${i18nJs}
${audioJs}
${brainDataJs}
${brainNeuroMetaJs}
${maleVisceraJs}
${maleSystemsJs}
${femaleDataJs}
${muscularMetaJs}
${quizBankJs}
${enBrainJs}
${enMaleVisceraJs}
${enMaleSystemsJs}
${enFmqJs}
${appJs}
  </script>
</body>
</html>
`;

  const outPath = path.join(ROOT, 'index.html');
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`[build] Generated self-contained ${outPath} (${(html.length / 1024).toFixed(1)} KB, zero fetch requests)`);
}

build();
