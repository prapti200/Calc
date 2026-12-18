/* ==========================================================================
   CALC• MODERN CALCULATOR - STANDARD & SCIENTIFIC CALCULATOR ENGINE
   High-precision Recursive-Descent Mathematical Expression Evaluator
   ========================================================================== */

(function (globalScope) {
  'use strict';

  const FUNCTIONS = new Set([
    'sin', 'cos', 'tan', 'asin', 'acos', 'atan',
    'sinh', 'cosh', 'tanh', 'log', 'ln', 'log2',
    'sqrt', 'cbrt', 'abs', 'fact'
  ]);

  const CONSTANTS = {
    pi: Math.PI,
    e: Math.E,
    phi: (1 + Math.sqrt(5)) / 2
  };

  function factorialInt(n) {
    if (!Number.isFinite(n) || n < 0 || Math.abs(n - Math.round(n)) > 1e-9) {
      throw new Error('Factorial requires a non-negative integer');
    }
    const k = Math.round(n);
    if (k > 170) throw new Error('Factorial overflow');
    let res = 1;
    for (let i = 2; i <= k; i++) res *= i;
    return res;
  }

  function snapZero(val) {
    return Math.abs(val) < 1e-12 ? 0 : val;
  }

  function tokenize(raw) {
    const str = String(raw || '')
      .replace(/π/g, ' pi ')
      .replace(/φ/g, ' phi ')
      .replace(/√/g, 'sqrt')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/[\u2212–—]/g, '-')
      .replace(/sin⁻¹/gi, 'asin')
      .replace(/cos⁻¹/gi, 'acos')
      .replace(/tan⁻¹/gi, 'atan');

    const tokens = [];
    let i = 0;
    const n = str.length;

    while (i < n) {
      const ch = str[i];
      if (/\s/.test(ch)) {
        i++;
        continue;
      }

      // Number literal (with optional scientific notation ONLY when digits immediately follow e/E[+-]?)
      if ((ch >= '0' && ch <= '9') || (ch === '.' && i + 1 < n && str[i + 1] >= '0' && str[i + 1] <= '9')) {
        let start = i;
        while (i < n && str[i] >= '0' && str[i] <= '9') i++;
        if (i < n && str[i] === '.') {
          i++;
          while (i < n && str[i] >= '0' && str[i] <= '9') i++;
        }
        // Scientific exponent like 1.5e-4 or 2e10 (only if e/E is followed by optional +/- and at least one digit)
        if (i < n && (str[i] === 'e' || str[i] === 'E')) {
          let j = i + 1;
          if (j < n && (str[j] === '+' || str[j] === '-')) j++;
          if (j < n && str[j] >= '0' && str[j] <= '9') {
            i = j;
            while (i < n && str[i] >= '0' && str[i] <= '9') i++;
          }
        }
        const numVal = Number(str.slice(start, i));
        if (!Number.isFinite(numVal)) throw new Error('Invalid number');
        tokens.push({ type: 'num', value: numVal });
        continue;
      }

      // Standalone '.' without digits
      if (ch === '.') {
        throw new Error('Invalid decimal point');
      }

      // Identifier (function name or constant)
      if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
        let start = i;
        while (i < n && ((str[i] >= 'a' && str[i] <= 'z') || (str[i] >= 'A' && str[i] <= 'Z') || (str[i] >= '0' && str[i] <= '9'))) {
          i++;
        }
        let ident = str.slice(start, i).toLowerCase();
        if (ident === 'log10') ident = 'log';
        if (FUNCTIONS.has(ident)) {
          tokens.push({ type: 'fn', value: ident });
        } else if (Object.prototype.hasOwnProperty.call(CONSTANTS, ident)) {
          tokens.push({ type: 'const', value: ident, num: CONSTANTS[ident] });
        } else {
          throw new Error(`Unknown symbol: ${ident}`);
        }
        continue;
      }

      // Operators and punctuation
      if ('+-*/^!%()'.includes(ch)) {
        tokens.push({ type: 'op', value: ch });
        i++;
        continue;
      }

      throw new Error(`Unexpected character: ${ch}`);
    }

    return tokens;
  }

  function evaluateSciExpression(rawExpr, angleMode = 'DEG') {
    const tokens = tokenize(rawExpr);
    if (tokens.length === 0) throw new Error('Empty expression');

    const isDeg = String(angleMode || 'DEG').toUpperCase() !== 'RAD';
    let pos = 0;
    const peek = () => tokens[pos] || null;
    const consume = () => tokens[pos++];

    function toRad(val) {
      if (!isDeg) return val;
      const degMod = ((val % 360) + 360) % 360;
      return (degMod * Math.PI) / 180;
    }

    function fromRad(val) {
      return isDeg ? (val * 180) / Math.PI : val;
    }

    function callFunc(name, x) {
      let out;
      switch (name) {
        case 'sin':
          out = snapZero(Math.sin(toRad(x)));
          break;
        case 'cos':
          out = snapZero(Math.cos(toRad(x)));
          break;
        case 'tan': {
          const rad = toRad(x);
          const cosV = Math.cos(rad);
          if (Math.abs(cosV) < 1e-12) throw new Error('Undefined');
          out = snapZero(Math.sin(rad) / cosV);
          break;
        }
        case 'asin': {
          if (x < -1 - 1e-12 || x > 1 + 1e-12) throw new Error('Domain Error');
          const clamped = Math.max(-1, Math.min(1, x));
          out = snapZero(fromRad(Math.asin(clamped)));
          if (isDeg && Math.abs(out - Math.round(out)) < 1e-11) out = Math.round(out);
          break;
        }
        case 'acos': {
          if (x < -1 - 1e-12 || x > 1 + 1e-12) throw new Error('Domain Error');
          const clamped = Math.max(-1, Math.min(1, x));
          out = snapZero(fromRad(Math.acos(clamped)));
          if (isDeg && Math.abs(out - Math.round(out)) < 1e-11) out = Math.round(out);
          break;
        }
        case 'atan':
          out = snapZero(fromRad(Math.atan(x)));
          if (isDeg && Math.abs(out - Math.round(out)) < 1e-11) out = Math.round(out);
          break;
        case 'sinh':
          out = Math.sinh(x);
          break;
        case 'cosh':
          out = Math.cosh(x);
          break;
        case 'tanh':
          out = Math.tanh(x);
          break;
        case 'ln':
          if (x <= 0) throw new Error('Domain Error');
          out = Math.log(x);
          break;
        case 'log':
          if (x <= 0) throw new Error('Domain Error');
          out = Math.log10(x);
          break;
        case 'log2':
          if (x <= 0) throw new Error('Domain Error');
          out = Math.log2(x);
          break;
        case 'sqrt':
          if (x < 0) throw new Error('Domain Error');
          out = Math.sqrt(x);
          break;
        case 'cbrt':
          out = Math.cbrt(x);
          break;
        case 'abs':
          out = Math.abs(x);
          break;
        case 'fact':
          out = factorialInt(x);
          break;
        default:
          throw new Error(`Unknown function: ${name}`);
      }
      if (!Number.isFinite(out)) throw new Error('Math Error');
      return out;
    }

    // Track whether node came directly from a simple postfix '%' for intuitive 100 + 10% = 110
    function makeNode(val, isPct = false) {
      return { val, isPct };
    }

    function parseExpr() {
      let left = parseTerm();
      while (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
        const op = consume().value;
        const right = parseTerm();
        const rhsVal = (!left.isPct && right.isPct) ? left.val * right.val : right.val;
        const combined = op === '+' ? left.val + rhsVal : left.val - rhsVal;
        if (!Number.isFinite(combined)) throw new Error('Math Error');
        left = makeNode(combined, false);
      }
      return left;
    }

    function startsImplicitFactor(tok) {
      if (!tok) return false;
      if (tok.type === 'fn' || tok.type === 'const' || tok.type === 'num') return true;
      if (tok.type === 'op' && tok.value === '(') return true;
      return false;
    }

    function parseTerm() {
      let left = parseUnary();
      while (peek()) {
        const t = peek();
        if (t.type === 'op' && (t.value === '*' || t.value === '/')) {
          consume();
          const right = parseUnary();
          if (t.value === '*') {
            left = makeNode(left.val * right.val, false);
          } else {
            if (right.val === 0) throw new Error('Division by zero');
            left = makeNode(left.val / right.val, false);
          }
        } else if (startsImplicitFactor(t)) {
          // Implicit multiplication: 2pi, 2(3+4), (2)(3), 2sin(30), sin(30)cos(60)
          const right = parseUnary();
          left = makeNode(left.val * right.val, false);
        } else {
          break;
        }
        if (!Number.isFinite(left.val)) throw new Error('Math Error');
      }
      return left;
    }

    function parseUnary() {
      const t = peek();
      if (t && t.type === 'op' && (t.value === '+' || t.value === '-')) {
        consume();
        const sub = parseUnary();
        return makeNode(t.value === '-' ? -sub.val : sub.val, false);
      }
      return parsePower();
    }

    function parsePower() {
      const base = parsePostfix();
      if (peek() && peek().type === 'op' && peek().value === '^') {
        consume();
        const exp = parseUnary();
        const res = Math.pow(base.val, exp.val);
        if (!Number.isFinite(res)) throw new Error('Math Error');
        return makeNode(res, false);
      }
      return base;
    }

    function parsePostfix() {
      let node = parsePrimary();
      while (peek() && peek().type === 'op' && (peek().value === '!' || peek().value === '%')) {
        const op = consume().value;
        if (op === '!') {
          node = makeNode(factorialInt(node.val), false);
        } else {
          node = makeNode(node.val / 100, true);
        }
      }
      return node;
    }

    function parsePrimary() {
      const t = peek();
      if (!t) throw new Error('Unexpected end of expression');

      if (t.type === 'num') {
        consume();
        return makeNode(t.value, false);
      }

      if (t.type === 'const') {
        consume();
        return makeNode(t.num, false);
      }

      if (t.type === 'op' && t.value === '(') {
        consume();
        const inner = parseExpr();
        if (peek() && peek().type === 'op' && peek().value === ')') {
          consume();
        } else if (peek() !== null) {
          throw new Error('Expected closing parenthesis');
        }
        // Auto-close missing ')' cleanly at EOF
        return makeNode(inner.val, false);
      }

      if (t.type === 'fn') {
        const fnName = consume().value;
        let argVal;
        if (peek() && peek().type === 'op' && peek().value === '(') {
          consume();
          const inner = parseExpr();
          if (peek() && peek().type === 'op' && peek().value === ')') {
            consume();
          } else if (peek() !== null) {
            throw new Error('Expected closing parenthesis');
          }
          argVal = inner.val;
        } else {
          // Allow shorthand like sin 30 if user omitted parentheses
          argVal = parseUnary().val;
        }
        return makeNode(callFunc(fnName, argVal), false);
      }

      throw new Error(`Unexpected token: ${t.value}`);
    }

    const resultNode = parseExpr();
    if (pos < tokens.length) {
      throw new Error(`Unexpected token: ${tokens[pos].value}`);
    }
    if (!Number.isFinite(resultNode.val)) throw new Error('Math Error');
    return resultNode.val;
  }

  function formatCalcNumber(num) {
    if (typeof num !== 'number' || !Number.isFinite(num)) return 'Error';
    if (Object.is(num, -0) || Math.abs(num) === 0) return '0';
    // Eliminate binary floating-point noise (e.g. 0.1 + 0.2 = 0.3, sin(30) = 0.5) without destroying small numbers
    const cleaned = Number(num.toPrecision(12));
    if (Object.is(cleaned, -0) || cleaned === 0) return '0';
    const abs = Math.abs(cleaned);
    if (abs >= 1e13 || (abs > 0 && abs < 1e-8)) {
      return cleaned.toExponential(6).replace(/\.?0+e/, 'e');
    }
    return String(cleaned);
  }

  // Expose shared math evaluator for MathCalcs & tests
  globalScope.OmniSciEval = {
    evaluate: evaluateSciExpression,
    format: formatCalcNumber
  };

  class StandardCalculator {
    constructor() {
      this.currentInput = '0';
      this.expression = '';
      this.justEvaluated = false;
      this.hasError = false;
      this.memory = 0;
      this.isScientific = true;
      this.angleMode = 'DEG'; // 'DEG' or 'RAD'
      this.history = [];
      try {
        this.history = JSON.parse(localStorage.getItem('omnicalc_history') || '[]');
      } catch (_) {
        this.history = [];
      }
      this.audioEnabled = (typeof localStorage !== 'undefined')
        ? localStorage.getItem('omnicalc_sound') !== 'false'
        : true;

      this.initAudio();
      this.initElements();
      this.bindEvents();
      this.updateDisplay();
      this.renderHistory();
      if (globalScope.SeoGuide) {
        globalScope.SeoGuide.updateGuide(this.isScientific ? 'scientific' : 'standard', 'standard');
      }
    }

    initAudio() {
      try {
        this.audioCtx = new (globalScope.AudioContext || globalScope.webkitAudioContext)();
      } catch (_) {
        this.audioCtx = null;
      }
    }

    playKeySound(type = 'click') {
      if (!this.audioEnabled || !this.audioCtx) return;
      try {
        if (this.audioCtx.state === 'suspended') {
          this.audioCtx.resume();
        }
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);

        const now = this.audioCtx.currentTime;
        if (type === 'operator') {
          osc.frequency.setValueAtTime(580, now);
          osc.frequency.exponentialRampToValueAtTime(320, now + 0.05);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.linearRampToValueAtTime(0.001, now + 0.05);
          osc.start(now);
          osc.stop(now + 0.05);
        } else if (type === 'equals') {
          osc.frequency.setValueAtTime(440, now);
          osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);
          gain.gain.setValueAtTime(0.09, now);
          gain.gain.linearRampToValueAtTime(0.001, now + 0.08);
          osc.start(now);
          osc.stop(now + 0.08);
        } else {
          osc.frequency.setValueAtTime(420, now);
          gain.gain.setValueAtTime(0.04, now);
          gain.gain.linearRampToValueAtTime(0.001, now + 0.03);
          osc.start(now);
          osc.stop(now + 0.03);
        }
      } catch (_) {}
    }

    initElements() {
      this.screenExpr = document.getElementById('calc-expression');
      this.screenCurrent = document.getElementById('calc-current-input');
      this.modeIndicator = document.getElementById('calc-mode-indicator');
      this.memIndicator = document.getElementById('calc-memory-indicator');
      this.historyList = document.getElementById('history-list');
      this.keypad = document.getElementById('calc-keypad');
      this.machine = document.getElementById('calc-machine');
      this.sciBlock = document.getElementById('keypad-sci-block');
    }

    rebind() {
      this.initElements();
      this.bindEvents();
      this.updateDisplay();
      this.renderHistory();
    }

    bindEvents() {
      // Keypad button clicks
      if (this.keypad && !this.keypad.dataset.stdBound) {
        this.keypad.dataset.stdBound = '1';
        this.keypad.addEventListener('click', (e) => {
          const btn = e.target.closest('button');
          if (!btn) return;
          const action = btn.dataset.action;
          const val = btn.dataset.val;

          if (action === 'operator') {
            this.playKeySound('operator');
            this.handleOperator(val);
          } else if (action === 'number') {
            this.playKeySound('click');
            this.handleNumber(val);
          } else if (action === 'equals') {
            this.playKeySound('equals');
            this.calculate();
          } else if (action === 'clear') {
            this.playKeySound('click');
            this.clearAll();
          } else if (action === 'delete') {
            this.playKeySound('click');
            this.backspace();
          } else if (action === 'dot') {
            this.playKeySound('click');
            this.handleDot();
          } else if (action === 'plus-minus') {
            this.playKeySound('click');
            this.toggleSign();
          } else if (action === 'sci') {
            this.playKeySound('operator');
            this.handleScientific(val);
          }
        });
      }

      // Keyboard support (strictly scoped to when Standard/Scientific view is visible)
      if (!globalScope.__stdCalcKeydownBound) {
        globalScope.__stdCalcKeydownBound = true;
        globalScope.addEventListener('keydown', (e) => {
          const viewStd = document.getElementById('view-standard');
          if (!viewStd || !viewStd.classList.contains('active')) return;
          if (e.ctrlKey || e.metaKey || e.altKey) return;

          const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
          if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') return;

          if (e.key >= '0' && e.key <= '9') {
            e.preventDefault();
            this.playKeySound('click');
            this.handleNumber(e.key);
          } else if (['+', '-', '*', '/', '^'].includes(e.key)) {
            e.preventDefault();
            this.playKeySound('operator');
            if (e.key === '^') {
              this.handleScientific('power');
            } else {
              this.handleOperator(e.key === '*' ? '×' : e.key === '/' ? '÷' : e.key);
            }
          } else if (e.key === 'Enter' || e.key === '=') {
            e.preventDefault();
            this.playKeySound('equals');
            this.calculate();
          } else if (e.key === 'Backspace') {
            e.preventDefault();
            this.playKeySound('click');
            this.backspace();
          } else if (e.key === 'Escape' || e.key === 'Delete') {
            e.preventDefault();
            this.playKeySound('click');
            this.clearAll();
          } else if (e.key === '.') {
            e.preventDefault();
            this.playKeySound('click');
            this.handleDot();
          } else if (e.key === '%') {
            e.preventDefault();
            this.playKeySound('operator');
            this.handleScientific('%');
          } else if (e.key === '!') {
            e.preventDefault();
            this.playKeySound('operator');
            this.handleScientific('fact');
          } else if (e.key === '(' || e.key === ')') {
            e.preventDefault();
            this.playKeySound('click');
            this.handleNumber(e.key);
          }
        });
      }

      // Memory controls
      document.querySelectorAll('.mem-btn').forEach((btn) => {
        if (btn.dataset.stdMemBound) return;
        btn.dataset.stdMemBound = '1';
        btn.addEventListener('click', () => {
          this.handleMemory(btn.dataset.mem);
        });
      });

      // Angle mode button
      const angleBtn = document.getElementById('calc-angle-btn');
      if (angleBtn && !angleBtn.dataset.stdAngleBound) {
        angleBtn.dataset.stdAngleBound = '1';
        angleBtn.addEventListener('click', () => {
          this.angleMode = this.angleMode === 'DEG' ? 'RAD' : 'DEG';
          angleBtn.textContent = this.angleMode;
          if (this.modeIndicator) {
            this.modeIndicator.textContent = `${this.isScientific ? 'SCI' : 'STD'} • ${this.angleMode}`;
          }
          globalScope.showToast?.(`Angle Mode: ${this.angleMode}`);
        });
      }

      // Scientific / Standard mode toggler
      const toggleSciBtn = document.getElementById('toggle-sci-mode-btn');
      if (toggleSciBtn && !toggleSciBtn.dataset.stdToggleBound) {
        toggleSciBtn.dataset.stdToggleBound = '1';
        toggleSciBtn.addEventListener('click', () => {
          this.setScientificMode(!this.isScientific);
        });
      }

      // Standard Workspace Mode Selector Cards Click
      const boxStd = document.getElementById('box-std-mode');
      const boxSci = document.getElementById('box-sci-mode');
      const boxMem = document.getElementById('box-mem-mode');
      if (boxStd && !boxStd.dataset.stdModeBound) {
        boxStd.dataset.stdModeBound = '1';
        boxStd.addEventListener('click', () => this.setScientificMode(false));
      }
      if (boxSci && !boxSci.dataset.stdModeBound) {
        boxSci.dataset.stdModeBound = '1';
        boxSci.addEventListener('click', () => this.setScientificMode(true));
      }
      if (boxMem && !boxMem.dataset.stdModeBound) {
        boxMem.dataset.stdModeBound = '1';
        boxMem.addEventListener('click', () => {
          document.getElementById('history-toggle-btn')?.click();
        });
      }

      // Clear history button
      const clearHistBtn = document.getElementById('clear-history-btn');
      if (clearHistBtn && !clearHistBtn.dataset.stdHistBound) {
        clearHistBtn.dataset.stdHistBound = '1';
        clearHistBtn.addEventListener('click', () => {
          this.clearHistory();
        });
      }
    }

    clearHistory() {
      this.history = [];
      try { localStorage.removeItem('omnicalc_history'); } catch (_) {}
      this.renderHistory();
      globalScope.showToast?.('Calculation history cleared');
    }

    setScientificMode(isSci) {
      this.isScientific = isSci;
      const toggleSciBtn = document.getElementById('toggle-sci-mode-btn');
      if (toggleSciBtn) {
        toggleSciBtn.classList.toggle('active', this.isScientific);
        toggleSciBtn.textContent = this.isScientific ? 'Hide Sci' : 'Sci Keys';
      }
      if (this.keypad) this.keypad.classList.toggle('scientific-active', this.isScientific);
      if (!this.machine) this.machine = document.getElementById('calc-machine');
      if (this.machine) this.machine.classList.toggle('scientific-mode', this.isScientific);
      if (!this.sciBlock) this.sciBlock = document.getElementById('keypad-sci-block');
      if (this.sciBlock) {
        this.sciBlock.style.display = this.isScientific ? 'grid' : 'none';
      }
      document.querySelectorAll('.sci-key').forEach((el) => {
        el.style.display = this.isScientific ? 'flex' : 'none';
      });
      if (this.modeIndicator) {
        this.modeIndicator.textContent = `${this.isScientific ? 'SCI' : 'STD'} • ${this.angleMode}`;
      }
      document.getElementById('box-std-mode')?.classList.toggle('active', !this.isScientific);
      document.getElementById('box-sci-mode')?.classList.toggle('active', this.isScientific);

      const titleEl = document.getElementById('std-active-calc-title');
      if (titleEl) {
        titleEl.textContent = this.isScientific ? 'Scientific Calculator' : 'Standard 4-Function Calculator';
      }

      if (globalScope.AppRouter && !globalScope.AppRouter.isDispatching) {
        globalScope.AppRouter.onCalculatorOpened(this.isScientific ? 'box-sci-mode' : 'box-std-mode', 'standard');
      }

      if (globalScope.SeoGuide) {
        globalScope.SeoGuide.updateGuide(this.isScientific ? 'scientific' : 'standard', 'standard');
      }
    }

    parenBalance(str) {
      let open = 0;
      for (let i = 0; i < str.length; i++) {
        if (str[i] === '(') open++;
        else if (str[i] === ')') open--;
      }
      return open;
    }

    endsWithBinaryOp(str) {
      return /[+\-×÷^\u2212]\s*$/.test(str);
    }

    handleNumber(num) {
      if (num === '(') {
        if (this.hasError || this.justEvaluated || this.currentInput === '0') {
          this.currentInput = '(';
          if (this.justEvaluated) this.expression = '';
        } else {
          this.currentInput += '(';
        }
        this.justEvaluated = false;
        this.hasError = false;
        this.updateDisplay();
        return;
      }

      if (num === ')') {
        if (this.hasError) return;
        const trimmed = this.currentInput.trimEnd();
        if (this.parenBalance(this.currentInput) <= 0) return;
        if (trimmed === '' || trimmed.endsWith('(') || this.endsWithBinaryOp(trimmed)) return;
        this.currentInput = trimmed + ')';
        this.justEvaluated = false;
        this.updateDisplay();
        return;
      }

      // Digits 0-9
      if (this.hasError || this.justEvaluated) {
        this.currentInput = num;
        this.expression = '';
        this.justEvaluated = false;
        this.hasError = false;
        this.updateDisplay();
        return;
      }

      if (this.currentInput === '0') {
        this.currentInput = num;
      } else if (/(?:[+\-×÷^\u2212]\s*|\()0$/.test(this.currentInput)) {
        // Avoid leading zero inside operand like '2 + 05'
        this.currentInput = this.currentInput.slice(0, -1) + num;
      } else {
        this.currentInput += num;
      }
      this.updateDisplay();
    }

    handleDot() {
      if (this.hasError || this.justEvaluated) {
        this.currentInput = '0.';
        this.expression = '';
        this.justEvaluated = false;
        this.hasError = false;
        this.updateDisplay();
        return;
      }

      const trimmed = this.currentInput.trimEnd();
      if (trimmed === '' || this.endsWithBinaryOp(trimmed) || trimmed.endsWith('(')) {
        this.currentInput += '0.';
        this.updateDisplay();
        return;
      }

      // Check current trailing number token for existing decimal point
      const lastSegment = trimmed.split(/[+\-×÷^\u2212()\s]+/).pop() || '';
      if (lastSegment.includes('.') || lastSegment.includes('π') || /(?:^|[^0-9])e$/i.test(lastSegment)) {
        return;
      }

      if (/[)!%πe]$/.test(trimmed)) {
        this.currentInput += ' × 0.';
      } else {
        this.currentInput += '.';
      }
      this.updateDisplay();
    }

    handleOperator(rawOp) {
      const op = rawOp === '−' ? '-' : rawOp;
      if (this.hasError) {
        this.currentInput = op === '-' ? '-' : '0';
        this.expression = '';
        this.hasError = false;
        this.justEvaluated = false;
        this.updateDisplay();
        return;
      }

      this.justEvaluated = false;
      const s = this.currentInput;

      // Allow leading unary minus cleanly from fresh zero
      if (s === '0' && op === '-') {
        this.currentInput = '-';
        this.updateDisplay();
        return;
      }

      // Allow negative sign right after opening parenthesis: (-5)
      if (s.endsWith('(')) {
        if (op === '-') {
          this.currentInput += '-';
          this.updateDisplay();
        }
        return;
      }

      // If expression is just unary '-' and user presses '+', ignore or reset
      if (s.trim() === '-') {
        if (op === '+') {
          this.currentInput = '0';
          this.updateDisplay();
        }
        return;
      }

      // If ending with unary minus after ×/÷/^, e.g. '2 × -', replace with single op unless still '-'
      if (/[×÷^]\s*-$/.test(s)) {
        if (op === '-') return;
        this.currentInput = s.replace(/[×÷^]\s*-$/, ` ${op} `);
        this.updateDisplay();
        return;
      }

      // Allow unary minus after ×, ÷, or ^ (e.g. 2^-3, 5 × -2)
      if (/[×÷^]\s*$/.test(s) && op === '-') {
        this.currentInput = s.trimEnd() + ' -';
        this.updateDisplay();
        return;
      }

      // Replace existing trailing binary operator
      if (this.endsWithBinaryOp(s)) {
        this.currentInput = s.replace(/[+\-×÷^\u2212]\s*$/, `${op} `);
      } else {
        this.currentInput = `${s.trimEnd()} ${op} `;
      }
      this.updateDisplay();
    }

    toggleSign() {
      if (this.hasError) return;
      this.justEvaluated = false;
      const trimmed = this.currentInput.trimEnd();
      if (!trimmed || trimmed === '0') return;

      // Case 1: entire display is a single positive or negative number (including scientific notation)
      if (/^-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(trimmed)) {
        this.currentInput = trimmed.startsWith('-') ? trimmed.slice(1) : `-${trimmed}`;
        this.updateDisplay();
        return;
      }

      // Case 2: ends with wrapped negative operand (-X)
      const wrappedMatch = trimmed.match(/\(-([^()]+)\)$/);
      if (wrappedMatch) {
        this.currentInput = trimmed.slice(0, -wrappedMatch[0].length) + wrappedMatch[1];
        this.updateDisplay();
        return;
      }

      // Case 3: trailing positive number or constant operand inside an expression
      const opMatch = trimmed.match(/(\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|π|e)$/);
      if (opMatch) {
        const idx = trimmed.length - opMatch[0].length;
        this.currentInput = `${trimmed.slice(0, idx)}(-${opMatch[0]})`;
        this.updateDisplay();
      }
    }

    backspace() {
      if (this.hasError) {
        this.clearAll();
        return;
      }
      if (this.justEvaluated) {
        this.justEvaluated = false;
        this.expression = '';
      }

      const s = this.currentInput;
      // Remove complete function prefixes cleanly: sin(, cos(, sqrt(, etc.
      const fnMatch = s.match(/(asin|acos|atan|sinh|cosh|tanh|sqrt|cbrt|log2|sin|cos|tan|log|abs|ln)\($/);
      if (fnMatch) {
        const next = s.slice(0, -fnMatch[0].length).trimEnd();
        this.currentInput = next === '' ? '0' : (this.endsWithBinaryOp(next) ? next + ' ' : next);
        this.updateDisplay();
        return;
      }

      // Remove spaced binary operator token cleanly: ' + ', ' × ', etc.
      if (/\s[+\-×÷^\u2212]\s$/.test(s)) {
        const next = s.slice(0, -3);
        this.currentInput = next === '' ? '0' : next;
        this.updateDisplay();
        return;
      }

      if (s.length <= 1 || s === '-') {
        this.currentInput = '0';
      } else {
        this.currentInput = s.slice(0, -1);
      }
      this.updateDisplay();
    }

    clearAll() {
      this.currentInput = '0';
      this.expression = '';
      this.justEvaluated = false;
      this.hasError = false;
      this.updateDisplay();
    }

    findTrailingOperandRange(str) {
      const s = str.trimEnd();
      if (!s) return null;
      const last = s[s.length - 1];
      if (last === ')') {
        let depth = 0;
        let i = s.length - 1;
        for (; i >= 0; i--) {
          if (s[i] === ')') depth++;
          else if (s[i] === '(') {
            depth--;
            if (depth === 0) break;
          }
        }
        if (depth !== 0) return null;
        // Include optional preceding function name like sin(30)
        const prefix = s.slice(0, i);
        const fnMatch = prefix.match(/(asin|acos|atan|sinh|cosh|tanh|sqrt|cbrt|log2|sin|cos|tan|log|abs|ln)$/);
        const start = fnMatch ? i - fnMatch[0].length : i;
        return { start, end: s.length };
      }
      const m = s.match(/(?:\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|π|e)[!%]*$/);
      if (!m) return null;
      return { start: s.length - m[0].length, end: s.length };
    }

    handleScientific(fn) {
      if (this.hasError) {
        this.currentInput = '0';
        this.expression = '';
        this.hasError = false;
        this.justEvaluated = false;
      }

      // Constants: pi, e
      if (fn === 'pi' || fn === 'e') {
        const sym = fn === 'pi' ? 'π' : 'e';
        if (this.justEvaluated || this.currentInput === '0') {
          this.currentInput = sym;
          if (this.justEvaluated) this.expression = '';
        } else {
          this.currentInput += sym;
        }
        this.justEvaluated = false;
        this.updateDisplay();
        return;
      }

      // Prefix scientific functions: sin(, cos(, tan(, log(, ln(, sqrt(, abs(
      if (['sin', 'cos', 'tan', 'log', 'ln', 'sqrt', 'abs'].includes(fn)) {
        const token = `${fn}(`;
        if (this.justEvaluated || this.currentInput === '0') {
          this.currentInput = token;
          if (this.justEvaluated) this.expression = '';
        } else {
          this.currentInput += token;
        }
        this.justEvaluated = false;
        this.updateDisplay();
        return;
      }

      // Postfix & power operators
      const trimmed = this.currentInput.trimEnd();
      if (!trimmed || trimmed.endsWith('(') || this.endsWithBinaryOp(trimmed)) {
        return;
      }

      this.justEvaluated = false;

      if (fn === 'power') {
        this.currentInput = `${trimmed}^`;
        this.updateDisplay();
        return;
      }

      if (fn === 'sqr') {
        // Wrap single leading negative operand like -5 as (-5)^2 so ± then x² works intuitively
        if (/^-\d+(?:\.\d+)?$/.test(trimmed)) {
          this.currentInput = `(${trimmed})^2`;
        } else {
          this.currentInput = `${trimmed}^2`;
        }
        this.updateDisplay();
        return;
      }

      if (fn === 'fact') {
        this.currentInput = `${trimmed}!`;
        this.updateDisplay();
        return;
      }

      if (fn === '%') {
        this.currentInput = `${trimmed}%`;
        this.updateDisplay();
        return;
      }

      if (fn === 'reciprocal') {
        const range = this.findTrailingOperandRange(trimmed);
        if (!range) return;
        const operand = trimmed.slice(range.start, range.end);
        // Handle negative prefix if whole display is '-5'
        const isWholeNegative = range.start === 1 && trimmed[0] === '-';
        if (isWholeNegative) {
          this.currentInput = `1÷(${trimmed})`;
        } else {
          this.currentInput = `${trimmed.slice(0, range.start)}1÷(${operand})`;
        }
        this.updateDisplay();
      }
    }

    factorial(n) {
      return factorialInt(n);
    }

    evaluateCurrentNumberOrZero() {
      if (this.hasError) return 0;
      try {
        return evaluateSciExpression(this.currentInput, this.angleMode);
      } catch (_) {
        return parseFloat(this.currentInput) || 0;
      }
    }

    handleMemory(action) {
      const val = this.evaluateCurrentNumberOrZero();
      switch (action) {
        case 'MC':
          this.memory = 0;
          globalScope.showToast?.('Memory Cleared (MC)');
          break;
        case 'MR':
          this.currentInput = formatCalcNumber(this.memory);
          this.justEvaluated = false;
          this.hasError = false;
          this.updateDisplay();
          globalScope.showToast?.(`Memory Recalled: ${this.currentInput}`);
          break;
        case 'M+':
          this.memory += val;
          globalScope.showToast?.(`Added to Memory (M+): ${formatCalcNumber(this.memory)}`);
          break;
        case 'M-':
          this.memory -= val;
          globalScope.showToast?.(`Subtracted from Memory (M-): ${formatCalcNumber(this.memory)}`);
          break;
        case 'MS':
          this.memory = val;
          globalScope.showToast?.(`Stored in Memory (MS): ${formatCalcNumber(this.memory)}`);
          break;
      }
      if (this.memIndicator) {
        this.memIndicator.classList.toggle('active', this.memory !== 0);
      }
    }

    calculate() {
      if (!this.currentInput || this.hasError) return;
      try {
        // Auto-close unbalanced parentheses cleanly on '=' for display history accuracy
        let displayExpr = this.currentInput.trim();
        const openCount = this.parenBalance(displayExpr);
        if (openCount > 0) {
          displayExpr += ')'.repeat(openCount);
        }

        const rawResult = evaluateSciExpression(displayExpr, this.angleMode);
        const formatted = formatCalcNumber(rawResult);
        if (formatted === 'Error') throw new Error('Math Error');

        this.expression = `${displayExpr} =`;
        this.addToHistory(this.expression, formatted);
        this.currentInput = formatted;
        this.justEvaluated = true;
        this.hasError = false;
        this.updateDisplay();
      } catch (err) {
        this.expression = `${this.currentInput} =`;
        this.currentInput = 'Error';
        this.hasError = true;
        this.justEvaluated = false;
        this.updateDisplay();
      }
    }

    addToHistory(expr, result) {
      if (typeof globalScope.recordCalcHistory === 'function') {
        globalScope.recordCalcHistory(expr, result, globalScope.location?.pathname || '/scientific');
        return;
      }
      this.history.unshift({
        expr,
        result: String(result),
        route: globalScope.location?.pathname || '/scientific',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      if (this.history.length > 50) this.history.pop();
      try {
        localStorage.setItem('omnicalc_history', JSON.stringify(this.history));
      } catch (_) {}
      this.renderHistory();
    }

    escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    renderHistory() {
      try {
        const stored = JSON.parse(localStorage.getItem('omnicalc_history') || '[]');
        if (Array.isArray(stored)) this.history = stored;
      } catch (_) {}
      if (!this.historyList || !document.body.contains(this.historyList)) {
        this.historyList = document.getElementById('history-list');
      }
      if (typeof globalScope.renderHistoryDrawer === 'function') {
        globalScope.renderHistoryDrawer();
        return;
      }
      if (!this.historyList) return;
      const badge = document.getElementById('history-count-badge');
      if (badge) badge.textContent = this.history.length;

      if (this.history.length === 0) {
        this.historyList.innerHTML = `<div class="history-empty">No calculations recorded yet.<br>Do some math to see history here!</div>`;
        return;
      }

      this.historyList.innerHTML = this.history.map((item, idx) => `
        <div class="history-item" onclick="(window.restoreCalcHistoryIndex || window.stdCalc.restoreFromHistoryIndex).call(window.stdCalc, ${idx})">
          <div class="history-expr">${this.escapeHtml(item.expr)}</div>
          <div class="history-res">${this.escapeHtml(item.result)}</div>
        </div>
      `).join('');
    }

    restoreFromHistoryIndex(idx) {
      const item = this.history[idx];
      if (!item) return;
      this.restoreFromHistory(item.result);
    }

    restoreFromHistory(val) {
      this.currentInput = String(val);
      this.hasError = false;
      this.justEvaluated = false;
      this.updateDisplay();
      globalScope.showToast?.(`Restored ${val}`);
      document.getElementById('history-drawer-backdrop')?.classList.remove('open');
    }

    updateDisplay() {
      if (this.screenExpr) {
        this.screenExpr.textContent = this.expression || '\u00A0';
        this.screenExpr.scrollLeft = this.screenExpr.scrollWidth;
      }
      if (this.screenCurrent) {
        this.screenCurrent.textContent = this.currentInput;
        this.screenCurrent.classList.remove('len-md', 'len-lg', 'len-xl');
        const len = this.currentInput.length;
        if (len > 18) {
          this.screenCurrent.classList.add('len-xl');
        } else if (len > 13) {
          this.screenCurrent.classList.add('len-lg');
        } else if (len > 9) {
          this.screenCurrent.classList.add('len-md');
        }
        // Always scroll right so newly typed digits remain in view
        this.screenCurrent.scrollLeft = this.screenCurrent.scrollWidth;
      }
    }
  }

  globalScope.StandardCalculator = StandardCalculator;

  function initStandardCalc() {
    if (!globalScope.stdCalc) {
      globalScope.stdCalc = new StandardCalculator();
    } else if (typeof globalScope.stdCalc.rebind === 'function') {
      globalScope.stdCalc.rebind();
    }
  }

  if (document.readyState === 'loading') {
    globalScope.addEventListener('DOMContentLoaded', initStandardCalc);
  } else {
    initStandardCalc();
  }
})(typeof window !== 'undefined' ? window : globalThis);
