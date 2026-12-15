export function getFactorGuideHtml() {
  return `
    <section class="factor-guide-root" id="factor-seo-guide" aria-label="Factor Calculator Guide, Formulas &amp; FAQ">
      <!-- Topic Badges -->
      <div class="factor-guide-card" style="padding:0.9rem 1.15rem;">
        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:0.45rem;">
          <span style="font-size:0.75rem; font-weight:800; color:#475569; text-transform:uppercase; letter-spacing:0.04em; margin-right:0.25rem;">Topics:</span>
          <span class="factor-badge">factor calculator</span>
          <span class="factor-badge">find factors of a number</span>
          <span class="factor-badge">factor pairs calculator</span>
          <span class="factor-badge">prime factorization calculator</span>
          <span class="factor-badge">factor tree calculator</span>
          <span class="factor-badge">factors of 120</span>
          <span class="factor-badge">how to find factors</span>
        </div>
      </div>

      <!-- 1. What is a Factor? -->
      <article class="factor-guide-card">
        <h2>What Is a Factor?</h2>
        <p>
          In arithmetic and number theory, a <strong>factor</strong> (also called a <strong>divisor</strong>) of an integer <em>N</em> is any whole number <em>a</em> that divides <em>N</em> evenly with zero remainder. Using this <strong>factor calculator</strong>, you can <strong>find factors of a number</strong>, generate complete multiplication pairs, and inspect its prime breakdown in one click.
        </p>
        <div class="factor-callout-box">
          <strong>Division &amp; Multiplication Rule:</strong>
          <div class="factor-formula-display">N &divide; a = b (remainder 0) &nbsp;&iff;&nbsp; a &times; b = N</div>
          <p style="margin:0.4rem 0 0 0; font-size:0.88rem;">
            For example, <strong>12</strong> is a factor of <strong>120</strong> because <code>120 &divide; 12 = 10</code> with remainder <code>0</code>, meaning <code>10 &times; 12 = 120</code>. Every non-zero integer has at least two positive factors: <code>1</code> and the number itself (except <code>1</code>, which has only one positive factor).
          </p>
        </div>
      </article>

      <!-- 2. How to Find Factor Pairs -->
      <article class="factor-guide-card">
        <h2>How to Find Factor Pairs (Step-by-Step Division Test up to &radic;N)</h2>
        <p>
          You do not need to test every integer up to <em>N</em> to find all factors. Because factors always come in pairs <code>(a, b)</code> where <code>a &times; b = N</code>, at least one member of every pair is always less than or equal to <code>&radic;N</code>. Our <strong>factor pairs calculator</strong> uses this efficient trial-division method:
        </p>
        <ol style="padding-left:1.3rem; margin:0.65rem 0;">
          <li><strong>Find the square root bound:</strong> Compute the largest integer &le; <code>&radic;N</code>. For <code>N = 120</code>, <code>&radic;120 &approx; 10.95</code>, so you only need to test integers from <code>1</code> to <code>10</code>.</li>
          <li><strong>Divide <em>N</em> by each test integer <em>a</em>:</strong> Whenever <code>N mod a = 0</code>, record both <code>a</code> and its companion <code>b = N &divide; a</code> as a factor pair <code>(a, b)</code>.</li>
          <li><strong>Collect &amp; sort all factors of 120:</strong>
            Testing <code>1..10</code> yields <code>(1, 120)</code>, <code>(2, 60)</code>, <code>(3, 40)</code>, <code>(4, 30)</code>, <code>(5, 24)</code>, <code>(6, 20)</code>, <code>(8, 15)</code>, and <code>(10, 12)</code> (skipping 7 and 9 because they leave non-zero remainders). Sorting all values gives the 16 factors of 120: <code>1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30, 40, 60, 120</code>.
          </li>
        </ol>
      </article>

      <!-- 3. Prime Factorization & Factor Tree Method -->
      <article class="factor-guide-card">
        <h2>Prime Factorization &amp; Factor Tree Method (Worked Example: 120)</h2>
        <p>
          By the <strong>Fundamental Theorem of Arithmetic</strong>, every integer greater than 1 can be written uniquely as a product of prime numbers. A <strong>factor tree calculator</strong> breaks a composite number into two smaller factors repeatedly until every branch ends in a prime number (a prime leaf).
        </p>
        <div class="factor-callout-box">
          <strong>Worked Factor Tree for 120:</strong>
          <ol style="padding-left:1.25rem; margin:0.45rem 0 0 0;">
            <li>Start with <strong>120</strong> at the root and split into a convenient factor pair: <code>120 = 10 &times; 12</code>.</li>
            <li>Split the composite branch <strong>10</strong> into prime leaves: <code>10 = 2 &times; 5</code> (both 2 and 5 are prime, so these branches stop).</li>
            <li>Split the composite branch <strong>12</strong>: <code>12 = 3 &times; 4</code> (3 is a prime leaf; 4 is still composite).</li>
            <li>Split <strong>4</strong> into prime leaves: <code>4 = 2 &times; 2</code>.</li>
          </ol>
          <p style="margin:0.65rem 0 0 0; font-size:0.9rem;">
            <strong>Expanded Prime Factorization:</strong> <code>120 = 2 &times; 2 &times; 2 &times; 3 &times; 5</code><br>
            <strong>Exponential Prime Factorization:</strong> <code>2&sup3; &times; 3&sup1; &times; 5&sup1;</code>
          </p>
        </div>

        <h3>Formula for Total Number of Factors</h3>
        <p>
          Using a number&rsquo;s prime factorization, you can compute the exact count of positive divisors without listing them manually. If the prime factorization of <em>N</em> is:
        </p>
        <div class="factor-formula-display">N = p&#8321;<sup>a&#8321;</sup> &times; p&#8322;<sup>a&#8322;</sup> &times; &hellip; &times; p<sub>k</sub><sup>a<sub>k</sub></sup></div>
        <div class="factor-formula-display">Total Number of Factors = (a&#8321; + 1)(a&#8322; + 1)&hellip;(a<sub>k</sub> + 1)</div>
        <div class="factor-callout-box">
          <strong>Verification for N = 120:</strong><br>
          Since <code>120 = 2&sup3; &times; 3&sup1; &times; 5&sup1;</code>, the exponents are <code>a&#8321; = 3</code>, <code>a&#8322; = 1</code>, and <code>a&#8323; = 1</code>.<br>
          <code>Total Factors = (3 + 1)(1 + 1)(1 + 1) = 4 &times; 2 &times; 2 = 16 factors</code>.
        </div>
      </article>

      <!-- 4. Worked Examples Table -->
      <article class="factor-guide-card">
        <h2>Worked Examples: Factors, Factor Pairs &amp; Prime Factorization</h2>
        <p>Use this quick reference table to compare common composite numbers, their factor pairs, and prime decompositions:</p>
        <div class="factor-table-wrap">
          <table class="factor-examples-table">
            <thead>
              <tr>
                <th>Number (N)</th>
                <th>All Positive Factors</th>
                <th>Total</th>
                <th>Factor Pairs</th>
                <th>Prime Factorization</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>24</strong></td>
                <td>1, 2, 3, 4, 6, 8, 12, 24</td>
                <td>8</td>
                <td>(1, 24), (2, 12), (3, 8), (4, 6)</td>
                <td>2&sup3; &times; 3&sup1;</td>
              </tr>
              <tr>
                <td><strong>36</strong></td>
                <td>1, 2, 3, 4, 6, 9, 12, 18, 36</td>
                <td>9</td>
                <td>(1, 36), (2, 18), (3, 12), (4, 9), (6, 6)</td>
                <td>2&sup2; &times; 3&sup2;</td>
              </tr>
              <tr>
                <td><strong>48</strong></td>
                <td>1, 2, 3, 4, 6, 8, 12, 16, 24, 48</td>
                <td>10</td>
                <td>(1, 48), (2, 24), (3, 16), (4, 12), (6, 8)</td>
                <td>2&#8308; &times; 3&sup1;</td>
              </tr>
              <tr>
                <td><strong>72</strong></td>
                <td>1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72</td>
                <td>12</td>
                <td>(1, 72), (2, 36), (3, 24), (4, 18), (6, 12), (8, 9)</td>
                <td>2&sup3; &times; 3&sup2;</td>
              </tr>
              <tr>
                <td><strong>100</strong></td>
                <td>1, 2, 4, 5, 10, 20, 25, 50, 100</td>
                <td>9</td>
                <td>(1, 100), (2, 50), (4, 25), (5, 20), (10, 10)</td>
                <td>2&sup2; &times; 5&sup2;</td>
              </tr>
              <tr>
                <td><strong>120</strong></td>
                <td>1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30, 40, 60, 120</td>
                <td>16</td>
                <td>(1, 120), (2, 60), (3, 40), (4, 30), (5, 24), (6, 20), (8, 15), (10, 12)</td>
                <td>2&sup3; &times; 3&sup1; &times; 5&sup1;</td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>

      <!-- 5. FAQ Accordion -->
      <article class="factor-guide-card">
        <h2>Frequently Asked Questions About Factors</h2>
        <div class="factor-faq-list">
          <details class="factor-faq-item" open>
            <summary>
              <span>What are the factors of 120?</span>
              <span class="factor-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="factor-faq-answer">
              The 16 positive factors of 120 are <strong>1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30, 40, 60, and 120</strong>. Its factor pairs are (1, 120), (2, 60), (3, 40), (4, 30), (5, 24), (6, 20), (8, 15), and (10, 12), and its prime factorization is 2&sup3; &times; 3&sup1; &times; 5&sup1;.
            </div>
          </details>

          <details class="factor-faq-item">
            <summary>
              <span>How do you find factor pairs of a number?</span>
              <span class="factor-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="factor-faq-answer">
              Start at 1 and test dividing your number <em>N</em> by each integer up to &radic;<em>N</em>. Whenever the division leaves remainder 0, the divisor <em>a</em> and the quotient <em>b = N &divide; a</em> form a factor pair (<em>a</em>, <em>b</em>). Stopping at &radic;<em>N</em> guarantees you find every factor pair without duplicates.
            </div>
          </details>

          <details class="factor-faq-item">
            <summary>
              <span>Is 1 a prime or composite number?</span>
              <span class="factor-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="factor-faq-answer">
              Neither. A prime number must have exactly two distinct positive factors (1 and itself), while a composite number has more than two positive factors. Because 1 has only one positive factor (1), it is classified as a <strong>unit</strong>.
            </div>
          </details>

          <details class="factor-faq-item">
            <summary>
              <span>How do you make a factor tree?</span>
              <span class="factor-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="factor-faq-answer">
              Write the target number at the top and split it into any two factors greater than 1. Keep splitting any composite branch into smaller factor pairs until every bottom branch ends in a prime number. Multiplying all the prime leaves together reconstructs the original number.
            </div>
          </details>

          <details class="factor-faq-item">
            <summary>
              <span>What is the difference between factors and multiples?</span>
              <span class="factor-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="factor-faq-answer">
              <strong>Factors</strong> divide evenly into a number and are always less than or equal to the number (a finite list, e.g., factors of 12 are 1, 2, 3, 4, 6, 12). <strong>Multiples</strong> are produced by multiplying the number by integers 1, 2, 3, &hellip; and form an infinite sequence (e.g., multiples of 12 are 12, 24, 36, 48, &hellip;).
            </div>
          </details>

          <details class="factor-faq-item">
            <summary>
              <span>Can negative integers have factors?</span>
              <span class="factor-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="factor-faq-answer">
              Yes. Every positive factor <em>a</em> of a number also has a corresponding negative factor <em>&minus;a</em>. For a negative integer like &minus;120, each factor pair pairs one positive and one negative divisor whose product equals &minus;120, such as (&minus;1, 120) or (10, &minus;12).
            </div>
          </details>
        </div>
      </article>
    </section>
  `;
}
