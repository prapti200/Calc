import { Inter, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import '../public/css/style.css';
import '../public/css/calculators.css';
import '../public/css/pawora-theme.css';
import './tool-design.css';
import './quick-help.css';
import './percentage.css';
import './math-hub.css';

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
    default: 'Numzyra — Free Online Financial, Health & Math Calculators',
    template: '%s | Numzyra',
  },
  description: 'Numzyra — Free 100% client-side suite of calculators for US & Indian Finance, Health & Fitness, Math Solvers, and Daily Utilities.',
  keywords: 'numzyra, calculator, modern calculator, scientific calculator, loan emi, mortgage calculator, 401k planner, compound interest, sip calculator, bmi gauge, unit converter, age calculator, gpa calculator',
  other: {
    'google-adsense-account': 'ca-pub-9049766896835830',
  },
  icons: {
    icon: [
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
    title: 'Numzyra — Free Online Financial, Health & Math Calculators',
    description: '100% Client-Side Calculation Suite for Finance, Health, Math, and Daily Utilities.',
    url: 'https://numzyra.com',
    type: 'website',
    images: ['/assets/numzyra-logo-full.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Numzyra — Free Online Financial, Health & Math Calculators',
    description: '100% Client-Side Calculation Suite for Finance, Health, Math, and Daily Utilities.',
    images: ['/assets/numzyra-logo-full.jpg'],
  },
};

export const viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
};

const ASSET_VER = process.env.NEXT_PUBLIC_ASSET_VERSION || '20261225_v1';

const earlyBootstrapScript = `
  (function() {
    window.__OMNI_ASSET_VER__ = ${JSON.stringify(ASSET_VER)};
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
    try {
      var savedConsent = localStorage.getItem('numzyra_consent_v1');
      var gpcOn = !!(typeof navigator !== 'undefined' && navigator.globalPrivacyControl);
      window.gtag('consent', 'default', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'denied',
        wait_for_update: 500,
        region: ['AT','BE','BG','CH','CY','CZ','DE','DK','EE','ES','FI','FR','GB','GR','HR','HU','IE','IS','IT','LI','LT','LU','LV','MT','NL','NO','PL','PT','RO','SE','SI','SK']
      });
      if (savedConsent === 'denied') {
        window.gtag('consent', 'update', {
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
          analytics_storage: 'denied'
        });
      } else if (savedConsent === 'granted') {
        window.gtag('consent', 'update', {
          ad_storage: 'granted',
          ad_user_data: gpcOn ? 'denied' : 'granted',
          ad_personalization: gpcOn ? 'denied' : 'granted',
          analytics_storage: 'granted'
        });
      } else if (gpcOn) {
        window.gtag('consent', 'update', {
          ad_user_data: 'denied',
          ad_personalization: 'denied'
        });
      }
    } catch (_) {}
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
        <link rel="preload" href={`/js/router.js?v=${ASSET_VER}`} as="script" />
        <link rel="preload" href={`/js/app.js?v=${ASSET_VER}`} as="script" />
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
            window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
            window.gtag('js', new Date());
            window.gtag('config', 'G-3FXQ2P3NRK');
          `}
        </Script>
      </body>
    </html>
  );
}
