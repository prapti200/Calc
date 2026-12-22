import { Inter, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import '../public/css/style.css';
import '../public/css/calculators.css';
import '../public/css/pawora-theme.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains',
  display: 'swap',
  preload: false,
});

export const metadata = {
  metadataBase: new URL('https://numzyra.com'),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  title: {
    default: 'Numzyra: Free Online Calculators – Finance, Health & Math',
    template: '%s | Numzyra',
  },
  description:
    'Use 45+ free online calculators for finance, health, math, and daily utilities. Get instant, accurate results with step-by-step formulas—100% private, no sign-up.',
  keywords: 'numzyra, free online calculators, finance calculators, health calculators, math solvers, scientific calculator, loan emi, salary calculator, body fat, slope calculator, percentage calculator',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-144x144.png', sizes: '144x144', type: 'image/png' },
      { url: '/icon.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon.png', sizes: '512x512', type: 'image/png' },
      { url: '/favicon.ico', sizes: '48x48 32x32 16x16', type: 'image/x-icon' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '192x192', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    siteName: 'Numzyra',
    title: 'Numzyra: Free Online Calculators – Finance, Health & Math',
    description:
      'Use 45+ free online calculators for finance, health, math, and daily utilities. Get instant, accurate results with step-by-step formulas—100% private, no sign-up.',
    url: 'https://numzyra.com/',
    type: 'website',
    images: ['/assets/numzyra-logo-full.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Numzyra: Free Online Calculators – Finance, Health & Math',
    description:
      'Use 45+ free online calculators for finance, health, math, and daily utilities. Get instant, accurate results with step-by-step formulas—100% private, no sign-up.',
    images: ['/assets/numzyra-logo-full.jpg'],
  },
};

const globalWebsiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Numzyra',
  alternateName: ['Numzyra Calculators', 'numzyra.com'],
  url: 'https://numzyra.com/',
  description:
    'Numzyra is a free, privacy-first online calculator suite with 45+ tools covering Finance, Health & Fitness, Math Solvers, Daily Utilities, and Scientific tools.',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: 'https://numzyra.com/?q={search_term_string}',
    },
    'query-input': 'required name=search_term_string',
  },
};

export const viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
};

