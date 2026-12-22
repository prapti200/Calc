export interface SlopeFaqItem {
  q: string;
  a: string;
}

export const SLOPE_SEO_META = {
  title: 'Slope Calculator – Find Gradient, Line Equations & Graph | Numzyra',
  description:
    'Free online Slope Calculator & Gradient Calculator to find slope (m), slope-intercept form (y = mx + b), standard form, angle of incline, percentage grade, and an interactive coordinate graph.',
  keywords: [
    'slope calculator',
    'gradient calculator',
    'slope intercept form',
    'angle of incline',
    'rise over run calculator',
    'slope between two points',
    'percentage grade calculator',
    'perpendicular slope calculator',
    'point slope distance calculator',
  ],
  canonical: 'https://numzyra.com/math/slope-calculator',
} as const;

export const SLOPE_FAQS: SlopeFaqItem[] = [
  {
    q: 'How do you find the slope between two points?',
    a: 'To find the slope (m) between two points (x₁, y₁) and (x₂, y₂), subtract the y-coordinates to get the vertical rise (Δy = y₂ − y₁) and subtract the x-coordinates to get the horizontal run (Δx = x₂ − x₁), then divide: m = (y₂ − y₁) / (x₂ − x₁). Once you have m, substitute one point into y = mx + b to solve for the y-intercept b = y₁ − m·x₁.',
  },
  {
    q: 'What is the difference between slope and percentage grade?',
    a: 'Slope (m) expresses steepness as a unitless ratio of vertical rise divided by horizontal run (rise / run), whereas percentage grade expresses that same ratio as a percentage: Grade (%) = m × 100%. For example, an ADA wheelchair ramp with a 1:12 ratio has a slope of m = 1/12 ≈ 0.0833 and a percentage grade of 8.33%.',
  },
  {
    q: 'How do you find a second point if you know one point, slope, and distance?',
    a: 'When you know a starting point (x₁, y₁), slope m, and straight-line distance d, compute the horizontal and vertical displacements using Δx = d / √(1 + m²) and Δy = m · Δx (or Δx = d · cos θ and Δy = d · sin θ if using angle θ). Adding (+Δx, +Δy) gives the forward Point 2, and subtracting (−Δx, −Δy) gives the backward Point 2 along the same line.',
  },
  {
    q: 'Why is the slope of a vertical line undefined?',
    a: 'A vertical line has identical x-coordinates at every point (x₁ = x₂), which makes the horizontal run Δx = x₂ − x₁ = 0. Because the slope formula m = Δy / Δx requires dividing by Δx, and division by zero is mathematically undefined, a vertical line has an undefined slope and is written simply as x = x₁.',
  },
];

export const SLOPE_SOFTWARE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Slope Calculator – Find Gradient, Line Equations & Graph',
  url: SLOPE_SEO_META.canonical,
  operatingSystem: 'Any',
  applicationCategory: 'EducationalApplication',
  description: SLOPE_SEO_META.description,
  keywords: SLOPE_SEO_META.keywords.join(', '),
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
};

export const SLOPE_FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: SLOPE_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
};

export const SLOPE_BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://numzyra.com/',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Math & Algebra Solvers',
      item: 'https://numzyra.com/math',
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Slope Calculator',
      item: SLOPE_SEO_META.canonical,
    },
  ],
};

