/* ==========================================================================
   CALC• MODERN CALCULATOR - MATH CALCULATORS ENGINE
   ========================================================================== */

const MathCalcs = {
  // Helper: GCD of two numbers (Euclidean)
  gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
      const t = b;
      b = a % b;
      a = t;
    }
    return a;
  },

  gcdBig(a, b) {
    a = a < 0n ? -a : a;
    b = b < 0n ? -b : b;
    while (b !== 0n) {
      const t = b;
      b = a % b;
      a = t;
    }
    return a;
  },

  lcmBig(a, b) {
    if (a === 0n || b === 0n) return 0n;
    const ga = a < 0n ? -a : a;
    const gb = b < 0n ? -b : b;
    return (ga / this.gcdBig(ga, gb)) * gb;
  },

  // Helper: LCM of two numbers
  lcm(a, b) {
    if (a === 0 || b === 0) return 0;
    return Math.abs(a / this.gcd(a, b)) * Math.abs(b);
  },

  // 1. PERCENTAGE CALCULATORS (3 IN 1)
  _formatPctNum(val, maxDec = 6) {
    if (!Number.isFinite(val)) return { raw: NaN, plain: '', display: '—' };
    const rounded = Number(val.toFixed(maxDec));
    const safe = Object.is(rounded, -0) ? 0 : rounded;
    return {
      raw: safe,
      plain: String(safe),
      display: safe.toLocaleString('en-US', { maximumFractionDigits: maxDec })
    };
  },

  _parsePctInput(id) {
    const el = document.getElementById(id);
    if (!el) return { valid: false, empty: true, val: NaN };
    const str = String(el.value ?? '').trim();
    if (str === '') return { valid: false, empty: true, val: NaN };
    const num = Number(str);
    if (!Number.isFinite(num)) return { valid: false, empty: false, val: NaN };
    return { valid: true, empty: false, val: num };
  },

  calcPercentages() {
    // Case 1: What is X% of Y?
    const p1In = this._parsePctInput('pct1-p');
    const y1In = this._parsePctInput('pct1-y');
    const res1 = document.getElementById('res-pct-1');
    const step1 = document.getElementById('pct-step-1');
    if (res1) {
      if (p1In.valid && y1In.valid) {
        const val = (p1In.val / 100) * y1In.val;
        if (Number.isFinite(val)) {
          const decFmt = this._formatPctNum(p1In.val / 100, 6);
          const ansFmt = this._formatPctNum(val, 6);
          res1.textContent = ansFmt.display;
          res1.className = 'pct-res-badge is-neutral';
          res1.dataset.copyValue = ansFmt.plain;
          if (step1) {
            step1.innerHTML = `<span><strong>Step 1:</strong> ${this._formatPctNum(p1In.val).display} &divide; 100 = <code>${decFmt.display}</code> &nbsp;&bull;&nbsp; <strong>Step 2:</strong> ${decFmt.display} &times; ${this._formatPctNum(y1In.val).display} = <strong>${ansFmt.display}</strong></span>`;
          }
        } else {
          res1.textContent = 'Out of range';
          res1.className = 'pct-res-badge is-warn';
          res1.dataset.copyValue = '';
          if (step1) step1.innerHTML = '<span>Result exceeds numeric precision range. Try smaller inputs.</span>';
        }
      } else {
        res1.textContent = '—';
        res1.className = 'pct-res-badge is-empty';
        res1.dataset.copyValue = '';
        if (step1) {
          step1.innerHTML = '<span><strong>Formula:</strong> <code>(X &divide; 100) &times; Y</code> &mdash; enter both values above to compute the answer.</span>';
        }
      }
    }

    // Case 2: X is what % of Y?
    const x2In = this._parsePctInput('pct2-x');
    const y2In = this._parsePctInput('pct2-y');
    const res2 = document.getElementById('res-pct-2');
    const step2 = document.getElementById('pct-step-2');
    if (res2) {
      if (x2In.valid && y2In.valid) {
        if (y2In.val === 0) {
          res2.textContent = 'Cannot divide by 0';
          res2.className = 'pct-res-badge is-warn';
          res2.dataset.copyValue = '';
          if (step2) {
            step2.innerHTML = '<span><strong>Formula:</strong> <code>(X &divide; Y) &times; 100%</code> &mdash; denominator <strong>Y cannot be 0</strong> (division by zero is undefined).</span>';
          }
        } else {
          const val = (x2In.val / y2In.val) * 100;
          if (Number.isFinite(val)) {
            const ratioFmt = this._formatPctNum(x2In.val / y2In.val, 6);
            const pctFmt = this._formatPctNum(val, 4);
            res2.textContent = `${pctFmt.display}%`;
            res2.className = 'pct-res-badge is-neutral';
            res2.dataset.copyValue = `${pctFmt.plain}%`;
            if (step2) {
              step2.innerHTML = `<span><strong>Step 1:</strong> ${this._formatPctNum(x2In.val).display} &divide; ${this._formatPctNum(y2In.val).display} = <code>${ratioFmt.display}</code> &nbsp;&bull;&nbsp; <strong>Step 2:</strong> ${ratioFmt.display} &times; 100 = <strong>${pctFmt.display}%</strong></span>`;
            }
          } else {
            res2.textContent = 'Out of range';
            res2.className = 'pct-res-badge is-warn';
            res2.dataset.copyValue = '';
            if (step2) step2.innerHTML = '<span>Result exceeds numeric precision range. Try smaller inputs.</span>';
          }
        }
      } else {
        res2.textContent = '—';
        res2.className = 'pct-res-badge is-empty';
        res2.dataset.copyValue = '';
        if (step2) {
          step2.innerHTML = '<span><strong>Formula:</strong> <code>(X &divide; Y) &times; 100%</code> &mdash; enter both values above to compute the percentage.</span>';
        }
      }
    }

    // Case 3: % Increase/Decrease from X to Y
    const x3In = this._parsePctInput('pct3-x');
    const y3In = this._parsePctInput('pct3-y');
    const res3 = document.getElementById('res-pct-3');
    const step3 = document.getElementById('pct-step-3');
    if (res3) {
      if (x3In.valid && y3In.valid) {
        if (x3In.val === 0) {
          res3.textContent = 'Undefined (from 0)';
          res3.className = 'pct-res-badge is-warn';
          res3.dataset.copyValue = '';
          if (step3) {
            step3.innerHTML = '<span><strong>Formula:</strong> <code>[(New &minus; Old) &divide; |Old|] &times; 100%</code> &mdash; percentage change from a starting value of <strong>0</strong> is undefined.</span>';
          }
        } else {
          const diff = y3In.val - x3In.val;
          const pctDiff = (diff / Math.abs(x3In.val)) * 100;
          if (Number.isFinite(pctDiff)) {
            const pctFmt = this._formatPctNum(pctDiff, 4);
            const diffFmt = this._formatPctNum(diff, 6);
            const diffSign = diffFmt.raw > 0 ? '+' : '';
            if (pctFmt.raw > 0) {
              res3.textContent = `+${pctFmt.display}% Increase ↗`;
              res3.className = 'pct-res-badge is-up';
              res3.dataset.copyValue = `+${pctFmt.plain}% Increase`;
            } else if (pctFmt.raw < 0) {
              res3.textContent = `${pctFmt.display}% Decrease ↘`;
              res3.className = 'pct-res-badge is-down';
              res3.dataset.copyValue = `${pctFmt.plain}% Decrease`;
            } else {
              res3.textContent = '0% (No Change)';
              res3.className = 'pct-res-badge is-flat';
              res3.dataset.copyValue = '0% (No Change)';
            }
            if (step3) {
              const pSign = pctFmt.raw > 0 ? '+' : '';
              step3.innerHTML = `<span><strong>Step 1:</strong> Change = ${this._formatPctNum(y3In.val).display} &minus; ${this._formatPctNum(x3In.val).display} = <code>${diffSign}${diffFmt.display}</code> &nbsp;&bull;&nbsp; <strong>Step 2:</strong> (${diffFmt.display} &divide; |${this._formatPctNum(x3In.val).display}|) &times; 100 = <strong>${pSign}${pctFmt.display}%</strong></span>`;
            }
          } else {
            res3.textContent = 'Out of range';
            res3.className = 'pct-res-badge is-warn';
            res3.dataset.copyValue = '';
            if (step3) step3.innerHTML = '<span>Result exceeds numeric precision range. Try smaller inputs.</span>';
          }
        }
      } else {
        res3.textContent = '—';
        res3.className = 'pct-res-badge is-empty';
        res3.dataset.copyValue = '';
        if (step3) {
          step3.innerHTML = '<span><strong>Formula:</strong> <code>[(New &minus; Old) &divide; |Old|] &times; 100%</code> &mdash; enter starting and new values above.</span>';
        }
      }
    }
  },

  clearPctCard(idx) {
    const idMap = {
      1: ['pct1-p', 'pct1-y'],
      2: ['pct2-x', 'pct2-y'],
      3: ['pct3-x', 'pct3-y']
    };
    const ids = idMap[idx];
    if (!ids) return;
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    this.calcPercentages();
    const first = document.getElementById(ids[0]);
    if (first && typeof first.focus === 'function') first.focus();
  },

  resetAllPercentages() {
    const defaults = {
      'pct1-p': '15',
      'pct1-y': '280',
      'pct2-x': '45',
      'pct2-y': '180',
      'pct3-x': '50',
      'pct3-y': '75'
    };
    Object.keys(defaults).forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = defaults[id];
    });
    this.calcPercentages();
    if (typeof window !== 'undefined' && typeof window.showToast === 'function') {
      window.showToast('Percentage calculators reset to default examples', 'info');
    }
  },

  togglePctFormula(idx, btnEl) {
    const stepEl = document.getElementById(`pct-step-${idx}`);
    if (!stepEl || !btnEl) return;
    const isHidden = stepEl.hasAttribute('hidden');
    if (isHidden) {
      stepEl.removeAttribute('hidden');
      btnEl.setAttribute('aria-expanded', 'true');
      const txt = btnEl.querySelector('.pct-toggle-text');
      if (txt) txt.textContent = 'Hide Formula / Step-by-Step';
    } else {
      stepEl.setAttribute('hidden', '');
      btnEl.setAttribute('aria-expanded', 'false');
      const txt = btnEl.querySelector('.pct-toggle-text');
      if (txt) txt.textContent = 'Show Formula / Step-by-Step';
    }
  },

  copyPctResult(idx, btnEl) {
    const resEl = document.getElementById(`res-pct-${idx}`);
    const val = resEl ? (resEl.dataset.copyValue || '').trim() : '';
    if (!val) {
      if (typeof window !== 'undefined' && typeof window.showToast === 'function') {
        window.showToast('Enter valid inputs before copying a result', 'warning');
      }
      return;
    }

    const markCopied = () => {
      if (btnEl) {
        btnEl.classList.add('is-copied');
        const lbl = btnEl.querySelector('.pct-copy-label');
        if (lbl) lbl.textContent = 'Copied!';
        clearTimeout(btnEl._copyTimer);
        btnEl._copyTimer = setTimeout(() => {
          btnEl.classList.remove('is-copied');
          if (lbl) lbl.textContent = 'Copy';
        }, 1600);
      }
      if (typeof window !== 'undefined' && typeof window.showToast === 'function') {
        window.showToast(`Copied: ${val}`, 'success');
      }
    };

    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(markCopied).catch(() => {
        try {
          const ta = document.createElement('textarea');
          ta.value = val;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          markCopied();
        } catch (_) {}
      });
    } else {
      try {
        const ta = document.createElement('textarea');
        ta.value = val;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        markCopied();
      } catch (_) {}
    }
  },

  

  

  // 4. GCD & LCM SOLVER
  calcGcdLcm() {
    const inp = document.getElementById('gcd-input');
    const rawInput = inp ? inp.value : '24, 36, 60';
    const tokens = rawInput.split(/[\s,;]+/).map(s => s.trim()).filter(Boolean);
    const numbers = [];
    for (const tok of tokens) {
      if (/^\d+$/.test(tok)) {
        const val = BigInt(tok);
        if (val > 0n) numbers.push(val);
      }
    }

    const resGcd = document.getElementById('res-gcd-val');
    const resLcm = document.getElementById('res-lcm-val');
    const resFactors = document.getElementById('res-gcd-factors');

    if (numbers.length < 2) {
      if (resGcd) resGcd.textContent = '—';
      if (resLcm) resLcm.textContent = '—';
      if (resFactors) resFactors.innerHTML = 'Enter at least 2 positive integers (e.g. 24, 36, 60)';
      return;
    }

    let overallGcd = numbers[0];
    let overallLcm = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
      overallGcd = this.gcdBig(overallGcd, numbers[i]);
      overallLcm = this.lcmBig(overallLcm, numbers[i]);
    }

    const factorizations = numbers
      .map(n => n <= 1000000000000n ? `${n.toString()} = ${this.primeFactorString(Number(n))}` : `${n.toString()} (large integer)`)
      .join('<br>');

    if (resGcd) resGcd.textContent = overallGcd.toLocaleString('en-US');
    if (resLcm) resLcm.textContent = overallLcm.toLocaleString('en-US');
    if (resFactors) resFactors.innerHTML = factorizations;
  },

  primeFactorString(n) {
    if (n === 1) return '1';
    const factors = [];
    let d = 2;
    while (d * d <= n) {
      let count = 0;
      while (n % d === 0) {
        count++;
        n /= d;
      }
      if (count > 0) {
        factors.push(count > 1 ? `${d}^${count}` : `${d}`);
      }
      d++;
    }
    if (n > 1) factors.push(`${n}`);
    return factors.join(' × ');
  },

  // 5. STATISTICS CALCULATOR
  calcStats() {
    const inp = document.getElementById('stats-input');
    const rawInput = inp ? inp.value : '12, 15, 23, 23, 34, 45, 56';
    const numbers = rawInput
      .split(/[\s,;]+/)
      .map(n => parseFloat(n.trim()))
      .filter(n => !isNaN(n) && Number.isFinite(n));

    const setStat = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    if (numbers.length === 0) {
      setStat('res-stats-count', '0');
      setStat('res-stats-sum', '—');
      setStat('res-stats-mean', '—');
      setStat('res-stats-median', '—');
      setStat('res-stats-mode', '—');
      setStat('res-stats-range', '—');
      setStat('res-stats-minmax', '—');
      setStat('res-stats-stddev', '—');
      return;
    }

    numbers.sort((a, b) => a - b);
    const n = numbers.length;
    const sum = numbers.reduce((acc, v) => acc + v, 0);
    const mean = sum / n;

    // Median
    const mid = Math.floor(n / 2);
    const median = n % 2 === 0 ? (numbers[mid - 1] + numbers[mid]) / 2 : numbers[mid];

    // Mode
    const freq = {};
    let maxFreq = 0;
    numbers.forEach(v => {
      freq[v] = (freq[v] || 0) + 1;
      if (freq[v] > maxFreq) maxFreq = freq[v];
    });
    const distinctKeys = Object.keys(freq);
    let modes = [];
    if (maxFreq > 1) {
      for (const k of distinctKeys) {
        if (freq[k] === maxFreq) modes.push(k);
      }
      if (modes.length === distinctKeys.length) modes = [];
    }
    const modeStr = modes.length > 0 ? modes.join(', ') : 'No Mode';

    // Min, Max, Range
    const min = numbers[0];
    const max = numbers[n - 1];
    const range = max - min;

    // Variance & Standard Deviation
    const sqDiffs = numbers.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0);
    const sampleVar = n > 1 ? sqDiffs / (n - 1) : 0;
    const sampleStdDev = Math.sqrt(sampleVar);

    // Update UI
    setStat('res-stats-count', n);
    setStat('res-stats-sum', Math.round(sum * 1e4) / 1e4);
    setStat('res-stats-mean', (Math.round(mean * 1e4) / 1e4).toFixed(4));
    setStat('res-stats-median', Math.round(median * 1e6) / 1e6);
    setStat('res-stats-mode', modeStr);
    setStat('res-stats-range', Math.round(range * 1e6) / 1e6);
    setStat('res-stats-minmax', `${min} / ${max}`);
    setStat('res-stats-stddev', sampleStdDev.toFixed(4));
  },


  // ========================================================================
  // 6. SCIENTIFIC CALCULATOR (Advanced Function Solver & Formula Evaluator)
  // ========================================================================
  sciAngleUnit: 'deg', // 'deg' or 'rad'
  calcSci() {
    const expr = (document.getElementById('sci-expression')?.value || '').trim();
    const resVal = document.getElementById('res-sci-val');
    const resSteps = document.getElementById('res-sci-steps');
    const resAlt = document.getElementById('res-sci-alt');

    if (!expr) {
      if (resVal) resVal.textContent = '0';
      if (resSteps) resSteps.textContent = 'Enter a mathematical expression (e.g. sin(30) + log(100) * 2^4)';
      if (resAlt) resAlt.textContent = `Scientific: 0.000000e+0 | Mode: ${this.sciAngleUnit.toUpperCase()}`;
      return;
    }

    try {
      const mode = this.sciAngleUnit === 'rad' ? 'RAD' : 'DEG';
      let result;
      if (window.OmniSciEval && typeof window.OmniSciEval.evaluate === 'function') {
        result = window.OmniSciEval.evaluate(expr, mode);
      } else {
        throw new Error('Scientific engine unavailable');
      }

      if (typeof result === 'number' && Number.isFinite(result)) {
        const cleaned = Object.is(Number(result.toPrecision(12)), -0) ? 0 : Number(result.toPrecision(12));
        const abs = Math.abs(cleaned);
        let displayStr;
        if (cleaned !== 0 && (abs >= 1e12 || abs < 1e-7)) {
          displayStr = cleaned.toExponential(6).replace(/\.?0+e/, 'e');
        } else {
          displayStr = cleaned.toLocaleString('en-US', { maximumFractionDigits: 10 });
        }
        if (resVal) resVal.textContent = displayStr;
        if (resSteps) resSteps.textContent = `Evaluated: ${expr} = ${cleaned}`;
        if (resAlt) {
          resAlt.textContent = `Scientific: ${cleaned.toExponential(6)} | Mode: ${mode}`;
        }
      } else {
        if (resVal) resVal.textContent = 'Undefined / Error';
        if (resSteps) resSteps.textContent = `Expression evaluated to an undefined or non-finite value.`;
        if (resAlt) resAlt.textContent = `Mode: ${mode} | Check domain bounds for "${expr}"`;
      }
    } catch (err) {
      const msg = (err && err.message) ? err.message : 'Syntax Error';
      if (resVal) resVal.textContent = msg === 'Undefined' || msg === 'Division by zero' ? 'Undefined' : 'Error';
      if (resSteps) resSteps.textContent = `${msg} — Check expression (e.g. sin(45), (2+3)!, 2^8, sqrt(144))`;
      if (resAlt) resAlt.textContent = `Mode: ${this.sciAngleUnit.toUpperCase()} | Unable to evaluate "${expr}"`;
    }
  },

  appendSciExpr(str) {
    const input = document.getElementById('sci-expression');
    if (!input) return;
    const start = typeof input.selectionStart === 'number' ? input.selectionStart : input.value.length;
    const end = typeof input.selectionEnd === 'number' ? input.selectionEnd : input.value.length;
    const before = input.value.slice(0, start);
    const after = input.value.slice(end);
    input.value = before + str + after;
    const caret = start + str.length;
    input.focus();
    if (typeof input.setSelectionRange === 'function') {
      input.setSelectionRange(caret, caret);
    }
    this.calcSci();
  },

  clearSciExpr() {
    const input = document.getElementById('sci-expression');
    if (input) {
      input.value = '';
      input.focus();
    }
    this.calcSci();
  },

  // ========================================================================
  // 7. RANDOM NUMBER GENERATOR (RNG & Dice Roller)
  

  rollDice(count, sides) {
    const minInput = document.getElementById('rnd-min');
    const maxInput = document.getElementById('rnd-max');
    const countInput = document.getElementById('rnd-count');
    const typeInput = document.getElementById('rnd-type');
    const dupInput = document.getElementById('rnd-duplicates');
    if (minInput) minInput.value = 1;
    if (maxInput) maxInput.value = sides;
    if (countInput) countInput.value = count;
    if (typeInput) typeInput.value = 'integer';
    if (dupInput) dupInput.value = 'yes';
  },

  // ========================================================================
  // 8. PERCENT ERROR CALCULATOR (Experimental vs. Theoretical Accuracy)
  

  // ========================================================================
  // 9. EXPONENT CALCULATOR (Powers, Negative & Fractional Exponents)
  

  // ========================================================================
  // 10. BINARY CALCULATOR (Base 2 Arithmetic & Bitwise Logic)
  // ========================================================================
  calcBinary() {
    const b1El = document.getElementById('bin-val1');
    const b2El = document.getElementById('bin-val2');
    const b1 = (b1El ? b1El.value : '1101').replace(/\s+/g, '');
    const b2 = (b2El ? b2El.value : '1011').replace(/\s+/g, '');
    const op = document.getElementById('bin-op')?.value || '+';

    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    const clearSubs = () => {
      setTxt('res-bin-dec', 'Decimal: —');
      setTxt('res-bin-hex', 'Hex: —');
      setTxt('res-bin-oct', 'Octal: —');
    };

    if (!b1 || (op !== 'NOT' && !b2)) {
      setTxt('res-bin-val', '—');
      clearSubs();
      return;
    }

    if (!/^[01]+$/.test(b1) || (!/^[01]+$/.test(b2) && op !== 'NOT')) {
      setTxt('res-bin-val', 'Invalid Binary (0 or 1 only)');
      clearSubs();
      return;
    }

    try {
      const n1 = BigInt('0b' + b1);
      const n2 = op === 'NOT' ? 0n : BigInt('0b' + b2);
      let res = 0n;
      let isBitwise = false;

      switch (op) {
        case '+': res = n1 + n2; break;
        case '-': res = n1 - n2; break;
        case '*': res = n1 * n2; break;
        case '/':
          if (n2 === 0n) {
            setTxt('res-bin-val', 'Division by 0');
            clearSubs();
            return;
          }
          res = n1 / n2;
          break;
        case 'AND': isBitwise = true; res = n1 & n2; break;
        case 'OR': isBitwise = true; res = n1 | n2; break;
        case 'XOR': isBitwise = true; res = n1 ^ n2; break;
        case 'NOT': isBitwise = true; res = (~n1) & ((1n << BigInt(Math.max(b1.length, 8))) - 1n); break;
        case 'LSHIFT': res = n1 << (n2 > 64n ? 64n : n2); break;
        case 'RSHIFT': res = n1 >> (n2 > 64n ? 64n : n2); break;
      }

      const absRes = res < 0n ? -res : res;
      const sign = res < 0n ? '-' : '';
      const binStr = (isBitwise && res < 0n) ? Number(BigInt.asUintN(32, res)).toString(2) : sign + absRes.toString(2);
      const decStr = res.toString(10);
      const hexStr = sign + '0x' + absRes.toString(16).toUpperCase();
      const octStr = sign + '0o' + absRes.toString(8);

      setTxt('res-bin-val', binStr);
      setTxt('res-bin-dec', `Decimal: ${decStr}`);
      setTxt('res-bin-hex', `Hex: ${hexStr}`);
      setTxt('res-bin-oct', `Octal: ${octStr}`);
    } catch (_) {
      setTxt('res-bin-val', 'Overflow / Invalid Binary');
      clearSubs();
    }
  },

  // ========================================================================
  // 11. HEX CALCULATOR (Base 16 Arithmetic & Converter)
  // ========================================================================
  calcHex() {
    const h1El = document.getElementById('hex-val1');
    const h2El = document.getElementById('hex-val2');
    const h1 = (h1El ? h1El.value : '1A3F').replace(/\s+/g, '').replace(/^0x/i, '');
    const h2 = (h2El ? h2El.value : 'B4').replace(/\s+/g, '').replace(/^0x/i, '');
    const op = document.getElementById('hex-op')?.value || '+';

    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    const clearSubs = () => {
      setTxt('res-hex-dec', 'Decimal: —');
      setTxt('res-hex-bin', 'Binary: —');
      setTxt('res-hex-oct', 'Octal: —');
    };

    if (!h1 || !h2) {
      setTxt('res-hex-val', '—');
      clearSubs();
      return;
    }

    if (!/^[0-9a-fA-F]+$/.test(h1) || !/^[0-9a-fA-F]+$/.test(h2)) {
      setTxt('res-hex-val', 'Invalid Hex (0–9, A–F)');
      clearSubs();
      return;
    }

    try {
      const n1 = BigInt('0x' + h1);
      const n2 = BigInt('0x' + h2);
      let res = 0n;

      switch (op) {
        case '+': res = n1 + n2; break;
        case '-': res = n1 - n2; break;
        case '*': res = n1 * n2; break;
        case '/':
          if (n2 === 0n) { setTxt('res-hex-val', 'Division by 0'); clearSubs(); return; }
          res = n1 / n2;
          break;
        case '%':
          if (n2 === 0n) { setTxt('res-hex-val', 'Division by 0'); clearSubs(); return; }
          res = n1 % n2;
          break;
        case 'AND': res = n1 & n2; break;
        case 'OR': res = n1 | n2; break;
        case 'XOR': res = n1 ^ n2; break;
      }

      const absRes = res < 0n ? -res : res;
      const sign = res < 0n ? '-' : '';
      setTxt('res-hex-val', `${sign}0x${absRes.toString(16).toUpperCase()}`);
      setTxt('res-hex-dec', `Decimal: ${res.toString(10)}`);
      setTxt('res-hex-bin', `Binary: ${sign}${absRes.toString(2)}b`);
      setTxt('res-hex-oct', `Octal: ${sign}0o${absRes.toString(8)}`);
    } catch (_) {
      setTxt('res-hex-val', 'Overflow / Invalid Hex');
      clearSubs();
    }
  },

  // ========================================================================
  // 12. HALF-LIFE CALCULATOR (Radioactive & Pharmacokinetic Decay)
  // ========================================================================
  calcHalfLife() {
    const N0 = parseFloat(document.getElementById('hl-initial')?.value);
    const tHalf = parseFloat(document.getElementById('hl-halflife')?.value);
    const t = parseFloat(document.getElementById('hl-time')?.value);

    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

    if (isNaN(N0) || N0 < 0 || isNaN(tHalf) || tHalf <= 0 || isNaN(t) || t < 0) {
      setTxt('res-hl-remaining', 'Invalid Input');
      setTxt('res-hl-pct', 'N₀ ≥ 0, T½ > 0, t ≥ 0');
      setTxt('res-hl-decayed', '—');
      setTxt('res-hl-cycles', '—');
      setTxt('res-hl-lambda', '—');
      return;
    }

    const elapsedHalfLives = t / tHalf;
    const remaining = N0 * Math.pow(0.5, elapsedHalfLives);
    const pctRemaining = N0 > 0 ? (remaining / N0) * 100 : 0;
    const decayed = N0 - remaining;
    const decayConstant = Math.LN2 / tHalf;

    setTxt('res-hl-remaining', remaining.toFixed(4));
    setTxt('res-hl-pct', `${pctRemaining.toFixed(2)}% remaining`);
    setTxt('res-hl-decayed', `Decayed: ${decayed.toFixed(4)} (${(N0 > 0 ? (100 - pctRemaining) : 0).toFixed(2)}%)`);
    setTxt('res-hl-cycles', `Elapsed Half-Lives: ${elapsedHalfLives.toFixed(2)}`);
    setTxt('res-hl-lambda', `Decay Constant (λ): ${decayConstant.toExponential(4)} time⁻¹`);
  },

  setHalfLifePreset(n0, tHalf, t) {
    const iN0 = document.getElementById('hl-initial');
    const iTh = document.getElementById('hl-halflife');
    const iT = document.getElementById('hl-time');
    if (iN0) iN0.value = n0;
    if (iTh) iTh.value = tHalf;
    if (iT) iT.value = t;
    this.calcHalfLife();
  },

  // ========================================================================
  // 13. LOG CALCULATOR (Natural ln, Common log10, Binary log2, Arbitrary Base)
  // ========================================================================
  calcLog() {
    const rawX = parseFloat(document.getElementById('log-x')?.value);
    const x = isNaN(rawX) ? NaN : rawX;
    const baseType = document.getElementById('log-base-type')?.value || '10';
    let base = 10;

    if (baseType === 'e') base = Math.E;
    else if (baseType === '2') base = 2;
    else if (baseType === 'custom') {
      base = parseFloat(document.getElementById('log-custom-base')?.value);
    } else {
      base = 10;
    }

    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

    if (isNaN(x) || !isFinite(x) || x <= 0) {
      setTxt('res-log-val', 'Undefined (x must be > 0)');
      setTxt('res-log-ln', '—');
      setTxt('res-log-10', '—');
      setTxt('res-log-2', '—');
      setTxt('res-log-verify', '—');
      return;
    }
    if (isNaN(base) || !isFinite(base) || base <= 0 || base === 1) {
      setTxt('res-log-val', 'Undefined (base must be > 0 and ≠ 1)');
      setTxt('res-log-ln', `ln(${x}) = ${Math.log(x).toFixed(6)}`);
      setTxt('res-log-10', `log₁₀(${x}) = ${Math.log10(x).toFixed(6)}`);
      setTxt('res-log-2', `log₂(${x}) = ${Math.log2(x).toFixed(6)}`);
      setTxt('res-log-verify', '—');
      return;
    }

    const res = Math.log(x) / Math.log(base);
    const antilog = Math.pow(base, res);
    const baseDisp = baseType === 'e' ? 'e' : Number(base.toFixed(6));

    setTxt('res-log-val', res.toFixed(6));
    setTxt('res-log-ln', `ln(${x}) = ${Math.log(x).toFixed(6)}`);
    setTxt('res-log-10', `log₁₀(${x}) = ${Math.log10(x).toFixed(6)}`);
    setTxt('res-log-2', `log₂(${x}) = ${Math.log2(x).toFixed(6)}`);
    setTxt('res-log-verify', `Verification: ${baseDisp}^${res.toFixed(4)} = ${Number(antilog.toFixed(6))}`);
  },

  // ========================================================================
  // 14. RATIO CALCULATOR (Proportions, Simplification & Scaling)
  // ========================================================================
  calcRatio() {
    const a = parseFloat(document.getElementById('ratio-a')?.value);
    const b = parseFloat(document.getElementById('ratio-b')?.value);
    const c = parseFloat(document.getElementById('ratio-c')?.value);

    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

    if (isNaN(a) || isNaN(b) || !isFinite(a) || !isFinite(b) || a === 0) {
      setTxt('res-ratio-d', '—');
      setTxt('res-ratio-proportion', 'Enter valid non-zero A and B');
      setTxt('res-ratio-simple', '—');
      setTxt('res-ratio-unit', '—');
      setTxt('res-ratio-decimal', '—');
      return;
    }

    // Decimal-safe ratio simplification
    if (b === 0) {
      setTxt('res-ratio-simple', `${a < 0 ? -1 : 1} : 0`);
      setTxt('res-ratio-unit', '1 : 0');
      setTxt('res-ratio-decimal', 'Undefined (B = 0)');
    } else {
      const scale = 10000;
      const ia = Math.round(a * scale);
      const ib = Math.round(b * scale);
      const gcdVal = this.gcd(ia, ib) || 1;
      const simA = ia / gcdVal;
      const simB = ib / gcdVal;
      setTxt('res-ratio-simple', `${simA} : ${simB}`);
      setTxt('res-ratio-unit', `1 : ${Number((b / a).toFixed(6))}`);
      setTxt('res-ratio-decimal', Number((a / b).toFixed(6)).toString());
    }

    if (isNaN(c) || !isFinite(c)) {
      setTxt('res-ratio-d', '—');
      setTxt('res-ratio-proportion', 'Simplified — enter C to solve D');
      return;
    }

    const d = (b * c) / a;
    const dStr = Number(d.toFixed(6)).toString();
    setTxt('res-ratio-d', dStr);
    setTxt('res-ratio-proportion', `${a} : ${b} = ${c} : ${dStr}`);
  },

  setRatioPreset(a, b, c) {
    const iA = document.getElementById('ratio-a');
    const iB = document.getElementById('ratio-b');
    const iC = document.getElementById('ratio-c');
    if (iA) iA.value = a;
    if (iB) iB.value = b;
    if (iC) iC.value = c;
    this.calcRatio();
  },

  // ========================================================================
  // 15. ROOT CALCULATOR (Square, Cube, N-th Roots & Radical Simplification)
  // ========================================================================
  setRootDegree(deg) {
    const nEl = document.getElementById('root-n');
    if (nEl) nEl.value = String(deg);
    this.calcRoot();
  },

  calcRoot() {
    const xRaw = document.getElementById('root-x')?.value;
    const nRaw = document.getElementById('root-n')?.value;
    const x = parseFloat(xRaw);
    const n = parseInt(nRaw, 10);

    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

    if (String(xRaw ?? '').trim() === '' || isNaN(x) || !isFinite(x)) {
      setTxt('res-root-val', '—');
      setTxt('res-root-simple', 'Enter a valid number (x) and root degree (n ≥ 1)');
      setTxt('res-root-square', '—');
      setTxt('res-root-cube', '—');
      return;
    }
    if (isNaN(n) || n <= 0) {
      setTxt('res-root-val', 'Root degree must be ≥ 1');
      setTxt('res-root-simple', '—');
      setTxt('res-root-square', x >= 0 ? Math.sqrt(x).toFixed(4) : 'Complex');
      setTxt('res-root-cube', Math.cbrt(x).toFixed(4));
      return;
    }
    if (x < 0 && n % 2 === 0) {
      const mag = Math.pow(-x, 1 / n);
      setTxt('res-root-val', `${Number(mag.toFixed(6))}i (Complex)`);
      setTxt('res-root-simple', 'Imaginary / Complex (even root of negative number)');
      setTxt('res-root-square', `${Number(Math.sqrt(-x).toFixed(4))}i`);
      setTxt('res-root-cube', Math.cbrt(x).toFixed(4));
      return;
    }

    const val = n === 1 ? x : (x < 0 ? -Math.pow(-x, 1 / n) : (x === 0 ? 0 : Math.pow(x, 1 / n)));
    const valClean = Number.isInteger(Number(val.toFixed(8))) ? String(Math.round(val)) : val.toFixed(6).replace(/\.?0+$/, '');

    // Simplified radical k * n√m for integers n >= 2
    let simStr = 'Exact Decimal Above';
    if (n === 1) {
      simStr = `Simplified: ${x} (1st Root)`;
    } else if (n >= 2 && Number.isInteger(x) && Math.abs(x) <= 1000000000) {
      if (x === 0) {
        simStr = 'Simplified Radical: 0';
      } else {
        const sign = x < 0 ? -1 : 1;
        let inside = Math.abs(x);
        let outside = 1;
        let d = 2;
        while (Math.pow(d, n) <= inside) {
          const pw = Math.pow(d, n);
          if (inside % pw === 0) {
            outside *= d;
            inside /= pw;
          } else {
            d++;
          }
        }
        const radSym = n === 2 ? '√' : (n === 3 ? '∛' : (n === 4 ? '⁴√' : `${n}√`));
        const outSigned = outside * sign;
        if (inside === 1) {
          simStr = `Exact Root: ${outSigned}`;
        } else if (outSigned === 1) {
          simStr = `Simplified Radical: ${radSym}${inside} (Irreducible)`;
        } else if (outSigned === -1) {
          simStr = `Simplified Radical: -${radSym}${inside}`;
        } else {
          simStr = `Simplified Radical: ${outSigned}${radSym}${inside}`;
        }
      }
    }

    setTxt('res-root-val', valClean);
    setTxt('res-root-simple', simStr);
    setTxt('res-root-square', x >= 0 ? Number(Math.sqrt(x).toFixed(4)).toString() : `${Number(Math.sqrt(-x).toFixed(4))}i`);
    setTxt('res-root-cube', Number(Math.cbrt(x).toFixed(4)).toString());
  },

  // ========================================================================
  // 16. LEAST COMMON MULTIPLE (LCM) CALCULATOR
  // ========================================================================
  calcLCM() {
    const inp = document.getElementById('lcm-input');
    const raw = inp ? inp.value : '12, 18, 30';
    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

    const tokens = raw.split(/[\s,;]+/).map(s => s.trim()).filter(Boolean);
    const nums = [];
    for (const tok of tokens) {
      if (/^\d+$/.test(tok)) {
        const val = BigInt(tok);
        if (val > 0n) nums.push(val);
      }
    }
    if (nums.length < 2) {
      setTxt('res-lcm-main', '—');
      setTxt('res-lcm-multiples', 'Enter at least 2 positive integers (e.g. 12, 18, 30)');
      setTxt('res-lcm-factors', '—');
      return;
    }

    let overallLcm = nums[0];
    for (let i = 1; i < nums.length; i++) {
      overallLcm = this.lcmBig(overallLcm, nums[i]);
    }

    const multiples = [1n, 2n, 3n, 4n, 5n].map(m => (overallLcm * m).toLocaleString('en-US')).join(', ');
    setTxt('res-lcm-main', overallLcm.toLocaleString('en-US'));
    setTxt('res-lcm-multiples', multiples);
    setTxt('res-lcm-factors', nums.map(n => n <= 1000000000000n ? `${n.toString()} = ${this.primeFactorString(Number(n))}` : `${n.toString()}`).join(' | '));
  },

  // ========================================================================
  // 17. GREATEST COMMON FACTOR (GCF / HCF / GCD) CALCULATOR
  // ========================================================================
  calcGCF() {
    const inp = document.getElementById('gcf-input');
    const raw = inp ? inp.value : '48, 72, 120';
    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

    const tokens = raw.split(/[\s,;]+/).map(s => s.trim()).filter(Boolean);
    const nums = [];
    for (const tok of tokens) {
      if (/^\d+$/.test(tok)) {
        const val = BigInt(tok);
        if (val > 0n) nums.push(val);
      }
    }
    if (nums.length < 2) {
      setTxt('res-gcf-main', '—');
      setTxt('res-gcf-divisors', 'Enter at least 2 positive integers (e.g. 48, 72, 120)');
      setTxt('res-gcf-factors', '—');
      return;
    }

    let overallGcf = nums[0];
    for (let i = 1; i < nums.length; i++) {
      overallGcf = this.gcdBig(overallGcf, nums[i]);
    }

    // Common divisors in O(sqrt(G)) without locking tab on huge numbers
    let divStr = '';
    if (overallGcf <= 1000000000000n) {
      const g = Number(overallGcf);
      const small = [];
      const large = [];
      for (let i = 1; i * i <= g; i++) {
        if (g % i === 0) {
          small.push(i);
          if (i !== g / i) large.push(g / i);
        }
      }
      const allDivs = small.concat(large.reverse());
      divStr = allDivs.length > 60 ? `${allDivs.slice(0, 60).join(', ')} … (${allDivs.length} total)` : allDivs.join(', ');
    } else {
      divStr = `Divisors of ${overallGcf.toLocaleString('en-US')}`;
    }

    setTxt('res-gcf-main', overallGcf.toLocaleString('en-US'));
    setTxt('res-gcf-divisors', divStr);
    setTxt('res-gcf-factors', nums.map(n => n <= 1000000000000n ? `${n.toString()} = ${this.primeFactorString(Number(n))}` : `${n.toString()}`).join(' | '));
  },

  // ========================================================================
  // 18. FACTOR CALCULATOR (All Divisors, Pairs, Prime Tree & Live Formulas)
  // ========================================================================
  _factorCopyCache: {
    all: '1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72',
    pairs: '(1 × 72), (2 × 36), (3 × 24), (4 × 18), (6 × 12), (8 × 9)',
    prime: '2³ × 3² (72 = 2 × 2 × 2 × 3 × 3)',
    tree: '72 = 2 × 36 | 36 = 2 × 18 | 18 = 2 × 9 | 9 = 3 × 3',
    cf: '1, 2, 3, 4, 6, 12'
  },
  _factorMode: 'single',
  _lastFactorTreeSteps: [
    { parent: 72, left: 2, right: 36, rightIsPrime: false },
    { parent: 36, left: 2, right: 18, rightIsPrime: false },
    { parent: 18, left: 2, right: 9, rightIsPrime: false },
    { parent: 9, left: 3, right: 3, rightIsPrime: true }
  ],
  _lastFactorN: 72,

  toSuperscript(num) {
    const map = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
    return String(num).replace(/\d/g, d => map[d] || d);
  },

  factorizePrimes(n) {
    const groups = [];
    const expanded = [];
    if (n <= 1) return { groups, expanded };
    let rem = n;
    let d = 2;
    while (d * d <= rem) {
      let count = 0;
      while (rem % d === 0) {
        count++;
        expanded.push(d);
        rem = Math.floor(rem / d);
      }
      if (count > 0) groups.push({ prime: d, exp: count });
      d = d === 2 ? 3 : d + 2;
    }
    if (rem > 1) {
      groups.push({ prime: rem, exp: 1 });
      expanded.push(rem);
    }
    return { groups, expanded };
  },

  buildSmallestPrimeTreeSteps(n) {
    const steps = [];
    let cur = n;
    while (cur > 1) {
      let smallest = cur;
      if (cur % 2 === 0) {
        smallest = 2;
      } else {
        for (let d = 3; d * d <= cur; d += 2) {
          if (cur % d === 0) {
            smallest = d;
            break;
          }
        }
      }
      if (smallest === cur) break;
      const right = Math.floor(cur / smallest);
      const rightIsPrime = this.factorizePrimes(right).expanded.length === 1;
      steps.push({ parent: cur, left: smallest, right, rightIsPrime });
      if (rightIsPrime) break;
      cur = right;
    }
    return steps;
  },

  renderFactorTreeSvg(n, isNegativeInput) {
    const wrap = document.getElementById('factor-tree-svg-wrap');
    const infoEl = document.getElementById('factor-tree-node-info');
    if (!wrap) return '';

    if (n === 1) {
      this._lastFactorTreeSteps = [];
      wrap.innerHTML = `<svg viewBox="0 0 320 110" width="320" height="110" role="img" aria-label="Factor tree for 1">
        <g class="factor-tree-node" style="cursor:pointer" data-tree-note="1 is neither prime nor composite">
          <circle cx="160" cy="55" r="24" fill="#F8FAFC" stroke="#64748B" stroke-width="2.2"/>
          <text x="160" y="60" text-anchor="middle" font-size="14" font-weight="800" fill="#0F172A">1</text>
        </g>
      </svg>`;
      if (infoEl) infoEl.textContent = '1 has only 1 positive divisor and no prime factors';
      return '1 (Unit)';
    }

    const steps = this.buildSmallestPrimeTreeSteps(n);
    this._lastFactorTreeSteps = steps;

    if (steps.length === 0) {
      const r = Math.max(22, Math.min(34, 15 + String(n).length * 4));
      wrap.innerHTML = `<svg viewBox="0 0 320 110" width="320" height="110" role="img" aria-label="Prime factor tree for prime number ${n}">
        <g class="factor-tree-node" style="cursor:pointer" data-tree-note="${n.toLocaleString()} is a prime leaf">
          <circle cx="160" cy="55" r="${r}" fill="#ECFDF5" stroke="#10B981" stroke-width="2.2"/>
          <text x="160" y="60" text-anchor="middle" font-size="${String(n).length >= 6 ? 11 : 13.5}" font-weight="800" fill="#065F46">${n}</text>
        </g>
      </svg>`;
      if (infoEl) infoEl.textContent = `${n.toLocaleString()} is prime (no further branching)`;
      return `${n} (Prime)`;
    }

    const stepX = steps.length > 6 ? 56 : 74;
    const stepY = 64;
    const padX = 96;
    const padY = 36;
    const svgW = Math.max(440, padX * 2 + steps.length * stepX);
    const svgH = Math.max(150, padY * 2 + steps.length * stepY);

    const edges = [];
    const nodes = [];
    const makeNode = (cx, cy, val, isPrime, note) => {
      const txt = String(val);
      const r = Math.max(20, Math.min(32, 14 + txt.length * 4));
      const fs = txt.length >= 6 ? 10.5 : (txt.length >= 4 ? 12 : 13);
      const fill = isPrime ? '#F2FBF7' : '#F6F9FD';
      const stroke = isPrime ? '#6EE7B7' : '#9BB5D6';
      const tfill = isPrime ? '#065F46' : '#0F172A';
      return `<g class="factor-tree-node" style="cursor:pointer" data-tree-note="${note}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2.1"/><text x="${cx}" y="${cy + 4.5}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="${tfill}">${txt}</text></g>`;
    };

    const startX = Math.max(padX + stepX, Math.round((svgW - steps.length * stepX) / 2) + 20);
    let curX = startX;
    let curY = padY;

    steps.forEach((st, idx) => {
      const lx = curX - stepX;
      const rx = curX + stepX;
      const ny = curY + stepY;

      edges.push(`<line x1="${curX}" y1="${curY}" x2="${lx}" y2="${ny}" stroke="#CBD8E8" stroke-width="2"/>`);
      edges.push(`<line x1="${curX}" y1="${curY}" x2="${rx}" y2="${ny}" stroke="#CBD8E8" stroke-width="2"/>`);

      if (idx === 0) {
        nodes.push(makeNode(curX, curY, st.parent, false, `${st.parent.toLocaleString()} = ${st.left} × ${st.right.toLocaleString()} (Composite Node)`));
      }
      nodes.push(makeNode(lx, ny, st.left, true, `${st.left.toLocaleString()} is a prime leaf`));

      if (st.rightIsPrime) {
        nodes.push(makeNode(rx, ny, st.right, true, `${st.right.toLocaleString()} is a prime leaf`));
      } else {
        const nextSt = steps[idx + 1];
        const note = nextSt
          ? `${st.right.toLocaleString()} = ${nextSt.left} × ${nextSt.right.toLocaleString()} (Composite Node)`
          : `${st.right.toLocaleString()} (Composite Node)`;
        nodes.push(makeNode(rx, ny, st.right, false, note));
      }

      curX = rx;
      curY = ny;
    });

    wrap.innerHTML = `<svg viewBox="0 0 ${svgW} ${svgH}" width="${svgW}" height="${svgH}" role="img" aria-label="Prime factor tree diagram for ${n}">${edges.join('')}${nodes.join('')}</svg>`;
    if (infoEl) {
      infoEl.textContent = isNegativeInput
        ? `Factor tree for |−${n.toLocaleString()}| = ${n.toLocaleString()}. Click any node to inspect.`
        : 'Click any node to inspect its split';
    }
    return steps.map(s => `${s.parent} = ${s.left} × ${s.right}`).join(' | ');
  },

  updateFactorFormulas(n, posFactors, groups, sumPos) {
    const trialSummary = document.getElementById('factor-trial-summary');
    const trialSteps = document.getElementById('factor-trial-steps');
    const tauPlug = document.getElementById('factor-tau-plug');

    const sqrtFloor = Math.floor(Math.sqrt(n));
    if (trialSummary) {
      trialSummary.innerHTML = `Testing divisors <strong>a</strong> from <code>1</code> up to <code>&lfloor;&radic;${n.toLocaleString()}&rfloor; = ${sqrtFloor.toLocaleString()}</code>:`;
    }

    const pairCount = Math.ceil(posFactors.length / 2);
    if (trialSteps) {
      const maxPills = 20;
      const pills = [];
      for (let i = 0; i < Math.min(pairCount, maxPills); i++) {
        const a = posFactors[i];
        const b = n / a;
        pills.push(`<span class="factor-trial-step-pill">${n} &divide; ${a} = ${b} &rarr; (${a}, ${b})</span>`);
      }
      if (pairCount > maxPills) {
        pills.push(`<span class="factor-trial-step-pill">+${pairCount - maxPills} more pairs</span>`);
      }
      trialSteps.innerHTML = pills.join('');
    }

    if (tauPlug) {
      if (n === 1) {
        tauPlug.innerHTML = '<strong>Live Divisor Count &amp; Sum:</strong> <code>1</code> has no prime factors, so <code>&tau;(1) = 1 factor</code> &bull; <code>&sigma;(1) = 1</code>.';
      } else {
        const primePowStr = groups.map(g => `${g.prime}${g.exp > 1 ? this.toSuperscript(g.exp) : '¹'}`).join(' &times; ');
        const terms = groups.map(g => `(${g.exp} + 1)`).join('');
        tauPlug.innerHTML = `<strong>Live Divisor Count &amp; Sum:</strong> <code>${n.toLocaleString()} = ${primePowStr}</code> &rArr; <code>&tau;(${n.toLocaleString()}) = ${terms} = ${posFactors.length} ${posFactors.length === 1 ? 'factor' : 'factors'}</code> &bull; <code>&sigma;(${n.toLocaleString()}) = ${sumPos.toLocaleString()}</code>.`;
      }
    }
  },

  setFactorPreset(val, btnEl) {
    const inp = document.getElementById('factor-n');
    if (inp) inp.value = String(val);
    document.querySelectorAll('.factor-sample-pill').forEach(p => {
      p.classList.toggle('active', p === btnEl || Number(p.dataset.sample) === Number(val));
    });
    this.calcFactor();
  },

  setFactorMode(mode) {
    this._factorMode = mode === 'common' ? 'common' : 'single';
    const isSingle = this._factorMode === 'single';
    const tabS = document.getElementById('factor-tab-single');
    const tabC = document.getElementById('factor-tab-common');
    const wsS = document.getElementById('factor-single-workspace');
    const wsC = document.getElementById('factor-common-workspace');
    if (tabS) {
      tabS.classList.toggle('active', isSingle);
      tabS.setAttribute('aria-selected', isSingle ? 'true' : 'false');
    }
    if (tabC) {
      tabC.classList.toggle('active', !isSingle);
      tabC.setAttribute('aria-selected', !isSingle ? 'true' : 'false');
    }
    if (wsS) wsS.style.display = isSingle ? 'block' : 'none';
    if (wsC) wsC.style.display = isSingle ? 'none' : 'block';
    if (isSingle) this.calcFactor();
    else this.calcCommonFactors();
  },

  setCommonFactorPreset(val, btnEl) {
    const inp = document.getElementById('factor-common-input');
    if (inp) inp.value = String(val);
    document.querySelectorAll('.factor-cf-pill').forEach(p => {
      p.classList.toggle('active', p === btnEl || p.dataset.cf === val);
    });
    this.calcCommonFactors();
  },

  clearCommonFactors() {
    const inp = document.getElementById('factor-common-input');
    if (inp) {
      inp.value = '';
      inp.focus();
    }
    document.querySelectorAll('.factor-cf-pill').forEach(p => p.classList.remove('active'));
    this.calcCommonFactors();
  },

  calcCommonFactors() {
    const inp = document.getElementById('factor-common-input');
    const msgEl = document.getElementById('factor-common-msg');
    const raw = (inp ? inp.value : '12, 18').trim();
    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

    document.querySelectorAll('.factor-cf-pill').forEach(p => {
      p.classList.toggle('active', raw !== '' && p.dataset.cf === raw);
    });

    const tokens = raw.split(/[\s,]+/).filter(Boolean);
    if (tokens.length < 2) {
      if (msgEl) {
        msgEl.textContent = 'Enter at least 2 positive integers separated by commas (e.g. 12, 18).';
        msgEl.classList.remove('is-error');
      }
      setTxt('res-cf-gcf', '—');
      setTxt('res-cf-lcm-pill', 'LCM: —');
      setTxt('res-cf-count', 'Enter 2 or more integers to find shared factors.');
      setTxt('res-cf-badge', '0 common');
      setTxt('res-cf-list', '—');
      const chips = document.getElementById('res-cf-chips');
      if (chips) chips.innerHTML = '';
      const bd = document.getElementById('res-cf-breakdown');
      if (bd) bd.innerHTML = '';
      this._factorCopyCache.cf = '';
      return;
    }

    const nums = [];
    for (const tk of tokens) {
      if (!/^\d+$/.test(tk) || Number(tk) <= 0 || Number(tk) > 1e7) {
        if (msgEl) {
          msgEl.textContent = 'Please enter positive whole integers between 1 and 10,000,000.';
          msgEl.classList.add('is-error');
        }
        return;
      }
      nums.push(Number(tk));
    }

    const uniqueNums = nums.slice(0, 6);
    if (msgEl) {
      msgEl.textContent = nums.length > 6
        ? 'Showing common factors for the first 6 integers.'
        : `Comparing ${uniqueNums.length} integers instantaneously.`;
      msgEl.classList.remove('is-error');
    }

    let curGcd = uniqueNums[0];
    let curLcm = uniqueNums[0];
    for (let i = 1; i < uniqueNums.length; i++) {
      curGcd = this.gcd(curGcd, uniqueNums[i]);
      curLcm = this.lcm(curLcm, uniqueNums[i]);
    }

    const commonFactors = [];
    for (let d = 1; d * d <= curGcd; d++) {
      if (curGcd % d === 0) {
        commonFactors.push(d);
        if (d * d !== curGcd) commonFactors.push(curGcd / d);
      }
    }
    commonFactors.sort((a, b) => a - b);

    setTxt('res-cf-gcf', curGcd.toLocaleString());
    setTxt('res-cf-lcm-pill', `LCM: ${curLcm <= 1e12 ? curLcm.toLocaleString() : curLcm.toExponential(3)}`);
    setTxt('res-cf-count', `${commonFactors.length} shared positive common ${commonFactors.length === 1 ? 'factor' : 'factors'} for ${uniqueNums.join(', ')}`);
    setTxt('res-cf-badge', `${commonFactors.length} common`);
    const cfText = commonFactors.join(', ');
    setTxt('res-cf-list', cfText);
    this._factorCopyCache.cf = cfText;

    const chipsEl = document.getElementById('res-cf-chips');
    if (chipsEl) {
      const cap = 60;
      const sliced = commonFactors.slice(0, cap);
      let html = sliced.map(f => {
        const isGcf = f === curGcd;
        return `<span class="factor-chip is-shared${isGcf ? ' is-gcf' : ''}">${f}${isGcf ? ' (GCF)' : ''}</span>`;
      }).join('');
      if (commonFactors.length > cap) {
        html += `<span class="factor-chip">+${commonFactors.length - cap} more</span>`;
      }
      chipsEl.innerHTML = html;
    }

    const bdEl = document.getElementById('res-cf-breakdown');
    if (bdEl) {
      const cfSet = new Set(commonFactors);
      bdEl.innerHTML = uniqueNums.map(val => {
        const facs = [];
        for (let i = 1; i * i <= val; i++) {
          if (val % i === 0) {
            facs.push(i);
            if (i * i !== val) facs.push(val / i);
          }
        }
        facs.sort((a, b) => a - b);
        const { groups } = this.factorizePrimes(val);
        const pStr = val === 1 ? '1 (Unit)' : groups.map(g => g.exp > 1 ? `${g.prime}${this.toSuperscript(g.exp)}` : `${g.prime}`).join(' × ');
        const facHtml = facs.slice(0, 36).map(f => cfSet.has(f) ? `<strong class="factor-cf-hit">${f}</strong>` : `${f}`).join(', ')
          + (facs.length > 36 ? `, … (${facs.length} total)` : '');
        return `<div class="factor-cf-row"><div class="factor-cf-num"><strong>${val.toLocaleString()}</strong> <span>(${pStr})</span></div><div class="factor-cf-vals">${facHtml}</div></div>`;
      }).join('');
    }
  },

  loadFactorFromTable(val) {
    this.setFactorMode('single');
    this.setFactorPreset(val, null);
    const panel = document.getElementById('sec-factor-calc');
    if (panel) {
      const headerEl = document.querySelector('.app-header');
      const hh = headerEl ? headerEl.offsetHeight : 64;
      const top = panel.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop) - hh - 12;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  },

  clearFactorCalc() {
    const inp = document.getElementById('factor-n');
    const errEl = document.getElementById('factor-error-msg');
    if (inp) {
      inp.value = '';
      inp.classList.remove('is-invalid');
      inp.focus();
    }
    if (errEl) {
      errEl.textContent = 'Cleared. Enter a non-zero integer up to ±10,000,000.';
      errEl.classList.remove('is-error');
    }
    this.setFactorEmptyState('Enter a whole integer above to calculate factors.');
  },

  setFactorEmptyState(msg) {
    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    this._factorCopyCache = { all: '', pairs: '', prime: '', tree: '' };
    this._lastFactorTreeSteps = [];
    setTxt('res-factor-type', '—');
    const pill = document.getElementById('res-factor-class-pill');
    if (pill) {
      pill.textContent = 'Awaiting valid integer';
      pill.className = 'factor-sub-pill';
    }
    setTxt('lbl-factor-main', 'Factors');
    setTxt('factor-lbl-pairs', 'Factor Pairs');
    setTxt('res-factor-count', '—');
    setTxt('res-factor-count-badge', '0 factors');
    setTxt('res-factor-main', msg);
    const chipsEl = document.getElementById('res-factor-chips');
    if (chipsEl) chipsEl.innerHTML = '';
    const pairsEl = document.getElementById('res-factor-pairs');
    if (pairsEl) pairsEl.innerHTML = '<span class="factor-pair-pill">—</span>';
    setTxt('res-factor-prime-list', 'Prime factors: —');
    setTxt('res-factor-prime', '—');
    setTxt('res-factor-prime-expanded', '—');
    setTxt('res-factor-sum', '—');
    setTxt('prop-factor-prime', '—');
    setTxt('prop-factor-square', '—');
    setTxt('prop-factor-proper-sum', '—');
    setTxt('prop-factor-aliquot', '—');
    setTxt('factor-tree-node-info', 'Enter a non-zero integer to inspect tree nodes');
    const treeWrap = document.getElementById('factor-tree-svg-wrap');
    if (treeWrap) treeWrap.innerHTML = '<div style="padding:1.2rem; color:#64748b; font-size:0.86rem; font-weight:600;">Enter a valid non-zero integer to generate the Prime Factor Tree diagram.</div>';
    setTxt('factor-trial-summary', 'Enter a valid non-zero integer to view trial-division steps.');
    const trialSteps = document.getElementById('factor-trial-steps');
    if (trialSteps) trialSteps.innerHTML = '<span class="factor-trial-step-pill">—</span>';
    setTxt('factor-tau-plug', 'Awaiting valid integer.');
  },

  copyFactorBlock(key, btnEl) {
    const text = this._factorCopyCache[key] || '';
    if (!text) {
      if (typeof window.showToast === 'function') {
        window.showToast('Nothing to copy yet. Enter an integer first.', 'ℹ️');
      }
      return;
    }
    const finish = () => {
      if (btnEl) {
        const span = btnEl.querySelector('span');
        const orig = span ? span.textContent : '';
        btnEl.classList.add('copied');
        if (span) span.textContent = 'Copied!';
        setTimeout(() => {
          btnEl.classList.remove('copied');
          if (span && orig) span.textContent = orig;
        }, 1600);
      }
      if (typeof window.showToast === 'function') {
        window.showToast('Copied to clipboard!', '📋');
      }
    };
    const fallbackCopy = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      document.body.removeChild(ta);
      finish();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(finish).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  },

  calcFactor() {
    const inp = document.getElementById('factor-n');
    const errEl = document.getElementById('factor-error-msg');
    const negToggle = document.getElementById('factor-include-neg');
    const raw = (inp ? inp.value : '12').trim();
    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

    document.querySelectorAll('.factor-sample-pill').forEach(p => {
      p.classList.toggle('active', raw !== '' && p.dataset.sample === raw);
    });

    if (!raw) {
      if (inp) inp.classList.remove('is-invalid');
      if (errEl) {
        errEl.textContent = 'Enter any non-zero whole integer up to ±10,000,000.';
        errEl.classList.remove('is-error');
      }
      this.setFactorEmptyState('Enter a whole integer above to view all factors.');
      return;
    }

    if (!/^-?\d+$/.test(raw)) {
      if (inp) inp.classList.add('is-invalid');
      if (errEl) {
        errEl.textContent = 'Please enter a valid whole integer without decimals or letters.';
        errEl.classList.add('is-error');
      }
      this.setFactorEmptyState('Invalid input: decimals and non-numeric strings are not allowed.');
      return;
    }

    const parsed = Number(raw);
    const isNegativeInput = parsed < 0;
    const includeNeg = isNegativeInput || Boolean(negToggle && negToggle.checked);
    const n = Math.abs(parsed);

    if (n === 0) {
      if (inp) inp.classList.add('is-invalid');
      if (errEl) {
        errEl.textContent = '0 has infinitely many factors (0 × k = 0 for any integer k). Please enter a non-zero integer.';
        errEl.classList.add('is-error');
      }
      this.setFactorEmptyState('0 has infinite divisors.');
      return;
    }

    if (!Number.isSafeInteger(n) || n > 1e7) {
      if (inp) inp.classList.add('is-invalid');
      if (errEl) {
        errEl.textContent = 'Number too large. Please enter an integer between -10,000,000 and 10,000,000.';
        errEl.classList.add('is-error');
      }
      this.setFactorEmptyState('Maximum supported magnitude is 10,000,000.');
      return;
    }

    this._lastFactorN = parsed;
    if (inp) inp.classList.remove('is-invalid');
    if (errEl) {
      errEl.textContent = isNegativeInput
        ? `Factorizing negative integer ${parsed.toLocaleString()} (signed factor pairs shown).`
        : (includeNeg
          ? `Showing both positive and negative factors (±) for ${n.toLocaleString()}.`
          : 'Enter a non-zero integer up to ±10,000,000.');
      errEl.classList.remove('is-error');
    }

    const posFactors = [];
    for (let i = 1; i * i <= n; i++) {
      if (n % i === 0) {
        posFactors.push(i);
        if (i * i !== n) posFactors.push(n / i);
      }
    }
    posFactors.sort((a, b) => a - b);

    const isPrime = n > 1 && posFactors.length === 2;
    const isUnit = n === 1;
    const sqrtInt = Math.floor(Math.sqrt(n));
    const isPerfectSquare = sqrtInt * sqrtInt === n;
    const sumPos = posFactors.reduce((a, b) => a + b, 0);
    const properSum = sumPos - n;
    const { groups, expanded } = this.factorizePrimes(n);

    // Left Panel: Number Properties
    let aliquotType = 'Deficient';
    if (isUnit) aliquotType = 'Unit';
    else if (properSum === n) aliquotType = 'Perfect';
    else if (properSum > n) aliquotType = 'Abundant';

    setTxt('prop-factor-prime', isUnit ? 'Neither' : (isPrime ? 'Prime' : 'Composite'));
    setTxt('prop-factor-square', isPerfectSquare ? `Yes (${sqrtInt.toLocaleString()} × ${sqrtInt.toLocaleString()})` : 'No');
    setTxt('prop-factor-proper-sum', properSum.toLocaleString());
    setTxt('prop-factor-aliquot', aliquotType);

    // Right Panel: Primary Classification Card (Clean badge, no nested parentheses)
    const pillEl = document.getElementById('res-factor-class-pill');
    if (isUnit) {
      setTxt('res-factor-type', 'Neither Prime nor Composite');
      if (pillEl) {
        pillEl.textContent = 'Unit';
        pillEl.className = 'factor-sub-pill is-unit';
      }
    } else if (isPrime) {
      setTxt('res-factor-type', 'Prime Number');
      if (pillEl) {
        pillEl.textContent = 'Prime';
        pillEl.className = 'factor-sub-pill is-prime';
      }
    } else {
      setTxt('res-factor-type', 'Composite Number');
      if (pillEl) {
        pillEl.className = 'factor-sub-pill';
        pillEl.textContent = `${aliquotType} Number`;
      }
    }

    // All Divisors block
    const allFactorsList = includeNeg
      ? [...posFactors.slice().reverse().map(f => -f), ...posFactors]
      : posFactors;
    const allFactorsText = allFactorsList.join(', ');
    const nLabel = isNegativeInput ? `-${n.toLocaleString()}` : n.toLocaleString();
    const setHtml = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };

    setTxt('lbl-factor-main', includeNeg ? `Factors of ${nLabel} (±)` : `Factors of ${nLabel}`);
    setTxt('factor-lbl-pairs', `Factor Pairs of ${nLabel}`);
    setHtml('factor-desc-factors', `What are factors? Whole numbers that divide <strong>${nLabel}</strong> evenly with zero remainder:`);
    setHtml('factor-desc-pairs', `What are factor pairs? Two whole numbers that multiply together to equal <strong>${nLabel}</strong>:`);
    setHtml('factor-desc-prime', `What are prime factors? Prime numbers that multiply together to make <strong>${nLabel}</strong>:`);
    setHtml('factor-desc-sum', `Total when all positive factors of <strong>${nLabel}</strong> are added together:`);

    setTxt('res-factor-main', allFactorsText);
    setTxt('res-factor-count-badge', `${allFactorsList.length} ${allFactorsList.length === 1 ? 'factor' : 'factors'}`);
    setTxt(
      'res-factor-count',
      includeNeg
        ? `${allFactorsList.length} total (${posFactors.length} + ${posFactors.length} negative)`
        : `${posFactors.length} positive ${posFactors.length === 1 ? 'divisor' : 'divisors'}`
    );

    // Factor Multiplication Pairs block
    const pairItems = [];
    for (let i = 0; i < Math.ceil(posFactors.length / 2); i++) {
      const a = posFactors[i];
      const b = n / a;
      if (isNegativeInput) {
        pairItems.push(`(-${a} × ${b})`);
        if (a !== b) pairItems.push(`(${a} × -${b})`);
        else pairItems.push(`(${a} × -${b})`);
      } else {
        pairItems.push(`(${a} × ${b})`);
        if (includeNeg) {
          pairItems.push(`(-${a} × -${b})`);
        }
      }
    }
    const pairsContainer = document.getElementById('res-factor-pairs');
    if (pairsContainer) {
      pairsContainer.innerHTML = pairItems.map(p => `<span class="factor-pair-pill">${p}</span>`).join('');
    }

    // Prime Factorization block
    let expandedStr = '';
    let expStr = '';
    if (isUnit) {
      expandedStr = isNegativeInput ? '-1 = -1 (no prime factors)' : '1 = 1 (no prime factors)';
      expStr = isNegativeInput ? '-1 (Unit)' : '1 (Unit)';
    } else {
      expandedStr = isNegativeInput
        ? `-${n} = -1 × ${expanded.join(' × ')}`
        : `${n} = ${expanded.join(' × ')}`;
      const expCore = groups.map(g => g.exp > 1 ? `${g.prime}${this.toSuperscript(g.exp)}` : `${g.prime}`).join(' × ');
      expStr = isNegativeInput ? `-1 × ${expCore}` : expCore;
    }
    const primeListStr = isUnit ? 'None (1 is not prime)' : groups.map(g => g.prime).join(', ');
    setHtml('res-factor-prime-list', `Prime factors: <strong>${primeListStr}</strong>`);
    setTxt('res-factor-prime', expStr);
    setTxt('res-factor-prime-expanded', expandedStr);
    setTxt('res-factor-sum', sumPos.toLocaleString());

    // Visual Prime Factor Tree SVG
    const treeText = this.renderFactorTreeSvg(n, isNegativeInput);

    // Live Formulas & Step-by-Step Working
    this.updateFactorFormulas(n, posFactors, groups, sumPos);

    // Visual Divisibility Quick-Check Pills
    const divWrap = document.getElementById('factor-div-checks');
    if (divWrap) {
      divWrap.innerHTML = [2, 3, 4, 5, 6, 9, 10].map(d => {
        const ok = n % d === 0;
        return `<span class="factor-div-pill ${ok ? 'is-yes' : 'is-no'}" title="${n} ${ok ? 'is evenly divisible' : 'is not divisible'} by ${d}">${ok ? '&#10003;' : '&times;'} &divide;${d}</span>`;
      }).join('');
    }

    // Visual Factor Chips (Prime factors highlighted)
    const chipsWrap = document.getElementById('res-factor-chips');
    if (chipsWrap) {
      const primeSet = new Set(groups.map(g => g.prime));
      const cap = 90;
      const shown = allFactorsList.slice(0, cap);
      let chipsHtml = shown.map(f => {
        const isP = f > 1 && primeSet.has(f);
        return `<span class="factor-chip${isP ? ' is-prime' : ''}" title="${isP ? `${f} is a prime factor` : `${f} divides ${n}`}">${f}</span>`;
      }).join('');
      if (allFactorsList.length > cap) {
        chipsHtml += `<span class="factor-chip">+${allFactorsList.length - cap} more</span>`;
      }
      chipsWrap.innerHTML = chipsHtml;
    }

    this._factorCopyCache = {
      ...this._factorCopyCache,
      all: allFactorsText,
      pairs: pairItems.join(', '),
      prime: `${expStr} (${expandedStr})`,
      tree: treeText
    };
  },

  // ========================================================================
  // 19. ROUNDING CALCULATOR (Place Values & Banker's Even Rounding)
  

  // ========================================================================
  // 20. SCIENTIFIC NOTATION CALCULATOR
  // ========================================================================
  calcSciNotation() {
    const el = document.getElementById('scin-val');
    const raw = (el ? el.value : '1234500').replace(/,/g, '').trim();
    const setTxt = (id, txt) => { const el2 = document.getElementById(id); if (el2) el2.textContent = txt; };

    const num = Number(raw);
    if (!raw || isNaN(num) || !isFinite(num)) {
      setTxt('res-scin-main', raw === '' ? '—' : 'Invalid Number');
      setTxt('res-scin-e', '—');
      setTxt('res-scin-eng', '—');
      setTxt('res-scin-standard', '—');
      return;
    }

    const expStr = num.toExponential();
    const parts = expStr.split('e');
    const coeffNum = Number(Number(parts[0]).toPrecision(10));
    const coeff = String(Object.is(coeffNum, -0) ? 0 : coeffNum);
    const exp = parseInt(parts[1], 10);

    // Engineering notation (exponent multiple of 3)
    const engExp = num === 0 ? 0 : Math.floor(exp / 3) * 3;
    const engRaw = num === 0 ? 0 : num / Math.pow(10, engExp);
    const engCoeff = Number(engRaw.toPrecision(10));

    setTxt('res-scin-main', `${coeff} × 10^${exp}`);
    setTxt('res-scin-e', `${coeff}e${exp >= 0 ? '+' : ''}${exp}`);
    setTxt('res-scin-eng', `${engCoeff} × 10^${engExp}`);
    setTxt('res-scin-standard', num.toLocaleString('en-US', { maximumFractionDigits: 12 }));
  },

  // ========================================================================
  // 21. BIG NUMBER CALCULATOR (Arbitrary Precision BigInt Engine)
  

    // Setup listeners

