'use client';

import { useEffect } from 'react';
import { bindScientific } from './bindScientific';
import { usePathname } from 'next/navigation';

function getAssetVer() {
  if (typeof window !== 'undefined' && window.__OMNI_ASSET_VER__) {
    return window.__OMNI_ASSET_VER__;
  }
  return process.env.NEXT_PUBLIC_ASSET_VERSION || '20261225_v1';
}

function getEssentialScripts(ver) {
  return [
    `/js/router.js?v=${ver}`,
    `/js/app.js?v=${ver}`,
  ];
}

function getSuiteScriptMap(ver) {
  return {
    standard: `/js/standard-calc.js?v=${ver}`,
    financial: `/js/financial-calcs.js?v=${ver}`,
    fitness: `/js/fitness-calcs.js?v=${ver}`,
    math: `/js/math-calcs.js?v=${ver}`,
    other: `/js/other-calcs.js?v=${ver}`,
  };
}

const EXPECTED_SCRIPT_GLOBALS = {
  '/js/router.js': () => Boolean(window.AppRouter),
  '/js/app.js': () => Boolean(window.__omniAppReady && typeof window.initSubEngines === 'function'),
  '/js/standard-calc.js': () => Boolean(window.stdCalc),
  '/js/financial-calcs.js': () => Boolean(window.FinancialCalcs && typeof window.FinancialCalcs.init === 'function'),
  '/js/fitness-calcs.js': () => Boolean(window.FitnessCalcs && typeof window.FitnessCalcs.init === 'function'),
  '/js/math-calcs.js': () => Boolean(window.MathCalcs && typeof window.MathCalcs.init === 'function'),
  '/js/other-calcs.js': () => Boolean(window.OtherCalcs && typeof window.OtherCalcs.init === 'function'),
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

function loadSingleOrderedScript(src) {
  const cleanKey = src.split('?')[0];
  window.__omniScriptPromises = window.__omniScriptPromises || {};
  window.__omniEngineErrors = window.__omniEngineErrors || {};

  const checkReady = EXPECTED_SCRIPT_GLOBALS[cleanKey];
  if (checkReady && checkReady()) {
    delete window.__omniEngineErrors[cleanKey];
    return Promise.resolve({ src: cleanKey, ok: true });
  }

  if (window.__omniScriptPromises[cleanKey]) {
    return window.__omniScriptPromises[cleanKey];
  }

  const p = new Promise((resolve, reject) => {
    const stale = document.querySelector(`script[data-omni-src^="${cleanKey}"]`);
    if (stale && stale.dataset.omniLoaded !== '1') {
      stale.remove();
    } else if (stale && stale.dataset.omniLoaded === '1' && (!checkReady || checkReady())) {
      resolve({ src: cleanKey, ok: true });
      return;
    }

    const el = document.createElement('script');
    el.src = src;
    el.async = false;
    el.setAttribute('data-omni-src', src);

    el.onload = () => {
      if (checkReady && !checkReady()) {
        el.remove();
        delete window.__omniScriptPromises[cleanKey];
        const err = new Error(`Engine script ${cleanKey} loaded but did not register its runtime global.`);
        window.__omniEngineErrors[cleanKey] = err.message;
        reject(err);
        return;
      }
      el.dataset.omniLoaded = '1';
      delete window.__omniEngineErrors[cleanKey];
      resolve({ src: cleanKey, ok: true });
    };

    el.onerror = () => {
      el.remove();
      delete window.__omniScriptPromises[cleanKey];
      const err = new Error(`Failed to load script: ${src}`);
      window.__omniEngineErrors[cleanKey] = err.message;
      reject(err);
    };

    document.body.appendChild(el);
  });

  window.__omniScriptPromises[cleanKey] = p;
  return p;
}

function injectOrderedBatch(srcs) {
  if (typeof window === 'undefined') return Promise.resolve([]);
  return Promise.all(srcs.map((src) => loadSingleOrderedScript(src)));
}

function reportScriptLoadError(err) {
  console.error('Numzyra engine load error:', err);
  if (typeof window !== 'undefined' && typeof window.showToast === 'function') {
    window.showToast('Unable to load calculator engine. Please retry or refresh.', '⚠️');
  }
}

function ensureRouteScriptsLoaded(pathname) {
  if (typeof window === 'undefined') return Promise.resolve();
  const ver = getAssetVer();
  const suiteMap = getSuiteScriptMap(ver);

  window.__ensureLegacyScript = (src) => {
    const clean = src.split('?')[0];
    const resolved = src.includes('?v=') || clean === '/js/html2pdf.bundle.min.js' ? src : `${clean}?v=${ver}`;
    return injectOrderedBatch([resolved]);
  };

  window.__ensureCategoryScripts = (cat) => {
    const batch = [];
    if (cat && suiteMap[cat]) batch.push(suiteMap[cat]);
    if (cat && cat !== 'all') batch.push(`/js/seo-guide.js?v=${ver}`);
    const filteredBatch = window.__omniSuppressAutoEngineRetry
      ? batch.filter((src) => !(window.__omniEngineErrors && window.__omniEngineErrors[src.split('?')[0]]))
      : batch;
    if (filteredBatch.length === 0) {
      return Promise.resolve([]);
    }
    return injectOrderedBatch(filteredBatch).then((res) => {
      if (typeof window.initSubEngines === 'function') {
        window.initSubEngines();
      }
      return res;
    });
  };

  const activeSuite = detectRouteSuite(pathname);
  const essentialsPromise = injectOrderedBatch(getEssentialScripts(ver));
  const suitePromise = activeSuite && suiteMap[activeSuite]
    ? injectOrderedBatch([suiteMap[activeSuite]])
    : Promise.resolve([]);

  return {
    essentialsPromise,
    routePromise: Promise.all([essentialsPromise, suitePromise]),
  };
}

export default function OmniCalcClient() {
  const pathname = usePathname();
  useEffect(bindScientific, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let cancelled = false;

    const syncRuntime = (suppressFailedRetry = false) => {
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
        const prevSuppress = Boolean(window.__omniSuppressAutoEngineRetry);
        window.__omniSuppressAutoEngineRetry = suppressFailedRetry;
        try {
          window.AppRouter.dispatch();
        } finally {
          window.__omniSuppressAutoEngineRetry = prevSuppress;
        }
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

    const { essentialsPromise, routePromise } = ensureRouteScriptsLoaded(pathname);
    routePromise
      .then(() => syncRuntime(false))
      .catch((err) => {
        if (!cancelled) {
          essentialsPromise
            .catch(() => {})
            .finally(() => {
              if (!cancelled) {
                reportScriptLoadError(err);
                syncRuntime(true);
              }
            });
        }
      });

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
