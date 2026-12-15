export function getFactorGuideHtml() {
  return `
    <section class="factor-guide-root" id="factor-seo-guide" aria-label="Factor Calculator Guide, Reference Table &amp; FAQ">
      <!-- 1. Common Numbers & Their Factors Reference Table -->
      <article class="factor-guide-card">
        <h2>Common Numbers &amp; Their Factors Reference Table</h2>
        <p>
          Click any number below to load it directly into the <strong>Factor Calculator</strong> above and view its factor pairs, prime factor tree, and live divisor formulas.
        </p>
        <div class="factor-table-wrap">
          <table class="factor-examples-table">
            <thead>
              <tr>
                <th>Number</th>
                <th>All Factors</th>
                <th>Total Factors</th>
                <th>Prime Factorization</th>
                <th>Type (Prime / Composite / Perfect Square)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><button type="button" class="factor-ref-num-btn" onclick="MathCalcs.loadFactorFromTable(12)">12</button></td>
                <td>1, 2, 3, 4, 6, 12</td>
                <td>6</td>
                <td>2&sup2; &times; 3</td>
                <td>Composite (Abundant)</td>
              </tr>
              <tr>
                <td><button type="button" class="factor-ref-num-btn" onclick="MathCalcs.loadFactorFromTable(18)">18</button></td>
                <td>1, 2, 3, 6, 9, 18</td>
                <td>6</td>
                <td>2 &times; 3&sup2;</td>
                <td>Composite (Abundant)</td>
              </tr>
              <tr>
                <td><button type="button" class="factor-ref-num-btn" onclick="MathCalcs.loadFactorFromTable(24)">24</button></td>
                <td>1, 2, 3, 4, 6, 8, 12, 24</td>
                <td>8</td>
                <td>2&sup3; &times; 3</td>
                <td>Composite (Abundant)</td>
              </tr>
              <tr>
                <td><button type="button" class="factor-ref-num-btn" onclick="MathCalcs.loadFactorFromTable(36)">36</button></td>
                <td>1, 2, 3, 4, 6, 9, 12, 18, 36</td>
                <td>9</td>
                <td>2&sup2; &times; 3&sup2;</td>
                <td>Composite &bull; Perfect Square (6&sup2;)</td>
              </tr>
              <tr>
                <td><button type="button" class="factor-ref-num-btn" onclick="MathCalcs.loadFactorFromTable(48)">48</button></td>
                <td>1, 2, 3, 4, 6, 8, 12, 16, 24, 48</td>
                <td>10</td>
                <td>2&#8308; &times; 3</td>
                <td>Composite (Abundant)</td>
              </tr>
              <tr>
                <td><button type="button" class="factor-ref-num-btn" onclick="MathCalcs.loadFactorFromTable(60)">60</button></td>
                <td>1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60</td>
                <td>12</td>
                <td>2&sup2; &times; 3 &times; 5</td>
                <td>Composite (Abundant)</td>
              </tr>
              <tr>
                <td><button type="button" class="factor-ref-num-btn" onclick="MathCalcs.loadFactorFromTable(72)">72</button></td>
                <td>1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72</td>
                <td>12</td>
                <td>2&sup3; &times; 3&sup2;</td>
                <td>Composite (Abundant)</td>
              </tr>
              <tr>
                <td><button type="button" class="factor-ref-num-btn" onclick="MathCalcs.loadFactorFromTable(96)">96</button></td>
                <td>1, 2, 3, 4, 6, 8, 12, 16, 24, 32, 48, 96</td>
                <td>12</td>
                <td>2&#8309; &times; 3</td>
                <td>Composite (Abundant)</td>
              </tr>
              <tr>
                <td><button type="button" class="factor-ref-num-btn" onclick="MathCalcs.loadFactorFromTable(100)">100</button></td>
                <td>1, 2, 4, 5, 10, 20, 25, 50, 100</td>
                <td>9</td>
                <td>2&sup2; &times; 5&sup2;</td>
                <td>Composite &bull; Perfect Square (10&sup2;)</td>
              </tr>
              <tr>
                <td><button type="button" class="factor-ref-num-btn" onclick="MathCalcs.loadFactorFromTable(120)">120</button></td>
                <td>1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30, 40, 60, 120</td>
                <td>16</td>
                <td>2&sup3; &times; 3 &times; 5</td>
                <td>Composite (Abundant)</td>
              </tr>
              <tr>
                <td><button type="button" class="factor-ref-num-btn" onclick="MathCalcs.loadFactorFromTable(360)">360</button></td>
                <td>1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 60, 72, 90, 120, 180, 360</td>
                <td>24</td>
                <td>2&sup3; &times; 3&sup2; &times; 5</td>
                <td>Composite (Highly Composite)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>

      <!-- 2. Number Classifications Explained -->
      <article class="factor-guide-card">
        <h2>Number Classifications Explained</h2>
        <div class="factor-class-grid">
          <div class="factor-class-card">
            <h3>Prime vs. Composite</h3>
            <p style="margin:0;">
              A <strong>prime number</strong> (such as 2, 3, 5, 7, 97) has exactly two positive divisors: <code>1</code> and itself. A <strong>composite number</strong> (such as 36 or 72) has three or more positive divisors. The integer <code>1</code> has only one divisor and is classified as a unit—neither prime nor composite.
            </p>
          </div>
          <div class="factor-class-card">
            <h3>Perfect, Abundant &amp; Deficient</h3>
            <p style="margin:0;">
              Summing all <em>proper divisors</em> (every positive factor except <em>N</em> itself) defines a number&rsquo;s aliquot class: <strong>Perfect</strong> if the sum equals <em>N</em> (e.g., <code>6</code>: 1+2+3 = 6), <strong>Abundant</strong> if greater than <em>N</em> (e.g., <code>72</code>: sum is 123 &gt; 72), and <strong>Deficient</strong> if less than <em>N</em> (e.g., <code>10</code>: 1+2+5 = 8).
            </p>
          </div>
          <div class="factor-class-card">
            <h3>Factors vs. Multiples</h3>
            <p style="margin:0;">
              <strong>Factors</strong> of <em>N</em> divide evenly into <em>N</em> and are always &le; <em>N</em> (a finite set, like the 12 factors of 72). <strong>Multiples</strong> of <em>N</em> are formed by multiplying <em>N</em> by 1, 2, 3, &hellip; (an infinite list: 72, 144, 216, &hellip;).
            </p>
          </div>
        </div>
      </article>

      <!-- 3. Related Math Calculators Internal Linking Bar -->
      <article class="factor-guide-card">
        <h2>Related Math Calculators</h2>
        <p style="margin:0;">Continue exploring divisibility, common denominators, and fraction arithmetic with Numzyra&rsquo;s companion math tools:</p>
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

      <!-- 4. FAQ Accordion -->
      <article class="factor-guide-card">
        <h2>Frequently Asked Questions</h2>
        <div class="factor-faq-list">
          <details class="factor-faq-item" open>
            <summary>
              <span>How do you find all factors of a number?</span>
              <span class="factor-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="factor-faq-answer">
              Divide your integer <em>N</em> by every whole number <em>a</em> from 1 up to &lfloor;&radic;<em>N</em>&rfloor;. Whenever <em>N</em> mod <em>a</em> = 0 (zero remainder), both <em>a</em> and the quotient <em>b = N &divide; a</em> are factors of <em>N</em>. Sorting all collected values gives the complete list of positive factors without duplicates.
            </div>
          </details>

          <details class="factor-faq-item">
            <summary>
              <span>What are the factors and factor pairs of 72?</span>
              <span class="factor-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="factor-faq-answer">
              The 12 positive factors of 72 are <strong>1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, and 72</strong>. Its 6 factor multiplication pairs are (1 &times; 72), (2 &times; 36), (3 &times; 24), (4 &times; 18), (6 &times; 12), and (8 &times; 9), and its prime factorization is 2&sup3; &times; 3&sup2;.
            </div>
          </details>

          <details class="factor-faq-item">
            <summary>
              <span>How do you draw a prime factor tree?</span>
              <span class="factor-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="factor-faq-answer">
              Place your starting number <em>N</em> at the top node and branch downward into two factors whose product equals <em>N</em>—such as the smallest prime factor on the left and the remaining quotient on the right (for example, 72 splits into 2 and 36). Keep branching every composite node until all bottom leaves are prime numbers.
            </div>
          </details>

          <details class="factor-faq-item">
            <summary>
              <span>What is the formula to find the total number of factors?</span>
              <span class="factor-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="factor-faq-answer">
              Write <em>N</em> in prime-power form <em>N = p&#8321;<sup>e&#8321;</sup> &times; p&#8322;<sup>e&#8322;</sup> &times; &hellip; &times; p<sub>k</sub><sup>e<sub>k</sub></sup></em>. The total number of positive divisors is &tau;(<em>N</em>) = (<em>e&#8321;</em> + 1)(<em>e&#8322;</em> + 1)&hellip;(<em>e<sub>k</sub></em> + 1). For 72 = 2&sup3; &times; 3&sup2;, &tau;(72) = (3 + 1)(2 + 1) = 4 &times; 3 = 12 factors.
            </div>
          </details>

          <details class="factor-faq-item">
            <summary>
              <span>What is the difference between a factor and a prime factor?</span>
              <span class="factor-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="factor-faq-answer">
              A <strong>factor</strong> is any integer that divides <em>N</em> evenly—whether prime or composite (for 72, composite factors include 4, 6, 8, 9, 12, 18, 24, 36, and 72). A <strong>prime factor</strong> is a factor that is itself a prime number; for 72, the distinct prime factors are only 2 and 3.
            </div>
          </details>

          <details class="factor-faq-item">
            <summary>
              <span>Can negative numbers have factors?</span>
              <span class="factor-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="factor-faq-answer">
              Yes. Every positive divisor <em>a</em> has a corresponding negative divisor &minus;<em>a</em>. For a positive number like 72, negative factor pairs such as (&minus;2 &times; &minus;36) also multiply to +72; for a negative integer like &minus;72, each factor pair combines one positive and one negative factor such as (&minus;2 &times; 36) or (2 &times; &minus;36).
            </div>
          </details>
        </div>
      </article>
    </section>
  `;
}