// ------------------------------------------------------------------------
  // 9 ADVANCED GEOMETRY & TRIGONOMETRY SOLVERS
  // ------------------------------------------------------------------------

  // Helper for simplifying radicals: sqrt(n) = k * sqrt(m)
  simplifyRadical(num) {
    if (num <= 0) return { k: 0, m: 0, str: '0' };
    const rounded = Math.round(num * 1e4) / 1e4;
    if (Number.isInteger(rounded)) {
      const n = Math.round(rounded);
      let k = 1;
      let temp = n;
      for (let i = 2; i * i <= temp; i++) {
        while (temp % (i * i) === 0) {
          k *= i;
          temp = Math.floor(temp / (i * i));
        }
      }
      const m = temp;
      if (m === 1) return { k, m: 1, str: `${k}` };
      if (k === 1) return { k: 1, m, str: `√${m}` };
      return { k, m, str: `${k}√${m}` };
    }
    return { k: 1, m: num, str: Math.sqrt(num).toFixed(4) };
  },

  

  // 22. Volume Calculator
  updateVolumeFields() {
    const shape = document.getElementById('vol-shape')?.value || 'sphere';
    const l1 = document.getElementById('vol-label-1');
    const l2 = document.getElementById('vol-label-2');
    const l3 = document.getElementById('vol-label-3');
    const w2 = document.getElementById('vol-wrap-2');
    const w3 = document.getElementById('vol-wrap-3');

    if (shape === 'sphere') {
      if (l1) l1.textContent = 'Radius (r):';
      if (w2) w2.style.display = 'none';
      if (w3) w3.style.display = 'none';
    } else if (shape === 'cylinder' || shape === 'cone' || shape === 'capsule') {
      if (l1) l1.textContent = 'Radius (r):';
      if (l2) l2.textContent = 'Height (h):';
      if (w2) w2.style.display = 'block';
      if (w3) w3.style.display = 'none';
    } else if (shape === 'cube') {
      if (l1) l1.textContent = 'Side Length (s):';
      if (w2) w2.style.display = 'none';
      if (w3) w3.style.display = 'none';
    } else if (shape === 'cuboid') {
      if (l1) l1.textContent = 'Length (l):';
      if (l2) l2.textContent = 'Width (w):';
      if (l3) l3.textContent = 'Height (h):';
      if (w2) w2.style.display = 'block';
      if (w3) w3.style.display = 'block';
    } else if (shape === 'pyramid') {
      if (l1) l1.textContent = 'Base Side (s):';
      if (l2) l2.textContent = 'Height (h):';
      if (w2) w2.style.display = 'block';
      if (w3) w3.style.display = 'none';
    } else if (shape === 'ellipsoid') {
      if (l1) l1.textContent = 'Semi-axis a:';
      if (l2) l2.textContent = 'Semi-axis b:';
      if (l3) l3.textContent = 'Semi-axis c:';
      if (w2) w2.style.display = 'block';
      if (w3) w3.style.display = 'block';
    }
    this.calcVolume();
  },

  calcVolume() {
    const shape = document.getElementById('vol-shape')?.value || 'sphere';
    const p1 = parseFloat(document.getElementById('vol-p1')?.value) || 0;
    const p2 = parseFloat(document.getElementById('vol-p2')?.value) || 0;
    const p3 = parseFloat(document.getElementById('vol-p3')?.value) || 0;

    const banner = document.getElementById('vol-formula-banner');
    const stepBox = document.getElementById('vol-step-box');
    const elVol = document.getElementById('res-vol-value');
    const elLiters = document.getElementById('res-vol-liters');
    const elGallons = document.getElementById('res-vol-gallons');
    const elCm3 = document.getElementById('res-vol-cm3');
    const elFt3 = document.getElementById('res-vol-ft3');

    const clearOutputs = (msg) => {
      if (banner) {
        banner.className = 'equation-preview-box error';
        banner.textContent = msg;
      }
      if (elVol) elVol.textContent = '—';
      if (elLiters) elLiters.textContent = '—';
      if (elGallons) elGallons.textContent = '—';
      if (elCm3) elCm3.textContent = '—';
      if (elFt3) elFt3.textContent = '—';
      if (stepBox) stepBox.textContent = msg;
    };

    if (p1 <= 0) {
      clearOutputs('⚠️ Please enter positive dimensions (> 0).');
      return;
    }

    let v = 0;
    let formula = '';

    if (shape === 'sphere') {
      v = (4 / 3) * Math.PI * Math.pow(p1, 3);
      formula = `V = ⁴⁄₃ π r³ = ⁴⁄₃ × π × ${p1}³ = <strong>${v.toFixed(4)}</strong>`;
    } else if (shape === 'cylinder') {
      if (p2 <= 0) { clearOutputs('⚠️ Height (h) must be greater than zero.'); return; }
      v = Math.PI * Math.pow(p1, 2) * p2;
      formula = `V = π r² h = π × ${p1}² × ${p2} = <strong>${v.toFixed(4)}</strong>`;
    } else if (shape === 'cone') {
      if (p2 <= 0) { clearOutputs('⚠️ Height (h) must be greater than zero.'); return; }
      v = (1 / 3) * Math.PI * Math.pow(p1, 2) * p2;
      formula = `V = ⅓ π r² h = ⅓ × π × ${p1}² × ${p2} = <strong>${v.toFixed(4)}</strong>`;
    } else if (shape === 'cube') {
      v = Math.pow(p1, 3);
      formula = `V = s³ = ${p1}³ = <strong>${v.toFixed(4)}</strong>`;
    } else if (shape === 'cuboid') {
      if (p2 <= 0 || p3 <= 0) { clearOutputs('⚠️ Width and height must be greater than zero.'); return; }
      v = p1 * p2 * p3;
      formula = `V = l × w × h = ${p1} × ${p2} × ${p3} = <strong>${v.toFixed(4)}</strong>`;
    } else if (shape === 'pyramid') {
      if (p2 <= 0) { clearOutputs('⚠️ Height (h) must be greater than zero.'); return; }
      v = (1 / 3) * Math.pow(p1, 2) * p2;
      formula = `V = ⅓ s² h = ⅓ × ${p1}² × ${p2} = <strong>${v.toFixed(4)}</strong>`;
    } else if (shape === 'ellipsoid') {
      if (p2 <= 0 || p3 <= 0) { clearOutputs('⚠️ Semi-axes b and c must be greater than zero.'); return; }
      v = (4 / 3) * Math.PI * p1 * p2 * p3;
      formula = `V = ⁴⁄₃ π a b c = ⁴⁄₃ × π × ${p1} × ${p2} × ${p3} = <strong>${v.toFixed(4)}</strong>`;
    } else if (shape === 'capsule') {
      if (p2 <= 0) { clearOutputs('⚠️ Height (h) must be greater than zero.'); return; }
      v = Math.PI * Math.pow(p1, 2) * p2 + (4 / 3) * Math.PI * Math.pow(p1, 3);
      formula = `V = πr²h + ⁴⁄₃πr³ = <strong>${v.toFixed(4)}</strong>`;
    }

    if (banner) {
      banner.className = 'equation-preview-box';
      banner.innerHTML = formula;
    }
    if (elVol) elVol.textContent = v.toLocaleString(undefined, { maximumFractionDigits: 4 });
    if (elLiters) elLiters.textContent = (v * 1000).toLocaleString(undefined, { maximumFractionDigits: 2 }) + ' L';
    if (elGallons) elGallons.textContent = (v * 264.172).toLocaleString(undefined, { maximumFractionDigits: 2 }) + ' gal';
    if (elCm3) elCm3.textContent = (v * 1e6).toLocaleString(undefined, { maximumFractionDigits: 0 }) + ' cm³';
    if (elFt3) elFt3.textContent = (v * 35.3147).toLocaleString(undefined, { maximumFractionDigits: 2 }) + ' ft³';
    if (stepBox) {
      stepBox.innerHTML = `Computed 3D volume: <strong>${v.toFixed(4)} cubic units</strong>. Equivalent to <strong>${(v * 1000).toLocaleString(undefined, { maximumFractionDigits: 2 })} Liters</strong> or <strong>${(v * 264.172).toLocaleString(undefined, { maximumFractionDigits: 2 })} US Gallons</strong>.`;
    }
  },

  // 23. Slope Calculator (Dual Mode, Interactive SVG Coordinate Plane & Step-by-Step)
  _slopeMode: 'two-points',
  _slope2InputType: 'slope',
  _slopeCopyCache: {
    m: '2 (2/1)',
    eq: 'y = 2x',
    std: '2x - y = 0',
    angle: '63.43°',
    grade: '200.00%',
    perp: '-0.5 (-1/2)',
    dist: 'd = 6.7082 | M(2.5, 5)',
    p2fwd: '',
    p2bwd: '',
    steps: ''
  },

  fmtSlopeNum(val, maxDec = 4) {
    if (!isFinite(val)) return '—';
    const clean = Math.abs(val) < 1e-10 ? 0 : val;
    const rounded = Number(clean.toFixed(maxDec));
    if (Math.abs(rounded) < 1e-10) return '0';
    return String(rounded);
  },

  gcdFloat(a, b) {
    let x = Math.abs(Math.round(a));
    let y = Math.abs(Math.round(b));
    while (y) {
      const t = y;
      y = x % y;
      x = t;
    }
    return x || 1;
  },

  toSimplifiedSlopeFraction(dy, dx) {
    if (!isFinite(dy) || !isFinite(dx) || Math.abs(dx) < 1e-12) return null;
    const ratio = dy / dx;
    const scale = 10000;
    const num = Math.round(dy * scale);
    const den = Math.round(dx * scale);
    if (den === 0) return null;
    const g = this.gcdFloat(num, den);
    let sn = Math.round(num / g);
    let sd = Math.round(den / g);
    if (sd < 0) {
      sn = -sn;
      sd = -sd;
    }
    if (sd > 10000 || Math.abs(sn / sd - ratio) > 1e-6) return null;
    return sd === 1 ? `${sn}/1` : `${sn}/${sd}`;
  },

  formatSlopeInterceptEq(m, b) {
    const cleanM = Math.abs(m) < 1e-10 ? 0 : m;
    const cleanB = Math.abs(b) < 1e-10 ? 0 : b;
    let mPart = '';
    if (Math.abs(cleanM - 1) < 1e-9) mPart = 'x';
    else if (Math.abs(cleanM + 1) < 1e-9) mPart = '-x';
    else mPart = `${this.fmtSlopeNum(cleanM, 4)}x`;

    if (Math.abs(cleanB) < 1e-7) return `y = ${mPart}`;
    const bSign = cleanB > 0 ? '+' : '-';
    return `y = ${mPart} ${bSign} ${this.fmtSlopeNum(Math.abs(cleanB), 4)}`;
  },

  formatStandardLineEq(x1, y1, dx, dy) {
    const scale = 1000;
    let A = Math.round(dy * scale);
    let B = Math.round(-dx * scale);
    let C = Math.round((dy * x1 - dx * y1) * scale);
    const errA = Math.abs(A / scale - dy);
    const errB = Math.abs(B / scale + dx);

    if (errA < 1e-6 && errB < 1e-6 && (A !== 0 || B !== 0)) {
      const g = this.gcdFloat(this.gcdFloat(A, B), C);
      A = Math.round(A / g);
      B = Math.round(B / g);
      C = Math.round(C / g);
    } else {
      A = Number(dy.toFixed(3));
      B = Number((-dx).toFixed(3));
      C = Number((dy * x1 - dx * y1).toFixed(3));
    }

    if (A < 0 || (Math.abs(A) < 1e-10 && B < 0)) {
      A = -A;
      B = -B;
      C = -C;
    }
    if (Math.abs(C) < 1e-10) C = 0;

    const fmtCoef = (c, v) => {
      if (Math.abs(c - 1) < 1e-9) return v;
      if (Math.abs(c + 1) < 1e-9) return `-${v}`;
      return `${this.fmtSlopeNum(c, 3)}${v}`;
    };

    if (Math.abs(A) < 1e-10) {
      return `${fmtCoef(B, 'y')} = ${this.fmtSlopeNum(C, 3)}`;
    }
    if (Math.abs(B) < 1e-10) {
      return `${fmtCoef(A, 'x')} = ${this.fmtSlopeNum(C, 3)}`;
    }
    const bAbs = Math.abs(B);
    const bTerm = Math.abs(bAbs - 1) < 1e-9 ? 'y' : `${this.fmtSlopeNum(bAbs, 3)}y`;
    const bSign = B >= 0 ? '+' : '-';
    return `${fmtCoef(A, 'x')} ${bSign} ${bTerm} = ${this.fmtSlopeNum(C, 3)}`;
  },

  setSlopeMode(mode) {
    this._slopeMode = mode === 'point-dist' ? 'point-dist' : 'two-points';
    const isTwo = this._slopeMode === 'two-points';

    const tab1 = document.getElementById('slope-tab-two-points');
    const tab2 = document.getElementById('slope-tab-point-dist');
    const panel1 = document.getElementById('slope-mode-two-points');
    const panel2 = document.getElementById('slope-mode-point-dist');
    const p2Card = document.getElementById('slope-point2-card');
    const caption = document.getElementById('slope-input-mode-caption');

    if (tab1) {
      tab1.classList.toggle('active', isTwo);
      tab1.setAttribute('aria-selected', isTwo ? 'true' : 'false');
    }
    if (tab2) {
      tab2.classList.toggle('active', !isTwo);
      tab2.setAttribute('aria-selected', !isTwo ? 'true' : 'false');
    }
    if (panel1) panel1.style.display = isTwo ? 'flex' : 'none';
    if (panel2) panel2.style.display = isTwo ? 'none' : 'flex';
    if (p2Card) p2Card.style.display = isTwo ? 'none' : 'block';
    if (caption) {
      caption.textContent = isTwo
        ? 'Enter two coordinate pairs'
        : 'Enter Point 1, distance & slope/angle';
    }
    this.calcSlope();
  },

  setSlope2InputType(type) {
    this._slope2InputType = type === 'angle' ? 'angle' : 'slope';
    const isAngle = this._slope2InputType === 'angle';
    const btnM = document.getElementById('slope2-type-m');
    const btnA = document.getElementById('slope2-type-angle');
    const wrapM = document.getElementById('slope2-m-wrap');
    const wrapA = document.getElementById('slope2-angle-wrap');
    const hint = document.getElementById('slope2-formula-hint');

    if (btnM) btnM.classList.toggle('active', !isAngle);
    if (btnA) btnA.classList.toggle('active', isAngle);
    if (wrapM) wrapM.style.display = isAngle ? 'none' : 'block';
    if (wrapA) wrapA.style.display = isAngle ? 'block' : 'none';
    if (hint) {
      hint.innerHTML = isAngle
        ? 'Uses <code>&Delta;x = d &middot; cos(&theta;)</code> and <code>&Delta;y = d &middot; sin(&theta;)</code>'
        : 'Uses <code>&Delta;x = d / &radic;(1 + m&sup2;)</code> and <code>&Delta;y = m &middot; &Delta;x</code>';
    }
    this.calcSlope();
  },

  setSlopeExample(key, btnEl) {
    const presets = {
      standard: { x1: 1, y1: 2, x2: 4, y2: 8 },
      ramp: { x1: 0, y1: 0, x2: 12, y2: 1 },
      negative: { x1: -2, y1: 5, x2: 4, y2: -1 },
      vertical: { x1: 3, y1: 1, x2: 3, y2: 7 }
    };
    const p = presets[key] || presets.standard;
    const setVal = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.value = String(v);
    };
    setVal('slope-x1', p.x1);
    setVal('slope-y1', p.y1);
    setVal('slope-x2', p.x2);
    setVal('slope-y2', p.y2);

    document.querySelectorAll('.slope-example-pill').forEach(pill => {
      pill.classList.toggle('active', pill === btnEl || pill.dataset.example === key);
    });

    if (this._slopeMode !== 'two-points') {
      this.setSlopeMode('two-points');
    } else {
      this.calcSlope();
    }
  },

  resetSlopeCalc() {
    if (this._slopeMode === 'two-points') {
      this.setSlopeExample('standard', null);
    } else {
      const setVal = (id, v) => {
        const el = document.getElementById(id);
        if (el) el.value = String(v);
      };
      setVal('slope2-x1', 1);
      setVal('slope2-y1', 2);
      setVal('slope2-d', 5);
      setVal('slope2-m', 2);
      setVal('slope2-theta', 63.4349);
      this.calcSlope();
    }
  },

  clearSlopeCalc() {
    const ids = this._slopeMode === 'two-points'
      ? ['slope-x1', 'slope-y1', 'slope-x2', 'slope-y2']
      : ['slope2-x1', 'slope2-y1', 'slope2-d', 'slope2-m', 'slope2-theta'];
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    document.querySelectorAll('.slope-example-pill').forEach(p => p.classList.remove('active'));
    const first = document.getElementById(ids[0]);
    if (first) first.focus();
    this.calcSlope();
  },

  copySlopeField(key, btnEl) {
    const text = this._slopeCopyCache[key] || '';
    if (!text) {
      if (typeof window.showToast === 'function') {
        window.showToast('Enter valid inputs first to copy results.', 'ℹ️');
      }
      return;
    }
    const finish = () => {
      if (btnEl) {
        const span = btnEl.querySelector('span');
        const orig = span ? span.textContent : '';
        btnEl.classList.add('is-copied');
        if (span) span.textContent = 'Copied!';
        setTimeout(() => {
          btnEl.classList.remove('is-copied');
          if (span) span.textContent = orig || 'Copy';
        }, 1400);
      }
      if (typeof window.showToast === 'function') {
        window.showToast(`Copied: ${text}`, '📋');
      }
    };
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(finish).catch(() => finish());
    } else {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (_) {}
      finish();
    }
  },

  setSlopeEmptyState(msg, isError = false) {
    const setTxt = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };
    const banner = document.getElementById('slope-banner');
    if (banner) {
      banner.className = isError ? 'equation-preview-box error' : 'equation-preview-box';
      banner.textContent = msg;
    }
    ['res-slope-m', 'res-slope-eq', 'res-slope-standard', 'res-slope-angle', 'res-slope-grade', 'res-slope-perp', 'res-slope-dist', 'res-slope-dy', 'res-slope-dx', 'res-slope-dir', 'res-slope2-fwd', 'res-slope2-bwd', 'res-slope2-delta'].forEach(id => setTxt(id, '—'));
    setTxt('res-slope-type-note', msg);
    const stepBox = document.getElementById('slope-step-box');
    if (stepBox) stepBox.innerHTML = `<div class="slope-step-empty">${msg}</div>`;
    this._slopeCopyCache = { m: '', eq: '', std: '', angle: '', grade: '', perp: '', dist: '', p2fwd: '', p2bwd: '', steps: '' };
    this.renderSlopeGraphSvg(null);
  },

  renderSlopeGraphSvg(state) {
    const wrap = document.getElementById('slope-graph-wrap');
    const tooltip = document.getElementById('slope-graph-tooltip');
    const readout = document.getElementById('slope-graph-readout');
    if (!wrap) return;
    if (tooltip) {
      tooltip.classList.remove('is-visible');
      tooltip.setAttribute('aria-hidden', 'true');
    }

    const svgW = 560;
    const svgH = 360;
    const pad = { top: 26, right: 26, bottom: 34, left: 42 };
    const plotW = svgW - pad.left - pad.right;
    const plotH = svgH - pad.top - pad.bottom;

    const niceStep = (span, target = 6) => {
      if (!isFinite(span) || span <= 0) return 1;
      const rough = span / target;
      const pow10 = Math.pow(10, Math.floor(Math.log10(rough)));
      const frac = rough / pow10;
      let nice = 1;
      if (frac <= 1.5) nice = 1;
      else if (frac <= 3) nice = 2;
      else if (frac <= 7) nice = 5;
      else nice = 10;
      return nice * pow10;
    };

    const fmtTick = (v) => {
      if (Math.abs(v) < 1e-10) return '0';
      if (Math.abs(v) >= 10000 || (Math.abs(v) > 0 && Math.abs(v) < 0.001)) return v.toExponential(1);
      return String(Number(v.toFixed(3)));
    };

    if (!state) {
      const minX = -5, maxX = 5, minY = -5, maxY = 5;
      const toSx = x => pad.left + ((x - minX) / (maxX - minX)) * plotW;
      const toSy = y => pad.top + ((maxY - y) / (maxY - minY)) * plotH;
      let grid = '';
      for (let gx = -4; gx <= 4; gx += 2) {
        const sx = toSx(gx);
        grid += `<line x1="${sx}" y1="${pad.top}" x2="${sx}" y2="${pad.top + plotH}" stroke="#E2E8F0" stroke-width="1"/>`;
      }
      for (let gy = -4; gy <= 4; gy += 2) {
        const sy = toSy(gy);
        grid += `<line x1="${pad.left}" y1="${sy}" x2="${pad.left + plotW}" y2="${sy}" stroke="#E2E8F0" stroke-width="1"/>`;
      }
      wrap.innerHTML = `<svg viewBox="0 0 ${svgW} ${svgH}" width="${svgW}" height="${svgH}" role="img" aria-label="Empty Cartesian coordinate plane">
        <rect x="0" y="0" width="${svgW}" height="${svgH}" rx="10" fill="#FFFFFF"/>
        ${grid}
        <line x1="${pad.left}" y1="${toSy(0)}" x2="${pad.left + plotW}" y2="${toSy(0)}" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="${toSx(0)}" y1="${pad.top}" x2="${toSx(0)}" y2="${pad.top + plotH}" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="${svgW / 2}" y="${svgH / 2 - 10}" text-anchor="middle" font-size="13" font-weight="600" fill="#64748B">Enter valid coordinates to plot line &amp; slope triangle</text>
      </svg>`;
      if (readout) readout.textContent = 'Enter valid inputs above to visualize the line on the coordinate plane.';
      return;
    }

    const { x1, y1, x2, y2, x2b, y2b, isTwoPoints, isVertical, isHorizontal, isCoincident, dist, angleDeg } = state;

    // Collect points to fit
    const xs = [x1, x2];
    const ys = [y1, y2];
    if (!isTwoPoints && isFinite(x2b) && isFinite(y2b)) {
      xs.push(x2b);
      ys.push(y2b);
    }

    let rawMinX = Math.min(...xs);
    let rawMaxX = Math.max(...xs);
    let rawMinY = Math.min(...ys);
    let rawMaxY = Math.max(...ys);

    // Include origin (0,0) if reasonably close so axes remain prominent
    const spanX0 = Math.max(rawMaxX - rawMinX, 1);
    const spanY0 = Math.max(rawMaxY - rawMinY, 1);
    if (rawMinX > 0 && rawMinX <= spanX0 * 1.4) rawMinX = 0;
    if (rawMaxX < 0 && Math.abs(rawMaxX) <= spanX0 * 1.4) rawMaxX = 0;
    if (rawMinY > 0 && rawMinY <= spanY0 * 1.4) rawMinY = 0;
    if (rawMaxY < 0 && Math.abs(rawMaxY) <= spanY0 * 1.4) rawMaxY = 0;

    let dxSpan = rawMaxX - rawMinX;
    let dySpan = rawMaxY - rawMinY;
    if (dxSpan < 1e-6) { rawMinX -= 3; rawMaxX += 3; dxSpan = 6; }
    if (dySpan < 1e-6) { rawMinY -= 3; rawMaxY += 3; dySpan = 6; }

    // Ensure extreme aspect ratios (like 1:12 wheelchair ramp) still give legible triangle height
    if (dySpan < dxSpan * 0.34) {
      const targetDy = dxSpan * 0.34;
      const midY0 = (rawMinY + rawMaxY) / 2;
      rawMinY = midY0 - targetDy / 2;
      rawMaxY = midY0 + targetDy / 2;
      dySpan = targetDy;
    }
    if (dxSpan < dySpan * 0.34) {
      const targetDx = dySpan * 0.34;
      const midX0 = (rawMinX + rawMaxX) / 2;
      rawMinX = midX0 - targetDx / 2;
      rawMaxX = midX0 + targetDx / 2;
      dxSpan = targetDx;
    }

    const padFrac = 0.22;
    const minX = rawMinX - dxSpan * padFrac;
    const maxX = rawMaxX + dxSpan * padFrac;
    const minY = rawMinY - dySpan * padFrac;
    const maxY = rawMaxY + dySpan * padFrac;

    const toSx = x => pad.left + ((x - minX) / (maxX - minX)) * plotW;
    const toSy = y => pad.top + ((maxY - y) / (maxY - minY)) * plotH;

    const stepX = niceStep(maxX - minX, 6);
    const stepY = niceStep(maxY - minY, 5);

    const hasXAxis = minY <= 0 && maxY >= 0;
    const hasYAxis = minX <= 0 && maxX >= 0;
    const axisY = hasXAxis ? toSy(0) : (minY > 0 ? pad.top + plotH : pad.top);
    const axisX = hasYAxis ? toSx(0) : (minX > 0 ? pad.left : pad.left + plotW);

    let gridSvg = '';
    const firstTickX = Math.ceil(minX / stepX) * stepX;
    for (let gx = firstTickX; gx <= maxX + stepX * 0.01; gx += stepX) {
      const sx = toSx(gx);
      if (sx < pad.left - 1 || sx > pad.left + plotW + 1) continue;
      const isZero = Math.abs(gx) < stepX * 1e-6;
      gridSvg += `<line x1="${sx.toFixed(1)}" y1="${pad.top}" x2="${sx.toFixed(1)}" y2="${pad.top + plotH}" stroke="${isZero ? '#CBD5E1' : '#EFF4FA'}" stroke-width="1"/>`;
      if (!isZero || !hasYAxis) {
        const lblY = Math.min(Math.max(axisY + 14, pad.top + 14), svgH - 8);
        gridSvg += `<line x1="${sx.toFixed(1)}" y1="${(axisY - 3).toFixed(1)}" x2="${sx.toFixed(1)}" y2="${(axisY + 3).toFixed(1)}" stroke="#94A3B8" stroke-width="1.2"/>`;
        gridSvg += `<text x="${sx.toFixed(1)}" y="${lblY.toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#64748B" style="paint-order:stroke; stroke:#ffffff; stroke-width:3px;">${fmtTick(gx)}</text>`;
      }
    }

    const firstTickY = Math.ceil(minY / stepY) * stepY;
    for (let gy = firstTickY; gy <= maxY + stepY * 0.01; gy += stepY) {
      const sy = toSy(gy);
      if (sy < pad.top - 1 || sy > pad.top + plotH + 1) continue;
      const isZero = Math.abs(gy) < stepY * 1e-6;
      gridSvg += `<line x1="${pad.left}" y1="${sy.toFixed(1)}" x2="${pad.left + plotW}" y2="${sy.toFixed(1)}" stroke="${isZero ? '#CBD5E1' : '#EFF4FA'}" stroke-width="1"/>`;
      if (!isZero || !hasXAxis) {
        const lblX = Math.max(axisX - 7, 36);
        gridSvg += `<line x1="${(axisX - 3).toFixed(1)}" y1="${sy.toFixed(1)}" x2="${(axisX + 3).toFixed(1)}" y2="${sy.toFixed(1)}" stroke="#94A3B8" stroke-width="1.2"/>`;
        gridSvg += `<text x="${lblX.toFixed(1)}" y="${(sy + 3.5).toFixed(1)}" text-anchor="end" font-size="10.5" font-weight="600" fill="#64748B" style="paint-order:stroke; stroke:#ffffff; stroke-width:3px;">${fmtTick(gy)}</text>`;
      }
    }

    // Axes lines + labels
    let axesSvg = '';
    if (hasXAxis) {
      axesSvg += `<line x1="${pad.left}" y1="${axisY.toFixed(1)}" x2="${pad.left + plotW}" y2="${axisY.toFixed(1)}" stroke="#64748B" stroke-width="1.5"/>`;
      axesSvg += `<text x="${pad.left + plotW - 4}" y="${Math.max(axisY - 7, pad.top + 11).toFixed(1)}" text-anchor="end" font-size="11" font-weight="800" fill="#475569">x</text>`;
    }
    if (hasYAxis) {
      axesSvg += `<line x1="${axisX.toFixed(1)}" y1="${pad.top}" x2="${axisX.toFixed(1)}" y2="${pad.top + plotH}" stroke="#64748B" stroke-width="1.5"/>`;
      axesSvg += `<text x="${Math.min(axisX + 9, pad.left + plotW - 10).toFixed(1)}" y="${pad.top + 12}" text-anchor="start" font-size="11" font-weight="800" fill="#475569">y</text>`;
    }

    const sx1 = toSx(x1);
    const sy1 = toSy(y1);
    const sx2 = toSx(x2);
    const sy2 = toSy(y2);
    const smx = (sx1 + sx2) / 2;
    const smy = (sy1 + sy2) / 2;

    // Extended line through P1 & P2 clipped to plot box
    let extLineSvg = '';
    if (!isCoincident) {
      if (isVertical) {
        extLineSvg = `<line x1="${sx1.toFixed(1)}" y1="${pad.top}" x2="${sx1.toFixed(1)}" y2="${pad.top + plotH}" stroke="#CBD8E8" stroke-width="1.6" stroke-dasharray="4 4"/>`;
      } else {
        const mReal = (y2 - y1) / (x2 - x1);
        const yAtMinX = y1 + mReal * (minX - x1);
        const yAtMaxX = y1 + mReal * (maxX - x1);
        extLineSvg = `<line x1="${pad.left}" y1="${toSy(yAtMinX).toFixed(1)}" x2="${pad.left + plotW}" y2="${toSy(yAtMaxX).toFixed(1)}" stroke="#CBD8E8" stroke-width="1.6" stroke-dasharray="4 4" clip-path="url(#slope-plot-clip)"/>`;
      }
    }

    // Right triangle legs (Run & Rise) + Angle arc theta
    let triSvg = '';
    if (!isCoincident && !isVertical && !isHorizontal) {
      const cornerX = sx2;
      const cornerY = sy1;
      const runDir = sx2 >= sx1 ? 1 : -1;
      const riseDir = sy2 <= sy1 ? -1 : 1; // screen Y decreases upward

      triSvg += `<line x1="${sx1.toFixed(1)}" y1="${sy1.toFixed(1)}" x2="${cornerX.toFixed(1)}" y2="${cornerY.toFixed(1)}" stroke="#5E85AE" stroke-width="2" stroke-dasharray="5 4"/>`;
      triSvg += `<line x1="${cornerX.toFixed(1)}" y1="${cornerY.toFixed(1)}" x2="${sx2.toFixed(1)}" y2="${sy2.toFixed(1)}" stroke="#3B6291" stroke-width="2" stroke-dasharray="5 4"/>`;

      // Right angle square marker
      const sq = 9;
      if (Math.abs(sx2 - sx1) > 18 && Math.abs(sy2 - sy1) > 18) {
        const sqX = cornerX - runDir * sq;
        const sqY = cornerY + riseDir * sq;
        triSvg += `<path d="M ${sqX.toFixed(1)} ${cornerY.toFixed(1)} L ${sqX.toFixed(1)} ${sqY.toFixed(1)} L ${cornerX.toFixed(1)} ${sqY.toFixed(1)}" fill="none" stroke="#64748B" stroke-width="1.3"/>`;
      }

      // Run & Rise labels
      const runLblY = sy2 < sy1 ? cornerY + 15 : cornerY - 7;
      const runLblX = (sx1 + cornerX) / 2;
      triSvg += `<text x="${runLblX.toFixed(1)}" y="${Math.min(Math.max(runLblY, pad.top + 14), pad.top + plotH - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#475569" style="paint-order:stroke; stroke:#ffffff; stroke-width:4px;">Run Δx = ${this.fmtSlopeNum(x2 - x1, 3)}</text>`;

      const riseSide = sx2 >= sx1 ? 1 : -1;
      const riseLblX = Math.min(Math.max(cornerX + riseSide * 8, pad.left + 8), pad.left + plotW - 8);
      const riseAnchor = riseSide > 0 ? 'start' : 'end';
      const riseLblY = (cornerY + sy2) / 2 + 4;
      triSvg += `<text x="${riseLblX.toFixed(1)}" y="${riseLblY.toFixed(1)}" text-anchor="${riseAnchor}" font-size="11" font-weight="700" fill="#2C5282" style="paint-order:stroke; stroke:#ffffff; stroke-width:4px;">Rise Δy = ${this.fmtSlopeNum(y2 - y1, 3)}</text>`;

      // Angle arc theta at P1
      const segPx = Math.hypot(sx2 - sx1, sy2 - sy1);
      if (segPx > 26) {
        const rArc = Math.min(32, segPx * 0.34);
        const startAng = sx2 >= sx1 ? 0 : Math.PI;
        const endAng = Math.atan2(sy2 - sy1, sx2 - sx1);
        let dAng = endAng - startAng;
        while (dAng > Math.PI) dAng -= 2 * Math.PI;
        while (dAng < -Math.PI) dAng += 2 * Math.PI;

        const ax1 = sx1 + rArc * Math.cos(startAng);
        const ay1 = sy1 + rArc * Math.sin(startAng);
        const ax2 = sx1 + rArc * Math.cos(endAng);
        const ay2 = sy1 + rArc * Math.sin(endAng);
        const sweep = dAng >= 0 ? 1 : 0;
        triSvg += `<path d="M ${ax1.toFixed(1)} ${ay1.toFixed(1)} A ${rArc.toFixed(1)} ${rArc.toFixed(1)} 0 0 ${sweep} ${ax2.toFixed(1)} ${ay2.toFixed(1)}" fill="none" stroke="#D97706" stroke-width="2"/>`;
        const midAng = startAng + dAng * 0.52;
        const tx = sx1 + (rArc + 13) * Math.cos(midAng);
        const ty = sy1 + (rArc + 13) * Math.sin(midAng) + 3.5;
        triSvg += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309" style="paint-order:stroke; stroke:#ffffff; stroke-width:3.5px;">θ=${Math.abs(angleDeg).toFixed(1)}°</text>`;
      }
    }

    // Backward segment in Tab 2
    let bwdSegSvg = '';
    let bwdPtSvg = '';
    if (!isTwoPoints && !isCoincident && isFinite(x2b) && isFinite(y2b)) {
      const sx2b = toSx(x2b);
      const sy2b = toSy(y2b);
      bwdSegSvg = `<line x1="${sx1.toFixed(1)}" y1="${sy1.toFixed(1)}" x2="${sx2b.toFixed(1)}" y2="${sy2b.toFixed(1)}" stroke="#6366F1" stroke-width="2.4" stroke-dasharray="6 3"/>`;
      bwdPtSvg = `
        <g class="slope-graph-pt" tabindex="0"
           data-pt-title="Backward Point 2 (−d)"
           data-pt-coords="(${this.fmtSlopeNum(x2b, 4)}, ${this.fmtSlopeNum(y2b, 4)})"
           data-pt-sub="Distance −${this.fmtSlopeNum(dist, 3)} from P₁"
           data-px="${sx2b.toFixed(1)}" data-py="${sy2b.toFixed(1)}">
          <circle cx="${sx2b.toFixed(1)}" cy="${sy2b.toFixed(1)}" r="15" fill="transparent"/>
          <circle cx="${sx2b.toFixed(1)}" cy="${sy2b.toFixed(1)}" r="6" fill="#6366F1" stroke="#FFFFFF" stroke-width="2"/>
          <text x="${sx2b.toFixed(1)}" y="${(sy2b - 11).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#4338CA" style="paint-order:stroke; stroke:#ffffff; stroke-width:3.5px;">P₂′ (−d)</text>
        </g>`;
    }

    // Primary line segment d
    const mainSegSvg = !isCoincident
      ? `<line x1="${sx1.toFixed(1)}" y1="${sy1.toFixed(1)}" x2="${sx2.toFixed(1)}" y2="${sy2.toFixed(1)}" stroke="#3B6291" stroke-width="2.6" stroke-linecap="round"/>`
      : '';

    const p1Label = `P₁(${this.fmtSlopeNum(x1, 2)}, ${this.fmtSlopeNum(y1, 2)})`;
    const p2Label = `P₂(${this.fmtSlopeNum(x2, 2)}, ${this.fmtSlopeNum(y2, 2)})`;
    const p1OffY = sy1 <= sy2 ? -11 : 18;
    const p2OffY = sy2 < sy1 ? -11 : 18;

    const midPtSvg = !isCoincident ? `
      <g class="slope-graph-pt" tabindex="0"
         data-pt-title="Midpoint M"
         data-pt-coords="(${this.fmtSlopeNum((x1 + x2) / 2, 4)}, ${this.fmtSlopeNum((y1 + y2) / 2, 4)})"
         data-pt-sub="Segment length d = ${this.fmtSlopeNum(dist, 4)}"
         data-px="${smx.toFixed(1)}" data-py="${smy.toFixed(1)}">
        <circle cx="${smx.toFixed(1)}" cy="${smy.toFixed(1)}" r="14" fill="transparent"/>
        <circle cx="${smx.toFixed(1)}" cy="${smy.toFixed(1)}" r="4.5" fill="#10B981" stroke="#FFFFFF" stroke-width="1.8"/>
      </g>` : '';

    const p2PtSvg = !isCoincident ? `
      <g class="slope-graph-pt" tabindex="0"
         data-pt-title="${isTwoPoints ? 'Point 2 (x₂, y₂)' : 'Forward Point 2 (+d)'}"
         data-pt-coords="(${this.fmtSlopeNum(x2, 4)}, ${this.fmtSlopeNum(y2, 4)})"
         data-pt-sub="d = ${this.fmtSlopeNum(dist, 4)} from P₁"
         data-px="${sx2.toFixed(1)}" data-py="${sy2.toFixed(1)}">
        <circle cx="${sx2.toFixed(1)}" cy="${sy2.toFixed(1)}" r="16" fill="transparent"/>
        <circle cx="${sx2.toFixed(1)}" cy="${sy2.toFixed(1)}" r="6" fill="#5E85AE" stroke="#FFFFFF" stroke-width="2.2"/>
        <text x="${Math.min(Math.max(sx2, pad.left + 32), pad.left + plotW - 32).toFixed(1)}" y="${Math.min(Math.max(sy2 + p2OffY, pad.top + 13), pad.top + plotH - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="800" fill="#334155" style="paint-order:stroke; stroke:#ffffff; stroke-width:4px;">${p2Label}</text>
      </g>` : '';

    const p1PtSvg = `
      <g class="slope-graph-pt" tabindex="0"
         data-pt-title="Point 1 (x₁, y₁)"
         data-pt-coords="(${this.fmtSlopeNum(x1, 4)}, ${this.fmtSlopeNum(y1, 4)})"
         data-pt-sub="${isCoincident ? 'Coincident point' : 'Starting coordinate'}"
         data-px="${sx1.toFixed(1)}" data-py="${sy1.toFixed(1)}">
        <circle cx="${sx1.toFixed(1)}" cy="${sy1.toFixed(1)}" r="16" fill="transparent"/>
        <circle cx="${sx1.toFixed(1)}" cy="${sy1.toFixed(1)}" r="6" fill="#3B6291" stroke="#FFFFFF" stroke-width="2.2"/>
        <text x="${Math.min(Math.max(sx1, pad.left + 32), pad.left + plotW - 32).toFixed(1)}" y="${Math.min(Math.max(sy1 + p1OffY, pad.top + 13), pad.top + plotH - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="800" fill="#1E293B" style="paint-order:stroke; stroke:#ffffff; stroke-width:4px;">${p1Label}</text>
      </g>`;

    wrap.innerHTML = `
      <svg viewBox="0 0 ${svgW} ${svgH}" width="${svgW}" height="${svgH}" role="img" aria-label="Interactive coordinate plane plotting P1 and P2 with rise and run triangle">
        <defs>
          <clipPath id="slope-plot-clip">
            <rect x="${pad.left}" y="${pad.top}" width="${plotW}" height="${plotH}"/>
          </clipPath>
        </defs>
        <rect x="0" y="0" width="${svgW}" height="${svgH}" rx="10" fill="#FFFFFF"/>
        ${gridSvg}
        ${axesSvg}
        ${extLineSvg}
        ${triSvg}
        ${bwdSegSvg}
        ${mainSegSvg}
        ${bwdPtSvg}
        ${midPtSvg}
        ${p2PtSvg}
        ${p1PtSvg}
      </svg>`;

    if (readout) {
      readout.textContent = isCoincident
        ? `Single point at (${this.fmtSlopeNum(x1, 3)}, ${this.fmtSlopeNum(y1, 3)}).`
        : `Plotted P₁(${this.fmtSlopeNum(x1, 3)}, ${this.fmtSlopeNum(y1, 3)}) and P₂(${this.fmtSlopeNum(x2, 3)}, ${this.fmtSlopeNum(y2, 3)}) • Hover or tap any point to inspect.`;
    }
  },

  bindSlopeGraphInteractions() {
    const wrap = document.getElementById('slope-graph-wrap');
    if (!wrap || wrap.dataset.slopeBound === 'true') return;
    wrap.dataset.slopeBound = 'true';

    const showTip = (ptEl) => {
      const tooltip = document.getElementById('slope-graph-tooltip');
      const readout = document.getElementById('slope-graph-readout');
      if (!ptEl || !tooltip) return;
      const title = ptEl.getAttribute('data-pt-title') || '';
      const coords = ptEl.getAttribute('data-pt-coords') || '';
      const sub = ptEl.getAttribute('data-pt-sub') || '';
      const px = parseFloat(ptEl.getAttribute('data-px'));
      const py = parseFloat(ptEl.getAttribute('data-py'));
      if (!isFinite(px) || !isFinite(py)) return;

      tooltip.innerHTML = `<div class="slope-tip-title">${title}</div><div class="slope-tip-coords">${coords}</div><div class="slope-tip-sub">${sub}</div>`;
      const leftPct = Math.min(Math.max((px / 560) * 100, 14), 86);
      const topPct = (py / 360) * 100;
      const placeBelow = topPct < 24;
      tooltip.style.left = `${leftPct}%`;
      tooltip.style.top = `${placeBelow ? topPct + 7 : topPct - 4}%`;
      tooltip.classList.toggle('is-below', placeBelow);
      tooltip.classList.add('is-visible');
      tooltip.setAttribute('aria-hidden', 'false');
      if (readout) readout.textContent = `${title}: ${coords} — ${sub}`;
    };

    const hideTip = () => {
      const tooltip = document.getElementById('slope-graph-tooltip');
      if (tooltip) {
        tooltip.classList.remove('is-visible');
        tooltip.setAttribute('aria-hidden', 'true');
      }
    };

    wrap.addEventListener('mouseover', (e) => {
      const pt = e.target.closest('.slope-graph-pt');
      if (pt) showTip(pt);
    });
    wrap.addEventListener('mouseout', (e) => {
      const pt = e.target.closest('.slope-graph-pt');
      if (pt && !pt.contains(e.relatedTarget)) hideTip();
    });
    wrap.addEventListener('focusin', (e) => {
      const pt = e.target.closest('.slope-graph-pt');
      if (pt) showTip(pt);
    });
    wrap.addEventListener('focusout', () => hideTip());
    wrap.addEventListener('click', (e) => {
      const pt = e.target.closest('.slope-graph-pt');
      if (pt) showTip(pt);
      else hideTip();
    });
  },

  calcSlope() {
    this.bindSlopeGraphInteractions();
    const isTwoPoints = this._slopeMode !== 'point-dist';
    let x1, y1, x2, y2, x2b = NaN, y2b = NaN, dx, dy, dist;
    let givenSlope = NaN;
    let givenAngle = NaN;

    if (isTwoPoints) {
      x1 = parseFloat(document.getElementById('slope-x1')?.value);
      y1 = parseFloat(document.getElementById('slope-y1')?.value);
      x2 = parseFloat(document.getElementById('slope-x2')?.value);
      y2 = parseFloat(document.getElementById('slope-y2')?.value);

      if (isNaN(x1) || isNaN(y1) || isNaN(x2) || isNaN(y2)) {
        this.setSlopeEmptyState('Enter valid numeric coordinates for Point 1 and Point 2.', false);
        return;
      }
      dx = x2 - x1;
      dy = y2 - y1;
      dist = Math.hypot(dx, dy);
    } else {
      x1 = parseFloat(document.getElementById('slope2-x1')?.value);
      y1 = parseFloat(document.getElementById('slope2-y1')?.value);
      dist = parseFloat(document.getElementById('slope2-d')?.value);

      if (isNaN(x1) || isNaN(y1) || isNaN(dist)) {
        this.setSlopeEmptyState('Enter Point 1 (x₁, y₁), Distance (d), and Slope or Angle.', false);
        return;
      }
      if (dist < 0) {
        this.setSlopeEmptyState('Distance (d) must be 0 or greater. Both +d and −d directions are computed automatically.', true);
        return;
      }

      if (this._slope2InputType === 'angle') {
        givenAngle = parseFloat(document.getElementById('slope2-theta')?.value);
        if (isNaN(givenAngle)) {
          this.setSlopeEmptyState('Enter a valid Angle of Incline (θ in degrees).', false);
          return;
        }
        const rad = (givenAngle * Math.PI) / 180;
        dx = dist * Math.cos(rad);
        dy = dist * Math.sin(rad);
        if (Math.abs(dx) < 1e-12) dx = 0;
        if (Math.abs(dy) < 1e-12) dy = 0;
      } else {
        givenSlope = parseFloat(document.getElementById('slope2-m')?.value);
        if (isNaN(givenSlope)) {
          this.setSlopeEmptyState('Enter a valid Slope (m).', false);
          return;
        }
        dx = dist / Math.sqrt(1 + givenSlope * givenSlope);
        dy = givenSlope * dx;
        if (Math.abs(dx) < 1e-12) dx = 0;
        if (Math.abs(dy) < 1e-12) dy = 0;
      }

      x2 = x1 + dx;
      y2 = y1 + dy;
      x2b = x1 - dx;
      y2b = y1 - dy;

      const elFwd = document.getElementById('res-slope2-fwd');
      const elBwd = document.getElementById('res-slope2-bwd');
      const elDel = document.getElementById('res-slope2-delta');
      const fwdStr = `(${this.fmtSlopeNum(x2, 4)}, ${this.fmtSlopeNum(y2, 4)})`;
      const bwdStr = `(${this.fmtSlopeNum(x2b, 4)}, ${this.fmtSlopeNum(y2b, 4)})`;
      if (elFwd) elFwd.textContent = fwdStr;
      if (elBwd) elBwd.textContent = bwdStr;
      if (elDel) elDel.textContent = `Δx = ${this.fmtSlopeNum(dx, 4)}, Δy = ${this.fmtSlopeNum(dy, 4)}`;
      this._slopeCopyCache.p2fwd = fwdStr;
      this._slopeCopyCache.p2bwd = bwdStr;
    }

    const banner = document.getElementById('slope-banner');
    const stepBox = document.getElementById('slope-step-box');
    const elSlope = document.getElementById('res-slope-m');
    const elTypeNote = document.getElementById('res-slope-type-note');
    const elEq = document.getElementById('res-slope-eq');
    const elStd = document.getElementById('res-slope-standard');
    const elAngle = document.getElementById('res-slope-angle');
    const elGrade = document.getElementById('res-slope-grade');
    const elPerp = document.getElementById('res-slope-perp');
    const elDist = document.getElementById('res-slope-dist');
    const elDy = document.getElementById('res-slope-dy');
    const elDx = document.getElementById('res-slope-dx');
    const elDir = document.getElementById('res-slope-dir');

    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;
    if (elDy) elDy.textContent = this.fmtSlopeNum(dy, 4);
    if (elDx) elDx.textContent = this.fmtSlopeNum(dx, 4);

    // Coincident points (d = 0)
    if (Math.abs(dx) < 1e-9 && Math.abs(dy) < 1e-9) {
      if (elDir) elDir.textContent = 'Single Point';
      if (banner) {
        banner.className = 'equation-preview-box error';
        banner.textContent = `Coincident Points: (${this.fmtSlopeNum(x1, 4)}, ${this.fmtSlopeNum(y1, 4)}) — infinite lines pass through a single point.`;
      }
      if (elSlope) elSlope.textContent = 'Undefined (Single Point)';
      if (elTypeNote) elTypeNote.textContent = 'Distance between points is 0. Enter two distinct points (or d > 0) to define a unique line.';
      if (elEq) elEq.textContent = `Point (${this.fmtSlopeNum(x1, 4)}, ${this.fmtSlopeNum(y1, 4)})`;
      if (elStd) elStd.textContent = '—';
      if (elAngle) elAngle.textContent = '—';
      if (elGrade) elGrade.textContent = '—';
      if (elPerp) elPerp.textContent = '—';
      if (elDist) elDist.textContent = 'd = 0';
      if (stepBox) {
        stepBox.innerHTML = `<div class="slope-step-list"><div class="slope-step-row"><span class="slope-step-badge">Note</span><div>Both coordinates are identical at <code>(${this.fmtSlopeNum(x1, 4)}, ${this.fmtSlopeNum(y1, 4)})</code>, so <code>Δx = 0</code> and <code>Δy = 0</code>. At least two distinct points are needed to determine a unique slope.</div></div></div>`;
      }
      this._slopeCopyCache = { ...this._slopeCopyCache, m: 'Undefined', eq: '', std: '', angle: '', grade: '', perp: '', dist: 'd = 0', steps: 'Coincident points — distance is 0.' };
      this.renderSlopeGraphSvg({ x1, y1, x2, y2, x2b, y2b, isTwoPoints, isVertical: false, isHorizontal: false, isCoincident: true, dist: 0, angleDeg: 0 });
      return;
    }

    // Vertical line (dx = 0)
    if (Math.abs(dx) < 1e-9) {
      const vertEq = `x = ${this.fmtSlopeNum(x1, 4)}`;
      const distStr = `d = ${this.fmtSlopeNum(Math.abs(dy), 4)} | M(${this.fmtSlopeNum(midX, 3)}, ${this.fmtSlopeNum(midY, 3)})`;
      if (elDir) elDir.textContent = 'Vertical (↕)';
      if (banner) {
        banner.className = 'equation-preview-box';
        banner.innerHTML = `Vertical Line: <strong>${vertEq}</strong> &nbsp;|&nbsp; &Delta;x = 0, &Delta;y = ${this.fmtSlopeNum(dy, 4)}`;
      }
      if (elSlope) elSlope.textContent = 'Undefined (Vertical Line)';
      if (elTypeNote) elTypeNote.textContent = `Vertical line at ${vertEq} — run Δx is 0, and division by zero (Δy / 0) is undefined.`;
      if (elEq) elEq.textContent = vertEq;
      if (elStd) elStd.textContent = vertEq;
      if (elAngle) elAngle.textContent = '90.00° (π/2 rad)';
      if (elGrade) elGrade.textContent = 'Undefined (∞)';
      if (elPerp) elPerp.textContent = '0 (Horizontal Line)';
      if (elDist) elDist.textContent = distStr;

      const stepsHtml = `
        <div class="slope-step-list">
          <div class="slope-step-row"><span class="slope-step-badge">Step 1</span><div><strong>Identify Coordinates:</strong> P₁ = <code>(${this.fmtSlopeNum(x1, 4)}, ${this.fmtSlopeNum(y1, 4)})</code> and P₂ = <code>(${this.fmtSlopeNum(x2, 4)}, ${this.fmtSlopeNum(y2, 4)})</code>.</div></div>
          <div class="slope-step-row"><span class="slope-step-badge">Step 2</span><div><strong>Compute Rise &amp; Run:</strong> Rise <code>Δy = ${this.fmtSlopeNum(y2, 4)} − ${this.fmtSlopeNum(y1, 4)} = ${this.fmtSlopeNum(dy, 4)}</code>, Run <code>Δx = ${this.fmtSlopeNum(x2, 4)} − ${this.fmtSlopeNum(x1, 4)} = 0</code>.</div></div>
          <div class="slope-step-row"><span class="slope-step-badge">Step 3</span><div><strong>Evaluate Slope:</strong> <code>m = Δy / Δx = ${this.fmtSlopeNum(dy, 4)} / 0</code> &rarr; <strong>Undefined (Vertical Line)</strong> because division by zero is undefined.</div></div>
          <div class="slope-step-row"><span class="slope-step-badge">Step 4</span><div><strong>Line Equation &amp; Perpendicular:</strong> Every point shares <code>x = ${this.fmtSlopeNum(x1, 4)}</code>. Any perpendicular line is horizontal with slope <code>m⊥ = 0</code>.</div></div>
        </div>`;
      if (stepBox) stepBox.innerHTML = stepsHtml;
      this._slopeCopyCache = {
        ...this._slopeCopyCache,
        m: 'Undefined (Vertical Line)',
        eq: vertEq,
        std: vertEq,
        angle: '90.00°',
        grade: 'Undefined',
        perp: '0',
        dist: distStr,
        steps: `Vertical Line ${vertEq}: Δx = 0, Δy = ${this.fmtSlopeNum(dy, 4)}. Slope is undefined (division by zero).`
      };
      this.renderSlopeGraphSvg({ x1, y1, x2, y2, x2b, y2b, isTwoPoints, isVertical: true, isHorizontal: false, isCoincident: false, dist, angleDeg: 90 });
      return;
    }

    // Horizontal line (dy = 0)
    if (Math.abs(dy) < 1e-9) {
      const horizEq = `y = ${this.fmtSlopeNum(y1, 4)}`;
      const distStr = `d = ${this.fmtSlopeNum(Math.abs(dx), 4)} | M(${this.fmtSlopeNum(midX, 3)}, ${this.fmtSlopeNum(midY, 3)})`;
      if (elDir) elDir.textContent = 'Horizontal (↔)';
      if (banner) {
        banner.className = 'equation-preview-box';
        banner.innerHTML = `Horizontal Line: <strong>${horizEq}</strong> &nbsp;|&nbsp; Slope m = <strong>0</strong>`;
      }
      if (elSlope) elSlope.textContent = '0 (Horizontal Line)';
      if (elTypeNote) elTypeNote.textContent = `Horizontal line at ${horizEq} — rise Δy is 0, so slope m = 0 / Δx = 0.`;
      if (elEq) elEq.textContent = horizEq;
      if (elStd) elStd.textContent = horizEq;
      if (elAngle) elAngle.textContent = '0.00° (0 rad)';
      if (elGrade) elGrade.textContent = '0.00%';
      if (elPerp) elPerp.textContent = 'Undefined (Vertical Line)';
      if (elDist) elDist.textContent = distStr;

      const stepsHtml = `
        <div class="slope-step-list">
          <div class="slope-step-row"><span class="slope-step-badge">Step 1</span><div><strong>Identify Coordinates:</strong> P₁ = <code>(${this.fmtSlopeNum(x1, 4)}, ${this.fmtSlopeNum(y1, 4)})</code> and P₂ = <code>(${this.fmtSlopeNum(x2, 4)}, ${this.fmtSlopeNum(y2, 4)})</code>.</div></div>
          <div class="slope-step-row"><span class="slope-step-badge">Step 2</span><div><strong>Compute Rise &amp; Run:</strong> Rise <code>Δy = ${this.fmtSlopeNum(y2, 4)} − ${this.fmtSlopeNum(y1, 4)} = 0</code>, Run <code>Δx = ${this.fmtSlopeNum(x2, 4)} − ${this.fmtSlopeNum(x1, 4)} = ${this.fmtSlopeNum(dx, 4)}</code>.</div></div>
          <div class="slope-step-row"><span class="slope-step-badge">Step 3</span><div><strong>Evaluate Slope:</strong> <code>m = 0 / ${this.fmtSlopeNum(dx, 4)} = 0</code> (Horizontal Line).</div></div>
          <div class="slope-step-row"><span class="slope-step-badge">Step 4</span><div><strong>Line Equation &amp; Perpendicular:</strong> Since <code>m = 0</code> and <code>b = ${this.fmtSlopeNum(y1, 4)}</code>, the equation is <code>${horizEq}</code>. Any perpendicular line is vertical (undefined slope).</div></div>
        </div>`;
      if (stepBox) stepBox.innerHTML = stepsHtml;
      this._slopeCopyCache = {
        ...this._slopeCopyCache,
        m: '0 (Horizontal Line)',
        eq: horizEq,
        std: horizEq,
        angle: '0.00°',
        grade: '0.00%',
        perp: 'Undefined (Vertical Line)',
        dist: distStr,
        steps: `Horizontal Line ${horizEq}: Δy = 0, Δx = ${this.fmtSlopeNum(dx, 4)}. Slope m = 0.`
      };
      this.renderSlopeGraphSvg({ x1, y1, x2, y2, x2b, y2b, isTwoPoints, isVertical: false, isHorizontal: true, isCoincident: false, dist, angleDeg: 0 });
      return;
    }

    // General oblique line
    const m = dy / dx;
    const b = y1 - m * x1;
    const angleRad = Math.atan(m);
    const angleDeg = angleRad * (180 / Math.PI);
    const gradePct = m * 100;
    const perpSlope = -1 / m;

    const fracStr = this.toSimplifiedSlopeFraction(dy, dx);
    const perpFracStr = this.toSimplifiedSlopeFraction(-dx, dy);
    const mDisplay = fracStr ? `${this.fmtSlopeNum(m, 4)} (${fracStr})` : `${this.fmtSlopeNum(m, 4)}`;
    const perpDisplay = perpFracStr ? `${this.fmtSlopeNum(perpSlope, 4)} (${perpFracStr})` : `${this.fmtSlopeNum(perpSlope, 4)}`;

    const eq = this.formatSlopeInterceptEq(m, b);
    const stdForm = this.formatStandardLineEq(x1, y1, dx, dy);
    const distStr = `d = ${this.fmtSlopeNum(dist, 4)} | M(${this.fmtSlopeNum(midX, 3)}, ${this.fmtSlopeNum(midY, 3)})`;

    if (elDir) elDir.textContent = m > 0 ? 'Positive (↗)' : 'Negative (↘)';
    if (banner) {
      banner.className = 'equation-preview-box';
      banner.innerHTML = `m = (${this.fmtSlopeNum(y2, 3)} &minus; ${this.fmtSlopeNum(y1, 3)}) / (${this.fmtSlopeNum(x2, 3)} &minus; ${this.fmtSlopeNum(x1, 3)}) = <strong>${this.fmtSlopeNum(m, 4)}</strong> &nbsp;|&nbsp; ${eq}`;
    }
    if (elSlope) elSlope.textContent = mDisplay;
    if (elTypeNote) {
      elTypeNote.textContent = m > 0
        ? 'Positive slope — line rises upward from left to right'
        : 'Negative slope — line falls downward from left to right';
    }
    if (elEq) elEq.textContent = eq;
    if (elStd) elStd.textContent = stdForm;
    if (elAngle) elAngle.textContent = `${angleDeg.toFixed(2)}° (${angleRad.toFixed(4)} rad)`;
    if (elGrade) elGrade.textContent = `${gradePct.toFixed(2)}%`;
    if (elPerp) elPerp.textContent = perpDisplay;
    if (elDist) elDist.textContent = distStr;

    const p1Txt = `(${this.fmtSlopeNum(x1, 4)}, ${this.fmtSlopeNum(y1, 4)})`;
    const p2Txt = `(${this.fmtSlopeNum(x2, 4)}, ${this.fmtSlopeNum(y2, 4)})`;
    const dxTxt = this.fmtSlopeNum(dx, 4);
    const dyTxt = this.fmtSlopeNum(dy, 4);
    const mTxt = this.fmtSlopeNum(m, 4);
    const bTxt = this.fmtSlopeNum(b, 4);

    let step1Html = '';
    if (isTwoPoints) {
      step1Html = `
        <div class="slope-step-row"><span class="slope-step-badge">Step 1</span><div><strong>Find Rise (&Delta;y) &amp; Run (&Delta;x):</strong> From <code>P₁${p1Txt}</code> to <code>P₂${p2Txt}</code>:<br><code>&Delta;y = y₂ &minus; y₁ = ${this.fmtSlopeNum(y2, 4)} &minus; (${this.fmtSlopeNum(y1, 4)}) = ${dyTxt}</code> &nbsp;|&nbsp; <code>&Delta;x = x₂ &minus; x₁ = ${this.fmtSlopeNum(x2, 4)} &minus; (${this.fmtSlopeNum(x1, 4)}) = ${dxTxt}</code></div></div>
        <div class="slope-step-row"><span class="slope-step-badge">Step 2</span><div><strong>Calculate Slope (m):</strong> <code>m = &Delta;y / &Delta;x = ${dyTxt} / ${dxTxt} = ${mDisplay}</code></div></div>`;
    } else {
      const dispFormula = this._slope2InputType === 'angle'
        ? `<code>&Delta;x = ${this.fmtSlopeNum(dist, 4)} &middot; cos(${this.fmtSlopeNum(givenAngle, 4)}&deg;) = ${dxTxt}</code>, <code>&Delta;y = ${this.fmtSlopeNum(dist, 4)} &middot; sin(${this.fmtSlopeNum(givenAngle, 4)}&deg;) = ${dyTxt}</code>`
        : `<code>&Delta;x = ${this.fmtSlopeNum(dist, 4)} / &radic;(1 + (${this.fmtSlopeNum(givenSlope, 4)})&sup2;) = ${dxTxt}</code>, <code>&Delta;y = ${this.fmtSlopeNum(givenSlope, 4)} &middot; ${dxTxt} = ${dyTxt}</code>`;
      step1Html = `
        <div class="slope-step-row"><span class="slope-step-badge">Step 1</span><div><strong>Compute Displacements (&Delta;x, &Delta;y):</strong> ${dispFormula}</div></div>
        <div class="slope-step-row"><span class="slope-step-badge">Step 2</span><div><strong>Find Point 2 (+d and &minus;d):</strong> Forward <code>P₂ = (${this.fmtSlopeNum(x1, 4)} + ${dxTxt}, ${this.fmtSlopeNum(y1, 4)} + ${dyTxt}) = ${p2Txt}</code> &nbsp;|&nbsp; Backward <code>P₂&prime; = (${this.fmtSlopeNum(x2b, 4)}, ${this.fmtSlopeNum(y2b, 4)})</code></div></div>`;
    }

    const stepsHtml = `
      <div class="slope-step-list">
        ${step1Html}
        <div class="slope-step-row"><span class="slope-step-badge">Step 3</span><div><strong>Find y-Intercept (b) &amp; Equations:</strong> Substitute <code>P₁${p1Txt}</code> into <code>y = mx + b</code>:<br><code>b = y₁ &minus; m&middot;x₁ = ${this.fmtSlopeNum(y1, 4)} &minus; (${mTxt})(${this.fmtSlopeNum(x1, 4)}) = ${bTxt}</code> &rArr; Slope-Intercept: <code>${eq}</code> &nbsp;|&nbsp; Standard Form: <code>${stdForm}</code></div></div>
        <div class="slope-step-row"><span class="slope-step-badge">Step 4</span><div><strong>Angle, Grade, Perpendicular &amp; Distance:</strong> <code>&theta; = arctan(${mTxt}) = ${angleDeg.toFixed(2)}&deg;</code>, <code>Grade = ${gradePct.toFixed(2)}%</code>, <code>m&perp; = &minus;1/m = ${perpDisplay}</code>, <code>d = &radic;((${dxTxt})&sup2; + (${dyTxt})&sup2;) = ${this.fmtSlopeNum(dist, 4)}</code>.</div></div>
      </div>`;

    if (stepBox) stepBox.innerHTML = stepsHtml;

    this._slopeCopyCache = {
      ...this._slopeCopyCache,
      m: mDisplay,
      eq,
      std: stdForm,
      angle: `${angleDeg.toFixed(2)}°`,
      grade: `${gradePct.toFixed(2)}%`,
      perp: perpDisplay,
      dist: distStr,
      steps: `P1${p1Txt}, P2${p2Txt} | Δy = ${dyTxt}, Δx = ${dxTxt} | m = ${mDisplay} | ${eq} | ${stdForm} | θ = ${angleDeg.toFixed(2)}° | Grade = ${gradePct.toFixed(2)}% | d = ${this.fmtSlopeNum(dist, 4)}`
    };

    this.renderSlopeGraphSvg({
      x1,
      y1,
      x2,
      y2,
      x2b,
      y2b,
      isTwoPoints,
      isVertical: false,
      isHorizontal: false,
      isCoincident: false,
      dist,
      angleDeg
    });
  },

  // 24. Area Calculator
  updateAreaFields() {
    const shape = document.getElementById('area-shape')?.value || 'rectangle';
    const l1 = document.getElementById('area-label-1');
    const l2 = document.getElementById('area-label-2');
    const l3 = document.getElementById('area-label-3');
    const w2 = document.getElementById('area-wrap-2');
    const w3 = document.getElementById('area-wrap-3');

    if (shape === 'rectangle') {
      if (l1) l1.textContent = 'Length (l):';
      if (l2) l2.textContent = 'Width (w):';
      if (w2) w2.style.display = 'block';
      if (w3) w3.style.display = 'none';
    } else if (shape === 'square') {
      if (l1) l1.textContent = 'Side Length (s):';
      if (w2) w2.style.display = 'none';
      if (w3) w3.style.display = 'none';
    } else if (shape === 'circle') {
      if (l1) l1.textContent = 'Radius (r):';
      if (w2) w2.style.display = 'none';
      if (w3) w3.style.display = 'none';
    } else if (shape === 'triangle' || shape === 'parallelogram') {
      if (l1) l1.textContent = 'Base (b):';
      if (l2) l2.textContent = 'Height (h):';
      if (w2) w2.style.display = 'block';
      if (w3) w3.style.display = 'none';
    } else if (shape === 'trapezoid') {
      if (l1) l1.textContent = 'Base a:';
      if (l2) l2.textContent = 'Base b:';
      if (l3) l3.textContent = 'Height (h):';
      if (w2) w2.style.display = 'block';
      if (w3) w3.style.display = 'block';
    } else if (shape === 'ellipse') {
      if (l1) l1.textContent = 'Semi-major axis (a):';
      if (l2) l2.textContent = 'Semi-minor axis (b):';
      if (w2) w2.style.display = 'block';
      if (w3) w3.style.display = 'none';
    } else if (shape === 'polygon') {
      if (l1) l1.textContent = 'Number of Sides (n):';
      if (l2) l2.textContent = 'Side Length (s):';
      if (w2) w2.style.display = 'block';
      if (w3) w3.style.display = 'none';
    } else if (shape === 'sector') {
      if (l1) l1.textContent = 'Radius (r):';
      if (l2) l2.textContent = 'Angle θ (degrees):';
      if (w2) w2.style.display = 'block';
      if (w3) w3.style.display = 'none';
    }
    this.calcArea();
  },

  calcArea() {
    const shape = document.getElementById('area-shape')?.value || 'rectangle';
    const p1 = parseFloat(document.getElementById('area-p1')?.value) || 0;
    const p2 = parseFloat(document.getElementById('area-p2')?.value) || 0;
    const p3 = parseFloat(document.getElementById('area-p3')?.value) || 0;

    const banner = document.getElementById('area-formula-banner');
    const stepBox = document.getElementById('area-step-box');
    const elArea = document.getElementById('res-area-val');
    const elPerim = document.getElementById('res-area-perim');
    const elFt2 = document.getElementById('res-area-ft2');
    const elAcres = document.getElementById('res-area-acres');
    const elM2 = document.getElementById('res-area-m2');

    const clearOutputs = (msg) => {
      if (banner) {
        banner.className = 'equation-preview-box error';
        banner.textContent = msg;
      }
      if (elArea) elArea.textContent = '—';
      if (elPerim) elPerim.textContent = '—';
      if (elFt2) elFt2.textContent = '—';
      if (elAcres) elAcres.textContent = '—';
      if (elM2) elM2.textContent = '—';
      if (stepBox) stepBox.textContent = msg;
    };

    if (p1 <= 0) {
      clearOutputs('⚠️ Please enter positive dimensions (> 0).');
      return;
    }

    let a = 0, p = 0, formula = '';

    if (shape === 'rectangle') {
      if (p2 <= 0) { clearOutputs('⚠️ Width (w) must be greater than zero.'); return; }
      a = p1 * p2;
      p = 2 * (p1 + p2);
      formula = `Area = l × w = ${p1} × ${p2} = <strong>${a.toFixed(4)}</strong>`;
    } else if (shape === 'square') {
      a = p1 * p1;
      p = 4 * p1;
      formula = `Area = s² = ${p1}² = <strong>${a.toFixed(4)}</strong>`;
    } else if (shape === 'circle') {
      a = Math.PI * p1 * p1;
      p = 2 * Math.PI * p1;
      formula = `Area = π r² = π × ${p1}² = <strong>${a.toFixed(4)}</strong>`;
    } else if (shape === 'triangle') {
      if (p2 <= 0) { clearOutputs('⚠️ Height (h) must be greater than zero.'); return; }
      a = 0.5 * p1 * p2;
      p = 0;
      formula = `Area = ½ × Base × Height = ½ × ${p1} × ${p2} = <strong>${a.toFixed(4)}</strong>`;
    } else if (shape === 'trapezoid') {
      if (p2 <= 0 || p3 <= 0) { clearOutputs('⚠️ Base b and height must be greater than zero.'); return; }
      a = 0.5 * (p1 + p2) * p3;
      p = 0;
      formula = `Area = ½(a + b)h = ½(${p1} + ${p2}) × ${p3} = <strong>${a.toFixed(4)}</strong>`;
    } else if (shape === 'parallelogram') {
      if (p2 <= 0) { clearOutputs('⚠️ Height (h) must be greater than zero.'); return; }
      a = p1 * p2;
      p = 0;
      formula = `Area = Base × Height = ${p1} × ${p2} = <strong>${a.toFixed(4)}</strong>`;
    } else if (shape === 'ellipse') {
      if (p2 <= 0) { clearOutputs('⚠️ Semi-minor axis (b) must be greater than zero.'); return; }
      a = Math.PI * p1 * p2;
      p = Math.PI * (3 * (p1 + p2) - Math.sqrt((3 * p1 + p2) * (p1 + 3 * p2)));
      formula = `Area = π a b = π × ${p1} × ${p2} = <strong>${a.toFixed(4)}</strong>`;
    } else if (shape === 'polygon') {
      const n = Math.round(p1);
      if (n < 3) { clearOutputs('⚠️ A regular polygon must have at least 3 sides.'); return; }
      if (p2 <= 0) { clearOutputs('⚠️ Side length (s) must be greater than zero.'); return; }
      const s = p2;
      a = (n * s * s) / (4 * Math.tan(Math.PI / n));
      p = n * s;
      formula = `Regular ${n}-gon Area = [${n} × ${s}²] / [4 × tan(π/${n})] = <strong>${a.toFixed(4)}</strong>`;
    } else if (shape === 'sector') {
      if (p2 <= 0 || p2 > 360) { clearOutputs('⚠️ Sector angle θ must be between 0° and 360°.'); return; }
      a = (p2 / 360) * Math.PI * p1 * p1;
      p = ((p2 / 360) * 2 * Math.PI * p1) + (2 * p1);
      formula = `Sector Area = (θ/360) × π r² = (${p2}/360) × π × ${p1}² = <strong>${a.toFixed(4)}</strong>`;
    }

    if (banner) {
      banner.className = 'equation-preview-box';
      banner.innerHTML = formula;
    }
    if (elArea) elArea.textContent = a.toLocaleString(undefined, { maximumFractionDigits: 4 });
    if (elPerim) elPerim.textContent = p > 0 ? p.toLocaleString(undefined, { maximumFractionDigits: 4 }) : 'N/A';
    if (elFt2) elFt2.textContent = (a * 10.7639).toLocaleString(undefined, { maximumFractionDigits: 2 }) + ' ft²';
    if (elAcres) elAcres.textContent = (a / 4046.86).toLocaleString(undefined, { maximumFractionDigits: 4 }) + ' acres';
    if (elM2) elM2.textContent = a.toLocaleString(undefined, { maximumFractionDigits: 4 }) + ' m²';
    if (stepBox) {
      stepBox.innerHTML = `2D Planar surface solved: <strong>${a.toFixed(4)} sq units</strong>. Perimeter/boundary: <strong>${p > 0 ? p.toFixed(4) : 'N/A'}</strong>.`;
    }
  },

  // 25. Distance Calculator
  updateDistanceDim() {
    const is3D = document.getElementById('dist-dim')?.value === '3d';
    const z1 = document.getElementById('dist-wrap-z1');
    const z2 = document.getElementById('dist-wrap-z2');
    if (z1) z1.style.display = is3D ? 'block' : 'none';
    if (z2) z2.style.display = is3D ? 'block' : 'none';
    this.calcDistance();
  },

  calcDistance() {
    const is3D = document.getElementById('dist-dim')?.value === '3d';
    const x1 = parseFloat(document.getElementById('dist-x1')?.value) || 0;
    const y1 = parseFloat(document.getElementById('dist-y1')?.value) || 0;
    const z1 = is3D ? (parseFloat(document.getElementById('dist-z1')?.value) || 0) : 0;
    const x2 = parseFloat(document.getElementById('dist-x2')?.value) || 0;
    const y2 = parseFloat(document.getElementById('dist-y2')?.value) || 0;
    const z2 = is3D ? (parseFloat(document.getElementById('dist-z2')?.value) || 0) : 0;

    const dx = x2 - x1;
    const dy = y2 - y1;
    const dz = is3D ? z2 - z1 : 0;

    const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;
    const midZ = (z1 + z2) / 2;
    const manhattan = Math.abs(dx) + Math.abs(dy) + (is3D ? Math.abs(dz) : 0);
    const chebyshev = Math.max(Math.abs(dx), Math.abs(dy), is3D ? Math.abs(dz) : 0);

    const banner = document.getElementById('dist-formula-banner');
    const stepBox = document.getElementById('dist-step-box');
    const elDist = document.getElementById('res-dist-val');
    const elMid = document.getElementById('res-dist-mid');
    const elVec = document.getElementById('res-dist-vec');
    const elMan = document.getElementById('res-dist-manhattan');
    const elCheb = document.getElementById('res-dist-chebyshev');

    if (banner) {
      banner.className = 'equation-preview-box';
      if (!is3D) {
        banner.innerHTML = `d = √[(${x2} - ${x1})² + (${y2} - ${y1})²] = √[${(dx * dx).toFixed(2)} + ${(dy * dy).toFixed(2)}] = <strong>${d.toFixed(4)}</strong>`;
      } else {
        banner.innerHTML = `d = √[(Δx)² + (Δy)² + (Δz)²] = √[${(dx * dx).toFixed(2)} + ${(dy * dy).toFixed(2)} + ${(dz * dz).toFixed(2)}] = <strong>${d.toFixed(4)}</strong>`;
      }
    }
    if (elDist) elDist.textContent = d.toLocaleString(undefined, { maximumFractionDigits: 4 });
    if (elMid) elMid.textContent = is3D ? `(${midX.toFixed(2)}, ${midY.toFixed(2)}, ${midZ.toFixed(2)})` : `(${midX.toFixed(2)}, ${midY.toFixed(2)})`;
    if (elVec) elVec.textContent = is3D ? `⟨${dx.toFixed(2)}, ${dy.toFixed(2)}, ${dz.toFixed(2)}⟩` : `⟨${dx.toFixed(2)}, ${dy.toFixed(2)}⟩`;
    if (elMan) elMan.textContent = manhattan.toLocaleString(undefined, { maximumFractionDigits: 2 });
    if (elCheb) elCheb.textContent = chebyshev.toLocaleString(undefined, { maximumFractionDigits: 2 });
    if (stepBox) {
      stepBox.innerHTML = `Straight-line displacement vector: <strong>${elVec ? elVec.textContent : ''}</strong> with Manhattan distance = <strong>${manhattan.toFixed(2)}</strong>.`;
    }
  },

  // 26. Circle Calculator
  syncCircleInput() {
    const mode = document.getElementById('circ-mode')?.value || 'r';
    const label = document.getElementById('circ-input-label');
    const input = document.getElementById('circ-input-val');
    if (mode === 'r') {
      if (label) label.textContent = 'Radius (r):';
      if (input) input.value = document.getElementById('circ-r')?.value || '5';
    } else if (mode === 'd') {
      if (label) label.textContent = 'Diameter (d):';
      if (input) input.value = document.getElementById('circ-d')?.value || '10';
    } else if (mode === 'c') {
      if (label) label.textContent = 'Circumference (C):';
      if (input) input.value = document.getElementById('circ-c')?.value || '31.4159';
    } else if (mode === 'a') {
      if (label) label.textContent = 'Area (A):';
      if (input) input.value = document.getElementById('circ-a')?.value || '78.5398';
    }
    this.calcCircleUnified();
  },

  calcCircleUnified() {
    const mode = document.getElementById('circ-mode')?.value || 'r';
    const val = parseFloat(document.getElementById('circ-input-val')?.value) || 0;
    const banner = document.getElementById('circ-formula-banner');
    const stepBox = document.getElementById('circ-step-box');
    const elR = document.getElementById('res-circ-r');
    const elC = document.getElementById('res-circ-c');
    const elA = document.getElementById('res-circ-a');
    const elArc = document.getElementById('res-circ-arc');
    const elSec = document.getElementById('res-circ-sec');
    const elChord = document.getElementById('res-circ-chord');
    const elSeg = document.getElementById('res-circ-seg');

    const clearOutputs = (msg) => {
      if (banner) {
        banner.className = 'equation-preview-box error';
        banner.textContent = msg;
      }
      if (elR) elR.textContent = '—';
      if (elC) elC.textContent = '—';
      if (elA) elA.textContent = '—';
      if (elArc) elArc.textContent = '—';
      if (elSec) elSec.textContent = '—';
      if (elChord) elChord.textContent = '—';
      if (elSeg) elSeg.textContent = '—';
      if (stepBox) stepBox.textContent = msg;
    };

    if (val <= 0) {
      clearOutputs('⚠️ Please enter a positive value (> 0).');
      return;
    }

    let r = 0;
    if (mode === 'r') r = val;
    else if (mode === 'd') r = val / 2;
    else if (mode === 'c') r = val / (2 * Math.PI);
    else if (mode === 'a') r = Math.sqrt(val / Math.PI);

    const d = 2 * r;
    const c = 2 * Math.PI * r;
    const a = Math.PI * r * r;

    // Sync legacy inputs
    const setVal = (id, num) => { const el = document.getElementById(id); if (el) el.value = num.toFixed(4); };
    setVal('circ-r', r);
    setVal('circ-d', d);
    setVal('circ-c', c);
    setVal('circ-a', a);

    const rawTheta = parseFloat(document.getElementById('circ-theta')?.value);
    const thetaDeg = isNaN(rawTheta) ? 60 : rawTheta;
    const thetaClamped = Math.max(0, Math.min(360, thetaDeg));
    const thetaRad = (thetaClamped * Math.PI) / 180;
    const arcLen = (thetaClamped / 360) * c;
    const sectorArea = (thetaClamped / 360) * a;
    const chordLen = 2 * r * Math.sin(thetaRad / 2);
    const segmentArea = sectorArea - 0.5 * r * r * Math.sin(thetaRad);

    if (banner) {
      banner.className = 'equation-preview-box';
      banner.innerHTML = `d = 2r = <strong>${d.toFixed(4)}</strong> &nbsp;|&nbsp; C = 2πr = <strong>${c.toFixed(4)}</strong> &nbsp;|&nbsp; A = πr² = <strong>${a.toFixed(4)}</strong>`;
    }
    if (elA) elA.textContent = a.toFixed(4);
    if (elC) elC.textContent = c.toFixed(4);
    if (elR) elR.textContent = `r = ${r.toFixed(4)}, d = ${d.toFixed(4)}`;
    if (elArc) elArc.textContent = `${arcLen.toFixed(4)} (at θ = ${thetaClamped}°)`;
    if (elSec) elSec.textContent = `${sectorArea.toFixed(4)} (at θ = ${thetaClamped}°)`;
    if (elChord) elChord.textContent = chordLen.toFixed(4);
    if (elSeg) elSeg.textContent = segmentArea.toFixed(4);
    if (stepBox) {
      stepBox.innerHTML = `Radius r = ${r.toFixed(4)}, Diameter d = ${d.toFixed(4)}. Arc length for θ = ${thetaClamped}° is ${arcLen.toFixed(4)} and sector area is ${sectorArea.toFixed(4)}.`;
    }
  },

  calcCircle(source = 'r') {
    const modeEl = document.getElementById('circ-mode');
    if (modeEl && modeEl.value !== source) {
      modeEl.value = source;
      this.syncCircleInput();
    } else {
      this.calcCircleUnified();
    }
  },

  // 27. Surface Area Calculator
  updateSurfaceAreaFields() {
    const shape = document.getElementById('sa-shape')?.value || 'sphere';
    const l1 = document.getElementById('sa-label-1');
    const l2 = document.getElementById('sa-label-2');
    const l3 = document.getElementById('sa-label-3');
    const w2 = document.getElementById('sa-wrap-2');
    const w3 = document.getElementById('sa-wrap-3');

    if (shape === 'sphere') {
      if (l1) l1.textContent = 'Radius (r):';
      if (w2) w2.style.display = 'none';
      if (w3) w3.style.display = 'none';
    } else if (shape === 'cylinder' || shape === 'cone' || shape === 'capsule') {
      if (l1) l1.textContent = 'Radius (r):';
      if (l2) l2.textContent = 'Height (h):';
      if (w2) w2.style.display = 'block';
      if (w3) w3.style.display = 'none';
    } else if (shape === 'cube') {
      if (l1) l1.textContent = 'Side Length (s):';
      if (w2) w2.style.display = 'none';
      if (w3) w3.style.display = 'none';
    } else if (shape === 'cuboid') {
      if (l1) l1.textContent = 'Length (l):';
      if (l2) l2.textContent = 'Width (w):';
      if (l3) l3.textContent = 'Height (h):';
      if (w2) w2.style.display = 'block';
      if (w3) w3.style.display = 'block';
    } else if (shape === 'pyramid') {
      if (l1) l1.textContent = 'Base Side (s):';
      if (l2) l2.textContent = 'Height (h):';
      if (w2) w2.style.display = 'block';
      if (w3) w3.style.display = 'none';
    }
    this.calcSurfaceArea();
  },

  calcSurfaceArea() {
    const shape = document.getElementById('sa-shape')?.value || 'sphere';
    const p1 = parseFloat(document.getElementById('sa-p1')?.value) || 0;
    const p2 = parseFloat(document.getElementById('sa-p2')?.value) || 0;
    const p3 = parseFloat(document.getElementById('sa-p3')?.value) || 0;

    const banner = document.getElementById('sa-formula-banner');
    const stepBox = document.getElementById('sa-step-box');
    const elTotal = document.getElementById('res-sa-total');
    const elLat = document.getElementById('res-sa-lateral');
    const elBase = document.getElementById('res-sa-base');
    const elSlant = document.getElementById('res-sa-slant');
    const elRatio = document.getElementById('res-sa-ratio');

    const clearOutputs = (msg) => {
      if (banner) {
        banner.className = 'equation-preview-box error';
        banner.textContent = msg;
      }
      if (elTotal) elTotal.textContent = '—';
      if (elLat) elLat.textContent = '—';
      if (elBase) elBase.textContent = '—';
      if (elSlant) elSlant.textContent = '—';
      if (elRatio) elRatio.textContent = '—';
      if (stepBox) stepBox.textContent = msg;
    };

    if (p1 <= 0) {
      clearOutputs('⚠️ Please enter positive dimensions (> 0).');
      return;
    }

    let total = 0, lateral = 0, base = 0, slant = 'N/A', vol = 0, formula = '';

    if (shape === 'sphere') {
      total = 4 * Math.PI * p1 * p1;
      lateral = total;
      base = 0;
      vol = (4 / 3) * Math.PI * Math.pow(p1, 3);
      formula = `Total Area = 4πr² = 4 × π × ${p1}² = <strong>${total.toFixed(4)}</strong>`;
    } else if (shape === 'cylinder') {
      if (p2 <= 0) { clearOutputs('⚠️ Height (h) must be greater than zero.'); return; }
      base = 2 * Math.PI * p1 * p1;
      lateral = 2 * Math.PI * p1 * p2;
      total = base + lateral;
      vol = Math.PI * Math.pow(p1, 2) * p2;
      formula = `Total = Lateral (2πrh = ${lateral.toFixed(2)}) + 2 Bases (2πr² = ${base.toFixed(2)}) = <strong>${total.toFixed(4)}</strong>`;
    } else if (shape === 'cone') {
      if (p2 <= 0) { clearOutputs('⚠️ Height (h) must be greater than zero.'); return; }
      const s = Math.sqrt(p1 * p1 + p2 * p2);
      slant = s.toFixed(4);
      base = Math.PI * p1 * p1;
      lateral = Math.PI * p1 * s;
      total = base + lateral;
      vol = (1 / 3) * Math.PI * Math.pow(p1, 2) * p2;
      formula = `Slant Height s = √(r²+h²) = ${slant} &nbsp;|&nbsp; Total Area = <strong>${total.toFixed(4)}</strong>`;
    } else if (shape === 'cube') {
      total = 6 * p1 * p1;
      lateral = 4 * p1 * p1;
      base = 2 * p1 * p1;
      vol = Math.pow(p1, 3);
      formula = `Total Area = 6s² = 6 × ${p1}² = <strong>${total.toFixed(4)}</strong>`;
    } else if (shape === 'cuboid') {
      if (p2 <= 0 || p3 <= 0) { clearOutputs('⚠️ Width and height must be greater than zero.'); return; }
      total = 2 * (p1 * p2 + p1 * p3 + p2 * p3);
      lateral = 2 * p3 * (p1 + p2);
      base = 2 * p1 * p2;
      vol = p1 * p2 * p3;
      formula = `Total Area = 2(lw + lh + wh) = <strong>${total.toFixed(4)}</strong>`;
    } else if (shape === 'pyramid') {
      if (p2 <= 0) { clearOutputs('⚠️ Height (h) must be greater than zero.'); return; }
      const s = Math.sqrt(Math.pow(p1 / 2, 2) + p2 * p2);
      slant = s.toFixed(4);
      base = p1 * p1;
      lateral = 2 * p1 * s;
      total = base + lateral;
      vol = (1 / 3) * Math.pow(p1, 2) * p2;
      formula = `Slant Height = ${slant} &nbsp;|&nbsp; Total = s² + 2s(slant) = <strong>${total.toFixed(4)}</strong>`;
    } else if (shape === 'capsule') {
      if (p2 <= 0) { clearOutputs('⚠️ Height (h) must be greater than zero.'); return; }
      lateral = 2 * Math.PI * p1 * p2;
      base = 4 * Math.PI * p1 * p1;
      total = lateral + base;
      vol = Math.PI * Math.pow(p1, 2) * p2 + (4 / 3) * Math.PI * Math.pow(p1, 3);
      formula = `Total = Cylinder Body (2πrh = ${lateral.toFixed(2)}) + 2 Hemisphere Caps (4πr² = ${base.toFixed(2)}) = <strong>${total.toFixed(4)}</strong>`;
    }

    const saVolRatio = vol > 0 ? (total / vol).toFixed(4) : 'N/A';

    if (banner) {
      banner.className = 'equation-preview-box';
      banner.innerHTML = formula;
    }
    if (elTotal) elTotal.textContent = total.toLocaleString(undefined, { maximumFractionDigits: 4 });
    if (elLat) elLat.textContent = lateral.toLocaleString(undefined, { maximumFractionDigits: 4 });
    if (elBase) elBase.textContent = base.toLocaleString(undefined, { maximumFractionDigits: 4 });
    if (elSlant) elSlant.textContent = slant !== 'N/A' ? `Slant = ${slant}` : 'N/A';
    if (elRatio) elRatio.textContent = saVolRatio;
    if (stepBox) {
      stepBox.innerHTML = `Total 3D surface area: <strong>${total.toFixed(4)}</strong>. Lateral surface: <strong>${lateral.toFixed(4)}</strong>, Base(s): <strong>${base.toFixed(4)}</strong>. Surface-to-volume ratio: <strong>${saVolRatio}</strong>.`;
    }
  },

  // 28. Pythagorean Theorem Calculator
  updatePythagoreanMode() {
    const mode = document.getElementById('pyth-solve-mode')?.value || 'c';
    const inpA = document.getElementById('pyth-a');
    const inpB = document.getElementById('pyth-b');
    const inpC = document.getElementById('pyth-c');
    const lblA = document.getElementById('pyth-label-a');
    const lblB = document.getElementById('pyth-label-b');
    const lblC = document.getElementById('pyth-label-c');

    if (inpA) inpA.disabled = mode === 'a';
    if (inpB) inpB.disabled = mode === 'b';
    if (inpC) inpC.disabled = mode === 'c';

    if (lblA) lblA.textContent = mode === 'a' ? 'Leg a (Solved):' : 'Leg a:';
    if (lblB) lblB.textContent = mode === 'b' ? 'Leg b (Solved):' : 'Leg b:';
    if (lblC) lblC.textContent = mode === 'c' ? 'Hypotenuse c (Solved):' : 'Hypotenuse c:';

    this.calcPythagorean();
  },

  calcPythagorean() {
    const mode = document.getElementById('pyth-solve-mode')?.value || 'c';
    let a = parseFloat(document.getElementById('pyth-a')?.value) || 0;
    let b = parseFloat(document.getElementById('pyth-b')?.value) || 0;
    let c = parseFloat(document.getElementById('pyth-c')?.value) || 0;

    const banner = document.getElementById('pyth-formula-banner');
    const stepBox = document.getElementById('pyth-step-box');
    const resLabel = document.getElementById('res-pyth-label');
    const elHyp = document.getElementById('res-pyth-hyp');
    const elArea = document.getElementById('res-pyth-area');
    const elPerim = document.getElementById('res-pyth-perim');
    const elAlt = document.getElementById('res-pyth-alt');
    const elAngles = document.getElementById('res-pyth-angles');
    const elTriple = document.getElementById('res-pyth-triple');

    const clearOutputs = (msg) => {
      if (banner) {
        banner.className = 'equation-preview-box error';
        banner.textContent = msg;
      }
      if (elHyp) elHyp.textContent = '—';
      if (elArea) elArea.textContent = '—';
      if (elPerim) elPerim.textContent = '—';
      if (elAlt) elAlt.textContent = '—';
      if (elAngles) elAngles.textContent = '—';
      if (elTriple) elTriple.textContent = '—';
      if (stepBox) stepBox.textContent = msg;
    };

    let radicalStr = '';
    let formulaHtml = '';

    if (mode === 'c') {
      if (a <= 0 || b <= 0) { clearOutputs('⚠️ Legs a and b must both be positive numbers (> 0).'); return; }
      const sumSq = a * a + b * b;
      c = Math.sqrt(sumSq);
      const simp = this.simplifyRadical(sumSq);
      radicalStr = simp.str;
      const inpC = document.getElementById('pyth-c');
      if (inpC) inpC.value = c.toFixed(4);
      formulaHtml = `c = √(a² + b²) = √(${a}² + ${b}²) = √${sumSq} = <strong>${radicalStr}</strong> ≈ <strong>${c.toFixed(4)}</strong>`;
      if (resLabel) resLabel.textContent = 'Solved Hypotenuse (c)';
    } else if (mode === 'a') {
      if (b <= 0 || c <= 0) { clearOutputs('⚠️ Leg b and hypotenuse c must both be positive numbers (> 0).'); return; }
      if (c <= b) { clearOutputs(`⚠️ Hypotenuse c (${c}) must be strictly greater than leg b (${b}).`); return; }
      const diffSq = c * c - b * b;
      a = Math.sqrt(diffSq);
      const simp = this.simplifyRadical(diffSq);
      radicalStr = simp.str;
      const inpA = document.getElementById('pyth-a');
      if (inpA) inpA.value = a.toFixed(4);
      formulaHtml = `a = √(c² - b²) = √(${c}² - ${b}²) = √${diffSq} = <strong>${radicalStr}</strong> ≈ <strong>${a.toFixed(4)}</strong>`;
      if (resLabel) resLabel.textContent = 'Solved Leg (a)';
    } else if (mode === 'b') {
      if (a <= 0 || c <= 0) { clearOutputs('⚠️ Leg a and hypotenuse c must both be positive numbers (> 0).'); return; }
      if (c <= a) { clearOutputs(`⚠️ Hypotenuse c (${c}) must be strictly greater than leg a (${a}).`); return; }
      const diffSq = c * c - a * a;
      b = Math.sqrt(diffSq);
      const simp = this.simplifyRadical(diffSq);
      radicalStr = simp.str;
      const inpB = document.getElementById('pyth-b');
      if (inpB) inpB.value = b.toFixed(4);
      formulaHtml = `b = √(c² - a²) = √(${c}² - ${a}²) = √${diffSq} = <strong>${radicalStr}</strong> ≈ <strong>${b.toFixed(4)}</strong>`;
      if (resLabel) resLabel.textContent = 'Solved Leg (b)';
    }

    const perimeter = a + b + c;
    const area = 0.5 * a * b;
    const altitude = (a * b) / c;
    const angleA = Math.asin(Math.max(-1, Math.min(1, a / c))) * (180 / Math.PI);
    const angleB = 90 - angleA;

    const isIntA = Number.isInteger(Math.round(a * 1e4) / 1e4);
    const isIntB = Number.isInteger(Math.round(b * 1e4) / 1e4);
    const isIntC = Number.isInteger(Math.round(c * 1e4) / 1e4);
    const isTriple = isIntA && isIntB && isIntC;

    if (banner) {
      banner.className = 'equation-preview-box';
      banner.innerHTML = formulaHtml;
    }
    const solvedVal = mode === 'c' ? c : (mode === 'a' ? a : b);
    if (elHyp) elHyp.textContent = `${solvedVal.toFixed(4)} (Exact: ${radicalStr})`;
    if (elArea) elArea.textContent = area.toFixed(4);
    if (elPerim) elPerim.textContent = perimeter.toFixed(4);
    if (elAlt) elAlt.textContent = altitude.toFixed(4);
    if (elAngles) elAngles.textContent = `∠A = ${angleA.toFixed(2)}°, ∠B = ${angleB.toFixed(2)}°`;
    if (elTriple) {
      elTriple.textContent = isTriple ? `✅ Yes, (${Math.round(a)}, ${Math.round(b)}, ${Math.round(c)}) is a Pythagorean Triple!` : 'No (Non-integer sides)';
    }
    if (stepBox) {
      stepBox.innerHTML = `Sides: a = ${a.toFixed(2)}, b = ${b.toFixed(2)}, c = ${c.toFixed(2)}. Altitude to hypotenuse = ${altitude.toFixed(4)}. Area = ${area.toFixed(4)}.`;
    }
  },

  // 29. Right Triangle Calculator
  updateRightTriangleMode() {
    const mode = document.getElementById('rt-mode')?.value || 'two_legs';
    const l1 = document.getElementById('rt-label-1');
    const l2 = document.getElementById('rt-label-2');

    if (mode === 'two_legs') {
      if (l1) l1.textContent = 'Leg a:';
      if (l2) l2.textContent = 'Leg b:';
    } else if (mode === 'leg_hyp') {
      if (l1) l1.textContent = 'Leg a:';
      if (l2) l2.textContent = 'Hypotenuse c:';
    } else if (mode === 'leg_angle') {
      if (l1) l1.textContent = 'Leg a:';
      if (l2) l2.textContent = 'Acute Angle α (degrees):';
    } else if (mode === 'hyp_angle') {
      if (l1) l1.textContent = 'Hypotenuse c:';
      if (l2) l2.textContent = 'Acute Angle α (degrees):';
    }
    this.calcRightTriangle();
  },

  calcRightTriangle() {
    const mode = document.getElementById('rt-mode')?.value || 'two_legs';
    const p1 = parseFloat(document.getElementById('rt-p1')?.value) || 0;
    const p2 = parseFloat(document.getElementById('rt-p2')?.value) || 0;

    const banner = document.getElementById('rt-formula-banner');
    const stepBox = document.getElementById('rt-step-box');
    const elSides = document.getElementById('res-rt-sides');
    const elAngles = document.getElementById('res-rt-angles');
    const elArea = document.getElementById('res-rt-area');
    const elPerim = document.getElementById('res-rt-perim');
    const elAlt = document.getElementById('res-rt-alt');
    const elTrig = document.getElementById('res-rt-trig');
    const elTrigRecip = document.getElementById('res-rt-trig-recip');

    const clearOutputs = (msg) => {
      if (banner) {
        banner.className = 'equation-preview-box error';
        banner.textContent = msg;
      }
      if (elSides) elSides.textContent = '—';
      if (elAngles) elAngles.textContent = '—';
      if (elArea) elArea.textContent = '—';
      if (elPerim) elPerim.textContent = '—';
      if (elAlt) elAlt.textContent = '—';
      if (elTrig) elTrig.textContent = '—';
      if (elTrigRecip) elTrigRecip.textContent = '—';
      if (stepBox) stepBox.textContent = msg;
    };

    if (p1 <= 0 || p2 <= 0) {
      clearOutputs('⚠️ Please enter positive numbers (> 0) for both inputs.');
      return;
    }

    let a = 0, b = 0, c = 0, angleA = 0, angleB = 0;

    if (mode === 'two_legs') {
      a = p1; b = p2;
      c = Math.sqrt(a * a + b * b);
      angleA = Math.atan(a / b) * (180 / Math.PI);
      angleB = 90 - angleA;
    } else if (mode === 'leg_hyp') {
      a = p1; c = p2;
      if (c <= a) {
        clearOutputs(`⚠️ Hypotenuse c (${c}) must be strictly greater than leg a (${a}).`);
        return;
      }
      b = Math.sqrt(c * c - a * a);
      angleA = Math.asin(a / c) * (180 / Math.PI);
      angleB = 90 - angleA;
    } else if (mode === 'leg_angle') {
      a = p1; angleA = p2;
      if (angleA <= 0 || angleA >= 90) {
        clearOutputs('⚠️ Acute angle α must be strictly between 0° and 90°.');
        return;
      }
      angleB = 90 - angleA;
      const radA = (angleA * Math.PI) / 180;
      c = a / Math.sin(radA);
      b = a / Math.tan(radA);
    } else if (mode === 'hyp_angle') {
      c = p1; angleA = p2;
      if (angleA <= 0 || angleA >= 90) {
        clearOutputs('⚠️ Acute angle α must be strictly between 0° and 90°.');
        return;
      }
      angleB = 90 - angleA;
      const radA = (angleA * Math.PI) / 180;
      a = c * Math.sin(radA);
      b = c * Math.cos(radA);
    }

    const area = 0.5 * a * b;
    const perimeter = a + b + c;
    const altitude = (a * b) / c;

    const radA = (angleA * Math.PI) / 180;
    const sinA = Math.sin(radA);
    const cosA = Math.cos(radA);
    const tanA = Math.tan(radA);
    const cscA = sinA !== 0 ? 1 / sinA : 0;
    const secA = cosA !== 0 ? 1 / cosA : 0;
    const cotA = tanA !== 0 ? 1 / tanA : 0;

    if (banner) {
      banner.className = 'equation-preview-box';
      banner.innerHTML = `Sides: [${a.toFixed(2)}, ${b.toFixed(2)}, ${c.toFixed(2)}] &nbsp;|&nbsp; Angles: [${angleA.toFixed(1)}°, ${angleB.toFixed(1)}°, 90°] &nbsp;|&nbsp; Area = <strong>${area.toFixed(4)}</strong>`;
    }
    if (elSides) elSides.textContent = `a = ${a.toFixed(4)}, b = ${b.toFixed(4)}, c = ${c.toFixed(4)}`;
    if (elAngles) elAngles.textContent = `α = ${angleA.toFixed(2)}°, β = ${angleB.toFixed(2)}°, γ = 90.00°`;
    if (elArea) elArea.textContent = area.toFixed(4);
    if (elPerim) elPerim.textContent = perimeter.toFixed(4);
    if (elAlt) elAlt.textContent = altitude.toFixed(4);
    if (elTrig) elTrig.textContent = `sin α = ${sinA.toFixed(4)} | cos α = ${cosA.toFixed(4)} | tan α = ${tanA.toFixed(4)}`;
    if (elTrigRecip) elTrigRecip.textContent = `csc α = ${cscA.toFixed(4)} | sec α = ${secA.toFixed(4)} | cot α = ${cotA.toFixed(4)}`;
    if (stepBox) {
      stepBox.innerHTML = `Right triangle resolved with hypotenuse c = ${c.toFixed(4)}. Acute angles: α = ${angleA.toFixed(2)}°, β = ${angleB.toFixed(2)}°. Altitude to hypotenuse: ${altitude.toFixed(4)}.`;
    }
  },

    init() {
    // 1. Percentage
    ['pct1-p', 'pct1-y', 'pct2-x', 'pct2-y', 'pct3-x', 'pct3-y'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', () => this.calcPercentages());
      el.addEventListener('change', () => this.calcPercentages());
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          this.calcPercentages();
        }
      });
    });
    this.calcPercentages();

    // 4. GCD & LCM
    document.getElementById('gcd-input')?.addEventListener('input', () => this.calcGcdLcm());
    document.getElementById('gcd-input')?.addEventListener('change', () => this.calcGcdLcm());

    // 5. Statistics
    document.getElementById('stats-input')?.addEventListener('input', () => this.calcStats());
    document.getElementById('stats-input')?.addEventListener('change', () => this.calcStats());


    // 6. Scientific
    document.querySelectorAll('.sci-angle-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.sci-angle-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.sciAngleUnit = btn.dataset.angle;
        this.calcSci();
      });
    });
    const sciInput = document.getElementById('sci-expression');
    if (sciInput) {
      sciInput.addEventListener('input', () => this.calcSci());
      sciInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.calcSci();
        }
      });
    }

    // 10. Binary
    ['bin-val1', 'bin-val2'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this.calcBinary());
    });
    document.getElementById('bin-op')?.addEventListener('change', (e) => {
      const v2Group = document.getElementById('bin-group-v2');
      if (v2Group) v2Group.style.display = e.target.value === 'NOT' ? 'none' : 'block';
      this.calcBinary();
    });

    // 11. Hex
    ['hex-val1', 'hex-val2'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this.calcHex());
    });
    document.getElementById('hex-op')?.addEventListener('change', () => this.calcHex());

    // 12. Half-Life
    ['hl-initial', 'hl-halflife', 'hl-time'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this.calcHalfLife());
    });

    // 13. Log
    document.getElementById('log-x')?.addEventListener('input', () => this.calcLog());
    document.getElementById('log-custom-base')?.addEventListener('input', () => this.calcLog());
    document.getElementById('log-base-type')?.addEventListener('change', (e) => {
      const customWrap = document.getElementById('log-custom-wrap');
      if (customWrap) customWrap.style.display = e.target.value === 'custom' ? 'block' : 'none';
      this.calcLog();
    });

    // 14. Ratio
    ['ratio-a', 'ratio-b', 'ratio-c'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this.calcRatio());
    });

    // 15. Root
    ['root-x', 'root-n'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this.calcRoot());
    });

    // 16. LCM
    document.getElementById('lcm-input')?.addEventListener('input', () => this.calcLCM());

    // 17. GCF
    document.getElementById('gcf-input')?.addEventListener('input', () => this.calcGCF());

    // 18. Factor
    const factorInput = document.getElementById('factor-n');
    if (factorInput) {
      factorInput.addEventListener('input', () => this.calcFactor());
      factorInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.calcFactor();
        }
      });
    }
    const factorCommonInput = document.getElementById('factor-common-input');
    if (factorCommonInput) {
      factorCommonInput.addEventListener('input', () => this.calcCommonFactors());
      factorCommonInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.calcCommonFactors();
        }
      });
    }
    const factorTreeWrap = document.getElementById('factor-tree-svg-wrap');
    if (factorTreeWrap) {
      factorTreeWrap.addEventListener('click', (e) => {
        const nodeEl = e.target.closest('.factor-tree-node');
        if (nodeEl) {
          const note = nodeEl.getAttribute('data-tree-note');
          const infoEl = document.getElementById('factor-tree-node-info');
          if (note && infoEl) infoEl.textContent = note;
        }
      });
    }

    // 20. Scientific Notation
    document.getElementById('scin-val')?.addEventListener('input', () => this.calcSciNotation());

    // 23. Volume
    ['vol-p1', 'vol-p2', 'vol-p3'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this.calcVolume());
    });
    document.getElementById('vol-shape')?.addEventListener('change', () => this.updateVolumeFields());

    // 24. Slope
    ['slope-x1', 'slope-y1', 'slope-x2', 'slope-y2'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => {
        document.querySelectorAll('.slope-example-pill').forEach(p => p.classList.remove('active'));
        this.calcSlope();
      });
    });
    ['slope2-x1', 'slope2-y1', 'slope2-d', 'slope2-m', 'slope2-theta'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this.calcSlope());
    });

    // 25. Area
    ['area-p1', 'area-p2', 'area-p3'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this.calcArea());
    });
    document.getElementById('area-shape')?.addEventListener('change', () => this.updateAreaFields());

    // 26. Distance
    ['dist-x1', 'dist-y1', 'dist-z1', 'dist-x2', 'dist-y2', 'dist-z2'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this.calcDistance());
    });
    document.getElementById('dist-dim')?.addEventListener('change', () => this.updateDistanceDim());

    // 27. Circle
    document.getElementById('circ-mode')?.addEventListener('change', () => this.syncCircleInput());
    document.getElementById('circ-input-val')?.addEventListener('input', () => this.calcCircleUnified());
    document.getElementById('circ-r')?.addEventListener('input', () => this.calcCircle('r'));
    document.getElementById('circ-d')?.addEventListener('input', () => this.calcCircle('d'));
    document.getElementById('circ-c')?.addEventListener('input', () => this.calcCircle('c'));
    document.getElementById('circ-a')?.addEventListener('input', () => this.calcCircle('a'));
    document.getElementById('circ-theta')?.addEventListener('input', () => this.calcCircleUnified());

    // 28. Surface Area
    ['sa-p1', 'sa-p2', 'sa-p3'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this.calcSurfaceArea());
    });
    document.getElementById('sa-shape')?.addEventListener('change', () => this.updateSurfaceAreaFields());

    // 29. Pythagorean Theorem
    ['pyth-a', 'pyth-b', 'pyth-c'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this.calcPythagorean());
    });
    document.getElementById('pyth-solve-mode')?.addEventListener('change', () => this.updatePythagoreanMode());

    // 30. Right Triangle
    ['rt-p1', 'rt-p2'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this.calcRightTriangle());
    });
    document.getElementById('rt-mode')?.addEventListener('change', () => this.updateRightTriangleMode());

    // Switcher pills inside detail view
    document.querySelectorAll('#math-detail-view .switcher-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        const target = pill.dataset.target;
        if (target) this.openCalculator(target);
      });
    });

    // Initial calculations
    this.calcPercentages();
    this.calcGcdLcm();
    this.calcStats();

    // Initial calls for 15 new Math solvers
    this.calcSci();
    this.calcBinary();
    this.calcHex();
    this.calcHalfLife();
    this.calcLog();
    this.calcRatio();
    this.calcRoot();
    this.calcLCM();
    this.calcGCF();
    this.calcFactor();
    this.calcCommonFactors();
    this.calcSciNotation();

    // Initial calls for 9 Geometry tools
    this.updateVolumeFields();
    this.calcSlope();
    this.updateAreaFields();
    this.updateDistanceDim();
    this.syncCircleInput();
    this.updateSurfaceAreaFields();
    this.updatePythagoreanMode();
    this.updateRightTriangleMode();
  },

  // ------------------------------------------------------------------------
  // Math Catalog vs Detail View Management & Category Filtering
  // ------------------------------------------------------------------------
  currentFilter: 'all',

  filterCatalog(filterKey, btnEl) {
    this.currentFilter = filterKey || 'all';

    // Reset any active search query
    const searchInp = document.getElementById('math-catalog-search');
    if (searchInp && searchInp.value) {
      searchInp.value = '';
      const clearBtn = document.getElementById('math-catalog-search-clear');
      if (clearBtn) clearBtn.style.display = 'none';
      const secEl = document.getElementById('math-search-results-section');
      if (secEl) secEl.style.display = 'none';
    }

    // Update active filter pill
    document.querySelectorAll('.math-filter-pill').forEach(btn => {
      const match = (btnEl && btn === btnEl) || (!btnEl && btn.dataset.filter === filterKey);
      btn.classList.toggle('active', !!match);
    });

    const catalogView = document.getElementById('math-catalog-view');
    const detailView = document.getElementById('math-detail-view');
    if (detailView && detailView.style.display !== 'none') {
      detailView.style.display = 'none';
      if (catalogView) catalogView.style.display = 'block';
    }

    const boxes = document.querySelectorAll('#math-catalog-view .feature-big-box');
    let visibleCount = 0;
    boxes.forEach(box => {
      const groups = (box.dataset.mathGroup || 'math algebra').split(' ');
      const match = filterKey === 'all' || groups.includes(filterKey);
      box.style.display = match ? 'flex' : 'none';
      if (match) visibleCount++;
    });

    // Toggle topic sections so empty ones are hidden
    document.querySelectorAll('#math-catalog-view .calc-topic-section').forEach(sec => {
      if (sec.id === 'math-search-results-section') return;
      if (filterKey === 'all') {
        sec.style.display = '';
      } else {
        const hasVisible = Array.from(sec.querySelectorAll('.feature-big-box')).some(b => b.style.display !== 'none');
        sec.style.display = hasVisible ? '' : 'none';
      }
    });

    const badge = document.getElementById('math-count-badge');
    if (badge) {
      if (filterKey === 'algebra') {
        badge.textContent = `${visibleCount} Algebra & Equation Solvers`;
      } else if (filterKey === 'arithmetic') {
        badge.textContent = `${visibleCount} Arithmetic & Number Solvers`;
      } else if (filterKey === 'cs') {
        badge.textContent = `${visibleCount} Computer Science & Base Solvers`;
      } else if (filterKey === 'scientific') {
        badge.textContent = `${visibleCount} Scientific & Decay Tools`;
      } else if (filterKey === 'theory') {
        badge.textContent = `${visibleCount} Number Theory Tools`;
      } else if (filterKey === 'geometry') {
        badge.textContent = `${visibleCount} Geometry & Trigonometry Tools`;
      } else if (filterKey === 'all') {
        badge.textContent = `${visibleCount} Math & Geometry Solvers`;
      } else {
        badge.textContent = `${visibleCount} Math Solvers`;
      }
    }

    const noResults = document.getElementById('math-no-results');
    if (noResults) {
      noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    }

    if (window.AppRouter && !window.AppRouter.isDispatching) {
      window.AppRouter.onCatalogOpened('math', filterKey !== 'all' ? filterKey : null);
    }
  },
  showCatalog() {
    const catalogView = document.getElementById('math-catalog-view');
    const detailView = document.getElementById('math-detail-view');
    if (catalogView) catalogView.style.display = 'block';
    if (detailView) detailView.style.display = 'none';
    const searchInput = document.getElementById('math-catalog-search');
    if (searchInput && searchInput.value) {
      this.searchCatalog(searchInput.value);
    } else {
      document.querySelectorAll('#math-catalog-view .feature-big-box').forEach(b => b.style.display = 'flex');
      const noResults = document.getElementById('math-no-results');
      if (noResults) noResults.style.display = 'none';
    }
    if (window.AppRouter && !window.AppRouter.isDispatching) {
      window.AppRouter.onCatalogOpened('math');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  searchCatalog(query) {
    const detailView = document.getElementById('math-detail-view');
    const catalogView = document.getElementById('math-catalog-view');
    if (detailView && detailView.style.display !== 'none' && (query || '').trim() !== '') {
      detailView.style.display = 'none';
      if (catalogView) catalogView.style.display = 'block';
    }

    if (window.SuiteSearchEngine) {
      window.SuiteSearchEngine.search('math', query);
    }
  },

  resetSearch() {
    if (window.SuiteSearchEngine) {
      window.SuiteSearchEngine.reset('math');
    } else {
      const input = document.getElementById('math-catalog-search');
      if (input) input.value = '';
    }
  },

  openCalculator(calcId) {
    const catalogView = document.getElementById('math-catalog-view');
    const detailView = document.getElementById('math-detail-view');
    if (catalogView) catalogView.style.display = 'none';
    if (detailView) detailView.style.display = 'block';

    if (window.updateActiveCalculatorTitle) {
      window.updateActiveCalculatorTitle('math', calcId);
    }

    document.querySelectorAll('.math-calc-unit').forEach(panel => {
      panel.style.display = panel.id === calcId ? 'block' : 'none';
    });

    document.querySelectorAll('#math-detail-view .switcher-pill').forEach(pill => {
      pill.classList.toggle('active', pill.dataset.target === calcId);
    });

    const activePill = document.querySelector('#math-detail-view .switcher-pill.active');
    if (activePill) {
      var cont = activePill.closest('.switcher-pill-group');
      if (cont) {
        cont.scrollTo({ left: activePill.offsetLeft - (cont.clientWidth / 2) + (activePill.offsetWidth / 2), behavior: 'auto' });
      }
    }

    if (window.AppRouter && !window.AppRouter.isDispatching) {
      window.AppRouter.onCalculatorOpened(calcId, 'math');
    }

    if (window.SeoGuide) {
      window.SeoGuide.updateGuide(calcId, 'math');
    }

    if (window.scrollToActiveCalculator && !window.__skipCalcScroll) {
      window.scrollToActiveCalculator('math');
    }
  },

  closeCalculator() {
    this.showCatalog();
  },

  showCalculator(calcKey) {
    if (calcKey && calcKey !== 'all') {
      this.openCalculator(calcKey);
    } else {
      this.showCatalog();
    }
  }
};

window.MathCalcs = MathCalcs;
