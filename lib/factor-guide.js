export function getFactorGuideHtml() {
  return `
    <section class="factor-guide-root" id="factor-seo-guide" aria-label="Factor Guide: Definition, Properties, Methods, Worked Example &amp; FAQ">
      <!-- 1. What Is a Factor? -->
      <article class="factor-guide-card">
        <h2>What Is a Factor? (Simple Definition &amp; Visual Guide)</h2>
        <p>
          A <strong>factor</strong> (also called a <strong>divisor</strong>) is any whole number that divides another whole number evenly with <strong>zero remainder</strong>. Put simply, factors are the numbers you multiply together to get a product: if <code>a &times; b = N</code>, then both <code>a</code> and <code>b</code> are factors of <code>N</code>.
        </p>

        <div class="factor-visual-array-grid">
          <div class="factor-array-card">
            <div class="factor-array-title">1 &times; 12 = 12</div>
            <div class="factor-array-dots" aria-hidden="true">
              <span class="factor-dot-row">12 dots in 1 row</span>
            </div>
            <div class="factor-array-note">Factors: <code>1</code> and <code>12</code></div>
          </div>
          <div class="factor-array-card">
            <div class="factor-array-title">2 &times; 6 = 12</div>
            <div class="factor-array-dots" aria-hidden="true">
              <span class="factor-dot-row">2 rows &times; 6 dots</span>
            </div>
            <div class="factor-array-note">Factors: <code>2</code> and <code>6</code></div>
          </div>
          <div class="factor-array-card">
            <div class="factor-array-title">3 &times; 4 = 12</div>
            <div class="factor-array-dots" aria-hidden="true">
              <span class="factor-dot-row">3 rows &times; 4 dots</span>
            </div>
            <div class="factor-array-note">Factors: <code>3</code> and <code>4</code></div>
          </div>
        </div>
        <p style="margin-top:0.85rem; margin-bottom:0;">
          Listing all pairs in order gives every positive factor of 12: <code>1, 2, 3, 4, 6, 12</code>.
        </p>
      </article>

      <!-- 2. Five Universal Properties of Factors -->
      <article class="factor-guide-card">
        <h2>5 Key Properties of Factors</h2>
        <p>Every non-zero whole number follows these five simple rules:</p>
        <div class="factor-props-rules-grid">
          <div class="factor-rule-pill"><strong>1. One is Universal:</strong> <code>1</code> is a factor of every integer (<code>1 &times; N = N</code>).</div>
          <div class="factor-rule-pill"><strong>2. Self-Divisible:</strong> Every non-zero integer <code>N</code> is always a factor of itself.</div>
          <div class="factor-rule-pill"><strong>3. Finite &amp; Bounded:</strong> Positive factors are finite and always between <code>1</code> and <code>|N|</code>.</div>
          <div class="factor-rule-pill"><strong>4. Paired Symmetry:</strong> Factors come in pairs; only <strong>perfect squares</strong> (like 9 or 36) have an odd number of positive factors.</div>
          <div class="factor-rule-pill"><strong>5. Exact Division:</strong> Dividing <code>N</code> by any factor always leaves remainder <code>0</code>.</div>
        </div>
      </article>

      <!-- 3. Factors vs. Prime Factors vs. Multiples -->
      <article class="factor-guide-card">
        <h2>Factors vs. Prime Factors vs. Multiples</h2>
        <p>Keep these three related math terms clear at a glance:</p>
        <div class="factor-table-wrap">
          <table class="factor-examples-table">
            <thead>
              <tr>
                <th>Concept</th>
                <th>Meaning</th>
                <th>How Many?</th>
                <th>Example for 12</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Factors</strong></td>
                <td>Whole numbers that divide <em>N</em> evenly</td>
                <td>Finite</td>
                <td><code>1, 2, 3, 4, 6, 12</code></td>
              </tr>
              <tr>
                <td><strong>Prime Factors</strong></td>
                <td>Prime numbers that multiply to <em>N</em></td>
                <td>Finite</td>
                <td><code>2, 3</code> (since <code>12 = 2&sup2; &times; 3</code>)</td>
              </tr>
              <tr>
                <td><strong>Multiples</strong></td>
                <td>Products formed by <code>N &times; 1, 2, 3, &hellip;</code></td>
                <td>Infinite</td>
                <td><code>12, 24, 36, 48, &hellip;</code></td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>

      <!-- 4. How to Find Factors + Divisibility Shortcuts -->
      <article class="factor-guide-card">
        <h2>How to Find Factors Step-by-Step</h2>
        <div class="factor-class-grid">
          <div class="factor-class-card">
            <h3>Method 1: Factor Pairs</h3>
            <p style="margin:0;">
              Start at <code>1 &times; N</code> and test <code>2, 3, 4, &hellip;</code> up to <code>&lfloor;&radic;N&rfloor;</code>. Once pairs repeat, you have found every factor.
            </p>
          </div>
          <div class="factor-class-card">
            <h3>Method 2: Exact Division</h3>
            <p style="margin:0;">
              Divide <code>N</code> by <code>a = 1, 2, 3, &hellip;</code>. Whenever <code>N &divide; a</code> has no remainder, keep both <code>a</code> and the quotient.
            </p>
          </div>
          <div class="factor-class-card">
            <h3>Method 3: Prime Factor Tree</h3>
            <p style="margin:0;">
              Split <code>N</code> into prime leaves (<code>N = p&#8321;<sup>e&#8321;</sup> &times; p&#8322;<sup>e&#8322;</sup></code>), then combine prime powers to list all divisors.
            </p>
          </div>
        </div>
      </article>

      <!-- 5. Common Factors & Number Types -->
      <article class="factor-guide-card">
        <h2>Common Factors, Prime Numbers &amp; Negative Divisors</h2>
        <div class="factor-class-grid">
          <div class="factor-class-card">
            <h3>Common Factors &amp; GCF</h3>
            <p style="margin:0;">
              Shared divisors of two or more integers are <strong>common factors</strong>. Comparing <code>12</code> and <code>18</code> gives common factors <code>1, 2, 3, 6</code> with <strong>GCF = 6</strong>.
            </p>
          </div>
          <div class="factor-class-card">
            <h3>Prime vs. Composite</h3>
            <p style="margin:0;">
              A <strong>prime number</strong> has only two positive factors (<code>1</code> and itself). A <strong>composite number</strong> has three or more factors.
            </p>
          </div>
          <div class="factor-class-card">
            <h3>Positive &amp; Negative Factors</h3>
            <p style="margin:0;">
              Every positive factor <em>a</em> also has an opposite <em>&minus;a</em> that divides <em>N</em> evenly, forming signed pairs where <code>a &times; b = N</code>.
            </p>
          </div>
        </div>
      </article>

      <!-- 6. Single Clear Worked Example -->
      <article class="factor-guide-card">
        <h2>Worked Example: Finding All Factors of 12</h2>
        <div class="factor-example-card">
          <p><strong>Step 1 &ndash; Find the check limit:</strong> <code>&lfloor;&radic;12&rfloor; = 3</code>, so we only need to test integers <code>1, 2, and 3</code>.</p>
          <p><strong>Step 2 &ndash; List exact factor pairs:</strong> <code>12 &divide; 1 = 12</code> &rarr; <code>(1, 12)</code> &bull; <code>12 &divide; 2 = 6</code> &rarr; <code>(2, 6)</code> &bull; <code>12 &divide; 3 = 4</code> &rarr; <code>(3, 4)</code>.</p>
          <p style="margin-bottom:0;"><strong>Result:</strong> All positive factors of 12 are <code>1, 2, 3, 4, 6, 12</code> (6 total factors), and its prime factorization is <code>2&sup2; &times; 3</code>.</p>
        </div>
      </article>

      <!-- 7. Frequently Asked Questions (Matches FAQPage JSON-LD 100%) -->
      <article class="factor-guide-card">
        <h2>Frequently Asked Questions</h2>
        <div class="factor-faq-list">
          <details class="factor-faq-item" open>
            <summary>
              <span>How do you find all factors of a number?</span>
              <span class="factor-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="factor-faq-answer">
              Test integers <em>a</em> from <code>1</code> up to <code>&lfloor;&radic;N&rfloor;</code>. Whenever <em>N</em> divides evenly by <em>a</em> (remainder 0), both <em>a</em> and <em>N &divide; a</em> form a valid factor pair.
            </div>
          </details>

          <details class="factor-faq-item">
            <summary>
              <span>What is the formula for the total number of factors?</span>
              <span class="factor-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="factor-faq-answer">
              From prime factorization <code>N = p&#8321;<sup>e&#8321;</sup> &times; p&#8322;<sup>e&#8322;</sup> &times; &hellip; &times; p<sub>k</sub><sup>e<sub>k</sub></sup></code>, the divisor count is <strong>&tau;(N) = (e&#8321; + 1)(e&#8322; + 1)&hellip;(e<sub>k</sub> + 1)</strong>.
            </div>
          </details>

          <details class="factor-faq-item">
            <summary>
              <span>What is the difference between factors, prime factors, and multiples?</span>
              <span class="factor-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="factor-faq-answer">
              <strong>Factors</strong> are finite whole numbers that divide <em>N</em> evenly (<code>1</code> to <code>|N|</code>), <strong>prime factors</strong> are the prime building blocks of <em>N</em>, and <strong>multiples</strong> are infinite products formed by <code>N &times; 1, 2, 3, &hellip;</code>.
            </div>
          </details>

          <details class="factor-faq-item">
            <summary>
              <span>How do you find common factors of two or more numbers?</span>
              <span class="factor-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="factor-faq-answer">
              List the positive factors of each number and select every divisor that appears in all lists—the largest shared divisor is the <strong>Greatest Common Factor (GCF)</strong>.
            </div>
          </details>
        </div>
      </article>
    </section>
  `;
}
