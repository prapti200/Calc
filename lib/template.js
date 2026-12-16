import fs from 'fs';
import path from 'path';
import { getCalc, STANDALONE_PAGES, normalizeSuiteKey } from './registry.js';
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
  const indexHtml = fs.readFileSync(indexPath, 'utf8');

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

const SUITE_MAP = {
  'financial': { sec: 'view-financial', catView: 'fin-catalog-view', detView: 'fin-detail-view', unitClass: 'fin-calc-unit', nav: 'financial' },
  'finance': { sec: 'view-financial', catView: 'fin-catalog-view', detView: 'fin-detail-view', unitClass: 'fin-calc-unit', nav: 'financial' },
  'fitness': { sec: 'view-fitness', catView: 'fit-catalog-view', detView: 'fit-detail-view', unitClass: 'fit-calc-unit', nav: 'fitness' },
  'health': { sec: 'view-fitness', catView: 'fit-catalog-view', detView: 'fit-detail-view', unitClass: 'fit-calc-unit', nav: 'fitness' },
  'math': { sec: 'view-math', catView: 'math-catalog-view', detView: 'math-detail-view', unitClass: 'math-calc-unit', nav: 'math' },
  'other': { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', unitClass: 'other-calc-unit', nav: 'other' },
  'utilities': { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', unitClass: 'other-calc-unit', nav: 'other' },
  'utility': { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', unitClass: 'other-calc-unit', nav: 'other' },
  'internet': { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', unitClass: 'other-calc-unit', nav: 'other' },
  'everyday': { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', unitClass: 'other-calc-unit', nav: 'other' },
  'weather': { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', unitClass: 'other-calc-unit', nav: 'other' },
  'transportation': { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', unitClass: 'other-calc-unit', nav: 'other' },
  'entertainment': { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', unitClass: 'other-calc-unit', nav: 'other' },
  'standard': { sec: 'view-standard', nav: 'standard' }
};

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
  } else if (STANDALONE_PAGES[routePath]) {
    const pageInfo = STANDALONE_PAGES[routePath];
    activeSectionId = `view-page-${pageInfo.key}`;
    activeNavTab = '';
  } else {
    const parts = routePath.split('/');
    const cat = parts[0].toLowerCase();
    const slug = parts[1] ? parts[1].toLowerCase() : null;

    if (!slug) {
      // Could be suite or direct calc slug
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

  // 1. Activate target section (preserve extra classes such as page-view-section)
  html = html.replace(/<section\s+class="([^"]*\bview-section\b[^"]*)"\s+id="([^"]+)"/g, (m, cls, id) => {
    const cleaned = cls.replace(/\s*\bactive\b/g, '').trim();
    return `<section class="${cleaned}${id === activeSectionId ? ' active' : ''}" id="${id}"`;
  });

  // 2. Activate header ribbon pill
  html = html.replace(/<button\s+class="zenith-nav-dropdown(?:\s+active)?"([^>]*onclick="navigateToTab\('([^']+)'[^"]*"[^>]*)>/g, (m, rest, tabKey) => {
    const isAct = (activeNavTab === tabKey) || (activeNavTab === 'financial' && tabKey === 'financial');
    return `<button class="zenith-nav-dropdown${isAct ? ' active' : ''}"${rest}>`;
  });

  // 3. If target calculator, show detail view and hide catalog
  if (targetCalc && suiteKey) {
    const suite = SUITE_MAP[suiteKey] || SUITE_MAP[normalizeSuiteKey(suiteKey)];
    if (suite && suite.catView && suite.detView) {
      html = html.replace(new RegExp(`id="${suite.catView}"(?:\\s+style="[^"]*")?`), `id="${suite.catView}" style="display:none;"`);
      html = html.replace(new RegExp(`id="${suite.detView}"(?:\\s+style="[^"]*")?`), `id="${suite.detView}" style="display:block;"`);
      html = html.replace(new RegExp(`id="${targetCalc.id}"(?:\\s+style="[^"]*")?`), `id="${targetCalc.id}" style="display:block;"`);
    }

    if (targetCalc.id === 'sec-inflation-calc' || targetCalc.slug === 'inflation-calculator') {
      html = html.replace(/<meta\s+name="keywords"\s+content="[^"]*"/, '<meta name="keywords" content="inflation calculator, inflation calculator india, future value of money calculator, purchasing power calculator, CPI inflation calculator India, rupee value over time, inflation adjusted return calculator, historical inflation rate in India, CAGR inflation formula, consumer price index, rbi inflation target, cpi inflation, mospi cpi"');
      const finGuideStart = html.indexOf('<div class="calc-seo-guide-container" id="fin-seo-guide-container">');
      if (finGuideStart !== -1) {
        const secEnd = html.indexOf('</section>', finGuideStart);
        if (secEnd !== -1) {
          const guideCloseDiv = html.indexOf('</div>', secEnd);
          if (guideCloseDiv !== -1) {
            const prefix = '<div class="calc-seo-guide-container" id="fin-seo-guide-container">';
            html = html.slice(0, finGuideStart + prefix.length) + getInflationGuideHtml() + html.slice(guideCloseDiv);
          }
        }
      }
    }

    if (targetCalc.id === 'sec-heloc-calc' || targetCalc.slug === 'heloc-calculator') {
      const finGuideStart = html.indexOf('<div class="calc-seo-guide-container" id="fin-seo-guide-container">');
      if (finGuideStart !== -1) {
        const secEnd = html.indexOf('</section>', finGuideStart);
        if (secEnd !== -1) {
          const guideCloseDiv = html.indexOf('</div>', secEnd);
          if (guideCloseDiv !== -1) {
            const prefix = '<div class="calc-seo-guide-container" id="fin-seo-guide-container">';
            html = html.slice(0, finGuideStart + prefix.length) + getHelocGuideHtml() + html.slice(guideCloseDiv);
          }
        }
      }
    }

    if (targetCalc.id === 'sec-salary-calc' || targetCalc.slug === 'salary-calculator') {
      html = html.replace(/<meta\s+name="keywords"\s+content="[^"]*"/, '<meta name="keywords" content="salary calculator, in hand salary calculator, adp salary calculator, 8th pay commission salary calculator, ctc to in hand salary, take home pay calculator, paycheck estimator, 8th cpc salary calculator, fitment factor calculator"');
      const finGuideStart = html.indexOf('<div class="calc-seo-guide-container" id="fin-seo-guide-container">');
      if (finGuideStart !== -1) {
        const secEnd = html.indexOf('</section>', finGuideStart);
        if (secEnd !== -1) {
          const guideCloseDiv = html.indexOf('</div>', secEnd);
          if (guideCloseDiv !== -1) {
            const prefix = '<div class="calc-seo-guide-container" id="fin-seo-guide-container">';
            html = html.slice(0, finGuideStart + prefix.length) + getSalaryGuideHtml() + html.slice(guideCloseDiv);
          }
        }
      }
    }

    if (targetCalc.id === 'sec-bf-calc' || targetCalc.slug === 'body-fat-calculator') {
      html = html.replace(/<meta\s+name="keywords"\s+content="[^"]*"/, '<meta name="keywords" content="body fat calculator, body fat percentage calculator, us navy body fat calculator, body fat calculator men, body fat calculator women, lean body mass calculator"');
      const fitGuideStart = html.indexOf('<div class="calc-seo-guide-container" id="fit-seo-guide-container">');
      if (fitGuideStart !== -1) {
        const secEnd = html.indexOf('</section>', fitGuideStart);
        if (secEnd !== -1) {
          const guideCloseDiv = html.indexOf('</div>', secEnd);
          if (guideCloseDiv !== -1) {
            const prefix = '<div class="calc-seo-guide-container" id="fit-seo-guide-container">';
            html = html.slice(0, fitGuideStart + prefix.length) + getBodyFatGuideHtml() + html.slice(guideCloseDiv);
          }
        }
      }
    }

    if (targetCalc.id === 'sec-factor-calc' || targetCalc.slug === 'factor-calculator') {
      html = html.replace(
        /<h1 class="calc-active-main-title" id="math-active-calc-title">[^<]*<\/h1>/,
        '<h1 class="calc-active-main-title" id="math-active-calc-title">Factor Calculator – Find All Factors, Factor Pairs &amp; Factor Tree</h1>'
      );
      const mathGuideStart = html.indexOf('<div class="calc-seo-guide-container" id="math-seo-guide-container">');
      if (mathGuideStart !== -1) {
        const secEnd = html.indexOf('</section>', mathGuideStart);
        if (secEnd !== -1) {
          const guideCloseDiv = html.indexOf('</div>', secEnd);
          if (guideCloseDiv !== -1) {
            const prefix = '<div class="calc-seo-guide-container" id="math-seo-guide-container">';
            html = html.slice(0, mathGuideStart + prefix.length) + getFactorGuideHtml() + html.slice(guideCloseDiv);
          }
        }
      }
    }

    if (targetCalc.id === 'sec-slope-calc' || targetCalc.slug === 'slope-calculator') {
      html = html.replace(/<meta\s+name="keywords"\s+content="[^"]*"/, '<meta name="keywords" content="slope calculator, gradient calculator, slope intercept form, angle of incline, rise over run calculator, slope between two points, percentage grade calculator"');
      html = html.replace(
        /<h1 class="calc-active-main-title" id="math-active-calc-title">[^<]*<\/h1>/,
        '<h1 class="calc-active-main-title" id="math-active-calc-title">Slope Calculator (Gradient, Line Equations &amp; Interactive Graph)</h1>'
      );
      const mathGuideStart = html.indexOf('<div class="calc-seo-guide-container" id="math-seo-guide-container">');
      if (mathGuideStart !== -1) {
        const secEnd = html.indexOf('</section>', mathGuideStart);
        if (secEnd !== -1) {
          const guideCloseDiv = html.indexOf('</div>', secEnd);
          if (guideCloseDiv !== -1) {
            const prefix = '<div class="calc-seo-guide-container" id="math-seo-guide-container">';
            html = html.slice(0, mathGuideStart + prefix.length) + getSlopeGuideHtml() + html.slice(guideCloseDiv);
          }
        }
      }
    }
  }

  return html;
}
