import { CALC_DETAILS_DATA, CATEGORY_HUB_META } from './calc-details-data.js';
import { CALC_REGISTRY, getCanonicalPathForCalc } from './registry.js';

export const CALCULATOR_SEO_MAP = {
  "sec-general-loan-calc": {
    "id": "sec-general-loan-calc",
    "slug": "loan-calculator",
    "cat": "financial",
    "canonicalPath": "/financial/loan-calculator",
    "title": "Loan & EMI Calculator – Monthly Payment & Interest Estimator",
    "name": "Loan & EMI Calculator",
    "schemaType": "WebApplication",
    "applicationCategory": "FinanceApplication",
    "priceCurrency": "USD",
    "description": "Calculate monthly loan payments (EMI), total interest cost, and principal breakdown instantly for personal, auto, and bank loans using our free Loan & EMI Calculator.",
    "keywords": "loan calculator, emi calculator, personal loan calculator, auto loan calculator, monthly payment calculator, loan amortization",
    "faqs": [
      {
        "q": "How is a monthly loan payment (EMI) calculated?",
        "a": "Monthly payments for amortizing personal, auto, and bank loans use the standard annuity formula EMI = [P × r × (1 + r)^n] / [(1 + r)^n - 1], where P is the loan principal, r is the monthly interest rate, and n is the total months of the term."
      },
      {
        "q": "Does shortening the loan term save money?",
        "a": "Yes. A shorter repayment period increases your monthly payment slightly while dramatically cutting total interest paid over the life of the loan."
      },
      {
        "q": "Can I calculate 0% APR financing or gold loans?",
        "a": "Yes. Setting the interest rate to 0% divides principal evenly across your chosen number of months, and switching the currency selector supports USD, INR, EUR, GBP, CAD, AUD, and JPY."
      }
    ]
  },
  "sec-loan-calc": {
    "id": "sec-loan-calc",
    "slug": "bike-emi-calculator",
    "cat": "financial",
    "canonicalPath": "/financial/bike-emi-calculator",
    "title": "Bike EMI Calculator – Two-Wheeler Loan EMI & Interest Calculator",
    "name": "Bike EMI Calculator",
    "schemaType": "WebApplication",
    "applicationCategory": "FinanceApplication",
    "priceCurrency": "INR",
    "description": "Calculate your monthly two-wheeler loan EMI instantly with Numzyra’s free Bike EMI Calculator. Check down payment impact, reducing-balance interest, tenure comparison, and amortization schedule.",
    "keywords": "bike emi calculator, two wheeler loan emi calculator, bike loan emi calculator, scooter loan emi calculator",
    "faqs": [
      {
        "q": "How is bike loan EMI calculated in India?",
        "a": "Bike loan EMI in India is calculated using the reducing-balance formula: EMI = [P × R × (1 + R)^N] / [(1 + R)^N - 1], where P is the net loan principal (On-Road Price minus Down Payment), R is the monthly interest rate (Annual Rate ÷ 12 ÷ 100), and N is the loan tenure in months."
      },
      {
        "q": "What is the typical interest rate for a two-wheeler loan in 2026?",
        "a": "Two-wheeler and scooter loan interest rates in India in 2026 typically range from 9.5% to 16.5% per annum (reducing balance) at leading banks and NBFCs, depending on your CIBIL score, down payment ratio, and whether you buy an electric or petrol two-wheeler."
      },
      {
        "q": "How does a higher down payment reduce my bike EMI?",
        "a": "Paying a higher down payment (for example 20%–30% of the on-road bike price) directly reduces the loan principal P. Because interest accrues only on P, both your monthly EMI and cumulative interest outflow drop significantly."
      },
      {
        "q": "Is two-wheeler loan interest calculated on a flat rate or reducing balance?",
        "a": "Scheduled banks use the reducing-balance method where interest is charged only on the unpaid principal each month. Some dealers quote a flat interest rate on the original loan amount—a 10% flat rate is roughly equivalent to an 18%–19% reducing-balance rate."
      },
      {
        "q": "Can I use this calculator for electric scooters (EV) and superbikes?",
        "a": "Yes. Whether you are financing a commuter scooter, an electric two-wheeler (such as Ather or Ola), or a 350cc+ cruiser or superbike up to ₹25,00,000, the reducing-balance EMI engine calculates exact monthly installments and schedules."
      },
      {
        "q": "Can I prepay or foreclose my bike loan early?",
        "a": "Most banks and NBFCs allow partial prepayment or full foreclosure of two-wheeler loans after 6 to 12 EMIs, often with a nominal foreclosure charge of 2%–5% on the remaining principal. Prepaying early in the tenure maximizes interest savings."
      }
    ]
  },
  "sec-inflation-calc": {
    "id": "sec-inflation-calc",
    "slug": "inflation-calculator",
    "cat": "financial",
    "canonicalPath": "/financial/inflation-calculator",
    "title": "Inflation Calculator India – Future Value & Purchasing Power",
    "name": "Inflation Calculator India",
    "applicationCategory": "FinanceApplication",
    "priceCurrency": "INR",
    "description": "Free Inflation Calculator India to check future value of money, purchasing power loss, and real returns using RBI & MoSPI CPI rates. Fast, accurate & mobile-ready.",
    "keywords": "inflation calculator, inflation calculator india, future value of money calculator, purchasing power calculator, CPI inflation calculator India, rupee value over time, inflation adjusted return calculator, historical inflation rate in India, CAGR inflation formula, consumer price index, rbi inflation target, cpi inflation, mospi cpi",
    "faqs": [
      {
        "q": "What is an inflation calculator and how does it work?",
        "a": "An inflation calculator is an online financial modeling tool that computes how rising price levels decrease the purchasing power of money over time. By applying the compound inflation formula FV = PV × (1 + r)^n, it projects the future cost of today's goods and reveals the real, inflation-eroded value of your savings across any selected time horizon."
      },
      {
        "q": "How is inflation calculated in India?",
        "a": "India measures retail inflation through the Consumer Price Index (CPI), compiled and released monthly by the Ministry of Statistics and Programme Implementation (MoSPI) using the revised 2024=100 base series. CPI monitors price changes across a representative consumption basket encompassing food and beverages, fuel and light, clothing, housing, and miscellaneous services. Wholesale inflation is separately tracked through the Wholesale Price Index (WPI) published by the Office of the Economic Adviser."
      },
      {
        "q": "What is the average inflation rate in India to use for retirement planning?",
        "a": "For comprehensive retirement planning in India, certified financial planners advise assuming a conservative long-term baseline inflation rate of 6.0% per annum for standard household and lifestyle expenses. However, for specialized expenditure baskets such as healthcare, hospital treatments, and children's higher education, dedicated category rates of 8% to 10% per annum should be modeled to avoid severe retirement corpus deficits."
      },
      {
        "q": "What is the RBI's inflation target in India?",
        "a": "The Reserve Bank of India (RBI), under the flexible inflation targeting framework established with the Ministry of Finance, has set a medium-term headline retail CPI target of 4.0% with a tolerance band of ±2% (ranging between 2.0% and 6.0%) for the five-year monetary policy horizon extending through 2026–2031."
      },
      {
        "q": "How much will ₹1 lakh be worth after 10 or 20 years?",
        "a": "At a standard 6.0% annual inflation rate, ₹1,00,000 (1 Lakh) today will have a real purchasing power of approximately ₹55,839 after 10 years (representing a 44.2% loss in real value). After 20 years, its purchasing power will erode to just ₹31,180 (a 68.8% loss in value). Conversely, purchasing a basket of goods costing ₹1,00,000 today will require ₹1,79,085 in 10 years and ₹3,20,714 in 20 years."
      },
      {
        "q": "What is the difference between nominal return and real inflation-adjusted return?",
        "a": "Nominal return is the unadjusted percentage gain produced by an investment before accounting for taxes and inflation. Real inflation-adjusted return, calculated via the Fisher Equation Real Return = [(1 + Nominal) / (1 + Inflation)] - 1, measures the true expansion in your purchasing power. For example, an investment earning 6.5% nominal return when inflation is 6.0% delivers a true pre-tax real return of only +0.47%."
      },
      {
        "q": "How can I beat inflation in India?",
        "a": "To consistently beat inflation in India, capital must be allocated into productive growth asset classes that historically outpace retail CPI. Core inflation-beating instruments include diversified equity mutual funds and index funds (Nifty 50 and Sensex historically yielding 11%–13% CAGR over 10+ years), National Pension System (NPS) Tier-1 equity schemes, Sovereign Gold Bonds (SGBs) or physical gold as a monetary debasement hedge, and commercial real estate or REITs with contractual rent escalation clauses."
      }
    ]
  },
  "sec-heloc-calc": {
    "id": "sec-heloc-calc",
    "slug": "heloc-calculator",
    "cat": "financial",
    "canonicalPath": "/financial/heloc-calculator",
    "title": "HELOC Calculator – Monthly Draw & Repayment Payment Estimator",
    "name": "HELOC Calculator",
    "applicationCategory": "FinanceApplication",
    "priceCurrency": "USD",
    "description": "Free HELOC Calculator to estimate your monthly payment during both the interest-only draw period and principal-and-interest repayment phase, plus max credit line.",
    "keywords": "heloc calculator, heloc calculator payment, home equity line of credit calculator, heloc payment calculator, heloc interest only payment calculator, heloc draw period and repayment period calculator, combined loan to value (CLTV) calculator, how much equity can I borrow, heloc amortization schedule",
    "faqs": [
      {
        "q": "How is a HELOC monthly payment calculated?",
        "a": "A HELOC monthly payment is calculated in two phases: during the draw period, payments are interest-only: Payment = Balance × (APR / 12). During the repayment period, the balance fully amortizes over the remaining term (typically 20 years) combining principal and interest using the standard amortization formula."
      },
      {
        "q": "What is the monthly payment on a $50,000 HELOC?",
        "a": "At a benchmark rate of 7.50% APR, the monthly payment on a $50,000 HELOC during a 10-year interest-only draw period is $312.50 per month. During a subsequent 20-year repayment period, the monthly payment resets to $402.80 per month (a +$90.30/mo jump)."
      },
      {
        "q": "What is the monthly payment on a $100,000 HELOC?",
        "a": "At 7.50% APR, the monthly payment on a $100,000 HELOC is $625.00 per month during the interest-only draw period, and $805.59 per month during a 20-year repayment period."
      },
      {
        "q": "How much home equity do I need to qualify for a HELOC?",
        "a": "Most lenders require homeowners to retain at least 15% to 20% equity in their home, capping the Combined Loan-to-Value (CLTV) ratio at 80% to 85% across all mortgage balances."
      },
      {
        "q": "What happens when my HELOC draw period ends?",
        "a": "When the draw period ends (typically after 10 years), withdrawal privileges freeze and the loan automatically converts into a fully amortizing repayment phase, causing payments to jump to cover both principal reduction and interest."
      },
      {
        "q": "Are HELOC interest payments tax-deductible?",
        "a": "Under current IRS tax rules through 2026, HELOC interest is tax-deductible only if the borrowed funds are used to buy, build, or substantially improve the home securing the loan."
      },
      {
        "q": "Can I pay off my HELOC early without a penalty?",
        "a": "Most lenders permit early payoff without a prepayment penalty, though some charge an early closure fee ($300 to $500) if the line of credit is formally closed within the first 24 to 36 months."
      }
    ]
  },
  "sec-salary-calc": {
    "id": "sec-salary-calc",
    "slug": "salary-calculator",
    "cat": "financial",
    "canonicalPath": "/financial/salary-calculator",
    "title": "Salary Calculator – In Hand, ADP & 8th Pay Commission (2026)",
    "name": "Salary Calculator – In Hand, ADP & 8th Pay Commission (2026)",
    "applicationCategory": "FinanceApplication",
    "priceCurrency": "INR",
    "description": "Comprehensive multi-mode salary calculator featuring CTC to net take-home breakdown with FY 2026-27 tax slabs, ADP style paycheck deductions, and 8th Central Pay Commission salary hike projections.",
    "keywords": "salary calculator, in hand salary calculator, adp salary calculator, 8th pay commission salary calculator",
    "faqs": [
      {
        "q": "How accurate is this salary calculator?",
        "a": "This salary calculator provides institutional-grade mathematical accuracy by applying official statutory payroll formulas. The In Hand Salary mode incorporates the latest FY 2026-27 Union Budget tax slabs (including the enhanced ₹75,000 standard deduction and Section 87A full rebate for taxable income up to ₹12 Lakhs), the Employees' Provident Fund Act (12% and ₹1,800 cap), and state Professional Tax schedules. The ADP mode calculates standard US federal and state withholding models, and the 8th Pay Commission mode uses established Central Pay Commission merger mechanics."
      },
      {
        "q": "How do I calculate monthly take-home in the in hand salary calculator?",
        "a": "In the in hand salary calculator tab, simply input your annual Cost to Company (CTC) package and configure your Basic Pay percentage (typically 50%). The calculator automatically subtracts employer-side retirement accruals (Employer EPF and statutory gratuity) to arrive at Gross Salary, then deducts Employee EPF (12%), monthly Professional Tax (₹200), and income tax TDS to yield your exact net take-home salary deposited each month."
      },
      {
        "q": "How does the ADP salary calculator mode differ from CTC calculation?",
        "a": "The adp salary calculator mode is designed for gross-to-net paycheck calculations rather than annual CTC packages. Instead of deducting employer costs from an overall package, it starts directly with your gross wage per pay period (Bi-Weekly, Semi-Monthly, Weekly, or Monthly) and itemizes pre-tax retirement deductions (401k/NPS), statutory social insurance (FICA 6.2% Social Security + 1.45% Medicare), and income tax withholding to show your exact check-by-check take-home pay."
      },
      {
        "q": "What fitment factor does the 8th pay commission salary calculator use?",
        "a": "Our 8th pay commission salary calculator provides multiple fitment factor scenarios based on proposals submitted by staff associations and central employee confederations: 2.10 (conservative baseline), 2.28 (parity hike), 2.57 (matching the 7th CPC fitment factor benchmark), and 2.86 (ambitious proposal). You can also adjust the custom fitment slider anywhere between 1.80 and 3.50 to test custom revision models while accounting for X, Y, and Z city HRA revisions."
      },
    ]
  },
  "sec-bf-calc": {
    "id": "sec-bf-calc",
    "slug": "body-fat-calculator",
    "cat": "fitness",
    "canonicalPath": "/fitness/body-fat-calculator",
    "title": "Body Fat Calculator – Free US Navy & BMI Fat % Estimator",
    "name": "Body Fat Calculator – Free US Navy & BMI Fat % Estimator",
    "applicationCategory": "HealthApplication",
    "priceCurrency": "USD",
    "description": "Institutional-grade body fat calculator combining the U.S. Navy circumference regression equations with the Deurenberg BMI formula to measure fat mass and lean muscle mass across men and women.",
    "keywords": "body fat calculator, body fat percentage calculator, us navy body fat calculator, body fat calculator men, body fat calculator women, lean body mass calculator",
    "faqs": [
      {
        "q": "How accurate is the U.S. Navy body fat calculator?",
        "a": "The U.S. Navy body fat calculator is clinically proven to have an error margin of approximately ±3% to ±4% compared to dual-energy X-ray absorptiometry (DEXA) scans and hydrostatic underwater weighing. Developed by researchers Hodgdon and Beckett at the Naval Health Research Center, it is widely utilized across military branches, police academies, and collegiate athletic programs due to its outstanding balance of high mathematical accuracy, low cost, and reproducibility without clinical equipment."
      },
      {
        "q": "What is a healthy body fat percentage for men and women?",
        "a": "According to the American Council on Exercise (ACE), a healthy body fat range for adult men is 14% to 24% (with 6% to 13% for athletes, and 14% to 17% for general fitness enthusiasts). For adult women, the healthy range is 21% to 31% (with 14% to 20% for athletes, and 21% to 24% for fitness enthusiasts). Women require higher essential adipose levels (10% to 13%) than men (2% to 5%) to support hormonal equilibrium, menstrual regularity, and reproductive health."
      },
      {
        "q": "How do I calculate lean body mass from body fat percentage?",
        "a": "In this lean body mass calculator, lean body mass (LBM) is calculated by multiplying your total body weight by your body fat percentage to find fat mass, then subtracting that fat mass from total body weight: Fat Mass = Total Weight × (Body Fat % / 100) and Lean Body Mass = Total Weight − Fat Mass. Lean body mass accounts for skeletal muscle, bone density, organs, blood volume, and intracellular water."
      },
      {
        "q": "Why is body fat percentage more useful than BMI alone?",
        "a": "Body Mass Index (BMI) evaluates only gross weight relative to stature squared (kg/m²). It completely fails to differentiate between adipose tissue and lean skeletal muscle. For example, athletes and weightlifters with low body fat (10%) are routinely flagged as 'obese' under BMI tables. Conversely, sedentary individuals with 'normal' BMI may suffer from 'sarcopenic obesity' (normal weight but excessive visceral fat and depleted muscle mass). Tracking body fat percentage ensures you are burning body fat rather than sacrificing precious metabolic muscle tissue during weight loss."
      },
    ]
  },
  "sec-factor-calc": {
    "id": "sec-factor-calc",
    "slug": "factor-calculator",
    "cat": "math",
    "canonicalPath": "/math/factor-calculator",
    "title": "Factor Calculator – Find All Factors, Factor Pairs & Factor Tree",
    "name": "Factor Calculator",
    "schemaType": "WebApplication",
    "applicationCategory": "EducationalApplication",
    "priceCurrency": "USD",
    "description": "Free online Factor Calculator to instantly find all positive and negative factors, factor pairs, prime factorization, visual factor tree, and divisor formulas for any integer.",
    "keywords": "factor calculator, factoring calculator, find all factors of a number, factor pairs calculator, prime factorization calculator, factor tree calculator, all divisors calculator, positive and negative factors, divisor count formula",
    "faqs": [
      {
        "q": "What is a factor of a number?",
        "a": "A factor (also called a divisor) of an integer N is any whole number a that divides N evenly with zero remainder. Equivalently, a is a factor of N whenever there exists an integer b such that a × b = N."
      },
      {
        "q": "How do you find all factors and factor pairs of any integer?",
        "a": "Use trial division from 1 up to ⌊√N⌋. Whenever N mod a = 0, both a and the quotient b = N ÷ a form a factor pair (a, b). Sorting all collected values lists all positive factors of a number without duplicates."
      },
      {
        "q": "What is the formula for the total number of factors?",
        "a": "Write any integer N > 1 in prime-power form N = p₁^e₁ × p₂^e₂ × … × p_k^e_k. The divisor count formula gives the total number of positive factors as τ(N) = (e₁ + 1)(e₂ + 1)…(e_k + 1)."
      },
      {
        "q": "How does a prime factor tree work?",
        "a": "A prime factor tree starts with the integer N at the root and splits each composite node into two smaller factors—such as its smallest prime factor on one branch and the remaining quotient on the other—until every leaf node is a prime number. Multiplying all prime leaves equals N."
      },
      {
        "q": "What is the difference between factors, prime factors, and multiples?",
        "a": "Factors are integers that divide N evenly and are bounded between 1 and |N|. Prime factors are the subset of factors that are prime numbers and form the building blocks of N. Multiples are infinite products formed by multiplying N by 1, 2, 3, …."
      },
      {
        "q": "How are negative factors calculated?",
        "a": "Every positive divisor a of an integer N also has a negative counterpart −a. For a positive N, negative pairs (−a × −b) multiply to +N; for a negative N, signed pairs (−a × b) and (a × −b) multiply to N."
      }
    ]
  },
  "sec-slope-calc": {
    "id": "sec-slope-calc",
    "slug": "slope-calculator",
    "cat": "math",
    "canonicalPath": "/math/slope-calculator",
    "title": "Slope Calculator – Find Gradient, Line Equations & Graph",
    "name": "Slope Calculator (Gradient, Line Equations & Interactive Graph)",
    "applicationCategory": "EducationalApplication",
    "priceCurrency": "USD",
    "description": "Free online Slope Calculator & Gradient Calculator to find slope (m), slope-intercept form (y = mx + b), standard form, angle of incline, percentage grade, and an interactive coordinate graph.",
    "keywords": "slope calculator, gradient calculator, slope intercept form, angle of incline, rise over run calculator, slope between two points, percentage grade calculator",
    "faqs": [
      {
        "q": "How do you find the slope between two points?",
        "a": "To find the slope (m) between two points (x₁, y₁) and (x₂, y₂), subtract the y-coordinates to get the vertical rise (Δy = y₂ − y₁) and subtract the x-coordinates to get the horizontal run (Δx = x₂ − x₁), then divide: m = (y₂ − y₁) / (x₂ − x₁). Once you have m, substitute one point into y = mx + b to solve for the y-intercept b = y₁ − m·x₁."
      },
      {
        "q": "What is the difference between slope and percentage grade?",
        "a": "Slope (m) expresses steepness as a unitless ratio of vertical rise divided by horizontal run (rise / run), whereas percentage grade expresses that same ratio as a percentage: Grade (%) = m × 100%. For example, an ADA wheelchair ramp with a 1:12 ratio has a slope of m = 1/12 ≈ 0.0833 and a percentage grade of 8.33%."
      },
      {
        "q": "How do you find a second point if you know one point, slope, and distance?",
        "a": "When you know a starting point (x₁, y₁), slope m, and straight-line distance d, compute the horizontal and vertical displacements using Δx = d / √(1 + m²) and Δy = m · Δx (or Δx = d · cos θ and Δy = d · sin θ if using angle θ). Adding (+Δx, +Δy) gives the forward Point 2, and subtracting (−Δx, −Δy) gives the backward Point 2 along the same line."
      },
      {
        "q": "Why is the slope of a vertical line undefined?",
        "a": "A vertical line has identical x-coordinates at every point (x₁ = x₂), which makes the horizontal run Δx = x₂ − x₁ = 0. Because the slope formula m = Δy / Δx requires dividing by Δx, and division by zero is mathematically undefined, a vertical line has an undefined slope and is written simply as x = x₁."
      }
    ]
  },

};

