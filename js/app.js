/* ==========================================================================
   CALC• MODERN CALCULATOR - MAIN APPLICATION ORCHESTRATOR
   ========================================================================== */

(function () {
  'use strict';

  // --- 1. TOAST SYSTEM ---
  function showToast(message, icon = '✓') {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span style="color:var(--accent-green);font-weight:bold;">${icon}</span> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px) scale(0.95)';
      toast.style.transition = 'all 0.2s ease';
      setTimeout(() => toast.remove(), 200);
    }, 2400);
  }
  window.showToast = showToast;

  // --- 2. THEME SWITCHER (Day / Night Mode) ---
  function getStoredTheme() {
    try { return localStorage.getItem('filezenith_theme') || 'light'; } catch (_) { return 'light'; }
  }

  function applyTheme(theme) {
    const t = (theme === 'dark') ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    if (document.body) document.body.setAttribute('data-theme', t);
    try { localStorage.setItem('filezenith_theme', t); } catch (_) {}
    const themeBtnLight = document.getElementById('theme-btn-light');
    const themeBtnDark = document.getElementById('theme-btn-dark');
    if (themeBtnLight) themeBtnLight.classList.toggle('active', t === 'light');
    if (themeBtnDark) themeBtnDark.classList.toggle('active', t === 'dark');
  }

  function setAppTheme(theme, silent = false) {
    const t = (theme === 'dark') ? 'dark' : 'light';
    applyTheme(t);
    if (!silent) {
      showToast(t === 'dark' ? 'Switched to Night (Dark) Mode' : 'Switched to Day (Light) Mode');
    }
  }

  window.applyTheme = applyTheme;
  window.setAppTheme = setAppTheme;

  // --- 3. SOUND TOGGLE (Settings & FX) ---
  function getStoredSound() {
    try { return localStorage.getItem('omnicalc_sound') !== 'false'; } catch (_) { return true; }
  }
  let soundEnabled = getStoredSound();

  function updateSoundState() {
    soundEnabled = getStoredSound();
    const soundSwitch = document.getElementById('settings-sound-switch');
    if (soundSwitch) {
      soundSwitch.checked = soundEnabled;
    }
    if (window.stdCalc) {
      window.stdCalc.audioEnabled = soundEnabled;
    }
  }

  // --- 4. SETTINGS POPOVER MENU ---
  function syncSettingsUI() {
    applyTheme(getStoredTheme());
    updateSoundState();
    const currSel = document.getElementById('global-currency-select');
    if (currSel) {
      let curr = window.FinancialCalcs?.currency;
      if (!curr) {
        try { curr = localStorage.getItem('omnicalc_currency') || '₹'; } catch (_) { curr = '₹'; }
      }
      currSel.value = curr;
    }
  }

  function toggleSettings(forceClose = false) {
    const settingsPopover = document.getElementById('settings-popover');
    const settingsToggleBtn = document.getElementById('settings-toggle-btn');
    if (!settingsPopover) return;
    const wasOpen = settingsPopover.classList.contains('open');
    if (forceClose || wasOpen) {
      settingsPopover.classList.remove('open');
      if (settingsToggleBtn) {
        settingsToggleBtn.classList.remove('active');
        settingsToggleBtn.setAttribute('aria-expanded', 'false');
      }
    } else {
      if (typeof window.closeMobileNavMenu === 'function') {
        window.closeMobileNavMenu(false);
      }
      const navDrop = document.getElementById('nav-search-dropdown');
      if (navDrop) navDrop.style.display = 'none';
      const pawDrop = document.getElementById('paw-hub-search-dropdown');
      if (pawDrop) pawDrop.style.display = 'none';
      syncSettingsUI();
      settingsPopover.classList.add('open');
      if (settingsToggleBtn) {
        settingsToggleBtn.classList.add('active');
        settingsToggleBtn.setAttribute('aria-expanded', 'true');
      }
    }
  }

  window.__appToggleSettings = toggleSettings;
  window.__appSettingsReady = true;
  window.toggleSettings = function (e) {
    if (e === true) {
      toggleSettings(true);
      return;
    }
    if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
    toggleSettings(false);
  };

  function bindSettingsControls() {
    syncSettingsUI();

    const themeBtnLight = document.getElementById('theme-btn-light');
    if (themeBtnLight && !themeBtnLight.getAttribute('onclick') && !themeBtnLight.dataset.bound) {
      themeBtnLight.dataset.bound = '1';
      themeBtnLight.addEventListener('click', () => {
        setAppTheme('light');
      });
    }

    const themeBtnDark = document.getElementById('theme-btn-dark');
    if (themeBtnDark && !themeBtnDark.getAttribute('onclick') && !themeBtnDark.dataset.bound) {
      themeBtnDark.dataset.bound = '1';
      themeBtnDark.addEventListener('click', () => {
        setAppTheme('dark');
      });
    }

    const soundSwitch = document.getElementById('settings-sound-switch');
    if (soundSwitch && !soundSwitch.dataset.bound) {
      soundSwitch.dataset.bound = '1';
      soundSwitch.addEventListener('change', () => {
        soundEnabled = soundSwitch.checked;
        try { localStorage.setItem('omnicalc_sound', String(soundEnabled)); } catch (_) {}
        updateSoundState();
        showToast(soundEnabled ? 'Key click sounds enabled' : 'Key click sounds muted');
      });
    }

    const currSelect = document.getElementById('global-currency-select');
    if (currSelect && !currSelect.dataset.appCurrBound) {
      currSelect.dataset.appCurrBound = '1';
      currSelect.addEventListener('change', (e) => {
        const val = e.target.value;
        try { localStorage.setItem('omnicalc_currency', val); } catch (_) {}
        if (window.FinancialCalcs && typeof window.FinancialCalcs.setCurrency === 'function') {
          if (!currSelect.dataset.currBound) {
            window.FinancialCalcs.setCurrency(val, true);
            showToast(`Currency set to ${val}`);
          }
        } else {
          document.querySelectorAll('.curr-symbol').forEach(el => { el.textContent = val; });
          showToast(`Currency set to ${val}`);
        }
      });
    }

    const settingsToggleBtn = document.getElementById('settings-toggle-btn');
    if (settingsToggleBtn && !settingsToggleBtn.getAttribute('onclick') && !settingsToggleBtn.dataset.bound) {
      settingsToggleBtn.dataset.bound = '1';
      settingsToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSettings(false);
      });
    }

    const settingsCloseBtn = document.getElementById('settings-close-btn');
    if (settingsCloseBtn && !settingsCloseBtn.dataset.bound) {
      settingsCloseBtn.dataset.bound = '1';
      settingsCloseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSettings(true);
      });
    }

    const settingsOpenHistory = document.getElementById('settings-open-history');
    if (settingsOpenHistory && !settingsOpenHistory.dataset.bound) {
      settingsOpenHistory.dataset.bound = '1';
      settingsOpenHistory.addEventListener('click', (e) => {
        if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        toggleSettings(true);
        openHistory();
      });
    }

    const settingsClearHistory = document.getElementById('settings-clear-history');
    if (settingsClearHistory && !settingsClearHistory.dataset.bound) {
      settingsClearHistory.dataset.bound = '1';
      settingsClearHistory.addEventListener('click', (e) => {
        if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        clearAllCalcHistory();
      });
    }
  }

  function readCalcHistory() {
    try {
      const parsed = JSON.parse(localStorage.getItem('omnicalc_history') || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function escapeHistoryHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderHistoryDrawer() {
    const items = readCalcHistory();
    const badge = document.getElementById('history-count-badge');
    if (badge) badge.textContent = String(items.length);

    const list = document.getElementById('history-list');
    if (!list) return;
    if (items.length === 0) {
      list.innerHTML = '<div class="history-empty">No calculations recorded yet.<br>Do some math to see history here!</div>';
      return;
    }
    list.innerHTML = items.map((item, idx) => `
      <div class="history-item" role="button" tabindex="0" onclick="window.restoreCalcHistoryIndex(${idx})">
        <div class="history-expr">${escapeHistoryHtml(item.expr || '')}</div>
        <div class="history-res">${escapeHistoryHtml(item.result || '')}</div>
      </div>
    `).join('');
  }
  window.renderHistoryDrawer = renderHistoryDrawer;

  window.recordCalcHistory = function (expr, result, routePath) {
    const cleanExpr = String(expr || '').trim();
    const cleanRes = String(result ?? '').trim();
    if (!cleanExpr || !cleanRes) return;
    const list = readCalcHistory();
    if (list.length > 0 && list[0].expr === cleanExpr && list[0].result === cleanRes) {
      return;
    }
    list.unshift({
      expr: cleanExpr,
      result: cleanRes,
      route: routePath || window.location.pathname || '/',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    if (list.length > 50) list.length = 50;
    try { localStorage.setItem('omnicalc_history', JSON.stringify(list)); } catch (_) {}
    if (window.stdCalc) window.stdCalc.history = list.slice();
    renderHistoryDrawer();
  };

  window.restoreCalcHistoryIndex = function (idx) {
    const items = readCalcHistory();
    const item = items[idx];
    if (!item) return;
    closeHistory();
    const itemRoute = item.route || '';
    const activeStd = document.getElementById('view-standard')?.classList.contains('active');
    if (itemRoute && itemRoute !== '/' && !itemRoute.includes('/standard') && !itemRoute.includes('/scientific') && window.AppRouter) {
      window.AppRouter.navigate(itemRoute);
      showToast(`Opened ${item.expr}`);
      return;
    }
    const restoreIntoStd = () => {
      if (window.stdCalc && typeof window.stdCalc.restoreFromHistory === 'function') {
        window.stdCalc.restoreFromHistory(item.result);
      }
    };
    if (!activeStd && typeof window.navigateToTab === 'function') {
      Promise.resolve(window.navigateToTab('standard')).then(() => setTimeout(restoreIntoStd, 40));
    } else {
      restoreIntoStd();
    }
  };

  function clearAllCalcHistory() {
    try { localStorage.removeItem('omnicalc_history'); } catch (_) {}
    if (window.stdCalc) {
      window.stdCalc.history = [];
    }
    renderHistoryDrawer();
    showToast('Calculation history cleared');
  }

  window.bindSettingsControls = bindSettingsControls;
  bindSettingsControls();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindSettingsControls);
  }

  // Close Settings on clicking outside
  document.addEventListener('click', (e) => {
    const settingsPopover = document.getElementById('settings-popover');
    const settingsToggleBtn = document.getElementById('settings-toggle-btn');
    if (settingsPopover && settingsPopover.classList.contains('open')) {
      if (!settingsPopover.contains(e.target) && (!settingsToggleBtn || !settingsToggleBtn.contains(e.target))) {
        toggleSettings(true);
      }
    }
  });

  // Close Settings on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      toggleSettings(true);
      closeHistory();
    }
  });

  // --- 5. HISTORY DRAWER (Live DOM Lookup Safe Across Next.js Transitions) ---
  function openHistory() {
    if (typeof window.closeMobileNavMenu === 'function') {
      window.closeMobileNavMenu(false);
    }
    renderHistoryDrawer();
    const bd = document.getElementById('history-drawer-backdrop');
    if (bd) {
      bd.classList.add('open');
    }
  }
  window.openHistory = openHistory;

  function closeHistory() {
    const bd = document.getElementById('history-drawer-backdrop');
    if (bd) {
      bd.classList.remove('open');
    }
  }
  window.closeHistory = closeHistory;

  function bindHistoryControls() {
    const histBtn = document.getElementById('history-toggle-btn');
    if (histBtn && !histBtn.dataset.histBound) {
      histBtn.dataset.histBound = '1';
      histBtn.addEventListener('click', (e) => {
        if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        toggleSettings(true);
        openHistory();
      });
    }

    const closeBtn = document.getElementById('close-history-btn');
    if (closeBtn && !closeBtn.dataset.histBound) {
      closeBtn.dataset.histBound = '1';
      closeBtn.addEventListener('click', (e) => {
        if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        closeHistory();
      });
    }

    const clearBtn = document.getElementById('clear-history-btn');
    if (clearBtn && !clearBtn.dataset.histBound) {
      clearBtn.dataset.histBound = '1';
      clearBtn.addEventListener('click', (e) => {
        if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        clearAllCalcHistory();
      });
    }

    const bd = document.getElementById('history-drawer-backdrop');
    if (bd && !bd.dataset.histBound) {
      bd.dataset.histBound = '1';
      bd.addEventListener('click', (e) => {
        if (e.target === bd) closeHistory();
      });
    }

    renderHistoryDrawer();
  }
  window.bindHistoryControls = bindHistoryControls;
  bindHistoryControls();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindHistoryControls);
  }

  // Record interactive category panel calculations (debounced to avoid keystroke spam)
  let __panelHistTimer = null;
  function captureActivePanelHistory(targetEl) {
    const panel = targetEl?.closest?.('.calc-panel');
    if (!panel || panel.id === 'calc-machine') return;
    const activeSec = panel.closest('.view-section.active');
    if (!activeSec || activeSec.id === 'view-zenith-hub' || activeSec.id === 'view-standard') return;
    const titleEl = panel.querySelector('.panel-title-group h2, .panel-title-group h3') ||
      document.querySelector(`#${activeSec.id} .calc-active-main-title`);
    const resultEl = panel.querySelector('.result-value-huge, [id^="res-"], [id$="-res-total"], .stat-box-val');
    const exprLabel = (titleEl?.textContent || 'Calculator').trim();
    const resVal = (resultEl?.textContent || '').trim();
    if (exprLabel && resVal && resVal !== '—' && resVal !== '--' && resVal !== 'NaN') {
      window.recordCalcHistory(`${exprLabel}`, resVal, window.location.pathname);
    }
  }
  document.addEventListener('change', (e) => {
    if (e.target?.closest?.('.calc-panel') && !e.target.closest('#calc-machine')) {
      clearTimeout(__panelHistTimer);
      __panelHistTimer = setTimeout(() => captureActivePanelHistory(e.target), 350);
    }
  });
  document.addEventListener('input', (e) => {
    if (e.target?.closest?.('.calc-panel') && !e.target.closest('#calc-machine')) {
      clearTimeout(__panelHistTimer);
      __panelHistTimer = setTimeout(() => captureActivePanelHistory(e.target), 1100);
    }
  });
  document.addEventListener('click', (e) => {
    const btn = e.target?.closest?.('.calc-panel button');
    if (btn && !btn.closest('#calc-machine') && !btn.classList.contains('pdf-btn')) {
      clearTimeout(__panelHistTimer);
      __panelHistTimer = setTimeout(() => captureActivePanelHistory(btn), 180);
    }
  });

  // --- 5. CATEGORY TABS & VIEW ROUTER ---
  const categoryTabs = document.querySelectorAll('.cat-tab-btn');
  const viewSections = document.querySelectorAll('.view-section');

  function switchView(targetViewId, targetSubSection = null) {
    // Update tab pills
    categoryTabs.forEach(tab => {
      tab.classList.toggle('active', tab.dataset.view === targetViewId);
    });

    // Toggle view sections
    viewSections.forEach(sec => {
      const isMatch = sec.id === `view-${targetViewId}`;
      sec.classList.toggle('active', isMatch);
    });

    // Handle sub-box activation across all categories (do not pre-select when entering category)
    if (targetViewId === 'financial' && window.FinancialCalcs) {
      window.FinancialCalcs.showCalculator(targetSubSection);
    } else if (targetViewId === 'fitness' && window.FitnessCalcs) {
      window.FitnessCalcs.showCalculator(targetSubSection);
    } else if (targetViewId === 'math' && window.MathCalcs) {
      window.MathCalcs.showCalculator(targetSubSection);
    } else if (targetViewId === 'other' && window.OtherCalcs) {
      window.OtherCalcs.showCalculator(targetSubSection);
    } else if (targetViewId === 'standard' && window.stdCalc) {
      if (targetSubSection === 'scientific') {
        window.stdCalc.setScientificMode(true);
      }
    }

    // Scroll to top or sub-section
    if (targetSubSection) {
      setTimeout(() => {
        const subEl = document.getElementById(targetSubSection);
        if (subEl) {
          subEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          subEl.classList.remove('highlight-pulse');
          void subEl.offsetWidth;
          subEl.classList.add('highlight-pulse');
          setTimeout(() => subEl.classList.remove('highlight-pulse'), 2100);
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const view = tab.dataset.view;
      switchView(view);
    });
  });

  // Global launcher handler for card clicks
  window.navigateToCalc = function (category, calcId) {
    if (category === 'all') category = 'standard';
    switchView(category, calcId);
  };

  // --- COMPREHENSIVE SYNONYMS & RELATED KEYWORDS DICTIONARY ---
  const SYNONYM_MAP = {
    // Vehicles & Auto
    'car': ['auto loan', 'auto lease', 'car loan', 'auto financing', 'vehicle', 'automobile', 'gas mileage', 'fuel cost', 'horsepower', 'auto rebate', 'auto'],
    'cars': ['auto loan', 'auto lease', 'car loan', 'vehicle', 'automobile', 'car', 'auto'],
    'vehicle': ['auto loan', 'auto lease', 'car loan', 'automobile', 'gas mileage', 'fuel cost', 'car', 'auto'],
    'vehicles': ['auto loan', 'auto lease', 'car loan', 'automobile', 'car', 'auto'],
    'auto': ['auto loan', 'auto lease', 'car loan', 'vehicle', 'automobile', 'car', 'auto rebate'],
    'bike': ['bicycle', 'cycling', 'speed', 'distance', 'pace', 'calories burned'],
    'fuel': ['gas', 'gasoline', 'petrol', 'diesel', 'mileage', 'mpg', 'fuel cost'],
    'gas': ['fuel', 'petrol', 'gasoline', 'mileage', 'mpg', 'fuel cost'],
    'mileage': ['gas', 'fuel', 'mpg', 'distance', 'speed', 'commute'],
    'horsepower': ['hp', 'engine', 'power', 'torque', 'watts', 'vehicle'],

    // Real Estate & Homes
    'home': ['mortgage', 'house', 'property', 'flat', 'realty', 'rent vs buy', 'refinance', 'down payment', 'amortization', 'real estate'],
    'house': ['home', 'mortgage', 'property', 'flat', 'realty', 'rent vs buy', 'refinance', 'down payment'],
    'flat': ['home', 'house', 'apartment', 'rent', 'mortgage'],
    'property': ['mortgage', 'home', 'real estate', 'depreciation', 'rent', 'refinance', 'tax'],
    'rent': ['rent vs buy', 'lease', 'rental', 'landlord', 'tenant'],
    'mortgage': ['home loan', 'house loan', 'amortization', 'pmi', 'property tax', 'refinance'],

    // Loans, Debt & Banking
    'loan': ['emi', 'borrow', 'lending', 'debt', 'mortgage', 'personal loan', 'student loan', 'interest', 'amortization'],
    'loans': ['loan', 'emi', 'borrow', 'debt', 'mortgage'],
    'emi': ['loan', 'monthly payment', 'installment', 'debt', 'interest', 'borrow'],
    'debt': ['payoff', 'snowball', 'avalanche', 'credit card', 'loan', 'emi', 'borrow'],
    'borrow': ['loan', 'emi', 'debt', 'credit', 'interest'],
    'credit': ['credit card', 'payoff', 'score', 'debt', 'interest', 'apr'],
    'interest': ['simple interest', 'compound interest', 'apr', 'apy', 'fd', 'rd', 'return'],
    'fd': ['fixed deposit', 'certificate of deposit', 'cd', 'compound interest', 'savings'],
    'rd': ['recurring deposit', 'sip', 'savings', 'interest'],
    'sip': ['mutual fund', 'systematic investment', 'compound interest', 'wealth', 'invest'],
    'invest': ['investment', 'roi', 'stocks', 'crypto', 'return', 'wealth', 'sip', '401k'],
    'investment': ['invest', 'roi', 'stocks', 'crypto', 'return', 'wealth', 'sip', '401k', 'roth ira'],

    // Taxes & Salary
    'tax': ['sales tax', 'income tax', 'vat', 'gst', 'paycheck', 'salary', 'bracket', 'deduction'],
    'taxes': ['tax', 'sales tax', 'income tax', 'vat', 'gst', 'paycheck'],
    'salary': ['income', 'paycheck', 'wages', 'hourly', 'pay', 'net pay', 'take home'],
    'wages': ['salary', 'hourly', 'paycheck', 'income', 'overtime'],
    'income': ['salary', 'paycheck', 'wages', 'earnings', 'tax'],
    'pay': ['salary', 'paycheck', 'wage', 'hourly', 'overtime'],
    'vat': ['sales tax', 'goods and services', 'gst', 'tax'],
    'gst': ['sales tax', 'vat', 'tax', 'duty'],

    // Diet, Fitness & Health
    'diet': ['calorie', 'deficit', 'macro', 'protein', 'carb', 'fat', 'nutrition', 'meal', 'tdee', 'bmr', 'weight loss'],
    'food': ['diet', 'calorie', 'macro', 'protein', 'nutrition', 'meal'],
    'nutrition': ['macro', 'protein', 'carb', 'fat', 'calorie', 'diet'],
    'gym': ['workout', 'one rep max', '1rm', 'exercise', 'muscle', 'strength', 'bench press', 'squat', 'deadlift', 'heart rate'],
    'workout': ['gym', 'exercise', 'calories burned', 'one rep max', 'heart rate', 'cardio', 'strength'],
    'exercise': ['workout', 'calories burned', 'met', 'running', 'cycling', 'gym', 'cardio'],
    'muscle': ['lean body mass', 'lbm', 'one rep max', 'protein', 'strength', 'muscle mass'],
    'weight': ['body mass index', 'bmi', 'ideal weight', 'healthy weight', 'weight loss', 'calorie deficit', 'body fat'],
    'bmi': ['body mass index', 'bmi calculator', 'bmi gauge', 'ideal weight', 'healthy weight', 'obesity'],
    'fat': ['body fat', 'army body fat', 'skin fold', 'bmi', 'lean body mass', 'weight loss', 'calorie'],
    'baby': ['pregnancy', 'due date', 'conception', 'ovulation', 'period', 'fetal', 'trimester', 'child'],
    'pregnant': ['pregnancy', 'due date', 'conception', 'ovulation', 'period', 'gestational'],
    'pregnancy': ['baby', 'due date', 'conception', 'ovulation', 'period', 'trimester', 'fertility'],
    'delivery': ['pregnancy due date', 'edd', 'birth', 'baby', 'conception'],
    'heart': ['heart rate', 'target heart rate', 'thr', 'pulse', 'bpm', 'cardio'],
    'cardio': ['running', 'pace', 'marathon', 'target heart rate', 'calories burned', 'cycling'],
    'run': ['running', 'pace', '5k', '10k', 'marathon', 'half marathon', 'speed', 'calories burned'],
    'running': ['pace', 'marathon', '5k', 'speed', 'run', 'calories burned'],

    // Math & Tools
    'percentage': ['percent', 'pct', 'ratio', 'fraction', 'discount', 'markup'],
    'percent': ['percentage', 'pct', 'ratio', 'fraction', 'discount'],
    'fraction': ['fractions', 'reducer', 'numerator', 'denominator', 'decimal', 'ratio', 'math'],
    'fractions': ['fraction', 'reducer', 'numerator', 'denominator', 'decimal'],
    'equation': ['quadratic', 'algebra', 'roots', 'parabola', 'solver'],
    'average': ['mean', 'median', 'mode', 'statistics', 'stats', 'data'],
    'stats': ['statistics', 'mean', 'median', 'mode', 'standard deviation', 'variance'],
    'probability': ['dice', 'coin flip', 'random', 'odds', 'lottery'],
    'dice': ['dice roller', 'random number', 'probability', 'roll', 'd6', 'd20'],
    'coin': ['coin flipper', 'heads tails', 'random', 'flip', 'probability'],
    'random': ['random number generator', 'rng', 'dice', 'coin flip', 'lottery', 'picker'],

    // Everyday Utilities
    'time': ['time duration', 'hours', 'minutes', 'time card', 'work hours', 'clock'],
    'hours': ['time duration', 'time card', 'work hours', 'hourly', 'paycheck'],
    'clock': ['time duration', 'world clock', 'stopwatch', 'timer', 'time zone'],
    'date': ['date difference', 'age calculator', 'calendar', 'countdown', 'days between'],
    'age': ['age calculator', 'age difference', 'birthday', 'date difference', 'chronological age', 'how old', 'days lived', 'birth date'],
    'birthday': ['age', 'age calculator', 'date difference', 'countdown', 'birth date'],
    'unit': ['unit converter', 'conversion', 'metric', 'imperial', 'length', 'weight', 'temperature'],
    'units': ['unit converter', 'conversion', 'metric', 'imperial'],
    'convert': ['converter', 'conversion', 'unit', 'currency', 'metric'],
    'conversion': ['unit converter', 'currency converter', 'convert', 'metric', 'imperial'],
    'temp': ['temperature', 'celsius', 'fahrenheit', 'kelvin', 'weather'],
    'temperature': ['celsius', 'fahrenheit', 'kelvin', 'weather', 'wind chill', 'heat index'],
    'weather': ['wind chill', 'heat index', 'dew point', 'humidity', 'temperature'],
    'speed': ['distance', 'time', 'pace', 'mph', 'kmh', 'velocity'],
    'love': ['love calculator', 'flames', 'crush', 'romance', 'relationship', 'compatibility'],
    'grade': ['gpa', 'grade calculator', 'college', 'school', 'marks', 'score', 'percentage'],
    'grades': ['gpa', 'grade calculator', 'college', 'school', 'marks'],
    'gpa': ['grade point average', 'college gpa', 'high school', 'grades', 'semester', 'cumulative'],
    'tip': ['tip calculator', 'gratuity', 'restaurant', 'bill split', 'dining'],
    'bill': ['bill split', 'tip calculator', 'split bill', 'dining', 'friends', 'expense'],
    'crypto': ['cryptocurrency', 'bitcoin', 'btc', 'ethereum', 'eth', 'profit', 'roi', 'coin'],
    'discount': ['sale', 'discount calculator', 'coupon', 'savings', 'percentage off'],
    'dog': ['dog age', 'puppy', 'pet', 'cat age'],
    'cat': ['cat age', 'kitten', 'pet', 'dog age']
  };

  function getSearchTerms(word) {
    if (!word) return [];
    const list = [word];
    if (word.endsWith('s') && word.length > 3) {
      list.push(word.slice(0, -1));
    }
    if (word.endsWith('es') && word.length > 4) {
      list.push(word.slice(0, -2));
    }
    const syns = SYNONYM_MAP[word];
    if (syns && Array.isArray(syns)) {
      syns.forEach(s => {
        if (!list.includes(s)) list.push(s);
      });
    }
    return list;
  }

  function matchesTerm(text, term) {
    if (!text || !term) return false;
    const cleanTerm = term.trim();
    if (!cleanTerm) return false;
    const escaped = cleanTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    // Prefix match at word boundary: word starts with the term (e.g. 'ag' matches 'Age', 'lo' matches 'Loan')
    const regex = new RegExp(`(^|[^a-z0-9])${escaped}`, 'i');
    return regex.test(text);
  }

  // --- FILEZENITH SUITE DETAIL SIDEBAR SEARCH FILTER ---
  function normalizeSearchText(str) {
    if (!str) return '';
    return str
      .toLowerCase()
      .replace(/&amp;/g, ' and ')
      .replace(/&/g, ' and ')
      .replace(/[+]/g, ' and ')
      .replace(/[\/\-_]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Helper to escape regex special characters
  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // Master Calculator Registry for instant search across all 44+ calculators
  window.getAllCalculatorsRegistry = function () {
    if (window._allCalculatorsMasterCache) {
      return window._allCalculatorsMasterCache;
    }

    const reg = (window.CALC_REGISTRY || window.AppRouter?.registry || []).map(r => {
      let rawCat = r.cat || 'other';
      let effectiveCat = rawCat;
      if (effectiveCat === 'utility' || effectiveCat === 'internet') effectiveCat = 'other';

      let catLabel = 'Daily Utilities';
      let catBadge = 'other';
      if (effectiveCat === 'financial') { catLabel = 'Finance'; catBadge = 'finance'; }
      else if (effectiveCat === 'fitness') { catLabel = 'Health & Fitness'; catBadge = 'fitness'; }
      else if (effectiveCat === 'math') { catLabel = 'Math'; catBadge = 'math'; }
      else if (effectiveCat === 'standard') { catLabel = 'Standard'; catBadge = 'finance'; }

      return {
        id: r.id,
        title: r.title,
        category: effectiveCat,
        categoryLabel: catLabel,
        categoryBadge: catBadge,
        slug: r.slug || '',
        aliases: (r.aliases || []).slice(),
        keywords: ''
      };
    });

    // Enrich with keywords from DOM cards if available
    try {
      document.querySelectorAll('.zenith-card, .feature-big-box, .compact-calc-link').forEach(el => {
        let targetId = el.getAttribute('data-calc-id');
        if (!targetId) {
          const oc = el.getAttribute('onclick') || '';
          const m = oc.match(/'([^']+)'/g);
          if (m && m.length >= 2) targetId = m[1].replace(/'/g, '');
        }
        if (!targetId) return;
        const kw = el.getAttribute('data-keywords') || '';
        const entry = reg.find(c => c.id === targetId);
        if (entry && kw) {
          entry.keywords = (entry.keywords + ' ' + kw).trim();
        }
      });
    } catch (e) {}

    window._allCalculatorsMasterCache = reg;
    return reg;
  };

  // Helper to highlight matching characters in title
  function highlightMatches(text, query) {
    if (!query) return text;
    const cleanQ = query.trim();
    const regex = new RegExp(`(${escapeRegExp(cleanQ)})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
  }

  // --- 44+ ALL CALCULATORS DOWNWARD AUTO-SUGGESTIONS & SWITCHER ENGINE ---
  window.filterDetailSwitcher = function (suitePrefix, rawQuery) {
    const query = normalizeSearchText(rawQuery);
    const clearBtn = document.getElementById(`${suitePrefix}-detail-search-clear`);
    if (clearBtn) {
      clearBtn.style.display = query ? 'flex' : 'none';
    }

    const suggestionsEl = document.getElementById(`${suitePrefix}-detail-suggestions`);
    const allCalculators = window.getAllCalculatorsRegistry();
    const words = query ? query.split(/\s+/).filter(Boolean) : [];

    // If query is empty, close suggestions dropdown and restore switch tab pills
    if (!query) {
      if (suggestionsEl) {
        suggestionsEl.innerHTML = '';
        suggestionsEl.classList.remove('active');
        suggestionsEl.style.display = 'none';
      }

      // Restore all pills
      document.querySelectorAll(`#${suitePrefix}-detail-view .switcher-pill`).forEach(pill => {
        pill.classList.remove('switcher-pill-hidden');
        pill.style.removeProperty('display');
        pill.removeAttribute('hidden');
      });

      // Restore all category headers
      document.querySelectorAll(`#${suitePrefix}-detail-view .sidebar-category-header-pill`).forEach(hdr => {
        hdr.classList.remove('switcher-pill-hidden');
        hdr.style.removeProperty('display');
        hdr.removeAttribute('hidden');
      });

      const noMatchMsg = document.getElementById(`${suitePrefix}-switcher-no-match`);
      if (noMatchMsg) noMatchMsg.style.display = 'none';
      return;
    }

    // High-precision priority scoring across all 44+ calculators
    const scoredList = [];
    allCalculators.forEach(calc => {
      const title = normalizeSearchText(calc.title || '');
      const id = normalizeSearchText(calc.id || '');
      const slug = normalizeSearchText(calc.slug || '');
      const aliases = (calc.aliases || []).map(a => normalizeSearchText(a));
      const keywords = normalizeSearchText(calc.keywords || '');
      const q = query;

      let score = 0;

      // 1. Exact match in title (top priority)
      if (title === q) {
        score += 100000;
      }
      // 2. Title starts with query (e.g. "age" -> "Age Calculator")
      else if (title.startsWith(q)) {
        score += 80000;
      }
      // 3. Word in title starts with query (e.g. "loan" -> "Auto Loan")
      else if (new RegExp('\\b' + escapeRegExp(q), 'i').test(title)) {
        score += 50000;
      }
      // 4. Exact match in alias or slug
      else if (aliases.includes(q) || slug === q) {
        score += 45000;
      }
      // 5. Alias starts with query
      else if (aliases.some(a => a.startsWith(q))) {
        score += 35000;
      }
      // 6. Word in alias starts with query
      else if (aliases.some(a => new RegExp('\\b' + escapeRegExp(q), 'i').test(a))) {
        score += 25000;
      }
      // 7. Multi-word all match in title or aliases
      else if (words.length > 1 && words.every(w => title.includes(w) || aliases.some(a => a.includes(w)))) {
        score += 20000;
      }
      // 8. Keyword word boundary match
      else if (new RegExp('\\b' + escapeRegExp(q), 'i').test(keywords)) {
        score += 15000;
      }
      // 9. Substring match inside title (e.g. "mortgage" matching "age")
      else if (title.includes(q)) {
        score += 3000;
      }
      // 10. Substring match inside keywords or aliases
      else if (keywords.includes(q) || aliases.some(a => a.includes(q))) {
        score += 1000;
      }

      if (score > 0) {
        scoredList.push({ calc, score });
      }
    });

    // Sort descending by relevance score (highest priority first)
    scoredList.sort((a, b) => b.score - a.score);

    // --- RENDER DOWNWARD AUTO-SUGGESTIONS DROPDOWN (MOBILE ONLY) ---
    const isMobile = window.innerWidth <= 820;

    if (suggestionsEl) {
      // On PC / Laptop, NEVER show the popup suggestions dropdown
      if (!isMobile) {
        suggestionsEl.innerHTML = '';
        suggestionsEl.classList.remove('active');
        suggestionsEl.style.display = 'none';
      } else {
        // On Mobile, show downward suggestions box
        if (scoredList.length === 0) {
          suggestionsEl.innerHTML = `
            <div class="detail-suggestion-empty">
              No calculators matching "<strong>${rawQuery.trim()}</strong>"
            </div>
          `;
          suggestionsEl.classList.add('active');
          suggestionsEl.style.display = 'flex';
        } else {
          const topMatches = scoredList.slice(0, 9);
          let itemsHtml = '';
          topMatches.forEach(({ calc }, index) => {
            const highlightedTitle = highlightMatches(calc.title, rawQuery);
            itemsHtml += `
              <div class="detail-suggestion-item ${index === 0 ? 'selected' : ''}" 
                   data-category="${calc.category}" 
                   data-target="${calc.id}" 
                   onclick="window.selectDetailSuggestion('${calc.category}', '${calc.id}', '${suitePrefix}')"
                   role="option">
                <div class="suggestion-left">
                  <div class="suggestion-title-row">
                    <span class="suggestion-title">${highlightedTitle}</span>
                    <span class="suggestion-category-badge category-badge-${calc.categoryBadge}">${calc.categoryLabel}</span>
                  </div>
                </div>
                <span class="suggestion-arrow">→</span>
              </div>
            `;
          });

          itemsHtml += `
            <div class="detail-suggestion-hint">
              <span>Showing top ${topMatches.length} of ${scoredList.length} calculators across all suites</span>
              <span>Tap to open</span>
            </div>
          `;

          suggestionsEl.innerHTML = itemsHtml;
          suggestionsEl.classList.add('active');
          suggestionsEl.style.display = 'flex';
        }
      }
    }

    // --- SYNCHRONIZE SWITCH TAB PILLS BELOW SEARCH BAR ---
    const matchingIds = new Set(scoredList.map(item => item.calc.id));
    const matchingCategories = new Set(scoredList.map(item => item.calc.category));
    let visibleCount = 0;

    const pills = document.querySelectorAll(`#${suitePrefix}-detail-view .switcher-pill`);
    pills.forEach(pill => {
      const targetId = pill.getAttribute('data-target');
      const isMatch = matchingIds.has(targetId);
      if (isMatch) {
        pill.classList.remove('switcher-pill-hidden');
        pill.style.removeProperty('display');
        pill.removeAttribute('hidden');
        visibleCount++;
      } else {
        pill.classList.add('switcher-pill-hidden');
        pill.style.setProperty('display', 'none', 'important');
        pill.setAttribute('hidden', 'true');
      }
    });

    // Update category headers in the switch tab
    const headers = document.querySelectorAll(`#${suitePrefix}-detail-view .sidebar-category-header-pill`);
    headers.forEach(hdr => {
      const cat = hdr.getAttribute('data-category');
      const showHeader = matchingCategories.has(cat);
      if (showHeader) {
        hdr.classList.remove('switcher-pill-hidden');
        hdr.style.removeProperty('display');
        hdr.removeAttribute('hidden');
      } else {
        hdr.classList.add('switcher-pill-hidden');
        hdr.style.setProperty('display', 'none', 'important');
        hdr.setAttribute('hidden', 'true');
      }
    });

    const noMatchMsg = document.getElementById(`${suitePrefix}-switcher-no-match`);
    if (noMatchMsg) {
      noMatchMsg.style.display = (visibleCount === 0 && query) ? 'block' : 'none';
    }
  };

  // Click handler for suggestion item
  window.selectDetailSuggestion = function (category, calcId, suitePrefix) {
    const input = document.getElementById(`${suitePrefix}-detail-search`);
    if (input) input.value = '';

    const suggestionsEl = document.getElementById(`${suitePrefix}-detail-suggestions`);
    if (suggestionsEl) {
      suggestionsEl.innerHTML = '';
      suggestionsEl.classList.remove('active');
      suggestionsEl.style.display = 'none';
    }

    const clearBtn = document.getElementById(`${suitePrefix}-detail-search-clear`);
    if (clearBtn) clearBtn.style.display = 'none';

    window.filterDetailSwitcher(suitePrefix, '');

    if (window.openZenithCalc) {
      window.openZenithCalc(category, calcId);
    }
  };

  // Keyboard navigation & click-outside listeners for detail search
  document.addEventListener('keydown', function (e) {
    const activeInput = document.activeElement;
    if (!activeInput || !activeInput.classList.contains('detail-sidebar-search-input')) return;

    const wrap = activeInput.closest('.detail-sidebar-search-wrap');
    if (!wrap) return;
    const suggEl = wrap.querySelector('.detail-search-suggestions');
    if (!suggEl || suggEl.style.display === 'none') return;

    const items = Array.from(suggEl.querySelectorAll('.detail-suggestion-item'));
    if (items.length === 0) return;

    const currentIndex = items.findIndex(item => item.classList.contains('selected'));

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = (currentIndex + 1) % items.length;
      items.forEach(item => item.classList.remove('selected'));
      items[nextIndex].classList.add('selected');
      items[nextIndex].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prevIndex = (currentIndex - 1 + items.length) % items.length;
      items.forEach(item => item.classList.remove('selected'));
      items[prevIndex].classList.add('selected');
      items[prevIndex].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const selected = items[currentIndex >= 0 ? currentIndex : 0];
      if (selected) selected.click();
    } else if (e.key === 'Escape') {
      suggEl.style.display = 'none';
    }
  });

  // Re-open suggestions when clicking or focusing an input that already has text
  document.addEventListener('focusin', function (e) {
    if (e.target && e.target.classList.contains('detail-sidebar-search-input')) {
      const id = e.target.id || '';
      const prefix = id.split('-')[0];
      if (prefix && e.target.value.trim()) {
        window.filterDetailSwitcher(prefix, e.target.value);
      }
    }
  });

  // Close suggestions when clicking outside
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.detail-sidebar-search-wrap')) {
      document.querySelectorAll('.detail-search-suggestions').forEach(sugg => {
        sugg.style.display = 'none';
      });
    }
  });

  window.clearDetailSearch = function (suitePrefix) {
    const input = document.getElementById(`${suitePrefix}-detail-search`);
    if (input) {
      input.value = '';
      window.filterDetailSwitcher(suitePrefix, '');
      input.focus();
    }
  };

  // --- UNIFIED LEFT SIDEBAR CALCULATOR SWITCHER CLICK HANDLER ---
  document.addEventListener('click', function (e) {
    const pill = e.target.closest('.calc-detail-sidebar .switcher-pill');
    if (!pill) return;
    const cat = pill.getAttribute('data-category');
    const target = pill.getAttribute('data-target');
    if (cat && target && window.openZenithCalc) {
      e.preventDefault();
      e.stopImmediatePropagation();
      window.openZenithCalc(cat, target);
    }
  }, true);

  // --- FILEZENITH ACTIVE CALCULATOR TITLE SYNCHRONIZER ---
  window.updateActiveCalculatorTitle = function (suitePrefix, calcId) {
    const titleEl = document.getElementById(`${suitePrefix}-active-calc-title`);
    if (!titleEl) return;

    let title = '';
    const panel = document.getElementById(calcId);
    if (panel) {
      const heading = panel.querySelector('.panel-title-group h1, .panel-title-group h2, .section-heading, .panel-title, h1, h2');
      if (heading) {
        title = heading.textContent.trim();
      }
    }

    if (!title) {
      const pill = document.querySelector(`#${suitePrefix}-detail-view .switcher-pill[data-target="${calcId}"]`);
      if (pill) {
        title = pill.textContent.trim();
      }
    }

    if (!title && window.ZenithTitles && window.ZenithTitles[calcId]) {
      title = window.ZenithTitles[calcId];
    }

    if (!title) {
      title = calcId.replace(/^sec-/, '').replace(/-calc$/, '').replace(/-/g, ' ').replace(/\w/g, c => c.toUpperCase());
    }

    titleEl.textContent = title;
  };

  // --- FILEZENITH MOBILE-FRIENDLY SMOOTH SCROLL HELPER ---
  window.scrollToActiveCalculator = function (suitePrefix) {
    setTimeout(function () {
      var detailView = document.getElementById(suitePrefix + '-detail-view');
      if (detailView && detailView.style.display !== 'none') {
        var headerCard = detailView.querySelector('.calc-detail-header-card') || detailView;
        var headerEl = document.querySelector('.app-header');
        var headerHeight = headerEl ? headerEl.offsetHeight : 64;
        var rect = headerCard.getBoundingClientRect();
        var topOffset = rect.top + (window.pageYOffset || document.documentElement.scrollTop) - headerHeight - 12;
        window.scrollTo({ top: Math.max(0, topOffset), behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 40);
  };

  // --- ON-DEMAND SECTION PARTIAL & ENGINE LOADER (Speed Optimization) ---
  const __partialPromises = {};
  window.ensureSectionLoaded = function (sectionId, requiredChildId) {
    if (!sectionId) return Promise.resolve();
    const isPage = sectionId.startsWith('view-page-');
    const partialKey = isPage ? 'view-pages' : sectionId;
    const cat = sectionId.startsWith('view-') ? sectionId.slice(5) : null;

    const existingEl = document.getElementById(sectionId);
    const isTrimmed = existingEl && existingEl.getAttribute('data-partial-trimmed') === '1';
    const childMissing = requiredChildId && !document.getElementById(requiredChildId);

    const scriptReadyPromise = (cat && typeof window.__ensureCategoryScripts === 'function' && (cat === 'standard' || cat === 'financial' || cat === 'fitness' || cat === 'math' || cat === 'other'))
      ? window.__ensureCategoryScripts(cat)
      : Promise.resolve();

    if (existingEl && (!isTrimmed || !childMissing)) {
      return scriptReadyPromise.then(() => {
        if (typeof window.initSubEngines === 'function') window.initSubEngines();
      }).catch((err) => {
        console.error('Engine load error:', err);
        if (window.showToast) window.showToast('Failed to load calculator engine. Please try again.', '⚠️');
        throw err;
      });
    }

    if (!__partialPromises[partialKey]) {
      __partialPromises[partialKey] = Promise.all([
        fetch(`/partials/${partialKey}.txt`).then((r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status} loading /partials/${partialKey}.txt`);
          return r.text();
        }),
        scriptReadyPromise
      ]).then(([htmlText]) => {
        if (htmlText) {
          const currentEl = document.getElementById(sectionId);
          if (!currentEl) {
            const mainEl = document.querySelector('main.main-wrapper');
            if (mainEl) {
              mainEl.insertAdjacentHTML('beforeend', htmlText);
            }
          } else if (currentEl.getAttribute('data-partial-trimmed') === '1' || (requiredChildId && !document.getElementById(requiredChildId))) {
            const tmp = document.createElement('div');
            tmp.innerHTML = htmlText;
            const fullSec = tmp.querySelector(`#${sectionId}`) || tmp.firstElementChild;
            if (fullSec) {
              currentEl.replaceWith(fullSec);
            }
          }
        }
        if (typeof window.initSubEngines === 'function') window.initSubEngines();
        if (window.stdCalc && typeof window.stdCalc.rebind === 'function') window.stdCalc.rebind();
        if (typeof window.setupAllGlassSearches === 'function') window.setupAllGlassSearches();
        if (typeof window.syncFavoriteUI === 'function') window.syncFavoriteUI();
      }).catch((err) => {
        delete __partialPromises[partialKey];
        console.error('Partial/engine load error:', err);
        if (window.showToast) window.showToast('Could not load calculator module. Please retry.', '⚠️');
        throw err;
      });
    }
    return __partialPromises[partialKey];
  };

  // Deferred PDF lazy stub: load html2pdf + pdf-report ONLY when user clicks PDF export
  if (!window.CalcPdfReport) {
    const loadPdfEngine = () => {
      const ver = window.__OMNI_ASSET_VER__ || '20261225_v1';
      return Promise.all([
        window.__ensureLegacyScript?.('/js/html2pdf.bundle.min.js'),
        window.__ensureLegacyScript?.(`/js/pdf-report.js?v=${ver}`)
      ]);
    };
    window.CalcPdfReport = {
      downloadCurrentPdf: () => loadPdfEngine().then(() => window.CalcPdfReport?.downloadCurrentPdf?.()),
      openReportModal: () => loadPdfEngine().then(() => window.CalcPdfReport?.openReportModal?.())
    };
  }

  // --- FILEZENITH ROUTING & FILTERING SYSTEM ---
  window.openZenithCalc = function (category, calcId) {
    if (typeof window.normalizeSuiteKey === 'function') {
      category = window.normalizeSuiteKey(category);
    } else {
      if (category === 'utility' || category === 'utilities' || category === 'internet' || category === 'everyday' || category === 'weather' || category === 'transportation' || category === 'entertainment') category = 'other';
      if (category === 'finance') category = 'financial';
      if (category === 'health') category = 'fitness';
    }
    const targetSecId = `view-${category}`;
    const existingSection = document.getElementById(targetSecId);
    const hasPanel = !!(calcId && document.getElementById(calcId));
    const hasSection = !!existingSection && (category === 'standard' || hasPanel || existingSection.getAttribute('data-partial-trimmed') !== '1');
    const engineLoaded = (category === 'standard') ||
      (category === 'financial' && !!window.FinancialCalcs) ||
      (category === 'fitness' && !!window.FitnessCalcs) ||
      (category === 'math' && !!window.MathCalcs) ||
      (category === 'other' && !!window.OtherCalcs);

    if (!hasSection || !engineLoaded) {
      return window.ensureSectionLoaded(targetSecId, calcId).then(() => window.openZenithCalc(category, calcId));
    }
    // Clear and close any open detail search suggestions dropdowns
    ['fin', 'fit', 'math', 'other'].forEach(p => {
      const inp = document.getElementById(`${p}-detail-search`);
      if (inp) inp.value = '';
      const sugg = document.getElementById(`${p}-detail-suggestions`);
      if (sugg) { sugg.innerHTML = ''; sugg.style.display = 'none'; }
      const clr = document.getElementById(`${p}-detail-search-clear`);
      if (clr) clr.style.display = 'none';
    });

    // Hide all view sections
    document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
    // Activate target view section
    const targetSection = document.getElementById(`view-${category}`);
    if (targetSection) {
      targetSection.classList.add('active');
    }

    // Sync ribbon nav button
    document.querySelectorAll('.zenith-nav-dropdown').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('onclick')?.includes(`'${category}'`));
    });

    if (!window.AppRouter || !window.AppRouter.isDispatching) {
      window.__omniSwitchedCalc = true;
    }

    // Call sub-engine calculator activator
    if (category === 'financial' && window.FinancialCalcs) {
      window.FinancialCalcs.showCalculator(calcId);
    } else if (category === 'fitness' && window.FitnessCalcs) {
      window.FitnessCalcs.showCalculator(calcId);
    } else if (category === 'math' && window.MathCalcs) {
      window.MathCalcs.showCalculator(calcId);
    } else if (category === 'other' && window.OtherCalcs) {
      window.OtherCalcs.showCalculator(calcId);
    } else if (category === 'standard' && window.stdCalc) {
      if (calcId === 'box-sci-mode') {
        window.stdCalc.setScientificMode(true);
      } else {
        window.stdCalc.setScientificMode(false);
      }
    }

    const suiteMap = { financial: 'fin', fitness: 'fit', math: 'math', other: 'other' };
    if (suiteMap[category] && window.updateActiveCalculatorTitle) {
      window.updateActiveCalculatorTitle(suiteMap[category], calcId);
    }

    if (window.AppRouter && !window.AppRouter.isDispatching) {
      window.AppRouter.onCalculatorOpened(calcId, category);
    }

    if (suiteMap[category] && window.scrollToActiveCalculator) {
      window.scrollToActiveCalculator(suiteMap[category]);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  window.backToZenithHub = function () {
    if (!document.getElementById('view-zenith-hub')) {
      return window.ensureSectionLoaded('view-zenith-hub').then(() => window.backToZenithHub());
    }
    document.querySelectorAll('.view-section').forEach(sec => {
      sec.classList.toggle('active', sec.id === 'view-zenith-hub');
    });
    document.querySelectorAll('.zenith-nav-dropdown').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('onclick')?.includes("'all'"));
    });
    if (window.AppRouter && !window.AppRouter.isDispatching) {
      window.AppRouter.onHubOpened();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.navigateToTab = function (tabKey, btnEl) {
    const navKey = typeof window.normalizeSuiteKey === 'function' ? window.normalizeSuiteKey(tabKey) : (
      (tabKey === 'zenith-hub' || tabKey === 'all') ? 'all' :
      (tabKey === 'finance' || tabKey === 'financial') ? 'financial' :
      (tabKey === 'health' || tabKey === 'fitness') ? 'fitness' :
      (tabKey === 'math' || tabKey === 'mathematics') ? 'math' :
      (tabKey === 'utility' || tabKey === 'utilities' || tabKey === 'other' || tabKey === 'everyday' || tabKey === 'internet' || tabKey === 'weather' || tabKey === 'transportation' || tabKey === 'entertainment') ? 'other' :
      (tabKey === 'scientific' || tabKey === 'standard') ? 'standard' : tabKey
    );

    const targetSecId = (navKey === 'all') ? 'view-zenith-hub' : `view-${navKey}`;
    const catViewIdMap = {
      financial: 'fin-catalog-view',
      fitness: 'fit-catalog-view',
      math: 'math-catalog-view',
      other: 'other-catalog-view',
    };
    const requiredCatElId = catViewIdMap[navKey] || null;
    const targetSecEl = document.getElementById(targetSecId);
    const hasFullCat = !!targetSecEl && (!requiredCatElId || !!document.getElementById(requiredCatElId));
    const engineLoaded = (navKey === 'all' || navKey === 'standard') ||
      (navKey === 'financial' && !!window.FinancialCalcs) ||
      (navKey === 'fitness' && !!window.FitnessCalcs) ||
      (navKey === 'math' && !!window.MathCalcs) ||
      (navKey === 'other' && !!window.OtherCalcs);
    if (!hasFullCat || !engineLoaded) {
      return window.ensureSectionLoaded(targetSecId, requiredCatElId).then(() => window.navigateToTab(navKey, btnEl));
    }

    // Update active state on upper ribbon navigation buttons
    document.querySelectorAll('.zenith-nav-dropdown').forEach(btn => {
      const match = (btnEl && btn === btnEl) || (!btnEl && (
        btn.getAttribute('onclick')?.includes(`'${navKey}'`) ||
        (navKey === 'financial' && btn.getAttribute('onclick')?.includes("'finance'")) ||
        (navKey === 'all' && btn.getAttribute('onclick')?.includes("'all'"))
      ));
      btn.classList.toggle('active', !!match);
    });

    if (navKey === 'all') {
      document.querySelectorAll('.view-section').forEach(sec => {
        sec.classList.toggle('active', sec.id === 'view-zenith-hub');
      });
      if (typeof window.filterZenith === 'function') {
        window.filterZenith('all');
      }
      if (window.AppRouter && !window.AppRouter.isDispatching) {
        window.AppRouter.onHubOpened();
      }
    } else {
      document.querySelectorAll('.view-section').forEach(sec => {
        sec.classList.toggle('active', sec.id === `view-${navKey}`);
      });
      if (navKey === 'financial' && window.FinancialCalcs) {
        window.FinancialCalcs.showCatalog();
      } else if (navKey === 'fitness' && window.FitnessCalcs) {
        window.FitnessCalcs.showCatalog();
      } else if (navKey === 'math' && window.MathCalcs) {
        window.MathCalcs.showCatalog();
      } else if (navKey === 'other' && window.OtherCalcs) {
        window.OtherCalcs.showCatalog();
      } else if (navKey === 'standard' && window.stdCalc) {
        window.stdCalc.setScientificMode(true);
      }
      if (window.AppRouter && !window.AppRouter.isDispatching) {
        window.AppRouter.onCatalogOpened(navKey);
      }
    }
    // Sync mobile hamburger menu active highlights
    document.querySelectorAll('.mobile-nav-item').forEach(item => {
      const itemTab = item.getAttribute('data-tab');
      const isMatch = (itemTab === 'zenith-hub' && navKey === 'all') ||
                      (itemTab === 'finance' && navKey === 'financial') ||
                      (itemTab === 'fitness' && navKey === 'fitness') ||
                      (itemTab === 'math' && navKey === 'math') ||
                      (itemTab === 'other' && navKey === 'other') ||
                      (itemTab === navKey);
      item.classList.toggle('active', !!isMatch);
    });

    // Only explicit directory navigation skips the home keypad.
    if (navKey === 'all' && btnEl) {
      window.setPawHubViewMode?.('grid');
      window.searchPaworaCatalog?.('');
      const field = document.getElementById('paw-hub-search');
      if (field) field.value = '';
      window.filterPaworaCatalog?.('all', document.querySelector('.paw-filter-pill[data-filter=all]'));
      requestAnimationFrame(() => document.querySelector('.nz-directory')?.scrollIntoView({block:'start',behavior:'instant'}));
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- STANDALONE PAGES (Privacy, About, Methodology, Contact, Terms, Disclaimer, Cookie Policy) ---
  window.navigateToPage = function (pageKey, pushHistory = true) {
    const pageMeta = {
      about: { slug: '/about', file: 'about-us.html', title: 'About Numzyra • Free Modern Online Calculator Suite (45+ Tools)' },
      methodology: { slug: '/methodology', file: 'editorial-policy.html', title: 'Formula & Accuracy Standards • Verified Calculator Math | Numzyra' },
      contact: { slug: '/contact', file: 'contact.html', title: 'Contact & Tool Requests • Numzyra Support | Numzyra' },
      privacy: { slug: '/privacy-policy', file: 'privacy-policy.html', title: 'Privacy Policy • Numzyra' },
      terms: { slug: '/terms', file: 'terms-of-service.html', title: 'Terms of Service • Numzyra' },
      disclaimer: { slug: '/disclaimer', file: 'terms-of-service.html', title: 'Financial & Medical Disclaimer • Numzyra' },
      cookie: { slug: '/cookie-policy', file: 'privacy-policy.html', title: 'Cookie Policy • Numzyra' },
      editorial: { slug: '/editorial-policy', file: 'editorial-policy.html', title: 'Editorial Policy & Standards' },
      affiliate: { slug: '/affiliate-disclosure', file: 'affiliate-disclosure.html', title: 'Affiliate Disclosure' },
      security: { slug: '/security', file: 'security.html', title: 'Security Architecture • Client-Side Browser Calculator | Numzyra' }
    };

    const targetId = `view-page-${pageKey}`;
    if (!document.getElementById(targetId)) {
      return window.ensureSectionLoaded(targetId).then(() => {
        if (document.getElementById(targetId)) {
          return window.navigateToPage(pageKey, pushHistory);
        }
        const info = pageMeta[pageKey];
        if (info && info.file) window.location.href = info.file;
      });
    }
    const targetSection = document.getElementById(targetId);

    // Remember previous calculator view to restore on Back / Close
    const activeSec = document.querySelector('.view-section.active');
    if (activeSec && !activeSec.id.startsWith('view-page-')) {
      window._lastActiveView = activeSec.id;
    }

    // Hide all view-sections, show target standalone page
    document.querySelectorAll('.view-section').forEach(sec => {
      sec.classList.toggle('active', sec.id === targetId);
    });

    // Un-highlight top ribbon tabs & mobile menu items
    document.querySelectorAll('.zenith-nav-dropdown, .cat-tab-btn, .mobile-nav-item').forEach(el => {
      el.classList.remove('active');
    });

    const info = pageMeta[pageKey] || { slug: `/${pageKey}`, title: pageKey.toUpperCase() };

    if (pushHistory && window.AppRouter && !window.AppRouter.isDispatching) {
      try {
        window.AppRouter.setAddressUrl(info.slug, info.title);
      } catch (e) {}
    } else {
      document.title = (pageKey === 'about' || pageKey === 'privacy' || pageKey === 'methodology' || pageKey === 'security' || pageKey === 'contact' || pageKey === 'terms' || pageKey === 'disclaimer' || pageKey === 'cookie')
        ? info.title
        : `${info.title} | Numzyra`;
    }
    if (pageKey === 'about') {
      let aboutLd = document.getElementById('calc-about-schema-ld');
      if (!aboutLd) {
        aboutLd = document.createElement('script');
        aboutLd.id = 'calc-about-schema-ld';
        aboutLd.type = 'application/ld+json';
        document.head.appendChild(aboutLd);
      }
      aboutLd.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "name": "About Numzyra • Free Modern Online Calculator Suite (45+ Tools)",
        "url": "https://numzyra.com/about",
        "description": "Numzyra is a privacy-first modern online calculator studio offering 45+ free online calculator suite tools."
      });
    } else if (pageKey === 'methodology') {
      let methLd = document.getElementById('calc-methodology-schema-ld');
      if (!methLd) {
        methLd = document.createElement('script');
        methLd.id = 'calc-methodology-schema-ld';
        methLd.type = 'application/ld+json';
        document.head.appendChild(methLd);
      }
      methLd.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "Formula & Accuracy Standards — Verified Financial, Clinical & IEEE 754 Calculator Math",
        "name": "Formula & Accuracy Standards • Verified Calculator Math | Numzyra",
        "url": "https://numzyra.com/methodology",
        "description": "Technical verification standards for accurate online calculator formulas, verified financial calculator math, and US Navy body fat & EMI formula standards.",
        "dateModified": "2026-12-01"
      });
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.backToPreviousView = function () {
    const targetId = window._lastActiveView || 'view-zenith-hub';
    const targetSec = document.getElementById(targetId) || document.getElementById('view-zenith-hub');

    document.querySelectorAll('.view-section').forEach(sec => {
      sec.classList.toggle('active', sec === targetSec);
    });

    // Ensure all calculator cards and sections are visible in Zenith Hub
    document.querySelectorAll('#view-zenith-hub .calc-topic-section').forEach(sec => {
      sec.classList.remove('calc-search-hidden');
      sec.style.display = '';
    });
    document.querySelectorAll('#view-zenith-hub .zenith-card, #view-zenith-hub .compact-calc-link').forEach(el => {
      el.classList.remove('calc-search-hidden');
      el.style.display = '';
    });

    if (targetId === 'view-zenith-hub') {
      document.querySelectorAll('.zenith-nav-dropdown').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('onclick')?.includes("'all'"));
      });
      if (window.AppRouter && !window.AppRouter.isDispatching) {
        window.AppRouter.onHubOpened();
      }
    } else {
      const cat = targetId.replace('view-', '');
      document.querySelectorAll('.zenith-nav-dropdown').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('onclick')?.includes(`'${cat}'`));
      });
      if (window.AppRouter && !window.AppRouter.isDispatching) {
        window.AppRouter.onCatalogOpened(cat);
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- MOBILE TOP-RIGHT 3-DASH HAMBURGER MENU HANDLERS ---
  window.toggleMobileNavMenu = function (e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const popover = document.getElementById('mobile-nav-popover');
    if (!popover) return;
    if (popover.classList.contains('open')) {
      window.closeMobileNavMenu(true);
    } else {
      window.openMobileNavMenu();
    }
  };

  window.openMobileNavMenu = function () {
    const popover = document.getElementById('mobile-nav-popover');
    const btn = document.getElementById('mobile-menu-toggle-btn');
    if (!popover) return;

    if (typeof toggleSettings === 'function') toggleSettings(true);

    popover.classList.add('open');
    btn?.classList.add('active');
    btn?.setAttribute('aria-expanded', 'true');

    // Push history state so the phone hardware / gesture Back button closes this menu
    try {
      history.pushState({ mobileOverlay: 'suites-menu' }, '', window.location.href);
    } catch (_) {}

    // Sync active state with currently visible section
    const activeSec = document.querySelector('.view-section.active');
    let activeKey = 'zenith-hub';
    if (activeSec) {
      if (activeSec.id === 'view-financial') activeKey = 'finance';
      else if (activeSec.id === 'view-fitness') activeKey = 'fitness';
      else if (activeSec.id === 'view-math') activeKey = 'math';
      else if (activeSec.id === 'view-other') activeKey = 'other';
      else if (activeSec.id === 'view-standard') activeKey = 'standard';
    }
    document.querySelectorAll('.mobile-nav-item').forEach(item => {
      item.classList.toggle('active', item.getAttribute('data-tab') === activeKey);
    });
  };

  window.closeMobileNavMenu = function (popHistory = true) {
    const popover = document.getElementById('mobile-nav-popover');
    const btn = document.getElementById('mobile-menu-toggle-btn');
    const wasOpen = popover?.classList.contains('open');

    if (popover) popover.classList.remove('open');
    if (btn) {
      btn.classList.remove('active');
      btn.setAttribute('aria-expanded', 'false');
    }

    // If closed via cross button (or code) and history was pushed, pop it cleanly
    if (wasOpen && popHistory && history.state && history.state.mobileOverlay === 'suites-menu') {
      history.back();
    }
  };

  window.handleMobileNavSelect = function (tabKey, btnEl) {
    window.closeMobileNavMenu(false);
    const navKey = typeof window.normalizeSuiteKey === 'function' ? window.normalizeSuiteKey(tabKey) : (
      (tabKey === 'zenith-hub') ? 'all' : (tabKey === 'finance') ? 'financial' : (tabKey === 'health') ? 'fitness' : (tabKey === 'utility' || tabKey === 'utilities') ? 'other' : tabKey
    );
    if (typeof window.navigateToTab === 'function') {
      window.navigateToTab(navKey, btnEl);
    }
  };

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.mobile-menu-anchor-wrap')) {
      window.closeMobileNavMenu(true);
    }
  });

  // Dual dismissal for phone Back button / gesture (Way 1: Cross button, Way 2: Phone Back)
  window.addEventListener('popstate', (e) => {
    const mobileMenu = document.getElementById('mobile-nav-popover');
    if (mobileMenu && mobileMenu.classList.contains('open')) {
      window.closeMobileNavMenu(false); // Closed via phone back, don't call history.back again
    }
    const settingsPop = document.getElementById('settings-popover');
    if (settingsPop && settingsPop.classList.contains('open')) {
      if (typeof toggleSettings === 'function') toggleSettings(true, false);
    }
    const historyBackdrop = document.getElementById('history-drawer-backdrop');
    if (historyBackdrop && historyBackdrop.classList.contains('open')) {
      if (typeof closeHistory === 'function') closeHistory(false);
    }
  });

  window.filterZenith = function (filterKey, btnEl) {
    // Ensure Zenith Hub is the active view
    const hubSec = document.getElementById('view-zenith-hub');
    if (hubSec && !hubSec.classList.contains('active')) {
      document.querySelectorAll('.view-section').forEach(sec => {
        sec.classList.toggle('active', sec.id === 'view-zenith-hub');
      });
    }

    // Update active state on upper ribbon navigation buttons
    const navButtons = document.querySelectorAll('.zenith-nav-dropdown');
    navButtons.forEach(btn => {
      const match = (btnEl && btn === btnEl) || (!btnEl && btn.getAttribute('onclick')?.includes(`'${filterKey}'`));
      btn.classList.toggle('active', !!match);
    });

    // Filter cards
    const cards = document.querySelectorAll('.zenith-card');
    let visibleCount = 0;

    cards.forEach(card => {
      const cat = card.dataset.category || '';
      const sub = card.dataset.sub || '';
      let match = false;
      if (filterKey === 'all') {
        match = true;
      } else if (filterKey === 'pregnancy') {
        match = sub === 'pregnancy';
      } else if (filterKey === 'fitness-only') {
        match = cat === 'fitness' && sub !== 'pregnancy';
      } else {
        match = cat === filterKey || sub === filterKey;
      }
      card.style.display = match ? 'flex' : 'none';
      if (match) visibleCount++;
    });

    // Update section title dynamically based on selected upper ribbon category
    const titleEl = document.getElementById('zenith-section-title');
    const titles = {
      'all': 'All Calculators',
      'financial': 'Financial Calculators',
      'fitness': 'Health & Fitness Calculators',
      'fitness-only': 'Fitness & Workout Calculators',
      'pregnancy': 'Pregnancy & Maternal Calculators',
      'math': 'Math & Algebra Solvers',
      'other': 'Daily Utilities & Tools',
      'standard': 'Standard & Scientific Keypad'
    };
    if (titleEl && titles[filterKey]) {
      titleEl.textContent = titles[filterKey];
    }

    // Update badge counter
    const badge = document.getElementById('zenith-count-badge');
    if (badge) {
      badge.textContent = `${visibleCount} ${visibleCount === 1 ? 'Calculator' : 'Calculators'}`;
    }
  };

  // --- 6. UNIFIED INSTANT SEARCH ENGINE (PRE-INDEXED, 0MS LATENCY, PRIORITY RANKING) ---
  const STOP_WORDS = new Set([
    'calculator', 'calculators', 'calc', 'calcs',
    'tool', 'tools', 'free', 'online', 'app', 'apps',
    'solver', 'solvers', 'software', 'suite', 'helper',
    'math', 'maths', 'financial', 'finance', 'fitness', 'health', 'utility', 'utilities'
  ]);

  window.SuiteSearchEngine = {
    suites: {
      'financial': {
        prefix: 'fin',
        catalogViewId: 'fin-catalog-view',
        searchInputId: 'fin-catalog-search',
        clearBtnId: 'fin-catalog-search-clear',
        sectionId: 'fin-search-results-section',
        gridId: 'fin-search-results-grid',
        compactId: 'fin-search-results-compact',
        titleId: 'fin-search-results-title',
        countId: 'fin-search-results-count',
        noResultsId: 'fin-search-no-results',
        sidebarListId: 'sidebar-list-financial',
        cardSelector: '.feature-big-box',
        unitLabel: 'Calculators'
      },
      'fitness': {
        prefix: 'fit',
        catalogViewId: 'fit-catalog-view',
        searchInputId: 'fit-catalog-search',
        clearBtnId: 'fit-catalog-search-clear',
        sectionId: 'fit-search-results-section',
        gridId: 'fit-search-results-grid',
        compactId: 'fit-search-results-compact',
        titleId: 'fit-search-results-title',
        countId: 'fit-search-results-count',
        noResultsId: 'fit-search-no-results',
        sidebarListId: 'sidebar-list-fitness',
        cardSelector: '.feature-big-box',
        unitLabel: 'Calculators'
      },
      'math': {
        prefix: 'math',
        catalogViewId: 'math-catalog-view',
        searchInputId: 'math-catalog-search',
        clearBtnId: 'math-catalog-search-clear',
        sectionId: 'math-search-results-section',
        gridId: 'math-search-results-grid',
        compactId: 'math-search-results-compact',
        titleId: 'math-search-results-title',
        countId: 'math-search-results-count',
        noResultsId: 'math-search-no-results',
        sidebarListId: 'sidebar-list-math',
        cardSelector: '.feature-big-box',
        unitLabel: 'Solvers'
      },
      'other': {
        prefix: 'other',
        catalogViewId: 'other-catalog-view',
        searchInputId: 'other-catalog-search',
        clearBtnId: 'other-catalog-search-clear',
        sectionId: 'other-search-results-section',
        gridId: 'other-search-results-grid',
        compactId: 'other-search-results-compact',
        titleId: 'other-search-results-title',
        countId: 'other-search-results-count',
        noResultsId: 'other-search-no-results',
        sidebarListId: 'sidebar-list-other',
        cardSelector: '.feature-big-box',
        unitLabel: 'Utilities'
      },
      'hub': {
        prefix: 'hub',
        catalogViewId: 'view-zenith-hub',
        searchInputId: 'global-search-input',
        clearBtnId: 'global-search-clear',
        sectionId: 'hub-search-results-section',
        gridId: 'hub-search-results-grid',
        compactId: 'hub-search-results-compact',
        titleId: 'hub-search-results-title',
        countId: 'hub-search-results-count',
        noResultsId: 'hub-search-no-results',
        sidebarListId: null,
        cardSelector: '.zenith-card',
        unitLabel: 'Calculators'
      }
    },

    _indices: {},

    normalizeKey(k) {
      if (!k) return 'hub';
      const s = String(k).toLowerCase();
      if (s === 'all' || s === 'hub' || s === 'zenith' || s === 'zenith-hub') return 'hub';
      if (s === 'fin' || s === 'financial') return 'financial';
      if (s === 'fit' || s === 'fitness' || s === 'health') return 'fitness';
      if (s === 'math') return 'math';
      if (s === 'other' || s === 'utilities' || s === 'utility') return 'other';
      return s;
    },

    initSuite(suiteKey) {
      const key = this.normalizeKey(suiteKey);
      if (this._indices[key]) return this._indices[key];

      const cfg = this.suites[key];
      if (!cfg) return null;

      const container = document.getElementById(cfg.catalogViewId);
      if (!container) return null;

      const standardSections = container.querySelectorAll(`.calc-topic-section:not(#${cfg.sectionId})`);
      const cards = [];
      const elements = container.querySelectorAll(cfg.cardSelector);

      elements.forEach(el => {
        // Skip elements inside search results section itself
        if (el.closest(`#${cfg.sectionId}`)) return;

        const titleEl = el.querySelector('.box-title') || el.querySelector('.zenith-card-title');
        const descEl = el.querySelector('.box-description') || el.querySelector('.zenith-card-desc');
        const tagsEl = el.querySelector('.box-tags-row');
        const rawTitle = (titleEl?.textContent || '').trim();
        const rawDesc = (descEl?.textContent || '').trim();
        const rawTags = (tagsEl?.textContent || '').trim();
        const rawKw = (el.dataset.keywords || '') + ' ' + (el.dataset.category || '') + ' ' + (el.dataset.sub || '');

        const titleLower = normalizeSearchText(rawTitle);
        const descLower = normalizeSearchText(rawDesc);
        const tagsLower = normalizeSearchText(rawTags);
        const kwLower = normalizeSearchText(rawKw);

        const titleWords = titleLower.split(/[\s\-_/]+/).filter(Boolean);
        const tagWords = tagsLower.split(/[\s\-_/]+/).filter(Boolean);
        const kwWords = kwLower.split(/[\s\-_/]+/).filter(Boolean);
        const descWords = descLower.split(/[\s\-_/]+/).filter(Boolean);

        const onclickAttr = el.getAttribute('onclick') || '';
        const calcIdMatch = onclickAttr.match(/'([^']+)'/);
        const calcId = calcIdMatch ? calcIdMatch[1] : (el.dataset.calcId || '');

        let compactLink = null;
        if (calcId) {
          compactLink = container.querySelector(`.compact-calc-link[data-calc-id="${calcId}"]`);
        }

        cards.push({
          element: el,
          calcId,
          title: rawTitle,
          titleLower,
          cleanTitle: titleLower.replace(/\s+calculators?/g, '').replace(/\s+solvers?/g, '').trim(),
          descLower,
          tagsLower,
          kwLower,
          titleWords,
          tagWords,
          kwWords,
          descWords,
          compactLink
        });
      });

      const index = {
        cfg,
        container,
        standardSections,
        cards
      };
      this._indices[key] = index;
      return index;
    },

    scoreCard(card, query, rawWords, coreWords) {
      const q = query;
      const isShort = q.length < 3;
      let score = 0;

      // 1. Exact title match (excluding generic "calculator")
      if (card.titleLower === q || card.cleanTitle === q) {
        score += 100000;
      }
      // 2. Title starts with query (e.g. "lo" -> "Loan Calculator")
      else if (card.titleLower.startsWith(q) || card.cleanTitle.startsWith(q)) {
        score += 80000;
      }
      // 3. Word in title starts with query (e.g. "lo" -> "Auto Loan", "Student Loan")
      else if (card.titleWords.some(w => w.startsWith(q))) {
        score += 50000;
      }
      // 4. Word in tags or keywords starts with query
      else if (card.tagWords.some(w => w.startsWith(q)) || card.kwWords.some(w => w.startsWith(q))) {
        score += 35000;
      }
      // 5. Word in title ends with query
      else if (card.titleWords.some(w => w.endsWith(q))) {
        score += 25000;
      }
      // 6. Word in tags or keywords ends with query
      else if (card.tagWords.some(w => w.endsWith(q)) || card.kwWords.some(w => w.endsWith(q))) {
        score += 20000;
      }
      // 7. Title contains query substring
      else if (card.titleLower.includes(q)) {
        score += 15000;
      }
      // 8. Tags or keywords contain query substring
      else if (card.tagsLower.includes(q) || card.kwLower.includes(q)) {
        score += 10000;
      }
      // 9. Word in description starts with query
      else if (card.descWords.some(w => w.startsWith(q))) {
        score += 5000;
      }
      // 10. Word in description ends with query
      else if (card.descWords.some(w => w.endsWith(q))) {
        score += 2500;
      }
      // 11. Description contains substring (only for queries >= 3 chars to prevent 2-char noise)
      else if (!isShort && card.descLower.includes(q)) {
        score += 500;
      }

      // Synonyms & related terms bonus
      const searchTerms = getSearchTerms(q);
      if (searchTerms.length > 1) {
        for (let i = 1; i < searchTerms.length; i++) {
          const syn = searchTerms[i];
          if (card.titleLower.includes(syn)) score += 15000;
          else if (card.kwLower.includes(syn) || card.tagsLower.includes(syn)) score += 8000;
          else if (!isShort && card.descLower.includes(syn)) score += 1000;
        }
      }

      // Multi-word bonus
      if (rawWords.length > 1) {
        const allMatched = rawWords.every(w => {
          if (card.titleLower.includes(w) || card.tagsLower.includes(w) || card.kwLower.includes(w)) return true;
          if (!isShort && card.descLower.includes(w)) return true;
          const terms = getSearchTerms(w);
          for (let j = 1; j < terms.length; j++) {
            if (card.titleLower.includes(terms[j]) || card.kwLower.includes(terms[j])) return true;
          }
          return false;
        });
        if (allMatched) score += 20000;
      }

      return score;
    },

    search(suiteKey, rawQuery) {
      const key = this.normalizeKey(suiteKey);
      const index = this.initSuite(key);
      if (!index) return;

      const { cfg, container, standardSections, cards } = index;
      const rawVal = (rawQuery || '').trim();
      const query = normalizeSearchText(rawVal);
      const clearBtn = document.getElementById(cfg.clearBtnId);
      if (clearBtn) {
        clearBtn.style.display = query ? 'flex' : 'none';
      }

      // Hide suggestions dropdown if present
      const searchSuggestions = document.getElementById('global-search-suggestions');
      if (searchSuggestions) {
        searchSuggestions.innerHTML = '';
        searchSuggestions.style.display = 'none';
      }

      const secEl = document.getElementById(cfg.sectionId);
      const gridEl = document.getElementById(cfg.gridId);
      const compactEl = document.getElementById(cfg.compactId);
      const titleEl = document.getElementById(cfg.titleId);
      const countEl = document.getElementById(cfg.countId);
      const noResultsEl = document.getElementById(cfg.noResultsId);

      // If query is empty: restore default view
      if (!query) {
        if (secEl) secEl.style.display = 'none';
        if (gridEl) gridEl.innerHTML = '';
        if (compactEl) compactEl.innerHTML = '';
        if (noResultsEl) noResultsEl.style.display = 'none';

        const filterControls = container.querySelectorAll('.fin-catalog-controls, .view-mode-bar');
        filterControls.forEach(ctrl => {
          ctrl.style.display = '';
        });

        standardSections.forEach(sec => {
          sec.classList.remove('calc-search-hidden');
          sec.style.display = '';
        });

        cards.forEach(c => {
          c.element.classList.remove('calc-search-hidden');
          c.element.style.display = '';
        });

        if (cfg.sidebarListId) {
          document.querySelectorAll(`#${cfg.sidebarListId} .sidebar-calc-item`).forEach(item => {
            item.classList.remove('calc-search-hidden');
            item.style.display = '';
          });
        } else if (key === 'hub') {
          document.querySelectorAll('.calc-directory-sidebar .sidebar-calc-item').forEach(el => {
            el.classList.remove('calc-search-hidden');
            el.style.display = '';
          });
          const badge = document.getElementById('zenith-count-badge');
          if (badge) badge.textContent = '44 Calculators (7 Financial, 6 Health & Fitness, 22 Math, 8 Daily Utilities, 1 Scientific)';
          const hint = document.querySelector('.view-mode-hint');
          if (hint) hint.textContent = 'Organized by suite • 44 calculators';
        }

        return;
      }

      // If searching in Hub and Hub is not active, switch to Hub view
      if (key === 'hub') {
        const hubSec = document.getElementById('view-zenith-hub');
        if (hubSec && !hubSec.classList.contains('active')) {
          document.querySelectorAll('.view-section').forEach(sec => {
            sec.classList.toggle('active', sec.id === 'view-zenith-hub');
          });
          document.querySelectorAll('.zenith-nav-dropdown').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('onclick')?.includes("'all'"));
          });
        }
      }

      // Hide standard topic sections
      standardSections.forEach(sec => {
        sec.classList.add('calc-search-hidden');
        sec.style.display = 'none';
      });

      // Hide filter pills & view-mode bar on mobile/narrow screens during active search so results appear right under the search bar
      if (window.innerWidth <= 900) {
        const filterControls = container.querySelectorAll('.fin-catalog-controls, .view-mode-bar');
        filterControls.forEach(ctrl => {
          ctrl.style.display = 'none';
        });
      }

      // Score and rank cards
      const rawWords = query.split(/\s+/).filter(Boolean);
      const coreWords = rawWords.filter(w => !STOP_WORDS.has(w));
      const scored = [];
      cards.forEach(card => {
        const score = this.scoreCard(card, query, rawWords, coreWords);
        if (score > 0) {
          scored.push({ card, score });
        }
      });

      // Sort descending by score (highest priority first)
      scored.sort((a, b) => b.score - a.score);

      // Filter out very weak matches if strong matches exist
      const topScore = scored.length > 0 ? scored[0].score : 0;
      const matches = topScore >= 50000 ? scored.filter(item => item.score >= 3000) : scored;

      // Show search results section
      if (secEl) secEl.style.display = '';
      if (titleEl) titleEl.textContent = `Search Results for "${rawVal}"`;
      if (countEl) countEl.textContent = `${matches.length} ${matches.length === 1 ? 'Calculator' : cfg.unitLabel}`;

      const isListMode = (localStorage.getItem('calcCatalogViewMode') || 'grid') === 'list';

      // Populate Grid View
      if (gridEl) {
        gridEl.innerHTML = '';
        if (matches.length > 0) {
          const frag = document.createDocumentFragment();
          matches.forEach(({ card }) => {
            const clone = card.element.cloneNode(true);
            clone.classList.remove('calc-search-hidden');
            clone.style.display = 'flex';
            frag.appendChild(clone);
          });
          gridEl.appendChild(frag);
        }
        gridEl.style.setProperty('display', (matches.length === 0 || isListMode) ? 'none' : 'grid', 'important');
      }

      // Populate Compact View
      if (compactEl) {
        compactEl.innerHTML = '';
        if (matches.length > 0) {
          const frag = document.createDocumentFragment();
          matches.forEach(({ card }) => {
            if (card.compactLink) {
              const clone = card.compactLink.cloneNode(true);
              clone.classList.remove('calc-search-hidden');
              clone.style.display = 'flex';
              frag.appendChild(clone);
            }
          });
          compactEl.appendChild(frag);
        }
        compactEl.style.setProperty('display', (matches.length === 0 || !isListMode) ? 'none' : 'grid', 'important');
      }

      // No results state
      if (noResultsEl) {
        noResultsEl.style.display = matches.length === 0 ? 'block' : 'none';
      }

      // Synchronize directory sidebar items
      if (cfg.sidebarListId) {
        const matchIds = new Set(matches.map(m => m.card.calcId).filter(Boolean));
        document.querySelectorAll(`#${cfg.sidebarListId} .sidebar-calc-item`).forEach(item => {
          const id = item.dataset.calcId;
          const matched = matchIds.has(id);
          item.classList.toggle('calc-search-hidden', !matched);
          item.style.display = matched ? 'flex' : 'none';
        });
      } else if (key === 'hub') {
        const matchIds = new Set(matches.map(m => m.card.calcId).filter(Boolean));
        document.querySelectorAll('.calc-directory-sidebar .sidebar-calc-item').forEach(item => {
          const id = item.dataset.calcId;
          const matched = matchIds.has(id);
          item.classList.toggle('calc-search-hidden', !matched);
          item.style.display = matched ? 'flex' : 'none';
        });
        const badge = document.getElementById('zenith-count-badge');
        if (badge) badge.textContent = `${matches.length} ${matches.length === 1 ? 'Calculator' : 'Calculators'}`;
        const hint = document.querySelector('.view-mode-hint');
        if (hint) hint.textContent = `${matches.length} ${matches.length === 1 ? 'Calculator' : 'Calculators'} found`;
      }
    },

    reset(suiteKey) {
      const key = this.normalizeKey(suiteKey);
      const cfg = this.suites[key];
      if (!cfg) return;
      const input = document.getElementById(cfg.searchInputId);
      if (input) input.value = '';
      this.search(key, '');
    }
  };

  // Global search clear helper
  window.clearGlobalSearch = function() {
    window.SuiteSearchEngine.reset('hub');
  };

  // Wire search inputs
  const globalSearchInput = document.getElementById('global-search-input');
  if (globalSearchInput) {
    globalSearchInput.addEventListener('input', (e) => {
      window.SuiteSearchEngine.search('hub', e.target.value);
    });
  }

  ['fin-catalog-search', 'fit-catalog-search', 'math-catalog-search', 'other-catalog-search'].forEach(id => {
    const inp = document.getElementById(id);
    if (inp) {
      inp.addEventListener('input', (e) => {
        const sKey = id.split('-')[0];
        window.SuiteSearchEngine.search(sKey, e.target.value);
      });
    }
  });


      // Keyboard shortcut '/' or Ctrl+K / Cmd+K to jump to visible search bar
    window.addEventListener('keydown', (e) => {
      const isInput = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
      if ((e.key === '/' || ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')))) {
        if (isInput) return;
        const navInput = document.getElementById('nav-search-input');
        const pawInput = document.getElementById('paw-hub-search');
        const target = (navInput && navInput.offsetParent !== null) ? navInput : pawInput;
        if (target) {
          e.preventDefault();
          target.focus();
          target.select();
        }
      }
    });

  // --- 7. FULLSCREEN UTILITY ---
  window.toggleFullscreen = function () {
    if (!document.fullscreenElement) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => { });
      }
      showToast('Entered Fullscreen mode', '🖥️');
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => { });
      }
      showToast('Exited Fullscreen mode', '🪟');
    }
  };

  // --- 8. COPY-TO-CLIPBOARD FOR ALL RESULT VALUES ---
  document.addEventListener('click', (e) => {
    const copyTarget = e.target.closest('[data-copyable="true"]');
    if (copyTarget) {
      const textToCopy = copyTarget.textContent.replace(/[$,\s]/g, '').trim() || copyTarget.textContent.trim();
      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast(`Copied "${textToCopy}" to clipboard!`, '📋');
      }).catch(() => {
        showToast('Copied to clipboard!', '📋');
      });
    }
  });

  // --- 9. TACTILE BUTTON RIPPLE & AUDIO FEEDBACK ---
  document.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest('button, .cat-tab-btn, .radio-pill-btn, .fin-selector-card, .selector-box-card, .swap-btn-circular, .calc-card, .key-btn');
    if (!btn) return;

    // Optional audio tone for buttons outside standard calculator
    if (!btn.classList.contains('key-btn') && soundEnabled && window.stdCalc && typeof window.stdCalc.playKeyTone === 'function') {
      window.stdCalc.playKeyTone(720, 'sine', 0.025);
    }

    // Ripple visual animation
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const ripple = document.createElement('span');
    ripple.className = 'btn-ripple-fx';
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    btn.appendChild(ripple);
    setTimeout(() => {
      ripple.remove();
    }, 550);
  });

  // --- 11. SIDEBAR FILTER & VIEW MODE TOGGLE (Grid vs Compact List) ---
  window.setCatalogViewMode = function (mode, btnEl) {
    const validMode = mode === 'list' ? 'list' : 'grid';
    try {
      localStorage.setItem('calcCatalogViewMode', validMode);
    } catch (e) {}

    // 1. Enforce data-catalog-mode attribute globally on root elements
    document.documentElement.setAttribute('data-catalog-mode', validMode);
    if (document.body) {
      document.body.setAttribute('data-catalog-mode', validMode);
    }

    // 2. Synchronize all view-mode toggle buttons across Zenith Hub & all Suite views
    document.querySelectorAll('.view-mode-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.mode === validMode);
    });

    // 3. Explicitly toggle card grids across the entire application
    document.querySelectorAll('.topic-cards-grid, .zenith-tools-grid:not(#hub-search-results-grid), .feature-big-box-grid').forEach(grid => {
      if (grid.id === 'hub-search-results-grid') return;
      if (validMode === 'list') {
        grid.style.setProperty('display', 'none', 'important');
      } else {
        if (grid.closest('#fin-catalog-view,#fit-catalog-view,#other-catalog-view') && !grid.classList.contains('suite-search-results-grid')) grid.style.removeProperty('display');
        else grid.style.setProperty('display', 'grid', 'important');
      }
    });

    // 4. Explicitly toggle compact lists across the entire application
    document.querySelectorAll('.topic-compact-list').forEach(list => {
      if (list.id === 'hub-search-results-compact') return;
      if (validMode === 'list') {
        list.style.setProperty('display', 'grid', 'important');
      } else {
        list.style.setProperty('display', 'none', 'important');
      }
    });

    // 5. Synchronize dynamic search results if currently open on Zenith Hub
    const searchSection = document.getElementById('hub-search-results-section');
    const hubSearchGrid = document.getElementById('hub-search-results-grid');
    const hubSearchCompact = document.getElementById('hub-search-results-compact');
    if (searchSection && searchSection.style.display !== 'none') {
      if (hubSearchGrid) {
        hubSearchGrid.style.setProperty('display', validMode === 'list' ? 'none' : 'grid', 'important');
      }
      if (hubSearchCompact) {
        hubSearchCompact.style.setProperty('display', validMode === 'list' ? 'grid' : 'none', 'important');
      }
    }
  };

  window.filterSidebarList = function (inputEl, category) {
    const rawVal = inputEl.value || '';
    const query = typeof normalizeSearchText === 'function' ? normalizeSearchText(rawVal) : rawVal.trim().toLowerCase();
    const listEl = document.getElementById(`sidebar-list-${category}`);
    if (!listEl) return;

    const words = query ? query.split(/\s+/).filter(Boolean) : [];
    const coreWords = words.filter(w => !STOP_WORDS.has(w));
    const searchWords = coreWords.length > 0 ? coreWords : words;

    const items = listEl.querySelectorAll('.sidebar-calc-item');
    items.forEach(item => {
      if (!query) {
        item.style.display = 'flex';
        return;
      }
      const title = normalizeSearchText(item.textContent || '');
      const keywords = normalizeSearchText(item.dataset.keywords || '');
      const sub = (item.dataset.sub || '').toLowerCase();
      const cat = (item.dataset.category || '').toLowerCase();

      const match = searchWords.every(w => {
        if (matchesTerm(title, w) || matchesTerm(keywords, w) || matchesTerm(sub, w) || matchesTerm(cat, w)) return true;
        const terms = getSearchTerms(w);
        for (let i = 1; i < terms.length; i++) {
          if (matchesTerm(title, terms[i]) || matchesTerm(keywords, terms[i])) return true;
        }
        return false;
      });

      item.style.display = match ? 'flex' : 'none';
    });

    const headers = listEl.querySelectorAll('.sidebar-category-header');
    headers.forEach(h => {
      let next = h.nextElementSibling;
      let hasVisible = false;
      while (next && !next.classList.contains('sidebar-category-header')) {
        if (next.style.display !== 'none') {
          hasVisible = true;
          break;
        }
        next = next.nextElementSibling;
      }
      h.style.display = hasVisible ? 'flex' : 'none';
    });
  };

  // --- 10. INITIALIZE SUB-ENGINES ---
  const __omniBoundMap = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
  window.__omniBindOnce = function (el, evt, handler, key) {
    if (!el || typeof el.addEventListener !== 'function' || typeof handler !== 'function') return;
    if (__omniBoundMap) {
      let set = __omniBoundMap.get(el);
      if (!set) {
        set = new Set();
        __omniBoundMap.set(el, set);
      }
      const sig = `${evt}:${key || ''}`;
      if (set.has(sig)) return;
      set.add(sig);
    }
    el.addEventListener(evt, handler);
  };

  function initSubEngines() {
    const bindSec = (id, getEngine) => {
      const el = document.getElementById(id);
      const engine = typeof getEngine === 'function' ? getEngine() : null;
      if (!el || !engine || typeof engine.init !== 'function') {
        return false;
      }
      const panelCount = el.querySelectorAll('.calc-panel').length;
      const boundCount = Number(el.dataset.enginePanelCount || '-1');
      if (el.dataset.engineBound === '1' && boundCount === panelCount) {
        return true;
      }
      try {
        const ok = engine.init();
        if (ok === false) return false;
        el.dataset.engineBound = '1';
        el.dataset.enginePanelCount = String(panelCount);
        return true;
      } catch (e) {
        delete el.dataset.engineBound;
        delete el.dataset.enginePanelCount;
        console.error(id + ' init error:', e);
        return false;
      }
    };
    bindSec('view-financial', () => window.FinancialCalcs);
    bindSec('view-fitness', () => window.FitnessCalcs);
    bindSec('view-math', () => window.MathCalcs);
    bindSec('view-other', () => window.OtherCalcs);

    const root = document.getElementById('omnicalc-app-root');
    if (root && root.dataset.omniRouterBound !== '1') {
      root.dataset.omniRouterBound = '1';
      if (window.AppRouter) {
        window.AppRouter.init();
      } else if (typeof window.filterZenith === 'function') {
        window.filterZenith('all');
      }
      const savedMode = localStorage.getItem('calcCatalogViewMode') || 'grid';
      window.setCatalogViewMode(savedMode);
    }
  }
  window.initSubEngines = initSubEngines;
  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', initSubEngines);
  } else {
    initSubEngines();
  }

  // --- 11. COMPANY & LEGAL MODAL CONTROLLER ---
  window.openLegalModal = function (tabKey = 'about') {
    const modal = document.getElementById('legal-modal');
    if (!modal) {
      if (typeof window.navigateToPage === 'function') {
        window.navigateToPage(tabKey, true);
      } else {
        window.location.href = `/${tabKey === 'privacy' ? 'privacy-policy' : tabKey}`;
      }
      return;
    }
    window.switchLegalTab(tabKey);
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  window.closeLegalModal = function () {
    const modal = document.getElementById('legal-modal');
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  window.switchLegalTab = function (tabKey) {
    const modal = document.getElementById('legal-modal');
    if (!modal) return;

    // Normalizing aliases
    if (tabKey === 'verification' || tabKey === 'methodology') tabKey = 'editorial';
    if (tabKey === 'disclaimer') tabKey = 'terms';
    if (tabKey === 'cookies' || tabKey === 'cookie' || tabKey === 'cookie-policy' || tabKey === 'accessibility') tabKey = 'privacy';

    // Update active tab buttons
    modal.querySelectorAll('.legal-nav-tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.tab === tabKey);
    });

    // Update active panes
    modal.querySelectorAll('.legal-tab-pane').forEach(pane => {
      pane.classList.toggle('active', pane.id === `legal-pane-${tabKey}`);
    });
  };

  window.handleContactSubmit = function (e) {
    if (e && e.preventDefault) e.preventDefault();
    if (window.showToast) {
      window.showToast('✓ Feedback formatted in your browser.', '✉️');
    }
    if (e && e.target && typeof e.target.reset === 'function') {
      e.target.reset();
    }
    if (typeof window.closeLegalModal === 'function') {
      window.closeLegalModal();
    }
    return false;
  };

  window.handleContactPageSubmit = function (e) {
    if (e && e.preventDefault) e.preventDefault();
    const form = document.getElementById('contact-request-form');
    const errEl = document.getElementById('contact-form-error');
    const confirmBox = document.getElementById('contact-confirmation-box');
    const summaryEl = document.getElementById('contact-confirm-summary');

    const reqType = (document.getElementById('contact-req-type')?.value || 'General Feedback').trim();
    const name = (document.getElementById('contact-name')?.value || '').trim();
    const email = (document.getElementById('contact-email')?.value || '').trim();
    const calcName = (document.getElementById('contact-calc-name')?.value || '').trim();
    const message = (document.getElementById('contact-message')?.value || '').trim();

    const showErr = (msg) => {
      if (!errEl) return false;
      errEl.textContent = msg;
      errEl.style.display = 'block';
      return false;
    };

    if (!name || name.length < 2) return showErr('Please enter your name (at least 2 characters).');
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showErr('Please enter a valid email address.');
    if (!message || message.length < 10) return showErr('Please enter a brief description (at least 10 characters).');

    if (errEl) errEl.style.display = 'none';

    const formattedSummary = [
      `[Numzyra ${reqType}]`,
      `Name: ${name}`,
      `Reply Email: ${email}`,
      calcName ? `Calculator / Category: ${calcName}` : null,
      '',
      'Details:',
      message
    ].filter(v => v !== null).join('\n');

    window.__lastFormattedContactRequest = formattedSummary;

    if (summaryEl) {
      summaryEl.textContent = `Formatted locally for "${reqType}" from ${name} (${email}). Click below to copy the ready-to-paste summary to your clipboard.`;
    }
    if (form) form.style.display = 'none';
    if (confirmBox) confirmBox.style.display = 'block';

    if (window.showToast) {
      window.showToast('✓ Request formatted! Ready to copy.', '✉️');
    }
    return false;
  };

  window.resetContactPageForm = function () {
    const form = document.getElementById('contact-request-form');
    const confirmBox = document.getElementById('contact-confirmation-box');
    const errEl = document.getElementById('contact-form-error');
    window.__lastFormattedContactRequest = '';
    if (form) {
      form.reset();
      form.style.display = '';
    }
    if (confirmBox) confirmBox.style.display = 'none';
    if (errEl) errEl.style.display = 'none';
  };

  window.copySupportEmail = function () {
    const textToCopy = window.__lastFormattedContactRequest || [
      '[Numzyra Formula / Tool Request]',
      'Calculator / Page URL: ',
      'Sample Inputs: ',
      'Expected Output vs Observed Output: ',
      'Reference / Notes: '
    ].join('\n');
    const btn = document.getElementById('contact-copy-email-btn');
    const sumBtn = document.getElementById('contact-copy-summary-btn');
    const markCopied = () => {
      if (btn) {
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = 'Copy Template';
          btn.classList.remove('copied');
        }, 2000);
      }
      if (sumBtn) {
        sumBtn.textContent = 'Copied to Clipboard!';
        setTimeout(() => {
          sumBtn.textContent = 'Copy Formatted Request →';
        }, 2000);
      }
      if (window.showToast) window.showToast('Copied request text to clipboard', '📋');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(textToCopy).then(markCopied).catch(markCopied);
    } else {
      markCopied();
    }
  };

  // Keyboard and backdrop dismiss for legal modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      window.closeLegalModal();
    }
  });

  function initLegalModalBackdrop() {
    const modal = document.getElementById('legal-modal');
    if (modal && !modal.dataset.backdropBound) {
      modal.dataset.backdropBound = '1';
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          window.closeLegalModal();
        }
      });
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLegalModalBackdrop);
  } else {
    initLegalModalBackdrop();
  }


  // ==========================================================================
  // UNIFIED GLASSMORPHISM SEARCH ENGINE & LIVE SUGGESTIONS POPUP (NAV + HUB)
  // ==========================================================================
  (function initGlassSearchEngine() {
    const categoryLabels = {
      financial: 'Finance',
      fitness: 'Fitness',
      math: 'Math',
      other: 'Utility',
      utility: 'Utility',
      standard: 'Scientific'
    };

    const POPULAR_IDS = [
      'sec-loan-calc',
      'sec-sip-calc',
      'sec-inflation-calc',
      'sec-heloc-calc',
      'sec-bf-calc',
      'sec-pct-calc',
      'sec-gpa-calc',
      'box-sci-mode'
    ];

    function getCleanTitle(title) {
      if (!title) return '';
      return title.split('–')[0].split(' - ')[0].trim();
    }

    function escapeHtml(str) {
      return String(str || '').replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
    }

    function buildSearchIndex() {
      const map = new Map();
      const registry = window.CALC_REGISTRY || [];

      registry.forEach(item => {
        const id = item.id || item.slug;
        const cat = item.cat || 'other';
        const targetUrl = item.cat ? `/${item.cat}/${item.slug}` : `/${item.slug}`;
        const cleanTitle = getCleanTitle(item.title);
        map.set(id, {
          id,
          cat,
          slug: item.slug || '',
          title: item.title || cleanTitle,
          cleanTitle,
          keywords: [item.keywords || '', (item.aliases || []).join(' ')].join(' ').trim(),
          targetUrl
        });
      });

      // Enrich with all available DOM cards so every hub tool & keyword is searchable
      document.querySelectorAll('#paw-hub-products-grid .pawora-calc-card').forEach(card => {
        const cid = card.getAttribute('data-calc-id') || '';
        const cat = (card.getAttribute('data-category') || 'other').toLowerCase();
        const nameEl = card.querySelector('.paw-logo-card-name');
        const domTitle = (nameEl?.textContent || '').trim();
        const domKw = (card.getAttribute('data-keywords') || '').trim();
        if (!cid) return;

        if (map.has(cid)) {
          const existing = map.get(cid);
          existing.keywords = `${existing.keywords} ${domTitle} ${domKw}`.trim();
          if (!existing.cleanTitle && domTitle) existing.cleanTitle = domTitle;
        } else {
          map.set(cid, {
            id: cid,
            cat,
            slug: cid.replace(/^sec-/, '').replace(/-calc$/, '-calculator'),
            title: domTitle || cid,
            cleanTitle: domTitle || cid,
            keywords: domKw,
            targetUrl: card.dataset.direct || ''
          });
        }
      });

      return Array.from(map.values());
    }

    function rankSearchResults(rawQuery) {
      const q = (rawQuery || '').trim().toLowerCase();
      const items = buildSearchIndex();
      if (!q) {
        const byId = new Map(items.map(it => [it.id, it]));
        return {
          isPopular: true,
          matches: POPULAR_IDS.map(id => byId.get(id)).filter(Boolean)
        };
      }

      const tokens = q.split(/\s+/).filter(Boolean);
      const scored = [];

      for (const item of items) {
        const cleanLower = item.cleanTitle.toLowerCase();
        const titleLower = item.title.toLowerCase();
        const slugLower = item.slug.toLowerCase();
        const kwLower = item.keywords.toLowerCase();
        const catLower = (categoryLabels[item.cat] || item.cat || '').toLowerCase();
        const combined = `${cleanLower} ${titleLower} ${slugLower} ${kwLower} ${catLower}`;

        if (!tokens.every(t => combined.includes(t))) continue;

        let score = 0;
        if (cleanLower === q || titleLower === q) score += 1200;
        else if (cleanLower.startsWith(q) || titleLower.startsWith(q)) score += 700;
        else if (cleanLower.split(/[\s\-/]+/).some(w => w.startsWith(q))) score += 450;
        else if (slugLower.startsWith(q)) score += 350;
        else if (cleanLower.includes(q) || titleLower.includes(q)) score += 260;
        else if (slugLower.includes(q)) score += 180;
        else if (kwLower.includes(q)) score += 120;
        else score += 60;

        scored.push({ item, score });
      }

      scored.sort((a, b) => b.score - a.score || a.item.cleanTitle.localeCompare(b.item.cleanTitle));
      return {
        isPopular: false,
        total: scored.length,
        matches: scored.slice(0, 8).map(s => s.item)
      };
    }

    window.onNavSearchResultClick = function (event, calcId, targetUrl, cat) {
      if (String(calcId).startsWith('health-') && /^\/(fitness\/)?[a-z-]+-calculator$/.test(targetUrl)) {
        event?.preventDefault(); window.location.assign(targetUrl); return;
      }
      if (event) event.preventDefault();
      document.querySelectorAll('.zenith-nav-search-dropdown, .paw-search-dropdown').forEach(d => {
        d.style.display = 'none';
      });
      if (window.AppRouter && targetUrl) {
        window.AppRouter.navigate(targetUrl);
      } else if (typeof window.openZenithCalc === 'function' && calcId) {
        const viewCat = (cat === 'utility') ? 'other' : (cat || 'financial');
        window.openZenithCalc(viewCat, calcId);
      }
    };

    window.applySearchToCatalog = function (query) {
      document.querySelectorAll('.zenith-nav-search-dropdown, .paw-search-dropdown').forEach(d => {
        d.style.display = 'none';
      });
      const q = (query || '').trim();
      const hubInput = document.getElementById('paw-hub-search');
      if (hubInput) hubInput.value = q;
      if (typeof window.filterPaworaCatalog === 'function') {
        const allBtn = document.querySelector('.paw-filter-pill[data-filter="all"]');
        window.filterPaworaCatalog('all', allBtn);
      }
      if (typeof window.searchPaworaCatalog === 'function') {
        window.searchPaworaCatalog(q);
      }
      if (typeof window.scrollToHubSection === 'function') {
        window.scrollToHubSection('paw-hub-catalog-section');
      }
    };

    function attachGlassSearchPopup({ inputId, wrapId, clearId, dropdownId, isHubInline = false }) {
      const inputEl = document.getElementById(inputId);
      const wrapEl = document.getElementById(wrapId);
      const clearEl = document.getElementById(clearId);
      const dropdownEl = document.getElementById(dropdownId);
      if (!inputEl || !dropdownEl || inputEl.dataset.glassSearchBound) return;
      inputEl.dataset.glassSearchBound = '1';

      let activeIdx = -1;

      function updateActiveItem(nextIdx) {
        const rows = dropdownEl.querySelectorAll('.zenith-nav-search-dropdown-item');
        if (!rows.length) { activeIdx = -1; return; }
        if (nextIdx < 0) nextIdx = rows.length - 1;
        if (nextIdx >= rows.length) nextIdx = 0;
        activeIdx = nextIdx;
        rows.forEach((row, idx) => {
          const isAct = idx === activeIdx;
          row.classList.toggle('active', isAct);
          if (isAct && typeof row.scrollIntoView === 'function') {
            row.scrollIntoView({ block: 'nearest' });
          }
        });
      }

      function renderDropdown(rawQuery, showWhenEmpty = false) {
        const q = (rawQuery || '').trim();
        if (clearEl) clearEl.style.display = q ? 'flex' : 'none';

        if (!q && !showWhenEmpty) {
          dropdownEl.style.display = 'none';
          dropdownEl.innerHTML = '';
          activeIdx = -1;
          return;
        }

        const { isPopular, total, matches } = rankSearchResults(q);
        activeIdx = matches.length > 0 && !isPopular ? 0 : -1;

        if (!matches.length) {
          dropdownEl.innerHTML = `
            <div class="zenith-nav-search-empty">
              No calculators found for "<strong>${escapeHtml(q)}</strong>".<br>
              <span style="font-size:0.74rem; opacity:0.8; margin-top:4px; display:inline-block;">Try: EMI, SIP, BMI, Tax, GPA, Slope, Area</span>
            </div>
          `;
          dropdownEl.style.display = 'block';
          return;
        }

        let html = isPopular
          ? '<div class="zenith-nav-search-section-label">Popular Suggestions</div>'
          : '';

        matches.forEach((item, idx) => {
          const catLabel = categoryLabels[item.cat] || item.cat || 'Tool';
          const href = item.targetUrl || '#';
          const isActClass = (!isPopular && idx === 0) ? ' active' : '';
          html += `
            <a class="zenith-nav-search-dropdown-item${isActClass}"
               href="${escapeHtml(href)}"
               data-calc-id="${escapeHtml(item.id)}"
               data-target-url="${escapeHtml(item.targetUrl)}"
               data-cat="${escapeHtml(item.cat)}"
               role="option">
              <div class="zenith-nav-search-item-info">
                <span class="zenith-nav-search-item-title">${escapeHtml(item.cleanTitle)}</span>
              </div>
              <span class="zenith-nav-search-item-badge">${escapeHtml(catLabel)}</span>
            </a>
          `;
        });

        if (isPopular) {
          html += `
            <div class="zenith-nav-search-footer">
              <span>49 calculators ready</span>
              <span>Type to filter • ↑↓ ↵</span>
            </div>
          `;
        } else {
          html += `
            <div class="zenith-nav-search-footer">
              <span>${total} match${total === 1 ? '' : 'es'} found</span>
              <button type="button" class="zenith-nav-search-viewall-btn">Filter in catalog →</button>
            </div>
          `;
        }

        dropdownEl.innerHTML = html;
        dropdownEl.style.display = 'block';

        dropdownEl.querySelectorAll('.zenith-nav-search-dropdown-item').forEach((row, idx) => {
          row.addEventListener('mouseenter', () => {
            activeIdx = idx;
            dropdownEl.querySelectorAll('.zenith-nav-search-dropdown-item').forEach((r, i) => {
              r.classList.toggle('active', i === idx);
            });
          });
          row.addEventListener('click', (ev) => {
            window.onNavSearchResultClick(
              ev,
              row.getAttribute('data-calc-id'),
              row.getAttribute('data-target-url'),
              row.getAttribute('data-cat')
            );
          });
        });

        const viewAllBtn = dropdownEl.querySelector('.zenith-nav-search-viewall-btn');
        if (viewAllBtn) {
          viewAllBtn.addEventListener('click', (ev) => {
            ev.preventDefault();
            ev.stopPropagation();
            window.applySearchToCatalog(inputEl.value);
          });
        }
      }

      inputEl.addEventListener('input', (e) => {
        const val = e.target.value;
        if (isHubInline && typeof window.searchPaworaCatalog === 'function') {
          window.searchPaworaCatalog(val);
        }
        renderDropdown(val, true);
      });

      inputEl.addEventListener('focus', () => {
        renderDropdown(inputEl.value, true);
      });

      inputEl.addEventListener('keydown', (e) => {
        const rows = dropdownEl.querySelectorAll('.zenith-nav-search-dropdown-item');
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (dropdownEl.style.display === 'none') {
            renderDropdown(inputEl.value, true);
          } else {
            updateActiveItem(activeIdx + 1);
          }
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (dropdownEl.style.display === 'none') {
            renderDropdown(inputEl.value, true);
          } else {
            updateActiveItem(activeIdx - 1);
          }
        } else if (e.key === 'Escape') {
          dropdownEl.style.display = 'none';
          activeIdx = -1;
          inputEl.blur();
        } else if (e.key === 'Enter') {
          e.preventDefault();
          if (e.shiftKey) {
            window.applySearchToCatalog(inputEl.value);
            return;
          }
          const chosen = rows[activeIdx >= 0 ? activeIdx : 0];
          if (chosen && (activeIdx >= 0 || inputEl.value.trim())) {
            window.onNavSearchResultClick(
              e,
              chosen.getAttribute('data-calc-id'),
              chosen.getAttribute('data-target-url'),
              chosen.getAttribute('data-cat')
            );
          } else {
            window.applySearchToCatalog(inputEl.value);
          }
        }
      });

      document.addEventListener('click', (e) => {
        const container = wrapEl || inputEl.parentElement;
        if (container && !container.contains(e.target)) {
          dropdownEl.style.display = 'none';
        }
      });

      if (!isHubInline) {
        window.clearNavSearch = function () {
          inputEl.value = '';
          renderDropdown('', true);
          inputEl.focus();
        };
      } else {
        window.clearPaworaSearch = function () {
          inputEl.value = '';
          if (typeof window.searchPaworaCatalog === 'function') {
            window.searchPaworaCatalog('');
          }
          renderDropdown('', false);
          inputEl.focus();
        };
      }
    }

    function setupAllGlassSearches() {
      attachGlassSearchPopup({
        inputId: 'nav-search-input',
        wrapId: 'nav-search-wrapper',
        clearId: 'nav-search-clear',
        dropdownId: 'nav-search-dropdown',
        isHubInline: false
      });
      attachGlassSearchPopup({
        inputId: 'paw-hub-search',
        wrapId: 'paw-inline-search-wrap',
        clearId: 'paw-hub-search-clear',
        dropdownId: 'paw-hub-search-dropdown',
        isHubInline: true
      });
    }

    window.setupAllGlassSearches = setupAllGlassSearches;

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', setupAllGlassSearches);
    } else {
      setupAllGlassSearches();
    }
  })();



  // ==========================================================================
  // PAWORA STUDIO HUB CONTROLLER (Favorites, 45-Tool Filter, Search, Newsletter)
  // ==========================================================================
  (function initPaworaHub() {
    const FAV_KEY = 'calc_favorites_v1';
    let currentFilter = 'all';
    let currentQuery = '';

    function getFavorites() {
      try {
        const raw = localStorage.getItem(FAV_KEY);
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr : [];
      } catch (_) {
        return [];
      }
    }

    function saveFavorites(list) {
      try {
        localStorage.setItem(FAV_KEY, JSON.stringify(list));
      } catch (_) {}
    }

    function syncFavoriteUI() {
      const favs = new Set(getFavorites());
      const badge = document.getElementById('favorites-count-badge');
      if (badge) badge.textContent = String(favs.size);
      const pillCount = document.getElementById('paw-saved-count');
      if (pillCount) pillCount.textContent = String(favs.size);

      document.querySelectorAll('.paw-fav-btn').forEach(btn => {
        const cid = btn.getAttribute('data-calc-id');
        const active = favs.has(cid);
        btn.classList.toggle('favorited', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        const svg = btn.querySelector('svg');
        if (svg) svg.setAttribute('fill', active ? 'currentColor' : 'none');
      });
    }

    window.syncFavoriteUI = syncFavoriteUI;

    function applyHubFilters() {
      const cards = document.querySelectorAll('#paw-hub-products-grid .pawora-calc-card');
      const compactLinks = document.querySelectorAll('#paw-hub-compact-list .compact-calc-link');
      const favs = new Set(getFavorites());
      const q = (currentQuery || '').trim().toLowerCase();
      let visible = 0;

      cards.forEach(card => {
        const cat = (card.getAttribute('data-category') || '').toLowerCase();
        const isPopular = card.getAttribute('data-popular') === 'true';
        const cid = card.getAttribute('data-calc-id') || '';
        const text = (card.textContent || '').toLowerCase() + ' ' + (card.getAttribute('data-keywords') || '').toLowerCase();

        let catMatch = true;
        if (currentFilter === 'popular') catMatch = isPopular;
        else if (currentFilter === 'saved') catMatch = favs.has(cid);
        else if (currentFilter !== 'all') catMatch = (cat === currentFilter);

        const searchMatch = !q || text.includes(q);
        const show = catMatch && searchMatch;
        card.style.setProperty('display', show ? 'flex' : 'none', 'important');
        if (show) visible++;
      });

      compactLinks.forEach(link => {
        const cat = (link.getAttribute('data-category') || '').toLowerCase();
        const isPopular = link.getAttribute('data-popular') === 'true';
        const cid = link.getAttribute('data-calc-id') || '';
        const text = (link.textContent || '').toLowerCase() + ' ' + (link.getAttribute('data-keywords') || '').toLowerCase();

        let catMatch = true;
        if (currentFilter === 'popular') catMatch = isPopular;
        else if (currentFilter === 'saved') catMatch = favs.has(cid);
        else if (currentFilter !== 'all') catMatch = (cat === currentFilter);

        const searchMatch = !q || text.includes(q);
        link.style.setProperty('display', (catMatch && searchMatch) ? 'flex' : 'none', 'important');
      });

      const noRes = document.getElementById('paw-hub-no-results');
      if (noRes) {
        if (visible === 0) {
          noRes.style.display = 'block';
          const msg = document.getElementById('paw-hub-no-results-msg');
          if (msg) {
            msg.textContent = currentFilter === 'saved' && !q
              ? 'No saved calculators yet. Click the heart icon on any calculator to save it here.'
              : 'No matching calculators found. Try another keyword or switch back to All (49).';
          }
        } else {
          noRes.style.display = 'none';
        }
      }

      const countPill = document.getElementById('paw-active-count-label');
      if (countPill) {
        countPill.textContent = `Showing ${visible} of ${cards.length} tools`;
      }
    }

    window.toggleFavoriteCalc = function (calcId, btnEl, e) {
      if (e && e.stopPropagation) e.stopPropagation();
      if (!calcId) return;
      const favs = getFavorites();
      const idx = favs.indexOf(calcId);
      let added = false;
      if (idx === -1) {
        favs.push(calcId);
        added = true;
      } else {
        favs.splice(idx, 1);
      }
      saveFavorites(favs);
      syncFavoriteUI();
      if (currentFilter === 'saved') applyHubFilters();
      if (window.showToast) {
        window.showToast(added ? 'Saved to favorites ♥' : 'Removed from favorites');
      }
    };

    window.filterPaworaCatalog = function (filterKey, btnEl) {
      currentFilter = filterKey || 'all';
      document.querySelectorAll('.paw-filter-pill').forEach(p => {
        const match = (btnEl && p === btnEl) || (!btnEl && p.getAttribute('data-filter') === currentFilter);
        p.classList.toggle('active', !!match);
      });
      applyHubFilters();
    };

    window.searchPaworaCatalog = function (val) {
      currentQuery = val || '';
      const clearBtn = document.getElementById('paw-hub-search-clear');
      if (clearBtn) clearBtn.style.display = currentQuery ? 'flex' : 'none';
      applyHubFilters();
    };

    window.clearPaworaSearch = function () {
      const inp = document.getElementById('paw-hub-search');
      if (inp) inp.value = '';
      window.searchPaworaCatalog('');
    };

    window.setPawHubViewMode = function (mode, btnEl) {
      const isList = mode === 'list';
      document.querySelectorAll('.paw-view-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === (isList ? 'list' : 'grid')));
      const grid = document.getElementById('paw-hub-products-grid');
      const list = document.getElementById('paw-hub-compact-list');
      if (grid) grid.style.setProperty('display', isList ? 'none' : 'grid', 'important');
      if (list) list.style.setProperty('display', isList ? 'grid' : 'none', 'important');
    };

    window.scrollToHubSection = function (sectionId) {
      const hub = document.getElementById('view-zenith-hub');
      if (hub && !hub.classList.contains('active') && window.backToZenithHub) {
        window.backToZenithHub();
      }
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    };

    window.openSavedCalculators = function () {
      window.scrollToHubSection('paw-hub-catalog-section');
      const btn = document.querySelector('.paw-filter-pill[data-filter="saved"]');
      window.filterPaworaCatalog('saved', btn);
    };

    window.handleNewsletterSubmit = function (e) {
      if (e && e.preventDefault) e.preventDefault();
      const form = e ? e.target : null;
      const input = form ? form.querySelector('input[type="email"]') : null;
      const email = input ? input.value.trim() : '';
      if (!email || !email.includes('@')) {
        if (window.showToast) window.showToast('Please enter a valid email address', '!');
        return false;
      }
      if (window.showToast) window.showToast('Subscribed! Thank you for joining Numzyra updates.');
      if (form && typeof form.reset === 'function') form.reset();
      return false;
    };

    function initPaworaHubReady() {
      syncFavoriteUI();
      applyHubFilters();
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initPaworaHubReady);
    } else {
      initPaworaHubReady();
    }
  })();

  // ── Google Consent Mode v2 & Non-Blocking Cookie Preferences Bar ──────────
  window.setNumzyraConsent = function (mode) {
    const granted = mode === 'granted';
    const gpcOn = !!(typeof navigator !== 'undefined' && navigator.globalPrivacyControl);
    try {
      localStorage.setItem('numzyra_consent_v1', granted ? 'granted' : 'denied');
    } catch (_) {}
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        ad_storage: granted ? 'granted' : 'denied',
        ad_user_data: granted && !gpcOn ? 'granted' : 'denied',
        ad_personalization: granted && !gpcOn ? 'granted' : 'denied',
        analytics_storage: granted ? 'granted' : 'denied',
      });
    }
    const bar = document.getElementById('numzyra-consent-bar');
    if (bar) bar.remove();
    if (window.showToast) {
      window.showToast(
        granted ? 'Cookie preferences saved (analytics & ads allowed).' : 'Cookie preferences saved (essential storage only).',
        '✓'
      );
    }
  };

  window.openPrivacyPreferences = function () {
    // If Google Funding Choices certified TCF CMP API is loaded, trigger it first
    if (typeof window.__tcfapi === 'function' && window.googlefc && window.googlefc.callbackQueue) {
      try {
        window.googlefc.showRevocationMessage();
        return;
      } catch (_) {}
    }
    renderConsentBar(true);
  };

  function renderConsentBar(forceOpen) {
    if (!forceOpen) {
      try {
        if (localStorage.getItem('numzyra_consent_v1')) return;
      } catch (_) {}
      // Avoid overlapping Google's certified TCF CMP banner if active from AdSense Privacy & Messaging
      if (typeof window.__tcfapi === 'function' || document.querySelector('.fc-consent-root')) return;
    }
    if (document.getElementById('numzyra-consent-bar')) return;

    const bar = document.createElement('aside');
    bar.id = 'numzyra-consent-bar';
    bar.className = 'numzyra-consent-bar';
    bar.setAttribute('aria-label', 'Privacy and Cookie Preferences');
    bar.innerHTML = `
      <div class="numzyra-consent-copy">
        <strong>Privacy &amp; Cookie Notice</strong>
        <p>Calculations run 100% locally in your browser. Optional cookies support analytics and Google AdSense. <a href="/cookie-policy" onclick="if(window.navigateToPage){navigateToPage('cookie');return false;}">Cookie Policy</a></p>
      </div>
      <div class="numzyra-consent-actions">
        <button type="button" class="numzyra-consent-btn is-secondary" onclick="window.setNumzyraConsent('denied')">Essential Only</button>
        <button type="button" class="numzyra-consent-btn is-primary" onclick="window.setNumzyraConsent('granted')">Accept All</button>
      </div>
    `;
    document.body.appendChild(bar);
  }

  function scheduleConsentNotice() {
    if (typeof window === 'undefined') return;
    setTimeout(() => renderConsentBar(false), 900);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scheduleConsentNotice);
  } else {
    scheduleConsentNotice();
  }

  window.__omniAppReady = true;
})();

