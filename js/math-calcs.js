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

  // Helper: LCM of two numbers
  lcm(a, b) {
    if (a === 0 || b === 0) return 0;
    return Math.abs(a / this.gcd(a, b)) * Math.abs(b);
  },

  // 1. PERCENTAGE CALCULATORS (3 IN 1)
  calcPercentages() {
    // Case 1: What is X% of Y?
    const p1 = parseFloat(document.getElementById('pct1-p')?.value);
    const y1 = parseFloat(document.getElementById('pct1-y')?.value);
    const res1 = document.getElementById('res-pct-1');
    if (res1) {
      if (!isNaN(p1) && !isNaN(y1)) {
        const val = (p1 / 100) * y1;
        res1.textContent = Math.round(val * 1e6) / 1e6;
      } else {
        res1.textContent = '-';
      }
    }

    // Case 2: X is what % of Y?
    const x2 = parseFloat(document.getElementById('pct2-x')?.value);
    const y2 = parseFloat(document.getElementById('pct2-y')?.value);
    const res2 = document.getElementById('res-pct-2');
    if (res2) {
      if (!isNaN(x2) && !isNaN(y2) && y2 !== 0) {
        const val = (x2 / y2) * 100;
        res2.textContent = `${(Math.round(val * 100) / 100)}%`;
      } else {
        res2.textContent = '-';
      }
    }

    // Case 3: % Increase/Decrease from X to Y
    const x3 = parseFloat(document.getElementById('pct3-x')?.value);
    const y3 = parseFloat(document.getElementById('pct3-y')?.value);
    const res3 = document.getElementById('res-pct-3');
    if (res3) {
      if (!isNaN(x3) && !isNaN(y3) && x3 !== 0) {
        const diff = y3 - x3;
        const pctDiff = (diff / Math.abs(x3)) * 100;
        const rounded = Math.round(pctDiff * 100) / 100;
        const sign = rounded > 0 ? '+' : '';
        const direction = rounded > 0 ? 'Increase ↗' : rounded < 0 ? 'Decrease ↘' : 'No Change';
        res3.textContent = `${sign}${rounded}% (${direction})`;
      } else {
        res3.textContent = '-';
      }
    }
  },

  

  

  // 4. GCD & LCM SOLVER
  calcGcdLcm() {
    const inp = document.getElementById('gcd-input');
    const rawInput = inp ? inp.value : '24, 36, 60';
    const numbers = rawInput
      .split(/[\s,]+/)
      .map(n => parseInt(n.trim(), 10))
      .filter(n => !isNaN(n) && n > 0);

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
      overallGcd = this.gcd(overallGcd, numbers[i]);
      overallLcm = this.lcm(overallLcm, numbers[i]);
    }

    // Prime factorizations
    const factorizations = numbers.map(n => `${n} = ${this.primeFactorString(n)}`).join('<br>');

    if (resGcd) resGcd.textContent = overallGcd;
    if (resLcm) resLcm.textContent = overallLcm.toLocaleString();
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
      .split(/[\s,]+/)
      .map(n => parseFloat(n.trim()))
      .filter(n => !isNaN(n));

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
    const b1 = (b1El ? b1El.value : '1101').trim();
    const b2 = (b2El ? b2El.value : '1011').trim();
    const op = document.getElementById('bin-op')?.value || '+';

    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

    if (!/^[01]+$/.test(b1) || (!/^[01]+$/.test(b2) && op !== 'NOT')) {
      setTxt('res-bin-val', 'Invalid Binary (0 or 1 only)');
      setTxt('res-bin-dec', 'Decimal: —');
      setTxt('res-bin-hex', 'Hex: —');
      setTxt('res-bin-oct', 'Octal: —');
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
    }
  },

  // ========================================================================
  // 11. HEX CALCULATOR (Base 16 Arithmetic & Converter)
  // ========================================================================
  calcHex() {
    const h1El = document.getElementById('hex-val1');
    const h2El = document.getElementById('hex-val2');
    const h1 = (h1El ? h1El.value : '1A3F').trim();
    const h2 = (h2El ? h2El.value : 'B4').trim();
    const op = document.getElementById('hex-op')?.value || '+';

    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

    if (!/^[0-9a-fA-F]+$/.test(h1) || !/^[0-9a-fA-F]+$/.test(h2)) {
      setTxt('res-hex-val', 'Invalid Hex (0–9, A–F)');
      setTxt('res-hex-dec', 'Decimal: —');
      setTxt('res-hex-bin', 'Binary: —');
      setTxt('res-hex-oct', 'Octal: —');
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
          if (n2 === 0n) { setTxt('res-hex-val', 'Division by 0'); return; }
          res = n1 / n2;
          break;
        case '%':
          if (n2 === 0n) { setTxt('res-hex-val', 'Division by 0'); return; }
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

    if (isNaN(x) || x <= 0) {
      setTxt('res-log-val', 'Undefined (x must be > 0)');
      setTxt('res-log-ln', '—');
      setTxt('res-log-10', '—');
      setTxt('res-log-2', '—');
      setTxt('res-log-verify', '—');
      return;
    }
    if (isNaN(base) || base <= 0 || base === 1) {
      setTxt('res-log-val', 'Undefined (base must be > 0 and ≠ 1)');
      return;
    }

    const res = Math.log(x) / Math.log(base);
    const antilog = Math.pow(base, res);

    setTxt('res-log-val', res.toFixed(6));
    setTxt('res-log-ln', `ln(${x}) = ${Math.log(x).toFixed(6)}`);
    setTxt('res-log-10', `log₁₀(${x}) = ${Math.log10(x).toFixed(6)}`);
    setTxt('res-log-2', `log₂(${x}) = ${Math.log2(x).toFixed(6)}`);
    setTxt('res-log-verify', `Verification: ${base.toFixed(2)}^${res.toFixed(4)} = ${antilog.toFixed(4)}`);
  },

  // ========================================================================
  // 14. RATIO CALCULATOR (Proportions, Simplification & Scaling)
  // ========================================================================
  calcRatio() {
    const a = parseFloat(document.getElementById('ratio-a')?.value);
    const b = parseFloat(document.getElementById('ratio-b')?.value);
    const c = parseFloat(document.getElementById('ratio-c')?.value);

    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

    if (isNaN(a) || isNaN(b) || a === 0) {
      setTxt('res-ratio-d', '—');
      setTxt('res-ratio-proportion', 'Enter valid non-zero A and B');
      setTxt('res-ratio-simple', '—');
      setTxt('res-ratio-unit', '—');
      setTxt('res-ratio-decimal', '—');
      return;
    }

    const cVal = isNaN(c) ? 0 : c;
    const d = (b * cVal) / a;

    // Exact decimal-safe ratio simplification
    const scale = 10000;
    const ia = Math.round(a * scale);
    const ib = Math.round(b * scale);
    const gcdVal = this.gcd(ia, ib) || 1;
    const simA = ia / gcdVal;
    const simB = ib / gcdVal;

    setTxt('res-ratio-d', Number(d.toFixed(4)).toString());
    setTxt('res-ratio-proportion', `${a} : ${b} = ${cVal} : ${Number(d.toFixed(4))}`);
    setTxt('res-ratio-simple', `${simA} : ${simB}`);
    setTxt('res-ratio-unit', `1 : ${(b / a).toFixed(4)}`);
    setTxt('res-ratio-decimal', (a / b).toFixed(4));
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
  calcRoot() {
    const x = parseFloat(document.getElementById('root-x')?.value);
    const n = parseInt(document.getElementById('root-n')?.value, 10);

    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

    if (isNaN(x) || isNaN(n) || n <= 0) {
      setTxt('res-root-val', 'Root degree must be ≥ 1');
      setTxt('res-root-simple', '—');
      setTxt('res-root-square', '—');
      setTxt('res-root-cube', '—');
      return;
    }
    if (x < 0 && n % 2 === 0) {
      setTxt('res-root-val', 'Complex Root (even root of negative number)');
      setTxt('res-root-simple', 'Complex');
      setTxt('res-root-square', 'Complex');
      setTxt('res-root-cube', Math.cbrt(x).toFixed(4));
      return;
    }

    const val = x < 0 ? -Math.pow(-x, 1 / n) : (x === 0 ? 0 : Math.pow(x, 1 / n));

    // Simplified radical if n == 2 and integer x
    let simStr = '—';
    if (n === 2 && Number.isInteger(x) && x >= 0) {
      if (x === 0) {
        simStr = '0';
      } else {
        let outside = 1;
        let inside = x;
        let d = 2;
        while (d * d <= inside) {
          if (inside % (d * d) === 0) {
            outside *= d;
            inside /= (d * d);
          } else {
            d++;
          }
        }
        if (inside === 1) simStr = `${outside} (Perfect Square)`;
        else if (outside === 1) simStr = `√${inside} (Irreducible)`;
        else simStr = `${outside}√${inside}`;
      }
    }

    setTxt('res-root-val', val.toFixed(6));
    setTxt('res-root-simple', simStr);
    setTxt('res-root-square', x >= 0 ? Math.sqrt(x).toFixed(4) : 'Complex');
    setTxt('res-root-cube', Math.cbrt(x).toFixed(4));
  },

  // ========================================================================
  // 16. LEAST COMMON MULTIPLE (LCM) CALCULATOR
  // ========================================================================
  calcLCM() {
    const inp = document.getElementById('lcm-input');
    const raw = inp ? inp.value : '12, 18, 30';
    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

    const nums = raw.split(/[\s,]+/).map(n => parseInt(n.trim(), 10)).filter(n => !isNaN(n) && n > 0);
    if (nums.length < 2) {
      setTxt('res-lcm-main', 'Enter ≥ 2 positive integers');
      setTxt('res-lcm-multiples', '—');
      setTxt('res-lcm-factors', '—');
      return;
    }

    let overallLcm = nums[0];
    for (let i = 1; i < nums.length; i++) {
      overallLcm = this.lcm(overallLcm, nums[i]);
    }

    // Common multiples
    const multiples = [1, 2, 3, 4, 5].map(m => (overallLcm * m).toLocaleString()).join(', ');

    setTxt('res-lcm-main', overallLcm.toLocaleString());
    setTxt('res-lcm-multiples', multiples);
    setTxt('res-lcm-factors', nums.map(n => `${n} = ${this.primeFactorString(n)}`).join(' | '));
  },

  // ========================================================================
  // 17. GREATEST COMMON FACTOR (GCF / HCF / GCD) CALCULATOR
  // ========================================================================
  calcGCF() {
    const inp = document.getElementById('gcf-input');
    const raw = inp ? inp.value : '48, 72, 120';
    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

    const nums = raw.split(/[\s,]+/).map(n => parseInt(n.trim(), 10)).filter(n => !isNaN(n) && n > 0);
    if (nums.length < 2) {
      setTxt('res-gcf-main', 'Enter ≥ 2 positive integers');
      setTxt('res-gcf-divisors', '—');
      setTxt('res-gcf-factors', '—');
      return;
    }

    let overallGcf = nums[0];
    for (let i = 1; i < nums.length; i++) {
      overallGcf = this.gcd(overallGcf, nums[i]);
    }

    // Common divisors of overallGcf
    const commonDivs = [];
    for (let i = 1; i <= overallGcf; i++) {
      if (overallGcf % i === 0) commonDivs.push(i);
    }

    setTxt('res-gcf-main', overallGcf);
    setTxt('res-gcf-divisors', commonDivs.join(', '));
    setTxt('res-gcf-factors', nums.map(n => `${n} = ${this.primeFactorString(n)}`).join(' | '));
  },

  // ========================================================================
  // 18. FACTOR CALCULATOR (All Divisors, Pairs, Prime Tree & Live Formulas)
  // ========================================================================
  _factorCopyCache: {
    all: '1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72',
    pairs: '(1 × 72), (2 × 36), (3 × 24), (4 × 18), (6 × 12), (8 × 9)',
    prime: '2³ × 3² (72 = 2 × 2 × 2 × 3 × 3)',
    tree: '72 = 2 × 36 | 36 = 2 × 18 | 18 = 2 × 9 | 9 = 3 × 3'
  },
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
      const fill = isPrime ? '#ECFDF5' : '#EFF6FF';
      const stroke = isPrime ? '#10B981' : '#2563EB';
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

      edges.push(`<line x1="${curX}" y1="${curY}" x2="${lx}" y2="${ny}" stroke="#93C5FD" stroke-width="2.2"/>`);
      edges.push(`<line x1="${curX}" y1="${curY}" x2="${rx}" y2="${ny}" stroke="#93C5FD" stroke-width="2.2"/>`);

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
    const pairPlug = document.getElementById('factor-pair-formula-plug');
    const tauPlug = document.getElementById('factor-tau-plug');
    const sigmaPlug = document.getElementById('factor-sigma-plug');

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

    if (pairPlug) {
      const sampleIdx = Math.min(Math.max(0, pairCount - 2), pairCount - 1);
      const a = posFactors[sampleIdx] || 1;
      const b = n / a;
      pairPlug.innerHTML = `For <strong>N = ${n.toLocaleString()}</strong>, testing <code>a = ${a.toLocaleString()}</code> gives remainder <code>0</code> and <code>b = ${n.toLocaleString()} &divide; ${a.toLocaleString()} = ${b.toLocaleString()}</code>, producing the factor pair <code>(${a.toLocaleString()} &times; ${b.toLocaleString()})</code>.`;
    }

    if (tauPlug) {
      if (n === 1) {
        tauPlug.innerHTML = '<strong>Live Plug-In:</strong> <code>1</code> has no prime factors (empty product), so <code>&tau;(1) = 1 factor</code>.';
      } else {
        const primePowStr = groups.map(g => `${g.prime}${g.exp > 1 ? this.toSuperscript(g.exp) : '¹'}`).join(' &times; ');
        const terms = groups.map(g => `(${g.exp} + 1)`).join('');
        const vals = groups.map(g => g.exp + 1).join(' &times; ');
        tauPlug.innerHTML = `<strong>Live Plug-In:</strong> <code>${n.toLocaleString()} = ${primePowStr}</code> &rArr; <code>${terms} = ${groups.length > 1 ? vals + ' = ' : ''}${posFactors.length} factors</code>.`;
      }
    }

    if (sigmaPlug) {
      if (n === 1) {
        sigmaPlug.innerHTML = '<strong>Live Plug-In:</strong> The only positive divisor of <code>1</code> is <code>1</code>, so <code>&sigma;(1) = 1</code>.';
      } else {
        const fracParts = groups.map(g =>
          `<span class="factor-frac"><span class="factor-frac-num">${g.prime}${this.toSuperscript(g.exp + 1)} &minus; 1</span><span class="factor-frac-den">${g.prime} &minus; 1</span></span>`
        ).join(' &times; ');
        const factorSums = groups.map(g => (Math.pow(g.prime, g.exp + 1) - 1) / (g.prime - 1));
        const prodLine = factorSums.length > 1 ? `${factorSums.map(v => v.toLocaleString()).join(' &times; ')} = ` : '';
        sigmaPlug.innerHTML = `<strong>Live Plug-In:</strong> ${fracParts} = <code>${prodLine}${sumPos.toLocaleString()}</code>.`;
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

  loadFactorFromTable(val) {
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
    setTxt('res-factor-count', '—');
    setTxt('res-factor-main', msg);
    const pairsEl = document.getElementById('res-factor-pairs');
    if (pairsEl) pairsEl.innerHTML = '<span class="factor-pair-pill">—</span>';
    setTxt('res-factor-prime', '—');
    setTxt('res-factor-prime-expanded', '—');
    setTxt('res-factor-sum', '—');
    setTxt('prop-factor-prime', '—');
    setTxt('prop-factor-square', '—');
    setTxt('prop-factor-proper-sum', '—');
    setTxt('prop-factor-prime-count', '—');
    setTxt('factor-tree-node-info', 'Enter a non-zero integer to inspect tree nodes');
    const treeWrap = document.getElementById('factor-tree-svg-wrap');
    if (treeWrap) treeWrap.innerHTML = '<div style="padding:1.2rem; color:#64748b; font-size:0.86rem; font-weight:600;">Enter a valid non-zero integer to generate the Prime Factor Tree diagram.</div>';
    setTxt('factor-trial-summary', 'Enter a valid non-zero integer to view trial-division steps.');
    const trialSteps = document.getElementById('factor-trial-steps');
    if (trialSteps) trialSteps.innerHTML = '<span class="factor-trial-step-pill">—</span>';
    setTxt('factor-pair-formula-plug', 'Awaiting valid integer.');
    setTxt('factor-tau-plug', 'Awaiting valid integer.');
    setTxt('factor-sigma-plug', 'Awaiting valid integer.');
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
    const raw = (inp ? inp.value : '72').trim();
    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

    document.querySelectorAll('.factor-sample-pill').forEach(p => {
      p.classList.toggle('active', raw !== '' && p.dataset.sample === raw);
    });

    if (!raw) {
      if (inp) inp.classList.remove('is-invalid');
      if (errEl) {
        errEl.textContent = 'Enter a non-zero integer up to ±10,000,000 (e.g., 72).';
        errEl.classList.remove('is-error');
      }
      this.setFactorEmptyState('Enter a whole integer above to view all factors.');
      return;
    }

    if (!/^-?\d+$/.test(raw)) {
      if (inp) inp.classList.add('is-invalid');
      if (errEl) {
        errEl.textContent = 'Please enter a valid whole integer without decimals or letters (e.g., 72 or -72).';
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

    // Left Panel: Quick Number Properties
    setTxt('prop-factor-prime', isUnit ? 'No (Unit)' : (isPrime ? 'Yes (Prime)' : 'No (Composite)'));
    setTxt('prop-factor-square', isPerfectSquare ? `Yes (${sqrtInt.toLocaleString()} × ${sqrtInt.toLocaleString()})` : 'No');
    setTxt('prop-factor-proper-sum', properSum.toLocaleString());
    setTxt('prop-factor-prime-count', isUnit ? '0' : `${expanded.length} (${groups.length} distinct)`);

    // Right Panel: Primary Classification Card (No nested parentheses)
    const pillEl = document.getElementById('res-factor-class-pill');
    if (isUnit) {
      setTxt('res-factor-type', 'Neither Prime nor Composite');
      if (pillEl) {
        pillEl.textContent = 'Unit (Only 1 positive divisor)';
        pillEl.className = 'factor-sub-pill is-unit';
      }
    } else if (isPrime) {
      setTxt('res-factor-type', 'Prime Number');
      if (pillEl) {
        pillEl.textContent = 'Divisible only by 1 and itself';
        pillEl.className = 'factor-sub-pill is-prime';
      }
    } else {
      setTxt('res-factor-type', 'Composite Number');
      if (pillEl) {
        pillEl.className = 'factor-sub-pill';
        if (properSum === n) {
          pillEl.textContent = 'Perfect Number (Sum of proper divisors = N)';
        } else if (properSum > n) {
          pillEl.textContent = 'Abundant Number (Sum of proper divisors > N)';
        } else {
          pillEl.textContent = 'Deficient Number (Sum of proper divisors < N)';
        }
      }
    }

    // All Divisors block
    const allFactorsList = includeNeg
      ? [...posFactors.slice().reverse().map(f => -f), ...posFactors]
      : posFactors;
    const allFactorsText = allFactorsList.join(', ');
    setTxt('lbl-factor-main', includeNeg ? 'All Factors (Positive & Negative)' : 'All Positive Divisors');
    setTxt('res-factor-main', allFactorsText);
    setTxt(
      'res-factor-count',
      includeNeg
        ? `${allFactorsList.length} total divisors (${posFactors.length} positive + ${posFactors.length} negative)`
        : `${posFactors.length} total positive ${posFactors.length === 1 ? 'divisor' : 'divisors'}`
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
    setTxt('res-factor-prime', expStr);
    setTxt('res-factor-prime-expanded', expandedStr);
    setTxt('res-factor-sum', sumPos.toLocaleString());

    // Visual Prime Factor Tree SVG
    const treeText = this.renderFactorTreeSvg(n, isNegativeInput);

    // Live Formulas & Step-by-Step Working
    this.updateFactorFormulas(n, posFactors, groups, sumPos);

    this._factorCopyCache = {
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
    const raw = (el ? el.value : '1234500').trim();
    const setTxt = (id, txt) => { const el2 = document.getElementById(id); if (el2) el2.textContent = txt; };

    const num = Number(raw);
    if (!raw || isNaN(num) || !isFinite(num)) {
      setTxt('res-scin-main', 'Invalid Number');
      setTxt('res-scin-e', '—');
      setTxt('res-scin-eng', '—');
      setTxt('res-scin-standard', '—');
      return;
    }

    const expStr = num.toExponential();
    const parts = expStr.split('e');
    const coeff = parseFloat(parts[0]).toFixed(4);
    const exp = parseInt(parts[1], 10);

    // Engineering notation (exponent multiple of 3)
    const engExp = num === 0 ? 0 : Math.floor(exp / 3) * 3;
    const engCoeff = num === 0 ? 0 : num / Math.pow(10, engExp);

    setTxt('res-scin-main', `${coeff} × 10^${exp}`);
    setTxt('res-scin-e', `${coeff}e${exp >= 0 ? '+' : ''}${exp}`);
    setTxt('res-scin-eng', `${engCoeff.toFixed(4)} × 10^${engExp}`);
    setTxt('res-scin-standard', num.toLocaleString('en-US', { maximumFractionDigits: 10 }));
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

  // 23. Slope Calculator
  calcSlope() {
    const x1 = parseFloat(document.getElementById('slope-x1')?.value);
    const y1 = parseFloat(document.getElementById('slope-y1')?.value);
    const x2 = parseFloat(document.getElementById('slope-x2')?.value);
    const y2 = parseFloat(document.getElementById('slope-y2')?.value);

    const banner = document.getElementById('slope-banner');
    const stepBox = document.getElementById('slope-step-box');
    const elSlope = document.getElementById('res-slope-m');
    const elEq = document.getElementById('res-slope-eq');
    const elStd = document.getElementById('res-slope-standard');
    const elAngle = document.getElementById('res-slope-angle');
    const elGrade = document.getElementById('res-slope-grade');
    const elPerp = document.getElementById('res-slope-perp');
    const elDist = document.getElementById('res-slope-dist');

    if (isNaN(x1) || isNaN(y1) || isNaN(x2) || isNaN(y2)) {
      if (banner) {
        banner.className = 'equation-preview-box error';
        banner.textContent = '⚠️ Please enter valid numeric coordinates for both points.';
      }
      return;
    }

    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;

    // Coincident points
    if (Math.abs(dx) < 1e-9 && Math.abs(dy) < 1e-9) {
      if (banner) {
        banner.className = 'equation-preview-box error';
        banner.textContent = `⚠️ Coincident Points: (${x1}, ${y1}) and (${x2}, ${y2}) are the identical point. Infinite lines pass through a single point.`;
      }
      if (elSlope) elSlope.textContent = 'Undefined (Single Point)';
      if (elEq) elEq.textContent = `Point (${x1}, ${y1})`;
      if (elStd) elStd.textContent = '—';
      if (elAngle) elAngle.textContent = '—';
      if (elGrade) elGrade.textContent = '—';
      if (elPerp) elPerp.textContent = '—';
      if (elDist) elDist.textContent = 'd = 0.0000';
      if (stepBox) stepBox.textContent = 'Distance between points is zero. Please specify two distinct coordinates.';
      return;
    }

    // Vertical line
    if (Math.abs(dx) < 1e-9) {
      if (banner) {
        banner.className = 'equation-preview-box';
        banner.innerHTML = `Vertical Line through x = ${x1} &nbsp;|&nbsp; Δx = 0, Δy = ${dy.toFixed(2)}`;
      }
      if (elSlope) elSlope.textContent = 'Undefined (Vertical, ∞)';
      if (elEq) elEq.textContent = `x = ${x1}`;
      if (elStd) elStd.textContent = `x = ${x1}`;
      if (elAngle) elAngle.textContent = '90.00° (π/2 rad)';
      if (elGrade) elGrade.textContent = 'Undefined (Vertical)';
      if (elPerp) elPerp.textContent = '0.0000 (Horizontal Line y = c)';
      if (elDist) elDist.textContent = `d = ${Math.abs(dy).toFixed(4)} | M(${midX.toFixed(2)}, ${midY.toFixed(2)})`;
      if (stepBox) stepBox.innerHTML = `Vertical line at x = ${x1}. Division by zero Δy/0 yields undefined slope. Perpendicular line is horizontal with slope 0.`;
      return;
    }

    // Horizontal line
    if (Math.abs(dy) < 1e-9) {
      if (banner) {
        banner.className = 'equation-preview-box';
        banner.innerHTML = `Horizontal Line y = ${y1} &nbsp;|&nbsp; Slope m = 0.0000`;
      }
      if (elSlope) elSlope.textContent = '0.0000 (Horizontal)';
      if (elEq) elEq.textContent = `y = ${y1}`;
      if (elStd) elStd.textContent = `y = ${y1}`;
      if (elAngle) elAngle.textContent = '0.00° (0 rad)';
      if (elGrade) elGrade.textContent = '0.00%';
      if (elPerp) elPerp.textContent = 'Undefined (Vertical Line x = c)';
      if (elDist) elDist.textContent = `d = ${Math.abs(dx).toFixed(4)} | M(${midX.toFixed(2)}, ${midY.toFixed(2)})`;
      if (stepBox) stepBox.innerHTML = `Horizontal line at y = ${y1}. Rise Δy is zero, slope m = 0. Perpendicular line is vertical.`;
      return;
    }

    // General line
    const m = dy / dx;
    const b = y1 - m * x1;
    const angleDeg = Math.atan(m) * (180 / Math.PI);
    const gradePct = m * 100;
    const perpSlope = -1 / m;

    // Helper for GCD to format exact fraction and standard form
    const getGcd = (u, v) => {
      u = Math.abs(Math.round(u));
      v = Math.abs(Math.round(v));
      while (v) { const t = v; v = u % v; u = t; }
      return u || 1;
    };
    const fNum = Math.round(dy * 1000);
    const fDen = Math.round(dx * 1000);
    const fGcd = getGcd(fNum, fDen);
    const simpNum = Math.round(fNum / fGcd);
    const simpDen = Math.round(fDen / fGcd);
    const fractionStr = Math.abs(simpDen) === 1 ? `${simpNum}` : `${simpNum}/${simpDen}`;

    const bSign = b >= 0 ? `+ ${b.toFixed(4)}` : `- ${Math.abs(b).toFixed(4)}`;
    const eq = `y = ${m.toFixed(4)}x ${Math.abs(b) > 1e-5 ? bSign : ''}`;

    // Standard Form Ax + By = C
    let A = Math.round(m * 1000);
    let B = -1000;
    let C = -Math.round(b * 1000);
    const gStd = getGcd(getGcd(A, B), C);
    A = Math.round(A / gStd);
    B = Math.round(B / gStd);
    C = Math.round(C / gStd);
    if (A < 0 || (A === 0 && B < 0)) { A = -A; B = -B; C = -C; }
    const stdBSign = B >= 0 ? `+ ${B === 1 ? '' : B}` : `- ${Math.abs(B) === 1 ? '' : Math.abs(B)}`;
    const stdForm = `${A === 1 ? '' : (A === 0 ? '' : A)}x ${stdBSign}y = ${C}`;

    if (banner) {
      banner.className = 'equation-preview-box';
      banner.innerHTML = `m = (y₂ - y₁) / (x₂ - x₁) = (${y2} - ${y1}) / (${x2} - ${x1}) = <strong>${m.toFixed(4)}</strong>`;
    }
    if (elSlope) elSlope.textContent = `${m.toFixed(4)} (${fractionStr})`;
    if (elEq) elEq.textContent = eq;
    if (elStd) elStd.textContent = stdForm;
    if (elAngle) elAngle.textContent = `${angleDeg.toFixed(2)}°`;
    if (elGrade) elGrade.textContent = `${gradePct.toFixed(2)}%`;
    if (elPerp) elPerp.textContent = perpSlope.toFixed(4);
    if (elDist) elDist.textContent = `d = ${dist.toFixed(4)} | M(${midX.toFixed(2)}, ${midY.toFixed(2)})`;
    if (stepBox) {
      stepBox.innerHTML = `<strong>Step-by-step:</strong> Rise Δy = ${dy.toFixed(2)}, Run Δx = ${dx.toFixed(2)}. Slope m = ${fractionStr} = ${m.toFixed(4)}. Y-intercept b = ${b.toFixed(4)}.`;
    }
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
      document.getElementById(id)?.addEventListener('input', () => this.calcPercentages());
    });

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
        cont.scrollTo({ left: activePill.offsetLeft - (cont.clientWidth / 2) + (activePill.offsetWidth / 2), behavior: 'smooth' });
      }
    }

    if (window.AppRouter && !window.AppRouter.isDispatching) {
      window.AppRouter.onCalculatorOpened(calcId, 'math');
    }

    if (window.SeoGuide) {
      window.SeoGuide.updateGuide(calcId, 'math');
    }

    if (window.scrollToActiveCalculator) { window.scrollToActiveCalculator('math'); } else { window.scrollTo({ top: 0, behavior: 'smooth' }); }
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
