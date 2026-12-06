'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const CORE_SCRIPTS = [
  '/js/router.js?v=20261207_v16',
  '/js/standard-calc.js?v=20261207_v16',
  '/js/math-calcs.js?v=20261207_v16',
  '/js/financial-calcs.js?v=20261207_v16',
  '/js/fitness-calcs.js?v=20261207_v16',
  '/js/other-calcs.js?v=20261207_v16',
  '/js/seo-guide.js?v=20261207_v16',
  '/js/pdf-report.js?v=20261207_v16',
  '/js/app.js?v=20261207_v16'
];

// Heavy optional PDF dependency deferred so calculators & keypads initialize immediately
const DEFERRED_SCRIPTS = [
  '/js/html2pdf.bundle.min.js'
];

function injectOrderedBatch(srcs) {
  return new Promise((resolve) => {
    const missing = srcs.filter((src) => !document.querySelector(`script[data-omni-src="${src}"]`));
    if (missing.length === 0) {
      resolve();
      return;
    }
    let remaining = missing.length;
    const onDone = () => {
      remaining -= 1;
      if (remaining <= 0) resolve();
    };
    // async = false tells the browser to download in parallel over HTTP/2 and execute strictly in DOM order
    missing.forEach((src) => {
      const el = document.createElement('script');
      el.src = src;
      el.async = false;
      el.setAttribute('data-omni-src', src);
      el.onload = onDone;
      el.onerror = onDone;
      document.body.appendChild(el);
    });
  });
}

function ensureLegacyScriptsLoaded() {
  if (typeof window === 'undefined') return Promise.resolve();
  if (!window.__omniScriptsPromise) {
    window.__omniScriptsPromise = injectOrderedBatch(CORE_SCRIPTS).then(() => {
      const loadDeferred = () => { injectOrderedBatch(DEFERRED_SCRIPTS); };
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(loadDeferred, { timeout: 2000 });
      } else {
        setTimeout(loadDeferred, 1200);
      }
    });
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
      try {
        if (typeof window.initSubEngines === 'function') {
          window.initSubEngines();
        }
        if (window.stdCalc && typeof window.stdCalc.rebind === 'function') {
          window.stdCalc.rebind();
        }
      } catch (_) {}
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
