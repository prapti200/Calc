'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { ESSENTIAL_SCRIPTS, VER } from '@/lib/runtime-assets';

const SUITE_SCRIPT_MAP = {
  financial: `/js/financial-calcs.js?v=${VER}`,
  fitness: `/js/fitness-calcs.js?v=${VER}`,
  math: `/js/math-calcs.js?v=${VER}`,
  other: `/js/other-calcs.js?v=${VER}`
};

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
      el.onerror = () => {
        delete window.__omniScriptPromises[cleanKey];
        el.remove();
        resolve();
      };
      document.body.appendChild(el);
    });
    return window.__omniScriptPromises[cleanKey];
  });
  return Promise.all(promises);
}

function ensureRouteScriptsLoaded() {
  window.__ensureLegacyScript = (src) => injectOrderedBatch([src]);
  window.__ensureReportScripts = () => injectOrderedBatch([`/js/pdf-report.js?v=${VER}`]);
  window.__ensureCategoryScripts = (cat) => injectOrderedBatch([
    SUITE_SCRIPT_MAP[cat], `/js/seo-guide.js?v=${VER}`, `/js/pdf-report.js?v=${VER}`
  ].filter(Boolean));

  // The static page already identifies the correct suite, including legacy aliases.
  const view = document.querySelector('.view-section.active')?.id.replace(/^view-/, '');
  const batch = [...ESSENTIAL_SCRIPTS];
  if (SUITE_SCRIPT_MAP[view]) batch.push(SUITE_SCRIPT_MAP[view]);
  if (SUITE_SCRIPT_MAP[view] || view === 'standard') {
    batch.push(`/js/seo-guide.js?v=${VER}`, `/js/pdf-report.js?v=${VER}`);
  }
  return injectOrderedBatch(batch);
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
        if (document.getElementById('paw-hub-search')) {
          const saved = window.location.hash === '#saved';
          if (searchQ) window.applySearchToCatalog(searchQ);
          else if (saved) window.openSavedCalculators();
        }
      } catch (_) {}
    };

    ensureRouteScriptsLoaded().then(syncRuntime);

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