for (const item of CALC_REGISTRY) {
  const detail = CALC_DETAILS_DATA[item.id];
  if (!detail) continue;
  const canonicalPath = getCanonicalPathForCalc(item);
  const appCat =
    item.cat === 'financial' ? 'FinanceApplication'
    : item.cat === 'fitness' ? 'HealthApplication'
    : item.cat === 'math' ? 'EducationalApplication'
    : 'UtilitiesApplication';
  const currency = (item.id === 'sec-sip-calc') ? 'INR' : 'USD';
  CALCULATOR_SEO_MAP[item.id] = {
    id: item.id,
    slug: item.slug,
    cat: item.cat,
    canonicalPath,
    title: detail.title || item.title,
    name: detail.name || item.title,
    schemaType: 'WebApplication',
    applicationCategory: appCat,
    priceCurrency: currency,
    description: detail.description,
    keywords: item.keywords || '',
    formulaName: detail.formulaName || '',
    formulaExpr: detail.formulaExpr || '',
    formulaExplanation: detail.formulaExplanation || '',
    workedExample: detail.workedExample || '',
    howToSteps: detail.howToSteps || [],
    practicalNote: detail.practicalNote || '',
    related: detail.related || [],
    faqs: detail.faqs || [],
  };
}

export { CATEGORY_HUB_META };

