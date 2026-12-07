(function (global) {
  'use strict';

  const SYSTEMS_META = [
    { id: 'all', zh: '全部', color: '#1F1B16' },
    { id: 'nervous', zh: '神经', color: '#566B7A' },
    { id: 'cardiovascular', zh: '心血管', color: '#9A3B2E' },
    { id: 'hematologic', zh: '血液造血', color: '#7D3542' },
    { id: 'respiratory', zh: '呼吸', color: '#556B56' },
    { id: 'digestive', zh: '消化', color: '#A66A2E' },
    { id: 'urinary', zh: '泌尿', color: '#8E6E2B' },
    { id: 'endocrine', zh: '内分泌', color: '#A87B3B' },
    { id: 'lymphatic', zh: '淋巴免疫', color: '#5F6E47' },
    { id: 'skeletal', zh: '骨骼', color: '#7A6B58' },
    { id: 'muscular', zh: '肌肉', color: '#9E5644' },
    { id: 'integumentary', zh: '体被脂肪', color: '#A37E5D' },
    { id: 'sensory', zh: '感觉器官', color: '#77576A' },
    { id: 'reproductive', zh: '生殖', color: '#825148' }
  ];

  const BRAIN_REGIONS_META = [
    { id: 'all', zh: '全部脑区', color: '#1F1B16' },
    { id: 'cortex', zh: '皮质脑叶', color: '#9E5B42' },
    { id: 'limbic', zh: '边缘系统', color: '#963A2E' },
    { id: 'basal_ganglia', zh: '基底核', color: '#A06D2F' },
    { id: 'diencephalon', zh: '间脑内分泌', color: '#8F7030' },
    { id: 'brainstem_cerebellum', zh: '脑干小脑', color: '#556B56' },
    { id: 'meninges_ventricles', zh: '脑室脑膜', color: '#586B78' }
  ];

  const SYSTEM_COLOR_MAP = Object.fromEntries(SYSTEMS_META.map((s) => [s.id, s.color]));
  const BRAIN_COLOR_MAP = Object.fromEntries(BRAIN_REGIONS_META.map((s) => [s.id, s.color]));

  const PLATE_META = {
    male: {
      tag: 'PLATE I · CORPUS MASCULINUM',
      title: 'Homo sapiens — 男性全身 13 大系统',
      defaultId: 'UBERON_0000948',
      caption: '左键点选器官 · 滚轮缩放 · 拖拽平移 · 快捷键 C 着色 · L 标注'
    },
    female: {
      tag: 'PLATE II · CORPUS FEMININUM',
      title: 'Homo sapiens — 女性全身 13 大系统',
      defaultId: 'UBERON_0000995',
      caption: '左键点选器官 · 滚轮缩放 · 拖拽平移 · 快捷键 C 着色 · L 标注'
    },
    brain: {
      tag: 'PLATE III · ENCEPHALON',
      title: 'Homo sapiens — 四切面脑区解剖',
      defaultId: 'UBERON_0002421',
      caption: '四切面神经解剖（腹侧面 · 水平切面 · 正中矢状面 · 背外侧面）· 快捷键 C 着色 · L 标注'
    }
  };

  // Curated leader-line label anchors (in SVG viewBox coordinates) to avoid overlaps
  const BRAIN_LABEL_ANCHORS = [
    // Quadrant I: Ventral (Top-Left)
    { id: 'UBERON_0002038', lx: 4, ly: 31, align: 'start' },
    // Quadrant II: Axial (Top-Right)
    { id: 'UBERON_0001873', lx: 139, ly: 14, align: 'end' },
    { id: 'UBERON_0001874', lx: 139, ly: 22.5, align: 'end' },
    { id: 'UBERON_0001875', lx: 139, ly: 31, align: 'end' },
    // Quadrant III: Midsagittal (Bottom-Left)
    { id: 'UBERON_0003027', lx: 4, ly: 76, align: 'start' },
    { id: 'UBERON_0002285', lx: 4, ly: 83.5, align: 'start' },
    { id: 'UBERON_0001897', lx: 4, ly: 91, align: 'start' },
    { id: 'UBERON_0002421', lx: 4, ly: 98.5, align: 'start' },
    { id: 'UBERON_0001876', lx: 4, ly: 106, align: 'start' },
    { id: 'UBERON_0001896', lx: 4, ly: 114, align: 'start' },
    { id: 'UBERON_0001905', lx: 68, ly: 88, align: 'end' },
    { id: 'UBERON_0002148', lx: 68, ly: 97, align: 'end' },
    { id: 'UBERON_0002037', lx: 68, ly: 111, align: 'end', tx: 46.5, ty: 105.5 },
    // Quadrant IV: Lateral (Bottom-Right)
    { id: 'UBERON_0001870', lx: 76, ly: 76, align: 'start' },
    { id: 'UBERON_0002702', lx: 76, ly: 84, align: 'start' },
    { id: 'UBERON_0001871', lx: 76, ly: 106, align: 'start' },
    { id: 'UBERON_0001872', lx: 139, ly: 77, align: 'end' },
    { id: 'UBERON_0002021', lx: 139, ly: 97, align: 'end' }
  ];

  const MALE_LABEL_ANCHORS = [
    { id: 'UBERON_0000955', lx: 84, ly: 12, align: 'start' },
    { id: 'UBERON_0002046', lx: 84, ly: 31, align: 'start' },
    { id: 'UBERON_0002048', lx: 84, ly: 48, align: 'start' },
    { id: 'UBERON_0000948', lx: 84, ly: 58, align: 'start' },
    { id: 'UBERON_0001103', lx: 22, ly: 60, align: 'end' },
    { id: 'UBERON_0002107', lx: 22, ly: 67, align: 'end' },
    { id: 'UBERON_0000945', lx: 84, ly: 70, align: 'start' },
    { id: 'UBERON_0002106', lx: 84, ly: 78, align: 'start' },
    { id: 'UBERON_0002113', lx: 22, ly: 78, align: 'end' },
    { id: 'UBERON_0001155', lx: 22, ly: 90, align: 'end' },
    { id: 'UBERON_0002108', lx: 84, ly: 90, align: 'start' },
    { id: 'UBERON_0001255', lx: 22, ly: 104, align: 'end' },
    { id: 'UBERON_0002367', lx: 84, ly: 106, align: 'start' },
    { id: 'UBERON_0001134', lx: 22, ly: 132, align: 'end' }
  ];

  const FEMALE_LABEL_ANCHORS = [
    { id: 'UBERON_0000955', lx: 84, ly: 12, align: 'start' },
    { id: 'UBERON_0002046', lx: 84, ly: 31, align: 'start' },
    { id: 'UBERON_0002048', lx: 84, ly: 48, align: 'start' },
    { id: 'UBERON_0000948', lx: 84, ly: 58, align: 'start' },
    { id: 'UBERON_0001103', lx: 22, ly: 60, align: 'end' },
    { id: 'UBERON_0002107', lx: 22, ly: 67, align: 'end' },
    { id: 'UBERON_0000945', lx: 84, ly: 70, align: 'start' },
    { id: 'UBERON_0002106', lx: 84, ly: 78, align: 'start' },
    { id: 'UBERON_0002113', lx: 22, ly: 78, align: 'end' },
    { id: 'UBERON_0001155', lx: 22, ly: 90, align: 'end' },
    { id: 'UBERON_0002108', lx: 84, ly: 90, align: 'start' },
    { id: 'UBERON_0000992', lx: 22, ly: 100, align: 'end' },
    { id: 'UBERON_0000995', lx: 84, ly: 101, align: 'start' },
    { id: 'UBERON_0000002', lx: 84, ly: 109, align: 'start' },
    { id: 'UBERON_0001255', lx: 22, ly: 109, align: 'end' },
    { id: 'UBERON_0001134', lx: 22, ly: 132, align: 'end' }
  ];

  // Merge all ontology entries (male, female, brain)
  const ANATOMY_DB = Object.assign(
    {},
    global.ANATOMY_BRAIN_DATA || {},
    global.ANATOMY_MALE_VISCERA || {},
    global.ANATOMY_MALE_SYSTEMS || {},
    global.ANATOMY_FEMALE_DATA || {}
  );

  // Merge all English medical reference overlays
  const ANATOMY_EN_DB = Object.assign(
    {},
    global.ANATOMY_EN_BRAIN || {},
    global.ANATOMY_EN_MALE_VISCERA || {},
    global.ANATOMY_EN_MALE_SYSTEMS || {},
    global.ANATOMY_EN_FEMALE || {}
  );
  const EN_BRAIN_META = global.ANATOMY_EN_BRAIN_META || {};
  const EN_MUSCULAR = global.ANATOMY_EN_MUSCULAR || {};
  const EN_QUIZ = global.ANATOMY_EN_QUIZ || {};

  const I18N = global.ATLAS_I18N;
  const AudioFX = global.TactileAudio;
  const QUIZ_BANK = global.ANATOMY_QUIZ_BANK || [];
  const LOCATE_POOL = global.ANATOMY_LOCATE_POOL || { male: [], female: [], brain: [] };

  const state = {
    lang: I18N ? I18N.detectInitialLang() : 'zh',
    plate: 'male',
    selectedId: 'UBERON_0000948',
    hoveredId: null,
    activeTab: 'overview',
    systemFilter: 'all',
    searchQuery: '',
    atlasTint: true,
    showLabels: { male: false, female: false, brain: true },
    brainPlane: 'all',
    muscleRegion: 'trunk',
    // Pan & zoom per plate
    view: {
      male: { scale: 1, tx: 0, ty: 0 },
      female: { scale: 1, tx: 0, ty: 0 },
      brain: { scale: 1, tx: 0, ty: 0 }
    },
    // Quiz state
    quizMode: 'vignette', // 'vignette' | 'locate'
    quizIdx: 0,
    quizAnswered: false,
    quizChoice: null,
    quizScore: { correct: 0, total: 0 },
    locateActive: false,
    locateTargetId: null,
    locateFeedback: null,
    locateScore: { correct: 0, total: 0 }
  };

  // Registry of interactive SVG elements per plate: plate -> Map(id -> Element)
  const plateElements = {
    male: new Map(),
    female: new Map(),
    brain: new Map()
  };

  // Root-space SVG centroid metrics per plate: plate -> Map(id -> { cx, cy, w, h })
  const plateMetrics = {
    male: new Map(),
    female: new Map(),
    brain: new Map()
  };

  // Ordered list of all ontology IDs belonging to each plate
  const plateIds = {
    male: [],
    female: [],
    brain: []
  };

  function L(key) {
    const dict = (I18N && I18N.UI_STRINGS[state.lang]) || (I18N && I18N.UI_STRINGS.zh) || {};
    const val = dict[key];
    if (typeof val === 'function') {
      return val.apply(null, Array.prototype.slice.call(arguments, 1));
    }
    return val !== undefined ? val : key;
  }

  function getItemPrimaryName(item) {
    if (!item) return '';
    return state.lang === 'en' ? item.nameEn : item.nameZh;
  }

  function getItemSecondaryName(item) {
    if (!item) return '';
    return state.lang === 'en' ? item.nameZh : item.nameEn;
  }

  function getLocalizedItem(rawItem) {
    if (!rawItem || state.lang !== 'en') return rawItem;
    const en = ANATOMY_EN_DB[rawItem.id] || {};
    const enBrain = EN_BRAIN_META[rawItem.id] || {};
    const enMusc = EN_MUSCULAR[rawItem.id] || null;
    return Object.assign({}, rawItem, en, {
      brodmann: enBrain.brodmann || rawItem.brodmann,
      tracts: enBrain.tracts || rawItem.tracts,
      neurotransmitters: enBrain.transmitters || rawItem.neurotransmitters,
      muscularDetail: enMusc || rawItem.muscularDetail
    });
  }

  function getCategoryList(plateName) {
    return plateName === 'brain' ? BRAIN_REGIONS_META : SYSTEMS_META;
  }

  function getCategoryLabel(cat, plateName) {
    if (state.lang !== 'en' || !I18N) return cat.zh;
    return plateName === 'brain'
      ? (I18N.BRAIN_REGION_EN_MAP[cat.id] || cat.zh)
      : (I18N.SYSTEM_EN_MAP[cat.id] || cat.zh);
  }

  function getItemCategory(item, plateName) {
    if (!item) return '';
    return plateName === 'brain' ? (item.brainRegion || 'cortex') : item.system;
  }

  function getItemCategoryZh(item, plateName) {
    if (!item) return '';
    if (state.lang === 'en' && I18N) {
      if (plateName === 'brain') {
        return I18N.BRAIN_REGION_EN_MAP[item.brainRegion || 'cortex'] || item.brainRegionZh || item.systemZh;
      }
      return I18N.SYSTEM_FULL_EN_MAP[item.system] || item.systemZh;
    }
    return plateName === 'brain' ? (item.brainRegionZh || item.systemZh) : item.systemZh;
  }

  function getCategoryColor(catId, plateName) {
    return plateName === 'brain'
      ? (BRAIN_COLOR_MAP[catId] || '#8A7966')
      : (SYSTEM_COLOR_MAP[catId] || '#8A7966');
  }

  // DOM refs
  let dom = {};

  function init() {
    dom = {
      appShell: document.getElementById('app-shell'),
      mobileNavBtns: document.querySelectorAll('.mobile-nav-btn'),
      mnavPlate: document.getElementById('mnav-plate'),
      mnavIndex: document.getElementById('mnav-index'),
      mnavInspector: document.getElementById('mnav-inspector'),
      mobileSelName: document.getElementById('mobile-sel-name'),
      mobileSelMeta: document.getElementById('mobile-sel-meta'),
      mobileSelOpen: document.getElementById('mobile-sel-open'),
      plateBtns: document.querySelectorAll('.plate-btn'),
      langBtns: document.querySelectorAll('.lang-btn'),
      soundBtn: document.getElementById('btn-sound'),
      soundLabel: document.getElementById('sound-label'),
      searchInput: document.getElementById('search-input'),
      searchClear: document.getElementById('search-clear'),
      systemFilters: document.getElementById('system-filters'),
      structureList: document.getElementById('structure-list'),
      indexCount: document.getElementById('index-count'),
      plateTag: document.getElementById('plate-tag'),
      plateTitle: document.getElementById('plate-title'),
      plateCount: document.getElementById('plate-count'),
      plateCaption: document.getElementById('plate-caption'),
      btnTint: document.getElementById('btn-tint'),
      btnLabels: document.getElementById('btn-labels'),
      brainPlaneBar: document.getElementById('brain-plane-bar'),
      planeChips: document.querySelectorAll('.plane-chip'),
      viewport: document.getElementById('viewport'),
      panZoomLayer: document.getElementById('pan-zoom-layer'),
      stageMale: document.querySelector('.plate-stage[data-plate="male"]'),
      stageFemale: document.querySelector('.plate-stage[data-plate="female"]'),
      stageBrain: document.querySelector('.plate-stage[data-plate="brain"]'),
      zoomIn: document.getElementById('zoom-in'),
      zoomOut: document.getElementById('zoom-out'),
      zoomReset: document.getElementById('zoom-reset'),
      zoomReadout: document.getElementById('zoom-readout'),
      callout: document.getElementById('hover-callout'),
      calloutZh: document.getElementById('callout-zh'),
      calloutEn: document.getElementById('callout-en'),
      calloutId: document.getElementById('callout-id'),
      calloutSys: document.getElementById('callout-sys'),
      specId: document.getElementById('spec-id'),
      specSys: document.getElementById('spec-sys'),
      specZh: document.getElementById('spec-zh'),
      specEn: document.getElementById('spec-en'),
      specLatin: document.getElementById('spec-latin'),
      tabBtns: document.querySelectorAll('.tab-btn'),
      panelBody: document.getElementById('panel-body'),
      locateBanner: document.getElementById('locate-banner'),
      locatePrompt: document.getElementById('locate-prompt'),
      locateSkip: document.getElementById('locate-skip'),
      locateExit: document.getElementById('locate-exit')
    };

    // Initialize all embedded SVGs (critical: remove visibility:hidden & apply default fill/stroke FIRST)
    setupSvgPlate('male', dom.stageMale.querySelector('svg'));
    setupSvgPlate('female', dom.stageFemale.querySelector('svg'));
    setupSvgPlate('brain', dom.stageBrain.querySelector('svg'));

    // Populate plateIds from ANATOMY_DB after SVG discovery attaches shared female entries
    Object.values(ANATOMY_DB).forEach((item) => {
      if (item.plates.includes('male')) plateIds.male.push(item.id);
      if (item.plates.includes('female')) plateIds.female.push(item.id);
      if (item.plates.includes('brain')) plateIds.brain.push(item.id);
    });

    dom.stageMale.classList.toggle('atlas-tint-on', state.atlasTint);
    dom.stageFemale.classList.toggle('atlas-tint-on', state.atlasTint);
    dom.stageBrain.classList.toggle('atlas-tint-on', state.atlasTint);

    bindControls();
    applyStaticLanguage();
    renderSystemFilters();
    switchPlate('male', false);
  }

  function applyStaticLanguage() {
    document.documentElement.lang = state.lang === 'en' ? 'en' : 'zh-CN';
    document.title = L('pageTitle');

    dom.langBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === state.lang);
    });

    const plateLabels = {
      male: L('plateMaleBtn'),
      female: L('plateFemaleBtn'),
      brain: L('plateBrainBtn')
    };
    dom.plateBtns.forEach((btn) => {
      const p = btn.getAttribute('data-plate');
      const spans = btn.querySelectorAll('span');
      if (spans.length >= 2 && plateLabels[p]) {
        spans[1].textContent = plateLabels[p];
      }
    });

    dom.soundBtn.title = L('soundTitle');
    dom.soundLabel.textContent = dom.soundBtn.classList.contains('muted') ? L('soundOff') : L('soundOn');
    dom.searchInput.placeholder = L('searchPlaceholder');
    dom.btnTint.textContent = L('tintBtn');
    dom.btnTint.title = L('tintTitle');
    dom.btnLabels.textContent = L('labelsBtn');
    dom.btnLabels.title = L('labelsTitle');

    const planeMap = {
      all: L('planeAll'),
      ventral: L('planeVentral'),
      axial: L('planeAxial'),
      sagittal: L('planeSagittal'),
      lateral: L('planeLateral')
    };
    dom.planeChips.forEach((btn) => {
      const p = btn.getAttribute('data-plane');
      if (planeMap[p]) btn.textContent = planeMap[p];
    });

    dom.locateSkip.textContent = L('locateSkip');
    dom.locateExit.textContent = L('locateExit');
    dom.zoomReset.textContent = L('zoomReset');

    const tabMap = {
      overview: L('tabOverview'),
      physiology: L('tabPhysiology'),
      clinical: L('tabClinical'),
      quiz: L('tabQuiz')
    };
    dom.tabBtns.forEach((btn) => {
      const tb = btn.getAttribute('data-tab');
      if (tabMap[tb]) btn.textContent = tabMap[tb];
    });

    if (dom.mnavPlate) dom.mnavPlate.textContent = L('mobileNavPlate');
    if (dom.mnavIndex) dom.mnavIndex.textContent = L('mobileNavIndex');
    if (dom.mnavInspector) dom.mnavInspector.textContent = L('mobileNavDetails');
    if (dom.mobileSelOpen) dom.mobileSelOpen.textContent = L('mobileOpenDetails');
  }

  function isMobileViewport() {
    return window.innerWidth <= 880;
  }

  function setMobileView(view) {
    if (!dom.appShell) return;
    dom.appShell.setAttribute('data-mobile-view', view);
    dom.mobileNavBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-mview') === view);
    });
  }

  function setLanguage(lang) {
    if (lang !== 'en' && lang !== 'zh') return;
    if (lang === state.lang) return;
    state.lang = lang;
    if (I18N) I18N.saveLang(lang);
    AudioFX.tab();
    applyStaticLanguage();
    updatePlateHeaderText(state.plate);
    const brainSvg = dom.stageBrain ? dom.stageBrain.querySelector('svg') : null;
    if (brainSvg) injectBrainPlaneAnnotations(brainSvg);
    renderSystemFilters();
    renderStructureList();
    renderSpecimenHeader();
    renderInspectorBody();
    renderSvgCalloutLabels(state.plate);
    if (state.locateActive && state.locateTargetId) {
      const target = ANATOMY_DB[state.locateTargetId];
      if (target) {
        dom.locatePrompt.innerHTML = L('locatePromptHtml', escapeHtml(getItemPrimaryName(target)), escapeHtml(getItemSecondaryName(target)));
      }
    }
  }

  function getPlateStage(plateName) {
    if (plateName === 'female') return dom.stageFemale;
    if (plateName === 'brain') return dom.stageBrain;
    return dom.stageMale;
  }

  /**
   * Critical SVG initialization:
   * 1. Remove any visibility="hidden" attributes or inline visibility:hidden styles.
   * 2. Apply default warm archival fill & stroke to all LAYER_EFO elements BEFORE any other styling.
   * 3. Hide duplicate <use> aliases cleanly so they never block primary geometry or cross-reference across SVGs.
   * 4. Sort LAYER_EFO children by bounding-box area descending so smaller nested organs sit on top.
   */
  function setupSvgPlate(plateName, svgEl) {
    if (!svgEl) return;

    // Step 1: Explicitly remove visibility:hidden across all nodes in the SVG
    const allNodes = svgEl.querySelectorAll('*');
    for (let i = 0; i < allNodes.length; i++) {
      const node = allNodes[i];
      if (node.getAttribute('visibility') === 'hidden') {
        node.removeAttribute('visibility');
      }
      if (node.style && node.style.visibility === 'hidden') {
        node.style.visibility = '';
      }
    }

    // Refine LAYER_OUTLINE to warm archival engraving tone
    const outlineLayer = svgEl.querySelector('[id="LAYER_OUTLINE"]');
    if (outlineLayer) {
      outlineLayer.style.pointerEvents = 'none';
      const outlineShapes = outlineLayer.querySelectorAll('path, circle, ellipse, rect, polygon, polyline, line');
      for (let i = 0; i < outlineShapes.length; i++) {
        const s = outlineShapes[i];
        const computedFill = s.style.fill || s.getAttribute('fill') || '';
        const computedStroke = s.style.stroke || s.getAttribute('stroke') || '';
        if (computedStroke && computedStroke !== 'none') {
          s.style.stroke = '#4A4136';
          s.style.strokeOpacity = '0.78';
        }
        if (computedFill && computedFill !== 'none') {
          // Tint dark black/grey fills to warm archival sepia-stone
          if (/^#?(000|111|222|333|444|555|666|777|888|999|aaa|bbb|ccc|ddd|eee|fff)/i.test(computedFill) ||
              computedFill.includes('rgb(') || computedFill === 'black') {
            s.style.fill = '#D7CEBE';
            s.style.fillOpacity = '0.42';
          }
        }
      }
    }

    // Step 2: Apply default fill and stroke FIRST to LAYER_EFO elements before any other styles
    const efoLayer = svgEl.querySelector('[id="LAYER_EFO"]');
    if (!efoLayer) return;

    const efoChildren = Array.from(efoLayer.children);
    const sortableEntries = [];

    efoChildren.forEach((child) => {
      const id = child.getAttribute('id');
      if (!id) return;

      // Hide <use> alias overlays cleanly (still accessible via index/search/cross-links)
      if (child.tagName.toLowerCase() === 'use') {
        if (ANATOMY_DB[id] && !ANATOMY_DB[id].plates.includes(plateName)) {
          ANATOMY_DB[id].plates.push(plateName);
        }
        child.style.display = 'none';
        child.style.pointerEvents = 'none';
        return;
      }

      if (!ANATOMY_DB[id]) return;
      if (!ANATOMY_DB[id].plates.includes(plateName)) {
        ANATOMY_DB[id].plates.push(plateName);
      }

      // Apply default fill and stroke FIRST (overriding SVG's fill:none;stroke:none)
      applyDefaultRegionStyle(child);
      child.classList.add('efo-region');
      child.setAttribute('data-ontology-id', id);
      const catId = getItemCategory(ANATOMY_DB[id], plateName);
      child.style.setProperty('--sys-color', getCategoryColor(catId, plateName));

      plateElements[plateName].set(id, child);

      // Attach pointer events
      child.addEventListener('pointerenter', (e) => onRegionEnter(id, e));
      child.addEventListener('pointermove', (e) => onRegionMove(e));
      child.addEventListener('pointerleave', () => onRegionLeave(id));
      child.addEventListener('click', (e) => onRegionClick(id, e));

      sortableEntries.push(child);
    });

    // Step 4: Sort by rendered screen area descending (largest in back, smallest on top for crisp hit-testing)
    // Temporarily ensure stage is measurable if hidden
    const stage = getPlateStage(plateName);
    const wasActive = stage.classList.contains('active');
    if (!wasActive) {
      stage.style.visibility = 'hidden';
      stage.style.display = 'flex';
    }

    const svgRect = svgEl.getBoundingClientRect();
    const vb = svgEl.viewBox.baseVal;
    const withArea = sortableEntries.map((el) => {
      let area = 0;
      try {
        const r = el.getBoundingClientRect();
        area = r.width * r.height;
        if (svgRect.width > 0 && svgRect.height > 0 && vb && vb.width > 0) {
          const x = ((r.left - svgRect.left) / svgRect.width) * vb.width;
          const y = ((r.top - svgRect.top) / svgRect.height) * vb.height;
          const w = (r.width / svgRect.width) * vb.width;
          const h = (r.height / svgRect.height) * vb.height;
          plateMetrics[plateName].set(el.getAttribute('id'), {
            cx: x + w / 2,
            cy: y + h / 2,
            w,
            h
          });
        }
      } catch (_) {
        area = 1000;
      }
      return { el, area };
    });

    withArea.sort((a, b) => b.area - a.area);
    withArea.forEach((item) => efoLayer.appendChild(item.el));

    if (plateName === 'brain') {
      injectBrainPlaneAnnotations(svgEl);
    }

    if (!wasActive) {
      stage.style.display = '';
      stage.style.visibility = '';
    }
  }

  function injectBrainPlaneAnnotations(svgEl) {
    const prev = svgEl.querySelector('.atlas-plane-overlay');
    if (prev) prev.remove();
    const ns = 'http://www.w3.org/2000/svg';
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('class', 'atlas-plane-overlay');

    // Subtle hairline quadrant cross-dividers
    const mkLine = (x1, y1, x2, y2) => {
      const l = document.createElementNS(ns, 'line');
      l.setAttribute('x1', x1);
      l.setAttribute('y1', y1);
      l.setAttribute('x2', x2);
      l.setAttribute('y2', y2);
      l.setAttribute('stroke', '#C8BCA8');
      l.setAttribute('stroke-width', '0.24');
      l.setAttribute('stroke-dasharray', '1.2 1.2');
      l.setAttribute('stroke-opacity', '0.68');
      return l;
    };
    g.appendChild(mkLine(71.8, 2, 71.8, 120));
    g.appendChild(mkLine(2, 63.2, 141.5, 63.2));

    const planes = state.lang === 'en'
      ? [
        { x: -7, y: 2.5, en: 'I · VENTRAL VIEW', zh: 'Brainstem & Cranial Base' },
        { x: 75, y: 2.5, en: 'II · AXIAL SECTION', zh: 'Deep Basal Ganglia' },
        { x: -7, y: 66.8, en: 'III · MIDSAGITTAL', zh: 'Limbic & Diencephalon' },
        { x: 75, y: 66.8, en: 'IV · LATERAL VIEW', zh: 'Cortical Lobes' }
      ]
      : [
        { x: -7, y: 2.5, en: 'I · VENTRAL VIEW', zh: '腹侧面观 · 脑干与颅底' },
        { x: 75, y: 2.5, en: 'II · AXIAL SECTION', zh: '水平切面 · 深部基底核' },
        { x: -7, y: 66.8, en: 'III · MIDSAGITTAL', zh: '正中矢状面 · 边缘与间脑' },
        { x: 75, y: 66.8, en: 'IV · LATERAL VIEW', zh: '背外侧面观 · 皮质脑叶' }
      ];

    planes.forEach((p) => {
      const tEn = document.createElementNS(ns, 'text');
      tEn.setAttribute('x', p.x);
      tEn.setAttribute('y', p.y);
      tEn.setAttribute('class', 'atlas-plane-label-en');
      tEn.textContent = p.en;
      g.appendChild(tEn);

      const tZh = document.createElementNS(ns, 'text');
      tZh.setAttribute('x', p.x);
      tZh.setAttribute('y', p.y + 3.4);
      tZh.setAttribute('class', 'atlas-plane-label-zh');
      tZh.textContent = p.zh;
      g.appendChild(tZh);
    });

    svgEl.appendChild(g);
  }

  function renderSvgCalloutLabels(plateName) {
    const stage = getPlateStage(plateName);
    const svgEl = stage ? stage.querySelector('svg') : null;
    if (!svgEl) return;

    const existing = svgEl.querySelector('.atlas-labels-overlay');
    if (existing) existing.remove();

    if (!state.showLabels[plateName] || state.locateActive) return;

    const ns = 'http://www.w3.org/2000/svg';
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('class', 'atlas-labels-overlay');

    const anchors = plateName === 'brain'
      ? BRAIN_LABEL_ANCHORS
      : (plateName === 'female' ? FEMALE_LABEL_ANCHORS : MALE_LABEL_ANCHORS);
    const metrics = plateMetrics[plateName];
    const selectedVisual = resolveVisualId(state.selectedId);
    const hoveredVisual = state.hoveredId ? resolveVisualId(state.hoveredId) : null;

    anchors.forEach((a) => {
      const item = ANATOMY_DB[a.id];
      const m = metrics.get(a.id);
      if (!item || !m) return;

      // If filtering by system/brainRegion, only show matching labels
      if (state.systemFilter !== 'all' && getItemCategory(item, plateName) !== state.systemFilter) {
        return;
      }

      const isActive = a.id === selectedVisual || a.id === hoveredVisual;
      const cg = document.createElementNS(ns, 'g');
      cg.setAttribute('class', 'atlas-callout-group' + (isActive ? ' is-active' : ''));

      const rawLabel = getItemPrimaryName(item).replace(/\s*\(.*?\)/g, '');
      const labelText = state.lang === 'en' && rawLabel.length > 18 ? rawLabel.slice(0, 17) + '…' : rawLabel;
      const charW = state.lang === 'en' ? 1.28 : 2.15;
      const textWidth = Math.max(8, labelText.length * charW + 2.8);
      const boxH = 3.5;
      const boxX = a.align === 'end' ? a.lx - textWidth : a.lx;
      const boxY = a.ly - boxH / 2;
      const anchorEdgeX = a.align === 'end' ? boxX + textWidth : boxX;
      const elbowX = a.align === 'end' ? boxX - 1.5 : boxX + textWidth + 1.5;

      // Leader polyline from centroid (or explicit target tx/ty) to label edge
      const targetX = typeof a.tx === 'number' ? a.tx : m.cx;
      const targetY = typeof a.ty === 'number' ? a.ty : m.cy;
      const poly = document.createElementNS(ns, 'polyline');
      const connectX = a.align === 'end' ? boxX : boxX + textWidth;
      const midX = (targetX + connectX) / 2;
      poly.setAttribute('points', `${targetX.toFixed(1)},${targetY.toFixed(1)} ${midX.toFixed(1)},${a.ly.toFixed(1)} ${connectX.toFixed(1)},${a.ly.toFixed(1)}`);
      poly.setAttribute('class', 'atlas-callout-line');
      cg.appendChild(poly);

      // Anchor dot at structure centroid
      const dot = document.createElementNS(ns, 'circle');
      dot.setAttribute('cx', targetX.toFixed(1));
      dot.setAttribute('cy', targetY.toFixed(1));
      dot.setAttribute('r', isActive ? '0.85' : '0.55');
      dot.setAttribute('class', 'atlas-callout-dot');
      cg.appendChild(dot);

      // Clean archival label pill
      const rect = document.createElementNS(ns, 'rect');
      rect.setAttribute('x', boxX.toFixed(1));
      rect.setAttribute('y', boxY.toFixed(1));
      rect.setAttribute('width', textWidth.toFixed(1));
      rect.setAttribute('height', boxH.toFixed(1));
      rect.setAttribute('rx', '0.55');
      rect.setAttribute('class', 'atlas-callout-bg');
      cg.appendChild(rect);

      const text = document.createElementNS(ns, 'text');
      text.setAttribute('x', (boxX + textWidth / 2).toFixed(1));
      text.setAttribute('y', (a.ly + 0.78).toFixed(1));
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('class', 'atlas-callout-text');
      text.textContent = labelText;
      cg.appendChild(text);

      g.appendChild(cg);
    });

    svgEl.appendChild(g);
  }

  function applyDefaultRegionStyle(rootEl) {
    const paint = (el) => {
      el.style.fill = '#B49A78';
      el.style.fillOpacity = '0.16';
      el.style.stroke = '#6E5D49';
      el.style.strokeOpacity = '0.42';
      el.style.strokeWidth = '0.85px';
      el.style.vectorEffect = 'non-scaling-stroke';
    };

    paint(rootEl);
    const descendants = rootEl.querySelectorAll('path, circle, ellipse, rect, polygon, polyline');
    for (let i = 0; i < descendants.length; i++) {
      paint(descendants[i]);
    }
  }

  // ==================== Interaction Handlers ====================
  let dragState = { active: false, moved: false, startX: 0, startY: 0, origTx: 0, origTy: 0 };

  function bindControls() {
    dom.plateBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-plate');
        if (target && target !== state.plate) {
          AudioFX.plate();
          switchPlate(target, true);
        }
      });
    });

    dom.langBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setLanguage(btn.getAttribute('data-lang'));
      });
    });

    dom.soundBtn.addEventListener('click', () => {
      const muted = AudioFX.toggleMute();
      dom.soundBtn.classList.toggle('muted', muted);
      dom.soundLabel.textContent = muted ? L('soundOff') : L('soundOn');
    });

    dom.btnTint.addEventListener('click', () => {
      AudioFX.zoom();
      state.atlasTint = !state.atlasTint;
      dom.btnTint.classList.toggle('active', state.atlasTint);
      dom.stageMale.classList.toggle('atlas-tint-on', state.atlasTint);
      dom.stageFemale.classList.toggle('atlas-tint-on', state.atlasTint);
      dom.stageBrain.classList.toggle('atlas-tint-on', state.atlasTint);
    });

    dom.btnLabels.addEventListener('click', () => {
      AudioFX.zoom();
      state.showLabels[state.plate] = !state.showLabels[state.plate];
      dom.btnLabels.classList.toggle('active', state.showLabels[state.plate]);
      renderSvgCalloutLabels(state.plate);
    });

    dom.planeChips.forEach((btn) => {
      btn.addEventListener('click', () => {
        const plane = btn.getAttribute('data-plane');
        if (plane) {
          AudioFX.zoom();
          focusBrainPlane(plane);
        }
      });
    });

    dom.searchInput.addEventListener('input', () => {
      state.searchQuery = dom.searchInput.value.trim();
      dom.searchClear.classList.toggle('visible', state.searchQuery.length > 0);
      renderStructureList();
    });

    dom.searchClear.addEventListener('click', () => {
      dom.searchInput.value = '';
      state.searchQuery = '';
      dom.searchClear.classList.remove('visible');
      renderStructureList();
      dom.searchInput.focus();
    });

    dom.tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        if (tab && tab !== state.activeTab) {
          AudioFX.tab();
          state.activeTab = tab;
          updateTabUI();
          renderInspectorBody();
        }
      });
    });

    // Zoom buttons
    dom.zoomIn.addEventListener('click', () => {
      AudioFX.zoom();
      adjustZoom(1.25);
    });
    dom.zoomOut.addEventListener('click', () => {
      AudioFX.zoom();
      adjustZoom(0.8);
    });
    dom.zoomReset.addEventListener('click', () => {
      AudioFX.zoom();
      resetView();
    });

    // Wheel zoom
    dom.viewport.addEventListener('wheel', (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      adjustZoom(factor);
    }, { passive: false });

    // Pan dragging (mouse / stylus)
    dom.viewport.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch' || e.button !== 0) return;
      const v = state.view[state.plate];
      dragState = {
        active: true,
        moved: false,
        startX: e.clientX,
        startY: e.clientY,
        origTx: v.tx,
        origTy: v.ty
      };
      dom.viewport.classList.add('dragging');
    });

    window.addEventListener('pointermove', (e) => {
      if (!dragState.active || e.pointerType === 'touch') return;
      const dx = e.clientX - dragState.startX;
      const dy = e.clientY - dragState.startY;
      if (Math.hypot(dx, dy) > 4) {
        dragState.moved = true;
      }
      if (dragState.moved) {
        const v = state.view[state.plate];
        v.tx = dragState.origTx + dx;
        v.ty = dragState.origTy + dy;
        applyTransform();
      }
    });

    window.addEventListener('pointerup', (e) => {
      if (dragState.active && e.pointerType !== 'touch') {
        dragState.active = false;
        dom.viewport.classList.remove('dragging');
        setTimeout(() => { dragState.moved = false; }, 30);
      }
    });

    // Mobile touch gestures: single-finger pan + two-finger pinch-to-zoom
    let touchState = { mode: null, startX: 0, startY: 0, origTx: 0, origTy: 0, startDist: 0, origScale: 1 };
    dom.viewport.addEventListener('touchstart', (e) => {
      const v = state.view[state.plate];
      if (e.touches.length === 1) {
        touchState = {
          mode: 'pan',
          startX: e.touches[0].clientX,
          startY: e.touches[0].clientY,
          origTx: v.tx,
          origTy: v.ty,
          startDist: 0,
          origScale: v.scale
        };
        dragState.moved = false;
      } else if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        touchState = {
          mode: 'pinch',
          startX: (e.touches[0].clientX + e.touches[1].clientX) / 2,
          startY: (e.touches[0].clientY + e.touches[1].clientY) / 2,
          origTx: v.tx,
          origTy: v.ty,
          startDist: Math.hypot(dx, dy) || 1,
          origScale: v.scale
        };
        dragState.moved = true;
      }
    }, { passive: true });

    dom.viewport.addEventListener('touchmove', (e) => {
      if (!touchState.mode) return;
      const v = state.view[state.plate];
      if (touchState.mode === 'pan' && e.touches.length === 1) {
        const dx = e.touches[0].clientX - touchState.startX;
        const dy = e.touches[0].clientY - touchState.startY;
        if (Math.hypot(dx, dy) > 6) {
          dragState.moved = true;
        }
        if (dragState.moved) {
          e.preventDefault();
          v.tx = touchState.origTx + dx;
          v.ty = touchState.origTy + dy;
          applyTransform();
        }
      } else if (touchState.mode === 'pinch' && e.touches.length === 2) {
        e.preventDefault();
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy) || 1;
        const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        v.scale = Math.min(4.5, Math.max(0.75, touchState.origScale * (dist / touchState.startDist)));
        v.tx = touchState.origTx + (midX - touchState.startX);
        v.ty = touchState.origTy + (midY - touchState.startY);
        applyTransform();
      }
    }, { passive: false });

    dom.viewport.addEventListener('touchend', (e) => {
      if (e.touches.length === 0) {
        touchState.mode = null;
        setTimeout(() => { dragState.moved = false; }, 40);
      }
    }, { passive: true });

    // Mobile bottom navigation & quick-inspect bar
    dom.mobileNavBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const view = btn.getAttribute('data-mview');
        if (view) {
          AudioFX.tab();
          setMobileView(view);
        }
      });
    });

    if (dom.mobileSelOpen) {
      dom.mobileSelOpen.addEventListener('click', () => {
        AudioFX.tab();
        setMobileView('inspector');
      });
    }

    // Locate banner controls
    dom.locateSkip.addEventListener('click', () => {
      AudioFX.tab();
      nextLocateQuestion();
    });
    dom.locateExit.addEventListener('click', () => {
      AudioFX.tab();
      stopLocateChallenge();
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (document.activeElement === dom.searchInput) {
        if (e.key === 'Escape') {
          dom.searchInput.blur();
        }
        return;
      }
      if (e.key === '/') {
        e.preventDefault();
        dom.searchInput.focus();
      } else if (e.key === 'm' || e.key === 'M') {
        dom.soundBtn.click();
      } else if (e.key === 'c' || e.key === 'C') {
        dom.btnTint.click();
      } else if (e.key === 'l' || e.key === 'L') {
        dom.btnLabels.click();
      } else if (e.key === '0') {
        AudioFX.zoom();
        resetView();
      } else if (e.key === 'Escape' && state.locateActive) {
        stopLocateChallenge();
      }
    });
  }

  function onRegionEnter(id, e) {
    if (dragState.moved || (e && e.pointerType === 'touch')) return;
    state.hoveredId = id;
    AudioFX.hover();
    syncSvgStates();

    // During Locate-Quiz, hide structure name in tooltip so user genuinely tests themselves
    if (state.locateActive) {
      dom.calloutZh.textContent = L('hoverLocateZh');
      dom.calloutEn.textContent = L('hoverLocateEn');
      dom.calloutId.textContent = 'LOCATE MODE';
      dom.calloutSys.textContent = '';
    } else {
      const item = ANATOMY_DB[id];
      if (!item) return;
      dom.calloutZh.textContent = getItemPrimaryName(item);
      dom.calloutEn.textContent = getItemSecondaryName(item);
      dom.calloutId.textContent = item.id;
      dom.calloutSys.textContent = getItemCategoryZh(item, state.plate);
    }
    dom.callout.classList.add('visible');
    positionCallout(e);
  }

  function onRegionMove(e) {
    if (!dom.callout.classList.contains('visible')) return;
    positionCallout(e);
  }

  function onRegionLeave(id) {
    if (state.hoveredId === id) {
      state.hoveredId = null;
      syncSvgStates();
    }
    dom.callout.classList.remove('visible');
  }

  function positionCallout(e) {
    const pad = 16;
    const rect = dom.callout.getBoundingClientRect();
    let x = e.clientX + pad;
    let y = e.clientY + pad;
    if (x + rect.width > window.innerWidth - 12) {
      x = e.clientX - rect.width - pad;
    }
    if (y + rect.height > window.innerHeight - 12) {
      y = e.clientY - rect.height - pad;
    }
    dom.callout.style.left = x + 'px';
    dom.callout.style.top = y + 'px';
  }

  function onRegionClick(id, e) {
    if (dragState.moved) return;
    e.stopPropagation();

    if (state.locateActive) {
      handleLocateAnswer(id);
      return;
    }

    selectStructure(id, { playSound: true, scrollIndex: true });
  }

  // ==================== Plate & Selection Logic ====================
  function switchPlate(plateName, autoSelectDefault) {
    state.plate = plateName;
    if (state.locateActive) {
      stopLocateChallenge();
    }

    dom.plateBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-plate') === plateName);
    });

    dom.stageMale.classList.toggle('active', plateName === 'male');
    dom.stageFemale.classList.toggle('active', plateName === 'female');
    dom.stageBrain.classList.toggle('active', plateName === 'brain');
    dom.brainPlaneBar.classList.toggle('visible', plateName === 'brain');
    dom.btnLabels.classList.toggle('active', state.showLabels[plateName]);
    dom.btnTint.classList.toggle('active', state.atlasTint);

    updatePlateHeaderText(plateName);

    state.systemFilter = 'all';
    renderSystemFilters();
    applyTransform();

    // Ensure selectedId exists on the active plate
    if (autoSelectDefault || !plateIds[plateName].includes(state.selectedId)) {
      state.selectedId = PLATE_META[plateName].defaultId;
    }

    renderStructureList();
    selectStructure(state.selectedId, { playSound: false, scrollIndex: false });
    renderSvgCalloutLabels(plateName);
  }

  function updatePlateHeaderText(plateName) {
    const meta = PLATE_META[plateName];
    dom.plateTag.textContent = meta.tag;
    dom.plateTitle.textContent = plateName === 'brain'
      ? L('plateBrainTitle')
      : (plateName === 'female' ? L('plateFemaleTitle') : L('plateMaleTitle'));
    dom.plateCaption.textContent = plateName === 'brain' ? L('plateBrainCaption') : L('plateBodyCaption');
    dom.plateCount.textContent = plateName === 'brain'
      ? L('plateBrainCount', plateIds[plateName].length)
      : L('plateBodyCount', plateIds[plateName].length);
  }

  function selectStructure(id, opts) {
    const options = opts || {};
    const item = ANATOMY_DB[id];
    if (!item) return;

    // Auto-switch plate if structure only lives on the other plate
    if (!item.plates.includes(state.plate)) {
      const nextPlate = item.plates[0];
      switchPlate(nextPlate, false);
    }

    state.selectedId = id;
    if (options.playSound) {
      AudioFX.select();
    }

    syncSvgStates();
    updateIndexSelection(options.scrollIndex);
    renderSpecimenHeader();
    renderInspectorBody();
  }

  function resolveVisualId(id) {
    const item = ANATOMY_DB[id];
    if (item && item.aliasOf && plateElements[state.plate].has(item.aliasOf)) {
      return item.aliasOf;
    }
    return id;
  }

  function syncSvgStates() {
    const map = plateElements[state.plate];
    const selectedVisual = resolveVisualId(state.selectedId);
    const hoveredVisual = state.hoveredId ? resolveVisualId(state.hoveredId) : null;
    const filterSys = state.systemFilter;

    map.forEach((el, id) => {
      const item = ANATOMY_DB[id];
      const isSelected = !state.locateActive && id === selectedVisual;
      const isHovered = id === hoveredVisual;
      const hasFilter = filterSys !== 'all';
      const matchesFilter = hasFilter && item && getItemCategory(item, state.plate) === filterSys;

      el.classList.toggle('is-selected', isSelected);
      el.classList.toggle('is-hovered', isHovered && !isSelected);
      el.classList.toggle('is-system-match', matchesFilter && !isSelected && !isHovered);
      el.classList.toggle('is-dimmed', hasFilter && !matchesFilter && !isSelected && !isHovered);
      if (!state.locateActive) {
        el.classList.remove('is-quiz-correct');
      }
    });

    renderSvgCalloutLabels(state.plate);
  }

  // ==================== Pan & Zoom & Brain 4-Plane Focus ====================
  function focusBrainPlane(plane) {
    if (state.plate !== 'brain') {
      switchPlate('brain', false);
    }
    state.brainPlane = plane;
    dom.planeChips.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-plane') === plane);
    });

    if (plane === 'all') {
      state.view.brain = { scale: 1, tx: 0, ty: 0 };
      applyTransform();
      return;
    }

    const rect = dom.viewport.getBoundingClientRect();
    const scale = 1.95;
    // Offset toward the target quadrant (scaled from center)
    const offsetX = rect.width * 0.22 * scale;
    const offsetY = rect.height * 0.21 * scale;
    const offsets = {
      ventral: { tx: offsetX, ty: offsetY },
      axial: { tx: -offsetX, ty: offsetY },
      sagittal: { tx: offsetX, ty: -offsetY },
      lateral: { tx: -offsetX, ty: -offsetY }
    };
    const target = offsets[plane] || { tx: 0, ty: 0 };
    state.view.brain = { scale, tx: Math.round(target.tx), ty: Math.round(target.ty) };
    applyTransform();
  }

  function adjustZoom(factor) {
    const v = state.view[state.plate];
    v.scale = Math.min(4.5, Math.max(0.75, v.scale * factor));
    applyTransform();
  }

  function resetView() {
    state.view[state.plate] = { scale: 1, tx: 0, ty: 0 };
    if (state.plate === 'brain') {
      state.brainPlane = 'all';
      dom.planeChips.forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-plane') === 'all');
      });
    }
    applyTransform();
  }

  function applyTransform() {
    const v = state.view[state.plate];
    dom.panZoomLayer.style.transform = `translate(${v.tx}px, ${v.ty}px) scale(${v.scale})`;
    dom.zoomReadout.textContent = `${Math.round(v.scale * 100)}%`;
  }

  // ==================== Left Rail Rendering ====================
  function renderSystemFilters() {
    const ids = plateIds[state.plate];
    const presentCats = new Set(ids.map((id) => getItemCategory(ANATOMY_DB[id], state.plate)));
    const catList = getCategoryList(state.plate);
    const chips = catList.filter((s) => s.id === 'all' || presentCats.has(s.id));

    dom.systemFilters.innerHTML = chips.map((s) => {
      const active = state.systemFilter === s.id ? 'active' : '';
      const dot = s.id === 'all'
        ? ''
        : `<span class="sys-dot" style="background:${s.color}"></span>`;
      return `<button type="button" class="sys-pill ${active}" data-sys="${s.id}">${dot}${escapeHtml(getCategoryLabel(s, state.plate))}</button>`;
    }).join('');

    dom.systemFilters.querySelectorAll('.sys-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.zoom();
        state.systemFilter = btn.getAttribute('data-sys');
        renderSystemFilters();
        renderStructureList();
        syncSvgStates();
      });
    });
  }

  function renderStructureList() {
    const ids = plateIds[state.plate];
    const q = state.searchQuery.toLowerCase();

    const filtered = ids
      .map((id) => ANATOMY_DB[id])
      .filter((item) => {
        if (state.systemFilter !== 'all' && getItemCategory(item, state.plate) !== state.systemFilter) return false;
        if (!q) return true;
        return (
          item.nameZh.toLowerCase().includes(q) ||
          item.nameEn.toLowerCase().includes(q) ||
          item.latin.toLowerCase().includes(q) ||
          item.id.toLowerCase().includes(q) ||
          item.systemZh.toLowerCase().includes(q) ||
          (item.brainRegionZh && item.brainRegionZh.toLowerCase().includes(q)) ||
          (item.brodmann && item.brodmann.toLowerCase().includes(q))
        );
      });

    dom.indexCount.textContent = `${filtered.length} / ${ids.length}`;

    if (filtered.length === 0) {
      dom.structureList.innerHTML = `<div class="empty-list">${escapeHtml(L('emptySearch'))}</div>`;
      return;
    }

    // Group by active plate category (body system on male/female, neuroanatomical subdivision on brain)
    const groups = new Map();
    filtered.forEach((item) => {
      const catId = getItemCategory(item, state.plate);
      const catName = getItemCategoryZh(item, state.plate);
      const key = catId + '||' + catName;
      if (!groups.has(key)) groups.set(key, { catId, catName, items: [] });
      groups.get(key).items.push(item);
    });

    let html = '';
    groups.forEach(({ catId, catName, items }) => {
      const color = getCategoryColor(catId, state.plate);
      html += `<div class="structure-group-label"><span class="sys-dot" style="background:${color}"></span>${escapeHtml(catName)} · ${items.length}</div>`;
      items.forEach((item) => {
        const sel = item.id === state.selectedId ? 'selected' : '';
        const shortId = item.id.replace('UBERON_', 'UB:').replace('CL_', 'CL:');
        html += `
          <button type="button" class="structure-item ${sel}" data-id="${item.id}">
            <span class="structure-item-main">
              <span class="structure-item-zh">${escapeHtml(getItemPrimaryName(item))}</span>
              <span class="structure-item-en">${escapeHtml(getItemSecondaryName(item))}</span>
            </span>
            <span class="structure-item-id">${shortId}</span>
          </button>
        `;
      });
    });

    dom.structureList.innerHTML = html;
    dom.structureList.querySelectorAll('.structure-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        if (state.locateActive) {
          stopLocateChallenge();
        }
        selectStructure(id, { playSound: true, scrollIndex: false });
        if (isMobileViewport()) {
          setMobileView('plate');
        }
      });
    });
  }

  function updateIndexSelection(shouldScroll) {
    const buttons = dom.structureList.querySelectorAll('.structure-item');
    buttons.forEach((btn) => {
      const match = btn.getAttribute('data-id') === state.selectedId;
      btn.classList.toggle('selected', match);
      if (match && shouldScroll) {
        btn.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    });
  }

  // ==================== Right Rail: Tabbed Reference Panel ====================
  function updateTabUI() {
    dom.tabBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === state.activeTab);
    });
  }

  function renderSpecimenHeader() {
    const item = ANATOMY_DB[state.selectedId];
    if (!item) return;
    dom.specId.textContent = item.id;
    const sysLabel = getItemCategoryZh(item, state.plate === 'brain' ? 'male' : state.plate);
    const brainLabel = item.brainRegion ? getItemCategoryZh(item, 'brain') : '';
    dom.specSys.textContent = (state.plate === 'brain' && brainLabel)
      ? `${brainLabel} · ${sysLabel}`
      : sysLabel;
    dom.specZh.textContent = getItemPrimaryName(item);
    dom.specEn.textContent = getItemSecondaryName(item);
    dom.specLatin.textContent = item.latin;

    if (dom.mobileSelName) {
      dom.mobileSelName.textContent = getItemPrimaryName(item);
    }
    if (dom.mobileSelMeta) {
      dom.mobileSelMeta.textContent = `${dom.specSys.textContent} · ${item.id}`;
    }
  }

  function renderInspectorBody() {
    const rawItem = ANATOMY_DB[state.selectedId];
    if (!rawItem) return;
    const item = getLocalizedItem(rawItem);

    if (state.activeTab === 'overview') {
      renderOverviewTab(item);
    } else if (state.activeTab === 'physiology') {
      renderPhysiologyTab(item);
    } else if (state.activeTab === 'clinical') {
      renderClinicalTab(item);
    } else if (state.activeTab === 'quiz') {
      renderQuizTab();
    }
    dom.panelBody.scrollTop = 0;
  }

  function renderOverviewTab(item) {
    const aliasTarget = item.aliasOf && ANATOMY_DB[item.aliasOf];
    const aliasHtml = aliasTarget
      ? (state.lang === 'en'
        ? `<div class="alias-note">Plate mapping note: This ontology term shares anatomical geometry with <strong>${escapeHtml(aliasTarget.nameEn)}</strong> (${item.aliasOf}) on the current SVG.</div>`
        : `<div class="alias-note">图谱映射说明：该本体术语在当前 SVG 中与 <strong>${escapeHtml(aliasTarget.nameZh)}</strong> (${item.aliasOf}) 共享解剖区域轮廓。</div>`)
      : '';

    const metricsHtml = (item.metrics || []).map((m) => `
      <div class="metric-cell">
        <div class="metric-label">${escapeHtml(m.label)}</div>
        <div class="metric-value">${escapeHtml(m.value)}</div>
      </div>
    `).join('');

    const funcsHtml = (item.functions || []).map((f) => `<li>${escapeHtml(f)}</li>`).join('');

    const planeLabelMap = L('planeLabels') || {};
    const neuroViewLabel = state.lang === 'en'
      ? (planeLabelMap[item.brainView] || 'Brain Plate')
      : (item.brainViewZh || '脑图版');

    const neuroCardHtml = item.brainRegion
      ? `
        <div class="neuro-profile-card">
          <div class="neuro-profile-header">
            <span class="neuro-region-badge">
              <span class="sys-dot" style="background:${getCategoryColor(item.brainRegion, 'brain')}"></span>
              ${escapeHtml(getItemCategoryZh(item, 'brain'))}
            </span>
            <button type="button" class="plane-jump-btn" data-jump-plane="${escapeHtml(item.brainView || 'all')}">
              ${escapeHtml(L('jumpPlaneBtn'))} · ${escapeHtml(neuroViewLabel)}
            </button>
          </div>
          <div class="neuro-meta-row">
            <span class="neuro-meta-key">${escapeHtml(L('neuroBrodmann'))}</span>
            <span class="neuro-meta-val">${escapeHtml(item.brodmann || '—')}</span>
          </div>
          <div class="neuro-meta-row">
            <span class="neuro-meta-key">${escapeHtml(L('neuroTracts'))}</span>
            <span class="neuro-meta-val">${escapeHtml(item.tracts || '—')}</span>
          </div>
          <div class="neuro-meta-row">
            <span class="neuro-meta-key">${escapeHtml(L('neuroTransmitters'))}</span>
            <span class="neuro-meta-val">${escapeHtml(item.neurotransmitters || '—')}</span>
          </div>
        </div>
      `
      : '';

    dom.panelBody.innerHTML = `
      ${aliasHtml}
      ${neuroCardHtml}
      <section class="section-block">
        <h3 class="section-heading">${escapeHtml(L('secSummary'))}</h3>
        <p class="prose">${escapeHtml(item.summary)}</p>
      </section>

      <section class="section-block">
        <h3 class="section-heading">${escapeHtml(L('secTopography'))}</h3>
        <p class="prose-muted">${escapeHtml(item.location)}</p>
      </section>

      <section class="section-block">
        <h3 class="section-heading">${escapeHtml(L('secMetrics'))}</h3>
        <div class="metrics-grid">${metricsHtml}</div>
      </section>

      <section class="section-block">
        <h3 class="section-heading">${escapeHtml(L('secFunctions'))}</h3>
        <ul class="editorial-list">${funcsHtml}</ul>
      </section>
      ${renderMuscularOverviewExtra(item)}
    `;

    const jumpBtn = dom.panelBody.querySelector('[data-jump-plane]');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => {
        AudioFX.zoom();
        focusBrainPlane(jumpBtn.getAttribute('data-jump-plane'));
      });
    }

    dom.panelBody.querySelectorAll('.muscle-region-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const reg = btn.getAttribute('data-mregion');
        if (reg && reg !== state.muscleRegion) {
          AudioFX.tab();
          state.muscleRegion = reg;
          renderOverviewTab(item);
        }
      });
    });
  }

  function renderMuscularOverviewExtra(item) {
    const md = item.muscularDetail;
    if (!md) return '';

    if (md.muscleGroups) {
      const activeGroup = md.muscleGroups.find((g) => g.region === state.muscleRegion) || md.muscleGroups[0];
      const tabsHtml = md.muscleGroups.map((g) => {
        const active = g.region === activeGroup.region ? 'active' : '';
        const regLabel = g.regionEn || g.regionZh;
        return `<button type="button" class="muscle-region-btn ${active}" data-mregion="${g.region}">${escapeHtml(regLabel)} (${g.muscles.length})</button>`;
      }).join('');

      const cardsHtml = activeGroup.muscles.map((m) => `
        <div class="muscle-card">
          <div class="muscle-card-head">
            <span class="muscle-card-name">${escapeHtml(m.nameEn || m.nameZh)}</span>
            <span class="muscle-card-latin">${escapeHtml(m.latin)}</span>
          </div>
          <div class="muscle-meta-grid">
            <span class="muscle-meta-k">${escapeHtml(L('mOrigin'))}</span><span class="muscle-meta-v">${escapeHtml(m.origin)}</span>
            <span class="muscle-meta-k">${escapeHtml(L('mInsertion'))}</span><span class="muscle-meta-v">${escapeHtml(m.insertion)}</span>
            <span class="muscle-meta-k">${escapeHtml(L('mNerve'))}</span><span class="muscle-meta-v">${escapeHtml(m.nerve)}</span>
            <span class="muscle-meta-k">${escapeHtml(L('mAction'))}</span><span class="muscle-meta-v">${escapeHtml(m.action)}</span>
          </div>
        </div>
      `).join('');

      return `
        <section class="section-block">
          <h3 class="section-heading">${escapeHtml(L('secMuscleAtlas'))}</h3>
          <div class="muscle-region-tabs">${tabsHtml}</div>
          ${cardsHtml}
        </section>
      `;
    }

    if (md.smoothDistributions) {
      const cardsHtml = md.smoothDistributions.map((s) => `
        <div class="muscle-card">
          <div class="muscle-card-head">
            <span class="muscle-card-name">${escapeHtml(s.site)}</span>
          </div>
          <div class="muscle-meta-grid">
            <span class="muscle-meta-k">${escapeHtml(L('sReceptor'))}</span><span class="muscle-meta-v">${escapeHtml(s.receptor)}</span>
            <span class="muscle-meta-k">${escapeHtml(L('sRole'))}</span><span class="muscle-meta-v">${escapeHtml(s.role)}</span>
            <span class="muscle-meta-k">${escapeHtml(L('sDrugs'))}</span><span class="muscle-meta-v">${escapeHtml(s.drugs)}</span>
          </div>
        </div>
      `).join('');

      return `
        <section class="section-block">
          <h3 class="section-heading">${escapeHtml(L('secSmoothDist'))}</h3>
          ${cardsHtml}
        </section>
      `;
    }

    if (md.hiatusTable) {
      const hiatusRows = md.hiatusTable.map((h) => `
        <tr>
          <td class="td-strong">${escapeHtml(h.level)}</td>
          <td><div class="td-strong">${escapeHtml(h.name)}</div><div>${escapeHtml(h.structures)}</div></td>
          <td>${escapeHtml(h.phase)}</td>
        </tr>
      `).join('');

      const synRows = (md.respiratorySynergy || []).map((r) => `
        <div class="fact-row">
          <div class="fact-key">${escapeHtml(r.phase)}</div>
          <div class="fact-val">${escapeHtml(r.muscles)}</div>
        </div>
      `).join('');

      return `
        <section class="section-block">
          <h3 class="section-heading">${escapeHtml(L('secHiatus'))}</h3>
          <table class="ref-table">
            <thead><tr><th>${escapeHtml(L('thLevel'))}</th><th>${escapeHtml(L('thAperture'))}</th><th>${escapeHtml(L('thPhaseEffect'))}</th></tr></thead>
            <tbody>${hiatusRows}</tbody>
          </table>
        </section>
        <section class="section-block">
          <h3 class="section-heading">${escapeHtml(L('secRespSynergy'))}</h3>
          ${synRows}
        </section>
      `;
    }

    return '';
  }

  function renderPhysiologyTab(item) {
    const xrefs = (item.relatedIds || [])
      .filter((rid) => ANATOMY_DB[rid])
      .map((rid) => {
        const target = ANATOMY_DB[rid];
        const plateTag = target.plates.includes(state.plate)
          ? ''
          : (target.plates[0] === 'brain' ? L('plateTagBrain') : (target.plates[0] === 'female' ? L('plateTagFemale') : L('plateTagMale')));
        return `
          <button type="button" class="xref-btn" data-xref="${rid}">
            <span>${escapeHtml(getItemPrimaryName(target))}</span>
            ${plateTag ? `<span class="xref-plate">${escapeHtml(plateTag)}</span>` : ''}
          </button>
        `;
      }).join('');

    dom.panelBody.innerHTML = `
      <section class="section-block">
        <h3 class="section-heading">${escapeHtml(L('secMechanisms'))}</h3>
        <p class="prose">${escapeHtml(item.physiology)}</p>
      </section>

      <section class="section-block">
        <h3 class="section-heading">${escapeHtml(L('secMicroAnatomy'))}</h3>
        <div class="fact-row">
          <div class="fact-key">${escapeHtml(L('factBlood'))}</div>
          <div class="fact-val">${escapeHtml(item.bloodSupply)}</div>
        </div>
        <div class="fact-row">
          <div class="fact-key">${escapeHtml(L('factInnervation'))}</div>
          <div class="fact-val">${escapeHtml(item.innervation)}</div>
        </div>
        <div class="fact-row">
          <div class="fact-key">${escapeHtml(L('factHistology'))}</div>
          <div class="fact-val">${escapeHtml(item.histology)}</div>
        </div>
      </section>

      ${renderMuscularPhysiologyExtra(item)}

      <section class="section-block">
        <h3 class="section-heading">${escapeHtml(L('secXrefs'))}</h3>
        <div class="xref-list">${xrefs}</div>
      </section>
    `;

    dom.panelBody.querySelectorAll('.xref-btn, .ref-link-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rid = btn.getAttribute('data-xref');
        if (rid) selectStructure(rid, { playSound: true, scrollIndex: true });
      });
    });
  }

  function renderMuscularPhysiologyExtra(item) {
    const md = item.muscularDetail;
    if (!md) return '';

    let html = '';

    if (md.fiberTypes) {
      const rows = md.fiberTypes.map((f) => `
        <tr>
          <td class="td-strong">${escapeHtml(f.type)}</td>
          <td>${escapeHtml(f.speed)}</td>
          <td>${escapeHtml(f.metabolism)}</td>
          <td>${escapeHtml(f.fatigue)} · ${escapeHtml(f.examples)}</td>
        </tr>
      `).join('');
      html += `
        <section class="section-block">
          <h3 class="section-heading">${escapeHtml(L('secFiberTypes'))}</h3>
          <table class="ref-table">
            <thead><tr><th>${escapeHtml(L('thFiberType'))}</th><th>${escapeHtml(L('thSpeed'))}</th><th>${escapeHtml(L('thMetabolism'))}</th><th>${escapeHtml(L('thFatigue'))}</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </section>
      `;
    }

    if (md.tissueCompare) {
      const rows = md.tissueCompare.map((t) => {
        const label = t.id && ANATOMY_DB[t.id]
          ? `<button type="button" class="ref-link-btn" data-xref="${t.id}">${escapeHtml(t.name)}</button>`
          : `<span class="td-strong">${escapeHtml(t.name)}</span>`;
        return `
          <tr>
            <td>${label}</td>
            <td>${escapeHtml(t.striation)} · ${escapeHtml(t.cells)}</td>
            <td>${escapeHtml(t.control)}</td>
            <td>${escapeHtml(t.calcium)}</td>
          </tr>
        `;
      }).join('');
      html += `
        <section class="section-block">
          <h3 class="section-heading">${escapeHtml(L('secTissueCompare'))}</h3>
          <table class="ref-table">
            <thead><tr><th>${escapeHtml(L('thMuscleTissue'))}</th><th>${escapeHtml(L('thStriationCells'))}</th><th>${escapeHtml(L('thControl'))}</th><th>${escapeHtml(L('thCalcium'))}</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </section>
      `;
    }

    return html;
  }

  function renderClinicalTab(item) {
    const pathoHtml = (item.pathologies || []).map((p) => `
      <div class="pathology-card">
        <div class="pathology-name">${escapeHtml(p.name)}</div>
        <div class="pathology-note">${escapeHtml(p.note || p.desc || '')}</div>
      </div>
    `).join('');

    const clinicalSummaryHtml = item.clinicalSummary
      ? `
        <section class="section-block">
          <h3 class="section-heading">${state.lang === 'en' ? 'CLINICAL SIGNIFICANCE' : 'Clinical Significance · 临床关联要点'}</h3>
          <p class="prose">${escapeHtml(item.clinicalSummary)}</p>
        </section>
      `
      : '';

    const diagnosticsHtml = item.diagnostics
      ? `
        <section class="section-block">
          <h3 class="section-heading">${state.lang === 'en' ? 'DIAGNOSTICS & IMAGING' : 'Diagnostics & Exam · 影像与检查方法'}</h3>
          <div class="pearl-box">${escapeHtml(item.diagnostics)}</div>
        </section>
      `
      : `
        <section class="section-block">
          <h3 class="section-heading">${escapeHtml(L('secExamNote'))}</h3>
          <div class="pearl-box">${escapeHtml(L('examNoteText', getItemPrimaryName(item), item.id))}</div>
        </section>
      `;

    dom.panelBody.innerHTML = `
      ${clinicalSummaryHtml}
      <section class="section-block">
        <h3 class="section-heading">${escapeHtml(L('secClinical'))}</h3>
        ${pathoHtml}
      </section>
      ${diagnosticsHtml}
    `;
  }

  // ==================== Active Recall / Quiz Tab ====================
  function renderQuizTab() {
    const modeBtns = `
      <div class="quiz-mode-switch">
        <button type="button" class="quiz-mode-btn ${state.quizMode === 'vignette' ? 'active' : ''}" data-qmode="vignette">${escapeHtml(L('quizVignetteBtn'))}</button>
        <button type="button" class="quiz-mode-btn ${state.quizMode === 'locate' ? 'active' : ''}" data-qmode="locate">${escapeHtml(L('quizLocateBtn'))}</button>
      </div>
    `;

    if (state.quizMode === 'vignette') {
      const rawQ = QUIZ_BANK[state.quizIdx % QUIZ_BANK.length];
      const q = (state.lang === 'en' && EN_QUIZ[rawQ.id])
        ? Object.assign({}, rawQ, EN_QUIZ[rawQ.id])
        : rawQ;
      const acc = state.quizScore.total
        ? Math.round((state.quizScore.correct / state.quizScore.total) * 100)
        : 0;

      const optionsHtml = q.options.map((opt) => {
        let cls = '';
        if (state.quizAnswered) {
          if (opt.id === q.targetId) cls = 'correct';
          else if (opt.id === state.quizChoice) cls = 'wrong';
        }
        return `
          <button type="button" class="quiz-option ${cls}" data-opt="${opt.id}" ${state.quizAnswered ? 'disabled' : ''}>
            ${escapeHtml(opt.label)}
          </button>
        `;
      }).join('');

      const feedbackHtml = state.quizAnswered ? `
        <div class="quiz-feedback">
          <strong>${escapeHtml(state.quizChoice === q.targetId ? L('quizCorrectPrefix') : L('quizWrongPrefix'))}</strong>
          ${escapeHtml(q.explanation)}
          <div>
            <button type="button" class="btn-primary" id="quiz-next">${escapeHtml(L('quizNextBtn'))}</button>
            <button type="button" class="btn-secondary" id="quiz-inspect" style="margin-left:8px;">${escapeHtml(L('quizJumpStruct'))}</button>
          </div>
        </div>
      ` : '';

      dom.panelBody.innerHTML = `
        ${modeBtns}
        <div class="quiz-scorebar">
          <span>CASE ${String((state.quizIdx % QUIZ_BANK.length) + 1).padStart(2, '0')} / ${String(QUIZ_BANK.length).padStart(2, '0')}</span>
          <span>${escapeHtml(L('quizAccuracy'))} ${state.quizScore.correct}/${state.quizScore.total} (${acc}%)</span>
        </div>
        <div class="quiz-card">
          <div class="quiz-kicker">${escapeHtml(q.kicker)}</div>
          <p class="quiz-prompt">${escapeHtml(q.prompt)}</p>
          <div class="quiz-options">${optionsHtml}</div>
          ${feedbackHtml}
        </div>
      `;

      bindQuizModeSwitch();

      dom.panelBody.querySelectorAll('.quiz-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (state.quizAnswered) return;
          const choice = btn.getAttribute('data-opt');
          state.quizAnswered = true;
          state.quizChoice = choice;
          state.quizScore.total += 1;
          if (choice === q.targetId) {
            state.quizScore.correct += 1;
            AudioFX.correct();
          } else {
            AudioFX.incorrect();
          }
          renderQuizTab();
        });
      });

      const nextBtn = document.getElementById('quiz-next');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          AudioFX.tab();
          state.quizIdx = (state.quizIdx + 1) % QUIZ_BANK.length;
          state.quizAnswered = false;
          state.quizChoice = null;
          renderQuizTab();
        });
      }

      const inspectBtn = document.getElementById('quiz-inspect');
      if (inspectBtn) {
        inspectBtn.addEventListener('click', () => {
          state.activeTab = 'overview';
          updateTabUI();
          selectStructure(q.targetId, { playSound: true, scrollIndex: true });
        });
      }
    } else {
      // Locate-on-Plate mode
      const acc = state.locateScore.total
        ? Math.round((state.locateScore.correct / state.locateScore.total) * 100)
        : 0;
      const target = state.locateTargetId ? getLocalizedItem(ANATOMY_DB[state.locateTargetId]) : null;

      dom.panelBody.innerHTML = `
        ${modeBtns}
        <div class="quiz-scorebar">
          <span>PLATE: ${state.plate === 'brain' ? 'BRAIN' : (state.plate === 'female' ? 'FEMALE BODY' : 'MALE BODY')}</span>
          <span>${escapeHtml(L('locateScoreLabel'))} ${state.locateScore.correct}/${state.locateScore.total} (${acc}%)</span>
        </div>
        <div class="quiz-card">
          <div class="quiz-kicker">INTERACTIVE PLATE RECALL</div>
          ${state.locateActive && target ? `
            <p class="quiz-prompt">${L('locatePromptHtml', escapeHtml(getItemPrimaryName(target)), escapeHtml(getItemSecondaryName(target)))}</p>
            <p class="prose-muted">${state.lang === 'en' ? 'Hint: ' : '提示：'}${escapeHtml(target.location)}</p>
            ${state.locateFeedback ? `<div class="quiz-feedback">${state.locateFeedback}</div>` : ''}
            <div>
              <button type="button" class="btn-primary" id="locate-next-inline">${escapeHtml(L('locateSkip'))}</button>
              <button type="button" class="btn-secondary" id="locate-stop-inline" style="margin-left:8px;">${escapeHtml(L('locateExit'))}</button>
            </div>
          ` : `
            <p class="quiz-prompt">${escapeHtml(L('locateStartDesc'))}</p>
            <p class="prose-muted">${state.lang === 'en' ? `${LOCATE_POOL[state.plate].length} curated structures on this plate.` : `当前图版包含 ${LOCATE_POOL[state.plate].length} 个精选高频解剖定位考题。`}</p>
            <button type="button" class="btn-primary" id="locate-start">${escapeHtml(L('locateStartBtn'))}</button>
          `}
        </div>
      `;

      bindQuizModeSwitch();

      const startBtn = document.getElementById('locate-start');
      if (startBtn) {
        startBtn.addEventListener('click', () => {
          AudioFX.select();
          startLocateChallenge();
        });
      }
      const nextInline = document.getElementById('locate-next-inline');
      if (nextInline) {
        nextInline.addEventListener('click', () => {
          AudioFX.tab();
          nextLocateQuestion();
        });
      }
      const stopInline = document.getElementById('locate-stop-inline');
      if (stopInline) {
        stopInline.addEventListener('click', () => {
          AudioFX.tab();
          stopLocateChallenge();
        });
      }
    }
  }

  function bindQuizModeSwitch() {
    dom.panelBody.querySelectorAll('.quiz-mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-qmode');
        if (mode !== state.quizMode) {
          AudioFX.tab();
          if (state.locateActive && mode !== 'locate') {
            stopLocateChallenge();
          }
          state.quizMode = mode;
          renderQuizTab();
        }
      });
    });
  }

  function startLocateChallenge() {
    state.locateActive = true;
    state.locateFeedback = null;
    if (isMobileViewport()) {
      setMobileView('plate');
    }
    nextLocateQuestion();
  }

  function nextLocateQuestion() {
    const pool = LOCATE_POOL[state.plate].filter((id) => plateElements[state.plate].has(id));
    if (!pool.length) return;
    let pick = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && pick === state.locateTargetId) {
      pick = pool[(pool.indexOf(pick) + 1) % pool.length];
    }
    state.locateTargetId = pick;
    state.locateFeedback = null;

    // Clear previous correct highlight
    plateElements[state.plate].forEach((el) => el.classList.remove('is-quiz-correct'));
    syncSvgStates();

    const target = ANATOMY_DB[pick];
    dom.locatePrompt.innerHTML = L('locatePromptHtml', escapeHtml(getItemPrimaryName(target)), escapeHtml(getItemSecondaryName(target)));
    dom.locateBanner.classList.add('visible');
    renderQuizTab();
  }

  function handleLocateAnswer(clickedId) {
    const target = ANATOMY_DB[state.locateTargetId];
    const clicked = ANATOMY_DB[clickedId];
    if (!target || !clicked) return;

    state.locateScore.total += 1;
    if (clickedId === state.locateTargetId) {
      state.locateScore.correct += 1;
      AudioFX.correct();
      const el = plateElements[state.plate].get(clickedId);
      if (el) el.classList.add('is-quiz-correct');
      state.locateFeedback = state.lang === 'en'
        ? `<strong>Correct!</strong> You identified ${escapeHtml(target.nameEn)} (${target.id}). Next target in 1.2s…`
        : `<strong>定位准确。</strong>您正确指认了 ${escapeHtml(target.nameZh)} (${target.id})。1.2 秒后自动进入下一题…`;
      renderQuizTab();
      setTimeout(() => {
        if (state.locateActive) nextLocateQuestion();
      }, 1250);
    } else {
      AudioFX.incorrect();
      state.locateFeedback = state.lang === 'en'
        ? `You clicked <strong>${escapeHtml(clicked.nameEn)}</strong> (${escapeHtml(clicked.nameZh)}). Try again to find <strong>${escapeHtml(target.nameEn)}</strong>.`
        : `您点击的是 <strong>${escapeHtml(clicked.nameZh)}</strong>（${escapeHtml(clicked.nameEn)}），请再试一次寻找 <strong>${escapeHtml(target.nameZh)}</strong>。`;
      renderQuizTab();
    }
  }

  function stopLocateChallenge() {
    state.locateActive = false;
    state.locateTargetId = null;
    state.locateFeedback = null;
    dom.locateBanner.classList.remove('visible');
    syncSvgStates();
    if (state.activeTab === 'quiz') {
      renderQuizTab();
    }
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