const earlyBootstrapScript = `
  (function() {
    function syncThemeAttrs(theme) {
      var t = (theme === 'dark') ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', t);
      if (document.body) document.body.setAttribute('data-theme', t);
      var bL = document.getElementById('theme-btn-light');
      var bD = document.getElementById('theme-btn-dark');
      if (bL) bL.classList.toggle('active', t === 'light');
      if (bD) bD.classList.toggle('active', t === 'dark');
      return t;
    }
    try {
      var t = localStorage.getItem('filezenith_theme') || 'light';
      syncThemeAttrs(t);
      var m = localStorage.getItem('calcCatalogViewMode') || 'grid';
      document.documentElement.setAttribute('data-catalog-mode', m);
      if (document.body) document.body.setAttribute('data-catalog-mode', m);
      document.addEventListener('DOMContentLoaded', function() {
        try {
          syncThemeAttrs(localStorage.getItem('filezenith_theme') || 'light');
        } catch (_) {}
      });
    } catch (e) {}

    window.setAppTheme = function(theme, silent) {
      var t = syncThemeAttrs(theme);
      try { localStorage.setItem('filezenith_theme', t); } catch (_) {}
      if (!silent && typeof window.showToast === 'function') {
        window.showToast(t === 'dark' ? 'Switched to Night (Dark) Mode' : 'Switched to Day (Light) Mode');
      }
    };

    window.normalizeSuiteKey = function(key) {
      if (!key) return 'all';
      key = String(key).toLowerCase().trim();
      if (key === 'finance' || key === 'financial' || key === 'fin') return 'financial';
      if (key === 'health' || key === 'fitness' || key === 'fit' || key === 'health-fitness') return 'fitness';
      if (key === 'math' || key === 'mathematics' || key === 'math-solvers') return 'math';
      if (key === 'utility' || key === 'utilities' || key === 'other' || key === 'everyday' || key === 'daily-utilities' || key === 'internet' || key === 'weather' || key === 'transportation' || key === 'entertainment') return 'other';
      if (key === 'standard' || key === 'scientific') return 'standard';
      if (key === 'zenith-hub' || key === 'hub' || key === 'all') return 'all';
      return key;
    };

    window.navigateToTab = function(tabKey, btnEl) {
      var navKey = window.normalizeSuiteKey(tabKey);
      var secId = (navKey === 'all') ? 'view-zenith-hub' : ('view-' + navKey);
      var sections = document.querySelectorAll('.view-section');
      for (var i = 0; i < sections.length; i++) {
        sections[i].classList.toggle('active', sections[i].id === secId);
      }
      var pills = document.querySelectorAll('.zenith-nav-dropdown');
      for (var j = 0; j < pills.length; j++) {
        var p = pills[j];
        var match = (btnEl && p === btnEl) || (!btnEl && p.getAttribute('onclick') && (
          p.getAttribute('onclick').indexOf("'" + navKey + "'") !== -1 ||
          (navKey === 'financial' && p.getAttribute('onclick').indexOf("'finance'") !== -1) ||
          (navKey === 'all' && p.getAttribute('onclick').indexOf("'all'") !== -1)
        ));
        p.classList.toggle('active', !!match);
      }
      var menuItems = document.querySelectorAll('.mobile-nav-item');
      for (var k = 0; k < menuItems.length; k++) {
        var m = menuItems[k];
        var mTab = m.getAttribute('data-tab');
        var mMatch = (mTab === 'zenith-hub' && navKey === 'all') ||
                     (mTab === 'finance' && navKey === 'financial') ||
                     (mTab === 'fitness' && navKey === 'fitness') ||
                     (mTab === 'math' && navKey === 'math') ||
                     (mTab === 'other' && navKey === 'other') ||
                     (mTab === navKey);
        m.classList.toggle('active', !!mMatch);
      }
      var catViews = {
        'financial': { cat: 'fin-catalog-view', det: 'fin-detail-view', obj: window.FinancialCalcs },
        'fitness': { cat: 'fit-catalog-view', det: 'fit-detail-view', obj: window.FitnessCalcs },
        'math': { cat: 'math-catalog-view', det: 'math-detail-view', obj: window.MathCalcs },
        'other': { cat: 'other-catalog-view', det: 'other-detail-view', obj: window.OtherCalcs }
      };
      if (catViews[navKey]) {
        var cEl = document.getElementById(catViews[navKey].cat);
        var dEl = document.getElementById(catViews[navKey].det);
        if (cEl) cEl.style.display = 'block';
        if (dEl) dEl.style.display = 'none';
        if (catViews[navKey].obj && typeof catViews[navKey].obj.showCatalog === 'function') {
          catViews[navKey].obj.showCatalog();
        }
      } else if (navKey === 'standard' && window.stdCalc) {
        window.stdCalc.setScientificMode(true);
      }
      if (!window.AppRouter || !window.AppRouter.isDispatching) {
        try {
          var targetPath = (navKey === 'all') ? '/' : ('/' + navKey);
          if (window.location.pathname !== targetPath) {
            history.pushState({ path: targetPath }, '', targetPath);
          }
        } catch (_) {}
      }
      if (window.AppRouter && !window.AppRouter.isDispatching) {
        if (navKey === 'all') {
          window.AppRouter.onHubOpened();
        } else {
          window.AppRouter.onCatalogOpened(navKey);
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.handleMobileNavSelect = function(tabKey, btnEl) {
      if (typeof window.closeMobileNavMenu === 'function') {
        window.closeMobileNavMenu(false);
      } else {
        var pop = document.getElementById('mobile-nav-popover');
        if (pop) pop.classList.remove('open');
        var btn = document.getElementById('mobile-menu-toggle-btn');
        if (btn) {
          btn.classList.remove('active');
          btn.setAttribute('aria-expanded', 'false');
        }
      }
      var navKey = window.normalizeSuiteKey(tabKey);
      window.navigateToTab(navKey, btnEl);
    };

    window.toggleMobileNavMenu = function(e) {
      if (e && e.stopPropagation) e.stopPropagation();
      var pop = document.getElementById('mobile-nav-popover');
      var btn = document.getElementById('mobile-menu-toggle-btn');
      if (!pop) return;
      if (pop.classList.contains('open')) {
        if (typeof window.closeMobileNavMenu === 'function') {
          window.closeMobileNavMenu(true);
        } else {
          pop.classList.remove('open');
          if (btn) {
            btn.classList.remove('active');
            btn.setAttribute('aria-expanded', 'false');
          }
        }
      } else {
        if (typeof window.openMobileNavMenu === 'function') {
          window.openMobileNavMenu();
        } else {
          pop.classList.add('open');
          if (btn) {
            btn.classList.add('active');
            btn.setAttribute('aria-expanded', 'true');
          }
        }
      }
    };

    window.openMobileNavMenu = function() {
      var pop = document.getElementById('mobile-nav-popover');
      var btn = document.getElementById('mobile-menu-toggle-btn');
      if (!pop) return;
      pop.classList.add('open');
      if (btn) {
        btn.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
      try {
        history.pushState({ mobileOverlay: 'suites-menu' }, '', window.location.href);
      } catch (_) {}
    };

    window.closeMobileNavMenu = function(popHistory) {
      if (typeof popHistory === 'undefined') popHistory = true;
      var pop = document.getElementById('mobile-nav-popover');
      var btn = document.getElementById('mobile-menu-toggle-btn');
      var wasOpen = pop && pop.classList.contains('open');
      if (pop) pop.classList.remove('open');
      if (btn) {
        btn.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');
      }
      if (wasOpen && popHistory && history.state && history.state.mobileOverlay === 'suites-menu') {
        history.back();
      }
    };

    window.toggleSettings = function(e) {
      if (e && e.stopPropagation) e.stopPropagation();
      if (window.__appSettingsReady && typeof window.__appToggleSettings === 'function') {
        window.__appToggleSettings(e === true);
        return;
      }
      var pop = document.getElementById('settings-popover');
      var btn = document.getElementById('settings-toggle-btn');
      if (!pop) return;
      var willOpen = (e === true) ? false : !pop.classList.contains('open');
      pop.classList.toggle('open', willOpen);
      if (btn) {
        btn.classList.toggle('active', willOpen);
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      }
    };
  })();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalWebsiteSchema) }}
        />
        <link rel="preload" href="/js/router.js?v=20261217_v26" as="script" />
        <link rel="preload" href="/js/standard-calc.js?v=20261217_v26" as="script" />
        <link rel="preload" href="/js/app.js?v=20261217_v26" as="script" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9049766896835830"
          crossOrigin="anonymous"
        />
      </head>
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: earlyBootstrapScript }} />
        {children}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-3FXQ2P3NRK"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-ga4" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-3FXQ2P3NRK');
          `}
        </Script>
      </body>
    </html>
  );
}
