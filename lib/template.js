import { withHelp } from './quick-help.js';
import fs from 'fs';
import path from 'path';
import { CALC_REGISTRY, getCalc, STANDALONE_PAGES, normalizeSuiteKey } from './registry.js';
import { renderCalculatorGuideHtml } from './calculator-seo.js';
import { getGeneralLoanGuideHtml } from './loan-guide.js';
import { getInflationGuideHtml } from './inflation-guide.js';
import { getHelocGuideHtml } from './heloc-guide.js';
import { getSalaryGuideHtml } from './salary-guide.js';
import { getBodyFatGuideHtml } from './body-fat-guide.js';
import { getFactorGuideHtml } from './factor-guide.js';
import { getSlopeGuideHtml } from './slope-guide';

let cachedParts = null;

function loadBaseParts() {
  if (cachedParts) return cachedParts;
  const indexPath = path.join(process.cwd(), 'index.html');
  const indexHtml = withHelp(fs.readFileSync(indexPath, 'utf8'));

  const bodyStart = indexHtml.indexOf('<body>') + '<body>'.length;
  const scriptsStart = indexHtml.indexOf('<!-- Scripts -->');
  const body = indexHtml.slice(bodyStart, scriptsStart);

  const mainStart = body.indexOf('<main');
  const mainOpenEnd = body.indexOf('>', mainStart) + 1;
  const mainCloseStart = body.lastIndexOf('</main>');

  const prefix = body.slice(0, mainOpenEnd);
  const mainInner = body.slice(mainOpenEnd, mainCloseStart);
  const suffix = body.slice(mainCloseStart);

  const markers = [
    { id: 'view-zenith-hub', marker: '<section class="view-section active" id="view-zenith-hub">' },
    { id: 'view-standard', marker: '<section class="view-section" id="view-standard">' },
    { id: 'view-financial', marker: '<section class="view-section" id="view-financial">' },
    { id: 'view-fitness', marker: '<section class="view-section" id="view-fitness">' },
    { id: 'view-math', marker: '<section class="view-section" id="view-math">' },
    { id: 'view-other', marker: '<section class="view-section" id="view-other">' },
    { id: 'view-page-about', marker: '<section class="view-section page-view-section" id="view-page-about">' },
    { id: 'view-page-contact', marker: '<section class="view-section page-view-section" id="view-page-contact">' },
    { id: 'view-page-privacy', marker: '<section class="view-section page-view-section" id="view-page-privacy">' },
    { id: 'view-page-terms', marker: '<section class="view-section page-view-section" id="view-page-terms">' },
    { id: 'view-page-editorial', marker: '<section class="view-section page-view-section" id="view-page-editorial">' },
    { id: 'view-page-affiliate', marker: '<section class="view-section page-view-section" id="view-page-affiliate">' },
    { id: 'view-page-security', marker: '<section class="view-section page-view-section" id="view-page-security">' },
    { id: 'view-page-methodology', marker: '<section class="view-section page-view-section" id="view-page-methodology">' },
    { id: 'view-page-disclaimer', marker: '<section class="view-section page-view-section" id="view-page-disclaimer">' },
    { id: 'view-page-cookie', marker: '<section class="view-section page-view-section" id="view-page-cookie">' },
  ];

  const found = markers
    .map((m) => ({ id: m.id, idx: mainInner.indexOf(m.marker) }))
    .filter((m) => m.idx !== -1)
    .sort((a, b) => a.idx - b.idx);

  const sections = {};
  for (let i = 0; i < found.length; i++) {
    const start = found[i].idx;
    const end = i + 1 < found.length ? found[i + 1].idx : mainInner.length;
    sections[found[i].id] = mainInner.slice(start, end);
  }

  cachedParts = { prefix, suffix, sections };
  return cachedParts;
}

/**
 * Balanced <div>...</div> range finder starting at an opening `<div` index.
 */
