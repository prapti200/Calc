'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const LEGACY_SCRIPTS = [
  '/js/router.js?v=20261205_v14',
  '/js/standard-calc.js?v=20261205_v14',
  '/js/financial-calcs.js?v=20261205_v14',
  '/js/fitness-calcs.js?v=20261205_v14',
  '/js/math-calcs.js?v=20261205_v14',
  '/js/other-calcs.js?v=20261205_v14',
  '/js/seo-guide.js?v=20261205_v14',
  '/js/html2pdf.bundle.min.js',
  '/js/pdf-report.js',
  '/js/app.js?v=20261205_v14'
];

function loadScriptSequential(src) {
  return new Promise((resolve) => {
    const existing = document.querySelector(`script[data-omni-src="${src}"]`);
    if (existing) {
      resolve();
      return;
    }
    const el = document.createElement('script');
    el.src = src;
    el.async = false;
    el.setAttribute('data-omni-src', src);
    el.onload = () => resolve();
    el.onerror = () => resolve();
    document.body.appendChild(el);
  });
}

function ensureLegacyScriptsLoaded() {
  if (typeof window === 'undefined') return Promise.resolve();
  if (!window.__omniScriptsPromise) {
    window.__omniScriptsPromise = LEGACY_SCRIPTS.reduce(
      (chain, src) => chain.then(() => loadScriptSequential(src)),
      Promise.resolve()
    );
  }
  return window.__omniScriptsPromise;
}

export default function OmniCalcClient({ initialHtml }) {
  const containerRef = useRef(null);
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
    };

    ensureLegacyScriptsLoaded().then(syncRuntime);

    // Attach delegated input listener to guarantee instant search on mobile & desktop
    const container = containerRef.current;
    if (!container) return () => { cancelled = true; };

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

    container.addEventListener('input', handleInput);
    return () => {
      cancelled = true;
      container.removeEventListener('input', handleInput);
    };
  }, [pathname]);

  return (
    <div
      ref={containerRef}
      id="omnicalc-app-root"
      dangerouslySetInnerHTML={{ __html: initialHtml }}
      suppressHydrationWarning
    />
  );
}
