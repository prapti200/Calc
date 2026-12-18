'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const VER = '20261217_v26';

const ESSENTIAL_SCRIPTS = [
  `/js/router.js?v=${VER}`,
  `/js/standard-calc.js?v=${VER}`,
  `/js/app.js?v=${VER}`
];

const SUITE_SCRIPT_MAP = {
  financial: `/js/financial-calcs.js?v=${VER}`,
  fitness: `/js/fitness-calcs.js?v=${VER}`,
  math: `/js/math-calcs.js?v=${VER}`,
  other: `/js/other-calcs.js?v=${VER}`
};

const ALL_DEFERRED_ADDONS = [
  `/js/financial-calcs.js?v=${VER}`,
  `/js/fitness-calcs.js?v=${VER}`,
  `/js/math-calcs.js?v=${VER}`,
  `/js/other-calcs.js?v=${VER}`,
  `/js/seo-guide.js?v=${VER}`,
  `/js/pdf-report.js?v=${VER}`,
  '/js/html2pdf.bundle.min.js'
];

function detectRouteSuite(pathname) {
  const p = (pathname || '/').toLowerCase();
  if (p.includes('financial') || p.includes('finance') || p.includes('loan') || p.includes('emi') || p.includes('salary') || p.includes('inflation') || p.includes('heloc') || p.includes('sip') || p.includes('roi') || p.includes('discount')) {
    return 'financial';
  }
  if (p.includes('fitness') || p.includes('health') || p.includes('body-fat') || p.includes('bmi') || p.includes('bmr') || p.includes('protein') || p.includes('ovulation') || p.includes('pregnancy') || p.includes('bsa')) {
    return 'fitness';
  }
  if (p.includes('math') || p.includes('percent') || p.includes('fraction') || p.includes('lcm') || p.includes('gcd') || p.includes('factor') || p.includes('stats') || p.includes('statistics') || p.includes('triangle') || p.includes('volume') || p.includes('area') || p.includes('slope') || p.includes('quadratic') || p.includes('binary') || p.includes('hex') || p.includes('exponent') || p.includes('log') || p.includes('root') || p.includes('ratio') || p.includes('rounding')) {
    return 'math';
  }
  if (p.includes('other') || p.includes('utilit') || p.includes('gpa') || p.includes('grade') || p.includes('fuel') || p.includes('mileage') || p.includes('bra') || p.includes('stair') || p.includes('gravel') || p.includes('density') || p.includes('tire') || p.includes('horsepower')) {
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
    batch.push(`/js/seo-guide.js?v=${VER}`);
    return injectOrderedBatch(batch);
  };

  const activeSuite = detectRouteSuite(pathname);
  const initialBatch = [...ESSENTIAL_SCRIPTS];
  if (activeSuite && SUITE_SCRIPT_MAP[activeSuite]) {
    initialBatch.push(SUITE_SCRIPT_MAP[activeSuite]);
    initialBatch.push(`/js/seo-guide.js?v=${VER}`);
  }

  return injectOrderedBatch(initialBatch).then(() => {
    const loadIdleAddons = () => {
      const idleBatch = ALL_DEFERRED_ADDONS.filter((s) => !s.includes('html2pdf'));
      injectOrderedBatch(idleBatch).then(() => {
        if (typeof window.initSubEngines === 'function') window.initSubEngines();
      });
      setTimeout(() => {
        injectOrderedBatch(['/js/html2pdf.bundle.min.js']);
      }, 1500);
    };
    if (!window.__omniIdleScheduled) {
      window.__omniIdleScheduled = true;
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(loadIdleAddons, { timeout: 2200 });
      } else {
        setTimeout(loadIdleAddons, 900);
      }
    }
  });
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
        const searchQ = new URLSearchParams(window.location.search).get('q');
        if (searchQ && window.SuiteSearchEngine) {
          const inp = document.getElementById('global-search-input');
          if (inp) inp.value = searchQ;
          window.SuiteSearchEngine.search('hub', searchQ);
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