export function getCalculatorSeo(calc) {
  if (!calc) return null;
  return CALCULATOR_SEO_MAP[calc.id] || null;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderCalculatorGuideHtml(calc, registry = CALC_REGISTRY) {
  const seo = getCalculatorSeo(calc);
  if (!seo) return '';

  const relatedCards = (seo.related || [])
    .map((relId) => registry.find((r) => r.id === relId))
    .filter(Boolean)
    .map((rel) => {
      const relHref = getCanonicalPathForCalc(rel);
      const relSeo = CALCULATOR_SEO_MAP[rel.id];
      const relTitle = relSeo?.name || rel.title;
      return `<a href="${escapeHtml(relHref)}" style="display:block; padding:0.75rem 1rem; border:1px solid #e2e8f0; border-radius:10px; text-decoration:none; color:#0f172a; background:#f8fafc;"><strong>${escapeHtml(relTitle)}</strong><div style="font-size:0.78rem; color:#64748b; margin-top:0.2rem;">${escapeHtml((relSeo?.description || '').slice(0, 78))}${(relSeo?.description || '').length > 78 ? '…' : ''}</div></a>`;
    })
    .join('');

  const faqsHtml = (seo.faqs || [])
    .map(
      (faq, idx) => `
              <details class="seo-faq-item"${idx === 0 ? ' open' : ''}>
                <summary class="seo-faq-question">
                  <h3 style="font-size:0.95rem; font-weight:600; margin:0; display:inline;">${escapeHtml(faq.q)}</h3>
                  <svg class="seo-faq-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </summary>
                <div class="seo-faq-answer">
                  <p>${escapeHtml(faq.a)}</p>
                </div>
              </details>`
    )
    .join('');

  const catLabels = {
    financial: 'Financial Planning & Analysis',
    fitness: 'Health, Fitness & Biometrics',
    math: 'Mathematics & Problem Solving',
    other: 'Daily Utility & Practical Math',
    utility: 'Academic & Everyday Utility',
    standard: 'Interactive Keypad Suite',
  };

  const howToHtml = (seo.howToSteps && seo.howToSteps.length > 0)
    ? `
          <article class="seo-card" style="margin-top:1.15rem;">
            <div class="seo-card-header">
              <div class="seo-card-icon-wrap">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>
              </div>
              <h2 class="seo-card-title" style="font-size:1.15rem; margin:0;">How to Use the ${escapeHtml(seo.name)}</h2>
            </div>
            <div class="seo-card-body">
              <ol style="margin:0.25rem 0 0; padding-left:1.25rem; display:grid; gap:0.5rem; line-height:1.6;">
                ${seo.howToSteps.map((st) => `<li>${escapeHtml(st)}</li>`).join('')}
              </ol>
              ${seo.practicalNote ? `<p class="seo-formula-explanation" style="margin-top:0.85rem; margin-bottom:0;"><strong>Tip:</strong> ${escapeHtml(seo.practicalNote)}</p>` : ''}
            </div>
          </article>`
    : '';

  return `
        <section class="calc-seo-guide-wrap" aria-labelledby="seo-guide-heading">
          <div class="seo-header-row">
            <div class="seo-header-text">
              <span class="seo-category-pill">${escapeHtml(catLabels[seo.cat] || 'Verified Calculator')}</span>
              <h2 class="seo-main-heading" id="seo-guide-heading" style="font-size:1.35rem; font-weight:700; margin:0.35rem 0 0.25rem; color:var(--text-primary);">About the ${escapeHtml(seo.name)}</h2>
              <p class="seo-tagline" style="margin:0; line-height:1.6;">${escapeHtml(seo.description)}</p>
            </div>
          </div>

          ${howToHtml}

          ${seo.formulaExpr ? `
          <article class="seo-card seo-formula-card" style="margin-top:1.15rem;">
            <div class="seo-card-header">
              <div class="seo-card-icon-wrap">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="9" x2="20" y2="9"></line><line x1="4" y1="15" x2="20" y2="15"></line><line x1="10" y1="3" x2="8" y2="21"></line><line x1="16" y1="3" x2="14" y2="21"></line></svg>
              </div>
              <h2 class="seo-card-title" style="font-size:1.15rem; margin:0;">${escapeHtml(seo.formulaName || 'Verified Formula & Worked Example')}</h2>
            </div>
            <div class="seo-card-body">
              <div class="seo-formula-display"><code>${escapeHtml(seo.formulaExpr)}</code></div>
              ${seo.formulaExplanation ? `<p class="seo-formula-explanation" style="margin-top:0.75rem;">${escapeHtml(seo.formulaExplanation)}</p>` : ''}
              ${seo.workedExample ? `<div class="seo-example-box" style="margin-top:0.75rem;"><strong>Worked Example:</strong> ${escapeHtml(seo.workedExample)}</div>` : ''}
            </div>
          </article>` : ''}

          ${faqsHtml ? `
          <article class="seo-card seo-faq-card" style="margin-top:1.15rem;">
            <div class="seo-card-header">
              <div class="seo-card-icon-wrap">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
              </div>
              <h2 class="seo-card-title" style="font-size:1.15rem; margin:0;">Frequently Asked Questions</h2>
            </div>
            <div class="seo-faqs-container">${faqsHtml}</div>
          </article>` : ''}

          ${relatedCards ? `
          <article class="seo-card" style="margin-top:1.15rem;">
            <div class="seo-card-header">
              <div class="seo-card-icon-wrap">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
              </div>
              <h2 class="seo-card-title" style="font-size:1.15rem; margin:0;">Related Calculators</h2>
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(220px, 1fr)); gap:0.75rem;">${relatedCards}</div>
          </article>` : ''}
        </section>`;
}

