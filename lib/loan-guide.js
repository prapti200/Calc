export function getGeneralLoanGuideHtml() {
  return `
        <section class="calc-seo-guide-wrap" aria-labelledby="seo-guide-heading">
          <!-- Client-Side Security & Privacy Guarantee Banner -->
          <div class="seo-privacy-banner">
            <div class="seo-privacy-icon-box">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <polyline points="9 12 11 14 15 10"></polyline>
              </svg>
            </div>
            <div class="seo-privacy-content">
              <div class="seo-privacy-title">
                <span>100% Client-Side &amp; Private Calculation</span>
                <span class="seo-verified-badge">
                  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  Banking Standard Amortization Verified
                </span>
              </div>
              <p class="seo-privacy-text">
                All computations run directly within your browser using client-side JavaScript. <strong>Zero loan figures, balances, or personal numbers are ever transmitted to or saved on remote servers.</strong>
              </p>
            </div>
          </div>

          <!-- SEO Header Row -->
          <div class="seo-header-row">
            <div class="seo-header-text">
              <span class="seo-category-pill">Financial Planning &amp; Banking</span>
              <div class="seo-main-heading" id="seo-guide-heading" style="font-size:1.4rem; font-weight:700; margin:0.35rem 0 0.15rem; color:var(--text-primary);">Complete Guide: Loan &amp; EMI Payment Calculator</div>
              <p class="seo-tagline">Precision monthly loan installments, total interest liability, and dynamic principal-versus-interest ratio distribution.</p>
            </div>
          </div>

          <div class="seo-guide-grid">
            <article class="seo-card">
              <div class="seo-card-header">
                <div class="seo-card-icon-wrap">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="16" x2="12" y2="12"></line>
                    <line x1="12" y1="8" x2="12.01" y2="8"></line>
                  </svg>
                </div>
                <h2 class="seo-card-title" style="font-size:1.15rem; margin:0;">What is the Loan &amp; EMI Calculator?</h2>
              </div>
              <div class="seo-card-body">
                <p class="seo-paragraph">The <strong>Loan &amp; EMI Calculator</strong> evaluates personal loans, auto loans, student loans, and general fixed-rate installment loans. It applies reducing-balance interest compounding to compute your exact monthly payment (EMI), cumulative interest cost, and principal-to-interest share across any currency or repayment term.</p>
              </div>
            </article>

            <article class="seo-card">
              <div class="seo-card-header">
                <div class="seo-card-icon-wrap">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polygon points="5 3 19 12 5 21 5 3"></polygon>
                  </svg>
                </div>
                <h2 class="seo-card-title" style="font-size:1.15rem; margin:0;">How to Calculate Your Monthly Loan Payment</h2>
              </div>
              <div class="seo-card-body">
                <p class="seo-paragraph">Choose a quick preset (<strong>Personal Loan</strong>, <strong>Auto Loan</strong>, or <strong>Home Improvement</strong>) or enter your exact <strong>Loan Principal</strong>, <strong>Annual Interest Rate (%)</strong>, and <strong>Loan Tenure (Years)</strong>. Your monthly EMI, total interest payable, and principal/interest ratio bar update immediately.</p>
              </div>
            </article>
          </div>

          <article class="seo-card seo-formula-card" style="margin-top:1.25rem;">
            <div class="seo-card-header">
              <div class="seo-card-icon-wrap">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="4" y1="9" x2="20" y2="9"></line>
                  <line x1="4" y1="15" x2="20" y2="15"></line>
                  <line x1="10" y1="3" x2="8" y2="21"></line>
                  <line x1="16" y1="3" x2="14" y2="21"></line>
                </svg>
              </div>
              <h2 class="seo-card-title" style="font-size:1.15rem; margin:0;">Standard Reducing-Balance Loan Formula</h2>
            </div>
            <div class="seo-card-body">
              <div class="seo-formula-display">
                <code>EMI = P &times; r &times; (1 + r)^n / ((1 + r)^n - 1)</code>
              </div>
              <p class="seo-formula-explanation" style="margin-top:0.75rem;">
                Where <strong>P</strong> is the loan principal, <strong>r</strong> is the monthly interest rate (Annual APR &divide; 12 &divide; 100), and <strong>n</strong> is the total number of monthly payments (Years &times; 12).
              </p>
              <div class="seo-example-box" style="margin-top:0.75rem;">
                <strong>Worked Example:</strong> Borrowing <strong>$25,000</strong> for a 5-year (60-month) personal or auto loan at <strong>7.5% APR</strong> yields a fixed monthly payment of <strong>$500.95/mo</strong>, total interest of <strong>$5,056.92</strong>, and a total repayment of <strong>$30,056.92</strong>.
              </div>
            </div>
          </article>

          <article class="seo-card seo-faq-card" style="margin-top:1.25rem;">
            <div class="seo-card-header">
              <div class="seo-card-icon-wrap">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                  <line x1="12" y1="17" x2="12.01" y2="17"></line>
                </svg>
              </div>
              <h2 class="seo-card-title" style="font-size:1.15rem; margin:0;">Frequently Asked Questions</h2>
            </div>
            <div class="seo-faqs-container">
              <details class="seo-faq-item" open>
                <summary class="seo-faq-question">
                  <h3 style="font-size:0.95rem; font-weight:600; margin:0; display:inline;">How is a monthly loan payment (EMI) calculated?</h3>
                  <svg class="seo-faq-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </summary>
                <div class="seo-faq-answer">
                  <p>Monthly payments for amortizing personal, auto, and bank loans use the standard annuity formula EMI = [P &times; r &times; (1 + r)^n] / [(1 + r)^n - 1], where P is the loan principal, r is the monthly interest rate, and n is the total months of the term.</p>
                </div>
              </details>
              <details class="seo-faq-item">
                <summary class="seo-faq-question">
                  <h3 style="font-size:0.95rem; font-weight:600; margin:0; display:inline;">Does shortening the loan term save money?</h3>
                  <svg class="seo-faq-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </summary>
                <div class="seo-faq-answer">
                  <p>Yes. A shorter repayment period increases your monthly payment slightly while dramatically cutting total interest paid over the life of the loan.</p>
                </div>
              </details>
              <details class="seo-faq-item">
                <summary class="seo-faq-question">
                  <h3 style="font-size:0.95rem; font-weight:600; margin:0; display:inline;">Can I calculate 0% APR financing or gold loans?</h3>
                  <svg class="seo-faq-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </summary>
                <div class="seo-faq-answer">
                  <p>Yes. Setting the interest rate to 0% divides principal evenly across your chosen number of months, and switching the currency selector supports USD, INR, EUR, GBP, CAD, AUD, and JPY.</p>
                </div>
              </details>
            </div>
          </article>

          <article class="seo-card" style="margin-top:1.25rem;">
            <div class="seo-card-header">
              <div class="seo-card-icon-wrap">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
              </div>
              <h2 class="seo-card-title" style="font-size:1.15rem; margin:0;">Related Financial Calculators</h2>
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(220px, 1fr)); gap:0.75rem;">
              <a href="/financial/bike-emi-calculator" style="display:block; padding:0.75rem 1rem; border:1px solid #e2e8f0; border-radius:10px; text-decoration:none; color:#0f172a; background:#f8fafc;"><strong>Bike EMI Calculator</strong><div style="font-size:0.78rem; color:#64748b;">Two-wheeler &amp; scooter loan EMI</div></a>
              <a href="/financial/heloc-calculator" style="display:block; padding:0.75rem 1rem; border:1px solid #e2e8f0; border-radius:10px; text-decoration:none; color:#0f172a; background:#f8fafc;"><strong>HELOC Calculator</strong><div style="font-size:0.78rem; color:#64748b;">Draw &amp; repayment estimator</div></a>
              <a href="/financial/salary-calculator" style="display:block; padding:0.75rem 1rem; border:1px solid #e2e8f0; border-radius:10px; text-decoration:none; color:#0f172a; background:#f8fafc;"><strong>Salary Calculator</strong><div style="font-size:0.78rem; color:#64748b;">In-hand CTC &amp; paycheck split</div></a>
              <a href="/financial/inflation-calculator" style="display:block; padding:0.75rem 1rem; border:1px solid #e2e8f0; border-radius:10px; text-decoration:none; color:#0f172a; background:#f8fafc;"><strong>Inflation Calculator</strong><div style="font-size:0.78rem; color:#64748b;">CPI purchasing power over time</div></a>
            </div>
          </article>
        </section>
  `;
}
