import fs from 'fs';
import path from 'path';
import { getCalc, STANDALONE_PAGES, normalizeSuiteKey } from './registry.js';
import { getInflationGuideHtml } from './inflation-guide.js';
import { getHelocGuideHtml } from './heloc-guide.js';
import { getSalaryGuideHtml } from './salary-guide.js';
import { getBodyFatGuideHtml } from './body-fat-guide.js';
import { getFactorGuideHtml } from './factor-guide.js';
import { getSlopeGuideHtml } from './slope-guide';
import { getPercentageGuideHtml } from './percentage-guide';
import { getRelatedStripHtml, getUniversalCalcGuideHtml } from './generic-guide';
import { getCalcSeoEntry } from './seo-catalog';

function replaceGuideContainerContent(html, containerId, innerHtml) {
  const marker = `<div class="calc-seo-guide-container" id="${containerId}">`;
  const start = html.indexOf(marker);
  if (start === -1) return html;
  const contentStart = start + marker.length;
  let depth = 1;
  let pos = contentStart;
  while (pos < html.length && depth > 0) {
    const nextOpen = html.indexOf('<div', pos);
    const nextClose = html.indexOf('</div>', pos);
    if (nextClose === -1) break;
    if (nextOpen !== -1 && nextOpen < nextClose) {
      depth++;
      pos = nextOpen + 4;
    } else {
      depth--;
      if (depth === 0) {
        return html.slice(0, contentStart) + innerHtml + html.slice(nextClose);
      }
      pos = nextClose + 6;
    }
  }
  return html;
}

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
  'financial': { sec: 'view-financial', catView: 'fin-catalog-view', detView: 'fin-detail-view', unitClass: 'fin-calc-unit', nav: 'financial', guideId: 'fin-seo-guide-container', titleId: 'fin-active-calc-title' },
  'finance': { sec: 'view-financial', catView: 'fin-catalog-view', detView: 'fin-detail-view', unitClass: 'fin-calc-unit', nav: 'financial', guideId: 'fin-seo-guide-container', titleId: 'fin-active-calc-title' },
  'fitness': { sec: 'view-fitness', catView: 'fit-catalog-view', detView: 'fit-detail-view', unitClass: 'fit-calc-unit', nav: 'fitness', guideId: 'fit-seo-guide-container', titleId: 'fit-active-calc-title' },
  'health': { sec: 'view-fitness', catView: 'fit-catalog-view', detView: 'fit-detail-view', unitClass: 'fit-calc-unit', nav: 'fitness', guideId: 'fit-seo-guide-container', titleId: 'fit-active-calc-title' },
  'math': { sec: 'view-math', catView: 'math-catalog-view', detView: 'math-detail-view', unitClass: 'math-calc-unit', nav: 'math', guideId: 'math-seo-guide-container', titleId: 'math-active-calc-title' },
  'other': { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', unitClass: 'other-calc-unit', nav: 'other', guideId: 'other-seo-guide-container', titleId: 'other-active-calc-title' },
  'utilities': { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', unitClass: 'other-calc-unit', nav: 'other', guideId: 'other-seo-guide-container', titleId: 'other-active-calc-title' },
  'utility': { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', unitClass: 'other-calc-unit', nav: 'other', guideId: 'other-seo-guide-container', titleId: 'other-active-calc-title' },
  'internet': { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', unitClass: 'other-calc-unit', nav: 'other', guideId: 'other-seo-guide-container', titleId: 'other-active-calc-title' },
  'everyday': { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', unitClass: 'other-calc-unit', nav: 'other', guideId: 'other-seo-guide-container', titleId: 'other-active-calc-title' },
  'weather': { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', unitClass: 'other-calc-unit', nav: 'other', guideId: 'other-seo-guide-container', titleId: 'other-active-calc-title' },
  'transportation': { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', unitClass: 'other-calc-unit', nav: 'other', guideId: 'other-seo-guide-container', titleId: 'other-active-calc-title' },
  'entertainment': { sec: 'view-other', catView: 'other-catalog-view', detView: 'other-detail-view', unitClass: 'other-calc-unit', nav: 'other', guideId: 'other-seo-guide-container', titleId: 'other-active-calc-title' },
  'standard': { sec: 'view-standard', nav: 'standard', guideId: 'std-seo-guide-container', titleId: 'std-active-calc-title' }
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
  } else if (routePath === 'standard' || routePath === 'standard-calculator' || routePath === 'standard/standard-calculator' || routePath === 'standard/standard') {
    activeSectionId = 'view-standard';
    activeNavTab = 'standard';
    suiteKey = 'standard';
    targetCalc = getCalc('standard', 'standard-calculator');
  } else if (routePath === 'scientific' || routePath === 'scientific-calculator' || routePath === 'standard/scientific' || routePath === 'standard/scientific-calculator') {
    activeSectionId = 'view-standard';
    activeNavTab = 'standard';
    suiteKey = 'standard';
    targetCalc = getCalc('standard', 'scientific-calculator');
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

  // 3. If target calculator, show detail view, hide catalog, and inject SSR Related Calculators + FAQ Guide
  if (targetCalc && suiteKey) {
    const suite = SUITE_MAP[suiteKey] || SUITE_MAP[normalizeSuiteKey(suiteKey)];
    if (suite && suite.catView && suite.detView) {
      html = html.replace(new RegExp(`id="${suite.catView}"(?:\\s+style="[^"]*")?`), `id="${suite.catView}" style="display:none;"`);
      html = html.replace(new RegExp(`id="${suite.detView}"(?:\\s+style="[^"]*")?`), `id="${suite.detView}" style="display:block;"`);
      html = html.replace(new RegExp(`id="${targetCalc.id}"(?:\\s+style="[^"]*")?`), `id="${targetCalc.id}" style="display:block;"`);
    }

    const seoEntry = getCalcSeoEntry(targetCalc.id);
    if (seoEntry && suite?.titleId && targetCalc.id !== 'sec-factor-calc' && targetCalc.id !== 'sec-slope-calc') {
      html = html.replace(
        new RegExp(`<h1 class="calc-active-main-title" id="${suite.titleId}">[^<]*<\\/h1>`),
        `<h1 class="calc-active-main-title" id="${suite.titleId}">${seoEntry.name}</h1>`
      );
      if (targetCalc.id !== 'sec-pct-calc' && suite.sec === 'view-math') {
        const subDesc = (seoEntry.formulaExplanation || seoEntry.metaDescription || '').trim();
        if (subDesc) {
          html = html.replace(
            /<p class="calc-active-sub" id="math-active-calc-sub"[^>]*>[^<]*<\/p>/,
            `<p class="calc-active-sub" id="math-active-calc-sub">${subDesc}</p>`
          );
        }
      }
    }

    const relatedStrip = getRelatedStripHtml(targetCalc.id, targetCalc.cat);

    if (targetCalc.id === 'sec-inflation-calc' || targetCalc.slug === 'inflation-calculator') {
      html = html.replace(/<meta\s+name="keywords"\s+content="[^"]*"/, '<meta name="keywords" content="inflation calculator, inflation calculator india, future value of money calculator, purchasing power calculator, CPI inflation calculator India, rupee value over time, inflation adjusted return calculator, historical inflation rate in India, CAGR inflation formula, consumer price index, rbi inflation target, cpi inflation, mospi cpi"');
      html = replaceGuideContainerContent(html, 'fin-seo-guide-container', relatedStrip + getInflationGuideHtml());
    } else if (targetCalc.id === 'sec-heloc-calc' || targetCalc.slug === 'heloc-calculator') {
      html = replaceGuideContainerContent(html, 'fin-seo-guide-container', relatedStrip + getHelocGuideHtml());
    } else if (targetCalc.id === 'sec-salary-calc' || targetCalc.slug === 'salary-calculator') {
      html = html.replace(/<meta\s+name="keywords"\s+content="[^"]*"/, '<meta name="keywords" content="salary calculator, in hand salary calculator, adp salary calculator, 8th pay commission salary calculator, ctc to in hand salary, take home pay calculator, paycheck estimator, 8th cpc salary calculator, fitment factor calculator"');
      html = replaceGuideContainerContent(html, 'fin-seo-guide-container', relatedStrip + getSalaryGuideHtml());
    } else if (targetCalc.id === 'sec-bf-calc' || targetCalc.slug === 'body-fat-calculator') {
      html = html.replace(/<meta\s+name="keywords"\s+content="[^"]*"/, '<meta name="keywords" content="body fat calculator, body fat percentage calculator, us navy body fat calculator, body fat calculator men, body fat calculator women, lean body mass calculator"');
      html = replaceGuideContainerContent(html, 'fit-seo-guide-container', relatedStrip + getBodyFatGuideHtml());
    } else if (targetCalc.id === 'sec-factor-calc' || targetCalc.slug === 'factor-calculator') {
      html = html.replace(
        /<h1 class="calc-active-main-title" id="math-active-calc-title">[^<]*<\/h1>/,
        '<h1 class="calc-active-main-title" id="math-active-calc-title">Factor Calculator – Find All Factors, Factor Pairs &amp; Factor Tree</h1>'
      );
      html = replaceGuideContainerContent(html, 'math-seo-guide-container', relatedStrip + getFactorGuideHtml());
    } else if (targetCalc.id === 'sec-slope-calc' || targetCalc.slug === 'slope-calculator') {
      html = html.replace(/<meta\s+name="keywords"\s+content="[^"]*"/, '<meta name="keywords" content="slope calculator, gradient calculator, slope intercept form, angle of incline, rise over run calculator, slope between two points, percentage grade calculator"');
      html = html.replace(
        /<h1 class="calc-active-main-title" id="math-active-calc-title">[^<]*<\/h1>/,
        '<h1 class="calc-active-main-title" id="math-active-calc-title">Slope Calculator (Gradient, Line Equations &amp; Interactive Graph)</h1>'
      );
      html = replaceGuideContainerContent(html, 'math-seo-guide-container', relatedStrip + getSlopeGuideHtml());
    } else if (targetCalc.id === 'sec-pct-calc' || targetCalc.slug === 'percentage-calculator') {
      html = html.replace(
        /<p class="calc-active-sub" id="math-active-calc-sub"[^>]*>[^<]*<\/p>/,
        '<p class="calc-active-sub" id="math-active-calc-sub">Solve all three core percentage problems live &mdash; X% of Y, % share of a total, and % increase or decrease &mdash; with copyable answers &amp; step-by-step formulas.</p>'
      );
      html = replaceGuideContainerContent(html, 'math-seo-guide-container', getPercentageGuideHtml());
    } else if (suite?.guideId) {
      const universalHtml = getUniversalCalcGuideHtml(targetCalc.id);
      if (universalHtml) {
        html = replaceGuideContainerContent(html, suite.guideId, universalHtml);
      }
    }
  }

  return html;
}