export function getSlopeGuideHtml(): string {
  return `
    <section class="slope-guide-root" id="slope-seo-guide" aria-label="Slope Formulas, Types of Slope, Worked Example &amp; FAQ">
      <!-- Privacy & Verification Banner -->
      <div class="slope-guide-banner">
        <div class="slope-guide-banner-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            <polyline points="9 12 11 14 15 10"></polyline>
          </svg>
        </div>
        <div>
          <div class="slope-guide-banner-title">
            <span>100% Client-Side Coordinate Geometry Engine</span>
            <span class="slope-guide-badge">Exact Fractions &amp; IEEE 754 Precision</span>
          </div>
          <p class="slope-guide-banner-sub">
            All coordinate plotting, rational fraction reduction, trigonometric angle conversions, and line equations execute instantaneously in your browser.
          </p>
        </div>
      </div>

      <!-- 1. How to Calculate Slope (Formulas & Rules) -->
      <article class="slope-guide-card">
        <h2>How to Calculate Slope (Formulas &amp; Rules)</h2>
        <p>
          In coordinate geometry, the <strong>slope</strong> (also called the <strong>gradient</strong>, denoted by <code>m</code>) measures the steepness and direction of a straight line. Whether you are graphing linear equations in algebra, checking ADA wheelchair ramp compliance, or calculating roof pitch, five core formulas govern every line:
        </p>

        <div class="slope-formula-grid">
          <div class="slope-formula-item">
            <div class="slope-formula-tag">1. Rise Over Run Formula</div>
            <div class="slope-formula-math">m = (y&#8322; &minus; y&#8321;) / (x&#8322; &minus; x&#8321;) = &Delta;y / &Delta;x</div>
            <p>
              <strong>Rise (&Delta;y)</strong> is the vertical change between two points, and <strong>Run (&Delta;x)</strong> is the horizontal change. Positive <code>m</code> slopes upward left-to-right; negative <code>m</code> slopes downward.
            </p>
          </div>

          <div class="slope-formula-item">
            <div class="slope-formula-tag">2. Slope-Intercept Form</div>
            <div class="slope-formula-math">y = mx + b &nbsp;|&nbsp; b = y&#8321; &minus; m&middot;x&#8321;</div>
            <p>
              Here <code>m</code> is the slope and <code>b</code> is the y-intercept where the line crosses the vertical y-axis at <code>(0, b)</code>. Standard form rearranges this into <code>Ax + By = C</code>.
            </p>
          </div>

          <div class="slope-formula-item">
            <div class="slope-formula-tag">3. Angle of Incline (&theta;)</div>
            <div class="slope-formula-math">&theta; = arctan(m) = atan((y&#8322; &minus; y&#8321;) / (x&#8322; &minus; x&#8321;))</div>
            <p>
              Converts the slope ratio into an angle relative to the horizontal axis. Multiply radians by <code>180 / &pi;</code> to obtain degrees (from <code>&minus;90&deg;</code> to <code>+90&deg;</code>).
            </p>
          </div>

          <div class="slope-formula-item">
            <div class="slope-formula-tag">4. Percentage Grade (%)</div>
            <div class="slope-formula-math">Grade (%) = m &times; 100% = (&Delta;y / &Delta;x) &times; 100%</div>
            <p>
              Commonly used in road engineering, railways, and accessibility ramps. A 1:12 wheelchair ramp has <code>m = 1/12 &asymp; 0.0833</code>, which equals an <strong>8.33% grade</strong>.
            </p>
          </div>

          <div class="slope-formula-item is-wide">
            <div class="slope-formula-tag">5. Parallel &amp; Perpendicular Slope Rules</div>
            <div class="slope-formula-math">Parallel: m&#8346; = m &nbsp;&nbsp;|&nbsp;&nbsp; Perpendicular: m&#8869; = &minus;1 / m &nbsp;(m &middot; m&#8869; = &minus;1)</div>
            <p>
              <strong>Parallel lines</strong> have identical slopes and never intersect. <strong>Perpendicular lines</strong> intersect at a 90&deg; right angle and have slopes that are negative reciprocals (flip the fraction and reverse the sign). For example, a line with slope <code>2/3</code> is perpendicular to a line with slope <code>&minus;3/2</code>. A horizontal line (<code>m = 0</code>) is perpendicular to a vertical line (<code>undefined</code>).
            </p>
          </div>
        </div>
      </article>

      <!-- 2. The 4 Types of Slope (Visual Guide) -->
      <article class="slope-guide-card">
        <h2>The 4 Types of Slope (Visual Guide)</h2>
        <p>
          Reading a line from left to right immediately reveals which of the four slope categories it belongs to:
        </p>

        <div class="slope-types-grid">
          <div class="slope-type-card">
            <div class="slope-type-svg" aria-hidden="true">
              <svg viewBox="0 0 140 90" width="140" height="90">
                <line x1="16" y1="74" x2="128" y2="74" stroke="#CBD5E1" stroke-width="1.5"/>
                <line x1="22" y1="12" x2="22" y2="80" stroke="#CBD5E1" stroke-width="1.5"/>
                <line x1="30" y1="64" x2="114" y2="20" stroke="#2563EB" stroke-width="3" stroke-linecap="round"/>
                <polygon points="114,20 103,21 108,29" fill="#2563EB"/>
                <circle cx="46" cy="55.6" r="4" fill="#2563EB"/>
                <circle cx="96" cy="29.4" r="4" fill="#0EA5E9"/>
              </svg>
            </div>
            <span class="slope-type-pill is-pos">m &gt; 0</span>
            <h3>Positive Slope</h3>
            <p>Line rises upward from left to right. Both <code>x</code> and <code>y</code> increase together.</p>
            <div class="slope-type-example"><strong>Real-world:</strong> Wheelchair ramp ascent, climbing stairs, pitched roof side.</div>
          </div>

          <div class="slope-type-card">
            <div class="slope-type-svg" aria-hidden="true">
              <svg viewBox="0 0 140 90" width="140" height="90">
                <line x1="16" y1="74" x2="128" y2="74" stroke="#CBD5E1" stroke-width="1.5"/>
                <line x1="22" y1="12" x2="22" y2="80" stroke="#CBD5E1" stroke-width="1.5"/>
                <line x1="30" y1="22" x2="114" y2="66" stroke="#DC2626" stroke-width="3" stroke-linecap="round"/>
                <polygon points="114,66 108,57 103,65" fill="#DC2626"/>
                <circle cx="46" cy="30.4" r="4" fill="#DC2626"/>
                <circle cx="96" cy="56.6" r="4" fill="#F97316"/>
              </svg>
            </div>
            <span class="slope-type-pill is-neg">m &lt; 0</span>
            <h3>Negative Slope</h3>
            <p>Line falls downward from left to right. As <code>x</code> increases, <code>y</code> decreases.</p>
            <div class="slope-type-example"><strong>Real-world:</strong> Ski slope descent, downhill mountain road, drainage pipe.</div>
          </div>

          <div class="slope-type-card">
            <div class="slope-type-svg" aria-hidden="true">
              <svg viewBox="0 0 140 90" width="140" height="90">
                <line x1="16" y1="74" x2="128" y2="74" stroke="#CBD5E1" stroke-width="1.5"/>
                <line x1="22" y1="12" x2="22" y2="80" stroke="#CBD5E1" stroke-width="1.5"/>
                <line x1="30" y1="45" x2="116" y2="45" stroke="#059669" stroke-width="3" stroke-linecap="round"/>
                <circle cx="48" cy="45" r="4" fill="#059669"/>
                <circle cx="98" cy="45" r="4" fill="#10B981"/>
              </svg>
            </div>
            <span class="slope-type-pill is-zero">m = 0</span>
            <h3>Zero Slope</h3>
            <p>Perfectly flat horizontal line (<code>&Delta;y = 0</code>). Equation simplifies to <code>y = b</code>.</p>
            <div class="slope-type-example"><strong>Real-world:</strong> Level house floor, flat bridge deck, calm water surface.</div>
          </div>

          <div class="slope-type-card">
            <div class="slope-type-svg" aria-hidden="true">
              <svg viewBox="0 0 140 90" width="140" height="90">
                <line x1="16" y1="74" x2="128" y2="74" stroke="#CBD5E1" stroke-width="1.5"/>
                <line x1="22" y1="12" x2="22" y2="80" stroke="#CBD5E1" stroke-width="1.5"/>
                <line x1="76" y1="16" x2="76" y2="68" stroke="#7C3AED" stroke-width="3" stroke-linecap="round"/>
                <circle cx="76" cy="28" r="4" fill="#7C3AED"/>
                <circle cx="76" cy="56" r="4" fill="#A855F7"/>
              </svg>
            </div>
            <span class="slope-type-pill is-undef">m = Undefined</span>
            <h3>Undefined Slope</h3>
            <p>Straight vertical line (<code>&Delta;x = 0</code>). Division by zero is undefined; equation is <code>x = a</code>.</p>
            <div class="slope-type-example"><strong>Real-world:</strong> Vertical wall, elevator shaft, plumb line or cliff drop.</div>
          </div>
        </div>
      </article>

      <!-- 3. Worked Example -->
      <article class="slope-guide-card">
        <h2>Worked Example</h2>
        <p>
          Find the slope, slope-intercept equation, angle of incline, percentage grade, and distance between the points <strong>(2, 3)</strong> and <strong>(6, 11)</strong>:
        </p>

        <div class="slope-worked-box">
          <ol class="slope-worked-steps">
            <li>
              <strong>Find Rise (&Delta;y) and Run (&Delta;x):</strong>
              <div class="slope-worked-math">&Delta;y = y&#8322; &minus; y&#8321; = 11 &minus; 3 = <strong>8</strong> &nbsp;|&nbsp; &Delta;x = x&#8322; &minus; x&#8321; = 6 &minus; 2 = <strong>4</strong></div>
            </li>
            <li>
              <strong>Calculate Slope (m):</strong>
              <div class="slope-worked-math">m = &Delta;y / &Delta;x = 8 / 4 = <strong>2</strong> (simplified fraction: 2/1)</div>
            </li>
            <li>
              <strong>Solve Slope-Intercept &amp; Standard Form:</strong>
              <div class="slope-worked-math">b = y&#8321; &minus; m&middot;x&#8321; = 3 &minus; 2(2) = &minus;1 &nbsp;&rArr;&nbsp; Slope-Intercept: <strong>y = 2x &minus; 1</strong> &nbsp;|&nbsp; Standard Form: <strong>2x &minus; y = 1</strong></div>
            </li>
            <li>
              <strong>Compute Angle of Incline, Grade &amp; Distance:</strong>
              <div class="slope-worked-math">&theta; = arctan(2) &asymp; <strong>63.43&deg;</strong> &nbsp;|&nbsp; Grade = 2 &times; 100% = <strong>200%</strong> &nbsp;|&nbsp; d = &radic;(4&sup2; + 8&sup2;) = &radic;80 &asymp; <strong>8.9443</strong></div>
            </li>
          </ol>
        </div>
      </article>

      <!-- 4. Frequently Asked Questions (FAQ) -->
      <article class="slope-guide-card">
        <h2>Frequently Asked Questions (FAQ)</h2>
        <div class="slope-faq-list">
          ${SLOPE_FAQS.map(
            (faq, idx) => `
          <details class="slope-faq-item"${idx === 0 ? ' open' : ''}>
            <summary>
              <span>${faq.q}</span>
              <span class="slope-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="slope-faq-answer">
              ${faq.a}
            </div>
          </details>`
          ).join('')}
        </div>
      </article>

      <!-- Companion Geometry & Algebra Tools -->
      <article class="slope-guide-card">
        <h2>Related Geometry &amp; Math Calculators</h2>
        <div class="slope-related-grid">
          <a class="slope-related-card" href="/math/distance-calculator" onclick="MathCalcs.openCalculator('sec-distance-calc'); return false;">
            <span class="slope-related-title">Distance Calculator &rarr;</span>
            <span class="slope-related-desc">Compute 2D &amp; 3D Euclidean distance, displacement, and Manhattan metrics.</span>
          </a>
          <a class="slope-related-card" href="/math/pythagorean-theorem-calculator" onclick="MathCalcs.openCalculator('sec-pythagorean-calc'); return false;">
            <span class="slope-related-title">Pythagorean Theorem &rarr;</span>
            <span class="slope-related-desc">Solve right triangle legs and hypotenuse using a&sup2; + b&sup2; = c&sup2;.</span>
          </a>
          <a class="slope-related-card" href="/math/right-triangle-calculator" onclick="MathCalcs.openCalculator('sec-right-triangle-calc'); return false;">
            <span class="slope-related-title">Right Triangle Calculator &rarr;</span>
            <span class="slope-related-desc">Find missing angles, sides, altitude, and area of any right triangle.</span>
          </a>
          <a class="slope-related-card" href="/math/area-calculator" onclick="MathCalcs.openCalculator('sec-area-calc'); return false;">
            <span class="slope-related-title">Area Calculator &rarr;</span>
            <span class="slope-related-desc">Calculate 2D planar areas and perimeters with instant unit conversions.</span>
          </a>
        </div>
      </article>
    </section>
  `;
}
