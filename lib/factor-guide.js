export function getFactorGuideHtml() {
  return `
    <section class="factor-guide-root" id="factor-seo-guide" aria-label="Universal Factoring Guide, Worked Examples &amp; FAQ">
      <!-- 1. Universal Number Classifications Explained -->
      <article class="factor-guide-card">
        <h2>Understanding Factors, Prime Factorization &amp; Number Classifications</h2>
        <p>
          This <strong>factoring calculator</strong> and <strong>all divisors calculator</strong> works for any non-zero whole number <em>N</em>. Use the classifications below to interpret the properties computed for your integer:
        </p>
        <div class="factor-class-grid">
          <div class="factor-class-card">
            <h3>Prime vs. Composite</h3>
            <p style="margin:0;">
              A <strong>prime number</strong> has exactly two positive divisors (<code>1</code> and itself). A <strong>composite number</strong> has three or more positive divisors and can be broken down into smaller prime factors. The integer <code>1</code> has only one divisor and is neither prime nor composite.
            </p>
          </div>
          <div class="factor-class-card">
            <h3>Aliquot Types (Perfect, Abundant, Deficient)</h3>
            <p style="margin:0;">
              Summing all proper divisors <code>s(N) = &sigma;(N) &minus; N</code> classifies an integer as <strong>Perfect</strong> when <code>s(N) = N</code>, <strong>Abundant</strong> when <code>s(N) &gt; N</code>, or <strong>Deficient</strong> when <code>s(N) &lt; N</code>.
            </p>
          </div>
          <div class="factor-class-card">
            <h3>Positive &amp; Negative Factors</h3>
            <p style="margin:0;">
              Every positive factor <em>a</em> has an additive opposite <em>&minus;a</em> that also divides <em>N</em> cleanly. Enabling <strong>positive and negative factors</strong> pairs negative divisors so every pair satisfies <code>a &times; b = N</code>.
            </p>
          </div>
        </div>
      </article>

      <!-- 2. Dedicated Worked Factoring Examples Section -->
      <article class="factor-guide-card">
        <h2>Worked Factoring Examples</h2>
        <p>
          See how the &radic;<em>N</em> trial division method, factor pairs calculator, and <strong>divisor count formula</strong> work in practice, or click any row in the reference table to load that number into the calculator above.
        </p>

        <div class="factor-worked-examples-grid">
          <div class="factor-example-card">
            <h3>Example 1: Composite Number (120)</h3>
            <p><strong>Trial Division Bound:</strong> Test <code>a = 1</code> up to <code>&lfloor;&radic;120&rfloor; = 10</code>.</p>
            <p><strong>Factor Pairs:</strong> <code>(1 &times; 120)</code>, <code>(2 &times; 60)</code>, <code>(3 &times; 40)</code>, <code>(4 &times; 30)</code>, <code>(5 &times; 24)</code>, <code>(6 &times; 20)</code>, <code>(8 &times; 15)</code>, <code>(10 &times; 12)</code>.</p>
            <p><strong>Prime Factorization &amp; Formula:</strong> <code>120 = 2&sup3; &times; 3&sup1; &times; 5&sup1;</code> &rArr; <code>&tau;(120) = (3+1)(1+1)(1+1) = 16 factors</code>.</p>
          </div>

          <div class="factor-example-card">
            <h3>Example 2: Prime Number (29)</h3>
            <p><strong>Trial Division Bound:</strong> Test <code>a = 1</code> up to <code>&lfloor;&radic;29&rfloor; = 5</code>.</p>
            <p><strong>Factor Pairs:</strong> Dividing by <code>2, 3, 4, 5</code> leaves non-zero remainders, leaving only <code>(1 &times; 29)</code>.</p>
            <p><strong>Prime Factorization &amp; Formula:</strong> <code>29 = 29&sup1;</code> &rArr; <code>&tau;(29) = (1 + 1) = 2 factors</code> (Prime).</p>
          </div>
        </div>

        <div class="factor-table-wrap">
          <table class="factor-examples-table">
            <thead>
              <tr>
                <th>Number</th>
                <th>All Positive Factors</th>
                <th>Total Factors</th>
                <th>Prime Factorization</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              <tr class="factor-clickable-row" onclick="MathCalcs.loadFactorFromTable(12)">
                <td><button type="button" class="factor-ref-num-btn" onclick="event.stopPropagation(); MathCalcs.loadFactorFromTable(12)">12</button></td>
                <td>1, 2, 3, 4, 6, 12</td>
                <td>6</td>
                <td>2&sup2; &times; 3</td>
                <td>Composite (Abundant)</td>
              </tr>
              <tr class="factor-clickable-row" onclick="MathCalcs.loadFactorFromTable(24)">
                <td><button type="button" class="factor-ref-num-btn" onclick="event.stopPropagation(); MathCalcs.loadFactorFromTable(24)">24</button></td>
                <td>1, 2, 3, 4, 6, 8, 12, 24</td>
                <td>8</td>
                <td>2&sup3; &times; 3</td>
                <td>Composite (Abundant)</td>
              </tr>
              <tr class="factor-clickable-row" onclick="MathCalcs.loadFactorFromTable(36)">
                <td><button type="button" class="factor-ref-num-btn" onclick="event.stopPropagation(); MathCalcs.loadFactorFromTable(36)">36</button></td>
                <td>1, 2, 3, 4, 6, 9, 12, 18, 36</td>
                <td>9</td>
                <td>2&sup2; &times; 3&sup2;</td>
                <td>Composite &bull; Perfect Square</td>
              </tr>
              <tr class="factor-clickable-row" onclick="MathCalcs.loadFactorFromTable(48)">
                <td><button type="button" class="factor-ref-num-btn" onclick="event.stopPropagation(); MathCalcs.loadFactorFromTable(48)">48</button></td>
                <td>1, 2, 3, 4, 6, 8, 12, 16, 24, 48</td>
                <td>10</td>
                <td>2&#8308; &times; 3</td>
                <td>Composite (Abundant)</td>
              </tr>
              <tr class="factor-clickable-row" onclick="MathCalcs.loadFactorFromTable(60)">
                <td><button type="button" class="factor-ref-num-btn" onclick="event.stopPropagation(); MathCalcs.loadFactorFromTable(60)">60</button></td>
                <td>1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60</td>
                <td>12</td>
                <td>2&sup2; &times; 3 &times; 5</td>
                <td>Composite (Abundant)</td>
              </tr>
              <tr class="factor-clickable-row" onclick="MathCalcs.loadFactorFromTable(72)">
                <td><button type="button" class="factor-ref-num-btn" onclick="event.stopPropagation(); MathCalcs.loadFactorFromTable(72)">72</button></td>
                <td>1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72</td>
                <td>12</td>
                <td>2&sup3; &times; 3&sup2;</td>
                <td>Composite (Abundant)</td>
              </tr>
              <tr class="factor-clickable-row" onclick="MathCalcs.loadFactorFromTable(100)">
                <td><button type="button" class="factor-ref-num-btn" onclick="event.stopPropagation(); MathCalcs.loadFactorFromTable(100)">100</button></td>
                <td>1, 2, 4, 5, 10, 20, 25, 50, 100</td>
                <td>9</td>
                <td>2&sup2; &times; 5&sup2;</td>
                <td>Composite &bull; Perfect Square</td>
              </tr>
              <tr class="factor-clickable-row" onclick="MathCalcs.loadFactorFromTable(120)">
                <td><button type="button" class="factor-ref-num-btn" onclick="event.stopPropagation(); MathCalcs.loadFactorFromTable(120)">120</button></td>
                <td>1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30, 40, 60, 120</td>
                <td>16</td>
                <td>2&sup3; &times; 3 &times; 5</td>
                <td>Composite (Abundant)</td>
              </tr>
              <tr class="factor-clickable-row" onclick="MathCalcs.loadFactorFromTable(360)">
                <td><button type="button" class="factor-ref-num-btn" onclick="event.stopPropagation(); MathCalcs.loadFactorFromTable(360)">360</button></td>
                <td>1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 60, 72, 90, 120, 180, 360</td>
                <td>24</td>
                <td>2&sup3; &times; 3&sup2; &times; 5</td>
                <td>Composite (Highly Composite)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>

      <!-- 3. Related Math Calculators Internal Linking Bar -->
      <article class="factor-guide-card">
        <h2>Related Math Calculators</h2>
        <p style="margin:0;">Explore companion tools for common multiples, greatest common divisors, prime decompositions, and fraction reduction:</p>
        <div class="factor-related-grid">
          <a class="factor-related-card" href="/math/least-common-multiple-calculator" onclick="MathCalcs.openCalculator('sec-lcm-calc'); return false;">
            <span class="factor-related-title">LCM Calculator &rarr;</span>
            <span class="factor-related-desc">Find the Least Common Multiple across two or more integers.</span>
          </a>
          <a class="factor-related-card" href="/math/greatest-common-factor-calculator" onclick="MathCalcs.openCalculator('sec-gcf-calc'); return false;">
            <span class="factor-related-title">GCF / HCF Calculator &rarr;</span>
            <span class="factor-related-desc">Compute the Greatest Common Factor &amp; shared divisors.</span>
          </a>
          <a class="factor-related-card" href="/math/gcd-calculator" onclick="MathCalcs.openCalculator('sec-gcd-calc'); return false;">
            <span class="factor-related-title">Prime Factorization Calculator &rarr;</span>
            <span class="factor-related-desc">Compare prime factorizations alongside GCD and LCM.</span>
          </a>
          <a class="factor-related-card" href="/math/ratio-calculator" onclick="MathCalcs.openCalculator('sec-ratio-calc'); return false;">
            <span class="factor-related-title">Fraction Simplifier &rarr;</span>
            <span class="factor-related-desc">Reduce ratios and fractions to lowest terms using common factors.</span>
          </a>
        </div>
      </article>

      <!-- 4. Universal FAQ Accordion (Zero hardcoded examples) -->
      <article class="factor-guide-card">
        <h2>Frequently Asked Questions</h2>
        <div class="factor-faq-list">
          <details class="factor-faq-item" open>
            <summary>
              <span>What is a factor of a number?</span>
              <span class="factor-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="factor-faq-answer">
              A <strong>factor</strong> (also called a divisor) of an integer <em>N</em> is any whole number <em>a</em> that divides <em>N</em> evenly with zero remainder. Equivalently, <em>a</em> is a factor of <em>N</em> whenever there exists an integer <em>b</em> such that <em>a &times; b = N</em>.
            </div>
          </details>

          <details class="factor-faq-item">
            <summary>
              <span>How do you find all factors and factor pairs of any integer?</span>
              <span class="factor-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="factor-faq-answer">
              Use trial division from 1 up to &lfloor;&radic;<em>N</em>&rfloor;. Whenever <em>N</em> mod <em>a</em> = 0, both <em>a</em> and the quotient <em>b = N &divide; a</em> form a factor pair (<em>a</em>, <em>b</em>). Sorting all collected values lists all positive factors of a number without duplicates.
            </div>
          </details>

          <details class="factor-faq-item">
            <summary>
              <span>What is the formula for the total number of factors?</span>
              <span class="factor-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="factor-faq-answer">
              Write any integer <em>N &gt; 1</em> in prime-power form <em>N = p&#8321;<sup>e&#8321;</sup> &times; p&#8322;<sup>e&#8322;</sup> &times; &hellip; &times; p<sub>k</sub><sup>e<sub>k</sub></sup></em>. The divisor count formula gives the total number of positive factors as <strong>&tau;(N) = (e&#8321; + 1)(e&#8322; + 1)&hellip;(e<sub>k</sub> + 1)</strong>.
            </div>
          </details>

          <details class="factor-faq-item">
            <summary>
              <span>How does a prime factor tree work?</span>
              <span class="factor-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="factor-faq-answer">
              A prime factor tree starts with the integer <em>N</em> at the root and splits each composite node into two smaller factors—such as its smallest prime factor on one branch and the remaining quotient on the other—until every leaf node is a prime number. Multiplying all prime leaves equals <em>N</em>.
            </div>
          </details>

          <details class="factor-faq-item">
            <summary>
              <span>What is the difference between factors, prime factors, and multiples?</span>
              <span class="factor-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="factor-faq-answer">
              <strong>Factors</strong> are integers that divide <em>N</em> evenly and are bounded between 1 and |<em>N</em>|. <strong>Prime factors</strong> are the subset of factors that are prime numbers and form the building blocks of <em>N</em>. <strong>Multiples</strong> are infinite products formed by multiplying <em>N</em> by 1, 2, 3, &hellip;.
            </div>
          </details>

          <details class="factor-faq-item">
            <summary>
              <span>How are negative factors calculated?</span>
              <span class="factor-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="factor-faq-answer">
              Every positive divisor <em>a</em> of an integer <em>N</em> also has a negative counterpart &minus;<em>a</em>. For a positive <em>N</em>, negative pairs (&minus;<em>a</em> &times; &minus;<em>b</em>) multiply to +<em>N</em>; for a negative <em>N</em>, signed pairs (&minus;<em>a</em> &times; <em>b</em>) and (<em>a</em> &times; &minus;<em>b</em>) multiply to <em>N</em>.
            </div>
          </details>
        </div>
      </article>
    </section>
  `;
}
