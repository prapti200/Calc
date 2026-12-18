/* ==========================================================================
   CALC• MODERN CALCULATOR - OTHER & UTILITY CALCULATORS ENGINE
   ========================================================================== */

// Helper constants

const OtherCalcs = {

  // Date parsing helper to prevent UTC midnight timezone shift bugs
  parseLocalDate(dateStr) {
    if (!dateStr) {
      const now = new Date();
      return new Date(now.getFullYear(), now.getMonth(), now.getDate());
    }
    const parts = String(dateStr).split('-');
    if (parts.length === 3) {
      const y = parseInt(parts[0], 10);
      const m = parseInt(parts[1], 10) - 1;
      const d = parseInt(parts[2], 10);
      return new Date(y, m, d);
    }
    const dt = new Date(dateStr);
    return new Date(dt.getFullYear(), dt.getMonth(), dt.getDate());
  },

  getLocalDateString(date) {
    const d = date || new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  },

  // GPA uses one credit weight per course. The two scales store separate
  // marks because a letter grade has no universal ten-point equivalent.
  gpaScale: 4,
  gpaModes: { 4: 'select', 10: 'manual' },
  nextCourseId: 5,
  courses: [
    { id: 1, name: 'Computer Science 101', credits: '4', marks: { 4: 'A', 10: '10' } },
    { id: 2, name: 'Calculus I', credits: '4', marks: { 4: 'A-', 10: '9' } },
    { id: 3, name: 'Physics & Lab', credits: '4', marks: { 4: 'B+', 10: '8' } },
    { id: 4, name: 'Academic Writing', credits: '3', marks: { 4: 'A', 10: '10' } }
  ],
  gradePoints: {
    'A+': 4, A: 4, 'A-': 3.7, 'B+': 3.3, B: 3, 'B-': 2.7,
    'C+': 2.3, C: 2, 'C-': 1.7, 'D+': 1.3, D: 1, 'D-': 0.7, F: 0
  },

  initGPA() {
    const panel = document.getElementById('sec-gpa-calc');
    if (!panel) return;
    panel.querySelectorAll('.gpa-options input').forEach(radio => {
      radio.onchange = () => {
        if (radio.name === 'gpa-scale') this.gpaScale = Number(radio.value);
        else this.gpaModes[this.gpaScale] = radio.value;
        this.renderCourses();
      };
    });
    panel.querySelector('#add-course-btn').onclick = () => this.addCourse();
    panel.querySelector('#clear-courses-btn').onclick = () => {
      this.courses = [];
      this.addCourse();
    };
    this.renderCourses();
  },

  coursePoints(course) {
    const mark = course.marks[this.gpaScale];
    if (mark === '') return NaN;
    return this.gradePoints[mark] ?? Number(mark);
  },

  renderCourses() {
    const list = document.getElementById('gpa-course-list');
    if (!list) return;
    const scale = this.gpaScale;
    const manual = this.gpaModes[scale] === 'manual';
    const panel = list.closest('.calc-panel');
    panel.querySelector(`[name="gpa-scale"][value="${scale}"]`).checked = true;
    panel.querySelector(`[name="gpa-mode"][value="${this.gpaModes[scale]}"]`).checked = true;
    panel.querySelector('#gpa-preset-label').textContent = scale === 4 ? 'Letter grades' : 'Whole points';
    panel.querySelector('#gpa-column').textContent = manual ? 'Points' : 'Grade';
    panel.querySelector('#gpa-out-of').textContent = '/ ' + scale.toFixed(1);
    const hint = manual ? `Enter points from 0 to ${scale}, including decimals.`
      : scale === 4 ? 'Select a letter grade or enter points manually.' : 'Use Manual for decimal points.';
    panel.querySelector('#gpa-hint').textContent = hint + ' Each scale keeps its own grades.';
    const choices = scale === 4
      ? Object.entries(this.gradePoints).map(([letter, points]) => [letter, `${letter} (${points.toFixed(1)})`])
      : Array.from({ length: 11 }, (_, i) => [String(10 - i), String(10 - i)]);
    list.replaceChildren(...this.courses.map((course, index) => {
      const number = index + 1;
      const row = document.createElement('div');
      row.className = 'course-row';
      row.dataset.id = course.id;
      // Assign user-entered names and marks as values, never as HTML.
      row.innerHTML = `<label><span>Course name</span><input type="text" class="form-input course-name" placeholder="Course ${number}" aria-label="Course ${number} name"></label>
        <label><span>Credits</span><input type="number" inputmode="decimal" class="form-input course-credits" min="0" step="any" placeholder="Credits" aria-label="Course ${number} credits"></label>
        <label><span>${manual ? 'Points' : 'Grade'}</span>${manual
          ? `<input type="number" class="form-input course-grade" inputmode="decimal" step="any" min="0" max="${scale}" placeholder="0–${scale}" aria-label="Course ${number} points" aria-describedby="gpa-hint">`
          : `<select class="form-select course-grade" aria-label="Course ${number} grade"></select>`}</label>
        <button class="remove-course-btn" type="button" aria-label="Remove course ${number}" title="Remove course">
          <svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3m-10 0 1 14a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1l1-14M10 10v7m4-7v7"/></svg>
        </button>`;
      const name = row.querySelector('.course-name');
      const credits = row.querySelector('.course-credits');
      const grade = row.querySelector('.course-grade');
      const remove = row.querySelector('.remove-course-btn');
      name.value = course.name;
      credits.value = course.credits;
      const points = this.coursePoints(course);
      const mark = course.marks[scale];
      if (manual) {
        grade.value = Number.isFinite(points) ? String(points) : '';
      } else {
        grade.add(new Option('Select', ''));
        for (const [value, label] of choices) grade.add(new Option(label, value));
        // Retain a manually entered decimal even when switching to the list.
        if (mark && !choices.some(([value]) => value === mark)) {
          grade.add(new Option(mark + ' pts', mark));
        }
        grade.value = mark;
      }
      const updateCourse = () => {
        // A sample on the other scale could be mistaken for a converted grade.
        if (!course.edited) {
          course.marks[scale === 4 ? 10 : 4] = '';
          course.edited = true;
        }
        course.name = name.value;
        course.credits = credits.value;
        this.calcGPA();
      };
      name.oninput = credits.oninput = updateCourse;
      const updateMark = () => { course.marks[scale] = grade.value; updateCourse(); };
      if (manual) grade.oninput = updateMark;
      else grade.onchange = updateMark;
      remove.disabled = this.courses.length === 1;
      remove.onclick = () => {
        this.courses.splice(index, 1);
        this.renderCourses();
        const next = list.children[Math.min(index, list.children.length - 1)];
        next.querySelector('.course-name').focus();
      };
      return row;
    }));
    this.calcGPA();
  },

  addCourse() {
    this.courses.push({ id: this.nextCourseId++, name: '', credits: '3', marks: { 4: '', 10: '' } });
    this.renderCourses();
    document.querySelector('#gpa-course-list .course-row:last-child .course-name')?.focus();
  },

  calcGPA() {
    const list = document.getElementById('gpa-course-list');
    if (!list) return;
    let credits = 0;
    let total = 0;
    let problem = '';
    const bars = document.createDocumentFragment();
    this.courses.forEach((course, index) => {
      const weight = Number(course.credits);
      const points = this.coursePoints(course);
      const row = list.children[index];
      const badCredits = !Number.isFinite(weight) || weight <= 0;
      const badGrade = !Number.isFinite(points) || points < 0 || points > this.gpaScale;
      row.querySelector('.course-credits').setAttribute('aria-invalid', String(badCredits));
      row.querySelector('.course-grade').setAttribute('aria-invalid', String(badGrade));
      if (badCredits || badGrade) {
        if (!problem) problem = badCredits
          ? `Enter credits greater than zero for course ${index + 1}.`
          : `Enter a grade from 0 to ${this.gpaScale} for course ${index + 1}.`;
        return;
      }
      credits += weight;
      total += weight * points;
      const bar = document.createElement('li');
      const name = course.name.trim() || 'Course ' + (index + 1);
      bar.innerHTML = '<span></span><i aria-hidden="true"></i><b></b>';
      bar.firstElementChild.textContent = name;
      bar.firstElementChild.title = name;
      bar.querySelector('i').style.setProperty('--score', points / this.gpaScale * 100 + '%');
      bar.lastElementChild.textContent = String(points);
      bars.appendChild(bar);
    });
    const set = (id, value) => { document.getElementById(id).textContent = value; };
    if (!Number.isFinite(total) || !Number.isFinite(credits)) problem = 'Check the number of credits entered.';
    const error = document.getElementById('gpa-error');
    error.hidden = !problem;
    error.textContent = problem;
    const average = total / credits;
    const rounded = value => String(Number(value.toFixed(6)));
    set('res-gpa-val', problem ? '—' : average.toFixed(2));
    set('res-gpa-credits', problem ? '—' : rounded(credits));
    set('res-gpa-quality', problem ? '—' : rounded(total));
    set('res-gpa-pct', problem ? '—' : rounded(Number((average / this.gpaScale * 100).toFixed(2))) + '%');
    document.getElementById('gpa-chart').hidden = !!problem;
    document.getElementById('gpa-bars').replaceChildren(bars);
  },

  // ------------------------------------------------------------------------
  // 16. STAIR CALCULATOR
  // ------------------------------------------------------------------------
  calcStairs() {
    const rawRise = parseFloat(document.getElementById('stair-rise')?.value);
    const rawTargetRiser = parseFloat(document.getElementById('stair-target-riser')?.value);
    const rawTread = parseFloat(document.getElementById('stair-tread')?.value);

    const totalRiseIn = isNaN(rawRise) ? 0 : rawRise;
    const targetRiserIn = isNaN(rawTargetRiser) ? 0 : rawTargetRiser;
    const treadDepthIn = isNaN(rawTread) ? 0 : rawTread;

    const elRisers = document.getElementById('res-stair-risers');
    const elTreads = document.getElementById('res-stair-treads');
    const elRun = document.getElementById('res-stair-run');
    const elStringer = document.getElementById('res-stair-stringer');
    const elAngle = document.getElementById('res-stair-angle');
    const banner = document.getElementById('stair-banner');

    if (totalRiseIn <= 0 || targetRiserIn <= 0 || treadDepthIn <= 0) {
      if (elRisers) elRisers.textContent = 'Enter dimensions > 0';
      if (elTreads) elTreads.textContent = '—';
      if (elRun) elRun.textContent = '—';
      if (elStringer) elStringer.textContent = '—';
      if (elAngle) elAngle.textContent = '—';
      if (banner) banner.textContent = 'Please enter positive total rise, target riser height, and tread depth.';
      return;
    }

    const numRisers = Math.max(1, Math.round(totalRiseIn / targetRiserIn));
    const actualRiserIn = totalRiseIn / numRisers;
    const numTreads = Math.max(0, numRisers - 1);
    const totalRunIn = numTreads * treadDepthIn;
    const stringerLengthIn = Math.sqrt(Math.pow(totalRiseIn, 2) + Math.pow(totalRunIn, 2));
    const angleDeg = totalRunIn > 0 ? Math.atan(totalRiseIn / totalRunIn) * (180 / Math.PI) : 90;
    const rule7_11 = 2 * actualRiserIn + treadDepthIn;
    const isCode = actualRiserIn <= 7.75 && treadDepthIn >= 10 && rule7_11 >= 24 && rule7_11 <= 25.5;

    if (elRisers) elRisers.textContent = `${numRisers} Risers @ ${actualRiserIn.toFixed(2)}" each`;
    if (elTreads) elTreads.textContent = `${numTreads} Treads @ ${treadDepthIn.toFixed(2)}" each`;
    if (elRun) elRun.textContent = `${(totalRunIn / 12).toFixed(2)} ft (${totalRunIn.toFixed(1)}")`;
    if (elStringer) elStringer.textContent = `${(stringerLengthIn / 12).toFixed(2)} ft (${stringerLengthIn.toFixed(1)}")`;
    if (elAngle) elAngle.textContent = `${angleDeg.toFixed(1)}° (${isCode ? '✅ Code Compliant' : '⚠️ Non-Standard Pitch'})`;

    if (banner) {
      banner.innerHTML = `<strong>Stair Design:</strong> ${numRisers} risers (${actualRiserIn.toFixed(2)}"), ${numTreads} treads, Total Run: ${(totalRunIn/12).toFixed(2)} ft, Angle: ${angleDeg.toFixed(1)}°.`;
    }
  },

  // ------------------------------------------------------------------------
  // 20. GRAVEL CALCULATOR
  // ------------------------------------------------------------------------
  calcGravel() {
    const rl = parseFloat(document.getElementById('gravel-l')?.value);
    const rw = parseFloat(document.getElementById('gravel-w')?.value);
    const rd = parseFloat(document.getElementById('gravel-depth')?.value);
    const rdens = parseFloat(document.getElementById('gravel-density')?.value);

    const l = isNaN(rl) ? 0 : Math.max(0, rl);
    const w = isNaN(rw) ? 0 : Math.max(0, rw);
    const depthIn = isNaN(rd) ? 0 : Math.max(0, rd);
    const density = isNaN(rdens) ? 1.4 : Math.max(0, rdens);

    const sqFt = l * w;
    const cuFt = sqFt * (depthIn / 12);
    const cuYds = cuFt / 27;
    const tonsUS = cuYds * density;
    const tonnesMetric = tonsUS * 0.907185;

    const elTons = document.getElementById('res-gravel-tons');
    if (elTons) elTons.textContent = `${tonsUS.toFixed(2)} US Tons`;
    const elYds = document.getElementById('res-gravel-yds');
    if (elYds) elYds.textContent = `${cuYds.toFixed(2)} Cubic Yards`;
    const elMetric = document.getElementById('res-gravel-metric');
    if (elMetric) elMetric.textContent = `${tonnesMetric.toFixed(2)} Metric Tonnes`;
    const elCuFt = document.getElementById('res-gravel-cuft');
    if (elCuFt) elCuFt.textContent = `${cuFt.toFixed(1)} Cubic Feet (${sqFt} sq ft)`;

    const banner = document.getElementById('gravel-banner');
    if (banner) {
      banner.innerHTML = `<strong>Gravel Estimate:</strong> ${l}ft × ${w}ft @ ${depthIn}" depth = <strong>${tonsUS.toFixed(2)} Tons</strong> (${cuYds.toFixed(2)} cu yds).`;
    }
  },

  // 24. DENSITY CALCULATOR
  updateDensityPreset() {
    const preset = document.getElementById('density-preset')?.value;
    const presets = {
      water: 1.0,
      air: 0.001225,
      aluminum: 2.70,
      steel: 7.85,
      copper: 8.96,
      gold: 19.32,
      silver: 10.49,
      lead: 11.34,
      concrete: 2.40,
      oak: 0.75,
      gasoline: 0.74
    };
    if (presets[preset] !== undefined) {
      const valInput = document.getElementById('density-val');
      if (valInput) valInput.value = presets[preset];
      this.calcDensity();
    }
  },

  calcDensity() {
    const solve = document.getElementById('density-solve')?.value || 'density';
    const wrapMass = document.getElementById('density-wrap-mass');
    const wrapVol = document.getElementById('density-wrap-vol');
    const wrapDens = document.getElementById('density-wrap-dens');

    if (wrapMass) wrapMass.style.display = solve === 'mass' ? 'none' : 'block';
    if (wrapVol) wrapVol.style.display = solve === 'volume' ? 'none' : 'block';
    if (wrapDens) wrapDens.style.display = solve === 'density' ? 'none' : 'block';

    const massG = parseFloat(document.getElementById('density-mass')?.value) || 0;
    const volCm3 = parseFloat(document.getElementById('density-vol')?.value) || 0;
    const densityVal = parseFloat(document.getElementById('density-val')?.value) || 0;

    let resRho = 0;
    let resM = 0;
    let resV = 0;

    const elMain = document.getElementById('res-density-main');
    const elKg = document.getElementById('res-density-kgm3');
    const elLb = document.getElementById('res-density-lbft3');
    const elSg = document.getElementById('res-density-sg');
    const banner = document.getElementById('density-banner');

    if (solve === 'density') {
      if (volCm3 <= 0) {
        if (elMain) elMain.textContent = 'Volume must be > 0';
        if (elKg) elKg.textContent = '—';
        if (elLb) elLb.textContent = '—';
        if (elSg) elSg.textContent = '—';
        return;
      }
      resRho = massG / volCm3;
    } else if (solve === 'mass') {
      resM = densityVal * volCm3;
      resRho = densityVal;
    } else if (solve === 'volume') {
      if (densityVal <= 0) {
        if (elMain) elMain.textContent = 'Density must be > 0';
        if (elKg) elKg.textContent = '—';
        if (elLb) elLb.textContent = '—';
        if (elSg) elSg.textContent = '—';
        return;
      }
      resV = massG / densityVal;
      resRho = densityVal;
    }

    const kgM3 = resRho * 1000;
    const lbFt3 = resRho * 62.42796;
    const sg = resRho; // vs water (1 g/cm3)

    if (elMain) {
      if (solve === 'density') elMain.textContent = `${resRho.toFixed(4)} g/cm³`;
      else if (solve === 'mass') elMain.textContent = `${resM.toFixed(2)} grams (${(resM/1000).toFixed(4)} kg)`;
      else elMain.textContent = `${resV.toFixed(2)} cm³ (${(resV/1000).toFixed(4)} L)`;
    }

    if (elKg) elKg.textContent = `${kgM3.toLocaleString(undefined, {maximumFractionDigits:1})} kg/m³`;
    if (elLb) elLb.textContent = `${lbFt3.toFixed(2)} lb/ft³`;
    if (elSg) elSg.textContent = `${sg.toFixed(3)} (${sg < 1 ? 'Floats in water' : 'Sinks in water'})`;

    if (banner) {
      banner.innerHTML = `<strong>Formula:</strong> ρ = m / V &nbsp;|&nbsp; Density = <strong>${resRho.toFixed(4)} g/cm³</strong> (${kgM3.toLocaleString()} kg/m³). Specific Gravity: ${sg.toFixed(3)}.`;
    }
  },

  // =========================================================================
  // 40. Grade Calculator (Final Exam Needed + Weighted Syllabus)
  // =========================================================================
  gradeMode: 'final',
  gradeCategories: [
    { id: 1, name: 'Homework & Labs', weight: 25, score: 92 },
    { id: 2, name: 'Midterm Exams', weight: 40, score: 82 },
    { id: 3, name: 'Quizzes', weight: 10, score: 88 },
    { id: 4, name: 'Final Exam', weight: 25, score: 85 }
  ],

  setGradeMode(mode) {
    this.gradeMode = mode === 'weighted' ? 'weighted' : 'final';
    const finalDiv = document.getElementById('grade-final-inputs');
    const weightedDiv = document.getElementById('grade-weighted-inputs');
    const btnFinal = document.getElementById('grade-mode-final');
    const btnWeighted = document.getElementById('grade-mode-weighted');
    if (finalDiv) finalDiv.style.display = this.gradeMode === 'final' ? 'block' : 'none';
    if (weightedDiv) weightedDiv.style.display = this.gradeMode === 'weighted' ? 'block' : 'none';
    if (btnFinal) btnFinal.className = this.gradeMode === 'final' ? 'btn-primary' : 'btn-subtle';
    if (btnWeighted) btnWeighted.className = this.gradeMode === 'weighted' ? 'btn-primary' : 'btn-subtle';
    if (this.gradeMode === 'weighted') {
      this.renderGradeCategories();
      this.calcWeightedGrade();
    } else {
      this.calcFinalGrade();
    }
  },

  getLetterForPct(pct) {
    if (pct >= 93) return 'A';
    if (pct >= 90) return 'A-';
    if (pct >= 87) return 'B+';
    if (pct >= 83) return 'B';
    if (pct >= 80) return 'B-';
    if (pct >= 77) return 'C+';
    if (pct >= 73) return 'C';
    if (pct >= 70) return 'C-';
    if (pct >= 60) return 'D';
    return 'F';
  },

  calcFinalGrade() {
    const currentGrade = parseFloat(document.getElementById('grade-current')?.value);
    const desiredGrade = parseFloat(document.getElementById('grade-desired')?.value);
    const finalWeight = parseFloat(document.getElementById('grade-weight')?.value);

    const cur = isNaN(currentGrade) ? 84 : currentGrade;
    const des = isNaN(desiredGrade) ? 90 : desiredGrade;
    const wPct = isNaN(finalWeight) || finalWeight <= 0 ? 25 : Math.min(100, finalWeight);

    const wFinal = wPct / 100;
    const wCurrent = 1 - wFinal;
    const needed = (des - cur * wCurrent) / wFinal;
    const rounded = Math.round(needed * 10) / 10;
    const lockedIn = cur * wCurrent;
    const maxAttainable = lockedIn + 100 * wFinal;

    const setT = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setT('res-grade-title', 'Score Needed on Final Exam');
    setT('res-grade-primary', rounded.toFixed(1) + '%');

    const statusEl = document.getElementById('res-grade-status');
    const letter = this.getLetterForPct(des);
    if (statusEl) {
      if (rounded <= 0) {
        statusEl.style.color = '#10b981';
        statusEl.textContent = `🎉 Already locked in! Even 0% on the final secures ${des.toFixed(1)}%`;
      } else if (rounded <= 100) {
        statusEl.style.color = '#059669';
        statusEl.textContent = `🎯 Achievable: score ${rounded.toFixed(1)}% on the final for a ${letter} (${des.toFixed(0)}%)`;
      } else {
        statusEl.style.color = '#f59e0b';
        statusEl.textContent = `⚠️ Extra credit needed to achieve ${letter} (${des.toFixed(0)}%)`;
      }
    }

    setT('res-grade-target-stat', `${des.toFixed(1)}% (Letter ${letter})`);
    setT('res-grade-impact', `${wPct}% of Course Grade`);
    setT('res-grade-locked', `${lockedIn.toFixed(1)} / ${(100 - wPct).toFixed(1)} Pts`);
    setT('res-grade-max', `${maxAttainable.toFixed(1)}% (with 100% Final)`);

    const calcFor = (target) => {
      const req = (target - lockedIn) / wFinal;
      return req <= 0 ? '0.0% (Locked)' : req.toFixed(1) + '%';
    };
    setT('scale-a', calcFor(90));
    setT('scale-b', calcFor(80));
    setT('scale-c', calcFor(70));
    setT('scale-d', calcFor(60));
  },

  calcGrade() {
    this.calcFinalGrade();
  },

  renderGradeCategories() {
    const list = document.getElementById('grade-category-list');
    if (!list) return;
    list.innerHTML = this.gradeCategories.map(cat => `
      <div style="display:grid; grid-template-columns:1.6fr 1fr 1fr auto; gap:0.4rem; align-items:center;">
        <input type="text" class="form-input" value="${cat.name}" placeholder="Category" onchange="OtherCalcs.updateGradeCategory(${cat.id}, 'name', this.value)">
        <input type="number" class="form-input" value="${cat.weight}" min="0" max="100" step="1" placeholder="Wt %" oninput="OtherCalcs.updateGradeCategory(${cat.id}, 'weight', parseFloat(this.value) || 0)">
        <input type="number" class="form-input" value="${cat.score}" min="0" max="150" step="0.5" placeholder="Score %" oninput="OtherCalcs.updateGradeCategory(${cat.id}, 'score', parseFloat(this.value) || 0)">
        <button type="button" class="remove-course-btn" onclick="OtherCalcs.removeGradeCategory(${cat.id})" title="Remove">×</button>
      </div>
    `).join('');
  },

  addGradeCategory() {
    this.gradeCategories.push({
      id: Date.now(),
      name: `Category ${this.gradeCategories.length + 1}`,
      weight: 10,
      score: 85
    });
    this.renderGradeCategories();
    this.calcWeightedGrade();
  },

  removeGradeCategory(id) {
    if (this.gradeCategories.length <= 1) return;
    this.gradeCategories = this.gradeCategories.filter(c => c.id !== id);
    this.renderGradeCategories();
    this.calcWeightedGrade();
  },

  updateGradeCategory(id, field, val) {
    const cat = this.gradeCategories.find(c => c.id === id);
    if (cat) {
      cat[field] = val;
      if (this.gradeMode === 'weighted') this.calcWeightedGrade();
    }
  },

  calcWeightedGrade() {
    let totalWeight = 0;
    let earnedPoints = 0;
    this.gradeCategories.forEach(c => {
      const w = parseFloat(c.weight) || 0;
      const s = parseFloat(c.score) || 0;
      totalWeight += w;
      earnedPoints += (w / 100) * s;
    });
    const avg = totalWeight > 0 ? (earnedPoints / (totalWeight / 100)) : 0;
    const letter = this.getLetterForPct(avg);
    const setT = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setT('res-grade-title', 'Weighted Course Average');
    setT('res-grade-primary', avg.toFixed(1) + '%');
    const statusEl = document.getElementById('res-grade-status');
    if (statusEl) {
      statusEl.style.color = avg >= 70 ? '#059669' : '#f59e0b';
      statusEl.textContent = `Letter Grade: ${letter} • Total Weight: ${totalWeight.toFixed(0)}%`;
    }
    setT('res-grade-target-stat', `${avg.toFixed(1)}% (Letter ${letter})`);
    setT('res-grade-impact', `${totalWeight.toFixed(0)}% Graded`);
    setT('res-grade-locked', `${earnedPoints.toFixed(1)} / ${totalWeight.toFixed(1)} Pts`);
    const remaining = Math.max(0, 100 - totalWeight);
    setT('res-grade-max', `${(earnedPoints + remaining).toFixed(1)}% Max Potential`);
  },

  // =========================================================================
  // 41. Bra Size Calculator (International ABTF Standards)
  // =========================================================================
  braUnit: 'in',

  setBraUnit(unit) {
    const nextUnit = unit === 'cm' ? 'cm' : 'in';
    if (this.braUnit !== nextUnit) {
      const factor = nextUnit === 'cm' ? 2.54 : (1 / 2.54);
      ['bra-snug', 'bra-loose', 'bra-standing', 'bra-leaning'].forEach(id => {
        const el = document.getElementById(id);
        if (el && el.value) {
          el.value = (parseFloat(el.value) * factor).toFixed(1);
        }
      });
    }
    this.braUnit = nextUnit;
    const btnIn = document.getElementById('bra-unit-in');
    const btnCm = document.getElementById('bra-unit-cm');
    if (btnIn) btnIn.className = nextUnit === 'in' ? 'btn-primary' : 'btn-subtle';
    if (btnCm) btnCm.className = nextUnit === 'cm' ? 'btn-primary' : 'btn-subtle';
    document.querySelectorAll('.bra-unit-label').forEach(el => { el.textContent = nextUnit; });
    this.calcBraSize();
  },

  calcBraSize() {
    const snugRaw = parseFloat(document.getElementById('bra-snug')?.value);
    const looseRaw = parseFloat(document.getElementById('bra-loose')?.value);
    const standRaw = parseFloat(document.getElementById('bra-standing')?.value);
    const leanRaw = parseFloat(document.getElementById('bra-leaning')?.value);

    const setT = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    if ([snugRaw, looseRaw, standRaw, leanRaw].some(v => isNaN(v) || v <= 0)) {
      setT('res-bra-primary', 'Enter positive sizes');
      setT('res-bra-eu-text', 'All 4 measurements must be > 0');
      setT('res-bra-us', '—');
      setT('res-bra-uk', '—');
      setT('res-bra-eu', '—');
      setT('res-bra-au', '—');
      return;
    }

    const toIn = (v) => this.braUnit === 'cm' ? (v / 2.54) : v;
    const snug = toIn(snugRaw);
    const loose = toIn(looseRaw);
    const avgUnder = (snug + loose) / 2;
    const avgBust = (toIn(standRaw) + toIn(leanRaw)) / 2;

    let band = Math.round(avgUnder);
    if (band % 2 !== 0) band += 1;
    band = Math.max(26, Math.min(54, band));

    const diff = Math.max(0, Math.round(avgBust - band));
    const ukCups = ['AA', 'A', 'B', 'C', 'D', 'DD', 'E', 'F', 'FF', 'G', 'GG', 'H'];
    const usCups = ['AA', 'A', 'B', 'C', 'D', 'DD', 'DDD', 'G', 'H', 'I', 'J', 'K'];
    const euCups = ['AA', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K'];

    const idx = Math.min(ukCups.length - 1, diff);
    const usSize = band + usCups[idx];
    const ukSize = band + ukCups[idx];
    const euBand = Math.round((band * 2.54) / 5) * 5 - 10;
    const euSize = Math.max(60, euBand) + euCups[idx];
    const auBand = Math.max(4, band - 22);
    const auSize = auBand + ukCups[idx];

    const sisterUp = (band + 2) + usCups[Math.max(0, idx - 1)];
    const sisterDown = Math.max(24, band - 2) + usCups[Math.min(usCups.length - 1, idx + 1)];

    setT('res-bra-primary', `${ukSize} (US / UK)`);
    setT('res-bra-eu-text', `European Equivalent: ${euSize}`);
    setT('res-bra-us', usSize);
    setT('res-bra-uk', ukSize);
    setT('res-bra-eu', euSize);
    setT('res-bra-au', auSize);

    const sisEl = document.getElementById('res-bra-sister-sizes');
    if (sisEl) {
      sisEl.innerHTML = `<div><strong>Band Up (Looser Band):</strong> ${sisterUp}</div><div><strong>Band Down (Snugger Band):</strong> ${sisterDown}</div>`;
    }
  },

  // =========================================================================
  // 49. Fuel Cost Calculator (Road Trip & Commute Expense)
  // =========================================================================
  setFuelCostPreset(dist, eff, price, pass, rt) {
    const elDist = document.getElementById('fc-distance');
    const elEff = document.getElementById('fc-efficiency');
    const elPrice = document.getElementById('fc-price');
    const elPass = document.getElementById('fc-passengers');
    const elRt = document.getElementById('fc-roundtrip');
    if (elDist) elDist.value = dist;
    if (elEff) elEff.value = eff;
    if (elPrice) elPrice.value = price;
    if (elPass) elPass.value = pass;
    if (elRt) elRt.checked = !!rt;
    this.calcFuelCost();
  },

  calcFuelCost() {
    const rDist = parseFloat(document.getElementById('fc-distance')?.value);
    const unitDist = document.getElementById('fc-unit-dist')?.value || 'miles';
    const rEff = parseFloat(document.getElementById('fc-efficiency')?.value);
    const unitEff = document.getElementById('fc-unit-eff')?.value || 'mpg-us';
    const rPrice = parseFloat(document.getElementById('fc-price')?.value);
    const rPass = parseInt(document.getElementById('fc-passengers')?.value || '', 10);
    const roundTrip = document.getElementById('fc-roundtrip')?.checked || false;

    const distanceIn = isNaN(rDist) ? 0 : Math.max(0, rDist);
    const effIn = isNaN(rEff) ? 0 : rEff;
    const priceIn = isNaN(rPrice) ? 0 : Math.max(0, rPrice);
    const passengers = isNaN(rPass) ? 1 : Math.max(1, rPass);

    const setT = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    if (effIn <= 0) {
      setT('fc-res-total', 'Efficiency > 0');
      setT('fc-res-split', '—');
      setT('fc-res-fuel-vol', '—');
      setT('fc-res-per-unit-dist', '—');
      setT('fc-res-oneway-dist', '—');
      setT('fc-res-savings', '—');
      return;
    }

    const totalDist = roundTrip ? distanceIn * 2 : distanceIn;

    // Convert everything to miles and US gallons for calculation
    let distMiles = totalDist;
    if (unitDist === 'km') distMiles = totalDist * 0.621371;

    let mpgUS = effIn;
    if (unitEff === 'mpg-imp') mpgUS = effIn / 1.20095;
    else if (unitEff === 'l100km') mpgUS = 235.215 / effIn;
    else if (unitEff === 'kml') mpgUS = effIn * 2.35215;

    const gallonsNeeded = distMiles / mpgUS;
    const litersNeeded = gallonsNeeded * 3.78541;

    // If unit price is per liter vs per gallon
    const isPerLiter = document.getElementById('fc-price-unit')?.value === 'liter';
    const totalCost = isPerLiter ? (litersNeeded * priceIn) : (gallonsNeeded * priceIn);
    const costPerPerson = totalCost / passengers;
    const costPerUnitDist = totalDist > 0 ? (totalCost / totalDist) : 0;

    // Savings at +5 MPG
    const efficientGallons = distMiles / (mpgUS + 5);
    const savings = Math.max(0, (gallonsNeeded - efficientGallons) * (isPerLiter ? (priceIn * 3.78541) : priceIn));

    setT('fc-res-total', '$' + totalCost.toFixed(2));
    setT('fc-res-split', passengers > 1 ? '$' + costPerPerson.toFixed(2) + ' per person (' + passengers + ' passengers)' : 'Single driver (no carpool split)');
    setT('fc-res-fuel-vol', gallonsNeeded.toFixed(2) + ' gal / ' + litersNeeded.toFixed(1) + ' L');
    setT('fc-res-per-unit-dist', '$' + costPerUnitDist.toFixed(3) + ' / ' + (unitDist === 'km' ? 'km' : 'mile'));
    setT('fc-res-oneway-dist', distanceIn.toLocaleString() + ' ' + unitDist + (roundTrip ? ' (Roundtrip: ' + totalDist.toLocaleString() + ' ' + unitDist + ')' : ''));
    setT('fc-res-savings', 'Save $' + savings.toFixed(2) + ' if fuel economy improves by 5 MPG');
  },

  // =========================================================================
  // 53. Mileage Calculator (IRS Reimbursement & Commute Expense)
  // =========================================================================
  setMileagePurpose(purpose, rate) {
    const rateEl = document.getElementById('mc-rate');
    if (rateEl) rateEl.value = rate;
    this.calcMileage();
  },

  calcMileage() {
    const rMiles = parseFloat(document.getElementById('mc-miles')?.value);
    const rRate = parseFloat(document.getElementById('mc-rate')?.value);
    const rTolls = parseFloat(document.getElementById('mc-tolls')?.value);
    const rBracket = parseFloat(document.getElementById('mc-tax-bracket')?.value);
    const unitDist = document.getElementById('mc-unit-dist')?.value || 'miles';

    const miles = isNaN(rMiles) ? 0 : Math.max(0, rMiles);
    const rate = isNaN(rRate) ? 0 : Math.max(0, rRate);
    const tolls = isNaN(rTolls) ? 0 : Math.max(0, rTolls);
    const taxBracket = isNaN(rBracket) ? 0 : Math.max(0, rBracket);

    const mileageAmount = miles * rate;
    const totalDeduction = mileageAmount + tolls;
    const taxSavings = totalDeduction * taxBracket;
    const effectiveRate = miles > 0 ? (totalDeduction / miles) : 0;
    const annualCommute = totalDeduction * 12;

    const setT = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setT('mc-res-total', '$' + totalDeduction.toFixed(2));
    setT('mc-res-tax-savings', 'Est. Tax Savings: $' + taxSavings.toFixed(2) + ' at ' + (taxBracket * 100).toFixed(0) + '% bracket');
    setT('mc-res-mileage-amt', '$' + mileageAmount.toFixed(2));
    setT('mc-res-tolls-amt', '$' + tolls.toFixed(2));
    setT('mc-res-effective-rate', '$' + effectiveRate.toFixed(3) + ' / ' + (unitDist === 'km' ? 'km' : 'mi'));
    setT('mc-res-annual-proj', '$' + annualCommute.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' / year');
    setT('mc-res-operating-cost', '~$' + (miles * 0.28).toFixed(2) + ' (Gas + Wear & Tear)');
  },
  // Initialize listeners
  init() {
    // 1. GPA Calculator
    this.initGPA();

    // 2. Stair Calculator
    ['stair-rise', 'stair-target-riser', 'stair-tread'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this.calcStairs());
    });
    this.calcStairs();

    // 3. Gravel Calculator
    ['gravel-l', 'gravel-w', 'gravel-depth', 'gravel-density'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this.calcGravel());
      document.getElementById(id)?.addEventListener('change', () => this.calcGravel());
    });
    this.calcGravel();

    // 4. Density Calculator
    document.getElementById('density-preset')?.addEventListener('change', () => this.updateDensityPreset());
    ['density-solve', 'density-mass', 'density-vol', 'density-val'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this.calcDensity());
      document.getElementById(id)?.addEventListener('change', () => this.calcDensity());
    });
    this.calcDensity();

    // 5. Grade Calculator
    ['grade-desired', 'grade-weight', 'grade-current'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this.calcFinalGrade());
    });
    this.renderGradeCategories();
    this.calcFinalGrade();

    // 6. Bra Size Calculator
    ['bra-snug', 'bra-loose', 'bra-standing', 'bra-leaning'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this.calcBraSize());
    });
    this.calcBraSize();

    // 7. Fuel Cost Calculator
    ['fc-distance', 'fc-unit-dist', 'fc-efficiency', 'fc-unit-eff', 'fc-price', 'fc-price-unit', 'fc-passengers', 'fc-roundtrip'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this.calcFuelCost());
      document.getElementById(id)?.addEventListener('change', () => this.calcFuelCost());
    });
    this.calcFuelCost();

    // 8. Mileage Calculator
    ['mc-miles', 'mc-rate', 'mc-tolls', 'mc-tax-bracket', 'mc-unit-dist'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this.calcMileage());
      document.getElementById(id)?.addEventListener('change', () => this.calcMileage());
    });
    this.calcMileage();

    // Category filter pills
    document.querySelectorAll('.other-filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const filterKey = btn.dataset.filter || 'all';
        this.filterCatalog(filterKey, btn);
      });
    });

    // Switcher pills inside detail view
    document.querySelectorAll('#other-detail-view .switcher-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        const target = pill.dataset.target;
        if (target) this.openCalculator(target);
      });
    });
  },

  // ------------------------------------------------------------------------
  // Utilities Catalog vs Detail View Management
  // ------------------------------------------------------------------------
  currentFilter: 'all',

  filterCatalog(filterKey, btnEl) {
    this.currentFilter = filterKey || 'all';

    // Reset any active search query
    const searchInp = document.getElementById('other-catalog-search');
    if (searchInp && searchInp.value) {
      searchInp.value = '';
      const clearBtn = document.getElementById('other-catalog-search-clear');
      if (clearBtn) clearBtn.style.display = 'none';
      const secEl = document.getElementById('other-search-results-section');
      if (secEl) secEl.style.display = 'none';
    }

    // Update active filter pill
    document.querySelectorAll('.other-filter-pill').forEach(btn => {
      const match = (btnEl && btn === btnEl) || (!btnEl && btn.dataset.filter === filterKey);
      btn.classList.toggle('active', !!match);
    });

    const catalogView = document.getElementById('other-catalog-view');
    const detailView = document.getElementById('other-detail-view');
    if (detailView && detailView.style.display !== 'none') {
      detailView.style.display = 'none';
      if (catalogView) catalogView.style.display = 'block';
    }

    const visibleCount = window.SuiteSearchEngine.filterTopics('other', filterKey);

    const badge = document.getElementById('other-count-badge');
    if (badge) {
      if (filterKey === 'date') {
        badge.textContent = `${visibleCount} Date and Time Utilities`;
      } else if (filterKey === 'internet') {
        badge.textContent = `${visibleCount} Internet Tools`;
      } else if (filterKey === 'housing') {
        badge.textContent = `${visibleCount} Housing/Building Calculators`;
      } else if (filterKey === 'everyday') {
        badge.textContent = `${visibleCount} Everyday Utility Calculators`;
      } else if (filterKey === 'weather') {
        badge.textContent = `${visibleCount} Weather Calculators`;
      } else if (filterKey === 'transportation') {
        badge.textContent = `${visibleCount} Transportation Calculators`;
      } else if (filterKey === 'measurements') {
        badge.textContent = `${visibleCount} Various Measurements/Units Calculators`;
      } else if (filterKey === 'entertainment') {
        badge.textContent = `${visibleCount} Entertainment/Anecdotes Calculators`;
      } else if (filterKey === 'electronics') {
        badge.textContent = `${visibleCount} Electronics/Circuits Tools`;
      } else {
        badge.textContent = `${visibleCount} Daily Utilities & Tools`;
      }
    }

    if (window.AppRouter && !window.AppRouter.isDispatching) {
      window.AppRouter.onCatalogOpened('other', filterKey);
    }
  },

  showCatalog() {
    const catalogView = document.getElementById('other-catalog-view');
    const detailView = document.getElementById('other-detail-view');
    if (catalogView) catalogView.style.display = 'block';
    if (detailView) detailView.style.display = 'none';
    const searchInput = document.getElementById('other-catalog-search');
    if (searchInput && searchInput.value) {
      this.searchCatalog(searchInput.value);
    } else {
      this.filterCatalog(this.currentFilter || 'all');
      const noResults = document.getElementById('other-no-results');
      if (noResults) noResults.style.display = 'none';
    }
    if (window.AppRouter && !window.AppRouter.isDispatching) {
      window.AppRouter.onCatalogOpened('other', this.currentFilter);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  searchCatalog(query) {
    const detailView = document.getElementById('other-detail-view');
    const catalogView = document.getElementById('other-catalog-view');
    if (detailView && detailView.style.display !== 'none' && (query || '').trim() !== '') {
      detailView.style.display = 'none';
      if (catalogView) catalogView.style.display = 'block';
    }

    if (window.SuiteSearchEngine) {
      window.SuiteSearchEngine.search('other', query);
    }
  },

  resetSearch() {
    if (window.SuiteSearchEngine) {
      window.SuiteSearchEngine.reset('other');
    } else {
      const input = document.getElementById('other-catalog-search');
      if (input) input.value = '';
    }
  },

  openCalculator(calcId) {
    const catalogView = document.getElementById('other-catalog-view');
    const detailView = document.getElementById('other-detail-view');
    if (catalogView) catalogView.style.display = 'none';
    if (detailView) detailView.style.display = 'block';

    if (window.updateActiveCalculatorTitle) {
      window.updateActiveCalculatorTitle('other', calcId);
    }

    document.querySelectorAll('.other-calc-unit').forEach(panel => {
      panel.style.display = panel.id === calcId ? 'block' : 'none';
    });

    document.querySelectorAll('#other-detail-view .switcher-pill').forEach(pill => {
      pill.classList.toggle('active', pill.dataset.target === calcId);
    });

    const activePill = document.querySelector('#other-detail-view .switcher-pill.active');
    if (activePill) {
      var cont = activePill.closest('.switcher-pill-group');
      if (cont) {
        cont.scrollTo({ left: activePill.offsetLeft - (cont.clientWidth / 2) + (activePill.offsetWidth / 2), behavior: 'smooth' });
      }
    }

    // Automatically trigger initial calculation when opening tool
    try {
      if (calcId === 'sec-grade-calc') { if (this.gradeMode === 'weighted') { this.renderGradeCategories(); this.calcWeightedGrade(); } else { this.calcFinalGrade(); } }
      else if (calcId === 'sec-bra-size-calc') this.calcBraSize();
      else if (calcId === 'sec-fuel-cost-calc') this.calcFuelCost();
      else if (calcId === 'sec-mileage-calc') this.calcMileage();
      else if (calcId === 'sec-gpa-calc') { this.renderCourses(); }
    } catch (e) {
      console.warn('Initial calculation error for ' + calcId, e);
    }

    if (window.AppRouter && !window.AppRouter.isDispatching) {
      window.AppRouter.onCalculatorOpened(calcId, 'other');
    }

    if (window.SeoGuide) {
      window.SeoGuide.updateGuide(calcId, 'other');
    }

    if (window.scrollToActiveCalculator) { window.scrollToActiveCalculator('other'); } else { window.scrollTo({ top: 0, behavior: 'smooth' }); }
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

window.OtherCalcs = OtherCalcs;
