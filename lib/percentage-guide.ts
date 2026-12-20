export function getPercentageGuideHtml(): string {
  return `
    <section class="pct-guide-root" id="pct-seo-guide" aria-label="Percentage Formulas, Examples, FAQ &amp; Related Calculators">
      <!-- 1. Quick Reference Formulas -->
      <article class="pct-guide-card">
        <h2>How to Calculate Percentages</h2>
        <p class="pct-guide-lead">
          A percentage expresses a number as parts out of <code>100</code>. Use these three quick-reference formulas to solve any percentage question in school, shopping, finance, or data analysis:
        </p>

        <div class="pct-formula-grid">
          <div class="pct-formula-card">
            <span class="pct-formula-badge">Mode 1 &bull; Part from Percent</span>
            <h3>Find X% of a Number (Y)</h3>
            <div class="pct-math-pill"><code>Result = (X &divide; 100) &times; Y</code></div>
            <p>Divide the percentage by <code>100</code> to turn it into a decimal, then multiply by your total amount <em>Y</em>. Example: <code>15% of 280 = 0.15 &times; 280 = 42</code>.</p>
          </div>

          <div class="pct-formula-card">
            <span class="pct-formula-badge">Mode 2 &bull; Share Ratio</span>
            <h3>Find What % X Is of Y</h3>
            <div class="pct-math-pill"><code>Percent = (X &divide; Y) &times; 100%</code></div>
            <p>Divide the part <em>X</em> by the whole <em>Y</em> (where <code>Y &ne; 0</code>) and multiply by <code>100</code>. Example: <code>45 &divide; 180 = 0.25 &rarr; 25%</code>.</p>
          </div>

          <div class="pct-formula-card">
            <span class="pct-formula-badge">Mode 3 &bull; Growth or Decline</span>
            <h3>Percentage Increase / Decrease</h3>
            <div class="pct-math-pill"><code>Change = [(New &minus; Old) &divide; |Old|] &times; 100%</code></div>
            <p>Subtract the starting value from the new value, divide by the absolute starting value, and multiply by <code>100</code>. Positive values indicate growth; negative values show a drop.</p>
          </div>
        </div>
      </article>

      <!-- 2. Real-World Examples Table -->
      <article class="pct-guide-card">
        <h2>Common Percentage Examples</h2>
        <p class="pct-guide-lead">
          See how everyday percentages work across retail discounts, restaurant tips, sales tax, and salary raises:
        </p>

        <div class="pct-table-wrap">
          <table class="pct-examples-table">
            <thead>
              <tr>
                <th>Scenario</th>
                <th>Values &amp; Setup</th>
                <th>Calculation Formula</th>
                <th>Final Result</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Store Discount</strong></td>
                <td>20% off $150 item</td>
                <td><code>(20 &divide; 100) &times; 150 = 30</code></td>
                <td><strong>$30 saved</strong> ($120 sale price)</td>
              </tr>
              <tr>
                <td><strong>Restaurant Tip</strong></td>
                <td>18% tip on $85 bill</td>
                <td><code>(18 &divide; 100) &times; 85 = 15.3</code></td>
                <td><strong>$15.30 tip</strong> ($100.30 total)</td>
              </tr>
              <tr>
                <td><strong>Sales Tax</strong></td>
                <td>8.25% tax on $240 purchase</td>
                <td><code>(8.25 &divide; 100) &times; 240 = 19.8</code></td>
                <td><strong>$19.80 tax</strong> ($259.80 total)</td>
              </tr>
              <tr>
                <td><strong>Test Score (%)</strong></td>
                <td>45 points out of 60</td>
                <td><code>(45 &divide; 60) &times; 100 = 75</code></td>
                <td><strong>75%</strong> score</td>
              </tr>
              <tr>
                <td><strong>Salary Raise</strong></td>
                <td>$60,000 &rarr; $66,000</td>
                <td><code>[(66,000 &minus; 60,000) &divide; 60,000] &times; 100</code></td>
                <td><span class="pct-table-tag is-up">+10% Increase &#8599;</span></td>
              </tr>
              <tr>
                <td><strong>Price Markdown</strong></td>
                <td>$120 &rarr; $90</td>
                <td><code>[(90 &minus; 120) &divide; 120] &times; 100</code></td>
                <td><span class="pct-table-tag is-down">-25% Decrease &#8600;</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>

      <!-- 3. Accordion FAQ Section (Matches FAQPage JSON-LD 100%) -->
      <article class="pct-guide-card">
        <h2>Frequently Asked Questions</h2>
        <div class="pct-faq-list">
          <details class="pct-faq-item" open>
            <summary>
              <h3>How do you calculate X percent of a number (Y)?</h3>
              <span class="pct-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="pct-faq-answer">
              Divide the percentage <em>X</em> by <code>100</code> and multiply by <em>Y</em>: <code>(X / 100) &times; Y</code>. For example, <code>15%</code> of <code>280</code> is <code>(15 / 100) &times; 280 = 42</code>.
            </div>
          </details>

          <details class="pct-faq-item">
            <summary>
              <h3>How do you find what percent one number is of another?</h3>
              <span class="pct-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="pct-faq-answer">
              Divide the part value <em>X</em> by the whole value <em>Y</em>, then multiply by <code>100</code>: <code>(X &divide; Y) &times; 100</code>. For example, <code>45</code> out of <code>180</code> is <code>(45 &divide; 180) &times; 100 = 25%</code>.
            </div>
          </details>

          <details class="pct-faq-item">
            <summary>
              <h3>How do you calculate percentage increase or decrease?</h3>
              <span class="pct-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="pct-faq-answer">
              Subtract the original value from the new value, divide by the absolute original value, and multiply by <code>100</code>: <code>[(New &minus; Old) &divide; |Old|] &times; 100</code>. A positive result is an increase; a negative result is a decrease.
            </div>
          </details>

          <details class="pct-faq-item">
            <summary>
              <h3>How do you calculate a discount or sale price using percentages?</h3>
              <span class="pct-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="pct-faq-answer">
              Multiply the original price by the discount rate divided by <code>100</code> to find your savings, then subtract from the original price. For example, <code>20% off $150</code> saves <code>$30</code>, leaving a <code>$120</code> sale price.
            </div>
          </details>

          <details class="pct-faq-item">
            <summary>
              <h3>What is the difference between percentage change and percentage difference?</h3>
              <span class="pct-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="pct-faq-answer">
              <strong>Percentage change</strong> compares a new value directly against an older starting baseline (directional increase or decrease), while <strong>percentage difference</strong> compares two symmetrical numbers using their average as the denominator.
            </div>
          </details>

          <details class="pct-faq-item">
            <summary>
              <h3>Can this percentage calculator handle decimals and negative numbers?</h3>
              <span class="pct-faq-chevron" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="pct-faq-answer">
              Yes. All three calculators support decimal inputs (such as <code>8.25%</code> tax) as well as negative values, using <code>|Old|</code> in the change formula so growth and decline signs remain accurate.
            </div>
          </details>
        </div>
      </article>

      <!-- 4. Internal Linking: Upgraded Related Calculators -->
      <article class="pct-guide-card pct-related-card numzyra-related-strip">
        <h2>Related Calculators</h2>
        <p class="pct-guide-lead">
          Continue solving retail markdowns, business margins, proportions, and academic scores with these free tools:
        </p>
        <div class="pct-related-grid">
          <a class="pct-related-item" href="/financial/price-discount-calculator" onclick="if(window.openZenithCalc){event.preventDefault();window.openZenithCalc('financial','sec-disc-calc');}else if(window.AppRouter){event.preventDefault();window.AppRouter.navigate('/financial/price-discount-calculator');}">
            <span class="pct-related-title">Discount &amp; Sale Price Calculator &rarr;</span>
            <span class="pct-related-desc">Compute final prices, stacked coupon savings, and sales tax in one step.</span>
          </a>
          <a class="pct-related-item" href="/financial/roi-calculator" onclick="if(window.openZenithCalc){event.preventDefault();window.openZenithCalc('financial','sec-roi-calc');}else if(window.AppRouter){event.preventDefault();window.AppRouter.navigate('/financial/roi-calculator');}">
            <span class="pct-related-title">ROI &amp; Profit Margin Calculator &rarr;</span>
            <span class="pct-related-desc">Measure gross margin, markup percentage, and annualized return on investment.</span>
          </a>
          <a class="pct-related-item" href="/math/ratio-calculator" onclick="if(window.openZenithCalc){event.preventDefault();window.openZenithCalc('math','sec-ratio-calc');}else if(window.AppRouter){event.preventDefault();window.AppRouter.navigate('/math/ratio-calculator');}">
            <span class="pct-related-title">Ratio &amp; Proportion Calculator &rarr;</span>
            <span class="pct-related-desc">Simplify A:B ratios, solve missing values, and convert ratios to percentages.</span>
          </a>
          <a class="pct-related-item" href="/utility/grade-calculator" onclick="if(window.openZenithCalc){event.preventDefault();window.openZenithCalc('other','sec-grade-calc');}else if(window.AppRouter){event.preventDefault();window.AppRouter.navigate('/utility/grade-calculator');}">
            <span class="pct-related-title">Weighted Grade Calculator &rarr;</span>
            <span class="pct-related-desc">Find course percentage averages and final exam scores needed for target grades.</span>
          </a>
        </div>
      </article>
    </section>
  `;
}
