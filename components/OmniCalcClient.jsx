'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const VER = '20261216_v24';

const ESSENTIAL_SCRIPTS = [
  `/js/router.js?v=${VER}`,
  `/js/app.js?v=${VER}`
];

const SUITE_SCRIPT_MAP = {
  standard: `/js/standard-calc.js?v=${VER}`,
  financial: `/js/financial-calcs.js?v=${VER}`,
  fitness: `/js/fitness-calcs.js?v=${VER}`,
  math: `/js/math-calcs.js?v=${VER}`,
  other: `/js/other-calcs.js?v=${VER}`
};

function detectRouteSuite(pathname) {
  const p = (pathname || '/').toLowerCase();
  if (p === '/scientific' || p === '/standard-calculator' || p.startsWith('/standard')) {
    return 'standard';
  }
  if (p.includes('financial') || p.includes('finance') || p.includes('loan') || p.includes('emi') || p.includes('salary') || p.includes('inflation') || p.includes('heloc') || p.includes('sip') || p.includes('roi') || p.includes('discount')) {
    return 'financial';
  }
  if (p.includes('fitness') || p.includes('health') || p.includes('body-fat') || p.includes('protein') || p.includes('ovulation') || p.includes('period') || p.includes('pregnancy') || p.includes('bsa')) {
    return 'fitness';
  }
  if (p.includes('math') || p.includes('percent') || p.includes('lcm') || p.includes('gcd') || p.includes('gcf') || p.includes('factor') || p.includes('stats') || p.includes('statistics') || p.includes('triangle') || p.includes('pythagorean') || p.includes('circle') || p.includes('surface-area') || p.includes('volume') || p.includes('area') || p.includes('distance') || p.includes('slope') || p.includes('binary') || p.includes('hex') || p.includes('half-life') || p.includes('log') || p.includes('root') || p.includes('ratio') || p.includes('scientific-notation')) {
    return 'math';
  }
  if (p.includes('other') || p.includes('utilit') || p.includes('gpa') || p.includes('grade') || p.includes('fuel') || p.includes('mileage') || p.includes('bra') || p.includes('stair') || p.includes('gravel') || p.includes('density')) {
    return 'other';
  }
  return null;
}

function injectOrderedBatch(srcs) {
  if (typeof window === 'undefined') return Promise.resolve();
  window.__omniScriptPromises = window.__omniScriptPromises || {};
  const promises = srcs.map((src) => {
    const cleanKey = src.split('?')[0];
    if (window.__omniScriptPromises[cleanKey]) return window.__omniScriptPromises[cleanKey];
    const existing = document.querySelector(`script[data-omni-src^="${cleanKey}"]`);
    if (existing) {
      window.__omniScriptPromises[cleanKey] = Promise.resolve();
      return window.__omniScriptPromises[cleanKey];
    }
    window.__omniScriptPromises[cleanKey] = new Promise((resolve) => {
      const el = document.createElement('script');
      el.src = src;
      el.async = false;
      el.setAttribute('data-omni-src', src);
      el.onload = resolve;
      el.onerror = resolve;
      document.body.appendChild(el);
    });
    return window.__omniScriptPromises[cleanKey];
  });
  return Promise.all(promises);
}

function ensureRouteScriptsLoaded(pathname) {
  if (typeof window === 'undefined') return Promise.resolve();
  window.__ensureLegacyScript = (src) => injectOrderedBatch([src]);
  window.__ensureCategoryScripts = (cat) => {
    const batch = [];
    if (cat && SUITE_SCRIPT_MAP[cat]) batch.push(SUITE_SCRIPT_MAP[cat]);
    if (cat && cat !== 'all') batch.push(`/js/seo-guide.js?v=${VER}`);
    return injectOrderedBatch(batch);
  };

  const activeSuite = detectRouteSuite(pathname);
  const initialBatch = [...ESSENTIAL_SCRIPTS];
  if (activeSuite && SUITE_SCRIPT_MAP[activeSuite]) {
    initialBatch.push(SUITE_SCRIPT_MAP[activeSuite]);
  }

  return injectOrderedBatch(initialBatch);
}

export default function OmniCalcClient() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let cancelled = false;

    const syncRuntime = () => {
      if (cancelled) return;
      try {
        const storedTheme = localStorage.getItem('filezenith_theme') || 'light';
        if (typeof window.applyTheme === 'function') {
          window.applyTheme(storedTheme);
        } else if (typeof window.setAppTheme === 'function') {
          window.setAppTheme(storedTheme, true);
        }
        if (typeof window.bindSettingsControls === 'function') {
          window.bindSettingsControls();
        }
        if (typeof window.bindHistoryControls === 'function') {
          window.bindHistoryControls();
        }
        if (typeof window.setupAllGlassSearches === 'function') {
          window.setupAllGlassSearches();
        }
        if (typeof window.syncFavoriteUI === 'function') {
          window.syncFavoriteUI();
        }
      } catch (_) {}

      if (window.AppRouter && typeof window.AppRouter.dispatch === 'function') {
        window.AppRouter.dispatch();
      }
      try {
        if (typeof window.initSubEngines === 'function') {
          window.initSubEngines();
        }
        if (window.stdCalc && typeof window.stdCalc.rebind === 'function') {
          window.stdCalc.rebind();
        }
      } catch (_) {}
    };

    ensureRouteScriptsLoaded(pathname).then(syncRuntime);

    const handleInput = (e) => {
      const target = e.target;
      if (!target || !window.SuiteSearchEngine) return;
      if (target.id === 'global-search-input') {
        window.SuiteSearchEngine.search('hub', target.value);
      } else if (target.id === 'fin-catalog-search') {
        window.SuiteSearchEngine.search('fin', target.value);
      } else if (target.id === 'fit-catalog-search') {
        window.SuiteSearchEngine.search('fit', target.value);
      } else if (target.id === 'math-catalog-search') {
        window.SuiteSearchEngine.search('math', target.value);
      } else if (target.id === 'other-catalog-search') {
        window.SuiteSearchEngine.search('other', target.value);
      }
    };

    document.addEventListener('input', handleInput);
    return () => {
      cancelled = true;
      document.removeEventListener('input', handleInput);
    };
  }, [pathname]);

  return null;
}
