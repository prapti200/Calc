/* Numzyra reports. Capture the active calculation once and share the same
   snapshot between the preview, clipboard, print view and downloadable PDF. */
(function () {
  'use strict';

  const $ = (root, selector) => root?.querySelector(selector);
  const all = (root, selector) => Array.from(root.querySelectorAll(selector));
  const visible = el => {
    for (let node = el; node && node !== document.body; node = node.parentElement) {
      if (node.hidden || node.style.display === 'none' || node.classList.contains('calc-search-hidden')) return false;
    }
    return !!el;
  };
  const clean = value => String(value ?? '')
    .replace(/[\p{Extended_Pictographic}\p{Regional_Indicator}\p{Emoji_Modifier}\uFE0E\uFE0F\u200D\u20E3\u2713\u2714]/gu, '')
    .replace(/\s+/g, ' ').replace(/\(\s+\)/g, '').replace(/\( +/g,'(').trim();
  const text = el => clean(el?.textContent);
  const row = (label, value) => ({ label: clean(label).replace(/:$/, ''), value: clean(value) });
  const rows = pairs => pairs.map(pair => row(...pair)).filter(item => item.label && item.value);
  const categories = { financial: 'Finance', fitness: 'Health & fitness', math: 'Mathematics', other: 'Everyday', standard: 'Mathematics' };
  const titles = {
    'sec-lcm-calc': 'Least common multiple',
    'sec-gcd-calc': 'Greatest common divisor and least common multiple',
    'sec-gcf-calc': 'Greatest common factor',
    'box-std-mode': 'Standard calculator',
    'box-sci-mode': 'Scientific calculator',
    'sec-sci-calc': 'Scientific expression'
  };

  const labels = {
    'pct1-p': 'Percentage (%)', 'pct1-y': 'Number', 'pct2-x': 'Part', 'pct2-y': 'Total',
    'pct3-x': 'Original value', 'pct3-y': 'New value',
    'factor-include-neg': 'Include negative factors', 'factor-n': 'Number',
    'ratio-a': 'First term (A)', 'ratio-b': 'Second term (B)', 'ratio-c': 'Third term (C)',
    'pw-pre-height-ft': 'Height (feet)', 'bsa-height-ft': 'Height (feet)',
    'fc-roundtrip': 'Round trip', 'fc-passengers': 'Passengers', 'inf-amount': 'Amount',
    'period-cycle-len': 'Cycle length (days)', 'period-bleed-len': 'Period length (days)',
    'stair-target-riser': 'Target riser height (inches)', 'stair-tread': 'Tread depth (inches)',
    'sal-basic-pct-range': 'Basic pay (% of CTC)', 'sal-variable-range': 'Variable pay (%)',
    'adp-401k-range': '401(k) contribution (%)', 'cpc-fitment-range': 'Fitment factor',
    'adp-gross-input': 'Annual gross pay', 'adp-insurance-check': 'Health insurance per check',
    'heloc-draw-amount': 'Amount borrowed', 'heloc-extra-payment': 'Extra principal per month',
    'heloc-repay-years': 'Repayment period', 'heloc-draw-years': 'Interest-only period',
    'res-sal-inhand-monthly': 'Monthly take-home pay', 'res-adp-net-check': 'Take-home pay per check',
    'res-cpc-revised-basic': 'Revised monthly basic pay',
    'res-lcm-main': 'Least common multiple (LCM)', 'res-lcm-multiples': 'First five common multiples',
    'res-grade-target-stat': 'Target grade', 'res-stats-mean': 'Mean', 'res-slope-m': 'Slope',
    'res-sci-val': 'Result', 'res-gpa-val': 'Weighted GPA'
  };

  const choices = {
    '.sal-mode-tab': 'Calculation', '.sal-hra-pill': 'HRA category', '.sal-epf-pill': 'EPF contribution',
    '.sal-pt-pill': 'Professional tax', '.sal-regime-pill': 'Tax regime', '.adp-freq-pill': 'Pay frequency',
    '.cpc-hra-pill': 'HRA category', '.bf-gender-pill': 'Sex', '.pw-type-btn': 'Pregnancy type',
    '.inf-mode-btn': 'Calculation', '.heloc-tab-btn': 'Calculation', '.sci-angle-btn': 'Angle unit',
    '.slope-mode-tab': 'Calculation'
  };
  const units = {
    'loan-years': 'years', 'loan-rate': '%', 'heloc-rate': '%', 'heloc-draw-years': 'years',
    'heloc-repay-years': 'years', 'heloc-max-cltv': '%', 'prot-weight': 'kg', 'prot-weight-lbs': 'lb',
    'bsa-weight': 'kg', 'bsa-weight-lbs': 'lb', 'bsa-height': 'cm', 'bf-age': 'years',
    'adp-gross-input': '$', 'adp-insurance-check': '$', 'sal-ctc-input': '₹', 'cpc-basic-input': '₹',
    'ov-luteal-len': 'days', 'pw-week': 'weeks'
  };

  function inputRows(panel) {
    const inputs = [];
    const get = selector => $(panel, selector);
    for (const [selector, label] of Object.entries(choices)) {
      const active = get(selector + '.active');
      if (visible(active)) {
        const parts = Array.from(active.childNodes, node => text(node)).filter(Boolean);
        inputs.push(row(label, parts.join(' · ')));
      }
    }
    if (panel.id === 'sec-bf-calc') inputs.push(row('Method', text(get('#res-bf-method-label')).replace(/[()]/g, '')));
    if (panel.id === 'sec-gpa-calc') {
      return all(panel, '.course-row').map((course, i) => {
        const title = $(course, '.course-name')?.value.trim() || 'Course ' + (i + 1);
        const input = $(course, '.course-grade');
        const grade = input.tagName === 'SELECT' ? text(input.selectedOptions[0]) : input.value;
        const credits = $(course, '.course-credits')?.value;
        return row(title, grade + ', ' + credits + (credits === '1' ? ' credit' : ' credits'));
      });
    }
    if (visible(get('#grade-weighted-inputs'))) {
      return all(panel, '#grade-category-list > div').map((group, i) => {
        const [name, weight, score] = all(group, 'input').map(el => el.value);
        return row(name || `Category ${i + 1}`, `${score}% score, ${weight}% weight`);
      });
    }
    for (const field of all(panel, 'input, select, textarea')) {
      const id = field.id;
      if (!visible(field) || field.disabled || field.readOnly || field.type === 'hidden') continue;
      if (field.type === 'range' && !labels[id]) continue; // Linked sliders repeat the numeric field.
      if (['us-state-tax-preset', 'grade-target-preset', 'density-preset'].includes(id)) continue;
      if (field.type === 'radio' && !field.checked) continue;
      const label = labels[id] || text(field.labels?.[0]) || field.getAttribute('aria-label') || field.placeholder;
      if (!label || label.includes('(Solved)')) continue;
      let value = field.value.trim();
      if (field.tagName === 'SELECT') value = text(field.selectedOptions[0]);
      if (field.type === 'checkbox') value = field.checked ? 'Yes' : 'No';
      if (!value) continue;
      if (field.type === 'number') {
        const affix = text($(field.closest('.input-with-affix'), '.affix'));
        const unit = units[id] || text(get('#' + id + '-unit-label')) ||
          (id.startsWith('bra-') ? text(get('.bra-unit-label')) : '') || affix;
        if (unit && /[$£₹€¥]/.test(unit)) {
          const amount = Number(value).toLocaleString(unit === '₹' ? 'en-IN' : 'en-US', { maximumFractionDigits: 12 });
          value = unit + amount;
        } else if (unit && !label.toLowerCase().includes('(' + unit.toLowerCase() + ')') && !label.includes('(%)')) {
          value += (unit === '%' ? '' : ' ') + unit;
        }
      }
      inputs.push(row(label, value));
    }
    return inputs;
  }

  function outputRows(panel) {
    const result = [];
    for (const box of all(panel, '.result-card-primary, .result-highlight-card, .stat-box').filter(visible)) {
      const label = $(box, '.result-label, .stat-box-label');
      const value = $(box, '.result-value-huge, .result-value-large, .stat-box-val');
      if (!visible(value) || !text(value)) continue;
      const name = labels[value.id] || text(label);
      const pairs = all(value, '.factor-pair-pill');
      let content = pairs.length ? pairs.map(text).join(', ') : text(value);
      if (/^res-(bin|hex|hl)-/.test(value.id)) content = content.replace(/^[^:]+:\s*/, '');
      if (value.id === 'res-stair-angle') content = content.split(' (')[0];
      if (value.id === 'res-vol-value' && /^[\d.,]+$/.test(content)) content += ' m³';
      if (value.id === 'res-area-val' && /^[\d.,]+$/.test(content)) content += ' m²';
      if (name && !/^[—–-]$/.test(content)) result.push(row(name, content));
    }
    return result;
  }

  // Preserve exponents as real text in the clipboard and the PDF.
  const powers = expr => expr.replace(/\^(\d+)/g, (_, exponent) =>
    Array.from(exponent, n => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(n)]).join(''));
  function numberTheory(panel, report) {
    const lcm = panel.id === 'sec-lcm-calc';
    const factors = $(panel, '#res-lcm-factors, #res-gcf-factors, #res-gcd-factors');
    if (!factors) return;
    const lines = Array.from(factors.childNodes, el => el.nodeName === 'BR' ? ' | ' : el.textContent).join('');
    const breakdown = lines.split(/\s*\|\s*/).map(item => item.split(/\s*=\s*/)).filter(pair => pair.length === 2);
    if (!breakdown.length) return;
    report.details = report.details.filter(r => !/factorization/i.test(r.label));
    report.extra.push({ title: 'Prime factorization', rows: breakdown.map(([n, expr]) => row(n, powers(expr))) });
    if (!lcm) return;
    const highest = new Map();
    for (const [, expr] of breakdown) {
      for (const term of expr.split('×')) {
        const [prime, exp = 1] = term.trim().split('^').map(Number);
        if (prime > 1) highest.set(prime, Math.max(exp, highest.get(prime) || 0));
      }
    }
    const product = [...highest].sort(([a], [b]) => a - b).map(([base, exponent]) =>
      exponent === 1 ? String(base) : powers(base + '^' + exponent)).join(' × ');
    if (!report.primaryResult) return;
    report.method = product
      ? ['Take the highest power of each prime that occurs in the inputs, then multiply those powers.',
         `LCM = ${product} = ${report.primaryResult.value}`]
      : ['All the inputs are 1, so their least common multiple is 1.'];
  }

  function salary(panel, report) {
    const current = all(panel, '.sal-mode-view').find(visible);
    const value = id => text($(current, '#' + id));
    const config = {
      'sal-view-inhand': [
        ['Annual take-home pay','res-sal-inhand-annual'], ['Monthly gross pay','res-sal-gross-monthly'],
        ['Monthly tax','res-sal-tax-monthly'], ['Monthly deductions','res-sal-deductions-monthly'], ['Monthly EPF','res-sal-epf-monthly']
      ],
      'sal-view-adp': [
        ['Annual take-home pay','res-adp-net-annual'], ['Gross pay','res-adp-gross-check'],
        ['Deductions','res-adp-deductions-check'], ['FICA','res-adp-fica-check'], ['Pre-tax deductions','res-adp-pretax-check']
      ],
      'sal-view-cpc': [
        ['Estimated gross pay','res-cpc-gross'], ['House rent allowance','res-cpc-hra'],
        ['Transport allowance','res-cpc-ta'], ['7th CPC total','res-cpc-7th-total']
      ]
    };
    report.details = rows((config[current?.id] || []).map(([label, id]) => [label, value(id)]));
    report.method = [current?.id === 'sal-view-cpc'
      ? 'Revised basic pay = Current basic pay × Fitment factor'
      : 'Take-home pay = Gross pay − Taxes − Other deductions'];
  }

  function bodyFat(panel, report) {
    const read = id => text($(panel, '#res-bf-' + id));
    report.primaryResult = row('Estimated body fat', read('val'));
    report.details = rows([
      ['Category', read('category-badge')], ['Fat mass', read('fatmass')], ['Lean mass', read('leanmass')],
      [read('secondary-label'), read('secondary-val')], ['BMI', read('bmi-quick')]
    ]);
    const female = !!$(panel, '#bf-gender-female.active');
    report.method = $(panel, '#bf-method-bmi.active')
      ? [`Body fat (%) = 1.20 × BMI + 0.23 × Age − ${female ? '5.4' : '16.2'}`]
      : ['U.S. Navy method using measurements in centimeters.', female
        ? '495 / [1.29579 − 0.35004 × log₁₀(waist + hip − neck) + 0.221 × log₁₀(height)] − 450'
        : '495 / [1.0324 − 0.19077 × log₁₀(waist − neck) + 0.15456 × log₁₀(height)] − 450'];
    if (visible($(panel, '#bf-validation-alert'))) report.problem = text($(panel, '#bf-validation-msg'));
  }


  function collect() {
    const view = document.querySelector('.view-section.active');
    if (!view) return null;
    const keypad = view.id === 'view-standard';
    const panel = keypad ? $(view, '#calc-machine') : all(view, '.calc-panel[id]').find(visible);
    if (!panel) return null;
    const scientific = keypad && !!$(view, '#box-sci-mode.active');
    const id = keypad ? (scientific ? 'box-sci-mode' : 'box-std-mode') : panel.id;
    const entry = window.SeoGuide?.CALC_SEO_RUNTIME?.[id] || window.AppRouter?.pages?.[id] || {};
    const title = clean(titles[id] || entry.name || text($(view, '.calc-active-main-title')));
    const date = new Date();
    const path = entry.canonicalPath || entry.path || location.pathname;
    const read = id => text($(panel, '#' + id));
    const get = selector => $(panel, selector);
    const output = outputRows(panel);
    const formula = text(get('.equation-preview-box')) || entry.formulaExpr || '';
    const section = view.id.replace('view-', '');
    const data = {
      id, title, category: categories[section] || 'Calculator',
      timestamp: date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) + '  ·  ' +
        date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      url: 'https://numzyra.com' + path,
      filename: 'Numzyra-' + (path.split('/').pop() || 'report') + '.pdf',
      inputs: inputRows(panel), primaryResult: output.shift(), details: output, extra: [],
      method: formula.split(/\s+\|\s+/).filter(Boolean)
    };

    if (keypad) {
      const expression = read('calc-expression').replace(/=\s*$/, '').trim();
      const calc = window.stdCalc;
      const angle = calc?.justEvaluated ? calc.resultAngle : calc?.angleMode;
      data.primaryResult = row('Display', read('calc-current-input'));
      data.inputs = rows([['Expression', expression || 'Direct entry'],
        ['Angle unit', scientific ? angle || text(get('[data-angle][aria-pressed="true"]')) : ''],
        ['Memory', window.stdCalc?.memory || '']]);
      data.method = [];
      // History may include other work. Include it only when requested in the preview.
      data.history = (window.stdCalc?.history || []).slice(0, 5)
        .map(h => row(h.expr || h.expression, h.result ?? h.res)).filter(r => r.label && r.value);
    } else if (id === 'sec-gpa-calc') {
      const scale = get('[name="gpa-scale"]:checked').value;
      const problem = read('gpa-error');
      if (problem || !data.primaryResult) {
        data.problem = problem || 'Enter a grade and credits for each course.';
      } else {
        data.primaryResult.label = 'Weighted GPA (' + scale + '-point scale)';
        data.method = [
          'Multiply each grade point value by its credits. Divide the sum by the total credits.',
          `GPA = ${read('res-gpa-quality')} / ${read('res-gpa-credits')} = ${data.primaryResult.value} out of ${scale}`
        ];
      }
    } else if (id === 'sec-bf-calc') {
      bodyFat(panel, data);
    } else if (id === 'sec-salary-calc') {
      salary(panel, data);
    } else if (id === 'sec-heloc-calc') {
      if (visible(get('#heloc-inputs-equity'))) {
        data.primaryResult = row('Maximum credit line', read('res-heloc-max-line'));
        data.details = [row('Home equity', read('res-heloc-equity'))];
        data.method = ['Credit limit = Home value × Combined loan-to-value limit − Mortgage balance'];
      } else {
        data.primaryResult = row('Monthly repayment', read('res-heloc-repay-payment'));
        data.details = rows([['Monthly draw payment', read('res-heloc-draw-payment')],
          ['Change at repayment', read('res-heloc-shock')], ['Total interest', read('res-heloc-total-interest')],
          ['Total cost', read('res-heloc-total-cost')]]);
      }
    } else if (id === 'sec-pct-calc') {
      const groups = ['Percentage of a number', 'One number as a percentage of another', 'Percentage change']
        .map((label, index) => row(label, read('res-pct-' + (index + 1))));
      data.primaryResult = groups.shift();
      data.details = groups;
      data.method = ['Percentage of a number = Percentage × Number / 100',
        'Percentage share = Part / Total × 100', 'Percentage change = (New value − Original value) / |Original value| × 100'];
    } else if (id === 'sec-factor-calc') {
      data.primaryResult = row('Classification', read('res-factor-type'));
      data.details.unshift(...rows([['Number type', read('res-factor-class-pill')], ['Positive factors', read('res-factor-count')]]));
      const steps = window.MathCalcs?._lastFactorTreeSteps;
      if (steps?.length && Number(get('#factor-n').value) === window.MathCalcs._lastFactorN) {
        data.extra.push({title: 'Factor tree', rows: steps.map(s => row(s.parent, `${s.left} × ${s.right}`))});
      }
    } else if (id === 'sec-stats-calc') {
      const mean = data.details.find(r => r.label === 'Mean');
      if (mean) {
        data.details = [data.primaryResult, ...data.details.filter(r => r !== mean)];
        data.primaryResult = mean;
      }
      data.method = ['Mean = Sum of the data / Number of values', 'Sample standard deviation = √[Σ(xᵢ − mean)² / (n − 1)]'];
    } else if (['sec-lcm-calc','sec-gcf-calc','sec-gcd-calc'].includes(id)) {
      numberTheory(panel, data);
    } else if (id === 'sec-grade-calc' && visible(get('#grade-weighted-inputs'))) {
      data.details = rows([['Total weight', read('res-grade-impact')], ['Points earned', read('res-grade-locked')], ['Highest possible grade', read('res-grade-max')]]);
      data.method = ['Weighted average = Sum of (Score × Weight) / Sum of weights'];
    } else if (id === 'sec-slope-calc' && visible(get('#slope-point2-card'))) {
      data.details.unshift(...rows([['Second point, forward',read('res-slope2-fwd')],['Second point, backward', read('res-slope2-bwd')]]));
    } else if (id === 'sec-sci-calc') {
      data.method = [read('res-sci-steps').replace(/^Evaluated:\s*/, '')];
      data.details = rows([['Scientific notation', read('res-sci-alt').replace(/^Scientific:\s*/, '').split('|')[0]]]);
    } else if (id === 'sec-hex-calc' || id === 'sec-binary-calc') {
      const decimal = read(id === 'sec-hex-calc' ? 'res-hex-dec' : 'res-bin-dec');
      data.details.unshift(...rows([['Decimal', decimal.replace(/^Decimal:\s*/, '')]]));
    } else if (id === 'sec-root-calc') {
      const exact = read('res-root-simple');
      if (exact && exact !== '—') data.details.unshift(row('Simplified form', exact));
    } else if (id === 'sec-half-life-calc') {
      data.details.unshift(...rows([['Remaining share', read('res-hl-pct').replace(/ remaining$/, '')]]));
    } else if (id === 'sec-stair-calc') {
      data.method = ['Risers = Total rise / Target riser height, rounded to the nearest whole number',
        'Stringer length = √(Total rise² + Total run²)'];
    } else if (id === 'sec-gravel-calc') {
      data.method = ['Volume (yd³) = Length (ft) × Width (ft) × Depth (in) / 324', 'Weight = Volume × Material density'];
    } else if (id === 'sec-inflation-calc') {
      data.method = [get('.inf-mode-btn.active')?.dataset.mode === 'backward'
        ? 'Past value = Current amount / (1 + Annual inflation rate)ⁿ'
        : 'Future cost = Current amount × (1 + Annual inflation rate)ⁿ'];
    } else if (id === 'sec-roi-calc') {
      data.method = ['Return on investment = (Total received − Initial investment) / Initial investment × 100%'];
    } else if (id === 'sec-loan-calc') {
      data.method = Number(get('#loan-rate').value) === 0
        ? ['Monthly EMI = Loan amount / Number of monthly payments']
        : ['EMI = P × r × (1 + r)ⁿ / [(1 + r)ⁿ − 1]',
           'P is the loan amount, r is the monthly interest rate and n is the number of monthly payments.'];
    }

    const result = data.primaryResult?.value;
    if (!result || /^(?:[—–-]$|please enter|enter |invalid|error|NaN|overflow|division by|root degree must)/i.test(result)
      || (id !== 'sec-slope-calc' && /^undefined/i.test(result))) {
      data.problem ||= result && result.length > 2 ? result : 'Enter valid values to create a report.';
    }
    const invalid = get('.equation-preview-box.error');
    if (visible(invalid) && text(invalid)) data.problem = text(invalid);
    data.primaryResult ||= row('Result', 'Unavailable');
    const inputTitle = id === 'sec-gpa-calc' ? 'Courses' : 'Inputs';
    const sections = [{title:inputTitle, rows:data.inputs}, ...data.extra, {title:'Breakdown', rows:data.details}];
    data.sections = sections.filter(group => group.rows.length);
    data.method = data.method.map(clean).filter(Boolean);
    data.note = clean(read('res-grade-status') || read('res-slope-type-note') || text(get('.result-subtext')));
    if (data.note === result) data.note = '';
    if (section === 'fitness' || section === 'financial') {
      data.notice = 'Estimates are based on the values and settings shown in this report.';
    }
    return data;
  }

  function sections(data) {
    return data.includeHistory && data.history?.length
      ? [...data.sections, {title:'Recent calculations', rows:data.history}] : data.sections;
  }

  const escape = value => String(value ?? '').replace(/[&<>"']/g, ch =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[ch]);
  function reportHtml(data) {
    const h = escape;
    return `<article class="nr-document">
      <header class="nr-masthead"><div class="nr-wordmark">Num<span>zyra</span></div><span>${h(data.timestamp)}</span></header>
      <p class="nr-category">${h(data.category)}</p>
      <h2>${h(data.title)}</h2>
      <div class="nr-answer">
        <span>${h(data.primaryResult.label)}</span>
        <strong${data.primaryResult.value.length > 17 ? ' class="nr-long"' : ''}>${h(data.primaryResult.value)}</strong>
        ${data.note ? `<p>${h(data.note)}</p>` : ''}
      </div>
      ${sections(data).map(group => `<section class="nr-section">
        <h3>${h(group.title)}</h3>
        <dl>${group.rows.map(r => `<div><dt>${h(r.label)}</dt><dd>${h(r.value)}</dd></div>`).join('')}</dl>
      </section>`).join('')}
      ${data.method.length ? `<section class="nr-section nr-method"><h3>How it was calculated</h3>
        ${data.method.map(line => `<p>${h(line)}</p>`).join('')}</section>` : ''}
      ${data.notice ? `<p class="nr-notice">${h(data.notice)}</p>` : ''}
      <footer><span>Numzyra</span><a href="${h(data.url)}">${h(data.url.replace('https://',''))}</a></footer>
    </article>`;
  }

  function summary(data) {
    return [
      'Numzyra · ' + data.title, data.timestamp, '',
      data.primaryResult.label + ': ' + data.primaryResult.value, ...(data.note ? [data.note] : []),
      ...sections(data).flatMap(group => ['', group.title, ...group.rows.map(r => r.label + ': ' + r.value)]),
      ...(data.method.length ? ['', 'How it was calculated', ...data.method] : []),
      ...(data.notice ? ['',data.notice] : []), '', data.url
    ].join('\n');
  }


  /* Local, on-demand PDF resources. Both the page and its report work without
     any external services. The embedded fonts include currency and math glyphs. */
  let resources;
  async function fetchFont(file) {
    const response = await fetch('/fonts/report/' + file);
    if (!response.ok) throw new Error('The report font could not be loaded.');
    const bytes = new Uint8Array(await response.arrayBuffer());
    let binary = '';
    for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return btoa(binary);
  }
  function loadPdfLibrary() {
    if (window.jspdf?.jsPDF) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = '/js/jspdf-4.2.1.umd.min.js';
      script.onload = () => window.jspdf?.jsPDF ? resolve() : reject(new Error('Missing PDF library'));
      script.onerror = () => { script.remove(); reject(new Error('PDF library unavailable')); };
      document.head.appendChild(script);
    });
  }

  async function vectorPdf(data) {
    if (!resources) {
      resources = Promise.all([loadPdfLibrary(), fetchFont('DejaVuSans.ttf'), fetchFont('DejaVuSans-Bold.ttf')])
        .catch(error => { resources = null; throw error; });
    }
    const [, regular, bold] = await resources;
    const pdf = new window.jspdf.jsPDF({unit:'pt', format:'a4', compress:true, putOnlyUsedFonts:true});
    // User-entered text (for example a course name) may need a script outside
    // our embedded fonts. Let the browser print it using the device's fonts.
    const characters = new Set(summary(data).replace(/\s/g, ''));
    for (const [file, style, bytes] of [['DejaVuSans.ttf', 'normal', regular], ['DejaVuSans-Bold.ttf', 'bold', bold]]) {
      pdf.addFileToVFS(file, bytes);
      pdf.addFont(file, 'Report', style);
      const font = pdf.getFont('Report', style).metadata;
      for (const ch of characters) {
        if (!font.characterToGlyph(ch.codePointAt(0))) throw new Error('Report text needs system fonts.');
      }
    }
    pdf.setProperties({title:data.title, author:'Numzyra', subject:'Calculation report'});
    const {width, height} = pdf.internal.pageSize;
    const left = 44, right = width - left, content = right - left, bottom = height - 76;
    const ink = '#142438', blue = '#174EB4', muted = '#4D6078', line = '#D8E1EC';
    const groups = sections(data);
    // Give dense reports closer row spacing without shrinking the text.
    const dense = groups.reduce((total, group) => total + group.rows.length, 0) >= 10;
    const rowPadding = dense ? 10 : 17;
    const sectionGap = dense ? 15 : 22;
    let y = 0;
    const font = (size, strong) => pdf.setFont('Report', strong ? 'bold' : 'normal').setFontSize(size);
    const draw = (str, x, top, size, color = ink, strong = false, align = 'left') => {
      font(size, strong).setTextColor(color);
      pdf.text(str, x, top, {align});
    };
    function rule(top, color = line) {
      pdf.setDrawColor(color).setLineWidth(.7).line(left, top, right, top);
    }
    // Split long tokens, including unbroken sequences such as binary numbers.
    function wrap(value, width, size, strong = false) {
      font(size, strong);
      const lines = [];
      let current = '';
      for (const token of value.split(/\s+/)) {
        const next = current ? current + ' ' + token : token;
        if (pdf.getTextWidth(next) <= width) {
          current = next;
          continue;
        }
        if (current) lines.push(current);
        current = '';
        for (const ch of token) {
          if (pdf.getTextWidth(current + ch) > width && current) { lines.push(current); current = ''; }
          current += ch;
        }
      }
      if (current) lines.push(current);
      return lines;
    }
    function masthead(continuation) {
      draw('Num', left, 54, 17, ink, true);
      const next = left + pdf.getTextWidth('Num');
      draw('zyra', next, 54, 17, blue, true);
      draw(data.timestamp, right, 52, 9.5, muted, false, 'right');
      rule(70);
      y = 98;
      if (continuation) {
        for (const l of wrap(data.title, content, 13, true)) { draw(l, left, y, 13, ink, true); y += 18; }
        y += 5;
      }
    }
    function page() { pdf.addPage(); masthead(true); }
    function heading(title, following = 32) {
      if (y + 30 + following > bottom) page();
      draw(title, left, y + 11, 12.5, ink, true);
      y += 23;
      rule(y);
    }
    function table(group) {
      const prepared = group.rows.map(item => ({
        names: wrap(item.label, content * .44, 10),
        values: wrap(item.value, content * .51, 10, true)
      }));
      const rowHeight = r => rowPadding + 14 * Math.max(r.names.length, r.values.length);
      const total = prepared.reduce((n, item) => n + rowHeight(item), 23);
      if (total < 280 && y + total > bottom) page();
      heading(group.title, Math.min(140, rowHeight(prepared[0])));
      for (const item of prepared) {
        const count = Math.max(item.names.length, item.values.length);
        if (y + rowHeight(item) > bottom && rowHeight(item) < 580 && y > 168) { page(); heading(group.title + ' (continued)'); }
        for (let i = 0; i < count; i++) {
          if (y + 14 + rowPadding > bottom) { page(); heading(group.title + ' (continued)'); }
          const baseline = y + 10.5 + rowPadding / 2;
          if (item.names[i]) draw(item.names[i], left, baseline, 10, muted);
          if (item.values[i]) draw(item.values[i], right, baseline, 10, ink, true, 'right');
          y += 14;
        }
        y += rowPadding;
        rule(y);
      }
      y += sectionGap;
    }
    masthead(false);
    draw(data.category.toUpperCase(), left, y, 9, blue, true);
    y += 32;
    for (const l of wrap(data.title, content, 22, true)) { draw(l, left, y, 22, ink, true); y += 27; }
    y += 1;
    const answer = data.primaryResult;
    const resultSize = answer.value.length > 32 ? 16 : answer.value.length > 17 ? 20 : 28;
    const answerLines = wrap(answer.value, content - 36, resultSize, true);
    const noteLines = data.note ? wrap(data.note, content - 36, 10) : [];
    const resultLeading = resultSize + 6;
    const linesPerPage = () => Math.max(1, Math.floor((bottom - y - 58) / resultLeading));
    let offset = 0;
    while (offset < answerLines.length) {
      const currentLines = answerLines.slice(offset, offset + linesPerPage());
      offset += currentLines.length;
      const notes = offset === answerLines.length ? noteLines : [];
      const blockHeight = 44 + currentLines.length * resultLeading + notes.length * 15;
      pdf.setFillColor('#EFF5FF').rect(left,y,content,blockHeight,'F');
      pdf.setFillColor(blue).rect(left,y,3,blockHeight,'F');
      draw(answer.label, left + 18, y + 23, 10, muted);
      let base = y + 29;
      for (const l of currentLines) { base += resultLeading; draw(l, left + 18, base, resultSize, blue, true); }
      for (const l of notes) { base += 15; draw(l, left + 18, base, 10, muted); }
      y += blockHeight + 25;
      if (offset < answerLines.length) page();
    }
    groups.forEach(table);
    if (data.method.length) {
      const lines = data.method.flatMap(l => wrap(l, content - 2, 10.5));
      heading('How it was calculated', Math.min(130, lines.length * 17 + 5 + (data.notice ? 31 : 0)));
      y += 5;
      for (const l of lines) {
        if (y + 17 > bottom) page();
        draw(l, left, y + 13, 10.5);
        y += 17;
      }
      y += 15;
    }
    if (data.notice) {
      if (y + 16 > bottom) page();
      draw(data.notice, left, y + 12, 9, muted);
    }
    const count = pdf.getNumberOfPages();
    for (let i = 1; i <= count; i++) {
      pdf.setPage(i);
      rule(height - 53);
      const address = data.url.replace('https://','');
      draw(address, left, height - 32, 9, blue);
      pdf.link(left, height - 43, pdf.getTextWidth(address), 14, {url:data.url});
      draw(`Page ${i} of ${count}`, right, height - 32, 9, muted, false, 'right');
    }
    return pdf;
  }


  const icons = {
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M15 6V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h1"/>',
    print: '<path d="M6 9V3h12v6m0 8h2a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2"/><path d="M6 14h12v7H6zM18 12h1"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
    close: '<path d="m6 6 12 12M6 18 18 6"/>',
    preview: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 12h8m-8 4h6"/>'
  };
  const icon = key => `<svg width="17" height="17" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${icons[key]}</svg>`;
  let dialog;
  let snapshot;
  let lastFocus;
  let busy = false;
  let statusTimer;
  function status(message) {
    if (!dialog?.open) {
      window.showToast?.(escape(message), '');
      return;
    }
    const bar = $(dialog,'.nr-status');
    bar.textContent = message;
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => { bar.textContent = ''; }, 3200);
  }
  function current() {
    const data = dialog?.open ? snapshot : collect();
    if (!data || data.problem) {
      status(data?.problem || 'Open a calculator to view its report.');
      return null;
    }
    return data;
  }
  function preparePrint(data) {
    if (document.getElementById('nr-print')) return;
    const print = document.createElement('div');
    print.id = 'nr-print';
    print.innerHTML = reportHtml(data);
    document.body.append(print);
    document.body.classList.add('nr-printing');
    window.addEventListener('afterprint', finishPrint, {once:true});
  }
  function finishPrint() {
    document.body.classList.remove('nr-printing');
    document.getElementById('nr-print')?.remove();
    window.removeEventListener('afterprint', finishPrint);
  }
  function printReport(data = current()) {
    if (!data) return;
    preparePrint(data);
    try { window.print(); } catch {
      finishPrint();
      status('Printing is unavailable in this browser.');
    }
  }

  async function downloadCurrentPdf() {
    if (busy) return;
    const data = current();
    if (!data) return;
    busy = true;
    const action = $(dialog, '[data-report="download"]');
    if (action) action.disabled = true;
    try {
      const doc = await vectorPdf({...data});
      doc.save(data.filename);
    } catch (error) {
      console.warn('Numzyra PDF export failed', error);
      status('Use the print dialog to save your report as a PDF.');
      printReport(data);
    } finally {
      busy = false;
      if (action) action.disabled = false;
    }
  }
  async function copyReportSummary() {
    const data = current();
    if (!data) return;
    const plain = summary(data);
    try {
      await navigator.clipboard.writeText(plain);
      status('Summary copied');
    } catch {
      const area = document.createElement('textarea');
      area.value = plain;
      area.setAttribute('aria-label', 'Calculation summary');
      area.className = 'nr-copy-field';
      const parent = dialog?.open ? dialog : document.body;
      parent.append(area);
      area.select();
      let copied = false;
      try { copied = !!document.execCommand?.('copy'); } catch { /* Allow manual copy. */ }
      if (copied) area.remove();
      status(copied ? 'Summary copied' : 'Select and copy the summary below.');
    }
  }

  function renderSnapshot() {
    $(dialog,'#pdf-modal-preview-body').innerHTML = reportHtml(snapshot);
    dialog.querySelector('.nr-copy-field')?.remove();
  }
  function closeReportModal() {
    if (!dialog?.open) return;
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
    document.documentElement.classList.remove('nr-lock');
    $(dialog,'#pdf-modal-preview-body').replaceChildren();
    $(dialog,'.nr-status').textContent = '';
    dialog.querySelector('.nr-copy-field')?.remove();
    snapshot = null;
    lastFocus?.focus?.({preventScroll:true});
  }
  function createModal() {
    if (dialog?.isConnected) return;
    dialog = document.createElement('dialog');
    dialog.id = 'pdf-report-modal';
    dialog.className = 'nr-dialog';
    dialog.setAttribute('aria-labelledby','pdf-modal-title');
    dialog.innerHTML = `<div class="nr-tools">
      <h2 id="pdf-modal-title">Calculation report</h2>
      <div class="nr-actions">
        <button type="button" data-report="copy" aria-label="Copy summary">${icon('copy')}<span>Copy</span></button>
        <button type="button" data-report="print">${icon('print')}<span>Print</span></button>
        <button type="button" data-report="download">${icon('download')}<span>Download PDF</span></button>
      </div>
      <button type="button" data-report="close" aria-label="Close report" autofocus>${icon('close')}</button>
    </div>
    <label class="nr-history" hidden><input type="checkbox"> Include recent calculations</label>
    <div class="nr-status" role="status"></div>
    <div id="pdf-modal-preview-body" class="nr-preview" tabindex="0" aria-label="Report preview"></div>`;
    dialog.addEventListener('cancel', e => { e.preventDefault(); closeReportModal(); });
    // Calculator shortcuts must not change a value while a report is open.
    dialog.addEventListener('keydown', e => {
      e.stopPropagation();
      if (e.key === 'Escape') { e.preventDefault(); closeReportModal(); }
    });
    window.addEventListener('beforeprint', () => {
      if (dialog.open && snapshot) preparePrint(snapshot);
    });
    dialog.addEventListener('click', e => {
      if (e.target === dialog) {
        const rect = dialog.getBoundingClientRect();
        if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) closeReportModal();
        return;
      }
      const key = e.target.closest('[data-report]')?.dataset.report;
      if (key === 'close') closeReportModal();
      if (key === 'print') printReport();
      if (key === 'copy') copyReportSummary();
      if (key === 'download') downloadCurrentPdf();
    });
    $(dialog,'.nr-history input').addEventListener('change', e => {
      snapshot.includeHistory = e.target.checked;
      renderSnapshot();
    });
    document.body.append(dialog);
    window.addEventListener('popstate',closeReportModal);
    window.addEventListener('pagehide',closeReportModal);
  }
  function openReportModal() {
    if (dialog?.open) return;
    snapshot = current();
    if (!snapshot) return;
    createModal();
    lastFocus = document.activeElement;
    $(dialog,'.nr-history').hidden = !snapshot.history?.length;
    $(dialog,'.nr-history input').checked = false;
    renderSnapshot();
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open','');
    document.documentElement.classList.add('nr-lock');
    $(dialog,'.nr-preview').scrollTop = 0;
    $(dialog,'[data-report="close"]').focus({preventScroll:true});
  }

  function injectResultButtons() {
    document.querySelectorAll('.calc-panel[id]').forEach(panel => {
      const targets = all(panel,'.calc-results-side, .bf-card-results, .nz-percentages');
      for (const result of targets) {
        if (result.querySelector('.nr-preview-link')) continue;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'nr-preview-link';
        button.innerHTML = icon('preview') + 'View report';
        button.addEventListener('click',openReportModal);
        result.append(button);
      }
    });
  }

  window.CalcPdfReport = {
    getActiveCalculatorData: collect, buildReportHtml: reportHtml, buildSummary: summary, generateVectorPdf: vectorPdf,
    openReportModal, closeReportModal, downloadCurrentPdf, printReport, copyReportSummary, injectResultButtons,
    get currentReportData() { return snapshot; }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectResultButtons, {once:true});
  else injectResultButtons();
})();