export function buildCategoryHubSchemas(catKey) {
  const hub = CATEGORY_HUB_META[catKey];
  if (!hub) return null;
  const baseUrl = 'https://numzyra.com';
  const fullUrl = `${baseUrl}/${hub.slug}`;
  return {
    collectionSchema: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: hub.h1,
      url: fullUrl,
      description: hub.description,
      isPartOf: {
        '@type': 'WebSite',
        name: 'Numzyra',
        url: `${baseUrl}/`,
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: hub.h1, item: fullUrl },
      ],
    },
  };
}

export function buildCalculatorPageSchemas(calc) {
  const seo = getCalculatorSeo(calc);
  if (!seo) return null;
  const baseUrl = 'https://numzyra.com';
  const fullUrl = `${baseUrl}${seo.canonicalPath}`;
  const catNames = {
    financial: 'Financial Calculators',
    fitness: 'Health & Fitness Calculators',
    math: 'Math & Algebra Solvers',
    other: 'Daily Utilities',
    utility: 'Daily Utilities',
    standard: 'Standard & Scientific Calculators',
  };
  const catPaths = {
    financial: '/financial',
    fitness: '/fitness',
    math: '/math',
    other: '/other',
    utility: '/other',
    standard: '/scientific',
  };
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': seo.schemaType || 'SoftwareApplication',
    name: seo.name,
    url: fullUrl,
    operatingSystem: 'Any',
    applicationCategory: seo.applicationCategory,
    description: seo.description,
    ...(seo.keywords ? { keywords: seo.keywords } : {}),
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: seo.priceCurrency,
    },
  };
  const faqSchema =
    seo.faqs && seo.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: seo.faqs.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        }
      : null;
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
      {
        '@type': 'ListItem',
        position: 2,
        name: catNames[seo.cat] || 'Calculators',
        item: `${baseUrl}${catPaths[seo.cat] || '/'}`,
      },
      { '@type': 'ListItem', position: 3, name: seo.name, item: fullUrl },
    ],
  };
  return { softwareSchema, faqSchema, breadcrumbSchema, seo };
}