function findBalancedDivRange(html, openTagStart) {
  let depth = 0;
  const tagRe = /<\/?div\b[^>]*>/gi;
  tagRe.lastIndex = openTagStart;
  let m;
  while ((m = tagRe.exec(html)) !== null) {
    if (m[0][1] === '/') {
      depth--;
      if (depth === 0) {
        return { start: openTagStart, end: m.index + m[0].length };
      }
    } else {
      depth++;
    }
  }
  return null;
}

function findDivRangeById(html, id) {
  const idMatch = new RegExp(`<div\\b[^>]*\\bid="${id}"[^>]*>`, 'i').exec(html);
  if (!idMatch) return null;
  return findBalancedDivRange(html, idMatch.index);
}

function removeDivById(html, id) {
  const range = findDivRangeById(html, id);
  if (!range) return html;
  return html.slice(0, range.start) + html.slice(range.end);
}

function extractDivById(html, id) {
  const range = findDivRangeById(html, id);
  if (!range) return '';
  return html.slice(range.start, range.end);
}

const SUITE_MAP = {
  financial: { sec: 'view-financial', catView: 'fin-catalog-view', detView: 'fin-detail-view', guideId: 'fin-seo-guide-container', nav: 'financial' },
  finance: { sec: 'view-financial', catView: 'fin-catalog-view', detView: 'fin-detail-view', guideId: 'fin-seo-guide-container', nav: 'financial' },
  fitness: { sec: 'view-fitness', catView: 'fit-catalog-view', detView: 'fit-detail-view', guideId: 'fit-seo-guide-container', nav: 'fitness' },
  health: { sec: 'view-fitness', catView: 'fit-catalog-view', detView: 'fit-detail-view', guideId: 'fit-seo-guide-container', nav: 'fitness' },
  math: { sec: 'view-math', catView: 'math-catalog-view', detView: 'math-detail-view', guideId: 'math-seo-guide-container', nav: 'math' },
  other: { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', guideId: 'other-seo-guide-container', nav: 'other' },
  utilities: { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', guideId: 'other-seo-guide-container', nav: 'other' },
  utility: { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', guideId: 'other-seo-guide-container', nav: 'other' },
  internet: { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', guideId: 'other-seo-guide-container', nav: 'other' },
  everyday: { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', guideId: 'other-seo-guide-container', nav: 'other' },
  weather: { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', guideId: 'other-seo-guide-container', nav: 'other' },
  transportation: { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', guideId: 'other-seo-guide-container', nav: 'other' },
  entertainment: { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', guideId: 'other-seo-guide-container', nav: 'other' },
  standard: { sec: 'view-standard', nav: 'standard' },
};

const TITLE_ID_MAP = {
  financial: 'fin-active-calc-title',
  finance: 'fin-active-calc-title',
  fitness: 'fit-active-calc-title',
  health: 'fit-active-calc-title',
  math: 'math-active-calc-title',
  other: 'other-active-calc-title',
  utilities: 'other-active-calc-title',
  utility: 'other-active-calc-title',
  standard: 'std-active-calc-title',
};

function escapeHtml(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function getAppHtml(routePath) {
  const { prefix, suffix, sections } = loadBaseParts();
  routePath = (routePath || '/').replace(/^\/+|\/+$/g, '');

  let activeSectionId = 'view-zenith-hub';
  let activeNavTab = 'all';
  let targetCalc = null;
  let suiteKey = null;

  if (!routePath || routePath === 'all' || routePath === 'hub') {
    activeSectionId = 'view-zenith-hub';
    activeNavTab = 'all';
  } else if (routePath === 'standard' || routePath === 'standard-calculator' || routePath === 'scientific' || routePath === 'scientific-calculator') {
    activeSectionId = 'view-standard';
    activeNavTab = 'standard';
    targetCalc = getCalc(routePath === 'standard' || routePath === 'standard-calculator' ? 'standard-calculator' : 'scientific');
    suiteKey = 'standard';
  } else if (STANDALONE_PAGES[routePath]) {
    const pageInfo = STANDALONE_PAGES[routePath];
    activeSectionId = `view-page-${pageInfo.key}`;
    activeNavTab = '';
  } else {
    const parts = routePath.split('/');
    const cat = parts[0].toLowerCase();
    const slug = parts[1] ? parts[1].toLowerCase() : null;

    if (!slug) {
      targetCalc = getCalc(cat);
      if (targetCalc) {
        suiteKey = targetCalc.cat;
        const suite = SUITE_MAP[suiteKey] || SUITE_MAP.other;
        activeSectionId = suite.sec;
        activeNavTab = suite.nav;
      } else {
        suiteKey = normalizeSuiteKey(cat);
        const suite = SUITE_MAP[suiteKey] || SUITE_MAP.other;
        activeSectionId = suite.sec;
        activeNavTab = suite.nav;
      }
    } else {
      targetCalc = getCalc(cat, slug);
      suiteKey = targetCalc ? targetCalc.cat : normalizeSuiteKey(cat);
      const suite = SUITE_MAP[suiteKey] || SUITE_MAP.other;
      activeSectionId = suite.sec;
      activeNavTab = suite.nav;
    }
  }

  const activeSectionHtml = sections[activeSectionId] || sections['view-zenith-hub'] || '';
  let html = `${prefix}\n${activeSectionHtml}\n${suffix}`;

  // Strip legacy hidden #legal-modal (~17KB DOM + RSC bloat) when trust links route to dedicated canonical pages
  html = removeDivById(html, 'legal-modal');

  // 1. Activate target section (preserve extra classes such as page-view-section)
  html = html.replace(/<section\s+class="([^"]*\bview-section\b[^"]*)"\s+id="([^"]+)"/g, (m, cls, id) => {
    const cleaned = cls.replace(/\s*\bactive\b/g, '').trim();
    return `<section class="${cleaned}${id === activeSectionId ? ' active' : ''}" id="${id}"`;
  });

  // 2. Activate header ribbon nav pill (supports <a> or <button>)
  html = html.replace(/<(a|button)\s+class="zenith-nav-dropdown(?:\s+active)?"([^>]*onclick="[^"]*navigateToTab\('([^']+)'[^"]*"[^>]*)>/g, (m, tag, rest, tabKey) => {
    const isAct = (activeNavTab === tabKey) || (activeNavTab === 'financial' && tabKey === 'financial');
    return `<${tag} class="zenith-nav-dropdown${isAct ? ' active' : ''}"${rest}>`;
  });
  html = html.replace(/<(a|button)\s+class="mobile-nav-item(?:\s+active)?"([^>]*data-tab="([^"]+)"[^>]*)>/g, (m, tag, rest, mTab) => {
    const isAct = (mTab === 'zenith-hub' && activeNavTab === 'all') ||
                  (mTab === 'finance' && activeNavTab === 'financial') ||
                  (mTab === 'fitness' && activeNavTab === 'fitness') ||
                  (mTab === 'math' && activeNavTab === 'math') ||
                  (mTab === 'other' && activeNavTab === 'other') ||
                  (mTab === activeNavTab);
    return `<${tag} class="mobile-nav-item${isAct ? ' active' : ''}"${rest}>`;
  });

  // 3a. Category Hub View (/financial, /fitness, /math, /other):
  //     Keep ONLY the category catalog grid + real category <h1>, strip hidden calculator panels
  if (!targetCalc && activeSectionId !== 'view-zenith-hub' && !activeSectionId.startsWith('view-page-')) {
    const suite = SUITE_MAP[suiteKey || ''];
    if (suite && suite.catView && suite.detView) {
      html = removeDivById(html, suite.detView);
      html = html.replace(
        new RegExp(`(<div id="${suite.catView}"[\\s\\S]{0,600}?)<h2 class="section-heading"([^>]*)>([\\s\\S]*?)<\\/h2>`),
        '$1<h1 class="section-heading"$2>$3</h1>'
      );
      html = html.replace(
        `<section class="view-section active" id="${activeSectionId}"`,
        `<section class="view-section active" id="${activeSectionId}" data-partial-trimmed="1"`
      );
    }
  }

  // 3b. Calculator Detail Page:
  //     Keep ONLY the requested calculator panel + genuine matching SEO guide (strip unrelated panels & catalog)
  if (targetCalc && suiteKey) {
    if (targetCalc.cat === 'standard') {
      const isStd = targetCalc.id === 'box-std-mode';
      html = html.replace(
        /<h1([^>]*id="std-active-calc-title"[^>]*)>[^<]*<\/h1>/,
        `<h1$1>${escapeHtml(isStd ? 'Standard Calculator' : 'Scientific Keypad Calculator')}</h1>`
      );
      if (isStd) {
        html = html.replace('class="calc-machine scientific-mode"', 'class="calc-machine"');
        html = html.replace('class="calc-keypad scientific-active"', 'class="calc-keypad"');
        html = html.replace('>SCI • DEG<', '>STD<');
        html = html.replace('class="switcher-pill" id="box-std-mode"', 'class="switcher-pill active" id="box-std-mode"');
        html = html.replace('class="switcher-pill active" id="box-sci-mode"', 'class="switcher-pill" id="box-sci-mode"');
      }
      const guideHtml = renderCalculatorGuideHtml(targetCalc, CALC_REGISTRY);
      if (guideHtml) {
        const wsCloseIdx = html.lastIndexOf('</div>', html.indexOf('</section>', html.indexOf('id="view-standard"')));
        if (wsCloseIdx !== -1) {
          html = html.slice(0, wsCloseIdx) + `\n<div class="calc-seo-guide-container" id="std-seo-guide-container">${guideHtml}</div>\n` + html.slice(wsCloseIdx);
        }
      }
      return html;
    }

    const suite = SUITE_MAP[suiteKey] || SUITE_MAP[normalizeSuiteKey(suiteKey)];
    if (suite && suite.catView && suite.detView) {
      // Remove hidden category catalog grid so only the requested calculator exists in initial DOM
      html = removeDivById(html, suite.catView);

      // Extract ONLY the requested calc panel cleanly via balanced <div> scan
      let panelHtml = extractDivById(html, targetCalc.id);
      if (panelHtml) {
        panelHtml = panelHtml.replace(/style="([^"]*)"/, (m, s) => {
          const next = s.replace(/display\s*:\s*none\s*;?/gi, '').trim();
          return `style="${next ? next + '; ' : ''}display:block;"`;
        });
        if (!/style="/.test(panelHtml.slice(0, panelHtml.indexOf('>') + 1))) {
          panelHtml = panelHtml.replace('>', ' style="display:block;">');
        }

        // Replace main-content interior with ONLY this single panel + guide container
        const mainOpenIdx = html.indexOf('<main class="calc-detail-main-content">');
        const guideContainerMarker = `<div class="calc-seo-guide-container" id="${suite.guideId}">`;
        const guideRange = findDivRangeById(html, suite.guideId);
        if (mainOpenIdx !== -1 && guideRange) {
          const mainContentStart = mainOpenIdx + '<main class="calc-detail-main-content">'.length;
          const guideOuterHtml = html.slice(guideRange.start, guideRange.end);
          html =
            html.slice(0, mainContentStart) +
            `\n${panelHtml}\n${guideOuterHtml}\n` +
            html.slice(guideRange.end);
        }
      }

      html = html.replace(new RegExp(`id="${suite.detView}"(?:\\s+style="[^"]*")?`), `id="${suite.detView}" style="display:block;"`);
      html = html.replace(
        `<section class="view-section active" id="${activeSectionId}"`,
        `<section class="view-section active" id="${activeSectionId}" data-partial-trimmed="1"`
      );
    }

    const titleId = TITLE_ID_MAP[suiteKey] || TITLE_ID_MAP[normalizeSuiteKey(suiteKey)];
    if (titleId && targetCalc.id !== 'sec-factor-calc' && targetCalc.id !== 'sec-slope-calc') {
      html = html.replace(
        new RegExp(`<h1([^>]*id="${titleId}"[^>]*)>[^<]*<\\/h1>`),
        `<h1$1>${escapeHtml(targetCalc.title)}</h1>`
      );
    }

    const replaceGuideContainer = (containerId, innerHtml) => {
      const startMarker = `<div class="calc-seo-guide-container" id="${containerId}">`;
      const range = findDivRangeById(html, containerId);
      if (!range) return;
      html = html.slice(0, range.start) + `${startMarker}${innerHtml}</div>` + html.slice(range.end);
    };

    if (targetCalc.id === 'sec-general-loan-calc') {
      replaceGuideContainer('fin-seo-guide-container', getGeneralLoanGuideHtml());
    } else if (targetCalc.id === 'sec-inflation-calc' || targetCalc.slug === 'inflation-calculator') {
      html = html.replace(/<meta\s+name="keywords"\s+content="[^"]*"/, '<meta name="keywords" content="inflation calculator, inflation calculator india, future value of money calculator, purchasing power calculator, CPI inflation calculator India, rupee value over time, inflation adjusted return calculator, historical inflation rate in India, CAGR inflation formula, consumer price index, rbi inflation target, cpi inflation, mospi cpi"');
      replaceGuideContainer('fin-seo-guide-container', getInflationGuideHtml());
    } else if (targetCalc.id === 'sec-heloc-calc' || targetCalc.slug === 'heloc-calculator') {
      replaceGuideContainer('fin-seo-guide-container', getHelocGuideHtml());
    } else if (targetCalc.id === 'sec-salary-calc' || targetCalc.slug === 'salary-calculator') {
      html = html.replace(/<meta\s+name="keywords"\s+content="[^"]*"/, '<meta name="keywords" content="salary calculator, in hand salary calculator, adp salary calculator, 8th pay commission salary calculator, ctc to in hand salary, take home pay calculator, paycheck estimator, 8th cpc salary calculator, fitment factor calculator"');
      replaceGuideContainer('fin-seo-guide-container', getSalaryGuideHtml());
    } else if (targetCalc.id === 'sec-bf-calc' || targetCalc.slug === 'body-fat-calculator') {
      html = html.replace(/<meta\s+name="keywords"\s+content="[^"]*"/, '<meta name="keywords" content="body fat calculator, body fat percentage calculator, us navy body fat calculator, body fat calculator men, body fat calculator women, lean body mass calculator"');
      replaceGuideContainer('fit-seo-guide-container', getBodyFatGuideHtml());
    } else if (targetCalc.id === 'sec-factor-calc' || targetCalc.slug === 'factor-calculator') {
      html = html.replace(
        /<h1 class="calc-active-main-title" id="math-active-calc-title">[^<]*<\/h1>/,
        '<h1 class="calc-active-main-title" id="math-active-calc-title">Factor Calculator – Find All Factors, Factor Pairs &amp; Factor Tree</h1>'
      );
      replaceGuideContainer('math-seo-guide-container', getFactorGuideHtml());
    } else if (targetCalc.id === 'sec-slope-calc' || targetCalc.slug === 'slope-calculator') {
      html = html.replace(/<meta\s+name="keywords"\s+content="[^"]*"/, '<meta name="keywords" content="slope calculator, gradient calculator, slope intercept form, angle of incline, rise over run calculator, slope between two points, percentage grade calculator"');
      html = html.replace(
        /<h1 class="calc-active-main-title" id="math-active-calc-title">[^<]*<\/h1>/,
        '<h1 class="calc-active-main-title" id="math-active-calc-title">Slope Calculator (Gradient, Line Equations &amp; Interactive Graph)</h1>'
      );
      replaceGuideContainer('math-seo-guide-container', getSlopeGuideHtml());
    } else if (targetCalc.id !== 'sec-loan-calc' && suite?.guideId) {
      // All other 35+ standard calculators get genuine matching SSR guide content from calculator-seo.js
      replaceGuideContainer(suite.guideId, renderCalculatorGuideHtml(targetCalc, CALC_REGISTRY));
    }
  }

  return html;
}
