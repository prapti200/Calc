export type SchemaAppCategory =
  | 'FinanceApplication'
  | 'HealthApplication'
  | 'EducationalApplication'
  | 'UtilitiesApplication';

export interface CalcFaqEntry {
  q: string;
  a: string;
}

export interface CalcSeoEntry {
  id: string;
  slug: string;
  cat: string;
  canonicalPath: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  applicationCategory: SchemaAppCategory;
  schemaType?: 'SoftwareApplication' | 'WebApplication';
  categoryLabel: string;
  formulaName: string;
  formulaExpr: string;
  formulaExplanation: string;
  example: string;
  faqs: CalcFaqEntry[];
  relatedIds: string[];
}

export const CALC_SEO_CATALOG: Record<string, CalcSeoEntry> = {
  'sec-loan-calc': {
    id: 'sec-loan-calc',
    slug: 'bike-emi-calculator',
    cat: 'financial',
    canonicalPath: '/financial/bike-emi-calculator',
    name: 'Bike EMI Calculator',
    metaTitle: "Bike EMI & Loan Calculator – Free Online Tool | Numzyra",
    metaDescription:
      "Calculate monthly loan EMIs & interest instantly with Numzyra's free Bike EMI Calculator. Includes amortization schedule & charts—fast, accurate, no sign-up.",
    keywords: [
      'bike emi calculator',
      'two wheeler loan emi calculator',
      'bike loan emi calculator',
      'scooter loan emi calculator',
    ],
    applicationCategory: 'FinanceApplication',
    categoryLabel: 'Two-Wheeler & Auto Financing',
    formulaName: 'Reducing-Balance Loan EMI Formula',
    formulaExpr: 'EMI = [P × r × (1 + r)^n] / [(1 + r)^n − 1]',
    formulaExplanation:
      'Calculates fixed monthly installments from net principal P (on-road price minus down payment), monthly rate r, and tenure n in months.',
    example:
      'A ₹1,00,000 bike loan at 11.5% APR for 36 months gives a monthly EMI of ₹3,298 and ₹18,730 total interest.',
    faqs: [
      {
        q: 'How is bike loan EMI calculated?',
        a: 'Bike loan EMI uses the reducing-balance formula EMI = [P × r × (1 + r)^n] / [(1 + r)^n − 1], where P is the loan principal after down payment, r is the monthly interest rate (annual rate ÷ 12 ÷ 100), and n is the tenure in months.',
      },
      {
        q: 'What is a typical two-wheeler loan interest rate in 2026?',
        a: 'Two-wheeler and EV scooter loans typically carry reducing-balance rates between 9.5% and 16.5% per annum depending on credit score, down payment, and lender.',
      },
      {
        q: 'How does a larger down payment lower my bike EMI?',
        a: 'Every rupee paid upfront reduces principal P directly, lowering both your monthly EMI obligation and cumulative interest cost over the full loan term.',
      },
      {
        q: 'What is the difference between flat rate and reducing balance EMI?',
        a: 'Flat rates charge interest on the original loan amount every month, whereas reducing-balance rates charge interest only on the remaining unpaid principal. A 10% flat rate roughly equals an 18%–19% reducing-balance rate.',
      },
    ],
    relatedIds: ['sec-salary-calc', 'sec-inflation-calc', 'sec-heloc-calc', 'sec-roi-calc'],
  },

  'sec-inflation-calc': {
    id: 'sec-inflation-calc',
    slug: 'inflation-calculator',
    cat: 'financial',
    canonicalPath: '/financial/inflation-calculator',
    name: 'Inflation Calculator India',
    metaTitle: "Inflation Calculator India – Free Online Tool | Numzyra",
    metaDescription:
      "Calculate purchasing power & inflation loss instantly with Numzyra's free Inflation Calculator India. Real CPI return charts—fast, accurate, no sign-up.",
    keywords: [
      'inflation calculator',
      'inflation calculator india',
      'future value of money calculator',
      'purchasing power calculator',
      'cpi inflation calculator',
    ],
    applicationCategory: 'FinanceApplication',
    categoryLabel: 'Macroeconomic & Wealth Planning',
    formulaName: 'Compound Inflation & Fisher Real Return Equation',
    formulaExpr: 'FV = PV × (1 + r)^n  |  Real Return = [(1 + Nominal) / (1 + r)] − 1',
    formulaExplanation:
      'Projects how compounding retail price inflation (CPI) increases future living costs and erodes purchasing power over n years.',
    example:
      'At 6% annual inflation over 10 years, ₹1,00,000 today loses 44.2% purchasing power (worth ₹55,839 in real terms).',
    faqs: [
      {
        q: 'How is inflation calculated in India?',
        a: 'Retail inflation in India is measured monthly via the Consumer Price Index (CPI) published by MoSPI, tracking food, fuel, housing, clothing, and services.',
      },
      {
        q: 'What is the RBI inflation target?',
        a: 'The Reserve Bank of India (RBI) targets headline retail CPI inflation of 4.0% with a tolerance band of ±2% (2.0% to 6.0%).',
      },
      {
        q: 'What inflation rate should I use for retirement planning?',
        a: 'Financial planners typically assume 6% per year for general household expenses and 8%–10% for healthcare and higher education costs.',
      },
      {
        q: 'What is the difference between nominal and real return?',
        a: 'Nominal return is the headline percentage gain before inflation, while real return adjusts for inflation via [(1 + Nominal) / (1 + Inflation)] − 1.',
      },
    ],
    relatedIds: ['sec-sip-calc', 'sec-roi-calc', 'sec-salary-calc', 'sec-loan-calc'],
  },

  'sec-heloc-calc': {
    id: 'sec-heloc-calc',
    slug: 'heloc-calculator',
    cat: 'financial',
    canonicalPath: '/financial/heloc-calculator',
    name: 'HELOC Calculator',
    metaTitle: "HELOC Payment Calculator – Free Online Tool | Numzyra",
    metaDescription:
      "Estimate HELOC draw & repayment payments instantly with Numzyra's free HELOC Calculator. Full CLTV limits and payment schedules—fast, accurate, no sign-up.",
    keywords: [
      'heloc calculator',
      'heloc payment calculator',
      'home equity line of credit calculator',
      'cltv calculator',
    ],
    applicationCategory: 'FinanceApplication',
    categoryLabel: 'Mortgage & Home Equity',
    formulaName: 'Two-Phase HELOC Draw & Amortization Formula',
    formulaExpr: 'Draw = B × (APR / 12)  |  Repay = B × [r(1+r)^n] / [(1+r)^n − 1]',
    formulaExplanation:
      'Models interest-only draw period payments, amortized principal-and-interest repayment shock, and maximum CLTV borrowing power.',
    example:
      'A $50,000 HELOC at 7.50% APR costs $312.50/mo during the 10-year draw phase and resets to $402.80/mo over a 20-year repayment term.',
    faqs: [
      {
        q: 'How is a HELOC monthly payment calculated?',
        a: 'During the draw period, payments are interest-only: Balance × (APR / 12). During repayment, the balance amortizes into principal-plus-interest payments over the remaining term.',
      },
      {
        q: 'How much home equity do I need for a HELOC?',
        a: 'Most lenders cap Combined Loan-to-Value (CLTV) at 80% to 85% of your home value, meaning you typically need at least 15% to 20% equity.',
      },
      {
        q: 'What happens when the HELOC draw period ends?',
        a: 'Credit withdrawals freeze and the loan enters the repayment phase, causing monthly payments to jump because you now pay principal in addition to interest.',
      },
      {
        q: 'What is the monthly payment on a $100,000 HELOC?',
        a: 'At 7.50% APR, a $100,000 balance costs $625.00/mo during an interest-only draw period and $805.59/mo across a 20-year amortized repayment period.',
      },
    ],
    relatedIds: ['sec-loan-calc', 'sec-roi-calc', 'sec-inflation-calc', 'sec-sip-calc'],
  },

  'sec-salary-calc': {
    id: 'sec-salary-calc',
    slug: 'salary-calculator',
    cat: 'financial',
    canonicalPath: '/financial/salary-calculator',
    name: 'Salary Calculator',
    metaTitle: "Salary & In-Hand Pay Calculator – Free Online | Numzyra",
    metaDescription:
      "Calculate monthly in-hand take-home pay instantly with Numzyra's free Salary Calculator. Compare CTC, ADP deductions & tax charts—fast, accurate, no sign-up.",
    keywords: [
      'salary calculator',
      'in hand salary calculator',
      'adp salary calculator',
      '8th pay commission salary calculator',
      'take home pay calculator',
    ],
    applicationCategory: 'FinanceApplication',
    categoryLabel: 'Payroll & Compensation',
    formulaName: 'Net Take-Home & CTC Deduction Identity',
    formulaExpr: 'Net Pay = Gross Salary − (EPF + Professional Tax + Income Tax TDS)',
    formulaExplanation:
      'Converts annual CTC into net monthly take-home pay using FY 2026-27 tax slabs, US ADP paycheck withholding, and 8th CPC fitment factors.',
    example:
      'Under FY 2026-27 New Regime, a ₹12,00,000 CTC with 50% Basic yields zero income tax via the ₹75,000 standard deduction and Section 87A rebate.',
    faqs: [
      {
        q: 'How do I calculate monthly in-hand salary from CTC?',
        a: 'Subtract employer-side PF and gratuity from CTC to get Gross Salary, then deduct employee EPF, Professional Tax, and monthly income tax TDS to get net take-home pay.',
      },
      {
        q: 'What is the difference between CTC and Gross Salary?',
        a: 'CTC (Cost to Company) includes indirect employer benefits like Employer EPF and gratuity, whereas Gross Salary is your direct cash pay before statutory deductions.',
      },
      {
        q: 'How does the ADP paycheck mode work?',
        a: 'ADP paycheck mode starts with gross pay per period (weekly, bi-weekly, semi-monthly, or monthly) and deducts 401(k)/pre-tax benefits, FICA taxes, and withholding.',
      },
      {
        q: 'What fitment factors does the 8th Pay Commission tab support?',
        a: 'It models conservative (2.10), parity (2.28), 7th CPC benchmark (2.57), and ambitious (2.86) fitment factors plus customizable slider projections.',
      },
    ],
    relatedIds: ['sec-inflation-calc', 'sec-sip-calc', 'sec-loan-calc', 'sec-roi-calc'],
  },

  'sec-roi-calc': {
    id: 'sec-roi-calc',
    slug: 'roi-calculator',
    cat: 'financial',
    canonicalPath: '/financial/roi-calculator',
    name: 'ROI Calculator',
    metaTitle: "ROI & Profit Margin Calculator – Free Online | Numzyra",
    metaDescription:
      "Calculate investment ROI and profit margin instantly with Numzyra's free ROI Calculator. Annualized CAGR & visual breakdowns—fast, accurate, no sign-up.",
    keywords: ['roi calculator', 'return on investment calculator', 'cagr calculator', 'profit margin calculator'],
    applicationCategory: 'FinanceApplication',
    categoryLabel: 'Investment & Business Analytics',
    formulaName: 'Return on Investment (ROI) & Annualized CAGR',
    formulaExpr: 'ROI (%) = [(Final Value − Initial Cost) / Initial Cost] × 100  |  CAGR = (FV/PV)^(1/t) − 1',
    formulaExplanation:
      'Measures total percentage return on invested capital alongside annualized compound growth rate (CAGR) and net profit margin.',
    example:
      'Investing $10,000 and exiting at $14,500 after 3 years yields a $4,500 net profit, 45.00% total ROI, and 13.19% annualized CAGR.',
    faqs: [
      {
        q: 'What is the formula for Return on Investment (ROI)?',
        a: 'ROI equals [(Final Value − Initial Cost) ÷ Initial Cost] × 100. For example, turning $1,000 into $1,250 yields a 25% ROI.',
      },
      {
        q: 'Why is annualized ROI (CAGR) better than simple ROI?',
        a: 'Simple ROI ignores holding time, whereas CAGR expresses return as a steady yearly compound rate so you can fairly compare 1-year and 5-year investments.',
      },
      {
        q: 'What is the difference between ROI and Profit Margin?',
        a: 'ROI divides net profit by invested cost, while profit margin divides net profit by total sales revenue.',
      },
      {
        q: 'Can ROI be negative?',
        a: 'Yes. Whenever an investment loses value (Final Value < Initial Cost), net profit and ROI are negative, indicating a capital loss.',
      },
    ],
    relatedIds: ['sec-sip-calc', 'sec-inflation-calc', 'sec-disc-calc', 'sec-loan-calc'],
  },

  'sec-sip-calc': {
    id: 'sec-sip-calc',
    slug: 'sip-calculator',
    cat: 'financial',
    canonicalPath: '/financial/sip-calculator',
    name: 'SIP Calculator',
    metaTitle: "SIP Investment Calculator – Free Online Tool | Numzyra",
    metaDescription:
      "Project mutual fund SIP wealth and returns instantly with Numzyra's free SIP Calculator. Step-by-step compounding & growth charts—fast, accurate, no sign-up.",
    keywords: ['sip calculator', 'mutual fund sip calculator', 'systematic investment plan calculator', 'sip return calculator'],
    applicationCategory: 'FinanceApplication',
    categoryLabel: 'Mutual Funds & Wealth Building',
    formulaName: 'Future Value of Monthly Annuity Due (SIP)',
    formulaExpr: 'FV = P × [((1 + i)^n − 1) / i] × (1 + i)',
    formulaExplanation:
      'Compounds regular monthly investments P at monthly return rate i = (Annual Rate / 12 / 100) over n total monthly installments.',
    example:
      'Investing ₹10,000/month for 15 years at 12% p.a. totals ₹18,00,000 invested and grows to ~₹50,45,760.',
    faqs: [
      {
        q: 'How does a SIP calculator compute mutual fund returns?',
        a: 'It applies the compound annuity formula FV = P × [((1 + i)^n − 1) / i] × (1 + i), assuming monthly contributions earn compounded returns over n months.',
      },
      {
        q: 'What expected return rate should I enter for equity SIPs?',
        a: 'Historically, diversified Indian equity index and flexi-cap funds have averaged 11%–13% CAGR over 10+ year horizons, though returns are market-linked.',
      },
      {
        q: 'Does SIP beat lump-sum investing?',
        a: 'SIP reduces market-timing risk through rupee-cost averaging, buying more units when markets dip and fewer when prices peak.',
      },
      {
        q: 'How much will ₹5,000 per month grow in 10 years at 12%?',
        a: 'A ₹5,000 monthly SIP for 10 years (₹6,00,000 invested) at 12% expected return grows to approximately ₹11,61,695.',
      },
    ],
    relatedIds: ['sec-inflation-calc', 'sec-roi-calc', 'sec-salary-calc', 'sec-loan-calc'],
  },

  'sec-disc-calc': {
    id: 'sec-disc-calc',
    slug: 'price-discount-calculator',
    cat: 'financial',
    canonicalPath: '/financial/price-discount-calculator',
    name: 'Discount Calculator',
    metaTitle: "Discount & Sale Price Calculator – Free Online | Numzyra",
    metaDescription:
      "Calculate sale prices, stacked coupons & tax instantly with Numzyra's free Discount Calculator. Exact savings & final price totals—fast, accurate, no sign-up.",
    keywords: ['discount calculator', 'sale price calculator', 'percent off calculator', 'double discount calculator'],
    applicationCategory: 'FinanceApplication',
    categoryLabel: 'Retail & Shopping Math',
    formulaName: 'Successive Discount & Tax-Inclusive Price Equation',
    formulaExpr: 'Final = Price × (1 − d₁/100) × (1 − d₂/100) × (1 + tax/100)',
    formulaExplanation:
      'Applies primary and stacked coupon discounts sequentially before adding local sales tax or GST to determine exact checkout price.',
    example:
      'An $80 item with 25% off plus an extra 10% coupon drops to $54.00 before tax (total effective discount: 32.5%).',
    faqs: [
      {
        q: 'How do you calculate a percentage discount off a price?',
        a: 'Multiply the original price by (Discount % ÷ 100) to find your savings, then subtract savings from the original price: Sale Price = Price × (1 − d/100).',
      },
      {
        q: 'Why is 20% off plus an extra 10% off not 30% total?',
        a: 'The second discount applies to the already reduced price (80% of original), yielding 0.80 × 0.90 = 0.72 of original price—a 28% combined discount.',
      },
      {
        q: 'Is sales tax calculated before or after the discount?',
        a: 'Retailers calculate sales tax or GST on the final discounted selling price, not the original sticker price.',
      },
      {
        q: 'How do I reverse-calculate the original price from a sale price?',
        a: 'Divide the sale price by (1 − Discount % / 100). For example, $60 after a 25% discount equals $60 ÷ 0.75 = $80 original price.',
      },
    ],
    relatedIds: ['sec-pct-calc', 'sec-roi-calc', 'sec-salary-calc', 'sec-loan-calc'],
  },

  'sec-bf-calc': {
    id: 'sec-bf-calc',
    slug: 'body-fat-calculator',
    cat: 'fitness',
    canonicalPath: '/fitness/body-fat-calculator',
    name: 'Body Fat Calculator',
    metaTitle: "Body Fat Percentage Calculator – Free Online | Numzyra",
    metaDescription:
      "Estimate body fat percentage and lean mass instantly with Numzyra's free Body Fat Calculator. U.S. Navy tape & BMI visual charts—fast, accurate, no sign-up.",
    keywords: [
      'body fat calculator',
      'body fat percentage calculator',
      'us navy body fat calculator',
      'lean body mass calculator',
    ],
    applicationCategory: 'HealthApplication',
    categoryLabel: 'Body Composition & Fitness',
    formulaName: 'U.S. Navy Circumference Regression (Hodgdon & Beckett)',
    formulaExpr: 'Men: 495 / (1.0324 − 0.19077·log₁₀(waist−neck) + 0.15456·log₁₀(height)) − 450',
    formulaExplanation:
      'Estimates body fat %, fat mass, and lean body mass using U.S. Navy neck/waist/hip circumferences alongside ACE healthy fitness benchmarks.',
    example:
      'A 178 cm male weighing 78 kg with an 84 cm waist and 38 cm neck estimates ~15.4% body fat (12.0 kg fat mass, 66.0 kg lean mass).',
    faqs: [
      {
        q: 'How accurate is the U.S. Navy body fat calculator?',
        a: 'The U.S. Navy circumference formula typically stays within ±3% to ±4% of clinical DEXA scans when waist and neck measurements are taken consistently.',
      },
      {
        q: 'What is a healthy body fat percentage for men and women?',
        a: 'According to ACE guidelines, healthy adult ranges are 14%–24% for men (6%–13% athletes) and 21%–31% for women (14%–20% athletes).',
      },
      {
        q: 'How do you calculate lean body mass?',
        a: 'Multiply total weight by body fat percentage to find fat mass, then subtract fat mass from total weight: LBM = Weight − (Weight × BF%).',
      },
      {
        q: 'Why is body fat percentage better than BMI alone?',
        a: 'BMI cannot distinguish skeletal muscle from fat, often misclassifying muscular athletes as overweight while missing high-fat normal-weight individuals.',
      },
    ],
    relatedIds: ['sec-protein-calc', 'sec-bsa-calc', 'sec-pregnancy-weight-calc', 'sec-bra-size-calc'],
  },

  'sec-pregnancy-weight-calc': {
    id: 'sec-pregnancy-weight-calc',
    slug: 'pregnancy-weight-gain-calculator',
    cat: 'fitness',
    canonicalPath: '/fitness/pregnancy-weight-gain-calculator',
    name: 'Pregnancy Weight Gain Calculator',
    metaTitle: "Pregnancy Weight Gain Calculator – Free Online | Numzyra",
    metaDescription:
      "Track healthy pregnancy weight gain goals instantly with Numzyra's free Pregnancy Weight Calculator. Weekly IOM targets by BMI—fast, accurate, no sign-up.",
    keywords: [
      'pregnancy weight gain calculator',
      'iom pregnancy weight gain',
      'pregnancy bmi weight tracker',
    ],
    applicationCategory: 'HealthApplication',
    categoryLabel: 'Obstetrics & Maternal Nutrition',
    formulaName: 'IOM & ACOG Gestational Target Envelope',
    formulaExpr: 'Target Gain = 1st Trimester Gain + [(Week − 13) × Weekly Rate]',
    formulaExplanation:
      'Calculates trimester-specific healthy weight gain targets from pre-pregnancy BMI for singleton and twin pregnancies based on IOM clinical guidelines.',
    example:
      'With a pre-pregnancy BMI of 22.0 (Normal), total recommended singleton gain is 25–35 lbs (11.5–16 kg), or ~1 lb/week in trimesters 2–3.',
    faqs: [
      {
        q: 'How much weight should I gain during pregnancy?',
        a: 'IOM guidelines recommend 28–40 lbs for underweight BMI (<18.5), 25–35 lbs for normal BMI (18.5–24.9), 15–25 lbs for overweight (25–29.9), and 11–20 lbs for obese BMI (≥30).',
      },
      {
        q: 'How much weight is gained in the first trimester?',
        a: 'Most healthy pregnancies gain 1.1 to 4.4 lbs (0.5 to 2.0 kg) total during the first 12–13 weeks before steady weekly gains begin.',
      },
      {
        q: 'Do twin pregnancies require different weight targets?',
        a: 'Yes. For twins, IOM recommends 37–54 lbs for normal pre-pregnancy BMI, 31–50 lbs for overweight, and 25–42 lbs for obese BMI.',
      },
      {
        q: 'Where does pregnancy weight gain go?',
        a: 'A typical 30-lb full-term gain includes the baby (~7.5 lbs), placenta, amniotic fluid, uterus, breast tissue, increased blood volume, fluids, and maternal energy stores.',
      },
    ],
    relatedIds: ['sec-ovulation-calc', 'sec-period-calc', 'sec-bf-calc', 'sec-protein-calc'],
  },

  'sec-ovulation-calc': {
    id: 'sec-ovulation-calc',
    slug: 'ovulation-calculator',
    cat: 'fitness',
    canonicalPath: '/fitness/ovulation-calculator',
    name: 'Ovulation Calculator',
    metaTitle: "Ovulation & Fertile Window Tool – Free Online | Numzyra",
    metaDescription:
      "Predict ovulation dates and fertile windows instantly with Numzyra's free Ovulation Calculator. Private cycle calendar & due dates—fast, accurate, no sign-up.",
    keywords: ['ovulation calculator', 'fertile window calculator', 'ovulation calendar', 'conception calculator'],
    applicationCategory: 'HealthApplication',
    categoryLabel: 'Reproductive Health & Cycle Tracking',
    formulaName: 'Luteal Phase Back-Calculation Formula',
    formulaExpr: 'Ovulation Day = Last Period Start + (Cycle Length − Luteal Phase Days)',
    formulaExplanation:
      'Estimates peak ovulation day and the 6-day fertile window (5 days prior through ovulation day) privately in your browser.',
    example:
      'For a 28-day cycle starting May 1 with a 14-day luteal phase, ovulation occurs around May 15 and the fertile window spans May 10–15.',
    faqs: [
      {
        q: 'How do you calculate your ovulation day?',
        a: 'Subtract your luteal phase length (typically 14 days) from your average cycle length and add that number of days to the first day of your last menstrual period.',
      },
      {
        q: 'How many days long is the fertile window?',
        a: 'The fertile window lasts about 6 days—the 5 days leading up to ovulation (because sperm survive up to 5 days) plus the day of ovulation itself.',
      },
      {
        q: 'Can you ovulate on a different day in a 32-day cycle?',
        a: 'Yes. In a 32-day cycle, ovulation usually happens around Day 18 rather than Day 14, because the luteal phase after ovulation remains roughly 12–14 days.',
      },
      {
        q: 'Is any cycle data uploaded to a server?',
        a: 'No. All date calculations run 100% client-side in your browser with zero tracking or external data storage.',
      },
    ],
    relatedIds: ['sec-period-calc', 'sec-pregnancy-weight-calc', 'sec-bf-calc', 'sec-bsa-calc'],
  },

  'sec-period-calc': {
    id: 'sec-period-calc',
    slug: 'period-calculator',
    cat: 'fitness',
    canonicalPath: '/fitness/period-calculator',
    name: 'Period Calculator',
    metaTitle: "Period & Cycle Date Calculator – Free Online | Numzyra",
    metaDescription:
      "Forecast upcoming menstrual period dates instantly with Numzyra's free Period Calculator. Multi-cycle calendar & luteal phases—fast, accurate, no sign-up.",
    keywords: ['period calculator', 'menstrual cycle calculator', 'next period predictor', 'period tracker'],
    applicationCategory: 'HealthApplication',
    categoryLabel: 'Menstrual Cycle Forecasting',
    formulaName: 'Recurring Menstrual Cycle Projection',
    formulaExpr: 'Next Period(k) = LMP Start Date + (k × Average Cycle Length)',
    formulaExplanation:
      'Projects upcoming menstrual start dates, bleeding durations, and luteal/follicular transitions across multiple future cycles.',
    example:
      'With a 29-day cycle starting June 1, the next three periods are projected for June 30, July 29, and August 27.',
    faqs: [
      {
        q: 'How is the next period date calculated?',
        a: 'Count forward by your average cycle length (usually 21–35 days) from Day 1 of your last menstrual period (the first day of full flow).',
      },
      {
        q: 'What is a normal menstrual cycle length?',
        a: 'Clinically normal adult menstrual cycles range between 21 and 35 days, with bleeding lasting 3 to 7 days.',
      },
      {
        q: 'How do irregular cycles affect predictions?',
        a: 'If your cycles vary by several days each month, enter your average length across the last 3–6 cycles for the most reliable window estimate.',
      },
      {
        q: 'Does this period calculator store personal dates online?',
        a: 'No. Every calculation stays strictly inside your local browser session and is never transmitted to any server.',
      },
    ],
    relatedIds: ['sec-ovulation-calc', 'sec-pregnancy-weight-calc', 'sec-bf-calc', 'sec-protein-calc'],
  },

  'sec-protein-calc': {
    id: 'sec-protein-calc',
    slug: 'protein-calculator',
    cat: 'fitness',
    canonicalPath: '/fitness/protein-calculator',
    name: 'Protein Calculator',
    metaTitle: "Daily Protein Intake Calculator – Free Online | Numzyra",
    metaDescription:
      "Calculate optimal daily protein grams instantly with Numzyra's free Protein Calculator. Tailored targets for muscle & fat loss—fast, accurate, no sign-up.",
    keywords: ['protein calculator', 'daily protein intake calculator', 'protein macros calculator', 'hypertrophy protein'],
    applicationCategory: 'HealthApplication',
    categoryLabel: 'Sports Nutrition & Macros',
    formulaName: 'Weight & Activity-Scaled Protein Intake Formula',
    formulaExpr: 'Daily Protein (g) = Body Weight (kg) × Goal Factor (0.8 to 2.2 g/kg)',
    formulaExplanation:
      'Computes optimal daily grams of protein based on weight, activity intensity, and fitness objective (hypertrophy, cutting, or maintenance).',
    example:
      'A 75 kg lifter targeting muscle hypertrophy at 1.8 g/kg requires 135 g of protein daily (~34 g across 4 meals).',
    faqs: [
      {
        q: 'How much protein do I need per day to build muscle?',
        a: 'Sports nutrition research recommends 1.6 to 2.2 grams of protein per kilogram of body weight (0.73–1.0 g/lb) daily for optimal muscle protein synthesis.',
      },
      {
        q: 'What is the minimum RDA for protein in sedentary adults?',
        a: 'The baseline Recommended Dietary Allowance (RDA) for sedentary adults is 0.8 g/kg of body weight to prevent deficiency.',
      },
      {
        q: 'Should protein intake increase during fat loss?',
        a: 'Yes. Eating higher protein (1.8–2.4 g/kg) while in a calorie deficit preserves lean muscle mass and boosts satiety.',
      },
      {
        q: 'How much protein should I eat per meal?',
        a: 'Dividing daily protein evenly across 3–5 meals (about 25–45 g per meal) maximizes muscle recovery throughout the day.',
      },
    ],
    relatedIds: ['sec-bf-calc', 'sec-bsa-calc', 'sec-pregnancy-weight-calc', 'sec-ovulation-calc'],
  },

  'sec-bsa-calc': {
    id: 'sec-bsa-calc',
    slug: 'bsa-calculator',
    cat: 'fitness',
    canonicalPath: '/fitness/bsa-calculator',
    name: 'Body Surface Area Calculator',
    metaTitle: "Body Surface Area (BSA) Tool – Free Online | Numzyra",
    metaDescription:
      "Compute clinical Body Surface Area in m² instantly with Numzyra's free BSA Calculator. Compares Mosteller & Du Bois formulas—fast, accurate, no sign-up.",
    keywords: ['bsa calculator', 'body surface area calculator', 'mosteller formula', 'dubois bsa calculator'],
    applicationCategory: 'HealthApplication',
    categoryLabel: 'Clinical Anthropometry',
    formulaName: 'Mosteller & Du Bois Body Surface Area Equations',
    formulaExpr: 'BSA (m²) = √[(Height_cm × Weight_kg) / 3600]  (Mosteller)',
    formulaExplanation:
      'Computes total external human body surface area in square meters for clinical dosing, cardiac index, and metabolic scaling.',
    example:
      'An adult measuring 175 cm and 70 kg has a Mosteller BSA of √(12250 / 3600) = 1.84 m².',
    faqs: [
      {
        q: 'What is the Mosteller formula for Body Surface Area?',
        a: 'The Mosteller equation is BSA (m²) = √[(Height in cm × Weight in kg) ÷ 3600], favored in clinics for its simplicity and accuracy across adults and children.',
      },
      {
        q: 'What is a normal adult Body Surface Area?',
        a: 'Average adult BSA is roughly 1.7 m² to 1.9 m² (commonly cited as ~1.9 m² for adult men and ~1.6 m² for adult women).',
      },
      {
        q: 'Why do doctors calculate BSA instead of using weight alone?',
        a: 'BSA correlates more closely with metabolic rate, kidney filtration, cardiac output, and chemotherapy or pediatric medication dosing than body weight alone.',
      },
      {
        q: 'How does Du Bois differ from Mosteller?',
        a: 'Du Bois uses exponential scaling (0.007184 × W^0.425 × H^0.725), while Mosteller uses a square-root formula; both typically agree within 1%–2%.',
      },
    ],
    relatedIds: ['sec-bf-calc', 'sec-protein-calc', 'sec-pregnancy-weight-calc', 'sec-bra-size-calc'],
  },

  'sec-pct-calc': {
    id: 'sec-pct-calc',
    slug: 'percentage-calculator',
    cat: 'math',
    canonicalPath: '/math/percentage-calculator',
    name: 'Percentage Calculator',
    metaTitle: "Percentage Calculator – Free Online 3-in-1 Tool | Numzyra",
    metaDescription:
      "Solve X% of Y, % share & percent change instantly with Numzyra's free Percentage Calculator. Copyable answers & step formulas—fast, accurate, no sign-up.",
    keywords: [
      'percentage calculator',
      'percent calculator',
      'calculate percentage',
      'percentage increase calculator',
      'percentage decrease calculator',
      'what percent of a number',
      'percentage change formula',
    ],
    applicationCategory: 'UtilitiesApplication',
    schemaType: 'WebApplication',
    categoryLabel: 'Math Solvers',
    formulaName: 'Core 3-in-1 Percentage Formulas',
    formulaExpr: 'Part = (X / 100) × Y  •  Percent = (X ÷ Y) × 100  •  Change = [(New − Old) ÷ |Old|] × 100',
    formulaExplanation:
      'Convert any percentage to a decimal by dividing by 100, compute the share of a total by dividing part by whole and multiplying by 100, or measure percentage growth and decline relative to the starting value.',
    example:
      '15% of 280 = (15 / 100) × 280 = 42; moving from 50 to 75 equals +50% increase.',
    faqs: [
      {
        q: 'How do you calculate X percent of a number (Y)?',
        a: 'Divide the percentage X by 100 and multiply by Y: (X / 100) × Y. For example, 15% of 280 is (15 / 100) × 280 = 42.',
      },
      {
        q: 'How do you find what percent one number is of another?',
        a: 'Divide the part value X by the whole value Y, then multiply by 100: (X ÷ Y) × 100. For example, 45 out of 180 is (45 ÷ 180) × 100 = 25%.',
      },
      {
        q: 'How do you calculate percentage increase or decrease?',
        a: 'Subtract the original value from the new value, divide by the absolute original value, and multiply by 100: [(New − Old) ÷ |Old|] × 100. A positive result is an increase; a negative result is a decrease.',
      },
      {
        q: 'How do you calculate a discount or sale price using percentages?',
        a: 'Multiply the original price by the discount rate divided by 100 to find your savings, then subtract from the original price. For example, 20% off $150 saves $30, leaving a $120 sale price.',
      },
      {
        q: 'What is the difference between percentage change and percentage difference?',
        a: 'Percentage change compares a new value directly against an older starting baseline (directional increase or decrease), while percentage difference compares two symmetrical numbers using their average as the denominator.',
      },
      {
        q: 'Can this percentage calculator handle decimals and negative numbers?',
        a: 'Yes. All three calculators support decimal inputs (such as 8.25% tax) as well as negative values, using |Old| in the change formula so growth and decline signs remain accurate.',
      },
    ],
    relatedIds: ['sec-disc-calc', 'sec-roi-calc', 'sec-ratio-calc', 'sec-grade-calc'],
  },

  'sec-gcd-calc': {
    id: 'sec-gcd-calc',
    slug: 'gcd-calculator',
    cat: 'math',
    canonicalPath: '/math/gcd-calculator',
    name: 'GCD & LCM Calculator',
    metaTitle: "GCD & LCM Number Calculator – Free Online Tool | Numzyra",
    metaDescription:
      "Find GCD and LCM for multiple integers instantly with Numzyra's free GCD & LCM Calculator. Step-by-step prime factorization—fast, accurate, no sign-up.",
    keywords: ['gcd calculator', 'gcd and lcm calculator', 'greatest common divisor', 'euclidean algorithm'],
    applicationCategory: 'EducationalApplication',
    categoryLabel: 'Number Theory',
    formulaName: 'Euclidean Algorithm & GCD-LCM Identity',
    formulaExpr: 'gcd(a, b) = gcd(b, a mod b)  |  LCM(a, b) = |a × b| / gcd(a, b)',
    formulaExplanation:
      'Applies repeated Euclidean division and prime-power decomposition to compute Greatest Common Divisor and Least Common Multiple simultaneously.',
    example:
      'For 24, 36, and 60, prime factors share 2² × 3 = 12 (GCD = 12) and combine to 2³ × 3² × 5 = 360 (LCM = 360).',
    faqs: [
      {
        q: 'How do you find the GCD and LCM of two numbers?',
        a: 'Find the GCD using the Euclidean algorithm (repeatedly taking remainders until zero), then compute LCM = |a × b| ÷ GCD(a, b).',
      },
      {
        q: 'Are GCD, GCF, and HCF the same thing?',
        a: 'Yes. Greatest Common Divisor (GCD), Greatest Common Factor (GCF), and Highest Common Factor (HCF) all mean the largest positive integer dividing every number evenly.',
      },
      {
        q: 'Can you calculate GCD and LCM for three or more numbers?',
        a: 'Yes. Enter comma-separated integers and the solver applies gcd(gcd(a, b), c) and lcm(lcm(a, b), c) iteratively.',
      },
      {
        q: 'What is the GCD of two prime numbers?',
        a: 'Two distinct prime numbers share no common factors other than 1, so their GCD is 1 (coprime) and their LCM is their product.',
      },
    ],
    relatedIds: ['sec-lcm-calc', 'sec-gcf-calc', 'sec-factor-calc', 'sec-ratio-calc'],
  },

  'sec-stats-calc': {
    id: 'sec-stats-calc',
    slug: 'statistics-calculator',
    cat: 'math',
    canonicalPath: '/math/statistics-calculator',
    name: 'Statistics Calculator',
    metaTitle: "Mean, Median & SD Calculator – Free Online | Numzyra",
    metaDescription:
      "Calculate mean, median, variance & SD instantly with Numzyra's free Statistics Calculator. Sample & population step breakdowns—fast, accurate, no sign-up.",
    keywords: ['statistics calculator', 'mean median mode calculator', 'standard deviation calculator', 'variance calculator'],
    applicationCategory: 'EducationalApplication',
    categoryLabel: 'Probability & Statistics',
    formulaName: 'Arithmetic Mean, Variance (s²) & Standard Deviation (s)',
    formulaExpr: 'x̄ = (Σxᵢ) / n  |  s = √[Σ(xᵢ − x̄)² / (n − 1)]',
    formulaExplanation:
      'Computes central tendency (mean, median, mode), spread (range, IQR), and both sample (n−1) and population (N) standard deviation.',
    example:
      'For {10, 12, 23, 23, 16, 23, 21, 16}: mean = 18.0, median = 18.5, mode = 23, and sample SD ≈ 5.24.',
    faqs: [
      {
        q: 'When should I use sample vs. population standard deviation?',
        a: 'Use sample standard deviation (dividing by n − 1) when your numbers represent a sample of a larger group, and population SD (dividing by N) when you have the entire dataset.',
      },
      {
        q: 'What is the difference between mean and median?',
        a: 'The mean is the arithmetic average of all values, while the median is the middle sorted value—making the median much more resistant to extreme outliers.',
      },
      {
        q: 'How is variance related to standard deviation?',
        a: 'Standard deviation is simply the square root of variance (s = √s²), returning spread to the original units of your data.',
      },
      {
        q: 'Can a dataset have more than one mode?',
        a: 'Yes. If two or more values tie for the highest frequency, the dataset is bimodal or multimodal.',
      },
    ],
    relatedIds: ['sec-pct-calc', 'sec-root-calc', 'sec-sci-calc', 'sec-gpa-calc'],
  },

  'sec-sci-calc': {
    id: 'sec-sci-calc',
    slug: 'scientific-calculator',
    cat: 'math',
    canonicalPath: '/math/scientific-calculator',
    name: 'Scientific Math Solver',
    metaTitle: "Scientific Math Calculator – Free Online Tool | Numzyra",
    metaDescription:
      "Evaluate trig, logarithms & factorials instantly with Numzyra's free Scientific Math Calculator. Full DEG/RAD modes & constants—fast, accurate, no sign-up.",
    keywords: ['scientific calculator online', 'trig calculator', 'logarithm solver', 'factorial calculator'],
    applicationCategory: 'EducationalApplication',
    categoryLabel: 'Trigonometry & Advanced Math',
    formulaName: 'Transcendental Functions & Algebraic Precedence',
    formulaExpr: 'sin(θ), cos(θ), tan(θ), log₁₀(x), ln(x), xʸ, n!  (DEG / RAD)',
    formulaExplanation:
      'Evaluates trigonometric ratios, inverse trig, natural/common logarithms, exponentials, and factorials with full IEEE 754 precision.',
    example:
      'sin(30°) = 0.5, ln(e²) = 2, and 6! = 720 with instant DEG/RAD angle conversion.',
    faqs: [
      {
        q: 'What is the difference between DEG and RAD mode?',
        a: 'DEG measures angles in degrees (360° per full circle), whereas RAD measures angles in radians (2π rad per circle). Always match the mode to your problem.',
      },
      {
        q: 'How do log and ln differ on a scientific calculator?',
        a: 'log computes the common base-10 logarithm (log₁₀), while ln computes the natural base-e logarithm (logₑ, where e ≈ 2.71828).',
      },
      {
        q: 'How is a factorial (n!) calculated?',
        a: 'For any non-negative integer n, n! multiplies all positive integers from 1 up to n (for example, 5! = 5×4×3×2×1 = 120, and 0! = 1).',
      },
      {
        q: 'Are trigonometric calculations computed in real time?',
        a: 'Yes. Results update instantaneously in your browser using IEEE 754 double-precision arithmetic.',
      },
    ],
    relatedIds: ['sec-log-calc', 'sec-root-calc', 'sec-right-triangle-calc', 'sec-sci-notation-calc'],
  },

  'sec-binary-calc': {
    id: 'sec-binary-calc',
    slug: 'binary-calculator',
    cat: 'math',
    canonicalPath: '/math/binary-calculator',
    name: 'Binary Calculator',
    metaTitle: "Binary & Bitwise Calculator – Free Online Tool | Numzyra",
    metaDescription:
      "Compute binary math and bitwise logic instantly with Numzyra's free Binary Calculator. Converts Binary, Decimal & Hex values—fast, accurate, no sign-up.",
    keywords: ['binary calculator', 'binary to decimal converter', 'bitwise calculator', 'binary addition'],
    applicationCategory: 'EducationalApplication',
    categoryLabel: 'Computer Science & Base-2',
    formulaName: 'Positional Base-2 Expansion & Bitwise Logic',
    formulaExpr: 'N = Σ bᵢ · 2ⁱ  |  AND (&), OR (|), XOR (^), Shifts (<<, >>)',
    formulaExplanation:
      'Performs arithmetic (+, −, ×, ÷) and bitwise operations on binary strings while converting instantly across Binary, Decimal, Octal, and Hex.',
    example:
      'Binary 101101 + 001011 equals 111000 (45 + 11 = 56 in decimal, or 0x38 in hexadecimal).',
    faqs: [
      {
        q: 'How do you convert binary to decimal?',
        a: 'Multiply each binary digit (0 or 1) by 2 raised to its positional index starting from 0 on the right, then sum the results. For example, 1011₂ = 8 + 0 + 2 + 1 = 11₁₀.',
      },
      {
        q: 'How does binary addition work?',
        a: 'Add bit by bit from right to left: 0+0=0, 0+1=1, 1+1=10 (write 0, carry 1), and 1+1+1=11 (write 1, carry 1).',
      },
      {
        q: 'What is the difference between OR and XOR in bitwise math?',
        a: 'OR outputs 1 if at least one input bit is 1, whereas XOR (exclusive OR) outputs 1 only when the two bits are different.',
      },
      {
        q: 'Why do computers use binary and hexadecimal together?',
        a: 'Every 4 binary bits map cleanly to exactly 1 hexadecimal digit (0–F), making hex a compact shorthand for long binary words.',
      },
    ],
    relatedIds: ['sec-hex-calc', 'sec-sci-notation-calc', 'sec-log-calc', 'sec-sci-calc'],
  },

  'sec-hex-calc': {
    id: 'sec-hex-calc',
    slug: 'hex-calculator',
    cat: 'math',
    canonicalPath: '/math/hex-calculator',
    name: 'Hex Calculator',
    metaTitle: "Hexadecimal Math Calculator – Free Online Tool | Numzyra",
    metaDescription:
      "Solve hexadecimal arithmetic and base conversions instantly with Numzyra's free Hex Calculator. Step-by-step Binary & Decimal—fast, accurate, no sign-up.",
    keywords: ['hex calculator', 'hexadecimal calculator', 'hex to decimal converter', 'base 16 calculator'],
    applicationCategory: 'EducationalApplication',
    categoryLabel: 'Computer Science & Base-16',
    formulaName: 'Positional Base-16 Expansion',
    formulaExpr: 'N = Σ hᵢ · 16ⁱ  (Digits 0–9, A=10, B=11, C=12, D=13, E=14, F=15)',
    formulaExplanation:
      'Evaluates hexadecimal arithmetic (+, −, ×, ÷) and converts cleanly between Base-16, Decimal (Base-10), Binary (Base-2), and Octal.',
    example:
      'Hex 1A + 0F equals 29₁₆ (26 + 15 = 41 in decimal, or 101001 in binary).',
    faqs: [
      {
        q: 'What do letters A through F mean in hexadecimal?',
        a: 'Because hexadecimal is Base-16, A=10, B=11, C=12, D=13, E=14, and F=15 represent single-digit values from ten to fifteen.',
      },
      {
        q: 'How do you convert hexadecimal to decimal?',
        a: 'Multiply each hex digit by 16 raised to its position power from right to left and add them. For example, 2F₁₆ = (2 × 16¹) + (15 × 16⁰) = 47₁₀.',
      },
      {
        q: 'How is hexadecimal used in web design and programming?',
        a: 'Developers use hex for memory addresses, byte dumps, UTF-8 codes, and 24-bit RGB web colors like #2563EB.',
      },
      {
        q: 'Can this hex calculator handle negative results and division?',
        a: 'Yes. It computes signed hexadecimal differences, products, and integer division alongside decimal and binary equivalents.',
      },
    ],
    relatedIds: ['sec-binary-calc', 'sec-sci-notation-calc', 'sec-log-calc', 'sec-sci-calc'],
  },

  'sec-half-life-calc': {
    id: 'sec-half-life-calc',
    slug: 'half-life-calculator',
    cat: 'math',
    canonicalPath: '/math/half-life-calculator',
    name: 'Half-Life Calculator',
    metaTitle: "Half-Life & Decay Calculator – Free Online Tool | Numzyra",
    metaDescription:
      "Compute radioactive decay & half-life instantly with Numzyra's free Half-Life Calculator. Solves remaining mass, λ & τ steps—fast, accurate, no sign-up.",
    keywords: ['half life calculator', 'exponential decay calculator', 'radioactive decay formula', 'decay constant'],
    applicationCategory: 'EducationalApplication',
    categoryLabel: 'Physics & Exponential Decay',
    formulaName: 'Exponential Radioactive Decay Law',
    formulaExpr: 'N(t) = N₀ · (1/2)^(t / t½)  |  λ = ln(2) / t½  |  τ = 1 / λ',
    formulaExplanation:
      'Solves remaining quantity N(t), elapsed time t, half-life t½, decay constant λ, and mean lifetime τ from any three known inputs.',
    example:
      '100 g of an isotope with a 5-year half-life decays to 12.5 g after 15 years (3 half-lives).',
    faqs: [
      {
        q: 'What is the half-life decay formula?',
        a: 'Remaining quantity after elapsed time t is N(t) = N₀ × (0.5)^(t / t½), where N₀ is the initial quantity and t½ is the half-life period.',
      },
      {
        q: 'How do you find the decay constant (λ) from half-life?',
        a: 'Divide the natural log of 2 by the half-life: λ = ln(2) ÷ t½ ≈ 0.693147 ÷ t½.',
      },
      {
        q: 'Does a substance completely disappear after two half-lives?',
        a: 'No. After 1 half-life 50% remains, after 2 half-lives 25% remains, and after 3 half-lives 12.5% remains—decay approaches zero asymptotically.',
      },
      {
        q: 'What is mean lifetime (τ) compared to half-life?',
        a: 'Mean lifetime τ = t½ / ln(2) ≈ 1.4427 × t½ represents the average lifespan of a single decaying atom or drug molecule.',
      },
    ],
    relatedIds: ['sec-log-calc', 'sec-sci-notation-calc', 'sec-root-calc', 'sec-sci-calc'],
  },

  'sec-log-calc': {
    id: 'sec-log-calc',
    slug: 'log-calculator',
    cat: 'math',
    canonicalPath: '/math/log-calculator',
    name: 'Logarithm Calculator',
    metaTitle: "Logarithm & Antilog Calculator – Free Online | Numzyra",
    metaDescription:
      "Solve base-b, natural ln & log10 equations instantly with Numzyra's free Log Calculator. Change-of-base & antilog step formulas—fast, accurate, no sign-up.",
    keywords: ['log calculator', 'logarithm calculator', 'natural log calculator', 'antilog calculator'],
    applicationCategory: 'EducationalApplication',
    categoryLabel: 'Algebra & Logarithms',
    formulaName: 'General Base Logarithm & Change-of-Base Rule',
    formulaExpr: 'log_b(x) = y  ⇔  b^y = x  |  log_b(x) = ln(x) / ln(b)',
    formulaExplanation:
      'Computes custom-base logarithms, natural log ln(x), common log₁₀(x), binary log₂(x), and inverse antilogarithms for positive real inputs.',
    example:
      'log₂(32) = 5 because 2⁵ = 32; similarly, log₁₀(1000) = 3 and ln(e) = 1.',
    faqs: [
      {
        q: 'How do you calculate a logarithm with any base?',
        a: 'Use the change-of-base identity: log_b(x) = ln(x) ÷ ln(b) = log₁₀(x) ÷ log₁₀(b).',
      },
      {
        q: 'Why is the logarithm of 0 or a negative number undefined in real numbers?',
        a: 'Raising a positive base b > 0 to any real exponent always yields a positive number, so no real exponent y satisfies b^y ≤ 0.',
      },
      {
        q: 'What is the difference between log(x) and ln(x)?',
        a: 'log(x) normally denotes Base-10 (common logarithm), while ln(x) denotes Base-e (natural logarithm, e ≈ 2.71828).',
      },
      {
        q: 'How do you compute an antilog?',
        a: 'Antilog reverses a logarithm by raising the base to the given power: antilog_b(y) = b^y.',
      },
    ],
    relatedIds: ['sec-half-life-calc', 'sec-root-calc', 'sec-sci-notation-calc', 'sec-sci-calc'],
  },

  'sec-ratio-calc': {
    id: 'sec-ratio-calc',
    slug: 'ratio-calculator',
    cat: 'math',
    canonicalPath: '/math/ratio-calculator',
    name: 'Ratio Calculator',
    metaTitle: "Ratio & Proportion Calculator – Free Online | Numzyra",
    metaDescription:
      "Simplify ratios and solve A:B = C:D values instantly with Numzyra's free Ratio Calculator. Step-by-step GCD scaling formulas—fast, accurate, no sign-up.",
    keywords: ['ratio calculator', 'proportion calculator', 'simplify ratio', 'aspect ratio calculator'],
    applicationCategory: 'EducationalApplication',
    categoryLabel: 'Proportions & Aspect Ratios',
    formulaName: 'Cross-Multiplication & GCD Ratio Reduction',
    formulaExpr: 'A : B = C : D  ⇔  A × D = B × C  |  Simplified = (A/gcd) : (B/gcd)',
    formulaExplanation:
      'Reduces A:B to lowest integer terms using GCD and solves any missing term in A:B = C:D via cross-multiplication.',
    example:
      'Solving 16 : 9 = 1920 : D gives D = (9 × 1920) / 16 = 1080 (exact 16:9 HD video resolution).',
    faqs: [
      {
        q: 'How do you simplify a ratio to lowest terms?',
        a: 'Divide both sides of the ratio A:B by their Greatest Common Divisor (GCD). For example, 24:36 divides by 12 to simplify to 2:3.',
      },
      {
        q: 'How do you solve a proportion A:B = C:D for a missing value?',
        a: 'Cross-multiply the known diagonal and divide by the remaining number. For missing D, D = (B × C) ÷ A.',
      },
      {
        q: 'How is a ratio converted into percentages?',
        a: 'Add the ratio parts together (A + B), then divide each part by the sum: Share A = A / (A + B) × 100%.',
      },
      {
        q: 'Can I use this for screen aspect ratios or recipe scaling?',
        a: 'Yes. Enter your baseline ratio (like 16:9 or 2:3) and one target dimension to scale the matching value accurately.',
      },
    ],
    relatedIds: ['sec-pct-calc', 'sec-gcd-calc', 'sec-factor-calc', 'sec-disc-calc'],
  },

  'sec-root-calc': {
    id: 'sec-root-calc',
    slug: 'root-calculator',
    cat: 'math',
    canonicalPath: '/math/root-calculator',
    name: 'Root Calculator',
    metaTitle: "Square & nth Root Calculator – Free Online Tool | Numzyra",
    metaDescription:
      "Find square, cube and any nth roots instantly with Numzyra's free Root Calculator. Exact radical simplification & step math—fast, accurate, no sign-up.",
    keywords: ['root calculator', 'square root calculator', 'cube root calculator', 'nth root calculator'],
    applicationCategory: 'EducationalApplication',
    categoryLabel: 'Radicals & Exponents',
    formulaName: 'Principal nth Root & Radical Simplification',
    formulaExpr: 'ⁿ√x = x^(1/n)  |  √(a² · b) = a√b',
    formulaExplanation:
      'Computes square roots, cube roots, and general nth roots alongside exact simplified radical form (a√b) and complex imaginary roots for negative radicands.',
    example:
      '√72 simplifies to √(36 × 2) = 6√2 ≈ 8.4853, while ³√(-27) = -3.',
    faqs: [
      {
        q: 'How do you calculate an nth root without a special button?',
        a: 'Any nth root equals raising the number to the fractional exponent 1/n: ⁿ√x = x^(1/n).',
      },
      {
        q: 'How do you simplify a square root radical like √72?',
        a: 'Factor out the largest perfect square dividing 72 (which is 36 = 6²): √72 = √(36 × 2) = 6√2.',
      },
      {
        q: 'Can you take an even or odd root of a negative number?',
        a: 'Odd roots (like cube roots) of negative numbers are real and negative (³√-8 = -2), whereas even roots (like √-9) produce imaginary results (3i).',
      },
      {
        q: 'What is the principal square root?',
        a: 'While both +5 and -5 square to 25, the radical symbol √25 specifically denotes the non-negative principal root (+5).',
      },
    ],
    relatedIds: ['sec-pythagorean-calc', 'sec-log-calc', 'sec-factor-calc', 'sec-sci-calc'],
  },

  'sec-lcm-calc': {
    id: 'sec-lcm-calc',
    slug: 'least-common-multiple-calculator',
    cat: 'math',
    canonicalPath: '/math/least-common-multiple-calculator',
    name: 'LCM Calculator',
    metaTitle: "Least Common Multiple (LCM) – Free Online Tool | Numzyra",
    metaDescription:
      "Find the Least Common Multiple of integers instantly with Numzyra's free LCM Calculator. Prime factorization & division steps—fast, accurate, no sign-up.",
    keywords: ['lcm calculator', 'least common multiple calculator', 'lowest common multiple', 'find lcm'],
    applicationCategory: 'EducationalApplication',
    categoryLabel: 'Number Theory',
    formulaName: 'Prime-Power Maximum & GCD Reduction Identity',
    formulaExpr: 'LCM(a, b) = |a × b| / gcd(a, b)  |  LCM = ∏ pᵢ^max(eᵢ)',
    formulaExplanation:
      'Finds the smallest positive integer evenly divisible by every input integer using prime factorization and Euclidean GCD reduction.',
    example:
      'For 12 (2²×3) and 18 (2×3²), taking highest prime powers yields 2² × 3² = 36 (LCM = 36).',
    faqs: [
      {
        q: 'How do you find the LCM using prime factorization?',
        a: 'Factor each number into prime powers, then multiply every distinct prime raised to its highest exponent across all numbers.',
      },
      {
        q: 'How is LCM related to GCF/GCD?',
        a: 'For any two positive integers a and b, LCM(a, b) × GCF(a, b) = a × b, so LCM = (a × b) ÷ GCF.',
      },
      {
        q: 'When is LCM used in everyday math?',
        a: 'LCM finds the Lowest Common Denominator (LCD) when adding or subtracting fractions and determines when repeating intervals align.',
      },
      {
        q: 'What is the LCM of 4, 6, and 15?',
        a: '4 = 2², 6 = 2×3, and 15 = 3×5; multiplying highest powers 2² × 3 × 5 gives LCM = 60.',
      },
    ],
    relatedIds: ['sec-gcf-calc', 'sec-gcd-calc', 'sec-factor-calc', 'sec-ratio-calc'],
  },

  'sec-gcf-calc': {
    id: 'sec-gcf-calc',
    slug: 'greatest-common-factor-calculator',
    cat: 'math',
    canonicalPath: '/math/greatest-common-factor-calculator',
    name: 'GCF Calculator',
    metaTitle: "Greatest Common Factor (GCF) – Free Online | Numzyra",
    metaDescription:
      "Calculate Greatest Common Factor (GCF/HCF) instantly with Numzyra's free GCF Calculator. Shared divisors & prime factor steps—fast, accurate, no sign-up.",
    keywords: ['gcf calculator', 'greatest common factor calculator', 'hcf calculator', 'find gcf'],
    applicationCategory: 'EducationalApplication',
    categoryLabel: 'Number Theory',
    formulaName: 'Euclidean Algorithm & Shared Prime Factorization',
    formulaExpr: 'GCF(a, b) = gcd(a, b) = ∏ pᵢ^min(eᵢ)',
    formulaExplanation:
      'Determines the largest positive integer dividing two or more numbers evenly, alongside all common factors and prime factorizations.',
    example:
      'For 24, 36, and 60, shared prime powers are 2² × 3 = 12, so GCF = 12 (shared factors: 1, 2, 3, 4, 6, 12).',
    faqs: [
      {
        q: 'How do you find the Greatest Common Factor (GCF)?',
        a: 'Break each number into prime factors and multiply the shared primes using their lowest exponents, or apply the Euclidean division algorithm.',
      },
      {
        q: 'What is the difference between GCF and LCM?',
        a: 'GCF is the largest divisor that goes into every number (always ≤ the smallest input), while LCM is the smallest multiple every number divides into.',
      },
      {
        q: 'What if two numbers have no shared prime factors?',
        a: 'Their GCF is 1, meaning the numbers are relatively prime (coprime), such as 8 and 15.',
      },
      {
        q: 'Is GCF the same as HCF?',
        a: 'Yes. Greatest Common Factor (GCF), Highest Common Factor (HCF), and Greatest Common Divisor (GCD) are identical.',
      },
    ],
    relatedIds: ['sec-lcm-calc', 'sec-factor-calc', 'sec-gcd-calc', 'sec-ratio-calc'],
  },

  'sec-factor-calc': {
    id: 'sec-factor-calc',
    slug: 'factor-calculator',
    cat: 'math',
    canonicalPath: '/math/factor-calculator',
    name: 'Factor Calculator',
    metaTitle: "Factor & Prime Tree Calculator – Free Online | Numzyra",
    metaDescription:
      "Find all factors, pairs & prime trees instantly with Numzyra's free Factor Calculator. Positive, negative & common divisors—fast, accurate, no sign-up.",
    keywords: [
      'factor calculator',
      'factoring calculator',
      'factors of a number',
      'factor pairs calculator',
      'prime factorization calculator',
      'factor tree calculator',
      'common factors calculator',
    ],
    applicationCategory: 'EducationalApplication',
    categoryLabel: 'Number Theory',
    formulaName: '√N Trial Division & Divisor Count Formula τ(N)',
    formulaExpr: 'τ(N) = ∏(eᵢ + 1)  |  σ(N) = ∏[(pᵢ^(eᵢ+1) − 1) / (pᵢ − 1)]',
    formulaExplanation:
      'Enumerates every positive and negative factor pair up to √N, builds an interactive SVG prime factor tree, and computes common factors and divisor counts.',
    example:
      '12 = 2² × 3 has (2+1)(1+1) = 6 positive divisors: 1, 2, 3, 4, 6, 12.',
    faqs: [
      {
        q: 'How do you find all factors of a number?',
        a: 'Test integers a from 1 up to ⌊√N⌋. Whenever N divides evenly by a (remainder 0), both a and N ÷ a form a valid factor pair.',
      },
      {
        q: 'What is the formula for the total number of factors?',
        a: 'From prime factorization N = p₁^e₁ × p₂^e₂ × … × p_k^e_k, the divisor count is τ(N) = (e₁ + 1)(e₂ + 1)…(e_k + 1).',
      },
      {
        q: 'What is the difference between factors, prime factors, and multiples?',
        a: 'Factors are finite whole numbers that divide N evenly (1 to |N|), prime factors are the prime building blocks of N, and multiples are infinite products formed by N × 1, 2, 3, ….',
      },
      {
        q: 'How do you find common factors of two or more numbers?',
        a: 'List the positive factors of each number and select every divisor that appears in all lists—the largest shared divisor is the Greatest Common Factor (GCF).',
      },
    ],
    relatedIds: ['sec-lcm-calc', 'sec-gcf-calc', 'sec-gcd-calc', 'sec-ratio-calc'],
  },

  'sec-sci-notation-calc': {
    id: 'sec-sci-notation-calc',
    slug: 'scientific-notation-calculator',
    cat: 'math',
    canonicalPath: '/math/scientific-notation-calculator',
    name: 'Scientific Notation Calculator',
    metaTitle: "Scientific Notation Converter – Free Online | Numzyra",
    metaDescription:
      "Convert numbers to scientific & E-notation instantly with Numzyra's free Notation Calculator. Normalized power-of-10 steps—fast, accurate, no sign-up.",
    keywords: ['scientific notation calculator', 'e notation converter', 'standard form calculator', 'engineering notation'],
    applicationCategory: 'EducationalApplication',
    categoryLabel: 'Scientific & Engineering Notation',
    formulaName: 'Normalized Base-10 Mantissa & Exponent Form',
    formulaExpr: 'x = m × 10^n   (where 1 ≤ |m| < 10)',
    formulaExplanation:
      'Converts huge or microscopic decimal numbers into normalized scientific notation, E-notation (mEn), and engineering notation (exponent divisible by 3).',
    example:
      '299,792,458 converts to 2.99792458 × 10⁸ (2.99792458e+8) and engineering form 299.792458 × 10⁶.',
    faqs: [
      {
        q: 'How do you write a number in scientific notation?',
        a: 'Move the decimal point until one non-zero digit remains to its left (giving 1 ≤ |m| < 10), and count how many places you shifted as exponent n in m × 10^n.',
      },
      {
        q: 'When is the exponent negative in scientific notation?',
        a: 'Numbers between 0 and 1 (like 0.00045) shift the decimal right, producing a negative exponent (4.5 × 10⁻⁴).',
      },
      {
        q: 'What is the difference between scientific and engineering notation?',
        a: 'Scientific notation keeps 1 ≤ |m| < 10, while engineering notation restricts exponents to multiples of 3 (10³, 10⁶, 10⁻⁹) matching SI prefixes.',
      },
      {
        q: 'What does "e" mean in calculator output like 3.5e+6?',
        a: 'E-notation replaces "× 10^", so 3.5e+6 equals 3.5 × 10⁶ = 3,500,000.',
      },
    ],
    relatedIds: ['sec-log-calc', 'sec-half-life-calc', 'sec-binary-calc', 'sec-sci-calc'],
  },

  'sec-volume-calc': {
    id: 'sec-volume-calc',
    slug: 'volume-calculator',
    cat: 'math',
    canonicalPath: '/math/volume-calculator',
    name: 'Volume Calculator',
    metaTitle: "3D Volume & Capacity Calculator – Free Online | Numzyra",
    metaDescription:
      "Calculate 3D volume for cones, spheres & cylinders instantly with Numzyra's free Volume Calculator. Cubic meters & liter outputs—fast, accurate, no sign-up.",
    keywords: ['volume calculator', 'cylinder volume calculator', 'sphere volume calculator', 'cubic capacity calculator'],
    applicationCategory: 'EducationalApplication',
    categoryLabel: '3D Solid Geometry',
    formulaName: '3D Solid Volume Identities',
    formulaExpr: 'V_box = l·w·h  |  V_cyl = πr²h  |  V_sphere = (4/3)πr³  |  V_cone = (1/3)πr²h',
    formulaExplanation:
      'Computes exact internal cubic volume for boxes, spheres, cylinders, cones, pyramids, and prisms alongside Liters, US Gallons, cm³, and ft³.',
    example:
      'A cylinder with radius r = 5 m and height h = 10 m holds V = π × 25 × 10 ≈ 785.40 m³ (785,398 L).',
    faqs: [
      {
        q: 'How do you calculate the volume of a cylinder?',
        a: 'Multiply π by the radius squared and the height: V = πr²h.',
      },
      {
        q: 'How do you convert cubic meters (m³) to liters and gallons?',
        a: '1 cubic meter equals exactly 1,000 liters or approximately 264.172 US liquid gallons.',
      },
      {
        q: 'What is the volume of a cone compared to a cylinder?',
        a: 'A cone with the same radius and height holds exactly one-third the volume of the corresponding cylinder: V = (1/3)πr²h.',
      },
      {
        q: 'How do I calculate box or tank capacity in gallons?',
        a: 'Multiply length × width × height in meters (or feet), then convert cubic units into liters or US gallons automatically.',
      },
    ],
    relatedIds: ['sec-surface-area-calc', 'sec-area-calc', 'sec-circle-calc', 'sec-density-calc'],
  },

  'sec-slope-calc': {
    id: 'sec-slope-calc',
    slug: 'slope-calculator',
    cat: 'math',
    canonicalPath: '/math/slope-calculator',
    name: 'Slope Calculator',
    metaTitle: "Slope & Line Equation Tool – Free Online | Numzyra",
    metaDescription:
      "Calculate slope, angle & line equations instantly with Numzyra's free Slope Calculator. Interactive coordinate graph & steps—fast, accurate, no sign-up.",
    keywords: [
      'slope calculator',
      'gradient calculator',
      'slope intercept form',
      'angle of incline',
      'rise over run calculator',
    ],
    applicationCategory: 'EducationalApplication',
    categoryLabel: 'Coordinate Geometry',
    formulaName: 'Slope, Slope-Intercept & Displacement Equations',
    formulaExpr: 'm = (y₂ − y₁) / (x₂ − x₁)  |  y = mx + b  |  Δx = d / √(1 + m²)',
    formulaExplanation:
      'Computes rise-over-run slope, exact fractions, y = mx + b, standard form Ax + By = C, angle of incline, percentage grade, and an interactive coordinate graph.',
    example:
      'Between (2, 3) and (6, 11), rise Δy = 8 and run Δx = 4 give slope m = 2, y = 2x − 1, and angle θ ≈ 63.43°.',
    faqs: [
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
    ],
    relatedIds: ['sec-distance-calc', 'sec-pythagorean-calc', 'sec-right-triangle-calc', 'sec-area-calc'],
  },

  'sec-area-calc': {
    id: 'sec-area-calc',
    slug: 'area-calculator',
    cat: 'math',
    canonicalPath: '/math/area-calculator',
    name: 'Area Calculator',
    metaTitle: "2D Area & Perimeter Calculator – Free Online | Numzyra",
    metaDescription:
      "Compute area and perimeter for 9 shapes instantly with Numzyra's free Area Calculator. Converts sq ft, acres & square meters—fast, accurate, no sign-up.",
    keywords: ['area calculator', 'square footage calculator', 'land area calculator', '2d area formula'],
    applicationCategory: 'EducationalApplication',
    categoryLabel: '2D Euclidean Geometry',
    formulaName: '2D Planar Area & Perimeter Formulas',
    formulaExpr: 'A_rect = l·w  |  A_tri = ½·b·h  |  A_circle = πr²  |  A_trap = ½(a+b)h',
    formulaExplanation:
      'Computes exact surface area and boundary perimeter for 9 common 2D shapes with instant conversions to ft², m², and acres.',
    example:
      'A rectangle measuring 5 m × 10 m has area 50 m² (538.20 ft²), perimeter 30 m, and 0.0124 acres.',
    faqs: [
      {
        q: 'How do you calculate the area of a trapezoid?',
        a: 'Average the two parallel bases and multiply by height: Area = ½ × (a + b) × h.',
      },
      {
        q: 'How many square feet are in an acre or square meter?',
        a: '1 acre equals 43,560 square feet (≈ 4,046.86 m²), and 1 square meter equals approximately 10.7639 square feet.',
      },
      {
        q: 'How do I calculate the area of a regular polygon?',
        a: 'For n equal sides of length s, Area = (n × s²) / (4 × tan(π/n)).',
      },
      {
        q: 'What is the difference between area and perimeter?',
        a: 'Area measures the two-dimensional space enclosed inside a boundary (square units), whereas perimeter measures the total distance around the outer edge (linear units).',
      },
    ],
    relatedIds: ['sec-volume-calc', 'sec-circle-calc', 'sec-surface-area-calc', 'sec-pythagorean-calc'],
  },

  'sec-distance-calc': {
    id: 'sec-distance-calc',
    slug: 'distance-calculator',
    cat: 'math',
    canonicalPath: '/math/distance-calculator',
    name: 'Distance Calculator',
    metaTitle: "2D & 3D Distance Calculator – Free Online Tool | Numzyra",
    metaDescription:
      "Calculate 2D and 3D point distance & midpoint instantly with Numzyra's free Distance Calculator. Euclidean & Manhattan formulas—fast, accurate, no sign-up.",
    keywords: ['distance calculator', 'distance between two points', 'euclidean distance', '3d distance formula'],
    applicationCategory: 'EducationalApplication',
    categoryLabel: 'Analytic Geometry',
    formulaName: '2D & 3D Euclidean Distance Metric',
    formulaExpr: 'd = √[(x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²]',
    formulaExplanation:
      'Applies the Pythagorean distance theorem in 2D or 3D Cartesian space alongside midpoint coordinates, displacement vector, and Manhattan distance.',
    example:
      'Between (0, 0) and (3, 4), Euclidean distance is √(3² + 4²) = 5 units and midpoint is (1.5, 2).',
    faqs: [
      {
        q: 'What is the distance formula between two points?',
        a: 'In 2D, d = √[(x₂ − x₁)² + (y₂ − y₁)²]. In 3D, add +(z₂ − z₁)² inside the square root.',
      },
      {
        q: 'How do you find the midpoint between two points?',
        a: 'Average each coordinate pair: M = ((x₁ + x₂)/2, (y₁ + y₂)/2).',
      },
      {
        q: 'What is Manhattan (taxicab) distance?',
        a: 'Manhattan distance sums absolute grid-axis movements |x₂ − x₁| + |y₂ − y₁|, like walking along city blocks instead of diagonally.',
      },
      {
        q: 'Can distance ever be negative?',
        a: 'No. Because differences are squared before summing, Euclidean distance is always zero or positive.',
      },
    ],
    relatedIds: ['sec-slope-calc', 'sec-pythagorean-calc', 'sec-right-triangle-calc', 'sec-area-calc'],
  },

  'sec-circle-calc': {
    id: 'sec-circle-calc',
    slug: 'circle-calculator',
    cat: 'math',
    canonicalPath: '/math/circle-calculator',
    name: 'Circle Calculator',
    metaTitle: "Circle Area & Circumference – Free Online Tool | Numzyra",
    metaDescription:
      "Find radius, diameter, circumference & area instantly with Numzyra's free Circle Calculator. Sector arc length & step formulas—fast, accurate, no sign-up.",
    keywords: ['circle calculator', 'circumference calculator', 'area of a circle', 'circle sector calculator'],
    applicationCategory: 'EducationalApplication',
    categoryLabel: 'Plane Geometry',
    formulaName: 'Circle Diameter, Circumference, Area & Sector Identities',
    formulaExpr: 'd = 2r  |  C = 2πr  |  A = πr²  |  Arc = rθ',
    formulaExplanation:
      'Solves all four core circle measurements simultaneously from any single input (r, d, C, or A), plus arc length and sector area for central angle θ.',
    example:
      'A circle with radius r = 7 has diameter d = 14, circumference C ≈ 43.98, and area A ≈ 153.94.',
    faqs: [
      {
        q: 'How do you find radius from circumference?',
        a: 'Divide the circumference by 2π: r = C ÷ (2π).',
      },
      {
        q: 'How do you find radius from the area of a circle?',
        a: 'Divide area by π and take the square root: r = √(A ÷ π).',
      },
      {
        q: 'How are sector area and arc length calculated?',
        a: 'Multiply full circle area or circumference by (θ / 360°): Sector Area = (θ/360) × πr², Arc Length = (θ/360) × 2πr.',
      },
      {
        q: 'What value of π is used?',
        a: 'Calculations use full IEEE 754 Math.PI precision (3.141592653589793) before formatting output.',
      },
    ],
    relatedIds: ['sec-area-calc', 'sec-volume-calc', 'sec-surface-area-calc', 'sec-right-triangle-calc'],
  },

  'sec-surface-area-calc': {
    id: 'sec-surface-area-calc',
    slug: 'surface-area-calculator',
    cat: 'math',
    canonicalPath: '/math/surface-area-calculator',
    name: 'Surface Area Calculator',
    metaTitle: "3D Surface Area Calculator – Free Online Tool | Numzyra",
    metaDescription:
      "Calculate total & lateral surface area instantly with Numzyra's free Surface Area Calculator. Spheres, cylinders, cones & formulas—fast, accurate, no sign-up.",
    keywords: ['surface area calculator', 'cylinder surface area', 'sphere surface area', 'lateral surface area'],
    applicationCategory: 'EducationalApplication',
    categoryLabel: '3D Solid Geometry',
    formulaName: 'Total & Lateral 3D Surface Area Equations',
    formulaExpr: 'SA_sphere = 4πr²  |  SA_cyl = 2πr(r + h)  |  SA_box = 2(lw + lh + wh)',
    formulaExplanation:
      'Computes exterior lateral area, base area, and total surface area for common 3D geometric solids for math, coating, and packaging estimates.',
    example:
      'A cube with side s = 4 has 6 faces of area 16, giving total surface area 6 × 16 = 96 sq units.',
    faqs: [
      {
        q: 'What is the difference between lateral and total surface area?',
        a: 'Lateral surface area covers only the curved or side walls, whereas total surface area adds the top and bottom base faces.',
      },
      {
        q: 'What is the total surface area of a cylinder?',
        a: 'Combine the two circular caps (2πr²) and the curved side (2πrh): SA = 2πr(r + h).',
      },
      {
        q: 'How is the surface area of a cone calculated?',
        a: 'Find slant height l = √(r² + h²), then compute SA = πr(r + l).',
      },
      {
        q: 'Why does surface area scale slower than volume?',
        a: 'Doubling dimensions multiplies surface area by 4 (2²) while multiplying internal volume by 8 (2³).',
      },
    ],
    relatedIds: ['sec-volume-calc', 'sec-area-calc', 'sec-circle-calc', 'sec-pythagorean-calc'],
  },

  'sec-pythagorean-calc': {
    id: 'sec-pythagorean-calc',
    slug: 'pythagorean-theorem-calculator',
    cat: 'math',
    canonicalPath: '/math/pythagorean-theorem-calculator',
    name: 'Pythagorean Theorem Calculator',
    metaTitle: "Pythagorean Theorem Solver – Free Online Tool | Numzyra",
    metaDescription:
      "Solve hypotenuse c or right triangle legs a & b instantly with Numzyra's free Pythagorean Calculator. Exact radicals & step math—fast, accurate, no sign-up.",
    keywords: ['pythagorean theorem calculator', 'hypotenuse calculator', 'a squared plus b squared equals c squared'],
    applicationCategory: 'EducationalApplication',
    categoryLabel: 'Trigonometry & Triangles',
    formulaName: 'Pythagorean Right-Triangle Identity',
    formulaExpr: 'a² + b² = c²  ⇒  c = √(a² + b²)  |  a = √(c² − b²)',
    formulaExplanation:
      'Solves hypotenuse c or either perpendicular leg a/b in a right triangle, reporting exact radical forms, acute angles, perimeter, and area.',
    example:
      'Legs a = 5 and b = 12 yield hypotenuse c = √(25 + 144) = 13 (a classic 5-12-13 Pythagorean triple).',
    faqs: [
      {
        q: 'How do you solve for the hypotenuse c?',
        a: 'Square both perpendicular legs, add them together, and take the square root: c = √(a² + b²).',
      },
      {
        q: 'How do you find a missing leg when you know the hypotenuse?',
        a: 'Subtract the known leg squared from the hypotenuse squared and take the square root: a = √(c² − b²). Note that c must always be greater than b.',
      },
      {
        q: 'What are common Pythagorean triples?',
        a: 'Whole-number triples satisfying a² + b² = c² include (3, 4, 5), (5, 12, 13), (8, 15, 17), and (7, 24, 25).',
      },
      {
        q: 'Does the Pythagorean theorem apply to non-right triangles?',
        a: 'No—it applies strictly to 90° right triangles. General triangles require the Law of Cosines: c² = a² + b² − 2ab·cos(C).',
      },
    ],
    relatedIds: ['sec-right-triangle-calc', 'sec-distance-calc', 'sec-slope-calc', 'sec-root-calc'],
  },

  'sec-right-triangle-calc': {
    id: 'sec-right-triangle-calc',
    slug: 'right-triangle-calculator',
    cat: 'math',
    canonicalPath: '/math/right-triangle-calculator',
    name: 'Right Triangle Calculator',
    metaTitle: "Right Triangle Solver – Free Online Math Tool | Numzyra",
    metaDescription:
      "Compute triangle sides, angles & area instantly with Numzyra's free Right Triangle Calculator. SOH-CAH-TOA formulas & steps—fast, accurate, no sign-up.",
    keywords: ['right triangle calculator', 'soh cah toa calculator', 'right angle triangle solver'],
    applicationCategory: 'EducationalApplication',
    categoryLabel: 'Trigonometry & Triangles',
    formulaName: 'SOH-CAH-TOA & Altitude-to-Hypotenuse Identities',
    formulaExpr: 'sin(α) = a/c  |  cos(α) = b/c  |  tan(α) = a/b  |  h = (a·b)/c',
    formulaExplanation:
      'Derives all three sides, both acute angles (α + β = 90°), area, perimeter, inradius, circumradius, and altitude from any two valid properties.',
    example:
      'Given leg a = 6 and angle α = 30°, hypotenuse c = 6 / sin(30°) = 12 and adjacent leg b = 6√3 ≈ 10.3923.',
    faqs: [
      {
        q: 'What do you need to solve a right triangle?',
        a: 'Because one angle is already 90°, knowing any two sides OR one side and one acute angle uniquely determines the entire triangle.',
      },
      {
        q: 'What does SOH-CAH-TOA stand for?',
        a: 'Sine = Opposite/Hypotenuse, Cosine = Adjacent/Hypotenuse, and Tangent = Opposite/Adjacent.',
      },
      {
        q: 'How is the altitude to the hypotenuse calculated?',
        a: 'Multiply the two perpendicular legs and divide by the hypotenuse: h = (a × b) ÷ c.',
      },
      {
        q: 'Why do the two acute angles always add up to 90°?',
        a: 'A triangle’s three interior angles sum to 180°; subtracting the 90° right angle leaves α + β = 90°.',
      },
    ],
    relatedIds: ['sec-pythagorean-calc', 'sec-slope-calc', 'sec-distance-calc', 'sec-area-calc'],
  },

  'sec-gpa-calc': {
    id: 'sec-gpa-calc',
    slug: 'gpa-calculator',
    cat: 'utility',
    canonicalPath: '/utility/gpa-calculator',
    name: 'GPA Calculator',
    metaTitle: "College GPA & Grade Calculator – Free Online | Numzyra",
    metaDescription:
      "Calculate semester and cumulative GPA instantly with Numzyra's free GPA Calculator. Supports 4.0/10.0 scales & AP weights—fast, accurate, no sign-up.",
    keywords: ['gpa calculator', 'college gpa calculator', 'cumulative gpa calculator', 'weighted gpa calculator'],
    applicationCategory: 'EducationalApplication',
    categoryLabel: 'Academic GPA & Credits',
    formulaName: 'Credit-Weighted Grade Point Average',
    formulaExpr: 'GPA = Σ(Course Grade Points × Credits) / Σ Credits',
    formulaExplanation:
      'Computes semester and cumulative GPA across letter grades and credit hours with support for weighted AP/Honors courses and prior GPA blending.',
    example:
      'An A (4.0) in a 4-credit course and a B+ (3.3) in a 3-credit course yields (16.0 + 9.9) / 7 = 3.70 GPA.',
    faqs: [
      {
        q: 'How is college GPA calculated?',
        a: 'Multiply each course’s grade point value (e.g., A = 4.0, B = 3.0) by its credit hours, sum those quality points, and divide by total credit hours.',
      },
      {
        q: 'How do I combine my prior cumulative GPA with this semester?',
        a: 'Multiply prior GPA by prior earned credits, add this semester’s quality points, and divide by total combined credits.',
      },
      {
        q: 'What is the difference between weighted and unweighted GPA?',
        a: 'Unweighted GPA caps all classes at 4.0, whereas weighted GPA adds +0.5 for Honors or +1.0 for AP/IB courses (up to 5.0).',
      },
      {
        q: 'Do Pass/Fail courses affect GPA?',
        a: 'No. Standard Pass/Fail credits count toward graduation credits if passed, but are excluded from GPA quality-point division.',
      },
    ],
    relatedIds: ['sec-grade-calc', 'sec-pct-calc', 'sec-stats-calc', 'sec-sci-calc'],
  },

  'sec-stair-calc': {
    id: 'sec-stair-calc',
    slug: 'stair-calculator',
    cat: 'other',
    canonicalPath: '/other/stair-calculator',
    name: 'Stair Calculator',
    metaTitle: "Stair Stringer & Riser Tool – Free Online | Numzyra",
    metaDescription:
      "Calculate stair risers, tread depth & stringers instantly with Numzyra's free Stair Calculator. Built-in IRC building code checks—fast, accurate, no sign-up.",
    keywords: ['stair calculator', 'stair stringer calculator', 'stair riser and tread calculator'],
    applicationCategory: 'UtilitiesApplication',
    categoryLabel: 'Construction & Carpentry',
    formulaName: 'IRC Stair Geometry & Stringer Hypotenuse',
    formulaExpr: 'Risers = round(Total Rise / 7.25")  |  Stringer = √(Rise² + Run²)',
    formulaExplanation:
      'Determines exact step count, individual riser height, tread run, stair angle, and stringer length with IRC 7.75" max rise & 10" min tread code checks.',
    example:
      'A 108-inch (9 ft) total rise divides cleanly into 15 risers of 7.20" each and 14 treads of 10.5", requiring a 182.4" stringer.',
    faqs: [
      {
        q: 'What is the building code maximum riser height and minimum tread depth?',
        a: 'Under standard IRC residential code, maximum riser height is 7.75 inches (197 mm) and minimum tread depth is 10 inches (254 mm).',
      },
      {
        q: 'Why is there always one fewer tread than risers?',
        a: 'The top landing or upper floor surface acts as the final step, so n risers require n − 1 treads.',
      },
      {
        q: 'How do you calculate stair stringer board length?',
        a: 'Apply the Pythagorean theorem across total rise and total run: Stringer = √(Total Rise² + Total Run²).',
      },
      {
        q: 'What is the ideal stair pitch angle?',
        a: 'Comfortable residential staircases typically fall between 30° and 37° (roughly a 7" riser with an 11" tread).',
      },
    ],
    relatedIds: ['sec-gravel-calc', 'sec-pythagorean-calc', 'sec-slope-calc', 'sec-area-calc'],
  },

  'sec-gravel-calc': {
    id: 'sec-gravel-calc',
    slug: 'gravel-calculator',
    cat: 'other',
    canonicalPath: '/other/gravel-calculator',
    name: 'Gravel Calculator',
    metaTitle: "Gravel Yardage & Tonnage Tool – Free Online | Numzyra",
    metaDescription:
      "Estimate gravel cubic yards, tons & bag counts instantly with Numzyra's free Gravel Calculator. Driveway compaction allowances—fast, accurate, no sign-up.",
    keywords: ['gravel calculator', 'crushed stone calculator', 'driveway gravel tons calculator'],
    applicationCategory: 'UtilitiesApplication',
    categoryLabel: 'Landscaping & Construction',
    formulaName: 'Aggregate Volume & Bulk Tonnage Formula',
    formulaExpr: 'Cubic Yards = (Length_ft × Width_ft × Depth_ft) / 27  |  Tons ≈ yd³ × 1.4',
    formulaExplanation:
      'Converts project dimensions and depth into cubic yards, cubic feet, metric tonnes/short tons, and standard 50-lb bags with waste factor.',
    example:
      'A 20 ft × 10 ft driveway at 3 inches (0.25 ft) deep equals 50 ft³ = 1.85 cubic yards (~2.59 tons of crushed stone).',
    faqs: [
      {
        q: 'How many tons of gravel are in one cubic yard?',
        a: 'Dry crushed gravel or pea gravel typically weighs 1.35 to 1.50 US tons (2,700–3,000 lbs) per cubic yard depending on stone size and moisture.',
      },
      {
        q: 'How deep should gravel be for a driveway vs. walkway?',
        a: 'Walkways and patios need 2–3 inches of gravel, while residential driveways typically require 4–6 inches (often layered with a compacted base).',
      },
      {
        q: 'How do you convert square feet and inches into cubic yards?',
        a: 'Multiply Length (ft) × Width (ft) × (Depth in inches ÷ 12), then divide by 27.',
      },
      {
        q: 'Should I add extra gravel for compaction?',
        a: 'Yes. Adding a 10% waste and compaction buffer prevents running short after tamping the aggregate.',
      },
    ],
    relatedIds: ['sec-stair-calc', 'sec-density-calc', 'sec-volume-calc', 'sec-area-calc'],
  },

  'sec-density-calc': {
    id: 'sec-density-calc',
    slug: 'density-calculator',
    cat: 'other',
    canonicalPath: '/other/density-calculator',
    name: 'Density Calculator',
    metaTitle: "Density, Mass & Volume Tool – Free Online | Numzyra",
    metaDescription:
      "Solve density, mass or volume with units instantly with Numzyra's free Density Calculator. Supports kg/m³, g/cm³ & lb/ft³—fast, accurate, no sign-up.",
    keywords: ['density calculator', 'mass volume density', 'specific gravity calculator'],
    applicationCategory: 'UtilitiesApplication',
    categoryLabel: 'Physical Science & Engineering',
    formulaName: 'Mass-to-Volume Density Equation',
    formulaExpr: 'ρ = m / V  |  m = ρ × V  |  V = m / ρ',
    formulaExplanation:
      'Solves any unknown among density, mass, or volume while converting seamlessly between g/cm³, kg/m³, lb/ft³, and specific gravity relative to water.',
    example:
      'A 785 g steel block occupying 100 cm³ has density ρ = 7.85 g/cm³ (7,850 kg/m³; specific gravity 7.85).',
    faqs: [
      {
        q: 'What is the formula for density?',
        a: 'Density equals mass divided by volume: ρ = m ÷ V. Rearranging gives Mass = ρ × V and Volume = m ÷ ρ.',
      },
      {
        q: 'How do you convert g/cm³ to kg/m³?',
        a: 'Multiply g/cm³ by 1,000. For example, water at 1.00 g/cm³ equals 1,000 kg/m³.',
      },
      {
        q: 'What is specific gravity?',
        a: 'Specific gravity is the dimensionless ratio of a substance’s density to the density of pure water (1,000 kg/m³). Values below 1.0 float in water.',
      },
      {
        q: 'Does temperature affect material density?',
        a: 'Yes. Most liquids and gases expand when heated, increasing volume and slightly lowering density.',
      },
    ],
    relatedIds: ['sec-volume-calc', 'sec-gravel-calc', 'sec-half-life-calc', 'sec-sci-notation-calc'],
  },

  'sec-grade-calc': {
    id: 'sec-grade-calc',
    slug: 'grade-calculator',
    cat: 'utility',
    canonicalPath: '/utility/grade-calculator',
    name: 'Grade Calculator',
    metaTitle: "Weighted & Final Grade Tool – Free Online | Numzyra",
    metaDescription:
      "Compute weighted grades & final exam targets instantly with Numzyra's free Grade Calculator. Exact letter grades & score goals—fast, accurate, no sign-up.",
    keywords: ['grade calculator', 'final grade calculator', 'weighted average grade calculator'],
    applicationCategory: 'EducationalApplication',
    categoryLabel: 'Academic Grading',
    formulaName: 'Weighted Category & Target Final Score Formula',
    formulaExpr: 'Final Needed = [Target − Current × (1 − w)] / w',
    formulaExplanation:
      'Computes weighted course averages across exams, homework, and labs, and solves the exact final exam score needed to hit your target grade.',
    example:
      'With an 88% current average (80% weight) and a 20% final exam, achieving 90% overall requires (90 − 88×0.8) / 0.2 = 98%.',
    faqs: [
      {
        q: 'How do I calculate what I need on my final exam?',
        a: 'Subtract your current weighted score from your target grade and divide by the final exam’s weight: (Target − Current × (1 − w)) ÷ w.',
      },
      {
        q: 'How are weighted class grades calculated?',
        a: 'Multiply each assignment or category percentage by its syllabus weight, sum those products, and divide by the sum of weights.',
      },
      {
        q: 'What does it mean if my needed final score is over 100%?',
        a: 'A result above 100% indicates the target grade is mathematically unreachable from the final exam alone unless extra credit is available.',
      },
      {
        q: 'Can I calculate a grade if syllabus weights do not yet total 100%?',
        a: 'Yes. Divide the sum of earned weighted points by the total completed weight so far to get your true current standing.',
      },
    ],
    relatedIds: ['sec-gpa-calc', 'sec-pct-calc', 'sec-stats-calc', 'sec-ratio-calc'],
  },

  'sec-bra-size-calc': {
    id: 'sec-bra-size-calc',
    slug: 'bra-size-calculator',
    cat: 'utility',
    canonicalPath: '/utility/bra-size-calculator',
    name: 'Bra Size Calculator',
    metaTitle: "Bra Band & Cup Size Calculator – Free Online | Numzyra",
    metaDescription:
      "Find your exact band and cup size instantly with Numzyra's free Bra Size Calculator. Converts US, UK & EU sizing plus sister sizes—fast, accurate, no sign-up.",
    keywords: ['bra size calculator', 'bra fit calculator', 'us uk eu bra size converter', 'sister size chart'],
    applicationCategory: 'UtilitiesApplication',
    categoryLabel: 'Apparel Sizing & Measurement',
    formulaName: 'Band & Bust Cup Differential Sizing Formula',
    formulaExpr: 'Cup Index = Full Bust − Band Size  (1"=A, 2"=B, 3"=C, 4"=D, 5"=DD/E)',
    formulaExplanation:
      'Converts snug underbust and standing bust measurements in inches or centimeters into US, UK, EU, and sister-size recommendations.',
    example:
      'A 32-inch snug band and 37-inch full bust give a 5-inch difference, mapping to 32DD (US/UK) and sister sizes 34D or 30DDD.',
    faqs: [
      {
        q: 'How do you measure bra band and cup size at home?',
        a: 'Measure snugly straight around your ribcage directly under the bust for band size, then measure loosely around the fullest part of the bust for cup calculation.',
      },
      {
        q: 'What are sister sizes in bras?',
        a: 'Sister sizes carry the same cup volume across neighboring band sizes—going down one band size requires going up one cup letter (e.g., 34C → 32D).',
      },
      {
        q: 'How do US and UK cup sizes differ above D?',
        a: 'US sizing typically progresses D, DD, DDD (F), G, H, whereas UK sizing uses D, DD, E, F, FF, G.',
      },
      {
        q: 'Should band measurements be taken in inches or centimeters?',
        a: 'Either works cleanly—our calculator converts centimeters to inches automatically and outputs US, UK, and EU bands.',
      },
    ],
    relatedIds: ['sec-bf-calc', 'sec-bsa-calc', 'sec-pct-calc', 'sec-ratio-calc'],
  },

  'sec-fuel-cost-calc': {
    id: 'sec-fuel-cost-calc',
    slug: 'fuel-cost-calculator',
    cat: 'other',
    canonicalPath: '/other/fuel-cost-calculator',
    name: 'Fuel Cost Calculator',
    metaTitle: "Fuel Cost & Trip Expense Calculator – Free Online | Numzyra",
    metaDescription:
      "Estimate trip gas cost and fuel needed instantly with Numzyra's free Fuel Cost Calculator. Supports MPG, km/L & split cost—fast, accurate, no sign-up.",
    keywords: ['fuel cost calculator', 'gas cost calculator', 'trip fuel calculator', 'road trip gas estimator'],
    applicationCategory: 'UtilitiesApplication',
    categoryLabel: 'Transportation & Trip Budgeting',
    formulaName: 'Trip Fuel Consumption & Split Expense Formula',
    formulaExpr: 'Fuel Used = Distance / Efficiency  |  Total Cost = Fuel Used × Fuel Price',
    formulaExplanation:
      'Estimates total fuel volume, round-trip budget, cost per mile/km, and per-passenger split across MPG, km/L, and L/100km units.',
    example:
      'A 300 km trip at 15 km/L consumes 20 liters of fuel; at ₹100/L (or $4/gal equivalent), total fuel cost is ₹2,000.',
    faqs: [
      {
        q: 'How do you calculate gas cost for a road trip?',
        a: 'Divide total trip distance by your vehicle’s fuel economy (MPG or km/L) to get fuel volume needed, then multiply by fuel price per gallon or liter.',
      },
      {
        q: 'How do you convert L/100km to MPG?',
        a: 'Divide 235.215 by L/100km to obtain US MPG (for example, 8 L/100km ≈ 29.4 US MPG).',
      },
      {
        q: 'Can I split the trip fuel bill among passengers?',
        a: 'Yes. Enter trip parameters to see total cost and cost per distance unit so passengers can split expenses fairly.',
      },
      {
        q: 'Does highway speed change trip fuel cost?',
        a: 'Yes. Aerodynamic drag rises sharply above 65 mph (105 km/h), typically reducing highway fuel economy by 10%–20%.',
      },
    ],
    relatedIds: ['sec-mileage-calc', 'sec-loan-calc', 'sec-disc-calc', 'sec-pct-calc'],
  },

  'sec-mileage-calc': {
    id: 'sec-mileage-calc',
    slug: 'mileage-calculator',
    cat: 'other',
    canonicalPath: '/other/mileage-calculator',
    name: 'Mileage Reimbursement Calculator',
    metaTitle: "Business Mileage Calculator – Free Online Tool | Numzyra",
    metaDescription:
      "Calculate IRS mileage reimbursement & trip cost instantly with Numzyra's free Mileage Calculator. Wear estimates & daily commute—fast, accurate, no sign-up.",
    keywords: ['mileage calculator', 'mileage reimbursement calculator', 'irs mileage rate calculator'],
    applicationCategory: 'UtilitiesApplication',
    categoryLabel: 'Travel & Reimbursement',
    formulaName: 'Approved Per-Mile Reimbursement & Operating Margin',
    formulaExpr: 'Reimbursement = Business Miles × Rate/Mile',
    formulaExplanation:
      'Computes reimbursable business travel claims using standard IRS or custom company per-mile rates alongside estimated fuel and wear costs.',
    example:
      'Driving 500 business miles at $0.70/mile generates a $350.00 tax-free reimbursement claim.',
    faqs: [
      {
        q: 'How is mileage reimbursement calculated?',
        a: 'Multiply documented business miles driven by your employer or tax authority’s approved rate per mile (e.g., $0.70/mile).',
      },
      {
        q: 'Does standard mileage rate cover gas and maintenance?',
        a: 'Yes. Standard business mileage rates bundle fuel, depreciation, insurance, tires, and routine maintenance into one flat per-mile figure.',
      },
      {
        q: 'Are daily commutes from home to an office reimbursable?',
        a: 'Under IRS rules, regular home-to-office commuting is personal travel; only travel between work sites, client visits, or temporary assignments qualifies.',
      },
      {
        q: 'How can I compare mileage reimbursement against actual fuel expense?',
        a: 'Our calculator estimates fuel and wear cost alongside your payout so you can see net vehicle allowance.',
      },
    ],
    relatedIds: ['sec-fuel-cost-calc', 'sec-salary-calc', 'sec-loan-calc', 'sec-pct-calc'],
  },

  'box-std-mode': {
    id: 'box-std-mode',
    slug: 'standard-calculator',
    cat: 'standard',
    canonicalPath: '/standard-calculator',
    name: 'Standard Calculator',
    metaTitle: "Standard Online Calculator – Free Keypad Tool | Numzyra",
    metaDescription:
      "Compute everyday arithmetic and percentages instantly with Numzyra's free Standard Calculator. Memory keys (M+/MR) & live tape—fast, accurate, no sign-up.",
    keywords: ['standard calculator', 'online calculator', 'basic calculator with memory', 'arithmetic keypad'],
    applicationCategory: 'UtilitiesApplication',
    categoryLabel: 'Standard Arithmetic Keypad',
    formulaName: 'Four-Function Arithmetic & Memory Register',
    formulaExpr: 'Result = Operand₁ (+, −, ×, ÷) Operand₂  |  M+, M−, MR, MC',
    formulaExplanation:
      'Provides immediate four-function arithmetic, percentage shortcuts, sign toggle, square root, and persistent local history tape.',
    example:
      'Entering 1250 × 18 % = computes 225 instantly, with full keyboard number-pad support.',
    faqs: [
      {
        q: 'Can I use my physical keyboard with the Standard Calculator?',
        a: 'Yes. Number keys, +, -, *, /, Enter (=), Backspace, and Escape (Clear) all work directly from your keyboard.',
      },
      {
        q: 'How do M+, M-, MR, and MC memory buttons work?',
        a: 'M+ adds the display value to memory, M- subtracts it, MR recalls the stored total, and MC clears the memory register.',
      },
      {
        q: 'Does the calculator save my calculation history?',
        a: 'Yes. Your recent calculations appear in the local History drawer inside your browser with zero server storage.',
      },
      {
        q: 'Can I switch directly to Scientific mode?',
        a: 'Yes. Click the Scientific toggle at any time to unlock trig, log, factorial, and exponent keys.',
      },
    ],
    relatedIds: ['box-sci-mode', 'sec-pct-calc', 'sec-disc-calc', 'sec-loan-calc'],
  },

  'box-sci-mode': {
    id: 'box-sci-mode',
    slug: 'scientific-calculator',
    cat: 'standard',
    canonicalPath: '/scientific-calculator',
    name: 'Scientific Calculator',
    metaTitle: "Scientific Calculator Keypad – Free Online | Numzyra",
    metaDescription:
      "Run trig, logs, exponents & equations instantly with Numzyra's free Scientific Calculator. DEG/RAD modes & calculation tape—fast, accurate, no sign-up.",
    keywords: ['scientific calculator', 'online scientific calculator', 'trig and log calculator', 'deg rad calculator'],
    applicationCategory: 'EducationalApplication',
    categoryLabel: 'Scientific & Engineering Keypad',
    formulaName: 'Order-of-Operations Scientific Evaluation',
    formulaExpr: 'sin, cos, tan, asin, acos, atan, ln, log, xʸ, √x, n!, π, e',
    formulaExplanation:
      'Evaluates nested expressions with full PEMDAS precedence, degree/radian toggle, inverse trigonometry, logarithms, and memory registers.',
    example:
      'In DEG mode, sin(45) evaluates to 0.70710678; switching to RAD evaluates sin(π/4) equivalently.',
    faqs: [
      {
        q: 'How do I switch between Degrees (DEG) and Radians (RAD)?',
        a: 'Click the DEG / RAD indicator on the calculator keypad header to toggle angle units for sin, cos, tan, and inverse trig functions.',
      },
      {
        q: 'Does this online scientific calculator support parentheses and PEMDAS?',
        a: 'Yes. Nested parentheses, exponents, multiplication/division, and addition/subtraction follow standard mathematical order of operations.',
      },
      {
        q: 'What constants are built into the keypad?',
        a: 'Both π (3.141592653589793) and Euler’s number e (2.718281828459045) are one-click keys.',
      },
      {
        q: 'Can I copy or save results from the Scientific Calculator?',
        a: 'Yes. Every evaluated expression is recorded in your local browser History tape and can be copied with one click.',
      },
    ],
    relatedIds: ['box-std-mode', 'sec-sci-calc', 'sec-log-calc', 'sec-right-triangle-calc'],
  },
};

export function getCalcSeoEntry(id: string | undefined | null): CalcSeoEntry | null {
  if (!id) return null;
  return CALC_SEO_CATALOG[id] || null;
}

export function getRelatedCalcEntries(calcId: string, category: string): CalcSeoEntry[] {
  const current = CALC_SEO_CATALOG[calcId];
  if (current && current.relatedIds.length > 0) {
    return current.relatedIds
      .map((rid) => CALC_SEO_CATALOG[rid])
      .filter((item): item is CalcSeoEntry => Boolean(item) && item.id !== calcId);
  }
  const sameCat = Object.values(CALC_SEO_CATALOG).filter(
    (entry) => entry.cat === category && entry.id !== calcId
  );
  return sameCat.slice(0, 4);
}
